// Detail module: T-Mobile Park, Seattle Mariners (opened 1999 as Safeco Field). Units: feet; y = 0 is the field.
// Level 3 fit: satellite sheet /home/claude/refs/SEA/survey.png (home plate at the origin, 1.1 px per foot). Level 4: photographs
// photo1..photo8 in /home/claude/refs/SEA (read by eye; no measurements taken from the photographs were copied out of refs).
//
// MEASURED ON THE SHEET (level 3):
//  - Wall corners (deg, r): LF pole (-45,331), (-42.9,341), (-29,354.5), (-18.8,378), (-15,386), (-7.8,397), (-1.6,406), CF (0.7,401); the
//    right-field wall is under the roof shadow and keeps the posted distances (390 / 381 / 351 / 326). Wall height 8 ft (config).
//  - Foul seat front edge 60 ft off the foul line near home down to 5 ft at the LF pole (foulScale 1.05); backstop 49 ft.
//  - Facade outer edge 205 ft behind the front edge behind home and on the RF side, 180-186 ft on the LF side (shade-canopy outer edge).
//  - Roof, open and parked east: 4 lattice trusses 85.7 ft apart, 681 ft long, skewed 8 deg from the panel travel direction (travel = world
//    (0.663, -0.748)), panel ends 675 ft apart; lens-shaped east edge on the last panel; the west truss lies about 30 ft outside the RF wall.
//  - Behind the LF wall a concourse strip; behind LCF/CF a flat terrace (x -110..-5, z -405..-500) and a white triangular roof
//    (x -21..36, z -491..-425); LF/LCF outer building edge (-244,-331) (-200,-395) (-161,-440) (-125,-482); round plaza behind home (x 28, z 312).
//    Roof south rail line passes (420,-29); the 1B-side outer concourse edge passes (352,-87) (300,-2) (267,47).
// MEASURED IN THE PHOTOGRAPHS (level 4), method in brackets:
//  - Entrance corner facade (photo1): masonry base 18 ft [a 10 ft gate door in the same plane: door 72 px, base 130 px at 2x], then four open
//    concourse levels with slab edges at about 30 / 42 / 54 / 66 ft [slab spacing 80 px = 11 ft], steel frame with X bracing up to 94 ft [corner
//    tower top 635 px / 7.2 px per ft = 88 ft above the base top + 18], grey concrete stair towers rising the full height, a thin steel arc and
//    the name sign over the gate. Back side (photo2): dark steel and glass, a sloped shade roof rising from the 94 ft facade edge to about 140 ft
//    [460 px ground to arch crown = 269 ft gives 0.83 px per ft]; a deep sign girder at about 175-215 ft; the arched truss above it.
//  - Roof arch (photo2, photo6, photo8): trusses are arched; crown top 269 ft, underside at the ends 217 ft (text), crown rise taken as 40 ft
//    on the top chord and 22 ft on the bottom chord [arch rise / span about 0.1 in photo2 and photo8 after the girder depth].
//  - Seat rows (photo7, photo4): lower deck rows about 1.3 ft rise per 3 ft tread (slope 0.42), upper deck about 2.0 ft per 3 ft (slope 0.66).
//  - Outfield (photo5, photo6): CF seat bank about 12 rows (34 ft deep) under a dark concourse deck (top 46 ft) and a white terrace block
//    (62 ft), flags along the block roofline, a steel sign gantry about 55 ft above the LF block roof; RF has a lower tier, the glass restaurant
//    band, and a large upper tier [counted tiers in photo6 and photo3].
//  - Main videoboard 201 x 57 ft (text), three panels (photo3, photo5, photo6), hung from the CF terrace under the roof end; bottom at 62 ft.
// SHADOWS: tried and not usable. The sheet is lit from the east; every shadow of a known-height object (roof 269 ft, canopy) lands on the
//  stands or on the other roofs, and no free-standing object of known height has a free shadow. Heights come from photographs and text.
// FROM TEXT SOURCES: three telescoping panels, roof bottom 217 / top 269 ft above the field, glass back wall behind the top row, brick facade,
//  glass-enclosed restaurant in right field, 201 x 57 ft videoboard in left-center, three decks, wall height 8 ft.
// STILL ESTIMATED: the lower / club / upper split (lower 106 ft deep to 48 ft high, club overhang 26 ft, upper 76 ft to 109 ft high), the
//  RF facade line and RF upper tier (hidden under the roof), videoboard height and exact position, gantry position, lamp banks, flag
//  count, panel width (100 ft), closed-roof positions, plaza radius, foul pole height (60 ft generic), anything under the roof in right field.
//
// LEVEL 5 (surroundings and materials)
// A. SURROUNDINGS (section 8, all built with ctx.tools.env, data in the street-grid frame u, v; P() rotates it 41.5 deg into model x, z).
//  MEASURED on /home/claude/refs/SEA/wide.png (rotated 41.5 deg so that the SoDo street grid and the roof travel direction line up; the
//  rotation was found from the roof rail line, which runs exactly along -v): street centre lines and widths (Royal Brougham 84 ft, the
//  stadium-front street 52 ft, 1st Ave S 52 ft, Occidental 34 ft, two 42-44 ft cross streets), about 55 building footprints and the
//  parking lots, lawns, gravel yards, the rail corridors (BNSF main north of the roof, the Amtrak / commuter yard east, the south yard),
//  the ramp and viaduct centre lines (SR-99 / I-90 ramps north, the wide viaduct south), the slip of Elliott Bay and the pier shed,
//  the pedestrian bridge over 1st Ave S, tree rows and the football stadium plan (pitch centre circle, south wall, side canopies).
//  HEIGHTS: the roof west girder (known 216 ft) throws a shadow of about 125-135 ft in the sheet, so the shadow ratio is about 0.6
//  (sun about 60 deg up, shadows fall to -u). Building heights = shadow length / 0.6 where a shadow is visible, otherwise floors x 12 ft
//  (warehouses 30-50 ft, garages 32 ft, lofts 55-95 ft); ramps and viaducts 25-34 ft from their shadow widths.
//  ESTIMATED: every height (+-25 %), the football stadium bowl profile, roof and the west half (outside the imagery, mirrored), the
//  cruise ship, crane and container stack sizes and positions (Elliott Bay and the terminal lie 2,000+ ft beyond the sheet edge, so
//  the quay is drawn at the sheet edge), the downtown skyline (about 6,300 ft away in reality; placed at 2,350 ft north with every
//  height x 0.37 so that it keeps its real angular size), rail car counts, tree positions, lane counts.
//  NOT MODELLED: the small shops, alleys, crosswalks, signs (all signs on surrounding buildings stay blank).
// C. MATERIALS: brick base and stone plinth (facade), precast cornice and gates, concrete slab edges and stair towers, steel frame,
//  columns, trusses, girders, gantry and video board, metal roof (retractable roof panels, shade canopy, rotunda roof), membrane
//  (terrace roofs), glass (rotunda, back wall, restaurant), brick LF block. The roof panels are now closed solids 1.8 ft thick (no light
//  leaks); the facade starts at the street level (-3 ft) so no gap shows under it. Seat rows and the generic seating are unchanged.
// LEVEL 6: lamp faces (canopy banks, roof-girder banks) now use the 'lamp' material and glow with the park lights; surrounding buildings
//  use styles (office / hotel / apartment / retail by height, warehouse / industrial for the SoDo sheds, one garage) in place of the plain
//  window material; parking lots carry game-day cars (70 % within 1,000 ft, 30 % beyond) and the main streets light traffic; one industrial
//  infill block north-east of the east yard (desktop only); the 'center' view is now an overhead look into the football stadium (the
//  'stands' camera moved off a column). Styles per building are estimated from height and the sheet's wall type; infill type is generic.
export default {
  config(rec) {
    return {
      wall: [
        { deg: -45, r: 331, h: 8 }, { deg: -42.9, r: 341, h: 8 }, { deg: -29, r: 354.5, h: 8 }, { deg: -18.8, r: 378, h: 8 },
        { deg: -15, r: 386, h: 8 }, { deg: -7.8, r: 397, h: 8 }, { deg: -1.6, r: 406, h: 8 }, { deg: 0.7, r: 401, h: 8 },
        { deg: 14, r: 390, h: 8 }, { deg: 22.5, r: 381, h: 8 }, { deg: 33, r: 351, h: 8 }, { deg: 45, r: 326, h: 8 },
      ],
      foulScale: 1.05,
      backstop: 49,
      // t: 0 = RF end, 0.5 = behind home, 1 = LF end. Deck tops: lower 3.5 + 0.42 d; upper front = lower surface at d0 + rise; slope 0.66.
      lower: { depth: [[0, 66], [0.1, 94], [0.3, 106], [0.5, 108], [0.7, 104], [0.9, 92], [1, 68]], slope: 0.42, extent: [0, 1] },
      hasUpper: true,
      upper: {
        overhang: [[0, 12], [0.2, 22], [0.5, 26], [0.8, 23], [1, 12]],
        rise: [[0, 18], [0.5, 22], [1, 18]],
        depth: [[0.04, 66], [0.15, 80], [0.5, 76], [0.85, 66], [0.96, 52]],
        slope: 0.66, extent: [0.04, 0.96],
      },
      outfield: {
        depth: 36, slope: 0.48,
        spans: [[-44, -17, 44, 0.48], [-17, 17, 34, 0.5], [17, 44, 56, 0.5]],
        eye: null,
      },
      skip: { scoreboard: true, canopy: true, lights: true },
      colors: { seat: '#2f5a5a', facade: '#8f5a47', wall: '#27402f', cream: '#e4d9bc' },
    };
  },

  build(ctx) {
    const { THREE, G, M, MAT, tools, dims, parts, views } = ctx;
    const { sweepSolid } = tools;
    const low = ctx.lod === 'low';
    const lam = ctx.lam;
    const mt = (kind, color, opts) => ctx.mat(kind, color, opts);   // library material (world-mapped, tinted by the muted colour)
    const basic = (c, extra = {}) => new THREE.MeshBasicMaterial({ color: c, ...extra });
    const { dEnd, hTop } = dims;
    const tan = '#a39880', tanDk = '#7a6e5c', cream = '#ddd3b6', steel = '#82908a', steelLt = '#b8c0b6', frameG = '#586b63',
      recess = '#36403e', glassC = '#41666a', roofGrey = '#c9c6b8', concrete = '#9b9a90', darkSteel = '#4a5452', door = '#222a2a';
    const nameStr = String((ctx.rec && ctx.rec.stadium) || 'BALLPARK').toUpperCase();

    const tmp = new THREE.Object3D();
    const mat4 = (x, y, z, sx, sy, sz, ry = 0, rz = 0) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, rz); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };
    const inst = (geo, mat, mats, parent = G) => {
      const m = new THREE.InstancedMesh(geo, mat, mats.length);
      mats.forEach((mx, i) => m.setMatrixAt(i, mx)); m.instanceMatrix.needsUpdate = true; parent.add(m); return m;
    };
    const nog = (g) => { g.clearGroups(); return g; };   // one material: no per-face groups (one draw call)
    const box = (w, h, d, color, x, y, z, ry = 0, parent = G) => {
      const m = ctx.add(nog(new THREE.BoxGeometry(w, h, d)), typeof color === 'string' ? lam(color) : color, parent); m.position.set(x, y, z); m.rotation.y = ry; return m;
    };
    // extruded plan polygon (world x,z) from y0 up by h
    const prism = (poly, h, wallMat, y0 = 0, roofMat = null) => {          // wallMat / roofMat: library materials
      const sh = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
      const g = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2);
      const m = ctx.add(g, roofMat ? [roofMat, wallMat] : wallMat); m.position.y = y0; return m;
    };
    const lerpTab = (tab, x) => { if (x <= tab[0][0]) return tab[0][1]; for (let i = 1; i < tab.length; i++) if (x <= tab[i][0]) { const a = tab[i - 1], b = tab[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return tab[tab.length - 1][1]; };
    const textMat = (draw, w, h, extra = {}) => new THREE.MeshBasicMaterial({ map: tools.textTexture(draw, w, h), side: THREE.DoubleSide, ...extra });
    const nameSign = (w, h, bg = '#2b3432', fg = '#e8dcbc') => textMat((g, cw, ch) => {
      g.fillStyle = bg; g.fillRect(0, 0, cw, ch); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
      let fs = ch * 0.62; g.font = `bold ${fs}px Georgia, serif`;
      while (g.measureText(nameStr).width > cw * 0.9 && fs > 10) { fs -= 2; g.font = `bold ${fs}px Georgia, serif`; }
      g.fillText(nameStr, cw / 2, ch / 2 + 2);
    }, Math.round(w * 8), Math.round(h * 8));
    // plain line grid for blank video faces
    const gridMat = (cell = 8) => textMat((g, w, h) => {
      g.fillStyle = '#1a2325'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(130,160,160,0.18)'; g.lineWidth = 1;
      for (let x = 0; x <= w; x += cell) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      for (let y = 0; y <= h; y += cell) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    }, 256, 128);

    const FH = 94;                  // facade top at the entrance corner (photo1)

    // ================= 1. FACADE LINE (closed loop: RF pole -> home -> LF pole, then LF -> RF behind the outfield) =================
    const facOff = [[0, 205], [0.12, 207], [0.3, 205], [0.5, 205], [0.62, 200], [0.72, 190], [0.82, 180], [0.92, 183], [1, 186]];
    const fac = [];
    const NF = 60;
    for (let k = 0; k <= NF; k++) {
      const t = k / NF, v = tools.foulAt(t, lerpTab(facOff, t), 0);
      fac.push({ x: v.x, z: v.z, h: FH });
    }
    // outfield side, LF to RF: [x, z, height]. LF/LCF edge and CF terrace measured on the sheet; the RF line is estimated (under the roof).
    const outer = [[-345, -205, 36], [-302, -262, 38], [-244, -331, 42], [-200, -395, 46], [-161, -440, 50], [-125, -482, 56], [-100, -503, 60], [-60, -503, 62],
      [-20, -498, 62], [8, -470, 60], [36, -438, 60], [100, -478, 78], [190, -470, 90], [262, -405, FH], [318, -300, FH], [345, -190, FH], [352, -87, FH]];
    outer.forEach(([x, z, h]) => fac.push({ x, z, h }));
    const NP = fac.length;
    fac.forEach((p, i) => {
      const a = fac[(i + NP - 1) % NP], b = fac[(i + 1) % NP];
      let nx = b.z - a.z, nz = -(b.x - a.x); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
      if (nx * p.x + nz * (p.z + 150) < 0) { nx = -nx; nz = -nz; }
      p.nx = nx; p.nz = nz; p.ry = Math.atan2(nx, nz); p.full = p.h >= 70;
    });
    const full = (p) => p.full;
    // several wall strips of one colour merged into one mesh: spec = [y0(p), y1(p), offset along the normal, cond(p)]
    const ribbons = (specs, material) => {
      const pos = [], idx = []; let base = 0;
      for (const [y0, y1, off, cond] of specs) {
        for (let i = 0; i <= NP; i++) {
          const p = fac[i % NP];
          pos.push(p.x + p.nx * off, y0(p), p.z + p.nz * off, p.x + p.nx * off, y1(p), p.z + p.nz * off);
          if (i) { const a = fac[(i - 1) % NP]; if (!cond || (cond(a) && cond(p))) { const q = base + (i - 1) * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } }
        }
        base += (NP + 1) * 2;
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      return ctx.add(g, material);
    };
    const SL = [30, 42, 54, 66, 78];                           // open concourse slab edges (photo1)
    ribbons([[() => -3, (p) => (p.full ? 18 : p.h - 4), 0]], mt('brick', '#b3a68a'));                           // masonry base (low blocks: full height), from the street level
    ribbons([[() => -3, () => 3, 0.8]], mt('stone', tanDk));                                                  // plinth
    ribbons([[(p) => (p.full ? 18 : p.h - 4), (p) => (p.full ? 19.8 : p.h), 1.2]], mt('precast', cream));    // cornice over the base / cap of the low blocks
    ribbons([[() => 19.8, (p) => p.h - 4, -0.8, full]], mt('steel', recess));                                 // dark recess of the open levels
    ribbons(SL.map((sl) => [() => sl, () => sl + 1.8, 1.0, (p) => p.full && p.h > sl + 8]), mt('concrete', cream));   // slab edges
    ribbons([[(p) => p.h - 4, (p) => p.h, 0.6, full]], mt('steel', frameG));                                  // steel cap

    // walk the loop at a fixed arc step
    const walk = (step, upto = NP) => {
      const out = []; let carry = 0;
      for (let i = 0; i < upto; i++) {
        const a = fac[i], b = fac[(i + 1) % NP], L = Math.hypot(b.x - a.x, b.z - a.z);
        let s = carry;
        while (s < L) {
          const u = s / L, nx = a.nx + (b.nx - a.nx) * u, nz = a.nz + (b.nz - a.nz) * u, nl = Math.hypot(nx, nz) || 1;
          out.push({ x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, nx: nx / nl, nz: nz / nl, h: a.h + (b.h - a.h) * u, ry: Math.atan2(nx, nz), full: a.full && b.full });
          s += step;
        }
        carry = s - L;
      }
      return out;
    };
    {
      const step = low ? 56 : 28;
      const w = walk(step);
      // steel columns of the open levels
      const cols = [];
      for (const s of w) if (s.full) cols.push(mat4(s.x + s.nx * 0.8, (19.8 + s.h - 4) / 2, s.z + s.nz * 0.8, 2.6, s.h - 4 - 19.8, 2.6, s.ry));
      inst(nog(new THREE.BoxGeometry(1, 1, 1)), mt('steel', frameG), cols);
      // X bracing in the top band (photo1: diagonal steel up to the cap)
      const br = [];
      for (let i = 0; i + 1 < w.length; i++) {
        const a = w[i], b = w[i + 1], dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz);
        if (!a.full || !b.full || L > step * 1.7 || L < 8) continue;
        const y0 = 66, y1 = Math.min(a.h, b.h) - 4, dh = y1 - y0, th = Math.atan2(-dz, dx), Ld = Math.hypot(L, dh), tilt = Math.atan2(dh, L);
        const mx = (a.x + b.x) / 2 + (a.nx + b.nx) * 0.4, mz = (a.z + b.z) / 2 + (a.nz + b.nz) * 0.4;
        br.push(mat4(mx, (y0 + y1) / 2, mz, Ld, 1.1, 1.1, th, tilt), mat4(mx, (y0 + y1) / 2, mz, Ld, 1.1, 1.1, th, -tilt));
      }
      inst(nog(new THREE.BoxGeometry(1, 1, 1)), mt('steel', frameG), br);
      // gate portals in the masonry base (flat rectangular openings, photo1)
      const por = [];
      for (let i = 0; i + 1 < w.length; i += (low ? 2 : 1)) {
        const a = w[i], b = w[i + 1];
        if (a.h < 34 || Math.hypot(b.x - a.x, b.z - a.z) > step * 1.7) continue;
        por.push(mat4((a.x + b.x) / 2 + a.nx * 0.9, 5.5, (a.z + b.z) / 2 + a.nz * 0.9, 11, 11, 1, a.ry));
      }
      inst(nog(new THREE.BoxGeometry(1, 1, 1)), lam(door), por);
      // grey concrete stair towers (photo1: rise the full height beside the gates), mid-height bays on the outfield side
      const tw = [];
      for (const t of [0.04, 0.2, 0.43, 0.57, 0.8, 0.96]) {
        const p = fac[Math.round(t * NF)];
        tw.push(mat4(p.x + p.nx * 5, FH / 2 + 1, p.z + p.nz * 5, 13, FH + 2, 14, p.ry));
      }
      for (const k of [NF + 3, NF + 9, NF + 13]) { const p = fac[k]; tw.push(mat4(p.x + p.nx * 4, p.h / 2 + 1, p.z + p.nz * 4, 12, p.h + 2, 12, p.ry)); }
      inst(nog(new THREE.BoxGeometry(1, 1, 1)), mt('concrete', concrete), tw);
    }

    // ================= 2. GATES, SIGN, ARC, ROTUNDA PLAZA =================
    const hg = fac[Math.round(NF / 2)];
    const gate = (x, z, w, d, h) => {
      box(w, h, d, mt('precast', cream), x, h / 2, z);
      box(w + 4, 3, d + 4, mt('stone', tanDk), x, h + 1.5, z);
      box(w * 0.5, h * 0.62, 1.4, door, x, h * 0.31, z + d / 2 + 0.5);
    };
    gate(hg.x - 22, hg.z + 3, 28, 12, 22); gate(hg.x + 24, hg.z + 3, 28, 12, 22);       // two entrance pavilions behind home
    {
      // name sign on the facade above the gates (plain text) and the thin steel arc over the entrance (photo1)
      const sg = ctx.add(new THREE.PlaneGeometry(62, 7.8), nameSign(62, 7.8)); sg.position.set(hg.x + 1, 54, hg.z + 3); sg.rotation.y = hg.ry;
      const arc = ctx.add(nog(new THREE.TorusGeometry(100, 0.8, 5, 48, 0.78)), mt('steel', steelLt));
      arc.rotation.z = Math.PI / 2 - 0.39; arc.position.set(hg.x + 1, 70 - 100, hg.z + 5);
      // semicircular rotunda plaza (round, white, glass) behind home plate
      const cx = hg.x + 28, cz = hg.z + 50, R = 42;
      const wall = ctx.add(nog(new THREE.CylinderGeometry(R, R, 34, 28, 1, true, Math.PI * 0.05, Math.PI * 0.9 + 0.001)), mt('glass', '#5f8a88', { opacity: 0.4 }));
      wall.position.set(cx, 17, cz);
      const slab = ctx.add(nog(new THREE.CylinderGeometry(R + 3, R + 3, 3, 28)), mt('concrete', cream)); slab.position.set(cx, 1.5, cz);
      const roof = ctx.add(nog(new THREE.CylinderGeometry(R + 4, R + 4, 2.4, 28, 1, false, Math.PI * 0.05, Math.PI * 0.9)), mt('metalRoof', roofGrey)); roof.position.set(cx, 35, cz);
    }

    // ================= 3. SHADE CANOPY, GLASS BACK WALL, COLUMNS, LAMP BANKS =================
    const [uP, uN, ua] = tools.cut(0.03, 0.97);
    const tOf = (i) => 0.03 + 0.94 * i / (uP.length - 1);
    const hT = (i) => dims.deckAt.hTop(ua + i), dE = (i) => dims.deckAt.dEnd(ua + i);
    {
      // shade roof: sloped, high at the glass line and falling to the facade edge (photo2: grey trapezoid rising above the 94 ft facade)
      const cm = [mt('concrete', '#8c877b'), mt('steel', '#6e675a'), mt('metalRoof', '#8f8c80', { scale: 1.6 }), mt('steel', '#4a4338')];
      ctx.add(sweepSolid(uP, uN, (i) => {
        const o = lerpTab(facOff, tOf(i)), yi = hT(i) + 30, yo = FH + 2, e = dE(i) - 4;
        return [[e, yi - 3], [o, yo - 3], [o, yo], [e, yi]];
      }, [0, 1, 2, 3], 0), cm);
    }
    // glass back wall behind the top row
    ctx.add(sweepSolid(uP, uN, (i) => [[dE(i) + 1, hT(i)], [dE(i) + 1, hT(i) + 27], [dE(i) + 2, hT(i) + 27], [dE(i) + 2, hT(i)]], [0, 1, 0, -1], 1),
      [mt('glass', glassC, { opacity: 0.5 }), mt('steel', frameG)]);
    {
      const cols = [], step = low ? 10 : 5;
      for (let i = 0; i < uP.length; i += step) { const hh = hT(i) + 27; cols.push(mat4(uP[i][0] + uN[i][0] * (dE(i) + 5), hh / 2, uP[i][1] + uN[i][1] * (dE(i) + 5), 1, hh, 1)); }
      inst(nog(new THREE.BoxGeometry(3.4, 1, 3.4)), mt('steel', steel), cols);
      // lamp banks hang from the canopy lip
      const lamps = [], s2 = low ? 6 : 3;
      for (let i = 0; i < uP.length; i += s2) {
        const d = dE(i) + 2, x = uP[i][0] + uN[i][0] * d, z = uP[i][1] + uN[i][1] * d;
        lamps.push(mat4(x, hT(i) + 18, z, 1, 1, 1, Math.atan2(uN[i][0], uN[i][1])));
      }
      inst(nog(new THREE.BoxGeometry(14, 6, 2.2)), mt('lamp', '#f3e9c6'), lamps);
    }

    // ================= 4. RETRACTABLE ROOF (arched trusses) =================
    // Local roof frame (rotP): local +z = panel travel direction w = (0.663, -0.748) (world x,z), local +x = north end direction (-0.748, -0.663).
    // lx runs along the panel end edges (south end -289 .. north end 386), lz across. The trusses are skewed: truss line lz = lz0 + K (lx + 289).
    const GIRD_LO = 183, GIRD_HI = 216;      // rail girder depth (the three panels ride on stepped rails)
    {
      const K = 0.1398, LX0 = -289, LX1 = 386, LXC = (LX0 + LX1) / 2, SP = 85.7;
      const phi = Math.atan2(0.663, -0.748);
      const rotP = new THREE.Group(); rotP.rotation.y = phi; G.add(rotP);
      const deckMat = mt('metalRoof', roofGrey, { scale: 1.5 });
      const shear = new THREE.Matrix4().set(1, 0, 0, 0, 0, 1, 0, 0, K, 0, 1, -K * LX0, 0, 0, 0, 1);   // z' = z + K (x - LX0)
      const archB = (u) => 22 * (1 - u * u);                    // bottom chord rise at the crown 22 ft
      const archT = (u) => 12 + 40 * (1 - u * u);                // top chord: 12 ft above the ends, crown 52 ft above the ends
      // deck: arched skin at the bottom chord; the last panel has a lens-shaped east edge
      const slab = (bulge) => {                                 // closed solid 1.8 ft thick (no light leaks): top, bottom, two long edges, two ends
        const N = 28, tri = [], T = 1.8;
        const V = (i, k, top) => { const lx = LX0 + (LX1 - LX0) * i / N, u = (lx - LXC) / ((LX1 - LX0) / 2), y = archB(u) + 0.8 - (top ? 0 : T), b = bulge ? bulge(lx) : 0; return [lx, y, k ? SP + 14 + b : 0]; };
        const quad = (a, b, c, d) => tri.push(...a, ...b, ...c, ...a, ...c, ...d);
        for (let i = 0; i < N; i++) {
          quad(V(i, 0, 1), V(i + 1, 0, 1), V(i + 1, 1, 1), V(i, 1, 1));            // top
          quad(V(i, 1, 0), V(i + 1, 1, 0), V(i + 1, 0, 0), V(i, 0, 0));            // bottom
          quad(V(i, 0, 0), V(i + 1, 0, 0), V(i + 1, 0, 1), V(i, 0, 1));            // edge at the low-z side
          quad(V(i + 1, 1, 0), V(i, 1, 0), V(i, 1, 1), V(i + 1, 1, 1));            // edge at the high-z side
        }
        quad(V(0, 1, 0), V(0, 0, 0), V(0, 0, 1), V(0, 1, 1)); quad(V(N, 0, 0), V(N, 1, 0), V(N, 1, 1), V(N, 0, 1));
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(tri, 3)); g.computeVertexNormals();
        g.applyMatrix4(shear);
        return g;
      };
      const lensB = (lx) => { const u = (lx + 75) / 438; return u > 0 && u < 1 ? 25 * Math.pow(Math.sin(Math.PI * u), 0.8) - 14 : -14; };
      // trusses: two vertical lattice planes per truss, instanced; chords follow the arch
      const bay = low ? 40 : 21, Lt = (LX1 - LX0) * Math.sqrt(1 + K * K), nb = Math.round(Lt / bay), bl = Lt / nb;
      const trussMats = (pz0) => {
        const out = [], cxl = LXC, czl = pz0 + K * (LXC - LX0);
        const base = new THREE.Matrix4().compose(new THREE.Vector3(cxl, 0.8, czl), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.atan(K), 0)), new THREE.Vector3(1, 1, 1));
        const seg = (x0, y0, x1, y1, zz, th) => {            // box from (x0,y0) to (x1,y1) in the truss plane
          const L = Math.hypot(x1 - x0, y1 - y0);
          tmp.position.set((x0 + x1) / 2, (y0 + y1) / 2, zz); tmp.rotation.set(0, 0, Math.atan2(y1 - y0, x1 - x0)); tmp.scale.set(L, th, th); tmp.updateMatrix();
          out.push(base.clone().multiply(tmp.matrix));
        };
        const xs = (b) => -Lt / 2 + b * bl, us = (b) => xs(b) / (Lt / 2);
        for (const zz of [-5.5, 5.5]) {
          for (let b = 0; b < nb; b++) {
            seg(xs(b), archB(us(b)), xs(b + 1), archB(us(b + 1)), zz, 1.2);            // bottom chord
            seg(xs(b), archT(us(b)), xs(b + 1), archT(us(b + 1)), zz, 1.5);            // top chord
            if (b % 2 === 0) seg(xs(b), archB(us(b)), xs(b + 1), archT(us(b + 1)), zz, 0.8); else seg(xs(b), archT(us(b)), xs(b + 1), archB(us(b + 1)), zz, 0.8);
          }
          for (let b = 0; b <= nb; b++) if (!low || b % 2 === 0) seg(xs(b), archB(us(b)), xs(b), archT(us(b)), zz, 0.9);
        }
        if (!low) for (let b = 0; b < nb; b++) {            // plan bracing between the two planes along the top chord
          const x = (xs(b) + xs(b + 1)) / 2, ang = Math.atan2(11, bl) * (b % 2 ? -1 : 1);
          tmp.position.set(x, archT(x / (Lt / 2)) + 0.2, 0); tmp.rotation.set(0, ang, 0); tmp.scale.set(Math.hypot(bl, 11), 0.8, 0.8); tmp.updateMatrix(); out.push(base.clone().multiply(tmp.matrix));
        }
        return out;
      };
      const open = [217, 200, 183], closedY = [217, 217, 217];
      const lzS = (j) => 300.4 + SP * j;           // west truss of panel j at the south end
      const openZ = [lzS(0), lzS(1), lzS(2)], closedZ = [-100, 12, 124];
      const roofList = [];
      for (let j = 0; j < 3; j++) {
        const panel = new THREE.Group(); rotP.add(panel);
        const deck = new THREE.Mesh(slab(j === 2 ? lensB : null), deckMat); panel.add(deck);
        const mats = trussMats(0);
        if (j === 2) mats.push(...trussMats(SP));
        inst(nog(new THREE.BoxGeometry(1, 1, 1)), mt('steel', steel), mats, panel);
        roofList.push({ panel, closedZ: closedZ[j], openZ: openZ[j], closedY: closedY[j], openY: open[j] });
      }
      // replace the generic panels in park.roof (same format) so toggleRoof keeps working
      const park = ctx.park || (typeof window !== 'undefined' && window.__show && window.__show.park);
      if (park && park.roof) {
        for (const r of park.roof) ctx.remove(r.panel);
        park.roof = roofList; park._placeRoof();
      } else { roofList.forEach((r) => { r.panel.position.set(0, r.openY, r.openZ); }); }

      // fixed rail girders along the north and south ends of the panels (deep girder, photo2), with columns to the ground
      const railG = new THREE.Group(); rotP.add(railG);
      const lz0 = -170, lz1 = 650, lzc = (lz0 + lz1) / 2, gH = GIRD_HI - GIRD_LO, gY = (GIRD_HI + GIRD_LO) / 2;
      const colMats = [], lampMats = [];
      for (const [lx, side] of [[LX1 + 6, 1], [LX0 - 6, -1]]) {
        const gm = ctx.add(nog(new THREE.BoxGeometry(12, gH, lz1 - lz0)), mt('steel', darkSteel), railG); gm.position.set(lx, gY, lzc);
        const gt = ctx.add(nog(new THREE.BoxGeometry(5, 3, lz1 - lz0)), mt('steel', steelLt), railG); gt.position.set(lx, GIRD_HI + 1.5, lzc);
        // name sign band on the outward face of the girder
        const sg = ctx.add(new THREE.PlaneGeometry(210, 15), nameSign(210, 15, '#3b4543', '#e8dcbc'), railG);
        sg.position.set(lx + side * 6.2, gY, lzc + 40); sg.rotation.y = side * Math.PI / 2;
        for (let z = lz0 + 20; z <= lz1 - 10; z += low ? 160 : 80) colMats.push(mat4(lx, GIRD_LO / 2, z, 1, GIRD_LO, 1));
        for (let z = lz0 + 30; z <= 380; z += low ? 66 : 33) lampMats.push(mat4(lx - side * 7.5, GIRD_LO - 3, z, 1, 1, 1, side > 0 ? -Math.PI / 2 : Math.PI / 2));
      }
      inst(nog(new THREE.BoxGeometry(7, 1, 7)), mt('steel', steel), colMats, railG);
      inst(nog(new THREE.BoxGeometry(2.4, 7, 16)), mt('lamp', '#f3e9c6'), lampMats, railG);
      // end towers at the east end: A-frame legs under the girder ends
      const legs = [];
      for (const lx of [LX1 + 6, LX0 - 6]) for (const lz of [lz1 - 10, lz1 - 70]) legs.push(mat4(lx, GIRD_LO / 2, lz, 1, GIRD_LO, 1));
      inst(nog(new THREE.BoxGeometry(9, 1, 9)), mt('steel', steelLt), legs, railG);
    }

    // ================= 5. OUTFIELD STRUCTURES =================
    const wA = (deg, out, y = 0) => tools.wallAt(deg, out, y);
    // glass-enclosed restaurant in right field and the big upper tier behind it (photo6: lower tier, restaurant band, large upper tier)
    {
      const [p, n] = tools.span(18, 42);
      const gl = mt('glass', glassC, { opacity: 0.6 }), glass = [gl, gl, mt('precast', cream), mt('brick', '#b3a68a'), mt('steel', '#3a4a47')];
      ctx.add(sweepSolid(p, n, () => [[58, 0], [58, 52], [78, 56], [78, 0]], [MAT.WALL, MAT.WALL, MAT.CREAM, -1], MAT.CREAM), glass);
      ctx.add(sweepSolid(p, n, () => [[57, 51], [57, 53.5], [79, 57.5], [79, 55]], [MAT.CREAM, MAT.CREAM, MAT.CREAM, MAT.CREAM], MAT.CREAM), M);
      // upper tier: a custom deck (seat rows, aisles, rail) from 78 to 118 ft behind the wall
      const up = ctx.add(sweepSolid(p, n, () => [[78, 0], [78, 57], [118, 84], [118, 0]], [MAT.CREAM, MAT.SEAT, MAT.SHADE, -1], MAT.SHADE), M);
      up.add(tools.aisles(p, n, { d0: 78, h0: 57, d1: 118, h1: 84 }, { every: 26, lod: ctx.lod }));
      up.add(tools.rail(p.map((q, i) => [q[0] + n[i][0] * 78.4, q[1] + n[i][1] * 78.4]), () => 57, { height: 3.5, glass: true, color: '#7d7a6c', lod: ctx.lod }));
    }
    // left-field concourse block (brick, flat grey roof) behind the LF seats
    {
      const poly = [];
      for (const deg of [-44, -38, -32, -26, -20, -14]) { const v = wA(deg, 52); poly.push([v.x, v.z]); }
      for (let i = 4; i >= 0; i--) poly.push([outer[i][0], outer[i][1]]);
      prism(poly, 44, mt('brick', '#8a7561'), 0, mt('membrane', '#d3cfc0'));
    }
    // CF concourse deck over the seat bank: dark steel band under a pale roof (photo5)
    {
      const [p, n] = tools.span(-17, 17);
      const dk = [mt('steel', darkSteel), mt('steel', darkSteel), mt('metalRoof', '#d6d2c4'), mt('steel', darkSteel)];
      ctx.add(sweepSolid(p, n, () => [[38, 0], [38, 46], [66, 46], [66, 0]], [0, 2, 1, -1], 0), dk);
    }
    // CF white terrace block (62 ft, photo5) and the triangular roof behind it
    {
      const poly = [];
      for (const deg of [-16, -9, -2]) { const v = wA(deg, 66); poly.push([v.x, v.z]); }
      poly.push([-14, -478], [-45, -503], [-86, -500], [-112, -450]);
      prism(poly, 62, mt('precast', '#cfcbbe'), 0, mt('membrane', '#e9e6dc'));
      prism([[-12, -491], [-21, -449], [36, -425]], 52, mt('precast', '#d9d5c9'), 0, mt('membrane', '#f1efe6'));
    }
    // flag poles along the terrace roofline (plain coloured flags, no marks)
    {
      const a = wA(-16, 70), b = wA(-1, 70), n = low ? 7 : 13, polesM = [], flagM = [];
      const flags = new THREE.InstancedMesh(nog(new THREE.BoxGeometry(7, 4, 0.2)), lam('#ffffff'), n);
      const cc = ['#a8573f', '#41607a', '#d9ceb0', '#5b7a5c'], col = new THREE.Color();
      for (let k = 0; k < n; k++) {
        const u = k / (n - 1), x = a.x + (b.x - a.x) * u, z = a.z + (b.z - a.z) * u;
        polesM.push(mat4(x, 62 + 14, z, 1, 28, 1));
        flags.setMatrixAt(k, mat4(x + 3.5, 62 + 25.5, z, 1, 1, 1, 0.3)); flags.setColorAt(k, col.set(cc[k % 4]));
      }
      G.add(flags);
      inst(nog(new THREE.CylinderGeometry(0.28, 0.32, 1, 5)), mt('steel', '#c9c6b8'), polesM);
    }
    // steel sign gantry over the LCF concourse (photo5: four legs, truss top, sign between the front legs)
    {
      const g = new THREE.Group(); g.position.set(-205, 44, -372); g.rotation.y = Math.atan2(205, 372); G.add(g);
      const W = 104, Dp = 26, H = 56;
      const legs = [];
      for (const sx of [-W / 2, W / 2]) for (const sz of [-Dp / 2, Dp / 2]) legs.push(mat4(sx, H / 2, sz, 3, H, 3));
      inst(nog(new THREE.BoxGeometry(1, 1, 1)), mt('steel', frameG), legs, g);
      const top = (y) => { for (const sz of [-Dp / 2, Dp / 2]) { const m = ctx.add(nog(new THREE.BoxGeometry(W + 4, 2, 2)), mt('steel', steel), g); m.position.set(0, y, sz); } for (const sx of [-W / 2, W / 2]) { const m = ctx.add(nog(new THREE.BoxGeometry(2, 2, Dp)), mt('steel', steel), g); m.position.set(sx, y, 0); } };
      top(H); top(H - 14); top(14);
      // X bracing in the side and back planes
      const xb = [];
      for (const sz of [-Dp / 2, Dp / 2]) for (const s of [1, -1]) xb.push(mat4(0, H / 2, sz, Math.hypot(W, H - 14) * 0.98, 1.1, 1.1, 0, s * Math.atan2(H - 14, W)));
      for (const sx of [-W / 2, W / 2]) for (const s of [1, -1]) xb.push(mat4(sx, H / 2, 0, Dp * 1.02, 1.1, 1.1, Math.PI / 2, 0), mat4(sx, H / 2 + 14, 0, 1.1, Math.hypot(Dp, H - 28), 1.1, 0, 0));
      inst(nog(new THREE.BoxGeometry(1, 1, 1)), mt('steel', steel), xb.slice(0, 4), g);
      const sg = ctx.add(new THREE.PlaneGeometry(70, 11), nameSign(70, 11, '#34403d', '#e8dcbc'), g); sg.position.set(0, H - 26, Dp / 2 + 1.2);
      const sb = box(72, 13, 1.6, mt('steel', '#34403d'), 0, H - 26, Dp / 2 + 0.2, 0, g);
    }

    // ================= 6. SCOREBOARDS AND VIDEO BOARDS =================
    // main videoboard: 201 x 57 ft (text), hung over the CF terrace under the roof end; three blank panels, steel frame, back truss, legs, catwalks
    {
      const g = new THREE.Group(); g.position.set(-60, 0, -440); g.rotation.y = Math.atan2(0.351, 0.936); G.add(g);
      const bw = 201, bh = 57, y0 = 62, y1 = y0 + bh;
      const panels = [[-80.5, 45], [0, 108], [80.5, 46]];
      const darkM = lam('#1d2729');
      for (const [cx, pw] of panels) {
        const m = ctx.add(nog(new THREE.PlaneGeometry(pw, bh - 4)), cx === 0 ? gridMat(8) : darkM, g); m.position.set(cx, y0 + bh / 2, 2.6);
      }
      const body = ctx.add(nog(new THREE.BoxGeometry(bw, bh, 4)), mt('steel', '#2a3335'), g); body.position.set(0, y0 + bh / 2, 0);
      // frame: top, bottom, ends and the two dividers
      const fr = [mat4(0, y1 + 1.2, 1, bw + 4, 2.4, 6), mat4(0, y0 - 1.2, 1, bw + 4, 2.4, 6)];
      for (const sx of [-bw / 2 - 1, bw / 2 + 1, -57.5, 57.5]) fr.push(mat4(sx, y0 + bh / 2, 1, 2.2, bh + 4.8, 6));
      inst(nog(new THREE.BoxGeometry(1, 1, 1)), mt('steel', steelLt), fr, g);
      // back structure: lattice truss plane behind the board (chords, posts, diagonals)
      const bk = [], nbay = low ? 6 : 12, bayW = bw / nbay;
      bk.push(mat4(0, y0 + 5, -8, bw, 1.6, 1.6), mat4(0, y1 - 5, -8, bw, 1.6, 1.6), mat4(0, y0 + bh / 2, -8, bw, 1.2, 1.2));
      for (let k = 0; k <= nbay; k++) bk.push(mat4(-bw / 2 + k * bayW, y0 + bh / 2, -8, 1.4, bh - 8, 1.4));
      for (let k = 0; k < nbay; k++) { const L = Math.hypot(bayW, (bh - 10) / 2), s = k % 2 ? 1 : -1; bk.push(mat4(-bw / 2 + (k + 0.5) * bayW, y0 + bh * 0.25 + 2.5, -8, L, 1, 1, 0, s * Math.atan2((bh - 10) / 2, bayW)), mat4(-bw / 2 + (k + 0.5) * bayW, y0 + bh * 0.75 - 2.5, -8, L, 1, 1, 0, -s * Math.atan2((bh - 10) / 2, bayW))); }
      // depth ties from the face frame to the back truss
      for (const sx of [-bw / 2, -bw / 4, 0, bw / 4, bw / 2]) bk.push(mat4(sx, y0 + 5, -3, 1.2, 1.2, 10), mat4(sx, y1 - 5, -3, 1.2, 1.2, 10));
      inst(nog(new THREE.BoxGeometry(1, 1, 1)), mt('steel', steel), bk, g);
      // support legs from the terrace roof (46 ft) to the board, with back braces to the terrace
      const legM = [], braceM = [];
      for (const sx of [-0.46, -0.23, 0, 0.23, 0.46]) legM.push(mat4(bw * sx, (46 + y0) / 2, -2, 4.5, y0 - 46, 4.5));
      for (const sx of [-0.46, -0.23, 0, 0.23, 0.46]) {
        const L = Math.hypot(30, y1 - 8 - 46); tmp.position.set(bw * sx, (46 + y1 - 8) / 2, -20); tmp.rotation.set(Math.atan2(30, y1 - 8 - 46), 0, 0); tmp.scale.set(1.8, L, 1.8); tmp.updateMatrix(); braceM.push(tmp.matrix.clone());
      }
      inst(nog(new THREE.BoxGeometry(1, 1, 1)), mt('steel', frameG), [...legM, ...braceM], g);
      // catwalks under and over the board, with a rail
      box(bw + 10, 0.8, 8, mt('steel', darkSteel), 0, y0 - 2.8, -2, 0, g);
      box(bw + 10, 0.4, 0.4, mt('steel', steelLt), 0, y0 + 0.6, 2.2, 0, g);
      box(bw + 4, 0.8, 6, mt('steel', darkSteel), 0, y1 + 2.6, -3, 0, g);
      // bell hung under the left end (plain bronze, no marks)
      const bell = ctx.add(nog(new THREE.CylinderGeometry(0.4, 2.1, 3.4, 10)), lam('#8b6a3a'), g); bell.position.set(-bw / 2 + 16, y0 - 5.2, 1);
    }
    // CF line-score ribbon board on the concourse deck front (photo5: long dark board above the CF wall)
    {
      const v = wA(-3, 39, 0), rb = ctx.add(nog(new THREE.BoxGeometry(96, 11, 1.4)), gridMat(6)); rb.position.set(v.x, 36, v.z); rb.lookAt(0, 36, 0);
      const fr = ctx.add(nog(new THREE.BoxGeometry(100, 15, 1)), mt('steel', steelLt)); fr.position.set(v.x, 36, v.z - 0.9); fr.lookAt(0, 36, 0);
      fr.translateZ(-0.9);
    }
    // ribbon boards along the upper-deck front fascia (photo6, photo4: continuous dark strips with plain cells)
    {
      const [p, n, a] = tools.cut(0.1, 0.9);
      const dg = dims.deckAt;
      ctx.add(sweepSolid(p, n, (i) => { const d = dg.d0(a + i), h = dg.h0(a + i); return [[d - 0.7, h - 6.5], [d - 0.7, h - 2.5], [d, h - 2.5], [d, h - 6.5]]; }, [0, 0, 0, -1], 0), [gridMat(8)]);
    }

    // ================= 8. SURROUNDINGS (level 5) =================
    // All data are in the street-grid frame (u, v): the SoDo grid is rotated 41.5 degrees from the model axes (the roof travel
    // direction is exactly -v). P() turns (u, v) into model [x, z]. Traced from /home/claude/refs/SEA/wide.png (rotated 41.5 deg).
    {
      const SD = {"EW":[{"v":-945,"u0":-1470,"u1":1470,"w":84,"l":6},{"v":328,"u0":-1470,"u1":1470,"w":52,"l":4},{"v":84,"u0":-1470,"u1":-461,"w":44,"l":4},{"v":86,"u0":351,"u1":1470,"w":42,"l":4,"cut":[1030]},{"v":570,"u0":351,"u1":1470,"w":44,"l":3,"cut":[1030]}],"NS":[{"u":-478,"v0":-1480,"v1":590,"w":34,"l":2,"cut":[-945,328]},{"u":325,"v0":-1480,"v1":354,"w":52,"l":4,"cut":[-945,328]},{"u":1030,"v0":-380,"v1":960,"w":44,"l":3,"cut":[328]}],"RF":[{"p":[[325,354],[310,540],[300,700],[292,960]],"w":48,"l":4},{"p":[[-120,-1372],[330,-1368],[700,-1350],[1000,-1330],[1470,-1310]],"w":46,"l":4}],"bridges":[{"p":[[255,34],[412,34]],"w":12,"h":26}],"rails":[{"p":[[-1470,-890],[-1000,-818],[-700,-770],[-540,-742],[-300,-722],[0,-712],[300,-702],[420,-652],[700,-632],[1470,-600]],"t":5},{"p":[[-1470,-775],[-1100,-735],[-800,-715],[-620,-712]],"t":3},{"p":[[400,-402],[620,-392],[1000,-382],[1470,-372]],"t":7},{"p":[[880,-330],[1200,-268],[1470,-215]],"t":3},{"p":[[420,1040],[800,1110],[1200,1215],[1470,1290]],"t":8},{"p":[[-540,-1405],[500,-1398],[1470,-1385]],"t":3},{"p":[[268,-300],[268,180]],"t":1}],"viaducts":[{"p":[[-1135,-935],[-1105,-860],[-1040,-815],[-900,-805],[-750,-815],[-640,-835],[-550,-870],[-470,-940],[-410,-1020],[-385,-1120],[-382,-1500],[-385,-1950]],"w":46,"h":[[0,2],[250,14],[700,28],[1100,30],[2500,32]]},{"p":[[-305,-1960],[-305,-1500],[-305,-1350],[-300,-1200],[-282,-1100],[-262,-1050],[-222,-980],[-160,-900],[-85,-820],[0,-770],[100,-750],[210,-730],[280,-710]],"w":36,"h":[[0,34],[1300,32],[1700,26],[2400,10],[2500,4]]},{"p":[[-320,-1500],[-250,-1440],[-150,-1360],[-70,-1305],[30,-1290],[150,-1300],[230,-1290],[290,-1240],[335,-1170],[350,-1080],[340,-980],[318,-900],[296,-800],[292,-700]],"w":40,"h":[[0,34],[700,32],[1200,26],[1700,16],[2100,6]]},{"p":[[-1470,-1290],[-1100,-1340],[-850,-1400],[-700,-1470],[-580,-1560],[-510,-1680],[-460,-1800],[-440,-1960]],"w":70,"h":[[0,28],[2000,32]]},{"p":[[-1470,640],[-1100,660],[-800,690],[-600,725],[-450,775],[-300,830],[0,950],[300,1062],[600,1175],[900,1290],[1200,1410],[1470,1520]],"w":170,"h":[[0,3],[700,10],[1100,22],[1500,26],[3300,26]]}],"B":[{"p":[[-1000,-378],[-505,-325],[-505,12],[-1057,12]],"h":58,"m":"precast","c":"#d6d0c0","rc":"#d9d6cc","g":0},{"p":[[-1000,-660],[-505,-660],[-505,-325],[-1000,-378]],"h":30,"m":"conc","c":"#a8a395","rc":"#9a968a","g":0},{"p":[[-1400,105],[-1280,105],[-1280,258],[-1400,258]],"h":75,"m":"win","c":"#c4b8a0","rc":null},{"p":[[-1275,105],[-1190,105],[-1190,258],[-1275,258]],"h":70,"m":"win","c":"#c9bfa8","rc":null},{"p":[[-1082,118],[-1000,118],[-1000,262],[-1082,262]],"h":95,"m":"win","c":"#bcb09a","rc":null},{"p":[[-935,105],[-875,105],[-875,265],[-935,265]],"h":90,"m":"win","c":"#c2b69e","rc":null},{"p":[[-865,105],[-815,105],[-815,262],[-865,262]],"h":55,"m":"brick","c":"#8d5f4a","rc":null},{"p":[[-810,108],[-770,108],[-770,262],[-810,262]],"h":45,"m":"win","c":"#b8ad98","rc":null},{"p":[[-690,108],[-600,108],[-600,266],[-690,266]],"h":70,"m":"win","c":"#c0b49c","rc":null},{"p":[[-600,108],[-505,108],[-505,266],[-600,266]],"h":60,"m":"win","c":"#b9ad95","rc":null},{"p":[[-415,440],[-235,440],[-235,520],[-415,520]],"h":35,"m":"brick","c":"#8a5e4a","rc":null},{"p":[[-235,440],[-55,440],[-55,520],[-235,520]],"h":35,"m":"win","c":"#c3b8a0","rc":null},{"p":[[-170,520],[-75,520],[-75,592],[-170,592]],"h":35,"m":"win","c":"#cbc1a9","rc":null},{"p":[[-60,398],[240,398],[240,525],[-60,525]],"h":32,"m":"conc","c":"#8c8b84","rc":"#7d7c76"},{"p":[[-40,665],[235,665],[235,725],[-40,725]],"h":24,"m":"wh","c":"#8a8f88","rc":"#7e867f"},{"p":[[330,590],[400,590],[400,730],[330,730]],"h":40,"m":"win","c":"#c6bca4","rc":null},{"p":[[380,395],[600,395],[660,530],[380,540]],"h":65,"m":"win","c":"#cbc1a8","rc":null,"g":0},{"p":[[665,430],[700,400],[1020,400],[1020,535],[740,535]],"h":70,"m":"win","c":"#c8beaa","rc":null,"g":0},{"p":[[560,600],[770,600],[770,930],[665,930],[665,745],[560,745]],"h":95,"m":"win","c":"#c7bda6","rc":null,"g":0},{"p":[[400,745],[545,745],[545,905],[400,905]],"h":38,"m":"conc","c":"#a6a399","rc":null},{"p":[[400,590],[495,590],[495,712],[400,712]],"h":45,"m":"win","c":"#b3aa97","rc":null},{"p":[[1100,400],[1230,400],[1230,510],[1100,510]],"h":50,"m":"wh","c":"#6c6e6a","rc":"#55575a"},{"p":[[1280,400],[1360,400],[1360,510],[1280,510]],"h":70,"m":"win","c":"#cfc7b4","rc":null},{"p":[[367,-545],[590,-545],[590,-455],[367,-455]],"h":40,"m":"wh","c":"#aaa89c","rc":null},{"p":[[605,-545],[1032,-545],[1032,-452],[605,-452]],"h":38,"m":"wh","c":"#b4b1a4","rc":null},{"p":[[425,-295],[500,-295],[500,-190],[425,-190]],"h":30,"m":"wh","c":"#9c9a91","rc":null},{"p":[[405,-190],[960,-190],[960,25],[405,25]],"h":32,"m":"conc","c":"#a19f95","rc":"#8f8d84"},{"p":[[550,130],[608,130],[608,292],[550,292]],"h":95,"m":"win","c":"#c6bba3","rc":null},{"p":[[645,135],[825,135],[825,292],[645,292]],"h":45,"m":"win","c":"#cfc6b0","rc":null},{"p":[[832,135],[900,135],[900,290],[832,290]],"h":40,"m":"win","c":"#c8beaa","rc":null},{"p":[[1105,135],[1220,135],[1220,290],[1105,290]],"h":50,"m":"wh","c":"#8d8e87","rc":null},{"p":[[1230,135],[1292,135],[1292,292],[1230,292]],"h":45,"m":"win","c":"#cdc4b0","rc":null},{"p":[[1105,-112],[1450,-112],[1450,22],[1105,22]],"h":46,"m":"wh","c":"#b9b5a8","rc":"#c4c6c0","g":1},{"p":[[25,-1250],[230,-1250],[230,-1020],[25,-1020]],"h":48,"m":"wh","c":"#9d9b92","rc":"#85847c"},{"p":[[-600,-1280],[-490,-1280],[-490,-1020],[-600,-1020]],"h":45,"m":"wh","c":"#aaa89c","rc":null},{"p":[[-285,-1520],[85,-1520],[85,-1462],[-285,-1462]],"h":45,"m":"wh","c":"#b9b6aa","rc":null},{"p":[[550,-1530],[645,-1530],[645,-1445],[550,-1445]],"h":40,"m":"wh","c":"#b8b5a8","rc":null},{"p":[[800,-1520],[1040,-1520],[1040,-1380],[800,-1380]],"h":40,"m":"wh","c":"#aaa79b","rc":null},{"p":[[1110,-1520],[1350,-1520],[1350,-1378],[1110,-1378]],"h":40,"m":"wh","c":"#a3a198","rc":null},{"p":[[760,-1255],[870,-1255],[870,-985],[760,-985]],"h":50,"m":"wh","c":"#c4c1b4","rc":null},{"p":[[910,-1250],[1010,-1250],[1010,-1095],[910,-1095]],"h":40,"m":"wh","c":"#97968d","rc":"#85847c"},{"p":[[1125,-1085],[1285,-1085],[1285,-980],[1125,-980]],"h":36,"m":"wh","c":"#a5a399","rc":null},{"p":[[550,-1085],[640,-1085],[640,-1010],[550,-1010]],"h":25,"m":"wh","c":"#9c9a90","rc":null},{"p":[[905,-885],[1030,-885],[1030,-725],[905,-725]],"h":38,"m":"wh","c":"#a3a198","rc":null},{"p":[[1125,-878],[1350,-878],[1350,-725],[1125,-725]],"h":38,"m":"wh","c":"#bdbab0","rc":null},{"p":[[-1430,-1165],[-1335,-1165],[-1335,-1010],[-1430,-1010]],"h":45,"m":"wh","c":"#aaa79b","rc":null},{"p":[[-1105,-640],[-1020,-640],[-1020,-570],[-1105,-570]],"h":40,"m":"wh","c":"#d3cfc2","rc":null},{"p":[[-1155,-1500],[-1070,-1500],[-1070,-1415],[-1155,-1415]],"h":40,"m":"wh","c":"#b9b6aa","rc":null},{"p":[[-990,-1500],[-910,-1500],[-910,-1400],[-990,-1400]],"h":32,"m":"wh","c":"#a09e94","rc":null},{"p":[[-940,-1940],[-640,-1940],[-640,-1805],[-940,-1805]],"h":45,"m":"wh","c":"#c4c1b4","rc":null},{"p":[[-1000,-1690],[-600,-1690],[-600,-1470],[-1000,-1470]],"h":40,"m":"conc","c":"#9b998f","rc":null},{"p":[[-1270,-1690],[-1180,-1690],[-1180,-1470],[-1270,-1470]],"h":35,"m":"wh","c":"#bdbab0","rc":null},{"p":[[450,1480],[700,1480],[700,2020],[450,2020]],"h":28,"m":"wh","c":"#52585a","rc":"#62686a","g":1},{"p":[[570,1280],[900,1280],[900,1700],[570,1700]],"h":55,"m":"conc","c":"#a7a49a","rc":"#8f8d84"},{"p":[[-975,1690],[-600,1690],[-600,1900],[-975,1900]],"h":30,"m":"wh","c":"#4c6a8c","rc":"#5d7898"}],"areas":[{"k":"lawn","p":[[-1270,-1215],[-985,-1215],[-985,-1040],[-1270,-1040]]},{"k":"parking","p":[[-870,-1290],[-590,-1290],[-590,-1000],[-870,-1000]],"s":1},{"k":"parking","p":[[-300,-1290],[-35,-1290],[-35,-1015],[-300,-1015]],"s":0},{"k":"lawn","p":[[-100,-855],[260,-855],[260,-755],[-100,-755]]},{"k":"lawn","p":[[-940,370],[-528,370],[-528,462],[-940,462]]},{"k":"parking","p":[[-70,530],[230,530],[230,650],[-70,650]],"s":1},{"k":"parking","p":[[440,-860],[830,-860],[830,-735],[440,-735]],"s":1},{"k":"parking","p":[[505,-335],[990,-335],[990,-180],[505,-180]],"s":1},{"k":"gravel","p":[[775,605],[990,605],[990,920],[775,920]]},{"k":"gravel","p":[[330,-1330],[670,-1330],[670,-1040],[330,-1040]]},{"k":"gravel","p":[[1100,-1250],[1470,-1250],[1470,-1130],[1100,-1130]]},{"k":"water","p":[[110,1380],[440,1380],[440,2110],[110,2110]]},{"k":"water","p":[[-1300,2110],[1470,2110],[1470,2700],[-1300,2700]]},{"k":"parking","p":[[-1430,1000],[-700,1190],[-620,1350],[-1450,1350]],"s":1}],"trees":[{"p":[[-430,-370],[-430,-10]],"sp":26},{"p":[[-496,-500],[-496,-30]],"sp":28},{"p":[[-400,290],[-100,292]],"sp":30},{"p":[[100,292],[240,294]],"sp":30},{"p":[[-250,372],[-100,372]],"sp":34},{"p":[[470,-365],[800,-300],[1060,-240]],"sp":22},{"p":[[480,30],[950,30]],"sp":26},{"p":[[-450,-993],[1400,-993]],"sp":70},{"p":[[-800,68],[-500,68]],"sp":40},{"p":[[360,110],[1000,110]],"sp":40},{"p":[[1002,-170],[1002,40]],"sp":28},{"p":[[1170,60],[1400,60]],"sp":36},{"p":[[-470,605],[-360,640]],"sp":26},{"p":[[-40,738],[210,738]],"sp":26},{"p":[[-1480,580],[-1130,580]],"sp":34},{"p":[[-1480,665],[-1100,668]],"sp":34},{"p":[[-1480,720],[-1000,722]],"sp":40},{"p":[[-335,-860],[-335,-740]],"sp":40},{"p":[[-220,-835],[-120,-790]],"sp":28},{"p":[[-300,-1180],[-300,-1130]],"sp":500}],"lamps":[{"p":[[-420,346],[260,346]],"sp":120},{"p":[[360,346],[1000,346]],"sp":120},{"p":[[345,-900],[345,300]],"sp":120},{"p":[[-1400,-905],[1400,-905]],"sp":170},{"p":[[-495,-300],[-495,300]],"sp":130},{"p":[[-1400,110],[-520,110]],"sp":130}]};
      const E = tools.env, sur = () => parts.surroundings;
      const TH = 41.5 * Math.PI / 180, CT = Math.cos(TH), ST = Math.sin(TH);
      const P = (u, v) => [u * CT - v * ST, u * ST + v * CT];
      const PL = (pts) => pts.map(([u, v]) => P(u, v));
      const interp = (tab, s) => lerpTab(tab, s);
      E.ground(2500, { color: '#a09d95' });
      E.config({ cars: 0.4, traffic: 0.12, maxCars: 1600 });          // level 6: game-day lots and light traffic

      // ---------- flat areas: lots, lawns, gravel, water ----------
      for (const a of SD.areas) {
        const pp = PL(a.p), cx = pp.reduce((q, r) => q + r[0], 0) / pp.length, cz = pp.reduce((q, r) => q + r[1], 0) / pp.length;
        E.area(pp, a.k, a.k === 'parking' ? { stripes: a.s === 1, cars: Math.hypot(cx, cz) < 1000 ? 0.7 : 0.3 } : (a.k === 'lawn' ? { color: '#76894f' } : {}));
      }

      // ---------- streets, cut at the through streets so sidewalks do not run across each other ----------
      const cutIv = (a0, a1, cuts, half) => {                 // intervals of [a0, a1] left after removing each cut centre +- half
        let iv = [[a0, a1]];
        for (const [c, h] of cuts) { const nx = []; for (const [x0, x1] of iv) { if (c + h <= x0 || c - h >= x1) nx.push([x0, x1]); else { if (c - h - x0 > 12) nx.push([x0, c - h]); if (x1 - (c + h) > 12) nx.push([c + h, x1]); } } iv = nx; }
        return iv;
      };
      const ewW = (v) => SD.EW.find((e) => e.v === v).w / 2, nsW = (u) => SD.NS.find((n) => n.u === u).w / 2;
      for (const s of SD.EW) {
        const cuts = (s.cut || []).map((u) => [u, nsW(u)]);
        for (const [a, b] of cutIv(s.u0, s.u1, cuts)) E.road([P(a, s.v), P(b, s.v)], s.w, { lanes: s.l, sidewalk: 10, traffic: s.w >= 44 ? 0.15 : 0.08 });
      }
      for (const s of SD.NS) {
        const cuts = (s.cut || []).map((v) => [v, ewW(v)]);
        for (const [a, b] of cutIv(s.v0, s.v1, cuts)) E.road([P(s.u, a), P(s.u, b)], s.w, { lanes: s.l, sidewalk: s.sw ?? 10, traffic: s.w >= 44 ? 0.15 : 0.06 });
      }
      for (const s of SD.RF) E.road(PL(s.p), s.w, { lanes: s.l, sidewalk: 8 });

      // ---------- buildings ----------
      // level 6: styles from the sheet and the photographs (SoDo: brick and block warehouses, metal sheds, a few mid-rise offices and hotels)
      const STY = { 0: null, 1: 'industrial', 6: 'apartment', 10: 'warehouse', 13: 'retail', 19: 'garage', 26: 'warehouse', 50: 'warehouse', 53: 'office' };
      const bl = SD.B.map((b, k) => {
        const o = { color: b.c || undefined };
        let st = k in STY ? STY[k] : null;
        if (st === null && !(k in STY)) {
          if (b.m === 'win') st = b.h >= 80 ? 'office' : b.h >= 55 ? 'hotel' : b.h >= 42 ? 'apartment' : 'retail';
          else st = (b.g || k % 3 === 0) ? 'industrial' : 'warehouse';
        }
        if (st) o.style = st;
        if (b.rc) o.roofColor = b.rc;
        if (b.g) { o.roof = 'gable'; o.pitch = 0.1; o.roofMat = 'metalRoof'; o.roofColor = b.rc || '#b9bbb4'; }
        return { poly: PL(b.p), height: b.h, ...o };
      });
      E.buildings(bl);

      // ---------- rail lines (BNSF main north of the roof, Amtrak / Sounder yard east, south yard) ----------
      for (const r of SD.rails) E.rail(PL(r.p), { tracks: low ? Math.min(r.t, 2) : r.t, color: '#5f6058' });
      // rolling stock: white commuter cars in the east yard, freight cars on the main, cars stored in the north yard
      {
        const cars = [], colr = new THREE.Color();
        const at = (pts, uu) => { for (let i = 0; i + 1 < pts.length; i++) if (uu <= pts[i + 1][0]) { const a = pts[i], b = pts[i + 1], t = (uu - a[0]) / (b[0] - a[0]); return [uu, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])]; } const a = pts[pts.length - 2], b = pts[pts.length - 1]; return [uu, b[1], Math.atan2(b[1] - a[1], b[0] - a[0])]; };
        const put = (pts, uu, off, len, col) => {              // a car on the track offset `off` ft across the path (grid v)
          const [u, v, ang] = at(pts, uu), c = Math.cos(ang), s = Math.sin(ang), [x, z] = P(u - s * off, v + c * off), [dx, dz] = [P(c, s)[0] - P(0, 0)[0], P(c, s)[1] - P(0, 0)[1]];
          cars.push([mat4(x, -1.5 + 1.6 + 6.8, z, len, 13.6, 9.6, Math.atan2(-dz, dx)), col]);
        };
        const white = ['#e6e3d8', '#dcd9cd', '#d2d0c6'], fr = ['#8a4f3e', '#5d6b70', '#b8a26c', '#4a5a4c', '#7b5b43', '#6a6f78', '#9a8d78'];
        const y1 = SD.rails[2].p;                                                // east yard, 7 tracks 13 ft apart
        for (const [k, u0, n] of [[-1, 940, 8], [0, 900, 9], [1, 1000, 7], [3, 960, 8]]) for (let i = 0; i < n; i++) put(y1, u0 + i * 70, k * 13, 66, white[(i + k + 3) % 3]);
        const y2 = SD.rails[3].p;
        for (const [k, u0, n] of [[-1, 1190, 4], [1, 1190, 4]]) for (let i = 0; i < n; i++) put(y2, u0 + i * 64, k * 13, 60, white[i % 3]);
        const a = SD.rails[0].p;                                                 // BNSF main: freight, two tracks, east of the roof
        for (const [k, u0, n] of [[-1, 520, 14], [1, 460, 15]]) for (let i = 0; i < n; i++) put(a, u0 + i * 62, k * 13, 58, fr[(i * 3 + k + 4) % fr.length]);
        for (let r = 0; r < 6; r++) for (let i = 0; i < 4; i++) put([[330, -1290 + r * 38], [670, -1290 + r * 38]], 346 + i * 80, 0, 62, r % 2 ? white[i % 3] : fr[(i + r) % fr.length]);
        const im = new THREE.InstancedMesh(nog(new THREE.BoxGeometry(1, 1, 1)), ctx.mat('steel', '#ffffff'), cars.length);
        cars.forEach(([m, c], i) => { im.setMatrixAt(i, m); im.setColorAt(i, colr.set(c)); });
        im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; sur().add(im);
      }

      // ---------- elevated roads: the SR-99 / I-90 ramp viaducts around the park ----------
      for (const vd of SD.viaducts) E.viaduct(PL(vd.p), vd.w, (s) => interp(vd.h, s), { lanes: Math.max(2, Math.round(vd.w / 13)), color: '#b3aa97' });
      // lawn and trees inside the loop ramp north of the park
      E.trees(PL([[-345, -810], [-300, -790], [-380, -830], [-270, -830], [-410, -790]]), { size: 28, seed: 7 });

      // ---------- footbridge from the east concourse over 1st Ave S (beam bridge) ----------
      E.bridge(PL(SD.bridges[0].p), { type: 'beam', width: SD.bridges[0].w, height: SD.bridges[0].h, spacing: 4000, color: '#8f938a' });
      for (const u of [262, 410]) { const [x, z] = P(u, 34); const t = box(14, 29, 14, '#9c9a90', x, 11.5, z, -TH, sur()); t.material = ctx.mat('concrete', '#9c9a90'); }

      // ---------- trees and street lights ----------
      SD.trees.forEach((t, i) => { if (t.sp < 400) E.treeRow(PL(t.p), t.sp, { size: 30, seed: 11 + i }); });
      for (const l of SD.lamps) E.lamps((() => { const pts = [], pl = PL(l.p); const a = pl[0], b = pl[1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = 0; s <= L; s += l.sp) pts.push([a[0] + (b[0] - a[0]) * s / L, a[1] + (b[1] - a[1]) * s / L]); return pts; })(), { height: 28 });

            // pavers plaza around the home-gate rotunda
      { const hgp = fac[Math.round(NF / 2)], pc = [hgp.x + 28, hgp.z + 50], pr = 66, pts = []; for (let k = 0; k < 28; k++) { const a = (k / 28) * Math.PI * 2; pts.push([pc[0] + pr * Math.cos(a), pc[1] + pr * Math.sin(a)]); } E.area(pts, 'plaza', { color: '#b9ab92', y: -2.2 }); }

      // ---------- signature: the football stadium next door (north-west of the sheet, partly outside the imagery) ----------
      // Plan measured on the sheet: pitch centre circle at (u -1455, v -345), south wall at u = -1050, pitch end line at u = -1285, side
      // canopies out to v = -640 and v = +20. The west half is outside the imagery and mirrored. Heights, bowl profile and roof are estimated.
      {
        const C = [-1455, -320], N = low ? 40 : 88;
        const sup = (a, b) => { const o = []; for (let k = 0; k < N; k++) { const t = (k / N) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); o.push([C[0] + a * Math.sign(c) * Math.pow(Math.abs(c), 0.5), C[1] + b * Math.sign(s) * Math.pow(Math.abs(s), 0.5)]); } return o; };
        const lofts = new Map();                                         // material -> { pos, idx }
        const loft = (m, rings) => {                                     // rings: [[a, b, y], ...]
          if (!lofts.has(m)) lofts.set(m, { pos: [], idx: [] });
          const L = lofts.get(m), base = L.pos.length / 3;
          for (const [a, b, y] of rings) for (const [u, v] of sup(a, b)) { const [x, z] = P(u, v); L.pos.push(x, y, z); }
          for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < N; k++) {
            const a0 = base + i * N + k, b0 = base + i * N + (k + 1) % N, c0 = base + (i + 1) * N + k, d0 = base + (i + 1) * N + (k + 1) % N;
            L.idx.push(a0, c0, b0, b0, c0, d0);
          }
        };
        const seatM = ctx.mat('concrete', '#3b567f'), seatM2 = ctx.mat('concrete', '#46628a'), conc = ctx.mat('concrete', '#a7a398'), wallM = ctx.mat('precast', '#b2aea2');
        const roofM = ctx.mat('membrane', '#d9dcd8'), blueM = ctx.mat('membrane', '#34508a'), steelM = ctx.mat('steel', '#7c8784');
        // seating bowl: lower tier, concourse, fascia, upper tier (the rows read as the tinted concrete)
        loft(seatM, [[175, 130, -2.4], [290, 200, 32]]);
        loft(conc, [[290, 200, 32], [305, 210, 36], [309, 214, 50]]);
        loft(seatM2, [[309, 214, 50], [395, 325, 100]]);
        for (const [m, L] of lofts) {
          const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(L.pos, 3)); g.setIndex(L.idx); g.computeVertexNormals();
          sur().add(new THREE.Mesh(g, m));
        }
        const toXZ = (poly) => poly.map(([u, v]) => { const [x, z] = P(u, v); return new THREE.Vector2(x, -z); });
        const slab = (poly, y0, h, m) => {                               // extruded plan polygon in (u, v)
          const g = new THREE.ExtrudeGeometry(new THREE.Shape(toXZ(poly)), { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0);
          const o = new THREE.Mesh(g, [m, m]); sur().add(o); return o;
        };
        const ring = (o, i, y0, h, m) => {                               // wall ring
          const sh = new THREE.Shape(toXZ(o)); sh.holes.push(new THREE.Path(toXZ(i)));
          const g = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); sur().add(new THREE.Mesh(g, [m, m]));
        };
        ring(sup(405, 336), sup(392, 323), -3, 115, wallM);                                          // outer wall, 112 ft
        // side canopies: white inner band and blue outer band over each sideline, bottom 112 ft; the south end stays open
        const u0 = C[0] - 385, u1 = C[0] + 318;
        for (const sg of [-1, 1]) {
          const band = (d0, d1) => { const e = (d) => C[1] + sg * d; return [[u0, e(d0)], [u1, e(d0)], [u1 + 34, e(d0 + (d1 - d0) * 0.5)], [u1, e(d1)], [u0 + 30, e(d1)], [u0, e(d1 - 24)]]; };
          slab(band(150, 262), 112, 3, roofM);
          slab(band(262, 342), 112, 3.6, blueM);
        }
        // pitch
        E.area([[-172, -126], [172, -126], [172, 126], [-172, 126]].map(([a, b]) => P(C[0] + a, C[1] + b)), 'lawn', { color: '#2f6034', y: -2.2 });
        // roof masts on the outer wall
        { const ms = [], n = low ? 14 : 40; for (let k = 0; k < n; k++) { const t = (k / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); const u = C[0] + 399 * Math.sign(c) * Math.pow(Math.abs(c), 0.5), v = C[1] + 330 * Math.sign(s) * Math.pow(Math.abs(s), 0.5); if (Math.abs(v - C[1]) < 140) continue; const [x, z] = P(u, v); ms.push(mat4(x, 140, z, 2.4, 56, 2.4)); }
          const im = new THREE.InstancedMesh(nog(new THREE.BoxGeometry(1, 1, 1)), steelM, ms.length); ms.forEach((m, i) => im.setMatrixAt(i, m)); sur().add(im); }
      }

      // ---------- signature: downtown Seattle skyline to the north (beyond the imagery) ----------
      // Real distance is about 1.2 miles; the cluster is placed at about 2,350 ft and the heights are scaled by 0.37 so that it
      // keeps the real angular size seen from the stands. Shapes and heights are rough; no signs.
      {
        const T = [  // u, v, w(along v), d(along u), real height ft
          [-2290, 60, 60, 60, 500], [-2420, -90, 110, 95, 937], [-2340, -250, 90, 80, 600], [-2400, 190, 90, 80, 640], [-2450, 330, 80, 70, 480],
          [-2330, -420, 90, 90, 420], [-2460, -230, 85, 70, 730], [-2370, -40, 70, 70, 700], [-2290, 260, 80, 90, 400], [-2310, -330, 80, 70, 360],
          [-2390, 450, 90, 80, 380], [-2450, 120, 90, 80, 560], [-2280, 380, 90, 90, 300], [-2440, -380, 80, 80, 450], [-2300, -150, 70, 80, 330], [-2360, 560, 90, 80, 280],
        ];
        const SC = 0.37, list = T.map(([u, v, w, d, h], i) => ({ poly: PL([[u - d / 2, v - w / 2], [u + d / 2, v - w / 2], [u + d / 2, v + w / 2], [u - d / 2, v + w / 2]]), height: h * SC, mat: 'windows', floor: 11, color: ['#9aa7ae', '#a7b1b3', '#8f9ba3', '#adb4b0', '#97a2a9'][i % 5], roofColor: '#939a9d', seed: i + 3 }));
        E.buildings(list);
        // the pyramid-capped older tower
        const [px, pz] = P(-2290, 60); const cap = ctx.add(nog(new THREE.ConeGeometry(30, 22, 4)), ctx.mat('tile', '#7e8f86'), sur()); cap.position.set(px, 500 * SC + 8, pz); cap.rotation.y = -TH + Math.PI / 4;
      }

      // ---------- signature: Elliott Bay terminal: slip, cruise ship at the quay, container cranes ----------
      {
        const [sx, sz] = P(185, 1840), steelH = ctx.mat('steel', '#42494d'), white = ctx.mat('steel', '#e4e1d6');
        const hull = ctx.add(nog(new THREE.BoxGeometry(62, 30, 410)), steelH, sur()); hull.position.set(sx, 8, sz); hull.rotation.y = -TH - Math.PI / 2 + Math.PI / 2;
        const supM = ctx.add(nog(new THREE.BoxGeometry(54, 52, 300)), white, sur()); supM.position.set(sx, 49, sz); supM.rotation.y = hull.rotation.y;
        const top = ctx.add(nog(new THREE.BoxGeometry(40, 20, 160)), white, sur()); top.position.set(sx, 85, sz); top.rotation.y = hull.rotation.y;
        // the three crane rows
        const cl = [];
        const crane = (u, v, dirV) => {                       // portal crane on the quay at (u, v), boom raised over the water toward +v
          const [x, z] = P(u, v), ry = -TH, c = Math.cos(ry), s = Math.sin(ry);
          const loc = (lx, ly, lz, sx2, sy2, sz2, pitch = 0) => { const wx = x + lx * c + lz * s, wz = z - lx * s + lz * c; const m = new THREE.Matrix4().compose(new THREE.Vector3(wx, ly - 3, wz), new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, ry, 0, 'YXZ')), new THREE.Vector3(sx2, sy2, sz2)); cl.push(m); };
          for (const lx of [-22, 22]) for (const lz of [-26, 26]) loc(lx, 62, lz, 4.2, 124, 4.2);
          loc(0, 128, -26, 54, 7, 6); loc(0, 128, 26, 54, 7, 6); loc(-22, 128, 0, 5, 7, 58); loc(22, 128, 0, 5, 7, 58);
          loc(0, 100, 0, 56, 3, 3);
          loc(-14, 140, 0, 7, 26, 52);                          // machine house
          loc(0, 190, 130 * dirV, 8, 8, 270 * 1, 0);            // boom (horizontal, over the water)
          loc(0, 150, -50 * dirV, 6, 6, 90);                    // back reach
          for (const lz of [-26, 26]) loc(0, 168, lz * 0.0 + 0, 3, 3, 1);
          loc(0, 218, 20 * dirV, 3.2, 52, 3.2);                 // apex mast
        };
        const q = low ? [-640, -380, -120] : [-760, -600, -440, -280, -120];
        for (const u of q) crane(u, 2090, 1);
        const im = new THREE.InstancedMesh(nog(new THREE.BoxGeometry(1, 1, 1)), ctx.mat('steel', '#7f979c'), cl.length); cl.forEach((m, i) => im.setMatrixAt(i, m)); sur().add(im);
        // container stacks behind the quay
        const st = [], col = new THREE.Color(), cc = ['#8a4f3e', '#5d6b70', '#b8a26c', '#4a5a4c', '#6a6f78', '#9a8d78', '#7d4d3a'];
        let k = 0;
        for (let u = -840; u < -80; u += 18) for (let r = 0; r < 4; r++) if (((u + 1000) / 18 + r) % 3) { const [x, z] = P(u, 1880 + r * 22); const h = 8.6 * (1 + (k++ % 3)); st.push([new THREE.Matrix4().compose(new THREE.Vector3(x, h / 2 - 3, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -TH, 0)), new THREE.Vector3(40, h, 8.5)), cc[k % cc.length]]); }
        const cs = new THREE.InstancedMesh(nog(new THREE.BoxGeometry(1, 1, 1)), ctx.mat('metalRoof', '#ffffff', { scale: 0.5 }), st.length);
        st.forEach(([m, c], i) => { cs.setMatrixAt(i, m); cs.setColorAt(i, col.set(c)); }); cs.instanceColor.needsUpdate = true; sur().add(cs);
      }

      // ---------- orange runway gantry in the south yard (tile at u 1220..1345, v 620..920) ----------
      {
        const g = [];
        const bx = (u, v, y, w, h, d) => { const [x, z] = P(u, v); g.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y - 3, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -TH, 0)), new THREE.Vector3(w, h, d))); };
        for (const u of [1228, 1342]) { bx(u, 770, 52, 5, 6, 310); for (let v = 630; v <= 910; v += 70) bx(u, v, 25, 5, 56, 5); }
        for (const v of [660, 770, 880]) bx(1285, v, 54, 120, 6, 7);
        bx(1285, 770, 62, 24, 22, 40);
        const im = new THREE.InstancedMesh(nog(new THREE.BoxGeometry(1, 1, 1)), ctx.mat('steel', '#b4694a'), g.length); g.forEach((m, i) => im.setMatrixAt(i, m)); sur().add(im);
      }

      // ---------- level 6 infill: SoDo industrial lots on the bare ground north-east of the east yard (keeps clear of everything drawn above) ----------
      if (!low) E.infill(PL([[450, -1000], [1450, -1000], [1450, -600], [450, -600]]), { type: 'industrial', seed: 5 });

      // ---------- views ----------
      { const [dx, dz] = P(1700, 380); views.district = { pos: [dx, 1250, dz], look: [0, 0, -180], orbit: true, label: 'Neighborhood' };
        const [sx, sz] = P(372, 338), [lx, lz] = P(200, 235); views.street = { pos: [sx, 6.5, sz], look: [lx, 52, lz], label: 'Street Corner' };
        const [fx, fz] = P(-860, -250), [tx, tz] = P(-1455, -320); views.center = { pos: [fx, 190, fz], look: [tx, 10, tz], label: 'Football Stadium' }; }

    }

    // ================= 7. CLEANUP AND VIEWS =================
    ctx.remove(parts.lights);
    const home = tools.foulAt(0.5, lerpTab(facOff, 0.5), 0);
    views.gate = { pos: [home.x + 60, 26, home.z + 150], look: [home.x, 55, home.z], label: 'Home Gate' };
    views.roof = { pos: [-250, 90, -150], look: [260, 230, -330], label: 'Roof' };
    const sp = tools.foulAt(0.27, dims.d0 + 12, 70);
    views.stands = { pos: [sp.x, 72, sp.z], look: [-60, 30, -200], label: 'RF Upper' };
  },
};
