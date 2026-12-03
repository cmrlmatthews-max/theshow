// Detail module: Comiskey Park (the old one), Chicago White Sox, 1910-1990. Units: feet.
// FINAL CONFIGURATION YEAR: 1990 (the last season, September 30 1990). New park under construction across 35th Street.
// FROM TEXT (Wikipedia, SABR, Clem-style sources): 347 ft foul lines, 375 gaps, 409 ft center (photo 8 diagram), double-deck grandstand
//  around nearly the whole field, small center-field bleacher section with the exploding scoreboard behind it, light towers on the roof
//  (1939), home plate 503 ft due north of the new park's home plate, park between 34th and 35th Streets, Shields Avenue on the west and
//  Wentworth Avenue (Dan Ryan Expressway) on the east, field pointing northeast (reader note, tht.fangraphs; bearing 45 used).
// FROM THE WIDE SHEET (wide_survey.png, bearing 45): 35th Street centreline about 186 ft from home plate, 34th Street 660 ft north of it,
//  Shields Avenue ~280 ft west, the Dan Ryan lanes (E 700 to 1270 ft), median rail line, elevated line (E ~1330), the Norfolk/yard tracks
//  (E ~ -570 to -820), Armour Square park north of 34th, Bridgeport rows west of the yard, the new park site south of 35th.
// FROM PHOTOGRAPHS: 1 (aerial: roof ring, 8 lattice light towers on the roof, wide roof band), 2 (white facade with arched windows, towers
//  high above the roof), 3 (painted white brick facade, three-level bay rhythm, arched upper windows, square stair tower, name lettering,
//  grey metal-clad upper structure over the facade), 4/5/6/9 (dark green wall, covered left-field pavilion, scoreboard over the center-field
//  bleachers with a row of pinwheels, deep upper deck under the roof).
// ESTIMATED: all heights (wall 9 ft, facade 42-45 ft, upper structure 62 ft, roof 65-95 ft, towers ~155 ft, scoreboard 52-86 ft), deck depths,
//  the facade ring (follows the generic bowl, not a surveyed line), bay spacing, gate positions, row-house and factory layout, the new park
//  massing (a plain concrete oval, simple cranes), the Stateway towers east of the expressway.  No signs except the park name.
// LEVEL 6: lamp faces use the lamp material (own instanced set); era 1990 with cars on the lots and light traffic on 35th Street;
//  styles for row houses (terraces), warehouses/industrial sheds, field house (civic) and the Stateway-type slabs (apartment); generic rowhouse
//  infill west of Bridgeport and industrial infill south of 35th (desktop only); new 'Street' view; phone model thinned (fewer yard tracks, ties,
//  bays, slabs, rows). Bearing 45 kept (not re-measured); scoreboard position still estimated.
const D2R = Math.PI / 180;
const K = Math.SQRT1_2;
// compass offsets from home plate (E east, N north, feet) -> model [x, z] for a field axis pointing northeast (bearing 45)
const P = (E, N) => [K * (E - N), -K * (E + N)];

export default {
  config() {
    return {
      wall: [
        { deg: -45, r: 347, h: 9 }, { deg: -29, r: 372, h: 9 }, { deg: -12.7, r: 409, h: 9 },
        { deg: 12.7, r: 409, h: 9 }, { deg: 29, r: 372, h: 9 }, { deg: 45, r: 347, h: 9 },
      ],
      foulScale: 1.25,
      backstop: 60,
      lower: { depth: [[0, 52], [0.2, 62], [0.5, 56], [0.8, 62], [1, 52]], slope: 0.34, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: 10, rise: 15, depth: [[0, 40], [0.5, 52], [1, 40]], slope: 0.62, extent: [0.03, 0.97] },
      outfield: { depth: 52, slope: 0.5, spans: [[-45, -13], [-13, 13, 36, 0.45], [13, 45]], eye: null },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#3f5f47', facade: '#d9d3c0', wall: '#2e4a3a', cream: '#d8d0b8' },
    };
  },

  build(ctx) {
    const { THREE, G, tools, dims, paths, views } = ctx;
    const { sweepSolid, textTexture } = tools;
    const E = tools.env;
    const low = ctx.lod === 'low';
    const N1 = dims.N1, dk = dims.deckAt;
    const lam = ctx.lam;
    const COL = { white: '#ddd7c4', gray: '#8f9088', dgray: '#4a4e4c', green: '#2f4a3b', roof: '#3b3f40', steel: '#6d7570', dark: '#232a28' };
    const mWhite = ctx.mat('stucco', '#f2eddc'), mGray = ctx.mat('precast', '#9a9b93'), mRoof = lam(COL.roof), mSteel = ctx.mat('steel', '#5d6661');

    // ---- instanced boxes / arch heads / cylinders with per-instance colour (a few draw calls for the whole module) ----
    const tmp = new THREE.Object3D(), BOX = [], ARCH = [], CYL = [], LAMP = [];
    const m4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const box = (x, y, z, sx, sy, sz, ry, c) => BOX.push([m4(x, y, z, sx, sy, sz, ry), c]);
    const beam = (a, b, th, c) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
      tmp.position.copy(A).add(B).multiplyScalar(0.5); tmp.up.set(0, 1, 0);
      if (Math.abs(B.x - A.x) + Math.abs(B.z - A.z) < 1e-6) tmp.up.set(1, 0, 0);
      tmp.lookAt(B); tmp.scale.set(th, th, A.distanceTo(B)); tmp.updateMatrix(); BOX.push([tmp.matrix.clone(), c]);
    };
    const flush = () => {
      const make = (geo, list, mat) => {
        if (!list.length) return null;
        const m = new THREE.InstancedMesh(geo, mat, list.length), c = new THREE.Color();
        list.forEach(([mx, col], i) => { m.setMatrixAt(i, mx); m.setColorAt(i, c.set(col)); });
        m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; G.add(m); return m;
      };
      make(new THREE.BoxGeometry(1, 1, 1), BOX, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 }));
      const ag = new THREE.CylinderGeometry(0.5, 0.5, 1, 10, 1, false, -Math.PI / 2, Math.PI); ag.rotateX(-Math.PI / 2);
      make(ag, ARCH, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, side: THREE.DoubleSide }));
      const cg = new THREE.CylinderGeometry(0.5, 0.5, 1, 12); cg.rotateX(Math.PI / 2);
      make(cg, CYL, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.7 }));
      make(new THREE.BoxGeometry(1, 1, 1), LAMP, ctx.mat('lamp'));
    };
    const rotY = (n) => Math.atan2(n[0], n[1]);
    const tab = (t) => Math.max(0, Math.min(1, t));
    const gOf = (t) => tab(t) * N1;

    // ---- paths ----
    const [seatPts, seatN] = tools.cut(0, 1);
    const nT = seatPts.length;
    const tAt = (i) => i / (nT - 1);
    const roofIn = (i) => dk.d0(gOf(tAt(i))) + 6;
    const roofOut = (i) => dk.dEnd(gOf(tAt(i))) + 10;
    const yIn = (i) => dk.h0(gOf(tAt(i))) + 30;
    const yOut = (i) => dk.hTop(gOf(tAt(i))) + 22;
    const off = (i, d) => [seatPts[i][0] + seatN[i][0] * d, seatPts[i][1] + seatN[i][1] * d];

    // ======================================= FACADE (painted white brick, grey metal-clad upper structure) =======================================
    const ring = seatPts.map((_, i) => off(i, roofOut(i)));
    const FH = 44;
    ctx.add(sweepSolid(ring, seatN, () => [[-10, 0], [0, 0], [0, FH - 2], [1.6, FH - 2], [1.6, FH + 1], [-3, FH + 1], [-3, 62], [-10, 62]],
      [-1, 0, 0, 0, 0, 1, 1, 1], 1), [mWhite, mGray]);
    // bays: lower dark panels, arched upper windows with a cream head, small parapet windows
    const bayStep = low ? 56 : 22;
    let acc = 0;
    for (let i = 1; i < nT; i++) {
      acc += Math.hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1]);
      if (acc < bayStep) continue; acc = 0;
      const n = seatN[i], ry = rotY(n), x = ring[i][0] + n[0] * 0.5, z = ring[i][1] + n[1] * 0.5;
      box(x, 8, z, 7, 7, 0.8, ry, COL.dark);
      if (!low) {
        box(x, 27, z, 6.4, 8, 0.8, ry, COL.dark);
        ARCH.push([m4(x + n[0] * 0.1, 31, z + n[1] * 0.1, 6.4, 6.4, 0.8, ry), COL.dark]);
        box(x, 38.5, z, 3.5, 3.2, 0.8, ry, COL.dark);
        box(x, 21.5, z, 8.4, 0.9, 1.4, ry, '#d9d3c0');
      } else box(x, 28, z, 6.4, 12, 0.8, ry, COL.dark);
    }
    // gate towers (square, taller than the facade) and the main entrance behind home plate
    const tower = (t, w, d, h) => {
      const i = Math.round(tab(t) * (nT - 1)), n = seatN[i], ry = rotY(n), px = ring[i][0] + n[0] * (d / 2 - 4), pz = ring[i][1] + n[1] * (d / 2 - 4);
      box(px, h / 2 - 3, pz, w, h + 3, d, ry, '#ddd7c4');
      box(px + n[0] * 0.2, h + 0.6, pz + n[1] * 0.2, w + 2, 1.6, d + 2, ry, '#cfc8b2');
      box(px + n[0] * (d / 2 + 0.2), 11, pz + n[1] * (d / 2 + 0.2), w * 0.62, 18, 0.8, ry, COL.dark);          // gate opening
      if (!low) box(px + n[0] * (d / 2 + 0.2), 40, pz + n[1] * (d / 2 + 0.2), w * 0.5, 9, 0.8, ry, COL.dark);
      return { i, n, ry, px, pz };
    };
    const main = tower(0.5, 30, 14, 78);
    tower(0.22, 16, 10, 74); tower(0.78, 16, 10, 74); tower(0.06, 14, 10, 66); tower(0.94, 14, 10, 66);
    // the park name, plain green letters on the white parapet beside the main tower
    {
      const tx = textTexture((g, w, h) => {
        g.fillStyle = '#e3ddc9'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f5a42'; g.font = 'bold 66px Georgia, serif';
        g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('COMISKEY PARK', w / 2, h / 2 + 2);
      }, 1024, 128);
      const i = Math.round(0.4 * (nT - 1)), n = seatN[i], ry = rotY(n);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(52, 6.5), new THREE.MeshBasicMaterial({ map: tx }));
      pl.position.set(ring[i][0] + n[0] * 0.7, 38, ring[i][1] + n[1] * 0.7); pl.rotation.y = ry; G.add(pl);
      views.gate = { pos: [...ring[Math.round(0.5 * (nT - 1))]].map((v, k) => v + main.n[k] * 120 + (k ? 0 : 0)), look: [main.px, 30, main.pz], label: 'Main gate' };
      views.gate.pos = [ring[main.i][0] + main.n[0] * 150 + main.n[1] * 60, 30, ring[main.i][1] + main.n[1] * 150 - main.n[0] * 60];
    }

    // ======================================= ROOF over the upper deck, columns =======================================
    ctx.add(sweepSolid(seatPts, seatN, (i) => [[roofIn(i), yIn(i) - 4], [roofIn(i), yIn(i)], [roofOut(i), yOut(i)], [roofOut(i), yOut(i) - 3]], [0, 0, 0, 0], 0), [mRoof]);
    // roof front fascia
    ctx.add(sweepSolid(seatPts, seatN, (i) => [[roofIn(i), yIn(i) - 6], [roofIn(i) + 0.8, yIn(i) - 6], [roofIn(i) + 0.8, yIn(i) + 2], [roofIn(i), yIn(i) + 2]], [0, 0, 0, 0], 0), [mSteel]);
    // steel columns in the stands every ~24 ft, set at the front of the upper deck
    const stepCol = low ? 9 : 3;
    for (let i = 2; i < nT - 2; i += stepCol) {
      const g = gOf(tAt(i)), d = roofIn(i) + 3, f = (d - dk.d0(g)) / Math.max(1, dk.dEnd(g) - dk.d0(g));
      const y0 = dk.h0(g) + (dk.hTop(g) - dk.h0(g)) * Math.max(0, f), y1 = yIn(i) - 3, p = off(i, d);
      box(p[0], (y0 + y1) / 2, p[1], 1.1, y1 - y0, 1.1, 0, COL.steel);
    }
    // outfield pavilions (left and right field): back wall with a roof carried on columns
    const ofSpan = (a, b, dep, slp, hBack, roof) => {
      const [p, n, dg] = tools.span(a, b);
      if (p.length < 2) return;
      const pp = p.map((q, i) => [q[0] + n[i][0] * (4 + dep), q[1] + n[i][1] * (4 + dep)]);
      const hw = (i) => tools.wallH(ctx.spec, dg[i]);
      ctx.add(sweepSolid(pp, n, () => [[0, 0], [0, hBack], [3, hBack], [3, 0]], [0, 0, 0, 0], 0), [mGray]);
      if (roof) {
        ctx.add(sweepSolid(p, n, (i) => [[3, hw(i) + 33], [4 + dep + 3, hw(i) + 38], [4 + dep + 3, hw(i) + 35], [3, hw(i) + 30]], [0, 0, 0, 0], 0), [mRoof]);
        for (let i = 0; i < p.length; i += (low ? 4 : 2)) { const q = [p[i][0] + n[i][0] * (dep * 0.55), p[i][1] + n[i][1] * (dep * 0.55)]; box(q[0], hw(i) + 3 + slp * dep * 0.55 + (33 - (3 + slp * dep * 0.55)) / 2 + 1, q[1], 1, 30 - slp * dep * 0.55, 1, 0, COL.steel); }
      }
      return [p, n];
    };
    ofSpan(-45, -13, 52, 0.5, 58, true); ofSpan(13, 45, 52, 0.5, 58, true);
    const cfBack = ofSpan(-13, 13, 36, 0.45, 33, false);
    // closing walls between the end of the grandstand ring and the outfield pavilions
    const wallSeg = (a, b, h) => {
      const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
      box((a[0] + b[0]) / 2, h / 2 - 3, (a[1] + b[1]) / 2, 3, h + 3, L, Math.atan2(dx, dz), '#a5a59b');
    };
    const wA = tools.wallAt(45, 4 + 52 + 1, 0), wB = tools.wallAt(-45, 4 + 52 + 1, 0);
    wallSeg(ring[0], [wA.x, wA.z], 58); wallSeg(ring[nT - 1], [wB.x, wB.z], 58);

    // ======================================= LIGHT TOWERS: eight lattice masts on the roof and the pavilions =======================================
    const lights = [];
    for (const t of [0.07, 0.24, 0.40, 0.60, 0.76, 0.93]) {
      const i = Math.round(t * (nT - 1)), d = (roofIn(i) + roofOut(i)) / 2, p = off(i, d); lights.push([p[0], p[1], (yIn(i) + yOut(i)) / 2]);
    }
    for (const dg of [-26, 26]) { const w = tools.wallAt(dg, 40, 0); lights.push([w.x, w.z, 36 + 30]); }
    const H = 78;
    for (const [lx, lz, y0] of lights) {
      const ang = Math.atan2(lx, lz + 140), top = y0 + H;                 // lamp bank faces the middle of the field
      const c4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (const [sx, sz] of c4) beam([lx + sx * 6, y0, lz + sz * 6], [lx + sx * 3.6, top, lz + sz * 3.6], 0.9, '#6a706b');
      for (let k = 1; k <= (low ? 2 : 6); k++) {
        const f = k / (low ? 2 : 6), y = y0 + H * f, r = 6 - 2.4 * f;
        for (let s = 0; s < 4; s++) { const [ax, az] = c4[s], [bx, bz] = c4[(s + 1) % 4]; beam([lx + ax * r, y, lz + az * r], [lx + bx * r, y, lz + bz * r], 0.5, '#6a706b'); }
        if (!low && k < 6) { const [ax, az] = c4[k % 4], [bx, bz] = c4[(k + 1) % 4]; beam([lx + ax * r, y, lz + az * r], [lx + bx * (6 - 2.4 * (f + 1 / 6)), y + H / 6, lz + bz * (6 - 2.4 * (f + 1 / 6))], 0.4, '#6a706b'); }
      }
      // lamp bank: 3 rows of pale panels on a frame, facing home
      const rg = ang + Math.PI;
      box(lx, top + 8, lz, 24, 14, 1.4, ang + Math.PI, '#4b504d');
      for (let r = 0; r < 3; r++) for (let c = -2; c <= 2; c++) LAMP.push([m4(lx + Math.cos(ang + Math.PI) * c * 4.4 + Math.sin(ang + Math.PI) * 1.0, top + 3 + r * 4.6, lz - Math.sin(ang + Math.PI) * c * 4.4 + Math.cos(ang + Math.PI) * 1.0, 3.6, 3.4, 0.5, ang + Math.PI), '#eee6c8']);
    }

    // ======================================= EXPLODING SCOREBOARD over the center-field bleachers =======================================
    {
      const c = tools.wallAt(0, 4 + 36 + 8, 0), cx = c.x, cz = c.z, W = 84, BY = 52, BH = 34;
      for (const sx of [-34, -12, 12, 34]) { box(cx + sx, (BY + 3) / 2 - 1.5, cz, 3, BY + 3, 3, 0, '#4a514d'); }
      for (const sx of [-34, 34]) { beam([cx + sx, -3, cz - 1], [cx + sx * 0.6, BY, cz + 2], 1.0, '#5b625d'); }
      box(cx, BY - 2, cz, W + 4, 3, 10, 0, '#4a514d');                                  // catwalk under the board
      box(cx, BY + BH / 2, cz, W, BH, 6, 0, '#2d3d33');                                  // board body
      box(cx, BY + BH - 3.5, cz + 3.1, W - 4, 5.5, 0.5, 0, '#cfc8ae');                   // blank header band
      box(cx, BY + 4, cz + 3.1, W - 4, 5.5, 0.5, 0, '#cfc8ae');                          // blank footer band
      box(cx - 22, BY + 17, cz + 3.1, 32, 15, 0.6, 0, '#1b2321'); box(cx + 22, BY + 17, cz + 3.1, 32, 15, 0.6, 0, '#1b2321');
      box(cx, BY + 17, cz + 3.1, 9, 12, 0.6, 0, '#b8b196');                              // centre panel (blank)
      box(cx, BY + BH + 1, cz, W + 2, 2, 7, 0, '#4a514d');                               // cap
      // pinwheel row: nine masts, each with a muted disc, and a large disc at the middle
      const disc = ['#a8564a', '#4f7a63', '#c1a45a', '#5d7d9a', '#a8564a', '#5d7d9a', '#c1a45a', '#4f7a63', '#a8564a'];
      for (let k = 0; k < 9; k++) {
        const x = cx - 40 + k * 10;
        box(x, BY + BH + 5.5, cz, 0.6, 7, 0.6, 0, '#cfc8ae');
        CYL.push([m4(x, BY + BH + 9, cz + 0.4, 5.2, 5.2, 0.8), disc[k]]);
      }
      box(cx, BY + BH + 8, cz, 1, 12, 1, 0, '#cfc8ae');
      CYL.push([m4(cx, BY + BH + 16, cz + 0.5, 11, 11, 1.2), '#b9553f']);
    }
    // batter's eye is replaced by the dark-green CF bleacher front (generic outfield seats); foul poles stay generic

    flush();

    // ======================================= SURROUNDINGS, 1990 =======================================
    const pts = (a) => a.map(([e, n]) => P(e, n));
    const rect = (e0, n0, e1, n1) => pts([[e0, n0], [e1, n0], [e1, n1], [e0, n1]]);
    for (const ch of [...G.children]) if (ch.geometry && ch.geometry.type === 'CircleGeometry' && ch.geometry.parameters.radius < 3000) ctx.remove(ch);   // generic site apron
    E.ground(2500, { color: '#6d6c66' });
    E.config({ era: 1990, cars: 0.7, traffic: 0.15 });
    // streets
    E.road(pts([[-1900, -186], [650, -186]]), 66, { lanes: 4, sidewalk: 12, traffic: 0.25 });                 // 35th Street
    E.road(pts([[1290, -186], [2400, -186]]), 66, { lanes: 4, sidewalk: 12 });
    E.bridge(pts([[650, -186], [1290, -186]]), { type: 'beam', width: 66, height: 24, color: '#8a8d88' });
    E.road(pts([[-900, 474], [650, 474]]), 52, { lanes: 2, sidewalk: 10 });                    // 34th Street
    E.road(pts([[-1900, 1122], [1300, 1122]]), 52, { lanes: 2, sidewalk: 10 });                // 33rd Street
    E.road(pts([[-282, -1300], [-282, 1122]]), 50, { lanes: 2, sidewalk: 10 });                // Shields Avenue
    E.road(pts([[377, 474], [377, 1122]]), 40, { lanes: 2, sidewalk: 8 });
    E.road(pts([[665, -2300], [665, 2300]]), 36, { lanes: 2, sidewalk: 6 });                   // Wentworth frontage
    E.road(pts([[1300, -2300], [1300, 2300]]), 36, { lanes: 2, sidewalk: 6 });
    // Dan Ryan Expressway lanes, median rail line, elevated line
    E.road(pts([[700, -2300], [700, 2300]]), 10, { lanes: 1, sidewalk: 0 });
    E.road(pts([[980, -2300], [980, 2300]]), 500, { lanes: 12, sidewalk: 0, lines: true });
    E.rail(pts([[980, -2300], [980, 2300]]), { tracks: 2, tiesWithin: low ? 500 : 1600 });
    E.rail(pts([[1380, -2300], [1380, 2300]]), { tracks: 2, elevated: 26, color: '#4d524e', tiesWithin: low ? 500 : 1600 });
    // rail yard west of Shields (Wentworth side tracks and yard ladder)
    for (const e of (low ? [-625, -700] : [-590, -625, -660, -700, -740, -780])) E.rail(pts([[e, -2300], [e, 2300]]), { tracks: 1, tiesWithin: low ? 500 : 1600 });
    // parking lots (1990 surface lots around the old park)
    E.area(rect(-560, -150, -306, 440), 'parking', { cars: 0.85 }); E.area(rect(430, -150, 640, 440), 'parking', { cars: 0.85 });
    E.area(rect(-260, -170, -120, -70), 'pavers');
    // Armour Square park (north of 34th) and its field house
    E.area(rect(-262, 500, 360, 1100), 'lawn');
    E.building(rect(-230, 1020, -130, 1080), 26, { style: 'civic', roof: 'hip' });
    E.treeRow(pts([[-262, 500], [-262, 1100]]), 40, { offset: 14, seed: 3 }); E.treeRow(pts([[360, 500], [360, 1100]]), 40, { offset: -14, seed: 4 });
    // row houses (Bridgeport / Armour Square): terraces of brick two- and three-flats, west of the yard and north of 33rd
    const rows = [];
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
        const terraces = (eList, nA, nB) => {
      for (const e of eList) for (const side of [-1, 1]) for (let n = nA; n < nB; n += 74) {
        const e0 = e + side * 24, e1 = e + side * 84;
        if (Math.hypot(e0, n) > 2350 || (n > -240 && n < -130) || (n > 440 && n < 520) || (n > 1090 && n < 1160)) continue;
        if (low && rnd() < 0.9) continue;
        if (rnd() < 0.08) continue;
        rows.push({ poly: rect(e0, n, e1, n + 62), height: 26 + Math.floor(rnd() * 3) * 6, style: 'rowhouse', seed: Math.floor(rnd() * 99) });
      }
    };
    terraces([-1010, -1350, -1690, -2030], -1300, 1900);
    terraces([-500, 20, 520], 1180, 1900);
    E.buildings(rows.filter((b) => b.poly));
    // streets between the row-house strips
    for (const e of [-1010, -1350, -1690, -2030]) E.road(pts([[e, -1500], [e, 1900]]), 34, { lanes: 2, sidewalk: 8 });
    // factories, warehouses and a paste works near the yard and south of 35th (flat low masses, simple)
    E.buildings([
      { poly: rect(-940, -820, -690, -380), height: 38, style: 'warehouse' },
      { poly: rect(-940, -330, -800, -230), height: 24, style: 'industrial' },
      { poly: rect(-560, -780, -330, -480), height: 34, style: 'industrial' },
      { poly: rect(-250, -1200, -40, -980), height: 40, style: 'warehouse' },
      { poly: rect(500, -1180, 640, -900), height: 30, style: 'industrial' },
      { poly: rect(480, 1150, 600, 1500), height: 44, style: 'warehouse' },
    ]);
    // Stateway-style slab towers and low blocks east of the elevated line
    const slabs = [];
    for (let k = 0; k < (low ? 0 : 4); k++) slabs.push({ poly: rect(1560 + (k % 2) * 150, -330 - k * 220, 1620 + (k % 2) * 150, -520 - k * 220), height: 170, style: 'apartment' });
    slabs.push({ poly: rect(1500, 380, 1760, 520), height: 60, style: 'apartment' }, { poly: rect(1560, 900, 1900, 1060), height: 48, style: 'apartment' });
    E.buildings(slabs);

    // bare ground west of the Bridgeport strips and south-east of 35th: generic rowhouse fabric (desktop only)
    if (!low) {
      E.infill(rect(-1180, 1180, -600, 1900), { type: 'rowhouse', era: 1990, seed: 5, avoid: [rect(-282, 1180, 700, 1900)] });
      E.infill(rect(-330, -1290, 440, -300), { type: 'industrial', era: 1990, seed: 2, avoid: [rect(-250, -1200, -40, -980), rect(-560, -780, -330, -480)] });
    }

    // ---- the new park across 35th Street, nearly complete (plain massing) ----
    {
      const SEG = low ? 16 : 48, cE = 175, cN = -560, ring2 = (rx, rz, inner) => {
        const s = new THREE.Shape(); for (let a = 0; a < SEG; a++) { const t = (a / SEG) * Math.PI * 2, e = cE + Math.cos(t) * rx, n = cN + Math.sin(t) * rz, [x, z] = P(e, n); a ? s.lineTo(x, -z) : s.moveTo(x, -z); }
        const h = new THREE.Path(); for (let a = 0; a < SEG; a++) { const t = (a / SEG) * Math.PI * 2, e = cE + Math.cos(t) * (rx - inner), n = cN + Math.sin(t) * (rz - inner), [x, z] = P(e, n); a ? h.lineTo(x, -z) : h.moveTo(x, -z); }
        s.holes.push(h); return s;
      };
      const ex = (shape, y0, y1) => { const g = new THREE.ExtrudeGeometry(shape, { depth: y1 - y0, bevelEnabled: false, curveSegments: 1 }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); return g; };
      const a = ctx.add(ex(ring2(345, 300, 90), -3, 62), ctx.mat('precast', '#b7b3a6')); a.userData.noFit = true;
      const b = ctx.add(ex(ring2(330, 285, 62), 62, 118), ctx.mat('precast', '#a9a69a')); b.userData.noFit = true;
      const c2 = ctx.add(ex(ring2(300, 255, 22), 118, 124), mSteel); c2.userData.noFit = true;
      // two tower cranes
      const cr = (e, n) => { const [x, z] = P(e, n); const m = ctx.add(new THREE.BoxGeometry(5, 210, 5), lam('#c9a94a')); m.position.set(x, 102, z); m.userData.noFit = true;
        const j = ctx.add(new THREE.BoxGeometry(170, 3, 3), lam('#c9a94a')); j.position.set(x + 50, 205, z); j.userData.noFit = true; };
      cr(420, -420); cr(-120, -700);
    }

    // ======================================= VIEWS =======================================
    const v = (e, n, y) => { const [x, z] = P(e, n); return [x, y, z]; };
    views.district = { pos: v(-1250, -1350, 780), look: v(150, -20, 20), label: 'Neighborhood', orbit: true };
    views.newpark = { pos: v(420, 360, 85), look: v(175, -560, 60), label: 'New park' };
    views.street = { pos: v(330, -222, 7), look: v(0, -120, 28), label: 'Street' };
    views.expressway = { pos: v(1000, -380, 70), look: v(60, 120, 40), label: 'Dan Ryan', orbit: true };
  },
};
