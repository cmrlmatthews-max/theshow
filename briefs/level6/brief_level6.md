# Brief: level 6 for one ballpark of "The Show"

You improve ONE ballpark. About 40 other workers do the same for other parks at the same time. You change one file only: the detail module of your park.

## 1. The project and your files

"The Show" is a single-page web app: a vintage map of the ballparks of the major leagues, a timeline, and a 3D view of each ballpark (three.js). `node build.mjs` bundles `src/` into `dist/index.html`.

- Your working copy: `/home/claude/w6/<ID>` (`<ID>` is in your task text). Your file: `src/details/<ID>.js`. Do not change any other file. If you think a shared file has a defect, describe it in your report. Do not correct it.
- Read first, in this order:
  1. `/home/claude/lvl6/notes/<ID>.md`: the open items of your park, its field direction, its signature surroundings, its size.
  2. `briefs/detail-api.md`, the whole file. New in level 6: the section "Sun, night, and lights", and the larger section "Surroundings: `ctx.tools.env`" (building styles, new wall kinds, cars, blocks, infill).
  3. Your module `src/details/<ID>.js`. Its top comment lists the sources and what is estimated.
- Do not read `src/park.js` as a whole (it is long, and the API file covers it). Look into it only for one specific question.
- Reference images in `/home/claude/refs/<ID>/` (read them there; do not copy them to any other place):
  - `wide.png`: satellite image, north up, 2400 x 1800 px, 1.6404 ft per pixel.
  - `wide_survey.png` and `wide_plain.png`: the same image in the model frame (home plate at the origin, center field up, 0.5 px per ft, x from -2000 to 2000, z from -2200 to 1800; the survey has a 100 ft grid).
  - `mosaic.png`, `survey.png`: a closer satellite sheet of the park. `photo*.jpg` and `PHOTOS.md`: photographs.
- Model units are feet. Home plate is at the origin. Center field is toward -z. Right field is toward +x. The ground is y = -3.

## 2. Three jobs

Level 5 gave your park its neighborhood and its materials. Level 6 adds a real sun and a night view (shared code, already built), and better tools for the neighborhood. Keep the level 5 work: do not trace the neighborhood again and do not write the module again. Improve it.

### Job A: punch list
1. Do the open items in your notes file.
2. Then look at every view of your park, by day and at night (section 4 gives the commands).
3. Correct what is wrong. Look for these defects:
   - a camera inside a wall, under a roof, or behind an object; a view that shows mostly ground, sky, or one wall;
   - parts that float or sink; a gap between a facade and the ground;
   - black faces, see-through faces, flicker patterns where two surfaces share a plane, stripes of shadow on flat surfaces, sunlight that leaks through a roof;
   - a part in a wrong place when you compare the plan view with the survey sheet;
   - trees, cars, or lamps on water, on buildings, on the field, or in the middle of a road;
   - things that glow at night but have no light in the real world.
4. The view list: each view must show something that is worth a look. At most 12 views. Labels have 1 to 3 words.

### Job B: sun and night
1. **Field direction.** Your notes give the value. The shared code already uses it. Set `bearing` in the object that your `config()` returns only if you measure a better value.
2. **Lamp faces.** Every lamp face of your park (light banks on towers and on the roof edge, lamps in canopies) must use the `lamp` material kind, so that it glows when the park lights are on. See "Sun, night, and lights" in the API file.
3. **Fixed domes** (only if your notes say so): set the lights default to `'on'`.
4. **Night check.** In the night sheet: the field and the stands are lit; the lamp faces and the boards glow; windows in the city show light; the sky is dark. Nothing else glows. If a part glows and should not (a batter's eye, a wall, a painted texture), it probably uses a `MeshBasicMaterial`: give it a `ctx.mat` material. Boards and ribbon boards stay as they are (blank and bright).
5. **Low sun check.** In the 7:45 pm sheet the shadows are long. Check for light leaks under roofs and decks.
6. If your park has a roof that opens: check day and night with the roof open and closed.

### Job C: neighborhood
The goal: the neighborhood looks like real city fabric, in the warm and muted look of the app. The ballpark stays the most detailed object.
1. **Styles.** Give the buildings of your neighborhood the style that the satellite image and the photographs show (`style`; see the API file). Row houses, apartments, offices, warehouses, garages, retail, churches, and civic buildings must not all look the same. Use real wall colours (brick, stone, concrete, glass) in muted tones. Important: a building that passes an explicit `mat` (for example `mat: 'windows'` or `mat: 'brick'`) keeps its old plain look. Most level 5 modules do that. For real buildings, replace the `mat` with a `style` (or remove it, to get the varied defaults). Keep the explicit `mat` only for things that are not ordinary buildings (stadiums, arenas, towers, bridges, sheds that you shaped yourself). Former parks: call `E.config({ era: <year> })` first.
2. **Signature buildings.** The buildings in your notes ("signature surroundings") get their real shape in simple form: correct massing, roof shape, and main features. Spend your detail here, not on far filler.
3. **Cars.** Parking lots near the park get cars (a game-day fill for the lots that belong to the park, less for others). Main roads get light traffic. Former parks: set the era. If your module draws its own parked cars, remove them and use the shared option.
4. **Blocks and infill.** Bare ground inside about 1,200 ft of the park that is not bare in the real world gets a block surface or generic infill of the correct type. Keep traced buildings, roads, and areas free (`avoid`).
5. **Street-level view.** If no view shows the neighborhood from eye height, add one (but stay at 12 views or fewer).
6. Choose the 5 to 10 changes that improve the look the most. Do not try to do everything.

## 3. Rules

- **Content.** No team logos, no wordmarks, no sponsor logos, no brand shapes, no statues, no mascots, no likenesses of people, no player names or numbers. Boards are blank. No text on any building or car of the neighborhood. Leave the existing ballpark name signs of your module as they are: do not add text and do not remove them.
- **Former parks.** Everything must fit the year in your notes. Do not add buildings that came later.
- **Budgets.** Computer: at most 800 draw calls and 1,000,000 triangles. Phone: at most 250 draw calls and 90,000 triangles. Keep a margin: finish at 235 draw calls or fewer and 85,000 triangles or fewer on phones. Your notes give the size before level 6 and any special limit.
- **Phones** (`lod === 'low'`): no shadows, no cars, fewer far buildings. The park must still look complete. An explicit style, `block`, or `infill` adds triangles on phones: check the phone size after you add them, and skip far infill on `'low'` if you must.
- **Sources.** If you add or move a real thing, use the satellite sheet, the photographs, or one web search. Do not invent real places. Write in the top comment what is measured and what is estimated.
- Update the top comment of your module: add a short "LEVEL 6" paragraph (what changed, what is still estimated).
- Do not use `console.log` in the module. Do not leave test code.

## 4. Build and look

Two CPUs are shared by about 40 workers, so every browser command waits in a queue, often 10 to 20 minutes. Plan your work: make many changes, then build once and look once. Use ONE look command for each round.

```
cd /home/claude/w6/<ID> && node build.mjs
R="bash /home/claude/lvl6/runq.sh"
$R look <ID> --time 7/4@17 --time 7/4@21.5 --split --out r1     # every view by day (shots/r1_1.jpg) and at night (shots/r1_2.jpg)
$R look <ID> --views aerial,district --cam 0,2600,1,0,0,0 --time 7/4@19.75 --out sun   # chosen views, a plan view (straight down, center field up), low sun
$R look <ID> --phone --views aerial,district,home --time 7/4@17 --time 7/4@21.5 --out phone   # the phone model, day and night
$R look <ID> --views district --cam 300,6,420,0,40,-100 --big --out detail   # a free camera (x,y,z, look-at x,y,z); --big keeps full-size shots
$R stats <ID>                                                    # draw calls and triangles, computer and phone (run it once, at the end)
```

- `runq.sh` puts the command in the queue and waits up to 9.5 minutes. Set the timeout of the Bash tool to 600000. If it prints "STILL RUNNING", run the SAME command again: the job keeps its place. Do not start a second different command while one waits.
- `look` writes contact sheets with a label on each shot and prints the page errors, the draw calls, and the triangles (of the computer model, or of the phone model with `--phone`). Read the sheets with the Read tool. With `--big`, each shot is also kept at full size (`shots/<out>_<view>....png`): read one of these when you must see detail. The header of `/home/claude/lvl6/look.py` lists all options.
- Page errors must be "none". The size must be inside the budget.
- Work in at most 6 rounds (one round = one build and one look command; the phone look and the stats command at the end do not count). Begin with one round that only looks (the first command above), so that you know the state of your park.
- Keep the module in a working state at all times: after each round the build must pass and the park must load. If your run is stopped early, your file is used as it is.
- The usage budget is limited. Read contact sheets, not many single shots. Do not print long files to the screen.

## 5. Final reply (fixed format, 9 lines or fewer)

```
ID: <ID>
PUNCH: <open items done / total>; <items not done, with the reason>
FOUND: <other defects that you found and corrected>
NIGHT: <lamp faces changed; lights default; what you corrected at night>
NEIGHBORHOOD: <styles, signature buildings, cars, blocks or infill>
VIEWS: <number of views; added, removed, or moved>
STATS: desktop <calls>/<triangles>, phone <calls>/<triangles>
PROBLEMS: <what failed, what you did not check, defects in shared code, or "none">
```

Also write `/home/claude/w6/<ID>/REPORT.md` with the same points in more detail, and a list "Still estimated".
