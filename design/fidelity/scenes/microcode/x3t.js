// microcode/x3t (X): the pattern written into the rock. Band 5 into 6: raw cut stone gives way to the first mineral. We stand
// on a miner's ledge and look obliquely along a cut rock face; a vein of rose quartz runs along it, and the crystals
// standing out of the vein are the microcode: a sequence of teeth in words, tall and short. Three of them are fresh, paler
// and brighter, with chisel scars round them (the patch). A small light travels along the vein, reading it tooth by tooth.
// Light is the crystal's own glow, the travelling reader, and a hand lamp on the ledge. Three.js (three/kit.js). Needs `T3`.
{
const K = T3, { THREE, V, mat } = K;
const C0 = '#0e040c', C1 = '#4e1440', C2 = '#aa408c', C3 = '#fac4ec';
const h2 = K.hash2, vn = K.vnoise, TAU = Math.PI * 2;
const DROP = { cool: false, s2To: C0, s2k: 0.4, s2s: 1 }, LIFT = { cool: false, s2To: C2, s2k: 0.25, s2s: 1 };
const BANDS = [
  { name: 'void', ramps: [[C0, C1]], cool: false },
  { name: 'stone', ramps: [[C0, C1, C2]], ...DROP },
  { name: 'cut', ramps: [[C1, C2, C3]], ...DROP },
  { name: 'crystal', ramps: [[C1, C2, C3]], ...LIFT },
  { name: 'fresh', ramps: [[C2, C3]], ...LIFT },
  { name: 'iron', ramps: [[C0, C1, C2]], ...LIFT },
  { name: 'wood', ramps: [[C0, C1, C2, C3]], ...LIFT },
  { name: 'lamp', ramps: [[C2, C3]], cool: false },
];
// the face: it stands across our view at z = FZ0 + FSL * x (tilting away to the right); the vein at height VY(x) with a tooth every STEP
const FZ0 = 5.6, FSL = 0.12, VY = (x) => 2.1 + 0.3 * (x + 5.8) + 0.28 * Math.sin(x * 0.45 + 1) + 0.08 * Math.sin(x * 1.3);
const X0 = -5.8, STEP = 0.62, NT = 25;
const FRESH = [3, 4, 5];
const NORM = (() => { const l = Math.hypot(1, FSL); return [-FSL / l, -1 / l]; })();   // outward (toward us), in x,z
const bitsOf = (k) => (k % 4 === 3 ? 0 : 1 + Math.floor(3 * h2(k, 5)));                // a word is three teeth and a gap
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'rose' });
  const M = (b, c, o) => mat(PAL.band(b), c, o);
  const n01 = (x, y, p) => K.tnoise(x, y, p) - 0.5;
  // strata: calm horizontal bands with a few cracks; no speckle
  const strata = K.canvasTex(64, (x, y) => { const yy = y + 9 * (K.tnoise(x / 20, y / 40, 3) - 0.5) + 5 * Math.sin(x * 0.11), b = Math.floor(yy / (5 + 4 * h2(Math.floor(yy / 9), 2))), v = 0.6 + 0.38 * h2(b, 3); const crack = (x * 2 + 3 * y) % 61 === 0 && h2(x >> 3, y >> 3) > 0.7; return crack ? 0.4 : v + n01(x / 9, y / 9, 7) * 0.2; });
  const cutTex = K.canvasTex(32, (x, y) => 0.9 + n01(x / 8, y / 8, 4) * 0.12 + ((x + y) % 11 === 0 ? -0.18 : 0));
  const plank = K.canvasTex(64, (x, y) => ((x & 15) === 0 ? 0.6 : 0.9 + (h2(x >> 4, 7) - 0.5) * 0.12 + n01(x / 6, y / 24, 4) * 0.06));
  MT = {
    rock: M('stone', '#74285f', { map: strata, side: THREE.DoubleSide }), rockD: M('stone', '#5a1a4a', { map: strata, side: THREE.DoubleSide }),
    scar: M('cut', '#d878bc', { map: cutTex }), dark: M('stone', '#1a0816'),
    crystal: M('crystal', '#e090c8', { emissive: '#5a1a48', phong: true, shininess: 60, specular: 0x886078 }),
    quartz: M('crystal', '#c464ac', { emissive: '#4e1440', phong: true, shininess: 40, specular: 0x664058 }),
    fresh: M('fresh', '#fff0fa', { emissive: '#aa408c', phong: true, shininess: 80, specular: 0xaa8098 }),
    iron: M('iron', '#6a2458', { phong: true, shininess: 20, specular: 0x331028 }), wood: M('wood', '#8a3474', { map: plank }),
    lamp: M('lamp', C3, { emissive: C3 }), brass: M('fresh', '#f0a8dc', { phong: true, shininess: 40, specular: 0x664058 }),
  };
  MT.lamp.fog = false;
  for (const k of ['rock', 'rockD']) MT[k].flatShading = true;
}
const mesh = (g, m, cast = true) => { const o = K.shadowed(new THREE.Mesh(g, m)); o.castShadow = cast; return o; };
function surf(nu, nv, fn, m, uv = 5) {
  const pos = [], P = (i, j) => { const [x, y, z] = fn(i / nu, j / nv); return [x, y, -z]; };
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = P(i, j), b = P(i + 1, j), c = P(i, j + 1), d = P(i + 1, j + 1); pos.push(...a, ...b, ...c, ...b, ...d, ...c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); K.worldUV(g, uv, uv);
  return mesh(g, m);
}
const faceZ = (x, y) => FZ0 + FSL * x + 1.3 * (vn(x * 0.25, y * 0.35) - 0.5) + 0.45 * (vn(x * 0.9, y * 0.8) - 0.5) + 0.2 * (vn(x * 1.3, y * 1.3) - 0.5) - 0.22 * Math.max(0, y - 3.8) * (1 + 0.3 * Math.sin(x * 0.4));
function buildRock(G) {
  // the cut face, the roof leaning out of its top, a wall on each side, the ledge in front
  G.add(surf(64, 22, (u, v) => { const x = -13 + 26 * u, y = -0.6 + 9.4 * v; return [x, y, faceZ(x, y)]; }, MT.rock, 3.5));
  G.add(surf(30, 20, (u, v) => { const x = -13 + 26 * u, zf = faceZ(x, 8.6), z = zf - 14 * v, y = 8.6 + 3 * v + 1.2 * (vn(x * 0.2, v * 3) - 0.5); return [x, y, z]; }, MT.rockD, 6));
  for (const sx of [-1, 1]) G.add(surf(18, 20, (u, v) => { const z = -4 + (faceZ(sx * 13, 4) + 4) * u, y = -0.6 + 12 * v, x = sx * (13 + 1.5 * (vn(z * 0.3, y * 0.4) - 0.5)) - sx * 3 * (1 - u) * 0; return [x, y, z]; }, MT.rockD, 5));
  G.add(surf(30, 14, (u, v) => { const x = -13 + 26 * u, z = -4 + (faceZ(x, 0) + 3.8) * v, y = 0.12 * (vn(x * 0.7, z * 0.7) - 0.5); return [x, y, z]; }, MT.rockD, 4));
  for (let k = 0; k < 26; k++) {
    const s = 0.1 + 0.4 * Math.pow(h2(k, 40), 2), x = -9 + 18 * h2(k, 41), z = faceZ(x, 0) - 0.3 - 3 * h2(k, 42);
    const m = mesh(new THREE.IcosahedronGeometry(1, 0), MT.rock); m.scale.set(s * 1.3, s * 0.8, s); m.position.copy(V(x, s * 0.4, z)); m.rotation.y = k; G.add(m);
  }
}
const UPV = new THREE.Vector3(0, 1, 0);
function crystal(len, r, m) {   // a hexagonal prism with a pointed tip, standing along +y
  const gr = new THREE.Group(), body = mesh(new THREE.CylinderGeometry(r * 0.85, r, len * 0.72, 6), m), tip = mesh(new THREE.ConeGeometry(r * 0.85, len * 0.34, 6), m);
  body.position.y = len * 0.36; tip.position.y = len * 0.72 + len * 0.17 - 0.002; gr.add(body, tip); return gr;
}
const outN = (tilt) => new THREE.Vector3(NORM[0], tilt, -NORM[1]).normalize();
function place(g, x, y, tilt = 0.12) { g.position.copy(V(x, y, faceZ(x, y) - 0.06)); g.quaternion.setFromUnitVectors(UPV, outN(tilt)); }
function buildVein(G, anim) {
  for (let k = 0; k < 150; k++) {
    const x = X0 - 1.5 + (NT * STEP + 3) * (k / 149), y = VY(x) + (h2(k, 60) - 0.5) * 0.4, c = crystal(0.12 + 0.2 * h2(k, 61), 0.07 + 0.06 * h2(k, 62), MT.quartz);
    place(c, x, y, 0.0); G.add(c);
  }
  // a shelf cut along the face under the vein, and the teeth standing up on it: their heights are the sequence
  for (let k = 0; k < NT; k++) {
    const x = X0 + k * STEP, fresh = FRESH.includes(k), bits = bitsOf(k), y = VY(x);
    // a knuckle of cut rock round each tooth's root: the tooth grows out of the stone
    const kn = mesh(new THREE.IcosahedronGeometry(1, 0), k % 2 ? MT.rockD : MT.rock); kn.scale.set(0.34, 0.26, 0.2); kn.position.copy(V(x, y - 0.02, faceZ(x, y) - 0.08)); kn.rotation.set(k, k * 2, 0); G.add(kn);
    if (!bits) continue;
    const len = (0.35 + 0.3 * bits) * (fresh ? 1.15 : 1), r = fresh ? 0.17 : 0.1 + 0.02 * bits, c = crystal(len, r, fresh ? MT.fresh : MT.crystal);
    place(c, x, y, 0.55 + 0.1 * h2(k, 9)); G.add(c);
  }
  // word separators: a short iron staple between words
  for (let k = 3; k < NT; k += 4) { const x = X0 + k * STEP, b = mesh(new THREE.BoxGeometry(0.05, 0.7, 0.06), MT.iron); place(b, x, VY(x) - 0.2, 0); G.add(b); }
  // the patch: a pale cut bench and dark gouges round the fresh teeth
  for (const k of FRESH) {
    const x = X0 + k * STEP, y = VY(x) + 0.1;
    const sc = new THREE.Mesh(new THREE.CircleGeometry(0.5, 8), MT.scar); sc.position.copy(V(x, y, faceZ(x, y) - 0.015)); sc.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), outN(0)); sc.receiveShadow = true; G.add(sc);
    for (let j = 0; j < 4; j++) {
      const ang = j * 1.6 + k, gx = x + 0.62 * Math.cos(ang), gy = y + 0.62 * Math.sin(ang), gb = mesh(new THREE.BoxGeometry(0.14, 0.06 + 0.1 * h2(k, 70 + j), 0.05), MT.dark); place(gb, gx, gy, 0); gb.rotation.z += 0; G.add(gb);
    }
  }
  // the reader: a small light sliding along the vein, tooth by tooth
  const reader = new THREE.PointLight(0xffffff, 6, 4.2, 1.4); G.add(reader);
  const glint = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), MT.lamp); glint.castShadow = false; G.add(glint);
  const PER = 20;
  anim.push((t) => {
    const u = (t / PER) % 1, x = X0 - 1 + u * (NT * STEP + 2), y = VY(x), z = faceZ(x, y);
    reader.position.copy(V(x, y, z - 0.7)); glint.position.copy(V(x, y, z - 0.45));
    reader.intensity = 6 * (0.8 + 0.2 * Math.sin(t * 6));
  });
}
function buildLedge(G, anim) {
  // the miner's things: a hand lamp on a timber stub, a pick, and a prop timber under the roof at the right
  const lx = -2.6, lz = 3.0;
  const post = mesh(new THREE.BoxGeometry(0.28, 0.5, 0.28), MT.wood); post.position.copy(V(lx, 0.25, lz)); post.rotation.y = 0.3; G.add(post);
  const lampB = mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.12, 8), MT.brass); lampB.position.copy(V(lx, 0.56, lz)); G.add(lampB);
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), MT.lamp); glass.position.copy(V(lx, 0.74, lz)); glass.castShadow = false; G.add(glass);
  const hl = new THREE.PointLight(0xffd0ee, 3.6, 7, 1.4); hl.position.copy(V(lx + 0.2, 1.0, lz + 0.2)); hl.castShadow = true; hl.shadow.mapSize.set(512, 512); hl.shadow.bias = -0.004; hl.shadow.normalBias = 0.06; hl.shadow.camera.near = 0.15; G.add(hl);
  anim.push((t) => { hl.intensity = 3.6 * (1 + 0.07 * Math.sin(t * 5.1) * Math.sin(t * 1.9)); });
  const hx = 2.6, hz = 3.8;
  const handle = mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.9, 6), MT.wood); handle.rotation.set(0, 0.4, Math.PI / 2); handle.position.copy(V(hx, 0.05, hz)); G.add(handle);
  const head = mesh(new THREE.BoxGeometry(0.06, 0.06, 0.5), MT.iron); head.rotation.y = 0.4; head.position.copy(V(hx + 0.34, 0.07, hz + 0.14)); G.add(head);
  const px = 7.4, pz = faceZ(px, 2) - 0.7;
  const prop = mesh(new THREE.CylinderGeometry(0.2, 0.24, 8.8, 7), MT.wood); prop.position.copy(V(px, 4.4, pz)); G.add(prop);
  const cap = mesh(new THREE.BoxGeometry(1.8, 0.22, 0.22), MT.wood); cap.position.copy(V(px, 8.7, pz)); cap.rotation.y = 0.2; G.add(cap);
}
const worlds = new Map();
function world(P) {
  init();
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildRock(G); buildVein(G, anim); buildLedge(G, anim);
  // the vein glows a little from inside: a few fixed small lights along it, low
  for (let k = 0; k < 5; k++) { const x = X0 + 1.5 + k * 3.6, l = new THREE.PointLight(0xff9ad8, 5, 5.5, 1.4); l.position.copy(V(x, VY(x) + 0.1, faceZ(x, 2) - 1.4)); G.add(l); }
  scene.add(new THREE.AmbientLight(0xffffff, 0.1));
  scene.fog = new THREE.Fog(0x0e040c, 12, 36);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex ?? 0, ez: P.ez ?? 0, near: 0.1, far: 90 });
  return { scene, cam, update: (t) => { for (const a of anim) a(t); } };
}
const DEF = { vx: 150, vy: 90, f: 105, eye: 1.5 };
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), key = JSON.stringify(p); let w = worlds.get(key); if (!w) { w = world(p); worlds.set(key, w); }
  w.update(fl.motion !== false ? t : 0);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.13, grain: 0.01, edge: 0.4, crease: 0.25, ao: 0.4 });
}
SCENES['microcode/x3t'] = {
  name: 'The sequence in the vein (three.js)',
  title: 'Microcode: a vein of rose quartz carrying the sequence, in a cut rock face (three.js)',
  card: 'NEW (three.js), band 5 into 6, raw rock to the first mineral: a miner\u2019s ledge in front of a cut rock face, seen obliquely along its length. A vein of rose quartz runs the whole face, and the crystals standing out of it are the pattern: teeth tall and short, in words of three with an iron staple between. Three of them are fresh, paler and brighter, with chisel scars round them (the patch). The vein glows from inside; a small light slides along it reading tooth by tooth; a hand lamp on a timber stub lights the ledge, with a pick, rubble and a prop under the roof. Rose, four colours.',
  layer: 'microcode', mode: 'rose', customPal: null,
  s2: { default: 1 },
  ramps: { void: [C0, C1], stone: [C0, C1, C2], cut: [C1, C2, C3], crystal: [C1, C2, C3], fresh: [C2, C3], iron: [C0, C1, C2], wood: [C0, C1, C2, C3], lamp: [C2, C3] },
  takes: [
    { id: 'X1', name: 'A seam running up a face', area: 'form', refs: ['r7', 'r8', 'r9', 'r5'],
      seen: 'A cut face in a mine or a cave is a wall of layers with a seam of mineral crossing it; Piranesi\u2019s walls are all surface and stair.',
      rule: 'One long cut face, strata and a roof, with the vein as the one ordered thing in it.',
      apply: 'A displaced face grid running away to the right, a roof leaning out of its top, a ledge in front; the seam climbs diagonally, crystals as prisms jutting out of knuckles of rock.' },
    { id: 'X2', name: 'Light from the stone', area: 'light', refs: ['r1', 'r3', 'r2'],
      seen: 'Fluorescent minerals glow from inside against a dark rock; the glow is the subject.',
      rule: 'The crystals have their own light, a small reader light slides over them, and a hand lamp is the only other light.',
      apply: 'Emissive crystals, six short fixed lights along the vein, a travelling point light, one shadow-casting hand lamp.' },
    { id: 'X3', name: 'Strata and chisel scars', area: 'texture', refs: ['r10', 'r8', 'r4'],
      seen: 'Salt and rock faces read as bands, with the marks of tools wherever someone has worked.',
      rule: 'Calm horizontal bands on the face; scars and gouges only round the patch.',
      apply: 'A banded canvas texture, faceted normals, a pale cut bench and dark gouges round the three fresh crystals.' },
    { id: 'X4', name: 'Rose from rock to crystal', area: 'palette', refs: ['r1', 'r3', 'r6'],
      seen: 'Rose quartz is pink against grey-violet stone.',
      rule: 'The four rose colours only: rock the dark two, crystal the middle and light, the patch the lightest.',
      apply: 'Bands stone, crystal, fresh and lamp on the layer\u2019s rose ramp; the patch uses only its top two.' },
    { id: 'X5', name: 'The reader moves, the sequence waits', area: 'motion', refs: ['r2', 'r4', 'r7'],
      seen: 'A sequence is read in order, one place at a time.',
      rule: 'One small light travels along the vein in about 20 s; everything else is still but for the lamp\u2019s flicker.',
      apply: 'A point light and a glint sliding along the vein; the hand lamp breathes.' },
  ],
  thumbs: [
    { label: 'the seam climbing the face', ex: -2.0, ez: 1.6, vx: 150, vy: 112, f: 118, eye: 1.5, fl: [150, 168, 20, 290], pp: 100 },
    { label: 'close on the patch', ex: -3.3, ez: 2.0, vx: 150, vy: 118, f: 170, eye: 1.7, fl: [152, 168, 20, 290], pp: 110 },
    { label: 'low, the teeth against the roof', eye: 0.45, vy: 100, f: 100, ex: 0, ez: 0.5, fl: [152, 168, 20, 290], pp: 70 },
    { label: 'the ledge and its lamp', ex: -1.0, ez: 0.2, vx: 210, vy: 96, f: 150, eye: 1.2, fl: [150, 168, 20, 290], pp: 120 },
    { label: 'the right end, under the prop', ex: 3.0, ez: 0.5, vx: 100, vy: 120, f: 100, eye: 1.7, fl: [150, 168, 80, 290], pp: 85 },
    { label: 'macro, two teeth and their glow', ex: -3.6, ez: 3.2, vx: 150, vy: 128, f: 200, eye: 1.9, fl: [150, 168, 20, 290], pp: 160 },
    { label: 'wide, the whole seam', f: 78, vy: 100, ex: 1.0, ez: -0.5, eye: 2.2, fl: [140, 168, 20, 290], pp: 60 },
  ],
  pick: 0,
  pickWhy: 'It carries all the ideas at once: a long cut face, the vein with its words of crystal, the paler patch, the reader light and the ledge we stand on.',
  landed: {
    X1: 'yes: a diagonal seam of crystal set into a banded rock face, the teeth growing out of it',
    X2: 'yes: crystals glow on their own, the reader light and the lamp are the only other light',
    X3: 'yes: wavy strata fill both sides of the diagonal seam and the teeth grow out of rock knuckles; the wide shot is still dark at the far right',
    X4: 'yes: dark rock, mid rose crystal, the lightest rose for the patch and the lamps',
    X5: 'yes: the reader slides along the vein and lights each tooth in turn',
  },
  render(F, fl, P) { return { L: { amb: 0.2, key: { dir: [0, -1, 0], i: 0 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
