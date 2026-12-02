# Brief: level 5 for one current ballpark (surroundings and real materials)

You start with no context. This file and the short task text (your ballpark ID and working copy) are the complete instruction.

## The project

"The Show" is a personal, single-page baseball atlas in a muted vintage style. `src/park.js` generates a 3D ballpark (three.js). Your ballpark has a detail module, `src/details/<ID>.js`, built from satellite sheets and photographs (its top comment says what was measured). The shared generator now has sun light, shadows, a material library (`ctx.mat`), and surroundings tools (`ctx.tools.env`). Your job, in two areas:

- **A. Surroundings:** model the streets, plazas, parking, buildings, water, rail lines, bridges, and trees around the park, out to about 1,500 ft from the park (more for a landmark that people see from the park, up to the edge of the wide sheet).
- **C. Materials:** change the module's flat colors to library materials (brick, stone, precast, concrete, glass, steel, metal roof, and so on), so that the park looks real under the new light and shadows.

Improve the existing module; do not start over.

## Read first

1. `briefs/detail-api.md` in your working copy: the module API, coordinates (feet; home plate at the origin; center field toward negative z; right field toward positive x; ground at y = -3), `ctx.mat`, `ctx.tools.env`, shadows, views, and budgets.
2. `src/details/<ID>.js`: the top comment and the code.
3. References in `/home/claude/refs/<ID>/`: `photoN_*.jpg` with `PHOTOS.md`, the older sheets (`survey.png`, or `survey_hi.png` for ATL, NYY, SF), and the new wide mosaic `wide.png`.

## The wide sheet

- `wide.png` is 2400 x 1800 px, north up, 1.6404 ft per pixel, centered near the park. If `READY_WIDE` does not exist yet, work on area C first and check again (`sleep 120` between checks, at most 40 minutes).
- Find home plate and second base in `wide.png` (crop and enlarge the infield with PIL; the diamond is about 55 px across). Then run `python3 /home/claude/lvl3/sheet_wide.py <ID> <homeX> <homeY> <secondX> <secondY>`. It writes `wide_survey.png` (with a grid every 100 ft and `x,z` labels every 500 ft) and `wide_plain.png`, in model coordinates, 0.5 px per foot, x from -2000 to +2000, z from -2200 to +1800. Check the result: the park in the sheet must line up with your module's plan (render a `plan` view as in `/home/claude/lvl3/brief_park.md`, "Build and look").
- If the roof was closed in the image (MIA, TOR, ARI, TEX), use the roof outline and the axis your module already uses.

## What to build

**A. Surroundings** (with `ctx.tools.env`; keep everything in `ctx.parts.surroundings`):

- Streets with their real widths, lane counts, and sidewalks; plazas and pedestrian streets; parking lots and garages; lawns and parks.
- Buildings: trace footprints from the sheet. Heights: from shadows in the wide sheet (calibrate the shadow ratio with a part of your park whose height is now known, such as a light tower or the facade, in the same image), from photographs, or from the number of floors. Small houses can be grouped as row blocks. Use the right material per building type (brick row houses, glass towers, concrete garages, warehouses).
- Water (rivers, coves, harbors), rail lines (on the ground or elevated), highway ramps and viaducts, bridges with their real type.
- Trees along streets and in parks.
- Signature surroundings of your park, named in the task text, get extra care.
- Add a view `district` if the shared tools did not, or adjust it so that the park and its surroundings show well. You may add one street-level view.

**C. Materials:**

- Change the module's materials to `ctx.mat(kind, color)` where a library kind fits (match the photographs). Keep the module's muted colors as the tint.
- Check under the sun: no shadow acne, no light leaks (for example light coming through a roof), no black faces, no z-fighting between layers.
- Glass: dark with slight reflection. Seats keep the seat-row texture.

## Budgets (whole park, including surroundings)

- `'high'` (iPad and computer): at most 800 draw calls and 1,000,000 triangles.
- `'low'` (phone): at most 250 draw calls and 90,000 triangles. Surroundings on `'low'`: the important streets, water, and the largest buildings only.
- Merge by material and instance repeated parts. Check with `python3 /home/claude/lvl3/qlock.py python3 /home/claude/lvl3/stats.py <ID>`.

## Build and look

- `node build.mjs`, then run every browser test through the slot wrapper (many workers share 2 CPUs), for example: `python3 /home/claude/lvl3/qlock.py timeout 170 python3 quick.py <ID> "district=window.__show.park.setView('district',true)" "aerial=window.__show.park.setView('aerial',true)" "gate=window.__show.park.setView('gate',true)"`.
- Compare with the wide sheet (plan) and with the photographs.
- At most five build-and-look rounds.

## Rules

- Edit only `src/details/<ID>.js` in your working copy.
- No team logos, wordmarks, sponsor names (on surrounding buildings too: no store or company names), statues, likenesses of people, or player names or numbers. Signs on surrounding buildings stay blank.
- Keep all existing views working.
- Update the top comment: what level 5 added, what was measured and how, and what is estimated.
- Do not copy reference images anywhere outside `/home/claude/refs/` and your `shots/` folder.

## Final reply (fixed format, 10 lines or fewer)

```
FILE: <path>
A SURROUNDINGS: <streets, buildings (count), water, rail, bridges, trees, signature items; height method>
C MATERIALS: <which kinds where; fixes>
STILL ESTIMATED: <list>
STATS: desktop <calls>/<triangles>, phone <calls>/<triangles>
PROBLEMS: <none, or what failed>
```
