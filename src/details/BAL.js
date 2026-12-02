// Detail module: Oriole Park at Camden Yards, Baltimore (opened 1992). Units: feet.
// MEASURED FROM THE SURVEY SHEET (survey.png, 1.1 px/ft, home plate = origin, home at mosaic 733,755; second base 807,635):
//  - Outer edge of the green upper-deck roof, 25 stations: right-field end (344,-128), along the first-base side to
//    (236,28), behind home (0,218), up the third-base side to (-425,-200), around the left-field corner
//    (-408,-274) / (-363,-376), and along the long left-field diagonal to its end at (-202,-486). The roof is a
//    shed roof: ~45 ft wide behind home, ~55 ft on the first-base side, 65-80 ft on the left-field side.
//  - Outfield wall corners (2024 layout): LF pole (-235,-235), (-244,-278), (-228,-300), LCF (-131,-353), bullpen
//    notch (-105,-346), deep LCF (-50,-400), CF (30,-402), RCF (120,-355), (168,-305), RF pole (222,-231).
//  - B&O warehouse west wall: line from (148,-600) to (435,-50), 1016 ft long, ~56 ft wide, runs along Eutaw Street.
//  - Batter's eye block x -52..36, z -405..-462 with the lounge and gray roof behind it (x -20..85, z -462..-520).
//  - Left-center bullpens x -150..-55, z -470..-405 (two lawn bullpens, picnic terrace behind).
//  - Right-field stands are shallow (two blocks, ~55-60 ft); left-field stands are as deep as the foul-side bowl (~150 ft).
// FROM TEXT SOURCES (Wikipedia): wall heights (7 ft, right field 21 ft), warehouse length 1016 ft, scoreboard in
//  right field below the flag court, bullpens in left-center, lounge on the batter's eye, field 16 ft below the street.
// LEVEL 4 (photographs 1-8 in refs/BAL, PHOTOS.md):
//  A FACADE (photo 1): cream precast base 0-18 ft with steps, dark recessed openings 18-33 ft under a cream string course (33-38),
//    brick piers with round-headed windows (39-51), stepped cream cornice (52-58), open steel frame with dark glazing up to the eave;
//    bays ~28 ft (was 16); gate towers 44 ft wide x 76 ft tall with a glass slot (17-66 ft) under an arched head, cream quoins and bands,
//    awning, and a plain ballpark-name sign (cream letters on a dark panel) above the home-plate gate; flagpoles along the eave.
//  B HEIGHTS (method): facade cornice 58 ft and tower 76 ft: photo 1, door (8 ft) and lamp-post scale, 4.4 px/ft at the entrance plane;
//    string course 38 ft, same photo. Photo 3 (from the back of the upper deck behind home): pinhole fit from home plate, mound and the
//    centre-field wall gives camera 171 ft behind the plate and 84 ft above the field (horizon row 176, focal 636 px from the wall width
//    LF pole to RF pole); that sets the upper-deck seat plane at 80 ft at 115 ft from the front edge (tier slopes below), the
//    batter's eye 37 ft, the roof front edge about 122-126 ft (roof inner edge Y_IN 122, eave Y_OUT 80 from photos 1 and 3), the light
//    bank centre about 172 ft, the scoreboard face 69-103 ft, ad row 31-69 ft, clock crown to about 135 ft, and the B&O warehouse about
//    112-115 ft. Photo 7 gives the board ratios (face 255 px of 370 px frame; 3.35 px/ft). Rake: lower deck 0.42 (1.26 ft per 3 ft row),
//    upper 0.58 (1.7 ft per row); not measured by row count.
//  C SEATING (sheet, luminance profiles along the bowl normals every 0.05 of t; D0/DL/DEND tables above): first-base side and behind
//    home: lit lower seats end 50-65 ft from the front edge, the club/upper tier starts there (no gap) and runs to 122-138 ft (roof
//    inner edge + 6); third-base side: lower deck ends 78-95 ft, a dark gap of about 10 ft, then the mid/upper tier from 88-105 ft to
//    144-152 ft. The roof outer edge is 145-205 ft from the front edge (it is the wide shed roof on the left-field side).
//    Right-field seats: 58 ft deep, rake 0.38 (stand top about 32 ft, from photo 7); left-field seats 140 ft deep.
//  D BOARDS: main scoreboard and video board in right-center behind the stands, centred at (108, -410) facing home plate (photos 3, 6, 7:
//    its left column touches the end of the batter's eye; the sheet footprint x 153-189 is the Eutaw Street steel behind it):
//    frame of 4 lattice columns (+-56 ft), two catwalk levels with back rails, top truss, blank video face 80 x 34 ft with frame,
//    three blank lower panels, header band, plain clock crown with two finial posts, two flagpoles. Roof-deck canopy on the batter's eye
//    (photo 7), ribbon boards (blank dark strips) along the upper-deck front fascia (photo 5), light banks (photo 3): two lattice masts
//    per tower and a 90 ft truss with lamp panel at about 172 ft.
// FROM TEXT SOURCES (Wikipedia): wall heights (7 ft, right field 21 ft), warehouse length 1016 ft, scoreboard in
//  right field below the flag court, bullpens in left-center, lounge on the batter's eye, field 16 ft below the street.
// STILL ESTIMATED: roof widths (ROOF_W), roof pitch, gate tower positions, bullpen layout, flag court depth, warehouse window rhythm,
//  tier rake (no row count), rise between lower and club tier (17 ft first base side, 10 ft third base side), the board's depth and
//  catwalk spacing, light-mast positions (kept from the earlier sheet reading), left-field seat rake and the left-field tier split.
// LEVEL 5 (wide sheet wide.png, 1.6404 ft/px, calibrated home (1162.5, 985), second base (1203, 919); bearing home -> second base 31.5 deg east of north):
//  A SURROUNDINGS (all through ctx.tools.env, in parts.surroundings):
//    Street grid: Eutaw Street runs south along the warehouse (E1 = (0.463, 0.887)), cross streets run east (E2 = (0.887, -0.463)).
//    MEASURED (traced on the sheet with 100 ft grid crops, +-30-60 ft): Russell Street's two carriageways and the boulevard north of it, Camden
//      Street, Howard Street with its two light-rail tracks, the Camden Line yard (5 tracks) and the wide avenue beside it, the east row-house
//      avenue, the south-east street, the ring road round the south lot, the I-395 approach and its elevated viaduct with two ramps, the south
//      parking lot, the gravel lots, the clay lot, the plaza circle behind home, the Eutaw promenade (v = 372, 62 ft), the wooded lot, about 35
//      traced building footprints (hotel and office blocks, Convention Center halls, industrial roofs, small brick buildings). The sheet shows the
//      warehouse running 83 ft further north and 150 ft further south than level 4 had it (t0 changed from -250 to -80, same 1016 ft length).
//    HEIGHTS: shadows on the sheet, shadow/height ratio about 1.2 (sun about 40 deg up), fitted to the shadow band that the park's own green roof
//      (inner edge 122 ft, outer edge 80 ft) throws onto the seats behind home (band about 100 ft wide), cross-checked with the long shadow of
//      the 300 ft slab north of the park (about 350 ft) and with floor counts (11-14 ft floors). Row houses 28-45 ft (3 floors).
//    ROW HOUSES: generated, not traced one by one. Blocks of two 44 ft rows with an 8 ft alley on a 132 x 340 ft lattice, filled only inside
//      polygons that I traced where the sheet shows houses (west, south-west, south, east), skipping streets and traced buildings.
//    ESTIMATED: Camden Station (position from the sheet, brick body and corner towers simplified), the Bromo Seltzer tower (289 ft; position from its
//      bearing in photograph 2, it lies beyond the sheet edge), the downtown skyline beyond the sheet edge (11 towers, 230-540 ft), the Inner Harbor
//      basin and its shore buildings (about 2,350 ft east-north-east of home, past the sheet), the glass skywalk over Howard Street, ramp heights
//      (28 ft, from the shadow on the sheet), tree positions (street rows, wooded lot, house blocks), lamp posts.
//  C MATERIALS: the facade is library brick with cream precast; towers, quoins and bands are precast; roof is standing-seam metalRoof over a steel
//    soffit; all openings, the board faces, ribbon boards and the clock face are dark reflective glass; frames, masts, rails are steel; the
//    warehouse core is brick with a precast cornice and membrane roof; the batter's eye is dark precast; lounge brick with a metal roof;
//    bullpens stone, grass and gravel; plaza decks concrete. One instanced draw call per material kind. The warehouse window planes keep the
//    painted window texture. Lamp panels and the clock hands stay unlit.
const D2R = Math.PI / 180;
// Roof outer edge, right-field end -> behind home -> left-field end -> end of the left-field diagonal. [x, z]
const ROOF_OUT = [[344, -128], [320, -88], [292, -40], [262, -5], [236, 28], [205, 66], [172, 112], [135, 155], [95, 190], [50, 212],
  [0, 218], [-50, 214], [-100, 200], [-150, 172], [-195, 128], [-228, 100], [-265, 60], [-322, 0], [-377, -100], [-425, -200],
  [-408, -274], [-393, -308], [-363, -376], [-348, -389], [-202, -486]];
// Roof width (outer edge to inner edge) as a function of the fraction of the arc length.
const ROOF_W = [[0, 52], [0.2, 55], [0.4, 46], [0.5, 44], [0.62, 50], [0.78, 66], [0.9, 72], [1, 76]];
const FAC_H = 58, TOWER_H = 76, Y_OUT = 80, Y_IN = 122, ROOF_T = 3.5;
const WALL_PTS = [[-244, -278], [-228, -300], [-131, -353], [-105, -346], [-50, -400], [30, -402], [120, -355], [168, -305]];
// B&O warehouse: west wall line and extent
const WH = { a: [148, -600], b: [435, -50], len: 1016, w: 56, h: 112, t0: -80 };

// Bowl tables sampled every 0.05 of the bowl path (t 0 = right-field pole, 0.5 = behind home, 1 = left-field pole), in feet from the
// front edge of the foul-side seats, read along the normal on the survey sheet (see top comment).
//   D0   = where the club/upper tier starts (first-base side: right behind the lit lower seats; third-base side: behind the dark gap)
//   DL   = back of the lower deck (first-base side it runs 14 ft under the club overhang; third-base side it ends at the gap)
//   DEND = back of the upper-deck seats (roof inner edge + ~6 ft)
const D0 = [58, 62, 58, 64, 62, 58, 56, 55, 52, 52, 56, 92, 90, 92, 88, 88, 105, 105, 105, 105, 105];
const DL = D0.map((v, i) => (i <= 10 ? v + 14 : v - 10));
const DEND = [122, 124, 126, 128, 132, 132, 132, 130, 128, 130, 138, 144, 144, 146, 148, 148, 152, 152, 152, 152, 152];
const zip = (a) => a.map((v, i) => [i / (a.length - 1), v]);

const ang = (x, z) => Math.atan2(x, -z) / D2R;
const rad = (x, z) => Math.hypot(x, z);

export default {
  config(rec) {
    const cor = (x, z, h) => ({ deg: ang(x, z), r: rad(x, z), h });
    const w = [{ deg: -45, r: 333, h: 7 }];
    const lf = [[-244, -278], [-228, -300], [-131, -353], [-105, -346], [-50, -400]];
    lf.forEach(([x, z]) => w.push(cor(x, z, 7)));
    w.push(cor(30, -402, 7), cor(120, -355, 7), cor(168, -305, 7));
    // right-field wall steps up to 21 ft after the right-center corner
    w.push({ ...cor(168, -305, 7), deg: ang(168, -305) + 0.05, h: 21 });
    w.push({ deg: 45, r: 318, h: 21 });
    return {
      wall: w,
      foulScale: 1,
      backstop: 56,
      lower: { depth: zip(DL), slope: 0.42, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: zip(DL.map((v, i) => v - D0[i])), rise: [[0, 17], [0.5, 17], [0.55, 10], [1, 10]], depth: zip(DEND.map((v, i) => v - D0[i])), slope: 0.58, extent: [0.04, 0.96] },
      outfield: { depth: 58, slope: 0.5, spans: [[-45, -20.4, 140, 0.5], [5.1, 45, 58, 0.38]], eye: null, eyeHeight: 36, eyeDepth: 50 },
      skip: { canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#2f5846', facade: '#8a5742', wall: '#26402f', cream: '#d9cdb0' },
    };
  },

  build(ctx) {
    const { THREE, G, parts, views, tools, dims } = ctx;
    const { sweepSolid, textTexture, clamp } = tools;
    const low = ctx.lod === 'low';
    const lam = ctx.lam;
    const basic = (c, extra = {}) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, ...extra });
    ctx.remove(parts.lights); ctx.remove(parts.scoreboard); ctx.remove(parts.batterEye);

    // ---------- helpers
    const tmp = new THREE.Object3D();
    const mat4 = (x, y, z, sx, sy, sz, ry = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const inst = (geo, mat, mats) => {
      if (!mats.length) return null;
      const m = new THREE.InstancedMesh(geo, mat, mats.length);
      mats.forEach((mx, i) => m.setMatrixAt(i, mx)); m.instanceMatrix.needsUpdate = true; G.add(m); return m;
    };
    // One instanced box kit with per-instance colors: every plain box in the module goes into this single draw call.
    // Level 5: one instanced draw call per library material kind ('steel' by default); the instance colour is the tint.
    const KITS = {};
    const kit = (m, col, kind = 'steel') => { const k = KITS[kind] || (KITS[kind] = { m: [], c: [] }); k.m.push(m); k.c.push(new THREE.Color(col)); };
    const kbox = (x0, x1, y0, y1, z0, z1, col, kind) => kit(mat4((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0), col, kind);
    const beam = (a, b, th) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), dir = B.clone().sub(A), len = dir.length();
      tmp.position.copy(A).add(B).multiplyScalar(0.5);
      tmp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      tmp.scale.set(th, len, th); tmp.updateMatrix(); const m = tmp.matrix.clone(); tmp.quaternion.identity(); return m;
    };
    const rep = (t, rx, ry) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
    // resample a polyline to roughly equal spacing; outward normals (away from the field), cumulative length
    const resample = (poly, step) => {
      const pts = [];
      for (let i = 0; i < poly.length - 1; i++) {
        const a = poly[i], b = poly[i + 1], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
        for (let k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
      }
      pts.push(poly[poly.length - 1]);
      const nr = pts.map((p, i) => {
        const a = pts[Math.max(0, i - 2)], b = pts[Math.min(pts.length - 1, i + 2)];
        let nx = b[1] - a[1], nz = -(b[0] - a[0]); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
        if (nx * (p[0] + 10) + nz * (p[1] + 150) < 0) { nx = -nx; nz = -nz; }
        return [nx, nz];
      });
      const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      return { pts, nr, cum, L: cum[cum.length - 1] };
    };
    const frameAt = (F, s) => {
      let i = 1; while (i < F.cum.length - 1 && F.cum[i] < s) i++;
      const f = clamp((s - F.cum[i - 1]) / Math.max(1e-6, F.cum[i] - F.cum[i - 1]), 0, 1), a = F.pts[i - 1], b = F.pts[i];
      let nx = F.nr[i - 1][0] * (1 - f) + F.nr[i][0] * f, nz = F.nr[i - 1][1] * (1 - f) + F.nr[i][1] * f; const l = Math.hypot(nx, nz); nx /= l; nz /= l;
      return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, nx, nz, ry: Math.atan2(nx, nz) };
    };
    const loc = (fr, lx, lz) => [fr.x + lx * fr.nz + lz * fr.nx, fr.z - lx * fr.nx + lz * fr.nz];   // lx along wall, lz outward
    const strip = (P, Q, uLen, vRep) => {
      const pos = [], uv = []; let run = 0;
      for (let i = 0; i < P.length - 1; i++) {
        const seg = Math.hypot(P[i + 1].x - P[i].x, P[i + 1].z - P[i].z), u0 = run / uLen, u1 = (run + seg) / uLen;
        for (const [p, u, v] of [[P[i], u0, 0], [Q[i], u0, vRep], [Q[i + 1], u1, vRep], [P[i], u0, 0], [Q[i + 1], u1, vRep], [P[i + 1], u1, 0]]) { pos.push(p.x, p.y, p.z); uv.push(u, v); }
        run += seg;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.computeVertexNormals(); return g;
    };

    const mergeGeo = (gs) => {
      const pos = [], uv = [];
      gs.forEach((g) => { pos.push(...g.attributes.position.array); uv.push(...g.attributes.uv.array); });
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.computeVertexNormals(); return g;
    };

    // ---------- materials
    const brickCol = '#8a5742', creamCol = '#d9cdb0', roofCol = '#5f7b77', steelCol = '#2f3d3a', glassCol = '#26343a';
    // library materials (world-mapped, so no UVs are needed): brick facade, cream precast, painted steel, dark reflective glass
    const mBrick = ctx.mat('brick', brickCol), mCream = ctx.mat('precast', creamCol), mSteel = ctx.mat('steel', steelCol), mGlass = ctx.mat('glass', glassCol);
    const mBrickT = mBrick;

    // ======================================================================================================
    // ROOF: one shed roof (green steel) over the rear of the upper deck, outer edge measured on the sheet.
    // ======================================================================================================
    const OUT = resample(ROOF_OUT, low ? 30 : 20);
    const widthAt = (f) => { for (let i = 1; i < ROOF_W.length; i++) if (f <= ROOF_W[i][0]) { const [f0, w0] = ROOF_W[i - 1], [f1, w1] = ROOF_W[i]; return w0 + (w1 - w0) * (f - f0) / (f1 - f0); } return ROOF_W[ROOF_W.length - 1][1]; };
    const IN = OUT.pts.map((p, i) => { const w = widthAt(OUT.cum[i] / OUT.L); return [p[0] - OUT.nr[i][0] * w, p[1] - OUT.nr[i][1] * w]; });
    const V3 = (p, y) => new THREE.Vector3(p[0], y, p[1]);
    const Atop = OUT.pts.map((p) => V3(p, Y_OUT)), Abot = OUT.pts.map((p) => V3(p, Y_OUT - ROOF_T));
    const Btop = IN.map((p) => V3(p, Y_IN)), Bbot = IN.map((p) => V3(p, Y_IN - ROOF_T)), Bfr = IN.map((p) => V3(p, Y_IN - 8));
    {
      const wAvg = 58;
      // green standing-seam metal roof on top, painted steel soffit below (3.5 ft thick, so the sun cannot leak through)
      ctx.add(strip(Atop, Btop, 24, wAvg / 24), ctx.mat('metalRoof', roofCol, { scale: 1.2 }));
      ctx.add(strip(Abot, Bbot, 24, wAvg / 24), ctx.mat('steel', '#4a5654'));
      const fas = strip(Abot, Atop, 40, 1), endsG = [0, OUT.pts.length - 1].map((k) => strip([Abot[k], Bbot[k]], [Atop[k], Btop[k]], 40, 1));
      ctx.add(mergeGeo([fas, ...endsG]), ctx.mat('metalRoof', '#7b8d89'));                   // outer fascia and the two end faces
      ctx.add(strip(Bfr, Btop, 16, 1), ctx.mat('steel', '#3f4c49'));   // dark steel fascia on the front edge of the roof
      // frame: column over the facade, rafter under the deck, raker brace
      const steel = [], step = low ? 2 : 1;
      for (let i = 0; i < OUT.pts.length; i += step) {
        const A = OUT.pts[i], B = IN[i], lerp = (w) => [A[0] + (B[0] - A[0]) * w, A[1] + (B[1] - A[1]) * w];
        const c0 = lerp(0.03), g1 = lerp(0.97), m = lerp(0.5);
        steel.push(beam([c0[0], FAC_H, c0[1]], [c0[0], Y_OUT - ROOF_T, c0[1]], 2.2));
        steel.push(beam([c0[0], Y_OUT - ROOF_T - 3, c0[1]], [g1[0], Y_IN - ROOF_T - 3, g1[1]], 1.6));
        if (!low) {
          steel.push(beam([c0[0], FAC_H + 2, c0[1]], [m[0], (Y_OUT + Y_IN) / 2 - ROOF_T - 4, m[1]], 1.2));
          steel.push(beam([m[0], (Y_OUT + Y_IN) / 2 - ROOF_T - 4, m[1]], [g1[0], Y_IN - ROOF_T - 3, g1[1]], 1.0));
        }
      }
      steel.forEach((m) => kit(m, steelCol));
      // roof support columns standing on the upper deck, every other station on the inner third
      const cols = [];
      for (let i = 1; i < OUT.pts.length; i += low ? 4 : 2) {
        const A = OUT.pts[i], B = IN[i], q = [A[0] + (B[0] - A[0]) * 0.8, A[1] + (B[1] - A[1]) * 0.8];
        cols.push(beam([q[0], dims.hTop - 24, q[1]], [q[0], Y_IN - ROOF_T - 4 - (Y_IN - Y_OUT) * 0.2, q[1]], 1.8));
      }
      cols.forEach((m) => kit(m, steelCol));
    }

    // ======================================================================================================
    // FACADE (photo 1, street view of the entrance): cream precast base with steps (0-18 ft), dark recessed openings under a cream
    // string course (18-38 ft), brick piers with round-arched windows (39-51 ft), stepped cream cornice (52-58 ft), then an open steel
    // frame with dark glazing up to the roof eave. Gate towers 44 ft wide, 76 ft tall, with a tall glass slot and an arched head.
    // Outer edge of the roof - 4 ft.
    // ======================================================================================================
    const FAC = resample(ROOF_OUT, 8);
    FAC.pts = FAC.pts.map((p, i) => [p[0] - FAC.nr[i][0] * 4, p[1] - FAC.nr[i][1] * 4]);
    {
      const prof = () => [[-3, 0], [1.2, 0], [1.2, 18], [1.8, 18], [1.8, 19.6], [0, 19.6], [0, 33], [1.7, 33], [1.7, 38], [0, 38], [0, 52],
        [2.2, 52], [2.2, 55], [3.2, 55], [3.2, FAC_H], [-3, FAC_H]];
      ctx.add(sweepSolid(FAC.pts, FAC.nr, prof, [-1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, -1], 0), [mBrickT, mCream]);
    }
    const gateF = low ? [0.1, 0.34, 0.5, 0.78] : [0.08, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92];
    const gates = gateF.map((f) => f * FAC.L);
    const nearGate = (s, pad) => gates.some((g) => Math.abs(s - g) < pad);
    // the home-plate gate is the one nearest to (0, 218); it carries the plain ballpark-name sign
    const homeGate = gates.reduce((b, s) => { const f = frameAt(FAC, s); return Math.hypot(f.x, f.z - 218) < b.d ? { s, d: Math.hypot(f.x, f.z - 218), f } : b; }, { s: -1, d: 1e9 });
    {
      // round-headed window shape: width 1, straight part `st`, semicircular head of radius 0.5
      const archShape = (st) => { const sh = new THREE.Shape(); sh.moveTo(-0.5, 0); sh.lineTo(0.5, 0); sh.lineTo(0.5, st); sh.absarc(0, st, 0.5, 0, Math.PI, false); sh.lineTo(-0.5, 0); return new THREE.ShapeGeometry(sh, low ? 5 : 8); };
      const archWin = archShape(0.2), archTall = archShape(3.0), archSur = archShape(0.2), archSurTall = archShape(2.1);
      const win = [], sur = [], rect = [], pil = [], tallWin = [], tallSur = [];
      const BAY = low ? 40 : 28;
      const nb = Math.floor(FAC.L / BAY), step = FAC.L / nb;
      for (let k = 0; k < nb; k++) {
        const s = (k + 0.5) * step, fr = frameAt(FAC, s);
        if (!nearGate(s, 30)) {
          const p = loc(fr, 0, 0.3), p2 = loc(fr, 0, 0.18);
          win.push(mat4(p[0], 39.6, p[1], 17, 17, 1, fr.ry));                  // arched window, 12 ft tall
          sur.push(mat4(p2[0], 38.6, p2[1], 19.4, 19.4, 1, fr.ry));            // cream arch surround
          rect.push(mat4(p[0], 26.4, p[1], 18, 13.2, 1, fr.ry));               // dark recessed opening under the string course
          if (!low) { const pa = loc(fr, 0, 0.3); rect.push(mat4(pa[0], 64.5, pa[1], step - 5, 11, 1, fr.ry)); }   // dark glazing in the open frame
        }
        const q = loc(fr, step / 2, 0.8);
        pil.push(mat4(q[0], (19.6 + 52) / 2, q[1], 2.2, 52 - 19.6, 1.6, fr.ry));
      }
      pil.forEach((m) => kit(m, creamCol, 'precast'));
      // gate towers
      const tw = [], cap = [], band = [], awn = [], quoin = [], signs = [];
      gates.forEach((s, gi) => {
        const fr = frameAt(FAC, s), p = loc(fr, 0, 6), TW = 44;
        tw.push(mat4(p[0], TOWER_H / 2, p[1], TW, TOWER_H, 16, fr.ry));
        cap.push(mat4(p[0], TOWER_H + 1.5, p[1], TW + 4, 3, 20, fr.ry));
        band.push(mat4(p[0], 37, p[1], TW + 1.2, 2.6, 17.2, fr.ry));
        band.push(mat4(p[0], 52, p[1], TW + 1.2, 1.6, 17.2, fr.ry));
        for (const sx of [-1, 1]) { const q = loc(fr, sx * (TW / 2 - 1.2), 14.2); quoin.push(mat4(q[0], (19.6 + TOWER_H) / 2, q[1], 2.4, TOWER_H - 19.6, 1.2, fr.ry)); }
        const g1 = loc(fr, 0, 14.3), g2 = loc(fr, 0, 14.2);
        tallWin.push(mat4(g1[0], 17, g1[1], 14, 14, 1, fr.ry));               // glass slot with an arched head: 17 -> 66 ft
        tallSur.push(mat4(g2[0], 15.5, g2[1], 20, 20, 1, fr.ry));             // cream surround of the arch
        const dr = loc(fr, 0, 14.4); rect.push(mat4(dr[0], 6, dr[1], 15, 11, 1, fr.ry));   // entrance doors under the awning
        const aw = loc(fr, 0, 18); awn.push(mat4(aw[0], 14.5, aw[1], 17, 1.4, 8, fr.ry));  // dark green awning
        if (s === homeGate.s) signs.push(fr);
      });
      tw.forEach((m) => kit(m, brickCol, 'brick')); cap.concat(band, quoin).forEach((m) => kit(m, creamCol, 'precast')); awn.forEach((m) => kit(m, '#2d4a3c', 'metalRoof'));
      rect.forEach((m) => kit(m, glassCol, 'glass'));
      inst(archWin, mGlass, win);
      inst(archTall, mGlass, tallWin);
      inst(archSur, mCream, sur);
      inst(archSurTall, mCream, tallSur);
      // plain ballpark-name sign above the home gate (cream letters on a dark panel)
      signs.forEach((fr) => {
        const pn = loc(fr, 0, 14.2), pf = loc(fr, 0, 15.4);
        kit(mat4(pn[0], TOWER_H + 9.5, pn[1], 46, 12, 2, fr.ry), '#2f3d3a');
        const tex = textTexture((g, w, h) => {
          g.fillStyle = '#2f3d3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8dcbc'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 62px Georgia, serif';
          g.fillText('ORIOLE PARK', w / 2, h * 0.28); g.fillText('CAMDEN YARDS', w / 2, h * 0.74);
        }, 512, 128);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(44, 11), new THREE.MeshBasicMaterial({ map: tex })); m.position.set(pf[0], TOWER_H + 9.5, pf[1]); m.rotation.y = fr.ry; G.add(m);
      });
    }

    // ======================================================================================================
    // B&O WAREHOUSE: 1016 ft brick block along Eutaw Street beyond right field
    // ======================================================================================================
    {
      const d = new THREE.Vector2(WH.b[0] - WH.a[0], WH.b[1] - WH.a[1]).normalize();
      const nE = new THREE.Vector2(-d.y, d.x); if (nE.x < 0) nE.multiplyScalar(-1);   // pointing east, away from the park
      const at = (t, o) => new THREE.Vector2(WH.a[0], WH.a[1]).addScaledVector(d, t).addScaledVector(nE, o);
      const mid = at(WH.t0 + WH.len / 2, WH.w / 2), ry = Math.atan2(d.x, d.y);
      kit(mat4(mid.x, (WH.h - 3) / 2, mid.y, WH.w, WH.h + 3, WH.len, ry), brickCol, 'brick');       // brick core (from the ground, y = -3)
      kit(mat4(mid.x, WH.h + 1.2, mid.y, WH.w + 2, 2.6, WH.len + 2, ry), '#cfc3a4', 'precast');     // cornice / parapet
      kit(mat4(mid.x, WH.h + 3.6, mid.y, WH.w - 8, 2.2, WH.len - 8, ry), '#4a5558', 'membrane');    // dark roof
      const west = at(WH.t0 + WH.len / 2, -6);
      kit(mat4(west.x, 17, west.y, 12, 1.6, WH.len, ry), '#3d4a47', 'steel');                                // replica ground-floor canopy
      for (const t of [WH.t0 + 120, WH.t0 + WH.len / 2, WH.t0 + WH.len - 120]) { const c = at(t, WH.w / 2); kit(mat4(c.x, WH.h + 12, c.y, 14, 18, 14, ry), creamCol, 'precast'); }
      // window faces: two long planes (west face looks at the park, east face at the street)
      const sideTex = rep(textTexture((g, w, h) => {      // brick with 7 rows of windows, one bay per 20 ft
        g.fillStyle = brickCol; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(40,20,10,0.2)';
        for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 1);
        g.fillStyle = '#2b363c';
        for (let r = 0; r < 7; r++) g.fillRect(14, 10 + r * 17, 36, 11);
        g.fillStyle = '#d2c6a8'; g.fillRect(0, h - 5, w, 5); g.fillRect(0, 0, w, 3);
      }, 64, 128), WH.len / 20, 1);
      const mWs = new THREE.MeshLambertMaterial({ map: sideTex, side: THREE.DoubleSide });
      const pw = at(WH.t0 + WH.len / 2, -0.15), pe = at(WH.t0 + WH.len / 2, WH.w + 0.15);
      const m1 = new THREE.Matrix4().compose(new THREE.Vector3(pw.x, WH.h / 2, pw.y), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.atan2(-nE.x, -nE.y), 0)), new THREE.Vector3(WH.len, WH.h, 1));
      const m2 = new THREE.Matrix4().compose(new THREE.Vector3(pe.x, WH.h / 2, pe.y), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.atan2(nE.x, nE.y), 0)), new THREE.Vector3(WH.len, WH.h, 1));
      inst(new THREE.PlaneGeometry(1, 1), mWs, [m1, m2]);
    }

    // ======================================================================================================
    // RIGHT FIELD: flag court terrace over the 21 ft wall
    // ======================================================================================================
    {
      const [p, n, dg] = tools.span(34, 44.5);
      const wh = (i) => tools.wallH(ctx.spec, dg[i]);
      ctx.add(sweepSolid(p, n, (i) => [[1, wh(i)], [1, wh(i) + 1.2], [20, wh(i) + 1.2], [20, wh(i)]], [2, 2, 2, 2], 2), ctx.M);
      if (!low) ctx.add(sweepSolid(p, n, (i) => [[1.2, wh(i) + 1.2], [1.2, wh(i) + 5], [1.6, wh(i) + 5], [1.6, wh(i) + 1.2]], [1, 1, 1, 1], 1), [mSteel, mSteel]);
    }

    // ======================================================================================================
    // MAIN SCOREBOARD / VIDEO BOARD (photos 3, 6, 7, 8): stands on the back of the right-center stands, centred at (168, -405) on the sheet
    // (steel frame footprint along Eutaw Street at x 153..189, z -435..-373), facing home plate. Sizes by pinhole scale in photo 3 and by
    // ratios in photo 7: video face 80 x 34 ft (69-103 ft up), lower row of three blank panels 96 x 38 ft (31-69 ft), header band 12 ft,
    // clock crown to about 135 ft, lattice columns at +-56 ft. Faces are blank dark panels.
    // ======================================================================================================
    {
      const BX = 108, BZ = -410, fl = Math.hypot(BX, BZ), fx = -BX / fl, fz = -BZ / fl;     // f = unit vector toward home
      const rx = -(-fz), rz = -fx;                                                           // right-hand axis seen from home
      const bry = Math.atan2(fx, fz);
      const P = (u, v, w) => [BX + rx * u + fx * w, v, BZ + rz * u + fz * w];
      const bb = (u, v, w, sx, sy, sz, col, kind) => { const q = P(u, v, w); kit(mat4(q[0], q[1], q[2], sx, sy, sz, bry), col, kind); };
      const bm = (a, b, th, col) => kit(beam(P(...a), P(...b), th), col);
      const dark = '#16221d', panelCol = '#26332e', frameCol = '#3a4743', steel2 = '#2b3835';
      // lower row of blank ad panels, video face, header band
      bb(-35.5, 50, 1.5, 23, 36, 3, panelCol, 'glass'); bb(-1, 50, 1.5, 44, 36, 3, '#1d2b25', 'glass'); bb(36.5, 50, 1.5, 23, 36, 3, panelCol, 'glass');
      bb(0, 50, -3, 98, 40, 6, steel2);                                                      // body behind the lower row
      bb(0, 86, 0, 84, 38, 8, steel2);                                                       // body behind the video face
      bb(0, 86, 4.3, 80, 34, 1.2, dark, 'glass');                                                     // blank video face
      for (const [u, v, sx, sy] of [[0, 103.4, 84, 2.4], [0, 68.6, 84, 2.4], [-41.4, 86, 2.4, 34], [41.4, 86, 2.4, 34]]) bb(u, v, 4.6, sx, sy, 1.6, frameCol);
      bb(0, 109.4, 1, 84, 12, 6, '#2f3d3a'); bb(0, 109.4, 4.2, 70, 8, 0.6, '#3c4a46');       // header band (plain)
      // lattice columns: front and back posts, x-braces, catwalks, top truss
      const H = 122;
      for (const sx of [-1, 1]) {
        const u = sx * 56;
        for (const w of [4, -14]) bb(u, H / 2, w, 2.4, H, 2.4, steelCol);
        bb(u, H / 2, -5, 1, H, 1, steelCol);
        if (!low) for (let k = 0; k < 7; k++) { const v0 = k * H / 7, v1 = (k + 1) * H / 7, a = k % 2 ? 4 : -14, b = k % 2 ? -14 : 4; bm([u, v0, a], [u, v1, b], 0.8, steelCol); bb(u, v1, -5, 1, 0.8, 18.6, steelCol); }
      }
      for (const v of [31, 69, 103]) { bb(0, v, -5, 114, 1.2, 20, steel2); if (!low) bb(0, v + 2, -14.6, 114, 3.4, 0.5, steelCol); }   // catwalk levels with a back rail
      bb(0, 118, -5, 116, 1.4, 20, steelCol);                                                // top truss deck
      if (!low) for (let k = 0; k < 14; k++) { const u0 = -56 + k * 8, u1 = u0 + 8, v0 = k % 2 ? 104 : 118, v1 = k % 2 ? 118 : 104; bm([u0, v0, 4], [u1, v1, 4], 0.7, steelCol); bm([u0, v0, -14], [u1, v1, -14], 0.7, steelCol); }
      bb(0, 112, -14, 114, 1, 1, steelCol); bb(0, 112, 4, 114, 1, 1, steelCol);
      // clock crown (plain clock, no marks): cream drum and dark face, two hands, two finial posts
      const ck = P(0, 126, 3.2);
      const drum = ctx.add(new THREE.CylinderGeometry(7.5, 7.5, 2.6, 24), mCream); drum.rotation.set(Math.PI / 2, 0, -bry); drum.position.set(ck[0], ck[1], ck[2]);
      const face = ctx.add(new THREE.CylinderGeometry(6, 6, 2.8, 24), ctx.mat('glass', '#222d29')); face.rotation.copy(drum.rotation); face.position.copy(drum.position);
      bb(0, 128.4, 4.9, 0.6, 4.4, 0.4, creamCol, 'precast'); bb(1.6, 126, 4.9, 3.2, 0.6, 0.4, creamCol, 'precast');
      bb(0, 118.8, 2.5, 26, 2.2, 3, creamCol, 'precast');
      for (const u of [-24, 24]) { bb(u, 123.5, 2, 1.2, 9, 1.2, steelCol); bb(u, 129, 2, 3, 3, 3, creamCol, 'precast'); }
      // flagpoles on the frame corners
      for (const u of [-56, 56]) { bb(u, 128, 4, 0.7, 20, 0.7, '#cfc3a4', 'precast'); bb(u, 139.5, 4, 1.4, 1.4, 1.4, '#cfc3a4', 'precast'); }
    }

    // ======================================================================================================
    // CENTER FIELD: batter's eye (dark wall, 37 ft by pinhole scale in photo 3) with the roof deck on top (photo 7); left-center bullpens
    // ======================================================================================================
    {
      kbox(-52, 36, -3, 36.5, -462, -404, '#1f3326', 'precast');         // eye block (dark panel wall)
      kbox(-52, 36, 36.5, 37.6, -462, -404, '#b9ab8c', 'concrete');      // roof-deck floor
      kbox(-52, 36, 37.6, 41.2, -405, -404.6, '#3d4a47', 'glass');       // front rail panel
      kbox(-24, 86, -3, 54, -522, -462, '#7a5240', 'brick');             // lounge building
      kbox(-26, 88, 54, 57, -524, -460, '#51615f', 'metalRoof');         // gray roof
      for (const x of [-48, -30, -10, 10, 30]) kbox(x - 0.7, x + 0.7, 37.6, 50, -450.7, -449.3, steelCol);   // canopy posts
      kbox(-52, 36, 50, 51.8, -452, -420, '#4a5558', 'metalRoof');       // deck canopy (dark flat roof)
      if (!low) for (let i = 0; i < 6; i++) kbox(-44 + i * 14.5, -37 + i * 14.5, 41, 42, -441, -434, '#c8793c', 'membrane');   // umbrellas over the deck
      for (const [x0, x1] of [[-150, -108], [-100, -58]]) {              // bullpens: raised lawns behind a low wall
        kbox(x0, x1, -3, 5, -470, -410, '#8d8363', 'stone');
        kbox(x0 + 2, x1 - 2, 5, 5.3, -468, -412, '#6f8c4c', 'grass');
        if (!low) kbox(x0 + 14, x1 - 14, 5.3, 5.6, -440, -414, '#b58258', 'gravel');
      }
      kbox(-152, -56, -3, 12, -472, -468, '#8a5742', 'brick');                    // brick back wall of the bullpens
      kbox(-190, -50, -3, 12, -520, -472, '#cfc3a4', 'concrete');                    // picnic terrace above and behind the bullpens
      if (!low) for (let i = 0; i < 14; i++) kbox(-184 + (i % 7) * 20, -176 + (i % 7) * 20, 18, 19.6, -509 + Math.floor(i / 7) * 20, -501 + Math.floor(i / 7) * 20, '#c8793c', 'membrane');
    }

    // ======================================================================================================
    // RIBBON BOARDS: blank dark LED strips along the upper-deck front fascia (photo 5)
    // ======================================================================================================
    {
      const [rp, rn, ra] = tools.cut(0.1, 0.9);
      const dk = dims.deckAt, mRib = ctx.mat('glass', '#1b2823');
      ctx.add(sweepSolid(rp, rn, (i) => { const g = ra + i, d = dk.d0(g) - 0.5, h = dk.h0(g); return [[d, h - 6], [d, h - 2.4], [d - 0.5, h - 2.4], [d - 0.5, h - 6]]; }, [0, 0, 0, 0], 0), [mRib]);
    }

    // ======================================================================================================
    // LIGHT BANKS: pairs of lattice masts carrying a long horizontal truss with lamp panels (photos 1, 2, 3, 6), top about 180 ft
    // ======================================================================================================
    {
      const H = 165, BL = 40;                                              // mast height, half bank length
      const lampMat = new THREE.MeshBasicMaterial({ map: rep(textTexture((g, w, h) => {
        g.fillStyle = '#3b4643'; g.fillRect(0, 0, w, h); g.fillStyle = '#fbf0c6';
        for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { g.beginPath(); g.arc(5 + i * 10, 6 + j * 10, 3.4, 0, 7); g.fill(); }
      }, 128, 32), 1, 1) });
      const lamps = [];
      for (const [lx, lz] of (low ? [[326, -150], [-210, -468], [-402, -250]] : [[326, -150], [-210, -468], [-402, -250], [-372, -60]])) {
        const ry = Math.atan2(-lx, -(lz + 150)), ux = Math.cos(ry), uz = -Math.sin(ry), nx = Math.sin(ry), nz = Math.cos(ry);
        const s = 3.4;
        for (const k of [-BL * 0.7, BL * 0.7]) {
          const cx = lx + ux * k, cz = lz + uz * k;
          for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) kit(beam([cx + dx * s, 0, cz + dz * s], [cx + dx * 1.3, H, cz + dz * 1.3], 0.9), steelCol);
          if (!low) for (let q = 1; q < 6; q++) { const y = q * H / 6, w = s - (s - 1.3) * q / 6; kit(mat4(cx, y, cz, w * 2, 0.8, 0.8), steelCol); kit(mat4(cx, y, cz, 0.8, 0.8, w * 2), steelCol); }
        }
        kit(mat4(lx, H + 3, lz, BL * 2 + 6, 1.4, 3.4, ry), steelCol);                // lower chord
        kit(mat4(lx, H + 15, lz, BL * 2 + 6, 1.4, 3.4, ry), steelCol);               // upper chord
        if (!low) for (let q = 0; q < 10; q++) { const a = -BL - 3 + q * (BL * 2 + 6) / 10, b = a + (BL * 2 + 6) / 10; kit(beam([lx + ux * a, H + 3, lz + uz * a], [lx + ux * b, H + 15, lz + uz * b], 0.6), steelCol); }
        lamps.push(mat4(lx + nx * 2.4, H + 9, lz + nz * 2.4, BL * 2, 10, 1.6, ry));  // lamp panel facing the field
      }
      inst(new THREE.BoxGeometry(1, 1, 1), lampMat, lamps);
    }

    // ======================================================================================================
    // FLAGPOLES along the roof eave (photo 1: a pole over every second column)
    // ======================================================================================================
    {
      const polesM = [], pitch = low ? 110 : 52;
      for (let s = 20; s < OUT.L - 10; s += pitch) { const fr = frameAt(OUT, s); polesM.push(mat4(fr.x - fr.nx * 2, Y_OUT + 7, fr.z - fr.nz * 2, 0.45, 14, 0.45)); }
      polesM.forEach((m) => kit(m, '#cfc3a4', 'precast'));
    }

    // ---------- flush the box kit: every plain box above is one instanced draw call
    for (const [kind, k] of Object.entries(KITS)) {
      const km = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), ctx.mat(kind, '#ffffff'), k.m.length);
      k.m.forEach((m, i) => { km.setMatrixAt(i, m); km.setColorAt(i, k.c[i]); });
      km.instanceMatrix.needsUpdate = true; km.instanceColor.needsUpdate = true; G.add(km);
    }

    // ======================================================================================================
    // LEVEL 5, A: SURROUNDINGS (everything through ctx.tools.env; traced on the wide sheet, see the top comment)
    // ======================================================================================================
    {
      const E = tools.env, insidePoly = tools.insidePoly;
      const E1 = [0.463, 0.887], E2 = [0.887, -0.463];                 // Eutaw Street grid: E1 runs south along the warehouse, E2 east
      const UVp = (u, v) => [v * E2[0] + u * E1[0], v * E2[1] + u * E1[1]];
      const rectAt = (cx, cz, a, b) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [cx + s * a / 2 * E1[0] + t * b / 2 * E2[0], cz + s * a / 2 * E1[1] + t * b / 2 * E2[1]]);
      const dSeg = (p, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1, t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / l2, 0, 1); return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dz * t); };
      const dPl = (p, pts) => { let m = 1e9; for (let i = 0; i < pts.length - 1; i++) m = Math.min(m, dSeg(p, pts[i], pts[i + 1])); return m; };
      const ribbon = (pts, w) => {                                       // closed polygon of width w around a polyline
        const L = [], Rr = [];
        pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; let nx = -(b[1] - a[1]), nz = b[0] - a[0]; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; L.push([p[0] + nx * w / 2, p[1] + nz * w / 2]); Rr.push([p[0] - nx * w / 2, p[1] - nz * w / 2]); });
        return L.concat(Rr.reverse());
      };
      let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      const areaOf = (p) => { let a = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) a += (p[j][0] + p[i][0]) * (p[j][1] - p[i][1]); return Math.abs(a / 2); };

      E.ground(2500, { color: '#8d8a82' });

      // ---- ground surfaces around the park (plaza, Eutaw Street promenade, parking and gravel lots, lawns, water)
      E.area([[-430, -570], [-300, -600], [-120, -615], [100, -575], [230, -490], [300, -380], [345, -250], [392, -130], [430, -30], [455, 50], [430, 120], [340, 250], [250, 330], [150, 340], [60, 425], [-30, 440], [-130, 400], [-250, 350], [-300, 230], [-345, 100], [-400, -100], [-440, -300]], 'plaza', { color: '#c9bda2', y: -2.45 });
      E.area(ribbon([UVp(-740, 372), UVp(-300, 372), UVp(0, 372), UVp(330, 372)], 62), 'pavers', { color: '#b5917a', y: -2.15 });          // Eutaw Street promenade between the park and the warehouse
      E.area(rectAt(...UVp(-690, 372), 120, 150), 'plaza', { color: '#c4b79c', y: -2.15 });                                                // north plaza at the Camden Street end
      E.area([[-104, 336], [-100, 356], [-78, 376], [-59, 381], [-30, 376], [-10, 356], [-14, 336], [-30, 296], [-59, 291], [-90, 300]], 'pavers', { color: '#b8ab92', y: -2.15 });  // plaza circle behind home
      E.area([[-84, 336], [-72, 322], [-59, 318], [-46, 322], [-34, 336], [-46, 350], [-59, 354], [-72, 350]], 'gravel', { color: '#8a6a50', y: -2.0 });
      E.area([[5, 430], [150, 300], [375, 258], [450, 320], [420, 430], [345, 600], [250, 690], [165, 760], [120, 759], [80, 704], [10, 520]], 'parking', { color: '#6f6e6a', y: -2.3 });    // south parking lot
      E.area([[360, 780], [380, 650], [450, 600], [540, 570], [620, 560], [690, 610], [700, 720], [685, 790], [520, 815], [380, 830]], 'gravel', { color: '#a7a397', y: -2.3 });             // gravel lot inside the loop ramp
      E.area([[335, 960], [560, 925], [800, 910], [800, 1300], [330, 1300]], 'gravel', { color: '#a09c90', y: -2.3 });                                                                   // gravel lot south of the viaduct
      E.area([[423, 45], [509, 36], [573, 136], [536, 218], [445, 173]], 'gravel', { color: '#9a6e55', y: -2.3 });                                                                      // clay lot east of the park
      E.area([[750, -670], [900, -670], [900, -500], [750, -500], [740, -600]], 'parking', { color: '#72716d', y: -2.3 });
      E.area([[1100, -100], [1230, -150], [1430, 230], [1250, 280], [1160, 150]], 'parking', { color: '#6f6e6a', y: -2.3 });                                                              // lot beside the east industrial block
      E.area([[-330, 430], [-200, 470], [-100, 640], [-60, 830], [-290, 900], [-370, 820], [-400, 600]], 'lawn', { color: '#7a7d54', y: -2.3 });                                           // wooded lot west of Russell Street
      E.area([[-1100, -440], [-840, -400], [-720, -270], [-760, -250], [-1000, -230], [-1090, -310]], 'gravel', { color: '#8f8a7c', y: -2.3 });                                           // yard block west of the park
      E.area([[2380, -900], [3400, -900], [3400, 900], [2380, 900]].map(([v, u]) => UVp(u, v)), 'water', { color: '#5a7378', y: -2.1 });                                     // Inner Harbor basin (estimated, beyond the sheet)
      E.area(ribbon([UVp(-900, 2345), UVp(900, 2345)], 70), 'pavers', { color: '#b8aa91', y: -2.05 });                                                                           // harbor promenade

      // ---- streets
      const RD = [
        { p: [[-900, -600], [-800, -420], [-680, -260], [-600, -150], [-510, -10], [-440, 120], [-338, 257], [-220, 430], [-130, 560], [-40, 700], [50, 840], [110, 950], [150, 1100], [195, 1300]], w: 64, lanes: 4 },     // Russell Street, west carriageway
        { p: [[-375, 68], [-215, 323], [-69, 577], [-30, 660]], w: 50, lanes: 3 },                                                                                                                   // east carriageway beside the plaza
        { p: [[-515, -1250], [-505, -1000], [-495, -843], [-479, -713], [-465, -513], [-505, -380], [-540, -200], [-515, -60]], w: 80, lanes: 6 },                                                    // boulevard north of Russell
        { p: [[-483, -591], [-300, -620], [-180, -643], [-41, -704], [80, -730]], w: 44, lanes: 4 },                                                                                                // Camden Street
        { p: [[120, -1500], [150, -1250], [225, -1050], [300, -900], [383, -747]], w: 62, lanes: 4, lines: false },                                                                                  // Howard Street (light rail in the middle)
        { p: [[300, -950], [440, -760], [520, -640], [660, -500], [900, -110], [1150, 320], [1330, 600]], w: 80, lanes: 6 },                                                                         // wide avenue east of the rail yard
        { p: [[1020, -750], [1110, -520], [1350, -160], [1550, 130], [1620, 400]], w: 44, lanes: 2 },                                                                                               // avenue through the east row houses
        { p: [[1000, -1000], [1250, -1150], [1550, -1300]], w: 60, lanes: 4 },
        { p: [[385, 520], [470, 440], [560, 380], [640, 330], [740, 290], [850, 250]], w: 50, lanes: 4 },                                                                                           // street south-east of the park
        { p: [[10, 425], [5, 520], [90, 700], [175, 765], [260, 740], [350, 640], [440, 480], [500, 360]], w: 26, lanes: 2, lines: false },                                                          // ring road around the south lot
        { p: [[-1586, 300], [-1300, 436], [-1082, 593], [-900, 700], [-780, 790]], w: 90, lanes: 6 },                                                                                              // approach to the I-395 viaduct
        { p: [[-1020, 300], [-1012, 640]], w: 40, lanes: 2 },
        { p: [[-1286, 955], [-1150, 800], [-1041, 654]], w: 40, lanes: 2 },
      ];
      RD.forEach((r) => E.road(r.p, r.w, { lanes: r.lanes, lines: r.lines, sidewalk: r.w > 60 ? 12 : 9 }));
      // elevated I-395 viaduct on the south side, and the loop ramps
      const rampUp = (s) => Math.min(28, s * 0.06);
      E.viaduct([[-900, 805], [-700, 870], [-520, 935], [-318, 960], [-182, 945], [0, 914], [227, 877], [500, 845], [800, 832], [1050, 820]], 95, rampUp, { lanes: 6, spacing: 90 });
      E.viaduct([[300, 795], [355, 677], [418, 595], [500, 532], [591, 518], [673, 559], [691, 641], [673, 732], [655, 777]], 30, 26, { lanes: 2, spacing: 70, lines: false });
      E.viaduct([[364, 940], [300, 1032], [282, 1123], [291, 1250]], 28, (s) => Math.max(0, 26 - s * 0.075), { lanes: 2, spacing: 70, lines: false });
      // rail: light rail on Howard Street, then the Camden Line yard along the warehouse
      E.rail([[132, -1250], [210, -1051], [314, -903], [383, -747]], { tracks: 2, y: -1.8 });
      E.rail([[383, -747], [510, -490], [750, -100], [930, 200], [1100, 480], [1250, 790]], { tracks: 5 });
      E.rail([[-420, 1000], [-250, 1015], [-60, 1012], [100, 1040], [190, 1120]], { tracks: 2 });                  // rails south of the viaduct
      // glass skywalk over Howard Street (beam bridge)
      E.bridge([[150, -1062], [285, -1135]], { type: 'beam', width: 16, height: 38, color: '#8a8f88' });

      // ---- buildings traced from the wide sheet: footprint polygon p, height h (ft), material m, colour c, floor height f
      const SB = [
  {p:[[-492,-778],[-284,-916],[-93,-730],[-319,-591]],h:95,m:'precast',c:'#b9b3a2',f:14},
  {p:[[-275,-938],[-228,-947],[-93,-739],[-132,-713]],h:300,m:'windows',c:'#a8adab',f:11},
  {p:[[-163,-990],[-7,-1064],[54,-903],[-41,-817]],h:85,m:'precast',c:'#c4bda9',f:13},
  {p:[[-639,-695],[-570,-743],[-492,-695],[-492,-591],[-570,-565]],h:105,m:'windows',c:'#b0a998'},
  {p:[[-639,-1051],[-440,-1189],[-362,-1085],[-483,-990],[-501,-955],[-596,-973]],h:240,m:'windows',c:'#9fa7a6',f:11},
  {p:[[-319,-1250],[-102,-1250],[-102,-1137],[-180,-1142],[-319,-1163]],h:60,m:'precast',c:'#cbc5b4'},
  {p:[[115,-713],[175,-791],[219,-739],[158,-678]],h:55,m:'brick',c:'#8f5f4a'},
  {p:[[-84,-1655],[80,-1767],[201,-1577],[28,-1482]],h:290,m:'windows',c:'#7d8a95',f:11},
  {p:[[305,-1896],[417,-1905],[417,-1750],[305,-1775]],h:95,m:'precast',c:'#c9c3b2'},
  {p:[[434,-1870],[719,-1914],[719,-1672],[451,-1655]],h:85,m:'precast',c:'#cfc9b8'},
  {p:[[287,-1568],[382,-1594],[382,-1482],[296,-1473]],h:60,m:'brick',c:'#9a7a62'},
  {p:[[123,-1793],[166,-1827],[296,-1655],[244,-1620]],h:230,m:'windows',c:'#b4b2a6',f:11},
  {p:[[-291,-1335],[-145,-1387],[-6,-1326],[-41,-1240],[-205,-1145],[-300,-1223]],h:70,m:'precast',c:'#bdb8a8'},
  {p:[[-300,-1551],[-205,-1585],[-196,-1447],[-300,-1439]],h:190,m:'windows',c:'#aab2b0'},
  {p:[[-188,-1447],[-15,-1516],[2,-1404],[-136,-1309]],h:110,m:'windows',c:'#a39e8f'},
  {p:[[166,-1240],[305,-1197],[184,-1119],[106,-1171]],h:45,m:'precast',c:'#bcb6a4'},
  {p:[[-1430,-490],[-1280,-570],[-1210,-470],[-1350,-380]],h:55,m:'precast',c:'#d2cfc4'},
  {p:[[-1200,-750],[-1120,-780],[-1000,-620],[-1070,-560]],h:60,m:'precast',c:'#d0cdc2'},
  {p:[[-730,-450],[-650,-470],[-600,-400],[-670,-350]],h:50,m:'brick',c:'#7e6a5a'},
  {p:[[-1500,-380],[-1440,-400],[-1400,-300],[-1460,-240]],h:70,m:'windows',c:'#b8b4a6'},
  {p:[[-1500,-180],[-1430,-200],[-1380,-80],[-1460,-40],[-1500,-100]],h:55,m:'precast',c:'#c7c1b0'},
  {p:[[-670,-110],[-630,-125],[-600,-20],[-635,-10]],h:40,m:'precast',c:'#c8c4b8'},
  {p:[[-1095,818],[-1000,791],[-945,859],[-1027,920]],h:40,m:'precast',c:'#7c8085'},
  {p:[[-1136,1023],[-1027,948],[-932,1057],[-1027,1132]],h:38,m:'precast',c:'#d8d6cf'},
  {p:[[-1327,791],[-1191,723],[-1157,805],[-1286,859]],h:36,m:'precast',c:'#6f7378'},
  {p:[[-455,1173],[-243,1159],[-230,1432],[-455,1473]],h:32,m:'concrete',c:'#8e7f6c'},
  {p:[[-455,1630],[-291,1602],[-277,1705],[-455,1773]],h:36,m:'precast',c:'#d9d8d2'},
  {p:[[-455,1186],[-282,1159],[-273,1250],[-455,1250]],h:28,m:'concrete',c:'#98907f'},
  {p:[[-127,1141],[0,1127],[82,1159],[82,1250],[-127,1250]],h:28,m:'concrete',c:'#9a917f'},
  {p:[[860,-420],[1040,-530],[1090,-450],[920,-330]],h:42,m:'precast',c:'#cfd0cb'},
  {p:[[970,-330],[1080,-420],[1200,-280],[1290,-180],[1230,-140],[1090,-140]],h:38,m:'precast',c:'#d2d3ce'},
  {p:[[880,-550],[940,-555],[945,-500],[890,-500]],h:22,m:'precast',c:'#d8d3c4'},
  {p:[[840,-600],[920,-600],[920,-530],[840,-530]],h:26,m:'brick',c:'#8a6a55'},
  {p:[[450,-460],[520,-450],[520,-380],[450,-390]],h:30,m:'precast',c:'#d3cfc2'},
  {p:[[427,-445],[473,-465],[527,-409],[473,-350]],h:30,m:'precast',c:'#d9d4c6'}
];
      const bigEnough = (b) => !low || b.h >= 100 || areaOf(b.p) > 18000;
      E.buildings(SB.filter(bigEnough).map((b) => ({ poly: b.p, height: b.h, mat: b.m, color: b.c, floor: b.f || 12, base: b.m === 'windows' && b.h > 150 ? { mat: 'stone', height: 24, color: '#b3a68e' } : undefined, roof: 'flat' })));
      // Convention Center (long low halls)
      E.buildings([
        { poly: rectAt(547, -1030, 740, 300), height: 70, mat: 'precast', color: '#cfd0cb', roof: 'flat' },
        { poly: rectAt(960, -1495, 230, 620), height: 55, mat: 'precast', color: '#d2d3ce', roof: 'flat' },
        { poly: rectAt(990, -1745, 120, 260), height: 40, mat: 'precast', color: '#cdcdc8', roof: 'flat' },
      ]);
      // Camden Station: red brick, cream base, hipped metal roof and corner towers
      {
        const cs = [200, -790];
        E.building(rectAt(cs[0], cs[1], 80, 200), 58, { mat: 'windows', floor: 18, color: '#9d6049', base: { mat: 'precast', height: 16, color: '#cdbf9f' }, roof: 'hip', pitch: 0.22, roofMat: 'metalRoof', roofColor: '#5f6f68' });
        for (const t of [-85, 0, 85]) { const c = [cs[0] + t * E2[0] + (t === 0 ? 34 : 0) * E1[0], cs[1] + t * E2[1] + (t === 0 ? 34 : 0) * E1[1]]; E.building(rectAt(c[0], c[1], 26, 26), t === 0 ? 112 : 96, { mat: 'brick', color: '#94583f', base: { mat: 'precast', height: 20, color: '#cdbf9f' }, roof: 'hip', pitch: 1.1, roofMat: 'metalRoof', roofColor: '#5f6f68' }); }
      }
      // Bromo Seltzer clock tower (289 ft, estimated position from the bearing in photograph 2; it lies past the sheet edge)
      {
        const bt = [225, -2060];
        E.building(rectAt(bt[0], bt[1], 46, 46), 150, { mat: 'brick', color: '#b7a88c', roof: 'flat' });
        E.building(rectAt(bt[0], bt[1], 38, 38), 55, { mat: 'brick', color: '#b9ab90', y: 147, roof: 'flat' });
        E.building(rectAt(bt[0], bt[1], 44, 44), 36, { mat: 'precast', color: '#cfc5aa', y: 202, roof: 'flat' });                 // clock stage (plain)
        E.building(rectAt(bt[0], bt[1], 34, 34), 50, { mat: 'metalRoof', color: '#6f7d74', y: 238, roof: 'hip', pitch: 1.6, roofMat: 'metalRoof', roofColor: '#6f7d74' });
      }
      // Inner Harbor shore: a row of mid-rise hotels and offices on the promenade (estimated, past the sheet edge)
      E.buildings([[-700, 120, 70], [-520, 90, 150], [-330, 130, 110], [-120, 90, 200], [60, 110, 90], [250, 80, 130], [420, 120, 170], [640, 90, 100]]
        .filter((b) => !low || b[2] >= 110).map(([u, a, h], i) => [rectAt(...UVp(u, 2230), a, 100), h, { mat: i % 3 === 1 ? 'precast' : 'windows', color: ['#a4aaa6', '#bdb7a6', '#98a1a3'][i % 3], floor: 12 }]));
      // downtown skyline north of the sheet (estimated heights and positions; glass and stone towers)
      E.buildings([
        [rectAt(-1450, -1650, 90, 80), 390, { mat: 'windows', color: '#9aa4a6', floor: 12 }], [rectAt(-1050, -1850, 100, 90), 470, { mat: 'windows', color: '#aab0ad', floor: 12 }],
        [rectAt(-700, -2000, 80, 80), 330, { mat: 'windows', color: '#b4b0a2', floor: 12 }], [rectAt(-300, -2150, 110, 100), 540, { mat: 'windows', color: '#a2aaa8', floor: 12 }],
        [rectAt(60, -2220, 120, 90), 300, { mat: 'windows', color: '#aaa89a', floor: 12 }], [rectAt(440, -2150, 90, 80), 410, { mat: 'windows', color: '#9ea8aa', floor: 12 }],
        [rectAt(800, -2050, 100, 90), 360, { mat: 'windows', color: '#b0ada0', floor: 12 }], [rectAt(1150, -1860, 90, 90), 280, { mat: 'windows', color: '#aaaea8', floor: 12 }],
        [rectAt(-1250, -1950, 120, 90), 250, { mat: 'precast', color: '#c2bba8', floor: 12 }], [rectAt(-560, -2250, 110, 100), 260, { mat: 'precast', color: '#c6bfac', floor: 12 }],
        [rectAt(640, -2250, 120, 90), 230, { mat: 'precast', color: '#c2bba8', floor: 12 }],
      ].filter((b) => !low || b[1] > 250));

      // ---- row houses (brick, three floors): blocks of two rows on the Pigtown / Ridgely's Delight street grid, filled where the sheet shows houses
      const REG = [
        { p: [[-1500, -260], [-1150, -300], [-980, -120], [-860, -60], [-700, 0], [-560, 100], [-480, 300], [-440, 560], [-560, 640], [-760, 720], [-900, 690], [-1100, 525], [-1300, 360], [-1500, 260]], n: 1 },
        { p: [[-1560, 820], [-1230, 740], [-1000, 900], [-880, 1000], [-880, 1500], [-1200, 1700], [-1450, 1400]], n: 2 },
        { p: [[-820, 1000], [-600, 1050], [-560, 1500], [-800, 1500]], n: 3 },
        { p: [[1080, -700], [1250, -800], [1500, -1000], [1800, -1000], [1950, -800], [1950, 500], [1700, 600], [1400, 450], [1250, 200], [1130, -80], [1080, -300]], n: 4, swap: true },
        { p: [[-1500, -700], [-1300, -700], [-1260, -420], [-1500, -330]], n: 5 },
      ];
      const BRK = ['#a4684f', '#9a6650', '#ad755a', '#8f6250', '#a77a62', '#97705a', '#b48064'], PNT = ['#b9ad96', '#a89f8e', '#c1b49a'];
      const OCC = SB.map((b) => b.p).concat([rectAt(547, -1030, 740, 300), rectAt(960, -1495, 230, 620), [[860, -530], [1290, -480], [1290, -100], [860, -100]], [[1100, -100], [1230, -150], [1430, 230], [1250, 280]], [[-1100, -440], [-720, -270], [-1000, -230]]]);
      const houses = [], hTrees = [];
      const roadsNear = RD.map((r) => [r.p, r.w / 2 + 22]);
      const clear = (pt) => !roadsNear.some(([p, d]) => dPl(pt, p) < d) && !OCC.some((q) => insidePoly(q, pt[0], pt[1]));
      const ROOFS = ['#6f6d68', '#8a8780', '#7d7a72', '#9a958a'];
      for (const R of REG) {
        const PU = 132, PV = 340;                                       // two 44 ft rows back to back (8 ft alley), 36 ft street; 300 ft blocks
        for (let u0 = -1900; u0 < 2300; u0 += PU) for (let v0 = -2200; v0 < 2300; v0 += PV) {
          const mk = (uu, vv) => (R.swap ? UVp(vv, uu) : UVp(uu, vv));     // swap: rows run along E1 (the east neighbourhood)
          const bc = mk(u0 + 48, v0 + 150), bc2 = mk(u0 + 48, v0 + 60);
          if (!insidePoly(R.p, bc[0], bc[1]) && !insidePoly(R.p, bc2[0], bc2[1])) continue;
          if (low && Math.hypot(bc[0], bc[1]) > 1150) continue;
          for (const ru of [0, 52]) {
            let v = v0 + 3 + rnd() * 8;
            while (v < v0 + 312) {
              const len = 70 + rnd() * 90, vv = Math.min(len, v0 + 318 - v), cu = u0 + 4 + ru + 22, cv = v + vv / 2, ctr = mk(cu, cv);
              const ends = [mk(cu, v + 3), mk(cu, v + vv - 3)];
              if (vv > 30 && insidePoly(R.p, ctr[0], ctr[1]) && clear(ctr) && ends.every(clear)) {
                const h = 28 + Math.floor(rnd() * 3) * 5 + (rnd() < 0.1 ? 12 : 0);
                const pt = rnd() < 0.85;
                houses.push({ poly: R.swap ? rectAt(ctr[0], ctr[1], vv, 44) : rectAt(ctr[0], ctr[1], 44, vv), height: h, mat: pt ? 'brick' : 'stucco', color: pt ? BRK[Math.floor(rnd() * BRK.length)] : PNT[Math.floor(rnd() * PNT.length)], roof: 'flat', roofColor: ROOFS[Math.floor(rnd() * ROOFS.length)] });
                if (rnd() < 0.55) { const t = mk(cu + (ru ? 34 : -34), cv + (rnd() - 0.5) * vv * 0.6); if (clear(t)) hTrees.push(t); }
              }
              v += vv + 4 + rnd() * 6;
            }
          }
        }
      }
      E.buildings(houses);

      // ---- trees: street rows, the Russell Street median, the wooded lot and the harbor promenade
      if (!low) {
        const tr = [];
        E.treeRow(RD[0].p.slice(4), 38, { offset: 52, size: 30, seed: 11 }); E.treeRow(RD[0].p.slice(4), 38, { offset: -42, size: 30, seed: 12 });
        E.treeRow([[-375, 68], [-215, 323], [-69, 577]], 34, { offset: -42, size: 32, seed: 13 }); E.treeRow([[-375, 68], [-215, 323], [-69, 577]], 34, { offset: 38, size: 28, seed: 14 });
        E.treeRow([[-515, -1250], [-505, -1000], [-495, -843], [-479, -713], [-465, -513], [-505, -380], [-540, -200]], 42, { offset: 54, size: 30, seed: 15 });
        E.treeRow(RD[3].p, 40, { offset: 36, size: 26, seed: 16 }); E.treeRow(RD[5].p, 48, { offset: 56, size: 30, seed: 17 });
        E.treeRow([UVp(-700, 346), UVp(300, 346)], 36, { size: 26, seed: 18 });                                                      // trees beside the Eutaw promenade
        E.treeRow([[-120, 400], [-20, 445], [60, 430], [150, 345], [250, 335], [330, 255], [420, 140]], 34, { offset: -34, size: 26, seed: 19 });
        const lot = [[-330, 430], [-200, 470], [-100, 640], [-60, 830], [-290, 900], [-370, 820], [-400, 600]];
        for (let i = 0; i < 90; i++) { const x = -400 + rnd() * 340, z = 430 + rnd() * 470; if (insidePoly(lot, x, z)) tr.push([x, z]); }
        E.trees(tr, { size: 30, seed: 21 }); E.trees(hTrees, { size: 26, seed: 23 });
        E.treeRow([UVp(-900, 2290), UVp(900, 2290)], 40, { size: 28, seed: 22 });
        E.lamps([...Array(16)].map((_, i) => UVp(-640 + i * 60, 372 + (i % 2 ? 24 : -24))), { height: 22, seed: 31 });
      }
    }

    // ---------- extra views
    { const f = homeGate.f; views.gate = { pos: [f.x + f.nx * 125, 10, f.z + f.nz * 125], look: [f.x + f.nx * 6, 52, f.z + f.nz * 6], label: 'Gate' }; }
    views.district = { pos: [-1250, 1150, 1500], look: [120, 20, -700], orbit: true, label: 'Neighborhood' };
    views.street = { pos: [236, 13, -1075], look: [214, 48, -790], label: 'Howard Street' };
    views.roof = { pos: [-120, 150, 330], look: [-60, 80, 120], label: 'Roof', orbit: false };
    views.eutaw = { pos: [292, 9, -260], look: [246, 40, -349], label: 'Eutaw Street' };
  },
};
