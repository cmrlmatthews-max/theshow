# Test of the Time & Light panel through the interface itself: the address (t=, lt=), the quick buttons, the slider and the lights switch.
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from show import *
STATE = "()=>{const p=window.__show.park,t=p.getTime();return {h:t.hours,alt:Math.round(t.alt*10)/10,lights:t.lights,say:document.querySelector('#sun-say').textContent,clock:document.querySelector('#sun-clock').textContent,date:document.querySelector('#sun-date').value,url:location.search}}"
async def main():
    async with async_playwright() as p:
        b = await launch(p)
        for size in ('desktop', 'phone'):
            pg, errs = await page(b, os.getcwd(), size); base = pg.url.split('?')[0]
            await pg.goto(base + '?c=BOS&v=3d&t=9-25-20.5&lt=on'); await pg.wait_for_function("window.__show&&window.__show.park&&window.__show.parkTrace.length&&window.__show.parkTrace[window.__show.parkTrace.length-1].e==='build-end'", timeout=300000)
            await pg.wait_for_timeout(800)
            if await pg.evaluate("document.querySelector('#sunbox').hidden"): await pg.locator('#sun-btn').click()
            print(size, 'from the address:', await pg.evaluate(STATE))
            await pg.locator('#sunbox button[data-h="13.0833"]').click(); await pg.wait_for_timeout(400); print(size, 'Day game:', await pg.evaluate(STATE))
            await pg.locator('#sunbox button[data-h="19.0833"]').click(); await pg.wait_for_timeout(400); print(size, 'Night game:', await pg.evaluate(STATE))
            await pg.evaluate("()=>{const s=document.querySelector('#sun-time');s.value=1290;s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))}"); await pg.wait_for_timeout(400); print(size, 'slider 21:30:', await pg.evaluate(STATE))
            for lab in ('Off', 'Auto'):
                await pg.locator('#sunbox button', has_text=lab).last.click(); await pg.wait_for_timeout(300); print(size, 'lights', lab + ':', await pg.evaluate(STATE))
            await pg.screenshot(path=f'shots/uitest_{size}.png'); print(size, 'errors:', errs[:3] or 'none'); await pg.context.close()
        await b.close()
asyncio.run(main())
