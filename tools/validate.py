#!/usr/bin/env python3
"""MOTORVERSE integrity check (new structure: subheadings + 3D motor detail).

Usage:  python tools/validate.py
Exit code: 0 if all checks pass, otherwise 1.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FAILURES = []


def check(cond, label, detail=""):
    print(f"  [{'PASS' if cond else 'FAIL'}] {label}" + (f" — {detail}" if detail else ""))
    if not cond:
        FAILURES.append(label)
    return cond


def main():
    print("MOTORVERSE integrity check — root:", ROOT)

    # --- 1. Knowledge base ------------------------------------------------
    print("\n1) Data Bank knowledge base")
    try:
        kb = json.loads((ROOT / "knowledge_base/technical_knowledge_base.json").read_text(encoding="utf-8"))
    except Exception as exc:  # noqa: BLE001
        check(False, "JSON is readable", str(exc))
        kb = {}
    arts = kb.get("articles", [])
    params = kb.get("technical_parameters", [])
    check(len(arts) == 14, f"14 article records ({len(arts)})")
    check(len(params) == 46, f"46 technical parameters ({len(params)})")
    ids = [a.get("article_id") for a in arts]
    check(sorted(ids) == list(range(1, 15)), "Article IDs 1..14 unique")
    pids = [p.get("param_id") for p in params]
    check(len(set(pids)) == len(pids), "Parameter IDs unique")
    check(not [p["param_id"] for p in params if p.get("article_id") not in ids],
          "Parameter->record references are valid")
    check(not [p["param_id"] for p in params if (p.get("parameter_unit") or "") == "kg/cm"],
          "Unit spelling has no errors (no kg/cm)")

    # --- 2. Content library -----------------------------------------------
    print("\n2) Motor content library (js/content.js)")
    content = (ROOT / "js/content.js").read_text(encoding="utf-8")
    m = re.search(r"MOTOR_ORDER\s*=\s*\[([^\]]+)\]", content)
    order = re.findall(r'"([\w\-]+)"', m.group(1)) if m else []
    check(len(order) == 7, f"7 motor families in order ({len(order)})")
    images_js = (ROOT / "js/images.js").read_text(encoding="utf-8")
    for mid in order:
        check(mid in content, f"{mid}: content definition present")
        svg = re.search(r'"' + re.escape(mid) + r'":\s*"((?:motors|categories|components)/[\w\-]+\.svg)"', images_js)
        check(bool(svg) and (ROOT / "assets/images" / svg.group(1)).is_file(),
              f"{mid}: illustration file present", svg.group(1) if svg else "no mapping")
    ref_ids = set()
    for arr in re.findall(r"paramIds:\s*\[([0-9,\s]*)\]", content):
        ref_ids.update(int(x) for x in arr.split(",") if x.strip())
    check(ref_ids <= set(pids), f"paramIds references exist in the knowledge base ({len(ref_ids)} parameters)")

    # --- 3. Pages and new structure ---------------------------------------
    print("\n3) Page structure (index / research / selection)")
    pages = {
        "index.html": ['id="backBtn"', 'href="research.html"', 'href="selection.html"', "js/motor3d.js", "js/content.js"],
        "research.html": ['id="researchBackBtn"', 'href="selection.html"', 'id="userPdfInput"', "js/content.js"],
        "selection.html": ['id="selBackBtn"', 'href="research.html"', "nav-search-form"],
    }
    for name, needles in pages.items():
        html = (ROOT / name).read_text(encoding="utf-8")
        check('name="description"' in html, f"{name}: meta description")
        check('rel="icon"' in html, f"{name}: favicon")
        for n in needles:
            check(n in html, f"{name}: {n}")
        for asset in re.findall(r'(?:href|src)="(css/[^"]+|js/[^"]+)"', html):
            check((ROOT / asset).is_file(), f"{name}: asset present ({asset})")
        check("figures.html" not in html and "lab.html" not in html, f"{name}: no legacy page links")

    app_js = (ROOT / "js/app.js").read_text(encoding="utf-8")
    research_js = (ROOT / "js/research.js").read_text(encoding="utf-8")
    motor3d_js = (ROOT / "js/motor3d.js").read_text(encoding="utf-8")
    check("renderMotorDetail" in app_js and "mountMotor3D" in app_js, "app.js: motor detail + 3D view connected")
    check("MOTOR3D_PART_DEFS" in motor3d_js or "PART_DEFS" in motor3d_js, "motor3d.js: part definitions present")
    check("aiIntentAnswer" in research_js, "research.js: AI intent engine present")
    for label, text in [("app.js", app_js), ("research.js", research_js)]:
        check("figures.html" not in text and "figureStripHtml" not in text, f"{label}: no academic archive links")

    print("\n" + "=" * 60)
    if FAILURES:
        print(f"RESULT: FAIL — {len(FAILURES)} checks failed")
        for f in FAILURES:
            print("  -", f)
        return 1
    print("RESULT: ALL CHECKS PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
