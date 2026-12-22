// bandgap/x3t (version X, the descent): below rock. A cut plate of dark stone hangs in the void (no sky, no walls, nothing under it),
// its top a field of small lights on a lattice. A monolith of the same stone stands across the plate: the barrier. On one side a bright
// particle; the lattice around it rises and falls in rings that spread out and fade; the rings climb the barrier's face and are gone.
// On the far side a dimmer particle, the same rings, much weaker: it came through the stone. Four abyss colours; the only lights are
// the two particles. Standalone three.js (three/kit.js); no ray-cast base. Needs `T3`.
{
const K = T3, { THREE, V, mat, hash2 } = K;
const K0 = '#03040a', K1 = '#101c40', K2 = '#4ca8d6', K3 = '#e6f8ff';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const R = { stone: [K0, K0, K1, K2], slab: [K0, K0, K1, K2], dotA: [K1, K2, K2], dotB: [K2, K3, K3], dotC: [K3, K3, K3], orb: [K1, K2, K3, K3], ghost: [K1, K2, K2, K3] };
const S2 = { stone: [K0, 0.5, 0.85], slab: [K0, 0.5, 0.85] };
const BANDS = Object.keys(R).map((n) => ({ name: n, ramps: [R[n]], cool: false, s2To: S2[n]?.[0] ?? K1, s2k: S2[n]?.[1] ?? 0, s2s: S2[n]?.[2] ?? 1 }));
const DEF = { vx: 150, vy: 70, f: 170, eye: 9, cx: -10, cz: 0, yaw: 0.3 };
// the layout (metres, x right, y up, z away): the plate, the barrier, the particle, its ghost
const PLATE = { x0: -34, x1: 34, z0: 2, z1: 70, h: 5 };
const SLAB = { x0: -3, x1: 3, z0: 21, z1: 34, h: 12 };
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
  const top = K.canvasTex(64, (x, y) => 0.78 + (K.tnoise(x / 8, y / 8, 8) - 0.5) * 0.14 + (hash2(x >> 1, y >> 1) > 0.96 ? -0.15 : 0));
  MT = {
    plateSide: M('stone', '#c8d4e0', { map: beds(5, 3) }), plateTop: M('stone', '#a8b8d0', { map: top }),
    slab: M('slab', '#8c9cb4', { map: beds(9, 5) }),
    dotA: M('dotA', '#000000', { emissive: K1, flat: K1 }), dotB: M('dotB', '#000000', { emissive: K2, flat: K2 }), dotC: M('dotC', '#000000', { emissive: K3, flat: K3 }),
    orb: M('orb', '#000000', { emissive: K3, flat: K3 }), ghost: M('ghost', '#000000', { emissive: K2, flat: K2 }),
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
const worlds = new Map();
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
  scene.add(new THREE.HemisphereLight(0x2a4c80, 0x000000, 0.1));
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.cx, ez: P.cz, near: 0.3, far: 400 });
  { const s = Math.sin(P.yaw), c = Math.cos(P.yaw); cam.lookAt(P.cx + 10 * s, P.eye, -(P.cz + 10 * c)); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); }
  const w = { scene, cam, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p);
  w.update(fl.motion === false ? 0 : t);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.01, edge: 0.3, crease: 0.12, ao: 0.3 });
}
SCENES['bandgap/x3t'] = {
  title: 'Band gap: through the stone (three.js)',
  name: 'Through the stone (three.js)',
  card: 'BAND 7, below matter. A cut plate of dark stone hangs in the void with nothing under it; its top is a lattice of small lights. A monolith of the same stone stands across it: the barrier. On one side a bright particle, and the lattice rises and falls in rings around it, spreading and fading; on the far side a dimmer particle with the same rings, much weaker: it got through the stone. The only lights are the two particles; the sides of the plate are raw bedded rock, the last rock there is. Cursor lane: the barrier, dark and still.',
  layer: 'bandgap',
  mode: 'abyss',
  ramps: R,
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
