// bandgap/y3t (version Y: X made richer): below rock. A cut plate of dark stone hangs in the void (no sky, no walls, nothing under it),
// its top a field of small lights on a lattice. A monolith of the same stone stands across the plate: the barrier. On one side a bright
// particle; the lattice around it rises and falls in rings that spread out and fade; the rings climb the barrier's face and are gone.
// On the far side a dimmer particle, the same rings, much weaker: it came through the stone. Four abyss colours; the only lights are
// the two particles. Standalone three.js (three/kit.js); no ray-cast base. Needs `T3`.
{
const K = T3, { THREE, V, mat, hash2 } = K;
const K0 = '#03040a', K1 = '#101c40', K2 = '#4ca8d6', K3 = '#e6f8ff', KM = '#243f88', KS = '#0a1228';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const R = { stone: [K0, KS, K1, KM, K2], slab: [K0, KS, K1, KM, K2], pool: [K0, K1, KM, K2], water: [K0, K1, KM, K2, K3], dust: [K1, K2, K3], dotA: [K1, K2, K2], dotB: [K2, K3, K3], dotC: [K3, K3, K3], orb: [K1, K2, K3, K3], ghost: [K1, K2, K2, K3],
  // the critters' own band (the game sprite's grey #555555 / #aaaaaa and white, and its ink, snapped to abyss)
  critter: ['#000000', '#555555', '#aaaaaa', '#ffffff'] };
const S2 = { stone: [K0, 0.6, 0.9], slab: [K0, 0.6, 0.9] };
const BANDS = Object.keys(R).map((n) => ({ name: n, ramps: [R[n]], cool: false, ...(n === 'critter' ? { ramp: 'stone' } : {}), s2To: S2[n]?.[0] ?? K1, s2k: S2[n]?.[1] ?? 0, s2s: S2[n]?.[2] ?? 1 }));
const DEF = { vx: 150, vy: 70, f: 170, eye: 9, cx: -10, cz: 0, yaw: 0.3 };
// the layout (metres, x right, y up, z away): the plate, the barrier, the particle, its ghost
const PLATE = { x0: -34, x1: 34, z0: 2, z1: 70, h: 5 };
const SLAB = { x0: -3, x1: 3, z0: 21, z1: 34, h: 16 };
const ORB = [-16, 2.4, 27], GHOST = [16, 2.0, 29];
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'abyss' });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  // beds of rock: horizontal layers of unequal thickness, a dark joint between them
  const beds = (seed, n) => K.canvasTex(64, (x, y) => {
    const v = y / 64 + (K.tnoise(x / 12, y / 20, 5) - 0.5) * 0.05, b = Math.floor(v * n), f = v * n - b;
    return 0.7 + 0.3 * hash2(b + seed * 17, seed) - (f < 0.12 ? 0.3 : 0) + (hash2(x, y + seed) - 0.5) * 0.05;
  });
  const beds2 = (seed, n) => K.canvasTex(64, (x, y) => {
    const v = y / 64 + (K.tnoise(x / 10, y / 16, 5) - 0.5) * 0.08, b = Math.floor(v * n), f = v * n - b;
    return 0.62 + 0.35 * hash2(b + seed * 13, seed) - (f < 0.1 ? 0.35 : 0) + (f > 0.86 && f < 0.92 ? 0.22 : 0) + (K.tnoise(x / 3, y / 3, 9) - 0.5) * 0.18 + (hash2(x, y + seed) > 0.985 ? 0.3 : 0);
  });
  // cut tiles with dark joints, each tile its own value, a few chips and bright glints
  const top = K.canvasTex(64, (x, y) => {
    const tx = Math.floor(x / 16), ty = Math.floor(y / 16), lx = x % 16, ly = y % 16, joint = lx === 0 || ly === 0;
    const mb = (tx + ty) & 1 ? 0 : 0.18 * Math.sin((x + y * 0.7) * 0.5 + K.tnoise(x / 6, y / 6, 3) * 9);
    return (joint ? 0.3 : 0.62 + 0.3 * hash2(tx + 3, ty + 7) + mb) + (K.tnoise(x / 4, y / 4, 8) - 0.5) * 0.2 + (!joint && hash2(x, y) > 0.975 ? 0.25 : 0) + (lx === 1 || ly === 1 ? 0.12 : 0);
  });
  MT = {
    plateSide: M('stone', '#c8d4e0', { map: beds2(5, 4) }), plateTop: M('stone', '#a8b8d0', { map: top }),
    slab: M('slab', '#8c9cb4', { map: beds2(9, 7) }),
    dotA: M('dotA', '#000000', { emissive: K1, flat: K1 }), dotB: M('dotB', '#000000', { emissive: K2, flat: K2 }), dotC: M('dotC', '#000000', { emissive: K3, flat: K3 }),
    orb: M('orb', '#000000', { emissive: K3, flat: K3 }), ghost: M('ghost', '#000000', { emissive: K2, flat: K2 }),
    pool: M('pool', '#000000', { emissive: KM, flat: KM }), dust: M('dust', '#000000', { emissive: K2, flat: K2 }), dustB: M('dust', '#000000', { emissive: K1, flat: K1 }),
    carve: M('stone', '#06080e', {}),
    halo: M('orb', '#000000', { emissive: K2, flat: K2 }), halo2: M('ghost', '#000000', { emissive: K1, flat: K1 }),
  };
}
const cut = (g, k, seed) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const j = (hash2(Math.round(p.getX(i) * 3 + seed), Math.round(p.getY(i) * 3 + p.getZ(i) * 5)) - 0.5) * k; p.setXYZ(i, p.getX(i) + j, p.getY(i) + j * 0.4, p.getZ(i) + j); } g.computeVertexNormals(); return g; };
// the wave on the lattice: rings out of each particle; the near side full, the far side a weak copy of it
const rings = (x, z, t) => {
  const r1 = Math.hypot(x - ORB[0], z - ORB[2]), r2 = Math.hypot(x - GHOST[0], z - GHOST[2]);
  const a = Math.cos(0.85 * r1 - 2.6 * t) / (1 + 0.16 * r1), b = 0.26 * Math.cos(0.85 * r2 - 2.6 * t + 1.1) / (1 + 0.16 * r2);
  const s = clamp((x + 4) / 8, 0, 1), w = s * s * (3 - 2 * s);
  return (a * (1 - w) + b * w) * 1.9;
};

// ---- titles (round 15, lettering round 17): the layer's name built into the place. Letters come from the shared lettering
// kit (TK masks) and each ink pixel becomes a box, so the lettering is real geometry in the stone and lights the way the
// place does. Round 17: the game's own title face for the lit letters, a dark channel round them.
const cellsOf = (m) => { const out = []; for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.bits[y * m.w + x]) out.push([x, m.h - 1 - y]); return out; };
const ringOf = (m) => { const on = (x, y) => x >= 0 && y >= 0 && x < m.w && y < m.h && m.bits[y * m.w + x] === 1, out = [];
  for (let y = -1; y <= m.h; y++) for (let x = -1; x <= m.w; x++) if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) out.push([x, m.h - 1 - y]); return out; };
const NAMED = (o) => TK.lines(TK.cased('bandgap', 'Band gap', 'upper').split(' '), o, o.font === 'nullion' ? 3 : 4);
// lay a kit mask as boxes on a plane: o the centre (layout metres), u the reading direction, n the face's outward normal, cell the size
// of one mask pixel in metres, depth how far each box stands out of the face; mRing (optional) a dark channel one pixel round the letters.
const letterBoxes = (grp, mk, { o, u, n, cell, depth, m, mRing = null, ringDepth = depth * 0.4, fill = 0.92 }) => {
  const U = new THREE.Vector3(u[0], 0, -u[2]).normalize(), N = new THREE.Vector3(n[0], n[1], -n[2]).normalize(), Up = new THREE.Vector3().crossVectors(N, U).normalize();
  const basis = new THREE.Matrix4().makeBasis(U, Up, N), q = new THREE.Quaternion().setFromRotationMatrix(basis), c0 = V(o[0], o[1], o[2]);
  const lay = (cells, mat, d, f) => { const im = new THREE.InstancedMesh(new THREE.BoxGeometry(cell * f, cell * f, d), mat, cells.length), ob = new THREE.Object3D();
    cells.forEach(([x, y], i) => { ob.position.copy(c0).addScaledVector(U, (x - mk.w / 2 + 0.5) * cell).addScaledVector(Up, (y - mk.h / 2 + 0.5) * cell).addScaledVector(N, d / 2); ob.quaternion.copy(q); ob.updateMatrix(); im.setMatrixAt(i, ob.matrix); });
    im.castShadow = true; grp.add(im); };
  lay(cellsOf(mk), m, depth, fill);
  if (mRing) lay(ringOf(mk), mRing, ringDepth, 1);
  return { w: mk.w * cell, h: mk.h * cell, U, Up, N, c0, q };
};
const worlds = new Map();
TK.onCase('bandgap', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), anim = [];
  // the plate: a block with a raw top and bedded sides
  const pw = PLATE.x1 - PLATE.x0, pd = PLATE.z1 - PLATE.z0;
  { const g = new THREE.BoxGeometry(pw, PLATE.h, pd, 1, 1, 1); K.worldUV(g, 9, 9);
    const m = new THREE.Mesh(g, [MT.plateSide, MT.plateSide, MT.plateTop, MT.plateSide, MT.plateSide, MT.plateSide]);
    m.position.copy(V((PLATE.x0 + PLATE.x1) / 2, -PLATE.h / 2, (PLATE.z0 + PLATE.z1) / 2)); m.receiveShadow = true; scene.add(m); }
  // the barrier: one cut block, its edges chipped
  { const g = new THREE.BoxGeometry(SLAB.x1 - SLAB.x0, SLAB.h, SLAB.z1 - SLAB.z0, 4, 8, 6); cut(g, 0.28, 3); K.worldUV(g, 7, 7);
    const m = new THREE.Mesh(g, MT.slab); m.position.copy(V((SLAB.x0 + SLAB.x1) / 2, SLAB.h / 2, (SLAB.z0 + SLAB.z1) / 2)); m.castShadow = m.receiveShadow = true; scene.add(m); }
  // the lattice of lights
  const pts = []; for (let x = -32; x <= 32; x += 1.5) for (let z = 4; z <= 68; z += 1.5) { if (x > SLAB.x0 - 1 && x < SLAB.x1 + 1 && z > SLAB.z0 - 1 && z < SLAB.z1 + 1) continue; pts.push([x, z]); }
  const mk = (m) => { const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), m, pts.length); im.frustumCulled = false; scene.add(im); return im; };
  const tiers = [mk(MT.dotA), mk(MT.dotB), mk(MT.dotC)], o = new THREE.Object3D();
  anim.push((t) => {
    const n = [0, 0, 0];
    for (const [x, z] of pts) {
      const a = rings(x, z, t), m = Math.abs(a), tier = m > 0.45 ? 2 : m > 0.14 ? 1 : 0, s = 0.1 + 0.3 * Math.min(1, m * 1.4);
      o.position.copy(V(x, 0.1 + 0.5 * a, z)); o.rotation.set(0, 0, 0); o.scale.set(s, s, s); o.updateMatrix(); tiers[tier].setMatrixAt(n[tier]++, o.matrix);
    }
    tiers.forEach((im, k) => { im.count = n[k]; im.instanceMatrix.needsUpdate = true; });
  });
  // the particles: a sphere and a halo ring each; the lights are theirs alone
  const orb = new THREE.Mesh(new THREE.SphereGeometry(1.5, 20, 14), MT.orb), ghost = new THREE.Mesh(new THREE.SphereGeometry(1.25, 20, 14), MT.ghost);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.1, 4, 36), MT.halo), halo2 = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.08, 4, 36), MT.halo2);
  halo.rotation.x = halo2.rotation.x = Math.PI / 2; scene.add(orb, ghost, halo, halo2);
  const l1 = new THREE.PointLight(0x9adcff, 90, 0, 1.2), l2 = new THREE.PointLight(0x6ab4e8, 16, 0, 1.2); scene.add(l1, l2);
  anim.push((t) => {
    const b1 = Math.sin(t * 1.3) * 0.25, b2 = Math.sin(t * 1.3 + 1.1) * 0.2;
    orb.position.copy(V(ORB[0], ORB[1] + b1, ORB[2])); halo.position.copy(V(ORB[0], ORB[1] + b1, ORB[2])); l1.position.copy(V(ORB[0] + 1.5, ORB[1] + 2 + b1, ORB[2] - 1));
    ghost.position.copy(V(GHOST[0], GHOST[1] + b2, GHOST[2])); halo2.position.copy(V(GHOST[0], GHOST[1] + b2, GHOST[2])); l2.position.copy(V(GHOST[0] - 1.5, GHOST[1] + 2 + b2, GHOST[2] - 1));
    const q = 1 + 0.06 * Math.sin(t * 2.6); halo.scale.set(q, q, q); halo2.scale.set(q * 0.97, q * 0.97, q * 0.97);
  });
  scene.add(new THREE.HemisphereLight(0x2a4c80, 0x000000, 0.22));
  // key: a cold high light from behind-left; the barrier throws its shadow across the lattice (one shadow map, 512)
  K.sun(scene, { toSun: [-0.55, 0.8, -0.35], colour: 0x6f9be0, intensity: 1.1, centre: [0, 0, 36], size: 45, depth: 140, mapSize: 512, bias: -0.001, normalBias: 0.05 });
  const add = (g, m, x, y, z, rx = 0) => { const q = new THREE.Mesh(g, m); q.position.copy(V(x, y, z)); q.rotation.x = rx; scene.add(q); return q; };
  // the band diagram inlaid in the barrier's near face: valence band below, conduction band above, the gap between
  { const zf = SLAB.z0 - 0.4, bx = SLAB.x1 - SLAB.x0 - 1;
    for (const [y, m] of [[3.0, MT.dotB], [3.7, MT.dotA], [12.0, MT.dotC], [12.7, MT.dotA]]) add(new THREE.BoxGeometry(bx, 0.28, 0.12), m, 0, y, zf);
    for (const y of [5.6, 6.8, 8.0, 9.2, 10.4]) add(new THREE.BoxGeometry(0.9, 0.1, 0.1), MT.dotA, 0, y, zf);
    add(new THREE.BoxGeometry(0.1, 8.4, 0.1), MT.dotA, 0, 7.8, zf); add(new THREE.BoxGeometry(0.8, 0.16, 0.1), MT.dotB, 0, 11.6, zf); add(new THREE.BoxGeometry(0.8, 0.16, 0.1), MT.dotB, 0, 4.2, zf);
    // a lit screen: a dot-matrix readout low on the face, its pixels on and off
    for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { const on = hash2(i * 3 + 1, j + 5); if (on > 0.35) add(new THREE.BoxGeometry(0.28, 0.28, 0.1), on > 0.8 ? MT.dotC : MT.dotB, -2.0 + i * 0.36, 0.6 + j * 0.36, zf); }
    // brass-bright studs along the top edge
    for (let i = 0; i < 7; i++) add(new THREE.BoxGeometry(0.22, 0.22, 0.2), MT.dotC, -2.4 + i * 0.8, 15.1, zf);
    // veins climbing the sides like traces
    for (const sx of [SLAB.x0 - 0.05, SLAB.x1 + 0.05]) for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(0.1, 0.16, 2.0 + 1.5 * hash2(i, 4)), i & 1 ? MT.dotB : MT.dotA, sx, 1.5 + 2.7 * i, SLAB.z0 + 2 + 3 * hash2(i, 9) + 1); }
  // light pools and rings on the plate under each particle: the polished top takes the glow
  for (const [o, r, k] of [[ORB, 1, 1], [GHOST, 0.7, 0.6]]) for (const [rr, m] of [[7 * r, MT.dotA], [4.5 * r, MT.pool], [2.6 * r, MT.dotB]]) {
    const c = add(new THREE.RingGeometry(rr - 0.18, rr + 0.18, 40), m, o[0], 0.03, o[2], -Math.PI / 2); c.scale.set(1, 1, 1); }
  // crystal cages: an icosahedron of lit edges round each particle (the lattice the particle sits in), the near one large
  { const edgeMesh = (o, r, m) => { const ico = new THREE.IcosahedronGeometry(r, 0), eg = new THREE.EdgesGeometry(ico), p = eg.attributes.position, grp = new THREE.Group();
      for (let i = 0; i < p.count; i += 2) { const a = new THREE.Vector3().fromBufferAttribute(p, i), b = new THREE.Vector3().fromBufferAttribute(p, i + 1), L = a.distanceTo(b);
        const q = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, L, 4), m); q.position.copy(a).add(b).multiplyScalar(0.5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); grp.add(q);
        const v = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), MT.dotC); v.position.copy(a); grp.add(v); }
      grp.position.copy(V(o[0], o[1], o[2])); scene.add(grp); return grp; };
    const c1 = edgeMesh(ORB, 4.6, MT.dotB), c2 = edgeMesh(GHOST, 3.7, MT.dotA);
    anim.push((t) => { c1.rotation.y = t * 0.25; c2.rotation.y = -t * 0.2; c1.position.y = ORB[1] + Math.sin(t * 1.3) * 0.25; c2.position.y = GHOST[1] + Math.sin(t * 1.3 + 1.1) * 0.2; }); }
  // a shallow pool in the near left corner of the plate, mirroring the particle's glow
  { const wm = K.water('water', K2, { shine: 120, dark: 0.5 }), w = K.waterSurface(-33, -20, 5, 17, 0.06, wm, MT.dotA); scene.add(w.group); anim.push((t) => w.tick(t)); }
  // rim: a thin lit lip along the plate's front and side edges
  add(new THREE.BoxGeometry(pw, 0.1, 0.2), MT.dotA, 0, 0.04, PLATE.z0 + 0.1); add(new THREE.BoxGeometry(0.2, 0.1, pd), MT.dotA, PLATE.x0 + 0.1, 0.04, (PLATE.z0 + PLATE.z1) / 2); add(new THREE.BoxGeometry(0.2, 0.1, pd), MT.dotA, PLATE.x1 - 0.1, 0.04, (PLATE.z0 + PLATE.z1) / 2);
  // bits drifting in the void at three depths (depth by value: near bright, far dim)
  { const n = 70, im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), MT.dust, n), im2 = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), MT.dustB, n), o2 = new THREE.Object3D();
    im.frustumCulled = im2.frustumCulled = false;
    for (let i = 0; i < n; i++) for (const [m, k] of [[im, 0], [im2, 1]]) { const h = (a) => hash2(i * 7 + a + k * 101, a * 3 + k); o2.position.copy(V(-60 + 120 * h(1), 4 + 22 * h(2), 8 + 80 * h(3))); o2.scale.setScalar(0.12 + 0.18 * h(4) + 0.1 * k); o2.updateMatrix(); m.setMatrixAt(i, o2.matrix); }
    scene.add(im, im2); }
  // ---- titles: each variant its own group; paint() shows only the chosen one every frame
  const titles = {}, mkT = (id) => { const g = new THREE.Group(); g.visible = false; scene.add(g); titles[id] = g; return g; };
  // T1: letters of light inlaid in the barrier's long side, above the traces, like the band diagram on its near face
  letterBoxes(mkT('T1'), NAMED({ font: 'nullion' }), { o: [SLAB.x0 - 0.2, 12.3, 27.5], u: [0, 0, -1], n: [-1, 0, 0], cell: 0.24, depth: 0.12, m: MT.dotC, mRing: MT.carve, fill: 1 });
  // T2: a cut inscription: serif capitals cut into the same side, dark in the lit face, like a foundation stone
  letterBoxes(mkT('T2'), NAMED({ font: 'TeX Gyre Termes', px: 22, weight: 700, threshold: 0.45 }), { o: [SLAB.x0 - 0.16, 11.3, 27.6], u: [0, 0, -1], n: [-1, 0, 0], cell: 0.15, depth: 0.05, m: MT.carve, fill: 1 });
  // T3: a dot-matrix board on a low stone stele in the near foreground, its unlit dots dim, its lit dots bright
  { const g = mkT('T3'), cx = -11.4, cz = 14.0, d = [0.78, 0.62], n = [-d[0], 0, -d[1]], u = [d[1], 0, -d[0]];
    const face = [cx + n[0] * 0.31, 1.2, cz + n[2] * 0.31];
    const r = letterBoxes(g, NAMED({ font: 'nullion' }), { o: face, u, n, cell: 0.105, depth: 0.05, m: MT.dotC, fill: 0.85 });
    const st = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.2, 0.6), MT.slab); st.position.copy(V(cx, 1.1, cz)); st.quaternion.copy(r.q); st.castShadow = st.receiveShadow = true; g.add(st);
    const back = new THREE.Mesh(new THREE.BoxGeometry(r.w + 0.5, r.h + 0.4, 0.04), MT.pool); back.position.copy(r.c0).addScaledVector(r.N, 0.01); back.quaternion.copy(r.q); g.add(back); }
  // T4: the void's drifting bits gather into the name in the black beyond the barrier, each bit drifting a little round its seat
  { const g = mkT('T4'), d = [0.78, 0.62], n = [-d[0], 0, -d[1]], u = [d[1], 0, -d[0]], cell = 0.48;
    const mk = TK.mask(TK.cased('bandgap', 'Band gap', 'upper'), { font: 'nullion' }), L = { cells: cellsOf(mk), w: mk.w, h: mk.h }, o = [36.3, 17.1, 14.9];
    const U = new THREE.Vector3(u[0], 0, -u[2]), Up = new THREE.Vector3(0, 1, 0), c0 = V(...o);
    const seats = L.cells.map(([x, y]) => c0.clone().addScaledVector(U, (x - L.w / 2 + 0.5) * cell).addScaledVector(Up, (y - L.h / 2 + 0.5) * cell));
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), MT.dotC, seats.length), ob = new THREE.Object3D(); im.frustumCulled = false; g.add(im);
    anim.push((t) => { seats.forEach((p0, i) => { const a = hash2(i, 31) * 6.28, r = 0.08 + 0.06 * hash2(i, 7);
      ob.position.copy(p0).add(new THREE.Vector3(Math.cos(t * 0.9 + a) * r, Math.sin(t * 1.1 + a * 1.3) * r, 0)); ob.rotation.set(t * 0.3 + a, a, 0); ob.scale.setScalar(cell * (0.66 + 0.1 * Math.sin(t * 1.7 + a))); ob.updateMatrix(); im.setMatrixAt(i, ob.matrix); });
      im.instanceMatrix.needsUpdate = true; }); }
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.cx, ez: P.cz, near: 0.3, far: 400 });
  { const s = Math.sin(P.yaw), c = Math.cos(P.yaw); cam.lookAt(P.cx + 10 * s, P.eye, -(P.cz + 10 * c)); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); }
  const w = { scene, cam, titles, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
const TITLE_REC = 'T1';
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p);
  w.update(fl.motion === false ? 0 : t);
  const cur = window.SP_TITLE?.['bandgap'] ?? TITLE_REC;
  if (!w.titles[cur]) throw new Error('bandgap titles: no variant ' + cur);
  for (const [id, g] of Object.entries(w.titles)) g.visible = id === cur;
  if (window.SP_MODE === 'props') P3.furnish('bandgap/y3t', w.scene, w.cam, t, { K, PAL, R });
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.01, edge: 0.3, crease: 0.12, ao: 0.3 });
}
SCENES['bandgap/y3t'] = {
  title: 'Band gap Y: through the stone, richer (three.js)',
  name: 'Through the stone, Y (three.js)',
  card: 'Y adds to X: tiled plate top with engraved joints, strata with glinting seams, a key light that casts the stone\'s shadow across the lattice, light pools and rings under each particle, a glowing band diagram (valence and conduction bars, the gap between) inlaid in the monolith, drifting bits in the void, a rim edge on the plate. BAND 7, below matter. A cut plate of dark stone hangs in the void with nothing under it; its top is a lattice of small lights. A monolith of the same stone stands across it: the barrier. On one side a bright particle, and the lattice rises and falls in rings around it, spreading and fading; on the far side a dimmer particle with the same rings, much weaker: it got through the stone. The only lights are the two particles; the sides of the plate are raw bedded rock, the last rock there is. Cursor lane: the barrier, dark and still. Round 15, titles: the layer\'s name was added in four ways built into the place; the recommended one, lit letters set into the barrier\'s long side, is shown by default.',
  layer: 'bandgap', titleCase: true,
  mode: 'abyss',
  ramps: (({ critter, ...set }) => set)(R), // the critters' band stays out: the page's grades re-snap to these
  s2: { default: 0.85 },
  takes: [
    { id: 'T1', name: 'A barrier of cut stone', area: 'form', refs: ['r1', 'r2'], seen: 'Piranesi-style slabs and quarry blocks stand as plain dark masses with one lit edge.', rule: 'The barrier is one dark block, taller than the particle, filling the cursor lane.', apply: 'A chipped monolith 6 m thick and 12 m high across the plate, bedded like rock.' },
    { id: 'T2', name: 'The same particle, much weaker, on the far side', area: 'light', refs: ['r1', 'r3'], seen: 'Tunnelling diagrams show one wave arriving, decaying in the barrier, and a small copy leaving.', rule: 'Two lights only, one strong and one faint, either side of the stone.', apply: 'A bright sphere (K3) with a strong cyan light on the left, a dimmer one (K2) with a weak light on the right.' },
    { id: 'T3', name: 'Rings in the lattice', area: 'motion', refs: ['r3', 'r4'], seen: 'Ripples on a still surface spread and fade with distance.', rule: 'The wave is shown by the ground itself: each light rises, grows and brightens as a ring passes.', apply: 'About 2000 small lights on a 1.5 m lattice, lifted and scaled by rings from each particle; the far side is 0.26 of the near.' },
    { id: 'T4', name: 'Raw rock, last of it', area: 'texture', refs: ['r2', 'r5'], seen: 'Cut rock shows horizontal beds with dark joints.', rule: 'The plate and barrier are bedded rock in near-black; nothing else has texture.', apply: 'Strata textures, one step of contrast, on the plate sides and the monolith.' },
    { id: 'T5', name: 'Nothing around it', area: 'palette', refs: ['r4', 'r6'], seen: 'Abyss images keep the frame black and put the colour in one object.', rule: 'Four abyss colours; the void is K0; light colours belong to the particles and lattice only.', apply: 'No sky, no horizon haze; the plate ends at crisp edges against black.' },
  ],
  thumbs: [
    { label: 'from the near side: the particle left, the monolith in the lane, its ghost far right (the pick)', cx: -10, yaw: 0.3 },
    { label: 'square on: two particles and the stone between, a diagram you could stand in', cx: 0, yaw: 0, eye: 8 },
    { label: 'low, close on the particle and the foot of the stone', cx: -12, cz: 8, yaw: 0.45, eye: 2.6, vy: 74 },
    { label: 'from above: the rings as rings', cx: 0, cz: 0, yaw: 0, eye: 34, vy: 4, f: 190 },
    { label: 'from the far side: the weak particle near, the strong one small through the gap', cx: 8, cz: 0, yaw: -0.25, eye: 9 },
    { label: 'long and low: the stone as a skyline over the lattice', cx: -26, cz: 10, yaw: 0.9, eye: 3.2, vy: 88, f: 150 },
  ],
  pick: 0,
  titles: [
    { id: 'T1', name: 'Lit letters in the barrier', how: 'Round 17: letters of light in the game\'s own title face, set into the long side of the stone barrier in a dark channel, like the glowing band diagram on its near face.', rec: true, why: 'It sits on the face that looks at the player, made of the same light as the band diagram, and the game\'s own letters are now finer and crisp in any case.' },
    { id: 'T2', name: 'Cut inscription', how: 'Round 17: bold serif capitals, now properly drawn, cut dark into the barrier\'s long side in the lit stone, like the inscription on a foundation stone.' },
    { id: 'T3', name: 'Dot-matrix stele', how: 'Round 17: the dots now spell the game\'s own title face. A low stone block in the near foreground with a dot-matrix board on its face, like a station departure board or the readout on the barrier.' },
    { id: 'T4', name: 'Bits in the void', how: 'Round 17: the bits now hold the game\'s own title face. The bits that drift in the dark gather into the name in the black beyond the barrier, each one still drifting a little, like a murmuration holding a shape.' },
  ],
  pickWhy: 'Agent’s pick: the three-quarter view shows the particle, the stone and the faint copy at once, with the stone’s dark face in the cursor lane.',
  landed: {
    T1: 'yes: a dark chipped block stands in the cursor lane, its near edge lit by the particle, the rest black against the void.',
    T2: 'yes: a bright sphere on the left and a visibly dimmer one far right, either side of the stone, each with its own light pool on the plate.',
    T3: 'partly: arcs of brighter, larger lights ripple outward from the particle and fade, and the far side shows a faint copy; at 300 px the rings read as scattered bright dashes more than as circles.',
    T4: 'partly: the plate and block carry bedded texture, but it is faint and the plate’s sides are rarely in view (shots 4 to 6 show its edge only as a line).',
    T5: 'yes: no sky, haze or horizon; the plate ends against black and the light colours stay with the particles and the lattice.',
  },
  render(F, fl, P) { return { L: { amb: 0.1, key: { dir: [0, 1, 0], i: 0 }, points: [], haze: null }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
