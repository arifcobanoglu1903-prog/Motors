import pymupdf, sys

doc = pymupdf.open('Data Bank/Kim et al. (2012) Highlighted-2.pdf')
for pno in range(len(doc)):
    page = doc[pno]
    imgs = page.get_images(full=True)
    infos = page.get_image_info(xrefs=True)
    draws = page.get_drawings()
    print('page', pno + 1, 'images', len(imgs), 'info', len(infos), 'drawings', len(draws))
    for inf in infos[:6]:
        print('   bbox', [round(v) for v in inf['bbox']], 'w', inf.get('width'), 'h', inf.get('height'), 'xref', inf.get('xref'))
