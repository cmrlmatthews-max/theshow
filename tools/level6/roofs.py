# Moving roofs: each park closed and open, by day and at night -> /tmp/roofs.jpg. Run inside a project folder through qlock.
import asyncio, os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from show import *
ids = sys.argv[1].split(',') if len(sys.argv) > 1 else "TOR HOU SEA TEX MIA MIL ARI".split()
ROOF = "(w)=>{const p=window.__show.park;if(!p.roof)return 0;p.roofGoal=p.roofT=w;p._placeRoof();p.renderer.shadowMap.needsUpdate=true;p._applyLight();return 1}"
SHOTS = [('aerial', 1, (7, 4, 17), 'closed day'), ('home', 1, (7, 4, 17), 'closed day'), ('upper', 1, (7, 4, 21.5), 'closed night'), ('aerial', 1, (7, 4, 21.5), 'closed night'), ('aerial', 0, (7, 4, 21.5), 'open night'), ('home', 0, (7, 4, 21.5), 'open night')]
async def main():
    os.makedirs('shots', exist_ok=True); rows = []
    async with async_playwright() as p:
        b = await launch(p); pg, errs = await page(b, os.getcwd(), 'desktop', (960, 600))
        for i in ids:
            await open_park(pg, i); await pg.evaluate(HIDE_HUD); row = []
            for v, w, tm, label in SHOTS:
                ok = await pg.evaluate(ROOF, w); await set_time(pg, tm)
                await pg.evaluate("(v)=>{const p=window.__show.park;p.setView(p.views[v]?v:'aerial',true);p.frame()}", v); await pg.wait_for_timeout(600)
                f = f'shots/roof_{i}_{len(row)}.png'; await pg.screenshot(path=f); row.append((f'{i} {v} {label}' + ('' if ok else ' (no roof list)'), f))
            rows.append(row)
        print('errors:', errs[:6] or 'none'); await b.close()
    W, H = 400, 250; sh = Image.new('RGB', (W * len(SHOTS), H * len(rows)), 'white'); d = ImageDraw.Draw(sh)
    for r, row in enumerate(rows):
        for c, (label, f) in enumerate(row):
            sh.paste(Image.open(f).convert('RGB').resize((W, H)), (c * W, r * H)); os.remove(f)
            d.rectangle([c * W, r * H, c * W + 10 + 6 * len(label), r * H + 14], fill='black'); d.text((c * W + 4, r * H + 2), label, fill='white')
    sh.save('/tmp/roofs.jpg', quality=84); print('/tmp/roofs.jpg')
asyncio.run(main())
