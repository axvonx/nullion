// kernel-block/z4-3t: round 11: Z with the rock paths re-baked so nothing floats above the skip or passes through the hopper, chutes or spout (bounding spheres per lump, a heap-height landing, rocks sized to their chute), a wider hopper, and a bake-time clearance audit. kernel-block/z3t: version Z (round 10, Y with more colour and the rocks moving from a baked simulation). Y was: version Y (round 9, X made richer: copper and warm brown key). Version X of the descent (owner, 2026-12-21), built standalone in three.js (three/kit.js). See the card.
{
const K = T3, { THREE, V, box, poly, mat, hash2, tnoise, canvasTex } = K;
const fr = (v) => v - Math.floor(v), cl = (v, a, b) => Math.max(a, Math.min(b, v));
const PU = SP_PAL['cga16-muted'], gr = PU.grey, wm = PU.warm, rd = PU.red, bl = PU.blue, gn = PU.green, cy = PU.cyan;
// ---- ramps: cga16-muted families. Concrete and steel are grey with a warm twin where a bulb reaches ----------------------------------
const R = {
  void: [gr[0], gr[0], gr[1]],
  conc: [gr[0], wm[0], rd[1], wm[1], rd[2], wm[2]], 'conc~w': [gr[0], wm[0], rd[1], wm[1], rd[2], wm[2], rd[3], wm[3]],
  steel: [wm[0], rd[1], wm[1], rd[2], wm[2], rd[3], wm[3]], 'steel~w': [wm[0], rd[1], wm[1], rd[2], wm[2], rd[3], wm[3], wm[4], wm[5]],
  patina: [cy[0], cy[1], gn[1], cy[2], gn[2], cy[3]], wet: [gr[0], wm[0], rd[0], wm[1], rd[2], wm[3]],
  paint: [wm[1], wm[2], wm[3], wm[4], wm[5]],
  signal: [rd[0], rd[1], rd[2], rd[3], rd[4]],
  ore: [gr[0], wm[0], wm[1], rd[2], wm[2], rd[3]], 'ore~w': [gr[0], wm[0], wm[1], rd[2], wm[2], rd[3], wm[3], wm[4]],
  green: [gn[0], gn[1], gn[2], gn[3], gn[4]], blue: [bl[0], bl[1], bl[2], bl[3], bl[4]], cyan: [cy[0], cy[1], cy[2], cy[3], cy[4]], magenta: [PU.magenta[0], PU.magenta[1], PU.magenta[2], PU.magenta[3], PU.magenta[4]],
  rock: [gr[0], gr[1], gr[2], wm[0], gr[3], gr[4]], 'rock~w': [gr[0], gr[1], wm[0], wm[1], gr[3], gr[4], wm[3]], brass: [wm[0], wm[1], wm[2], wm[3], wm[4], wm[5]],
  lamp: [wm[3], wm[4], wm[5]], tube: [wm[3], wm[4], wm[5], gr[6]],
};
const quiet = { cool: false, s2To: '#08090c', s2k: 0.12, s2s: 0.95 };
const band2 = (n) => ({ name: n, ramps: [R[n], R[n + '~w']], ...quiet }), band1 = (n) => ({ name: n, ramps: [R[n]], ...quiet });
// ---- textures: grey multipliers; one calm step of contrast at low frequency ------------------------------------------------------------
const TEXC = {
  // board-marked concrete: boards 0.3 m tall (four to a 1.2 m tile), seams between, a tie-hole in every second panel
  boards: () => canvasTex(64, (x, y) => { const r = Math.floor(y / 16); if (y % 16 === 0) return 0.72; if (x % 32 === 16 && y % 16 === 8) return 0.6; return 0.92 + (hash2(r, Math.floor(x / 32)) - 0.5) * 0.12 + (tnoise(x / 16, y / 16, 4) - 0.5) * 0.06; }),
  // running-bond brick, 0.3 m courses: mortar lines, every second course offset, per-brick tone
  bricks: () => canvasTex(64, (x, y) => { const r = Math.floor(y / 8), xx = (x + (r % 2) * 8) % 16; if (y % 8 === 0 || xx === 0) return 0.6; return 0.9 + (hash2(Math.floor((x + (r % 2) * 8) / 16), r) - 0.5) * 0.26 + (tnoise(x / 6, y / 6, 3) - 0.5) * 0.08; }),
  // flagstone floor: irregular slabs with seams and wear
  flag: () => canvasTex(64, (x, y) => { const a = Math.floor(x / 21 + (Math.floor(y / 32) % 2) * 0.5), b = Math.floor(y / 32); if (x % 21 === 0 || y % 32 === 0) return 0.6; return 0.88 + (hash2(a, b) - 0.5) * 0.24 + (tnoise(x / 9, y / 9, 5) - 0.5) * 0.14; }),
  tile: () => canvasTex(32, (x, y) => (x % 8 === 0 || y % 8 === 0 ? 0.55 : 0.95 + (hash2(Math.floor(x / 8), Math.floor(y / 8)) - 0.5) * 0.2 + (x % 8 < 3 && y % 8 < 3 ? 0.12 : 0))),
  cloth: () => canvasTex(16, (x, y) => ((x + (y % 2)) % 2 ? 0.8 : 1.0) * (y % 8 < 1 ? 0.7 : 1)),
  rivet: () => canvasTex(32, (x, y) => ((x % 8 === 4 && y % 8 === 4) ? 1.25 : (y % 16 === 0 ? 0.7 : 0.9 + (tnoise(x / 6, y / 6, 2) - 0.5) * 0.2))),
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
  const pl = new THREE.PointLight(colour, I * 1.7, dist, 2); if (shadow) { pl.castShadow = true; pl.shadow.mapSize.set(512, 512); pl.shadow.bias = -0.004; pl.shadow.normalBias = 0.04; pl.shadow.camera.near = 0.2; pl.shadow.camera.far = dist; pl.shadow.radius = 2; }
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
// ---- bands --------------------------------------------------------------------------------------------------------------------------------
const BANDS = [band1('void'), band2('conc'), band2('steel'), band1('paint'), band1('signal'), band2('ore'), band1('lamp'), band1('tube'), band1('patina'), band1('wet'), band1('blue'), band1('cyan'), band1('magenta'), band1('rock')];
// props page only in effect: the critters' own band (the Syscall Clerk's cyan, brass and grey; the courier's magenta, pale and red),
// used by nothing in the set piece
const CRIT_RAMPS = (() => { const p = SP_PAL['cga16-muted']; return [p.cyan.slice(), p.warm.slice(2), p.grey.slice(2, 6), [p.grey[0], p.grey[1]], p.magenta.slice(), [p.warm[4], p.warm[5], p.grey[6]], p.red.slice(1), p.blue.slice()]; })(); // blue: the courier's coat here
R.critter = CRIT_RAMPS.flat(); BANDS.push({ name: 'critter', ramp: 'steel', ramps: CRIT_RAMPS, cool: false }); // ramp: the material id the grade sees
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'cga16-muted' });
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  const T = Object.fromEntries(Object.entries(TEXC).map(([k, f]) => [k, rep(f())]));
  MT = {
    wall: M('conc', '#a07a64', { map: T.bricks }), floor: M('conc', '#8a6a58', { map: T.flag }), beam: M('conc', '#8a6a58', { map: T.boards }), pier: M('conc', '#946e5a', { map: T.boards }),
    plate: M('steel', '#c08058', { map: T.rivet }), steel: M('steel', '#b87a52'), steelD: M('steel', '#5a3a2c'), tread: M('steel', '#a06a48', { map: T.tread }), copper: M('steel', '#d8905c', { phong: true, shininess: 70, specular: 0xffc9a0 }), patina: M('patina', '#5aa090'), pool: K.water(B('wet'), '#6a4a3c', { shine: 110, dark: 0.55 }), poolEdge: M('wet', '#9a6a48'),
    hopper: M('steel', '#a86e4c', { map: T.rivet, phong: true, shininess: 40, specular: 0x886655 }), paint: M('paint', '#f4d878'), hazard: M('paint', '#f4d878', { map: T.stripe }), rope: M('steel', '#4a3028'),
    sigOn: M('signal', '#e05040', { emissive: '#c03020' }), sigOff: M('signal', '#602822'), ore: M('ore', '#c08a60'), oreB: M('ore', '#8a5a44'), marble: M('conc', '#f0dcc8', { map: T.slab, phong: true, shininess: 90, specular: 0xffeedd }), brass: M('paint', '#f0c060', { phong: true, shininess: 80, specular: 0xffe0a0 }), glass: M('tube', '#9ac8c0', { phong: true, shininess: 120, specular: 0xffffff }), tile: M('patina', '#4a9088', { map: T.tile, phong: true, shininess: 100, specular: 0xaaddcc }), enamel: M('signal', '#b84838', { phong: true, shininess: 130, specular: 0xffcccc }), cloth: M('signal', '#a04030', { map: T.cloth }), screen: M('lamp', '#ffb050', { emissive: '#ff9830' }), neon: M('tube', '#ffd8a0', { emissive: '#ffb060' }), token: M('lamp', '#ffc070', { emissive: '#ff9a40' }),
    lamp: M('lamp', '#ffe8b0', { emissive: '#ffd890' }), tube: M('tube', '#e8f0ff', { emissive: '#c8dcff' }), void: M('void', '#000000'),
  };
  MT.lamp.fog = false; MT.tube.fog = false; MT.sigOn.fog = false; MT.token.fog = false; MT.screen.fog = false; MT.neon.fog = false;
  Object.assign(MT, {
    tokT: M('cyan', '#58e8d8', { emissive: '#40e8d0' }), tokM: M('magenta', '#f070e8', { emissive: '#e050e0' }),
    lampT: M('cyan', '#70f0e0', { emissive: '#50f0d8' }), lampTo: M('cyan', '#1c4a46'), lampM: M('magenta', '#f080f0', { emissive: '#e060e8' }), lampMo: M('magenta', '#3a1c40'),
    paintT: M('cyan', '#3aa898'), paintM: M('magenta', '#a04aa8'), rockG: M('rock', '#8e949c'), rockB: M('blue', '#566aa8'),
    beamB: M('blue', '#323e6c', { map: T.boards }), pierB: M('blue', '#4a5a90', { map: T.boards }), enamelB: M('blue', '#3c5cb4', { phong: true, shininess: 130, specular: 0xccddff }),
    screenT: M('cyan', '#60e8d8', { emissive: '#40e8d0' }), screenM: M('magenta', '#f070e8', { emissive: '#e050e0' }), neonT: M('cyan', '#a0fff0', { emissive: '#60f0e0' }),
  });
  for (const n of ['tokT', 'tokM', 'lampT', 'lampM', 'screenT', 'screenM', 'neonT']) MT[n].fog = false;
}
// ---- the pocket's numbers --------------------------------------------------------------------------------------------------------------
const HOP = { x: 2.4, z: 8.6, top: 4.9, bot: 3.6, half: 1.9 }; // bot 3.6 (was 2.95): the skip, which rises as it leaves, now passes under the spout instead of through it
const CH = { xs: [-8.6, -5.6, -2.6], ys: 8.0, zs: 14.1, xe: [2.4, 2.4, 2.4], ye: 5.2, ze: [7.3, 8.6, 9.9], w: 0.94, n: 11 }; // the three lanes end 1.3 m apart over the hopper (they used to end 0.8 m apart in x, so one lane's rocks fell through the next lane)
CH.k = [0, 1, 2].map((k) => { const d = [CH.xe[k] - CH.xs[k], CH.ye - CH.ys, CH.ze[k] - CH.zs], L = Math.hypot(...d); return { d, L, dir: d.map((v) => v / L) }; });
const chAt = (k, u) => [CH.xs[k] + (CH.xe[k] - CH.xs[k]) * u, CH.ys + (CH.ye - CH.ys) * u, CH.zs + (CH.ze[k] - CH.zs) * u];
const INC = { x0: 2.1, y0: 0.9, slope: 0.5, x1: 12.4, zr: [8.0, 9.2] }; INC.ang = Math.atan(INC.slope);
const incY = (x) => INC.y0 + INC.slope * (x - INC.x0);
const CYC = 18;
// lumps in chute k: slot spacing, shifted three slots at the chute's turn
function offset(k, t) { const tt = ((t - k * 4 - 1) % CYC + CYC) % CYC; return tt < 1.4 ? 3 * (0.5 - 0.5 * Math.cos(Math.PI * tt / 1.4)) : 0; }
function skipState(t) { // the skip: waits and loads for 13 s, climbs 3 s, returns 2 s
  const tt = ((t % CYC) + CYC) % CYC;
  if (tt < 13.0) return { s: 0 };
  if (tt < 16.0) { const u = (tt - 13.0) / 3.0; return { s: u * u * (3 - 2 * u) }; }
  const u = (tt - 16.0) / 2.0; return { s: 1 - u * u * (3 - 2 * u) };
}
const clamp01 = (v) => Math.max(0, Math.min(1, v));
// ---- the baked lump simulation (round 10): every lump's whole 18 s cycle is integrated once, at 240 Hz, and played back at 60 samples a second --------
// A lump slides under a gate-driven schedule: the gate lifts, the first three lumps slide off the chute's end (ramped acceleration), fall into the hopper,
// bounce off its walls, drop through the spout into the skip and sink into the heap; the rest of the queue follows on a critically damped spring and the
// next three emerge from under the hood. The state at 18 s equals the state at 0 (checked at bake time), so the loop is seamless.
const SIMFPS = 60, SUB = 4, NF = CYC * SIMFPS;
const rho = (m) => 0.85 * CLS[m % 3].s * 1.05; // a bounding sphere for each lump (the stone is 0.92 x 0.78 x 0.86 of its radius, turning)
const SKIPEND = 14.0; // the skip climbs into the incline's dark mouth (a black box from x 12.4), so the load is out of sight when it leaves it
const skipXY = (tt) => { const x = SKIPX + skipState(tt).s * (SKIPEND - SKIPX); return [x, incY(x) + 0.36]; };
const SKIPX = HOP.x + 0.45; // the skip waits 0.45 m up-slope of the spout axis: the load falls vertically but the skip floor is tilted, so the heap grows toward its high wall; this keeps the lumps in the middle of it
const CLS = [{ s: 0.34, rot: [0.3, 0.9, 0.2] }, { s: 0.44, rot: [0.9, 1.4, 0.5] }, { s: 0.38, rot: [1.5, 0.3, 0.8] }];
const T0 = (k) => 0.6 + 3.2 * k, KAPPA = 0.9, GRAV = 8.5;
const ss = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };
const lumpExt = (m) => CLS[m % 3].s * 1.9;
const chuteQ = (k) => { const d = CH.k[k].dir; return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(d[0], d[1], -d[2])); };
const lumpY = (m, v, x) => 0.03 + CLS[m % 3].s * 0.92 + 0.04 * clamp01(Math.abs(v) / 1.2) * Math.abs(Math.sin(2.2 * x));
const lumpZ = (m, k) => ((m * 5 + k) % 5 - 2) * 0.03;
let SIM = null;
function bakeChute(k) {
  const L = CH.k[k].L, gap = 0.06, xg = L - 0.8, t0 = T0(k), q = chuteQ(k), O = V(CH.xs[k], CH.ys, CH.zs), dirS = new THREE.Vector3(1, 0, 0).applyQuaternion(q);
  let nq = 0, edge = xg; for (;;) { const e = lumpExt(nq); if (edge - e - gap < 0.3) break; edge -= e + gap; nq++; }
  const xh = edge, N = nq + 3, slot = []; { let eg = xg; for (let j = 0; j < N; j++) { const e = lumpExt(j); slot.push(eg - e / 2); eg -= e + gap; } }
  const dt = 1 / (SIMFPS * SUB), W = 1.9, Z = 1.0;
  const S = []; for (let m = 0; m < N; m++) S.push({ x: slot[m], v: 0, mode: 0, ts: m < 3 ? t0 + 0.6 * m : t0 + 1.2 + 0.22 * (m - 3), tgt: m < 3 ? Infinity : slot[m - 3], rec: new Float32Array((NF + 1) * 8), wx: 0, w2: 0, p: null, vv: null, r: null, sink: 0, land: -1 });
  // the funnel: half-width of the hopper shell at height y; the lump's centre must stay inside by its own radius (checked every substep, never eased)
  const hw = (y) => (y >= HOP.top ? HOP.half : y >= HOP.bot ? 0.85 + (HOP.half - 0.85) * (y - HOP.bot) / (HOP.top - HOP.bot) : 0.85);
  const HZ = -HOP.z, HAND = HOP.bot - 0.3; // lumps leave the sleeve at HAND and join the pile in the skip (bakePile)
  const limAt = (y, p) => { // wall: the sloped shell (a sphere's centre keeps p / cos(slope) = 1.13 p from it), the vertical sleeve below it, the rim ring above it
    if (y >= HOP.top + 0.14 + p) return 9;
    if (y < HOP.bot) return Math.max(0.1, 0.82 - p);
    const k = Math.hypot(1, (HOP.half - 0.85) / (HOP.top - HOP.bot)) - 1; // the shell's slope: the centre keeps p / cos(slope) from it
    const f = y < HOP.top ? 1 + k * clamp01((y - HOP.bot) / p) : 1 + k * clamp01(1 - (y - HOP.top) / p);
    return Math.max(0.1, Math.min(hw(y) - 0.03 - p * f, y - p < HOP.bot ? 0.82 - p : 9));
  };
  let tClear = -1;
  for (let step = 0; step <= NF * SUB; step++) {
    const t = step * dt;
    for (let m = 0; m < N; m++) {
      const s = S[m], c = CLS[m % 3];
      if (s.mode === 0) {
        const g = ss((t - s.ts) / (m < 3 ? 0.5 : 0.7)); let a;
        if (m < 3) a = 1.8 * g; else a = g * W * W * (s.tgt - s.x) - 2 * Z * W * s.v;
        s.v += a * dt; s.x += s.v * dt;
        if (m >= 3 && s.x > s.tgt) { s.x = s.tgt; s.v = Math.min(s.v, 0); }
        if (m > 0) { const a0 = S[m - 1]; if (a0.mode === 0) { const lim = a0.x - lumpExt(m - 1) / 2 - lumpExt(m) / 2 - gap; if (s.x > lim) { s.x = lim; s.v = Math.min(s.v, a0.v); } } }
        if (m < 3 && s.x - lumpExt(m) / 2 > xg + 0.05 && m === 2 && tClear < 0) tClear = t;
        if (m < 3 && s.x >= L - 0.1) { // tips off the end: ballistic from here
          s.mode = 1; const loc = new THREE.Vector3(s.x, lumpY(m, s.v, s.x), lumpZ(m, k)); s.p = loc.applyQuaternion(q).add(O); s.vv = dirS.clone().multiplyScalar(s.v * 0.4);
          s.r = [c.rot[0], c.rot[1] + k * 0.7, c.rot[2] + KAPPA * s.x]; s.wx = (m % 2 ? 0.7 : -0.7); s.w2 = KAPPA * s.v;
        }
      } else if (s.mode === 1) {
        s.vv.y -= GRAV * dt; s.p.addScaledVector(s.vv, dt); s.r[0] += s.wx * dt; s.r[2] += s.w2 * dt;
        const y = s.p.y, p = rho(m), lim = limAt(y, p);
        if (lim < 9) for (const [ax, cen] of [['x', HOP.x], ['z', HZ]]) { const d = s.p[ax] - cen; if (Math.abs(d) > lim) { s.p[ax] = cen + Math.sign(d) * lim; if (s.vv[ax] * d > 0) { s.vv[ax] *= -0.3; s.wx *= 0.7; s.w2 *= -0.7; } } }
        if (y <= HAND) { s.mode = 2; s.land = t; s.hp = s.p.clone(); s.hv = s.vv.clone(); s.hr = s.r.slice(); s.hwx = s.wx; }
      }
      if (step % SUB === 0) { const fi = step / SUB, r = s.rec, o = fi * 8;
        if (s.mode === 0) { r[o] = 0; r[o + 1] = s.x; r[o + 2] = s.v; r[o + 3] = 0; r[o + 4] = c.rot[0]; r[o + 5] = c.rot[1] + k * 0.7; r[o + 6] = c.rot[2] + KAPPA * s.x; r[o + 7] = 1; }
        else if (s.mode >= 2) r[o] = 3; // from the hand-off on, bakePile writes the lump
        else { r[o] = 1; r[o + 1] = s.p.x; r[o + 2] = s.p.y; r[o + 3] = s.p.z; r[o + 4] = s.r[0]; r[o + 5] = s.r[1]; r[o + 6] = s.r[2]; r[o + 7] = 1; }
      }
    }
  }
  // loop check: the end must equal the start, shifted three slots; the exits must be done before the skip leaves
  for (let m = 3; m < N; m++) { const s = S[m]; enforce2(s.mode === 0 && Math.abs(s.x - slot[m - 3]) < 0.004 && Math.abs(s.v) < 0.01, `kernel-block/z4-3t: chute ${k} lump ${m} not at rest in its slot at 18 s (x ${s.x.toFixed(3)} want ${slot[m - 3].toFixed(3)}, v ${s.v.toFixed(3)})`); }
  for (let m = 0; m < 3; m++) enforce2(S[m].land > 0 && S[m].land < 11.8, `kernel-block/z4-3t: chute ${k} lump ${m} reaches the skip at ${S[m].land} (the pile must settle before it leaves at 13)`);
  // gate: rises before the turn, falls after lump 2 clears it
  return { k, N, nq, xh, S, q, O, t0, tc: tClear + 0.2, lands: [0, 1, 2].map((m) => S[m].land) };
}
function enforce2(c, msg) { if (!c) throw new Error(msg); }
// the pile: the nine lumps that reach the skip fall into its tilted bin and settle against each other and its walls (spheres, gravity along the incline,
// floor friction, restitution 0.2), in the skip's own frame; they ride up in it. Everything here is checked at bake time.
function bakePile(B) {
  const A = INC.ang, cA = Math.cos(A), sA = Math.sin(A), P0 = V(SKIPX, incY(SKIPX) + 0.36, HOP.z), dt = 1 / (SIMFPS * SUB);
  const FLOOR = 0.2, XB = 1.12, ZB = 0.856, gx = -GRAV * sA, gy = -GRAV * cA, MU = 0.8;
  const R = []; for (const b of B) for (let m = 0; m < 3; m++) R.push({ b, m, s: b.S[m], rr: rho(m), on: false, sleep: 0, rec: b.S[m].rec });
  for (let step = 0; step <= NF * SUB; step++) {
    const t = step * dt;
    for (const q of R) if (!q.on && t >= q.s.land) {
      const w = q.s.hp.clone().sub(P0), v = q.s.hv; q.on = true; q.e = q.s.hr.slice(); q.wx = q.s.hwx;
      q.l = new THREE.Vector3(w.x * cA + w.y * sA, -w.x * sA + w.y * cA, w.z); q.v = new THREE.Vector3(v.x * cA + v.y * sA, -v.x * sA + v.y * cA, v.z);
    }
    for (const q of R) if (q.on && t < 12.9) {
      const p = q.rr; q.v.x += gx * dt; q.v.y += gy * dt; q.l.addScaledVector(q.v, dt); q.e[0] += q.wx * dt; q.wx *= 1 - 0.5 * dt;
      let touch = false;
      if (q.l.y - p < FLOOR) { q.l.y = FLOOR + p; if (q.v.y < 0) q.v.y *= -0.2; touch = true; }
      for (const [ax, lim] of [['x', XB], ['z', ZB]]) { if (q.l[ax] - p < -lim) { q.l[ax] = -lim + p; if (q.v[ax] < 0) q.v[ax] *= -0.2; touch = true; } if (q.l[ax] + p > lim) { q.l[ax] = lim - p; if (q.v[ax] > 0) q.v[ax] *= -0.2; touch = true; } }
      q.touch = touch;
    }
    const on = R.filter((q) => q.on && t < 12.9);
    for (let i = 0; i < on.length; i++) for (let j = i + 1; j < on.length; j++) {
      const a = on[i], b = on[j], d = b.l.clone().sub(a.l), dist = d.length(), mn = a.rr + b.rr; if (dist >= mn || dist < 1e-6) continue;
      const n = d.divideScalar(dist), c = (mn - dist) / 2; a.l.addScaledVector(n, -c); b.l.addScaledVector(n, c);
      const vr = a.v.clone().sub(b.v).dot(n); if (vr > 0) { a.v.addScaledVector(n, -vr * 0.6); b.v.addScaledVector(n, vr * 0.6); }
      a.v.multiplyScalar(1 - 10 * dt); b.v.multiplyScalar(1 - 10 * dt); a.touch = b.touch = true; if (vr > 0.3) a.sleep = b.sleep = 0;
    }
    for (const q of on) if (q.touch) { // floor and contact friction: rocks resting on the 26 degree floor stay put (mu 0.8 > tan 26 degrees), rolling ones slow down
      const f = Math.max(0, 1 - 4 * dt); q.v.x *= f; q.v.z *= f; q.v.y *= f; const sp = q.v.length();
      if (sp < 0.2) { q.sleep++; if (q.sleep > 30) q.v.set(0, 0, 0); } else q.sleep = 0;
      q.e[2] -= q.v.x / q.rr * dt; q.e[0] += q.v.z / q.rr * dt;
    }
    if (step % SUB === 0) { const fi = step / SUB, o = fi * 8, tt = fi / SIMFPS;
      for (const q of R) { const r = q.rec; if (!q.on) continue; if (tt >= 16.0) { r[o] = 3; continue; }
        if (tt < q.s.land) continue; r[o] = 2; r[o + 1] = q.l.x; r[o + 2] = q.l.y; r[o + 3] = q.l.z; r[o + 4] = q.e[0]; r[o + 5] = q.e[1]; r[o + 6] = q.e[2]; r[o + 7] = 1; } }
  }
  for (const q of R) enforce2(q.v.length() < 0.05 && Math.abs(q.l.x) + q.rr <= XB + 0.02 && Math.abs(q.l.z) + q.rr <= ZB + 0.02 && q.l.y - q.rr >= FLOOR - 0.02, `kernel-block/z4-3t: lump ${q.b.k}/${q.m} is not settled inside the skip at 12.9 s (speed ${q.v.length().toFixed(3)}, at ${q.l.x.toFixed(2)}, ${q.l.y.toFixed(2)}, ${q.l.z.toFixed(2)})`);
  return B;
}
const simAll = () => SIM || (SIM = bakePile([0, 1, 2].map(bakeChute)));
const gateAt = (B, tt) => ss((tt - (B.t0 - 0.5)) / 0.5) * (1 - ss((tt - B.tc) / 0.5));
function buildHall(G) {
  const H = 9.6;
  G.add(box(-17, 17, -0.6, 0, -6, 18, MT.floor, { uv: [2, 2] }));
  G.add(box(-17, 17, 0, H, 16.6, 17.4, MT.wall, { uv: [2.4, 1.2] })); // back wall
  G.add(box(-17.4, -16.6, 0, H, -6, 18, MT.wall, { uv: [2.4, 1.2] })); G.add(box(16.6, 17.4, 0, H, -6, 18, MT.wall, { uv: [2.4, 1.2] }));
  G.add(box(-17.4, 17.4, H, H + 0.8, -6, 18, MT.beamB, { uv: [2.4, 1.2] })); // roof slab
  for (const z of [1.5, 5.2, 10.4, 14.4]) G.add(box(-17, 17, H - 1.1, H, z - 0.45, z + 0.45, MT.beamB, { uv: [2.4, 1.2] })); // downstand beams
  for (const x of [-11, -3, 5, 13]) G.add(box(x - 0.3, x + 0.3, H - 0.8, H, -6, 18, MT.beamB, { uv: [2.4, 1.2] })); // cross ribs
  // the bunker against the back wall: concrete with a steel-clad front and three throats over the chutes
  G.add(box(-12, -0.8, 6.3, H, 14.5, 16.6, MT.pier, { uv: [2.4, 1.2] }));
  G.add(box(-12, -0.8, 6.3, H, 14.2, 14.5, MT.plate, { uv: [1, 1] }));
  G.add(box(-12, -0.8, 6.15, 6.3, 14.1, 14.6, MT.hazard, { uv: [1, 1] }));
  for (let k = 0; k < 3; k++) G.add(box(CH.xs[k] - 0.75, CH.xs[k] + 0.75, CH.ys - 0.5, CH.ys + 0.7, 14.0, 14.25, [MT.paintT, MT.paint, MT.paintM][k]));
  // the mouth of the skip incline, right: a dark tunnel in a concrete frame
  G.add(box(12.4, 16.6, 5.2, 9.0, 6.9, 11.1, MT.void));
  G.add(box(12.4, 16.6, 9.0, 9.6, 6.7, 11.3, MT.beam, { uv: [2.4, 1.2] })); G.add(box(12.2, 16.6, 4.9, 5.2, 6.7, 11.3, MT.beam, { uv: [2.4, 1.2] }));
  G.add(box(12.2, 12.9, 5.2, 9.0, 6.7, 6.9, MT.beam, { uv: [2.4, 1.2] })); G.add(box(12.2, 12.9, 5.2, 9.0, 11.1, 11.3, MT.beam, { uv: [2.4, 1.2] }));
  G.add(box(12.2, 16.6, 0, 4.9, 6.7, 11.3, MT.pier, { uv: [2.4, 1.2] }));
}
function buildGantry(G) {
  // the gantry: a concrete-framed landing across the front of the hall, steel tread, a rail at its edge, concrete columns to the floor
  G.add(box(-17, 17, 5.55, 5.85, -4, 0.9, MT.beam, { uv: [2.4, 1.2] }));
  G.add(box(-17, 17, 5.85, 5.92, -4, 0.7, MT.tread, { uv: [1, 1] }));
  for (const x of [-14, -5, 4, 12]) G.add(box(x - 0.45, x + 0.45, 0, 5.55, -0.1, 0.8, MT.pier, { uv: [2.4, 1.2] }));
  handrail(G, MT, [[-17, 5.92, 0.6], [17, 5.92, 0.6]]);
  for (const x of [-9.5, 0.5, 8]) G.add(box(x - 0.9, x + 0.9, 5.92, 6.0, -0.4, 0.5, MT.hazard, { uv: [0.5, 0.5] }));
}
function buildPocket(G, anim) {
  // the hopper: a steel square frustum, a rim, a spout and a flap gate
  const g = new THREE.CylinderGeometry(HOP.half * 1.41, 1.2, HOP.top - HOP.bot, 4, 1, true); g.rotateY(Math.PI / 4);
  const hp = K.shadowed(new THREE.Mesh(g, MT.hopper)); hp.material = MT.hopper; hp.position.copy(V(HOP.x, (HOP.top + HOP.bot) / 2, HOP.z)); G.add(hp);
  hp.material.side = THREE.DoubleSide;
  { const a = HOP.half + 0.1, e = 0.12; for (const [x0, x1, z0, z1] of [[-a, a, -a, -a + e], [-a, a, a - e, a], [-a, -a + e, -a, a], [a - e, a, -a, a]]) G.add(box(HOP.x + x0, HOP.x + x1, HOP.top, HOP.top + 0.14, HOP.z + z0, HOP.z + z1, MT.paint)); }
  // the spout: a hollow steel sleeve (the rocks fall through it into the skip), with a painted band round it
  { const a = 0.9, e = 0.08, y0 = HOP.bot - 0.3; for (const [x0, x1, z0, z1] of [[-a, a, -a, -a + e], [-a, a, a - e, a], [-a, -a + e, -a, a], [a - e, a, -a, a]]) G.add(box(HOP.x + x0, HOP.x + x1, y0, HOP.bot, HOP.z + z0, HOP.z + z1, MT.steelD));
    for (const [x0, x1, z0, z1] of [[-a - 0.04, a + 0.04, -a - 0.04, -a], [-a - 0.04, a + 0.04, a, a + 0.04], [-a - 0.04, -a, -a, a], [a, a + 0.04, -a, a]]) G.add(box(HOP.x + x0, HOP.x + x1, y0 + 0.08, y0 + 0.2, HOP.z + z0, HOP.z + z1, MT.paint)); }
  // the concrete plinth wall left of it and two steel stanchions: the hopper hangs off them
  const PX = [HOP.x - 2.4, HOP.x + 2.4], PZ = [HOP.z - 2.2, HOP.z + 2.2]; // four legs round the wider hopper, clear of its rim
  for (const x of PX) for (const z of PZ) G.add(box(x - 0.14, x + 0.14, 0, HOP.top, z - 0.14, z + 0.14, MT.steel));
  for (const x of PX) G.add(box(x - 0.14, x + 0.14, HOP.top - 0.3, HOP.top - 0.05, PZ[0], PZ[1], MT.steel));
  for (const z of PZ) G.add(box(PX[0], PX[1], HOP.top - 0.3, HOP.top - 0.05, z - 0.1, z + 0.1, MT.steel));
  G.add(box(0.2, 4.6, 0, 0.35, 6.6, 10.6, MT.pier, { uv: [1.2, 1.2] }));
  // a floor-level hazard border round the skip's loading bay
  for (const [x0, x1, z0, z1] of [[0.9, 6.0, 6.3, 6.5], [0.9, 6.0, 10.6, 10.8], [5.9, 6.1, 6.3, 10.8]]) G.add(box(x0, x1, 0, 0.012, z0, z1, MT.hazard, { uv: [0.5, 0.5] }));
  // the skipway: two rails on sleepers and concrete piers
  for (const z of INC.zr) { const a = [1.0, incY(1.0) + 0.14, z], b = [15.0, incY(15.0) + 0.14, z]; G.add(rod(a, b, 0.07, MT.steel, 5)); }
  const sl = K.boxes(MT.steelD);
  for (let x = 1.1; x < 14.6; x += 0.8) sl.add(x - 0.07, x + 0.07, incY(x) + 0.0, incY(x) + 0.1, INC.zr[0] - 0.3, INC.zr[1] + 0.3);
  G.add(sl.build());
  for (const x of [5.0, 8.0, 11.0]) G.add(box(x - 0.45, x + 0.45, 0, incY(x) - 0.02, 7.6, 9.6, MT.pier, { uv: [2.4, 1.2] }));
  // the pocket's catwalk along the back wall and its stair to the floor
  G.add(box(7.5, 12.0, 3.95, 4.05, 14.7, 16.2, MT.tread, { uv: [1, 1] })); handrail(G, MT, [[7.5, 4.05, 14.7], [12.0, 4.05, 14.7]]);
  for (const x of [8.5, 11.5]) G.add(box(x - 0.1, x + 0.1, 0, 3.95, 15.8, 16.0, MT.steel));
  for (let k = 0; k < 14; k++) G.add(box(6.55 + k * 0.07, 7.4 + k * 0.07, k * 0.28, k * 0.28 + 0.06, 15.0, 16.0, MT.tread, { uv: [1, 1] }));
  G.add(rod([6.5, 0, 14.9], [7.5, 3.95, 14.9], 0.04, MT.paint, 4)); G.add(rod([6.5, 0, 16.1], [7.5, 3.95, 16.1], 0.04, MT.paint, 4));
  // hangers from the roof ribs to each trough
  for (let k = 0; k < 3; k++) for (const zz of [10.4, 14.4]) {
    const u = (CH.zs - zz) / (CH.zs - CH.ze[k]), p = chAt(k, u), top = 9.6 - 1.1;
    G.add(rod([p[0], p[1] - 0.3, p[2]], [p[0], top, p[2]], 0.04, MT.steelD, 4));
  }
}
// the three chutes: steel troughs on the slope, each with its queue of rocks (played back from the baked simulation) and a turn lamp at the gate
function buildChutes(G, anim, lights) {
  const B = simAll();
  const kit = [
    { rock: [MT.rockG, MT.oreB], tok: MT.tokT, lampOn: MT.lampT, lampOff: MT.lampTo, lc: 0x40e8d0, plate: MT.paintT },
    { rock: [MT.ore, MT.oreB], tok: MT.token, lampOn: MT.sigOn, lampOff: MT.sigOff, lc: 0xff7a40, plate: MT.paint },
    { rock: [MT.rockB, MT.rockG], tok: MT.tokM, lampOn: MT.lampM, lampOff: MT.lampMo, lc: 0xe060e0, plate: MT.paintM },
  ];
  for (let k = 0; k < 3; k++) {
    const { L, dir } = CH.k[k], b = B[k], grp = new THREE.Group(), kk = kit[k]; grp.position.copy(V(CH.xs[k], CH.ys, CH.zs));
    grp.quaternion.copy(b.q); G.add(grp);
    const bt = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(L, 0.06, CH.w), MT.plate)); bt.position.set(L / 2, 0, 0); grp.add(bt);
    for (const s of [-1, 1]) { const sd = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(L, 0.4, 0.05), MT.plate)); sd.position.set(L / 2, 0.2, s * CH.w / 2); grp.add(sd); }
    for (let i = 1; i < 7; i++) { const rib = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.46, CH.w + 0.1), MT.steel)); rib.position.set(i * L / 7, 0.17, 0); grp.add(rib); }
    const gate = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.55, CH.w), kk.plate)); gate.position.set(L - 0.7, 0.3, 0); grp.add(gate);
    // the feed hood over the chute's top: the rocks come out from under it
    const hood = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(b.xh + 0.1, 0.16, CH.w + 0.16), kk.plate)); hood.position.set((b.xh - 0.1) / 2, 1.35, 0); grp.add(hood);
    for (const s of [-1, 1]) { const ck = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(b.xh + 0.1, 0.95, 0.08), MT.steelD)); ck.position.set((b.xh - 0.1) / 2, 0.88, s * (CH.w / 2 + 0.04)); grp.add(ck); }
    const lt = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.22, CH.w + 0.16), MT.steelD)); lt.position.set(b.xh + 0.0, 1.2, 0); grp.add(lt);
    // the rocks: low flat-shaded stones, a glowing seam of the chute's colour in each
    const meshes = [];
    for (let m = 0; m < b.N; m++) {
      const c = CLS[m % 3], R = c.s * 1.05, ge = new THREE.IcosahedronGeometry(R, 0); ge.scale(0.92, 0.78, 0.86);
      const mesh = K.shadowed(new THREE.Mesh(ge, kk.rock[m % 3 === 1 ? 1 : 0])); G.add(mesh);
      const cr = K.shadowed(new THREE.Mesh(new THREE.OctahedronGeometry(R * 0.36, 0), kk.tok)); cr.position.set(R * 0.1, R * 0.58, R * 0.1); cr.scale.set(1, 1.5, 0.8); mesh.add(cr);
      const cr2 = K.shadowed(new THREE.Mesh(new THREE.OctahedronGeometry(R * 0.26, 0), kk.tok)); cr2.position.set(R * 0.82, R * 0.12, R * 0.3); cr2.scale.set(0.8, 1.3, 1); mesh.add(cr2);
      meshes.push(mesh);
    }
    const eu = new THREE.Euler(), qq = new THREE.Quaternion(), v3 = new THREE.Vector3();
    anim.push((t) => {
      const tt = ((t % CYC) + CYC) % CYC, f = tt * SIMFPS, i = Math.min(NF - 1, Math.floor(f)), u = f - i;
      for (let m = 0; m < b.N; m++) {
        const r = b.S[m].rec, o = i * 8, o2 = o + 8, mesh = meshes[m], md = r[o];
        if (md === 3 || r[o2] === 3) { mesh.visible = false; continue; }
        const L2 = (j) => r[o + j] + (r[o2 + j] - r[o + j]) * u;
        let sc = 1;
        if (md === 0 && r[o2] === 0) {
          const x = L2(1), vv = L2(2), ex = lumpExt(m); sc = ss((x + ex / 2 - (b.xh - 0.1)) / 0.9); mesh.visible = sc > 0.04; if (!mesh.visible) continue;
          v3.set(x, lumpY(m, vv, x), lumpZ(m, k)).applyQuaternion(b.q).add(grp.position); mesh.position.copy(v3);
          eu.set(L2(4), L2(5), L2(6)); qq.setFromEuler(eu); mesh.quaternion.copy(b.q).multiply(qq);
        } else {
          const near = u < 0.5 ? o : o2, mn = r[near]; if (mn === 3) { mesh.visible = false; continue; } mesh.visible = true;
          const P = (j) => (md === r[o2] ? L2(j) : r[near + j]); // two samples of one kind blend; at a change of kind (tip-off, hand-off) take the nearer
          if (mn === 0) { const x = P(1), vv = P(2); v3.set(x, lumpY(m, vv, x), lumpZ(m, k)).applyQuaternion(b.q).add(grp.position); mesh.position.copy(v3); }
          else if (mn === 1) mesh.position.set(P(1), P(2), P(3));
          else { const [sx, sy] = skipXY(tt), lx = P(1), ly = P(2); mesh.position.set(sx + lx * Math.cos(INC.ang) - ly * Math.sin(INC.ang), sy + lx * Math.sin(INC.ang) + ly * Math.cos(INC.ang), -HOP.z + P(3)); } // in the skip: its frame, carried up with it
          eu.set(P(4), P(5), P(6)); qq.setFromEuler(eu); mesh.quaternion.copy(b.q).multiply(qq); sc = P(7);
        }
        mesh.scale.setScalar(sc);
      }
      gate.position.y = 0.3 + 1.05 * gateAt(b, tt);
    });
    // the turn lamp on a post beside the gate, in the chute's colour while this chute has the hopper
    const pp = chAt(k, 0.8), lx = pp[0] + 0.5, ly = pp[1] + 0.95, lz = pp[2] - 0.7;
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.14), kk.lampOff); lamp.position.copy(V(lx, ly, lz)); G.add(lamp);
    G.add(rod([lx, ly - 0.1, lz], [lx, pp[1] + 0.2, lz], 0.025, MT.steelD, 4));
    const pl = new THREE.PointLight(kk.lc, 0, 8, 2); pl.position.copy(V(lx, ly, lz - 0.5)); G.add(pl);
    anim.push((t) => { const tt = ((t % CYC) + CYC) % CYC, on = tt > b.t0 - 0.5 && tt < b.tc + 0.5; lamp.material = on ? kk.lampOn : kk.lampOff; pl.intensity = on ? 12 : 0; });
  }
}
function buildSkip(G, anim) {
  const grp = new THREE.Group(); G.add(grp);
  const b = (w, h, d, x, y, z, m) => { const e = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); e.position.set(x, y, z); grp.add(e); return e; };
  b(1.9, 0.08, 1.5, 0, 0.12, 0, MT.hopper); b(1.9, 0.75, 0.07, 0, 0.5, 0.72, MT.hopper); b(1.9, 0.75, 0.07, 0, 0.5, -0.72, MT.hopper); b(0.07, 0.75, 1.5, 0.93, 0.5, 0, MT.hopper); b(0.07, 0.55, 1.5, -0.93, 0.42, 0, MT.hopper);
  for (const x of [-0.65, 0.65]) for (const z of INC.zr.map((zz) => zz - 12.7)) { const w = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 8), MT.steelD)); w.rotation.x = Math.PI / 2; w.position.set(x, 0.02, z); grp.add(w); }
  b(0.1, 0.1, 1.6, 0.93, 0.9, 0, MT.paint);
  const rope = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 4), MT.rope)); G.add(rope);
  anim.push((t) => {
    const [x, y] = skipXY(t), z = HOP.z;
    grp.position.copy(V(x, y, z)); grp.rotation.z = INC.ang; grp.scale.setScalar(1.25);
    // the rope from the skip's bar to the mouth
    const a = new THREE.Vector3(x + 0.8, y + 0.55, -z), e = new THREE.Vector3(16.2, incY(16.2) + 0.9, -z), d = e.clone().sub(a);
    rope.position.copy(a).addScaledVector(d, 0.5); rope.scale.set(1, d.length(), 1); rope.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  });
}
function buildLights(G, anim) {
  const L = [];
  for (const [x, y, z, I] of [[-5.5, 8.5, 11.5, 22], [-0.5, 7.2, 6.4, 40], [5.5, 6.8, 5.2, 34], [-10.5, 8.6, 10.0, 14]]) L.push(workLamp(G, MT, x, y, z, { I, dist: 26, cable: 9.6 - 1.1 - y + 0.25, shadow: x === -0.5 }));
  for (const x of [6.0, 9.5]) { L.push(workLamp(G, MT, x, 8.4, 11.2, { tube: true, colour: 0xa8ccff, I: 26, dist: 18, cable: 0.4, len: 1.8 })); }
  const hl = workLamp(G, MT, 6.0, 5.6, 6.2, { colour: 0xffc880, I: 22, dist: 14, cable: 3.4 });
  
  anim.push((t) => { L[0].pl.intensity = 34 * (1 + 0.02 * Math.sin(t * 1.3)); });
}

// Y: copper pipe runs with verdigris collars, brick pilasters, floor puddles, cable trays, a glow from the incline mouth
let POOLS = [];
function buildDetail(G, anim) {
  const pipe = (a, b, r) => { G.add(rod(a, b, r, MT.copper, 8)); const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 2.4)); for (let i = 0; i <= n; i++) { const u = i / n, c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), t = [c[0] + d[0] / L * 0.09, c[1] + d[1] / L * 0.09, c[2] + d[2] / L * 0.09], t0 = [c[0] - d[0] / L * 0.09, c[1] - d[1] / L * 0.09, c[2] - d[2] / L * 0.09]; G.add(rod(t0, t, r * 1.45, MT.patina, 8)); } };
  // two copper mains along the side walls and one along the back wall under the roof, with a drain run down
  pipe([-16.3, 7.6, -6], [-16.3, 7.6, 16.2], 0.16); pipe([-16.3, 7.0, -6], [-16.3, 7.0, 16.2], 0.09);
  pipe([16.3, 7.6, -6], [16.3, 7.6, 16.2], 0.16);
  pipe([-16.3, 7.6, 16.2], [16.3, 7.6, 16.2], 0.16); pipe([-16.3, 6.9, 16.2], [-12.2, 6.9, 16.2], 0.08);
  for (const x of [-14.5, -6, 0.2, 7]) { pipe([x, 7.6, 16.2], [x, 0.4, 16.2], 0.07); G.add(box(x - 0.09, x + 0.09, 0, 0.18, 16.0, 16.4, MT.patina)); }
  // verdigris streaks under the pipe on the back wall
  for (const x of [-9, -3, 4.5, 10, 14]) G.add(box(x - 0.18, x + 0.18, 5.4 - hash2(x, 3) * 1.4, 7.5, 16.55, 16.6, MT.patina));
  // brick pilasters between the bays on the back and side walls
  for (const x of [-14, -8.5, 6, 11.5]) G.add(box(x - 0.45, x + 0.45, 0, 9.6, 16.1, 16.6, MT.pier, { uv: [2.4, 1.2] }));
  for (const z of [3, 9, 14]) { G.add(box(-16.6, -16.1, 0, 9.6, z - 0.4, z + 0.4, MT.pierB, { uv: [2.4, 1.2] })); G.add(box(16.1, 16.6, 0, 9.6, z - 0.4, z + 0.4, MT.pier, { uv: [2.4, 1.2] })); }
  // riveted copper band round the bunker and a row of rivet heads
  G.add(box(-12.05, -0.75, 7.6, 7.85, 14.1, 14.2, MT.copper)); G.add(box(-12.05, -0.75, 6.4, 6.55, 14.1, 14.2, MT.copper));
  const rv = K.boxes(MT.copper); for (let x = -11.7; x < -0.9; x += 0.5) { rv.add(x - 0.04, x + 0.04, 7.68, 7.76, 14.05, 14.12); rv.add(x - 0.04, x + 0.04, 6.44, 6.52, 14.05, 14.12); } G.add(rv.build());
  // cable trays along the floor edge with cables
  G.add(box(-16.4, -15.6, 0, 0.18, -6, 16.6, MT.steelD)); G.add(box(-16.3, -15.7, 0.18, 0.24, -6, 16.6, MT.patina));
  G.add(box(15.6, 16.4, 0, 0.18, -6, 16.6, MT.steelD));
  // sleepers' brass bolts, step-lit; a ladder to the roof ribs on the right pier
  for (let y = 0.4; y < 8.8; y += 0.4) G.add(box(16.0, 16.1, y, y + 0.05, 3.0 - 0.3, 3.0 + 0.3, MT.copper));
  // puddles: two glossy pools where the lamps land
  for (const [x0, x1, z0, z1] of [[-16, -10.5, 2.5, 9], [7, 11, 11.8, 14]]) { const w = K.waterSurface(x0, x1, z0, z1, 0.015, MT.pool, MT.poolEdge, { edgeW: 0.1 }); G.add(w.group); POOLS.push(w); }
  anim.push((t) => { for (const w of POOLS) w.tick(t); });
  // the glow from the incline's mouth, and a rim light from the gantry end
  const g1 = new THREE.PointLight(0xff8a40, 14, 12, 2); g1.position.copy(V(11.5, 6.8, 9.0)); G.add(g1);
  const g2 = new THREE.PointLight(0x7098ff, 12, 16, 2); g2.position.copy(V(-13, 5.0, 4.0)); G.add(g2);
  const g3 = new THREE.PointLight(0x48e8d4, 10, 14, 2); g3.position.copy(V(-6, 2.0, 12.5)); G.add(g3);
  // wall sconces: brass lamps on the pilasters
  for (const x of [-8.5, 6, 11.5]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), MT.lamp); b.position.copy(V(x, 3.2, 15.9)); G.add(b); G.add(box(x - 0.14, x + 0.14, 3.0, 3.1, 15.8, 16.1, MT.copper)); }
}

// Y heroes: (1) a great riveted copper pressure tank on marble plinth with a glass level gauge and brass wheels, left; (2) the queue board: a lit screen of amber bars on the back wall, right
function buildHeroes(G, anim) {
  const cx = -11.2, cz = 8, R0 = 1.7;
  G.add(box(cx - 2.1, cx + 2.1, 0, 0.6, cz - 2.1, cz + 2.1, MT.marble, { uv: [1, 1] }));
  const body = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(R0, R0, 5.2, 18), MT.copper)); body.position.copy(V(cx, 0.6 + 2.6, cz)); G.add(body);
  for (const y of [1.4, 3.2, 5.0]) { const bd = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(R0 + 0.07, R0 + 0.07, 0.16, 18), MT.plate)); bd.position.copy(V(cx, y, cz)); G.add(bd); }
  const dome = K.shadowed(new THREE.Mesh(new THREE.SphereGeometry(R0, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), MT.copper)); dome.position.copy(V(cx, 5.8, cz)); G.add(dome);
  const cap = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.5, 8), MT.brass)); cap.position.copy(V(cx, 7.9, cz)); G.add(cap);
  // verdigris band under the dome and drips
  const vb = new THREE.Mesh(new THREE.CylinderGeometry(R0 + 0.04, R0 + 0.04, 0.3, 18), MT.patina); vb.position.copy(V(cx, 5.55, cz)); G.add(vb);
  // glass level gauge on the face toward the camera (-z), glowing amber inside
  const gz = cz - R0 - 0.2;
  G.add(box(cx - 0.3, cx + 0.3, 1.2, 5.2, gz - 0.12, gz + 0.1, MT.brass));
  G.add(box(cx - 0.17, cx + 0.17, 1.3, 5.1, gz - 0.2, gz - 0.1, MT.glass));
  const lvl = box(cx - 0.12, cx + 0.12, 1.35, 3.6, gz - 0.24, gz - 0.2, MT.neonT); G.add(lvl);
  anim.push((t) => { lvl.scale.y = 1 + 0.12 * Math.sin(t * 0.35); });
  // brass wheels on valves, a pipe from the tank to the floor
  for (const [dx, y] of [[1.2, 1.0], [-1.2, 2.2]]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 6, 14), MT.brass); w.position.copy(V(cx + dx, y, cz - R0 - 0.5)); G.add(w); G.add(rod([cx + dx, y, cz - R0 - 0.5], [cx + dx, y, cz - R0 + 0.1], 0.05, MT.brass, 6)); }
  const pl = new THREE.PointLight(0xffa850, 16, 13, 2); pl.position.copy(V(cx + 2.4, 3.2, cz - 3)); G.add(pl);
  // the queue board
  const bx0 = 3.2, bx1 = 12.8, by0 = 4.5, by1 = 7.1, bz = 16.5;
  G.add(box(bx0 - 0.3, bx1 + 0.3, by0 - 0.3, by1 + 0.3, bz - 0.2, bz, MT.brass));
  G.add(box(bx0, bx1, by0, by1, bz - 0.26, bz - 0.2, MT.void));
  const cols = 24; for (let i = 0; i < cols; i++) { const h = 0.3 + 2.1 * hash2(i, 11), x = bx0 + 0.2 + i * (bx1 - bx0 - 0.4) / cols; G.add(box(x, x + 0.26, by0 + 0.15, by0 + 0.15 + h, bz - 0.32, bz - 0.26, [MT.screenT, MT.screen, MT.screenM][Math.floor(i / 8)])); }
  G.add(box(bx0, bx1, by0 + 0.1, by0 + 0.13, bz - 0.3, bz - 0.26, MT.neon));
  const bl = new THREE.PointLight(0xffa040, 12, 12, 2); bl.position.copy(V(8, 5.8, 14.6)); G.add(bl);
  // cloth banner and tile dado by the bunker; a marble column pair flanking the board
  G.add(box(-0.7, 0.3, 3.0, 7.0, 16.0, 16.06, MT.cloth)); G.add(box(-0.75, 0.35, 7.0, 7.1, 15.95, 16.1, MT.brass));
  G.add(box(-17, 17, 0, 1.2, 16.45, 16.6, MT.tile, { uv: [4, 0.5] }));
  for (const x of [2.2, 13.8]) G.add(box(x - 0.3, x + 0.3, 0, 8.4, 15.6, 16.2, MT.marble, { uv: [1, 2] }));
  // red enamel stripe round the hopper's belly
  G.add(box(HOP.x - 1.6, HOP.x + 1.6, 4.2, 4.4, HOP.z - 1.68, HOP.z - 1.6, MT.enamelB));
}
// ---- titles (round 15, round 17): the layer's name built into the hall, three ways. Each is its own group; every frame shows only the selected one ----
// round 17 (owner: font quality, not taped on, lit well): every variant now sets the game's own title face (TK.mask,
// font 'nullion') one letter pixel to about one screen pixel, as raised cells on a real object, with its own lamp
const TITLE_NAME = 'Block layer', TITLE_REC = 'T2';
// the lit cells of a kit mask as boxes, centred on cx with the top row at yTop, on a plane facing the camera (-z), one cell p metres
function maskBoxes(bx, m, cx, yTop, z0, z1, p, gap = 0) {
  const x0 = cx - m.w * p / 2;
  for (let r = 0; r < m.h; r++) for (let c = 0; c < m.w; c++) if (m.bits[r * m.w + c]) bx.add(x0 + c * p + gap, x0 + (c + 1) * p - gap, yTop - (r + 1) * p + gap, yTop - r * p - gap, z0, z1);
}
// a small warm lamp on an arm reaching out over a sign's top edge: shade, bulb and a short-range light in the sign's group
function signLamp(g, x, yTop, z, reach, i = 2.2, dist = 4.5) {
  g.add(box(x - 0.03, x + 0.03, yTop, yTop + 0.25, z - 0.03, z + 0.03, MT.steelD));
  g.add(box(x - 0.03, x + 0.03, yTop + 0.22, yTop + 0.28, z - reach, z, MT.steelD));
  g.add(box(x - 0.16, x + 0.16, yTop + 0.1, yTop + 0.26, z - reach - 0.12, z - reach + 0.12, MT.steelD));
  g.add(box(x - 0.08, x + 0.08, yTop + 0.06, yTop + 0.1, z - reach - 0.06, z - reach + 0.06, TMT.bulb));
  const l = new THREE.PointLight(0xffd4a0, i, dist, 2); l.position.copy(V(x, yTop - 0.1, z - reach)); g.add(l);
}
let TMT = null;
function buildTitles(G) {
  if (!TMT) { const B = (n) => PAL.band(n); TMT = {
    cream: mat(B('tube'), '#f4ecdc', { phong: true, shininess: 90, specular: 0xfff0e0 }), field: mat(B('blue'), '#28386c'),
    rim: mat(B('patina'), '#3e8c80', { phong: true, shininess: 60, specular: 0x99ccbb }), enamel: mat(B('blue'), '#2a3f8a', { phong: true, shininess: 70, specular: 0x8090c0 }),
    bulb: mat(B('lamp'), '#ffe0a0', { emissive: '#ffc060' }), dark: mat(B('void'), '#000000'),
  }; TMT.bulb.fog = false; }
  const groups = {};
  { // T1: a mosaic name tablet set into the back wall between the pilaster and the banner, cream tiles on blue with a teal border
    const text = TK.cased('kernel-block', TITLE_NAME, 'upper'), m = TK.lines(text.split(' '), { font: 'nullion' }, 3);
    const g = new THREE.Group(), p = 0.13, W = (m.w + 8) * p, H = (m.h + 8) * p, cx = -4.6, y0 = 1.45, z = 16.6;
    g.add(box(cx - W / 2, cx + W / 2, y0, y0 + H, z - 0.12, z, TMT.rim)); // proud of the wall, so the verdigris streak above it stays behind
    g.add(box(cx - W / 2 + p * 1.5, cx + W / 2 - p * 1.5, y0 + p * 1.5, y0 + H - p * 1.5, z - 0.14, z - 0.12, TMT.field));
    const bx = K.boxes(TMT.cream); maskBoxes(bx, m, cx, y0 + H - 4 * p, z - 0.16, z - 0.14, p); g.add(bx.build());
    // a picture lamp on the wall over the tablet
    g.add(box(cx - 0.9, cx + 0.9, y0 + H + 0.3, y0 + H + 0.42, z - 0.5, z - 0.3, MT.steelD)); g.add(box(cx - 0.8, cx + 0.8, y0 + H + 0.26, y0 + H + 0.3, z - 0.46, z - 0.34, TMT.bulb));
    for (const dx of [-0.6, 0.6]) g.add(box(cx + dx - 0.03, cx + dx + 0.03, y0 + H + 0.34, y0 + H + 0.4, z - 0.34, z, MT.steelD));
    const l = new THREE.PointLight(0xffd4a0, 3.2, 5, 2); l.position.copy(V(cx, y0 + H + 0.1, z - 1.2)); g.add(l);
    groups.T1 = g;
  }
  { // T2: an enamel platform sign hung on two chains from the roof beam over the bay, left of the chutes: cream letters and rim
    // raised on a blue plate in an iron frame, with a lamp on an arm over it
    const text = TK.cased('kernel-block', TITLE_NAME, 'as'), m = TK.lines(text.split(' '), { font: 'nullion' }, 3);
    const g = new THREE.Group(), p = 0.068, W = (m.w + 12) * p, H = (m.h + 10) * p, cx = -7.7, y1 = 6.3, z = 10.4, y0 = y1 - H;
    g.add(box(cx - W / 2 - 0.05, cx + W / 2 + 0.05, y0 - 0.05, y1 + 0.05, z, z + 0.06, MT.steelD)); // the iron frame behind and round it
    g.add(box(cx - W / 2, cx + W / 2, y0, y1, z - 0.03, z, TMT.enamel));
    const rim = K.boxes(TMT.cream), i0 = p * 2.5; // a cream rim line inset from the edge, as on an enamel sign
    for (const [a, b, c, d] of [[cx - W / 2 + i0, cx + W / 2 - i0, y1 - i0 - p, y1 - i0], [cx - W / 2 + i0, cx + W / 2 - i0, y0 + i0, y0 + i0 + p], [cx - W / 2 + i0, cx - W / 2 + i0 + p, y0 + i0, y1 - i0], [cx + W / 2 - i0 - p, cx + W / 2 - i0, y0 + i0, y1 - i0]]) rim.add(a, b, c, d, z - 0.038, z - 0.03);
    maskBoxes(rim, m, cx, y1 - 5 * p, z - 0.04, z - 0.03, p); g.add(rim.build());
    for (const dx of [-W / 2 + 0.3, W / 2 - 0.3]) { g.add(rod([cx + dx, y1 + 0.05, z + 0.03], [cx + dx, 8.5, z + 0.03], 0.022, MT.steelD, 4)); g.add(box(cx + dx - 0.12, cx + dx + 0.12, 8.46, 8.5, z - 0.09, z + 0.15, MT.steelD)); }
    signLamp(g, cx, y1 + 0.05, z, 0.75);
    groups.T2 = g;
  }
  // T3 (the bulb marquee over the queue board) was dropped in round 17: it sits at the top edge of the shot behind the roof beam, so its letters were half hidden
  for (const g of Object.values(groups)) G.add(g);
  return (t) => { const cur = window.SP_TITLE?.['kernel-block'] ?? TITLE_REC; enforce2(groups[cur], `kernel-block/z4-3t: no title ${cur}`); for (const [id, g] of Object.entries(groups)) g.visible = id === cur; };
}
const worlds = new Map();
TK.onCase('kernel-block', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildHall(G); buildGantry(G); buildPocket(G, anim); buildChutes(G, anim); buildSkip(G, anim); buildLights(G, anim); POOLS = []; buildDetail(G, anim); buildHeroes(G, anim); anim.push(buildTitles(G));
  scene.add(new THREE.HemisphereLight(0x8a6048, 0x2c1c14, 2.3));
  scene.fog = new THREE.Fog(0x120a08, 20, 60);
  const w = { scene, cam: camOf(P), update: (t) => { for (const a of anim) a(t); } };
  if (worlds.size > 8) worlds.delete(worlds.keys().next().value);
  worlds.set(key, w); return w;
}
const shot = (P) => ({ vx: 120, vy: 80, f: 130, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p);
  w.update(fl.motion === false ? 0 : t);
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('kernel-block/z4-3t', w.scene, w.cam, fl.motion === false ? 0 : t, { K, PAL, R }); }
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.03, grain: 0, edge: 0.4, crease: 0.14, ao: 0.4 });
}
const proj = (P, x, y, z) => { const w = world(shot(P)), v = V(x, y, z).project(w.cam); return [(v.x * 0.5 + 0.5) * 300, (1 - (v.y * 0.5 + 0.5)) * 170]; };
const keepPts = () => [[1.2, INC.y0, 7.2], [12.6, incY(12.6) + 1.6, 10.0], [3.4, 6, 10.0], [3.4, 3, 7.2]]; // the skip's travel and the spout's drop
const THUMBS = [
  { label: 'from the gantry: three queues fan down to the hopper, the skip waiting below it', pos: [-6.5, 7.4, 1.3], pitch: -12, vx: 80, vy: 62, f: 135 },
  { label: 'from the bay floor: the fan overhead, the hopper and the incline', pos: [-2.5, 1.7, 2.0], vx: 150, vy: 115, f: 125 },
  { label: 'low beside the skipway: up the incline to the mouth', pos: [5.0, 0.9, 2.0], vx: 104, vy: 108, f: 112 },
  { label: 'from the gantry’s right end: the queues running away left', pos: [10.5, 7.7, 0.0], yaw: -32, pitch: -8, vx: 160, vy: 70, f: 100 },
  { label: 'close on the throat: the spout, the skip and a batch falling', pos: [1.8, 2.4, 3.0], vx: 200, vy: 84, f: 150 },
  { label: 'down on the hopper: rocks tip off the chute ends, bounce in the funnel and drop to the skip', pos: [2.2, 6.9, 3.2], yaw: 4, pitch: -17, vx: 150, vy: 90, f: 95 },
  { label: 'up the queues: three lanes of rocks, one lane to each colour', pos: [-5.5, 6.9, 3.0], yaw: -6, pitch: -9, vx: 130, vy: 75, f: 80 },
  { label: 'the whole pocket from the roof ribs: a section through the hall', pos: [-1, 8.6, 1.5], pitch: -22, vx: 150, vy: 72, f: 86 },
  { label: 'side-on at the skip: the spout above it and the load the lumps make', pos: [3.0, 2.4, 3.0], pitch: 4, vx: 150, vy: 90, f: 130 },
  { label: 'the three lanes end side by side over the hopper', pos: [-3.2, 7.8, 3.0], yaw: 24, pitch: -24, vx: 150, vy: 70, f: 82 },
];
const LANDED = {
  XB1: 'yes: board-marked walls, ribbed roof slab, a steel-clad bunker, a hopper on four steel legs on a concrete pad and concrete piers under the incline; no timber, brick or sky anywhere.',
  XB2: 'yes: three chutes fan side by side into one wide hopper, each with its queue of coloured rocks; the rocks now stand out from the steel, and a falling rock is a whole rock, not a small box.',
  XB3: 'partly: caged bulbs and two cool tubes pool on steel and concrete and the rest falls to black; the bulbs nearest the bunker burn the throat plates to pale yellow, and the hopper’s inside is black.',
  XB4: 'partly: board lines and tie holes show on the walls and piers, plate seams on the chutes and hopper; in the dark halves they dither to flat grey.',
  XB5: 'yes: teal, amber and violet read on the throat plates, rock seams, lamps and board bars; the ceiling is dark blue; the floor and walls stay warm brown, so the colour is an accent, not a repaint.',
    ZB1: 'yes: the three lanes now run side by side and end 1.3 m apart over the hopper; the audit finds no lump overlapping a trough that is not its own (it found 73 samples, up to 0.39 m deep, in Z) and no trough plate inside another.',
  ZB2: 'yes: the nine lumps lie in the skip as a pile two high (checked in the shots at 7, 11 and 14 s) and are carried up with it; none is outside the skip or hovering above it (in Z three fell outside its right wall and hung at the height of its rim).',
  ZB3: 'partly: no skip surface point comes within 0.06 m of the hopper shell or sleeve while it climbs (sampled every 0.5 percent of the climb); the sleeve is now clearly above the skip but the skip itself is small in the picked shot, so the gain shows only in the close shots.',
  XB6: 'yes: in the shots at the hopper and the skip the rocks slide off the lane ends with the gate up, tip into the wide funnel, drop through the spout, bounce once or twice and settle in the skip; the queue closes up behind them; at 13 s the loaded skip climbs into the dark mouth and an empty one returns at 18 s.',
};
SCENES['kernel-block/z4-3t'] = {
  name: "Z4T Loading pocket, rocks that stay in the skip",
  title: "Kernel, block layer: the loading pocket (Z4T, no floating or clipping rocks)",
  card: "Z4T (round 11): Z with the rock paths and the fittings around them corrected. The owner saw weird rocks floating above the cart: the baked rocks from the right-hand lane left the chute with enough sideways speed to clear the hopper wall, passed through it and landed in mid-air beside the skip, and every rock that did land hung 0.2 m above the heap and shrank away. Now the three lanes end side by side 1.3 m apart over a wider hopper, each lump is a bounding sphere kept inside the funnel every substep, and the nine lumps fall into the skip, settle as a pile and ride up with it; the skip clears the raised spout; the bake throws if any lump is unsettled, and tools audit every lump against troughs, hopper, sleeve and skip. Z (round 10): Y with more colour than orange and the rocks moving from a baked simulation. COLOUR: each chute has its own colour (teal, amber, violet) on its throat plate, turn lamp, glowing seams in its rocks and bars on the queue board; the rocks are cool grey, blue-grey and copper stones; the ceiling ribs, left pilasters and the hopper band are dark blue; the tank gauge is teal, with one teal and one blue light beside the warm bulbs. MOTION: all rocks are baked once at 240 Hz and played back at 60 samples a second: each turn the gate lifts, three rocks slide off the chute end, tip, bounce in the funnel and drop through the hollow spout into the skip; the queue follows on a damped spring and three new rocks come out from under the feed hood; the 18 s loop is checked at bake time to close exactly. BAND 3 into 4: the upper levels of the mountain turning brutalist. The loading pocket: a poured-concrete hall under a ribbed roof, board-marked walls, steel chutes, one hopper, one skip on its incline. Three chutes fan down from a bunker on the back wall, each holding its queue of lumps; the hopper takes one batch at a time and drops it into the skip waiting on the rails; when the skip is full it climbs into the dark mouth on the right and comes back empty. Each chute's turn is marked by a red lamp at its gate. LIGHT: caged work bulbs on cables from the roof ribs, two cool fluorescent tubes over the incline, red signal lamps; no sky. CAMERA: a gantry at the front of the hall looking down the fan of chutes to the hopper (right of the cursor lane); the chutes cross the lane as quiet steel. IDEA: requests queue up in lanes and leave for the disk in batches. Sound: stone rock, steel, painted iron, concrete, copper, patina · hall · three chutes each drop three rocks into the skip on an 18 s loop (staggered 4 s apart), the skip waits 13 s, climbs 3 s and returns 2 s, and the tank gauge swells (18 s). Titles were added in round 15 (titles), revised in round 17 (finer lettering in the game's title face, a lamp per sign, the marquee dropped): ways of writing the layer's name into the hall, and the recommended one, the hung enamel sign, is shown by default.",
  layer: "kernel-block",
  titleCase: true,
  mode: 'cga16-muted',
  ramps: (({ critter, ...set }) => set)(R), // the critters' colours stay out: the in-game and graded passes re-snap the set to these
  s2: { default: 0.88, lamp: 1, tube: 1, signal: 1, void: 1, brass: 1 },
  takes: [
    { id: "XB1", name: "Poured concrete, steel and a work light", area: "form", refs: ["r1", "r3", "r6"],
      seen: "Concrete ramps (r1) are heavy poured slabs and piers; shaft houses (r3) and mine sections (r6) set steel hoppers, chutes and skips into masonry.",
      rule: "The upper levels are poured concrete and riveted steel under ribbed slabs; no timber, brick or sky.",
      apply: "Board-marked walls, roof ribs, a bunker with steel cladding, a hopper on four legs on a concrete pad, piers under the incline." },
    { id: "XB2", name: "Queues in chutes, batches into a skip", area: "form", refs: ["r2", "r5", "r6"],
      seen: "A hoist house (r2, r5) lowers one bucket at a time; the mine section (r6) shows ore run down chutes to a loading point.",
      rule: "Waiting is a queue you can count; leaving is a batch, not a stream.",
      apply: "Three chutes with eleven lumps each fanning to one hopper; three lumps leave per turn; the skip leaves full and returns empty." },
    { id: "XB3", name: "Caged bulbs and tubes", area: "light", refs: ["r7", "r3"],
      seen: "The basement (r7) has one bare bulb on a concrete floor; the shaft house (r3) is lit only where lamps hang.",
      rule: "Warm caged bulbs and cool tubes, each a short-range point light; the rest falls to black.",
      apply: "Four bulbs on cables from the roof ribs, one throwing shadows, two tubes over the incline, a red lamp per chute, fog to black." },
    { id: "XB4", name: "Form-board marks and plate", area: "texture", refs: ["r1", "r8", "r9"],
      seen: "Concrete keeps the board lines and tie holes of its formwork (r1); plate steel shows seams and rivets (r8, r9).",
      rule: "One calm step of contrast: seams and holes, not grain.",
      apply: "Boards 0.3 m with tie holes, steel plate in 1 m panels with rivets, chequer tread on the gantry and catwalk." },
    { id: "XB5", name: "Three lanes, three colours", area: "palette", refs: ["r1", "r7"],
      seen: "Concrete halls are grey and paint is for warning (r1, r7); mine sections (r6) colour-code lanes by what runs in them.",
      rule: "Warm brick and copper for the mass, one colour per lane (teal, amber, violet) wherever the lane is named, dark blue overhead.",
      apply: "Teal, amber and violet on each chute's throat plate, lamp, rock seams and board bars; blue roof ribs, left pilasters and hopper band; yellow stays on hazard borders and rails." },
    { id: "XB6", name: "A turn, a batch, a climb", area: "motion", refs: ["r5", "r6"],
      seen: "Hoisting is slow and steady: one load, one rope.",
      rule: "One 18 s cycle: three turns of 3.2 s, then the skip climbs and returns; every rock moves on a baked, continuous path.",
      apply: "A baked 240 Hz simulation: gate lifts, three rocks slide, tip, bounce in the funnel and land in the skip; the queue follows on a damped spring; new rocks emerge from under the hood; the heap grows by landings." },
    { id: "ZB1", name: "Lanes that do not cross", area: "form", refs: ["r2", "r6"],
      seen: "The mine section (r6) runs each ore lane to its own loading point; the shaft house (r2) keeps its chutes and runs clear of one another.",
      rule: "Each lane ends where its lumps fall, with a lump's width of air on both sides; no lane passes over another lane's end.",
      apply: "The three chutes end side by side 1.3 m apart over a wider hopper (they ended 0.8 m apart in x, so one lane's lumps fell through the next lane's trough); the troughs are 0.94 m wide and the lumps smaller to fit them." },
    { id: "ZB2", name: "Lumps stay in the skip", area: "form", refs: ["r5", "r6"],
      seen: "A loaded skip (r5, r6) rides up carrying what fell into it; nothing hangs above the bucket.",
      rule: "A lump that reaches the skip falls into its tilted bin, settles against the others and the walls, and goes up with it.",
      apply: "A baked pile: nine spheres in the skip's frame with gravity along the incline, floor friction and bounce 0.2, at rest by 12.9 s (the bake throws if one is not), then carried to the mouth where the black box hides them; the shrinking heap box is gone." },
    { id: "ZB3", name: "The skip clears the spout", area: "form", refs: ["r2", "r5"],
      seen: "A skip leaves a loading point under the spout, not through it (r2, r5).",
      rule: "The skip's highest corner passes below the spout's lip as it starts to climb.",
      apply: "The hopper's outlet is 0.65 m higher, the skip waits 0.45 m up-slope of its axis, rails and sleepers start earlier and run into the mouth, and the climb is 3 s after a 13 s load." },
  ],
  titles: [
    { id: 'T1', name: 'Mosaic name tablet', how: 'Round 17: cream tiles on a blue field with a teal border, set into the back wall left of the banner, now in the game’s own title face with finer tiles and a small picture lamp over it, after the tiled station names on old subway platforms.' },
    { id: 'T2', name: 'Hung enamel sign', how: 'Round 17: a blue enamel sign with cream letters and rim in the game’s own title face, raised a little off the plate, in an iron frame hung on two chains from the roof beam over the bay left of the chutes, with a small lamp on an arm lighting it, after a railway platform nameboard.', rec: true, why: 'It hangs nearest the camera with the largest letters and the clearest contrast, now crisp at full size and lit by its own lamp, and it sits in empty air, so nothing the owner accepted is covered.' },
  ],
  thumbs: THUMBS,
  pick: 0,
  pickWhy: "Same camera as Z so the pair compares: the fan of chutes crosses the lane as quiet diagonals, the hopper and the waiting skip sit right of the lane in a lit pool, and the hall floor in front is clear for props.",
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
