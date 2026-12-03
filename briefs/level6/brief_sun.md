# Brief SUN: real sun, time control, and night view for "The Show"

You work alone on this part. A second worker (ENV) changes the surroundings tools at the same time, in a different copy. I merge both results afterward. Stay inside your area (section 3), so that the merge is clean.

## 1. The project

"The Show" is a single-page web app: a vintage map of the ballparks of the major leagues, a timeline, and a 3D view of each ballpark (three.js 0.169). `node build.mjs` bundles `src/` into `dist/index.html`.

- Your working copy: `/home/claude/w6/SUN`. Change files only there.
- Read first: `briefs/detail-api.md` (the 3D model, the units, the material library, lighting, level of detail), `UI-NOTES.md` (the interface rules of the last update), then `src/park.js` (class `ParkView`; lighting is near lines 875 to 940 and 1280 to 1350) and the 3D parts of `src/main.js` and `src/template.html` (`openPark`, `#park`, `#park-bar`, `#views`).
- Model units are feet. Home plate is at the origin. Center field is toward -z. Right field is toward +x. The ground is y = -3.
- Each park has a record `rec` (`lat`, `lon`, `city`, `state`, `country`, ...). 42 parks have a detail module in `src/details/<ID>.js` (30 current parks, 12 former parks with ids `H-...`). About 190 former parks use only the generic model.
- Level of detail: `'low'` on phones (smaller side under 600 px), else `'high'`. Budgets per park: high 800 draw calls and 1,000,000 triangles; low 250 draw calls and 90,000 triangles. Globe Life Field (TEX) is at 243 calls on phones, so you can add at most 2 draw calls on `'low'`.

## 2. Goal

Today the sun is fixed (40 degrees up, from the model's southwest). Make it real.

1. **Sun position.** For a date and a local clock time at the park, the sun is at its real azimuth and altitude, turned into model directions with the real direction of the field.
2. **Time control.** In the 3D view the user sets the date and the time of day, and sees the light and the shadows change.
3. **Night view.** After sunset the sky is dark, the park lights are on, the lamp faces and the boards glow, and windows in the city show light.

## 3. Your area, and what you must not touch

You may change:
- `src/sun.js` (new file: sun math and time zones, pure functions, no three.js).
- `src/park.js`: the lighting, sky, fog, shadow, and camera code of `ParkView`; `frame()`; new methods. In the material library you may change only `TP_FRAG`, `applyTP`, `makeMatLib` (night uniforms) and the `KINDS` table (add the `lamp` entry; add `lit: 1` to `windows`).
- `src/main.js`, `src/template.html`, `src/sheet.js`: the 3D dialog and its controls.
- `briefs/detail-api.md`: add one new section, "Sun, night, and lights". `UI-NOTES.md`: add a short section for the new control.

Do not change:
- The `PAINT` functions, the surroundings tools (`makeEnvTools`, `GeoAcc`, the merge pass after `build()`), and the generic ballpark generator. ENV owns the first two.
- Any file in `src/details/`. (For tests you may edit a detail module, but put it back. 42 park workers edit those files after you.)

## 4. Requirements

### 4.1 Sun math (`src/sun.js`)
- `sunPosition(utcMs, lat, lon)` returns `{ az, alt }` in degrees. `az` is the compass direction (0 = north, 90 = east). Use the NOAA method or an equal one. The error must be under 0.5 degrees.
- Time zone of a park: an IANA zone name from `rec.state`, `rec.country`, and `rec.city`, with a fallback from the longitude. Cover every US state, the Canadian provinces, Arizona (no summer time), and every state or country that is in `src/data.js` and `src/history-data.js`. Print the list of parks that used the fallback.
- Local clock time to UTC with `Intl.DateTimeFormat` (summer time included). Use the year 2026 for every park, also for former parks. This keeps the result the same in every year.
- Test the math in node against at least 4 known values (for example: solar noon altitude at the June solstice = 90 - latitude + 23.44; sunrise and sunset azimuth and time for one city from a published table). Put the test in `tools/sun_test.mjs` and run it.

### 4.2 Field direction
- `bearing` is the compass direction from home plate to center field, in degrees. Read it as `cfg.bearing` (the object that the detail module's `config()` returns). If it is missing, use 45.
- A compass direction `a` is the model direction `(sin(a - bearing), 0, -cos(a - bearing))`. Check: `a = bearing` gives -z (center field); `a = bearing + 90` gives +x (the right-field side).
- Give detail modules a helper in `ctx.tools`: `compass(a)` returns `[x, z]`, the unit model direction of compass direction `a`. (Workers place far landmarks with it.)
- Use these known bearings for your tests (temporary edits of the module config, then put the files back): BAL 31.7, PIT 116.6, DET 145.7, HOU 342.

### 4.3 Light by sun altitude
- Day: about the same brightness and warm paper look as now. The default view of a park must not become darker or flatter than today.
- Low sun (10 to 0 degrees): the sun turns orange and weaker, shadows get long, the horizon turns warm.
- Twilight (0 to -6): no sun, deep blue sky with a warm band at the horizon.
- Night (under -6): dark navy sky with stars (one `Points` object), very weak blue sky light, so that shapes stay readable.
- Fog and background follow the sky. Keep the vintage paper feel by day (today's background is a canvas gradient; make it depend on the time).
- Shadows (`'high'` only): when the time changes, aim the shadow camera again (the existing fit code near line 1284) and redraw the shadow map. Redraw at most once per animation frame while the user drags. No shadow map at night.
- `'low'`: no shadow map, as now. Sun direction, colors, and night still work.
- Default time when a park opens: July 4, 5:00 pm local. (The sun is then about 40 degrees up in the west, close to today's look.)

### 4.4 Night: park lights, lamps, windows
- **Park lights without light objects.** Add one "flood" term to the materials: `outgoing light += flood x base colour x falloff`, where `falloff` is 1 over the field and the stands and fades to 0 between about 1.05 and 1.5 times the park radius (use the park's bounding radius; also fade above the roof line), and surfaces that face up are brighter than undersides. It needs no `SpotLight`, costs almost nothing, and works on phones. Put it into the shared materials of `ctx.mat` (through `applyTP` or `makeMatLib`) and into every other `MeshStandardMaterial` of the park (the code already visits all materials after `build()` to convert Lambert and Phong; use that pass). The field, the seats, the walls, and the generic parts must all get it. One shared uniform object drives all materials, so that a time change costs nothing.
- If you find that real lights look much better at an acceptable cost, you may use them instead. Then changing day to night must not freeze the page for more than about a second.
- **Lamp faces.** New material kind `lamp`: `ctx.mat('lamp', color)`. By day it is a pale lens. With the lights on it glows (emissive). Use it for the generic light banks of the generator. The 42 park workers use it for their own light banks later.
- **Windows.** A kind whose `KINDS` entry has `lit: 1` shows lit panes at night: where the texture's G channel marks glass, about one third of the panes glow warm (choose panes with a hash of the world position, so that the pattern does not repeat). Set `lit: 1` on `windows`. ENV adds more window kinds with `lit: 1`; your code must work for any kind with that flag.
- **Lights mode.** `'auto'` (on when the sun is under 6 degrees), `'on'`, `'off'`.
- Scoreboard faces use `MeshBasicMaterial` and stay bright at night. That is correct ("boards on"). Do not change them.
- The retractable roofs and fixed domes must still work. Check ARI, TEX, MIA, MIL, TOR, SEA, HOU, TBR, and H-astrodome at night with the roof open and closed.

### 4.5 API (use exactly these names; the test tools and the park workers depend on them)
- `park.setTime(month, day, hours)`: local date and clock time at the park. `hours` is a decimal number from 0 to 24 (19.5 = 7:30 pm). Updates sun, sky, lights, and shadows at once.
- `park.getTime()` returns `{ month, day, hours, az, alt, night, lights }` (`night` from 0 to 1; `lights` true or false).
- `park.setLights(mode)` with `'auto'`, `'on'`, `'off'`.
- `ctx.tools.compass(a)` and `ctx.mat('lamp', color)` as above. `cfg.bearing` as above.
- The page builds the record of a former park in `src/main.js` (`parkSpec = { id: 'H-' + ... }`). Add `lat`, `lon`, `state`, `country` there. The test tools already pass these fields.

### 4.6 The control in the 3D view
- A compact control in the park dialog: date (a few named dates such as Opening Day, the longest day, July 4, late September, the World Series, plus a free date), time of day (a slider with a clock label such as "7:05 pm"), quick buttons "Day game" (1:05 pm), "Night game" (7:05 pm), and "Now" (the present date and time at the park), and the lights mode.
- Show the sun data in plain words, for example "Sun 38 degrees up, west-southwest" or "Sun is down".
- Add a small north arrow that turns with the camera, so that the user sees the direction of the field.
- Follow `UI-NOTES.md`: text 12 px or larger, touch targets 44 px, labels and ARIA names, keyboard use, visible focus, reduced motion (no automatic animation), safe areas, the phone layout (the park bar is one scrolling row on phones), and the short-landscape layout. The control must not cover the view more than needed: closed by default on phones.
- Keep the look: the same fonts, inks, and paper colours as the other controls. No new colours outside the palette. No logos, no brand names.
- Optional, only if it is simple: a "play" button that runs the day from sunrise to night (off under reduced motion; redraw shadows at most 10 times per second), and the time in the URL state and the saved state (see how `v=3d` is handled).

## 5. Checks

Run every browser test through the lock (2 CPUs are shared):

```
cd /home/claude/w6/SUN && node build.mjs
python3 /home/claude/lvl6/qlock.py timeout 280 python3 /home/claude/lvl6/look.py BAL --views aerial,district,home,upper --time 7/4@13 --time 7/4@19.75 --time 7/4@21.5 --out bal_times
python3 /home/claude/lvl6/qlock.py timeout 280 python3 /home/claude/lvl6/look.py BAL --phone --night --out bal_phone_night
python3 /home/claude/lvl6/qlock.py timeout 280 python3 /home/claude/lvl6/stats.py TEX
python3 /home/claude/lvl6/qlock.py timeout 1500 python3 /home/claude/lvl6/test_all.py ALL
python3 /home/claude/lvl6/qlock.py timeout 1500 python3 /home/claude/lvl6/test_all.py ALL --phone
```

- `look.py` writes one contact sheet `shots/<out>.jpg`. Read the sheets with the Read tool. `--big` also keeps full-size shots. `--cam x,y,z,lx,ly,lz` adds a free camera. The header of `look.py` lists all options.
- For screenshots of the control itself (the tools hide the interface), write a small script of your own with `/home/claude/lvl6/show.py` as a base (`page`, `open_park`). Check computer size (1280 x 800), iPad (1024 x 768), and phone (390 x 844).
- Look at: BAL, PIT, DET, HOU (different bearings: is the sun on the correct side at 1 pm and at 7 pm?), one former park, one roof park, and one phone render. Check day, low sun, twilight, and night.
- `test_all.py` must report no problems and no errors at both sizes. TEX on phones must stay at or under 250 draw calls.
- Work in at most 10 build-and-look rounds.

## 6. Final reply (fixed format, 14 lines or fewer)

```
FILES: <files changed or added>
SUN MATH: <method, test values and results>
ZONES: <how; parks that used the longitude fallback>
LIGHT: <day / low sun / twilight / night, shadows, low level>
NIGHT: <flood method, lamp kind, lit windows, lights mode>
API: <names as built; any name that differs from section 4.5 and why>
CONTROL: <what it has, phone and iPad behaviour, optional parts done or not>
STATS: <TEX phone calls; BAL and NYY desktop and phone calls/triangles; frame cost notes>
TESTS: <test_all desktop and phone results>
PROBLEMS: <what failed or is not checked, or "none">
```

Also write the same report with more detail to `/home/claude/w6/SUN/REPORT.md`.
