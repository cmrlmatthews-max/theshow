# Shared helpers of the level 6 test tools. The page under test is dist/index.html of a project folder.
import asyncio, json, os, sys
from playwright.async_api import async_playwright
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox']
CUR = "BAL BOS NYY TBR TOR CWS CLE DET KC MIN ATH HOU LAA SEA TEX ATL MIA NYM PHI WSH CHC CIN MIL PIT STL ARI COL LAD SD SF".split()
HIST = "H-ebbets-field H-polo-grounds H-forbes-field H-tiger-stadium-detroit H-yankee-stadium-1923 H-crosley-field H-shibe-park H-comiskey-park H-sportsmans-park H-griffith-stadium H-shea-stadium H-astrodome".split()
ALL = CUR + HIST
def ids_arg(a): return {'ALL': ALL, 'CUR': CUR, 'HIST': HIST}.get(a) or a.split(',')
# The record of a park: current parks come from the page data; former parks get the same fields the page gives them.
REC = "(id)=>{const S=window.__show;if(id.startsWith('H-')){const p=S.history.park(id.slice(2));return {id:id,stadium:p.name,team:p.name,city:p.city,state:p.state,country:p.country,lat:p.lat,lon:p.lon,colors:['#7a5c3c','#c9a227'],capacity:p.capacity??20000,opened:p.opened,closed:p.closed,roof:p.roof,surface:p.surface,dimensions_ft:p.dimensions_ft,wall_ft:p.wall_ft};}return S.byId.get(id);}"
WAIT = "(n)=>{const t=window.__show.parkTrace,l=t[t.length-1];return t.length>n&&(l.e==='build-end'||(l.e==='build-start'&&document.querySelector('#park-loading').hidden))}"
HIDE_HUD = "document.querySelectorAll('#park .hud').forEach(e=>e.style.visibility='hidden')"
# Same counting rule as levels 3 to 5: one draw call per mesh (or per geometry group), triangles times instance count.
COUNT = "()=>{const p=window.__show.park;let tri=0,calls=0;p.group.traverse(o=>{if(!o.isMesh||!o.visible)return;const n=o.geometry.index?o.geometry.index.count/3:o.geometry.attributes.position.count/3;calls+=o.geometry.groups&&o.geometry.groups.length?o.geometry.groups.length:1;tri+=n*(o.isInstancedMesh?o.count:1);});return {calls,tri:Math.round(tri)}}"
SIZES = {'desktop': (1280, 800, False), 'phone': (390, 844, True), 'ipad': (1024, 768, True)}
BUDGET = {'desktop': (800, 1000000), 'ipad': (800, 1000000), 'phone': (250, 90000)}

async def launch(p): return await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=ARGS)

async def page(b, root, size='desktop', wh=None):
    w, h, mob = SIZES[size]
    if wh: w, h = wh
    ctx = await b.new_context(viewport={'width': w, 'height': h}, is_mobile=mob, has_touch=mob)
    pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)[:300]))
    def on_console(m):
        if m.type == 'error' and 'ERR_FILE_NOT_FOUND' not in m.text: errs.append(m.text[:300])
    pg.on('console', on_console)
    await pg.goto('file://' + root + '/dist/index.html'); await pg.wait_for_timeout(700)
    return pg, errs

async def open_park(pg, pid, timeout=300000):
    """Opens a park through the page's own openPark and waits until the model is built. Returns the build time in ms."""
    n0 = await pg.evaluate("window.__show.parkTrace.length")
    await pg.evaluate("(id)=>{const f=%s;window.__show.openPark(f(id));}" % REC, pid)
    await pg.wait_for_function(WAIT, arg=n0, timeout=timeout)
    t = await pg.evaluate("(n)=>{const t=window.__show.parkTrace.slice(n),a=t.find(x=>x.e==='build-start'),b=t.find(x=>x.e==='build-end');return b?Math.round(b.t-a.t):-1}", n0)
    if t < 0: raise RuntimeError('the park did not build: ' + pid)
    return t

def parse_time(s):
    """'7/4@21.5' -> (7, 4, 21.5)"""
    d, h = s.split('@'); m, day = d.split('/'); return int(m), int(day), float(h)

async def set_time(pg, tm):
    """Sets the local date and clock time at the park (needs the level 6 sun system). Returns False when the page has no sun system."""
    return await pg.evaluate("(a)=>{const p=window.__show.park;if(typeof p.setTime!=='function')return false;p.setTime(a[0],a[1],a[2]);return true}", list(tm))
