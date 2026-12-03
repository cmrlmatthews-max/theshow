# Full test of a project folder: every view of every park, walking, Escape, page errors. Usage: test_all.py [ALL|CUR|HIST|ids] [--phone]
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from show import *
ids = ids_arg(sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else 'ALL'); size = 'phone' if '--phone' in sys.argv else 'desktop'
async def main():
    async with async_playwright() as p:
        b = await launch(p); pg, errs = await page(b, os.getcwd(), size); bad = []; nviews = 0
        for i in ids:
            try:
                await open_park(pg, i)
                r = await pg.evaluate("(()=>{const p=window.__show.park,out=[];for(const v of Object.keys(p.views)){p.setView(v,true);p.frame();const c=p.camera.position;if(![c.x,c.y,c.z].every(Number.isFinite))out.push(v);}return [Object.keys(p.views).length,out,document.querySelectorAll('#views button[data-v]').length]})()")
                nviews += r[0]
                if r[1]: bad.append(f'{i}: bad camera in {r[1]}')
                if r[2] != r[0]: bad.append(f'{i}: {r[2]} view buttons for {r[0]} views')
            except Exception as e: bad.append(f'{i}: {str(e)[:120]}')
        print(f'{size}: parks {len(ids)}, views {nviews}, problems:', bad or 'none')
        # walking (keyboard), then Escape closes the 3D view and gives the page back
        await open_park(pg, 'ATL'); await pg.evaluate("window.__show.park.setView('home', true)")
        z0 = await pg.evaluate("window.__show.park.camera.position.z")
        await pg.keyboard.down('w'); await pg.wait_for_timeout(1500); await pg.keyboard.up('w')
        z1 = await pg.evaluate("window.__show.park.camera.position.z"); print('walk: z', round(z0, 1), '->', round(z1, 1))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        print('park hidden after Esc:', await pg.evaluate("document.querySelector('#park').hidden"))
        print('errors:', errs[:8] or 'none'); await b.close()
asyncio.run(main())
