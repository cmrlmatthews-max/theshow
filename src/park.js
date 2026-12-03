// Generated 3D ballpark. Built from the posted outfield distances, wall heights, capacity and roof type.
// The seating bowl is generic; the field shape and the wall are specific to each park. Units are feet.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { fieldSpec, wallR, wallH, wallXZ, D2R } from './field.js';
import { DETAILS } from './details/index.js';
import { sunPosition, parkZone, localToUtc, BEARINGS } from './sun.js';

const S = Math.SQRT1_2;
// Lighting levels (tuned together with ACES Filmic so the parks keep their muted look).
const EXPOSURE = 0.68, SUN = 1.7, HEMI = 1.6, ENV = 0.4;
// Night: one shared set of uniforms drives every material of the park (flood light, lamp glow, lit windows), so a time change
// costs only a few uniform writes. nPark = (centre x, centre z, bounding radius, roof line y) of the park.
const NIGHT = { nFlood: { value: 0 }, nLamp: { value: 0 }, nWin: { value: 0 }, nPark: { value: new THREE.Vector4(0, 0, 600, 200) } };
const N_VERT = `
vec4 nW = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
nW = instanceMatrix * nW;
#endif
nWP = (modelMatrix * nW).xyz;`;
// flood: outgoing += flood x base colour x falloff (1 over the park, 0 beyond 1.5 x radius and above the roof line); up-facing faces brighter
const N_FRAG = `
{ vec3 nN = inverseTransformDirection(normal, viewMatrix);
  float nD = length(nWP.xz - nPark.xy);
  float nFall = pow(1.0 - smoothstep(0.95 * nPark.z, 2.2 * nPark.z, nD), 1.6) * (1.0 - smoothstep(nPark.w, nPark.w + max(60.0, 0.45 * nPark.w), nWP.y));
  outgoingLight += nFlood * diffuseColor.rgb * nFall * max(0.22, 0.55 + 0.45 * nN.y);
#ifdef N_LAMP
  outgoingLight += nLamp * diffuseColor.rgb * smoothstep(0.3, 0.6, dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))) * 5.0;
#endif
}`;
// Adds the night terms to any MeshStandardMaterial (keeps an existing onBeforeCompile, such as the triplanar mapping).
function nightPatch(m) {
  if (!m || !m.isMeshStandardMaterial || m.userData.night) return;
  m.userData.night = true;
  const prev = m.onBeforeCompile, key = m.customProgramCacheKey.call(m), lamp = m.userData.kind === 'lamp';
  m.onBeforeCompile = (sh, r) => {
    if (prev) prev.call(m, sh, r);
    Object.assign(sh.uniforms, NIGHT);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 nWP;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>' + N_VERT);
    sh.fragmentShader = (lamp ? '#define N_LAMP\n' : '') + sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float nFlood; uniform float nLamp; uniform vec4 nPark; varying vec3 nWP;')
      .replace('#include <opaque_fragment>', N_FRAG + '\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => key + '|night' + (lamp ? 'L' : '');
  m.needsUpdate = true;
}
const _col = new THREE.Color(), _v3 = new THREE.Vector3(), _v3b = new THREE.Vector3();
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// Sky by sun altitude (degrees): background gradient (top, middle, horizon) and fog colour. Rows are interpolated.
const SKY = [
  [-12, '#0b1224', '#141d36', '#252d45', '#1a2033'],
  [-6, '#141f3c', '#26304f', '#4a4a62', '#2c3046'],
  [-2.5, '#2a3c66', '#585c80', '#c98f68', '#6a6378'],
  [1, '#61809f', '#bfae9c', '#eab07a', '#d6b393'],
  [8, '#7fa2b8', '#cfcdbc', '#f1d3a6', '#e8d3b1'],
  [20, '#86adc0', '#c5d6cf', '#f4ead0', '#eadfc4'],
];
const skyAt = (h) => {
  let i = 0; while (i < SKY.length - 2 && h > SKY[i + 1][0]) i++;
  const A = SKY[i], B = SKY[i + 1], t = clamp((h - A[0]) / (B[0] - A[0]), 0, 1);
  return [1, 2, 3, 4].map((k) => mixHex(A[k], B[k], t));
};
const C = {
  grass: '#6f8c4c', turf: '#5f8a5a', dirt: '#b58258', track: '#a9774e', concrete: '#b9ab90', ground: '#c2b491',
  wall: '#2c4636', cream: '#e8dcbc', brick: '#9a5c44', slab: '#b3a68c', pole: '#e0bd3f', line: '#f7f1df',
};
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const mixHex = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();

function insidePoly(poly, x, z) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

// Front edge of the seats on the foul side: from the right-field pole, behind home plate, to the left-field pole.
function foulBoundary(spec, cfg) {
  const k = cfg.foulScale, q = cfg.backstop / 58;
  const side = (len, sgn) => {
    const P = (d, o) => new THREE.Vector3(sgn * S * (d + o * k), 0, S * (o * k - d));
    return [P(len, 0), P(len * 0.86, 9), P(len * 0.62, 22), P(150, 36), P(95, 47), P(45, 54)];
  };
  const right = side(spec.r[4], 1), left = side(spec.r[0], -1).reverse();
  const V = (x, z) => new THREE.Vector3(x, 0, z);
  const behind = [V(48 * k, 36 * q), V(22 * k, 54 * q), V(0, 58 * q), V(-22 * k, 54 * q), V(-48 * k, 36 * q)];
  const curve = new THREE.CatmullRomCurve3([...right, ...behind, ...left], false, 'centripetal');
  return curve.getSpacedPoints(220).map((p) => [p.x, p.z]);
}

function normalsFor(pts, center) {
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let nx = b[1] - a[1], nz = -(b[0] - a[0]);
    const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
    if (nx * (p[0] - center[0]) + nz * (p[1] - center[1]) < 0) { nx = -nx; nz = -nz; }
    return [nx, nz];
  });
}

// Sweeps a closed cross-section (offset, height) along a path. One material index per edge; -1 leaves the edge open.
function sweepSolid(pts, nrm, polyFn, edgeMats, capMat) {
  const buckets = new Map();
  const push = (m, arr, uv) => { if (!buckets.has(m)) buckets.set(m, { p: [], uv: [] }); const b = buckets.get(m); b.p.push(...arr); b.uv.push(...uv); };
  const at = (i, [d, h]) => [pts[i][0] + nrm[i][0] * d, h, pts[i][1] + nrm[i][1] * d];
  let run = 0;
  const polys = pts.map((_, i) => polyFn(i));
  for (let i = 0; i < pts.length - 1; i++) {
    const seg = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    const A = polys[i], B = polys[i + 1], k = A.length;
    for (let j = 0; j < k; j++) {
      const m = edgeMats[j]; if (m < 0) continue;
      const j2 = (j + 1) % k;
      const a0 = at(i, A[j]), a1 = at(i, A[j2]), b0 = at(i + 1, B[j]), b1 = at(i + 1, B[j2]);
      const len = Math.hypot(A[j2][0] - A[j][0], A[j2][1] - A[j][1]);
      const u0 = run / 24, u1 = (run + seg) / 24, v1 = len / 3;
      push(m, [...a0, ...b0, ...b1, ...a0, ...b1, ...a1], [u0, 0, u1, 0, u1, v1, u0, 0, u1, v1, u0, v1]);
    }
    run += seg;
  }
  for (const i of [0, pts.length - 1]) {
    const poly = polys[i];
    const tris = THREE.ShapeUtils.triangulateShape(poly.map(([d, h]) => new THREE.Vector2(d, h)), []);
    for (const t of tris) push(capMat, t.flatMap((v) => at(i, poly[v])), [0, 0, 0, 0, 0, 0]);
  }
  const pos = [], uv = [], geo = new THREE.BufferGeometry();
  let start = 0;
  for (const [m, b] of buckets) { pos.push(...b.p); uv.push(...b.uv); geo.addGroup(start, b.p.length / 3, m); start += b.p.length / 3; }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  return geo;
}

function textTexture(draw, w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}


// ---- instanced box helpers: one draw call per set, per-instance colour. Every item is {m: Matrix4, c: colour}.
const ungroup = (g) => { g.clearGroups(); return g; };   // single material: groups would only inflate call counts
const UNIT = new THREE.BoxGeometry(1, 1, 1); UNIT.clearGroups();   // one material, one draw call per instanced set
const _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _m = new THREE.Matrix4(), _c = new THREE.Color();
const UPV = new THREE.Vector3(0, 1, 0), ALTV = new THREE.Vector3(1, 0, 0);
// Box centred at (cx,cy,cz); local z runs along (zx,zy,zz), local x stays horizontal. Sizes are full lengths.
function boxAt(list, cx, cy, cz, zx, zy, zz, sx, sy, sz, color) {
  _z.set(zx, zy, zz).normalize();
  _x.crossVectors(Math.abs(_z.y) > 0.98 ? ALTV : UPV, _z).normalize();
  _y.crossVectors(_z, _x);
  _m.makeBasis(_x, _y, _z).scale(new THREE.Vector3(sx, sy, sz)).setPosition(cx, cy, cz);
  list.push({ m: _m.clone(), c: color });
}
// Thin bar from a to b ([x,y,z]) with cross-section tx (horizontal) by ty (vertical-ish).
function boxBetween(list, a, b, tx, ty, color, extra = 0) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz);
  if (L < 1e-4) return;
  boxAt(list, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, dx, dy, dz, tx, ty, L + extra, color);
}
function makeInst(list, mat, geo = UNIT) {
  const im = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
  im.count = list.length;
  list.forEach((it, i) => { im.setMatrixAt(i, it.m); im.setColorAt(i, _c.set(it.c)); });
  im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
  return im;
}
// Position and unit normal at arc length s along a path of [x,z] with normals. Also returns the fractional index.
function pathAt(pts, nrm, acc, s) {
  let i = 0; while (i < pts.length - 2 && acc[i + 1] < s) i++;
  const seg = acc[i + 1] - acc[i] || 1, u = clamp((s - acc[i]) / seg, 0, 1);
  const nx = nrm[i][0] + (nrm[i + 1][0] - nrm[i][0]) * u, nz = nrm[i][1] + (nrm[i + 1][1] - nrm[i][1]) * u, nl = Math.hypot(nx, nz) || 1;
  return { x: pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, z: pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u, nx: nx / nl, nz: nz / nl, fi: i + u };
}
const cumLen = (pts) => { const a = [0]; for (let i = 1; i < pts.length; i++) a.push(a[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return a; };

// Rail: posts and a top rail along a polyline of [x,z]. yAt(i) is the base height at point i. opts { height, spacing, color, glass, lod }.
function railGroup(pts, yAt, o, lod, mats) {
  const grp = new THREE.Group(), height = o.height ?? 3.5, color = o.color || '#5f6458', glass = !!o.glass;
  const spacing = (o.spacing ?? 6) * (lod === 'low' ? 2 : 1);
  if (!pts || pts.length < 2) return grp;
  const acc = cumLen(pts), total = acc[acc.length - 1], n = Math.max(1, Math.round(total / spacing));
  const S3 = [];
  for (let k = 0; k <= n; k++) {
    const s = (total * k) / n; let i = 0; while (i < pts.length - 2 && acc[i + 1] < s) i++;
    const seg = acc[i + 1] - acc[i] || 1, u = clamp((s - acc[i]) / seg, 0, 1), y0 = yAt(i), y1 = yAt(i + 1);
    S3.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, y0 + (y1 - y0) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]);
  }
  const solid = [], panes = [];
  S3.forEach((p, k) => {
    boxAt(solid, p[0], p[1] + height / 2, p[2], 0, 1, 0, 0.3, 0.3, height, color);
    if (k) {
      const q = S3[k - 1];
      boxBetween(solid, [q[0], q[1] + height, q[2]], [p[0], p[1] + height, p[2]], 0.4, 0.3, color, 0.3);
      if (glass) boxBetween(panes, [q[0], q[1] + height * 0.5, q[2]], [p[0], p[1] + height * 0.5, p[2]], 0.12, height * 0.9, '#ffffff', 0.05);
    }
  });
  grp.add(makeInst(solid, mats.solid));
  if (glass && panes.length) { const g = makeInst(panes, mats.glass); g.renderOrder = 2; grp.add(g); }
  return grp;
}

// Aisles on a sloped deck: concrete strips with a centre handrail. profile { d0, h0, d1, h1 } (each may be a function of the fractional path index).
function aisleGroup(pts, nrm, prof, o, lod, mats) {
  const grp = new THREE.Group(); if (!pts || pts.length < 2) return grp;
  const every = (o.every ?? 24) * (lod === 'low' ? 2 : 1), width = o.width ?? 4, hand = (o.handrail ?? true) && lod !== 'low';
  const acc = cumLen(pts), total = acc[acc.length - 1], s0 = total * (o.from ?? 0), s1 = total * (o.to ?? 1);
  const count = Math.max(1, Math.round((s1 - s0) / every)), list = [];
  for (let k = 0; k < count; k++) {
    const P = pathAt(pts, nrm, acc, s0 + ((k + 0.5) * (s1 - s0)) / count);
    const h0 = typeof prof.h0 === 'function' ? prof.h0(P.fi) : prof.h0, h1 = typeof prof.h1 === 'function' ? prof.h1(P.fi) : prof.h1;
    const pd0 = typeof prof.d0 === 'function' ? prof.d0(P.fi) : prof.d0, pd1 = typeof prof.d1 === 'function' ? prof.d1(P.fi) : prof.d1;
    const A = [P.x + P.nx * pd0, h0, P.z + P.nz * pd0], B = [P.x + P.nx * pd1, h1, P.z + P.nz * pd1];
    const dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], L = Math.hypot(dx, dy, dz);
    boxAt(list, (A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 0.25, (A[2] + B[2]) / 2, dx, dy, dz, width, 0.2, L, '#d8cfb8');
    if (hand) {
      const m = Math.max(2, Math.round(L / 10));
      for (let j = 0; j <= m; j++) { const f = j / m; boxAt(list, A[0] + dx * f, A[1] + dy * f + 1.9, A[2] + dz * f, 0, 1, 0, 0.3, 0.3, 3.2, '#5f6458'); }
      boxBetween(list, [A[0], A[1] + 3.4, A[2]], [B[0], B[1] + 3.4, B[2]], 0.3, 0.3, '#5f6458');
    }
  }
  grp.add(makeInst(list, mats.solid));
  return grp;
}

// Flat lamp bank for phones: a grid of pale lamps on a dark backing.
function lampTexture() {
  return textTexture((g, w, h) => {
    g.fillStyle = '#8a8068'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) { g.fillStyle = '#efe6c0'; g.fillRect(6 + c * 14.5, 6 + r * 14, 11, 10); }
  }, 128, 64);
}

// Concatenate non-indexed geometries (position, normal, uv) into one.
function mergeGeos(list) {
  const pos = [], nor = [], uv = [];
  for (const g of list) { pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...g.attributes.uv.array); g.dispose(); }
  const m = new THREE.BufferGeometry();
  m.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); m.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return m;
}

// Seat-row texture: one repeat across = 24 ft (14 seats), one repeat up the slope = 3 ft (one row). White and grey only; the material colour tints it.
function seatRowTexture(renderer, lod) {
  const W = lod === 'low' ? 128 : 256, H = lod === 'low' ? 32 : 64;
  const t = textTexture((g, w, h) => {
    const riser = h * 0.34, seats = 14, sw = w / seats;
    g.fillStyle = '#8f8f8f'; g.fillRect(0, h - riser, w, riser);          // riser (v near 0 is the bottom of the canvas)
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h - riser);               // tread
    g.fillStyle = '#6e6e6e'; g.fillRect(0, h - riser - 1, w, 1.5);       // shadow line under the seat bottoms
    for (let i = 0; i < seats; i++) {
      g.fillStyle = '#c9c9c9'; g.fillRect(i * sw + 1.5, 1, sw - 3, (h - riser) * 0.36);   // seat back
      g.fillStyle = '#e4e4e4'; g.fillRect(i * sw + 2.5, (h - riser) * 0.42, sw - 5, (h - riser) * 0.34);   // seat cushion
    }
  }, W, H);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), lod === 'low' ? 4 : 16);
  return t;
}

function paintField(spec, fieldPoly, rec, maxTex, lod, aniso) {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const [x, z] of fieldPoly) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z); }
  const size = Math.max(maxX - minX, maxZ - minZ) + 60;
  const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2, x0 = cx - size / 2, z0 = cz - size / 2;
  const W = Math.min(4096, maxTex) / (lod === 'low' ? 2 : 1);      // phone: half the desktop texture
  const cv = document.createElement('canvas'); cv.width = cv.height = W;
  const g = cv.getContext('2d'), k = W / size;
  g.fillStyle = C.concrete; g.fillRect(0, 0, W, W);
  g.setTransform(k, 0, 0, k, -x0 * k, -z0 * k);
  const path = () => { g.beginPath(); fieldPoly.forEach(([x, z], i) => (i ? g.lineTo(x, z) : g.moveTo(x, z))); g.closePath(); };
  const isTurf = /turf|synthetic/i.test(rec.surface || '');
  const grass = isTurf ? C.turf : C.grass;
  const circle = (x, z, r) => { g.beginPath(); g.arc(x, z, r, 0, Math.PI * 2); };
  // grass, with a muted checkerboard of 26 ft diamonds over the outfield and foul ground
  g.save(); path(); g.clip();
  g.fillStyle = grass; g.fillRect(x0, z0, size, size);
  g.save(); g.rotate(45 * D2R);
  const cell = 26;
  for (let i = -30; i < 30; i++) for (let j = -30; j < 30; j++) {
    g.fillStyle = (i + j) & 1 ? 'rgba(255,255,225,0.055)' : 'rgba(10,35,0,0.045)';
    g.fillRect(i * cell, j * cell, cell + 0.3, cell + 0.3);
  }
  g.restore();
  // warning track along the whole edge, with a darker rim on its inner edge
  g.lineJoin = 'round'; path();
  g.strokeStyle = 'rgba(80,48,24,0.4)'; g.lineWidth = 32; g.stroke();
  g.strokeStyle = C.track; g.lineWidth = 30.2; g.stroke();
  // infield dirt: the 95 ft arc around the mound, cut by the foul lines, and the home-plate circle
  g.save();
  g.beginPath(); g.moveTo(0, 14); g.lineTo(320, -306); g.lineTo(-320, -306); g.closePath(); g.clip();
  g.fillStyle = C.dirt; circle(0, -60.5, 95); g.fill();
  g.restore();
  g.fillStyle = C.dirt; circle(0, 0, 13); g.fill();
  g.strokeStyle = 'rgba(90,55,28,0.3)'; g.lineWidth = 0.5; circle(0, 0, 13); g.stroke();
  // infield grass: a diamond inside the 6 ft base paths, mown in bands across the diamond
  const b = 90 * S;
  g.save();
  g.beginPath(); g.moveTo(0, -4.24); g.lineTo(b - 4.24, -b); g.lineTo(0, -2 * b + 4.24); g.lineTo(-b + 4.24, -b); g.closePath();
  g.fillStyle = grass; g.fill(); g.clip();
  for (let z = -2 * b; z < 0; z += 12) { g.fillStyle = ((z / 12) & 1) ? 'rgba(255,255,225,0.06)' : 'rgba(10,35,0,0.05)'; g.fillRect(-b, z, 2 * b, 12); }
  g.restore();
  // dirt around the bases and the mound
  g.fillStyle = C.dirt;
  for (const [x, z, r] of [[b, -b, 10], [0, -2 * b, 10], [-b, -b, 10], [0, -59, 9]]) { circle(x, z, r); g.fill(); }
  g.strokeStyle = 'rgba(90,55,28,0.3)'; g.lineWidth = 0.4; circle(0, -59, 9); g.stroke();
  // chalk
  g.strokeStyle = C.line; g.fillStyle = C.line; g.lineCap = 'butt'; g.lineJoin = 'miter';
  g.lineWidth = 0.5;
  g.beginPath(); g.moveTo(-spec.r[0] * S, -spec.r[0] * S); g.lineTo(0, 0); g.lineTo(spec.r[4] * S, -spec.r[4] * S); g.stroke();
  g.lineWidth = 0.33;
  for (const sx of [1, -1]) {
    g.strokeRect(sx > 0 ? 1.21 : -5.21, -3, 4, 6);                    // batter's boxes: 4 x 6 ft, 6 in off the plate
    g.save(); g.scale(sx, 1); g.rotate(-45 * D2R);                    // frame of the right-field line; the left side is its mirror
    g.strokeRect(80, 10, 20, 10);                                     // coaches' box: 20 ft long, 10 ft deep, 10 ft off the line
    g.restore();
    circle(sx * 28.8, 23.2, 2.5); g.stroke();                         // on-deck circle, 37 ft from the plate toward the dugout
  }
  g.strokeRect(-1.79, 3, 3.58, 6);                                    // catcher's box
  g.fillRect(-1, -61, 2, 0.5);                                        // pitcher's rubber
  g.beginPath(); g.moveTo(-0.71, -0.71); g.lineTo(0.71, -0.71); g.lineTo(0.71, 0); g.lineTo(0, 0.71); g.lineTo(-0.71, 0); g.closePath(); g.fill();   // home plate
  g.restore();
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = aniso;
  return { tex, size, cx, cz };
}

// =====================================================================================================================
// Material library (ctx.mat). Procedural data textures: R = albedo factor (the material colour tints it), G = weight of
// the kind's own joint or glass colour (mortar, grout, window glass), B = roughness factor (128 = x1). The textures are
// mapped in world space (triplanar, also for InstancedMesh) or, with opts.uv, by the mesh UVs in feet.
const TPC = (a, alt = 0, r = 0.5) => `rgb(${Math.round(clamp(a, 0, 1) * 255)},${Math.round(clamp(alt, 0, 1) * 255)},${Math.round(clamp(r, 0, 1) * 255)})`;
function rng(seed) { let s = (seed >>> 0) || 1; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const speckle = (g, W, H, R, n, a0, a1, s0, s1, alpha = 1) => { g.globalAlpha = alpha; for (let i = 0; i < n; i++) { g.fillStyle = TPC(a0 + (a1 - a0) * R(), 0, 0.4 + 0.2 * R()); const s = s0 + (s1 - s0) * R(); g.fillRect(R() * W, R() * H, s, s); } g.globalAlpha = 1; };
const PAINT = {
  brick(g, W, H, R) {                       // 12 courses of 0.67 ft, bricks 1.33 ft long, running bond, light mortar
    g.fillStyle = TPC(0.92, 1, 0.6); g.fillRect(0, 0, W, H);
    const ch = H / 12, bw = W / 6, m = Math.max(1, W / 220);
    for (let c = 0; c < 12; c++) for (let k = -1; k < 7; k++) {
      const x = k * bw + (c & 1 ? bw / 2 : 0); g.fillStyle = TPC(0.7 + 0.3 * R(), 0, 0.42 + 0.16 * R()); g.fillRect(x + m / 2, c * ch + m / 2, bw - m, ch - m);
    }
    speckle(g, W, H, R, W * 3, 0.6, 1, 1, 2, 0.35);
  },
  stone(g, W, H, R) {                       // ashlar: courses 1.5 to 2.5 ft, blocks 2 to 5 ft, light joints
    g.fillStyle = TPC(0.9, 1, 0.6); g.fillRect(0, 0, W, H);
    const k = W / 12, rows = [2, 1.5, 2.5, 2, 1.5, 2.5]; let y = 0; const m = Math.max(1, W / 200);
    for (const rh of rows) { let x = -R() * 3 * k; while (x < W) { const bw = (2 + 3 * R()) * k; g.fillStyle = TPC(0.78 + 0.22 * R(), 0, 0.45 + 0.15 * R()); g.fillRect(x + m / 2, y + m / 2, bw - m, rh * k - m); x += bw; } y += rh * k; }
    speckle(g, W, H, R, W * 4, 0.7, 1, 1, 2, 0.4);
  },
  precast(g, W, H, R) {                     // 10 x 5 ft panels (2 x 2 in the tile), dark joints, faint streaks
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = TPC(0.86 + 0.12 * R(), 0, 0.5); g.fillRect(i * W / 2, j * H / 2, W / 2, H / 2); }
    g.globalAlpha = 0.12; for (let i = 0; i < 30; i++) { g.fillStyle = TPC(0.7, 0, 0.6); g.fillRect(R() * W, Math.floor(R() * 2) * H / 2, 1 + R() * 3, H * (0.1 + 0.35 * R())); } g.globalAlpha = 1;
    speckle(g, W, H, R, W * 2, 0.8, 1, 1, 2, 0.3);
    g.fillStyle = TPC(0.5, 0, 0.7); const m = Math.max(1.5, W / 200);
    for (let i = 0; i < 2; i++) { g.fillRect(i * W / 2, 0, m, H); g.fillRect(0, i * H / 2, W, m); }
  },
  concrete(g, W, H, R) {                    // smooth, faint stains and lift lines every 4 ft
    g.fillStyle = TPC(0.93, 0, 0.5); g.fillRect(0, 0, W, H);
    for (let i = 0; i < 14; i++) { const x = R() * W, y = R() * H, r = W * (0.05 + 0.15 * R()), gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${200 + 20 * R() | 0},0,150,0.25)`); gr.addColorStop(1, 'rgba(210,0,128,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    speckle(g, W, H, R, W * 3, 0.82, 1, 1, 2, 0.3);
    g.fillStyle = TPC(0.85, 0, 0.55); for (let i = 1; i < 6; i++) g.fillRect(0, (i * H) / 6, W, 1);
  },
  stucco(g, W, H, R) { g.fillStyle = TPC(0.94, 0, 0.5); g.fillRect(0, 0, W, H); speckle(g, W, H, R, W * 14, 0.82, 1, 1, 2.5, 0.5); },
  metalRoof(g, W, H, R) {                   // standing seams every 1.5 ft
    g.fillStyle = TPC(0.9, 0, 0.5); g.fillRect(0, 0, W, H);
    const n = 8, sw = W / n; for (let i = 0; i < n; i++) { g.fillStyle = TPC(0.84 + 0.1 * R(), 0, 0.45 + 0.1 * R()); g.fillRect(i * sw + 3, 0, sw - 6, H); g.fillStyle = TPC(1, 0, 0.35); g.fillRect(i * sw, 0, 2, H); g.fillStyle = TPC(0.6, 0, 0.6); g.fillRect(i * sw + 2, 0, 2, H); }
  },
  membrane(g, W, H, R) {                    // fabric panels 10 ft wide with soft seams
    for (let i = 0; i < 3; i++) { const gr = g.createLinearGradient(i * W / 3, 0, (i + 1) * W / 3, 0); gr.addColorStop(0, TPC(0.9, 0, 0.55)); gr.addColorStop(0.5, TPC(1, 0, 0.55)); gr.addColorStop(1, TPC(0.92, 0, 0.55)); g.fillStyle = gr; g.fillRect(i * W / 3, 0, W / 3, H); }
    g.fillStyle = TPC(0.8, 0, 0.6); for (let i = 0; i < 3; i++) g.fillRect(i * W / 3, 0, 2, H);
  },
  tile(g, W, H, R) {                        // clay barrel tiles: 7 across, 8 courses
    const n = 7, rows = 8, tw = W / n, th = H / rows;
    for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) {
      const x = i * tw + (r & 1 ? tw / 2 : 0), t = 0.8 + 0.2 * R(), gr = g.createLinearGradient(x, 0, x + tw, 0);
      gr.addColorStop(0, TPC(0.55 * t, 0, 0.6)); gr.addColorStop(0.45, TPC(1 * t, 0, 0.45)); gr.addColorStop(1, TPC(0.6 * t, 0, 0.6));
      g.fillStyle = gr; g.fillRect(x, r * th, tw, th); if (x + tw > W) g.fillRect(x - W, r * th, tw, th);
    }
    g.fillStyle = TPC(0.45, 0, 0.7); for (let r = 0; r < rows; r++) g.fillRect(0, r * th, W, Math.max(1.5, H / 220));
  },
  wood(g, W, H, R) {                        // horizontal boards 0.5 ft
    const rows = 16, bh = H / rows;
    for (let r = 0; r < rows; r++) { let x = -R() * W; while (x < W) { const L = W * (0.3 + 0.5 * R()); g.fillStyle = TPC(0.72 + 0.26 * R(), 0, 0.5); g.fillRect(x, r * bh, L, bh); g.fillStyle = TPC(0.5, 0, 0.6); g.fillRect(x, r * bh, 1.5, bh); x += L; } }
    g.globalAlpha = 0.25; for (let i = 0; i < W * 0.6; i++) { g.fillStyle = TPC(0.55, 0, 0.5); g.fillRect(R() * W, R() * H, 8 + 30 * R(), 1); } g.globalAlpha = 1;
    g.fillStyle = TPC(0.45, 0, 0.65); for (let r = 0; r < rows; r++) g.fillRect(0, r * bh, W, Math.max(1, W / 300));
  },
  asphalt(g, W, H, R) {
    g.fillStyle = TPC(0.9, 0, 0.5); g.fillRect(0, 0, W, H); speckle(g, W, H, R, W * 16, 0.7, 1, 1, 2, 0.6);
    g.globalAlpha = 0.18; for (let i = 0; i < 5; i++) { g.fillStyle = TPC(0.76, 0, 0.55); g.fillRect(R() * W, R() * H, W * (0.05 + 0.2 * R()), H * (0.05 + 0.2 * R())); } g.globalAlpha = 1;
    g.strokeStyle = TPC(0.6, 0, 0.7); g.lineWidth = 1; g.beginPath(); let x = R() * W, y = R() * H; g.moveTo(x, y); for (let i = 0; i < 12; i++) { x += (R() - 0.5) * W * 0.08; y += W * 0.03; g.lineTo(x, y); } g.stroke();
  },
  pavers(g, W, H, R) {                      // 1 x 0.5 ft pavers, running bond, sand joints
    g.fillStyle = TPC(0.9, 1, 0.6); g.fillRect(0, 0, W, H);
    const cols = 8, rows = 16, pw = W / cols, ph = H / rows, m = Math.max(1, W / 256);
    for (let r = 0; r < rows; r++) for (let c = -1; c < cols + 1; c++) { g.fillStyle = TPC(0.78 + 0.22 * R(), 0, 0.5); g.fillRect(c * pw + (r & 1 ? pw / 2 : 0) + m / 2, r * ph + m / 2, pw - m, ph - m); }
  },
  sidewalk(g, W, H, R) {                    // 5 ft slabs with scored joints
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = TPC(0.88 + 0.1 * R(), 0, 0.5); g.fillRect(i * W / 4, j * H / 4, W / 4, H / 4); }
    speckle(g, W, H, R, W * 4, 0.8, 1, 1, 2, 0.35);
    g.fillStyle = TPC(0.62, 0, 0.7); for (let i = 0; i < 4; i++) { g.fillRect(i * W / 4, 0, 1.5, H); g.fillRect(0, i * H / 4, W, 1.5); }
  },
  grass(g, W, H, R) {
    g.fillStyle = TPC(0.9, 0, 0.5); g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { const x = R() * W, y = R() * H, r = W * (0.01 + 0.05 * R()); g.globalAlpha = 0.25; g.fillStyle = TPC(0.72 + 0.28 * R(), 0, 0.5); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
    g.globalAlpha = 1; speckle(g, W, H, R, W * 8, 0.75, 1, 1, 1.5, 0.4);
  },
  water(g, W, H, R) {
    g.fillStyle = TPC(0.9, 0, 0.5); g.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) { const y = R() * H, x = R() * W, L = W * (0.05 + 0.2 * R()); g.fillStyle = R() < 0.5 ? TPC(1, 0, 0.25) : TPC(0.75, 0, 0.75); g.globalAlpha = 0.35; g.fillRect(x, y, L, 1.5); if (x + L > W) g.fillRect(x - W, y, L, 1.5); }
    g.globalAlpha = 1;
  },
  gravel(g, W, H, R) { g.fillStyle = TPC(0.85, 0, 0.6); g.fillRect(0, 0, W, H); speckle(g, W, H, R, W * 18, 0.55, 1, 1, 3, 0.8); },
  windows(g, W, H, R, lod) {                // 4 bays (10 ft) x 4 floors: light frame (tinted), dark glass (own colour), spandrels
    const cw = W / 4, ch = H / 4;
    g.fillStyle = TPC(1, 0, 0.6); g.fillRect(0, 0, W, H);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const x = c * cw, y = r * ch;
      g.fillStyle = TPC(0.86, 0, 0.6); g.fillRect(x, y + ch * 0.74, cw, ch * 0.26);                       // spandrel
      if (lod === 'low') { g.fillStyle = TPC(0.8, 0.9, 0.2); g.fillRect(x, y + ch * 0.12, cw, ch * 0.56); continue; }
      g.fillStyle = TPC(0.62 + 0.38 * R() * R(), 1, 0.16 + 0.1 * R()); g.fillRect(x + cw * 0.1, y + ch * 0.1, cw * 0.8, ch * 0.6);   // glass
      g.fillStyle = TPC(0.95, 0, 0.6); g.fillRect(x + cw * 0.485, y + ch * 0.1, cw * 0.03, ch * 0.6);    // mullion
      if (R() < 0.3) { g.fillStyle = TPC(0.9, 0.85, 0.5); g.fillRect(x + cw * 0.1, y + ch * 0.1, cw * 0.8, ch * 0.18); }   // drawn blind
    }
  },
  // ---- facade kinds of the surroundings (ENV). Tile = [across, floors x floor height]; G marks glass only (lit at night).
  // Canvas y runs down; fy(r, f) = canvas y at fraction f above the floor line of floor r.
  brickWindows(g, W, H, R) {                // 4 bays of 8 ft x 4 floors: running-bond brick, punched double-hung windows, stone sills
    g.fillStyle = TPC(1, 0, 0.62); g.fillRect(0, 0, W, H);
    const rows = 66, cols = 24, rh = H / rows, bw = W / cols, m = Math.max(1, W / 300);
    for (let c = 0; c < rows; c++) for (let k = -1; k <= cols; k++) { g.fillStyle = TPC(0.72 + 0.2 * R(), 0, 0.42 + 0.16 * R()); g.fillRect(k * bw + (c & 1 ? bw / 2 : 0) + m / 2, c * rh + m / 2, bw - m, rh - m); }
    winGrid(g, W, H, R, 4, 4, { w: 0.45, f0: 0.25, f1: 0.82, sill: 1, lintel: 1, sash: 1 });
  },
  stoneWindows(g, W, H, R) {                // 3 bays of 10 ft x 4 floors: smooth stone or precast with faint joints, deep-set windows
    g.fillStyle = TPC(0.93, 0, 0.55); g.fillRect(0, 0, W, H);
    speckle(g, W, H, R, W * 3, 0.82, 1, 1, 2, 0.3);
    g.fillStyle = TPC(0.84, 0, 0.6); for (let i = 0; i < 24; i++) g.fillRect(0, (i * H) / 24, W, 1);
    for (let i = 0; i < 24; i++) for (let k = 0; k < 3; k++) g.fillRect(((k + (i & 1 ? 0.5 : 0)) * W) / 3 % W, (i * H) / 24, 1, H / 24);
    winGrid(g, W, H, R, 3, 4, { w: 0.44, f0: 0.24, f1: 0.8, sill: 1, reveal: 1, sash: 0.5 });
  },
  curtainWall(g, W, H, R) {                 // 30 ft x 4 floors: vision glass in 5 ft panels, spandrel at the slab, light mullions
    const ch = H / 4, pw = W / 6, mw = Math.max(2, W / 150);
    for (let r = 0; r < 4; r++) {
      const fy = (f) => (r + 1) * ch - f * ch;
      for (let c = 0; c < 6; c++) {
        g.fillStyle = TPC(0.72 + 0.28 * R() * R(), 0.85, 0.12); g.fillRect(c * pw, fy(1), pw, ch * 0.78);                 // vision glass
        g.fillStyle = TPC(0.62 + 0.08 * R(), 0.45, 0.3); g.fillRect(c * pw, fy(0.22), pw, ch * 0.22);                      // spandrel
      }
      g.fillStyle = TPC(1, 0, 0.5); g.fillRect(0, fy(0.22) - mw / 2, W, mw); g.fillRect(0, fy(0) - mw, W, mw);
    }
    g.fillStyle = TPC(1, 0, 0.5); for (let c = 0; c < 6; c++) g.fillRect(c * pw, 0, mw, H);
  },
  ribbonWindows(g, W, H, R) {               // 40 ft x 4 floors: continuous glass bands, concrete spandrels (1940s to 1970s)
    PAINT.concrete(g, W, H, R);
    const ch = H / 4, pw = W / 8, mw = Math.max(1.5, W / 220);
    for (let r = 0; r < 4; r++) {
      const y = (r + 1) * ch - 0.76 * ch, h = ch * 0.44;
      for (let c = 0; c < 8; c++) { g.fillStyle = TPC(0.6 + 0.35 * R() * R(), 1, 0.15); g.fillRect(c * pw, y, pw, h); if (R() < 0.25) { g.fillStyle = TPC(0.92, 0.6, 0.5); g.fillRect(c * pw, y, pw, h * (0.2 + 0.3 * R())); } }
      g.fillStyle = TPC(0.95, 0, 0.5); for (let c = 0; c < 8; c++) g.fillRect(c * pw, y, mw, h);
      g.fillStyle = TPC(0.8, 0, 0.6); g.fillRect(0, y + h, W, 2);
    }
  },
  storefront(g, W, H, R) {                  // 40 ft x one 16 ft storey: bulkhead, shop glass, doors, a blank sign band, cornice
    g.fillStyle = TPC(0.9, 0, 0.55); g.fillRect(0, 0, W, H);
    const fy = (f) => H - f * H, pw = W / 4;
    g.fillStyle = TPC(0.62, 0, 0.6); g.fillRect(0, fy(0.08), W, H * 0.08);                                        // bulkhead
    for (let c = 0; c < 4; c++) {
      const x = c * pw; g.fillStyle = TPC(0.62 + 0.3 * R() * R(), 1, 0.12); g.fillRect(x + 3, fy(0.66), pw - 6, H * 0.58);
      if (c % 2 === 1) { g.fillStyle = TPC(0.45, 1, 0.2); g.fillRect(x + pw * 0.38, fy(0.56), pw * 0.24, H * 0.56); }   // door
      g.fillStyle = TPC(0.95, 0, 0.5); g.fillRect(x + pw / 2 - 1, fy(0.66), 2, H * 0.58);
    }
    g.fillStyle = TPC(0.95, 0, 0.5); g.fillRect(0, fy(0.56), W, 2);                                                 // transom bar
    g.fillStyle = TPC(0.8, 0, 0.6); g.fillRect(0, fy(0.86), W, H * 0.16);                                          // blank sign band
    g.fillStyle = TPC(1, 0, 0.5); g.fillRect(0, fy(0.92), W, H * 0.05);                                            // cornice line
  },
  parkingDeck(g, W, H, R) {                 // 54 ft x 4 decks of 10.5 ft: slab edges, dark open bays, columns every 18 ft
    g.fillStyle = TPC(0.92, 0, 0.6); g.fillRect(0, 0, W, H); speckle(g, W, H, R, W * 2, 0.8, 1, 1, 2, 0.3);
    const ch = H / 4, cw = W / 3;
    for (let r = 0; r < 4; r++) {
      const y = r * ch, open = ch * 0.62;
      g.fillStyle = TPC(0.14, 0, 0.9); g.fillRect(0, y, W, open);
      for (let k = 0; k < 7; k++) { g.fillStyle = TPC(0.22 + 0.2 * R(), 0, 0.6); const w = W * (0.08 + 0.05 * R()); g.fillRect(R() * (W - w), y + open * 0.72, w, open * 0.28); }   // parked cars, seen dimly
      g.fillStyle = TPC(0.3, 0, 0.8); g.fillRect(0, y, W, open * 0.12);
      g.fillStyle = TPC(0.78, 0, 0.6); for (let c = 0; c < 3; c++) g.fillRect(c * cw + cw * 0.46, y, cw * 0.08, open);
      g.fillStyle = TPC(1, 0, 0.55); g.fillRect(0, y + open, W, 2);
    }
  },
  metalWall(g, W, H, R) {                   // 60 x 32 ft: ribbed metal siding, a roll-up door, a man door, a few high windows
    const k = W / 60, fy = (ft) => H - (ft / 32) * H;
    for (let i = 0; i < 60; i++) { g.fillStyle = TPC(0.93, 0, 0.5); g.fillRect(i * k, 0, k, H); g.fillStyle = TPC(0.78, 0, 0.55); g.fillRect(i * k, 0, Math.max(1.5, k * 0.25), H); }
    g.fillStyle = TPC(0.72, 0, 0.6); g.fillRect(0, fy(2.5), W, H - fy(2.5));                                       // concrete curb
    door(g, 8 * k, fy(14), 14 * k, fy(0) - fy(14), R);
    g.fillStyle = TPC(0.55, 0, 0.6); g.fillRect(31 * k, fy(7.2), 3.2 * k, fy(0) - fy(7.2));
    for (let i = 0; i < 4; i++) { g.fillStyle = TPC(0.6 + 0.3 * R(), 1, 0.15); g.fillRect((40 + i * 4.5) * k, fy(24), 3.5 * k, fy(21) - fy(24)); }
  },
  blockWall(g, W, H, R) {                   // 48 x 32 ft: brick or block bearing wall, loading door, man door, three high windows
    g.fillStyle = TPC(1, 0, 0.62); g.fillRect(0, 0, W, H);
    const rows = 48, cols = 36, rh = H / rows, bw = W / cols, m = Math.max(1, W / 300), k = W / 48, fy = (ft) => H - (ft / 32) * H;
    for (let c = 0; c < rows; c++) for (let j = -1; j <= cols; j++) { g.fillStyle = TPC(0.76 + 0.18 * R(), 0, 0.45 + 0.15 * R()); g.fillRect(j * bw + (c & 1 ? bw / 2 : 0) + m / 2, c * rh + m / 2, bw - m, rh - m); }
    g.fillStyle = TPC(0.7, 0, 0.6); g.fillRect(0, fy(3), W, H - fy(3));
    door(g, 6 * k, fy(14), 12 * k, fy(0) - fy(14), R);
    g.fillStyle = TPC(0.5, 0, 0.6); g.fillRect(27 * k, fy(7.2), 3.2 * k, fy(0) - fy(7.2));
    for (const x of [33, 38.5, 44]) { g.fillStyle = TPC(1, 0, 0.5); g.fillRect((x - 0.3) * k, fy(22.3), 3.6 * k, fy(17.7) - fy(22.3)); g.fillStyle = TPC(0.6 + 0.3 * R(), 1, 0.15); g.fillRect(x * k, fy(22), 3 * k, fy(18) - fy(22)); }
  },
  shingle(g, W, H, R) {                     // asphalt or slate shingles: 0.42 ft courses, 1 ft tabs
    g.fillStyle = TPC(0.7, 0, 0.7); g.fillRect(0, 0, W, H);
    const rows = 28, cols = 12, rh = H / rows, tw = W / cols;
    for (let r = 0; r < rows; r++) for (let c = -1; c <= cols; c++) { g.fillStyle = TPC(0.78 + 0.22 * R(), 0, 0.6 + 0.2 * R()); g.fillRect(c * tw + (r & 1 ? tw / 2 : 0) + 1, r * rh, tw - 2, rh - 2); }
  },
};
// Punched windows for the facade painters: `cols` bays x `rows` floors. o: w (window width / bay), f0..f1 (sill..head
// as fractions of the floor), sill, lintel, reveal (dark edge), sash (meeting rail). Glass only on G.
function winGrid(g, W, H, R, cols, rows, o) {
  const cw = W / cols, ch = H / rows, ww = cw * o.w, wh = ch * (o.f1 - o.f0), e = Math.max(1.5, W / 260);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = c * cw + (cw - ww) / 2, y = (r + 1) * ch - o.f1 * ch;
    if (o.reveal) { g.fillStyle = TPC(0.62, 0, 0.6); g.fillRect(x - e, y - e, ww + 2 * e, wh + 2 * e); }
    if (o.lintel) { g.fillStyle = TPC(0.98, 0, 0.55); g.fillRect(x - e, y - ch * 0.05, ww + 2 * e, ch * 0.05); }
    g.fillStyle = TPC(0.55 + 0.4 * R() * R(), 1, 0.14 + 0.1 * R()); g.fillRect(x, y, ww, wh);
    if (R() < 0.3) { g.fillStyle = TPC(0.92, 0.6, 0.5); g.fillRect(x, y, ww, wh * (0.15 + 0.35 * R())); }       // drawn blind
    g.fillStyle = TPC(0.97, 0, 0.55); g.fillRect(x + ww / 2 - e / 2, y, e, wh);
    if (o.sash) g.fillRect(x, y + wh * o.sash * 0.55, ww, e);
    if (o.sill) { g.fillStyle = TPC(1, 0, 0.5); g.fillRect(x - 2 * e, y + wh, ww + 4 * e, ch * 0.035); }
  }
}
function door(g, x, y, w, h, R) {             // roll-up door: frame and horizontal slats
  g.fillStyle = TPC(0.55, 0, 0.6); g.fillRect(x - 2, y - 2, w + 4, h + 2);
  g.fillStyle = TPC(0.86 + 0.1 * R(), 0, 0.5); g.fillRect(x, y, w, h);
  g.fillStyle = TPC(0.7, 0, 0.6); for (let i = 1; i < 14; i++) g.fillRect(x, y + (i * h) / 14, w, 1);
}
// Kinds: default colour, tile size in ft [across, up], roughness, metalness, own colour (G channel), env reflection.
const KINDS = {
  brick: { color: '#9a5c44', tile: [8, 8], rough: 0.88, alt: '#c2b8a3' },
  stone: { color: '#bcae93', tile: [12, 12], rough: 0.85, alt: '#cdc4b0' },
  precast: { color: '#bfb59f', tile: [20, 10], rough: 0.82 },
  concrete: { color: '#b9ae98', tile: [24, 24], rough: 0.88 },
  stucco: { color: '#d6cab0', tile: [8, 8], rough: 0.92 },
  glass: { color: '#3c4b52', rough: 0.1, metal: 0.35, env: 1.6, noTex: true },
  steel: { color: '#6d6a60', rough: 0.5, metal: 0.25, env: 0.8, noTex: true },
  metalRoof: { color: '#8e938a', tile: [12, 12], rough: 0.5, metal: 0.3, env: 0.8 },
  membrane: { color: '#ebe3cf', tile: [30, 30], rough: 0.75 },
  tile: { color: '#a5634a', tile: [8, 8], rough: 0.82 },
  wood: { color: '#8a6b4b', tile: [8, 8], rough: 0.82 },
  asphalt: { color: '#6f6d67', tile: [16, 16], rough: 0.95 },
  pavers: { color: '#b39b82', tile: [8, 8], rough: 0.9, alt: '#9a917e' },
  sidewalk: { color: '#bcb4a2', tile: [20, 20], rough: 0.9 },
  grass: { color: '#76884f', tile: [24, 24], rough: 1 },
  water: { color: '#56747a', tile: [40, 40], rough: 0.34, env: 1.0 },
  gravel: { color: '#9d9483', tile: [6, 6], rough: 1 },
  windows: { color: '#c9bea5', tile: [40, 48], rough: 0.7, metal: 0.05, alt: '#2b3840', topFlat: 1, env: 0.8, lit: 1 },   // lit: panes glow at night
  lamp: { color: '#efe6c0', rough: 0.45, noTex: true },     // lamp faces: pale lens by day, glow with the lights on
  // facade kinds of the surroundings: floors x floor (ft) = tile height; opts.floor changes the floor height. lit: 1 = night panes.
  // cells: [bays, floors] of one texture tile that light up together at night (default 4 x 4).
  brickWindows: { color: '#9a5c44', tile: [32, 44], floors: 4, floor: 11, rough: 0.88, alt: '#2b3840', lit: 1, env: 0.35 },
  stoneWindows: { color: '#c4b89c', tile: [30, 48], floors: 4, floor: 12, cells: [3, 4], rough: 0.85, alt: '#2b3840', lit: 1, env: 0.35 },
  curtainWall: { color: '#8f9694', tile: [30, 52], floors: 4, floor: 13, cells: [3, 4], rough: 0.25, metal: 0.2, alt: '#3a4a52', lit: 1, env: 1.3 },
  ribbonWindows: { color: '#bdb6a6', tile: [40, 48], floors: 4, floor: 12, rough: 0.7, alt: '#2d3a40', lit: 1, env: 0.6 },
  storefront: { color: '#8a7d6a', tile: [40, 16], floors: 1, floor: 16, cells: [4, 1], rough: 0.5, alt: '#2a3438', lit: 1, env: 0.8 },
  parkingDeck: { color: '#b9b2a2', tile: [54, 42], floors: 4, floor: 10.5, rough: 0.9 },
  metalWall: { color: '#a3a69e', tile: [60, 32], floors: 1, floor: 32, cells: [1, 1], rough: 0.6, metal: 0.15, alt: '#33403f', lit: 1, env: 0.5 },
  blockWall: { color: '#b0a58e', tile: [48, 32], floors: 1, floor: 32, cells: [1, 1], rough: 0.9, alt: '#33403f', lit: 1 },
  shingle: { color: '#5f5a54', tile: [12, 12], rough: 0.9 },
  paint: { color: '#e4dcc8', rough: 0.8, noTex: true },      // internal: road and parking lines
  foliage: { color: '#66784a', rough: 0.95, noTex: true },  // internal: tree crowns
  matte: { color: '#b9ab90', rough: 0.9, noTex: true },     // lam() and ctx.M
};
const TP_VERT = `
vec4 tpW = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
tpW = instanceMatrix * tpW;
#endif
tpW = modelMatrix * tpW; tpPos = tpW.xyz;
vec3 tpN0 = objectNormal;
#ifdef USE_INSTANCING
tpN0 = mat3(instanceMatrix) * tpN0;
#endif
tpNrm = mat3(modelMatrix) * tpN0; tpUv = uv;`;
const TP_FRAG = `
#ifdef TP_UV
vec4 tpT = texture2D(tpMap, tpUv / tpScale);
#else
vec3 tpw = abs(normalize(tpNrm)); tpw = tpw * tpw; tpw = tpw * tpw; tpw /= (tpw.x + tpw.y + tpw.z + 1e-5);
tpw = step(0.02, tpw) * tpw; tpw /= max(1e-4, tpw.x + tpw.y + tpw.z);     // skip projections that barely count
vec2 tuX = tpPos.zy / tpScale, tuZ = tpPos.xy / tpScale, tuY = tpPos.xz / tpScale.xx;
vec2 dxX = dFdx(tuX), dyX = dFdy(tuX), dxZ = dFdx(tuZ), dyZ = dFdy(tuZ), dxY = dFdx(tuY), dyY = dFdy(tuY);
vec4 tpT = vec4(0.0);
if (tpw.x > 0.0) tpT += textureGrad(tpMap, tuX, dxX, dyX) * tpw.x;
if (tpw.z > 0.0) tpT += textureGrad(tpMap, tuZ, dxZ, dyZ) * tpw.z;
if (tpw.y > 0.0) tpT += mix(textureGrad(tpMap, tuY, dxY, dyY), vec4(0.92, 0.0, 0.5, 1.0), tpTop) * tpw.y;
#endif
diffuseColor.rgb = mix(diffuseColor.rgb, tpAlt, tpT.g) * tpT.r;
#ifdef TP_LIT
#ifdef TP_UV
vec3 tpC = vec3(floor(tpUv / (tpScale / tpCells)), floor(dot(tpPos.xz, vec2(0.011, 0.017))));
#else
vec3 tpC = floor((tpPos - normalize(tpNrm) * 0.4) / vec3(tpScale.x / tpCells.x, tpScale.y / tpCells.y, tpScale.x / tpCells.x));
#endif
float tpH = fract(sin(dot(tpC, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
float tpLit = step(0.66, tpH) * smoothstep(0.4, 0.8, tpT.g);
#endif`;
function applyTP(m, tex, scale, alt, top, uvMode, lit, cells) {
  const u = { tpMap: { value: tex }, tpScale: { value: new THREE.Vector2(scale[0], scale[1]) }, tpAlt: { value: new THREE.Color(alt || '#000000') }, tpTop: { value: top }, nWin: NIGHT.nWin, tpCells: { value: new THREE.Vector2(cells ? cells[0] : 4, cells ? cells[1] : 4) } };
  const def = (uvMode ? '#define TP_UV\n' : '') + (lit ? '#define TP_LIT\n' : '');
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = def + sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 tpPos; varying vec3 tpNrm; varying vec2 tpUv;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>' + TP_VERT);
    sh.fragmentShader = def + sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tpMap; uniform vec2 tpScale; uniform vec3 tpAlt; uniform float tpTop; uniform float nWin; uniform vec2 tpCells; varying vec3 tpPos; varying vec3 tpNrm; varying vec2 tpUv;')
      .replace('#include <color_fragment>', '#include <color_fragment>' + TP_FRAG)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor * tpT.b * 2.0, 0.04, 1.0);')
      // lit panes: about one pane in three glows warm at night (pane chosen by a hash of its world cell)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>' + (lit ? '\ntotalEmissiveRadiance += nWin * tpLit * mix(vec3(1.0, 0.68, 0.34), vec3(1.0, 0.86, 0.6), fract(tpH * 7.0)) * (0.55 + 0.5 * fract(tpH * 13.0));' : ''));
  };
  m.customProgramCacheKey = () => (uvMode ? 'tp-uv' : 'tp-tri') + (lit ? '-lit' : '');
  m.clone = function () { const c = THREE.MeshStandardMaterial.prototype.clone.call(this); applyTP(c, tex, scale, alt, top, uvMode, lit, cells); return c; };
}
// Returns mat(kind, color, opts). Materials and textures are cached for one park load; `owned` collects textures to dispose.
function makeMatLib(renderer, lod, envTex, owned) {
  const texCache = new Map(), matCache = new Map();
  const aniso = Math.min(renderer.capabilities.getMaxAnisotropy(), lod === 'low' ? 4 : 16), size = lod === 'low' ? 256 : 512;
  const texFor = (kind) => {
    if (texCache.has(kind)) return texCache.get(kind);
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d'); PAINT[kind](g, size, size, rng(kind.length * 7919 + kind.charCodeAt(0)), lod);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso;
    t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; owned.push(t); texCache.set(kind, t); return t;
  };
  return function mat(kind, color, opts = {}) {
    const K = KINDS[kind] ? kind : 'concrete', D = KINDS[K];
    const key = K + '|' + (color == null ? '' : new THREE.Color(color).getHexString()) + '|' + JSON.stringify(opts);
    let m = matCache.get(key); if (m) return m;
    m = new THREE.MeshStandardMaterial({ color: color ?? D.color, roughness: opts.roughness ?? D.rough, metalness: opts.metalness ?? D.metal ?? 0, side: opts.side ?? THREE.DoubleSide, vertexColors: !!opts.vertexColors });
    if (opts.opacity != null && opts.opacity < 1) { m.transparent = true; m.opacity = opts.opacity; m.depthWrite = false; }
    if (opts.transparent) { m.transparent = true; m.depthWrite = false; }
    if (D.env) { m.envMap = envTex; m.envMapIntensity = ENV * D.env * (opts.reflect ?? 1); }
    if (opts.flat) m.flatShading = true;
    if (opts.offset) { m.polygonOffset = true; m.polygonOffsetFactor = opts.offset; m.polygonOffsetUnits = opts.offset * 4; }
    if (!D.noTex && PAINT[K]) {
      const s = opts.scale ?? 1, tile = D.floors ? [D.tile[0], D.floors * (opts.floor ?? D.floor)] : K === 'windows' ? [40, 4 * (opts.floor ?? 12)] : D.tile;
      applyTP(m, texFor(K), [tile[0] * s, tile[1] * s], D.alt, D.topFlat || 0, !!opts.uv, !!D.lit, D.cells);
    }
    m.userData.kind = K; matCache.set(key, m); return m;
  };
}

// =====================================================================================================================
// Surroundings tools (ctx.tools.env). Points are [x, z] in model feet; ground is y = -3. Everything goes into one group
// (parts.surroundings). Geometry carries vertex colours and UVs in feet, so one material per kind serves every colour;
// after the detail build, meshes of the same material and instanced sets of the same shape are merged (few draw calls).
const ENV_PALETTE = ['#c9bea5', '#b7a98d', '#a99d87', '#c3b79f', '#9f9b8f', '#b4a68c', '#cfc3a8', '#a7a191', '#bca78c', '#9c9282', '#c8b89a', '#aab0a4'];
// Wider muted palettes of the surroundings (ENV): walls by material, roofs, cars.
const PAL = {
  brick: ['#9a5c44', '#8d5a47', '#a66a50', '#84584a', '#7e5444', '#a8765a', '#93664f', '#b08466', '#8b6a58', '#9c7158'],
  stone: ['#cdbf9f', '#c8b994', '#d3c7aa', '#bfb193', '#c9c0a8', '#d6cbb2'],
  concrete: ['#a9a59b', '#b5b0a4', '#9d9a92', '#bdb8ab', '#aaa69a'],
  paint: ['#cfc6ae', '#c9c0a8', '#bcc0b2', '#c7b9a0', '#d2c4a6', '#b9b6a2', '#c4b49a', '#aeb4a8', '#c8b8a6', '#b8ad94'],
  glass: ['#8c9496', '#a2a7a3', '#7d8583', '#b4b2a8', '#9a958a', '#6f675c', '#8a918a'],
  metal: ['#a8aaa2', '#9aa09c', '#b2ad9f', '#8f948f', '#a39a88', '#b9b4a6', '#93897a'],
  store: ['#7d7062', '#6e6a60', '#8a7d6a', '#5f6560', '#8b6f5a', '#a09481'],
  roof: ['#a39d8f', '#8e8a82', '#c9c4b6', '#6f6c66', '#b3ab98', '#97938a', '#bdb7a8'],
  shingle: ['#5f5a54', '#6d625a', '#544f4a', '#7a6a5c', '#5d625f', '#6a5148'],
  car: ['#8a8d8f', '#5d6064', '#a7a59e', '#6b5a52', '#4f5a63', '#c9c5bb', '#7b7466', '#3f4246'],
  carOld: ['#7d8b7a', '#a39b7e', '#8c5f52', '#5f6f7d', '#c4b89a', '#6e7260', '#9a8a6a', '#4c5058'],
};
// Kinds that map to a material the park already uses on 'low' (no new draw calls on phones).
const LOWMAP = { brickWindows: 'windows', stoneWindows: 'windows', curtainWall: 'windows', ribbonWindows: 'windows', storefront: 'windows', parkingDeck: 'windows', metalWall: 'windows', blockWall: 'windows', shingle: 'concrete' };
function hashPoly(poly) { let h = 2166136261; for (const [x, z] of poly) { h = Math.imul(h ^ Math.round(x * 4), 16777619); h = Math.imul(h ^ Math.round(z * 4), 16777619); } return h >>> 0; }
// Oriented bounding rectangle along the longest edge: u = long side, v = short side.
function obb(poly) {
  let best = 0, ux = 1, uz = 0;
  for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > best) { best = L; ux = (b[0] - a[0]) / L; uz = (b[1] - a[1]) / L; } }
  let vx = -uz, vz = ux;
  const ext = () => { let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity; for (const [x, z] of poly) { const u = x * ux + z * uz, v = x * vx + z * vz; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); } return { u0, u1, v0, v1 }; };
  let e = ext(); if (e.v1 - e.v0 > e.u1 - e.u0) { [ux, uz, vx, vz] = [vx, vz, -ux, -uz]; e = ext(); }
  return { ux, uz, vx, vz, ...e };
}
function bboxOf(poly, top = 0, pad = 0) { let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; for (const [x, z] of poly) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } return { poly, top, x0: x0 - pad, x1: x1 + pad, z0: z0 - pad, z1: z1 + pad }; }
// Uniform grid of bounding boxes (cell 200 ft) for fast overlap queries.
class BoxGrid {
  constructor(cell = 200) { this.cell = cell; this.m = new Map(); }
  add(it) { const c = this.cell; for (let i = Math.floor(it.x0 / c); i <= Math.floor(it.x1 / c); i++) for (let j = Math.floor(it.z0 / c); j <= Math.floor(it.z1 / c); j++) { const k = i * 100003 + j; if (!this.m.has(k)) this.m.set(k, []); this.m.get(k).push(it); } }
  query(x0, z0, x1, z1) { const c = this.cell, out = new Set(); for (let i = Math.floor(x0 / c); i <= Math.floor(x1 / c); i++) for (let j = Math.floor(z0 / c); j <= Math.floor(z1 / c); j++) { const l = this.m.get(i * 100003 + j); if (l) for (const it of l) if (it.x1 >= x0 && it.x0 <= x1 && it.z1 >= z0 && it.z0 <= z1) out.add(it); } return out; }
}
const segDist = (px, pz, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz || 1, t = clamp(((px - a[0]) * dx + (pz - a[1]) * dz) / L2, 0, 1); return Math.hypot(px - a[0] - dx * t, pz - a[1] - dz * t); };
function polyline(pts) {
  const acc = cumLen(pts), total = acc[acc.length - 1];
  const at = (s) => {
    let i = 0; while (i < pts.length - 2 && acc[i + 1] < s) i++;
    const a = pts[i], b = pts[i + 1], L = acc[i + 1] - acc[i] || 1, u = clamp((s - acc[i]) / L, 0, 1), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
    return { x: a[0] + (b[0] - a[0]) * u, z: a[1] + (b[1] - a[1]) * u, dx, dz, nx: -dz, nz: dx, s };
  };
  return { acc, total, at };
}
// Path frames at the given points: left normal with a miter (limited), arc length s.
function frames(pts) {
  const acc = cumLen(pts), n = pts.length;
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const seg = (q, r) => { const dx = r[0] - q[0], dz = r[1] - q[1], l = Math.hypot(dx, dz) || 1; return [-dz / l, dx / l]; };
    const n0 = i > 0 ? seg(pts[i - 1], p) : seg(p, b), n1 = i < n - 1 ? seg(p, pts[i + 1]) : seg(a, p);
    let nx = n0[0] + n1[0], nz = n0[1] + n1[1]; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
    const mit = 1 / Math.max(0.5, nx * n0[0] + nz * n0[1]);
    return { x: p[0], z: p[1], nx, nz, mit, s: acc[i] };
  });
}
const densify = (pts, step) => { const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.ceil(L / step)); for (let j = 1; j <= k; j++) out.push([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]); } return out; };
const polyArea = (p) => { let a = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) a += (p[j][0] + p[i][0]) * (p[j][1] - p[i][1]); return a / 2; };
// Inset a polygon by d (positive = inward), vertex by vertex along the bisectors.
function insetPoly(p, d) {
  const ccw = polyArea(p) > 0 ? 1 : -1, n = p.length;
  return p.map((q, i) => {
    const a = p[(i - 1 + n) % n], b = p[(i + 1) % n];
    const e = (u, v) => { const dx = v[0] - u[0], dz = v[1] - u[1], l = Math.hypot(dx, dz) || 1; return [(-dz / l) * ccw, (dx / l) * ccw]; };
    const n0 = e(a, q), n1 = e(q, b); let nx = n0[0] + n1[0], nz = n0[1] + n1[1]; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
    const k = d / Math.max(0.35, nx * n0[0] + nz * n0[1]);
    return [q[0] - nx * k, q[1] - nz * k];
  });
}

class GeoAcc {                       // triangles bucketed by material: position, flat normal, uv (ft), colour
  constructor() { this.b = new Map(); this._c = new THREE.Color(); this._v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]; }
  tri(m, a, b, c, ua, ub, uc, col) {
    if (!this.b.has(m)) this.b.set(m, { p: [], n: [], u: [], c: [] });
    const B = this.b.get(m), [A, Bv, Cv] = this._v; A.set(...a); Bv.set(...b).sub(A); Cv.set(...c).sub(A); Bv.cross(Cv).normalize();
    if (!Number.isFinite(Bv.x)) return;
    const k = this._c.set(col);
    B.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) { B.n.push(Bv.x, Bv.y, Bv.z); B.c.push(k.r, k.g, k.b); } B.u.push(...ua, ...ub, ...uc);
  }
  quad(m, a, b, c, d, ua, ub, uc, ud, col) { this.tri(m, a, b, c, ua, ub, uc, col); this.tri(m, a, c, d, ua, uc, ud, col); }
  // Flat polygon of [x, z] at height y, facing up (or down with flip). UVs are world x, z.
  cap(m, poly, y, col, flip = false) {
    const tris = THREE.ShapeUtils.triangulateShape(poly.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (const t of tris) {
      let [i, j, k] = t; const A = poly[i], B = poly[j], C = poly[k];
      const up = (B[1] - A[1]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[1] - A[1]) > 0;    // y of cross(B-A, C-A) > 0
      if (up === flip) [j, k] = [k, j];
      this.tri(m, [poly[i][0], y, poly[i][1]], [poly[j][0], y, poly[j][1]], [poly[k][0], y, poly[k][1]], [poly[i][0], poly[i][1]], [poly[j][0], poly[j][1]], [poly[k][0], poly[k][1]], col);
    }
  }
  // Vertical walls around a closed polygon from y0 to y1; u = perimeter length, v = height above vBase.
  walls(m, poly, y0, y1, col, vBase = y0) {
    let s = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      this.quad(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [s, y0 - vBase], [s + L, y0 - vBase], [s + L, y1 - vBase], [s, y1 - vBase], col); s += L;
    }
  }
  // Sweep an open cross-section [[d, y], ...] (d to the left of the path) along path frames F.
  sweep(m, F, prof, col) {
    for (let i = 0; i < F.length - 1; i++) {
      const A = prof(i), B = prof(i + 1); let v = 0;
      for (let j = 0; j < A.length - 1; j++) {
        const P = (f, q) => [f.x + f.nx * f.mit * q[0], q[1], f.z + f.nz * f.mit * q[0]], len = Math.hypot(A[j + 1][0] - A[j][0], A[j + 1][1] - A[j][1]);
        this.quad(m, P(F[i], A[j]), P(F[i + 1], B[j]), P(F[i + 1], B[j + 1]), P(F[i], A[j + 1]), [F[i].s, v], [F[i + 1].s, v], [F[i + 1].s, v + len], [F[i].s, v + len], col); v += len;
      }
    }
  }
  flush(parent) {
    for (const [m, B] of this.b) {
      if (!B.p.length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(B.n, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(B.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(B.c, 3));
      const mesh = new THREE.Mesh(g, m); mesh.userData.envMerge = true; parent.add(mesh);
    }
    this.b.clear();
  }
}

function makeEnvTools({ G, parts, lod, mat, fieldPoly }) {
  const low = lod === 'low';
  const root = () => { if (!parts.surroundings) { parts.surroundings = new THREE.Group(); parts.surroundings.name = 'surroundings'; G.add(parts.surroundings); } return parts.surroundings; };
  const group = () => { const g = new THREE.Group(); root().add(g); return g; };
  const vm = (kind, o = {}) => mat(kind, '#ffffff', { vertexColors: true, uv: true, ...o });   // vertex-coloured, UV-mapped
  const inst = (list, kind, geo = UNIT, o = {}) => { if (!list.length) return null; const im = makeInst(list, mat(kind, '#ffffff', o), geo); im.userData.envInst = true; return im; };
  const H = (y, dflt) => (y == null ? dflt : y);
  const protos = {};
  const proto = (k, mk) => protos[k] || (protos[k] = mk());
  // ---- shared state of one park: defaults (config), footprints, roads and areas (for cars and infill), pending cars and tanks
  const CFG = { era: null, cars: 0.25, traffic: 0, maxCars: 3000, roofCars: 0.35 };
  const BLD = [], ROADS = [], AREAS = [], CARS = [];
  let TANKS = [];
  function config(o = {}) { Object.assign(CFG, o); return { ...CFG }; }
  // water tanks (apartment style, tank: true): wooden barrel with a cone cap, instanced
  function flushTanks(g) {
    if (!TANKS.length || low) { TANKS = []; return; }
    const geo = proto('tank', () => { const a = new THREE.CylinderGeometry(1, 1, 1, 10, 1, false).toNonIndexed(); a.translate(0, 0.5, 0); const b = new THREE.ConeGeometry(1.08, 0.4, 10).toNonIndexed(); b.translate(0, 1.2, 0); return ungroup(mergeGeos([a, b])); });
    const list = TANKS.map(([x, y, z]) => { const T = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(6.5, 12, 6.5)); return { m: T, c: '#7a6450' }; });
    TANKS = []; const m = inst(list, 'wood', geo); if (m) g.add(m);
  }
  // ---- the park itself as a height field: the highest park surface in each 6 ft cell (surroundings, map ground, apron and
  // field plane left out). Cars and infill ask it, so that nothing of the surroundings stands on the field, in the stands
  // or under a deck. Rebuilt when the number of park meshes changes (a module can call infill before it builds its parts).
  const TOP = { n: -1, at: () => -1e9 };
  function parkTop() {
    const sur = parts.surroundings, list = [];
    const walk = (o) => { if (o === sur || o.visible === false) return; if (o.isMesh && !o.userData.noFit && o !== parts.field) list.push(o); for (const ch of o.children) walk(ch); };
    walk(G);
    if (list.length === TOP.n) return TOP.at;
    G.updateMatrixWorld(true);
    const CELL = 6, LIM = 2600, box = new THREE.Box3(), tb = new THREE.Box3(), use = [];
    for (const o of list) {
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      if (!ms.some((m) => m && m.visible !== false && !(m.transparent && (m.opacity < 0.5 || m.depthWrite === false)))) continue;
      if (o.isInstancedMesh) { o.computeBoundingBox(); tb.copy(o.boundingBox); } else { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); tb.copy(o.geometry.boundingBox); }
      if (tb.isEmpty()) continue; tb.applyMatrix4(o.matrixWorld); if (tb.max.y < -1.5) continue;
      box.union(tb); use.push(o);
    }
    TOP.n = list.length;
    if (!use.length) return (TOP.at = () => -1e9);
    const x0 = Math.max(-LIM, box.min.x - CELL), z0 = Math.max(-LIM, box.min.z - CELL), x1 = Math.min(LIM, box.max.x + CELL), z1 = Math.min(LIM, box.max.z + CELL);
    const nx = Math.max(1, Math.ceil((x1 - x0) / CELL)), nz = Math.max(1, Math.ceil((z1 - z0) / CELL)), top = new Float32Array(nx * nz).fill(-1e9);
    const put = (x, z, y) => { const i = Math.floor((x - x0) / CELL), j = Math.floor((z - z0) / CELL); if (i < 0 || j < 0 || i >= nx || j >= nz) return; const k = j * nx + i; if (y > top[k]) top[k] = y; };
    const edge = (a, b) => { const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / (CELL * 0.5))); for (let s = 0; s <= n; s++) { const t = s / n; put(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t, a.y + (b.y - a.y) * t); } };
    const tri = (a, b, c) => {
      if (Math.max(a.y, b.y, c.y) < -1.5) return;
      edge(a, b); edge(b, c); edge(c, a);
      const ax = Math.min(a.x, b.x, c.x), bx = Math.max(a.x, b.x, c.x), az = Math.min(a.z, b.z, c.z), bz = Math.max(a.z, b.z, c.z);
      if (bx - ax < 2 * CELL || bz - az < 2 * CELL) return;
      const d = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z); if (Math.abs(d) < 1e-6) return;
      for (let x = (Math.floor((ax - x0) / CELL) + 0.5) * CELL + x0; x < bx; x += CELL) for (let z = (Math.floor((az - z0) / CELL) + 0.5) * CELL + z0; z < bz; z += CELL) {
        const u = ((b.z - c.z) * (x - c.x) + (c.x - b.x) * (z - c.z)) / d, v = ((c.z - a.z) * (x - c.x) + (a.x - c.x) * (z - c.z)) / d, w = 1 - u - v;
        if (u >= 0 && v >= 0 && w >= 0) put(x, z, u * a.y + v * b.y + w * c.y);
      }
    };
    const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), M = new THREE.Matrix4(), K = [];
    for (let i = 0; i < 8; i++) K.push(new THREE.Vector3());
    const QUADS = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]];
    for (const o of use) {
      const geo = o.geometry, pos = geo.attributes.position; if (!pos) continue;
      if (o.isInstancedMesh) {                                      // each instance as its oriented bounding box
        if (!geo.boundingBox) geo.computeBoundingBox(); const bb = geo.boundingBox;
        for (let n = 0; n < o.count; n++) {
          o.getMatrixAt(n, M); M.premultiply(o.matrixWorld);
          for (let i = 0; i < 8; i++) K[i].set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(M);
          for (const [p, q, r, t] of QUADS) { tri(K[p], K[q], K[r]); tri(K[p], K[r], K[t]); }
        }
        continue;
      }
      const idx = geo.index, nT = (idx ? idx.count : pos.count) / 3, mw = o.matrixWorld;
      for (let t = 0; t < nT; t++) {
        const i0 = idx ? idx.getX(3 * t) : 3 * t, i1 = idx ? idx.getX(3 * t + 1) : 3 * t + 1, i2 = idx ? idx.getX(3 * t + 2) : 3 * t + 2;
        A.fromBufferAttribute(pos, i0).applyMatrix4(mw); B.fromBufferAttribute(pos, i1).applyMatrix4(mw); C.fromBufferAttribute(pos, i2).applyMatrix4(mw);
        tri(A, B, C);
      }
    }
    return (TOP.at = (x, z) => { const i = Math.floor((x - x0) / CELL), j = Math.floor((z - z0) / CELL); return i < 0 || j < 0 || i >= nx || j >= nz ? -1e9 : top[j * nx + i]; });
  }
  // true when the point is on the playing field, or when the park has a surface more than `clear` above y there
  const inPark = (at, x, z, y, clear) => (fieldPoly && y < 6 && insidePoly(fieldPoly, x, z)) || at(x, z) > y + clear;

  // ---- cars ('high' only): candidates are collected, then placed after build() (none on buildings, on water or in the park, nearest first)
  const carOld = (era) => (era ?? CFG.era) != null && (era ?? CFG.era) < 1975;
  function pushCar(x, y, z, ang, era, R) { if (low || Math.hypot(x, z) > 2500) return; const old = carOld(era), pal = old ? PAL.carOld : PAL.car; CARS.push([x, y, z, ang + (R() - 0.5) * 0.06, old, pal[Math.floor(R() * pal.length)]]); armFinal(); }
  // Stall grid of a lot (the same grid as the parking stripes): [x, z, angle] at each stall centre.
  function stalls(poly) {
    let best = 0, ux = 1, uz = 0;
    for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > best) { best = L; ux = (b[0] - a[0]) / L; uz = (b[1] - a[1]) / L; } }
    const vx = -uz, vz = ux; let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (const [x, z] of poly) { const u = x * ux + z * uz, v = x * vx + z * vz; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const out = [], Pt = (u, v) => [u * ux + v * vx, u * uz + v * vz], ang = Math.atan2(vx, vz);
    for (let vb = v0 + 6; vb + 60 <= v1 + 1; vb += 60) for (const [va, vb2] of [[vb, vb + 18], [vb + 42, vb + 60]])
      for (let u = u0 + 6; u + 9 <= u1 - 6; u += 9) {
        const ok = [[u, va], [u + 9, va], [u, vb2], [u + 9, vb2]].every(([a, b]) => { const q = Pt(a, b); return insidePoly(poly, q[0], q[1]); });
        if (ok) { const c = Pt(u + 4.5, (va + vb2) / 2); out.push([c[0], c[1], ang + (va === vb ? 0 : Math.PI)]); }
      }
    return out;
  }
  function stallCars(poly, y, fill, era) { if (low || !(fill > 0)) return; const R = rng(hashPoly(poly) + 77); for (const [x, z, a] of stalls(poly)) if (R() < fill) pushCar(x, y, z, a + (R() < 0.2 ? Math.PI : 0), era, R); }
  // Car shapes: 0 sedan, 1 car before 1975 (long hood and trunk), 2 tall wagon (SUV, van). The front is +z.
  function carGeo(kind) {
    // [width, height, length, centre y, z offset, shade, roof: width factor, front inset, rear inset]:
    // dark skirt with the wheels, body, cabin (dark glass sides that lean in, body-colour roof)
    const P = [
      [[5.3, 1.1, 13.2, 0.55, 0, 0.18], [5.9, 1.9, 14.6, 2.05, 0, 1], [5.6, 1.65, 8.6, 3.82, -0.5, -1, 0.82, 2.0, 1.5]],
      [[5.7, 1.1, 16.4, 0.55, 0, 0.18], [6.3, 2.0, 17.6, 2.1, 0, 1], [6.0, 1.5, 7.8, 3.85, -0.9, -1, 0.84, 1.3, 1.5]],
      [[5.6, 1.3, 14.0, 0.65, 0, 0.18], [6.2, 2.3, 15.4, 2.45, 0, 1], [5.9, 1.95, 10.2, 4.57, -1.6, -1, 0.88, 1.5, 0.35]],
    ][kind];
    const pos = [], nor = [], col = [];
    for (const [w, h, l, cy, dz, k, tw, fi, ri] of P) {
      const b = new THREE.BoxGeometry(w, h, l).toNonIndexed(), p = b.attributes.position, n0 = b.attributes.normal, sh = [];
      for (let i = 0; i < p.count; i++) sh.push(k >= 0 ? k : n0.getY(i) > 0.5 ? 1 : 0.26);      // shade from the box faces, before the roof shrinks
      if (tw) for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setXYZ(i, p.getX(i) * tw, p.getY(i), p.getZ(i) > 0 ? p.getZ(i) - fi : p.getZ(i) + ri);
      b.translate(0, cy, dz); b.computeVertexNormals(); const n = b.attributes.normal;
      for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); col.push(sh[i], sh[i], sh[i]); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g;
  }
  let armed = false;
  const armFinal = () => { if (armed) return; armed = true; root().userData.envFinal = finalCars; };
  function finalCars() {
    armed = false;
    if (!CARS.length) return;
    const grid = new BoxGrid(); for (const b of BLD) grid.add(b); for (const a of AREAS) if (a.water) grid.add(a);
    const at = parkTop(), hash = (x, z) => { const v = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return v - Math.floor(v); };
    const keep = CARS.filter(([x, y, z, a]) => {
      for (const b of grid.query(x - 3, z - 3, x + 3, z + 3)) if ((b.water || y < b.top - 1) && insidePoly(b.poly, x, z)) return false;
      const sx = Math.sin(a) * 5.5, sz = Math.cos(a) * 5.5;                      // the car's middle, nose and tail
      return !(inPark(at, x, z, y, 1.5) || inPark(at, x + sx, z + sz, y, 1.5) || inPark(at, x - sx, z - sz, y, 1.5));
    });
    keep.sort((a, b) => Math.hypot(a[0], a[2]) - Math.hypot(b[0], b[2])); keep.length = Math.min(keep.length, CFG.maxCars);
    const T = new THREE.Object3D(), lists = [[], [], []];
    for (const [x, y, z, a, old, c] of keep) {
      const h = hash(x, z), k = old ? 1 : h < 0.56 ? 0 : 2, s = 0.93 + 0.13 * hash(z + 7.1, x - 3.3);
      T.position.set(x, y, z); T.rotation.set(0, a, 0); T.scale.set(s, k === 2 ? 0.94 + 0.16 * hash(x + 1.7, z + 9.2) : s, s); T.updateMatrix(); lists[k].push({ m: T.matrix.clone(), c });
    }
    const g = group(), cm = mat('steel', '#ffffff', { vertexColors: true });
    lists.forEach((l, k) => { if (!l.length) return; const im = makeInst(l, cm, proto('car' + k, () => carGeo(k))); im.userData.envInst = true; g.add(im); });
    CARS.length = 0;
  }

  // ground(radius): neutral city ground disc under the surroundings, fading into the map ground at its edge.
  function ground(radius = 2500, opts = {}) {
    const g = group(), seg = 96, rings = low ? [0, 0.82, 1] : [0, 0.08, 0.16, 0.25, 0.34, 0.43, 0.52, 0.61, 0.7, 0.8, 0.9, 1], pos = [], col = [], uv = [], idx = [], c = new THREE.Color(opts.color || '#a29f97');
    const fade = (f) => (low ? (f < 1 ? 1 : 0) : f <= 0.7 ? 1 : f >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * (f - 0.7) / 0.3));   // soft edge: full to clear over the outer 30 %
    // 'high': faint large-scale variation of brightness and warmth (worn and patched paving), a few percent
    const nz = (x, z) => 0.5 * Math.sin(x / 530 + 1.3) * Math.sin(z / 610 + 0.4) + 0.3 * Math.sin((x + z) / 290) + 0.2 * Math.sin((x - 0.6 * z) / 170 + 2);
    for (let r = 0; r < rings.length; r++) for (let k = 0; k < seg; k++) {
      const a = (k / seg) * Math.PI * 2, R = rings[r] * radius, x = R * Math.cos(a), z = R * Math.sin(a);
      const n = low ? 0 : nz(x, z), w = low ? 0 : Math.sin(x / 760 - z / 900 + 0.7) * 0.03;
      pos.push(x, H(opts.y, -2.6), z); uv.push(x, z); col.push(c.r * (1 + 0.07 * n + w), c.g * (1 + 0.065 * n), c.b * (1 + 0.06 * n - w), fade(rings[r]));
    }
    for (let r = 0; r < rings.length - 1; r++) for (let k = 0; k < seg; k++) { const a = r * seg + k, b = r * seg + ((k + 1) % seg), a2 = a + seg, b2 = b + seg; idx.push(a, b, a2, b, b2, a2); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4)); geo.setIndex(idx); geo.computeVertexNormals();
    for (let i = 0; i < geo.attributes.normal.count; i++) geo.attributes.normal.setXYZ(i, 0, 1, 0);
    const m = new THREE.Mesh(geo, vm('asphalt', { transparent: true })); m.renderOrder = -1; g.add(m); return g;
  }

  // area(poly, kind, opts): flat area just above the ground. kinds: plaza, parking, lawn, water, gravel, pavers, sidewalk.
  const AREA = { plaza: ['pavers', '#c4b49a'], parking: ['asphalt', '#7b7973'], lawn: ['grass', '#7b8d53'], water: ['water', '#58777d'], gravel: ['gravel', '#a39a88'], pavers: ['pavers', '#b39b82'], sidewalk: ['sidewalk', '#bdb5a3'], asphalt: ['asphalt', '#7b7973'], grass: ['grass', '#7b8d53'] };
  function area(poly, kind = 'plaza', opts = {}) {
    const g = group(), A = new GeoAcc(), [mk, dc] = AREA[kind] || AREA.plaza, y = H(opts.y, -2.3);
    A.cap(vm(mk), poly, y, opts.color || dc);
    AREAS.push({ ...bboxOf(poly), water: kind === 'water' });
    if (kind === 'parking') stallCars(poly, y + 0.03, opts.cars ?? CFG.cars, opts.era);
    if (kind === 'parking' && !low && opts.stripes !== false) {                     // stall stripes: 9 ft stalls, 18 ft deep, 24 ft aisles
      let best = 0, ux = 1, uz = 0;
      for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > best) { best = L; ux = (b[0] - a[0]) / L; uz = (b[1] - a[1]) / L; } }
      const vx = -uz, vz = ux; let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
      for (const [x, z] of poly) { const u = x * ux + z * uz, v = x * vx + z * vz; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
      const pm = vm('paint', { offset: -1 }), W = 0.4, Pt = (u, v) => [u * ux + v * vx, u * uz + v * vz];
      for (let vb = v0 + 6; vb + 60 <= v1 + 1; vb += 60) for (const [va, vb2] of [[vb, vb + 18], [vb + 42, vb + 60]])
        for (let u = u0 + 6; u <= u1 - 6; u += 9) {
          const a = Pt(u, va), b = Pt(u, vb2); if (!insidePoly(poly, a[0], a[1]) || !insidePoly(poly, b[0], b[1])) continue;
          const q = [[a[0] - ux * W / 2, a[1] - uz * W / 2], [a[0] + ux * W / 2, a[1] + uz * W / 2], [b[0] + ux * W / 2, b[1] + uz * W / 2], [b[0] - ux * W / 2, b[1] - uz * W / 2]];
          A.cap(pm, q, y + 0.05, '#ddd5c0');
        }
    }
    A.flush(g); return g;
  }

  // road(points, width, opts): asphalt with lane lines, curbs and sidewalks. opts { sidewalk: 10, lanes, y, color, lines }.
  function road(points, width = 40, opts = {}) {
    const g = group(), A = new GeoAcc(), F = frames(points), y = H(opts.y, -2.0), w = width / 2, sw = opts.sidewalk ?? 10;
    ROADS.push({ pts: points, hw: w + Math.max(0, sw) });
    A.sweep(vm('asphalt'), F, () => [[-w, y], [w, y]], opts.color || '#77756f');
    if (sw > 0) for (const sg of [1, -1]) {
      const prof = sg > 0 ? [[w, y], [w, y + 0.5], [w + sw, y + 0.5], [w + sw, y - 0.4]] : [[-w - sw, y - 0.4], [-w - sw, y + 0.5], [-w, y + 0.5], [-w, y]];
      A.sweep(vm('sidewalk'), F, () => prof, opts.sidewalkColor || '#bdb5a3');
    }
    const lanes = opts.lanes ?? Math.max(2, Math.round(width / 12));
    if (!low && opts.lines !== false && lanes >= 2) {
      const pm = vm('paint', { offset: -1 }), yl = y + 0.06, P = polyline(points);
      const line = (d, s0, s1, col, lw = 0.4) => {
        for (let s = s0; s < s1; s += 40) {
          const a = P.at(s), b = P.at(Math.min(s1, s + 40));
          const q = [[a.x + a.nx * (d - lw / 2), a.z + a.nz * (d - lw / 2)], [b.x + b.nx * (d - lw / 2), b.z + b.nz * (d - lw / 2)], [b.x + b.nx * (d + lw / 2), b.z + b.nz * (d + lw / 2)], [a.x + a.nx * (d + lw / 2), a.z + a.nz * (d + lw / 2)]];
          A.cap(pm, q, yl, col);
        }
      };
      const lw = width / lanes;
      for (let k = 1; k < lanes; k++) {
        const d = -w + k * lw;
        if (lanes % 2 === 0 && k === lanes / 2 && !opts.oneWay) { line(d - 0.4, 0, P.total, '#c9ab55', 0.35); line(d + 0.4, 0, P.total, '#c9ab55', 0.35); }
        else for (let s = 0; s < P.total; s += 40) line(d, s, Math.min(P.total, s + 10), '#e2dac6');
      }
    }
    const tr = opts.traffic ?? CFG.traffic;
    if (!low && tr > 0) {                                           // cars in the lanes, both directions unless oneWay
      const P = polyline(points), R = rng(hashPoly(points) + 31), lw = width / lanes;
      for (let k = 0; k < lanes; k++) {
        const d = -w + (k + 0.5) * lw, back = !opts.oneWay && k < lanes / 2;
        for (let s = 18; s < P.total - 18; s += 34) if (R() < tr) { const f = P.at(s + (R() - 0.5) * 10); pushCar(f.x + f.nx * d, y + 0.02, f.z + f.nz * d, Math.atan2(f.dx, f.dz) + (back ? Math.PI : 0), opts.era, R); }
      }
    }
    A.flush(g); return g;
  }

  // building(poly, height, opts) and buildings(list). opts { mat, style, era, color, roof: 'flat'|'gable'|'hip', roofColor,
  // roofMat, pitch, base: { mat, height, color }, floor, tiers, tank, y, seed }. With neither mat nor style, the wall
  // treatment is chosen by size and height (seeded by the footprint); the footprint, height and roof shape stay as given.
  function resolveStyle(o, poly, height) {
    const B = obb(poly), area = Math.abs(polyArea(poly)), minSide = Math.min(B.u1 - B.u0, B.v1 - B.v0);
    const R = rng((hashPoly(poly) ^ ((o.seed ?? 0) * 7919)) + 17), pick = (a) => a[Math.floor(R() * a.length)];
    const era = o.era ?? CFG.era, old = era != null && era < 1940, mid = era != null && era >= 1940 && era < 1976;
    let st = o.style; const auto = !st;
    if (auto) {                                                    // default: choose by size and height
      if (height >= 110) st = R() < 0.72 ? 'office' : R() < 0.5 ? 'hotel' : 'apartment';
      else if (height < 34 && area > 15000) st = pick(['warehouse', 'industrial', 'retail']);
      else if (height < 46 && area < 7000) st = 'apartment';
      else { const r = R(); st = r < 0.5 ? 'apartment' : r < 0.85 ? 'office' : 'civic'; }
    }
    const S = { style: st, auto, era, old, R, pick, B, area, minSide, roof: o.roof || 'flat', parts: true, cornice: false, base: null };
    const glassy = () => (old ? 'stoneWindows' : mid ? (R() < 0.7 ? 'ribbonWindows' : 'stoneWindows') : (() => { const r = R(); return r < 0.55 ? 'curtainWall' : r < 0.78 ? 'stoneWindows' : 'ribbonWindows'; })());
    const store = (p) => !low && height >= 30 && R() < p ? { mat: 'storefront', height: 16, color: pick(PAL.store) } : null;
    switch (st) {
      case 'office': S.wall = glassy(); S.cornice = old; S.base = old ? { mat: 'stone', height: 18, color: pick(PAL.stone) } : store(0.55); S.tall = height > 150; break;
      case 'hotel': S.wall = old ? pick(['stoneWindows', 'brickWindows']) : mid ? 'ribbonWindows' : R() < 0.4 ? 'curtainWall' : 'stoneWindows'; S.cornice = old; S.base = store(0.8); S.tall = height > 150; break;
      case 'apartment': S.wall = old ? (R() < 0.75 ? 'brickWindows' : 'stoneWindows') : mid ? (R() < 0.6 ? 'brickWindows' : 'ribbonWindows') : (R() < 0.45 ? 'brickWindows' : 'stoneWindows');
        S.cornice = old; S.base = store(old ? 0.45 : 0.3); S.tank = !!o.tank; break;
      case 'rowhouse': S.wall = R() < 0.7 ? 'brickWindows' : 'stoneWindows'; S.cornice = era == null || era < 1960; S.split = true; break;
      case 'house': S.wall = R() < 0.6 ? 'stoneWindows' : 'brickWindows'; S.roof = o.roof || (auto ? 'flat' : R() < 0.65 ? 'gable' : 'hip'); S.roofMat = 'shingle'; S.pitch = 0.5 + 0.25 * R(); S.chimney = true; break;
      case 'warehouse': S.wall = 'blockWall'; S.skylights = true; break;
      case 'industrial': S.wall = 'metalWall'; S.skylights = R() < 0.5; S.stack = R() < 0.3; S.duct = true; break;
      case 'retail': S.wall = pick(['stucco', 'precast', 'stucco']); S.base = { mat: 'storefront', height: Math.min(16, height - 2), color: pick(PAL.store) }; S.skylights = true; break;
      case 'garage': S.wall = 'parkingDeck'; S.roofCars = true; S.roofColor = '#7d7b75'; break;
      case 'civic': S.wall = 'stoneWindows'; S.base = { mat: 'stone', height: 14, color: pick(PAL.stone) }; S.cornice = era == null || era < 1976; break;
      case 'church': S.wall = pick(['stone', 'brick']); S.roof = o.roof || 'gable'; S.pitch = 0.85; S.roofMat = 'shingle'; S.roofColor = pick(['#7d8082', '#857f77', '#777d7a']); S.tower = !auto; S.parts = false; break;
      default: S.wall = 'stoneWindows';
    }
    // colours by wall kind
    const palOf = { brickWindows: PAL.brick, stoneWindows: st === 'civic' ? PAL.stone : [...PAL.stone, ...PAL.paint, ...PAL.concrete], curtainWall: PAL.glass, ribbonWindows: [...PAL.concrete, ...PAL.paint],
      parkingDeck: PAL.concrete, metalWall: PAL.metal, blockWall: [...PAL.brick, ...PAL.paint, ...PAL.concrete], stucco: PAL.paint, precast: PAL.stone, stone: PAL.stone, brick: PAL.brick };
    if (o.mat) S.wall = o.mat;
    S.color = o.color || pick(palOf[S.wall] || PAL.paint);
    S.roofColor = o.roofColor || S.roofColor || (S.roof === 'flat' ? pick(PAL.roof) : pick(PAL.shingle));
    if (o.roofMat) S.roofMat = o.roofMat;
    if (o.pitch != null) S.pitch = o.pitch;
    if (o.base !== undefined) S.base = o.base;
    S.floor = o.floor;
    if (auto) { S.cornice = false; S.split = false; S.tower = false; S.tank = false; }           // defaults keep the given geometry
    if (!auto && S.tall && S.minSide > 70 && !o.tiers) S.tiers = [[Math.min(0.18, 48 / height), 0], [1, Math.min(18, S.minSide * 0.14)]];
    if (S.tall) S.mech = true;
    if (o.tiers) S.tiers = o.tiers;
    if (low && auto && !o.mat) S.wall = 'windows';                // defaults on phones: the same material as before
    if (low) { S.cornice = false; S.split = false; S.tank = false; if (o.base === undefined) S.base = null; }
    return S;
  }
  const wallMat = (kind, floor) => {
    const k = low && LOWMAP[kind] ? LOWMAP[kind] : kind;
    return vm(k, k === 'windows' ? { floor: floor ?? 12 } : KINDS[k] && KINDS[k].floors && floor ? { floor } : {});
  };
  // Horizontal band around a footprint (cornice, ledge): out = projection (ft), from y0 to y1.
  function ledge(A, m, poly, y0, y1, out, col) {
    const outer = insetPoly(poly, -out); A.walls(m, outer, y0, y1, col);
    for (let i = 0; i < poly.length; i++) {
      const j = (i + 1) % poly.length, a = poly[i], b = poly[j], c = outer[j], d = outer[i];
      for (const y of [y0, y1]) A.quad(m, [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], [a[0], a[1]], [b[0], b[1]], [c[0], c[1]], [d[0], d[1]], col);
    }
  }
  function addBuilding(A, units, poly, height, o = {}) {
    if (!poly || poly.length < 3 || !(height > 0)) return;
    const S = o._raw || (o.mat && !o.style) ? null : resolveStyle(o, poly, height);
    if (S && S.split) { const B = S.B; if (Math.abs(polyArea(poly)) / ((B.u1 - B.u0) * (B.v1 - B.v0)) > 0.85 && B.u1 - B.u0 > 50 && B.v1 - B.v0 > 28 && !o._far) return rowhouses(A, units, poly, height, o, S); }
    const R = rng(o.seed ?? Math.round(Math.abs(poly[0][0] * 31 + poly[0][1] * 17)) + 1), R2 = rng(hashPoly(poly) + 991);
    const y0 = H(o.y, -3), kind = S ? S.wall : o.mat || 'windows';
    const col = S ? S.color : o.color || (kind === 'brick' ? ['#9a5c44', '#8d5a47', '#a66a50', '#84584a'][Math.floor(R() * 4)] : ENV_PALETTE[Math.floor(R() * ENV_PALETTE.length)]);
    const floor = S ? S.floor : o.floor, wm = wallMat(kind, floor), top = y0 + height, roof = S ? S.roof : o.roof || 'flat';
    const real = !!S || kind === 'windows' || o._house;            // a real building (not an arena or a tower drawn with building())
    const baseOpt = S ? S.base : o.base;
    BLD.push(bboxOf(poly, top));
    let y1 = y0;
    if (baseOpt) {
      const b = typeof baseOpt === 'number' ? { height: baseOpt } : baseOpt, bh = Math.min(height - 2, b.height ?? 16), bm = b.mat || 'stone';
      A.walls(bm === 'storefront' ? wallMat('storefront', Math.round(bh) === 16 ? undefined : Math.max(8, Math.round(bh))) : vm(low && LOWMAP[bm] ? LOWMAP[bm] : bm), poly, y0, y0 + bh, b.color || '#b3a68e'); y1 = y0 + bh;
    }
    if (roof === 'flat') {
      const para = low ? 0 : o._house ? 2 : 3.5, rc = o.roofColor || (S ? S.roofColor : real ? PAL.roof[Math.floor(R2() * PAL.roof.length)] : '#a39d8f'), rm = vm(o.roofMat || 'concrete');
      // tiers: [[fraction of height, inset ft], ...] from the ground up
      const segs = []; let f0 = 0; const T = S && S.tiers;
      if (T && T.length) { for (const [f, ins] of T) { const f1 = clamp(f, f0, 1); if (f1 > f0) segs.push({ p: ins ? insetPoly(poly, ins) : poly, a: y0 + f0 * height, b: y0 + f1 * height }); f0 = f1; } if (f0 < 1) segs.push({ p: segs.length ? segs[segs.length - 1].p : poly, a: y0 + f0 * height, b: top }); }
      else segs.push({ p: poly, a: y0, b: top });
      segs.forEach((sg, i) => {
        const last = i === segs.length - 1, pp = sg.p;
        A.walls(wm, pp, Math.max(sg.a, i === 0 ? y1 : sg.a), sg.b + (last ? para : 0), col, y0);
        A.cap(rm, pp, sg.b, rc);
        if (S && S.cornice && last && !o._far) ledge(A, rm, pp, sg.b + para - 2.2, sg.b + para - 0.2, 1.3, mixHex(col, '#e6dcc4', 0.5));
        else if (o._cornice && last) ledge(A, rm, pp, sg.b + para - 1.8, sg.b + para, 1.1, o._cornice);
        if (!last && !low) ledge(A, rm, pp, sg.b - 0.6, sg.b + 2.8, 0.01, rc);                 // terrace parapet
      });
      const pTop = segs[segs.length - 1].p;
      if (para) {
        const inn = insetPoly(pTop, 1.2);
        A.walls(rm, inn, top, top + para, rc);
        for (let i = 0; i < pTop.length; i++) { const j = (i + 1) % pTop.length, a = pTop[i], b = pTop[j], c = inn[j], d = inn[i]; A.quad(rm, [a[0], top + para, a[1]], [b[0], top + para, b[1]], [c[0], top + para, c[1]], [d[0], top + para, d[1]], [a[0], a[1]], [b[0], b[1]], [c[0], c[1]], [d[0], d[1]], rc); }
        // rooftop units (instanced): one per ~3,500 sq ft, up to 4
        const inn2 = insetPoly(pTop, 8), n = clamp(Math.round(Math.abs(polyArea(pTop)) / 3500), 1, 4);
        let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity; for (const [x, z] of inn2) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z); }
        if (!(o._house && S == null)) for (let k = 0, tries = 0; k < n && tries < 20; tries++) {
          const x = minX + (maxX - minX) * R(), z = minZ + (maxZ - minZ) * R(); if (!insidePoly(inn2, x, z)) continue;
          const sx = 6 + 8 * R(), sy = 4 + 4 * R(), sz = 6 + 6 * R(); boxAt(units, x, top + sy / 2, z, Math.cos(R() * 6.28), 0, Math.sin(R() * 6.28), sx, sy, sz, ['#a09d93', '#8f8e88', '#b1aca0'][k % 3]); k++;
        }
        if (real && !o._far && (!S || S.parts)) roofParts(A, units, pTop, inn2, top, height, S, col, rc, rm, R2);
      }
      return;
    }
    // gable / hip: built over the footprint's oriented bounding rectangle (long side = ridge)
    A.walls(wm, poly, y1, top, col, y0);
    let { ux, uz, vx, vz, u0, u1, v0, v1 } = obb(poly);
    const ov = 1.5; u0 -= ov; u1 += ov; v0 -= ov; v1 += ov;
    const pitch = S && S.pitch != null ? S.pitch : o.pitch ?? 0.6, rmK = (S && S.roofMat) || o.roofMat || 'tile';
    const half = (v1 - v0) / 2, vm0 = (v0 + v1) / 2, rise = half * pitch, hip = roof === 'hip' ? Math.min(half, (u1 - u0) / 2) : 0;
    const P = (u, v, y) => [u * ux + v * vx, y, u * uz + v * vz], rc = o.roofColor || (S ? S.roofColor : '#8c5a45'), rm = vm(low && LOWMAP[rmK] ? LOWMAP[rmK] : rmK), ye = top - 0.8;
    const slope = Math.hypot(half, rise);
    // two roof planes: uv u along the ridge, v up the slope
    A.quad(rm, P(u0, v0, ye), P(u1, v0, ye), P(u1 - hip, vm0, ye + rise), P(u0 + hip, vm0, ye + rise), [u0, 0], [u1, 0], [u1 - hip, slope], [u0 + hip, slope], rc);
    A.quad(rm, P(u1, v1, ye), P(u0, v1, ye), P(u0 + hip, vm0, ye + rise), P(u1 - hip, vm0, ye + rise), [u1, 0], [u0, 0], [u0 + hip, slope], [u1 - hip, slope], rc);
    if (hip) { A.tri(rm, P(u0, v1, ye), P(u0, v0, ye), P(u0 + hip, vm0, ye + rise), [v1, 0], [v0, 0], [vm0, slope], rc); A.tri(rm, P(u1, v0, ye), P(u1, v1, ye), P(u1 - hip, vm0, ye + rise), [v0, 0], [v1, 0], [vm0, slope], rc); }
    else for (const u of [u0 + ov, u1 - ov]) A.tri(wm, P(u, v0 + ov, ye), P(u, v1 - ov, ye), P(u, vm0, ye + rise), [v0, ye - y0], [v1, ye - y0], [vm0, ye + rise - y0], col);
    if (S && S.chimney && !low && !o._far) { const u = u0 + (u1 - u0) * (0.25 + 0.5 * R2()), v = vm0 + half * 0.35; const p = P(u, v, 0); boxAt(units, p[0], ye + rise * 0.65 + 2.5, p[2], ux, 0, uz, 2.6, rise * 0.7 + 5, 3.2, mixHex(col, '#7a5a48', 0.5)); }
    if (S && S.tower) {                                            // church: square tower with a steep spire at one end
      const sd = clamp(half * 0.9, 12, 26), c = P(u0 - 3 + sd / 2, vm0, 0), tp = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [c[0] + (a * ux + b * vx) * sd / 2, c[2] + (a * uz + b * vz) * sd / 2]);
      addBuilding(A, units, tp, height + rise + sd * 1.4, { _raw: true, mat: kind, color: col, roof: 'hip', pitch: 3.2, roofMat: rmK, roofColor: rc, y: o.y });
    }
  }
  // Extra roof parts on real buildings ('high' only): stair and elevator bulkheads, skylights, a duct, a stack, a water tank, a mechanical top.
  function roofParts(A, units, pTop, inn2, top, height, S, col, rc, rm, R) {
    const B = obb(pTop), cu = (B.u0 + B.u1) / 2, cv = (B.v0 + B.v1) / 2, L = B.u1 - B.u0, Wd = B.v1 - B.v0, area = Math.abs(polyArea(pTop));
    const at = (u, v) => [u * B.ux + v * B.vx, u * B.uz + v * B.vz], ok = (q) => insidePoly(inn2, q[0], q[1]);
    const dark = mixHex(col, '#77736b', 0.55);
    if (area > 1800 && height > 22) { const q = at(cu + L * (R() < 0.5 ? -0.28 : 0.28), cv + Wd * 0.2 * (R() - 0.5)); if (ok(q)) boxAt(units, q[0], top + 5, q[1], B.ux, 0, B.uz, 9, 10, 13, dark); }
    if (height > 70) { const q = at(cu + L * 0.08, cv - Wd * 0.12); if (ok(q)) boxAt(units, q[0], top + 7.5, q[1], B.ux, 0, B.uz, 14, 15, 20, dark); }
    if (S && S.mech && Wd > 40) { const ins = insetPoly(pTop, Math.max(10, Wd * 0.22)); if (Math.abs(polyArea(ins)) > 600) { A.walls(rm, ins, top, top + 16, mixHex(rc, '#8c887e', 0.5)); A.cap(rm, ins, top + 16, '#8e8a82'); } }
    const sky = S ? S.skylights : height < 40 && area > 9000;
    if (sky && area > 6000 && L > 60) { const n = clamp(Math.round(L / 40), 2, 8); for (let k = 0; k < n; k++) for (const dv of Wd > 90 ? [-0.22, 0.22] : [0]) { const q = at(B.u0 + (L * (k + 0.5)) / n, cv + Wd * dv); if (ok(q)) boxAt(units, q[0], top + 1, q[1], B.vx, 0, B.vz, 8, 1.6, Math.min(24, Wd * 0.3), '#59636a'); } }
    if ((S ? S.duct : area > 5000) && R() < 0.65 && L > 50) { const q = at(cu, cv + Wd * 0.3 * (R() - 0.5)); if (ok(q)) boxAt(units, q[0], top + 2.2, q[1], B.ux, 0, B.uz, 2.4, 2.4, L * 0.45, '#9a978e'); }
    if (S && S.stack) { const q = at(B.u0 + L * 0.2, cv); if (ok(q)) boxAt(units, q[0], top + 15, q[1], 1, 0, 0, 4.5, 30, 4.5, '#7d776c'); }
    if (S && S.tank) { const q = at(cu - L * 0.15, cv); if (ok(q)) { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) boxAt(units, q[0] + a * 4, top + 5.5, q[1] + b * 4, 0, 1, 0, 0.8, 0.8, 11, '#55524c'); TANKS.push([q[0], top + 11, q[1]]); } }
    if (S && S.roofCars) stallCars(insetPoly(pTop, 6), top + 0.05, CFG.roofCars ?? 0.35, S.era);
  }
  // rowhouse: splits a long, roughly rectangular footprint into houses 16 to 24 ft wide with their own colour, cornice and height step.
  function rowhouses(A, units, poly, height, o, S) {
    const { ux, uz, vx, vz, u0, u1, v0, v1 } = S.B, R = rng(hashPoly(poly) + 5), P = (u, v) => [u * ux + v * vx, u * uz + v * vz];
    let u = u0;
    while (u < u1 - 1) {
      let w = 16 + 8 * R(); if (u1 - u < w + 14) w = u1 - u;
      const sub = [P(u, v0), P(u + w, v0), P(u + w, v1), P(u, v1)], brick = R() < 0.72;
      const hh = Math.max(14, height + (R() < 0.45 ? 0 : [-3, 2.5, 4, 6][Math.floor(R() * 4)]));
      const c = o.color && R() < 0.5 ? o.color : (brick ? PAL.brick : PAL.paint)[Math.floor(R() * (brick ? PAL.brick : PAL.paint).length)];
      addBuilding(A, units, sub, hh, { _raw: true, _house: true, mat: o.mat || (brick ? 'brickWindows' : 'stoneWindows'), color: c, y: o.y, floor: o.floor, base: o.base, roof: 'flat',
        roofColor: o.roofColor || PAL.roof[Math.floor(R() * PAL.roof.length)], _cornice: S.cornice ? (R() < 0.5 ? mixHex(c, '#e8dfc8', 0.6) : mixHex(c, '#4e4a44', 0.45)) : null, seed: Math.floor(R() * 1e6) });
      if (R() < 0.5 && !low) { const q = P(u + w * 0.5, v1 - 6); boxAt(units, q[0], H(o.y, -3) + hh + 3, q[1], ux, 0, uz, 2.4, 6, 3, mixHex(c, '#6b5547', 0.5)); }   // chimney
      u += w;
    }
  }
  function buildings(list) {
    const g = group(), A = new GeoAcc(), units = [];
    for (const it of list) { if (Array.isArray(it)) addBuilding(A, units, it[0], it[1], it[2] || {}); else addBuilding(A, units, it.poly, it.height, it); }
    A.flush(g); const u = !low && inst(units, 'steel'); if (u) g.add(u); flushTanks(g); return g;
  }
  const building = (poly, height, opts = {}) => buildings([[poly, height, opts]]);

  // Shared deck for viaducts, rail viaducts and bridges: slab with a surface on top and parapets.
  function deck(A, F, hy, w, o) {
    const cm = vm('concrete'), cc = o.deckColor || '#b3a994', t = o.thickness ?? 5, pw = o.parapet ?? 3.4;
    A.sweep(vm(o.surface || 'asphalt'), F, (i) => [[-w, hy(i)], [w, hy(i)]], o.surfaceColor || '#77756f');
    A.sweep(cm, F, (i) => [[w, hy(i)], [w, hy(i) + pw], [w + 1, hy(i) + pw], [w + 1, hy(i) - t], [-w - 1, hy(i) - t], [-w - 1, hy(i) + pw], [-w, hy(i) + pw], [-w, hy(i)]], cc);
  }
  function piers(list, P, total, spacing, hAt, w, col, o = {}) {
    const ss = o.at || []; if (!o.at) for (let s = spacing / 2; s < total; s += spacing) ss.push(s);
    for (const s of ss) {
      const f = P.at(s), top = hAt(s) - (o.t ?? 5); if (top < -1) continue;
      const n = o.cols ?? (w > 30 ? 2 : 1);
      for (let k = 0; k < n; k++) { const d = n === 1 ? 0 : (k / (n - 1) - 0.5) * (w * 1.2); boxAt(list, f.x + f.nx * d, (top - 3) / 2, f.z + f.nz * d, f.dx, 0, f.dz, o.size ?? 5, top + 3, o.size ?? 5, col); }
      boxAt(list, f.x, top - 2, f.z, f.dx, 0, f.dz, w * 2 + 2, 4, 6, col);     // cap beam (local x runs across the path)
    }
  }

  // rail(points, opts): ballast, ties, rails. opts { tracks: 2, elevated: height of a steel viaduct, color, y }.
  function rail(points, opts = {}) {
    const g = group(), A = new GeoAcc(), tracks = opts.tracks ?? 2, el = opts.elevated || 0, P = polyline(points), F = frames(densify(points, 25));
    const w = (tracks * 13 + 4) / 2, base = H(opts.y, -3) + (el || 0), steel = [], ties = [], conc = [];
    if (el) {
      deck(A, F, () => base, w, { surface: 'gravel', surfaceColor: '#8c8476', deckColor: opts.color || '#5f6058', thickness: 6, parapet: 3 });
      for (let s = 20; s < P.total; s += 60) {
        const f = P.at(s);
        for (const sg of [-1, 1]) boxAt(steel, f.x + f.nx * sg * (w - 1), (base - 6 + H(opts.y, -3)) / 2, f.z + f.nz * sg * (w - 1), 0, 1, 0, 2.2, 2.2, base - 6 - H(opts.y, -3), opts.color || '#5f6058');
        boxAt(steel, f.x, base - 7, f.z, f.dx, 0, f.dz, 2 * w + 2, 2.5, 2.5, opts.color || '#5f6058');
      }
    } else A.sweep(vm('gravel'), F, () => [[-w - 3, base], [-w, base + 1.5], [w, base + 1.5], [w + 3, base]], '#8c8476');
    const ty = base + (el ? 0 : 1.5);
    for (let k = 0; k < tracks; k++) {
      const d = (k - (tracks - 1) / 2) * 13;
      if (!low) for (let s = 1; s < P.total; s += 2.8) { const f = P.at(s); if (Math.hypot(f.x, f.z) > (opts.tiesWithin ?? 1600)) continue; boxAt(ties, f.x + f.nx * d, ty + 0.35, f.z + f.nz * d, f.dx, 0, f.dz, 8.5, 0.7, 0.8, '#5e5244'); }
      for (const gsg of [-1, 1]) {
        const off = d + gsg * 2.35;
        for (let i = 0; i < F.length - 1; i++) { const a = F[i], b = F[i + 1]; boxBetween(steel, [a.x + a.nx * a.mit * off, ty + 0.95, a.z + a.nz * a.mit * off], [b.x + b.nx * b.mit * off, ty + 0.95, b.z + b.nz * b.mit * off], 0.3, 0.5, '#4d4a44', 0.1); }
      }
    }
    A.flush(g); for (const m of [inst(steel, 'steel'), inst(ties, 'wood'), inst(conc, 'concrete')]) if (m) g.add(m); return g;
  }

  // viaduct(points, width, height, opts): elevated road deck on piers; height may be a function of the distance s along the path.
  function viaduct(points, width = 40, height = 30, opts = {}) {
    const g = group(), A = new GeoAcc(), hf = typeof height === 'function' ? height : () => height, y0 = H(opts.y, -3);
    const pts = densify(points, 20), F = frames(pts), w = width / 2, P = polyline(points), hAt = (s) => y0 + hf(s);
    deck(A, F, (i) => hAt(F[i].s), w, opts);
    if (!low && opts.lines !== false) {
      const lanes = opts.lanes ?? Math.max(2, Math.round(width / 12)), pm = vm('paint', { offset: -1 });
      for (let k = 1; k < lanes; k++) { const d = -w + (k * width) / lanes; for (let s = 0; s < P.total; s += 40) { const s1 = Math.min(P.total, s + 10), a = P.at(s), b = P.at(s1); A.quad(pm, [a.x + a.nx * (d - 0.2), hAt(s) + 0.06, a.z + a.nz * (d - 0.2)], [b.x + b.nx * (d - 0.2), hAt(s1) + 0.06, b.z + b.nz * (d - 0.2)], [b.x + b.nx * (d + 0.2), hAt(s1) + 0.06, b.z + b.nz * (d + 0.2)], [a.x + a.nx * (d + 0.2), hAt(s) + 0.06, a.z + a.nz * (d + 0.2)], [0, 0], [1, 0], [1, 1], [0, 1], '#e2dac6'); } }
    }
    const list = []; piers(list, P, P.total, opts.spacing ?? 90, (s) => hAt(s) - y0 > 7 ? hAt(s) : -99, w, opts.color || '#b3a994');
    A.flush(g); const pm2 = inst(list, 'concrete'); if (pm2) g.add(pm2); return g;
  }

  // bridge(points, opts): opts { type: 'arch'|'truss'|'suspension'|'beam', width: 60, height: 40 (deck), color, rise, y }.
  function bridge(points, opts = {}) {
    const g = group(), A = new GeoAcc(), type = opts.type || 'beam', W = opts.width ?? 60, w = W / 2, y0 = H(opts.y, -3), dy = y0 + (opts.height ?? 40);
    const P = polyline(points), L = P.total, F = frames(densify(points, 10)), col = opts.color || '#6f7469', steel = [], conc = [];
    deck(A, F, () => dy, w, { ...opts, parapet: 3, thickness: type === 'beam' ? 8 : 5 });
    const Q = (s, d, y) => { const f = P.at(clamp(s, 0, L)); return [f.x + f.nx * d, y, f.z + f.nz * d]; };
    const bar = (a, b, t, c = col) => boxBetween(steel, a, b, t, t, c);
    if (type === 'beam') piers(conc, P, L, opts.spacing ?? 160, () => dy, w, '#b3a994', { t: 8, size: 8 });
    if (type === 'arch') {
      const rise = opts.rise ?? clamp(L * 0.2, 40, 260), n = 40, Y = (s) => dy + rise * 4 * (s / L) * (1 - s / L);
      for (const sg of [-1, 1]) {
        const d = sg * (w + 1.5);
        for (let k = 0; k < n; k++) bar(Q((k / n) * L, d, Y((k / n) * L)), Q(((k + 1) / n) * L, d, Y(((k + 1) / n) * L)), 5);
        for (let s = 20; s < L - 10; s += 20) if (Y(s) - dy > 4) bar(Q(s, d, dy + 2), Q(s, d, Y(s)), 0.6);
      }
      for (let s = 40; s < L - 30; s += 50) if (Y(s) - dy > 26) bar(Q(s, -w - 1.5, Y(s)), Q(s, w + 1.5, Y(s)), 2);
      piers(conc, P, L, L, () => dy, w, '#b3a994', { t: 5, size: 10, at: [6, L - 6] });
    }
    if (type === 'truss') {
      const T = opts.trussHeight ?? 26, panel = T, n = Math.max(2, Math.round(L / panel));
      for (const sg of [-1, 1]) {
        const d = sg * (w + 1.5);
        for (let k = 0; k < n; k++) {
          const sa = (k / n) * L, sb = ((k + 1) / n) * L, topA = k === 0 ? dy : dy + T, topB = k === n - 1 ? dy : dy + T;
          bar(Q(sa, d, dy), Q(sb, d, dy), 1.6); bar(Q(sa, d, topA), Q(sb, d, topB), 1.6);
          if (k > 0) bar(Q(sa, d, dy), Q(sa, d, dy + T), 1);
          bar(k < n / 2 ? Q(sa, d, topA) : Q(sa, d, dy), k < n / 2 ? Q(sb, d, dy) : Q(sb, d, topB), 0.9);
        }
      }
      for (let k = 1; k < n; k++) bar(Q((k / n) * L, -w - 1.5, dy + T), Q((k / n) * L, w + 1.5, dy + T), 0.8);
      piers(conc, P, L, Math.min(L, opts.spacing ?? 220), () => dy, w, '#b3a994', { t: 5, size: 8 });
    }
    if (type === 'suspension') {
      const s1 = L * 0.2, s2 = L * 0.8, span = s2 - s1, Ht = opts.towerHeight ?? Math.max(40, span / 9 + 12), top = dy + Ht, lowY = dy + 8;
      for (const s of [s1, s2]) {
        for (const sg of [-1, 1]) boxBetween(conc, Q(s, sg * (w + 4), y0), Q(s, sg * (w + 4), top + 4), 7, 7, opts.towerColor || col);
        for (const yy of [dy - 6, top - 10, (dy + top) / 2]) boxBetween(conc, Q(s, -w - 4, yy), Q(s, w + 4, yy), 4, 5, opts.towerColor || col);
      }
      const cy = (s) => (s < s1 ? dy + 2 + (top - dy - 2) * (s / s1) : s > s2 ? top - (top - dy - 2) * ((s - s2) / (L - s2)) : lowY + (top - lowY) * Math.pow((s - (s1 + s2) / 2) / (span / 2), 2));
      for (const sg of [-1, 1]) {
        const d = sg * (w + 4); let prev = null;
        for (let s = 0; s <= L + 0.01; s += L / 60) { const p = Q(s, d, cy(s)); if (prev) bar(prev, p, 1.6); prev = p; }
        for (let s = 25; s < L - 10; s += 25) if (cy(s) - dy > 4 && Math.abs(s - s1) > 6 && Math.abs(s - s2) > 6) bar(Q(s, d, dy + 3), Q(s, d, cy(s)), 0.45);
      }
    }
    A.flush(g); for (const m of [inst(steel, 'steel'), inst(conc, 'concrete')]) if (m) g.add(m); return g;
  }

  // trees(points, opts): instanced trees, opts { kind: 'deciduous'|'palm', size (ft), seed, y, color }. Not on phones.
  function trees(points, opts = {}) {
    const g = group(); if (low || !points.length) return g;
    const palm = opts.kind === 'palm', con = opts.kind === 'conifer', R = rng(opts.seed ?? 4242 + points.length), y0 = H(opts.y, -3), Hs = opts.size ?? (palm ? 42 : con ? 40 : 32);
    const [s0, s1] = opts.sizeRange || [0.75, 1.25];
    const trunkG = proto('trunk' + palm, () => { const c = ungroup(new THREE.CylinderGeometry(palm ? 0.35 : 0.45, palm ? 0.55 : 0.75, 1, 6)); c.translate(0, 0.5, 0); return c; });
    const crownG = proto('crown' + palm + con, () => {
      if (con) { const c = ungroup(new THREE.ConeGeometry(1, 1, 7)); c.translate(0, 0.5, 0); return c; }
      if (!palm) return ungroup(new THREE.IcosahedronGeometry(1, 1));
      const pos = [];                                       // 8 drooping fronds
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), px = -s * 0.16, pz = c * 0.16;
        const r1 = [c * 0.55, 0.12, s * 0.55], r2 = [c * 1, -0.35, s * 1];
        pos.push(0, 0, 0, r1[0] + px, r1[1], r1[2] + pz, r1[0] - px, r1[1], r1[2] - pz, r1[0] + px, r1[1], r1[2] + pz, r2[0], r2[1], r2[2], r1[0] - px, r1[1], r1[2] - pz); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals(); return geo;
    });
    const T = new THREE.Object3D(), tl = [], cl = [], greens = opts.color ? [opts.color] : palm ? ['#6e7d47', '#62733f', '#7a8650'] : con ? ['#4c5f42', '#56684a', '#46573e', '#5d6c4c'] : ['#5f7444', '#6b7b49', '#56693f', '#748350', '#667a45'];
    for (const [x, z] of points) {
      const h = Hs * (s0 + (s1 - s0) * R()), rot = R() * Math.PI * 2, skip = fieldPoly && y0 < 3 && insidePoly(fieldPoly, x, z);   // no ground-level tree on the playing field
      T.position.set(x, y0, z); T.rotation.set(0, rot, 0);
      T.scale.set(h * (palm ? 0.022 : 0.025), palm ? h * 0.96 : h * 0.5, h * (palm ? 0.022 : 0.025)); T.updateMatrix(); if (!skip) tl.push({ m: T.matrix.clone(), c: '#6a5a46' });
      if (palm) { T.position.set(x, y0 + h * 0.96, z); T.scale.set(h * 0.32, h * 0.3, h * 0.32); }
      else if (con) { const cw = h * (0.2 + 0.05 * R()); T.position.set(x, y0 + h * 0.12, z); T.scale.set(cw, h * 0.88, cw); }
      else { const cw = h * (0.3 + 0.08 * R()); T.position.set(x, y0 + h * 0.62, z); T.scale.set(cw, h * 0.4, cw); }
      T.updateMatrix(); const gc = greens[Math.floor(R() * greens.length)]; if (!skip) cl.push({ m: T.matrix.clone(), c: gc });
    }
    const a = inst(tl, 'wood', trunkG), b = inst(cl, 'foliage', crownG, { flat: !palm }); g.add(a, b); return g;
  }
  function treeRow(points, spacing = 30, opts = {}) {
    const P = polyline(points), out = []; for (let s = 0; s <= P.total + 0.01; s += spacing) { const f = P.at(s); out.push([f.x + (opts.offset ? f.nx * opts.offset : 0), f.z + (opts.offset ? f.nz * opts.offset : 0)]); }
    return trees(out, opts);
  }
  // lamps(points, opts): instanced street lights (pole, double arm, two heads). Not on phones.
  function lamps(points, opts = {}) {
    const g = group(); if (low || !points.length) return g;
    const R = rng(opts.seed ?? 99), y0 = H(opts.y, -3), h = opts.height ?? 26, list = [], heads = [], c = opts.color || '#4f544c';
    for (const [x, z] of points) {
      const a = R() * Math.PI, dx = Math.cos(a), dz = Math.sin(a);
      boxAt(list, x, y0 + h / 2, z, 0, 1, 0, 0.6, 0.6, h, c);
      boxAt(list, x, y0 + h, z, dx, 0, dz, 0.3, 0.3, 10, c);
      for (const sg of [-1, 1]) boxAt(heads, x + dx * sg * 5, y0 + h - 0.4, z + dz * sg * 5, dx, 0, dz, 1.2, 0.6, 2.4, '#ffffff');
    }
    const m = inst(list, 'steel'); g.add(m);
    const hm = makeInst(heads, mat('lamp', '#f3e9c6')); hm.userData.envInst = true; g.add(hm); return g;     // 'lamp' glows at night (SUN)
  }
  // block(poly, opts): a city block: raised sidewalk rim with a curb along the edge and an inner surface.
  // opts { surface: 'asphalt'|'gravel'|'grass'|'pavers'|'plaza', sidewalk: 12, color, sidewalkColor, y: -1.3 }
  const BLOCK = { asphalt: ['asphalt', '#7b7973'], gravel: ['gravel', '#a39a88'], grass: ['grass', '#7b8d53'], pavers: ['pavers', '#b8a88e'], plaza: ['pavers', '#c4b49a'], sidewalk: ['sidewalk', '#bdb5a3'] };
  function blockInto(A, poly, opts = {}) {
    const y = H(opts.y, -1.3), sw = opts.sidewalk ?? 12, [k0, dc] = BLOCK[opts.surface || 'asphalt'] || BLOCK.asphalt, sc = opts.sidewalkColor || '#bdb5a3';
    const k = low && k0 !== 'sidewalk' ? 'asphalt' : k0, sm = vm('sidewalk');
    if (sw > 0) {
      const inn = insetPoly(poly, sw);
      for (let i = 0; i < poly.length; i++) { const j = (i + 1) % poly.length, a = poly[i], b = poly[j], c = inn[j], d = inn[i]; A.quad(sm, [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], [a[0], a[1]], [b[0], b[1]], [c[0], c[1]], [d[0], d[1]], sc); }
      A.walls(sm, poly, y - 1.3, y, mixHex(sc, '#8f897c', 0.35));                      // curb face
      A.cap(vm(k), inn, y - 0.05, opts.color || dc);
    } else A.cap(vm(k), poly, y, opts.color || dc);
  }
  function block(poly, opts = {}) { const g = group(), A = new GeoAcc(); blockInto(A, poly, opts); A.flush(g); return g; }

  // infill(poly, opts): fills a region with generic lots and buildings of one type, seeded. Avoids everything the
  // surroundings tools drew before (buildings, roads with sidewalks, areas) and opts.avoid polygons.
  // opts { type: 'rowhouse'|'house'|'downtown'|'industrial'|'retail', seed, avoid: [poly], era, trees: true, blocks: true (downtown) }
  function infill(poly, opts = {}) {
    const g = group(), A = new GeoAcc(), units = [], type = opts.type || 'rowhouse', R = rng((opts.seed ?? 0) * 7919 + hashPoly(poly) + 3);
    const B = obb(poly), Pt = (u, v) => [u * B.ux + v * B.vx, u * B.uz + v * B.vz], rect = (u0, u1, v0, v1) => [Pt(u0, v0), Pt(u1, v0), Pt(u1, v1), Pt(u0, v1)];
    const occ = new BoxGrid(), parkAt = parkTop();
    for (const b of BLD) occ.add(b); for (const a of AREAS) occ.add(a);
    for (const p of opts.avoid || []) occ.add(bboxOf(p));
    for (const r of ROADS) for (let i = 0; i < r.pts.length - 1; i++) { const a = r.pts[i], b = r.pts[i + 1]; occ.add({ seg: [a, b], hw: r.hw + 3, x0: Math.min(a[0], b[0]) - r.hw - 3, x1: Math.max(a[0], b[0]) + r.hw + 3, z0: Math.min(a[1], b[1]) - r.hw - 3, z1: Math.max(a[1], b[1]) + r.hw + 3 }); }
    const fits = (q) => {
      const bb = bboxOf(q), cx = (bb.x0 + bb.x1) / 2, cz = (bb.z0 + bb.z1) / 2;
      const pts = [[cx, cz], ...q, ...q.map((p, i) => { const n = q[(i + 1) % q.length]; return [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2]; })];
      if (!pts.every(([x, z]) => insidePoly(poly, x, z))) return false;
      if (pts.some(([x, z]) => inPark(parkAt, x, z, -3, 9))) return false;                 // not on the field, not in the stands
      for (const o of occ.query(bb.x0, bb.z0, bb.x1, bb.z1)) {
        if (o.seg) { if (pts.some(([x, z]) => segDist(x, z, o.seg[0], o.seg[1]) < o.hw)) return false; continue; }
        if (pts.some(([x, z]) => insidePoly(o.poly, x, z)) || o.poly.some(([x, z]) => insidePoly(q, x, z))) return false;
      }
      return true;
    };
    const dist = (q) => { let x = 0, z = 0; for (const p of q) { x += p[0]; z += p[1]; } return Math.hypot(x / q.length, z / q.length); };
    const near = (q) => { const d = dist(q); return d < 2400 && (!low || d < 1100); };
    const list = [], tr = [], plan = (q, h, o) => { if (!near(q) || !fits(q)) return false; const far = dist(q) > 1600; list.push({ poly: q, height: h, era: opts.era, ...o, _far: far || o._far }); return true; };
    const tree = (p) => { if (!low && opts.trees !== false && Math.hypot(p[0], p[1]) < 1700 && insidePoly(poly, p[0], p[1]) && !inPark(parkAt, p[0], p[1], -3, 3)) tr.push(p); };
    const { u0, u1, v0, v1 } = B;
    if (type === 'rowhouse') {                  // two rows back to back (44 ft deep, yards, 14 ft alley), 40 ft streets, 320 ft blocks
      for (let vb = v0 + 22; vb + 146 <= v1; vb += 186) for (let ub = u0 + 20; ub + 80 <= u1; ub += 360)
        for (const [ra, rb] of [[vb, vb + 44], [vb + 102, vb + 146]]) {
          let u = ub; const ue = Math.min(u1 - 20, ub + 320);
          while (u < ue - 40) { const L = Math.min(ue - u, 70 + R() * 90); if (L >= 40) plan(rect(u, u + L, ra, rb), 28 + Math.floor(R() * 4) * 4, { style: 'rowhouse' }); u += L + (R() < 0.3 ? 8 : 0); }
          for (let u2 = ub + 20; u2 < ue; u2 += 40) if (R() < 0.35) tree(Pt(u2 + R() * 20, ra === vb ? vb + 54 + R() * 6 : vb + 86 + R() * 6));
        }
    } else if (type === 'house') {              // 50 x 105 ft lots back to back, 44 ft streets, 500 ft blocks, lawns
      for (let vb = v0 + 22; vb + 210 <= v1; vb += 254) for (let ub = u0 + 22; ub + 100 <= u1; ub += 544) {
        const ue = Math.min(u1 - 22, ub + 500), lawn = rect(ub, ue, vb, vb + 210);
        let any = false;
        for (let u = ub; u + 50 <= ue; u += 50) for (const side of [0, 1]) {
          const w = 28 + R() * 8, d = 26 + R() * 12, set = 20 + R() * 10, cu = u + 25 + (R() - 0.5) * 4;
          const [a, b] = side ? [vb + 210 - set - d, vb + 210 - set] : [vb + set, vb + set + d];
          if (plan(rect(cu - w / 2, cu + w / 2, a, b), 18 + R() * 8, { style: 'house' })) { any = true; if (R() < 0.8) tree(Pt(u + 10 + R() * 30, side ? vb + 112 + R() * 30 : vb + 70 + R() * 30)); }
        }
        if (any && !low && fits(insetPoly(lawn, 30))) blockInto(A, lawn, { surface: 'grass', sidewalk: 6, y: -2.2, color: '#7f8f58' });
      }
    } else if (type === 'downtown') {           // 260 ft blocks, 60 ft streets; 1, 2 or 4 lots per block; offices, hotels, apartments
      for (let vb = v0 + 30; vb + 260 <= v1; vb += 320) for (let ub = u0 + 30; ub + 260 <= u1; ub += 320) {
        const blk = rect(ub, ub + 260, vb, vb + 260); if (!near(blk) || !fits(blk)) continue;
        if (opts.blocks !== false) blockInto(A, blk, { surface: 'plaza', sidewalk: 14 });
        const n = R() < 0.3 ? 1 : R() < 0.6 ? 2 : 4, lots = n === 1 ? [[0, 1, 0, 1]] : n === 2 ? [[0, 0.5, 0, 1], [0.5, 1, 0, 1]] : [[0, 0.5, 0, 0.5], [0.5, 1, 0, 0.5], [0, 0.5, 0.5, 1], [0.5, 1, 0.5, 1]];
        for (const [a, b, c, d] of lots) {
          const q = rect(ub + 16 + a * 228 + 2, ub + 16 + b * 228 - 2, vb + 16 + c * 228 + 2, vb + 16 + d * 228 - 2), fall = clamp(1 - dist(q) / 3000, 0.3, 1);
          const h = 45 + Math.round((300 * R() * R() + 30 * R()) * fall), st = h >= 110 ? (R() < 0.6 ? 'office' : R() < 0.5 ? 'hotel' : 'apartment') : (R() < 0.5 ? 'apartment' : R() < 0.8 ? 'office' : 'civic');
          list.push({ poly: q, height: h, style: st, era: opts.era, _far: dist(q) > 1600 });
        }
      }
    } else if (type === 'industrial') {         // 240 x 200 ft lots, 50 ft streets; a shed on a gravel or asphalt yard
      for (let vb = v0 + 25; vb + 200 <= v1; vb += 250) for (let ub = u0 + 25; ub + 240 <= u1; ub += 290) {
        const lot = rect(ub, ub + 240, vb, vb + 200); if (!near(lot) || !fits(lot)) continue;
        const w = 120 + R() * 90, d = 90 + R() * 70, a = ub + 10 + R() * (220 - w), b = vb + (R() < 0.5 ? 10 : 190 - d);
        list.push({ poly: rect(a, a + w, b, b + d), height: 22 + Math.round(R() * 20), style: R() < 0.5 ? 'warehouse' : 'industrial', era: opts.era, _far: dist(lot) > 1600 });
        const yard = R() < 0.5 ? 'gravel' : 'asphalt'; A.cap(vm(low ? 'asphalt' : yard), lot, -2.35, yard === 'gravel' ? '#a39a88' : '#7d7b75');
      }
    } else if (type === 'retail') {             // 380 x 320 ft lots, 60 ft streets: a big box at the back, a parking lot in front
      for (let vb = v0 + 30; vb + 320 <= v1; vb += 380) for (let ub = u0 + 30; ub + 380 <= u1; ub += 440) {
        const lot = rect(ub, ub + 380, vb, vb + 320); if (!near(lot) || !fits(lot)) continue;
        const w = 200 + R() * 80, a = ub + (380 - w) / 2;
        list.push({ poly: rect(a, a + w, vb + 190, vb + 312), height: 24 + Math.round(R() * 8), style: 'retail', era: opts.era });
        const park = rect(ub + 10, ub + 370, vb + 12, vb + 178); A.cap(vm('asphalt'), park, -2.3, '#7b7973');
        if (!low) { const pm = vm('paint', { offset: -1 }); for (const [x, z, an] of stalls(park)) { const dx = Math.sin(an), dz = Math.cos(an), px = Math.cos(an) * 4.5, pz = -Math.sin(an) * 4.5; A.cap(pm, [[x + px - dx * 9, z + pz - dz * 9], [x + px + 0.4 * Math.cos(an) - dx * 9, z + pz - 0.4 * Math.sin(an) - dz * 9], [x + px + 0.4 * Math.cos(an) + dx * 9, z + pz - 0.4 * Math.sin(an) + dz * 9], [x + px + dx * 9, z + pz + dz * 9]], -2.25, '#ddd5c0'); } }
        AREAS.push({ ...bboxOf(park), water: false }); stallCars(park, -2.27, opts.cars ?? 0.45, opts.era);
        if (R() < 0.5) list.push({ poly: rect(ub + 20, ub + 90, vb + 20, vb + 62), height: 18, style: 'retail', era: opts.era });
      }
    }
    for (const it of list) addBuilding(A, units, it.poly, it.height, it);
    A.flush(g); const u = !low && inst(units, 'steel'); if (u) g.add(u); flushTanks(g);
    if (tr.length) trees(tr, { seed: hashPoly(poly) & 0xffff, size: type === 'house' ? 34 : 28 });
    return g;
  }

  // crossing(x, z, dirX, dirZ, width): zebra crosswalk across a road of `width` ft; dir = the road's direction. opts { length: 10, y }
  function crossing(x, z, dirX, dirZ, width = 40, opts = {}) {
    const g = group(); if (low) return g;
    const A = new GeoAcc(), l = Math.hypot(dirX, dirZ) || 1, dx = dirX / l, dz = dirZ / l, px = -dz, pz = dx, L = (opts.length ?? 10) / 2, y = H(opts.y, -2) + 0.07, pm = vm('paint', { offset: -1 });
    for (let t = -width / 2 + 2; t <= width / 2 - 2; t += 4) { const cx = x + px * t, cz = z + pz * t; A.cap(pm, [[cx - px - dx * L, cz - pz - dz * L], [cx + px - dx * L, cz + pz - dz * L], [cx + px + dx * L, cz + pz + dz * L], [cx - px + dx * L, cz - pz + dz * L]], y, '#e2dac6'); }
    A.flush(g); return g;
  }
  // fence(points, height, kind): 'wall' (masonry, opts.mat 'concrete'|'brick'|'stone'), 'fence' (wood boards) or 'chain' (posts and rails). opts { color, y }
  function fence(points, height = 4, kind = 'wall', opts = {}) {
    const g = group(), A = new GeoAcc(), F = frames(points), y = H(opts.y, -3);
    if (kind === 'chain') {
      if (low) return g; const list = [], P = polyline(points), c = opts.color || '#8a8b86';
      for (let s = 0; s <= P.total + 0.01; s += 10) { const f = P.at(Math.min(s, P.total)); boxAt(list, f.x, y + height / 2, f.z, 0, 1, 0, 0.25, 0.25, height, c); }
      A.sweep(vm('steel', { opacity: 0.35 }), F, () => [[0, y + 0.3], [0, y + height]], c);
      A.sweep(vm('steel'), F, () => [[-0.12, y + height - 0.12], [0.12, y + height - 0.12], [0.12, y + height + 0.12], [-0.12, y + height + 0.12], [-0.12, y + height - 0.12]], c);
      A.flush(g); const m = inst(list, 'steel'); if (m) g.add(m); return g;
    }
    const t = kind === 'fence' ? 0.25 : 0.7, m = vm(kind === 'fence' ? 'wood' : low ? 'concrete' : opts.mat || 'concrete'), c = opts.color || (kind === 'fence' ? '#8a6b4b' : '#b3a994');
    A.sweep(m, F, () => [[-t, y], [-t, y + height], [t, y + height], [t, y]], c);
    A.flush(g); return g;
  }
  return { ground, area, road, building, buildings, rail, viaduct, bridge, trees, treeRow, lamps, block, infill, crossing, fence, config };
}

// After the detail build: merge env meshes of one material, and env instanced sets of one shape and material.
function mergeSurroundings(root) {
  if (!root) return;
  if (root.userData.envFinal) { root.userData.envFinal(); delete root.userData.envFinal; }   // pending cars (placed after the whole build)
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), rel = new THREE.Matrix4(), nm = new THREE.Matrix3(), v = new THREE.Vector3();
  const meshes = new Map(), insts = new Map();
  root.traverse((o) => {
    if (o.userData.envMerge && o.isMesh && !o.isInstancedMesh) { const k = o.material.uuid; if (!meshes.has(k)) meshes.set(k, []); meshes.get(k).push(o); }
    else if (o.userData.envInst && o.isInstancedMesh) { const k = o.geometry.uuid + o.material.uuid; if (!insts.has(k)) insts.set(k, []); insts.get(k).push(o); }
  });
  const out = new THREE.Group(); out.name = 'merged'; root.add(out);
  for (const list of meshes.values()) {
    if (list.length < 2) continue;
    let n = 0; for (const o of list) n += o.geometry.attributes.position.count;
    const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), C = new Float32Array(n * 3); let off = 0;
    for (const o of list) {
      rel.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(rel); const ga = o.geometry.attributes, c = ga.position.count;
      for (let i = 0; i < c; i++) {
        v.fromBufferAttribute(ga.position, i).applyMatrix4(rel); P.set([v.x, v.y, v.z], (off + i) * 3);
        v.fromBufferAttribute(ga.normal, i).applyMatrix3(nm).normalize(); N.set([v.x, v.y, v.z], (off + i) * 3);
      }
      U.set(ga.uv.array, off * 2); C.set(ga.color.array, off * 3); off += c;
      o.parent.remove(o); o.geometry.dispose();
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setAttribute('color', new THREE.BufferAttribute(C, 3));
    out.add(new THREE.Mesh(g, list[0].material));
  }
  for (const list of insts.values()) {
    if (list.length < 2) continue;
    let n = 0; for (const o of list) n += o.count;
    const im = new THREE.InstancedMesh(list[0].geometry, list[0].material, n), m = new THREE.Matrix4(), c = new THREE.Color(); let k = 0;
    for (const o of list) { rel.multiplyMatrices(inv, o.matrixWorld); for (let i = 0; i < o.count; i++, k++) { o.getMatrixAt(i, m); im.setMatrixAt(k, m.premultiply(rel)); if (o.instanceColor) { o.getColorAt(i, c); im.setColorAt(k, c); } } o.parent.remove(o); }
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; out.add(im);
  }
  // drop the now-empty helper groups
  for (const ch of [...root.children]) if (ch !== out && ch.isGroup && !ch.children.length) root.remove(ch);
}

const RM = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

export class ParkView {
  constructor(host) {
    this.host = host;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.lod = ParkView.detectLod(); this._applyLod();
    host.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.5, 16000);
    // Renderer: sRGB output, ACES Filmic tone mapping; exposure keeps the muted vintage look.
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = EXPOSURE;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap; this.renderer.shadowMap.autoUpdate = false;
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true; this.controls.dampingFactor = 0.08;
    // Sky: a vertical canvas gradient (repainted when the time changes), fog in the horizon colour, stars at night.
    this.skyTex = textTexture((g, w, h) => { g.fillStyle = '#c5d6cf'; g.fillRect(0, 0, w, h); }, 8, 512);
    this.scene.background = this.skyTex;
    this.scene.fog = new THREE.Fog('#eadfc4', 2800, 12000);
    this.stars = this._makeStars(); this.scene.add(this.stars);
    // Lights: sky and ground bounce, the sun (real position, set by setTime), and a dim room environment for reflections.
    this.hemi = new THREE.HemisphereLight('#f4f0e2', '#8a7658', HEMI); this.scene.add(this.hemi);
    const sun = (this.sun = new THREE.DirectionalLight('#fff0d2', SUN));
    sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.35;
    this.scene.add(sun, sun.target);
    const pm = new THREE.PMREMGenerator(this.renderer); this.envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
    // the environment map is given only to reflective materials (glass, water, steel, metal roofs): cheaper on slow GPUs
    this.keys = new Set(); this.tween = null; this.roofT = 0; this.roofGoal = 0; this.running = false;
    this._kd = (e) => { if (!this.running) return; const tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'SELECT' || tg === 'TEXTAREA') return; const k = e.key.toLowerCase(); if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift'].includes(k)) { this.keys.add(k); if (k.startsWith('arrow')) e.preventDefault(); } };
    this._ku = (e) => this.keys.delete(e.key.toLowerCase());
    window.addEventListener('keydown', this._kd); window.addEventListener('keyup', this._ku);
    this._resize = () => this.resize(); window.addEventListener('resize', this._resize);
    this.clock = new THREE.Clock();
    this.sunDir = new THREE.Vector3(0, 1, 0); this.time = { month: 7, day: 4, hours: 17 }; this.lightsMode = 'auto';
  }

  // 'low' on phones and small screens; window.__lod ('low' or 'high') overrides for tests.
  static detectLod() {
    const o = window.__lod; if (o === 'low' || o === 'high') return o;
    const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    return Math.min(window.innerWidth, window.innerHeight) < 600 ? 'low' : 'high';   // phones only; iPads and desktops get full detail
  }
  _applyLod() { this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.lod === 'low' ? 1.5 : 2)); }

  resize() {
    const w = this.host.clientWidth || 1, h = this.host.clientHeight || 1;
    this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  clear() {
    if (!this.group) return;
    this.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      for (const m of ms) { if (m.map) m.map.dispose(); m.dispose(); }
    });
    for (const t of this.owned || []) t.dispose(); this.owned = [];
    this.scene.remove(this.group); this.group = null;
  }

  load(rec) {
    this.clear();
    this.lod = ParkView.detectLod(); this._applyLod();
    const lod = this.lod, aniso = Math.min(this.renderer.capabilities.getMaxAnisotropy(), lod === 'low' ? 4 : 16);
    // shadows only on 'high' (iPads and computers); the shadow map is drawn once per load (and while a roof moves)
    this.renderer.shadowMap.enabled = lod === 'high'; this.sun.castShadow = lod === 'high';
    this.owned = []; const mat = (this.mat = makeMatLib(this.renderer, lod, this.envTex, this.owned));
    const G = (this.group = new THREE.Group()); this.scene.add(G);
    const detail = DETAILS[rec.id] || null;
    const cfg = Object.assign({ foulScale: 1, backstop: 58, skip: {}, colors: {} }, detail && detail.config ? detail.config(rec, { lod }) : {});
    // sun: park position, time zone, field direction (compass bearing from home plate to center field), default lights mode
    this.rec = rec; this.zone = parkZone(rec).zone; this.geo = { lat: rec.lat ?? 40, lon: rec.lon ?? -75 };
    const bearing = (this.bearing = Number.isFinite(cfg.bearing) ? cfg.bearing : BEARINGS[rec.id] ?? 45);
    this.lightsMode = this.lightsDefault = ['auto', 'on', 'off'].includes(cfg.lights) ? cfg.lights : 'auto';
    const compass = (a) => { const r = (a - bearing) * D2R; return [Math.sin(r), -Math.cos(r)]; };
    const spec = (this.spec = fieldSpec(rec, cfg.wall));
    const parts = (this.parts = { poles: [], signs: [], outfieldSeats: [], lights: [], bases: [], aisles: [], rails: [] });
    const maxR = Math.max(...spec.r), cf = spec.r[2];
    const center = [0, -cf * 0.42];
    const f = clamp((rec.capacity - 10000) / 36000, 0, 1.25);
    const add = (geo, mat, parent = G) => { const m = new THREE.Mesh(geo, mat); parent.add(m); return m; };
    // lam(): matte, double-sided MeshStandardMaterial (kept for the detail modules; the name is historical)
    const lam = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: 0.88, metalness: 0, ...extra });
    const iMat = { solid: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.6, metalness: 0.15 }), glass: new THREE.MeshStandardMaterial({ color: '#b9d3dc', roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }) };

    // ---- paths
    const wallPts = []; const wallDeg = [];
    for (let d = -45; d <= 45.001; d += 0.5) { wallPts.push(wallXZ(spec, d)); wallDeg.push(d); }
    const bPts = foulBoundary(spec, cfg);
    const fieldPoly = (this.fieldPoly = [...wallPts, ...bPts]);
    const wallN = normalsFor(wallPts, center), bN = normalsFor(bPts, center);

    // ---- ground and field
    // map ground: a pale city grid as on an old street map. One tile is about 1,850 ft, with blocks of several sizes, so no small repeat shows.
    const blockTex = textTexture((g, w, h) => {
      const R = rng(4107), cuts = () => { const c = [0]; while (c[c.length - 1] < w - 44) c.push(c[c.length - 1] + [50, 62, 62, 74, 86, 98][Math.floor(R() * 6)]); c[c.length - 1] = w; return c; };
      g.fillStyle = '#d0c29d'; g.fillRect(0, 0, w, h);
      const xs = cuts(), ys = cuts();
      for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
        const t = R(), k = 216 + Math.round(5 * R()), wide = (i % 3 === 1 ? 7 : 4), tall = (j % 4 === 2 ? 7 : 4);
        g.fillStyle = t < 0.07 ? '#cfc9a0' : `rgb(${k},${k - 13},${k - 49})`;                 // a few pale green squares, else paper tones
        const x = xs[i] + wide, y = ys[j] + tall, bw = xs[i + 1] - xs[i] - 2 * wide, bh = ys[j + 1] - ys[j] - 2 * tall;
        if (t > 0.8 && bw > 40) { g.fillRect(x, y, bw / 2 - 2, bh); g.fillRect(x + bw / 2 + 2, y, bw / 2 - 2, bh); } else g.fillRect(x, y, bw, bh);
      }
    }, 512, 512);
    blockTex.wrapS = blockTex.wrapT = THREE.RepeatWrapping; blockTex.repeat.set(13, 13); blockTex.anisotropy = aniso;
    const mapGround = add(new THREE.CircleGeometry(12000, 64).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: blockTex, roughness: 1, metalness: 0, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 8 })); mapGround.position.y = -3;
    const apron = add(new THREE.CircleGeometry(maxR * 0.5 + 330, 64).rotateX(-Math.PI / 2), mat('sidewalk', C.concrete, { scale: 1.5 })); apron.position.set(0, -1.5, -cf * 0.42);
    mapGround.userData.noFit = apron.userData.noFit = true; mapGround.userData.noCast = apron.userData.noCast = true;
    parts.apron = apron;
    const fld = paintField(spec, fieldPoly, rec, this.renderer.capabilities.maxTextureSize, lod, aniso);
    const plane = (parts.field = add(new THREE.PlaneGeometry(fld.size, fld.size).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: fld.tex, roughness: 0.95, metalness: 0 })));
    plane.userData.noCast = true;
    plane.position.set(fld.cx, 0, fld.cz);
    // pitcher's mound: 18 ft across, 10 in high, flat top; rubber 60.5 ft from the plate
    const mound = add(new THREE.CylinderGeometry(4, 9, 0.83, 40), lam(C.dirt)); mound.position.set(0, 0.43, -59);
    const rubber = add(new THREE.BoxGeometry(2, 0.12, 0.5), lam('#f2ecd8')); rubber.position.set(0, 0.86, -60.75);
    // home plate: five-sided, 17 in wide, standing a hand's breadth above the dirt
    { const sh = new THREE.Shape(); [[-0.708, 0.708], [0.708, 0.708], [0.708, 0], [0, -0.708], [-0.708, 0]].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
      const plate = add(new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false }).rotateX(-Math.PI / 2), lam('#f7f1df')); plate.position.y = 0.01; parts.plate = plate; }
    const b = 90 * S;
    for (const [x, z] of [[b, -b], [0, -2 * b], [-b, -b]]) { const bag = add(new THREE.BoxGeometry(1.5, 0.3, 1.5), lam('#f7f1df')); bag.position.set(x, 0.15, z); bag.rotation.y = Math.PI / 4; parts.bases.push(bag); }

    // ---- materials
    const seatBase = cfg.colors.seat || (() => { const c = new THREE.Color(rec.colors[0]); const hsl = {}; c.getHSL(hsl); return hsl.l < 0.1 ? '#31503f' : mixHex(rec.colors[0], '#9a8c74', 0.2); })();
    const seatTex = seatRowTexture(this.renderer, lod);
    const era = cfg.colors.facade || (rec.opened >= 1960 && rec.opened <= 1991 ? C.slab : C.brick);
    const wallCol = cfg.colors.wall || C.wall, creamCol = cfg.colors.cream || C.cream;
    // facade: brick for reddish colours, precast panels for the rest; cream trim and shaded undersides in concrete
    const eraHSL = {}; new THREE.Color(era).getHSL(eraHSL);
    const brickish = (eraHSL.h < 0.09 || eraHSL.h > 0.95) && eraHSL.s > 0.22;
    const M = [lam(wallCol), new THREE.MeshStandardMaterial({ map: seatTex, color: seatBase, side: THREE.DoubleSide, roughness: 0.8, metalness: 0 }), mat('concrete', creamCol),
      mat(brickish ? 'brick' : 'precast', era), mat('concrete', mixHex(creamCol, '#000', 0.35))];
    const WALL = 0, SEAT = 1, CREAM = 2, FACADE = 3, SHADE = 4;

    // ---- outfield wall (height follows the posted wall heights)
    {
      const pos = [], idx = [];
      wallPts.forEach(([x, z], i) => { const h = wallH(spec, wallDeg[i]); pos.push(x, 0, z, x, h, z); if (i) { const a = (i - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      parts.wall = add(g, lam(wallCol));
    }
    for (const sgn of [-1, 1]) {
      const [x, z] = wallXZ(spec, 45 * sgn);
      const pole = add(new THREE.CylinderGeometry(0.7, 0.7, 60, 10), lam(C.pole)); pole.position.set(x, 30, z); parts.poles.push(pole);
    }
    // distance signs
    [-45, -22.5, 0, 22.5, 45].forEach((deg, i) => {
      const posted = [rec.dimensions_ft.lf, rec.dimensions_ft.lcf, rec.dimensions_ft.cf, rec.dimensions_ft.rcf, rec.dimensions_ft.rf][i];
      if (posted == null) return;
      const dd = clamp(deg, -42.5, 42.5), hw = wallH(spec, dd);
      const [px, pz] = wallXZ(spec, dd), [ax, az] = wallXZ(spec, dd - 0.6), [bx, bz] = wallXZ(spec, dd + 0.6);
      let nx = bz - az, nz = -(bx - ax); const nl = Math.hypot(nx, nz); nx /= nl; nz /= nl;
      if (nx * px + nz * pz > 0) { nx = -nx; nz = -nz; }            // point the sign into the field
      const sh = clamp(hw * 0.7, 2.2, 6), sw = sh * 2.1;
      const tex = textTexture((g, w, h) => { g.fillStyle = '#243a2d'; g.fillRect(0, 0, w, h); g.fillStyle = '#f0d98a'; g.font = 'bold 96px Rockwell, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(posted), w / 2, h / 2 + 6); }, 256, 128);
      const sign = add(new THREE.PlaneGeometry(sw, sh), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      const sy = Math.min(hw - sh / 2 - 0.2, Math.max(sh / 2 + 0.3, hw * 0.55));
      sign.position.set(px + nx * 0.45, sy, pz + nz * 0.45); sign.lookAt(px + nx * 10, sy, pz + nz * 10); parts.signs.push(sign);
    });

    // ---- main grandstand
    // Deck sizes may vary along the bowl: lower.depth, upper.depth, upper.overhang and upper.rise accept a number or a
    // table [[t, value], ...] (t 0 = right-field end of the bowl path, 0.5 = behind home, 1 = left-field end; linear between rows).
    const lo = Object.assign({ depth: 60 + 50 * f, slope: 0.3, extent: [0, 1] }, cfg.lower);
    const N1 = bPts.length - 1, cut = (t0, t1) => { const a = Math.round(t0 * N1), b = Math.round(t1 * N1); return [bPts.slice(a, b + 1), bN.slice(a, b + 1), a, b]; };
    const tab = (v, t) => { if (!Array.isArray(v)) return v; if (t <= v[0][0]) return v[0][1]; for (let k = 1; k < v.length; k++) if (t <= v[k][0]) { const [ta, a] = v[k - 1], [tb, b] = v[k]; return a + ((b - a) * (t - ta)) / (tb - ta || 1); } return v[v.length - 1][1]; };
    const sL = lo.slope, dLg = (g) => tab(lo.depth, g / N1), lowTopg = (g) => 3.5 + sL * dLg(g);
    const dL = dLg(N1 / 2), lowTop = lowTopg(N1 / 2);
    { const [p, n, a] = cut(lo.extent[0], lo.extent[1]); parts.lowerDeck = add(sweepSolid(p, n, (i) => [[0, 0], [0, 3.5], [dLg(a + i), lowTopg(a + i)], [dLg(a + i), 0]], [WALL, SEAT, FACADE, -1], FACADE), M); }
    const hasUpper = cfg.hasUpper ?? rec.capacity > 22000;
    const up = Object.assign({ overhang: hasUpper ? 30 : 8, rise: 24, depth: hasUpper ? 40 + 55 * f : 24, slope: hasUpper ? 0.58 : 0.25, extent: hasUpper ? 0.26 + 0.14 * Math.min(1, f) : 0.2 }, cfg.upper);
    const sU = up.slope, dUg = (g) => tab(up.depth, g / N1), d0g = (g) => dLg(g) - tab(up.overhang, g / N1), h0g = (g) => 3.5 + sL * d0g(g) + tab(up.rise, g / N1);
    const dEndg = (g) => d0g(g) + dUg(g), hTopg = (g) => h0g(g) + sU * dUg(g);
    const d0 = d0g(N1 / 2), h0 = h0g(N1 / 2), dU = dUg(N1 / 2), dEnd = dEndg(N1 / 2), hTop = hTopg(N1 / 2);
    let maxDL = 0, maxDEnd = 0, maxHTop = 0; for (let g = 0; g <= N1; g++) { maxDL = Math.max(maxDL, dLg(g)); maxDEnd = Math.max(maxDEnd, dEndg(g)); maxHTop = Math.max(maxHTop, hTopg(g)); }
    const [ut0, ut1] = Array.isArray(up.extent) ? up.extent : [0.5 - up.extent, 0.5 + up.extent];
    const [uPts, uN, i0, i1] = cut(ut0, ut1);
    if (!cfg.skip.upperDeck) parts.upperDeck = add(sweepSolid(uPts, uN, (i) => { const g = i0 + i; return [[d0g(g), h0g(g) - 7], [d0g(g), h0g(g)], [dEndg(g), hTopg(g)], [dEndg(g), 0], [dLg(g), 0], [dLg(g), h0g(g) - 7]]; }, [CREAM, hasUpper ? SEAT : CREAM, FACADE, -1, SHADE, SHADE], FACADE), M);
    if (hasUpper && rec.roof === 'open' && !cfg.skip.canopy && !cfg.skip.upperDeck) {
      const cM = M.slice(); cM[SHADE] = mat('metalRoof', creamCol);
      parts.canopy = add(sweepSolid(uPts, uN, (i) => { const e = dEndg(i0 + i), y = hTopg(i0 + i); return [[e - 24, y + 15], [e + 2, y + 18], [e + 2, y + 19.5], [e - 24, y + 16.5]]; }, [CREAM, CREAM, SHADE, CREAM], CREAM), cM);
    }

    // ---- outfield seats, batter's eye, scoreboard
    const of = Object.assign({ depth: 25 + 55 * Math.min(1, f), slope: 0.45, spans: [[-45, -9], [9, 45]], eye: [-9, 9], eyeHeight: 44, eyeDepth: 26 }, cfg.outfield);
    const D = of.depth;
    const span = (a, bdeg) => { const ia = wallDeg.findIndex((d) => d >= a - 1e-6), ib = wallDeg.findIndex((d) => d >= bdeg - 1e-6); return [wallPts.slice(ia, ib + 1), wallN.slice(ia, ib + 1), wallDeg.slice(ia, ib + 1)]; };
    const ofSpans = [];
    for (const [a, bd, dep = D, slp = of.slope] of of.spans) {
      const [p, n, dg] = span(a, bd);
      if (p.length < 2) continue;
      ofSpans.push({ p, n, dg, dep, slp });
      parts.outfieldSeats.push(add(sweepSolid(p, n, (i) => { const hw = wallH(spec, dg[i]); return [[1.2, 0], [1.2, hw + 3], [4, hw + 3], [4 + dep, hw + 3 + slp * dep], [4 + dep, 0]]; }, [WALL, CREAM, SEAT, FACADE, -1], FACADE), M));
    }
    if (of.eye) { const [p, n, dg] = span(of.eye[0], of.eye[1]); const eh = (i) => Math.max(of.eyeHeight, wallH(spec, dg[i]) + 20); parts.batterEye = add(sweepSolid(p, n, (i) => [[1.2, 0], [1.2, eh(i)], [of.eyeDepth, eh(i)], [of.eyeDepth, 0]], [WALL, WALL, WALL, -1], WALL), M); }
    if (!cfg.skip.scoreboard)
    {
      const deg = -25, a = deg * D2R, r = wallR(spec, deg) + D + 16, hw = wallH(spec, deg);
      const bw = 80 + 50 * Math.min(1, f), bh = bw * 0.44, y = hw + 3 + 0.45 * D + 10 + bh / 2;
      const tex = textTexture((g, w, h) => {
        g.fillStyle = '#1f3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8dcbc'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
        g.fillStyle = '#e8dcbc'; g.textAlign = 'center'; g.textBaseline = 'middle';
        let fs = 70; g.font = `bold ${fs}px Rockwell, Georgia, serif`; const name = rec.stadium.toUpperCase();
        while (g.measureText(name).width > w - 80 && fs > 24) { fs -= 4; g.font = `bold ${fs}px Rockwell, Georgia, serif`; }
        g.fillText(name, w / 2, 70);
        g.font = 'bold 30px Rockwell, Georgia, serif';
        const cols = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'R', 'H', 'E'], x0 = 330, cw = (w - x0 - 40) / cols.length;
        cols.forEach((c, i) => g.fillText(c, x0 + cw * (i + 0.5), 150));
        g.textAlign = 'left';
        ['VISITORS', rec.team.split(' ').slice(-1)[0].toUpperCase()].forEach((t, row) => {
          const yy = 220 + row * 80; g.fillText(t, 40, yy);
          cols.forEach((_, i) => { g.strokeStyle = '#e8dcbc'; g.lineWidth = 2; g.strokeRect(x0 + cw * i + 6, yy - 28, cw - 12, 56); });
        });
        g.textAlign = 'center'; g.font = 'italic 28px Baskerville, Georgia, serif'; g.fillText(`Opened ${rec.opened}  ·  Capacity ${rec.capacity.toLocaleString('en-US')}`, w / 2, h - 50);
      }, 1024, 448);
      const bs = mat('steel', C.wall), board = add(new THREE.BoxGeometry(bw, bh, 5), [bs, bs, bs, bs, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), bs]);
      board.position.set(r * Math.sin(a), y, -r * Math.cos(a)); board.lookAt(0, y, 0); parts.scoreboard = board;
      const ph = y - bh / 2;
      for (const sx of [-0.35, 0.35]) { const post = add(new THREE.BoxGeometry(3, ph, 3), bs, board); post.position.set(bw * sx, -bh / 2 - ph / 2, -4); }
    }

    // ---- seat details: aisles and rails (children of the deck they sit on), canopy ribs, dugouts, tarp
    const railTool = (pts, yAt, o = {}) => railGroup(pts, yAt, o, o.lod || lod, iMat);
    const aisleTool = (pts, nrm, prof, o = {}) => aisleGroup(pts, nrm, prof, o, o.lod || lod, iMat);
    const hang = (deck, grp, kind) => { if (!deck || !grp) return; deck.add(grp); parts[kind].push(grp); };
    const offPts = (p, n, d) => p.map((q, i) => [q[0] + n[i][0] * d, q[1] + n[i][1] * d]);
    {
      const [p, n, la] = cut(lo.extent[0], lo.extent[1]);
      hang(parts.lowerDeck, aisleTool(p, n, { d0: 0, h0: 3.5, d1: (fi) => dLg(la + fi), h1: (fi) => lowTopg(la + fi) }, { every: 24 }), 'aisles');
      hang(parts.lowerDeck, railTool(offPts(p, n, 0.4), () => 3.5, { height: 3.5 }), 'rails');
      if (parts.upperDeck) {
        hang(parts.upperDeck, aisleTool(uPts, uN, { d0: (fi) => d0g(i0 + fi), h0: (fi) => h0g(i0 + fi), d1: (fi) => dEndg(i0 + fi), h1: (fi) => hTopg(i0 + fi) }, { every: 26 }), 'aisles');
        hang(parts.upperDeck, railTool(uPts.map((q, i) => [q[0] + uN[i][0] * (d0g(i0 + i) + 0.4), q[1] + uN[i][1] * (d0g(i0 + i) + 0.4)]), (i) => h0g(i0 + i), { height: 3.5, glass: true, color: '#7d7a6c' }), 'rails');
      }
      ofSpans.forEach((sp, k) => {
        const mesh = parts.outfieldSeats[k], hAt = (fi) => { const i = Math.min(sp.dg.length - 2, Math.floor(fi)), u = fi - i; return wallH(spec, sp.dg[i]) * (1 - u) + wallH(spec, sp.dg[i + 1]) * u + 3; };
        hang(mesh, aisleTool(sp.p, sp.n, { d0: 4, h0: hAt, d1: 4 + sp.dep, h1: (fi) => hAt(fi) + sp.slp * sp.dep }, { every: 24 }), 'aisles');
        hang(mesh, railTool(offPts(sp.p, sp.n, 4.3), (i) => wallH(spec, sp.dg[i]) + 3, { height: 3.5 }), 'rails');
      });
    }
    // canopy: trusses on the underside (hanging from it) and columns down to the top row
    if (parts.canopy) {
      const acc = cumLen(uPts), tot = acc[acc.length - 1], list = [], col = mixHex(creamCol, '#000', 0.25), step = lod === 'low' ? 30 : 15;
      const Wp = (P, dd, y) => [P.x + P.nx * dd, y, P.z + P.nz * dd];
      for (let sv = step / 2; sv < tot; sv += step) {
        const P = pathAt(uPts, uN, acc, sv), e = dEndg(i0 + P.fi), y = hTopg(i0 + P.fi);
        const a = Wp(P, e - 24, y + 15), a2 = Wp(P, e - 24, y + 13.4), b2 = Wp(P, e + 2, y + 16.6), m = Wp(P, e - 11, y + 16.7);
        boxBetween(list, a2, b2, 0.5, 0.5, col); boxBetween(list, a2, m, 0.4, 0.4, col); boxBetween(list, m, b2, 0.4, 0.4, col); boxBetween(list, a, a2, 0.4, 0.4, col);
      }
      const cstep = lod === 'low' ? 80 : 40;
      for (let sv = cstep / 2; sv < tot; sv += cstep) { const P = pathAt(uPts, uN, acc, sv), e = dEndg(i0 + P.fi), y = hTopg(i0 + P.fi); boxAt(list, P.x + P.nx * (e - 1.5), y + 8.8, P.z + P.nz * (e - 1.5), 0, 1, 0, 1, 1, 17.6, col); }
      const ribs = makeInst(list, iMat.solid); parts.canopy.add(ribs); parts.canopyRibs = ribs;
    }
    // dugouts: a roofed bench box with a low front wall, in front of the lower deck on each baseline (about 120 ft long)
    if (!cfg.skip.dugouts && parts.lowerDeck) {
      const [, , la, lb] = cut(lo.extent[0], lo.extent[1]), geos = [];
      const alongOf = (sgn, q) => (sgn * q[0] - q[1]) * S;
      for (const sgn of [1, -1]) {
        let i0d = -1, i1d = -1;
        for (let i = la; i <= lb; i++) { const q = bPts[i], a = alongOf(sgn, q); if (sgn * q[0] > 0 && a >= 30 && a <= 150) { if (i0d < 0) i0d = i; i1d = i; } }
        if (i1d - i0d < 3) continue;
        const pp = bPts.slice(i0d, i1d + 1), nn = bN.slice(i0d, i1d + 1);
        geos.push(sweepSolid(pp, nn, () => [[0, 0], [0, 7.6], [-10, 7.6], [-10, 6.6], [-1, 6.6], [-1, 1.8], [-3.5, 1.8], [-3.5, 0]], new Array(8).fill(0), 0));
        geos.push(sweepSolid(pp, nn, () => [[-10, 0], [-10, 3], [-9.4, 3], [-9.4, 0]], new Array(4).fill(0), 0));
      }
      if (geos.length) parts.dugouts = add(mergeGeos(geos), M[SHADE], parts.lowerDeck);
    }
    // rolled tarp along the first-base wall, about 170 ft long
    if (!cfg.skip.tarp) {
      const lenR = spec.r[4], half = Math.floor(N1 / 2), alongR = (q) => (q[0] - q[1]) * S;
      const dB = lenR - 14, dA = Math.max(154, dB - 170);
      let iB = -1, iA = -1;
      for (let i = 0; i <= half; i++) { const a = alongR(bPts[i]); if (iB < 0 && a <= dB) iB = i; if (iA < 0 && a <= dA) { iA = i; break; } }
      if (iB >= 0 && iA > iB && dB - dA > 100) {
        const A = bPts[iA], B = bPts[iB], L = Math.hypot(B[0] - A[0], B[1] - A[1]), cx = (B[0] - A[0]) / L, cz = (B[1] - A[1]) / L;
        let nx = 0, nz = 0; for (let i = iB; i <= iA; i++) { nx += bN[i][0]; nz += bN[i][1]; }
        let px = cz, pz = -cx; if (px * nx + pz * nz < 0) { px = -px; pz = -pz; }
        let minS = 0; for (let i = iB; i <= iA; i++) minS = Math.min(minS, (bPts[i][0] - A[0]) * px + (bPts[i][1] - A[1]) * pz);
        const off = 2.2 - minS, tarp = add(new THREE.CylinderGeometry(1.5, 1.5, L, 24), lam('#7f93a1'));
        tarp.position.set((A[0] + B[0]) / 2 - px * off, 1.5, (A[1] + B[1]) / 2 - pz * off);
        tarp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(cx, 0, cz)); parts.tarp = tarp;
      }
    }

    // ---- lights: lattice masts with a lamp bank and catwalk (phone: a tapered mast and a flat bank with a lamp texture)
    if (rec.roof === 'open' && !cfg.skip.lights) {
      const spots = [];
      for (const tt of [0.16, 0.34, 0.66, 0.84]) { const i = Math.round(tt * (bPts.length - 1)); const inU = i >= i0 && i <= i1; const dd = inU ? dEndg(i) - 3 : dLg(i) - 3; spots.push([bPts[i][0] + bN[i][0] * dd, bPts[i][1] + bN[i][1] * dd, inU ? hTopg(i) : lowTopg(i)]); }
      for (const deg of [-33, 33]) { const r = wallR(spec, deg) + D + 2, a = deg * D2R; spots.push([r * Math.sin(a), -r * Math.cos(a), wallH(spec, deg) + 3 + 0.45 * D]); }
      const grp = new THREE.Group(); G.add(grp); parts.lights.push(grp);
      const H = 54, T = new THREE.Object3D(), tv = new THREE.Vector3(), lm = new THREE.Matrix4();
      if (lod === 'low') {
        const mast = new THREE.InstancedMesh(ungroup(new THREE.CylinderGeometry(0.9, 1.9, H, 6)), mat('steel', '#6d6558'), spots.length);
        const bankMat = new THREE.MeshStandardMaterial({ map: lampTexture(), color: '#ffffff', roughness: 0.7 }); bankMat.userData.kind = 'lamp';   // the lamp cells glow at night
        const bank = new THREE.InstancedMesh(ungroup(new THREE.BoxGeometry(26, 12, 1.2)), bankMat, spots.length);
        spots.forEach(([x, z, base], i) => {
          T.position.set(x, 0, z); T.lookAt(0, 0, -cf * 0.4); T.updateMatrix();
          mast.setMatrixAt(i, lm.copy(T.matrix).multiply(new THREE.Matrix4().makeTranslation(0, base + H / 2, 0)));
          bank.setMatrixAt(i, lm.copy(T.matrix).multiply(new THREE.Matrix4().makeTranslation(0, base + H + 7, 0)));
        });
        grp.add(mast, bank);
      } else {
        const list = [], lamps = [], steel = '#6d6558', lampCol = '#efe6c0', frame = '#8a8068';
        spots.forEach(([x, z, base]) => {
          T.position.set(x, 0, z); T.lookAt(0, 0, -cf * 0.4); T.updateMatrix();
          const P = (lx, ly, lz) => tv.set(lx, base + ly, lz).applyMatrix4(T.matrix).toArray();
          const half = (y) => 3.0 - 1.5 * (y / H), n = 6;
          for (const [sx, sz] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) boxBetween(list, P(sx * half(0), 0, sz * half(0)), P(sx * half(H), H, sz * half(H)), 0.55, 0.55, steel);   // legs
          for (let k = 0; k <= n; k++) {                                                                                               // rings and zig-zag bracing
            const y = (H * k) / n, w = half(y), c4 = [[w, w], [-w, w], [-w, -w], [w, -w]];
            for (let c = 0; c < 4; c++) boxBetween(list, P(c4[c][0], y, c4[c][1]), P(c4[(c + 1) % 4][0], y, c4[(c + 1) % 4][1]), 0.3, 0.3, steel);
            if (k < n) { const y2 = (H * (k + 1)) / n, w2 = half(y2), d4 = [[w2, w2], [-w2, w2], [-w2, -w2], [w2, -w2]];
              for (let c = 0; c < 4; c++) { const c2 = (c + 1) % 4, flip = (k + c) & 1; boxBetween(list, P(...(flip ? [c4[c][0], y, c4[c][1]] : [c4[c2][0], y, c4[c2][1]])), P(...(flip ? [d4[c2][0], y2, d4[c2][1]] : [d4[c][0], y2, d4[c][1]])), 0.25, 0.25, steel); } }
          }
          const zc = tv.set(0, 0, 1).transformDirection(T.matrix), zx = zc.x, zz = zc.z;
          const bx = (lx, ly, lz, sx, sy, sz, col) => { const c = tv.set(lx, base + ly, lz).applyMatrix4(T.matrix); boxAt(list, c.x, c.y, c.z, zx, 0, zz, sx, sy, sz, col); };
          const bxL = (lx, ly, lz, sx, sy, sz, col) => { const c = tv.set(lx, base + ly, lz).applyMatrix4(T.matrix); boxAt(lamps, c.x, c.y, c.z, zx, 0, zz, sx, sy, sz, col); };
          bx(0, H + 0.2, 1, 30, 0.4, 5, frame);                       // catwalk
          bx(0, H + 3.2, 3.4, 30, 0.25, 0.25, steel);                 // catwalk rail
          bx(0, H + 7.6, 0, 27, 12, 1, frame);                       // lamp bank backing
          for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) bxL(-11.2 + c * 3.2, H + 3.1 + r * 3.1, 0.9, 2.7, 2.5, 0.8, lampCol);   // lamp faces: 'lamp' kind
        });
        grp.add(makeInst(list, iMat.solid), makeInst(lamps, mat('lamp', '#ffffff')));
      }
    }

    // ---- roof
    this.roof = null;
    const roofY = Math.max(maxHTop + 55, 170), halfW = maxR * S + maxDL + 90, zBack = 62 + maxDEnd + 30, zFront = -(cf + D + 60);
    if (rec.roof === 'fixed') {
      const R = Math.max(halfW, (zBack - zFront) / 2) * 1.08;
      const dome = add(new THREE.SphereGeometry(R, 48, 14, 0, Math.PI * 2, 0, Math.PI / 2), mat('membrane', '#f1e8cf', { opacity: 0.2 }));
      dome.scale.y = (roofY + 40) / R; dome.position.set(0, 0, (zBack + zFront) / 2); parts.dome = dome;
      const ribs = add(new THREE.SphereGeometry(R, 20, 6, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#6d5d45', wireframe: true, transparent: true, opacity: 0.22 }));
      ribs.scale.copy(dome.scale); ribs.position.copy(dome.position);
    } else if (rec.roof === 'retractable') {
      const n = 5, depth = (zBack - zFront) / n; this.roof = [];
      for (let i = 0; i < n; i++) {
        const panel = add(new THREE.BoxGeometry(halfW * 2, 5, depth + 4), mat('metalRoof', '#efe5ca', { opacity: 0.42 }));
        const closedZ = zBack - depth * (i + 0.5), openZ = zBack + depth * 0.1 - i * 14;
        const rl = [], rc = mixHex(creamCol, '#000', 0.3), pd = depth + 4, rs = lod === 'low' ? 44 : 22;   // ribs hang under each panel and move with it
        for (let z = -pd / 2 + rs / 2; z < pd / 2; z += rs) boxAt(rl, 0, -3.1, z, 0, 0, 1, halfW * 2, 1.3, 1, rc);
        for (const fx of [-0.5, 0, 0.5]) boxAt(rl, fx * halfW, -3.6, 0, 0, 0, 1, 1.4, 1.8, pd, rc);
        panel.add(makeInst(rl, iMat.solid));
        this.roof.push({ panel, closedZ, openZ, closedY: roofY, openY: roofY + i * 9 });
      }
      this.roofT = this.roofGoal = 0; this._placeRoof();
    }

    // ---- camera stops
    const dirFrom = (p, look) => new THREE.Vector3(...look).sub(new THREE.Vector3(...p)).normalize();
    const cfR = wallR(spec, 0) - 16;
    const iu = Math.round(0.6 * (bPts.length - 1)), ib = Math.round(0.5 * (bPts.length - 1));
    const seatAt = (i, d, y) => [bPts[i][0] + bN[i][0] * d, y, bPts[i][1] + bN[i][1] * d];
    const blA = -28 * D2R, blR = wallR(spec, -28) + 4 + D * 0.55;
    this.views = {
      aerial: { pos: [-maxR * 0.85, maxR * 1.0, 300], look: [0, 0, -cf * 0.45], orbit: true, label: 'Aerial' },
      district: { pos: [-1500, 1750, 1500], look: [0, 0, -cf * 0.45], orbit: true, label: 'Neighborhood' },
      pressbox: { pos: seatAt(ib, d0g(ib) + 4, h0g(ib) + 6), look: [0, 0, -170], label: 'Press Box' },
      home: { pos: [0, 5.6, 4], look: [0, 14, -300], walk: true, label: 'Home Plate' },
      mound: { pos: [0, 6.6, -57], look: [0, 3.5, 0], walk: true, label: 'Mound' },
      center: { pos: [0, 5.8, -cfR], look: [0, 6, 0], walk: true, label: 'Center Field' },
      upper: { pos: seatAt(iu, d0g(iu) + dUg(iu) * 0.6, h0g(iu) + sU * dUg(iu) * 0.6 + 4.5), look: [0, 0, -150], label: hasUpper ? 'Upper Deck' : 'Suite Level' },
      bleachers: { pos: [blR * Math.sin(blA), wallH(spec, -28) + 3 + 0.45 * D * 0.55 + 4.5, -blR * Math.cos(blA)], look: [0, 0, -40], label: 'Bleachers' },
    };
    for (const v of Object.values(this.views)) v.dir = dirFrom(v.pos, v.look);
    this.orbitTarget = new THREE.Vector3(0, 0, -cf * 0.45);

    // ---- surroundings tools (ctx.tools.env); everything they make goes into parts.surroundings
    const env = makeEnvTools({ G, parts, lod, mat, fieldPoly });
    this.env = env;

    // ---- hand-detailed additions (Phase 3)
    if (detail && detail.build) {
      const remove = (obj) => { if (!obj) return; (Array.isArray(obj) ? obj : [obj]).forEach((o) => { if (o && o.parent) o.parent.remove(o); }); };
      detail.build({
        THREE, G, rec, spec, cfg, parts, views: this.views, add, lam, mat, remove, park: this,
        M, MAT: { WALL, SEAT, CREAM, FACADE, SHADE }, C,
        paths: { wallPts, wallDeg, wallN, bPts, bN, fieldPoly },
        dims: { f, maxR, cf, dL, sL, lowTop, d0, h0, dU, sU, dEnd, hTop, D, ofSlope: of.slope, i0, i1, halfW, zBack, zFront, roofY, N1,
          deckAt: { dL: dLg, lowTop: lowTopg, d0: d0g, h0: h0g, dU: dUg, dEnd: dEndg, hTop: hTopg } },
        lod,
        tools: { env, compass, rail: railTool, aisles: aisleTool, sweepSolid, textTexture, normalsFor, insidePoly, mixHex, clamp, wallXZ, wallR, wallH, D2R, span, cut,
          foulAt: (t, d, y) => { const i = Math.round(clamp(t, 0, 1) * N1); return new THREE.Vector3(bPts[i][0] + bN[i][0] * d, y, bPts[i][1] + bN[i][1] * d); },
          wallAt: (deg, out, y) => { const r = wallR(spec, deg) + out, a = deg * D2R; return new THREE.Vector3(r * Math.sin(a), y, -r * Math.cos(a)); } },
      });
      for (const v of Object.values(this.views)) if (!v.dir) v.dir = dirFrom(v.pos, v.look);
    }
    this._finish(G, parts, { maxR, cf });
    this.setTime(7, 4, 17);                       // default: July 4, 5:00 pm local time at the park
    this.setView('aerial', true);
  }

  // After the build: matte standard materials for any Lambert or Phong material a module made, merged surroundings,
  // shadow flags, and the sun's shadow camera fitted to the park (not the surroundings).
  _finish(G, parts, { maxR, cf }) {
    const conv = new Map();
    const toStd = (m) => {
      if (!m || !(m.isMeshLambertMaterial || m.isMeshPhongMaterial)) return m;
      let s = conv.get(m); if (s) return s;
      s = new THREE.MeshStandardMaterial({ color: m.color, map: m.map, emissive: m.emissive, emissiveMap: m.emissiveMap, emissiveIntensity: m.emissiveIntensity, alphaMap: m.alphaMap,
        transparent: m.transparent, opacity: m.opacity, side: m.side, depthWrite: m.depthWrite, depthTest: m.depthTest, alphaTest: m.alphaTest, vertexColors: m.vertexColors,
        wireframe: m.wireframe, flatShading: m.flatShading, fog: m.fog, polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits,
        visible: m.visible, blending: m.blending, colorWrite: m.colorWrite, roughness: 0.88, metalness: 0 });
      s.name = m.name; s.userData = m.userData; conv.set(m, s); return s;
    };
    mergeSurroundings(parts.surroundings);
    const box = new THREE.Box3(), tmp = new THREE.Box3(), fbox = new THREE.Box3(), near = maxR + 330, cz0 = -cf * 0.42;
    G.updateMatrixWorld(true);
    const isSur = (o) => { for (let p = o; p; p = p.parent) if (p === parts.surroundings) return true; return false; };
    G.traverse((o) => {
      if (!o.isMesh && !o.isLine && !o.isPoints) return;
      o.material = Array.isArray(o.material) ? o.material.map(toStd) : toStd(o.material);
      if (!o.isMesh) return;
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of ms) if (m.isMeshBasicMaterial) m.toneMapped = false;            // unlit signs and screens keep their painted colours
      for (const m of ms) nightPatch(m);                                                // flood light, lamp glow (shared night uniforms)
      const solid = ms.some((m) => !m.transparent && m.visible !== false && m.colorWrite !== false);
      o.castShadow = solid && !o.userData.noCast; o.receiveShadow = true;
      if (o.visible && solid && !o.userData.noFit && !isSur(o)) {
        if (o.isInstancedMesh) { o.computeBoundingBox(); tmp.copy(o.boundingBox); } else { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); tmp.copy(o.geometry.boundingBox); }
        if (!tmp.isEmpty()) {
          box.union(tmp.applyMatrix4(o.matrixWorld));
          // the bowl and what stands at it (for the flood light): a mesh that reaches far out (a landmark, a long building, a parked roof) does not count
          if (Math.max(-tmp.min.x, tmp.max.x, cz0 - tmp.min.z, tmp.max.z - cz0) <= near && tmp.max.y - tmp.min.y <= 2.5 * Math.max(tmp.max.x - tmp.min.x, tmp.max.z - tmp.min.z)) fbox.union(tmp);   // and no slender tower
        }
      }
    });
    // shadow camera: the park's bounding box, clamped to a disc around the park so that large far-off parts do not blur it
    const cz = -cf * 0.42, lim = maxR + 520;
    if (box.isEmpty()) box.set(new THREE.Vector3(-lim, -3, cz - lim), new THREE.Vector3(lim, 200, cz + lim));
    box.min.x = Math.max(box.min.x, -lim); box.max.x = Math.min(box.max.x, lim); box.min.z = Math.max(box.min.z, cz - lim); box.max.z = Math.min(box.max.z, cz + lim);
    box.min.y = Math.max(box.min.y, -3); box.max.y = Math.min(Math.max(box.max.y, 10), 700);
    this.shadowBox = box;
    // flood light extent: the bounding radius of the bowl (the meshes that stay near it) and its roof line; a moving roof counts for the height
    const fb = fbox.isEmpty() ? box : fbox, fc = fb.getCenter(new THREE.Vector3()), fs = fb.getSize(new THREE.Vector3());
    let ftop = Math.min(fb.max.y, 700);
    for (const r of this.roof || []) if (r.panel && r.panel.isObject3D) { tmp.setFromObject(r.panel); if (!tmp.isEmpty()) ftop = Math.max(ftop, Math.min(700, tmp.max.y + Math.max(0, (r.closedY ?? 0) - (r.openY ?? 0)))); }
    const dome = (this.rec && this.rec.roof === 'fixed') || this.lightsDefault === 'on';     // a fixed dome is lit over its whole height (no dark cap)
    NIGHT.nPark.value.set(fc.x, fc.z, Math.max(300, 0.5 * Math.hypot(fs.x, fs.z)), dome ? ftop + 30 : Math.max(60, ftop * 0.8 - 20));
    this.flood = NIGHT.nPark.value;                 // for tests: (centre x, centre z, radius, roof line)
    this._fitShadow();
  }
  // Aims the sun and its shadow camera at the park box (called after the build and when the time changes).
  _fitShadow() {
    if (!this.shadowBox) return;
    const box = this.shadowBox, sun = this.sun, ctr = box.getCenter(new THREE.Vector3()), cam = sun.shadow.camera;
    sun.target.position.copy(ctr); sun.position.copy(ctr).addScaledVector(this.sunDir, 3000); sun.updateMatrixWorld(); sun.target.updateMatrixWorld();
    cam.position.copy(sun.position); cam.lookAt(ctr); cam.updateMatrixWorld();
    const lo = new THREE.Vector3(Infinity, Infinity, Infinity), hi = new THREE.Vector3(-Infinity, -Infinity, -Infinity), v = new THREE.Vector3();
    for (let i = 0; i < 8; i++) { v.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).applyMatrix4(cam.matrixWorldInverse); lo.min(v); hi.max(v); }
    cam.left = lo.x - 2; cam.right = hi.x + 2; cam.bottom = lo.y - 2; cam.top = hi.y + 2; cam.near = Math.max(1, -hi.z - 50); cam.far = -lo.z + 50; cam.updateProjectionMatrix();
    this._shadowDirty = false; this.renderer.shadowMap.needsUpdate = true;
  }

  // ---- sun, sky, night
  // Local date and clock time at the park (year 2026). hours: decimal 0..24. Sun, sky, fog, lights and shadows follow at once.
  setTime(month, day, hours) {
    month = clamp(Math.round(month) || 7, 1, 12); day = clamp(Math.round(day) || 1, 1, new Date(Date.UTC(2026, month, 0)).getUTCDate()); hours = clamp(+hours || 0, 0, 24);
    const p = sunPosition(localToUtc(month, day, hours, this.zone || 'America/New_York'), this.geo ? this.geo.lat : 40, this.geo ? this.geo.lon : -75);
    this.time = { month, day, hours, az: p.az, alt: p.alt };
    // compass direction a -> model (sin(a - bearing), 0, -cos(a - bearing)); toward the sun
    const r = (p.az - (this.bearing ?? 45)) * D2R, ca = Math.cos(Math.max(p.alt, 0) * D2R);
    this.sunDir.set(Math.sin(r) * ca, Math.sin(Math.max(p.alt, 0) * D2R), -Math.cos(r) * ca).normalize();
    this._applyLight(); return this.getTime();
  }
  getTime() { const t = this.time; return { month: t.month, day: t.day, hours: t.hours, az: t.az, alt: t.alt, night: this._night || 0, lights: !!this._lightsOn }; }
  // 'auto' (on when the sun is under 6 degrees or the roof is closed), 'on', 'off'
  setLights(mode) { if (['auto', 'on', 'off'].includes(mode)) { this.lightsMode = mode; this._applyLight(); } return this.lightsMode; }
  _applyLight() {
    const h = this.time.alt ?? 40, sun = this.sun, hemi = this.hemi;
    // sun: full by day, orange and weaker under 10 degrees, gone just under the horizon
    const day = smooth(-0.8, 22, h), low = 1 - smooth(1, 12, h);
    sun.intensity = SUN * (h <= -0.8 ? 0 : 0.18 + 0.82 * smooth(-0.8, 22, h) ** 0.6) * (h <= -0.8 ? 0 : 1);
    sun.color.set('#fff0d2').lerp(_col.set('#ff9a52'), low * 0.85);
    // sky light: warm paper by day, deep blue in twilight, very weak navy at night
    const tw = 1 - smooth(-6, 2, h), nt = 1 - smooth(-12, -5, h);
    hemi.intensity = HEMI * (0.3 + 0.7 * smooth(-7, 6, h)) * (1 - 0.25 * low * (1 - tw));
    hemi.color.set('#f4f0e2').lerp(_col.set('#f2d2ae'), low * (1 - tw)).lerp(_col.set('#4f6496'), tw).lerp(_col.set('#34477a'), nt);
    hemi.groundColor.set('#8a7658').lerp(_col.set('#6f5a48'), low).lerp(_col.set('#2a2630'), tw).lerp(_col.set('#16151c'), nt);
    // background gradient and fog
    const [c0, c1, c2, fog] = skyAt(h), g = this.skyTex.image.getContext('2d'), H = this.skyTex.image.height;
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c0); gr.addColorStop(0.5, c1); gr.addColorStop(1, c2);
    g.fillStyle = gr; g.fillRect(0, 0, this.skyTex.image.width, H); this.skyTex.needsUpdate = true;
    this.scene.fog.color.set(fog);
    // low sun: the far ground fades into the fog colour, so the fog follows the light on flat ground (no bright ring round the model)
    const flat = (sun.intensity * Math.sin(Math.max(h, 0) * D2R) + hemi.intensity) / (SUN * 0.64 + HEMI);
    this.scene.fog.color.multiplyScalar(1 - (1 - clamp(0.3 + 0.7 * flat, 0.3, 1)) * smooth(-8, -4, h));
    this._night = 1 - smooth(-7, 1, h);
    this.stars.material.opacity = 0.9 * (1 - smooth(-9, -3, h)); this.stars.visible = this.stars.material.opacity > 0.01;
    // lights: auto = on under 6 degrees or with a closed roof (a closed retractable roof, or a fixed dome)
    const closed = (this.roof && this.roofGoal === 1) || (this.rec && this.rec.roof === 'fixed');
    const on = (this._lightsOn = this.lightsMode === 'on' || (this.lightsMode === 'auto' && (h < 6 || !!closed)));
    const dark = 1 - smooth(-6, 8, h);
    NIGHT.nFlood.value = on ? 0.1 + 0.62 * dark : 0;
    NIGHT.nLamp.value = on ? 0.35 + 0.65 * dark : 0;
    NIGHT.nWin.value = 0.8 * (1 - smooth(-5, 3, h));
    // shadows: re-aim and redraw at most once per frame (high level only, not with the sun down)
    this._shadowDirty = this.lod === 'high' && sun.intensity > 0;
  }
  // Screen angle of north (degrees, clockwise from screen up) for a north arrow.
  northAngle() {
    const f = this.camera.getWorldDirection(_v3), b = (this.bearing ?? 45) * D2R;
    let fx = f.x, fz = f.z;
    if (fx * fx + fz * fz < 1e-6) { const u = _v3b.set(0, 1, 0).applyQuaternion(this.camera.quaternion); fx = u.x; fz = u.z; }   // straight down: screen up
    const nx = -Math.sin(b), nz = -Math.cos(b);                 // compass 0 in model space
    return Math.atan2(nx * -fz + nz * fx, nx * fx + nz * fz) / D2R;
  }
  _makeStars() {
    const n = 1400, pos = new Float32Array(n * 3), R = rng(4242);
    for (let i = 0; i < n; i++) {
      const z = 0.04 + 0.96 * R(), a = R() * Math.PI * 2, rr = Math.sqrt(1 - z * z);
      pos.set([rr * Math.cos(a) * 9000, z * 9000, rr * Math.sin(a) * 9000], i * 3);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({ color: '#f4ead0', size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
    const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = -1; p.visible = false; return p;
  }

  _placeRoof() {
    if (!this.roof) return;
    const t = this.roofT, s = t * t * (3 - 2 * t);
    for (const r of this.roof) r.panel.position.set(0, r.openY + (r.closedY - r.openY) * s, r.openZ + (r.closedZ - r.openZ) * s);
  }
  toggleRoof() { if (!this.roof) return null; this.roofGoal = this.roofGoal ? 0 : 1; if (RM.matches) { this.roofT = this.roofGoal; this._placeRoof(); this.renderer.shadowMap.needsUpdate = true; } this._applyLight(); return this.roofGoal === 1; }

  setView(name, instant = false) {
    const v = this.views[name]; if (!v) return;
    this.view = name; this.walk = !!v.walk;
    const pos = new THREE.Vector3(...v.pos);
    const target = v.orbit ? (v.look ? new THREE.Vector3(...v.look) : this.orbitTarget.clone()) : pos.clone().addScaledVector(v.dir, 1);   // an orbit view turns about its look point
    const c = this.controls;
    const apply = () => {
      c.enabled = true; c.enableZoom = !!v.orbit; c.enablePan = false;
      c.rotateSpeed = v.orbit ? 0.6 : -0.3;
      c.minDistance = v.orbit ? 80 : 1; c.maxDistance = v.orbit ? 6000 : 1;
      c.minPolarAngle = v.orbit ? 0.05 : 0.5; c.maxPolarAngle = v.orbit ? 1.5 : 2.5;
    };
    if (instant || RM.matches) { this.camera.position.copy(pos); c.target.copy(target); apply(); c.update(); this.tween = null; return; }
    c.enabled = false; c.minDistance = 0; c.maxDistance = Infinity; c.minPolarAngle = 0; c.maxPolarAngle = Math.PI;
    this.tween = { t: 0, p0: this.camera.position.clone(), t0: c.target.clone(), p1: pos, t1: target, done: apply };
  }

  start() { if (this.running) return; this.running = true; this.resize(); this.clock.getDelta(); const loop = () => { if (!this.running) return; this.frame(); this.raf = requestAnimationFrame(loop); }; loop(); }
  stop() { this.running = false; cancelAnimationFrame(this.raf); this.keys.clear(); }

  frame() {
    const dt = Math.min(0.05, this.clock.getDelta()), c = this.controls;
    c.enableDamping = !RM.matches;
    if (this.tween && RM.matches) this.tween.t = 1;
    if (this.tween) {
      const tw = this.tween; tw.t = Math.min(1, tw.t + dt / 1.1);
      const s = tw.t * tw.t * (3 - 2 * tw.t);
      this.camera.position.lerpVectors(tw.p0, tw.p1, s); c.target.lerpVectors(tw.t0, tw.t1, s); this.camera.lookAt(c.target);
      if (tw.t >= 1) { this.tween = null; tw.done(); c.update(); }
    } else {
      if (this.walk && this.keys.size) {
        const fwd = new THREE.Vector3().subVectors(c.target, this.camera.position); fwd.y = 0; fwd.normalize();
        const right = new THREE.Vector3(-fwd.z, 0, fwd.x), k = this.keys, mv = new THREE.Vector3();
        if (k.has('w') || k.has('arrowup')) mv.add(fwd); if (k.has('s') || k.has('arrowdown')) mv.sub(fwd);
        if (k.has('d') || k.has('arrowright')) mv.add(right); if (k.has('a') || k.has('arrowleft')) mv.sub(right);
        if (mv.lengthSq()) {
          mv.normalize().multiplyScalar((k.has('shift') ? 75 : 30) * dt);
          const nx = this.camera.position.x + mv.x, nz = this.camera.position.z + mv.z;
          const pad = 4;
          if (insidePoly(this.fieldPoly, nx + Math.sign(mv.x) * pad, nz + Math.sign(mv.z) * pad)) { this.camera.position.add(mv); c.target.add(mv); }
        }
      }
      c.update();
    }
    if (this.roof && this.roofT !== this.roofGoal) {   // reduced motion: the roof jumps to its end position
      this.roofT = RM.matches ? this.roofGoal : clamp(this.roofT + Math.sign(this.roofGoal - this.roofT) * dt / 3, 0, 1);
      this._placeRoof(); this.renderer.shadowMap.needsUpdate = true;
    }
    // near plane grows with the orbit distance, so that far views of the surroundings keep their depth precision
    if (this._shadowDirty) this._fitShadow();             // time changed: re-aim the shadow camera, redraw the map (once per frame)
    this.stars.position.copy(this.camera.position);
    if (this.onFrame) this.onFrame();
    const near = clamp(this.camera.position.distanceTo(c.target) / 300, 0.5, 8);
    if (Math.abs(near - this.camera.near) > 0.05) { this.camera.near = near; this.camera.updateProjectionMatrix(); }
    this.renderer.render(this.scene, this.camera);
  }
}
