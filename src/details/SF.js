// Oracle Park (San Francisco Giants) detail module, refined from the survey sheet and photographs.
//
// MEASURED from survey_tight.png / survey_wide.png (home plate = origin, feet):
//  - Outfield wall: LF pole (-240,-240); straight LF wall to the left-center corner (-110,-391); flat center-field run at
//    z ~ -391..-397; Triples Alley corner (~108,-397); one straight brick run to the RF pole (218,-218).
//    (Old table had corners 35-60 ft off; the LCF/RCF "posted" numbers 399/415 are kept at the two corners, not at the sign angles.)
//  - Exterior facade line (table F): LF-corner block (-382,-348), west facade x ~ -425 (z -250..-100), 3B-side arc, main
//    plaza corner (-255,87), rear z ~ +186 behind home, 1B/King-St corner (165,118), then the cove-side arcade
//    along (213,50) (242,0) (256,-60) (262,-140) to the RF end (252,-215), length ~ 360 ft.
//  - Seawall / cove edge table S: (255,-254) (295,-170) (345,-54) (389,53) (415,115), runs ~25 deg off the z axis.
//  - Upper deck: from the LF pole around home to z ~ -150 on the first-base side (stops short of the RF corner; the RF side
//    has only the low arcade and the arcade-top seats).
//  - Seat depth to the facade is computed per boundary sample by casting a ray to table F (3B side ~230-270 ft, behind home ~130 ft,
//    1B side ~150 ft); the generic decks are removed and rebuilt with that depth.
// FROM PHOTOS: red brick piers and tall dark multi-pane windows, cream stone base and bands, dark green steel above the brick,
//  cream arcade with 27 arches (13 ft bays), thin roof band over the back rows of the upper deck with a press-level strip,
//  clock towers (square brick shaft, round clock, dark green pyramid roof), tall dark lattice light towers, scoreboard tower pair.
// SECOND PASS (detail level 2):
//  MEASURED from zone_home / zone_center: dugout roofs (~52 x 9 ft, centered ~68 ft out on each foul line), bullpen pits and
//   bleacher blocks behind the center-field wall (left pen x -84..-50, right pen x 72..104, z about -444..-398), batter's eye
//   width (~55 ft), section-aisle spacing (~30 ft lower bowl, ~40 ft upper deck).
//  FROM PHOTOS: three levels (lower bowl with a cross-aisle, club/suite glass band, upper deck; Clem's page: 36/12/25 rows),
//   thin roof band, press glass behind home, net behind the plate, RF wall 20 ft (Clem, andrewclem.com/Baseball/OraclePark.html),
//   bullpens behind the CF wall either side of the open garden (mlb.com press release on the relocated bullpens),
//   window grids with transoms, stepped cornice, steel X-bracing above the brick, stair and ramp towers, gate grilles, flags.
//  ESTIMATED: cross-aisle position (58% of the lower depth), riser 7 ft, suite band ~10 ft, tunnel size, net height (36 ft),
//   dugout height, pen wall height, bleacher heights, panel colors, stair/ramp tower positions, flag count, foul pole height (75 ft).
// STILL ESTIMATED: all heights (brick 74 ft, steel top 108 ft, arcade 34 ft, upper-deck top ~80-100 ft), the second
//  (small) tower position, gate pavilion positions, the LF corner block shape, seawall ends beyond z -254 / +115, boat/palm placement,
//  glove position, bay rhythm (16 ft), roof depth (26 ft band).  No bottle slide, no logos; the name is plain text only.
// LEVEL 3 (added): roof trusses (Warren, 20 ft apart, 40 on the phone) with back columns under the roof band; lamp banks as grids of
//  individual lamps on a dark backing with a catwalk bar; seat rows via UVs (24 ft x 3 ft) on the custom decks and LF/RF bleachers;
//  rails on the lower-bowl front, cross-aisle front and glass on the upper-deck front; aisle handrails (not on phone); the sponsor
//  glove was removed (no brand shapes); a final merge pass bakes this module's plain meshes per material (draw-call budget).
//  ESTIMATED at level 3: truss depth (5 to 2 ft), truss spacing, lamp counts per bank, rail heights, handrail post spacing.
// LEVEL 4 (photographs, heights, seating shape, boards), read on survey_hi (1.5 px/ft), zone_* (2.4 px/ft) and photo1-8:
//  A FACADE. Photo 2/3: red brick piers with tall dark multi-pane window bays, cream base and string courses, blue-grey steel with X
//   bracing and dark glazing above the brick, brick clock tower with a low pyramid roof (shaft about 2.4 widths tall, clock 0.4 width,
//   pyramid 0.4 width), low brick gate blocks, plain park-name text on the steel band. Steel colour changed from green to blue-grey.
//   MEASURED: the old facade line followed the facade SHADOW on the west and south (60-100 ft too far out). Re-traced on survey_hi as
//   the pale roof/facade edge plus 10 ft; west facade now x about -336 at z -103, behind home z 210, SE corner (228,118); the cove
//   arcade is parallel to the seawall and 26 ft inside it, with a 45 degree wall from the SE corner (228,118) to (337,-5).
//  B HEIGHTS (method): brick 60 ft (photo 3: three floor bands of ~16 ft on a 50 ft entry block, tower shaft ~1.2x the block; photo 2:
//   door about 11 ft at 16 px/ft), steel top 104 ft (west facade shadow reaches at least 100 ft across the street, sun ratio about 1.0),
//   arcade 28 ft (RF wall 24 ft + parapet; its shadow on the terrace is 29 ft), clock tower shaft 72 ft + pyramid 12 ft, upper deck
//   top 86-96 ft (25 rows at about 2 ft rise, photo 4 camera about 50 ft up at row 10), scoreboard towers 126 ft shaft + 24 ft lamp bank
//   = 150 ft (photo 6: tower height / board width 1.5; shadow tip on the sheet at x about -200 from a tower at x -62), board
//   face 66 x 34 ft with its bottom at 57 ft, ribbon columns 14 x 40 ft, secondary board 56 x 22 ft, clock disc 14 ft, foul poles 75 ft
//   (photo 8: about 63 ft above the 8 ft LF wall). Sun: shadows fall toward -x with a shadow/height ratio of about 1.0 (arcade).
//  C SEATING (per side, depth = offset from the seat front edge): lower bowl to the main cross walk: RF terrace 45 at the pole to 58
//   at z -160, 1B side 86-88, behind home 84, 3B side 88-90, LF end 80 (table DL). Upper deck starts at z -118 on the 1B side (iR),
//   overhangs the lower bowl by 12 ft; upper rows end 12 ft (brick side) or 28 ft (cove side) before the facade: about 170-180 ft on
//   the 1B side (a long strip to the arcade), 145 behind home, 130-145 on the 3B side. The 1B strip is shallower at its RF end.
//  D BOARDS: two lattice towers 124 ft apart, each with a lamp grid bank; main face, two ribbon columns, lower secondary board (blank
//   dark panels with line grids), back structure box, four lattice support legs with X bracing, catwalk, cornice, clock on a mast
//   with a half-round crown truss, plain name plate, nine pennants on the cornice. Flags also on the RF arcade roof.
//  STILL ESTIMATED at level 4: the LF corner terraces (clipped by the sheet edge), the facade line west of x -363 north of z -200,
//   row rise, the cove-side arcade width (26 ft), board elevations above the ground (hidden by bleachers in the photos), tower base size.
// LEVEL 6: era 2026 config; styles (apartment, hotel, office, warehouse, retail, garage, industrial) replace plain mats on ordinary
//  buildings; game-day cars in the lots, light traffic on King Street and the avenues. Still estimated: all styles
//  and heights come from the satellite look, not from surveys; the Bay Bridge stays compressed.
// LEVEL 5 (surroundings and real materials). Surroundings are built at the very end of build() with ctx.tools.env (after this module's
//  own merge pass), in the SoMa grid frame (p, q') = model axes turned 45 degrees (grid streets run along p and q').
//  A SURROUNDINGS. MEASURED on wide_survey/wide_plain (home plate and second base found on wide.png, 0.5 px/ft sheet; the park plan lines up):
//   King Street boulevard (148 ft wide, two carriageways and a tree-lined Muni median with two tracks) curving into the Embarcadero
//   to the west; the 715 and 1340 cross streets, the 30 ft alley, the 430 / -470 / 1350 avenues (the 430 one runs onto the Lefty
//   O'Doul bridge), the road along Mission Rock; the bay, McCovey Cove and the Mission Creek channel as one water polygon with the
//   seawall (traced), the Lefty O'Doul Bridge (bascule drawn as a through truss, with counterweight housings) and the Fourth Street
//   bridge; the South Beach marina (7 docks with fingers and boats, instanced), the outer jetty and wave screen, the two pier sheds,
//   the waterfront promenade, lots, lawns with palms; Mission Rock (park, lawn, lots, 9 towers and blocks, traced as footprints);
//   about 60 traced footprints in grid axes plus seeded lot infill in the remaining blocks (about 150 more), South Park oval.
//   The park gets a 3 ft pad (plinth) so that facade and ground meet. The Bay Bridge west span (two suspension spans) stands at the
//   north edge of the model, ~2,300-2,600 ft from home plate: the real bridge is ~4,500 ft away (outside the 2,500 ft limit), so it is
//   drawn compressed and only as a landmark; its direction is estimated, not measured on the sheet (it is not on the sheet).
//   HEIGHTS: estimated, not measured: shadows in the sheet were read against the park (104 ft steel top, shadow about 1 ft per ft;
//   street shadows give about 45 ft for 5-6 storeys), floor counts of the building type (mid-block 4-7 floors = 45-90 ft, towers
//   150-190 ft, Mission Rock towers 110-190 ft), and the module's own height checks. Infill buildings are not real footprints.
//  C MATERIALS: facade brick / stone / precast bands, cream bands and caps; steel (dark blue-grey bands, lattice towers, scoreboard
//   frames, roof fascia); metalRoof (roof band, dugout roofs, tower and drum roofs); concrete (plinth, quay, bullpen walls, LF block,
//   dugouts); pavers (walkway); glass (club and press level); gravel (bullpen floors). Merge pass keyed by material kind. The
//   old flat-colour water mesh was replaced by the shared water (y -0.9). Seat rows keep the seat-row texture.
//  STILL ESTIMATED at level 5: every surrounding building height and the infill footprints, window colours, tree sizes and positions,
//   marina dock/boat counts and tilt, lane counts of the minor streets, bridge widths and heights, the Bay Bridge placement, the
//   west end of the waterfront beyond x = -1,500 and everything outside the wide sheet (no freeway ramps or rail yard were modelled).
export default {
  config() {
    return {
      wall: [
        { deg: -45, r: 339, h: 8 },
        { deg: -15.7, r: 406, h: 8 },    // left-center corner (-110,-391)
        { deg: 15.2, r: 412, h: 8 },     // Triples Alley corner (~108,-397)
        { deg: 15.25, r: 412, h: 20 },   // brick wall begins
        { deg: 45, r: 309, h: 24 },      // right-field pole
      ],
      foulScale: 1,
      backstop: 56,
      // generic values only place the stock camera stops; the real decks are rebuilt in build()
      lower: { depth: 70, extent: [0, 1] },
      hasUpper: true,
      upper: { overhang: 22, rise: 22, depth: 66, slope: 0.6, extent: [0.2, 1] },
      outfield: { depth: 60, slope: 0.4, spans: [[-45, -16, 62, 0.4]], eye: [-4.4, 4.4], eyeHeight: 26, eyeDepth: 14 },
      skip: { upperDeck: true, canopy: true, scoreboard: true, lights: true },
      colors: { seat: '#254a38', facade: '#9a5a42', wall: '#2c4636', cream: '#e8dcbc' },
    };
  },

  build(ctx) {
    const { THREE, G, add, lam, dims, tools, M, MAT, parts, spec, paths } = ctx;
    const { sweepSolid, textTexture, wallXZ, wallR, wallH, D2R } = tools;
    const { bPts, bN } = paths;
    const low = ctx.lod === 'low';
    const pre = new Set(); G.traverse((o) => pre.add(o));        // generic objects: left alone by the merge pass at the end
    const N1 = bPts.length - 1;
    const brick = '#9a5c44', brickDk = '#84493a', cream = '#e8dcbc', stone = '#d8cba6', dark = '#241a15', steel = '#3c4b4f', conc = '#b9ae94';
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v3 = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1);
    const mt = (k, c, o) => ctx.mat(k, c, o);                 // library material shorthand (level 5)
    const basic = (c, extra) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, ...extra });
    const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const lerp = (a, b, t) => a + (b - a) * t;

    // ============================ measured tables ============================
    // exterior facade line, LF corner -> around home -> RF end (x, z)
    // level 4: re-traced on survey_hi (the old line followed the facade SHADOW on the west and south sides, 60-100 ft too far out)
    const F = [[-372, -348], [-376, -262], [-377, -194], [-356, -142], [-336, -103], [-308, -64], [-283, -34], [-258, 1], [-222, 47],
      [-180, 87], [-134, 134], [-99, 175], [-56, 196], [-2, 210], [40, 213], [92, 207], [144, 189], [196, 158], [228, 118],
      [337, -5], [321, -44], [272, -159], [232, -243]];
    const K_ARC = 18;                                    // vertex where the cream arcade starts (SE corner, 228,118)
    // seawall (cove edge)
    const S = [[68, -640], [132, -500], [186, -385], [255, -254], [295, -170], [345, -54], [389, 53], [415, 115], [440, 175]];
    // heights (level 4, see the top comment): brick 60, steel top 104, arcade 28
    const BH = 60, TOP = 104, AH = 28;

    // ---- resample F every ~6 ft with outward normals
    const Pf = [], Nf = [], Sf = [];
    {
      let acc = 0;
      for (let k = 0; k < F.length - 1; k++) {
        const [ax, az] = F[k], [bx, bz] = F[k + 1], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / 6));
        for (let j = 0; j < n; j++) { const u = j / n; Pf.push([lerp(ax, bx, u), lerp(az, bz, u)]); Sf.push(acc + L * u); }
        acc += L;
      }
      Pf.push([...F[F.length - 1]]); Sf.push(acc);
      for (let k = 0; k < Pf.length; k++) {
        const a = Pf[Math.max(0, k - 2)], b = Pf[Math.min(Pf.length - 1, k + 2)];
        let nx = b[1] - a[1], nz = -(b[0] - a[0]); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
        if (nx * (Pf[k][0] - 0) + nz * (Pf[k][1] + 120) < 0) { nx = -nx; nz = -nz; }
        Nf.push([nx, nz]);
      }
    }
    const sArc = (() => { let a = 0; for (let k = 0; k < K_ARC; k++) a += Math.hypot(F[k + 1][0] - F[k][0], F[k + 1][1] - F[k][1]); return a; })();
    const sTot = Sf[Sf.length - 1];
    const at = (s) => {                                   // point on the facade at arc length s
      s = Math.min(sTot, Math.max(0, s));
      let k = 0; while (k < Sf.length - 2 && Sf[k + 1] < s) k++;
      const u = (s - Sf[k]) / Math.max(1e-6, Sf[k + 1] - Sf[k]);
      const nx = lerp(Nf[k][0], Nf[k + 1][0], u), nz = lerp(Nf[k][1], Nf[k + 1][1], u), l = Math.hypot(nx, nz) || 1;
      return { x: lerp(Pf[k][0], Pf[k + 1][0], u), z: lerp(Pf[k][1], Pf[k + 1][1], u), nx: nx / l, nz: nz / l, yaw: Math.atan2(nx, nz) };
    };

    // generic quad strip between two 3D point lists
    const strip = (A, B, mat) => {
      const pos = [], idx = [];
      for (let k = 0; k < A.length; k++) { pos.push(A[k].x, A[k].y, A[k].z, B[k].x, B[k].y, B[k].z); if (k) { const a = (k - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      return add(g, mat);
    };
    // vertical band along the facade samples k0..k1: heights y0..y1, shifted outward by o0..o1
    const band = (k0, k1, y0, y1, o0, o1, mat) => {
      const A = [], B = [];
      for (let k = k0; k <= k1; k++) { const [x, z] = Pf[k], [nx, nz] = Nf[k]; A.push(new THREE.Vector3(x + nx * o0, y0, z + nz * o0)); B.push(new THREE.Vector3(x + nx * o1, y1, z + nz * o1)); }
      return strip(A, B, mat);
    };
    const kArc = Sf.findIndex((s) => s >= sArc - 1e-6);

    // ============================ ray from the seating front to the facade ============================
    const cross = (ax, az, bx, bz) => ax * bz - az * bx;
    const Traw = new Array(N1 + 1).fill(NaN), Hs = new Array(N1 + 1).fill(0);
    for (let i = 0; i <= N1; i++) {
      const [px, pz] = bPts[i], [nx, nz] = bN[i];
      let best = Infinity, bs = 0;
      for (let k = 0; k < F.length - 1; k++) {
        const [ax, az] = F[k], ex = F[k + 1][0] - ax, ez = F[k + 1][1] - az, den = cross(nx, nz, ex, ez);
        if (Math.abs(den) < 1e-6) continue;
        const s = cross(ax - px, az - pz, ex, ez) / den, u = cross(ax - px, az - pz, nx, nz) / den;
        if (s > 5 && u >= 0 && u <= 1 && s < best) { best = s; bs = k + u; }
      }
      if (best < Infinity) {
        Traw[i] = best;
        let a = 0; const kk = Math.floor(bs); for (let k = 0; k < kk; k++) a += Math.hypot(F[k + 1][0] - F[k][0], F[k + 1][1] - F[k][1]);
        Hs[i] = a + (bs - kk) * Math.hypot(F[kk + 1][0] - F[kk][0], F[kk + 1][1] - F[kk][1]);
      }
    }
    // fill gaps from the nearest valid sample, then smooth
    for (let i = 0; i <= N1; i++) if (isNaN(Traw[i])) {
      let j = i; while (j >= 0 && isNaN(Traw[j])) j--;
      let k = i; while (k <= N1 && isNaN(Traw[k])) k++;
      const a = j >= 0 ? j : k, b = k <= N1 ? k : j; Traw[i] = (Traw[a] + Traw[b]) / 2; Hs[i] = Hs[a] ?? 0;
    }
    const T = Traw.map((_, i) => { let s = 0, c = 0; for (let j = -5; j <= 5; j++) { const k = Math.min(N1, Math.max(0, i + j)); s += Math.min(Traw[k], Traw[i] * 1.12); c++; } return Math.min(s / c, Traw[i] * 1.05); });
    // arcade weight 0..1 by where the ray hits the facade
    const arcW = Hs.map((h) => sstep(sArc - 50, sArc + 25, h));
    // LEVEL 4 seating shape (read on survey_hi along the seating normals, every ~20 samples; i = 0 right-field pole .. 220 left-field pole):
    //  lower bowl depth to the main cross walk: RF terrace 45-60, 1B side 86-88, behind home 84, 3B side 90, LF end 80.
    //  upper-deck rows end 12 ft (brick side) to 28 ft (cove side) in front of the facade line; the 1B upper deck is a long
    //  strip that reaches the arcade (~170 ft), the 3B rows end ~135 ft, behind home ~145 ft.
    const DL = [[0, 45], [20, 58], [34, 72], [50, 86], [70, 88], [90, 84], [110, 84], [130, 86], [150, 90], [190, 90], [210, 88], [220, 80]];
    const dlAt = (i) => { let k = 0; while (k < DL.length - 2 && DL[k + 1][0] < i) k++; return lerp(DL[k][1], DL[k + 1][1], Math.min(1, Math.max(0, (i - DL[k][0]) / (DL[k + 1][0] - DL[k][0])))); };
    // upper deck range: starts on the 1B side where the long upper strip begins (z about -118)
    let iR = 0;
    for (let i = 0; i <= N1; i++) if (bPts[i][1] >= -118) { iR = i; break; }
    const iL = N1;
    // per-sample deck profile
    const prof = [];
    for (let i = 0; i <= N1; i++) {
      const gap = lerp(12, 28, arcW[i]);
      let dl = dlAt(i); if (i < iR) dl = Math.min(dl, Math.max(40, T[i] - 8));
      const d0 = dl - 12, h0 = 3.5 + 0.3 * d0 + 28;   // 28 ft: club/suite glass band between the decks; the upper front overhangs 12 ft
      const dEnd = Math.max(d0 + 40, T[i] - gap);
      // upper-deck rake ~0.5 (25 rows, photo4); the strip is shallower toward the right-field end (it starts at iR)
      const taper = i < iR ? 0 : sstep(iR, iR + 40, i) * 0.55 + 0.45;
      const hTop = Math.min(96, h0 + 0.5 * (dEnd - d0) * taper);
      const sU = (hTop - h0) / Math.max(10, dEnd - d0);
      const dm = 0.58 * dl, hm = 3.5 + 0.28 * dm;            // cross-aisle: flat walk with a 7 ft riser (tunnel wall) behind it
      const lowTop = hm + 7 + 0.3 * (dl - dm - 5);
      prof.push({ dl, d0, h0, dEnd, hTop, sU, lowTop, gap, dm, hm });
    }
    const deckY = (i, d) => {                              // seat surface height at offset d
      const p = prof[i];
      if (d < p.d0) return d < p.dm ? 3.5 + 0.28 * d : p.hm + 7 + 0.3 * (d - p.dm - 5);
      return p.h0 + p.sU * (Math.min(d, p.dEnd) - p.d0);
    };
    const at3 = (i, d, y) => new THREE.Vector3(bPts[i][0] + bN[i][0] * d, y, bPts[i][1] + bN[i][1] * d);

    // ============================ decks (rebuild) ============================
    ctx.remove(parts.lowerDeck); ctx.remove(parts.upperDeck); ctx.remove(parts.canopy);
    {
      add(sweepSolid(bPts.slice(), bN.slice(), (i) => { const p = prof[i]; return [[0, 0], [0, 3.5], [p.dm, p.hm], [p.dm + 5, p.hm], [p.dm + 5, p.hm + 7], [p.dl, p.lowTop], [p.dl, 0]]; },
        [MAT.WALL, MAT.SEAT, MAT.CREAM, MAT.CREAM, MAT.SEAT, MAT.WALL, -1], MAT.WALL), M);
      add(sweepSolid(bPts.slice(iR, iL + 1), bN.slice(iR, iL + 1), (j) => { const p = prof[j + iR]; return [[p.d0, p.h0 - 7], [p.d0, p.h0], [p.dEnd, p.hTop], [p.dEnd, 0], [p.dl, 0], [p.dl, p.h0 - 7]]; },
        [MAT.CREAM, MAT.SEAT, MAT.WALL, -1, MAT.SHADE, MAT.SHADE], MAT.WALL), M);
      // press level: dark glazed strip on the back of the upper deck behind home
      const ia = Math.round(0.4 * N1), ib2 = Math.round(0.6 * N1);
      add(sweepSolid(bPts.slice(ia, ib2 + 1), bN.slice(ia, ib2 + 1), (j) => { const p = prof[j + ia]; return [[p.dEnd - 30, p.hTop], [p.dEnd - 30, p.hTop + 14], [p.dEnd, p.hTop + 14], [p.dEnd, p.hTop]]; },
        [MAT.SHADE, MAT.WALL, MAT.WALL, -1], MAT.WALL), M);
    }

    // ============================ bowl detail: aisles, tunnels, suite glass, press glass ============================
    const cum = [0]; for (let i = 1; i <= N1; i++) cum.push(cum[i - 1] + Math.hypot(bPts[i][0] - bPts[i - 1][0], bPts[i][1] - bPts[i - 1][1]));
    const stations = (i0, i1, sp, off = 0) => { const r = []; let nx = cum[i0] + off; for (let i = i0; i <= i1; i++) if (cum[i] >= nx) { r.push(i); nx += sp; } return r; };
    const upV = new THREE.Vector3(0, 1, 0);
    const orient = (pos, zdir, sx, sy, sz) => {          // matrix for a unit box whose z axis follows zdir
      const z = zdir.clone().normalize(), x = new THREE.Vector3().crossVectors(upV, z); if (x.lengthSq() < 1e-6) x.set(1, 0, 0);
      x.normalize(); const y = new THREE.Vector3().crossVectors(z, x);
      q.setFromRotationMatrix(m4.makeBasis(x, y, z)); return m4.compose(pos, q, sc.set(sx, sy, sz));
    };
    {
      const aisles = [], tunnels = [], portals = [];
      const lowSt = stations(2, N1 - 2, 30, 14);          // lower-bowl section aisles, ~30 ft apart (counted on the sheets)
      lowSt.forEach((i, n) => {
        const p = prof[i], hasU = i >= iR;
        const yA = (d) => 3.5 + 0.28 * d + 0.18, yB = (d) => p.hm + 7 + 0.3 * (d - p.dm - 5) + 0.18;
        aisles.push([at3(i, 1.5, yA(1.5)), at3(i, p.dm - 0.5, yA(p.dm - 0.5))]);
        const e2 = hasU ? Math.min(p.dl, p.d0) - 0.5 : p.dl - 0.5;
        if (e2 > p.dm + 8) aisles.push([at3(i, p.dm + 5.5, yB(p.dm + 5.5)), at3(i, e2, yB(e2))]);
        if (n % 2 === 0) tunnels.push(i);
      });
      const upSt = stations(iR, iL - 1, 40, 6);           // upper-deck aisles, ~40 ft apart
      upSt.forEach((i, n) => {
        const p = prof[i];
        aisles.push([at3(i, p.d0 + 1.2, p.h0 + 0.18), at3(i, p.dEnd - 0.5, p.hTop + 0.18)]);
        if (n % 2 === 0) portals.push(i);
      });
      const aMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), lam('#d9cfae'), aisles.length);
      aisles.forEach(([a, b], k) => { orient(v3.addVectors(a, b).multiplyScalar(0.5), new THREE.Vector3().subVectors(b, a), 1.7, 0.3, a.distanceTo(b)); aMesh.setMatrixAt(k, m4); });
      G.add(aMesh);
      // level 3: centre handrails down each aisle (phone: skipped), a rail bar on posts every ~12 ft
      if (!low) {
        const hrList = [];
        aisles.forEach(([a, b]) => {
          const len = a.distanceTo(b), n = Math.max(1, Math.round(len / 12));
          hrList.push(['bar', v3.clone().addVectors(a, b).multiplyScalar(0.5).add(new THREE.Vector3(0, 3, 0)), new THREE.Vector3().subVectors(b, a), 0.28, 0.28, len]);
          for (let k = 0; k <= n; k++) hrList.push(['post', new THREE.Vector3().lerpVectors(a, b, k / n).add(new THREE.Vector3(0, 1.5, 0))]);
        });
        const hr = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), lam('#4a4d44'), hrList.length);
        hrList.forEach((it, k) => {
          if (it[0] === 'bar') orient(it[1], it[2], it[3], it[4], it[5]); else m4.compose(it[1], q.identity(), sc.set(0.3, 3, 0.3));
          hr.setMatrixAt(k, m4);
        });
        sc.set(1, 1, 1); G.add(hr);
      }
      // entry tunnels: dark openings in the cross-aisle riser (lower bowl) and under the roof band (upper deck)
      const tMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(6.5, 6.4, 1.3), lam('#14100d'), tunnels.length + portals.length);
      let tk = 0;
      tunnels.forEach((i) => { const p = prof[i], c = at3(i, p.dm + 4.6, p.hm + 3.4); q.setFromEuler(e.set(0, Math.atan2(bN[i][0], bN[i][1]), 0)); m4.compose(c, q, sc.set(1, 1, 1)); tMesh.setMatrixAt(tk++, m4); });
      portals.forEach((i) => { const p = prof[i], c = at3(i, p.dEnd - 0.7, p.hTop + 3.4); q.setFromEuler(e.set(0, Math.atan2(bN[i][0], bN[i][1]), 0)); m4.compose(c, q, sc.set(1, 1, 1)); tMesh.setMatrixAt(tk++, m4); });
      G.add(tMesh);
      // lintels above the lower tunnels
      const lMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(8.4, 0.9, 1.6), lam(cream), tunnels.length);
      tunnels.forEach((i, k) => { const p = prof[i], c = at3(i, p.dm + 4.5, p.hm + 6.9); q.setFromEuler(e.set(0, Math.atan2(bN[i][0], bN[i][1]), 0)); m4.compose(c, q, sc.set(1, 1, 1)); lMesh.setMatrixAt(k, m4); });
      G.add(lMesh);

      // club / suite level: glass band between the lower bowl and the upper deck, with cream mullions
      const glass = mt('glass', '#3d5963');
      const A = [], B = [];
      for (let i = iR; i <= iL; i++) { const p = prof[i]; A.push(at3(i, p.dl - 0.3, p.lowTop + 0.6)); B.push(at3(i, p.dl - 0.3, p.h0 - 7.2)); }
      strip(A, B, glass);
      const mulSt = stations(iR, iL, 7, 0);
      const mul = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 1, 0.7), lam(cream), mulSt.length);
      mulSt.forEach((i, k) => { const p = prof[i], y0 = p.lowTop + 0.6, y1 = p.h0 - 7.2; m4.compose(at3(i, p.dl - 0.6, (y0 + y1) / 2), q.identity(), sc.set(1, y1 - y0, 1)); mul.setMatrixAt(k, m4); });
      sc.set(1, 1, 1); G.add(mul);
      // sill and header bands
      const S0 = [], S1 = [];
      for (let i = iR; i <= iL; i++) { const p = prof[i]; S0.push(at3(i, p.dl - 0.6, p.lowTop + 0.5)); S1.push(at3(i, p.dl - 0.6, p.lowTop + 1.9)); }
      strip(S0, S1, lam(cream));
      // press level: glass front on the dark box behind home, with mullions
      const ia = Math.round(0.4 * N1), ib2 = Math.round(0.6 * N1);
      const P0 = [], P1 = [];
      for (let i = ia; i <= ib2; i++) { const p = prof[i]; P0.push(at3(i, p.dEnd - 30.3, p.hTop + 1.2)); P1.push(at3(i, p.dEnd - 30.3, p.hTop + 12.6)); }
      strip(P0, P1, glass);
      const pst = stations(ia, ib2, 6, 0);
      const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.6, 11.4, 0.6), lam(cream), pst.length);
      pst.forEach((i, k) => { const p = prof[i]; m4.compose(at3(i, p.dEnd - 30.6, p.hTop + 6.9), q.identity(), sc.set(1, 1, 1)); pm.setMatrixAt(k, m4); });
      G.add(pm);
    }

    // LF corner block: stands behind the left-field pole out to the facade corner
    {
      const p = prof[N1], rear = [bPts[N1][0] + bN[N1][0] * p.dEnd, bPts[N1][1] + bN[N1][1] * p.dEnd];
      const wn = [-0.74, -0.67], w1 = [-240 + wn[0] * 66, -240 + wn[1] * 66];
      const pts = [[-240, -240], rear, F[2], F[1], F[0], w1];
      // terraced block: three stacked prisms shrinking toward the back corner
      const cxz = [-345, -240];
      [[1, 26], [0.78, 44], [0.55, 62]].forEach(([k, hh]) => {
        const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(cxz[0] + (x - cxz[0]) * k, -(cxz[1] + (z - cxz[1]) * k))));
        add(new THREE.ExtrudeGeometry(sh, { depth: hh, bevelEnabled: false }).rotateX(-Math.PI / 2), mt('concrete', k === 1 ? '#3a5a48' : '#46664f'));
      });
    }

    // ============================ exterior facade ============================
    const matBrick = mt('brick', brick), matStone = mt('stone', stone), matSteel = mt('steel', steel), matCream = mt('precast', cream);
    band(0, kArc, -3, 8, 0.6, 0.6, matStone);
    band(0, kArc, 8, BH, 0, 0, matBrick);
    band(0, kArc, BH * 0.5, BH * 0.5 + 3, 0, 1.0, matCream);
    // profiled cornice: stepped cream bands (soffit, cyma, fascia, drip cap)
    const pband = (k0, k1, pts, mat) => { for (let j = 0; j + 1 < pts.length; j++) band(k0, k1, pts[j][0], pts[j + 1][0], pts[j][1], pts[j + 1][1], mat); };
    pband(0, kArc, [[BH - 3.8, 0.0], [BH - 2.8, 0.7], [BH - 1.6, 0.7], [BH - 1.6, 2.1], [BH + 1.4, 2.1], [BH + 1.9, 2.9], [BH + 3, 2.9], [BH + 3, 0]], matCream);
    pband(0, kArc, [[7.6, 0.6], [8.6, 1.5], [10.0, 1.5], [10.0, 0.6]], matStone);     // base string course
    pband(0, kArc, [[BH - 18.5, 0], [BH - 17.7, 0.8], [BH - 16.6, 0.8], [BH - 16.6, 0]], matCream);       // upper string course
    band(0, kArc, BH + 3, TOP, -2, -2, matSteel);
    pband(0, kArc, [[TOP - 3.5, -2], [TOP - 2.5, 0.2], [TOP - 0.5, 0.2], [TOP + 0.2, 1.4], [TOP + 1.2, 1.4], [TOP + 1.2, -2]], matCream);
    // cove-side arcade: cream, 28 ft (RF wall 24 ft + parapet), with plinth, cornice and flat roof
    band(kArc, Pf.length - 1, -3, 3, 0.6, 0.6, matStone);
    band(kArc, Pf.length - 1, 3, AH, 0, 0, matCream);
    band(kArc, Pf.length - 1, AH - 1, AH + 3, 1.5, 2.5, matCream);
    {
      const A = [], B = [];
      for (let k = kArc; k < Pf.length; k++) { const [x, z] = Pf[k], [nx, nz] = Nf[k]; A.push(new THREE.Vector3(x, AH, z)); B.push(new THREE.Vector3(x - nx * 26, AH, z - nz * 26)); }
      strip(A, B, mt('concrete', '#8d8470'));
    }
    // piers + windows (brick part)
    const bayW = 16;
    const nBays = Math.floor(sArc / bayW);
    const bayS = (k) => (k + 0.5) * (sArc / nBays);
    {
      const piers = new THREE.InstancedMesh(new THREE.BoxGeometry(3.4, BH - 9, 2.4), mt('brick', brickDk), nBays + 1);
      // tall window: dark glass, 3 columns of small panes, mullions, a heavier transom at 1/5 height and a cream sill/head
      const wtex = textTexture((g, w, h) => {
        g.fillStyle = '#1b2528'; g.fillRect(0, 0, w, h); g.strokeStyle = '#51625f'; g.lineWidth = 2;
        for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(i * w / 6, 0); g.lineTo(i * w / 6, h); g.stroke(); }
        for (let j = 1; j < 24; j++) { g.beginPath(); g.moveTo(0, j * h / 24); g.lineTo(w, j * h / 24); g.stroke(); }
        g.strokeStyle = '#b7a67e'; g.lineWidth = 5; for (const x of [w / 3, 2 * w / 3]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
        g.lineWidth = 7; g.beginPath(); g.moveTo(0, h * 0.2); g.lineTo(w, h * 0.2); g.stroke(); g.beginPath(); g.moveTo(0, h * 0.62); g.lineTo(w, h * 0.62); g.stroke();
        g.lineWidth = 8; g.strokeRect(1, 1, w - 2, h - 2);
      }, 128, 512);
      const wins = new THREE.InstancedMesh(new THREE.PlaneGeometry(7.8, BH - 23), new THREE.MeshBasicMaterial({ map: wtex, side: THREE.DoubleSide }), nBays);
      for (let k = 0; k <= nBays; k++) {
        const p = at(k * (sArc / nBays));
        m4.compose(v3.set(p.x + p.nx * 0.4, (6 + BH - 3) / 2, p.z + p.nz * 0.4), q.setFromEuler(e.set(0, p.yaw, 0)), sc); piers.setMatrixAt(k, m4);
        if (k < nBays) { const c = at(bayS(k)); m4.compose(v3.set(c.x + c.nx * 0.5, (11 + BH - 12) / 2, c.z + c.nz * 0.5), q.setFromEuler(e.set(0, c.yaw, 0)), sc); wins.setMatrixAt(k, m4); }
      }
      G.add(piers); G.add(wins);
    }
    {
      const sh = new THREE.Shape(); const w = 4.3, hr = 9;
      sh.moveTo(-w, 0); sh.lineTo(-w, hr); sh.absarc(0, hr, w, Math.PI, 0, true); sh.lineTo(w, 0); sh.lineTo(-w, 0);
      const arcLen = sTot - sArc, nA = Math.round(arcLen / 13);
      const arches = new THREE.InstancedMesh(new THREE.ShapeGeometry(sh, 8), basic('#3a2e27'), nA);
      const lint = new THREE.InstancedMesh(new THREE.PlaneGeometry(4, 3.2), basic('#5b5446'), nA);
      for (let k = 0; k < nA; k++) {
        const p = at(sArc + (k + 0.5) * arcLen / nA); q.setFromEuler(e.set(0, p.yaw, 0));
        m4.compose(v3.set(p.x + p.nx * 0.5, 3, p.z + p.nz * 0.5), q, sc); arches.setMatrixAt(k, m4);
        m4.compose(v3.set(p.x + p.nx * 0.5, AH - 6.5, p.z + p.nz * 0.5), q, sc); lint.setMatrixAt(k, m4);
      }
      G.add(arches); G.add(lint);
    }
    // gate pavilions (brick blocks with cream cap and a dark arched door)
    const gates = [0.06 * sArc, 0.37 * sArc, 0.7 * sArc, 0.93 * sArc];
    {
      const pav = new THREE.InstancedMesh(new THREE.BoxGeometry(46, BH + 8, 12), mt('brick', brick), gates.length);
      const cap = new THREE.InstancedMesh(new THREE.BoxGeometry(50, 5, 15), mt('precast', cream), gates.length);
      const door = new THREE.InstancedMesh(new THREE.PlaneGeometry(13, 22), basic('#241a15'), gates.length);
      gates.forEach((s, k) => {
        const p = at(s), o = 5;
        q.setFromEuler(e.set(0, p.yaw, 0));
        m4.compose(v3.set(p.x + p.nx * o, (BH + 8) / 2, p.z + p.nz * o), q, sc); pav.setMatrixAt(k, m4);
        m4.compose(v3.set(p.x + p.nx * o, BH + 10.5, p.z + p.nz * o), q, sc); cap.setMatrixAt(k, m4);
        m4.compose(v3.set(p.x + p.nx * (o + 6.2), 11, p.z + p.nz * (o + 6.2)), q, sc); door.setMatrixAt(k, m4);
      });
      G.add(pav); G.add(cap);
    }

    // ---- facade parts: dentils, steel bracing, stair and ramp towers, gate doors and fences
    {
      const nD = Math.floor(sArc / 4.5), dent = new THREE.InstancedMesh(new THREE.BoxGeometry(1.8, 1.6, 1.6), matCream, nD);
      for (let k = 0; k < nD; k++) { const p = at((k + 0.5) * sArc / nD); m4.compose(v3.set(p.x + p.nx * 0.9, BH - 3.1, p.z + p.nz * 0.9), q.setFromEuler(e.set(0, p.yaw, 0)), sc); dent.setMatrixAt(k, m4); }
      G.add(dent);
      // dark green steel above the brick: portal frame with X bracing, one panel per bay
      const xt = textTexture((g, w, h) => {
        g.clearRect(0, 0, w, h); g.strokeStyle = '#6b8086'; g.lineWidth = 5; g.strokeRect(2, 2, w - 4, h - 4);
        g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke();
        g.fillStyle = '#10181a'; g.fillRect(w * 0.22, h * 0.34, w * 0.56, h * 0.3);
      }, 128, 128);
      const xb = new THREE.InstancedMesh(new THREE.PlaneGeometry(15.4, TOP - BH - 5), new THREE.MeshBasicMaterial({ map: xt, transparent: true, side: THREE.DoubleSide }), nBays);
      for (let k = 0; k < nBays; k++) { const c = at(bayS(k)); m4.compose(v3.set(c.x - c.nx * 1.4, (BH + 3 + TOP - 2) / 2, c.z - c.nz * 1.4), q.setFromEuler(e.set(0, c.yaw, 0)), sc); xb.setMatrixAt(k, m4); }
      G.add(xb);
      // stair towers: brick box, glazed stair slot, cream cap (positions on the 3B / home-plate side, read from photo1)
      const stairS = [0.2 * sArc, 0.58 * sArc];
      const stTex = textTexture((g, w, h) => {
        g.fillStyle = '#1b2528'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6d8279'; g.lineWidth = 3;
        for (let y = 0; y < h; y += 28) { g.beginPath(); g.moveTo(0, y + 22); g.lineTo(w, y); g.stroke(); }
        g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke();
      }, 64, 256);
      stairS.forEach((s0) => {
        const p = at(s0), tw = new THREE.Group(); G.add(tw); tw.position.set(p.x + p.nx * 9, 0, p.z + p.nz * 9); tw.rotation.y = p.yaw;
        const bx = add(new THREE.BoxGeometry(17, BH + 4, 15), matBrick, tw); bx.position.y = (BH + 4) / 2;
        const slot = add(new THREE.PlaneGeometry(9, BH - 8), new THREE.MeshBasicMaterial({ map: stTex }), tw); slot.position.set(0, (BH + 8) / 2, 7.6);
        const cp = add(new THREE.BoxGeometry(19, 2.4, 17), matCream, tw); cp.position.y = BH + 5.2;
        const bs = add(new THREE.BoxGeometry(19, 8, 17), matStone, tw); bs.position.y = 4;
      });
      // ramp tower: round brick drum with cream bands (photo1, west side)
      {
        const p = at(0.31 * sArc), dr = new THREE.Group(); G.add(dr); dr.position.set(p.x + p.nx * 14, 0, p.z + p.nz * 14);
        const body = add(new THREE.CylinderGeometry(15, 15, 54, 24), matBrick, dr); body.position.y = 27;
        [12, 26, 40].forEach((y) => { const b = add(new THREE.CylinderGeometry(15.8, 15.8, 1.6, 24), matCream, dr); b.position.y = y; });
        const cap = add(new THREE.CylinderGeometry(16.6, 16.6, 2.4, 24), matCream, dr); cap.position.y = 55;
        const rf = add(new THREE.ConeGeometry(14, 6, 24), mt('metalRoof', '#2e4a3b'), dr); rf.position.y = 59;
      }
      // gate doors (iron grille in an arch) and gate fences in front of each pavilion
      const gTex = textTexture((g, w, h) => {
        g.fillStyle = '#181210'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a8168'; g.lineWidth = 3;
        for (let x = 6; x < w; x += 10) { g.beginPath(); g.moveTo(x, h * 0.18); g.lineTo(x, h); g.stroke(); }
        g.lineWidth = 5; g.beginPath(); g.moveTo(0, h * 0.5); g.lineTo(w, h * 0.5); g.stroke(); g.beginPath(); g.arc(w / 2, h * 0.3, w / 2 - 2, Math.PI, 0); g.stroke();
      }, 128, 192);
      const fTex = textTexture((g, w, h) => {
        g.clearRect(0, 0, w, h); g.strokeStyle = '#25302a'; g.lineWidth = 3;
        for (let x = 4; x < w; x += 8) { g.beginPath(); g.moveTo(x, 6); g.lineTo(x, h); g.stroke(); }
        g.lineWidth = 5; g.beginPath(); g.moveTo(0, 8); g.lineTo(w, 8); g.stroke(); g.beginPath(); g.moveTo(0, h - 6); g.lineTo(w, h - 6); g.stroke();
      }, 256, 64);
      const gd = new THREE.InstancedMesh(new THREE.PlaneGeometry(13, 22), new THREE.MeshBasicMaterial({ map: gTex, side: THREE.DoubleSide }), gates.length);
      const gf = new THREE.InstancedMesh(new THREE.PlaneGeometry(40, 8), new THREE.MeshBasicMaterial({ map: fTex, transparent: true, side: THREE.DoubleSide }), gates.length * 2);
      gates.forEach((s0, k) => {
        const p = at(s0); q.setFromEuler(e.set(0, p.yaw, 0));
        m4.compose(v3.set(p.x + p.nx * 11.3, 11.2, p.z + p.nz * 11.3), q, sc); gd.setMatrixAt(k, m4);
        m4.compose(v3.set(p.x + p.nx * 20, 4, p.z + p.nz * 20), q, sc); gf.setMatrixAt(k, m4);
        const q2 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, p.yaw + Math.PI / 2, 0));
        m4.compose(v3.set(p.x + p.nx * 20 + p.nz * 20, 4, p.z + p.nz * 20 - p.nx * 20), q2, sc.set(0.5, 1, 1)); gf.setMatrixAt(gates.length + k, m4); sc.set(1, 1, 1);
      });
      G.add(gd); G.add(gf);
    }

    // clock towers: square brick shaft, round clock, dark green pyramid roof
    const clockTex = textTexture((g, w, h) => {
      g.fillStyle = cream; g.fillRect(0, 0, w, h); g.strokeStyle = '#2b2118'; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, h / 2, w * 0.42, 0, 7); g.stroke();
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = 7; g.beginPath(); g.moveTo(w / 2 + Math.sin(a) * w * 0.33, h / 2 - Math.cos(a) * w * 0.33); g.lineTo(w / 2 + Math.sin(a) * w * 0.39, h / 2 - Math.cos(a) * w * 0.39); g.stroke(); }
      g.lineWidth = 10; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + 40, h / 2 - 60); g.stroke(); g.lineWidth = 7; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 - 20, h / 2 + 90); g.stroke();
    }, 256, 256);
    const tower = (s, size, hgt, off) => {
      const p = at(s), tw = new THREE.Group(); G.add(tw);
      tw.position.set(p.x + p.nx * off, 0, p.z + p.nz * off); tw.rotation.y = p.yaw;
      const shaft = add(new THREE.BoxGeometry(size, hgt, size), matBrick, tw); shaft.position.y = hgt / 2;
      const plinth = add(new THREE.BoxGeometry(size + 2, 10, size + 2), matStone, tw); plinth.position.y = 5;
      for (const y of [hgt * 0.4, hgt * 0.72]) { const b = add(new THREE.BoxGeometry(size + 1.6, 1.8, size + 1.6), matCream, tw); b.position.y = y; }
      const yc = hgt - size * 0.4;
      for (let k = 0; k < 4; k++) {
        const face = add(new THREE.PlaneGeometry(size * 0.42, size * 0.42), new THREE.MeshBasicMaterial({ map: clockTex, side: THREE.DoubleSide }), tw);
        const a = k * Math.PI / 2; face.position.set(Math.sin(a) * (size / 2 + 0.2), yc, Math.cos(a) * (size / 2 + 0.2)); face.rotation.y = a;
      }
      const eaves = add(new THREE.BoxGeometry(size + 3, 2.4, size + 3), matCream, tw); eaves.position.y = hgt + 1;
      const roof = add(new THREE.ConeGeometry(size * 0.78, size * 0.42, 4).rotateY(Math.PI / 4), mt('metalRoof', '#4d5f57'), tw); roof.position.y = hgt + 2.4 + size * 0.21;
      const spire = add(new THREE.CylinderGeometry(0.2, 0.5, 7, 6), mt('steel', '#2b3a30'), tw); spire.position.y = hgt + size * 0.42 + 5.5;
      return p;
    };
    let kMain = 0; { let bd2 = 1e9; Pf.forEach(([x, z], k) => { const d = Math.hypot(x + 190, z - 80); if (k <= kArc && d < bd2) { bd2 = d; kMain = k; } }); }
    const sMain = Sf[kMain];
    // clock tower (photo3: shaft about 2.4 widths tall and ~1.2x the 50-60 ft brick block beside it, pyramid ~0.4 width)
    const pMain = tower(sMain, 28, 72, 3);                      // main-gate clock tower
    tower(sArc - 8, 20, 66, 3);                                 // small corner tower at the cove corner
    // name sign (plain text) on the brick beside the main tower
    {
      const tex = textTexture((g, w, h) => {
        g.clearRect(0, 0, w, h); g.fillStyle = '#c99a58'; g.font = 'bold 120px Rockwell, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ORACLE PARK', w / 2, h / 2);
      }, 1024, 160);
      const sign = add(new THREE.PlaneGeometry(70, 10.9), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
      const p = at(sMain + 54); sign.position.set(p.x + p.nx * 2.2, BH + 10, p.z + p.nz * 2.2); sign.rotation.y = p.yaw;
    }

    // ============================ roof band ============================
    let roofA = [], roofB = [];
    {
      const A = [], B = [], C = [];
      for (let i = iR; i <= iL; i++) {
        const p = prof[i], w = arcW[i], tOut = p.dEnd + 8;
        const inner = at3(i, p.dEnd - 26, p.hTop + 17);
        const outerF = at3(i, T[i], p.hTop + 14), outerA = at3(i, tOut, p.hTop + 12);
        A.push(inner); B.push(new THREE.Vector3().lerpVectors(outerF, outerA, w));
        C.push(at3(i, p.dEnd - 26, p.hTop + 12));
      }
      strip(A, B, mt('metalRoof', '#3a4a40'));                             // roof deck, dark green
      strip(A, C, mt('steel', '#2b3a30'));                             // front fascia
      roofA = A; roofB = B;
    }

    // ============================ lattice light towers (instanced bars) ============================
    const bars = [], lamps = [];
    const bar = (a, b, th) => bars.push([a.clone(), b.clone(), th]);
    // dark green steel framing on the back of the upper deck where no facade hides it (cove side): posts, bands, X braces
    for (let i = iR; i < iL - 4; i += 4) {
      if (arcW[i] < 0.25 || arcW[i + 4] < 0.25) continue;
      const a = prof[i], b = prof[i + 4];
      const a0 = at3(i, a.dEnd + 0.8, 36), a1 = at3(i, a.dEnd + 0.8, a.hTop), b0 = at3(i + 4, b.dEnd + 0.8, 36), b1 = at3(i + 4, b.dEnd + 0.8, b.hTop);
      bar(a0, a1, 1.8);
      bar(a0, b1, 0.8); bar(b0, a1, 0.8);
      const am = at3(i, a.dEnd + 0.8, (36 + a.hTop) / 2), bm2 = at3(i + 4, b.dEnd + 0.8, (36 + b.hTop) / 2);
      bar(am, bm2, 1.2);
    }
    const lattice = (cx, cz, y0, hgt, w0, w1, face, nLev) => {
      const cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      const co = Math.cos(face), si = Math.sin(face);
      const pt = (sx, sz, y) => { const f = (y - y0) / hgt, w = lerp(w0, w1, f) / 2, lx = sx * w, lz = sz * w; return new THREE.Vector3(cx + lx * co + lz * si, y, cz - lx * si + lz * co); };
      for (const [sx, sz] of cs) bar(pt(sx, sz, y0), pt(sx, sz, y0 + hgt), 1.5);
      for (let l = 0; l <= nLev; l++) {
        const y = y0 + hgt * l / nLev;
        for (let c = 0; c < 4; c++) {
          const [ax, az] = cs[c], [bx2, bz2] = cs[(c + 1) % 4]; bar(pt(ax, az, y), pt(bx2, bz2, y), 0.9);
          if (l < nLev) { const y2 = y0 + hgt * (l + 1) / nLev; bar(pt(ax, az, y), pt(bx2, bz2, y2), 0.7); bar(pt(bx2, bz2, y), pt(ax, az, y2), 0.7); }
        }
      }
    };
    const bank = (cx, cz, y, face, w, h) => {
      lamps.push([cx, y, cz, face, w, h]);
      const rx = Math.cos(face) * (w / 2 + 1), rz = -Math.sin(face) * (w / 2 + 1);       // catwalk under the bank
      bar(new THREE.Vector3(cx - rx, y - h / 2 - 2, cz - rz), new THREE.Vector3(cx + rx, y - h / 2 - 2, cz + rz), 1.4);
    };
    // level 3: roof trusses under the roof band (Warren trusses every ~20 ft, 40 ft on the phone) and back columns
    {
      const nP = low ? 3 : 6;
      stations(iR, iL, low ? 40 : 20, 3).forEach((i) => {
        const j = i - iR, a = roofA[j], b = roofB[j], p = prof[i];
        const top = [], bot = [];
        for (let k = 0; k <= nP; k++) {
          const f = k / nP, t = new THREE.Vector3().lerpVectors(a, b, f);
          top.push(t.clone().setY(t.y - 0.8)); bot.push(t.clone().setY(t.y - 0.8 - lerp(5, 2, f)));
        }
        bar(top[0], top[nP], 1.2); bar(bot[0], bot[nP], 1.2); bar(top[0], bot[0], 0.9); bar(top[nP], bot[nP], 0.9);
        for (let k = 0; k < nP; k++) { if (k % 2 === 0) bar(bot[k], top[k + 1], 0.8); else bar(top[k], bot[k + 1], 0.8); }
        // back column: from the top of the deck back wall to the underside of the roof
        const hd = Math.hypot(b.x - a.x, b.z - a.z), s = Math.min(1, 26.8 / Math.max(1, hd));
        const yr = lerp(a.y, b.y, s) - 0.8 - lerp(5, 2, s);
        if (yr - p.hTop > 4) bar(at3(i, p.dEnd + 0.8, p.hTop), at3(i, p.dEnd + 0.8, yr), 1.8);
      });
    }
    for (const tt of [0.28, 0.42, 0.62, 0.78]) {
      const i = Math.round(tt * N1), p = prof[i], base = at3(i, p.dEnd - 6, p.hTop + 8), face = Math.atan2(-bN[i][0], -bN[i][1]);
      lattice(base.x, base.z, base.y, 78, 11, 8, face, low ? 4 : 6);
      bank(base.x - bN[i][0] * 2, base.z - bN[i][1] * 2, base.y + 86, face, 34, 14);
    }
    // scoreboard flanking towers (center field, behind the batter's eye)
    const bd = -2, br = wallR(spec, bd) + 36, bcx = br * Math.sin(bd * D2R), bcz = -br * Math.cos(bd * D2R);
    // level 4: the board frame. Local axes: x to the right as seen from home plate, y up, z toward the field.
    const sbF = (() => { const fx = -bcx, fz = -bcz, fl = Math.hypot(fx, fz); return { fx: fx / fl, fz: fz / fl, rx: fz / fl, rz: -fx / fl, face: Math.atan2(fx, fz) }; })();
    const sbW = (lx, ly, lz) => new THREE.Vector3(bcx + sbF.rx * lx + sbF.fx * lz, ly, bcz + sbF.rz * lx + sbF.fz * lz);
    {
      // two lattice towers with lamp banks (photo6/photo8: ~22 ft square at the base, 17 ft at the top, bank ~20 x 24 ft; shadow tip
      // on the survey puts the top near 150 ft; towers are ~124 ft apart centre to centre, the board is 0.81 of that)
      for (const sgn of [-1, 1]) {
        const c = sbW(62 * sgn, 0, 0);
        lattice(c.x, c.z, 0, 126, 22, 17, sbF.face, low ? 5 : 9);
        bank(c.x, c.z, 138, sbF.face, 20, 24);
      }
      // board support: four lattice legs behind the boards with X bracing in two levels, and chords (back structure)
      const legX = low ? [-46, 46] : [-46, -18, 18, 46];
      legX.forEach((lx) => bar(sbW(lx, 0, -8), sbW(lx, 94, -8), 1.8));
      for (let k = 0; k + 1 < legX.length; k++) {
        for (const [y0, y1] of low ? [[0, 28]] : [[0, 28], [28, 56]]) {
          bar(sbW(legX[k], y0, -8), sbW(legX[k + 1], y1, -8), 0.8); bar(sbW(legX[k + 1], y0, -8), sbW(legX[k], y1, -8), 0.8);
          bar(sbW(legX[k], y1, -8), sbW(legX[k + 1], y1, -8), 1.1);
        }
      }
      // rear stays to the ground (both ends) and a walkway under the main face
      for (const lx of [-46, 46]) bar(sbW(lx, 60, -8), sbW(lx * 1.18, 0, -22), 1.2);
    }
    {
      const bm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mt('steel', '#33392f'), bars.length), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
      bars.forEach(([a, b, th], k) => { d.subVectors(b, a); const l = d.length(); q.setFromUnitVectors(up, d.normalize()); m4.compose(v3.addVectors(a, b).multiplyScalar(0.5), q, sc.set(th, l, th)); bm.setMatrixAt(k, m4); });
      G.add(bm);
      const fr = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mt('steel', '#2a2f29'), lamps.length), lm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), basic('#46473a'), lamps.length);
      // level 3: each bank is a grid of individual lamps (cream boxes) in front of a dark backing, with a catwalk bar below (see bank())
      const lampList = [];
      lamps.forEach(([x, y, z, face, w, h], k) => {
        q.setFromEuler(e.set(0, face, 0)); m4.compose(v3.set(x, y, z), q, sc.set(w + 2, h + 2, 2.6)); fr.setMatrixAt(k, m4);
        m4.compose(v3.set(x + Math.sin(face) * 1.5, y, z + Math.cos(face) * 1.5), q, sc.set(w, h, 1)); lm.setMatrixAt(k, m4);
        const cols = low ? 4 : Math.max(5, Math.round(w / 4.2)), rows = low ? 2 : (h > 16 ? 5 : 3), cw = w / cols, rh = h / rows;
        const rx = Math.cos(face), rz = -Math.sin(face), fx = Math.sin(face), fz = Math.cos(face);
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const lx = (c + 0.5) * cw - w / 2, ly = (r + 0.5) * rh - h / 2;
          lampList.push([x + rx * lx + fx * 2.3, y + ly, z + rz * lx + fz * 2.3, face, cw * 0.74, rh * 0.68]);
        }
      });
      sc.set(1, 1, 1);
      const lampM = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), basic('#f1e9c6'), lampList.length);
      lampList.forEach(([x, y, z, face, w, h], k) => { q.setFromEuler(e.set(0, face, 0)); m4.compose(v3.set(x, y, z), q, sc.set(w, h, 1.1)); lampM.setMatrixAt(k, m4); });
      sc.set(1, 1, 1);
      G.add(fr); G.add(lm); G.add(lampM);
    }

    // ============================ right-field wall, arcade seats, manual scoreboard ============================
    const aDeg = 15.25;
    const [bx, bz] = wallXZ(spec, 45), [ax, az] = wallXZ(spec, aDeg);
    const L = Math.hypot(ax - bx, az - bz), ux = (ax - bx) / L, uz = (az - bz) / L;
    let nx = uz, nz = -ux; if (nx * bx + nz * bz < 0) { nx = -nx; nz = -nz; }
    const P = (s, t, y) => new THREE.Vector3(bx + ux * s + nx * t, y, bz + uz * s + nz * t);
    const yaw = Math.atan2(-nx, -nz);
    {
      const [p, n, dg] = tools.span(aDeg, 45);
      const hh = (i) => wallH(spec, dg[i]);
      add(sweepSolid(p, n, (i) => [[-0.4, 0], [-0.4, hh(i)], [3, hh(i)], [3, 0]], [MAT.FACADE, MAT.CREAM, MAT.FACADE, -1], MAT.FACADE), M);
      add(sweepSolid(p, n, (i) => [[-0.4, hh(i)], [-0.4, hh(i) + 3.2], [2.5, hh(i) + 3.2], [20, hh(i) + 3.2 + 7.5], [20, 0], [3, 0]],
        [MAT.CREAM, MAT.CREAM, MAT.SEAT, MAT.FACADE, MAT.FACADE, -1], MAT.FACADE), M);
    }
    {
      const sh = new THREE.Shape(); const w = 4.2, hRect = 7.5;
      sh.moveTo(-w, 0); sh.lineTo(-w, hRect); sh.absarc(0, hRect, w, Math.PI, 0, true); sh.lineTo(w, 0); sh.lineTo(-w, 0);
      const n = Math.floor(L / 13);
      const arches = new THREE.InstancedMesh(new THREE.ShapeGeometry(sh, 10), basic(dark), n);
      for (let k = 0; k < n; k++) { const s = 8 + k * ((L - 16) / (n - 1)), pos = P(s, -0.5, 0.2); q.setFromEuler(e.set(0, yaw, 0)); m4.compose(pos, q, sc); arches.setMatrixAt(k, m4); }
      G.add(arches);
    }
    {
      const tex = textTexture((g, w, h) => {
        g.fillStyle = '#1f3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = cream; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
        const rows = 8, cols = 14, mx = 24, my = 24, cw = (w - mx * 2) / cols, ch = (h - my * 2) / rows;
        g.fillStyle = cream;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) g.fillRect(mx + c * cw + 3, my + r * ch + 3, cw - 6, ch - 6);
      }, 512, 256);
      const panel = add(new THREE.PlaneGeometry(40, 10), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
      panel.position.copy(P(L * 0.5, -0.7, 17)); panel.rotation.y = yaw;
    }

    // ============================ cove, quay and walkway ============================
    {
      // pale walkway between the arcade and the quay
      const poly = [...Pf.slice(kArc).filter((_, k) => k % 4 === 0), Pf[Pf.length - 1], [255, -254], [295, -170], [345, -54], [389, 53], [415, 115], Pf[kArc]];
      const sh = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
      const walk = add(new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), mt('pavers', '#d6c9a8')); walk.position.y = 0.25;
      // quay strip + curb along the seawall
      const A = [], B = [], Cc = [], Dd = [];
      for (const [x, z] of S) { A.push(new THREE.Vector3(x - 30, 0.35, z)); B.push(new THREE.Vector3(x, 0.35, z)); Cc.push(new THREE.Vector3(x, 0.35, z)); Dd.push(new THREE.Vector3(x, 2.4, z)); }
      strip(A, B, mt('concrete', '#cdbf9f'));
      strip(Cc, Dd, mt('concrete', conc));
      // rail posts along the seawall
      const pts = [];
      for (let k = 0; k < S.length - 1; k++) { const [x0, z0] = S[k], [x1, z1] = S[k + 1], l = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(l / 14); for (let j = 0; j < n; j++) pts.push([lerp(x0, x1, j / n), lerp(z0, z1, j / n)]); }
      const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.4, 3.4, 0.4), lam('#2b2723'), pts.length);
      pts.forEach(([x, z], k) => { m4.compose(v3.set(x - 1, 2.1, z), q.identity(), sc); posts.setMatrixAt(k, m4); });
      G.add(posts);
      { const R0 = [], R1 = []; for (const [x, z] of S) { R0.push(new THREE.Vector3(x - 1, 3.5, z)); R1.push(new THREE.Vector3(x - 1, 3.9, z)); } strip(R0, R1, lam('#2b2723'));
        const R2 = [], R3 = []; for (const [x, z] of S) { R2.push(new THREE.Vector3(x - 1, 2.2, z)); R3.push(new THREE.Vector3(x - 1, 2.5, z)); } strip(R2, R3, lam('#2b2723')); }
      // seawall face from the ground to the quay (level 5; the water itself is built with the surroundings at the end)
      { const W0 = [], W1 = []; for (const [x, z] of S) { W0.push(new THREE.Vector3(x, -3, z)); W1.push(new THREE.Vector3(x, 0.35, z)); } strip(W0, W1, mt('concrete', '#8f8a7c')); }
      // boats: two kayaks and a small motor boat
      const dirS = (() => { const [x0, z0] = S[3], [x1, z1] = S[4]; const l = Math.hypot(x1 - x0, z1 - z0); return [(x1 - x0) / l, (z1 - z0) / l]; })();
      const en = [-dirS[1], dirS[0]]; if (en[0] < 0) { en[0] = -en[0]; en[1] = -en[1]; }
      const rot = Math.atan2(dirS[0], dirS[1]);
      const boat = (k, t, ang, kind) => {
        const [x0, z0] = S[3]; const s = k * 60 - 40;
        const g = new THREE.Group(); G.add(g); g.position.set(x0 + dirS[0] * s + en[0] * t, -0.4, z0 + dirS[1] * s + en[1] * t); g.rotation.y = rot + ang;
        if (kind === 'kayak') {
          const h = add(new THREE.CylinderGeometry(0.9, 0.9, 11, 8).rotateX(Math.PI / 2), lam('#d6b25a'), g); h.scale.set(1, 0.55, 1); h.position.y = 0.5;
        } else {
          const h = add(new THREE.BoxGeometry(7, 2.2, 22), lam('#e5dfcf'), g); h.position.y = 1;
          const cab = add(new THREE.BoxGeometry(5, 3.4, 8), lam('#6f8a93'), g); cab.position.set(0, 3.7, -2);
        }
      };
      boat(0.2, 40, 0.2, 'kayak'); boat(1.1, 70, -0.5, 'kayak'); boat(2, 120, 0.9, 'boat');
    }

    // ============================ plaza and palms at the main gate ============================
    {
      const plaza = add(new THREE.CylinderGeometry(60, 60, 0.5, 32), lam('#d3c6a4')); plaza.position.set(pMain.x + pMain.nx * 62, 0.25, pMain.z + pMain.nz * 62);
      const palms = [];
      for (let k = -5; k <= 5; k++) {
        const p = at(sMain + k * 12), o = 42 + (k % 2 ? 5 : 0);
        palms.push({ x: p.x + p.nx * o, z: p.z + p.nz * o, hgt: 22 + ((k * 7) % 5) });
      }
      const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.7, 1.1, 1, 7), lam('#7d6446'), palms.length);
      const nf = 8, frond = new THREE.InstancedMesh(new THREE.BoxGeometry(1.4, 0.15, 11), lam('#4d6b3d'), palms.length * nf);
      let fi = 0;
      palms.forEach((p, k) => {
        m4.compose(v3.set(p.x, p.hgt / 2, p.z), q.identity(), sc.set(1, p.hgt, 1)); trunk.setMatrixAt(k, m4);
        for (let f = 0; f < nf; f++) {
          const a = f * Math.PI * 2 / nf + k, tilt = 0.45;
          q.setFromEuler(e.set(tilt, a, 0, 'YXZ'));
          v3.set(Math.sin(a) * 4.8 * Math.cos(tilt) + p.x, p.hgt + 1 - Math.sin(tilt) * 2.4, Math.cos(a) * 4.8 * Math.cos(tilt) + p.z);
          m4.compose(v3, q, sc.set(1, 1, 1)); frond.setMatrixAt(fi++, m4);
        }
      });
      sc.set(1, 1, 1);
      G.add(trunk); G.add(frond);
    }

    // ============================ scoreboard (center field) ============================
    // Level 4, read on photo6/photo4: main video face ~66 x 34 ft, two tall ribbon columns beside it, a lower secondary board, a clock on a mast
    // with a half-round crown truss, the park name on a plain plate, a row of pennants on the top cornice. Faces are blank dark panels.
    {
      const sb = new THREE.Group(); G.add(sb); sb.position.set(bcx, 0, bcz); sb.rotation.y = sbF.face;
      const grid = (cols, rows, line, bg) => textTexture((g, w, h) => {
        g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.lineWidth = 2;
        for (let i = 1; i < cols; i++) { g.beginPath(); g.moveTo(i * w / cols, 0); g.lineTo(i * w / cols, h); g.stroke(); }
        for (let j = 1; j < rows; j++) { g.beginPath(); g.moveTo(0, j * h / rows); g.lineTo(w, j * h / rows); g.stroke(); }
        g.lineWidth = 6; g.strokeStyle = '#6f7f72'; g.strokeRect(3, 3, w - 6, h - 6);
      }, 256, 128);
      const face = (w, h, tx, lx, ly, lz) => {   // blank panel facing the field
        const m = add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx, side: THREE.DoubleSide }), sb); m.position.set(lx, ly, lz); return m;
      };
      const dk = '#1d2a24', trim = mt('steel', '#2c4636');
      const back = add(new THREE.BoxGeometry(104, 70, 8), mt('steel', dk), sb); back.position.set(0, 60, -6);        // back structure behind the faces
      const mainB = add(new THREE.BoxGeometry(66, 34, 4), trim, sb); mainB.position.set(0, 74, 0);
      face(63, 31, grid(12, 6, '#27373a', '#111a1c'), 0, 74, 2.1);
      for (const sg of [-1, 1]) {
        const rib = add(new THREE.BoxGeometry(14, 40, 4), trim, sb); rib.position.set(41 * sg, 73, 0);
        face(12, 37, grid(2, 7, '#8a8d78', '#2a3a33'), 41 * sg, 73, 2.1);
      }
      const sec = add(new THREE.BoxGeometry(56, 22, 4), trim, sb); sec.position.set(0, 39, 0);                   // lower secondary board
      face(53, 19, grid(10, 4, '#27373a', '#111a1c'), 0, 39, 2.1);
      const cor = add(new THREE.BoxGeometry(98, 2.4, 7), mt('precast', cream), sb); cor.position.set(0, 94.4, -1);          // top cornice
      const sill = add(new THREE.BoxGeometry(70, 1.4, 6), mt('precast', cream), sb); sill.position.set(0, 56.4, 0.5);       // sill under the main face
      const walk = add(new THREE.BoxGeometry(76, 0.5, 6), lam('#33392f'), sb); walk.position.set(0, 52.5, 3);     // catwalk between the boards
      const wr = add(new THREE.BoxGeometry(76, 0.4, 0.4), lam('#33392f'), sb); wr.position.set(0, 55.6, 5.8);
      // clock on a mast, with a half-round crown truss behind it
      const mast = add(new THREE.BoxGeometry(2.4, 14, 2.4), lam(dk), sb); mast.position.set(0, 102, -1);
      const disc = add(new THREE.CylinderGeometry(7.4, 7.4, 1.4, 22).rotateX(Math.PI / 2), lam('#2b2118'), sb); disc.position.set(0, 110, -0.6);
      face(13.4, 13.4, clockTex, 0, 110, 0.4);
      const back2 = add(new THREE.PlaneGeometry(13.4, 13.4), new THREE.MeshBasicMaterial({ map: clockTex, side: THREE.DoubleSide }), sb); back2.position.set(0, 110, -1.6);
      const crown = add(new THREE.TorusGeometry(10.6, 0.55, 6, low ? 10 : 20, Math.PI), lam('#33392f'), sb); crown.position.set(0, 110, -1);
      const fin = add(new THREE.CylinderGeometry(0.25, 0.45, 6, 6), lam('#33392f'), sb); fin.position.set(0, 124.6, -1);
      // plain name plate over the cornice
      const plate = add(new THREE.BoxGeometry(27, 4.2, 1), lam('#2c4636'), sb); plate.position.set(0, 98.2, 0.6);
      const ptex = textTexture((g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#e8dcbc'; g.font = 'bold 76px Rockwell, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ORACLE PARK', w / 2, h / 2); }, 512, 80);
      const ptm = add(new THREE.PlaneGeometry(25, 3.5), new THREE.MeshBasicMaterial({ map: ptex, transparent: true, side: THREE.DoubleSide }), sb); ptm.position.set(0, 98.2, 1.2);
    }

    // (the sponsor glove sculpture was removed at level 3: no brand shapes). The camera key 'glove' now looks at the LF bleachers.
    const gDeg = -30, gR = wallR(spec, gDeg) + 4 + 62 + 40, gA = gDeg * D2R;
    const gTop = wallH(spec, gDeg) + 3 + 0.4 * 62;

    // ============================ field level ============================
    // taller yellow foul poles (photo6: well above the RF arcade roof)
    parts.poles.forEach((pl) => { pl.scale.y = 1.25; pl.position.y = 37.5; });
    // -- dugouts: low roofed boxes at the seat edge, dark opening toward the field.
    //    Position along the foul line from zone_home: roofs centered ~65-70 ft out from the plate on both lines, ~52 ft long, ~9 ft wide.
    const dugIdx = [];
    {
      const roofM = mt('metalRoof', '#3a4a40'), faceM = basic('#120e0b');
      [-1, 1].forEach((sg) => {
        let bi = 2, bd = 1e9;
        for (let i = 2; i < N1 - 2; i++) {
          const [x, z] = bPts[i]; if (x * sg < 0) continue;
          const u = sg < 0 ? -(x + z) / 1.414 : (x - z) / 1.414, dd = Math.abs(u - 68) + Math.abs(Math.abs(x) - Math.abs(z)) * 0.0;
          if (dd < bd) { bd = dd; bi = i; }
        }
        dugIdx.push(bi);
        const [px, pz] = bPts[bi], [nx, nz] = bN[bi];
        let tx = bPts[bi + 2][0] - bPts[bi - 2][0], tz = bPts[bi + 2][1] - bPts[bi - 2][1]; const tl = Math.hypot(tx, tz); tx /= tl; tz /= tl;
        if (tz * -nx + -tx * -nz < 0) { tx = -tx; tz = -tz; }       // local +x must point toward the field (-normal)
        const g = new THREE.Group(); G.add(g);
        g.position.set(px + nx * 3.2, 0, pz + nz * 3.2); g.rotation.y = Math.atan2(tx, tz);
        const body = add(new THREE.BoxGeometry(9, 5.4, 52), mt('concrete', '#c8bd9c'), g); body.position.y = 2.7;
        const roof = add(new THREE.BoxGeometry(10.2, 0.8, 53.2), roofM, g); roof.position.y = 5.6;
        const hole = add(new THREE.PlaneGeometry(46, 2.6), faceM, g); hole.rotation.y = Math.PI / 2; hole.position.set(4.6, 2.5, 0);
        const rail = add(new THREE.BoxGeometry(0.4, 0.4, 50), lam('#d8cfae'), g); rail.position.set(4.8, 4.6, 0);
      });
    }
    // -- backstop net: transparent mesh on an arc behind the plate, with posts
    {
      const R = 57, a0 = -1.0, a1 = 1.0, nA = 24, y0 = 4, y1 = 36;
      const netTex = textTexture((g, w, h) => {
        g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(40,44,40,0.5)'; g.lineWidth = 1.5;
        for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.lineTo(i * w / 8, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 8); g.lineTo(w, i * h / 8); g.stroke(); }
      }, 64, 64);
      netTex.wrapS = netTex.wrapT = THREE.RepeatWrapping; netTex.repeat.set(24, 5);
      const pos = [], uv = [], idx = [];
      for (let k = 0; k <= nA; k++) { const a = a0 + (a1 - a0) * k / nA, x = R * Math.sin(a), z = R * Math.cos(a); pos.push(x, y0, z, x, y1, z); uv.push(k / nA, 0, k / nA, 1); if (k) { const b = (k - 1) * 2; idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); } }
      const ng = new THREE.BufferGeometry(); ng.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); ng.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); ng.setIndex(idx);
      add(ng, new THREE.MeshBasicMaterial({ map: netTex, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      const npost = 9, posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3, 0.3, 38, 6), lam('#3a423d'), npost);
      for (let k = 0; k < npost; k++) { const a = a0 + (a1 - a0) * k / (npost - 1); m4.compose(v3.set((R + 0.6) * Math.sin(a), 19, (R + 0.6) * Math.cos(a)), q.identity(), sc.set(1, 1, 1)); posts.setMatrixAt(k, m4); }
      G.add(posts);
      // top cable
      const top = [], top2 = [];
      for (let k = 0; k <= nA; k++) { const a = a0 + (a1 - a0) * k / nA; top.push(new THREE.Vector3(R * Math.sin(a), 36.2, R * Math.cos(a))); top2.push(new THREE.Vector3(R * Math.sin(a), 36.8, R * Math.cos(a))); }
      strip(top, top2, lam('#1e2723'));
    }
    // -- bullpens beyond the center-field wall, either side of the open garden (zone_center: gray pens with mound clumps)
    {
      const pens = [{ x0: -84, x1: -50, z0: -444, z1: -398 }, { x0: 72, x1: 104, z0: -446, z1: -400 }];
      const wallBox = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mt('concrete', '#3a5a48'), pens.length * 3);
      const moundM = new THREE.InstancedMesh(new THREE.CylinderGeometry(3.2, 4.4, 1, 12), lam('#a8745a'), pens.length * 2);
      const plateM = new THREE.InstancedMesh(new THREE.BoxGeometry(1.3, 0.12, 1.3), lam('#f2ecd8'), pens.length * 2);
      let wk = 0, mk = 0;
      pens.forEach(({ x0, x1, z0, z1 }) => {
        const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
        const floor = add(new THREE.BoxGeometry(w, 0.4, d), mt('gravel', '#8b6a50')); floor.position.set(cx, 0.2, cz);
        // fence/wall: back and both sides, 4.5 ft; the field-side wall is the outfield wall itself
        [[cx, z0, w, 0.8], [x0, cz, 0.8, d], [x1, cz, 0.8, d]].forEach(([x, z, sx, sz]) => { m4.compose(v3.set(x, 2.5, z), q.identity(), sc.set(sx, 4.6, sz)); wallBox.setMatrixAt(wk++, m4); });
        // two pitching mounds with plates, side by side along the width
        for (let k = 0; k < 2; k++) {
          const mx = x0 + w * (0.3 + 0.4 * k), mz = z0 + d * 0.55;
          m4.compose(v3.set(mx, 0.7, mz), q.identity(), sc.set(1, 0.7, 1)); moundM.setMatrixAt(mk, m4);
          m4.compose(v3.set(mx, 0.5, mz + 3), q.identity(), sc.set(1, 1, 1)); plateM.setMatrixAt(mk++, m4);
        }
        // bench with a small roof along the back wall
        const bench = add(new THREE.BoxGeometry(w * 0.6, 0.6, 1.6), lam('#5b4a38')); bench.position.set(cx, 1.7, z0 + 1.6);
        const bro = add(new THREE.BoxGeometry(w * 0.7, 0.4, 5), mt('metalRoof', '#3a4a40')); bro.position.set(cx, 6.6, z0 + 2.4);
      });
      sc.set(1, 1, 1);
      G.add(wallBox); G.add(moundM); G.add(plateM);
      // bleacher terraces overlooking the pens (the white striped blocks on the sheet)
      [[-98, -48, -470, -445], [40, 70, -486, -426], [72, 104, -490, -448]].forEach(([x0, x1, z0, z1]) => {
        const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0, 4); sh.lineTo(z1 - z0, 14); sh.lineTo(z1 - z0, 0);
        const g = new THREE.ExtrudeGeometry(sh, { depth: x1 - x0, bevelEnabled: false });
        g.rotateY(Math.PI / 2); g.translate(x0, 0, 0);                // profile runs along -z (shape x -> -z)
        { const ps = g.attributes.position, uv = g.attributes.uv;   // rows: one repeat = 24 ft across, 3 ft up the slope
          for (let k = 0; k < ps.count; k++) uv.setXY(k, ps.getX(k) / 24, ps.getZ(k) * 1.1 / 3); uv.needsUpdate = true; }
        const bl = add(g, M[MAT.SEAT]); bl.position.set(0, 0, z1); bl.scale.z = 1;
      });
    }
    // -- boards in the walls: plain muted panels with blank slots (no names)
    {
      const tex = textTexture((g, w, h) => {
        g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d8d0b8'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
        g.fillStyle = '#e2dcc6'; for (let i = 0; i < 3; i++) g.fillRect(14 + i * 82, 18, 66, h - 36);
      }, 256, 64);
      const cols = ['#4b6d5a', '#7b5a46', '#55697a', '#8a7a52', '#5e6b52', '#7a4e44'];
      const list = [];
      for (let k = 0; k < 9; k++) list.push(-41 + k * 3.7);              // left-field wall
      for (let k = 0; k < 7; k++) list.push(-11.2 + k * 3.7);            // center / right-center wall (skips the batter's eye)
      const keep = list.filter((dg) => Math.abs(dg) > 5.2 && dg < 15);
      const bp = new THREE.InstancedMesh(new THREE.PlaneGeometry(14, 3.6), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }), keep.length);
      keep.forEach((dg, k) => {
        const [x, z] = wallXZ(spec, dg), [x1, z1] = wallXZ(spec, dg - 0.4), [x2, z2] = wallXZ(spec, dg + 0.4);
        let nx2 = z2 - z1, nz2 = -(x2 - x1); const l = Math.hypot(nx2, nz2); nx2 /= l; nz2 /= l; if (nx2 * x + nz2 * z > 0) { nx2 = -nx2; nz2 = -nz2; }
        const hw = wallH(spec, dg);
        m4.compose(v3.set(x + nx2 * 0.5, Math.max(2.2, hw * 0.55), z + nz2 * 0.5), q.setFromEuler(e.set(0, Math.atan2(nx2, nz2), 0)), sc.set(1, hw < 5 ? 0.7 : 1, 1)); bp.setMatrixAt(k, m4);
        bp.setColorAt(k, new THREE.Color(cols[k % cols.length]));
      });
      sc.set(1, 1, 1); G.add(bp);
    }
    // -- flags: poles with plain pennants on the RF arcade roof and the scoreboard top
    {
      const poles = [];
      for (let k = 0; k < 6; k++) { const pp = P(18 + k * ((L - 36) / 5), 1.2, wallH(spec, 30) + 3.2); poles.push([pp.x, pp.y, pp.z, 24]); }
      for (let k = 0; k < (low ? 5 : 9); k++) { const c = sbW(((low ? 2 : 4) - k) * (low ? 20 : 11), 95.6, -2); poles.push([c.x, c.y, c.z, 9 + (k % 3) * 2]); }
      const pm2 = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.28, 1, 5), lam('#cfc9b4'), poles.length);
      const fl = new THREE.InstancedMesh(new THREE.PlaneGeometry(6, 3.4), basic('#fff', {}), poles.length);
      const fc = ['#b0573a', '#e8dcbc', '#2f5a45', '#c99a58', '#55697a'];
      poles.forEach(([x, y, z, h], k) => {
        m4.compose(v3.set(x, y + h / 2, z), q.identity(), sc.set(1, h, 1)); pm2.setMatrixAt(k, m4);
        m4.compose(v3.set(x + 3.1, y + h - 1.9, z), q.setFromEuler(e.set(0, 0.3 * (k % 3 - 1), 0)), sc.set(1, 1, 1)); fl.setMatrixAt(k, m4); fl.setColorAt(k, new THREE.Color(fc[k % fc.length]));
      });
      G.add(pm2); G.add(fl);
    }

    // -- level 3: railings. Lower bowl front, cross-aisle front, and glass at the front of the upper deck.
    {
      const sl = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
      const ids = sl(2, N1 - 2), idsU = sl(iR, iL);
      const off = (list, d) => list.map((i) => [bPts[i][0] + bN[i][0] * d(i), bPts[i][1] + bN[i][1] * d(i)]);
      G.add(tools.rail(off(ids, () => 0.5), (k) => 3.5, { height: 3.4, color: '#4a4d44', lod: ctx.lod }));
      G.add(tools.rail(off(ids, (i) => prof[i].dm + 0.5), (k) => prof[ids[k]].hm, { height: 3.2, color: '#4a4d44', lod: ctx.lod }));
      G.add(tools.rail(off(idsU, (i) => prof[i].d0 + 0.5), (k) => prof[idsU[k]].h0, { height: 3.4, glass: true, color: '#7d7a6c', lod: ctx.lod }));
    }

    // ============================ camera stops ============================
    const setView = (key, pos, look, label, extra = {}) => {
      const pa = Array.isArray(pos) ? pos : [pos.x, pos.y, pos.z], la = Array.isArray(look) ? look : [look.x, look.y, look.z];
      ctx.views[key] = { pos: pa, look: la, label, ...extra };
      const v = ctx.views[key]; v.dir = new THREE.Vector3(...v.look).sub(new THREE.Vector3(...v.pos)).normalize();
    };
    const ib = Math.round(0.5 * N1), iu = Math.round(0.62 * N1);
    { const p = prof[ib], d = p.d0 + 4; setView('pressbox', at3(ib, d, deckY(ib, d) + 6), [0, 0, -170], 'Press Box'); }
    { const p = prof[iu], d = p.d0 + (p.dEnd - p.d0) * 0.6; setView('upper', at3(iu, d, deckY(iu, d) + 4.5), [0, 0, -150], 'Upper Deck'); }
    setView('cove', [575, 105, 140], [215, 24, -30], 'Kayak in the Cove');
    setView('glove', [70, 6, -250], [gR * Math.sin(gA), gTop + 8, -gR * Math.cos(gA)], 'Left-Field Bleachers', { walk: true });
    { const pc = at(sMain + 6); setView('plaza', [pc.x + pc.nx * 74, 10, pc.z + pc.nz * 74], [pMain.x, 52, pMain.z], 'Clock Tower Plaza'); }

    // ============================ level 3: merge pass (draw-call budget) ============================
    // Every plain mesh this module added is baked into G space and merged per material; multi-material sweeps are split
    // by material group. Instanced meshes keep their instances but lose their per-face groups (single material).
    {
      G.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(G.matrixWorld).invert(), nm = new THREE.Matrix3(), mm = new THREE.Matrix4();
      const buckets = new Map(), kill = [];
      const keyOf = (m) => [m.type, m.userData.kind || '', m.roughness, m.metalness, m.color ? m.color.getHexString() : '', m.side, m.transparent ? m.opacity : 1, m.map ? m.map.uuid : '', m.depthWrite, m.vertexColors ? 1 : 0].join('|');
      G.traverse((o) => {
        if (pre.has(o) || !o.isMesh) return;
        if (o.isInstancedMesh) { if (!Array.isArray(o.material)) o.geometry.clearGroups(); return; }
        const g = o.geometry, mats = Array.isArray(o.material) ? o.material : [o.material];
        if (!g.attributes.position || mats.some((m) => !m || m.isShaderMaterial)) return;
        mm.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(mm);
        const ng = g.index ? g.toNonIndexed() : g.clone(); if (!ng.attributes.normal) ng.computeVertexNormals();
        const groups = Array.isArray(o.material) && g.groups.length ? g.groups : [{ start: 0, count: Infinity, materialIndex: 0 }];
        const P = ng.attributes.position, Nn = ng.attributes.normal, U = ng.attributes.uv;
        groups.forEach((gr) => {
          const m = mats[gr.materialIndex]; if (!m) return;
          const a = gr.start, b = Math.min(P.count, gr.start + gr.count);
          const key = Array.isArray(o.material) ? m.uuid : keyOf(m);
          let bk = buckets.get(key); if (!bk) buckets.set(key, bk = { m, pos: [], nor: [], uv: [] });
          for (let i = a; i < b; i++) {
            v3.fromBufferAttribute(P, i).applyMatrix4(mm); bk.pos.push(v3.x, v3.y, v3.z);
            v3.fromBufferAttribute(Nn, i).applyMatrix3(nm).normalize(); bk.nor.push(v3.x, v3.y, v3.z);
            bk.uv.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0);
          }
        });
        kill.push(o);
      });
      kill.forEach((o) => { if (o.parent) o.parent.remove(o); o.geometry.dispose(); });
      buckets.forEach((bk) => {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(bk.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(bk.nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(bk.uv, 2));
        G.add(new THREE.Mesh(g, bk.m));
      });
    }

    // ====================================================================================================================
    // LEVEL 5: surroundings (built after the merge pass above, so ctx.tools.env geometry is left to the shared merge)
    // ====================================================================================================================
    {
      const E = tools.env, SU = () => parts.surroundings;
      const S2 = Math.SQRT1_2;
      // SoMa grid frame: p runs along the south-east axis, q' toward the south-west; both at 45 degrees to the model axes
      const PQ = (p, q) => [(p - q) * S2, (p + q) * S2];
      const RC = (p0, q0, p1, q1) => [PQ(p0, q0), PQ(p1, q0), PQ(p1, q1), PQ(p0, q1)];
      const inSheet = (p, q) => { const [x, z] = PQ(p, q); return x > -1540 && x < 1640 && z > -2190 && z < 1790; };
      let seed = 1234; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      const spline = (pts, step = 20) => {                         // Catmull-Rom through pts, sampled about every `step` ft
        const out = [pts[0]];
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)];
          const L = Math.hypot(c[0] - b[0], c[1] - b[1]), n = Math.max(1, Math.ceil(L / step));
          for (let j = 1; j <= n; j++) {
            const t = j / n, t2 = t * t, t3 = t2 * t;
            out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (-a[k] + c[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * t3)));
          }
        }
        return out;
      };
      const stripPoly = (pts, w) => {                              // thin polygon around a polyline
        const L = [], Rr = [];
        pts.forEach((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; L.push([q[0] - dz / l * w / 2, q[1] + dx / l * w / 2]); Rr.push([q[0] + dz / l * w / 2, q[1] - dx / l * w / 2]); });
        return [...L, ...Rr.reverse()];
      };
      const pqLine = (arr) => arr.map(([p, q]) => PQ(p, q));
      const WATER_Y = -0.9;

      E.ground(2500);
      E.config({ era: 2026, cars: 0.3, traffic: 0.12 });

      // ------------------------------------------------------------------------------------------------ water
      // San Francisco Bay, McCovey Cove (China Basin) and the Mission Creek channel as one polygon (traced on wide_survey)
      {
        const S = [[68, -640], [132, -500], [186, -385], [255, -254], [295, -170], [345, -54], [389, 53], [415, 115], [430, 190]];
        const chanW = pqLine([[438, -170], [800, -215], [1200, -262], [1750, -340]]).map(([x, z]) => [x, z]);
        const chanE = pqLine([[612, -477], [799, -474], [1011, -473], [1216, -480], [1750, -478]]);
        const wpoly = [[-2600, -2600], [2600, -2600], [2600, -708], [616, -708], [612, -300], [606, 5], [700, 48], ...chanE.slice(0, 1).map(() => [770, 95]), ...chanE.slice(1), ...chanW.slice().reverse(), ...S.slice().reverse(), [68, -708], [-2600, -708]];
        E.area(wpoly, 'water', { y: WATER_Y, color: '#4f7077' });
        // water-edge: Mission Rock shore riprap strip along x ~ 606..640
        E.area([[606, -700], [645, -700], [648, -10], [606, 5]], 'gravel', { y: -2.2, color: '#8b8678' });
      }

      // ------------------------------------------------------------------------------------------------ park pad and promenade
      {
        const ring = []; for (let k = 0; k <= kArc; k += 3) ring.push([Pf[k][0] + Nf[k][0] * 62, Pf[k][1] + Nf[k][1] * 62]);
        ring.push([Pf[kArc][0] + Nf[kArc][0] * 62, Pf[kArc][1] + Nf[kArc][1] * 62]);
        const pad1 = [...ring, ...Pf.slice(kArc).filter((_, k) => k % 4 === 0), Pf[Pf.length - 1], [150, -500], [-150, -500]];
        const padPlate = (poly, hTop) => {
          const sh = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
          const g = new THREE.ExtrudeGeometry(sh, { depth: hTop + 3, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, -3, 0);
          add(g, mt('concrete', '#a9a08d'));
        };
        padPlate(pad1, -0.15);
        const walkP = [...Pf.slice(kArc).filter((_, k) => k % 4 === 0), Pf[Pf.length - 1], [255, -254], [295, -170], [345, -54], [389, 53], [415, 115], Pf[kArc]];
        padPlate(walkP, 0.2);
        // strip of paving between the pad and the boulevard, the Giants' offices and the quay
        E.area(RC(-520, 90, 470, 245), 'plaza', { y: -2.2, color: '#b9ae98' });
        // promenade and parking north of the park (South Beach waterfront)
        E.area([[-1500, -712], [66, -712], [66, -652], [-1500, -652]], 'plaza', { y: -2.2, color: '#b8ae9a' });
        E.area([[-670, -570], [-330, -570], [-330, -500], [-300, -440], [-460, -410], [-670, -420]], 'parking', { y: -2.3, cars: 0.7 });
        E.area([[-360, -660], [-150, -660], [-150, -610], [-360, -610]], 'parking', { y: -2.3, cars: 0.7 });
        E.area([[-300, -515], [-160, -445], [-200, -412], [-310, -440]], 'parking', { y: -2.3, cars: 0.7 });
        E.area([[-1090, -648], [-800, -650], [-700, -560], [-640, -450], [-760, -430], [-860, -470], [-1000, -540], [-1090, -600]], 'lawn', { y: -2.3 });
        E.area([[-800, -540], [-740, -540], [-740, -480], [-800, -480]], 'pavers', { y: -2.2, color: '#6d8190' });  // round playground basin
        E.buildings([
          [[[-665, -622], [-490, -622], [-490, -566], [-665, -566]], 30, { style: 'industrial', color: '#8b9a9e' }],
          [[[-410, -450], [-300, -450], [-300, -400], [-410, -400]], 24, { style: 'retail', color: '#b3a58b' }],
          [[[-540, -430], [-480, -430], [-480, -380], [-540, -380]], 22, { style: 'warehouse', color: '#9a5c44' }],
        ]);
        // palms along the promenade and the walkway, trees in the lots
        E.treeRow([[-520, -652], [30, -652]], 38, { kind: 'palm', size: 34, seed: 11, offset: 8 });
        E.treeRow([[-480, -460], [-300, -545], [-230, -600]], 30, { kind: 'palm', size: 32, seed: 12 });
        E.treeRow(S.slice(3, 8), 46, { kind: 'palm', size: 30, seed: 13, offset: 44 });
        E.treeRow([[-690, -420], [-330, -420]], 34, { kind: 'deciduous', size: 26, seed: 14 });
        E.treeRow([[-1000, -520], [-800, -470]], 30, { kind: 'deciduous', size: 30, seed: 15 });
      }

      // ------------------------------------------------------------------------------------------------ streets (grid frame)
      {
        const BL = spline(pqLine([[-1560, 722], [-1500, 680], [-1400, 615], [-1300, 525], [-1200, 432], [-1000, 360], [-800, 318], [-500, 312], [0, 312], [900, 316], [1900, 322]]), 25);
        E.road(BL, 148, { lanes: 6, sidewalk: 12, lines: false, traffic: 0.18 });
        // median with Muni tracks (two tracks) and a line of trees each side
        const MED = spline(pqLine([[-1560, 722], [-1500, 680], [-1400, 615], [-1300, 525], [-1200, 432], [-1000, 360], [-800, 318], [-500, 312], [0, 312], [900, 316], [1900, 322]]), 25);
        E.area(stripPoly(MED, 42), 'sidewalk', { y: -1.7, color: '#a89f8b' });
        E.rail(MED, { tracks: 2, y: -1.6 });
        const off = (pts, o) => pts.map((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [q[0] - dz / l * o, q[1] + dx / l * o]; });
        for (const o of [-28, 28]) E.treeRow(off(MED, o), 32, { kind: 'deciduous', size: 30, seed: 21 + o });
        E.lamps(off(MED, 0).filter((_, i) => i % 4 === 0), { height: 30, seed: 5 });
        // cross streets and avenues
        E.road(pqLine([[-1170, 715], [-450, 715], [1900, 715]]), 58, { lanes: 4, traffic: 0.15 });
        E.road(pqLine([[-1100, 1340], [1900, 1340]]), 82, { lanes: 6, sidewalk: 12 });
        E.road(pqLine([[-455, 1005], [420, 1005]]), 30, { lanes: 2, sidewalk: 8 });
        E.road(pqLine([[440, 45], [1330, 45]]), 40, { lanes: 2, sidewalk: 14 });
        E.road(pqLine([[-470, 385], [-470, 1900]]), 56, { lanes: 4 });
        E.road(pqLine([[430, 1900], [430, -135]]), 64, { lanes: 4, traffic: 0.2 });
        E.road(pqLine([[1350, 1500], [1350, -255]]), 84, { lanes: 6, sidewalk: 12, traffic: 0.2 });
        E.road(pqLine([[-810, 1700], [-810, 725]]), 34, { lanes: 2, sidewalk: 8 });
        E.road(pqLine([[-1170, 720], [-1100, 600], [-1020, 440]]), 36, { lanes: 2, sidewalk: 8 });
        // roads of the Mission Rock side (axis aligned in the model)
        E.road([[790, 32], [900, 34], [1400, 46]], 56, { lanes: 4, sidewalk: 12 });
        E.road([[1075, -520], [1075, 20]], 40, { lanes: 2, sidewalk: 12 });
        E.road([[728, -430], [734, -150], [738, 24]], 20, { lanes: 2, sidewalk: 6 });
        // lines of street trees on the avenues
        for (const [pp, q0, q1, o] of [[-470, 420, 1500, 36], [430, 60, 1500, 40], [1350, -200, 1100, 50]]) {
          for (const sg of [-1, 1]) E.treeRow(pqLine([[pp + sg * o, q0], [pp + sg * o, q1]]), 36, { kind: 'deciduous', size: 28, seed: 31 + pp + sg });
        }
        for (const q of [715, 1340]) for (const sg of [-1, 1]) E.treeRow(pqLine([[-400, q + sg * 38], [1500, q + sg * 38]]), 40, { kind: 'deciduous', size: 26, seed: 41 + q + sg });
      }

      // ------------------------------------------------------------------------------------------------ bridges
      // Lefty O'Doul (Third Street) bridge: rolling-lift bascule, drawn as a through truss, with its counterweight housings
      E.bridge([[432, 188], [790, 26]], { type: 'truss', width: 70, height: 3.5, trussHeight: 24, color: '#4d5a58', y: -3, surfaceColor: '#6f6d67' });
      E.buildings([
        [[[428, 200], [456, 214], [446, 238], [418, 224]], 44, { mat: 'steel', color: '#4d5a58' }],
        [[[ 405, 176], [433, 190], [423, 214], [395, 200]], 44, { mat: 'steel', color: '#4d5a58' }],
      ]);
      // Fourth Street bridge over the same channel
      E.bridge(pqLine([[1350, -262], [1350, -490]]), { type: 'truss', width: 80, height: 3.5, trussHeight: 20, color: '#555f5c', y: -3 });
      // Bay Bridge, west span (suspension). Real position is ~4,500 ft north-north-west of home plate, beyond the model's 2,500 ft limit;
      // it is drawn compressed, as a distant landmark at the north edge: two suspension spans meeting at a central anchorage.
      E.bridge([[-1750, -1720], [-300, -2060]], { type: 'suspension', width: 64, height: 120, towerHeight: 210, color: '#6f7a78', towerColor: '#77807e', y: -3 });
      E.bridge([[-300, -2060], [1250, -2330]], { type: 'suspension', width: 64, height: 120, towerHeight: 210, color: '#6f7a78', towerColor: '#77807e', y: -3 });

      // ------------------------------------------------------------------------------------------------ marina, piers, jetties
      {
        const cols = [[-960, -1470], [-790, -1480], [-660, -1485], [-510, -1490], [-385, -1495], [-245, -1480], [-115, -1365]];
        const tilt = 0.068, zb = -712;
        const fin = [], boat = [], bcol = [];
        const m4b = new THREE.Matrix4(), qb = new THREE.Quaternion(), eb = new THREE.Euler(), vb = new THREE.Vector3(), sb2 = new THREE.Vector3();
        const palette = ['#e8e2d2', '#dcd6c4', '#c9d0cf', '#e8e2d2', '#b8c4c8', '#d9cfae', '#e8e2d2'];
        cols.forEach(([xb, zt]) => {
          const xt = xb - tilt * (zb - zt), len = zb - zt, ang = Math.atan2(xt - xb, zt - zb);
          E.area(stripPoly([[xb, zb], [xt, zt]], 5), 'pavers', { y: -0.5, color: '#9a9484' });
          const n = Math.floor(len / 26);
          for (let i = 1; i < n; i++) {
            const t = i / n, cx = xb + (xt - xb) * t, cz = zb + (zt - zb) * t;
            for (const sg of [-1, 1]) {
              const fx = cx + Math.cos(ang) * sg * 17, fz = cz - Math.sin(ang) * sg * 17;
              qb.setFromEuler(eb.set(0, ang + Math.PI / 2, 0)); m4b.compose(vb.set(fx, -0.4, fz), qb, sb2.set(1, 0.4, 2.4)); fin.push(m4b.clone());
              // boats on both sides of each finger
              for (const sd of [-1, 1]) if (rnd() > 0.12) {
                const bx = fx + Math.sin(ang) * sd * 8, bz = fz + Math.cos(ang) * sd * 8, bl = 16 + rnd() * 14;
                qb.setFromEuler(eb.set(0, ang + Math.PI / 2, 0)); m4b.compose(vb.set(bx, 0.2, bz), qb, sb2.set(bl, 2.6 + rnd() * 1.5, 5.2)); boat.push(m4b.clone()); bcol.push(palette[Math.floor(rnd() * palette.length)]);
              }
            }
          }
        });
        const mk = (list, kind, color, cols2) => {
          const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mt(kind, color), list.length);
          list.forEach((m, k) => { im.setMatrixAt(k, m); if (cols2) im.setColorAt(k, new THREE.Color(cols2[k])); });
          im.instanceMatrix.needsUpdate = true; im.userData.envInst = true; SU().add(im);
        };
        if (!low) { mk(fin, 'wood', '#8a7a62'); mk(boat, 'matte', '#ffffff', bcol); }
        // outer jetty and wave screen, pier sheds
        E.area(stripPoly([[8, -1335], [8, -708]], 12), 'pavers', { y: -0.5, color: '#8b8576' });
        E.area(stripPoly([[-1317, -1580], [-250, -1640], [-60, -1560], [80, -1365]], 14), 'pavers', { y: -0.5, color: '#8b8576' });
        E.buildings([
          [[[-1305, -1280], [-1135, -1280], [-1135, -690], [-1305, -690]], 34, { mat: 'concrete', color: '#aaa493', roofMat: 'metalRoof', roofColor: '#8a8f86' }],
          [[[774, -1403], [1188, -1434], [1219, -855], [1001, -722], [867, -753]], 42, { mat: 'concrete', color: '#b5aea0', roofMat: 'metalRoof', roofColor: '#d8d6cc' }],
        ]);
      }

      // ------------------------------------------------------------------------------------------------ Mission Bay / Mission Rock (traced in model axes)
      {
        E.area([[650, -700], [860, -700], [850, -400], [640, -380], [640, -520]], 'lawn', { y: -2.3 });
        E.area([[748, -690], [830, -690], [830, -560], [748, -560]], 'gravel', { y: -2.2, color: '#a39a88' });
        E.area([[1200, -700], [1400, -700], [1400, -440], [1200, -440]], 'parking', { y: -2.3, cars: 0.5 });
        E.area([[920, -640], [1060, -640], [1060, -480], [920, -480]], 'plaza', { y: -2.2 });
        E.buildings([
          [[[840, -410], [1040, -410], [1040, -290], [840, -290]], 150, { style: 'office', color: '#a4a49c' }],
          [[[1030, -485], [1230, -485], [1230, -400], [1030, -400]], 110, { style: 'office', color: '#b2ab98' }],
          [[[1070, -260], [1350, -260], [1350, -40], [1070, -40]], 115, { style: 'office', color: '#a9a69b' }],
          [[[985, -170], [1065, -170], [1065, -35], [985, -35]], 190, { style: 'apartment', color: '#8a4a3a', base: { mat: 'brick', height: 20, color: '#8a4a3a' } }],
          [[[800, -160], [985, -160], [985, -40], [800, -40]], 90, { style: 'apartment', color: '#b6ac98' }],
          [[[900, 70], [1050, 60], [1130, 150], [1100, 250], [1000, 200], [910, 130]], 95, { style: 'hotel', color: '#b1ab9c' }],
          [[[1160, 40], [1340, 40], [1340, 180], [1180, 180]], 110, { style: 'office', color: '#aeb0a8' }],
          [[[1140, 260], [1270, 230], [1360, 420], [1380, 490], [1250, 490], [1160, 340]], 100, { style: 'apartment', color: '#b9b2a0' }],
          [[[1400, 70], [1560, 70], [1560, 230], [1400, 230]], 95, { style: 'office', color: '#a8a395' }],
        ]);
        E.treeRow([[900, -300], [900, 20]], 34, { kind: 'deciduous', size: 26, seed: 51 });
        E.treeRow([[690, -380], [700, -20]], 30, { kind: 'deciduous', size: 22, seed: 52 });
        E.treeRow([[790, 60], [1380, 76]], 40, { kind: 'deciduous', size: 24, seed: 53, offset: 40 });
      }

      // ------------------------------------------------------------------------------------------------ city blocks (grid frame)
      {
        const B = [];                                                            // [p0, q0, p1, q1, height, opts]
        // traced, next to the park and along the boulevard (tops read from shadows against the park's 104 ft steel top, about 1 ft per ft)
        const T = [
          [-300, 400, -210, 675, 70], [-200, 405, -40, 530, 80], [-200, 550, -40, 675, 65], [-30, 405, 100, 675, 85], [100, 405, 230, 600, 80],
          [235, 410, 350, 530, 70], [110, 620, 350, 675, 45], [-660, 400, -510, 660, 70], [-640, 410, -530, 560, 175, { color: '#b5ad99' }],
          [-450, 490, -310, 540, 55], [-445, 555, -310, 675, 60], [-800, 480, -520, 700, 90],
          [280, -30, 390, 140, 55], [200, -160, 290, -30, 38], [-770, 80, -610, 200, 28], [-900, -80, -760, 70, 32],
          [465, 420, 860, 500, 85], [465, 590, 860, 680, 85], [465, 500, 570, 590, 85],
          [900, 420, 1300, 500, 90], [900, 600, 1300, 680, 90], [900, 500, 940, 600, 90], [1200, 500, 1300, 600, 90],
          [485, 80, 680, 250, 90], [680, 80, 900, 125, 90], [680, 190, 900, 250, 90], [880, 125, 900, 190, 90], [935, 80, 1300, 250, 90],
          [1375, 100, 1490, 270, 170, { color: '#b9b3a2' }],
          [510, -80, 1285, 25, 95, { color: '#c5bba5' }], [560, -250, 1330, -95, 60, { color: '#bdb5a0' }],
          [-1340, 740, -1110, 940, 75], [-1070, 745, -800, 910, 75], [-1340, 420, -1100, 660, 70], [-1060, 590, -820, 660, 70],
          [-440, 750, -300, 1000, 65, { style: 'garage', color: '#a79f8d' }],
        ];
        T.forEach(([p0, q0, p1, q1, h, o]) => B.push([RC(p0, q0, p1, q1), h, o || {}]));
        // procedural infill of the remaining blocks: lots of 110-210 ft along p, one or two rows deep, seeded heights
        const blocks = [[-455, 745, 410, 1300], [-455, 1380, 410, 1700], [440, 745, 1330, 1300], [440, 1380, 1330, 1700], [-1100, 745, -820, 1300], [-1100, 1380, -480, 1700], [1360, 420, 1800, 1300], [-1500, 1000, -1100, 1300]];
        const taken = (poly) => { let c = [0, 0]; poly.forEach(([x, z]) => { c[0] += x / 4; c[1] += z / 4; }); return c; };
        for (const [bp0, bq0, bp1, bq1] of blocks) {
          const rows = bq1 - bq0 > 330 ? 2 : 1, dq = (bq1 - bq0 - 12) / rows;
          for (let r = 0; r < rows; r++) {
            let p = bp0 + 6;
            while (p < bp1 - 40) {
              const w = Math.min(bp1 - 6 - p, 110 + rnd() * 100), qa = bq0 + 6 + r * dq, qb = qa + dq - 8 - rnd() * 14;
              const poly = RC(p, qa, p + w - 8, qb), c = taken(poly);
              const pc = (c[0] + c[1]) * S2, qc = (c[1] - c[0]) * S2;
              if (inSheet(p, qa) && inSheet(p + w, qb) && !(c[0] > 15 && c[0] < 500 && c[1] > -700 && c[1] < 175 && false)) {
                const r0 = rnd(), h = r0 < 0.12 ? 110 + rnd() * 70 : r0 < 0.55 ? 62 + rnd() * 24 : 34 + rnd() * 24;
                const o = rnd() < 0.3 ? { style: 'apartment', color: ['#9a5c44', '#8d5a47', '#a66a50'][Math.floor(rnd() * 3)] } : rnd() < 0.2 ? { style: 'warehouse' } : rnd() < 0.15 ? { style: 'garage' } : {};
                B.push([poly, h, o]);
              }
              p += w;
            }
          }
        }
        // South Park: oval lawn with a ring road
        const oval = []; for (let k = 0; k < 28; k++) { const a = k / 28 * Math.PI * 2; oval.push(PQ(-15 + 285 * Math.cos(a), 1715 + 112 * Math.sin(a))); }
        const ovalIn = oval.map(([x, z]) => [x * 0.93 + 0, z * 0.93]);
        E.area(oval.map(([x, z]) => [x, z]), 'lawn', { y: -2.2 });
        let list = B.filter((b) => { const c = taken(b[0]); return inSheet((c[0] + c[1]) * S2, (c[1] - c[0]) * S2); });
        if (low) list = list.filter((b) => b[1] >= 85 || Math.abs((b[0][1][0] - b[0][0][0]) * (b[0][2][1] - b[0][1][1])) > 40000);
        E.buildings(list);
        // trees in South Park
        const sp = []; for (let k = 0; k < 60; k++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()); sp.push(PQ(-15 + 255 * rr * Math.cos(a), 1715 + 95 * rr * Math.sin(a))); }
        E.trees(sp, { kind: 'deciduous', size: 36, seed: 61 });
        // tennis courts and pools are small: courts as pavers
        E.area(RC(-1040, 950, -910, 1040), 'pavers', { y: -2.2, color: '#5d7a86' });
      }

      // ------------------------------------------------------------------------------------------------ views
      ctx.views.district = { pos: [-1250, 1500, 1150], look: [120, 0, -100], orbit: true, label: 'Neighborhood' };
      ctx.views.district.dir = new THREE.Vector3(...ctx.views.district.look).sub(new THREE.Vector3(...ctx.views.district.pos)).normalize();
      ctx.views.bridge = { pos: [818, 9, 24], look: [430, 26, 190], label: 'O\u2019Doul Bridge' };
      ctx.views.bridge.dir = new THREE.Vector3(...ctx.views.bridge.look).sub(new THREE.Vector3(...ctx.views.bridge.pos)).normalize();
    }
  },
};
