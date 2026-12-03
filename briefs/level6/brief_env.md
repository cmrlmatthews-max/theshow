# Brief ENV: better-looking neighborhoods for "The Show" (shared tools)

You work alone on this part. A second worker (SUN) changes the lighting, the sky, and the interface at the same time, in a different copy. I merge both results afterward. Stay inside your area (section 3), so that the merge is clean.

## 1. The project

"The Show" is a single-page web app: a vintage map of the ballparks of the major leagues, a timeline, and a 3D view of each ballpark (three.js 0.169). `node build.mjs` bundles `src/` into `dist/index.html`.

- Your working copy: `/home/claude/w6/ENV`. Change files only there.
- Read first: `briefs/detail-api.md` (units, the material library `ctx.mat`, the surroundings tools `ctx.tools.env`, level of detail, budgets), then in `src/park.js` the material library (`PAINT`, `KINDS`, `makeMatLib`, about lines 280 to 470) and the surroundings tools (`GeoAcc`, `makeEnvTools`, the merge pass, about lines 470 to 870). Then read two modules that use the tools a lot, for example `src/details/BAL.js` and `src/details/CHC.js` (search for `env.`).
- Model units are feet. Home plate is at the origin. Center field is toward -z. Right field is toward +x. The ground is y = -3.
- 42 parks have a detail module (30 current parks, 12 former parks with ids `H-...`). Each module draws its own neighborhood with `ctx.tools.env`: roads, areas, buildings, rail, bridges, trees, lamps.
- Level of detail: `'low'` on phones, else `'high'`. Budgets per park: high 800 draw calls and 1,000,000 triangles; low 250 draw calls and 90,000 triangles. On phones, Globe Life Field (TEX) is at 243 calls and Yankee Stadium (NYY) is at 89,318 triangles. So on `'low'` your changes must add no draw calls and no triangles.

## 2. Goal

Today most buildings around the parks are plain tan boxes with striped windows, on plain ground. Make the neighborhoods look like real city fabric, in the same warm and muted vintage look. The ballpark must stay the most detailed and most colourful object in the scene.

Two results:
1. **Every park looks better at once**, with no change to its module (better defaults).
2. **New options** that the 42 park workers use after you, to tune each neighborhood.

## 3. Your area, and what you must not touch

You may change in `src/park.js`:
- `PAINT` (add texture painters), `KINDS` (add entries), and helpers of the material library that only your kinds need.
- `GeoAcc`, `makeEnvTools` and its helpers, and the merge pass after `build()`.
- `briefs/detail-api.md`: extend the section "Surroundings: `ctx.tools.env`" and the kinds list of the materials section.

Do not change:
- `TP_VERT`, `TP_FRAG`, `applyTP`, the signature of `makeMatLib`, and all lighting, sky, shadow, camera, and `ParkView` code. SUN owns them.
- `src/main.js`, `src/template.html`, and the generic ballpark generator.
- Any file in `src/details/`. (For tests you may edit a detail module, but put it back. 42 park workers edit those files after you.)

Two contracts with SUN (SUN builds the night view):
- A window kind gets lit panes at night when its `KINDS` entry has `lit: 1`. The glass is where the texture's G channel is high (as in `windows` now). Put `lit: 1` on every window-type kind that you add, and keep that G channel rule.
- SUN adds a material kind `lamp` that glows at night. Use `mat('lamp', '#f3e9c6')` for the heads of street lamps (`lamps()`), and for any other light source that you add. In your copy the kind does not exist yet, and `mat()` falls back to concrete. That is fine.

## 4. Requirements

### 4.1 Buildings: defaults that vary (no module change needed)
- Existing calls of `building()` and `buildings()` must keep their geometry: the same footprint, height, and roof shape. Explicit options (`mat`, `color`, `roof`, `roofColor`, `base`, `floor`) keep their meaning and their look.
- When a call gives no `mat` and no `style`, vary the wall treatment by building (seeded by the footprint, so that it is stable): choose among several window and wall kinds by size and height. For example: small and low = masonry with separate windows; large and low = warehouse or retail wall with few windows; tall = curtain wall or ribbon windows; middle = punched windows in brick, stone, or precast.
- New kinds (painters in `PAINT`, entries in `KINDS`), sized in real feet like the others. At least: punched windows in masonry, a glass curtain wall, a storefront band for ground floors, an open parking-deck wall (dark openings between slab edges), a blank industrial wall (metal or brick with a few doors). Give masonry kinds a colour range (brick reds and browns, limestone cream, grey concrete, painted pale colours).
- A wider default palette than the 12 tans of `ENV_PALETTE`, still muted and warm. No saturated colours.
- Roofs on `'high'`: vary the roof colour (grey gravel, pale membrane, dark), keep parapets and rooftop units, and add a few more roof parts where the size fits: stair and elevator bulkheads, skylights, ducts. Keep the count low and instanced.

### 4.2 Buildings: styles (opt-in for the park workers)
- A `style` option with presets that set material, colours, floor height, roof, base, and roof parts in one word. At least: `office`, `apartment`, `rowhouse`, `house`, `warehouse`, `industrial`, `retail`, `garage`, `civic`, `church`, `hotel`. `rowhouse` over a long footprint splits the wall into houses with different colours, cornice lines, and small height steps. `garage` shows open decks. `office` and `hotel` over 150 ft may get a podium and a mechanical top. `apartment` may get a roof water tank when `tank: true` (old New York and Chicago).
- An `era` option (a year). Before 1940: masonry, cornices, no curtain walls. 1940 to 1975: plain brick and concrete, ribbon windows. After 1975: more glass. The 12 former parks show years from 1957 to 2008.
- Optional tiers for tall buildings: `tiers: [[fraction of height, inset in ft], ...]`.

### 4.3 Cars (`'high'` only)
- Parked cars in parking areas: `area(poly, 'parking', { cars: 0.5 })` fills that share of the stalls. Cars sit in the stalls that the stripes show. Give `parking` a small default fill (for example 0.25), so that every lot gets some cars with no module change.
- Cars on roads: `road(points, width, { traffic: 0.3 })` puts a few cars in the lanes. Default 0 or very low.
- A car is a simple low shape with a cabin (about 14 to 16 ft long). 6 to 8 muted body colours. One or two instanced meshes for all cars of a park. At most 3,000 cars per park by default. An `era` option changes the proportions and the palette a little (long and low before 1975).
- No cars on `'low'`.

### 4.4 Ground and blocks
- `block(poly, opts)`: a city block: a sidewalk rim along the edge and an inner surface (`asphalt`, `gravel`, `grass`, `pavers`). The workers use it under groups of buildings instead of the bare ground.
- `infill(poly, opts)`: fills a region with generic lots and buildings of one type (`rowhouse`, `house`, `downtown`, `industrial`, `retail`), seeded, with yards, alleys, and a few trees. Option `avoid: [polygons]` keeps traced footprints, roads, and areas free. The workers use it where a module has empty ground. It must be cheap: merged geometry, low detail far from the park.
- Make the default ground disc less flat: a faint large-scale variation is enough. Do not change its size or its fade.
- Optional, only if time allows: crosswalk stripes at `crossing(x, z, dirX, dirZ, width)`; conifers and a wider range of tree sizes; a low wall or fence tool `fence(points, height, kind)`.

### 4.5 Cost
- `'low'` (phones): every new kind maps to a material that the park already uses on `'low'` (no new draw calls), no cars, no new roof parts, no infill trees. Measure TEX, PHI, ARI, and NYY on phones before and after: the draw calls and triangles must not rise.
- `'high'`: you may add up to about 12 draw calls and 150,000 triangles to a park through the new defaults. Merge by material, as the tools do now.
- Build time: the new defaults must not add more than about 300 ms to the build of a park in the test browser.

## 5. Checks

Run every browser test through the lock (2 CPUs are shared):

```
cd /home/claude/w6/ENV && node build.mjs
python3 /home/claude/lvl6/qlock.py timeout 280 python3 /home/claude/lvl6/look.py BAL --views district,aerial --cam 600,60,500,300,40,0 --out bal_env
python3 /home/claude/lvl6/qlock.py timeout 280 python3 /home/claude/lvl6/stats.py TEX
python3 /home/claude/lvl6/qlock.py timeout 2400 python3 /home/claude/lvl6/stats_all.py ALL /tmp/env_stats.json
python3 /home/claude/lvl6/qlock.py timeout 1500 python3 /home/claude/lvl6/test_all.py ALL
python3 /home/claude/lvl6/qlock.py timeout 900 python3 /home/claude/lvl6/sheet_all.py district ALL --tag env_after
```

- `look.py` writes one contact sheet `shots/<out>.jpg`. Read the sheets with the Read tool. `--big` also keeps full-size shots. `--cam x,y,z,lx,ly,lz` adds a free camera (use low cameras near streets to judge walls, windows, and cars). `--phone` uses the phone model. The header of `look.py` lists all options.
- `sheet_all.py` renders one view of every park and writes contact sheets `/tmp/cs_<tag>_<n>.jpg`. Make the sheets before your first change (tag `env_before`) and after your last change (tag `env_after`), and compare them. `/tmp/base_stats.json` may hold the numbers of all parks before your change (if the file exists).
- Look closely at parks with different fabric: BAL (downtown and row houses), CHC (three-flats), KC (parking lots), ATL (new mixed-use blocks), NYY (dense Bronx blocks), SF (waterfront), LAD (lots and hills), H-ebbets-field (Brooklyn, 1957), H-astrodome (lots, 1999).
- No park may look broken: no roof parts on things that are not buildings (some modules draw arenas, stadiums, towers, and bridges with `building()`; keep them as they are when they pass explicit options), no cars on water or on buildings, no z-fighting on the ground.
- To try the new options (styles, cars, block, infill), make a test module or edit one module, then put it back. Show each option in a render.
- `test_all.py` must report no problems and no errors. `stats_all.py` must report no park over budget.
- No signs, no text, no logos, and no brand shapes on any building or car.
- Work in at most 10 build-and-look rounds.

## 6. Final reply (fixed format, 14 lines or fewer)

```
FILES: <files changed>
DEFAULTS: <what changes for every park with no module change>
KINDS: <new material kinds, which have lit: 1, what they map to on 'low'>
STYLES: <style names and what each sets; era; tiers>
CARS: <options, defaults, limits>
GROUND: <block, infill, ground disc; optional tools done or not>
STATS: <before and after for TEX, PHI, ARI, NYY on phones; largest desktop park; parks over budget>
TESTS: <test_all result>
LOOK: <what you checked in renders; what still looks weak>
PROBLEMS: <what failed or is not checked, or "none">
```

Also write the same report with more detail to `/home/claude/w6/ENV/REPORT.md`. The documentation in `briefs/detail-api.md` must be complete, with one short example for each new option: the 42 park workers read only that file.
