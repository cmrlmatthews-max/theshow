// Detail module: Polo Grounds (IV), New York. FINAL CONFIGURATION 1963 (Mets' last season; Giants 1911-57 used the same shell). Units: feet.
// FROM TEXT (Clem's Baseball, Wikipedia/SABR, Ballparks of Baseball): LF line 279, LCF 447, CF 483 (marker changed to 475 in 1962),
//  RCF 440, RF line 258; wall ~17 ft in left, ~11 ft in right; double-deck horseshoe grandstand (1923) with the upper deck reaching almost
//  to center field and hanging ~15 ft over the left-field wall; low bleachers (benches) behind the slanted back wall; 60-ft-wide notch
//  in center field holding the clubhouse (hung ~10 ft over the wall) with the scoreboard and the clock on top; lattice light towers
//  (1940); blank outfield-ad panels (1962-63 powder blue). Home plate to the grandstand behind it: 74 ft.
// FROM THE 1951 DIAGRAM (photo 10): wall heights 17 / 18 at the left corner, 12, 9, 17 flanking the notch; 11 in right; the straight
//  wall runs parallel to the field axis from the poles (lateral 197 ft left, 182 ft right), the back wall bows from ~447 ft at the corners
//  to ~425 ft beside the notch.
// FROM THE PLAN (photo 11): grandstand = semicircle behind home plus two straight arms parallel to the axis ending near the corners.
// FROM THE PHOTOGRAPHS: photo 1 (1921 aerial): arms, curved roof as a broad plain deck, bluff behind home/third base, rail yard beyond the
//  river, ornate corner pavilion at the first-base end of the curve; photo 4 (1962): lattice tower at the end of the left arm, roof band,
//  steel columns under the upper deck, bleachers and clubhouse/scoreboard stack; photo 9: tall left wall, overhanging upper deck.
// FROM THE WIDE SHEET (wide_survey.png, bearing home plate -> center field 110 deg, ESE per Clem): 155th Street viaduct runs along x ~ +460
//  parallel to the axis up to the Macombs Dam Bridge; Harlem River Drive along the west bank; river; Edgecombe/bluff toe behind home.
//  Sheet pixel -> model: x = (px-966.5)/0.483, z = py/0.483-2200 (px,py as read from the 1932 px display of the sheet).
// ESTIMATED: deck heights and depths (lower 4..~25 ft, upper floor 43, roof 64-92), seat slopes, column spacing, facade ornament, tower
//  geometry, gate pavilion, bluff profile (80 ft), building footprints/heights (generic Harlem/Washington Heights blocks), viaduct height,
//  dugouts. Yankee Stadium (about 3,100 ft east across the river) is beyond the 2,500-ft limit and is not built.
// LEVEL 6: field texture recoloured (the tan concrete of the generic field plane outside the field outline is now ground colour); lamp
//  banks use the 'lamp' kind; arcade got pilasters, lintels and a cornice, gate got an arch; Coogan's Bluff stairs added (estimated
//  position and width); Yankee Stadium (1923 form, no lights-era additions) added as a far landmark 2,150 ft away at compass ~96 deg (real
//  distance about 3,250 ft, pulled in, scaled 0.65; size and look estimated); neighbourhood uses styles for 1963 (apartment, rowhouse),
//  cars in the lot and light traffic on the Drive. Still estimated: all building footprints/heights, stair route, stadium details.
const D2R = Math.PI / 180;

// ---- field geometry in (x, d) with d = distance downfield (z = -d). [x, d, wall height]
const WALL = [
  [-197.3, 197.3, 17], [-197, 300, 17], [-196, 405, 18], [-150, 415, 12], [-90, 420, 9], [-60, 423, 17], [-30, 424, 17],
  [-30, 475, 10], [30, 475, 10], [30, 424, 17], [60, 423, 17], [90, 420, 9], [150, 412, 12], [184, 398, 12],
  [182.8, 300, 11], [182.4, 182.4, 11],
];
const CX = -7.5, CD = 115.5, R = 189.5;          // horseshoe centre (x, d) and radius; arms at x = -197 and +182

// pixel (as read on the 1932 px display of wide_survey.png) -> model [x, z]
const Q = (px, py) => [(px - 966.5) / 0.483, py / 0.483 - 2200];
const rotUV = (u, v, th) => [u * Math.cos(th) - v * Math.sin(th), u * Math.sin(th) + v * Math.cos(th)];

export default {
  config() {
    return {
      wall: WALL.slice().sort((a, b) => Math.atan2(a[0], a[1]) - Math.atan2(b[0], b[1]))
        .map(([x, d, h], i) => ({ deg: Math.atan2(x, d) / D2R, r: Math.hypot(x, d), h })).filter((w, i, a) => !i || w.deg > a[i - 1].deg + 0.001),
      foulScale: 0.05, backstop: 74,
      lower: { depth: 60, slope: 0.3, extent: [0, 1] }, hasUpper: true,
      upper: { overhang: 20, rise: 28, depth: 60, slope: 0.6, extent: [0.1, 0.9] },
      outfield: { depth: 40, slope: 0.4, spans: [], eye: null },
      skip: { upperDeck: true, canopy: true, scoreboard: true, lights: true, dugouts: true, tarp: true },
      colors: { seat: '#6f8262', facade: '#b9ad8e', wall: '#3f5a45', cream: '#d5caa9' },
    };
  },

  build(ctx) {
    const { THREE, G, M, MAT, parts, tools, views } = ctx;
    const { sweepSolid, textTexture } = tools;
    const E = tools.env;
    const low = ctx.lod === 'low';
    const mat = ctx.mat, lam = ctx.lam;
    const sm = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };

    // ---- remove the generic bowl, wall and apron (replaced below)
    for (const k of ['lowerDeck', 'upperDeck', 'canopy', 'wall', 'batterEye', 'scoreboard']) if (parts[k]) ctx.remove(parts[k]);
    ctx.remove(parts.outfieldSeats); ctx.remove(parts.signs);
    for (const o of [...G.children]) if (o.geometry && o.geometry.type === 'CircleGeometry' && o.position.y === -1.5) o.visible = false;

    // ---- field plane: the generic texture is tan concrete outside the field outline; paint it ground colour
    {
      const im = parts.field && parts.field.material.map && parts.field.material.map.image;
      if (im && im.getContext) {
        const g = im.getContext('2d'), dd = g.getImageData(0, 0, im.width, im.height), a = dd.data;
        for (let k = 0; k < a.length; k += 4) if (Math.abs(a[k] - 185) + Math.abs(a[k + 1] - 171) + Math.abs(a[k + 2] - 144) < 30) { a[k] = 140; a[k + 1] = 141; a[k + 2] = 120; }
        g.putImageData(dd, 0, 0); parts.field.material.map.needsUpdate = true;
      }
    }

    // ---- materials
    const cream = mat('precast', '#cfc3a2'), concrete = mat('concrete', '#c9c0a4'), shade = mat('concrete', '#8d8671');
    const green = lam('#3f5a45'), steel = mat('steel', '#56635a'), roofM = mat('concrete', '#aaa493');
    const seat = M[MAT.SEAT];
    const darkW = lam('#262b28');

    // ---- instanced boxes helper (one draw call each)
    const tmp = new THREE.Object3D(), col = new THREE.Color();
    const inst = (items, material) => {
      if (!items.length) return null;
      const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, items.length);
      items.forEach((it, i) => { tmp.position.set(it.x, it.y, it.z); tmp.rotation.set(0, it.ry || 0, 0); tmp.scale.set(it.sx, it.sy, it.sz); tmp.updateMatrix(); im.setMatrixAt(i, tmp.matrix); if (it.c) { col.set(it.c); im.setColorAt(i, col); } });
      im.instanceMatrix.needsUpdate = true; G.add(im); return im;
    };

    // ---- the horseshoe path: right arm end -> behind home -> left arm end; outward normals
    const pts = [], nrm = [], tag = [];   // tag: 0 arm, else arc fraction
    for (let d = 405; d > CD; d -= 29) { pts.push([182, -d]); nrm.push([1, 0]); tag.push(-1); }
    const NA = low ? 24 : 40;
    for (let i = 0; i <= NA; i++) { const f = (i / NA) * Math.PI; pts.push([CX + R * Math.cos(f), -CD + R * Math.sin(f)]); nrm.push([Math.cos(f), Math.sin(f)]); tag.push(f); }
    for (let d = CD + 29; d <= 405.1; d += 29) { pts.push([-197, -d]); nrm.push([-1, 0]); tag.push(-2); }
    // depth profile per vertex: lower-deck depth, upper-deck overhang position, upper depth
    const prof = pts.map((p, i) => {
      const t = tag[i];
      const apex = t >= 0 ? Math.sin(t) : 0;                  // 1 at home plate
      const Dl = (t === -2 ? 48 : t === -1 ? 60 : 60 - 12 * sm(0.5, 3.1, t)) + 26 * apex;
      return { Dl, du: Dl * 0.55, Du: 62 + 10 * apex };
    });
    const HF = 4, SL = 0.3, HU0 = 36, SU = 0.62;
    const cl = (v) => v;
    const polyOf = (i) => {
      const { Dl, du, Du } = prof[i], hl = HF + SL * Dl, hf = HU0 + 7, top = hf + SU * Du, dt = du + Du, hr = Math.min(94, top + 14);
      return [[0, 0], [0, HF], [Dl, hl], [Dl, HU0], [du, HU0], [du, hf], [dt, top], [dt, hr], [dt, 0]];
    };
    ctx.add(sweepSolid(pts, nrm, polyOf, [0, 1, 4, 4, 2, 1, 3, 3, -1], 2), M);
    // roof slab over the upper deck (a broad plain deck) and its edge band
    ctx.add(sweepSolid(pts, nrm, (i) => { const { du, Du } = prof[i], dt = du + Du, top = HU0 + 7 + SU * Du, hr = Math.min(94, top + 14), h0 = 64;
      return [[du - 7, h0], [dt + 1.5, hr], [dt + 1.5, hr + 3], [du - 7, h0 + 3.5]]; }, [1, 1, 0, 1], 1), [roofM, cream]);

    // columns under the upper deck front and roof posts
    {
      const cols = [], posts = [];
      for (let i = 0; i < pts.length; i++) {
        const { Dl, du, Du } = prof[i], n = nrm[i], p = pts[i];
        const x = p[0] + n[0] * (du - 1.5), z = p[1] + n[1] * (du - 1.5);
        const y0 = HF + SL * (du - 1.5);
        cols.push({ x, y: (y0 + HU0) / 2, z, sx: 1.3, sy: HU0 - y0, sz: 1.3, c: '#5a665c' });
        if (i % 2 === 0 && Du > 0) { const dd = du + Du * 0.55, yy = HU0 + 7 + SU * Du * 0.55; posts.push({ x: p[0] + n[0] * dd, y: (yy + 70) / 2, z: p[1] + n[1] * dd, sx: 1.1, sy: 70 - yy, sz: 1.1, c: '#6a7268' }); }
      }
      inst(cols, steel); if (!low) inst(posts, steel);
      // blind arcade of dark window openings and ribs on the outer facade
      const win = [], trim = [];
      const step = low ? 4 : 2;
      for (let i = 0; i < pts.length; i += step) {
        const { du, Du } = prof[i], dt = du + Du, n = nrm[i], p = pts[i], ry = Math.atan2(n[0], n[1]);
        for (const [hy, hh] of [[16, 11], [58, 9]]) win.push({ x: p[0] + n[0] * (dt + 0.3), y: hy, z: p[1] + n[1] * (dt + 0.3), ry, sx: 5.5, sy: hh, sz: 0.8, c: '#3a3d36' });
        if (!low) {
          for (const [hy, hh] of [[16, 11], [58, 9]]) {
            trim.push({ x: p[0] + n[0] * (dt + 0.5), y: hy + hh / 2 + 0.8, z: p[1] + n[1] * (dt + 0.5), ry, sx: 7.6, sy: 1.4, sz: 1.2 });   // lintel
            trim.push({ x: p[0] + n[0] * (dt + 0.5), y: hy - hh / 2 - 0.5, z: p[1] + n[1] * (dt + 0.5), ry, sx: 7, sy: 0.9, sz: 1.2 });       // sill
          }
          if (i + step < pts.length) { const q = pts[i + step], m = [(p[0] + q[0]) / 2 + n[0] * (dt + 0.4), (p[1] + q[1]) / 2 + n[1] * (dt + 0.4)];
            trim.push({ x: m[0], y: 40, z: m[1], ry, sx: 1.8, sy: 80, sz: 1.1 }); }                                                          // pilaster
        }
      }
      if (!low) { inst(win, darkW); inst(trim, cream); }
      // cornice band at the top of the outer facade
      if (!low) ctx.add(sweepSolid(pts, nrm, (i) => { const { du, Du } = prof[i], dt = du + Du, top = HU0 + 7 + SU * Du, hr = Math.min(94, top + 14);
        return [[dt - 1, hr - 4], [dt + 2.6, hr - 4], [dt + 2.6, hr + 1], [dt - 1, hr + 1]]; }, [0, 0, 0, 0], 0), [cream]);
    }

    // ---- outfield wall (exact notch), poles keep their generic geometry
    {
      const wp = WALL.map(([x, d]) => [x, -d]);
      const wn = wp.map((p, i) => { const a = wp[Math.max(0, i - 1)], b = wp[Math.min(wp.length - 1, i + 1)]; let nx = b[1] - a[1], nz = -(b[0] - a[0]); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; if (nx * p[0] + nz * p[1] < 0) { nx = -nx; nz = -nz; } return [nx, nz]; });
      const mats = [lam('#3d5a44'), lam('#2f4636')];
      ctx.add(sweepSolid(wp, wn, (i) => [[-0.5, 0], [-0.5, WALL[i][2]], [0.7, WALL[i][2]], [0.7, 0]], [0, 1, 0, -1], 1), mats);
      // blank ad panels (powder blue) on the back wall beside the notch
      const pan = lam('#8fa9b8');
      for (const [a, b] of [[3, 6], [9, 12]]) { const A = wp[a], B = wp[b], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
        const m = ctx.add(new THREE.BoxGeometry(L, 8, 0.4), pan); m.position.set((A[0] + B[0]) / 2, 4.5, (A[1] + B[1]) / 2 + (A[1] < 0 ? -0.9 : 0)); m.rotation.y = -Math.atan2(B[1] - A[1], B[0] - A[0]); m.userData.noCast = true; }
    }

    // ---- bleachers behind the slanted back wall (left and right of the notch)
    {
      const side = (list) => {
        const bp = list.map(([x, d]) => [x, -d]);
        const bn = bp.map((p, i) => { const a = bp[Math.max(0, i - 1)], b = bp[Math.min(bp.length - 1, i + 1)]; let nx = b[1] - a[1], nz = -(b[0] - a[0]); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; if (nz > 0) { nx = -nx; nz = -nz; } return [nx, nz]; });
        ctx.add(sweepSolid(bp, bn, () => [[0.7, 0], [0.7, 12], [3, 15], [58, 15 + 0.5 * 55], [58, 46], [58, 0]], [0, 1, 1, 3, 3, -1].map((m) => m), 2), M);
      };
      side([[-195, 400], [-150, 414], [-90, 419], [-30, 423]]);
      side([[30, 423], [90, 419], [150, 411], [183, 397]]);
    }

    // ---- center-field clubhouse, scoreboard stack, clock
    {
      const brickM = mat('stucco', '#b8a98a'), roofC = lam('#4a5a50');
      const bx = (w, h, dd, x, y, z, m) => { const o = ctx.add(new THREE.BoxGeometry(w, h, dd), m); o.position.set(x, y, z); return o; };
      bx(68, 24, 50, 0, 12, -500, brickM);                                 // clubhouse and offices (front at d 475, hangs over the wall)
      bx(70, 1.5, 52, 0, 24.7, -500, roofC);
      const win = []; for (let k = -3; k <= 3; k++) { win.push({ x: k * 8.6, y: 15, z: -474.8, sx: 5.2, sy: 7, sz: 0.5, c: '#2a3633' }); } inst(win, darkW);
      bx(18, 9, 0.8, 0, 6, -475.2, darkW);                                   // recess below
      // blank ad panel (powder blue) and scoreboard board on top of the clubhouse
      const adP = bx(62, 9, 1.2, 0, 31, -476, lam('#8fa9b8'));
      const tex = textTexture((g, w, h) => { g.fillStyle = '#26332c'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9d3b8'; for (let r = 0; r < 3; r++) for (let c = 0; c < 14; c++) g.fillRect(14 + c * 34, 14 + r * 30, 24, 18); g.fillStyle = '#3f4f45'; g.fillRect(0, h - 22, w, 22); }, 512, 128);
      const bd = new THREE.Mesh(new THREE.PlaneGeometry(58, 17), new THREE.MeshBasicMaterial({ map: tex })); bd.position.set(0, 44, -475.2); bd.rotation.y = Math.PI; G.add(bd);
      bx(60, 20, 2, 0, 44, -475.9, lam('#2c3a31'));
      bx(2, 24, 2, -28, 34, -480, steel); bx(2, 24, 2, 28, 34, -480, steel);
      bx(10, 10, 2, 0, 59, -476.6, lam('#d9d4c0'));                          // clock case (blank dial)
      if (!low) { bx(1, 30, 1, -31, 62, -482, steel); bx(1, 30, 1, 31, 62, -482, steel); } // flag poles
      bx(80, 30, 4, 0, 40, -560, lam('#394238'));                             // dark backdrop wall behind the bleachers
    }

    // ---- lattice light towers on the roof
    {
      const legs = [], rings = [], banks = [];
      const tower = (x, z, hb) => {
        const H = 82, b0 = 7, b1 = 3.6;
        for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
          const a = [x + sx * b0, hb, z + sz * b0], c = [x + sx * b1, hb + H, z + sz * b1];
          const mx = (a[0] + c[0]) / 2, mz = (a[2] + c[2]) / 2;
          legs.push({ x: mx, y: hb + H / 2, z: mz, sx: 1, sy: H, sz: 1, c: '#6d746c' });
        }
        for (let k = 0; k <= 5; k++) { const w = b0 + (b1 - b0) * (k / 5) , y = hb + k * H / 5; rings.push({ x, y, z, sx: 2 * w, sy: 0.7, sz: 2 * w, c: '#6d746c' }); }
        banks.push({ x, y: hb + H + 8, z, sx: 22, sy: 16, sz: 5, c: '#e3dcc0' });
      };
      for (const [x, z] of [[-262, -392], [244, -392], [-262, -130], [248, -130]]) tower(x, z, 86);
      inst(legs, steel); if (!low) inst(rings, steel); inst(banks, mat('lamp', '#f1ead0'));
    }

    // ---- gate pavilion at the first-base end of the curve (ornate corner of the facade)
    let gate;
    {
      const f = 16 * D2R, i = pts.findIndex((p, k) => tag[k] >= 0 && tag[k] >= f), p = pts[i], n = nrm[i], pr = prof[i], dt = pr.du + pr.Du;
      const gx = p[0] + n[0] * (dt + 14), gz = p[1] + n[1] * (dt + 14), ry = Math.atan2(n[0], n[1]);
      const g = new THREE.Group(); g.position.set(gx, 0, gz); g.rotation.y = ry; G.add(g);
      const add = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; };
      add(44, 62, 24, 0, 31, 0, cream); if (!low) add(46, 3, 26, 0, 63.5, 0, concrete);
      for (const sx of [-17, 17]) { add(9, 82, 12, sx, 41, 6, cream); if (!low) { add(11, 3, 14, sx, 83, 6, concrete); add(7, 5, 7, sx, 87, 6, mat('tile', '#7c5a44')); } }
      add(16, 26, 1, 0, 15, 12.3, darkW); if (!low) add(26, 3, 3, 0, 31, 13, concrete);
      if (!low) { const ar = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 1, 14, 1, false, Math.PI / 2, Math.PI).rotateX(Math.PI / 2), darkW); ar.position.set(0, 28, 12.3); g.add(ar); }
      if (!low) { add(3, 24, 1.2, -10.5, 14, 12.6, concrete); add(3, 24, 1.2, 10.5, 14, 12.6, concrete); add(30, 2, 3, 0, 4, 14.5, concrete); }        // arched entrance
      if (!low) for (const sx of [-12, 12]) add(5, 8, 0.8, sx, 46, 12.3, darkW);
      if (!low) add(30, 5, 0.6, 0, 70, 12.4, lam('#44483f'));                                // blank name band
      gate = { x: gx, z: gz, n };
    }

    // ---- foul-ground turf (the generic field only covers the area inside the foul lines)
    {
      const turf = lam('#667f4e'); const dirtM = lam('#9c8a64');
      const mk = (arr, m) => { const sh = new THREE.Shape(); arr.forEach(([x, z], k) => (k ? sh.lineTo(x, -z) : sh.moveTo(x, -z))); const o = ctx.add(new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), m); o.position.y = 0.03; o.userData.noCast = true; return o; };
      const arcPts = (f0, f1) => { const a = []; for (let k = 0; k <= 16; k++) { const f = f0 + (f1 - f0) * k / 16; a.push([CX + R * Math.cos(f), -CD + R * Math.sin(f)]); } return a; };
      mk([[0, 0], [182.4, -182.4], [182, -CD], ...arcPts(0, Math.PI / 2)], turf);
      mk([[0, 0], ...arcPts(Math.PI / 2, Math.PI), [-197.3, -197.3]], turf);
    }
    // dugouts: dark openings in the front wall along each baseline
    {
      const d = [];
      for (const f of [55 * D2R, 125 * D2R]) { const x = CX + R * Math.cos(f), z = -CD + R * Math.sin(f); d.push({ x, y: 2.2, z, ry: Math.atan2(Math.cos(f), Math.sin(f)), sx: 26, sy: 4.2, sz: 0.8, c: '#1f2321' }); }
      if (!low) inst(d, darkW);
    }

    // ================= SURROUNDINGS (1963) =================
    const TH = -6 * D2R;
    const grid = (u, v) => rotUV(u, v, TH);
    // bluff toe line (southwest of it the ground rises to ~80 ft), from the sheet
    const T = [[-2300, -240], [-1500, 20], [-1000, 190], [-500, 330], [0, 430], [300, 470], [650, 440], [1100, 400], [2300, 470]];
    const nT = (i) => { const a = T[Math.max(0, i - 1)], b = T[Math.min(T.length - 1, i + 1)]; let nx = -(b[1] - a[1]), nz = b[0] - a[0]; const l = Math.hypot(nx, nz); nx /= l; nz /= l; return nz < 0 ? [-nx, -nz] : [nx, nz]; };
    const CREST = 78;
    {
      E.ground(2500, { color: '#8c8d78' });
      if (!low) E.config({ era: 1963, cars: 0.5, traffic: 0.12 });
      // water: the Harlem River (west bank = Harlem River Drive side, east bank = the Bronx)
      const W = [Q(0, 962), Q(300, 885), Q(700, 762), Q(1100, 583), Q(1236, 497)];
      const Eb = [Q(1245, 250), Q(1150, 330), Q(950, 382), Q(700, 447), Q(400, 522), Q(0, 692)];
      E.area([...W, ...Eb], 'water', { y: -2.2 });
      // Bronx bank rail yard and a highway beyond
      E.area([Q(0, 760), Q(400, 640), Q(900, 480), Q(1240, 255), Q(1240, 120), Q(900, 330), Q(400, 470), Q(0, 560)], 'gravel', { y: -2.4 });
      E.rail([Q(0, 520), Q(300, 470), Q(700, 395), Q(1000, 310), Q(1150, 250)], { tracks: 3, y: -2.2 });
      if (!low) E.rail([Q(0, 590), Q(350, 520), Q(700, 450), Q(950, 385)], { tracks: 2, y: -2.2 });
      E.road([Q(0, 392), Q(380, 330), Q(760, 215), Q(1010, 60)], 90, { lanes: 6, sidewalk: 4, oneWay: true });
      // Harlem River Drive (1963: six-lane road on the west bank)
      E.road([Q(-20, 975), Q(250, 905), Q(700, 770), Q(1100, 592), Q(1240, 505)], 72, { lanes: 6, sidewalk: 6, traffic: 0.3 });
      // Macombs Dam Bridge (swing truss) and the 155th Street viaduct along the right-field side
      E.bridge([Q(1248, 470), Q(1075, 92)], { type: 'truss', width: 54, height: 32, trussHeight: 24, color: '#4d5650' });
      E.road([Q(1075, 92), Q(1030, -20)], 54, { lanes: 4, y: -1.5 });
      E.viaduct([Q(1118, 1286), Q(1170, 1050), Q(1215, 760), Q(1248, 470)], 52, (s) => Math.max(34, 80 - s * 0.03), { lanes: 4, spacing: 80, color: '#7c8077' });
      // bluff behind home plate and along the left-field side, with its summit plateau
      const rows = [[0, -3], [190, CREST - 2], [235, CREST], [1900, CREST]];
      const pos = [], idx = [];
      T.forEach((t, i) => { const n = nT(i); rows.forEach(([dd, h]) => pos.push(t[0] + n[0] * dd, h, t[1] + n[1] * dd)); });
      for (let i = 0; i < T.length - 1; i++) for (let r = 0; r < rows.length - 1; r++) { const a = i * rows.length + r, b = (i + 1) * rows.length + r; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setIndex(idx); bg.computeVertexNormals();
      const bluff = ctx.add(bg, mat('grass', '#6d7352', { scale: 2 })); bluff.userData.noFit = true; bluff.userData.noCast = true;
      // plateau ground (paving) is the same mesh; streets and blocks stand on it at y = CREST
      const onB = (x, z) => { let best = 1e9, sd = 0; for (let i = 0; i < T.length - 1; i++) { const a = T[i], b = T[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz; let t = ((x - a[0]) * dx + (z - a[1]) * dz) / L2; t = Math.max(0, Math.min(1, t)); const px = a[0] + dx * t, pz = a[1] + dz * t, d = Math.hypot(x - px, z - pz); if (d < best) { best = d; sd = (x - px) * -dz / Math.sqrt(L2) + (z - pz) * dx / Math.sqrt(L2); } } return sd; };
      // Edgecombe Avenue along the crest and the main cross streets
      const edge = T.map((t, i) => { const n = nT(i); return [t[0] + n[0] * 262, t[1] + n[1] * 262]; });
      E.road(edge, 44, { lanes: 4, y: CREST + 0.3 });
      const plateRoad = (a, b, w) => { let run = []; const N = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 70);
        const flush = () => { if (run.length > 1) E.road(run, w, { lanes: 2, y: CREST + 0.3, sidewalk: 8 }); run = []; };
        for (let k = 0; k <= N; k++) { const x = a[0] + (b[0] - a[0]) * k / N, z = a[1] + (b[1] - a[1]) * k / N; if (onB(x, z) > 285 && Math.hypot(x, z) < 2400) run.push([x, z]); else flush(); } flush(); };
      for (let k = -4; k <= 5; k += low ? 3 : 1) plateRoad(grid(-2600, k * 230 + 760), grid(2600, k * 230 + 760), 34);
      for (let k = -6; k <= 7; k += low ? 4 : 1) plateRoad(grid(k * 330, 400), grid(k * 330, 2400), 38);
      // blocks on the summit (Washington Heights tenements and apartment houses)
      const list = []; let sd = 7;
      const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
      const lim = low ? 1500 : 2150;
      for (let j = -3; j <= 9; j++) for (let i = -10; i <= 10; i++) {
        const [cx, cz] = grid(i * 330 + 165, j * 230 + 760 + 115);
        if (Math.hypot(cx, cz) > lim || onB(cx, cz) < 330) continue;
        const [w, d] = [250, 150], hgt = 55 + Math.floor(rnd() * 5) * 14;
        for (const du of [-62, 62]) { const c = grid(i * 330 + 165 + du * 2.0, j * 230 + 760 + 115); const hw = 62, hd = 42;
          const p = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([u, v]) => { const q = rotUV(u, v, TH); return [c[0] + q[0], c[1] + q[1]]; });
          if (low && rnd() < 0.4) continue;
          list.push({ poly: p, height: hgt + Math.floor(rnd() * 3) * 10, y: CREST, ...(low ? { color: ['#a99a7e', '#9b6f55', '#b3a58a', '#8d7864', '#a58b6c'][Math.floor(rnd() * 5)], base: { mat: 'stone', height: 14, color: '#a9a08a' } } : { style: 'apartment', tank: rnd() < 0.25 }), seed: i * 31 + j }); }
      }
      E.buildings(list);
      // tenements east of the viaduct (Harlem River side, at ground level)
      const east = [];
      for (let j = -10; j <= 2; j++) for (let i = 0; i < 6; i++) {
        const c = [610 + i * 245, -1000 + j * 0 + (j + 10) * 105]; const x = c[0], z = c[1];
        if (z > 260 || z < -1000 || x > 1900) continue;
        if (Math.hypot(x, z) > 2200) continue;
        const hw = 90, hd = 38;
        const p = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([u, v]) => { const q = rotUV(u, v, TH); return [x + q[0], z + q[1]]; });
        if (Math.abs(x - 1030) < 140 && z < -540 && z > -820) continue;          // small lawn and playground
        east.push({ poly: p, height: 48 + Math.floor(rnd() * 4) * 8, ...(low ? { color: ['#a3856a', '#9d9078', '#8a6a55', '#b0a187'][Math.floor(rnd() * 4)], base: { mat: 'brick', height: 12, color: '#8d6650' } } : { style: (i + j) % 3 === 0 ? 'apartment' : 'rowhouse' }), seed: 5 + i + j });
      }
      E.buildings(east);
      for (let j = -9; j <= 2; j += low ? 4 : 1) { const z = -1000 + (j + 10) * 105 + 55; E.road([[560, z], [1900, z]], 30, { lanes: 2, sidewalk: 8 }); }
      if (!low) E.area([[560, -800], [700, -800], [700, -560], [560, -560]], 'lawn');
      // low ground between park and river: lawn, parking and the Drive's ramps
      if (!low) E.area([[-520, -520], [-120, -560], [-120, -470], [-520, -440]], 'gravel');
      if (!low) E.area([[300, -540], [470, -520], [470, -60], [320, -40]], 'parking', { cars: 0.7 });
      E.area([[-1100, -150], [-560, -120], [-560, 200], [-1000, 200]], 'lawn');
      // road along the north edge of the park toward the river (service road)
      if (!low) E.road([Q(700, 815), Q(1170, 862)], 40, { lanes: 2 });
      // street and sidewalk beside the horseshoe (Speedway side)
      E.road([[-420, 330], [-330, 180], [-300, -90], [-330, -440], [-300, -560]], 36, { lanes: 2 });
      // trees: bluff slope and park edge
      const tp = [];
      for (let i = 0; i < T.length - 1; i++) for (let s = 0; s < 9; s++) { const t = s / 9, n = nT(i); const x = T[i][0] + (T[i + 1][0] - T[i][0]) * t, z = T[i][1] + (T[i + 1][1] - T[i][1]) * t; for (const dd of [35, 85, 135]) tp.push([x + n[0] * (dd + rnd() * 25), z + n[1] * (dd + rnd() * 25)]); }
      E.trees(tp.filter(([x, z]) => Math.hypot(x, z) < 2000), { kind: 'deciduous', size: 30, seed: 3 });
    }

    // ---- Coogan's Bluff stairs (route estimated): steps from the toe up to the crest road
    if (!low) {
      const a = T[3], b = T[4], tt = 0.7, sx0 = a[0] + (b[0] - a[0]) * tt, sz0 = a[1] + (b[1] - a[1]) * tt, n = nT(3), steps = [];
      const hAt = (d) => (d <= 190 ? -3 + 81 * d / 190 : d <= 235 ? CREST - 2 + 2 * (d - 190) / 45 : CREST);
      const ry = Math.atan2(n[0], n[1]);
      for (let d = 4; d <= 236; d += 3.2) steps.push({ x: sx0 + n[0] * d, y: hAt(d) + 0.3, z: sz0 + n[1] * d, ry, sx: 9, sy: 0.8, sz: 3.4, c: '#b5ad98' });
      for (const sd of [-4.8, 4.8]) for (let d = 4; d <= 236; d += 12) steps.push({ x: sx0 + n[0] * d - n[1] * sd, y: hAt(d) + 2.2, z: sz0 + n[1] * d + n[0] * sd, ry, sx: 0.4, sy: 3.4, sz: 0.4, c: '#4a4f4a' });
      inst(steps, mat('concrete', '#b8b09a'));
    }

    // ---- Yankee Stadium across the river (far landmark, pulled in to 2,150 ft, scaled 0.65)
    if (!low) {
      const [cx0, cz0] = tools.compass(96), X = cx0 * 2150, Z = cz0 * 2150, NS = low ? 18 : 32, list = [];
      const ring = (r0, r1, h, m, c, col) => { for (let k = 0; k < NS; k++) { const a0 = k / NS * 2 * Math.PI, a1 = (k + 1) / NS * 2 * Math.PI + 0.01;
        list.push({ poly: [[r0 * Math.cos(a0), r0 * Math.sin(a0)], [r1 * Math.cos(a0), r1 * Math.sin(a0)], [r1 * Math.cos(a1), r1 * Math.sin(a1)], [r0 * Math.cos(a1), r0 * Math.sin(a1)]].map(([u, v]) => [X + u, Z + v]), height: h, mat: m, color: col, roof: 'flat' }); } };
      ring(128, 168, 70, 'stone', '#b7ad96');
      if (!low) { ring(168, 171, 74, 'steel', '#5f6e62'); ring(95, 128, 40, 'concrete', '#a8a392'); }
      E.buildings(list);
      if (!low) E.area(Array.from({ length: 24 }, (_, k) => [X + 95 * Math.cos(k / 24 * 2 * Math.PI), Z + 95 * Math.sin(k / 24 * 2 * Math.PI)]), 'lawn', { y: -2.2 });
    }

    // ---- views
    const gn = gate.n;
    views.gate = { pos: [gate.x + gn[0] * 130, 14, gate.z + gn[1] * 130], look: [gate.x, 36, gate.z], label: 'Gate' };
    views.district = { pos: [-900, 1100, 1300], look: [60, 0, -250], label: 'Neighborhood', orbit: true };
    views.cfhorse = { pos: [0, 40, -440], look: [0, 40, 40], label: 'Horseshoe' };
    views.bluff = { pos: [-120, 135, 480], look: [20, 25, -130], label: 'Coogan’s Bluff', orbit: true };
  },
};
