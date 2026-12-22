// application/z4-3t (round 11, version Z4): Z with the cabins travelling the whole cable, station to station, and turning round on a bullwheel at each terminal (never fading mid-air); no people.
// Needs T3 (the kit) in scope.
{
const K = T3, { THREE, V, ramp, hash2, vnoise, tnoise, rng, mat } = K;
const c01 = (v) => Math.max(0, Math.min(1, v));
const ss = (a, b, x) => { const t = c01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mixn = (a, b, t) => a + (b - a) * t;
const DEG = Math.PI / 180;
// ---- ramps shared by the mountain layers -----------------------------------------------------------------------------------
const RD0 = {
  sky: ['#2c68b0', '#86c4ee', '#eef9ff', 8], cloud: ['#92aecb', '#e2eef8', '#ffffff', 6],
  snow: ['#8aa0c8', '#e4eef8', '#ffffff', 3], rock: ['#221e26', '#58545e', '#a09ca6', 7], rockW: ['#3a2a22', '#7a5c48', '#b8947a', 5],
  pine: ['#0c2a22', '#2c6a48', '#78b070', 6], grass: ['#3a4a22', '#8a9a48', '#d0d27c', 5],
  slate: ['#1a2230', '#4a586c', '#a0b0c4', 6], wood: ['#241408', '#7a5232', '#d0a470', 7], woodD: ['#120a06', '#3c2818', '#80583a', 5],
  wash: ['#6a6460', '#eee6d4', '#ffffff', 6], ochre: ['#5c3c1c', '#d09a50', '#f8d890', 6],
  red: ['#3c0c0c', '#b0302a', '#f0806a', 6], blue: ['#10284c', '#2c64b0', '#88b8ec', 6], green: ['#0c2c1c', '#2a7a4c', '#88d09a', 6], yellow: ['#503c0c', '#e0b424', '#fcec98', 6],
  iron: ['#10141a', '#3a424c', '#a0acb8', 6], brass: ['#3c2808', '#a07a20', '#f0d070', 5], glass: ['#1a2638', '#5a7ea0', '#d8f0ff', 5],
  meadow: ['#1c4a1c', '#4c9a30', '#b4e060', 7], field: ['#6a5a1c', '#d0b440', '#f8e888', 5], hedge: ['#0c2a14', '#2a6a2c', '#74b44c', 5],
  csea: ['#8aa6c4', '#e8f2fa', '#ffffff', 6], dark: ['#06060a', '#1c1a20', '#46424a', 4],
};
const RDx = {};
const RM = (extra) => { const all = { ...RD0, ...extra }; const R = Object.fromEntries(Object.entries(all).map(([k, [a, b, c, n]]) => [k, ramp(a, b, c, n)])); const MID = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, v[1]])); return { R, MID }; };
// ---- textures ----------------------------------------------------------------------------------------------------------------
const snowTex = () => K.canvasTex(64, (x, y) => 0.93 + (tnoise(x / 10, y / 10, 6.4) - 0.5) * 0.12 + (tnoise(x / 3, y / 3, 21) - 0.5) * 0.05 + (tnoise(x / 20, y / 2.5, 3.2) - 0.5) * 0.12 + (hash2(x * 3, y * 7) > 0.985 ? 0.07 : 0));
const rockTex = () => K.canvasTex(64, (x, y) => {
  const st = Math.sin(y * 0.55 + tnoise(x / 14, y / 5, 4) * 5) * 0.5 + 0.5, cr = Math.abs(tnoise(x / 9 + 3, y / 6, 7) - 0.5) < 0.03;
  return (cr ? 0.5 : 0.8) + st * 0.1 + (tnoise(x / 4, y / 4, 16) - 0.5) * 0.16 + (hash2(x, y) - 0.5) * 0.06;
});
const grassTex = () => K.canvasTex(64, (x, y) => 0.84 + (tnoise(x / 1.5, y / 6, 42) - 0.5) * 0.3 + (tnoise(x / 9, y / 9, 7) - 0.5) * 0.12);
const FLC = [[244, 214, 58], [236, 90, 152], [164, 112, 220], [255, 255, 255]];
const meadowTex = () => K.canvasTex(64, (x, y) => {
  const g = 0.86 + (tnoise(x / 1.4, y / 5, 42) - 0.5) * 0.34 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.16;
  const h = hash2(x * 5 + 3, y * 7 + 1);
  if (h > 0.972) { const c = FLC[Math.floor(hash2(x, y * 3) * 4)]; return [c[0], c[1], c[2]]; }
  return [255 * Math.min(1, g * 0.95), 255 * Math.min(1, g), 255 * g * 0.9];
}, { colour: true });
const sodTex = () => K.canvasTex(32, (x, y) => 0.8 + (tnoise(x / 1.2, y / 4, 16) - 0.5) * 0.4 + (hash2(x, y) - 0.5) * 0.1);
const cobbleTex = () => K.canvasTex(64, (x, y) => { const rw = Math.floor(y / 8), xo = (x + (rw & 1) * 6) % 12, ed = xo < 1 || (y % 8) < 1; return (ed ? 0.55 : 0.88 + (hash2(Math.floor((x + (rw & 1) * 6) / 12), rw) - 0.5) * 0.22) + (hash2(x, y) - 0.5) * 0.05; });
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
  const g = new THREE.Group(), R = rng(seed), R0b = rng(seed + 77), N = pts.length;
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
      const t = 0.8 + R() * 0.35, c = colOf(R0b() < 0.3 ? '#8cb44a' : '#5f9a58', t * (0.9 + k * 0.1)); cones[k].setColorAt(i, c);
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
function cloudPuffs(m, { y = -30, n = 420, seed = 5, x0 = -300, x1 = 300, z0 = 12, z1 = 420, rmin = 5, rmax = 14, keep = () => true } = {}) {
  const R0 = rng(seed), im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), m, n), o = new THREE.Object3D(); let k = 0;
  for (let tries = 0; tries < n * 6 && k < n; tries++) {
    const z = z0 + (z1 - z0) * Math.pow(R0(), 1.6), x = x0 + (x1 - x0) * R0(); if (!keep(x, z)) continue;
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
// ---- the scene wrapper: one world per shot, painted through the kit's frame ---------------------------------------------------
function defineScene(id, def) {
  const worlds = new Map(); let ST = null;
  const state = () => ST ??= def.init();
  if (def.titleCase) TK.onCase(def.layer, () => worlds.clear());
  const world = (P) => { const key = JSON.stringify(P); if (!worlds.has(key)) worlds.set(key, def.build(P, state())); return worlds.get(key); };
  function paint(img, fl, P, t, mask) {
    const w = world(P);
    w.update(fl.motion === false ? 0 : t);
    if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('application/z4-3t', w.scene, w.cam, fl.motion === false ? 0 : t, { K, PAL: state().PAL, R: { critter: CRIT.flat() } }); }
    return K.frame(w.scene, w.cam, img, { fl, pal: state().PAL, mask, spread: 0.08, grain: 0.03, edge: 0.45, crease: 0.18, ao: 0.4, ...(def.post ?? {}) });
  }
  SCENES[id] = {
    name: def.name, title: def.title, card: def.card, layer: def.layer, mode: 'full', ramps: def.R, s2: { default: 0.84 },
    titles: def.titles, titleCase: def.titleCase, takes: def.takes, thumbs: def.thumbs, pick: def.pick, pickWhy: def.pickWhy, landed: def.landed,
    render() { return { L: { amb: 0.4, key: { dir: [-0.5, -0.5, -0.6], i: 0.8 }, points: [], haze: { pos: 0.72, amt: 0.4 } }, notes: [], keepOut: def.keepOut ?? [{ x: 0, y: 0, w: 300, h: 30 }] }; },
    postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
    paint,
  };
}
// ---- application: the alpine station and high street ---------------------------------------------------------------------------
const { R, MID } = RM({});
const FLOWERS = ['#f4d63a', '#ec5a98', '#a470dc', '#ffffff'];
// The critters' own ramps (owner, 2026-12-22: "Give each scene a small critter ramp so critters keep the game's colours"),
// built from the game's Sky Sprite and butterfly (src/layers/application.ts critters); only the props page's critters use them.
const CRIT = [ramp('#8c2340', '#ff5f7a', '#ffe5ec', 4), ramp('#17607f', '#4cc9f0', '#e0f7ff', 4), ramp('#51308c', '#c58bff', '#f3e8ff', 4),
  ramp('#9aa8c4', '#e4ecfa', '#ffffff', 3), ramp('#8c4a00', '#ffb000', '#ffd97a', 3), ramp('#0c0c18', '#14121e', '#46424a', 2),
  ramp('#a8427c', '#ff9fd0', '#ffe0f0', 4), ramp('#96701c', '#ffd166', '#fff0c0', 4), ramp('#b8a878', '#fff6e0', '#ffffff', 3)];
const BANDS = [
  { name: 'sky', ramps: [R.sky, R.cloud], cool: false, s2To: '#586e88' },
  { name: 'ground', ramps: [R.meadow, R.field, R.rock, R.rockW, R.snow, FLOWERS], cool: false },
  { name: 'paint', ramps: [R.red, R.wash, R.yellow, R.blue, R.green], cool: false },
  { name: 'metal', ramps: [R.iron, R.brass], cool: false },
  { name: 'wood', ramps: [R.wood, R.woodD, R.ochre], cool: false },
  { name: 'slate', ramps: [R.slate], cool: false },
  { name: 'glass', ramps: [R.glass, R.dark], cool: false },
  { name: 'pine', ramps: [R.pine, R.hedge, R.grass], cool: false },
  { name: 'csea', ramps: [R.csea, R.cloud], cool: false },
  { name: 'critter', ramps: CRIT, ramp: 'wash', cool: false },
];
function init() {
  const PAL = K.palette(BANDS, { mode: 'full' });
  const B = (n) => PAL.band(n), M0 = (band, colour, o) => mat(B(band), colour, o);
  const T = { cloth: K.canvasTex(32, (x, y) => (Math.floor(x / 4) & 1 ? 0.78 : 1) * (0.94 + (hash2(x, y) - 0.5) * 0.08)),
    marble: K.canvasTex(64, (x, y) => { const v = Math.abs(Math.sin((x * 0.5 + y * 0.3 + tnoise(x / 12, y / 12, 5) * 9))); return 0.92 - (v < 0.07 ? 0.2 : 0) + (tnoise(x / 3, y / 3, 21) - 0.5) * 0.08; }),
    snow: snowTex(), meadow: meadowTex(), sod: sodTex(), cobble: cobbleTex(), rock: rockTex(), bark: barkTex(), planks: K.tex.planks({}), tiles: K.tex.tiles({}), glass: K.tex.glass({}), plaster: K.tex.plaster({ seed: 7 }), flags: K.tex.flagstones({ seed: 4 }), ashlar: K.tex.ashlar({}), cloud: cloudTex(), slats: K.tex.slats({}) };
  const D = THREE.DoubleSide;
  const MT = {
    ground: M0('ground', '#ffffff', { map: T.meadow, flat: '#6aa83a' }), snowR: M0('ground', '#7ab048', { map: T.sod, side: D }), bloom: M0('ground', '#ffffff'), hedge: M0('pine', '#4c8a38', { map: T.sod }), rock: M0('ground', '#ffffff', { map: T.rock }),
    pave: M0('ground', '#d2b494', { map: T.cobble }), stone: M0('ground', '#a49a90', { map: T.ashlar }),
    slate: M0('slate', MID.slate, { map: T.tiles, side: D }), roofR: M0('paint', '#b04a3a', { map: T.tiles, side: D }),
    wood: M0('wood', MID.wood, { map: T.planks }), woodD: M0('wood', '#5a3c26', { map: T.planks }), woodL: M0('wood', '#c89a64', { map: T.planks }), skin: M0('wood', '#d8a67e'),
    wash: M0('paint', '#f2ead8', { map: T.plaster }), ochre: M0('paint', '#e6c070', { map: T.plaster }), yellow: M0('paint', MID.yellow, { side: D }), red: M0('paint', MID.red, { side: D }), blue: M0('paint', MID.blue, { side: D }), green: M0('paint', MID.green, { side: D }), white: M0('paint', '#f4f0e6', { side: D }),
    glass: M0('glass', MID.glass, { map: T.glass }), dark: M0('glass', '#1c1a20'), iron: M0('metal', '#4a525c', { side: D }), brass0: M0('metal', MID.brass),
    pine: M0('pine', '#ffffff'), bark: M0('wood', '#4a3020', { map: T.bark }), coat: M0('paint', '#ffffff', { side: D }),
  };
  MT.ground.vertexColors = true; MT.water = K.water('glass', '#5a9ad0', { shine: 120, dark: 0.9 }); MT.foam = M0('paint', '#f4f0e6'); MT_ = MT;
  const cl = T.cloth;
  for (const h of ['red', 'blue', 'yellow', 'green', 'white']) MT['a_' + h] = M0('paint', h === 'white' ? '#f4f0e6' : MID[h], { map: cl, side: D });
  MT.marble = M0('paint', '#f2eee4', { map: T.marble, phong: true, shininess: 70, specular: 0x666666 });
  MT.enamel = M0('paint', MID.red, { phong: true, shininess: 60, specular: 0x707070 });
  for (const [k, h, e] of [['tR', 'red', 0x701810], ['tB', 'blue', 0x103070], ['tY', 'yellow', 0x706010], ['tG', 'green', 0x106030], ['tW', 'white', 0x707068]]) MT[k] = M0('paint', h === 'white' ? '#f4f0e6' : MID[h], { emissive: e });
  MT.glassL = M0('glass', '#b4d8f4', { map: T.glass, emissive: 0x284860 });
  for (const [k, h] of [['enamelB', 'blue'], ['enamelG', 'green'], ['enamelY', 'yellow']]) MT[k] = M0('paint', MID[h], { phong: true, shininess: 60, specular: 0x707070 });
  MT.brass = M0('metal', MID.brass, { phong: true, shininess: 90, specular: 0xffe8a0 });
  return { PAL, MT, T };
}
const SNOWC = new THREE.Color(1, 1, 1);
function groundCol(x, z, y, ny) {
  const steep = c01((0.8 - ny) / 0.26), mot = 0.9 + 0.2 * vnoise(x * 0.5, z * 0.5);
  // patchwork fields: stripes of gold hay and darker pasture between the green
  const fld = ss(0.55, 0.7, vnoise(x / 26 + 3, z / 38)) * ss(40, 90, z), stripe = 0.88 + 0.12 * Math.sin(x * 0.9 + z * 0.35);
  const lush = vnoise(x / 14 + 9, z / 12);
  let c = colOf('#3f8a30').lerp(colOf('#a4d650'), lush * 0.8 + 0.1).multiplyScalar(mot).lerp(colOf('#f0d860', stripe), fld * 0.85);
  c = c.lerp(colOf('#8a8690', 0.85 + 0.3 * vnoise(x * 0.3 + 4, z * 0.3)), steep).lerp(new THREE.Color(1.05, 1.05, 1.1), ss(78, 100, y));
  return c;
}
const lumpy = (x, z, s = 1) => vnoise(x / 9 * s + 11, z / 9 * s) * 0.6 + vnoise(x / 3.2 * s, z / 3.2 * s + 5) * 0.3 + vnoise(x / 1.1 * s, z / 1.1 * s) * 0.1;
const peak = (x, z, cx, cz, h, r, k = 1.5) => { const d = Math.hypot(x - cx, z - cz) / r; if (d > 2.4) return 0; const e0 = Math.exp(-Math.pow(2.4, k)); return h * Math.max(0, Math.exp(-Math.pow(d, k)) - e0) / (1 - e0) * (0.78 + 0.44 * vnoise(x / 17 + cx, z / 17 + cz)); };
const PAV = 0.04;
const hills = (x, z, a = 1) => ss(45, 170, z) * a * (7 * Math.sin(x / 41 + z / 63) + 5 * Math.sin(x / 23 - z / 37 + 2) + 3.5 * Math.sin(z / 19 + x / 71));
// ---- parts -----------------------------------------------------------------------------------------------------------------------
// a shopfront: timber upper floor, wash ground floor with a big shop window, awning, signboard, gabled slate roof; front faces -z before yaw
function shop(C, M, x, y, z, { w = 8, d = 7, h1 = 3.4, h2 = 2.8, yaw = 0, awn = 'red', wall = 'wash', sign = 'blue', roof = 'slate' } = {}) {
  C.push(x, y, z, yaw);
  const H = h1 + h2;
  C.box(M[wall], 0, w, 0, h1, 0, d, { uv: [2, 2] });
  C.box(M.woodL, 0, w, h1, H, 0, d, { uv: [1.2, 1.2] });
  C.box(M.wood, -0.1, w + 0.1, h1 - 0.12, h1 + 0.12, -0.15, d, { uv: [1, 1] });
  C.gable(M[roof], M.woodL, 0, w, H, H + w * 0.26, 0, d, 0.5, true, [1.2, 1.2]);
  C.gable(M.snowR, M.woodL, 0.2, w - 0.2, H + 0.12, H + w * 0.26 + 0.12, 0.2, d - 0.2, 0.3, true, [3, 3]);
  const ww = w * 0.55; C.box(M.glass, 0.5, 0.5 + ww, 0.6, 2.5, -0.06, 0.02, { uv: [0.5, 0.5] }); C.box(M.wood, 0.4, 0.6 + ww, 0.5, 0.62, -0.18, 0.02); C.box(M.wood, 0.4, 0.6 + ww, 2.5, 2.62, -0.1, 0.02);
  C.box(M.woodD, w - 2.1, w - 0.8, 0, 2.5, -0.08, 0.02, { uv: [1, 1] });
  C.poly(M['a_' + awn], [[0.2, 2.9, -1.6], [w - 0.2, 2.9, -1.6], [w - 0.2, 3.35, 0], [0.2, 3.35, 0]], [0, 0.6, -1]);
  C.box(M[sign], 0.6, w - 0.6, h1 + 0.25, h1 + 1.1, -0.2, -0.04, { uv: [1, 1] });
  C.box(M.white, 1.2, 2.8, h1 + 0.45, h1 + 0.9, -0.24, -0.2); C.box(M.white, 3.2, 3.8, h1 + 0.45, h1 + 0.9, -0.24, -0.2);
  for (let k = 0; k < 3; k++) { const wx = 0.9 + k * (w - 2) / 2.4; if (wx + 1 > w) continue; C.box(M.glass, wx, wx + 0.9, h1 + 1.4, h1 + 2.4, -0.05, 0.02, { uv: [0.5, 0.5] }); C.box(M.red, wx - 0.4, wx - 0.05, h1 + 1.35, h1 + 2.45, -0.1, 0.02); C.box(M.red, wx + 0.95, wx + 1.3, h1 + 1.35, h1 + 2.45, -0.1, 0.02); }
  for (let k = 0; k < 3; k++) { const wx = 0.9 + k * (w - 2) / 2.4; if (wx + 1 > w) continue;
    C.box(M.woodD, wx - 0.05, wx + 0.95, h1 + 1.15, h1 + 1.4, -0.5, -0.1); C.box(M.green, wx, wx + 0.9, h1 + 1.4, h1 + 1.62, -0.46, -0.14);
    for (let j = 0; j < 4; j++) C.box(M[['red', 'yellow', 'white', 'red'][(j + k) % 4]], wx + 0.05 + j * 0.22, wx + 0.2 + j * 0.22, h1 + 1.5, h1 + 1.78, -0.42, -0.3); }
  C.box(M.stone, w - 1.6, w - 0.8, H + 0.3, H + w * 0.26 + 1.4, d * 0.5, d * 0.5 + 0.8, { uv: [1, 1] }); C.box(M.dark, w - 1.7, w - 0.7, H + w * 0.26 + 1.4, H + w * 0.26 + 1.5, d * 0.5 - 0.1, d * 0.5 + 0.9);
  C.box(M.brass, 0.3, 0.34, h1 + 0.2, h1 + 0.5, -0.1, -0.06); C.box(M.marble, -0.2, w + 0.2, 0, 0.18, -0.5, 0, { uv: [1, 1] });
  C.pop();
}
// a kiosk: a little hut with a counter, an awning and a sign
function kiosk(C, M, x, y, z, { w = 3.6, awn = 'red', sign = 'blue', yaw = 0, body = 'woodL' } = {}) {
  C.push(x, y, z, yaw);
  C.box(M[body], 0, w, 0, 2.6, 0.6, 2.6, { uv: [1.2, 1.2] });
  C.box(M.glass, 0.3, w - 0.3, 1.1, 2.1, 0.55, 0.62, { uv: [0.5, 0.5] });
  C.box(M.wood, 0.1, w - 0.1, 0.95, 1.1, -0.15, 0.7);
  C.box(M[sign], 0.2, w - 0.2, 2.6, 3.3, 0.5, 0.75, { uv: [1, 1] }); C.box(M.white, 0.6, w - 0.6, 2.8, 3.1, 0.45, 0.5);
  C.poly(M['a_' + awn], [[-0.2, 2.3, -0.9], [w + 0.2, 2.3, -0.9], [w + 0.2, 2.65, 0.6], [-0.2, 2.65, 0.6]], [0, 0.6, -1]);
  C.gable(M.snowR, M.woodL, 0, w, 3.3, 3.8, 0.5, 2.7, 0.2, true, [3, 3]);
  C.pop();
}
function cabinGroup(M, hue = 'red', yaw = 0.62) {
  const C = Coll();
  C.rod(M.iron, [0, 0, 0], [0, -1.1, 0], 0.07, 4); C.box(M.iron, -0.5, 0.5, -1.2, -1.1, -0.1, 0.1);
  C.box(M[hue], -1.1, 1.1, -3.0, -1.2, -0.9, 0.9, { uv: [1, 1] }); C.box(M.glass, -1.15, 1.15, -2.5, -1.7, -0.8, 0.8, { uv: [0.6, 0.6] });
  C.box(M.white, -1.15, 1.15, -1.25, -1.2, -0.95, 0.95); C.box(M.dark, -1.0, 1.0, -3.1, -3.0, -0.8, 0.8);
  // mullions on the glass and a door on the front face, so the turn to an angle reads
  for (const x of [-0.6, 0, 0.6]) C.box(M.white, x - 0.05, x + 0.05, -2.5, -1.7, -0.84, -0.78);
  for (const z of [-0.4, 0.4]) C.box(M.white, 1.1, 1.18, -2.5, -1.7, z - 0.05, z + 0.05);
  C.box(M.dark, -0.28, 0.28, -2.95, -2.1, -0.93, -0.88); C.box(M.white, -0.02, 0.02, -2.95, -2.1, -0.95, -0.92);
  const g = new THREE.Group(), inner = new THREE.Group(); C.flush(inner); inner.rotation.y = yaw; g.add(inner); return g;
}
function pylonA(C, M, x, y, z, h, th = 1) {
  C.push(x, y, z);
  for (const [dx, dz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) C.rod(M.iron, [dx * 1.4, 0, dz * 1.4], [dx * 0.5, h, dz * 0.5], 0.09 * th, 5);
  for (const k of [0.3, 0.6]) { const w = mixn(0.7, 0.25, k); C.box(M.iron, -w, w, h * k, h * k + 0.1, -w, w); }
  C.box(M.iron, -2.4, 2.4, h, h + 0.2, -0.3, 0.3); C.box(M.red, -2.4, -2.1, h + 0.2, h + 0.55, -0.3, 0.3);
  C.pop();
}
// flag poles with coloured flags that wave
function flags(scene, anim, M, list) {
  const C = Coll();
  for (const [x, y, z, hue, dir = 1] of list) {
    C.rod(M.iron, [x, y, z], [x, y + 5, z], 0.05, 4);
    const geo = new THREE.PlaneGeometry(1.5, 0.9, 6, 2), base = geo.attributes.position.array.slice(), mesh = new THREE.Mesh(geo, M[hue]); mesh.castShadow = true; mesh.position.copy(V(x + dir * 0.75, y + 4.4, z)); scene.add(mesh);
    const ph = x * 0.7;
    anim.push((t) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const u = (base[i * 3] * dir + 0.75) / 1.5; p.setZ(i, Math.sin(u * 7 - t * 6 + ph) * 0.13 * u); } p.needsUpdate = true; geo.computeVertexNormals(); });
  }
  const g = new THREE.Group(); C.flush(g); scene.add(g);
}
// cabins shuttling on a two-lane cable between two terminals (wheel centres ca, cb in scene coords): out on one lane, round the
// bullwheel at the end (the cabin turns half a circle with it), back on the other lane, round the wheel at the start. No fading.
function shuttle(ctx, ca, cb, { n = 3, v = 3.2, off = 4.0, sc = 2.4, sag = 1.2, hues = ['red', 'blue', 'yellow', 'green'], ph = 0 } = {}) {
  const { scene, C, anim, M } = ctx;
  const dx = cb[0] - ca[0], dz = cb[2] - ca[2], Ln = Math.hypot(dx, dz), d = [dx / Ln, dz / Ln], nr = [-d[1], d[0]];
  const P = 2 * Ln + 2 * Math.PI * off, ya = ca[1], yb = cb[1];
  const lane = (sg) => [[ca[0] + nr[0] * off * sg, ya, ca[2] + nr[1] * off * sg], [cb[0] + nr[0] * off * sg, yb, cb[2] + nr[1] * off * sg]];
  for (const sg of [1, -1]) { const [a, b] = lane(sg); C.geo(M.iron, cableTube(a, b, sag, 0.16, 0.16, 36)); }
  // each bullwheel is an open rim (the cabins ride round it) with four spokes and a hub, so it reads as a wheel and not a plate
  for (const c of [ca, cb]) {
    for (let k = 0; k < 20; k++) { const a0 = (k / 20) * Math.PI * 2, a1 = ((k + 1) / 20) * Math.PI * 2; C.rod(M.brass, [c[0] + Math.cos(a0) * off, c[1] + 0.25, c[2] + Math.sin(a0) * off], [c[0] + Math.cos(a1) * off, c[1] + 0.25, c[2] + Math.sin(a1) * off], 0.2, 4); }
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; C.rod(M.iron, [c[0], c[1] + 0.25, c[2]], [c[0] + Math.cos(a) * off, c[1] + 0.25, c[2] + Math.sin(a) * off], 0.1, 4); }
    C.rod(M.iron, [c[0], c[1] + 0.1, c[2]], [c[0], c[1] + 1.3, c[2]], 0.4, 6);
  }
  const gs = []; for (let i = 0; i < n; i++) { const g = cabinGroup(M, hues[i % hues.length], 0.5 + 0.12 * (i % 3)); g.scale.setScalar(sc); scene.add(g); gs.push(g); }
  anim.push((t) => gs.forEach((g, i) => {
    const s = (((i / n + ph) * P + t * v) % P + P) % P; let x, y, z, rot;
    if (s < Ln) { const u = s / Ln; x = mixn(ca[0], cb[0], u) + nr[0] * off; z = mixn(ca[2], cb[2], u) + nr[1] * off; y = mixn(ya, yb, u) - sag * 4 * u * (1 - u); rot = 0; }
    else if (s < Ln + Math.PI * off) { const f = (s - Ln) / off; x = cb[0] + nr[0] * off * Math.cos(f) + d[0] * off * Math.sin(f); z = cb[2] + nr[1] * off * Math.cos(f) + d[1] * off * Math.sin(f); y = yb; rot = f; }
    else if (s < 2 * Ln + Math.PI * off) { const u = 1 - (s - Ln - Math.PI * off) / Ln; x = mixn(ca[0], cb[0], u) - nr[0] * off; z = mixn(ca[2], cb[2], u) - nr[1] * off; y = mixn(ya, yb, u) - sag * 4 * u * (1 - u); rot = Math.PI; }
    else { const f = (s - 2 * Ln - Math.PI * off) / off; x = ca[0] - nr[0] * off * Math.cos(f) - d[0] * off * Math.sin(f); z = ca[2] - nr[1] * off * Math.cos(f) - d[1] * off * Math.sin(f); y = ya; rot = Math.PI + f; }
    g.position.copy(V(x, y, z)); g.rotation.y = rot; g.rotation.z = Math.sin(t * 1.3 + i * 2.1) * 0.03; g.rotation.x = Math.sin(t * 1.7 + i) * 0.018;
  }));
}
// a terminal mast: a pylon behind the wheel centre c (distance arm along unit d, pointing away from the line), an arm out to the wheel
function mast(ctx, c, d, arm = 11) {
  const { C, M, H } = ctx, mx = c[0] + d[0] * arm, mz = c[2] + d[1] * arm, base = H(mx, mz) - 0.3, h = c[1] + 1.4 - base;
  pylonA(C, M, mx, base, mz, h, 2.2);
  C.rod(M.iron, [mx, c[1] + 1.1, mz], [c[0], c[1] + 1.1, c[2]], 0.22, 5); C.rod(M.iron, [mx, c[1] - 0.4, mz], [c[0], c[1] + 0.9, c[2]], 0.12, 5);
}
const pinesAround = (rng0, n, x0, x1, z0, z1, ok, h0 = 6, h1 = 12) => { const o = []; for (let i = 0; o.length < n && i < n * 30; i++) { const x = x0 + (x1 - x0) * rng0(), z = z0 + (z1 - z0) * rng0(); if (ok(x, z)) o.push([x, z, h0 + (h1 - h0) * rng0()]); } return o; };
// the hero: a big enamel cabin on a marble dock, glass upper, brass trim, a lit screen strip, hanger arm up to the cable
function heroCabin(C, M, x, z, sc = 5, ctx = null, hue = 'enamel', yaw = -0.5) {
  C.push(x, 0, z); C.box(M.marble, -sc * 1.3, sc * 1.3, 0, 1.0, -sc * 1.1, sc * 1.1, { uv: [1, 1] }); C.box(M.brass, -sc * 1.3, sc * 1.3, 1.0, 1.12, -sc * 1.1, -sc * 1.1 + 0.15);
  for (let k = -2; k <= 2; k++) C.rod(M.brass, [k * sc * 0.6, 1, -sc * 1.05], [k * sc * 0.6, 2.1, -sc * 1.05], 0.09, 5);
  C.box(M.brass, -sc * 1.3, sc * 1.3, 2.1, 2.2, -sc * 1.1, -sc * 1.1 + 0.15);
  C.pop();
  // the cabin proper is its own group hung from the hanger, turned to an angle and swaying a little
  const y0 = 1.0 + sc * 0.4, top = y0 + sc * 3.65, B = Coll(), E = M[hue];
  B.push(0, -top, 0);
  B.box(E, -sc * 1.1, sc * 1.1, y0, y0 + sc * 0.6, -sc * 0.9, sc * 0.9, { uv: [1, 1] });
  B.box(M.glassL, -sc * 1.15, sc * 1.15, y0 + sc * 0.6, y0 + sc * 1.55, -sc * 0.95, sc * 0.95, { uv: [0.5, 0.5] });
  for (let k = -3; k <= 3; k++) B.box(M.brass, k * sc * 0.32 - 0.06, k * sc * 0.32 + 0.06, y0 + sc * 0.6, y0 + sc * 1.55, -sc * 0.99, -sc * 0.93);
  for (const zk of [-2, 0, 2]) B.box(M.brass, sc * 1.13, sc * 1.17, y0 + sc * 0.6, y0 + sc * 1.55, zk * sc * 0.3 - 0.06, zk * sc * 0.3 + 0.06);
  B.box(M.brass, -sc * 1.15, sc * 1.15, y0 + sc * 1.55, y0 + sc * 1.7, -sc * 0.95, sc * 0.95); B.box(E, -sc * 1.2, sc * 1.2, y0 + sc * 1.7, y0 + sc * 1.9, -sc, sc);
  B.box(M.white, -sc * 1.1, sc * 1.1, y0 + sc * 0.25, y0 + sc * 0.3, -sc * 0.95, -sc * 0.9);
  const tl = ['tR', 'tB', 'tY', 'tG', 'tW', 'tR']; for (let k = 0; k < 6; k++) B.box(M[tl[k]], -sc * 1.0 + k * sc * 0.36, -sc * 1.0 + k * sc * 0.36 + sc * 0.3, y0 + sc * 0.08, y0 + sc * 0.2, -sc * 0.95, -sc * 0.9);
  B.box(M.dark, -sc * 1.1, sc * 1.1, y0 - 0.1, y0, -sc * 0.9, sc * 0.9);
  B.gable(E, E, -sc * 1.2, sc * 1.2, y0 + sc * 1.9, y0 + sc * 2.35, -sc, sc, 0.15, true, [1, 1]);
  B.rod(M.brass, [0, y0 + sc * 2.3, 0], [0, y0 + sc * 3.3, 0], 0.2, 6); B.box(M.iron, -sc * 0.7, sc * 0.7, y0 + sc * 3.3, y0 + sc * 3.5, -0.45, 0.45); B.box(M.brass, -0.5, 0.5, y0 + sc * 3.5, y0 + sc * 3.65, -0.5, 0.5);
  B.pop();
  const g = new THREE.Group(), inner = new THREE.Group(); B.flush(inner); inner.rotation.y = yaw; g.add(inner); g.position.copy(V(x, top, z));
  ctx.scene.add(g); const ph = x * 0.37;
  ctx.anim.push((t) => { g.rotation.z = Math.sin(t * 0.9 + ph) * 0.03; g.rotation.x = Math.sin(t * 1.2 + ph) * 0.018; });
}
// scattered wildflower dabs, tufts and rocks on the terrain: instanced, in the ground and hedge bands
function meadowLife(scene, H, { n = 600, x0 = -90, x1 = 90, z0 = 14, z1 = 120, ok = () => true, seed = 1 } = {}) {
  const R0 = rng(seed), pts = []; for (let i = 0; i < n * 8 && pts.length < n; i++) { const x = x0 + (x1 - x0) * R0(), z = z0 + (z1 - z0) * R0(); if (ok(x, z)) pts.push([x, z]); }
  const mk = (geo, m, f) => { const im = new THREE.InstancedMesh(geo, m, pts.length); im.castShadow = false; im.receiveShadow = true; im.frustumCulled = false; const o = new THREE.Object3D(); pts.forEach(([x, z], i) => f(o, x, z, i, im)); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; scene.add(im); return im; };
  const FC = ['#f4d63a', '#ec5a98', '#a470dc', '#ffffff', '#f4d63a', '#ec5a98'];
  mk(new THREE.BoxGeometry(1, 1, 1), MT_.bloom, (o, x, z, i, im) => { const sz = 0.22 + z * 0.006; o.rotation.set(0, R0() * 3, 0); o.scale.set(sz * (1 + R0()), sz * 0.7, sz * (1 + R0())); o.position.copy(V(x, H(x, z) + sz * 0.45, z)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, colOf(FC[Math.floor(R0() * FC.length)])); });
  mk(new THREE.ConeGeometry(1, 1, 5), MT_.hedge, (o, x, z, i, im) => { const sz = 0.5 + z * 0.012; o.rotation.set(0, R0() * 3, 0); o.scale.set(sz * 0.9, sz * 1.1, sz * 0.9); o.position.copy(V(x + 0.7, H(x + 0.7, z) + sz * 0.5, z + 0.4)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, colOf('#5aa040', 0.7 + R0() * 0.6)); });
}
let MT_ = null;
function hedgeRow(C, M, x0, x1, z, h = 1.2, yAt = () => 0) { for (let x = x0; x < x1; x += 1.3) { const y = yAt(x, z); C.geo(M.hedge, new THREE.IcosahedronGeometry(h * (0.6 + 0.25 * hash2(x, z)), 1).translate(x, y + h * 0.45, -z), { uv: [1.5, 1.5] }); } }
function fence(C, M, x0, x1, z, yAt = () => 0) { for (let x = x0; x <= x1; x += 2.4) C.box(M.woodL, x - 0.09, x + 0.09, yAt(x, z), yAt(x, z) + 1.2, z - 0.09, z + 0.09); for (const hh of [0.5, 0.95]) C.box(M.wood, x0, x1, yAt(x0, z) + hh, yAt(x0, z) + hh + 0.12, z - 0.05, z + 0.05); }
function bunting(C, M, a, b, sag = 1.2, hues = ['red', 'yellow', 'blue', 'green', 'white']) {
  const n = Math.max(6, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 1.1)); let prev = null;
  for (let i = 0; i <= n; i++) { const t = i / n, p = [mixn(a[0], b[0], t), mixn(a[1], b[1], t) - sag * 4 * t * (1 - t), mixn(a[2], b[2], t)];
    if (prev) C.rod(M.iron, prev, p, 0.03, 3);
    if (i && i < n) { C.poly(M['a_' + hues[i % hues.length]], [[p[0] - 0.32, p[1], p[2]], [p[0] + 0.32, p[1], p[2]], [p[0], p[1] - 0.7, p[2]]], [0, 0, -1]); C.poly(M['a_' + hues[i % hues.length]], [[p[0] - 0.32, p[1], p[2]], [p[0], p[1] - 0.7, p[2]], [p[0] + 0.32, p[1], p[2]]], [0, 0, 1]); }
    prev = p; }
}
function pond(ctx, x0, x1, z0, z1, y = 0.12) {
  const { scene, C, M } = ctx;
  C.box(M.marble, x0 - 0.5, x1 + 0.5, 0, y + 0.18, z0 - 0.5, z0, { uv: [2, 2] }); C.box(M.marble, x0 - 0.5, x1 + 0.5, 0, y + 0.18, z1, z1 + 0.5, { uv: [2, 2] });
  C.box(M.marble, x0 - 0.5, x0, 0, y + 0.18, z0, z1, { uv: [2, 2] }); C.box(M.marble, x1, x1 + 0.5, 0, y + 0.18, z0, z1, { uv: [2, 2] });
  const w = K.waterSurface(x0, x1, z0, z1, y, MT_.water, MT_.foam); scene.add(w.group); ctx.anim.push((t) => w.tick(t));
}
function beds(C, M, list) { for (const [x, z, w = 2.2] of list) { C.box(M.stone, x, x + w, 0, 0.55, z, z + 1.1, { uv: [1.5, 1.5] }); C.box(M.woodD, x + 0.1, x + w - 0.1, 0.55, 0.62, z + 0.1, z + 1.0); for (let j = 0; j < w * 4; j++) C.box(M[['red', 'yellow', 'white', 'blue', 'red', 'green'][j % 6]], x + 0.15 + j * 0.24, x + 0.33 + j * 0.24, 0.62, 0.9 + 0.12 * ((j * 7) % 3), z + 0.2 + 0.1 * (j % 3), z + 0.35 + 0.2 * (j % 3)); } }
// ---- the shots ---------------------------------------------------------------------------------------------------------------
const SUN = { toSun: [-0.55, 0.42, -0.55], colour: 0xfff0d2, intensity: 4.2 };
const SHOTS = {
  // 0: the top station: a big timber-and-glass terminal with a cabin docked, shops at its side
  station: {
    eye: 1.7, vx: 150, vy: 92, f: 118,
    H(x, z) { return ss(60, 150, z) * 30 + lumpy(x, z, 1.1) * 0.5 * ss(40, 60, z) - 0.05 + hills(x, z) + peak(x, z, -40, 230, 64, 90) + peak(x, z, 110, 250, 56, 80) + peak(x, z, 10, 340, 100, 100); },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx;
      C.box(M.pave, -46, 46, -0.02, PAV, 1, 17, { uv: [1.6, 1.6] }); C.box(M.pave, -14, 8, -0.02, PAV, 17, 40, { uv: [1.6, 1.6] });
      C.push(-24, 0, 30);
      C.box(M.stone, 0, 34, 0, 2.6, 0, 9, { uv: [2, 2] }); C.box(M.woodL, 0, 34, 2.6, 8.4, 0, 9, { uv: [1.4, 1.4] });
      C.box(M.glass, 2, 20, 0.6, 2.4, -0.06, 0.02, { uv: [0.6, 0.6] }); C.box(M.glass, 2, 32, 3.6, 7.2, -0.06, 0.02, { uv: [0.6, 0.6] });
      for (let k = 0; k <= 15; k++) C.box(M.wood, 2 + k * 2, 2.12 + k * 2, 3.6, 7.2, -0.12, 0.02);
      C.box(M.woodD, 22, 26, 0, 2.5, -0.08, 0.02, { uv: [1, 1] });
      C.gable(M.slate, M.woodL, 0, 34, 8.4, 11.4, 0, 9, 1.2, true, [1.4, 1.4]); C.gable(M.snowR, M.woodL, 0.3, 33.7, 8.55, 11.55, 0.3, 8.7, 0.9, true, [3, 3]);
      C.box(M.red, 10, 24, 8.6, 9.6, -0.3, -0.05); C.box(M.white, 12, 22, 8.9, 9.3, -0.34, -0.3);
      C.box(M.iron, 29, 31, 8.4, 14.4, 3, 5);
      C.pop();
      // the main line: a bullwheel at each end on its own mast (cabins turn round on it, never fade); the drive tower keeps its spur
      { const ca = [24, 16.5, 44], cb = [48, 21, 62], dl = Math.hypot(24, 18), d = [24 / dl, 18 / dl];
        mast(ctx, ca, [-d[0], -d[1]], 11); mast(ctx, cb, d, 11); shuttle(ctx, ca, cb, { n: 3, hues: ['red', 'yellow', 'green', 'white'], sc: 2.3 }); }
      C.push(-24, 0, 30); { const tc = ['tR', 'tB', 'tY', 'tG', 'tW', 'tR', 'tG', 'tB']; for (let r = 0; r < 2; r++) for (let q = 0; q < 8; q++) C.box(M[tc[(q * 3 + r * 5) % 8]], 2.6 + q * 3.6, 5.2 + q * 3.6, 3.9 + r * 1.7, 5.3 + r * 1.7, -0.2, -0.1, { uv: [1, 1] }); } C.pop();
      for (const zz of [1.2, 8.5, 16]) C.box(M.marble, -46, 46, PAV, PAV + 0.03, zz, zz + 0.9, { uv: [1.5, 1.5] });
      for (const xx of [-30, -8, 16, 38]) C.box(M.marble, xx, xx + 0.8, PAV, PAV + 0.03, 1.2, 16.9, { uv: [1.5, 1.5] });
      heroCabin(C, M, 4, 21, 3.8, ctx, 'enamelB', -0.6);
      // the hero cabin hangs on a spur from the drive tower; two more lines run out to the sides, each with its own terminals
      C.geo(M.iron, cableTube([4, 15.3, 21], [6, 14.8, 34], 0.6, 0.12, 0.2, 14)); C.box(M.iron, 5, 7, 14.4, 15.6, 33, 35);
      { const ca = [-58, 17.6, 45], cb = [-38, 16.4, 37], d = [20 / Math.hypot(20, 8), -8 / Math.hypot(20, 8)];
        mast(ctx, cb, d, 11); mast(ctx, ca, [-d[0], -d[1]], 11); shuttle(ctx, ca, cb, { n: 3, hues: ['yellow', 'green', 'red'], sc: 2.6, ph: 0.2 }); }
      { const ca = [40, 18.4, 41], cb = [62, 20, 50], d = [22 / Math.hypot(22, 9), 9 / Math.hypot(22, 9)];
        mast(ctx, ca, [-d[0], -d[1]], 11); mast(ctx, cb, d, 11); shuttle(ctx, ca, cb, { n: 3, hues: ['green', 'red', 'white'], sc: 2.6, ph: 0.55 }); }
      pond(ctx, 28, 41, 4, 11);
      beds(C, M, [[-44, 3, 2.2], [-12, 3.5, 2.2], [14, 3, 2.2], [40, 14, 2.2]]);
      bunting(C, M, [-11, 5, 9], [-11, 5, 9.01], 0.1); bunting(C, M, [-20, 6, 12], [-4, 6, 15], 1.6); bunting(C, M, [-4, 6, 15], [14, 6, 16], 1.4);
      hedgeRow(C, M, -90, -48, 24, 1.3, H); fence(C, M, 40, 90, 20, H); fence(C, M, -90, -50, 30, H);
      meadowLife(scene, H, { n: 520, x0: -90, x1: 90, z0: 18, z1: 120, ok: (x, z) => !(x > -50 && x < 46 && z < 42), seed: 2 });
      shop(C, M, 17, 0, 18, { w: 9, d: 7, awn: 'blue', sign: 'red', wall: 'ochre' }); shop(C, M, 28, 0, 22, { w: 8, d: 7, awn: 'green', sign: 'yellow', yaw: -14 });
      kiosk(C, M, -36, 0, 14, { awn: 'yellow', sign: 'green' }); kiosk(C, M, -31, 0, 18, { awn: 'red', sign: 'blue', yaw: 12 });
      flags(scene, anim, M, [[-11, 0, 9, 'red'], [-8, 0, 12, 'blue'], [-5, 0, 15, 'yellow'], [11, 0, 12, 'green', -1], [14, 0, 15, 'red', -1]]);
      const rg = rng(3);
      scene.add(forest(pinesAround(rg, 46, -90, 120, 44, 130, (x, z) => !(x > 10 && x < 45 && z < 60)), H, M, 4, 0.6));
    },
  },
  // 1: the high street from its corner, shopfronts going away to the right, the mountain across the road
  street: {
    eye: 1.7, vx: 120, vy: 88, f: 108,
    H(x, z) { return lumpy(x, z, 1.2) * 0.4 * ss(50, 80, z) + ss(60, 140, z) * 6 + hills(x, z) + peak(x, z, 110, 190, 34, 50) + peak(x, z, 190, 260, 70, 80) + peak(x, z, -60, 300, 80, 90); },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx;
      C.box(M.pave, -40, 90, -0.02, PAV, 1, 18, { uv: [1.6, 1.6] });
      const hue = [['red', 'blue', 'wash'], ['blue', 'yellow', 'ochre'], ['green', 'red', 'wash'], ['yellow', 'green', 'ochre'], ['red', 'yellow', 'wash'], ['blue', 'red', 'ochre'], ['green', 'blue', 'wash']];
      let px = -14, pz = 20; const yaw = 28, ca = Math.cos(yaw * DEG), sa = Math.sin(yaw * DEG);
      hue.forEach(([a, s, w], k) => { const ww = 7 + (k % 3); shop(C, M, px, 0, pz, { w: ww, d: 7, awn: a, sign: s, wall: w, yaw, roof: k % 2 ? 'slate' : 'roofR' }); px += ww * ca + 0.2; pz += ww * sa; });
      for (let k = 0; k < 5; k++) { const lx = -8 + k * 8, lz = 12 + k * 3.6; C.rod(M.iron, [lx, 0, lz], [lx, 4.2, lz], 0.07, 5); C.box(M.yellow, lx - 0.25, lx + 0.25, 4.2, 4.6, lz - 0.25, lz + 0.25); }
      kiosk(C, M, 14, 0, 7, { awn: 'green', sign: 'red', yaw: -20 });
      heroCabin(C, M, 52, 28, 4, ctx, 'enamel', -0.5); beds(C, M, [[-18, 8, 2.2], [0, 9, 2.2], [20, 15, 2.2], [34, 17, 2.2]]); bunting(C, M, [-6, 5, 9], [10, 5, 17], 1.5); bunting(C, M, [10, 5, 17], [30, 5, 24], 1.3);
      hedgeRow(C, M, -40, 20, 3, 1.1, H); fence(C, M, 40, 90, 14, H); pond(ctx, 52, 66, 5, 12);
      meadowLife(scene, H, { n: 520, x0: -40, x1: 160, z0: 14, z1: 140, ok: (x, z) => !(x < 70 && z < 28), seed: 4 });
      flags(scene, anim, M, [[-6, 0, 9, 'red'], [-2, 0, 9.5, 'blue'], [30, 0, 12, 'yellow']]);
      const rg = rng(8);
      scene.add(forest(pinesAround(rg, 40, 30, 200, 40, 190, (x, z) => x > 30 && z > 70), H, M, 9, 0.6));
    },
  },
  // 2: the rack railway at its platform, seen from the platform edge
  platform: {
    eye: 1.4, vx: 150, vy: 94, f: 112,
    H(x, z) { return -0.05 + ss(30, 100, z) * 14 + hills(x, z, 0.8) + lumpy(x, z, 1.2) * 0.5 * ss(30, 50, z) + peak(x, z, 60, 200, 60, 80) + peak(x, z, -120, 260, 80, 90); },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx;
      C.box(M.pave, -80, 80, -0.9, 0, 0.5, 7.6, { uv: [3, 3] });
      C.box(M.stone, -80, 80, -0.9, 0.05, 6.8, 7.6, { uv: [2, 2] });
      for (let k = -26; k < 26; k++) C.box(M.woodD, k * 3, k * 3 + 0.35, -0.95, -0.85, 8, 12.8);
      C.box(M.iron, -80, 80, -0.85, -0.7, 8.9, 9.1); C.box(M.iron, -80, 80, -0.85, -0.7, 11.7, 11.9); C.box(M.iron, -80, 80, -0.8, -0.6, 10.2, 10.4);
      for (let k = -4; k <= 4; k++) C.box(M.woodD, k * 8 - 0.2, k * 8 + 0.2, 0, 4.6, 7.0, 7.4);
      C.box(M.woodL, -34, 34, 4.6, 5.0, 6, 9, { uv: [1.2, 1.2] }); C.box(M.snowR, -34.2, 34.2, 5.0, 5.4, 5.9, 9.1, { uv: [3, 3] });
      C.box(M.red, 6, 10, 3.4, 4.4, 7.0, 7.1); C.box(M.white, 6.4, 9.6, 3.6, 4.2, 6.96, 7.0);
      C.box(M.snowR, -80, 80, -0.92, 0.0, 12.9, 60, { uv: [3, 3] });
      const train = new THREE.Group(), TC = Coll();
      for (let k = 0; k < 3; k++) { const x0 = -17 + k * 10.6;
        TC.box(M.red, x0, x0 + 10, -0.8, 1.5, 9.2, 11.8, { uv: [1, 1] }); TC.box(M.wash, x0, x0 + 10, 1.5, 3.4, 9.2, 11.8, { uv: [1, 1] }); TC.box(M.red, x0 + 0.1, x0 + 9.9, 3.4, 3.7, 9.4, 11.6);
        TC.box(M.snowR, x0 + 0.2, x0 + 9.8, 3.7, 3.9, 9.5, 11.5, { uv: [3, 3] });
        for (let w = 0; w < 6; w++) TC.box(M.glass, x0 + 0.6 + w * 1.55, x0 + 1.9 + w * 1.55, 1.8, 3.0, 9.14, 9.22, { uv: [0.5, 0.5] });
        TC.box(M.dark, x0 + 1, x0 + 3, -0.9, -0.4, 9.4, 11.6); TC.box(M.dark, x0 + 7, x0 + 9, -0.9, -0.4, 9.4, 11.6); }
      TC.flush(train); scene.add(train); anim.push((t) => { train.position.x = Math.sin(t * 0.25) * 0.7; });
      const rg = rng(4);
      scene.add(forest(pinesAround(rg, 50, -110, 110, 34, 110, (x, z) => !(x > 14 && x < 34 && z < 38) && !(x > -42 && x < -28 && z < 38), 6, 13), H, M, 2, 0.7));
      beds(C, M, [[-20, 3, 2.2], [12, 3, 2.2], [40, 3, 2.2]]); bunting(C, M, [-32, 4.6, 6.5], [32, 4.6, 6.5], 0.9); hedgeRow(C, M, -80, 80, 14, 1.2, H);
      meadowLife(scene, H, { n: 480, x0: -110, x1: 110, z0: 24, z1: 110, ok: (x, z) => z > 26, seed: 6 });
      shop(C, M, 18, 0, 26, { w: 9, d: 7, awn: 'blue', sign: 'yellow', wall: 'ochre' }); shop(C, M, -40, 0, 26, { w: 9, d: 7, awn: 'green', sign: 'red' });
    },
  },
  // 3: looking up the cable: cabins on lines and pylons climbing the slope; the plaza with flags in front
  cabins: {
    eye: 1.7, vx: 150, vy: 128, f: 100,
    H(x, z) { return -0.05 + ss(18, 90, z) * 26 + hills(x, z, 0.8) + lumpy(x, z, 1.1) * 0.5 * ss(18, 35, z) + peak(x, z, 70, 150, 40, 60) + peak(x, z, -80, 190, 60, 70); },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx;
      C.box(M.pave, -50, 50, -0.02, PAV, 1, 14, { uv: [1.6, 1.6] });
      const P = [[-18, 16], [-4, 44], [10, 74], [22, 108], [30, 140]].map(([x, z]) => [x, z, H(x, z)]);
      P.forEach(([x, z, y], k) => pylonA(C, M, x, y - 0.3, z, 14 + k * 1.4));
      const tops = P.map(([x, z, y], k) => [x, y + 14 + k * 1.4 + 0.1, z]);
      for (let k = 0; k + 1 < tops.length; k++) for (const o of [-1.1, 1.1]) C.geo(M.iron, cableTube([tops[k][0] + o, tops[k][1], tops[k][2]], [tops[k + 1][0] + o, tops[k + 1][1], tops[k + 1][2]], 0.8 + k * 0.3, 0.1 + k * 0.1, 0.1 + (k + 1) * 0.1, 20));
      const seg = (u) => { const f = u * (tops.length - 1), k = Math.min(tops.length - 2, Math.floor(f)), v = f - k; return [mixn(tops[k][0], tops[k + 1][0], v), mixn(tops[k][1], tops[k + 1][1], v), mixn(tops[k][2], tops[k + 1][2], v)]; };
      const cabs = []; for (let i = 0; i < 4; i++) { const g = cabinGroup(M, ['red', 'blue', 'yellow', 'green'][i], i % 2 ? -0.55 : 0.55); g.scale.setScalar(1.6); scene.add(g); cabs.push(g); }
      anim.push((t) => cabs.forEach((g, i) => { const ph = (i / 4 + t * 0.012) % 1, tri = 1 - Math.abs(1 - 2 * ph), e1 = ss(0.44, 0.5, ph), e2 = ss(0.94, 1, ph), side = ph < 0.5 ? -1.1 + 2.2 * e1 : 1.1 - 2.2 * e2, p = seg(tri); g.rotation.y = ph < 0.5 ? Math.PI * e1 : Math.PI + Math.PI * e2; g.position.copy(V(p[0] + side, p[1] - 0.8, p[2])); }));
      shop(C, M, -34, 0, 14, { w: 10, d: 7, awn: 'red', sign: 'blue', wall: 'ochre' });
      beds(C, M, [[-26, 3, 2.2], [-2, 3.5, 2.2], [24, 3, 2.2], [30, 5, 2.2]]); bunting(C, M, [-10, 5, 8], [8, 5, 8], 1.1); pond(ctx, -16, -6, 3, 9, 0.12);
      hedgeRow(C, M, -90, 90, 24, 1.3, H); fence(C, M, 24, 90, 18, H);
      meadowLife(scene, H, { n: 560, x0: -90, x1: 100, z0: 16, z1: 140, ok: (x, z) => z > 18, seed: 8 });
      kiosk(C, M, 13, 0, 11, { awn: 'blue', sign: 'yellow' }); kiosk(C, M, 20, 0, 12, { awn: 'green', sign: 'red', yaw: 8 });
      flags(scene, anim, M, [[-10, 0, 8, 'red'], [-6, 0, 10, 'yellow'], [8, 0, 8, 'blue', -1], [-14, 0, 12, 'green']]);
      const rg = rng(11);
      scene.add(forest(pinesAround(rg, 70, -90, 100, 24, 160, (x, z) => Math.abs(x - (-18 + (z - 16) * 0.1)) > 6 && z > 22, 6, 13), H, M, 6, 0.7));
    },
  },
  // 4: a close row of kiosks and shop windows, each its own app
  kiosks: {
    eye: 1.7, vx: 150, vy: 90, f: 150,
    H(x, z) { return -0.05 + ss(34, 100, z) * 16 + hills(x, z, 0.9) + lumpy(x, z, 1.2) * 0.4 * ss(34, 55, z) + peak(x, z, 90, 200, 70, 80) + peak(x, z, -100, 220, 60, 80); },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx;
      C.box(M.pave, -50, 50, -0.02, PAV, 1, 17, { uv: [1.6, 1.6] });
      const row = [['red', 'blue'], ['yellow', 'green'], ['blue', 'red'], ['green', 'yellow'], ['red', 'green'], ['yellow', 'blue']];
      row.forEach(([a, s], k) => kiosk(C, M, -21 + k * 7.6, 0, 9 + (k % 2) * 0.5, { w: 5.2, awn: a, sign: s, body: k % 2 ? 'woodL' : 'wash' }));
      shop(C, M, -30, 0, 22, { w: 12, d: 8, awn: 'blue', sign: 'red', wall: 'ochre' }); shop(C, M, -6, 0, 24, { w: 10, d: 8, awn: 'green', sign: 'yellow' }); shop(C, M, 14, 0, 22, { w: 12, d: 8, awn: 'red', sign: 'green', wall: 'ochre' });
      flags(scene, anim, M, [[-24, 0, 6, 'red'], [-1, 0, 6, 'blue'], [22, 0, 6, 'yellow', -1]]);
      beds(C, M, [[-20, 2, 2.2], [-6, 2, 2.4], [8, 2, 2.2], [20, 2, 2.4]]); bunting(C, M, [-24, 5, 6], [-1, 5, 6], 1.4); bunting(C, M, [-1, 5, 6], [22, 5, 6], 1.4);
      hedgeRow(C, M, -60, 60, 32, 1.4, H); meadowLife(scene, H, { n: 400, x0: -70, x1: 70, z0: 30, z1: 110, ok: (x, z) => z > 32, seed: 3 });
      const rg = rng(5);
      scene.add(forest(pinesAround(rg, 40, -60, 60, 38, 100, (x, z) => z > 38, 6, 12), H, M, 1, 0.7));
    },
  },
};
// ---- titles (round 15): the layer's name built into the station shot, several variants; only the chosen one shows ----------
const TITLE_REC = 'T4';
const enforce = (ok, msg) => { if (!ok) throw new Error(msg); };
// hand-made 4x5 capitals (I and T narrower) for letters built from boxes
const GLYPH = {
  A: ['.##.', '#..#', '####', '#..#', '#..#'], P: ['###.', '#..#', '###.', '#...', '#...'], L: ['#...', '#...', '#...', '#...', '####'],
  I: ['#', '#', '#', '#', '#'], C: ['.###', '#...', '#...', '#...', '.###'], T: ['###', '.#.', '.#.', '.#.', '.#.'],
  O: ['.##.', '#..#', '#..#', '#..#', '.##.'], N: ['#..#', '##.#', '#.##', '#..#', '#..#'],
};
// the cells of a word in GLYPH capitals: [[col, row]] with row 0 at the top, and the word's width in cells (gap 1)
function glyphCells(word) {
  const cells = []; let x = 0;
  for (const ch of word) { const g = GLYPH[ch]; enforce(g, 'application titles: no glyph for ' + ch);
    g.forEach((r, row) => [...r].forEach((c, col) => { if (c === '#') cells.push([x + col, row]); })); x += g[0].length + 1; }
  return { cells, w: x - 1 };
}
// a colour canvas texture with text, nearest-filtered; draw(g, w, h) paints it. The flat colour stands in when textures are off.
function canvasColourTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.userData.colour = true;
  return t;
}
function fontOk(font) { enforce(document.fonts.check(font), 'application titles: font not loaded: ' + font); return font; }
// centred text fitted to the box: largest size up to maxPx whose width fits w - 2 * padX
function fitText(g, text, family, weight, w, h, maxPx, padX) {
  let px = maxPx; for (; px > 6; px--) { g.font = `${weight} ${px}px ${family}`; if (g.measureText(text).width <= w - 2 * padX) break; }
  fontOk(`${weight} ${px}px ${family}`); g.font = `${weight} ${px}px ${family}`; g.textAlign = 'center'; g.textBaseline = 'middle'; return px;
}
function buildTitles(ctx) {
  const { scene, anim, M } = ctx, groups = {};
  const grp = (id) => { const g = new THREE.Group(); g.name = 'title-' + id; scene.add(g); groups[id] = g; return g; };
  const B = (n) => ctx.PAL.band(n);
  if (ctx.shot === 'station') {
    // T1: rooftop letters: red-painted iron capitals standing on a frame on the hall's front roof slope
    { const g = grp('T1'), C = Coll(), { cells, w } = glyphCells('APPLICATION'), cs = 0.385, x0 = -21.3, yb = 10.05, z = 31.0, th = 0.3;
      enforce(x0 + w * cs < -2.4, 'application T1: the letters run behind the dock cabin');
      for (const [cx, cy] of cells) C.box(M.red, x0 + cx * cs, x0 + (cx + 1) * cs, yb + (4 - cy) * cs, yb + (5 - cy) * cs, z, z + th);
      // the frame: two rails behind the letters, legs down to the roof (roof surface at z: eave 8.4 at 28.8, ridge 11.4 at 34.5)
      const roofY = (zz) => 8.4 + (zz - 28.8) / 5.7 * 3 + 0.15;
      for (const yy of [yb + 0.35, yb + 1.45]) C.box(M.iron, x0 - 0.2, x0 + w * cs + 0.2, yy, yy + 0.12, z + th, z + th + 0.12);
      C.box(M.iron, x0 - 0.2, x0 + w * cs + 0.2, roofY(z + 0.4) - 0.05, yb, z + 0.25, z + 0.45);
      for (let k = 0; k <= 5; k++) { const xx = x0 + (w * cs) * k / 5; C.box(M.iron, xx - 0.07, xx + 0.07, roofY(z + 0.5), yb + 1.6, z + th + 0.12, z + th + 0.26); }
      C.flush(g); }
    // T2: an enamel station nameboard (blue, white capitals, white rim) on two iron posts at the left of the plaza
    { const g = grp('T2'), C = Coll(), x0 = -17.6, x1 = -8.4, y0 = 2.35, y1 = 3.6, z = 14.5;
      const tx = canvasColourTex(256, 36, (q, W, Hh) => { q.fillStyle = '#2c64b0'; q.fillRect(0, 0, W, Hh); q.fillStyle = '#f4f0e6'; q.fillRect(0, 0, W, 2); q.fillRect(0, Hh - 2, W, 2); q.fillRect(0, 0, 2, Hh); q.fillRect(W - 2, 0, 2, Hh);
        fitText(q, 'APPLICATION', 'Silkscreen', 700, W, Hh, 28, 8); q.fillStyle = '#f4f0e6'; q.fillText('APPLICATION', W / 2, Hh / 2 + 1); });
      const mE = mat(B('paint'), '#ffffff', { map: tx, flat: MID.blue, phong: true, shininess: 50, specular: 0x404040 });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), mE); pl.position.copy(V((x0 + x1) / 2, (y0 + y1) / 2, z - 0.06)); g.add(pl);
      C.box(M.blue, x0, x1, y0, y1, z - 0.04, z + 0.06); C.box(M.iron, x0 - 0.05, x1 + 0.05, y1, y1 + 0.08, z - 0.08, z + 0.1);
      for (const px of [x0 + 0.6, x1 - 0.6]) { C.rod(M.iron, [px, 0, z + 0.2], [px, y1 + 0.1, z + 0.2], 0.09, 6); C.box(M.stone, px - 0.3, px + 0.3, 0, 0.3, z - 0.1, z + 0.5); }
      C.flush(g); g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); }
    // T3: a lit box sign standing on the hall's ridge: a dark box with letters of lamps, on iron legs over the snow.
    // Round 16 (owner: "make it a bit larger"): the box is 1.4 times as tall and runs 4 m further along the ridge.
    // T4: the same box, its lamps laid out in the game's title face (TK 'nullion'), in title case unless the owner picks one.
    // lampSign(id, cells, w, h): cells [[col,row]] row 0 at top, w x h the grid
    const lampSign = (id, cells, w, h, inset = 1) => {
      const g = grp(id), C = Coll(), x0 = -28.0, x1 = -4.2, y0 = 12.0, y1 = 15.2, z = 34.3, cp = 8, padX = 2, padY = 1.5;
      const tx = canvasColourTex((w + padX * 2) * cp, (h + padY * 2) * cp, (q) => { q.fillStyle = '#000000'; q.fillRect(0, 0, 9999, 9999); q.fillStyle = '#ffffff';
        for (const [cx, cy] of cells) q.fillRect((cx + padX) * cp + inset, (cy + padY) * cp + inset, cp - 2 * inset, cp - 2 * inset); });
      const mL = mat(B('glass'), '#1c1a20', { map: tx, flat: '#1c1a20' }); mL.emissive = new THREE.Color(0xfff0c0); mL.emissiveMap = tx;
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), mL); pl.position.copy(V((x0 + x1) / 2, (y0 + y1) / 2, z - 0.01)); g.add(pl);
      C.box(M.dark, x0 - 0.15, x1 + 0.15, y0 - 0.15, y1 + 0.15, z, z + 0.4);
      for (let k = 0; k <= 5; k++) { const xx = x0 + 0.4 + (x1 - x0 - 0.8) * k / 5; C.box(M.iron, xx - 0.08, xx + 0.08, 11.2, y0, z + 0.1, z + 0.26); }
      C.box(M.iron, x0, x1, 11.2, 11.35, z + 0.05, z + 0.3);
      C.flush(g);
    };
    const maskCells = (m) => { const cells = []; for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.bits[y * m.w + x]) cells.push([x, y]); return { cells, w: m.w, h: m.h }; };
    { const t3 = TK.cased('application', 'Application', 'upper');
      const c = t3 === 'APPLICATION' ? { ...glyphCells('APPLICATION'), h: 5 } : maskCells(TK.mask(t3, { font: 'nullion' }));
      lampSign('T3', c.cells, c.w, c.h); }
    { const c = maskCells(TK.mask(TK.cased('application', 'Application', 'title'), { font: 'nullion' })); lampSign('T4', c.cells, c.w, c.h, 0); }
  }
  // the titles live in the station shot only (the picked one); the other shots carry none
  anim.push(() => { const cur = window.SP_TITLE?.['application'] ?? TITLE_REC; if (!Object.keys(groups).length) return; enforce(groups[cur], 'application: unknown title ' + cur); for (const [id, g] of Object.entries(groups)) g.visible = id === cur; });
}
function build(P, { PAL, MT, T }) {
  const S = SHOTS[P.s]; if (!S) throw new Error(`application/z4-3t: no shot ${P.s}`);
  const scene = new THREE.Scene(), C = Coll(), anim = [], ctx = { scene, C, anim, M: MT, H: S.H, shot: P.s, PAL };
  S.build(ctx); buildTitles(ctx); const G = new THREE.Group(); C.flush(G); scene.add(G);
  scene.add(terrain(sym(330, 1.1, 0.8), geom(0.3, 700, 1.06), S.H, MT.ground, { col: groundCol, uv: [3.2, 3.2] }));
  const sky = K.skyDome(scene, { top: '#2e6cb8', mid: '#7cbcec', horizon: '#dcf0fa', cloud: '#ffffff', cloudShade: '#b2c8de', cover: 0.62 });
  anim.push((t) => { sky.t = t; });
  K.sun(scene, { ...SUN, centre: [0, 0, 24], size: 40, depth: 140, mapSize: 1024 });
  scene.add(new THREE.HemisphereLight(0xa8ccf0, 0x9ab048, 1.2));
  const rim = new THREE.DirectionalLight(0xffe0b0, 0.7); rim.position.copy(V(60, 40, 10)); scene.add(rim);
  scene.fog = new THREE.Fog(0xbcd8ee, 70, 640);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: S.vx, vy: S.vy, f: S.f, eye: S.eye, far: 3000 });
  return { scene, cam, update: (t) => { for (const a of anim) a(t); } };
}
defineScene('application/z4-3t', {
  name: 'The alpine station, Z4: cabins go the whole line (three.js)',
  title: 'Application: the cable-car station and high street on the slope (three.js)',
  layer: 'application', R, init, build, titleCase: true,
  titles: [
    { id: 'T1', name: 'Letters on the station roof', how: 'Red iron capitals stand on a frame along the front of the station hall roof, like the name letters on a mountain station or hotel roof.' },
    { id: 'T2', name: 'Enamel station sign', how: 'A blue enamel nameboard with white capitals on two iron posts at the left of the square, like a railway platform sign.' },
    { id: 'T3', name: 'Lamp sign on the station roof', how: 'Round 16, larger: a dark sign box on iron legs along the ridge of the station hall, 1.4 times as tall and longer (leftward, clear of the hall), its capitals made of lamps, like the lit name signs on hotel and station roofs.' },
    { id: 'T4', name: 'Lamp sign in the title face', how: 'T3\u2019s larger box, its lamps laid out in the game\u2019s own title face, in title case: more lamps per letter, so the letters are rounder and finer.', rec: true, why: 'The same larger lit box you chose, with lamps set solid in the game\u2019s own face: it reads as a word at a glance, where the four-lamp capitals read letter by letter.' },
  ],
  card: 'Z4 (round 11): Z with the cabins travelling the whole cable. Every line now runs terminal to terminal with a two-lane cable and a bullwheel at each end: a cabin rides out on one lane, swings half a circle round the wheel (turning with it) and rides back on the other; none fades out in mid-air (a line that ends off the frame edge ends there, not in the sky). The drive tower and its far pylon, and two side lines, each carry the wheels on a mast with an arm. Z (round 10): Y with the cabins animated (they ride the cable out of the tower top and fade in and out at the ends, and the big dock cabin sways on its hanger), each its own colour (red, yellow, green, cream, and a blue dock cabin), and turned about 30 degrees so a corner and a side show instead of one flat face; the cabin gets a door and mullions so the angle reads. Y (round 9): X made richer and turned summer: the cable-car plaza and high street among rolling green hills, hay fields and wildflower meadows, no people. Adds marble, brass, enamel, glass, striped cloth awnings, lit app tiles, cobbles, flower boxes, bunting, hedges, a still pond, and a big enamel hero cabin on a marble dock beside the terminal. X was: NEW (three.js), band 1 (summit and slopes), daylight on the upper slope: the busy top of the mountain where people arrive and go about their errands. A cable-car terminal with a cabin docked, a rack railway at its platform, a high street of timber shopfronts and kiosks each with its own awning and sign (each one an app), cabins riding the cable up the hill and people strolling between. Made of painted timber, slate, flagstone and snow under open sun, with pines and peaks behind. Idea: an application is somewhere you go to do one thing, and everything here is a destination with a door and a sign. Sound: timber, enamel, brass, marble, iron cable, cloth awnings, grass · open air · cabins ride the cables and swing round the bullwheels (a lap of about 27 s on the main line, 21 to 23 s on the side lines), flags ripple (about 1 s), the dock cabin sways (5 to 7 s), the train rocks (25 s) and the pond water moves. Titles added (round 15, titles): three ways to carry the name of the layer in the station shot, and the recommended one, the lamp sign on the roof, is shown by default.',
  takes: [
    { id: 'ZA1', name: 'Cabins ride the whole line and turn round', area: 'motion', refs: ['r1', 'r5'], seen: 'Traffic along lines (r1, r5); a gondola swings round its terminal wheel (r1).', rule: 'Cabins never fade: they ride out on one lane, go round a bullwheel at the terminal and back on the other, each its own colour.', apply: 'shuttle(): two lane cables, a wheel disc at each end, cabins on a stadium path with the turn built in; masts carry the wheels.' },
    { id: 'ZA2', name: 'Cabins seen at a slight angle', area: 'form', refs: ['r1', 'r6'], seen: 'A cabin seen at a corner shows two faces (r1, r6).', rule: 'Every cabin is yawed about 30 degrees on its hanger; a door and mullions give each face something to read.', apply: 'cabinGroup yaw on an inner group; the hero cabin built as its own hung group.' },
    { id: 'XA1', name: 'A terminal with a cabin docked', area: 'form', refs: ['r1', 'r6'], seen: 'A long station hall with a wide roof and a glazed front (r1, r6).', rule: 'One timber-and-glass hall with a snow roof and a cabin at its end, a cable leaving up the hill.', apply: 'Merged boxes and gables; cabins are small groups on tapered cable tubes.' },
    { id: 'XA2', name: 'Shopfronts that each say one thing', area: 'form', refs: ['r4', 'r7'], seen: 'Painted fronts and stalls with awnings in a row (r4, r7).', rule: 'Every front has its own awning colour, sign board and window; no two neighbours match.', apply: 'A shop() part with colour parameters; kiosks with counters.' },
    { id: 'XA3', name: 'Sun and cloud shadows on snow', area: 'light', refs: ['r3', 'r5', 'r9'], seen: 'Lit slopes and cloud shadows (r3, r5), soft cumulus (r9).', rule: 'A raking sun from behind-left; shop fronts lit, snow roofs bright, shade blue.', apply: 'One shadow-casting directional light and a sky hemisphere light.' },
    { id: 'XA4', name: 'Timber, slate, flagstone', area: 'texture', refs: ['r8', 'r2'], seen: 'Plank grain (r8) and station stonework (r2).', rule: 'Planks, roof tiles, plaster and flagstones each carry one step of noise.', apply: 'The kit textures tiled in metres.' },
    { id: 'XA5', name: 'Primary colours on white', area: 'palette', refs: ['r4', 'r10'], seen: 'Bright awnings against pale walls (r4), flat painted fronts (r10).', rule: 'Red, blue, yellow and green are the signs; everything else stays white, wood and grey.', apply: 'One paint band holds the four hues and cream; each dithers inside its ramp.' },
    { id: 'XA6', name: 'Cabins climb, people stroll, flags wave', area: 'motion', refs: ['r1', 'r5'], seen: 'Traffic along lines and across squares (r1, r5).', rule: 'Cabins ride the cable, people walk the street, the train creeps, flags and clouds move.', apply: 'Animated groups and instanced figures.' },
  ],
  thumbs: [
    { label: 'the terminal, a cabin docked, shops at the side', s: 'station' },
    { label: 'the high street from its corner', s: 'street' },
    { label: 'the rack railway at its platform', s: 'platform' },
    { label: 'cabins climbing the cable', s: 'cabins' },
    { label: 'a row of kiosks, close', s: 'kiosks' },
  ],
  pick: 0,
  pickWhy: 'Picked again, with the lines now readable as terminal to terminal. The whole idea at once: a terminal with a cabin docked, shops with signs, people about.',
  landed: {
    ZA1: 'yes: in the four motion frames the red, yellow, green and white cabins move along their lines and swing round an open bullwheel at each terminal (cabins at the wheel on the left and right of the pick); none shrinks or fades. Partly weak: the main line sits behind the right-hand shop, so its cabins are only 8 to 12 px.',
    ZA2: 'yes: the dock cabin and every rider are turned about 30 degrees, so a front and a side face show, with door and mullions; the dock cabin is blue and the riders red, yellow, green and cream. Partly weak: at 300x170 the door is a few pixels.',
    XA1: 'yes: the long timber hall with a glazed front, snow roof and drive tower stands at the back of the plaza, a cabin docked beside it and more riding the cable up to a pylon.',
    XA2: 'yes: each shop and kiosk has its own awning colour, sign board and window; the high street row reads as different fronts.',
    XA3: 'partly: shop fronts and snow roofs are lit, the shade is blue; on the street shot the row faces away from the sun and goes dark.',
    XA4: 'partly: planks, roof tiles and flagstones read up close; the paving dithers warm and speckled.',
    XA5: 'yes: red, blue, yellow and green are the awnings and signs against cream, timber and snow.',
    XA6: 'yes: cabins climb the cable, people walk the plaza, the train creeps, flags wave and clouds drift.',
  },
});
}
