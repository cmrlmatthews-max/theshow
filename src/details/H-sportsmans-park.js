// Detail module: Sportsman's Park (Busch Stadium I), St. Louis. Units: feet.
// FINAL CONFIGURATION: 1966 (last Cardinals season; stands as they were after the 1950s: double deck down both lines, roofed
// right-field pavilion with the 25 ft screen, covered/concrete left-field bleachers, centre-field bleachers closed off with a dark backdrop,
// lights on the left-field towers). Name panels and the neon eagle are left off on purpose (no brand marks).
//
// FROM TEXT (Wikipedia, SABR Ballpark project, Ballparks of Baseball):
//  - posted distances LF 351, LCF 379, deep LCF 400, deepest 426 (left of centre), CF 422, RCF 354, RF 310; backstop 68;
//  - right-field screen: 25 ft on an 11.5 ft wall, 156 ft long, ending at the 354 mark in right-centre; ball off the screen in play;
//  - steel-and-concrete double-deck grandstand (1909, extended down both lines by 1925), covered pavilion from the right-field line to the
//    centre-field bleachers, concrete outfield stands; scoreboard in left field; lights since 1940; home plate in the south-west corner
//    of the block, field axis east-north-east.
// FROM THE 1928 SEATING PLAN (photo 5): grandstand wraps home along Dodier St and Spring Ave, pavilion along Grand Blvd (right field),
//    bleachers along Sullivan Ave (left field), chamfered far corner, entrances on the grandstand side streets. The plan is turned 180 deg.
// FROM PHOTOS 2, 3, 4 (1944-46): two decks with a continuous roof over the upper deck and steel columns standing in the lower deck,
//    low dark outfield wall with blank advertising boards, scoreboard with two clock/ad tiers between two tall lattice light towers.
// FROM THE WIDE SHEET (wide_survey.png): bearing home -> centre field 77 deg (street grid rotated ~44 deg from the field axis, so the foul
//    lines run almost parallel to Dodier St and Spring Ave). Street centre lines in the model: Spring Ave p=-140, Grand Blvd p=385,
//    Dodier St q=-190, Sullivan Ave q=440 (p along Dodier toward Grand, q along Spring toward Sullivan; see PQ below). Home plate was put
//    ~190 ft inside the south-west corner of the block and 30 ft toward Spring so the 310/354 wall is parallel to Grand with room for the pavilion.
// ESTIMATED: all heights except the walls (deck and roof heights, facade 40-70 ft, tower and board sizes), brick colour and facade rhythm,
//    pavilion depth (about 30 ft, forced by the block), wall heights (11.5 ft everywhere), the exact chamfer of the far corner, the house rows,
//    side-street widths, Grand Blvd drawn 3 ft wider than the sheet suggests, the lower-deck depth at the ends of the grandstand.
// LEVEL 6: era 1966 set; row houses use style 'rowhouse' (rows kept as traced), landmarks use church/apartment/civic styles; grass
//    blocks under the house rows; light traffic on the avenues; tower lamp faces use the 'lamp' material; the gate view is now at street
//    level. Still estimated: all building footprints/heights, church and apartment positions, street widths, no parking lots drawn.
const D2R = Math.PI / 180;
// street axes: p runs along Dodier St (toward Grand Blvd), q along Spring Ave (toward Sullivan Ave). Rotation of the field axis ~ 46 deg.
const XA = [0.688, -0.725], AA = [-0.725, -0.688];
const PQ = (p, q) => [p * XA[0] + q * AA[0], p * XA[1] + q * AA[1]];
const toPQ = (x, z) => [x * XA[0] + z * XA[1], x * AA[0] + z * AA[1]];
const RECT = { pMin: -108, pMax: 342, qMin: -160, qMax: 410 };       // property lines (inside the street rights of way)
const STREET = { spring: -140, grand: 385, dodier: -190, sullivan: 440 };
const WALL_H = 11.5;
const tabAt = (tab, t) => {
  if (t <= tab[0][0]) return tab[0][1];
  for (let k = 1; k < tab.length; k++) if (t <= tab[k][0]) { const [ta, a] = tab[k - 1], [tb, b] = tab[k]; return a + ((b - a) * (t - ta)) / (tb - ta || 1); }
  return tab[tab.length - 1][1];
};

// Grandstand depth tables: distance from the seat front to the property line along the outward normal, for the knots of the foul-side curve.
function stand() {
  const k = 0.5, bq = 68 / 58, S = Math.SQRT1_2;
  const side = (len, sgn) => [[len, 0], [len * 0.86, 9], [len * 0.62, 22], [150, 36], [95, 47], [45, 54]].map(([d, o]) => [sgn * S * (d + o * k), S * (o * k - d)]);
  const pts = [...side(310, 1), [48 * k, 36 * bq], [22 * k, 54 * bq], [0, 58 * bq], [-22 * k, 54 * bq], [-48 * k, 36 * bq], ...side(351, -1).reverse()];
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = cum[cum.length - 1], cz = -177;
  return pts.map((P, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let nx = b[1] - a[1], nz = -(b[0] - a[0]); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
    if (nx * P[0] + nz * (P[1] - cz) < 0) { nx = -nx; nz = -nz; }
    const [p, q] = toPQ(P[0], P[1]), [np, nq] = toPQ(nx, nz);   // toPQ is a pure rotation, so it maps the normal too
    let ex = 1e9;
    if (np > 1e-3) ex = Math.min(ex, (RECT.pMax - p) / np); else if (np < -1e-3) ex = Math.min(ex, (RECT.pMin - p) / np);
    if (nq > 1e-3) ex = Math.min(ex, (RECT.qMax - q) / nq); else if (nq < -1e-3) ex = Math.min(ex, (RECT.qMin - q) / nq);
    return { t: cum[i] / tot, D: Math.max(64, Math.min(168, ex - 4)) };
  });
}

export default {
  config() {
    const K = stand();
    const end = (t) => Math.min(1, Math.min(t, 1 - t) / 0.1);                 // 0 at the poles, 1 from t=0.1 to 0.9
    const dLow = K.map(({ t, D }) => { const mid = Math.min(56, 0.5 * D), tip = Math.min(D - 7, 88); return [t, tip + (mid - tip) * end(t)]; });
    const ovh = K.map(({ t }) => [t, 18]);
    const dUp = K.map(({ t, D }, i) => [t, Math.max(30, D - 7 - (dLow[i][1] - 18))]);
    return {
      wall: [[-45, 351], [-30, 379], [-18, 400], [-6, 426], [0, 422], [9, 382], [18, 354], [45, 310]].map(([deg, r]) => ({ deg, r, h: WALL_H })),
      foulScale: 0.5,
      backstop: 68,
      lower: { depth: dLow, slope: 0.3, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: ovh, rise: 14, depth: dUp, slope: 0.36, extent: [0.06, 0.94] },
      outfield: { depth: 50, slope: 0.45, spans: [[-45, -6, 50, 0.45], [9, 45, 30, 0.62]], eye: [-6, 9], eyeHeight: 32, eyeDepth: 40 },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#4f6a52', facade: '#8a5642', wall: '#34423a', cream: '#d9cdae' },
    };
  },

  build(ctx) {
    const { THREE, G, M, MAT, tools, dims, parts, views } = ctx;
    const { sweepSolid, textTexture, wallH, clamp } = tools;
    const low = ctx.lod === 'low';
    const E = tools.env, da = dims.deckAt;
    const [bp, bn, ga, gb] = tools.cut(0, 1);
    const NB = bp.length;
    const gAt = (i) => ga + Math.min(i, NB - 1);
    const tAt = (i) => i / (NB - 1);
    const UT0 = 0.06, UT1 = 0.94;
    const hasUp = (i) => tAt(i) >= UT0 && tAt(i) <= UT1;
    const brickM = ctx.mat('brick', '#86523f'), stoneM = ctx.mat('stone', '#cdbf9f'), concM = ctx.mat('concrete', '#aaa592');
    const roofM = ctx.mat('metalRoof', '#5f6a62', { scale: 1.4 }), steelM = ctx.mat('steel', '#46544c'), darkM = ctx.lam('#2a302c');
    const lam = ctx.lam;
    const COL = { steel: '#4d5a52', cream: '#d9cdae', dark: '#232a27', lamp: '#efe6c4', brick: '#7c4a3a', ad: '#cfc6a6', ad2: '#b9b497', ad3: '#a9a58a', rail: '#6d7468' };

    // ---------------- instanced box collector (one mesh, per-instance colours)
    const tmp = new THREE.Object3D(), BOXES = [], LAMPS = [];
    const mat4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const box = (x, y, z, sx, sy, sz, ry, color) => BOXES.push([mat4(x, y, z, sx, sy, sz, ry), color]);
    const beam = (a, b, th, color) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
      tmp.position.copy(A).add(B).multiplyScalar(0.5); tmp.up.set(0, 1, 0);
      if (Math.abs(B.x - A.x) + Math.abs(B.z - A.z) < 1e-6) tmp.up.set(1, 0, 0);
      tmp.lookAt(B); tmp.scale.set(th, th, A.distanceTo(B)); tmp.updateMatrix(); BOXES.push([tmp.matrix.clone(), color]);
    };
    // local frame at a point with outward direction (nx, nz): lx lateral, lz outward
    const at = (px, pz, nx, nz, lx, lz) => { const ry = Math.atan2(nx, nz); return [px + lx * Math.cos(ry) + lz * Math.sin(ry), pz - lx * Math.sin(ry) + lz * Math.cos(ry), ry]; };
    const boxN = (px, pz, nx, nz, lx, lz, y, sx, sy, sz, color) => { const [x, z, ry] = at(px, pz, nx, nz, lx, lz); box(x, y, z, sx, sy, sz, ry, color); };
    const along = (pts, nrm, step, from = 0) => {
      const out = []; let acc = from;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-6) continue;
        while (acc <= L) {
          const u = acc / L; let nx = nrm[i][0] * (1 - u) + nrm[i + 1][0] * u, nz = nrm[i][1] * (1 - u) + nrm[i + 1][1] * u; const l = Math.hypot(nx, nz) || 1;
          out.push({ x: a[0] + (b[0] - a[0]) * u, z: a[1] + (b[1] - a[1]) * u, nx: nx / l, nz: nz / l, i: i + u }); acc += step;
        }
        acc -= L;
      }
      return out;
    };
    const flush = () => {
      if (LAMPS.length) {
        const lm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), ctx.mat('lamp', '#efe6c4'), LAMPS.length);
        LAMPS.forEach((mx, i) => lm.setMatrixAt(i, mx)); lm.instanceMatrix.needsUpdate = true; G.add(lm);
      }
      if (!BOXES.length) return;
      const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8, metalness: 0.1 }), BOXES.length);
      const c = new THREE.Color();
      BOXES.forEach(([mx, col], i) => { m.setMatrixAt(i, mx); m.setColorAt(i, c.set(col)); });
      m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; G.add(m);
    };

    // ======================================================================================================
    // 1. GRANDSTAND: roof over the upper deck, columns in the lower deck, brick facade with piers, gates and entrance towers
    // ======================================================================================================
    const facOff = (i) => { const g = gAt(i); return (hasUp(i) ? da.dEnd(g) : da.dL(g)) + 1; };
    const facH = (i) => { const g = gAt(i); return hasUp(i) ? da.hTop(g) + 8 : da.lowTop(g) + 10; };
    // facade wall (7 ft thick), cornice and stone base course
    ctx.add(sweepSolid(bp, bn, (i) => { const o = facOff(i), H = facH(i); return [[o, 0], [o, H], [o + 7, H], [o + 7, 0]]; }, [0, 1, 0, -1], 0), [brickM, concM]);
    ctx.add(sweepSolid(bp, bn, (i) => { const o = facOff(i), H = facH(i); return [[o - 1.2, H - 2.6], [o - 1.2, H + 1.2], [o + 8.4, H + 1.2], [o + 8.4, H - 2.6]]; }, [0, 0, 0, -1], 0), [stoneM]);
    ctx.add(sweepSolid(bp, bn, (i) => { const o = facOff(i); return [[o + 6.9, 0], [o + 6.9, 4.5], [o + 7.7, 4.5], [o + 7.7, 0]]; }, [0, 0, 0, -1], 0), [stoneM]);
    // roof over the upper deck: front edge just ahead of the upper deck front, falling toward the back
    {
      const i0 = Math.round(UT0 * (NB - 1)), i1 = Math.round(UT1 * (NB - 1));
      const rp = bp.slice(i0, i1 + 1), rn = bn.slice(i0, i1 + 1);
      const f = (i) => { const g = ga + i0 + i; return [da.d0(g) - 5, da.h0(g) + 23, da.dEnd(g) + 8, da.hTop(g) + 9]; };
      ctx.add(sweepSolid(rp, rn, (i) => { const [d0, y0, d1, y1] = f(i); return [[d0, y0], [d1, y1], [d1, y1 + 2.4], [d0, y0 + 2.4]]; }, [0, 1, 2, 1], 1), [darkM, ctx.mat('concrete', '#c9bf9f'), roofM]);
      // steel columns: a front line at the upper-deck front (floor to roof) and a second line in the lower deck under the overhang
      const step = low ? 38 : 19;
      for (const s of along(rp, rn, step, step / 2)) {
        const fi = Math.min(rp.length - 1.001, s.i), g = ga + i0 + Math.floor(fi);
        const d0 = da.d0(g) - 1.2, y0 = 3.5 + dims.sL * d0, y1 = da.h0(g) + 23;
        boxN(s.x, s.z, s.nx, s.nz, 0, d0, (y0 + y1) / 2, 1.1, y1 - y0, 1.1, COL.steel);
        if (!low) {
          const d2 = (da.dL(g) + da.d0(g)) / 2 + 3, ya = 3.5 + dims.sL * d2, yb = da.h0(g) - 6;
          if (yb > ya) boxN(s.x, s.z, s.nx, s.nz, 0, d2, (ya + yb) / 2, 0.9, yb - ya, 0.9, COL.steel);
        }
        // roof truss web at the front fascia line
        boxN(s.x, s.z, s.nx, s.nz, 0, d0 + 0.2, y1 - 1.1, 0.5, 2.2, 0.5, COL.cream);
      }
    }
    // piers, upper windows and gates along the facade
    {
      const step = low ? 48 : 24;
      for (const s of along(bp, bn, step, step / 2)) {
        const i = Math.min(NB - 1, Math.round(s.i)), o = facOff(i) + 7, H = facH(i);
        boxN(s.x, s.z, s.nx, s.nz, -step / 2, o + 0.5, H / 2, 2.2, H, 1.6, COL.cream);                     // pier between bays
        if (!low) {
          if (H > 48) boxN(s.x, s.z, s.nx, s.nz, 0, o + 0.15, H * 0.66, 9, 6.5, 0.5, COL.dark);          // upper window
          if (H > 30) boxN(s.x, s.z, s.nx, s.nz, 0, o + 0.15, H * 0.32, 9, 6.5, 0.5, COL.dark);          // lower window
          if (Math.round(s.i / 3) % 3 === 0) boxN(s.x, s.z, s.nx, s.nz, 0, o + 0.2, 6.5, 9, 13, 0.6, COL.dark);   // gate opening
        }
      }
    }
    // three entrance towers (brick, stone band, arched opening) on the facade
    const gates = [];
    for (const tt of [0.3, 0.5, 0.7]) {
      const i = Math.round(tt * (NB - 1)), o = facOff(i) + 7, H = facH(i) + 14, [px, pz] = bp[i], [nx, nz] = bn[i];
      const [x, z, ry] = at(px, pz, nx, nz, 0, o + 7);
      const t = ctx.add(new THREE.BoxGeometry(30, H, 14), brickM); t.position.set(x, H / 2, z); t.rotation.y = ry;
      const cap = ctx.add(new THREE.BoxGeometry(33, 2.4, 17), stoneM); cap.position.set(x, H + 1.2, z); cap.rotation.y = ry;
      const band = ctx.add(new THREE.BoxGeometry(31, 2, 15), stoneM); band.position.set(x, H * 0.5, z); band.rotation.y = ry;
      boxN(px, pz, nx, nz, 0, o + 14.2, 10, 13, 20, 0.6, COL.dark);
      boxN(px, pz, nx, nz, 0, o + 14.2, 21.2, 15, 2.4, 0.8, COL.cream);
      boxN(px, pz, nx, nz, 0, o + 14.2, H * 0.72, 8, 9, 0.6, COL.dark);
      gates.push({ x: px + nx * (o + 14), z: pz + nz * (o + 14), nx, nz });
    }

    // ======================================================================================================
    // 2. OUTFIELD: wall panels (blank), right-field screen, pavilion roof, rear walls, bleachers
    // ======================================================================================================
    const wallPanel = (deg, w, h0, h1, color) => {
      const a = tools.wallAt(deg - 1, -0.5, 0), b = tools.wallAt(deg + 1, -0.5, 0), c = tools.wallAt(deg, -0.5, 0);
      const tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz), nx = tz / l, nz = -tx / l;   // inward normal
      const sgn = (nx * -c.x + nz * -c.z) >= 0 ? 1 : -1;
      box(c.x, (h0 + h1) / 2, c.z, w, h1 - h0, 0.5, Math.atan2(sgn * nx, sgn * nz), color);
    };
    for (const [d, w, col] of [[-42, 24, COL.ad], [-36, 30, COL.ad2], [-27, 22, COL.ad], [-21, 26, COL.ad3], [-14, 30, COL.ad], [-9, 22, COL.ad2], [3, 24, COL.ad3], [22, 22, COL.ad], [29, 26, COL.ad2], [36, 22, COL.ad3], [41, 20, COL.ad]]) wallPanel(d, w, 1.4, 8.2, col);
    // right-field screen: 25 ft of wire mesh on posts, deg 18 .. 45
    {
      const [p, n, dg] = tools.span(18, 45), h = (i) => wallH(ctx.spec, dg[i]);
      ctx.add(sweepSolid(p, n, (i) => [[-0.2, h(i)], [-0.2, h(i) + 25], [0.3, h(i) + 25], [0.3, h(i)]], [0, 0, 0, 0], 0), lam('#2c3330', { transparent: true, opacity: 0.32, depthWrite: false }));
      for (const s of along(p, n, low ? 28 : 14, 0)) boxN(s.x, s.z, s.nx, s.nz, 0, 0, WALL_H + 12.5, 0.7, 25, 0.7, COL.steel);
      ctx.add(sweepSolid(p, n, (i) => [[-0.5, h(i) + 24.4], [-0.5, h(i) + 25.4], [0.6, h(i) + 25.4], [0.6, h(i) + 24.4]], [0, 0, 0, 0], 0), [steelM]);
    }
    // pavilion: roof on posts over the right-field seats (deg 9 .. 45), brick rear wall
    {
      const [p, n, dg] = tools.span(9, 45), dep = 30, h = (i) => wallH(ctx.spec, dg[i]) + 3;
      ctx.add(sweepSolid(p, n, (i) => [[2, h(i) + 17], [4 + dep + 3, h(i) + 0.62 * dep + 10], [4 + dep + 3, h(i) + 0.62 * dep + 12.4], [2, h(i) + 19.4]], [0, 1, 2, 1], 1), [darkM, ctx.mat('concrete', '#c9bf9f'), roofM]);
      for (const s of along(p, n, low ? 40 : 20, 8)) {
        boxN(s.x, s.z, s.nx, s.nz, 0, 3, h(Math.floor(s.i)) + 8.5, 1, 17, 1, COL.steel);
        if (!low) boxN(s.x, s.z, s.nx, s.nz, 0, 4 + dep * 0.6, h(Math.floor(s.i)) + 0.62 * dep * 0.6 + 8, 0.9, 16, 0.9, COL.steel);
      }
      ctx.add(sweepSolid(p, n, (i) => [[4 + dep, 0], [4 + dep, h(i) + 0.62 * dep + 12], [4 + dep + 3.5, h(i) + 0.62 * dep + 12], [4 + dep + 3.5, 0]], [0, 1, 0, -1], 0), [brickM, concM]);
    }
    // left-field and centre bleachers: concrete rear wall, plain stepped backdrop
    {
      const [p, n, dg] = tools.span(-45, -6), dep = 50, h = (i) => wallH(ctx.spec, dg[i]) + 3;
      ctx.add(sweepSolid(p, n, (i) => [[4 + dep, 0], [4 + dep, h(i) + 0.45 * dep + 4], [4 + dep + 3, h(i) + 0.45 * dep + 4], [4 + dep + 3, 0]], [0, 1, 0, -1], 0), [concM, concM]);
      for (const s of along(p, n, low ? 44 : 22, 6)) boxN(s.x, s.z, s.nx, s.nz, 0, 4 + dep + 1, h(Math.floor(s.i)) + 0.45 * dep / 2 + 2, 1.6, h(Math.floor(s.i)) + 0.45 * dep + 4, 1.4, COL.cream);
    }

    // ======================================================================================================
    // 3. SCOREBOARD between two lattice light towers (left-centre, behind the bleachers), plus two more towers on the pavilion side
    // ======================================================================================================
    const faceHome = (x, z) => Math.atan2(-x, -z);
    {
      const [bx, bz] = PQ(142, 404), ry = faceHome(bx, bz), BY = 40;
      const loc = (lx, lz) => [bx + lx * Math.cos(ry) + lz * Math.sin(ry), bz - lx * Math.sin(ry) + lz * Math.cos(ry)];
      const part = (lx, y, lz, sx, sy, sz, color) => { const [x, z] = loc(lx, lz); box(x, y, z, sx, sy, sz, ry, color); };
      for (const lx of [-34, -12, 12, 34]) part(lx, BY / 2, 0, 2.2, BY, 2.2, COL.steel);                   // legs
      for (const y of [12, 26]) part(0, y, 0, 72, 1.3, 1.3, COL.steel);
      part(0, BY + 12, 0, 40, 24, 3, COL.dark);                                                           // score panel (blank face)
      const gt = textTexture((g, w, h) => {
        g.fillStyle = '#1b2421'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3d4a44'; g.lineWidth = 3;
        for (let k = 1; k < 12; k++) { g.beginPath(); g.moveTo(w * k / 12, 8); g.lineTo(w * k / 12, h - 8); g.stroke(); }
        for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(8, h * k / 4); g.lineTo(w - 8, h * k / 4); g.stroke(); }
      }, 256, 128);
      const [fx, fz] = loc(0, 1.6), face = ctx.add(new THREE.PlaneGeometry(38, 22), new THREE.MeshBasicMaterial({ map: gt })); face.position.set(fx, BY + 12, fz); face.rotation.y = ry;
      part(-33, BY + 11, 0, 28, 22, 2.4, COL.ad); part(33, BY + 11, 0, 28, 22, 2.4, COL.ad2);            // blank side panels
      part(0, BY + 29, 0, 96, 11, 2.6, COL.ad3);                                                          // blank upper band
      part(0, BY + 29, 1.5, 92, 8.4, 0.4, COL.ad);
      part(0, BY + 39, 0, 16, 8, 2.6, COL.cream);                                                         // clock block
      const ct = textTexture((g, w, h) => {
        g.fillStyle = '#efe6c8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a302c'; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.stroke();
        g.lineWidth = 7; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 24); g.stroke(); g.beginPath(); g.moveTo(64, 64); g.lineTo(92, 78); g.stroke();
      }, 128, 128);
      const [cx, cz] = loc(0, 1.8), dial = ctx.add(new THREE.CircleGeometry(4.2, 24), new THREE.MeshBasicMaterial({ map: ct })); dial.position.set(cx, BY + 39, cz); dial.rotation.y = ry;
    }
    const tower = (p, q, H) => {
      const [x, z] = PQ(p, q), ry = faceHome(x, z), w0 = 9, w1 = 4.6, lv = 6;
      const loc = (lx, lz) => [x + lx * Math.cos(ry) + lz * Math.sin(ry), z - lx * Math.sin(ry) + lz * Math.cos(ry)];
      const wAt = (y) => w0 + (w1 - w0) * (y / H);
      const corner = (sx, sz, y) => { const [a, b] = loc(sx * wAt(y), sz * wAt(y)); return [a, y, b]; };
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) beam(corner(sx, sz, 0), corner(sx, sz, H), 1.0, COL.steel);
      for (let k = 0; k < lv; k++) {
        const y0 = (H * k) / lv, y1 = (H * (k + 1)) / lv, cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        for (let c = 0; c < 4; c++) {
          const [s0, s1] = [cs[c], cs[(c + 1) % 4]];
          beam(corner(s0[0], s0[1], y1), corner(s1[0], s1[1], y1), 0.6, COL.steel);
          if (!low) { beam(corner(s0[0], s0[1], y0), corner(s1[0], s1[1], y1), 0.45, COL.steel); beam(corner(s1[0], s1[1], y0), corner(s0[0], s0[1], y1), 0.45, COL.steel); }
        }
      }
      const [px, pz] = loc(0, w1 + 1);   // lamp rack in front of the top, facing home
      box(x, H + 11, z, 30, 2, 5, ry, COL.steel);
      const rows = low ? 2 : 4, cols = low ? 4 : 7;
      box(px, H + 9 + rows * 2.2, pz, cols * 4.4 + 1, rows * 4.4 + 1, 1.2, ry, COL.dark);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const [lx, lz] = loc((c - (cols - 1) / 2) * 4.4, w1 + 2.2); LAMPS.push(mat4(lx, H + 9 + 2.2 + r * 4.4, lz, 3.2, 3.2, 0.8, ry)); }
    };
    tower(52, 408, 104); tower(238, 408, 104);
    tower(336, 60, 86); tower(336, 230, 86);

    // ======================================================================================================
    // 4. SURROUNDINGS of 1966: brick row-house blocks on the St. Louis grid, Grand Blvd, Dodier St, Spring Ave, Sullivan Ave
    // ======================================================================================================
    {
      let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      const R = low ? 1050 : 1900;
      E.ground(2500, { color: '#7a7767' });
      E.config({ era: 1966, cars: 0.3 });
      const AV = [-1700, -1180, -660, STREET.spring, STREET.grand, 908, 1428, 1948], QS = [-2080, -1450, -820, STREET.dodier, STREET.sullivan, 1070, 1700, 2330];
      const aw = (p) => (p === STREET.grand ? 70 : 38), cw = (q) => (q === STREET.dodier || q === STREET.sullivan ? 40 : 36);
      const lim = 2400;
      for (const p of AV) E.road([PQ(p, -lim), PQ(p, lim)], aw(p), { sidewalk: 10, lanes: p === STREET.grand ? 4 : 2, traffic: p === STREET.grand ? 0.12 : 0.04 });
      for (const q of QS) E.road([PQ(-1800, q), PQ(2300, q)], cw(q), { sidewalk: 10, lanes: 2, traffic: 0.04 });
      const blockPoly = (pa, pb, qa, qb) => { const ia = aw(pa) / 2 + 10, ib = aw(pb) / 2 + 10, ja = cw(qa) / 2 + 10, jb = cw(qb) / 2 + 10; return [PQ(pa + ia, qa + ja), PQ(pb - ib, qa + ja), PQ(pb - ib, qb - jb), PQ(pa + ia, qb - jb)]; };
      const palette = ['#8d5a46', '#7d4f3f', '#9a6350', '#6f4a3c', '#a06b52', '#8a6a50', '#76503f', '#94705a'];
      const list = [], poly = (p0, q0, p1, q1) => [PQ(p0, q0), PQ(p1, q0), PQ(p1, q1), PQ(p0, q1)];
      const row = (pa, qa, pb, qb, seg) => {                         // a row of attached houses cut into segments with gangways between
        const along_p = Math.abs(pb - pa) > Math.abs(qb - qa), L = along_p ? Math.abs(pb - pa) : Math.abs(qb - qa), n = Math.max(1, Math.round(L / seg)), sl = L / n;
        for (let k = 0; k < n; k++) {
          const f0 = (k * sl + 6) / L, f1 = ((k + 1) * sl - 6) / L;
          const P0 = pa + (pb - pa) * f0, Q0 = qa + (qb - qa) * f0, P1 = pa + (pb - pa) * f1, Q1 = qa + (qb - qa) * f1;
          const pl = along_p ? poly(P0, qa, P1, qb) : poly(pa, Q0, pb, Q1);
          list.push({ poly: pl, height: 28 + Math.floor(rnd() * 3) * 4, style: 'rowhouse', seed: Math.floor(rnd() * 999) });
        }
      };
      for (let i = 0; i < AV.length - 1; i++) for (let j = 0; j < QS.length - 1; j++) {
        const pa = AV[i], pb = AV[i + 1], qa = QS[j], qb = QS[j + 1];
        if (pa === STREET.spring && qa === STREET.dodier) continue;                                // the ballpark block
        const cx = (pa + pb) / 2, cq = (qa + qb) / 2, c = PQ(cx, cq);
        if (Math.hypot(c[0], c[1]) > R) continue;
        E.block(blockPoly(pa, pb, qa, qb), { surface: 'grass', sidewalk: 3, color: '#8a8a6c' });
        const ia = (pa === STREET.grand ? 50 : 32), ib = (pb === STREET.grand ? 50 : 32), ja = 32, jb = 32, dpt = 46;
        const rowSeg = low ? 210 : 130;
        row(pa + ia, qa + ja, pa + ia + dpt, qb - jb, rowSeg);                                      // along the west avenue (rows face the avenue)
        row(pb - ib - dpt, qa + ja, pb - ib, qb - jb, rowSeg);                                      // along the east avenue
        row(pa + ia + dpt + 16, qa + ja, pb - ib - dpt - 16, qa + ja + dpt, rowSeg * 1.1);          // along the south cross street
        row(pa + ia + dpt + 16, qb - jb - dpt, pb - ib - dpt - 16, qb - jb, rowSeg * 1.1);          // along the north cross street
      }
      // landmarks and larger buildings (flats on Grand and Dodier, two churches, a corporate-style block)
      const big = (p0, q0, p1, q1, h, color, extra = {}) => list.push({ poly: poly(p0, q0, p1, q1), height: h, ...(color ? { color } : {}), ...extra });
      big(445, -150, 520, 10, 46, null, { style: 'apartment' });
      big(445, 60, 520, 190, 44, null, { style: 'apartment' });
      big(-285, 85, -225, 195, 34, null, { style: 'church' });                                         // 60 x 110 ft (a 100 ft wide nave made a huge dark roof)
      big(1015, 125, 1075, 230, 38, null, { style: 'church' });
      big(-180, -520, 120, -420, 52, null, { style: 'civic' });                                        // school block on Dodier south side
      E.buildings(list);
      // trees along the avenues
      if (!low) {
        for (const p of [STREET.spring, STREET.grand, 908, -660]) {
          const pts = []; for (let q = -1500; q <= 1500; q += 45) pts.push(PQ(p + (p === STREET.grand ? 46 : 28), q));
          E.treeRow(pts, 50, { kind: 'deciduous', size: 26, seed: Math.abs(p) });
        }
        const lamp = []; for (let q = -900; q <= 900; q += 90) lamp.push(PQ(STREET.grand - 38, q));
        E.lamps(lamp, { height: 24 });
      }
    }

    // ======================================================================================================
    // 5. views
    // ======================================================================================================
    {
      const g = gates[0], P = [g.x + g.nx * 42 - g.nz * 130, 6, g.z + g.nz * 42 + g.nx * 130];   // from the far sidewalk, 130 ft down the street, at eye height
      views.gate = { pos: P, look: [g.x, 32, g.z], label: 'Gate' };
      views.district = { pos: [-780, 760, 1240], look: [40, 0, -120], label: 'Neighborhood', orbit: true };
      views.screen = { pos: [-120, 34, -190], look: [190, 22, -290], label: 'Right-Field Screen' };
      views.board = { pos: [60, 12, -110], look: [-195, 52, -381], label: 'Scoreboard' };
    }
    flush();
  },
};
