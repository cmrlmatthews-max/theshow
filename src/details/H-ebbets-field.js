// Detail module: Ebbets Field, Brooklyn (1913-1957, Brooklyn Dodgers). Units: feet.   FINAL CONFIGURATION: 1957 season.
// Why 1957: last year a major-league team used the park; the 1948 front rows (shorter outfield) and the right-field screen were in place.
// FROM TEXT (Wikipedia, Clem's Baseball, SABR): posted distances LF 348, left-center 351, deep left-center/CF 393, deep right-center
//  bleacher corner 376, notch 399 (door), right-center scoreboard edges 344 and 318, RF pole 297; backstop 71 (modelled 58-62);
//  right field wall 38 ft overall (concrete wall + screen); LF and CF walls ~10 ft; stands double-decked from the RF pole around home,
//  across left and into center field (1931), notch for a big door in deep right-center; bleachers gone by 1931; field slopes to Bedford
//  Avenue; lights from 1938 (lattice towers on the roof); rotunda behind home with arched openings.
//  Streets: Bedford Ave (east, right field), Sullivan Place (south, first-base side), McKeever Place (west, ex-Cedar St), Montgomery St (north).
// FROM THE WIDE SHEET (wide.png, 1.6404 ft/px): home plate at mosaic px (1170,1010), CF bearing 40 deg (NE). With that the RF pole falls on
//  the Bedford Ave kerb (r ~ 290) and the notch (r ~ 400 at +16 deg) too, so the wall follows Bedford. Street lines Bedford / Sullivan /
//  McKeever / Montgomery / Empire Blvd / Washington Ave / Franklin Ave, the Flatbush row-house blocks and the Botanic Garden edge are read
//  from the sheet (street tilt and spacing).
// FROM PHOTOGRAPHS (photo 1 postcard aerial, 3 entrance, 6 interior, 9 wall): brick facade with tall arched windows and stone keystones,
//  striped entrance awning, flat roof over a two-deck grandstand with steel columns, lattice light towers standing on the roof, scoreboard in
//  the right-field wall with blank panels and a clock crown, advertising panels on the wall left blank.
// ESTIMATED: heights (facade 56, roof 62, wall heights), deck depths (squeezed to fit between the field and Sullivan Place), rotunda size and
//  position, bay rhythm, tower and column positions, the outfield upper deck (only one tier is modelled in left/center field), all
//  surroundings other than the street lines (row houses and apartment blocks are generic in height and colour), tree positions.
// LEVEL 6: lamp banks use the lamp kind; the wing roof now slopes up toward the field; row houses and apartments use styles (era 1957), cars and
//  light traffic on; infill fills the bare ground south of Sullivan Place, west of McKeever Place and north of Montgomery St; new view Sullivan Place.
//  Still estimated: infill and style footprints and heights (1957 fabric is generic Brooklyn), wing roof slope.
const D2R = Math.PI / 180, FT = 1.6404;
// ---- site transform: wide.png pixel -> model feet
const HPX = [1170, 1010], BRG = 40 * D2R;
const UX = Math.sin(BRG), UY = -Math.cos(BRG), RX = -UY, RY = UX;
const M = (px, py) => { const dx = px - HPX[0], dy = py - HPX[1]; return [(dx * RX + dy * RY) * FT, -(dx * UX + dy * UY) * FT]; };
// skew street grid of the park block: a along Sullivan Place (toward Bedford = +), b along Bedford (south = +)
const SU = [0.731, -0.682], BD = [0.476, 0.88], O = [255, -117];
const DET = SU[0] * BD[1] - BD[0] * SU[1];
const toAB = (x, z) => { const dx = x - O[0], dz = z - O[1]; return [(dx * BD[1] - BD[0] * dz) / DET, (SU[0] * dz - SU[1] * dx) / DET]; };
const fromAB = (a, b) => [O[0] + a * SU[0] + b * BD[0], O[1] + a * SU[1] + b * BD[1]];
const A_BED = -6, A_MCK = -515, B_SUL = -8, B_MON = -440;      // block edges (kerbs of the four streets)
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const tab = (t, rows) => {
  if (t <= rows[0][0]) return rows[0][1];
  for (let k = 1; k < rows.length; k++) if (t <= rows[k][0]) { const [ta, a] = rows[k - 1], [tb, b] = rows[k]; return a + ((b - a) * (t - ta)) / (tb - ta); }
  return rows[rows.length - 1][1];
};

const LOWER = [[0, 24], [0.2, 32], [0.4, 34], [0.5, 36], [0.6, 40], [0.8, 46], [1, 40]];
const UPPER = [[0, 14], [0.2, 20], [0.4, 22], [0.5, 20], [0.6, 24], [0.8, 32], [1, 28]];
const FAC_H = 56, ROOF_H = 62;

export default {
  config() {
    // wall corners (deg from CF, r, h): LF pole -> CF -> deep right-center notch -> scoreboard -> RF pole
    const w = [
      { deg: -45, r: 348, h: 10 }, { deg: -33, r: 351, h: 10 }, { deg: -14, r: 393, h: 10 }, { deg: 2, r: 393, h: 10 },
      { deg: 9, r: 396, h: 10 }, { deg: 15, r: 399, h: 19 }, { deg: 16, r: 399, h: 19 }, { deg: 22, r: 376, h: 19 },
      { deg: 28, r: 344, h: 19 }, { deg: 37, r: 318, h: 19 }, { deg: 45, r: 297, h: 19 },
    ];
    return {
      wall: w, foulScale: 0.6, backstop: 60,
      lower: { depth: LOWER, slope: 0.34, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: 8, rise: 20, depth: UPPER, slope: 0.6, extent: [0.02, 0.98] },
      outfield: { depth: 24, slope: 0.5, spans: [[-45, 14, 24, 0.5]], eye: null },
      skip: { scoreboard: true, lights: true },
      colors: { seat: '#4c5f4a', facade: '#8a5a44', wall: '#3d5a40', cream: '#dccfae' },
    };
  },

  build(ctx) {
    const { THREE, G, tools, dims } = ctx;
    const E = tools.env, high = ctx.lod === 'high';
    const brick = ctx.mat('brick', '#8a5640'), stone = ctx.mat('stone', '#d6c9a8'), conc = ctx.mat('concrete', '#b9b3a2');
    const roofM = ctx.mat('concrete', '#a29f94'), steel = ctx.mat('steel', '#59605f');
    const dark = ctx.lam('#252321'), cream = ctx.lam('#dccfae');
    const ng = (geo) => { geo.clearGroups(); return geo; };
    const BX = (w, h, d) => ng(new THREE.BoxGeometry(w, h, d)), CY = (...a) => ng(new THREE.CylinderGeometry(...a));

    // ---------- bowl back edge (inner) and street-clamped facade (outer) along t
    const N = 90, inner = [], outer = [];
    const gap = (t) => 26 + 150 * Math.exp(-Math.pow((t - 0.64) / 0.05, 2));       // wing toward the Sullivan/McKeever corner
    for (let k = 0; k <= N; k++) {
      const t = k / N, g = Math.round(t * dims.N1);
      const e = dims.deckAt.dEnd(g) + 3;
      const bi = tools.foulAt(t, e, 0), bo = tools.foulAt(t, e + gap(t), 0);
      inner.push([bi.x, bi.z]);
      let [a, b] = toAB(bo.x, bo.z);
      a = clamp(a, A_MCK, A_BED); b = clamp(b, B_MON, B_SUL);
      outer.push(fromAB(a, b));
    }
    // brick ribbon (outer wall), flat roof strip, and the facade rhythm
    const quad = (pos, a, b, c, d) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    const wallPos = [], roofPos = [], cornPos = [];
    for (let k = 0; k < N; k++) {
      const p = outer[k], q = outer[k + 1], pi = inner[k], qi = inner[k + 1];
      quad(wallPos, [p[0], -3, p[1]], [q[0], -3, q[1]], [q[0], FAC_H, q[1]], [p[0], FAC_H, p[1]]);
      const rise = (t) => 1 + Math.min(9, gap(t) * 0.07), hp = rise(k / N), hq = rise((k + 1) / N);
      quad(roofPos, [p[0], FAC_H, p[1]], [q[0], FAC_H, q[1]], [qi[0], FAC_H + hq, qi[1]], [pi[0], FAC_H + hp, pi[1]]);
      quad(cornPos, [p[0], FAC_H - 5, p[1]], [q[0], FAC_H - 5, q[1]], [q[0], FAC_H + 2.5, q[1]], [p[0], FAC_H + 2.5, p[1]]);
    }
    const mk = (pos, mat) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return ctx.add(g, mat); };
    mk(wallPos, brick); mk(roofPos, roofM); mk(cornPos, stone);

    // window rhythm: tall arched openings every 17 ft on two storeys, dark, instanced; stone sills as thin bars
    const wins = [];
    for (let k = 0; k < N; k++) {
      const p = outer[k], q = outer[k + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (L < 0.5) continue;
      const tx = (q[0] - p[0]) / L, tz = (q[1] - p[1]) / L, nx = tz, nz = -tx;   // normal sign fixed below
      const side = ((p[0] - 0) * nx + (p[1] - 40) * nz) > 0 ? 1 : -1;
      const n = Math.max(1, Math.round(L / 17));
      for (let i = 0; i < n; i++) {
        const f = (i + 0.5) / n, x = p[0] + (q[0] - p[0]) * f, z = p[1] + (q[1] - p[1]) * f;
        for (const y of [14, 36]) wins.push([x + side * nx * 0.4, y, z + side * nz * 0.4, Math.atan2(side * nx, side * nz)]);
      }
    }
    const wg = BX(7, 15, 1.2), wm = new THREE.InstancedMesh(wg, dark, wins.length);
    const tmp = new THREE.Object3D();
    wins.forEach((w, i) => { tmp.position.set(w[0], w[1], w[2]); tmp.rotation.set(0, w[3], 0); tmp.updateMatrix(); wm.setMatrixAt(i, tmp.matrix); });
    G.add(wm);
    const hg = BX(9, 2, 1.6), hm = new THREE.InstancedMesh(hg, stone, wins.length);
    wins.forEach((w, i) => { tmp.position.set(w[0], w[1] + 8.5, w[2]); tmp.rotation.set(0, w[3], 0); tmp.updateMatrix(); hm.setMatrixAt(i, tmp.matrix); });
    G.add(hm);

    // ---------- rotunda at the wing toward the Sullivan/McKeever corner
    let kr = 0, best = 1e9;
    const cor = fromAB(A_MCK + 4, B_SUL - 4);
    outer.forEach((p, k) => { const d = Math.hypot(p[0] - cor[0], p[1] - cor[1]); if (d < best) { best = d; kr = k; } });
    const rp = outer[kr];
    const cyl = CY(36, 36, 64, 32);
    const rot = ctx.add(cyl, brick); rot.position.set(rp[0], 29, rp[1]);
    const ring = ctx.add(CY(38, 38, 4, 32), stone); ring.position.set(rp[0], 59, rp[1]);
    const cap = ctx.add(CY(36, 36, 3, 32), roofM); cap.position.set(rp[0], 62.5, rp[1]);
    // arched openings around the drum
    const ag = BX(9, 26, 1.4), am = new THREE.InstancedMesh(ag, dark, 14);
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; tmp.position.set(rp[0] + Math.sin(a) * 36.3, 30, rp[1] + Math.cos(a) * 36.3); tmp.rotation.set(0, a, 0); tmp.updateMatrix(); am.setMatrixAt(i, tmp.matrix); }
    G.add(am);
    const awn = ctx.add(CY(41, 38, 1.4, 32, 1, true), ctx.lam('#6a7a62')); awn.position.set(rp[0], 16, rp[1]);
    // name panel (plain ballpark name) on the drum
    const tex = tools.textTexture((g, w, h) => { g.fillStyle = '#d9cdb0'; g.fillRect(0, 0, w, h); g.fillStyle = '#34302a'; g.font = 'bold 60px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EBBETS FIELD', w / 2, h / 2); }, 512, 96);
    const sign = ctx.add(new THREE.PlaneGeometry(42, 8), new THREE.MeshBasicMaterial({ map: tex }));
    // face the sign away from home plate
    const ang = Math.atan2(rp[0], rp[1]);
    sign.position.set(rp[0] + Math.sin(ang) * 36.9, 46, rp[1] + Math.cos(ang) * 36.9); sign.rotation.y = ang;

    // ---------- right-field screen above the wall and the scoreboard in the wall
    const wallDeg = (d) => ({ r: tools.wallR(ctx.spec, d), a: d * D2R });
    const pt = (d, out = 0) => { const q = wallDeg(d); const r = q.r + out; return [r * Math.sin(q.a), -r * Math.cos(q.a)]; };
    const scrPos = [];
    const sd = [15.5, 22, 28, 37, 45];
    for (let i = 0; i < sd.length - 1; i++) { const p = pt(sd[i]), q = pt(sd[i + 1]); quad(scrPos, [p[0], 19, p[1]], [q[0], 19, q[1]], [q[0], 38, q[1]], [p[0], 38, p[1]]); }
    mk(scrPos, ctx.mat('glass', null, { opacity: 0.22 }));
    {
      const pd = [15.5, 22, 28, 33, 37, 41, 45], im = new THREE.InstancedMesh(BX(0.8, 19, 0.8), steel, pd.length), o2 = new THREE.Object3D();
      pd.forEach((d, i) => { const p = pt(d); o2.position.set(p[0], 28.5, p[1]); o2.updateMatrix(); im.setMatrixAt(i, o2.matrix); });
      G.add(im);
    }
    // scoreboard: a cream-framed dark board with blank panels, clock crown, between 28.5 and 36.5 deg
    {
      const p = pt(29, 1.5), q = pt(36.5, 1.5), cx = (p[0] + q[0]) / 2, cz = (p[1] + q[1]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const yaw = Math.atan2(q[0] - p[0], q[1] - p[1]) + Math.PI / 2;
      const grp = new THREE.Group(); grp.position.set(cx, 0, cz); grp.rotation.y = yaw - Math.PI / 2 + Math.PI / 2; G.add(grp);
      const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); grp.add(m); return m; };
      add(BX(L, 24, 3), ctx.lam('#2f3a33'), 0, 31, 0);
      add(BX(L + 2, 2, 4), cream, 0, 43.5, 0);
      add(BX(L + 2, 2, 4), cream, 0, 19.5, 0);
      add(BX(L * 0.5, 9, 0.6), ctx.lam('#1c211d'), -L * 0.18, 34, 1.7);
      add(BX(L * 0.28, 6, 0.6), ctx.lam('#c9bf9f'), L * 0.3, 36, 1.7);
      add(CY(5, 5, 1.4, 20), cream, 0, 49, 0).rotation.x = Math.PI / 2;
      add(BX(L * 0.7, 5, 3.2), ctx.lam('#3b463d'), 0, 24, 0);
      grp.rotation.y = Math.atan2(q[0] - p[0], q[1] - p[1]) - Math.PI / 2;
    }

    // ---------- lattice light towers standing on the roof (instanced: legs, cross bars, lamp banks)
    {
      const tw = [0.06, 0.3, 0.56, 0.75, 0.95], base = FAC_H + 1, o = new THREE.Object3D();
      const legs = new THREE.InstancedMesh(BX(1.2, 52, 1.2), steel, tw.length * 4);
      const bars = new THREE.InstancedMesh(BX(8, 0.8, 8), steel, tw.length * 3);
      const banks = new THREE.InstancedMesh(BX(34, 10, 1.6), ctx.lam('#3d403c'), tw.length);
      const lamps = new THREE.InstancedMesh(BX(32, 8, 0.4), ctx.mat('lamp', '#e9e2c6'), tw.length);
      let li = 0, bi = 0;
      tw.forEach((t, ti) => {
        const p = inner[Math.round(t * N)], bx = p[0], bz = p[1], yaw = Math.atan2(-bx, bz) + Math.PI;
        for (const [ox, oz] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) { o.position.set(bx + ox, base + 26, bz + oz); o.rotation.set(0, 0, 0); o.updateMatrix(); legs.setMatrixAt(li++, o.matrix); }
        for (const y of [10, 24, 40]) { o.position.set(bx, base + y, bz); o.rotation.set(0, 0, 0); o.updateMatrix(); bars.setMatrixAt(bi++, o.matrix); }
        o.position.set(bx, base + 56, bz); o.rotation.set(0, yaw, 0); o.updateMatrix(); banks.setMatrixAt(ti, o.matrix);
        o.position.set(bx, base + 56, bz); o.rotation.set(0, yaw, 0); o.translateZ(1.1); o.updateMatrix(); lamps.setMatrixAt(ti, o.matrix);
      });
      G.add(legs, bars, banks, lamps);
    }

    // ---------- left/center-field upper tier (the 1931 double deck), tucked against Montgomery Street
    {
      const [sp, sn] = tools.span(-30, 14);
      const poly = () => [[24, 0], [24, 17], [50, 36], [50, 0]];
      const up = ctx.add(tools.sweepSolid(sp, sn, poly, [ctx.MAT.CREAM, ctx.MAT.SEAT, ctx.MAT.FACADE, -1], ctx.MAT.FACADE), ctx.M);
      const [rp2, rn2] = tools.span(-30, 14);
      const roofPts = rp2.map((p, i) => [p[0] + rn2[i][0] * 52, p[1] + rn2[i][1] * 52]);
      const rg = []; const rn3 = rp2.map((p, i) => [p[0] + rn2[i][0] * 30, p[1] + rn2[i][1] * 30]);
      for (let i = 0; i < roofPts.length - 1; i++) quad(rg, [rn3[i][0], 44, rn3[i][1]], [rn3[i + 1][0], 44, rn3[i + 1][1]], [roofPts[i + 1][0], 44, roofPts[i + 1][1]], [roofPts[i][0], 44, roofPts[i][1]]);
      mk(rg, roofM);
    }

    // ---------- surroundings
    ctx.views.gate = { pos: [rp[0] + Math.sin(ang) * 150, 32, rp[1] + Math.cos(ang) * 150], look: [rp[0], 38, rp[1]], label: 'Rotunda' };
    ctx.views.district = { pos: [-900, 700, 1000], look: [60, 0, -150], label: 'Neighborhood', orbit: true };
    ctx.views.bedford = { pos: [-120, 60, -260], look: [260, 18, -300], label: 'Right Field Wall' };

    const sp = fromAB(-130, 12);
    ctx.views.street = { pos: [sp[0], 6, sp[1]], look: [rp[0], 28, rp[1]], label: 'Sullivan Place' };
    surroundings(ctx);
  },
};

function surroundings(ctx) {
    const E = ctx.tools.env, high = ctx.lod === 'high', R = high ? 1900 : 1000;
    E.ground(2500, { color: '#8c8982' });
    E.config({ era: 1957, cars: 0.5, traffic: 0 });
    // tilted-grid street helper: points in mosaic px
    const L = (pts) => pts.map(([x, y]) => M(x, y));
    const road = (pts, w, o) => E.road(L(pts), w, o);
    // streets with measured lines
    road([[1450, 500], [1405, 700], [1340, 1000], [1320, 1100], [1300, 1236], [1270, 1500]], 70, { lanes: 4 });                 // Bedford Ave
    road([[800, 1090], [1000, 1073], [1340, 1052], [1700, 1020], [2300, 985]], 52, { lanes: 3 });                              // Sullivan Place
    road([[1093, 720], [1060, 900], [1007, 1067], [990, 1236]], 44, { lanes: 2 });                                              // McKeever Place
    road([[800, 580], [1000, 625], [1147, 657], [1400, 715], [2300, 760]], 44, { lanes: 2 });                                   // Montgomery St
    road([[400, 1285], [900, 1245], [1320, 1236], [1920, 1170], [2400, 1150]], 80, { lanes: 6 });                               // Empire Blvd
    road([[534, 0], [624, 504], [690, 1200], [720, 1500]], 70, { lanes: 4 });                                                   // Washington Ave
    road([[1000, 0], [930, 700], [800, 1085], [740, 1250]], 50, { lanes: 3 });                                                  // Franklin Ave
    road([[1535, 520], [1500, 1020], [1470, 1236], [1450, 1800]], 46, { lanes: 2 });                                            // short avenue east of Bedford
    road([[2000, 0], [1968, 1080], [1940, 1800]], 66, { lanes: 4 });                                                            // Nostrand Ave
    // generic cross streets
    for (const y0 of [893, 733, 568, 405, 245, 1356, 1476, 1596, 1716]) road([[1350, y0 + 6], [1900, y0 - 24], [2400, y0 - 50]], 40, {});
    for (const y0 of [893, 733, 568, 405, 245, 1356, 1476, 1596, 1716]) road([[700, y0 + 24], [1100, y0 + 6], [1350, y0 + 2]], 40, {});

    // Botanic Garden / Prospect Park lawn west of Washington Ave
    E.area(L([[-100, -100], [530, -100], [620, 500], [686, 1200], [716, 1500], [600, 1700], [300, 1800], [-100, 1800]]), 'lawn');
    if (high) E.trees(L([[60, 200], [200, 300], [350, 420], [120, 640], [300, 760], [420, 880], [180, 980], [380, 1100], [500, 1250], [200, 1300], [100, 1500], [330, 1600], [450, 1520]]), { kind: 'deciduous', size: 1.4, seed: 4 });

    // row houses and apartment blocks on the grid east of Bedford and around the park
    const high0 = false;
    const ew = [[1056, 893], [893, 733], [733, 568], [568, 405], [405, 245], [1236, 1356], [1356, 1476], [1476, 1596], [1596, 1716]];
    const av = [[1350, 1535], [1535, 1968], [1968, 2380]];
    const bl = [];
    const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
    const cols = ['#a4694f', '#8f5a45', '#b08060', '#98664c', '#a88b6a', '#7d5a4a'];
    for (const [ya, yb] of ew) for (const [xa, xb] of av) {
      // block corners in px, row-house strips along the north and south edges, shifted for the tilt (-0.06)
      const m = 24, ytilt = (x) => -0.06 * (x - 1500), y1 = Math.min(ya, yb) + 20, y2 = Math.max(ya, yb) - 20;
      const x1 = xa + 22 + (1500 - y1) * 0, x2 = xb - 22;
      const cen = M((x1 + x2) / 2, (y1 + y2) / 2);
      if (Math.hypot(cen[0], cen[1]) > R) continue;
      const apt = rnd() < 0.16, h = apt ? 48 + rnd() * 10 : 32 + rnd() * 10;
      const strips = apt ? [[y1 + 30, y2 - 30]] : [[y1, y1 + 38], [y2 - 38, y2]];
      for (const [sa, sb] of strips) {
        const nseg = apt ? 2 : Math.max(2, Math.round((x2 - x1) / 90));
        for (let s = 0; s < nseg; s++) {
          const xs = x1 + ((x2 - x1) / nseg) * s + (s ? 6 : 0), xe = x1 + ((x2 - x1) / nseg) * (s + 1);
          const poly = [M(xs, sa + ytilt(xs)), M(xe, sa + ytilt(xe)), M(xe, sb + ytilt(xe)), M(xs, sb + ytilt(xs))];
          bl.push({ poly, height: apt ? h : h + rnd() * 9, style: apt ? 'apartment' : 'rowhouse', seed: Math.floor(rnd() * 1000) });
        }
      }
    }
    // west of the park: the Sullivan / McKeever / Franklin wedge and parking lots from the photographs
    E.area(L([[880, 640], [1010, 660], [1000, 900], [880, 940]]), 'parking');
    E.area(L([[1010, 1090], [1130, 1080], [1170, 1200], [1030, 1210]]), 'parking');
    // blocks between McKeever and Franklin and south of Sullivan toward Empire Blvd
    const free = high0 ? [] : [
      [[880, 700], [1000, 700], [1010, 1000], [900, 1030], 62], [[1080, 1100], [1200, 1092], [1190, 1215], [1070, 1225], 44], [[1215, 1090], [1300, 1085], [1290, 1215], [1205, 1218], 38], [[1100, 560], [1290, 570], [1280, 640], [1090, 630], 72],
    ];
    for (const f of free) { const h = f[4]; bl.push({ poly: f.slice(0, 4).map(([x, y]) => M(x, y)), height: h, style: 'apartment' }); }
    // tall late 1950s-style apartment slab just north of the park block (stand-in for the 1950s apartments on Montgomery Street)
    E.buildings(bl);
    // 1957 fabric on the bare ground: south of Sullivan, the McKeever/Franklin wedge, north of Montgomery
    const keep = [[[880, 640], [1010, 660], [1000, 900], [880, 940]], [[1010, 1090], [1130, 1080], [1170, 1200], [1030, 1210]]].map(L);
    E.infill(L([[1215, 1100], [1300, 1095], [1295, 1225], [1210, 1228]]), { type: 'rowhouse', seed: 3, era: 1957, avoid: keep });
    E.infill(L([[890, 1075], [1000, 1090], [1010, 1230], [900, 1235]]), { type: 'rowhouse', seed: 5, era: 1957, avoid: keep });
    E.infill(L([[1100, 420], [1400, 440], [1390, 555], [1090, 535]]), { type: 'rowhouse', seed: 8, era: 1957, avoid: keep });
    if (high) E.treeRow(L([[1452, 600], [1384, 1000]]), 36, {});
}
