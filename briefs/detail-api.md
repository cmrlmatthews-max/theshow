# Brief: hand-detailed 3D ballpark module for "The Show"

You start with no context. This file is the complete instruction, together with the short task text you received.

## The project

"The Show" is a personal, single-page baseball atlas in a vintage style. `src/park.js` generates a 3D ballpark (three.js) for each MLB park from five outfield distances, three wall heights, the seat count, and the roof type. The generated seating is generic. Your job: write ONE detail module that turns the generic model of ONE real ballpark into a recognizable model of that ballpark.

Your working copy of the project is the folder named in your task. Work only there.

## What you may change

- Create and edit only `src/details/<ID>.js` in your working copy (`<ID>` is in your task). `src/details/index.js` already imports it.
- Read everything else, especially `src/park.js` (the `load(rec)` method) and `src/field.js`. Do NOT edit them. If the API lacks something, do it inside your `build()` by adding or removing meshes.

## Coordinates and units

- Units are feet. `y` is up. Home plate is the origin `(0, 0, 0)`.
- Center field is toward `-z`. Left field is toward `-x`. Right field is toward `+x`. Behind home plate is `+z`.
- `deg` is the angle from the center-field axis: `-45` = left-field line, `0` = center field, `+45` = right-field line. A wall point at distance `r` is `(r*sin(deg), 0, -r*cos(deg))`.
- `t` runs along the front edge of the foul-side seats: `0` = right-field pole, `0.5` = behind home plate, `1` = left-field pole. `d` is the offset outward (away from the field) from that edge.

## Module shape

```js
// src/details/XXX.js
export default {
  // Optional. Changes the generic build. Every key is optional.
  config(rec, { lod }) {            // lod is 'low' (phone) or 'high'; the second argument may be ignored
    return {
      // Surveyed outfield wall: corner points from the LF pole (-45) to the RF pole (+45). Walls run straight between
      // corners. h = wall height. Repeat a corner with deg + 0.05 to make a height step.
      wall: [{ deg: -45, r: 335, h: 6 }, /* ... */ { deg: 45, r: 325, h: 16 }],
      foulScale: 1,          // 1 = default foul territory; smaller = seats closer to the lines
      backstop: 58,          // feet from home plate to the backstop
      lower: { depth: 110, slope: 0.3, extent: [0, 1] },                  // lower deck: depth outward, rise per foot, t range
      // depth (lower and upper), upper.overhang and upper.rise also accept a table [[t, value], ...] (t 0 = right-field end
      // of the bowl, 0.5 = behind home plate, 1 = left-field end; linear between rows). Example of a bowl that is deeper on
      // the third-base side: lower: { depth: [[0, 60], [0.5, 85], [1, 120]] }. Seat rows, aisles, rails, canopy and lights follow.
      hasUpper: true,
      upper: { overhang: 30, rise: 24, depth: 95, slope: 0.58, extent: [0.1, 0.9] },   // extent may also be one number e (0.5-e .. 0.5+e)
      outfield: { depth: 80, slope: 0.45, spans: [[-45, -9], [9, 45, 60, 0.4]],       // [fromDeg, toDeg, depth?, slope?]
                  eye: [-9, 9], eyeHeight: 44, eyeDepth: 26 },                         // eye: null removes the batter's eye
      skip: { upperDeck: false, canopy: false, scoreboard: false, lights: false, dugouts: false, tarp: false },   // true = do not build the generic part
      colors: { seat: '#2f4b7c', facade: '#9a5c44', wall: '#2c4636', cream: '#e8dcbc' },
    };
  },
  // Optional. Runs after the generic build. Add or remove meshes here.
  build(ctx) { /* ... */ },
};
```

## `ctx` in `build(ctx)`

- `ctx.THREE` three.js. `ctx.G` the scene group for this park: add your meshes to it (or use `ctx.add`).
- `ctx.add(geometry, material, parent = G)` returns the mesh. `ctx.lam(color, extra)` returns a double-sided matte material (a `MeshStandardMaterial`, roughness 0.88, despite the name). `ctx.mat(kind, color, opts)` returns a textured material from the material library (see below). `ctx.remove(meshOrArray)` removes generic parts.
- `ctx.lod`: `'low'` on phones (the short screen side under 600 px) and `'high'` otherwise (iPads and desktops); `window.__lod` overrides it for tests. Build fewer and simpler small parts on `'low'`. `config(rec, { lod })` gets the same value.
- `ctx.parts`: generic meshes you can remove or move: `field, wall, lowerDeck, upperDeck, canopy, outfieldSeats[], batterEye, scoreboard, lights[], poles[], signs[], bases[]`.
  `surroundings`: the Group that holds everything made with `ctx.tools.env` (created on first use; absent if the module adds no surroundings).
  Added by the generic build: `aisles[]` and `rails[]` (Groups; each is a child of the deck it sits on, so `ctx.remove(parts.lowerDeck)` removes its aisles and rails too; remove only these with `ctx.remove(parts.aisles)` / `ctx.remove(parts.rails)`), `dugouts` (a child of `lowerDeck`; `cfg.skip.dugouts` leaves it out), `tarp` (`cfg.skip.tarp` leaves it out), `plate`, `canopyRibs` (a child of `canopy`). `lights[]` holds one Group with the instanced masts and lamp banks of all towers. The mound, rubber and home plate are not in `parts`.
- Seat material: `ctx.M[ctx.MAT.SEAT]` carries a seat-row texture (one repeat across = 24 ft, one repeat up the slope = 3 ft = one row) tinted by the material colour, so any `sweepSolid` deck that uses it gets rows.
- `ctx.M` material array and `ctx.MAT` indices `{WALL, SEAT, CREAM, FACADE, SHADE}` for `sweepSolid`. All are `MeshStandardMaterial`: WALL matte, SEAT the seat-row texture, CREAM and SHADE `concrete`, FACADE `brick` (reddish facade colours) or `precast` (others). `ctx.C` palette.
- `ctx.paths`: `{ wallPts, wallDeg, wallN, bPts, bN, fieldPoly }` (arrays of `[x, z]`; `wallN`/`bN` are outward normals).
- `ctx.park`: the ParkView object (for example `ctx.park.roof` for custom retractable roof panels).
- `ctx.dims`: `{ f, maxR, cf, dL, sL, lowTop, d0, h0, dU, sU, dEnd, hTop, D, ofSlope, i0, i1, halfW, zBack, zFront, roofY, N1, deckAt }`. The scalar values are the values behind home plate. `deckAt` holds the same values as functions of the bowl path index g (0 to N1): `deckAt.dL(g)`, `lowTop(g)`, `d0(g)`, `h0(g)`, `dU(g)`, `dEnd(g)`, `hTop(g)`. `dL` = lower deck depth, `lowTop` = its top height, `d0,h0` = front of the upper deck (offset, height), `dEnd,hTop` = back top of the upper deck, `D` = outfield seat depth.
- `ctx.tools`:
  - `foulAt(t, d, y)` -> Vector3 on the foul side. `wallAt(deg, out, y)` -> Vector3 at the outfield wall plus `out` feet outward.
  - `wallR(spec, deg)`, `wallH(spec, deg)`, `wallXZ(spec, deg)` with `ctx.spec`.
  - `sweepSolid(pts, normals, polyFn, edgeMats, capMat)`: sweeps a closed cross-section `[[d, h], ...]` along a path. `polyFn(i)` returns the cross-section at sample `i`. `edgeMats[j]` = material index for edge `j` (-1 = open). Use it with `ctx.M`. `tools.span(fromDeg, toDeg)` returns `[pts, normals, degs]` along the outfield wall; `tools.cut(t0, t1)` returns `[pts, normals]` along the foul side.
  - `rail(pts, yAt, opts)`: posts and a top rail along a polyline of `[x, z]`; `yAt(i)` is the base height at point `i`; `opts = { height: 3.5, spacing: 6, color, glass: false, lod }`. `glass: true` adds pale transparent panes. Returns one Group (instanced, 1 to 2 draw calls). On `'low'` the post spacing doubles.
  - `aisles(pathPts, pathN, profile, opts)`: concrete aisle strips with a centre handrail on a sloped deck. `pathPts` is a polyline of `[x, z]` with outward normals `pathN`; `profile = { d0, h0, d1, h1 }` is the offset and height at the front and back of the deck (each of the four may be a function of the fractional path index); `opts = { every: 24, from: 0, to: 1, width: 4, handrail: true, lod }`. Returns one Group (one draw call). On `'low'` the spacing doubles and there are no handrails.
  - `textTexture((g, w, h) => {...}, w, h)` makes a canvas texture (for scoreboards and signs).
  - `env`: the surroundings tools (streets, buildings, rail, bridges, trees). See "Surroundings" below.
  - `mixHex(a, b, t)`, `clamp`, `D2R`, `insidePoly`.
- `ctx.views`: camera stops. Generic stops: `aerial`, `district` (label "Neighborhood": high and far, an orbit view that shows the park and its surroundings out to about 2,500 ft), `pressbox`, `home`, `mound`, `center`, `upper`, `bleachers`. Orbit views zoom out to 6,000 ft; the far plane and the fog allow surroundings to about 2,500 ft from home plate. Add up to three: `ctx.views.myKey = { pos: [x, y, z], look: [x, y, z], label: 'Short Label' }`. Add `orbit: true` for a far view, `walk: true` only for a point on the field.

## Rules

- Research the real ballpark first (WebSearch, WebFetch; shell commands cannot reach the web). Good sources: the Wikipedia page, the Clem's Baseball page for the park (andrewclem.com), MLB.com ballpark pages. Get the real wall corner distances and heights, the deck layout, and the signature features. Use at most 8 fetches.
- Build the features in your task list. Proportions matter more than small parts.
- NO team logos, NO team wordmarks, NO sponsor or brand names or brand shapes, NO statues or likenesses of real people. The ballpark name as plain text is allowed.
- Style: muted vintage colors. Use `ctx.C` and the team colors in `ctx.rec.colors`. No external assets, no network at run time. Use `ctx.mat` for surfaces (see below). Do not add lights.
- Performance: use `THREE.InstancedMesh` for repeated items (arches, trees, windows). Keep added draw calls under about 150 (surroundings included). Whole-park budgets (generic build + module + about 300 surrounding buildings): `'high'` at most 800 draw calls and 1,000,000 triangles; `'low'` (phones) at most 250 draw calls and 90,000 triangles. Check with `python3 /home/claude/lvl3/stats.py <ID>`.
- The field must stay walkable, and all generic views must still work.
- Write clear code with short comments. List your approximations in a comment at the top of the file.

## Materials: `ctx.mat(kind, color, opts)`

Returns a cached `MeshStandardMaterial` (cache key = kind + color + opts, so call it freely; do not dispose it). `color` tints the texture; leave it out for the kind's default. The textures are procedural (canvas, muted, mipmapped, 512 px; 256 px on `'low'`), with a roughness variation, and they are mapped in **world space** (triplanar, set up in `onBeforeCompile`; it also works for `InstancedMesh`), so geometry needs no UVs and the texture scale is real feet.

| kind | look | one texture tile |
| --- | --- | --- |
| `brick` | running bond, light mortar (course 0.67 ft, brick 1.33 ft) | 8 x 8 ft |
| `stone` | ashlar, light joints | 12 x 12 ft |
| `precast` | concrete panels 10 x 5 ft with dark joints | 20 x 10 ft |
| `concrete` | smooth, faint stains, lift lines every 4 ft | 24 x 24 ft |
| `stucco` | fine speckle | 8 x 8 ft |
| `glass` | dark, low roughness, slight reflection; `opts.opacity` makes it see-through | untextured |
| `steel` | painted, smooth, slight reflection | untextured |
| `metalRoof` | standing seams every 1.5 ft | 12 x 12 ft |
| `membrane` | fabric roof, 10 ft panels | 30 x 30 ft |
| `tile` | clay barrel roof tile | 8 x 8 ft |
| `wood` | horizontal boards 0.5 ft | 8 x 8 ft |
| `asphalt`, `pavers`, `sidewalk` (5 ft slabs), `grass` (outside lawns), `water` (slight reflection), `gravel` | ground surfaces | 6 to 40 ft |
| `windows` | city facade: dark glass in a light frame (the colour tints the frame), 10 ft bays; `opts.floor` = floor height (default 12 ft). Flat on top faces | 40 ft x 4 floors |

`opts`: `scale` (multiplies the tile size), `opacity` (transparent, no depth write), `roughness`, `metalness`, `side` (default `THREE.DoubleSide`), `uv: true` (use the mesh UVs in feet instead of world mapping; good for windows on walls that are not axis-aligned), `vertexColors: true`, `flat: true` (flat shading).

```js
const brick = ctx.mat('brick', '#8f5a45');                 // tinted brick, world-mapped
const roof = ctx.mat('metalRoof', '#7f8a80', { scale: 1.5 });
const pane = ctx.mat('glass', null, { opacity: 0.35 });
```

`ctx.lam(color)` stays for plain matte colours. After `build()`, any `MeshLambertMaterial` or `MeshPhongMaterial` left in the park is replaced by a matte `MeshStandardMaterial` with the same colour, map, transparency and side (keep your own references in mind: they no longer point at the material in the scene). `MeshBasicMaterial` (signs, screens) is unlit and not tone mapped, so it keeps its painted colours. On `'low'` the textures are smaller; the mapping is the same.

## Lighting and shadows

- The renderer outputs sRGB with ACES Filmic tone mapping at a low exposure tuned for the muted look. Pick colours as before; do not compensate for the tone mapping.
- Lights (set by the generic build, the same for every park): one `HemisphereLight` (sky and ground bounce) and one sun `DirectionalLight` (afternoon, 40 degrees up, from the southwest of the model: from left field / third base toward right field when center field is north). Reflective kinds (`glass`, `water`, `steel`, `metalRoof`, `windows`) get a dim `RoomEnvironment` map. **Do not add lights** (no point lights for lamps, no extra suns); for a glowing lamp or screen use `MeshBasicMaterial` or `emissive`. Do not change the renderer, the tone mapping or `scene.environment`.
- Shadows on `'high'` only (PCF soft, 4096 map). The shadow camera is fitted to the park's bounding box (not the surroundings) after `build()`, and the shadow map is drawn once per load (and while a retractable roof moves). If you animate something else, set `ctx.park.renderer.shadowMap.needsUpdate = true` when it moves. No shadow map on `'low'`.
- After `build()` every mesh receives shadows, and every mesh with at least one opaque material casts them. Transparent meshes (glass, nets, the dome) do not cast. To stop a solid mesh from casting, set `mesh.userData.noCast = true`; to keep a very large far-off mesh out of the shadow-camera fit, set `mesh.userData.noFit = true`. Do not set `castShadow` yourself. Close double-sided geometry is fine; very thin floating planes at grazing sun angles may show light leaks, so give roofs some thickness.

## Surroundings: `ctx.tools.env`

Streets and buildings around the park. All functions take points `[x, z]` in model feet (ground at y = -3) and return a Group that is already added to `ctx.parts.surroundings`. Geometry carries per-vertex colours, so any number of colours costs one draw call per material kind; after `build()` the surroundings are **merged** by material and instanced sets are merged by shape. Do not keep references to returned objects for later animation, and do not add your own meshes to `parts.surroundings` if you need to change them later. Keep the surroundings within about 2,500 ft of home plate.

- `ground(radius = 2500, { color, y })`: neutral asphalt-grey city ground disc (y = -2.6) that fades into the map ground at its edge. Call it first.
- `area(poly, kind, { y = -2.3, color, stripes })`: flat area. `kind`: `plaza`, `parking` (asphalt with 9 x 18 ft stall stripes along the longest edge; `stripes: false` leaves them out), `lawn`, `water` (slight reflection), `gravel`, `pavers`, `sidewalk`.
- `road(points, width = 40, { sidewalk: 10, lanes, y = -2, color, sidewalkColor, lines, oneWay })`: asphalt strip with curbs and sidewalks (0.5 ft high), dashed lane lines and a double centre line (`oneWay: true` = dashed only). Default lanes = width / 12.
- `building(poly, height, opts)`: extruded footprint from the ground. `opts`: `mat` (default `windows`; any `ctx.mat` kind), `color` (default: a muted palette pick), `floor` (window floor height), `roof`: `'flat'` (default; 3.5 ft parapet and instanced rooftop units), `'gable'` or `'hip'` (built over the footprint's oriented bounding rectangle, ridge along the long side, `pitch` default 0.6, `roofMat` default `tile`), `roofColor`, `roofMat`, `base: { mat: 'stone', height: 16, color }` (a ground-floor band), `y`, `seed`. `buildings(list)` takes `[{ poly, height, ...opts }]` or `[[poly, height, opts]]` and is the fast way to add many.
- `rail(points, { tracks: 2, elevated, color, y, tiesWithin: 1600 })`: tracks 13 ft apart with rails, ties (only within `tiesWithin` ft of home plate) and ballast. `elevated: h` puts them on a steel viaduct h ft high with column bents every 60 ft (for example the elevated train beside Yankee Stadium).
- `viaduct(points, width = 40, height = 30, { lanes, spacing: 90, color, lines, y })`: elevated road deck with parapets and hammerhead piers. `height` may be a function of the distance `s` along the path, so ramps can rise: `(s) => Math.min(30, s * 0.05)`.
- `bridge(points, { type: 'beam'|'arch'|'truss'|'suspension', width: 60, height: 40, color, rise, trussHeight, towerHeight, towerColor, spacing, y })`: deck over water at `height` above the ground. `arch`: two steel ribs over the deck with hangers; `truss`: two Pratt trusses; `suspension`: two towers at 20 % and 80 % of the length, main cables and hangers; `beam`: girder deck on piers. Assumes a fairly straight path.
- `trees(points, { kind: 'deciduous'|'palm', size, seed, color, y })`: instanced trees with random size and rotation from a fixed seed. `treeRow(points, spacing = 30, opts)` places them along a polyline (`opts.offset` shifts them sideways).
- `lamps(points, { height: 26, color, seed })`: instanced double-arm street lights.

On `'low'` (phones): buildings use a plain ribbon-window texture and have no parapets or rooftop units, roads and parking have no lines, and `trees`, `treeRow` and `lamps` add nothing.

```js
const E = ctx.tools.env;
E.ground(2500);
E.road([[-1800, 520], [1800, 520]], 48, { lanes: 4 });                                   // a four-lane street behind home plate
E.building([[600, -700], [720, -700], [720, -560], [600, -560]], 90, { color: '#b7a98d', base: { mat: 'brick', height: 18 } });
E.area([[-2000, -1300], [2000, -1300], [2000, -1050], [-2000, -1050]], 'water');
E.bridge([[300, -1000], [300, -1350]], { type: 'arch', width: 50, height: 35 });
```

Cost guide: one `buildings()` call with 300 buildings adds about 15,000 triangles and, after merging, a handful of draw calls; 200 trees about 18,000 triangles; rail ties about 12 triangles each.

## Build and look

```
cd <your working copy>
node build.mjs
python3 quick.py <ID> "aerial=window.__show.park.setView('aerial',true)" "home=window.__show.park.setView('home',true)" "upper=window.__show.park.setView('upper',true)"
```

- `quick.py` loads the park, prints `ok` or a stack trace, then runs each `name=javascript` step and saves `shots/<name>.png`. Read the PNG files to inspect your work.
- For a custom camera: `"x=(()=>{const p=window.__show.park;p.setView('aerial',true);p.camera.position.set(-300,250,-500);p.controls.target.set(0,20,-250);p.controls.update();})()"`.
- The test browser is slow (software rendering). Each run takes 20 to 60 seconds. Run it in the foreground.
- Do at most four build-and-look rounds. Then stop.

## Final reply (fixed format, 12 lines or fewer)

```
FILE: <path of your module>
BUILT: <comma list of features>
APPROXIMATE: <comma list of things that are not to scale or simplified>
VIEWS ADDED: <keys>
PROBLEMS: <none, or what failed>
```
