# Usage: python3 grab_wide.py <ID> <path1> ... <path9>
# The 9 paths are the "[Image source: ...]" files of the 9 screenshots, in tile order: top row left to right,
# middle row, bottom row. Tiles were requested at size=800,600, so the browser shows each image smaller with a dark
# border; this crops the border, scales each tile to 800 x 600, joins them into /home/claude/refs/<ID>/wide.png
# (2400 x 1800 px, north up, 1.6404 ft per pixel = 0.5 m), and writes /home/claude/refs/<ID>/READY_WIDE.
import os, sys
from PIL import Image
ID, paths = sys.argv[1], sys.argv[2:]
assert len(paths) == 9, 'need 9 screenshot paths'
d = f'/home/claude/refs/{ID}'; os.makedirs(d, exist_ok=True)
m = Image.new('RGB', (2400, 1800))
for i, p in enumerate(paths):
    im = Image.open(p).convert('RGB'); assert im.size == (800, 600), (p, im.size)
    if max(e[1] for e in im.crop((0, 0, 800, 30)).getextrema()) > 60 and im.getpixel((5, 5))[0] > 200:
        sys.exit(f'tile {i} looks like an error page: {p}')
    im = im.crop((87.5, 65.625, 712.5, 534.375)).resize((800, 600), Image.LANCZOS)
    m.paste(im, ((i % 3) * 800, (i // 3) * 600))
m.save(f'{d}/wide.png'); open(f'{d}/READY_WIDE', 'w').write('ok\n'); print('READY_WIDE', ID)
