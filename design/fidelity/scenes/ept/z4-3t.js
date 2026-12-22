// ept/z4-3t (round 11): Case inside a case, polished. From t8-3t (owner picked its high shot): a museum hall; a big vitrine holds an
// offset inner case, and in it a CPU on its plinth, large and gallery-lit; panelled walls, other exhibits, a coffered ceiling.
// Teal palette, three.js (three/kit.js). Needs `T3` in scope.
{
const K = T3, { THREE, V, box, mat } = K;
const Q0 = '#000c0c', Q1 = '#063e3c', Q2 = '#1c9c8e', Q3 = '#a0fcec';
const R = { stone: [Q0, Q0, Q1, Q1, Q2], conc: [Q0, Q1, Q2, Q3], steel: [Q0, Q1, Q2, Q3], lamp: [Q2, Q3], water: [Q0, Q1, Q2], glass: [Q1, Q2, Q3], paint: [Q1, Q2, Q3], wood: [Q0, Q1, Q2], brass: [Q1, Q2, Q3, Q3], velvet: [Q0, Q1, Q2], void: [Q0, Q0, Q1] };
const NAMES = ['stone', 'conc', 'steel', 'lamp', 'water', 'glass', 'paint', 'wood', 'brass', 'velvet'];
const BANDS = [{ name: 'void', ramp: 'void', ramps: [[Q0]], cool: false }, ...NAMES.map((n) => ({ name: n, ramp: n, ramps: [R[n]], cool: false }))];
const h2 = K.hash2, tn = K.tnoise, TAU = Math.PI * 2;
const BASE = { ex: 0.3, ey: 10, ez: -9.5, pitch: 28, yaw: 0, f: 240 };
const shot = (P) => ({ ...BASE, dist: 3, ...P });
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
  const n01 = (x, y, p) => tn(x, y, p) - 0.5;
  // parquet: rows of planks, each plank its own tone, butt joints staggered
  const parquet = K.canvasTex(64, (x, y) => { const row = y >> 3, xx = (x + (row % 3) * 21) % 64, cut = (xx % 40) < 1; return (y % 8) < 1 || cut ? 0.5 : 0.86 + (h2(Math.floor((x + (row % 3) * 21) / 40), row) - 0.5) * 0.24 + n01(x / 8, y / 3, 8) * 0.06; });
  // wainscot panels: a raised field with a bevelled lit edge
  const panel = K.canvasTex(64, (x, y) => { const ex = Math.min(x, 63 - x), ey = Math.min(y, 63 - y), e = Math.min(ex, ey); if (e < 4) return 0.55; if (e < 6) return x + y < 64 ? 1.0 : 0.62; return 0.86 + n01(x / 5, y / 14, 6) * 0.14; });
  // plastered wall: big stone blocks with soft stains
  const wall = K.canvasTex(64, (x, y) => { const row = y >> 4, xx = (x + (row & 1) * 16) & 31; return (xx === 0 || (y & 15) === 0) ? 0.6 : 0.88 + (h2((x + (row & 1) * 16) >> 5, row) - 0.5) * 0.12 + n01(x / 11, y / 11, 6) * 0.1; });
  const ceil = K.canvasTex(64, (x, y) => ((x % 32) < 2 || (y % 32) < 2 ? 0.6 : 0.85 + n01(x / 9, y / 9, 7) * 0.12));
  const marble = K.canvasTex(64, (x, y) => { const v = Math.abs(Math.sin((x * 0.1 + y * 0.05 + tn(x / 16, y / 16, 4) * 7))); return 0.9 - (v < 0.07 ? 0.3 : 0) + n01(x / 7, y / 7, 9) * 0.1 - ((x % 32) < 1 || (y % 32) < 1 ? 0.12 : 0); });
  const brush = K.canvasTex(64, (x, y) => 0.88 + n01(x / 40, y / 1.4, 4) * 0.25 + ((x % 16) < 1 ? -0.1 : 0));
  const velvet = K.canvasTex(32, (x, y) => (((x + y) & 3) ? 0.82 : 0.6) + ((x - y) & 7 ? 0 : 0.1) + n01(x / 5, y / 5, 6) * 0.05);
  // the board under the chip: traces, pads and vias
  const board = K.canvasTex(64, (x, y) => { const g = ((x % 8) === 0 || (y % 8) === 0) ? 1.0 : 0.82; const via = h2(x >> 3, y >> 3) > 0.9 && (x % 8) > 2 && (x % 8) < 6 && (y % 8) > 2 && (y % 8) < 6 ? 1.15 : 1; return g * via * (0.9 + n01(x / 7, y / 7, 9) * 0.08); });
  // the die: a floorplan. Big cores, banded cache, a ring of IO; every block a different tone with a fine row pattern
  const die = K.canvasTex(64, (x, y) => {
    const cx = x >> 4, cy = y >> 4, ring = x < 4 || y < 4 || x > 59 || y > 59;
    if (ring) return (x + y) % 3 ? 0.65 : 1.0;
    const core = (cy < 2 && (cx === 0 || cx === 2)) || (cy >= 2 && cx === 1);
    const lx = x & 15, ly = y & 15, edge = lx < 1 || ly < 1;
    if (edge) return 0.45;
    if (core) return ((ly >> 1) & 1) ? 1.0 : 0.72;
    if ((cx + cy) & 1) return ((lx >> 2) & 1) ? 0.86 : 0.64;
    return 0.8 + h2(x, y) * 0.2;
  });
  die.offset.set(0.5, 0.5);
  const plaque = K.canvasTex(64, (x, y) => ((y % 8) >= 2 && (y % 8) < 5 && x > 4 && x < 4 + 20 + h2(y >> 3, 3) * 36 && h2(x >> 1, y >> 3) > 0.25 ? 1.0 : 0.55));
  // framed pictures: nested offset squares (a case in a case), a page-table tree, and a core-memory grid
  const nest = K.canvasTex(64, (x, y) => { let best = 9; for (let k = 0; k < 5; k++) { const x0 = 3 + k * 6 + (k & 1 ? 3 : 0), x1 = 60 - k * 4 - (k & 1 ? 0 : 3), y0 = 3 + k * 5, y1 = 60 - k * 5; const d = Math.min(Math.abs(x - x0) + (y < y0 || y > y1 ? 5 : 0), Math.abs(x - x1) + (y < y0 || y > y1 ? 5 : 0), Math.abs(y - y0) + (x < x0 || x > x1 ? 5 : 0), Math.abs(y - y1) + (x < x0 || x > x1 ? 5 : 0)); best = Math.min(best, d); } return best < 1.2 ? 1.0 : 0.5 + n01(x / 6, y / 6, 8) * 0.12; });
  const tree = K.canvasTex(64, (x, y) => { const lvl = Math.floor(y / 16), n = 1 << lvl, cell = 64 / n, c = Math.floor(x / cell), mid = (c + 0.5) * cell, inBox = Math.abs(x - mid) < 5 && (y % 16) > 4 && (y % 16) < 11; const line = lvl > 0 && Math.abs(x - 32 - (mid - 32) * 0.5 - (x < 32 ? 0 : 0)) < 0.6 && (y % 16) < 4; return inBox ? 1.0 : (line || ((y % 16) === 12 && Math.abs(x - mid) < cell * 0.25 && lvl < 3)) ? 0.85 : 0.5 + n01(x / 6, y / 6, 8) * 0.1; });
  const grid = K.canvasTex(64, (x, y) => ((x % 6) < 2 && (y % 6) < 2) ? 1.0 : 0.5 + n01(x / 6, y / 6, 8) * 0.1);
  const M = (b, c, o) => mat(PAL.band(b), c, o);
  MT = {
    floor: M('wood', '#2a9a8c', { map: parquet, phong: true, shininess: 60, specular: 0x2a8a80 }), wall: M('conc', '#3aa89a', { map: wall }), wainscot: M('wood', '#2a9a8c', { map: panel }),
    ceil: M('stone', '#2a9a8c', { map: ceil }), rail: M('brass', '#4fb8a8', { phong: true, shininess: 80, specular: 0xa0fcec }),
    marble: M('conc', '#3f9e90', { map: marble, phong: true, shininess: 90, specular: 0x7ad8c8 }), marbleD: M('stone', '#2a9a8c', { map: marble }),
    steel: M('steel', '#2a9a8c', { map: brush, phong: true, shininess: 60, specular: 0x5ac8b8 }), steelD: M('steel', '#1a7a6e'), brass: M('brass', '#5ac0b0', { phong: true, shininess: 90, specular: 0xc0fff0, emissive: '#04201c' }),
    lamp: M('lamp', '#ffffff', { emissive: '#a0fcec' }), glassE: M('glass', '#7ad8c8', { emissive: '#2a8a80', phong: true, shininess: 200, specular: 0xffffff }),
    paint: M('paint', '#7ad8c8'), paintD: M('paint', '#0e6a60'), velvet: M('velvet', '#2a9a8c', { map: velvet }), voidm: M('void', '#000c0c'),
    board: M('paint', '#1f7a6e', { map: board, phong: true, shininess: 50, specular: 0x4ac0b0 }), die: M('conc', '#2f8e80', { map: die, phong: true, shininess: 40, specular: 0x4a9a8c, emissive: '#031a17' }),
    ihs: M('steel', '#3a9c8e', { map: brush, phong: true, shininess: 90, specular: 0x90e8d8, emissive: '#031a17' }), plaque: M('brass', '#a0fcec', { map: plaque, emissive: '#06403a' }),
    nest: M('paint', '#7ad8c8', { map: nest, emissive: '#0a3a34' }), tree: M('paint', '#7ad8c8', { map: tree, emissive: '#0a3a34' }), grid: M('paint', '#7ad8c8', { map: grid, emissive: '#0a3a34' }),
    glassTube: M('glass', '#a0fcec', { emissive: '#40a898' }), core: M('stone', '#1c8e80', { map: grid }),
  };
  MT.lamp.fog = false;
}
const bx = (G, m, x0, x1, y0, y1, z0, z1, uv = 1.4) => { const o = box(x0, x1, y0, y1, z0, z1, m, { uv: [uv, uv] }); G.add(o); return o; };
const gm = (G, geo, m, x, y, z, o = {}) => { const me = K.shadowed(new THREE.Mesh(geo, m)); me.position.copy(V(x, y, z)); me.rotation.set(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0); if (o.cast === false) me.castShadow = false; G.add(me); return me; };
const cyl = (G, m, rt, rb, h, x, y, z, o = {}) => gm(G, new THREE.CylinderGeometry(rt, rb, h, o.seg ?? 16), m, x, y, z, o);
const tor = (G, m, Rr, r, x, y, z, o = {}) => gm(G, new THREE.TorusGeometry(Rr, r, 6, o.seg ?? 24), m, x, y, z, o);
const ptl = (G, L, x, y, z, i, range = 9, col = 0xd0fff4) => { const pl = new THREE.PointLight(col, i, range, 1.5); pl.position.copy(V(x, y, z)); G.add(pl); L.push([pl, i, x + z]); return pl; };
const lampb = (G, x, y, z, s = 0.3) => { const l = bx(G, MT.lamp, x - s / 2, x + s / 2, y - s / 2, y + s / 2, z - s / 2, z + s / 2); l.castShadow = false; return l; };
// a glass case, drawn as its frame: corner posts, top and bottom rails, mullions, lit glass edges and a hinged door in the front
function cage(G, x0, x1, y0, y1, z0, z1, t, mP, mR, doorx, dw = 0.9) {
  for (const x of [x0, x1]) for (const z of [z0, z1]) { bx(G, mP, x - t, x + t, y0, y1, z - t, z + t); bx(G, MT.glassE, x - t * 0.35 * (x < (x0 + x1) / 2 ? -1 : 1) - 0.02, x - t * 0.35 * (x < (x0 + x1) / 2 ? -1 : 1) + 0.02, y0 + t, y1 - t, z - 0.02, z + 0.02).castShadow = false; }
  for (const y of [y0 + t, y1 - t]) { bx(G, mR, x0, x1, y - t, y + t, z0 - t, z0 + t); bx(G, mR, x0, x1, y - t, y + t, z1 - t, z1 + t); bx(G, mR, x0 - t, x0 + t, y - t, y + t, z0, z1); bx(G, mR, x1 - t, x1 + t, y - t, y + t, z0, z1); }
  // the lid: a ribbed cap and a lit underside seen as a thin glass rim
  // the door in the front face: its frame, two hinges and a lock
  bx(G, mR, doorx - dw, doorx - dw + t * 0.7, y0 + t * 2, y1 - t * 2, z0 - t * 0.9, z0 + t * 0.2); bx(G, mR, doorx + dw - t * 0.7, doorx + dw, y0 + t * 2, y1 - t * 2, z0 - t * 0.9, z0 + t * 0.2);
  bx(G, mR, doorx - dw, doorx + dw, y1 - t * 3, y1 - t * 2, z0 - t * 0.9, z0 + t * 0.2); bx(G, mR, doorx - dw, doorx + dw, y0 + t * 2, y0 + t * 3, z0 - t * 0.9, z0 + t * 0.2);
  for (const fy of [0.25, 0.75]) bx(G, MT.brass, doorx - dw - t * 0.5, doorx - dw + t, y0 + (y1 - y0) * fy - 0.18, y0 + (y1 - y0) * fy + 0.18, z0 - t * 1.1, z0 + t);
  bx(G, MT.lamp, doorx + dw - 0.28, doorx + dw - 0.1, (y0 + y1) / 2 - 0.12, (y0 + y1) / 2 + 0.12, z0 - t * 1.3, z0 - t * 0.6).castShadow = false;
}
// ---- the idea ----------------------------------------------------------------------------------------------------------
const OUT = { x0: -6.0, x1: 6.0, z0: 3.0, z1: 10.2, y0: 0.9, y1: 7.7 }, INN = { x0: -1.4, x1: 5.5, z0: 4.2, z1: 9.0, y0: 1.5, y1: 6.2 };
const CHIP = { x: 2.2, y: 3.9, z: 6.7, S: 4.3, tilt: 0.7 };

function chip(G, anim, L) {
  const g = new THREE.Group(), S = CHIP.S, k = S / 3.9, h = S / 2, put = (m, w, hh, d, x, y, z) => { const o = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), m)); o.position.set(x, y, z); g.add(o); return o; };
  // package board (substrate) and the little parts on it
  const sub = put(MT.board, S, 0.16, S, 0, 0, 0); K.worldUV(sub.geometry, 1.9, 1.9);
  for (let i = -7; i <= 7; i++) for (const s of [-1, 1]) { if (i % 2 === 0 || Math.abs(i) > 6) continue; put(MT.brass, 0.18, 0.1, 0.1, i * 0.25, 0.12, s * (h - 0.16)); put(MT.brass, 0.1, 0.1, 0.18, s * (h - 0.16), 0.12, i * 0.25); }
  for (const [x, z] of [[-1.75, -1.75], [1.75, -1.75], [-1.75, 1.75], [1.75, 1.75], [0, 1.85], [0, -1.85]]) put(MT.steel, 0.3, 0.12, 0.2, x, 0.13, z);
  // the heat spreader as a frame lifted a little, so the die shows through the middle
  const ring = (o, i, y0, y1) => { const t = (o - i) / 2, m = (o + i) / 4; put(MT.ihs, o, y1 - y0, t, 0, (y0 + y1) / 2, o / 2 - t / 2); put(MT.ihs, o, y1 - y0, t, 0, (y0 + y1) / 2, -(o / 2 - t / 2)); put(MT.ihs, t, y1 - y0, i, o / 2 - t / 2, (y0 + y1) / 2, 0); put(MT.ihs, t, y1 - y0, i, -(o / 2 - t / 2), (y0 + y1) / 2, 0); };
  ring(2.9 * k, 2.0 * k, 0.08, 0.34); ring(2.9 * k, 2.64 * k, 0.34, 0.42); ring(2.2 * k, 2.0 * k, 0.34, 0.4);
  // the die: its floorplan on top and a rim of glints
  const d = put(MT.die, 1.9 * k, 0.14, 1.9 * k, 0, 0.15, 0); K.worldUV(d.geometry, 1.9 * k, 1.9 * k);
  // pin-1 marker and engraved lid rows
  const tri = K.poly([[-h + 0.22, 0.09, h - 0.14], [-h + 0.62, 0.09, h - 0.14], [-h + 0.22, 0.09, h - 0.55]], MT.lamp, { face: [0, 1, 0] }); tri.castShadow = false; g.add(tri);
  // contact pads along the near edge (the lit gold fingers)
  for (let i = -6; i <= 6; i++) { const p = put(MT.lamp, 0.12, 0.03, 0.26, i * 0.28, 0.1, (h - 0.14)); p.castShadow = false; }
  for (let i = -6; i <= 6; i++) for (const sx of [-1, 1]) { const p = put(MT.lamp, 0.26, 0.03, 0.12, sx * (h - 0.14), 0.1, i * 0.28); p.castShadow = false; }
  // a signal that walks the die's edge: eight lamps, one lit at a time
  const run = []; for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU, o = put(MT.lamp, 0.16, 0.05, 0.16, Math.cos(a) * 0.9 * k, 0.24, Math.sin(a) * 0.9 * k); o.castShadow = false; o.visible = false; run.push(o); }
  anim.push((t) => { const k = Math.floor(t * 4) % 8; run.forEach((o, i) => { o.visible = i === k || i === (k + 1) % 8; }); });
  g.rotation.x = CHIP.tilt; g.position.copy(V(CHIP.x, CHIP.y, CHIP.z)); G.add(g);
  // the easel behind it, on the plinth
  const sy = 2.4, cs = Math.cos(CHIP.tilt), sn = Math.sin(CHIP.tilt), under = (zs) => CHIP.y + ((zs - CHIP.z) / cs) * sn - 0.1;   // underside of the board at scene z
  bx(G, MT.velvet, CHIP.x - h - 0.2, CHIP.x + h + 0.2, sy, sy + 0.12, CHIP.z - 2.0, CHIP.z + 2.0, 1.5);                       // pad on the plinth
  bx(G, MT.brass, CHIP.x - h, CHIP.x + h, sy + 0.12, under(CHIP.z - h * cs) + 0.14, CHIP.z - h * cs - 0.1, CHIP.z - h * cs + 0.25, 1.0);   // the lip the chip rests on
  bx(G, MT.brass, CHIP.x - 1.5, CHIP.x + 1.5, sy + 0.12, under(CHIP.z + 1.0) + 0.05, CHIP.z + 0.9, CHIP.z + 1.15, 1.0);        // a stay behind the middle
  bx(G, MT.brass, CHIP.x - 1.5, CHIP.x + 1.5, sy + 0.12, under(CHIP.z + 1.8) + 0.05, CHIP.z + 1.7, CHIP.z + 1.95, 1.0);        // and a taller one
  ptl(G, L, CHIP.x, 5.6, CHIP.z - 1.8, 2.5, 6, 0xe8fff8);
}
function exhibits(G, anim, L) {
  // left of the big case: a small case on legs with a tape reel; right: one with a core-memory plane; far: a tall tube case
  const small = (cx, cz, w, kind) => {
    for (const lx of [-1, 1]) for (const lz of [-1, 1]) bx(G, MT.steelD, cx + lx * (w / 2 - 0.2) - 0.12, cx + lx * (w / 2 - 0.2) + 0.12, 0, 1.8, cz + lz * 1.2 - 0.12, cz + lz * 1.2 + 0.12);
    bx(G, MT.marble, cx - w / 2, cx + w / 2, 1.8, 2.1, cz - 1.5, cz + 1.5, 1.6);
    cage(G, cx - w / 2 + 0.1, cx + w / 2 - 0.1, 2.1, 4.6, cz - 1.3, cz + 1.3, 0.07, MT.steelD, MT.steel, cx + 0.0);
    if (kind === 'reel') { const r = cyl(G, MT.steel, 0.95, 0.95, 0.12, cx - 0.4, 3.1, cz, { rx: Math.PI / 2, seg: 20 }); cyl(G, MT.steelD, 0.28, 0.28, 0.2, cx - 0.4, 3.1, cz, { rx: Math.PI / 2 }); tor(G, MT.steelD, 0.6, 0.1, cx - 0.4, 3.1, cz, { seg: 18 }); anim.push((t) => { r.rotation.y = t * 0.6; }); bx(G, MT.steelD, cx + 0.5, cx + 1.6, 2.1, 3.0, cz - 0.6, cz + 0.6); }
    else { bx(G, MT.paintD, cx - 0.9, cx + 0.9, 2.5, 4.0, cz - 0.04, cz + 0.04); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) bx(G, MT.steel, cx - 0.75 + i * 0.3 - 0.07, cx - 0.75 + i * 0.3 + 0.07, 2.65 + j * 0.22 - 0.07, 2.65 + j * 0.22 + 0.07, cz - 0.12, cz + 0.12); }
    ptl(G, L, cx, 4.4, cz - 1.2, 4, 6);
  };
  small(-10.6, 7.5, 3.4, 'reel'); small(10.6, 7.5, 3.4, 'core');
  // far left and right: tall cases with a tube and a gear (dim)
  for (const sx of [-1, 1]) { const cx = sx * 14, cz = 15; bx(G, MT.marble, cx - 1.8, cx + 1.8, 0, 1.6, cz - 1.5, cz + 1.5, 1.6); cage(G, cx - 1.7, cx + 1.7, 1.6, 6.2, cz - 1.4, cz + 1.4, 0.08, MT.steelD, MT.steel, cx);
    if (sx < 0) { cyl(G, MT.glassTube, 0.7, 0.7, 2.2, cx, 3.2, cz, { seg: 14 }); gm(G, new THREE.SphereGeometry(0.7, 12, 8), MT.glassTube, cx, 4.3, cz); cyl(G, MT.steelD, 0.9, 0.9, 0.3, cx, 1.8, cz); }
    else { const gr = new THREE.Group(); gr.add(K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.25, 18), MT.steel))); for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU, t = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.25, 0.32), MT.steel)); t.position.set(Math.cos(a) * 1.3, 0, Math.sin(a) * 1.3); t.rotation.y = -a; gr.add(t); } gr.rotation.x = Math.PI / 2; gr.position.copy(V(cx, 3.8, cz - 0.6)); G.add(gr); anim.push((t) => { gr.rotation.z = t * 0.3; }); }
    ptl(G, L, cx, 6.0, cz - 1, 5, 7); }
}
function hall(G, L) {
  bx(G, MT.floor, -30, 30, -0.6, 0, -16, 24, 2.4);
  // walls: panelled below the dado rail, plastered stone above, pilasters, a deep cornice
  bx(G, MT.wall, -30, 30, 0, 14.6, 24, 24.8, 2.2);
  bx(G, MT.wainscot, -30, 30, 0, 3.6, 23.6, 24, 1.8); bx(G, MT.rail, -30, 30, 3.6, 3.85, 23.4, 24.1, 1.0); bx(G, MT.rail, -30, 30, 0, 0.35, 23.5, 24, 1.0);
  for (let x = -24; x <= 24; x += 8) { bx(G, MT.marble, x - 0.9, x + 0.9, 0, 13.4, 23.2, 24, 1.6); bx(G, MT.rail, x - 1.05, x + 1.05, 0, 0.5, 23.1, 24.1, 1.0); bx(G, MT.rail, x - 1.05, x + 1.05, 12.9, 13.4, 23.1, 24.1, 1.0); }
  // three framed pictures, each under its picture light
  const pic = (cx, w, hh, m, y0) => { bx(G, MT.rail, cx - w / 2 - 0.3, cx + w / 2 + 0.3, y0 - 0.3, y0 + hh + 0.3, 23.4, 23.6, 1.0); bx(G, m, cx - w / 2, cx + w / 2, y0, y0 + hh, 23.3, 23.4, w); bx(G, MT.rail, cx - w * 0.25, cx + w * 0.25, y0 + hh + 0.45, y0 + hh + 0.6, 23.0, 23.6, 1.0); lampb(G, cx, y0 + hh + 0.4, 22.8, 0.2); ptl(G, [], cx, y0 + hh * 0.5, 21.4, 5, 5); };
  pic(-19, 5.0, 4.2, MT.nest, 4.8); pic(-13, 3.4, 4.2, MT.tree, 4.8); pic(15.5, 5.5, 4.2, MT.grid, 4.8);
  // a doorway at the right: dark opening, a lit exit sign
  bx(G, MT.voidm, 20, 23, 0, 7, 23.9, 24.1, 1); bx(G, MT.rail, 19.7, 20, 0, 7.4, 23.3, 24.0, 1); bx(G, MT.rail, 23, 23.3, 0, 7.4, 23.3, 24.0, 1); bx(G, MT.rail, 19.7, 23.3, 7, 7.4, 23.3, 24.0, 1); lampb(G, 21.5, 8.2, 23.2, 0.5);
  // the ceiling: coffers and beams, a track rail carrying the gallery spots
  const cf = bx(G, MT.ceil, -30, 30, 14, 14.6, -16, 25, 2.5); cf.castShadow = false;
  for (let z = -10; z <= 22; z += 8) { const b = bx(G, MT.marbleD, -30, 30, 13, 14, z - 0.35, z + 0.35, 1.5); b.castShadow = false; }
  for (let x = -24; x <= 24; x += 8) { const b = bx(G, MT.marbleD, x - 0.35, x + 0.35, 13, 14, -16, 24, 1.5); b.castShadow = false; }
  bx(G, MT.steelD, -12, 12, 12.5, 12.75, -0.3, 0.1, 1).castShadow = false;
  // hall side walls (far, mostly fog)
  bx(G, MT.wall, -30.4, -30, 0, 14.6, -16, 24, 2.2); bx(G, MT.wall, 30, 30.4, 0, 14.6, -16, 24, 2.2);
}
function spots(G, scene, L) {
  // gallery spots on the track: each a can, a lens, and a SpotLight aimed at the case
  const aims = [[-4, 2.4, 6.5, -6.5], [-1, 3.5, 6.6, -2.5], [2.5, 5.6, 6.3, 0.5], [5.5, 3.2, 6.0, 4], [-10, 2.5, 7.5, -10], [10, 2.5, 7.5, 10]];
  for (const [tx, ty, tz, sx] of aims) {
    const sy = 12.2, sz = 0, grp = new THREE.Group(), dir = new THREE.Vector3(tx - sx, ty - sy, -(tz - sz)).normalize();
    grp.position.copy(V(sx, sy, sz)); grp.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir); G.add(grp);
    const can = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.9, 12), MT.steelD)); can.castShadow = false; grp.add(can);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 12), MT.lamp); lens.position.y = -0.46; grp.add(lens);
    const sl = new THREE.SpotLight(0xe0fff6, ty > 5 ? 200 : 300, 44, 0.27, 0.5, 1.5); sl.position.copy(V(sx, sy, sz)); sl.target.position.copy(V(tx, ty, tz)); scene.add(sl, sl.target); L.push([sl, ty > 5 ? 200 : 300, sx]);
  }
}
function build(G, anim, L, scene) {
  hall(G, []);
  // the big vitrine: marble plinth, a plaque, the frame, and an address ruler along the front edge
  bx(G, MT.marble, OUT.x0 - 0.5, OUT.x1 + 0.5, 0, OUT.y0, OUT.z0 - 0.5, OUT.z1 + 0.5, 1.6); bx(G, MT.rail, OUT.x0 - 0.6, OUT.x1 + 0.6, OUT.y0 - 0.12, OUT.y0, OUT.z0 - 0.6, OUT.z1 + 0.6, 1.0); bx(G, MT.rail, OUT.x0 - 0.6, OUT.x1 + 0.6, 0, 0.14, OUT.z0 - 0.6, OUT.z1 + 0.6, 1.0);
  bx(G, MT.plaque, -2.2, 0.4, 0.28, 0.62, OUT.z0 - 0.58, OUT.z0 - 0.5, 1.6).castShadow = false;
  for (let i = 0; i <= 24; i++) { const x = OUT.x0 + (OUT.x1 - OUT.x0) * (i / 24), big = i % 4 === 0; bx(G, MT.brass, x - 0.03, x + 0.03, OUT.y0 - 0.02, OUT.y0 + (big ? 0.2 : 0.1), OUT.z0 + 0.1, OUT.z0 + 0.26, 1.0).castShadow = false; }
  cage(G, OUT.x0, OUT.x1, OUT.y0, OUT.y1, OUT.z0, OUT.z1, 0.17, MT.steel, MT.steel, -4.3);
  // the inner case: its own riser (its floor is not the outer floor), brass frame, and its own ruler, set differently
  bx(G, MT.marble, INN.x0 - 0.3, INN.x1 + 0.3, OUT.y0, INN.y0, INN.z0 - 0.3, INN.z1 + 0.3, 1.5); bx(G, MT.rail, INN.x0 - 0.35, INN.x1 + 0.35, INN.y0 - 0.1, INN.y0, INN.z0 - 0.35, INN.z1 + 0.35, 1.0);
  for (let i = 0; i <= 13; i++) { const x = INN.x0 + (INN.x1 - INN.x0) * (i / 13); bx(G, MT.lamp, x - 0.025, x + 0.025, INN.y0, INN.y0 + (i % 3 === 0 ? 0.16 : 0.08), INN.z0 + 0.02, INN.z0 + 0.12, 1.0).castShadow = false; }
  cage(G, INN.x0, INN.x1, INN.y0, INN.y1, INN.z0, INN.z1, 0.11, MT.brass, MT.rail, -0.7, 0.6);
  // the plinth inside it, with the chip on its easel
  bx(G, MT.marble, CHIP.x - 2.5, CHIP.x + 2.5, INN.y0, 2.4, CHIP.z - 1.9, CHIP.z + 1.9, 1.5); bx(G, MT.plaque, CHIP.x - 1.2, CHIP.x + 1.2, 1.7, 2.0, CHIP.z - 1.92, CHIP.z - 1.86, 1.2).castShadow = false;
  chip(G, anim, L);
  // an object in the outer case, left of the inner one: a punched card stack on a stand and a tube, so the big case is not empty
  bx(G, MT.marble, -5.3, -2.6, OUT.y0, 1.7, 5.2, 8.6, 1.5); for (let i = 0; i < 6; i++) bx(G, i % 2 ? MT.paint : MT.paintD, -5.0 + i * 0.08, -4.55 + i * 0.08, 1.7 + i * 0.52, 2.2 + i * 0.52, 5.7, 8.2, 1.3);
  exhibits(G, anim, L);
  // working light inside the big case, away from the lane: a lamp each end
  for (const x of [-5.0, 5.4]) { lampb(G, x, 7.3, 6.0, 0.28); ptl(G, L, x, 6.9, 6.0, 3, 9); }
  ptl(G, L, 0, 4.4, 3.4, 2, 7, 0xc0fff0);
}

const worlds = new Map();
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = [], L = []; scene.add(G);
  build(G, anim, L, scene);
  spots(G, scene, L);
  anim.push((t) => { for (const [pl, i0, k] of L) if (pl.isLight) pl.intensity = i0 * (0.95 + 0.05 * Math.sin(t * 0.8 + k * 2.1)); });
  scene.add(new THREE.AmbientLight(0xa0fff0, 0.11));
  const sun = K.sun(scene, { toSun: [0.3, 1, -0.45], colour: 0xe0fff8, intensity: 0.3, centre: [0, 0, 6], size: 15, depth: 40, mapSize: 1024, bias: -0.0004, normalBias: 0.03 });
  sun.shadow.radius = 2;
  scene.fog = new THREE.Fog(0x021010, 24, 60);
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
SCENES['ept/z4-3t'] = {
  title: 'Extended page tables: Case inside a case, polished (three.js, round 11)',
  name: 'Case in a case: the chip',
  card: "NEW (round 11, from T8 shot 4): a museum hall in gallery light. A tall steel-framed vitrine stands on a marble plinth; inside it, shifted off to one side and set on its own riser, a second brass-framed case holds a large CPU on an easel, die floorplan up. Each case has its own address ruler, set at a different offset: a guest's frame inside the host's. Changed from T8: everything enlarged and moved closer, the chip is the hero, the hall has panelled walls, pilasters, pictures, other exhibits, a coffered ceiling and spot lights on a track.",
  layer: 'ept', mode: 'teal', customPal: null,
  s2: { default: 0.62 }, ramps: R,
  takes: [
    { id: 'T1', name: 'The case in the case', area: 'form', refs: ['r1', 'r3', 'r4'], seen: 'The long museum vitrine (r3) is a frame within a hall; Piranesi stacks frame inside frame (r1).', rule: 'The inner case is offset from the outer one and has its own floor, frame and ruler: two levels that do not line up.', apply: 'Steel vitrine on a marble plinth, brass case shifted right and back on its own riser.' },
    { id: 'T2', name: 'The chip is the hero', area: 'form', refs: ['r5', 'r6', 'r7'], seen: 'A die is a floorplan of big blocks (r5), ringed by pads (r6); a board has gold fingers on its edge (r7).', rule: 'One large object, tilted to face the viewer, built from the real parts: board, lid frame, die, pads.', apply: 'A 3.9 m chip on an easel: substrate, edge pads, a heat-spreader ring, a die with cores and cache.' },
    { id: 'T3', name: 'Gallery light', area: 'light', refs: ['r3', 'r8', 'r1'], seen: 'Museum halls are dark with spots on the cases (r3); lit rooms with dark surrounds read at once (r8, r1).', rule: 'Moody hall; bright accents only on the cases. Point lights in the cases, spot lights on a track, a dim shadowing key.', apply: 'Six SpotLights on a track, lamps in the case, a dim sun for frame shadows.' },
    { id: 'T4', name: 'A real hall behind', area: 'form', refs: ['r10', 'r3', 'r4'], seen: 'Panelled walls, pilasters and a dado rail frame the exhibits (r3, r4); a rhythm of piers in the Hollar crypt (r10).', rule: 'The background says museum: wainscot, pilasters, pictures with lights, a doorway, other cases.', apply: 'Panelled back wall, marble pilasters, three pictures (nested squares, a page-table tree, a core grid), two small cases and two far cases.' },
    { id: 'T5', name: 'Marble, brass, parquet', area: 'texture', refs: ['r4', 'r9', 'r3'], seen: 'Brass, wood and stone read by their joints and grain (r4, r9).', rule: 'One step of contrast, low frequency: plank joints, panel bevels, marble veins, brushed steel.', apply: 'Canvas textures for parquet, panels, marble, brushed metal, velvet, board and die.' },
    { id: 'T6', name: 'A signal walks the die', area: 'motion', refs: ['r5', 'r6'], seen: 'The die is wired at its rim by pads (r6).', rule: 'One small loop: lit points chase round the die edge; the tape reel and gear in the side cases turn slowly.', apply: 'Eight lamps, two lit at a time, stepping round the die; reel and gear rotate.' },
    { id: 'T7', name: 'Four teals, hard', area: 'palette', refs: ['r8', 'r1'], seen: 'The EGA room (r8) and the Piranesi etching (r1) keep their shapes in few values.', rule: 'Teal mode only: panelling and floor to two steps, brass and lamps to the top two.', apply: 'Bands wood, brass, marble (conc), steel, velvet, paint, glass, lamp.' },
  ],
  thumbs: [
    { label: 'the cases, high', ...BASE },
    { label: 'closer, the chip', ex: 1.8, ey: 9, ez: -10.5, pitch: 24, f: 300 },
    { label: 'from the left', ex: -9, ey: 9, ez: -6, yaw: 26, pitch: 24, f: 190 },
    { label: 'from the right', ex: 9, ey: 9, ez: -6, yaw: -26, pitch: 24, f: 190 },
    { label: 'low, at eye level', ex: 0, ey: 3.2, ez: -10, pitch: 4, f: 190 },
    { label: 'high, looking down', ex: 1, ey: 13, ez: -9, pitch: 36, f: 190 },
  ],
  pick: 0, pickWhy: 'The owner picked the high shot of the case in a case; this is that framing, closer and wider-lens, so the chip fills the middle and the offset between the two cases reads.',
  landed: {
    T1: 'yes: in the picked shot a brass case stands offset right and back inside the big steel vitrine, on its own marble riser; the two frames do not line up. The two address rulers are too small to read at game size.',
    T2: 'partly: the chip reads as one large board tilted to face the viewer, with a lid frame, a die and a row of pads; the die floorplan shows only as blocks of tone, not individual cores.',
    T3: 'yes: spots pool light on the cases and the plinths while the hall around them stays dark; nothing bright in the cursor lane except the chip, which is the subject.',
    T4: 'partly: the two small side cases, the plinth and the panelled back wall read; the pictures and the doorway sit in the dark upper wall and barely show in the picked shot.',
    T5: 'partly: parquet joints, panel bevels and marble show in the close shots; at game size most of it settles into two tones.',
    T6: 'partly: lit pads chase round the die edge, the reel and gear turn slowly in the side cases; the motion is small and only visible when the die is in the lit area.',
    T7: 'yes: four teals only, hall to two steps, the chip and brass frame on the top two.',
  },
  lib,
  render(F, fl, P) { return { L: { amb: 0.12, key: { dir: [0.2, -1, 0.3], i: 0.3 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
