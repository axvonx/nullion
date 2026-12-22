// kernel-arch/z5-3t (round 12, from z4-3t: the room back to a moody kernel level, the lens lights short-range with a high decay, every room ramp capped below the page's bloom threshold so only the lit lens blooms). Was: kernel-arch/z4-3t (round 11, from z3t: no halo rings, bezel, glare cross or floor pool; the lit lens itself is the palette's brightest step; the lamps brighter; flicker rare): Y with one signal only: the little mast light is gone, the big three-lens gantry shows exactly one aspect (red, amber or green) and is vivid, flickering with the lamps around it (owner, 2026-12-21). Standalone three.js (three/kit.js). See the card.
{
const K = T3, { THREE, V, box, poly, mat, hash2, tnoise, canvasTex } = K;
const fr = (v) => v - Math.floor(v), cl = (v, a, b) => Math.max(a, Math.min(b, v));
const PU = SP_PAL['cga16-muted'], gr = PU.grey, wm = PU.warm, rd = PU.red, bl = PU.blue, gn = PU.green, cy = PU.cyan;
// ---- ramps: cga16-muted families. Concrete and steel are grey with a warm twin where a bulb reaches ----------------------------------
// Z5: every ramp of the room stops below the page's bloom threshold (its top step, after the Keep grade's dim, has a
// luminance under 0.40): grey to gr[4], warm to wm[3], red to rd[3], green and cyan to their middle steps. Only the
// lens bands carry brighter colours, so the lit lens is the brightest thing in the frame and the only thing that blooms.
const R = {
  void: [gr[0], gr[0], gr[1]],
  conc: [gr[0], gr[1], rd[0], rd[1], rd[2], rd[3]], 'conc~w': [gr[0], gr[1], rd[0], rd[1], rd[2], rd[3], wm[3]],
  steel: [gr[0], gr[1], gr[2], gr[3], gr[4]], 'steel~w': [gr[0], gr[1], gr[2], gr[3], gr[4], wm[3]],
  paint: [wm[0], wm[1], wm[2], wm[3]],
  signal: [rd[0], rd[1], rd[2], rd[3]],
  ore: [gr[0], gr[1], gr[2], gr[3], gr[4]], 'ore~w': [gr[0], gr[1], gr[2], gr[3], gr[4], wm[3]],
  green: [gn[0], gn[1], gn[2]], blue: [bl[0], bl[1], bl[2], bl[3]], cyan: [cy[0], cy[1], cy[2]], magenta: [PU.magenta[0], PU.magenta[1], PU.magenta[2], PU.magenta[3]],
  rock: [gr[0], rd[0], gr[1], rd[1], wm[0], rd[2]], 'rock~w': [gr[0], rd[0], rd[1], wm[0], rd[2], wm[2], wm[3]], brass: [wm[0], wm[1], wm[2], wm[3]],
  lamp: [wm[2], wm[3]], vein: [rd[1], rd[2], rd[3]], tube: [gr[3], gr[4], cy[2]],
  // the lens bands: dark glass, then the lit colour (a light tint of the hue, luminance 0.50 to 0.61 after the grade)
  // the critters' own band (props page only; nothing in the set piece uses it): the spurious bugs' sprite colours
  critter: [gr[0], gr[3], gr[4], gr[5], rd[1], rd[2], rd[3], rd[4], wm[3], wm[4], wm[5]],
  lensR: [rd[1], rd[3], rd[4], '#ffa890'], lensA: [wm[1], wm[3], '#ffd860'], lensG: [gn[1], gn[3], '#98f088'],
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
  // rust-streaked board concrete: the boards plus vertical run-off streaks and rivet-like tie holes
  rust: () => canvasTex(64, (x, y) => { const r = Math.floor(y / 16); if (y % 16 === 0) return 0.66; if (x % 32 === 16 && y % 16 === 8) return 0.55; const st = tnoise(x / 3, y / 40, 31); return 0.9 + (hash2(r, Math.floor(x / 32)) - 0.5) * 0.14 - Math.max(0, st - 0.55) * 0.5 + (tnoise(x / 14, y / 14, 5) - 0.5) * 0.1; }),
  // brick-bond lining (stretcher bond) for the cabin's lower course and the arch piers
  brick: () => canvasTex(64, (x, y) => { const row = Math.floor(y / 8), xo = (x + (row % 2) * 8) % 16; if (y % 8 === 0 || xo === 0) return 0.6; return 0.86 + (hash2(Math.floor((x + (row % 2) * 8) / 16), row) - 0.5) * 0.22; }),
  tile: () => canvasTex(64, (x, y) => (x % 16 === 0 || y % 16 === 0 ? 0.55 : 0.95 + (hash2(Math.floor(x / 16), Math.floor(y / 16)) - 0.5) * 0.1)),
  marble: () => canvasTex(64, (x, y) => 0.88 + (tnoise(x / 10 + y / 30, y / 6, 41) - 0.5) * 0.22 - (Math.abs(tnoise(x / 20, y / 20, 43) - 0.5) < 0.03 ? 0.25 : 0)),
  cloth: () => canvasTex(32, (x, y) => 0.8 + ((x + y) % 2 ? 0.1 : 0) + (tnoise(x / 6, y / 6, 51) - 0.5) * 0.3),
  paper: () => canvasTex(32, (x, y) => (y % 5 === 0 ? 0.7 : 0.97) - (x === 3 ? 0.3 : 0)),
  glass: () => canvasTex(32, (x, y) => 0.7 + 0.3 * Math.max(0, 1 - Math.hypot(x - 10, y - 9) / 10)),
  // a lit screen: a trace diagram, bright lines on dark
  screen: () => canvasTex(64, (x, y) => { const h = (y % 16 === 8 && x > 6 && x < 58) || (x % 24 === 12 && y > 8 && y < 56); const nd = x % 24 === 12 && y % 16 === 8; return nd ? 1 : h ? 0.85 : 0.18 + (y % 2 ? 0.04 : 0); }),
  sign: () => canvasTex(64, (x, y) => { const bar = (x > 6 && x < 14 && y > 10 && y < 54) || (x > 20 && x < 28 && y > 10 && y < 54) || (x > 34 && x < 58 && ((y > 10 && y < 18) || (y > 28 && y < 36) || (y > 46 && y < 54))); return bar ? 0.2 : 1.0; }),
  grate: () => canvasTex(16, (x, y) => ((x % 4 < 2) !== (y % 8 < 4) ? 0.5 : 1.0)),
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
const BANDS = [band1('vein'), band1('void'), band2('conc'), band2('steel'), band1('paint'), band1('signal'), band1('green'), band2('ore'), band2('rock'), band1('brass'), band1('lamp'), band1('tube'), band1('lensR'), band1('lensA'), band1('lensG'), band1('critter')];
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'cga16-muted' });
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  const T = Object.fromEntries(Object.entries(TEXC).map(([k, f]) => [k, rep(f())]));
  MT = {
    wall: M('conc', '#b49088', { map: T.rust }), brick: M('conc', '#b0786a', { map: T.brick }), grate: M('steel', '#6a6e76', { map: T.grate }), vein: M('vein', '#ff7a58', { emissive: '#ff5030' }), veinD: M('vein', '#6a2018'), puddle: K.water(B('conc'), '#7a4a50', { shine: 140, dark: 0.9 }), foam: M('conc', '#c88a78'), tileM: M('paint', '#d8c4a0', { map: T.tile, phong: true, shininess: 70, specular: 0x605040 }), marble: M('conc', '#d8c4c0', { map: T.marble, phong: true, shininess: 90, specular: 0x907070 }),
    cloth: M('green', '#4a6a44', { map: T.cloth }), paper: M('paint', '#e8dcc0', { map: T.paper }), glassOn: M('signal', '#ffb8a8', { emissive: '#ff6048', emissiveIntensity: 3.2, map: T.glass }), glassAm: M('paint', '#fff8c8', { emissive: '#ffd860', emissiveIntensity: 3.2, map: T.glass }), glassGn: M('green', '#b8ffc0', { emissive: '#70ff80', emissiveIntensity: 3.2, map: T.glass }),
    screen: M('tube', '#c8e0ff', { emissive: '#90c8ff', map: T.screen }), sign: M('paint', '#f4e8d0', { map: T.sign, phong: true, shininess: 80, specular: 0x808080 }), neon: M('vein', '#ff9080', { emissive: '#ff6048' }),
    drum: M('signal', '#8a3428', { phong: true, shininess: 25, specular: 0x402820 }), floor: M('conc', '#8a7c80', { map: T.slab }), beam: M('conc', '#8c7c7c', { map: T.rust }),
    rock: M('rock', '#a8786a', { map: T.rock }), rockB: M('rock', '#7a5048', { map: T.rock }),
    plate: M('steel', '#8e949c', { map: T.plate }), steel: M('steel', '#8a9098'), steelD: M('steel', '#555a62'), tread: M('steel', '#7c828a', { map: T.tread }),
    paint: M('paint', '#f4d878'), hazard: M('paint', '#f4d878', { map: T.stripe }), belt: M('steel', '#3c4046', { map: T.grid }),
    brass: M('brass', '#e8c060', { phong: true, shininess: 50, specular: 0x806030 }), iron: M('steel', '#4a4e56', { phong: true, shininess: 30, specular: 0x404040 }),
    redOn: M('signal', '#ff6a50', { emissive: '#e04030' }), redOff: M('signal', '#5a2420'), ambOn: M('paint', '#ffe090', { emissive: '#f0c060' }), ambOff: M('paint', '#3a2c14'),
    haloR: M('signal', '#c03828', { emissive: '#901808' }), haloA: M('paint', '#c08828', { emissive: '#a06810' }), haloG: M('green', '#38a048', { emissive: '#188830' }), poolR: M('signal', '#a02a1c', { emissive: '#801408' }), poolA: M('paint', '#684414', { emissive: '#482c06' }), poolG: M('green', '#1c4c26', { emissive: '#0c3a14' }),
    grnOn: M('green', '#a6e090', { emissive: '#70c060' }), grnOff: M('green', '#27402c'),
    ore: M('ore', '#b4b4b0'), oreB: M('ore', '#8a8c90'), lamp: M('lamp', '#ffe8b0', { emissive: '#ffd890' }), tube: M('tube', '#e8f0ff', { emissive: '#c8dcff' }), void: M('void', '#000000'),
  };
  // lamp lenses: unlit basic materials at the lightest palette step of their hue; a darker rim inside the disc (no rings outside it)
  { const rimTex = K.canvasTex(32, (x, y) => { const r = Math.hypot((x + 0.5) / 32 - 0.5, (y + 0.5) / 32 - 0.5) * 2; return r < 0.55 ? 1 : 1 - 0.5 * Math.min(1, (r - 0.55) / 0.4); });
    const lamp = (band, hex) => { const b = new THREE.MeshBasicMaterial({ color: hex, map: rimTex }); b.fog = false; b.userData = { band: B(band), flat: hex }; return b; };
    MT.glassOn = lamp('lensR', '#ffa890'); MT.glassAm = lamp('lensA', '#ffd860'); MT.glassGn = lamp('lensG', '#98f088');
    MT.redOff = lamp('lensR', rd[1]); MT.ambOff = lamp('lensA', wm[1]); MT.grnOff = lamp('lensG', gn[1]); } // the dark lenses are unlit too, so the lit lens's spill cannot wash them out
  MT.vein.fog = false; for (const k of ['glassOn', 'glassAm', 'glassGn', 'screen', 'neon']) MT[k].fog = false; MT.lamp.fog = false; MT.tube.fog = false; for (const k of ['haloR', 'haloA', 'haloG', 'poolR', 'poolA', 'poolG', 'glassOn', 'glassAm', 'glassGn']) MT[k].fog = false; for (const k of ['redOn', 'ambOn', 'grnOn']) MT[k].fog = false;
}
// ---- the cycle: 16 s. run 0..9, the bell and the red lamp at 9, the belt stopped 9.4..13.6, running again from 14 ----------------------------------------
const CY = 16, V0 = 0.9;
const stopAt = (tt) => (tt < 9 ? 0 : tt < 9.4 ? (tt - 9) / 0.4 : tt < 13.6 ? 1 : tt < 14 ? 1 - (tt - 13.6) / 0.4 : 0); // 1 = stopped
function beltPos(t) { const n = Math.floor(t / CY), tt = t - n * CY; let d = 0;
  const seg = (a, b) => { if (tt > a) d += V0 * (Math.min(tt, b) - a); };
  seg(0, 9); if (tt > 9) d += V0 * (Math.min(tt, 9.4) - 9) * 0.5; if (tt > 13.6) d += V0 * (Math.min(tt, 14) - 13.6) * 0.5; seg(14, 16); return n * 11.4 * V0 / V0 * 1 + d; }
const ringAmp = (t) => { const tt = ((t % CY) + CY) % CY; return tt < 9 ? 0 : Math.exp(-(tt - 9) * 0.55) * Math.min(1, (tt - 9) * 6); };
const lever = (t) => { const tt = ((t % CY) + CY) % CY; return tt < 8.7 ? 0 : tt < 9.1 ? (tt - 8.7) / 0.4 : tt < 13.4 ? 1 : tt < 14.2 ? 1 - (tt - 13.4) / 0.8 : 0; };
// the one signal: exactly one aspect at a time. 'g' running, 'a' amber (warning before a stop, caution before running), 'r' stopped
const aspect = (t) => { const tt = ((t % CY) + CY) % CY; return tt < 8.4 ? 'g' : tt < 9.0 ? 'a' : tt < 13.8 ? 'r' : tt < 14.4 ? 'a' : 'g'; };
// a flicker in 0.55..1: slow wander plus fast jitter, per seed; the same at every frame time
const flick = (t, k, d = 1) => { const per = 8 + 7 * fr(Math.sin(k * 12.9898) * 43758.5453), u = fr((t + per * fr(k * 0.37)) / per) * per; return u < 0.45 ? 1 - cl(d, 0, 1) * 0.75 * Math.pow(Math.sin(Math.PI * u / 0.45), 2) * (0.6 + 0.4 * Math.sin(u * 60)) : 1; }; // a brief dip every 8-15 s, steady between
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
// glowing traces: the wall's reinforcement shows as circuit routes; lit segments run along them and pulse at the bell
function buildTraces(G, anim) {
  const z = 8.93, routes = [
    [[-16, 5.8], [-14, 5.8], [-14, 4.6], [-12.4, 4.6], [-12.4, 3.4], [-10.6, 3.4]],
    [[-16, 2.2], [-13.6, 2.2], [-13.6, 1.0], [-11.2, 1.0]],
    [[-4.6, 1.0], [-3.0, 1.0], [-3.0, 2.4], [-1.4, 2.4], [-1.4, 3.6], [1.2, 3.6]],
    [[-4.8, 0.5], [-4.8, 0.2], [1.2, 0.2]],
    [[-16, 7.0], [-9.0, 7.0], [-9.0, 7.1]],
  ], lit = [];
  routes.forEach((r, ri) => { for (let k = 0; k < r.length - 1; k++) { const [a, b] = [r[k], r[k + 1]], x0 = Math.min(a[0], b[0]) - 0.03, x1 = Math.max(a[0], b[0]) + 0.03, y0 = Math.min(a[1], b[1]) - 0.03, y1 = Math.max(a[1], b[1]) + 0.03;
    const on = (ri + k) % 3 !== 1; G.add(box(x0, x1, y0, y1, z - 0.04, z, on ? MT.vein : MT.veinD)); if (on) lit.push(box(x0, x1, y0, y1, z - 0.04, z, MT.vein)); }
    const e = r[r.length - 1]; G.add(box(e[0] - 0.1, e[0] + 0.1, e[1] - 0.1, e[1] + 0.1, z - 0.07, z, MT.vein)); });
  workLamp(G, MT, -13.0, 3.3, 8.2, { colour: 0xff6a40, I: 5, dist: 6, cable: 0 });
  workLamp(G, MT, -2.4, 1.6, 8.2, { colour: 0xff6a40, I: 4, dist: 5, cable: 0 });
}
// detail: pier columns (depth), pipe runs, cable tray, drums, grating, a wet patch that mirrors the lamps, hanging chain
function buildDetail(G, anim) {
  for (const x of [-11.5, 5.6]) { G.add(box(x - 0.35, x + 0.35, 0, 8.2, 0.7, 1.4, MT.brick, { uv: [2, 4] })); G.add(box(x - 0.5, x + 0.5, 0, 0.25, 0.55, 1.55, MT.steelD)); G.add(box(x - 0.5, x + 0.5, 7.9, 8.2, 0.55, 1.55, MT.steelD)); }
  // a steel girder joining the piers at the lintel line, riveted plate
  G.add(box(-11.5, 5.6, 8.0, 8.5, 0.8, 1.3, MT.plate, { uv: [8, 0.5] }));
  // pipe runs on the back wall (two diameters), brackets every 2.4 m
  for (const [y, r, m] of [[7.05, 0.16, MT.iron], [6.65, 0.1, MT.brass]]) { G.add(rod([-16, y, 8.75], [1.6, y, 8.75], r, m, 8)); for (let x = -15; x < 1.6; x += 2.4) G.add(box(x - 0.05, x + 0.05, y - r - 0.1, y + r + 0.05, 8.75, 8.95, MT.steelD)); }
  // cable tray under the pipes
  G.add(box(-16, 1.4, 6.0, 6.08, 8.55, 8.95, MT.grate, { uv: [10, 0.4] })); for (let x = -15.5; x < 1.4; x += 1.6) G.add(box(x, x + 0.05, 5.6, 6.0, 8.55, 8.62, MT.steelD));
  // steel grating walkway along the foot of the wall
  G.add(box(-16, -11.7, 0, 0.1, 7.5, 8.9, MT.grate, { uv: [4, 1.2] })); G.add(box(-4.4, 1.4, 0, 0.1, 8.0, 8.9, MT.grate, { uv: [5, 1] }));
  // oil drums in the foreground and at the rubble
  const drums = [[-14.2, 3.2], [-13.4, 3.7], [2.6, 5.4], [4.6, 3.4], [-8.4, 3.0]];
  drums.forEach(([x, z], i) => { const d = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.9, 10), MT.drum)); d.position.copy(V(x, 0.45, z)); G.add(d);
    for (const yy of [0.2, 0.7]) { const rg = new THREE.Mesh(new THREE.TorusGeometry(0.345, 0.025, 4, 12), MT.steelD); rg.rotation.x = Math.PI / 2; rg.position.copy(V(x, yy, z)); G.add(rg); }
    if (i % 2 === 0) { const st = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.9, 10), MT.drum)); st.position.copy(V(x + 0.7, 0.45, z + 0.2)); G.add(st); } });
  // a wet patch in the floor between the piers: a glossy sheet that mirrors the bulbs and the red lens
  const pd = K.waterSurface(-8.5, 1.5, 0.6, 3.4, 0.02, MT.puddle, MT.foam, { edges: '', edgeW: 0.1 }); G.add(pd.group); anim.push((t) => pd.tick(t));
  // hanging chain and hook under the bulb at the centre
  for (let i = 0; i < 10; i++) { const l = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 4, 8), MT.steelD)); l.position.copy(V(3.0, 6.0 - i * 0.14, 5.5)); l.rotation.y = i % 2 ? 1.57 : 0; G.add(l); }
  G.add(box(2.94, 3.06, 4.4, 4.6, 5.45, 5.55, MT.iron));
  // ore wagon rail stubs and sleepers at the adit
  for (let x = 6.4; x < 12; x += 0.7) G.add(box(x, x + 0.18, 0, 0.06, 5.0, 7.2, MT.rockB));
  for (const z of [5.5, 6.7]) G.add(box(6.4, 12, 0.06, 0.12, z, z + 0.08, MT.iron));
}
// the hero objects: a signal gantry (a steel portal with three big glass lenses, the red one lit on a stop) and a lit trace screen with an enamel sign
function buildHero(G, anim) {
  const gz = 4.6, xa = -9.2, xb = 4.6;
  for (const x of [xa, xb]) { G.add(box(x - 0.3, x + 0.3, 0, 9.2, gz - 0.3, gz + 0.3, MT.plate, { uv: [1, 6] })); G.add(box(x - 0.6, x + 0.6, 0, 0.3, gz - 0.6, gz + 0.6, MT.marble, { uv: [1, 1] })); }
  G.add(box(xa - 0.4, xb + 0.4, 8.6, 9.5, gz - 0.35, gz + 0.35, MT.plate, { uv: [10, 1] }));
  G.add(box(xa, xb, 7.9, 8.0, gz + 0.25, gz + 0.4, MT.brass));
  const lx0 = [-6.0, -2.4, 1.2];
  const LIT = ['#ffa890', '#ffd860', '#98f088'], DARK = [rd[1], wm[1], gn[1]], lens = [];
  [-6.0, -2.4, 1.2].forEach((x, i) => { const hood = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.6, 18, 1, true), MT.steelD)); hood.rotation.x = Math.PI / 2; hood.position.copy(V(x, 6.6, gz - 0.5)); G.add(hood);
    const bk = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.2, 18), MT.iron)); bk.rotation.x = Math.PI / 2; bk.position.copy(V(x, 6.6, gz - 0.2)); G.add(bk);
    const l = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.12, 18), (() => { const src = [MT.glassOn, MT.glassAm, MT.glassGn][i], c = src.clone(); c.userData = src.userData; c.fog = false; return c; })()); l.rotation.x = Math.PI / 2; l.position.copy(V(x, 6.6, gz - 0.74)); G.add(l); lens.push(l);
    G.add(box(x - 0.04, x + 0.04, 7.9, 8.6, gz + 0.1, gz + 0.2, MT.steelD)); });
  // one point light per aspect, in front of and a little off each lens, so the lit lens throws its colour on the hoods, floor and wall
  // blaze: per lens a stepped halo (two bands, 2.6x the lens), a white-hot core, a glare cross, a coloured pool on the floor and a stripe on the gantry beam; all shown only for the lit aspect
  const spill = [0xff3a24, 0xffc030, 0x40ff68].map((c, i) => { const mk = (y, z) => { const l = new THREE.PointLight(c, 0, 4, 2.5); l.position.copy(V(lx0[i], y, z)); G.add(l); return l; }; return [mk(6.6, gz + 1.6), mk(5.4, gz - 1.3)]; });
  const cols = [0xff2c18, 0xffb020, 0x30ff58], lx = lx0, lights = cols.map((c, i) => { const l = new THREE.PointLight(c, 0, 4.2, 2.5); l.position.copy(V(lx[i], 6.6, gz - 1.9)); G.add(l); return l; });
  // a halo disc behind each lens, lit only with its aspect (a bloom stand-in that the palette keeps)
  anim.push((t) => {
    const a = aspect(t), on = a === 'r' ? 0 : a === 'a' ? 1 : 2, kk = (a === 'r' ? 0 : a === 'a' ? 1 : 2);
    for (let i = 0; i < 3; i++) { const lit = i === (a === 'r' ? 0 : a === 'a' ? 1 : 2); lens[i].material.color.set(lit ? LIT[i] : DARK[i]); lights[i].intensity = lit ? 50 * flick(t, i + 1, 1) : 0; for (const l of spill[i]) l.intensity = lit ? 30 * flick(t, i + 1, 1) : 0; }
  });
  // an enamel sign and a lit screen on the wall: a trace diagram
  G.add(box(-15.2, -11.6, 3.2, 5.6, 8.84, 8.9, MT.steelD)); G.add(box(-15.0, -11.8, 3.4, 5.4, 8.8, 8.84, MT.screen, { uv: [1, 1] }));
  G.add(box(-0.9, 1.3, 3.5, 4.5, 8.8, 8.9, MT.sign, { uv: [1, 1] }));
  // a neon ring on the wall above the cabin
  const nr = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.05, 6, 24), MT.neon); nr.position.copy(V(-7.7, 5.5, 8.7)); G.add(nr);
  // stone plinth and a tarp-covered crate stack, paper stacks on the cabin sill
  G.add(box(-1.4, 0.4, 0, 0.5, 5.6, 6.6, MT.rockB, { uv: [1, 1] })); G.add(box(-1.2, 0.2, 0.5, 0.58, 5.75, 6.45, MT.marble, { uv: [1, 1] }));
  G.add(box(-13.8, -12.2, 0, 1.0, 5.2, 6.4, MT.cloth, { uv: [2, 2] })); G.add(box(-13.6, -12.6, 1.0, 1.3, 5.4, 6.2, MT.cloth, { uv: [1, 1] }));
  G.add(box(-9.0, -8.4, 1.0, 1.12, cz0s + 0.1, cz0s + 0.6, MT.paper, { uv: [1, 1] }));
  // tiled dado along the left wall's foot
  G.add(box(-16, -11.7, 0.1, 1.5, 8.88, 8.95, MT.tileM, { uv: [6, 1.2] }));
}
const cz0s = 5.0;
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
  G.add(box(cx0 - 0.05, cx1 + 0.05, 0, 0.9, cz0 - 0.05, cz0 + 0.02, MT.brick, { uv: [2, 1] }));
  const levers = [];
  for (let k = 0; k < 4; k++) { const g = new THREE.Group(); g.position.copy(V(-9.0 + k * 0.7, 0.9, cz0 + 0.9)); G.add(g); const sh = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.15, 0.06), MT.iron)); sh.position.y = 0.55; g.add(sh); const kn = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), k === 1 ? MT.redOn : MT.brass); kn.position.y = 1.15; g.add(kn); levers.push(g); }
  G.add(box(-9.4, -6.0, 0.12, 1.0, cz0 + 0.7, cz0 + 1.3, MT.steelD));
  workLamp(G, MT, -7.7, 3.2, cz0 + 1.4, { I: 14, dist: 7, colour: 0xffd49a, cable: 0.4 });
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
  const bellLamp = workLamp(G, MT, bx + 2.4, 8.0, bz - 1.4, { I: 20, dist: 10, cable: 2.0 });
  anim.push((t) => { const a = ringAmp(t), s = Math.sin(t * 9); pivot.rotation.z = 0.12 * a * Math.sin(t * 4.4); clap.rotation.z = 0.5 * a * s; });
}
function buildLights(G, anim) {
  // the bulbs near the gantry stutter with the signal; the far one is steady. Lit by the same flicker so the room breathes with the lenses.
  const L = [workLamp(G, MT, -12.5, 5.6, 6.0, { I: 24, dist: 16, cable: 5.2 }), workLamp(G, MT, 3.0, 5.2, 4.8, { I: 12, dist: 12, cable: 5.8, colour: 0xffd8a0 }),
    workLamp(G, MT, -2.0, 3.4, 4.2, { I: 22, dist: 11, cable: 7.6, shadow: true }), workLamp(G, MT, 10.0, 4.6, 4.0, { I: 16, dist: 12, cable: 6.4 }),
    workLamp(G, MT, -5.5, 4.4, 4.2, { tube: true, colour: 0xd8e6ff, I: 12, dist: 9, cable: 6.4, len: 1.8 })];
  const I0 = L.map((l) => l.pl.intensity * 0.9);
  anim.push((t) => { L.forEach((l, i) => { if (i === 3) { l.pl.intensity = I0[i]; return; } const f = flick(t, 10 + i * 1.7, 0.9); l.pl.intensity = I0[i] * f; }); });
}
// ---- titles (round 15): the layer's name in the room, one group per variant; paint() shows the picked one ---------------------------
const TITLES = [
  { id: 'T1', name: 'Painted board on the gantry', how: 'Round 17: a signal gantry nameboard: cream capitals in the game’s own title face, raised a little off a dark iron board in a frame bolted across the front of the gantry beam over the three lenses, lit by two small lamps on its top edge.', rec: true, why: 'It sits on the hero object across the top of the frame with nothing in front of it, the signal it names hangs right under it, and the letters are now crisp at full size and lit by the board’s own lamps rather than glowing.' },
  { id: 'T2', name: 'Signal box nameboard', how: 'Round 17: a railway signal-box nameboard: white capitals in the game’s own title face standing a little proud of a black board fixed on brackets along the front of the cabin roof, under the tube lamp.' },
  { id: 'T3', name: 'Glowing traces on the gantry', how: 'Round 17: the wall’s glowing circuit traces climb onto the gantry beam and run into capitals in the game’s own title face across it, like a lit route on a signal model board.' },
];
// T4 (the enamel plate down the left post) was dropped in round 17: the post is too narrow for stacked letters to be fine and crisp at full size
const TITLE_REC = TITLES.find((v) => v.rec).id, TITLE_NAME = 'Interrupts';
const titleText = (designed) => TK.cased('kernel-arch', TITLE_NAME, designed);
// round 17 (owner: font quality, not taped on, lit well): a kit mask (TK.mask) as raised boxes, one run of ink per box, centred on x with
// its top row at yTop, on a plane facing the camera (-z) from z - depth to z, one letter pixel `cell` metres
function maskLetters(G, m, { cell, x, yTop, z, depth = 0.03, mt }) {
  const L = x - m.w * cell / 2;
  for (let j = 0; j < m.h; j++) for (let i = 0; i < m.w; i++) { if (!m.bits[j * m.w + i]) continue; let k = i; while (k + 1 < m.w && m.bits[j * m.w + k + 1]) k++;
    G.add(box(L + i * cell, L + (k + 1) * cell, yTop - (j + 1) * cell, yTop - j * cell, z - depth, z, mt)); i = k; }
  return { w: m.w * cell, h: m.h * cell };
}
let TMT = null;
function buildTitles(G, anim) {
  if (!TMT) TMT = { cream: mat(PAL.band('paint'), '#f4e4c0', { phong: true, shininess: 60, specular: 0x605040 }), white: mat(PAL.band('paint'), '#fbf4e6'), board: mat(PAL.band('steel'), '#2c2e34') };
  const groups = {}; for (const v of TITLES) { groups[v.id] = new THREE.Group(); G.add(groups[v.id]); }
  // T1: a nameboard bolted across the gantry beam's front (the beam: x -9.6..5.0, y 8.6..9.5, front face z 4.25); two small lamps on its top edge light it
  { const g = groups.T1, m = TK.mask(titleText('upper'), { font: 'nullion' }), cell = Math.min(0.088, 8.6 / m.w), xc = -2.3, x0 = -7.0, x1 = 2.4, y0 = 8.55, y1 = 9.55;
    g.add(box(x0, x1, y0, y1, 4.14, 4.22, TMT.board));
    g.add(box(x0 - 0.06, x1 + 0.06, y1, y1 + 0.06, 4.1, 4.22, MT.iron), box(x0 - 0.06, x1 + 0.06, y0 - 0.06, y0, 4.1, 4.22, MT.iron), box(x0 - 0.06, x0, y0, y1, 4.1, 4.22, MT.iron), box(x1, x1 + 0.06, y0, y1, 4.1, 4.22, MT.iron));
    maskLetters(g, m, { cell, x: xc, yTop: (y0 + y1) / 2 + m.h * cell / 2, z: 4.14, depth: 0.03, mt: TMT.cream });
    for (const x of [x0 + 2.0, x1 - 2.0]) { g.add(box(x - 0.03, x + 0.03, y1 + 0.06, y1 + 0.3, 4.15, 4.2, MT.iron), box(x - 0.03, x + 0.03, y1 + 0.26, y1 + 0.32, 3.6, 4.2, MT.iron), box(x - 0.14, x + 0.14, y1 + 0.16, y1 + 0.3, 3.45, 3.7, MT.iron));
      const l = new THREE.PointLight(0xffd0a0, 2.4, 4, 2); l.position.copy(V(x, y1 + 0.05, 3.4)); g.add(l); } }
  // T2: a signal-box nameboard on brackets in front of the cabin roof (the fascia: x -10.2..-5.2, y 3.4..4.1, front z 4.7), the tube lamp just over it
  { const g = groups.T2, m = TK.mask(titleText('upper'), { font: 'nullion', gap: 1 }), cell = Math.min(0.08, 6.0 / m.w);
    g.add(box(-11.0, -4.7, 3.3, 4.3, 4.18, 4.26, TMT.board));
    maskLetters(g, m, { cell, x: -7.85, yTop: 3.8 + m.h * cell / 2, z: 4.18, depth: 0.03, mt: TMT.white });
    for (const x of [-8.4, -5.6]) g.add(box(x - 0.05, x + 0.05, 3.6, 3.95, 4.26, 4.7, MT.steelD));
    const l = new THREE.PointLight(0xe8f0ff, 2.2, 3.5, 2); l.position.copy(V(-7.85, 4.5, 3.5)); g.add(l); } // the tube lamp's spill on the board
  // T3: capitals of lit trace on the bare gantry beam, fed by a trace climbing the left post
  { const g = groups.T3, m = TK.mask(titleText('upper'), { font: 'nullion' }), L = maskLetters(g, m, { cell: Math.min(0.088, 8.6 / m.w), x: -2.3, yTop: 8.66 + 9 * Math.min(0.088, 8.6 / m.w), z: 4.25, depth: 0.04, mt: MT.vein });
    const xl = -2.3 - L.w / 2; g.add(box(-9.0, xl + 0.2, 8.66, 8.72, 4.2, 4.25, MT.vein)); g.add(box(-9.06, -9.0, 0.3, 8.72, 4.25, 4.3, MT.vein)); }
  anim.push(() => { const cur = window.SP_TITLE?.['kernel-arch'] ?? TITLE_REC; if (!groups[cur]) throw new Error('kernel-arch/z5-3t: no title variant ' + cur); for (const [id, gg] of Object.entries(groups)) gg.visible = id === cur; });
}
const worlds = new Map();
TK.onCase('kernel-arch', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildCavern(G); buildBelt(G, anim); buildStation(G, anim); buildLights(G, anim); buildTraces(G, anim); buildHero(G, anim); buildDetail(G, anim); buildTitles(G, anim);
  scene.add(new THREE.HemisphereLight(0x4a4a60, 0x1c0e0c, 1.0));
  scene.fog = new THREE.Fog(0x120808, 12, 44);
  scene.add(new THREE.AmbientLight(0x4a2a28, 0.3));
  K.sun(scene, { toSun: [0.45, 0.85, -0.5], colour: 0xffc8a0, intensity: 0.75, centre: [-2, 2, 4], size: 18, depth: 50, mapSize: 512, bias: -0.002, normalBias: 0.05 }); // the key: a shaft of firelit light from the high left front
  const rim = new THREE.DirectionalLight(0x9ab8ff, 0.5); rim.position.set(8, 6, 14); scene.add(rim); // a cold rim from the rock side
  const w = { scene, cam: camOf(P), update: (t) => { for (const a of anim) a(t); } };
  if (worlds.size > 8) worlds.delete(worlds.keys().next().value);
  worlds.set(key, w); return w;
}
const shot = (P) => ({ vx: 120, vy: 80, f: 130, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p);
  w.update(fl.motion === false ? 0 : t);
  if (window.SP_MODE === 'props') P3.furnish('kernel-arch/z5-3t', w.scene, w.cam, fl.motion === false ? 0 : t, { K, PAL, R });
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.03, grain: 0, edge: 0.4, crease: 0.14, ao: 0.4 });
}
const proj = (P, x, y, z) => { const w = world(shot(P)), v = V(x, y, z).project(w.cam); return [(v.x * 0.5 + 0.5) * 300, (1 - (v.y * 0.5 + 0.5)) * 170]; };
const keepPts = () => [[-1.0, 8.0, 8.0], [0.6, 5.5, 8.0], [-2.6, 0, 7.4]]; // the bell's swing
const THUMBS = [
  { label: 'the wall: cabin, bell and lamp mast in concrete, the rock beginning at the right, the belt along the foot', pos: [-2.0, 2.2, -4.0], vx: 140, vy: 92, f: 96 },
  { label: 'the mast, the bell and its wire from across the floor', pos: [-2.2, 2.4, 0.2], vx: 118, vy: 90, f: 140 },
  { label: 'from the belt’s end: the lamp mast, the belt running to the cabin and the bell', pos: [6.8, 1.9, 1.0], yaw: -36, vx: 130, vy: 88, f: 100 },
  { label: 'low under the mast: the lamps and the bell against the rock', pos: [-3.4, 0.8, 4.2], pitch: 24, vx: 100, vy: 80, f: 95 },
  { label: 'the signalman’s window: the levers behind it, the wire going out', pos: [-7.7, 2.0, -2.5], vx: 150, vy: 84, f: 170 },
  { label: 'high from the rock side: the concrete wall and the belt below', pos: [12.5, 9.0, -1.0], yaw: -32, pitch: -17, vx: 150, vy: 70, f: 86 },
];
const LANDED = {
  XA8: 'partly: the room sits in dark reds and greys with small lamp pools; the lit lens is the brightest thing in every aspect and its colour reaches only the hood and the gantry next to it; in the frame before effects only the lit lens (and the props, which the grade does not dim) is over luminance 0.42. The page bloom at 0.85 adds nothing: after the Keep grade nothing in any frame is over 0.76 luminance; at 0.42 the glow is a soft edge, not a big bloom.',
  XA7: 'yes: the lit lens is a plain bright disc of its own colour with no rings, bezel, cross or floor pool; the lamps read brighter; the lights dip only briefly every 8 to 15 s.',
  XA1: 'yes: a concrete cabin with a window and four levers, a wire up the wall through three pulleys to a cast-iron bell, a mast with three lenses; the wire and bell move with the lever.',
  XA2: 'yes: the board-marked wall stops at a steel lintel and raw rock continues to the right and above; rubble and steel ribs stand at the adit.',
  XA3: 'yes (Z): the gantry is the one signal, one aspect at a time, vivid with its own coloured light, and the bulbs flicker; before that, partly: caged bulbs and a tube pool on the wall and floor, the red lens throws its own light on the wall when it comes on; the right half of the cavern is nearly black.',
  XA4: 'partly: boards and tie holes read on the wall and cabin; the rock is a displaced mesh with patch texture and reads as rock but a bit orange.',
  XA5: 'partly: rock is the only warm mass and red only the stop lens, as intended, but the cga16-muted warm ramp makes the rock more orange than raw stone.',
  XA6: 'yes: 16 s cycle: the lever swings, the bell and clapper ring and decay, the lens goes red and the belt slows to a stop for 4 s, then runs again.',
};
SCENES['kernel-arch/z5-3t'] = {
  name: "Signal station, lens glow only",
  title: "Kernel, interrupts: the shaft signal station, Z (three.js)",
  card: "Z5 (round 12, from Z4; owner: the lights were overexposing the scene, bright just up close, a big bloom): the room is back near Z's moody level (the work bulbs back near Z's strength, the sky fill, ambient and key cut by a fifth to two fifths, the bulb beside the right gantry post moved off it); the lit lens's two coloured lights now reach about 4 m with a steep fall-off, so its colour lights only the hood and the gantry round it; every ramp of the room stops below the page's bloom threshold (greys at the fifth step, warm at the fourth) and the three lenses get their own bands topped by a light tint of red, amber or green, so the lit lens is the brightest thing in the frame and the only thing that blooms (the page's Bloom grade draws the glow; no rings or halo meshes). Everything else as Z4. Z4 (from Z; owner: make the light itself brighter, no funky circles, flicker much rarer): the halo rings, bezel ring, glare cross and floor pool are gone; the lit lens is a solid lens at the palette's brightest step of its colour, the lamps around it are brighter, and the flicker is a brief dip every 8 to 15 s, otherwise steady. Everything else as Z. Z (from Y; owner note: vivid lights, one aspect at a time, only the big gantry, alive): the little mast signal is removed; the three-lens gantry is the only signal and shows exactly one aspect at a time (green running, amber warning before the stop and before running, red stopped); lit lens is much brighter with its own long-range coloured point light, and the lamps around it flicker with it. Y adds: oxide-red and black key; rust-streaked board concrete, brick plinth and piers, grating, riveted girder; a shadow-mapped key plus a cold rim; a wet patch that mirrors the lamps; glowing circuit traces running through the wall (the abstract blend). BAND 3 into 4: where the poured concrete gives way to raw rock. The shaft signal station: a concrete wall with the signalman's cabin, a lamp mast and a cast-iron bell on a bracket, a bell wire running up the wall through pulleys, and a belt of ore along its foot that runs into a dark adit in the rock at the right. Every sixteen seconds the signalman pulls a lever, the wire jerks, the bell rings, the mast turns red and the belt stops dead until the bell is done; then green, and the ore runs again. LIGHT: caged work bulbs, one cool tube, the cabin's warm lamp, the red lens of the mast; no sky. CAMERA: a wide frontal view of the wall from across the floor; the mast and bell stand left of the cursor lane, the rock right of it. IDEA: an interrupt: a signal arrives and stops everything until it is handled. Sound: concrete, steel, rock, glass, iron bell · hall · the lens changes aspect on a 16 s cycle (green 8.4 s, amber 0.6 s, red 4.8 s, amber 0.6 s), the lever and bell ring at 9 s, the ore belt stops 9.4 to 13.6 s, the bulbs dip briefly every 8 to 15 s. Titles added (round 15, titles): four ways to carry the layer’s name in the room; the recommended one, the painted board on the gantry, is shown by default. Titles revised in round 17: the game's title face, finer, raised off the boards, the gantry board lit by its own lamps; the post plate dropped.",
  layer: "kernel-arch",
  titleCase: true,
  mode: 'cga16-muted',
  ramps: (({ critter, ...set }) => set)(R), // without the critters' band: the graded passes re-snap to every colour listed here
  s2: { default: 0.88, lamp: 1, tube: 1, signal: 1, void: 1, brass: 1, lensR: 1, lensA: 1, lensG: 1 },
  takes: [
    { id: "XA8", name: "Dark room, the lens alone glows", area: "light", refs: ["r5", "r6", "r3"],
      seen: "One bulb in a concrete basement (r5) lights a small pool and leaves the rest dark; the model board (r6) shows lamps as the only bright points; Grimshaw-like night (r3) keeps a dark world round a few glowing lights.",
      rule: "The room sits in the middle and dark steps; brightness belongs to the lit lens alone, and its colour falls off within a few metres; the glow comes from the page's bloom, not from drawn shapes.",
      apply: "Bulbs back to Z's strength, fill and key cut by a third, lens lights 4 to 4.2 m with decay 2.5, room ramps capped under the bloom threshold, the lens on its own band with a light tint at the top." },
    { id: "XA7", name: "One solid bright lens", area: "light", refs: ["r5", "r6"],
      seen: "A single bulb on bare concrete (r5) is only a bright point; the model board (r6) lights a lamp, with no ring around it.",
      rule: "Brightness comes from the light source itself and its throw, not from drawn circles; a fault shows as a rare dip.",
      apply: "Lit lens at the brightest palette step of its colour, no halo or glare shapes, stronger point lights, a dip every 8 to 15 s." },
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
  titles: TITLES,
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
