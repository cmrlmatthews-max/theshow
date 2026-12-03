# One view of many parks. Usage: sheet_all.py <view> <ALL|CUR|HIST|ids> [--time M/D@H] [--phone] [--tag NAME]
#   -> shots/all_<tag>_<ID>.png (560 x 350) and contact sheets /tmp/cs_<tag>_<n>.jpg (15 parks each). Run inside a project folder.
import asyncio, os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from show import *
a = sys.argv[1:]; view, ids = a[0], ids_arg(a[1])
tm = parse_time(a[a.index('--time') + 1]) if '--time' in a else None
tag = a[a.index('--tag') + 1] if '--tag' in a else view + ('_t' if tm else '')
async def main():
    os.makedirs('shots', exist_ok=True); bad = []
    async with async_playwright() as p:
        b = await launch(p); pg, errs = await page(b, os.getcwd(), 'phone' if '--phone' in a else 'desktop', None if '--phone' in a else (960, 600))
        for i in ids:
            try:
                await open_park(pg, i)
                if tm: await set_time(pg, tm)
                ok = await pg.evaluate("(v)=>{const p=window.__show.park;if(!p.views[v])return false;p.setView(v,true);p.frame();%s;return true}" % HIDE_HUD, view)
                if not ok: bad.append(i + ':no view')
                await pg.wait_for_timeout(500); await pg.screenshot(path=f'shots/all_{tag}_{i}.png')
            except Exception as e: bad.append(i + ':' + str(e)[:80])
        print('errors:', errs[:8] or 'none', '| problems:', bad or 'none'); await b.close()
    done = [i for i in ids if os.path.exists(f'shots/all_{tag}_{i}.png')]
    for n in range(0, len(done), 15):
        sub = done[n:n + 15]; im0 = Image.open(f'shots/all_{tag}_{sub[0]}.png'); w, h = im0.size; cols = 5; rows = (len(sub) + cols - 1) // cols
        sh = Image.new('RGB', (w * cols, h * rows), 'white'); d = ImageDraw.Draw(sh)
        for k, i in enumerate(sub):
            x, y = (k % cols) * w, (k // cols) * h; sh.paste(Image.open(f'shots/all_{tag}_{i}.png').convert('RGB'), (x, y))
            d.rectangle([x, y, x + 10 + 7 * len(i), y + 15], fill='black'); d.text((x + 4, y + 2), i, fill='white')
        sh.resize((sh.width // 2, sh.height // 2)).save(f'/tmp/cs_{tag}_{n // 15 + 1}.jpg', quality=84); print(f'/tmp/cs_{tag}_{n // 15 + 1}.jpg')
asyncio.run(main())
