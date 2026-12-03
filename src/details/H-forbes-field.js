// Detail module: Forbes Field, Pittsburgh (Pirates 1909-1970). FINAL CONFIGURATION: 1970 (last season; closed after the 28 June 1970 game).
// Units: feet. Home plate = origin, center field = -z. Compass bearing home plate -> center field is about 85 degrees (east).
// FROM THE WIDE SHEET (wide.png today, home plate pixel 1100,925, bearing 85): the park sat in a wedge between Bouquet Street (runs
//  parallel to the right-field line, about 210 ft from the plate), Sennott Street (behind home and along the third-base side, about
//  185 ft from the plate, meeting Bouquet at the main-entrance corner) and Schenley Drive / the Forbes Avenue street arc beyond left,
//  center and right-center (the surviving brick wall segment stands on that arc). Rowhouse blocks of Oakland south-east of Bouquet
//  (grid parallel and perpendicular to Bouquet), Schenley Park and Panther Hollow north-east of the arc, Schenley Plaza (then a parking
//  lot), the Cathedral of Learning (-880,-500, about 535 ft) and the Carnegie Museum and Library (-420,-1190) up the hill to the
//  left-field side. Street lines are traced by eye from the sheet and are approximate (about 30 ft).
// FROM TEXT (Wikipedia, SABR): LF line 365, left-center 406, deepest left-center 457 (batting cage notch), straightaway center about 442,
//  deep right-center 436, right-center 375, RF line 300; left and center walls 12 ft brick with ivy (1946 on); RF wall 9.5 ft with a
//  28 ft screen; flagpole in play near the 457 mark; steel-and-concrete three-tier grandstand, buff terra cotta facade, red slate roof
//  on light-green steel, steel columns in the stands; double-deck stands in right and right-center field; light towers in left,
//  left-center and right-center that were not in play; hand-operated scoreboard in left field; capacity 35,000 (1960-70).
// FROM PHOTOGRAPHS (refs photo1-photo6, 1910s and 1963): arched ground-floor arcade and corner entrance block, tiered grandstand with a
//  long roof, tall lattice light towers, outfield wall in front of the stands, rowhouses beyond right field, trees of Schenley Park
//  and the ravine beyond center.
// ESTIMATED: deck depths and rake, roof heights, column spacing, facade rhythm and heights, exact corner positions of the wall between
//  the posted distances, tower positions and heights, scoreboard size and position, the LF bleachers and RF upper deck proportions,
//  building heights and footprints of the surroundings (Pittsburgh in 1970 is recreated in simple blocks), tree positions.
// LEVEL 6: RF back-wall arches and slits re-placed on the real facets and made smaller; light banks use the 'lamp' kind; ivy and
//  screen are lit materials; Sennott street trees moved to the outer sidewalk; 1970 era, cars, traffic, building styles (rowhouse
//  rows, apartment/office/retail/hotel/civic mix, civic museum), downtown infill west of Forbes Ave; Upper Deck view moved out from
//  under the roof; added a street-level Bouquet Street view. Bearing 85 kept (matches the street frame of the sheet). Still estimated:
//  heights, style choices per block, infill extent.
const D2R = Math.PI / 180;
const dA = [-0.645, 0.764], nA = [0.764, 0.645];                // street frame: a along Bouquet (toward behind home), b away from the park
const toXZ = (a, b) => [a * dA[0] + b * nA[0], a * dA[1] + b * nA[1]];
const toAB = (x, z) => [x * dA[0] + z * dA[1], x * nA[0] + z * nA[1]];

// Streets (model feet), traced from the wide sheet.
const BOUQUET = [[1100, -980], [806, -621], [526, -301], [326, -81], [106, 199], [46, 279], [-74, 369], [-250, 540], [-430, 760]];
const SENNOTT = [[46, 279], [-100, 155], [-250, 28], [-400, -100], [-520, -200], [-640, -260], [-714, -281]];
const FORBES = [[-1100, -60], [-954, -161], [-714, -281], [-474, -380], [-234, -450], [-54, -505], [46, -540], [86, -545]];
const SCHENLEY = [[-154, -881], [-134, -761], [-54, -640], [86, -560], [206, -480], [286, -361], [336, -161], [356, -131]];
// The ballpark lot (bounded by those streets)
const SITE = [[46, 279], [326, -81], [336, -161], [286, -361], [206, -480], [86, -545], [-54, -505], [-234, -450], [-474, -380], [-714, -281],
  [-520, -200], [-400, -100], [-250, 28], [-100, 155]];
const PARK = [[-300, -1150], [1000, -1150], [806, -621], [526, -301], [336, -161], [356, -131], [286, -361], [206, -480], [86, -560],
  [-54, -640], [-154, -881], [-300, -900]];

const rng = (seed) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

export default {
  config() {
    return {
      // 1970 wall: deg from center, r, height. The 457 notch is left-center; the wall steps in at right-center and runs to the 300 ft line.
      wall: [
        { deg: -45, r: 365, h: 12 }, { deg: -35, r: 390, h: 12 }, { deg: -27, r: 406, h: 12 }, { deg: -19, r: 434, h: 12 },
        { deg: -14, r: 457, h: 12 }, { deg: -6, r: 457, h: 12 }, { deg: 0, r: 442, h: 12 }, { deg: 8, r: 436, h: 12 },
        { deg: 16, r: 436, h: 12 }, { deg: 24, r: 408, h: 12 }, { deg: 29, r: 375, h: 12 }, { deg: 29.05, r: 375, h: 9.5 },
        { deg: 36, r: 372, h: 9.5 }, { deg: 45, r: 300, h: 9.5 },
      ],
      foulScale: 0.85,
      backstop: 62,
      lower: { depth: [[0, 40], [0.12, 62], [0.3, 70], [0.5, 80], [0.7, 70], [0.88, 62], [1, 40]], slope: 0.32, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: 8, rise: 18, depth: [[0, 40], [0.3, 52], [0.5, 58], [0.7, 52], [1, 40]], slope: 0.6, extent: [0.03, 0.97] },
      outfield: { depth: 60, slope: 0.4, spans: [[-45, -27, 48, 0.38], [16, 45, 84, 0.6]], eye: null },
      skip: { canopy: true, lights: true, scoreboard: true },
      colors: { seat: '#4d6b4f', facade: '#c6b48e', wall: '#7b4e3f', cream: '#d8cba8' },
    };
  },

  build(ctx) {
    const { THREE, G, parts, views, tools, dims, paths } = ctx;
    const { sweepSolid, clamp, insidePoly } = tools;
    const E = tools.env, low = ctx.lod === 'low', dk = dims.deckAt, N1 = dims.N1;
    const basic = (c, extra = {}) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, ...extra });
    ctx.remove(parts.lights); ctx.remove(parts.scoreboard); ctx.remove(parts.batterEye); ctx.remove(parts.canopy);
    const R = rng(1970);

    // ---------- helpers
    const tmp = new THREE.Object3D();
    const mat4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const inst = (geo, mat, mats) => {
      if (!mats.length) return null;
      const m = new THREE.InstancedMesh(geo, mat, mats.length);
      mats.forEach((mx, i) => m.setMatrixAt(i, mx)); m.instanceMatrix.needsUpdate = true; G.add(m); return m;
    };
    const KIT = [], KC = [];
    const kit = (m, col) => { KIT.push(m); KC.push(new THREE.Color(col)); };
    const kbox = (x0, x1, y0, y1, z0, z1, col) => kit(mat4((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0), col);
    const beam = (a, b, th) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), dir = B.clone().sub(A), len = dir.length();
      tmp.position.copy(A).add(B).multiplyScalar(0.5);
      tmp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      tmp.scale.set(th, len, th); tmp.updateMatrix(); const m = tmp.matrix.clone(); tmp.quaternion.identity(); return m;
    };
    // ribbon between two polylines of THREE.Vector3
    const ribbon = (P, Q) => {
      const pos = [];
      for (let i = 0; i < P.length - 1; i++) for (const p of [P[i], Q[i], Q[i + 1], P[i], Q[i + 1], P[i + 1]]) pos.push(p.x, p.y, p.z);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
    };
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const steelCol = '#7f9680', buff = '#cdbd97', slate = '#6c4a44', glassCol = '#222c30';
    const mBuff = ctx.mat('stone', buff), mSlate = ctx.mat('metalRoof', '#7a5149', { scale: 1.2 });
    const mUnder = ctx.lam('#4f5c52'), mFas = ctx.lam('#8aa088');
    const { bPts, bN } = paths;
    const dEndAt = (g) => Math.max(dk.dEnd(g), dk.dL(g));

    // ===================================================================================================
    // OUTER FACADE: buff terra cotta wall around the back of the grandstand, arcade arches, windows, entrance block at the
    // Bouquet / Sennott corner (behind home plate, the plate sits about 210 ft from Bouquet and 185 ft from Sennott)
    // ===================================================================================================
    const g0 = Math.round(0.02 * N1), g1 = Math.round(0.98 * N1);
    const fpts = [], fn = [], fgs = [];
    for (let g = g0; g <= g1; g++) {
      const d = dEndAt(g) + 4;
      fpts.push([bPts[g][0] + bN[g][0] * d, bPts[g][1] + bN[g][1] * d]); fn.push(bN[g]); fgs.push(g);
    }
    const FH = (g) => Math.max(dk.hTop(g), dk.lowTop(g)) + 10;
    ctx.add(sweepSolid(fpts, fn, (i) => { const h = FH(fgs[i]); return [[-4, 0], [0, 0], [0, h - 8], [1.4, h - 8], [1.4, h - 3], [2.4, h - 3], [2.4, h], [-4, h]]; },
      [-1, 0, 0, 0, 0, 0, 0, 0], 0), [mBuff]);
    {
      // cumulative arc length of the facade path
      const cum = [0]; for (let i = 1; i < fpts.length; i++) cum.push(cum[i - 1] + Math.hypot(fpts[i][0] - fpts[i - 1][0], fpts[i][1] - fpts[i - 1][1]));
      const L = cum[cum.length - 1];
      const at = (s) => { let i = 1; while (i < cum.length - 1 && cum[i] < s) i++; const f = clamp((s - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]), 0, 1);
        const a = fpts[i - 1], b = fpts[i]; let nx = fn[i - 1][0] * (1 - f) + fn[i][0] * f, nz = fn[i - 1][1] * (1 - f) + fn[i][1] * f; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
        return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, nx, nz, ry: Math.atan2(nx, nz), g: fgs[i] }; };
      const archG = (() => { const sh = new THREE.Shape(); sh.moveTo(-0.5, 0); sh.lineTo(0.5, 0); sh.lineTo(0.5, 0.55); sh.absarc(0, 0.55, 0.5, 0, Math.PI, false); sh.lineTo(-0.5, 0); return new THREE.ShapeGeometry(sh, low ? 4 : 8); })();
      const arcs = [], arcSur = [], wins = [], wins2 = [];
      const BAY = low ? 44 : 24, nb = Math.floor(L / BAY), step = L / nb;
      // entrance corner: nearest facade point to the Bouquet/Sennott corner
      let corner = { s: 0, d: 1e9 };
      for (let s = 0; s < L; s += 4) { const f = at(s); const d = Math.hypot(f.x - 60, f.z - 230); if (d < corner.d) corner = { s, d }; }
      for (let k = 0; k < nb; k++) {
        const s = (k + 0.5) * step, f = at(s), h = FH(f.g);
        if (Math.abs(s - corner.s) < 34) continue;
        arcs.push(mat4(f.x + f.nx * 0.2, 0, f.z + f.nz * 0.2, 13, 21, 1, f.ry));             // ground-floor arcade arch (dark opening)
        arcSur.push(mat4(f.x + f.nx * 0.1, -0.5, f.z + f.nz * 0.1, 16, 24, 1, f.ry));
        if (h > 30) wins.push(mat4(f.x + f.nx * 0.2, h * 0.42, f.z + f.nz * 0.2, 7, 9, 1, f.ry));
        if (h > 60 && !low) wins2.push(mat4(f.x + f.nx * 0.2, h * 0.74, f.z + f.nz * 0.2, 7, 9, 1, f.ry));
      }
      inst(archG, ctx.lam('#2b2f2c'), arcs);
      inst(archG, ctx.lam('#b9a982'), arcSur);
      const box = new THREE.BoxGeometry(1, 1, 0.6);
      inst(box, ctx.lam(glassCol), wins); inst(box, ctx.lam(glassCol), wins2);
      // corner entrance block: taller buff pavilion with a big arched portal and the plain ballpark name
      const f = at(corner.s), px = f.x + f.nx * 8, pz = f.z + f.nz * 8, H = FH(f.g) + 14;
      kit(mat4(px, H / 2, pz, 62, H, 22, f.ry), buff);
      kit(mat4(px, H + 2, pz, 66, 4, 26, f.ry), '#b9a982');
      kit(mat4(px, 12, pz + 0, 64, 2, 24, f.ry), '#b9a982');
      const fx = px + f.nx * 11.4, fz = pz + f.nz * 11.4;
      const porch = new THREE.Mesh(archG, ctx.lam('#1f2523')); porch.scale.set(24, 36, 1); porch.position.set(fx, 0, fz); porch.rotation.y = f.ry; G.add(porch);
      for (const sx of [-24, 24]) { const q = [fx + f.nz * sx, fz - f.nx * sx]; const sm = new THREE.Mesh(archG, ctx.lam('#1f2523')); sm.scale.set(10, 18, 1); sm.position.set(q[0], 0, q[1]); sm.rotation.y = f.ry; G.add(sm); }
      const tex = tools.textTexture((g, w, h) => {
        g.fillStyle = '#34423a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e6dab8'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 62px Georgia, serif';
        g.fillText('FORBES FIELD', w / 2, h / 2);
      }, 512, 96);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(50, 9.4), new THREE.MeshBasicMaterial({ map: tex }));
      sg.position.set(px + f.nx * 11.5, H - 10, pz + f.nz * 11.5); sg.rotation.y = f.ry; G.add(sg);
      views.gate = { pos: [px + f.nx * 150 + f.nz * 40, 20, pz + f.nz * 150 - f.nx * 40], look: [px, 40, pz], label: 'Gate' };
    }

    // ===================================================================================================
    // ROOF: red slate over the upper deck on light-green steel, with steel columns standing in the stands
    // ===================================================================================================
    {
      const [rp, rn, ra] = tools.cut(0.03, 0.97);
      const slab = [mSlate, mFas, mUnder];
      ctx.add(sweepSolid(rp, rn, (i) => {
        const g = ra + i, de = dEndAt(g) + 4, hb = dk.hTop(g) + 20, df = dk.d0(g) + 6, hf = dk.h0(g) + 26;
        return [[de, hb], [de, hb - 3], [df, hf - 3], [df, hf]];
      }, [1, 2, 1, 0], 1), slab);
      // front columns every ~26 ft and rafters
      const steps = low ? 3 : 1;
      for (let g = ra + 2; g < ra + rp.length - 1; g += 3 * steps) {
        const p = bPts[g], n = bN[g], df = dk.d0(g) + 4, hf = dk.h0(g) + 26, de = dEndAt(g) + 2, hb = dk.hTop(g) + 17;
        kit(beam([p[0] + n[0] * df, dk.h0(g) - 1, p[1] + n[1] * df], [p[0] + n[0] * df, hf - 3, p[1] + n[1] * df], 1.5), steelCol);
        if (!low) kit(beam([p[0] + n[0] * (dk.d0(g) + 8), hf - 6, p[1] + n[1] * (dk.d0(g) + 8)], [p[0] + n[0] * de, hb - 3, p[1] + n[1] * de], 0.8), steelCol);
        if (!low && (g - ra) % 6 === 2) {                       // second column row at the lower deck back (view-blocking posts)
          const dm = dk.dL(g) - 1; kit(beam([p[0] + n[0] * dm, dk.lowTop(g), p[1] + n[1] * dm], [p[0] + n[0] * dm, dk.h0(g) - 2, p[1] + n[1] * dm], 1.2), steelCol);
        }
      }
    }
    // right-field double-deck stands (roofed, 89 ft at the back per the text)
    {
      const [sp, sn, sd] = tools.span(18, 45);
      const wh = (i) => tools.wallH(ctx.spec, sd[i]);
      const D = 88, top = (i) => wh(i) + 3 + 0.6 * 84;
      ctx.add(sweepSolid(sp, sn, (i) => [[D + 3, top(i) + 26], [D + 3, top(i) + 23], [26, top(i) + 6], [26, top(i) + 9]], [1, 2, 1, 0], 1), [mSlate, mFas, mUnder]);
      ctx.add(sweepSolid(sp, sn, (i) => [[D, 0], [D + 1.5, 0], [D + 1.5, top(i) + 20], [D, top(i) + 20]], [0, 0, 0, 0], 0), [mBuff]);
      {
        // arches and windows sit on the actual facets of the swept back wall (vertices = wall point + normal * (D + 1.5))
        const arcs = [], wins = [], FO = D + 1.5;
        const Pf = sp.map((q, i) => [q[0] + sn[i][0] * FO, q[1] + sn[i][1] * FO]);
        for (let i = 1; i < Pf.length; i++) {
          const a = Pf[i - 1], b = Pf[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]), nb = Math.max(1, Math.round(len / (low ? 40 : 24)));
          let nx = b[1] - a[1], nz = -(b[0] - a[0]); const nl = Math.hypot(nx, nz) || 1; nx /= nl; nz /= nl;
          if (nx * sn[i][0] + nz * sn[i][1] < 0) { nx = -nx; nz = -nz; }
          const ry = Math.atan2(nx, nz);
          for (let k = 0; k < nb; k++) {
            const t = (k + 0.5) / nb, x = a[0] + (b[0] - a[0]) * t + nx * 0.25, z = a[1] + (b[1] - a[1]) * t + nz * 0.25, y = wh(i) + 3 + 0.6 * 84;
            arcs.push(mat4(x, 0, z, 10, 15, 1, ry)); wins.push(mat4(x, y * 0.58, z, 3.6, 5.2, 1, ry));
            if (!low) wins.push(mat4(x, y * 0.86, z, 3.6, 5, 1, ry));
          }
        }
        const ag = new THREE.ShapeGeometry((() => { const sh = new THREE.Shape(); sh.moveTo(-0.5, 0); sh.lineTo(0.5, 0); sh.lineTo(0.5, 0.55); sh.absarc(0, 0.55, 0.5, 0, Math.PI, false); sh.lineTo(-0.5, 0); return sh; })(), 6);
        inst(ag, ctx.lam('#2b2f2c'), arcs); inst(new THREE.BoxGeometry(1, 1, 0.5), ctx.lam(glassCol), wins);
      }
      for (let i = 1; i < sp.length; i++) for (let k = 0; k < 3; k++) {
        const a = sp[i - 1], b = sp[i], t = (k + 0.5) / 3, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, n = sn[i], dd = 28 + (D - 40) * 0.35;
        const wy = wh(i);
        if (!low || k === 1) kit(beam([x + n[0] * dd, wy + 0.6 * dd, z + n[1] * dd], [x + n[0] * dd, wy + 0.6 * dd + 26, z + n[1] * dd], 1.3), steelCol);
      }
    }
    // left-field bleachers: a low roof over the back rows
    {
      const [sp, sn, sd] = tools.span(-45, -27);
      const wh = (i) => tools.wallH(ctx.spec, sd[i]);
      ctx.add(sweepSolid(sp, sn, (i) => [[54, wh(i) + 3 + 0.38 * 48 + 14], [54, wh(i) + 3 + 0.38 * 48 + 12], [26, wh(i) + 3 + 0.38 * 26 + 12.5], [26, wh(i) + 3 + 0.38 * 26 + 14.5]], [1, 2, 1, 0], 1), [mSlate, mFas, mUnder]);
    }

    // ===================================================================================================
    // OUTFIELD: ivy on the brick wall, the RF screen, the flagpole in play, the LF scoreboard
    // ===================================================================================================
    {
      const wp = paths.wallPts, wn = paths.wallN, wd = paths.wallDeg;
      const ia = wd.findIndex((d) => d >= -45 - 1e-6), ib = wd.findIndex((d) => d >= 29 - 1e-6);
      const P = [], Q = [];
      for (let i = ia; i <= ib; i++) { P.push(V(wp[i][0] - wn[i][0] * 0.25, 0, wp[i][1] - wn[i][1] * 0.25)); Q.push(V(wp[i][0] - wn[i][0] * 0.25, 4.6, wp[i][1] - wn[i][1] * 0.25)); }
      const ivy = ctx.add(ribbon(P, Q), ctx.lam('#486b3c')); ivy.userData.noCast = true;
      // right-field screen: 28 ft above the 9.5 ft wall from the right-center corner to the line
      const ic = wd.findIndex((d) => d >= 29.05 - 1e-6), ie = wd.length - 1;
      const A = [], B = [];
      for (let i = ic; i <= ie; i++) { A.push(V(wp[i][0] - wn[i][0] * 0.3, 9.5, wp[i][1] - wn[i][1] * 0.3)); B.push(V(wp[i][0] - wn[i][0] * 0.3, 37.5, wp[i][1] - wn[i][1] * 0.3)); }
      ctx.add(ribbon(A, B), ctx.lam('#39463c', { transparent: true, opacity: 0.28, depthWrite: false }));
      for (let i = 0; i < A.length - 1; i++) {
        const n = Math.max(1, Math.round(A[i].distanceTo(A[i + 1]) / 22));
        for (let k = 0; k <= n; k++) { const t = k / n; const x = A[i].x + (A[i + 1].x - A[i].x) * t, z = A[i].z + (A[i + 1].z - A[i].z) * t; kit(beam([x, 9.5, z], [x, 37.5, z], 0.7), '#59655a'); }
      }
      // flagpole in play near the 457 mark
      const fp = tools.wallAt(-12, V(), 0); const fx = fp.x * 0.972, fz = fp.z * 0.972;
      kit(beam([fx, 0, fz], [fx, 62, fz], 0.55), '#d9d3c0');
      // scoreboard in left field: a green-black blank board on posts above the wall at -36 deg
      const sp = tools.wallAt(-36, V(), 0), lx = sp.x * 0.985, lz = sp.z * 0.985, ry = Math.atan2(-lx, -lz);
      const sb = (u, y, w, sx, sy, sz, col) => kit(mat4(lx + Math.cos(ry) * u + Math.sin(ry) * w, y, lz - Math.sin(ry) * u + Math.cos(ry) * w, sx, sy, sz, ry), col);
      sb(0, 27, 0, 64, 30, 3, '#27342d'); sb(0, 27, 1.7, 58, 24, 0.6, '#1d2823'); sb(0, 43.5, 0, 66, 2, 4, '#3d4a42');
      for (const u of [-28, 0, 28]) sb(u, 6, -1, 2, 24, 2, steelCol);
    }

    // ===================================================================================================
    // LIGHT TOWERS: lattice masts with lamp banks (left, left-center, right-center, plus the grandstand roof)
    // ===================================================================================================
    {
      const lampMat = ctx.mat('lamp', '#f1e6bd');
      const lamps = [];
      const roofT = (t) => { const g = Math.round(t * N1), d = dEndAt(g) - 6; const p = bPts[g], n = bN[g]; return [p[0] + n[0] * d, p[1] + n[1] * d, dk.hTop(g) + 18]; };
      const list = [roofT(0.15), roofT(0.35), roofT(0.65), roofT(0.85)];
      for (const deg of [-40, -22, 22]) { const w = tools.wallAt(deg, V(), 0); const k = 1 + 16 / Math.hypot(w.x, w.z); list.push([w.x * k, w.z * k, 0]); }
      { const w = tools.wallAt(42, V(), 0); const k = 1 + 40 / Math.hypot(w.x, w.z); list.push([w.x * k, w.z * k, 0]); }
      for (const [lx, lz, y0] of list) {
        const H = 92 + (y0 ? 0 : 20), s = 3.6, ry = Math.atan2(-lx, -lz), ux = Math.cos(ry), uz = -Math.sin(ry), nx = Math.sin(ry), nz = Math.cos(ry);
        for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) kit(beam([lx + dx * s, y0, lz + dz * s], [lx + dx * 1.2, y0 + H, lz + dz * 1.2], 0.9), steelCol);
        if (!low) for (let q = 1; q < 6; q++) { const y = y0 + q * H / 6, w = s - (s - 1.2) * q / 6; kit(mat4(lx, y, lz, w * 2, 0.7, 0.7), steelCol); kit(mat4(lx, y, lz, 0.7, 0.7, w * 2), steelCol); }
        kit(mat4(lx, y0 + H + 6, lz, 36, 18, 2.4, ry), '#4d5a50');                              // lamp bank frame
        lamps.push(mat4(lx + nx * 1.6, y0 + H + 6, lz + nz * 1.6, 33, 15, 0.8, ry));
        void ux; void uz;
      }
      inst(new THREE.BoxGeometry(1, 1, 1), lampMat, lamps);
    }

    // flush the box kit (one draw call)
    {
      const km = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), ctx.lam('#ffffff'), KIT.length);
      KIT.forEach((m, i) => { km.setMatrixAt(i, m); km.setColorAt(i, KC[i]); });
      km.instanceMatrix.needsUpdate = true; km.instanceColor.needsUpdate = true; G.add(km);
    }

    // ===================================================================================================
    // SURROUNDINGS (1970): Bouquet and Sennott streets, Schenley Drive, Oakland rowhouses, Schenley Park, the Cathedral of Learning
    // ===================================================================================================
    {
      E.ground(2500);
      E.config({ era: 1970, cars: 0.5, traffic: 0.12 });
      E.area(SITE, 'sidewalk', { y: -2.4, color: '#8c8777' });
      E.area(PARK, 'lawn', { y: -2.35 });
      E.road(BOUQUET, 38, { sidewalk: 10, lanes: 2, traffic: 0.2 });
      E.road(SENNOTT, 32, { sidewalk: 10, lanes: 2 });
      E.road(FORBES, 38, { sidewalk: 10, lanes: 2, traffic: 0.2 });
      E.road(SCHENLEY, 30, { sidewalk: 6, lanes: 2 });
      // Schenley Plaza (a parking lot in 1970) and its street
      const rot = (cx, cz, w, h, ang) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, z]) => [cx + x * Math.cos(ang) - z * Math.sin(ang), cz + x * Math.sin(ang) + z * Math.cos(ang)]);
      const FA = Math.atan2(dA[0], dA[1]) * -1 + Math.PI;     // frame angle (rotates local x onto nA direction)
      const frameAng = Math.atan2(nA[1], nA[0]);
      void FA;
      E.area(rot(-300, -700, 300, 230, frameAng), 'parking', { cars: 0.8 });
      // Cathedral of Learning: stone base, stepped tower, spire (about 535 ft)
      const cx = -880, cz = -500;
      const cb = [
        [200, 110, 100, 0], [110, 90, 230, 0], [80, 66, 380, 0], [58, 52, 470, 0],
      ];
      for (const [w, h, ht] of cb.map((c) => [c[0], c[1], c[2]])) E.building(rot(cx, cz, w, h, frameAng), ht, { mat: 'stone', color: '#a39a84', floor: 14 });
      E.building(rot(cx, cz, 44, 40, frameAng), 500, { mat: 'stone', color: '#a39a84', roof: 'hip', pitch: 1.5, roofColor: '#7d776a', roofMat: 'metalRoof' });
      // Carnegie Museum and Library
      E.building(rot(-430, -1190, 520, 300, frameAng), 70, { style: 'civic', color: '#b3a88f' });
      E.building(rot(-120, -1020, 240, 150, frameAng), 56, { style: 'civic', color: '#a99f86' });

      // ---- Schenley Park trees
      if (!low) {
        const pts = []; const tries = 520;
        for (let k = 0; k < tries && pts.length < 260; k++) {
          const x = -300 + 1300 * R(), z = -1150 + 700 * R();
          if (insidePoly(PARK, x, z) && Math.hypot(x, z) < 1500 && !insidePoly(SITE, x, z)) pts.push([x, z]);
        }
        E.trees(pts, { kind: 'deciduous', size: 40, seed: 7 });
        const pl = []; for (let k = 0; k < 4; k++) pl.push([-70 + 100 * k, -300 + 0]);
        // street trees on the outer sidewalk of Sennott Street (away from the park)
        const side = SENNOTT.map(([x, z], i) => { const a = SENNOTT[Math.max(0, i - 1)], b = SENNOTT[Math.min(SENNOTT.length - 1, i + 1)];
          let nx = -(b[1] - a[1]), nz = b[0] - a[0]; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; if (nx * x + nz * z < 0) { nx = -nx; nz = -nz; }
          return [x + nx * 21, z + nz * 21]; });
        E.treeRow(side, 42, { size: 30, seed: 11 });
      }

      // ---- Oakland blocks in the street frame: rowhouses south-east of Bouquet, larger blocks toward Forbes Avenue
      const roads = [BOUQUET, SENNOTT, FORBES, SCHENLEY];
      const dseg = (px, pz, a, b) => { const vx = b[0] - a[0], vz = b[1] - a[1], t = clamp(((px - a[0]) * vx + (pz - a[1]) * vz) / (vx * vx + vz * vz), 0, 1); return Math.hypot(px - a[0] - vx * t, pz - a[1] - vz * t); };
      const nearRoad = (x, z, m) => roads.some((r) => { for (let i = 0; i < r.length - 1; i++) if (dseg(x, z, r[i], r[i + 1]) < m) return true; return false; });
      const quad = (a0, a1, b0, b1) => [toXZ(a0, b0), toXZ(a1, b0), toXZ(a1, b1), toXZ(a0, b1)];
      const free = (poly, margin) => poly.every(([x, z]) => Math.hypot(x, z) < 2300 && !insidePoly(SITE, x, z) && !insidePoly(PARK, x, z) && !nearRoad(x, z, margin))
        && !(Math.hypot(poly[0][0] + 880, poly[0][1] + 500) < 200);
      const BR = ['#9a6b55', '#8a5f4d', '#a4785f', '#7f5a4a', '#b08a6a', '#93654f'];
      const UR = ['#b7a98d', '#a69a84', '#9a8f7c', '#8f8a7e', '#b09a7d', '#7e7468'];
      const list = [];
      const GA = 320, GB = 170, ST = ['apartment', 'office', 'apartment', 'retail', 'hotel', 'civic'];
      for (let ai = -3; ai <= 6; ai++) {
        const a0 = ai * GA - 160;
        for (let bi = -8; bi <= 12; bi++) {
          const bs = 215 + bi * GB;
          const ctrA = a0 + GA / 2, ctrB = bs + GB / 2, ctrP = toXZ(ctrA, ctrB);
          const dist = Math.hypot(ctrP[0], ctrP[1]);
          if (dist > 2250) continue;
          const urban = a0 + GA / 2 > 250;
          if (urban) {
            if ((ai + bi) % 2 && dist > 1300) continue;
            const q = quad(a0 + 24, a0 + GA - 24, bs + 26, bs + GB - 26);
            if (bi < 0 || !free(q, 62)) continue;
            const h = 50 + Math.floor(R() * 8) * 14;
            list.push({ poly: q, height: h, style: ST[Math.floor(R() * ST.length)] });
          } else if (bs > 230 && ctrA < 250) {
            if (low && dist > 1500) continue;
            for (let r = 0; r < 2; r++) for (let sgm = 0; sgm < 2; sgm++) {
              const aa = a0 + 22 + sgm * 138, bb = bs + 28 + r * 62;
              const q = quad(aa, aa + 132, bb, bb + 52);
              if (!free(q, 60)) continue;
              list.push({ poly: q, height: 33 + Math.floor(R() * 2) * 11, style: 'rowhouse' });
            }
          }
        }
      }
      E.buildings(list);
      void BR; void UR;
      // street grid of the rowhouse district (parallel and cross streets)
      const gridRoads = [];
      for (let bi = 1; bi <= 11; bi++) gridRoads.push([toXZ(-1000, 215 + bi * GB), toXZ(250, 215 + bi * GB)]);
      for (let ai = -3; ai <= 0; ai++) gridRoads.push([toXZ(ai * GA - 160, 215), toXZ(ai * GA - 160, 215 + 11 * GB)]);
      for (let bi = -8; bi <= 12; bi++) gridRoads.push([toXZ(250, 215 + bi * GB), toXZ(1700, 215 + bi * GB)]);
      for (let ai = 1; ai <= 5; ai++) gridRoads.push([toXZ(ai * GA - 160, -1200), toXZ(ai * GA - 160, 2000)]);
      gridRoads.forEach((p) => { const mid = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2]; if (Math.hypot(mid[0], mid[1]) < 2400) E.road(p.map(([x, z]) => [clamp(x, -2400, 2400), clamp(z, -2400, 2400)]), 30, { sidewalk: 7, lanes: 2 }); });
    }

    if (!low) E.infill([[-1500, 330], [-700, 330], [-700, 1050], [-1500, 1050]], { type: 'downtown', seed: 3, era: 1970, avoid: [SITE, PARK] });

    // ---------- views
    views.district = { pos: [-380, 1150, 1150], look: [-50, 0, -250], label: 'Neighborhood', orbit: true };
    { const g = Math.round(0.62 * N1), p = bPts[g], n = bN[g];
      views.upper = { pos: [p[0] + n[0] * (dk.d0(g) - 3), dk.h0(g) + 6.5, p[1] + n[1] * (dk.d0(g) - 3)], look: [0, 10, -150], label: 'Upper Deck' }; }
    views.street = { pos: [-120, 7, 404], look: [260, 30, -10], label: 'Bouquet Street' };
    views.hollow = { pos: [520, 60, -640], look: [-40, 35, -330], label: 'Panther Hollow', orbit: true };
    views.cathedral = { pos: [560, 230, 420], look: [-760, 170, -440], label: 'Cathedral of Learning', orbit: true };
  },
};
