// Detail module: Nationals Park, Washington (opened 2008). Units: feet.
// FITTED TO THE SATELLITE SHEET (survey.png, home plate at the origin, 1.1 px/ft; home (711,703) and second base (774,577) in the mosaic).
// MEASURED FROM THE SHEET:
//  - Outfield wall (r at deg): LF pole 337 @ -45, corner 342 @ -41, 359 @ -34, 377 plateau from -28 to -18 (matches the posted left-center 377),
//    384 @ -12, 397 @ -5, 402 @ 0 (the apex is a blunt point), 390 @ 7, right plateau about 372 from 15 to 32 (sheet 381, pulled to the posted
//    370), 360 @ 34, 355 @ 38, 340 @ 43, RF pole 335 @ 45. Backstop 38 ft; foul territory about 40 ft wide (foulScale .85).
//  - Outer facade / roof edge ring (24 stations, right slab top -> behind home z=185 -> left slab end), corrected for the lean of the oblique
//    image by (-22, +11) ft. Ring is symmetric about x=0 after the correction (x -320 / +316 at z 0). Roof band width 48 ft behind home, 32 ft
//    on the sides; the two long straight slabs at the ends (right slab from (321,-345) to (191,-591); left slab from (-334,-45) to (-480,-321))
//    are about 36 ft wide at roof level.
//  - Seating depth from the front edge to the facade: about 147 ft behind home and 195-205 ft on the diagonals, so the bowl is deep on the
//    sides. Generic decks fill the first 134 ft; a flat open-air concourse terrace (built here) fills the rest up to the facade.
//  - Batter's eye: a planted wedge, vertices (-18,-486) (50,-446) (0,-406) (-19,-405). Raked red seat wedge left of it (-14 to -2.5 deg, 62 ft deep).
//    Round white-roofed drum behind left-center at (-98,-491), radius 33. Right-center scoreboard centre about (150,-476).
//    Gray gate block outside the first-base facade (axis (280,107), 170 x 28 ft). Low white entrance roofs behind home and on both diagonals.
//    Red terrace at the left-field corner beside the slab.
// FROM TEXT SOURCES: posted distances 337/377/402/370/335, wall heights 10.75 ft (left to center) and 16.75 ft (right), 41/11/22 seat rows,
//  precast granite-look panels with large glass panes, canopy over the upper concourse, steel framing.
// LEVEL 4 (photographs /home/claude/refs/WSH/photo1-8, PHOTOS.md):
//  A FACADE (photo 1, 2, 3, 5, 7): 3 glass storeys between a stone base and a slate-gray metal panel band, an open top storey of white
//   columns under a flat roof band, plain ballpark-name text on the band, a white roof arch over the home entrance, entrance bays with small
//   canopies, red gate canopies (photo 2, 3), roof lamp banks in a row of separate banks (photo 5, 6, about one per 45 ft) instead of a strip.
//  B HEIGHTS (method): stone base 18 ft = door about 8 ft x 2.2 (photo 1, same plane); glass 18-60 = 3 bands x 14 ft storey (photo 1 transoms,
//   storey 13-16 ft); panel band 60-78 (photo 1, lettering about 7.5 ft); open top storey 78 to roof 96 behind home / 88 at the sides (photo 1, 5);
//   outfield wall 10.75 / 16.75 ft (config); main video board face 104 x 46 ft: whole board structure 170 ft long on the sheet = 800 px in
//   photo 7, so 4.7 px/ft, face 490 x 215 px; board face bottom about 72 ft above the field from the photo 4 and 7 perspective (camera height 10 ft,
//   wall 16.75 ft at 374 ft as the scale, +-15 ft); lamp frame 36 ft above the face top (photo 7); batter's eye top about 40 ft (photo 4, wall 10.75 ft).
//   Shadow method: tried on the sheet (drum, trees, slabs); the sheet is oblique (walls lean 20-30 ft) and shadows fall on trees, street
//   and stands, so no shadow height was used.
//  C SEATING (sheet, unrolled along the foul boundary): visible seats end 80-85 ft from the front edge on both sides, 125 ft behind home;
//   a light flat terrace (concourse roof) fills the rest up to the roof band. Lower and upper decks are split by the depth tables in config.
//  D BOARDS (photo 4, 7): main face 104 x 46, left pair of panels 25 ft wide, right pair 38 ft wide, name strip above the face, lattice frame
//   with a lamp bank above the left panels, lattice mast and flagpole on the right, catwalk with rail under the face, 4 lattice legs.
//   Orientation from the sheet: the structure runs from (90,-506) to (240,-426), 28 deg from the x axis.
// STILL ESTIMATED: deck heights (lower top about 31 ft, upper front 46-52, upper back 60-83: row rises 1.0 and 2 ft assumed, not counted), the
//  split of the seat depth between lower and upper deck, where the right wall steps up (+17 deg), roof truss spacing, the roof arch size, bay
//  positions of entrances, scoreboard face bottom (72 ft, +-15), lamp-bank count at the sides, drum 34 ft, pavilions 28-40, the gate canopy
//  positions and sizes (red patches on the sheet), left-field red canopy name, outfield rear concourse (not built), seat colours.
// LEVEL 5 (wide sheet /home/claude/refs/WSH/wide.png, north up, 1.6404 ft/px; home plate (1150,956), second base (1197.5,884.5) in that image):
//  A SURROUNDINGS (all in ctx.parts.surroundings through ctx.tools.env; positions traced on the sheet and converted by O()):
//   streets: South Capitol Street (92 ft, 6 lanes, west of the park), Half Street (60 ft, east), the oval with its star plaza and lawn, the
//   south-west boulevard and Potomac Ave diagonal (72-84 ft), M and N Streets, about 12 side streets; plazas (north, east and south of the park),
//   5 parking lots, gravel lots, lawns; the Anacostia River (shore traced, far edge pushed to 2,400 ft), the Navy Yard shore walk and the pier at
//   the end of Half Street; the Navy Yard rail spur (2 tracks); the Frederick Douglass Memorial Bridge (two white steel arches, 100 ft deck,
//   rising ramp from the oval); about 110 buildings (glass and precast blocks, brick row houses grouped in strips, garages, the two long gray-roofed
//   blocks north of the park, the round Navy Yard tower, Audi Field with its stands at the lower edge of the sheet); about 600 street and yard
//   trees; street lamps on South Capitol and Half Street. The Capitol dome (6,200 ft north, outside the sheet) is a forced-perspective model at
//   38 % scale placed 2,350 ft out on the true bearing. Views: district (Neighborhood, moved to the south over the oval and the river) and river
//   (street level from the Half Street pier).
//   Height method: shadow length on the sheet is about 0.37 of the height (sun about 70 degrees up; calibrated on a 110 ft Navy Yard block whose
//   shadow is 30 px = 49 ft... roughly 0.4), the stadium's own 96 ft roof band could not be used (oblique image); floors were counted for rows
//   (3 storeys, 33 ft), mid-rises (8-10 floors, 90-110 ft) and towers (12 floors, 130 ft). Heights are +-20 %.
//  C MATERIALS: facade stone base = stone; precast panels = precast; glass wall and press glass = dark glass; panel band, canopies, frames, light
//   banks, scoreboard frame = steel; roof band = metalRoof; low roofs, entrance roofs and drum roof = membrane; terrace and concrete base =
//   concrete; batter's eye = grass. Seat, wall and eye tints were lifted so that nothing is black under the sun. sweepSolid groups are merged
//   per material and primitives lose their face groups, so draw calls are one per material.
//  STILL ESTIMATED (level 5): all building heights, the Audi Field far end and stands (the pitch is cut off by the sheet), row-house footprints
//   (grouped strips), tree positions inside blocks, the far river bank, the bridge arch rise, the Capitol's size and place.
// LEVEL 6: lamp faces (roof banks, scoreboard lamp frame) use the 'lamp' kind and glow at night; plain-material neighborhood buildings now use styles
//  (rowhouse strips, apartment/office for tall blocks, garage, warehouse, retail, industrial); era 2026 cars in the lots (south lot fuller) and light
//  traffic on South Capitol; Audi Field rebuilt as a rounded bowl with raked stands, outer wall and roof ring (view 'Audi Field'); 'Neighborhood'
//  view steepened so that the map ground edge stays out of frame; view 'center' removed to stay at 12 views. Field direction re-checked on the
//  survey sheet: bearing 33.6 lines up (centre line vertical). STILL ESTIMATED: Audi Field size and position (beyond the sheet), building styles.
const D2R = Math.PI / 180;
const UT = [0.05, 0.95];                 // upper-deck extent along the foul line (t)
const BASE_H = 18, GLASS_H = 60, BAND_H = 78;   // stone base, glass wall top, metal band top (photo 1)
const ROOF_HOME = 96, ROOF_SIDE = 88;           // roof band height behind home / at the sides
const LEAN = [-22, 11];                  // lean correction applied to measured roof-edge points
// Roof edge ring, measured (right slab top -> behind home -> left slab end), before the lean correction. [x, z]
const RING_M = [[213, -602], [343, -356], [372, -310], [390, -250], [396, -190], [393, -127], [379, -82], [349, -36], [338, -6], [319, 28],
  [288, 59], [251, 108], [194, 146], [140, 164], [88, 172], [0, 174], [-88, 172], [-115, 170], [-165, 142], [-225, 82], [-271, 21],
  [-293, -17], [-312, -57], [-458, -332]];

export default {
  config() {
    return {
      wall: [
        { deg: -45, r: 337, h: 10.75 }, { deg: -41, r: 342, h: 10.75 }, { deg: -34, r: 359, h: 10.75 }, { deg: -28, r: 377, h: 10.75 },
        { deg: -18, r: 377, h: 10.75 }, { deg: -12, r: 384, h: 10.75 }, { deg: -5, r: 397, h: 10.75 }, { deg: 0, r: 402, h: 10.75 },
        { deg: 7, r: 392, h: 10.75 }, { deg: 15, r: 376, h: 10.75 }, { deg: 17, r: 374, h: 10.75 }, { deg: 17.05, r: 374, h: 16.75 },
        { deg: 32, r: 370, h: 16.75 }, { deg: 35, r: 361, h: 16.75 }, { deg: 38, r: 354, h: 16.75 }, { deg: 43, r: 340, h: 16.75 },
        { deg: 45, r: 335, h: 16.75 },
      ],
      foulScale: 0.85,
      backstop: 38,
      // t: 0 = right-field pole, .5 = behind home, 1 = left-field pole. Visible seats end 125 ft out behind home and about 82 ft on the sides.
      lower: { depth: [[0, 46], [0.08, 56], [0.22, 60], [0.36, 68], [0.45, 80], [0.5, 84], [0.55, 80], [0.64, 68], [0.78, 60], [0.92, 56], [1, 46]],
        slope: 0.36, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: [[0, 8], [0.1, 16], [0.3, 18], [0.5, 24], [0.7, 18], [0.9, 16], [1, 8]], rise: [[0, 14], [0.2, 18], [0.5, 26], [0.8, 18], [1, 14]],
        depth: [[0, 30], [0.1, 40], [0.3, 44], [0.4, 54], [0.5, 66], [0.6, 54], [0.7, 44], [0.9, 40], [1, 30]], slope: 0.55, extent: UT },
      outfield: { depth: 76, slope: 0.45, spans: [[-45, -14, 80, 0.45], [7, 45, 96, 0.42]], eye: null },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#3d527f', facade: '#b4aea0', wall: '#35493f', cream: '#d9d3c1' },
    };
  },

  build(ctx) {
    const { THREE, G, parts, views, dims, paths, tools, spec } = ctx;
    const { clamp, wallR, wallH } = tools;
    // sweepSolid with its triangle groups merged per material index (one draw call per material instead of one per edge)
    const compact = (geo) => {
      if (!geo.groups || geo.groups.length < 2) return geo;
      const n = geo.index ? geo.index.count : geo.attributes.position.count, by = new Map();
      for (const g of geo.groups) { const e = Math.min(g.start + g.count, n); if (!by.has(g.materialIndex)) by.set(g.materialIndex, []); const L = by.get(g.materialIndex); for (let i = g.start; i < e; i++) L.push(geo.index ? geo.index.getX(i) : i); }
      const out = []; geo.clearGroups();
      [...by.keys()].sort((a, b) => a - b).forEach((mi) => { const a = by.get(mi); geo.addGroup(out.length, a.length, mi); for (let i = 0; i < a.length; i++) out.push(a[i]); });
      geo.setIndex(out); return geo;
    };
    const sweepSolid = (...a) => compact(tools.sweepSolid(...a));
    const { bPts, bN } = paths;
    const { dL, lowTop, d0, h0, dEnd, hTop, ofSlope } = dims;
    const low = ctx.lod === 'low';
    const N1 = bPts.length - 1;
    const lam = ctx.lam;
    const add1 = (g, m, par) => { g.clearGroups(); return ctx.add(g, m, par); };   // one draw call per single-material primitive
    const basic = (c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide });
    const lerp = (a, b, w) => a + (b - a) * w;
    const smooth = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

    // palette
    // LEVEL 5 materials: library kinds tinted with the module's muted colours (precast panels, painted steel, dark glass, metal roof)
    const M5 = ctx.mat;
    const mGran = M5('precast', '#b9b3a4'), mGranL = M5('precast', '#cbc5b6'), mSteel = M5('steel', '#4a5157'), mGlass = M5('glass', '#3f5a65'), mGlassD = M5('glass', '#2c424b');
    const mRoof = M5('metalRoof', '#d3d5d1', { scale: 1.5 }), mUnder = M5('steel', '#9aa0a4'), mFasc = M5('steel', '#8d9498'), mTerr = M5('concrete', '#b7ad98'), mWhite = M5('precast', '#dcdcd6');

    // ---- instancing helpers
    const tmp = new THREE.Object3D();
    const mat4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const inst = (geo, mat, mats) => { if (!mats.length) return null; const m = new THREE.InstancedMesh(geo, mat, mats.length); mats.forEach((mx, i) => m.setMatrixAt(i, mx)); m.instanceMatrix.needsUpdate = true; G.add(m); return m; };
    const Y = new THREE.Vector3(0, 1, 0);
    const beam = (a, b, th) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), dir = B.clone().sub(A), len = dir.length();
      tmp.position.copy(A).add(B).multiplyScalar(0.5); tmp.quaternion.setFromUnitVectors(Y, dir.normalize()); tmp.scale.set(th, len, th); tmp.updateMatrix();
      const m = tmp.matrix.clone(); tmp.quaternion.identity(); return m;
    };
    const steel = [], lampHouse = [], lampFace = [], granB = [], granLB = [], glassB = [], glassDB = [], whiteB = [], canopyRoofB = [], canopyFascB = [];

    // =====================================================================================================
    // RING: the measured facade / roof edge line, smoothed, with outward normals and arc samples
    // =====================================================================================================
    const ringPts = RING_M.map(([x, z]) => new THREE.Vector3(x + LEAN[0], 0, z + LEAN[1]));
    const ringCurve = new THREE.CatmullRomCurve3(ringPts, false, 'centripetal');
    const NR = 220;
    const RP = ringCurve.getSpacedPoints(NR).map((p) => [p.x, p.z]);
    const RN = tools.normalsFor(RP, [0, -170]);
    const ringPt = (i, d) => [RP[i][0] + RN[i][0] * d, RP[i][1] + RN[i][1] * d];
    const roofW = (i) => 32 + 16 * smooth(RP[i][1], 20, 150);           // roof band width: 48 ft behind home, 32 ft on the sides
    // arc samples every `step` feet: { x, z, nx, nz, ry, i }
    const sampleRing = (step, i0 = 0, i1 = NR) => {
      const out = []; let carry = 0;
      for (let i = i0; i < i1; i++) {
        const a = RP[i], b = RP[i + 1], seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
        let s = carry;
        while (s < seg) {
          const f = s / seg, nx = RN[i][0] * (1 - f) + RN[i + 1][0] * f, nz = RN[i][1] * (1 - f) + RN[i + 1][1] * f, l = Math.hypot(nx, nz);
          out.push({ x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, nx: nx / l, nz: nz / l, ry: Math.atan2(nx, nz), i });
          s += step;
        }
        carry = s - seg;
      }
      return out;
    };
    const loc = (fr, lx, lz) => [fr.x + lx * fr.nz + lz * fr.nx, fr.z - lx * fr.nx + lz * fr.nz];     // lx along the wall, lz outward
    const put = (list, fr, lx, y, lz, sx, sy, sz) => { const [x, z] = loc(fr, lx, lz); list.push(mat4(x, y, z, sx, sy, sz, fr.ry)); };
    // distance along (nx,nz) from p to the ring polyline
    const hitRing = (p, nx, nz) => {
      let best = 1e9;
      for (let i = 0; i < RP.length - 1; i++) {
        const a = RP[i], ex = RP[i + 1][0] - a[0], ez = RP[i + 1][1] - a[1], den = nx * ez - nz * ex;
        if (Math.abs(den) < 1e-9) continue;
        const t = ((a[0] - p[0]) * ez - (a[1] - p[1]) * ex) / den, u = ((a[0] - p[0]) * nz - (a[1] - p[1]) * nx) / den;
        if (t > 0 && u >= 0 && u <= 1 && t < best) best = t;
      }
      return best;
    };

    // =====================================================================================================
    // 1. FACADE (photo 1): stone base with entrance bays, 3 glass storeys, slate metal band with the name, open top storey of columns
    // =====================================================================================================
    const roofH = (i) => lerp(ROOF_SIDE, ROOF_HOME, smooth(RP[i][1], 10, 160));
    const mBase = M5('stone', '#c2baa5'), mBand = M5('steel', '#7d858a'), mDark = M5('steel', '#2c3236'), mCol = M5('precast', '#d8d9d4'), mBack = M5('concrete', '#858c91');
    const sweepR = (prof, edge, mats, cap = 0) => ctx.add(sweepSolid(RP, RN, prof, edge, cap), mats);
    sweepR(() => [[-3, BASE_H], [-3, GLASS_H], [0, GLASS_H], [0, BASE_H]], [-1, 1, 0, -1], [mGlass, mSteel], 1);              // glass wall, 3 storeys
    sweepR(() => [[-3.5, 0], [-3.5, BASE_H], [2.4, BASE_H], [2.4, 0]], [-1, 0, 0, -1], [mBase], 0);                           // stone base
    sweepR(() => [[-3, GLASS_H], [-3, BAND_H], [1.4, BAND_H], [1.4, GLASS_H]], [0, 0, 0, 0], [mBand], 0);                      // slate panel band
    sweepR(() => [[-3, BAND_H], [-3, BAND_H + 2], [3.4, BAND_H + 2], [3.4, BAND_H]], [0, 0, 0, 0], [mGran], 0);                // cornice
    for (const y of [32, 46]) sweepR(() => [[-3.2, y], [-3.2, y + 0.8], [0.4, y + 0.8], [0.4, y]], [0, 0, 0, 0], [mSteel], 0);   // storey transoms (14 ft)
    sweepR((i) => [[-12, BAND_H + 2], [-12, roofH(i) - 1], [-11, roofH(i) - 1], [-11, BAND_H + 2]], [0, 0, 0, 0], [mBack], 0); // dark back wall of the open storey
    const openB = [], canB = [], colB = [];
    sampleRing(24).forEach((s) => put(granB, s, 0, BASE_H / 2, 0.8, 3.4, BASE_H, 3.2));                                         // stone piers every 24 ft
    sampleRing(low ? 72 : 36).forEach((s) => { put(openB, s, 12, 5.5, 2.6, 14, 11, 0.6); put(canB, s, 12, 12.4, 5, 18, 0.8, 6); });   // entrance bays + canopies
    sampleRing(low ? 20 : 12).forEach((s) => put(glassDB, s, 0, 39, 0.3, 0.7, 40, 0.8));                                         // glass mullions
    sampleRing(low ? 32 : 24).forEach((s) => { const h = roofH(s.i); put(colB, s, 0, (BAND_H + 2 + h) / 2, 0.6, 1.8, h - BAND_H - 3, 1.8); });   // open storey columns
    {   // plain ballpark-name text on the metal band behind home
        const fr = (i) => ({ x: RP[i][0], z: RP[i][1], nx: RN[i][0], nz: RN[i][1], ry: Math.atan2(RN[i][0], RN[i][1]) });
        const tex = tools.textTexture((g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#a2463c'; g.font = 'bold 150px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('N A T I O N A L S   P A R K', w / 2, h / 2 + 6); }, 2048, 220);
        const mTxt = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, alphaTest: 0.2 });
        const f0 = fr(Math.round(NR * 0.5)), [tx, tz] = loc(f0, 0, 1.6);
        const m = ctx.add(new THREE.PlaneGeometry(150, 12), mTxt); m.position.set(tx, 69, tz); m.rotation.y = f0.ry;
    }
    // white roof arch over the home entrance (photo 1)
    {
      const pts = [];
      for (let k = 0; k <= 12; k++) { const i = Math.round(NR * (0.38 + 0.24 * k / 12)), [x, z] = ringPt(i, -roofW(i)); pts.push(new THREE.Vector3(x, roofH(i) + 4 + 14 * Math.sin(Math.PI * k / 12), z)); }
      ctx.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), low ? 16 : 36, 1.1, 5), mCol);
    }

    // =====================================================================================================
    // 2. ROOF BAND over the outer concourse, with under-structure and separate lamp banks on the front edge
    // =====================================================================================================
    ctx.add(sweepSolid(RP, RN, (i) => { const W = roofW(i), H = roofH(i); return [[-W, H + 1], [-W, H + 4.5], [2.5, H + 3], [2.5, H]]; }, [0, 1, 0, 2], 0), [mFasc, mRoof, mUnder]);
    const nearB = (x, z) => { let b = 0, bd = 1e12; for (let k = 0; k < bPts.length; k++) { const d = (bPts[k][0] - x) ** 2 + (bPts[k][1] - z) ** 2; if (d < bd) { bd = d; b = k; } } return b; };
    sampleRing(low ? 52 : 26).forEach((s) => {
      const W = roofW(s.i), H = roofH(s.i), P3 = (d, y) => [s.x + s.nx * d, y, s.z + s.nz * d];
      const hb = dims.deckAt.hTop(nearB(s.x + s.nx * -W, s.z + s.nz * -W));
      steel.push(beam(P3(-W + 2, hb), P3(-W + 2, H), 1.6));                                  // column from the terrace to the roof front edge
      steel.push(beam(P3(-W + 1, H - 0.5), P3(-W / 2, H - 7), 1.0)); steel.push(beam(P3(-W / 2, H - 7), P3(0, H - 0.5), 1.0));   // truss
      if (!low) steel.push(beam(P3(-W + 2, hb + 14), P3(-W / 2, H - 7), 0.8));
    });
    // lamp banks (photo 5, 6): one bank about every 45 ft along the roof front edge, 32 ft wide, on two short posts
    sampleRing(low ? 90 : 45).filter((s) => s.z > -60).forEach((s) => {
      const W = roofW(s.i), H = roofH(s.i), [x, z] = [s.x - s.nx * (W + 0.6), s.z - s.nz * (W + 0.6)], y = H + 10;
      lampHouse.push(mat4(x, y, z, 32, 7, 1.8, s.ry));
      lampFace.push(mat4(x - s.nx * 1.0, y, z - s.nz * 1.0, 30.4, 5.6, 0.3, s.ry));
      for (const k of [-10, 10]) steel.push(beam([x + s.nz * k, H + 3, z - s.nx * k], [x + s.nz * k, y - 3, z - s.nx * k], 1.1));
    });

    // =====================================================================================================
    // 3. CONCOURSE TERRACE behind the generic decks (open air), flat at the deck top height
    // =====================================================================================================
    {
      const da = dims.deckAt, N = bPts.length - 1;
      const [uPts, uN, ua] = tools.cut(UT[0], UT[1]);
      const hit = uPts.map((p, i) => Math.max(da.dEnd(ua + i) + 0.5, hitRing(p, uN[i][0], uN[i][1]) - 3));
      ctx.add(sweepSolid(uPts, uN, (i) => [[da.dEnd(ua + i) - 0.5, 0], [da.dEnd(ua + i) - 0.5, da.hTop(ua + i)], [hit[i], da.hTop(ua + i)], [hit[i], 0]], [-1, 0, 1, -1], 0), [mTerr, mGran]);
      for (const [t0, t1] of [[0.0, UT[0]], [UT[1], 1.0]]) {
        const [p, n, a] = tools.cut(t0, t1);
        const hh = p.map((q, i) => Math.max(da.dL(a + i) + 0.5, hitRing(q, n[i][0], n[i][1]) - 3));
        ctx.add(sweepSolid(p, n, (i) => [[da.dL(a + i) - 0.5, 0], [da.dL(a + i) - 0.5, da.lowTop(a + i)], [hh[i], da.lowTop(a + i)], [hh[i], 0]], [-1, 0, 1, -1], 0), [mTerr, mGran]);
      }
      // press / suite glass band at the back of the upper deck behind home (photo 5)
      const [gp, gn, ga] = tools.cut(0.36, 0.64);
      ctx.add(sweepSolid(gp, gn, (i) => { const d = da.dEnd(ga + i), h = da.hTop(ga + i); return [[d, h], [d, h + 11], [d + 12, h + 11], [d + 12, h]]; }, [0, 1, 0, 2], 0), [mGlass, mSteel, mBack]);
      // ribbon boards: blank dark strips on the fronts of the upper deck (photo 5)
      const [rp, rn, ra] = tools.cut(0.07, 0.93), pos = [];
      for (let i = 0; i < rp.length; i++) { const d = da.d0(ra + i) - 0.4, h = da.h0(ra + i), x = rp[i][0] + rn[i][0] * d, z = rp[i][1] + rn[i][1] * d; pos.push(x, h - 5.5, z, x, h - 1.5, z); }
      const idx = []; for (let i = 0; i < rp.length - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); rg.setIndex(idx);
      ctx.add(rg, basic('#2b2f37'));
    }

    // =====================================================================================================
    // 4. ENTRANCE ROOFS, gate block, red terrace (all measured from the sheet; heights estimated)
    // =====================================================================================================
    {
      // low podium roof behind home (a ring offset 30 ft outward from the facade for the home arc)
      const hp = [], hn = [];
      for (let i = 0; i <= NR; i++) if (RP[i][1] > 60) { hp.push(ringPt(i, 5)); hn.push(RN[i]); }
      ctx.add(sweepSolid(hp, hn, () => [[0, 0], [0, 30], [24, 33], [24, 0]], [0, 1, 0, -1], 0), [mWhite, M5('membrane', '#e3e3dd')]);
      // blocks [x, z, width, depth, height, rotation (rad)]
      const blocks = [[95, 258, 85, 30, 30, -0.33], [172, 238, 82, 36, 28, -0.45], [265, 192, 60, 28, 30, -0.61], [-160, 245, 60, 90, 40, 0.0], [-75, 252, 100, 62, 34, 0.0]];
      blocks.forEach(([x, z, w, d, h, r]) => whiteB.push(mat4(x, h / 2, z, w, h, d, r)));
      blocks.forEach(([x, z, w, d, h, r]) => glassB.push(mat4(x, h * 0.47, z, w + 0.7, h * 0.5, d + 0.7, r)));   // level 6: a band of glass around each block (they were blank boxes at the gate)
      // gray gate block outside the first-base facade, axis from (365,38) to (240,155) before the lean correction
      const gx = 302 + LEAN[0], gz = 96 + LEAN[1], gy = Math.atan2(-125, 117);
      granLB.push(mat4(gx, 28, gz, 28, 56, 170, gy));
      glassDB.push(mat4(gx, 40, gz, 29, 4, 171, gy));
      // red gate canopies (photo 2, 3): navy-red roof on posts with a fascia band; the left-field one carries the park name
      const canopy = (cx, cz, w, d, h, ry, name) => {
        const c = Math.cos(ry), sn = Math.sin(ry), Wc = (lx, lz) => [cx + lx * c + lz * sn, cz - lx * sn + lz * c];
        const ins = (list, lx, y, lz, sx, sy, sz) => { const [x, z] = Wc(lx, lz); list.push(mat4(x, y, z, sx, sy, sz, ry)); };
        ins(canopyRoofB, 0, h, 0, w, 1.2, d); ins(canopyFascB, 0, h - 2.2, d / 2, w + 2, 5, 1.2);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) ins(steel, sx * (w / 2 - 1), h / 2, sz * (d / 2 - 1), 1.2, h, 1.2);
        if (name) {
          const tex = tools.textTexture((g, ww, hh) => { g.clearRect(0, 0, ww, hh); g.fillStyle = '#e6dcc6'; g.font = 'bold 120px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name, ww / 2, hh / 2 + 4); }, 1024, 128);
          const t = ctx.add(new THREE.PlaneGeometry(w - 4, 4), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, alphaTest: 0.2 })); const [tx, tz] = Wc(0, d / 2 + 0.8); t.position.set(tx, h - 2.2, tz); t.rotation.y = ry;
        }
      };
      canopy(-322, -282, 62, 30, 14, -2.0, 'NATIONALS PARK');       // left-field red terrace of the sheet, as a canopy
      canopy(326, 20, 34, 22, 12, 1.37, null);                       // right-field gate (red patch on the sheet)
    }

    // =====================================================================================================
    // 5. BATTER'S EYE: planted wedge in dead center
    // =====================================================================================================
    {
      const eye = [[-18, -486, 46], [50, -446, 38], [0, -406, 16], [-19, -405, 16]];
      const pos = [], tri = (...v) => v.forEach((p) => pos.push(...p));
      const top = (k) => [eye[k][0], eye[k][2], eye[k][1]], bot = (k) => [eye[k][0], 0, eye[k][1]];
      tri(top(0), top(1), top(2)); tri(top(0), top(2), top(3));
      for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; tri(bot(k), bot(j), top(j)); tri(bot(k), top(j), top(k)); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
      ctx.add(geo, M5('grass', '#4d6e47'));
    }

    // =====================================================================================================
    // 6. RAKED RED SEAT WEDGE left of the eye (generic seat rows, tinted)
    // =====================================================================================================
    {
      const [p, n, dg] = tools.span(-14, -2.5);
      const seatMat = ctx.M[ctx.MAT.SEAT].clone(); seatMat.color = new THREE.Color('#b86f62');
      const hw = (i) => wallH(spec, dg[i]);
      ctx.add(sweepSolid(p, n, (i) => [[1.2, 0], [1.2, hw(i) + 3], [4, hw(i) + 3], [66, hw(i) + 3 + 0.45 * 62], [66, 0]], [0, 2, 1, 3, -1], 3), [M5('concrete', '#26343f'), seatMat, M5('concrete', '#d9d3c1'), M5('concrete', '#8a5a50')]);
    }

    // =====================================================================================================
    // 7. DRUM behind left-center (round white-roofed building)
    // =====================================================================================================
    {
      const cx = -98, cz = -491;
      const body = add1(new THREE.CylinderGeometry(33, 34, 34, low ? 20 : 32), mGranL); body.position.set(cx, 17, cz);
      const roofc = add1(new THREE.CylinderGeometry(31, 31, 1.2, low ? 20 : 32), M5('membrane', '#ecece6')); roofc.position.set(cx, 34.6, cz);
      const rim = add1(new THREE.CylinderGeometry(34.5, 34.5, 3, low ? 20 : 32), mSteel); rim.position.set(cx, 34, cz);
      const glassr = add1(new THREE.CylinderGeometry(34.2, 34.2, 8, low ? 20 : 32, 1, true), mGlass); glassr.position.set(cx, 14, cz);
    }

    // =====================================================================================================
    // 8. SCOREBOARD in right-center (photo 4, 7; sheet): face 104 x 46, side panels, lamp frame, lattice legs, catwalk, flagpole
    // =====================================================================================================
    {
      const g = new THREE.Group(); g.position.set(165, 0, -466); g.rotation.y = -28 * D2R; G.add(g); g.updateMatrixWorld(true);   // local +z faces home, x runs along the board
      const W = (lx, y, lz) => new THREE.Vector3(lx, y, lz).applyMatrix4(g.matrixWorld).toArray();
      const bm = new Map(), q0 = new THREE.Quaternion();
      const box = (w, h, d, mat, x, y, z) => { if (!bm.has(mat)) bm.set(mat, []); bm.get(mat).push(g.matrixWorld.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q0, new THREE.Vector3(w, h, d)))); };
      const navy = basic('#1f2c3a'), face = basic('#262e32'), rust = basic('#8a3f38'), strip = basic('#7a3b34');
      const Y0 = 72, FW = 104, FHT = 46, XM = -7;                                   // main face bottom, width, height, centre x
      box(FW, FHT, 1.2, face, XM, Y0 + FHT / 2, 1.2);                                // main video face (blank)
      box(FW + 3, FHT + 3, 3, mSteel, XM, Y0 + FHT / 2, -0.4);                       // frame
      box(FW, 6, 1.4, strip, XM, Y0 + FHT + 3.5, 1.2);                               // name strip (plain, no text)
      box(25, 26.5, 1.2, navy, -72.5, 93.5 + 13.25, 1.2); box(25, 26.5, 1.2, rust, -72.5, 67 + 13.25, 1.2);        // left pair of panels
      box(38, 30, 1.2, navy, 66, 107 + 15, 1.2); box(38, 32, 1.2, rust, 66, 75 + 16, 1.2);                          // right pair of panels
      box(26.5, 54, 3, mSteel, -72.5, 67 + 27, -0.4); box(40, 64, 3, mSteel, 66, 75 + 31, -0.4);                   // panel backs
      box(FW + 4, 36, 8, mBack, XM, Y0 + 6, -5);                                     // back structure behind the face
      box(170, 30, 22, mTerr, 0, 15, -16);                                           // concrete base
      // lamp frame over the left panels (photo 7): 74 x 22 ft, lamp face in front
      box(74, 22, 3, mSteel, -48, 143, 0); box(70, 17, 0.5, M5('lamp', '#f2e8b6'), -48, 143, 1.8);
      for (const x of [-84, -12]) steel.push(beam(W(x, 120, -1), W(x, 132, -1), 1.4));
      // right lattice mast and truss frame over the right panels, flagpole beside
      const lat = (x0, x1, y0, y1, z) => {                                          // zig-zag lattice between two chords
        steel.push(beam(W(x0, y0, z), W(x0, y1, z), 1.0)); steel.push(beam(W(x1, y0, z), W(x1, y1, z), 1.0));
        const n = Math.max(2, Math.round((y1 - y0) / 7)); for (let k = 0; k < n; k++) { const ya = y0 + (y1 - y0) * k / n, yb = y0 + (y1 - y0) * (k + 1) / n; steel.push(beam(W(k % 2 ? x1 : x0, ya, z), W(k % 2 ? x0 : x1, yb, z), 0.6)); }
      };
      lat(48, 84, 138, 160, -1); steel.push(beam(W(48, 160, -1), W(84, 160, -1), 1.0));
      lat(84, 88, 72, 138, -1);
      // 4 lattice legs under the face
      for (const x of [-78, -38, 12, 58]) lat(x - 3, x + 3, 30, Y0 - 2, -6);
      steel.push(beam(W(-84, Y0 - 2, -6), W(64, Y0 - 2, -6), 1.4)); steel.push(beam(W(-84, 30, -6), W(64, 30, -6), 1.2));
      // catwalk along the face bottom with a rail
      box(FW, 0.8, 5, mSteel, XM, Y0 - 1, 3.5);
      G.add(tools.rail([0, 1].map((q) => { const p = W(XM - FW / 2 + FW * q, 0, 6); return [p[0], p[2]]; }), () => Y0 - 0.6, { height: 3.2, spacing: 12, lod: ctx.lod }));
      // flagpole right of the board
      const fp = W(96, 0, 0); const pole = add1(new THREE.CylinderGeometry(0.35, 0.5, 100, 6), mWhite); pole.position.set(fp[0], Y0 + 50 - 2, fp[2]);
      const ub0 = new THREE.BoxGeometry(1, 1, 1); ub0.clearGroups(); bm.forEach((l, mt) => inst(ub0, mt, l));
      views.board = { pos: [10, 86, 112], look: [165, 105, -466], label: 'Scoreboard' };
    }

    // ---- flush shared instanced meshes
    const ub = new THREE.BoxGeometry(1, 1, 1); ub.clearGroups();
    inst(ub, mSteel, steel);
    inst(ub, mGran, granB);
    inst(ub, mGranL, granLB);
    inst(ub, mGlass, glassB);
    inst(ub, mGlassD, glassDB);
    inst(ub, mWhite, whiteB);
    inst(ub, mDark, openB);
    inst(ub, mWhite, canB);
    inst(ub, mCol, colB);
        inst(ub, M5('steel', '#50585e'), lampHouse);
    inst(ub, M5('metalRoof', '#7d3b3b'), canopyRoofB);
    inst(ub, M5('steel', '#a2463c'), canopyFascB);
    inst(ub, M5('lamp', '#f2e8b6'), lampFace);

    // =====================================================================================================
    // LEVEL 5 / A. SURROUNDINGS: streets, plazas, lots, buildings, the Anacostia, the rail spur, the Douglass bridge, trees.
    // Traced on wide.png (north up, 1.6404 ft/px; home (1150,956), second base (1197.5,884.5)) and converted by O().
    // =====================================================================================================
    {
      const E = tools.env, sur = !!E;
      if (sur) {
        const FT = 1.6404, HX = 1150, HY = 956, ul = Math.hypot(47.5, -71.5), UX = 47.5 / ul, UY = -71.5 / ul, RX = -UY, RY = UX;
        const O = (ox, oy) => { const dx = (ox - HX) * FT, dy = (oy - HY) * FT; return [dx * RX + dy * RY, -(dx * UX + dy * UY)]; };
        const OP = (a) => a.map((p) => O(p[0], p[1]));
        const RC = (x0, y0, x1, y1) => OP([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
        const ellipse = (cx, cy, rx, ry, n = 20, a0 = 0) => { const o = []; for (let k = 0; k < n; k++) { const a = a0 + k / n * Math.PI * 2; o.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return o; };
        const closed = (a) => [...a, a[0]];
        const rr = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
        const clampR = (p, R) => { const l = Math.hypot(p[0], p[1]); return l > R ? [p[0] * R / l, p[1] * R / l] : p; };
        E.ground(2500); E.config({ era: 2026, cars: 0.5, traffic: 0.1 });

        // ---- water: the Anacostia River east and south of the park (shore traced; far edge pushed out to 2,400 ft)
        const shore = [[2500, 900], [2240, 903], [2180, 905], [2040, 915], [1700, 1050], [1560, 1112], [1505, 1130], [1500, 1250], [1470, 1235], [1330, 1370], [1260, 1500], [1200, 1600], [1150, 1700], [1090, 1800], [1040, 2000]];
        const far = [[1000, 2400], [1600, 2400], [2200, 2400], [2700, 2300], [2700, 1600], [2700, 900]];
        E.area([...OP(shore), ...OP(far)].map((p) => clampR(p, 2400)), 'water');
        // far bank (Anacostia Park) in the lower right of the sheet
        E.area(OP([[2400, 1560], [2260, 1580], [2150, 1620], [2060, 1690], [1990, 1770], [1960, 1800], [2250, 1800], [2400, 1700]]).map((p) => clampR(p, 2400)), 'lawn', { y: -2.15 });

        // ---- streets (widths from the sheet; sidewalks 10-14 ft)
        const R = (pts, w, o = {}) => E.road(OP(pts), w, o);
        R([[922, 0], [925, 700], [925, 1262]], 92, { lanes: 6, sidewalk: 14, traffic: 0.2 });                               // South Capitol Street
        R(closed(ellipse(925, 1455, 100, 187, 28, Math.PI * 1.5)), 46, { lanes: 4, sidewalk: 6 });                  // oval around the star plaza (open ring)
        R([[405, 1604], [520, 1548], [640, 1492], [760, 1445], [830, 1425]], 84, { lanes: 6, sidewalk: 14 });   // boulevard from the south-west
        R([[1035, 1325], [1130, 1262], [1250, 1192], [1380, 1130], [1470, 1088]], 72, { lanes: 4, sidewalk: 14 }); // Potomac Ave toward Half Street
        R([[1488, 0], [1481, 700], [1477, 1088]], 60, { lanes: 4, sidewalk: 12 });                            // Half Street
        R([[1210, 90], [1210, 495]], 36, { lanes: 2, sidewalk: 10 });
        R([[235, 80], [925, 82], [1480, 78], [2400, 74]], 66, { lanes: 4, sidewalk: 12 });                     // M Street
        R([[300, 492], [925, 493], [1480, 490], [1700, 490]], 36, { lanes: 2, sidewalk: 10 });                 // N Street
        R([[1230, 305], [1650, 305]], 30, { lanes: 2, sidewalk: 8 });
        R([[1845, 92], [1850, 420]], 34, { lanes: 2, sidewalk: 8 }); R([[1840, 426], [2400, 424]], 30, { lanes: 2, sidewalk: 8 });
        for (const x of [395, 525]) R([[x, 100], [x, 485]], 30, { lanes: 2, sidewalk: 8 });                    // west-side streets
        R([[652, 480], [652, 1190]], 34, { lanes: 2, sidewalk: 8 });
        R([[590, 858], [925, 858]], 26, { lanes: 2, sidewalk: 7 });
        R([[110, 1077], [925, 1077]], 28, { lanes: 2, sidewalk: 8 });
        R([[150, 1360], [655, 1360]], 28, { lanes: 2, sidewalk: 8 });
        R([[130, 1635], [650, 1637], [830, 1640]], 30, { lanes: 2, sidewalk: 8 });
        R([[650, 1500], [650, 1800]], 30, { lanes: 2, sidewalk: 8 });
        // approach to the Frederick Douglass Memorial Bridge: ramp rising to the deck, then the arch spans over the river
        E.viaduct(OP([[1030, 1590], [1100, 1636], [1196, 1680]]), 100, (s) => Math.min(25, s * 0.14), { lanes: 6, spacing: 70 });
        // ---- promenade along the shore and the pier at the end of Half Street (paved walks)
        E.road(OP([[2040, 916], [1860, 975], [1700, 1050], [1560, 1112], [1503, 1134]]), 20, { sidewalk: 0, lines: false, color: '#a89b86', y: -1.8 });
        E.road(OP([[1503, 1134], [1503, 1292]]), 16, { sidewalk: 0, lines: false, color: '#b0a48e', y: -1.8 });
        E.road(OP([[1498, 1290], [1630, 1395]]), 18, { sidewalk: 0, lines: false, color: '#a89b86', y: -1.8 });

        // ---- plazas, lots, lawns
        E.area(OP([[975, 625], [1468, 625], [1468, 1062], [1400, 1086], [1260, 1135], [1120, 1132], [1000, 1022], [975, 900]]), 'plaza', { y: -2.4 });
        E.area(RC(1165, 508, 1262, 626), 'plaza', { y: -2.35 });
        E.area(OP([[1060, 1140], [1215, 1140], [1222, 1236], [1078, 1242]]), 'parking', { cars: 0.8 });                        // south lot
        E.area(RC(1598, 695, 1692, 835), 'parking'); E.area(RC(1510, 340, 1648, 460), 'parking'); E.area(RC(1100, 95, 1195, 225), 'parking');
        E.area(RC(650, 1090, 700, 1200), 'parking');
        E.area(RC(1700, 695, 1832, 815), 'gravel'); E.area(RC(680, 1490, 815, 1600), 'gravel'); E.area(RC(690, 1690, 900, 1800), 'gravel');
        E.area(RC(1510, 105, 1700, 295), 'lawn'); E.area(OP([[1700, 330], [1790, 325], [1840, 370], [1800, 450], [1720, 445]]), 'lawn', { y: -2.4 });
        E.area(RC(1900, 340, 2120, 420), 'pavers', { color: '#a5654f' });
        E.area(OP([[1060, 1350], [1110, 1330], [1200, 1420], [1190, 1600], [1130, 1640], [1060, 1590]]), 'lawn');
        E.area(OP([[1700, 962], [1900, 905], [2040, 915], [1700, 1040]]), 'lawn'); E.area(RC(2020, 740, 2120, 900), 'lawn');
        E.area(RC(540, 1660, 640, 1800), 'lawn'); E.area(RC(670, 1370, 770, 1430), 'lawn');
        E.area(ellipse(925, 1455, 78, 165, 24).map((p) => O(p[0], p[1])), 'lawn', { y: -2.2 });                // oval lawn
        E.area(ellipse(925, 1340, 24, 24, 5, -Math.PI / 2).map((p) => O(p[0], p[1])), 'pavers', { y: -2.1 });  // star plaza
        E.area(RC(35, 500, 240, 690), 'lawn');

        // ---- rail spur (Navy Yard), on the ground
        E.rail(OP([[1486, 858], [1700, 858]]), { tracks: 2 });

        // ---- buildings: [x0, y0, x1, y1, height, opts] as rectangles on the sheet; heights from the shadow ratio (see header) or floors
        const bl = [];
        // level 6: explicit plain materials become styles; untyped tall blocks alternate apartment / office
        const sty = (h, o) => {
          const m = o.mat; if (!m) { if (o.style) return o; const st = h >= 95 ? (bl.length % 2 ? 'office' : 'apartment') : h >= 60 ? 'apartment' : null; return st ? { ...o, style: st } : o; }
          const { mat, ...r } = o;
          if (m === 'brick') return { ...r, style: h > 60 ? 'apartment' : 'rowhouse' };
          if (m === 'stucco') return { ...r, style: h > 38 ? 'apartment' : 'retail' };
          if (m === 'concrete') return { ...r, style: h <= 50 && h > 40 ? 'garage' : 'warehouse' };
          if (m === 'metalRoof') return { ...r, style: 'industrial' };
          return o;
        };
        const B = (x0, y0, x1, y1, h, o = {}) => bl.push([RC(x0, y0, x1, y1), h, sty(h, o)]);
        const BP = (pts, h, o = {}) => bl.push([OP(pts), h, sty(h, o)]);
        const P0 = { mat: 'precast' }, BR = { mat: 'brick' };
        // north of the park: the two long gray-roofed blocks either side of the north plaza
        B(980, 505, 1165, 625, 82, { color: '#9c9d96', roofColor: '#44494d', floor: 13 }); B(1262, 505, 1460, 625, 82, { color: '#9c9d96', roofColor: '#44494d', floor: 13 });
        // apartment blocks between South Capitol and the first street (north-west of the park)
        B(975, 95, 1090, 230, 120, { color: '#b7a98d', base: { mat: 'brick', height: 18, color: '#8d5a47' } }); B(975, 235, 1090, 320, 85, { color: '#cfc3a8' });
        B(990, 325, 1090, 440, 118, { color: '#a99d87' }); B(1100, 235, 1200, 460, 128, { color: '#b4a68c', base: { mat: 'brick', height: 18, color: '#8d5a47' } });
        // west of South Capitol
        B(800, 510, 900, 640, 100, { color: '#a7a191' }); B(800, 650, 900, 830, 132, { color: '#9f9b8f' });
        B(680, 512, 775, 538, 45, { color: '#d6d2c4' }); B(685, 592, 715, 626, 36, { color: '#d6d2c4' }); B(690, 642, 740, 705, 62, { color: '#bca78c' }); B(690, 715, 730, 760, 36, { color: '#cfc3a8' }); B(690, 810, 780, 842, 40, { color: '#d6d2c4' });
        // south-west blocks (garage, warehouses, mid-rise)
        B(735, 1090, 895, 1165, 46, { mat: 'concrete', color: '#a8a597', roofColor: '#9b998d' }); B(735, 1165, 895, 1200, 30, { mat: 'concrete', color: '#9b9588' }); B(735, 1200, 805, 1275, 40, { mat: 'stucco', color: '#d9d5c8' });
        B(675, 1205, 730, 1330, 40, { mat: 'concrete', color: '#6f7068' }); B(740, 1282, 800, 1335, 30, { mat: 'concrete', color: '#8f8a7d' });
        B(525, 1160, 635, 1225, 36, { mat: 'stucco', color: '#dcd8cb' }); B(530, 1228, 635, 1265, 26, { mat: 'concrete', color: '#8f8a7d' });
        B(405, 1225, 520, 1330, 92, { color: '#a99d87' }); B(410, 1235, 468, 1345, 122, { color: '#b4a68c' });
        B(440, 1362, 652, 1545, 112, { color: '#aab0a4' }); B(398, 1380, 445, 1550, 132, { color: '#b7a98d' });
        B(188, 1398, 370, 1610, 88, { color: '#aab0a4' });
        // south-east of the park: residential courts and a tower along the Potomac Ave diagonal
        BP([[1270, 1235], [1395, 1180], [1432, 1240], [1322, 1330]], 86, { color: '#b9ad94', base: { mat: 'stone', height: 16 } });
        BP([[1200, 1252], [1262, 1250], [1315, 1435], [1250, 1458]], 132, { color: '#a7a191' });
        // east of Half Street (Navy Yard)
        B(1510, 695, 1595, 835, 52, { mat: 'concrete', color: '#85837b', roofColor: '#4a4d50' }); B(1515, 970, 1570, 1045, 44, { mat: 'stucco', color: '#d9d5c8' }); B(1635, 905, 1677, 1020, 40, { mat: 'metalRoof', color: '#d6d4cb' });
        BP(ellipse(1746, 905, 34, 46, 14), 100, { color: '#c8bea8', base: { mat: 'stone', height: 14 } }); BP(ellipse(1778, 842, 46, 24, 14), 48, { color: '#b9ad94' });
        // Navy Yard residential complex, north-east
        B(1500, 500, 1682, 542, 108, { color: '#c3b79f' }); B(1500, 542, 1550, 662, 126, { color: '#b4a68c' }); B(1634, 542, 1682, 662, 126, { color: '#b4a68c' });
        B(1700, 505, 1856, 560, 112, { mat: 'brick', color: '#9a7462', floor: 11 }); B(1700, 560, 1742, 664, 112, { mat: 'brick', color: '#9a7462', floor: 11 }); B(1814, 560, 1856, 664, 112, { mat: 'brick', color: '#9a7462', floor: 11 });
        BP([[1700, 330], [1790, 325], [1840, 372], [1800, 452], [1722, 446], [1706, 400]], 112, { color: '#a99d87' });
        B(1230, 90, 1350, 232, 102, { color: '#c3b79f' }); B(1370, 90, 1452, 192, 102, { color: '#b4a68c' }); B(1350, 195, 1452, 312, 108, { color: '#a99d87' }); B(1230, 240, 1342, 440, 112, { color: '#cfc3a8' }); B(1360, 330, 1450, 440, 90, { color: '#b7a98d' });
        B(1860, 108, 2135, 302, 96, { mat: 'brick', color: '#9a7462', floor: 11 }); B(2175, 108, 2388, 302, 96, { mat: 'brick', color: '#9a7462', floor: 11 });
        B(2175, 326, 2395, 392, 58, { mat: 'concrete', color: '#6f7068', roofColor: '#44494d' }); B(2200, 452, 2282, 642, 112, { color: '#cfc3a8' }); B(2000, 452, 2142, 502, 72, { color: '#b4a68c' }); B(2020, 522, 2102, 712, 112, { color: '#a99d87' });
        B(2005, 735, 2065, 800, 48, { color: '#c8b89a' });
        // Audi Field (soccer stadium) at the bottom edge of the sheet: pitch, four raked stands, a roofed east stand (the far end is beyond the sheet and estimated)
        E.area(RC(212, 1760, 342, 1985), 'lawn', { color: '#6a8c4d', y: -2.2 });
        {   // Audi Field (2018, soccer): a rounded-rectangle bowl around the pitch, raked stands, outer wall, roof ring (sheet ends inside it; extent estimated)
          const cx = 277, cy = 1872, sg = (v) => Math.sign(v) * Math.sqrt(Math.abs(v)), NA = low ? 28 : 56;
          const ring = (ax, ay) => Array.from({ length: NA }, (_, k) => { const a = k / NA * Math.PI * 2; return O(cx + ax * sg(Math.cos(a)), cy + ay * sg(Math.sin(a))); });
          const rows = [[ring(84, 132), 2], [ring(124, 170), 52], [ring(128, 174), 54], [ring(128, 174), -3], [ring(92, 140), 60]];   // pitch edge, stand top, outer lip, ground, roof inner edge
          const pos = [], idx = [];
          rows.forEach(([r, y]) => r.forEach((q) => pos.push(q[0], y, q[1])));
          for (const [a, b] of [[0, 1], [1, 2], [2, 3], [2, 4]]) for (let k = 0; k < NA; k++) { const k2 = (k + 1) % NA; idx.push(a * NA + k, b * NA + k, a * NA + k2, a * NA + k2, b * NA + k, b * NA + k2); }
          const mk = (ids) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ids); g.computeVertexNormals(); return g; };
          const part = (lo, hi) => idx.slice(lo * NA * 6, hi * NA * 6);
          ctx.add(mk(part(0, 1)), M5('concrete', '#7f8798'));        // raked stands
          ctx.add(mk([...part(1, 2), ...part(2, 3)]), M5('concrete', '#b4b0a2'));   // lip and outer wall
          ctx.add(mk(part(3, 4)), M5('metalRoof', '#dedcd4'));       // roof ring
        }
        // west: the arts building, the school and the big white-roofed hall
        B(40, 280, 185, 440, 44, { mat: 'stucco', color: '#e4e0d4' }); BP(ellipse(288, 385, 52, 44, 16), 48, { mat: 'stucco', color: '#ebe8de' });
        // brick row houses in grouped strips (3 storeys) and white rows
        const rows = [[545, 115, 572, 265], [545, 285, 572, 455], [607, 115, 632, 460], [425, 285, 442, 455], [495, 285, 512, 455], [455, 115, 482, 150], [420, 175, 505, 198], [420, 232, 505, 255],
          [320, 515, 400, 535], [430, 515, 540, 535], [550, 515, 630, 535], [305, 568, 365, 590], [420, 568, 480, 590], [488, 568, 512, 640], [545, 568, 575, 655], [285, 622, 360, 640], [545, 680, 570, 780], [345, 670, 366, 830], [425, 815, 585, 832]];
        rows.forEach(([a, b, c, d], k) => B(a, b, c, d, 33, { style: 'rowhouse', color: ['#8d5a47', '#96604b', '#84584a', '#a06a52'][k % 4] }));
        [[680, 115, 712, 455], [740, 115, 775, 450], [805, 115, 835, 460]].forEach(([a, b, c, d], k) => B(a, b, c, d, 44, { mat: 'stucco', color: ['#d6d2c4', '#cfc9b8', '#dad5c8'][k] }));
        [[570, 750, 590, 790, 36], [622, 740, 636, 780, 36], [680, 740, 705, 800, 38], [727, 740, 750, 800, 38], [575, 830, 595, 870, 36], [620, 830, 640, 870, 36], [680, 830, 705, 880, 38], [727, 830, 750, 880, 38]].forEach(([a, b, c, d, h], k) => B(a, b, c, d, h, { mat: 'stucco', color: ['#d6d2c4', '#cfc9b8'][k % 2] }));
        [[130, 905, 245, 925], [165, 975, 250, 1015], [345, 905, 390, 940], [410, 905, 470, 925], [425, 990, 500, 1010], [440, 1085, 505, 1105], [500, 1090, 555, 1110], [585, 1090, 640, 1110], [160, 1090, 245, 1110], [165, 1135, 240, 1155], [430, 1150, 490, 1170]].forEach(([a, b, c, d], k) => B(a, b, c, d, 30, { style: 'rowhouse', color: ['#9a6a52', '#8d5a47', '#a37358'][k % 3] }));
        E.buildings(bl);

        // ---- trees: avenue rows, plaza rows, and the shaded row-house district
        const rnd = rr(7);
        const rowOf = (a, step, o = {}) => E.treeRow(OP(a), step, { size: 30, seed: Math.round(rnd() * 1e5), ...o });
        rowOf([[903, 4], [903, 1240]], 30); rowOf([[948, 4], [948, 1240]], 30);                // South Capitol, both sides
        rowOf([[1456, 4], [1458, 1060]], 32); rowOf([[1510, 4], [1506, 840]], 34);              // Half Street
        rowOf([[1440, 690], [1445, 1050]], 36, { size: 26 });                                   // east plaza
        rowOf([[1040, 1150], [1005, 1240]], 24, { size: 28 }); rowOf([[1058, 1150], [1030, 1240]], 24, { size: 28 });   // lot-side rows
        rowOf([[770, 1478], [980, 1380]], 40, { size: 24 }); rowOf([[1160, 1272], [1330, 1182]], 40, { size: 24 });     // boulevard medians
        rowOf([[1530, 1112], [1700, 1038]], 34, { size: 24 });                                                           // shore walk
        rowOf(closed(ellipse(925, 1455, 90, 175, 20)), 34, { size: 26 });
        const scatter = (x0, y0, x1, y1, n, o = {}) => { const pts = []; for (let k = 0; k < n; k++) pts.push([x0 + (x1 - x0) * rnd(), y0 + (y1 - y0) * rnd()]); E.trees(OP(pts), { size: 34, seed: Math.round(rnd() * 1e5), ...o }); };
        scatter(410, 120, 650, 460, 70); scatter(300, 520, 650, 830, 60); scatter(40, 500, 240, 690, 24, { size: 40 }); scatter(240, 560, 330, 760, 24); scatter(150, 900, 600, 1200, 50);
        scatter(1510, 110, 1700, 290, 14); scatter(2020, 740, 2120, 900, 14); scatter(1060, 1350, 1200, 1600, 14);
        E.lamps(OP([[903, 60], [903, 600], [903, 1100]].flatMap((p) => [p, [p[0], p[1] + 90], [p[0], p[1] + 180], [p[0], p[1] + 270]])), { height: 28 });
        E.lamps(OP([[1458, 40], [1458, 220], [1458, 400], [1458, 580], [1458, 760], [1458, 940]]), { height: 28 });

        // ---- Frederick Douglass Memorial Bridge: two white steel tied arches (rise about 70 ft) over a 100 ft deck; the first span ends near the sheet edge
        E.bridge(OP([[1196, 1680], [1480, 1792]]), { type: 'arch', width: 100, height: 25, rise: 62, color: '#ecebe4', deckColor: '#b9b3a4' });
        E.bridge(OP([[1480, 1792], [1780, 1950]]), { type: 'arch', width: 100, height: 25, rise: 70, color: '#ecebe4', deckColor: '#b9b3a4' });

        // ---- views: Neighborhood from the south over the oval and the river (Capitol far up the left), and a street-level view from the pier
        views.district = { pos: [300, 2200, 800], look: [-60, 0, -100], orbit: true, label: 'Neighborhood' };
        { const [ax, az] = O(277, 1872); views.audi = { pos: [ax + 250, 330, az - 300], look: [ax, 0, az + 60], orbit: true, label: 'Audi Field' }; }
        delete views.center; delete views.mound;        // both show mostly grass; 12 views stay
        { const [px, pz] = O(1630, 1395); views.river = { pos: [px, 18, pz], look: [-40, 45, -60], label: 'River Pier' }; }
        // ---- the Capitol, far to the north (6,200 ft away, outside the sheet): a forced-perspective model at 38 % scale placed 2,350 ft out on the true bearing
        {
          const cap = new THREE.Group(); cap.userData.noFit = true;
          cap.position.set(-1448, -3, -1852); cap.rotation.y = Math.atan2(-0.553, -0.833); cap.scale.setScalar(0.38);
          const stone = M5('stone', '#e3dfd2', { scale: 2 }), dome = M5('metalRoof', '#e6e3da', { scale: 2 }), ground = M5('precast', '#d8d3c4');
          const bx = (w, h, d, x, y, z, m) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.geometry.clearGroups(); q.position.set(x, y, z); cap.add(q); return q; };
          bx(350, 70, 750, 0, 35, 0, stone);                                               // long N-S building (wings and centre)
          bx(250, 14, 120, 0, 77, 0, ground); bx(330, 4, 120, 0, 72, 330, ground); bx(330, 4, 120, 0, 72, -330, ground);
          const lat = [[0, 0], [52, 0], [56, 20], [58, 50], [54, 95], [46, 140], [34, 180], [18, 215], [8, 235], [4, 240], [3, 262], [0, 268]].map(([r, y]) => new THREE.Vector2(r, y));
          const dg = new THREE.CylinderGeometry(58, 62, 55, 28); dg.clearGroups(); const drum = new THREE.Mesh(dg, stone); drum.position.set(0, 98, 0); cap.add(drum);
          const dm = new THREE.Mesh(new THREE.LatheGeometry(lat.map((p) => new THREE.Vector2(p.x, p.y * 0.65)), 28), dome); dm.position.set(0, 70 + 50, 0); cap.add(dm);
          if (!low) { const cl = new THREE.InstancedMesh((() => { const cg = new THREE.CylinderGeometry(2.2, 2.2, 52, 5); cg.clearGroups(); return cg; })(), stone, 12); const tq = new THREE.Object3D(); for (let a = 0; a < 12; a++) { tq.position.set(Math.cos(a / 12 * 6.283) * 62, 98, Math.sin(a / 12 * 6.283) * 62); tq.updateMatrix(); cl.setMatrixAt(a, tq.matrix); } cap.add(cl); }
          (parts.surroundings || G).add(cap);
        }
      }
    }

    // ---- views
    const gi = Math.round(NR * 0.5), gfr = { x: RP[gi][0], z: RP[gi][1], nx: RN[gi][0], nz: RN[gi][1] };
    views.gate = { pos: [gfr.x + gfr.nx * 260 + gfr.nz * 100, 50, gfr.z + gfr.nz * 260 - gfr.nx * 100], look: [gfr.x, 50, gfr.z], label: 'Home Gate' };
    views.roof = { pos: [-330, hTop + 140, 60], look: [60, hTop + 10, 90], orbit: true, label: 'Canopy' };
    const sp = tools.foulAt(0.3, d0 + 10, h0 + 10);
    views.stands = { pos: [sp.x, sp.y, sp.z], look: [-40, 20, -150], label: 'Upper Stands' };
  },
};
