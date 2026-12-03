// Detail module: Citizens Bank Park, Philadelphia Phillies (opened 2004). Units: feet.
// Rework of the first (text-only) version, fitted to the satellite sheet (home plate at pixel 731,685, second base 748,553 of the mosaic).
// MEASURED FROM THE SHEET:
//  - Outfield wall: LF pole (-233,-233) r329, one straight chord to the LCF corner (-91,-378) r389 (the old 374 "power alley" corner is not
//    a corner on the sheet: the chord is r342-356 there), Monty's Angle (-91,-378) -> (-58,-381) -> (-33,-405), CF r402, RCF (91,-388) r398,
//    straight RF chord to the pole (233,-233) r330. Posted distances kept at the poles and CF.
//  - Facade (outer edge of the pale copper roof band): left leg x=-299 (z -168..-16), 45 deg diagonal to (-64,229), home side z=229,
//    diagonal (142,229) -> (362,-12), jog to (395,-48), right leg x=395 (z -48..-265), diagonal (395,-265) -> (251,-388). Band width 34 ft.
//    Facade offset from the seat edge: ~148 ft on the baselines, ~180 ft behind the plate.
//  - Decks: lower seats reach ~100 ft out from the seat edge, upper deck back ~136 ft; RF terrace is three tiers about 130 ft deep;
//    LF stand about 85 ft deep with a big roofed block behind it (-250,-318)..(-308,-368)..(-226,-497)..(-128,-430).
//  - Home-side pavilion row z 230-280 (x centres -102, -30, 28, 83, 153, 209), bullpen patch x 67-156 z -444..-394, Ashburn Alley promenade
//    z -405..-505 behind CF, left-center bleachers x -110..-30, batter's eye x -33..55, outside boxes west of the left leg.
//  - RF terrace is built in build() (3 tiers, ends flush at z -398 like the sheet); LF/Monty stands use config spans.
// FROM TEXT SOURCES (mlb.com, andrewclem.com): wall heights (10.5 LF, 19 Monty's Angle, 6 CF, 13.25 RF), foul poles 85 ft, backstop 49 ft,
//    brick/precast/copper-green material, black brick diamonds, 165 ft light towers, LF board 152 x 86 ft (blank here).
// LEVEL 4 (photos 1-7 in refs/PHI, MLB.com facts page, Clem, Wikipedia):
//  A FACADE (photo 1, 2): wide brick piers, paired tall two-storey windows above a pale precast arcade at street level, cream string course and
//    cornice, black-brick diamonds, gates = brick pylons + cream caps + dark steel truss canopy (photo 2), light towers = brick pylon to 70 ft then
//    an open steel lattice to 165 ft with platforms and a lamp bank (photos 2, 3, 5, 6), roof band copper green rising inward.
//  B HEIGHTS: roof 134 ft above the field, suite level 36, club concourse 61, terrace concourse 81 (MLB.com); the street is 23 ft above the field, so
//    outside the model the facade reads 23 ft taller than real (model ground = field). Parapet 112, towers 165, foul poles 85 (MLB.com).
//    Lower deck top = 3.5 + 0.33 x depth = 36 ft at 100 ft deep (matches the suite level). Upper deck front 38-60 ft, top about 86-105 ft from
//    sampled fronts + rows 0.6 slope (about 24 rows, Clem). LF board 86 ft tall, bottom 57.25, top 143.25 (MLB.com "143 ft 3 in"); block roof 54-57.
//    Shadow check on the sheet: the right-leg roof (134 ft) throws a dark band about 104 ft wide across the 1B stands (ratio about 0.8 in x);
//    rough only, not used to set any height.
//  C SEATING (table BOWL): measured on strips along the bowl normal (t 0 RF pole .. 1 LF pole). Lower seats end 55 ft out behind the plate in the
//    visible top view but rows continue under the mezzanine, so the lower depth is 92; 98-104 on the 3B line, 88-96 on the 1B line, narrowing to 56
//    at the RF pole and 64-85 toward the LF pole. Upper deck: set back (overhang -6..-30) on the 1B/RF side where it runs straight out to the roof
//    band (dEnd 146-198 = band inner edge 154-201 computed from the facade line), stacked (overhang 32-40) behind home and on the 3B side (dEnd 112-146),
//    wedge ending at t 0.9 near the LF pole. RF terrace and LF stand keep the earlier spans.
//  D BOARDS: LF board 152 x 86 on four steel columns with back-raked struts, three girders, X-bracing, catwalks above and below, end ladders, a steel
//    lattice tower with lamp bank on its centre-field end (photos 4, 5, 7), a blank ribbon board below it; blank grid faces. Out-of-town boards on
//    the RF wall and baseline message boards on the suite fascia. Flagpoles: six poles with plain flags on the centre-field concession roof (photo 5).
// STILL ESTIMATED: light tower positions (four facade corners), gate positions along the facade, bay pitch (28 ft), lamp counts, LF block outline
//  (in shadow), board centre position (front edge of the block, 8 ft back), flagpole positions/count, secondary board sizes, the upper-deck
//  mid-walkway notch (not modelled), mezzanine rows (merged into the upper deck front), outside buildings.
// LEVEL 5 (wide sheet wide_survey.png, 0.5 px/ft, home plate (1162,949), second base (1169,876) of wide.png; plan view checked against it):
//  A SURROUNDINGS: Pattison Avenue (6 lanes), the wide north-south street east of the park, 11th-St-type street west, the north street behind
//    Ashburn Alley, the truck street further east, 4 smaller streets, ~30 parking lots (stripes), dirt yard, pavers/gravel lots, lawns, the round
//    brick plaza at the 1B gate, 16 solar-canopy parking rows south of Pattison, Xfinity Live block as massing + plaza, ~40 buildings (offices,
//    sheds, row houses), arena and football stadium as simple massing at the south edge, elevated highway (I-95 approach) at the north-east corner,
//    tree rows along every street, lamps on the main streets, Center City skyline far north (compressed to 2,400 ft at half height, stylised).
//    Centre lines and corners were read from the sheet to about 30 ft. Heights: from the shadow ratio 0.8 (134 ft roof band, shadow ~104 ft) and floors.
//    No water, rail or bridges appear within the sheet. Added views: district (from the south, skyline behind), plaza (street level on Pattison).
//  C MATERIALS: brick (facade, LF block, row houses), precast (cream courses, pavilions, sheds), stone (granite base), metalRoof (copper-green band),
//    steel (towers, boards, canopy), glass (windows), pavers/grass/gravel/concrete (alley, bullpen, catwalks). Seats keep the seat texture.
//  STILL ESTIMATED (level 5): all building heights, arena/stadium/skyline positions, highway height, canopy post spacing, tree positions.
// LEVEL 6: lamp faces (towers, board tower, alley lamps) use the 'lamp' material; buildings use styles (office, retail, warehouse, industrial,
//  rowhouse) in place of plain mats; parking lots get game-day cars by distance (0.7 within 900 ft, 0.45 within 1400, else 0.2), light traffic on
//  Pattison and the big north-south street; centre-field view raised; phone drops flags, bullpen fence/dirt, alley roofs, ribbon board, solar canopies.
//  Field direction 5.5 kept (not re-measured). Still estimated: all building heights and styles, skyline, arena and stadium massing.
const FAC_H = 112, RIDGE = 134, TW_H = 165, BAND = 34;   // heights above the field (street is 23 ft above the field)

// measured outer facade line (outer edge of the copper roof band), RF terrace end -> home -> LF leg top, [x, z]
const FACADE_PTS = [[251, -388], [396, -265], [395, -48], [362, -12], [142, 229], [-64, 229], [-299, -16], [-299, -168]];
// gate centres (nearest facade point is used): RF gate, 1B diagonal, home, 3B diagonal, LF gate
const GATE_AT = [[395, -160], [262, 97], [25, 229], [-165, 95], [-299, -95]];
// light towers at the facade corners (estimated)
const TOWERS = [[388, -255], [355, -8], [-60, 222], [-292, -12]];
// pavilion row behind home plate: [x centre, width, dark roof?]
const HOME_PAV = [[-102, 62, 0], [-30, 50, 0], [28, 52, 1], [83, 56, 0], [153, 58, 0], [209, 54, 0]];
// roofed block behind the left-field stand (LF scoreboard sits on it)
const LF_BLOCK = [[-250, -318], [-128, -430], [-170, -445], [-226, -497], [-290, -468], [-308, -368]];

// Seating samples along the bowl: [t, lower depth, upper overhang (negative = upper set back), upper depth, upper front height]
// (t 0 = RF pole, 0.5 = behind home, 1 = LF pole). Sheet-measured depth, see the top comment.
const BOWL = [
  [0.00, 56, -30, 60, 38], [0.05, 66, -24, 78, 42], [0.10, 88, -12, 94, 46], [0.20, 96, -6, 90, 47], [0.30, 92, 0, 84, 47],
  [0.40, 86, 20, 90, 47], [0.50, 92, 40, 91, 48], [0.60, 98, 38, 52, 54], [0.70, 102, 34, 54, 58], [0.80, 104, 32, 56, 60],
  [0.90, 85, 25, 30, 58],
];
const SL = 0.33;                                                   // lower-deck slope (rise per foot): 3.5 -> 36 ft at 100 ft deep
const tabOf = (f) => BOWL.map((r) => [r[0], f(r)]);

export default {
  config() {
    return {
      wall: [
        { deg: -45, r: 329, h: 10.5 }, { deg: -13.6, r: 389, h: 12.7 }, { deg: -13.55, r: 389, h: 19 },
        { deg: -8.65, r: 385.4, h: 19 }, { deg: -4.7, r: 406.3, h: 19 }, { deg: -4.65, r: 406.3, h: 6 },
        { deg: 0, r: 402, h: 6 }, { deg: 7.85, r: 402.8, h: 6 }, { deg: 7.9, r: 402.8, h: 13.25 },
        { deg: 13.2, r: 398, h: 13.25 }, { deg: 45, r: 330, h: 13.25 },
      ],
      foulScale: 1,
      backstop: 49,
      lower: { depth: tabOf((r) => r[1]), slope: SL, extent: [0, 1] },
      hasUpper: true,
      upper: {
        overhang: tabOf((r) => r[2]),
        // front height of the upper deck = 3.5 + SL*d0 + rise, solved from the sampled front heights
        rise: tabOf((r) => r[4] - 3.5 - SL * (r[1] - r[2])),
        depth: tabOf((r) => r[3]),
        slope: 0.6, extent: [0.02, 0.9],
      },
      outfield: {
        depth: 85, slope: 0.4, spans: [[-45, -13.6, 85, 0.4], [-13.55, -4.7, 52, 0.55]],      // the RF terrace is built in build()
        eye: null, eyeHeight: 40, eyeDepth: 30,
      },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#4a5d4f', facade: '#97503f', wall: '#2c4636', cream: '#dccfae' },
    };
  },

  build(ctx) {
    const { THREE, G, lam, tools, views } = ctx;
    const { sweepSolid, textTexture, wallH, clamp } = tools;
    const parts = ctx.parts, spec = ctx.spec;
    const low = ctx.lod === 'low';
    const basic = (c, extra = {}) => new THREE.MeshBasicMaterial({ color: c, ...extra });
    const tmp = new THREE.Object3D();
    const mat4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const BOX = new THREE.BoxGeometry(1, 1, 1);
    const inst = (mat, list, geo = BOX) => {
      if (!list.length) return null;
      const m = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((mx, i) => m.setMatrixAt(i, mx)); m.instanceMatrix.needsUpdate = true; G.add(m); return m;
    };
    const inst2 = (parent, mat, list, geo = BOX) => {
      if (!list.length) return null;
      const m = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((mx, i) => m.setMatrixAt(i, mx)); m.instanceMatrix.needsUpdate = true; parent.add(m); return m;
    };
    const beam = (a, b, th) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), dir = B.clone().sub(A), len = dir.length();
      tmp.position.copy(A).add(B).multiplyScalar(0.5);
      tmp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      tmp.scale.set(th, len, th); tmp.updateMatrix(); const m = tmp.matrix.clone(); tmp.quaternion.identity(); return m;
    };

    // ---- remove generic parts that conflict
    for (const k of ['lights', 'scoreboard', 'batterEye']) if (parts[k]) ctx.remove(parts[k]);
    for (const p of parts.poles || []) { p.scale.y = 85 / 60; p.position.y = 42.5; }   // 85 ft foul poles

    // ---- palette
    const brickCol = '#97503f', brickDk = '#7d3f33', cream = '#d8ccab', granite = '#a8907f';
    const copper = '#7aa392', steelCol = '#3c4247', black = '#26211f', glassCol = '#2a3338', lampCol = '#fff0bd';
    const mat = ctx.mat;   // level 5: library materials, tinted with the module's muted colours
    const mBrick = mat('brick', brickCol), mCream = mat('precast', cream), mGran = mat('stone', granite), mCopper = mat('metalRoof', copper, { scale: 1.2 }),
      mSteel = mat('steel', steelCol), mLamp = mat('lamp', lampCol), mBrickDk = mat('brick', brickDk), mGlass = mat('glass', glassCol);
    const steelB = [], lampB = [], brickB = [], creamB = [], glassB = [], diaB = [], capP = [], colB = [];

    // ---- polyline helpers
    const resample = (poly, step) => {
      const pts = [];
      for (let i = 0; i < poly.length - 1; i++) {
        const a = poly[i], b = poly[i + 1], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
        for (let k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
      }
      pts.push(poly[poly.length - 1]);
      const nr = pts.map((p, i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
        let nx = b[1] - a[1], nz = -(b[0] - a[0]); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
        if (nx * p[0] + nz * (p[1] + 150) < 0) { nx = -nx; nz = -nz; }
        return [nx, nz];
      });
      const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      return { pts, nr, cum, L: cum[cum.length - 1] };
    };
    const frameAt = (F, s) => {
      let i = 1; while (i < F.cum.length - 1 && F.cum[i] < s) i++;
      const f = clamp((s - F.cum[i - 1]) / Math.max(1e-6, F.cum[i] - F.cum[i - 1]), 0, 1), a = F.pts[i - 1], b = F.pts[i];
      let nx = F.nr[i - 1][0] * (1 - f) + F.nr[i][0] * f, nz = F.nr[i - 1][1] * (1 - f) + F.nr[i][1] * f; const l = Math.hypot(nx, nz); nx /= l; nz /= l;
      return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, nx, nz, ry: Math.atan2(nx, nz) };
    };
    const loc = (fr, lx, lz) => [fr.x + lx * fr.nz + lz * fr.nx, fr.z - lx * fr.nx + lz * fr.nz];
    const put = (list, fr, lx, ly, lz, sx, sy, sz) => { const [x, z] = loc(fr, lx, lz); list.push(mat4(x, ly, z, sx, sy, sz, fr.ry)); };
    const loc3 = (fr, lx, y, lz) => { const [x, z] = loc(fr, lx, lz); return [x, y, z]; };
    const sNear = (F, x, z) => { let best = 0, bd = 1e9; for (let s = 0; s <= F.L; s += 3) { const f = frameAt(F, s), d = Math.hypot(f.x - x, f.z - z); if (d < bd) { bd = d; best = s; } } return best; };

    // ======================================================================================================
    // 1. FACADE: brick wall on the measured line, granite base, precast string courses, three window rows
    //    (rows sit at the real concourse levels: ground/street, club 61, terrace 81 above the field), cornice
    // ======================================================================================================
    const FAC = resample(FACADE_PTS, 8);          // frames for bays, gates, signs
    const FACS = resample(FACADE_PTS, low ? 90 : 60);   // coarse path for the swept solids
    const H = FAC_H;
        {
      // brick wall with granite base (to 10 ft), set-back cream cornice at the top
      const prof = () => [[-2, 0], [1.5, 0], [1.5, 10], [0.4, 10], [0.4, H - 8], [1.8, H - 8], [1.8, H - 4], [3.4, H - 4], [3.4, H], [-2, H]];
      ctx.add(sweepSolid(FACS.pts, FACS.nr, prof, [2, 2, 1, 0, 1, 1, 1, 1, -1], 1), [mBrick, mCream, mGran]);
      const course = (y0, y1, out = 2.2) => ctx.add(sweepSolid(FACS.pts, FACS.nr, () => [[0.2, y0], [out, y0], [out, y1], [0.2, y1]], [1, 1, 1, 1], 1), [mBrick, mCream]);
      course(47, 49);                                           // string course above the ground arcade
      if (!low) { course(98.5, 100.5); course(H - 14, H - 12.4, 2.6); }
    }
    // rear wall of the RF terrace (stand back, lower than the facade)
    { const R = resample([[251, -388], [91, -398]], 80);
      ctx.add(sweepSolid(R.pts, R.nr, () => [[-1, 0], [1.5, 0], [1.5, 62], [-1, 62]], [2, 0, 1, -1], 1), [mBrick, mCream, mGran]); }
    const gates = GATE_AT.map(([x, z]) => sNear(FAC, x, z));
    const nearGate = (s, pad) => gates.some((g) => Math.abs(s - g) < pad);
    // window bays (photo 1: wide brick piers, tall paired two-storey windows above a pale precast arcade at street level)
    const PITCH = low ? 56 : 28;
    for (let s = 14; s < FAC.L - 14; s += PITCH) {
      if (nearGate(s, 44)) continue;
      const fr = frameAt(FAC, s);
      put(glassB, fr, 0, 27, 0.5, PITCH - 11, 30, 1);                         // ground arcade opening (recess)
      put(creamB, fr, PITCH / 2, 24, 1.1, 6, 48, 2.6);                         // pale precast pier, base to the string course
      if (low) put(glassB, fr, 0, 73, 0.5, 12, 40, 1);
      else for (const k of [-5.2, 5.2]) { put(glassB, fr, k, 73, 0.5, 4.4, 40, 1); put(creamB, fr, k, 73, 0.7, 5.2, 1, 0.8); put(creamB, fr, k, 93.5, 0.7, 5.8, 1.4, 1); }
      if (!low) put(diaB, fr, 0, 105, 0.6, 5, 5, 0.6);                          // black-brick diamond in the parapet band
    }

    // ======================================================================================================
    // 2. ROOF BAND: the copper-green roof over the upper concourse, 34 ft wide, rising from the cornice to the
    //    ridge at 134 ft above the field (MLB.com), with columns and ribs
    // ======================================================================================================
    {
      const roof = (poly) => {
        const B = resample(poly, low ? 90 : 60);
        // outer eave at the cornice, short steep mansard face, then a low pitch to the inner edge at the ridge height
        ctx.add(sweepSolid(B.pts, B.nr, () => [[-BAND, RIDGE - 3], [-BAND, RIDGE], [3, H - 1], [3, H - 5]], [0, 0, 0, 0, 0, 0], 0), [mCopper]);
        ctx.add(sweepSolid(B.pts, B.nr, () => [[-BAND - 0.5, RIDGE - 8], [-BAND - 0.5, RIDGE - 3.6], [-BAND + 1.6, RIDGE - 3.6], [-BAND + 1.6, RIDGE - 8]], [0, 0, 0, 0], 0), [mSteel]);   // inner steel fascia
      };
      roof(FACADE_PTS);
      const step = low ? 48 : 24;
      for (let s = step / 2; s < FAC.L - 4; s += step) {
        const fr = frameAt(FAC, s);
        const [ix, iz] = loc(fr, 0, -BAND + 1), [ox, oz] = loc(fr, 0, -6);
        colB.push(beam([ix, 81, iz], [ix, RIDGE - 4, iz], 1.4));                    // column from the terrace concourse (81 ft) up
        if (!low) steelB.push(beam([ix, RIDGE - 4, iz], [ox, H - 4, oz], 0.9), beam([ix, RIDGE - 8, iz], [ox, H - 4, oz], 0.7));   // rib under the roof
      }
    }

    // ======================================================================================================
    // 3. GATES, pavilions, light towers
    // ======================================================================================================
    // entrance gates (photo 2): brick pylons with cream caps, a dark steel truss canopy, iron fence panels between
    gates.forEach((gs, gi) => {
      const fr = frameAt(FAC, gs);
      for (const sx of [-1, 1]) { put(brickB, fr, sx * 20, 34, 3, 9, 68, 8); put(creamB, fr, sx * 20, 69, 3, 10.5, 2.4, 9.4); }
      put(brickB, fr, 0, 80, 2, 49, 36, 5);                               // brick gatehouse mass above the opening
      put(creamB, fr, 0, 99.5, 2.5, 51, 3, 7);
      put(glassB, fr, 0, 38, 5.2, 28, 40, 1);                             // opening
      put(steelB, fr, 0, 52, 11, 52, 1.6, 16);                            // canopy slab
      if (!low) for (const k of [-24, -12, 0, 12, 24]) steelB.push(beam(loc3(fr, k, 52, 3), loc3(fr, k, 56.5, 19), 0.8));   // canopy trusses
      if (!low) for (const k of [-8, 8]) put(glassB, fr, k, 80, 4.8, 6, 20, 1);
      put(capP, fr, 0, H + 3, 2.5, 52, 4, 8);
    });
    // home-side pavilion row (z 230..280) and the 3B-diagonal pavilion
    for (const [x, w, dark] of HOME_PAV) {
      creamB.push(mat4(x, 19, 253, w, 38, 46)); (dark ? steelB : capP).push(mat4(x, 40, 253, w + 2, 3, 48));
      if (!low) glassB.push(mat4(x, 20, 276.6, w * 0.6, 12, 1));
    }
    creamB.push(mat4(-162, 17, 224, 44, 34, 44)); capP.push(mat4(-162, 36, 224, 46, 3, 46));
    // outside buildings west of the left leg (cream roofs)
    for (const [x, z, w, d] of [[-348, -126, 44, 47], [-350, -78, 53, 44], [-351, -21, 56, 42], [-375, 38, 54, 46]]) { creamB.push(mat4(x, 15, z, w, 30, d)); }
    // light towers: brick shaft, precast cap, steel lattice mast, lamp bank facing the field
    TOWERS.forEach(([tx, tz]) => {
      const dx = -tx, dz = -150 - tz, dl = Math.hypot(dx, dz), fx = dx / dl, fz = dz / dl;   // facing the field
      // brick pylon base to 70 ft (the towers frame the gates), then an open four-leg steel lattice to 165 ft (photos 2, 3, 5, 6)
      brickB.push(mat4(tx, 35, tz, 15, 70, 15)); creamB.push(mat4(tx, 71, tz, 17.5, 3, 17.5), mat4(tx, 30, tz, 16.4, 2, 16.4));
      const hw0 = 6.5, hw1 = 4.5, y0 = 73;
      const legAt = (sx, sz, y) => { const k = (y - y0) / (TW_H - 2 - y0), w = hw0 + (hw1 - hw0) * k; return [tx + sx * w, y, tz + sz * w]; };
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) steelB.push(beam(legAt(sx, sz, y0), legAt(sx, sz, TW_H - 2), 1.3));
      const lv = low ? [y0, 118, 163] : [y0, 91, 109, 127, 145, 163];
      for (let i = 0; i < lv.length; i++) {
        const y = lv[i], w = hw0 + (hw1 - hw0) * ((y - y0) / (TW_H - 2 - y0));
        steelB.push(mat4(tx, y, tz - w, 2 * w, 0.9, 0.9), mat4(tx, y, tz + w, 2 * w, 0.9, 0.9), mat4(tx - w, y, tz, 0.9, 0.9, 2 * w), mat4(tx + w, y, tz, 0.9, 0.9, 2 * w));
        if (!low && i < lv.length - 1 && i % 2 === 0) { creamB.push(mat4(tx, y + 0.6, tz, 2 * w + 3, 0.5, 2 * w + 3)); }          // service platform
        if (i < lv.length - 1) { const y1 = lv[i + 1], w1 = hw0 + (hw1 - hw0) * ((y1 - y0) / (TW_H - 2 - y0));
          for (const [sx, sz] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const tz2 = sx ? 1 : 0; steelB.push(beam([tx + sx * w + (tz2 ? 0 : -w), y, tz + sz * w + (tz2 ? -w : 0)], [tx + sx * w1 + (tz2 ? 0 : w1), y1, tz + sz * w1 + (tz2 ? w1 : 0)], 0.5)); } }
      }
      const ry = Math.atan2(fx, fz), hx = tx + fx * 3.5, hz = tz + fz * 3.5;
      steelB.push(mat4(hx, TW_H + 3, hz, 20, 14, 2.2, ry));
      for (let r = 0; r < 3; r++) for (let k = -2; k <= 2; k++) {
        if (low && k % 2) continue;
        lampB.push(mat4(hx + fx * 1.6 + fz * k * 3.6, TW_H - 1.2 + r * 4.2, hz + fz * 1.6 - fx * k * 3.6, 2.3, 2.3, 0.4, ry));
      }
    });
    // plain name sign above the home pavilions
    {
      const fr = frameAt(FAC, sNear(FAC, 0, 229));
      const tex = textTexture((g, w, h) => {
        g.fillStyle = '#2a2220'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d8ccab'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
        g.fillStyle = '#d8ccab'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 76px Georgia, serif'; g.fillText('CITIZENS BANK PARK', w / 2, h / 2 + 3);
      }, 1024, 160);
      const sgn = ctx.add(new THREE.PlaneGeometry(52, 8.1), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
      const [x, z] = loc(fr, 0, 5.4); sgn.position.set(x, 84, z); sgn.rotation.y = fr.ry;
    }

    // ======================================================================================================
    // 4. OUTFIELD: batter's eye, Ashburn Alley promenade, bullpens, left-field block with the board
    // ======================================================================================================
    {
      // batter's eye: three overlapping brick walls, x -33..55
      [[-18, 36, 30, 36, 6], [10, 42, 34, 44, 18], [38, 32, 32, 34, 28]].forEach(([x, h, w, dep, out], k) => {
        const z = -(402 + out + dep / 2) + 2;
        const b = ctx.add(new THREE.BoxGeometry(w, h, dep), k === 1 ? mBrickDk : mBrick); b.position.set(x, h / 2, z);
        if (!low) { const c = ctx.add(new THREE.BoxGeometry(w + 2, 2, dep + 2), mCream); c.position.set(x, h + 1, z); }
      });
      // Ashburn Alley: brick promenade behind the wall, concession row on its far side
      const prom = ctx.add(new THREE.PlaneGeometry(380, 70).rotateX(-Math.PI / 2), mat('pavers', '#a56b57')); prom.position.set(10, 0.25, -470);
      const stall = [], roofs = [];
      for (let x = -150; x <= 190; x += low ? 68 : 34) { stall.push(mat4(x, 8, -508, 26, 16, 14)); roofs.push(mat4(x, 17, -508, 30, 2, 18)); }
      inst(mCream, stall); if (!low) inst(mCopper, roofs);
      if (!low) {
        const poles = [], heads = [];
        for (let x = -140; x <= 190; x += 40) { poles.push(beam([x, 0, -440], [x, 22, -440], 0.7)); heads.push(mat4(x, 23, -440, 2.2, 1.2, 2.2)); }
        inst(mSteel, poles); inst(mLamp, heads);
      }
      // flagpoles on the roof of the centre-field concession block (photo 5): six poles with plain solid-colour flags (position estimated)
      if (!low) {
        const poleB = [], flagB = [];
        for (let k = 0; k < 6; k++) {
          const x = 22 + k * 15, z = -503, base = 18;
          poleB.push(mat4(x, base + 22, z, 0.7, 44, 0.7)); flagB.push(mat4(x + 4.5, base + 40, z, 9, 5.6, 1));
        }
        inst(mSteel, poleB);
        const fm = inst(new THREE.MeshLambertMaterial({ color: '#ffffff', side: THREE.DoubleSide }), flagB, new THREE.PlaneGeometry(1, 1));
        const cols = ['#8c3a35', '#d8ccab', '#3d5a80', '#6f8f72', '#c19a4a', '#d8ccab'];
        cols.forEach((c, i) => fm.setColorAt(i, new THREE.Color(c))); fm.instanceColor.needsUpdate = true;
      }
      // bullpens behind the right-centre wall: turf and dirt strips with a low fence
      const bp = ctx.add(new THREE.PlaneGeometry(90, 50).rotateX(-Math.PI / 2), mat('grass', '#3f5f40')); bp.position.set(111, 0.3, -419);
      if (!low) { const bd = ctx.add(new THREE.PlaneGeometry(90, 8).rotateX(-Math.PI / 2), mat('gravel', '#8b6a4d')); bd.position.set(111, 0.4, -437); }
      if (!low) { const fence = ctx.add(new THREE.BoxGeometry(92, 6, 1), mCopper); fence.position.set(111, 3, -393); }
      // left-field block (roofed upper stand behind the LF seats) with the blank board on top
      const sh = new THREE.Shape(); LF_BLOCK.forEach(([x, z], i) => (i ? sh.lineTo(x, -z) : sh.moveTo(x, -z)));
      const blk = ctx.add(new THREE.ExtrudeGeometry(sh, { depth: 54, bevelEnabled: false }).rotateX(-Math.PI / 2), [mBrick, mBrick]);
      const roofLF = ctx.add(new THREE.ExtrudeGeometry(sh, { depth: 3, bevelEnabled: false }).rotateX(-Math.PI / 2), mSteel); roofLF.position.y = 54;
      // ---- main video board 152 x 86 ft, bottom 57.25, top 143.25 ft (the "143 ft 3 in" steel top, MLB.com). Local +z faces home plate.
      const mid = [-187, -376], bw = 152, bh = 86, yb = 57.25, yt = yb + bh;
      const g = new THREE.Group(); g.position.set(mid[0] + 8, 0, mid[1] - 8); g.lookAt(0, 0, 0); G.add(g);
      const gridTex = textTexture((c, w, h) => {      // blank dark face with a plain module grid
        c.fillStyle = '#1b2327'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2b363b'; c.lineWidth = 2;
        for (let i = 0; i <= 38; i++) { c.beginPath(); c.moveTo(i * w / 38, 0); c.lineTo(i * w / 38, h); c.stroke(); }
        for (let j = 0; j <= 22; j++) { c.beginPath(); c.moveTo(0, j * h / 22); c.lineTo(w, j * h / 22); c.stroke(); }
      }, 512, 300);
      const panel = ctx.add(new THREE.BoxGeometry(bw, bh, 5), [mSteel, mSteel, mSteel, mSteel, new THREE.MeshBasicMaterial({ map: gridTex }), mSteel], g); panel.position.set(0, yb + bh / 2, 0);
      const gl = [], gs = [];                       // girders/struts (steel) and rails, local to g
      const bx = (x, y, z, sx, sy, sz) => mat4(x, y, z, sx, sy, sz);
      gl.push(bx(0, yt + 1.5, 1.5, bw + 6, 3, 3), bx(0, yb - 1.5, 1.5, bw + 6, 3, 3), bx(-bw / 2 - 1.5, yb + bh / 2, 1.5, 3, bh, 3), bx(bw / 2 + 1.5, yb + bh / 2, 1.5, 3, bh, 3));
      const colX = [-66, -22, 22, 66];
      for (const x of colX) {
        gl.push(bx(x, (54 + yt) / 2, -7, 4, yt - 54, 4));
        gs.push(beam([x, yt - 4, -7], [x, 56, -62], 2.2), beam([x - 5, yt - 4, -7], [x - 5, 56, -62], 1.2));
      }
      for (const y of [yb + 4, yb + bh / 2, yt - 6]) gl.push(bx(0, y, -7, bw, 3, 3));
      if (!low) for (let k = 0; k < colX.length - 1; k++) for (const [y0, y1] of [[yb + 4, yb + bh / 2], [yb + bh / 2, yt - 6]]) {
        gs.push(beam([colX[k], y0, -9], [colX[k + 1], y1, -9], 0.9), beam([colX[k + 1], y0, -9], [colX[k], y1, -9], 0.9));
      }
      const walks = [];
      for (const [y, z] of [[yb - 3.2, 5], [yt + 3.2, 5]]) {
        walks.push(bx(0, y, z, bw + 10, 0.8, 9)); gl.push(bx(0, y + 3.6, z + 4.4, bw + 10, 0.5, 0.5));
        if (!low) for (let x = -bw / 2 - 4; x <= bw / 2 + 4; x += 12) gs.push(bx(x, y + 1.9, z + 4.4, 0.5, 3.4, 0.5));
      }
      for (const sx of [-1, 1]) gs.push(bx(sx * (bw / 2 + 4.5), (54 + yt) / 2, -2, 1, yt - 54, 1));
      if (!low) for (const x of [-60, -20, 20, 60]) gs.push(beam([x, 55, -6], [x, yb - 3, 5], 1.4));
      // lattice tower on the centre-field end of the board (photos 4, 5, 7): four legs, rings, X braces, lamp bank on top
      {
        const tx = bw / 2 + 16, tz = -10, w0 = 11, w1 = 8, y0 = 54, y1 = 168, W = (y) => w0 + (w1 - w0) * (y - y0) / (y1 - y0);
        for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) gs.push(beam([tx + sx * w0, y0, tz + sz * w0], [tx + sx * w1, y1, tz + sz * w1], 2));
        const lv = low ? [y0, 100, 140, y1] : [y0, 72, 90, 108, 126, 144, y1];
        for (let i = 0; i < lv.length; i++) {
          const y = lv[i], w = W(y);
          gl.push(bx(tx, y, tz - w, 2 * w, 1, 1), bx(tx, y, tz + w, 2 * w, 1, 1), bx(tx - w, y, tz, 1, 1, 2 * w), bx(tx + w, y, tz, 1, 1, 2 * w));
          if (i < lv.length - 1) { const yy = lv[i + 1], w2 = W(yy);
            gs.push(beam([tx - w, y, tz - w], [tx + w2, yy, tz - w2], 0.7), beam([tx + w, y, tz - w], [tx - w2, yy, tz - w2], 0.7), beam([tx - w, y, tz + w], [tx + w2, yy, tz + w2], 0.7), beam([tx + w, y, tz + w], [tx - w2, yy, tz + w2], 0.7)); }
        }
        walks.push(bx(tx, 144 + 0.6, tz, 2 * W(144) + 4, 0.8, 2 * W(144) + 4));
        gl.push(bx(tx, y1 + 7, tz + w1 + 1.5, 30, 18, 2.5));                       // lamp frame
        const lamps = [];
        for (let r = 0; r < 4; r++) for (let k = -3; k <= 3; k++) { if (low && (k + r) % 2) continue; lamps.push(bx(tx + k * 3.9, y1 + 1.5 + r * 4.2, tz + w1 + 3, 3, 3, 0.5)); }
        inst2(g, mLamp, lamps);
        // connecting catwalk from the tower to the board's back girder
        gl.push(bx((tx + bw / 2) / 2, yb + 30, -8, tx - bw / 2, 1.2, 2.5));
      }
      // secondary ribbon board under the main face (blank dark strip, 110 x 7)
      if (!low) { const rib = ctx.add(new THREE.BoxGeometry(110, 7, 3), [mSteel, mSteel, mSteel, mSteel, basic('#202a2e'), mSteel], g); rib.position.set(-8, 50.2, 0.5); }
      inst2(g, mSteel, gl); inst2(g, mSteel, gs); inst2(g, mat('concrete', '#6a665e'), walks);
    }
    // RF terrace: three stepped tiers (about 130 ft deep). The end next to the bullpens is cut flush (normals swing to +x).
    {
      const [p, n0, dg] = tools.span(13.5, 45), n = n0.map((q, i) => { const w = clamp(1 - i / 5, 0, 1), x = q[0] * (1 - w) + w, z = q[1] * (1 - w), l = Math.hypot(x, z); return [x / l, z / l]; });
      const tiers = (i) => {
        const hw = wallH(spec, dg[i]), pts = [[1.2, 0], [1.2, hw + 3], [4, hw + 3]]; let d = 4, h = hw + 3;
        for (let k = 0; k < 3; k++) { d += 40; h += 0.36 * 40; pts.push([d, h]); if (k < 2) { pts.push([d, h + 6], [d + 4, h + 6]); d += 4; h += 6; } }
        pts.push([d, 0]); return pts;
      };
      ctx.add(sweepSolid(p, n, tiers, [0, 2, 1, 3, 2, 1, 3, 2, 1, 3, -1], 3), ctx.M);
    }
    // secondary boards: out-of-town boards on the right-field wall (blank grid) and baseline message boards on the suite fascia
    {
      const oot = textTexture((c, w, h) => {
        c.fillStyle = '#1d2a22'; c.fillRect(0, 0, w, h); c.strokeStyle = '#33473a'; c.lineWidth = 2;
        for (let i = 0; i <= 14; i++) { c.beginPath(); c.moveTo(i * w / 14, 0); c.lineTo(i * w / 14, h); c.stroke(); }
        for (let j = 0; j <= 5; j++) { c.beginPath(); c.moveTo(0, j * h / 5); c.lineTo(w, j * h / 5); c.stroke(); }
      }, 448, 160);
      const mOot = new THREE.MeshBasicMaterial({ map: oot });
      for (const [dg, w, h] of low ? [[30, 40, 9]] : [[30, 40, 9], [38, 22, 5]]) {
        const q = tools.wallAt(dg, 0, 0), hw = wallH(spec, dg), yc = Math.max(hw - h / 2 - 0.8, h / 2 + 0.5);
        const b = ctx.add(new THREE.PlaneGeometry(w, h), mOot); b.position.set(q.x, yc, q.z);
        b.lookAt(0, yc, 0); b.translateZ(0.6);
      }
      if (!low) for (const t of [0.3, 0.7]) {
        const i = Math.round(t * ctx.dims.N1), pt = ctx.paths.bPts[i], nn = ctx.paths.bN[i], dd = ctx.dims.deckAt;
        const d = dd.dL(i) + 0.5, y = dd.lowTop(i) + 2.5;
        const b = ctx.add(new THREE.BoxGeometry(34, 3.2, 0.8), basic('#1d2327'));
        b.position.set(pt[0] + nn[0] * d, y, pt[1] + nn[1] * d); b.lookAt(pt[0] + nn[0] * (d + 10), y, pt[1] + nn[1] * (d + 10));
      }
    }

    inst(mBrick, brickB); inst(mCream, creamB); inst(mGlass, glassB);
    inst(basic(black), diaB, new THREE.BoxGeometry(1, 1, 1).rotateZ(Math.PI / 4)); inst(mCopper, capP);
    inst(mSteel, steelB); inst(mSteel, colB); inst(mLamp, lampB);

    surroundings(ctx);

    // ======================================================================================================
    // 5. Views
    // ======================================================================================================
    const gf = frameAt(FAC, gates[1]), gp = loc(gf, 0, 330), gl = loc(gf, 0, 0);
    views.gate = { pos: [gp[0], 36, gp[1]], look: [gl[0], 60, gl[1]], label: 'Gate & Towers' };
    const hf = frameAt(FAC, sNear(FAC, 0, 229)), hp = loc(hf, 120, 190), hl = loc(hf, 0, 0);
    views.facade = { pos: [hp[0], 70, hp[1]], look: [hl[0], 50, hl[1]], label: 'Brick Facade', orbit: true };
    views.district = { pos: [-350, 950, 1650], look: [0, 30, -250], orbit: true, label: 'Neighborhood' };   // from the south: park, Pattison Avenue, lots, skyline behind
    views.plaza = { pos: [-420, 14, 395], look: [-60, 45, 215], label: 'Pattison Ave' };
    views.alley = { pos: [20, 30, -330], look: [20, 18, -470], label: 'Ashburn Alley' };
    views.center = { pos: [0, 14, -250], look: [0, 55, 120], label: 'Center Field' };
    for (const v of ['gate', 'facade', 'alley', 'plaza']) views[v].dir = new THREE.Vector3(...views[v].look).sub(new THREE.Vector3(...views[v].pos)).normalize();
  },
};

// ======================================================================================================
// LEVEL 5 A: surroundings (South Philadelphia Sports Complex), traced from the wide sheet (wide_survey.png)
// ======================================================================================================
const rectP = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const ellipseP = (cx, cz, a, b, n = 22) => Array.from({ length: n }, (_, i) => [cx + a * Math.cos((i / n) * 6.2832), cz + b * Math.sin((i / n) * 6.2832)]);
function surroundings(ctx) {
  const { THREE } = ctx, E = ctx.tools.env, low = ctx.lod === 'low';
  E.ground(2500, { color: '#6f6e6a' });
  E.config({ cars: 0.4, traffic: 0.12 });

  // ---- ground areas: plaza ring round the park, parking lots (stripes along the long edge), lawns, gravel
  E.area([[-480, -545], [560, -540], [560, 320], [-480, 300]], 'plaza', { color: '#b9a58f', y: -2.35 });
  E.area([[230, 215], [300, 205], [370, 245], [370, 300], [300, 340], [230, 300]], 'pavers', { color: '#a8654f', y: -2.25 });   // round brick plaza at the 1B gate
  const lots = [
    // north-west
    [[-1160, -1060], [-560, -1050], [-555, -690], [-1160, -700]], [[-440, -1040], [-50, -1040], [-45, -690], [-440, -695]],
    [[-1000, -1500], [-545, -1500], [-545, -1145], [-1000, -1160]], [[-440, -1500], [-60, -1500], [-60, -1145], [-440, -1145]],
    [[-930, -560], [-560, -550], [-555, -290], [-930, -300]], [[-930, -265], [-560, -255], [-555, 80], [-930, 80]],
    [[-1500, -570], [-1040, -565], [-1040, 150], [-1500, 150]],
    // north-east
    [[80, -1090], [640, -1090], [640, -690], [330, -690], [330, -840], [80, -840]], [[730, -1450], [850, -1450], [850, -920], [730, -920]],
    [[960, -1250], [1290, -1250], [1290, -880], [960, -880]], [[730, -870], [960, -870], [960, -680], [730, -680]],
    [[710, -380], [1240, -380], [1240, -110], [710, -110]], [[710, -90], [1240, -90], [1240, 380], [700, 380]], [[1340, -380], [1580, -380], [1580, 360], [1340, 360]],
    [[420, 60], [545, 60], [545, 200], [420, 200]],
    // south of Pattison Avenue
    [[-1500, 520], [-1040, 520], [-1040, 800], [-1500, 800]], [[-1500, 900], [-1040, 900], [-1040, 1300], [-1500, 1300]],
    [[-790, 680], [-610, 680], [-610, 880], [-790, 880]], [[-980, 1000], [-620, 1000], [-600, 1450], [-975, 1450]],
    [[-350, 500], [-5, 500], [-5, 1000], [-350, 1000]], [[85, 500], [520, 500], [520, 1000], [85, 1000]], [[85, 1010], [500, 1010], [500, 1400], [95, 1400]],
    [[650, 520], [1210, 520], [1210, 770], [650, 770]], [[640, 850], [1160, 850], [1160, 1140], [640, 1140]], [[1330, 520], [1600, 520], [1600, 1000], [1340, 1000]],
    [[1380, 1010], [1600, 1010], [1600, 1300], [1400, 1300]],
  ];
  for (const p of lots) {   // game-day fill for lots near the park, less for far ones
    const cx = p.reduce((a, q) => a + q[0], 0) / p.length, cz = p.reduce((a, q) => a + q[1], 0) / p.length, dd = Math.hypot(cx, cz);
    E.area(p, 'parking', { color: '#55565a', stripes: !low, cars: dd < 900 ? 0.7 : dd < 1400 ? 0.45 : 0.2 });
  }
  E.area(rectP(60, -840, 330, -650), 'gravel', { color: '#7a5e48' });                                  // dirt yard north of the park
  E.area(rectP(140, -1400, 620, -1120), 'plaza', { color: '#cdbf9e' });                                // pale paved lot
  E.area(rectP(1000, -1240, 1290, -880), 'gravel', { color: '#cfc4a6' });
  E.area([[-500, 1160], [20, 1160], [40, 1400], [-500, 1400]], 'gravel', { color: '#c8b995' });          // gravel tailgate lot
  E.area(rectP(640, 775, 1170, 845), 'pavers', { color: '#c9b99c' });
  E.area(rectP(1080, -520, 1260, -400), 'lawn', { color: '#6b8456' });
  // lawns (west park wedge, strips south-west, FDR-style park lawn at the south-west corner, ball field at the north-east)
  E.area([[-1350, -1540], [-1150, -1520], [-1180, -950], [-1500, -930], [-1500, -1060], [-1420, -1200]], 'lawn', { color: '#58744a' });
  E.area(rectP(-1500, 390, -1035, 495), 'lawn', { color: '#6a8454' });
  E.area(rectP(-1500, 820, -1035, 885), 'lawn', { color: '#6a8454' });
  E.area(rectP(-1500, 1290, -1040, 1500), 'lawn', { color: '#58744a' });
  E.area([[-990, 1500], [-620, 1500], [-620, 1700], [-990, 1700]], 'lawn', { color: '#58744a' });
  E.area(rectP(1500, -1740, 1990, -1560), 'lawn', { color: '#6b8456' });
  E.area([[1690, -1690], [1740, -1650], [1690, -1610], [1640, -1650]], 'gravel', { color: '#b79870' });   // ball-field infield
  // Xfinity Live block plaza and lawn
  E.area(rectP(-960, 600, -800, 880), 'pavers', { color: '#a9674f' });
  E.area(rectP(-940, 700, -830, 800), 'lawn', { color: '#58744a' });

  // ---- streets (centre lines traced from the sheet; widths from the roadway edges)
  const pattison = [[-1950, 205], [-1500, 260], [-500, 320], [100, 392], [600, 418], [920, 462], [1600, 475], [2000, 482]];
  const ns11 = [[-505, -1600], [-500, -1000], [-490, 0], [-510, 320], [-550, 700], [-590, 1500]];
  const nsBig = [[705, -1600], [690, -1500], [670, -600], [640, 100], [600, 700], [540, 1400]];
  const nsE = [[1400, -1600], [1370, -1500], [1300, 100], [1250, 480]];
  const n1 = [[-1950, -712], [-1500, -690], [-500, -637], [30, -590], [690, -548]];
  const n2 = [[-1170, -1130], [-800, -1110], [-500, -1100], [-20, -1090]];
  const ns30 = [[40, -1600], [30, -1100], [30, -640]];
  const nsW = [[-1015, 330], [-1015, 1500]], ns45 = [[60, 470], [60, 1500]];
  E.road(pattison, 84, { lanes: 6, sidewalk: 14, y: -1.94, traffic: 0.15 });
  E.road(nsBig, 76, { lanes: 6, sidewalk: 12, y: -1.96, traffic: 0.15 });
  E.road(nsE, 70, { lanes: 4, sidewalk: 10, y: -1.97 });
  E.road(ns11, 62, { lanes: 4, sidewalk: 12, y: -1.98 });
  E.road(n1, 56, { lanes: 4, sidewalk: 12, y: -1.99 });
  E.road(n2, 40, { lanes: 3, sidewalk: 12, y: -2.0, oneWay: true });
  E.road(ns30, 54, { lanes: 4, sidewalk: 12, y: -2.0 });
  E.road(nsW, 40, { lanes: 2, sidewalk: 10, y: -2.0 });
  E.road(ns45, 40, { lanes: 2, sidewalk: 8, y: -2.0 });
  // elevated highway (I-95 approach) across the north-east corner of the sheet, on piers
  E.viaduct([[1250, -1700], [1650, -1560], [2150, -1400]], 78, 26, { lanes: 6 });

  // ---- buildings (footprints traced; heights estimated from shadow length, ratio about 0.8 calibrated on the 134 ft roof band, floors and photos)
  const B = [];
  const add = (poly, h, o = {}) => B.push({ poly, height: h, ...o });
  // Xfinity Live block: octagonal white-roofed mass with a lower annex, kiosk
  add([[-860, 470], [-820, 415], [-740, 405], [-660, 420], [-625, 480], [-640, 560], [-690, 620], [-770, 625], [-840, 590], [-865, 540]], 46, { style: 'retail', color: '#d9d4c6', roof: 'flat' });
  add(rectP(-715, 395, -650, 420), 20, { style: 'retail', color: '#c9c2b0' });
  add(rectP(-620, 560, -575, 625), 14, { style: 'retail', color: '#d3cdbc' });
  add(rectP(-775, 830, -715, 855), 12, { style: 'retail', color: '#c8c1af' });
  // buildings along the park's east side
  add([[365, -480], [470, -482], [472, -362], [368, -360]], 34, { style: 'office', color: '#d4cdbb' });
  add([[375, -420], [470, -422], [472, -262], [378, -258]], 28, { style: 'warehouse', color: '#b98f78' });
  add([[440, -270], [540, -272], [542, -20], [445, -18]], 30, { style: 'office', color: '#d8d2c2' });
  add([[860, -550], [1070, -552], [1072, -420], [865, -418]], 22, { style: 'warehouse', color: '#c6c0ae', roofColor: '#8aa08a' });   // green-roofed warehouse
  // north-east office park (stepped, tallest wing the narrow one)
  add([[860, -1500], [1115, -1505], [1118, -1290], [865, -1285]], 56, { style: 'office' });
  add([[860, -1290], [945, -1292], [948, -905], [865, -903]], 84, { style: 'office' });
  add([[205, -1470], [300, -1470], [300, -1400], [205, -1400]], 30, { style: 'office' });
  // east and south warehouses / distribution sheds
  add([[1620, -1310], [1960, -1330], [1960, -800], [1630, -800]], 40, { style: 'industrial', color: '#d3cebf' });
  add([[1600, -640], [1960, -650], [1960, -130], [1630, -130]], 36, { style: 'industrial', color: '#d6d1c3' });
  add([[1620, -795], [1960, -795], [1960, -655], [1630, -655]], 24, { style: 'industrial', color: '#8a8a86' });
  add([[640, 1160], [1160, 1155], [1160, 1340], [650, 1335]], 36, { style: 'warehouse' });
  // north-west row houses
  for (const [x0, z0, x1, z1] of [[-1470, -1420, -1432, -1200], [-1392, -1425, -1352, -1215], [-1340, -1440, -1305, -1250], [-1470, -1100, -1330, -1055]])
    add(rectP(x0, z0, x1, z1), 32, { style: 'rowhouse' });
  // sports complex: arena and football stadium as simple massing (only their north edges are inside the sheet)
  add(ellipseP(-80, 1720, 470, 420), 118, { mat: 'windows', color: '#aeb3b3', floor: 20, base: { mat: 'precast', height: 30, color: '#c9c4b6' } });
  add(ellipseP(-1560, 1880, 430, 370), 132, { mat: 'precast', color: '#bdb8ac' });
  // Center City skyline, far to the north, compressed to 2,400 ft and 1:2 height (stylised, not to scale)
  const sky = [[-430, 70, 300], [-340, 60, 230], [-250, 76, 360], [-150, 64, 270], [-40, 82, 560], [70, 64, 330], [160, 70, 420], [260, 60, 250], [360, 76, 300], [470, 66, 220], [-540, 60, 180], [560, 64, 200]];
  sky.forEach(([x, w, h], i) => add(rectP(x - w / 2, -2380 - w / 2 - (i % 3) * 40, x + w / 2, -2380 + w / 2 - (i % 3) * 40), h, { style: 'office', color: ['#b5b8b6', '#a8aeb0', '#c0bcae'][i % 3] }));
  E.buildings(B);

  // ---- solar-canopy parking rows south of Pattison Avenue: two groups of eight rows on thin posts
  {
    const slabs = [], posts = [], tmp = new THREE.Object3D(), mk = (x, y, z, sx, sy, sz) => { tmp.position.set(x, y, z); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    for (const [x0, x1] of [[-335, -20], [170, 490]]) for (let i = 0; i < 8; i++) {
      const z = 560 + i * 60, cx = (x0 + x1) / 2;
      slabs.push(mk(cx, 15, z, x1 - x0, 1.6, 33));
      if (!low) for (let x = x0 + 8; x < x1; x += 52) posts.push(mk(x, 7, z - 13, 0.9, 14, 0.9), mk(x, 7, z + 13, 0.9, 14, 0.9));
    }
    if (!low) {
    const sm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), ctx.mat('metalRoof', '#9aa5a8', { scale: 1.5 }), slabs.length);
    slabs.forEach((m, i) => sm.setMatrixAt(i, m)); ctx.parts.surroundings.add(sm);
    if (posts.length) { const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), ctx.mat('steel', '#5a6064'), posts.length); posts.forEach((m, i) => pm.setMatrixAt(i, m)); ctx.parts.surroundings.add(pm); }
    }
  }

  // ---- trees and lamps (nothing on phones)
  const off = (pts, d) => pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [p[0] - dz / l * d, p[1] + dx / l * d]; });
  if (!low) {
    for (const [pts, d] of [[ns11, 50], [ns11, -50], [pattison, 58], [pattison, -58], [n1, 44], [n1, -44], [nsBig, -52], [ns30, 42], [ns30, -42], [nsW, 36], [ns45, 34], [ns45, -34]])
      E.treeRow(off(pts, d), 44, { size: 0.9, seed: Math.round(d) + 7 });
    E.treeRow(n2, 40, { offset: 0, size: 0.85, seed: 3 });
    E.treeRow([[-340, 40], [-312, 255], [-120, 266]], 34, { size: 1.0, seed: 11 });
    E.treeRow([[290, 262], [440, 180], [470, 30]], 36, { size: 1.0, seed: 12 });
    E.treeRow([[-770, 700], [-770, 860]], 24, { size: 0.9, seed: 5 });
    E.trees([[-1380, -1450], [-1300, -1380], [-1250, -1300], [-1330, -1200], [-1410, -1120], [-1260, -1100], [-1200, -1220], [-1440, -1000], [-1330, -980], [-1250, -1020], [-1220, -1400], [-1380, -1280],
      [-1420, 1340], [-1330, 1380], [-1250, 1330], [-1160, 1400], [-1080, 1350], [-1380, 1450], [-1260, 1470], [-1120, 1460], [-880, 1560], [-800, 1620], [-700, 1560], [-900, 1660],
      [1620, -1640], [1560, -1600], [1800, -1600], [1900, -1650], [1830, -1700]], { kind: 'deciduous', size: 1.1, seed: 9 });
    E.lamps(off(pattison, 46).filter((p, i) => i % 1 === 0), { height: 30 });
    E.lamps(off(ns11, -40), { height: 28 }); E.lamps(off(nsBig, 46), { height: 30 });
  }
}
