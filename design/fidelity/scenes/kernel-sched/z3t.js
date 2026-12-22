// kernel-sched/z3t: version Z (round 10, Y with the clipping fixed); based on version X of the descent (owner, 2026-12-21), built standalone in three.js (three/kit.js). See the card.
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
  lamp: [wm[3], wm[4], wm[5]], glow: [gn[1], gn[2], gn[3], gn[4]], pool: [gr[0], gr[1], cy[1], cy[2], cy[3]], marble: [gr[2], gr[3], gr[4], gr[5], gr[6]], foam: [gr[3], gr[4], gr[5]], tube: [gr[4], gr[5], gr[6], cy[4]],
};
// the critters' ramps (owner, 2026-12-22: "a small critter ramp so critters keep the game's colours"): the Thread-Bot
// sprite's own colours (steel #aaaaaa and feet #555555; visors #55ffff, #55ff55, #ffff55; the antenna's #ff5555 and
// #ffff55), each dark to light; used only by critters (props3t/kernel-sched.critters.js), nothing in the set piece
const CRIT = [['#0a0a0a', '#2a2a2a', '#555555', '#808080', '#aaaaaa', '#d4d4d4'], ['#0a3a3a', '#1a7a7a', '#33bbbb', '#55ffff'],
  ['#0a3a0a', '#1a7a1a', '#33bb33', '#55ff55'], ['#4a4a10', '#aaaa33', '#ffff55'], ['#501010', '#aa3333', '#ff5555']];
const quiet = { cool: false, s2To: '#08090c', s2k: 0.12, s2s: 0.95 };
const band2 = (n) => ({ name: n, ramps: [R[n], R[n + '~w']], ...quiet }), band1 = (n) => ({ name: n, ramps: [R[n]], ...quiet });
// ---- textures: grey multipliers; one calm step of contrast at low frequency ------------------------------------------------------------
const TEXC = {
  // board-marked concrete: boards 0.3 m tall (four to a 1.2 m tile), seams between, a tie-hole in every second panel
  boards: () => canvasTex(64, (x, y) => { const r = Math.floor(y / 16); if (y % 16 === 0) return 0.72; if (x % 32 === 16 && y % 16 === 8) return 0.6; return 0.92 + (hash2(r, Math.floor(x / 32)) - 0.5) * 0.12 + (tnoise(x / 16, y / 16, 4) - 0.5) * 0.06; }),
  slab: () => canvasTex(64, (x, y) => (x % 32 === 0 || y % 32 === 0 ? 0.68 : 0.92 + (tnoise(x / 12, y / 12, 6) - 0.5) * 0.12)),
  plate: () => canvasTex(32, (x, y) => (x % 16 === 0 || y % 16 === 0 ? 0.74 : (x % 16 === 3 || x % 16 === 13) && (y % 16 === 3 || y % 16 === 13) ? 0.62 : 0.94 + (hash2(Math.floor(x / 16), Math.floor(y / 16)) - 0.5) * 0.08)),
  diamond: () => canvasTex(32, (x, y) => { const a = (x % 16) + (y % 16) < 16 ? 1 : 0, b = ((x + 8) % 16 + (y + 8) % 16) < 16 ? 1 : 0; return 0.7 + 0.22 * (a ^ b) + (hash2(Math.floor(x / 16), Math.floor(y / 16)) - 0.5) * 0.12 - (x % 16 === 0 || y % 16 === 0 ? 0.18 : 0); }),
  ribs: () => canvasTex(32, (x, y) => (x % 8 < 2 ? 0.6 : 0.94 + (tnoise(x / 6, y / 10, 4) - 0.5) * 0.1)),
  marble: () => canvasTex(64, (x, y) => 0.86 + (tnoise(x / 20 + y / 40, y / 9, 3) > 0.62 ? -0.22 : 0) + (tnoise(x / 6, y / 6, 5) - 0.5) * 0.1 - (x % 32 === 0 || y % 32 === 0 ? 0.2 : 0)),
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
  const { colour = 0x9cf5a8, I = 9, dist = 15, cable = 0, shadow = false, tube = false } = o, g = new THREE.Group(); g.position.copy(V(x, y, z));
  if (tube) { const t = new THREE.Mesh(new THREE.BoxGeometry(o.len ?? 1.4, 0.08, 0.16), MT.lampG); g.add(t); g.add(new THREE.Mesh(new THREE.BoxGeometry((o.len ?? 1.4) + 0.1, 0.05, 0.24), MT.steelD)); g.children[1].position.y = 0.07; }
  else {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), o.warm ? MT.lamp : MT.lampG); g.add(b);
    for (const a of [0, Math.PI / 2]) { const rib = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 4, 10), MT.steelD); rib.rotation.y = a; g.add(rib); }
    const rg = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.012, 4, 10), MT.steelD); rg.rotation.x = Math.PI / 2; g.add(rg);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.1, 6), MT.steelD); cap.position.y = 0.2; g.add(cap);
  }
  const pl = new THREE.PointLight(colour, I, dist, 2); if (shadow) { pl.castShadow = true; pl.shadow.mapSize.set(512, 512); pl.shadow.bias = -0.004; pl.shadow.normalBias = 0.04; pl.shadow.camera.near = 0.2; pl.shadow.camera.far = dist; pl.shadow.radius = 2; }
  pl.position.y = -0.1; g.add(pl); G.add(g);
  if (cable > 0) G.add(rod([x, y + (tube ? 0.1 : 0.25), z], [x, 10.6, z], 0.012, MT.steelD, 4)); // up to the ceiling slab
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
const BANDS = [band1('void'), band2('conc'), band2('steel'), band1('paint'), band1('signal'), band1('green'), band1('blue'), band1('cyan'), band1('magenta'), band2('ore'), band1('lamp'), band1('tube'), band1('glow'), band1('brass'), band1('marble'), band1('pool'), band1('foam'), { name: 'critter', ramp: 'paint', ramps: CRIT, ...quiet }];
const TASK = [['paint', '#f4d878'], ['signal', '#d86a58'], ['green', '#6e9e63'], ['blue', '#5270af'], ['cyan', '#5ba7a9'], ['magenta', '#b074aa']];
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'cga16-muted' });
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  const T = Object.fromEntries(Object.entries(TEXC).map(([k, f]) => [k, rep(f())]));
  MT = {
    wall: M('conc', '#9a9ea4', { map: T.boards }), floor: M('conc', '#8a8e94', { map: T.slab }), diamondF: M('steel', '#7e848c', { map: T.diamond }), ribs: M('steel', '#6c727a', { map: T.ribs }),
    glow: M('glow', '#7fe08a', { emissive: '#4fc060' }), lampG: M('glow', '#b8ffc0', { emissive: '#7ff090' }), foamM: M('foam', '#a8b8b0'), brass: M('brass', '#d8b060', { phong: true, shininess: 60 }), marble: M('marble', '#c8ccd0', { map: T.marble, phong: true, shininess: 70 }), glass: M('glow', '#9ef0b0', { emissive: '#3a9a50' }), screenBg: M('void', '#0a0e0c'),
    pool: K.water('pool', '#2f5a5c'), beam: M('conc', '#8c9096', { map: T.boards }), pier: M('conc', '#9a9ea4', { map: T.boards }),
    plate: M('steel', '#8e949c', { map: T.plate }), steel: M('steel', '#8a9098'), steelD: M('steel', '#555a62'), tread: M('steel', '#7c828a', { map: T.tread }), hopper: M('steel', '#7c838c', { map: T.plate }),
    paint: M('paint', '#f4d878'), hazard: M('paint', '#f4d878', { map: T.stripe }), belt: M('steel', '#3c4046', { map: T.grid }),
    sigOn: M('signal', '#e05040', { emissive: '#c03020' }), sigOff: M('signal', '#602822'),
    ore: M('ore', '#b4b4b0'), oreB: M('ore', '#8a8c90'), lamp: M('lamp', '#ffe8b0', { emissive: '#ffd890' }), tube: M('tube', '#e8f0ff', { emissive: '#c8dcff' }), void: M('void', '#000000'),
    lampOn: M('lamp', '#fff0c8', { emissive: '#ffe0a0' }),
    cloth: M('blue', '#26386c'),
  };
  MT.task = TASK.map(([b, c]) => M(b, c)); MT.taskOn = TASK.map(([b, c]) => M(b, c, { emissive: c }));
  MT.lamp.fog = false; MT.tube.fog = false; MT.sigOn.fog = false; MT.lampOn.fog = false; MT.glow.fog = false; MT.glass.fog = false; MT.lampG.fog = false; MT.taskOn.forEach((m) => { m.fog = false; });
}
// ---- numbers ---------------------------------------------------------------------------------------------------------------------------
const WH = { cx: -1.0, cy: 4.5, cz: 9.5, R: 2.7, N: 6, half: 1.15, drop: 0.7 };
const STEP = 4, TURN = 1.0; // seconds per slice and per quarter... of a sixth turn
const ease = (u) => u * u * (3 - 2 * u), clamp01 = (v) => Math.max(0, Math.min(1, v));
// wheel angle (radians): dwell 3 s, then a sixth of a turn in 1 s
function wheelA(t) { const n = Math.floor(t / STEP), u = clamp01((t - n * STEP - (STEP - TURN)) / TURN); return (n + ease(u)) * (Math.PI * 2 / WH.N); }
function tipOf(t) { const tt = ((t % STEP) + STEP) % STEP; return tt < 0.4 ? ease(tt / 0.4) : tt < 2.4 ? 1 : tt < 3.0 ? 1 - ease((tt - 2.4) / 0.6) : 0; } // the car at the bottom tips for most of its dwell
const activeCar = (t) => (((-Math.floor((t + 1e-6 + 0) / STEP) % WH.N) + WH.N) % WH.N); // the car at the bottom during the dwell after step n: car index (−n mod N)
function buildHall(G) {
  const H = 10.6;
  G.add(box(-18, 18, -0.6, 0, -6, 15.4, MT.floor, { uv: [2, 2] }));
  G.add(box(-17.6, 17.6, 0, H, 14.6, 15.4, MT.wall, { uv: [2.4, 1.2] }));
  G.add(box(-18.4, -17.6, 0, H, -6, 15.4, MT.wall, { uv: [2.4, 1.2] })); G.add(box(17.6, 18.4, 0, H, -6, 15.4, MT.wall, { uv: [2.4, 1.2] }));
  G.add(box(-18.4, 18.4, H, H + 0.8, -6, 15.4, MT.beam, { uv: [2.4, 1.2] }));
  for (const z of [1.5, 6.0, 12.5]) G.add(box(-17.6, 17.6, H - 1.2, H, z - 0.5, z + 0.5, MT.beam, { uv: [2.4, 1.2] }));
  // the portal: two concrete piers and a lintel beam, the wheel hung between them on its bearings
  const px = [WH.cx - WH.R - 1.9, WH.cx + WH.R + 1.9];
  for (const x of px) {
    if (x < WH.cx) { G.add(box(x - 0.8, x + 0.8, 0, WH.cy + 3.6, WH.cz - 1.5, WH.cz + 1.5, MT.pier, { uv: [2.4, 1.2] })); continue; }
    // the right pier is arched at its foot: the belt takes the ore out through it
    G.add(box(x - 0.8, x + 0.8, 1.6, WH.cy + 3.6, WH.cz - 1.5, WH.cz + 1.5, MT.pier, { uv: [2.4, 1.2] }));
    for (const [a, b] of [[WH.cz - 1.5, WH.cz - 1.0], [WH.cz + 1.0, WH.cz + 1.5]]) G.add(box(x - 0.8, x + 0.8, 0, 1.6, a, b, MT.pier, { uv: [2.4, 1.2] }));
  }
  G.add(box(px[0] - 0.8, px[1] + 0.8, WH.cy + 3.6, WH.cy + 4.8, WH.cz - 1.5, WH.cz + 1.5, MT.beam, { uv: [2.4, 1.2] })); // the lintel clears the rim, the cars' pivots and the chute
  for (const x of px) { const s = x < WH.cx ? 1 : -1, f = x + s * 0.8; G.add(box(Math.min(f, f + s * 0.3), Math.max(f, f + s * 0.3), WH.cy - 0.65, WH.cy + 0.65, WH.cz - 1.25, WH.cz + 1.25, MT.steel)); }
  // a plinth slab and a hazard border round the wheel's foot
  { // the plinth is four slabs round the pit's hole (the pit is x cx-1.3..cx+1.6, z cz-1..cz+1)
    const x0 = px[0] + 0.8, x1 = px[1] - 0.8, z0 = WH.cz - 2.4, z1 = WH.cz + 1.6, hx0 = WH.cx - 1.3, hx1 = WH.cx + 2.6, hz0 = WH.cz - 1.0, hz1 = WH.cz + 1.0;
    for (const [a, b, c, d] of [[x0, hx0, z0, z1], [hx1, x1, z0, z1], [hx0, hx1, z0, hz0], [hx0, hx1, hz1, z1]]) G.add(box(a, b, 0, 0.16, c, d, MT.marble, { uv: [1.2, 1.2] }));
  }
  for (const [x0, x1, z0, z1] of [[px[0] + 0.8, px[1] - 0.8, WH.cz - 2.55, WH.cz - 2.4], [px[0] + 0.8, px[1] - 0.8, WH.cz + 1.6, WH.cz + 1.75]]) G.add(box(x0, x1, 0.16, 0.172, z0, z1, MT.hazard, { uv: [0.5, 0.5] }));
}
// Y: diamond-plate floor lanes with glowing green token traces (the run queue), wall ribs, trace lines, a puddle, pit glow
function buildRich(G, anim, P = {}) { // P.noTokens / P.noScreen: the pick leaves out the floor tokens and the bar screen, whose slivers showed in its lower-left (owner, round 11)
  const { cx, cz } = WH;
  G.add(box(-17.6, 17.6, 0.004, 0.012, 2.0, 7.0, MT.diamondF, { uv: [3, 1.2] }));
  for (const x of [-2.2, 2.2, 6.5, 10, 13.5]) G.add(box(x - 0.1, x + 0.1, 0, 0.5, 14.0, 14.5, MT.steelD)); // clear of the screen, the banners and the ribs
  for (let x = -17; x < 17.5; x += 1.5) G.add(box(x, x + 0.45, 0.3, 9.6, 14.5, 14.6, MT.ribs, { uv: [0.5, 4] }));
  for (const y of [1.6, 3.4]) G.add(box(-17.6, 17.6, y, y + 0.06, 14.46, 14.5, MT.glow));
  for (const x of [-17.5, 17.5]) for (const y of [1.6, 3.4]) for (const [z0, z1] of x < 0 ? [[-6, 14.46]] : [[-6, WH.cz - 1.4], [WH.cz + 1.4, 14.46]]) G.add(box(x - 0.1, x + 0.1, y, y + 0.06, z0, z1, MT.glow)); // the right wall's strips stop at the belt's mouth
  // lanes of green inlay in the floor, six, running to the pit; tokens ride them
  const lanes = [];
  for (let k = 0; k < 6; k++) { const z = 2.4 + k * 0.7; G.add(box(-17.4, cx - 3.4, 0.012, 0.02, z - 0.03, z + 0.03, MT.glow)); }
  for (let i = 0; i < (P.noTokens ? 0 : 18); i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.07, 0.2), MT.task[i % 6]); m.material = MT.taskOn[i % 6]; G.add(m); lanes.push(m); }
  anim.push((t) => lanes.forEach((m, i) => { const k = i % 6, x = -17 + ((i * 2.3 + t * (0.8 + k * 0.1)) % 13.4); m.position.copy(V(x, 0.07, 2.4 + k * 0.7)); }));
  const w = K.waterSurface(-11.5, -6.5, 3.2, 6.6, 0.024, MT.pool, MT.foamM, { edges: 'nsew' }); G.add(w.group); anim.push((t) => w.tick(t));
  G.add(box(cx - 1.3, cx + 2.6, 0.17, 0.19, cz - 1.0, cz - 0.9, MT.glow), box(cx - 1.3, cx + 2.6, 0.17, 0.19, cz + 0.9, cz + 1.0, MT.glow));
  // neon ring behind the wheel (green), brass bearing caps, a lit screen of queue bars, cloth banners in the car colours
  const ring = new THREE.Mesh(new THREE.TorusGeometry(WH.R + 0.55, 0.07, 6, 48), MT.lampG); ring.position.copy(V(cx, WH.cy, cz + 1.3)); G.add(ring);
  const rl = new THREE.PointLight(0x70f090, 22, 9, 2); rl.position.copy(V(cx, WH.cy, cz + 2.2)); G.add(rl);
  for (const sx of [-1, 1]) { const cap = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.2, 14), MT.brass)); cap.rotation.x = Math.PI / 2; cap.position.copy(V(cx, WH.cy, cz + sx * 1.4)); G.add(cap); }
  if (!P.noScreen) G.add(box(-16.6, -10.6, 2.2, 6.2, 14.3, 14.45, MT.screenBg), box(-16.7, -10.5, 2.1, 6.3, 14.25, 14.3, MT.brass));
  const bars = []; for (let i = 0; i < (P.noScreen ? 0 : 6); i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1, 0.4, 0.05), MT.taskOn[i]); G.add(b); bars.push(b); }
  anim.push((t) => bars.forEach((b, i) => { const w = 0.6 + 4.6 * (0.5 + 0.5 * Math.sin(t * 0.9 + i * 1.7)); b.scale.x = w; b.position.copy(V(-16.2 + w / 2, 5.5 - i * 0.55, 14.2)); }));
  for (let i = 0; i < 6; i++) G.add(box(-9.6 + i * 1.1, -8.8 + i * 1.1, 3.0, 8.6, 14.38, 14.44, MT.task[i], { uv: [0.5, 2] }), box(-9.6 + i * 1.1, -8.8 + i * 1.1, 8.55, 8.65, 14.34, 14.4, MT.brass));
  const pg = new THREE.PointLight(0x70f090, 14, 7, 2); pg.position.copy(V(cx + 0.2, 0.5, cz)); G.add(pg);
  for (const x of [-8, 7]) G.add(rod([x, 10.6, 8], [x, 8.6, 8], 0.03, MT.steelD, 4));
}
function buildWheel(G, anim) {
  const { cx, cy, cz, R, N, half, drop } = WH, wh = new THREE.Group(); wh.position.copy(V(cx, cy, cz)); G.add(wh);
  // two rings of 24 segments, twelve spokes each, a hub and an axle through the portal
  for (const sz of [-half, half]) {
    for (let i = 0; i < 24; i++) { const a0 = (i / 24) * Math.PI * 2, a1 = ((i + 1) / 24) * Math.PI * 2, m = (a0 + a1) / 2, len = 2 * R * Math.sin(Math.PI / 24) + 0.04;
      const seg = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(len, 0.34, 0.3), MT.steel)); seg.position.set(R * Math.sin(m), -R * Math.cos(m), sz); seg.rotation.z = m; wh.add(seg); }
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, L = R - 0.17 - 0.62, mid = 0.62 + L / 2, sp = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.1, L, 0.12), MT.steelD)); sp.position.set(Math.sin(a) * mid, -Math.cos(a) * mid, sz); sp.rotation.z = a; wh.add(sp); } // hub face to rim's inner edge
    const hub = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.3, 14), MT.steel)); hub.rotation.x = Math.PI / 2; hub.position.z = sz; wh.add(hub);
  }
  // the axle, cut into the lengths that show (z in the wheel's frame, so +z is toward the camera): between the hubs, a stub past each bearing cap, the drive gear on the front stub
  const zcyl = (r, z0, z1, m, segs = 10) => { const c = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, z1 - z0, segs), m)); c.rotation.x = Math.PI / 2; c.position.z = (z0 + z1) / 2; wh.add(c); return c; };
  zcyl(0.3, -half + 0.15, half - 0.15, MT.steelD); zcyl(0.3, 1.5, 1.57, MT.steelD); zcyl(0.3, 1.73, 2.3, MT.steelD); zcyl(0.3, -2.3, -1.5, MT.steelD);
  zcyl(0.9, 1.57, 1.73, MT.steel, 18);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, tooth = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.16), MT.steelD); tooth.position.set(Math.sin(a) * 0.97, -Math.cos(a) * 0.97, 1.65); tooth.rotation.z = a; wh.add(tooth); }
  // the cars: hung from pivot pins on the rim, always upright; the one at the bottom tips toward the pit
  const cars = [];
  for (let k = 0; k < N; k++) {
    const pv = new THREE.Group(); G.add(pv);
    const body = new THREE.Group(); body.position.y = -drop; pv.add(body);
    const add = (w, h, d, x, y, z, m) => { const e = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); e.position.set(x, y, z); body.add(e); return e; };
    const W = 1.3, D = 1.5; add(W, 0.08, D, 0, -0.5, 0, MT.hopper); add(0.08, 0.95, D, -W / 2, 0, 0, MT.hopper); add(0.08, 0.95, D, W / 2, 0, 0, MT.hopper); add(W, 0.95, 0.08, 0, 0, -D / 2, MT.hopper); add(W, 0.95, 0.08, 0, 0, D / 2, MT.hopper);
    add(W + 0.1, 0.1, D + 0.1, 0, 0.5, 0, MT.steelD);
    add(W + 0.02, 0.92, 0.06, 0, 0, D / 2 + 0.03, MT.task[k]); add(0.4, 0.26, 0.05, 0, 0.26, D / 2 + 0.07, MT.plate);
    const heap = add(W - 0.2, 0.7, D - 0.2, 0, 0.1, 0, k % 2 ? MT.ore : MT.oreB);
    // a yoke hangs the car: an arm each side, inboard of the rings (z 0.93, ring faces at 1.0), from the rim down to the car's trunnions, which turn it
    for (const sg of [-1, 1]) { const arm = rod([0, 0, sg * 0.93], [0, -drop, sg * 0.93], 0.05, MT.steelD, 6); pv.add(arm);
      const stud = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.07, 6), MT.steelD)); stud.rotation.x = Math.PI / 2; stud.position.set(0, 0, sg * (D / 2 + 0.06 + 0.035)); body.add(stud); }
    cars.push({ pv, body, heap, k });
  }
  anim.push((t) => {
    const a = wheelA(t), tip = tipOf(t);
    for (const c of cars) {
      const phi = a + (c.k * Math.PI * 2) / N, x = cx + R * Math.sin(phi), y = cy - R * Math.cos(phi);
      c.pv.position.copy(V(x, y, cz)); c.pv.rotation.z = 0;
      const deg = ((phi * 180 / Math.PI) % 360 + 360) % 360, atBottom = deg < 2 || deg > 358;
      c.body.rotation.z = atBottom ? -1.3 * tip : 0; c.body.position.set(0, -drop, 0); // the car turns on its trunnions: nothing shifts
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
  G.add(box(cx - 1.3, cx + 2.6, 0.0, 0.17, cz - 1.0, cz + 1.0, MT.void)); G.add(box(cx - 1.1, cx + 2.4, 0.17, 0.2, cz - 0.9, cz + 0.9, MT.belt));
  // belt: a frame, rollers, a rubber belt carrying lumps off to a dark mouth in the right wall
  const bx0 = cx + 2.4, bx1 = 15.8; // the belt starts past the cars' swing (the bottom car's neighbour sweeps low over x < cx+2.3)
  G.add(box(bx0, bx1, by - 0.45, by - 0.2, cz - 0.7, cz + 0.7, MT.steelD)); G.add(box(bx0, bx1, by - 0.2, by - 0.1, cz - 0.55, cz + 0.55, MT.belt, { uv: [0.6, 0.6] }));
  for (const z of [-0.65, 0.65]) G.add(box(bx0, bx1, by - 0.1, by + 0.18, cz + z - 0.04, cz + z + 0.04, MT.steel));
  for (let x = bx0 + 0.6; x < bx1; x += 2.2) for (const z of [-0.65, 0.65]) G.add(box(x - 0.07, x + 0.07, x < cx + 3.8 ? 0.16 : 0, by - 0.45, cz + z - 0.07, cz + z + 0.07, MT.steel));
  G.add(box(15.8, 17.6, 0, 3.0, cz - 1.4, cz + 1.4, MT.void));
  const lumps = []; for (let i = 0; i < 14; i++) { const m = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 0.32), i % 2 ? MT.ore : MT.oreB)); m.rotation.set(i, i * 2, 0); G.add(m); lumps.push(m); }
  anim.push((t) => lumps.forEach((m, i) => { const x = bx0 + 0.3 + ((i * 1.0 + t * 0.7) % 14.0); const on = x < bx1 - 0.3; m.visible = on; m.position.copy(V(x, by + 0.2, cz + (((i * 7) % 5) - 2) * 0.09)); }));
  // falling lumps from the tipping car, and from the feed chute into the top car
  const fall = []; for (let i = 0; i < 5; i++) { const m = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.28), i % 2 ? MT.ore : MT.oreB)); m.visible = false; G.add(m); fall.push(m); }
  anim.push((t) => { const tt = ((t % STEP) + STEP) % STEP; fall.forEach((m, i) => { const u = (tt - 0.5 - i * 0.18) / 0.8, on = u > 0 && u < 1 && tt < 2.6; m.visible = on; if (on) m.position.copy(V(cx + 1.0 + 0.1 * i, 1.7 - u * u * 1.3, cz + (i - 2) * 0.22)); }); });
  // the feed chute: a steel trough from a bunker on the back wall down to the top of the wheel
  const top = cy + R + 0.4; G.add(box(-3.2, 3.2, 8.7, 10.6, 14.15, 14.5, MT.plate, { uv: [1, 1] }));
  G.add(rod([cx, 9.1, 14.0], [cx, 8.5, cz + 1.75], 0.38, MT.hopper, 4)); // down from the bunker to the lintel's back face, under the ceiling beam
  // the board of called levels: six lamps, one lit, each in its car's colour
  const bd = new THREE.Group(); bd.position.copy(V(cx + 8.6, 5.3, cz - 0.4)); bd.scale.setScalar(1.45); G.add(bd);
  const panel = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.5, 0.2), MT.plate)); bd.add(panel);
  const lamps = [], frames = [];
  for (let k = 0; k < WH.N; k++) {
    const fx = -1.4 + k * 0.56, fm = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.06), MT.task[k])); fm.position.set(fx, -0.2, 0.13); bd.add(fm);
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.08), MT.sigOff); l.position.set(fx, 0.35, 0.15); bd.add(l); lamps.push(l);
  }
  for (const dx of [-2.6, 2.6]) G.add(rod([cx + 8.6 + dx, 4.2, cz - 0.4], [cx + 8.6 + dx, 10.6, cz - 0.4], 0.04, MT.steelD, 4)); // posts beside the panel, not through it
  anim.push((t) => { const on = activeCar(t); lamps.forEach((l, k) => { l.material = k === on ? MT.taskOn[k] : MT.sigOff; }); });
  return { bd };
}
function buildLights(G, anim) {
  const { cx, cy, cz } = WH, L = [];
  L.push(workLamp(G, MT, cx - 4.4, 8.4, cz - 2.6, { I: 34, dist: 22, cable: 1.2 }));
  L.push(workLamp(G, MT, cx + 5.4, 8.0, cz - 2.7, { I: 32, dist: 22, cable: 1.6 }));
  L.push(workLamp(G, MT, cx + 8.0, 7.3, cz - 1.6, { tube: true, colour: 0xb8ffd0, I: 34, dist: 11, cable: 3.0, len: 2.6 }));
  // the turn's pool: a lamp on a boom that always lights the bottom car
  const key = workLamp(G, MT, cx + 3.4, 3.2, cz - 2.7, { I: 54, dist: 13, shadow: true, cable: 6.0, warm: true, colour: 0xfff0d0 });
  workLamp(G, MT, cx - 6.5, 5.2, cz + 2.2, { I: 24, dist: 14, cable: 4.4 });
  workLamp(G, MT, cx - 10, 5.0, cz - 4.3, { I: 22, dist: 14, cable: 5.0 }); workLamp(G, MT, cx + 11, 4.6, cz - 5, { I: 20, dist: 12, cable: 5.0 });
  const sun = new THREE.DirectionalLight(0xbfe8d0, 0.55); sun.position.copy(V(-9, 20, -8)); sun.target.position.copy(V(0, 0, 9)); G.add(sun, sun.target); sun.castShadow = true; sun.shadow.mapSize.set(512, 512); Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 60 }); sun.shadow.bias = -0.003; sun.shadow.normalBias = 0.05;
  anim.push((t) => { key.pl.intensity = 46 * (1 + 0.025 * Math.sin(t * 1.7)); });
}
// ---- titles (round 15): the layer's name built into the hall, letters as geometry -----------------------------------------------------
// a word rasterised from a page font at its pixel size (alpha >= half is ink), trimmed to its ink; the letters are then boxes, one per run of ink in a row
function raster(text, font, size, weight = 400) {
  const f = `${weight} ${size}px "${font}"`;
  if (!window.SP_FONTS?.includes(font) || !document.fonts.check(f)) throw new Error(`kernel-sched titles: font ${f} is not loaded`);
  const c = document.createElement('canvas'), g = c.getContext('2d'); g.font = f;
  const W = Math.ceil(g.measureText(text).width) + 8, H = Math.ceil(size * 2);
  c.width = W; c.height = H; g.font = f; g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.fillText(text, 4, Math.round(size * 1.4));
  const d = g.getImageData(0, 0, W, H).data, on = (x, y) => d[(y * W + x) * 4 + 3] >= 128;
  let x0 = W, x1 = -1, y0 = H, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (on(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < 0) throw new Error(`kernel-sched titles: "${text}" in ${f} drew no ink`);
  const runs = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (on(x, y)) { let e = x; while (e + 1 <= x1 && on(e + 1, y)) e++; runs.push([x - x0, e - x0 + 1, y - y0]); x = e; }
  return { w: x1 - x0 + 1, h: y1 - y0 + 1, runs };
}
// letters facing the camera (scene -z), centred on (cx, cy), each ink cell sx by sy metres, from z0 (front) to z1
function letters(G, Rr, cx, cy, z0, z1, sx, sy, m) {
  const L = cx - (Rr.w * sx) / 2, Tp = cy + (Rr.h * sy) / 2;
  for (const [a, b, r] of Rr.runs) G.add(box(L + a * sx, L + b * sx, Tp - (r + 1) * sy, Tp - r * sy, z0, z1, m));
  return { w: Rr.w * sx, h: Rr.h * sy };
}
const TITLE_NAME = 'Scheduler';
// round 17 (owner: font quality, not taped on, lit well): a kit mask (TK.mask) as runs of ink per row, for letters()
function maskRuns(m) {
  const runs = [];
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.bits[y * m.w + x]) { let e = x; while (e + 1 < m.w && m.bits[y * m.w + e + 1]) e++; runs.push([x, e + 1, y]); x = e; }
  return { w: m.w, h: m.h, runs };
}
const nameRuns = (designed, o = { font: 'nullion' }) => maskRuns(TK.mask(TK.cased('kernel-sched', TITLE_NAME, designed), o));
function buildTitles(G, anim) {
  const TG = {}, grp = (id) => { const g = new THREE.Group(); g.name = 'title-' + id; G.add(g); TG[id] = g; return g; };
  { // T1: a black nameboard hung under the board of lamps, its letters painted signal-box yellow in the game's title face,
    // one letter pixel to about one screen pixel, standing a little proud of the board, with a slim lamp under the lamp board's foot
    const g = grp('T1'), Rr = nameRuns('upper'), x0 = 5.0, x1 = 10.2, y0 = 3.3, y1 = 4.05, s = Math.min(0.058, 4.8 / Rr.w);
    g.add(box(x0, x1, y0, y1, 8.99, 9.11, MT.void), box(x0 - 0.06, x1 + 0.06, y1, y1 + 0.05, 8.97, 9.13, MT.steelD), box(x0 - 0.06, x1 + 0.06, y0 - 0.05, y0, 8.97, 9.13, MT.steelD));
    for (const x of [x0 - 0.06, x1]) g.add(box(x, x + 0.06, y0, y1, 8.97, 9.13, MT.steelD)); // the frame's sides
    for (const x of [5.6, 9.6]) g.add(box(x - 0.05, x + 0.05, y1 + 0.05, 4.22, 9.02, 9.08, MT.steelD)); // flat hangers up to the board's foot
    letters(g, Rr, (x0 + x1) / 2, (y0 + y1) / 2, 8.955, 8.99, s, s, MT.paint);
    g.add(box(x0 + 0.4, x1 - 0.4, 4.1, 4.18, 8.7, 8.82, MT.steelD)); // a strip lamp's hood, tucked under the lamp board's foot
    const l = new THREE.PointLight(0xffe0b0, 2.6, 3.5, 2); l.position.copy(V((x0 + x1) / 2, 4.0, 8.3)); g.add(l);
  }
  { // T2: a cast-iron plate fixed to the portal's lintel over the wheel, raised brass letters and a brass rim
    const g = grp('T2'), Rr = nameRuns('upper'), x0 = -4.7, x1 = 2.1, y0 = 7.02, y1 = 8.6, z0 = 7.86, z1 = 8.0, s = Math.min(0.062, 6.2 / Rr.w); // its foot reaches below the lintel's soffit, in front of the rim's top
    g.add(box(x0, x1, y0, y1, z0, z1, MT.steelD), box(x0 - 0.06, x1 + 0.06, y0 - 0.06, y0, z0 - 0.02, z1, MT.brass), box(x0 - 0.06, x0, y0, y1, z0 - 0.02, z1, MT.brass), box(x1, x1 + 0.06, y0, y1, z0 - 0.02, z1, MT.brass));
    letters(g, Rr, (x0 + x1) / 2, y0 + 0.36, z0 - 0.04, z0, s, s, MT.brass);
    for (const x of [x0 + 0.5, x1 - 0.5]) { g.add(box(x - 0.04, x + 0.04, y0 - 0.3, y0 - 0.06, z0 - 0.04, z0, MT.steelD), box(x - 0.04, x + 0.04, y0 - 0.34, y0 - 0.26, z0 - 0.5, z0, MT.steelD), box(x - 0.12, x + 0.12, y0 - 0.38, y0 - 0.26, z0 - 0.62, z0 - 0.42, MT.steelD)); } // two small lamps on brackets under the plate, shining up at it
    const l = new THREE.PointLight(0xffd8a0, 3, 4, 2); l.position.copy(V((x0 + x1) / 2, y0 - 0.4, z0 - 0.8)); g.add(l);
  }
  { // T3: green neon tube letters on standoffs in front of the back wall's ribs, between its two lit strips, in the game's title face
    const g = grp('T3'), Rr = nameRuns('as'), s = Math.min(0.12, 8.0 / Rr.w), cx = 11.9, cy = 2.5;
    const sz = letters(g, Rr, cx, cy, 14.32, 14.38, s, s, MT.lampG);
    g.add(box(cx - sz.w / 2 - 0.2, cx + sz.w / 2 + 0.2, cy - 0.05, cy + 0.05, 14.38, 14.5, MT.steelD)); // the rail the tubes stand off from
    const pl = new THREE.PointLight(0x70f090, 5, 4, 2); pl.position.copy(V(cx, cy, 13.6)); g.add(pl);
  }
  { // T4: a cloth banner hung on cords from the far ceiling beam, felt letters stitched on in the game's title face
    const g = grp('T4'), Rr = nameRuns('upper'), x0 = 6.0, x1 = 15.0, y0 = 8.0, y1 = 9.25, z = 11.96, s = Math.min(0.085, 8.2 / Rr.w);
    g.add(box(x0, x1, y0, y1, z, z + 0.04, MT.cloth), box(x0 - 0.1, x1 + 0.1, y1 - 0.06, y1 + 0.02, z - 0.02, z + 0.06, MT.steelD));
    for (const x of [x0 + 0.3, x1 - 0.3]) g.add(rod([x, y1 + 0.02, z + 0.02], [x, 9.4, z + 0.02], 0.015, MT.steelD, 4)); // cords up to the beam's soffit
    letters(g, Rr, (x0 + x1) / 2, (y0 + y1) / 2 - 0.03, z - 0.02, z, s, s, MT.paint);
  }
  anim.push(() => {
    const cur = window.SP_TITLE?.['kernel-sched'] ?? 'T1';
    if (!TG[cur]) throw new Error(`kernel-sched titles: no title ${cur}`);
    for (const [id, g] of Object.entries(TG)) g.visible = id === cur;
  });
}
const worlds = new Map();
TK.onCase('kernel-sched', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildHall(G); buildRich(G, anim, P); buildWheel(G, anim); buildWorks(G, anim); buildLights(G, anim); buildTitles(G, anim);
  scene.add(new THREE.HemisphereLight(0x4a6a60, 0x101614, 1.7));
  scene.fog = new THREE.Fog(0x050a08, 18, 56);
  const w = { scene, cam: camOf(P), update: (t) => { for (const a of anim) a(t); } };
  if (worlds.size > 8) worlds.delete(worlds.keys().next().value);
  worlds.set(key, w); return w;
}
const shot = (P) => ({ vx: 120, vy: 80, f: 130, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p);
  w.update(fl.motion === false ? 0 : t);
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('kernel-sched/z3t', w.scene, w.cam, fl.motion === false ? 0 : t, { K, PAL, R: { ...R, critter: CRIT[0] } }); } // the props page: the critters
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.03, grain: 0, edge: 0.4, crease: 0.14, ao: 0.4 });
}
const proj = (P, x, y, z) => { const w = world(shot(P)), v = V(x, y, z).project(w.cam); return [(v.x * 0.5 + 0.5) * 300, (1 - (v.y * 0.5 + 0.5)) * 170]; };
const keepPts = () => [[WH.cx - 0.9, 0.4, WH.cz], [WH.cx + 4.0, 1.4, WH.cz]]; // the pit and the first of the belt
const THUMBS = [
  { label: 'front on: the wheel of cars, one at the pit under its lamp, the board of lamps right', pos: [1.0, 2.6, 1.0], yaw: -4, vx: 112, vy: 92, f: 118, noTokens: true, noScreen: true },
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
  XS7: 'yes: no part of the wheel, the cars, the belt or the hall passes through another in any pose of the turn.',
  XS6: 'yes: 4 s per slice: the car at the pit swings to tip, lumps fall into the pit and ride the belt away, then the wheel steps a sixth of a turn and the board lights the next colour.',
};
SCENES['kernel-sched/z3t'] = {
  name: "Rotary tipple, no clipping (three.js)",
  title: "Kernel, scheduler: the rotary tipple, Z (three.js)",
  card: "Round 11, in place (owner: the random little things in the lower left, remove them): the picked shot now leaves out the coloured tokens that ride the floor lanes and the queue-bar screen whose brown sliver and coloured bars showed at its left edge; the other shots keep both. Z of the rotary tipple: Y with every place geometry passed through other geometry fixed (owner: \"solid, nice, just some clipping issues\"): the rim and the cars' pivots no longer cut the lintel (raised), the cars hang on a yoke inboard of the rings and turn on trunnions, so they clear the rings, the piers' bearing blocks and the pit grating through the whole turn, the belt starts past the cars' swing and leaves through an arch in the right pier, the axle, hubs, caps and gear are separate slices, the chute, board posts, lamp cables and wall strips stop at what they meet. Same look as Y. Y: charcoal hall with GREEN lamps, six car colours; diamond-plate floor lanes with glowing green token traces running to the pit (run queue), wall ribs and trace lines, a wet puddle that mirrors the lamps, a shadow-casting key and a directional fill, brighter and more readable than X. Round 15, titles: the layer's name is built into the hall in four variants (a nameboard under the lamp board, a cast plate on the portal, green neon on the back wall, a banner from the far beam); the recommended nameboard is shown by default. Titles revised in round 17: every variant in the game's title face, finer, with lamps on the nameboard and the plate.",
  layer: "kernel-sched",
  titleCase: true,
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
    { id: "XS7", name: "Nothing passes through anything", area: "form", refs: ["r1", "r2"],
      seen: "A real wheel keeps its buckets clear of its own rim and its frame (r1); the hung car turns on trunnions in a yoke (r2).",
      rule: "Every hung thing needs its own room through the whole turn: arms outside the rings, a lintel above the rim, a belt that starts after the swing.",
      apply: "The lintel and piers are raised, the car is narrower and hangs on a yoke, the belt begins past the swing and runs through an arch." },
    { id: "XS6", name: "Dwell, tip, step", area: "motion", refs: ["r1", "r2"],
      seen: "A wheel turns in steps under load.",
      rule: "4 s per slice: the car tips for 3 s, then a one-second sixth of a turn.",
      apply: "The car at the bottom swings to tip, lumps fall into the pit, the belt carries them away, the wheel steps, the lamp on the board changes colour." },
  ],
  titles: [
    { id: 'T1', name: 'Nameboard under the lamp board', how: 'Round 17: yellow letters in the game’s own title face, painted standing a little proud of a black board in an iron frame hung under the board of lamps, with a strip lamp tucked over it, like a signal box nameboard.', rec: true, why: 'It names the board that calls each turn, sits on dark wall right of the lane with nothing passing in front, and the letters are now fine and crisp at full size.' },
    { id: 'T2', name: 'Cast plate on the portal', how: 'Round 17: raised brass letters in the game’s own title face on a cast-iron plate fixed to the lintel over the wheel, lit from two small lamps under it, like a winding engine maker’s plate.' },
    { id: 'T3', name: 'Green neon on the back wall', how: 'Round 17: green neon tube letters in the game’s own title face on a rail in front of the back wall, low between its two lit strips, like a works sign.' },
    { id: 'T4', name: 'Banner from the far beam', how: 'Round 17: felt letters in the game’s own title face stitched on a dark blue cloth banner hung on cords from the far ceiling beam, like a union or works banner.' },
  ],
  thumbs: THUMBS,
  pick: 0,
  pickWhy: "The wheel with its coloured cars sits left of the lane in a concrete portal, the lit car at the pit reads as the one whose turn it is, and the floor in front is clear for props.",
  landed: LANDED,
  // z3t: found by a script that moves the scene through 20 s and tests every pair of boxes, cylinders and spheres for overlap (static pairs at t=0, anything that moves at 34 times across the turn)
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
