// Detail module: Astrodome (Harris County Domed Stadium), Houston. Opened 1965, Astros home until 1999.   Units: feet.
// CONFIG YEAR: 1999 (last Astros season): 325/375/400/375/325 field, upper-deck outfield seats (1989 expansion), four ramp drums.
//
// FROM THE WIDE SHEET (wide_survey.png; home plate at pixel (1136,948) of wide.png, field axis bearing 90 = center field due east):
//  - Dome roof hub at model (0,-176); roof diameter ~694 ft (350 ft radius); outer lawns/ring drive ~540-560 ft from the hub.
//  - Streets still present: Kirby Drive (z +1390, N-S real), the inner road z +404, Fannin Street z -1540, tree-lined N-S roads at
//    x -570 / +600 / +1050; the Astrohall (west edge x -1377, z -1356..+186, curved face toward the dome). I-610 is ~1,970 ft
//    south of the dome (rectified aerial, photo 3), i.e. +x; the amusement park lies across it (x +2200..+2450).
//  - NRG Stadium and the arena/exhibit hall of today are left out: those blocks are parking lots here.
// FROM TEXT (Wikipedia, Clem's Baseball, HAER): 710 ft roof diameter, 208 ft above the field at the hub (apex 210 here), 24 radial
//  roof ribs with lamella skylight panels (white upper cap, gray lower panels), posted distances 325/375/400/375/325, fence 10 ft,
//  backstop 52 ft (after 1990s box seats), lower deck / loge / upper deck, suite ring at the rim, scoreboards moved to the
//  right- and left-field corners after 1989, four large entry cylinders added outside in 1989.
// FROM PHOTOGRAPHS (refs/H-astrodome): panel wall between tall white column fins with a dark glazed band under the roof edge (photos
//  4, 6), the low entrance canopy and stair at the main gate on the home-plate side (photo 4), drums beside the wall (photo 5),
//  skylight cap over gray lower roof (photos 1, 3), interior roof ribs and outfield deck (photos 7-9).
// ESTIMATED: wall/roof heights (wall top 92 ft above grade, field 25 ft below street ignored: grade is the park ground), fin count
//  (60), drum positions (diagonals), gate canopies, deck depths (checked against the shell, not measured), seat colours, corner
//  board size, all buildings except the Astrohall footprint, parking-lot outlines, apartment blocks, ride shapes (generic),
//  field bearing (CF 'E' per Clem's table, taken as 90 deg).
// LEVEL 6: lights default 'on' (fixed dome); interior lamp banks use the 'lamp' kind; gate canopy columns and back glass now meet
//  the stair/canopy exactly; era 1999 with game-day car fill (0.5-0.8 near the dome, light outer lots), traffic on Fannin, Kirby and
//  I-610; apartments north of Fannin use style 'apartment' (hip roofs) with tree groves; Astrohall roof recoloured dark grey as in
//  the satellite image; extra outer lots west and south of Kirby (ESTIMATED outlines and fill); new street-level 'Astrohall' view,
//  district view lowered, bleachers view moved off the corner board frame. Still estimated: Astrohall massing, ride shapes, lots.
const D2R = Math.PI / 180;
const C0 = { x: 0, z: -176 };         // dome hub in model coordinates
const R_DOME = 352;                    // roof springing radius
const Y_WALL = 92, Y_APEX = 210;       // eave height and hub height above the model zero
const R_INNER = 326;                   // inside face of the shell wall

const tabAt = (tab, t) => {
  if (t <= tab[0][0]) return tab[0][1];
  for (let k = 1; k < tab.length; k++) if (t <= tab[k][0]) { const [ta, a] = tab[k - 1], [tb, b] = tab[k]; return a + ((b - a) * (t - ta)) / (tb - ta); }
  return tab[tab.length - 1][1];
};

export default {
  config() {
    // 325 poles, 375 at the gaps, 400 center: an arc
    const wall = [[-45, 325], [-38, 342], [-30, 360], [-22.5, 376], [-12, 392], [0, 400], [12, 392], [22.5, 376], [30, 360], [38, 342], [45, 325]]
      .map(([deg, r]) => ({ deg, r, h: 10 }));
    const LD = [[0, 70], [0.12, 88], [0.25, 96], [0.4, 84], [0.5, 78], [0.6, 84], [0.75, 96], [0.88, 88], [1, 70]];
    const UD = [[0, 30], [0.12, 48], [0.25, 54], [0.4, 40], [0.5, 36], [0.6, 40], [0.75, 54], [0.88, 48], [1, 30]];
    return {
      wall, foulScale: 0.85, backstop: 52, lights: 'on',   // fixed dome: park lights always on
      lower: { depth: LD, slope: 0.4, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: 12, rise: 12, depth: UD, slope: 0.55, extent: [0.02, 0.98] },
      outfield: { depth: 100, slope: 0.55, spans: [[-45, -10], [10, 45]], eye: [-10, 10], eyeHeight: 30, eyeDepth: 16 },
      skip: { canopy: true, lights: true, scoreboard: true },
      colors: { seat: '#b0623e', facade: '#b3ab98', wall: '#26412f', cream: '#e4dcc4' },
    };
  },

  build(ctx) {
    const { THREE, G, parts, views, tools, dims } = ctx;
    const low = ctx.lod === 'low';
    const E = tools.env;
    const mat = ctx.mat, lam = ctx.lam;
    const one = (g) => { g.clearGroups(); return g; };   // one draw call per mesh (primitives ship with per-face groups)
    const bg = (...a) => one(new THREE.BoxGeometry(...a)), cg = (...a) => one(new THREE.CylinderGeometry(...a)), kg = (...a) => one(new THREE.ConeGeometry(...a));
    const tmp = new THREE.Object3D();
    const basic = (c, extra = {}) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, ...extra });
    const inst = (geo, material, list, parent = G) => {
      if (!list.length) return null;
      const m = new THREE.InstancedMesh(geo, material, list.length);
      list.forEach((mx, i) => m.setMatrixAt(i, mx)); m.instanceMatrix.needsUpdate = true; parent.add(m); return m;
    };
    const M4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const polar = (r, a) => [C0.x + r * Math.sin(a), C0.z - r * Math.cos(a)];   // a measured from center field toward right field

    // ---- remove the generic translucent dome and its wire ribs; the module builds the real shell
    if (parts.dome) ctx.remove(parts.dome);
    for (const o of [...G.children]) if (o.geometry && o.geometry.type === 'SphereGeometry') ctx.remove(o);

    // ---- roof shell: spherical cap, gray lower panels and a pale skylight cap, 24 radial ribs
    const Rs = (R_DOME * R_DOME + (Y_APEX - Y_WALL) ** 2) / (2 * (Y_APEX - Y_WALL));
    const th = Math.asin(R_DOME / Rs), thSky = th * 0.58;
    const sph = (t0, t1, material) => {
      const m = ctx.add(new THREE.SphereGeometry(Rs, low ? 48 : 96, low ? 8 : 16, 0, Math.PI * 2, t0, t1 - t0), material);
      m.position.set(C0.x, Y_APEX - Rs, C0.z); m.userData.noCast = true; return m;
    };
    sph(thSky, th, mat('metalRoof', '#a5a69e', { scale: 3, side: THREE.FrontSide }));
    sph(0, thSky, mat('membrane', '#e6e3d6', { side: THREE.FrontSide }));
    // inside face: unlit pale shell so the interior reads as lit through the skylights
    for (const [t0, t1, col] of [[thSky, th, '#a09f96'], [0, thSky, '#d9d5c3']]) {
      const m = ctx.add(new THREE.SphereGeometry(Rs - 1.4, low ? 48 : 96, low ? 8 : 16, 0, Math.PI * 2, t0, t1 - t0), new THREE.MeshBasicMaterial({ color: col, side: THREE.BackSide }));
      m.position.set(C0.x, Y_APEX - Rs, C0.z); m.userData.noCast = true;
    }
    {
      const pos = [];
      const P = (a, t, r) => [C0.x + r * Math.sin(t) * Math.sin(a), Y_APEX - Rs + r * Math.cos(t), C0.z - r * Math.sin(t) * Math.cos(a)];
      for (const r of [Rs + 0.6, Rs - 0.6]) {
        for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; for (let j = 0; j < 10; j++) pos.push(...P(a, th * j / 10, r), ...P(a, th * (j + 1) / 10, r)); }
        for (const f of [0.25, 0.5, 0.72, 0.88, 0.97]) for (let k = 0; k < 96; k++) pos.push(...P(k / 96 * Math.PI * 2, th * f, r), ...P((k + 1) / 96 * Math.PI * 2, th * f, r));
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      const ln = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#5f6058', transparent: true, opacity: 0.55 }));
      ln.userData.noCast = true; G.add(ln);
    }
    // roof ring beam at the eave
    const ring = ctx.add(cg(R_DOME + 4, R_DOME + 3, 9, low ? 48 : 120, 1, true), mat('concrete', '#cfc8b6'));
    ring.position.set(C0.x, Y_WALL - 2, C0.z);

    // ---- outer shell wall: panel wall between white column fins, dark glazed band under the eave, plinth
    const wallPanel = ctx.add(cg(R_DOME + 2, R_DOME + 2, 68, low ? 48 : 120, 1, true), mat('precast', '#b6ae9b', { scale: 0.9 }));
    wallPanel.position.set(C0.x, -3 + 34, C0.z);
    const glassBand = ctx.add(cg(R_DOME + 2.5, R_DOME + 2.5, 20, low ? 48 : 120, 1, true), mat('glass', null, { opacity: 0.88 }));
    glassBand.position.set(C0.x, 65 + 10, C0.z);
    const plinth = ctx.add(cg(R_DOME + 5, R_DOME + 6, 9, low ? 48 : 120, 1, true), mat('concrete', '#a49c8a'));
    plinth.position.set(C0.x, -3 + 4.5, C0.z);
    // the shell's inside face behind the upper deck (visible from the seats): same cylinder, double sided; suite ring in dark glass
    const suites = ctx.add(cg(R_INNER, R_INNER, 14, low ? 48 : 120, 1, true), mat('glass', null, { opacity: 0.9 }));
    suites.position.set(C0.x, 76, C0.z);
    const suiteFascia = ctx.add(cg(R_INNER - 0.5, R_INNER - 0.5, 4, low ? 48 : 120, 1, true), mat('concrete', '#c9c1ac'));
    suiteFascia.position.set(C0.x, 69, C0.z); suiteFascia.userData.noCast = true;

    // fins: 60 tall white columns standing proud of the wall
    {
      const fins = [], n = 60;
      for (let k = 0; k < n; k++) {
        const a = (k + 0.5) / n * Math.PI * 2, [x, z] = polar(R_DOME + 4.5, a);
        fins.push(M4(x, (Y_WALL + 2 - 3) / 2 - 3 + 3, z, 3.4, Y_WALL + 5, 5.5, -a));
      }
      inst(bg(1, 1, 1), mat('concrete', '#ddd7c6'), fins);
      // wall-top band of the facade fins (horizontal reveal at the glass sill)
      const sill = ctx.add(cg(R_DOME + 4, R_DOME + 4, 3, low ? 48 : 120, 1, true), mat('concrete', '#d3ccba'));
      sill.position.set(C0.x, 65, C0.z);
    }

    // ---- four ramp drums (1989): concrete cylinders against the wall at the diagonals, dark slit rings
    {
      const dr = 36, dh = 82, rings = [];
      for (const a of [45, 135, 225, 315]) {
        const [x, z] = polar(R_DOME + dr * 0.62, a * D2R);
        const body = ctx.add(cg(dr, dr, dh, low ? 24 : 40), mat('concrete', '#c4bca9'));
        body.position.set(x, -3 + dh / 2, z);
        const top = ctx.add(cg(dr + 1.5, dr + 1.5, 3, low ? 24 : 40), mat('concrete', '#b2aa97'));
        top.position.set(x, -3 + dh + 1, z);
        for (let k = 0; k < 6; k++) rings.push(M4(x, 10 + k * 12.5, z, 1, 1, 1));
      }
      inst(cg(dr + 0.5, dr + 0.5, 3.2, low ? 24 : 40, 1, true), mat('glass'), rings);
    }

    // ---- gates: a canopy and stair on each axis; the home-plate side (west) has the main gate with the plain name sign
    {
      const gates = [[0, 'main'], [90, ''], [180, ''], [270, '']];   // a from center field... 180 = behind home
      // gate angle a (deg from CF axis toward right field); behind home is 180
      for (const [a0, kind] of [[180, 'main'], [0, ''], [90, ''], [270, '']]) {
        const a = a0 * D2R, [x, z] = polar(R_DOME + 14, a), w = kind ? 78 : 44, h = kind ? 17 : 13;
        const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.PI - a; G.add(g);
        const canopy = new THREE.Mesh(bg(w, 2.5, 26), mat('concrete', '#bdb5a2')); canopy.position.set(0, h, 6); g.add(canopy);
        const back = new THREE.Mesh(bg(w - 6, h + 1.75, 3), mat('glass')); back.position.set(0, (h - 4.25) / 2, -4); g.add(back);
        const stair = new THREE.Mesh(bg(w + 14, 4, 30), mat('concrete', '#b1a995')); stair.position.set(0, -1, 14); g.add(stair);
        for (const sx of [-1, 1]) { const col = new THREE.Mesh(bg(2.5, h + 2.5, 2.5), mat('concrete', '#ddd7c6')); col.position.set(sx * (w / 2 - 2), (h - 3.5) / 2, 17); g.add(col); }
        if (kind === 'main') {
          const tex = tools.textTexture((g2, ww, hh) => { g2.fillStyle = '#2d3b36'; g2.fillRect(0, 0, ww, hh); g2.fillStyle = '#e6dcc0'; g2.font = 'bold 46px serif'; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.fillText('ASTRODOME', ww / 2, hh / 2 + 2); }, 512, 64);
          const sign = new THREE.Mesh(new THREE.PlaneGeometry(56, 7), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })); sign.position.set(0, h + 6, 19.5); g.add(sign);
        }
      }
    }

    // ---- interior: lamp trusses hanging from the roof (blank pale banks) and corner scoreboards (blank faces)
    {
      const yRoof = (r) => Y_APEX - Rs + Math.sqrt(Rs * Rs - r * r);
      const lamps = [], posts = [];
      for (const [r, n] of [[110, 10], [200, 16]]) for (let k = 0; k < n; k++) {
        const a = (k + 0.5) / n * Math.PI * 2, [x, z] = polar(r, a), y = yRoof(r);
        lamps.push(M4(x, y - 9, z, 16, 2, 5, -a)); posts.push(M4(x, y - 5, z, 1.5, 10, 1.5));
      }
      inst(bg(1, 1, 1), mat('lamp', '#e4e0cf'), lamps);   // lamp faces glow with the park lights
      inst(bg(1, 1, 1), mat('steel', '#4b4d4a'), posts);
      // catwalk ring under the roof: one thin torus
      const cw = ctx.add(new THREE.TorusGeometry(230, 1.2, 4, 96), mat('steel', '#4b4d4a')); cw.rotation.x = Math.PI / 2; cw.position.set(C0.x, yRoof(230) - 3, C0.z); cw.userData.noCast = true;
      // left- and right-field corner boards on the outfield rim
      for (const a0 of [-50, 50]) {
        const a = a0 * D2R, [x, z] = polar(R_INNER - 4, a);
        const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = -a; G.add(g);
        const frame = new THREE.Mesh(bg(64, 30, 3), mat('steel', '#3d3f3c')); frame.position.set(0, 62, 0); g.add(frame);
        const face = new THREE.Mesh(new THREE.PlaneGeometry(58, 24), basic('#17191a')); face.position.set(0, 62, 1.7); face.rotation.y = Math.PI; g.add(face);
        const strip = new THREE.Mesh(bg(64, 5, 2.5), mat('steel', '#4a4c49')); strip.position.set(0, 42, 0); g.add(strip);
      }
    }

    // ---- surroundings, 1999
    if (E) {
      E.ground(2500, { color: '#bdb59f' });
      E.config({ era: 1999, cars: 0.5, maxCars: 4500 });
      const ringPoly = (r, n = 64) => Array.from({ length: n }, (_, i) => polar(r, i / n * Math.PI * 2));
      // lawns and plaza around the dome
      E.area(ringPoly(470), 'lawn', { y: -2.5 });
      E.area(ringPoly(392), 'plaza', { y: -2.3 });
      // parking lots (rectangles around the circle)
      const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
      E.area(rect(-560, 560, -1480, -715), 'parking', { cars: 0.75 });
      E.area(rect(640, 1860, -1480, 1360), 'parking', { cars: 0.6 });
      E.area(rect(-560, 560, 440, 1360), 'parking', { cars: 0.8 });
      E.area(rect(-1500, -610, 260, 1360), 'parking', { cars: 0.5 });
      E.area(rect(-1950, -1385, -1380, 250), 'parking', { cars: 0.15 });
      E.area(rect(-1950, -1505, 250, 1380), 'parking', { cars: 0.15 });
      E.area(rect(-1400, 1800, 1445, 2300), 'parking', { cars: 0.1 });
      E.area(rect(-1500, -720, -1500, -1380), 'parking');
      E.area(rect(560, 640, -715, 440), 'parking', { stripes: false });
      // ring drive and approach roads
      E.road(ringPoly(520, 96).concat([ringPoly(520, 96)[0]]), 34, { sidewalk: 6, lanes: 2, oneWay: true });
      E.road([[-2000, -1540], [2000, -1540]], 64, { lanes: 4, traffic: 0.25 });       // Fannin Street
      E.road([[-1500, 1395], [2000, 1395]], 70, { lanes: 4, traffic: 0.25 });         // Kirby Drive
      E.road([[-1500, 404], [1800, 404]], 40, { lanes: 2 });
      E.road([[-570, -1540], [-570, 1395]], 36, { lanes: 2 });
      E.road([[610, -1540], [610, 1395]], 36, { lanes: 2 });
      E.road([[1050, -1540], [1050, 1395]], 30, { lanes: 2 });
      // I-610 Loop: main lanes and frontage roads, 1,970 ft south of the dome
      E.road([[1985, -2300], [1985, 2300]], 110, { lanes: 8, sidewalk: 0, traffic: 0.4 });
      E.road([[1895, -2300], [1895, 2300]], 36, { lanes: 2, sidewalk: 4, oneWay: true, traffic: 0.15 });
      E.road([[2075, -2300], [2075, 2300]], 36, { lanes: 2, sidewalk: 4, oneWay: true, traffic: 0.15 });
      // Astrohall (north of the dome): long exhibit hall, curved face toward the dome
      E.building([[-1377, -1356], [-735, -1356], [-690, -1000], [-662, -642], [-672, -497], [-690, -200], [-714, 62], [-730, 186], [-1377, 186]], 52,
        { mat: 'precast', color: '#cbc6b4', roofColor: '#72746e', roof: 'flat' });
      // apartment blocks beyond Fannin
      const apt = [];
      for (let i = 0; i < 22; i++) {
        const x = -1450 + (i % 11) * 270, z = -1720 - Math.floor(i / 11) * 260 - ((i * 37) % 60);
        apt.push({ poly: rect(x, x + 150, z, z + 70), height: 30, style: 'apartment', roof: 'hip', pitch: 0.35, roofMat: 'shingle', roofColor: '#6f655a' });
      }
      E.buildings(apt);
      for (let i = 0; i < 22; i++) { const x = -1450 + (i % 11) * 270, z = -1720 - Math.floor(i / 11) * 260 - ((i * 37) % 60); E.trees([[x - 40, z + 30], [x + 190, z + 40], [x + 80, z - 25], [x + 60, z + 100]], { kind: 'deciduous', seed: 20 + i }); }
      // generic amusement park across I-610: lot, wheel, drop tower, coaster frame, big tent
      E.area(rect(2180, 2490, -1000, 1000), 'plaza');
      const wheel = new THREE.Group(); wheel.position.set(2330, 0, -300); G.add(wheel);
      const steelM = mat('steel', '#7a8a8d');
      const rim = new THREE.Mesh(new THREE.TorusGeometry(70, 1.2, 6, 48), steelM); rim.position.y = 78; wheel.add(rim);
      const hub = new THREE.Mesh(cg(3, 3, 3, 8), steelM); hub.rotation.x = Math.PI / 2; hub.position.y = 78; wheel.add(hub);
      const spokes = [];
      for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI; spokes.push(M4(0, 78, 0, 1, 1, 1)); }
      for (let k = 0; k < 8; k++) {
        const s = new THREE.Mesh(bg(0.8, 140, 0.8), steelM); s.position.y = 78; s.rotation.z = k / 8 * Math.PI; wheel.add(s);
      }
      for (const sz of [-12, 12]) for (const sx of [-1, 1]) { const l = new THREE.Mesh(bg(1.6, 86, 1.6), steelM); l.position.set(sx * 20, 40, sz); l.rotation.z = -sx * 0.25; wheel.add(l); }
      const tower = new THREE.Mesh(cg(3, 3.5, 190, 8), mat('steel', '#8a6b52')); tower.position.set(2330, 92, 420); G.add(tower);
      const lift = new THREE.Mesh(bg(22, 8, 22), mat('steel', '#6c747a')); lift.position.set(2330, 60, 420); G.add(lift);
      // coaster: lattice of bents along a wave
      const bents = [], track = [];
      for (let k = 0; k < 44; k++) {
        const t = k / 43, x = 2260 + 160 * Math.sin(t * Math.PI * 3), z = -800 + t * 1100, y = 28 + 48 * Math.abs(Math.sin(t * Math.PI * 2.5));
        bents.push(M4(x, y / 2 - 3, z, 3, y + 3, 3)); track.push(M4(x, y + 1, z, 8, 1.4, 9));
      }
      inst(bg(1, 1, 1), mat('steel', '#7e5c48'), bents); inst(bg(1, 1, 1), mat('steel', '#5b6a6d'), track);
      const tent = new THREE.Mesh(kg(50, 36, 12), mat('membrane', '#d8cfb4')); tent.position.set(2300, 15, 650); G.add(tent);
      // trees along roads and the ring; lamps in lots
      const circ = ringPoly(500, 64); circ.push(circ[0]);
      E.treeRow(circ, 40, { kind: 'deciduous', size: 1, seed: 3 });
      for (const x of [-570, 610, 1050]) E.treeRow([[x + 26, -1480], [x + 26, 1340]], 60, { kind: 'deciduous', seed: 5 });
      E.trees([[-640, -150], [-640, -420], [-650, 40], [640, -480], [650, 80]], { kind: 'deciduous', seed: 9 });
      E.lamps(ringPoly(545, 40), { height: 30, seed: 4 });
      E.lamps([[-300, 600], [-100, 600], [100, 600], [300, 600], [-300, 900], [-100, 900], [100, 900], [300, 900], [-300, -900], [0, -900], [300, -900], [900, -400], [900, 0], [900, 400], [1300, -200], [1300, 300]], { height: 38, seed: 6 });
    }

    // ---- views
    views.gate = { pos: [0, 16, 640], look: [0, 55, 180], label: 'Main Gate' };
    views.district = { pos: [-1050, 700, 1050], look: [0, 20, -250], orbit: true, label: 'Neighborhood' };
    views.hall = { pos: [-575, 7, 760], look: [-640, 22, -700], label: 'Astrohall' };
    { const wp = tools.wallAt(-26, 55, 42); views.bleachers = { pos: [wp.x, wp.y, wp.z], look: [0, 0, -40], label: 'Bleachers' }; }
    views.dome = { pos: [0, 62, 120], look: [0, 125, -330], label: 'Under the Dome' };
    views.ramps = { pos: [820, 170, 560], look: [0, 60, -176], orbit: true, label: 'Ramps' };
  },
};
