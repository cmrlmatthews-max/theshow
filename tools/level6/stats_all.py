# Draw calls and triangles of many parks. Usage: stats_all.py <ALL|CUR|HIST|ids> [json file]   (run inside a project folder)
import asyncio, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from show import *
ids = ids_arg(sys.argv[1])
async def main():
    res = {i: {} for i in ids}
    async with async_playwright() as p:
        b = await launch(p)
        for size in ('desktop', 'phone'):
            pg, errs = await page(b, os.getcwd(), size)
            for i in ids:
                try:
                    ms = await open_park(pg, i)
                    await pg.evaluate("(()=>{const p=window.__show.park;for(const v of Object.keys(p.views)){p.setView(v,true);p.frame();}p.setView('aerial',true);p.frame();})()")
                    st = await pg.evaluate(COUNT); res[i][size] = (st['calls'], st['tri'], ms)
                except Exception as e: res[i][size] = ('FAILED', str(e)[:120], 0)
            print(size, 'errors:', errs[:6] or 'none', flush=True); await pg.context.close()
        await b.close()
    over = 0
    for i in ids:
        d, ph = res[i].get('desktop'), res[i].get('phone'); flag = ''
        if 'FAILED' in (d[0], ph[0]) or d[0] > 800 or d[1] > 1000000 or ph[0] > 250 or ph[1] > 90000: flag = ' <-- OVER or FAILED'; over += 1
        print(f'{i:26} desktop {d[0]}/{d[1]} ({d[2]} ms)   phone {ph[0]}/{ph[1]} ({ph[2]} ms){flag}')
    print('parks over budget or failed:', over)
    if len(sys.argv) > 2: json.dump(res, open(sys.argv[2], 'w'))
asyncio.run(main())
