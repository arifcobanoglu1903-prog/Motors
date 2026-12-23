import pymupdf
import sys
sys.path.insert(0, 'tools')
from extract_figures import image_clusters, caption_candidates, nearest_caption

doc = pymupdf.open('Data Bank/Kim et al. (2012) Highlighted-2.pdf')
for pno in range(len(doc)):
    page = doc[pno]
    cl = image_clusters(page)
    caps = caption_candidates(page)
    print('page', pno + 1, 'clusters', len(cl), 'caps', [(c['label'], round(c['rect'].y0)) for c in caps])
    for c in cl:
        cap = nearest_caption(caps, c)
        print('   cluster', [round(v) for v in (c.x0, c.y0, c.x1, c.y1)], '->', cap['label'] if cap else None)
