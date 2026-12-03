# One view of a park from other distances and heights along its own line of sight -> /tmp/alt_<ID>_<view>.jpg
# Usage: viewalt.py <ID> <view> d,y[,side] d,y[,side] ...   (d = distance from the look point in ft, y = camera height, side = shift to the right in ft)
import asyncio, os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from show import *
pid, view = sys.argv[1], sys.argv[2]; alts = [[float(x) for x in a.split(',')] for a in sys.argv[3:]]
JS = "(a)=>{const p=window.__show.park,v=p.views[a[0]],V=p.camera.position.constructor;if(!v)return null;const L=v.look,P=v.pos;let nx=P[0]-L[0],nz=P[2]-L[2];const d0=Math.hypot(nx,nz);nx/=d0;nz/=d0;if(a[1]<0){p.setView(a[0],true);p.frame();return [P,L,Math.round(d0)]}const s=a[3]||0,pos=[L[0]+nx*a[1]-nz*s,a[2],L[2]+nz*a[1]+nx*s];p.views._t={pos,look:L,dir:new V(L[0]-pos[0],L[1]-pos[1],L[2]-pos[2]).normalize(),label:'t'};p.setView('_t',true);p.frame();return [pos.map(Math.round),L,Math.round(d0)]}"
async def main():
    os.makedirs('shots', exist_ok=True); shots = []
    async with async_playwright() as p:
        b = await launch(p); pg, errs = await page(b, os.getcwd(), 'desktop', (960, 600))
        await open_park(pg, pid); await pg.evaluate(HIDE_HUD)
        for k, a in enumerate([[-1, 0]] + alts):
            r = await pg.evaluate(JS, [view] + a); await pg.wait_for_timeout(600); f = f'shots/alt_{k}.png'; await pg.screenshot(path=f)
            shots.append((('now ' if k == 0 else f'd={a[0]:.0f} y={a[1]:.0f} ' + (f's={a[2]:.0f} ' if len(a) > 2 else '')) + str(r[0]), f)); print(k, a, r)
        print('errors:', errs[:4] or 'none'); await b.close()
    W, H = 640, 400; cols = 3; rows = (len(shots) + cols - 1) // cols; sh = Image.new('RGB', (W * cols, H * rows), 'white'); d = ImageDraw.Draw(sh)
    for k, (label, f) in enumerate(shots):
        x, y = (k % cols) * W, (k // cols) * H; sh.paste(Image.open(f).convert('RGB').resize((W, H)), (x, y)); os.remove(f)
        d.rectangle([x, y, x + 10 + 6 * len(label), y + 14], fill='black'); d.text((x + 4, y + 2), label, fill='white')
    sh.save(f'/tmp/alt_{pid}_{view}.jpg', quality=85); print(f'/tmp/alt_{pid}_{view}.jpg')
asyncio.run(main())
