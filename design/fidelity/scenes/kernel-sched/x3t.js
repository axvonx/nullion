// kernel-sched/x3t: version X of the descent (owner, 2026-12-21), built standalone in three.js (three/kit.js). See the card.
{
const K = T3, { THREE, V, box, poly, mat, hash2, tnoise, canvasTex } = K;
const fr = (v) => v - Math.floor(v), cl = (v, a, b) => Math.max(a, Math.min(b, v));
const PU = SP_PAL['cga16-muted'], gr = PU.grey, wm = PU.warm, rd = PU.red, bl = PU.blue, gn = PU.green, cy = PU.cyan;
// ---- ramps: cga16-muted families. Concrete and steel are grey with a warm twin where a bulb reaches ----------------------------------
const R = {
  void: [gr[0], gr[0], gr[1]],
  conc: [gr[0], gr[1], gr[2], gr[3], gr[4], gr[5]], 'conc~w': [gr[0], gr[1], gr[2], gr[3], gr[4], gr[5], gr[6]],
  steel: [gr[0], gr[1], gr[2], gr[3], gr[4], gr[5], gr[6]], 'steel~w': [gr[0], gr[1], gr[2], gr[3], gr[4], gr[5], wm[5]],
  paint: [wm[0], wm[1], wm[2], wm[3], wm[4], wm[5]],
  signal: [rd[0], rd[1], rd[2], rd[3], rd[4]],
  ore: [gr[0], gr[1], gr[2], gr[3], gr[4], gr[5]], 'ore~w': [gr[0], gr[1], gr[2], gr[3], gr[4], gr[5], wm[4]],
  green: [gn[0], gn[1], gn[2], gn[3], gn[4]], blue: [bl[0], bl[1], bl[2], bl[3], bl[4]], cyan: [cy[0], cy[1], cy[2], cy[3], cy[4]], magenta: [PU.magenta[0], PU.magenta[1], PU.magenta[2], PU.magenta[3], PU.magenta[4]],
  rock: [gr[0], gr[1], gr[2], wm[0], gr[3], gr[4]], 'rock~w': [gr[0], gr[1], wm[0], wm[1], gr[3], gr[4], wm[3]], brass: [wm[0], wm[1], wm[2], wm[3], wm[4], wm[5]],
  lamp: [wm[3], wm[4], wm[5]], tube: [gr[4], gr[5], gr[6], cy[4]],
};
const quiet = { cool: false, s2To: '#08090c', s2k: 0.12, s2s: 0.95 };
const band2 = (n) => ({ name: n, ramps: [R[n], R[n + '~w']], ...quiet }), band1 = (n) => ({ name: n, ramps: [R[n]], ...quiet });
// ---- textures: grey multipliers; one calm step of contrast at low frequency ------------------------------------------------------------
const TEXC = {
  // board-marked concrete: boards 0.3 m tall (four to a 1.2 m tile), seams between, a tie-hole in every second panel
  boards: () => canvasTex(64, (x, y) => { const r = Math.floor(y / 16); if (y % 16 === 0) return 0.72; if (x % 32 === 16 && y % 16 === 8) return 0.6; return 0.92 + (hash2(r, Math.floor(x / 32)) - 0.5) * 0.12 + (tnoise(x / 16, y / 16, 4) - 0.5) * 0.06; }),
  slab: () => canvasTex(64, (x, y) => (x % 32 === 0 || y % 32 === 0 ? 0.68 : 0.92 + (tnoise(x / 12, y / 12, 6) - 0.5) * 0.12)),
  plate: () => canvasTex(32, (x, y) => (x % 16 === 0 || y % 16 === 0 ? 0.74 : (x % 16 === 3 || x % 16 === 13) && (y % 16 === 3 || y % 16 === 13) ? 0.62 : 0.94 + (hash2(Math.floor(x / 16), Math.floor(y / 16)) - 0.5) * 0.08)),
  tread: () => canvasTex(16, (x, y) => ((x + y) % 4 < 2 ? 0.82 : 1.0)),
  rock: () => canvasTex(64, (x, y) => 0.78 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.32 + (tnoise(x / 3, y / 3, 21) - 0.5) * 0.1),
  grid: () => canvasTex(16, (x, y) => (x % 4 === 0 || y % 4 === 0 ? 0.55 : 1.0)),
  stripe: () => canvasTex(32, (x, y) => ((x + y) % 16 < 8 ? 0.42 : 1.0)),
};
const rep = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
// ---- helpers --------------------------------------------------------------------------------------------------------------------------
function rod(a, b, r, m, segs = 6) {
  const A = V(...a), Bv = V(...b), d = Bv.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), segs);
  const mesh = K.shadowed(new THREE.Mesh(g, m)); mesh.position.copy(A).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return mesh;
}
// a plate with its own local frame: position in scene coords, rotation about z (radians, scene sense)
function placed(obj, x, y, z, rz = 0, ry = 0) { obj.position.copy(V(x, y, z)); obj.rotation.z = rz; obj.rotation.y = ry; return obj; }
// a caged work lamp on a short cable: bulb, cage ribs, a point light that stays near it
function workLamp(G, MT, x, y, z, o = {}) {
  const { colour = 0xffd49a, I = 9, dist = 15, cable = 0, shadow = false, tube = false } = o, g = new THREE.Group(); g.position.copy(V(x, y, z));
  if (tube) { const t = new THREE.Mesh(new THREE.BoxGeometry(o.len ?? 1.4, 0.08, 0.16), MT.tube); g.add(t); g.add(new THREE.Mesh(new THREE.BoxGeometry((o.len ?? 1.4) + 0.1, 0.05, 0.24), MT.steelD)); g.children[1].position.y = 0.07; }
  else {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), MT.lamp); g.add(b);
    for (const a of [0, Math.PI / 2]) { const rib = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 4, 10), MT.steelD); rib.rotation.y = a; g.add(rib); }
    const rg = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.012, 4, 10), MT.steelD); rg.rotation.x = Math.PI / 2; g.add(rg);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.1, 6), MT.steelD); cap.position.y = 0.2; g.add(cap);
  }
  const pl = new THREE.PointLight(colour, I, dist, 2); if (shadow) { pl.castShadow = true; pl.shadow.mapSize.set(512, 512); pl.shadow.bias = -0.004; pl.shadow.normalBias = 0.04; pl.shadow.camera.near = 0.2; pl.shadow.camera.far = dist; pl.shadow.radius = 2; }
  pl.position.y = -0.1; g.add(pl); G.add(g);
  if (cable > 0) G.add(rod([x, y + 0.25, z], [x, y + 0.25 + cable, z], 0.012, MT.steelD, 4));
  return { g, pl };
}
// a hand rail: posts every ~1.2 m and two rails along a polyline [[x,y,z]…]
function handrail(G, MT, pts, h = 1.05) {
  for (let k = 0; k < pts.length - 1; k++) {
    const [x0, y0, z0] = pts[k], [x1, y1, z1] = pts[k + 1], L = Math.hypot(x1 - x0, y1 - y0, z1 - z0), n = Math.max(1, Math.round(L / 1.2));
    for (let i = 0; i <= n; i++) { const u = i / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, z = z0 + (z1 - z0) * u; G.add(rod([x, y, z], [x, y + h, z], 0.025, MT.paint, 4)); }
    for (const hh of [h, h * 0.5]) G.add(rod([x0, y0 + hh, z0], [x1, y1 + hh, z1], 0.022, MT.paint, 4));
  }
}
// a rough rock face: a grid of vertices pushed out by noise (flat-shaded), spanning x0..x1, y0..y1 at z, bulging toward -z by up to `amp`
function rockFace(x0, x1, y0, y1, z, amp, m, seed = 1, nx = 14, ny = 10, front = -1) {
  const pos = [], uv = [];
  const P = (i, j) => { const u = i / nx, v = j / ny, e = (i === 0 || j === 0 || i === nx || j === ny) ? 0.5 : 1; const n = tnoise(u * 5 + seed, v * 4, 9) * 0.7 + hash2(i + seed * 7, j) * 0.3; return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * v, z + front * amp * (n - 0.35) * e]; };
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1);
    for (const q of (i + j) % 2 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]) for (const p of q) { pos.push(p[0], p[1], -p[2]); uv.push(p[0] / 2, p[1] / 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  const me = K.shadowed(new THREE.Mesh(g, m)); me.material = m; return me;
}
const camOf = (P) => {
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.pos[1], ex: P.pos[0], ez: P.pos[2], near: 0.1, far: 90 });
  const ya = (P.yaw ?? 0) * Math.PI / 180, pi = (P.pitch ?? 0) * Math.PI / 180, d = [Math.sin(ya) * Math.cos(pi), Math.sin(pi), Math.cos(ya) * Math.cos(pi)];
  cam.position.copy(V(...P.pos)); cam.lookAt(V(P.pos[0] + d[0] * 10, P.pos[1] + d[1] * 10, P.pos[2] + d[2] * 10)); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); return cam;
};
// ---- bands ---------------------------------------------------------------------------------------------------------------------------
const BANDS = [band1('void'), band2('conc'), band2('steel'), band1('paint'), band1('signal'), band1('green'), band1('blue'), band1('cyan'), band1('magenta'), band2('ore'), band1('lamp'), band1('tube')];
const TASK = [['paint', '#f4d878'], ['signal', '#d86a58'], ['green', '#6e9e63'], ['blue', '#5270af'], ['cyan', '#5ba7a9'], ['magenta', '#b074aa']];
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'cga16-muted' });
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  const T = Object.fromEntries(Object.entries(TEXC).map(([k, f]) => [k, rep(f())]));
  MT = {
    wall: M('conc', '#9a9ea4', { map: T.boards }), floor: M('conc', '#8a8e94', { map: T.slab }), beam: M('conc', '#8c9096', { map: T.boards }), pier: M('conc', '#9a9ea4', { map: T.boards }),
    plate: M('steel', '#8e949c', { map: T.plate }), steel: M('steel', '#8a9098'), steelD: M('steel', '#555a62'), tread: M('steel', '#7c828a', { map: T.tread }), hopper: M('steel', '#7c838c', { map: T.plate }),
    paint: M('paint', '#f4d878'), hazard: M('paint', '#f4d878', { map: T.stripe }), belt: M('steel', '#3c4046', { map: T.grid }),
    sigOn: M('signal', '#e05040', { emissive: '#c03020' }), sigOff: M('signal', '#602822'),
    ore: M('ore', '#b4b4b0'), oreB: M('ore', '#8a8c90'), lamp: M('lamp', '#ffe8b0', { emissive: '#ffd890' }), tube: M('tube', '#e8f0ff', { emissive: '#c8dcff' }), void: M('void', '#000000'),
    lampOn: M('lamp', '#fff0c8', { emissive: '#ffe0a0' }),
  };
  MT.task = TASK.map(([b, c]) => M(b, c)); MT.taskOn = TASK.map(([b, c]) => M(b, c, { emissive: c }));
  MT.lamp.fog = false; MT.tube.fog = false; MT.sigOn.fog = false; MT.lampOn.fog = false; MT.taskOn.forEach((m) => { m.fog = false; });
}
// ---- numbers ---------------------------------------------------------------------------------------------------------------------------
const WH = { cx: -1.0, cy: 4.5, cz: 9.5, R: 2.7, N: 6, half: 0.95, drop: 0.95 };
const STEP = 4, TURN = 1.0; // seconds per slice and per quarter... of a sixth turn
const ease = (u) => u * u * (3 - 2 * u), clamp01 = (v) => Math.max(0, Math.min(1, v));
// wheel angle (radians): dwell 3 s, then a sixth of a turn in 1 s
function wheelA(t) { const n = Math.floor(t / STEP), u = clamp01((t - n * STEP - (STEP - TURN)) / TURN); return (n + ease(u)) * (Math.PI * 2 / WH.N); }
function tipOf(t) { const tt = ((t % STEP) + STEP) % STEP; return tt < 0.4 ? ease(tt / 0.4) : tt < 2.4 ? 1 : tt < 3.0 ? 1 - ease((tt - 2.4) / 0.6) : 0; } // the car at the bottom tips for most of its dwell
const activeCar = (t) => (((-Math.floor((t + 1e-6 + 0) / STEP) % WH.N) + WH.N) % WH.N); // the car at the bottom during the dwell after step n: car index (−n mod N)
function buildHall(G) {
  const H = 10.6;
  G.add(box(-18, 18, -0.6, 0, -6, 18, MT.floor, { uv: [2, 2] }));
  G.add(box(-18, 18, 0, H, 14.6, 15.4, MT.wall, { uv: [2.4, 1.2] }));
  G.add(box(-18.4, -17.6, 0, H, -6, 18, MT.wall, { uv: [2.4, 1.2] })); G.add(box(17.6, 18.4, 0, H, -6, 18, MT.wall, { uv: [2.4, 1.2] }));
  G.add(box(-18.4, 18.4, H, H + 0.8, -6, 18, MT.beam, { uv: [2.4, 1.2] }));
  for (const z of [1.5, 6.0, 12.5]) G.add(box(-18, 18, H - 1.2, H, z - 0.5, z + 0.5, MT.beam, { uv: [2.4, 1.2] }));
  // the portal: two concrete piers and a lintel beam, the wheel hung between them on its bearings
  const px = [WH.cx - WH.R - 1.9, WH.cx + WH.R + 1.9];
  for (const x of px) G.add(box(x - 0.8, x + 0.8, 0, WH.cy + 2.6, WH.cz - 1.5, WH.cz + 1.5, MT.pier, { uv: [2.4, 1.2] }));
  G.add(box(px[0] - 0.8, px[1] + 0.8, WH.cy + 2.6, WH.cy + 3.9, WH.cz - 1.5, WH.cz + 1.5, MT.beam, { uv: [2.4, 1.2] }));
  for (const x of px) { const s = x < WH.cx ? 1 : -1, f = x + s * 0.8; G.add(box(Math.min(f, f + s * 0.5), Math.max(f, f + s * 0.5), WH.cy - 0.65, WH.cy + 0.65, WH.cz - 1.25, WH.cz + 1.25, MT.steel)); }
  // a plinth slab and a hazard border round the wheel's foot
  G.add(box(px[0] + 0.8, px[1] - 0.8, 0, 0.16, WH.cz - 2.4, WH.cz + 1.6, MT.floor, { uv: [1.2, 1.2] }));
  for (const [x0, x1, z0, z1] of [[px[0] + 0.8, px[1] - 0.8, WH.cz - 2.55, WH.cz - 2.4], [px[0] + 0.8, px[1] - 0.8, WH.cz + 1.6, WH.cz + 1.75]]) G.add(box(x0, x1, 0.16, 0.172, z0, z1, MT.hazard, { uv: [0.5, 0.5] }));
}
function buildWheel(G, anim) {
  const { cx, cy, cz, R, N, half, drop } = WH, wh = new THREE.Group(); wh.position.copy(V(cx, cy, cz)); G.add(wh);
  // two rings of 24 segments, twelve spokes each, a hub and an axle through the portal
  for (const sz of [-half, half]) {
    for (let i = 0; i < 24; i++) { const a0 = (i / 24) * Math.PI * 2, a1 = ((i + 1) / 24) * Math.PI * 2, m = (a0 + a1) / 2, len = 2 * R * Math.sin(Math.PI / 24) + 0.04;
      const seg = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(len, 0.34, 0.3), MT.steel)); seg.position.set(R * Math.sin(m), -R * Math.cos(m), sz); seg.rotation.z = m; wh.add(seg); }
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, sp = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.1, R - 0.5, 0.12), MT.steelD)); sp.position.set(Math.sin(a) * (R / 2 + 0.2), -Math.cos(a) * (R / 2 + 0.2), sz); sp.rotation.z = a; wh.add(sp); }
    const hub = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.3, 14), MT.steel)); hub.rotation.x = Math.PI / 2; hub.position.z = sz; wh.add(hub);
  }
  const ax = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 4.6, 10), MT.steelD)); ax.rotation.x = Math.PI / 2; wh.add(ax);
  // a drive gear on the front axle end
  const gear = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.16, 18), MT.steel)); gear.rotation.x = Math.PI / 2; gear.position.z = half + 0.5; wh.add(gear);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, tooth = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.16), MT.steelD); tooth.position.set(Math.sin(a) * 0.95, -Math.cos(a) * 0.95, half + 0.5); tooth.rotation.z = a; wh.add(tooth); }
  // the cars: hung from pivot pins on the rim, always upright; the one at the bottom tips toward the pit
  const cars = [];
  for (let k = 0; k < N; k++) {
    const pv = new THREE.Group(); G.add(pv);
    const body = new THREE.Group(); body.position.y = -drop; pv.add(body);
    const add = (w, h, d, x, y, z, m) => { const e = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); e.position.set(x, y, z); body.add(e); return e; };
    const W = 1.5, D = 1.5; add(W, 0.08, D, 0, -0.5, 0, MT.hopper); add(0.08, 0.95, D, -W / 2, 0, 0, MT.hopper); add(0.08, 0.95, D, W / 2, 0, 0, MT.hopper); add(W, 0.95, 0.08, 0, 0, -D / 2, MT.hopper); add(W, 0.95, 0.08, 0, 0, D / 2, MT.hopper);
    add(W + 0.1, 0.1, D + 0.1, 0, 0.5, 0, MT.steelD);
    add(W + 0.02, 0.92, 0.06, 0, 0, D / 2 + 0.03, MT.task[k]); const band = null; add(0.4, 0.26, 0.05, 0, 0.1, D / 2 + 0.07, MT.plate);
    const heap = add(W - 0.2, 0.7, D - 0.2, 0, 0.1, 0, k % 2 ? MT.ore : MT.oreB);
    for (const z of [-half, half]) { const pin = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 6), MT.steelD)); pin.rotation.x = Math.PI / 2; pin.position.set(0, 0, z); pv.add(pin); }
    const hang = [-half, half].map((z) => { const h = rod([0, 0, 0], [0, -drop + 0.5, 0], 0.05, MT.steelD, 4); h.position.set(0, -(drop - 0.5) / 2, z); pv.add(h); return h; });
    cars.push({ pv, body, heap, k });
  }
  anim.push((t) => {
    const a = wheelA(t), tip = tipOf(t);
    for (const c of cars) {
      const phi = a + (c.k * Math.PI * 2) / N, x = cx + R * Math.sin(phi), y = cy - R * Math.cos(phi);
      c.pv.position.copy(V(x, y, cz)); c.pv.rotation.z = 0;
      const deg = ((phi * 180 / Math.PI) % 360 + 360) % 360, atBottom = deg < 2 || deg > 358;
      c.body.rotation.z = atBottom ? -1.3 * tip : 0; c.body.position.set(atBottom ? 0.9 * tip * 0.5 : 0, -drop, 0);
      // loaded from the top bin over 130..200 degrees, full until the tip at the bottom, empty after
      const load = deg >= 200 || deg < 2 ? 1 : deg >= 130 ? clamp01((deg - 130) / 70) : 0, fill = atBottom ? 1 - ease(clamp01(tip * 1.6 - 0.2)) : load;
      c.heap.visible = fill > 0.03; c.heap.scale.y = Math.max(0.01, fill); c.heap.position.y = -0.4 + 0.35 * fill;
    }
    wh.rotation.z = a;
  });
  return cars;
}
// the pit under the bottom car, the belt that takes the ore away to the right, the feed chute at the top, the lamp board
function buildWorks(G, anim) {
  const { cx, cz, R, cy } = WH, by = 0.85;
  // the pit: a hole in the plinth slab with steel grating, walls of concrete
  G.add(box(cx - 1.3, cx + 1.6, 0.0, 0.17, cz - 1.0, cz + 1.0, MT.void)); G.add(box(cx - 1.1, cx + 1.4, 0.17, 0.2, cz - 0.9, cz + 0.9, MT.belt));
  // belt: a frame, rollers, a rubber belt carrying lumps off to a dark mouth in the right wall
  const bx0 = cx + 1.2, bx1 = 17.6;
  G.add(box(bx0, bx1, by - 0.45, by - 0.2, cz - 0.7, cz + 0.7, MT.steelD)); G.add(box(bx0, bx1, by - 0.2, by - 0.1, cz - 0.55, cz + 0.55, MT.belt, { uv: [0.6, 0.6] }));
  for (const z of [-0.65, 0.65]) G.add(box(bx0, bx1, by - 0.1, by + 0.18, cz + z - 0.04, cz + z + 0.04, MT.steel));
  for (let x = bx0 + 0.6; x < bx1; x += 2.2) for (const z of [-0.65, 0.65]) G.add(box(x - 0.07, x + 0.07, 0, by - 0.45, cz + z - 0.07, cz + z + 0.07, MT.steel));
  G.add(box(15.8, 17.6, 0, 3.0, cz - 1.4, cz + 1.4, MT.void));
  const lumps = []; for (let i = 0; i < 14; i++) { const m = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 0.32), i % 2 ? MT.ore : MT.oreB)); m.rotation.set(i, i * 2, 0); G.add(m); lumps.push(m); }
  anim.push((t) => lumps.forEach((m, i) => { const x = bx0 + 0.3 + ((i * 1.1 + t * 0.7) % 14.6); const on = x < 16.0; m.visible = on; m.position.copy(V(x, by - 0.02 + 0.14, cz + (((i * 7) % 5) - 2) * 0.09)); }));
  // falling lumps from the tipping car, and from the feed chute into the top car
  const fall = []; for (let i = 0; i < 5; i++) { const m = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.28), i % 2 ? MT.ore : MT.oreB)); m.visible = false; G.add(m); fall.push(m); }
  anim.push((t) => { const tt = ((t % STEP) + STEP) % STEP; fall.forEach((m, i) => { const u = (tt - 0.5 - i * 0.18) / 0.8, on = u > 0 && u < 1 && tt < 2.6; m.visible = on; if (on) m.position.copy(V(cx + 0.9 + 0.12 * i, 1.7 - u * u * 1.5, cz + (i - 2) * 0.22)); }); });
  // the feed chute: a steel trough from a bunker on the back wall down to the top of the wheel
  const top = cy + R + 0.4; G.add(box(cx - 3.5, cx + 3.5, 8.4, 10.6, 14.2, 14.7, MT.plate, { uv: [1, 1] }));
  G.add(rod([cx, top + 3.0, cz + 5.0], [cx, top + 0.3, cz + 0.25], 0.38, MT.hopper, 4));
  // the board of called levels: six lamps, one lit, each in its car's colour
  const bd = new THREE.Group(); bd.position.copy(V(cx + 8.0, 5.3, cz - 0.4)); bd.scale.setScalar(1.45); G.add(bd);
  const panel = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.5, 0.2), MT.plate)); bd.add(panel);
  const lamps = [], frames = [];
  for (let k = 0; k < WH.N; k++) {
    const fx = -1.4 + k * 0.56, fm = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.06), MT.task[k])); fm.position.set(fx, -0.2, 0.13); bd.add(fm);
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.08), MT.sigOff); l.position.set(fx, 0.35, 0.13); bd.add(l); lamps.push(l);
  }
  for (const dx of [-2.2, 2.2]) G.add(rod([cx + 8.0 + dx, 6.1, cz - 0.4], [cx + 8.0 + dx, 10.4, cz - 0.4], 0.04, MT.steelD, 4));
  anim.push((t) => { const on = activeCar(t); lamps.forEach((l, k) => { l.material = k === on ? MT.taskOn[k] : MT.sigOff; }); });
  return { bd };
}
function buildLights(G, anim) {
  const { cx, cy, cz } = WH, L = [];
  L.push(workLamp(G, MT, cx - 4.4, 8.4, cz - 2.6, { I: 26, dist: 20, cable: 1.2 }));
  L.push(workLamp(G, MT, cx + 5.4, 8.0, cz - 3.0, { I: 24, dist: 20, cable: 1.6 }));
  L.push(workLamp(G, MT, cx + 8.0, 7.3, cz - 1.6, { tube: true, colour: 0xd8e6ff, I: 30, dist: 11, cable: 3.0, len: 2.6 }));
  // the turn's pool: a lamp on a boom that always lights the bottom car
  const key = workLamp(G, MT, cx + 3.4, 3.2, cz - 3.0, { I: 50, dist: 13, shadow: true, cable: 6.0 });
  workLamp(G, MT, cx - 6.5, 5.2, cz + 2.2, { I: 16, dist: 14, cable: 4.4 });
  anim.push((t) => { key.pl.intensity = 46 * (1 + 0.025 * Math.sin(t * 1.7)); });
}
const worlds = new Map();
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildHall(G); buildWheel(G, anim); buildWorks(G, anim); buildLights(G, anim);
  scene.add(new THREE.HemisphereLight(0x3a4658, 0x0c0c10, 1.1));
  scene.fog = new THREE.Fog(0x000000, 16, 52);
  const w = { scene, cam: camOf(P), update: (t) => { for (const a of anim) a(t); } };
  if (worlds.size > 8) worlds.delete(worlds.keys().next().value);
  worlds.set(key, w); return w;
}
const shot = (P) => ({ vx: 120, vy: 80, f: 130, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p);
  w.update(fl.motion === false ? 0 : t);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.03, grain: 0, edge: 0.4, crease: 0.14, ao: 0.4 });
}
const proj = (P, x, y, z) => { const w = world(shot(P)), v = V(x, y, z).project(w.cam); return [(v.x * 0.5 + 0.5) * 300, (1 - (v.y * 0.5 + 0.5)) * 170]; };
const keepPts = () => [[WH.cx - 0.9, 0.4, WH.cz], [WH.cx + 4.0, 1.4, WH.cz]]; // the pit and the first of the belt
const THUMBS = [
  { label: 'front on: the wheel of cars, one at the pit under its lamp, the board of lamps right', pos: [1.0, 2.6, 1.0], yaw: -4, vx: 112, vy: 92, f: 118 },
  { label: 'from the gantry above and left: the cars queued round the rim', pos: [-7.5, 8.2, 2.0], pitch: -14, yaw: 14, vx: 130, vy: 80, f: 100 },
  { label: 'from the side: the wheel edge-on, cars one behind another', pos: [9.0, 3.0, 5.0], yaw: -58, vx: 150, vy: 72, f: 105 },
  { label: 'low at the pit: a car tipping, the belt taking the ore away', pos: [-0.5, 1.2, 3.0], vx: 110, vy: 56, f: 150 },
  { label: 'the board of lamps and the wheel beyond it', pos: [3.5, 3.8, 0.5], yaw: -14, vx: 232, vy: 78, f: 112 },
  { label: 'from behind the belt: the wheel and its lamp across the hall', pos: [12.5, 2.2, 2.0], yaw: -40, vx: 150, vy: 80, f: 90 },
];
const LANDED = {
  XS1: 'yes: one steel wheel with six hung cars in six colours, the one at the pit lit under its lamp; the lamp board repeats its colour.',
  XS2: 'yes: two board-marked piers, a lintel beam, steel bearing blocks and a plinth slab frame the wheel; reads as poured concrete and steel.',
  XS3: 'partly: the lamp on its cable pools on the bottom car and the piers, but the wheel itself is lit evenly by the fill and the left half of the hall is almost black.',
  XS4: 'partly: boards and tie holes on piers and walls, plate on the cars and the board; the wheel’s spokes dither thin at 300 px.',
  XS5: 'yes: everything is grey except the six car fronts and the six lamp frames in palette blue, green, cyan, magenta, red and yellow.',
  XS6: 'yes: 4 s per slice: the car at the pit swings to tip, lumps fall into the pit and ride the belt away, then the wheel steps a sixth of a turn and the board lights the next colour.',
};
SCENES['kernel-sched/x3t'] = {
  name: "Rotary tipple: one car at a time (three.js)",
  title: "Kernel, scheduler: the rotary tipple (three.js)",
  card: "BAND 3 into 4. The rotary tipple: a great steel wheel hung in a poured-concrete portal, six ore cars hung round its rim, each painted a different colour. Only one car is at the pit at a time: it sits under a lamp, tips its load into the pit, and then the whole wheel steps one sixth of a turn so the next car comes down for its short turn; the cars waiting on the left are full, the ones coming up on the right are empty and refill at a bin at the top. A board of six lamps on the right wall lights the colour of the car whose turn it is. LIGHT: caged work bulbs, one cool tube over the board, and one lamp on a cable that always pools its light on the bottom car; no sky. CAMERA: a low three-quarter view from the hall floor, wheel left of the cursor lane, board to its right. IDEA: one CPU, many tasks, short turns, round and round.",
  layer: "kernel-sched",
  mode: 'cga16-muted',
  ramps: R,
  s2: { default: 0.88, lamp: 1, tube: 1, signal: 1, void: 1, brass: 1 },
  takes: [
    { id: "XS1", name: "One wheel, six cars", area: "form", refs: ["r1", "r2", "r10"],
      seen: "The Giant Wheel (r1) is one great turning thing with people on it; the blooming-mill engine room (r2) and the shaft house (r10) put big machines in masonry halls.",
      rule: "The turn-taking is the picture: many things, one place where work happens, and everyone moves up one.",
      apply: "A wheel of 24 ring segments and 12 spokes a side, six hung cars, a pit and one lit lamp over the bottom car." },
    { id: "XS2", name: "A portal of poured concrete", area: "form", refs: ["r6", "r2"],
      seen: "Concrete piers and a lintel (r6) carry heavy machinery (r2).",
      rule: "The machine hangs in a brutalist frame: two piers, a lintel, bearing blocks.",
      apply: "Two board-marked piers, a lintel beam, steel bearing blocks, a plinth with a hazard border." },
    { id: "XS3", name: "One pool for one turn", area: "light", refs: ["r7", "r8"],
      seen: "A single bulb makes a pool (r7); the rolling mill (r8) is dark except where the work is.",
      rule: "The lit car is the running one; the rest sit in the shade.",
      apply: "A shadow-casting lamp on a cable pools on the bottom car; a bulb each side; a tube over the board." },
    { id: "XS4", name: "Board marks and plate", area: "texture", refs: ["r6", "r9"],
      seen: "Concrete shows formwork; corrugated or plate steel shows seams (r9).",
      rule: "One calm step of contrast.",
      apply: "Boards with tie holes on piers and walls; plate on the cars, the bunker and the board." },
    { id: "XS5", name: "Six painted cars in a grey hall", area: "palette", refs: ["r4", "r6"],
      seen: "The model board (r4) uses one lamp per section of track; the hall is grey.",
      rule: "Colour belongs to the tasks only: grey for everything else.",
      apply: "Six car fronts in six palette colours; the lamp board repeats each colour and lights one." },
    { id: "XS6", name: "Dwell, tip, step", area: "motion", refs: ["r1", "r2"],
      seen: "A wheel turns in steps under load.",
      rule: "4 s per slice: the car tips for 3 s, then a one-second sixth of a turn.",
      apply: "The car at the bottom swings to tip, lumps fall into the pit, the belt carries them away, the wheel steps, the lamp on the board changes colour." },
  ],
  thumbs: THUMBS,
  pick: 0,
  pickWhy: "The wheel with its coloured cars sits left of the lane in a concrete portal, the lit car at the pit reads as the one whose turn it is, and the floor in front is clear for props.",
  landed: LANDED,
  proj,
  render(F, fl, P) {
    const p = shot(P), pts = [];
    for (const [x, y, z] of keepPts()) pts.push(proj(p, x, y, z));
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]), x0 = Math.max(0, Math.min(...xs)), y0 = Math.max(0, Math.min(...ys));
    return { L: { amb: 0.4, key: { dir: [0.3, -0.6, 0.7], i: 0.3 }, points: [], haze: { pos: 0, amt: 0 } }, notes: [], keepOut: [{ x: x0, y: y0, w: Math.max(4, Math.min(300, Math.max(...xs)) - x0), h: Math.max(4, Math.min(170, Math.max(...ys)) - y0) }] };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
