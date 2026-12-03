// Detail module: Shea Stadium, Flushing, Queens (Mets 1964-2008). Units: feet. FINAL CONFIGURATION: 2008 (last season; blue-painted
// exterior with open ramp bays, three-quarter-circle bowl, fences 338/358/371/396/410/396/371/358/338).
//
// FROM THE WIDE SHEET (wide_survey.png, home plate at wide.png pixel 1104,953 (2400x1800 frame), compass bearing to center field 80 deg):
//  - Bowl and home plate were placed from the oval ring-road remnant in Lot B and the Roosevelt Avenue viaduct (the elevated 7 line):
//    viaduct line from (110,-2000) through (550,0) to (860,1500); Citi Field bowl centre about (-500,-900) (left-field side), rotunda (30,-710);
//    Corona Yard sheds and tracks east of the viaduct; Willets Point shop blocks north-west of Citi Field; Corona rows to the south;
//    highway interchange (Grand Central Parkway, Van Wyck) at x = -1000..-1300 and the horizontal parkway/boulevard at z = 900..1100;
//    Flushing Bay beyond the parkways at x < -1900 (compass north is toward -x).
// FROM PHOTOGRAPHS: blue painted facade with open ramp bays in tall clusters between solid blue panels, white slab edges, 6 levels, blue band
//  with plain "SHEA STADIUM" lettering behind home, angled roof-edge fins with a lamp row (photos 4-6); dark navy outfield wall with a tall
//  blue backdrop panel, bullpens in the corners, right-field scoreboard beyond the fence, orange/red seats (photos 8-11); fence diagram (12).
// FROM TEXT: posted distances 338/358/371/396/410, wall about 8 ft (padded), capacity ~57,400, four seating levels (field, loge, mezzanine,
//  upper), upper deck among the highest in MLB, lamps along the upper rim instead of tall towers (plus masts at the outfield ends),
//  scoreboard 86 x 175 ft (right field, skyline cap), grandstand about two thirds of a circle, Home Run Apple in a hat.
// ESTIMATED: field axis bearing and exact home-plate pixel (+-100 ft), the wall corner angles, deck depth tables (four levels merged into
//  two decks), facade pattern rhythm, heights (rim 108 ft), Citi Field as a ring of blank segments, all surrounding buildings (massing only),
//  parking lot outlines. Not built: Unisphere (about 3,800 ft away), LaGuardia runways (beyond 2,500 ft), people, signs, logos.
//
// LEVEL 6: seats banded by height (orange field, blue loge, green mezzanine, red upper; colours estimated from photos of the 2008 park);
//  ramp bays now hold sloped ramp runs and a lighter back wall; lamp banks (rim and masts) use the 'lamp' kind; surroundings use styles
//  (industrial/warehouse/garage for Willets Point and Corona Yard, apartment/rowhouse for Corona), era 2008, game-day cars only in the
//  lots outside the bowl, light traffic, generic industrial infill (estimated) west and east; view 'bay' now shows Flushing Bay.
//  Still estimated: seat band heights, ramp geometry, infill extents, lot outlines.
const D2R = Math.PI / 180;

export default {
  config() {
    // Fence corners from the diagram: 338 at the lines, 358 at +-36, 371, 396, 410 at center.
    const R = [[-45, 338], [-40.5, 346], [-36, 358], [-28, 371], [-14, 396], [0, 410], [14, 396], [28, 371], [36, 358], [40.5, 346], [45, 338]];
    const TS = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];
    const DL = [48, 66, 90, 106, 113, 116, 113, 106, 90, 66, 48];            // lower (field level + loge) depth along the bowl
    const SL = 0.36, OVH = 8, RISE = 16, SU = 0.62, TOP = 104;               // upper (mezzanine + upper) slope; top level height
    const rows = TS.map((t, k) => { const d0 = DL[k] - OVH, h0 = 3.5 + SL * d0 + RISE; return { t, d0, dL: DL[k], dU: (TOP - h0) / SU }; });
    return {
      wall: R.map(([deg, r]) => ({ deg, r, h: 8 })),
      foulScale: 1.12,
      backstop: 60,
      lower: { depth: rows.map((r) => [r.t, r.dL]), slope: SL, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: OVH, rise: RISE, depth: rows.map((r) => [r.t, r.dU]), slope: SU, extent: [0.02, 0.98] },
      outfield: { depth: 40, slope: 0.4, spans: [], eye: [-16, 14], eyeHeight: 30, eyeDepth: 8 },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#ffffff', facade: '#2f4a80', wall: '#1f2d4d', cream: '#d9d3c0' },
    };
  },

  build(ctx) {
    const { THREE, G, tools, paths, dims, parts, views } = ctx;
    const { bPts, bN } = paths;
    const low = ctx.lod === 'low';
    const E = tools.env;
    const N1 = dims.N1, dA = dims.deckAt;

    // ---------- helpers: vertex-coloured accumulators (one draw call each)
    const acc = () => ({ p: [], c: [] });
    const col = new THREE.Color();
    const tri = (A, a, b, c, color) => { col.set(color); for (const q of [a, b, c]) { A.p.push(q[0], q[1], q[2]); A.c.push(col.r, col.g, col.b); } };
    const quad = (A, a, b, c, d, color) => { tri(A, a, b, c, color); tri(A, a, c, d, color); };
    const flush = (A, mat) => {
      if (!A.p.length) return null;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(A.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(A.c, 3));
      g.computeVertexNormals(); return ctx.add(g, mat);
    };
    const box = (A, cx, y0, cz, sx, sy, sz, ry, color) => {          // axis box rotated about y, no bottom face
      const c = Math.cos(ry), s = Math.sin(ry), P = (lx, lz) => [cx + lx * c + lz * s, cz - lx * s + lz * c];
      const h = [[-sx / 2, -sz / 2], [sx / 2, -sz / 2], [sx / 2, sz / 2], [-sx / 2, sz / 2]].map(([a, b]) => P(a, b));
      for (let k = 0; k < 4; k++) { const a = h[k], b = h[(k + 1) % 4]; quad(A, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y0 + sy, b[1]], [a[0], y0 + sy, a[1]], color); }
      quad(A, [h[0][0], y0 + sy, h[0][1]], [h[1][0], y0 + sy, h[1][1]], [h[2][0], y0 + sy, h[2][1]], [h[3][0], y0 + sy, h[3][1]], color);
    };
    const dbl = (c, extra) => new THREE.MeshStandardMaterial(Object.assign({ color: c, vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }, extra));
    const tmp = new THREE.Object3D();

    // ======================================================================================================
    // 1. EXTERIOR: painted blue facade, open ramp bays, roof-edge fins and lamp row
    // ======================================================================================================
    const YR = 108;                                                  // rim height of the facade
    const offAt = (i) => dA.dEnd(i) + 28;
    const F = bPts.map((q, i) => [q[0] + bN[i][0] * offAt(i), q[1] + bN[i][1] * offAt(i)]);
    const Fo = (i, d) => [F[i][0] + bN[i][0] * d, F[i][1] + bN[i][1] * d];         // offset from the facade line (outward +)
    const S = [0]; for (let i = 1; i <= N1; i++) S.push(S[i - 1] + Math.hypot(F[i][0] - F[i - 1][0], F[i][1] - F[i - 1][1]));
    const sHome = S[Math.round(N1 / 2)];
    const BLUE = '#4f72b6', BLUE2 = '#3e5d9a', WHITE = '#dedacb', DARK = '#8d9096', GREY = '#7d8590', RAMP = '#b8b3a4';
    const isRamp = (s) => { const u = Math.abs(s - sHome); if (u < 55) return false; return ((u - 55) % 200) < 110; };
    const AF = acc(), AC = acc(), AL = acc();
    const LV = [8, 25, 42, 59, 76, 92];
    // the sample step along the path is small; classify each segment by its mid distance
    for (let i = 0; i < N1; i++) {
      const sm = (S[i] + S[i + 1]) / 2, A0 = F[i], B0 = F[i + 1];
      if (isRamp(sm)) {
        const a = Fo(i, -11), b = Fo(i + 1, -11);
        quad(AF, [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 92, b[1]], [a[0], 92, a[1]], DARK);            // dark depth behind the ramps
        for (const y of LV) {
          quad(AC, [A0[0], y, A0[1]], [B0[0], y, B0[1]], [B0[0], y + 2.4, B0[1]], [A0[0], y + 2.4, A0[1]], WHITE);   // slab edge
          const a2 = Fo(i, -13), b2 = Fo(i + 1, -13);
          quad(AC, [a2[0], y + 2.4, a2[1]], [b2[0], y + 2.4, b2[1]], [B0[0], y + 2.4, B0[1]], [A0[0], y + 2.4, A0[1]], '#aaa79d');
        }
        // sloped ramp runs between the slabs, alternating direction by level
        const tb = (u) => Math.min(1, Math.max(0, ((Math.abs(u - sHome) - 55) % 200) / 110));
        const t0 = tb(S[i]), t1 = tb(S[i + 1]), r0 = Fo(i, -3), r1 = Fo(i + 1, -3), r2 = Fo(i, -10), r3 = Fo(i + 1, -10);
        LV.forEach((y, k) => {
          if (k > 4) return;
          const up = k % 2 ? 1 : 0, ya = y + 2.4 + 14.6 * (up ? 1 - t0 : t0), yb = y + 2.4 + 14.6 * (up ? 1 - t1 : t1);
          quad(AC, [r0[0], ya, r0[1]], [r1[0], yb, r1[1]], [r3[0], yb, r3[1]], [r2[0], ya, r2[1]], RAMP);
        });
        quad(AF, [A0[0], 0, A0[1]], [B0[0], 0, B0[1]], [B0[0], 2.2, B0[1]], [A0[0], 2.2, A0[1]], BLUE2);
        quad(AF, [A0[0], 92, A0[1]], [B0[0], 92, B0[1]], [B0[0], YR, B0[1]], [A0[0], YR, A0[1]], BLUE);   // blue band above the bays
      } else {
        quad(AF, [A0[0], 0, A0[1]], [B0[0], 0, B0[1]], [B0[0], YR, B0[1]], [A0[0], YR, A0[1]], BLUE);
        quad(AF, [A0[0], 0, A0[1]], [B0[0], 0, B0[1]], [B0[0], 7, B0[1]], [A0[0], 7, A0[1]], BLUE2);
      }
      // roof deck joining the facade to the upper-deck back, with a slim fascia top
      const a3 = Fo(i, -30), b3 = Fo(i + 1, -30);
      quad(AF, [a3[0], YR, a3[1]], [b3[0], YR, b3[1]], [B0[0], YR, B0[1]], [A0[0], YR, A0[1]], '#566074');
    }
    // columns in the ramp bays (every ~21 ft) and ramp-run edges
    for (let s = 6; s < S[N1]; s += 21) {
      if (!isRamp(s)) continue;
      let i = 0; while (i < N1 - 1 && S[i + 1] < s) i++;
      const f = (s - S[i]) / (S[i + 1] - S[i] || 1), x = F[i][0] + (F[i + 1][0] - F[i][0]) * f, z = F[i][1] + (F[i + 1][1] - F[i][1]) * f;
      const ry = Math.atan2(F[i + 1][0] - F[i][0], F[i + 1][1] - F[i][1]) - Math.PI / 2;
      if (!(low && Math.round(s / 21) % 2)) box(AC, x, 0, z, 1.8, 92, 1.8, ry, '#cfcabb');
    }
    // end caps of the grandstand: facade returns to the bowl
    for (const i of [0, N1]) {
      const a = [bPts[i][0] + bN[i][0] * dA.dL(i), bPts[i][1] + bN[i][1] * dA.dL(i)];
      quad(AF, [a[0], 0, a[1]], [F[i][0], 0, F[i][1]], [F[i][0], YR, F[i][1]], [a[0], dA.hTop(i) + 2, a[1]], BLUE2);
    }
    // roof-edge fins and the lamp row (every ~22 ft): inward-leaning struts up to a dark rail
    for (let s = 4; s < S[N1]; s += low ? 44 : 22) {
      let i = 0; while (i < N1 - 1 && S[i + 1] < s) i++;
      const f = (s - S[i]) / (S[i + 1] - S[i] || 1), x = F[i][0] + (F[i + 1][0] - F[i][0]) * f, z = F[i][1] + (F[i + 1][1] - F[i][1]) * f;
      const nx = bN[i][0], nz = bN[i][1], ry = Math.atan2(F[i + 1][0] - F[i][0], F[i + 1][1] - F[i][1]) - Math.PI / 2;
      box(AF, x - nx * 5, YR, z - nz * 5, 1.4, 12, 1.4, ry, '#44527a');
      box(AL, x - nx * 8, YR + 12, z - nz * 8, 7, 1.8, 2.6, ry, '#efe6c5');                    // lamp bank
    }
    for (let i = 0; i < N1; i++) {                                                   // continuous rail
      const a = Fo(i, -8), b = Fo(i + 1, -8);
      quad(AF, [a[0], YR + 12, a[1]], [b[0], YR + 12, b[1]], [b[0], YR + 14.5, b[1]], [a[0], YR + 14.5, a[1]], '#44527a');
    }
    flush(AF, dbl('#ffffff'));
    flush(AC, ctx.mat('concrete', '#ffffff', { vertexColors: true }));
    flush(AL, ctx.mat('lamp', '#efe6c5', { vertexColors: true }));

    // plain ballpark name on the blue band behind home plate (white letters on blue; no other lettering)
    {
      const im = Math.round(N1 / 2), nx = bN[im][0], nz = bN[im][1];
      const tex = tools.textTexture((g, w, h) => {
        g.fillStyle = BLUE; g.fillRect(0, 0, w, h); g.fillStyle = '#f2efe4'; g.font = 'bold 74px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('S H E A   S T A D I U M', w / 2, h / 2 + 4);
      }, 1024, 128);
      const m = ctx.add(new THREE.PlaneGeometry(230, 15), new THREE.MeshBasicMaterial({ map: tex }));
      m.position.set(F[im][0] + nx * 0.4, 100, F[im][1] + nz * 0.4); m.rotation.y = Math.atan2(nx, nz);
    }
    // gate canopy behind home plate and the lower gate stairs
    {
      const A = acc(), im = Math.round(N1 / 2);
      for (const k of [-1, 0, 1]) { const q = Fo(im, 6); box(A, q[0] + k * 50, 0, q[1], 34, 14, 12, 0, '#38455e'); box(A, q[0] + k * 50, 14, q[1], 40, 1.5, 16, 0, '#cfcabb'); }
      flush(A, dbl('#ffffff'));
    }

    // 1b. seat colours by level (2008): orange field level, blue loge, green mezzanine, red upper deck (banded by world height)
    {
      const cs = ['#c9743f', '#4d6fa6', '#5f8b57', '#b24c3c'].map((h) => { const c = new THREE.Color(h); return `vec3(${c.r.toFixed(3)},${c.g.toFixed(3)},${c.b.toFixed(3)})`; });
      const old = ctx.M[ctx.MAT.SEAT];
      const sm = new THREE.MeshStandardMaterial({ map: old.map, color: '#ffffff', side: THREE.DoubleSide, roughness: 0.8, metalness: 0 });
      sm.onBeforeCompile = (sh) => {
        sh.vertexShader = 'varying float vSY;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSY = (modelMatrix * vec4(transformed, 1.0)).y;');
        sh.fragmentShader = 'varying float vSY;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
          vec3 sb = mix(${cs[0]}, ${cs[1]}, smoothstep(11.0, 13.0, vSY));
          sb = mix(sb, ${cs[2]}, smoothstep(47.0, 49.0, vSY));
          sb = mix(sb, ${cs[3]}, smoothstep(71.0, 73.0, vSY));
          diffuseColor.rgb *= sb;`);
      };
      sm.customProgramCacheKey = () => 'shea-seat-bands';
      const swap = (mesh) => { if (!mesh) return; mesh.traverse((o) => { if (Array.isArray(o.material)) o.material = o.material.map((m) => (m === old ? sm : m)); else if (o.material === old) o.material = sm; }); };
      swap(parts.lowerDeck); swap(parts.upperDeck); (parts.outfieldSeats || []).forEach(swap);
    }

    // ======================================================================================================
    // 2. LIGHT MASTS at the outfield ends (rim lamps are above)
    // ======================================================================================================
    {
      const A = acc(), L = acc();
      for (const deg of [-52, 52]) {
        const p = tools.wallAt(deg, 70, 0);
        box(A, p.x, 0, p.z, 3, 150, 3, 0, '#8e949c');
        const ry = Math.atan2(-p.x, -p.z) + Math.PI / 2;
        box(A, p.x, 128, p.z, 44, 20, 3, ry, '#6e7480');
        for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) { const o = (a - 1.5) * 10; box(L, p.x + Math.cos(ry) * o, 130 + b * 6, p.z - Math.sin(ry) * o, 7, 4, 1.4, ry, '#f1ead0'); }
      }
      flush(A, dbl('#ffffff')); flush(L, ctx.mat('lamp', '#efe6c5', { vertexColors: true }));
    }

    // ======================================================================================================
    // 3. OUTFIELD: backdrop panels, bullpens, right-field scoreboard, Home Run Apple in its hat
    // ======================================================================================================
    {
      const A = acc(), B = acc();
      // tall blue backdrop panels behind the wall from left-center to right-center
      for (let deg = -22; deg < 24; deg += 4) {
        const p = tools.wallAt(deg, 10, 8), q = tools.wallAt(deg + 4, 10, 8), ry = Math.atan2(q.x - p.x, q.z - p.z) - Math.PI / 2;
        const mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2, len = Math.hypot(q.x - p.x, q.z - p.z) + 0.6;
        box(A, mx, 8, mz, len, 30, 1.5, ry, '#243b6a');
      }
      // bullpens in the corners: dirt pad, low bench house and a rail (visitors left, home right)
      for (const [deg, sgn] of [[-41, -1], [41, 1]]) {
        const c = tools.wallAt(deg, 26, 0), ry = Math.atan2(c.x, c.z) + Math.PI;     // facing home
        box(B, c.x, -3, c.z, 70, 0.4, 40, ry, '#9a8461');
        const h = tools.wallAt(deg + sgn * 2.2, 40, 0);
        box(A, h.x, 0, h.z, 44, 9, 10, ry, '#38455e'); box(A, h.x, 9, h.z, 48, 1.2, 14, ry, '#cfcabb');
      }
      // visitors' side bleacher bank beyond the left-field fence (small)
      {
        const p = tools.wallAt(-30, 18, 0), q = tools.wallAt(-18, 18, 0), ry = Math.atan2(q.x - p.x, q.z - p.z) - Math.PI / 2;
        for (let r = 0; r < 6; r++) box(A, (p.x + q.x) / 2 + Math.sin(ry + Math.PI / 2) * -r * 0, r * 2.2, (p.z + q.z) / 2, 1, 1, 1, ry, '#bd5f3e');
      }
      flush(A, dbl('#ffffff')); flush(B, dbl('#ffffff'));

      // Home Run Apple: plain red apple rising from a black hat in center field behind the fence
      const hp = tools.wallAt(6, 14, 0), AH = acc();
      box(AH, hp.x, 0, hp.z, 12, 8, 12, 0, '#16181d'); box(AH, hp.x, 0, hp.z, 17, 1, 17, 0, '#16181d');
      flush(AH, dbl('#ffffff'));
      const ap = ctx.add(new THREE.SphereGeometry(5, 14, 10), ctx.lam('#a43a2e')); ap.position.set(hp.x, 13, hp.z);
      const lf = ctx.add(new THREE.SphereGeometry(2, 8, 6), ctx.lam('#4f7a3a')); lf.position.set(hp.x + 1.5, 19.5, hp.z); lf.scale.set(1.6, 0.5, 0.8);

      // right-field scoreboard 175 x 86 ft facing home, skyline cap of blank blocks, legs and a rear catwalk
      const DEG = 31, R0 = 408, g2 = new THREE.Group();
      g2.position.set(R0 * Math.sin(DEG * D2R), 0, -R0 * Math.cos(DEG * D2R)); g2.rotation.y = -DEG * D2R; G.add(g2);
      const face = tools.textTexture((g, w, h) => {
        g.fillStyle = '#2a3552'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(210,205,185,0.45)'; g.lineWidth = 2;
        for (let r = 0; r <= 10; r++) { g.beginPath(); g.moveTo(10, 14 + r * (h - 28) / 10); g.lineTo(w - 10, 14 + r * (h - 28) / 10); g.stroke(); }
        for (const f of [0.34, 0.66]) { g.beginPath(); g.moveTo(w * f, 8); g.lineTo(w * f, h - 8); g.stroke(); }
        g.strokeStyle = '#cfc8b0'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
      }, 1024, 504);
      const SBA = acc();
      const fp = ctx.add(new THREE.PlaneGeometry(175, 74), new THREE.MeshBasicMaterial({ map: face }), g2); fp.position.set(0, 14 + 37, 12.2);
      const addB = (x, y, z, sx, sy, sz, c) => { const m = ctx.add(new THREE.BoxGeometry(sx, sy, sz), ctx.lam(c), g2); m.position.set(x, y + sy / 2, z); return m; };
      addB(0, 14, 6, 177, 76, 12, '#394762');
      addB(0, 88, 6, 177, 3, 14, '#cfc8b0');
      const sk = [[-80, 14], [-66, 9], [-52, 16], [-38, 11], [-24, 15], [-10, 8], [6, 17], [22, 10], [36, 15], [52, 9], [66, 13], [80, 8]];   // blank skyline blocks
      for (const [x, h] of sk) addB(x, 91, 6, 9, h, 6, '#5a6a84');
      for (const x of [-82, -50, -16, 16, 50, 82]) addB(x, 0, 3, 3, 14, 3, '#8e949c');
      addB(0, 12, 3, 170, 2, 8, '#6e7480');
      void SBA;
    }

    // ======================================================================================================
    // 4. SURROUNDINGS OF 2008 (model coords: CF axis = bearing 80 deg; compass north is toward -x)
    // ======================================================================================================
    E.ground(2500, { color: '#6c6a63' });
    E.config({ era: 2008, cars: 0.45, traffic: 0.12 });
    const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    // parking lots, plazas, park lawns
    E.area([[-780, -470], [-90, -460], [470, -420], [470, 700], [200, 760], [-300, 690], [-740, 380]], 'parking', { cars: 0 });
    // game-day cars only in the lots outside the bowl (west, south, east strips)
    E.area([[-780, -470], [-560, -465], [-560, 400], [-740, 380]], 'parking', { cars: 0.6, y: -2.2 });
    E.area([[-620, 400], [330, 400], [470, 400], [470, 700], [200, 760], [-300, 690], [-620, 540]], 'parking', { cars: 0.6, y: -2.2 });
    E.area([[390, -420], [470, -420], [470, 400], [390, 400]], 'parking', { cars: 0.6, y: -2.2 });
    E.area([[-80, -1410], [310, -1400], [340, -850], [-70, -860]], 'parking', { cars: 0.5 });
    E.area([[640, -1050], [1150, -1000], [1180, 380], [700, 380]], 'parking', { stripes: false, cars: 0.2 });
    E.area([[-1000, -480], [-720, -480], [-760, 800], [-1000, 800]], 'lawn');
    E.area([[-760, 700], [300, 830], [300, 1000], [-900, 920]], 'lawn');
    E.area(rect(-750, 1350, -380, 1700), 'lawn');
    E.area([[-1010, -2000], [-300, -2000], [-300, -1480], [-1010, -1480]], 'gravel');
    E.area([[-330, -740], [90, -740], [90, -520], [-330, -520]], 'pavers');           // Citi Field plaza side
    // the elevated 7 line on the Roosevelt Avenue viaduct, with the Willets Point station
    E.rail([[110, -2000], [550, 0], [860, 1500], [900, 1700]], { tracks: 2, elevated: 26, color: '#4c5560' });
    E.buildings([{ poly: rect(405, -760, 505, -690), height: 34, color: '#8e8574', roof: 'flat', mat: 'stucco' }]);
    // Corona rail yard east of the viaduct
    for (const dx of [0, 40, 80, 120, 160]) E.rail([[760 + dx, -1250], [900 + dx, -300], [1050 + dx, 500]], { tracks: 1, color: '#5a5448' });
    E.buildings([
      { poly: [[610, -1480], [820, -1450], [830, -1000], [620, -980]], height: 38, style: 'industrial' },
      { poly: [[602, -1900], [717, -1921], [1112, -1379], [987, -1317]], height: 44, style: 'industrial', color: '#c9c6b8' },
      { poly: [[748, -796], [873, -796], [873, -504], [748, -504]], height: 30, style: 'warehouse' },
    ]);
    // highways: Grand Central Parkway / Van Wyck interchange west of the lots; boulevards along the south
    E.viaduct([[-1283, -754], [-1220, -130], [-1137, 392], [-1096, 912], [-1033, 1329]], 110, 16, { lanes: 8 });
    E.viaduct([[-1380, -1500], [-1330, -754]], 80, 14, { lanes: 6 });
    E.road([[-929, 871], [-137, 1038], [592, 1121], [1100, 1200]], 100, { lanes: 8, sidewalk: 4 });
    E.road([[-940, 1100], [-100, 1280], [600, 1330]], 70, { lanes: 6, sidewalk: 4 });
    E.road([[-450, -1400], [300, -1390], [900, -1330]], 60, { lanes: 4, traffic: 0.15 });
    E.road([[-1000, -480], [-1000, 800]], 40, { lanes: 2 });
    // Flushing Bay with its marina, north of the parkways
    E.area([[-2650, -1900], [-2020, -1800], [-1990, -200], [-2030, 1200], [-2650, 1700]], 'water');
    E.area([[-2050, -1850], [-1990, -1700], [-1960, 500], [-2000, 1300], [-2050, 1500]], 'gravel');
    E.buildings(Array.from({ length: 7 }, (_, k) => ({ poly: rect(-2400 + k * 4, -900 + k * 90, -2060, -895 + k * 90), height: 3, mat: 'wood', color: '#8a7a62', roof: 'flat' })));
    // Willets Point auto shops and yards (low shops in a loose grid)
    {
      const list = [];
      for (let ix = 0; ix < 5; ix++) for (let iz = 0; iz < 9; iz++) {
        const x = -1330 + ix * 70 + rnd() * 10, z = -1950 + iz * 56 + rnd() * 8;
        if (rnd() < 0.2) continue;
        list.push({ poly: rect(x, z, x + 36 + rnd() * 18, z + 28 + rnd() * 14), height: 16 + rnd() * 16, roof: 'flat', style: rnd() < 0.5 ? 'garage' : 'industrial' });
      }
      E.buildings(list);
      E.road([[-1400, -1850], [-1260, -1300]], 34, { lanes: 2 });
    }
    // Corona to the south: apartment blocks and row houses
    {
      const list = [];
      for (let iz = 0; iz < 7; iz++) for (let ix = 0; ix < 11; ix++) {
        const x = 120 + ix * 90 + iz * 15, z = 1330 + iz * 100;
        if (Math.hypot(x, z) > 2400 || rnd() < 0.1) continue;
        const big = rnd() < 0.2;
        list.push({ poly: rect(x, z, x + (big ? 64 : 38), z + (big ? 80 : 62)), height: big ? 70 : 28 + rnd() * 10, roof: 'flat', style: big ? 'apartment' : 'rowhouse' });
      }
      E.buildings(list);
      for (let iz = 0; iz < 7; iz++) E.road([[100, 1300 + iz * 100 + 82], [1200, 1330 + iz * 100 + 82]], 26, { lanes: 2, sidewalk: 6 });
    }
    // Citi Field, nearly complete: ring of facade segments around a bowl centred at (-500,-900), open to the north-west
    {
      const C = [-500, -900], list = [];
      for (let k = 0; k < 28; k++) {
        const th = (-80 + k * (250 / 27)) * D2R, th2 = th + (250 / 27) * D2R * 1.08, R0 = 330, R1 = 385;
        list.push({ poly: [[C[0] + R0 * Math.cos(th), C[1] + R0 * Math.sin(th)], [C[0] + R1 * Math.cos(th), C[1] + R1 * Math.sin(th)], [C[0] + R1 * Math.cos(th2), C[1] + R1 * Math.sin(th2)], [C[0] + R0 * Math.cos(th2), C[1] + R0 * Math.sin(th2)]],
          height: 84 + (k % 3) * 4, mat: 'precast', color: '#b6a58a', base: { mat: 'brick', height: 34, color: '#8e5f48' }, roof: 'flat' });
      }
      const rot = [], rc = [30, -700];
      for (let k = 0; k < 10; k++) { const a = (k / 10) * 2 * Math.PI; rot.push([rc[0] + 75 * Math.cos(a), rc[1] + 75 * Math.sin(a)]); }
      list.push({ poly: rot, height: 58, mat: 'stone', color: '#b9ab91', roof: 'flat' });
      list.push({ poly: rect(-500, -520, -250, -440), height: 34, mat: 'precast', color: '#a99f8b', roof: 'flat' });     // south wing
      for (const [x, z] of [[-780, -1090], [-250, -1180]]) list.push({ poly: rect(x, z, x + 5, z + 5), height: 230, mat: 'steel', color: '#c9a64a', roof: 'flat' });   // tower cranes
      E.buildings(list);
    }
    // trees and lamps around the lots (high detail only)
    E.treeRow([[-1000, -470], [-1000, 800]], 40, { offset: 20 });
    E.treeRow([[-740, 700], [300, 820]], 46, { offset: 0 });
    E.treeRow([[430, -400], [620, 300]], 50, { offset: -10 });
    E.lamps([[-600, -420], [-200, -410], [250, -400], [-600, 600], [-100, 650], [300, 600], [-60, -1300], [240, -1300]], { height: 40 });

    // generic Willets Point sheds beyond the traced shops, and small industrial lots east of the 7 line (kept clear of everything drawn above)
    E.infill([[-1900, -2000], [-1380, -2000], [-1380, -1500], [-1900, -1500]], { type: 'industrial', seed: 3, era: 2008 });
    E.infill([[1150, 300], [1500, 300], [1500, 900], [1150, 900]], { type: 'industrial', seed: 5, era: 2008 });

    // ======================================================================================================
    // 5. VIEWS
    // ======================================================================================================
    views.gate = { pos: [90, 24, 640], look: [0, 48, 270], label: 'Main Gate' };
    views.district = { pos: [-1250, 900, 1300], look: [-100, 0, -300], label: 'Neighborhood', orbit: true };
    views.train = { pos: [620, 70, 520], look: [60, 50, 0], label: 'From the 7 Train' };
    views.bay = { pos: [-1200, 300, 300], look: [-2250, -30, -100], label: 'Flushing Bay' };
  },
};
