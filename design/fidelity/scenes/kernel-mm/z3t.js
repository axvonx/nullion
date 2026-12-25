// kernel-mm/z3t: C3T's ballast tanks with richer textures (plates, tread, planks, grain, iron) and the camera brought up close.
// kernel-mm/c3t: the c3d ballast tanks rebuilt in three.js (three/kit.js). The hold as real meshes: a tank top of tread
// plate, hull sides that flare out as they rise, a frame and a deck beam every 1.3 m, the deckhead planks, the far
// bulkhead with its watertight door; tank 1 open with its rim, its walls and the water; tanks 2 to 6 under bolted red
// lids; the pump and its rocking beam, the valve chest, the ladder, two lanterns. Light plan as c3d: the cargo lamp in
// tank 1 is the key: the water glows from inside (its own emissive texture, redrawn each frame with the caustic net)
// and a spot light at the water throws an animated caustic cookie up through the tank opening, so the tank top's own
// shadow cuts it to a rectangle of rippling cyan on the beams and frames; two warm lanterns and a door lamp, fog to
// black down the hold. Same camera and layout numbers as c3d. The kit widens the bands with the page's Colours. Needs `T3`.
{
const K = T3, { THREE, V, box, poly, mat, hash2, canvasTex } = K;
const WF = 3.4 + 0.6, SL = 0.3, HT = 4.4, ZEND = 21, FR = 1.3, F0 = 1.1, RD = 0.2, RW = 0.2, BD = 0.32, BW = 0.22;
const PX0 = -3.6, PX1 = -0.9, PZ0 = 2.0, PZ1 = 5.8, WL = -0.4, WB = -2.2;
const LAMP = [-2.95, WL - 0.85, 3.8], UP = [-2.6, WL + 0.02, 3.8];
const LANT = [-1.3, 3.0, 10.3], LANT2 = [2.2, 2.05, 3.3], DOORL = [0.0, 2.45, ZEND - 0.3];
const HATCH = [7.6, 10.2, 12.8, 15.4, 18.0], SPOUT = 3.0, PUMP = [2.9, 5.6], PIVOT = [1.85, 2.25, 5.6];
const halfAt = (y) => WF + SL * y;
const BX0 = 0.65, BX1 = 2.85, BY0 = 2.45, BY1 = 3.8, BZ = 3.7; // the level board, under the beam at z 3.7
// tank levels over time: tank 1 filling, tank 2 emptying, the rest still
const LEVEL = (k, t) => (k === 0 ? 0.35 + 0.5 * ((t / 24) % 1) : k === 1 ? 0.85 - 0.6 * ((t / 24) % 1) : [0, 0, 0.3, 0.65, 0.9, 0.15][k]);
// the level board's face, 96 x 48 cells: an up-arrow over tank 1 and a down-arrow over tank 2, six gauge glasses, the tank numbers
const LETTER = { i: ['010', '000', '010', '010', '010'], n: ['000', '110', '101', '101', '101'], o: ['000', '010', '101', '101', '010'], u: ['000', '101', '101', '101', '011'], t: ['010', '111', '010', '010', '001'] };
const word = (w, cx, x, y) => { const cw = 3, ch = 2.4, x0 = cx - (w.length * 4 - 1) * cw / 2, gx = Math.floor((x - x0) / cw), gv = Math.floor((y - 1) / ch), li = Math.floor(gx / 4), gu = gx % 4;
  return gx >= 0 && li < w.length && gu < 3 && gv >= 0 && gv < 5 && LETTER[w[li]][gv][gu] === '1'; };
function boardAt(x, y, t) {
  const k = Math.floor((x - 4) / 15), u = x - 4 - k * 15;
  if (y < 13.5) { // an arrow over glass 1 (filling, up) and over glass 2 (emptying, down)
    const arrow = (cx, up) => { const dx = Math.abs(x - cx), v = up ? y - 2 : 12 - y; return v >= 0 && v < 10 && (v < 5 ? dx < v * 0.9 + 0.5 : dx < 1.3); };
    return arrow(11, true) || arrow(26, false) ? 'label' : 'plate';
  }
  if (k >= 0 && k < 6 && u >= 3 && u < 11 && y >= 14 && y < 38) {
    if (u < 4 || u >= 10 || y < 15 || y >= 37) return 'glass';
    const lv = 37 - LEVEL(k, t) * 22; return y >= lv ? (y < lv + 1.5 ? 'surface' : 'water') : 'empty';
  }
  if (k >= 0 && k < 6 && y >= 39 && y < 48) { const g = GLYPH[k + 1], gu = Math.floor((u - 4) / 2), gv = Math.floor((y - 39) / 1.8); if (gu >= 0 && gu < 3 && gv >= 0 && gv < 5 && g[gv][gu] === '1') return 'num'; }
  return (Math.floor(x) + Math.floor(y) * 3) % 23 === 0 ? 'bolt' : 'plate';
}
// working lamps down the hold, short range (owner, round 6: "more point lighting"): pools of light, dark between them.
// [x, y, z, hooded]: open lamps on the right frames and the pump; hooded lamps low on the left hull over the lids, whose
// shades face the eye so the cursor lane gets the pool on the lid, not the bulb
const LAMPS = [[-3.75, 1.7, 4.6, 0], [2.35, 1.85, 4.85, 0], [3.75, 2.0, 7.4, 0], [-3.55, 1.25, 9.6, 1], [3.75, 2.0, 11.6, 0], [-3.55, 1.25, 14.7, 1], [3.6, 2.0, 18.0, 0]];
// the hose: tank 2 is pumped out through it into tank 1 (a page leaves one frame and comes into another)
const HOSE = [[-2.05, 0.28, 8.1], [-1.75, 0.08, 7.55], [-1.35, 0.06, 6.9], [-1.2, 0.1, 6.25], [-1.35, 0.32, 5.85], [-1.6, 0.18, 5.55]];

const GLYPH = { 1: ['010', '110', '010', '010', '111'], 2: ['111', '001', '111', '100', '111'], 3: ['111', '001', '011', '001', '111'], 4: ['101', '101', '111', '001', '001'], 5: ['111', '100', '111', '001', '111'], 6: ['111', '100', '111', '101', '111'] };
const caus = (x, z, t) => {
  const a1 = Math.sin(x * 3.1 + Math.sin(z * 1.7 + t * 0.55) * 1.3 + t * 0.42), a2 = Math.sin(z * 3.6 - x * 1.1 + Math.sin(x * 1.3 - t * 0.37) * 1.4 - t * 0.5);
  return Math.max(0, 1 - Math.abs(a1 * a2) * 1.6);
};
// ---- ramps: c3d's (cga16-muted steps, black first so the dark keeps each material's hue) ------------------------------
const R = {
  void: ['#08090c', '#0f1836'],
  hull: ['#08090c', '#0f1836', '#1e2f60', '#334c8c'],
  'hull~w': ['#08090c', '#4c2817', '#79421e', '#a36328'],
  'hull~c': ['#08090c', '#12333a', '#1f565e', '#367e84'],
  rib: ['#08090c', '#1f2227', '#3c4046', '#81878c'],
  'rib~w': ['#08090c', '#4c2817', '#a36328', '#c68b39'],
  'rib~c': ['#08090c', '#1f2227', '#367e84', '#5ba7a9'],
  plate: ['#08090c', '#1f2227', '#3c4046', '#595e64'],
  'plate~w': ['#08090c', '#4c2817', '#79421e', '#a36328'],
  timber: ['#08090c', '#4c2817', '#79421e', '#a36328'],
  'timber~c': ['#08090c', '#12333a', '#1f565e', '#367e84'],
  rust: ['#08090c', '#451816', '#702722', '#993a31'],
  slime: ['#08090c', '#15301b', '#29522f', '#437746'],
  water: ['#12333a', '#367e84', '#5ba7a9', '#93cecc'],
  foam: ['#5ba7a9', '#93cecc', '#e1ded5'],
  brass: ['#4c2817', '#a36328', '#deb95c', '#efdf91'],
  lamp: ['#c68b39', '#deb95c', '#efdf91'],
  paint: ['#1f2227', '#81878c', '#b3b1aa', '#e1ded5'],
};
// a band per material; its extra ramps are the colours that material takes under the lanterns (~w) or the pool's light (~c)
const BANDS = [['void'], ['hull', 'hull~w', 'hull~c'], ['rib', 'rib~w', 'rib~c'], ['plate', 'plate~w', 'rib~c'], ['timber', 'timber~c'],
  ['rust'], ['slime'], ['water', 'foam'], ['foam'], ['brass'], ['lamp'], ['paint']];
// the critters' ramps (owner, 2026-12-22: "a small critter ramp so critters keep the game's colours"): the Thread-Bot
// sprite's own colours (steel #aaaaaa and feet #555555; visors #55ffff, #55ff55, #ffff55; the antenna's #ff5555 and
// #ffff55), each dark to light; used only by critters (props3t/kernel-mm.critters.js), nothing in the set piece
const CRIT = [['#0a0a0a', '#2a2a2a', '#555555', '#808080', '#aaaaaa', '#d4d4d4'], ['#0a3a3a', '#1a7a7a', '#33bbbb', '#55ffff'],
  ['#0a3a0a', '#1a7a1a', '#33bb33', '#55ff55'], ['#4a4a10', '#aaaa33', '#ffff55'], ['#501010', '#aa3333', '#ff5555']];
// Colours: the kit widens every band itself by the page's Colours setting (T3.setDepth), so the bands keep their base colours
let PAL0 = null;
// the in-game dim per band: quieter toward the material's own dark, not toward grey (the water must stay water)
const S2TO = { water: { s2To: '#12333a', s2k: 0.25, s2s: 0.9 }, foam: { s2To: '#1f565e', s2k: 0.3, s2s: 0.9 }, hull: { s2To: '#0f1836', s2k: 0.35 },
  timber: { s2To: '#4c2817', s2k: 0.35 }, rust: { s2To: '#451816', s2k: 0.3 }, slime: { s2To: '#15301b', s2k: 0.3 }, lamp: { s2To: '#79421e', s2k: 0.2, s2s: 0.95 }, brass: { s2To: '#4c2817', s2k: 0.3 } };
const palAt = () => (PAL0 ??= K.palette([...BANDS.map((names) => ({ name: names[0], ramp: names[0], ramps: names.map((n) => R[n]), cool: false, ...S2TO[names[0]] })),
  { name: 'gauge', ramp: 'paint', ramps: [R.paint, R.water, ['#08090c']], cool: false },
  { name: 'nameboard', ramp: 'rib', ramps: [R.rib, R.brass], cool: false }, { name: 'batten', ramp: 'timber', ramps: [R.timber, R.paint], cool: false }, { name: 'critter', ramp: 'paint', ramps: CRIT, cool: false }], { mode: 'cga16-muted' })); // the level board: its plate, glass and water
// ---- textures: one step of contrast at low frequency ---------------------------------------------------------------------
const TEX = {
  // hull plates, one per 1.3 m frame space and 0.9 m strake: seam, double rivet rows, patched panels, rust streaks and blotches, pitting
  plates: () => canvasTex(64, (x, y) => {
    if (x < 2 || y < 2) return 0.55;
    if (y < 7 && (y === 3 || y === 5) && x % 6 === 3) return 1.22;
    if (x > 58 && y % 8 === 4) return 1.2;
    const streak = Math.abs(((x * 0.37 + hash2(x >> 3, 9) * 3) % 4) - 2) < 0.7 && hash2(x >> 2, 4) > 0.45;
    const patch = x > 14 && x < 40 && y > 26 && y < 50 ? (x === 15 || y === 27 || x === 39 || y === 49 ? 0.62 : 1.07) : 1;
    const blot = hash2(x >> 3, (y >> 3) + 20) > 0.8 ? 0.82 : 1;
    const pit = hash2(x, y + 77) > 0.93 ? 0.8 : 1;
    return (0.92 + (hash2(1, 2) - 0.5) * 0.05 - (streak ? 0.2 * (y / 64) : 0) + (hash2(x >> 4, y >> 4) - 0.5) * 0.12) * patch * blot * pit;
  }),
  // tank-top tread plate, 1.2 m tiles: seams, a stronger diamond tread, scuffed and worn tiles
  tread: () => canvasTex(64, (x, y) => (x < 1 || y < 1 ? 0.55 : (((x + y) % 8 < 3 && (x - y + 64) % 8 < 3 ? 1.18 : 0.88) * (hash2(x >> 3, y >> 3) > 0.82 ? 0.82 : 1) * (hash2(x, y) > 0.96 ? 1.1 : 1)) + (hash2(x >> 4, y >> 4) - 0.5) * 0.1)),
  // the deckhead: four planks a tile with gaps, knots and butt joints
  planks: () => canvasTex(64, (x, y) => (x % 16 < 1 ? 0.5 : (0.9 + (hash2(x >> 4, 3) - 0.5) * 0.2 + (hash2(x, y >> 3) - 0.5) * 0.08 - (y === 40 && (x >> 4) % 2 ? 0.35 : 0) - (Math.hypot((x % 16) - 8, ((y + (x >> 4) * 13) % 64) - 30) < 3 ? 0.2 : 0)))),
  // beams: grain along their length, cracks
  grain: () => canvasTex(32, (x, y) => 0.9 + (hash2(y, 5) - 0.5) * 0.2 + (hash2(x >> 3, y) - 0.5) * 0.08 - (hash2(x, y >> 2) > 0.94 ? 0.25 : 0)),
  // iron frames, pipes, the pump: weld seams, bolts, scratches, rust blooms
  metal: () => canvasTex(32, (x, y) => (y === 0 || y === 16 ? 0.62 : (y === 2 || y === 14) && x % 8 === 4 ? 1.25 : hash2(x >> 2, y >> 2) > 0.85 ? 0.78 : (hash2(x * 3, y >> 1) > 0.93 ? 1.18 : 0.94) + (hash2(x >> 3, y >> 3) - 0.5) * 0.1)),
  // falling water: bright dashes that scroll down
  stream: () => canvasTex(16, (x, y) => (x % 8 < 5 ? ((y + (x >> 3) * 5) % 16 < 9 ? 1 : 0.7) : 0.55)),
};
// a red lid with its tank number in white (colour texture), and the gauge face
function lidTex(n) {
  const g = GLYPH[n];
  return canvasTex(32, (x, y) => {
    const u = (x - 11) / 10, v = (y - 6) / 20, on = u >= 0 && u < 1 && v >= 0 && v < 1 && g[Math.floor(v * 5)][Math.floor(u * 3)] === '1';
    if (x < 2 || y < 2 || x > 29 || y > 29) return (x + y) % 4 === 0 ? [120, 70, 60] : [90, 34, 30];
    return on ? [225, 222, 213] : [150, 52, 44].map((c) => c * (0.95 + (hash2(x >> 2, y >> 2) - 0.5) * 0.1));
  }, { colour: true });
}
let MT = null, TX = null;
function init() {
  if (MT) return;
  TX = Object.fromEntries(Object.entries(TEX).map(([k, f]) => [k, f()]));
  const P0 = palAt(), M = (band, colour, o) => mat(P0.band(band), colour, o);
  MT = {
    hull: M('hull', '#2c4274', { map: TX.plates }), rib: M('rib', '#62666c', { map: TX.metal }), ribDark: M('rib', '#3c4046', { map: TX.metal }),
    plate: M('plate', '#5a5e64', { map: TX.tread }), timber: M('timber', '#8a5228', { map: TX.planks }), beam: M('timber', '#7a4822', { map: TX.grain }),
    rust: M('rust', '#a33c30', { map: TX.metal }), slime: M('slime', '#3f7044', {}), brass: M('brass', '#c08838', {}), paint: M('paint', '#d8d4c8', {}),
    lamp: M('lamp', '#efdf91', { emissive: '#efdf91' }),
    stream: M('foam', '#000000', { emissive: '#c8ece6', map: TX.stream, flat: '#93cecc' }),
    lids: [2, 3, 4, 5, 6].map((n) => M('rust', '#ffffff', { map: lidTex(n), flat: '#993a31' })),
  };
  MT.stream.emissiveMap = TX.stream;
}
// ---- the water: its emissive texture is the light under it (lamp, halo, the tank floor's frames) times the caustic net --
const WN = 96;
function waterTex() {
  const c = document.createElement('canvas'); c.width = c.height = WN;
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace;
  return { c, g: c.getContext('2d'), img: c.getContext('2d').createImageData(WN, WN), t };
}
function drawWater(w, t, tex) {
  const d = w.img.data;
  for (let j = 0; j < WN; j++) for (let i = 0; i < WN; i++) {
    const x = PX0 + ((i + 0.5) / WN) * (PX1 - PX0), z = PZ1 - ((j + 0.5) / WN) * (PZ1 - PZ0);
    const dl = Math.hypot(x - LAMP[0], WB - LAMP[1], z - LAMP[2]), dh = Math.hypot(x - LAMP[0], z - LAMP[2]);
    let U = 1.0 / (1 + (dl / 0.75) ** 2) * Math.exp(-0.32 * (WL - WB)) + 0.03;
    if ((((z - PZ0) % 0.95) + 0.95) % 0.95 < 0.12) U *= 0.55; // the tank floor's frames
    const edge = Math.min(x - PX0, PX1 - x, z - PZ0, PZ1 - z); if (edge < 0.25) U *= 0.55 + edge * 1.8; // its walls go down into the dark
    let v = U * (0.72 + 0.55 * (tex ? caus(x * 1.3, z * 1.3, t) : 0.4)) + 0.5 * Math.exp(-dh * 2.6);
    if (dh < 0.17) v = 1.6; // the lamp
    const q = Math.max(0, Math.min(255, Math.round(255 * Math.min(1, v) ** 0.65))), p = (j * WN + i) * 4;
    d[p] = d[p + 1] = d[p + 2] = q; d[p + 3] = 255;
  }
  w.g.putImageData(w.img, 0, 0); w.t.needsUpdate = true;
}
// the level board: 96 x 48 px, an iron plate, six glasses with their water, the tank numbers below
function boardTex() {
  const c = document.createElement('canvas'); c.width = 96; c.height = 48;
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; t.userData.colour = true;
  return { c, g: c.getContext('2d'), img: c.getContext('2d').createImageData(96, 48), t };
}
function drawBoard(b, t) {
  const d = b.img.data, C = { plate: [60, 64, 70], bolt: [130, 135, 140], label: [225, 222, 213], glass: [200, 200, 195], surface: [200, 235, 232], water: [70, 160, 165], empty: [12, 14, 18], num: [225, 222, 213] };
  for (let y = 0; y < 48; y++) for (let x = 0; x < 96; x++) { const c = C[boardAt(x + 0.5, y + 0.5, t)], p = (y * 96 + x) * 4; d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; d[p + 3] = 255; }
  b.g.putImageData(b.img, 0, 0); b.t.needsUpdate = true;
}
// the spot light's cookie: the caustic net, as the light leaves the water
const CN = 64;
function cookieTex() {
  const c = document.createElement('canvas'); c.width = c.height = CN;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return { c, g: c.getContext('2d'), img: c.getContext('2d').createImageData(CN, CN), t };
}
function drawCookie(w, t, tex) {
  const d = w.img.data;
  for (let j = 0; j < CN; j++) for (let i = 0; i < CN; i++) {
    const r = Math.hypot(i - CN / 2 + 0.5, j - CN / 2 + 0.5) / (CN / 2), v = Math.max(0, 1 - r * r) * (tex ? 0.45 + 0.85 * caus(i * 0.16, j * 0.16, t) : 0.85);
    const q = Math.round(255 * Math.min(1, v)), p = (j * CN + i) * 4; d[p] = d[p + 1] = d[p + 2] = q; d[p + 3] = 255;
  }
  w.g.putImageData(w.img, 0, 0); w.t.needsUpdate = true;
}
// ---- geometry helpers ---------------------------------------------------------------------------------------------------
// many quads (scene points, each four in order) as one mesh, uvs tiled in world metres by the face's dominant axis
function quads(list, m, su = 1, sv = su) {
  const pos = [];
  for (const q of list) for (const k of [0, 1, 2, 0, 2, 3]) pos.push(q[k][0], q[k][1], -q[k][2]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  K.worldUV(g, su, sv);
  return K.shadowed(new THREE.Mesh(g, m));
}
// a quad facing the camera's side of the hold: reorder so its normal points toward `face` (scene coords)
const facing = (q, face) => {
  const [a, b, c] = q, u = [b[0] - a[0], b[1] - a[1], -(b[2] - a[2])], v = [c[0] - a[0], c[1] - a[1], -(c[2] - a[2])];
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  return n[0] * face[0] + n[1] * face[1] - n[2] * face[2] < 0 ? [...q].reverse() : q;
};
function buildHold(G) {
  // the tank top: a 0.12 m slab with tank 1's opening, so it shades the pool's light into a rectangle
  const slab = (x0, x1, z0, z1) => G.add(box(x0, x1, -0.12, 0, z0, z1, MT.plate, { uv: [1.2, 1.2] }));
  slab(-WF, PX0, -1, ZEND); slab(PX1, WF, -1, ZEND); slab(PX0, PX1, -1, PZ0); slab(-WF, WF, -3, -1); /* the last: the upright shot's lens slides that far down */ slab(PX0, PX1, PZ1, ZEND);
  // hull sides, flaring out as they rise
  for (const s of [-1, 1]) {
    G.add(quads([facing([[s * WF, 0, -1], [s * halfAt(HT), HT, -1], [s * halfAt(HT), HT, ZEND], [s * WF, 0, ZEND]], [-s, 0, 0])], MT.hull, 1.3, 0.9));
    // growth along the foot of the hull
    G.add(quads([facing([[s * (WF - 0.01), 0, -1], [s * (halfAt(0.35) - 0.01), 0.35, -1], [s * (halfAt(0.35) - 0.01), 0.35, ZEND], [s * (WF - 0.01), 0, ZEND]], [-s, 0, 0])], MT.slime));
  }
  // the deckhead and the far bulkhead
  G.add(quads([facing([[-halfAt(HT), HT, -1], [halfAt(HT), HT, -1], [halfAt(HT), HT, ZEND], [-halfAt(HT), HT, ZEND]], [0, -1, 0])], MT.timber, 1.04, 1.04));
  G.add(quads([facing([[-halfAt(HT), HT, ZEND], [halfAt(HT), HT, ZEND], [WF, 0, ZEND], [-WF, 0, ZEND]], [0, 0, -1])], MT.hull, 1.2, 0.9));
  // a frame on each side and a deck beam over them, every 1.3 m
  const ribs = [];
  for (let z = F0; z < ZEND; z += FR) {
    G.add(box(-halfAt(HT), halfAt(HT), HT - BD, HT, z, z + BW, MT.beam, { uv: [1, 0.3] }));
    for (const s of [-1, 1]) {
      const o = (y) => s * halfAt(y), i = (y) => s * (halfAt(y) - RD), yt = HT - BD;
      ribs.push(facing([[i(0), 0, z], [i(yt), yt, z], [i(yt), yt, z + RW], [i(0), 0, z + RW]], [-s, 0, 0]));
      ribs.push(facing([[o(0), 0, z], [o(yt), yt, z], [i(yt), yt, z], [i(0), 0, z]], [0, 0, -1]));
      ribs.push(facing([[o(0), 0, z + RW], [o(yt), yt, z + RW], [i(yt), yt, z + RW], [i(0), 0, z + RW]], [0, 0, 1]));
    }
  }
  G.add(quads(ribs, MT.rib));
  // tank numbers, stencilled on the left hull above each lid (3 x 5 cells, 0.18 x 0.17 m)
  const cells = [];
  for (const [n, zc] of [[1, (PZ0 + PZ1) / 2], ...HATCH.map((h, j) => [j + 2, h + 0.7])]) GLYPH[n].forEach((row, r) => [...row].forEach((on, c) => {
    if (on !== '1') return;
    const z0 = zc - 0.27 + c * 0.18, y1 = 2.55 - r * 0.17, y0 = y1 - 0.17, x = (y) => -(halfAt(y) - 0.012);
    cells.push(facing([[x(y0), y0, z0], [x(y1), y1, z0], [x(y1), y1, z0 + 0.18], [x(y0), y0, z0 + 0.18]], [1, 0, 0]));
  }));
  G.add(quads(cells, MT.paint));
  // the watertight door: frame, leaf, dogs; a lamp over it
  G.add(box(-0.75, 0.75, 0.15, 2.2, ZEND - 0.06, ZEND, MT.ribDark));
  G.add(box(-0.6, 0.6, 0.3, 2.05, ZEND - 0.12, ZEND - 0.06, MT.rib));
  for (const [x, y] of [[-0.62, 0.7], [-0.62, 1.65], [0.62, 0.7], [0.62, 1.65]]) G.add(box(x - 0.05, x + 0.05, y - 0.04, y + 0.04, ZEND - 0.2, ZEND - 0.12, MT.rust));
  G.add(box(DOORL[0] - 0.1, DOORL[0] + 0.1, DOORL[1] - 0.08, DOORL[1] + 0.08, DOORL[2] - 0.12, DOORL[2] + 0.1, MT.lamp));
}
function buildTanks(G, anim, water) {
  // tank 1: rim, walls down into the dark, the water (its own light) and the sea inlet pouring in
  G.add(box(PX0 - 0.12, PX1 + 0.12, 0, 0.14, PZ0 - 0.12, PZ0, MT.rib)); G.add(box(PX0 - 0.12, PX1 + 0.12, 0, 0.14, PZ1, PZ1 + 0.12, MT.rib));
  G.add(box(PX0 - 0.12, PX0, 0, 0.14, PZ0, PZ1, MT.rib)); G.add(box(PX1, PX1 + 0.12, 0, 0.14, PZ0, PZ1, MT.rib));
  for (const [x0, x1, z0, z1] of [[PX0 - 0.1, PX0, PZ0, PZ1], [PX1, PX1 + 0.1, PZ0, PZ1], [PX0, PX1, PZ0 - 0.1, PZ0], [PX0, PX1, PZ1, PZ1 + 0.1]]) {
    G.add(box(x0, x1, WL + 0.2, -0.12, z0, z1, MT.hull, { uv: [1.3, 0.9] }));
    G.add(box(x0, x1, WB, WL + 0.2, z0, z1, MT.slime));
  }
  const wm = mat(palAt().band('water'), '#1f565e', { emissive: '#ffffff' }); wm.emissiveMap = water.t;
  const wp = poly([[PX0, WL, PZ0], [PX1, WL, PZ0], [PX1, WL, PZ1], [PX0, WL, PZ1]], wm, { uvFn: (p) => [(p[0] - PX0) / (PX1 - PX0), (p[2] - PZ0) / (PZ1 - PZ0)], face: [0, 1, 0] });
  wp.castShadow = false; G.add(wp);
  // the cargo lamp's cable from the beam at z 3.7 into the water
  G.add(box(LAMP[0] - 0.025, LAMP[0] + 0.025, WL, HT - BD, LAMP[2] - 0.025, LAMP[2] + 0.025, MT.ribDark));
  // the sea inlet down the left hull, over the rim, and the water falling from it
  const xh = -halfAt(0.4) + 0.05;
  G.add(box(xh, xh + 0.17, 0.14, 1.9, SPOUT - 0.08, SPOUT + 0.08, MT.rust)); G.add(box(xh, PX0 + 0.3, 0.3, 0.46, SPOUT - 0.08, SPOUT + 0.08, MT.rust));
  const st = box(PX0 + 0.18, PX0 + 0.32, WL, 0.3, SPOUT - 0.05, SPOUT + 0.05, MT.stream, { uv: [0.4, 0.4] }); st.castShadow = false; G.add(st);
  anim.push((t) => { TX.stream.offset.set(0, t * 0.9); });
  // tanks 2 to 6: a coaming and a bolted red lid with its number
  HATCH.forEach((z, k) => {
    G.add(box(-3.5, -1.8, 0, 0.2, z, z + 1.4, MT.rib));
    G.add(box(-3.45, -1.85, 0.2, 0.27, z + 0.05, z + 1.35, MT.lids[k])); // box faces carry the whole texture: the number on top
  });
}
function buildPlant(G, anim, board) {
  // the pump: plinth, red barrel with hoops, cap; the post and the walking beam that rocks on it, its rod and counterweight
  G.add(box(PUMP[0] - 0.45, PUMP[0] + 0.45, 0, 0.18, PUMP[1] - 0.45, PUMP[1] + 0.45, MT.ribDark));
  const cyl = (r, y0, y1, m, x = PUMP[0], z = PUMP[1], n = 16) => { const c = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, n), m)); c.position.copy(V(x, (y0 + y1) / 2, z)); G.add(c); return c; };
  cyl(0.33, 0.18, 1.45, MT.rust); for (const y of [0.5, 0.9, 1.3]) cyl(0.345, y, y + 0.05, MT.ribDark); cyl(0.38, 1.45, 1.55, MT.rib);
  G.add(box(PIVOT[0] - 0.08, PIVOT[0] + 0.08, 0, PIVOT[1], PIVOT[2] - 0.08, PIVOT[2] + 0.08, MT.rib));
  const beam = new THREE.Group(); beam.position.copy(V(...PIVOT)); G.add(beam);
  const part = (x0, x1, y0, y1, z0, z1, m) => { const b = box(x0, x1, y0, y1, z0, z1, m); beam.add(b); };
  part(-1.2, 1.12, -0.08, 0.08, -0.07, 0.07, MT.beam); // across the hold, the pump end right
  part(1.02, 1.08, -(PIVOT[1] - 1.55), 0, -0.03, 0.03, MT.rib); // the rod down to the pump
  part(-1.2, -0.95, -0.45, -0.08, -0.18, 0.18, MT.rust); // the counterweight
  anim.push((t) => { beam.rotation.z = 0.2 * Math.sin((t / 7) * Math.PI * 2); });
  // the valve chest on the right hull: a brass main, branches to the tank top, red handwheels, a gauge
  const xr = (y) => halfAt(y) - 0.22;
  G.add(box(xr(1.0) - 0.12, xr(1.0), 0.92, 1.08, 7.0, 13.4, MT.brass));
  for (let k = 0; k < 4; k++) {
    const z = 7.6 + k * 1.5;
    G.add(box(xr(0.5) - 0.12, xr(0.5), 0, 0.92, z - 0.06, z + 0.06, MT.brass));
    const wh = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.035, 5, 14), MT.rust)); wh.rotation.y = Math.PI / 2; wh.position.copy(V(xr(1.0) - 0.32, 1.0, z)); G.add(wh);
    G.add(box(xr(1.0) - 0.33, xr(1.0) - 0.12, 0.97, 1.03, z - 0.03, z + 0.03, MT.rib));
    G.add(box(xr(1.0) - 0.33, xr(1.0) - 0.31, 0.8, 1.2, z - 0.02, z + 0.02, MT.rust));
  }
  { const gz = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.06, 16), MT.paint)); gz.rotation.z = Math.PI / 2; gz.position.copy(V(xr(1.6) - 0.06, 1.6, 6.7)); G.add(gz); }
  // the ladder up to a shut hatch in the deckhead
  for (const z of [13.9, 14.45]) G.add(box(3.25, 3.32, 0, HT, z, z + 0.06, MT.rib));
  for (let y = 0.3; y < HT; y += 0.32) G.add(box(3.26, 3.31, y, y + 0.05, 13.9, 14.5, MT.rib));
  G.add(box(2.0, 3.4, HT - 0.02, HT, 13.6, 14.9, MT.ribDark));
  // the cargo lamp's cage at the water, the rest of it glowing below
  cyl(0.11, WL - 0.05, WL + 0.22, MT.lamp, LAMP[0], LAMP[2], 8); cyl(0.14, WL + 0.22, WL + 0.27, MT.brass, LAMP[0], LAMP[2], 8);
  // a ladder down into tank 1 on its far wall, its rails standing above the rim
  for (const x of [-2.3, -1.85]) G.add(box(x - 0.03, x + 0.03, WB, 0.75, PZ1 - 0.1, PZ1 - 0.04, MT.rib));
  for (let y = WL - 1.2; y < 0.7; y += 0.3) G.add(box(-2.3, -1.85, y, y + 0.04, PZ1 - 0.1, PZ1 - 0.05, MT.rib));
  // the tank level board, hung from the beam over the tank top: six gauge glasses, one per tank, each with its number;
  // tank 1 fills while tank 4 is pumped dry (a page coming in, another going out)
  { const x0 = BX0, x1 = BX1, y0 = BY0, y1 = BY1, z = BZ;
    G.add(box(x0 - 0.06, x1 + 0.06, y0 - 0.06, y1 + 0.06, z + 0.02, z + 0.08, MT.ribDark));
    const bm = mat(palAt().band('gauge'), '#ffffff', { map: board.t, flat: '#81878c' }); bm.emissive = new THREE.Color('#808080'); bm.emissiveMap = board.t;
    G.add(poly([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], bm, { uvFn: (p) => [(p[0] - x0) / (x1 - x0), (p[1] - y0) / (y1 - y0)], face: [0, 0, -1] }));
    for (const x of [x0 + 0.1, x1 - 0.1]) G.add(box(x - 0.012, x + 0.012, y1 + 0.06, HT - BD, z + 0.04, z + 0.06, MT.ribDark)); }
  // the working lamps: open ones on brackets, hooded ones with a dark shade over a small lit ring
  for (const [x, y, z, hood] of LAMPS) {
    const side = Math.sign(x), wx = side * (halfAt(y) - 0.02);
    G.add(box(Math.min(x, wx), Math.max(x, wx), y + 0.12, y + 0.16, z - 0.02, z + 0.02, MT.ribDark));
    if (hood) { const c = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.18, 10, 1, true), MT.ribDark)); c.position.copy(V(x, y + 0.05, z)); G.add(c); cyl(0.06, y - 0.06, y + 0.0, MT.lamp, x, z, 8); }
    else { cyl(0.07, y - 0.12, y + 0.1, MT.lamp, x, z, 8); cyl(0.09, y + 0.1, y + 0.14, MT.brass, x, z, 8); }
  }
  // the hose from tank 2's lid, over the tank top and the rim, into tank 1
  { const e = HOSE[HOSE.length - 1], st = box(e[0] - 0.05, e[0] + 0.05, WL, e[1], e[2] - 0.05, e[2] + 0.05, MT.stream, { uv: [0.4, 0.4] }); st.castShadow = false; G.add(st);
    const sp = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.2, 12), MT.stream); sp.rotation.x = -Math.PI / 2; sp.position.copy(V(e[0], WL + 0.01, e[2])); G.add(sp); }
  { const tube = K.shadowed(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(HOSE.map((q) => V(...q))), 40, 0.06, 6), MT.slime)); G.add(tube); }
  // the two lanterns on their hooks
  for (const L of [LANT, LANT2]) {
    cyl(0.1, L[1] - 0.18, L[1] + 0.14, MT.lamp, L[0], L[2], 8); cyl(0.13, L[1] + 0.14, L[1] + 0.2, MT.brass, L[0], L[2], 8); cyl(0.12, L[1] - 0.22, L[1] - 0.18, MT.brass, L[0], L[2], 8);
    G.add(box(L[0] - 0.015, L[0] + 0.015, L[1] + 0.2, HT - BD, L[2] - 0.015, L[2] + 0.015, MT.ribDark));
  }
}
function buildLights(scene, anim, cookie) {
  // the pool: a cyan spot at the water pointing up, the caustic net as its cookie, cut to a rectangle by the tank top
  const sp = new THREE.SpotLight(0x7fe0dc, 60, 14, 1.0, 0.45, 2);
  sp.position.copy(V(...UP)); sp.target.position.copy(V(UP[0] + 0.3, 6, UP[2] + 0.2)); scene.add(sp, sp.target);
  sp.castShadow = true; sp.shadow.mapSize.set(512, 512); sp.shadow.camera.near = 0.05; sp.shadow.camera.far = 14; sp.shadow.bias = -0.002; sp.map = cookie.t;
  // a softer fill from the water onto the tank's own walls and rim
  const fill = new THREE.PointLight(0x5ba7a9, 1.2, 4, 2); fill.position.copy(V(UP[0], 0.1, UP[2])); scene.add(fill);
  // the lanterns and the door lamp
  const lw = new THREE.PointLight(0xffb060, 2.6, 7, 2); lw.position.copy(V(LANT2[0], LANT2[1] - 0.05, LANT2[2])); lw.castShadow = true; lw.shadow.mapSize.set(256, 256); lw.shadow.bias = -0.004; scene.add(lw);
  const lf = new THREE.PointLight(0xffb060, 6, 9, 2); lf.position.copy(V(LANT[0], LANT[1] - 0.05, LANT[2])); scene.add(lf);
  const ld = new THREE.PointLight(0xffc070, 1.6, 5, 2); ld.position.copy(V(DOORL[0], DOORL[1] - 0.2, DOORL[2] - 0.4)); scene.add(ld);
  scene.add(new THREE.HemisphereLight(0x2a3a60, 0x101418, 0.4));
  for (const [x, y, z, hood] of LAMPS) { const l = new THREE.PointLight(0xffb060, hood ? 9 : 7, 4.2, 2); l.position.copy(V(x, y - (hood ? 0.12 : 0), z)); scene.add(l); }
  scene.fog = new THREE.Fog(0x000000, 12, 32);
}
// ---- titles (round 15): the layer's name in the hold, one variant shown at a time -----------------------------------------
const TITLE = 'Memory management', TREC = 'T1';
const titleNow = () => window.SP_TITLE?.['kernel-mm'] ?? TREC;
// the name as a crisp mask: drawn 4x larger with `fn(g, [line1, line2], k)` (k = 4) then thresholded down to w x h texels,
// so the texture holds hard-edged letters at about a texel per screen pixel (no mipmaps: they smear steep letters)
function titleMask(w, h, fn) {
  const k = 4, c = document.createElement('canvas'); c.width = w * k; c.height = h * k;
  const g = c.getContext('2d'), [a, ...rest] = TITLE.toUpperCase().split(' ');
  g.fillStyle = '#fff'; fn(g, [a, rest.join(' ')], k);
  const d = g.getImageData(0, 0, w * k, h * k).data, m = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let s = 0; for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) s += d[((y * k + j) * w * k + x * k + i) * 4 + 3];
    m[y * w + x] = s / (k * k) > 100 ? 1 : 0;
  }
  return (x, y) => { x = Math.floor(x); y = Math.floor(y); return x >= 0 && x < w && y >= 0 && y < h && m[y * w + x] === 1; };
}
// a colour texture from fn(x, y) -> [r, g, b], nearest both ways
function crispTex(w, h, fn) { const t = canvasTex(w, fn, { h, colour: true }); t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; }
// a line of text centred on (x, y baseline), squeezed horizontally to fit `w` if it is wider
function fitLine(g, s, font, px, x, y, w) {
  g.font = font.replace('#', px); const m = g.measureText(s).width, q = Math.min(1, w / m);
  g.save(); g.translate(x, y); g.scale(q, 1); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(s, 0, 0); g.restore();
}
// the picked shot's camera (thumbs[0]): what the anamorphic tank-floor letters are drawn for
const PICK = { vx: 228, vy: 28, f: 116, ex: 2.9, ey: 2.7 };
// hand-set pixel capitals (5 rows; M and N wider) for the tank-floor letters, two screen pixels to a cell
const PIXCAP = { M: ['10001', '11011', '10101', '10001', '10001'], A: ['010', '101', '111', '101', '101'], N: ['1001', '1101', '1011', '1001', '1001'],
  G: ['011', '100', '101', '101', '011'], E: ['111', '100', '110', '100', '111'], T: ['111', '010', '010', '010', '010'],
  O: ['010', '101', '101', '101', '010'], R: ['110', '101', '110', '101', '101'], Y: ['101', '101', '010', '010', '010'] };
// a 300 x 170 screen mask of lines [[text, left, top]], each glyph cell `k` px square, a 1 px gap between glyphs
function pixMask(lines, k = 2) {
  const m = new Uint8Array(300 * 170);
  for (const [str, x0, y0] of lines) {
    let x = x0;
    for (const ch of str) {
      const g = PIXCAP[ch]; if (!g) throw new Error(`kernel-mm/z3t: no pixel capital for ${ch}`);
      g.forEach((row, r) => [...row].forEach((on, c) => { if (on === '1') for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) m[(y0 + r * k + j) * 300 + x + c * k + i] = 1; }));
      x += g[0].length * k + 1;
    }
  }
  return (x, y) => { x = Math.floor(x); y = Math.floor(y); return x >= 0 && x < 300 && y >= 0 && y < 170 && m[y * 300 + x] === 1; };
}
const pixWidth = (str, k = 2) => [...str].reduce((w, ch) => w + PIXCAP[ch][0].length * k + 1, -1);
let DECK = null; // in the picked shot's screen space (300 x 170): true where the letters painted on the tank top are
const deckMask = () => { const [l1, l2] = TITLE.toUpperCase().split(' '); return (DECK ??= pixMask([[l1, Math.round(141 - pixWidth(l1) / 2), 112], [l2, Math.round(119 - pixWidth(l2) / 2), 135]])); };
function buildTitles(G) {
  const P0 = palAt(), out = {};
  // T1: a ship's nameboard, black with raised gilt letters, hung on two chains from the deck beam over tank 1. Round 17: the
  // letters are the game's own title face (TK, 7x9 cells, so the owner's letter case applies; designed in capitals), each
  // cell a little over one screen pixel, built as gilt relief standing proud of the board with a cut shadow painted under
  // each stroke; the board's texture is laid on the same cell grid; three sign lamps on goosenecks light it evenly
  { const T = new THREE.Group(), c = 0.0385, x1 = 0.4, z = 3.66, y1 = 3.5;
    const [l1, ...rest] = TK.cased('kernel-mm', TITLE, 'upper').split(' '), m = TK.lines([l1, rest.join(' ')], { font: 'nullion' }, 3);
    const TW = m.w + 10, TH = m.h + 6, x0 = x1 - TW * c, y0 = y1 - TH * c, ox = 5, oy = 3;
    const on = (x, y) => x >= 0 && y >= 0 && x < m.w && y < m.h && m.bits[y * m.w + x] === 1;
    const tex = crispTex(TW, TH, (x, y) => {
      if (x < 1 || y < 1 || x >= TW - 1 || y >= TH - 1) return [28, 29, 32];
      if (x < 2 || y < 2 || x >= TW - 2 || y >= TH - 2) return [154, 106, 44]; // the gilt bead
      if (on(x - ox - 1, y - oy - 1) && !on(x - ox, y - oy)) return [6, 7, 8]; // the cut shadow under each stroke
      return [28, 29, 32].map((q) => q * (0.92 + hash2(x >> 3, y) * 0.16));
    });
    const bm = mat(P0.band('nameboard'), '#ffffff', { map: tex, flat: '#1f2227' }), gilt = mat(P0.band('nameboard'), '#e9c86a', {});
    T.add(box(x0, x1, y0, y1, z + 0.005, z + 0.06, MT.ribDark));
    T.add(poly([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], bm, { uvFn: (p) => [(p[0] - x0) / (x1 - x0), (p[1] - y0) / (y1 - y0)], face: [0, 0, -1] }));
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { // the gilt letters, one box per run of cells in a row
      if (!on(x, y) || on(x - 1, y)) continue;
      let e = x; while (on(e + 1, y)) e++;
      T.add(box(x0 + (ox + x) * c, x0 + (ox + e + 1) * c, y1 - (oy + y + 1) * c, y1 - (oy + y) * c, z - 0.018, z, gilt));
    }
    for (const x of [x0 + 0.3, x1 - 0.3]) { T.add(box(x - 0.014, x + 0.014, y1, HT - BD, z + 0.035, z + 0.06, MT.ribDark)); T.add(box(x - 0.04, x + 0.04, y1 - 0.03, y1 + 0.03, z - 0.02, z + 0.06, MT.brass)); }
    // three sign lamps on goosenecks over the board's top edge, reaching out so the light falls evenly down its face
    for (const x of [x0 + 0.55, (x0 + x1) / 2, x1 - 0.55]) {
      T.add(box(x - 0.015, x + 0.015, y1, y1 + 0.16, z + 0.02, z + 0.05, MT.ribDark)); T.add(box(x - 0.015, x + 0.015, y1 + 0.13, y1 + 0.16, z - 0.45, z + 0.02, MT.ribDark));
      const sh = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.08, 8, 1, true), MT.ribDark)); sh.position.copy(V(x, y1 + 0.1, z - 0.47)); T.add(sh);
      const l = new THREE.PointLight(0xffc070, 2.6, 2.2, 2); l.position.copy(V(x, y1 + 0.02, z - 0.5)); T.add(l);
    }
    G.add(T); out.T1 = T; }
  // (T2, the signboard on the frames, dropped in round 17: its letters broke up across the frames)
  // T3: painted in white on the tank top between the open tank and the pump, stretched toward the grating like a road
  // marking so it reads from there: cells of paint 1.5 cm square on the tread plate
  // (its letters are the hand-set capitals PIXCAP, which only exist as capitals, so it keeps its case)
  { const T = new THREE.Group(), L = deckMask(), cells = [], st = 0.015;
    for (let x = -0.75; x < 1.35; x += st) for (let z = 2.45; z < 4.4; z += st) {
      const cx = x + st / 2, cz = z + st / 2;
      if (L(PICK.vx + (PICK.f * (cx - PICK.ex)) / cz, PICK.vy + (PICK.f * PICK.ey) / cz)) cells.push([[x, 0.004, z], [x + st, 0.004, z], [x + st, 0.004, z + st], [x, 0.004, z + st]]);
    }
    const m = quads(cells.map((q) => facing(q, [0, 1, 0])), mat(P0.band('paint'), '#e1ded5', { emissive: '#6a6860' })); m.castShadow = false; T.add(m);
    G.add(T); out.T3 = T; }
  return out;
}
// ---- one world per shot ------------------------------------------------------------------------------------------------
const worlds = new Map();
TK.onCase('kernel-mm', () => worlds.clear());
const shotOf = (P) => ({ vx: 222, vy: 34, f: 92, ex: 2.6, ey: 2.9, ...P });
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const p = shotOf(P), scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  const water = waterTex(), cookie = cookieTex(), board = boardTex();
  buildHold(G); buildTanks(G, anim, water); buildPlant(G, anim, board); buildLights(scene, anim, cookie);
  const titles = buildTitles(G);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: p.vx, vy: p.vy, f: p.f, eye: p.ey, ex: p.ex, near: 0.1, far: 60 });
  const w = { scene, cam, last: null, update: (t, tex) => {
    const cur = titleNow();
    if (!(cur in titles)) throw new Error(`kernel-mm/z3t: no title ${cur}`);
    for (const [id, g] of Object.entries(titles)) if (g) g.visible = id === cur; // every frame: the page switches titles without rebuilding
    const k = t + '|' + tex; if (w.last === k) return; w.last = k;
    for (const a of anim) a(t); drawWater(water, t, tex); drawCookie(cookie, t, tex); drawBoard(board, t);
  } };
  worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const w = world(P);
  w.update(fl.motion === false ? 0 : t, fl.tex !== false);
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('kernel-mm/z3t', w.scene, w.cam, fl.motion === false ? 0 : t, { K, PAL: palAt(), R: { ...R, critter: CRIT[0] } }); } // the props page: the critters
  return K.frame(w.scene, w.cam, img, { fl, pal: palAt(), mask, spread: 0.05, grain: 0.012, edge: 0.35, crease: 0.12, ao: 0.4 });
}
// moving parts, for the props: the walking beam's sweep and the falling water (c3d's boxes, from the shot's camera)
function keepOut(P) {
  const { vx, vy, f, ex, ey } = shotOf(P), proj = (X, Y, Z) => [vx + (f * (X - ex)) / Z, vy - (f * (Y - ey)) / Z], out = [];
  const add = (a, b, r) => { const x0 = Math.min(a[0], b[0]) - r, y0 = Math.min(a[1], b[1]) - r, x1 = Math.max(a[0], b[0]) + r, y1 = Math.max(a[1], b[1]) + r; out.push({ x: Math.max(0, Math.round(x0)), y: Math.max(0, Math.round(y0)), w: Math.round(x1 - x0), h: Math.round(y1 - y0) }); };
  add(proj(PIVOT[0] - 1.45, PIVOT[1] + 0.35, PIVOT[2]), proj(PIVOT[0] + 1.1, 1.4, PIVOT[2]), 4);
  add(proj(PX0 + 0.3, 0.32, SPOUT), proj(PX0 + 0.55, WL, SPOUT), 4);
  { const e = HOSE[HOSE.length - 1]; add(proj(e[0], e[1], e[2]), proj(e[0], WL, e[2]), 4); }
  return out;
}
const base = SCENES['kernel-mm/c3d'];
SCENES['kernel-mm/z3t'] = {
  name: 'Ballast tanks, closer and more textured',
  title: 'Kernel, memory management: the ballast tanks, closer and more textured',
  card: 'TWEAK of C3T (owner: \'more texturing, camera more upfront\'): richer plate, tread, plank, grain and iron textures (rivet rows, patched panels, rust blotches, pitting, knots, weld seams) and the picked camera moved in so the open tank, lamp and pump fill the frame. Otherwise the same hold as C3D built as real 3D: the bottom of the ship, a long dark hold over a row of numbered ballast tanks. Tank 1 stands open near the left with a cargo lamp lowered into it, so the water glows from inside and its light, cut to a rectangle by the tank top, ripples on the beams and frames above. A red pump rocks its beam on the right, tanks 2 to 6 wait under bolted red lids, a valve chest with red handwheels runs along the right hull, two lanterns hang from the beams, a board of six numbered gauge glasses shows tank 1 filling while tank 2 is pumped down into it through a hose, a ladder climbs to a shut hatch and the far bulkhead holds a watertight door. Plate, tread and plank textures in muted CGA; the colours widen with the page\'s Colours setting. Slow motion: light rippling on the water and the beams, the pump beam rocking, water pouring in. No people. Round 15, titles: the layer\'s name was added in the hold in three ways (a nameboard, a signboard on the frames, letters painted on the tank top); the recommended one, the nameboard, is shown by default. Round 17 (titles): the nameboard\'s letters are raised gilt in the game\'s title face and follow the chosen letter case, lit by three lamps; the signboard on the frames is gone.',
  layer: 'kernel-mm',
  titleCase: true,
  mode: 'cga16-muted',
  ramps: R,
  s2: { default: 0.8, water: 0.88, foam: 0.9, lamp: 0.95 },
  takes: [...base.takes.map((k) => ({ ...k, id: k.id.replace('BT', 'BZ') })),
    { id: 'BZ8', name: 'Upfront, textured', area: 'camera', refs: ['r3', 'r4'],
      seen: 'In the Virginia V hold photo the eye is a few metres from the pipes and plates, so seams, bolts and scuffs are the picture; Hine puts the pump and its bolts across the frame.',
      rule: 'Move the eye in until the open tank, the lamp and the pump fill the frame; give every iron, plank and plate surface a second scale of detail so close things have something to read.',
      apply: 'Focal length 92 to 112, the eye nearer the tank top; plates gain a second rivet row, patched panels and pitting, tread a stronger diamond, planks knots, iron weld seams and bolts.' }],
  thumbs: [
    { label: 'upfront from the grating: the open tank and lamp large at the left, pump and board near', vx: 228, vy: 28, f: 116, ex: 2.9, ey: 2.7 },
    { label: 'closer still: the tank fills the bottom left', vx: 230, vy: 26, f: 132, ex: 3.1, ey: 2.6 },
    { label: 'old pick for comparison', vx: 222, vy: 34, f: 92, ex: 2.6, ey: 2.9 },
    { label: 'standing on the tank top, close', vx: 226, vy: 46, f: 112, ex: 2.8, ey: 2.1 },
    { label: 'looking down into the tank from the grating', vx: 224, vy: 20, f: 112, ex: 2.7, ey: 3.3 },
  ],
  pick: 0,
  titles: [
    { id: 'T1', name: 'Ship\'s nameboard', how: 'Round 17: a black nameboard with raised gilt letters in the game\'s own title face, each with a cut shadow under it, like a ship\'s nameboard, hung on two chains from the deck beam over the open tank and lit evenly by three small lamps on goosenecks.', rec: true, why: 'It is the biggest and steadiest of the titles, faces the grating square on, its letters are now crisp and well lit, and a ship\'s nameboard is what a hold like this would carry.' },
    { id: 'T3', name: 'Painted on the tank top', how: 'Round 17: the paint is a little brighter. White capitals painted on the tread plate between the open tank and the pump, stretched toward the grating like a road marking so they read from there.' },
  ],
  pickWhy: 'The owner asked for the camera more upfront: this keeps the old view\'s layout (hold running away right of the lane) but at f 116 the tank, lamp, pump and gauge board are about a quarter larger and the textures show.',
  landed: {
    BZ1: 'yes: beams on every frame and the cargo lamp on its cable into tank 1.',
    BZ2: 'yes: flared hull, frames, beams.',
    BZ3: 'yes: the water glows round the lamp; the light ripples on the left frames.',
    BZ4: 'yes: plates show a second rivet row, patched panels and pitting on the left hull; the iron frames and pump carry weld seams; the tread and plank texture read near, the tread warm and dark under the lanterns.',
    BZ5: 'yes: material hues stay separate in the dark.',
    BZ6: 'partly: water, cookie, stream move; the pump beam is still smallish.',
    BZ7: 'yes: the level board reads, numbers 1 to 6.',
    BZ8: 'yes: at f 116 the open tank, lamp, pump drum and gauge board are about a quarter larger than C3T and the props sit at about 25 px; partly lost: the far hold is shorter, so the vanishing point is closer.',
  },
  render(F, fl, P) {
    return { L: { amb: 0, key: { dir: [0, 0, 1], i: 0 }, points: [], haze: { pos: 0, amt: 0 } }, notes: [], keepOut: keepOut(P) };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
