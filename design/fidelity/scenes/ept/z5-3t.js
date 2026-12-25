// ept/z5-3t (round 12): z4-3t's shot 1 with the inner case centred in the outer one, stepped plinths with mouldings, a real
// chip package (balls, substrate, a cut-away lid, a die of blocks), glass glints, and a darker hall lit in pools.
// ept/z4-3t was (round 11): Case inside a case, polished. From t8-3t (owner picked its high shot): a museum hall; a big vitrine holds an
// offset inner case, and in it a CPU on its plinth, large and gallery-lit; panelled walls, other exhibits, a coffered ceiling.
// Teal palette, three.js (three/kit.js). Needs `T3` in scope.
{
const K = T3, { THREE, V, box, mat } = K;
const Q0 = '#000c0c', Q1 = '#063e3c', Q2 = '#1c9c8e', Q3 = '#a0fcec';
const R = { stone: [Q0, Q0, Q1, Q1, Q2], conc: [Q0, Q1, Q2, Q3], steel: [Q0, Q1, Q2, Q3], lamp: [Q2, Q3], water: [Q0, Q1, Q2], glass: [Q1, Q2, Q3], paint: [Q1, Q2, Q3], wood: [Q0, Q1, Q2], brass: [Q1, Q2, Q3, Q3], velvet: [Q0, Q1, Q2], void: [Q0, Q0, Q1], critter: ['#000000', '#1ea046', '#8cff9c', '#c8ffd0'] };
const NAMES = ['stone', 'conc', 'steel', 'lamp', 'water', 'glass', 'paint', 'wood', 'brass', 'velvet', 'critter'];
const BANDS = [{ name: 'void', ramp: 'void', ramps: [[Q0]], cool: false }, ...NAMES.map((n) => ({ name: n, ramp: n, ramps: [R[n]], cool: false }))];
const h2 = K.hash2, tn = K.tnoise, TAU = Math.PI * 2;
const BASE = { ex: 0, ey: 10.4, ez: -10.6, pitch: 27, yaw: 0, f: 240 };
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
    if (ring) return (x + y) % 3 ? 0.5 : 1.0;
    const core = (cy < 2 && (cx === 0 || cx === 2)) || (cy >= 2 && cx === 1);
    const lx = x & 15, ly = y & 15, edge = lx < 2 || ly < 2;
    if (edge) return 0.25;                                       // dark streets between the blocks
    if (core) return ((ly >> 1) & 1) ? 1.0 : 0.8;                // cores: bright, finely ruled
    if ((cx + cy) & 1) return ((lx >> 2) & 1) ? 0.62 : 0.5;      // cache: mid, banded
    return 0.4 + h2(x >> 2, y >> 2) * 0.25;                      // logic: dark, speckled
  });
  die.offset.set(0.5, 0.5);
  const plaque = K.canvasTex(64, (x, y) => ((y % 8) >= 2 && (y % 8) < 5 && x > 4 && x < 4 + 20 + h2(y >> 3, 3) * 36 && h2(x >> 1, y >> 3) > 0.25 ? 1.0 : 0.55));
  // framed pictures: nested offset squares (a case in a case), a page-table tree, and a core-memory grid
  const nest = K.canvasTex(64, (x, y) => { let best = 9; for (let k = 0; k < 5; k++) { const x0 = 3 + k * 6 + (k & 1 ? 3 : 0), x1 = 60 - k * 4 - (k & 1 ? 0 : 3), y0 = 3 + k * 5, y1 = 60 - k * 5; const d = Math.min(Math.abs(x - x0) + (y < y0 || y > y1 ? 5 : 0), Math.abs(x - x1) + (y < y0 || y > y1 ? 5 : 0), Math.abs(y - y0) + (x < x0 || x > x1 ? 5 : 0), Math.abs(y - y1) + (x < x0 || x > x1 ? 5 : 0)); best = Math.min(best, d); } return best < 1.2 ? 1.0 : 0.5 + n01(x / 6, y / 6, 8) * 0.12; });
  const tree = K.canvasTex(64, (x, y) => { const lvl = Math.floor(y / 16), n = 1 << lvl, cell = 64 / n, c = Math.floor(x / cell), mid = (c + 0.5) * cell, inBox = Math.abs(x - mid) < 5 && (y % 16) > 4 && (y % 16) < 11; const line = lvl > 0 && Math.abs(x - 32 - (mid - 32) * 0.5 - (x < 32 ? 0 : 0)) < 0.6 && (y % 16) < 4; return inBox ? 1.0 : (line || ((y % 16) === 12 && Math.abs(x - mid) < cell * 0.25 && lvl < 3)) ? 0.85 : 0.5 + n01(x / 6, y / 6, 8) * 0.1; });
  const grid = K.canvasTex(64, (x, y) => ((x % 6) < 2 && (y % 6) < 2) ? 1.0 : 0.5 + n01(x / 6, y / 6, 8) * 0.1);
  const M = (b, c, o) => mat(PAL.band(b), c, o);
  MT = {
    floor: M('wood', '#16645a', { map: parquet, phong: true, shininess: 60, specular: 0x2a8a80 }), wall: M('conc', '#145a52', { map: wall }), wainscot: M('wood', '#104a44', { map: panel }),
    ceil: M('stone', '#0e4640', { map: ceil }), rail: M('brass', '#4fb8a8', { phong: true, shininess: 80, specular: 0xa0fcec }),
    marble: M('conc', '#3f9e90', { map: marble, phong: true, shininess: 90, specular: 0x7ad8c8 }), marbleD: M('stone', '#1a6e64', { map: marble }), marbleS: M('stone', '#0c3e38', { map: marble }),
    steel: M('steel', '#2a9a8c', { map: brush, phong: true, shininess: 60, specular: 0x5ac8b8 }), steelD: M('steel', '#1a7a6e'), brass: M('brass', '#5ac0b0', { phong: true, shininess: 90, specular: 0xc0fff0, emissive: '#04201c' }),
    lamp: M('lamp', '#ffffff', { emissive: '#a0fcec' }), glassE: M('glass', '#7ad8c8', { emissive: '#2a8a80', phong: true, shininess: 200, specular: 0xffffff }), glint: M('glass', '#a0fcec', { emissive: '#5ac0b0' }), sub: M('paint', '#0e5a50', { phong: true, shininess: 30, specular: 0x2a8a80 }), ball: M('brass', '#8ae0d0', { phong: true, shininess: 120, specular: 0xffffff, emissive: '#06302a' }),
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
// round 12: the inner case is centred in the outer one (same x and z centre), and both stand on stepped plinths
const OUT = { x0: -6.0, x1: 6.0, z0: 3.0, z1: 10.2, y0: 1.3, y1: 8.4 }, INN = { x0: -3.4, x1: 3.4, z0: 4.3, z1: 8.9, y0: 2.0, y1: 7.0 };
const CHIP = { x: 0, y: 4.7, z: 6.5, S: 4.3, tilt: 0.7, sy: 2.85 };

function chip(G, anim, L) {
  const g = new THREE.Group(), S = CHIP.S, k = S / 3.9, h = S / 2, put = (m, w, hh, d, x, y, z, cast = true) => { const o = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), m)); o.position.set(x, y, z); if (!cast) o.castShadow = false; g.add(o); return o; };
  // the package, bottom up: a ball grid under the substrate, the substrate's dark core with a board skin on top, then the
  // die, the lid's flange and, over the back half, the lid itself cut away so the die shows in front (a museum cutaway)
  const ballG = new THREE.SphereGeometry(0.1, 6, 4);
  for (let i = -7; i <= 7; i++) for (const s2 of [-1, 1]) for (const ring of [0, 1]) {
    const e = h - 0.16 - ring * 0.27, p = i * 0.27; if (Math.abs(p) > e + 0.01) continue;
    for (const [bxp, bzp] of [[p, s2 * e], [s2 * e, p]]) { const b = new THREE.Mesh(ballG, MT.ball); b.position.set(bxp, -0.16, bzp); b.castShadow = false; g.add(b); }
  }
  put(MT.sub, S, 0.2, S, 0, 0, 0);
  const skin = put(MT.board, S - 0.08, 0.04, S - 0.08, 0, 0.12, 0); K.worldUV(skin.geometry, 1.9, 1.9);
  for (const [x, z] of [[-1.75, -1.75], [1.75, -1.75], [-1.75, 1.75], [1.75, 1.75], [0, 1.85], [0, -1.85], [-1.85, 0], [1.85, 0]]) put(MT.steel, 0.3, 0.14, 0.2, x, 0.21, z);
  // contact pads along the edges (the lit gold fingers)
  for (let i = -6; i <= 6; i++) { put(MT.lamp, 0.12, 0.03, 0.22, i * 0.28, 0.15, (h - 0.13), false); put(MT.lamp, 0.22, 0.03, 0.12, -(h - 0.13), 0.15, i * 0.28, false); put(MT.lamp, 0.22, 0.03, 0.12, (h - 0.13), 0.15, i * 0.28, false); }
  // the die: its floorplan, raised on the substrate
  const dS = 2.1 * k, d = put(MT.die, dS, 0.16, dS, 0, 0.22, 0); K.worldUV(d.geometry, dS, dS);
  // the lid's flange: a ring round the die, glued to the substrate
  const o = 2.95 * k, ii = 2.35 * k, t = (o - ii) / 2;
  put(MT.ihs, o, 0.2, t, 0, 0.24, o / 2 - t / 2); put(MT.ihs, o, 0.2, t, 0, 0.24, -(o / 2 - t / 2)); put(MT.ihs, t, 0.2, ii, o / 2 - t / 2, 0.24, 0); put(MT.ihs, t, 0.2, ii, -(o / 2 - t / 2), 0.24, 0);
  // the lid's top over the back half, with a bevelled step and engraved rows; its cut edge faces the viewer
  const back = o * 0.46; put(MT.ihs, o, 0.2, back, 0, 0.44, -o / 2 + back / 2); put(MT.ihs, o - 0.3, 0.06, back - 0.2, 0, 0.57, -o / 2 + back / 2 - 0.05);
  for (let r = 0; r < 3; r++) put(MT.steelD, o * (0.62 - r * 0.12), 0.02, 0.07, -0.15 * r, 0.61, -o / 2 + 0.3 + r * 0.24, false);
  put(MT.glint, o, 0.03, 0.05, 0, 0.555, -o / 2 + back, false);                                         // the lit cut edge
  const tri = K.poly([[-h + 0.22, 0.16, h - 0.14], [-h + 0.62, 0.16, h - 0.14], [-h + 0.22, 0.16, h - 0.55]], MT.lamp, { face: [0, 1, 0] }); tri.castShadow = false; g.add(tri);
  // a signal that walks the exposed edge of the die: eight lamps, two lit at a time
  const run = [], ed = dS / 2 + 0.06, path = [[-ed, ed * 0.1], [-ed, ed * 0.55], [-ed, ed], [-ed * 0.33, ed], [ed * 0.33, ed], [ed, ed], [ed, ed * 0.55], [ed, ed * 0.1]];
  for (const [x, z] of path) { const q = put(MT.lamp, 0.14, 0.05, 0.14, x, 0.32, z, false); q.visible = false; run.push(q); }
  anim.push((tt) => { const n = Math.floor(tt * 4) % 8; run.forEach((q, i) => { q.visible = i === n || i === (n + 1) % 8; }); });
  g.rotation.x = CHIP.tilt; g.position.copy(V(CHIP.x, CHIP.y, CHIP.z)); G.add(g);
  // the easel behind it, on the plinth
  const sy = CHIP.sy, cs = Math.cos(CHIP.tilt), sn = Math.sin(CHIP.tilt), under = (zs) => CHIP.y + ((zs - CHIP.z) / cs) * sn - 0.32;   // under the balls at scene z
  bx(G, MT.velvet, CHIP.x - h - 0.2, CHIP.x + h + 0.2, sy, sy + 0.12, CHIP.z - 1.9, CHIP.z + 1.8, 1.5);                       // pad on the plinth
  bx(G, MT.brass, CHIP.x - h, CHIP.x + h, sy + 0.12, under(CHIP.z - h * cs) + 0.3, CHIP.z - 1.95, CHIP.z - h * cs - 0.06, 1.0);   // the lip the chip rests on
  bx(G, MT.brass, CHIP.x - 1.5, CHIP.x + 1.5, sy + 0.12, under(CHIP.z + 0.9), CHIP.z + 0.8, CHIP.z + 1.0, 1.0);        // a stay behind the middle
  bx(G, MT.brass, CHIP.x - 1.5, CHIP.x + 1.5, sy + 0.12, under(CHIP.z + 1.5), CHIP.z + 1.4, CHIP.z + 1.6, 1.0);        // and a taller one
  ptl(G, L, CHIP.x - 2.2, 6.4, CHIP.z - 1.4, 0.9, 5, 0xe8fff8);   // a low raking light from the left, so the lid and blocks cast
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
  const aims = [[0, 4.7, 6.5, 0], [-5, 2.2, 6.0, -6], [5, 2.2, 6.0, 6], [0, 0.2, -1.2, 0], [-10.6, 2.5, 7.5, -10], [10.6, 2.5, 7.5, 10]];
  for (const [tx, ty, tz, sx] of aims) {
    const sy = 12.2, sz = 0, grp = new THREE.Group(), dir = new THREE.Vector3(tx - sx, ty - sy, -(tz - sz)).normalize();
    grp.position.copy(V(sx, sy, sz)); grp.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir); G.add(grp);
    const can = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.9, 12), MT.steelD)); can.castShadow = false; grp.add(can);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 12), MT.lamp); lens.position.y = -0.46; grp.add(lens);
    const sl = new THREE.SpotLight(0xe0fff6, tx === 0 && ty > 4 ? 110 : 200, 44, tx === 0 && ty < 1 ? 0.34 : 0.22, 0.45, 1.5); sl.position.copy(V(sx, sy, sz)); sl.target.position.copy(V(tx, ty, tz)); scene.add(sl, sl.target); L.push([sl, sl.intensity, sx]);
  }
}
// a box whose top is lit stone and whose risers are the darker, shadowed stone: each step reads as a pale line over a dark face
const bx6 = (G, top, side, x0, x1, y0, y1, z0, z1, uv = 1.5) => { const o = box(x0, x1, y0, y1, z0, z1, [side, side, top, side, side, side], { uv: [uv, uv] }); G.add(o); return o; };
// raised panel mouldings on a front face at scene z (a frame of four rails standing 0.05 proud)
const panels = (G, xs, y0, y1, z, m = MT.rail, w = 0.07) => { for (const [a, b] of xs) { bx(G, m, a, b, y1 - w, y1, z - 0.05, z, 1); bx(G, m, a, b, y0, y0 + w, z - 0.05, z, 1); bx(G, m, a, a + w, y0, y1, z - 0.05, z, 1); bx(G, m, b - w, b, y0, y1, z - 0.05, z, 1); } };
// a glint on a glass pane: two thin slanted streaks
const glints = (G, x, y, z, len, sc = 1) => { for (const [dx, l] of [[0, len], [0.32 * sc, len * 0.6]]) { const o = gm(G, new THREE.BoxGeometry(0.07 * sc, l, 0.02), MT.glint, x + dx, y, z, { rz: -0.55, cast: false }); o.receiveShadow = false; } };
function build(G, anim, L, scene) {
  hall(G, []);
  // the big vitrine's plinth: three steps, lit treads over shadowed risers, panel mouldings and a plaque on the top step
  bx6(G, MT.marble, MT.marbleS, OUT.x0 - 1.4, OUT.x1 + 1.4, 0, 0.35, OUT.z0 - 1.4, OUT.z1 + 1.4);
  bx6(G, MT.marble, MT.marbleS, OUT.x0 - 0.95, OUT.x1 + 0.95, 0.35, 0.7, OUT.z0 - 0.95, OUT.z1 + 0.95);
  bx6(G, MT.marble, MT.marbleD, OUT.x0 - 0.5, OUT.x1 + 0.5, 0.7, OUT.y0, OUT.z0 - 0.5, OUT.z1 + 0.5);
  bx(G, MT.rail, OUT.x0 - 0.6, OUT.x1 + 0.6, OUT.y0 - 0.1, OUT.y0, OUT.z0 - 0.6, OUT.z1 + 0.6, 1.0);
  panels(G, [[-6.3, -3.7], [-3.5, -1.6], [1.6, 3.5], [3.7, 6.3]], 0.8, 1.15, OUT.z0 - 0.5);
  bx(G, MT.plaque, -1.3, 1.3, 0.82, 1.12, OUT.z0 - 0.56, OUT.z0 - 0.5, 1.6).castShadow = false;
  for (let i = 0; i <= 24; i++) { const x = OUT.x0 + (OUT.x1 - OUT.x0) * (i / 24), big = i % 4 === 0; bx(G, MT.brass, x - 0.03, x + 0.03, OUT.y0, OUT.y0 + (big ? 0.2 : 0.1), OUT.z0 + 0.1, OUT.z0 + 0.26, 1.0).castShadow = false; }
  cage(G, OUT.x0, OUT.x1, OUT.y0, OUT.y1, OUT.z0, OUT.z1, 0.17, MT.steel, MT.steel, -4.3);
  // the outer pane's glints and a lit line under the top front rail
  glints(G, -4.7, 6.6, OUT.z0, 1.9); glints(G, 4.9, 3.0, OUT.z0, 1.1, 0.7);
  bx(G, MT.glint, OUT.x0 + 0.2, OUT.x1 - 0.2, OUT.y1 - 0.52, OUT.y1 - 0.49, OUT.z0 - 0.03, OUT.z0).castShadow = false;
  // the inner case: centred on the outer one; a two-step riser of its own with mouldings, brass frame and its own ruler
  bx6(G, MT.marble, MT.marbleS, INN.x0 - 0.65, INN.x1 + 0.65, OUT.y0, OUT.y0 + 0.3, INN.z0 - 0.65, INN.z1 + 0.65);
  bx6(G, MT.marble, MT.marbleD, INN.x0 - 0.3, INN.x1 + 0.3, OUT.y0 + 0.3, INN.y0, INN.z0 - 0.3, INN.z1 + 0.3);
  bx(G, MT.rail, INN.x0 - 0.35, INN.x1 + 0.35, INN.y0 - 0.08, INN.y0, INN.z0 - 0.35, INN.z1 + 0.35, 1.0);
  panels(G, [[-3.5, -0.15], [0.15, 3.5]], OUT.y0 + 0.36, INN.y0 - 0.12, INN.z0 - 0.3, MT.brass, 0.05);
  for (let i = 0; i <= 13; i++) { const x = INN.x0 + (INN.x1 - INN.x0) * (i / 13); bx(G, MT.lamp, x - 0.025, x + 0.025, INN.y0, INN.y0 + (i % 3 === 0 ? 0.16 : 0.08), INN.z0 + 0.02, INN.z0 + 0.12, 1.0).castShadow = false; }
  cage(G, INN.x0, INN.x1, INN.y0, INN.y1, INN.z0, INN.z1, 0.11, MT.brass, MT.rail, -2.5, 0.6);
  glints(G, 2.6, 5.9, INN.z0, 1.1, 0.7);
  // the plinth inside it, stepped, with the chip on its easel
  bx6(G, MT.marble, MT.marbleS, CHIP.x - 2.7, CHIP.x + 2.7, INN.y0, INN.y0 + 0.2, CHIP.z - 2.05, CHIP.z + 2.05);
  bx6(G, MT.marble, MT.marbleD, CHIP.x - 2.45, CHIP.x + 2.45, INN.y0 + 0.2, CHIP.sy, CHIP.z - 1.95, CHIP.z + 1.85);
  bx(G, MT.rail, CHIP.x - 2.5, CHIP.x + 2.5, CHIP.sy - 0.07, CHIP.sy, CHIP.z - 2.0, CHIP.z + 1.9, 1.0);
  bx(G, MT.plaque, CHIP.x - 1.0, CHIP.x + 1.0, INN.y0 + 0.3, CHIP.sy - 0.15, CHIP.z - 2.0, CHIP.z - 1.95, 1.2).castShadow = false;
  chip(G, anim, L);
  // two small things in the outer case either side of the inner one: a punched card stack on a stand, a valve under a bell jar
  bx6(G, MT.marble, MT.marbleD, -5.75, -4.15, OUT.y0, 2.1, 5.4, 8.0); for (let i = 0; i < 6; i++) bx(G, i % 2 ? MT.paint : MT.paintD, -5.45 + i * 0.07, -5.05 + i * 0.07, 2.1 + i * 0.4, 2.5 + i * 0.4, 5.8, 7.6, 1.3);
  bx6(G, MT.marble, MT.marbleD, 4.15, 5.75, OUT.y0, 2.1, 5.4, 8.0); cyl(G, MT.steelD, 0.55, 0.6, 0.25, 4.95, 2.22, 6.7); cyl(G, MT.glassTube, 0.42, 0.42, 1.5, 4.95, 3.1, 6.7, { seg: 12 }); gm(G, new THREE.SphereGeometry(0.42, 12, 6, 0, TAU, 0, Math.PI / 2), MT.glassTube, 4.95, 3.85, 6.7);
  exhibits(G, anim, L);
  // working light inside the big case, away from the lane: a lamp each end
  for (const x of [-5.4, 5.4]) { lampb(G, x, OUT.y1 - 0.45, 6.6, 0.28); ptl(G, L, x, OUT.y1 - 0.9, 6.6, 2.2, 7); }
}

// ---- titles (round 15): the layer's name in the hall, four ways; one group each, only the picked one visible ---------------
// round 17: the game's own title face (TK, the titles kit), one box per face pixel, each box about a screen pixel or more
const TITLE_NAME = 'Extended page tables', TITLE_REC = 'T1', DESIGNED = { T1: 'as', T2: 'upper', T3: 'upper', T4: 'as' };
function glyphBits(text) {
  const m = TK.mask(text, { font: 'nullion' }), on = [];
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.bits[y * m.w + x]) on.push([x, y]);
  if (!on.length) throw new Error('ept/z5-3t: title raster is empty');
  return { on, w: m.w, h: m.h };
}
// letters built from boxes, standing in a vertical plane facing the viewer (-z): one box per font pixel, cell metres square,
// centred on cx, the cap line's bottom at y, the front face at z, depth d (metres back from the front)
function letters(G, text, m, cx, y, z, cell, d, { cast = true } = {}) {
  const b = glyphBits(text), I = K.boxes(m), x0 = cx - (b.w * cell) / 2, top = y + b.h * cell;
  for (const [x, yy] of b.on) I.add(x0 + x * cell, x0 + (x + 1) * cell, top - (yy + 1) * cell, top - yy * cell, z, z + d);
  const o = I.build(); o.castShadow = cast; G.add(o); return { w: b.w * cell, h: b.h * cell };
}
function titles(G, anim, L) {
  const M3 = (b, c, o) => mat(PAL.band(b), c, o), T = (id) => TK.cased('ept', TITLE_NAME, DESIGNED[id]);
  const TG = {}, mk = (id) => { const g = new THREE.Group(); g.userData.lights = []; G.add(g); TG[id] = g; return g; };
  // T1: a header plate across the front of the outer vitrine, under the lit line below its top rail (so the rail and the
  // line stay in view), strapped to the rail: dark steel in a rail-steel frame, the name in raised letters lit from within
  { const g = mk('T1'), cell = 0.065, b = glyphBits(T('T1')), hw = (b.w * cell) / 2 + 0.35, y1 = OUT.y1 - 0.56, y0 = y1 - b.h * cell - 0.24, z = OUT.z0 - 0.22; // clear in front of the door frame and its hinges
    bx(g, MT.steelD, -hw, hw, y0, y1, z, OUT.z0 - 0.03, 1.0);
    for (const [ya, yb] of [[y1 - 0.04, y1], [y0, y0 + 0.04]]) bx(g, MT.rail, -hw - 0.04, hw + 0.04, ya, yb, z - 0.03, OUT.z0 - 0.03, 1.0).castShadow = false;
    for (const x of [-hw, hw - 0.04]) bx(g, MT.rail, x, x + 0.04, y0, y1, z - 0.03, OUT.z0 - 0.03, 1.0).castShadow = false;
    for (const x of [-hw + 0.3, hw - 0.3]) bx(g, MT.rail, x - 0.03, x + 0.03, y1, OUT.y1 - 0.34, z + 0.01, OUT.z0 - 0.03, 1.0).castShadow = false; // straps up to the rail
    letters(g, T('T1'), MT.lamp, 0, y0 + 0.12, z - 0.03, cell, 0.03, { cast: false }); }
  // T2: gilt letters on the outer vitrine's front glass, in two lines low on the pane (a signwriter's gold leaf on a shop window)
  { const g = mk('T2'), z = OUT.z0 - 0.03, cell = 0.07, t = T('T2'), sp = t.indexOf(' ');
    letters(g, t.slice(0, sp), MT.glint, 0, OUT.y0 + 1.15, z, cell, 0.02, { cast: false });
    letters(g, t.slice(sp + 1), MT.glint, 0, OUT.y0 + 0.4, z, cell, 0.02, { cast: false }); }
  // T3: cut brass letters standing on the plinth's top tread in front of the vitrine, like a gallery's name on a ledge
  { const g = mk('T3');
    const lit = M3('lamp', '#a0fcec', { phong: true, shininess: 90, specular: 0xffffff, emissive: '#1c9c8e' });
    letters(g, T('T3'), lit, 0, OUT.y0 + 0.02, OUT.z0 - 0.45, 0.062, 0.04); }
  // T4: a lit hanging sign on two rods from the ceiling track, in front of the vitrine's top; as wide as the name needs
  { const g = mk('T4'), z = 1.0, y0 = 7.65, y1 = 8.45, cell = 0.06, hw = Math.max(4.6, (glyphBits(T('T4')).w * cell) / 2 + 0.3);
    bx(g, MT.steelD, -hw, hw, y0, y1, z, z + 0.16, 1.0);
    bx(g, MT.rail, -hw - 0.06, hw + 0.06, y1, y1 + 0.06, z - 0.03, z + 0.19, 1.0); bx(g, MT.rail, -hw - 0.06, hw + 0.06, y0 - 0.06, y0, z - 0.03, z + 0.19, 1.0);
    for (const x of [-hw + 0.5, hw - 0.5]) bx(g, MT.steelD, x - 0.04, x + 0.04, y1 + 0.06, 12.5, z + 0.04, z + 0.12, 1.0).castShadow = false;
    letters(g, T('T4'), MT.lamp, 0, (y0 + y1) / 2 - 0.27, z - 0.02, cell, 0.02, { cast: false }); }
  anim.push(() => { const cur = window.SP_TITLE?.ept ?? TITLE_REC; if (!TG[cur]) throw new Error('ept/z5-3t: no title variant ' + cur); for (const [id, g] of Object.entries(TG)) g.visible = id === cur; });
}

const worlds = new Map();
TK.onCase('ept', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = [], L = []; scene.add(G);
  build(G, anim, L, scene);
  spots(G, scene, L);
  titles(G, anim, L);
  anim.push((t) => { for (const [pl, i0, k] of L) if (pl.isLight) pl.intensity = i0 * (0.95 + 0.05 * Math.sin(t * 0.8 + k * 2.1)); });
  scene.add(new THREE.AmbientLight(0xa0fff0, 0.045));
  const sun = K.sun(scene, { toSun: [0.2, 1, 0.22], colour: 0xe0fff8, intensity: 0.34, centre: [0, 0, 6], size: 15, depth: 40, mapSize: 1024, bias: -0.0004, normalBias: 0.03 });
  sun.shadow.radius = 2;
  scene.fog = new THREE.Fog(0x010a0a, 22, 52);
  const c = camera(P), cam = new THREE.PerspectiveCamera((2 * Math.atan(85 / c.f) * 180) / Math.PI, 300 / 170, 0.1, 90); cam.setViewOffset(300, 170, 0, 0, 300, 170); /* the whole picture: the game slides it down (SP_DOWN) */
  cam.position.copy(V(...c.eye)); cam.up.copy(V(...c.up)); cam.lookAt(V(...add(c.eye, c.fwd, 10))); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  const w = { scene, cam, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p);
  w.update(fl.motion === false ? 0 : t);
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('ept/z5-3t', w.scene, w.cam, fl.motion === false ? 0 : t, { K, PAL: PAL, R: R }); } // the props page: the layer's critters (props3t/ept.critters.js)
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.012, edge: 0.4, crease: 0.2, ao: 0.4 });
}
const RF = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10'];
SCENES['ept/z5-3t'] = {
  title: 'Extended page tables: Case inside a case, centred and deepened (three.js, round 12)',
  name: 'Case in a case: centred',
  card: "Z4's picked shot, kept (owner: \"i like this shot but it looks washed out with the colorscheme, so give it more detail/dimension and center the box in the box\"). A dark museum hall; a steel vitrine on a three-step marble plinth, and in it, now centred on the same axis, a brass case on its own two-step riser holding a big CPU on an easel. The chip is a real package: a ball grid under a dark substrate, edge pads and capacitors, a die of bright cores, banded cache and dark logic, and the lid cut away over the front half (a museum cutaway) with its engraved back half still on. Treads are lit and risers shadowed, the plinths carry panel mouldings and a plaque, the glass has slanted glints and a lit line under the top rail. Washed-out fixed by darkening the floor, walls and ceiling, a lower ambient, and light only in pools: a spot on the chip, on each side object, on the side cases and one on the floor in front. Sound: marble, brass and glass in a quiet hall · hall · a signal chasing round the die edge (8 steps, 2 s loop), a tape reel and a gear turning slowly in the side cases, lamps breathing. Round 15, titles: the layer's name was added to the hall in four variants (a lit header on the vitrine, gilt on its glass, brass letters on the plinth ledge, a hanging sign); the recommended one, the lit header, is shown by default. Round 17, titles: the letters are now in the game\u2019s own title face at full detail, the header sits under the top rail instead of over it, and the name can be shown in any letter case.",
  layer: 'ept', mode: 'teal', customPal: null,
  s2: { default: 0.62 }, ramps: R,
  takes: [
    { id: 'T1', name: 'The case in the case, centred', area: 'form', refs: ['r1', 'r3', 'r4'], seen: 'The long museum vitrine (r3) is a frame within a hall; Piranesi stacks frame inside frame (r1).', rule: 'The inner case sits on the outer one\'s axis (owner: centre the box in the box) yet keeps its own riser, frame, door and ruler: a second level inside the first.', apply: 'Steel vitrine on a stepped plinth; the brass case centred in it on a two-step riser, its door off to the left, its ruler on its own floor.' },
    { id: 'T2', name: 'The chip is a real package', area: 'form', refs: ['r5', 'r6', 'r7'], seen: 'A die is a floorplan of big blocks (r5), ringed by pads (r6); a board has gold fingers on its edge (r7).', rule: 'One large object, tilted to face the viewer, built from the real parts bottom up: balls, substrate, die, lid; the lid cut away so the die shows.', apply: 'A 4.3 m chip on an easel: a ball grid, a dark substrate with a board skin, pads and capacitors, a die of cores, cache and logic, a flange and the back half of the lid with engraved rows and a lit cut edge.' },
    { id: 'T3', name: 'Gallery light, in pools', area: 'light', refs: ['r3', 'r8', 'r1'], seen: 'Museum halls are dark with spots on the cases (r3); lit rooms with dark surrounds read at once (r8, r1).', rule: 'The hall sits in the darkest steps; light lands in pools on the cases and the floor before them, from above, so treads catch it and risers stay dark.', apply: 'Darker floor, walls and ceiling, ambient 0.045; spots on the chip, the two side objects, the side cases and the floor; an overhead key for shadows.' },
    { id: 'T8', name: 'Dimension from steps, mouldings and glints', area: 'form', refs: ['r4', 'r9', 'r3'], seen: 'Museum plinths and cabinets read as solid from their stepped bases, raised panels and the bright edges on their glass (r3, r4); brass reads from its edge highlights (r9).', rule: 'Give every block a lit top and a dark face; break flat faces with mouldings; mark glass with two slanted glints and a lit rail line.', apply: 'Three-step outer plinth, two-step inner riser, a stepped plinth under the easel, panel mouldings and plaques, glints on both panes.' },
    { id: 'T4', name: 'A real hall behind', area: 'form', refs: ['r10', 'r3', 'r4'], seen: 'Panelled walls, pilasters and a dado rail frame the exhibits (r3, r4); a rhythm of piers in the Hollar crypt (r10).', rule: 'The background says museum: wainscot, pilasters, pictures with lights, a doorway, other cases.', apply: 'Panelled back wall, marble pilasters, three pictures (nested squares, a page-table tree, a core grid), two small cases and two far cases.' },
    { id: 'T5', name: 'Marble, brass, parquet', area: 'texture', refs: ['r4', 'r9', 'r3'], seen: 'Brass, wood and stone read by their joints and grain (r4, r9).', rule: 'One step of contrast, low frequency: plank joints, panel bevels, marble veins, brushed steel.', apply: 'Canvas textures for parquet, panels, marble, brushed metal, velvet, board and die.' },
    { id: 'T6', name: 'A signal walks the die', area: 'motion', refs: ['r5', 'r6'], seen: 'The die is wired at its rim by pads (r6).', rule: 'One small loop: lit points chase round the die edge; the tape reel and gear in the side cases turn slowly.', apply: 'Eight lamps, two lit at a time, stepping round the die; reel and gear rotate.' },
    { id: 'T7', name: 'Four teals, hard', area: 'palette', refs: ['r8', 'r1'], seen: 'The EGA room (r8) and the Piranesi etching (r1) keep their shapes in few values.', rule: 'Teal mode only: panelling and floor to two steps, brass and lamps to the top two.', apply: 'Bands wood, brass, marble (conc), steel, velvet, paint, glass, lamp.' },
  ],
  thumbs: [
    { label: 'the cases, high', ...BASE },
    { label: 'closer, the chip', ex: 0, ey: 9, ez: -14, pitch: 24, f: 360 },
    { label: 'from the left', ex: -9, ey: 9, ez: -6, yaw: 26, pitch: 24, f: 190 },
    { label: 'from the right', ex: 9, ey: 9, ez: -6, yaw: -26, pitch: 24, f: 190 },
    { label: 'low, at eye level', ex: 0, ey: 3.4, ez: -10, pitch: 4, f: 190 },
    { label: 'high, looking down', ex: 0, ey: 13, ez: -9, pitch: 36, f: 190 },
  ],
  titleCase: true,
  titles: [
    { id: 'T1', name: 'Lit header on the vitrine', how: 'Round 17: a dark steel header plate in a rail-steel frame across the front of the big glass case, strapped to its top rail just under the lit line, with the name in raised letters lit from within in the game\u2019s own title face, as museum cases carry their title.', rec: true, why: 'It reads clearly at game size, belongs to the case itself, now leaves the top rail and its lit line in view, and its letters are lit from within so they read evenly against the dark plate without lighting up the hall.' },
    { id: 'T2', name: 'Gilt on the glass', how: 'Round 17: gold-leaf capitals in the game\u2019s title face on the big case\'s front pane, in two lines low on the glass between the door and the right post, like a signwriter\'s shop window.' },
    { id: 'T3', name: 'Brass letters on the ledge', how: 'Round 17: cut brass capitals in the game\u2019s title face standing on the plinth\'s top step in front of the case, like a gallery\'s name on a ledge.' },
    { id: 'T4', name: 'Hanging gallery sign', how: 'Round 17: a dark sign with lit letters in the game\u2019s title face, hung on two rods from the ceiling track in front of the top of the case.' },
  ],
  pick: 0, pickWhy: 'The owner liked this shot (Z4 shot 1) and asked to keep it: the same high framing, now on the cases\' common axis so the centred inner case reads as centred, a touch further back so the taller outer case fits.',
  landed: {
    T1: 'yes: in the picked shot the brass case stands dead centre inside the steel vitrine, on its own riser, with its door frame off to the left; the rulers are too small to read at game size',
    T2: 'partly: the lid\'s engraved back half, its lit cut edge, the die blocks below it and the edge pads read in the close shot (2) and as tone in the pick; the ball grid only shows from the side shots',
    T3: 'yes: the hall sits in the two darkest teals, the chip, the side objects and a floor pool are the only bright areas; nothing large on the top step',
    T8: 'yes: the three plinth steps read as pale treads over dark risers, the mouldings and plaque break the plinth front, the glints mark the outer pane at the upper left',
    T4: 'partly: the side cases, pilasters and panelled back wall read as dark shapes; the pictures and the doorway are lost in the dark upper wall',
    T5: 'partly: parquet joints and marble show in the floor pool and on the treads; most of the hall settles into the two darkest tones',
    T6: 'partly: lit pads chase round the exposed die edge, the reel and gear turn in the side cases; small at 300 px',
    T7: 'yes: four teals only; the hall in the bottom two, brass, glass glints and the chip in the top two',
  },
  lib,
  render(F, fl, P) { return { L: { amb: 0.12, key: { dir: [0.2, -1, 0.3], i: 0.3 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
