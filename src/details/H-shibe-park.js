// Detail module: Shibe Park / Connie Mack Stadium, Philadelphia (opened 1909, Athletics to 1954, Phillies 1938-1970). Units: feet.
// FINAL CONFIGURATION: 1970 (last year of use). Corner tower and facade as built 1909; steel light towers (1939), right-field
//  corrugated fence (1935), right-center scoreboard and clock (1956), CF fence moved in to 410 ft (1969-70).
// FROM THE WIDE SHEET (wide_survey.png, 0.5 px/ft, home plate placed so the foul lines run parallel to the street grid):
//  - The ballpark block: Lehigh Ave (south-east side), 21st St (south-west), Somerset St (north-west), 20th St (north-east).
//    The block corners (measured on the sheet) are A=(-9,160) at 21st/Lehigh, B=(364,-187), C=(11,-580), D=(-403,-253); the block is
//    ~515 ft along Lehigh and ~545 ft along 21st. The field axis (home to center) is the diagonal from A to C (compass ~50 deg).
//    Home plate is ~111 ft from Lehigh and ~117 ft from 21st; the corner tower stands ~131 ft behind the plate.
//  - Street grid of the neighbourhood (pitch ~280 ft), the diagonal rail corridor ~800 ft east, a long dark factory beside it
//    (x 657..824, z -393..0), and the park lawn south of Lehigh Ave.
// FROM PHOTOGRAPHS (refs/H-shibe-park): French-Renaissance facade (red brick with cream terra cotta, ground arches, a colonnade of
//  pilasters on the main story, cornice, green mansard with dormers), octagonal corner tower with a copper dome and lantern (photos 3, 4),
//  roof over the upper deck with steel columns through both tiers (photos 2, 8), two tiers, light tower rising behind the roof (photo 8),
//  rows of two- and three-storey brick houses with flat roofs across the streets (photos 1, 9).
// FROM TEXT (Wikipedia, andrewclem.com, history.json): LF 334, LCF 387, CF 410, RCF 390, RF 329; 34 ft corrugated metal fence in
//  right field (1935); scoreboard and clock in right-center rising ~75 ft above the fence (1956); double-deck bleachers in left field
//  from the pole to the CF corner (1925); two 147 ft freestanding light towers and six on the pavilion roofs (1939); rooftop viewing
//  stands on 20th Street houses; upper deck to both poles (partial octagon); capacity 33,608; backstop ~68 ft (after 1960).
// ESTIMATED: LF/CF wall height (12 ft), where the 34 ft fence begins (about 10 deg right of center), deck depths and rake, roof height
//  (74 ft), facade heights (mansard top 74 ft, tower 106 ft), bay rhythm, gate positions, pavilion roofs, light-tower positions,
//  scoreboard size and panels, all neighbouring buildings (generic row houses, factories), rail position, tree and lawn layout.
// LEVEL 6: round-headed windows, mullions and sills on the facade wings; light-tower lamp faces use the 'lamp' kind (glow at night);
//  steel/slate kits no longer double-tint (columns were black); row houses use the shared 'rowhouse' style (era 1970), the factory
//  uses 'warehouse'; light traffic on Lehigh Ave; street lamps and trees moved off the road; views: 'rooftops' (20th St stands) and
//  'street' (eye height on Lehigh) added, generic 'center' removed. STILL ESTIMATED: row-house heights and splits, lamp positions, traffic.
const D2R = Math.PI / 180;
const A0 = [-9, 160], E1 = [0.73, -0.684], E2 = [-0.684, -0.73];        // block corner A and unit vectors along Lehigh and along 21st
const P = (u, v) => [A0[0] + u * E1[0] + v * E2[0], A0[1] + u * E1[1] + v * E2[1]];
const BW = 515, BL = 545;                                                 // block size along Lehigh (u) and 21st (v)
const ang = (x, z) => Math.atan2(x, -z) / D2R;
const rad = (x, z) => Math.hypot(x, z);
const zip = (a) => a.map((v, i) => [i / (a.length - 1), v]);
// depth of the back of the upper deck from the seat front, by t along the bowl (0 = RF pole, .5 = behind home, 1 = LF pole)
const DEND = [[0, 98], [0.1, 92], [0.2, 84], [0.28, 76], [0.38, 72], [0.44, 64], [0.5, 56], [0.56, 64], [0.62, 72], [0.72, 76], [0.8, 84], [0.9, 92], [1, 98]];
const tab = (T, t) => { for (let k = 1; k < T.length; k++) if (t <= T[k][0]) { const [ta, a] = T[k - 1], [tb, b] = T[k]; return a + (b - a) * (t - ta) / (tb - ta); } return T[T.length - 1][1]; };

export default {
  config() {
    const cor = (x, z, h) => ({ deg: ang(x, z), r: rad(x, z), h });
    const w = [{ deg: -45, r: 334, h: 12 }, cor(-37, -385, 12), { deg: 0, r: 410, h: 12 }, { deg: 10, r: 400, h: 12 },
      { deg: 10.05, r: 400, h: 34 }, cor(146, -362, 34), { deg: 45, r: 329, h: 34 }];
    const dl = DEND.map(([t, v]) => [t, v * 0.62]), d0 = DEND.map(([t, v]) => v * 0.42);
    return {
      wall: w, foulScale: 0.5, backstop: 68,
      lower: { depth: dl, slope: 0.42, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: dl.map(([t, v], i) => [t, v - d0[i]]), rise: 14, depth: DEND.map(([t, v], i) => [t, v - d0[i]]), slope: 0.6, extent: [0.02, 0.98] },
      outfield: { depth: 70, slope: 0.55, spans: [[-45, -4, 80, 0.55], [12, 45, 34, 0.4]], eye: null, eyeHeight: 30, eyeDepth: 20 },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#4a5b4a', facade: '#8a4f3c', wall: '#34503c', cream: '#d9cdb0' },
    };
  },

  build(ctx) {
    const { THREE, G, parts, views, tools, dims, paths } = ctx;
    const E = tools.env, { sweepSolid, clamp } = tools;
    const low = ctx.lod === 'low';
    ctx.remove(parts.lights); ctx.remove(parts.scoreboard); ctx.remove(parts.batterEye);
    const mat = ctx.mat;
    G.children.filter((c) => c.geometry && c.geometry.type === 'CircleGeometry' && c.geometry.parameters.radius < 2000).forEach((c) => ctx.remove(c));   // generic apron under the streets
    const CEN = P(BW / 2, BL / 2);
    const BRICK = '#8c4f3d', CREAM = '#d8ccae', SLATE = '#56705f';
    const mBrick = mat('brick', BRICK), mCream = mat('precast', CREAM), mSlate = mat('metalRoof', SLATE, { scale: 1.2 });
    const mSteelP = ctx.lam('#3c4742'), mDark = new THREE.MeshBasicMaterial({ color: '#1f2624', side: THREE.DoubleSide });
    const mLamp = mat('lamp', '#ffffff');
    const tmp = new THREE.Object3D();
    const mat4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const beam = (a, b, th) => {
      const Av = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), dir = Bv.clone().sub(Av), len = dir.length();
      tmp.position.copy(Av).add(Bv).multiplyScalar(0.5); tmp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      tmp.scale.set(th, len, th); tmp.updateMatrix(); const m = tmp.matrix.clone(); tmp.quaternion.identity(); return m;
    };
    // instanced box kits (one draw call per kit, per-instance colours)
    const unit = new THREE.BoxGeometry(1, 1, 1);
    const kits = [];
    const kit = (m, geo) => { const k = { m, geo, list: [], col: [] }; kits.push(k); return { add: (mx, c) => { k.list.push(mx); k.col.push(new THREE.Color(c)); } }; };
    const kSteel = kit(ctx.lam('#ffffff')), kCream = kit(mat('precast', '#ffffff')), kDark = kit(mDark), kSlate = kit(mat('metalRoof', '#ffffff', { scale: 1.2 })), kBrick = kit(mat('brick', '#ffffff'));
    const cyl = new THREE.CylinderGeometry(1, 1, 1, 14); cyl.rotateX(Math.PI / 2);
    const kArch = kit(mDark, cyl), kLamp = kit(mLamp);
    // extruded prisms along a segment, merged per material
    const buckets = new Map();
    const frame = (a, b) => {
      let dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), nx = dz / L, nz = -dx / L;
      if (nx * (a[0] + b[0] - 2 * CEN[0]) + nz * (a[1] + b[1] - 2 * CEN[1]) < 0) { [a, b] = [b, a]; dx = -dx; dz = -dz; nx = -nx; nz = -nz; }
      return { a, b, L, dx: dx / L, dz: dz / L, nx, nz, ry: Math.atan2(-dz, dx) };
    };
    const at = (f, s, o) => [f.a[0] + f.dx * s + f.nx * o, f.a[1] + f.dz * s + f.nz * o];
    const prism = (a, b, prof, key, m, s0 = 0, s1 = null) => {
      const f = frame(a, b), L1 = (s1 == null ? f.L : s1) - s0;
      let g = new THREE.ExtrudeGeometry(new THREE.Shape(prof.map(([o, h]) => new THREE.Vector2(o, h))), { depth: L1, bevelEnabled: false });
      if (g.index) g = g.toNonIndexed();
      const mx = new THREE.Matrix4().makeBasis(new THREE.Vector3(f.nx, 0, f.nz), new THREE.Vector3(0, 1, 0), new THREE.Vector3(f.dx, 0, f.dz));
      const q = at(f, s0, 0); mx.setPosition(q[0], 0, q[1]); g.applyMatrix4(mx);
      if (!buckets.has(key)) buckets.set(key, { m, pos: [] });
      buckets.get(key).pos.push(...g.attributes.position.array); g.dispose();
      return f;
    };
    const rect = (o0, o1, y0, y1) => [[o0, y0], [o1, y0], [o1, y1], [o0, y1]];
    const box = (k, f, s, o, y, w, h, d, c) => { const p = at(f, s, o); k.add(mat4(p[0], y, p[1], w, h, d, f.ry), c); };

    // ---------------- ROOF over the upper deck with steel columns (photos 2, 8)
    const N1 = dims.N1, bp = paths.bPts, bn = paths.bN, DA = dims.deckAt;
    const i0 = Math.round(0.03 * N1), i1 = Math.round(0.97 * N1), ROOF_Y = 74;
    {
      const pts = bp.slice(i0, i1 + 1), nr = bn.slice(i0, i1 + 1);
      const poly = (i) => { const g = i + i0, df = DA.d0(g) + 6, db = DA.dEnd(g) + 5; return [[df, ROOF_Y - 4], [db, ROOF_Y], [db, ROOF_Y - 3], [df, ROOF_Y - 7]]; };
      const geo = sweepSolid(pts, nr, poly, [0, 0, 0, 0], 0);
      ctx.add(geo, mat('metalRoof', '#6a7a6c', { scale: 1.5 }));
      // columns through the upper deck and through the lower deck, rafters
      const step = low ? 8 : 4;
      for (let g = i0; g <= i1; g += step) {
        const p = bp[g], n = bn[g], d0 = DA.d0(g), h0 = DA.h0(g), de = DA.dEnd(g);
        const c = (d, y0, y1, th) => kSteel.add(beam([p[0] + n[0] * d, y0, p[1] + n[1] * d], [p[0] + n[0] * d, y1, p[1] + n[1] * d], th), '#3c4742');
        c(d0 + 8, h0 + 4, ROOF_Y - 5, 1.3); c(de - 2, DA.hTop(g) - 2, ROOF_Y - 1, 1.3);
        c(DA.dL(g) - 3, DA.lowTop(g) - 6, h0 - 2, 1.3);
        if (!low) kSteel.add(beam([p[0] + n[0] * (d0 + 8), ROOF_Y - 6, p[1] + n[1] * (d0 + 8)], [p[0] + n[0] * (de + 4), ROOF_Y - 1, p[1] + n[1] * (de + 4)], 1.0), '#3c4742');
      }
    }

    // ---------------- FACADE (photos 3-6): grand wings on Lehigh Ave and 21st St, plain pavilion/bleacher walls elsewhere
    const brickKey = 'b', creamKey = 'c', slateKey = 's';
    const grand = (a, b, gates) => {
      const f = prism(a, b, rect(-4, 0, 0, 60), brickKey, mBrick);
      prism(a, b, rect(-1, 1.8, 17, 19.6), creamKey, mCream);                         // string course over the ground arches
      prism(a, b, [[-4, 52], [3.2, 52], [3.2, 54.5], [2.2, 54.5], [2.2, 58], [-4, 58]], creamKey, mCream);   // cornice
      prism(a, b, [[0.4, 58], [-10, 74], [-14, 74], [-14, 58]], slateKey, mSlate);   // green mansard
      prism(a, b, rect(-0.2, 2.4, 0, 3), creamKey, mCream);                           // base course
      const nb = Math.floor(f.L / 16), st = f.L / nb;
      for (let k = 0; k <= nb; k++) {
        const s = k * st; if (gates.some((g) => Math.abs(s - g) < 18)) continue;
        if (k > 0 && k < nb) box(kCream, f, s, 1.2, 33.6, 2.4, 28.5, 2.6, CREAM);   // pilaster on the main story
      }
      for (let k = 0; k < nb; k++) {
        const s = (k + 0.5) * st; if (gates.some((g) => Math.abs(s - g) < 24)) continue;
        box(kDark, f, s, 0.25, 7.5, 8.5, 12.5, 0.4, '#1f2624');                       // ground arch openings
        box(kDark, f, s, 0.25, 34, 7.2, 15, 0.4, '#232b28');                          // main-story windows
        { const p = at(f, s, 0.25); kArch.add(mat4(p[0], 13.75, p[1], 4.25, 4.25, 0.46, f.ry), '#1f2624'); kArch.add(mat4(p[0], 41.5, p[1], 3.6, 3.6, 0.46, f.ry), '#232b28'); }   // round heads
        box(kCream, f, s, 0.5, 34, 0.6, 18, 0.7, CREAM); box(kCream, f, s, 0.5, 36, 7.4, 0.6, 0.7, CREAM);   // mullion and transom
        box(kCream, f, s, 1, 26.2, 9, 0.9, 1.4, CREAM);                                // sill
        if (!low && k % 2 === 0) box(kSlate, f, s, -4, 66, 5.5, 8, 5, '#56705f');     // dormers
      }
      gates.forEach((s) => {                                                         // entrance pavilions
        box(kCream, f, s, 2, 36, 34, 72, 4.5, CREAM);
        box(kCream, f, s, 4.6, 74.5, 38, 4, 5, CREAM);
        box(kDark, f, s, 4.5, 14, 14, 26, 0.5, '#1c2220');
        box(kDark, f, s, 4.5, 50, 14, 14, 0.5, '#232b28');
        box(kCream, f, s, 5, 28.5, 18, 3, 1.5, CREAM);
      });
      return f;
    };
    const plain = (a, b, h, bays = true) => {
      const f = prism(a, b, rect(-3, 0, 0, h), brickKey, mBrick);
      prism(a, b, rect(-3, 1.6, h - 3, h + 1.5), creamKey, mCream);
      if (bays && !low) { const n = Math.floor(f.L / 22); for (let k = 0; k < n; k++) box(kDark, f, (k + 0.5) * (f.L / n), 0.2, h * 0.5, 7, Math.min(14, h * 0.5), 0.4, '#232b28'); }
      return f;
    };
    const IN = 3;
    grand(P(40, IN), P(300, IN), [110, 205]);                                           // Lehigh Ave wing
    plain(P(300, IN), P(BW - IN, IN), 34);
    grand(P(IN, 40), P(IN, 300), [120]);                                                // 21st St wing
    plain(P(IN, 300), P(IN, BL - IN), 38);
    plain(P(IN, BL - IN), P(BW - IN, BL - IN), 46, false);                              // Somerset St: back of the left-field double-deck bleachers
    plain(P(BW - IN, BL - IN), P(BW - IN, IN), 28);                                     // 20th St: back of the right-field pavilion
    {
      const f = prism(P(40, IN), P(IN, 40), rect(-4, 0, 0, 60), brickKey, mBrick);      // chamfered corner
      prism(P(40, IN), P(IN, 40), [[-4, 52], [3.2, 52], [3.2, 58], [-4, 58]], creamKey, mCream);
      prism(P(40, IN), P(IN, 40), [[0.4, 58], [-10, 74], [-14, 74], [-14, 58]], slateKey, mSlate);
    }
    // ---------------- CORNER TOWER at 21st and Lehigh (photos 3, 4): octagon, cream bands, copper dome, lantern, finial
    {
      const [tx, tz] = P(22, 22), r = 15;
      const oct = (rr, y0, y1, m, rot = Math.PI / 8) => { const g = new THREE.CylinderGeometry(rr, rr, y1 - y0, 8, 1); g.rotateY(rot); g.translate(tx, (y0 + y1) / 2, tz); ctx.add(g, m); };
      oct(r, -3, 64, mBrick); oct(r + 1.5, 28, 31, mCream); oct(r + 2.4, 64, 70, mCream); oct(r - 3, 70, 84, mCream); oct(r - 2, 84, 86, mCream);
      for (let k = 0; k < 8; k++) {                                                   // dark windows on the eight faces
        const a = k * Math.PI / 4, c = r * Math.cos(Math.PI / 8) + 0.3;
        for (const y of low ? [44] : [14, 44]) kDark.add(mat4(tx + Math.sin(a) * c, y, tz + Math.cos(a) * c, 5.5, y > 20 ? 14 : 11, 0.5, a), '#1f2624');
        if (!low) kCream.add(mat4(tx + Math.sin(a + Math.PI / 8) * (r + 0.8), 36, tz + Math.cos(a + Math.PI / 8) * (r + 0.8), 2, 56, 2, a + Math.PI / 8), CREAM);
      }
      const dome = new THREE.SphereGeometry(13, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2); dome.scale(1, 1.15, 1); dome.translate(tx, 86, tz);
      ctx.add(dome, mat('metalRoof', '#6f9a86', { scale: 1.2 }));
      const lan = new THREE.CylinderGeometry(2.6, 2.6, 10, 8); lan.translate(tx, 105, tz); ctx.add(lan, mCream);
      const cap = new THREE.ConeGeometry(3.4, 6, 8); cap.translate(tx, 113, tz); ctx.add(cap, mat('metalRoof', '#6f9a86'));
      const fin = new THREE.CylinderGeometry(0.3, 0.3, 8, 4); fin.translate(tx, 120, tz); ctx.add(fin, mSteelP);
    }
    // plain ballpark name on the Lehigh wing (real facade had the name)
    {
      const tex = tools.textTexture((g, w, h) => { g.fillStyle = '#d8ccae'; g.fillRect(0, 0, w, h); g.fillStyle = '#3b2c22'; g.font = 'bold 54px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SHIBE PARK', w / 2, h / 2 + 2); }, 512, 96);
      const f = frame(P(40, IN), P(300, IN)), p = at(f, 158, 5.2);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(34, 6.4), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
      m.position.set(p[0], 62.5, p[1]); m.rotation.y = Math.atan2(f.nx, f.nz); G.add(m);
    }

    // ---------------- RIGHT-FIELD CORRUGATED FENCE (1935), 34 ft, struts behind (text)
    const W = ctx.paths.wallPts;
    {
      const mCor = mat('metalRoof', '#77806f', { scale: 0.5 });
      const fence = [[69, -394], [146, -362], [233, -233]];
      for (let k = 0; k < fence.length - 1; k++) {
        const f = prism(fence[k], fence[k + 1], rect(-1.0, 1.0, 0, 34.6), 'cor', mCor);
        const n = Math.floor(f.L / 24);
        for (let j = 1; j < n; j++) { const s = j * f.L / n, p = at(f, s, 1), q = at(f, s, 12); kSteel.add(beam([p[0], 33, p[1]], [q[0], 6, q[1]], 1.1), '#3c4742'); }
      }
    }
    // ---------------- SCOREBOARD and clock in right-center (1956), blank faces
    {
      const cx = 168, cz = -372, ry = Math.atan2(-cx, -cz), grp = new THREE.Group();
      grp.position.set(cx, 0, cz); grp.rotation.y = ry; G.add(grp);
      const add = (g, m, x, y, z) => { const me = new THREE.Mesh(g, m); me.position.set(x, y, z); grp.add(me); return me; };
      add(new THREE.BoxGeometry(84, 32, 5), ctx.lam('#3f4a42'), 0, 52, -6);               // main board face (blank)
      add(new THREE.BoxGeometry(80, 12, 5.4), mCream, 0, 74, -6);                          // blank advertising band
      add(new THREE.BoxGeometry(24, 28, 5), ctx.lam('#3f4a42'), 0, 94, -6);                // clock tower
      add(new THREE.CylinderGeometry(8, 8, 1, 20), new THREE.MeshBasicMaterial({ color: '#e4dcc4' }), 0, 96, -3.4).rotation.x = Math.PI / 2;
      add(new THREE.BoxGeometry(28, 3, 6), mCream, 0, 109.5, -6);
      for (const sx of [-38, 38, -16, 16]) add(new THREE.BoxGeometry(2, 90, 2), mSteelP, sx, 42, -9);
      for (const y of [12, 36, 60]) add(new THREE.BoxGeometry(80, 1.2, 14), mSteelP, 0, y, -12);
      for (const sx of [-38, 38]) { const g = new THREE.BoxGeometry(2, 2, 24); add(g, mSteelP, sx, 8, -22); }
    }
    // ---------------- LIGHT TOWERS (1939): two 147 ft freestanding, six on the pavilion roofs
    {
      const tower = (x, z, h, w) => {
        const hw = w / 2, top = w * 0.28;
        const L = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        L.forEach(([sx, sz]) => kSteel.add(beam([x + sx * hw, 0, z + sz * hw], [x + sx * top / 2, h, z + sz * top / 2], 1.6), '#4b5650'));
        const lv = low ? 3 : 6;
        for (let k = 1; k <= lv; k++) {
          const t = k / lv, w2 = (hw + (top / 2 - hw) * t), y = h * t;
          for (let q = 0; q < 4; q++) { const a = L[q], b = L[(q + 1) % 4]; kSteel.add(beam([x + a[0] * w2, y, z + a[1] * w2], [x + b[0] * w2, y, z + b[1] * w2], 0.9), '#4b5650'); }
          if (!low && k < lv) { const w1 = (hw + (top / 2 - hw) * (k - 1) / lv); kSteel.add(beam([x + w1, h * (k - 1) / lv, z + w1], [x - w2, y, z + w2], 0.7), '#4b5650'); }
        }
        const ry = Math.atan2(-x, -z);
        kSteel.add(mat4(x, h + 7, z, 34, 15, 3, ry + Math.PI), '#4b5650');
        const bx = x + Math.sin(ry) * 2.2, bz = z + Math.cos(ry) * 2.2;
        kLamp.add(mat4(bx, h + 7, bz, 31, 12, 0.6, ry), '#f0e8c0');
      };
      const tp = (t, d) => { const g = Math.round(t * N1); return [bp[g][0] + bn[g][0] * d, bp[g][1] + bn[g][1] * d]; };
      for (const t of [0.2, 0.8]) { const p = tp(t, DA.dEnd(Math.round(t * N1)) - 6); tower(p[0], p[1], 147, 22); }
      const pav = [P(120, BL - 20), P(260, BL - 20), P(400, BL - 20), P(BW - 20, 120), P(BW - 20, 240), P(BW - 20, 360)];
      pav.forEach((p, i) => tower(p[0], p[1], i < 3 ? 100 : 96, 15));
    }
    // ---------------- rooftop viewing stands on the 20th St houses (text): tiered boxes on the roofs facing the right-field fence
    {
      const f = frame(P(563, 120), P(563, 340));
      for (let k = 0; k < 5; k++) { const s = 20 + k * 40; for (let r = 0; r < 3; r++) { box(kBrick, f, s, 5 + r * 4.5, 34.5 + r * 2.6, 26, 1.4, 4.6, '#8a7a5a'); box(kSteel, f, s + 10, 5 + r * 4.5, 33.8 + r * 1.3, 0.8, 2.6 + r * 2.6, 0.8, '#3c4742'); } }
    }

    // ---------------- finish kits and merged prisms
    kits.forEach((k) => {
      if (!k.list.length) return;
      const im = new THREE.InstancedMesh(k.geo || unit, k.m, k.list.length);
      k.list.forEach((mx, i) => { im.setMatrixAt(i, mx); im.setColorAt(i, k.col[i]); });
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; G.add(im);
    });
    buckets.forEach((b) => {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3)); g.computeVertexNormals(); ctx.add(g, b.m);
    });

    // ---------------- SURROUNDINGS of 1970 (wide sheet): row houses, streets, rail, factory, lawn
    {
      const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
      E.ground(2500, { color: '#6d6b66' });
      E.config({ era: 1970, cars: 0.3 });
      const long = 3200;
      const uC = [-22 - 280 * 5, -22 - 280 * 4, -22 - 280 * 3, -22 - 280 * 2, -22 - 280, -22, 537, 817, 1097, 1377, 1657];
      const vSorted = [-30 - 280 * 5, -30 - 280 * 4, -30 - 280 * 3, -30 - 280 * 2, -30 - 280, -30, 570, 850, 1130, 1410, 1690];
      uC.forEach((u) => E.road([P(u, -long), P(u, long)], u === -22 || u === 537 ? 44 : 36, { sidewalk: 9 }));
      vSorted.forEach((v) => E.road([P(-long, v), P(long, v)], v === -30 ? 60 : 38, { sidewalk: 9, lanes: v === -30 ? 4 : 2, traffic: v === -30 ? 0.12 : 0.04 }));
      // rail corridor (two tracks), diagonal to the grid, ~800 ft east of home plate
      const rail = [[930, -1500], [877, -640], [820, -250], [777, 93], [744, 640], [700, 1400]];
      E.rail(rail, { tracks: 2 });
      E.rail(rail.map(([x, z]) => [x + 48, z + 2]), { tracks: 1 });
      E.area([[657, -393], [824, -393], [811, 0], [657, -6]].map(([x, z]) => [x, z]), 'gravel');
      E.building([[664, -388], [820, -388], [806, -8], [664, -12]], 62, { style: 'warehouse', color: '#6e4a3c', roof: 'flat', seed: 3 });
      // lawn and trees south-east of Lehigh Ave
      E.area([P(60, -72), P(BW, -72), P(BW, -430), P(60, -430)], 'lawn');
      if (!low) { E.trees([P(90, -90), P(180, -150), P(260, -110), P(330, -200), P(420, -140), P(150, -260), P(300, -300), P(440, -330), P(220, -380)], { kind: 'deciduous', size: 1.2, seed: 4 }); }
      // street trees and lamps along Lehigh
      if (!low) E.treeRow([P(20, -76), P(500, -76)], 40, { size: 0.8 });
      E.lamps([0, 80, 160, 240, 320, 400, 480].map((u) => P(u, -68)), { height: 26 });
      // row houses: two long rows per block cell
      const cells = [];
      for (let i = 0; i < uC.length - 1; i++) for (let j = 0; j < vSorted.length - 1; j++) {
        const u0 = uC[i] + 24, u1 = uC[i + 1] - 24, v0 = vSorted[j] + 24, v1 = vSorted[j + 1] - 24;
        if (u0 >= 0 - 30 && u1 <= BW + 60 && v0 > -60 && v1 < BL + 60 && u0 < BW && u1 > 0 && v1 > 0 && v0 < BL) continue;       // the ballpark block
        if (u0 >= 0 && u1 <= 560 && v1 < -40) continue;                                                                        // lawn south of Lehigh
        const c = P((u0 + u1) / 2, (v0 + v1) / 2);
        if (Math.hypot(c[0], c[1]) > (low ? 1250 : 1750)) continue;
        // keep clear of the rail corridor and the factory
        const dr = Math.min(...rail.map(([x, z]) => Math.hypot(x - c[0], z - c[1])));
        if (dr < 260 || (c[0] > 640 && c[0] < 900 && Math.abs(c[1] + 190) < 380)) continue;
        cells.push([u0, u1, v0, v1, c]);
      }
      const palette = ['#8a5a45', '#7e4d3b', '#946651', '#6f4a3d', '#9a7058', '#7a5445'];
      const list = [];
      cells.forEach(([u0, u1, v0, v1, c], ci) => {
        const big = hash(c[0], c[1]) > 0.93;
        const near = Math.hypot(c[0], c[1]) < (low ? 700 : 1100), w = (u1 - u0 - 3 * 5) / 4;
        const rows = big ? [[u0, u1]] : near ? [0, 1, 2, 3].map((k) => [u0 + k * (w + 5), u0 + k * (w + 5) + w]) : [[u0, (u0 + u1) / 2 - 4], [(u0 + u1) / 2 + 4, u1]];
        rows.forEach(([a, b], ri) => {
          const h = big ? 52 : (uC[0] !== undefined && u0 === 561 && v0 === -6 && ri === 0) ? 33 : 29 + Math.floor(hash(ci, ri) * 2) * 4;
          list.push({ poly: [P(a, v0), P(b, v0), P(b, v1), P(a, v1)], height: h, style: big ? 'warehouse' : 'rowhouse', seed: ci * 5 + ri, roof: 'flat' });
        });
      });
      E.area([P(0, 0), P(BW, 0), P(BW, BL), P(0, BL)], 'sidewalk');
      E.buildings(list);
    }

    // ---------------- VIEWS
    const gp = P(215, -150), gl = P(95, 3);
    views.gate = { pos: [gp[0], 22, gp[1]], look: [gl[0], 34, gl[1]], label: 'Lehigh Gate' };
    views.district = { pos: [-900, 800, 1100], look: [40, 20, -160], label: 'Neighborhood', orbit: true };
    const tp2 = P(-90, -100), tl = P(22, 22);
    views.tower = { pos: [tp2[0], 55, tp2[1]], look: [tl[0], 62, tl[1]], label: 'Corner Tower' };
    const rp = P(330, 330), rl = P(568, 230);
    views.grandstand = { pos: [rp[0], 46, rp[1]], look: [0, 30, 60], label: 'Grandstand', orbit: true };
    const sp = P(660, 10), sl = P(572, 230);
    views.rooftops = { pos: [sp[0], 72, sp[1]], look: [sl[0], 36, sl[1]], label: 'Rooftop Stands', orbit: true };
    const stp = P(520, -38), stl = P(-20, 10);
    views.street = { pos: [stp[0], 6, stp[1]], look: [stl[0], 38, stl[1]], label: 'Lehigh Street' };
    delete views.center;
  },
};
