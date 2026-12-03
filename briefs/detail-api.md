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
- `ctx.views`: camera stops. Generic stops: `aerial`, `district` (label "Neighborhood": high and far, an orbit view that shows the park and its surroundings out to about 2,500 ft), `pressbox`, `home`, `mound`, `center`, `upper`, `bleachers`. Orbit views zoom out to 6,000 ft; the far plane and the fog allow surroundings to about 2,500 ft from home plate. Add up to three: `ctx.views.myKey = { pos: [x, y, z], look: [x, y, z], label: 'Short Label' }`. Add `orbit: true` for a far view, `walk: true` only for a point on the field. An orbit view turns about its own `look` point (the user drags and zooms around it), so `look` is the subject of the view: the park for a wide view, a landmark for a landmark view. Without `look` an orbit view turns about the middle of the field.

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
| `brickWindows` | running-bond brick with punched double-hung windows, stone sills and lintels, 8 ft bays (colour = brick) | 32 ft x 4 floors of 11 ft |
| `stoneWindows` | smooth stone, precast or painted wall with deep-set windows, 10 ft bays (colour = wall) | 30 ft x 4 floors of 12 ft |
| `curtainWall` | glass curtain wall: 5 ft panels, spandrel at each slab, light mullions (colour = mullions, tints the glass a little) | 30 ft x 4 floors of 13 ft |
| `ribbonWindows` | continuous glass bands between concrete spandrels (1940s to 1970s) | 40 ft x 4 floors of 12 ft |
| `storefront` | ground-floor shops: bulkhead, shop glass, doors, a blank sign band, cornice line. Use it as a 16 ft `base` | 40 ft x 16 ft |
| `parkingDeck` | open parking-deck wall: slab edges, dark open bays, columns every 18 ft | 54 ft x 4 decks of 10.5 ft |
| `metalWall` | ribbed metal siding with a roll-up door, a man door, a few high windows | 60 x 32 ft |
| `blockWall` | brick or block bearing wall with a loading door, a man door, three high windows | 48 x 32 ft |
| `shingle` | asphalt or slate shingles (pitched roofs) | 12 x 12 ft |

The facade kinds (`brickWindows` to `blockWall`) repeat per floor: `opts.floor` sets the floor height (each distinct value is a separate material, so keep the defaults). Their glass is lit at night (`lit: 1`). On `'low'` they all draw as `windows` (and `shingle` as `concrete`), so they add no draw calls on phones.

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

## Sun, night, and lights

The sun is real now (this replaces the fixed afternoon sun of the section above). `src/sun.js` computes the sun's compass direction and altitude (NOAA method) for a date and a local clock time at the park (year 2026, time zone from the park's state, country and city, summer time included). The view opens on July 4, 5:00 pm local time; the user can change the date, the time and the lights mode.

- **Field direction.** `bearing` is the compass direction from home plate to center field, in degrees. The 42 detailed parks have a measured value in the `BEARINGS` table in `src/sun.js`. A module may override it with `bearing` in the object that `config()` returns; without both the value is 45. Order: `cfg.bearing ?? BEARINGS[rec.id] ?? 45`.
- **Compass to model.** A compass direction `a` is the model direction `(sin(a - bearing), 0, -cos(a - bearing))`: `a = bearing` is center field (-z), `a = bearing + 90` the right-field side (+x). `ctx.tools.compass(a)` returns `[x, z]`, the unit model direction; use it to place far landmarks: `const [x, z] = ctx.tools.compass(200); E.building([[x * 1800 - 60, z * 1800 - 60], ...], 300)`.
- **Default lights.** `lights` in the object that `config()` returns sets the default lights mode: `'auto'` (default), `'on'`, `'off'`. `'auto'` turns the park lights on when the sun is under 6 degrees or when the roof is closed (a closed retractable roof, or a fixed dome). Fixed domes may set `'on'`.
- **Park lights (flood).** No light objects. Every `MeshStandardMaterial` of the park gets a flood term after `build()`: base colour x flood x falloff. The falloff is 1 inside the bowl's bounding radius (the park meshes that stay within about 330 ft of the outfield wall radius; surroundings do not count, and neither does a far landmark or a long building that a module made with its own meshes) and fades softly to 0 between about 0.95 and 2.2 times that radius (the streets next to the park get some light) and above about 80 % of the park's height; faces that point up get more light than undersides. It costs no draw calls and works on phones. Nothing to do in a module; `MeshBasicMaterial` (boards, signs) stays unlit and bright, which is right at night ("boards on").
- **Lamp faces.** `ctx.mat('lamp', color)`: a pale lens by day; it glows with the lights on (light colours glow, dark colours do not). Use it for the lamp faces of your own light banks (one material, any number of instanced lamps). The generic light banks use it.
- **Lit windows.** Kinds with `lit: 1` in `KINDS` (`windows` and the other window kinds) light about one pane in three at night, warm, chosen by a hash of the world position (glass is where the texture's G channel is high). Nothing to do in a module.
- **Do not** add lights, change the fog, the background or the sun. If a module animates something that should cast a new shadow, set `ctx.park.renderer.shadowMap.needsUpdate = true` as before.
- **Look at night:** `python3 /home/claude/lvl6/look.py <ID> --night` (July 4, 9:30 pm) or `--time 7/4@19.75`. In a page: `window.__show.park.setTime(7, 4, 21.5)`, `park.getTime()`, `park.setLights('on')`.

## Surroundings: `ctx.tools.env`

Streets and buildings around the park. All functions take points `[x, z]` in model feet (ground at y = -3) and return a Group that is already added to `ctx.parts.surroundings`. Geometry carries per-vertex colours, so any number of colours costs one draw call per material kind; after `build()` the surroundings are **merged** by material and instanced sets are merged by shape. Do not keep references to returned objects for later animation, and do not add your own meshes to `parts.surroundings` if you need to change them later. Keep the surroundings within about 2,500 ft of home plate.

- `config({ era, cars: 0.25, traffic: 0, maxCars: 3000, roofCars: 0.35 })`: park-wide defaults for the calls that follow. `era` = the year the scene shows (a former park: its last season, for example 1957); it steers the default building look and the cars. `cars` = default share of parking stalls filled, `traffic` = default for `road()`. Returns the current settings. Call it first, right after `ground()`.
- `ground(radius = 2500, { color, y })`: neutral asphalt-grey city ground disc (y = -2.6) that fades into the map ground over the outer 30 % of its radius, with a faint large-scale variation on `'high'`. Call it first. Beyond it lies the map ground: a pale street grid as on an old city map.
- The shared generator lays a round sidewalk apron under every park (`ctx.parts.apron`, y = -1.5, radius about 550 to 650 ft about the middle of the field). It hides roads and areas that pass under it. Where real streets run close to the park, take it out with `ctx.remove(ctx.parts.apron)` and draw the plazas yourself.
- `area(poly, kind, { y = -2.3, color, stripes, cars, era })`: flat area. `kind`: `plaza`, `parking` (asphalt with 9 x 18 ft stall stripes along the longest edge; `stripes: false` leaves them out), `lawn`, `water` (slight reflection), `gravel`, `pavers`, `sidewalk`. On `parking`, `cars` = share of stalls with a parked car (default `config().cars` = 0.25; `cars: 0` = empty lot).
- `road(points, width = 40, { sidewalk: 10, lanes, y = -2, color, sidewalkColor, lines, oneWay, traffic, era })`: asphalt strip with curbs and sidewalks (0.5 ft high), dashed lane lines and a double centre line (`oneWay: true` = dashed only). Default lanes = width / 12. `traffic` (0 to 1, default 0) puts cars in the lanes (both directions unless `oneWay`).
- `building(poly, height, opts)`: extruded footprint from the ground. `buildings(list)` takes `[{ poly, height, ...opts }]` or `[[poly, height, opts]]` and is the fast way to add many. `opts`:
  - `mat` (any `ctx.mat` kind; walls of that one material, as before), `color`, `floor` (window floor height), `roof`: `'flat'` (default; 3.5 ft parapet and instanced rooftop units), `'gable'` or `'hip'` (built over the footprint's oriented bounding rectangle, ridge along the long side, `pitch` default 0.6, `roofMat` default `tile`), `roofColor`, `roofMat`, `base: { mat: 'stone', height: 16, color }` (a ground-floor band; `mat: 'storefront'` gives shop fronts), `y`, `seed`.
  - **Defaults.** With neither `mat` nor `style`, the wall is chosen per building (seeded by the footprint, stable): tall (110 ft and up) = curtain wall, ribbon windows or stone with punched windows; large and low = warehouse block wall, metal shed or retail with shop fronts; small and low = brick or painted masonry with punched windows; middle = brick, stone or precast with punched windows, sometimes shop fronts at the base. Colours come from wider muted palettes (brick reds and browns, limestone, grey concrete, pale paint). The footprint, height and roof shape stay as given. `config({ era })` steers the choice (see `era`).
  - Flat roofs on `'high'` get a varied roof colour (gravel grey, pale membrane, dark) unless `roofColor` is given, and real buildings (no `mat`, `mat: 'windows'`, or a `style`) get a few extra roof parts where the size fits: stair and elevator bulkheads, skylights on low wide roofs, a duct. Buildings drawn with another explicit `mat` (arenas, towers, sheds you shaped yourself) keep the old look and get no extra parts.
  - `style`: one word that sets material, colours, base, roof and roof parts. Any explicit option still wins (`mat`, `color`, `roof`, `roofColor`, `roofMat`, `pitch`, `base`, `floor`, `tiers`; `base: null` removes a style's base).
    | style | what it sets |
    | --- | --- |
    | `office` | glass curtain wall, stone or ribbon windows by era; often a storefront lobby base; over 150 ft: a podium (the lower floors on the full footprint, the tower set back) and a mechanical top |
    | `hotel` | stone, brick, ribbon or curtain wall by era; storefront base; podium and mechanical top over 150 ft |
    | `apartment` | brick or painted masonry with punched windows (ribbon windows 1940 to 1975); cornice before 1940; sometimes shops below; `tank: true` adds a wooden water tank on legs (old New York, Chicago) |
    | `rowhouse` | a long, roughly rectangular footprint (over 50 ft long and 28 ft deep) is split into houses 16 to 24 ft wide with their own brick or paint colour, a light or dark cornice, small height steps and chimneys. Give it a whole row: `poly` = the row, `height` = the typical house |
    | `house` | painted or brick walls, gable or hip roof in shingles, a chimney |
    | `warehouse` | brick or block wall with loading doors and high windows, skylights |
    | `industrial` | ribbed metal siding with roll-up doors, ducts, sometimes a stack and skylights |
    | `retail` | stucco or precast wall over a storefront band, skylights |
    | `garage` | open parking decks (dark bays between slab edges), asphalt-grey roof deck with parked cars (`config().roofCars`), stair bulkhead |
    | `civic` | limestone with punched windows, stone base, cornice |
    | `church` | stone or brick nave with a steep slate roof and a square tower with a spire at one end |
  - `era`: a year. Before 1940: masonry, cornices, no curtain walls. 1940 to 1975: plain brick and concrete, ribbon windows. After 1975: more glass. Without `era` (here or in `config`) the mix is modern.
  - `tiers: [[fraction of height, inset ft], ...]` from the ground up: setbacks for tall buildings. `[[0.15, 0], [0.7, 12], [1, 26]]` = full footprint to 15 % of the height, then 12 ft in, then 26 ft in. Terraces get a parapet.
  - `tank: true` (with `style: 'apartment'`): rooftop water tank.
- `block(poly, { surface: 'asphalt'|'gravel'|'grass'|'pavers'|'plaza', sidewalk: 12, color, sidewalkColor, y: -1.3 })`: a city block: a sidewalk rim with a curb face along the edge (top at y = -1.3) and the inner surface 0.05 ft lower. Draw it under a group of buildings instead of the bare ground. An `area()` on top of a block needs `y: -1.2`.
- `infill(poly, { type, seed, avoid: [poly], era, trees: true, cars, blocks: true })`: fills a region with generic lots and buildings of one `type`: `rowhouse` (two rows back to back with yards and an alley, 40 ft streets), `house` (50 x 105 ft lots with lawns, gable and hip roofs, yard trees), `downtown` (260 ft blocks with sidewalks, 1 to 4 lots each, offices, hotels and apartments, lower far out), `industrial` (sheds on gravel or asphalt yards), `retail` (a big box behind a parking lot with cars, sometimes a pad building). The lots line up with the region's longest edge. It keeps clear of everything the tools drew **before** the call (buildings, roads with their sidewalks, areas) and of the `avoid` polygons (the bowl, plazas, traced footprints you have not drawn yet), so call it last. Lots past about 1,600 ft get no roof parts and no trees; past 2,400 ft (1,100 ft on phones) none are made. It is merged like everything else: a 1,000 x 1,000 ft rowhouse region costs about 20,000 to 40,000 triangles.
- `rail(points, { tracks: 2, elevated, color, y, tiesWithin: 1600 })`: tracks 13 ft apart with rails, ties (only within `tiesWithin` ft of home plate) and ballast. `elevated: h` puts them on a steel viaduct h ft high with column bents every 60 ft (for example the elevated train beside Yankee Stadium).
- `viaduct(points, width = 40, height = 30, { lanes, spacing: 90, color, lines, y })`: elevated road deck with parapets and hammerhead piers. `height` may be a function of the distance `s` along the path, so ramps can rise: `(s) => Math.min(30, s * 0.05)`.
- `bridge(points, { type: 'beam'|'arch'|'truss'|'suspension', width: 60, height: 40, color, rise, trussHeight, towerHeight, towerColor, spacing, y })`: deck over water at `height` above the ground. `arch`: two steel ribs over the deck with hangers; `truss`: two Pratt trusses; `suspension`: two towers at 20 % and 80 % of the length, main cables and hangers; `beam`: girder deck on piers. Assumes a fairly straight path.
- `trees(points, { kind: 'deciduous'|'palm'|'conifer', size, sizeRange: [0.75, 1.25], seed, color, y })`: instanced trees with random size (size x a factor in `sizeRange`) and rotation from a fixed seed. `treeRow(points, spacing = 30, opts)` places them along a polyline (`opts.offset` shifts them sideways).
- `lamps(points, { height: 26, color, seed })`: instanced double-arm street lights; the heads use the `lamp` kind and glow at night.
- `crossing(x, z, dirX, dirZ, width = 40, { length: 10, y })`: zebra crosswalk centred at (x, z) across a road of `width` ft running in direction (dirX, dirZ).
- `fence(points, height = 4, kind = 'wall'|'fence'|'chain', { mat, color, y })`: a low masonry wall (`mat`: `concrete`, `brick`, `stone`), a wooden board fence, or a chain-link fence (posts, top rail, see-through mesh; not on phones).

Cars ('high' only): a car is a low body with a cabin whose glass sides lean in, about 15 ft long. There are three shapes: a sedan and a taller wagon (after 1975, mixed), and a longer, lower car with an older palette (before 1975). Each car has a slightly different size and one of 8 muted colours. All cars of a park are in at most three instanced meshes. They are placed after `build()`: never inside a building footprint or on water, nearest to home plate first, at most `config().maxCars` (3,000). Each car is 36 triangles.

**The park is protected.** After `build()` the shared code makes a height map of the park itself (everything that is not in `parts.surroundings`, in 6 ft cells). No car stays on the playing field, in the stands, or under a deck, a ramp or a roof of the park, even when a lot polygon or a road covers the park. `infill()` places no building and no tree where the park stands more than 9 ft above the ground, or on the playing field, and `trees()` places no ground-level tree on the playing field. You do not need `avoid` polygons for the bowl. Parts that a module builds with its own meshes count as park, so cars keep off them as well.

On `'low'` (phones): buildings draw their walls as `windows` (all facade kinds and all defaults) with no parapets, roof parts, cornices, style bases or rowhouse splits; roads and parking have no lines; there are no cars; `trees`, `treeRow`, `lamps`, `crossing` and chain-link fences add nothing; block and infill surfaces draw as `asphalt` and `sidewalk`. So the new defaults add nothing on phones; an explicit style, `block` or `infill` adds triangles, so check your phone budget.

```js
const E = ctx.tools.env;
E.ground(2500);
E.config({ era: 1957 });                                                                  // a former park: old buildings, old cars
E.road([[-1800, 520], [1800, 520]], 48, { lanes: 4, traffic: 0.2 });                     // a four-lane street with some traffic
E.crossing(0, 520, 1, 0, 48);
E.block([[600, -720], [900, -720], [900, -540], [600, -540]], { surface: 'pavers' });
E.building([[612, -708], [720, -708], [720, -552], [612, -552]], 260, { style: 'office', tiers: [[0.2, 0], [1, 14]] });
E.building([[730, -708], [888, -708], [888, -664], [730, -664]], 34, { style: 'rowhouse' }); // one row, split into houses
E.building([[730, -640], [800, -640], [800, -560], [730, -560]], 80, { style: 'apartment', tank: true });
E.building([[-700, 700], [-520, 700], [-520, 820], [-700, 820]], 52, { style: 'garage' });
E.area([[-900, 600], [-600, 600], [-600, 800], [-900, 800]], 'parking', { cars: 0.6 });
E.area([[-2000, -1300], [2000, -1300], [2000, -1050], [-2000, -1050]], 'water');
E.bridge([[300, -1000], [300, -1350]], { type: 'arch', width: 50, height: 35 });
E.trees([[100, 700], [130, 720]], { kind: 'conifer', sizeRange: [0.6, 1.4] });
E.fence([[-900, 590], [-600, 590]], 6, 'chain');
E.infill([[1000, -900], [2200, -900], [2200, 400], [1000, 400]], { type: 'rowhouse', avoid: [/* traced footprints */] });   // last: avoids what is drawn
```

Cost guide: one `buildings()` call with 300 buildings adds about 15,000 to 25,000 triangles and, after merging, a handful of draw calls (each wall kind is one call); 200 trees about 18,000 triangles; rail ties about 12 triangles each; 1,000 cars about 36,000 triangles in one call.

## Build and look

```
cd <your working copy>
node build.mjs
python3 /home/claude/lvl6/qlock.py timeout 280 python3 /home/claude/lvl6/look.py <ID> --out day            # every view -> shots/day.jpg
python3 /home/claude/lvl6/qlock.py timeout 280 python3 /home/claude/lvl6/look.py <ID> --night --out night  # every view at night
python3 /home/claude/lvl6/qlock.py timeout 280 python3 /home/claude/lvl6/stats.py <ID>                      # draw calls and triangles
```

- `look.py` opens the park in a test browser, renders the views into one contact sheet with labels, and prints the page errors and the size. Read the sheet with the Read tool. Options: `--views a,b`, `--time M/D@H` (local date and clock time, for example `7/4@19.75`), `--night`, `--phone`, `--roof open|closed` (a moving roof), `--cam x,y,z,lx,ly,lz` (a free camera), `--big` (keep full-size shots), `--out NAME`. The header of `look.py` lists them.
- The older tools `quick.py`, `/home/claude/lvl3/stats.py` and `/home/claude/lvl3/sheet_all.py` do not work with the present interface. Do not use them.
- The test browser is slow (software rendering), and all workers share two CPUs through the lock. A command can wait some minutes.
- Your brief gives the number of build-and-look rounds and the format of the final reply.
