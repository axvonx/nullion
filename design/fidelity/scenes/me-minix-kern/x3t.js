// me-minix-kern/x3t (X): the hub. Band 5, raw geology: a round cavern cut in the rock like a roundhouse, with a rail turntable in its
// stone floor and five tunnel mouths round the rim, each leading on a rail to a small lit chamber of its own (a ledger, a furnace,
// pigeonholes, lit slits, a lantern). A message is a glowing capsule on a flat car: it rolls in along one rail, the turntable
// swings it round, it rolls out along another. A pendant lamp over the hub and a lamp in each chamber are the only light. Seen from a
// ledge above the hub, a little to the left. The hub is the microkernel: it does one thing, passing messages between rooms. Needs `T3`.
{
const K = T3, { THREE, V, mat } = K;
const A0 = '#0a0500', A1 = '#582c04', A2 = '#c47210', A3 = '#ffd060';
const h2 = K.hash2, vn = K.vnoise, TAU = Math.PI * 2, DEG = Math.PI / 180;
const NQ = { cool: false, s2To: A1, s2k: 0.1, s2s: 0.9 };
const BANDS = [
  { name: 'void', ramps: [[A0, A1]], cool: false, s2k: 0, s2s: 1 },
  { name: 'rock', ramps: [[A0, A1, A2]], ...NQ }, { name: 'floor', ramps: [[A0, A1, A2, A3]], ...NQ }, { name: 'wood', ramps: [[A0, A1, A2]], ...NQ },
  { name: 'iron', ramps: [[A0, A1, A2]], ...NQ }, { name: 'brass', ramps: [[A1, A2, A3]], ...NQ },
  { name: 'lamp', ramps: [[A2, A3]], cool: false, s2k: 0, s2s: 1 }, { name: 'flame', ramps: [[A2, A3]], cool: false, s2k: 0, s2s: 1 },
];
const HUB = { x: 0, z: 27, r: 11.5, rw: 12.5, hw: 17, mouthH: 4.6, mouthW: 2.3 };    // hub centre, floor radius, rock wall radius, wall height, mouth size (half width)
const SPOKES = [-98, -49, 0, 49, 98].map((a) => a * DEG);                           // from +z, toward +x
const LEDGE_Y = 7.6;
const TUN = 13, CH = 7;                                                               // tunnel length, chamber depth
const SEQ = [[0, 3], [1, 4], [4, 0], [3, 1]];                                         // the main car: arrives on a, leaves on b
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'amber' });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  const n01 = (x, y, p) => K.tnoise(x, y, p) - 0.5;
  const flags = K.canvasTex(64, (x, y) => { const u = x & 31, v = y & 31; return u === 0 || v === 0 ? 0.55 : 0.88 + (h2(x >> 5, y >> 5) - 0.5) * 0.14 + n01(x / 12, y / 12, 5) * 0.06; });
  const rockT = K.canvasTex(64, (x, y) => ((x * 3 + y * 2) % 53 === 0 && h2(x >> 3, y >> 3) > 0.74 ? 0.5 : 0.9 + n01(x / 14, y / 14, 4) * 0.2));
  const plank = K.canvasTex(32, (x, y) => ((x & 7) === 0 ? 0.62 : 0.9 + (h2(x >> 3, 5) - 0.5) * 0.12 + n01(x / 5, y / 14, 4) * 0.06));
  MT = {
    rock: M('rock', '#965a10', { map: rockT, side: THREE.DoubleSide }), floor: M('floor', '#c88028', { map: flags }), wood: M('wood', '#c47210', { map: plank }),
    iron: M('iron', '#9a5a18', { phong: true, shininess: 18, specular: 0x30200a }), brass: M('brass', '#ffd060', { phong: true, shininess: 50, specular: 0x6a4a18 }),
    dark: M('void', A0), lamp: M('lamp', A3, { emissive: A3 }), flame: M('flame', A3, { emissive: A3 }), glow: M('lamp', A2, { emissive: '#c47210' }),
  };
  MT.rock.flatShading = true; MT.lamp.fog = false; MT.flame.fog = false;
}
const mesh = (g, m, cast = true) => { const o = K.shadowed(new THREE.Mesh(g, m)); o.castShadow = cast; return o; };
function surf(nu, nv, fn, m) {
  const pos = [], P = (i, j) => { const [x, y, z] = fn(i / nu, j / nv); return [x, y, -z]; };
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = P(i, j), b = P(i + 1, j), c = P(i, j + 1), d = P(i + 1, j + 1); pos.push(...a, ...b, ...c, ...b, ...d, ...c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); K.worldUV(g, 6, 6);
  return mesh(g, m);
}
// a point on the hub wall at angle a (from +z toward +x), height y: roughness by noise
const wallPt = (a, y) => { const dq = Math.abs(((a - Math.PI) % TAU + 3 * Math.PI) % TAU - Math.PI), kq = Math.max(0, Math.min(1, (dq - 0.6) / 0.4)), rr = HUB.rw + kq * (1.3 * (vn(a * 5 + 3, y * 0.25) - 0.5) * 2 + 0.5 * vn(a * 17, y * 0.8)), x = HUB.x + rr * Math.sin(a), z = HUB.z + rr * Math.cos(a); return [x, y, z]; };
function buildWalls(G) {
  const am = Math.atan2(HUB.mouthW + 0.5, HUB.rw);
  // above the mouths, all round
  // (the front, toward the viewer, is open above the ledge: a bay cut in the wall)
  G.add(surf(120, 4, (u, v) => wallPt(u * TAU, HUB.mouthH + (LEDGE_Y - HUB.mouthH) * v), MT.rock));
  { const a0 = Math.PI + 0.75, a1 = 3 * Math.PI - 0.75; G.add(surf(100, 8, (u, v) => wallPt(a0 + (a1 - a0) * u, LEDGE_Y + (HUB.hw - LEDGE_Y) * v), MT.rock)); }
  // between the mouths, below the lintel
  const marks = SPOKES.map((s) => s + 0).sort((a, b) => a - b), edges = [];
  for (let k = 0; k <= marks.length; k++) {
    const a0 = k === 0 ? marks[marks.length - 1] + am - TAU : marks[k - 1] + am, a1 = k === marks.length ? marks[0] - am + TAU : marks[k] - am;
    if (k === marks.length) continue;
    edges.push([a0, a1]);
  }
  edges.push([marks[marks.length - 1] + am, marks[0] - am + TAU]);
  for (const [a0, a1] of edges) G.add(surf(Math.max(2, Math.round((a1 - a0) * 8)), 3, (u, v) => wallPt(a0 + (a1 - a0) * u, HUB.mouthH * v), MT.rock));
  // roof: a rough lid, lower toward the rim
  G.add(surf(40, 40, (u, v) => { const x = -26 + 52 * u, z = HUB.z - 26 + 52 * v, r = Math.hypot(x - HUB.x, z - HUB.z); return [x, HUB.hw + 5 - 4 * Math.min(1, r / 26) + 1.5 * (vn(x * 0.2, z * 0.2) - 0.5), z]; }, MT.rock));
  // the bay: a balcony of stone jutting into the hub, with side walls and a back wall; its front face drops to the floor
  const zf = HUB.z - HUB.rw, zl = zf + 2.5, zb = zf - 9, ze = HUB.z - HUB.rw * Math.cos(0.75);
  G.add(K.box(-8.6, 8.6, LEDGE_Y - 0.5, LEDGE_Y, zb, zl, MT.rock, { uv: [3, 3] }));
  G.add(K.box(-8.6, 8.6, 0, LEDGE_Y - 0.5, zl - 1.2, zl, MT.rock, { uv: [3, 3] }));
  for (const sg of [-1, 1]) G.add(surf(6, 8, (u, v) => [sg * (8.6 + 1.2 * (vn(u * 7, v * 5) - 0.5)), LEDGE_Y + (HUB.hw + 3 - LEDGE_Y) * v, zb + (ze - zb) * u], MT.rock));
  G.add(surf(10, 8, (u, v) => [-8.6 + 17.2 * u, LEDGE_Y + (HUB.hw + 3 - LEDGE_Y) * v, zb + 0.8 * (vn(u * 8, v * 5) - 0.5)], MT.rock));
}
function buildHub(G, anim) {
  // the floor: flagged disc, a ring path, and a dark pit for the turntable
  const fl = mesh(new THREE.CylinderGeometry(HUB.r, HUB.r, 1.0, 56), MT.floor); K.worldUV(fl.geometry, 2.2, 2.2); fl.position.copy(V(HUB.x, -0.5, HUB.z)); fl.castShadow = false; G.add(fl);
  const pit = mesh(new THREE.CylinderGeometry(3.05, 3.05, 0.05, 36), MT.dark); pit.position.copy(V(HUB.x, 0.01, HUB.z)); pit.castShadow = false; G.add(pit);
  const lip = mesh(new THREE.TorusGeometry(3.1, 0.14, 6, 40), MT.iron); lip.rotation.x = Math.PI / 2; lip.position.copy(V(HUB.x, 0.04, HUB.z)); G.add(lip);
  // the turntable
  const tt = new THREE.Group(); tt.position.copy(V(HUB.x, 0, HUB.z)); G.add(tt);
  const plat = mesh(new THREE.CylinderGeometry(2.8, 2.8, 0.16, 32), MT.wood); K.worldUV(plat.geometry, 1.2, 1.2); plat.position.y = -0.04; tt.add(plat);
  for (const s of [-0.5, 0.5]) { const r = mesh(new THREE.BoxGeometry(5.6, 0.1, 0.1), MT.iron); r.position.set(0, 0.09, s); tt.add(r); }
  for (let i = -5; i <= 5; i++) { const sl = mesh(new THREE.BoxGeometry(0.2, 0.06, 1.5), MT.wood); sl.position.set(i * 0.5, 0.05, 0); tt.add(sl); }
  const post = mesh(new THREE.CylinderGeometry(0.22, 0.3, 2.6, 10), MT.brass); post.position.set(0, 1.3, 1.5); tt.add(post);
  const wheel = new THREE.Group(); wheel.position.set(0, 2.5, 1.5); tt.add(wheel);
  wheel.add(mesh(new THREE.TorusGeometry(0.75, 0.05, 5, 22), MT.brass));
  for (let k = 0; k < 6; k++) { const sp = mesh(new THREE.BoxGeometry(1.5, 0.05, 0.05), MT.brass); sp.rotation.z = (k * Math.PI) / 6; wheel.add(sp); }
  wheel.rotation.y = Math.PI / 2;
  const arm = mesh(new THREE.BoxGeometry(0.16, 0.16, 3.2), MT.iron); arm.position.set(0, 0.35, 2.2); tt.add(arm);
  const bell = mesh(new THREE.SphereGeometry(0.38, 10, 8, 0, TAU, 0, Math.PI / 2), MT.brass); bell.position.set(0, 2.6, 1.5); tt.add(bell);
  anim.tt = tt; anim.wheel = wheel;
  // the pendant lamp, hanging from the roof on a chain
  const chain = mesh(new THREE.CylinderGeometry(0.04, 0.04, 9, 4), MT.iron); chain.position.copy(V(HUB.x, 13.5, HUB.z)); G.add(chain);
  const shade = mesh(new THREE.ConeGeometry(0.9, 0.7, 12, 1, true), MT.iron); shade.material = MT.iron; shade.position.copy(V(HUB.x, 9.4, HUB.z)); G.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), MT.lamp); bulb.position.copy(V(HUB.x, 9.1, HUB.z)); G.add(bulb);
}
// one spoke: rails, a tunnel and its chamber, in a group turned to the spoke's angle (local: scene z outward from the hub centre)
function buildSpoke(G, k, anim, lights) {
  const g = new THREE.Group(); g.position.copy(V(HUB.x, 0, HUB.z)); g.rotation.y = -SPOKES[k]; G.add(g);
  const add = (m) => { g.add(m); return m; };
  const L = (x0, x1, y0, y1, z0, z1, m) => add(K.box(x0, x1, y0, y1, z0, z1, m, { uv: [2, 2] }));
  const zs = HUB.rw - 0.5, ze = HUB.rw + TUN + CH;
  // rails and sleepers, from the platform's edge to the chamber
  for (const s of [-0.5, 0.5]) L(s - 0.05, s + 0.05, 0, 0.1, 2.8, ze - 1, MT.iron);
  for (let z = 3.6; z < ze - 1; z += 0.9) L(-0.8, 0.8, 0, 0.05, z, z + 0.2, MT.wood);
  // the tunnel: floor, walls, a flat roof, timber at the mouth
  const w = HUB.mouthW, hh = HUB.mouthH;
  L(-w, w, -0.3, 0, zs, ze, MT.floor);
  for (const s of [-1, 1]) L(s > 0 ? w : -w - 1.2, s > 0 ? w + 1.2 : -w, 0, hh, zs, HUB.rw + TUN, MT.rock);
  L(-w - 1.2, w + 1.2, hh, hh + 1.3, zs, HUB.rw + TUN, MT.rock);
  for (const s of [-1, 1]) L(s * (w - 0.1) - 0.17, s * (w - 0.1) + 0.17, 0, hh, HUB.rw - 0.55, HUB.rw - 0.2, MT.wood);
  L(-w, w, hh - 0.35, hh, HUB.rw - 0.55, HUB.rw - 0.2, MT.wood);
  for (const z of [HUB.rw + 3.5, HUB.rw + 8]) { for (const s of [-1, 1]) L(s * (w - 0.3) - 0.12, s * (w - 0.3) + 0.12, 0, hh, z, z + 0.24, MT.wood); L(-w, w, hh - 0.25, hh, z, z + 0.24, MT.wood); }
  // the chamber: wider room, its own lamp and furniture, in a different amber
  const c0 = HUB.rw + TUN, c1 = c0 + CH, cw = 4.2, ch = 5.6;
  L(-cw, cw, -0.3, 0, c0, c1, MT.floor); L(-cw, cw, ch, ch + 1, c0, c1, MT.rock); L(-cw - 1, cw, 0, ch, c1, c1 + 1, MT.rock);
  L(-cw - 1, -cw, 0, ch, c0, c1 + 1, MT.rock); L(cw, cw + 1, 0, ch, c0, c1 + 1, MT.rock);
  for (const s of [-1, 1]) L(s > 0 ? w : -cw, s > 0 ? cw : -w, 0, ch, c0 - 0.3, c0, MT.rock);
  const lampAt = [c0 + 3.4, 3.4, 0.9 * (k % 2 ? 1 : -1)];
  const lp = new THREE.PointLight(0xffffff, [26, 40, 22, 30, 18][k], [10, 12, 9, 11, 9][k], 1.3); lp.position.set(lampAt[2], lampAt[1], -lampAt[0]); lp.castShadow = false; g.add(lp); lights.push(lp);
  const gl = (x0, x1, y0, y1, z0, z1, m = MT.glow) => L(x0, x1, y0, y1, z0, z1, m);
  const zc = c0 + 3.5;
  if (k === 0) { // a ledger desk: slab, a page and a lamp
    L(-1.6, 1.6, 0.8, 1.0, zc - 0.8, zc + 0.8, MT.wood); for (const x of [-1.4, 1.4]) L(x - 0.1, x + 0.1, 0, 0.8, zc - 0.6, zc + 0.6, MT.wood);
    gl(-0.8, 0.4, 1.0, 1.06, zc - 0.4, zc + 0.4, MT.lamp); const b = mesh(new THREE.SphereGeometry(0.2, 8, 6), MT.lamp); b.position.set(1.0, 1.45, -(zc + 0.2)); b.castShadow = false; g.add(b); L(0.9, 1.1, 1.0, 1.25, zc + 0.1, zc + 0.3, MT.iron);
  } else if (k === 1) { // a furnace: a block with a glowing mouth
    L(-1.6, 1.6, 0, 2.6, c1 - 2.4, c1 - 0.2, MT.iron); gl(-0.9, 0.9, 0.5, 1.4, c1 - 2.45, c1 - 2.38, MT.flame); L(-0.4, 0.4, 2.6, ch, c1 - 1.6, c1 - 0.8, MT.iron);
  } else if (k === 2) { // pigeonholes: a lattice of dark cells, a few lit
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { L(-3 + i - 0.4, -3 + i + 0.4, 0.7 + j * 0.9, 0.7 + j * 0.9 + 0.7, c1 - 0.3, c1 - 0.1, h2(i, j + k * 9) > 0.7 ? MT.glow : MT.dark); }
    L(-3.6, 3.2, 0.2, 0.7, c1 - 0.5, c1 - 0.1, MT.wood);
  } else if (k === 3) { // three lit slits in a stone wall
    for (const x of [-2, 0, 2]) gl(x - 0.12, x + 0.12, 0.8, 3.6, c1 - 0.1, c1 - 0.02, MT.lamp);
    L(-3, 3, 0, 0.6, c1 - 1.8, c1 - 0.5, MT.rock);
  } else { // a lantern on a hook above sacks
    L(-0.04, 0.04, 3.4, ch, zc, zc + 0.08, MT.iron); const b = mesh(new THREE.BoxGeometry(0.4, 0.6, 0.4), MT.lamp); b.position.set(0, 3.2, -zc); b.castShadow = false; g.add(b);
    for (const [x, z] of [[-1.2, 1.2], [-0.4, 1.5], [0.8, 1.0], [1.6, 1.6]]) { const s = mesh(new THREE.SphereGeometry(0.5, 7, 6), MT.wood); s.scale.y = 0.7; s.position.set(x, 0.35, -(c1 - z)); g.add(s); }
  }
  // the secondary cars shuttle in their tunnels
  if (k === 1 || k === 2 || k === 4) {
    const car = new THREE.Group(); g.add(car);
    car.add(mesh(new THREE.BoxGeometry(1.1, 0.16, 1.9), MT.iron)); const cap = mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.3, 10), MT.lamp); cap.rotation.x = Math.PI / 2; cap.position.y = 0.4; cap.castShadow = false; car.add(cap);
    car.children[0].position.y = 0.18; cap.position.y = 0.55;
    anim.cars.push((t) => { const u = 0.5 + 0.5 * Math.sin((t + k * 4.3) * 0.26); car.position.set(0, 0, -(8 + 14 * u)); });
  }
  return g;
}
function world(P) {
  init();
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = { cars: [] }, lights = []; scene.add(G);
  buildWalls(G); buildHub(G, anim);
  SPOKES.forEach((a, k) => buildSpoke(G, k, anim, lights));
  // the main car: rides rails, then the turntable, then rails again
  const main = new THREE.Group(); G.add(main);
  { const fb = mesh(new THREE.BoxGeometry(1.3, 0.2, 2.3), MT.iron); fb.position.y = 0.2; main.add(fb); }
  const cap = mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.6, 12), MT.lamp); cap.rotation.x = Math.PI / 2; cap.position.y = 0.7; cap.castShadow = false; main.add(cap);
  const cl = new THREE.PointLight(0xffffff, 6, 7, 1.4); cl.position.y = 1.2; main.add(cl);
  const CYC = 13, ease = (u) => u * u * (3 - 2 * u);
  const dirOf = (a) => new THREE.Vector3(Math.sin(a), 0, -Math.cos(a));
  anim.tick = (t0) => {
    const t = t0 + 3, n = Math.floor(t / CYC), u = t - n * CYC, [a, b] = SEQ[((n % 4) + 4) % 4], [, pb] = SEQ[(((n - 1) % 4) + 4) % 4];
    const A = SPOKES[a], Bq = SPOKES[b], Pq = SPOKES[pb];
    let ang, r, face;
    if (u < 5) { ang = u < 3 ? Pq + (A - Pq) * ease(u / 3) : A; r = 22 * (1 - u / 5) * (1 - u / 5 * 0.0); face = A; main.position.copy(V(HUB.x, 0.05, HUB.z).addScaledVector(dirOf(A), r)); main.rotation.y = -A; }
    else if (u < 8) { const q = ease((u - 5) / 3); ang = A + (Bq - A) * q; main.position.copy(V(HUB.x, 0.05, HUB.z)); main.rotation.y = -ang; }
    else { ang = Bq; r = 22 * ((u - 8) / 5); main.position.copy(V(HUB.x, 0.05, HUB.z).addScaledVector(dirOf(Bq), r)); main.rotation.y = -Bq; }
    anim.tt.rotation.y = -ang; anim.wheel.rotation.x = ang * 2 + t * 0.3;
  };
  const upd = (t) => { anim.tick(t); for (const c of anim.cars) c(t); lights.forEach((l, i) => { l.intensity = [26, 40, 22, 30, 18][i] * (1 + 0.06 * Math.sin(t * (2 + i * 0.7) + i)); }); };
  // the pendant lamp lights the hub and throws shadows of the post, the rails and the cars
  const pl = new THREE.PointLight(0xffd8a0, 58, 42, 1.5); pl.position.copy(V(HUB.x, 9.0, HUB.z)); pl.castShadow = true; pl.shadow.mapSize.set(512, 512); pl.shadow.bias = -0.003; pl.shadow.normalBias = 0.1; pl.shadow.camera.near = 0.6; pl.shadow.camera.far = 40; G.add(pl);
  scene.add(new THREE.AmbientLight(0xffffff, 0.04));
  scene.fog = new THREE.Fog(A0, 28, 80);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex ?? 0, ez: P.ez ?? 0, near: 0.2, far: 120 });
  return { scene, cam, update: upd };
}
const worlds = new Map();
const DEF = { vx: 150, vy: 36, f: 125, eye: 9, ex: -4, ez: HUB.z - HUB.rw + 0.95 };
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), key = JSON.stringify(p); let w = worlds.get(key); if (!w) { w = world(p); worlds.set(key, w); }
  w.update(fl.motion !== false ? t : 0);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.14, grain: 0.01, edge: 0.45, crease: 0.25, ao: 0.4 });
}
SCENES['me-minix-kern/x3t'] = {
  name: 'The hub cavern: roundhouse and tunnels (three.js)',
  title: 'ME / MINIX microkernel: the roundhouse hub, messages on rails (three.js)',
  card: 'NEW (three.js), band 5 (raw geology): a round cavern cut in the rock, a turntable at its heart and five tunnel mouths round the wall, each a rail running to a small chamber of its own, lit differently (a ledger, a furnace, pigeonholes, lit slits, a lantern). A message is a glowing capsule on a flat car: it rolls in along one rail, the turntable swings it round, it rolls out along another. Only the pendant lamp over the hub and the chamber lamps light the rock. The microkernel does one thing, pass messages between rooms. Camera: a ledge above and left of the hub, looking down at it in three-quarter view.',
  layer: 'me-minix-kern', mode: 'amber', customPal: null,
  s2: { default: 1 },
  ramps: { void: [A0, A1], rock: [A0, A1, A2], floor: [A0, A1, A2, A3], wood: [A0, A1, A2], iron: [A0, A1, A2], brass: [A1, A2, A3], lamp: [A2, A3], flame: [A2, A3] },
  takes: [
    { id: 'X1', name: 'A roundhouse cut in rock', area: 'form', refs: ['r1', 'r2', 'r5'],
      seen: 'A railway roundhouse is a ring of bays round a turntable; here the bays are tunnels cut in the cavern wall.',
      rule: 'One round floor, one turntable, spokes of rail out to separate rooms: the hub reads as the thing everything passes through.',
      apply: 'Flagged disc r 11.5, a pit and turntable at its centre, five timbered tunnel mouths on a rough rock wall, rails to chambers.' },
    { id: 'X2', name: 'Light from lamps, chamber by chamber', area: 'light', refs: ['r3', 'r6', 'r8'],
      seen: 'Underground, each working is known by its own lamp glowing from the end of a drift.',
      rule: 'The pendant lamp lights the hub; each tunnel ends in a different small light, so the rooms are told apart by what glows.',
      apply: 'A shadow-casting pendant lamp, five short-range chamber lamps with their own flicker, a small light on the moving car.' },
    { id: 'X3', name: 'Raw rock, flagged floor, timber', area: 'texture', refs: ['r4', 'r7', 'r9'],
      seen: 'Cut rock, laid flagstones and pit props read as three calm surfaces.',
      rule: 'Faceted rock walls, a flagged floor, plank sleepers and pit-prop timber, no noisy speckle.',
      apply: 'Flat-shaded displaced rock, a flagstone texture on the floor, plank textures on timber and sleepers.' },
    { id: 'X4', name: 'Four ambers, rock dark', area: 'palette', refs: ['r2', 'r10', 'r3'],
      seen: 'A lamp-lit working is brown rock and a few gold lights.',
      rule: 'Rock on the two lowest steps; gold is only lamps, brass and the message capsules.',
      apply: 'The layer\u2019s amber four, lamp and flame bands on the top two.' },
    { id: 'X5', name: 'Messages ride the rails', area: 'motion', refs: ['r1', 'r5', 'r6'],
      seen: 'A turntable swings a car from one track to another.',
      rule: 'The main motion is a capsule arriving, being turned and leaving; smaller cars shuttle in three tunnels; lamps breathe.',
      apply: 'A 13 s cycle: roll in 5 s, turn 3 s, roll out 5 s, four routes in sequence; the post\u2019s wheel turns with the platform.' },
  ],
  thumbs: [
    { label: 'from the ledge, the hub in three-quarter view', fl: [118, 146, 20, 290], pp: 45 },
    { label: 'close over the turntable', ex: 0, vx: 150, vy: -30, f: 210, fl: [100, 168, 20, 290], pp: 90 },
    { label: 'on the floor at the rim, up to the pendant lamp', ex: 0, ez: HUB.z - 10, vy: 110, f: 150, eye: 1.6, fl: [135, 168, 20, 290], pp: 60 },
    { label: 'high and wide, hanging by the roof', ex: 0, ez: HUB.z - 6, vy: 10, f: 105, eye: 15, fl: [100, 168, 20, 290], pp: 34 },
    { label: 'a tunnel mouth, its chamber lit at the end', ex: 0, ez: HUB.z + 4, vy: 100, f: 150, eye: 1.6, fl: [128, 168, 20, 120], pp: 60 },
    { label: 'low beside the post, looking up at the lamp', ex: -2, ez: HUB.z - 5, vy: 140, f: 125, eye: 0.8, fl: [150, 168, 20, 290], pp: 50 },
    { label: 'wide from the ledge', vy: 30, f: 85, fl: [100, 168, 20, 290], pp: 30 },
  ],
  pick: 0,
  pickWhy: 'It shows the whole idea in one frame: a round floor with a turntable, five rail spokes into five lit rooms, a message car mid-turn.',
  landed: {
    X1: 'yes: a round flagged floor, the turntable pit with its rails, three tunnel mouths in a rough rock wall and the pendant lamp read as a roundhouse cut in rock',
    X2: 'partly: the pendant pool and the glowing capsule read, but the chamber lamps are small glints at the tunnel ends in the picked shot',
    X3: 'yes: faceted rock, a flagstone floor and plank sleepers are three calm surfaces with no speckle',
    X4: 'partly: the amber four give a dark brown rock and gold lamps, but the floor and wall land on nearly the same step',
    X5: 'yes: the capsule rolls in, the platform turns it and it leaves on another rail; two smaller cars shuttle and the lamps breathe',
  },
  render(F, fl, P) { return { L: { amb: 0.3, key: { dir: [0, -1, 0], i: 0 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
