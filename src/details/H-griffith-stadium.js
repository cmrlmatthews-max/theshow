// Detail module: Griffith Stadium, Washington (Senators 1911-1960; Senators II 1961). Units: feet.
// CONFIG YEAR: 1961 (last season of major-league baseball there; LF 388 after the 1955 bullpen, inner fence gone, RF 320).
// FROM TEXT (Wikipedia, SABR, Clem's): LF 388, CF 426 (flagpole point ~408), RF 320, right-center 372 right of the scoreboard and
//  401 at the bullpen corner; RF wall ~30 ft; a 41-ft hand scoreboard in right-center; the RF wall jogged 90 degrees inward around
//  five houses and a big tree; double-deck grandstand foul pole to foul pole with a pitched roof on steel columns; concrete LF bleachers
//  running into center; double-deck RF pavilion; lattice light towers (1941); main entrance on Florida Avenue; block bounded by
//  Georgia Avenue, Florida Avenue, 5th Street and W Street; Howard University Hospital stands on the site today.
// FROM PHOTOGRAPHS (refs photo1-7): roof pitched down toward the field on lattice/steel columns, grandstand roofs higher over the
//  left-field double deck, lattice light masts, dark billboard panels on the RF wall, rowhouses beyond RF.
// FROM THE WIDE SHEET: street grid and block spacing (Georgia Ave to 5th St ~830 ft, Florida Ave diagonal at ~117 deg), home
//  plate placed ~200 ft east of Georgia and ~130 ft inside Florida Avenue; CF bearing 75 deg (ENE).
// LEVEL 6: lamp faces use the lamp material; lights default 'auto'; era 1961 set; row houses, house, civic and apartment styles replace
//  the plain brick boxes; light traffic on Georgia and Florida Avenues; rowhouse infill (computer only) in bare blocks; press box and
//  upper deck views moved between roof columns. Still estimated: all massing, colours, infill pattern.
// ESTIMATED: all heights except the 30-ft RF wall, grandstand depths, facade rhythm, wall corner radii between the posted
//  figures, the notch geometry, Howard / Freedmen's / row-house massing, light tower positions, every building height.
//  No signs or advertising: billboards and the scoreboard are blank panels.
const D2R = Math.PI / 180;
const BR = 75 * D2R;                                    // bearing of center field
// north-up (east, north) from home plate -> model (x, z)
const NU = (e, n) => [e * 0.2588 - n * 0.9659, -e * 0.9659 - n * 0.2588];
const POL = (deg, r) => [r * Math.sin(deg * D2R), -r * Math.cos(deg * D2R)];

// Georgia Ave (west), 5th St (east), W St (north), Florida Ave (diagonal, south-east)
const GEO = -200, FIFTH = 627, WST = 420;
const FJ = [-200, -43], FD = [0.889, -0.459];           // Florida Ave: junction with Georgia Ave and direction
// signed distance to Florida Ave (positive on the stadium / plate side)
const sdFlor = (e, n) => FD[0] * (n - FJ[1]) - FD[1] * (e - FJ[0]);

export default {
  config() {
    const wall = [
      [-45, 388, 14], [-36, 382, 14], [-27, 386, 14], [-17, 399, 12], [-9, 408, 11], [-8.9, 412, 11], [-3, 422, 10], [0, 426, 10],
      [8, 424, 10], [14, 410, 12], [20.1, 401, 20], [20.2, 352, 30], [26.9, 349, 30], [27, 372, 30], [36, 345, 30], [45, 320, 30],
    ].map(([deg, r, h]) => ({ deg, r, h }));
    return {
      wall,
      foulScale: 0.78,
      backstop: 52,
      lower: { depth: [[0, 52], [0.15, 68], [0.35, 78], [0.5, 86], [0.65, 78], [0.85, 68], [1, 52]], slope: 0.3, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: 8, rise: 22, depth: [[0, 40], [0.5, 52], [1, 40]], slope: 0.56, extent: [0.06, 0.94] },
      outfield: { depth: 70, slope: 0.5, spans: [[-45, -4, 80, 0.5], [28, 45, 46, 0.45]], eye: null },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#3f5b4a', facade: '#8e5a44', wall: '#35463a', cream: '#dccfae' },
    };
  },

  build(ctx) {
    const { THREE, G, parts, tools, dims, paths, views } = ctx;
    const { sweepSolid, textTexture } = tools;
    const E = tools.env, low = ctx.lod === 'low';
    const dk = dims.deckAt, N1 = dims.N1;
    const lam = ctx.lam;
    const tmp = new THREE.Object3D();
    const mat4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const KIT = [], KC = [];
    const kit = (m, c) => { KIT.push(m); KC.push(new THREE.Color(c)); };
    const beam = (a, b, th) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
      tmp.position.copy(A).add(B).multiplyScalar(0.5); tmp.up.set(0, 1, 0);
      if (Math.abs(B.x - A.x) + Math.abs(B.z - A.z) < 1e-6) tmp.up.set(1, 0, 0);
      tmp.lookAt(B); tmp.scale.set(th, th, A.distanceTo(B)); tmp.updateMatrix(); return tmp.matrix.clone();
    };
    if (parts.signs && parts.signs.length) ctx.remove(parts.signs);   // no distance numerals or other text
    const steelC = '#5c6258', brickC = '#8e5a44';
    const at = (t) => Math.round(Math.min(1, Math.max(0, t)) * N1);
    // bowl frame at path index g: point, outward normal
    const fr = (g, d, y) => ({ x: paths.bPts[g][0] + paths.bN[g][0] * d, z: paths.bPts[g][1] + paths.bN[g][1] * d, y, nx: paths.bN[g][0], nz: paths.bN[g][1] });

    const brick = ctx.mat('brick', brickC), stone = ctx.mat('stone', '#cfc6ae'), roofM = ctx.mat('metalRoof', '#6f766c', { scale: 1.2 });
    const steelM = ctx.mat('steel', '#4c534c');

    // ---------------------------------------------------------------- 1. pitched grandstand roof on steel columns
    const T0 = 0.1, T1 = 0.9;
    let colRa = 0, colStep = 4;
    {
      const [rp, rn, ra] = tools.cut(T0, T1);
      const roofDepth = (g) => dk.dEnd(g) + 3;
      ctx.add(sweepSolid(rp, rn, (i) => {
        const g = ra + i, df = dk.d0(g) - 10, hf = dk.h0(g) + 25, db = roofDepth(g), hb = dk.hTop(g) + 11;
        return [[df, hf], [db, hb], [db, hb + 1.8], [df, hf + 1.4]];
      }, [0, 0, 0, 0], 0), [roofM]);
      // front fascia
      ctx.add(sweepSolid(rp, rn, (i) => { const g = ra + i, df = dk.d0(g) - 10, hf = dk.h0(g) + 25; return [[df, hf - 2.2], [df, hf + 1.4], [df - 0.6, hf + 1.4], [df - 0.6, hf - 2.2]]; }, [0, 0, 0, 0], 0), [lam('#d9ceb0')]);
      // columns: front row from the upper deck to the eave, a middle row through the deck, braced to the roof
      const step = low ? 46 : 28; colRa = ra; colStep = Math.max(1, Math.round(step / 8));
      for (let g = ra; g <= ra + rp.length - 1; g += Math.max(1, Math.round(step / 8))) {
        const df = dk.d0(g) - 8, f = fr(g, df, 0), hf = dk.h0(g) + 25, hb = dk.hTop(g) + 11, db = roofDepth(g);
        kit(beam([f.x, dk.h0(g) - 2, f.z], [f.x, hf, f.z], 1.3), steelC);
        const dm = (df + db) / 2, m = fr(g, dm, 0), hm = dk.h0(g) + dk.dU(g) * 0.5 * 0.56;
        kit(beam([m.x, hm, m.z], [m.x, hf + (hb - hf) * 0.5, m.z], 1.0), steelC);
        if (!low) { const b = fr(g, db - 2, 0); kit(beam([f.x, hf - 1, f.z], [b.x, hb, b.z], 0.6), steelC); }
      }
    }

    // ---------------------------------------------------------------- 2. facade rhythm: stone belt, pilasters, arched windows, entrances
    {
      const [fp, fn, fa] = tools.cut(0.04, 0.96);
      const sk = tools.cut(0.04, 0.96);
      ctx.add(sweepSolid(fp, fn, (i) => { const g = fa + i, d = dk.dEnd(g); return [[d + 0.2, 20], [d + 0.2, 24], [d + 1.6, 24], [d + 1.6, 20]]; }, [0, 0, 0, 0], 0), [stone]);
      ctx.add(sweepSolid(fp, fn, (i) => { const g = fa + i, d = dk.dEnd(g), h = dk.hTop(g); return [[d + 0.2, h + 7], [d + 0.2, h + 10], [d + 2.2, h + 10], [d + 2.2, h + 7]]; }, [0, 0, 0, 0], 0), [stone]);
      const win = [], pil = [];
      const sp = low ? 4 : 2;
      for (let g = fa; g <= fa + fp.length - 1; g += sp) {
        const d = dk.dEnd(g), f = fr(g, d + 0.3, 0), ry = Math.atan2(f.nx, f.nz);
        const near = Math.abs(g / N1 - 0.22) < 0.012;
        if (!near) {
          win.push(mat4(f.x + f.nx * 0.5, 11, f.z + f.nz * 0.5, 4.2, 9, 0.8, ry));
          if (!low) win.push(mat4(f.x + f.nx * 0.5, 34, f.z + f.nz * 0.5, 3.6, 7, 0.8, ry));
        }
        if ((g / sp) % 2 === 0) pil.push(mat4(f.x + f.nx * 0.9, dk.hTop(g) / 2 + 3, f.z + f.nz * 0.9, 2.2, dk.hTop(g) + 6, 1.6, ry));
      }
      const wm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), lam('#26302c'), win.length);
      win.forEach((m, i) => wm.setMatrixAt(i, m)); G.add(wm);
      const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), stone, pil.length);
      pil.forEach((m, i) => pm.setMatrixAt(i, m)); G.add(pm);
      // main entrance on Florida Avenue (first-base side): a projecting stone gatehouse with three arched doors
      const gt = at(0.22), f = fr(gt, dk.dEnd(gt) + 6, 0), ry = Math.atan2(f.nx, f.nz);
      const w = (lx, y, lz, sx, sy, sz, m) => ctx.add(new THREE.BoxGeometry(sx, sy, sz), m).position.set(f.x + f.nx * lz + f.nz * lx, y, f.z + f.nz * lz - f.nx * lx);
      const part = (lx, y, lz, sx, sy, sz, m) => { const mesh = ctx.add(new THREE.BoxGeometry(sx, sy, sz), m); mesh.position.set(f.x + f.nx * lz + f.nz * lx, y, f.z + f.nz * lz - f.nx * lx); mesh.rotation.y = ry; };
      part(0, 20, 0, 54, 40, 10, stone); part(0, 41, 0, 58, 2, 12, stone); part(0, 46, 0, 40, 8, 6, brick); part(0, 52, 0, 44, 2, 8, stone);
      for (const lx of [-16, 0, 16]) part(lx, 9, 5.2, 9, 18, 0.8, lam('#1f2724'));
      for (const lx of [-16, 0, 16]) { part(lx, 19.2, 5.2, 9.6, 1.4, 1.0, stone); part(lx, 28, 5.1, 8, 7, 0.8, lam('#26302c')); }
      views.gate = { pos: [f.x + f.nx * 130 - f.nz * 20, 14, f.z + f.nz * 130 + f.nx * 20], look: [f.x, 26, f.z], label: 'Florida Ave Gate' };
    }

    // ---------------------------------------------------------------- 3. lattice light towers (1941)
    {
      const H = 118, spots = [[0.02, 55], [0.3, 60], [0.7, 60], [0.98, 55]];
      const lampM = ctx.mat('lamp', '#f3ebc8');
      const lamps = [];
      const towers = spots.map(([t, d]) => fr(at(t), dk.dEnd(at(t)) + d, 0));
      // two outfield towers behind the left-field bleachers and the right-field pavilion
      const [lx, lz] = POL(-24, 470), [rx, rz] = POL(34, 420);
      towers.push({ x: lx, z: lz, nx: -0.4, nz: -0.9 }, { x: rx, z: rz, nx: 0.8, nz: -0.6 });
      for (const f of towers) {
        const s = 3.2, ry = Math.atan2(-f.x, -f.z);
        for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) kit(beam([f.x + dx * s, 0, f.z + dz * s], [f.x + dx * 1.2, H, f.z + dz * 1.2], 0.8), steelC);
        for (let q = 1; q < (low ? 3 : 7); q++) { const y = (q * H) / (low ? 3 : 7), w = s - ((s - 1.2) * q) / 7; kit(mat4(f.x, y, f.z, w * 2, 0.7, 0.7), steelC); kit(mat4(f.x, y, f.z, 0.7, 0.7, w * 2), steelC); if (!low) kit(beam([f.x - w, y, f.z - w], [f.x + w, y + H / 7, f.z - w], 0.5), steelC); }
        kit(mat4(f.x, H + 2, f.z, 30, 1.2, 3, ry + Math.PI / 2 * 0), steelC);
        lamps.push(mat4(f.x - f.x * 0.01, H + 7, f.z, 28, 11, 2, Math.atan2(-f.z, f.x) * 0 + ry));
      }
      const lm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), lampM, lamps.length);
      lamps.forEach((m, i) => lm.setMatrixAt(i, m)); G.add(lm);
    }

    // ---------------------------------------------------------------- 4. right-field wall: blank billboard panels, 41-ft scoreboard, flagpole
    {
      const [wp, , wd] = tools.span(20.2, 45);
      for (let i = 0; i + 1 < wp.length; i++) {
        const a = wp[i], b = wp[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (L < 20) continue;
        const ry = Math.atan2(b[0] - a[0], b[1] - a[1]) + Math.PI / 2 * 0 - Math.PI / 2 + Math.PI / 2;
        const cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2, nx = (b[1] - a[1]) / L, nz = -(b[0] - a[0]) / L;
        const ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
        const k = Math.floor(L / 34);
        for (let q = 0; q < k; q++) {
          const s = (q + 0.5) / k, px = a[0] + (b[0] - a[0]) * s, pz = a[1] + (b[1] - a[1]) * s;
          const sgn = (nx * -px + nz * -pz) > 0 ? 1 : -1;     // toward the field
          kit(mat4(px + nx * sgn * 0.5, 17, pz + nz * sgn * 0.5, 22, 9, 0.5, ang), q % 2 ? '#3a4a40' : '#4a4036');
        }
      }
      // scoreboard (blank) standing behind the wall in right-center at ~31 deg, top 41 ft over ground
      const [sx, sz] = POL(31, 369), ang = Math.atan2(-sx, -sz);
      const tx = textTexture((g, w, h) => { g.fillStyle = '#2a362f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9bea0'; g.lineWidth = 3; g.strokeRect(3, 3, w - 6, h - 6); g.strokeStyle = 'rgba(200,190,160,.5)'; g.lineWidth = 1; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, h * i / 6); g.lineTo(w, h * i / 6); g.stroke(); } }, 256, 128);
      const face = ctx.add(new THREE.PlaneGeometry(40, 20), new THREE.MeshBasicMaterial({ map: tx }));
      face.position.set(sx * 0.985, 31, sz * 0.985); face.rotation.y = ang + Math.PI;
      kit(mat4(sx, 31, sz, 41, 22, 3, ang), '#3a4339');
      for (const dx of [-17, 17]) kit(mat4(sx + Math.cos(ang) * dx, 10, sz - Math.sin(ang) * dx, 1.6, 20, 1.6, ang), steelC);
      // flagpole at the center-field point
      const [fx, fz] = POL(-8.9, 412); kit(mat4(fx, 32, fz, 0.6, 64, 0.6), '#d4cbb2');
    }

    // ---------------------------------------------------------------- 5. the five houses and the tree in the right-center notch
    E.ground(2500);
    E.config({ era: 1961, cars: 0.3, traffic: 0.12 });
    {
      const houses = [];
      for (let k = 0; k < 5; k++) {
        const deg = 21.5 + k * 1.05, [x, z] = POL(deg, 372);
        const a = POL(deg - 0.5, 362), b = POL(deg + 0.5, 362), c = POL(deg + 0.5, 395), d = POL(deg - 0.5, 395);
        houses.push({ poly: [a, b, c, d], height: 34 + (k % 2) * 4, color: ['#8e5a44', '#7d4d3b', '#9a6a52', '#876049', '#a07455'][k], style: 'house', roof: 'gable', pitch: 0.35, roofColor: '#4d4640', seed: k });
      }
      E.buildings(houses);
    }

    // ---------------------------------------------------------------- 6. the block of 1961
    {
      const P = (e, n) => NU(e, n);
      const poly = (pts) => pts.map(([e, n]) => P(e, n));
      const dirE = FD;
      // streets
      const Ns = [-1000, 2100];
      const nsStreets = [[-775, 48], [-535, 48], [GEO, 78], [FIFTH, 52], [1021, 48], [1395, 48], [1769, 48]];
      for (const [e, w] of nsStreets) E.road([P(e, -1500), P(e, 2100)], w, { sidewalk: 11, lanes: w > 60 ? 4 : 2, traffic: w > 60 ? 0.3 : 0.1 });
      const ewStreets = [WST, 780, 1160, 1540, -433, -800, -1160];
      for (const n of ewStreets) E.road([P(-1000, n), P(1900, n)], 44, { sidewalk: 10, lanes: 2 });
      E.road([P(FJ[0] - 400 * dirE[0], FJ[1] - 400 * dirE[1]), P(FJ[0] + 2800 * dirE[0], FJ[1] + 2800 * dirE[1])], 70, { sidewalk: 12, lanes: 4, traffic: 0.3 });
      // ground inside the block: stadium lot / apron
      E.area(poly([[GEO + 40, -300], [FIFTH - 26, -300], [FIFTH - 26, WST - 22], [GEO + 40, WST - 22]]), 'gravel', { y: -2.55 });

      // row-house blocks
      let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      const cols = ['#a06a52', '#93604a', '#b07a5e', '#b88e6a', '#8a6a58', '#c09a74', '#9c7a62'];
      const list = [];
      const inStadium = (e, n) => e > GEO - 30 && e < FIFTH + 30 && n < WST + 30 && sdFlor(e, n) > -40;
      const nearFlor = (e, n) => Math.abs(sdFlor(e, n)) < 62;
      const eList = nsStreets.map((s) => s[0]);
      const nBands = [-1160, -800, -433, WST, 780, 1160, 1540, 1900];
      const lim = low ? 1250 : 2000;
      for (let i = 0; i + 1 < eList.length; i++) for (let j = 0; j + 1 < nBands.length; j++) {
        const e0 = eList[i] + 36, e1 = eList[i + 1] - 36, n0 = nBands[j] + 32, n1 = nBands[j + 1] - 32;
        if (n1 - n0 < 100) continue;
        for (const side of [0, 1]) {
          const nn0 = side ? n1 - 44 : n0, nn1 = side ? n1 : n0 + 44;
          const len = 118;
          for (let e = e0; e + len <= e1 + 1; e += len + 6) {
            const pts = [[e, nn0], [e + len, nn0], [e + len, nn1], [e, nn1]];
            const [cx, cz] = P(e + len / 2, (nn0 + nn1) / 2);
            if (Math.hypot(cx, cz) > lim) continue;
            if (pts.some(([pe, pn]) => inStadium(pe, pn) || nearFlor(pe, pn))) continue;
            // west of Georgia north of W Street: Howard University campus (handled below)
            if (eList[i + 1] <= GEO + 1 && n0 >= WST) continue;
            // Freedmen's Hospital block
            if (e0 < FIFTH && e1 > GEO && n0 >= WST && n0 < WST + 60) continue;
            const le = e > 1021 && n0 >= WST;                 // LeDroit Park side: gabled Victorian houses
            list.push(le ? { poly: poly(pts), height: 30 + Math.floor(rnd() * 2) * 6, style: 'rowhouse', roof: 'gable', pitch: 0.45, roofColor: '#52483f', seed: Math.floor(rnd() * 99) }
              : { poly: poly(pts), height: 28 + Math.floor(rnd() * 3) * 6, style: 'rowhouse', seed: Math.floor(rnd() * 99) });
          }
        }
      }
      E.buildings(list);
      // trees on the sidewalks of the neighbouring streets
      E.treeRow([P(FIFTH + 40, -400), P(FIFTH + 40, 1300)], 52, { kind: 'deciduous', seed: 3 });
      E.treeRow([P(1021 - 40, 0), P(1021 - 40, 1500)], 56, { kind: 'deciduous', seed: 5 });
      E.trees([P(FIFTH - 14, 130)].map(([x, z]) => [x, z]), { kind: 'deciduous', size: 2.2, seed: 2 });
      E.lamps([P(GEO + 50, -200), P(GEO + 50, 420), P(FIFTH - 50, -200), P(FIFTH - 50, 400)].map(([x, z]) => [x, z]), { height: 26 });

      // Howard University (west of Georgia Avenue, north of W Street): brick halls around a lawn, a tower hall
      E.area(poly([[-520, WST + 40], [-240, WST + 40], [-240, WST + 400], [-520, WST + 400]]), 'lawn', { y: -2.4 });
      const cam = [
        [[-740, WST + 60], [-540, WST + 60], [-540, WST + 130], [-740, WST + 130]], 28, '#8e5a44',
        [[-740, WST + 340], [-540, WST + 340], [-540, WST + 410], [-740, WST + 410]], 40, '#7d4d3b',
        [[-230, WST + 60], [-150, WST + 60], [-150, WST + 360], [-230, WST + 360]], 46, '#8a5a47',
        [[-520, WST + 300], [-420, WST + 300], [-420, WST + 380], [-520, WST + 380]], 60, '#9a6a52',
      ];
      const bl = [];
      for (let k = 0; k < cam.length; k += 3) bl.push({ poly: poly(cam[k]), height: cam[k + 1], color: cam[k + 2], style: 'civic', roof: 'hip', pitch: 0.3, roofColor: '#5a5048' });
      E.buildings(bl);
      // Freedmen's Hospital (north of W Street, east of Georgia): red brick wings with a central pavilion
      E.buildings([
        { poly: poly([[60, WST + 40], [420, WST + 40], [420, WST + 120], [60, WST + 120]]), height: 56, color: '#8a5240', style: 'apartment', roof: 'flat', base: { mat: 'stone', height: 14, color: '#cfc6ae' } },
        { poly: poly([[190, WST + 120], [290, WST + 120], [290, WST + 190], [190, WST + 190]]), height: 76, color: '#9a6048', style: 'civic', roof: 'hip', pitch: 0.4, roofColor: '#4d4640' },
        { poly: poly([[60, WST + 120], [120, WST + 120], [120, WST + 300], [60, WST + 300]]), height: 48, color: '#8a5240', style: 'apartment', roof: 'flat' },
        { poly: poly([[360, WST + 120], [420, WST + 120], [420, WST + 300], [360, WST + 300]]), height: 48, color: '#8a5240', style: 'apartment', roof: 'flat' },
      ]);
    }

    // infill of the remaining bare blocks (last, so it avoids everything drawn above)
    {
      const P = (e, n) => NU(e, n);
      const stadium = [[GEO - 40, -330], [FIFTH + 40, -330], [FIFTH + 40, WST + 40], [GEO - 40, WST + 40]].map(([e, n]) => P(e, n));
      const R = (e0, n0, e1, n1) => [[e0, n0], [e1, n0], [e1, n1], [e0, n1]].map(([e, n]) => P(e, n));
      const bands = [R(-1000, WST + 460, 1021, 1160), R(FIFTH + 60, -433, 1021, WST + 460), R(-1000, -433, GEO - 70, WST + 460), R(GEO - 70, -433, FIFTH + 60, -340)];
      if (!low) bands.forEach((poly, i) => E.infill(poly, { type: 'rowhouse', seed: 4 + i, era: 1961, avoid: [stadium] }));
    }

    // views
    {
      // press box and upper deck: stand between two roof columns
      const bet = (i) => colRa + colStep * Math.round((i - colRa) / colStep) + colStep / 2;
      const pb = fr(Math.round(bet(Math.round(0.5 * N1))), dk.d0(Math.round(0.5 * N1)) + 4, dk.h0(Math.round(0.5 * N1)) + 6);
      views.pressbox = { pos: [pb.x, pb.y, pb.z], look: [0, 0, -170], label: 'Press Box' };
      const iu = Math.round(bet(Math.round(0.6 * N1))), du = dk.d0(iu) + dk.dU(iu) * 0.6;
      const uf = fr(iu, du, dk.h0(iu) + 0.56 * dk.dU(iu) * 0.6 + 4.5);
      views.upper = { pos: [uf.x, uf.y, uf.z], look: [0, 0, -150], label: 'Upper Deck' };
    }
    { const d = NU(-1000, -450); views.district = { pos: [d[0], 780, d[1]], look: [0, 0, -120], label: 'Neighborhood', orbit: true }; }
    { const a = POL(8, 150), b = POL(31, 360); views.rf = { pos: [a[0], 30, a[1]], look: [b[0], 22, b[1]], label: 'Right Field Notch' }; }

    const km = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), lam('#ffffff'), KIT.length);
    KIT.forEach((m, i) => { km.setMatrixAt(i, m); km.setColorAt(i, KC[i]); });
    km.instanceMatrix.needsUpdate = true; km.instanceColor.needsUpdate = true; G.add(km);
  },
};
