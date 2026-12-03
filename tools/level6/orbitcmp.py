# Orbit views of the modules that give their own look point: A = turn about the park centre (the look is ignored),
# B = turn about the look point. Pairs side by side -> /tmp/orb_<n>.jpg. Run inside a project folder through qlock.
import asyncio, os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from show import *
ids = ids_arg(sys.argv[1]) if len(sys.argv) > 1 else ALL
LIST = "()=>{const p=window.__show.park,t=p.orbitTarget;return Object.entries(p.views).filter(([k,v])=>v.orbit&&v.look&&Math.hypot(v.look[0]-t.x,v.look[1]-t.y,v.look[2]-t.z)>25).map(([k,v])=>[k,v.label])}"
SHOT = "(a)=>{const p=window.__show.park,v=p.views[a[0]],t=p.orbitTarget.clone();if(a[1])p.orbitTarget.set(v.look[0],v.look[1],v.look[2]);p.setView(a[0],true);p.frame();p.orbitTarget.copy(t)}"
async def main():
    os.makedirs('shots', exist_ok=True); pairs = []
    async with async_playwright() as p:
        b = await launch(p); pg, errs = await page(b, os.getcwd(), 'desktop', (640, 400))
        for i in ids:
            try:
                await open_park(pg, i); await pg.evaluate(HIDE_HUD)
                for k, label in await pg.evaluate(LIST):
                    fs = []
                    for m in (0, 1):
                        await pg.evaluate(SHOT, [k, m]); await pg.wait_for_timeout(450); f = f'shots/orb_{i}_{k}_{m}.png'; await pg.screenshot(path=f); fs.append(f)
                    pairs.append((f'{i} {k} ({label})', fs))
            except Exception as e: print('PROBLEM', i, str(e)[:100])
        print('errors:', errs[:6] or 'none', '| pairs:', len(pairs)); await b.close()
    W, H = 400, 250; per = 12
    for n in range(0, len(pairs), per):
        sub = pairs[n:n + per]; rows = (len(sub) + 2) // 3; sh = Image.new('RGB', (W * 6 + 20, (H + 4) * rows), 'white'); d = ImageDraw.Draw(sh)
        for q, (label, fs) in enumerate(sub):
            x, y = (q % 3) * (2 * W + 10), (q // 3) * (H + 4)
            for m, f in enumerate(fs): sh.paste(Image.open(f).convert('RGB').resize((W, H)), (x + m * W, y)); os.remove(f)
            d.rectangle([x, y, x + 12 + 7 * len(label), y + 15], fill='black'); d.text((x + 4, y + 2), label, fill='white')
            d.rectangle([x + W, y, x + W + 18, y + 15], fill='#aa0000'); d.text((x + W + 5, y + 2), 'B', fill='white')
        sh.save(f'/tmp/orb_{n // per + 1}.jpg', quality=82); print(f'/tmp/orb_{n // per + 1}.jpg')
asyncio.run(main())
