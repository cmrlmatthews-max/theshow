# Look at one park. Run it inside your working copy (it reads ./dist/index.html), through qlock:
#   python3 /home/claude/lvl6/qlock.py timeout 280 python3 /home/claude/lvl6/look.py <ID> [options]
# Options:
#   --views a,b,c          views to render (default: every view of the park)
#   --time M/D@H           local date and clock time at the park, for example 7/4@21.5 = July 4, 9:30 pm. May be given several times.
#   --night                same as --time 7/4@21.5
#   --phone                phone size and phone model (390 x 844). Default: computer size (1280 x 800).
#   --cam x,y,z,lx,ly,lz   one extra shot from a free camera (position, look-at point; model feet). May be given several times.
#   --roof open|closed     position of a moving roof (default: as the park opens)
#   --big                  also save each shot at full size: shots/<out>_<view>[_time].png
#   --out NAME             name of the contact sheet (default: look) -> shots/NAME.jpg
#   --split                with several --time options: one sheet for each time -> shots/NAME_1.jpg, shots/NAME_2.jpg, ...
# Output: one contact sheet (3 shots per row, each with a label), the page errors, and the draw calls and triangles.
import asyncio, os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from show import *
a = sys.argv[1:]; pid = a[0]
def opt(name, many=False):
    v = [a[i + 1] for i, x in enumerate(a) if x == name and i + 1 < len(a)]
    return v if many else (v[0] if v else None)
size = 'phone' if '--phone' in a else 'desktop'
times = [parse_time(t) for t in opt('--time', True)] + ([(7, 4, 21.5)] if '--night' in a else [])
cams = [[float(v) for v in c.split(',')] for c in opt('--cam', True)]
out = opt('--out') or 'look'; big = '--big' in a
async def main():
    root = os.getcwd(); os.makedirs('shots', exist_ok=True)
    async with async_playwright() as p:
        b = await launch(p); pg, errs = await page(b, root, size)
        ms = await open_park(pg, pid)
        if opt('--roof'):                              # --roof open|closed: a moving roof jumps to that position
            r = await pg.evaluate("(w)=>{const p=window.__show.park;if(!p.roof)return 0;p.roofGoal=p.roofT=w;p._placeRoof();p.renderer.shadowMap.needsUpdate=true;p._applyLight();return 1}", 1 if opt('--roof') == 'closed' else 0)
            if not r: print('NOTE: this park has no moving roof; --roof does nothing.')
        views = (opt('--views') or '').split(',') if opt('--views') else await pg.evaluate("Object.keys(window.__show.park.views)")
        for k, c in enumerate(cams):
            await pg.evaluate("(a)=>{const p=window.__show.park,V=p.camera.position.constructor,c=a[1];p.views[a[0]]={pos:c.slice(0,3),look:c.slice(3,6),dir:new V(c[3]-c[0],c[4]-c[1],c[5]-c[2]).normalize(),label:a[0]}}", [f'cam{k + 1}', c]); views.append(f'cam{k + 1}')
        await pg.evaluate(HIDE_HUD)
        shots = []
        for tm in (times or [None]):
            label_t = ''
            if tm:
                if not await set_time(pg, tm): print('NOTE: this page has no sun system (park.setTime); the time option does nothing.')
                else: label_t = f' {tm[0]}/{tm[1]} {int(tm[2])}:{int(round(tm[2] % 1 * 60)):02d}'
            for v in views:
                ok = await pg.evaluate("(v)=>{const p=window.__show.park;if(!p.views[v])return false;p.setView(v,true);p.frame();return true}", v)
                if not ok: print('NOTE: no view named', v); continue
                await pg.wait_for_timeout(700)
                png = f'shots/{out}_{v}{label_t.strip().replace("/", "-").replace(" ", "_").replace(":", "")}.png'
                await pg.screenshot(path=png); shots.append((v + label_t, png))
        st = await pg.evaluate(COUNT); bc, bt = BUDGET[size]
        print(f'{pid} {size}: calls {st["calls"]} (limit {bc}), triangles {st["tri"]} (limit {bt}), build {ms} ms', 'OVER BUDGET' if st['calls'] > bc or st['tri'] > bt else '')
        print('errors:', errs[:6] or 'none')
        await b.close()
    if not shots: return
    w, h, _ = SIZES[size]; f = 0.5 if size == 'desktop' else 0.6; tw, th = int(w * f), int(h * f); cols = 3 if size == 'desktop' else 5
    per = len(views) if ('--split' in a and len(times) > 1) else len(shots)          # --split: one sheet for each time
    groups = [shots[i:i + per] for i in range(0, len(shots), per)]
    for n, grp in enumerate(groups):
        rows = (len(grp) + cols - 1) // cols; sheet = Image.new('RGB', (tw * cols, th * rows), 'white'); d = ImageDraw.Draw(sheet)
        for k, (label, png) in enumerate(grp):
            x, y = (k % cols) * tw, (k // cols) * th
            sheet.paste(Image.open(png).convert('RGB').resize((tw, th)), (x, y))
            d.rectangle([x, y, x + 9 + 7 * len(label), y + 16], fill='black'); d.text((x + 4, y + 2), label, fill='white')
            if not big: os.remove(png)
        name = f'shots/{out}_{n + 1}.jpg' if len(groups) > 1 else f'shots/{out}.jpg'
        sheet.save(name, quality=86); print(f'sheet: {name} ({len(grp)} shots)')
asyncio.run(main())
