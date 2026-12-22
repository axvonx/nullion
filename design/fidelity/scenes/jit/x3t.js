// jit/x3t (version X, the descent): the foundry at the valley floor. Band 2 of the mountain: brick, cast iron, timber, sand and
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
  brick: K.ramp('#24102c', '#a85a38', '#eca878'), iron: K.ramp('#14141c', '#6c6c7c', '#c0c0d0'),
  timber: K.ramp('#241030', '#946034', '#e4b878'), plank: K.ramp('#201030', '#8c5c30', '#d8a868'),
  wall: K.ramp('#2c2038', '#b8a888', '#fff0d0'), stone: K.ramp('#201c2c', '#807c86', '#d4d0d4'),
  sand: K.ramp('#201830', '#947050', '#ecd0a0'), slope: K.ramp('#18241c', '#587a54', '#acc890'), rock: K.ramp('#20242c', '#6a7488', '#b8c4d8'),
  snow: K.ramp('#7888b0', '#e0e8f8', '#ffffff'), tree: K.ramp('#081810', '#1c5634', '#52a064'), slate: K.ramp('#14181c', '#505c6c', '#98a8b8'),
  coal: K.ramp('#0c0814', '#2c2834', '#686470'),
  bronze: RM.bronze, melt: RM.melt, 'melt~s2': RM['melt~s2'],
};
const BANDS = [
  { name: 'sky', ramps: [R.sky], cool: false, s2k: 0.25, s2s: 0.9 },
  { name: 'foam', ramps: [R.foam], cool: false },
  { name: 'water', ramps: [R.water], cool: false, s2To: '#0c2438', s2k: 0.25, s2s: 0.9 },
  { name: 'melt', ramps: [R.melt], cool: false, s2k: 0.12, s2s: 0.96 },
  ...['brick', 'iron', 'timber', 'plank', 'wall', 'stone', 'sand', 'slope', 'rock', 'snow', 'tree', 'slate', 'coal'].map((n) => ({ name: n, ramps: [R[n]], cool: false, s2s: 0.86 })),
  { name: 'bronze', ramps: [R.bronze], cool: false, s2s: 0.85 },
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
    heap: K.canvasTex(32, (x, y) => 0.82 + n01(x / 3, y / 3, 6) * 0.3 + (h2(x, y) - 0.5) * 0.2),
  };
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  const glow = (hex, map, k = 1) => { const m = mat(B('melt'), '#000000', { map, flat: hex, emissive: hex }); m.emissiveMap = map; m.emissiveIntensity = k; m.fog = false; return m; };
  MT = {
    floor: M('sand', '#d0a070', { map: TX.sand }), flaskTop: M('sand', '#e8b080', { map: TX.sand }), heap: M('sand', '#c89868', { map: TX.heap }),
    brick: M('brick', '#d08050', { map: TX.brick }), brickD: M('brick', '#a86a44', { map: TX.brick }), furnace: M('brick', '#c06a40', { map: TX.brick }),
    ceil: M('timber', '#9a6a3c', { map: TX.grain, side: THREE.DoubleSide }), iron: M('iron', '#9a96a6', { map: TX.iron }), ironDark: M('iron', '#605c70', { map: TX.iron }),
    crate: M('plank', '#c08850', { map: TX.planks }), sandBox: M('sand', '#d8a070', { map: TX.sand }), timber: M('timber', '#b8875a', { map: TX.grain }),
    stone: M('stone', '#a09ca4', { map: TX.ashlar }), stoneTop: M('stone', '#b8b4b8', { map: TX.ashlar }), yard: M('stone', '#9a9690', { map: TX.slope }),
    slate: M('slate', '#788494', { map: TX.slate, side: THREE.DoubleSide }), coal: M('coal', '#807c88', { map: TX.heap }),
    slope: M('slope', '#78a070', { map: TX.slope }), rock: M('rock', '#8a98b0', { map: TX.slope }), snow: M('snow', '#f0f4ff'), tree: M('tree', '#2a7040'),
    bronze: M('bronze', '#e0a850', { map: TX.bronze, phong: true, shininess: 30, specular: 0x664422 }),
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
// ---- the world: terrain and river, the works, the furnace set, light --------------------------------------------------------
let W0 = null;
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
  buildHall(G); buildThings(G, anim); buildChimney(G); buildMonitor(G);
  const F = new THREE.Group(); F.scale.setScalar(FS); F.rotation.y = Math.PI / 2; F.position.copy(V(FO.x, 0, FO.z)); scene.add(F);
  buildFurnace(F, anim); buildPour(F, anim);
  // the pour's rail hangs from a beam under the trusses
  { const zr = FO.z + MOULD_X * FS, y = (EH + CH - 0.2) * FS;
    bx(G, WX[0], FO.x - 0.3 * FS, y + 0.3, y + 0.55, zr - 0.1, zr + 0.1, MT.ironDark, 0.5);
    for (let x = -5.4; x < FO.x - 0.4 * FS; x += 1.4) bx(G, x - 0.05, x + 0.05, y, y + 0.3, zr - 0.04, zr + 0.04, MT.iron, 0.4); }
  const SUN = K.sun(scene, { toSun: [-0.3, 0.45, 0.85], colour: 0xfff0dc, intensity: 4.6, centre: [0, 3, 5], size: 24, depth: 90, mapSize: 2048, bias: -0.0006, normalBias: 0.04 });
  scene.add(new THREE.HemisphereLight(0xb8c8ec, 0x6a4a40, 0.8));
  scene.fog = new THREE.Fog(0xb8d0e4, 90, 520);
  const sky = K.skyDome(scene, { top: '#4a82c0', mid: '#8cbce4', horizon: '#dceaf4', cloud: '#ffffff', cloudShade: '#a8bacc', cover: 0.6 });
  W0 = { scene, SUN, update: (t) => { sky.t = t; for (const a of anim) a(t); } };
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
  const w = world(); w.update(fl.motion === false ? 14 : t); setSun(w.SUN, P.sun ?? [-0.3, 0.45, 0.85]);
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
SCENES['jit/x3t'] = {
  name: 'The valley foundry: descent (three.js)',
  title: 'JIT: the bronze foundry at the valley floor, a furnace, a pour and the river through the great door (three.js)',
  card: 'NEW (three.js), version X. Band 2 of the mountain, the valley floor works: brick, cast iron, sand and slate, lit by daylight through a great door and roof lights and by the furnace itself. A foundry hall by the river: the cupola furnace stands against the long wall with its fire only in its mouth, the crucible runs along its rail over a row of sand flasks and pours into each in turn, trusses and roof lights above, and at the far end the great door stands open on the river valley, the far bank, spruce and snow peaks. Camera: seven views, inside, outside, close on the pour, high under the roof. Hot code becomes native code; here hot metal becomes the cast.',
  layer: 'jit',
  mode: 'rgb6',
  ramps: R,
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
