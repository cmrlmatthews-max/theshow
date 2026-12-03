# Click-path test of the combined page: search for a former ballpark, open its card, enter the 3D view with the page's own button.
import asyncio, os, sys
sys.path.insert(0, '/home/claude/lvl6'); from show import *
async def main():
    async with async_playwright() as p:
        b = await launch(p)
        for size in ('desktop', 'phone'):
            pg, errs = await page(b, os.getcwd(), size)
            box = pg.locator('#search-in')
            await box.click(); await box.fill('Ebbets'); await pg.wait_for_timeout(500)
            opts = await pg.evaluate("[...document.querySelectorAll('[role=option]')].map(o=>o.textContent.trim().slice(0,60))")
            await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f'shots/click_{size}_card.png')
            n0 = await pg.evaluate("window.__show.parkTrace.length")
            en = pg.locator('#enter').first
            vis = await en.is_visible()
            if vis:
                await en.click(); await pg.wait_for_function(WAIT, arg=n0, timeout=200000); await pg.wait_for_timeout(2500)
                info = await pg.evaluate("({title:document.querySelector('#park-title').textContent,tag:document.querySelector('#park-tag').textContent.slice(0,16),views:Object.keys(window.__show.park.views).length,buttons:document.querySelectorAll('#views button').length,url:location.search})")
                await pg.screenshot(path=f'shots/click_{size}_park.png')
            else: info = 'enter button not visible'
            print(size, '| options:', opts[:3], '| year:', await pg.evaluate("window.__show.year"), '|', info, '| errors:', errs[:4] or 'none')
            await pg.context.close()
        await b.close()
asyncio.run(main())
