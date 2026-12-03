// Detail module: Crosley Field, Cincinnati (Redland Field 1912, Crosley Field 1934-1970). Units: feet, y up, home plate = origin.
// CONFIGURATION YEAR: 1970 (last season, final Reds game June 1970): 328 LF / 387 CF / 366 RF, white-painted facade (1961),
//  right-centre scoreboard (1957), sun-deck bleachers, "goat run" boxes in front of the right-field wall.
// FROM TEXT (SABR, Ballparks of Baseball, Wikipedia): posted distances 328-387-366; 15-degree terrace in front of the left-field
//  wall (York Street 4 ft above the field behind it); upper deck to both poles since 1938; 58-ft art-deco scoreboard with a clock
//  crown in right-centre; 8 light towers; Sun Deck bleachers in right-centre; "laundry" (towel service) building behind left field;
//  home plate in the SW corner of the lot, centre field toward the NE; Findlay St along the right-field line, Western Ave beyond
//  right/centre, York St behind left field; Union Terminal (art-deco half dome) about 4,000 ft to the SW (placed at ~2,350 ft).
// FROM THE WIDE SHEET: bearing home -> centre field 45 deg (NE); home plate at wide.png pixel (870,1380); Findlay, Western Ave, the
//  I-75 Mill Creek Expressway, the rail yards west of the lot, today's block pattern and factory footprints (used for the factories).
// FROM PHOTOGRAPHS: photo 3 (1969): dark green wall ~12 ft, steel lattice towers standing in the outfield, deep covered grandstand,
//  brick warehouses over the left-centre wall, crowded right-centre bleachers, dark scoreboard at far right. Photo 7: green wall with a
//  light stripe, brick buildings with blank roof billboards. Photo 1 (1937 aerial): curved grandstand outline, open outfield.
// ESTIMATED: wall heights, wall corners between the poles and CF, deck depths/rakes, roof, tower positions and heights, facade rhythm,
//  scoreboard size, building heights and the shapes of surrounding blocks (today's footprints, not 1970 ones), rowhouse blocks,
//  Union Terminal size and distance, all colours. No advertising: billboards are blank panels.
// LEVEL 6: terrace widened/raised with a dirt strip; lamp faces use the lamp kind; era 1970 styles (warehouse/industrial/retail/rowhouse) replace
//  plain mats; cars on a measured lot; light traffic; industrial infill within 1,100 ft (hi only); views: Neighborhood re-aimed over the
//  expressway toward Union Terminal (moved to 2,050 ft, scaled 1.8, estimated), Right Field view replaces the wall-facing generic one,
//  Findlay Street eye-height view replaces the terminal view. Still estimated: lot position, infill types, factory styles.
const D2R = Math.PI / 180;

// Wide-sheet pixel helper: display pixels of wide.png shown at 2000 px wide, home plate at (725,1150), CF bearing 45 deg.
const HX = 725, HY = 1150, FTPX = 1.6404 * 1.2;
const P = (px, py) => {
  const E = (px - HX) * FTPX, N = -(py - HY) * FTPX, s = Math.SQRT1_2;
  return [E * s - N * s, -(E * s + N * s)];              // [x right, z]
};
const R = (x0, y0, x1, y1) => [P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1)];

export default {
  config() {
    return {
      wall: [
        { deg: -45, r: 328, h: 15 }, { deg: -30, r: 358, h: 15 }, { deg: -15, r: 380, h: 15 }, { deg: 0, r: 387, h: 14 },
        { deg: 12, r: 388, h: 12 }, { deg: 26, r: 380, h: 12 }, { deg: 38, r: 370, h: 9 }, { deg: 45, r: 366, h: 9 },
      ],
      foulScale: 0.72,
      backstop: 52,
      lower: { depth: [[0, 38], [0.25, 62], [0.5, 66], [0.75, 62], [1, 38]], slope: 0.4, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: 18, rise: 16, depth: [[0, 46], [0.5, 70], [1, 46]], slope: 0.55, extent: [0, 1] },
      outfield: { depth: 60, slope: 0.4, spans: [[8, 45, 60, 0.42]], eye: null },
      skip: { scoreboard: true, lights: true },
      colors: { seat: '#4a5a4a', facade: '#d8d0bc', wall: '#34523c', cream: '#e4dcc4' },
    };
  },

  build(ctx) {
    const { THREE, tools, parts, M, MAT } = ctx;
    const E = tools.env, lod = ctx.lod, hi = lod === 'high';
    const brick = ctx.mat('brick', '#b97a5e'), steel = ctx.mat('steel', '#5d6660'), conc = ctx.mat('concrete', '#c9c2b0');
    const dark = ctx.lam('#2d3a33'), cream = ctx.lam('#e0d8c0');

    // ---------------- Left-field terrace: a 15-degree slope rising to the foot of the wall ----------------
    {
      const [pts, nrm] = tools.span(-45, -6);
      const pos = [], idx = [];
      const W = 36, RISE = 9.6;
      pts.forEach((p, i) => {
        const n = nrm[i];
        pos.push(p[0] - n[0] * W, 0.15, p[1] - n[1] * W, p[0], RISE, p[1]);
        if (i) { const a = 2 * (i - 1); idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const m = ctx.add(g, ctx.mat('grass', '#8d9c55', { scale: 0.7 })); m.userData.noCast = true;
      // pale dirt strip at the foot of the slope so the 15-degree rise reads
      const pos2 = [], idx2 = [];
      pts.forEach((p, i) => { const n = nrm[i]; pos2.push(p[0] - n[0] * (W + 3), 0.2, p[1] - n[1] * (W + 3), p[0] - n[0] * W, 0.2, p[1] - n[1] * W); if (i) { const a = 2 * (i - 1); idx2.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } });
      const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(pos2, 3)); g2.setIndex(idx2); g2.computeVertexNormals();
      ctx.add(g2, ctx.lam('#b79f78')).userData.noCast = true;
    }

    // ---------------- Right-field goat run: low box seats along the wall ----------------
    {
      const [pts, nrm] = tools.span(8, 45);
      pts.forEach((p, i) => { if (i % 3) return; });
      ctx.add(tools.sweepSolid(pts, nrm, () => [[-12, 0], [-12, 3.5], [0, 3.5], [0, 0]], [MAT.CREAM, MAT.SEAT, MAT.CREAM, -1], MAT.CREAM), M);
    }

    // ---------------- Scoreboard (right-centre, art deco, blank): 58 ft tall with a clock crown ----------------
    {
      const w = tools.wallAt(20, 64, 0);
      const g = new THREE.Group(); ctx.G.add(g);
      g.position.set(w.x, 0, w.z);
      g.rotation.y = Math.atan2(-w.x, -w.z);                       // local +z faces home plate
      const bx = (sx, sy, sz, x, y, z, mat) => { const m = ctx.add(new THREE.BoxGeometry(sx, sy, sz), mat, g); m.position.set(x, y, z); return m; };
      bx(52, 46, 6, 0, 23, -4, brick);                             // back wall / tower body
      bx(44, 20, 1, 0, 30, -0.8, ctx.lam('#27342d'));              // blank face, upper
      bx(44, 12, 1, 0, 12, -0.8, ctx.lam('#2f3d34'));              // blank face, lower
      bx(54, 2.5, 7, 0, 46.5, -4, ctx.lam('#cfc7b0'));             // cornice
      bx(26, 5, 5, 0, 50, -4, brick);                              // stepped crown
      bx(12, 4, 4, 0, 54, -4, brick);
      const clk = ctx.add(new THREE.CylinderGeometry(3.6, 3.6, 1.2, 24), ctx.lam('#efe6cc'), g);
      clk.rotation.x = Math.PI / 2; clk.position.set(0, 58.5, -1.4);
      bx(0.5, 3, 0.4, 0, 59.2, -2.2, ctx.lam('#222')); bx(2.2, 0.5, 0.4, 0.9, 58.5, -2.2, ctx.lam('#222'));
      bx(1, 12, 1, 0, 66, -4, steel);                              // flagpole-like mast
    }

    // ---------------- Light towers (8): lattice masts with a lamp bank, instanced ----------------
    {
      const towers = [];
      const gnd = (deg, out, h) => { const v = tools.wallAt(deg, out, 0); towers.push({ x: v.x, z: v.z, y: 0, h }); };
      gnd(-42, 18, 118); gnd(-10, 12, 112); gnd(30, 70, 112); gnd(43, 50, 110);
      const roofY = ctx.dims.roofY || 60;
      [[0.14, 1], [0.34, 1], [0.66, 1], [0.86, 1]].forEach(([t]) => {
        const v = tools.foulAt(t, 30, 0); towers.push({ x: v.x, z: v.z, y: roofY, h: 52 });
      });
      const legs = [], rings = [], banks = [];
      towers.forEach((T) => {
        const b = 4.5, tp = 2.2, up = new THREE.Vector3(0, 1, 0);
        const ang = Math.atan2(-T.x, -T.z);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          const A = new THREE.Vector3(sx * b, 0, sz * b), B = new THREE.Vector3(sx * tp, T.h, sz * tp);
          const rot = new THREE.Matrix4().makeRotationY(ang);
          A.applyMatrix4(rot); B.applyMatrix4(rot);
          A.add(new THREE.Vector3(T.x, T.y, T.z)); B.add(new THREE.Vector3(T.x, T.y, T.z));
          const d = B.clone().sub(A), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(up, d.clone().normalize());
          legs.push(new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, new THREE.Vector3(1, L, 1)));
        }
        for (let k = 1; k <= 4; k++) {
          const f = k / 5, w = (b + (tp - b) * f) * 2;
          rings.push(new THREE.Matrix4().compose(new THREE.Vector3(T.x, T.y + T.h * f, T.z), new THREE.Quaternion().setFromAxisAngle(up, ang), new THREE.Vector3(w, 0.8, w)));
        }
        banks.push(new THREE.Matrix4().compose(new THREE.Vector3(T.x, T.y + T.h + 7, T.z), new THREE.Quaternion().setFromAxisAngle(up, ang), new THREE.Vector3(36, 14, 3)));
      });
      const mk = (geo, mat, list) => { const im = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; ctx.G.add(im); im.userData.noCast = !hi; return im; };
      mk(new THREE.CylinderGeometry(0.45, 0.45, 1, 5), steel, legs);
      mk(new THREE.BoxGeometry(1, 1, 1), steel, rings);
      mk(new THREE.BoxGeometry(1, 1, 1), ctx.mat('lamp', '#e8e4c8'), banks);
    }

    // ---------------- Facade: white-painted brick wall along the street side, with a gate and the ballpark name ----------------
    {
      const [pts, nrm] = tools.cut(0, 1);
      const dEnd = (i) => 6;
      ctx.add(tools.sweepSolid(pts, nrm, () => [[0, 0], [0, 4], [3, 4], [3, 0]], [MAT.CREAM, MAT.CREAM, MAT.CREAM, -1], MAT.CREAM), M).visible = false;
      // sign panel and gate block above the first-base-side entrance
      const dgt = ctx.dims.dEnd ? ctx.dims.dEnd : 140;
      const p0 = tools.foulAt(0.5, dgt + 2, 0), p1 = tools.foulAt(0.5, dgt + 12, 0);
      const ang = Math.atan2(p1.x - p0.x, p1.z - p0.z);
      const gate = new THREE.Group(); ctx.G.add(gate); gate.position.set(p0.x, 0, p0.z); gate.rotation.y = ang;
      const blk = ctx.add(new THREE.BoxGeometry(60, 52, 10), ctx.mat('stucco', '#e6dfca'), gate); blk.position.set(0, 26, 4);
      const arch = ctx.add(new THREE.BoxGeometry(20, 22, 1), ctx.lam('#3a3a36'), gate); arch.position.set(0, 11, 9.2);
      const tex = tools.textTexture((g, w, h) => { g.fillStyle = '#3b4a3f'; g.fillRect(0, 0, w, h); g.fillStyle = '#ece3c6'; g.font = 'bold 54px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CROSLEY FIELD', w / 2, h / 2); }, 512, 96);
      const sign = ctx.add(new THREE.PlaneGeometry(40, 7.5), new THREE.MeshBasicMaterial({ map: tex }), gate); sign.position.set(0, 40, 9.3);
    }

    // ---------------- Surroundings (display-pixel coordinates on the wide sheet via P) ----------------
    E.ground(2500);
    E.config({ era: 1970, cars: 0.5, traffic: 0.12 });
    E.area(R(650, 965, 945, 1225), 'pavers');                          // the lot
    // streets
    E.road([P(560, 1235), P(925, 1226), P(1250, 1246), P(1520, 1268)], 36, { lanes: 2 });                          // Findlay St
    E.road([P(560, 975), P(945, 975)], 30, { lanes: 2 });                                                           // York St
    E.road([P(860, 150), P(960, 330), P(985, 480), P(950, 800), P(945, 1100), P(925, 1226), P(895, 1500)], 38, { lanes: 2 }); // Western Ave
    E.road([P(640, 300), P(650, 700), P(655, 1230)], 26, { lanes: 2 });                                             // lane west of the lot
    E.road([P(935, -40), P(990, 300), P(1100, 520), P(1250, 800), P(1380, 1000), P(1450, 1230), P(1540, 1560)], 150, { lanes: 8, sidewalk: 0, traffic: 0.3 }); // I-75 Mill Creek Expressway
    E.rail([P(40, -100), P(120, 700), P(210, 1560)], { tracks: 7, tiesWithin: 1200 });                              // yard
    E.rail([P(260, -100), P(380, 700), P(520, 1560)], { tracks: 5, tiesWithin: 1200 });
    E.area(R(150, 100, 235, 1500), 'gravel');
    // factories, warehouses, the "laundry" (brick, blank roof sign) behind left field
    const B = (r, h, o) => ({ poly: R(...r), height: h, ...o });
    const laundry = B([680, 895, 800, 962], 78, { style: 'warehouse', color: '#8f5a48', roof: 'flat' });
    const blds = [
      laundry,
      B([810, 905, 900, 962], 52, { style: 'warehouse', color: '#a4694f' }),
      B([700, 790, 800, 870], 62, { style: 'warehouse', color: '#b9ac90' }),
      B([820, 770, 925, 860], 48, { style: 'warehouse', color: '#8a6a58' }),
      B([710, 440, 800, 520], 60, { style: 'industrial', color: '#9d9686' }), B([720, 310, 830, 370], 50, { style: 'retail', color: '#a79f8a' }),
      B([850, 455, 920, 525], 40, { style: 'warehouse', color: '#b8ad94' }), B([700, 540, 820, 620], 56, { style: 'industrial', color: '#a69a82' }),
      B([700, 630, 790, 715], 46, { style: 'warehouse', color: '#98604c' }),
      B([990, 705, 1130, 800], 46, { style: 'retail', color: '#c6bda6' }), B([1000, 650, 1060, 690], 40, { style: 'warehouse', color: '#a9a08a' }),
      B([980, 880, 1050, 960], 48, { style: 'warehouse', color: '#94624e' }), B([1130, 970, 1250, 1040], 42, { style: 'industrial', color: '#b2a78f' }),
      B([1100, 880, 1160, 945], 32, { style: 'retail', color: '#a89d86' }), B([1150, 1160, 1215, 1215], 34, { style: 'warehouse', color: '#b5aa90' }),
      B([720, 1275, 890, 1370], 54, { style: 'warehouse', color: '#8c5b48' }), B([930, 1250, 1150, 1440], 72, { style: 'industrial', color: '#b0a690' }),
      B([1240, 1275, 1420, 1450], 60, { style: 'retail', color: '#c8c0ac' }), B([970, 1020, 1060, 1100], 44, { style: 'warehouse', color: '#9a6652' }),
      B([500, 340, 660, 720], 46, { style: 'industrial', color: '#aba291' }), B([490, 740, 620, 960], 44, { style: 'industrial', color: '#a49c8a' }),
      B([670, 1010, 760, 1060], 30, { style: 'warehouse', color: '#935d4a' }),
    ];
    E.buildings(blds);
    // rowhouse blocks east of the expressway (seeded)
    {
      let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      const rows = [];
      const cols = hi ? 11 : 6;
      for (let c = 0; c < cols; c++) for (let r = 0; r < 14; r++) {
        const x0 = 1590 + c * 33, y0 = 230 + r * 60 + (c % 2) * 6;
        if (x0 > 1960 || y0 > 1040) continue;
        if (rnd() < 0.12) continue;
        rows.push({ poly: R(x0, y0, x0 + 26, y0 + 46), height: 24 + Math.floor(rnd() * 3) * 10, color: rnd() < 0.5 ? '#8f6552' : '#8a7e6c', style: 'rowhouse' });
      }
      E.buildings(rows);
    }
    E.treeRow([P(950, 330), P(985, 500), P(1100, 640)], 40, { offset: 30 });

    // Cincinnati Union Terminal: art-deco half dome with wings, SW of the park (about 2,350 ft out; scaled up so it reads)
    {
      const bx = -440, bz = 2050, ang = Math.atan2(bx, bz);
      const g = new THREE.Group(); ctx.G.add(g); g.position.set(bx, -3, bz); g.rotation.y = ang; g.scale.setScalar(1.8);
      const cmat = ctx.mat('stucco', '#d9cfb8');
      const dome = ctx.add(new THREE.SphereGeometry(105, 28, 14, 0, Math.PI, 0, Math.PI / 2), cmat, g);
      dome.scale.set(1, 1, 1);
      const bandMat = ctx.lam('#b89c78');
      const wing = (x, w, h, d) => { const m = ctx.add(new THREE.BoxGeometry(w, h, d), cmat, g); m.position.set(x, h / 2, 10); return m; };
      wing(-175, 190, 44, 90); wing(175, 190, 44, 90);
      const tower = ctx.add(new THREE.BoxGeometry(44, 200, 44), bandMat, g); tower.position.set(0, 100, 130);
      ctx.add(new THREE.BoxGeometry(260, 12, 70), conc, g).position.set(0, 6, -50);
    }

    // game-day lot behind third base (satellite sheet: lot at about x -410..-290, z 20..230)
    E.area([[-410, 20], [-290, 20], [-290, 230], [-410, 230]], 'parking', { cars: 0.6 });
    if (hi) {
      const c = [0, -150], ring = [];
      for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; ring.push([c[0] + 520 * Math.cos(a), c[1] + 520 * Math.sin(a)]); }
      E.infill([[-1100, -1100], [1100, -1100], [1100, 1100], [-1100, 1100]], { type: 'industrial', seed: 3, avoid: [ring], era: 1970, trees: false });
    }

    // ---------------- Views ----------------
    const v = ctx.views;
    const gd = (ctx.dims.dEnd || 140), gp = tools.foulAt(0.5, gd + 95, 30), gl = tools.foulAt(0.5, gd, 28);
    v.gate = { pos: [gp.x, gp.y || 34, gp.z], look: [gl.x, 26, gl.z], label: 'Findlay Street Gate' };
    v.district = { pos: [650, 640, -1150], look: [-100, 0, 600], orbit: true, label: 'Neighborhood' };
    v.bleachers = { pos: [40, 18, -60], look: [235, 14, -260], label: 'Right Field' };
    v.terrace = { pos: [90, 14, -110], look: [-125, 5, -345], label: 'Left-Field Terrace' };
    v.terminal = { pos: [-150, 8, 330], look: [-300, 14, 110], label: 'Third Base Lot' };
    v.sundeck = { pos: [-60, 36, -210], look: [200, 28, -350], label: 'Scoreboard & Sun Deck' };
  },
};
