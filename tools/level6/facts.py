# Facts of each park after the build: flood disc (centre, radius, roof line), bearing, zone, sun at 7/4 21:30, lights. Run inside a project folder.
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from show import *
ids = ids_arg(sys.argv[1]) if len(sys.argv) > 1 else ALL
JS = """()=>{const p=window.__show.park;p.setTime(7,4,21.5);const t=p.getTime(),n=p.flood;
 return {flood:n?[Math.round(n.x),Math.round(n.y),Math.round(n.z),Math.round(n.w)]:null,zone:p.zone,bearing:p.bearing,alt:Math.round(t.alt*10)/10,night:t.night,lights:t.lights,views:Object.keys(p.views).length}}"""
async def main():
    async with async_playwright() as p:
        b = await launch(p); pg, errs = await page(b, os.getcwd(), 'desktop')
        for i in ids:
            try:
                await open_park(pg, i); await pg.evaluate("window.__show.park.frame()"); print(f'{i:26s}', await pg.evaluate(JS))
            except Exception as e: print(i, 'PROBLEM', str(e)[:100])
        print('errors:', errs[:5] or 'none'); await b.close()
asyncio.run(main())
