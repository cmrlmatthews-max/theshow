// Detail module: Tiger Stadium, Detroit (Navin Field 1912, Briggs Stadium 1938-1960, Tiger Stadium 1961-1999). Units: feet.
// FINAL CONFIGURATION: 1999 (last Tigers season): double-decked grandstand to the poles, double-decked roofed pavilions in right and
// left field, uncovered two-tier bleachers in the centre-field corners, four roof light towers, no scoreboard of note on the roof.
//
// FROM PHOTOGRAPHS (refs/H-tiger-stadium-detroit, photos 1-12):
//  - cream/white painted street facade with bands of small windows, corner ticket block with a canopy and the plain name lettering
//    (photo 2); four lattice light towers on the roof rim (photos 1, 2, 3); upper deck set directly on the lower deck on slim green
//    steel columns, upper deck tier of blue and orange seats, roof that follows the upper deck with a deep front fascia (photos 5, 8);
//    low dark-blue outfield wall; right-field pavilion double deck with the roof over it and bare bleachers at its end (photo 8);
//    left-field/centre bleachers topped by a row of blank panels (photo 5); 125 ft flagpole in play (text).
// FROM TEXT (Wikipedia, Clem's Baseball): 340 LF / 365 LCF / 440 CF / 370 RCF / 325 RF, 9 ft fence, backstop 66 ft, field orientation NNE,
//  upper deck on columns, right-field upper deck overhanging the field by about 10 ft (1936), left field double-decked 1938, two tiers of
//  left-centre bleachers, 125 ft flagpole left of dead centre, lights since 1948, Michigan and Trumbull Avenues corner.
// FROM THE WIDE SHEET (wide.png, home plate at pixel 1178,884, centre field bearing 22 deg): Michigan Ave (6 lanes, runs ENE through
//  (0,190)), Trumbull Ave (crosses Michigan at about (570,-9), runs NNW past the right-field side), Cochrane, Kaline/Cherry behind
//  centre field, the Fisher/Lodge freeway trench to the north-west with the Trumbull overpass, Corktown blocks south of Michigan.
// ESTIMATED: wall corner points between the posted distances, deck depths and rakes, roof and facade heights, light tower positions,
//  seat colours, building heights and house positions (a seeded grid, not lots), downtown skyline and Michigan Central Station
//  placed in their real bearings but pulled in to about 2,300 ft, freeway lanes, the corner block position and plan.
// LEVEL 6: 1999 era set for the surroundings (styles house/retail/apartment/warehouse/office instead of plain materials, parked cars in
//  the lots, light traffic, industrial infill east of Trumbull on desktop); lamp banks on the four towers now use the shared lamp
//  material (instanced lamp grid); seats blue; corner ticket block moved to the Michigan/Trumbull corner (about (450,-70) on the
//  survey sheet); new 'upper' and 'bleachers' views. Still estimated: house and shop positions, skyline, light tower positions.
const D2R = Math.PI / 180;

export default {
  config() {
    const W = [[-45, 340], [-33, 352], [-26, 360], [-21, 365], [-14, 392], [-9, 420], [-4, 440], [4, 440], [9, 424], [14, 405],
      [18, 385], [22.5, 370], [34, 342], [45, 325]];
    return {
      wall: W.map(([deg, r]) => ({ deg, r, h: 9 })),
      foulScale: 0.6,
      backstop: 62,
      lower: { depth: [[0, 52], [0.25, 56], [0.5, 50], [0.75, 56], [1, 52]], slope: 0.3, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: [[0, 38], [0.5, 30], [1, 38]], rise: 20, depth: [[0, 62], [0.5, 56], [1, 62]], slope: 0.58, extent: [0, 1] },
      outfield: { depth: 60, slope: 0.42, spans: [], eye: null },
      skip: { canopy: true, scoreboard: true, lights: true, tarp: true },
      colors: { seat: '#4a6a9c', facade: '#e8e2cf', wall: '#26364d', cream: '#e0d8c1' },
    };
  },

  build(ctx) {
    const { THREE, G, M, MAT, tools, paths, dims, parts, views } = ctx;
    const { sweepSolid, textTexture, wallH, wallXZ, clamp } = tools;
    const low = ctx.lod === 'low';
    const lam = ctx.lam;
    const E = tools.env;
    const COL = { cream: '#ddd5bd', white: '#e6dfca', steel: '#3f625e', dsteel: '#2e4744', roof: '#7b8683', fascia: '#e3dcc6', blue: '#2b3d58',
      panel: '#8c887a', board: '#1c2422', lamp: '#f1ead0' };

    // ---------- instanced boxes (columns, braces, panels): one draw call
    const BOX = [], tmp = new THREE.Object3D();
    const box = (x, y, z, sx, sy, sz, ry, color) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); BOX.push([tmp.matrix.clone(), color]); };
    const beam = (a, b, th, color) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
      tmp.position.copy(A).add(B).multiplyScalar(0.5); tmp.rotation.set(0, 0, 0); tmp.up.set(0, 1, 0);
      if (Math.abs(B.x - A.x) + Math.abs(B.z - A.z) < 1e-6) tmp.up.set(1, 0, 0);
      tmp.lookAt(B); tmp.scale.set(th, th, A.distanceTo(B)); tmp.updateMatrix(); BOX.push([tmp.matrix.clone(), color]);
    };
    // resample a path with normals at a fixed spacing -> [{x, z, nx, nz, fi}]
    const resample = (pts, nrm, step, off = 0.5) => {
      const out = []; let acc = 0, next = step * off;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        while (next <= acc + L) {
          const u = (next - acc) / L, nx = nrm[i][0] * (1 - u) + nrm[i + 1][0] * u, nz = nrm[i][1] * (1 - u) + nrm[i + 1][1] * u, nl = Math.hypot(nx, nz) || 1;
          out.push({ x: a[0] + (b[0] - a[0]) * u, z: a[1] + (b[1] - a[1]) * u, nx: nx / nl, nz: nz / nl, fi: i + u }); next += step;
        }
        acc += L;
      }
      return out;
    };
    const blend = (fn, fi) => { const i = Math.min(Math.floor(fi), 1e9), u = fi - i; return fn(i) * (1 - u) + fn(i + 1) * u; };

    // materials for my own sweeps (indices after the generic five)
    const mRoof = ctx.mat('metalRoof', COL.roof, { scale: 1.3 }), mFascia = ctx.mat('concrete', COL.fascia), mWin = ctx.mat('windows', '#ece6d3', { floor: 14 });
    const mPre = ctx.mat('precast', '#ece6d3'), mBlue = lam(COL.blue);
    const mOrange = M[MAT.SEAT].clone(); mOrange.color = new THREE.Color('#d98a63');
    const MM = [...M, mRoof, mFascia, mWin, mPre, mBlue, mOrange];
    const ROOF = 5, FASC = 6, WIN = 7, PRE = 8, BLUE = 9, ORG = 10;
    const { WALL, SEAT, CREAM, FACADE, SHADE } = MAT;

    // ======================================================================================================
    // 1. FOUL-SIDE GRANDSTAND: roof, fascia, columns, street facade (the generic decks stay)
    // ======================================================================================================
    const [uP, uN, ua] = tools.cut(0, 1);
    const da = dims.deckAt, sU = dims.sU, sL = dims.sL;
    const G0 = (i) => ua + i;
    const yFront = (i) => da.h0(G0(i)) + 18, yBack = (i) => da.hTop(G0(i)) + 15;
    // roof: slab from the front fascia to the rear facade, thick enough for shadows
    ctx.add(sweepSolid(uP, uN, (i) => { const g = G0(i), f = da.d0(g) - 3, b = da.dEnd(g) + 3;
      return [[f, yFront(i)], [f, yFront(i) + 3.2], [b, yBack(i) + 3.2], [b, yBack(i)]]; }, [FASC, ROOF, FASC, SHADE], FASC), MM);
    // blue stripe under the fascia lip
    ctx.add(sweepSolid(uP, uN, (i) => { const g = G0(i), f = da.d0(g) - 3.1; return [[f, yFront(i) - 1.6], [f, yFront(i)], [f + 0.4, yFront(i)], [f + 0.4, yFront(i) - 1.6]]; }, [BLUE, BLUE, BLUE, BLUE], BLUE), MM);
    // street facade: cream panels, two bands of small windows, parapet above the roof
    const FT = (i) => yBack(i) + 3.5;
    ctx.add(sweepSolid(uP, uN, (i) => { const g = G0(i), d = da.dEnd(g) + 1, t = FT(i);
      return [[d, 0], [d, 16], [d, 30], [d, 34], [d, 46], [d, 50], [d, t], [d - 1.5, t], [d - 1.5, 0]]; },
    [PRE, WIN, PRE, WIN, PRE, PRE, FASC, FASC, -1].slice(0, 8).concat([-1]), PRE), MM);
    // columns: upper-deck front and mid rows, and the row under the upper-deck front on the lower deck
    {
      const step = low ? 40 : 20;
      for (const q of resample(uP, uN, step)) {
        const g = ua + q.fi, d0 = blend(da.d0, g), hT = blend(da.h0, g);
        for (const o of [1.5, 22]) {
          const d = d0 + o, hs = hT + sU * (o), top = blend((k) => yFront(k - ua) * (1 - o / 70) + yBack(k - ua) * (o / 70), g) - 0.5;
          box(q.x + q.nx * d, (hs + top) / 2, q.z + q.nz * d, 1, top - hs, 1, 0, COL.steel);
        }
        const lh = 3.5 + sL * d0;
        box(q.x + q.nx * d0, (lh + hT - 7) / 2, q.z + q.nz * d0, 1.1, hT - 7 - lh, 1.1, 0, COL.steel);
      }
    }
    // press box hung under the roof front behind home plate
    {
      const i = Math.round(0.5 * dims.N1), P = paths.bPts[i], N = paths.bN[i], d = da.d0(i) - 2, ry = Math.atan2(N[0], N[1]);
      box(P[0] + N[0] * d, yFront(i - ua) - 5.5, P[1] + N[1] * d, 46, 7, 9, ry, '#cfc7ae');
      box(P[0] + N[0] * (d - 4.6), yFront(i - ua) - 5.5, P[1] + N[1] * (d - 4.6), 40, 3.6, 0.5, ry, '#1f2b2a');
    }
    // light towers on the rim of the roof: right-field end, first base, third base, left-field end
    const LAMPS = [];
    const tower = (x, z, nx, nz, y0, H = 66) => {
      const tx = -nz, tz = nx, w = 7, yb = y0, yt = y0 + H;
      const P = (a, b, y) => [x + tx * a + nx * b, y, z + tz * a + nz * b];
      for (const a of [-w, w]) for (const b of [-w * 0.6, w * 0.6]) beam(P(a * 1.1, b * 1.1, yb), P(a * 0.8, b * 0.8, yt), 0.9, COL.dsteel);
      for (let y = yb; y < yt - 4; y += 11) {
        for (const b of [-w * 0.6, w * 0.6]) { beam(P(-w, b, y), P(w, b, y + 11), 0.45, COL.steel); beam(P(w, b, y), P(-w, b, y + 11), 0.45, COL.steel); }
        beam(P(-w, -w * 0.6, y), P(w, -w * 0.6, y), 0.7, COL.steel);
      }
      // lamp bank: dark back panel with a grid of lamp faces (lamp material, glows with the park lights), facing the field
      const dm = new THREE.Object3D(); dm.position.set(x - nx * 3, yt + 8, z - nz * 3); dm.lookAt(x - nx * 100, yt - 4, z - nz * 100); dm.updateMatrix();
      const lt = new THREE.Object3D();
      for (let i = 0; i < 12; i++) for (let j = 0; j < 6; j++) {
        lt.position.set(-17 + i * 3.1, -8 + j * 3.1, 0.9); lt.rotation.set(0, 0, 0); lt.scale.set(2.3, 2.3, 0.5); lt.updateMatrix();
        LAMPS.push(dm.matrix.clone().multiply(lt.matrix));
      }
      const back = ctx.add(new THREE.BoxGeometry(38, 19, 1.2), lam('#2b3836')); back.position.set(x - nx * 3.9, yt + 8, z - nz * 3.9); back.lookAt(x - nx * 100, yt - 4, z - nz * 100);
    };
    for (const t of [0.07, 0.31, 0.69, 0.93]) {
      const i = Math.round(t * dims.N1), P = paths.bPts[i], N = paths.bN[i], d = da.dEnd(i) - 10;
      tower(P[0] + N[0] * d, P[1] + N[1] * d, N[0], N[1], yBack(i - ua) + 1);
    }

    {
      const lm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), ctx.mat('lamp', '#f1ead0'), LAMPS.length);
      LAMPS.forEach((m, i) => lm.setMatrixAt(i, m)); lm.instanceMatrix.needsUpdate = true; lm.userData.noCast = true; G.add(lm);
    }
    // ======================================================================================================
    // 2. OUTFIELD: wall cap, double-decked pavilions (RF and LF), two-tier bleachers, eye, flagpole
    // ======================================================================================================
    // outfield wall: blue face with a cream cap, replaces the generic wall
    if (parts.wall) ctx.remove(parts.wall);
    {
      const [p, n, dg] = tools.span(-45, 45); const h = (i) => wallH(ctx.spec, dg[i]);
      ctx.add(sweepSolid(p, n, (i) => [[-0.4, 0], [-0.4, h(i)], [0.9, h(i)], [0.9, 0]], [BLUE, CREAM, CREAM, -1], BLUE), MM);
    }
    // double-decked pavilion: lower tier + upper deck with a front overhang, roof on columns
    const pavilion = (a, b, o) => {
      const [p, n, dg] = tools.span(a, b); if (p.length < 2) return;
      const wh = (i) => wallH(ctx.spec, dg[i]) + 3;
      const dl = o.lowDep, sl = 0.38, f = o.front, du = o.upDep, su = 0.55, h0 = o.h0, dE = f + du;
      ctx.add(sweepSolid(p, n, (i) => [[1.2, 0], [1.2, wh(i)], [4, wh(i)], [4 + dl, wh(i) + sl * dl], [4 + dl, 0]], [WALL, CREAM, SEAT, FACADE, -1], FACADE), M);
      ctx.add(sweepSolid(p, n, () => [[f, h0 - 6], [f, h0], [dE, h0 + su * du], [dE, 0], [4 + dl, 0], [4 + dl, h0 - 6]], [CREAM, ORG, FACADE, -1, SHADE, SHADE], FACADE), MM);
      // street facade on the back of the upper deck, same cladding as the grandstand
      const top = h0 + su * du + 16;
      ctx.add(sweepSolid(p, n, () => [[dE + 1, 0], [dE + 1, 16], [dE + 1, 30], [dE + 1, 34], [dE + 1, 46], [dE + 1, top + 2], [dE - 0.5, top + 2], [dE - 0.5, 0]], [PRE, WIN, PRE, WIN, PRE, FASC, FASC, -1], PRE), MM);
      if (o.roof) {
        const yf = h0 + 18, yb = h0 + su * du + 15;
        ctx.add(sweepSolid(p, n, () => [[f - 3, yf], [f - 3, yf + 3.2], [dE + 3, yb + 3.2], [dE + 3, yb]], [FASC, ROOF, FASC, SHADE], FASC), MM);
        for (const q of resample(p, n, low ? 44 : 22)) {
          for (const off of [1.5, 24]) { const d = f + off, hs = h0 + su * off, tp = yf + (yb - yf) * (off / du) - 0.5;
            box(q.x + q.nx * d, (hs + tp) / 2, q.z + q.nz * d, 1, tp - hs, 1, 0, COL.steel); }
          const lh = wh(0) + sl * (f + 0 - 4); box(q.x + q.nx * f, (lh + h0 - 6) / 2, q.z + q.nz * f, 1.1, h0 - 6 - lh, 1.1, 0, COL.steel);
        }
      }
    };
    pavilion(14, 45, { lowDep: 34, front: -9, upDep: 62, h0: 31, roof: true });   // right field: upper deck overhangs the field about 9 ft
    pavilion(-45, -25, { lowDep: 34, front: 2, upDep: 60, h0: 31, roof: true });  // left field: roof set farther back
    // two-tier uncovered bleachers (left-centre, right-centre)
    const bleacher = (a, b) => {
      const [p, n, dg] = tools.span(a, b); if (p.length < 2) return;
      const wh = (i) => wallH(ctx.spec, dg[i]) + 3;
      ctx.add(sweepSolid(p, n, (i) => [[1.2, 0], [1.2, wh(i)], [4, wh(i)], [34, wh(i) + 10.5], [34, wh(i) + 15], [64, wh(i) + 32], [64, 0]],
        [WALL, CREAM, SEAT, CREAM, SEAT, FACADE, -1], FACADE), M);
    };
    bleacher(-25, -6); bleacher(4, 14);
    // batter's eye in dead centre: dark screen
    {
      const [p, n] = tools.span(-6, 4);
      ctx.add(sweepSolid(p, n, () => [[1.2, 0], [1.2, 34], [7, 34], [7, 0]], [WALL, WALL, WALL, -1], WALL), M);
    }
    // blank panel row on top of the left-centre bleachers (the real row held advertising: left blank), with a dark board
    {
      const [p, n, dg] = tools.span(-24.5, -6.5);
      const qs = resample(p, n, low ? 60 : 30);
      for (const q of qs) {
        const i = Math.min(dg.length - 1, Math.round(q.fi)), wh = wallH(ctx.spec, dg[i]) + 3, ry = Math.atan2(q.nx, q.nz);
        const d = 66, y = wh + 33 + 9, big = Math.abs(q.fi - p.length * 0.5) < p.length * 0.12;
        box(q.x + q.nx * d, y, q.z + q.nz * d, 26, big ? 15 : 9, 1, ry, big ? COL.board : COL.panel);
        for (const s of [-10, 10]) box(q.x + q.nx * (d + 1) + q.nz * s, y - 8, q.z + q.nz * (d + 1) - q.nx * s, 0.8, 14, 0.8, 0, COL.dsteel);
      }
    }
    // 125 ft flagpole, in fair ground left of dead centre
    { const q = wallXZ(ctx.spec, -5.5), k = 14 / Math.hypot(q[0], q[1]); box(q[0] * (1 - k), 62.5, q[1] * (1 - k), 0.9, 125, 0.9, 0, '#e9e3d0'); }

    // flush the instanced boxes
    {
      const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8 }), BOX.length), c = new THREE.Color();
      BOX.forEach(([mx, col], i) => { m.setMatrixAt(i, mx); m.setColorAt(i, c.set(col)); });
      m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; G.add(m);
    }

    // ======================================================================================================
    // 3. CORNER TICKET BLOCK with the plain name lettering (Michigan and Trumbull)
    // ======================================================================================================
    // real corner of Michigan (south) and Trumbull (east): about (450,-70) on the survey sheet; block set back from it
    const CB = (() => { const nx = 0.83, nz = 0.56; return { x: 405, z: -88, nx, nz }; })();
    {
      const ang = Math.atan2(CB.nx, CB.nz), tx = CB.nz, tz = -CB.nx;
      const quad = (cx, cz, w, dp) => [[-w / 2, -dp / 2], [w / 2, -dp / 2], [w / 2, dp / 2], [-w / 2, dp / 2]].map(([a, b]) => [cx + tx * a + CB.nx * b, cz + tz * a + CB.nz * b]);
      E.building(quad(CB.x, CB.z, 96, 64), 40, { mat: 'windows', color: '#d9d2bd', floor: 13, base: { mat: 'precast', height: 14, color: '#d4ccb4' }, roof: 'flat' });
      E.building(quad(CB.x - CB.nx * 38, CB.z - CB.nz * 38, 60, 22), 56, { mat: 'precast', color: '#d9d2bd', roof: 'flat' });
      // ticket canopy and name lettering on the front face
      const cn = ctx.add(new THREE.BoxGeometry(100, 1.2, 14), lam('#3a6f70')); cn.position.set(CB.x + CB.nx * 39, 13.5, CB.z + CB.nz * 39); cn.rotation.y = ang;
      const tex = textTexture((g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#4b4a43'; g.font = 'bold 82px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TIGER STADIUM', w / 2, h / 2); }, 1024, 128);
      const sg = ctx.add(new THREE.PlaneGeometry(64, 8), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
      sg.position.set(CB.x + CB.nx * 32.4, 33, CB.z + CB.nz * 32.4); sg.rotation.y = ang; sg.userData.noCast = true;
    }

    // ======================================================================================================
    // 4. SURROUNDINGS (1999): streets from the wide sheet, Corktown houses, Michigan Avenue shops, freeway, skyline, Michigan Central
    // ======================================================================================================
    // clip the generic field plane (its texture paints a beige apron) to the field outline plus a small margin
    {
      const f = parts.field, size = f.geometry.parameters.width, cx = f.position.x, cz = f.position.z;
      const pts = paths.fieldPoly.map(([x, z]) => { const dx = x - 0, dz = z + 200, l = Math.hypot(dx, dz) || 1; return [x + (dx / l) * 10, z + (dz / l) * 10]; });
      const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
      const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2);
      const pa = g.attributes.position, uv = new Float32Array(pa.count * 2);
      for (let i = 0; i < pa.count; i++) { uv[i * 2] = 0.5 + (pa.getX(i) - cx) / size; uv[i * 2 + 1] = 0.5 - (pa.getZ(i) - cz) / size; }
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); f.geometry.dispose(); f.geometry = g; f.position.set(0, 0, 0);
    }
    // drop the generic sidewalk apron so the streets show (it is the circle at y = -1.5)
    G.children.filter((m) => m.geometry && m.geometry.type === 'CircleGeometry' && Math.abs(m.position.y + 1.5) < 0.01).forEach((m) => ctx.remove(m));
    E.ground(2500);
    E.config({ era: 1999, cars: 0.65, traffic: 0.12 });
    const MICH = [[-2300, 760], [-1800, 610], [-1200, 480], [-600, 340], [0, 190], [600, -20], [1000, -180], [1300, -290], [2300, -640]];
    const TRUM = [[1500, 1100], [570, -9], [270, -400], [-80, -740], [-300, -1000], [-520, -1250]];
    const COCH = [[200, 400], [-70, 190], [-390, -140], [-700, -450], [-900, -650]];
    const KALI = [[-470, -350], [50, -590], [330, -740]];
    const FREE = [[-2300, 0], [-1200, -200], [-600, -440], [-200, -700], [200, -940], [600, -1080], [1300, -1250]];
    const FRSV = [[-2300, 240], [-1200, 40], [-640, -190], [-330, -400], [-100, -520]];
    E.road(MICH, 100, { lanes: 6, sidewalk: 14 });
    E.road(TRUM, 60, { lanes: 4, sidewalk: 12 });
    E.road(COCH, 44, { lanes: 2, sidewalk: 10 });
    E.road(KALI, 40, { lanes: 2, sidewalk: 10 });
    E.road(FREE, 190, { lanes: 8, sidewalk: 0, lines: true, color: '#4a4b4a' });
    E.road(FRSV, 44, { lanes: 2, sidewalk: 6 });
    E.bridge([[-30, -640], [-250, -900]], { type: 'beam', width: 62, height: 24 });
    // plaza and parking around the park
    E.area([[480, 10], [600, -10], [640, 120], [520, 150]], 'parking');
    E.area([[-330, -150], [-190, -20], [-250, 40], [-400, -90]], 'parking');
    E.area([[-480, -330], [-340, -250], [-410, -150], [-540, -240]], 'gravel');

    // distance from a point to a polyline
    const dPoly = (x, z, poly) => { let best = 1e9;
      for (let i = 0; i < poly.length - 1; i++) { const a = poly[i], b = poly[i + 1], ex = b[0] - a[0], ez = b[1] - a[1], t = clamp(((x - a[0]) * ex + (z - a[1]) * ez) / (ex * ex + ez * ez), 0, 1); best = Math.min(best, Math.hypot(x - a[0] - ex * t, z - a[1] - ez * t)); }
      return best; };
    const roads = [[MICH, 70], [TRUM, 48], [COCH, 36], [KALI, 34], [FREE, 120], [FRSV, 34]];
    const PLOT = [[-70, 170], [-390, -140], [-470, -350], [50, -600], [540, -25]];   // stadium lot between the four streets
    const clear = (x, z, r = 0) => roads.every(([pl, w]) => dPoly(x, z, pl) > w + r) && !tools.insidePoly(PLOT, x, z);
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const ex = [0.955, -0.296], ez = [0.296, 0.955], C0 = [0, 190];
    const P = (u, v) => [C0[0] + u * ex[0] + v * ez[0], C0[1] + u * ex[1] + v * ez[1]];
    const rect = (u, v, w, d) => [P(u, v), P(u + w, v), P(u + w, v + d), P(u, v + d)];
    const inR = (pt) => Math.hypot(pt[0], pt[1]) < 2350;
    const list = [];
    const palette = ['#d2bb98', '#c8a98c', '#bdab94', '#cfc7ae', '#ad9a84', '#c1b09f', '#cdb892'];
    const stepH = low ? 72 : 36;
    // Corktown houses south of Michigan (two block rows) and north-west of the park
    for (const [v0, v1, ua0, ub0] of [[85, 300, -1650, 1650], [350, 565, -1650, 1650], [615, 830, -1650, 1650], [-330, -135, -1650, -560], [-330, -135, 760, 1650]]) for (let u = ua0; u < ub0; u += stepH) {
      for (const [vv, face] of [[v0, 1], [v1 - 40, -1]]) {
        if (rnd() < 0.22) continue;
        const poly = rect(u + rnd() * 4, vv, 26 + rnd() * 5, 38 + rnd() * 6), c = poly[0], cx = (poly[0][0] + poly[2][0]) / 2, cz = (poly[0][1] + poly[2][1]) / 2;
        if (!inR([cx, cz]) || !clear(cx, cz, 14)) continue;
        list.push({ poly, height: 22 + rnd() * 8, style: 'house', seed: Math.floor(rnd() * 99) });
      }
    }
    // Michigan Avenue shops: south side deeper, north side west of the park
    for (let u = -1700; u < 1900; u += 62) {
      for (const [vv, depth] of [[56, 60], [-116, 56]]) {
        if (rnd() < 0.15) continue;
        const poly = rect(u, vv, 54 + rnd() * 6, depth), cx = (poly[0][0] + poly[2][0]) / 2, cz = (poly[0][1] + poly[2][1]) / 2;
        if (!inR([cx, cz]) || !clear(cx, cz, 10)) continue;
        list.push({ poly, height: 28 + rnd() * 30, style: ['retail', 'apartment', 'retail', 'warehouse'][Math.floor(rnd() * 4)], seed: Math.floor(rnd() * 99) });
      }
    }
    // north-east industrial blocks beside Trumbull, and low blocks near the freeway
    for (const [x, z, w, d, h] of [[330, -700, 180, 120, 55], [560, -520, 140, 110, 40], [700, -300, 190, 130, 48], [820, -760, 200, 140, 70],
      [980, -420, 150, 120, 38], [1100, -640, 170, 110, 52], [-700, -150, 160, 90, 36], [-820, -330, 130, 110, 30], [-1000, 80, 140, 90, 34]]) {
      if (!inR([x, z]) || !clear(x, z, 40)) continue;
      list.push({ poly: [[x, z], [x + w, z - 0.3 * w * 0.4], [x + w, z - 0.12 * w + d], [x, z + d]], height: h, style: h > 50 ? 'office' : (x * z) % 2 ? 'warehouse' : 'industrial', seed: Math.round(x) });
    }
    // downtown skyline, east, pulled in to about 2,300 ft; and the Michigan Central Station tower to the south-west
    const polar = (bearing, d) => { const a = (bearing - 22) * D2R; return [d * Math.sin(a), -d * Math.cos(a)]; };
    [[76, 2330, 250, 90], [79, 2390, 380, 70], [82, 2310, 520, 110], [85, 2400, 430, 80], [88, 2340, 300, 120], [90, 2400, 610, 90], [93, 2330, 340, 70],
      [96, 2390, 480, 100], [99, 2320, 270, 80], [102, 2400, 380, 70], [105, 2340, 220, 120], [72, 2400, 200, 100], [108, 2390, 300, 90]].forEach(([b, d, h, w], k) => {
      const [x, z] = polar(b, d), ww = w, dd = w * (0.7 + (k % 3) * 0.2), c = ['#a9afb1', '#b7b2a2', '#9da6a8', '#bdb6a4'][k % 4];
      list.push({ poly: [[x - ww / 2, z - dd / 2], [x + ww / 2, z - dd / 2], [x + ww / 2, z + dd / 2], [x - ww / 2, z + dd / 2]], height: h, style: 'office', tiers: [[0.2, 0], [0.7, w * 0.08], [1, w * 0.2]], seed: k });
    });
    {
      const [x, z] = polar(242, 2300);
      list.push({ poly: [[x - 40, z - 40], [x + 40, z - 40], [x + 40, z + 40], [x - 40, z + 40]], height: 232, mat: 'stoneWindows', color: '#cdbf9e', tiers: [[0.62, 0], [0.8, 8], [1, 14]], roof: 'hip', pitch: 0.35, roofMat: 'metalRoof', roofColor: '#6c716c' });
      list.push({ poly: [[x - 70, z + 40], [x + 80, z + 40], [x + 80, z + 140], [x - 70, z + 140]], height: 62, mat: 'stoneWindows', color: '#cdbf9e', roof: 'flat' });
    }
    E.buildings(list);
    // east of Trumbull and north of Michigan: low industrial and parking blocks (satellite sheet); not on phones
    if (!low) E.infill([[640, -620], [1250, -560], [1250, 80], [760, 120]], { type: 'industrial', seed: 5, era: 1999, avoid: [PLOT.map(([x, z]) => [x + 60, z])] });
    if (!low) {
      const tr = []; for (let u = -1200; u < 1300; u += 80) { const q = P(u, 70); if (clear(q[0], q[1], 30)) tr.push(q); }
      E.trees(tr, { kind: 'deciduous', size: 26, seed: 4 });
    }

    // ======================================================================================================
    // 5. VIEWS
    // ======================================================================================================
    // upper deck: from the front edge of the upper tier on the first-base side, looking down over the infield (the roof lip is behind)
    { const iu = Math.round(0.3 * dims.N1), Pu = paths.bPts[iu], Nu = paths.bN[iu], du = da.d0(iu) - 4;
      views.upper = { pos: [Pu[0] + Nu[0] * du, da.h0(iu) + 5.5, Pu[1] + Nu[1] * du], look: [-20, 0, -95], label: 'Upper Deck' }; }
    // bleachers: top row of the uncovered left-centre bleachers, looking in toward the infield
    { const a = -15 * D2R, bx = Math.sin(a) * 440, bz = -Math.cos(a) * 440;
      views.bleachers = { pos: [bx, 40, bz], look: [40, 10, -60], label: 'Bleachers' }; }
    views.gate = { pos: [CB.x + CB.nx * 190 + CB.nz * 70, 17, CB.z + CB.nz * 190 - CB.nx * 70], look: [CB.x, 26, CB.z], label: 'Michigan & Trumbull' };
    views.district = { pos: [760, 560, 760], look: [0, 10, -180], orbit: true, label: 'Neighborhood' };
    views.rfpavilion = { pos: [-60, 13, -330], look: [215, 34, -245], label: 'Right-Field Overhang' };
  },
};
