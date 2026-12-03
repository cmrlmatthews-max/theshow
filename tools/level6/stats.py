# Draw calls and triangles of one park at computer size and phone size. Run inside a working copy, through qlock:
#   python3 /home/claude/lvl6/qlock.py timeout 280 python3 /home/claude/lvl6/stats.py <ID>
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from show import *
async def main():
    async with async_playwright() as p:
        b = await launch(p)
        for size in ('desktop', 'phone'):
            pg, errs = await page(b, os.getcwd(), size)
            try:
                ms = await open_park(pg, sys.argv[1])
                await pg.evaluate("(()=>{const p=window.__show.park;for(const v of Object.keys(p.views)){p.setView(v,true);p.frame();}p.setView('aerial',true);p.frame();})()")
                st = await pg.evaluate(COUNT); bc, bt = BUDGET[size]
                print(f'{size}: calls {st["calls"]} (limit {bc}), triangles {st["tri"]} (limit {bt}), build {ms} ms', 'OVER BUDGET' if st['calls'] > bc or st['tri'] > bt else 'ok', '| errors:', errs[:4] or 'none')
            except Exception as e: print(size, 'FAILED', str(e)[:300], '| errors:', errs[:4])
            await pg.context.close()
        await b.close()
asyncio.run(main())
