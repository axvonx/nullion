// browser/y3t (round 9, version Y): the mountain town on market day (X made richer)
// Needs T3 (the kit) in scope.
{
const K = T3, { waterSurface } = T3, { THREE, V, ramp, hash2, vnoise, tnoise, rng, mat } = K;
const c01 = (v) => Math.max(0, Math.min(1, v));
const ss = (a, b, x) => { const t = c01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mixn = (a, b, t) => a + (b - a) * t;
const DEG = Math.PI / 180;
// ---- ramps shared by the mountain layers -----------------------------------------------------------------------------------
const RD0 = {
  sky: ['#2c68b0', '#86c4ee', '#eef9ff', 8], cloud: ['#92aecb', '#e2eef8', '#ffffff', 6],
  snow: ['#5b76a8', '#cfe0f0', '#ffffff', 8], rock: ['#221e26', '#58545e', '#a09ca6', 7], rockW: ['#3a2a22', '#7a5c48', '#b8947a', 5],
  pine: ['#0c2a22', '#2c6a48', '#78b070', 6], grass: ['#3a4a22', '#8a9a48', '#d0d27c', 5],
  slate: ['#1a2230', '#4a586c', '#a0b0c4', 6], wood: ['#241408', '#7a5232', '#d0a470', 7], woodD: ['#120a06', '#3c2818', '#80583a', 5],
  wash: ['#6a6460', '#eee6d4', '#ffffff', 6], ochre: ['#5c3c1c', '#d09a50', '#f8d890', 6],
  red: ['#3c0c0c', '#b0302a', '#f0806a', 6], blue: ['#10284c', '#2c64b0', '#88b8ec', 6], green: ['#0c2c1c', '#2a7a4c', '#88d09a', 6], yellow: ['#503c0c', '#e0b424', '#fcec98', 6],
  iron: ['#10141a', '#3a424c', '#a0acb8', 6], brass: ['#3c2808', '#a07a20', '#f0d070', 5], glass: ['#1a2638', '#5a7ea0', '#d8f0ff', 5],
  csea: ['#8aa6c4', '#e8f2fa', '#ffffff', 6], dark: ['#06060a', '#1c1a20', '#46424a', 4],
};
// a lit page: header bar, side column, picture block, text lines (the browser's idea: a page is boxes that get painted)
const pageTex = () => K.canvasTex(64, (x, y) => {
  const hc = (r, g, b, k = 1) => [r * k, g * k, b * k], n = (hash2(x, y) - 0.5) * 0.06;
  if (x < 2 || y < 2 || x > 61 || y > 61) return hc(60, 50, 40);
  if (y < 10) return x < 12 ? hc(230, 70, 50, 1 + n) : hc(40, 90, 190, 1 + n);
  if (x < 16) return (y % 8 < 5) ? hc(250, 220, 100, 1 + n) : hc(60, 60, 70);
  if (y < 34 && x > 22) return ((x + y) % 11 < 4) ? hc(240, 150, 50, 1 + n) : hc(70, 170, 100, 1 + n);
  return (y % 5 < 3 && x < 58 - (y % 3) * 8) ? hc(250, 246, 235, 1 + n) : hc(70, 76, 96);
}, { colour: true });
const RDx = {};
const RM = (extra) => { const all = { ...RD0, ...extra }; const R = Object.fromEntries(Object.entries(all).map(([k, [a, b, c, n]]) => [k, ramp(a, b, c, n)])); const MID = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, v[1]])); return { R, MID }; };
// ---- textures ----------------------------------------------------------------------------------------------------------------
const snowTex = () => K.canvasTex(64, (x, y) => 0.93 + (tnoise(x / 10, y / 10, 6.4) - 0.5) * 0.12 + (tnoise(x / 3, y / 3, 21) - 0.5) * 0.05 + (tnoise(x / 20, y / 2.5, 3.2) - 0.5) * 0.12 + (hash2(x * 3, y * 7) > 0.985 ? 0.07 : 0));
const rockTex = () => K.canvasTex(64, (x, y) => {
  const st = Math.sin(y * 0.55 + tnoise(x / 14, y / 5, 4) * 5) * 0.5 + 0.5, cr = Math.abs(tnoise(x / 9 + 3, y / 6, 7) - 0.5) < 0.03;
  return (cr ? 0.5 : 0.8) + st * 0.1 + (tnoise(x / 4, y / 4, 16) - 0.5) * 0.16 + (hash2(x, y) - 0.5) * 0.06;
});
const grassTex = () => K.canvasTex(64, (x, y) => 0.84 + (tnoise(x / 1.5, y / 6, 42) - 0.5) * 0.3 + (tnoise(x / 9, y / 9, 7) - 0.5) * 0.12);
const barkTex = () => K.canvasTex(32, (x, y) => 0.8 + (tnoise(x / 2, y / 8, 16) - 0.5) * 0.3 + (hash2(x, y) - 0.5) * 0.06);
const cloudTex = () => K.canvasTex(128, (x, y) => 0.8 + 0.2 * (tnoise(x / 22, y / 22, 128 / 22) * 0.55 + tnoise(x / 9, y / 9, 128 / 9) * 0.3 + tnoise(x / 4, y / 4, 32) * 0.15));
// ---- merged geometry: everything static is collected per material and flushed as one mesh each --------------------------------
function mergeGeos(list) {
  let nv = 0, ni = 0, vc = false;
  for (const g of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; vc ||= !!g.attributes.color; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), col = vc ? new Float32Array(nv * 3).fill(1) : null, idx = new Uint32Array(ni);
  let ov = 0, oi = 0;
  for (const g of list) {
    const n = g.attributes.position.count; pos.set(g.attributes.position.array, ov * 3);
    if (g.attributes.normal) nor.set(g.attributes.normal.array, ov * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, ov * 2);
    if (col && g.attributes.color) col.set(g.attributes.color.array, ov * 3);
    if (g.index) { for (let i = 0; i < g.index.count; i++) idx[oi + i] = g.index.array[i] + ov; oi += g.index.count; } else { for (let i = 0; i < n; i++) idx[oi + i] = ov + i; oi += n; }
    ov += n;
  }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); o.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (col) o.setAttribute('color', new THREE.BufferAttribute(col, 3));
  o.setIndex(new THREE.BufferAttribute(idx, 1)); return o;
}
function Coll() {
  const map = new Map(); let M = new THREE.Matrix4(); const stack = [];
  const api = {
    push(x = 0, y = 0, z = 0, yaw = 0) { stack.push(M); M = M.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, -z)).multiply(new THREE.Matrix4().makeRotationY(-yaw * DEG)); },
    pop() { M = stack.pop(); },
    geo(m, g, { uv = null, swap = false, col = null } = {}) {
      g.applyMatrix4(M);
      if (uv) K.worldUV(g, uv[0], uv[1] ?? uv[0], { swap }); else if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      if (col) { const a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = col.r; a[i + 1] = col.g; a[i + 2] = col.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
      if (!map.has(m)) map.set(m, []); map.get(m).push(g); return api;
    },
    box(m, x0, x1, y0, y1, z0, z1, o) { const g = new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, -(z0 + z1) / 2); return api.geo(m, g, o); },
    // a flat polygon from scene points (convex), the front facing `face` (scene direction)
    poly(m, pts, face, o) { const g = K.poly(pts, m, { face }).geometry; return api.geo(m, g, o); },
    // a prism between two scene points (round), r radius
    rod(m, a, b, r, seg = 6, o) { const A = V(...a), B = V(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), seg); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); g.applyQuaternion(q); const c = A.clone().addScaledVector(d, 0.5); g.translate(c.x, c.y, c.z); return api.geo(m, g, o ?? { uv: [0.6, 0.6] }); },
    // a gabled roof over a footprint: ridge along x (or z), eaves at y0, ridge at y1; overhang o
    gable(mRoof, mWall, x0, x1, y0, y1, z0, z1, o = 0.3, ridgeX = true, uvr = [1, 1]) {
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      if (ridgeX) {
        const a = [x0 - o, y0, z0 - o], b = [x1 + o, y0, z0 - o], c = [x1 + o, y1, cz], d = [x0 - o, y1, cz], e = [x0 - o, y0, z1 + o], f = [x1 + o, y0, z1 + o];
        api.poly(mRoof, [a, b, c, d], [0, 0.7, -0.7], { uv: uvr, swap: true }); api.poly(mRoof, [d, c, f, e], [0, 0.7, 0.7], { uv: uvr, swap: true });
        api.poly(mWall, [[x0, y0, z0], [x0, y0, z1], [x0, y1, cz]], [-1, 0, 0], { uv: [1, 1] }); api.poly(mWall, [[x1, y0, z0], [x1, y0, z1], [x1, y1, cz]], [1, 0, 0], { uv: [1, 1] });
      } else {
        const a = [x0 - o, y0, z0 - o], b = [x0 - o, y0, z1 + o], c = [cx, y1, z1 + o], d = [cx, y1, z0 - o], e = [x1 + o, y0, z0 - o], f = [x1 + o, y0, z1 + o];
        api.poly(mRoof, [a, b, c, d], [-0.7, 0.7, 0], { uv: uvr, swap: true }); api.poly(mRoof, [d, c, f, e], [0.7, 0.7, 0], { uv: uvr, swap: true });
        api.poly(mWall, [[x0, y0, z0], [x1, y0, z0], [cx, y1, z0]], [0, 0, -1], { uv: [1, 1] }); api.poly(mWall, [[x0, y0, z1], [x1, y0, z1], [cx, y1, z1]], [0, 0, 1], { uv: [1, 1] });
      }
      return api;
    },
    flush(parent, { cast = true, receive = true } = {}) {
      for (const [m, list] of map) { const mesh = new THREE.Mesh(mergeGeos(list), m); mesh.castShadow = cast; mesh.receiveShadow = receive; mesh.frustumCulled = false; parent.add(mesh); }
      map.clear();
    },
  };
  return api;
}
// a heightfield over scene x (columns) and z (rows, away); h(x, z) -> y; col(x, z, y, n) -> THREE.Color for vertex colour
function terrain(xs, zs, h, m, { col = null, uv = [3, 3] } = {}) {
  const nc = xs.length, pos = new Float32Array(zs.length * nc * 3), cl = col ? new Float32Array(zs.length * nc * 3) : null, idx = [], hs = [];
  zs.forEach((z, r) => xs.forEach((x, c) => { const y = h(x, z), i = (r * nc + c) * 3; pos[i] = x; pos[i + 1] = y; pos[i + 2] = -z; hs.push(y); }));
  for (let r = 0; r + 1 < zs.length; r++) for (let c = 0; c + 1 < nc; c++) { const a = r * nc + c, b = a + 1, d = a + nc, e = d + 1; idx.push(a, b, d, b, e, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  if (col) { const n = g.attributes.normal; zs.forEach((z, r) => xs.forEach((x, c) => { const i = (r * nc + c), k = col(x, z, pos[i * 3 + 1], n.getY(i)); cl[i * 3] = k.r; cl[i * 3 + 1] = k.g; cl[i * 3 + 2] = k.b; })); g.setAttribute('color', new THREE.BufferAttribute(cl, 3)); }
  const uvs = new Float32Array(zs.length * nc * 2); for (let i = 0; i < zs.length * nc; i++) { uvs[i * 2] = pos[i * 3] / uv[0]; uvs[i * 2 + 1] = -pos[i * 3 + 2] / uv[1]; }
  g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  const mesh = new THREE.Mesh(g, m); mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; return mesh;
}
// geometric spacing from a to b (a > 0): dense near, sparse far
const geom = (a, b, k) => { const o = []; for (let v = a; v < b; v = Math.max(v * k, v + 0.05)) o.push(v); o.push(b); return o; };
const sym = (half, k, a = 0.4) => { const p = geom(a, half, k); return [...p.map((v) => -v).reverse(), 0, ...p]; };
const colOf = (hex, k = 1) => { const c = K.hx(hex).map((v) => Math.min(255, v * k)); return new THREE.Color(K.toHex(c)); };
// pine trees: instanced stacked cones with a trunk, per-instance tone; pts [[x, z, height]] with y from yAt
function forest(pts, yAt, mats, seed = 3, snowy = 0.5) {
  const g = new THREE.Group(), R = rng(seed), N = pts.length;
  if (!N) return g;
  const cones = [0, 1, 2].map((k) => { const im = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 7), mats.pine, N); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; return im; });
  const tr = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.7, 1, 5), mats.bark, N); tr.castShadow = tr.receiveShadow = true; tr.frustumCulled = false;
  const o = new THREE.Object3D();
  pts.forEach(([x, z, h], i) => {
    const y = yAt(x, z), w = h * (0.26 + R() * 0.06), snow = R() < snowy;
    o.rotation.set(0, R() * 6, 0);
    o.position.copy(V(x, y + h * 0.1, z)); o.scale.set(w * 0.16, h * 0.2, w * 0.16); o.updateMatrix(); tr.setMatrixAt(i, o.matrix);
    [[0.0, 1.0, 0.5], [0.3, 0.76, 0.42], [0.58, 0.52, 0.34]].forEach(([b, s, ht], k) => {
      o.position.copy(V(x, y + h * (0.14 + b * 0.7) + (h * ht) / 2, z)); o.scale.set(w * s * 1.6, h * ht, w * s * 1.6); o.updateMatrix(); cones[k].setMatrixAt(i, o.matrix);
      const t = 0.8 + R() * 0.35, c = snow ? colOf('#9fb8b0', t * (1.05 + k * 0.1)) : colOf('#5f9060', t * (0.9 + k * 0.1)); cones[k].setColorAt(i, c);
    });
  });
  for (const c of cones) { c.instanceMatrix.needsUpdate = true; c.instanceColor.needsUpdate = true; g.add(c); }
  tr.count = N; g.add(tr); return g;
}
// a catenary between two scene points as a thin tube that tapers r0 -> r1 (so a far cable stays about a pixel wide); sag in metres
function cableTube(a, b, sag, r0, r1, seg = 40) {
  const P = []; for (let i = 0; i <= seg; i++) { const t = i / seg; P.push(V(mixn(a[0], b[0], t), mixn(a[1], b[1], t) - sag * 4 * t * (1 - t), mixn(a[2], b[2], t))); }
  const pos = [], idx = [], up = new THREE.Vector3(0, 1, 0), S = 4;
  P.forEach((p, i) => {
    const t = (P[Math.min(seg, i + 1)].clone().sub(P[Math.max(0, i - 1)])).normalize(), n = new THREE.Vector3().crossVectors(t, up).normalize(), bb = new THREE.Vector3().crossVectors(t, n), r = mixn(r0, r1, i / seg);
    for (let k = 0; k < S; k++) { const ang = (k / S) * Math.PI * 2 + 0.78; pos.push(p.x + (n.x * Math.cos(ang) + bb.x * Math.sin(ang)) * r, p.y + (n.y * Math.cos(ang) + bb.y * Math.sin(ang)) * r, p.z + (n.z * Math.cos(ang) + bb.z * Math.sin(ang)) * r); }
  });
  for (let i = 0; i < seg; i++) for (let k = 0; k < S; k++) { const a0 = i * S + k, a1 = i * S + ((k + 1) % S), b0 = a0 + S, b1 = a1 + S; idx.push(a0, b0, a1, a1, b0, b1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); K.worldUV(g, 1, 1); return g;
}
// the cloud sea: a lumpy sheet whose tops catch the sun; x, z extent, base y
function cloudSea(m, { x = 500, z0 = 1, z1 = 900, y = -30, amp = 3.2, seed = 1 } = {}) {
  const xs = sym(x, 1.12, 2), zs = geom(z0, z1, 1.07);
  const h = (px, pz) => y + amp * (vnoise(px / 16 + seed, pz / 16) * 0.55 + vnoise(px / 6 + 9, pz / 6) * 0.3 + vnoise(px / 2.2 + 4, pz / 2.2) * 0.15) - amp * 0.5;
  const mesh = terrain(xs, zs, h, m, { uv: [40, 40], col: (px, pz, py) => colOf('#9ab2d4').lerp(new THREE.Color(1, 1, 1), Math.pow(c01((py - (y - amp * 0.5)) / amp), 0.8)) });
  mesh.castShadow = false; return mesh;
}

// cumulus heaps standing on the cloud sheet: instanced ellipsoids (lit, not shadow-casting), denser nearer the edge of the world we look at
function cloudPuffs(m, { y = -30, n = 420, seed = 5, x0 = -300, x1 = 300, z0 = 12, z1 = 420, rmin = 5, rmax = 14, zpow = 1.6, keep = () => true } = {}) {
  const R0 = rng(seed), im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), m, n), o = new THREE.Object3D(); let k = 0;
  for (let tries = 0; tries < n * 6 && k < n; tries++) {
    const z = z0 + (z1 - z0) * Math.pow(R0(), zpow), x = x0 + (x1 - x0) * R0(); if (!keep(x, z)) continue;
    const r = (rmin + (rmax - rmin) * R0()) * (0.6 + z / 400), yy = y + r * (0.1 + 0.3 * R0());
    o.position.copy(V(x, yy, z)); o.rotation.set(R0() * 3, R0() * 3, 0); o.scale.set(r * 1.5, r * 0.55, r * 1.1); o.updateMatrix(); im.setMatrixAt(k, o.matrix);
    im.setColorAt(k, colOf('#ffffff').lerp(new THREE.Color(0.62, 0.72, 0.86), R0() * 0.35)); k++;
  }
  if (!k) throw new Error('cloudPuffs: no heap found a place (check keep())');
  im.count = k; im.instanceColor.needsUpdate = true; im.frustumCulled = false; im.castShadow = false; im.receiveShadow = false; return im;
}
// little people: a capsule body, a head, a coloured coat (instanced); pts [[x, z, ySurface, coatIdx, heightScale]]
function crowd(pts, mats, coats) {
  const g = new THREE.Group(), N = pts.length;
  const body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.22, 0.85, 3, 6), mats.coat, N), head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.14, 6, 5), mats.skin, N), legs = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.15, 0.15, 0.55, 5), mats.dark, N);
  for (const im of [body, head, legs]) { im.castShadow = im.receiveShadow = true; im.frustumCulled = false; }
  const o = new THREE.Object3D();
  pts.forEach(([x, z, y, ci, s = 1], i) => {
    o.rotation.set(0, 0, 0); o.scale.set(s, s, s);
    o.position.copy(V(x, y + 0.28 * s, z)); o.updateMatrix(); legs.setMatrixAt(i, o.matrix);
    o.position.copy(V(x, y + 0.55 * s + 0.65 * s, z)); o.updateMatrix(); body.setMatrixAt(i, o.matrix); body.setColorAt(i, colOf(coats[ci % coats.length]));
    o.position.copy(V(x, y + 1.62 * s, z)); o.updateMatrix(); head.setMatrixAt(i, o.matrix);
  });
  body.instanceColor.needsUpdate = true; g.add(body, head, legs); return g;
}
// ---- titles (round 15): the layer's name in the world, one group per variant -------------------------------------------------
// a word as a grid of on/off cells, read off a canvas drawn at the font's own pixel size (pixel faces land on whole pixels)
function inkBitmap(text, font, size, weight = 400) {
  const spec = `${weight} ${size}px "${font}"`;
  if (!document.fonts.check(spec)) throw new Error(`browser/y3t titles: font not loaded: ${spec}`);
  const c = document.createElement('canvas'); c.width = size * text.length * 2 + 16; c.height = size * 3;
  const g = c.getContext('2d'); g.font = spec; g.textBaseline = 'top'; g.fillStyle = '#fff'; g.fillText(text, 4, 4);
  const d = g.getImageData(0, 0, c.width, c.height).data; let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
  const on = (x, y) => d[(y * c.width + x) * 4 + 3] >= 128;
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (on(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < 0) throw new Error(`browser/y3t titles: "${text}" drew no ink in ${spec}`);
  return { w: x1 - x0 + 1, h: y1 - y0 + 1, on: (x, y) => on(x + x0, y + y0) };
}
// a sign face: the bitmap at k texels per cell inside a padded field, an optional border; colours are [r, g, b]
function signTex(bm, { k = 2, pad = 2, border = 0, bg, fg, bd = fg }) {
  const w = (bm.w + pad * 2) * k, h = (bm.h + pad * 2) * k;
  return K.canvasTex(w, (x, y) => {
    if (border && (x < border || y < border || x >= w - border || y >= h - border)) return bd;
    const cx = Math.floor(x / k) - pad, cy = Math.floor(y / k) - pad;
    return cx >= 0 && cy >= 0 && cx < bm.w && cy < bm.h && bm.on(cx, cy) ? fg : bg;
  }, { h, colour: true });
}
const TITLE_TEXT = 'Browser', TITLE_REC = 'T2';
// ---- the scene wrapper: one world per shot, painted through the kit's frame ---------------------------------------------------
function defineScene(id, def) {
  const worlds = new Map(); let ST = null;
  const state = () => ST ??= def.init();
  const world = (P) => { const key = JSON.stringify(P); if (!worlds.has(key)) worlds.set(key, def.build(P, state())); return worlds.get(key); };
  function paint(img, fl, P, t, mask) {
    const w = world(P);
    w.update(fl.motion === false ? 0 : t);
    if (window.SP_MODE === 'props' && P.s === 'terraces') P3.furnish('browser/y3t', w.scene, w.cam, fl.motion === false ? 0 : t, { K, PAL: state().PAL, R: { ...R, ...CR } }); // critters (props3t/browser.critters.js), routed for the accepted terraces shot only
    return K.frame(w.scene, w.cam, img, { fl, pal: state().PAL, mask, spread: 0.08, grain: 0.03, edge: 0.45, crease: 0.18, ao: 0.4, ...(def.post ?? {}) });
  }
  SCENES[id] = {
    name: def.name, title: def.title, card: def.card, layer: def.layer, mode: 'full', ramps: def.R, s2: { default: 0.84 },
    takes: def.takes, titles: def.titles, thumbs: def.thumbs, pick: def.pick, pickWhy: def.pickWhy, landed: def.landed,
    render() { return { L: { amb: 0.4, key: { dir: [-0.5, -0.5, -0.6], i: 0.8 }, points: [], haze: { pos: 0.72, amt: 0.4 } }, notes: [], keepOut: def.keepOut ?? [{ x: 0, y: 0, w: 300, h: 30 }] }; },
    postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
    paint,
  };
}
// ---- browser: the mountain town on the upper slope ---------------------------------------------------------------------------
const { R, MID } = RM({
  pink: ['#6a3a3c', '#e0a28c', '#fde0cc', 5], pblue: ['#34506c', '#8cb2d2', '#e0f0fa', 5], mint: ['#2c5a46', '#9cd0b0', '#e4faea', 5], peach: ['#7a4a2c', '#f0b87c', '#ffe8c4', 5],
  tile: ['#481f1c', '#b05a3a', '#eca872', 6], crate: ['#3a2a18', '#9a7646', '#dab684', 5], straw: ['#5a4620', '#d8b868', '#fbe9a8', 5],
  tom: ['#400c08', '#d02a1c', '#f87a5a', 4], lem: ['#503c08', '#ecc020', '#fff29a', 4], grn: ['#0e3014', '#3c9a3c', '#a4e07a', 4], app: ['#401c08', '#c07034', '#f0b878', 4],
  marble: ['#4a4a52', '#dcd8d0', '#fffaf0', 6], glow: ['#6a3a10', '#ffc860', '#fff4c0', 5], gold: ['#5a3c08', '#d8a428', '#fff0a0', 5],
  cob: ['#443d38', '#9a8e7c', '#dccfb6', 7], water: ['#2a6890', '#74bde0', '#f6ffff', 6], sack: ['#5a4a34', '#cdb48a', '#f4e6c2', 5],
});
// the critters' own colours (props3t/browser.critters.js only; nothing in the set piece uses them, and they stay out of R
// so the page's grade never snaps a set-piece pixel to them): the tab-bug's blue and green, its orange tab, pale mouth and ink
const CR = { critter: ramp('#23386e', '#5b8ee6', '#b8d0fa', 5), crGreen: ramp('#1c5238', '#59c08a', '#b8f0d4', 5), crOrange: ramp('#6a3c10', '#e6a23c', '#ffd890', 4),
  crPale: ramp('#5a8070', '#dff5e8', '#ffffff', 3), crInk: ramp('#0c0e18', '#1c2030', '#4a5068', 3) };
const BANDS = [
  { name: 'sky', ramps: [R.sky, R.cloud], cool: false, s2To: '#586e88' },
  { name: 'ground', ramps: [R.snow, R.rock, R.rockW], cool: false },
  { name: 'csea', ramps: [R.csea, R.cloud], cool: false },
  { name: 'paint', ramps: [R.red, R.wash, R.yellow, R.blue, R.green], cool: false },
  { name: 'wash', ramps: [R.wash, R.ochre], cool: false },
  { name: 'metal', ramps: [R.iron, R.brass], cool: false },
  { name: 'wood', ramps: [R.wood, R.woodD], cool: false },
  { name: 'slate', ramps: [R.slate], cool: false },
  { name: 'glass', ramps: [R.glass, R.dark], cool: false },
  { name: 'pine', ramps: [R.pine, R.grass], cool: false },
  { name: 'pastel', ramps: [R.pink, R.pblue, R.mint, R.peach], cool: false },
  { name: 'tile', ramps: [R.tile], cool: false }, { name: 'crate', ramps: [R.crate, R.straw], cool: false }, { name: 'sack', ramps: [R.sack], cool: false },
  { name: 'produce', ramps: [R.tom, R.lem, R.grn, R.app], cool: false },
  { name: 'cob', ramps: [R.cob], cool: false }, { name: 'marble', ramps: [R.marble], cool: false }, { name: 'glow', ramps: [R.glow, R.blue, R.red, R.green], cool: false }, { name: 'gold', ramps: [R.gold], cool: false }, { name: 'water', ramps: [R.water], cool: false },
  { name: 'critter', ramps: [CR.critter, CR.crGreen, CR.crOrange, CR.crPale, CR.crInk], cool: false },
];
const AW = [['red', 'wash'], ['blue', 'wash'], ['green', 'wash'], ['yellow', 'wash']];
function init() {
  const PAL = K.palette(BANDS, { mode: 'full' });
  const B = (n) => PAL.band(n), M0 = (band, colour, o) => mat(B(band), colour, o);
  const T = { snow: snowTex(), rock: rockTex(), cloud: cloudTex(), ashlar: K.tex.ashlar({}), planks: K.tex.planks({}), tiles: K.tex.tiles({}), glass: K.tex.glass({}), plaster: K.tex.plaster({ seed: 5 }), plaster2: K.tex.plaster({ seed: 9 }), slats: K.tex.slats({}), stripes: AW.map(([c, w]) => K.tex.stripes(MID[c], MID[w])), cob: K.tex.cobbles({ seed: 3 }), flags: K.tex.flagstones({}), produce: K.tex.produce([MID.tom, MID.lem, MID.grn, MID.app]), weave: K.tex.weave({}), plaster3: K.tex.plaster({ seed: 14 }), page: pageTex() };
  const MT = {
    ground: M0('ground', '#ffffff', { map: T.snow }), stone: M0('ground', '#aaa3a0', { map: T.ashlar }), snowR: M0('ground', '#ffffff', { map: T.snow, side: THREE.DoubleSide }),
    cloud: M0('csea', '#ffffff', { map: T.cloud }), slate: M0('slate', MID.slate, { map: T.tiles, side: THREE.DoubleSide }),
    wood: M0('wood', MID.wood, { map: T.planks }), woodD: M0('wood', '#5a3c26', { map: T.planks }), plankW: M0('wood', '#a8783e', { map: T.planks }),
    wash: M0('wash', '#f4ecdc', { map: T.plaster }), ochre: M0('wash', MID.ochre, { map: T.plaster2 }), skin: M0('wash', '#d8a47c'),
    glass: M0('glass', MID.glass, { map: T.glass }), dark: M0('glass', '#1c1a20'), ice: M0('glass', '#9cc8e8'),
    red: M0('paint', MID.red), cream: M0('paint', '#f4f0e6', { side: THREE.DoubleSide }), yellow: M0('paint', MID.yellow), blue: M0('paint', MID.blue), green: M0('paint', MID.green),
    shut: { red: M0('paint', MID.red, { map: T.slats }), green: M0('paint', MID.green, { map: T.slats }), blue: M0('paint', MID.blue, { map: T.slats }) },
    aw: AW.map(([c], k) => M0('paint', '#ffffff', { map: T.stripes[k], flat: MID[c], side: THREE.DoubleSide })),
    iron: M0('metal', '#4a525c', { side: THREE.DoubleSide }), brass: M0('metal', MID.brass), pine: M0('pine', '#ffffff'), bark: M0('wood', '#4a3020', { map: T.planks }),
    pink: M0('pastel', MID.pink, { map: T.plaster }), pblue: M0('pastel', MID.pblue, { map: T.plaster2 }), mint: M0('pastel', MID.mint, { map: T.plaster3 }), peach: M0('pastel', MID.peach, { map: T.plaster }),
    tile: M0('tile', MID.tile, { map: T.tiles, side: THREE.DoubleSide }), crate: M0('crate', MID.crate, { map: T.planks }), straw: M0('crate', MID.straw, { map: T.weave }), sack: M0('sack', MID.sack, { map: T.weave }),
    produce: M0('produce', '#ffffff', { map: T.produce, flat: MID.app }), fruit: ['tom', 'lem', 'grn', 'app'].map((f) => M0('produce', MID[f])),
    cob: M0('cob', '#ffffff', { map: T.cob }), flags: M0('cob', '#d8d0c4', { map: T.flags }), foam: M0('cob', '#ece4d4'), water: K.water(B('water'), '#4a88c0', { shine: 90, dark: 0.75 }),
    marble: M0('marble', '#ffffff', { map: T.ashlar }), gold: M0('gold', MID.gold, { phong: true, shininess: 120 }), screen: M0('glow', '#ffffff', { map: T.page, flat: '#ffc860', emissive: '#503418' }),
    lamp: M0('glow', MID.glow, { emissive: MID.glow }),
    rock: M0('ground', '#ffffff', { map: T.rock }), flag: M0('paint', '#ffffff', { side: THREE.DoubleSide }), coat: M0('paint', '#ffffff'),
  };
  MT.ground.vertexColors = true; MT.rock.vertexColors = true; MT.flag.vertexColors = true;
  return { PAL, MT, T };
}
const peak = (x, z, cx, cz, h, r, k = 1.5) => { const d = Math.hypot(x - cx, z - cz) / r; if (d > 2.4) return 0; const e0 = Math.exp(-Math.pow(2.4, k)); return h * Math.max(0, Math.exp(-Math.pow(d, k)) - e0) / (1 - e0) * (0.78 + 0.44 * vnoise(x / 17 + cx, z / 17 + cz)); };
const SNOWC = new THREE.Color(1, 1, 1), COBC = colOf('#bdb4aa');
function groundColF(cobAt) {
  return (x, z, y, ny) => {
    const steep = c01((0.9 - ny) / 0.2), mot = 0.93 + 0.1 * vnoise(x * 0.5, z * 0.5);
    const rock = colOf('#8c8892', 0.85 + 0.3 * vnoise(x * 0.4 + 4, z * 0.4));
    return SNOWC.clone().multiplyScalar(mot).lerp(COBC, cobAt ? cobAt(x, z) : 0).lerp(rock, steep);
  };
}
const benchY = (E, rise, dir) => (z) => { let s = 0; for (const e of E) s += ss(e, e + 0.5, z); return dir * rise * s; };
function rowsFor(E, ez = 0) { const set = new Set(geom(0.3, 420 - ez, 1.07).map((v) => +(v + ez).toFixed(3))); for (const e of E) for (const d of [-0.6, -0.3, 0, 0.12, 0.25, 0.38, 0.5, 0.7]) set.add(+(e + d).toFixed(3)); return [...set].sort((a, b) => a - b); }
function colsFor(w = 70) { const xs = []; for (let x = -w; x <= w; x += 1.5) xs.push(x); const g = geom(w + 3, 500, 1.2); return [...g.map((v) => -v).reverse(), ...xs, ...g]; }
function boulder(C, m, x, y, z, rx, ry, rz, seed = 1) {
  const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i), n = 1 + 0.3 * (vnoise(vx * 1.7 + seed * 5, vz * 1.7 + vy * 1.4) - 0.5); p.setXYZ(i, vx * n * rx, Math.max(vy * n * ry, -ry * 0.3), vz * n * rz); }
  g.computeVertexNormals();
  const nn = g.attributes.normal; for (let i = 0; i < p.count; i++) { const sn = c01((nn.getY(i) - 0.25) / 0.4), c = colOf('#9a949c', 0.8 + 0.3 * vnoise(i * 0.37, seed)).lerp(SNOWC, sn); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); C.push(x, y, z, seed * 40); C.geo(m, g, { uv: [1.2, 1.2] }); C.pop();
}
function smokeAt(scene, anim, M, p, n = 6) {
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), M.snowR, n), o = new THREE.Object3D(); im.frustumCulled = false; scene.add(im);
  anim.push((t) => { for (let i = 0; i < n; i++) { const u = (t * 0.2 + i / n + p[0] * 0.13) % 1, s = 0.1 + u * 0.5; o.position.copy(V(p[0] + u * 2.2 + 0.2 * Math.sin(u * 9 + i), p[1] + u * 3.6, p[2])); o.scale.setScalar(s * (1 - u * 0.5)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } im.instanceMatrix.needsUpdate = true; });
}
function bunting(scene, anim, M, a, b, sag, n, seed = 1) {
  const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.34, 0.44), M.flag, n), o = new THREE.Object3D(), cols = ['#c8382c', '#2c64b0', '#e0b424', '#f4f0e6', '#2a7a4c'], pts = [];
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; pts.push([mixn(a[0], b[0], t), mixn(a[1], b[1], t) - sag * 4 * t * (1 - t) - 0.22, mixn(a[2], b[2], t)]); im.setColorAt(i, colOf(cols[(i + seed) % cols.length])); }
  im.instanceColor.needsUpdate = true; im.frustumCulled = false; im.castShadow = true; scene.add(im);
  anim.push((t) => { pts.forEach((p, i) => { o.position.copy(V(...p)); o.rotation.set(0.15 * Math.sin(t * 3 + i * 1.7 + seed), 0, 0.25 * Math.sin(t * 2.4 + i * 0.9)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; });
  const C = Coll(); C.geo(M.iron, cableTube(a, b, sag, 0.03, 0.03, 20)); const gg = new THREE.Group(); C.flush(gg); scene.add(gg);
}
function chalet(C, M, x, y, z, o = {}) {
  const { w = 7, d = 6, h = 3.4, yaw = 0, roof = 'slate', wall = 'wash', shut = 'green', balc = false, ridgeX = false, roofH = 2.3, base = 6, chim = true } = o, h0 = 0.8, W = M[wall], out = { smoke: null };
  C.push(x, y, z, yaw);
  C.box(M.stone, 0, w, -base, h0, 0, d, { uv: [1.8, 1.3] });
  C.box(W, 0.02, w - 0.02, h0, h0 + h, 0.02, d - 0.02, { uv: [2.2, 2.2] });
  C.gable(M[roof], W, 0, w, h0 + h, h0 + h + roofH, 0, d, 0.55, ridgeX, [1.2, 1.2]);
  C.gable(M.snowR, W, 0.12, w - 0.12, h0 + h + 0.1, h0 + h + roofH + 0.13, 0.15, d - 0.15, 0.4, ridgeX, [3, 3]);
  const n = Math.max(1, Math.floor((w - 2.4) / 2.1));
  for (let i = 0; i < n; i++) {
    const wx = 2.2 + i * 2.1; if (wx + 1.4 > w) continue;
    C.box(M.glass, wx, wx + 0.9, h0 + 1.25, h0 + 2.45, -0.06, 0.03, { uv: [0.5, 0.5] });
    C.box(M.wood, wx - 0.08, wx + 0.98, h0 + 1.12, h0 + 1.25, -0.22, 0.03, { uv: [1, 1] });
    C.box(M.shut[shut], wx - 0.48, wx - 0.02, h0 + 1.25, h0 + 2.45, -0.1, 0.0, { uv: [1, 1] }); C.box(M.shut[shut], wx + 0.92, wx + 1.38, h0 + 1.25, h0 + 2.45, -0.1, 0.0, { uv: [1, 1] });
    if (!balc) { C.box(M.red, wx - 0.05, wx + 0.95, h0 + 0.9, h0 + 1.12, -0.36, -0.2); C.box(M.fruit[(((i + Math.floor(x)) % 4) + 4) % 4], wx, wx + 0.9, h0 + 1.12, h0 + 1.26, -0.34, -0.22); C.box(M.fruit[2], wx + 0.1, wx + 0.8, h0 + 1.26, h0 + 1.34, -0.33, -0.23); }
    C.box(M.stone, wx - 0.12, wx + 1.02, h0 + 2.45, h0 + 2.62, -0.1, 0.03, { uv: [1, 1] });
  }
  for (const qx of [-0.1, w - 0.2]) for (let q = 0; q < Math.floor(h / 0.7); q++) C.box(M.stone, qx, qx + 0.3, h0 + q * 0.7, h0 + q * 0.7 + 0.35 + (q % 2) * 0.1, -0.05, 0.04, { uv: [0.6, 0.6] });
  C.box(M.wood, 0, w, h0 + h - 0.12, h0 + h, -0.12, 0.05, { uv: [1, 1] });
  C.box(M.woodD, 0.55, 1.65, h0, h0 + 2.2, -0.08, 0.03, { uv: [1, 1] }); C.box(M.wood, 0.4, 1.8, h0 + 2.2, h0 + 2.35, -0.3, 0.03); C.box(M.stone, 0.3, 1.9, -0.2, h0, -0.8, 0, { uv: [1, 1] });
  if (balc) {
    C.box(M.plankW, 0.2, w - 0.2, h0 + 1.0, h0 + 1.12, -1.0, 0, { uv: [1, 1] }); C.box(M.wood, 0.2, w - 0.2, h0 + 2.0, h0 + 2.08, -1.0, -0.92);
    for (let k = 0; k <= 6; k++) { const px = 0.2 + ((w - 0.4) * k) / 6; C.box(M.wood, px - 0.04, px + 0.04, h0 + 1.12, h0 + 2.0, -1.0, -0.92); }
  }
  if (chim) { C.box(M.stone, w * 0.7, w * 0.7 + 0.6, h0 + h + roofH * 0.35, h0 + h + roofH + 0.9, d * 0.5, d * 0.5 + 0.6, { uv: [1, 1] }); out.smoke = [w * 0.7 + 0.3, h0 + h + roofH + 0.9, d * 0.5 + 0.3]; }
  C.pop();
  if (out.smoke) { const c = Math.cos(yaw * DEG), s = Math.sin(yaw * DEG), [lx, ly, lz] = out.smoke; out.smoke = [x + lx * c + lz * s, y + ly, z - lx * s + lz * c]; }
  return out;
}
function row(ctx, z, y, x0, x1, seed, o = {}) {
  const { C, M } = ctx, R0 = rng(seed), walls = ['wash', 'pink', 'ochre', 'pblue', 'wood', 'mint', 'peach', 'wash'], shuts = ['green', 'red', 'blue'];
  let x = x0;
  while (x < x1) {
    const w = 5 + R0() * 3.5, d = 5.5 + R0() * 2.5, wall = walls[Math.floor(R0() * walls.length)], big = R0() < 0.25, tall = 3 + R0() * 1.2 + (big ? 1.8 : 0);
    const bal = R0() < 0.4, rx = R0() < 0.3, yw = (R0() - 0.5) * 6, ch = R0() < 0.6, sh = shuts[Math.floor(R0() * 3)], dz = (R0() - 0.5) * 1.2, sm = R0() < 0.7, rf = R0() < 0.4 ? 'tile' : 'slate';
    if (!(o.skip && o.skip(x, w))) {
      const r = chalet(C, M, x, y, z + dz, { w, d, h: tall, wall, shut: sh, balc: bal, ridgeX: rx, yaw: yw, base: o.base ?? 6, chim: ch, roof: rf });
      if (r.smoke && ctx.smokes.length < (o.smokeMax ?? 8) && sm) ctx.smokes.push(r.smoke);
    }
    x += w + 0.8 + R0() * 2.4;
  }
}
function stall(C, M, x, y, z, k, w = 3.2) {
  C.box(M.wood, x, x + w, y + 0.8, y + 0.9, z, z + 1.2, { uv: [1, 1] }); C.box(M.woodD, x, x + w, y, y + 0.8, z + 0.1, z + 1.1, { uv: [1, 1] });
  for (const px of [x + 0.05, x + w - 0.15]) { C.box(M.wood, px, px + 0.1, y, y + 2.5, z + 1.1, z + 1.2); C.box(M.wood, px, px + 0.1, y, y + 2.2, z + 0.05, z + 0.15); }
  C.poly(M.aw[k % 4], [[x - 0.2, y + 2.2, z - 0.55], [x + w + 0.2, y + 2.2, z - 0.55], [x + w + 0.2, y + 2.6, z + 1.25], [x - 0.2, y + 2.6, z + 1.25]], [0, 0.9, -0.4], { uv: [0.5, 1] });
  C.box(M.aw[k % 4], x - 0.2, x + w + 0.2, y + 2.0, y + 2.22, z - 0.58, z - 0.5);
  const cols = [M.red, M.yellow, M.green, M.cream];
  for (let i = 0; i < 4; i++) { const px = x + 0.25 + i * (w - 0.7) / 4; C.box(M.plankW, px, px + 0.65, y + 0.9, y + 1.05, z + 0.15, z + 0.95, { uv: [1, 1] }); for (let j = 0; j < 3; j++) C.box(cols[(i + j + k) % 4], px + 0.06 + j * 0.2, px + 0.22 + j * 0.2, y + 1.05, y + 1.22, z + 0.3, z + 0.5 + (j % 2) * 0.2); }
  C.box(M.plankW, x - 0.9, x - 0.2, y, y + 0.6, z + 0.2, z + 0.9, { uv: [1, 1] });
  // Y: scalloped valance, produce on the counter, crates of fruit, sacks, a barrel, pole pennants, a back cloth
  for (let i = 0; i < Math.floor((w + 0.4) / 0.4); i++) C.box(M.aw[(k + i) % 4], x - 0.2 + i * 0.4, x + 0.15 + i * 0.4, y + 1.78, y + 2.0, z - 0.6, z - 0.52);
  C.box(M.produce, x + 0.15, x + w - 0.15, y + 0.9, y + 1.02, z + 0.12, z + 0.5, { uv: [1, 1] });
  C.box(M.cream, x + 0.05, x + w - 0.05, y + 1.0, y + 2.2, z + 1.12, z + 1.16, { uv: [1, 1] }); C.box(M.fruit[k % 4], x + 0.4, x + 0.9, y + 1.5, y + 2.0, z + 1.08, z + 1.12);
  for (const [px, fl] of [[x + 0.05, 0], [x + w - 0.15, 1]]) C.poly(M.flag, [[px + 0.05, y + 2.5, z + 1.15], [px + 0.05, y + 2.95, z + 1.15], [px + 0.55, y + 2.72, z + 1.15]], [0, 0, -1], { col: colOf(['#c8382c', '#2c64b0', '#e0b424', '#2a7a4c'][(k + fl) % 4]) });
  C.box(M.crate, x - 1.55, x - 0.95, y, y + 0.5, z + 0.1, z + 0.7, { uv: [0.6, 0.6] }); C.box(M.produce, x - 1.5, x - 1.0, y + 0.5, y + 0.55, z + 0.15, z + 0.65, { uv: [0.6, 0.6] });
  C.box(M.crate, x - 1.45, x - 1.05, y + 0.55, y + 1.0, z + 0.2, z + 0.6, { uv: [0.6, 0.6] }); C.box(M.fruit[(k + 1) % 4], x - 1.4, x - 1.1, y + 1.0, y + 1.1, z + 0.25, z + 0.55);
  C.box(M.sack, x + w + 0.2, x + w + 0.8, y, y + 0.7, z + 0.2, z + 0.8, { uv: [0.6, 0.6] }); C.box(M.sack, x + w + 0.55, x + w + 1.05, y, y + 0.55, z + 0.6, z + 1.1, { uv: [0.6, 0.6] });
  { const g = new THREE.CylinderGeometry(0.4, 0.4, 0.9, 10); g.translate(x + w + 0.9, y + 0.45, -(z + 0.1)); C.geo(M.woodD, g, { uv: [0.7, 0.7] }); const g2 = new THREE.CylinderGeometry(0.42, 0.42, 0.06, 10); g2.translate(x + w + 0.9, y + 0.5, -(z + 0.1)); C.geo(M.iron, g2); }
}
// Y: a paved square of cobbles with flagstone aprons and a few wet puddles (reflect the key light)
function pave(ctx, x0, x1, z0, z1, puddles = []) {
  const { C, M, scene, anim } = ctx;
  C.box(M.cob, x0, x1, -0.5, 0.05, z0, z1, { uv: [1.2, 1.2] });
  C.box(M.flags, -1.0 - 3.2, 3.6, -0.5, 0.062, z0, z1, { uv: [1.5, 1.5] });
  for (const [a, b, c, d] of puddles) { const w = waterSurface(a, b, c, d, 0.07, M.water, M.foam, { edgeW: 0.1, edges: 'nsew' }); scene.add(w.group); anim.push((t) => w.tick(t)); }
}
// Y: banner poles with big pennants on the terrace walls
function banners(C, M, xs, y, z, k0 = 0) {
  xs.forEach((x, i) => { C.rod(M.iron, [x, y, z], [x, y + 4.2, z], 0.05, 4); C.poly(M.flag, [[x + 0.05, y + 4.1, z], [x + 0.05, y + 2.7, z], [x + 1.15, y + 2.7, z], [x + 1.15, y + 3.9, z]], [0, 0, -1], { col: colOf(['#c8382c', '#2c64b0', '#e0b424', '#2a7a4c'][(i + k0) % 4]) }); C.poly(M.flag, [[x + 0.05, y + 4.1, z + 0.02], [x + 1.15, y + 3.9, z + 0.02], [x + 1.15, y + 2.7, z + 0.02], [x + 0.05, y + 2.7, z + 0.02]], [0, 0, 1], { col: colOf(['#c8382c', '#2c64b0', '#e0b424', '#2a7a4c'][(i + k0) % 4]) }); });
}
function fountain(C, M, x, y, z, r = 1.6) {
  C.push(x, y, z); let g = new THREE.CylinderGeometry(r, r * 1.05, 0.8, 12); g.translate(0, 0.4, 0); C.geo(M.stone, g, { uv: [1.5, 1.2] });
  g = new THREE.CylinderGeometry(r * 0.86, r * 0.86, 0.06, 14); g.translate(0, 0.78, 0); C.geo(M.water, g, { uv: [1.5, 1.5] });
  g = new THREE.CylinderGeometry(0.22, 0.3, 1.5, 7); g.translate(0, 1.2, 0); C.geo(M.stone, g, { uv: [1, 1] });
  g = new THREE.SphereGeometry(0.5, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2); g.translate(0, 1.9, 0); C.geo(M.stone, g);
  C.pop();
}
function heroTower(C, M, x, y, z, w = 5.4, h = 15) {
  C.push(x, y, z);
  C.box(M.stone, 0, w, -4, 6, 0, w, { uv: [1.8, 1.3] }); C.box(M.marble, -0.12, w + 0.12, 6, h, -0.12, w + 0.12, { uv: [2.2, 1.6] });
  for (let k = 0; k < 4; k++) C.box(M.red, -0.2, w + 0.2, 6.2 + k * 2.2, 6.4 + k * 2.2, -0.2, w + 0.2, { uv: [1, 1] }); // painted bands
  C.box(M.glass, w * 0.38, w * 0.62, 7.2, 9.6, -0.2, -0.1); C.box(M.gold, w * 0.34, w * 0.66, 9.6, 9.8, -0.24, -0.1); C.box(M.gold, w * 0.34, w * 0.66, 7.0, 7.2, -0.24, -0.1);
  C.box(M.wash, -0.3, w + 0.3, h, h + 4.4, -0.3, w + 0.3, { uv: [2, 2] }); C.box(M.gold, -0.35, w + 0.35, h + 4.4, h + 4.7, -0.35, w + 0.35);
  for (const dz of [0]) { const cg = new THREE.CylinderGeometry(1.7, 1.7, 0.2, 24); cg.rotateX(Math.PI / 2); cg.translate(w / 2, h + 2.2, 0.35); C.geo(M.gold, cg); const cf = new THREE.CylinderGeometry(1.45, 1.45, 0.24, 24); cf.rotateX(Math.PI / 2); cf.translate(w / 2, h + 2.2, 0.33); C.geo(M.cream, cf); }
  C.box(M.dark, w / 2 - 0.07, w / 2 + 0.07, h + 2.2, h + 3.4, -0.01, -0.1); C.box(M.dark, w / 2, w / 2 + 0.9, h + 2.13, h + 2.27, -0.01, -0.1);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; C.box(M.dark, w / 2 + Math.sin(a) * 1.25 - 0.06, w / 2 + Math.sin(a) * 1.25 + 0.06, h + 2.2 + Math.cos(a) * 1.25 - 0.06, h + 2.2 + Math.cos(a) * 1.25 + 0.06, -0.01, -0.07); }
  C.box(M.lamp, w * 0.3, w * 0.7, h + 0.5, h + 1.4, -0.35, -0.2); C.box(M.lamp, -0.4, -0.3, h + 0.6, h + 3.6, w * 0.3, w * 0.7);
  const g = new THREE.ConeGeometry(w * 0.9, 7.5, 4); g.rotateY(Math.PI / 4); g.translate(w / 2, h + 4.7 + 3.75, -w / 2); C.geo(M.tile, g, { uv: [1.5, 1.5] });
  const g2 = new THREE.ConeGeometry(w * 0.78, 1.0, 4); g2.rotateY(Math.PI / 4); g2.translate(w / 2, h + 4.7 + 6.6, -w / 2); C.geo(M.snowR, g2, { uv: [2, 2] });
  C.rod(M.gold, [w / 2, h + 12, w / 2], [w / 2, h + 14, w / 2], 0.07, 4); { const sg = new THREE.SphereGeometry(0.38, 8, 6); sg.translate(w / 2, h + 12.4, -w / 2); C.geo(M.gold, sg); }
  for (let i = 0; i < 9; i++) { const g3 = new THREE.ConeGeometry(0.1, 0.9 + (i % 3) * 0.35, 4); g3.translate(-0.3 + i * (w + 0.6) / 8, h - 0.4, 0.2); C.geo(M.ice, g3); }
  C.box(M.woodD, w / 2 - 0.9, w / 2 + 0.9, 0, 2.8, -0.12, 0.05, { uv: [1, 1] }); C.box(M.gold, w / 2 - 1.0, w / 2 + 1.0, 2.8, 2.95, -0.2, 0.05);
  C.pop();
}
// Y hero: the market tent with a lit page board on its front (the browser's idea: a page laid out in boxes, painted)
function heroTent(ctx, x0, x1, z0, z1, k = 0) {
  const { C, M } = ctx, w = x1 - x0;
  C.gable(M.aw[k % 4], M.cream, x0, x1, 3.6, 5.7, z0, z1, 0.6, true, [1.4, 1]);
  for (const [px, pz] of [[x0, z0], [x1 - 0.2, z0], [x0, z1 - 0.2], [x1 - 0.2, z1 - 0.2]]) C.box(M.wood, px, px + 0.2, 0, 3.6, pz, pz + 0.2);
  for (let i = 0; i < Math.floor(w / 0.5); i++) C.box(M.aw[(k + i) % 4], x0 - 0.6 + i * 0.5, x0 - 0.15 + i * 0.5, 3.15, 3.6, z0 - 0.62, z0 - 0.56);
  { const pg = new THREE.PlaneGeometry(w - 2.4, 2.2); pg.translate((x0 + x1) / 2, 2.0, -(z0 + 0.02)); C.geo(M.screen, pg); }
  C.box(M.woodD, x0 + 1.2, x1 - 1.2, 0.9, 3.1, z0 + 0.05, z0 + 0.15, { uv: [1, 1] }); C.box(M.gold, x0 + 1.05, x1 - 1.05, 0.8, 0.9, z0 + 0.05, z0 + 0.3); C.box(M.gold, x0 + 1.05, x1 - 1.05, 3.1, 3.2, z0 + 0.05, z0 + 0.3);
  C.box(M.wood, x0, x1, 0.0, 0.8, z0 + 0.3, z1 - 0.2, { uv: [1, 1] }); C.box(M.produce, x0 + 0.2, x1 - 0.2, 0.8, 0.95, z0 + 0.4, z1 - 0.4, { uv: [1, 1] });
  for (let i = 0; i < 5; i++) { const lg = new THREE.SphereGeometry(0.16, 6, 5); lg.translate(x0 + 0.8 + i * (w - 1.6) / 4, 3.4, -(z0 - 0.3)); C.geo(M.lamp, lg); }
}
function tower(C, M, x, y, z, w = 4.6, h = 11) {
  C.push(x, y, z);
  C.box(M.stone, 0, w, -4, h, 0, w, { uv: [1.8, 1.3] });
  C.box(M.wash, -0.1, w + 0.1, h, h + 3.6, -0.1, w + 0.1, { uv: [2, 2] });
  C.box(M.glass, w * 0.35, w * 0.65, h + 1.1, h + 3.0, -0.14, -0.1);
  const g = new THREE.ConeGeometry(w * 0.82, 6, 4); g.rotateY(Math.PI / 4); g.translate(w / 2, h + 3.6 + 3, -w / 2); C.geo(M.slate, g, { uv: [1.5, 1.5] });
  const g2 = new THREE.ConeGeometry(w * 0.7, 0.9, 4); g2.rotateY(Math.PI / 4); g2.translate(w / 2, h + 3.6 + 5.6, -w / 2); C.geo(M.snowR, g2, { uv: [2, 2] });
  C.rod(M.iron, [w / 2, h + 9.4, w / 2], [w / 2, h + 11, w / 2], 0.05, 4); C.box(M.brass, w / 2 - 0.15, w / 2 + 0.15, h + 10.2, h + 10.5, w / 2 - 0.1, w / 2 + 0.1);
  const cg = new THREE.CylinderGeometry(1.0, 1.0, 0.16, 16); cg.rotateX(Math.PI / 2); cg.translate(w / 2, h - 2.6, 0.1); C.geo(M.cream, cg);
  C.box(M.dark, w / 2 - 0.05, w / 2 + 0.05, h - 2.6, h - 1.8, -0.1, -0.02); C.box(M.dark, w / 2, w / 2 + 0.7, h - 2.65, h - 2.55, -0.1, -0.02);
  C.box(M.woodD, w / 2 - 0.8, w / 2 + 0.8, 0, 2.6, -0.1, 0.05, { uv: [1, 1] });
  C.pop();
}
const stairs = (C, M, x, y, z, w, n, rise = 0.2, run = 0.4) => { for (let i = 0; i < n; i++) C.box(M.stone, x, x + w, y - 4, y + (i + 1) * rise, z + i * run, z + (i + 1) * run + 0.001, { uv: [1.2, 1] }); };
const rail = (C, M, x0, x1, y, z, h = 1.0) => { C.box(M.wood, x0, x1, y + h, y + h + 0.08, z, z + 0.1); for (let x = x0; x <= x1; x += 1.6) C.box(M.wood, x, x + 0.08, y, y + h, z, z + 0.1); };
const trees = (ctx, pts) => ctx.scene.add(forest(pts, ctx.H, ctx.M, 7, 0.6));
const townCrowd = (ctx, pts) => ctx.scene.add(crowd(pts, { coat: ctx.M.coat, skin: ctx.M.skin, dark: ctx.M.dark }, ['#c8382c', '#2c64b0', '#e0b424', '#f4f0e6', '#2a7a4c', '#5a3c26']));
const treePts = (R0, n, x0, x1, z0, z1, hMin, hMax, skip) => { const o = []; for (let i = 0; i < n * 6 && o.length < n; i++) { const x = x0 + (x1 - x0) * R0(), z = z0 + (z1 - z0) * R0(); if (skip(x, z)) continue; o.push([x, z, hMin + (hMax - hMin) * R0()]); } return o; };
const SUN = { toSun: [-0.55, 0.42, -0.6], colour: 0xfff0d2, intensity: 4.2 };
const COB = (zE) => (x, z) => (z < zE ? 0.85 * (1 - 0.7 * ss(0.5, 0.75, vnoise(x * 0.22 + 3, z * 0.22))) : 0);
const SP = 16, RISE = 4.2, E5 = [10, 22, 34, 46, 58], TR = 6.5;
const back = (x, z, z0) => 46 * ss(z0 + 10, z0 + 70, z) + 10 * ss(60, 120, Math.abs(x)) * ss(z0, z0 + 70, z);
const market = (ctx, z, xs, k0 = 0) => { const { C, M } = ctx; xs.forEach((x, i) => stall(C, M, x, 0, z + (i % 2) * 0.4, i + k0)); };
const crateStack = (C, M, x, z, k = 0) => { C.box(M.crate, x, x + 0.9, 0, 0.55, z, z + 0.7, { uv: [0.6, 0.6] }); C.box(M.produce, x + 0.05, x + 0.85, 0.55, 0.6, z + 0.05, z + 0.65, { uv: [0.6, 0.6] }); C.box(M.crate, x + 0.1, x + 0.75, 0.6, 1.1, z + 0.1, z + 0.6, { uv: [0.6, 0.6] }); C.box(M.fruit[k % 4], x + 0.15, x + 0.7, 1.1, 1.2, z + 0.15, z + 0.55); C.box(M.sack, x + 1.0, x + 1.6, 0, 0.6, z + 0.1, z + 0.7, { uv: [0.6, 0.6] }); };
const extras = (ctx, xs, z) => { const { C, M } = ctx; xs.forEach((x, i) => crateStack(C, M, x, z + (i % 2) * 0.6, i)); };
// the four title variants in the picked shot (terraces); each in its own group, switched in update()
function titlesTerraces(ctx) {
  const { M, H, B, anim } = ctx, out = {};
  const face = (band, tex, flat, o = {}) => mat(B(band), '#ffffff', { map: tex, flat, side: THREE.DoubleSide, ...o });
  const plane = (m, w, h, x, y, z) => { const g = new THREE.PlaneGeometry(w, h); const me = new THREE.Mesh(g, m); me.position.copy(V(x, y, z)); me.castShadow = true; me.receiveShadow = true; me.frustumCulled = false; return me; };
  const CREAM = [244, 238, 220], RED = [168, 40, 34], GREEN = [26, 74, 44], CHALK = [232, 240, 244], SLATE = [30, 30, 36];
  // Silkscreen at its own 8 px size: one-cell strokes (the bold cut fills the W in at this size)
  const bold = inkBitmap(TITLE_TEXT.toUpperCase(), 'Silkscreen', 8, 400);
  // T1: a cloth banner across the square, tied between two timber masts in front of the fountain
  {
    const g = new THREE.Group(), C = Coll(), z = -7.2, cell = 0.19, pad = [2, 1], bw = (bold.w + pad[0] * 2) * cell, bh = (bold.h + pad[1] * 2) * cell, top = 4.7, px = bw / 2 + 0.5;
    // signTex pads equally; build the padded field here so the cloth has a wider margin left and right than top and bottom
    const field = { w: bold.w + pad[0] * 2, h: bold.h + pad[1] * 2, on: (x, y) => x >= pad[0] && y >= pad[1] && x < pad[0] + bold.w && y < pad[1] + bold.h && bold.on(x - pad[0], y - pad[1]) };
    const t2 = signTex(field, { k: 2, pad: 0, border: 1, bg: CREAM, fg: RED, bd: RED });
    for (const sx of [-1, 1]) { C.rod(M.wood, [sx * px, -0.3, z], [sx * px, top + 0.5, z], 0.09, 6); const kg = new THREE.SphereGeometry(0.14, 6, 4); kg.translate(sx * px, top + 0.55, -z); C.geo(M.gold, kg); }
    C.geo(M.iron, cableTube([-px, top + 0.05, z], [px, top + 0.05, z], 0.06, 0.025, 0.025, 20));
    C.flush(g);
    const cloth = new THREE.Group(); cloth.position.copy(V(0, top, z)); g.add(cloth);
    const m = face('paint', t2, '#f4eedc'), sheet = plane(m, bw, bh, 0, -bh / 2, 0); sheet.position.set(0, -bh / 2, 0); cloth.add(sheet);
    anim.push((t) => { cloth.rotation.x = 0.05 * Math.sin(t * 1.3) + 0.02 * Math.sin(t * 3.1); });
    out.T1 = g;
  }
  // T2: a painted nameboard on posts along the lip of the first terrace, dark green with cream letters
  {
    const g = new THREE.Group(), C = Coll(), z = 10.85, cell = 0.56, y0 = 7.0;
    const tex = signTex(bold, { k: 2, pad: 1, border: 1, bg: GREEN, fg: CREAM, bd: CREAM }), bw = (bold.w + 2) * cell, bh = (bold.h + 2) * cell;
    for (const x of [-bw * 0.36, 0, bw * 0.36]) C.box(M.woodD, x - 0.18, x + 0.18, 5.8, y0 + bh - 0.2, z + 0.15, z + 0.45, { uv: [1, 1] });
    C.box(M.woodD, -bw / 2 - 0.1, bw / 2 + 0.1, y0 - 0.12, y0, z + 0.02, z + 0.2); C.box(M.woodD, -bw / 2 - 0.1, bw / 2 + 0.1, y0 + bh, y0 + bh + 0.14, z - 0.06, z + 0.2);
    C.flush(g);
    g.add(plane(face('paint', tex, MID.green), bw, bh, 0, y0 + bh / 2, z));
    out.T2 = g;
  }
  // T3: big red block letters standing on the slope above the town (white was lost against the grey rock)
  {
    const g = new THREE.Group(), C = Coll(), z = 122, cw = 2.6, ch = 3.3, bury = 1.6, d = 0.8;
    // split the word into letters at empty columns, so each letter stands on its own ground
    const cols = [...Array(bold.w).keys()], used = cols.map((x) => [...Array(bold.h).keys()].some((y) => bold.on(x, y)));
    let x = 0; const letters = [];
    while (x < bold.w) { if (!used[x]) { x++; continue; } const a = x; while (x < bold.w && used[x]) x++; letters.push([a, x]); }
    if (letters.length !== TITLE_TEXT.length) throw new Error(`browser/y3t T3: split ${letters.length} letters from "${TITLE_TEXT}"`);
    const X = (cx) => (cx - bold.w / 2) * cw;
    for (const [a, b] of letters) {
      let base = 1e9; for (let cx = a; cx <= b; cx++) base = Math.min(base, H(X(cx), z), H(X(cx), z + d));
      for (let cy = 0; cy < bold.h; cy++) for (let cx = a; cx < b; cx++) if (bold.on(cx, cy)) {
        const yb = base + (bold.h - 1 - cy) * ch, lo = cy === bold.h - 1 ? base - bury : yb;
        C.box(M.red, X(cx), X(cx) + cw, lo, yb + ch, z, z + d, { uv: [2, 2] });
      }
      C.box(M.iron, X(a) + 0.4, X(b) - 0.4, base - bury, base + bold.h * ch * 0.7, z + d, z + d + 0.3); // the bracing behind
    }
    C.flush(g, { cast: false });
    out.T3 = g;
  }
  // T4: a market chalkboard on an A-frame in the near right corner of the square
  {
    const g = new THREE.Group(), C = Coll(), z = -14.4, cx = 2.95, bw = 2.15, y0 = 1.0;
    const tex = signTex(bold, { k: 2, pad: 2, bg: SLATE, fg: CHALK }), bh = bw * (bold.h + 4) / (bold.w + 4);
    const fr = new THREE.Group(); fr.position.copy(V(cx, 0, z)); fr.rotation.x = -0.12; g.add(fr);
    const Cf = Coll();
    for (const sx of [-1, 1]) Cf.box(M.wood, sx * (bw / 2 + 0.06) - 0.06, sx * (bw / 2 + 0.06) + 0.06, 0, y0 + bh + 0.1, -0.02, 0.06);
    Cf.box(M.wood, -bw / 2 - 0.1, bw / 2 + 0.1, y0 - 0.08, y0, -0.02, 0.06); Cf.box(M.wood, -bw / 2 - 0.1, bw / 2 + 0.1, y0 + bh, y0 + bh + 0.08, -0.02, 0.06);
    Cf.flush(fr);
    fr.add(plane(face('glass', tex, '#1c1a20'), bw, bh, 0, y0 + bh / 2, -0.07));
    // the back leg of the A-frame
    for (const sx of [-1, 1]) C.rod(M.wood, [cx + sx * (bw / 2 + 0.06), 0, z + 0.7], [cx + sx * (bw / 2 + 0.06), y0 + bh + 0.05, z + 0.08], 0.05, 4);
    C.flush(g);
    out.T4 = g;
  }
  return out;
}
const SHOTS = {
  terraces: {
    eye: 1.7, vx: 150, vy: 90, f: 92, ez: -17, E: E5, rise: TR, dir: 1, extra: (x, z) => back(x, z, 58), cob: COB(10), titles: titlesTerraces,
    build(ctx) {
      const { C, M, scene, anim } = ctx;
      for (let k = 1; k < 5; k++) row(ctx, E5[k - 1] + 3.4, k * TR - TR + TR, -46 + k * 3, 46, 11 + k * 7, { smokeMax: 8 });
      market(ctx, -3.6, [-5.6, 3.4, 9.6, 15]); market(ctx, -9.2, [-27, 22], 2); extras(ctx, [-6, 7, 24, -12.5, 16, -27, 28], -8.4); extras(ctx, [-11, 12, 18], -13.6); heroTent(ctx, -23, -9, -8.2, -3.4, 0); heroTower(C, M, 14.5, 0, 3, 5.4, 15);
      pave(ctx, -34, 34, -17.5, 9.6, [[6, 7.8, -12.4, -11.6], [11.5, 13.3, -8.2, -7.6], [-1.4, 0.4, -9.8, -9.2]]); banners(C, M, [-30, -26, 24, 30], 0, -2);
      bunting(scene, anim, M, [-23, 5.0, -5.8], [-30, 4.5, -2], 0.5, 6, 2); bunting(scene, anim, M, [16, 3.6, -4.4], [30, 4.5, -2], 0.5, 8, 4);
      fountain(C, M, -1.0, 0, -5.4, 1.5);
      stairs(C, M, 20.5, 0, 4.0, 2.6, 22, TR / 22, 0.27);
      townCrowd(ctx, [[-14, -5.4, 0, 0], [-8, -5.8, 0, 1], [-3, -4.4, 0, 2], [6.5, -5.4, 0, 3], [12, -4.8, 0, 4], [-6.2, -5.0, 0, 5], [18, -4.6, 0, 1]].map(([x, z, y, c]) => [x, z, y, c, 1]));
      bunting(scene, anim, M, [-8, 3.6, -4.4], [16, 3.6, -4.4], 0.8, 14, 1);
      boulder(C, M.rock, -26, -0.2, -12.5, 1.2, 0.7, 0.9, 3);
      trees(ctx, treePts(rng(4), 70, -130, 130, 12, 120, 6, 12, (x, z) => Math.abs(x) < 52 && z < 95));
    },
  },
  market: {
    eye: 1.7, vx: 150, vy: 84, f: 125, E: E5, rise: TR, dir: 1, extra: (x, z) => back(x, z, 58), cob: COB(10),
    build(ctx) {
      const { C, M, scene, anim } = ctx;
      for (let k = 1; k < 4; k++) row(ctx, E5[k - 1] + 3.4, k * TR, -40 + k * 4, 40, 31 + k * 5, { smokeMax: 6 });
      market(ctx, 6.6, [-24, -18.6, -13.2, -7.8, 5.2, 10.6, 16, 21.4]); extras(ctx, [-27, -16, -4.4, 8, 14, 24], 3.0);
      pave(ctx, -40, 40, -14, 9.6, [[-9, -5.5, 1.0, 2.2], [9, 13, 0.4, 1.4], [-1.5, 2.5, -3, -2]]); banners(C, M, [-30, -28, 26, 30], 0, 8.2);
      fountain(C, M, -1.4, 0, 5.4, 1.6);
      C.box(M.plankW, 25, 28.4, 0.5, 0.7, 4.4, 5.6, { uv: [1, 1] }); [26, 27.6].forEach((x) => { const g = new THREE.CylinderGeometry(0.45, 0.45, 0.1, 10); g.rotateZ(Math.PI / 2); g.translate(x, 0.45, -5.5); C.geo(M.woodD, g); });
      townCrowd(ctx, [[-20, 4.0, 0, 0], [-15, 4.6, 0, 1], [-9.8, 4.2, 0, 2], [-4, 3.8, 0, 3], [3, 4.4, 0, 4], [8, 4.0, 0, 5], [13, 4.7, 0, 0], [19, 4.1, 0, 2], [-12, 3.3, 0, 5]].map(([x, z, y, c]) => [x, z, y, c, 1]));
      bunting(scene, anim, M, [-26, 4.6, 5.2], [-2, 4.6, 5.2], 0.9, 14, 1); bunting(scene, anim, M, [2, 4.6, 5.2], [26, 4.6, 5.2], 0.9, 14, 3);
      stairs(C, M, -33, 0, 4.0, 2.6, 22, TR / 22, 0.27);
      trees(ctx, treePts(rng(9), 40, -130, 130, 14, 120, 6, 12, (x, z) => Math.abs(x) < 50 && z < 95));
    },
  },
  roofs: {
    eye: 9, vx: 150, vy: 50, f: 100, E: [13, 13 + SP, 13 + 2 * SP, 13 + 3 * SP], rise: RISE, dir: -1, cloud: -52,
    extra: (x, z) => -70 * ss(13 + 3 * SP + 6, 13 + 3 * SP + 40, z) * (1 - 0.1 * ss(0, 60, Math.abs(x))) + peak(x, z, 130, 190, 90, 60) + peak(x, z, -140, 230, 100, 80),
    cob: COB(13),
    build(ctx) {
      const { C, M, scene, anim } = ctx, E = ctx.E;
      for (let k = 1; k < 4; k++) row(ctx, E[k - 1] + 3.0, -k * RISE + 0, -44 + k * 3, 44, 41 + k * 5, { smokeMax: 9 });
      rail(C, M, -30, 30, 0, 11.8, 1.1);
      fountain(C, M, -8, 0, 10.4, 1.2); stall(C, M, 6, 0, 9.8, 1); stall(C, M, 13, 0, 9.4, 3); stall(C, M, -22, 0, 9.8, 2); extras(ctx, [-16, 1, 17], 8.6); pave(ctx, -34, 34, 3, 12.8, [[-3, 0.5, 6, 7]]);
      townCrowd(ctx, [[-2, 10.2, 0, 0], [3, 9.6, 0, 3], [-12, 10.6, 0, 4]].map(([x, z, y, c]) => [x, z, y, c, 1]));
      bunting(scene, anim, M, [-20, 3.4, 10.5], [20, 3.4, 10.5], 1.2, 16, 2);
    },
  },
  lane: {
    eye: 1.7, vx: 150, vy: 80, f: 120,
    H: (x, z) => Math.max(0, 0.577 * (z - 8) - 3.5) + 14 * ss(70, 130, z) + 6 * ss(20, 60, Math.abs(x)) * ss(10, 50, z),
    cob: COB(8),
    build(ctx) {
      const { C, M, scene, anim } = ctx, R0 = rng(5);
      C.push(2, 0, 8, -28);
      stairs(C, M, -1.6, 0, 0, 3.2, 44, 0.2, 0.4);
      for (let i = 0; i < 6; i++) {
        const zl = 3 + i * 3.6, yl = 0.5 * zl; // stairs rise 0.5 per metre
        for (const [sd, xl] of [[0, -9.4], [1, 3.6]]) if (R0() < 0.95) { const r = chalet(C, M, xl, yl, zl + R0() * 0.8, { w: 5.8 + R0() * 1.6, d: 5.2, h: 3.0 + R0() * 1.2, wall: ['pink', 'wood', 'pblue', 'ochre', 'mint', 'peach'][(i * 2 + sd) % 6], roof: (i + sd) % 3 ? 'tile' : 'slate', shut: ['green', 'red', 'blue'][(i * 2 + sd) % 3], balc: R0() < 0.5, ridgeX: false, base: 9, yaw: 0 }); if (r.smoke && ctx.smokes.length < 6 && R0() < 0.7) ctx.smokes.push(ctx.toWorld(r.smoke)); }
      }
      for (let i = 0; i < 4; i++) { const zl = 6 + i * 8; C.rod(M.iron, [-1.6, 0.5 * zl + 0.2, zl], [-1.6, 0.5 * zl + 1.9, zl], 0.05, 4); }
      C.pop();
      boulder(C, M.rock, -9, -0.2, 3.2, 1.2, 0.8, 0.9, 5); boulder(C, M.rock, 8, -0.2, 4.2, 1.0, 0.7, 0.8, 2);
      bunting(scene, anim, M, [-6, 3.4, 4.5], [7, 3.4, 4.5], 0.7, 8, 4);
      trees(ctx, treePts(rng(2), 50, -120, 120, 12, 100, 6, 12, (x, z) => Math.abs(x - 6 - 0.5 * (z - 8)) < 14 && z < 70));
    },
  },
  across: {
    eye: 14, vx: 150, vy: 72, f: 82, cloud: -22, cz1: 90, zpow: 0.9,
    H: (x, z) => { const v = -32 * ss(22, 40, z) * (1 - ss(56, 74, z)); let s = 0; for (const e of [74, 88, 102, 116]) s += ss(e, e + 0.5, z); return v + (z > 60 ? -1 + 5 * s : 0) + 34 * ss(125, 200, z) + 8 * ss(40, 100, Math.abs(x)) * ss(60, 140, z); },
    cob: () => 0,
    build(ctx) {
      const { C, M, scene, anim, H } = ctx;
      rail(C, M, -40, 40, 0, 21, 1.1);
      for (const [k, e] of [74, 88, 102, 116].entries()) row(ctx, e + 3.4, -1 + 5 * (k + 1), -40 + k * 3, 40, 71 + k * 5, { smokeMax: 8, base: 8 });
      const rl = [[36, 72], [46, 122]];
      C.rod(M.iron, [rl[0][0], -1.8, rl[0][1]], [rl[1][0], 19, rl[1][1]], 0.25, 4); C.rod(M.iron, [rl[0][0] + 1.6, -1.8, rl[0][1]], [rl[1][0] + 1.6, 19, rl[1][1]], 0.25, 4);
      const car = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 4.2), M.red); car.castShadow = true; scene.add(car);
      anim.push((t) => { const u = 0.5 + 0.45 * Math.sin(t * 0.4); const z = mixn(rl[0][1], rl[1][1], u), x = mixn(rl[0][0], rl[1][0], u) + 0.8, y = mixn(-1.8, 19, u) + 1.4; car.position.copy(V(x, y, z)); car.rotation.x = 0; });
      for (const [x, z, r] of [[-8, 14, 1.0], [6, 16, 0.8], [-3, 18, 0.7]]) boulder(C, M.rock, x, H(x, z) - 0.15, z, r * 1.2, r * 0.8, r, x + z);
      trees(ctx, treePts(rng(6), 130, -120, 120, 50, 200, 6, 14, (x, z) => Math.abs(x) < 46 && z > 72 && z < 126));
    },
  },
  tower: {
    eye: 1.7, vx: 130, vy: 86, f: 112, E: [26, 42, 58], rise: RISE, dir: 1, extra: (x, z) => back(x, z, 54), cob: COB(26),
    build(ctx) {
      const { C, M, scene, anim } = ctx;
      tower(C, M, -14, 0, 16, 5, 12);
      chalet(C, M, -7.4, 0, 19, { w: 13, d: 6, h: 4.4, wall: 'wash', shut: 'red', ridgeX: true, balc: true, base: 3, chim: false });
      row(ctx, 20, 0, 6, 56, 23, { skip: (x, w) => false, smokeMax: 4 });
      row(ctx, 20, 0, -60, -22, 29, { smokeMax: 3 });
      row(ctx, E_(1) + 3.6, RISE, -46, 46, 57, { smokeMax: 5 }); row(ctx, E_(2) + 3.6, 2 * RISE, -46, 46, 67, { smokeMax: 4 });
      fountain(C, M, 6, 0, 10.5, 2.0); extras(ctx, [-18, 16, 24], 8.0); pave(ctx, -45, 45, -14, 24.6, [[-9, -5.5, 3, 4.4]]); banners(C, M, [-24, 28], 0, 6, 1);
      stall(C, M, 14, 0, 8.4, 2); stall(C, M, -4, 0, 7.4, 0);
      for (const x of [-11, -6, 12]) { C.box(M.wood, x, x + 1.6, 0.45, 0.55, 5, 5.6); C.box(M.woodD, x + 0.1, x + 0.2, 0, 0.45, 5.1, 5.5); C.box(M.woodD, x + 1.4, x + 1.5, 0, 0.45, 5.1, 5.5); }
      townCrowd(ctx, [[-2, 6, 0, 0], [1, 8.4, 0, 2], [9.5, 6.5, 0, 4], [3, 5.2, 0, 3], [-9, 9.5, 0, 1], [12, 11, 0, 5]].map(([x, z, y, c]) => [x, z, y, c, 1]));
      bunting(scene, anim, M, [-2, 4.2, 9], [18, 4.2, 9], 0.9, 12, 5);
      trees(ctx, treePts(rng(10), 50, -130, 130, 14, 130, 6, 12, (x, z) => Math.abs(x) < 54 && z < 80));
    },
  },
};
function E_(k) { return [26, 42, 58][k]; }
function build(P, { PAL, MT, T }) {
  const S = SHOTS[P.s]; if (!S) throw new Error(`browser/y3t: no shot ${P.s}`);
  const cfg = { ...S, ...P }, scene = new THREE.Scene(), C = Coll(), anim = [];
  const by = S.E ? benchY(S.E, S.rise, S.dir) : null;
  const H = S.H ?? ((x, z) => by(z) + S.extra(x, z));
  const toWorld = (p) => p;
  const ctx = { scene, C, anim, M: MT, H, E: S.E, smokes: [], toWorld, B: (n) => PAL.band(n) };
  S.build(ctx);
  // titles (round 15): every variant built up front, only the chosen one shown; read the page's choice at render time
  const titles = S.titles ? S.titles(ctx) : null;
  if (titles) {
    for (const g of Object.values(titles)) scene.add(g);
    anim.push(() => {
      const cur = window.SP_TITLE?.['browser'] ?? TITLE_REC;
      if (!titles[cur]) throw new Error(`browser/y3t: no title variant ${cur}`);
      for (const [id, g] of Object.entries(titles)) g.visible = id === cur;
    });
  }
  // the lane group is rotated: its chimney smoke positions are in local frame, so skip them there (taken from world in chalet)
  const G = new THREE.Group(); C.flush(G); scene.add(G);
  const ez = S.ez ?? 0, zs = S.E ? rowsFor(S.E, ez) : geom(0.3, 420, 1.07).map((v) => v + ez);
  scene.add(terrain(colsFor(70), zs, H, MT.ground, { col: groundColF(S.cob), uv: [3.2, 3.2] }));
  if (S.cloud !== undefined) { scene.add(cloudSea(MT.cloud, { y: S.cloud, amp: 5, seed: 3 })); scene.add(cloudPuffs(MT.cloud, { y: S.cloud + 1, n: 1100, rmin: 4, rmax: 9, z0: 10, z1: S.cz1 ?? 420, zpow: S.zpow ?? 1.6, keep: (x, z) => H(x, z) < S.cloud - 4 })); }
  for (const p of ctx.smokes) smokeAt(scene, anim, MT, p, 6);
  const sky = K.skyDome(scene, { top: '#2a66b4', mid: '#74b8ea', horizon: '#d8eefa', cloud: '#ffffff', cloudShade: '#b2c8de', cover: 0.68 });
  anim.push((t) => { sky.t = t; T.cloud.offset.set(t * 0.004, t * 0.002); });
  K.sun(scene, { ...SUN, centre: [0, 0, 22 + ez * 0.5], size: 36 - ez * 0.8, depth: 140, mapSize: 2048 });
  scene.add(new THREE.HemisphereLight(0x9ec0ea, 0xdfe8f4, 1.1));
  scene.fog = new THREE.Fog(0xc4dcee, 90, 900);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: cfg.vx, vy: cfg.vy, f: cfg.f, eye: cfg.eye, ez, far: 3000 });
  return { scene, cam, update: (t) => { for (const a of anim) a(t); } };
}
defineScene('browser/y3t', {
  name: 'The mountain town on market day (three.js, Y)',
  title: 'Browser: terraces of a mountain town on the upper slope (three.js)',
  layer: 'browser', R, init, build,
  titles: [
    { id: 'T1', name: 'Banner across the square', how: 'A cloth banner tied between two timber masts over the market square, red letters on cream, like a street banner hung for market day.' },
    { id: 'T2', name: 'Nameboard on the terrace', how: 'A long painted board on posts along the lip of the first terrace, cream letters on dark green, like a station nameboard.', rec: true, why: 'It names the terrace itself, the layer the town is built of, reads clearly and leaves the market and the foreground as they were.' },
    { id: 'T3', name: 'Letters on the hillside', how: 'Big red block letters standing on the slope above the town, like the Hollywood sign.' },
    { id: 'T4', name: 'Chalkboard on the square', how: 'A market chalkboard on an A-frame at the near corner of the square, the name chalked in block letters.' },
  ],
  card: 'Y (round 9): X made richer and merged with the b3t market street: painted pastel façades (pink, pale blue, mint, peach, ochre), terracotta and slate roofs, quoins, lintels and flower boxes; the lowest terrace is a cobbled market square with wet puddles, striped stalls with scalloped valances, crates of fruit, sacks and barrels, banner poles, more bunting; a fountain with a glossy basin; the stacked terraces still read as composited layers. NEW (three.js), band 1 (summit and slopes), a mountain town on the upper slope: benches cut into the hillside, each a layer of its own, stacked one above the next and joined by stairs. Chalets with slate roofs under snow, plaster and timber walls, painted shutters and balconies; a market of striped stalls on the lowest terrace, a fountain, a clock tower. Made of snow, grey stone retaining walls, timber, slate and painted wood in full daylight with open sky. Idea: the browser lays a page out in stacked boxes, paints each one and composites them; the town is that, built of terraces. Round 15, titles: four title variants were added to the terraces shot, and the recommended one, the nameboard on the terrace, is shown by default.',
  takes: [
    { id: 'XB1', name: 'Terraces as stacked layers', area: 'form', refs: ['r2', 'r3', 'r5'], seen: 'A town on rising ground in snow, each row of roofs above the last (r2, r5); rows of houses stepped on a hillside (r3).', rule: 'Four benches each 4 m higher than the last, a stone wall below each and a row of chalets on top; seen from the lowest you read them as layers.', apply: 'A heightfield with stepped benches (dense rows at each wall), chalets as merged boxes and gables.' },
    { id: 'XB2', name: 'Market on the lowest terrace', area: 'form', refs: ['r4', 'r6', 'r1'], seen: 'Striped stalls and awnings in a market (r4, r6); small figures at the stalls (r1).', rule: 'A row of striped stalls with crates and produce, a fountain, bunting lines across, a few people.', apply: 'Stall builder with awning textures per colour, instanced figures, animated bunting.' },
    { id: 'XB3', name: 'Slate and snow on timber', area: 'texture', refs: ['r7', 'r8', 'r9'], seen: 'Plank grain (r7); snow with faint sparkle (r8); wet dark roofs and snow (r9).', rule: 'Roofs are slate with a smaller snow gable on top; walls are plaster or planks, bases ashlar; one step of texture each.', apply: 'Tiles, plaster, planks, ashlar and snow textures on merged geometry.' },
    { id: 'XB4', name: 'Open daylight, long shadows down the slope', area: 'light', refs: ['r5', 'r2', 'r10'], seen: 'Low winter sun, blue shade on snow (r5, r2); soft cumulus (r10).', rule: 'A raking sun from the left behind us; each wall throws its shadow onto the bench below; the shade is the blue of the sky.', apply: 'One directional light with a shadow map, a sky hemisphere light, hazy fog.' },
    { id: 'XB5', name: 'White, slate and four paints', area: 'palette', refs: ['r2', 'r3', 'r6'], seen: 'White ground, dark roofs, small notes of red, blue, green and yellow (r2, r3, r6).', rule: 'Snow and slate stay cool; shutters, awnings and bunting are the only saturated notes; timber the warm one.', apply: 'Each material dithers only inside its own ramp; the paint band holds red, cream, yellow, blue and green.' },
    { id: 'XB6', name: 'The town goes on living', area: 'motion', refs: ['r10', 'r4'], seen: 'Clouds drifting; bunting and awnings stirring (r10, r4).', rule: 'Smoke rises from chimneys, bunting flutters, clouds slide, a funicular car climbs.', apply: 'Animated instanced puffs and pennants, scrolling sky and cloud textures, a car on a rail.' },
  ],
  thumbs: [
    { label: 'from the lowest terrace, the town stacked up the slope', s: 'terraces' },
    { label: 'the market, frontal, backed against the first wall', s: 'market' },
    { label: 'from the top terrace, the roofs stepping down', s: 'roofs' },
    { label: 'a stair lane climbing between chalets', s: 'lane' },
    { label: 'the whole town across the valley, a funicular climbing', s: 'across' },
    { label: 'the plaza with the clock tower and fountain', s: 'tower' },
  ],
  pick: 0,
  pickWhy: 'The idea at a glance: terraces stacked up the slope like layers, a market on the bottom one.',
  landed: {
    XB1: 'partly: four benches with stone walls and rows of chalets climb the slope, but from the lowest terrace the rows pack together and the stack reads as one busy hillside; the roofs shot shows the steps best.',
    XB2: 'yes: striped stalls with crates and produce, a fountain, bunting and small figures sit on the lowest terrace; the figures are capsules and read as pegs.',
    XB3: 'yes: snow lies on slate roofs, walls are plaster, planks or ashlar, shutters and balconies are painted wood.',
    XB4: 'yes: a low sun from the left throws walls onto the paving; shade is blue on snow.',
    XB5: 'yes: white, slate and timber carry the frame; shutters, awnings and bunting are the red, blue, green and yellow notes.',
    XB6: 'yes: chimney smoke rises, bunting flutters, clouds slide and the funicular car climbs in the valley shot.',
  },
});
}
