// Detail module: Daikin Park (Minute Maid Park, Enron Field), Houston Astros (opened 2000). Units: feet.
// REWORKED to the satellite sheet (survey.png, home plate = origin, 1.1 px/ft). The first version was text-only.
// MEASURED FROM THE SHEET (home plate (885,914) / second base (840.7,780) in mosaic.png; field axis checked: mound at z -62):
//  - Outfield wall corners (inner face): LF pole (-226,-232), end of the Crawford Boxes (-129,-343), left end of the
//    center wall (-32,-413), right end (83,-415), RF pole (232,-232). Scaled by 0.99 and the poles set to the posted 315 / 326.
//    The wall is straight from the Crawford Boxes to the center wall (no notch); the grass edge, not the wall, has the notch.
//  - The whole building is a rectangle turned 49.7 deg from the field axis. Roof frame: u along (0.763,-0.647) (the rail and
//    roof travel direction, toward the right-field side), v along (0.647,0.763); x = 0.763u + 0.647v, z = -0.647u + 0.763v.
//    Left rail (center-field side) v = -372, right rail (first-base side) v = +115; roof span v -385..+125 (about 510 ft).
//    Fixed roof strips: behind home / third base u -170..-97 (v -385..167), first-base side v 103..167 (u -97..353).
//    Parked panels (stack) sit beyond the bowl at u 395..640; closed lid covers u -97..393. Rail girders and lattice towers
//    run to u 645. Facade: home side pavilions to u -250, first-base side low block to v 205, left wall at v -390,
//    top wall under the stack at u 395.
//  - Stand depths: Crawford Boxes ~30 ft deep, center field ~30 ft, right field ~60 ft, first-base side deeper (about 115 ft
//    to the roof edge) than third-base side (about 85 ft); behind home the stands stop at z ~150.
//  - Teal roofs: five hip-roof and two barrel-vault pavilions on the home side; Union Station block and teal roofs on the
//    left-field side outside the left rail; bullpen lawn and two sheds behind the right-center wall at (103..150, -400..-345).
// FROM TEXT SOURCES (Wikipedia, Clem's Baseball, uni-systems.com): posted distances 315 / 366 / 409 / 370 / 326, wall heights
//  19 / 9 / 7, three roof panels (120 / 240 / 120 ft long along the rails, parabolic section, stacking at the right-field end),
//  brick facade with cream bands, brick clock tower at the home entrance, train over the left-field wall, Union Station.
// LEVEL 4 (photographs 1-8, row counts, sheet probes):
//  A FACADE (photos 1, 2): home block is brick with two rows of arched windows (arch heads), cream bands, a continuous teal copper band
//    on top, then a pale cream upper wall with tall pilasters and a rounded cap (it was brick); gate = three dark arched openings under a
//    flat teal canopy, the ballpark name in plain text on the vault end; clock tower moved to the first-base end of the home facade
//    (photo 2 shows it at the right end, not behind the gate); Union Station rebuilt as a 6-floor block, stone base + red brick shaft,
//    cornice with balustrade, window rows (photo 1); train wall lowered to 36 ft with arched openings (photo 8).
//  B HEIGHTS: main board 124 x 54 ft (text: Astros announcement, 2010); row counts lower 38 / middle 11 / upper 26 (Clem's Baseball);
//    seat rise 1.0 ft/row lower (slope 0.38), 1.85 ft/row upper (slope 0.65, 26 rows x 2.85 ft); upper deck top = 92 ft, club band
//    9-20 ft; train wall 36 ft, light tower 95 ft (photo 8: door about 8 ft = 35 px, train, tower top 275 px over the wall base, scaled up
//    for its larger distance); facade: brick block 54 ft and cream wall to 104 ft from the 60:20:55 px split of brick : teal : cream in
//    photo 2 against 3 floors of 17 ft; Union Station 84 ft (6 window rows x 14 ft, photo 1). Sheet shadows: the LF tower casts a
//    95 ft shadow, so the sun ratio is about 1.0 (45 deg); the 1B stands are shaded from the strip edge (102 ft) to about the foul
//    line, which agrees with ratio 1.0. The wide train-wall shadow band gave only 24 to 36 ft, a weak check.
//  C SEATING (sheet probe along the bowl normal: first white pixel = inner edge of the roof strip): strip edge distance from the foul
//    edge: 1B side 140 ft at the right-field end, falling to 98 (t 0.25), 78 (t 0.33), 58 (t 0.4); behind home 85; 3B side 54 near home
//    rising to 69 toward left field. Upper deck front = that edge (tables above), upper deck depth 64 (1B) to 73 (home, 3B) = the width
//    of the strips (64 / 73 ft). Lower deck depth 108 (RF end), 90 (t 0.3), 86 to 88 (home), 82 to 90 (3B). Right-field end follows the
//    sheet only partly (the strip edge there is 140 ft, the table gives 100) because the seats are hidden by shadow.
//  D BOARDS: main video board 124 x 54 ft at 22 deg, bottom edge 40 ft, face a blank dark grid, slab, frame bars, vertical trusses
//    with diagonals, a catwalk along the bottom and a top service walk, two lattice support legs; a line-score board (58 x 30 ft)
//    on the right-field side and an info board (40 x 22 ft) on the left side, both blank, on legs; ribbon board around the club-level
//    fascia (photos 3, 5, 7); left-field light tower (two lattice legs, catwalk, lamp bank, 95 ft) at the sheet shadow origin
//    (-250,-226); six flagpoles with plain pennants along the train wall top (photo 8).
// STILL ESTIMATED: roof heights (rail 200 ft, ridge 240 ft, strips 100-148 ft), the facade pilaster rhythm, tier details of the middle
//  deck (its 11 rows are folded into the club band), the right-field-end depth, the video board position and bottom edge, board
//  structure details, train position, panel section and overlap, truss and lattice detail, light bank positions, flag colors.
// LEVEL 5 (wide sheet wide.png, 1.64 ft/px; home plate (1244,947), second base (1220,873); wide_survey.png checked against a plan render):
//  A SURROUNDINGS: everything traced in the roof frame (u, v) from a rotated copy of the sheet with a 100 ft grid. The street grid is
//    parallel to the roof frame. Streets (Crawford-type street along the home facade 55 ft, a 60 ft street 640 ft west, north, east and
//    south streets 36 to 45 ft, widths and lane counts read from the sheet), US-59 / I-69 as an elevated 175 ft deck (21 ft, 8 lanes;
//    shadow band on the sheet) with a frontage road and an off-ramp, light rail south of it, about 90 buildings (Union Station annex,
//    apartment courtyards, downtown towers, convention-center halls and garage, warehouses), 14 parking lots, plaza, lawns (Discovery
//    Green, west edge of the sheet), tree rows along the streets and in lots, lamps. The generic apron disc is removed so streets show.
//    Heights from the sheet shadows (sun ratio about 1.0 from level 4) and floor counts; towers 230 to 420 ft, mid-rise 55 to 95 ft.
//  C MATERIALS: facade brick, cream bands and pale walls precast, stone base and Union Station stone, teal roofs and the fixed strips
//    metal roof, girders and lattice steel, window panes glass; roof panels are now opaque 2.5 ft thick membrane shells (they were a thin
//    transparent sheet that let sun through); boards, lawn and sheds use library kinds. Seats keep the generic seat texture.
//  STILL ESTIMATED (level 5): all building heights and the roof-less block interiors, the Discovery Green pond and the far downtown
//    towers, the off-ramp path, the light-rail line, lot boundaries beyond 1,500 ft, tree positions (rows only), facade windows of
//    surrounding buildings (generic bays), the convention-center roof shapes (flat boxes).
// LEVEL 6: Union Station main building redrawn (stone base, brick shaft with two rows of arched windows on three faces, cream cornice,
//  taller central pavilion with teal hip roof; massing from the sheet, window rhythm estimated). Lamp faces of the roof banks and the
//  left-field tower use the lamp material. Buildings use styles (apartment, hotel, office, garage, warehouse, industrial, retail) in place of
//  plain mats; cars on the park lots (85 % game-day fill) and light traffic on the main streets; downtown and industrial infill inside
//  about 1,200 ft (computer only); two enclosed skyway bridges between the convention-center halls and garage; street trees smaller
//  (21 ft) and the 'street' camera moved off the tree row; 'roof' view now looks at the stack end. NOT done: the depressed ramp south-east
//  of the park. STILL ESTIMATED: styles per building (no photo survey), skyway positions, infill (generic), Union Station window bays.
const D2R = Math.PI / 180;
// roof frame: world x = A*u + B*v, z = -B*u + A*v with A=0.763, B=0.647 (u toward right-field side, v toward first base side)
const A = 0.763, B = 0.647, TH = Math.atan2(-A, B);
const XZ = (u, v) => [A * u + B * v, -B * u + A * v];

export default {
  config(rec) {
    return {
      wall: [
        { deg: -45, r: 315, h: 19 }, { deg: -20.6, r: 366, h: 19 }, { deg: -20.55, r: 366, h: 9 },
        { deg: -4.4, r: 410, h: 9 }, { deg: 11.3, r: 419, h: 9 }, { deg: 24, r: 370, h: 9 }, { deg: 24.05, r: 370, h: 7 },
        { deg: 45, r: 326, h: 7 },
      ],
      foulScale: 1, backstop: 52,
      // bowl tables (t 0 = right-field pole, 0.5 = behind home, 1 = left-field pole), see the top comment
      lower: { depth: [[0, 108], [0.1, 104], [0.2, 96], [0.3, 90], [0.35, 86], [0.4, 82], [0.44, 76], [0.47, 75], [0.5, 78], [0.53, 78], [0.56, 76], [0.6, 74], [0.7, 76], [0.78, 80], [0.9, 84], [1, 90]], slope: 0.38, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: [[0, 8], [0.1, 8], [0.2, 8], [0.3, 14], [0.35, 24], [0.4, 28], [0.44, 28], [0.47, 25], [0.5, 22], [0.53, 20], [0.56, 22], [0.6, 24], [0.7, 28], [0.78, 28], [0.9, 26], [1, 28]],
               rise: [[0, 8.9], [0.1, 10.4], [0.2, 13.5], [0.3, 25.8], [0.35, 29.8], [0.4, 32.9], [0.44, 35.2], [0.47, 31.8], [0.5, 23.0], [0.53, 22.3], [0.56, 34.2], [0.6, 35.7], [0.7, 32.6], [0.78, 27.1], [0.9, 22.3], [1, 18.1]],
               depth: [[0, 64], [0.1, 64], [0.2, 64], [0.3, 52], [0.35, 54], [0.4, 54], [0.44, 54], [0.47, 58], [0.5, 68], [0.53, 68], [0.56, 52], [0.6, 52], [0.7, 58], [0.78, 64], [0.9, 68], [1, 72]], slope: 0.65, extent: [0.04, 0.96] },
      outfield: { depth: 34, slope: 0.5, spans: [[-45, -20.6, 30, 0.55], [-20.6, -4.4, 30, 0.5], [11.3, 45, 70, 0.45]],
                  eye: [-4.4, 11.3], eyeHeight: 30, eyeDepth: 30 },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#2c3f66', facade: '#98583f', wall: '#2a4231', cream: '#e3d8b8' },
    };
  },

  build(ctx) {
    const { THREE, G, tools, parts, views } = ctx;
    const { textTexture, wallH, clamp } = tools;
    const low = ctx.lod === 'low';
    const lam = ctx.lam;
    const basic = (c, extra = {}) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, ...extra });

    // ---- palette
    const BRICK = '#98583f', CREAM = '#e3d8b8', STONE = '#cfc4a3', BASE = '#5f5547', STEEL = '#3c4348', GIRDER = '#86a6a0',
      TEAL = '#6a9893', WHITE = '#f2ede0', ROOFGREY = '#c9c1ac', GLASS = '#2a3640', IRON = '#23282b';

    // ---- roof frame group: local x = v, local z = -u, so a panel moved along local z travels along the rails
    const RF = new THREE.Group(); RF.rotation.y = TH; G.add(RF);

    // ---- merged-geometry builder (one draw call per material key), coordinates in the roof frame (u, v, y)
    const mats = {};
    // level 5: library materials by colour key (brick, precast, stone, metal roof, steel, glass); other keys stay matte or unlit
    const MK = { [BRICK]: ['brick', BRICK], [CREAM]: ['precast', CREAM], [STONE]: ['stone', STONE], [BASE]: ['concrete', BASE], [STEEL]: ['steel', STEEL],
      [GIRDER]: ['steel', GIRDER], [TEAL]: ['metalRoof', TEAL], [WHITE]: ['metalRoof', WHITE], [ROOFGREY]: ['concrete', ROOFGREY], '#d9cfae': ['precast', '#d9cfae'],
      '#5d4a3c': ['tile', '#5d4a3c'], '#2b3236': ['steel', '#2b3236'] };
    const matFor = (k) => mats[k] || (mats[k] = MK[k] ? ctx.mat(MK[k][0], MK[k][1]) : k === 'b' + GLASS ? ctx.mat('glass', GLASS) : k[0] === '#' ? lam(k) : k.startsWith('b') ? basic(k.slice(1)) : lam(k));
    const buf = new Map();
    const P = (u, y, v) => [v, y, -u];
    const tri = (k, a, b, c) => { let o = buf.get(k); if (!o) buf.set(k, o = []); o.push(...a, ...b, ...c); };
    const quad = (k, a, b, c, d) => { tri(k, a, b, c); tri(k, a, c, d); };
    // axis-aligned box in (u, v, y)
    const box = (k, u0, u1, v0, v1, y0, y1) => {
      const p = (u, v, y) => P(u, y, v);
      const a = p(u0, v0, y0), b = p(u1, v0, y0), c = p(u1, v1, y0), d = p(u0, v1, y0);
      const e = p(u0, v0, y1), f = p(u1, v0, y1), g = p(u1, v1, y1), h = p(u0, v1, y1);
      quad(k, e, f, g, h); quad(k, a, d, c, b);
      quad(k, a, b, f, e); quad(k, b, c, g, f); quad(k, c, d, h, g); quad(k, d, a, e, h);
    };
    // frustum (hip roof): base rectangle at y0, top rectangle inset by ins (u and v) at y1
    const hip = (k, u0, u1, v0, v1, y0, y1, insU, insV) => {
      const p = (u, v, y) => P(u, y, v);
      const b = [p(u0, v0, y0), p(u1, v0, y0), p(u1, v1, y0), p(u0, v1, y0)];
      const t = [p(u0 + insU, v0 + insV, y1), p(u1 - insU, v0 + insV, y1), p(u1 - insU, v1 - insV, y1), p(u0 + insU, v1 - insV, y1)];
      for (let i = 0; i < 4; i++) quad(k, b[i], b[(i + 1) % 4], t[(i + 1) % 4], t[i]);
      quad(k, t[0], t[1], t[2], t[3]);
    };
    // sloped slab running along u: eave (uA, yA) to ridge (uB, yB), v0..v1, thickness th
    const slabU = (k, uA, yA, uB, yB, v0, v1, th) => {
      const p = (u, v, y) => P(u, y, v);
      const a = p(uA, v0, yA), b = p(uB, v0, yB), c = p(uB, v1, yB), d = p(uA, v1, yA);
      const a2 = p(uA, v0, yA - th), b2 = p(uB, v0, yB - th), c2 = p(uB, v1, yB - th), d2 = p(uA, v1, yA - th);
      quad(k, a, b, c, d); quad(k, a2, d2, c2, b2); quad(k, a, a2, b2, b); quad(k, d, c, c2, d2);
      quad(k, a, d, d2, a2); quad(k, b, b2, c2, c);
    };
    const slabV = (k, vA, yA, vB, yB, u0, u1, th) => {
      const p = (u, v, y) => P(u, y, v);
      const a = p(u0, vA, yA), b = p(u0, vB, yB), c = p(u1, vB, yB), d = p(u1, vA, yA);
      const a2 = p(u0, vA, yA - th), b2 = p(u0, vB, yB - th), c2 = p(u1, vB, yB - th), d2 = p(u1, vA, yA - th);
      quad(k, a, b, c, d); quad(k, a2, d2, c2, b2); quad(k, a, a2, b2, b); quad(k, d, c, c2, d2);
      quad(k, a, d, d2, a2); quad(k, b, b2, c2, c);
    };
    // thin beam between two (u, y, v) points, as a square-section tube
    const beamK = (k, p0, p1, w) => {
      const a = new THREE.Vector3(p0[2], p0[1], -p0[0]), b = new THREE.Vector3(p1[2], p1[1], -p1[0]);
      const dir = b.clone().sub(a); const len = dir.length(); dir.normalize();
      const up = Math.abs(dir.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const s = new THREE.Vector3().crossVectors(dir, up).normalize().multiplyScalar(w / 2), t = new THREE.Vector3().crossVectors(dir, s).normalize().multiplyScalar(w / 2);
      const c = [a.clone().add(s).add(t), a.clone().sub(s).add(t), a.clone().sub(s).sub(t), a.clone().add(s).sub(t)];
      const d = c.map((q) => q.clone().add(dir.clone().multiplyScalar(len)));
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(k, c[i].toArray(), c[j].toArray(), d[j].toArray(), d[i].toArray()); }
    };
    const flush = () => {
      for (const [k, arr] of buf) {
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); g.computeVertexNormals();
        RF.add(new THREE.Mesh(g, matFor(k)));
      }
      buf.clear();
    };

    // ======================================================================================================
    // 1. FACADE (measured rectangle in the roof frame)
    // ======================================================================================================
    const U_ST = -228, U_WALL = -170, U_TOP = 395, V_L = -392, V_R = 205, V_STRIP_OUT = 167;
    // half-disc arch head on a wall face (axis 'v': face at u = f, running along v; axis 'u': face at v = f)
    const arcHead = (axis, f, t, y, r, c) => {
      const n = 6;
      for (let i = 0; i < n; i++) {
        const a0 = Math.PI * i / n, a1 = Math.PI * (i + 1) / n;
        const pt = (a) => axis === 'v' ? P(f, y + Math.sin(a) * r, t + Math.cos(a) * r) : P(t + Math.cos(a) * r, y + Math.sin(a) * r, f);
        tri(c, axis === 'v' ? P(f, y, t) : P(t, y, f), pt(a0), pt(a1));
      }
    };
    // brick wall run with base, pilasters, window rows and cornice. axis 'v': wall along v at u = fixed; 'u': along u at v = fixed
    const wallRun = (axis, fixed, from, to, out, H, opts = {}) => {
      const { bay = low ? 40 : 24, rows = [H * 0.35, H * 0.7], brick = 'b', skip = () => false, tp = 2.6, winH = 14, winW = 8 } = opts;
      const col = opts.col || BRICK;
      const t0 = fixed, t1 = fixed + out * tp;
      if (axis === 'v') box(col, Math.min(t0, t1), Math.max(t0, t1), from, to, 0, H); else box(col, from, to, Math.min(t0, t1), Math.max(t0, t1), 0, H);
      const o1 = fixed + out * (tp + 0.9), o2 = fixed + out * (tp + 0.1);
      const sl = (a, b, y0, y1, c) => {   // band on the outer face
        if (axis === 'v') box(c, Math.min(fixed, o1), Math.max(fixed, o1), a, b, y0, y1); else box(c, a, b, Math.min(fixed, o1), Math.max(fixed, o1), y0, y1);
      };
      sl(from, to, 0, 9, BASE); sl(from, to, H * 0.5 - 1, H * 0.5 + 1, CREAM); sl(from, to, H - 7, H + 1.5, CREAM);
      const wq = (c, t, y, w, h) => {
        if (axis === 'v') quad(c, P(o2, y - h / 2, t - w / 2), P(o2, y - h / 2, t + w / 2), P(o2, y + h / 2, t + w / 2), P(o2, y + h / 2, t - w / 2));
        else quad(c, P(t - w / 2, y - h / 2, o2), P(t + w / 2, y - h / 2, o2), P(t + w / 2, y + h / 2, o2), P(t - w / 2, y + h / 2, o2));
      };
      for (let t = from + bay / 2; t < to - bay / 2 + 0.01; t += bay) {
        if (skip(t)) continue;
        if (axis === 'v') box(CREAM, Math.min(fixed, o1), Math.max(fixed, o1), t - bay / 2 - 1.1, t - bay / 2 + 1.1, 9, H - 7); else box(CREAM, t - bay / 2 - 1.1, t - bay / 2 + 1.1, Math.min(fixed, o1), Math.max(fixed, o1), 9, H - 7);
        rows.forEach((y) => {
          if (opts.arch && !low) { arcHead(axis, o2, t, y + winH / 2, winW / 2 + 1.2, CREAM); arcHead(axis, o2 + 0.02 * out, t, y + winH / 2, winW / 2, 'b' + GLASS); }
          wq('b' + GLASS, t, y, winW, winH);
          if (!low && !opts.arch) wq(CREAM, t, y + winH / 2 + 1, winW + 2.6, 1.8);
        });
      }
    };
    // pale cream wall with pilasters, a banded cap and a rounded cornice (H0 = bottom, H1 = top)
    const CW = '#d9cfae';
    function creamWall(axis, fixed, from, to, out, H0, H1) {
      const t1 = fixed + out * 3, o = fixed + out * 5;
      const bx = (c, a0, a1, f0, f1, y0, y1) => axis === 'v' ? box(c, Math.min(f0, f1), Math.max(f0, f1), a0, a1, y0, y1) : box(c, a0, a1, Math.min(f0, f1), Math.max(f0, f1), y0, y1);
      bx(CW, from, to, fixed, t1, H0, H1);
      bx(CREAM, from, to, fixed, fixed + out * 5.5, H1 - 8, H1 - 5);     // band
      bx(CREAM, from, to, fixed, fixed + out * 7, H1 - 5, H1 + 1.5);       // overhanging cornice
      const bay = low ? 60 : 30;
      for (let t = from + bay / 2; t < to - 2; t += bay) bx(CREAM, t - 2, t + 2, fixed, o, H0, H1 - 8);   // pilasters
    }
    const gateSkip = [];
    // ---- home side: low pavilion block (u -250..-170), teal hip roofs, flat cream roofs, tall brick wall behind
    box(BRICK, U_ST, U_WALL, -415, V_R, 0, 56);
    wallRun('v', U_ST, -415, V_R, -1, 54, { rows: [16, 34], arch: true, skip: (t) => (t > -52 && t < 38) });
    // photo 2: above the brick block the outer wall of the upper deck is pale cream concrete with tall pilasters and a rounded cap
    creamWall('v', U_WALL, -392, V_R, -1, 56, 104);
    box(CREAM, U_ST, U_WALL, -415, V_R, 54, 57);                      // parapet slab over the block
    slabU(TEAL, -243, 57, -170, 69, -415, V_R, 2);                    // photo 2: continuous teal copper band between the brick block and the cream wall
    // teal hip roofs (measured v ranges), flat equipment roofs between
    const hipRoofs = [[-413, -327], [-237, -153], [-67, 17], [110, 190]];
    hipRoofs.forEach(([a, b]) => hip(TEAL, -215, -170, a, b, 60, 76, 10, 12));
    // ---- first-base side: low block to v 205 (gray terrace roof), tall brick wall under the strip
    box(STONE, -170, 360, V_STRIP_OUT, V_R, 0, 44); box(ROOFGREY, -170, 360, V_STRIP_OUT, V_R, 44, 46);
    wallRun('u', V_R, -170, 360, 1, 44, { rows: [20], bay: low ? 44 : 28, arch: true });
    creamWall('u', V_STRIP_OUT, -170, 353, 1, 46, 104);
    // ---- center-field / left side: stone wall carrying the train track, under the left rail
    wallRun('u', V_L, -170, U_TOP, -1, 36, { rows: [20], col: STONE, bay: low ? 44 : 28, arch: true, winH: 13 });
    box(BASE, 60, 335, V_L - 4, V_L + 2, 36, 37.4);
    slabV(TEAL, V_L, 34, -344, 27, -97, U_TOP, 2.5);                        // concourse roof between the wall and the Crawford stands (teal band on the sheet)
    box(CREAM, -97, U_TOP, -366, -362, 25, 28);
    // ---- top side under the stack roof (u 395)
    wallRun('v', U_TOP, V_L, V_STRIP_OUT + 38, 1, 62, { bay: 30, rows: [26, 46] });
    // ---- barrel vaults (instanced geometry, 1 draw call): home entrance and right end
    {
      const vg = new THREE.CylinderGeometry(1, 1, 1, 14, 1, false, 0, Math.PI); vg.rotateZ(Math.PI / 2); // axis along x, arch up
      const items = [[-246, -7, 80, 40, 20], [-125, 211, 36, 56, 16]];  // u center, v center, v width, u length, radius (height)
      const im = new THREE.InstancedMesh(vg, ctx.mat('metalRoof', TEAL), items.length);
      const tm = new THREE.Object3D();
      items.forEach(([u, v, w, len, r], i) => {
        tm.position.set(v, 36, -u); tm.rotation.set(0, Math.PI / 2, 0); tm.scale.set(len, r, w / 2); tm.updateMatrix(); im.setMatrixAt(i, tm.matrix);
      });
      RF.add(im);
    }
    // ---- home gate (photo 2): three dark arched openings under a flat teal canopy, ballpark name in plain text on the vault end
    {
      const gv = -7;
      for (const dv of [-26, -7, 12]) { box('#2b3236', U_ST - 0.6, U_ST + 0.2, gv + dv - 8, gv + dv + 8, 0, 18); arcHead('v', U_ST - 0.7, gv + dv, 18, 8, '#2b3236'); }
      box(TEAL, U_ST - 15, U_ST, gv - 40, gv + 40, 29, 31.5); box(CREAM, U_ST - 15, U_ST, gv - 40, gv + 40, 27.8, 29);
      if (!low) for (const dv of [-40, -14, 12, 38]) box(BASE, U_ST - 14, U_ST - 12, gv + dv - 0.8, gv + dv + 0.8, 0, 28);
      const tx = textTexture((g, w, h) => { g.fillStyle = '#4f6f6b'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8dcbc'; g.font = 'bold 40px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DAIKIN PARK', w / 2, h / 2 + 2); }, 256, 48);
      const sign = ctx.add(new THREE.PlaneGeometry(56, 10.5), new THREE.MeshBasicMaterial({ map: tx }), RF);
      sign.position.set(gv, 44, 266.6);   // plane faces local +z = toward -u (outside)
    }
    // ---- home entrance: brick clock tower beside the barrel vault (plain faces, no numerals)
    const TOWER = { u: -232, v: 224, w: 34, h: 128 };   // photo 2: at the first-base end of the home facade
    box(BRICK, TOWER.u - TOWER.w / 2, TOWER.u + TOWER.w / 2, TOWER.v - TOWER.w / 2, TOWER.v + TOWER.w / 2, 0, TOWER.h);
    box(BASE, TOWER.u - TOWER.w / 2 - 1.5, TOWER.u + TOWER.w / 2 + 1.5, TOWER.v - TOWER.w / 2 - 1.5, TOWER.v + TOWER.w / 2 + 1.5, 0, 10);
    box(CREAM, TOWER.u - TOWER.w / 2 - 1.5, TOWER.u + TOWER.w / 2 + 1.5, TOWER.v - TOWER.w / 2 - 1.5, TOWER.v + TOWER.w / 2 + 1.5, TOWER.h - 8, TOWER.h);
    box(CREAM, TOWER.u - TOWER.w / 2 - 1.5, TOWER.u + TOWER.w / 2 + 1.5, TOWER.v - TOWER.w / 2 - 1.5, TOWER.v + TOWER.w / 2 + 1.5, 92, 95);
    hip('#5d4a3c', TOWER.u - TOWER.w / 2, TOWER.u + TOWER.w / 2, TOWER.v - TOWER.w / 2, TOWER.v + TOWER.w / 2, TOWER.h, TOWER.h + 34, 14, 14);
    {
      const hw = TOWER.w / 2 + 0.7, cy = TOWER.h - 24, r = 7;
      const disc = (c, rr, a) => { for (let q = 0; q < 14; q++) { const a0 = q / 14 * Math.PI * 2, a1 = (q + 1) / 14 * Math.PI * 2; const f = (ang, ra) => a(ang, ra); tri(c, f(0, 0), f(a0, rr), f(a1, rr)); } };
      for (const [du, dv, face] of [[-1, 0, 'u'], [1, 0, 'u'], [0, -1, 'v'], [0, 1, 'v']]) {
        const mk = (ang, ra) => face === 'u' ? P(TOWER.u + du * hw, cy + Math.sin(ang) * ra, TOWER.v + Math.cos(ang) * ra) : P(TOWER.u + Math.cos(ang) * ra, cy + Math.sin(ang) * ra, TOWER.v + dv * hw);
        disc('b#efe6cb', r, mk);
      }
    }
    // ---- Union Station (left-field side, outside the left rail) and its teal roofs
    // photo 1: pale stone base (2 floors), red brick shaft (4 floors), ornate cornice with a balustrade; about 6 floors, 84 ft
    {
      const u0 = 40, u1 = 118, v0 = -480, v1 = -398;
      box(STONE, u0, u1, v0, v1, 0, 28); box(BRICK, u0 + 0.5, u1 - 0.5, v0 + 0.5, v1 - 0.5, 28, 80);
      box(CREAM, u0 - 2, u1 + 2, v0 - 2, v1 + 2, 80, 83); box(CREAM, u0 - 3.5, u1 + 3.5, v0 - 3.5, v1 + 3.5, 83, 86);
      box(CREAM, u0 - 1, u1 + 1, v0 - 1, v1 + 1, 86, 90); box(CREAM, u0 - 1, u1 + 1, v0 - 1, v1 + 1, 28, 30);
      for (let u = u0 + 2; u < u1; u += 15.6) box(CREAM, u - 0.7, u + 0.7, v0 - 3, v0, 86, 90);     // balustrade posts
      hip(TEAL, u0 + 8, u1 - 8, v0 + 8, v1 - 8, 90, 104, 12, 16);
      if (!low) {
        const wn = (c, vf, a0, a1, y, w, h) => { for (let u = a0; u < a1; u += 15.6) quad(c, P(u - w / 2, y, vf), P(u + w / 2, y, vf), P(u + w / 2, y + h, vf), P(u - w / 2, y + h, vf)); };
        for (const y of [6, 17]) wn('b#3b3a33', v0 - 0.3, u0 + 8, u1, y, 6.5, 9);
        for (const y of [35, 48, 61, 73]) { wn('b#3b3a33', v0 - 0.3, u0 + 8, u1, y, 5.5, 8); wn('b#3b3a33', v1 + 0.3, u0 + 8, u1, y, 5.5, 8); }
      }
    }
    // LEVEL 6: Union Station main building (u -231..37, v -523..-414): stone base, brick shaft with arched window rows on the
    // three open sides, cream string course and cornice, a taller central pavilion with a teal hip roof (massing from the sheet, photo 1)
    {
      const x0 = -231, x1 = 37, z0 = -523, z1 = -414, H0 = 62;
      box(BRICK, x0, x1, z0, z1, 0, H0);
      box(STONE, x0 - 4, x1 + 1, z0 - 4, z1 + 4, 0, 20);
      box(ROOFGREY, x0 + 2, x1 - 2, z0 + 2, z1 - 2, H0, H0 + 2);
      const rowsU = [28, 46];
      wallRun('u', z1, x0, x1, 1, H0, { rows: rowsU, bay: low ? 40 : 26, arch: true, winH: 13, col: BRICK });     // south face, toward the park
      wallRun('u', z0, x0, x1, -1, H0, { rows: rowsU, bay: low ? 40 : 26, arch: true, winH: 13, col: BRICK });    // street face
      wallRun('v', x0, z0, z1, -1, H0, { rows: rowsU, bay: low ? 40 : 26, arch: true, winH: 13, col: BRICK });
      // central pavilion: taller block with three tall arched openings (the great hall) and a hip roof
      const p0 = -150, p1 = -44;
      box(BRICK, p0, p1, z0 + 6, z1 - 6, H0, H0 + 20);
      box(CREAM, p0 - 2, p1 + 2, z0 + 4, z1 - 4, H0 + 17, H0 + 21);
      hip(TEAL, p0 - 2, p1 + 2, z0 + 4, z1 - 4, H0 + 21, H0 + 36, 22, 26);
      if (!low) for (const vf of [z0 + 5.8, z1 - 5.8]) for (let u = p0 + 14; u < p1 - 8; u += 34) {
        quad('b' + GLASS, P(u - 7, H0 + 2, vf), P(u + 7, H0 + 2, vf), P(u + 7, H0 + 14, vf), P(u - 7, H0 + 14, vf));
        arcHead('u', vf, u, H0 + 14, 7, 'b' + GLASS);
      }
    }
    box(STONE, 372, 440, -480, -398, 0, 40); hip(TEAL, 372, 440, -480, -398, 40, 58, 8, 30);
    if (!low) {
      const uq = (c, u0, u1, vf, y0, y1) => { for (let u = u0 + 8; u < u1 - 4; u += 16) quad(c, P(u - 3.5, y0, vf), P(u + 3.5, y0, vf), P(u + 3.5, y1, vf), P(u - 3.5, y1, vf)); };
      uq('b#3b3a33', 372, 440, -398.2, 8, 22);
    }
    flush();

    // ======================================================================================================
    // 2. LEFT-FIELD TRAIN: small steam locomotive and tender on the track over the left wall (plain boxes)
    // ======================================================================================================
    {
      const u0 = 165, vT = V_L - 1, y0 = 37.4;
      const L = (c, ua, ub, v0, v1, ya, yb) => box(c, u0 + ua, u0 + ub, vT + v0, vT + v1, y0 + ya, y0 + yb);
      L('#34383a', 0, 24, -3, 3, 3, 9); L('#34383a', 17, 21, -1.6, 1.6, 9, 17); L('#34383a', 0, 4, -4, 4, 9, 20); L('#34383a', -1, 5, -4.7, 4.7, 20, 21.2);
      for (const du of [5, 11, 17]) L('#2a2d2f', du - 2, du + 2, -3.4, 3.4, 0, 6);
      L('#34383a', -16, -2, -3.8, 3.8, 3, 10);
      L('#6a2f27', -24, -17, -3, 3, 3, 8);
      flush();
    }

    // ======================================================================================================
    // 3. BULLPEN LAWN AND SHEDS behind the right-center wall (model coordinates, measured)
    // ======================================================================================================
    {
      const ang = Math.atan2(0.631, 0.775);
      const lawn = ctx.add(new THREE.BoxGeometry(24, 0.8, 66), ctx.mat('grass', '#56703f')); lawn.position.set(129, 8, -375); lawn.rotation.y = ang;
      const shed = (x, z, w, d) => { const s = ctx.add(new THREE.BoxGeometry(w, 9, d), ctx.mat('stucco', '#c9a773')); s.position.set(x, 12.5, z); s.rotation.y = ang;
        const r = ctx.add(new THREE.BoxGeometry(w + 3, 1.4, d + 3), ctx.mat('metalRoof', '#6f6254')); r.position.set(x, 17.8, z); r.rotation.y = ang; };
      shed(113.5, -402, 24, 18); shed(144, -359, 22, 16);
    }

    // ======================================================================================================
    // 4. SCOREBOARDS, VIDEO BOARDS, LIGHT TOWER, FLAGPOLES (all faces blank)
    // ======================================================================================================
    // merged boxes in a group: list of [cx, cy, cz, sx, sy, sz] (group-local), one draw call per material
    const mergeBoxes = (list, mat, parent) => {
      const pos = [];
      const q = (a, b, c, d) => { pos.push(...a, ...b, ...c, ...a, ...c, ...d); };
      for (const [cx, cy, cz, sx, sy, sz] of list) {
        const x0 = cx - sx / 2, x1 = cx + sx / 2, y0 = cy - sy / 2, y1 = cy + sy / 2, z0 = cz - sz / 2, z1 = cz + sz / 2;
        q([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]); q([x0, y0, z0], [x0, y0, z1], [x1, y0, z1], [x1, y0, z0]);
        q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); q([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
        q([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat); parent.add(m); return m;
    };
    // slanted bar between two group-local points (square section w) as a box list entry replacement: returns a mesh added to parent
    const barMesh = (pts, mat, parent, w) => {
      const pos = [];
      for (const [p0, p1] of pts) {
        const a = new THREE.Vector3(...p0), b = new THREE.Vector3(...p1), dir = b.clone().sub(a), len = dir.length(); dir.normalize();
        const up = Math.abs(dir.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
        const s1 = new THREE.Vector3().crossVectors(dir, up).normalize().multiplyScalar(w / 2), t1 = new THREE.Vector3().crossVectors(dir, s1).normalize().multiplyScalar(w / 2);
        const c = [a.clone().add(s1).add(t1), a.clone().sub(s1).add(t1), a.clone().sub(s1).sub(t1), a.clone().add(s1).sub(t1)];
        const d = c.map((x) => x.clone().add(dir.clone().multiplyScalar(len)));
        for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; pos.push(...c[i].toArray(), ...c[j].toArray(), ...d[j].toArray(), ...c[i].toArray(), ...d[j].toArray(), ...d[i].toArray()); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat); parent.add(m); return m;
    };
    const gridTex = (cols, rows, base, line) => {
      const t = textTexture((g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.lineWidth = 1;
        for (let i = 1; i < cols; i++) { g.beginPath(); g.moveTo(i * w / cols, 0); g.lineTo(i * w / cols, h); g.stroke(); }
        for (let j = 1; j < rows; j++) { g.beginPath(); g.moveTo(0, j * h / rows); g.lineTo(w, j * h / rows); g.stroke(); } }, 256, 128);
      return t;
    };
    const matSteel = ctx.mat('steel', '#4a4f52'), matFrame = ctx.mat('precast', '#b6a98a'), matDark = ctx.mat('steel', '#2d3438');
    {
      if (parts.scoreboard) ctx.remove(parts.scoreboard);
      // main video board: 124 x 54 ft (text source, Houston Astros 2010 announcement), right-center field, faces home plate.
      // Position from photos 4, 5 and 8: above the right-center seats under the roof truss, bottom edge about 38 ft above the seats' top row.
      const deg = 22, out = 62, v = tools.wallAt(deg, out, 0);
      const BW = 124, BH = 54, BY = 40;                    // width, height, bottom edge
      const grp = new THREE.Group(); grp.position.set(v.x, 0, v.z); grp.lookAt(0, 0, 0); G.add(grp);   // local +z toward home, +x toward the right-field side
      const faceMat = new THREE.MeshBasicMaterial({ map: gridTex(40, 18, '#161b1f', '#232b31') });
      const panel = (w, h, x, y, z, parent = grp) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceMat); m.position.set(x, y, z); parent.add(m); };
      const fr = [], tr = [];
      const board = (w, h, cx, by, depth) => {
        panel(w, h, cx, by + h / 2, depth / 2 + 0.2);
        fr.push([cx, by + h / 2, 0, w + 3, h + 3, depth]);                                            // slab behind the face
        fr.push([cx, by + h + 1.6, depth / 2, w + 5, 3.2, depth + 3], [cx, by - 1.6, depth / 2, w + 5, 3.2, depth + 3]);                   // top and bottom frame bars
        fr.push([cx - w / 2 - 1.6, by + h / 2, depth / 2, 3.2, h + 6, depth + 3], [cx + w / 2 + 1.6, by + h / 2, depth / 2, 3.2, h + 6, depth + 3]);
      };
      board(BW, BH, 0, BY, 5);
      // back structure: vertical trusses every 20 ft with two chords and diagonals, a catwalk along the bottom and a service walk on top
      const bk = -7;
      for (let x = -BW / 2; x <= BW / 2 + 0.1; x += 20.7) tr.push([[x, BY - 2, bk], [x, BY + BH + 2, bk]]);
      tr.push([[-BW / 2, BY + 3, bk], [BW / 2, BY + 3, bk]], [[-BW / 2, BY + BH - 3, bk], [BW / 2, BY + BH - 3, bk]]);
      if (!low) for (let x = -BW / 2; x < BW / 2 - 1; x += 20.7) { tr.push([[x, BY + 3, bk], [x + 20.7, BY + BH - 3, bk]], [[x + 20.7, BY + 3, bk], [x, BY + BH - 3, bk]]); }
      fr.push([0, BY - 5, -4, BW + 12, 1, 9]);                                                         // catwalk floor
      fr.push([0, BY - 2, -8.5, BW + 12, 0.8, 0.8], [0, BY - 2 , 0.4, BW + 12, 0.8, 0.8], [0, BY + BH + 5, -4, BW - 4, 0.8, 5]);          // handrails, top walk
      // support: two lattice legs and a cross girder from the ground to the catwalk, with side stays down to the back
      for (const x of [-BW * 0.34, BW * 0.34]) {
        fr.push([x, (BY - 6) / 2, bk - 3, 5, BY - 6, 5]);
        const n = low ? 3 : 6; for (let i = 0; i < n; i++) { const y0 = (BY - 6) * i / n, y1 = (BY - 6) * (i + 1) / n; tr.push([[x - 2.5, y0, bk - 3], [x + 2.5, y1, bk - 3]]); }
        tr.push([[x, BY - 6, bk - 3], [x * 1.0, BY - 6, 8]]);
      }
      fr.push([0, BY - 6.5, bk - 1, BW * 0.68 + 6, 3, 3]);
      mergeBoxes(fr, matFrame, grp); barMesh(tr, matSteel, grp, 1.4);
      // secondary boards beside it (blank): line-score board to the right-field side, a smaller ad/info board to the left-field side
      const sec = [];
      const sb = (w, h, cx, by) => { panel(w, h, cx, by + h / 2, 2.7); sec.push([cx, by + h / 2, 0, w + 3, h + 3, 4], [cx, by + h + 1.5, 1, w + 5, 3, 5], [cx, by - 1.5, 1, w + 5, 3, 5]); };
      sb(58, 30, BW / 2 + 40, BY + 4); sb(40, 22, -BW / 2 - 30, BY + 8);
      mergeBoxes(sec, matFrame, grp);
      for (const cx of [BW / 2 + 40, -BW / 2 - 30]) { const bb = [[[cx - 20, BY - 2, -5], [cx + 20, BY + 28, -5]], [[cx + 20, BY - 2, -5], [cx - 20, BY + 28, -5]]]; if (!low) barMesh(bb, matSteel, grp, 1.2); }
      mergeBoxes([[BW / 2 + 40, (BY + 2) / 2, -6, 3, BY + 2, 3], [-BW / 2 - 30, (BY + 2) / 2, -6, 3, BY + 2, 3]], matSteel, grp);
    }
    // long ribbon board on the club-level fascia: a thin dark band with a pale center line, blank
    {
      const N1 = ctx.dims.N1, da = ctx.dims.deckAt, pos = [], pos2 = [];
      const step = low ? 8 : 4;
      let prev = null;
      for (let g = Math.round(N1 * 0.07); g <= Math.round(N1 * 0.93); g += step) {
        const t = g / N1, d = da.d0(g) - 0.3, y = da.h0(g) - 8;
        const a = tools.foulAt(t, d, y), b = tools.foulAt(t, d, y + 3.6), c = tools.foulAt(t, d, y + 1.6), e = tools.foulAt(t, d, y + 2.0);
        if (prev) {
          pos.push(...prev[0].toArray(), ...a.toArray(), ...b.toArray(), ...prev[0].toArray(), ...b.toArray(), ...prev[1].toArray());
          pos2.push(...prev[2].toArray(), ...c.toArray(), ...e.toArray(), ...prev[2].toArray(), ...e.toArray(), ...prev[3].toArray());
        }
        prev = [a, b, c, e];
      }
      for (const [arr, col] of [[pos, '#1d2328'], [pos2, '#8a99a3']]) {
        const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); G.add(new THREE.Mesh(gg, basic(col)));
      }
    }
    // left-field light tower (photo 8): two lattice legs, cross braces, a catwalk and a wide lamp bank; about 95 ft (scaled from a door and the train)
    {
      const grp = new THREE.Group(); grp.position.set(-250, 0, -226); grp.lookAt(0, 0, 0); G.add(grp);
      const H = 95, W = 30, fr = [], tr = [];
      for (const x of [-W / 2, W / 2]) {
        fr.push([x, H / 2, 0, 3.2, H, 3.2]);
        const n = low ? 4 : 9; for (let i = 0; i < n; i++) { const y0 = H * i / n, y1 = H * (i + 1) / n; tr.push([[x - 1.6, y0, 0], [x + 1.6, y1, 0]]); }
      }
      const n = low ? 3 : 7; for (let i = 0; i < n; i++) { const y0 = H * 0.9 * i / n, y1 = H * 0.9 * (i + 1) / n; tr.push([[-W / 2, y0, 0], [W / 2, y1, 0]], [[W / 2, y0, 0], [-W / 2, y1, 0]]); }
      fr.push([0, H - 4, 0, W + 4, 1.4, 3], [0, H + 2.5, 1.5, 66, 8, 3], [0, H - 1, 2, 66, 0.8, 5]);     // cross girder, lamp bank housing, catwalk
      mergeBoxes(fr, matDark, grp); barMesh(tr, matSteel, grp, 1.1);
      const lamps = new THREE.InstancedMesh(new THREE.BoxGeometry(3.2, 2.6, 0.6), ctx.mat('lamp', '#fff1c0'), low ? 12 : 28);
      const tm = new THREE.Object3D(); let k = 0;
      for (let r = 0; r < (low ? 1 : 2); r++) for (let i = 0; i < (low ? 12 : 14); i++) { tm.position.set(-30 + (i + 0.5) * 60 / (low ? 12 : 14), H + 0.2 + r * 3.4 + (low ? 2.5 : 0), 3.3); tm.updateMatrix(); lamps.setMatrixAt(k++, tm.matrix); }
      grp.add(lamps);
    }
    // flagpoles along the top of the train wall (photo 8): plain pennant-shaped flags in muted colours
    {
      const flags = ['#8d4a3c', '#e3d8b8', '#56708a', '#e3d8b8', '#8d4a3c', '#56708a'];
      const nF = low ? 3 : 6;
      for (let i = 0; i < nF; i++) {
        const u = 120 + i * (low ? 80 : 40), vv = V_L - 2;
        box('#d8d2c0', u - 0.4, u + 0.4, vv - 0.4, vv + 0.4, 36, 62);
        box(flags[i % flags.length], u + 0.4, u + 9, vv - 0.15, vv + 0.15, 54, 61);
      }
      flush();
    }

    // ======================================================================================================
    // 5. ROOF: fixed strips, rail girders and towers, three arched panels that slide along the rails
    // ======================================================================================================
    const Y_RAIL = 200, RISE = 40, V_PL = -385, V_PR = 125, V_RL = -372, V_RR = 115, U_END = 645;
    // ---- fixed roof strips (measured): behind home / third-base side, first-base side
    slabU(WHITE, -170, 102, -97, 148, -385, V_STRIP_OUT, 4);
    slabV(WHITE, V_STRIP_OUT, 104, 103, 148, -97, 353, 4);
    box(ROOFGREY, -170, -97, -385, V_STRIP_OUT, 98, 102); box(ROOFGREY, -97, 353, V_STRIP_OUT, V_STRIP_OUT + 1.5, 100, 104);
    // underside rafters of the strips and edge girders
    {
      const nR = low ? 7 : 14;
      for (let i = 0; i <= nR; i++) {
        const v = -385 + (V_STRIP_OUT + 385) * i / nR;
        beamK(STEEL, [-170, 100, v], [-97, 146, v], 1.4); beamK(STEEL, [-170, 101, v], [-134, 112, v], 1.2); beamK(STEEL, [-134, 112, v], [-97, 144, v], 1.0);
      }
      const nU = low ? 7 : 13;
      for (let i = 0; i <= nU; i++) {
        const u = -97 + 450 * i / nU;
        beamK(STEEL, [u, 146, V_STRIP_OUT], [u, 146, 103], 1.4); beamK(STEEL, [u, 102, V_STRIP_OUT], [u, 146, 103], 1.0);
      }
      beamK(GIRDER, [-170, 144, -385], [-97, 150, -385], 2.4);
      beamK(GIRDER, [-97, 148, 103], [353, 148, 103], 3.2); beamK(GIRDER, [-97, 142, 103], [353, 142, 103], 2.0);
      beamK(GIRDER, [-97, 150, -385], [-97, 150, 103], 3.2);
    }
    // ---- platform beside the stack (pale teal roof on lattice, v 125..207, u 353..612)
    box(TEAL, 353, 612, 125, 207, 190, 194); box(GIRDER, 353, 612, 205, 209, 150, 194);
    for (let u = 353; u <= 612; u += 43) { beamK(STEEL, [u, 40, 207], [u + 43, 190, 207], 1.6); beamK(STEEL, [u + 43, 40, 207], [u, 190, 207], 1.6); beamK(STEEL, [u, 190, 125], [u, 190, 207], 1.6); }
    // ---- rail girders (left v -372, right v 115) carried to the stack end, with posts and X-bracing
    {
      const xs = []; const pitch = low ? 94 : 63;
      for (let u = -97; u <= U_END + 0.1; u += pitch) xs.push(u);
      for (const vr of [V_RL, V_RR]) {
        beamK(GIRDER, [-97, Y_RAIL - 6, vr], [U_END, Y_RAIL - 6, vr], 6.5); beamK(STEEL, [-97, Y_RAIL - 20, vr], [U_END, Y_RAIL - 20, vr], 3);
        xs.forEach((u, i) => {
          if (u > 400 || i % 2 === 0) beamK(GIRDER, [u, 0, vr], [u, Y_RAIL - 6, vr], 4.6);
          if (i + 1 < xs.length) { beamK(STEEL, [u, Y_RAIL - 20, vr], [xs[i + 1], Y_RAIL - 6, vr], 1.6); beamK(STEEL, [u, Y_RAIL - 6, vr], [xs[i + 1], Y_RAIL - 20, vr], 1.6); }
        });
        // the stack end: braced towers (tall, lattice) beyond u 395
        for (let i = 0; i + 1 < xs.length; i++) if (xs[i] > 390) { const u = xs[i], un = xs[i + 1]; beamK(STEEL, [u, 10, vr], [un, Y_RAIL - 30, vr], 1.8); beamK(STEEL, [un, 10, vr], [u, Y_RAIL - 30, vr], 1.8); beamK(STEEL, [u, 100, vr], [un, 100, vr], 1.6); }
      }
      // cross girders across the span at both ends of the stack and at the home end
      for (const u of [-97, 395, U_END]) {
        beamK(GIRDER, [u, Y_RAIL - 6, V_RL], [u, Y_RAIL - 6, V_RR], 5);
        const nk = low ? 8 : 16;
        for (let i = 0; i < nk; i++) {
          const v0 = V_RL + (V_RR - V_RL) * i / nk, v1 = V_RL + (V_RR - V_RL) * (i + 1) / nk, vm = (v0 + v1) / 2;
          beamK(STEEL, [u, Y_RAIL - 30, v0], [u, Y_RAIL - 6, vm], 1.6); beamK(STEEL, [u, Y_RAIL - 6, vm], [u, Y_RAIL - 30, v1], 1.6); beamK(STEEL, [u, Y_RAIL - 30, v0], [u, Y_RAIL - 30, v1], 2);
        }
      }
      flush();
    }
    // ---- lamp banks (instanced) along both rails and the strip edges
    {
      const lamps = [], faces = [];
      const tmpO = new THREE.Object3D();
      const addLamp = (u, y, v, ru, rv) => {   // ru, rv: bank length along u / along v
        for (const [arr, s] of [[lamps, 1], [faces, 0.9]]) {
          const p = P(u, y, v); tmpO.position.set(p[0], p[1], p[2]); tmpO.rotation.set(0, 0, 0); tmpO.scale.set(rv * s, 3.6 * s, ru * s); tmpO.updateMatrix(); arr.push(tmpO.matrix.clone());
        }
      };
      const stepR = low ? 70 : 38;
      for (let u = -80; u <= 390; u += stepR) { addLamp(u, Y_RAIL - 26, V_RL + 8, 10, 3); addLamp(u, Y_RAIL - 26, V_RR - 8, 10, 3); }
      for (let u = 410; u <= 640; u += stepR * 1.2) { addLamp(u, Y_RAIL - 26, V_RL + 8, 10, 3); addLamp(u, Y_RAIL - 26, V_RR - 8, 10, 3); }
      for (let v = -370; v <= 160; v += stepR) addLamp(-100, 142, v, 3, 12);
      for (let u = -80; u <= 350; u += stepR) addLamp(u, 140, 100, 12, 3);
      const mkI = (geo, mat, ms) => { const im = new THREE.InstancedMesh(geo, mat, ms.length); ms.forEach((m, i) => im.setMatrixAt(i, m)); RF.add(im); };
      const bx = new THREE.BoxGeometry(1, 1, 1);
      mkI(bx, ctx.mat('steel', '#41484d'), lamps); mkI(bx, ctx.mat('lamp', '#fff1c0'), faces.map((m) => m.clone().multiply(new THREE.Matrix4().makeTranslation(0, -0.2, 0))));
    }
    // ---- panels: arched shells (parabolic across v), ribs underneath, travelling along u
    {
      if (ctx.park && ctx.park.roof) { ctx.park.roof.forEach((r) => { if (r.panel && r.panel.parent) r.panel.parent.remove(r.panel); }); ctx.park.roof.length = 0; }
      const vc = (V_PL + V_PR) / 2, hw = (V_PR - V_PL) / 2;
      const arch = (v) => RISE * (1 - Math.pow((v - vc) / hw, 2));
      const nSeg = low ? 12 : 24;
      const pmat = ctx.mat('membrane', '#ebe6d4');   // level 5: opaque fabric skin (it casts shadow), built as a 2.5 ft thick shell
      const ribGeo = new THREE.BoxGeometry(1, 1, 1);
      const makePanel = (len, uClosed, uOpen, dyOpen) => {
        const pos = [];
        const TK = 2.5;
        const q4 = (a, b, c, d) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
        for (let i = 0; i < nSeg; i++) {
          const v0 = V_PL + (V_PR - V_PL) * i / nSeg, v1 = V_PL + (V_PR - V_PL) * (i + 1) / nSeg;
          const T = (v, z) => [v, arch(v), z], Bm = (v, z) => [v, arch(v) - TK, z];
          q4(T(v0, -len / 2), T(v1, -len / 2), T(v1, len / 2), T(v0, len / 2));             // top skin
          q4(Bm(v0, -len / 2), Bm(v0, len / 2), Bm(v1, len / 2), Bm(v1, -len / 2));         // underside
          q4(T(v0, -len / 2), Bm(v0, -len / 2), Bm(v1, -len / 2), T(v1, -len / 2));         // end caps
          q4(T(v0, len / 2), T(v1, len / 2), Bm(v1, len / 2), Bm(v0, len / 2));
        }
        for (const v of [V_PL, V_PR]) {                                                    // side edges
          const T = (z) => [v, arch(v), z], Bm = (z) => [v, arch(v) - TK, z];
          q4(T(-len / 2), T(len / 2), Bm(len / 2), Bm(-len / 2));
        }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
        const panel = new THREE.Mesh(g, pmat); RF.add(panel);
        // arched ribs hanging under the shell: top chord follows the arch, lower chord 9 ft below, zigzag between
        const ms = [], tmpO = new THREE.Object3D();
        const seg = (p0, p1, th, zc) => {
          const a = new THREE.Vector3(...p0), b = new THREE.Vector3(...p1), dir = b.clone().sub(a);
          tmpO.position.copy(a).add(b).multiplyScalar(0.5); tmpO.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
          tmpO.scale.set(th, dir.length(), th); tmpO.updateMatrix(); ms.push(tmpO.matrix.clone());
        };
        const nRib = Math.max(2, Math.round(len / (low ? 60 : 36)) + 1), nS = low ? 8 : 16;
        for (let r = 0; r < nRib; r++) {
          const z = -len / 2 + len * r / (nRib - 1);
          const top = [], bot = [];
          for (let s = 0; s <= nS; s++) { const v = V_PL + (V_PR - V_PL) * s / nS; top.push([v, arch(v) - 1, z]); bot.push([v, arch(v) - 9, z]); }
          for (let s = 0; s < nS; s++) {
            seg(top[s], top[s + 1], 1.5); seg(bot[s], bot[s + 1], 1.3);
            if (!low || s % 2 === 0) seg(s % 2 ? top[s] : bot[s], s % 2 ? bot[s + 1] : top[s + 1], 0.9);
          }
        }
        const im = new THREE.InstancedMesh(ribGeo, ctx.mat('steel', '#4a5257'), ms.length); ms.forEach((m, i) => im.setMatrixAt(i, m)); panel.add(im);
        ctx.park.roof.push({ panel, closedZ: -uClosed, openZ: -uOpen, closedY: Y_RAIL, openY: Y_RAIL + dyOpen });
        return panel;
      };
      // closed: 120 / 240 / 120 ft panels end to end (u -97 .. 393); open: stacked beyond the bowl (u 397 .. 640)
      makePanel(240, 143, 520, 0);       // large middle panel
      makePanel(126, 330, 590, 11);      // small right-field-side panel
      makePanel(126, -34, 460, 22);      // small home-side panel
      ctx.park._placeRoof();
    }


    // ======================================================================================================
    // 6. SURROUNDINGS (level 5): streets, lots, buildings, freeway, trees, traced from wide_survey.png in the roof frame (u, v)
    // ======================================================================================================
    {
      const E = tools.env;
      // the generic apron disc (y -1.5) would hide the traced streets and lots: remove it
      G.traverse((o) => { if (o.geometry && o.geometry.type === 'CircleGeometry' && o.geometry.parameters.radius < 5000) o.userData.hideMe = true; });
      ctx.remove(G.children.filter((o) => o.userData.hideMe));
      const S = (u, v) => XZ(u, v);
      const R = (u0, u1, v0, v1) => [S(u0, v0), S(u1, v0), S(u1, v1), S(u0, v1)];
      const PL = (pts) => pts.map(([u, v]) => S(u, v));
      const hi = !low;
      E.ground(2500, { color: '#8d8a82' });
      E.config({ cars: 0.3, traffic: 0.12 });
      // --- lots, plazas, lawns (flat areas first)
      const lot = (u0, u1, v0, v1, stripes = true, cars = 0.3) => E.area(R(u0, u1, v0, v1), 'parking', { stripes, cars });
      lot(-283, 300, 271, 397, true, 0.85); lot(403, 631, 294, 397, true, 0.8);   // lots that belong to the park: game-day fill
      lot(-597, -360, 0, 420, false, 0.6); lot(-997, -677, -569, -157, false); lot(-997, -711, 757, 1030);
      lot(745, 1000, -450, -205); lot(745, 1000, -870, -580, false); lot(1110, 1337, -805, -550); lot(1110, 1337, -170, 115, false); lot(1050, 1300, 305, 430);
      lot(-300, 190, 815, 1050); lot(-300, 190, 1130, 1590); lot(354, 591, 790, 955);
      E.area(R(-665, -400, 780, 1020), 'gravel'); E.area(R(1029, 1286, 840, 994), 'gravel');
      E.area(R(-292, -250, -420, 215), 'pavers', { color: '#b9ad94' });       // plaza strip along the home facade
      E.area(R(150, 300, -483, -414), 'pavers', { color: '#98583f' });          // brick-red plaza beside the left-field concourse
      E.area(R(-1800, -1400, -520, 40), 'lawn');                                // Discovery Green (west of the convention center)
      E.area(R(-1700, -1560, -70, 30), 'water');
      E.area(R(614, 660, -150, 200), 'sidewalk');                               // pale service strip east of the stack
      // --- streets (width, lanes, sidewalks from the sheet); u = north-south through the grid, v = across
      const NS = (u, v0, v1, w, o = {}) => E.road([S(u, v0), S(u, v1)], w, { sidewalk: 9, ...o });
      const EW = (v, u0, u1, w, o = {}) => E.road([S(u0, v), S(u1, v)], w, { sidewalk: 9, ...o });
      NS(-330, -1500, 545, 55, { lanes: 4, traffic: 0.25 });                                  // Crawford-type street along the home facade
      NS(-640, -1500, 520, 60, { lanes: 4, traffic: 0.2 }); NS(-690, 800, 1500, 40);
      NS(690, -1300, 545, 40); NS(655, 810, 1600, 40); NS(1040, -1200, 545, 40); NS(1375, -1000, 520, 40); NS(290, 815, 1600, 35);
      EW(-510, -700, 1500, 45, { lanes: 4, traffic: 0.2 }); EW(-895, -700, 1500, 45); EW(-175, 700, 1700, 36); EW(-40, -640, -330, 36); EW(148, 1050, 1750, 36);
      EW(440, -500, 1750, 45, { lanes: 4, traffic: 0.2 }); EW(1115, 0, 1300, 35); EW(1460, 0, 1250, 40); EW(-20, -1800, -640, 50);
      // --- US-59 / I-69: elevated main lanes, frontage road on the south side, an off-ramp toward Crawford-type street
      E.viaduct([S(-1800, 610), S(0, 655), S(1800, 705)], 175, 21, { lanes: 8, spacing: hi ? 100 : 160 });   // elevated lanes: no cars on the deck
      E.road([S(-1800, 730), S(0, 775), S(1800, 825)], 55, { sidewalk: 6, lanes: 4, oneWay: true });
      E.viaduct([S(-900, 560), S(-620, 520), S(-460, 470), S(-380, 420)], 30, (s) => Math.max(3, 20 - s * 0.045), { lanes: 2, spacing: 120 });
      // --- light rail south of the freeway, on the ground
      E.rail([S(-375, 1500), S(-375, 820)], { tracks: 2, y: -2.6, tiesWithin: 1400 });
      // --- buildings: [u0, u1, v0, v1, height, opts]. LEVEL 6: real styles (the default palettes give the variety); only sheds keep an explicit mat
      const bl = [];
      const bld = (u0, u1, v0, v1, h, o = {}) => bl.push({ poly: R(u0, u1, v0, v1), height: h, ...o });
      const ring = (u0, u1, v0, v1, t, h, o = {}) => { bld(u0, u1, v0, v0 + t, h, o); bld(u0, u1, v1 - t, v1, h, o); bld(u0, u0 + t, v0 + t, v1 - t, h, o); bld(u1 - t, u1, v0 + t, v1 - t, h, o); };
      // (Union Station main building: drawn by hand in the facade section)
      bld(614, 660, -150, 200, 14, { mat: 'concrete', color: '#c9c1ac' });
      // apartment courtyards, mid-rises and towers north-west (downtown)
      ring(-574, -317, -1186, -923, 55, 95, { style: 'apartment', floor: 11 }); ring(-231, 20, -831, -603, 45, 90, { style: 'apartment', floor: 11 });
      ring(0, 148, -807, -576, 40, 80, { style: 'apartment', floor: 11 }); ring(160, 347, -807, -576, 40, 80, { style: 'apartment', floor: 11 });
      bld(-242, 32, -1083, -923, 80, { style: 'hotel' }); bld(-494, -323, -866, -786, 60, { style: 'apartment' }); bld(-494, -311, -740, -568, 95, { style: 'hotel' });
      bld(-940, -660, -768, -590, 230, { style: 'office' }); bld(-1306, -1008, -694, -568, 380, { style: 'office' });
      bld(-1317, -1043, -570, -270, 40, { style: 'garage' }); bld(-1120, -1020, -300, -145, 280, { style: 'office' });
      bld(-597, -472, -523, -386, 50, { style: 'warehouse', color: '#a8795c' }); bld(-597, -483, -386, -271, 60, { style: 'apartment' }); bld(-448, -357, -500, -397, 40, { style: 'warehouse', color: '#b08a6c' });
      bld(-597, -357, -203, -88, 40, { style: 'retail' });
      bld(-242, -70, -1300, -1180, 70, { style: 'hotel' }); bld(-425, -334, -1300, -1220, 60, { style: 'apartment' }); bld(-880, -600, -1790, -1620, 140, { style: 'office' }); bld(-180, 0, -1710, -1600, 110, { style: 'office' });
      bld(300, 400, -1700, -1560, 90, { style: 'hotel' }); bld(500, 740, -1790, -1610, 100, { style: 'garage' }); bld(200, 380, -1380, -1270, 70, { style: 'apartment' });
      bld(-860, -620, -1540, -1280, 180, { style: 'office' }); bld(-1200, -960, -1540, -1300, 60, { style: 'garage' });
      bld(-420, -300, -1420, -1220, 90, { style: 'hotel' }); bld(-200, -80, -1400, -1200, 220, { style: 'office' }); bld(320, 420, -1360, -1200, 60, { style: 'apartment' });
      bld(-1600, -1440, -1140, -840, 420, { style: 'office' }); bld(-1520, -1400, -760, -500, 120, { style: 'office' });
      // convention center halls (big precast sheds, kept explicit) and garage (south-west), with two enclosed skyway bridges between them
      bld(-1400, -1065, 15, 495, 75, { mat: 'precast', color: '#d8d2c2' }); bld(-975, -723, 95, 505, 50, { style: 'garage' });
      bld(-975, -723, 0, 95, 100, { style: 'office' });
      bld(-1065, -975, 230, 250, 12, { mat: 'ribbonWindows', color: '#c9c3b2', y: 30, roof: 'flat' }); bld(-1065, -975, 360, 380, 12, { mat: 'ribbonWindows', color: '#c9c3b2', y: 30, roof: 'flat' });
      // east and south low-rise blocks, warehouses, lots' buildings
      bld(836, 1029, -1000, -871, 40, { style: 'warehouse' }); bld(1202, 1356, -486, -364, 55); bld(1189, 1350, -319, -209, 55);
      bld(1414, 1684, -473, -203, 60, { style: 'apartment', floor: 11 }); bld(771, 874, -486, -453, 15, { style: 'retail' });
      bld(758, 874, -164, -23, 22, { style: 'industrial' }); bld(804, 881, 22, 93, 25, { style: 'retail' });
      bld(1408, 1678, -126, 3, 35, { style: 'warehouse' }); bld(1562, 1684, 16, 138, 40); bld(1408, 1479, 3, 118, 35, { style: 'retail' });
      bld(836, 977, 326, 435, 30, { style: 'warehouse' });
      bld(1376, 1646, 351, 474, 30, { style: 'warehouse' }); bld(360, 514, 969, 1084, 35, { style: 'warehouse', color: '#b0906f' });
      bld(341, 598, 1148, 1367, 40, { style: 'warehouse' }); bld(694, 874, 936, 1090, 30, { style: 'retail' });
      bld(797, 932, 1219, 1303, 25, { style: 'industrial' }); bld(669, 932, 1329, 1380, 18, { style: 'industrial' });
      bld(1119, 1273, 1000, 1110, 25, { style: 'retail' }); bld(1337, 1466, 846, 950, 35, { style: 'garage' });
      bld(1337, 1466, 950, 1123, 35, { style: 'warehouse' }); bld(1067, 1234, 1174, 1290, 25, { style: 'warehouse', color: '#a8644a' });
      const keep = low ? bl.filter((b) => b.height >= 90 || Math.abs(b.poly[0][0] ** 2 + b.poly[0][1] ** 2) < 900 ** 2) : bl;
      E.buildings(keep);
      // --- trees (high detail only; the tools add nothing on phones)
      const TR = (u0, v0, u1, v1, sp = 34, o = {}) => E.treeRow([S(u0, v0), S(u1, v1)], sp, { kind: 'deciduous', size: 21, ...o });
      TR(-285, -480, -285, 430);
      TR(648, -450, 648, 430); TR(722, -450, 722, 430, 36, { seed: 5 });
      TR(-250, -492, 700, -492, 36, { seed: 7 }); TR(-250, -530, 700, -530, 36, { seed: 8 });
      TR(-420, 255, 300, 255, 34, { seed: 9 }); TR(-420, 415, 400, 415, 36, { seed: 10 }); TR(-420, 470, 400, 470, 36, { seed: 11 });
      TR(94, -551, 368, -551, 30, { seed: 12 }); TR(94, -405, 368, -405, 30, { seed: 13 });
      for (const v of [880, 940, 1010]) TR(-280, v, 180, v, 55, { seed: v });
      for (const v of [1160, 1230, 1300, 1370, 1440, 1510]) TR(-280, v, 180, v, 60, { seed: v });
      E.lamps([S(-305, -300), S(-305, 400)], { height: 28 }); E.lamps([S(0, 460), S(600, 460)], { height: 28 });
      // LEVEL 6 infill: generic downtown fabric north-west and west, light industrial east, inside about 1,200 ft; all traced things and the park are kept clear
      if (hi) {
        const avoid = [R(-300, 700, -440, 225), R(-1800, 1800, 520, 880), R(-1800, -1380, -540, 60), PL([[-1800, -520], [-1800, 20], [-640, 20], [-640, -520]])];
        E.infill(R(-1100, 200, -1300, -430), { type: 'downtown', seed: 11, avoid, cars: 0.3 });
        E.infill(R(-1000, -340, -430, 520), { type: 'downtown', seed: 12, avoid, cars: 0.3 });
        E.infill(R(740, 1500, -1000, 480), { type: 'industrial', seed: 13, avoid });
      }
    }

    // ---- extra camera views (roof frame points)
    const at = (u, v, y) => { const [x, z] = XZ(u, v); return [x, y, z]; };
    views.gate = { pos: at(-360, 60, 30), look: at(-232, 110, 62), label: 'Clock Tower' };
    views.train = { pos: at(60, -250, 52), look: at(165, -392, 60), label: 'Train Wall' };
    views.district = { pos: at(1250, 900, 1250), look: at(-250, -250, 40), orbit: true, label: 'Neighborhood' };
    views.street = { pos: at(-362, 222, 10), look: at(-232, 150, 52), label: 'Crawford St' };   // level 6: on the street, clear of the tree rows
    views.roof = { pos: at(880, 520, 250), look: at(430, -110, 120), orbit: true, label: 'Roof Stack' };
  },
};
