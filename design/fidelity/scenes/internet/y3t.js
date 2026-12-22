// internet/y3t (round 9, version Y): X made richer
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
  snow: ['#5b76a8', '#cfe0f0', '#ffffff', 8], rock: ['#221e26', '#58545e', '#a09ca6', 7], rockW: ['#3a2a22', '#7a5c48', '#b8947a', 5],
  pine: ['#0c2a22', '#2c6a48', '#78b070', 6], grass: ['#3a4a22', '#8a9a48', '#d0d27c', 5],
  slate: ['#1a2230', '#4a586c', '#a0b0c4', 6], wood: ['#241408', '#7a5232', '#d0a470', 7], woodD: ['#120a06', '#3c2818', '#80583a', 5],
  wash: ['#6a6460', '#eee6d4', '#ffffff', 6], ochre: ['#5c3c1c', '#d09a50', '#f8d890', 6],
  red: ['#3c0c0c', '#b0302a', '#f0806a', 6], blue: ['#10284c', '#2c64b0', '#88b8ec', 6], green: ['#0c2c1c', '#2a7a4c', '#88d09a', 6], yellow: ['#503c0c', '#e0b424', '#fcec98', 6],
  iron: ['#10141a', '#3a424c', '#a0acb8', 6], brass: ['#3c2808', '#a07a20', '#f0d070', 5], glass: ['#1a2638', '#5a7ea0', '#d8f0ff', 5],
  ice: ['#2c4c80', '#9cd0f0', '#f4fdff', 6], stoneD: ['#2a2420', '#6a5e56', '#b4a89a', 5], csea: ['#8aa6c4', '#e8f2fa', '#ffffff', 6], dark: ['#06060a', '#1c1a20', '#46424a', 4],
};
const RDx = {};
const RM = (extra) => { const all = { ...RD0, ...extra }; const R = Object.fromEntries(Object.entries(all).map(([k, [a, b, c, n]]) => [k, ramp(a, b, c, n)])); const MID = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, v[1]])); return { R, MID }; };
// ---- textures ----------------------------------------------------------------------------------------------------------------
const snowTex = () => K.canvasTex(64, (x, y) => 0.9 + 0.045 * Math.sin((x * 0.7 + y * 0.35 + tnoise(x / 12, y / 12, 5.3) * 9)) * (0.6 + 0.4 * tnoise(x / 16, y / 16, 4)) + (hash2(x * 5, y * 3) > 0.992 ? 0.1 : 0) + (tnoise(x / 10, y / 10, 6.4) - 0.5) * 0.12 + (tnoise(x / 3, y / 3, 21) - 0.5) * 0.05 + (tnoise(x / 20, y / 2.5, 3.2) - 0.5) * 0.12 + (hash2(x * 3, y * 7) > 0.985 ? 0.07 : 0));
const rockTex = () => K.canvasTex(64, (x, y) => {
  const st = Math.sin(y * 0.55 + tnoise(x / 14, y / 5, 4) * 5) * 0.5 + 0.5, cr = Math.abs(tnoise(x / 9 + 3, y / 6, 7) - 0.5) < 0.03;
  return (cr ? 0.5 : 0.8) + st * 0.1 + (tnoise(x / 4, y / 4, 16) - 0.5) * 0.16 + (hash2(x, y) - 0.5) * 0.06;
});
const grassTex = () => K.canvasTex(64, (x, y) => 0.84 + (tnoise(x / 1.5, y / 6, 42) - 0.5) * 0.3 + (tnoise(x / 9, y / 9, 7) - 0.5) * 0.12);
const barkTex = () => K.canvasTex(32, (x, y) => 0.8 + (tnoise(x / 2, y / 8, 16) - 0.5) * 0.3 + (hash2(x, y) - 0.5) * 0.06);
const marbleTex = () => K.canvasTex(64, (x, y) => { const v = Math.abs(Math.sin(x * 0.16 + y * 0.05 + tnoise(x / 12, y / 12, 5.3) * 7)); return 0.93 - (v < 0.07 ? 0.3 : 0) - (tnoise(x / 5, y / 5, 12) - 0.5) * 0.1; });
const screenTex = () => K.canvasTex(32, (x, y) => (y % 3 === 0 ? 0.7 : 1) * (0.85 + 0.15 * hash2(x >> 1, y >> 2)));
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
    pt(x, y, z) { const v = new THREE.Vector3(x, y, -z).applyMatrix4(M); return [v.x, v.y, v.z]; },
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
function cableTube0(a, b, sag, r0, r1, seg = 40) {
  const P = []; for (let i = 0; i <= seg; i++) { const t = i / seg; P.push(V(mixn(a[0], b[0], t), mixn(a[1], b[1], t) - sag * 4 * t * (1 - t), mixn(a[2], b[2], t))); }
  const pos = [], idx = [], up = new THREE.Vector3(0, 1, 0), S = 4;
  P.forEach((p, i) => {
    const t = (P[Math.min(seg, i + 1)].clone().sub(P[Math.max(0, i - 1)])).normalize(), n = new THREE.Vector3().crossVectors(t, up).normalize(), bb = new THREE.Vector3().crossVectors(t, n), r = mixn(r0, r1, i / seg);
    for (let k = 0; k < S; k++) { const ang = (k / S) * Math.PI * 2 + 0.78; pos.push(p.x + (n.x * Math.cos(ang) + bb.x * Math.sin(ang)) * r, p.y + (n.y * Math.cos(ang) + bb.y * Math.sin(ang)) * r, p.z + (n.z * Math.cos(ang) + bb.z * Math.sin(ang)) * r); }
  });
  for (let i = 0; i < seg; i++) for (let k = 0; k < S; k++) { const a0 = i * S + k, a1 = i * S + ((k + 1) % S), b0 = a0 + S, b1 = a1 + S; idx.push(a0, b0, a1, a1, b0, b1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); K.worldUV(g, 1, 1); return g;
}
let CAB = [], LIGHTS = [], HERO_DISH = null;
function cableTube(a, b, sag, r0, r1, seg = 40) { CAB.push({ a, b, sag, r0, r1 }); return cableTube0(a, b, sag, r0, r1, seg); }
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
  if (def.titleCase) TK.onCase(def.layer, () => worlds.clear());
  const state = () => ST ??= def.init();
  const world = (P) => { const key = JSON.stringify(P); if (!worlds.has(key)) worlds.set(key, def.build(P, state())); return worlds.get(key); };
  function paint(img, fl, P, t, mask) {
    const w = world(P);
    { const ids = Object.keys(w.titles); if (ids.length) { const cur = window.SP_TITLE?.[def.layer] ?? def.titleRec; if (!w.titles[cur]) throw new Error(`${id}: no title ${cur}`); for (const k of ids) w.titles[k].visible = k === cur; } }
    w.update(fl.motion === false ? 0 : t);
    if (window.SP_MODE === 'props' && P.s === 'ridge') P3.furnish('internet/y3t', w.scene, w.cam, fl.motion === false ? 0 : t, { K, PAL: state().PAL, R: { ...R, ...CR } }); // critters (props3t/internet.critters.js), routed for the accepted ridge shot only
    return K.frame(w.scene, w.cam, img, { fl, pal: state().PAL, mask, spread: 0.08, grain: 0.03, edge: 0.45, crease: 0.18, ao: 0.4, ...(def.post ?? {}) });
  }
  SCENES[id] = {
    name: def.name, title: def.title, card: def.card, titles: def.titles, titleCase: def.titleCase, layer: def.layer, mode: 'full', ramps: def.R, s2: { default: 0.84 },
    takes: def.takes, thumbs: def.thumbs, pick: def.pick, pickWhy: def.pickWhy, landed: def.landed,
    render() { return { L: { amb: 0.4, key: { dir: [-0.5, -0.5, -0.6], i: 0.8 }, points: [], haze: { pos: 0.72, amt: 0.4 } }, notes: [], keepOut: def.keepOut ?? [{ x: 0, y: 0, w: 300, h: 30 }] }; },
    postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
    paint,
  };
}
// ---- internet: the summit ----------------------------------------------------------------------------------------------------
const { R, MID } = RM({ csea: ['#7f9cc0', '#e4eef8', '#ffffff', 6], heap: ['#9db4d2', '#f2f7fc', '#ffffff', 6] });
// the critters' own colours (props3t/internet.critters.js only; nothing in the set piece uses them, and they stay out of R
// so the page's grade never snaps a set-piece pixel to them): the carrier's white, blue head and cyan contrail, the
// drone's amber and green lamps, and their ink
const CR = { critter: ramp('#6a7a9c', '#dfe6f6', '#ffffff', 5), crBlue: ramp('#23386e', '#5b8ee6', '#b8d0fa', 4), crCyan: ramp('#1c6470', '#5fd3e0', '#c4f4fa', 4),
  crAmber: ramp('#6a4210', '#e6a23c', '#ffe0a0', 4), crGreen: ramp('#1c5238', '#59c08a', '#b8f0d4', 4), crInk: ramp('#0c0e18', '#262a3c', '#565c74', 3) };
const BANDS = [
  { name: 'sky', ramps: [R.sky, R.cloud], cool: false, s2To: '#586e88' },
  { name: 'ground', ramps: [R.snow, R.rock, R.rockW], cool: false },
  { name: 'csea', ramps: [R.csea], cool: false },
  { name: 'heap', ramps: [R.heap], cool: false },
  { name: 'paint', ramps: [R.red, R.wash, R.yellow, R.blue], cool: false },
  { name: 'metal', ramps: [R.iron, R.brass], cool: false },
  { name: 'wood', ramps: [R.wood, R.woodD], cool: false },
  { name: 'slate', ramps: [R.slate], cool: false },
  { name: 'glass', ramps: [R.glass, R.dark], cool: false },
  { name: 'green', ramps: [R.green, R.pine], cool: false },
  { name: 'ice', ramps: [R.ice], cool: false },
  { name: 'stoneD', ramps: [R.stoneD], cool: false },
  { name: 'critter', ramps: [CR.critter, CR.crBlue, CR.crCyan, CR.crAmber, CR.crGreen, CR.crInk], cool: false },
];
function init() {
  const PAL = K.palette(BANDS, { mode: 'full' });
  const B = (n) => PAL.band(n), M0 = (band, colour, o) => mat(B(band), colour, o);
  const T = { snow: snowTex(), rock: rockTex(), cloud: cloudTex(), ashlar: K.tex.ashlar({}), planks: K.tex.planks({}), tiles: K.tex.tiles({}), glass: K.tex.glass({}), plaster: K.tex.plaster({ seed: 5 }), marble: marbleTex(), screen: screenTex() };
  const MT = {
    ground: M0('ground', '#ffffff', { map: T.snow }), stone: M0('ground', '#a89c90', { map: T.ashlar }), rock: M0('ground', '#ffffff', { map: T.rock }),
    cloud: M0('csea', '#ffffff', { map: T.cloud }), puff: M0('heap', '#ffffff', { map: T.cloud }), slate: M0('slate', MID.slate, { map: T.tiles, side: THREE.DoubleSide }), snowR: M0('ground', '#ffffff', { map: T.snow, side: THREE.DoubleSide }),
    wood: M0('wood', MID.wood, { map: T.planks }), woodD: M0('wood', '#5a3c26', { map: T.planks }), glass: M0('glass', MID.glass, { map: T.glass }), dark: M0('glass', '#1c1a20'),
    red: M0('paint', MID.red), white: M0('paint', '#f4f0e6', { side: THREE.DoubleSide }), yellow: M0('paint', MID.yellow), blue: M0('paint', MID.blue),
    iron: M0('metal', '#4a525c', { side: THREE.DoubleSide }), brass: M0('metal', MID.brass, { phong: true, shininess: 110, specular: 0xffe8a0 }), lamp: M0('paint', '#ff6a40', { emissive: 0xff3010 }), green: M0('green', MID.green, { map: T.plaster }),
    ice: M0('ice', '#bfe4f8', { phong: true, shininess: 140, specular: 0xffffff }), stoneD: M0('stoneD', '#6a5e56', { map: T.ashlar }), stoneL: M0('ground', '#d8ccbc', { map: T.ashlar }),
    win: M0('paint', '#ffd680', { emissive: 0x7a4410 }), packet: M0('paint', '#ffe9a0', { emissive: 0xffc850 }), blu: M0('paint', MID.blue, { side: THREE.DoubleSide }), yel: M0('paint', MID.yellow, { side: THREE.DoubleSide }), red2: M0('paint', MID.red, { side: THREE.DoubleSide }), wht: M0('paint', '#f4f0e6', { side: THREE.DoubleSide }),
    marble: M0('paint', '#f0e8dc', { map: T.marble, phong: true, shininess: 90, specular: 0xffffff }), screen: M0('paint', '#bfeaff', { map: T.screen, emissive: 0x60b8e8 }), neon: M0('paint', '#ff5a44', { emissive: 0xff2a18 }), tileF: M0('stoneD', '#9a8e84', { map: T.tiles }), enamel: M0('paint', '#f6f2ea', { phong: true, shininess: 100, specular: 0xffffff, side: THREE.DoubleSide }), crystal: M0('ice', '#d8f4ff', { phong: true, shininess: 160, specular: 0xffffff, emissive: 0x2a5a8a }), domeG: M0('glass', '#9ac4e0', { phong: true, shininess: 150, specular: 0xffffff }),
    flag: M0('paint', MID.red, { side: THREE.DoubleSide }), dish: M0('paint', '#f2efe6', { side: THREE.DoubleSide }),
  };
  MT.ground.vertexColors = true; MT.rock.vertexColors = true;
  return { PAL, MT, T };
}
// ---- terrain pieces ------------------------------------------------------------------------------------------------------------
const lumpy = (x, z, s = 1) => vnoise(x / 9 * s + 11, z / 9 * s) * 0.6 + vnoise(x / 3.2 * s, z / 3.2 * s + 5) * 0.3 + vnoise(x / 1.1 * s, z / 1.1 * s) * 0.1;
// a peak: height above base falling off with distance (a ridged cone)
const peak = (x, z, cx, cz, h, r, k = 1.5) => { const d = Math.hypot(x - cx, z - cz) / r; if (d > 2.4) return 0; const e0 = Math.exp(-Math.pow(2.4, k)); return h * Math.max(0, Math.exp(-Math.pow(d, k)) - e0) / (1 - e0) * (0.78 + 0.44 * vnoise(x / 17 + cx, z / 17 + cz)); };
const SNOWC = new THREE.Color(1, 1, 1);
function groundCol(x, z, y, ny) {
  // snow where flat enough, grey rock where steep, a warm tinge low down; a mottle so the snow is never one tone
  const steep = c01((0.84 - ny) / 0.28), mot = 0.9 + 0.12 * vnoise(x * 0.6, z * 0.6) + 0.05 * Math.sin(x * 0.9 + z * 0.4 + vnoise(x * 0.2, z * 0.2) * 8);
  const rock = colOf('#8a8690', 0.85 + 0.3 * vnoise(x * 0.3 + 4, z * 0.3));
  const tone = vnoise(x * 0.08 + 3, z * 0.08), sn = SNOWC.clone().multiplyScalar(mot).lerp(new THREE.Color(0.78, 0.86, 1.0), c01((0.5 - tone) * 1.3) * 0.45).lerp(new THREE.Color(1.0, 0.95, 0.84), c01((tone - 0.55) * 1.6) * 0.35);
  return sn.lerp(rock, steep);
}
function boulder(C, m, x, y, z, rx, ry, rz, seed = 1) {
  const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i), n = 1 + 0.3 * (vnoise(vx * 1.7 + seed * 5, vz * 1.7 + vy * 1.4) - 0.5) + 0.12 * (vnoise(vx * 4 + 2, vy * 4 + vz * 4) - 0.5);
    p.setXYZ(i, vx * n * rx, Math.max(vy * n * ry, -ry * 0.3), vz * n * rz);
  }
  g.computeVertexNormals();
  const nn = g.attributes.normal; for (let i = 0; i < p.count; i++) { const sn = c01((nn.getY(i) - 0.25) / 0.4), c = colOf('#a09488', 0.8 + 0.3 * vnoise(i * 0.37, seed)).lerp(SNOWC, sn); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  C.push(x, y, z, seed * 40); C.geo(m, g, { uv: [1.2, 1.2] }); C.pop();
}
// ---- the relay station's parts -------------------------------------------------------------------------------------------------
function mast(C, M, x, y, z, h, w0 = 1.5, w1 = 0.7) {
  C.push(x, y, z);
  const seg = Math.round(h / 2.2), at = (k) => k / seg, wd = (t) => mixn(w0, w1, t);
  const L = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (let k = 0; k < seg; k++) {
    const t0 = at(k), t1 = at(k + 1), a = wd(t0) / 2, b = wd(t1) / 2, m = k % 2 ? M.white : M.red;
    L.forEach(([sx, sz]) => C.rod(m, [sx * a, h * t0, sz * a], [sx * b, h * t1, sz * b], 0.07, 5));
    // a ring of braces and one diagonal per face
    for (let f = 0; f < 4; f++) { const [ax, az] = L[f], [bx, bz] = L[(f + 1) % 4]; C.rod(M.iron, [ax * b, h * t1, az * b], [bx * b, h * t1, bz * b], 0.04, 4); C.rod(M.iron, [ax * a, h * t0, az * a], [bx * b, h * t1, bz * b], 0.035, 4); }
  }
  for (const t of [0.35, 0.7]) { const q = wd(t) / 2 + 0.25; C.box(M.iron, -q, q, h * t, h * t + 0.06, -q, q); }
  C.rod(M.iron, [0, h, 0], [0, h + 2.4, 0], 0.05, 5); C.box(M.lamp, -0.12, 0.12, h + 2.4, h + 2.65, -0.12, 0.12);
  C.pop();
}
function dishGeo(R, ang) { return new THREE.SphereGeometry(R, 22, 7, 0, Math.PI * 2, 0, ang); }
// a dish of radius r on a short boom at p, facing `aim` (scene direction)
function dish(C, M, p, r, aim) {
  const R = r * 1.45, ang = Math.asin(r / R), g = dishGeo(R, ang), a = new THREE.Vector3(aim[0], aim[1], -aim[2]).normalize();
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), a));
  const depth = R * (1 - Math.cos(ang)), c = V(...p).addScaledVector(a, R - depth * 0.5);
  g.translate(c.x, c.y, c.z); C.geo(M.dish, g, { uv: [2, 2] });
  const feed = V(...p).addScaledVector(a, r * 0.75); C.rod(M.iron, [p[0], p[1], p[2]], [feed.x, feed.y, -feed.z], 0.04, 4); C.rod(M.iron, [p[0], p[1], p[2]], [p[0] - aim[0] * 0.1, p[1] - 0.8, p[2] - aim[2] * 0.1], 0.07, 4);
}
// a panel antenna: a tall white slab on a bracket
const panel = (C, M, x, y, z, w, h) => { C.box(M.white, x - w / 2, x + w / 2, y, y + h, z - 0.08, z + 0.08, { uv: [1, 1] }); C.box(M.iron, x - 0.05, x + 0.05, y - 0.3, y + h + 0.3, z - 0.02, z + 0.2); };
function station(C, M, x, y, z, { w = 8, d = 5, h = 3.2, yaw = 0, smoke = null } = {}) {
  C.push(x, y, z, yaw);
  C.box(M.stone, 0, w, -0.8, h, 0, d, { uv: [1.8, 1.4] });                         // the stone base, sunk into the snow
  C.box(M.stone, -0.1, w + 0.1, 0, 0.35, -0.1, d + 0.1, { uv: [1.8, 1.4] });
  C.gable(M.slate, M.stone, 0, w, h, h + 1.5, 0, d, 0.4, true, [1.2, 1.2]);
  C.gable(M.snowR, M.stone, 0.15, w - 0.15, h + 0.12, h + 1.62, 0.15, d - 0.15, 0.2, true, [3, 3]);
  // front (toward us): a door in a frame with a step, windows with sills, a cable duct
  C.box(M.woodD, 1.0, 2.3, 0.35, 2.5, -0.09, 0.02, { uv: [1, 1] }); C.box(M.wood, 0.85, 2.45, 2.5, 2.68, -0.14, 0.02, { uv: [1, 1] }); C.box(M.stone, 0.7, 2.6, 0, 0.35, -0.7, 0, { uv: [1, 1] });
  for (const wx of [4.0, 5.9]) { C.box(M.win, wx, wx + 1.1, 1.2, 2.5, -0.05, 0.02, { uv: [0.5, 0.5] }); C.box(M.woodD, wx + 0.52, wx + 0.58, 1.2, 2.5, -0.09, 0.03, { uv: [1, 1] }); C.box(M.woodD, wx, wx + 1.1, 1.82, 1.88, -0.09, 0.03, { uv: [1, 1] }); C.box(M.wood, wx - 0.1, wx + 1.2, 1.05, 1.2, -0.2, 0.02, { uv: [1, 1] }); C.box(M.wood, wx - 0.08, wx + 1.18, 2.5, 2.62, -0.1, 0.02, { uv: [1, 1] }); }
  C.box(M.iron, w - 0.5, w - 0.35, 0.4, h + 0.6, -0.12, 0, { uv: [1, 1] });
  // the end wall (left): one window
  C.box(M.glass, -0.04, 0.02, 1.2, 2.5, 1.6, 2.7, { uv: [0.5, 0.5] }); C.box(M.wood, -0.14, 0.02, 1.05, 1.2, 1.5, 2.8, { uv: [1, 1] });
  // quoins, plinth band, fascia, icicles, a drift, lit windows
  for (let k = 0; k < 4; k++) { const yq = 0.35 + k * 0.75, ex = k % 2 ? 0.0 : 0.18; C.box(M.stoneL, -0.12, 0.5 + ex, yq, yq + 0.37, -0.1, 0.02, { uv: [1, 1] }); C.box(M.stoneL, w - 0.5 - ex, w + 0.12, yq, yq + 0.37, -0.1, 0.02, { uv: [1, 1] }); }
  C.box(M.stoneD, -0.14, w + 0.14, 0, 0.5, -0.14, 0.0, { uv: [1.4, 1.4] });
  C.box(M.woodD, -0.45, w + 0.45, h - 0.08, h + 0.12, -0.5, -0.38, { uv: [1, 1] });
  for (let k = 0; k < 17; k++) { const ix = -0.3 + k * ((w + 0.6) / 16), L = 0.25 + 0.5 * hash2(k, 7), g = new THREE.ConeGeometry(0.05, L, 4); g.rotateX(Math.PI); g.translate(ix, h - 0.12 - L / 2, -0.44); C.geo(M.ice, g, { uv: [1, 1] }); }
  { const g = new THREE.SphereGeometry(1, 9, 6); g.scale(1.6, 0.55, 1.0); g.translate(w + 0.5, 0.1, 0.3); C.geo(M.snowR, g, { uv: [3, 3] }); const g2 = new THREE.SphereGeometry(1, 9, 6); g2.scale(1.2, 0.4, 0.8); g2.translate(2.2, 0.0, -0.6); C.geo(M.snowR, g2, { uv: [3, 3] }); }
  { const P = C.pt(1.65, 1.4, -1.0); LIGHTS.push(P); const Q = C.pt(5.4, 1.8, -1.0); LIGHTS.push(Q); }
  // the chimney
  C.box(M.stone, w - 2.2, w - 1.5, h + 0.6, h + 2.6, d * 0.55, d * 0.55 + 0.7, { uv: [1, 1] });
  C.pop();
  return { smoke: [x + w - 1.85, y + h + 2.6, z + d * 0.55 + 0.35] };
}
function pylon(C, M, x, y, z, h, w = 2.4, arm = 3.0) {
  C.push(x, y, z);
  for (const s of [-1, 1]) { C.rod(M.iron, [s * w / 2, 0, -0.4], [s * 0.35, h, 0], 0.09, 5); C.rod(M.iron, [s * w / 2, 0, 0.4], [s * 0.35, h, 0], 0.09, 5); }
  C.rod(M.iron, [-w / 2, 0, 0], [w / 2, 0, 0], 0.06, 4);
  for (const k of [0.3, 0.6]) C.rod(M.iron, [-mixn(w / 2, 0.35, k), h * k, 0], [mixn(w / 2, 0.35, k), h * k, 0], 0.05, 4);
  C.rod(M.red, [-arm, h * 0.94, 0], [arm, h * 0.94, 0], 0.1, 5); C.rod(M.white, [-arm, h * 0.94, 0], [-arm * 0.3, h * 0.94, 0], 0.11, 5);
  for (const s of [-arm, 0, arm]) C.rod(M.brass, [s, h * 0.94, 0], [s, h * 0.94 - 0.55, 0], 0.12, 5);
  C.pop();
  return [-arm, 0, arm].map((s) => [x + s, y + h * 0.94 - 0.55, z]);
}
// the weather mast: a pole with three spinning cups and a vane, a red flag
function weather(scene, anim, M, x, y, z, h = 4.2) {
  const C = Coll(), g = new THREE.Group();
  C.push(x, y, z); C.rod(M.iron, [0, 0, 0], [0, h, 0], 0.09, 5); C.rod(M.iron, [-0.6, h * 0.8, 0], [0.6, h * 0.8, 0], 0.04, 4); C.pop(); C.flush(g);
  const cups = new THREE.Group(); cups.position.copy(V(x, y + h + 0.1, z));
  for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2, arm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 4), M.iron); arm.rotation.z = Math.PI / 2; arm.rotation.y = -a; arm.position.set(Math.cos(a) * 0.27, 0, -Math.sin(a) * 0.27); cups.add(arm);
    const cup = new THREE.Mesh(new THREE.SphereGeometry(0.13, 6, 4, 0, Math.PI * 2, 0, Math.PI / 2), M.white); cup.rotation.x = Math.PI / 2; cup.position.set(Math.cos(a) * 0.55, 0, -Math.sin(a) * 0.55); cup.castShadow = true; cups.add(cup); }
  g.add(cups); anim.push((t) => { cups.rotation.y = t * 5; });
  scene.add(g);
}
// a flag on a pole: a strip whose vertices wave downwind
function flagOn(scene, anim, M, x, y, z, w = 1.5, h = 0.9, dir = 1) {
  const geo = new THREE.PlaneGeometry(w, h, 8, 3), base = geo.attributes.position.array.slice(), mesh = new THREE.Mesh(geo, M.flag); mesh.castShadow = true;
  mesh.position.copy(V(x + (dir * w) / 2, y, z));
  anim.push((t) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const u = (base[i * 3] * dir + w / 2) / w; p.setZ(i, Math.sin(u * 7 - t * 6) * 0.14 * u); p.setY(i, base[i * 3 + 1] + Math.sin(u * 5 - t * 5) * 0.05 * u); } p.needsUpdate = true; geo.computeVertexNormals(); });
  scene.add(mesh);
}
// wind-blown snow: small flat blobs that drift downwind and fade out by shrinking
function plumes(scene, anim, M, region, n, seed, wind = [1, 0.1, 0.35]) {
  const R0 = rng(seed), im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), M.ground, n), o = new THREE.Object3D(), ph = [];
  for (let i = 0; i < n; i++) ph.push([R0(), region.x0 + R0() * (region.x1 - region.x0), region.y0 + R0() * (region.y1 - region.y0), region.z0 + R0() * (region.z1 - region.z0), 0.07 + R0() * 0.12]);
  im.frustumCulled = false; scene.add(im);
  anim.push((t) => { ph.forEach(([p0, x, y, z, r], i) => { const u = (p0 + t * 0.09) % 1, f = Math.sin(u * Math.PI), d = u * 16; o.position.copy(V(x + wind[0] * d, y + wind[1] * d * 0.5 + 0.2 * Math.sin(u * 20 + i), z + wind[2] * d)); o.scale.set(r * 2.6 * f, r * f, r * 1.4 * f); o.rotation.set(0, 0, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; });
}
function smokeAt(scene, anim, M, p, n = 7) {
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), M.snowR, n), o = new THREE.Object3D(); im.frustumCulled = false; scene.add(im);
  anim.push((t) => { for (let i = 0; i < n; i++) { const u = (t * 0.22 + i / n) % 1, s = 0.12 + u * 0.55; o.position.copy(V(p[0] + u * 2.4 + 0.2 * Math.sin(u * 9 + i), p[1] + u * 4.2, p[2])); o.scale.setScalar(s * (1 - u * 0.5)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } im.instanceMatrix.needsUpdate = true; });
}
// ---- the shots -----------------------------------------------------------------------------------------------------------------
const SUN = { toSun: [-0.6, 0.4, -0.55], colour: 0xfff0d2, intensity: 4.4 };
// the ledge the camera stands on is flat (y 0) for z < 7 and x in [-11, 8]; every shot keeps that, so props have ground
// terrain as a body (1 on the ridge, 0 in the abyss) over a floor 62 m down, plus peaks that stand out of the cloud, plus flat shelves
const FLOORY = -50;
const flatten = (y, x, z, cx, cz, rx, rz, fade, ty) => mixn(y, ty, 1 - ss(0, fade, Math.max(Math.abs(x - cx) - rx, Math.abs(z - cz) - rz, 0)));
const B = (x, z, xr, xl, zf, fr = 22, sl = 0) => 1 - Math.max(ss(xr + sl * z, xr + sl * z + fr, x), ss(xl, xl - fr, x), ss(zf, zf + fr, z));
const lift = (x, z, a, b) => (lumpy(x, z, 1.0) - 0.5) * a * ss(3, 9, z) * b;
const SHOTS = {
  // 0: the station on the ridge, cables to a far peak, the cloud sea at right
  ridge: {
    eye: 1.7, vx: 150, vy: 86, f: 124, cloudY: -24,
    H(x, z) {
      const body = B(x, z, 1.5, -40, 46, 14, 0.24);
      let y = FLOORY + 50 * body + lift(x, z, 1.4, body) + peak(x, z, -42, 36, 17, 26, 1.7) * body;
      y = flatten(y, x, z, -11, 15, 8, 5, 6, 0.3);
      y += peak(x, z, 128, 150, 86, 56) + peak(x, z, 40, 90, 40, 26) + peak(x, z, -20, 220, 100, 70) + peak(x, z, 170, 230, 96, 80) + peak(x, z, -150, 300, 90, 100) + peak(x, z, 60, 480, 110, 150);
      return y;
    },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx, ZS = 14, SX = -15;
      const gy = (x, z) => H(x, z);
      const st = station(C, M, SX, gy(SX + 4, ZS) + 0.15, ZS, { w: 8.5, d: 5.2, h: 3.2 });
      mast(C, M, SX - 4.5, gy(SX - 4.5, ZS + 3), ZS + 3, 12.5);
      dish(C, M, [SX - 4.5 + 0.8, gy(SX - 4.5, ZS + 3) + 9.6, ZS + 3 - 0.8], 1.5, [0.55, 0.12, -0.8]);
      dish(C, M, [SX - 4.5 - 0.8, gy(SX - 4.5, ZS + 3) + 6.4, ZS + 3 - 0.8], 1.0, [-0.2, 0.1, -0.95]);
      panel(C, M, SX - 4.5, gy(SX - 4.5, ZS + 3) + 11, ZS + 3 - 0.7, 0.5, 1.4);
      const pk = [[124, 146], [-22, 220]];
      const tops = pk.map(([px, pz]) => { const y0 = gy(px, pz); pylon(C, M, px, y0 + 0.6, pz, 10, 3.6, 4.5); return [px, y0 + 10 * 0.94 + 0.6 - 0.55, pz]; });
      const mt = [SX - 4.5, gy(SX - 4.5, ZS + 3) + 12.2, ZS + 3];
      for (const [i, dy] of [[0, 0], [0, -0.6]]) { const a = [mt[0], mt[1] + dy, mt[2]], b = tops[i]; C.geo(M.iron, cableTube(a, [b[0], b[1] + dy * 0.2, b[2]], 4 + dy * 0.5, 0.1, 0.7, 30)); }
      // the line down from the mast to the station roof, a guyed brace, and cable along the ground to the door
      C.rod(M.iron, [SX - 4.5, gy(SX - 4.5, ZS + 3) + 11.8, ZS + 3], [SX + 2, gy(SX + 4, ZS) + 5, ZS + 1], 0.04, 4);
      C.rod(M.iron, [SX - 4.5, gy(SX - 4.5, ZS + 3) + 11.8, ZS + 3], [SX - 11, gy(SX - 11, ZS - 2) + 0.3, ZS - 3], 0.04, 4);
      // round 16 (owner: "the hut seems to be slightly obscured by that flag in front, just give it a nudge"): the weather
      // mast and its flag stand 3.5 m further right, clear of the hut's end
      const w = weather(scene, anim, M, SX + 14.5, gy(SX + 14.5, ZS + 5), ZS + 5, 4.2);
      flagOn(scene, anim, M, SX + 14.55, gy(SX + 14.5, ZS + 5) + 3.3, ZS + 5, 1.5, 0.9, 1);
      for (const [x, z, r] of [[-3.5, 9.5, 0.9], [3.6, 12, 1.0], [-6.5, 10, 0.7], [1.5, 26, 1.6], [-26, 16, 1.8], [-2, 40, 2.4]]) boulder(C, M.rock, x, gy(x, z) - 0.15, z, r * 1.2, r * 0.8, r, x + z);
      ctx.smoke = st.smoke;
      plumes(scene, anim, M, { x0: 4, x1: 9, y0: 0.1, y1: 0.7, z0: 6, z1: 30 }, 14, 4, [1, 0.1, 0.4]);
    },
  },
  // 1: standing at the pylon: three cables go peak to peak across the gap
  span: {
    eye: 1.7, vx: 130, vy: 80, f: 118, cloudY: -24,
    H(x, z) {
      const body = B(x, z, 3, -34, 38, 14, 0.16);
      let y = FLOORY + 50 * body + lift(x, z, 1.2, body) + peak(x, z, -34, 14, 14, 20, 1.7) * body;
      y = flatten(y, x, z, -9.5, 26, 7, 5, 6, 0.3);
      y += peak(x, z, 126, 186, 86, 50, 1.6) + peak(x, z, 40, 356, 112, 90) + peak(x, z, 250, 330, 88, 70) + peak(x, z, -140, 300, 84, 90) + peak(x, z, 160, 560, 110, 140);
      return y;
    },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx, y0 = H(2, 12);
      const a = pylon(C, M, 2, H(2, 11), 11, 12.5, 4.4, 5.2);          // the big one, left of the lane, three insulators
      const tx = 126, tz = 186, ty = H(tx, tz) + 0.4;
      const b = pylon(C, M, tx, ty, tz, 9, 3.4, 4.2);
      a.forEach((p, i) => C.geo(M.iron, cableTube(p, b[i], 5.2 - i * 0.5, 0.11, 0.6, 36)));
      const c2 = pylon(C, M, 40, H(40, 356) + 0.5, 356, 12, 3.6, 4.4);
      b.forEach((p, i) => C.geo(M.iron, cableTube(p, c2[i], 6.5, 0.6, 1.0, 36)));
      station(C, M, -9.5, H(-5, 24) + 0.15, 24, { w: 7.5, d: 4.6, h: 3 });
      mast(C, M, -3.5, H(-3.5, 25), 25, 10);
      for (const [x, z, r] of [[-5, 8, 1.1], [6.4, 9, 0.9], [-9, 14, 1.4], [4, 18, 1.6], [-14, 11, 1.8]]) boulder(C, M.rock, x, H(x, z) - 0.15, z, r * 1.2, r * 0.8, r, x * 3 + z);
      flagOn(scene, anim, M, 4.8, H(5, 14) + 2.9, 14, 1.4, 0.8, 1); C.rod(M.iron, [4.75, H(5, 14), 14], [4.75, H(5, 14) + 3.5, 14], 0.05, 5);
      plumes(scene, anim, M, { x0: 3, x1: 8, y0: 0.2, y1: 0.8, z0: 5, z1: 40 }, 12, 9, [1, 0.12, 0.5]);
    },
  },
  // 2: a low look up at the dish array
  dishes: {
    eye: 1.1, vx: 150, vy: 118, f: 104, cloudY: -24,
    H(x, z) {
      const body = B(x, z, 5, -34, 42, 14, 0.22);
      let y = FLOORY + 50 * body + lift(x, z, 1.1, body) + peak(x, z, -34, 20, 12, 18, 1.7) * body;
      y = flatten(y, x, z, -17.5, 16, 6, 4, 6, 0.3);
      y += peak(x, z, 140, 300, 90, 100) + peak(x, z, -170, 280, 80, 90) + peak(x, z, 20, 520, 112, 140);
      return y;
    },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx, mx = -3.5, mz = 17, my = H(mx, mz);
      mast(C, M, mx, my, mz, 18, 2.0, 0.8);
      dish(C, M, [mx + 1.1, my + 11.6, mz - 1.1], 2.3, [0.5, 0.1, -0.85]);
      dish(C, M, [mx - 1.1, my + 7.2, mz - 1.1], 1.5, [-0.45, 0.05, -0.9]);
      dish(C, M, [mx + 0.2, my + 15.6, mz - 1.0], 1.0, [0.1, 0.2, -0.97]);
      panel(C, M, mx + 0.5, my + 3.4, mz - 1.2, 0.6, 1.6); panel(C, M, mx - 0.7, my + 3.4, mz - 1.2, 0.6, 1.6);
      station(C, M, -17.5, H(-14, 14) + 0.15, 14, { w: 8, d: 5, h: 3.1 });
      for (const [x, z, r] of [[5.5, 9, 0.8], [-8.5, 8, 0.9], [8, 16, 1.5], [-12, 22, 2.2], [11, 30, 2.4]]) boulder(C, M.rock, x, H(x, z) - 0.15, z, r * 1.2, r * 0.8, r, x + 2 * z);
      weather(scene, anim, M, 6.3, H(6.3, 12), 12, 3.6);
      flagOn(scene, anim, M, mx + 0.1, my + 17.6, mz, 1.4, 0.8, 1);
      plumes(scene, anim, M, { x0: 6, x1: 10, y0: 0.2, y1: 1.2, z0: 5, z1: 30 }, 12, 11, [1, 0.15, 0.3]);
    },
  },
  // 3: out over the cloud sea, from the edge of the ledge
  sea: {
    eye: 1.7, vx: 150, vy: 52, f: 128, cloudY: -24,
    H(x, z) {
      const b1 = B(x, z, 40, -46, 6.5, 16), b2 = (1 - ss(-4, 10, x)) * ss(-42, -24, x) * (1 - ss(80, 100, z));
      const body = Math.max(b1, b2);
      let y = FLOORY + 50 * body + lift(x, z, 0.6, body) * (z < 10 ? 1 : 0.4) + 6 * ss(-4, -22, x) * ss(8, 40, z) * body;
      y += peak(x, z, 80, 110, 90, 40, 1.7) + peak(x, z, -60, 190, 100, 60) + peak(x, z, 200, 230, 104, 70) + peak(x, z, 10, 330, 112, 90) + peak(x, z, -230, 300, 90, 90) + peak(x, z, 130, 480, 120, 130);
      return y;
    },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx;
      for (const [x, z, r] of [[-5.5, 4.2, 0.9], [4.5, 6.2, 0.7], [-1.5, 9.5, 1.0], [8, 5, 1.1], [-9, 8, 1.4], [10.5, 9, 1.6]]) boulder(C, M.rock, x, Math.max(H(x, z), -3) - 0.15, z, r * 1.2, r * 0.8, r, x + 2 * z);
      // a cairn and a pole at the edge
      C.push(-3.6, H(-3.6, 5.2), 5.2);
      [[0, 0.5, 0.9], [0.05, 1.1, 0.7], [-0.04, 1.6, 0.5], [0.0, 2.0, 0.34]].forEach(([dx, y, r], i) => C.box(M.stone, dx - r / 2, dx + r / 2, y - 0.3, y + 0.3, -r / 2, r / 2, { uv: [1, 1] }));
      C.pop();
      // a far station on a spur and the line that runs out over the clouds to a peak
      const sx = 62, sz = 118, sy = H(sx, sz);
      pylon(C, M, sx, sy + 0.4, sz, 9, 3.2, 4);
      const tx = -60, tz = 190;
      const a = [-3, 0, 3].map((s) => [sx + s * 1.3, sy + 0.4 + 9 * 0.94 - 0.55, sz]);
      const t2 = pylon(C, M, tx, H(tx, tz) + 0.4, tz, 10, 3.6, 4.4);
      a.forEach((p, i) => C.geo(M.iron, cableTube(p, t2[i], 3.2, 0.3, 0.9, 36)));
      const mastX = -22, mastZ = 64; mast(C, M, mastX, H(mastX, mastZ), mastZ, 14);
      plumes(scene, anim, M, { x0: -4, x1: 3, y0: -2, y1: 1, z0: 6, z1: 16 }, 12, 6, [0.25, 0.5, 1]);
    },
  },
  // 4: at the station door; weather and the instrument cage
  door: {
    eye: 1.7, vx: 150, vy: 90, f: 146, cloudY: -24,
    H(x, z) {
      const body = B(x, z, 7, -36, 50, 14, 0.22);
      let y = FLOORY + 50 * body + lift(x, z, 1.1, body) + peak(x, z, -34, 40, 14, 22, 1.7) * body;
      y += peak(x, z, 160, 260, 94, 90) + peak(x, z, -90, 320, 90, 100) + peak(x, z, 10, 520, 112, 120);
      return y;
    },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx, hx = -9.5, hz = 10;
      station(C, M, hx, H(hx + 4, hz) + 0.12, hz, { w: 12, d: 6, h: 3.4 });
      // a snow drift in front of the wall and against the door step
      C.push(hx + 5, H(0, hz) - 0.1, hz - 1.4);
      for (const [dx, r, h] of [[0, 2.6, 0.7], [3.2, 2.0, 0.5], [-3.3, 1.8, 0.55]]) { const g = new THREE.SphereGeometry(1, 9, 6); g.scale(r, h, 1.4); g.translate(dx, 0, 0); C.geo(M.snowR, g, { uv: [3, 3] }); }
      C.pop();
      // the instrument cage on legs: white louvred box
      const cx = 5.2, cz = 8.5, cy = H(cx, cz);
      C.push(cx, cy, cz);
      for (const [dx, dz] of [[-0.45, -0.3], [0.45, -0.3], [-0.45, 0.3], [0.45, 0.3]]) C.rod(M.white, [dx, 0, dz], [dx, 1.1, dz], 0.04, 4);
      C.box(M.white, -0.62, 0.62, 1.1, 1.85, -0.42, 0.42, { uv: [0.4, 0.4] }); C.box(M.white, -0.7, 0.7, 1.85, 1.95, -0.5, 0.5); C.box(M.iron, -0.5, 0.5, 1.15, 1.8, -0.43, -0.4);
      C.pop();
      weather(scene, anim, M, 8.4, H(8.4, 13), 13, 5.0);
      C.rod(M.iron, [11.2, H(11, 14), 14], [11.2, H(11, 14) + 5.4, 14], 0.06, 5); flagOn(scene, anim, M, 11.25, H(11, 14) + 4.6, 14, 1.8, 1.1, 1);
      mast(C, M, hx + 15, H(hx + 15, 15), 15, 9);
      for (const [x, z, r] of [[-12, 6, 0.8], [14, 20, 1.6], [-6, 18, 1.3], [3, 22, 1.8]]) boulder(C, M.rock, x, H(x, z) - 0.15, z, r * 1.2, r * 0.8, r, x + z);
      smokeAt(scene, anim, M, [hx + 12 - 1.85, H(hx + 4, hz) + 0.12 + 3.4 + 2.6, hz + 6 * 0.55 + 0.35], 7);
    },
  },
  // 5: the whole ridge from its end, the station small on the skyline and cables fanning to peaks either side
  line: {
    eye: 1.7, vx: 150, vy: 80, f: 82, cloudY: -24,
    H(x, z) {
      const cx = 14 * Math.sin(z / 60), wid = 7 + 6 * vnoise(z / 40, 3);
      const body = (1 - ss(wid, wid + 22, Math.abs(x - cx))) * (1 - ss(300, 330, z));
      let y = FLOORY + 50 * body + lift(x, z, 1.1, body) + 3 * ss(40, 140, z) * body + 22 * ss(130, 230, z) * body * (1 - ss(250, 320, z));
      y += peak(x, z, 170, 250, 96, 70) + peak(x, z, -150, 300, 100, 80) + peak(x, z, 80, 478, 112, 120) + peak(x, z, -60, 650, 120, 160) + peak(x, z, 260, 520, 100, 100);
      return y;
    },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx, sx = 6, sz = 205, sy = H(sx, sz) + 0.2;
      station(C, M, sx - 3.5, sy, sz, { w: 8, d: 5, h: 3.2 });
      mast(C, M, sx + 6, H(sx + 6, sz + 2), sz + 2, 22, 2.2, 0.9);
      const top = [sx + 6, H(sx + 6, sz + 2) + 21, sz + 2];
      for (const [px, pz, h] of [[170, 250, 11], [-150, 300, 12], [80, 478, 12]]) {
        const y0 = H(px, pz) + 0.4, pt = pylon(C, M, px, y0, pz, h, 4, 5);
        C.geo(M.iron, cableTube([top[0], top[1], top[2]], pt[1], 9 + Math.hypot(px - top[0], pz - top[2]) * 0.03, 0.25, 0.6, 36));
        C.geo(M.iron, cableTube([top[0], top[1] - 1.2, top[2]], pt[0], 8 + Math.hypot(px - top[0], pz - top[2]) * 0.03, 0.25, 0.6, 36));
      }
      for (const z of [12, 44, 80, 120, 160]) { const x = 14 * Math.sin(z / 60) + (z % 2 ? 3 : -3); C.rod(M.red, [x, H(x, z), z], [x, H(x, z) + 3.2, z], 0.12, 5); C.rod(M.white, [x, H(x, z) + 1.6, z], [x, H(x, z) + 3.2, z], 0.13, 5); }
      for (const [x, z, r] of [[-5, 9, 0.9], [5, 12, 1.0], [-7, 22, 1.5], [9, 30, 1.8]]) boulder(C, M.rock, x + 14 * Math.sin(z / 60), H(x + 14 * Math.sin(z / 60), z) - 0.15, z, r * 1.2, r * 0.8, r, x + z);
      plumes(scene, anim, M, { x0: 6, x1: 14, y0: 0.2, y1: 1.4, z0: 8, z1: 60 }, 12, 5, [1, 0.1, 0.3]);
    },
  },
};
// what every shot gets: ice on the ledge (a frozen pool that mirrors the sky), striped marker poles with pennants, a pennant line
// from the mast, drift ridges and a rime of small rocks, so the near snow is never one value
function extras(ctx, S, cfg) {
  const { scene, C, anim, M, H } = ctx; cfg = { ...cfg, s: ctx.shot };
  const ledge = [[-5.5, 4.2, 1.7, 1.0], [6.5, 3.4, 1.2, 0.8]];
  for (const [x, z, rx, rz] of ledge) {
    const g = new THREE.CircleGeometry(1, 20); g.rotateX(-Math.PI / 2); g.scale(rx, 1, rz); g.translate(x, H(x, z) + 0.035, -z);
    const m = new THREE.Mesh(g, M.ice); m.receiveShadow = true; scene.add(m);
    for (let k = 0; k < 4; k++) { const gx = x + (hash2(k, x) - 0.5) * rx * 1.2, gz = z + (hash2(x, k) - 0.5) * rz * 1.2; C.box(M.white, gx - 0.12, gx + 0.12, H(x, z) + 0.04, H(x, z) + 0.05, gz - 0.02, gz + 0.02); }
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 4, 20), M.snowR); rim.rotation.x = Math.PI / 2; rim.scale.set(rx, rz, 1); rim.position.copy(V(x, H(x, z) + 0.03, z)); scene.add(rim);
  }
  // marker poles: red and white bands with a pennant, seated on the ledge
  const cols = [M.red2, M.wht, M.blu, M.yel];
  for (const [x, z] of [[-9.5, 3], [-8, 7.5], [8.5, 5.5], [10.5, 10]]) {
    const y = H(x, z), top = y + 2.6; for (let k = 0; k < 4; k++) C.rod(k % 2 ? M.white : M.red, [x, y + k * 0.65, z], [x, y + (k + 1) * 0.65, z], 0.06, 5);
    const f = new THREE.PlaneGeometry(0.7, 0.4, 4, 1); f.translate(0.35, 0, 0); f.translate(x, top - 0.25, -z); const msh = new THREE.Mesh(f, M.flag); msh.castShadow = true; scene.add(msh);
    const base = f.attributes.position.array.slice(), ph = x; anim.push((t) => { const p = f.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -z + Math.sin((base[i * 3] - x) * 9 - t * 6 + ph) * 0.07 * (base[i * 3] - x)); p.needsUpdate = true; });
    const gd = new THREE.SphereGeometry(1, 8, 5); gd.scale(0.9, 0.3, 0.7); gd.translate(x, y, -z); C.geo(M.snowR, gd, { uv: [3, 3] });
  }
  // a pennant line strung between two poles near the camera
  { const a = [-9.5, H(-9.5, 3) + 2.5, 3], b = [-8, H(-8, 7.5) + 2.5, 7.5], n = 9;
    C.geo(M.iron, cableTube0(a, b, 0.5, 0.02, 0.03, 12));
    for (let k = 1; k < n; k++) { const u = k / n, px = mixn(a[0], b[0], u), py = mixn(a[1], b[1], u) - 0.5 * 4 * u * (1 - u), pz = mixn(a[2], b[2], u); const g = new THREE.ConeGeometry(0.16, 0.4, 3); g.rotateX(Math.PI); g.translate(px, py - 0.2, -pz); C.geo(cols[k % 4], g, { uv: [1, 1] }); }
  }
  if (cfg.s === 'ridge' || cfg.s === 'door') { crystals(C, M, 4.2, H(4.2, 5.0), 5.0, 8, 3); crystals(C, M, -2.6, H(-2.6, 3.4), 3.4, 5, 8); }
  if (cfg.s === 'ridge') { hero(C, M, scene, 5.8, H(5.8, 18) + 0.1, 18, 5.2); ctx.heroDish = HERO_DISH; }
  // drift ridges across the near ledge
  for (const [x, z, r, h] of [[-2.5, 2.2, 1.1, 0.22], [2, 3.6, 0.9, 0.2], [0.5, 5.4, 1.3, 0.24], [-6.5, 7.6, 1.0, 0.26]]) { const g = new THREE.SphereGeometry(1, 10, 6); g.scale(r, h, r * 0.4); g.translate(x, H(x, z), -z); C.geo(M.snowR, g, { uv: [3, 3] }); }
}
// the hero: a great enamel dish on a marble plinth on a tiled terrace, a neon ring on its rim, a lit screen in the plinth
function hero(C, M, scene, x, y, z, r = 4.3) {
  C.push(x, y, z);
  C.box(M.tileF, -r * 1.25, r * 1.25, -0.4, 0.22, -r * 0.9, r * 0.9, { uv: [1.2, 1.2] });
  C.box(M.stoneL, -r * 1.3, r * 1.3, 0.1, 0.3, -r * 0.95, -r * 0.88, { uv: [1, 1] });
  C.box(M.marble, -1.6, 1.6, 0.22, 1.4, -1.0, 1.0, { uv: [1.5, 1.5] });
  C.box(M.brass, -1.7, 1.7, 1.4, 1.52, -1.1, 1.1);
  C.box(M.marble, -0.7, 0.7, 1.52, r * 0.95, -0.55, 0.55, { uv: [1.5, 1.5] });
  C.box(M.iron, -0.4, 0.4, 1.0, 1.28, -1.04, -0.98); C.box(M.screen, -1.0, 1.0, 0.35, 1.1, -1.06, -1.0, { uv: [1, 1] });
  for (const s of [-1, 1]) C.rod(M.iron, [s * 0.9, r * 0.92, 0], [s * 1.2, r * 1.35, 0.4], 0.14, 5);
  C.pop();
  const p = [x, y + r * 1.4, z + 0.3], aim = [-0.28, 0.42, -0.86];
  dish(C, M, p, r, aim); HERO_DISH = { p, aim, r };
  const a = new THREE.Vector3(aim[0], aim[1], -aim[2]).normalize(), R = r * 1.45, ang = Math.asin(r / R), depth = R * (1 - Math.cos(ang)), c = V(...p).addScaledVector(a, R - depth * 0.5);
  const rimC = V(...p).addScaledVector(a, R - depth * 0.5 + (R * Math.cos(ang) - (R - depth * 0.5)) * 0 );
  // rings on the bowl (rib bands) and the neon rim
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), a);
  const base = V(...p).addScaledVector(a, depth * 0.0);
  const ring = new THREE.TorusGeometry(r, 0.07, 5, 40); ring.applyQuaternion(q); ring.translate(base.x, base.y, base.z); C.geo(M.neon, ring, { uv: [1, 1] });
  for (const k of [0.45, 0.72]) { const rr = r * k, dz = R - Math.sqrt(R * R - rr * rr), g = new THREE.TorusGeometry(rr, 0.035, 4, 32); g.applyQuaternion(q); const o = V(...p).addScaledVector(a, depth - dz + 0.0); g.translate(o.x, o.y, o.z); C.geo(M.iron, g, { uv: [1, 1] }); }
  const f = V(...p).addScaledVector(a, r * 0.75); const dome = new THREE.SphereGeometry(0.4, 10, 7); dome.translate(f.x, f.y, f.z); C.geo(M.domeG, dome, { uv: [1, 1] });
  const hz = new THREE.SphereGeometry(0.16, 8, 6); hz.translate(f.x, f.y, f.z); C.geo(M.lamp, hz, { uv: [1, 1] });
  LIGHTS.push([f.x, f.y, f.z, 0xff6a50, 14, 8]); // the focus glows red on the dish
  LIGHTS.push([x, y + 1.0, z - 2.2, 0x9ad8ff, 12, 6]); // the screen pools blue on the tiles
}
// ice crystals: a cluster of long facets in the rim of the ledge
function crystals(C, M, x, y, z, n = 7, seed = 3) {
  const R0 = rng(seed);
  for (let i = 0; i < n; i++) { const L = 0.5 + R0() * 1.1, w = 0.1 + R0() * 0.12, g = new THREE.ConeGeometry(w, L, 5); g.translate(0, L / 2, 0); g.rotateZ((R0() - 0.5) * 0.9); g.rotateX((R0() - 0.5) * 0.9); g.translate(x + (R0() - 0.5) * 1.1, y - 0.1, -(z + (R0() - 0.5) * 0.7)); C.geo(M.crystal, g, { uv: [1, 1] }); }
}

// ---- titles (round 15): the layer's name built into the ridge shot, one group per variant; paint() shows only the chosen one
const TITLE_REC = 'T1';
// lettering on a canvas, snapped to two colours (no grey fringes for the palette to pick odd colours from); w x h texels
function letterTex(text, { w, h, family, weight = 700, fg, bg, fill = 0.7, fitW = 0.92, track = 0.12, cx = 0.5, cy = 0.5, bandH = h }) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff';
  // fit: the cap height fills `fill` of the band, then squeeze sideways if the word is wider than `fitW` of the width
  g.font = `${weight} 100px ${family}`; const cap = g.measureText('E').actualBoundingBoxAscent; if (!(cap > 0)) throw new Error(`internet/y3t: font did not measure: ${family}`);
  const size = (100 * fill * bandH) / cap; g.font = `${weight} ${size}px ${family}`;
  const adv = [...text].map((ch) => g.measureText(ch).width), gap = track * size, tw = adv.reduce((a, b) => a + b, 0) + gap * (text.length - 1);
  const sx = Math.min(1, (fitW * w) / tw), capH = g.measureText('E').actualBoundingBoxAscent;
  g.save(); g.translate(w * cx - (tw * sx) / 2, h * cy + capH / 2); g.scale(sx, 1); g.textBaseline = 'alphabetic';
  let x = 0; [...text].forEach((ch, i) => { g.fillText(ch, x, 0); x += adv[i] + gap; }); g.restore();
  const img = g.getImageData(0, 0, w, h), F = new THREE.Color(fg), Bc = new THREE.Color(bg);
  const fgc = [F.r, F.g, F.b].map((v) => Math.round(v * 255)), bgc = [Bc.r, Bc.g, Bc.b].map((v) => Math.round(v * 255));
  for (let i = 0; i < img.data.length; i += 4) { const on = img.data[i] > 110, q = on ? fgc : bgc; img.data[i] = q[0]; img.data[i + 1] = q[1]; img.data[i + 2] = q[2]; img.data[i + 3] = 255; }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace; t.userData.colour = true; return t;
}
const letterMat = (band, text, o) => mat(band, '#ffffff', { map: letterTex(text, o), flat: o.bg, side: THREE.DoubleSide });
// a flat quad with the lettering, its front facing the camera side (scene -z); corners in scene coords: centre, width, height, yaw
function signFace(C, m, cx, cy, cz, w, h, yaw = 0) {
  C.push(cx, cy, cz, yaw);
  const g = new THREE.PlaneGeometry(w, h); C.geo(m, g); // PlaneGeometry faces three +z, i.e. toward the camera
  C.pop();
}
function buildTitles(ctx, PAL) {
  const { scene, M, H } = ctx, out = {};
  const B = (n) => PAL.band(n);
  const group = (id, fn) => { const g = new THREE.Group(), C = Coll(); fn(C, g); C.flush(g); scene.add(g); out[id] = g; };
  if (ctx.shot !== 'ridge') return out;
  const TXT = TK.cased('internet', 'Internet', 'upper');
  // round 16 (owner: "the text font ... can be more readable"): T1's plank carries the name in the game's title face
  const nameMask = TK.mask(TK.cased('internet', 'Internet', 'as'), { font: 'nullion' });
  // T1: a rifugio's nameboard: a long dark plank with cream painted letters, stood on the front slope of the hut roof on two iron posts
  group('T1', (C) => {
    const SX = -15, ZS = 14, y0 = H(SX + 4, ZS) + 0.15; C.push(SX, y0, ZS);
    const x0 = 0.3, x1 = 8.2, yb = 3.62, yt = 5.2, zb = 0.42;
    C.box(M.woodD, x0, x1, yb, yt, zb, zb + 0.09, { uv: [1, 1] });
    C.box(M.wood, x0 - 0.06, x1 + 0.06, yt, yt + 0.08, zb - 0.03, zb + 0.12, { uv: [1, 1] });
    for (const px of [1.4, 7.1]) { C.rod(M.iron, [px, yb - 0.35, zb + 0.15], [px, yt - 0.1, zb + 0.15], 0.05, 5); C.rod(M.iron, [px, yt - 0.3, zb + 0.15], [px, 3.95, 1.4], 0.035, 4); }
    const c0 = TK.canvasOf(nameMask, { ink: '#ecd3a0', shadow: '#1a100a', pad: 0 }), bw = Math.max(c0.width + 6, Math.round((c0.height + 4) * (x1 - x0) / (yt - yb))), bh = Math.round(bw * (yt - yb) / (x1 - x0));
    const cv = document.createElement('canvas'); cv.width = bw; cv.height = bh; const cg = cv.getContext('2d'); cg.fillStyle = '#3a2616'; cg.fillRect(0, 0, bw, bh); cg.drawImage(c0, Math.floor((bw - c0.width) / 2), Math.floor((bh - c0.height) / 2));
    const m = mat(B('wood'), '#ffffff', { map: TK.texture(THREE, cv), flat: '#3a2616', side: THREE.DoubleSide });
    signFace(C, m, (x0 + x1) / 2, (yb + yt) / 2, zb - 0.002, x1 - x0 - 0.08, yt - yb - 0.08);
    C.pop();
  });
  // T2: a yellow alpine waymark (the Swiss hiking signpost): an arrow-shaped arm on a grey pole on the ledge, pointing out to the line
  group('T2', (C) => {
    const x = -0.6, z = 5.6, y = H(x, z), top = y + 2.45;
    C.rod(M.iron, [x, y - 0.2, z], [x, top + 0.12, z], 0.06, 6); C.box(M.iron, x - 0.08, x + 0.08, top + 0.12, top + 0.16, z - 0.08, z + 0.08);
    const w = 3.3, h = 0.7, tip = 0.36, yc = top - 0.45, xl = x - 0.12, z0 = z - 0.07;
    const pts = [[xl, yc - h / 2, z0], [xl + w - tip, yc - h / 2, z0], [xl + w, yc, z0], [xl + w - tip, yc + h / 2, z0], [xl, yc + h / 2, z0]];
    const m = letterMat(B('paint'), TXT, { w: 300, h: 64, family: '"Silkscreen"', fg: '#14120e', bg: '#e8bc28', fill: 0.7, fitW: 0.86, cx: 0.45, track: 0.1 });
    const uvFn = (p) => [(p[0] - xl) / w, (p[1] - (yc - h / 2)) / h];
    C.geo(m, K.poly(pts, m, { face: [0, 0, -1], uvFn }).geometry);
    C.geo(M.yellow, K.poly(pts.map(([a, b, c]) => [a, b, c + 0.06]), M.yellow, { face: [0, 0, 1], uv: [1, 1] }).geometry);
    for (let k = 0; k < pts.length; k++) { const a = pts[k], b = pts[(k + 1) % pts.length]; C.geo(M.yellow, K.poly([a, b, [b[0], b[1], b[2] + 0.06], [a[0], a[1], a[2] + 0.06]], M.yellow, { uv: [1, 1] }).geometry); }
    C.box(M.iron, x - 0.09, x + 0.09, yc - 0.2, yc + 0.2, z - 0.01, z + 0.05); // the clamp
  });
  // T3: the great dish's name painted across its face in red, as the big Earth-station dishes carry theirs; same bowl, lettered
  group('T3', (C, grp) => {
    const { p, aim, r } = ctx.heroDish, R = r * 1.45, ang = Math.asin(r / R), a = new THREE.Vector3(aim[0], aim[1], -aim[2]).normalize();
    const g = dishGeo(R, ang); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), a));
    const depth = R * (1 - Math.cos(ang)), c = V(...p).addScaledVector(a, R - depth * 0.5 + 0.05); g.translate(c.x, c.y, c.z);
    const rt = new THREE.Vector3(0, 1, 0).cross(a).normalize(), up = a.clone().cross(rt), o = V(...p), P = g.attributes.position, uv = new Float32Array(P.count * 2);
    for (let i = 0; i < P.count; i++) { const d = new THREE.Vector3(P.getX(i), P.getY(i), P.getZ(i)).sub(o); uv[i * 2] = d.dot(rt) / (2 * r) + 0.5; uv[i * 2 + 1] = d.dot(up) / (2 * r) + 0.5; }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const m = letterMat(B('paint'), TXT, { w: 320, h: 320, family: '"Silkscreen"', fg: '#a82a24', bg: '#f2efe6', fill: 0.85, bandH: 50, fitW: 0.9, cy: 0.66, track: 0.1 });
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = true; mesh.receiveShadow = true; grp.add(mesh);
  });
  // T4: hillside letters (the Hollywood sign, the painted letters on Western hills): red-painted panel letters, each built from
  // blocks, sunk into and stood on the snow face of the far peak at right, where the cables go
  group('T4', (C) => {
    const GL = { I: ['.###.', '..#..', '..#..', '..#..', '..#..', '..#..', '.###.'], N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
      T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'], E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
      R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'] };
    const cw = 1.6, ch = 1.85, f = 124, vy = 86, eye = 1.7;
    [...'INTERNET'].forEach((L, i) => { // hand-built capitals only: this variant keeps its case
      const sx = 235 + i * 8.2, k = (sx - 150) / f; let z = 0;
      for (let zz = 40; zz < 400; zz += 1) { const x = k * zz, sy = vy - ((H(x, zz) - eye) / zz) * f; if (sy <= 76) { z = zz; break; } }
      if (!z) throw new Error('internet/y3t: no slope for the hillside letters');
      const x = k * z, y = H(x, z) - 0.6, yaw = Math.atan2(x, z) / DEG;
      C.push(x, y, z, yaw);
      GL[L].forEach((row, r) => [...row].forEach((on, q) => { if (on === '#') C.box(M.red, (q - 2.5) * cw, (q - 1.5) * cw, (6 - r) * ch, (7 - r) * ch, 0, 0.8, { uv: [1, 1] }); }));
      C.pop();
    });
  });
  return out;
}
function build(P, { PAL, MT, T }) {
  const S = SHOTS[P.s]; if (!S) throw new Error(`internet/y3t: no shot ${P.s}`);
  const cfg = { ...S, ...P }, scene = new THREE.Scene(), C = Coll(), anim = [], ctx = { scene, C, anim, M: MT, H: S.H };
  CAB = []; LIGHTS = []; ctx.shot = P.s;
  S.build(ctx); extras(ctx, S, cfg);
  const titles = buildTitles(ctx, PAL);
  const G = new THREE.Group(); C.flush(G); scene.add(G);
  { // packets of data crossing the cables: glowing beads that ride the same catenaries
    const beads = []; CAB.forEach((c, ci) => { const n = Math.max(2, Math.min(5, Math.round(Math.hypot(c.b[0] - c.a[0], c.b[2] - c.a[2]) / 40))); for (let k = 0; k < n; k++) beads.push([c, (k + ci * 0.37) / n]); });
    if (beads.length) { const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 5), MT.packet, beads.length), o = new THREE.Object3D(); im.frustumCulled = false; scene.add(im);
      anim.push((t) => { beads.forEach(([c, p0], i) => { const u = (p0 + t * 0.045 * (i % 2 ? 1 : -1) + 4) % 1, { a, b, sag } = c; o.position.copy(V(mixn(a[0], b[0], u), mixn(a[1], b[1], u) - sag * 4 * u * (1 - u), mixn(a[2], b[2], u))); const dz = Math.hypot(o.position.x, o.position.z + 0), sc = 0.22 + 0.0016 * Math.hypot(mixn(a[0], b[0], u), mixn(a[2], b[2], u)) * 4; o.scale.set(sc * 1.5, sc, sc * 1.5); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; }); }
  }
  LIGHTS.forEach(([x, y, z, col = 0xffa850, I = 9, D = 8]) => { const L = new THREE.PointLight(col, I, D, 2); L.position.set(x, y, z); scene.add(L); });
  // terrain: finer near us and along the line of the ridge
  const xs = sym(330, 1.1, 0.8), zs = geom(0.3, 900, 1.06);
  scene.add(terrain(xs, zs, S.H, MT.ground, { col: groundCol, uv: [3.2, 3.2] }));
  scene.add(cloudSea(MT.cloud, { y: cfg.cloudY, amp: 5, seed: P.s.length }));
  scene.add(cloudPuffs(MT.puff, { y: cfg.cloudY + 1, n: 1100, rmin: 5, rmax: 13, z0: 10, keep: (x, z) => S.H(x, z) < cfg.cloudY - 4 }));
  const sky = K.skyDome(scene, { top: '#2a66b4', mid: '#74b8ea', horizon: '#d8eefa', cloud: '#ffffff', cloudShade: '#b2c8de', cover: 0.74 });
  anim.push((t) => { sky.t = t; T.cloud.offset.set(t * 0.004, t * 0.002); });
  K.sun(scene, { ...SUN, centre: [0, 0, 26], size: 40, depth: 140, mapSize: 2048 });
  scene.add(new THREE.HemisphereLight(0x9ec0ea, 0xdfe8f4, 1.05));
  { const rim = new THREE.DirectionalLight(0x9cc4ff, 0.7); rim.position.copy(V(14, 6, 6)); rim.target.position.copy(V(0, 0, 30)); scene.add(rim, rim.target); }
  scene.fog = new THREE.Fog(0xb4d2ec, 55, 780);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: cfg.vx, vy: cfg.vy, f: cfg.f, eye: cfg.eye, far: 3000 });
  if (ctx.smoke) smokeAt(scene, anim, MT, ctx.smoke, 7);
  return { scene, cam, titles, update: (t) => { for (const a of anim) a(t); } };
}
defineScene('internet/y3t', {
  name: 'The summit relay Y: richer (three.js)',
  title: 'Internet: the ridge-top relay above the clouds (three.js)',
  layer: 'internet', R, init, build, titleRec: TITLE_REC, titleCase: true,
  titles: [
    { id: 'T1', name: 'Nameboard on the hut roof', how: 'Round 16: a long dark plank stood on two iron posts on the front of the hut roof, like the name across a mountain refuge, the name painted cream in the game\u2019s own title face; the weather mast and its flag moved right, clear of the hut.', rec: true, why: 'It names the one building on the summit the way a mountain hut is named, sits large and square to us against the snowy roof, and nothing crosses it.' },
    { id: 'T2', name: 'Yellow waymark on the ledge', how: 'A yellow arrow-shaped hiking sign with black letters on a grey pole in the snow in front of us, pointing out toward the line, like an alpine trail signpost.' },
    { id: 'T3', name: 'Painted on the great dish', how: 'The name painted in red across the face of the big white dish, as the large earth-station dishes carry their names.' },
    { id: 'T4', name: 'Hillside letters on the far peak', how: 'Big red panel letters standing on the snow face of the far peak where the cables go, like the Hollywood sign on its hill.' },
  ],
  card: 'Y = X made richer: the same ridge-top relay above the clouds, now with wind-rippled snow tinted blue in the hollows and warm in the sun, a quoined stone hut with icicles, lit windows that pool amber on the snow, frozen pools that mirror the sky, striped marker poles and a pennant line on the ledge, a cool rim light, deeper blue haze between peaks, and glowing packets riding the cables (the blend: the line really carries data). Was: NEW (three.js), band 1 (summit and slopes), the top of the mountain: a relay station on a snow ridge above a sea of cloud. A stone hut under a snow-loaded slate roof, a red-and-white lattice mast with dishes and panel antennas, and cables strung from pylon to pylon across the gaps to far peaks that stand out of the cloud. Made of snow, grey rock, timber and painted iron under full open daylight and sky; the camera stands on the ridge with the outside world below and ahead. Idea: the internet is the outside, reached by lines that cross empty air from peak to peak. Round 15, titles: the layer\'s name is built into the ridge shot in four variants (a nameboard on the hut roof, a yellow waymark, the name painted on the great dish, hillside letters on the far peak); the recommended nameboard is shown by default.',
  takes: [
    { id: 'XI1', name: 'A hut under snow, a mast beside it', area: 'form', refs: ['r1', 'r6'], seen: 'A small stone-built building at the end of a cable run (r6) and a lone building under snow on a high ridge (r1).', rule: 'One low stone hut with a snow-loaded slate roof, a chimney, door and windows; a red-and-white lattice mast with dishes next to it.', apply: 'Merged boxes and rods; the roof is a slate gable under a slightly smaller snow gable.' },
    { id: 'XI2', name: 'Cables peak to peak', area: 'form', refs: ['r1', 'r5', 'r6'], seen: 'Lines drawn across empty space between high points (r1, r5); the cable station at its far end (r6).', rule: 'Pylons stand on far peaks; two or three cables sag between them and the mast, fatter with distance so they stay a pixel wide.', apply: 'Tapered tube geometry along catenaries from the mast top to pylons placed on the peaks.' },
    { id: 'XI3', name: 'Open sun and a sea of cloud', area: 'light', refs: ['r4', 'r5', 'r3'], seen: 'Cumulus tops lit from one side above the Alps (r4); cloud shadows over snow slopes (r5); Constable’s soft heaps (r3).', rule: 'A high sun from behind-left, everything lit and the shadow side the blue of the sky; the clouds are the floor, not the ceiling.', apply: 'One directional light with a shadow map, a bright sky hemisphere light, a lumpy cloud sheet below the peaks and hazy fog.' },
    { id: 'XI4', name: 'Snow, rock and weathered timber', area: 'texture', refs: ['r7', 'r8', 'r2'], seen: 'Snow with a faint sparkle (r7); dark rock in winter (r8); a snowy road (r2).', rule: 'The snow mottles from white to pale blue and goes grey over steep rock; stone blocks and plank doors carry a single step of texture.', apply: 'Vertex colours from slope and noise on the terrain; ashlar and plank textures on the hut.' },
    { id: 'XI5', name: 'Cold white, one warm and one red', area: 'palette', refs: ['r1', 'r2', 'r7'], seen: 'Almost all white and blue with one red accent (r1, r2).', rule: 'Snow and sky stay cool; the mast and flag are the red notes, the timber door and chimney the warm ones.', apply: 'Each material dithers only inside its own ramp; red and white paint share one band.' },
    { id: 'XI6', name: 'Wind', area: 'motion', refs: ['r4', 'r9', 'r3'], seen: 'Clouds in the air of a high place, drawn as drifting (r4, r9, r3).', rule: 'The clouds slide, the flag wags, the cups of the anemometer spin, snow blows off the edge, smoke leans off the chimney.', apply: 'Sky and cloud-sea textures scroll; a few animated meshes.' },
  ],
  thumbs: [
    { label: 'the station on the ridge, the line to a far peak', s: 'ridge' },
    { label: 'at the pylon, three cables across the gap', s: 'span' },
    { label: 'a low look up at the dishes', s: 'dishes' },
    { label: 'over the cloud sea from the edge', s: 'sea' },
    { label: 'at the door: weather, the instrument cage, a flag', s: 'door' },
    { label: 'the whole ridge, cables fanning to the peaks', s: 'line' },
  ],
  pick: 0,
  pickWhy: 'The summit and its one job at a glance: a hut and a mast on a snow ridge, a line leaving for a far peak, the cloud sea below.',
  landed: {
    XI1: 'yes: a stone hut under a snowy slate roof with a chimney, door and windows stands beside a red-and-white lattice mast with dishes.',
    XI2: 'yes: tapered cables run from the mast to pylons standing on far peaks, one dark line each, and across the gap in the pylon shot.',
    XI3: 'partly: the sun lights the hut and rocks from the left with real shadows and a lumpy cloud sea fills the abyss; the snow plain is flat and bright, so the clouds read best in the ridge-line and cloud-sea shots.',
    XI4: 'yes: the hut is blocks and planks, rock goes grey on steep slopes, snow mottles pale blue; at the pixel size the snow is mostly a soft dither.',
    XI5: 'yes: white and blue everywhere, the mast, flag and brick are the warm and red notes.',
    XI6: 'yes: the clouds and sky slide, the flag waves, the anemometer cups spin, snow blows over the edge and smoke leans off the chimney.',
  },
});
}
