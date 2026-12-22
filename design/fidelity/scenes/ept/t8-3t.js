// ept/t8-3t (round 10 sketch): Case inside a case (museum). A quick blockout in the teal palette; one hero object, four shots.
{
const K = T3, { THREE, V, box, mat } = K;
const Q0 = '#000c0c', Q1 = '#063e3c', Q2 = '#1c9c8e', Q3 = '#a0fcec';
const R = { stone: [Q0, Q0, Q1, Q1, Q2], conc: [Q0, Q1, Q2, Q3], steel: [Q0, Q1, Q2, Q3], lamp: [Q2, Q3], water: [Q0, Q1, Q2], glass: [Q1, Q2, Q3], paint: [Q1, Q2, Q3], void: [Q0, Q0, Q1] };
const NAMES = ['stone', 'conc', 'steel', 'lamp', 'water', 'glass', 'paint'];
const BANDS = [{ name: 'void', ramp: 'void', ramps: [[Q0]], cool: false }, ...NAMES.map((n) => ({ name: n, ramp: n, ramps: [R[n]], cool: false }))];
const h2 = K.hash2, tn = K.tnoise;
const BASE = {"ey": 5.5, "ez": -9, "pitch": 16, "f": 150};
const shot = (P) => ({ ex: 0, ey: 5, ez: -9, pitch: 18, yaw: 0, f: 150, dist: 3, ...BASE, ...P });
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const nrm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
function camera(P) {
  const p = (P.pitch * Math.PI) / 180, y = (P.yaw * Math.PI) / 180;
  const fwd = [Math.sin(y) * Math.cos(p), -Math.sin(p), Math.cos(y) * Math.cos(p)], up = [Math.sin(y) * Math.sin(p), Math.cos(p), Math.cos(y) * Math.sin(p)], right = [Math.cos(y), 0, -Math.sin(y)];
  return { eye: [P.ex, P.ey, P.ez], fwd, up, right, f: P.f };
}
const ray = (c, x, y) => nrm(add(add(c.fwd, c.right, (x + 0.5 - 150) / c.f), c.up, -(y + 0.5 - 85) / c.f));
const onFloor = (c, x, y) => { const d = ray(c, x, y); if (d[1] > -1e-4) return null; return add(c.eye, d, -c.eye[1] / d[1]); };
function toScreen(c, p) {
  const v = [p[0] - c.eye[0], p[1] - c.eye[1], p[2] - c.eye[2]], d = (a) => a[0] * v[0] + a[1] * v[1] + a[2] * v[2], z = d(c.fwd);
  if (z < 0.05) return null; return [150 + (c.f * d(c.right)) / z, 85 - (c.f * d(c.up)) / z, z];
}
const lib = { shot, camera, onFloor, toScreen, keepOut: () => [] };
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'teal' });
  const bm = K.canvasTex(64, (x, y) => ((x % 16) < 1 ? 0.62 : 0.9 + (h2(Math.floor(x / 16), 4) - 0.5) * 0.14 + (tn(x / 10, y / 10, 6.4) - 0.5) * 0.08));
  const slab = K.canvasTex(64, (x, y) => ((x % 32) < 1 || (y % 32) < 1 ? 0.6 : 0.9 + (h2(Math.floor(x / 32), Math.floor(y / 32)) - 0.5) * 0.12 + (tn(x / 9, y / 9, 7) - 0.5) * 0.06));
  const rock = K.canvasTex(64, (x, y) => 0.75 + (tn(x / 9, y / 9, 7) - 0.5) * 0.3 - (h2(Math.floor(x / 11), Math.floor(y / 17)) > 0.85 ? 0.18 : 0));
  const plank = K.canvasTex(64, (x, y) => ((y % 8) < 1 ? 0.55 : 0.88 + (h2(Math.floor(x / 24), Math.floor(y / 8)) - 0.5) * 0.2));
  const M = (b, c, o) => mat(PAL.band(b), c, o);
  MT = {
    rock: M('stone', '#2a9a8c', { map: rock }), wall: M('conc', '#3aa89a', { map: bm }), slab: M('conc', '#3aa89a', { map: slab }), plank: M('conc', '#2a9a8c', { map: plank }),
    steel: M('steel', '#1c9c8e'), steelD: M('steel', '#1a7a6e'), rail: M('steel', '#6fd8c8'), brass: M('steel', '#8ae8d8'),
    lamp: M('lamp', '#ffffff', { emissive: '#a0fcec' }), water: M('glass', '#2a9a8c'), glass: M('glass', '#7ad8c8', { emissive: '#1a5a52' }),
    paint: M('paint', '#7ad8c8'), paintD: M('paint', '#0e6a60'), voidm: M('void', '#000c0c'),
  };
}
const bx = (G, m, x0, x1, y0, y1, z0, z1, uv = 1.4) => { const o = box(x0, x1, y0, y1, z0, z1, m, { uv: [uv, uv] }); G.add(o); return o; };
const cyl = (G, m, rt, rb, h, x, y, z, o = {}) => { const me = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, o.seg ?? 18), m)); me.position.set(x, y, -z); me.rotation.set(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0); G.add(me); return me; };
const rbox = (G, m, cx, cy, cz, w, h, d, rz = 0, ry = 0) => { const me = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); me.position.set(cx, cy, -cz); me.rotation.set(0, ry, rz); G.add(me); return me; };
const ptl = (G, L, x, y, z, i, range = 9, col = 0xd0fff4) => { const pl = new THREE.PointLight(col, i, range, 1.5); pl.position.copy(V(x, y, z)); G.add(pl); L.push([pl, i, x + z]); return pl; };
const lamp = (G, x, y, z, s = 0.3) => { const l = bx(G, MT.lamp, x - s / 2, x + s / 2, y - s / 2, y + s / 2, z - s / 2, z + s / 2); l.castShadow = false; return l; };
const deck = (G, m = MT.slab) => { bx(G, m, -9, 9, -0.6, 0, -6.5, -1.5, 1.5); bx(G, MT.steel, -9, 9, -0.7, -0.3, -1.6, -1.4); };
// ---- the idea ----------------------------------------------------------------------------------------------------------

function build(G, anim, L) {
  bx(G, MT.plank, -14, 14, -0.6, 0, -1.5, 18, 1.5); bx(G, MT.wall, -14, 14, 0, 12, 18, 18.6);
  const cage = (x0, x1, y0, y1, z0, z1, t, mP, mF, doorx) => {
    for (const x of [x0, x1]) for (const z of [z0, z1]) bx(G, mP, x - t, x + t, y0, y1, z - t, z + t);
    for (const y of [y0, y1]) { bx(G, mP, x0, x1, y - t, y + t, z0 - t, z0 + t); bx(G, mP, x0, x1, y - t, y + t, z1 - t, z1 + t); bx(G, mP, x0 - t, x0 + t, y - t, y + t, z0, z1); bx(G, mP, x1 - t, x1 + t, y - t, y + t, z0, z1); }
    bx(G, mF, doorx - 0.8, doorx + 0.8, y0, y1 - 0.5, z0 - t * 0.6, z0 + t * 0.6).castShadow = false;                      // the door, front face
    bx(G, mP, doorx - 0.8, doorx - 0.7, y0, y1 - 0.5, z0 - t, z0 + t); bx(G, mP, doorx + 0.7, doorx + 0.8, y0, y1 - 0.5, z0 - t, z0 + t);
  };
  bx(G, MT.slab, -9, 9, 0, 0.7, 1, 13); cage(-8.6, 8.6, 0.7, 8.4, 1.4, 12.6, 0.14, MT.steel, MT.glass, -5.5);       // the big vitrine, door at left
  bx(G, MT.slab, -2.5, 6.5, 0.7, 1.5, 4.8, 10); cage(-2.2, 6.2, 1.5, 6.0, 5.1, 9.7, 0.12, MT.brass, MT.glass, 4.5); // the inner case, offset right and back
  bx(G, MT.wall, 0.0, 3.2, 1.5, 2.2, 6.4, 8.4);                                                                       // the plinth
  bx(G, MT.steel, 0.2, 3.0, 2.2, 2.9, 6.8, 8.0); bx(G, MT.paint, 0.8, 2.2, 2.9, 3.6, 7.0, 7.8); bx(G, MT.paintD, 1.2, 1.6, 3.6, 4.6, 7.3, 7.5); bx(G, MT.steel, 1.35, 1.45, 3.6, 5.2, 7.38, 7.42);   // the ship
  bx(G, MT.paint, -6.8, -4.2, 0.7, 1.1, 1.0, 1.6); bx(G, MT.lamp, -6.6, -4.4, 1.1, 1.2, 1.1, 1.5).castShadow = false;           // a plaque
  for (const [x, z] of [[-7, 4], [-7, 9], [7.5, 11]]) { lamp(G, x, 10, z, 0.4); ptl(G, L, x, 9.4, z, 7, 12); }
  ptl(G, L, 2.2, 5.4, 7.2, 6, 5, 0xf0fff8);
}

const worlds = new Map();
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = [], L = []; scene.add(G);
  deck(G, MT.plank);
  build(G, anim, L);
  anim.push((t) => { for (const [pl, i0, k] of L) pl.intensity = i0 * (0.93 + 0.07 * Math.sin(t * 0.8 + k * 2.1)); });
  scene.add(new THREE.AmbientLight(0xffffff, 0.13));
  const sun = K.sun(scene, { toSun: [0.3,1,-0.5], colour: 0xe0fff8, intensity: 1.0, centre: [0, -2, 6], size: 34, depth: 50, mapSize: 2048, bias: -0.0004, normalBias: 0.03 });
  sun.shadow.radius = 2;
  scene.fog = new THREE.Fog(0x021010, 18, 46);
  const c = camera(P), cam = new THREE.PerspectiveCamera((2 * Math.atan(85 / c.f) * 180) / Math.PI, 300 / 170, 0.1, 90);
  cam.position.copy(V(...c.eye)); cam.up.copy(V(...c.up)); cam.lookAt(V(...add(c.eye, c.fwd, 10))); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  const w = { scene, cam, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p);
  w.update(fl.motion === false ? 0 : t);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.012, edge: 0.4, crease: 0.2, ao: 0.4 });
}
const RF = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10'];
SCENES['ept/t8-3t'] = {
  title: 'Extended page tables: Case inside a case (museum) (three.js sketch 8)',
  name: 'Case inside a case (museum)',
  card: "SKETCH T8 (round 10, three.js blockout, not drawn out): A museum vitrine holds a smaller lit case, set off to one side, and in that case a ship model stands on its own plinth: every door and every floor belongs to one level and the next, so to reach the ship you pass two frames that are not aligned.",
  layer: 'ept', mode: 'teal', customPal: null,
  s2: { default: 0.62 }, ramps: R,
  takes: [{"id": "T1", "name": "Offset frames", "area": "form", "refs": ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10"], "seen": "The inner case is shifted off-centre.", "rule": "Aligned frames would hide the two levels.", "apply": "Offset frames"}, {"id": "T2", "name": "Glass cages", "area": "light", "refs": ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10"], "seen": "Frames of steel then brass.", "rule": "Each level its own metal.", "apply": "Glass cages"}, {"id": "T3", "name": "Shadow cages", "area": "texture", "refs": ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10"], "seen": "Spot lamps throw the frames across the floor.", "rule": "Shadow layers over shadow.", "apply": "Shadow cages"}, {"id": "T4", "name": "Ship on a plinth", "area": "motion", "refs": ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10"], "seen": "A model at the very centre.", "rule": "What the reader wants.", "apply": "Ship on a plinth"}, {"id": "T5", "name": "Plaques", "area": "palette", "refs": ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9", "r10"], "seen": "A label at the foot.", "rule": "Museum read.", "apply": "Plaques"}],
  thumbs: [{"label": "the vitrine"}, {"label": "from the left", "ex": -8, "yaw": 20, "f": 150}, {"label": "from the right", "ex": 8, "yaw": -20, "f": 150}, {"label": "high", "ey": 10, "pitch": 32, "f": 140}],
  pick: 0, pickWhy: 'A sketch: the widest view says the idea; the others test it from the side and close.',
  landed: {"T1": "partly: a blockout, see the shots", "T2": "partly: a blockout, see the shots", "T3": "partly: a blockout, see the shots", "T4": "partly: a blockout, see the shots", "T5": "partly: a blockout, see the shots"},
  lib,
  render(F, fl, P) { return { L: { amb: 0.12, key: { dir: [0.2, -1, 0.3], i: 0.3 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
