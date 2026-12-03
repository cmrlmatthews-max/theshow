# Level 6 work scripts

These scripts made and checked level 6 (real sun, night games, neighborhoods). They use the paths of the work session (`/home/claude/...`). Change the paths before you use them again. They need Python 3 with Playwright and a Chromium browser.

| Script | Purpose |
|---|---|
| `show.py` | Shared helpers: open the page, open a park, set the time, wait for the build. |
| `look.py` | Pictures of the views of one park, by day or at night, with a moving roof open or closed. |
| `stats.py`, `stats_all.py` | Draw calls and triangles of one park or of all parks, for computers and phones. |
| `sheet_all.py` | One view of all parks on contact sheets. |
| `test_all.py` | Opens each park and each view and reports page errors. |
| `clickpath.py`, `uishot.py`, `uitest.py` | Test of the path from the search box to the 3D view, a picture of the Time & Light panel, and a test of that panel (address, buttons, slider, lights). |
| `cartest.py` | Lays a parking lot over a whole park. No car may stay on the field or in the stands. |
| `facts.py` | Flood light extent, time zone, field direction, and sun height of each park. |
| `orbitcmp.py`, `viewalt.py`, `roofs.py` | Comparison of far views, other camera positions for one view, and the roof check. |
| `bearings.py`, `bearings.json` | Field directions measured from the satellite sheets. |
| `qlock.py`, `runq.sh` | A two-place queue for the browser. |
| `mkcopy.sh`, `merge6.sh`, `mknotes.py` | Working copies for the workers, the merge of their modules, and the notes for each park. |
