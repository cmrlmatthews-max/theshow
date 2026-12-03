# Test of the shared guard: a parking lot is laid over the whole park; no car may stay on the field, in the stands or under a deck.
# Usage (inside a project folder, through qlock): cartest.py <ID> [<ID> ...] -> shots/cartest_<ID>.png and counts.
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from show import *
JS = """()=>{const p=window.__show.park,e=p.env,sur=p.group.getObjectByName('surroundings');
 const n0=[];sur.traverse(o=>{if(o.isInstancedMesh)n0.push(o)});
 e.config({maxCars:20000});
 e.area([[-800,-1000],[800,-1000],[800,500],[-800,500]],'parking',{cars:1,y:-2.2,stripes:false});
 const t0=performance.now();sur.userData.envFinal&&sur.userData.envFinal();const ms=performance.now()-t0;
 let cars=0,onField=0;const M=new p.camera.matrix.constructor(),V=new p.camera.position.constructor();
 const inside=(poly,x,z)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
 sur.traverse(o=>{if(!o.isInstancedMesh||n0.includes(o))return;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);V.setFromMatrixPosition(M);cars++;if(inside(p.fieldPoly,V.x,V.z))onField++}});
 p.views.top={pos:[0,1700,-250],look:[0,0,-251],dir:new V.constructor(0,-1,-0.0006).normalize(),label:'top'};p.setView('top',true);p.frame();
 return {cars,onField,ms:Math.round(ms)}}"""
async def main():
    os.makedirs('shots', exist_ok=True)
    async with async_playwright() as p:
        b = await launch(p); pg, errs = await page(b, os.getcwd(), 'desktop')
        for pid in sys.argv[1:]:
            await open_park(pg, pid); await pg.evaluate(HIDE_HUD)
            r = await pg.evaluate(JS); await pg.wait_for_timeout(900); await pg.screenshot(path=f'shots/cartest_{pid}.png')
            print(pid, r)
        print('errors:', errs[:5] or 'none'); await b.close()
asyncio.run(main())
