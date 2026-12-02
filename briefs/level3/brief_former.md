# Brief: detailed model of one former ballpark

You start with no context. This file and the short task text (the park ID, name, era, and working copy) are the complete instruction.

## The project

"The Show" is a personal, single-page baseball atlas in a muted vintage style. A timeline shows former ballparks; each one opens in 3D with a generic model from its posted distances. `src/park.js` generates the model (three.js). Detail modules in `src/details/` replace the generic look; 30 current parks already have one. Your job: write the detail module for ONE famous former ballpark, in its final configuration (the last years a major-league team used it), with its surroundings of that time and real materials.

## Read first

1. `briefs/detail-api.md` in your working copy: the module API, coordinates (feet; home plate at the origin; center field toward negative z; right field toward positive x; ground at y = -3), `config`, `ctx`, `ctx.mat` (materials), `ctx.tools.env` (surroundings), shadows, views, budgets, and `ctx.lod`.
2. Two current modules for patterns: `src/details/BAL.js` and `src/details/CHC.js` (top comments, `config`, structure). Do not copy their geometry.
3. How a former park opens: in `src/main.js`, search for `openPark({ id: 'H-'`. The record has `id` = `H-<park id>`, `stadium`, `capacity`, `opened`, `roof`, `surface`, `dimensions_ft`, `wall_ft`. Your module is keyed by that id.
4. References in `/home/claude/refs/<ID>/`: historical photographs `photoN_*.jpg` with `PHOTOS.md` (another worker captures them; wait for `PHOTOS_READY`, checking every 120 s, at most 40 minutes, and do research meanwhile), and the wide satellite mosaic of the site today, `wide.png` (wait for `READY_WIDE` the same way).

## Research

WebSearch and WebFetch (at most 8 fetches): Wikipedia, SABR ballpark pages, Ballparks of Baseball, and similar. Get: outfield distances and wall heights in the final configuration (including odd corners), the deck layout (single or double deck, where it ended, bleachers), roof and columns, the facade (material, rhythm, entrance features), light towers, the scoreboard, and signature features. The shell cannot reach the web, and you cannot download photographs.

## Placing the park on the site

- The park no longer exists (except the Astrodome), but many streets around it still do. Find the park's footprint on `wide.png` (2400 x 1800 px, north up, 1.6404 ft per pixel) from the streets that bound it in the historical aerial photographs and in your research.
- Then run `python3 /home/claude/lvl3/sheet_wide.py <ID> <homeX> <homeY> --bearing <deg>` with the pixel of home plate and the compass bearing from home plate to center field (0 = north, 90 = east; find it in your sources). It writes `wide_survey.png` and `wide_plain.png` in model coordinates (0.5 px per foot, x from -2000 to +2000, z from -2200 to +1800, labels every 500 ft). Check that the bounding streets fall where the park's walls need them.

## What to build

1. **Config:** the outfield wall as corner points (`wall: [{deg, r, h}]`) for the real shape (for example the Polo Grounds' horseshoe, Ebbets Field's right-field wall and scoreboard, Crosley Field's terrace), `foulScale`, `backstop`, and deck tables (`lower`, `upper` with depth tables along the bowl, `outfield` spans).
2. **Structure:** the facade with era-correct materials (`ctx.mat`: brick, stone, concrete, steel), entrances (for example the Ebbets Field rotunda, the Shibe Park tower), the roof and its columns (many old parks had steel columns in the stands), the light towers, the scoreboard with its structure (blank face), bleachers, and signature features.
3. **Surroundings of that time:** streets, row houses, apartment blocks, factories, rail lines, rivers, and landmarks in simple form, from the historical aerial photographs, placed on the wide sheet (`ctx.tools.env`). Use the streets that still exist; where the area changed, follow the historical photographs. Examples: Coogan's Bluff and the Harlem River at the Polo Grounds; Schenley Park and the Cathedral of Learning at Forbes Field; Flatbush rows at Ebbets Field; the elevated 7 train and Flushing Meadows at Shea Stadium.
4. **Views:** `gate` (the main entrance from the street), `district` (the park and its surroundings), and one or two signature views.

## Budgets (whole park, including surroundings)

- `'high'`: at most 800 draw calls and 1,000,000 triangles. `'low'` (phone): at most 250 draw calls and 90,000 triangles.
- Check with `python3 /home/claude/lvl3/qlock.py python3 /home/claude/lvl3/stats.py <ID>` from your working copy. `stats.py`, `quick.py` and `/home/claude/lvl3/sheet_all.py <view> <ID>` accept `H-` ids.

## Build and look

- Register the module: add `import <var> from './<ID>.js';` to `src/details/index.js` (use a valid variable name, for example `H_ebbets_field`) and add `'<ID>': <var>` to the `DETAILS` object.
- `node build.mjs`, then run browser tests through the slot wrapper (many workers share 2 CPUs): `python3 /home/claude/lvl3/qlock.py timeout 170 python3 quick.py <ID> "district=window.__show.park.setView('district',true)" ...`.
- Compare your renders with the historical photographs from about the same viewpoints.
- At most six build-and-look rounds.

## Rules

- Edit only `src/details/<ID>.js` and `src/details/index.js` in your working copy (and test scripts in `shots/`).
- No team logos, wordmarks, sponsor names or advertising (historical outfield ads stay blank panels), statues, likenesses of people, or player names or numbers. The ballpark's name as plain text is allowed where the real facade had it.
- A top comment block: final configuration year, what came from photographs, from text, from the wide sheet, and what is estimated.
- Do not copy reference images anywhere outside `/home/claude/refs/` and your `shots/` folder.

## Final reply (fixed format, 12 lines or fewer)

```
FILE: <path>
CONFIG YEAR: <year and why>
MEASURED/SOURCED: <main numbers and sources>
BUILT: <structure, signature features, surroundings>
ESTIMATED: <list>
STATS: desktop <calls>/<triangles>, phone <calls>/<triangles>
VIEWS: <keys>
PROBLEMS: <none, or what failed>
```
