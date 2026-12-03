// Detail module: Yankee Stadium (1923), the Bronx. FINAL CONFIGURATION: 1976-2008 (the 1974-75 rebuild; fence dimensions of 1988-2008).
// Units: feet. Home plate at the origin; centre field toward -z.
// FROM TEXT (Wikipedia, SABR): wall distances 318 LF line, 379 left, 399 left-centre ("Death Valley" after 1988), 408 centre,
//   385 right-centre, 353 right, 314 RF line; three decks (main, mezzanine, upper), 118 columns removed so the upper deck is a
//   cantilever with no posts, upper deck extended nine rows, field lowered about 7 ft; outfield bleachers of concrete, middle of
//   the bleachers blacked out as a batter's eye; the Yankee bullpen moved to left-centre (Monument Park beyond it); a white
//   concrete replica of the copper frieze on top of the bleacher wall, scoreboards and ad boards (kept blank here) below it;
//   the entrance rotunda at 161st Street and River Avenue; elevated 4 train on River Avenue behind the outfield.
// FROM PHOTOGRAPHS (refs/H-yankee-stadium-1923, photos 1, 4, 5, 7, 10): white precast facade with tall round-headed windows and
//   pilasters, rim with repeated fins and a cornice, plain "YANKEE STADIUM" letters on the upper facade over home plate, a wide
//   sloped roof lip on the upper deck with a white railing on its inner edge and light banks on it, the glass rotunda (three rings
//   of glazing), the frieze of arches with a pierced balustrade above the outfield board band, flagpoles along the frieze, the
//   green-black fence, the black batter's eye in centre, River Avenue under the steel viaduct of the 4 train (photo 5).
// FROM THE WIDE SHEET (wide.png as first traced at bearing 105 deg; since LEVEL 6 fix 2 the bearing is 75 and all surroundings are turned, see below from home plate to centre field; home plate = the infield of the
//   Heritage Field diamond at wide pixel 1084,890): the elevated line (heading 23 deg, ~600 ft behind centre field), the station
//   crossing, 161st Street on the left-field side, the Bronx County Courthouse block, the apartment rows north of the el, the rail
//   yard and parking behind first base, Macombs Dam Bridge with its approach, the Major Deegan, the Harlem River and its far bank,
//   the 2008 new stadium as simple massing across 161st Street. All surroundings are shifted by (150, 70) ft so the facade meets the
//   street edges of that time.
// ESTIMATED: bearing (105 deg: from the el line and the replica diamond, not from a source); bleacher depth, back-wall and frieze
//   heights (53 and 63 ft); deck depths and rake; rotunda size and position; light bank count and size; the wall height (7 ft); the
//   bullpen shapes; building heights and rows; the 2008 new-stadium massing; the position of the far river bank; the viaduct heights.
// BEARING FIX (level 6, second pass): bearing 75 (Baseball-Reference: first base side on East 157th St, third base side on Ruppert Place, 161st St
//   beyond left field; the old stadium was parallel to the new one, measured 75.1). Every surrounding point goes through P(), which now shifts
//   by (150, 70) and turns 30 deg clockwise about home plate (bowl, field and park parts unchanged); views district and riverAve were re-aimed.
//   Still estimated: home plate pixel (about 100 ft), no extra shift used (DX = DZ = 0); no explicit East 157th St / Ruppert Place roads exist.
// LEVEL 6: ballpark-name letters re-cut (14 cells of 8 ft centred on home plate, lit material); lamp faces use the lamp kind; flags and
//   letters no longer self-lit; neighbourhood styled (apartment rows, civic courthouse, garages, warehouse, retail box) with era 2008, cars in the
//   lots and light traffic on the main roads; River Avenue view moved from under the el to the kerb; Gate view re-aimed at letters and rotunda.
//   STILL ESTIMATED: bearing 105 (unverified; the shared table gives the new stadium 75.1, see REPORT.md), home plate position, retail box footprint.
const D2R = Math.PI / 180;
const WALL = [[-45, 318], [-40, 334], [-36, 350], [-28, 379], [-20, 399], [-11, 408], [0, 408], [9, 405], [14, 396], [20, 385], [27, 368], [33, 353], [39, 333], [45, 314]];
const SX = 150, SZ = 70;                                       // shift of the surroundings (old sheet frame, before the 30 deg turn)
const DX = 0, DZ = 0;                                          // extra shift after the turn (fit to the bowl)
const elZ = (x) => -876 + 0.1495 * (x + 1742);                 // elevated line, pre-shift sheet coordinates

export default {
  config() {
    const wall = WALL.map(([deg, r]) => ({ deg, r, h: 7 }));
    return {
      wall,
      bearing: 75,
      foulScale: 1,
      backstop: 80,
      lower: { depth: [[0, 52], [0.1, 68], [0.25, 86], [0.4, 92], [0.5, 94], [0.6, 92], [0.75, 86], [0.9, 68], [1, 52]], slope: 0.42, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: [[0, 6], [0.5, 10], [1, 6]], rise: 12, depth: [[0, 58], [0.15, 76], [0.3, 86], [0.5, 88], [0.7, 86], [0.85, 76], [1, 58]], slope: 0.56, extent: [0.01, 0.99] },
      outfield: { depth: 60, slope: 0.45, spans: [[-45, -31, 60, 0.45], [-17, -9, 60, 0.45], [9, 45, 60, 0.45]], eye: null },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#3b5a86', facade: '#d6d1c1', wall: '#22383f', cream: '#e4dfcf' },
    };
  },

  build(ctx) {
    const { THREE, G, parts, views, tools, dims, paths } = ctx;
    const low = ctx.lod === 'low';
    const { textTexture } = tools;
    const E = tools.env;
    const lam = ctx.lam;
    const basic = (c, extra = {}) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, ...extra });
    const MM = ctx.M, MT = ctx.MAT;
    const cream = MM[MT.CREAM], facade = MM[MT.FACADE];

    // ---------- helpers
    const tmp = new THREE.Object3D();
    const mat4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const inst = (geo, mat, mats) => {
      if (!mats.length) return null;
      const m = new THREE.InstancedMesh(geo, mat, mats.length);
      mats.forEach((mx, i) => m.setMatrixAt(i, mx)); m.instanceMatrix.needsUpdate = true; G.add(m); return m;
    };
    const cumLen = (p) => { const c = [0]; for (let i = 1; i < p.length; i++) c.push(c[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return c; };
    // sample a polyline (pts, outward normals nr) every `step` feet; returns {x, z, nx, nz, s, i}
    const sample = (pts, nr, step, off = 0) => {
      const c = cumLen(pts), out = []; let i = 0;
      for (let s = off; s <= c[c.length - 1] + 1e-6; s += step) {
        while (i < pts.length - 2 && c[i + 1] < s) i++;
        const f = Math.min(1, Math.max(0, (s - c[i]) / ((c[i + 1] - c[i]) || 1)));
        let nx = nr[i][0] + (nr[i + 1][0] - nr[i][0]) * f, nz = nr[i][1] + (nr[i + 1][1] - nr[i][1]) * f; const l = Math.hypot(nx, nz) || 1;
        out.push({ x: pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, z: pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, nx: nx / l, nz: nz / l, s, i, f });
      }
      return out;
    };
    const archGeo = (w, hRect, depth) => {
      const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(w / 2, hRect); sh.absarc(0, hRect, w / 2, 0, Math.PI, false); sh.lineTo(-w / 2, 0);
      return new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: low ? 4 : 8 });
    };
    const darkGlass = ctx.mat('glass', '#2a3a44');
    const white = ctx.mat('precast', '#e3ded0');

    // ======================================================================================================
    // 1. OUTFIELD BACK WALL, BOARD BAND, FRIEZE, BLACK EYE, BULLPENS
    // ======================================================================================================
    const Db = 64;                                        // back of the bleachers behind the fence (4 + depth 60)
    const [wp, wn, wd] = tools.span(-45, 45);
    ctx.add(tools.sweepSolid(wp, wn, () => [[Db, 0], [Db, 53], [Db + 3, 53], [Db + 3, 0]], [0, 1, 2, -1], 1), [lam('#2a3033'), cream, facade]);
    ctx.add(tools.sweepSolid(wp, wn, () => [[Db - 1, 53], [Db - 1, 63.5], [Db + 4, 63.5], [Db + 4, 53]], [0, 0, 0, -1], 0), [cream]);
    // blank ad / board panels on the inner face of the back wall (no text, no logos)
    const PANELS = [[-45, -39, '#d6d3c6'], [-39, -31, '#2d405a'], [-31, -24, '#2a2e30'], [-14, -9, '#6c4038'], [-9, 9, '#12161a'], [9, 17, '#d6d3c6'],
      [17, 25, '#3f5d48'], [25, 33, '#2d405a'], [33, 40, '#2a2e30'], [40, 45, '#d6d3c6']];
    for (const [a, b, col] of PANELS) {
      const [p, n] = tools.span(a, b);
      ctx.add(tools.sweepSolid(p, n, () => [[Db - 0.8, 38], [Db - 0.8, 52], [Db, 52], [Db, 38]], [0, 0, 0, -1], 0), [lam(col)]);
    }
    {  // the big scoreboard in left-centre: cream frame, blank black face, header band
      const [p, n] = tools.span(-24, -14);
      ctx.add(tools.sweepSolid(p, n, () => [[Db - 2.4, 36.5], [Db - 2.4, 52.6], [Db, 52.6], [Db, 36.5]], [0, 0, 0, -1], 0), [lam('#d9d4c2')]);
      ctx.add(tools.sweepSolid(p, n, () => [[Db - 2.6, 38.5], [Db - 2.6, 49.5], [Db - 1, 49.5], [Db - 1, 38.5]], [0, 0, 0, -1], 0), [lam('#0f1214')]);
    }
    {  // video / line-up board in right-centre: blank
      const [p, n] = tools.span(11, 19);
      ctx.add(tools.sweepSolid(p, n, () => [[Db - 2.4, 37], [Db - 2.4, 52.4], [Db, 52.4], [Db, 37]], [0, 0, 0, -1], 0), [lam('#cfcabb')]);
      ctx.add(tools.sweepSolid(p, n, () => [[Db - 2.6, 39], [Db - 2.6, 50], [Db - 1, 50], [Db - 1, 39]], [0, 0, 0, -1], 0), [lam('#14181b')]);
    }
    {  // black batter's eye: the blacked-out centre-field bleachers, rising from the fence to the back wall
      const [p, n] = tools.span(-9, 9);
      ctx.add(tools.sweepSolid(p, n, () => [[1.2, 0], [1.2, 8], [Db - 0.5, 38], [Db - 0.5, 0]], [0, 0, 0, -1], 0), [lam('#141719')]);
    }
    {  // bullpens in left-centre (Monument Park behind): two lawn-and-dirt pens set into the outfield, flat at field level
      const [p, n] = tools.span(-31, -17);
      const pos = [], idx = [];
      p.forEach((q, i) => { pos.push(q[0] + n[i][0] * 1.5, 0.06, q[1] + n[i][1] * 1.5, q[0] + n[i][0] * (Db - 0.5), 0.06, q[1] + n[i][1] * (Db - 0.5)); if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const pen = ctx.add(g, lam('#7e8a5c')); pen.userData.noCast = true;
      const mid = Math.floor(p.length / 2);
      for (const [a, b] of [[0, mid - 1], [mid + 1, p.length - 1]]) {   // dirt mounds
        const q = p[Math.floor((a + b) / 2)], nn = n[Math.floor((a + b) / 2)];
        const d = ctx.add(new THREE.CylinderGeometry(9, 9, 0.3, 16), lam('#9a8461')); d.position.set(q[0] + nn[0] * 30, 0.15, q[1] + nn[1] * 30);
      }
    }
    // frieze: arched recesses on the field face, pierced balustrade on top
    {
      const S = sample(wp, wn, 10.5);
      const ms = S.map((q) => mat4(q.x + q.nx * (Db - 1.05), 54.2, q.z + q.nz * (Db - 1.05), 1, 1, -1, Math.atan2(-q.nx, -q.nz)));
      inst(archGeo(7, 3.5, 0.5), lam('#55697a'), ms);
      const rp = wp.map((q, i) => [q[0] + wn[i][0] * (Db + 1.6), q[1] + wn[i][1] * (Db + 1.6)]);
      G.add(tools.rail(rp, () => 63.5, { height: 3.2, spacing: 2.4, color: '#e6e1d2', lod: ctx.lod }));
      // arched windows and pilasters on the street face of the outfield back wall
      const R = sample(wp, wn, 24, 6), ra = [], rp2 = [];
      R.forEach((q) => {
        const ry = Math.atan2(q.nx, q.nz);
        ra.push(mat4(q.x + q.nx * (Db + 3.1), 8, q.z + q.nz * (Db + 3.1), 1, 1, 1, ry));
        rp2.push(mat4(q.x + q.nx * (Db + 3.6) - q.nz * 12, 27, q.z + q.nz * (Db + 3.6) + q.nx * 12, 2.4, 54, 1.4, ry));
      });
      inst(archGeo(7.5, 12, 0.6), darkGlass, ra);
      inst(new THREE.BoxGeometry(1, 1, 1), white, rp2);
      // flagpoles along the frieze
      const F = sample(wp, wn, 70, 20), poles = [], flags = [], fc = [];
      F.forEach((q, k) => {
        poles.push(mat4(q.x + q.nx * (Db + 1.5), 63.5 + 13, q.z + q.nz * (Db + 1.5), 0.45, 26, 0.45));
        flags.push(mat4(q.x + q.nx * (Db + 1.5) + q.nz * 3.2, 63.5 + 22, q.z + q.nz * (Db + 1.5) - q.nx * 3.2, 6.4, 4, 1, Math.atan2(q.nx, q.nz)));
        fc.push(new THREE.Color(['#9c7a62', '#5b6f8a', '#cfc9b6', '#7b8a6a', '#a88f6a'][k % 5]));
      });
      inst(new THREE.CylinderGeometry(0.5, 0.5, 1, 6), lam('#cfcabb'), poles);
      const fm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), lam('#ffffff'), flags.length);
      flags.forEach((m, i) => { fm.setMatrixAt(i, m); fm.setColorAt(i, fc[i]); }); fm.instanceMatrix.needsUpdate = true; G.add(fm);
    }

    // ======================================================================================================
    // 2. GRANDSTAND: facade, windows, pilasters, cornice and fins, roof lip, lights, letters, rotunda
    // ======================================================================================================
    const { bPts, bN } = paths;
    const { i0, i1, deckAt } = dims;
    const N1 = bPts.length - 1;
    const uP = bPts.slice(i0, i1 + 1), uN = bN.slice(i0, i1 + 1);
    const dEnd = (g) => deckAt.dEnd(g), hTop = (g) => deckAt.hTop(g);
    const hasGeo = (g) => g >= i0 && g <= i1;
    const dEi = (i) => dEnd(i0 + i), hTi = (i) => hTop(i0 + i);
    {  // cornice band and rim
      ctx.add(tools.sweepSolid(uP, uN, (i) => [[dEi(i) - 1, hTi(i) - 4], [dEi(i) + 3.2, hTi(i) - 4], [dEi(i) + 3.2, hTi(i) + 3.5], [dEi(i) - 1, hTi(i) + 3.5]], [0, 0, 0, 0], 0), [cream]);
      // roof lip over the rear rows: sloped, with a white rail on the inner edge
      const roof = ctx.mat('metalRoof', '#8c9aa2', { scale: 2 });
      ctx.add(tools.sweepSolid(uP, uN, (i) => [[dEi(i) - 32, hTi(i) + 14], [dEi(i) + 3, hTi(i) + 7.5], [dEi(i) + 3, hTi(i) + 4.5], [dEi(i) - 32, hTi(i) + 11]], [0, 1, 2, 3], 0), [roof, cream, cream, cream]);
      const rp = uP.map((q, i) => [q[0] + uN[i][0] * (dEi(i) - 31.5), q[1] + uN[i][1] * (dEi(i) - 31.5)]);
      G.add(tools.rail(rp, (i) => hTi(i) + 14, { height: 3.4, spacing: 3.2, color: '#e8e3d4', lod: ctx.lod }));
    }
    {  // round-headed windows (two rows), pilasters and fins
      const step = 26, S = sample(uP, uN, step, 8);
      const aw = [], aw2 = [], pil = [], fin = [];
      S.forEach((q) => {
        const g = i0 + q.i + q.f, d = dEnd(Math.round(g)), h = hTop(Math.round(g)), ry = Math.atan2(q.nx, q.nz);
        aw.push(mat4(q.x + q.nx * (d + 0.1), 7, q.z + q.nz * (d + 0.1), 1, 1, 1, ry));
        aw2.push(mat4(q.x + q.nx * (d + 0.1), 46, q.z + q.nz * (d + 0.1), 0.7, 0.8, 1, ry));
        pil.push(mat4(q.x - q.nz * 13 * -1 + q.nx * (d + 0.5), (h - 4) / 2, q.z + q.nx * 13 * -1 + q.nz * (d + 0.5), 2.6, h - 4, 1.8, ry));
      });
      inst(archGeo(7.5, 12, 0.7), darkGlass, aw);
      inst(archGeo(7.5, 12, 0.7), darkGlass, aw2);
      inst(new THREE.BoxGeometry(1, 1, 1), white, pil);
      const F = sample(uP, uN, low ? 26 : 13, 3);
      F.forEach((q) => { const g = Math.round(i0 + q.i + q.f), d = dEnd(g), h = hTop(g); fin.push(mat4(q.x + q.nx * (d + 1.4), h - 8.5, q.z + q.nz * (d + 1.4), 2.2, 9, 4.6, Math.atan2(q.nx, q.nz))); });
      inst(new THREE.BoxGeometry(1, 1, 1), white, fin);
    }
    {  // plain ballpark name across the upper facade over home plate: 14 cells of 8 ft, centred on home plate
      const mid = Math.round(0.5 * N1), want = 112;
      let a = mid, b = mid, len = 0;
      while (len < want && (a > i0 + 1 || b < i1 - 1)) {
        if (a > i0 + 1) { len += Math.hypot(bPts[a][0] - bPts[a - 1][0], bPts[a][1] - bPts[a - 1][1]); a--; }
        if (b < i1 - 1) { len += Math.hypot(bPts[b + 1][0] - bPts[b][0], bPts[b + 1][1] - bPts[b][1]); b++; }
      }
      const P = bPts.slice(a, b + 1), cum = cumLen(P), L = cum[cum.length - 1];
      const tex = textTexture((g, w, h) => {
        g.clearRect(0, 0, w, h); g.fillStyle = '#3d5b8c'; g.font = `bold ${Math.round(h * 0.72)}px Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
        const word = 'YANKEE STADIUM'; const n = word.length;
        for (let k = 0; k < n; k++) if (word[k] !== ' ') g.fillText(word[k], (w * (k + 0.5)) / n, h * 0.54);
      }, 1792, 224);
      const pos = [], uv = [], idx = [];
      P.forEach((q, k) => {
        const g = a + k, d = dEnd(g) + 3.4, h = hTop(g), nx = bN[g][0], nz = bN[g][1], u = cum[k] / L;
        pos.push(q[0] + nx * d, h - 21, q[1] + nz * d, q[0] + nx * d, h - 7, q[1] + nz * d); uv.push(1 - u, 0, 1 - u, 1);
        if (k) { const o = (k - 1) * 2; idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
      });
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
      ctx.add(geo, lam('#ffffff', { map: tex, transparent: true, alphaTest: 0.35 }));
    }
    {  // light banks on the roof lip: two lattice masts and three rows of lamp panels per bank
      const KIT = [], KC = [], LAMP = [];
      const T = [0.05, 0.14, 0.24, 0.34, 0.45, 0.55, 0.66, 0.76, 0.86, 0.95];
      T.forEach((t) => {
        const g = Math.max(i0 + 1, Math.min(i1 - 1, Math.round(t * N1))), q = bPts[g], n = bN[g], d = dEnd(g) - 12, y0 = hTop(g) + 11, ry = Math.atan2(n[0], n[1]);
        const cx = q[0] + n[0] * d, cz = q[1] + n[1] * d, tx = n[1], tz = -n[0];
        for (const s of [-24, 24]) { KIT.push(mat4(cx + tx * s, y0 + 14, cz + tz * s, 1.5, 28, 1.5, ry)); KC.push(new THREE.Color('#7b7d78')); }
        for (let r = 0; r < 3; r++) { KIT.push(mat4(cx, y0 + 12 + r * 6.5, cz, 54, 4.6, 1.6, ry)); KC.push(new THREE.Color('#2d3234')); LAMP.push(mat4(cx + n[0] * 1.0, y0 + 12 + r * 6.5, cz + n[1] * 1.0, 50, 3.2, 0.3, ry)); }
        KIT.push(mat4(cx, y0 + 2.5, cz, 52, 1.2, 1.2, ry)); KC.push(new THREE.Color('#7b7d78'));
      });
      const km = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), lam('#ffffff'), KIT.length);
      KIT.forEach((m, i) => { km.setMatrixAt(i, m); km.setColorAt(i, KC[i]); }); km.instanceMatrix.needsUpdate = true; G.add(km);
      inst(new THREE.BoxGeometry(1, 1, 1), ctx.mat('lamp', '#e9e4c6'), LAMP);
    }
    // the rotunda at the gate on the third-base side: three rings of glazing, a dark entrance base, a flat roof
    let rot = null;
    {
      const g = Math.round(0.66 * N1), q = bPts[g], n = bN[g], d = dEnd(g) + 34;
      const cx = q[0] + n[0] * d, cz = q[1] + n[1] * d; rot = { x: cx, z: cz, nx: n[0], nz: n[1] };
      const R = 38;
      const body = ctx.add(new THREE.CylinderGeometry(R, R, 56, low ? 24 : 40), ctx.mat('precast', '#cfc9b8')); body.position.set(cx, 28, cz);
      for (const y of [16, 27, 38, 49]) { const r = ctx.add(new THREE.CylinderGeometry(R + 0.4, R + 0.4, 6, low ? 24 : 40, 1, true), darkGlass); r.position.set(cx, y, cz); }
      const base = ctx.add(new THREE.CylinderGeometry(R + 0.5, R + 0.5, 9, low ? 24 : 40), lam('#55524a')); base.position.set(cx, 4.5, cz);
      const cap = ctx.add(new THREE.CylinderGeometry(R + 2, R + 2, 2.2, low ? 24 : 40), cream); cap.position.set(cx, 57, cz);
    }

    // ======================================================================================================
    // 3. SURROUNDINGS (2008), from the wide sheet
    // ======================================================================================================
    // all surroundings were traced on the bearing-105 sheet: shift by (SX, SZ), then turn 30 deg clockwise about home plate (bearing 75)
    const RC = Math.cos(30 * D2R), RS = Math.sin(30 * D2R);
    const P = (x, z) => { const a = x + SX, b = z + SZ; return [a * RC - b * RS + DX, a * RS + b * RC + DZ]; };
    const PP = (a) => a.map(([x, z]) => P(x, z));
    E.ground(2500, { color: '#8b8b86' });
    E.config({ era: 2008, cars: 0.3, traffic: 0.15 });
    // elevated line along River Avenue (heading 23 deg), curving away to the north-east behind right field
    const elPre = [[-2500, elZ(-2500)], [-1200, elZ(-1200)], [0, elZ(0)], [300, elZ(300)], [546, -534], [700, -575], [850, -650], [1000, -760], [1150, -900]];
    const elPts = PP(elPre);
    E.road(elPts, 62, { sidewalk: 14, lanes: 3, traffic: 0.2 });
    E.rail(elPts, { tracks: 2, elevated: 34, color: '#2f4a41' });
    // 161st Street on the left-field side (south part) and north of the station
    E.road(PP([[-468, -564], [-550, -378], [-676, -110], [-778, 118], [-924, 388], [-1050, 640]]), 70, { sidewalk: 12, traffic: 0.2 });
    E.road(PP([[-500, -560], [-480, -1100], [-420, -1600], [-380, -2200]]), 74, { sidewalk: 12 });
    // rail yard behind first base, parking and a low building
    E.rail(PP([[-250, 760], [256, 388], [692, 180], [1064, -26], [1500, -200]]), { tracks: 3 });
    E.area(PP([[318, -470], [850, -380], [870, -230], [330, 90]]), 'parking', { cars: 0.85 });
    E.buildings([{ poly: PP([[350, 150], [692, -110], [764, 46], [422, 284]]), height: 32, style: 'warehouse' },
      { poly: PP([[-902, 470], [-634, 346], [-488, 594], [-758, 740]]), height: 46, style: 'garage' },
      { poly: PP([[-1606, -1124], [-1090, -1124], [-1090, -854], [-1606, -854]]), height: 40, style: 'garage' },
      { poly: PP([[940, -270], [1390, -270], [1390, 270], [940, 270]]), height: 48, style: 'retail' }]);
    // Macombs Dam Park: lawn west of 161st Street
    E.area(PP([[-1700, 150], [-1250, -150], [-1000, 120], [-1050, 420], [-1450, 520]]), 'lawn');
    if (!low) E.trees(PP([[-1500, 200], [-1400, 100], [-1300, 20], [-1200, 40], [-1150, 200], [-1300, 330], [-1450, 400], [-1100, 300], [-1250, 150]]), { kind: 'deciduous', size: 1, seed: 5 });
    // Major Deegan, Harlem River, far bank, bridge
    E.road(PP([[-2400, 1500], [-1172, 1216], [-282, 610], [300, 540], [1000, 470], [1700, 420], [2500, 380]]), 150, { sidewalk: 0, lanes: 8, traffic: 0.35 });
    E.rail(PP([[-2400, 1700], [-1100, 1330], [-300, 960], [400, 800], [1100, 690], [2000, 560]]), { tracks: 3 });
    E.area(PP([[-2600, 1850], [-1110, 1500], [-34, 1320], [900, 1080], [1520, 874], [2600, 700], [2600, 1130], [1520, 1200], [900, 1410], [-34, 1650], [-1110, 1830], [-2600, 2180]]), 'water');
    E.road(PP([[-2400, 2250], [-1100, 1880], [-34, 1690], [900, 1450], [1520, 1240], [2500, 1080]]), 100, { sidewalk: 0, lanes: 6 });
    E.viaduct(PP([[-778, 78], [-386, 554], [-282, 840]]), 46, (s) => Math.min(32, s * 0.09), { lanes: 4 });
    E.bridge(PP([[-282, 840], [8, 1720]]), { type: 'truss', width: 52, height: 32, trussHeight: 30, color: '#4f5a55' });
    // apartment rows north of the el, parks, Bronx County Courthouse
    {
      const U = [0.9893, 0.1452], NN = [0.1452, -0.9893], O = [0, elZ(0)];
      const at = (s, n) => P(O[0] + U[0] * s + NN[0] * n, O[1] + U[1] * s + NN[1] * n);
      const quad = (s0, s1, n0, n1) => [at(s0, n0), at(s1, n0), at(s1, n1), at(s0, n1)];
      let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      const cols = ['#9b7561', '#b19a7e', '#a58a70', '#8d6a58', '#bfae92', '#9a8a7a'];
      const list = [];
      const rows = [[60, 190, 55, 75], [270, 400, 60, 85], [470, 575, 70, 90], [1000, 1130, 70, 95], [1200, 1330, 60, 80], [1400, 1530, 60, 90]];
      const parks = [[-1500, -650, 520, 900], [100, 1050, 600, 960]];
      for (const [n0, n1, h0, h1] of rows) {
        for (let s = -2300; s < 1700;) {
          const w = 60 + rnd() * 70, gap = 12 + rnd() * 26; let skip = false;
          for (const [a, b, c, d] of parks) if (s + w > a && s < b && n1 > c && n0 < d) skip = true;
          if (n1 > 575 && n0 < 880 && s + w > -400 && s < -40) skip = true;      // courthouse block
          if (!skip && (low ? rnd() < 0.7 : true)) list.push({ poly: quad(s, s + w, n0, n1), height: h0 + rnd() * (h1 - h0), style: 'apartment', color: cols[Math.floor(rnd() * cols.length)], base: null });
          s += w + gap + (Math.floor(s / 420) !== Math.floor((s + w + gap) / 420) ? 40 : 0);
        }
      }
      E.buildings(list);
      for (const [a, b, c, d] of parks) E.area(quad(a, b, c, d), 'lawn');
      if (!low) E.trees(parks.flatMap(([a, b, c, d]) => { const r = []; for (let k = 0; k < 14; k++) r.push(at(a + 40 + rnd() * (b - a - 80), c + 30 + rnd() * (d - c - 60))); return r; }), { kind: 'deciduous', size: 1.2, seed: 9 });
      // cross streets
      for (const s of [-1620, -1200, -780, -380, 40, 440, 860, 1280]) E.road([at(s, 30), at(s, 1500)], 40, { sidewalk: 9 });
      E.buildings([{ poly: quad(-380, -60, 585, 880), height: 110, style: 'civic', color: '#cfc7b2', tiers: [[0.35, 0], [1, 30]] }]);       // Bronx County Courthouse
    }
    // the new stadium under construction across 161st Street (simple massing, 2008)
    {
      const cx = -1110, cz = -336, a = 380, b = 330, n = 16, list = [];
      for (let k = 0; k < n; k++) {
        const t0 = (k / n) * Math.PI * 2, t1 = ((k + 1) / n) * Math.PI * 2, f = 0.6;
        const pt = (t, r) => P(cx + a * r * Math.cos(t), cz + b * r * Math.sin(t));
        list.push({ poly: [pt(t0, 1), pt(t1, 1), pt(t1, f), pt(t0, f)], height: 88, mat: 'precast', color: '#c9c6ba', roof: 'flat' });
      }
      E.buildings(list);
    }
    // far bank: Manhattan housing towers
    E.buildings([[[-900, 1950], [-800, 1950], [-800, 2020], [-900, 2020]], [[-420, 2040], [-320, 2040], [-320, 2110], [-420, 2110]], [[100, 2120], [200, 2120], [200, 2190], [100, 2190]],
      [[560, 2000], [660, 2000], [660, 2070], [560, 2070]], [[1000, 1800], [1100, 1800], [1100, 1870], [1000, 1870]]].map((poly) => ({ poly: PP(poly), height: 190, style: 'apartment', color: '#a8846e' })));

    // ======================================================================================================
    // 4. VIEWS
    // ======================================================================================================
    {
      const gx = rot.x, gz = rot.z, ox = rot.nx, oz = rot.nz;
      {
        const g0 = Math.round(0.5 * N1), q0 = bPts[g0], n0 = bN[g0], d0 = dEnd(g0), h0 = hTop(g0);
        views.gate = { pos: [q0[0] + n0[0] * (d0 + 300) + n0[1] * 40, 30, q0[1] + n0[1] * (d0 + 300) - n0[0] * 40], look: [q0[0] + n0[0] * d0 - n0[1] * 55, h0 - 18, q0[1] + n0[1] * d0 + n0[0] * 55], label: 'Gate' };
      }
      views.district = { pos: [-700, 1150, 1300], look: [150, 0, -450], label: 'Neighborhood', orbit: true };
      const e0 = 180, pa = P(e0, elZ(e0) + 50), pb = P(e0 - 500, elZ(e0 - 500) + 6);
      views.riverAve = { pos: [pa[0], 7, pa[1]], look: [pb[0], 24, pb[1]], label: 'River Avenue' };
      views.frieze = { pos: [-70, 8, -70], look: [30, 46, -430], label: 'Frieze', walk: true };
    }
  },
};
