// kernel-arch/x3t: version X of the descent (owner, 2026-12-21), built standalone in three.js (three/kit.js). See the card.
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
const BANDS = [band1('void'), band2('conc'), band2('steel'), band1('paint'), band1('signal'), band1('green'), band2('ore'), band2('rock'), band1('brass'), band1('lamp'), band1('tube')];
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'cga16-muted' });
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  const T = Object.fromEntries(Object.entries(TEXC).map(([k, f]) => [k, rep(f())]));
  MT = {
    wall: M('conc', '#9a9ea4', { map: T.boards }), floor: M('conc', '#8a8e94', { map: T.slab }), beam: M('conc', '#8c9096', { map: T.boards }),
    rock: M('rock', '#8a8480', { map: T.rock }), rockB: M('rock', '#6c6862', { map: T.rock }),
    plate: M('steel', '#8e949c', { map: T.plate }), steel: M('steel', '#8a9098'), steelD: M('steel', '#555a62'), tread: M('steel', '#7c828a', { map: T.tread }),
    paint: M('paint', '#f4d878'), hazard: M('paint', '#f4d878', { map: T.stripe }), belt: M('steel', '#3c4046', { map: T.grid }),
    brass: M('brass', '#e8c060', { phong: true, shininess: 50, specular: 0x806030 }), iron: M('steel', '#4a4e56', { phong: true, shininess: 30, specular: 0x404040 }),
    redOn: M('signal', '#ff6a50', { emissive: '#e04030' }), redOff: M('signal', '#5a2420'), ambOn: M('paint', '#ffe090', { emissive: '#f0c060' }), ambOff: M('paint', '#6a5a30'),
    grnOn: M('green', '#a6e090', { emissive: '#70c060' }), grnOff: M('green', '#27402c'),
    ore: M('ore', '#b4b4b0'), oreB: M('ore', '#8a8c90'), lamp: M('lamp', '#ffe8b0', { emissive: '#ffd890' }), tube: M('tube', '#e8f0ff', { emissive: '#c8dcff' }), void: M('void', '#000000'),
  };
  MT.lamp.fog = false; MT.tube.fog = false; for (const k of ['redOn', 'ambOn', 'grnOn']) MT[k].fog = false;
}
// ---- the cycle: 16 s. run 0..9, the bell and the red lamp at 9, the belt stopped 9.4..13.6, running again from 14 ----------------------------------------
const CY = 16, V0 = 0.9;
const stopAt = (tt) => (tt < 9 ? 0 : tt < 9.4 ? (tt - 9) / 0.4 : tt < 13.6 ? 1 : tt < 14 ? 1 - (tt - 13.6) / 0.4 : 0); // 1 = stopped
function beltPos(t) { const n = Math.floor(t / CY), tt = t - n * CY; let d = 0;
  const seg = (a, b) => { if (tt > a) d += V0 * (Math.min(tt, b) - a); };
  seg(0, 9); if (tt > 9) d += V0 * (Math.min(tt, 9.4) - 9) * 0.5; if (tt > 13.6) d += V0 * (Math.min(tt, 14) - 13.6) * 0.5; seg(14, 16); return n * 11.4 * V0 / V0 * 1 + d; }
const ringAmp = (t) => { const tt = ((t % CY) + CY) % CY; return tt < 9 ? 0 : Math.exp(-(tt - 9) * 0.55) * Math.min(1, (tt - 9) * 6); };
const lever = (t) => { const tt = ((t % CY) + CY) % CY; return tt < 8.7 ? 0 : tt < 9.1 ? (tt - 8.7) / 0.4 : tt < 13.4 ? 1 : tt < 14.2 ? 1 - (tt - 13.4) / 0.8 : 0; };
const BX0 = -14, BX1 = 7.6, BZ = 7.0, BY = 0.95;
function buildCavern(G) {
  const H = 11;
  G.add(box(-16, 16, -0.6, 0, -6, 12, MT.floor, { uv: [2, 2] }));
  // the back wall: concrete to x 1.5, raw rock beyond and above, a lintel of steel where the one gives way to the other
  G.add(box(-16, 1.5, 0, 7.4, 9.0, 9.6, MT.wall, { uv: [2.4, 1.2] }));
  G.add(rockFace(1.5, 16, -0.6, H + 1, 9.0, 2.2, MT.rock, 3, 18, 14));
  G.add(rockFace(-16, 1.7, 7.3, H + 1, 9.0, 1.6, MT.rockB, 7, 14, 6));
  G.add(box(-16.6, -15.4, 0, H, -6, 12, MT.wall, { uv: [2.4, 1.2] }));
  G.add(box(-16, 16, H + 0.6, H + 1.6, -6, 12, MT.void));
  // the edge of the concrete: a steel post line and lintel
  G.add(box(1.2, 1.7, 0, 7.5, 8.2, 8.9, MT.steel)); G.add(box(-16, 1.7, 7.35, 7.7, 8.2, 8.9, MT.steel));
  // the rock floor: rubble and fallen blocks where the slab ends
  for (let i = 0; i < 9; i++) { const x = 2.5 + hash2(i, 1) * 11, z = 3 + hash2(i, 2) * 4.5, s = 0.4 + hash2(i, 3) * 0.7; G.add(box(x, x + s, 0, s * 0.8, z, z + s, MT.rockB)); }
  G.add(rockFace(15.5, 16, 0, H, -5, 1, MT.rock, 11, 4, 8, 1));
  // steel ribs standing against the rock either side of the belt's mouth
  for (const z of [3.5, 6.0]) { G.add(box(7.6, 8.1, 0, 4.3, z, z + 0.4, MT.steel)); G.add(box(11.0, 11.5, 0, 4.3, z, z + 0.4, MT.steel)); G.add(box(7.6, 11.5, 4.0, 4.4, z, z + 0.4, MT.steel)); }
}
function buildBelt(G, anim) {
  G.add(box(BX0, BX1, BY - 0.45, BY - 0.2, BZ - 0.75, BZ + 0.75, MT.steelD)); G.add(box(BX0, BX1, BY - 0.2, BY - 0.1, BZ - 0.6, BZ + 0.6, MT.belt, { uv: [0.6, 0.6] }));
  for (const z of [-0.7, 0.7]) G.add(box(BX0, BX1, BY - 0.1, BY + 0.2, BZ + z - 0.04, BZ + z + 0.04, MT.steel));
  for (let x = BX0 + 0.6; x < BX1; x += 2.2) for (const z of [-0.7, 0.7]) G.add(box(x - 0.07, x + 0.07, 0, BY - 0.45, BZ + z - 0.07, BZ + z + 0.07, MT.steel));
  G.add(box(7.4, 12.0, 0.1, 3.0, 6.2, 8.2, MT.void)); // the adit it runs into
  const N = 20, lumps = []; for (let i = 0; i < N; i++) { const s = 0.36 + 0.14 * hash2(i, 5), m = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(s * 1.2, s, s), i % 2 ? MT.ore : MT.oreB)); m.rotation.set(i, i * 2, 0); G.add(m); lumps.push([m, s, (hash2(i, 9) - 0.5) * 0.5]); }
  const SP = 1.15, LEN = N * SP;
  anim.push((t) => { const off = beltPos(t); lumps.forEach(([m, s, jz], i) => { const x = BX0 + 0.5 + ((i * SP + off) % LEN); m.visible = x < BX1 - 0.2 && x > BX0 + 0.3; m.position.copy(V(x, BY - 0.1 + s * 0.5, BZ + jz)); }); });
}
function buildStation(G, anim) {
  // the signalman's cabin: concrete, a window facing the belt, a lever frame inside under a lamp
  const cx0 = -10.2, cx1 = -5.2, cz0 = 5.0, cz1 = 8.9, ch = 3.7, wx0 = -9.4, wx1 = -6.0, wy0 = 1.55, wy1 = 3.0;
  G.add(box(cx0, cx1, 0, ch, cz1 - 0.3, cz1, MT.wall, { uv: [2.4, 1.2] })); G.add(box(cx0, cx0 + 0.3, 0, ch, cz0, cz1, MT.wall, { uv: [2.4, 1.2] })); G.add(box(cx1 - 0.3, cx1, 0, ch, cz0, cz1, MT.wall, { uv: [2.4, 1.2] }));
  G.add(box(cx0, cx1, ch - 0.3, ch + 0.4, cz0 - 0.3, cz1, MT.beam, { uv: [2.4, 1.2] }));
  G.add(box(cx0, wx0, 0, ch, cz0, cz0 + 0.3, MT.wall, { uv: [2.4, 1.2] })); G.add(box(wx1, cx1, 0, ch, cz0, cz0 + 0.3, MT.wall, { uv: [2.4, 1.2] }));
  G.add(box(wx0, wx1, 0, wy0, cz0, cz0 + 0.3, MT.wall, { uv: [2.4, 1.2] })); G.add(box(wx0, wx1, wy1, ch, cz0, cz0 + 0.3, MT.wall, { uv: [2.4, 1.2] }));
  G.add(box(wx0 - 0.1, wx1 + 0.1, wy0 - 0.08, wy0, cz0 - 0.25, cz0 + 0.3, MT.steel)); G.add(box(wx0 - 0.1, wx1 + 0.1, wy1, wy1 + 0.08, cz0 - 0.1, cz0 + 0.3, MT.steel));
  G.add(box(wx0 + 1.65, wx0 + 1.75, wy0, wy1, cz0 - 0.04, cz0 + 0.2, MT.steelD)); // a mullion
  // a back wall for the interior, lit warm, and a floor
  G.add(box(cx0, cx1, 0, 0.12, cz0, cz1, MT.floor)); G.add(box(cx0, cx1, 0.12, ch - 0.3, cz1 - 0.31, cz1 - 0.3, MT.plate, { uv: [1, 1] }));
  const levers = [];
  for (let k = 0; k < 4; k++) { const g = new THREE.Group(); g.position.copy(V(-9.0 + k * 0.7, 0.9, cz0 + 0.9)); G.add(g); const sh = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.15, 0.06), MT.iron)); sh.position.y = 0.55; g.add(sh); const kn = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), k === 1 ? MT.redOn : MT.brass); kn.position.y = 1.15; g.add(kn); levers.push(g); }
  G.add(box(-9.4, -6.0, 0.12, 1.0, cz0 + 0.7, cz0 + 1.3, MT.steelD));
  workLamp(G, MT, -7.7, 3.2, cz0 + 1.4, { I: 16, dist: 7, colour: 0xffd49a, cable: 0.4 });
  anim.push((t) => { levers[1].rotation.x = 0.55 * lever(t); });
  // the wire: from the pulled lever out of the window and up the wall through pulleys to the bell's crank
  const wz = 8.55, pts = [[-7.7, 3.0, cz0 + 1.2], [-7.7, 3.1, wz], [-5.0, 4.6, wz], [-2.5, 6.0, wz], [-0.6, 6.4, wz]], wire = [];
  for (let k = 0; k < pts.length - 1; k++) { const r = rod(pts[k], pts[k + 1], 0.02, MT.iron, 4); G.add(r); wire.push(r); }
  for (const p of pts.slice(1, 4)) { const pu = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 10), MT.steel)); pu.rotation.x = Math.PI / 2; pu.position.copy(V(p[0], p[1] - 0.1, wz + 0.02)); G.add(pu); G.add(box(p[0] - 0.04, p[0] + 0.04, p[1] - 0.45, p[1] - 0.1, wz + 0.1, wz + 0.4, MT.steelD)); }
  // the bell on its bracket: a cast-iron bell, the crank pulling its clapper
  const bx = -0.6, by = 6.9, bz = 8.4;
  G.add(box(bx - 0.08, bx + 0.08, by + 0.2, by + 0.8, bz - 0.15, bz + 0.65, MT.steel)); G.add(box(bx - 0.9, bx + 0.9, by + 0.8, by + 1.0, bz + 0.45, bz + 0.65, MT.steel));
  const pivot = new THREE.Group(); pivot.position.copy(V(bx, by + 0.2, bz)); G.add(pivot);
  const prof = [[0.0, 0.7], [0.18, 0.7], [0.3, 0.55], [0.45, 0.2], [0.62, 0.0], [0.72, -0.1], [0.75, -0.2], [0.0, -0.2]].map(([r, y]) => new THREE.Vector2(r, y));
  const bell = K.shadowed(new THREE.Mesh(new THREE.LatheGeometry(prof, 14), MT.iron)); bell.position.y = -0.7; pivot.add(bell);
  const clap = new THREE.Group(); clap.position.y = -0.2; pivot.add(clap); const cr = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 5), MT.steelD)); cr.position.y = -0.45; clap.add(cr); const cb = K.shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 5), MT.steelD)); cb.position.y = -0.95; clap.add(cb);
  const bellLamp = workLamp(G, MT, bx + 2.4, 8.0, bz - 1.4, { I: 22, dist: 10, cable: 2.0 });
  anim.push((t) => { const a = ringAmp(t), s = Math.sin(t * 9); pivot.rotation.z = 0.12 * a * Math.sin(t * 4.4); clap.rotation.z = 0.5 * a * s; });
  // the signal mast: a steel post by the cabin carrying three lamp lenses, red over amber over green
  const mx = -3.4, mz = 7.8, mast = new THREE.Group(); mast.position.copy(V(mx, 0, mz)); G.add(mast);
  const post = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.6, 0.22), MT.steel)); post.position.y = 2.3; mast.add(post);
  const hd = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.1, 0.42), MT.steelD)); hd.position.set(0, 5.1, 0); mast.add(hd);
  const lens = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.06), MT.redOff); m.position.set(0, 5.75 - i * 0.65, 0.22); mast.add(m); return m; });
  for (const dz of [0.3]) { const hood = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.2), MT.steelD)); }
  const redL = new THREE.PointLight(0xff4030, 0, 12, 2); redL.position.set(0, 5.5, 0.9); mast.add(redL); const grnL = new THREE.PointLight(0xa0e890, 4, 8, 2); grnL.position.set(0, 4.5, 0.9); mast.add(grnL);
  anim.push((t) => { const tt = ((t % CY) + CY) % CY, stop = tt >= 9.0 && tt < 13.8; lens[0].material = stop ? MT.redOn : MT.redOff; lens[1].material = MT.ambOff; lens[2].material = stop ? MT.grnOff : MT.grnOn; redL.intensity = stop ? 26 : 0; grnL.intensity = stop ? 0 : 5; });
  G.add(box(mx - 0.4, mx + 0.4, 0, 0.25, mz - 0.4, mz + 0.4, MT.floor));
}
function buildLights(G, anim) {
  workLamp(G, MT, -12.5, 5.6, 6.0, { I: 24, dist: 16, cable: 5.2 });
  workLamp(G, MT, 4.0, 5.2, 4.8, { I: 26, dist: 14, cable: 5.8, colour: 0xffd8a0 });
  workLamp(G, MT, -2.0, 3.4, 4.2, { I: 22, dist: 11, cable: 7.6, shadow: true });
  workLamp(G, MT, 10.0, 4.6, 4.0, { I: 16, dist: 12, cable: 6.4 });
  workLamp(G, MT, -5.5, 4.4, 4.2, { tube: true, colour: 0xd8e6ff, I: 12, dist: 9, cable: 6.4, len: 1.8 });
}
const worlds = new Map();
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildCavern(G); buildBelt(G, anim); buildStation(G, anim); buildLights(G, anim);
  scene.add(new THREE.HemisphereLight(0x3a4658, 0x0c0c10, 1.1));
  scene.fog = new THREE.Fog(0x000000, 14, 46);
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
const keepPts = () => [[-1.0, 8.0, 8.0], [0.6, 5.5, 8.0], [-4.2, 6.9, 7.2], [-2.6, 0, 7.4]]; // the bell's swing and the mast's lamps
const THUMBS = [
  { label: 'the wall: cabin, bell and lamp mast in concrete, the rock beginning at the right, the belt along the foot', pos: [-2.0, 2.2, -4.0], vx: 140, vy: 92, f: 96 },
  { label: 'the mast, the bell and its wire from across the floor', pos: [-2.2, 2.4, 0.2], vx: 118, vy: 90, f: 140 },
  { label: 'from the belt’s end: the lamp mast, the belt running to the cabin and the bell', pos: [6.8, 1.9, 1.0], yaw: -36, vx: 130, vy: 88, f: 100 },
  { label: 'low under the mast: the lamps and the bell against the rock', pos: [-3.4, 0.8, 4.2], pitch: 24, vx: 100, vy: 80, f: 95 },
  { label: 'the signalman’s window: the levers behind it, the wire going out', pos: [-7.7, 2.0, -2.5], vx: 150, vy: 84, f: 170 },
  { label: 'high from the rock side: the concrete wall and the belt below', pos: [12.5, 9.0, -1.0], yaw: -32, pitch: -17, vx: 150, vy: 70, f: 86 },
];
const LANDED = {
  XA1: 'yes: a concrete cabin with a window and four levers, a wire up the wall through three pulleys to a cast-iron bell, a mast with three lenses; the wire and bell move with the lever.',
  XA2: 'yes: the board-marked wall stops at a steel lintel and raw rock continues to the right and above; rubble and steel ribs stand at the adit.',
  XA3: 'partly: caged bulbs and a tube pool on the wall and floor, the red lens throws its own light on the wall when it comes on; the right half of the cavern is nearly black.',
  XA4: 'partly: boards and tie holes read on the wall and cabin; the rock is a displaced mesh with patch texture and reads as rock but a bit orange.',
  XA5: 'partly: rock is the only warm mass and red only the stop lens, as intended, but the cga16-muted warm ramp makes the rock more orange than raw stone.',
  XA6: 'yes: 16 s cycle: the lever swings, the bell and clapper ring and decay, the lens goes red and the belt slows to a stop for 4 s, then runs again.',
};
SCENES['kernel-arch/x3t'] = {
  name: "Signal station: a pull stops everything (three.js)",
  title: "Kernel, interrupts: the shaft signal station (three.js)",
  card: "BAND 3 into 4: where the poured concrete gives way to raw rock. The shaft signal station: a concrete wall with the signalman's cabin, a lamp mast and a cast-iron bell on a bracket, a bell wire running up the wall through pulleys, and a belt of ore along its foot that runs into a dark adit in the rock at the right. Every sixteen seconds the signalman pulls a lever, the wire jerks, the bell rings, the mast turns red and the belt stops dead until the bell is done; then green, and the ore runs again. LIGHT: caged work bulbs, one cool tube, the cabin's warm lamp, the red lens of the mast; no sky. CAMERA: a wide frontal view of the wall from across the floor; the mast and bell stand left of the cursor lane, the rock right of it. IDEA: an interrupt: a signal arrives and stops everything until it is handled.",
  layer: "kernel-arch",
  mode: 'cga16-muted',
  ramps: R,
  s2: { default: 0.88, lamp: 1, tube: 1, signal: 1, void: 1, brass: 1 },
  takes: [
    { id: "XA1", name: "A signal station on a wall", area: "form", refs: ["r1", "r2", "r6"],
      seen: "Interlocking machines (r1, r2) are a row of levers in a cabin with a window onto the track; a model board (r6) shows each section by a lamp.",
      rule: "The interrupt is an event with a person at one end and a bell at the other.",
      apply: "A concrete cabin with a window and four levers inside, a wire to a cast-iron bell, a mast with red, amber and green lenses." },
    { id: "XA2", name: "Concrete giving way to rock", area: "form", refs: ["r7", "r8", "r10"],
      seen: "A concrete ramp (r7); a salt-mine chamber (r10) whose rock is cut but raw; rock texture (r8).",
      rule: "The upper levels turn geological: the same hall, but the wall runs out into rock.",
      apply: "A board-marked wall to x 1.5 m with a steel lintel, raw rock face beyond and above it, rubble and ribs at the adit." },
    { id: "XA3", name: "Work light, one red", area: "light", refs: ["r5", "r6"],
      seen: "One bulb on a concrete floor (r5); the model board (r6) shows only what is called.",
      rule: "A few caged bulbs, a cool tube, and one red lens that lights up when the signal is on.",
      apply: "Four bulbs, a tube, the cabin lamp, a shadow-casting bulb at the centre; the red lens has its own point light." },
    { id: "XA4", name: "Formwork, plate and rock", area: "texture", refs: ["r7", "r8", "r9"],
      seen: "Concrete keeps its form-board lines; rock is irregular; plate shows seams.",
      rule: "Concrete in courses, rock in patches, steel in panels.",
      apply: "Boards and tie holes on the wall and cabin, a displaced rock mesh with patch texture, plate on the cabin back." },
    { id: "XA5", name: "Grey, rock brown and one red", area: "palette", refs: ["r8", "r10"],
      seen: "Rock reads warm against grey concrete.",
      rule: "Rock is the only warm mass; red is only the stop signal.",
      apply: "Concrete grey ramps; rock in a grey-brown ramp; red and green lenses." },
    { id: "XA6", name: "A pull, a ring, a stop", area: "motion", refs: ["r1", "r3"],
      seen: "A bell rings and decays; a lever travels once.",
      rule: "A 16 s cycle: run, pull, ring, stop, run.",
      apply: "The lever swings, the bell and clapper swing and decay, the lens goes red, the belt slows to a halt for 4 s and starts again." },
  ],
  thumbs: THUMBS,
  pick: 0,
  pickWhy: "The cabin, bell and lamp mast stand left of the lane, the wall runs out into raw rock on the right, and the belt along the foot is the thing that stops; the floor in front is clear for props.",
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
