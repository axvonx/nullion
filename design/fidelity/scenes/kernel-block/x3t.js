// kernel-block/x3t: version X of the descent (owner, 2026-12-21), built standalone in three.js (three/kit.js). See the card.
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
// ---- bands --------------------------------------------------------------------------------------------------------------------------------
const BANDS = [band1('void'), band2('conc'), band2('steel'), band1('paint'), band1('signal'), band2('ore'), band1('lamp'), band1('tube')];
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'cga16-muted' });
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  const T = Object.fromEntries(Object.entries(TEXC).map(([k, f]) => [k, rep(f())]));
  MT = {
    wall: M('conc', '#9a9ea4', { map: T.boards }), floor: M('conc', '#8a8e94', { map: T.slab }), beam: M('conc', '#8c9096', { map: T.boards }), pier: M('conc', '#90949a', { map: T.boards }),
    plate: M('steel', '#8e949c', { map: T.plate }), steel: M('steel', '#8a9098'), steelD: M('steel', '#555a62'), tread: M('steel', '#7c828a', { map: T.tread }),
    hopper: M('steel', '#7c838c', { map: T.plate }), paint: M('paint', '#f4d878'), hazard: M('paint', '#f4d878', { map: T.stripe }), rope: M('steel', '#3c4046'),
    sigOn: M('signal', '#e05040', { emissive: '#c03020' }), sigOff: M('signal', '#602822'), ore: M('ore', '#b4b4b0'), oreB: M('ore', '#8a8c90'),
    lamp: M('lamp', '#ffe8b0', { emissive: '#ffd890' }), tube: M('tube', '#e8f0ff', { emissive: '#c8dcff' }), void: M('void', '#000000'),
  };
  MT.lamp.fog = false; MT.tube.fog = false; MT.sigOn.fog = false;
}
// ---- the pocket's numbers --------------------------------------------------------------------------------------------------------------
const HOP = { x: 2.4, z: 8.6, top: 4.9, bot: 2.95, half: 1.3 };
const CH = { xs: [-8.6, -5.6, -2.6], ys: 8.0, zs: 14.1, xe: [1.7, 2.5, 3.3], ye: 5.2, ze: 9.5, w: 0.72, n: 11 };
CH.k = [0, 1, 2].map((k) => { const d = [CH.xe[k] - CH.xs[k], CH.ye - CH.ys, CH.ze - CH.zs], L = Math.hypot(...d); return { d, L, dir: d.map((v) => v / L) }; });
const chAt = (k, u) => [CH.xs[k] + (CH.xe[k] - CH.xs[k]) * u, CH.ys + (CH.ye - CH.ys) * u, CH.zs + (CH.ze - CH.zs) * u];
const INC = { x0: 2.1, y0: 0.9, slope: 0.5, x1: 12.4, zr: [8.0, 9.2] }; INC.ang = Math.atan(INC.slope);
const incY = (x) => INC.y0 + INC.slope * (x - INC.x0);
const CYC = 18;
// lumps in chute k: slot spacing, shifted three slots at the chute's turn
function offset(k, t) { const tt = ((t - k * 4 - 1) % CYC + CYC) % CYC; return tt < 1.4 ? 3 * (0.5 - 0.5 * Math.cos(Math.PI * tt / 1.4)) : 0; }
function skipState(t) { // the skip: waits and loads for 12 s, climbs 3.4 s, returns 2.6 s
  const tt = ((t % CYC) + CYC) % CYC;
  if (tt < 12.5) return { s: 0, load: clamp01((tt - 2) / 4) * (tt < 12.5 ? 1 : 0), fall: tt };
  if (tt < 15.9) { const u = (tt - 12.5) / 3.4; return { s: u * u * (3 - 2 * u), load: 1, fall: 99 }; }
  const u = (tt - 15.9) / 2.1; return { s: 1 - u * u * (3 - 2 * u), load: 0, fall: 99 };
}
const clamp01 = (v) => Math.max(0, Math.min(1, v));
function buildHall(G) {
  const H = 9.6;
  G.add(box(-17, 17, -0.6, 0, -6, 18, MT.floor, { uv: [2, 2] }));
  G.add(box(-17, 17, 0, H, 16.6, 17.4, MT.wall, { uv: [2.4, 1.2] })); // back wall
  G.add(box(-17.4, -16.6, 0, H, -6, 18, MT.wall, { uv: [2.4, 1.2] })); G.add(box(16.6, 17.4, 0, H, -6, 18, MT.wall, { uv: [2.4, 1.2] }));
  G.add(box(-17.4, 17.4, H, H + 0.8, -6, 18, MT.beam, { uv: [2.4, 1.2] })); // roof slab
  for (const z of [1.5, 5.2, 10.4, 14.4]) G.add(box(-17, 17, H - 1.1, H, z - 0.45, z + 0.45, MT.beam, { uv: [2.4, 1.2] })); // downstand beams
  for (const x of [-11, -3, 5, 13]) G.add(box(x - 0.3, x + 0.3, H - 0.8, H, -6, 18, MT.beam, { uv: [2.4, 1.2] })); // cross ribs
  // the bunker against the back wall: concrete with a steel-clad front and three throats over the chutes
  G.add(box(-12, -0.8, 6.3, H, 14.5, 16.6, MT.pier, { uv: [2.4, 1.2] }));
  G.add(box(-12, -0.8, 6.3, H, 14.2, 14.5, MT.plate, { uv: [1, 1] }));
  G.add(box(-12, -0.8, 6.15, 6.3, 14.1, 14.6, MT.hazard, { uv: [1, 1] }));
  for (let k = 0; k < 3; k++) G.add(box(CH.xs[k] - 0.55, CH.xs[k] + 0.55, CH.ys - 0.5, CH.ys + 0.7, 14.0, 14.25, MT.paint));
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
  const g = new THREE.CylinderGeometry(HOP.half * 1.41, 0.3, HOP.top - HOP.bot, 4, 1, true); g.rotateY(Math.PI / 4);
  const hp = K.shadowed(new THREE.Mesh(g, MT.hopper)); hp.material = MT.hopper; hp.position.copy(V(HOP.x, (HOP.top + HOP.bot) / 2, HOP.z)); G.add(hp);
  hp.material.side = THREE.DoubleSide;
  { const a = HOP.half + 0.1, e = 0.12; for (const [x0, x1, z0, z1] of [[-a, a, -a, -a + e], [-a, a, a - e, a], [-a, -a + e, -a, a], [a - e, a, -a, a]]) G.add(box(HOP.x + x0, HOP.x + x1, HOP.top, HOP.top + 0.14, HOP.z + z0, HOP.z + z1, MT.paint)); }
  G.add(box(HOP.x - 0.3, HOP.x + 0.3, HOP.bot - 0.45, HOP.bot, HOP.z - 0.3, HOP.z + 0.3, MT.steelD));
  G.add(box(HOP.x - 0.32, HOP.x + 0.32, HOP.bot - 0.28, HOP.bot - 0.12, HOP.z - 0.34, HOP.z + 0.34, MT.paint));
  // the concrete plinth wall left of it and two steel stanchions: the hopper hangs off them
  for (const x of [0.85, 3.95]) for (const z of [7.1, 10.1]) G.add(box(x - 0.14, x + 0.14, 0, HOP.top, z - 0.14, z + 0.14, MT.steel));
  for (const x of [0.85, 3.95]) G.add(box(x - 0.14, x + 0.14, HOP.top - 0.3, HOP.top - 0.05, 7.1, 10.1, MT.steel));
  for (const z of [7.1, 10.1]) G.add(box(0.85, 3.95, HOP.top - 0.3, HOP.top - 0.05, z - 0.1, z + 0.1, MT.steel));
  G.add(box(0.2, 4.6, 0, 0.35, 6.6, 10.6, MT.pier, { uv: [1.2, 1.2] }));
  // a floor-level hazard border round the skip's loading bay
  for (const [x0, x1, z0, z1] of [[0.9, 6.0, 6.3, 6.5], [0.9, 6.0, 10.6, 10.8], [5.9, 6.1, 6.3, 10.8]]) G.add(box(x0, x1, 0, 0.012, z0, z1, MT.hazard, { uv: [0.5, 0.5] }));
  // the skipway: two rails on sleepers and concrete piers
  for (const z of INC.zr) { const a = [INC.x0, INC.y0 + 0.14, z], b = [INC.x1 + 0.5, incY(INC.x1 + 0.5) + 0.14, z]; G.add(rod(a, b, 0.07, MT.steel, 5)); }
  const sl = K.boxes(MT.steelD);
  for (let x = INC.x0 + 0.3; x < INC.x1; x += 0.8) sl.add(x - 0.07, x + 0.07, incY(x) + 0.0, incY(x) + 0.1, INC.zr[0] - 0.3, INC.zr[1] + 0.3);
  G.add(sl.build());
  for (const x of [5.0, 8.0, 11.0]) G.add(box(x - 0.45, x + 0.45, 0, incY(x) - 0.02, 7.6, 9.6, MT.pier, { uv: [2.4, 1.2] }));
  // the pocket's catwalk along the back wall and its stair to the floor
  G.add(box(7.5, 12.0, 3.95, 4.05, 14.7, 16.2, MT.tread, { uv: [1, 1] })); handrail(G, MT, [[7.5, 4.05, 14.7], [12.0, 4.05, 14.7]]);
  for (const x of [8.5, 11.5]) G.add(box(x - 0.1, x + 0.1, 0, 3.95, 15.8, 16.0, MT.steel));
  for (let k = 0; k < 14; k++) G.add(box(6.55 + k * 0.07, 7.4 + k * 0.07, k * 0.28, k * 0.28 + 0.06, 15.0, 16.0, MT.tread, { uv: [1, 1] }));
  G.add(rod([6.5, 0, 14.9], [7.5, 3.95, 14.9], 0.04, MT.paint, 4)); G.add(rod([6.5, 0, 16.1], [7.5, 3.95, 16.1], 0.04, MT.paint, 4));
  // hangers from the roof ribs to each trough
  for (let k = 0; k < 3; k++) for (const zz of [10.4, 14.4]) {
    const u = (CH.zs - zz) / (CH.zs - CH.ze), p = chAt(k, u), top = 9.6 - 1.1;
    G.add(rod([p[0], p[1] - 0.3, p[2]], [p[0], top, p[2]], 0.04, MT.steelD, 4));
  }
}
// the three chutes: steel troughs on the slope, each with its queue of lumps and a turn lamp at the gate
function buildChutes(G, anim, lights) {
  for (let k = 0; k < 3; k++) {
    const { L, dir } = CH.k[k], grp = new THREE.Group(); grp.position.copy(V(CH.xs[k], CH.ys, CH.zs));
    grp.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(dir[0], dir[1], -dir[2])); G.add(grp);
    const bt = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(L, 0.06, CH.w), MT.plate)); bt.position.set(L / 2, 0, 0); grp.add(bt);
    for (const s of [-1, 1]) { const sd = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(L, 0.4, 0.05), MT.plate)); sd.position.set(L / 2, 0.2, s * CH.w / 2); grp.add(sd); }
    for (let i = 1; i < 7; i++) { const rib = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.46, CH.w + 0.1), MT.steel)); rib.position.set(i * L / 7, 0.17, 0); grp.add(rib); }
    const gate = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.55, CH.w), MT.paint)); gate.position.set(L - 0.7, 0.3, 0); grp.add(gate);
    const lumps = [], step = (L - 1.0) / 10;
    for (let i = 0; i < CH.n; i++) { const s = 0.46 + 0.16 * ((i * 7 + k * 3) % 3) / 2, m = new THREE.Mesh(new THREE.BoxGeometry(s * 1.8, s * 1.5, s * 1.6), (i + k) % 2 ? MT.ore : MT.oreB); K.shadowed(m); m.rotation.set(0.3 * i, 0.5 * i + k, 0.2 * i); grp.add(m); lumps.push([m, s, ((i * 5 + k) % 5 - 2) * 0.05]); }
    anim.push((t) => { const off = offset(k, t); lumps.forEach(([m, s, jz], i) => { const slot = i + off - 3, x = slot * step + 0.4; m.visible = !(x < 0.1 || x > L - 0.55); m.position.set(x, 0.03 + s * 0.5, jz * 4); }); });
    // the turn lamp on a post beside the gate; red while this chute has the hopper
    const pp = chAt(k, 0.8), lx = pp[0] + 0.5, ly = pp[1] + 0.95, lz = pp[2] - 0.7;
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.14), MT.sigOff); lamp.position.copy(V(lx, ly, lz)); G.add(lamp);
    G.add(rod([lx, ly - 0.1, lz], [lx, pp[1] + 0.2, lz], 0.025, MT.steelD, 4));
    const pl = new THREE.PointLight(0xff6a40, 0, 8, 2); pl.position.copy(V(lx, ly, lz - 0.5)); G.add(pl);
    anim.push((t) => { const on = (((t - k * 4 - 1) % CYC + CYC) % CYC) < 3.4; lamp.material = on ? MT.sigOn : MT.sigOff; pl.intensity = on ? 10 : 0; });
  }
}
function buildSkip(G, anim) {
  const grp = new THREE.Group(); G.add(grp);
  const b = (w, h, d, x, y, z, m) => { const e = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); e.position.set(x, y, z); grp.add(e); return e; };
  b(1.9, 0.08, 1.2, 0, 0.12, 0, MT.hopper); b(1.9, 0.75, 0.07, 0, 0.5, 0.57, MT.hopper); b(1.9, 0.75, 0.07, 0, 0.5, -0.57, MT.hopper); b(0.07, 0.75, 1.2, 0.93, 0.5, 0, MT.hopper); b(0.07, 0.55, 1.2, -0.93, 0.42, 0, MT.hopper);
  for (const x of [-0.65, 0.65]) for (const z of INC.zr.map((zz) => zz - 12.7)) { const w = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 8), MT.steelD)); w.rotation.x = Math.PI / 2; w.position.set(x, 0.02, z); grp.add(w); }
  b(0.1, 0.1, 1.3, 0.93, 0.9, 0, MT.paint);
  const heap = b(1.75, 0.6, 1.05, -0.02, 0.5, 0, MT.ore);
  const rope = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 4), MT.rope)); G.add(rope);
  const fall = [0, 1, 2].map((i) => { const m = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.32), i % 2 ? MT.ore : MT.oreB)); m.visible = false; G.add(m); return m; });
  anim.push((t) => {
    const st = skipState(t), x = HOP.x + st.s * (INC.x1 - HOP.x - 0.3), y = incY(x) + 0.36, z = HOP.z;
    grp.position.copy(V(x, y, z)); grp.rotation.z = INC.ang; grp.scale.setScalar(1.25); heap.visible = st.load > 0.02; heap.scale.y = Math.max(0.01, st.load); heap.position.y = 0.16 + 0.3 * st.load;
    // the rope from the skip's bar to the mouth
    const a = new THREE.Vector3(x + 0.8, y + 0.55, -z), e = new THREE.Vector3(INC.x1 + 0.6, incY(INC.x1 + 0.6) + 0.9, -z), d = e.clone().sub(a);
    rope.position.copy(a).addScaledVector(d, 0.5); rope.scale.set(1, d.length(), 1); rope.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    // batches falling from the spout, one for each chute's turn
    fall.forEach((m, i) => { const u = (((t - i * 4 - 2.4) % CYC) + CYC) % CYC; const on = u < 0.9; m.visible = on; if (on) { const yy = HOP.bot - 0.3 - u * u * 3.2; m.position.copy(V(HOP.x + (i - 1) * 0.12, Math.max(yy, y + 0.5), z)); m.rotation.set(u * 3, u * 2, 0); } });
  });
}
function buildLights(G, anim) {
  const L = [];
  for (const [x, y, z, I] of [[-5.5, 8.5, 11.5, 22], [-0.5, 7.2, 6.4, 40], [5.5, 6.8, 5.2, 34], [-10.5, 8.6, 10.0, 14]]) L.push(workLamp(G, MT, x, y, z, { I, dist: 26, cable: 9.6 - 1.1 - y + 0.25, shadow: x === -0.5 }));
  for (const x of [6.0, 9.5]) { L.push(workLamp(G, MT, x, 8.4, 11.2, { tube: true, colour: 0xd8e6ff, I: 26, dist: 18, cable: 0.4, len: 1.8 })); }
  const hl = workLamp(G, MT, 6.0, 5.6, 6.2, { colour: 0xffc880, I: 22, dist: 14, cable: 3.4 });
  
  anim.push((t) => { L[0].pl.intensity = 34 * (1 + 0.02 * Math.sin(t * 1.3)); });
}
const worlds = new Map();
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildHall(G); buildGantry(G); buildPocket(G, anim); buildChutes(G, anim); buildSkip(G, anim); buildLights(G, anim);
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
const keepPts = () => [[1.2, INC.y0, 7.2], [12.6, incY(12.6) + 1.6, 10.0], [3.4, 6, 10.0], [3.4, 3, 7.2]]; // the skip's travel and the spout's drop
const THUMBS = [
  { label: 'from the gantry: three queues fan down to the hopper, the skip waiting below it', pos: [-6.5, 7.4, 1.3], pitch: -12, vx: 80, vy: 62, f: 135 },
  { label: 'from the bay floor: the fan overhead, the hopper and the incline', pos: [-2.5, 1.7, 2.0], vx: 150, vy: 115, f: 125 },
  { label: 'low beside the skipway: up the incline to the mouth', pos: [5.0, 0.9, 2.0], vx: 104, vy: 108, f: 112 },
  { label: 'from the gantry’s right end: the queues running away left', pos: [10.5, 7.7, 0.0], yaw: -32, pitch: -8, vx: 160, vy: 70, f: 100 },
  { label: 'close on the throat: the spout, the skip and a batch falling', pos: [1.8, 2.4, 3.0], vx: 200, vy: 84, f: 150 },
  { label: 'the whole pocket from the roof ribs: a section through the hall', pos: [-1, 8.6, 1.5], pitch: -22, vx: 150, vy: 72, f: 86 },
];
const LANDED = {
  XB1: 'yes: board-marked walls, ribbed roof slab, a steel-clad bunker, a hopper on four steel legs on a concrete pad and concrete piers under the incline; no timber, brick or sky anywhere.',
  XB2: 'partly: from the gantry (shots 1, 4) three chutes fan into one hopper and each holds a visible queue of grey lumps; the lumps are grey on grey, so the queue reads best close and in the lit stretch, and the batches falling are small.',
  XB3: 'partly: caged bulbs and two cool tubes pool on steel and concrete and the rest falls to black; the bulbs nearest the bunker burn the throat plates to pale yellow, and the hopper’s inside is black.',
  XB4: 'partly: board lines and tie holes show on the walls and piers, plate seams on the chutes and hopper; in the dark halves they dither to flat grey.',
  XB5: 'yes: concrete and steel are grey, yellow is only on the throat plates, hopper rim, rails and hazard borders, red only on the three gate lamps.',
  XB6: 'yes: the lumps shuffle three slots at each chute’s turn with its red lamp lit, a batch drops from the spout, the heap grows, the skip climbs its rope into the dark mouth and returns (18 s cycle).',
};
SCENES['kernel-block/x3t'] = {
  name: "Loading pocket: concrete and steel (three.js)",
  title: "Kernel, block layer: the loading pocket (three.js)",
  card: "BAND 3 into 4: the upper levels of the mountain turning brutalist. The loading pocket: a poured-concrete hall under a ribbed roof, board-marked walls, steel chutes, one hopper, one skip on its incline. Three chutes fan down from a bunker on the back wall, each holding its queue of lumps; the hopper takes one batch at a time and drops it into the skip waiting on the rails; when the skip is full it climbs into the dark mouth on the right and comes back empty. Each chute's turn is marked by a red lamp at its gate. LIGHT: caged work bulbs on cables from the roof ribs, two cool fluorescent tubes over the incline, red signal lamps; no sky. CAMERA: a gantry at the front of the hall looking down the fan of chutes to the hopper (right of the cursor lane); the chutes cross the lane as quiet steel. IDEA: requests queue up in lanes and leave for the disk in batches.",
  layer: "kernel-block",
  mode: 'cga16-muted',
  ramps: R,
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
    { id: "XB5", name: "Grey, with yellow where you are warned", area: "palette", refs: ["r1", "r7"],
      seen: "Concrete halls are grey; paint is for warning.",
      rule: "Grey for the mass, yellow only where a person would be warned, red only for the signal.",
      apply: "Grey ramps with a warm twin; yellow on throat plates, hopper rim, rails and hazard borders; red lamps at the gates." },
    { id: "XB6", name: "A turn, a batch, a climb", area: "motion", refs: ["r5", "r6"],
      seen: "Hoisting is slow and steady: one load, one rope.",
      rule: "One cycle of 18 s: three turns of 4 s, then the skip climbs and returns.",
      apply: "The queue shuffles three slots at each chute turn, a batch falls, the heap grows in the skip, the skip climbs on its rope." },
  ],
  thumbs: THUMBS,
  pick: 0,
  pickWhy: "The fan of chutes crosses the lane as quiet diagonals, the hopper and the waiting skip sit right of the lane in a lit pool, and the hall floor in front is clear for props.",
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
