// jit/y3t (version Y, X made richer): the foundry at the valley floor. Band 2 of the mountain: brick, cast iron, timber, sand and
// a river, daylight through a great door and roof lights, and the furnace's own glow. A3T's bronze pour, set into a real works
// building: the cupola furnace stands against the long wall (its fire lives only in its mouth, lit by a point light in the
// firebox), the crucible runs along its rail over a row of sand flasks and pours into each cup in turn, and at the far end the
// great door stands open on the river valley, the far bank, spruce and snow peaks, backlit. Hot code becomes native code;
// here hot metal becomes the cast. Needs `T3` in scope.
{
const K = T3, { THREE, V, box, poly, mat } = K;
const A = SCENES['jit/a3d'];
const h2 = K.hash2, tn = K.tnoise, n01 = (x, y, p) => tn(x, y, p) - 0.5, hx = K.hx, fr = (v) => v - Math.floor(v);
const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const smooth = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };
// ---- the pour's numbers (a3d's, local to the furnace set) --------------------------------------------------------------------
const CH = 1.9, Z0 = 6.4, FS = 1.8;                                                  // FS: the furnace set is built at a3d's size and scaled up
const MOULD_X = 0.4, MZ = [1.7, 2.4, 3.1, 3.8, 4.5];
const MOUTH = { x0: 0.05, x1: 1.15, y0: 0.42, h: 0.86 }, FZ = 5.7, EH = 1.0;
function pourState(t) { // three moulds' worth of time each: 10 s per flask (2 s travel, 6 s pour, 2 s rest)
  const NM = MZ.length, cyc = ((t % (10 * NM)) + 10 * NM) % (10 * NM), i = Math.floor(cyc / 10), ph = cyc % 10, prev = (i + NM - 1) % NM;
  const z = ph < 2 ? MZ[i] * smooth(ph / 2) + MZ[prev] * (1 - smooth(ph / 2)) : MZ[i];
  const tip = ph < 2 ? 0 : ph < 3 ? smooth(ph - 2) : ph < 7 ? 1 : ph < 8 ? 1 - smooth(ph - 7) : 0;
  return { i, ph, z, tip, pouring: ph >= 2.6 && ph < 7.4, cyc };
}
// ---- the works: hall x -7..7, z -4..13, walls to 6, roof to 8.7; yard to z 16; river 16..40; far bank rising ----------------
const WX = [-7, 7], WZ = [-4, 13], WALLH = 6.0, RIDGE = 8.7, WT = 0.6, QZ = 16, RIVER_Y = -1.4, RIVER_Z1 = 40;
const DOOR = { x0: -2.7, x1: 2.7, y1: 4.4 };
const FO = { x: WX[0] + Z0 * FS, z: 1.9 };                                          // the furnace set: local z runs to world -x, local x to world +z
const RM = A.ramps;
const R = {
  sky: K.ramp('#5a8ccc', '#a4cdee', '#f0f8fc'), foam: K.ramp('#a8c8d8', '#e0f0f8', '#ffffff'), water: K.ramp('#0c2438', '#3e78ac', '#c4e4f4'),
  brick: K.ramp('#160c36', '#6a4a9c', '#c8b4f4'), iron: K.ramp('#100c24', '#5c5c88', '#c8c8f0'),
  timber: K.ramp('#1c0c34', '#80506c', '#dca8a0'), plank: K.ramp('#1c0c34', '#78505c', '#d8a898'),
  wall: K.ramp('#2c2038', '#b8a888', '#fff0d0'), stone: K.ramp('#181434', '#706a9c', '#d0ccf0'),
  sand: K.ramp('#1c1236', '#7c5c88', '#e0b8c8'), plate: K.ramp('#0c0820', '#4c4c80', '#b8b8ec'), slope: K.ramp('#18241c', '#587a54', '#acc890'), rock: K.ramp('#20242c', '#6a7488', '#b8c4d8'),
  snow: K.ramp('#7888b0', '#e0e8f8', '#ffffff'), tree: K.ramp('#081810', '#1c5634', '#52a064'), slate: K.ramp('#140c2c', '#4c4c80', '#a0a0d8'),
  coal: K.ramp('#0c0814', '#2c2834', '#686470'),
  glass: K.ramp('#06182c', '#2c8cc0', '#c4f4ff'), crystal: K.ramp('#180838', '#8858e0', '#f0d8ff'), cloth: K.ramp('#200820', '#b02858', '#ffa8b8'),
  enamel: K.ramp('#0c1430', '#2c64b0', '#a8d8ff'), marble: K.ramp('#2a2040', '#c8c0d8', '#ffffff'),
  bronze: RM.bronze, melt: RM.melt, 'melt~s2': RM['melt~s2'],
  critter: ['#330000', '#660000', '#993300', '#cc3300', '#ff6633', '#ff9933', '#ffcc33', '#ffff66', '#ffffcc'], // the Cinder Dart's own colours; critters only (props3t/jit.critters.js)
};
const BANDS = [
  { name: 'sky', ramps: [R.sky], cool: false, s2k: 0.25, s2s: 0.9 },
  { name: 'foam', ramps: [R.foam], cool: false },
  { name: 'water', ramps: [R.water], cool: false, s2To: '#0c2438', s2k: 0.25, s2s: 0.9 },
  { name: 'melt', ramps: [R.melt], cool: false, s2k: 0.12, s2s: 0.96 },
  ...['brick', 'iron', 'plate', 'glass', 'crystal', 'cloth', 'enamel', 'marble', 'timber', 'plank', 'wall', 'stone', 'sand', 'slope', 'rock', 'snow', 'tree', 'slate', 'coal'].map((n) => ({ name: n, ramps: [R[n]], cool: false, s2s: 0.86 })),
  { name: 'bronze', ramps: [R.bronze], cool: false, s2s: 0.85 },
  { name: 'critter', ramps: [R.critter], cool: false },
];
let PAL = null, MT = null, TX = null, RIVER = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'rgb6' });
  TX = {
    brick: K.canvasTex(64, (x, y) => {
      const row = Math.floor(y / 16), u = (x + (row & 1) * 16) % 32, v = y % 16;
      if (v === 0 || u === 0) return 0.6;
      if (v === 1) return 1.03;
      return 0.9 + (h2(Math.floor((x + (row & 1) * 16) / 32), row) - 0.5) * 0.2 + n01(x / 16, y / 16, 4) * 0.1 + (h2(x, y) - 0.5) * 0.05;
    }),
    sand: K.canvasTex(64, (x, y) => 0.9 + n01(x / 16, y / 16, 4) * 0.24 + (fr(y / 10.7) < 0.12 ? -0.1 : 0) + (h2(x, y) - 0.5) * 0.05 - (h2(x * 3, y * 7) > 0.97 ? 0.08 : 0)),
    iron: K.canvasTex(32, (x, y) => 0.9 + (h2(x >> 2, y + 3) - 0.5) * 0.08 + n01(x / 8, y / 8, 4) * 0.1),
    planks: K.tex.planks({ size: 32, n: 4, seed: 7 }),
    grain: K.canvasTex(32, (x, y) => 0.93 + n01(x / 3, y / 16, 10) * 0.1 + (h2(x >> 2, 9) - 0.5) * 0.06),
    bronze: K.canvasTex(32, (x, y) => 0.92 + n01(x / 6, y / 6, 5) * 0.12 + (h2(x, y) - 0.5) * 0.04),
    fire: K.canvasTex(32, (x, y) => 0.7 + 0.3 * tn(x / 5, y / 3, 6) - 0.15 * (y / 32)),
    lining: K.canvasTex(32, (x, y) => 0.55 + 0.25 * tn(x / 6, y / 6, 5) + (h2(x, y) - 0.5) * 0.06),
    ashlar: K.canvasTex(64, (x, y) => { const row = y >> 4, u = (x + (row & 1) * 16) % 32; if ((y & 15) === 0 || u === 0) return 0.62; return 0.92 + (h2(Math.floor((x + (row & 1) * 16) / 32), row) - 0.5) * 0.14 + n01(x / 12, y / 12, 5) * 0.08; }),
    slate: K.canvasTex(32, (x, y) => { const row = y >> 3, u = (x + (row & 1) * 4) % 8; if (y % 8 === 0 || u === 0) return 0.66; return 0.92 + (h2(Math.floor((x + (row & 1) * 4) / 8), row) - 0.5) * 0.12; }),
    slope: K.canvasTex(64, (x, y) => 0.9 + n01(x / 14, y / 14, 5) * 0.22 + n01(x / 4, y / 4, 16) * 0.1),
    plate: K.canvasTex(32, (x, y) => { const u = x % 16, v = y % 16, d = Math.hypot(u - 8, v - 8); let r = 0.82 + n01(x / 7, y / 7, 4) * 0.12; if (u === 0 || v === 0) r = 0.55; else if ((u === 3 || u === 13) && (v === 3 || v === 13)) r = 1.08; else if ((Math.abs(u - v) < 2 && d > 2 && d < 6.5) || (Math.abs(u + v - 16) < 2 && d > 2 && d < 6.5)) r = 1.04; return r; }),
    flag: K.canvasTex(64, (x, y) => { const row = y >> 4, u = (x + (row & 1) * 11) % 32; if ((y & 15) === 0 || u === 0) return 0.5; return 0.9 + (h2(Math.floor((x + (row & 1) * 11) / 32), row + 5) - 0.5) * 0.28 + n01(x / 9, y / 9, 6) * 0.14; }),
    brick2: K.canvasTex(64, (x, y) => {
      const row = Math.floor(y / 16), u = (x + (row & 1) * 16) % 32, v = y % 16, c = h2(Math.floor((x + (row & 1) * 16) / 32), row + 9);
      if (v === 0 || u === 0) return 0.55; if (v === 1) return 1.0;
      return (c > 0.9 ? 1.12 : 0.86 + (c - 0.5) * 0.2) + n01(x / 5, y / 22, 9) * 0.16 - (fr(x / 21.3) < 0.1 ? 0.08 : 0);
    }),
    marble: K.canvasTex(64, (x, y) => 0.88 + n01(x / 12, y / 12, 5) * 0.2 - (Math.abs(Math.sin((x * 0.6 + y * 0.35 + tn(x / 10, y / 10, 5) * 16) / 3.2)) < 0.1 ? 0.3 : 0)),
    tile: K.canvasTex(32, (x, y) => ((x & 15) === 0 || (y & 15) === 0) ? 0.5 : (((x >> 4) + (y >> 4)) & 1 ? 1.0 : 0.72) + (h2(x >> 4, y >> 4) - 0.5) * 0.08),
    stripes: K.canvasTex(32, (x, y) => ((x + y) >> 3) & 1 ? 1.05 : 0.35),
    cloth: K.canvasTex(32, (x, y) => 0.85 + (((x & 1) ^ (y & 1)) ? 0.06 : 0) + (((x >> 3) & 1) ? 0.18 : 0) + (x % 16 === 0 ? 0.15 : 0)),
    screen: K.canvasTex(32, (x, y) => ((y & 1) ? 0.62 : 0.9) + (h2(x >> 2, y >> 1) > 0.7 ? 0.25 : 0) + (y > 20 && x % 7 < 4 ? 0.2 : 0)),
    paper: K.canvasTex(32, (x, y) => 0.92 + (((x % 8 === 0) || (y % 8 === 0)) ? -0.18 : 0) + (h2(x, y) - 0.5) * 0.04 - (Math.abs(x - 16) < 2 && y > 4 && y < 20 ? 0.2 : 0)),
    trace: K.canvasTex(32, (x, y) => 0.75 + 0.25 * tn(x / 3, y / 9, 7) + (x % 8 === 0 ? 0.12 : 0)),
    heap: K.canvasTex(32, (x, y) => 0.82 + n01(x / 3, y / 3, 6) * 0.3 + (h2(x, y) - 0.5) * 0.2),
  };
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  const glow = (hex, map, k = 1) => { const m = mat(B('melt'), '#000000', { map, flat: hex, emissive: hex }); m.emissiveMap = map; m.emissiveIntensity = k; m.fog = false; return m; };
  MT = {
    floor: M('sand', '#c89cb0', { map: TX.sand }), flaskTop: M('sand', '#e8b080', { map: TX.sand }), heap: M('sand', '#c89868', { map: TX.heap }),
    brick: M('brick', '#b8a4dc', { map: TX.brick2 }), brickD: M('brick', '#a86a44', { map: TX.brick }), furnace: M('brick', '#e08a68', { map: TX.brick }),
    ceil: M('timber', '#9a6a3c', { map: TX.grain, side: THREE.DoubleSide }), iron: M('iron', '#a0a0c8', { map: TX.iron, phong: true, shininess: 40, specular: 0x554466 }), ironDark: M('iron', '#605c70', { map: TX.iron }),
    crate: M('plank', '#c08850', { map: TX.planks }), sandBox: M('sand', '#d8a070', { map: TX.sand }), timber: M('timber', '#b8875a', { map: TX.grain }),
    stone: M('stone', '#a09ca4', { map: TX.ashlar }), stoneTop: M('stone', '#b8b4b8', { map: TX.ashlar }), yard: M('stone', '#9a9690', { map: TX.slope }),
    slate: M('slate', '#788494', { map: TX.slate, side: THREE.DoubleSide }), coal: M('coal', '#807c88', { map: TX.heap }),
    slope: M('slope', '#78a070', { map: TX.slope }), rock: M('rock', '#8a98b0', { map: TX.slope }), snow: M('snow', '#f0f4ff'), tree: M('tree', '#2a7040'),
    bronze: M('bronze', '#e0a850', { map: TX.bronze, phong: true, shininess: 30, specular: 0x664422 }),
    plate: M('plate', '#a8a8d8', { map: TX.plate, phong: true, shininess: 60, specular: 0x886688 }), flag: M('stone', '#b0a8d0', { map: TX.flag }),
    puddle: M('plate', '#3c3868', { phong: true, shininess: 120, specular: 0xffb070 }), trace: glow('#ff8a1a', TX.trace, 0.9), token: glow('#ffee88', TX.fire, 1.2),
    marble: M('marble', '#e0d8f0', { map: TX.marble, phong: true, shininess: 90, specular: 0x9988bb }), tile: M('enamel', '#9cc8f0', { map: TX.tile, phong: true, shininess: 80, specular: 0x8899cc }),
    brass: M('bronze', '#ffd070', { map: TX.bronze, phong: true, shininess: 110, specular: 0xffe0a0 }), hazard: M('wall', '#e8c080', { map: TX.stripes }),
    cloth: M('cloth', '#d84070', { map: TX.cloth, side: THREE.DoubleSide }), clothB: M('enamel', '#4878d0', { map: TX.cloth, side: THREE.DoubleSide }),
    paper: M('wall', '#f0e8d0', { map: TX.paper }), crystal: M('crystal', '#b898ff', { phong: true, shininess: 160, specular: 0xffffff }),
    panel: M('enamel', '#4c78c0', { phong: true, shininess: 70, specular: 0x99aadd }), screenG: glow('#40ffd0', TX.screen, 0.85), screenA: glow('#ffb040', TX.screen, 0.85), neon: glow('#ff40c0', TX.fire, 1.1),
    hstream: glow('#ffee88', TX.fire, 1.2),
    water: K.water(B('water'), '#4a88c0', { shine: 90, dark: 0.7 }), foam: M('foam', '#e8f4fa'),
    fire: glow('#ffcc33', TX.fire), lining: glow('#ff9900', TX.lining, 0.85), tongue: glow('#ffee88', TX.fire),
    pour: glow('#ffee88', TX.fire), potMelt: glow('#ffcc33', TX.fire), cups: MZ.map(() => glow('#ff9900', TX.fire)),
  };
  for (const k of ['fire', 'tongue', 'pour']) MT[k].side = THREE.DoubleSide;
  MT.water.map.repeat.set(120, 14);
}
const bx = (G, x0, x1, y0, y1, z0, z1, m, uv = 1) => G.add(box(x0, x1, y0, y1, z0, z1, m, { uv: [uv, uv] }));
function rod(a, b, r, m, segs = 6) {
  const A0 = V(...a), Bv = V(...b), d = Bv.clone().sub(A0), g = new THREE.CylinderGeometry(r, r, d.length(), segs);
  const mesh = K.shadowed(new THREE.Mesh(g, m)); mesh.position.copy(A0).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return mesh;
}
const cyl = (G, a, b, r, m, segs = 10) => { const me = rod(a, b, r, m, segs); G.add(me); return me; };
function setRod(mesh, a, b) {
  const A0 = V(...a), d = V(...b).sub(A0), l = d.length();
  mesh.position.copy(A0).addScaledVector(d, 0.5); mesh.scale.set(1, Math.max(1e-3, l), 1);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
}
function terrainH(x, z) {
  const n = (a, b, p) => tn(a, b, p);
  if (z >= QZ && z <= RIVER_Z1) { const t = clamp01((z - QZ) / 3); return RIVER_Y * sstep(0, 1, t) * (z > RIVER_Z1 - 3 ? (RIVER_Z1 - z) / 3 : 1) + (z > RIVER_Z1 - 3 ? (1 - (RIVER_Z1 - z) / 3) * 0.3 : 0); }
  if (z > RIVER_Z1) { const d = z - RIVER_Z1; return 0.3 + d * 0.22 + Math.max(0, d - 40) * 0.5 + n(x / 40, z / 40, 8) * 8 * Math.min(1, d / 40) + Math.abs(Math.sin(x / 55 + 1.2)) * d * 0.28; }
  if (z < WZ[0] - 3) { const d = WZ[0] - 3 - z; return d * 0.45 + Math.max(0, d - 30) * 0.5 + n(x / 30, z / 30, 8) * 6; }
  return 0;
}
function buildTerrain(G) {
  const rng = K.rng(11), X0 = -480, X1 = 480;
  for (const [z0, z1, st] of [[QZ + 20, 260, 10], [-190, WZ[0] - 3, 10]]) {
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
// ---- the works: sand floor, brick walls with tall openings, the great door, gables, trusses, a roof with roof lights ----------
const WINS_L = [[-3.4, -1.0], [6.0, 8.6], [9.6, 12.0]], WINS_R = [[-3.4, -1.0], [0.2, 2.8], [4.0, 6.6], [7.8, 10.4]];
const SILL = 0.9, HEAD = 4.4;
function sideWall(G, s, wins) {
  const xi = s > 0 ? WX[1] : WX[0] - WT, xo = xi + WT, za = WZ[0] - WT, zb = WZ[1] + WT;
  bx(G, xi, xo, 0, SILL, za, zb, MT.brick, 0.48); bx(G, xi, xo, HEAD, WALLH, za, zb, MT.brick, 0.48);
  let zq = za;
  for (const [a, b] of wins) {
    bx(G, xi, xo, SILL, HEAD, zq, a, MT.brick, 0.48); zq = b;
    bx(G, xi - 0.05, xo + 0.05, HEAD - 0.12, HEAD + 0.3, a - 0.1, b + 0.1, MT.iron, 0.5);          // the iron lintel
    bx(G, xi - 0.1, xo + 0.1, SILL - 0.12, SILL, a - 0.1, b + 0.1, MT.stoneTop, 0.5);               // the stone sill
    const xm = (xi + xo) / 2, w = b - a, k = Math.round(w / 0.7);
    for (let i = 1; i < k; i++) bx(G, xm - 0.03, xm + 0.03, SILL, HEAD, a + (w * i) / k - 0.025, a + (w * i) / k + 0.025, MT.ironDark, 0.4);
    bx(G, xm - 0.03, xm + 0.03, 2.7, 2.78, a, b, MT.ironDark, 0.4);
  }
  bx(G, xi, xo, SILL, HEAD, zq, zb, MT.brick, 0.48);
  const xs = s > 0 ? xi - 0.14 : xo;                                                              // brick piers on the inside face
  for (let z = WZ[0] + 1.2; z < WZ[1]; z += 3.0) if (!wins.some(([a, b]) => z + 0.3 > a && z - 0.3 < b)) bx(G, xs, xs + 0.14, 0, WALLH, z - 0.3, z + 0.3, MT.brickD, 0.48);
}
function endWall(G, zi, zo, wins, door) {
  const [XL, XR] = [WX[0] - WT, WX[1] + WT];
  const z0 = Math.min(zi, zo), z1 = Math.max(zi, zo);
  if (door) { bx(G, XL, DOOR.x0, 0, SILL, z0, z1, MT.brick, 0.48); bx(G, DOOR.x1, XR, 0, SILL, z0, z1, MT.brick, 0.48); } else bx(G, XL, XR, 0, SILL, z0, z1, MT.brick, 0.48);
  bx(G, XL, XR, HEAD, WALLH, z0, z1, MT.brick, 0.48);
  const cuts = [...wins.map(([a, b]) => [a, b, SILL, HEAD]), ...(door ? [[DOOR.x0, DOOR.x1, 0, DOOR.y1]] : [])].sort((p, q) => p[0] - q[0]);
  let xq = XL;
  for (const [a, b, y0, y1] of cuts) {
    bx(G, xq, a, SILL, HEAD, z0, z1, MT.brick, 0.48); xq = b;
    if (y0 === 0) { bx(G, a, b, y1, HEAD, z0, z1, MT.brick, 0.48); bx(G, a - 0.12, b + 0.12, y1 - 0.2, y1 + 0.1, z0 - 0.06, z1 + 0.06, MT.iron, 0.5); for (const x of [a - 0.2, b]) bx(G, x, x + 0.2, 0, y1, z0 - 0.05, z1 + 0.05, MT.stoneTop, 0.5); }
    else { bx(G, a - 0.1, b + 0.1, HEAD - 0.12, HEAD + 0.3, z0 - 0.05, z1 + 0.05, MT.iron, 0.5); bx(G, a - 0.1, b + 0.1, SILL - 0.12, SILL, z0 - 0.1, z1 + 0.1, MT.stoneTop, 0.5);
      const zm = (z0 + z1) / 2, w = b - a, k = Math.round(w / 0.7); for (let i = 1; i < k; i++) bx(G, a + (w * i) / k - 0.025, a + (w * i) / k + 0.025, SILL, HEAD, zm - 0.03, zm + 0.03, MT.ironDark, 0.4); }
  }
  bx(G, xq, XR, SILL, HEAD, z0, z1, MT.brick, 0.48);
  const tri = (z, face) => G.add(poly([[XL, WALLH, z], [XR, WALLH, z], [0, RIDGE + 0.1, z]], MT.brick, { uv: [0.48, 0.48], face }));
  tri(z0 + 0.01, [0, 0, -1]); tri(z1 - 0.01, [0, 0, 1]);
}
function doorLeaves(G, anim) {                                                                    // the great door's leaves, swung open against the front wall
  const zf = WZ[1] + WT, t = 0.12, h = DOOR.y1 - 0.1;
  for (const s of [-1, 1]) {
    const xj = s * DOOR.x1, w = DOOR.x1 - 0.05;                                                    // hinged at the jamb, the leaf lying along the wall outside
    bx(G, Math.min(xj, xj + s * w), Math.max(xj, xj + s * w), 0.05, h, zf + 0.35, zf + 0.35 + t, MT.crate, 0.5);
    for (const y of [0.7, 2.4, 4.0]) bx(G, Math.min(xj, xj + s * w), Math.max(xj, xj + s * w), y, y + 0.16, zf + 0.35 + t, zf + 0.35 + t + 0.04, MT.ironDark, 0.4);
    bx(G, xj - 0.06, xj + 0.06, 0.4, h - 0.3, zf + 0.12, zf + 0.46, MT.ironDark, 0.4);
  }
}
// a roof slope as a grid of cells with some cells left open (the roof lights); slate outside, a timber lining under it
function roofSlope(G, s, openCells) {
  const xe = WX[1] + WT + 0.9, ze0 = WZ[0] - WT - 0.6, ze1 = WZ[1] + WT + 0.6, NU = 9, dz = 1.0, NZ = Math.round((ze1 - ze0) / dz), m = (RIDGE - WALLH) / (WX[1] + WT);
  const yAt = (x) => RIDGE - m * Math.abs(x) + 0.1;
  for (const [mm, off] of [[MT.slate, 0.1], [MT.ceil, -0.12]]) {
    const pos = [], uv = [], idx = [];
    for (let iu = 0; iu < NU; iu++) for (let iz = 0; iz < NZ; iz++) {
      if (openCells.some(([cu, c0, c1]) => cu === iu && iz >= c0 && iz < c1)) continue;
      const u0 = (iu / NU) * xe, u1 = ((iu + 1) / NU) * xe, zz0 = ze0 + iz * dz, zz1 = zz0 + dz, k = pos.length / 3;
      for (const [u, z] of [[u0, zz0], [u1, zz0], [u1, zz1], [u0, zz1]]) { const p = V(s * u, yAt(u) + off, z); pos.push(p.x, p.y, p.z); uv.push(z / 0.8, u / 0.8); }
      idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const me = K.shadowed(new THREE.Mesh(g, mm)); G.add(me);
  }
}
function buildHall(G) {
  const [XL, XR] = WX, [ZB, ZF] = WZ;
  G.add(poly([[XL, 0, ZB], [XR, 0, ZB], [XR, 0, ZF], [XL, 0, ZF]], MT.floor, { uv: [1.6, 1.6], face: [0, 1, 0] }));
  sideWall(G, -1, WINS_L); sideWall(G, 1, WINS_R);
  endWall(G, ZB - WT, ZB, [[-5.8, -3.6], [3.6, 5.8]], false);
  endWall(G, ZF, ZF + WT, [], true);
  doorLeaves(G);
  // the roof: roof lights are the open cells; the near row of cells over the furnace stays shut
  const SK = (c0, c1) => [[3, c0, c1], [4, c0, c1]];
  roofSlope(G, 1, [...SK(2, 4), ...SK(9, 11), ...SK(15, 17)]); roofSlope(G, -1, [...SK(6, 9), ...SK(12, 14)]);
  bx(G, -0.3, 0.3, RIDGE + 0.08, RIDGE + 0.28, ZB - WT - 0.6, ZF + WT + 0.6, MT.ironDark, 0.5);
  // trusses: tie beam, king post, rafters and struts in iron
  const m = (RIDGE - WALLH) / (WX[1] + WT);
  for (const z of [-3.2, -0.2, 2.8, 5.8, 8.8, 11.8]) {
    bx(G, XL - 0.2, XR + 0.2, WALLH - 0.35, WALLH - 0.15, z - 0.12, z + 0.12, MT.ironDark, 0.5);
    bx(G, -0.08, 0.08, WALLH - 0.15, RIDGE - 0.35, z - 0.08, z + 0.08, MT.iron, 0.5);
    for (const s of [-1, 1]) {
      cyl(G, [s * (XR + 0.1), WALLH - 0.1, z], [0, RIDGE - 0.25, z], 0.07, MT.ironDark, 6);
      cyl(G, [s * 0.1, WALLH - 0.1, z], [s * 3.4, RIDGE - 0.25 - m * 3.4, z], 0.05, MT.iron, 6);
    }
  }
  // purlins along the hall
  for (const x of [-5.2, -2.6, 2.6, 5.2]) { const y = RIDGE - m * Math.abs(x) - 0.14; bx(G, x - 0.07, x + 0.07, y - 0.18, y, ZB - WT, ZF + WT, MT.ironDark, 0.5); }
}
// ---- the furnace set (A3T's furnace and pour, built at a3d's size in a group scaled by FS and turned to lie along the left wall) ----
const IL = Math.pow(FS, 1.6);                                                          // point lights keep their look when the set is scaled up
function buildFurnace(G, anim) {
  const eh = EH, { x0, x1, y0 } = MOUTH, y1 = y0 + MOUTH.h, bx0 = -0.35, bx1 = 1.55, top = 1.6, ZB = Z0, ZR = 6.25;
  G.add(box(bx0, x0, 0, top, FZ, ZB, MT.furnace, { uv: [0.6, 0.24] }));
  G.add(box(x1, bx1, 0, top, FZ, ZB, MT.furnace, { uv: [0.6, 0.24] }));
  G.add(box(x0, x1, 0, y0, FZ, ZB, MT.furnace, { uv: [0.6, 0.24] }));
  G.add(box(x0, x1, y1, top, FZ, ZB, MT.furnace, { uv: [0.6, 0.24] }));
  G.add(box(x0 - 0.16, x0, y0 - 0.16, y1 + 0.16, FZ - 0.04, FZ, MT.iron, { uv: [0.4, 0.4] }));
  G.add(box(x1, x1 + 0.16, y0 - 0.16, y1 + 0.16, FZ - 0.04, FZ, MT.iron, { uv: [0.4, 0.4] }));
  G.add(box(x0, x1, y1, y1 + 0.16, FZ - 0.04, FZ, MT.iron, { uv: [0.4, 0.4] }));
  G.add(box(x0, x1, y0 - 0.12, y0, FZ - 0.08, FZ, MT.ironDark, { uv: [0.4, 0.4] }));
  G.add(box(bx0 + 0.1, bx1 - 0.1, top, top + 0.12, FZ + 0.1, ZB, MT.ironDark, { uv: [0.5, 0.5] }));
  G.add(box(0.25, 0.95, top + 0.12, eh + CH, 5.95, ZB, MT.ironDark, { uv: [0.5, 0.5] }));
  const e = 0.002;
  G.add(poly([[x0 + e, y0 + e, FZ], [x1 - e, y0 + e, FZ], [x1 - e, y0 + e, ZR], [x0 + e, y0 + e, ZR]], MT.lining, { uv: [0.3, 0.3], face: [0, 1, 0] }));
  G.add(poly([[x0 + e, y1 - e, FZ], [x1 - e, y1 - e, FZ], [x1 - e, y1 - e, ZR], [x0 + e, y1 - e, ZR]], MT.lining, { uv: [0.3, 0.3], face: [0, -1, 0] }));
  for (const [x, s] of [[x0 + e, 1], [x1 - e, -1]]) G.add(poly([[x, y0, FZ], [x, y1, FZ], [x, y1, ZR], [x, y0, ZR]], MT.lining, { uv: [0.3, 0.3], face: [s, 0, 0] }));
  const back = poly([[x0, y0, ZR], [x1, y0, ZR], [x1, y1, ZR], [x0, y1, ZR]], MT.fire, { uvFn: (p) => [(p[0] - x0) / 0.5, (p[1] - y0) / 0.5], face: [0, 0, -1] });
  back.castShadow = back.receiveShadow = false; G.add(back);
  const tg = new THREE.ConeGeometry(0.1, 1, 6, 1, true); tg.translate(0, 0.5, 0);
  const tongues = [];
  for (let k = 0; k < 5; k++) {
    const m = new THREE.Mesh(tg, MT.tongue), x = x0 + 0.14 + k * ((x1 - x0 - 0.28) / 4), z = 5.95 + h2(k, 3) * 0.22;
    m.position.copy(V(x, y0 + 0.01, z)); m.castShadow = m.receiveShadow = false; G.add(m); tongues.push([m, k]);
  }
  const hmax = y1 - 0.08 - (y0 + 0.01);
  const L = new THREE.PointLight(0xffa860, 20 * IL, 0, 1.6); L.position.copy(V((x0 + x1) / 2, y0 + 0.4, FZ + 0.18));
  L.castShadow = true; L.shadow.mapSize.set(512, 512); L.shadow.bias = -0.003; L.shadow.normalBias = 0.02; L.shadow.camera.near = 0.05; G.add(L);
  const Lf = new THREE.PointLight(0xff8a40, 4.5 * IL, 0, 1.05); Lf.position.copy(V((x0 + x1) / 2, y0 + 0.2, FZ - 0.3)); G.add(Lf);
  const Lk = new THREE.PointLight(0xff9a50, 0, 2.6 * FS, 2); Lk.position.copy(V((x0 + x1) / 2, y0 + 0.25, FZ - 0.45)); G.add(Lk);
  anim.push((t) => {
    Lk.intensity = 1.6 * IL * (0.06 * Math.sin(t * 7.3) + 0.04 * Math.sin(t * 13.1 + 1.3) + 0.1);
    MT.fire.map.offset.set(0, -t * 0.4);
    for (const [m, k] of tongues) { const h = hmax * (0.55 + 0.4 * (0.5 + 0.5 * Math.sin(t * (4 + k) + k * 2.1))); m.scale.set(1 + 0.2 * Math.sin(t * 5 + k), h, 0.5); }
  });
}
function buildPour(G, anim) {
  const eh = EH, CY = eh + CH, ytop = 0.22;
  for (const [k, mz] of MZ.entries()) {
    G.add(box(MOULD_X - 0.3, MOULD_X + 0.3, 0, ytop, mz - 0.3, mz + 0.3, MT.furnace, { uv: [0.3, 0.12] }));
    G.add(box(MOULD_X - 0.26, MOULD_X + 0.26, ytop, ytop + 0.012, mz - 0.26, mz + 0.26, MT.flaskTop, { uv: [0.8, 0.8] }));
    const ring = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.04, 14), MT.ironDark)); ring.position.copy(V(MOULD_X, ytop + 0.02, mz)); G.add(ring);
    const cup = new THREE.Mesh(new THREE.CircleGeometry(0.058, 14), MT.cups[k]); cup.rotation.x = -Math.PI / 2; cup.position.copy(V(MOULD_X, ytop + 0.041, mz)); G.add(cup);
  }
  G.add(box(MOULD_X - 0.03, MOULD_X + 0.03, CY - 0.26, CY - 0.2, 0.3, 5.6, MT.iron, { uv: [0.5, 0.5] }));
  const T = new THREE.Group(); G.add(T);
  T.add(box(-0.07, 0.07, CY - 0.32, CY - 0.24, -0.08, 0.08, MT.ironDark));
  T.add(rod([0, eh + 0.42, 0], [0, CY - 0.3, 0], 0.014, MT.ironDark));
  T.add(box(-0.16, 0.16, eh + 0.38, eh + 0.42, -0.015, 0.015, MT.ironDark));
  for (const s of [-1, 1]) T.add(box(s * 0.16 - 0.012, s * 0.16 + 0.012, eh + 0.2, eh + 0.42, -0.015, 0.015, MT.ironDark));
  const pivot = new THREE.Group(); pivot.position.copy(V(0, eh + 0.2, 0)); T.add(pivot);
  const pot = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.32, 18, 1, true), MT.bronze)); pivot.add(pot);
  const base = K.shadowed(new THREE.Mesh(new THREE.CircleGeometry(0.1, 18), MT.bronze)); base.rotation.x = Math.PI / 2; base.position.y = -0.16; pivot.add(base);
  const rim = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.014, 5, 20), MT.bronze)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.16; pivot.add(rim);
  const melt = new THREE.Mesh(new THREE.CircleGeometry(0.115, 18), MT.potMelt); melt.rotation.x = -Math.PI / 2; melt.position.y = 0.13; pivot.add(melt);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.012, 1, 6), MT.pour); stream.castShadow = stream.receiveShadow = false; G.add(stream);
  const cupL = MZ.map((mz) => { const l = new THREE.PointLight(0xff8030, 0, 1.6 * FS, 1.6); l.position.copy(V(MOULD_X, ytop + 0.15, mz)); G.add(l); return l; });
  const potL = new THREE.PointLight(0xffa040, 0, 1.4 * FS, 1.6); G.add(potL);
  const lip = new THREE.Vector3();
  anim.push((t) => {
    const ps = pourState(t + 4), NM = MZ.length;
    T.position.copy(V(MOULD_X, 0, ps.z));
    pivot.rotation.x = -ps.tip * 1.0;
    MT.potMelt.emissiveIntensity = ps.pouring ? 1 : 0.6;
    G.updateMatrixWorld(true);
    potL.position.copy(V(MOULD_X - 0.1, eh - 0.05, ps.z - 0.35)); potL.intensity = (ps.pouring ? 0.9 : 0.35) * IL;
    MZ.forEach((mz, k) => {
      const since = (ps.cyc - (k * 10 + 7) + 10 * NM) % (10 * NM);
      let heat = 0; if (since < 24 || (k === ps.i && ps.pouring)) heat = k === ps.i && ps.pouring ? 1 : Math.max(0.12, 1 - since / 24);
      MT.cups[k].emissiveIntensity = 0.25 + 0.75 * heat; cupL[k].intensity = 0.9 * heat * IL;
    });
    stream.visible = ps.pouring;
    if (ps.pouring) {
      lip.set(0, 0.16, -0.13); pivot.localToWorld(lip); G.worldToLocal(lip);
      setRod(stream, [lip.x, lip.y, -lip.z], [MOULD_X, ytop + 0.045, MZ[ps.i]]);
    }
  });
}
// ---- the works' things, in world metres: flasks, a sand heap, ingots, barrels, crates, tongs on the wall; outside, coal and ingots ----
function buildThings(G, anim) {
  const crate = (X, Z, w, h, m, y0 = 0) => bx(G, X - w / 2, X + w / 2, y0, y0 + h, Z - w * 0.4, Z + w * 0.4, m, 0.5);
  const barrel = (X, Z, r, h) => {
    const b = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 16), MT.iron)); b.position.copy(V(X, h / 2, Z)); G.add(b);
    for (const f of [0.22, 0.78]) { const hp = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r + 0.015, r + 0.015, 0.05, 16), MT.ironDark)); hp.position.copy(V(X, h * f, Z)); G.add(hp); }
  };
  const heap = (X, Z, r, h, m) => { const c = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(r, h, 9, 1), m)); c.position.copy(V(X, h / 2 - 0.02, Z)); G.add(c); };
  const ingots = (X, Z, k) => { for (let l = 0; l < 3; l++) for (let j = 0; j < 3 - l; j++) {
    const y = 0.1 * l, o = (j - (2 - l) / 2) * 0.23;
    G.add(l % 2 ? box(X + o - 0.09, X + o + 0.09, y, y + 0.1, Z - 0.36, Z + 0.36, MT.bronze) : box(X - 0.36, X + 0.36, y, y + 0.1, Z + o - 0.09, Z + o + 0.09, MT.bronze)); } };
  // spare flasks stacked on the right: open frames of boards, two stacks
  for (const [X, Z, n] of [[6.2, 0.4, 3], [6.2, 1.6, 2], [6.2, -2.2, 3]]) for (let i = 0; i < n; i++) { bx(G, X - 0.55, X + 0.55, i * 0.34, i * 0.34 + 0.3, Z - 0.45, Z + 0.45, MT.crate, 0.4); bx(G, X - 0.42, X + 0.42, i * 0.34 + 0.3, i * 0.34 + 0.32, Z - 0.32, Z + 0.32, MT.flaskTop, 0.5); }
  heap(5.2, 3.2, 1.3, 0.9, MT.heap); heap(5.9, 3.7, 0.8, 0.6, MT.heap);
  ingots(5.7, 8.7); ingots(6.0, 9.4);
  barrel(6.3, 5.4, 0.3, 0.8); barrel(6.4, 6.2, 0.3, 0.8); barrel(-6.3, 10.4, 0.3, 0.8); barrel(-6.3, 9.7, 0.3, 0.8);
  crate(-6.1, -2.4, 0.9, 0.7, MT.crate); crate(-6.1, -2.4, 0.7, 0.3, MT.sandBox, 0.7); crate(-6.2, 7.6, 0.9, 0.7, MT.crate); crate(-6.1, 12.2, 0.8, 0.6, MT.crate);
  heap(-3.0, 11.8, 1.1, 0.7, MT.heap);
  for (const Z of [7.0, 8.4, 9.8, 11.2]) {                                                  // tongs on hooks on the right wall
    const x = WX[1] - 0.05, hook = [x, 2.2, Z];
    bx(G, x - 0.02, WX[1], 2.17, 2.23, Z - 0.03, Z + 0.03, MT.ironDark);
    cyl(G, hook, [x, 0.95, Z - 0.05], 0.02, MT.iron, 5);
    const arm = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 5), MT.iron)); G.add(arm);
    anim.push((t) => setRod(arm, hook, [x - 0.02, 1.05 + 0.04 * Math.sin(t * 0.9 + Z), Z + 0.16 + 0.08 * Math.sin(t * 0.7 + Z * 2)]));
  }
  // outside: a coal heap, ingots and barrels by the door, the iron band round the chimney
  heap(-13, 5, 3.6, 2.3, MT.coal); heap(-10.4, 8.4, 2.2, 1.4, MT.coal);
  ingots(4.4, 14.9); ingots(4.9, 15.6); barrel(-4.2, 14.9, 0.32, 0.85); barrel(-4.9, 14.5, 0.32, 0.85);
}
// ---- the stack above the furnace, up through the roof ------------------------------------------------------------------
function buildMonitor(G) {                                                              // the ridge monitor: an open louvred lantern along the ridge
  const z0 = WZ[0] - 0.4, z1 = WZ[1] + 0.4, y0 = RIDGE + 0.05, y1 = y0 + 1.1;
  for (let z = z0; z <= z1 + 0.01; z += 1.6) { bx(G, -1.3, -1.2, y0, y1, z - 0.05, z + 0.05, MT.ironDark, 0.4); bx(G, 1.2, 1.3, y0, y1, z - 0.05, z + 0.05, MT.ironDark, 0.4); }
  for (const x of [-1.25, 1.25]) for (const y of [y0 + 0.35, y0 + 0.7]) bx(G, x - 0.05, x + 0.05, y, y + 0.05, z0, z1, MT.ironDark, 0.4);
  G.add(poly([[-1.8, y1, z0 - 0.4], [1.8, y1, z0 - 0.4], [1.8, y1, z1 + 0.4], [-1.8, y1, z1 + 0.4]], MT.slate, { uv: [0.8, 0.8], face: [0, 1, 0] }));
  bx(G, -1.8, 1.8, y1 - 0.06, y1, z0 - 0.4, z1 + 0.4, MT.ceil, 0.6);
}
function buildChimney(G) {
  const zc = FO.z + 0.25 * FS - 0.1, xa = WX[0] - 0.1, xb = WX[0] + 0.95;
  bx(G, xa - 0.15, xb, 5.0, 14.6, zc, zc + 1.46, MT.brickD, 0.48);
  bx(G, xa - 0.3, xb + 0.15, 14.6, 15.0, zc - 0.15, zc + 1.61, MT.stoneTop, 0.5);
  for (const y of [7.4, 9.8, 12.2]) bx(G, xa - 0.22, xb + 0.07, y, y + 0.14, zc - 0.07, zc + 1.53, MT.ironDark, 0.4);
}
// materials beyond steel and wood, and the hero: a great ladle on the crane, tilted, pouring a bright stream before the open door
function buildMaterials(G, anim) {
  // marble dais under the hero, with a brass ring and a tiled surround
  const cx = -1.5, cz = 5.0;
  const ring = (r0, r1, y0, y1, m, seg = 40) => { const me = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r1, r1, y1 - y0, seg), m)); me.position.copy(V(cx, (y0 + y1) / 2, cz)); G.add(me); return me; };
  ring(0, 3.4, 0, 0.04, MT.tile, 40); ring(0, 2.6, 0, 0.055, MT.marble, 40); ring(0, 2.64, 0.055, 0.065, MT.brass, 40); ring(0, 2.5, 0.065, 0.07, MT.marble, 40);
  // the ladle on the crane: a hook block on a cross beam, two chains, the bowl tilted on its trunnions
  bx(G, -6.5, 6.5, 5.0, 5.25, 4.85, 5.2, MT.iron, 0.5); bx(G, cx - 0.35, cx + 0.35, 4.7, 5.0, cz - 0.2, cz + 0.2, MT.brass, 0.4);
  for (const s of [-1, 1]) cyl(G, [cx, 4.75, cz + s * 0.15], [cx, 3.4, cz + s * 2.05], 0.05, MT.ironDark, 6);
  const H = new THREE.Group(); H.position.copy(V(cx, 3.4, cz)); G.add(H);
  const bowl = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(2.2, 1.5, 3.0, 24, 3, true), MT.brass)); bowl.position.y = -0.5; bowl.material.side = THREE.DoubleSide; H.add(bowl);
  const base = K.shadowed(new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), MT.brass)); base.rotation.x = Math.PI / 2; base.position.y = -2.0; H.add(base);
  for (const [y, r] of [[1.0, 2.2], [-0.5, 1.85], [-1.8, 1.55]]) { const t = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(r, 0.07, 6, 28), MT.ironDark)); t.rotation.x = Math.PI / 2; t.position.y = y; H.add(t); }
  const melt = new THREE.Mesh(new THREE.CircleGeometry(2.1, 24), MT.hstream); melt.rotation.x = -Math.PI / 2; melt.position.y = 0.7; H.add(melt);
  for (const s of [-1, 1]) { const pin = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.5, 8), MT.ironDark)); pin.rotation.x = Math.PI / 2; pin.position.set(0, 0, s * 2.15); H.add(pin); }
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.07, 1, 8), MT.hstream); stream.castShadow = stream.receiveShadow = false; G.add(stream);
  const pool = new THREE.Mesh(new THREE.CircleGeometry(0.75, 16), MT.hstream); pool.rotation.x = -Math.PI / 2; G.add(pool);
  const PL_ = new THREE.PointLight(0xff9a40, 14, 11, 1.4); G.add(PL_);
  const lip = new THREE.Vector3();
  anim.push((t) => {
    H.rotation.z = -0.42 - 0.04 * Math.sin(t * 0.8); G.updateMatrixWorld(true);
    lip.set(2.2, 1.0, 0); H.localToWorld(lip); G.worldToLocal(lip);
    setRod(stream, [lip.x, lip.y, -lip.z], [lip.x + 0.25, 0.08, cz]); stream.scale.x = stream.scale.z = 1 + 0.12 * Math.sin(t * 9);
    pool.position.copy(V(lip.x + 0.25, 0.09, cz)); PL_.position.copy(V(lip.x + 0.2, 0.7, cz)); PL_.intensity = 13 + 2 * Math.sin(t * 7);
  });
  // cloth banners from the runways, a lit control panel with screens and neon, paper plans, crystals at the door, hazard enamel, tiled wainscot
  for (const [x, z, m, k] of [[-6.3, 1.5, MT.cloth, 0], [-6.3, 10.5, MT.clothB, 1], [6.3, 1.5, MT.clothB, 2], [6.3, 6, MT.cloth, 3], [6.3, 10.5, MT.clothB, 4]]) {
    const b = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.6, 4, 6), m); b.position.copy(V(x, 3.6, z)); b.rotation.y = Math.PI / 2; b.receiveShadow = true; G.add(b);
    const rod_ = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 6), MT.brass); rod_.rotation.x = Math.PI / 2; rod_.position.copy(V(x, 4.92, z)); G.add(rod_);
    anim.push((t) => { b.rotation.y = Math.PI / 2 + 0.05 * Math.sin(t * 0.9 + k * 1.7); });
  }
  bx(G, 6.55, 7.0, 0.9, 2.4, 2.9, 3.95, MT.panel, 0.5);
  for (const [z0, m] of [[3.0, MT.screenG], [3.5, MT.screenA]]) bx(G, 6.5, 6.56, 1.6, 2.2, z0, z0 + 0.4, m, 0.4);
  bx(G, 6.5, 6.56, 1.1, 1.18, 2.95, 3.9, MT.neon, 0.5);
  for (const z of [11.5, 12.2]) { const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.85), MT.paper); sh.position.copy(V(6.94, 1.6, z)); sh.rotation.y = -Math.PI / 2; G.add(sh); }
  for (const [x, z] of [[-3.5, 12.4], [3.5, 12.4], [-3.2, 8.6]]) for (const [dx, dz, h, r, tilt] of [[0, 0, 1.2, 0.2, 0], [0.3, 0.1, 0.8, 0.15, 0.3], [-0.28, 0.05, 0.65, 0.14, -0.35], [0.1, -0.25, 0.9, 0.15, 0.2]]) {
    const c = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(r, h, 5), MT.crystal)); c.position.copy(V(x + dx, h / 2, z + dz)); c.rotation.z = tilt; G.add(c); }
  bx(G, -2.6, 2.6, DOOR.y1 + 0.25, DOOR.y1 + 0.55, WZ[1] - 0.05, WZ[1] + 0.02, MT.hazard, 0.5);
  bx(G, 6.9, 7.02, 0, 1.0, -3.6, 13, MT.tile, 0.4); bx(G, -7.02, -6.9, 0, 1.0, -3.6, 5.5, MT.tile, 0.4);
}
// ---- Y: floor pattern, the runner traces (hot code as glowing circuit lines in the floor), crane, pipes, shelves, puddles ----------
function buildY(G, anim) {
  const th = 0.025;
  bx(G, -2.2, 2.2, 0, 0.02, 4.6, 13, MT.flag, 0.5);
  bx(G, -6.6, 2.8, 0, 0.02, 5.0, 6.4, MT.plate, 0.35);
  bx(G, -6.6, -4.6, 0, 0.02, -3.6, 5.0, MT.plate, 0.35);
  for (const [x, z, r] of [[-1.2, 4.3, 0.55], [-3.9, 1.0, 0.45], [2.4, 7.2, 0.7], [0.8, 9.5, 0.6], [-5.6, 6.8, 0.5]]) {
    const p = new THREE.Mesh(new THREE.CircleGeometry(r, 14), MT.puddle); p.rotation.x = -Math.PI / 2; p.scale.set(1.5, 1, 1); p.position.copy(V(x, 0.04, z)); G.add(p);
  }
  const zR = 3.2, X0 = -5.4, tr = (x0, x1, z0, z1) => G.add(box(x0, x1, 0, 0.075, z0, z1, MT.trace, { uv: [0.5, 0.5] }));
  tr(X0, 2.3, zR - 0.03, zR + 0.03);
  for (let k = 0; k < MZ.length; k++) { const x = FO.x - MZ[k] * FS; tr(x - 0.03, x + 0.03, 2.72, zR); G.add(box(x - 0.12, x + 0.12, 0, 0.075, zR - 0.12, zR + 0.12, MT.trace, { uv: [0.5, 0.5] })); }
  tr(-5.4, -5.34, 3.2, 5.0); tr(-5.4, -2.0, 4.96, 5.02); tr(-2.06, -2.0, 4.96, 6.2);
  G.add(box(-2.4, -1.6, 0, 0.075, 6.2, 6.5, MT.trace, { uv: [0.5, 0.5] }));
  buildMaterials(G, anim);
  const toks = []; for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.1), MT.token); G.add(m); toks.push(m); }
  anim.push((t) => toks.forEach((m, k) => { const u = (t * 0.35 + k / 6) % 1, x = X0 + u * (2.3 - X0); m.position.copy(V(x, 0.1, zR)); }));
  for (const s of [-1, 1]) { const x = s * 6.5; bx(G, x - 0.15, x + 0.15, 5.0, 5.3, -4, 13, MT.ironDark, 0.5); bx(G, x - 0.2, x + 0.2, 5.3, 5.36, -4, 13, MT.iron, 0.5);
    for (const z of [-3, 1.5, 6, 10.5]) bx(G, x - 0.25, x + 0.25, 4.55, 5.0, z - 0.2, z + 0.2, MT.stoneTop, 0.5); }
  bx(G, -6.5, 6.5, 5.0, 5.25, 8.0, 8.35, MT.iron, 0.5);
  bx(G, 3.0, 3.5, 4.55, 5.0, 8.0, 8.35, MT.ironDark, 0.4); for (let y = 3.0; y < 4.55; y += 0.18) bx(G, 3.22, 3.28, y, y + 0.12, 8.12, 8.2, MT.iron, 0.3); bx(G, 3.05, 3.45, 2.6, 3.0, 8.0, 8.35, MT.ironDark, 0.4);
  for (const y of [3.3, 3.6]) cyl(G, [6.7, y, -3.6], [6.7, y, 12.6], 0.1, MT.iron, 10);
  for (let z = -3; z < 12.6; z += 1.5) for (const y of [3.3, 3.6]) bx(G, 6.55, 6.85, y - 0.14, y + 0.14, z - 0.04, z + 0.04, MT.ironDark, 0.3);
  for (const x of [-4.5, -1.5, 1.5, 4.5]) { bx(G, x - 1.1, x + 1.1, 0, 0.9, -3.6, -2.5, MT.crate, 0.5); bx(G, x - 1.0, x + 1.0, 0.9, 0.96, -3.5, -2.6, MT.floor, 0.5); }
  for (let k = 0; k < 4; k++) { const x = -3 + k * 2; const lad = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.4, 12, 1, true), MT.bronze)); lad.position.copy(V(x, 0.2, -2.0)); G.add(lad); }
  for (const y of [1.2, 2.0, 2.8]) { bx(G, -6.6, -6.0, y, y + 0.06, 6.0, 12.4, MT.timber, 0.5); for (let z = 6.4; z < 12.2; z += 0.9) bx(G, -6.5, -6.15, y + 0.06, y + 0.36, z, z + 0.45, MT.sandBox, 0.4); }
  for (const s of [-1, 1]) bx(G, s > 0 ? 6.9 : -7.15, s > 0 ? 7.15 : -6.9, 3.2, 3.32, -4, 13, MT.stoneTop, 0.5);
  bx(G, -5.0, -3.6, 0, 0.5, 5.6, 7.0, MT.ironDark, 0.4);
  G.add(poly([[-4.9, 0.42, 5.7], [-3.7, 0.42, 5.7], [-3.7, 0.42, 6.9], [-4.9, 0.42, 6.9]], MT.puddle, { uv: [1, 1], face: [0, 1, 0] }));
  for (const [x, z] of [[-3.0, 8.8], [3.0, 5.8], [0, 11.8]]) {
    cyl(G, [x, 6.0, z], [x, 5.3, z], 0.01, MT.ironDark, 4);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), MT.token); bulb.position.copy(V(x, 5.2, z)); G.add(bulb);
    const L = new THREE.PointLight(0xffb070, 9, 9, 1.6); L.position.copy(V(x, 5.1, z)); G.add(L);
  }
}
// ---- titles (round 15): the layer's name built into the hall, one group per variant; paint() shows only the chosen one --------
const TITLE_REC = 'T4', NAME = 'JIT compiler';
let TXT = NAME.toUpperCase(); // set per build from the owner's letter case (TK.cased)
// lettering on a canvas, snapped to two colours (no grey fringes for the palette to pick odd colours from); returns the texture
// and its size in texels. lines: [[text, font, dy]]; border: a rim line inset by `rim` texels
function letterTex({ lines, w, h, fg, bg, rim = 0, rimW = 2, track = 0 }) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.textAlign = 'center';
  if ('letterSpacing' in g) g.letterSpacing = track + 'px';
  for (const [text, font, base] of lines) { g.font = font; if (!(g.measureText(text).width > 0)) throw new Error(`jit/y3t: font did not measure: ${font}`); g.fillText(text, w / 2 + track / 2, base); }
  if (rim) { g.fillRect(rim, rim, w - 2 * rim, rimW); g.fillRect(rim, h - rim - rimW, w - 2 * rim, rimW); g.fillRect(rim, rim, rimW, h - 2 * rim); g.fillRect(w - rim - rimW, rim, rimW, h - 2 * rim); }
  const img = g.getImageData(0, 0, w, h), F = new THREE.Color(fg), Bc = new THREE.Color(bg);
  const fgc = [F.r, F.g, F.b].map((v) => Math.round(v * 255)), bgc = [Bc.r, Bc.g, Bc.b].map((v) => Math.round(v * 255));
  for (let i = 0; i < img.data.length; i += 4) { const q = img.data[i] > 110 ? fgc : bgc; img.data[i] = q[0]; img.data[i + 1] = q[1]; img.data[i + 2] = q[2]; img.data[i + 3] = 255; }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace; t.userData.colour = true; return t;
}
function textWidth(text, font, track = 0) { const g = document.createElement('canvas').getContext('2d'); g.font = font; if ('letterSpacing' in g) g.letterSpacing = track + 'px'; const w = g.measureText(text).width; if (!(w > 0)) throw new Error(`jit/y3t: font did not measure: ${font}`); return w; }
// a lettered face: a plane of w x h metres facing the near end of the hall (the picked shot's camera)
function face(G, m, cx, cy, cz, w, h, segs = 1) { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h, segs, 1), m); me.position.copy(V(cx, cy, cz)); me.receiveShadow = true; G.add(me); return me; }
function caged(G, x, y, z, k = 4, range = 5) {                                                     // a caged lamp: bulb, wire guard and its light
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), MT.token); bulb.position.copy(V(x, y, z)); G.add(bulb);
  for (const a of [0, Math.PI / 2]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.012, 4, 10), MT.ironDark); r.position.copy(V(x, y, z)); r.rotation.y = a; G.add(r); }
  const L = new THREE.PointLight(0xffc890, k, range, 1.6); L.position.copy(V(x, y - 0.05, z)); G.add(L); return L;
}
function buildTitles(scene, anim) {
  const B = (n) => PAL.band(n), out = {};
  TXT = TK.cased('jit', NAME, 'upper');
  const group = (id, fn) => { const g = new THREE.Group(); fn(g); scene.add(g); out[id] = g; };
  // T1: a works' enamel sign, white with a blue rim and blue letters, hung on two long chains from the nearest roof truss, a lamp over it
  group('T1', (G) => {
    const font = '400 16px "Silkscreen"', tw = textWidth(TXT, font, 1), PX = 40;                   // 40 texels a metre: a texel just under a screen pixel here
    const w = Math.ceil(tw + 16), h = 18, wm = w / PX, hm = h / PX, cx = 1.2, yt = 4.0, z = -0.2;
    const m = mat(B('enamel'), '#ffffff', { map: letterTex({ lines: [[TXT, font, 14]], w, h, fg: '#1c3c84', bg: '#eef6ff', rim: 2, rimW: 1, track: 1 }), flat: '#eef6ff' });
    bx(G, cx - wm / 2 - 0.02, cx + wm / 2 + 0.02, yt - hm - 0.02, yt + 0.02, z, z + 0.03, MT.panel, 0.4);
    face(G, m, cx, yt - hm / 2, z - 0.004, wm, hm);
    for (const s of [-1, 1]) { const x = cx + s * (wm / 2 - 0.3); cyl(G, [x, yt, z + 0.015], [x, 5.66, z + 0.015], 0.012, MT.ironDark, 4); }
    bx(G, cx - 0.02, cx + 0.02, yt, yt + 0.04, z - 0.5, z, MT.ironDark, 0.3);                       // the lamp's arm, out over the sign
    caged(G, cx, yt + 0.0, z - 0.5, 2.6, 2.4);
  });
  // T2: a painted cloth banner, crimson with pale letters, tied by its corners to a rope strung between the two crane runways
  group('T2', (G) => {
    const font = '700 15px "Silkscreen"', tw = textWidth(TXT, font, 1), PX = 22;
    const w = Math.ceil(tw + 24), h = 16, wm = w / PX, hm = h / PX, cx = 1.2, yt = 4.98, z = 1.5;
    cyl(G, [-6.35, 5.06, z], [6.35, 5.06, z], 0.012, MT.ironDark, 4);
    const m = mat(B('cloth'), '#ffffff', { map: letterTex({ lines: [[TXT, font, 13]], w, h, fg: '#fff0f4', bg: '#c02c5c', track: 1 }), flat: '#c02c5c', side: THREE.DoubleSide });
    const P = new THREE.Group(); P.position.copy(V(cx, yt + 0.06, z)); G.add(P);
    const cl = new THREE.Mesh(new THREE.PlaneGeometry(wm, hm, 12, 2), m); cl.position.y = -0.06 - hm / 2; cl.receiveShadow = true; P.add(cl);
    const pos = cl.geometry.attributes.position, base = Float32Array.from(pos.array);
    for (const s of [-1, 1]) cyl(G, [cx + s * wm / 2, yt, z], [cx + s * wm / 2, 5.06, z], 0.01, MT.ironDark, 4);
    anim.push((t) => {                                                                               // a slow ripple in the cloth and a slight swing
      for (let i = 0; i < pos.count; i++) { const x = base[i * 3], y = base[i * 3 + 1]; pos.array[i * 3 + 2] = 0.05 * Math.sin(x * 1.3 + t * 1.1) * (0.6 + 0.4 * (hm / 2 - y) / hm); }
      pos.needsUpdate = true; cl.geometry.computeVertexNormals(); P.rotation.x = 0.04 * Math.sin(t * 0.7);
    });
  });
  // T3: a bay sign: a yellow steel plate with black letters on two lines, hung on a bracket arm off the right crane runway
  group('T3', (G) => {
    const f1 = '700 16px "Silkscreen"', f2 = '400 16px "Silkscreen"', PX = 29;
    const w = Math.ceil(Math.max(textWidth('COMPILER', f2), textWidth('JIT', f1)) + 16), h = 30, wm = w / PX, hm = h / PX;
    const x1 = 6.1, cx = x1 - wm / 2, yt = 4.45, z = 0.3;
    const m = mat(B('wall'), '#ffffff', { map: letterTex({ lines: [['JIT', f1, 13], ['COMPILER', f2, 26]], w, h, fg: '#1a1224', bg: '#ffd870', rim: 1, rimW: 1 }), flat: '#ffd870' });
    bx(G, cx - wm / 2 - 0.03, cx + wm / 2 + 0.03, yt - hm - 0.03, yt + 0.03, z, z + 0.05, MT.ironDark, 0.4);
    face(G, m, cx, yt - hm / 2, z - 0.005, wm, hm);
    bx(G, cx - wm / 2 - 0.1, 6.65, 4.92, 5.0, z - 0.03, z + 0.08, MT.ironDark, 0.4);                // the arm, bolted under the runway
    cyl(G, [5.2, 4.96, z + 0.02], [6.95, 4.5, z + 0.02], 0.025, MT.ironDark, 5);                      // its knee brace to the window lintel
    for (const s of [-1, 1]) { const x = cx + s * (wm / 2 - 0.2); cyl(G, [x, yt, z + 0.02], [x, 4.92, z + 0.02], 0.012, MT.ironDark, 4); }
    for (const s of [-1, 1]) { const X = cx + s * wm * 0.3; bx(G, X - 0.02, X + 0.02, 4.86, 4.92, z - 0.8, z, MT.ironDark, 0.3); cyl(G, [X, 4.89, z - 0.78], [X, 4.62, z - 0.78], 0.01, MT.ironDark, 4); caged(G, X, 4.5, z - 0.78, 4, 3); }   // two lamps on arms, out over the sign
  });
  // T4: the foundry's own cast letters: bronze block letters bolted along a plate fixed to the face of the crucible's rail
  // girder, two lamps under it. Round 16 (owner: "make it a bit more contrasty for readability"): the plate is blackened
  // iron, the letters polished bronze with a faint warm glow off the pour, standing further proud, and the lamps brighter.
  // T5: the same casting in the game's title face (in its designed case, 'JIT compiler'), one block a font pixel.
  const plateMat = mat(B('iron'), '#1c1626', { flat: '#1c1626' });
  const bronze = mat(B('bronze'), '#ffe8a0', { map: MT.brass.map, flat: '#ffd070', phong: true, shininess: 120, specular: 0xfff0c0 });
  bronze.emissive = new THREE.Color('#7a4410'); bronze.emissiveIntensity = 0.5;
  const cast = (G, mask, PXM) => {
    const tw = mask.w, rows = mask.h, on = (x, y) => mask.bits[y * tw + x] === 1;
    const zr = FO.z + MOULD_X * FS, zf = zr - 0.12, cx = -0.6, x0 = cx - (tw * PXM) / 2, yTop = 5.5, pad = 0.12, yb = yTop - rows * PXM - pad;
    bx(G, x0 - pad, x0 + tw * PXM + pad, yb, 5.62, zf - 0.03, zf, plateMat, 0.4);
    for (let y = 0; y < rows; y++) for (let x = 0; x < tw; x++) if (on(x, y)) { const X = x0 + x * PXM, Y = yTop - y * PXM; bx(G, X, X + PXM, Y - PXM, Y, zf - 0.11, zf - 0.03, bronze, 0.3); }
    for (const X of [x0 - 0.06, cx, x0 + tw * PXM + 0.06]) { bx(G, X - 0.02, X + 0.02, yb - 0.04, yb, zf - 0.5, zf, MT.ironDark, 0.3); cyl(G, [X, yb - 0.02, zf - 0.48], [X, yb - 0.45, zf - 0.48], 0.01, MT.ironDark, 4); caged(G, X, yb - 0.57, zf - 0.48, 4.2, 3.2); }
  };
  group('T4', (G) => cast(G, TK.mask(TXT, { font: 'Silkscreen', px: 8, weight: 400, threshold: 0.5 }), 0.1));
  group('T5', (G) => cast(G, TK.mask(TK.cased('jit', NAME, 'as'), { font: 'nullion' }), 0.075));
  return out;
}
// ---- the world: terrain and river, the works, the furnace set, light --------------------------------------------------------
let W0 = null;
TK.onCase('jit', () => { W0 = null; });
function world() {
  init(); if (W0) return W0;
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildTerrain(G);
  { // the yard round the works and the quay
    const yard = (pts) => G.add(poly(pts, MT.yard, { uv: [2.4, 2.4], face: [0, 1, 0] })), XL = WX[0] - WT, XR = WX[1] + WT;
    yard([[-60, 0, WZ[0] - 3], [60, 0, WZ[0] - 3], [60, 0, WZ[0] - WT], [-60, 0, WZ[0] - WT]]);
    yard([[-60, 0, WZ[0] - WT], [XL, 0, WZ[0] - WT], [XL, 0, QZ], [-60, 0, QZ]]);
    yard([[XR, 0, WZ[0] - WT], [60, 0, WZ[0] - WT], [60, 0, QZ], [XR, 0, QZ]]);
    yard([[XL, 0, WZ[1] + WT], [XR, 0, WZ[1] + WT], [XR, 0, QZ], [XL, 0, QZ]]);
    { // a timber jetty on the far bank, and a stone landing stage on the works' side
      bx(G, -4, 4, -0.9, 0.5, 24, 41, MT.crate, 0.6); bx(G, -4.1, 4.1, 0.5, 0.58, 24, 41, MT.timber, 0.6);
      for (const x of [-3.8, 3.8]) for (const z of [24.2, 28, 32, 36, 39]) bx(G, x - 0.12, x + 0.12, -1.4, 1.0, z - 0.12, z + 0.12, MT.ironDark, 0.4);
    }
    bx(G, -60, 60, RIVER_Y - 0.4, 0, QZ, QZ + 0.7, MT.stone, 1.2);
    bx(G, -60, 60, -0.1, 0.35, QZ - 0.05, QZ + 0.35, MT.stoneTop, 1.2);
    RIVER = K.waterSurface(-400, 400, QZ + 0.7, RIVER_Z1 + 2, RIVER_Y, MT.water, MT.foam, { edges: 's', edgeW: 0.25 }); G.add(RIVER.group);
    G.add(poly([[-300, -0.05, -190], [300, -0.05, -190], [300, -0.05, QZ - 0.5], [-300, -0.05, QZ - 0.5]], MT.slope, { uv: [6, 6], face: [0, 1, 0] }));
    anim.push((t) => RIVER.tick(t));
  }
  buildHall(G); buildThings(G, anim); buildY(G, anim); buildChimney(G); buildMonitor(G);
  const F = new THREE.Group(); F.scale.setScalar(FS); F.rotation.y = Math.PI / 2; F.position.copy(V(FO.x, 0, FO.z)); scene.add(F);
  buildFurnace(F, anim); buildPour(F, anim);
  const TG = buildTitles(scene, anim);
  // the pour's rail hangs from a beam under the trusses
  { const zr = FO.z + MOULD_X * FS, y = (EH + CH - 0.2) * FS;
    bx(G, WX[0], FO.x - 0.3 * FS, y + 0.3, y + 0.55, zr - 0.1, zr + 0.1, MT.ironDark, 0.5);
    for (let x = -5.4; x < FO.x - 0.4 * FS; x += 1.4) bx(G, x - 0.05, x + 0.05, y, y + 0.3, zr - 0.04, zr + 0.04, MT.iron, 0.4); }
  const SUN = K.sun(scene, { toSun: [-0.3, 0.45, 0.85], colour: 0xfff0dc, intensity: 4.6, centre: [0, 3, 5], size: 24, depth: 90, mapSize: 2048, bias: -0.0006, normalBias: 0.04 });
  scene.add(new THREE.HemisphereLight(0xc4c0f4, 0x7a5a7c, 1.1));
  { const rim = new THREE.DirectionalLight(0x9aa8ff, 0.7); rim.position.copy(V(6, 7, 14)); scene.add(rim); }
  scene.fog = new THREE.Fog(0xb8d0e4, 90, 520);
  const sky = K.skyDome(scene, { top: '#4a82c0', mid: '#8cbce4', horizon: '#dceaf4', cloud: '#ffffff', cloudShade: '#a8bacc', cover: 0.6 });
  W0 = { scene, SUN, TG, update: (t) => { sky.t = t; for (const a of anim) a(t); } };
  return W0;
}
function camFor(p) {
  const cam = new THREE.PerspectiveCamera();
  K.pinhole(cam, { vx: p.vx, vy: p.vy, f: p.f, eye: p.eye, ex: p.ex, ez: p.ez, near: 0.15, far: 900 });
  if (p.yaw) { cam.position.set(p.ex, p.eye, -p.ez); cam.lookAt(p.ex + Math.sin(p.yaw) * 10, p.eye, -p.ez - Math.cos(p.yaw) * 10); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); }
  return cam;
}
const DEG = Math.PI / 180;
function setSun(L, toSun) { const d = new THREE.Vector3(toSun[0], toSun[1], -toSun[2]).normalize(), c = V(0, 3, 5); L.position.copy(c).addScaledVector(d, 45); L.updateMatrixWorld(); }
function paint(img, fl, P, t, mask) {
  const w = world();
  { const cur = window.SP_TITLE?.['jit'] ?? TITLE_REC; if (!w.TG[cur]) throw new Error(`jit/y3t: no title ${cur}`); for (const k in w.TG) w.TG[k].visible = k === cur; }
  w.update(fl.motion === false ? 14 : t); setSun(w.SUN, P.sun ?? [-0.3, 0.45, 0.85]);
  if (window.SP_MODE === 'props') P3.furnish('jit/y3t', w.scene, camFor(P), fl.motion === false ? 14 : t, { K, PAL, R }); // the props page: critters (props3t/jit.critters.js)
  return K.frame(w.scene, camFor(P), img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.03, edge: 0.45, crease: 0.16, ao: 0.4 });
}
// the shots: a pinhole with a yaw, a sun for the time of day, and the floor the props stand on as screen rectangles
const IN = [-0.3, 0.45, 0.85], OUT = [0.3, 0.5, 0.8], SIDE = [0.7, 0.5, 0.25], LEFT = [-0.6, 0.5, 0.3];
const THUMBS = [
  { label: 'inside from the near end, the great door open on the valley', sun: IN, ex: 1.2, ez: -3.3, eye: 1.7, yaw: 0, f: 105, vx: 150, vy: 84, floors: [{ name: 'sand, left', sy: [130, 168], sx: [4, 124], n: 3 }, { name: 'sand, right', sy: [130, 168], sx: [176, 296], n: 2 }] },
  { label: 'from the far bank across the river, the works and the door', sun: OUT, ex: 1.5, ez: 39.5, eye: 2.1, yaw: 180 * DEG, f: 270, vx: 150, vy: 104, floors: [{ name: 'jetty', sy: [150, 168], sx: [80, 224], n: 3 }] },
  { label: 'the furnace mouth and the pour, slanting across the flasks', sun: IN, ex: 3.4, ez: -0.8, eye: 1.3, yaw: -62 * DEG, f: 130, vx: 150, vy: 84, floors: [{ name: 'sand', sy: [135, 168], sx: [4, 296], n: 4 }] },
  { label: 'from inside the door, out over the valley', sun: IN, ex: -1.8, ez: 7.0, eye: 1.7, yaw: 0, f: 95, vx: 150, vy: 80, floors: [{ name: 'sand', sy: [125, 168], sx: [4, 296], n: 4 }] },
  { label: 'a gallery under the trusses, roof lights throwing patches', sun: IN, ex: 5.0, ez: -3.6, eye: 4.5, yaw: -18 * DEG, f: 92, vx: 150, vy: 70, eyeFloor: 4.5, floors: [{ name: 'sand, below', sy: [112, 168], sx: [4, 296], n: 4 }] },
  { label: 'low, the stream into a cup', sun: IN, ex: -1.4, ez: 0.0, eye: 1.0, yaw: 52 * DEG, f: 190, vx: 150, vy: 100, floors: [{ name: 'sand', sy: [125, 168], sx: [4, 296], n: 4 }] },
  { label: 'along the quay, the works front with its door aglow, the chimney behind', sun: OUT, ex: 13.5, ez: 15.4, eye: 1.8, yaw: 247 * DEG, f: 80, vx: 150, vy: 106, floors: [{ name: 'quay', sy: [134, 168], sx: [4, 296], n: 4 }] },
];
SCENES['jit/y3t'] = {
  name: 'The valley foundry: Y, violet hall with molten traces (three.js)',
  title: 'JIT: the bronze foundry at the valley floor, a furnace, a pour and the river through the great door (three.js)',
  card: 'Y = X made richer: the hall turns violet (plum brick with soot and glazed headers, blue-violet iron and slate) so the molten orange is the only warm thing; checker-plate and flagged floors, wet puddles that catch the fire, crane runways, blast pipes, sand bins, shelves, caged lamps, and the abstract blend: glowing runner traces in the floor from furnace to each flask with tokens running along them. X text:  Band 2 of the mountain, the valley floor works: brick, cast iron, sand and slate, lit by daylight through a great door and roof lights and by the furnace itself. A foundry hall by the river: the cupola furnace stands against the long wall with its fire only in its mouth, the crucible runs along its rail over a row of sand flasks and pours into each in turn, trusses and roof lights above, and at the far end the great door stands open on the river valley, the far bank, spruce and snow peaks. Camera: seven views, inside, outside, close on the pour, high under the roof. Hot code becomes native code; here hot metal becomes the cast. Titles were added in round 15 (titles): the name in four forms in the hall, and the recommended one, cast bronze letters on the rail girder, is shown by default.',
  layer: 'jit',
  titleCase: true,
  mode: 'rgb6',
  ramps: (({ critter, ...set }) => set)(R), // the critters' colours stay out of the set piece's re-snap palette (grade.js gradePalette)
  s2: { default: 0.84 },
  takes: [
    { id: 'XF1', name: 'A works building by the river', area: 'form', refs: ['r4', 'r10', 'r9'],
      seen: 'Foundry and rolling-mill sheds are tall brick halls with iron trusses and roof lights (r10), furnaces and chimneys at the river (r9).',
      rule: 'Band 2 is told by brick, iron and slate, a building, a chimney and the river, not by props.',
      apply: 'A brick hall with tall windows, piers, iron trusses, a slate roof with open roof lights, a brick chimney through the roof, a stone quay and the river.' },
    { id: 'XF2', name: 'The pour stays', area: 'motion', refs: ['r1', 'r2', 'r3'],
      seen: 'A thin stream from a hanging ladle into a cup on a sand mould (r1, r2, r3).',
      rule: 'Everything hot sits inside what holds it: the fire in the furnace mouth, the melt in the crucible, the stream between lip and cup.',
      apply: 'A3T\'s furnace and pour, built at its own size and scaled up in a group laid along the left wall; the crucible runs the rail and tips over each flask.' },
    { id: 'XF3', name: 'The great door, backlit', area: 'light', refs: ['r3', 'r10'],
      seen: 'A tall opening at the end of a dim shed is the brightest thing in it (r3, r10).',
      rule: 'The far end is the daylight: the door stands open on the valley, the hall is dim and warm, the furnace is the only other bright thing.',
      apply: 'A sun placed per shot with a shadow map; the door and roof lights are real openings, so the floor takes a bright patch through each.' },
    { id: 'XF4', name: 'Sand, brick, iron, slate', area: 'texture', refs: ['r7', 'r8'],
      seen: 'Old brick with deep mortar (r7), streaked steel (r8).',
      rule: 'One step of contrast: brick courses, raked sand, mottled iron, slate courses; shape and shadow carry the rest.',
      apply: '16 to 64 px tiled canvas textures; the river is the kit\'s water.' },
    { id: 'XF5', name: 'Orange fire in a cool daylit room', area: 'palette', refs: ['r1', 'r5'],
      seen: 'Orange metal and fire against cool blue shade (r1, r5).',
      rule: 'The shade falls to indigo, the fire and bronze keep A3T\'s ramps, the daylight and sky are the cool counterweight.',
      apply: 'One band per material; shadow ends of the ramps tinted indigo; sky is band 0.' },
    { id: 'XF6', name: 'Seven different views', area: 'form', refs: ['r3', 'r9'],
      seen: 'A foundry is seen from inside, from across the river, from a gallery.',
      rule: 'Thumbs differ in place and angle, not only lens.',
      apply: 'A camera with a yaw and a sun per shot; props stand on sand, bank or yard in each shot.' },
  ],
  titles: [
    { id: 'T1', name: 'Enamel works sign', how: 'A white enamel sign with a blue rim and blue letters, like an old works or station sign, hung on two long chains from the nearest roof truss with a lamp over it.' },
    { id: 'T2', name: 'Painted cloth banner', how: 'A crimson cloth banner with pale painted letters, like a works banner, tied to a rope strung across the hall between the two crane runways; it ripples and sways a little.' },
    { id: 'T3', name: 'Bay sign on the runway', how: 'A yellow-painted steel bay sign with dark letters on two lines, like the bay signs that hang over factory floors, hung from an arm bolted under the right crane runway, two lamps over it.' },
    { id: 'T4', name: 'Cast bronze letters on the rail girder', how: 'Round 16, more contrast: raised polished-bronze block letters, like the cast name letters on old ironworks, standing proud of a blackened iron plate on the face of the girder that carries the crucible\'s rail, three brighter caged lamps under it.', rec: true,
      why: 'The foundry casts its own name in the metal it pours, on the girder the pour runs along, so the title is part of the building rather than a sign added to it, and it reads clearly above the ladle.' },
    { id: 'T5', name: 'Cast letters in the title face', how: 'The same blackened plate and polished bronze, the name cast in the game\u2019s own title face, as it is written: JIT in capitals, compiler in small letters.' },
  ],
  thumbs: THUMBS,
  pick: 0,
  pickWhy: 'The whole idea at once: the furnace and the pour on the left, the hall running to a bright open door with the valley in it.',
  landed: {
    XF1: 'yes: brick hall with tall windows, iron trusses, slate roof, quay and river read in the inside and outside shots; the chimney shows only in the far-bank shot.',
    XF2: 'yes: the crucible tips and pours a thin stream into each cup; the furnace fire stays in its mouth (shots 1, 3, 6).',
    XF3: 'partly: the open door is the bright end of the hall with the valley in it, and sun patches fall through the door and roof lights; the hall is warm and dim.',
    XF4: 'yes: brick courses, raked sand, mottled iron and slate read at game size.',
    XF5: 'partly: orange fire and bronze against indigo shade and blue sky; the hall is still warm overall.',
    XF6: 'yes: inside across the hall, far bank, furnace and pour, door looking out, gallery, low at the pour, quay.',
  },
  render() { return { L: { amb: 0.2, key: { dir: [-0.5, -0.7, 0.45], i: 0.6 }, points: [], haze: { pos: 0.68, amt: 0.5 } }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
