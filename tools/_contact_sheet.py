import json
from PIL import Image, ImageDraw

m = json.load(open('knowledge_base/article_figures.json', encoding='utf-8'))
figs = m['figures']


def sheet(items, out, cols=6, cell=(300, 240)):
    rows = (len(items) + cols - 1) // cols
    img = Image.new('RGB', (cols * cell[0], rows * cell[1]), (8, 12, 18))
    d = ImageDraw.Draw(img)
    for i, f in enumerate(items):
        x = (i % cols) * cell[0]
        y = (i // cols) * cell[1]
        try:
            im = Image.open(f['file']).convert('RGB')
            im.thumbnail((cell[0] - 10, cell[1] - 30))
            img.paste(im, (x + 5, y + 24))
        except Exception:
            pass
        d.text((x + 4, y + 4), "%d a%s p%s %s" % (f['figure_id'], f['article_id'], f['page'], f['figure_label']), fill=(0, 210, 255))
    img.save(out)
    print(out, len(items))


motor = [f for f in figs if f['relevance'] == 'motor']
sheet(motor, 'C:/Users/ARGE/AppData/Local/Temp/opencode/motor_figs.png')
for f in motor:
    print(f['figure_id'], 'a%s' % f['article_id'], 'p%s' % f['page'], f['figure_label'], '|', f['caption'][:90], '|', f['file'])
