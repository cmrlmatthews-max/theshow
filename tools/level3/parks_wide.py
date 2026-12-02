# Wide tile plan for surroundings: 3 x 3 Esri tiles, each 400 m of ground wide (800 x 600 px), centered on the park.
# Current parks: data/stadiums.json. Former parks (id H-<park id>): src/history-data.js.
import json, math, re
R = 6378137; WG = 400.0
out = {}
pts = [(s['id'], s['stadium'], s['lat'], s['lon']) for s in json.load(open('/home/claude/theshow/data/stadiums.json'))]
hist = open('/home/claude/theshow/src/history-data.js').read()
for pid in ['ebbets-field', 'polo-grounds', 'forbes-field', 'tiger-stadium-detroit', 'yankee-stadium-1923', 'crosley-field',
            'shibe-park', 'comiskey-park', 'sportsmans-park', 'griffith-stadium', 'shea-stadium', 'astrodome']:
    i = hist.index('"id": "%s"' % pid); seg = hist[i:i + 600]
    name = re.search(r'"name": "([^"]+)"', seg).group(1)
    lat = float(re.search(r'"lat": (-?[0-9.]+)', seg).group(1)); lon = float(re.search(r'"lon": (-?[0-9.]+)', seg).group(1))
    pts.append(('H-' + pid, name, lat, lon))
for ID, name, lat, lon in pts:
    k = 1 / math.cos(math.radians(lat)); cx = R * math.radians(lon); cy = R * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))
    w = WG * k; h = w * 0.75; tiles = []
    for r in (1, 0, -1):           # rows top to bottom
        for c in (-1, 0, 1):       # columns left to right
            x0 = cx + (c - 0.5) * w; y0 = cy + (r - 0.5) * h
            tiles.append(f"https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox={x0:.0f},{y0:.0f},{x0+w:.0f},{y0+h:.0f}&bboxSR=3857&imageSR=3857&size=800,600&format=jpg&f=image")
    out[ID] = {'name': name, 'lat': lat, 'lon': lon, 'tiles': tiles}
json.dump(out, open('/home/claude/lvl3/tiles_wide.json', 'w'), indent=1); print(len(out), [k for k in out if k.startswith('H-')])
