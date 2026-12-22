// application/x3t (round 8, version X): x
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
  const world = (P) => { const key = JSON.stringify(P); if (!worlds.has(key)) worlds.set(key, def.build(P, state())); return worlds.get(key); };
  function paint(img, fl, P, t, mask) {
    const w = world(P);
    w.update(fl.motion === false ? 0 : t);
    return K.frame(w.scene, w.cam, img, { fl, pal: state().PAL, mask, spread: 0.08, grain: 0.03, edge: 0.45, crease: 0.18, ao: 0.4, ...(def.post ?? {}) });
  }
  SCENES[id] = {
    name: def.name, title: def.title, card: def.card, layer: def.layer, mode: 'full', ramps: def.R, s2: { default: 0.84 },
    takes: def.takes, thumbs: def.thumbs, pick: def.pick, pickWhy: def.pickWhy, landed: def.landed,
    render() { return { L: { amb: 0.4, key: { dir: [-0.5, -0.5, -0.6], i: 0.8 }, points: [], haze: { pos: 0.72, amt: 0.4 } }, notes: [], keepOut: def.keepOut ?? [{ x: 0, y: 0, w: 300, h: 30 }] }; },
    postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
    paint,
  };
}
// ---- application: the alpine station and high street ---------------------------------------------------------------------------
const { R, MID } = RM({});
const BANDS = [
  { name: 'sky', ramps: [R.sky, R.cloud], cool: false, s2To: '#586e88' },
  { name: 'ground', ramps: [R.snow, R.rock, R.rockW], cool: false },
  { name: 'paint', ramps: [R.red, R.wash, R.yellow, R.blue, R.green], cool: false },
  { name: 'metal', ramps: [R.iron, R.brass], cool: false },
  { name: 'wood', ramps: [R.wood, R.woodD, R.ochre], cool: false },
  { name: 'slate', ramps: [R.slate], cool: false },
  { name: 'glass', ramps: [R.glass, R.dark], cool: false },
  { name: 'pine', ramps: [R.pine, R.grass], cool: false },
  { name: 'csea', ramps: [R.csea, R.cloud], cool: false },
];
function init() {
  const PAL = K.palette(BANDS, { mode: 'full' });
  const B = (n) => PAL.band(n), M0 = (band, colour, o) => mat(B(band), colour, o);
  const T = { snow: snowTex(), rock: rockTex(), bark: barkTex(), planks: K.tex.planks({}), tiles: K.tex.tiles({}), glass: K.tex.glass({}), plaster: K.tex.plaster({ seed: 7 }), flags: K.tex.flagstones({ seed: 4 }), ashlar: K.tex.ashlar({}), cloud: cloudTex(), slats: K.tex.slats({}) };
  const D = THREE.DoubleSide;
  const MT = {
    ground: M0('ground', '#ffffff', { map: T.snow }), snowR: M0('ground', '#ffffff', { map: T.snow, side: D }), rock: M0('ground', '#ffffff', { map: T.rock }),
    pave: M0('ground', '#c0b4a6', { map: T.flags }), stone: M0('ground', '#a49a90', { map: T.ashlar }),
    slate: M0('slate', MID.slate, { map: T.tiles, side: D }), roofR: M0('paint', '#b04a3a', { map: T.tiles, side: D }),
    wood: M0('wood', MID.wood, { map: T.planks }), woodD: M0('wood', '#5a3c26', { map: T.planks }), woodL: M0('wood', '#c89a64', { map: T.planks }), skin: M0('wood', '#d8a67e'),
    wash: M0('paint', '#f2ead8', { map: T.plaster }), ochre: M0('paint', '#e6c070', { map: T.plaster }), yellow: M0('paint', MID.yellow, { side: D }), red: M0('paint', MID.red, { side: D }), blue: M0('paint', MID.blue, { side: D }), green: M0('paint', MID.green, { side: D }), white: M0('paint', '#f4f0e6', { side: D }),
    glass: M0('glass', MID.glass, { map: T.glass }), dark: M0('glass', '#1c1a20'), iron: M0('metal', '#4a525c', { side: D }), brass: M0('metal', MID.brass),
    pine: M0('pine', '#ffffff'), bark: M0('wood', '#4a3020', { map: T.bark }), coat: M0('paint', '#ffffff', { side: D }),
  };
  MT.ground.vertexColors = true;
  return { PAL, MT, T };
}
const SNOWC = new THREE.Color(1, 1, 1);
function groundCol(x, z, y, ny) {
  const steep = c01((0.84 - ny) / 0.28), mot = 0.92 + 0.12 * vnoise(x * 0.5, z * 0.5);
  return SNOWC.clone().multiplyScalar(mot).lerp(colOf('#8a8690', 0.85 + 0.3 * vnoise(x * 0.3 + 4, z * 0.3)), steep);
}
const lumpy = (x, z, s = 1) => vnoise(x / 9 * s + 11, z / 9 * s) * 0.6 + vnoise(x / 3.2 * s, z / 3.2 * s + 5) * 0.3 + vnoise(x / 1.1 * s, z / 1.1 * s) * 0.1;
const peak = (x, z, cx, cz, h, r, k = 1.5) => { const d = Math.hypot(x - cx, z - cz) / r; if (d > 2.4) return 0; const e0 = Math.exp(-Math.pow(2.4, k)); return h * Math.max(0, Math.exp(-Math.pow(d, k)) - e0) / (1 - e0) * (0.78 + 0.44 * vnoise(x / 17 + cx, z / 17 + cz)); };
const PAV = 0.04;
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
  C.poly(M[awn], [[0.2, 2.9, -1.6], [w - 0.2, 2.9, -1.6], [w - 0.2, 3.35, 0], [0.2, 3.35, 0]], [0, 0.6, -1]);
  C.box(M[sign], 0.6, w - 0.6, h1 + 0.25, h1 + 1.1, -0.2, -0.04, { uv: [1, 1] });
  C.box(M.white, 1.2, 2.8, h1 + 0.45, h1 + 0.9, -0.24, -0.2); C.box(M.white, 3.2, 3.8, h1 + 0.45, h1 + 0.9, -0.24, -0.2);
  for (let k = 0; k < 3; k++) { const wx = 0.9 + k * (w - 2) / 2.4; if (wx + 1 > w) continue; C.box(M.glass, wx, wx + 0.9, h1 + 1.4, h1 + 2.4, -0.05, 0.02, { uv: [0.5, 0.5] }); C.box(M.red, wx - 0.4, wx - 0.05, h1 + 1.35, h1 + 2.45, -0.1, 0.02); C.box(M.red, wx + 0.95, wx + 1.3, h1 + 1.35, h1 + 2.45, -0.1, 0.02); }
  C.pop();
}
// a kiosk: a little hut with a counter, an awning and a sign
function kiosk(C, M, x, y, z, { w = 3.6, awn = 'red', sign = 'blue', yaw = 0, body = 'woodL' } = {}) {
  C.push(x, y, z, yaw);
  C.box(M[body], 0, w, 0, 2.6, 0.6, 2.6, { uv: [1.2, 1.2] });
  C.box(M.glass, 0.3, w - 0.3, 1.1, 2.1, 0.55, 0.62, { uv: [0.5, 0.5] });
  C.box(M.wood, 0.1, w - 0.1, 0.95, 1.1, -0.15, 0.7);
  C.box(M[sign], 0.2, w - 0.2, 2.6, 3.3, 0.5, 0.75, { uv: [1, 1] }); C.box(M.white, 0.6, w - 0.6, 2.8, 3.1, 0.45, 0.5);
  C.poly(M[awn], [[-0.2, 2.3, -0.9], [w + 0.2, 2.3, -0.9], [w + 0.2, 2.65, 0.6], [-0.2, 2.65, 0.6]], [0, 0.6, -1]);
  C.gable(M.snowR, M.woodL, 0, w, 3.3, 3.8, 0.5, 2.7, 0.2, true, [3, 3]);
  C.pop();
}
function cabinGroup(M, hue = 'red') {
  const C = Coll();
  C.rod(M.iron, [0, 0, 0], [0, -1.1, 0], 0.07, 4); C.box(M.iron, -0.5, 0.5, -1.2, -1.1, -0.1, 0.1);
  C.box(M[hue], -1.1, 1.1, -3.0, -1.2, -0.9, 0.9, { uv: [1, 1] }); C.box(M.glass, -1.15, 1.15, -2.5, -1.7, -0.8, 0.8, { uv: [0.6, 0.6] });
  C.box(M.white, -1.15, 1.15, -1.25, -1.2, -0.95, 0.95); C.box(M.dark, -1.0, 1.0, -3.1, -3.0, -0.8, 0.8);
  const g = new THREE.Group(); C.flush(g); return g;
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
// people strolling along x lines (they loop); rows [[z, y, x0, x1, speed, count, scale]]
function walkers(scene, anim, M, rows, seed = 1) {
  const R0 = rng(seed), coats = ['#c03a30', '#2c64b0', '#e0b424', '#2a7a4c', '#f0ead8', '#8a4aa0', '#e07a30'];
  const items = []; for (const [z, y, x0, x1, sp, n, sc = 1] of rows) for (let i = 0; i < n; i++) items.push({ z: z + (R0() - 0.5) * 1.2, y, x0: Math.min(x0, x1), x1: Math.max(x0, x1), dirn: x1 > x0 ? 1 : -1, sp: sp * (0.8 + R0() * 0.4), p: R0(), sc: sc * (0.9 + R0() * 0.2), c: coats[Math.floor(R0() * coats.length)] });
  const N = items.length; if (!N) throw new Error('walkers: no rows');
  const body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.22, 0.85, 3, 6), M.coat, N), head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.14, 6, 5), M.skin, N), legs = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.15, 0.15, 0.55, 5), M.dark, N);
  for (const im of [body, head, legs]) { im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im); }
  items.forEach((it, i) => body.setColorAt(i, colOf(it.c)));
  body.instanceColor.needsUpdate = true; const o = new THREE.Object3D();
  anim.push((t) => {
    items.forEach((it, i) => {
      const L = it.x1 - it.x0, u = (it.p + (t * it.sp) / L) % 1, x = it.dirn > 0 ? it.x0 + u * L : it.x1 - u * L, bob = Math.abs(Math.sin(t * 5 + i)) * 0.04, s = it.sc;
      o.rotation.set(0, 0, 0); o.scale.setScalar(s * 0.85);
      o.position.copy(V(x, it.y + 0.28 * s + bob, it.z)); o.updateMatrix(); legs.setMatrixAt(i, o.matrix);
      o.position.copy(V(x, it.y + 1.2 * s + bob, it.z)); o.updateMatrix(); body.setMatrixAt(i, o.matrix);
      o.position.copy(V(x, it.y + 1.62 * s + bob, it.z)); o.updateMatrix(); head.setMatrixAt(i, o.matrix);
    });
    body.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = legs.instanceMatrix.needsUpdate = true;
  });
}
// cabins riding a cable from a to b (scene points), spaced, looping
function ride(scene, anim, M, a, b, n, speed, sag = 0, sc = 1, hues = ['red', 'blue', 'yellow', 'green']) {
  const gs = []; for (let i = 0; i < n; i++) { const g = cabinGroup(M, hues[i % hues.length]); g.scale.setScalar(sc); scene.add(g); gs.push(g); }
  anim.push((t) => gs.forEach((g, i) => { const u = (i / n + t * speed) % 1; g.position.copy(V(mixn(a[0], b[0], u), mixn(a[1], b[1], u) - sag * 4 * u * (1 - u), mixn(a[2], b[2], u))); }));
}
const pinesAround = (rng0, n, x0, x1, z0, z1, ok, h0 = 6, h1 = 12) => { const o = []; for (let i = 0; o.length < n && i < n * 30; i++) { const x = x0 + (x1 - x0) * rng0(), z = z0 + (z1 - z0) * rng0(); if (ok(x, z)) o.push([x, z, h0 + (h1 - h0) * rng0()]); } return o; };
// ---- the shots ---------------------------------------------------------------------------------------------------------------
const SUN = { toSun: [-0.55, 0.42, -0.55], colour: 0xfff0d2, intensity: 4.2 };
const SHOTS = {
  // 0: the top station: a big timber-and-glass terminal with a cabin docked, shops at its side
  station: {
    eye: 1.7, vx: 150, vy: 92, f: 118,
    H(x, z) { return ss(60, 150, z) * 30 + lumpy(x, z, 1.1) * 0.5 * ss(40, 60, z) - 0.05 + peak(x, z, -40, 230, 80, 80) + peak(x, z, 110, 250, 70, 70) + peak(x, z, 10, 340, 90, 90); },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx;
      C.box(M.pave, -46, 46, -0.02, PAV, 1, 40, { uv: [3, 3] });
      C.push(-24, 0, 30);
      C.box(M.stone, 0, 34, 0, 2.6, 0, 9, { uv: [2, 2] }); C.box(M.woodL, 0, 34, 2.6, 8.4, 0, 9, { uv: [1.4, 1.4] });
      C.box(M.glass, 2, 20, 0.6, 2.4, -0.06, 0.02, { uv: [0.6, 0.6] }); C.box(M.glass, 2, 32, 3.6, 7.2, -0.06, 0.02, { uv: [0.6, 0.6] });
      for (let k = 0; k <= 15; k++) C.box(M.wood, 2 + k * 2, 2.12 + k * 2, 3.6, 7.2, -0.12, 0.02);
      C.box(M.woodD, 22, 26, 0, 2.5, -0.08, 0.02, { uv: [1, 1] });
      C.gable(M.slate, M.woodL, 0, 34, 8.4, 11.4, 0, 9, 1.2, true, [1.4, 1.4]); C.gable(M.snowR, M.woodL, 0.3, 33.7, 8.55, 11.55, 0.3, 8.7, 0.9, true, [3, 3]);
      C.box(M.red, 10, 24, 8.6, 9.6, -0.3, -0.05); C.box(M.white, 12, 22, 8.9, 9.3, -0.34, -0.3);
      C.box(M.iron, 29, 31, 8.4, 14.4, 3, 5);
      C.pop();
      const PZ = 56, ty = 24 + H(26, PZ); pylonA(C, M, 26, H(26, PZ) - 0.3, PZ, 24, 2.5);
      C.geo(M.iron, cableTube([6, 14.4, 34], [24, ty + 0.1, PZ], 3, 0.2, 0.5, 30)); C.geo(M.iron, cableTube([6, 14.1, 34], [24.5, ty - 0.2, PZ], 3, 0.2, 0.5, 30));
      const cab = cabinGroup(M, 'red'); cab.scale.setScalar(2.0); cab.position.copy(V(11.5, 14.6, 34.5)); scene.add(cab);
      ride(scene, anim, M, [13, 14.2, 36], [24, ty - 0.1, PZ], 3, 0.03, 3, 2.0);
      shop(C, M, 17, 0, 18, { w: 9, d: 7, awn: 'blue', sign: 'red', wall: 'ochre' }); shop(C, M, 28, 0, 22, { w: 8, d: 7, awn: 'green', sign: 'yellow', yaw: -14 });
      kiosk(C, M, -36, 0, 14, { awn: 'yellow', sign: 'green' }); kiosk(C, M, -31, 0, 18, { awn: 'red', sign: 'blue', yaw: 12 });
      flags(scene, anim, M, [[-11, 0, 9, 'red'], [-8, 0, 12, 'blue'], [-5, 0, 15, 'yellow'], [11, 0, 12, 'green', -1], [14, 0, 15, 'red', -1]]);
      const rg = rng(3);
      scene.add(forest(pinesAround(rg, 46, -90, 120, 44, 130, (x, z) => !(x > 10 && x < 45 && z < 60)), H, M, 4, 0.6));
      walkers(scene, anim, M, [[10, 0.05, -24, 22, 0.8, 4], [14, 0.05, 18, -20, 0.6, 3], [24, 0.05, -26, -8, 0.5, 3]], 5);
    },
  },
  // 1: the high street from its corner, shopfronts going away to the right, the mountain across the road
  street: {
    eye: 1.7, vx: 120, vy: 88, f: 108,
    H(x, z) { return lumpy(x, z, 1.2) * 0.4 * ss(50, 80, z) + ss(60, 140, z) * 6 + peak(x, z, 110, 190, 44, 50) + peak(x, z, 190, 260, 70, 80) + peak(x, z, -60, 300, 80, 90); },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx;
      C.box(M.pave, -40, 90, -0.02, PAV, 1, 70, { uv: [3, 3] });
      const hue = [['red', 'blue', 'wash'], ['blue', 'yellow', 'ochre'], ['green', 'red', 'wash'], ['yellow', 'green', 'ochre'], ['red', 'yellow', 'wash'], ['blue', 'red', 'ochre'], ['green', 'blue', 'wash']];
      let px = -14, pz = 20; const yaw = 28, ca = Math.cos(yaw * DEG), sa = Math.sin(yaw * DEG);
      hue.forEach(([a, s, w], k) => { const ww = 7 + (k % 3); shop(C, M, px, 0, pz, { w: ww, d: 7, awn: a, sign: s, wall: w, yaw, roof: k % 2 ? 'slate' : 'roofR' }); px += ww * ca + 0.2; pz += ww * sa; });
      for (let k = 0; k < 5; k++) { const lx = -8 + k * 8, lz = 12 + k * 3.6; C.rod(M.iron, [lx, 0, lz], [lx, 4.2, lz], 0.07, 5); C.box(M.yellow, lx - 0.25, lx + 0.25, 4.2, 4.6, lz - 0.25, lz + 0.25); }
      kiosk(C, M, 14, 0, 7, { awn: 'green', sign: 'red', yaw: -20 });
      flags(scene, anim, M, [[-6, 0, 9, 'red'], [-2, 0, 9.5, 'blue'], [30, 0, 12, 'yellow']]);
      const rg = rng(8);
      scene.add(forest(pinesAround(rg, 40, 30, 200, 40, 190, (x, z) => x > 30 && z > 70), H, M, 9, 0.6));
      walkers(scene, anim, M, [[6, 0.05, -20, 44, 0.9, 4], [10, 0.05, 40, -20, 0.7, 3]], 6);
    },
  },
  // 2: the rack railway at its platform, seen from the platform edge
  platform: {
    eye: 1.4, vx: 150, vy: 94, f: 112,
    H(x, z) { return -0.05 + ss(30, 100, z) * 14 + lumpy(x, z, 1.2) * 0.5 * ss(30, 50, z) + peak(x, z, 60, 200, 60, 80) + peak(x, z, -120, 260, 80, 90); },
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
      shop(C, M, 18, 0, 26, { w: 9, d: 7, awn: 'blue', sign: 'yellow', wall: 'ochre' }); shop(C, M, -40, 0, 26, { w: 9, d: 7, awn: 'green', sign: 'red' });
      walkers(scene, anim, M, [[3.8, 0.0, -50, 50, 0.8, 5], [6, 0.0, 40, -40, 0.6, 3]], 7);
    },
  },
  // 3: looking up the cable: cabins on lines and pylons climbing the slope; the plaza with flags in front
  cabins: {
    eye: 1.7, vx: 150, vy: 128, f: 100,
    H(x, z) { return -0.05 + ss(18, 90, z) * 26 + lumpy(x, z, 1.1) * 0.5 * ss(18, 35, z) + peak(x, z, 70, 150, 40, 60) + peak(x, z, -80, 190, 60, 70); },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx;
      C.box(M.pave, -50, 50, -0.02, PAV, 1, 16, { uv: [3, 3] });
      const P = [[-18, 16], [-4, 44], [10, 74], [22, 108], [30, 140]].map(([x, z]) => [x, z, H(x, z)]);
      P.forEach(([x, z, y], k) => pylonA(C, M, x, y - 0.3, z, 14 + k * 1.4));
      const tops = P.map(([x, z, y], k) => [x, y + 14 + k * 1.4 + 0.1, z]);
      for (let k = 0; k + 1 < tops.length; k++) for (const o of [-1.1, 1.1]) C.geo(M.iron, cableTube([tops[k][0] + o, tops[k][1], tops[k][2]], [tops[k + 1][0] + o, tops[k + 1][1], tops[k + 1][2]], 0.8 + k * 0.3, 0.1 + k * 0.1, 0.1 + (k + 1) * 0.1, 20));
      const seg = (u) => { const f = u * (tops.length - 1), k = Math.min(tops.length - 2, Math.floor(f)), v = f - k; return [mixn(tops[k][0], tops[k + 1][0], v), mixn(tops[k][1], tops[k + 1][1], v), mixn(tops[k][2], tops[k + 1][2], v)]; };
      const cabs = []; for (let i = 0; i < 4; i++) { const g = cabinGroup(M, ['red', 'blue', 'yellow', 'green'][i]); g.scale.setScalar(1.6); scene.add(g); cabs.push(g); }
      anim.push((t) => cabs.forEach((g, i) => { const up = i % 2 === 0, u = (i / 4 + t * 0.012) % 1, w = up ? u : 1 - u, p = seg(w); g.position.copy(V(p[0] + (up ? -1.1 : 1.1), p[1] - 0.8, p[2])); }));
      shop(C, M, -34, 0, 14, { w: 10, d: 7, awn: 'red', sign: 'blue', wall: 'ochre' });
      kiosk(C, M, 13, 0, 11, { awn: 'blue', sign: 'yellow' }); kiosk(C, M, 20, 0, 12, { awn: 'green', sign: 'red', yaw: 8 });
      flags(scene, anim, M, [[-10, 0, 8, 'red'], [-6, 0, 10, 'yellow'], [8, 0, 8, 'blue', -1], [-14, 0, 12, 'green']]);
      const rg = rng(11);
      scene.add(forest(pinesAround(rg, 70, -90, 100, 24, 160, (x, z) => Math.abs(x - (-18 + (z - 16) * 0.1)) > 6 && z > 22, 6, 13), H, M, 6, 0.7));
      walkers(scene, anim, M, [[6, 0.05, -40, 40, 0.8, 4]], 12);
    },
  },
  // 4: a close row of kiosks and shop windows, each its own app
  kiosks: {
    eye: 1.7, vx: 150, vy: 90, f: 150,
    H(x, z) { return -0.05 + ss(34, 100, z) * 16 + lumpy(x, z, 1.2) * 0.4 * ss(34, 55, z) + peak(x, z, 90, 200, 70, 80) + peak(x, z, -100, 220, 60, 80); },
    build(ctx) {
      const { scene, C, anim, M, H } = ctx;
      C.box(M.pave, -50, 50, -0.02, PAV, 1, 30, { uv: [3, 3] });
      const row = [['red', 'blue'], ['yellow', 'green'], ['blue', 'red'], ['green', 'yellow'], ['red', 'green'], ['yellow', 'blue']];
      row.forEach(([a, s], k) => kiosk(C, M, -21 + k * 7.6, 0, 9 + (k % 2) * 0.5, { w: 5.2, awn: a, sign: s, body: k % 2 ? 'woodL' : 'wash' }));
      shop(C, M, -30, 0, 22, { w: 12, d: 8, awn: 'blue', sign: 'red', wall: 'ochre' }); shop(C, M, -6, 0, 24, { w: 10, d: 8, awn: 'green', sign: 'yellow' }); shop(C, M, 14, 0, 22, { w: 12, d: 8, awn: 'red', sign: 'green', wall: 'ochre' });
      flags(scene, anim, M, [[-24, 0, 6, 'red'], [-1, 0, 6, 'blue'], [22, 0, 6, 'yellow', -1]]);
      const rg = rng(5);
      scene.add(forest(pinesAround(rg, 40, -60, 60, 38, 100, (x, z) => z > 38, 6, 12), H, M, 1, 0.7));
      walkers(scene, anim, M, [[4.4, 0.05, -26, 26, 0.9, 5], [6.4, 0.05, 26, -26, 0.7, 4]], 3);
    },
  },
};
function build(P, { PAL, MT, T }) {
  const S = SHOTS[P.s]; if (!S) throw new Error(`application/x3t: no shot ${P.s}`);
  const scene = new THREE.Scene(), C = Coll(), anim = [], ctx = { scene, C, anim, M: MT, H: S.H };
  S.build(ctx); const G = new THREE.Group(); C.flush(G); scene.add(G);
  scene.add(terrain(sym(330, 1.1, 0.8), geom(0.3, 700, 1.06), S.H, MT.ground, { col: groundCol, uv: [3.2, 3.2] }));
  const sky = K.skyDome(scene, { top: '#2e6cb8', mid: '#7cbcec', horizon: '#dcf0fa', cloud: '#ffffff', cloudShade: '#b2c8de', cover: 0.7 });
  anim.push((t) => { sky.t = t; });
  K.sun(scene, { ...SUN, centre: [0, 0, 24], size: 40, depth: 140, mapSize: 2048 });
  scene.add(new THREE.HemisphereLight(0x9ec0ea, 0xdfe8f4, 1.1));
  scene.fog = new THREE.Fog(0xc4dcee, 100, 800);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: S.vx, vy: S.vy, f: S.f, eye: S.eye, far: 3000 });
  return { scene, cam, update: (t) => { for (const a of anim) a(t); } };
}
defineScene('application/x3t', {
  name: 'The alpine station: textured (three.js)',
  title: 'Application: the cable-car station and high street on the slope (three.js)',
  layer: 'application', R, init, build,
  card: 'NEW (three.js), band 1 (summit and slopes), daylight on the upper slope: the busy top of the mountain where people arrive and go about their errands. A cable-car terminal with a cabin docked, a rack railway at its platform, a high street of timber shopfronts and kiosks each with its own awning and sign (each one an app), cabins riding the cable up the hill and people strolling between. Made of painted timber, slate, flagstone and snow under open sun, with pines and peaks behind. Idea: an application is somewhere you go to do one thing, and everything here is a destination with a door and a sign.',
  takes: [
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
  pickWhy: 'The whole idea at once: a terminal with a cabin docked, shops with signs, people about.',
  landed: {
    XA1: 'yes: the long timber hall with a glazed front, snow roof and drive tower stands at the back of the plaza, a cabin docked beside it and more riding the cable up to a pylon.',
    XA2: 'yes: each shop and kiosk has its own awning colour, sign board and window; the high street row reads as different fronts.',
    XA3: 'partly: shop fronts and snow roofs are lit, the shade is blue; on the street shot the row faces away from the sun and goes dark.',
    XA4: 'partly: planks, roof tiles and flagstones read up close; the paving dithers warm and speckled.',
    XA5: 'yes: red, blue, yellow and green are the awnings and signs against cream, timber and snow.',
    XA6: 'yes: cabins climb the cable, people walk the plaza, the train creeps, flags wave and clouds drift.',
  },
});
}
