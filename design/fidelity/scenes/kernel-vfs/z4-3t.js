// kernel-vfs/z4-3t (round 11: Z with the trunk rail run on to the points, no gap) was kernel-vfs/z3t (version X, the descent): the shaft station. One request arrives by the single track from the cage
// and the points send it down one of three drifts, each with its own sign and its own light: ext4 (warm sodium, the
// busy main working), proc (cold green tube, a drift that is not real rock), nfs (a blue lamp string far off, a cable
// running away). Band 3 of the mountain: brick walls with dressed-stone arches, riveted steel columns and girders,
// a winding cage parked at the left with its rope going up through the roof; electric work light only (caged bulbs).
// Built from scratch in three.js (three/kit.js); no ray-cast base. Needs `T3` (the kit) in scope.
{
const K = T3, { THREE, V, box, mat, hash2, tnoise, canvasTex } = K;
const DIM = 0.45; // Z: every light scaled down (owner: 'quite solid, just dim it a bit')
const FOC = 125, CEILY = 5.4, WALLZ = 6.8, WALLT = 0.6, ZMIN = -6, XW = 7;
const DRIFTS = [
  { id: 'ext4', x: -3.9, w: 3.1, h: 3.5, light: 0xff9a40, glow: 'glowW', sign: 'signW', far: 0xffb060, rock: 'rock', tok: 'tokW', inlay: 'inlayW', brick: 'brick' },
  { id: 'proc', x: 0.2, w: 3.1, h: 3.5, light: 0x70e0a0, glow: 'glowG', sign: 'signG', far: 0x70e0a0, rock: 'rockG', tok: 'tokG', inlay: 'inlayG', brick: 'brickG' },
  { id: 'nfs', x: 4.3, w: 3.1, h: 3.5, light: 0x90b8ff, glow: 'glowB', sign: 'signB', far: 0xa0c0ff, rock: 'rockB', tok: 'tokB', inlay: 'inlayB', brick: 'brickB' },
];
// ---- ramps (cga16-muted steps, dark first) -----------------------------------------------------------------------------
const M_ = SP_PAL['cga16-muted'], g = M_.grey, w = M_.warm, gr = M_.green, cy = M_.cyan, bl = M_.blue, rd = M_.red;
const R = {
  void: [g[0], g[0]],
  brick: [g[0], w[0], w[1], w[2], w[3]],
  brickG: [g[0], gr[0], gr[1], gr[2], gr[3]],
  brickB: [g[0], bl[0], bl[1], bl[2], bl[3]],
  puddle: [g[0], w[0], w[1], w[3], w[5]],
  brass: [g[0], w[0], w[2], w[4], w[5]],
  marble: [g[0], g[2], g[4], g[5], g[6]],
  canvas: [g[0], w[0], w[1], w[3], w[5]],
  paper: [g[1], g[4], g[5], g[6]],
  glass: [g[0], cy[0], cy[1], cy[3], cy[4]],
  token: [w[3], w[4], w[5], g[6]],
  stone: [g[0], w[0], w[1], w[3], w[4], w[5]],
  steel: [g[0], g[1], w[0], g[3], g[4], w[4]],
  oak: [g[0], w[0], w[1], w[2], w[4]],
  rock: [g[0], g[1], w[0], w[1], g[3]],
  rockG: [g[0], gr[0], g[2], gr[1], gr[2]],
  rockB: [g[0], bl[0], g[2], bl[1], bl[2]],
  plate: [g[0], g[1], w[0], g[2], w[2], g[4]],
  signW: [g[1], w[0], w[3], w[5], g[6]],
  signG: [g[1], gr[0], gr[2], gr[4], g[6]],
  signB: [g[1], bl[0], bl[2], bl[4], g[6]],
  glowW: [w[2], w[3], w[4], w[5]],
  glowG: [gr[1], gr[2], gr[3], gr[4]],
  glowB: [bl[1], cy[2], cy[3], cy[4], g[6]],
  flame: [w[3], w[4], w[5], g[6]],
  red: [g[0], rd[0], rd[1], rd[2]],
};
const BANDS = ['brass', 'marble', 'canvas', 'paper', 'glass', 'void', 'brick', 'brickG', 'brickB', 'puddle', 'token', 'rockG', 'rockB', 'stone', 'steel', 'oak', 'rock', 'plate', 'signW', 'signG', 'signB', 'glowW', 'glowG', 'glowB', 'flame', 'red'].map((n) => ({ name: n, parts: [n] }));
BANDS.forEach((b) => { b.s2To = b.name === 'flame' ? '#806020' : '#0a0a0c'; });
// props page only in effect: the critters' own band (the Syscall Clerk's cyan, brass and grey; the courier's magenta, pale and red),
// used by nothing in the set piece
const CRIT_RAMPS = (() => { const p = SP_PAL['cga16-muted']; return [p.cyan.slice(), p.warm.slice(2), p.grey.slice(2, 6), [p.grey[0], p.grey[1]], p.magenta.slice(), [p.warm[4], p.warm[5], p.grey[6]], p.red.slice(1), p.green.slice()]; })(); // green: the courier's coat here
R.critter = CRIT_RAMPS.flat(); CRIT_RAMPS.forEach((r, i) => { R['critter' + i] = r; }); BANDS.push({ name: 'critter', ramp: 'steel', parts: CRIT_RAMPS.map((r, i) => 'critter' + i), s2To: '#0a0a0c' });
let PAL = null;
function palFor() {
  if (PAL) return PAL;
  return (PAL = K.palette(BANDS.map((b) => ({ name: b.name, ramp: b.ramp ?? b.parts[0], ramps: b.parts.map((n) => R[n]), cool: false, s2To: b.s2To, s2k: b.name === 'flame' ? 0.2 : undefined, s2s: b.name === 'flame' ? 0.95 : undefined })), { mode: 'cga16-muted' }));
}
// ---- textures ------------------------------------------------------------------------------------------------------------
const fr = (v) => v - Math.floor(v);
const TEX = {
  brick: () => canvasTex(64, (x, y) => { const r = Math.floor(y / 8), v = y % 8, xo = (x + (r % 2) * 8) % 16; if (v === 0 || xo === 0) return 0.42 + hash2(x, y) * 0.1; const b = hash2(Math.floor((x + (r % 2) * 8) / 16), r), sm = tnoise(x / 20, y / 20, 3.2); return 0.8 + (b - 0.5) * 0.4 + (sm - 0.5) * 0.25 - (b > 0.92 ? 0.25 : 0) + (hash2(x * 5, y * 3) - 0.5) * 0.08 - (v === 1 ? 0.06 : 0); }),
  brickOld: () => canvasTex(64, (x, y) => { const r = Math.floor(y / 8), v = y % 8, xo = (x + (r % 2) * 8) % 16; if (v === 0 || xo === 0) return 0.5; return 0.84 + (hash2(Math.floor((x + (r % 2) * 8) / 16), r) - 0.5) * 0.34 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.06; }),
  stone: () => canvasTex(64, (x, y) => { const r = Math.floor(y / 16), v = y % 16, xo = (x + (r % 2) * 16) % 32; if (v === 0 || xo === 0) return 0.5; return 0.88 + (hash2(Math.floor((x + (r % 2) * 16) / 32), r + 5) - 0.5) * 0.2 + (tnoise(x / 6, y / 6, 10.6) - 0.5) * 0.14 - (v > 12 ? 0.05 : 0); }),
  plate: () => canvasTex(32, (x, y) => { if (x % 16 === 3 && y % 16 === 3) return 1; if (x % 16 === 4 && y % 16 === 4) return 0.5; const a = (x + y) % 8, b = (x - y + 64) % 8; return 0.78 + (a < 2 ? 0.14 : 0) + (b < 2 ? 0.14 : 0) - (x % 16 === 0 || y % 16 === 0 ? 0.2 : 0); }),
  grime: () => canvasTex(64, (x, y) => 0.8 + (tnoise(x / 10, y / 14, 6.4) - 0.5) * 0.5 + (tnoise(x / 3, y / 3, 21) - 0.5) * 0.1),
  inlay: () => canvasTex(32, (x, y) => (Math.abs(x - 16) < 3 ? 1 : (x % 8 === 0 ? 0.7 : 0.55)) * (y % 8 < 5 ? 1 : 0.7)),
  marble: () => canvasTex(64, (x, y) => { const v = Math.sin((x + tnoise(x / 8, y / 8, 8) * 30) / 6 + y / 11) * 0.5 + 0.5; return 0.82 + (v > 0.9 ? -0.22 : 0) + (tnoise(x / 4, y / 4, 16) - 0.5) * 0.1; }),
  canvas: () => canvasTex(32, (x, y) => (((x >> 1) + (y >> 1)) & 1 ? 0.8 : 0.93) + (tnoise(x / 5, y / 5, 6.4) - 0.5) * 0.12),
  paper: () => canvasTex(32, (x, y) => (y % 4 === 2 && x > 3 && x < 28 && hash2(x >> 2, y) > 0.2 ? 0.35 : 0.95)),
  tile: () => canvasTex(32, (x, y) => (x % 8 === 0 || y % 8 === 0 ? 0.45 : 0.9 + (hash2(x >> 3, y >> 3) - 0.5) * 0.2 + ((x % 8 < 3 && y % 8 < 3) ? 0.08 : 0))),
  screen: () => canvasTex(32, (x, y) => (y % 3 === 2 ? 0.5 : (hash2(x >> 1, y) > 0.55 && x > 2 && x < 29 && y > 2 && y < 29 ? 1 : 0.62)), { h: 32 }),
  steel: () => canvasTex(32, (x, y) => 0.88 + (tnoise(x / 6, y / 6, 32 / 6) - 0.5) * 0.14 + (hash2(x, y) - 0.5) * 0.05),
  oak: () => canvasTex(64, (x, y) => { const g0 = tnoise(x / 16, y * 0.9, 4) * 0.6 + tnoise(x / 5, y * 2, 64 / 5) * 0.4; return 0.84 + (g0 - 0.5) * 0.18 + (hash2(x * 3, y) - 0.5) * 0.04; }),
  rock: () => canvasTex(64, (x, y) => 0.7 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.4 + (tnoise(x / 3, y / 3, 64 / 3) - 0.5) * 0.12),
  concrete: () => canvasTex(32, (x, y) => 0.82 + (tnoise(x / 8, y / 8, 4) - 0.5) * 0.12 + (hash2(x, y) - 0.5) * 0.04),
  // enamel signs (64 x 32): a border, and a glyph of the filesystem: stacked blocks, a dial, a wave between two nodes
  signW: () => canvasTex(64, (x, y) => { if (x < 3 || x > 60 || y < 3 || y > 28) return 0.4; if (x > 8 && x < 56 && y > 6 && y < 25) { const r = Math.floor((y - 6) / 6); if ((y - 6) % 6 < 4 && ((x - 8) % 16 < 14)) return 0.45 - (r % 2) * 0.05; } return 0.95; }, { h: 32 }),
  signG: () => canvasTex(64, (x, y) => { if (x < 3 || x > 60 || y < 3 || y > 28) return 0.4; const d = Math.hypot(x - 32, y - 20); if (d < 14 && d > 11 && y < 21) return 0.4; if (Math.abs(x - 32 - (y - 20) * 0.9) < 1 && y < 21 && y > 8) return 0.4; return 0.95; }, { h: 32 }),
  signB: () => canvasTex(64, (x, y) => { if (x < 3 || x > 60 || y < 3 || y > 28) return 0.4; const wy = 16 + Math.sin(x / 4) * 4; if (Math.abs(y - wy) < 1.2 && x > 12 && x < 52) return 0.4; if ((Math.hypot(x - 10, y - 16) < 4) || (Math.hypot(x - 54, y - 16) < 4)) return 0.4; return 0.95; }, { h: 32 }),
};
let MT = null;
function init() {
  if (MT) return;
  const B = (n) => { const k = BANDS.findIndex((b) => b.name === n); if (k < 0) throw new Error('vfs z3t: no band ' + n); return k; }, M = (band, colour, o) => mat(B(band), colour, o);
  const T = Object.fromEntries(Object.entries(TEX).map(([k, f]) => [k, f()]));
  MT = {
    brick: M('brick', '#b07848', { map: T.brick }), brickD: M('brick', '#7a5030', { map: T.brick }), brickDk: M('brick', '#5a3a22', { map: T.grime }),
    brickG: M('brickG', '#7a9a78', { map: T.brick }), brickB: M('brickB', '#7890b8', { map: T.brick }),
    rockG: M('rockG', '#7a9078', { map: T.rock }), rockB: M('rockB', '#78849e', { map: T.rock }),
    brass: M('brass', '#d8b060', { phong: true, shininess: 90, specular: 0xffe0a0 }), marble: M('marble', '#e8e0d0', { map: T.marble, phong: true, shininess: 70, specular: 0x887a66 }),
    canvas: M('canvas', '#d8c098', { map: T.canvas }), paper: M('paper', '#f0e8d0', { map: T.paper }),
    glass: M('glass', '#a0d8d8', { phong: true, shininess: 140, specular: 0xffffff, emissive: '#1a3a3a' }),
    tileW: M('brick', '#b88848', { map: T.tile }), tileG: M('brickG', '#689468', { map: T.tile }), tileB: M('brickB', '#6888b8', { map: T.tile }),
    screenG: M('glowG', '#a0f0c0', { emissive: '#40b070', map: T.screen }), screenW: M('glowW', '#ffd890', { emissive: '#c88830', map: T.screen }),
    discW: M('glowW', '#ffd890', { emissive: '#ffa850', side: THREE.DoubleSide }), discG: M('glowG', '#a0f0c0', { emissive: '#50c080', side: THREE.DoubleSide }), discB: M('glowB', '#c0d8ff', { emissive: '#6090e0', side: THREE.DoubleSide }),
    glassD: M('glass', '#a0d8d8', { phong: true, shininess: 140, specular: 0xffffff, emissive: '#1a3a3a', side: THREE.DoubleSide }),
    wet: K.water('puddle', '#8a6a40', { shine: 120, dark: 0.55 }),
    tokW: M('token', '#ffd890', { emissive: '#ffb050' }), tokG: M('glowG', '#a0f0c0', { emissive: '#50d080' }), tokB: M('glowB', '#c0d8ff', { emissive: '#7098f0' }),
    inlayW: M('glowW', '#ffd890', { emissive: '#d88830', map: T.inlay }), inlayG: M('glowG', '#a0f0c0', { emissive: '#40b070', map: T.inlay }), inlayB: M('glowB', '#c0d8ff', { emissive: '#4878d0', map: T.inlay }),
    stone: M('stone', '#d0b890', { map: T.stone }), concrete: M('stone', '#9a8668', { map: T.concrete }),
    steel: M('steel', '#6a6258', { map: T.steel }), steelL: M('steel', '#c8c0b0', { map: T.steel }),
    oak: M('oak', '#8a4a22', { map: T.oak }), oakD: M('oak', '#5a3018', { map: T.oak }),
    rock: M('rock', '#8a7048', { map: T.rock }),
    plate: M('plate', '#a09484', { map: T.plate, phong: true, shininess: 30, specular: 0x4a3a28 }),
    void: M('void', '#08090c'),
    signW: M('signW', '#e8d8b0', { map: T.signW }), signG: M('signG', '#c8e8c8', { map: T.signG }), signB: M('signB', '#c8d8f8', { map: T.signB }),
    glowW: M('glowW', '#ffd890', { emissive: '#ffa850' }), glowG: M('glowG', '#a0f0c0', { emissive: '#50c080' }), glowB: M('glowB', '#c0d8ff', { emissive: '#6090e0' }),
    bulb: M('flame', '#fff0c0', { emissive: '#ffe0a0' }), red: M('red', '#d04030', { emissive: '#a02010' }), green: M('glowG', '#90f0b0', { emissive: '#40d070' }),
  };
}
const W3 = (x, y, z) => V(x, y, z);
const add = (G, m, cast = true) => { m.castShadow = cast; m.receiveShadow = true; G.add(m); return m; };
function strut(a, b, wd, dd, m) {
  const A = W3(...a), Bv = W3(...b), d = Bv.clone().sub(A), gq = new THREE.BoxGeometry(wd, d.length(), dd);
  const mesh = new THREE.Mesh(gq, m); mesh.position.copy(A).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); K.worldUV(gq, 0.6, 0.6); return K.shadowed(mesh);
}
// a flat shape in (x, y) extruded along z from z0 to z0 + depth (scene coordinates), uv by world position
function slab(shape, z0, depth, m, su = 0.6) {
  const g_ = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 14 });
  g_.translate(0, 0, -(z0 + depth)); K.worldUV(g_, su, su); return K.shadowed(new THREE.Mesh(g_, m));
}
function archPath(p, cx, w_, h, rev) { // opening: the floor at y 0, up to the spring line, then a half circle
  const r = w_ / 2;
  p.moveTo(cx - r, 0); p.lineTo(cx - r, h - r); p.absarc(cx, h - r, r, Math.PI, 0, true); p.lineTo(cx + r, 0); p.closePath();
}
// ---- the room -------------------------------------------------------------------------------------------------------------
function buildShell(G) {
  // floor of the station: steel plate, with the shaft's pit cut at the left (x -6.6..-4.0, z 0.9..3.3)
  const PIT = { x0: -6.6, x1: -4.0, z0: 0.9, z1: 3.3 };
  G.add(box(-XW, XW, -0.2, 0, ZMIN, PIT.z0, MT.plate, { uv: [0.9, 0.9] }));
  G.add(box(-XW, XW, -0.2, 0, PIT.z1, WALLZ, MT.plate, { uv: [0.9, 0.9] }));
  G.add(box(-XW, PIT.x0, -0.2, 0, PIT.z0, PIT.z1, MT.plate, { uv: [0.9, 0.9] }));
  G.add(box(PIT.x1, XW, -0.2, 0, PIT.z0, PIT.z1, MT.plate, { uv: [0.9, 0.9] }));
  // pit walls down into black
  G.add(box(PIT.x0, PIT.x1, -9, -8.9, PIT.z0, PIT.z1, MT.void));
  for (const [a, b, c, d] of [[PIT.x0, PIT.x1, PIT.z0 - 0.05, PIT.z0], [PIT.x0, PIT.x1, PIT.z1, PIT.z1 + 0.05], [PIT.x0 - 0.05, PIT.x0, PIT.z0, PIT.z1], [PIT.x1, PIT.x1 + 0.05, PIT.z0, PIT.z1]]) G.add(box(a, b, -9, 0, c, d, MT.brickD, { uv: [0.7, 0.7] }));
  // ceiling: brick jack arches between girders, a plain slab here
  G.add(box(-XW, XW, CEILY, CEILY + 0.3, ZMIN, WALLZ + WALLT, MT.brickD, { uv: [0.8, 0.8] }));
  // side walls: brick to the ceiling with a stone plinth, a pale string course
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -XW - 0.4 : XW, x1 = s < 0 ? -XW : XW + 0.4;
    G.add(box(x0, x1, -0.2, CEILY + 0.3, ZMIN, WALLZ + WALLT, MT.brick, { uv: [0.8, 0.8] }));
    const px0 = s < 0 ? -XW : XW - 0.14, px1 = s < 0 ? -XW + 0.14 : XW;
    G.add(box(px0, px1, 0, 0.7, ZMIN, WALLZ, MT.stone, { uv: [0.6, 0.6] }));
    G.add(box(px0, px1, 2.3, 2.4, ZMIN, WALLZ, MT.stone, { uv: [0.6, 0.6] }));
  }
  // the back wall: brick with three arched openings; a stone plinth; each opening framed by a dressed-stone arch ring
  const sh = new THREE.Shape(); sh.moveTo(-XW, -0.2); sh.lineTo(XW, -0.2); sh.lineTo(XW, CEILY + 0.3); sh.lineTo(-XW, CEILY + 0.3); sh.closePath();
  for (const d of DRIFTS) { const p = new THREE.Path(); archPath(p, d.x, d.w, d.h); sh.holes.push(p); }
  G.add(slab(sh, WALLZ, WALLT, MT.brick, 0.8));
  for (const d of DRIFTS) {
    const r = d.w / 2, ring = new THREE.Shape(), inner = new THREE.Path(), t = 0.42;
    ring.moveTo(d.x - r - t, 0); ring.lineTo(d.x - r - t, d.h - r); ring.absarc(d.x, d.h - r, r + t, Math.PI, 0, true); ring.lineTo(d.x + r + t, 0); ring.lineTo(d.x + r, 0); ring.lineTo(d.x + r, d.h - r); ring.absarc(d.x, d.h - r, r, 0, Math.PI, false); ring.lineTo(d.x - r, 0); ring.closePath();
    G.add(slab(ring, WALLZ - 0.12, 0.14, MT.stone, 0.5));
    G.add(box(d.x - 0.22, d.x + 0.22, d.h + 0.05, d.h + 0.5, WALLZ - 0.2, WALLZ + 0.02, MT.stone, { uv: [0.4, 0.4] })); // keystone
  }
  G.add(box(-XW, XW, 0, 0.5, WALLZ - 0.14, WALLZ, MT.stone, { uv: [0.6, 0.6] }));
  // steel girders across the station at every 2.5 m: top and bottom flanges and a web, with a riveted row
  for (const z of [0.4, 2.6, 4.8]) {
    G.add(box(-XW, XW, CEILY - 0.06, CEILY, z - 0.14, z + 0.14, MT.steel, { uv: [0.5, 0.5] }));
    G.add(box(-XW, XW, CEILY - 0.5, CEILY - 0.44, z - 0.14, z + 0.14, MT.steel, { uv: [0.5, 0.5] }));
    G.add(box(-XW, XW, CEILY - 0.44, CEILY - 0.06, z - 0.025, z + 0.025, MT.steel, { uv: [0.5, 0.5] }));
  }
  // riveted columns in front of the piers between the arches, with a base block and a bracket under the girder
  for (const x of [-1.8, 2.2]) {
    const z = WALLZ - 1.0;
    G.add(box(x - 0.34, x + 0.34, 0, 0.35, z - 0.34, z + 0.34, MT.concrete, { uv: [0.5, 0.5] }));
    G.add(box(x - 0.2, x + 0.2, 0.35, CEILY - 0.5, z - 0.2, z + 0.2, MT.steel, { uv: [0.5, 0.5] }));
    G.add(box(x - 0.26, x + 0.26, 0.5, 0.6, z - 0.26, z + 0.26, MT.steelL, { uv: [0.5, 0.5] }));
    G.add(box(x - 0.26, x + 0.26, CEILY - 0.65, CEILY - 0.5, z - 0.26, z + 0.26, MT.steelL, { uv: [0.5, 0.5] }));
    for (let k = 0; k < 9; k++) for (const sx of [-1, 1]) G.add(box(x + sx * 0.2, x + sx * 0.23, 0.55 + k * 0.4, 0.61 + k * 0.4, z - 0.19, z - 0.16 + 0.05, MT.steelL));
    for (const s of [-1, 1]) G.add(strut([x + s * 0.2, CEILY - 1.2, z], [x + s * 0.7, CEILY - 0.5, z], 0.1, 0.18, MT.steel));
  }
}
function buildDrift(G, d, lights) {
  const r = d.w / 2, z0 = WALLZ + WALLT - 0.05, len = 11, z1 = z0 + len;
  // the working behind the arch: rock walls and roof, timber sets every 2.4 m, a floor of the same plate
  G.add(box(d.x - r - 0.5, d.x - r, 0, d.h + 0.6, z0, z1, MT[d.rock], { uv: [0.8, 0.8] }));
  G.add(box(d.x + r, d.x + r + 0.5, 0, d.h + 0.6, z0, z1, MT[d.rock], { uv: [0.8, 0.8] }));
  G.add(box(d.x - r, d.x + r, d.h - 0.1, d.h + 0.6, z0, z1, MT[d.rock], { uv: [0.8, 0.8] }));
  G.add(box(d.x - r, d.x + r, -0.2, 0, z0, z1, MT.concrete, { uv: [0.8, 0.8] }));
  for (let z = z0 + 1.2; z < z1 - 1; z += 2.4) {
    for (const s of [-1, 1]) G.add(box(d.x + s * (r - 0.1) - 0.1, d.x + s * (r - 0.1) + 0.1, 0, d.h - 0.35, z - 0.12, z + 0.12, MT.oak, { uv: [0.5, 0.5] }));
    G.add(box(d.x - r, d.x + r, d.h - 0.35, d.h - 0.12, z - 0.12, z + 0.12, MT.oak, { uv: [0.5, 0.5] }));
  }
  // the far end: the lit thing the drift goes to
  add(G, box(d.x - r, d.x + r, 0, d.h - 0.1, z1, z1 + 0.05, MT[d.glow]), false);
  // caged bulbs hung down the drift, each lighting a short stretch
  [[z0 + 1.8, 1.3], [z0 + 6.0, 1.1]].forEach(([z, i]) => {
    const l = new THREE.PointLight(d.light, 9 * i, 9, 1.6); l.position.copy(W3(d.x, d.h - 0.7, z)); G.add(l);
    add(G, new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), MT[d.glow]), false).position.copy(W3(d.x, d.h - 0.7, z));
  });
  const far = new THREE.PointLight(d.far, 6, 9, 1.4); far.position.copy(W3(d.x, d.h - 1.2, z1 - 1)); G.add(far);
}
// ---- the track: the trunk comes from the cage side and the points fan it out to the three drifts ----------------------
function bez(p0, p1, p2, p3, t) { const u = 1 - t; return [0, 1].map((i) => u * u * u * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t * t * t * p3[i]); }
function buildTrack(G) {
  const line = (pts, gauge = 0.55) => {
    for (let k = 0; k < pts.length - 1; k++) {
      const [x0, z0] = pts[k], [x1, z1] = pts[k + 1];
      for (const s of [-1, 1]) G.add(strut([x0 + s * gauge, 0.08, z0], [x1 + s * gauge, 0.08, z1], 0.07, 0.1, MT.steelL));
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, ang = Math.atan2(x1 - x0, z1 - z0);
      const sl = box(-0.8, 0.8, -0.02, 0.1, -0.09, 0.09, MT.oakD, { uv: [0.5, 0.5] }); sl.rotation.y = -ang; sl.position.set(mx, 0, -mz); G.add(sl);
    }
  };
  const trunk = []; for (let z = ZMIN; z <= 1.6; z += 0.85) trunk.push([0.2, z]); if (trunk[trunk.length - 1][1] < 1.6) trunk.push([0.2, 1.6]); // run on to the points (it stopped 0.8 m short)
  line(trunk);
  for (const d of DRIFTS) {
    const pts = []; for (let k = 0; k <= 10; k++) pts.push(bez([0.2, 1.6], [0.2, 5.0], [d.x, 4.6], [d.x, WALLZ], k / 10));
    for (let z = WALLZ + 0.5; z < WALLZ + 15; z += 0.85) pts.push([d.x, z]);
    line(pts);
  }
}
// ---- the shaft and the cage at the station ---------------------------------------------------------------------------------
function buildCage(G, anim) {
  const X0 = -6.35, X1 = -4.45, Z0 = 1.05, Z1 = 3.15, Y0 = 0.02, Y1 = 2.35;
  const cage = new THREE.Group(); G.add(cage);
  // floor plate, roof, four corner posts, mesh on the back and the left, the front a folding lattice gate half open
  cage.add(box(X0, X1, Y0 - 0.05, Y0 + 0.04, Z0, Z1, MT.plate, { uv: [0.6, 0.6] }));
  cage.add(box(X0 - 0.05, X1 + 0.05, Y1, Y1 + 0.08, Z0 - 0.05, Z1 + 0.05, MT.steel, { uv: [0.6, 0.6] }));
  for (const x of [X0, X1 - 0.07]) for (const z of [Z0, Z1 - 0.07]) cage.add(box(x, x + 0.07, Y0, Y1, z, z + 0.07, MT.steelL, { uv: [0.5, 0.5] }));
  for (const y of [0.95, Y1 - 0.05]) { cage.add(box(X0, X0 + 0.04, y, y + 0.05, Z0, Z1, MT.steel)); cage.add(box(X0, X1, y, y + 0.05, Z1 - 0.04, Z1, MT.steel)); cage.add(box(X0, X1, y, y + 0.05, Z0, Z0 + 0.04, MT.steel)); }
  for (let z = Z0 + 0.25; z < Z1 - 0.1; z += 0.28) cage.add(box(X0, X0 + 0.025, Y0, Y1, z, z + 0.025, MT.steel));
  for (let z = Z0 + 0.25; z < Z1 - 0.1; z += 0.5) cage.add(box(X0 + 0.3, X0 + 0.325, Y0, Y1, z, z + 0.025, MT.steel)), 0;
  // lattice gate: diamonds between z 1.05 and 2.2 (the rest folded to the right post), 5 rows
  for (let k = 0; k < 6; k++) {
    const za = Z0 + 0.07 + k * 0.17, zb = za + 0.17;
    for (let r = 0; r < 4; r++) { const ya = Y0 + 0.1 + r * 0.5, yb = ya + 0.5; cage.add(strut([X1 + 0.02, ya, za], [X1 + 0.02, yb, zb], 0.035, 0.035, MT.steelL)); cage.add(strut([X1 + 0.02, yb, za], [X1 + 0.02, ya, zb], 0.035, 0.035, MT.steelL)); }
  }
  cage.add(box(X1 + 0.01, X1 + 0.05, Y0 + 1.0, Y0 + 1.06, Z0 + 1.2, Z1 - 0.06, MT.steelL));
  // the bridle and the rope: up through a hole in the roof to the sheave under the girder
  const top = [(X0 + X1) / 2, Y1 + 0.08, (Z0 + Z1) / 2];
  for (const [x, z] of [[X0 + 0.05, Z0 + 0.05], [X1 - 0.05, Z0 + 0.05], [X0 + 0.05, Z1 - 0.05], [X1 - 0.05, Z1 - 0.05]]) cage.add(strut([x, Y1 + 0.08, z], [top[0], Y1 + 0.75, top[2]], 0.035, 0.035, MT.steel));
  add(G, strut([top[0], Y1 + 0.7, top[2]], [top[0], CEILY - 0.5, top[2]], 0.09, 0.09, MT.oakD));
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.12, 20), MT.steelL); sh.rotation.x = Math.PI / 2; sh.position.copy(W3(top[0], CEILY - 0.55, top[2] + 0.0)); add(G, sh);
  // the cage's lamp and the glow of the working below the cage
  const lamp = new THREE.PointLight(0xffd890, 5, 5, 1.8); lamp.position.copy(W3(-5.4, Y1 - 0.3, 2.1)); G.add(lamp);
  add(G, new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), MT.bulb), false).position.copy(W3(-5.4, Y1 - 0.3, 2.1));
  const pit = new THREE.PointLight(0xff9a40, 4, 6, 1.6); pit.position.copy(W3(-5.4, -2.5, 2.1)); G.add(pit);
  // guide rails: two timbers running down the pit wall
  for (const z of [Z0 + 0.4, Z1 - 0.4]) add(G, box(X0 - 0.4, X0 - 0.3, -9, CEILY, z, z + 0.14, MT.oakD, { uv: [0.5, 0.5] }));
  // a rail round the rest of the pit and a chain gate on the platform side
  for (const [a, b] of [[[-6.75, 0.8], [-6.75, 3.4]], [[-6.75, 3.4], [-3.9, 3.4]]]) { G.add(strut([a[0], 0.55, a[1]], [b[0], 0.55, b[1]], 0.05, 0.05, MT.steel)); G.add(strut([a[0], 1.0, a[1]], [b[0], 1.0, b[1]], 0.05, 0.05, MT.steel)); }
  for (const [x, z] of [[-6.75, 0.8], [-6.75, 2.1], [-6.75, 3.4], [-5.3, 3.4], [-3.9, 3.4]]) G.add(box(x - 0.03, x + 0.03, 0, 1.05, z - 0.03, z + 0.03, MT.steel));
  anim.push((t) => { cage.position.y = Math.sin(t * 0.9) * 0.012; pit.intensity = 4 * DIM * (0.9 + 0.1 * Math.sin(t * 1.3)); });
}
// ---- signs, bulbs, the switch ----------------------------------------------------------------------------------------------
// signs: enamel plates hung from the girder, a shade lamp over each
function buildSigns(G) {
  for (const d of DRIFTS) {
    const y = d.h + 0.75, sw = 2.5, sh = 0.9, zf = WALLZ - 0.55;
    const board = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, 0.06), [MT.steel, MT.steel, MT.steel, MT.steel, MT[d.sign], MT.steel]);
    board.position.copy(W3(d.x, y + sh / 2, zf)); board.castShadow = true; board.receiveShadow = true; G.add(board);
    for (const s of [-1, 1]) G.add(box(d.x + s * 1.0 - 0.015, d.x + s * 1.0 + 0.015, y + sh, CEILY - 0.5, zf - 0.02, zf + 0.02, MT.steel));
    const lx = d.x, ly = y + sh + 0.4, lz = zf - 0.7;
    G.add(strut([lx, CEILY - 0.5, lz], [lx, ly + 0.12, lz], 0.025, 0.025, MT.steel));
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 10), MT.steel); cone.position.copy(W3(lx, ly, lz)); add(G, cone, false);
    const sl = new THREE.PointLight(0xffe0a8, 6, 4.5, 1.5); sl.position.copy(W3(lx, ly - 0.12, lz + 0.0)); G.add(sl);
    add(G, new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), MT.bulb), false).position.copy(W3(lx, ly - 0.12, lz));
  }
}
function buildBulbs(G, anim) {
  // caged bulbs hung on cable from the girders: short warm pools on the plates
  for (const [x, z, i] of [[-5.4, 4.6, 1], [-2.6, 2.4, 1], [2.6, 3.2, 1], [5.6, 4.6, 1], [-1.2, 5.8, 0.8], [1.8, -1.5, 1], [-3.5, -2.5, 1], [5.0, -2.2, 0.9]]) {
    const y = CEILY - 1.0, sw = x === -2.6, grp = new THREE.Group(); grp.position.copy(W3(x, CEILY - 0.5, z)); if (sw) G.add(grp);
    G.add(box(x - 0.012, x + 0.012, y + 0.1, CEILY - 0.5, z - 0.012, z + 0.012, MT.steel));
    add(G, new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), MT.bulb), false).position.copy(W3(x, y, z));
    for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + 0.4; G.add(box(x + Math.cos(a) * 0.1 - 0.008, x + Math.cos(a) * 0.1 + 0.008, y - 0.1, y + 0.1, z + Math.sin(a) * 0.1 - 0.008, z + Math.sin(a) * 0.1 + 0.008, MT.steel)); }
    add(G, box(x - 0.07, x + 0.07, y + 0.1, y + 0.18, z - 0.07, z + 0.07, MT.steel), false);
    const l = new THREE.PointLight(0xffd890, 9 * i, 9, 1.7); l.position.copy(W3(x, y, z)); G.add(l);
    if (sw) anim.push((t) => { const a = Math.sin(t * 1.1) * 0.05; l.position.x = x + Math.sin(a) * 0.9; });
  }
  // the points lever and its signal lamps (the way set for ext4: red on the others)
  const px = 0.95, pz = 1.4;
  G.add(box(px - 0.05, px + 0.05, 0, 0.5, pz - 0.05, pz + 0.05, MT.steel));
  G.add(strut([px, 0.45, pz], [px + 0.35, 1.2, pz], 0.045, 0.045, MT.steelL));
  add(G, new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), MT.red), false).position.copy(W3(px + 0.37, 1.24, pz));
  G.add(box(px - 0.09, px - 0.07, 0, 1.6, pz + 0.3, pz + 0.34, MT.steel));
  add(G, new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), MT.green), false).position.copy(W3(px - 0.08, 1.55, pz + 0.3));
  const gl = new THREE.PointLight(0x50e090, 2, 2.2, 1.6); gl.position.copy(W3(px - 0.08, 1.45, pz + 0.2)); G.add(gl);
}

// ---- Y: pattern, depth, reflection, the abstract blend ------------------------------------------------------------------
// glowing traces inlaid in the floor along each drift track, with request tokens (lit blocks) riding them toward the workings
function buildTraces(G, anim) {
  const toks = [];
  for (const d of DRIFTS) {
    const pts = []; for (let k = 0; k <= 10; k++) pts.push(bez([0.2, 1.6], [0.2, 5.0], [d.x, 4.6], [d.x, WALLZ], k / 10));
    pts.push([d.x, WALLZ + 6]);
    for (let k = 0; k < pts.length - 1; k++) { const [x0, z0] = pts[k], [x1, z1] = pts[k + 1]; for (const s of [-1, 1]) G.add(strut([x0 + s * 0.95, 0.012, z0], [x1 + s * 0.95, 0.012, z1], 0.07, 0.035, MT[d.inlay])); }
    const tk = add(G, box(-0.16, 0.16, 0.12, 0.32, -0.16, 0.16, MT[d.tok]), false); toks.push({ tk, pts, ph: DRIFTS.indexOf(d) / 3 });
    const tl = new THREE.PointLight(d.light, 2.2, 3, 1.6); G.add(tl); toks[toks.length - 1].tl = tl;
  }
  const trunk = []; for (let z = ZMIN; z <= 1.6; z += 0.85) trunk.push([0.2, z]); if (trunk[trunk.length - 1][1] < 1.6) trunk.push([0.2, 1.6]); // run on to the points (it stopped 0.8 m short)
  for (let k = 0; k < trunk.length - 1; k++) for (const s of [-1, 1]) G.add(strut([trunk[k][0] + s * 0.95, 0.012, trunk[k][1]], [trunk[k + 1][0] + s * 0.95, 0.012, trunk[k + 1][1]], 0.07, 0.035, MT.inlayW));
  const seg = (pts, u) => { const n = pts.length - 1, f = u * n, i = Math.min(n - 1, Math.floor(f)), a = pts[i], b = pts[i + 1], q = f - i; return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; };
  const place = (t0) => toks.forEach((o) => { const u = (t0 * 0.05 + o.ph) % 1, [x, z] = seg(o.pts, u); o.tk.position.copy(W3(x, 0, z)); o.tl.position.copy(W3(x, 0.5, z)); });
  place(2.5); anim.push((t) => place(t));
}
// wet floor: puddles that mirror the lamps and signs, darker than the plate with a bright edge
function buildPuddles(G, anim) {
  const edge = mat(B_('puddle'), '#e0c890');
  for (const [x0, x1, z0, z1] of [[-2.9, -1.2, 0.2, 1.1], [1.6, 3.6, -1.8, -0.7], [-6.2, -4.4, -2.4, -1.4], [3.8, 5.2, 2.2, 3.6], [-0.6, 0.9, 4.0, 5.0], [-3.6, -2.0, 4.9, 5.8]]) {
    const w = K.waterSurface(x0, x1, z0, z1, 0.006, MT.wet, edge, { edgeW: 0.06 }); G.add(w.group); anim.push((t) => w.tick(t));
  }
}
function B_(n) { return BANDS.findIndex((b) => b.name === n); }
// crates, barrels, a loaded tub at the ext4 mouth, a pipe run and cables along the walls, coal heaps, hung lanterns: foreground, midground and back clutter
function buildClutter(G) {
  const crate = (x, z, s = 0.5, y = 0) => { G.add(box(x - s, x + s, y, y + s * 1.6, z - s, z + s, MT.oak, { uv: [0.6, 0.6] })); for (const f of [-1, 1]) G.add(box(x + f * s - 0.02, x + f * s + 0.02, y, y + s * 1.6, z - s, z + s, MT.oakD)); G.add(box(x - s, x + s, y + s * 1.6 - 0.04, y + s * 1.6, z - s, z + s, MT.oakD)); };
  crate(5.6, 1.0); crate(5.8, 2.1, 0.4); crate(5.6, 1.0, 0.35, 0.8); crate(-1.2, -3.8, 0.45); crate(6.1, -3.0, 0.5); crate(-6.2, -3.4, 0.4);
  const barrel = (x, z, h = 0.9) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, h, 14), MT.oak); c.position.copy(W3(x, h / 2, z)); add(G, c); for (const y of [0.2, h - 0.2]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.355, 0.355, 0.05, 14), MT.steel); r.position.copy(W3(x, y, z)); add(G, r, false); } };
  barrel(6.3, 0.0); barrel(5.8, -0.5); barrel(-6.4, -1.5); barrel(-1.0, 5.4, 0.8);
  // mine tub on the ext4 track at the arch, a heap of ore in it
  const tub = (x, z) => { G.add(box(x - 0.55, x + 0.55, 0.28, 0.9, z - 0.4, z + 0.4, MT.steel, { uv: [0.5, 0.5] })); G.add(box(x - 0.6, x + 0.6, 0.85, 0.92, z - 0.45, z + 0.45, MT.steelL)); G.add(box(x - 0.5, x + 0.5, 0.9, 1.05, z - 0.35, z + 0.35, MT.rock)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const w_ = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.06, 10), MT.steelL); w_.rotation.z = Math.PI / 2; w_.position.copy(W3(x + sx * 0.45, 0.17, z + sz * 0.3)); add(G, w_, false); } };
  tub(-3.9, 4.7); tub(-3.9, 3.7);
  // pipe runs: two pipes along each side wall under the string course, with flanges, and a vertical riser
  for (const s of [-1, 1]) for (const [y, r] of [[2.0, 0.09], [1.7, 0.06]]) { const p_ = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 14, 10), MT.steelL); p_.rotation.x = Math.PI / 2; p_.position.copy(W3(s * (XW - 0.2), y, 0.8)); add(G, p_, false); for (let z = -5; z < 6.5; z += 2.2) G.add(box(s * (XW - 0.2) - 0.1, s * (XW - 0.2) + 0.1, y - r - 0.03, y + r + 0.03, z, z + 0.06, MT.steel)); }
  // a ventilation duct along the ceiling, riveted bands
  G.add(box(-1.3, 1.3, CEILY - 0.95, CEILY - 0.5, -6, 5.5, MT.steelL, { uv: [0.5, 0.5] }));
  for (let z = -5.5; z < 5.5; z += 0.9) G.add(box(-1.34, 1.34, CEILY - 0.99, CEILY - 0.46, z, z + 0.06, MT.steel));
  // cables festooned across the hall from girder to girder
  for (const [z, c] of [[0.4, 3], [2.6, 2], [4.8, 3]]) for (let k = 0; k < c; k++) { let prev = null; for (let i = 0; i <= 8; i++) { const x = -XW + 0.4 + (i / 8) * (2 * XW - 0.8), y = CEILY - 0.6 - Math.sin((i / 8) * Math.PI) * (0.35 + 0.12 * k), pt = [x, y, z - 0.25 + k * 0.1]; if (prev) G.add(strut(prev, pt, 0.025, 0.025, MT.oakD)); prev = pt; } }
  // damp bands: dark grime low on the brick walls and below the string course, stone block footings in the corners
  for (const s of [-1, 1]) { const x0 = s < 0 ? -XW : XW - 0.05, x1 = s < 0 ? -XW + 0.05 : XW; G.add(box(x0, x1, 0.7, 1.4, ZMIN, WALLZ, MT.brickDk, { uv: [0.6, 0.6] })); G.add(box(x0, x1, 3.2, CEILY, ZMIN, WALLZ, MT.brickDk, { uv: [0.6, 0.6] })); }
  G.add(box(-XW, XW, 0.5, 1.1, WALLZ - 0.16, WALLZ - 0.12, MT.brickDk, { uv: [0.6, 0.6] }));
  // mouth linings: a brick liner at the inside of each arch, in the drift's own tone, so the three drifts are read at the arch
  for (const d of DRIFTS) for (const s of [-1, 1]) G.add(box(d.x + s * (d.w / 2) - (s > 0 ? 0.25 : 0), d.x + s * (d.w / 2) + (s < 0 ? 0.25 : 0), 0, d.h - 1.5, WALLZ + 0.2, WALLZ + 2.6, MT[d.brick], { uv: [0.7, 0.7] }));
}

// ---- Y: material mix and the two hero objects ---------------------------------------------------------------------------
// hero 1: the switchboard gantry over the points: a brass frame, a glass-fronted tiled board with three big lenses (warm, green, blue) and the
//   path of the request drawn as a lit line from the trunk lens to the drift lens. Hero 2: the clerk's desk at the right with two lit screens,
//   a marble top and a paper ledger. Plus glass lamp shades, canvas tarps, a paper notice board, tiled dado, neon tubes, brass fittings.
function buildHeroes(G, anim) {
  const gz = 3.4, gx0 = -3.1, gx1 = 3.5, gy0 = 3.1, gy1 = 4.9;
  for (const x of [gx0 - 0.1, gx1 + 0.1]) { G.add(box(x - 0.14, x + 0.14, 0, gy1, gz - 0.14, gz + 0.14, MT.brass, { uv: [0.4, 0.4] })); G.add(box(x - 0.3, x + 0.3, 0, 0.3, gz - 0.3, gz + 0.3, MT.marble, { uv: [0.5, 0.5] })); }
  G.add(box(gx0 - 0.2, gx1 + 0.2, gy0 - 0.12, gy0, gz - 0.2, gz + 0.2, MT.brass)); G.add(box(gx0 - 0.2, gx1 + 0.2, gy1, gy1 + 0.12, gz - 0.2, gz + 0.2, MT.brass));
  // tiled back panel in three tones, one per drift
  const w3 = (gx1 - gx0) / 3;
  DRIFTS.forEach((d, i) => {
    const x0 = gx0 + i * w3, x1 = x0 + w3, tile = ['tileW', 'tileG', 'tileB'][i];
    G.add(box(x0, x1, gy0, gy1, gz - 0.06, gz + 0.06, MT[tile], { uv: [0.5, 0.5] }));
    const xc = (x0 + x1) / 2, yc = gy1 - 0.62;
    const plate = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.55, 0.05), [MT.steel, MT.steel, MT.steel, MT.steel, MT[d.sign], MT.steel]); plate.position.copy(W3(xc, gy0 + 0.42, gz - 0.12)); add(G, plate);
    // the lens: a brass ring, a glass front, a lit disc behind it
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 8, 24), MT.brass); ring.position.copy(W3(xc, yc, gz - 0.12)); add(G, ring);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.43, 24), MT['disc' + 'WGB'[i]]); disc.position.copy(W3(xc, yc, gz - 0.1)); add(G, disc, false);
    const L = new THREE.PointLight(d.light, 5, 5, 1.6); L.position.copy(W3(xc, yc - 0.1, gz - 0.9)); G.add(L);
    // a neon tube under each lens
    G.add(box(x0 + 0.2, x1 - 0.2, gy0 + 0.1, gy0 + 0.16, gz - 0.2, gz - 0.14, MT[d.inlay]));
  });
  // the lit path across the board: trunk to the three lenses (a trace)
  G.add(box(gx0 + 0.2, gx1 - 0.2, gy1 - 0.2, gy1 - 0.15, gz - 0.16, gz - 0.1, MT.inlayW));
  // hanging rods to the girder
  for (const x of [gx0 + 0.6, gx1 - 0.6]) G.add(box(x - 0.025, x + 0.025, gy1 + 0.12, CEILY - 0.5, gz - 0.025, gz + 0.025, MT.brass));
  // hero 2: the desk
  const dx = 5.3, dz = 4.6;
  G.add(box(dx - 1.1, dx + 1.1, 0.75, 0.85, dz - 0.7, dz + 0.7, MT.marble, { uv: [0.5, 0.5] }));
  for (const sx of [-1, 1]) G.add(box(dx + sx * 1.0 - 0.06, dx + sx * 1.0 + 0.06, 0, 0.75, dz - 0.6, dz + 0.6, MT.brass));
  G.add(box(dx - 1.0, dx + 1.0, 0.1, 0.7, dz + 0.55, dz + 0.65, MT.oakD, { uv: [0.5, 0.5] }));
  [[-0.5, 'screenG'], [0.5, 'screenW']].forEach(([o, m]) => { G.add(box(dx + o - 0.4, dx + o + 0.4, 0.95, 1.55, dz + 0.1, dz + 0.4, MT.steel, { uv: [0.5, 0.5] })); add(G, box(dx + o - 0.34, dx + o + 0.34, 1.0, 1.5, dz + 0.04, dz + 0.1, MT[m]), false); const l = new THREE.PointLight(m === 'screenG' ? 0x50d080 : 0xffb050, 3.2, 3.5, 1.6); l.position.copy(W3(dx + o, 1.25, dz - 0.4)); G.add(l); });
  G.add(box(dx - 0.5, dx + 0.1, 0.85, 0.89, dz - 0.5, dz - 0.1, MT.paper)); // the ledger
  // brass lamp with a glass shade on the desk
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35, 8), MT.brass); stem.position.copy(W3(dx + 0.85, 1.03, dz - 0.3)); add(G, stem, false);
  const sh = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), MT.glass); sh.position.copy(W3(dx + 0.85, 1.2, dz - 0.3)); add(G, sh, false);
  // notice board (paper sheets pinned on a cork-oak panel) and a tiled dado at the left wall
  G.add(box(-XW, -XW + 0.1, 1.2, 2.5, -3.5, -1.3, MT.oak, { uv: [0.5, 0.5] }));
  for (let k = 0; k < 6; k++) G.add(box(-XW + 0.1, -XW + 0.13, 1.4 + (k % 2) * 0.5, 1.8 + (k % 2) * 0.5, -3.3 + k * 0.33, -3.1 + k * 0.33, MT.paper));
  for (const s of [-1, 1]) G.add(box(s * XW - (s > 0 ? 0.1 : 0), s * XW + (s < 0 ? 0.1 : 0), 0.7, 1.35, 0.4, WALLZ, [MT.tileW, MT.tileG][s > 0 ? 1 : 0], { uv: [0.5, 0.5] }));
  // canvas tarps over crates and a cloth banner under the ext4 sign
  G.add(box(5.2, 6.1, 1.1, 1.3, 0.5, 2.6, MT.canvas, { uv: [0.5, 0.5] }));
  G.add(box(-5.9, -5.2, 0.05, 0.9, -4.1, -2.9, MT.canvas, { uv: [0.5, 0.5] }));
  // brass trim: a rail along the pit, brass sheave caps
  G.add(box(-6.8, -6.7, 1.0, 1.06, 0.8, 3.4, MT.brass));
}

// ---- round 15: titles (the layer's name in the hall, one variant shown at a time) ----------------------------------------
// round 17: the letters are the game's own title face (TK, 7x9 cells with a lowercase), one texel per letter cell and each
// cell a little over one screen pixel in the picked shot, so no stroke or gap drops out; the owner's letter case applies
// (every variant was designed in capitals)
// a grey texture of the size of a board (metres) with the text at cap height capM (nine cells); fg/bg are grey values
function pixelSign(text, wm, hm, capM, { fg = 0.3, bg = 0.95, border = 0.4, bw = 1 } = {}) {
  const m = TK.mask(text, { font: 'nullion', space: 4 }), tx = capM / 9, W = Math.round(wm / tx), H = Math.round(hm / tx);
  if (m.w > W - 4 || H < m.h + 2 * bw + 2) throw new Error(`vfs titles: "${text}" (${m.w} texels) does not fit a ${W} x ${H}-texel board`);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g_ = c.getContext('2d');
  const gv = (v) => { const q = Math.round(v * 255); return `rgb(${q},${q},${q})`; };
  g_.fillStyle = gv(border); g_.fillRect(0, 0, W, H); g_.fillStyle = gv(bg); g_.fillRect(bw, bw, W - 2 * bw, H - 2 * bw);
  g_.fillStyle = gv(fg);
  const x0 = Math.floor((W - m.w) / 2), y0 = Math.floor((H - m.h) / 2);
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.bits[y * m.w + x]) g_.fillRect(x0 + x, y0 + y, 1, 1);
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const TITLE_TEXT = 'Virtual file system';
const titleText = () => TK.cased('kernel-vfs', TITLE_TEXT, 'upper');
function faceBox(w_, h_, d_, front, side) { return new THREE.Mesh(new THREE.BoxGeometry(w_, h_, d_), [side, side, side, side, front, side]); }
function buildTitles(G, anim) {
  const T = {}, txt = titleText();
  // T1: an enamel nameboard hung on the front of the switchboard's lower brass beam, across both posts, lit along its whole
  // length by a strip lamp under a steel hood on its top edge (round 17: it was two lamps at the ends)
  {
    const g_ = new THREE.Group(); T.T1 = g_; G.add(g_);
    const x0 = -3.9, x1 = 4.3, y0 = 2.22, y1 = 2.96, z = 3.1, tex = pixelSign(txt, x1 - x0, y1 - y0, 0.432, { fg: 0.2 });
    const face = mat(B_('signW'), '#f0e0b8', { map: tex });
    const b = faceBox(x1 - x0, y1 - y0, 0.04, face, MT.steel); b.position.copy(W3((x0 + x1) / 2, (y0 + y1) / 2, z)); add(g_, b);
    g_.add(box(x0 - 0.04, x1 + 0.04, y0 - 0.04, y1 + 0.02, z + 0.02, z + 0.07, MT.steel)); // the steel backing frame
    for (const x of [x0 + 0.8, (x0 + x1) / 2, x1 - 0.8]) g_.add(box(x - 0.05, x + 0.05, y1 - 0.06, 3.08, z + 0.07, z + 0.1, MT.steel)); // straps up onto the beam
    // the strip lamp: a shallow steel hood along the top edge on three brackets, a row of small bulbs under it
    g_.add(box(x0 + 0.1, x1 - 0.1, y1 + 0.1, y1 + 0.15, z - 0.42, z - 0.02, MT.steel));
    g_.add(box(x0 + 0.1, x1 - 0.1, y1 + 0.02, y1 + 0.15, z - 0.45, z - 0.41, MT.steel));
    for (const x of [x0 + 0.8, (x0 + x1) / 2, x1 - 0.8]) g_.add(box(x - 0.03, x + 0.03, y1 + 0.02, y1 + 0.1, z - 0.4, z - 0.02, MT.steel));
    const n = 6;
    for (let k = 0; k < n; k++) {
      const x = x0 + 0.5 + (k + 0.5) * (x1 - x0 - 1.0) / n;
      add(g_, new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), MT.bulb), false).position.copy(W3(x, y1 + 0.07, z - 0.3));
      const l = new THREE.PointLight(0xffe0a8, 1.8, 1.9, 1.5); l.position.copy(W3(x, y1 + 0.02, z - 0.5)); g_.add(l);
    }
  }
  // T2: a lamp box hung on chains from the ventilation duct over the trunk track: lit letters in a dark glass front
  {
    const g_ = new THREE.Group(); T.T2 = g_; G.add(g_);
    const cx = 0.2, wm = 5.6, y0 = 2.0, y1 = 2.5, z = 1.4, tex = pixelSign(txt, wm, y1 - y0, 0.3, { fg: 1, bg: 0.12, border: 0.05 });
    const face = mat(B_('signW'), '#2a2018', {}); face.map = null; face.emissive = new THREE.Color('#ffd890'); face.emissiveMap = tex; face.userData.flat = '#c8a060';
    const b = faceBox(wm, y1 - y0, 0.22, face, MT.steel); b.position.copy(W3(cx, (y0 + y1) / 2, z)); add(g_, b, false);
    g_.add(box(cx - wm / 2 - 0.04, cx + wm / 2 + 0.04, y1, y1 + 0.05, z - 0.13, z + 0.13, MT.steel)); g_.add(box(cx - wm / 2 - 0.04, cx + wm / 2 + 0.04, y0 - 0.05, y0, z - 0.13, z + 0.13, MT.steel));
    for (const x of [-1.0, 1.4]) { g_.add(strut([x, y1 + 0.05, z], [x, CEILY - 0.95, z], 0.03, 0.03, MT.steel)); g_.add(box(x - 0.08, x + 0.08, CEILY - 0.99, CEILY - 0.95, z - 0.08, z + 0.08, MT.steelL)); }
    const l = new THREE.PointLight(0xffc070, 2.2, 3.2, 1.8); l.position.copy(W3(cx, y0 + 0.1, z - 0.6)); g_.add(l);
  }
  // T3: a painted canvas banner on two battens, hung on long ropes from the near girder over the platform
  {
    const g_ = new THREE.Group(); T.T3 = g_; G.add(g_);
    const x0 = -2.3, x1 = 2.7, y0 = 1.98, y1 = 2.42, z = 0.4, tex = pixelSign(txt, x1 - x0, y1 - y0, 0.23, { fg: 0.14, bg: 0.9, border: 0.9 });
    const cloth = mat(B_('canvas'), '#e0cca0', { map: tex, side: THREE.DoubleSide });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0, 16, 2), cloth); pl.position.copy(W3((x0 + x1) / 2, (y0 + y1) / 2, z)); add(g_, pl);
    const pos = pl.geometry.attributes.position, base = Float32Array.from(pos.array);
    for (const y of [y0 - 0.05, y1]) g_.add(box(x0 - 0.1, x1 + 0.1, y, y + 0.05, z - 0.03, z + 0.03, MT.oakD));
    for (const x of [x0 + 0.15, x1 - 0.15]) g_.add(strut([x, y1 + 0.05, z], [x, CEILY - 0.5, z], 0.025, 0.025, MT.oakD));
    anim.push((t) => { for (let k = 0; k < pos.count; k++) { const q = base[k * 3 + 1] / ((y1 - y0) / 2); pos.setZ(k, base[k * 3 + 2] + Math.sin(t * 0.8 + base[k * 3] * 1.3) * 0.03 * (1 - q * q)); } pos.needsUpdate = true; });
  }
  return T;
}
TK.onCase('kernel-vfs', () => worlds.clear());
const TITLE_REC = 'T1';
const worlds = new Map();
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = [], lights = []; scene.add(G);
  buildShell(G); for (const d of DRIFTS) buildDrift(G, d, lights); buildTrack(G); buildCage(G, anim); buildSigns(G); buildBulbs(G, anim); buildTraces(G, anim); buildPuddles(G, anim); buildClutter(G); buildHeroes(G, anim);
  const TT = buildTitles(G, anim);
  // the key: one shadowed lamp high in the cage's end of the roof, throwing the columns' and girders' shadows across the plates
  const keyL = new THREE.SpotLight(0xffe2b0, 55, 22, 0.9, 0.6, 1.2); keyL.position.copy(W3(-5.2, CEILY - 0.8, -2.0)); keyL.target.position.copy(W3(1.5, 0, 3.5)); keyL.castShadow = true; keyL.shadow.mapSize.set(512, 512); keyL.shadow.bias = -0.0006; keyL.shadow.camera.near = 0.5; keyL.shadow.camera.far = 25; G.add(keyL, keyL.target);
  const rim = new THREE.PointLight(0x9ab8ff, 8, 14, 1.4); rim.position.copy(W3(5.5, 2.6, -1.5)); G.add(rim);
  scene.add(new THREE.HemisphereLight(0x5a5040, 0x4a3220, 2.5));
  scene.fog = new THREE.Fog(0x1a1008, 10, 36);
  scene.traverse((o) => { if (o.isLight) o.intensity *= o.isHemisphereLight ? DIM * 0.8 : DIM; });
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx ?? 150, vy: P.vy ?? 88, f: P.f ?? FOC, eye: P.eye ?? 1.6, ex: P.ex ?? 0, ez: P.ez ?? -1, near: 0.1, far: 80 });
  const wd = { scene, cam, update: (t) => { const cur = window.SP_TITLE?.['kernel-vfs'] ?? TITLE_REC; if (!TT[cur]) throw new Error('vfs: no title ' + cur); for (const [k, g_] of Object.entries(TT)) g_.visible = k === cur; for (const a of anim) a(t); } };
  worlds.set(key, wd); return wd;
}
function paint(img, fl, P, t, mask) {
  const wd = world(P), pal = palFor();
  wd.update(fl.motion === false ? 0 : t);
  if (window.SP_MODE === 'props') { wd.scene.updateMatrixWorld(); P3.furnish('kernel-vfs/z4-3t', wd.scene, wd.cam, fl.motion === false ? 0 : t, { K, PAL: pal, R }); }
  return K.frame(wd.scene, wd.cam, img, { fl, pal, mask, spread: 0.05, grain: 0.012, edge: 0.55, crease: 0.25, ao: 0.5 });
}
SCENES['kernel-vfs/z4-3t'] = {
  name: 'Z4T Shaft station, rail fixed',
  title: 'Kernel, virtual file system: the shaft station (Z4T, rail run on to the points)',
  card: 'Z4T = Z with the trunk rail made continuous (owner: railroad looks broken at the start): the rails and sleepers stopped 0.8 m before the points, so a bare gap sat between the near track and the fan; they now run on to the split, as do the glowing floor traces beside them. Nothing else changed. Z = Y with every light dimmed to 45% (owner: quite solid, just dim it a bit); nothing else changed. Y = X made richer, colour key umber with amber and the three drifts warm / green / blue (no red brick now): umber brick with soot and cracked courses, sandstone ashlar, studded plate floor with wet puddles that mirror the lamps, each drift lined and walled in its own tone (amber, green, blue), glowing floor traces with request tokens riding them into the drifts (the abstract blend), crates, barrels, tubs, pipe runs, duct and cables for depth, one shadowed key lamp and a cold rim light. X (three.js), band 3, pithead and upper levels. The shaft station where the cage stops: a brick-and-iron hall under riveted girders, the winding cage parked at the left on its rope, and from it one track that the points fan out into three drifts through dressed-stone arches. Each drift has its enamel sign (ext4 with its stacked blocks, proc with a dial, nfs with a wave between two nodes) and its own working light at the far end: warm sodium, cold green tube, a pale blue lamp string. One read() arrives on one track and is sent to the right working. Made of brick, dressed stone, riveted steel, steel plate and timber sets; lit only by caged electric bulbs and the shade lamps over the signs. Camera: standing on the platform, a wide view across the hall (the thumbs move round it). Sound: brick, sandstone, riveted steel, plate floor, wet puddles · hall · request tokens glide along the floor traces into the three drifts (20 s a run, staggered), the cage bobs (7 s), hanging lamps swing (5.7 s) and the puddles ripple. Round 15 (titles): the layer\'s name was added in the hall in three variants (an enamel nameboard on the switchboard, a lamp box over the track, a painted banner); the recommended one is shown by default. Round 17 (titles): the letters are the game\'s title face and follow the chosen letter case, and the nameboard is lit by a strip lamp along its top edge.',
  layer: 'kernel-vfs',
  titleCase: true,
  titles: [
    { id: 'T1', name: 'Enamel nameboard on the switchboard', how: 'Round 17: a cream enamel station nameboard with dark letters in the game\'s own title face, a little wider and taller, strapped to the front of the switchboard\'s lower brass beam and lit along its whole length by a strip lamp under a steel hood on its top edge, like the enamel plates already over the drifts.', rec: true, why: 'It is made the way this hall already makes its signs, sits on the hero structure in the middle of the frame, and now takes one even light from end to end.' },
    { id: 'T2', name: 'Lamp box over the track', how: 'Round 17: in the game\'s own title face, the box a little wider. A steel lamp box with lit amber letters in a dark glass front, hung on two rods from the ventilation duct over the trunk track, nearer the camera, like an illuminated underground platform sign.' },
    { id: 'T3', name: 'Painted canvas banner', how: 'Round 17: in the game\'s own title face, the letters no longer jostled. A canvas banner on two wooden battens with the name painted in dark letters, hung on long ropes from the near girder over the platform and stirring slightly, like a colliery or union banner.' },
  ],
  mode: 'cga16-muted',
  ramps: Object.fromEntries(Object.entries(R).filter(([n]) => !n.startsWith('critter'))), // the critters' colours stay out: the in-game and graded passes re-snap the set to these
  s2: { default: 0.75 },
  takes: [
    { id: 'V41', name: 'The trunk is one unbroken track', area: 'form', refs: ['r1', 'r2', 'r4'],
      seen: 'r1, r2 and r4: a mine track is two continuous rails on regular sleepers all the way into the points; a gap or a stub reads as a drawing error.',
      rule: 'Rails and sleepers on the trunk run unbroken from the foreground to where the three tracks split.',
      apply: 'The trunk list of track points now ends exactly at the start of the three curves (z 1.6), so the last rail segment and its sleeper join the fan; the glowing trace beside it ends there too.' },
    { id: 'Z1', name: 'Dimmer working light', area: 'light', refs: ['r1', 'r2'],
      seen: 'Real shaft stations are lit by sparse caged bulbs and leave the walls in gloom (r1, r2).',
      rule: 'The kernel is not bright and cheery: the same room, with every light turned down a notch.',
      apply: 'Every point, spot and hemisphere light intensity is multiplied by 0.45 (the hemisphere fill by 0.36); geometry, colours and cameras are untouched.' },
    { id: 'X1', name: 'One track, three drifts', area: 'form', refs: ['r1', 'r2', 'r4'],
      seen: 'Junction plans (r4) show a single line splitting at points into branches; a shaft station (r1, r2) is a hall where the workings open off the cage.',
      rule: 'The idea reads as geometry: one way in, a switch, and several ways on, each to a different place.',
      apply: 'A trunk track from the foreground splits by Bezier curves into three tracks that each enter a drift through its own arch; the points lever and a lamp stand at the split.' },
    { id: 'X2', name: 'A sign and a light for every drift', area: 'light', refs: ['r2', 'r3'],
      seen: 'Underground junctions carry enamel plates at each branch, lit by a shade lamp, and each working has its own light at the end.',
      rule: 'Each branch has its name on a plate and its own colour of light, so they are told apart at a glance.',
      apply: 'Three enamel plates with glyphs (blocks, dial, wave) under shade lamps; the drifts end in warm, green and blue glow with lamps in them of those colours.' },
    { id: 'X3', name: 'Brick, stone, steel', area: 'palette', refs: ['r3', 'r5'],
      seen: 'Pit stations are brick vaults with dressed arches and cast or riveted iron (r1, r5).',
      rule: 'Depth is told by materials: brick and iron, electric light, a scrap of rock behind the arches.',
      apply: 'Brick walls with stone arch rings and string courses, plate floor, riveted steel columns and girders, timber sets and rock inside the drifts.' },
    { id: 'X4', name: 'The cage waits at the station', area: 'form', refs: ['r1', 'r6'],
      seen: 'The headframe and cage (r6) are the one way down; at a station the cage stops level with the floor behind a lattice gate.',
      rule: 'The shaft is physical: a cage, its rope into the roof, a pit edge with a rail.',
      apply: 'A lattice-gated cage level with the floor at the left, its rope through a sheave under the girder, guides down the pit wall and a glow from below.' },
    { id: 'X5', name: 'Brick, plate, grain', area: 'texture', refs: ['r5', 'r1'],
      seen: 'Old brick with deep mortar (r5), plate floors and riveted iron (r1).',
      rule: 'Each material carries one calm low-frequency pattern of its kind.',
      apply: 'Brick courses with colour variation, diamond steel plate, oak grain on the timber sets, rough rock in the drifts, ashlar on the arch rings.' },
    { id: 'X6', name: 'A lamp swings, the pit breathes', area: 'motion', refs: ['r2', 'r4'],
      seen: 'Hanging work lamps sway in the draught of a shaft; the working below glows.',
      rule: 'Slow motion only: a swung bulb and a breathing glow.',
      apply: 'One caged bulb swings (6 s) and its pool slides; the pit glow and the cage sway by a few percent.' },
  ],
  thumbs: [
    { label: 'the platform: cage left, three drifts ahead', ex: 0, ez: -2.5, eye: 1.6, vx: 150, vy: 88 },
    { label: 'from the cage side, looking across to nfs', ex: -4.6, ez: -0.5, eye: 1.6, vx: 60, vy: 90, f: 120 },
    { label: 'low and near the ext4 sign', ex: -2.6, ez: 3.2, eye: 1.15, vx: 175, vy: 100, f: 125 },
    { label: 'from the girders, down on the points', ex: 0.6, ez: -2.2, eye: 3.3, vx: 150, vy: 58, f: 130 },
    { label: 'from the right, back toward the cage', ex: 5.2, ez: 2.0, eye: 1.55, vx: 250, vy: 90, f: 120 },
    { label: 'close on the points lever and the three tracks', ex: 1.7, ez: -0.2, eye: 1.2, vx: 120, vy: 96, f: 185 },
    { label: 'wide: the whole hall', ex: 0, ez: -5, eye: 1.7, vx: 150, vy: 84, f: 92 },
  ],
  pick: 0,
  pickWhy: 'The platform view shows the cage, the points and all three signed drifts at once; the centre of the frame (the cursor lane) is the dim proc drift and the trunk track.',
  landed: {
    V41: 'yes: in the picked shot the two rails and the sleepers now run unbroken from the bottom edge into the fan of the three tracks (the old picture had a bare floor gap of about 0.8 m between them); checked at 2x.',
    Z1: 'yes: all point, spot and hemisphere lights scaled by 0.45; scene content, camera and props unchanged.',
    X1: 'yes: one trunk track from the foreground fans out through the points into the three arches; the lever and its green lamp stand at the split.',
    X2: 'yes: orange, green and blue plates over the three arches, each with its own glyph, and a different light at the end of each drift (warm door, green glow, blue-white).',
    X3: 'yes: brick walls with dressed-stone arch rings, riveted steel columns and girders, steel plate floor; no sky, electric bulbs only.',
    X4: 'partly: the lattice-gated cage and the rope to the sheave read at the left edge in the picked shot; in the side shots it is cropped or a dark mass.',
    X5: 'yes: brick courses, plate diamonds, oak grain and rock, one step of contrast each.',
    X6: 'partly: one bulb swings slowly (light pools slide on the plates) and the pit glow breathes; both small.',
  },
  render(F, fl, P) { return { L: { amb: 0.3, key: { dir: [0, -0.3, 0.9], i: 0.1 }, points: [], haze: { pos: 0.1, amt: 0 } }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
