// Detail module: Rate Field (Comiskey Park II / U.S. Cellular Field / Guaranteed Rate Field), Chicago White Sox (opened 1991). Units: feet.
// LEVEL 4 (photographs, heights, seating shape, scoreboards). Photographs: refs/CWS photo1..photo7 (see PHOTOS.md).
// MEASURED FROM THE SATELLITE SHEET (survey.png, home plate at the origin; sheet frame rotated about 1.2 deg so the CF axis is x = 0):
//  - outfield wall as a 22-point table: poles 330 / 335, power alleys about 360-372, CF 401-403, straight 8 ft wall (kept: posted 330/375/400/375/335);
//  - foul boundary fit: foulScale 1.1, backstop 53 ft (seat front edge z = 53 behind the plate, 24 ft off the line at 150 ft out);
//  - lower deck back edge / roof front edge as a polyline (ROOF_IN: z about 100 behind home, 51 ft out there, 98-102 ft out along the lines);
//  - outer facade / roof edge as a 33-point ring (RING): z = +248 behind home, x = -430 on the 3B side, +350 on the 1B side, z = -580 behind CF;
//  - SEATING SHAPE (level 4): lower-deck aisle stripes on the lit 3B side are 70-75 ft long (zoom of survey_plain.png, 4x), so the lower seats are
//    about 76-80 ft deep along the lines, about 38 ft behind home (roof front 51 ft out there, minus the club ledge); then a 20-24 ft gap (club
//    ledge + suite band), then the upper-deck rows 45-50 ft wide in plan (lit 3B side) = 21 rows at about 2.4 ft; the 1B upper deck is in roof
//    shadow, so it is mirrored. Outfield stands: LF corner about 100 ft deep (curved sections to the pole), RF corner about 85 ft, the middle
//    sections beside the board about 74 ft (stripe length at the batter's eye, c_cf.png), ring distance gives the back concourse;
//  - batter's eye (x -45..+40 at the wall, 40 ft deep), CF board structure (x -52..+31, z -463..-502; top surface 83 ft wide); Fundamentals
//    Deck (round, centre -278,-384, r 29); both bullpens; light-gray white-roofed ramp blocks at the four corners as footprints (RAMPS).
// MEASURED FROM PHOTOGRAPHS (method in brackets):
//  - rows (text: 38 lower / 5 middle / 21 upper, 8 top rows removed 2004; photo 4 right side shows the three tiers and the roof truss):
//    lower deck rise 1.0 ft per row = slope 0.38 (lowTop about 32 ft at 76 ft depth), club ledge 5 rows (rise 8 ft), suite band 34 ft behind
//    the lines / 46 ft behind home, upper deck slope 0.80 (about 2 ft per row x 21 rows = 42 ft rise), top row 113-117 ft [counted rows, photo 4];
//  - roof underside 134 ft: the clear gap between the top row and the truss bottom is about 6 ft (= 1/7 of the upper deck height in photo 4) and
//    the truss is 10 ft deep [photo 4, ratios inside one photograph];
//  - precast wall top 100 ft on the foul side, tower tops 22 ft above it, open steel truss between the wall and the roof (about 37 ft)
//    [photo 1: the truss band is 1.5x the height of the tower above the wall, tower step taken as 22 ft from 3 story-lines of louvres at about 13 ft each];
//  - outfield: concourse floor and top of the batter's eye hedge 38 ft (the back of the seats = wall 8 + 3 + 74 x 0.36), hedge stepped in three
//    tiers [photo 6: hedge about 24 ft of drop at the foreshortening of a 6 ft person, photo 4]; Fan Deck tiers at +11 and +22 ft above that
//    [photo 6: person 6 ft = 14 px per ft]; concourse roof 52 ft [photo 7: storefront canopy about 14 ft over the floor];
//  - main board: face 124 ft wide x 50 ft high, bottom at 62 ft, arched crown +10 ft, six capped columns with pinwheel discs (+24 ft), the
//    scale from the foul-pole spacing in photo 3 (0.72 px per ft at the board's depth) and the crowd on the Fan Deck in photos 5-6;
//    ad panels at 17 deg (about 66 x 27 ft) and LED boards at 27 deg (about 76 x 21 ft) with their bottoms at the main board's bottom [photos 3, 5];
//  - four light towers at x = +-180 and +-270 (photo 3: pixel columns 195, 263, 517, 585 against the board at 392, 0.72 px per ft), top 195 ft
//    [photo 3: lamps 128 ft above the truss line]; truss band 56-96 ft along the outfield ring [photo 5: truss bottom = board top minus 31 ft];
//  - shadow check on the sheet (sun from the south, shadows toward -z): the edge of the 1B roof shadow on the lower seats is about 120 ft from the
//    roof front, which gives a shadow ratio of about 1.2 for a roof about 100 ft over the seats; the CF board shadow (82 ft or more to the
//    back wall) is consistent with it but is cut off by the wall, so only a lower bound. No second object of known height is clean enough.
// FROM TEXT SOURCES: precast exterior with columns and arches (nod to old Comiskey; arches kept at the home-plate gate only, none visible in
//  photo 1), flat 2004 canopy over 13 of 21 upper rows, translucent wall band replaced by an open truss, Fan Deck on the batter's eye.
// STILL ESTIMATED: roof and facade heights are derived from ratios (photos have no scale object at the facade), tower tops, right-field roof front
//  (mirrored), arch rhythm (26 ft bays), outfield concourse roof, side board sizes, flags, colors, bullpen shapes. Not built: team and sponsor
//  lettering anywhere (roof lettering, board crowns, ad panels are blank), the concourse interior.
// LEVEL 5 (surroundings and real materials). Wide sheet: refs/CWS/wide.png (1.64 ft per pixel, north up), re-projected with sheet_wide.py (home plate and
//  second base picked in the infield crop; checked by a plan render against the sheet). Everything below was traced in a frame along the Dan Ryan (38 deg,
//  then tilted another 1.8 deg for the expressway, rail yard and street grid) from 0.5-0.8 px/ft crops with a 100 ft grid.
//  A SURROUNDINGS (ctx.tools.env, all in parts.surroundings): Dan Ryan as two 6-lane roadways (measured edges: 832-975 and 1030-1165 ft from home across
//   the tilted frame), the Red Line at grade in the median with its platform shelter and station house, verges, service road and frontage road;
//   35th Street as a 44 ft street with an overpass (viaduct, 56 ft wide, 24 ft deck, ramps from 545 ft) over the expressway; the east side street;
//   the rail yard south of the park (main pair plus four yard pairs, gravel) and the Metra line far north; parking lots traced from the sheet (west lot with
//   car rows, the old Comiskey Park site with the outline of its home plate as a lawn disc and paved pentagon at about -365, +335 in model feet, east and
//   south lot, lots beyond the rail), ball fields, tennis courts, lawns; pavers apron around the facade; 3-storey brick housing blocks east of the park;
//   Bridgeport row houses (brick, side gables, about 190 houses in tilted blocks); warehouses south of the rail; ~25 other buildings; about 400 trees and
//   street lamps (desktop only); a small skyline stand-in for the Loop to the north at 1/10 distance and 1/10 height (same angular size).
//   Heights: shadows in the sheet with ratio 1.2 (sun 40 deg, checked on the park's own 100 ft facade and roof); the tall brown block beside the park
//   (shadow about 125 ft) = 104 ft; row houses = 3 floors; warehouses 22-36 ft from the roof shadows; the glass tower in the north is guessed (170 ft).
//  C MATERIALS: precast (facade, towers, ramps' walls, club ledge trim), stone (plinth), concrete (promenade, ramps, outfield deck, Fan Deck terraces),
//   brick (Fan Deck block), glass (suite band, facade slits, arch openings), steel (trusses, light towers, boards, canopy sides and underside, rails),
//   metalRoof (canopy top and the outfield concourse roofs), grass (hedge, bullpens). The corner concourse roof wedges are now 2.5 ft thick slabs (a plane
//   leaked sun light). Seats keep the generic seat-row texture.
//  Level 5 still estimated: heights of all surrounding buildings beyond the shadow readings, house colours, tree positions, the extension of roads and
//   rail beyond the sheet (1,400 ft) to 2,450 ft, the skyline, lamp and tree spacing, cars (none modelled), signs (all blank).
// LEVEL 6: lamp faces (canopy banks, four tower banks, moved in front of their housings) use the 'lamp' kind; ordinary buildings use styles (apartment,
//  office, civic, retail, warehouse, industrial, rowhouse rows); lots get game-day cars (0.7), the Dan Ryan light traffic; trees smaller (size 22);
//  rowhouse infill north of the Dan Ryan and east of the housing blocks (desktop only); skyline stand-ins as curtain walls in pale grey; views: added
//  'street' (35th St eye height), removed 'center' and 'mound' (grass only). Still estimated: infill extents and types, skyline heights.
const D2R = Math.PI / 180;

// Outer facade / roof edge ring (clockwise from behind home toward right field), measured [x, z].
const RING = [
  [3, 248], [75, 242], [135, 217], [185, 180], [235, 135], [290, 80], [335, 20], [355, -50], [358, -150], [350, -250],
  [333, -340], [300, -420], [250, -480], [185, -525], [110, -558], [40, -576], [-30, -580], [-100, -572], [-165, -550],
  [-230, -512], [-290, -462], [-345, -405], [-395, -345], [-424, -290], [-433, -215], [-418, -125], [-385, -35],
  [-335, 45], [-270, 130], [-205, 185], [-135, 222], [-65, 243],
];
// Lower-deck back edge / canopy front edge, left-field pole to behind home (mirrored for the right side).
const ROOF_L = [[-345, -225], [-320, -185], [-300, -150], [-285, -125], [-265, -98], [-240, -64], [-219, -36], [-198, -6], [-176, 21], [-152, 48], [-122, 70], [-88, 88], [-55, 100], [-20, 104]];
const ROOF_IN = [...ROOF_L.map(([x, z]) => [-x, z]), ...ROOF_L.slice().reverse()];
// Ramp footprints (white concrete roofs at the corners). rect = [cx, cz, length, width, angle deg of the long axis from +x toward +z].
const RAMPS = [
  { poly: [[240, -38], [395, -122], [424, -64], [285, 48]], h: 32 },
  { poly: [[85, 198], [158, 89], [245, 112], [122, 244]], h: 28 },
  { rect: [-452, 22, 101, 36, 40], h: 30 }, { rect: [-414, 4, 73, 20, 32], h: 22 }, { rect: [-361, 27, 58, 26, -38], h: 34 },
  { rect: [-429, 92, 38, 34, 37], h: 20 }, { rect: [-369, 87, 92, 36, 39], h: 36 }, { rect: [-327, 127, 33, 25, 38], h: 24 },
  { rect: [-254, 113, 58, 25, -38], h: 30 }, { rect: [-299, 181, 82, 46, 72], h: 26 }, { rect: [-270, 250, 69, 46, 62], h: 24 },
  { poly: [[-469, -306], [-442, -388], [-401, -395], [-424, -320], [-433, -252], [-471, -252]], h: 26 },
  { poly: [[335, -388], [417, -397], [431, -247], [358, -243]], h: 26 },
];

export default {
  config() {
    return {
      wall: [
        { deg: -45, r: 330, h: 8 }, { deg: -40.4, r: 333, h: 8 }, { deg: -35.5, r: 345, h: 8 }, { deg: -29.3, r: 358, h: 8 },
        { deg: -24.9, r: 363, h: 8 }, { deg: -21, r: 372, h: 8 }, { deg: -17, r: 384, h: 8 }, { deg: -13.3, r: 391, h: 8 },
        { deg: -9.7, r: 397, h: 8 }, { deg: -6.3, r: 402, h: 8 }, { deg: 0, r: 401, h: 8 }, { deg: 5.7, r: 402, h: 8 },
        { deg: 7.2, r: 397, h: 8 }, { deg: 10.9, r: 391, h: 8 }, { deg: 15, r: 383, h: 8 }, { deg: 18.9, r: 376, h: 8 },
        { deg: 22.5, r: 370, h: 8 }, { deg: 25.4, r: 364, h: 8 }, { deg: 29.8, r: 355, h: 8 }, { deg: 35, r: 346, h: 8 },
        { deg: 40.1, r: 339, h: 8 }, { deg: 45, r: 335, h: 8 },
      ],
      foulScale: 1.1,
      backstop: 53,
      // lower deck depth follows the sheet (stripe length 70-75 ft at the lines, shallow behind home); slope 0.38 = 1.0 ft per row
      lower: { depth: [[0, 76], [0.1, 80], [0.2, 77], [0.3, 69], [0.4, 55], [0.45, 42], [0.5, 36], [0.55, 40], [0.6, 54], [0.7, 68], [0.8, 77], [0.9, 80], [1, 77]], slope: 0.38, extent: [0, 1] },
      hasUpper: true,
      // upper deck: 21 rows (about 2.4 ft deep, 2 ft rise) behind a 21 ft gap (club ledge + suite band); the suite band is taller behind home
      upper: { overhang: -21, rise: [[0, 34], [0.3, 34], [0.5, 46], [0.7, 34], [1, 34]], depth: [[0, 34], [0.04, 52], [1, 52]], slope: 0.8, extent: [0.03, 0.97] },
      outfield: { depth: 74, slope: 0.36, spans: [[-45, -33, 100, 0.4], [-33, -6.5, 74, 0.36], [6.5, 33, 74, 0.36], [33, 45, 85, 0.4]], eye: [-6.5, 6.5], eyeHeight: 38, eyeDepth: 40 },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#34483c', facade: '#b4ad9c', wall: '#232a28', cream: '#e4dcc6' },
    };
  },

  build(ctx) {
    const { THREE, G, tools, paths, dims, parts, views } = ctx;
    const { sweepSolid, wallH, clamp } = tools;
    const { bPts, bN, wallPts, wallN } = paths;
    const low = ctx.lod === 'low';
    const lam = ctx.lam;
    const one = (g) => { g.clearGroups(); return g; };             // single-material geometry: one draw call
    const bg = (...a) => one(new THREE.BoxGeometry(...a)), cyl = (...a) => one(new THREE.CylinderGeometry(...a));
    const basic = (c, extra = {}) => new THREE.MeshBasicMaterial({ color: c, ...extra });
    const { d0, h0, dEnd, hTop, dL, sU, dU, D, i0, i1 } = dims;
    const N1 = bPts.length - 1;
    const tmp = new THREE.Object3D();
    const lerp = (a, b, t) => a + (b - a) * t;
    const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
    const mat4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const inst = (geo, mat, mats) => {
      const m = new THREE.InstancedMesh(geo, mat, mats.length);
      mats.forEach((mx, i) => m.setMatrixAt(i, mx));
      m.instanceMatrix.needsUpdate = true; G.add(m); return m;
    };
    const beam = (a, b, th) => {                         // thin box from a to b ([x,y,z])
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), dir = B.clone().sub(A), len = dir.length();
      tmp.position.copy(A).add(B).multiplyScalar(0.5);
      tmp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      tmp.scale.set(th, len, th); tmp.updateMatrix(); const m = tmp.matrix.clone(); tmp.quaternion.identity(); return m;
    };
    const mat = ctx.mat;                                  // material library (level 5)
    const mSteel = mat('steel', '#262b2f'), mPre = mat('precast', '#b9b2a1'), mCream = mat('concrete', '#e3dcc7'), mDark = mat('steel', '#1d2225');
    const mGlass = mat('glass', null, { opacity: 0.45 });
    const mWin = mat('glass', '#1d2427');
    const steel = [];                                    // shared instance list: dark steel members

    // ---------- geometry helpers: ray against a polygon, even resampling
    const rayPoly = (p, n, poly, closed) => {
      let best = Infinity; const m = closed ? poly.length : poly.length - 1;
      for (let k = 0; k < m; k++) {
        const a = poly[k], c = poly[(k + 1) % poly.length], ex = c[0] - a[0], ez = c[1] - a[1], den = n[0] * ez - n[1] * ex;
        if (Math.abs(den) < 1e-9) continue;
        const t = ((a[0] - p[0]) * ez - (a[1] - p[1]) * ex) / den, u = ((a[0] - p[0]) * n[1] - (a[1] - p[1]) * n[0]) / den;
        if (t > 0 && u >= 0 && u <= 1 && t < best) best = t;
      }
      return best;
    };
    const resample = (poly, step) => {                         // closed polygon, even spacing, first point repeated at the end
      const cum = [0]; for (let k = 0; k < poly.length; k++) { const a = poly[k], c = poly[(k + 1) % poly.length]; cum.push(cum[k] + Math.hypot(c[0] - a[0], c[1] - a[1])); }
      const total = cum[poly.length], n = Math.max(3, Math.round(total / step)), out = [];
      for (let q = 0, k = 0; q < n; q++) {
        const s = (q / n) * total; while (cum[k + 1] < s) k++;
        const a = poly[k], c = poly[(k + 1) % poly.length], t = (s - cum[k]) / (cum[k + 1] - cum[k]);
        out.push([lerp(a[0], c[0], t), lerp(a[1], c[1], t)]);
      }
      out.push(out[0].slice()); return out;
    };

    // ---------- measured heights (see the top comment)
    const deck = dims.deckAt;
    let maxHTop = 0; for (let g = 0; g <= N1; g++) maxHTop = Math.max(maxHTop, deck.hTop(g));
    const ROOF_Y = maxHTop + 17, ROOF_T = 3;                       // flat canopy underside: top row + 6 ft clearance + 10 ft truss
    const OFY = 52;                                                // outfield concourse roof (floor 38 + 14)
    const EYE_H = 38;                                              // batter's eye hedge top = outfield concourse floor
    const FAC_H = (z) => lerp(56, 100, sstep(-330, -170, z));      // precast wall top: low around the outfield, tall foul side
    const TRUSS_TOP = 96;                                          // outfield back truss top chord
    const pro = (i) => deck.hTop(i) - 4;                           // upper promenade floor behind the top row

    const mTan = mat('precast', '#bda993'), mTrim = mat('precast', '#d1c4aa'), mBase = mat('stone', '#9d9380'), mLine = mat('concrete', '#968a74');
    const mGlassT = mat('glass', '#3f5b58');

    const dIn = (i) => clamp(rayPoly(bPts[i], bN[i], ROOF_IN, false), 40, 110);
    const dOut = (i) => { const t = rayPoly(bPts[i], bN[i], RING, true); return t === Infinity ? dEnd + 40 : t - 1; };

    // ---------- facade: precast wall around the measured ring, plinth and cornice, score lines, glass slits, louvres
    const ringStep = low ? 30 : 18;
    const RP = resample(RING, ringStep), RN = tools.normalsFor(RP, [0, -170]);
    const H = (i) => FAC_H(RP[i][1]);
    {
      ctx.add(sweepSolid(RP, RN, (i) => { const h = H(i); return [[-3, 0], [1.2, 0], [1.2, 7], [0.5, 7], [0.5, h - 7], [1.7, h - 7], [1.7, h], [-3, h]]; }, [-1, 2, 1, 0, 1, 1, 1, -1], 0), [mTan, mTrim, mBase]);
      // horizontal score lines in the precast panels (photo 1)
      for (const f of low ? [0.5] : [0.36, 0.68]) ctx.add(sweepSolid(RP, RN, (i) => { const y = H(i) * f; return [[0.4, y], [1.1, y], [1.1, y + 1.2], [0.4, y + 1.2]]; }, [0, 0, 0, 0], 0), [mLine]);
      // glass slits (stair towers), louvres, and arched gate bays behind home
      const bay = resample(RING, low ? 78 : 52), BN = tools.normalsFor(bay, [0, -170]);
      const slits = [], vents = [], arcs = [], opens = [], piers = [];
      for (let i = 0; i < bay.length - 1; i++) {
        const z = bay[i][1]; if (z < -200) continue;
        const n = BN[i], ry = Math.atan2(n[0], n[1]), x = bay[i][0] + n[0] * 1.0, zz = z + n[1] * 1.0, h = FAC_H(z);
        slits.push(mat4(x, h * 0.42, zz, 3.4, h * 0.62, 0.8, ry));
        if (!low) { vents.push(mat4(x + n[1] * 9, 14, zz - n[0] * 9, 3, 6.5, 1, ry)); vents.push(mat4(x - n[1] * 9, 14, zz + n[0] * 9, 3, 6.5, 1, ry)); }
      }
      // gate arches: the real facade keeps columns and arches at the entrance behind home
      const gate = resample(RING, 26), GN = tools.normalsFor(gate, [0, -170]);
      for (let i = 0; i < gate.length - 1; i++) {
        if (gate[i][1] < 205) continue;
        const n = GN[i], ry = Math.atan2(n[0], n[1]), x = gate[i][0] + n[0] * 1.0, z = gate[i][1] + n[1] * 1.0;
        opens.push(mat4(x, 11, z, 14, 22, 1, ry)); if (!low) arcs.push(mat4(x, 22, z, 7, 7, 1, ry));
        piers.push(mat4(x + n[1] * 13, 36, z - n[0] * 13, 5, 72, 1.2, ry));
      }
      inst(bg(1, 1, 1), mGlassT, slits);
      if (vents.length) inst(bg(1, 1, 1), mWin, vents);
      if (opens.length) inst(new THREE.PlaneGeometry(1, 1), mWin, opens);
      if (arcs.length) inst(new THREE.CircleGeometry(1, 10, 0, Math.PI), mWin, arcs);
      if (piers.length) inst(bg(1, 1, 1), mTrim, piers);
      // four stair/sign towers rising above the wall (photo 1): flat top, blank recessed panel, a tall glass slit on the side
      const TW = [[-135, 222], [135, 217], [-424, -290], [350, -250]], tb = [], tc = [], tp = [], ts = [];
      for (const [qx, qz] of TW) {
        let bi = 0, bd = 1e9; RP.forEach((p, i) => { const d = Math.hypot(p[0] - qx, p[1] - qz); if (d < bd) { bd = d; bi = i; } });
        const n = RN[bi], ry = Math.atan2(n[0], n[1]), h = H(bi) + 24, cx = RP[bi][0] + n[0] * 5, cz = RP[bi][1] + n[1] * 5;
        tb.push(mat4(cx, h / 2, cz, 26, h, 24, ry)); tc.push(mat4(cx + n[0] * 0.6, h + 1.2, cz + n[1] * 0.6, 28.4, 2.4, 26.4, ry));
        tp.push(mat4(cx + n[0] * 12.3, h - 15, cz + n[1] * 12.3, 19, 10, 0.8, ry));
        ts.push(mat4(cx + n[0] * 12.3 - n[1] * 10.5, h * 0.5 - 4, cz + n[1] * 12.3 + n[0] * 10.5, 2.6, h * 0.8, 0.8, ry));
      }
      inst(bg(1, 1, 1), mat('precast', '#b3a690'), tb); inst(bg(1, 1, 1), mTrim, tc);
      inst(bg(1, 1, 1), mat('metalRoof', '#5e6867'), tp); inst(bg(1, 1, 1), mGlassT, ts);
      // open steel truss between the wall top and the roof edge (photo 1), and the back truss around the outfield (photos 3, 5, 7)
      const TB = resample(RING, 26), TN = tools.normalsFor(TB, [0, -170]);
      const zEnd = Math.min(bPts[0][1] + bN[0][1] * dOut(0), bPts[N1][1] + bN[N1][1] * dOut(N1));
      const inRoof = (z) => z > zEnd + 20;
      const top = (z) => (inRoof(z) ? ROOF_Y + ROOF_T : TRUSS_TOP), bot = (z) => FAC_H(z) + 1;
      for (let i = 0; i < TB.length - 1; i++) {
        const a = TB[i], b = TB[i + 1], na = TN[i], nb = TN[i + 1], za = a[1];
        if (!inRoof(za) && za > -150) continue;
        const pa = [a[0] + na[0] * 1.4, a[1] + na[1] * 1.4], pb = [b[0] + nb[0] * 1.4, b[1] + nb[1] * 1.4];
        steel.push(beam([pa[0], bot(a[1]), pa[1]], [pa[0], top(a[1]), pa[1]], 1.6));
        steel.push(beam([pa[0], bot(a[1]), pa[1]], [pb[0], top(b[1]), pb[1]], 0.9));
        if (!low) steel.push(beam([pa[0], top(a[1]), pa[1]], [pb[0], bot(b[1]), pb[1]], 0.7));
      }
      // chords of the truss along the ring: top and bottom, only where the truss exists (runs of consecutive samples)
      const tIdx = []; RP.forEach((p, i) => { if (inRoof(p[1]) || p[1] < -150) tIdx.push(i); });
      const runs = []; let cur = [];
      tIdx.forEach((v, k) => { if (k && v !== tIdx[k - 1] + 1) { runs.push(cur); cur = []; } cur.push(v); }); if (cur.length) runs.push(cur);
      for (const r of runs) {
        if (r.length < 2) continue;
        const rp = r.map((k) => RP[k]), rn = r.map((k) => RN[k]), zz = rp.map((q) => q[1]);
        ctx.add(sweepSolid(rp, rn, (i) => { const y = top(zz[i]); return [[0.6, y - 1], [2.2, y - 1], [2.2, y + 0.8], [0.6, y + 0.8]]; }, [0, 0, 0, 0], 0), [mSteel]);
        ctx.add(sweepSolid(rp, rn, (i) => { const y = bot(zz[i]); return [[0.6, y], [2.2, y], [2.2, y + 1.6], [0.6, y + 1.6]]; }, [0, 0, 0, 0], 0), [mSteel]);
      }
    }

    // ---------- Exterior ramps: solid concrete blocks (white roofs on the sheet) with a gentle slope toward the field
    {
      const topP = [], wallP = [];
      const FC = [0, -170];
      const rampGeo = (poly, hc, g) => {
        const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length, cz = poly.reduce((s, p) => s + p[1], 0) / poly.length;
        const ux = FC[0] - cx, uz = FC[1] - cz, ul = Math.hypot(ux, uz), U = [ux / ul, uz / ul];
        const y = (p) => Math.max(8, hc + g * ((p[0] - cx) * U[0] + (p[1] - cz) * U[1]));
        const tris = THREE.ShapeUtils.triangulateShape(poly.map((p) => new THREE.Vector2(p[0], p[1])), []);
        for (const t of tris) for (const v of t) topP.push(poly[v][0], y(poly[v]), poly[v][1]);
        for (let k = 0; k < poly.length; k++) {
          const a = poly[k], b = poly[(k + 1) % poly.length], ya = y(a), yb = y(b);
          wallP.push(a[0], 0, a[1], b[0], 0, b[1], b[0], yb, b[1], a[0], 0, a[1], b[0], yb, b[1], a[0], ya, a[1]);
        }
      };
      for (const r of RAMPS) {
        let poly = r.poly;
        if (r.rect) {
          const [cx, cz, L, W, ang] = r.rect, a = ang * D2R, ax = Math.cos(a), az = Math.sin(a), bx = -az, bz = ax;
          poly = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [cx + ax * L / 2 * s + bx * W / 2 * t, cz + az * L / 2 * s + bz * W / 2 * t]);
        }
        rampGeo(poly, r.h, 0.12);
      }
      const mk = (arr) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); g.computeVertexNormals(); return g; };
      ctx.add(mk(topP), mat('concrete', '#cdc8b8')); ctx.add(mk(wallP), mat('precast', '#8f8a7c'));
    }

    // ---------- Club ledge (5 middle-deck rows), suite band details and the upper promenade
    {
      const [uP, uN, a] = tools.cut(0.03, 0.97);
      const dl = (i) => deck.dL(a + i), lt = (i) => deck.lowTop(a + i), y1 = (i) => lt(i) + 12;
      // the five rows of seats on their own terrace in front of the suite band (photo 4, right side)
      ctx.add(sweepSolid(uP, uN, (i) => [[dl(i) - 15, y1(i)], [dl(i), y1(i) + 8], [dl(i), y1(i) - 7], [dl(i) - 15, y1(i) - 7]], [ctx.MAT.SEAT, -1, -1, ctx.MAT.CREAM], ctx.MAT.CREAM), ctx.M);
      const rp = uP.map((p, i) => [p[0] + uN[i][0] * (dl(i) - 14.6), p[1] + uN[i][1] * (dl(i) - 14.6)]);
      G.add(tools.rail(rp, (i) => y1(i), { height: 3.2, spacing: 8, color: '#2a3033', lod: ctx.lod }));
      // dark glass face of the suite band (photo 4): replaces the pale generic back wall
      ctx.add(sweepSolid(uP, uN, (i) => { const g = a + i; return [[dl(i) + 0.12, lt(i)], [dl(i) + 0.55, lt(i)], [dl(i) + 0.55, deck.h0(g) - 7], [dl(i) + 0.12, deck.h0(g) - 7]]; }, [0, 0, 0, 0], 0), [mat('glass', '#2b3438')]);
      // ribbon line and cornice on the dark suite band
      ctx.add(sweepSolid(uP, uN, (i) => { const y = y1(i) + 15; return [[dl(i) + 0.2, y], [dl(i) + 1.0, y], [dl(i) + 1.0, y + 3], [dl(i) + 0.2, y + 3]]; }, [0, 0, 0, 0], 0), [mat('steel', '#1c2124')]);
      ctx.add(sweepSolid(uP, uN, (i) => { const g = a + i, y = deck.h0(g) - 8; return [[deck.d0(g) - 1.2, y], [deck.d0(g) + 0.4, y], [deck.d0(g) + 0.4, y + 1.6], [deck.d0(g) - 1.2, y + 1.6]]; }, [0, 0, 0, 0], 0), [mat('precast', '#d8cfb6')]);
      // promenade floor behind the top row, out to the facade (the real park has its upper concourse here)
      ctx.add(sweepSolid(uP, uN, (i) => { const g = a + i, e = deck.dEnd(g) - 0.3, o = dOut(g); return [[e, 0], [e, pro(g)], [o, pro(g)], [o, 0]]; }, [-1, 0, -1, -1], 0), [mat('concrete', '#8c887b')]);
    }

    // ---------- Canopy: flat steel roof over the whole upper deck, trusses and posts below, light banks on the front edge
    {
      const st = low ? 4 : 2, idx = [];
      for (let i = 0; i <= N1; i += st) idx.push(i);
      if (idx[idx.length - 1] !== N1) idx.push(N1);
      const rp = idx.map((i) => bPts[i]), rn = idx.map((i) => bN[i]);
      const din = idx.map(dIn), dout = idx.map(dOut);
      ctx.add(sweepSolid(rp, rn, (k) => [[din[k], ROOF_Y], [dout[k] + 1, ROOF_Y], [dout[k] + 1, ROOF_Y + ROOF_T], [din[k], ROOF_Y + ROOF_T]], [3, 1, 2, 0], 0), [mat('steel', '#c5cbcd'), mat('steel', '#6a7276'), mat('metalRoof', '#9aa2a6', { scale: 1.5 }), mat('steel', '#59616a')]);
      ctx.add(sweepSolid(rp, rn, (k) => [[din[k] - 0.5, ROOF_Y - 3], [din[k] + 0.5, ROOF_Y - 3], [din[k] + 0.5, ROOF_Y + ROOF_T + 1], [din[k] - 0.5, ROOF_Y + ROOF_T + 1]], [0, 0, 0, 0], 0), [mat('steel', '#2f3539')]);
      const sx = low ? 12 : 5;
      const seatAt = (i, d) => deck.h0(i) + dims.sU * (Math.min(d, deck.dEnd(i)) - deck.d0(i));
      const lampM = [], bankM = [];
      for (let i = 6; i < N1 - 5; i += sx) {
        const a = dIn(i), b = dOut(i), p = bPts[i], n = bN[i], ry = Math.atan2(n[0], n[1]);
        const at = (d, y) => [p[0] + n[0] * d, y, p[1] + n[1] * d];
        const dp = lerp(a, b, 0.5), dp2 = lerp(a, b, 0.85);
        steel.push(beam(at(dp, Math.max(2, dp > deck.dEnd(i) ? pro(i) : seatAt(i, dp))), at(dp, ROOF_Y), 1.8));   // post
        steel.push(beam(at(dp2, pro(i)), at(dp2, ROOF_Y), 1.6));                                                  // outer post
        steel.push(beam(at(b, ROOF_Y - 1), at(a, ROOF_Y - 1), 1.1));                                              // lower chord
        if (!low) {
          steel.push(beam(at(b, ROOF_Y - 1), at(dp, ROOF_Y - 11), 0.9));
          steel.push(beam(at(dp, ROOF_Y - 11), at(a, ROOF_Y - 1), 0.9));
          steel.push(beam(at(dp, ROOF_Y - 11), at(dp2, ROOF_Y - 1), 0.8));
        }
        const bk = at(a - 1.5, ROOF_Y + ROOF_T + 3.4);
        bankM.push(mat4(bk[0], bk[1], bk[2], 22, 6.4, 1.8, ry + Math.PI));
        const lp = at(a - 2.7, ROOF_Y + ROOF_T + 3.4);
        lampM.push(mat4(lp[0], lp[1], lp[2], 20, 5, 0.4, ry + Math.PI));
      }
      inst(bg(1, 1, 1), mat('steel', '#2d3337'), bankM);
      inst(bg(1, 1, 1), mat('lamp', '#f3e7b8'), lampM);
      // end walls of the canopy
      for (const k of [0, N1]) {
        const p = bPts[k], n = bN[k], a = [p[0] + n[0] * dIn(k), p[1] + n[1] * dIn(k)], c = [p[0] + n[0] * (dOut(k) + 1), p[1] + n[1] * (dOut(k) + 1)];
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute([a[0], ROOF_Y, a[1], c[0], ROOF_Y, c[1], c[0], ROOF_Y + ROOF_T, c[1], a[0], ROOF_Y, a[1], c[0], ROOF_Y + ROOF_T, c[1], a[0], ROOF_Y + ROOF_T, a[1]], 3));
        geo.computeVertexNormals(); ctx.add(geo, mat('steel', '#59616a'));
      }
    }

    // ---------- Outfield: concourse roof from the back of the seats to the ring, hedge batter's eye with the Fan Deck, boards, towers
    {
      // seating spans as in config(): [from, to, seat depth]; the back-of-seats offset BD follows each span
      const SP = [[-45, -33, 100], [-33, -6.5, 74], [-6.5, 6.5, 100], [6.5, 33, 74], [33, 45, 85]];
      const bdOf = (dep) => 4 + dep + 6;
      const BDS = SP.map((s) => bdOf(s[2]));
      const hb = (deg, dep, slp) => wallH(ctx.spec, deg) + 3 + slp * dep;
      const st = low ? 3 : 1;
      SP.forEach(([a0, b0, dep], si) => {
        const BD = BDS[si], slp = si === 0 || si === 4 ? 0.4 : 0.36;
        const [p0, n0, dg0] = tools.span(a0, b0);
        const p = [], n = [], dg = [];
        for (let i = 0; i < p0.length; i += st) { p.push(p0[i]); n.push(n0[i]); dg.push(dg0[i]); }
        const dr = p.map((q, i) => { const t = rayPoly(q, n[i], RING, true); return t === Infinity ? BD + 90 : t - 1; });
        ctx.add(sweepSolid(p, n, (i) => [[BD, OFY], [dr[i] + 1, OFY], [dr[i] + 1, OFY + 2.5], [BD, OFY + 2.5]], [0, 0, 0, 0], 0), [mat('metalRoof', '#6a7276', { scale: 1.5 })]);
        if (si !== 2) ctx.add(sweepSolid(p, n, (i) => { const Hh = hb(dg[i], dep, slp); return [[BD - 8, Hh - 3], [BD - 8, Hh], [BD + 2, Hh], [BD + 2, Hh - 3]]; }, [-1, 0, -1, 0], 0), [mDark]);  // back concourse edge
        ctx.add(sweepSolid(p, n, () => [[BD, OFY - 3], [BD + 1, OFY - 3], [BD + 1, OFY + 3.5], [BD, OFY + 3.5]], [0, 0, 0, 0], 0), [mat('steel', '#2f3539')]);                 // dark fascia
        for (let i = 3; i < p.length - 3; i += low ? 6 : 4) steel.push(beam([p[i][0] + n[i][0] * (BD + 14), 0, p[i][1] + n[i][1] * (BD + 14)], [p[i][0] + n[i][0] * (BD + 14), OFY, p[i][1] + n[i][1] * (BD + 14)], 1.6));
      });
      // corner wedges: concourse roof between the foul-side canopy end, the outfield roof end and the ring
      for (const sg of [-1, 1]) {
        const iEnd = sg < 0 ? N1 : 0, wi = sg < 0 ? 0 : wallPts.length - 1, Pw = wallPts[wi], nw = wallN[wi], BD = sg < 0 ? BDS[0] : BDS[4];
        const FI = [bPts[iEnd][0] + bN[iEnd][0] * dIn(iEnd), bPts[iEnd][1] + bN[iEnd][1] * dIn(iEnd)], FOd = dOut(iEnd);
        const FO = [bPts[iEnd][0] + bN[iEnd][0] * FOd, bPts[iEnd][1] + bN[iEnd][1] * FOd];
        const tO = rayPoly(Pw, nw, RING, true), dO = tO === Infinity ? BD + 90 : tO - 1;
        const OO = [Pw[0] + nw[0] * dO, Pw[1] + nw[1] * dO], OI = [Pw[0] + nw[0] * BD, Pw[1] + nw[1] * BD];
        const ang = (q) => Math.atan2(q[1] - Pw[1], q[0] - Pw[0]), nrm = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
        const a1 = ang(FO), span = nrm(ang(OO) - a1);
        const mid = RING.map((q) => ({ q, d: nrm(ang(q) - a1) })).filter((o) => Math.sign(o.d) === Math.sign(span) && Math.abs(o.d) < Math.abs(span)).sort((u, v) => Math.abs(u.d) - Math.abs(v.d)).map((o) => o.q);
        const poly = [FI, FO, ...mid, OO, OI];
        // 2.5 ft thick slab (a thin plane would leak sun light): shape drawn in (x, -z), extruded up, then laid flat
        const shp = new THREE.Shape(poly.map((q) => new THREE.Vector2(q[0], -q[1])));
        const g = new THREE.ExtrudeGeometry(shp, { depth: 2.5, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, OFY - 1.5, 0);
        ctx.add(g, mat('metalRoof', '#6a7276', { scale: 1.5 }));
      }

      // batter's eye: stepped hedge wall (three tiers) up to the concourse floor, with the Fan Deck on the concourse behind it
      if (parts.batterEye) ctx.remove(parts.batterEye);
      {
        const [p, n] = tools.span(-6.5, 6.5), ED = 40;
        const mHedge = mat('grass', '#34503c', { scale: 0.5 }), mConc = mat('concrete', '#a9a595');
        ctx.add(sweepSolid(p, n, () => [[1.2, 0], [1.2, 14], [8, 14], [8, 26], [15, 26], [15, EYE_H], [ED, EYE_H], [ED, 0]], [0, 0, 0, 0, 0, 1, 2, -1], 1), [mHedge, mConc, mat('steel', '#2a2f31')]);
      }
      // Fan Deck: tan brick base, two terraces (+11, +22), rail, blank fascia (photo 6)
      {
        const cx = -4, cz = -452, mBrick = mat('brick', '#9b7f66'), mFas = mat('steel', '#23292b'), mDeck = mat('concrete', '#b9b4a2');
        const bx = (w, h, d, x, y, z, m) => { const q = ctx.add(bg(w, h, d), m); q.position.set(x, y, z); return q; };
        bx(58, 11, 20, cx, EYE_H + 5.5, cz, mBrick);                           // ground block
        bx(60, 1, 22, cx, EYE_H + 11.5, cz, mDeck);                            // terrace 1 slab
        bx(48, 11, 12, cx, EYE_H + 17, cz - 5, mBrick);                        // upper block
        bx(50, 1, 14, cx, EYE_H + 22.5, cz - 5, mDeck);                        // terrace 2 slab
        bx(58, 3, 0.8, cx, EYE_H + 6, cz + 10.2, mFas);                        // blank fascia strip on the front
        bx(48, 3, 0.8, cx, EYE_H + 18, cz + 1.2, mFas);
        bx(6, 10, 20, cx + 34, EYE_H + 5, cz - 2, mBrick);                     // stair block
        if (!low) {
          G.add(tools.rail([[cx - 30, cz + 11], [cx + 30, cz + 11]], () => EYE_H + 12, { height: 3.4, spacing: 7, color: '#2a3033', lod: ctx.lod }));
          G.add(tools.rail([[cx - 25, cz + 1], [cx + 25, cz + 1]], () => EYE_H + 23, { height: 3.4, spacing: 7, color: '#2a3033', lod: ctx.lod }));
        }
      }

      // ---- main board at the measured structure (x -52..+31, z -463..-502): legs, catwalk, body, crown, pinwheel stacks, back box
      const bcx = -6, zf = -468, BY = 62, BW = 124, BH = 50;
      const mFrame = mat('steel', '#6a7378'), mBodyDark = mat('steel', '#14191b'), mAdA = mat('steel', '#26343f'), mAdB = mat('steel', '#3a3f4a'), mStrip = mat('steel', '#2d3b46');
      const gridTex = tools.textTexture((g, w, h) => {
        g.fillStyle = '#0d1316'; g.fillRect(0, 0, w, h); g.strokeStyle = '#24323a'; g.lineWidth = 1;
        for (let x = 0; x <= w; x += 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
        for (let y = 0; y <= h; y += 8) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      }, 128, 64);
      const mScreen = new THREE.MeshBasicMaterial({ map: gridTex, side: THREE.DoubleSide });
      const bxm = (w, h, d, x, y, z, m) => { const q = ctx.add(bg(w, h, d), m); q.position.set(x, y, z); return q; };
      bxm(BW, BH, 8, bcx, BY + BH / 2, zf - 4, mBodyDark);                              // body
      bxm(112, BH - 4, 24, bcx, BY + BH / 2 - 2, zf - 20, mat('steel', '#101517'));               // back box (structure behind the face)
      bxm(26, 36, 1.2, bcx - 47, BY + 22, zf + 0.6, mAdA);                               // blank left panel
      bxm(26, 36, 1.2, bcx + 47, BY + 22, zf + 0.6, mAdB);                               // blank right panel
      const scr = ctx.add(new THREE.PlaneGeometry(62, 32), mScreen); scr.position.set(bcx, BY + 29, zf + 0.7);
      bxm(66, 1.4, 1.4, bcx, BY + 45.7, zf + 0.9, mFrame); bxm(66, 1.4, 1.4, bcx, BY + 12.3, zf + 0.9, mFrame);
      bxm(1.4, 34, 1.4, bcx - 33, BY + 29, zf + 0.9, mFrame); bxm(1.4, 34, 1.4, bcx + 33, BY + 29, zf + 0.9, mFrame);
      bxm(62, 7, 1.0, bcx, BY + 7.5, zf + 0.6, mStrip);                                  // blank bottom strip
      bxm(14, 6, 1.0, bcx - 41, BY + 5, zf + 0.6, mStrip); bxm(14, 6, 1.0, bcx + 41, BY + 5, zf + 0.6, mStrip);
      // arched crown
      {
        const sh = new THREE.Shape(); sh.moveTo(-52, 0); sh.lineTo(52, 0); sh.lineTo(52, 3); sh.quadraticCurveTo(0, 17, -52, 3); sh.lineTo(-52, 0);
        const crown = ctx.add(one(new THREE.ExtrudeGeometry(sh, { depth: 7, bevelEnabled: false, curveSegments: low ? 4 : 8 })), mat('steel', '#1d2427'));
        crown.position.set(bcx, BY + BH, zf);
      }
      // six capped columns with pinwheel discs on the crown (muted colours, no marks)
      {
        const xs = [-43, -30, -16, 12, 28, 44], cols = ['#a2493a', '#4d7a58', '#c9a24d', '#4d7a58', '#a2493a', '#c9a24d'];
        const archY = (x) => BY + BH + 3 + 7 * (1 - (x / 52) * (x / 52));
        const stacks = [], backs = [], discs = [[], [], []], dc = ['#a2493a', '#4d7a58', '#c9a24d'];
        xs.forEach((x, k) => {
          const y0 = archY(x);
          stacks.push(mat4(bcx + x, y0 + 11, zf + 3, 5, 22, 5)); backs.push(mat4(bcx + x, y0 + 22.5, zf + 3, 7.2, 3, 7.2));
          discs[dc.indexOf(cols[k])].push(mat4(bcx + x, y0 + 17, zf + 6, 5.2, 5.2, 1));
        });
        inst(bg(1, 1, 1), mat('steel', '#d9d2bd'), stacks); inst(bg(1, 1, 1), mat('steel', '#9aa0a2'), backs);
        discs.forEach((arr, k) => { if (arr.length) inst(new THREE.CircleGeometry(1, low ? 8 : 14), basic(dc[k], { side: THREE.DoubleSide }), arr); });
      }
      // legs, catwalk with rail, braces
      for (const sx of [-1, 1]) {
        const x = bcx + sx * 52, x2 = bcx + sx * 22;
        steel.push(beam([x, 0, zf - 8], [x, BY, zf - 8], 4.4)); steel.push(beam([x, 0, zf - 22], [x, BY, zf - 22], 4.4));
        steel.push(beam([x, 0, zf - 8], [x, BY - 6, zf - 22], 1.2)); steel.push(beam([x, 0, zf - 22], [x, BY - 6, zf - 8], 1.2));
        steel.push(beam([x, 30, zf - 8], [x2, BY - 2, zf - 8], 1.4));
      }
      bxm(BW + 8, 1, 7, bcx, BY - 0.6, zf + 3.4, mat('steel', '#3b4247'));
      G.add(tools.rail([[bcx - BW / 2 - 4, zf + 6.6], [bcx + BW / 2 + 4, zf + 6.6]], () => BY, { height: 3.6, spacing: 8, color: '#2a3033', lod: ctx.lod }));

      // ---- secondary boards: blank ad panels at +-17 deg and +-37 deg, LED boards (plain line grid) at +-27 deg, each with posts and a catwalk
      const board = (deg, dep, w, h, mFace, led) => {
        const q = tools.wallAt(deg, bdOf(dep) + 12, 0), L = Math.hypot(q.x, q.z), nx = q.x / L, nz = q.z / L;
        const m = ctx.add(bg(w, h, 4), mBodyDark); m.position.set(q.x, BY + h / 2, q.z); m.lookAt(0, BY + h / 2, 0);
        const fc = ctx.add(new THREE.PlaneGeometry(w - 3, h - 3), led ? mScreen : mat('steel', mFace)); fc.position.set(q.x - nx * 2.2, BY + h / 2, q.z - nz * 2.2); fc.lookAt(0, BY + h / 2, 0);
        const tg = [-nz, nx];
        for (const s of [-0.4, 0.4]) {
          const px = q.x + tg[0] * s * w, pz = q.z + tg[1] * s * w;
          steel.push(beam([px, OFY, pz], [px, BY + h * 0.7, pz], 2.2)); steel.push(beam([px - tg[0] * 5, OFY, pz - tg[1] * 5], [px, BY + h, pz], 0.9));
        }
        steel.push(beam([q.x - tg[0] * w * 0.5, BY - 1, q.z - tg[1] * w * 0.5], [q.x + tg[0] * w * 0.5, BY - 1, q.z + tg[1] * w * 0.5], 1.8));
      };
      for (const sg of [-1, 1]) {
        board(sg * 17, 74, 66, 27, sg < 0 ? '#26343f' : '#3a3f4a', false);
        board(sg * 27, 74, 76, 21, '#26343f', true);
        if (!low) board(sg * 37, sg < 0 ? 100 : 85, 70, 27, sg < 0 ? '#3a3f4a' : '#26343f', false);
      }
      // flagpoles on the back truss either side of the main board (photo 5), blank pennants
      {
        const flagX = [-81, -65, 66, 80], fl = [];
        flagX.forEach((x) => { steel.push(beam([bcx + x, TRUSS_TOP - 2, zf - 26], [bcx + x, TRUSS_TOP + 34, zf - 26], 0.9)); fl.push(mat4(bcx + x + 4.2, TRUSS_TOP + 30, zf - 26, 8.4, 5, 0.3)); });
        inst(bg(1, 1, 1), mat('steel', '#d9d2bd'), fl);
      }
      // round Fundamentals Deck behind the left-field corner and the two bullpens
      const fd = ctx.add(cyl(29, 31, 10, low ? 14 : 24), mat('concrete', '#c9c3b0')); fd.position.set(-278, 5, -384);
      const fdt = ctx.add(cyl(25, 25, 0.5, low ? 14 : 24), mat('concrete', '#86b3a5')); fdt.position.set(-278, 10.3, -384);
      const bp = (x, z, w, d, ry) => { const m = ctx.add(bg(w, 0.6, d), mat('grass', '#5f8556')); m.position.set(x, 0.5, z); m.rotation.y = ry; };
      bp(172, -330, 55, 22, -0.55); bp(-218, -278, 58, 24, 0.62);

      // ---- four lattice light towers on the back line (photo 3), lamp banks facing home
      const ringAtX = (x) => {
        let best = null;
        for (let k = 0; k < RING.length; k++) { const a = RING[k], b = RING[(k + 1) % RING.length]; if (a[1] > -300 || b[1] > -300) continue; if ((a[0] - x) * (b[0] - x) <= 0 && a[0] !== b[0]) { const t = (x - a[0]) / (b[0] - a[0]); best = lerp(a[1], b[1], t); } }
        return best === null ? -480 : best;
      };
      const lampsT = [];
      for (const x of [-270, -180, 180, 270]) {
        const c = { x, z: ringAtX(x) + 10 };
        const nrm = new THREE.Vector3(c.x, 0, c.z).normalize(), tg = new THREE.Vector3(-nrm.z, 0, nrm.x);
        const Ht = 195, w0 = 15, w1 = 7;
        const corner = (sx, sz, y) => { const w = lerp(w0, w1, y / Ht); return [c.x + tg.x * sx * w + nrm.x * sz * w, y, c.z + tg.z * sx * w + nrm.z * sz * w]; };
        const cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        cs.forEach(([sx, sz]) => steel.push(beam(corner(sx, sz, 0), corner(sx, sz, Ht), 1.7)));
        const lv = low ? [0, 100, Ht] : [0, 30, 60, 90, 120, 155, Ht];
        for (let k = 0; k < lv.length - 1; k++) for (let s = 0; s < 4; s++) {
          const [ax, az] = cs[s], [bx2, bz] = cs[(s + 1) % 4];
          steel.push(beam(corner(ax, az, lv[k]), corner(bx2, bz, lv[k + 1]), 0.7));
          if (!low) steel.push(beam(corner(bx2, bz, lv[k]), corner(ax, az, lv[k + 1]), 0.7));
        }
        for (let r = 0; r < (low ? 2 : 4); r++) for (let q = 0; q < (low ? 3 : 6); q++) {
          lampsT.push(mat4(c.x - nrm.x * 11 + tg.x * (q - (low ? 1 : 2.5)) * 6.4, Ht + 2 + r * 6, c.z - nrm.z * 11 + tg.z * (q - (low ? 1 : 2.5)) * 6.4, 5.4, 4.4, 1.2, Math.atan2(-nrm.x, nrm.z)));
        }
        const hh = ctx.add(bg(42, 28, 3), mat('steel', '#2d3337')); hh.position.set(c.x - nrm.x * 8, Ht + 11, c.z - nrm.z * 8); hh.lookAt(0, Ht + 11, 0);
      }
      inst(bg(1, 1, 1), mat('lamp', '#f3e7b8'), lampsT);
    }

    // ---------- LEVEL 5 SURROUNDINGS (wide sheet; see the top comment). Frames: raw (s, t) readings are along / across the Dan Ryan
    // in the 38 deg frame; the expressway, rail yard and street grid are tilted another 1.8 deg, so (s', t') = tilted frame (F).
    const E = tools.env;
    if (E) {
      const U = [0.788, -0.616], NN = [-0.616, -0.788], K = 0.031, kc = Math.hypot(1, K);
      const u2 = [(U[0] + K * NN[0]) / kc, (U[1] + K * NN[1]) / kc], n2 = [(NN[0] - K * U[0]) / kc, (NN[1] - K * U[1]) / kc];
      const F = (s, t) => [s * u2[0] + t * n2[0], s * u2[1] + t * n2[1]];            // tilted frame -> model [x, z]
      const rawP = (s, t) => [s * U[0] + t * NN[0], s * U[1] + t * NN[1]];           // raw reading -> model
      const toT = (s, t) => [(s + K * t) / kc, (t - K * s) / kc];
      const R = (s0, s1, t0, t1) => { const [a, b] = toT((s0 + s1) / 2, (t0 + t1) / 2), hw = (s1 - s0) / 2, hh = (t1 - t0) / 2; return [F(a - hw, b - hh), F(a + hw, b - hh), F(a + hw, b + hh), F(a - hw, b + hh)]; };
      const PR = (pts) => pts.map(([s, t]) => rawP(s, t));
      const LT = (pts) => pts.map(([s, t]) => F(s, t));
      const SM = 2450;                                                                // along-axis extent (sheet to about 1,400; beyond is extrapolated)
      const line = (t) => [F(-SM, t), F(SM, t)];                                      // a line of constant t'
      const col = (s, t0, t1) => [F(s, t0), F(s, t1)];                                // a line of constant s'
      const rnd = (seed) => { let x = seed >>> 0 || 1; return () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296; };
      const circle = (c, r, n = 20) => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((i / n) * 6.2832), c[1] + r * Math.sin((i / n) * 6.2832)]);
      const B = [];                                                                   // buildings, added in one call: [poly, height, opts]
      const bld = (poly, h, o = {}) => B.push([poly, h, o]);
      const rect = (s0, s1, t0, t1, h, o) => bld(R(s0, s1, t0, t1), h, o);
      // a row of houses: raw rectangle split into houses of width w along 'along' ('s' or 't'), 2 ft side gaps
      const rows = (s0, s1, t0, t1, along, w, h, seed, o = {}) => {
        const r = rnd(seed), n = low ? 1 : Math.max(1, Math.round((along === 's' ? s1 - s0 : t1 - t0) / w));
        if (low) { rect(s0, s1, t0, t1, h, { mat: 'brick', color: '#8d5a47', roof: 'flat', ...o }); return; }
        if (!o.mat) { rect(s0, s1, t0, t1, h, { style: 'rowhouse', seed, ...o }); return; }
        for (let i = 0; i < n; i++) {
          const a = i / n, b = (i + 1) / n;
          const q = along === 's' ? [s0 + (s1 - s0) * a + 1, s0 + (s1 - s0) * b - 1, t0, t1] : [s0, s1, t0 + (t1 - t0) * a + 1, t0 + (t1 - t0) * b - 1];
          const brick = ['#8d5a47', '#9a6048', '#7f5646', '#a26b50', '#7a5a4c', '#946a55', '#87604f'][Math.floor(r() * 7)];
          rect(...q, h + (r() - 0.5) * 3, { mat: 'brick', color: brick, roof: 'gable', pitch: 0.28, roofMat: 'asphalt', roofColor: ['#5f5d58', '#6d5b4e', '#55585a', '#7a5f4c'][Math.floor(r() * 4)], ...o });
        }
      };

      E.ground(2500, { color: '#a39f95' });
      E.config({ cars: 0.7, traffic: 0.12, roofCars: 0.2 });          // game-day lots, light traffic

      // ---- Dan Ryan Expressway (I-90/94): two roadways of 6 lanes each, Red Line in the median, grass verges, service road and frontage road
      E.area(LT([[-SM, 806], [SM, 806], [SM, 832], [-SM, 832]]), 'lawn', { color: '#6f7f4d' });
      E.area(LT([[-SM, 975], [SM, 975], [SM, 1030], [-SM, 1030]]), 'lawn', { color: '#78764f' });
      E.area(LT([[-SM, 1165], [SM, 1165], [SM, 1205], [-SM, 1205]]), 'lawn', { color: '#6f7f4d' });
      E.road(line(903), 143, { sidewalk: 0, lanes: 12, oneWay: true, color: '#6c6b66', traffic: 0.3 });
      E.road(line(1097), 135, { sidewalk: 0, lanes: 12, oneWay: true, color: '#6c6b66', traffic: 0.3 });
      const lineR = (t) => [F(low ? -1500 : -SM, t), F(low ? 1500 : SM, t)];           // rail segments are costly: shorter on phones
      E.rail(lineR(1006), { tracks: 2, tiesWithin: 1500 });                              // Red Line at grade in the median
      E.road(line(782), 36, { sidewalk: 6, lanes: 2 });                                  // service road beside the park side
      E.road(line(1235), 36, { sidewalk: 6, lanes: 2 });                                 // frontage road beyond the expressway
      // Red Line station (35th-Bronzeville platform shelter and the station house) in the median
      bld(LT([[-1190, 997], [-520, 997], [-520, 1015], [-1190, 1015]]), 12, { mat: 'steel', color: '#7c8280', roofColor: '#8a908c' });
      rect(-510, -295, 975, 1012, 22, { mat: 'precast', color: '#c9c6bb', roofColor: '#d3d0c5' });
      // 35th Street: ground road, then the overpass over the expressway (ramps 0.07 rise per foot, deck 24 ft)
      E.road(col(-267, -545, 545), 44, { sidewalk: 10, lanes: 4 });
      const bridgeLen = 1345 - 545;
      E.viaduct(col(-267, 545, 1345), 56, (s) => Math.min(24, 0.07 * s, 0.07 * (bridgeLen - s)), { lanes: 4, spacing: 80, color: '#aaa79b' });
      E.road(col(-267, 1345, 2000), 44, { sidewalk: 10, lanes: 4 });

      // ---- rail yard south of the park (main tracks plus yard tracks), and the Metra line far north
      E.area(LT([[-SM, -520], [SM, -520], [SM, -885], [-SM, -885]]), 'gravel', { color: '#8c8576' });
      E.rail(lineR(-547), { tracks: 2, tiesWithin: 1500 });
      if (!low) { for (const t of [-612, -676, -740, -806]) E.rail(line(t), { tracks: 2, tiesWithin: 1000 }); E.rail(line(1330), { tracks: 2, tiesWithin: 700 }); }

      // ---- streets
      E.road(col(-267, -1450, -905), 44, { sidewalk: 10, lanes: 2 });
      E.road(col(1080, -540, 810), 44, { sidewalk: 9, lanes: 2 });                       // east side street (parked cars along the curb)
      E.road(col(1080, -1450, -700), 44, { sidewalk: 9, lanes: 2 });
      E.road([F(-1400, -222), F(-300, -222)], 40, { sidewalk: 8, lanes: 2 });
      E.road(col(-925, -222, 380), 36, { sidewalk: 8, lanes: 2 });
      E.road([F(-1400, 380), F(-925, 380)], 28, { sidewalk: 6, lanes: 2 });
      E.road(line(-1250), 40, { sidewalk: 8, lanes: 2 });
      E.road([F(560, 62), F(1080, 62)], 24, { sidewalk: 5, lanes: 2 });
      E.road([F(1080, 104), F(1500, 104)], 24, { sidewalk: 5, lanes: 2 });
      E.road(col(-30, -1250, -905), 24, { sidewalk: 5, lanes: 2 });

      // ---- parking lots, the old Comiskey Park site, parks
      E.area(R(-1400, -380, 455, 715), 'parking', { color: '#8a8780' });                // lot west of 35th St (rows of cars)
      E.area(R(-1400, -380, 715, 762), 'lawn', { color: '#6f7f4d' });
      E.area(PR([[-905, 440], [-495, 440], [-495, -150], [-520, -235], [-905, -235]]), 'gravel', { color: '#b8b09d' });   // old Comiskey Park site (pale lot)
      {                                                                                 // outline of the old home plate in the lot: lawn disc with a paved pentagon
        const c = toT(-494, -30), ctr = F(c[0], c[1]);
        E.area(circle(ctr, 30, 22), 'lawn', { color: '#7b8d53', y: -2.2 });
        const pl = [[-11, -11], [-11, 11], [5, 11], [16, 0], [5, -11]].map(([p, q]) => F(c[0] + p, c[1] + q));
        E.area(pl, 'pavers', { color: '#cfc6b0', y: -2.1 });
      }
      E.area(LT([[-1400, -290], [-300, -290], [-300, -520], [-1400, -520]]), 'parking', { color: '#9d998e' });          // lot south of the old site
      E.area(R(560, 1000, 470, 765), 'parking', { color: '#706e69', stripes: false });
      E.area(PR([[-30, -290], [180, -280], [260, -255], [330, -215], [400, -140], [470, -60], [545, 30], [580, 120], [1035, 120], [1035, -480], [-30, -480]]), 'parking', { color: '#706f6a' });   // east and south lot around the park
      E.area(R(1100, 1500, -430, 125), 'parking', { color: '#74726d' });
      E.area(LT([[-1400, -895], [-290, -895], [-290, -1195], [-1400, -1195]]), 'parking', { color: '#5f5e5a', stripes: false });
      E.area(R(450, 640, -1180, -905), 'gravel', { color: '#9a917f' });
      E.area(R(117, 300, -1190, -1100), 'parking', { color: '#8a8780' });
      E.area(R(-1400, -940, -300, 350), 'lawn', { color: '#6f8452' });                  // ball fields
      for (const [s, t] of [[-1336, 223], [-1135, 70]]) { const c = toT(s, t); E.area(circle(F(c[0], c[1]), 55, 24), 'gravel', { color: '#b9885f', y: -2.2 }); }
      E.area(R(-1160, -1000, -215, -135), 'plaza', { color: '#40618a', y: -2.2 });     // tennis courts
      E.area(R(440, 560, 180, 440), 'lawn', { color: '#6f7f4d' });
      E.area(R(1100, 1500, 160, 800), 'lawn', { color: '#74854f' });                    // courtyards of the housing blocks
      E.area(R(-300, 0, 1500, 1730), 'lawn', { color: '#74785a' });
      E.area(R(450, 800, 1550, 1950), 'lawn', { color: '#74785a' });
      {                                                                                 // pavers apron around the park facade
        const rp = resample(RING, 30), rn = tools.normalsFor(rp, [0, -170]);
        E.area(rp.slice(0, -1).map((p, i) => [p[0] + rn[i][0] * 26, p[1] + rn[i][1] * 26]), 'plaza', { color: '#c4b8a2', y: -2.2 });
      }

      // ---- buildings
      // beside the park
      rect(467, 542, 520, 750, 104, { style: 'apartment', color: '#a39787' });                      // tall brown block (shadow about 125 ft)
      rect(550, 603, 693, 765, 38, { style: 'apartment', color: '#85594a' });
      rect(850, 992, 665, 780, 46, { mat: 'stucco', color: '#e2e0d8', roof: 'gable', pitch: 0.38, roofMat: 'membrane', roofColor: '#eceae3' });   // white barrel-roof hall
      bld(PR([[675, 462], [1008, 462], [1008, 390], [775, 390], [775, 185], [675, 185]]), 36, { style: 'retail', color: '#b6afa1' });
      rect(900, 1008, 395, 460, 40, { style: 'retail', color: '#c9c6ba' });
      // south of the rail yard: warehouses and shops
      rect(-66, 117, -1010, -892, 30, { style: 'warehouse', color: '#b5b0a2' });
      rect(-66, 117, -1200, -1010, 28, { style: 'industrial', color: '#a5a498' });
      rect(117, 300, -1100, -900, 30, { style: 'warehouse', color: '#6c5649' });
      rect(305, 437, -1190, -880, 34, { style: 'warehouse', color: '#bdb8aa' });
      rect(67, 417, -1375, -1242, 24, { style: 'industrial', color: '#a6a699' });
      rect(-180, -35, -1315, -1240, 22, { style: 'industrial', color: '#a9a89c' });
      // Bridgeport row houses (3 storeys, brick, side gables) in tilted blocks
      rows(660, 1060, -920, -860, 's', 25, 33, 11);
      rows(660, 1050, -1000, -955, 's', 25, 33, 12);
      rows(660, 1020, -1085, -1030, 's', 25, 33, 13);
      rows(660, 1020, -1150, -1092, 's', 25, 33, 14);
      rect(1031, 1081, -1156, -1019, 28, { mat: 'brick', color: '#5a5a50', roof: 'gable', pitch: 0.2, roofMat: 'asphalt', roofColor: '#4f504e' });
      rows(1144, 1219, -1190, -690, 't', 25, 34, 15);
      rows(1228, 1256, -1190, -690, 't', 25, 14, 16, { pitch: 0.35 });
      rows(1275, 1325, -1130, -690, 't', 25, 33, 17);
      rows(1331, 1394, -1100, -690, 't', 25, 34, 18);
      rows(1431, 1500, -1000, -690, 't', 25, 34, 19);
      rows(700, 1070, -1300, -1245, 's', 25, 32, 20);
      rows(1125, 1500, -1300, -1245, 's', 25, 32, 21);
      rows(700, 1070, -1390, -1315, 's', 25, 32, 22);
      rows(1125, 1500, -1395, -1315, 's', 25, 32, 23);
      rows(-1400, -700, -1395, -1305, 's', 25, 32, 24);
      rows(-700, -420, -1395, -1305, 's', 25, 34, 25, { color: '#b9b2a2', mat: 'stucco' });
      rows(480, 830, -1400, -1260, 's', 25, 32, 26);
      // housing blocks east of the park (3-storey brick bars, hip roofs)
      const apt = (s0, s1, t0, t1) => rect(s0, s1, t0, t1, 34, { style: 'apartment', color: '#8b6150', roof: 'hip', pitch: 0.25, roofMat: 'asphalt', roofColor: '#5d5c58' });
      [[1090, 1116, 570, 750], [1160, 1184, 610, 760], [1300, 1324, 580, 690], [1364, 1392, 520, 680], [1436, 1460, 530, 680], [1326, 1360, 220, 430], [1420, 1450, 400, 470],
        [1350, 1464, 714, 760], [1150, 1320, 516, 556], [1104, 1304, 430, 464], [1104, 1270, 254, 294], [1110, 1316, 170, 210], [1440, 1500, 460, 496], [1440, 1500, 370, 410], [1440, 1500, 280, 320], [1440, 1500, 194, 270]].forEach((q) => apt(...q));
      // north of the Dan Ryan (beyond 1,400 ft, from the sheet's edge)
      rect(-500, -340, 1520, 1730, 72, { style: 'office', color: '#d6d0c2' });
      rect(-950, -520, 1560, 1720, 56, { style: 'office', color: '#c3bcab' });
      rect(-950, -520, 1480, 1560, 46, { style: 'civic', color: '#b8b3a5' });
      rect(-655, -520, 1760, 1990, 170, { style: 'office', color: '#5a7282' });
      rect(378, 456, 1520, 1750, 60, { style: 'apartment', color: '#dcd8cc' });
      rect(378, 456, 1820, 1980, 60, { style: 'apartment', color: '#dcd8cc' });
      rows(78, 311, 1840, 1930, 's', 23, 34, 31); rows(78, 311, 1560, 1640, 's', 23, 34, 32); rows(90, 240, 1430, 1470, 's', 23, 32, 33);
      // downtown skyline stand-in: Loop towers about 4.5 miles north (the -s direction), here at 1/10 distance and 1/10 height (same angular size)
      [[-260, 18, 52], [-215, 14, 80], [-170, 16, 46], [-125, 14, 143], [-92, 16, 66], [-58, 14, 118], [-20, 16, 62], [22, 18, 96], [60, 14, 44], [100, 20, 72], [150, 14, 40], [205, 18, 56], [250, 14, 34]]
        .forEach(([t, w, h], i) => bld([F(-2340 - (i % 3) * 22, t - w / 2), F(-2340 - (i % 3) * 22 + w, t - w / 2), F(-2340 - (i % 3) * 22 + w, t + w / 2), F(-2340 - (i % 3) * 22, t + w / 2)], h, { mat: 'curtainWall', color: i % 2 ? '#7d8a92' : '#8e979b', roof: 'flat' }));
      E.buildings(B);

      // ---- infill beyond the traced blocks (north of the Dan Ryan, east of the housing blocks), desktop only
      if (!low) {
        E.infill(R(-1300, 1300, 1260, 1760), { type: 'rowhouse', seed: 5, era: 2020 });
        E.infill(R(1500, 2100, -1300, 800), { type: 'rowhouse', seed: 6, era: 2020 });
      }

      // ---- trees and lamps
      const tr = (pts, sp, o = {}) => E.treeRow(pts, sp, { size: 22, sizeRange: [0.7, 1.1], ...o });
      tr(col(-267, -540, 540), 34, { offset: 24, seed: 3 }); tr(col(-267, -540, 540), 34, { offset: -24, seed: 4 });
      tr(col(1080, -540, 800), 36, { offset: 25, seed: 5 }); tr(col(1080, -540, 800), 36, { offset: -25, seed: 6 });
      tr(line(815).map((p) => p).slice(0), 34, { seed: 7 }); tr(line(1185), 40, { seed: 8 });
      tr(line(742), 36, { seed: 9 }); tr(line(762), 38, { seed: 10 });
      tr([F(-1400, -205), F(-300, -205)], 40, { seed: 11 }); tr([F(-1400, -240), F(-300, -240)], 40, { seed: 12 });
      tr(col(-925, -220, 380), 36, { offset: 22, seed: 13 }); tr(col(-1380, 380, 380).length ? [F(-1400, 395), F(-925, 395)] : [], 40, { seed: 14 });
      tr(line(-1232), 34, { seed: 15 }); tr(line(-1268), 34, { seed: 16 });
      tr(line(-525), 44, { seed: 17 });
      tr([F(-1400, 360), F(-950, 360)], 40, { seed: 18 });
      {
        const scatter = (poly, n, seed, size) => { const r = rnd(seed), q = []; let tries = 0; const xs = poly.map((p) => p[0]), zs = poly.map((p) => p[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs); while (q.length < n && tries++ < n * 30) { const x = x0 + (x1 - x0) * r(), z = z0 + (z1 - z0) * r(); if (tools.insidePoly(poly, x, z)) q.push([x, z]); } E.trees(q, { seed, size }); };
        scatter(R(-1400, -940, -300, 350), 55, 21, 34); scatter(R(440, 560, 180, 440), 18, 22, 34); scatter(R(1100, 1500, 160, 800), 70, 23, 28);
        scatter(R(-300, 0, 1500, 1730), 20, 24, 34); scatter(R(450, 800, 1550, 1950), 28, 25, 34);
      }
      const lampPts = []; for (let t = -520; t <= 540; t += 90) { lampPts.push(F(-267 + 28, t)); lampPts.push(F(-267 - 28, t + 45)); }
      for (let t = -500; t <= 780; t += 100) { lampPts.push(F(1080 + 28, t)); lampPts.push(F(1080 - 28, t + 50)); }
      E.lamps(lampPts, { height: 26, seed: 7 });
      // views: the neighbourhood from the south-east over the rail yard (park, Dan Ryan and the skyline stand-in), and the 35th Street overpass
      { const a = F(250, -1150), b = F(-250, 450); views.district = { pos: [a[0], 1150, a[1]], look: [b[0], 0, b[1]], label: 'Neighborhood', orbit: true };
        const c = F(-267, 930), d = F(-100, 100); views.dryan = { pos: [c[0], 52, c[1]], look: [d[0], 30, d[1]], label: 'Dan Ryan Bridge' };
        const e = F(-267, -470), f = F(-170, -60); views.street = { pos: [e[0], 7, e[1]], look: [f[0], 35, f[1]], label: 'Street Level' }; }
      delete views.center; delete views.mound;
    }

    // ---------- the shared steel instance list
    inst(bg(1, 1, 1), mSteel, steel);

    // ---------- remove conflicting generic parts
    ctx.remove(parts.lights);
    ctx.remove(parts.scoreboard);
    ctx.remove(parts.canopy);

    // ---------- views
    {
      const iH = Math.round(0.5 * N1), iS = Math.round(0.26 * N1), iT = Math.round(0.76 * N1);
      const at = (i, d, y) => [bPts[i][0] + bN[i][0] * d, y, bPts[i][1] + bN[i][1] * d];
      views.gate = { pos: [70, 24, 340], look: [20, 55, 240], label: 'Back Gate' };
      views.roof = { pos: at(iH, dOut(iH) + 250, ROOF_Y + 110), look: [0, 20, -140], label: 'Canopy' };
      views.stands = { pos: at(iS, deck.d0(iS) + deck.dU(iS) * 0.45, deck.h0(iS) + dims.sU * deck.dU(iS) * 0.45 + 5), look: at(iT, deck.d0(iT) + 20, ROOF_Y - 4), label: 'Under the Roof' };
    }
  },
};
