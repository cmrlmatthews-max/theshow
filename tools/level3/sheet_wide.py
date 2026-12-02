# Usage: python3 sheet_wide.py <ID> <homeX> <homeY> <secondX> <secondY>
#    or: python3 sheet_wide.py <ID> <homeX> <homeY> --bearing <deg>   (former parks: compass bearing home plate -> center field)
# Pixel positions in /home/claude/refs/<ID>/wide.png (2400 x 1800, 1.6404 ft per pixel, north up): the tip of home
# plate and second base. Crop and enlarge the infield to find them (the diamond is about 55 px across).
# Writes wide_survey.png (with grid) and wide_plain.png in model coordinates: home plate at the origin, center field
# up (negative z), right field to the right (positive x). 0.5 px per foot. x from -2000 to +2000 ft, z from -2200 (top)
# to +1800 ft (bottom). Grid lines every 100 ft (bold every 500 ft), labels "x,z" every 500 ft, red rings every 500 ft.
import sys, math
from PIL import Image, ImageDraw, ImageFont
ID = sys.argv[1]
if '--bearing' in sys.argv:
    # Former parks: home plate pixel and the compass bearing from home plate to center field (0 = north, 90 = east).
    hx, hy = float(sys.argv[2]), float(sys.argv[3]); brg = math.radians(float(sys.argv[sys.argv.index('--bearing') + 1]))
    sx, sy = hx + 100 * math.sin(brg), hy - 100 * math.cos(brg)
else:
    hx, hy, sx, sy = map(float, sys.argv[2:6])
FT = 1.6404; S = 0.5; X0, Z0, X1, Z1 = -2000, -2200, 2000, 1800
W, H = int((X1 - X0) * S), int((Z1 - Z0) * S)
ux, uy = sx - hx, sy - hy; l = math.hypot(ux, uy); ux, uy = ux / l, uy / l
rx, ry = -uy, ux
src = Image.open(f'/home/claude/refs/{ID}/wide.png')
a = rx / (S * FT); b = -ux / (S * FT); c = hx + (X0 * rx - Z0 * ux) / FT
d = ry / (S * FT); e = -uy / (S * FT); f = hy + (X0 * ry - Z0 * uy) / FT
img = src.transform((W, H), Image.AFFINE, (a, b, c, d, e, f), resample=Image.BICUBIC, fillcolor=(40, 40, 40))
img.save(f'/home/claude/refs/{ID}/wide_plain.png')
g = ImageDraw.Draw(img, 'RGBA'); P = lambda x, z: ((x - X0) * S, (z - Z0) * S)
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 11)
except Exception: font = ImageFont.load_default()
for x in range(X0, X1 + 1, 100): g.line([P(x, Z0), P(x, Z1)], fill=(255, 255, 255, 110 if x % 500 == 0 else 35))
for z in range(Z0, Z1 + 1, 100): g.line([P(X0, z), P(X1, z)], fill=(255, 255, 255, 110 if z % 500 == 0 else 35))
for x in range(X0, X1 + 1, 500):
    for z in range(-2000, Z1 + 1, 500):
        px, py = P(x, z); g.text((px + 2, py + 1), f'{x},{z}', fill=(255, 230, 60, 230), font=font)
cx, cy = P(0, 0)
for r in range(500, 3001, 500): g.ellipse([cx - r * S, cy - r * S, cx + r * S, cy + r * S], outline=(255, 60, 60, 150))
g.line([P(0, 0), P(0, -600)], fill=(255, 60, 60, 200), width=2)
img.save(f'/home/claude/refs/{ID}/wide_survey.png'); print('ok', W, H)
