# Screenshots of the 3D view with its interface (time control open) at computer, iPad and phone size. Usage: uishot.py <ID> [M/D@H]
import asyncio, os, sys
from PIL import Image
sys.path.insert(0, '/home/claude/lvl6'); from show import *
async def main():
    pid = sys.argv[1]; tm = parse_time(sys.argv[2]) if len(sys.argv) > 2 else None; shots = []
    async with async_playwright() as p:
        b = await launch(p)
        for size in ('desktop', 'ipad', 'phone'):
            pg, errs = await page(b, os.getcwd(), size); await open_park(pg, pid)
            if tm: await set_time(pg, tm)
            if await pg.evaluate("document.querySelector('#sunbox').hidden"): await pg.locator('#sun-btn').click()
            await pg.wait_for_timeout(1500); f = f'shots/ui_{size}.png'; await pg.screenshot(path=f); shots.append(f)
            print(size, 'time:', await pg.evaluate("JSON.stringify(window.__show.park.getTime())"), '| say:', await pg.evaluate("document.querySelector('#sun-say').textContent"), '| errors:', errs[:3] or 'none')
            await pg.context.close()
        await b.close()
    ims = [Image.open(f).convert('RGB') for f in shots]; h = 800
    ims = [im.resize((int(im.width * h / im.height), h)) for im in ims]
    o = Image.new('RGB', (sum(i.width for i in ims) + 20, h), 'white'); x = 0
    for im in ims: o.paste(im, (x, 0)); x += im.width + 10
    o.save('/tmp/ui6.jpg', quality=85); print('/tmp/ui6.jpg', o.size)
asyncio.run(main())
