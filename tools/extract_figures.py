"""
MOTORVERSE — Stage 8: Article Figure Extraction (read-only)

Extracts figures from the 14 PDFs under Data Bank/.
- Embedded raster images are saved at high resolution.
- For articles with only vector drawings (e.g. Kim 2012), the figure region
  is obtained by rendering (cropping) it from the page.
- Every figure requires the article name + page + figure number + caption.
- Images whose caption (Fig./Figure/Table) cannot be detected (author photo,
  journal logo, cover) are filtered out.

PDF files are NOT MODIFIED, only read.

Outputs:
  assets/images/articles/<article_slug>/*.png
  knowledge_base/article_figures.json

Usage: python tools/extract_figures.py
"""

import json
import os
import re
import sys
import hashlib

import pymupdf
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_BANK = os.path.join(ROOT, "Data Bank")
KB_DIR = os.path.join(ROOT, "knowledge_base")
OUT_ROOT = os.path.join(ROOT, "assets", "images", "articles")
KB_JSON = os.path.join(KB_DIR, "technical_knowledge_base.json")
MANIFEST = os.path.join(KB_DIR, "article_figures.json")

MIN_W, MIN_H = 200, 140
MAX_PER_ARTICLE = 14
MIN_BYTES = 5000

CAP_RE = re.compile(r"\b(FIG(?:URE)?|Fig\.?|Table|TABLE)\s*([0-9]{1,2}[a-zA-Z]?)", re.I)

MOTOR_KEYWORDS = (
    "motor", "actuator", "actuator", "rotor", "stator", "torque", "gear",
    "gearbox", "harmonic", "cycloid", "planetary", "servo", "encoder",
    "drive", "joint", "bldc", "pmsm", "winding", "magnet",
    "reducer", "transmission", "shaft", "bearing",
    "thermal", "cooling", "winding", "hip", "knee", "ankle", "shoulder", "elbow",
)
ROBOT_KEYWORDS = (
    "robot", "humanoid", "biped", "walking", "arm", "hand",
    "leg", "kinematic", "dof", "pose", "balance",
    "motion", "experiment", "platform",
)


def slugify(name: str) -> str:
    base = os.path.splitext(name)[0]
    base = base.replace("ı", "i").replace("İ", "I")
    base = re.sub(r"[^A-Za-z0-9]+", "-", base).strip("-").lower()
    return base[:60] or "article"


def norm(text: str) -> str:
    text = (text or "").replace("\ufb01", "fi").replace("\ufb02", "fl")
    return re.sub(r"\s+", " ", text).strip()


def classify(caption: str) -> str:
    c = caption.lower()
    if any(k in c for k in MOTOR_KEYWORDS):
        return "motor"
    if any(k in c for k in ROBOT_KEYWORDS):
        return "robot"
    return "other"


def caption_candidates(page):
    """Returns the Fig./Figure/Table captions on the page as (rect, label, text)."""
    out = []
    for block in page.get_text("blocks"):
        x0, y0, x1, y1, txt = block[0], block[1], block[2], block[3], block[4] or ""
        m = CAP_RE.search(txt)
        if not m:
            continue
        caption = norm(txt[m.start():])
        if len(caption) < 8:
            continue
        label = norm(m.group(0)).rstrip(".")
        out.append({"rect": pymupdf.Rect(x0, y0, x1, y1), "label": label, "text": caption[:260]})
    return out


def nearest_caption(caps, bbox):
    best, best_dist = None, 1e9
    for cap in caps:
        r = cap["rect"]
        if bbox is None:
            dist = 0
        elif r.y0 >= bbox.y1 - 4:
            dist = r.y0 - bbox.y1
        elif r.y1 <= bbox.y0 + 4:
            dist = bbox.y0 - r.y1
        else:
            dist = 0
        if dist < best_dist:
            best, best_dist = cap, dist
    if best is None or best_dist > 180:
        return None
    return best


def trim_white(path):
    """Trims white borders from vector crops."""
    try:
        im = Image.open(path).convert("RGB")
        w, h = im.size
        px = im.load()
        def row_empty(y):
            return all(sum(px[x, y]) > 720 for x in range(0, w, max(1, w // 120)))
        def col_empty(x):
            return all(sum(px[x, y]) > 720 for y in range(0, h, max(1, h // 120)))
        top, bottom = 0, h - 1
        while top < h - 1 and row_empty(top):
            top += 1
        while bottom > top + 10 and row_empty(bottom):
            bottom -= 1
        left, right = 0, w - 1
        while left < w - 1 and col_empty(left):
            left += 1
        while right > left + 10 and col_empty(right):
            right -= 1
        if (left, top, right, bottom) != (0, 0, w - 1, h - 1):
            im.crop((left, top, right + 1, bottom + 1)).save(path)
    except Exception:
        pass


def image_clusters(page, max_gap=8.0):
    """Merges images fragmented into strips into a single figure."""
    boxes = []
    for inf in page.get_image_info():
        bb = pymupdf.Rect(inf["bbox"])
        if bb.width < 40 or bb.height < 12:
            continue
        boxes.append(bb)
    boxes.sort(key=lambda r: (round(r.x0), r.y0))

    clusters = []
    for bb in boxes:
        placed = False
        for c in clusters:
            x_overlap = min(c.x1, bb.x1) - max(c.x0, bb.x0)
            if x_overlap > 0.6 * min(c.width, bb.width) and bb.y0 <= c.y1 + max_gap and bb.y1 >= c.y0 - max_gap:
                c.include_rect(bb)
                placed = True
                break
        if not placed:
            clusters.append(pymupdf.Rect(bb))
    return [c for c in clusters if c.width >= 120 and c.height >= 100]


def render_cluster(page, cluster, cap, path):
    clip = pymupdf.Rect(
        max(18, cluster.x0 - 6),
        max(18, cluster.y0 - 6),
        min(page.rect.width - 18, cluster.x1 + 6),
        min(page.rect.height - 18, cluster.y1 + 6),
    )
    if clip.width < 100 or clip.height < 80:
        return False
    pix = page.get_pixmap(clip=clip, dpi=230)
    pix.save(path)
    return True


def render_vector_figure(page, cap, path):
    """When there is no raster image: renders the drawing cluster above the caption from the page."""
    r = cap["rect"]
    width = page.rect.width
    x0 = max(24, r.x0 - 40)
    x1 = min(width - 24, max(r.x1 + 40, r.x0 + 240))

    boxes = []
    for d in page.get_drawings():
        dr = d["rect"]
        if dr.y1 <= r.y0 - 2 and dr.y1 >= r.y0 - 340 and dr.x1 >= x0 and dr.x0 <= x1:
            if dr.width < 8 and dr.height < 8:
                continue
            boxes.append(dr)
    if not boxes:
        return False
    top = min(b.y0 for b in boxes) - 8
    left = max(20, min(b.x0 for b in boxes) - 8)
    right = min(width - 20, max(b.x1 for b in boxes) + 8)
    clip = pymupdf.Rect(left, max(20, top), right, r.y0 - 3)
    if clip.height < 60 or clip.width < 80:
        return False
    pix = page.get_pixmap(clip=clip, dpi=220)
    pix.save(path)
    trim_white(path)
    return True


def main():
    if not os.path.isdir(DATA_BANK):
        sys.exit("Data Bank folder not found")

    kb = json.load(open(KB_JSON, encoding="utf-8"))
    art_by_file = {a["filename"]: a for a in kb["articles"]}

    os.makedirs(OUT_ROOT, exist_ok=True)
    figures = []

    pdfs = sorted(f for f in os.listdir(DATA_BANK) if f.lower().endswith(".pdf"))
    for pdf_name in pdfs:
        art = art_by_file.get(pdf_name, {})
        art_id = art.get("article_id")
        slug = f"a{art_id:02d}-{slugify(pdf_name)}" if art_id else slugify(pdf_name)
        out_dir = os.path.join(OUT_ROOT, slug)
        os.makedirs(out_dir, exist_ok=True)

        doc = pymupdf.open(os.path.join(DATA_BANK, pdf_name))
        count = 0
        seen_xref = set()
        seen_caps = set()
        seen_hash = set()

        # Are there usable embedded rasters in the article? (otherwise vector crop mode)
        has_embedded = False
        for pno in range(len(doc)):
            page = doc[pno]
            for img in page.get_images(full=True):
                try:
                    pix = pymupdf.Pixmap(doc, img[0])
                except Exception:
                    continue
                if pix.width < MIN_W or pix.height < MIN_H:
                    continue
                try:
                    bb = page.get_image_bbox(img)
                except Exception:
                    bb = None
                if bb is not None:
                    pa = page.rect.width * page.rect.height
                    if pa and (bb.width * bb.height) / pa > 0.55:
                        continue
                has_embedded = True
                break
            if has_embedded:
                break

        for pno in range(len(doc)):
            if count >= MAX_PER_ARTICLE:
                break
            page = doc[pno]
            caps = caption_candidates(page)
            used_caps = set()
            per_page = 0

            # 1) Embedded raster images
            for img in page.get_images(full=True):
                if count >= MAX_PER_ARTICLE or per_page >= 3:
                    break
                xref = img[0]
                if xref in seen_xref:
                    continue
                try:
                    pix = pymupdf.Pixmap(doc, xref)
                except Exception:
                    continue
                if pix.width < MIN_W or pix.height < MIN_H:
                    continue
                if pix.n - pix.alpha >= 4:
                    pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
                # Skip strip/fragment images (meaningless on their own)
                if pix.height < 180 and pix.width / max(1, pix.height) > 6:
                    continue

                try:
                    bbox = page.get_image_bbox(img)
                except Exception:
                    bbox = None

                # Skip full-page scans / page backgrounds
                if bbox is not None:
                    page_area = page.rect.width * page.rect.height
                    if page_area > 0 and (bbox.width * bbox.height) / page_area > 0.55:
                        continue

                cap = nearest_caption(caps, bbox)
                if cap is None:
                    continue  # uncaptioned image: author photo / logo / cover

                fname = f"p{pno + 1:02d}_{per_page + 1:02d}.png"
                fpath = os.path.join(out_dir, fname)
                try:
                    pix.save(fpath)
                except Exception:
                    continue
                if os.path.getsize(fpath) < MIN_BYTES:
                    os.remove(fpath)
                    continue

                # Deduplicate if the same figure is embedded more than once
                digest = hashlib.md5(open(fpath, "rb").read()).hexdigest()
                if digest in seen_hash:
                    os.remove(fpath)
                    continue
                seen_hash.add(digest)

                seen_xref.add(xref)
                has_embedded = True
                used_caps.add(id(cap))
                seen_caps.add((pno, cap["label"]))
                figures.append({
                    "article_id": art_id,
                    "article": pdf_name,
                    "article_title": art.get("title"),
                    "authors": art.get("authors"),
                    "year": art.get("publication_year"),
                    "robot": art.get("robot"),
                    "page": pno + 1,
                    "figure_label": cap["label"],
                    "caption": cap["text"],
                    "kind": "table" if cap["label"].lower().startswith("tab") else "figure",
                    "relevance": classify(cap["text"]),
                    "extraction": "embedded",
                    "file": f"assets/images/articles/{slug}/{fname}",
                })
                count += 1
                per_page += 1

            # 2) Strip image clusters / vector figures (when there is no embedded raster)
            if has_embedded:
                continue

            for ci, cluster in enumerate(image_clusters(page)):
                if count >= MAX_PER_ARTICLE or per_page >= 3:
                    break
                cap = nearest_caption(caps, cluster)
                if cap is None or cap["label"].lower().startswith("tab"):
                    continue
                fname = f"p{pno + 1:02d}_c{ci + 1}.png"
                fpath = os.path.join(out_dir, fname)
                if not render_cluster(page, cluster, cap, fpath):
                    continue
                if os.path.getsize(fpath) < MIN_BYTES:
                    os.remove(fpath)
                    continue
                used_caps.add(id(cap))
                seen_caps.add((pno, cap["label"]))
                figures.append({
                    "article_id": art_id,
                    "article": pdf_name,
                    "article_title": art.get("title"),
                    "authors": art.get("authors"),
                    "year": art.get("publication_year"),
                    "robot": art.get("robot"),
                    "page": pno + 1,
                    "figure_label": cap["label"],
                    "caption": cap["text"],
                    "kind": "figure",
                    "relevance": classify(cap["text"]),
                    "extraction": "page-render",
                    "file": f"assets/images/articles/{slug}/{fname}",
                })
                count += 1
                per_page += 1
        doc.close()
        print(f"{pdf_name}: {count} figures")

    # Deduplicate if the same figure number was captured more than once in the same article
    uniq, seen = [], set()
    for f in figures:
        key = (f["article_id"], f["figure_label"].lower())
        if key in seen:
            try:
                os.remove(os.path.join(ROOT, f["file"]))
            except Exception:
                pass
            continue
        seen.add(key)
        uniq.append(f)
    figures = uniq

    # Add dimension info + assign id
    for i, f in enumerate(figures, 1):
        f["figure_id"] = i
        try:
            with Image.open(os.path.join(ROOT, f["file"])) as im:
                f["width"], f["height"] = im.size
        except Exception:
            f["width"], f["height"] = None, None

    manifest = {
        "generated_by": "tools/extract_figures.py",
        "source": "Data Bank/ (read-only extraction)",
        "note": "All images were extracted directly from 14 scientific articles. Every image requires the article name, page, and figure number.",
        "total_articles": len({f["article"] for f in figures}),
        "total_figures": len(figures),
        "figures": figures,
    }
    json.dump(manifest, open(MANIFEST, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print(f"\nTotal: {manifest['total_figures']} figures, {manifest['total_articles']} articles")
    print(f"Manifest: {MANIFEST}")


if __name__ == "__main__":
    main()
