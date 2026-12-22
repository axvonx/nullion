// bytecode/x3t (version X, the descent): the mill at the valley floor. Band 2 of the mountain: brick, cast iron, water, daylight
// through big openings, a river and the slopes framed beyond. The Jacquard weaving floor of A3T, set into a water-driven mill:
// the tall Jacquard loom with its chain of punched cards stands in the foreground, rows of looms behind it, a line shaft and belts
// under the ceiling, and through the river-side openings the iron overshot wheel turns on its axle, fed from a timber launder, with
// the river, the far bank, spruce, snow peaks and the sky above. The wheel's axle comes through the wall to a gear that drives the
// shaft: the cards carry the instructions to the machine, the river carries the power. Needs `T3` in scope.
{
const K = T3, { THREE, V, box, poly, mat } = K;
const h2 = K.hash2, tn = K.tnoise, n01 = (x, y, p) => tn(x, y, p) - 0.5, hx = K.hx;
const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const R = {
  sky: K.ramp('#5a8ccc', '#a4cdee', '#f0f8fc'),
  foam: K.ramp('#a8c8d8', '#e0f0f8', '#ffffff'),
  water: K.ramp('#0c2438', '#3e78ac', '#c4e4f4'),
  brick: K.ramp('#2c140c', '#b0603a', '#eca878'),
  iron: K.ramp('#14141c', '#6c6c7c', '#c0c0d0'),
  timber: K.ramp('#2c1408', '#a06a38', '#e4b878'),
  plank: K.ramp('#241008', '#8c5c30', '#d8a868'),
  wall: K.ramp('#40302c', '#d0c8a8', '#fff8e0'),
  stone: K.ramp('#24242c', '#868890', '#d4d4d8'),
  slope: K.ramp('#18241c', '#587a54', '#acc890'),
  rock: K.ramp('#20242c', '#6a7488', '#b8c4d8'),
  snow: K.ramp('#7888b0', '#e0e8f8', '#ffffff'),
  tree: K.ramp('#081810', '#1c5634', '#52a064'),
  slate: K.ramp('#14181c', '#505c6c', '#98a8b8'),
  card: K.ramp('#8c6030', '#e0b878', '#fff4cc'),
  hole: K.ramp('#200c08', '#401810', '#703820'),
  red: K.ramp('#2c0808', '#b83030', '#f07070'),
  cream: K.ramp('#6c5028', '#e8d4a0', '#fffce8'),
  warp: K.ramp('#8c6c44', '#e8d490', '#fffce0'),
  blue: K.ramp('#0c1c34', '#4878b8', '#98c0f0'),
  brass: K.ramp('#3c2408', '#d8a020', '#fff0a0'),
  leather: K.ramp('#1c0c04', '#6c3c20', '#b07c50'),
};
const BANDS = [
  { name: 'sky', ramps: [R.sky], cool: false, s2k: 0.25, s2s: 0.9 },
  { name: 'foam', ramps: [R.foam], cool: false },
  { name: 'water', ramps: [R.water], cool: false, s2To: '#0c2438', s2k: 0.25, s2s: 0.9 },
  { name: 'cards', ramps: [R.card, R.hole], cool: false, s2s: 0.86 },
  { name: 'damask', ramps: [R.red, R.cream], cool: false, s2s: 0.86 },
  ...['brick', 'iron', 'timber', 'plank', 'wall', 'stone', 'slope', 'rock', 'snow', 'tree', 'slate', 'warp', 'blue', 'brass', 'leather'].map((n) => ({ name: n, ramps: [R[n]], cool: false, s2s: 0.86 })),
];
let PAL = null, MT = null, TX = null, RIVER = null, PIT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'rgb6' });
  TX = {
    boards: K.canvasTex(64, (x, y) => { const b = y >> 3, bu = (x + Math.floor(h2(b, 3) * 64)) % 64; if ((y & 7) === 0) return 0.62; if (bu === 0) return 0.72; return 0.93 + (h2(b, Math.floor((x + h2(b, 3) * 64) / 64)) - 0.5) * 0.12 + n01(x / 16, y / 4, 4) * 0.08; }),
    brick: K.canvasTex(32, (x, y) => { const row = y >> 3, u = (x + (row & 1) * 8) % 16; return (y % 8 === 0 || u === 0 ? 0.74 : 0.94 + (h2(Math.floor((x + (row & 1) * 8) / 16), row) - 0.5) * 0.14); }),
    panel: K.canvasTex(32, (x, y) => (x % 8 === 0 ? 0.76 : 0.94 + (h2(x >> 3, 5) - 0.5) * 0.1 + n01(x / 4, y / 16, 8) * 0.06)),
    plaster: K.canvasTex(32, (x, y) => 0.95 + n01(x / 10, y / 10, 3) * 0.1 + (h2(x, y) - 0.5) * 0.03),
    grain: K.canvasTex(32, (x, y) => 0.93 + n01(x / 3, y / 16, 10) * 0.1 + (h2(x >> 2, 9) - 0.5) * 0.06),
    iron: K.canvasTex(32, (x, y) => 0.93 + n01(x / 8, y / 8, 4) * 0.08),
    warp: K.canvasTex(32, (x, y) => (x & 2 ? 1.0 : 0.86) + n01(x / 16, y / 8, 2) * 0.06),
    damask: K.canvasTex(32, (x, y) => { const u = (x + 0.5) / 32 - 0.5, v = (y + 0.5) / 32 - 0.5, dm = Math.abs(u) + Math.abs(v) < 0.38; const k = 0.94 + (h2(x, y) - 0.5) * 0.05; return (dm ? hx('#cc3333') : hx('#ffeecc')).map((c) => c * k); }, { colour: true }),
    ashlar: K.canvasTex(64, (x, y) => { const row = y >> 4, u = (x + (row & 1) * 16) % 32; if ((y & 15) === 0 || u === 0) return 0.62; return 0.92 + (h2(Math.floor((x + (row & 1) * 16) / 32), row) - 0.5) * 0.14 + n01(x / 12, y / 12, 5) * 0.08; }),
    slate: K.canvasTex(32, (x, y) => { const row = y >> 3, u = (x + (row & 1) * 4) % 8; if (y % 8 === 0 || u === 0) return 0.66; return 0.92 + (h2(Math.floor((x + (row & 1) * 4) / 8), row) - 0.5) * 0.12; }),
    slope: K.canvasTex(64, (x, y) => 0.9 + n01(x / 14, y / 14, 5) * 0.22 + n01(x / 4, y / 4, 16) * 0.1),
    stream: K.canvasTex(16, (x, y) => (x % 8 < 5 ? ((y + (x >> 3) * 5) % 16 < 9 ? 1 : 0.72) : 0.6)),
  };
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  const cardTex = (j) => K.canvasTex(24, (x, y) => {
    if (x < 1 || x > 22 || y < 1 || y > 30) return hx('#cc9966');
    const hu = Math.floor(x / 8), hv = Math.floor(y / 8), cu = (x % 8) - 3.5, cv = (y % 8) - 3.5;
    if (hv < 4 && h2(hu + j * 3, hv) > 0.5 && Math.abs(cu) < 2.4 && Math.abs(cv) < 2.4) return hx('#330000');
    return hx('#ffffcc').map((c) => c * (0.95 + (h2(x, y + j) - 0.5) * 0.05));
  }, { h: 32, colour: true });
  MT = {
    floor: M('plank', '#9a6a40', { map: TX.boards }), wear: M('plank', '#b07a48', { map: TX.boards }),
    ceil: M('timber', '#8a5a30', { map: TX.grain, side: THREE.DoubleSide }), iron: M('iron', '#8a8a96', { map: TX.iron }), ironDark: M('iron', '#5a5a66', { map: TX.iron }),
    brick: M('brick', '#c08a5a', { map: TX.brick }), brickD: M('brick', '#9a6a46', { map: TX.brick }), plank: M('plank', '#a87a48', { map: TX.panel }), wall: M('wall', '#d8d8a8', { map: TX.plaster }),
    timber: M('timber', '#b8875a', { map: TX.grain }), timberRow: M('timber', '#9a6a40', { map: TX.grain }), rail: M('timber', '#a87850', { map: TX.grain }),
    warp: M('warp', '#e8e8b8', { map: TX.warp }), warpRow: M('warp', '#c8c898', { map: TX.warp }),
    damask: M('damask', '#ffffff', { map: TX.damask, flat: '#ffcc99', side: THREE.DoubleSide }),
    blue: M('blue', '#5a88c0', { side: THREE.DoubleSide }), cream: M('damask', '#f0d8a8', { side: THREE.DoubleSide }), brass: M('brass', '#e0b030'),
    cardTop: M('cards', '#ffeecc', { map: TX.plaster }), leather: M('leather', '#8a5430', { side: THREE.DoubleSide }),
    cards: Array.from({ length: 9 }, (_, j) => M('cards', '#ffffff', { map: cardTex(j), flat: '#ffeecc', side: THREE.DoubleSide })),
    stone: M('stone', '#a0a0a8', { map: TX.ashlar }), stoneTop: M('stone', '#b8b8bc', { map: TX.ashlar }),
    slate: M('slate', '#788494', { map: TX.slate }), slope: M('slope', '#78a070', { map: TX.slope }), rock: M('rock', '#8a98b0', { map: TX.slope }),
    snow: M('snow', '#f0f4ff'), tree: M('tree', '#2a7040'),
    yard: M('stone', '#9a9690', { map: TX.slope }),
    water: K.water(B('water'), '#4a88c0', { shine: 90, dark: 0.7 }), pit: K.water(B('water'), '#3a6a9a', { shine: 60, dark: 0.7 }), foam: M('foam', '#e8f4fa'),
    stream: M('water', '#e0f4ff', { map: TX.stream, emissive: '#c0e0f8', side: THREE.DoubleSide }),
    wheelWood: M('timber', '#9a6a40', { map: TX.grain }),
  };
  MT.stream.emissiveIntensity = 0.5; MT.stream.emissiveMap = TX.stream;
  MT.water.map.repeat.set(120, 14);
}
const bx = (G, x0, x1, y0, y1, z0, z1, m, uv = 1) => G.add(box(x0, x1, y0, y1, z0, z1, m, { uv: [uv, uv] }));
const cyl = (G, a, b, r, m, segs = 10) => { // a rod from scene point a to b
  const A0 = V(...a), B0 = V(...b), d = B0.clone().sub(A0), g = new THREE.CylinderGeometry(r, r, d.length(), segs), me = K.shadowed(new THREE.Mesh(g, m));
  me.position.copy(A0).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); G.add(me); return me;
};
// ---- the site: mill floor x -11..11, z -8..12.5, wall to y 6.4; yard to z 16; river 16..40; far bank rising -------------------------
const WX = [-11, 11], WZ = [-8, 12.5], WALLH = 6.4, CEIL = 5.8, QZ = 16, RIVER_Y = -1.4, RIVER_Z1 = 40;
const OPENS = [[-9.4, -5.6], [-3.6, 0.2], [2.2, 7.8]], OY0 = 0.9, OY1 = 4.5;
const WHEEL = { x: 5.0, y: 2.1, z: 14.5, r: 2.9 };
function terrainH(x, z) {
  const n = (a, b, p) => tn(a, b, p);
  if (z >= QZ && z <= RIVER_Z1) { const t = clamp01((z - QZ) / 3); return RIVER_Y * sstep(0, 1, t) * (z > RIVER_Z1 - 3 ? (RIVER_Z1 - z) / 3 : 1) + (z > RIVER_Z1 - 3 ? (1 - (RIVER_Z1 - z) / 3) * 0.3 : 0); }
  if (z > RIVER_Z1) { const d = z - RIVER_Z1; return 0.3 + d * 0.22 + Math.max(0, d - 40) * 0.5 + n(x / 40, z / 40, 8) * 8 * Math.min(1, d / 40) + Math.abs(Math.sin(x / 55 + 1.2)) * d * 0.28; }
  if (z < WZ[0] - 3) { const d = WZ[0] - 3 - z; return d * 0.45 + Math.max(0, d - 30) * 0.5 + n(x / 30, z / 30, 8) * 6; }
  return 0;
}
function buildTerrain(G) {
  const rng = K.rng(11), X0 = -260, X1 = 260;
  for (const [z0, z1, st] of [[QZ + 20, 260, 8], [-190, WZ[0] - 3, 8]]) {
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
  const tg = new THREE.ConeGeometry(1, 1, 5, 1); tg.translate(0, 0.5, 0);
  const spots = [];
  for (let k = 0; k < 520; k++) {
    const x = (rng() - 0.5) * 340, back = k % 5 === 0, z = back ? -12 - rng() * 70 : RIVER_Z1 + 4 + rng() * 120;
    const y = terrainH(x, z); if (y > 24 || y < 0.1) continue;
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
// ---- the mill: boards, ceiling and iron, brick walls with three tall openings on each long side, the roof, the chimney ----------
function openWall(G, zA, zB, mullZ) { // a wall slab from zA to zB with the three openings
  const [XL, XR] = WX;
  bx(G, XL, XR, 0, OY0, zA, zB, MT.brick, 0.48); bx(G, XL, XR, OY1, WALLH + 0.2, zA, zB, MT.brick, 0.48);
  let xq = XL;
  for (const [a, b] of OPENS) {
    bx(G, xq, a, OY0, OY1, zA, zB, MT.brick, 0.48); bx(G, a - 0.12, b + 0.12, OY1 - 0.1, OY1 + 0.34, zA - 0.05, zB + 0.05, MT.iron, 0.5); bx(G, a - 0.1, b + 0.1, OY0 - 0.12, OY0, zA - 0.1, zB + 0.1, MT.stoneTop, 0.5); xq = b;
    const w = b - a, k = Math.round(w / 1.3);
    for (let i = 1; i < k; i++) bx(G, a + (w * i) / k - 0.04, a + (w * i) / k + 0.04, OY0, OY1, mullZ - 0.05, mullZ + 0.05, MT.ironDark, 0.4);
    bx(G, a, b, 3.0, 3.1, mullZ - 0.05, mullZ + 0.05, MT.ironDark, 0.4);
  }
  bx(G, xq, XR, OY0, OY1, zA, zB, MT.brick, 0.48);
}
function buildMill(G) {
  const [XL, XR] = WX, [ZB, ZF] = WZ, WT = 0.6;
  G.add(poly([[XL, 0, ZB], [XR, 0, ZB], [XR, 0, ZF], [XL, 0, ZF]], MT.floor, { uvFn: (p) => [p[2] / 2.4, p[0] / 1.6], face: [0, 1, 0] }));
  G.add(poly([[-5.2, 0.004, ZB], [1.4, 0.004, ZB], [1.4, 0.004, ZF], [-5.2, 0.004, ZF]], MT.wear, { uvFn: (p) => [p[2] / 2.4, p[0] / 1.6], face: [0, 1, 0] }));
  G.add(poly([[XL, CEIL, ZB], [XR, CEIL, ZB], [XR, CEIL, ZF], [XL, CEIL, ZF]], MT.ceil, { uv: [1.2, 1.2], face: [0, -1, 0] }));
  for (let z = ZB + 1; z < ZF; z += 3.1) { bx(G, XL, XR, CEIL - 0.45, CEIL - 0.3, z - 0.1, z + 0.1, MT.iron, 0.6); bx(G, XL, XR, CEIL - 0.3, CEIL, z - 0.04, z + 0.04, MT.ironDark, 0.6); }
  for (const [x, z] of [[-8.6, -4.4], [-8.6, 10], [3.6, -3], [3.6, 10.4], [9.2, -3], [9.2, 10.4], [-1.8, -4.4]]) { cyl(G, [x, 0, z], [x, CEIL - 0.45, z], 0.17, MT.ironDark, 8); bx(G, x - 0.28, x + 0.28, 0, 0.12, z - 0.28, z + 0.28, MT.iron, 0.5); bx(G, x - 0.26, x + 0.26, CEIL - 0.7, CEIL - 0.45, z - 0.26, z + 0.26, MT.iron, 0.5); }
  openWall(G, ZF, ZF + WT, ZF + 0.23);          // the river side
  openWall(G, ZB - WT, ZB, ZB - 0.23);          // the near side
  for (const s of [-1, 1]) { const x = s > 0 ? XR : XL - WT; bx(G, x, x + WT, 0, WALLH + 0.2, ZB - WT, ZF + WT, MT.brick, 0.48); bx(G, s > 0 ? XR - 0.1 : XL, s > 0 ? XR : XL + 0.1, 0, 0.5, ZB, ZF, MT.plank, 0.5); }
  for (let x = -9.5; x < 10; x += 4.4) bx(G, x - 0.2, x + 0.2, 0, WALLH, ZF - 0.2, ZF, MT.brickD, 0.48);
  const RIDGE = [2.0, 9.6];
  const slope = (z0, y0, z1, y1, face) => G.add(poly([[XL - 0.9, y0, z0], [XR + 0.9, y0, z0], [XR + 0.9, y1, z1], [XL - 0.9, y1, z1]], MT.slate, { uv: [0.8, 0.8], face }));
  slope(ZF + WT + 0.5, WALLH - 0.1, RIDGE[0], RIDGE[1], [0, 0.6, 0.8]);
  slope(ZB - WT - 0.5, WALLH - 0.1, RIDGE[0], RIDGE[1], [0, 0.6, -0.8]);
  for (const x of [XL - 0.3, XR + 0.3]) G.add(poly([[x, WALLH, ZB - WT], [x, WALLH, ZF + WT], [x, RIDGE[1], RIDGE[0]]], MT.brick, { uv: [0.48, 0.48], face: [x > 0 ? 1 : -1, 0, 0] }));
  bx(G, -14.0, -11.6, 0, 3.0, 1.6, 4.0, MT.brick, 0.48);
  const ch = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.5, 22, 10), MT.brick)); ch.position.copy(V(-12.8, 14, 2.8)); G.add(ch);
  for (const y of [6, 14, 21]) { const r = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.3 - y * 0.02, 1.3 - y * 0.02, 0.2, 10), MT.ironDark)); r.position.copy(V(-12.8, y + 3, 2.8)); G.add(r); }
  const cap = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.2, 0.95, 0.7, 10), MT.stoneTop)); cap.position.copy(V(-12.8, 25.3, 2.8)); G.add(cap);
  // the yard (never under the mill), the quay wall and the pit under the wheel
  const pit = { x0: WHEEL.x - 3.4, x1: WHEEL.x + 3.4, z0: ZF + WT, z1: ZF + WT + 3.0 };
  const yard = (pts) => G.add(poly(pts, MT.yard, { uv: [2.4, 2.4], face: [0, 1, 0] }));
  yard([[-60, 0, ZB - 3], [60, 0, ZB - 3], [60, 0, ZB - WT], [-60, 0, ZB - WT]]);
  yard([[-60, 0, ZB - WT], [XL - WT, 0, ZB - WT], [XL - WT, 0, QZ], [-60, 0, QZ]]);
  yard([[XR + WT, 0, ZB - WT], [60, 0, ZB - WT], [60, 0, QZ], [XR + WT, 0, QZ]]);
  yard([[XL - WT, 0, ZF + WT], [pit.x0, 0, ZF + WT], [pit.x0, 0, QZ], [XL - WT, 0, QZ]]);
  yard([[pit.x1, 0, ZF + WT], [XR + WT, 0, ZF + WT], [XR + WT, 0, QZ], [pit.x1, 0, QZ]]);
  yard([[pit.x0, 0, pit.z1], [pit.x1, 0, pit.z1], [pit.x1, 0, QZ], [pit.x0, 0, QZ]]);
  bx(G, -60, 60, RIVER_Y - 0.4, 0, QZ, QZ + 0.7, MT.stone, 1.2);
  bx(G, -60, 60, -0.1, 0.35, QZ - 0.05, QZ + 0.35, MT.stoneTop, 1.2);
  for (const x of [pit.x0, pit.x1]) bx(G, x - 0.4, x, -1.6, 0.0, pit.z0, pit.z1, MT.stone, 1.2);
  bx(G, pit.x0, pit.x1, -1.6, -1.2, pit.z0, pit.z1, MT.stone, 1.2);
  PIT = K.waterSurface(pit.x0, pit.x1, pit.z0, pit.z1, -0.95, MT.pit, MT.foam, { edges: 'nsew', edgeW: 0.2 }); G.add(PIT.group);
  RIVER = K.waterSurface(-400, 400, QZ + 0.7, RIVER_Z1 + 2, RIVER_Y, MT.water, MT.foam, { edges: 's', edgeW: 0.25 }); G.add(RIVER.group);
  G.add(poly([[-300, -0.05, -190], [300, -0.05, -190], [300, -0.05, QZ - 0.5], [-300, -0.05, QZ - 0.5]], MT.slope, { uv: [6, 6], face: [0, 1, 0] }));
}
// ---- the water wheel and what it drives: iron rims, hub, spokes, timber buckets; axle, spur gear, pinion, shaft, belts; the launder ------------
function buildWheel(G, anim) {
  const { x, y, z, r } = WHEEL, g = new THREE.Group(); g.position.copy(V(x, y, z)); G.add(g);
  for (const dz of [-0.55, 0.55]) { const t = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 6, 36), MT.iron)); t.position.z = dz; g.add(t); const t2 = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(r - 0.55, 0.06, 5, 30), MT.ironDark)); t2.position.z = dz; g.add(t2); }
  const hub = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.5, 10), MT.iron)); hub.rotation.x = Math.PI / 2; g.add(hub);
  for (let k = 0; k < 12; k++) for (const dz of [-0.5, 0.5]) { const a = (k / 12) * Math.PI * 2, L = r - 0.5, s = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.1, L, 0.1), MT.ironDark)); s.position.set(-Math.sin(a) * (L / 2 + 0.3), Math.cos(a) * (L / 2 + 0.3), dz); s.rotation.z = a; g.add(s); }
  for (let k = 0; k < 20; k++) { const a = (k / 20) * Math.PI * 2, b = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 1.2), MT.wheelWood)); b.position.set(-Math.sin(a) * (r - 0.12), Math.cos(a) * (r - 0.12), 0); b.rotation.z = a - 0.5; g.add(b);
    const f = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 1.2), MT.wheelWood)); f.position.set(-Math.sin(a) * (r - 0.35), Math.cos(a) * (r - 0.35), 0); f.rotation.z = a - 0.5 + 1.2; g.add(f); }
  cyl(G, [x, y, WZ[1] - 0.5], [x, y, z + 0.1], 0.22, MT.iron, 10);
  const gear = new THREE.Group(); gear.position.copy(V(x, y, WZ[1] - 0.5)); G.add(gear);
  const gb = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.3, 24), MT.ironDark)); gb.rotation.x = Math.PI / 2; gear.add(gb);
  for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2, tb = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, 0.3), MT.iron)); tb.position.set(Math.cos(a) * 1.28, Math.sin(a) * 1.28, 0); tb.rotation.z = a; gear.add(tb); }
  const pin = new THREE.Group(); pin.position.copy(V(x - 1.75, y + 0.7, WZ[1] - 0.5)); G.add(pin);
  const pb = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 12), MT.iron)); pb.rotation.x = Math.PI / 2; pin.add(pb);
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2, tb = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.3), MT.iron)); tb.position.set(Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0); tb.rotation.z = a; pin.add(tb); }
  cyl(G, [x - 1.75, y + 0.7, WZ[1] - 0.5], [x - 1.75, CEIL - 0.9, WZ[1] - 0.5], 0.1, MT.iron, 8);
  const LS = [-10.4, CEIL - 0.9, WZ[1] - 0.5];
  cyl(G, LS, [x - 1.75, LS[1], LS[2]], 0.09, MT.iron, 8);
  bx(G, x - 2.0, x - 1.5, LS[1] - 0.15, LS[1] + 0.15, LS[2] - 0.2, LS[2] + 0.2, MT.ironDark, 0.5);
  for (let hx0 = -10; hx0 < x - 2; hx0 += 3.4) bx(G, hx0 - 0.03, hx0 + 0.03, LS[1], CEIL - 0.3, LS[2] - 0.03, LS[2] + 0.03, MT.ironDark, 0.4);
  for (const bxx of [-7.4, -3.4, 0.6, 3.0]) { const d = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 14), MT.timber)); d.rotation.z = Math.PI / 2; d.position.copy(V(bxx, LS[1], LS[2])); G.add(d); bx(G, bxx - 0.025, bxx + 0.025, 3.0, LS[1], LS[2] - 0.16, LS[2] - 0.12, MT.leather, 0.5); }
  // the launder: a timber trough on iron posts along the wall, full of water, spilling onto the wheel's top
  const LY = y + r + 0.45, LZ0 = z - 0.5, LZ1 = z + 0.5, LX0 = -11.5, LX1 = x - 0.2;
  bx(G, LX0, LX1, LY - 0.15, LY, LZ0, LZ1, MT.timber, 0.6); bx(G, LX0, LX1, LY, LY + 0.4, LZ0, LZ0 + 0.1, MT.timber, 0.6); bx(G, LX0, LX1, LY, LY + 0.4, LZ1 - 0.1, LZ1, MT.timber, 0.6);
  G.add(poly([[LX0, LY + 0.26, LZ0 + 0.1], [LX1, LY + 0.26, LZ0 + 0.1], [LX1, LY + 0.26, LZ1 - 0.1], [LX0, LY + 0.26, LZ1 - 0.1]], MT.stream, { uv: [1.6, 1.6], face: [0, 1, 0] }));
  for (let px = LX0 + 1; px < LX1; px += 3.2) { bx(G, px - 0.1, px + 0.1, 0, LY - 0.15, z - 0.1, z + 0.1, MT.ironDark, 0.5); bx(G, px - 0.3, px + 0.3, LY - 0.22, LY - 0.15, LZ0, LZ1, MT.iron, 0.5); }
  const st = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.75), MT.stream); st.position.copy(V(x + 0.55, y + r + 0.05, z)); st.rotation.y = Math.PI / 2; st.castShadow = false; G.add(st);
  const st2 = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.75), MT.stream); st2.position.copy(V(x + 0.55, y + r + 0.05, z)); st2.castShadow = false; G.add(st2);
  anim.push((t) => { g.rotation.z = -t * 0.28; gear.rotation.z = -t * 0.28; pin.rotation.z = t * 0.28 * 2.4; MT.stream.map.offset.set(0, -t * 1.4); RIVER.tick(t); PIT.tick(t); });
}
// ---- a loom in the rows, and the hero Jacquard loom with its chain of cards (A3T's, moved into the mill) ------------------------
function loom(G, x0, x1, z0, depth, h) {
  const z1 = z0 + depth, p = 0.14, T = MT.timberRow;
  for (const x of [x0, x1 - p]) for (const z of [z0, z1 - p]) bx(G, x, x + p, 0, h, z, z + p, T, 0.6);
  for (const x of [x0, x1 - p]) bx(G, x, x + p, h * 0.84, h, z0, z1, T, 0.6);
  for (const z of [z0, z1 - p]) bx(G, x0, x1, h * 0.84, h, z, z + p, T, 0.6);
  bx(G, x0 + 0.12, x1 - 0.12, 0, h * 0.27, z0 + 0.2, z1 - 0.2, MT.ironDark, 0.6);
  bx(G, x0 + 0.1, x1 - 0.1, h * 0.04, h * 0.12, z0 + 0.8, z1 - 0.8, T, 0.6);
  bx(G, x0 + 0.16, x1 - 0.16, h * 0.3, h * 0.72, z0 + 0.3, z1 - 0.3, MT.warpRow, 0.2);
  for (const z of [z0 + 0.25, z1 - 0.35]) bx(G, x0 + 0.08, x1 - 0.08, h * 0.72, h * 0.8, z, z + 0.1, MT.timberRow, 0.6);
}
function hero(G, anim, X0, Z0) {
  const x0 = X0, x1 = X0 + 4.8, z0 = Z0, z1 = Z0 + 3.2, h = 4.4, p = 0.18, T = MT.timber;
  for (const x of [x0, x1 - p]) for (const z of [z0, z1 - p]) bx(G, x, x + p, 0, h, z, z + p, T, 0.6);
  for (const x of [x0, x1 - p]) bx(G, x, x + p, h - 0.2, h, z0, z1, T, 0.6);
  bx(G, x0, x1, h - 0.2, h, z0, z0 + p, T, 0.6); bx(G, x0, x1, h - 0.2, h, z1 - p, z1, T, 0.6);
  bx(G, x0 + 0.1, x1 - 0.1, 3.4, h - 0.2, z0 + 0.2, z1 - 0.2, MT.iron, 0.6);
  bx(G, x0 + 0.24, x1 - 0.24, 2.9, 3.55, z0 - 0.02, z0 + 0.3, MT.ironDark, 0.6);
  bx(G, x0 + 0.24, x1 - 0.24, 1.25, 2.9, z0 + 0.06, z1 - 0.4, MT.warp, 0.2);
  bx(G, x0 + 0.1, x1 - 0.1, 1.2, 1.34, z0 - 0.12, z0 + 0.16, T, 0.6);
  bx(G, x0 + 0.24, x1 - 0.24, 0, 0.35, z0 + 0.1, z0 + 0.5, MT.plank, 0.4);
  G.add(poly([[x0 + 0.26, 1.22, z0 - 0.1], [x1 - 0.26, 1.22, z0 - 0.1], [x1 - 0.26, 0.36, z0 + 0.05], [x0 + 0.26, 0.36, z0 + 0.05]], MT.damask, { uvFn: (q) => [q[0] * 3.2, q[1] * 3.2], face: [0, 0.2, -1] }));
  bx(G, x0 - 0.02, x0 + 0.04, 1.3, 2.9, z0 + 0.4, z1 - 0.3, MT.warp, 0.2);
  G.add(poly([[x0 - 0.05, 2.2, z0 + 1.35], [x0 - 0.05, 2.2, z0 + 1.85], [x0 - 0.08, 0.9, z0 + 2.02], [x0 - 0.08, 0.9, z0 + 1.18]], MT.blue, { face: [-1, 0, 0] }));
  bx(G, x0 + 0.4, x1 - 0.4, h, h + 1.2, z0, z0 + 1.6, T, 0.6);
  bx(G, x0 + 0.34, x1 - 0.34, h + 1.2, h + 1.28, z0 - 0.06, z0 + 1.66, MT.timberRow, 0.6);
  const pz = z0 - 0.15, hxp = x0 + 1.3, hy = h + 0.5, rx = x0 + 0.5, ry = 1.7, NC = 9;
  const pos = (s) => { if (s < 0.5) { const u = s * 2; return [hxp + (rx - hxp) * u, hy + (ry - hy) * u, 0]; } const u = (s - 0.5) * 2; return [rx + (hxp + 0.3 - rx) * u, ry + (hy - ry) * u, 0.25]; };
  const cg = new THREE.PlaneGeometry(0.42, 0.8);
  const cards = MT.cards.map((m) => { const c = K.shadowed(new THREE.Mesh(cg, m)); G.add(c); return c; });
  const roller = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.4, 12), MT.brass)); roller.rotation.z = Math.PI / 2; roller.position.copy(V(rx, ry, pz + 0.12)); G.add(roller);
  G.add(box(rx - 0.04, rx + 0.04, ry, 3.4, pz + 0.3, pz + 0.38, MT.ironDark));
  anim.push((tt) => {
    const adv = Math.floor(tt / 1.8) + sstep(0, 0.5, (tt / 1.8) % 1);
    MT.damask.map.offset.set(0, adv * 0.4);
    cards.forEach((c, j) => { const s = ((j + adv) / NC) % 1, [cx, cy, dz] = pos(s), [nx, ny] = pos(Math.min(0.999, s + 0.01)); c.position.copy(V(cx, cy, pz + dz)); c.rotation.set(0, 0, Math.atan2(ny - cy, nx - cx)); });
  });
}
function buildThings(G) {
  const crate = (x0, x1, z0, z1, h, m) => { bx(G, x0, x1, 0, h, z0, z1, m, 0.5); bx(G, x0 + 0.05, x1 - 0.05, h, h + 0.04, z0 + 0.05, z1 - 0.05, MT.cardTop, 0.5); };
  crate(-4.6, -3.7, -3.2, -2.4, 0.55, MT.timber); crate(-4.4, -3.65, -2.8, -2.1, 0.9, MT.plank); crate(-10.2, -9.4, -4.6, -3.7, 0.7, MT.timber);
  crate(3.4, 4.3, -5.6, -4.8, 0.6, MT.plank);
}
// ---- the world, once; the sun is moved per shot --------------------------------------------------------------------------------
let W0 = null;
function world() {
  init(); if (W0) return W0;
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildTerrain(G); buildMill(G); buildWheel(G, anim);
  hero(G, anim, -7.4, 3.8); buildThings(G);
  for (let k = 0; k < 3; k++) loom(G, 4.8, 8.0, 0.4 + k * 3.6, 2.6, 3.6);
    for (let k = 0; k < 2; k++) loom(G, -10.4, -7.8, -2.6 + k * 2.6, 2.1, 3.6);
    const SUN = K.sun(scene, { toSun: [0.22, 0.55, 0.8], colour: 0xfff0dc, intensity: 3.6, centre: [0, 3, 6], size: 30, depth: 90, mapSize: 2048, bias: -0.0006, normalBias: 0.04 });
  scene.add(new THREE.HemisphereLight(0xd0dcf0, 0x9a7650, 2.7));
  scene.fog = new THREE.Fog(0xb8d0e4, 90, 520);
  const sky = K.skyDome(scene, { top: '#4a82c0', mid: '#8cbce4', horizon: '#dceaf4', cloud: '#ffffff', cloudShade: '#a8bacc', cover: 0.6 });
  W0 = { scene, SUN, update: (t) => { sky.t = t; for (const a of anim) a(t); } };
  return W0;
}
function camFor(p) {
  const cam = new THREE.PerspectiveCamera();
  K.pinhole(cam, { vx: p.vx, vy: p.vy, f: p.f, eye: p.eye, ex: p.ex, ez: p.ez, near: 0.2, far: 900 });
  if (p.yaw) { cam.position.set(p.ex, p.eye, -p.ez); cam.lookAt(p.ex + Math.sin(p.yaw) * 10, p.eye, -p.ez - Math.cos(p.yaw) * 10); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); }
  return cam;
}
const DEG = Math.PI / 180;
function setSun(L, toSun) { const d = new THREE.Vector3(toSun[0], toSun[1], -toSun[2]).normalize(), c = V(0, 3, 6); L.position.copy(c).addScaledVector(d, 45); L.updateMatrixWorld(); }
function paint(img, fl, P, t, mask) {
  const w = world(); w.update(fl.motion === false ? 0 : t); setSun(w.SUN, P.sun ?? [0.22, 0.55, 0.8]);
  return K.frame(w.scene, camFor(P), img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.03, edge: 0.45, crease: 0.16, ao: 0.4 });
}
// the shots: a pinhole with a yaw, a sun for the time of day, and the floor the props stand on as screen rectangles
const IN = [-0.3, 0.36, -0.85], OUT = [0.25, 0.5, 0.8], BACK = [0.6, 0.45, -0.5];
const THUMBS = [
  { label: 'inside, across the floor to the river openings', sun: IN, ex: -1.6, ez: -2.2, eye: 1.7, yaw: 0, f: 120, vx: 150, vy: 82, floors: [{ name: 'boards, left', sy: [128, 168], sx: [4, 124], n: 3 }, { name: 'boards, right', sy: [128, 168], sx: [176, 296], n: 2 }] },
  { label: 'outside, the mill front from the far bank', sun: OUT, ex: 3, ez: 43.5, eye: 2.6, yaw: 180 * DEG, f: 175, vx: 150, vy: 84, floors: [{ name: 'quay', sy: [112, 124], sx: [4, 296], n: 3 }] },
  { label: 'close on the Jacquard loom and its cards', sun: IN, ex: -0.4, ez: -4.0, eye: 1.3, yaw: -38 * DEG, f: 190, vx: 150, vy: 90, floors: [{ name: 'boards', sy: [135, 168], sx: [4, 296], n: 4 }] },
  { label: 'the wheel face-on from the far bank', sun: OUT, ex: -6, ez: 43.5, eye: 2.6, yaw: 159 * DEG, f: 300, vx: 150, vy: 84, floors: [{ name: 'quay', sy: [112, 126], sx: [4, 296], n: 4 }] },
  { label: 'a gallery above the floor, looking down', sun: IN, ex: -9.8, ez: -7, eye: 4.4, yaw: 30 * DEG, f: 100, vx: 150, vy: 70, eyeFloor: 4.4, floors: [{ name: 'boards, below', sy: [112, 168], sx: [4, 296], n: 4 }] },
  { label: 'low, the windows as bright cut-outs', sun: IN, ex: 0.6, ez: -6.5, eye: 0.7, yaw: 4 * DEG, f: 96, vx: 150, vy: 66, floors: [{ name: 'boards', sy: [100, 168], sx: [4, 296], n: 4 }] },
  { label: 'the gable end and chimney from the yard', sun: BACK, ex: -34, ez: -9, eye: 2.0, yaw: 62 * DEG, f: 120, vx: 150, vy: 84, floors: [{ name: 'yard', sy: [140, 168], sx: [4, 296], n: 4 }] },
];
SCENES['bytecode/x3t'] = {
  name: 'The water mill: descent (three.js)',
  title: 'Bytecode: the water mill at the valley floor, a Jacquard weaving floor driven by the river (three.js)',
  card: 'NEW (three.js), version X. Band 2 of the mountain, the valley floor works: brick, cast iron, timber and water, lit by daylight through big openings, the slopes and the sky framed above. A brick mill beside the river: its weaving floor holds the tall Jacquard loom with the chain of punched cards turning one card a pick, rows of looms behind it, a line shaft and belts under the iron-beamed ceiling; through the river-side openings an iron overshot wheel turns on its axle, fed from a timber launder, and its gear drives the shaft. The cards are the instructions, the water is the power: bytecode, fed to a machine that weaves. Camera across the floor to the openings (A3T looked down a hall); other shots go outside to the bank, the wheel and the chimney end.',
  layer: 'bytecode',
  mode: 'rgb6',
  ramps: R,
  s2: { default: 0.84 },
  takes: [
    { id: 'XM1', name: 'The mill from the river', area: 'form', refs: ['r5', 'r4'],
      seen: 'A long brick mill with tall iron-lintelled openings, a pitched slate roof and a chimney beside a river (r5), a weaving shed with iron columns and beams (r4).',
      rule: 'Band 2 is told by brick, cast iron and water, not by props: the building, its columns and beams and the river outside it are what say valley works.',
      apply: 'Brick walls with openings, iron beams and columns, a slate roof, a chimney, a stone quay and the river.' },
    { id: 'XM2', name: 'The loom and its cards, large', area: 'form', refs: ['r1', 'r2', 'r6', 'r3'],
      seen: 'A tall timber frame with a head box, a strip of oblong cards with holes (r1, r2, r6), the damask woven below (r3).',
      rule: 'The idea (instructions as holes in cards) stays the foreground: the loom is big and frontal and the cards are the lightest thing on it.',
      apply: 'A3T\'s hero loom, nine cards on a loop from the head to a brass roller, moved to the left foreground facing the camera.' },
    { id: 'XM3', name: 'Daylight through openings, framed sky', area: 'light', refs: ['r4', 'r8'],
      seen: 'Soft light through tall windows onto boards, the looms dark against the glare (r4, r8).',
      rule: 'Light comes from outside through the openings: pools on the boards cut by the mullions and columns; the sky and slopes are seen only through them.',
      apply: 'A directional light with a shadow map, placed per shot (low from the near side inside, from the river side outside); the openings are real holes in the walls.' },
    { id: 'XM4', name: 'The wheel turns the shaft', area: 'motion', refs: ['r5', 'r7'],
      seen: 'A large iron and timber wheel against a brick wall, its axle through the wall (r5).',
      rule: 'The power is physical and readable: wheel, axle, spur gear, pinion, vertical shaft, line shaft, belts; a slow turn, water spilling from the launder.',
      apply: 'A wheel of iron rims, spokes and timber buckets turning; the gear and pinion turn with it; the launder water scrolls; the cards step.' },
    { id: 'XM5', name: 'Boards, brick, iron: calm textures', area: 'texture', refs: ['r9', 'r4'],
      seen: 'Oak boards in long streaks (r9); brick in courses and iron in plain dark planes.',
      rule: 'One step of contrast: boards with butt joints, brick courses, ashlar, slate, soft slope noise; shape and shadow carry the rest.',
      apply: '16 to 64 px tiled canvas textures; the river is the kit\'s water (dark, glossy, with a bright edge).' },
    { id: 'XM6', name: 'Warm brick, cool water and sky', area: 'palette', refs: ['r5', 'r7', 'r8'],
      seen: 'Orange brick and timber against blue sky and slate-blue water (r5, r7).',
      rule: 'Each material keeps its own hue ramp in rgb6; the sky and water are the cool counterweight to the warm interior.',
      apply: 'One band per material; sky is band 0 (no edge or AO); water and its foam edge have their own bands.' },
    { id: 'XM7', name: 'Seven different views', area: 'form', refs: ['r4', 'r5'],
      seen: 'A mill is seen from inside, from the bank, from the yard.',
      rule: 'Thumbs differ in place and angle, not only lens: inside across, outside front, close on the loom, wheel face-on, gallery above, low, the gable end.',
      apply: 'A camera with a yaw about the vertical and a sun per shot; props stand on boards, bank or yard in each shot.' },
  ],
  thumbs: THUMBS,
  pick: 3,
  pickWhy: 'The whole idea at once: brick mill, iron wheel on its launder, river, spruce, snow peaks and open sky; the lane holds calm river and sky.',
  landed: { XM1: 'yes: brick mill, slate roof, chimney, quay and river read in the outside shots; inside shots show iron beams and columns.', XM2: 'yes: the loom with its chain of punched cards and the damask is large in shots 1 and 3.', XM3: 'partly: low sun makes pools through the near openings on the boards; the interior stays dim in the game dim.', XM4: 'yes: the iron wheel with timber buckets turns under the launder in shots 2 and 4; the gear inside turns with it.', XM5: 'yes: boards, brick courses, ashlar and slate stay calm at one step of contrast.', XM6: 'yes: warm brick and timber against blue sky, water and snow peaks.', XM7: 'yes: seven different places and angles, inside and out.' },
  render() { return { L: { amb: 0.2, key: { dir: [-0.5, -0.7, 0.45], i: 0.6 }, points: [], haze: { pos: 0.68, amt: 0.5 } }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
