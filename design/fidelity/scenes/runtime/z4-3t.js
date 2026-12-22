// runtime/z4-3t (version Z4: Y's gallery shot first, the end wall opened, and past the belt's end a bright glowing hole in the yard that grey lumps fall into; the aerial and far-hillside shots dropped). Was runtime/y3t (version Y, X made richer: blue dusk, red signal lamps, glowing ore tokens, wet yard). Base: runtime/x3t (version X, the descent): the sorting house and the tailings heap. Band 2 of the mountain, the valley floor works,
// under open sky. A tall timber-clad, iron-roofed sorting house stands on the valley floor with its long front open: inside, a
// picking belt carries mixed rock past a diverter. Bright copper-gold ore rides on to timber bins at the end of the belt; grey waste
// is thrown off at the diverter onto a return belt that leaves the house and climbs an iron trestle up the slope, to tip over the
// crest of a tailings heap that already fills the hillside. The garbage collector: what is still wanted is kept and what is not is
// carried off and dropped. The valley (river, far bank, slopes, sky) matches bytecode/x3t. Needs `T3` in scope.
{
const K = T3, { THREE, V, box, poly, mat } = K;
const h2 = K.hash2, tn = K.tnoise, n01 = (x, y, p) => tn(x, y, p) - 0.5, hx = K.hx;
const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const R = {
  sky: K.ramp('#1a2c64', '#4a68b0', '#e89a84'),
  foam: K.ramp('#6880a8', '#b4c8e8', '#f0f4ff'),
  water: K.ramp('#060e24', '#26468a', '#d0a0a0'),
  ore: K.ramp('#3c1c0c', '#d08040', '#ffe8a8'),
  waste: K.ramp('#201a28', '#6c5c6c', '#b4a4b8'),
  tar: K.ramp('#100c0c', '#3c2e28', '#78604c'),
  zinc: K.ramp('#1c2024', '#66787c', '#b4c4c4'),
  brick: K.ramp('#2c140c', '#a85c38', '#e8a470'),
  iron: K.ramp('#14141c', '#6c6c7c', '#c0c0d0'),
  rust: K.ramp('#2c100c', '#8c4828', '#d89050'),
  timber: K.ramp('#2c1408', '#a06a38', '#e4b878'),
  stone: K.ramp('#24242c', '#868890', '#d4d4d8'),
  belt: K.ramp('#080808', '#2a2a30', '#52525c'),
  slope: K.ramp('#0c1820', '#34584c', '#90b098'),
  rock: K.ramp('#10142c', '#48548c', '#98a8d4'),
  snow: K.ramp('#4a5890', '#a8bce4', '#f0f0ff'),
  lamp: K.ramp('#3c0808', '#d42424', '#ffa090'),
  glow: K.ramp('#3c1c08', '#e89030', '#fff0b0'),
  wet: K.ramp('#080c1c', '#20305c', '#6a80c0'),
  brass: K.ramp('#2c1c08', '#b88428', '#fff0a8'),
  cloth: K.ramp('#201030', '#6a3c94', '#c8a0e8'),
  glass: K.ramp('#0c1c2c', '#3c7a9c', '#c8f0ff'),
  enamel: K.ramp('#303444', '#e4e8f0', '#ffffff'),
  neon: K.ramp('#06283c', '#18d0e0', '#d8ffff'),
  marble: K.ramp('#3c3c4c', '#c4c4d4', '#ffffff'),
  tree: K.ramp('#040c14', '#123a3a', '#3c7868'),
  paint: K.ramp('#2c0808', '#b83030', '#f07070'),
};
// the critters' own ramps (owner, 2026-12-22: "Give each scene a small critter ramp so critters keep the game's colours"), from the
// game's sprite, dark to light; only the props page's critters use them, and they stay out of the exported `ramps` (the graded
// passes re-snap to every colour listed there)
const CRIT = ['#5fd3e0', '#7ee0a1', '#f5d76e', '#ff9f43', '#c58bff'].map((c) => K.ramp('#' + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * 0.3).toString(16).padStart(2, '0')).join(''), c, '#ffffff', 5));
const BANDS = [
  { name: 'sky', ramps: [R.sky], cool: false, s2k: 0.25, s2s: 0.9 },
  { name: 'foam', ramps: [R.foam], cool: false },
  { name: 'water', ramps: [R.water], cool: false, s2To: '#0c2438', s2k: 0.25, s2s: 0.9 },
  ...['ore', 'waste', 'tar', 'zinc', 'brick', 'iron', 'rust', 'timber', 'stone', 'belt', 'slope', 'rock', 'snow', 'tree', 'paint', 'lamp', 'glow', 'wet', 'brass', 'cloth', 'glass', 'enamel', 'neon', 'marble'].map((n) => ({ name: n, ramps: [R[n]], cool: false, s2s: 0.86 })),
  { name: 'critter', ramp: 'enamel', ramps: [...CRIT, ['#141018', '#2a2430']], cool: false, s2s: 0.86 },
];
let PAL = null, MT = null, TX = null, RIVER = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'rgb6' });
  TX = {
    boards: K.canvasTex(64, (x, y) => { const b = y >> 3, bu = (x + Math.floor(h2(b, 3) * 64)) % 64; if ((y & 7) === 0) return 0.62; if (bu === 0) return 0.72; return 0.93 + (h2(b, Math.floor((x + h2(b, 3) * 64) / 64)) - 0.5) * 0.12 + n01(x / 16, y / 4, 4) * 0.08; }),
    clap: K.canvasTex(32, (x, y) => (x % 6 === 0 ? 0.6 : 0.92 + (h2(x / 6 | 0, 5) - 0.5) * 0.12 + n01(x / 3, y / 20, 6) * 0.1) * (y % 16 === 0 ? 0.85 : 1)),
    zinc: K.canvasTex(32, (x, y) => 0.86 + 0.14 * Math.sin((x / 4) * Math.PI * 2) + n01(x / 10, y / 10, 3) * 0.06),
    brick: K.canvasTex(32, (x, y) => { const row = y >> 3, u = (x + (row & 1) * 8) % 16; return (y % 8 === 0 || u === 0 ? 0.74 : 0.94 + (h2(Math.floor((x + (row & 1) * 8) / 16), row) - 0.5) * 0.14); }),
    ashlar: K.canvasTex(64, (x, y) => { const row = y >> 4, u = (x + (row & 1) * 16) % 32; if ((y & 15) === 0 || u === 0) return 0.62; return 0.92 + (h2(Math.floor((x + (row & 1) * 16) / 32), row) - 0.5) * 0.14 + n01(x / 12, y / 12, 5) * 0.08; }),
    grain: K.canvasTex(32, (x, y) => 0.93 + n01(x / 3, y / 16, 10) * 0.1 + (h2(x >> 2, 9) - 0.5) * 0.06),
    iron: K.canvasTex(32, (x, y) => (((x % 16 === 3 || x % 16 === 12) && (y % 16 === 3 || y % 16 === 12)) ? 1.12 : 0.9 + n01(x / 8, y / 8, 4) * 0.12 - (y % 16 === 0 ? 0.12 : 0))),
    slope: K.canvasTex(64, (x, y) => 0.84 + n01(x / 14, y / 14, 5) * 0.3 + n01(x / 4, y / 4, 16) * 0.14 + 0.1 * Math.sin(y / 3 + n01(x / 20, y / 20, 3) * 9)),
    rubble: K.canvasTex(64, (x, y) => 0.8 + n01(x / 9, y / 9, 7) * 0.34 + (h2(x >> 1, y >> 1) - 0.5) * 0.34 + (h2(x, y + 9) > 0.93 ? 0.18 : 0)),
    rivet: K.canvasTex(32, (x, y) => { const rx = x % 8, ry = y % 8; const dot = (rx === 2 || rx === 6) && (ry === 1 || ry === 5) ? 1.14 : 1; return (y % 16 === 0 || x % 16 === 0 ? 0.66 : 0.9 + n01(x / 6, y / 6, 4) * 0.12) * dot; }),
    plate: K.canvasTex(32, (x, y) => (x % 16 === 0 || y % 8 === 0 ? 0.6 : 0.86 + (h2(x >> 4, y >> 3) - 0.5) * 0.2 + n01(x / 5, y / 5, 6) * 0.08)),
    hazard: K.canvasTex(16, (x, y) => (((x + y) >> 2) & 1 ? 1 : 0.46)),
    gravel: K.canvasTex(64, (x, y) => 0.72 + n01(x / 5, y / 5, 12) * 0.3 + (h2(x, y) > 0.9 ? 0.22 : 0) + (h2(x >> 1, y >> 1) - 0.5) * 0.2),
    weave: K.canvasTex(16, (x, y) => (((x >> 1) + (y >> 1)) & 1 ? 0.8 : 1)),
    vein: K.canvasTex(64, (x, y) => 0.9 + 0.1 * Math.sin((x + y * 0.6) / 4 + n01(x / 18, y / 18, 5) * 14) * (n01(x / 9, y / 9, 6) > 0 ? 1 : 0.4) + n01(x / 6, y / 6, 3) * 0.08),
    pane: K.canvasTex(16, (x, y) => (x % 8 === 0 || y % 8 === 0 ? 0.35 : 1)),
    cleat: K.canvasTex(16, (x, y) => (y % 8 < 1 ? 0.45 : 0.9 + (h2(x, y >> 3) - 0.5) * 0.06)),
    stream: K.canvasTex(16, (x, y) => (x % 8 < 5 ? ((y + (x >> 3) * 5) % 16 < 9 ? 1 : 0.72) : 0.6)),
  };
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  MT = {
    boards: M('timber', '#9a6a40', { map: TX.boards }), tar: M('tar', '#7a6048', { map: TX.clap }), tarDark: M('tar', '#5a4634', { map: TX.clap }),
    zinc: M('zinc', '#8ca0c0', { map: TX.zinc, side: THREE.DoubleSide, phong: true, shininess: 60, specular: 0x6070a0 }), zincIn: M('zinc', '#788c90', { map: TX.zinc, side: THREE.DoubleSide }),
    brick: M('brick', '#c08a5a', { map: TX.brick }), iron: M('iron', '#8a90a6', { map: TX.rivet, phong: true, shininess: 50, specular: 0x4050a0 }), ironDark: M('iron', '#5a5a66', { map: TX.iron }),
    rust: M('rust', '#a86a3c', { map: TX.iron }), timber: M('timber', '#b8875a', { map: TX.grain }), timberD: M('timber', '#8a5c34', { map: TX.grain }),
    stone: M('stone', '#a0a0a8', { map: TX.ashlar }), stoneTop: M('stone', '#b8b8bc', { map: TX.ashlar }), yard: M('stone', '#7e8094', { map: TX.gravel }),
    belt: M('belt', '#4a4a54', { map: TX.cleat }), beltSide: M('belt', '#34343c'),
    ore: M('ore', '#e0a058', { map: TX.rubble, emissive: '#7a3c0c' }), waste: M('waste', '#8a8078', { map: TX.rubble }), heap: M('waste', '#8a7c8c', { map: TX.rubble, side: THREE.DoubleSide }),
    paint: M('paint', '#c04040'),
    lamp: M('lamp', '#ff5a48', { emissive: '#ff3a2a' }), glowWin: M('glow', '#ffc060', { map: TX.pane, flat: '#ffc060', emissive: '#c07018' }),
    token: M('glow', '#ffc468', { emissive: '#b8681a' }), holeFloor: M('glow', '#fff0b0', { emissive: '#ffe8a0' }), holeRim: M('glow', '#fff4c8', { emissive: '#fff0b0' }), hazard: M('glow', '#e8b040', { map: TX.hazard }), rivet: M('iron', '#8a94a8', { map: TX.rivet }), plate: M('iron', '#6e7488', { map: TX.plate }),
    brass: M('brass', '#c89838', { phong: true, shininess: 90, specular: 0xffe0a0 }), cloth: M('cloth', '#7a4aa8', { map: TX.weave, side: THREE.DoubleSide }),
    glass: M('glass', '#78b8d8', { phong: true, shininess: 160, specular: 0xffffff, map: TX.pane, emissive: '#10304a' }), enamelW: M('enamel', '#e8ecf4', { phong: true, shininess: 100, specular: 0xffffff }),
    neon: M('neon', '#40e8f4', { emissive: '#20c8e0' }), marble: M('marble', '#d4d4e0', { map: TX.vein, phong: true, shininess: 120, specular: 0xffffff }),
    wet: M('wet', '#4a5c94', { phong: true, shininess: 140, specular: 0xffffff }), gravel: M('stone', '#7a7a90', { map: TX.gravel }),
    slope: M('slope', '#78a070', { map: TX.slope, side: THREE.DoubleSide }), rock: M('rock', '#8a98b0', { map: TX.slope, side: THREE.DoubleSide }), snow: M('snow', '#f0f4ff', { side: THREE.DoubleSide }), tree: M('tree', '#2a7040'),
    water: K.water(B('water'), '#4a88c0', { shine: 90, dark: 0.7 }), foam: M('foam', '#e8f4fa'),
  };
  MT.water.map.repeat.set(120, 14);
}
const bx = (G, x0, x1, y0, y1, z0, z1, m, uv = 1) => G.add(box(x0, x1, y0, y1, z0, z1, m, { uv: [uv, uv] }));
const bar = (G, a, b, w, h, m) => { // an oriented box of section w x h from scene point a to b
  const A0 = V(...a), B0 = V(...b), d = B0.clone().sub(A0), me = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d.length()), m));
  me.position.copy(A0).addScaledVector(d, 0.5); me.lookAt(B0); G.add(me); return me;
};
const cyl = (G, a, b, r, m, segs = 10) => {
  const A0 = V(...a), B0 = V(...b), d = B0.clone().sub(A0), g = new THREE.CylinderGeometry(r, r, d.length(), segs), me = K.shadowed(new THREE.Mesh(g, m));
  me.position.copy(A0).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); G.add(me); return me;
};
// ---- the site -------------------------------------------------------------------------------------------------------------------
const QZ = 16, RIVER_Y = -1.4, RIVER_Z1 = 40;
const HEAP = { x: 27, z: -36, r: 25, h: 11 };
function terrainH(x, z) {
  const n = (a, b, p) => tn(a, b, p);
  if (z >= QZ && z <= RIVER_Z1) { const t = clamp01((z - QZ) / 3); return RIVER_Y * sstep(0, 1, t) * (z > RIVER_Z1 - 3 ? (RIVER_Z1 - z) / 3 : 1) + (z > RIVER_Z1 - 3 ? (1 - (RIVER_Z1 - z) / 3) * 0.3 : 0); }
  if (z > RIVER_Z1) { const d = z - RIVER_Z1; return Math.min(0.3 + d * 0.22, 12 + d * 0.04) + n(x / 40, z / 40, 8) * 7 * Math.min(1, d / 40) + Math.abs(Math.sin(x / 55 + 1.2)) * Math.min(d * 0.1, 7); }
  if (z < -11) { const d = -11 - z; return Math.min(d * 0.62, 21 + d * 0.07) + n(x / 30, z / 30, 8) * 5 * Math.min(1, d / 25); }
  return 0;
}
const heapH = (x, z) => { // a fan of rubble: steep and short against the slope, long downhill, with benches and gullies on its flanks
  const dz = z - HEAP.z, r = Math.hypot((x - HEAP.x) * 0.9, dz * (dz > 0 ? 0.9 : 1.1)) / HEAP.r; if (r >= 1) return 0;
  const a = Math.atan2(dz, x - HEAP.x), gul = 0.94 + 0.06 * Math.sin(a * 11 + n01(x / 20, z / 20, 5) * 8);
  let h = Math.min(HEAP.h * Math.pow(1 - r, 1.2) * 1.5, HEAP.h * 0.92) * gul + n01(x / 5, z / 5, 9) * 1.2 * (1 - r);
  return Math.max(0, h + 0.28 * Math.sin(h * 2.6) * Math.min(1, h / 3));
};
const groundH = (x, z) => terrainH(x, z) + heapH(x, z) * (z < -11 ? 1 : 0);
function buildTerrain(G) {
  const rng = K.rng(11), X0 = -260, X1 = 260;
  for (const [z0, z1, st] of [[QZ + 20, 260, 8], [-190, -3, 8]]) {
    const pos = [], idx = [], snowIdx = [], rockIdx = [];
    const nx = Math.round((X1 - X0) / st), nz = Math.round((z1 - z0) / st);
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = X0 + i * st, z = z0 + j * st; const p = V(x, terrainH(x, z), z); pos.push(p.x, p.y, p.z); }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
      const hm = (pos[a * 3 + 1] + pos[b * 3 + 1] + pos[c * 3 + 1] + pos[d * 3 + 1]) / 4;
      (hm > 46 ? snowIdx : hm > 26 ? rockIdx : idx).push(a, b, c, b, d, c);
    }
    const mk = (ix, m, off) => { if (!ix.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos.map((v, k) => (k % 3 === 1 ? v + off : v)), 3)); g.setIndex(ix); g.computeVertexNormals(); const me = new THREE.Mesh(g, m); me.receiveShadow = true; G.add(me); };
    const flip = (ix) => { const o = []; for (let k = 0; k < ix.length; k += 3) o.push(ix[k], ix[k + 2], ix[k + 1]); return o; };
    mk(flip(idx), MT.slope, 0); mk(flip(rockIdx), MT.rock, 0.05); mk(flip(snowIdx), MT.snow, 0.1);
  }
  // the tailings heap: a fine grid over the slope, an angle-of-repose fan of dark rubble with a buried skirt
  {
    const st = 1.4, x0 = HEAP.x - HEAP.r - 2, x1 = HEAP.x + HEAP.r + 2, z0 = HEAP.z - HEAP.r * 1.3, z1 = Math.min(-12, HEAP.z + HEAP.r * 1.2);
    const nx = Math.round((x1 - x0) / st), nz = Math.round((z1 - z0) / st), pos = [], idx = [];
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const x = x0 + i * st, z = z0 + j * st, r = Math.hypot((x - HEAP.x) * 0.95, (z - HEAP.z) * 0.8) / HEAP.r;
      const y = terrainH(x, z) + 0.18 + heapH(x, z) - 1.6 * sstep(0.8, 1, r) + n01(x / 1.6, z / 1.6, 20) * 0.3 * (1 - r);
      const p = V(x, y, z); pos.push(p.x, p.y, p.z);
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); worldUVHeap(g);
    const me = new THREE.Mesh(g, MT.heap); me.receiveShadow = true; me.castShadow = true; G.add(me);
  }
  const tg = new THREE.ConeGeometry(1, 1, 5, 1); tg.translate(0, 0.5, 0);
  const spots = [];
  for (let k = 0; k < 520; k++) {
    const x = (rng() - 0.5) * 340, back = k % 5 === 0, z = back ? -12 - rng() * 70 : RIVER_Z1 + 4 + rng() * 120;
    const y = terrainH(x, z); if (y > 24 || y < 0.1) continue;
    if (z > RIVER_Z1 && z < RIVER_Z1 + 30 && Math.abs(x) < 40) continue;
    if (z < -8 && x > HEAP.x - HEAP.r - 6 && x < HEAP.x + HEAP.r + 6 && z > HEAP.z - HEAP.r - 6) continue;
    spots.push([x, y, z, 2.4 + rng() * 3.4]);
  }
  const trees = new THREE.InstancedMesh(tg, MT.tree, spots.length), m4 = new THREE.Matrix4();
  spots.forEach(([x, y, z, s], i) => { m4.compose(V(x, y - 0.2, z), new THREE.Quaternion(), new THREE.Vector3(s * 0.45, s * 1.5, s * 0.45)); trees.setMatrixAt(i, m4); });
  G.add(trees);
  for (const [x, z, r, h] of [[-120, 230, 90, 88], [20, 260, 120, 104], [150, 240, 90, 80], [-250, 160, 80, 70], [250, 150, 80, 66], [-60, -170, 100, 90], [90, -190, 110, 95]]) {
    const c = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(r, h, 7, 1), MT.rock)); c.position.copy(V(x, h / 2 - 2, z)); G.add(c);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.34, h * 0.34, 7, 1), MT.snow); cap.position.copy(V(x, h * 0.83 - 2, z)); G.add(cap);
  }
}
function worldUVHeap(g) { // world-mapped uvs on the heap grid (top-down), 3 m a repeat
  const p = g.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / 3; uv[i * 2 + 1] = -p.getZ(i) / 3 + p.getY(i) / 6; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
// ---- the sorting house ---------------------------------------------------------------------------------------------------------
// frame: x -7..7 (screen right is -x from the bank), z -2..10 (front, open, towards the river), gallery floor y 4.3, eaves 11, ridge 13.8
const HX = [-7, 7], HZ = [-2, 10], GY = 4.3, EAVE = 11, RIDGE = 13.8, BZ = 7.0, BY = 5.5, RZ = 3.2, RY = 3.1;
const BIN_X = [-10.5, -14.8, -19.1], BELT_X = [7.0, -21];
// Z4: the bright hole in the gallery floor beside the belt where the diverter throws the waste (the blade turns it toward the gallery side); its floor glows
const HOLE = { x0: -4.2, x1: 0.6, z0: 7.9, z1: 9.6, floor: 2.0 };
function buildHouse(G, anim) {
  const [XL, XR] = HX, [ZB, ZF] = HZ;
  // plinth: ashlar back wall and a floor of boards; open piers and a lintel along the front
  bx(G, XL, XR, 0, GY, ZB - 0.5, ZB, MT.stone, 1.2);
  G.add(poly([[XL, 0.01, ZB], [XR, 0.01, ZB], [XR, 0.01, ZF], [XL, 0.01, ZF]], MT.yard, { uv: [3, 3], face: [0, 1, 0] }));
  for (const [a, b, c, d] of [[XL, HOLE.x0, ZB, ZF], [HOLE.x1, XR, ZB, ZF], [HOLE.x0, HOLE.x1, ZB, HOLE.z0], [HOLE.x0, HOLE.x1, HOLE.z1, ZF]])
    G.add(poly([[a, GY, c], [b, GY, c], [b, GY, d], [a, GY, d]], MT.boards, { uvFn: (p) => [p[2] / 2.4, p[0] / 1.6], face: [0, 1, 0] }));
  bx(G, XL, XR, GY - 0.7, GY, ZF - 0.1, ZF + 0.1, MT.stoneTop, 1.2);
  for (let x = XL; x <= XR + 0.01; x += 3.5) bx(G, x - 0.45, x + 0.45, 0, GY - 0.7, ZF - 0.45, ZF + 0.45, MT.stone, 1.2);
  for (let x = XL + 1.75; x < XR; x += 3.5) bx(G, x - 0.3, x + 0.3, 0, GY - 0.7, 1.4, 2.0, MT.stone, 1.2);
  // the ends: timber clad, the left with the waste belt's doorway, the right with the ore belt's
  const end = (x, sgn, holes) => {
    const x0 = sgn > 0 ? x : x - 0.4, x1 = x0 + 0.4;
    bx(G, x0, x1, GY, EAVE, ZB, ZF, MT.tar, 0.6);
    bx(G, x0, x1, 0, GY, ZB, ZF, MT.stone, 1.2);
    for (const [y0, y1, z0, z1] of holes) { /* holes are drawn as dark frames only; the belts pass in front of them */ bx(G, x0 - 0.02, x1 + 0.02, y0 - 0.15, y0, z0 - 0.2, z1 + 0.2, MT.ironDark, 0.5); bx(G, x0 - 0.02, x1 + 0.02, y1, y1 + 0.2, z0 - 0.2, z1 + 0.2, MT.ironDark, 0.5); }
    G.add(poly([[x0, EAVE, ZB], [x0, EAVE, ZF], [x0, RIDGE, (ZB + ZF) / 2 + 0.0]], MT.tar, { uv: [0.6, 0.6], face: [sgn > 0 ? 1 : -1, 0, 0] }));
    G.add(poly([[x1, EAVE, ZB], [x1, EAVE, ZF], [x1, RIDGE, (ZB + ZF) / 2]], MT.tar, { uv: [0.6, 0.6], face: [sgn > 0 ? -1 : 1, 0, 0] }));
  };
  // timber walls are solid so they read from outside; the openings are black frames on the walls
  end(XR - 0.4, 1, [[1.9, 3.9, 2.0, 4.4]]);
  end(XL, -1, [[4.4, 8.6, 6.0, 8.0]]);
  // Z4: the belt's doorway at the far end is a bright opening (light beyond it), the end of the view down the belt
  bx(G, XL, XL + 0.04, 4.4, 8.6, 6.0, 8.0, MT.holeFloor, 0.5);
  bx(G, XL, XR, GY, EAVE + 0.2, ZB - 0.5, ZB, MT.tar, 0.6);
  G.add(poly([[XL, EAVE, ZB - 0.5], [XR, EAVE, ZB - 0.5], [XR, RIDGE, (ZB + ZF) / 2], [XL, RIDGE, (ZB + ZF) / 2]], MT.tar, { uv: [0.6, 0.6], face: [0, 0.4, -1] }));
  // front: iron columns up to the eave beam, a rail along the gallery, truss on each column, the open bay between
  for (let x = XL + 0.3; x <= XR; x += 3.5) { bx(G, x - 0.22, x + 0.22, GY, EAVE, ZF - 0.3, ZF + 0.1, MT.iron, 0.5); bx(G, x - 0.35, x + 0.35, GY, GY + 0.3, ZF - 0.4, ZF + 0.2, MT.ironDark, 0.5); }
  bx(G, XL, XR, EAVE - 0.7, EAVE, ZF - 0.3, ZF + 0.15, MT.iron, 0.6);
  bx(G, XL, XR, GY + 1.0, GY + 1.08, ZF - 0.05, ZF + 0.02, MT.ironDark, 0.6); bx(G, XL, XR, GY + 0.45, GY + 0.5, ZF - 0.05, ZF + 0.02, MT.ironDark, 0.6);
  for (let x = XL + 0.3; x <= XR; x += 3.5) {
    bar(G, [x, EAVE, ZF - 0.1], [x, RIDGE - 0.5, (ZB + ZF) / 2], 0.26, 0.26, MT.iron); bar(G, [x, EAVE, ZB - 0.2], [x, RIDGE - 0.5, (ZB + ZF) / 2], 0.26, 0.26, MT.iron);
    bx(G, x - 0.12, x + 0.12, EAVE - 1.6, EAVE - 1.4, ZB - 0.4, ZF + 0.1, MT.ironDark, 0.5);
    bar(G, [x, EAVE - 1.5, 1.0], [x, RIDGE - 0.7, (ZB + ZF) / 2], 0.14, 0.14, MT.ironDark); bar(G, [x, EAVE - 1.5, 7.0], [x, RIDGE - 0.7, (ZB + ZF) / 2], 0.14, 0.14, MT.ironDark);
  }
  // the roof: corrugated zinc, front slope with an overhang, a ridge vent
  const sl = (zE, y0, face) => G.add(poly([[XL - 0.7, y0, zE], [XR + 0.7, y0, zE], [XR + 0.7, RIDGE, (ZB + ZF) / 2], [XL - 0.7, RIDGE, (ZB + ZF) / 2]], MT.zinc, { uv: [0.5, 0.5], face }));
  const ov = 1.3, ovy = ov * (RIDGE - EAVE) / ((ZF - ZB) / 2);
  sl(ZF + ov, EAVE - ovy, [0, 0.45, 1]); sl(ZB - 0.5 - ov, EAVE - ovy, [0, 0.45, -1]);
  bx(G, XL - 0.7, XR + 0.7, RIDGE, RIDGE + 0.5, (ZB + ZF) / 2 - 0.4, (ZB + ZF) / 2 + 0.4, MT.zincIn, 0.5);
  // the picking belt: a belt along the gallery out past the right end to the bins; stands, rollers, hood rails
  const bl = BELT_X;
  bx(G, bl[1], bl[0], BY - 0.12, BY, BZ - 0.62, BZ + 0.62, MT.beltSide, 0.5);
  const top = poly([[bl[0], BY + 0.003, BZ - 0.58], [bl[1], BY + 0.003, BZ - 0.58], [bl[1], BY + 0.003, BZ + 0.58], [bl[0], BY + 0.003, BZ + 0.58]], MT.belt, { uvFn: (p) => [p[0] / 3.0, p[2] / 1.2], face: [0, 1, 0] }); G.add(top);
  bx(G, bl[1], bl[0], BY, BY + 0.22, BZ - 0.66, BZ - 0.58, MT.ironDark, 0.5); bx(G, bl[1], bl[0], BY, BY + 0.22, BZ + 0.58, BZ + 0.66, MT.ironDark, 0.5);
  for (let x = bl[0] - 0.5; x > bl[1]; x -= 2.2) { bx(G, x - 0.08, x + 0.08, x > XL ? GY : BY - 3.3, BY - 0.12, BZ - 0.6, BZ - 0.5, MT.ironDark, 0.4); bx(G, x - 0.08, x + 0.08, x > XL ? GY : BY - 3.3, BY - 0.12, BZ + 0.5, BZ + 0.6, MT.ironDark, 0.4); bx(G, x - 0.4, x + 0.4, BY - 0.3, BY - 0.12, BZ - 0.7, BZ + 0.7, MT.iron, 0.5); }
  for (const x of [bl[0] + 0.15, bl[1] - 0.15]) { const d = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.3, 12), MT.iron)); d.rotation.x = Math.PI / 2; d.position.copy(V(x, BY - 0.2, BZ)); G.add(d); }
  // pickers' hoods: little angled iron screens each side of the belt in the house, the diverter blade across it
  for (let x = 4.6; x > -5.2; x -= 1.9) if (x > 1.0 || x < -4.4) bar(G, [x, BY + 0.22, BZ + 0.66], [x - 0.5, BY + 1.0, BZ + 1.25], 0.8, 0.05, MT.iron);
  const DX = -1.5;
  bar(G, [DX + 0.55, BY + 0.05, BZ - 0.56], [DX - 0.55, BY + 0.05, BZ + 0.6], 0.06, 0.5, MT.rust);    // the diverter blade, angled across the belt
  bx(G, DX + 0.5, DX + 0.8, BY - 0.1, BY + 1.2, BZ - 0.9, BZ - 0.7, MT.iron, 0.5);
  bar(G, [DX + 0.65, BY + 1.1, BZ - 0.8], [DX - 0.2, BY + 0.25, BZ - 0.2], 0.1, 0.1, MT.ironDark);
  const lamp = K.shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), MT.paint)); lamp.position.copy(V(DX + 0.65, BY + 1.35, BZ - 0.8)); lamp.material = MT.lamp; G.add(lamp);
  // the chute: through the gallery floor to the return belt; the return belt under the floor and out of the left end
  // Z4: no chute plates: the waste is thrown off the belt into the bright hole in the floor and carried away below
  { const { x0, x1, z0, z1, floor } = HOLE, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const wall = (a, b) => G.add(poly([[a[0], GY, a[1]], [b[0], GY, b[1]], [b[0], floor, b[1]], [a[0], floor, a[1]]], MT.holeFloor, { uv: [2, 2], face: [cx - (a[0] + b[0]) / 2, 0, cz - (a[1] + b[1]) / 2] }));
    wall([x0, z0], [x1, z0]); wall([x1, z0], [x1, z1]); wall([x1, z1], [x0, z1]); wall([x0, z1], [x0, z0]);
    G.add(poly([[x0, floor, z0], [x1, floor, z0], [x1, floor, z1], [x0, floor, z1]], MT.holeFloor, { uv: [2, 2], face: [0, 1, 0] }));
    for (const [a, b, c, d] of [[x0 - 0.02, x1 + 0.02, z0 - 0.12, z0 + 0.02], [x0 - 0.02, x1 + 0.02, z1 - 0.02, z1 + 0.12], [x0 - 0.12, x0 + 0.02, z0, z1], [x1 - 0.02, x1 + 0.12, z0, z1]]) bx(G, a, b, GY, GY + 0.05, c, d, MT.holeRim, 0.5);
    const up = new THREE.PointLight(0xffe0a0, 120, 16, 2); up.position.copy(V(cx, floor + 1.4, cz)); G.add(up);
  }
  bx(G, DX - 1.0, 9.0, RY - 0.1, RY + 0.02, RZ - 0.55, RZ + 0.55, MT.beltSide, 0.5);
  G.add(poly([[DX - 1.0, RY + 0.03, RZ - 0.5], [9.0, RY + 0.03, RZ - 0.5], [9.0, RY + 0.03, RZ + 0.5], [DX - 1.0, RY + 0.03, RZ + 0.5]], MT.belt, { uvFn: (p) => [p[0] / 3.0, p[2] / 1.2], face: [0, 1, 0] }));
  for (let x = DX - 0.5; x < 9; x += 2.5) { bx(G, x - 0.07, x + 0.07, 0, RY - 0.1, RZ - 0.55, RZ - 0.45, MT.ironDark, 0.4); bx(G, x - 0.07, x + 0.07, 0, RY - 0.1, RZ + 0.45, RZ + 0.55, MT.ironDark, 0.4); }
  // the raw-ore hopper at the belt's start, at the back wall, and its lumps
  bx(G, 5.2, 7.0, BY + 1.2, BY + 2.5, BZ - 0.9, BZ + 0.9, MT.timberD, 0.6); bar(G, [5.2, BY + 1.2, BZ], [6.0, BY + 0.1, BZ], 0.8, 0.5, MT.timberD);
  bar(G, [6.0, BY + 2.5, ZB + 0.4], [6.1, BY + 1.6, BZ - 0.3], 1.4, 0.1, MT.ironDark);
  anim.push((t) => { top.material.map.offset.set(-(t * 0.5) % 1, 0); });
}
// ---- the bins: three timber bins under the belt's end, ore mounded in each; a track and a wagon in front -------------------
function buildBins(G) {
  for (const cx of BIN_X) {
    const x0 = cx - 1.8, x1 = cx + 1.8, z0 = 4.8, z1 = 9.2;
    for (const [a, b, c, d] of [[x0, x1, z0, z0 + 0.25], [x0, x1, z1 - 0.25, z1], [x0, x0 + 0.25, z0, z1], [x1 - 0.25, x1, z0, z1]]) bx(G, a, b, 1.1, 3.9, c, d, MT.timber, 0.6);
    for (const y of [1.6, 2.8]) for (const [a, b, c, d] of [[x0 - 0.05, x1 + 0.05, z0 - 0.05, z0 + 0.3], [x0 - 0.05, x1 + 0.05, z1 - 0.3, z1 + 0.05]]) bx(G, a, b, y, y + 0.12, c, d, MT.ironDark, 0.5);
    for (const x of [x0, x1 - 0.3]) for (const z of [z0, z1 - 0.3]) bx(G, x, x + 0.3, 0, 1.1, z, z + 0.3, MT.stone, 1.2);
    bx(G, x0 + 0.25, x1 - 0.25, 0.9, 1.1, z0 + 0.25, z1 - 0.25, MT.timberD, 0.6);
    const mound = K.shadowed(new THREE.Mesh(new THREE.SphereGeometry(1, 9, 6, 0, Math.PI * 2, 0, Math.PI / 2), MT.ore)); mound.scale.set(1.55, 0.7, 1.7); mound.position.copy(V(cx, 3.5, 7.0)); G.add(mound);
    bx(G, cx - 0.35, cx + 0.35, 0.2, 0.9, z0 - 0.5, z0, MT.ironDark, 0.5);   // the loading spout
  }
  // a siding in front of the bins with an ore wagon under the first spout
  for (const z of [11.0, 12.4]) bx(G, -26, 14, 0, 0.12, z - 0.06, z + 0.06, MT.ironDark, 0.3);
  for (let x = -26; x < 14; x += 1.1) bx(G, x - 0.1, x + 0.1, 0, 0.06, 10.6, 12.8, MT.timberD, 0.4);
  const wx = BIN_X[0] - 0.5;
  bx(G, wx - 2.2, wx + 2.2, 0.8, 2.1, 10.5, 12.9, MT.timberD, 0.6); bx(G, wx - 2.3, wx + 2.3, 2.1, 2.22, 10.4, 13.0, MT.ironDark, 0.5);
  for (const x of [wx - 1.4, wx + 1.4]) for (const z of [10.9, 12.5]) { const w = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 10), MT.ironDark)); w.rotation.x = Math.PI / 2; w.position.copy(V(x, 0.5, z)); G.add(w); }
  const heap = K.shadowed(new THREE.Mesh(new THREE.SphereGeometry(1, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), MT.ore)); heap.scale.set(1.9, 0.45, 1.0); heap.position.copy(V(wx, 2.1, 11.7)); G.add(heap);
}
// ---- the trestle: an iron lattice carrying the return belt up the slope to the heap's crest ---------------------------------------
const TS = [9.0, RY, RZ];
let TT = null;
function buildTrestle(G) {
  const tx = HEAP.x - 4, tz = HEAP.z + 8, ty = groundH(tx, tz) + 2.6;
  TT = [tx, ty, tz];
  const dx = TT[0] - TS[0], dz = TT[2] - TS[2], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, px = -uz, pz = ux;
  const at = (u) => [TS[0] + dx * u, TS[1] + (TT[1] - TS[1]) * u, TS[2] + dz * u];
  bar(G, TS, TT, 1.9, 0.5, MT.beltSide);
  bar(G, [TS[0] + px * 0.78, TS[1] + 0.2, TS[2] + pz * 0.78], [TT[0] + px * 0.78, TT[1] + 0.2, TT[2] + pz * 0.78], 0.16, 0.6, MT.iron);
  bar(G, [TS[0] - px * 0.78, TS[1] + 0.2, TS[2] - pz * 0.78], [TT[0] - px * 0.78, TT[1] + 0.2, TT[2] - pz * 0.78], 0.16, 0.6, MT.iron);
  const n = Math.round(L / 3.8);
  for (let k = 1; k <= n; k++) {
    const u = k / (n + 0.4) , [x, y, z] = at(u), g = groundH(x, z) - 0.4, hh = y - 0.35 - g; if (hh < 0.4) continue;
    const a = [x + px * 1.05, g, z + pz * 1.05], b = [x - px * 1.05, g, z - pz * 1.05];
    for (const [s, e] of [[a, [a[0], y - 0.3, a[2]]], [b, [b[0], y - 0.3, b[2]]]]) bar(G, [s[0], s[1], s[2]], e, 0.34, 0.34, MT.iron);
    bar(G, [a[0], y - 0.3, a[2]], [b[0], y - 0.3, b[2]], 0.2, 0.2, MT.ironDark);
    bar(G, [a[0], g + 0.2, a[2]], [b[0], y - 0.5, b[2]], 0.09, 0.09, MT.ironDark); bar(G, [b[0], g + 0.2, b[2]], [a[0], y - 0.5, a[2]], 0.09, 0.09, MT.ironDark);
    bx(G, x + px * 1.1 - 0.35, x + px * 1.1 + 0.35, g - 0.1, g + 0.2, z + pz * 1.1 - 0.35, z + pz * 1.1 + 0.35, MT.stone, 1.2); bx(G, x - px * 1.1 - 0.35, x - px * 1.1 + 0.35, g - 0.1, g + 0.2, z - pz * 1.1 - 0.35, z - pz * 1.1 + 0.35, MT.stone, 1.2);
  }
  // the head: a small platform and a hood where the belt turns over
  bx(G, TT[0] - 1.3, TT[0] + 1.3, TT[1] - 0.4, TT[1] + 0.05, TT[2] - 1.3, TT[2] + 1.3, MT.ironDark, 0.5);
  bar(G, [TT[0], TT[1] - 0.4, TT[2]], [TT[0], groundH(TT[0], TT[2]) - 0.5, TT[2]], 0.5, 0.5, MT.iron);
  bar(G, [TT[0] + 0.1, TT[1] + 0.2, TT[2]], [TT[0] + 0.1, TT[1] + 1.5, TT[2]], 0.12, 0.12, MT.iron);
  return { at, L, ux, uz };
}
// ---- the stack, the lumps, the whole loop ----------------------------------------------------------------------------------------
function buildStack(G) {
  const c = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.3, 20, 10), MT.brick)); c.position.copy(V(-3.0, 10, -5.6)); G.add(c);
  for (const y of [5, 12, 18.5]) { const r = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.1 - y * 0.02, 1.1 - y * 0.02, 0.2, 10), MT.ironDark)); r.position.copy(V(-3.0, y + 1, -5.6)); G.add(r); }
  const cap = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.8, 0.6, 10), MT.stoneTop)); cap.position.copy(V(-3.0, 20.2, -5.6)); G.add(cap);
  bx(G, -4.4, -1.6, 0, 6, -7.2, -4.0, MT.brick, 0.48);
}
function path(pts) { // a polyline with cumulative lengths; at(s) gives the position
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
  return { len: cum[cum.length - 1], at(s) { let i = 1; while (i < pts.length - 1 && s > cum[i]) i++; const u = clamp01((s - cum[i - 1]) / (cum[i] - cum[i - 1])); return pts[i - 1].map((v, k) => v + (pts[i][k] - v) * u); } };
}
function buildLumps(G, anim, tr) {
  const DX = -1.5, SPEED = 1.5, IV = 0.75;
  const gA = new THREE.IcosahedronGeometry(1, 0);
  const ore = [], waste = [];
  // waste: belt to the diverter, the chute, the return belt, the trestle, then the fall onto the heap
  const wp = path([[DX - 0.9, RY + 0.25, RZ], [TS[0], RY + 0.25, RZ], ...[0.25, 0.5, 0.75, 1].map((u) => { const p = tr.at(u); return [p[0], p[1] + 0.3, p[2]]; }), [TT[0] + 0.5, groundH(TT[0] + 0.5, TT[2]) + 0.3, TT[2]]]);
  const bins = BIN_X.map((x) => path([[6.2, BY + 0.2, BZ], [x, BY + 0.2, BZ], [x, 3.7, BZ]]));
  const TW = wp.len / SPEED + 0.4, TO = (BIN_X[2] - 6.2) / -SPEED * 1 + 1.2;
  const nW = Math.ceil(TW / IV), nO = Math.ceil((Math.abs(BIN_X[2] - 6.2) / SPEED + 1.2) / IV);
  // Z4: the waste thrown off at the diverter falls into the hole and is gone into its light
  const nF = 6, IF = 1.1, fT = Math.sqrt(2 * (BY + 0.2 - HOLE.floor) / 9.8), mF = new THREE.InstancedMesh(gA, MT.waste, nF); mF.frustumCulled = false; mF.castShadow = true; G.add(mF);
  const mW = new THREE.InstancedMesh(gA, MT.waste, nW), mO = new THREE.InstancedMesh(gA, MT.ore, nO);
  for (const m of [mW, mO]) { m.frustumCulled = false; m.castShadow = true; m.receiveShadow = false; G.add(m); }
  const o = new THREE.Object3D(), TWc = nW * IV, TOc = nO * IV;
  anim.push((t) => {
    for (let k = 0; k < nW; k++) {
      const a = (((t - k * IV) % TWc) + TWc) % TWc * SPEED, s = 0.2 + h2(k, 1) * 0.12, done = a >= wp.len;
      const p = wp.at(Math.min(a, wp.len)); o.position.set(p[0] + (h2(k, 2) - 0.5) * 0.3, p[1], -(p[2] + (h2(k, 3) - 0.5) * 0.3)); o.scale.setScalar(done ? 0.0001 : s); o.rotation.set(a * 0.3 + k, k * 2, a * 0.2); o.updateMatrix(); mW.setMatrixAt(k, o.matrix);
    }
    for (let k = 0; k < nO; k++) {
      const b = k % 3, pp = bins[b], a = (((t - k * IV - 0.37) % TOc) + TOc) % TOc * SPEED, s = 0.24 + h2(k, 4) * 0.14, done = a >= pp.len;
      const p = pp.at(Math.min(a, pp.len)); o.position.set(p[0] + (h2(k, 5) - 0.5) * 0.3, p[1], -(p[2] + (h2(k, 6) - 0.5) * 0.3)); o.scale.setScalar(done ? 0.0001 : s); o.rotation.set(k, a * 0.2, k * 3); o.updateMatrix(); mO.setMatrixAt(k, o.matrix);
    }
    const onB = (6.2 - DX) / SPEED, cyF = onB + fT + 0.3, TF = nF * IF * Math.ceil(cyF / (nF * IF));
    for (let k = 0; k < nF; k++) {
      const a = (((t - k * IF - 0.2) % TF) + TF) % TF, sF = 0.3 + h2(k, 41) * 0.14; let x, y, z = BZ + (h2(k, 43) - 0.5) * 0.3, sc = sF;
      if (a < onB) { x = 6.2 - a * SPEED; y = BY + 0.2 + sF * 0.4; }
      else if (a < onB + fT) { const f = a - onB; x = DX - 0.3 * f - 0.2; z = BZ + 1.8 * f / fT; y = BY + 0.2 - 4.9 * f * f; }
      else { sc = 0.0001; x = DX; y = HOLE.floor; }
      o.position.set(x, y, -z); o.scale.setScalar(sc); o.rotation.set(t * 2 + k, k * 2, t * 1.3); o.updateMatrix(); mF.setMatrixAt(k, o.matrix);
    }
    mF.instanceMatrix.needsUpdate = true; mW.instanceMatrix.needsUpdate = true; mO.instanceMatrix.needsUpdate = true;
  });
}

// ---- Y: the dusk fittings: red signal lamps, lit clerestory, glowing token strips, wet yard, crates, mast ---------------------------------
const redLight = (G, x, y, z, i = 30, d = 20) => { const l = new THREE.PointLight(0xff3a24, i, d, 2); l.position.copy(V(x, y, z)); G.add(l); return l; };
const warmLight = (G, x, y, z, i = 26, d = 18) => { const l = new THREE.PointLight(0xffb868, i, d, 2); l.position.copy(V(x, y, z)); G.add(l); return l; };
const lampBall = (G, x, y, z, r = 0.22, m = MT.lamp) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), m); b.position.copy(V(x, y, z)); G.add(b); return b; };
function puddle(G, x, z, rx, rz) { const g = new THREE.CircleGeometry(1, 16); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, MT.wet); m.scale.set(rx, 1, rz); m.position.copy(V(x, 0.03, z)); G.add(m); }
function buildExtras(G, tr) {
  const [XL, XR] = HX, [ZB, ZF] = HZ;
  // the house at dusk: a lit clerestory of amber panes on the back wall above the picking belt, two hanging lamps over the gallery
  for (let x = XL + 1.2; x < XR - 0.6; x += 2.4) { bx(G, x - 0.7, x + 0.7, 7.6, 9.6, ZB + 0.02, ZB + 0.08, MT.glowWin, 1); bx(G, x - 0.8, x + 0.8, 9.6, 9.75, ZB, ZB + 0.12, MT.ironDark, 0.5); bx(G, x - 0.8, x + 0.8, 7.45, 7.6, ZB, ZB + 0.12, MT.ironDark, 0.5); }
  for (const x of [-4.2, 1.6, 5.2]) { bx(G, x - 0.02, x + 0.02, 9.6, EAVE - 0.2, 6.9, 7.0, MT.ironDark, 0.3); lampBall(G, x, 9.5, 6.95, 0.28, MT.glowWin); }
  warmLight(G, -3.5, 8.6, 6.4, 40, 22); warmLight(G, 3.0, 8.6, 6.4, 40, 22);
  // the end-wall windows (left) and a roof-ridge row of red lamps
  bx(G, XL - 0.43, XL - 0.38, GY + 3.4, GY + 5.2, 3.2, 4.6, MT.glowWin, 1);
  for (let x = XL; x <= XR; x += 3.5) { bx(G, x - 0.03, x + 0.03, RIDGE + 0.5, RIDGE + 1.0, 4.1, 4.17, MT.ironDark, 0.3); lampBall(G, x, RIDGE + 1.1, 4.1, 0.16); }
  // the diverter's red lamp lights the belt; the stack's aviation lamp
  redLight(G, -0.85, BY + 1.4, BZ - 0.8, 22, 12);
  lampBall(G, -3.0, 21.0, -5.6, 0.3); redLight(G, -3.0, 21.0, -5.6, 90, 40);
  // the belt's token strips: amber inlay along both edges, riding with the ore (the keep/discard decision as a stream of tokens)
  for (const z of [BZ - 0.5, BZ + 0.5]) bx(G, BELT_X[1], BELT_X[0], BY + 0.01, BY + 0.05, z - 0.04, z + 0.04, MT.token, 0.5);
  for (let x = 6.4; x > -21; x -= 1.5) bx(G, x - 0.08, x + 0.08, BY + 0.01, BY + 0.06, BZ - 0.12, BZ + 0.12, MT.token, 0.3);
  for (const bxc of BIN_X) bx(G, bxc - 1.5, bxc + 1.5, 3.95, 4.05, 4.75, 4.85, MT.token, 0.5);
  // riveted plates and hazard stripes: a plate skirt on the plinth front, hazard bands on the trestle head and the gallery lip
  bx(G, XL, XR, GY - 0.7, GY - 0.55, ZF + 0.1, ZF + 0.14, MT.hazard, 3);
  bx(G, TT[0] - 1.4, TT[0] + 1.4, TT[1] - 0.4, TT[1] - 0.25, TT[2] - 1.4, TT[2] + 1.4, MT.hazard, 2);
  for (const x of [XL - 0.4, XR + 0.4]) bx(G, x - 0.2, x + 0.2, 0, 2.6, ZF - 0.3, ZF + 0.5, MT.plate, 0.6);
  // trestle signal lamps: a red post every other bent, three of them real lights; the head beacon
  const ps = [0.18, 0.34, 0.5, 0.66, 0.82, 1.0];
  ps.forEach((u, k) => { const [x, y, z] = tr.at(u), px = -tr.uz, pz = tr.ux; bx(G, x + px * 1.25 - 0.05, x + px * 1.25 + 0.05, y, y + 1.3, z + pz * 1.25 - 0.05, z + pz * 1.25 + 0.05, MT.ironDark, 0.3); lampBall(G, x + px * 1.25, y + 1.4, z + pz * 1.25, 0.2); if (k % 2 === 0) redLight(G, x + px * 1.25, y + 1.6, z + pz * 1.25, 36, 17); });
  lampBall(G, TT[0] + 0.1, TT[1] + 1.65, TT[2], 0.32); redLight(G, TT[0] + 0.1, TT[1] + 1.8, TT[2], 70, 30);

  // ---- hero 1: the signal gantry of keep and drop (a giant enamel semaphore on the quay): two discs, one lit gold (keep), one red (drop)
  {
    const MX = -16, MZ = 15, MH = 27;
    bx(G, MX - 0.5, MX + 0.5, 0, MH, MZ - 0.5, MZ + 0.5, MT.iron, 0.6);
    bx(G, MX - 1.4, MX + 1.4, 0, 0.8, MZ - 1.4, MZ + 1.4, MT.marble, 1.5);                       // a marble footing
    for (const x of [MX - 0.9, MX + 0.9]) bar(G, [x, 0, MZ], [MX, 14, MZ], 0.22, 0.22, MT.ironDark);
    bx(G, MX - 6.7, MX + 6.7, MH - 6.2, MH - 5.8, MZ - 0.25, MZ + 0.25, MT.ironDark, 0.5);        // the crossarm
    const disc = (x, y, r, ring, core, lit) => {
      const mk = (rr, m, dz) => { const d = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(rr, rr, 0.35, 28), m)); d.rotation.x = Math.PI / 2; d.position.copy(V(x, y, MZ + dz)); G.add(d); };
      mk(r + 0.3, MT.brass, 0.0); mk(r, ring, 0.2); mk(r * 0.72, MT.enamelW, 0.3); mk(r * 0.42, core, 0.4);
      if (lit) { const t = new THREE.Mesh(new THREE.TorusGeometry(r + 0.45, 0.1, 6, 36), MT.neon); t.position.copy(V(x, y, MZ + 0.35)); G.add(t); }
    };
    disc(MX - 5.4, MH - 6.0, 3.0, MT.paint, MT.lamp, true); disc(MX + 5.4, MH - 6.0, 3.0, MT.paint, MT.token, false);
    disc(MX, MH - 1.6, 2.2, MT.enamelW, MT.glowWin, true);
    redLight(G, MX - 5.4, MH - 6, MZ + 3, 90, 36); warmLight(G, MX + 5.4, MH - 6, MZ + 3, 90, 36);
    bx(G, MX + 0.5, MX + 0.55, MH - 14, MH - 9, MZ - 1.2, MZ + 1.2, MT.cloth, 0.5);                    // a hanging banner of cloth
    bx(G, MX - 1.6, MX - 0.5, 4, 8, MZ + 0.3, MZ + 0.4, MT.glass, 1);                              // a lit screen panel (tokens) on the mast
    for (let k = 0; k < 4; k++) bx(G, MX - 1.5, MX - 1.5 + 0.2 + k * 0.22, 4.4 + k * 0.7, 4.6 + k * 0.7, MZ + 0.4, MZ + 0.46, MT.token, 0.3);
  }
  // ---- hero 2: the house's roof lantern: a long glazed clerestory in brass with neon along the ridge, the building's silhouette lit from inside
  {
    const y0 = RIDGE + 0.5, zc = (ZB + ZF) / 2;
    bx(G, XL - 0.9, XR + 0.9, y0, y0 + 0.5, zc - 1.9, zc + 1.9, MT.brass, 0.6);
    bx(G, XL - 0.6, XR + 0.6, y0 + 0.5, y0 + 3.4, zc - 1.5, zc + 1.5, MT.glass, 1.5);
    for (let x = XL - 0.6; x <= XR + 0.7; x += 2.8) bx(G, x - 0.1, x + 0.1, y0 + 0.5, y0 + 3.5, zc - 1.6, zc + 1.6, MT.brass, 0.3);
    bar(G, [XL - 0.9, y0 + 3.6, zc], [XR + 0.9, y0 + 3.6, zc], 0.3, 0.3, MT.brass);
    bx(G, XL - 0.9, XR + 0.9, y0 + 3.8, y0 + 3.95, zc - 0.08, zc + 0.08, MT.neon, 0.3);
    warmLight(G, 0, y0 + 2.2, zc + 1.6, 60, 26);
    // enamelled sign board on the front lintel, a stone-and-tile step
    bx(G, XL + 1, XR - 1, EAVE - 0.55, EAVE + 0.5, ZF + 0.12, ZF + 0.2, MT.enamelW, 1);
    for (let x = XL + 1.6; x < XR - 1; x += 1.6) bx(G, x, x + 0.8, EAVE - 0.4, EAVE + 0.35, ZF + 0.2, ZF + 0.26, MT.paint, 0.3);
  }
  // the quay's signal mast and a row of lamp poles along the yard
  bx(G, 17.9, 18.1, 0, 12, 12.9, 13.1, MT.iron, 0.5); bx(G, 16.6, 19.4, 11.4, 11.55, 12.85, 13.15, MT.ironDark, 0.3);
  for (const x of [16.7, 19.3]) { lampBall(G, x, 11.2, 13.0, 0.28); }
  redLight(G, 18.0, 10.8, 13.4, 60, 28); lampBall(G, 18, 12.4, 13, 0.24, MT.glowWin);
  for (let x = -44; x <= 40; x += 14) { if (Math.abs(x - 18) < 5) continue; bx(G, x - 0.07, x + 0.07, 0, 4.4, 13.8, 13.94, MT.iron, 0.4); bx(G, x - 0.6, x + 0.6, 4.2, 4.3, 13.75, 13.99, MT.ironDark, 0.3); lampBall(G, x - 0.5, 4.5, 13.87, 0.15); lampBall(G, x + 0.5, 4.5, 13.87, 0.15, MT.glowWin); }
  // the yard: puddles that hold the lamps, crates and drums by the siding
  for (const [x, z, rx, rz] of [[-16, 16, 2.6, 1.1], [-3, 13.8, 1.8, 0.7], [9, 17.4, 3.0, 1.2], [24, 14.8, 2.2, 0.9], [-30, 15.2, 2.4, 1.0], [30, 6, 3, 2], [-8, 3, 2, 1.2], [14, 8.4, 1.4, 0.8]]) puddle(G, x, z, rx, rz);
  for (const [x, z, w] of [[-27, 9.2, 1.1], [-28.4, 9.6, 0.9], [-27.5, 9.4, 0.8], [15.5, 9.5, 1.2], [16.9, 9.1, 1.0], [-6, 9.8, 0.9]]) { const h = w * (z > 9.4 ? 1 : 1.2); bx(G, x - w / 2, x + w / 2, 0, h, z - w / 2, z + w / 2, MT.timberD, 0.7); bx(G, x - w / 2 - 0.02, x + w / 2 + 0.02, h * 0.45, h * 0.5, z - w / 2 - 0.02, z + w / 2 + 0.02, MT.ironDark, 0.3); }
  for (const [x, z] of [[11.5, 9.0], [12.8, 9.4], [13.6, 8.6]]) { const d = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.2, 12), MT.rust)); d.position.copy(V(x, 0.6, z)); G.add(d); bx(G, x - 0.52, x + 0.52, 0.55, 0.6, z - 0.52, z + 0.52, MT.ironDark, 0.3); }
  bx(G, 9, 15.4, 1.2, 1.3, 7.4, 10.4, MT.zinc, 1); for (const [x, z] of [[9.2, 7.6], [15.2, 7.6], [9.2, 10.2], [15.2, 10.2]]) bx(G, x - 0.1, x + 0.1, 0, 1.2, z - 0.1, z + 0.1, MT.timberD, 0.3);
  // a river lamp-buoy pair: red lights standing in the water, so the river carries the signal colour
  for (const x of [-34, 6, 40]) { bx(G, x - 0.15, x + 0.15, RIVER_Y, RIVER_Y + 2.2, 26.9, 27.2, MT.ironDark, 0.3); lampBall(G, x, RIVER_Y + 2.4, 27.05, 0.28); }
  redLight(G, 6, RIVER_Y + 3, 26.5, 50, 24);
}
// ---- the titles (round 15): the layer's name in the house, one group per variant and per name ------------------------------------
const TITLE_TEXT = { daily: 'Runtime', endless: 'Garbage collector' };
// the text as a bitmap of glyph pixels (Silkscreen is drawn on its own pixel grid, thresholded so no edge pixel is half on)
function glyphs(lines, font = '700 8px Silkscreen', lh = 8) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); g.font = font;
  const ws = lines.map((l) => Math.round(g.measureText(l).width)), W = Math.max(...ws) + 8, H = lh * lines.length + 12;
  c.width = W; c.height = H; g.font = font; g.fillStyle = '#fff'; g.textBaseline = 'top';
  lines.forEach((l, i) => g.fillText(l, 4 + Math.floor((W - 8 - ws[i]) / 2), 4 + i * lh));
  const d = g.getImageData(0, 0, W, H).data; let x0 = W, x1 = -1, y0 = H, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 127) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < 0) throw new Error('runtime/z4-3t: title font drew nothing (fonts not loaded?)');
  const w = x1 - x0 + 1, h = y1 - y0 + 1, on = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) on[y * w + x] = d[((y + y0) * W + x + x0) * 4 + 3] > 127 ? 1 : 0;
  return { w, h, on };
}
const splitName = (text) => text.split(' '); // the text arrives cased (TK.cased in buildTitles)
// round 16 (owner: "less blocky, more readable"): a face from the titles kit at about one texel a screen pixel
const kitGlyphs = (lines, o) => { const m = TK.lines(lines, o, 2); return { w: m.w, h: m.h, on: m.bits }; };
// T1 and T4's enamel board: lettering gl on white with a dark rule, sized so the board stays about 5.4 m long
function enamelBoard(G, gl) {
  const pad = 3, px = Math.min(0.1, 5.4 / (gl.w + pad * 2));
  const { tex, w, h } = boardTex(gl, pad, { ink: 0.12, ground: 1, rule: 0.12 }), wM = w * px, hM = h * px;
  const m = mat(PAL.band('enamel'), '#f4f6fa', { map: tex });
  const X = 0.5, yTop = 9.05, zc = 6.4;
  faceX(G, m, X + 0.03, yTop - hM / 2, zc, wM, hM);
  bx(G, X - 0.03, X + 0.02, yTop - hM - 0.03, yTop + 0.03, zc - wM / 2 - 0.03, zc + wM / 2 + 0.03, MT.ironDark, 0.5);
  for (const z of [zc - wM / 2 + 0.3, zc + wM / 2 - 0.3]) bx(G, X - 0.02, X + 0.02, yTop + 0.03, 9.4, z - 0.02, z + 0.02, MT.ironDark, 0.3);
}
// a board face: the glyphs on a ground, one texel per glyph pixel, a pad and a thin border line; values are brightness in one band
function boardTex(gl, pad, { ink, ground, rule = null, padY = pad }) {
  const w = gl.w + pad * 2, h = gl.h + padY * 2, c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), img = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const gx = x - pad, gy = y - padY, isInk = gx >= 0 && gy >= 0 && gx < gl.w && gy < gl.h && gl.on[gy * gl.w + gx];
    const onRule = rule !== null && (x === 0 || y === 0 || x === w - 1 || y === h - 1);
    const v = Math.round(255 * (isInk ? ink : onRule ? rule : ground)), p = (y * w + x) * 4;
    img.data[p] = img.data[p + 1] = img.data[p + 2] = v; img.data[p + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  return { tex: t, w, h };
}
// a flat textured face toward +x (the camera of the picked shot looks down -x), centred at (x, yc, zc), width along +z
function faceX(G, m, x, yc, zc, wM, hM) { const me = new THREE.Mesh(new THREE.PlaneGeometry(wM, hM), m); me.rotation.y = Math.PI / 2; me.position.copy(V(x, yc, zc)); G.add(me); return me; }
const TITLES = [
  { id: 'T1', name: 'Enamel nameboard over the belt', designed: 'as', how: 'Round 16, finer: a white enamel board with dark letters in the game\u2019s own title face, like a railway platform nameboard, hung on two short chains from the nearest roof truss over the picking belt.', rec: true,
    why: 'It is the biggest and plainest, dark on white in the lamplight right over the belt, and it leaves the bright doorway and the hole in view; the title face is drawn about a texel a screen pixel, so the letters are round rather than blocks.',
    build(G, text) { enamelBoard(G, kitGlyphs(splitName(text), { font: 'nullion' })); } },
  { id: 'T4', name: 'Enamel nameboard, serif', designed: 'title', how: 'The same enamel board with the name in a bold book serif at full detail, as a painted signwriter would set it.',
    build(G, text) { enamelBoard(G, kitGlyphs(splitName(text), { font: 'TeX Gyre Termes', weight: 700, px: 18, threshold: 0.45 })); } },
  { id: 'T2', name: 'Gilt letters on the truss', designed: 'upper', how: 'Gilded letters on a dark timber board fixed along the middle roof truss across the whole hall, like a ship\'s carved nameboard, with two small lamps over it.',
    build(G, text) {
      const lines = splitName(text), gl = glyphs(lines, '8px Silkscreen', 7), cap = lines.length > 1 ? 0.6 : 0.72, px = cap / 5;
      const { tex, w, h } = boardTex(gl, 2, { ink: 1, ground: 0.2, rule: 0.55, padY: lines.length > 1 ? 1 : 2 }), wM = w * px, hM = h * px;
      const m = mat(PAL.band('brass'), '#f0c050', { map: tex });
      const X = -3.06, yTop = 9.6, zc = 4.0, [ZB, ZF] = HZ;
      bx(G, X - 0.06, X, yTop - hM - 0.04, yTop, ZB - 0.3, ZF - 0.3, MT.timberD, 0.6);
      faceX(G, m, X + 0.01, yTop - hM / 2 - 0.02, zc, wM, hM);
      for (const z of [zc - 2.6, zc + 2.6]) { bar(G, [X, yTop + 0.1, z], [X + 0.7, yTop + 0.35, z], 0.05, 0.05, MT.ironDark); lampBall(G, X + 0.7, yTop + 0.25, z, 0.1, MT.glowWin); warmLight(G, X + 0.9, yTop + 0.1, z, 16, 5); }
    } },
  { id: 'T3', name: 'Painted on the gallery floor', designed: 'upper', how: 'Long white letters painted on the gallery boards just ahead, stretched like a road marking so they read from where you stand.',
    build(G, text) {
      const lines = splitName(text), gl = glyphs(lines, lines.length > 1 ? '8px Silkscreen' : '700 8px Silkscreen'), z0 = 7.8, z1 = 9.75, cw = (z1 - z0) / gl.w;
      const dFar = lines.length > 1 ? 4.9 : 4.6, dNear = 3.5, iF = 1 / dFar, iN = 1 / dNear, xAt = (k) => 6 - 1 / (iF + (iN - iF) * k / gl.h);
      const m = mat(PAL.band('enamel'), '#d8dce4');
      const n = gl.on.reduce((a, b) => a + b, 0), me = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), m, n), o = new THREE.Object3D(); me.receiveShadow = true;
      let k = 0;
      for (let j = 0; j < gl.h; j++) for (let i = 0; i < gl.w; i++) if (gl.on[j * gl.w + i]) {
        const xa = xAt(j), xb = xAt(j + 1), z = z0 + (i + 0.5) * cw;
        o.position.copy(V((xa + xb) / 2, GY + 0.006, z)); o.scale.set(xb - xa, 0.012, cw); o.updateMatrix(); me.setMatrixAt(k++, o.matrix);
      }
      G.add(me);
    } },
];
const TITLE_REC = TITLES.find((v) => v.rec).id;
function buildTitles(G) {
  const out = [];
  for (const v of TITLES) for (const mode of ['daily', 'endless']) { const g = new THREE.Group(); g.visible = false; G.add(g); v.build(g, TK.cased('runtime', TITLE_TEXT[mode], v.designed)); out.push([v.id, mode, g]); }
  return out;
}
function showTitle(groups) { // read at render time: the page switches these without rebuilding
  const cur = window.SP_TITLE?.['runtime'] ?? TITLE_REC, mode = window.SP_TITLE_MODE === 'endless' ? 'endless' : 'daily';
  if (!TITLES.some((v) => v.id === cur)) throw new Error('runtime/z4-3t: no title variant ' + cur);
  for (const [id, md, g] of groups) g.visible = id === cur && md === mode;
}
// ---- the world, once; the sun is moved per shot -----------------------------------------------------------------------------------
let W0 = null;
TK.onCase('runtime', () => { W0 = null; });
function world() {
  init(); if (W0) return W0;
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildTerrain(G); buildHouse(G, anim); buildBins(G); buildStack(G);
  const tr = buildTrestle(G); buildLumps(G, anim, tr); buildExtras(G, tr);
  const titles = buildTitles(G);
  // the river and its quay, as at bytecode
  bx(G, -60, 60, RIVER_Y - 0.4, 0, QZ, QZ + 0.7, MT.stone, 1.2); bx(G, -60, 60, -0.1, 0.35, QZ - 0.05, QZ + 0.35, MT.stoneTop, 1.2);
  RIVER = K.waterSurface(-400, 400, QZ + 0.7, RIVER_Z1 + 2, RIVER_Y, MT.water, MT.foam, { edges: 's', edgeW: 0.25 }); G.add(RIVER.group);
  G.add(poly([[-300, -0.05, -11], [300, -0.05, -11], [300, -0.05, QZ - 0.5], [-300, -0.05, QZ - 0.5]], MT.yard, { uv: [3, 3], face: [0, 1, 0] }));
  const SUN = K.sun(scene, { toSun: [0.22, 0.55, 0.8], colour: 0x8fa6e8, intensity: 2.0, centre: [0, 4, 6], size: 34, depth: 110, mapSize: 2048, bias: -0.0006, normalBias: 0.04 });
  scene.add(new THREE.HemisphereLight(0x6a84c8, 0x2a2438, 2.2));
  scene.fog = new THREE.Fog(0x4a5c98, 70, 440);
  const sky = K.skyDome(scene, { top: '#10205a', mid: '#3a5698', horizon: '#e0907c', cloud: '#a0a8d8', cloudShade: '#4a5898', cover: 0.55 });
  W0 = { scene, SUN, titles, update: (t) => { sky.t = t; RIVER.tick(t); for (const a of anim) a(t); } };
  return W0;
}
function camFor(p) {
  if (p.above !== undefined) p = { ...p, eye: terrainH(p.ex, p.ez) + p.above };
  const cam = new THREE.PerspectiveCamera();
  K.pinhole(cam, { vx: p.vx, vy: p.vy, f: p.f, eye: p.eye, ex: p.ex, ez: p.ez, near: 0.2, far: 900 });
  if (p.yaw !== undefined) { cam.position.set(p.ex, p.eye, -p.ez); cam.lookAt(p.ex + Math.sin(p.yaw) * 10, p.eye + (p.pitch ?? 0) * 10, -p.ez - Math.cos(p.yaw) * 10); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); }
  return cam;
}
const DEG = Math.PI / 180;
function setSun(L, toSun) { const d = new THREE.Vector3(toSun[0], toSun[1], -toSun[2]).normalize(), c = V(0, 4, 6); L.position.copy(c).addScaledVector(d, 55); L.updateMatrixWorld(); }
function paint(img, fl, P, t, mask) {
  const w = world(); showTitle(w.titles); w.update(fl.motion === false ? 0 : t); setSun(w.SUN, P.sun ?? [0.22, 0.55, 0.8]);
  const cam = camFor(P);
  if (window.SP_MODE === 'props') P3.furnish('runtime/z4-3t', w.scene, cam, fl.motion === false ? 0 : t, { K, PAL, R: { ...R, critter: CRIT[0] } }); // the props page: props on seats (props3t/runtime.js)
  return K.frame(w.scene, cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.03, edge: 0.45, crease: 0.16, ao: 0.4 });
}
const FRONT = [0.3, 0.34, 0.8], SIDE = [-0.7, 0.5, 0.35], BACK = [0.6, 0.45, -0.5], AFT = [0.45, 0.6, -0.2];
const THUMBS = [
  { label: 'on the gallery, down the picking belt', sun: FRONT, ex: 6.0, ez: 8.7, eye: 6.7, yaw: -90 * DEG, pitch: -0.045, f: 105, vx: 150, vy: 80, eyeFloor: 2.4, floors: [{ name: 'gallery boards', sy: [135, 168], sx: [150, 296], n: 3 }] },
  { label: 'the trestle climbing the slope', sun: FRONT, ex: 8, ez: 18, eye: 2.0, yaw: 168 * DEG, f: 135, vx: 150, vy: 84, floors: [{ name: 'yard', sy: [150, 168], sx: [4, 296], n: 3 }] },
  { label: 'the heap and its crest, close', sun: FRONT, ex: 47, ez: -10, above: 3, eyeFloor: 3, yaw: 218 * DEG, pitch: 0.2, f: 125, vx: 150, vy: 90, floors: [{ name: 'yard', sy: [148, 168], sx: [4, 296], n: 3 }] },
  { label: 'the bins and the wagon', sun: FRONT, ex: -12, ez: 25, eye: 1.8, yaw: 185 * DEG, f: 215, vx: 150, vy: 88, floors: [{ name: 'yard', sy: [150, 168], sx: [4, 296], n: 3 }] },
  { label: 'from the slope above, down on the roof and the river', sun: SIDE, ex: -22, ez: -17, above: 8, eyeFloor: 8, yaw: 33 * DEG, pitch: -0.28, f: 105, vx: 150, vy: 62, eyeFloor: 6, floors: [{ name: 'yard, far below', sy: [138, 168], sx: [4, 296], n: 3 }] },
  { label: 'under the gallery, the return belt and its chute', sun: FRONT, ex: -3, ez: 15, eye: 1.25, yaw: 186 * DEG, f: 170, vx: 150, vy: 92, floors: [{ name: 'yard', sy: [135, 168], sx: [4, 296], n: 3 }] },
];
SCENES['runtime/z4-3t'] = {
  name: 'Down the belt to the glowing hole, Z4 (three.js)',
  title: 'Runtime: the sorting house on the valley floor, a picking belt that keeps the ore and sends the waste up a trestle to the tailings heap (three.js)',
  card: 'Version Z4 (round 11): Y\'s gallery shot (the owner\'s pick: the indoor view down the picking belt, same camera) first and the aerial and far-hillside shots dropped. The diverter now throws the grey waste off the belt toward the gallery side, into a bright glowing hole cut in the gallery floor (its walls and floor are light), and the belt\'s far doorway in the end wall is a bright opening, so the view down the belt ends in light. No mound, no mast, no long lens. Version Y (round 9): X made richer, same place and shots. Blue dusk with red signal lamps (trestle bents, stack, mast, river buoys, head beacon) that light the yard and puddles; amber clerestory and hanging lamps in the house; riveted iron, hazard stripes, gravel yard, strata slopes; the ore glows like tokens and the belt carries amber inlay strips. Wet puddles and the river mirror the lamps. Was: version X. Band 2 of the mountain, the valley floor works, under open sky. A tall timber-clad, zinc-roofed sorting house stands beside the river with its long front open to the daylight; in the gallery a picking belt carries mixed rock past a red-lamped diverter. Copper-bright ore rides on to timber bins at the belt\'s end (a wagon waits under the first), while grey waste is thrown off at the diverter, runs back under the floor on a return belt and out of the house, and climbs an iron trestle up the slope to tip over the crest of the tailings heap that already fills the hillside. Garbage collection as a works: keep what is still wanted, carry off and drop what is not. The same valley as bytecode and jit (river, far bank, spruce, snow peaks). Camera from the far bank across the water to the whole works; other shots go up the gallery, under the trestle, to the crest, to the bins and up on the slope. Sound: timber, zinc, riveted iron, rock and ore, gravel, river water · hall (the open-fronted sorting house) · rocks ride the belts at 1.5 m/s, one every 0.75 s, the belt surface scrolls (2 s a tile), grey waste falls into the glowing hole one lump every 1.1 s, the river flows. Round 15, titles: the layer\'s name was added in the house in three variants (an enamel nameboard hung over the belt, gilt letters on the middle truss, letters painted on the gallery floor), each carrying Runtime or, in Endless, Garbage collector; the recommended one, the enamel nameboard, is shown by default.',
  layer: 'runtime',
  mode: 'rgb6',
  ramps: R,
  s2: { default: 0.84 },
  takes: [
    { id: 'XR1', name: 'The sorting house on the hillside', area: 'form', refs: ['r1', 'r2', 'r3'],
      seen: 'A hillside breaker: a tall timber-clad building with sheds and long inclined belts against the slope (r1, r2), the sorting floor inside lit through high windows (r3).',
      rule: 'Band 2 is told by timber, iron and brick against a hill and under open sky: a big plain clad building whose belts go uphill.',
      apply: 'A tarred-timber house with a zinc roof, an open iron-columned front, a brick stack and stone plinth, set against the slope with the valley and sky framed.' },
    { id: 'XR2', name: 'Keep and discard on one belt', area: 'form', refs: ['r4', 'r3'],
      seen: 'A diagram of a belt with a separation chamber at its end splitting material into two bins (r4); boys picking slate from the coal on belts (r3).',
      rule: 'The idea is a decision on a belt: two kinds of lump ride together, one blade splits them, and the two outcomes go to different places the viewer can see.',
      apply: 'Bright copper ore and grey waste lumps on one picking belt; a diverter blade with a red lamp; ore carries on to three bins, waste drops to a return belt.' },
    { id: 'XR3', name: 'The tailings heap against the slope', area: 'form', refs: ['r5', 'r6', 'r8'],
      seen: 'Spoil tips as long smooth dark mounds on a hillside (r5), a track climbing a grey dump (r6), slag poured down a bank (r8).',
      rule: 'The waste is the biggest, calmest shape in the picture: a dark rubble heap at its angle of repose, leaning on the slope, taller than the house.',
      apply: 'A fine-grid cone of rubble with a buried skirt, noise on its flanks, over the slope behind the works and to one side.' },
    { id: 'XR4', name: 'The trestle', area: 'form', refs: ['r1', 'r7', 'r9'],
      seen: 'Inclined belt galleries on trestles climbing from the breaker (r1), the iron bents and frames of Coalbrookdale (r7), a mine section with its machinery drawn out (r9).',
      rule: 'The carry-away is a long diagonal: an iron lattice trestle that crosses the whole picture up to the crest, with lumps visibly moving along it.',
      apply: 'A belt on iron bents with X braces and stone footings climbing from the house to the heap crest, a head platform where the belt turns over.' },
    { id: 'XR5', name: 'Daylight, one sun, framed valley', area: 'light', refs: ['r2', 'r7'],
      seen: 'Flat grey overcast on the breaker (r2); firelit smoke and a warm sky at Coalbrookdale (r7).',
      rule: 'Open daylight like the mill above: sun from the river side, the gallery in gloom, the heap lit on its slope; the sky stays the top of the picture.',
      apply: 'A shadowed directional sun per shot and a hemisphere fill; the open front and the roof overhang cut deep shade into the gallery.' },
    { id: 'XR6', name: 'Ore, waste, belt: calm textures', area: 'texture', refs: ['r10', 'r8'],
      seen: 'Rusted iron plate (r10); dark slag and rubble in flat masses (r8).',
      rule: 'One step of contrast: rubble with a few lighter flecks, clapboard in vertical lines, corrugated zinc in stripes, belts with cleat lines.',
      apply: '16 to 64 px tiled canvas textures; ore a warm copper ramp, waste a dark brown-grey ramp, rust a separate band.' },
    { id: 'XR8', name: 'Warm ore, dark waste, green valley', area: 'palette', refs: ['r1', 'r7', 'r8'],
      seen: 'Dark clad sheds on a hillside, glowing ore and smoke in a warm light (r7), black slag (r8).',
      rule: 'The sorted thing is the only warm bright colour on the belt: ore copper and gold against dark waste and tar; the valley stays cool green and blue.',
      apply: 'One band per material; ore and waste have their own ramps; the sky and the water are the cool counterweight.' },
    { id: 'XR9', name: 'The belts run, the lumps travel', area: 'motion', refs: ['r4', 'r3'],
      seen: 'A belt carries material to a splitter and two outputs (r4); pickers work along a moving belt (r3).',
      rule: 'The decision is shown by motion: every lump takes one of two visible routes, ore along the belt to a bin, waste off the belt and up the trestle.',
      apply: 'Instanced lumps follow polylines: the belt, the chute, the return belt, the trestle and the fall onto the heap; belt textures scroll.' },
    { id: 'ZH1', name: 'The belt ends in a bright hole', area: 'form', refs: ['r4', 'r8', 'r3'],
      seen: 'A belt ending at a separation chamber (r4), slag poured down a bank into a dump (r8), a sorting floor with the belts running out of it (r3).',
      rule: 'A garbage collector shows where the garbage goes: the waste is thrown off the belt and falls into a bright hole in the floor, and the belt\'s far end is a bright doorway.',
      apply: 'The gallery floor is cut around a shaft whose walls and floor are emissive, with a bright lip and a point light; instanced grey lumps ride to the diverter and fall into it; the end-wall doorway gets an emissive panel; no heap.' },
    { id: 'XR7', name: 'Seven places in one works', area: 'form', refs: ['r1', 'r5'],
      seen: 'A works is seen from across the valley, from its galleries, from under its trestles and from the slope above (r1, r5).',
      rule: 'Thumbs differ in place and angle: across the water, down the belt, under the trestle, at the crest, at the bins, from above, under the floor.',
      apply: 'A camera with yaw and pitch and a sun per shot; props stand on the bank, gallery boards or yard in each shot.' },
  ],
  titleCase: true,
  titles: TITLES.map(({ build, designed, ...v }) => v),
  thumbs: THUMBS,
  pick: 0,
  pickWhy: 'Owner pick (gallery down the belt), with the waste now falling into a bright hole in the gallery floor and a bright doorway at the belt\'s far end. Was: dusk: the whole idea at once: the open gallery with its belt, the bins and wagon, and the trestle climbing to a heap on the slope, under sky.',
  landed: { XR1: 'yes: clad house, zinc roof, open iron front, stack and plinth against the slope read in the far shots.', XR2: 'yes: the gallery shot shows ore and waste lumps on one belt with the red-lamped diverter and the glowing hole the waste falls into.', XR3: 'yes: a large dark rubble fan leaning on the hillside, taller than the house.', XR4: 'yes: the iron trestle climbs from the house to the crest in the far, aerial and under shots.', XR5: 'partly: sun from the river side lights the front and the heap, the gallery stays in shade; the sky is the top of the picture.', XR6: 'yes: rubble, clapboard, zinc and cleated belt textures stay calm.', XR7: 'yes: six different places and angles remain, the gallery first.', ZH1: 'partly: the picked shot shows a bright yellow glowing hole in the gallery floor beside the belt, a grey lump falling into it in the motion frames, and a bright doorway at the far end of the belt. Weak: the camera is only 2.4 m above the floor, so a hole at the belt\'s real far end (outside the house) is hidden behind the gallery floor edge; the hole is therefore beside the diverter, not at the belt end, and the lumps are 6 to 10 px.', XR8: 'yes: copper and gold ore are the only warm bright colour on the belt; waste and tar are dark.', XR9: 'partly: lumps move on every route in the motion frames but are small from far away.' },
  render() { return { L: { amb: 0.2, key: { dir: [-0.5, -0.7, 0.45], i: 0.6 }, points: [], haze: { pos: 0.68, amt: 0.5 } }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
