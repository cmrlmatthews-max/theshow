# Brief: rendering quality and surroundings tools for all ballparks (shared generator)

You start with no context. This file is the complete instruction. Your working copy is `/home/claude/w5/GEN`.

## The project

"The Show" is a personal, single-page baseball atlas in a muted vintage style. `src/park.js` generates a 3D ballpark (three.js 0.169) for each MLB park. Detail modules in `src/details/` (30 current parks) change the generic build. Read `briefs/detail-api.md` first: it documents the module API, `ctx`, the tools, the coordinates (feet, home plate at the origin, center field toward negative z, right field toward positive x, ground at y = -3), and the level of detail (`ctx.lod` is `'low'` on phones, `'high'` on iPads and computers).

Today the surfaces are mostly flat colors (MeshLambertMaterial) and there are no shadows. After you, about 40 workers will (1) model the streets and buildings around each park with your new tools and (2) change their module's materials to your new material library. Your job is the shared part: lighting, shadows, materials, and the surroundings tools. Do not change the detail modules except where a module breaks.

## 1. Lighting and shadows

- Physically based materials: MeshStandardMaterial. Renderer with sRGB output and ACES Filmic tone mapping; set the exposure so that the parks keep their muted vintage look (compare before and after).
- A sun: one DirectionalLight, afternoon (elevation about 40 degrees, from the southwest of the park; the park's real compass direction is not known in the model, so a fixed direction in model space is fine). A HemisphereLight for sky and ground bounce. An environment map for reflections (use `RoomEnvironment` from `three/examples/jsm/environments/RoomEnvironment.js` with PMREMGenerator, at low intensity).
- Shadows on `'high'`: PCFSoft, shadow map 4096, shadow camera fitted to the park's bounding box (not the surroundings), bias tuned so that there is no shadow acne and no light leak (check the roof underside, the seats, and the field). On `'low'`: no shadow map.
- After the detail module's `build` runs, traverse the park: every opaque mesh casts and receives shadows; transparent meshes (glass, nets) do not cast.
- Keep the field texture readable (mowing pattern and chalk lines).

## 2. Material library

Add `ctx.mat(kind, color, opts)`. It returns a cached MeshStandardMaterial (cache key = kind + color + opts). `color` tints the texture. Kinds:

`brick`, `stone` (ashlar), `precast` (concrete panels with joints), `concrete` (smooth with faint stains), `stucco`, `glass` (dark, low roughness, slight reflection, optional `opts.opacity`), `steel` (painted, smooth), `metalRoof` (standing seam), `membrane` (fabric roof), `tile` (clay roof tile), `wood`, `asphalt`, `pavers`, `sidewalk`, `grass` (outside lawns), `water`, `gravel`, `windows` (a facade of windows for city buildings: a grid of dark glass in a light frame, `opts.floor` = floor height in ft, default 12).

- Textures: procedural canvas textures (no image files, no network), muted, about 512 px, mipmaps, anisotropy from the renderer. Also a roughness variation where it helps.
- Texture scale in real feet (for example one brick course = 0.67 ft high, a precast panel = 10 x 5 ft). Most module geometry has no useful UVs, so map the textures in world space: inject triplanar world-space mapping with `onBeforeCompile` (it must also work for InstancedMesh, using the instance matrix). `opts.scale` multiplies the texture size.
- `ctx.mat` honors `ctx.lod`: on `'low'`, smaller textures; triplanar is fine if it is fast enough, otherwise plain color.
- Change the generic parts of `park.js` (generic facade, decks, canopy, roof, wall, light towers, scoreboard) to the library where it improves them. Keep the seat-row texture on seats (convert that material to MeshStandardMaterial too). Change `ctx.M` and the `lam` helper so that existing modules keep working and look at least as good as before under the new lights (`lam` can return a MeshStandardMaterial with matte settings).

## 3. Surroundings tools

Add `ctx.tools.env` with these functions. All take points `[x, z]` in model feet. All return a mesh or group that is already added to the park in a group `ctx.parts.surroundings`. Merge geometry by material, and use instancing, so that hundreds of buildings cost few draw calls.

- `ground(radius)`: a neutral city ground disc (asphalt-gray) under the surroundings, fading into the existing vintage map ground at its edge.
- `area(poly, kind, opts)`: a flat area slightly above the ground: `plaza`, `parking` (asphalt with stall stripes), `lawn`, `water` (no stripes, slight reflection), `gravel`, `pavers`, `sidewalk`. `opts.y` sets the height.
- `road(points, width, opts)`: a road strip with lane lines and sidewalks (`opts.sidewalk` width, default 10; `opts.lanes`).
- `building(poly, height, opts)`: an extruded footprint. `opts.mat` (default `windows`), `opts.color`, `opts.roof` (`flat` with a parapet and rooftop units, `gable`, `hip`), `opts.roofColor`, `opts.base` (a ground-floor band of another material and height). `buildings(list)` does many at once.
- `rail(points, opts)`: tracks with ties and ballast on the ground; `opts.elevated` = height of an elevated viaduct on piers (for example the elevated train beside Yankee Stadium); `opts.tracks` (default 2).
- `viaduct(points, width, height, opts)`: an elevated road deck on piers with parapets (highway ramps); the height may be a function of the distance along the path, so ramps can rise.
- `bridge(points, opts)`: a bridge over water: `opts.type` `arch` (a steel arch over the deck), `truss`, `suspension` (two towers, main cables, hangers), `beam`; `opts.width`, `opts.height` (deck height), `opts.color`.
- `trees(points, opts)`: instanced deciduous or palm trees (`opts.kind`), random size and rotation from a fixed seed. `treeRow(points, spacing, opts)`.
- `lamps(points)`: street lights, instanced.

On `'low'`: buildings without the window texture detail and without rooftop units, no trees, no lamps, roads without lane lines.

## 4. Camera and views

- The camera far plane and fog must allow surroundings out to about 2,500 ft from home plate. Orbit views may zoom out far enough to see them.
- Add a view `district` (label "Neighborhood"): high and far, so the park and its surroundings show.

## Budgets (whole park, with a detail module and about 300 surrounding buildings)

- `'high'`: at most 800 draw calls and 1,000,000 triangles. Frame time on the swiftshader test must not become unusable (report the build time and one frame time from the stats tool).
- `'low'` (phone): at most 250 draw calls and 90,000 triangles.

## Tests

- `node build.mjs`, then run every browser test through the slot wrapper (other workers share 2 CPUs): `python3 /home/claude/lvl3/qlock.py timeout 170 python3 quick.py <IDs> "<name>=<js>" ...` and `python3 /home/claude/lvl3/qlock.py python3 /home/claude/lvl3/stats.py <ID>`.
- Write a test module in your copy only (do not keep it): call each `env` tool around one park (for example BAL) with a few roads, 50 buildings, a rail viaduct, a bridge over a water area, and 200 trees. Render `district`, `aerial`, and a street-level view. Then remove the test module.
- Check parks with each roof type and with large modules: BOS, KC, SEA, MIL, TBR, NYY, SF, ATL. Compare before and after renders; the parks must look better, not darker or washed out.
- At the end: `python3 /home/claude/lvl3/qlock.py timeout 400 python3 test_all.py` (all 30 parks, all views, no errors).
- At most eight build-and-look rounds.

## Documentation

Update `briefs/detail-api.md`: `ctx.mat` (kinds, color, opts, scale), the lighting (what modules must not do, for example add their own lights without reason), shadows (castShadow rules), `ctx.tools.env` (every function with its options), `ctx.parts.surroundings`, the `district` view, and the new budgets. Give one short code example for a building, a road, and a bridge.

## Rules

- Edit only `src/park.js`, `src/field.js`, `src/main.js` (only if needed for the renderer or views), `src/template.html` (only if needed), and `briefs/detail-api.md`.
- No external assets, no network at run time. Muted vintage colors.

## Final reply (fixed format, 12 lines or fewer)

```
FILES: <changed files>
LIGHTS: <sun, sky, env, tone mapping, shadows on high and low>
MATERIALS: <kinds, mapping method, lod behavior>
ENV TOOLS: <functions and notes>
STATS: BAL high <calls>/<tri>/<build ms>/<frame ms>, low <calls>/<tri>; NYY high ..., low ...; test district with 50 buildings ...
PROBLEMS: <none, or what failed>
```
