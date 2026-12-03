// Detail module: Dodger Stadium, Los Angeles Dodgers (opened 1962). Units: feet.
// Level 4 (photographs, heights, seating shape, boards). Sources: satellite sheet survey.png (1.1 px/ft, home = origin),
// photographs photo1..7 in refs/LAD, text (mlb.com DodgerVision page, walteromalley.com construction facts).
//
// MEASURED FROM THE SHEET (survey.png, ~+/-8 ft):
//  - Outfield wall (outer edge of warning track): left pole (-236,-236) ... (0,-399); right side mirrored (right wall in shadow;
//    checked against photo3/photo4: the two pavilions, the two foul poles and the two boards are symmetric about the center line).
//  - Roof band outer edge: 29-point table OUT0 (right-field end around behind home to left-field end), roof 40-46 ft wide.
//    PARALLAX: the sheet is not ortho. Tall poles (board light towers) lean in the sheet by about 0.19 ft per ft of height,
//    away from a nadir point near (-300, 0). Roof edge (~110 ft up) therefore appears pushed outward; OUT0 is pulled back by
//    k = 0.044 toward N = (-300, 0) (OUT = (1-k) P + k N). This cuts the left/right asymmetry of the outline (rms 33 -> 19 ft).
//    The built roof/facade outline is the offset curve (deck back + 6 ft) of the symmetrized depth tables, so it is symmetric by construction.
//  - Seating depth, by sampling the sheet along normals of the foul-side front edge (left side, right side mirrored):
//    field boxes (dark) 0-35 ft, field level (yellow) 35-78, loge (orange) 78-94 -> lower deck 94 ft deep from z=-190 to behind
//    home, tapering to 80 ft at the poles. Reserve (teal) starts at 94. Roof outer edge is 165-175 ft from the front edge on the
//    sides and about 190 ft behind home (ray cast from the front edge to OUT); upper deck depth table UP_T = that minus the lower
//    deck minus 6 ft, symmetrized (the right side is in shadow).
//  - Boards: sheet slabs at (-165,-457) and (161,-458) (tops, 100 ft up), but photo3 puts them at about +/-195 ft laterally (pose scale
//    5-10% uncertain); built at +/-174 (21 degrees at 486 ft), a compromise; pavilions 6.5 to 37 degrees each side, batter's eye +/-6.5 deg; bullpens (-258,-318), (232,-318).
// MEASURED FROM PHOTOGRAPHS (heights) - method: camera pose solved from photo3 (daylight, from the top deck behind home):
//  home plate, mound, first and third base corners and the CF wall base fix a pinhole camera (focal 758 px, 800x600 image):
//  camera 104 ft above the field, 227 ft behind home plate, pitch 12 degrees. Then a vertical object at a known (x,z) gives its
//  height from its image row:
//  - back row of the top deck behind home: 104 ft (the camera seat), so the upper deck slope is 0.82 (36.5 ft at its front).
//  - outfield wall top 7 to 11 ft (check: posted 8 ft); pavilion top row 35 ft at 90 ft behind the wall (slope 0.30, was 0.42);
//    pavilion awning tops 40-44 ft; batter's eye screen top 56 ft (text says 30 ft screen: it stands on a base); eye camera
//    tower 71 ft; flagpole tops above 80 ft.
//  - boards: bottom 54-60 ft, top 97 ft (older 75 x 34 ft board = 40 px, scale check 0.85 ft/px agrees); light bank bottom
//    178 ft, top 196 ft, four poles about 21 ft apart, bank 86 ft wide x 15 ft deep. Current boards from text: 77.5 x 38 ft
//    hexagonal main screens with a 69 x 6 ft line-score board under each.
//  - roof edge = back row + about 14 ft (camera seat is under the roof); foul poles about 90 ft (photo4 scaled to the boards).
// FROM TEXT: five seating levels, eight banks of lights, pavilions of 3,000 seats, walls 4 ft (corners) and 8 ft (center).
// STILL ESTIMATED: facade bands and bay spacing (the real wall steps with the terraced parking lots; modeled flat from the
//  ground), roof edge height on the sides, club level split, deck slopes on the sides, light mast heights on the roof edge,
//  elevator tower, bullpen sizes, awning shapes, right-side bowl depth (shadow), foul pole height.
// LEVEL 5 (surroundings and materials). MEASURED: from wide.png / wide_survey.png (1.64 ft per px, pixel positions read from a 1932 px
//  preview of the sheet, about +/-40 ft): the arc lot east of the park, the terraced lots (as flat polygons), the north arc road, the inner
//  ring, the freeway on the east edge, residential streets and house rows (Chavez Ravine houses, NW and NE), palm rows (rows seen in the
//  sheet by their shadows) and tree belts, Elysian Park hills (height-field bumps), the apartments and pale roofed halls near the sheet edge.
//  ESTIMATED: all building heights (houses 11-16 ft, halls 22-55 ft; no usable shadow ratio on the lots), hill heights (40-120 ft), terrace
//  steps (lots are flat), road widths and lane counts, freeway deck heights, palm and tree heights. Downtown Los Angeles is about 1.2 miles
//  south-east; it is drawn at 2,400 ft with towers scaled to 0.38 so the angular size is right (heights 100-380 ft here). MATERIALS: facade
//  precast and concrete, roof band metalRoof, glass panels glass, masts/boards/poles steel, awnings metalRoof, bullpens grass; seat rows keep
//  their texture (roughness 1, no env reflection).
// LEVEL 6: lamp faces (boards' light banks, roof-edge banks) use the 'lamp' material; board faces stay unlit. Cars: game-day fill (70 %)
//  on the lots, none on the apron ring (it lay under the field and put cars on the grass); light traffic on roads. Terraces: lots 1, 2, 3, 8, 9
//  and 10 are raised 5 or 10 ft on concrete retaining walls (heights ESTIMATED, no terraces on phones). Houses, halls, apartments, retail
//  blocks and downtown towers use building styles instead of explicit materials. The Press Box view moved back into the upper deck (it sat in
//  a black wedge). Field direction 15.0 kept (not re-measured). Still estimated: terrace heights and which lots are raised, building styles.
const D2R = Math.PI / 180;
const SL = 0.30, SU = 0.82, RISE = 4.5, OVH = 0.5;      // lower slope, upper slope, club step, tiny overlap (avoids duplicate points)
// Lower deck (field + loge) depth by t (0 = right-field pole, 0.5 = home, 1 = left-field pole) and upper deck depth (symmetric).
const LOW_T = [[0, 80], [0.03, 84], [0.08, 90], [0.14, 93], [0.3, 94], [0.5, 95], [0.7, 94], [0.86, 93], [0.92, 90], [0.97, 84], [1, 80]];
const UP_T = [[0, 72], [0.045, 72], [0.091, 71], [0.136, 69], [0.182, 67], [0.227, 65], [0.273, 64], [0.318, 67], [0.364, 74], [0.409, 80], [0.455, 83],
  [0.5, 83], [0.545, 83], [0.591, 80], [0.636, 74], [0.682, 67], [0.727, 64], [0.773, 65], [0.818, 67], [0.864, 69], [0.909, 71], [0.955, 72], [1, 72]];
// Outer edge of the roof band as read from the sheet (right-field end -> behind home -> left-field end), then parallax-corrected.
const OUT0 = [[397, -390], [408, -348], [422, -271], [413, -218], [388, -156], [366, -106], [335, -58], [303, -12], [279, 30],
  [262, 68], [250, 107], [238, 146], [214, 188], [177, 223], [126, 247], [70, 253], [25, 251], [-40, 240], [-88, 222],
  [-133, 183], [-174, 146], [-219, 81], [-256, 32], [-301, -33], [-344, -87], [-373, -144], [-387, -222], [-393, -304], [-386, -357]];
const PK = 0.044, PN = [-300, 0];
const OUT = OUT0.map(([x, z]) => [(1 - PK) * x + PK * PN[0], (1 - PK) * z + PK * PN[1]]);
// Wings: the stands wrap around both foul poles; front edge, from the far end back to the pole (right), pole to far end (left).
const WING_R = [[217, -342], [221, -324], [226, -300], [234, -286], [243, -262], [241, -243]];
const WING_L = [[-241, -243], [-243, -262], [-234, -286], [-226, -300], [-221, -324], [-217, -342]];

export default {
  config() {
    // wall corners from the left pole to the right pole; mirrored by hand (the sheet shows the left side well)
    const L = [[-45, 334], [-42.5, 346], [-38.6, 359], [-34.4, 371], [-30.3, 381], [-25.1, 386], [-20, 388], [-14.9, 392], [-10.6, 398], [-6.4, 400]];
    const wall = [];
    for (const [d, r] of L) wall.push({ deg: d, r, h: Math.abs(d) > 25 ? 4 : 8 });
    wall.push({ deg: 0, r: 399, h: 8 });
    for (const [d, r] of L) wall.push({ deg: -d, r, h: Math.abs(d) > 25 ? 4 : 8 });   // 4 ft to the alleys, 8 ft in the center
    return {
      wall: wall.sort((a, b) => a.deg - b.deg),
      foulScale: 1, backstop: 55,
      lower: { depth: LOW_T, slope: SL, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: OVH, rise: RISE, depth: UP_T, slope: SU, extent: [0, 1] },
      outfield: { depth: 90, slope: 0.30, spans: [[-37, -6.5], [6.5, 37]], eye: [-6.5, 6.5], eyeHeight: 56, eyeDepth: 20 },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#cfa955', facade: '#b8ab8f', wall: '#5b9a98', cream: '#e6dcc0' },
    };
  },

  build(ctx) {
    const { THREE, G, M, MAT, tools, paths, parts, C, rec } = ctx;
    const { sweepSolid, textTexture, clamp, mixHex, wallH } = tools;
    const { bPts, bN } = paths;
    const lam = ctx.lam, spec = ctx.spec, dims = ctx.dims, dk = dims.deckAt;
    const low = ctx.lod === 'low';
    const basic = (c, extra = {}) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, ...extra });
    const tmp = new THREE.Object3D();
    const mat4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const inst = (geo, mat, mats) => { const m = new THREE.InstancedMesh(geo, mat, mats.length); mats.forEach((mx, i) => m.setMatrixAt(i, mx)); m.instanceMatrix.needsUpdate = true; G.add(m); return m; };
    const beam = (a, b, th) => {                    // thin box from a to b ([x,y,z]) as a matrix for a unit box scaled (th, len, th) along y
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), dir = B.clone().sub(A), len = dir.length();
      tmp.position.copy(A).add(B).multiplyScalar(0.5); tmp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      tmp.scale.set(th, len, th); tmp.updateMatrix(); const m = tmp.matrix.clone(); tmp.quaternion.identity(); return m;
    };
    const box = new THREE.BoxGeometry(1, 1, 1); box.clearGroups();

    // ---------- palette (muted early-1960s pastels)
    const blue = rec.colors[0];
    const col = {
      concrete: '#cfc8b4', concreteDk: '#8f8873', sand: '#b8ab8f', yellow: '#d6bf78', orange: '#cf9468', turq: '#7fb0a4',
      sky: mixHex(blue, '#c9d6dc', 0.62), steel: '#4a4f52', lamp: '#f2e6b8', teal: '#86bab2', ribbon: '#8fb8b4', cream: '#e6dec6',
      field: '#5d6f7a', foul: '#d9b64c',
    };

    // ---------- seat rows with level colors: one texture covers the whole slope, one row = 3 ft
    const bandMat = (rows, bands) => {
      const RH = low ? 10 : 20, W = low ? 112 : 224, seats = 14, sw = W / seats;
      const t = textTexture((g, w, h) => {
        for (const [a, b, c] of bands) for (let r = a; r < b; r++) {
          const y0 = h - (r + 1) * RH, tread = RH * 0.66;
          g.fillStyle = mixHex(c, '#000000', 0.38); g.fillRect(0, y0 + tread, w, RH - tread);          // riser
          g.fillStyle = c; g.fillRect(0, y0, w, tread);                                                // tread
          if (!low) for (let i = 0; i < seats; i++) { g.fillStyle = mixHex(c, '#ffffff', 0.28); g.fillRect(i * sw + 1.5, y0 + 1, sw - 3, tread * 0.4); g.fillStyle = mixHex(c, '#000000', 0.16); g.fillRect(i * sw + 2.5, y0 + tread * 0.5, sw - 5, tread * 0.35); }
        }
      }, W, rows * RH);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 1 / rows);
      const sm = new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 1, metalness: 0 }); sm.envMapIntensity = 0; return sm;
    };
    // lower deck: field boxes 0-35 ft, field level (yellow) 35-78, loge (orange) 78 to the back (rows are 3.1 ft along the slope)
    const matLow = bandMat(34, [[0, 12, col.field], [12, 27, col.yellow], [27, 34, col.orange]]);
    // upper deck: reserve (turquoise), club walkway, top deck (sky)
    const matUp = bandMat(40, [[0, 12, col.turq], [12, 13, col.concreteDk], [13, 40, col.sky]]);
    const withSeat = (mat) => M.map((m, i) => (i === MAT.SEAT ? mat : m));
    if (parts.lowerDeck) parts.lowerDeck.material = withSeat(matLow);
    if (parts.upperDeck) parts.upperDeck.material = withSeat(matUp);

    // ---------- helpers on polylines
    const resample = (poly, step) => {
      const pts = [];
      for (let i = 0; i < poly.length - 1; i++) {
        const a = poly[i], b = poly[i + 1], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
        for (let k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
      }
      pts.push(poly[poly.length - 1]); return pts;
    };
    const rayHit = (p, d, poly) => {                 // distance along d from p to the polyline (Infinity if none)
      let best = Infinity;
      for (let i = 0; i < poly.length - 1; i++) {
        const a = poly[i], c = poly[i + 1], ex = c[0] - a[0], ez = c[1] - a[1], den = d[0] * ez - d[1] * ex;
        if (Math.abs(den) < 1e-9) continue;
        const t = ((a[0] - p[0]) * ez - (a[1] - p[1]) * ex) / den, u = ((a[0] - p[0]) * d[1] - (a[1] - p[1]) * d[0]) / den;
        if (t > 0 && u >= 0 && u <= 1 && t < best) best = t;
      }
      return best;
    };
    const nearest = (poly, p) => { let bd = 1e9, bi = 0; poly.forEach((q, i) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < bd) { bd = d; bi = i; } }); return bi; };

    // ---------- 1. the stands wrap around both poles (wings, same section as the generic decks); stations for the roof
    const wingDir = (side) => { const l = Math.hypot(1, 0.12); return [side / l, 0.12 / l]; };
    const DLW = LOW_T[0][1], lowTopW = 3.5 + SL * DLW, d0W = DLW - OVH, h0W = 3.5 + SL * d0W + RISE;
    const backPts = [], hTopArr = [], outL = [];     // deck back points, deck top heights, roof outline (deck back + 6 ft)
    const push = (p, n, h) => { backPts.push(p); hTopArr.push(h); outL.push([p[0] + n[0] * 6, p[1] + n[1] * 6]); };
    const addWing = (W, side) => {
      const n = W.map(() => wingDir(side));
      ctx.add(sweepSolid(W, n, () => [[0, 0], [0, 3.5], [DLW, lowTopW], [DLW, 0]], [MAT.WALL, MAT.SEAT, MAT.FACADE, -1], MAT.FACADE), withSeat(matLow));
      const dE = W.map((p, i) => Math.max(DLW + 40, Math.min(rayHit(p, n[i], OUT), 260) - 6));
      ctx.add(sweepSolid(W, n, (i) => [[d0W, h0W - 7], [d0W, h0W], [dE[i], h0W + SU * (dE[i] - d0W)], [dE[i], 0], [DLW, 0], [DLW, h0W - 7]],
        [MAT.CREAM, MAT.SEAT, MAT.FACADE, -1, MAT.SHADE, MAT.SHADE], MAT.FACADE), withSeat(matUp));
      return W.map((p, i) => ({ p: [p[0] + n[i][0] * dE[i], p[1] + n[i][1] * dE[i]], n: n[i], h: h0W + SU * (dE[i] - d0W) }));
    };
    for (const s of addWing(WING_R, 1)) push(s.p, s.n, s.h);
    const N1 = dims.N1;
    for (let g = 0; g <= N1; g++) { const d = dk.dEnd(g); push([bPts[g][0] + bN[g][0] * d, bPts[g][1] + bN[g][1] * d], bN[g], dk.hTop(g)); }
    for (const s of addWing(WING_L, -1)) push(s.p, s.n, s.h);

    // ---------- 2. roof band: outer edge table, inner edge by inset, heights from the deck below (back row + 14 ft)
    // The outline is the offset curve of the deck back (the depth table came from the parallax-corrected, symmetrized OUT), so the
    // facade never cuts through the seats. Smooth it a little: the wing/arc junctions kink.
    for (let k = 0; k < 2; k++) for (let i = 1; i < outL.length - 1; i++) outL[i] = [(outL[i - 1][0] + 2 * outL[i][0] + outL[i + 1][0]) / 4, (outL[i - 1][1] + 2 * outL[i][1] + outL[i + 1][1]) / 4];
    const RO = resample(outL, low ? 18 : 12);
    const center = [0, -130];
    const inN = RO.map((p, i) => {                  // inward normals
      const a = RO[Math.max(0, i - 1)], b = RO[Math.min(RO.length - 1, i + 1)];
      let nx = b[1] - a[1], nz = -(b[0] - a[0]); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
      if (nx * (center[0] - p[0]) + nz * (center[1] - p[1]) < 0) { nx = -nx; nz = -nz; }
      return [nx, nz];
    });
    const widthAt = (p) => (p[0] < -200 ? 40 : 46);
    const roofY = RO.map((p) => hTopArr[nearest(backPts, p)] + 14);
    for (let k = 0; k < 3; k++) for (let i = 1; i < roofY.length - 1; i++) roofY[i] = (roofY[i - 1] + 2 * roofY[i] + roofY[i + 1]) / 4;
    const mRoof = ctx.mat('metalRoof', col.cream, { scale: 1.2 }), mUnder = ctx.mat('concrete', col.concreteDk);
    // cross-section (inward offset, height): top surface, outer fascia and the underside
    ctx.add(sweepSolid(RO, inN, (i) => { const w = widthAt(RO[i]), y = roofY[i]; return [[-2, y - 3], [-2, y + 1.5], [0, y + 1.5], [w, y + 3.5], [w, y - 1.5], [0, y - 3]]; },
      [0, 0, 0, 0, 1, 1], 0), [mRoof, mUnder]);
    // rib seams on top of the roof (folded-plate look), instanced
    {
      const ribs = [], step = low ? 36 : 18; let run = 0;
      for (let i = 1; i < RO.length; i++) {
        const seg = Math.hypot(RO[i][0] - RO[i - 1][0], RO[i][1] - RO[i - 1][1]); run += seg;
        if (run < step) continue; run = 0;
        const w = widthAt(RO[i]), n = inN[i], y = roofY[i] + 3.2, cx = RO[i][0] + n[0] * w / 2, cz = RO[i][1] + n[1] * w / 2;
        ribs.push(mat4(cx, y, cz, w, 0.8, 1.2, Math.atan2(-n[1], n[0])));
      }
      inst(box, ctx.mat('concrete', mixHex(col.concrete, '#000', 0.2)), ribs);
    }
    // columns at the facade line, raking struts under the roof
    {
      const cols = [], struts = [], step = low ? 48 : 24; let run = 0;
      for (let i = 1; i < RO.length; i++) {
        const seg = Math.hypot(RO[i][0] - RO[i - 1][0], RO[i][1] - RO[i - 1][1]); run += seg;
        if (run < step) continue; run = 0;
        const n = inN[i], w = widthAt(RO[i]), y = roofY[i];
        const ox = RO[i][0] + n[0] * 3, oz = RO[i][1] + n[1] * 3, ix = RO[i][0] + n[0] * w, iz = RO[i][1] + n[1] * w;
        cols.push(beam([ox, -3, oz], [ox, y - 3, oz], 2.4));
        if (!low) struts.push(beam([ox, y - 3, oz], [ix, y - 3, iz], 1.4));
        struts.push(beam([ox, y - 24, oz], [ix, y - 2, iz], 1.1));
      }
      inst(new THREE.CylinderGeometry(0.5, 0.5, 1, 6), ctx.mat('concrete', col.sand), cols);
      inst(box, ctx.mat('steel', col.steel), struts);
    }

    // ---------- 3. facade (photo1, photo2): sand plinth, teal wall, pale ribbon, cream cornice; ground-floor glass between piers
    {
      const bands = [ctx.mat('concrete', col.sand), ctx.mat('precast', col.teal), ctx.mat('precast', col.ribbon), ctx.mat('precast', col.cream), ctx.mat('concrete', mixHex(col.concreteDk, '#000', 0.1))];
      const topY = (i) => roofY[i] - 3;
      ctx.add(sweepSolid(RO, inN, (i) => { const t = topY(i);
        return [[3, -3], [3, 10], [3, t - 16], [6, t - 16], [6, t - 11], [3, t - 11], [3, t], [8, t], [8, -3]];
      }, [0, 1, 4, 2, 4, 3, 3, -1, -1], 0), bands);
      // vertical piers every ~22 ft, glass panels at the ground floor
      const piers = [], glass = [], step = low ? 44 : 22; let run = 0;
      for (let i = 1; i < RO.length; i++) {
        const seg = Math.hypot(RO[i][0] - RO[i - 1][0], RO[i][1] - RO[i - 1][1]); run += seg;
        if (run < step) continue; run = 0;
        const n = inN[i], t = topY(i), ry = Math.atan2(n[0], n[1]);
        piers.push(mat4(RO[i][0] + n[0] * 2.4, (t - 3) / 2, RO[i][1] + n[1] * 2.4, 3.2, t + 3, 2.6, ry));
        if (!low || (piers.length % 2)) glass.push(mat4(RO[i][0] + n[0] * 2.2 - n[1] * 11, 7.5, RO[i][1] + n[1] * 2.2 + n[0] * 11, 14, 10, 0.8, ry));
      }
      inst(box, ctx.mat('precast', '#e2d9bf'), piers);
      inst(box, ctx.mat('glass', '#46666c'), glass);
      // elevator tower behind home plate (plain cream shaft, dark cap, no sign)
      const tw = ctx.add(new THREE.BoxGeometry(18, 156, 16), ctx.mat('precast', '#e3dac1')); tw.position.set(14, 75, 240);
      const cap = ctx.add(new THREE.BoxGeometry(22, 5, 20), ctx.mat('steel', col.steel)); cap.position.set(14, 155, 240);
    }

    // ---------- 4. outfield pavilions (photo3): seats rise 0.30 to 35 ft, low hip awnings on posts over the top rows
    {
      const D = 90, slp = 0.30;
      const seatTop = (hw, o) => hw + 3 + slp * (o - 4);
      const posts = [], awn = [];
      for (const [a, b] of [[-37, -6.5], [6.5, 37]]) {
        const [p, n, dg] = tools.span(a, b);
        const len = p.reduce((s, q, i) => s + (i ? Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);
        const cnt = Math.max(3, Math.round(len / 27)), oM = D - 14;
        for (let k = 0; k < cnt; k++) {
          const i = Math.min(p.length - 1, Math.round(((k + 0.5) / cnt) * (p.length - 1)));
          const hw = wallH(spec, dg[i]), x = p[i][0] + n[i][0] * oM, z = p[i][1] + n[i][1] * oM, ey = seatTop(hw, oM) + 8, ry = Math.atan2(n[i][0], n[i][1]);
          awn.push(mat4(x, ey + 2.5, z, 25, 5, 33, ry + Math.PI / 4 * 0));
          if (!low) for (const sx of [-10, 10]) for (const sz of [-12, 12]) { const c = Math.cos(ry), s = Math.sin(ry); posts.push(beam([x + sx * c + sz * s, ey - 9, z - sx * s + sz * c], [x + sx * c + sz * s, ey, z - sx * s + sz * c], 0.9)); }
        }
      }
      const pyr = new THREE.ConeGeometry(0.5, 1, 4, 1).rotateY(Math.PI / 4); pyr.clearGroups();
      inst(pyr, ctx.mat('metalRoof', '#6d6a62'), awn);
      if (posts.length) inst(box, ctx.mat('steel', col.steel), posts);
    }

    // ---------- 5. boards (photo3, photo4; sizes from the DodgerVision page): hexagonal 77.5 x 38 ft screen, 69 x 6 ft line score,
    // catwalk, two legs, and a four-pole light bank above (bank bottom 178 ft, 86 x 15 ft). Faces are blank dark panels.
    {
      const hex = (w, h, sh) => { const s = new THREE.Shape(); s.moveTo(-w / 2, -h / 2 + sh); s.lineTo(0, -h / 2); s.lineTo(w / 2, -h / 2 + sh); s.lineTo(w / 2, h / 2 - sh); s.lineTo(0, h / 2); s.lineTo(-w / 2, h / 2 - sh); s.closePath(); return s; };
      const mFrame = ctx.mat('steel', '#cfc7ae'), mFace = basic('#1d2a2b'), mSteel = ctx.mat('steel', col.steel), mBank = ctx.mat('steel', '#8d8f86');
      const frameGeo = new THREE.ExtrudeGeometry(hex(77.5, 38, 4), { depth: 5, bevelEnabled: false }); frameGeo.clearGroups();
      const faceGeo = new THREE.ShapeGeometry(hex(73.5, 34, 3.6)); faceGeo.clearGroups();
      const poleX = [-31.5, -10.5, 10.5, 31.5], lampM = [];
      for (const deg of [-21, 21]) {
        const a = deg * D2R, r = 486, x = r * Math.sin(a), z = -r * Math.cos(a);
        const g = new THREE.Group(); g.position.set(x, 0, z); g.lookAt(0, 0, 0); G.add(g);
        const yc = 82;                                                    // board centre height (bottom 63, top 101)
        const fr = ctx.add(frameGeo, mFrame, g); fr.position.set(0, yc, -2.5);
        const fc = ctx.add(faceGeo, mFace, g); fc.position.set(0, yc, 2.7);
        const ls = ctx.add(box, mFrame, g); ls.scale.set(69, 6, 4); ls.position.set(0, 59, 0);
        const lf = ctx.add(new THREE.PlaneGeometry(65, 3.4), mFace, g); lf.position.set(0, 59, 2.2);
        const cw = ctx.add(box, mSteel, g); cw.scale.set(82, 1.4, 7); cw.position.set(0, 55.2, -1.5);          // catwalk under the boards
        for (const sx of [-30, 30]) { const lg = ctx.add(box, mSteel, g); lg.scale.set(3.5, 55, 3.5); lg.position.set(sx, 27.5, -4); }   // legs to the ground
        const tr = ctx.add(box, mSteel, g); tr.scale.set(66, 1.6, 2); tr.position.set(0, 82, -6);              // back truss behind the screen
        // light bank: four poles from the pavilion roof, bank on top
        const bank = ctx.add(box, mBank, g); bank.scale.set(86, 15, 5); bank.position.set(0, 187, -6);
        for (const px of poleX) { const pl = ctx.add(box, mSteel, g); pl.scale.set(1.8, 150, 1.8); pl.position.set(px, 104, -8); }
        // lamp grid on the bank face (world matrices from the group frame)
        g.updateMatrixWorld(true);
        const cols = low ? 6 : 12, rows = low ? 2 : 3;
        for (let c = 0; c < cols; c++) for (let rI = 0; rI < rows; rI++) {
          const u = ((c + 0.5) / cols - 0.5) * 80, y = 187 + (rI - (rows - 1) / 2) * 4.2;
          const w = new THREE.Vector3(u, y, -3.2).applyMatrix4(g.matrixWorld);
          lampM.push(mat4(w.x, w.y, w.z, low ? 12 : 6, 2.8, 0.8, g.rotation.y));
        }
      }
      inst(box, ctx.mat('lamp', col.lamp), lampM);
    }

    // ---------- 6. light banks on the roof edge: six four-pole banks (photo2, photo7: thin tall poles, wide flat bank)
    {
      const masts = [], panels = [], lampM = [], spots = [];
      [0.1, 0.27, 0.43, 0.6, 0.76, 0.92].forEach((f) => { const i = Math.round(f * (RO.length - 1)), n = inN[i], w = widthAt(RO[i]); spots.push({ x: RO[i][0] + n[0] * (w - 4), z: RO[i][1] + n[1] * (w - 4), y: roofY[i] + 3, n }); });
      for (const s of spots) {
        const nx = s.n[0], nz = s.n[1], tx = nz, tz = -nx, H = 50, W = 62;
        for (const u of [-23, -8, 8, 23]) {                                  // four poles
          const lx = s.x + tx * u, lz = s.z + tz * u;
          masts.push(beam([lx, s.y, lz], [lx - nx * 2, s.y + H, lz - nz * 2], 1.5));
        }
        for (let k = 0; k < (low ? 1 : 2); k++) {                           // cross-bracing near the base
          const y0 = s.y + 4 + k * 12, y1 = s.y + 16 + k * 12;
          masts.push(beam([s.x - tx * 23, y0, s.z - tz * 23], [s.x - tx * 8, y1, s.z - tz * 8], 0.7));
          masts.push(beam([s.x + tx * 23, y0, s.z + tz * 23], [s.x + tx * 8, y1, s.z + tz * 8], 0.7));
        }
        const cx = s.x - nx * 2, cz = s.z - nz * 2, ry = Math.atan2(nx, nz), by = s.y + H + 7;
        panels.push(mat4(cx, by, cz, W, 12, 3.2, ry));
        const cols = low ? 5 : 10, rows = low ? 2 : 3;
        for (let c = 0; c < cols; c++) for (let rI = 0; rI < rows; rI++) {
          const u = (c + 0.5) / cols - 0.5, y = by + (rI - (rows - 1) / 2) * 3.4;
          lampM.push(mat4(cx + tx * u * (W - 3) + nx * 1.9, y, cz + tz * u * (W - 3) + nz * 1.9, W / cols * 0.7, 2.2, 0.6, ry));
        }
      }
      inst(box, ctx.mat('steel', col.steel), masts);
      inst(box, ctx.mat('steel', '#8d8f86'), panels);
      inst(box, ctx.mat('lamp', col.lamp), lampM);
    }

    // ---------- 7. foul poles (yellow, tall) and the two flagpoles that flank the batter's eye (photo3, photo4)
    for (const p of parts.poles) { p.scale.set(1.3, 1.5, 1.3); p.position.y = 45; p.material = ctx.mat('steel', col.foul); }
    {
      const eye = wallH(spec, 0), eyeTop = 56;
      for (const sx of [-44, 44]) {
        const pole = ctx.add(new THREE.CylinderGeometry(0.35, 0.45, 40, 6), ctx.mat('steel', '#d8d4c4')); pole.position.set(sx, eyeTop + 20, -410);
        const flag = ctx.add(new THREE.PlaneGeometry(9, 5.5), lam(sx < 0 ? '#c9c2a8' : '#7c8c96')); flag.position.set(sx + 4.8, eyeTop + 36, -410);
      }
      const tower = ctx.add(new THREE.BoxGeometry(8, 15, 8), ctx.mat('steel', '#2b2f30')); tower.position.set(0, eyeTop + 7.5, -410);
      void eye;
    }

    if (parts.wall && !Array.isArray(parts.wall.material)) parts.wall.material = ctx.mat('stucco', col.teal);
    if (parts.batterEye) parts.batterEye.material = lam('#3b4a46');           // dark nylon screen (photo3)

    // ---------- 8. bullpens behind the wall in both corners (flat green strips)
    for (const [x, z] of [[-258, -318], [232, -318]]) {
      const bp = ctx.add(new THREE.PlaneGeometry(62, 52).rotateX(-Math.PI / 2), ctx.mat('grass', '#6c8a52')); bp.position.set(x, 2.2, z);
    }

    // ---------- 9. surroundings (level 5): terraced lots, roads, freeways, hills with trees, houses, downtown skyline
    buildSurroundings(ctx);

    // ---------- views
    const v = ctx.views;
    v.gate = { pos: [-70, 26, 470], look: [10, 78, 245], label: 'Home Plaza' };
    v.skyline = { pos: [330, 40, 560], look: [1480, 130, 1760], label: 'Downtown' };
    { const ib = Math.round(0.5 * N1), dp = dk.d0(ib) + 34; const q = [bPts[ib][0] + bN[ib][0] * dp, dk.h0(ib) + 0.82 * 34 + 5, bPts[ib][1] + bN[ib][1] * dp]; v.pressbox = { pos: q, look: [0, 0, -170], label: 'Press Box' }; }
    v.roof = { pos: [600, 200, 120], look: [270, 100, -90], label: 'Roof' };
    const g74 = Math.round(0.74 * N1), dd = dk.d0(g74) + (dk.dEnd(g74) - dk.d0(g74)) * 0.6;
    const f = tools.foulAt(0.74, dd, 0);
    v.stands = { pos: [f.x, dk.h0(g74) + 0.82 * (dd - dk.d0(g74)) + 5, f.z], look: [0, 0, -150], label: 'Top Deck Left' };
  },
};

// ======================= level 5: surroundings =======================
// Traced from wide_survey.png (north up rotated so center field is up; 0.5 px/ft). Coordinates below are pixels of a 1932 px
// preview of that sheet (u, v); S() converts to model feet (home plate at the origin).
const S = (u, v) => [u * 2.0704 - 2000, v * 2.0704 - 2200];
const SP = (list) => list.map(([u, v]) => S(u, v));
function buildSurroundings(ctx) {
  const { THREE, tools } = ctx, E = tools.env, low = ctx.lod === 'low';
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  E.ground(2500, { color: '#8a877a' });
  E.config({ cars: 0.7, traffic: 0.12 });

  // ---- hills of Elysian Park: height field (bumps) coloured olive to green; trees stand on them
  const HILLS = [[1560, 330, 300, 120], [1540, 800, 190, 70], [1320, 1640, 220, 45], [640, 1580, 230, 38], [130, 200, 230, 80], [1700, 120, 200, 70],
    [40, 1880, 250, 60], [1000, 1900, 300, 50], [1900, 1700, 200, 60], [870, 60, 180, 55], [1170, 240, 130, 40], [30, 620, 120, 40]]
    .map(([u, v, r, h]) => { const [x, z] = S(u, v); return [x, z, r * 2.07, h]; });
  const hAt = (x, z) => { let h = 0; for (const [cx, cz, r, hh] of HILLS) { const d = Math.hypot(x - cx, z - cz) / r; if (d < 1) { const t = 1 - d; h = Math.max(h, hh * t * t * (3 - 2 * t)); } } return h; };
  {
    const X0 = -2100, X1 = 2100, Z0 = -2300, Z1 = 2100, st = low ? 100 : 50, nx = Math.round((X1 - X0) / st) + 1, nz = Math.round((Z1 - Z0) / st) + 1;
    const pos = [], colr = [], idx = [], cA = new THREE.Color('#86915f'), cB = new THREE.Color('#5f7348'), c = new THREE.Color();
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = X0 + i * st, z = Z0 + j * st, h = hAt(x, z);
      pos.push(x, -3.1 + h, z); c.copy(cA).lerp(cB, Math.min(1, h / 90 + 0.2 * rnd())); colr.push(c.r, c.g, c.b);
    }
    const H = (i, j) => pos[(j * nx + i) * 3 + 1];
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      if (H(i, j) + H(i + 1, j) + H(i, j + 1) + H(i + 1, j + 1) < -12.3) continue;      // flat cells stay out
      const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, d, b, b, d, e);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const m = ctx.lam('#ffffff'); m.vertexColors = true;
    const hills = new THREE.Mesh(g, m); hills.userData.noFit = true; hills.userData.noCast = true; ctx.parts.surroundings.add(hills);
  }

  // ---- parking lots (terraced in life; flat here, each on its own height to avoid z-fighting)
  const lots = [
    [[250, 500], [640, 410], [740, 540], [650, 740], [570, 900], [470, 1000], [330, 1040], [240, 900], [190, 640]],                        // big west lot
    [[470, 1010], [600, 1000], [600, 1290], [480, 1300]],
    [[20, 1050], [230, 1030], [240, 1380], [60, 1400], [10, 1250]],                                                                        // far west lot
    [[240, 1400], [600, 1330], [780, 1440], [900, 1480], [900, 1560], [560, 1560], [380, 1500]],                                           // south-west lot
    [[880, 1470], [1110, 1450], [1130, 1545], [900, 1580]],
    [[700, 1000], [790, 900], [800, 1170], [775, 1260], [705, 1270]],                                                                      // inner west
    [[830, 1255], [1010, 1255], [1020, 1400], [850, 1410]],                                                                                // behind home
    [[1075, 1215], [1190, 1250], [1190, 1385], [1090, 1395]],                                                                              // inner east
    [[1000, 130], [1300, 330], [1230, 580], [1000, 560]],                                                                                  // north lot
    [[780, 40], [990, 20], [1000, 330], [820, 330], [740, 220]],
    [[740, 340], [1000, 560], [880, 570], [760, 600]],
  ];
  // terraces: Chavez Ravine lots step up the hillside; each raised lot stands on a concrete retaining wall (steps of about 5 ft)
  const LIFT = [0, 5, 10, 5, 0, 0, 0, 0, 5, 10, 5];
  const terrace = (poly, h) => {
    const sh = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
    const gm = new THREE.ExtrudeGeometry(sh, { depth: h + 0.3, bevelEnabled: false }); gm.rotateX(-Math.PI / 2); gm.translate(0, -3, 0); gm.clearGroups();
    ctx.add(gm, ctx.mat('concrete', '#a59f8e'), ctx.parts.surroundings);
  };
  lots.forEach((poly, i) => {
    const P = SP(poly), h = LIFT[i], yy = -2.4 + h + i * 0.01;
    if (h > 0 && !low) terrace(P, h);
    E.area(P, 'parking', { y: yy, stripes: i < 2 || i === 6 || i === 3 });
  });
  // the long dark arc lot east of the park (rows of stalls), then its paved apron
  E.area(SP([[1370, 870], [1430, 950], [1460, 1070], [1445, 1200], [1390, 1330], [1300, 1440], [1200, 1520], [1130, 1545], [1110, 1430], [1160, 1370], [1230, 1300],
    [1290, 1200], [1330, 1100], [1340, 1000], [1330, 920]]), 'parking', { y: -2.35 });
  { const el = []; for (let a = 0; a < 360; a += 15) el.push([-20 + 610 * Math.sin(a * D2R), 20 - 650 * Math.cos(a * D2R)]); E.area(el, 'parking', { y: -2.5, stripes: false, cars: 0 }); }   // asphalt apron round the stands
  E.area(SP([[1330, 650], [1420, 840], [1370, 870], [1230, 680]]), 'plaza', { y: -2.37 });
  // plazas around the park gates
  E.area(SP([[790, 1230], [1010, 1250], [1000, 1290], [800, 1280]]), 'plaza', { y: -2.2 });
  E.area([[-160, 270], [160, 270], [190, 430], [-190, 430]], 'plaza', { y: -2.2 });

  // ---- roads: the north arc (Stadium Way side), access loops, inner ring, freeways
  E.road(SP([[730, 640], [780, 590], [880, 560], [1000, 550], [1120, 570], [1230, 620], [1310, 700], [1370, 800], [1430, 880]]), 44, { lanes: 4 });
  E.road(SP([[740, 640], [690, 560], [640, 470], [600, 400], [540, 340]]), 36, { lanes: 2 });
  E.road(SP([[700, 1250], [610, 1340], [700, 1420], [960, 1470], [1130, 1470], [1300, 1440]]), 40, { lanes: 4 });
  E.road(SP([[0, 1560], [250, 1650], [560, 1790], [800, 1860], [1000, 1900]]), 46, { lanes: 4 });
  E.road(SP([[0, 1000], [120, 1020], [250, 1040], [450, 1010], [700, 880]]), 34, { lanes: 2 });
  E.road(SP([[1330, 900], [1460, 1000], [1500, 1150], [1440, 1330], [1320, 1460], [1230, 1540], [1180, 1620], [1130, 1680]]), 36, { lanes: 2 });
  // inner ring around the stands: ellipse, skipping the north side
  {
    const R2 = []; for (let a = 60; a <= 300; a += 10) { const t = a * Math.PI / 180; R2.push([-20 + 560 * Math.sin(t), 40 - 600 * Math.cos(t)]); }
    E.road(R2, 30, { lanes: 2, sidewalk: 5 });
  }
  // freeways on the east edge: the main carriageways at grade, a second deck on a viaduct, a ramp loop
  E.road(SP([[1900, 600], [1840, 830], [1770, 1120], [1720, 1400], [1690, 1580], [1670, 1900]]), 96, { lanes: 6, sidewalk: 0, oneWay: false });
  E.viaduct(SP([[1850, 1240], [1790, 1400], [1775, 1560], [1790, 1760], [1760, 1930]]), 56, 24, { lanes: 4 });
  E.road(SP([[1800, 1500], [1880, 1470], [1930, 1560], [1900, 1650]]), 28, { lanes: 2, sidewalk: 0 });
  E.road(SP([[1500, 1560], [1420, 1700], [1360, 1900]]), 28, { lanes: 2, sidewalk: 0 });
  E.road(SP([[1560, 300], [1620, 480], [1610, 560]]), 18, { lanes: 2, sidewalk: 0 });
  // Chavez Ravine residential streets
  const hs1 = SP([[110, 510], [160, 640], [230, 760]]), hs2 = SP([[1480, 100], [1620, 220], [1780, 340], [1850, 420]]);
  E.road(hs1, 24, { lanes: 2, sidewalk: 6 }); E.road(hs2, 26, { lanes: 2, sidewalk: 6 });
  E.road(SP([[0, 360], [90, 480], [100, 520]]), 22, { lanes: 2 });

  // ---- buildings: house blocks along the two residential streets
  const houses = [];
  const alongHouses = (pts, n, off, side) => {
    for (let k = 0; k < n; k++) {
      const f = (k + 0.5) / n, seg = f * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(seg)), u = seg - i, a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), tx = dx / l, tz = dz / l, nx = -tz * side, nz = tx * side;
      const cx = a[0] + dx * u + nx * off, cz = a[1] + dz * u + nz * off, w = 26 + rnd() * 12, d = 24 + rnd() * 10;
      const poly = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([px, pz]) => [cx + tx * px + nx * pz, cz + tz * px + nz * pz]);
      houses.push({ poly, height: 11 + rnd() * 5, style: 'house', color: ['#d8c9a8', '#cdb892', '#c9a98d', '#bfc4b0', '#d9d2c0'][Math.floor(rnd() * 5)], roof: 'gable', pitch: 0.4 });
    }
  };
  alongHouses(hs1, 9, 36, 1); alongHouses(hs1, 8, 36, -1); alongHouses(hs2, 13, 38, 1); alongHouses(hs2, 12, 38, -1);
  alongHouses(SP([[0, 360], [90, 480], [100, 520]]), 4, 34, 1);
  // other buildings: bottom-right apartments, bottom white plant, bottom-left warehouse strips, the long white-roofed hall in the hills
  const bx = (u, v, w, d, ang = 0) => { const [cx, cz] = S(u, v), c = Math.cos(ang), s = Math.sin(ang); return [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([px, pz]) => [cx + c * px - s * pz, cz + s * px + c * pz]); };
  const big = [
    { poly: bx(1590, 625, 190, 520, -0.07), height: 22, style: 'industrial', color: '#d9d9d2' },                          // pale-roofed hall in the hills
    { poly: bx(830, 1815, 280, 120, 0.25), height: 38, style: 'warehouse', color: '#e0d8c6' },
    { poly: bx(900, 1790, 90, 70, 0.25), height: 55, style: 'apartment', color: '#c8bfa7' },
    { poly: bx(1865, 1395, 70, 60, 0.3), height: 34, style: 'apartment', color: '#c98c70', roof: 'hip', roofMat: 'tile', roofColor: '#a65f4b' },
    { poly: bx(1905, 1490, 110, 70, 0.3), height: 42, style: 'apartment', color: '#cfc7b3' },
    { poly: bx(1895, 1565, 90, 90, 0.3), height: 50, style: 'apartment', color: '#bfb8a6' },
    { poly: bx(300, 1865, 120, 70, 0.4), height: 38, style: 'warehouse', color: '#d4ccb8' },
    { poly: bx(240, 1920, 110, 60, 0.4), height: 38, style: 'warehouse', color: '#cfc8b4' },
    { poly: bx(340, 1745, 220, 36, 0.43), height: 24, style: 'industrial', color: '#dcdcd4' },
    { poly: bx(260, 1690, 210, 34, 0.43), height: 22, style: 'industrial', color: '#cfd4d6' },
    { poly: bx(380, 1810, 210, 34, 0.43), height: 24, style: 'industrial', color: '#d6d6cc' },
    { poly: bx(1030, 1540, 40, 42, 0), height: 16, style: 'retail', color: '#e2dac6' },                                // lot office
    { poly: bx(795, 740, 46, 40, 0), height: 18, style: 'retail', color: '#d8d0bc' },                                                // stadium-side service blocks
    { poly: bx(1160, 855, 56, 48, 0.3), height: 20, style: 'retail', color: '#d2cab6' },
    { poly: bx(830, 1010, 40, 60, 0), height: 18, style: 'retail', color: '#d8d0bc' },
    { poly: bx(1150, 1095, 40, 70, 0), height: 18, style: 'retail', color: '#d2cab6' },
    { poly: bx(1030, 1290, 34, 34, 0), height: 14, style: 'retail', color: '#c9c1ac' },
    { poly: bx(960, 720, 26, 22, 0), height: 12, style: 'retail', color: '#e2dac6' },
  ];
  E.buildings(houses.concat(big));

  // ---- downtown Los Angeles: seen from the park about 1.2 miles to the south-east (behind home, toward first base); drawn
  // at 2,400 ft with towers scaled to 0.38 so the angular size matches. A cluster of glass towers with a few stepped ones.
  {
    const sk = [], R = 2380;
    const rel = (a) => { const t = a * Math.PI / 180; return [R * Math.sin(t), R * -Math.cos(t)]; };
    const tw = [[126, 150, 70], [128, 330, 62], [130, 220, 76], [131.5, 250, 58], [133, 380, 66], [135, 290, 60], [136.5, 200, 80], [138, 300, 56], [139.5, 240, 70],
      [141, 340, 54], [142.5, 190, 84], [144, 270, 60], [145.5, 210, 70], [147, 170, 76], [149, 230, 58], [151, 140, 80], [153, 120, 70], [123, 110, 80], [156, 100, 84]];
    tw.forEach(([a, h, w], i) => {
      const r = R + ((i * 37) % 5 - 2) * 55, [cx, cz] = [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
      const ang = a * Math.PI / 180, c = Math.cos(ang), s = Math.sin(ang), d = w * (0.8 + rnd() * 0.4);
      const poly = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([px, pz]) => [cx + c * px + s * pz, cz - s * px + c * pz]);
      sk.push({ poly, height: h, style: 'office', color: ['#9fb0b8', '#b7b3a4', '#a4aeb0', '#c4bba5'][i % 4], });
    });
    E.buildings(sk);
  }

  // ---- trees: palm rows beside the lots, deciduous belts around the stands, scatter on the hills (high detail only)
  const bucket = (pts, kind, size) => { const by = new Map(); for (const p of pts) { const k = Math.round(hAt(p[0], p[1]) / 12) * 12; if (!by.has(k)) by.set(k, []); by.get(k).push(p); }
    for (const [k, list] of by) E.trees(list, { kind, size, seed: 3 + k, y: -3 + k }); };
  const rowPts = (pts, sp) => { const out = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / sp)); for (let k = 0; k < n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return out; };
  const jit = (pts, a) => pts.map(([x, z]) => [x + (rnd() - 0.5) * a, z + (rnd() - 0.5) * a]);
  if (!low) {
    const palmRows = [[[800, 655], [1050, 705], [1280, 790]], [[790, 690], [1030, 740], [1250, 830]], [[790, 640], [700, 790], [660, 940]], [[850, 1450], [1100, 1455], [1280, 1420]],
      [[0, 1500], [200, 1560], [420, 1650]], [[20, 1020], [240, 1040], [470, 1015]], [[1000, 1300], [1000, 1250]]];
    for (const r of palmRows) bucket(jit(rowPts(SP(r), 34), 6), 'palm', 58);
    // deciduous belts round the inner lots, between lots and slopes
    const belts = [[[700, 940], [690, 1100], [730, 1240]], [[1160, 1000], [1200, 1150], [1190, 1300]], [[320, 1420], [560, 1480], [820, 1540]], [[620, 1560], [900, 1600]], [[1250, 560], [1310, 700], [1380, 850]],
      [[860, 1330], [1000, 1330]], [[560, 780], [640, 640], [720, 600]]];
    for (const r of belts) bucket(jit(rowPts(SP(r), 24), 18), 'deciduous', 38);
    // hills: scatter by rejection
    const hillTrees = [];
    for (let n = 0; n < 700; n++) {
      const [cx, cz, r] = HILLS[Math.floor(rnd() * HILLS.length)], a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * 0.95, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (hAt(x, z) < 4 || Math.hypot(x, z) < 900) continue;
      if (lots.some((poly) => tools.insidePoly(SP(poly), x, z)) || x > 1500 && x < 1950 && z > -1000) continue;   // lots and the freeway corridor stay clear
      hillTrees.push([x, z]);
    }
    bucket(hillTrees, 'deciduous', 44);
  } else {
    bucket(jit(rowPts(SP([[800, 655], [1280, 790]]), 60), 6), 'palm', 58);
  }
}
