// bytecode/y3t (version Y, X made richer, round 9: mixed materials, a glass wall behind the loom, glowing card tape). X's note follows.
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
  glass: K.ramp('#24406a', '#7cb0e8', '#e8f6ff'),
  lampw: K.ramp('#6c3408', '#ffb040', '#fff4b8'),
  bolt: K.ramp('#10243c', '#3a68a8', '#9cc8f4'),
  meadow: K.ramp('#26361a', '#7c9a48', '#d4e08c'),
  maple: K.ramp('#40160c', '#c85a1c', '#f8b448'),
  shrub: K.ramp('#0c2410', '#2c7434', '#86c860'),
  cobble: K.ramp('#2c2a2c', '#8a8680', '#d0ccc4'),
  shutter: K.ramp('#0c2438', '#2c6890', '#88c0e0'),
  marble: K.ramp('#3c3c48', '#d8d4cc', '#ffffff'),
};
// The critters' own ramps (owner, 2026-12-22: "Give each scene a small critter ramp so critters keep the game's colours"),
// built from the game's Gilded Nodelet and opcode byte (src/layers/bytecode.ts critters); only the props page's critters use them.
const CRIT = [K.ramp('#181838', '#333366', '#8080c0', 5), K.ramp('#8c6010', '#ffcc33', '#ffff99', 4), K.ramp('#8c8c40', '#ffff99', '#ffffcc', 3), K.ramp('#1f6640', '#66cc99', '#ccffe0', 4)];
const BANDS = [
  { name: 'sky', ramps: [R.sky], cool: false, s2k: 0.25, s2s: 0.9 },
  { name: 'foam', ramps: [R.foam], cool: false },
  { name: 'water', ramps: [R.water], cool: false, s2To: '#0c2438', s2k: 0.25, s2s: 0.9 },
  { name: 'cards', ramps: [R.card, R.hole], cool: false, s2s: 0.86 },
  { name: 'damask', ramps: [R.red, R.cream], cool: false, s2s: 0.86 },
  ...['brick', 'iron', 'timber', 'plank', 'wall', 'stone', 'slope', 'rock', 'snow', 'tree', 'slate', 'warp', 'blue', 'brass', 'leather', 'glass', 'meadow', 'maple', 'shrub', 'cobble', 'shutter', 'marble', 'lampw', 'bolt'].map((n) => ({ name: n, ramps: [R[n]], cool: false, s2s: 0.86 })),
  { name: 'critter', ramps: CRIT, ramp: 'brass', cool: false, s2s: 0.86 },
];
let PAL = null, MT = null, TX = null, RIVER = null, PIT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'rgb6' });
  TX = {
    boards: K.canvasTex(64, (x, y) => { const b = y >> 3, off = Math.floor(h2(b, 3) * 64), bu = (x + off) % 64, yy = y & 7; if (yy === 0) return 0.58; if (bu === 0) return 0.68; let v = 0.92 + (h2(b, Math.floor((x + off) / 64)) - 0.5) * 0.16 + n01(x / 24, y / 1.5, 4) * 0.12 + (h2(x >> 3, y) - 0.5) * 0.03; if (h2(b, 9) > 0.62 && ((bu - 38) * (bu - 38)) / 14 + ((yy - 4) * (yy - 4)) / 2.2 < 1) v *= 0.72; if ((bu === 4 || bu === 59) && yy === 4) v *= 0.55; return v; }),
    brick: K.canvasTex(32, (x, y) => { const row = y >> 3, u = (x + (row & 1) * 8) % 16, bk = h2(Math.floor((x + (row & 1) * 8) / 16), row); if (y % 8 === 0 || u === 0) return 0.7 + n01(x / 3, y / 3, 5) * 0.06; return 0.9 + (bk - 0.5) * 0.26 + (bk > 0.9 ? -0.16 : 0) + n01(x / 2, y / 12, 6) * 0.1 + (h2(x, y) - 0.5) * 0.04; }),
    cobble: K.canvasTex(32, (x, y) => { const q = h2(Math.floor(x / 8), y >> 3), u = (x % 8) - 3.5, v = (y % 8) - 3.5, d = Math.hypot(u, v * 1.1); return d > 3.7 ? 0.55 : 0.88 + (q - 0.5) * 0.3 + n01(x / 3, y / 3, 5) * 0.08; }),
    tile: K.canvasTex(32, (x, y) => { const cx = x >> 4, cy = y >> 4, ck = (cx + cy) & 1; if ((x & 15) === 0 || (y & 15) === 0) return 0.5; return (ck ? 1.0 : 0.42) + n01(x / 7, y / 5, 7) * 0.12 + (n01(x / 3, y / 17, 9) > 0.18 ? 0.08 : 0); }),
    rug: K.canvasTex(32, (x, y) => { const u = x - 15.5, v = y - 15.5, bd = x < 3 || x > 28 || y < 3 || y > 28, dm = (Math.abs(u % 16) + Math.abs(v % 16)) < 9, st = (x + y) % 8 === 0; const k = 0.95 + (h2(x, y) - 0.5) * 0.06; return (bd ? (st ? hx('#ffeecc') : hx('#2a3a68')) : dm ? hx('#e2c080') : hx('#b02828')).map((c) => c * k); }, { colour: true }),
    glow: K.canvasTex(24, (x, y) => { if (x < 1 || x > 22 || y < 1 || y > 30) return 0; const hu = Math.floor(x / 8), hv = Math.floor(y / 8), cu = (x % 8) - 3.5, cv = (y % 8) - 3.5; return hv < 4 && h2(hu, hv) > 0.45 && Math.abs(cu) < 2.4 && Math.abs(cv) < 2.4 ? 1 : 0; }, { h: 32 }),
    pane: K.canvasTex(32, (x, y) => 0.9 + n01(x / 12, y / 6, 3) * 0.2 + ((x + y) % 28 < 2 ? 0.14 : 0) + (x < 2 || y < 2 ? -0.1 : 0)),
    bolt: K.canvasTex(32, (x, y) => ((x + (y >> 2)) % 8 < 4 ? 1 : 0.8) + n01(x / 4, y / 4, 3) * 0.06),
    panel: K.canvasTex(32, (x, y) => (x % 8 === 0 ? 0.76 : 0.94 + (h2(x >> 3, 5) - 0.5) * 0.1 + n01(x / 4, y / 16, 8) * 0.06)),
    plaster: K.canvasTex(32, (x, y) => 0.95 + n01(x / 10, y / 10, 3) * 0.1 + (h2(x, y) - 0.5) * 0.03),
    grain: K.canvasTex(32, (x, y) => 0.93 + n01(x / 3, y / 16, 10) * 0.1 + (h2(x >> 2, 9) - 0.5) * 0.06),
    iron: K.canvasTex(32, (x, y) => 0.93 + n01(x / 8, y / 8, 4) * 0.08),
    warp: K.canvasTex(32, (x, y) => (x & 2 ? 1.0 : 0.86) + n01(x / 16, y / 8, 2) * 0.06),
    damask: K.canvasTex(32, (x, y) => { const u = (x + 0.5) / 32 - 0.5, v = (y + 0.5) / 32 - 0.5, dm = Math.abs(u) + Math.abs(v) < 0.38; const k = 0.94 + (h2(x, y) - 0.5) * 0.05; return (dm ? hx('#cc3333') : hx('#ffeecc')).map((c) => c * k); }, { colour: true }),
    ashlar: K.canvasTex(64, (x, y) => { const row = y >> 4, u = (x + (row & 1) * 16) % 32; if ((y & 15) === 0 || u === 0) return 0.62; return 0.92 + (h2(Math.floor((x + (row & 1) * 16) / 32), row) - 0.5) * 0.14 + n01(x / 12, y / 12, 5) * 0.08; }),
    slate: K.canvasTex(32, (x, y) => { const row = y >> 3, u = (x + (row & 1) * 4) % 8; if (y % 8 === 0 || u === 0) return 0.66; return 0.92 + (h2(Math.floor((x + (row & 1) * 4) / 8), row) - 0.5) * 0.12; }),
    slope: K.canvasTex(64, (x, y) => 0.9 + n01(x / 14, y / 14, 5) * 0.22 + n01(x / 4, y / 4, 16) * 0.1 + (h2(x, y) > 0.96 ? 0.12 : 0) + Math.sin((x + n01(y / 9, x / 20, 3) * 20) / 2.2) * 0.03),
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
    yard: M('cobble', '#a8a49c', { map: TX.cobble }),
    water: K.water(B('water'), '#4a88c0', { shine: 90, dark: 0.7 }), pit: K.water(B('water'), '#3a6a9a', { shine: 60, dark: 0.7 }), foam: M('foam', '#e8f4fa'),
    stream: M('water', '#e0f4ff', { map: TX.stream, emissive: '#c0e0f8', side: THREE.DoubleSide }),
    wheelWood: M('timber', '#9a6a40', { map: TX.grain }),
    tile: M('marble', '#e8e4dc', { map: TX.tile }), rug: M('damask', '#ffffff', { map: TX.rug, flat: '#b02828', side: THREE.DoubleSide }),
    glass: M('glass', '#9cc8f0', { map: TX.pane, emissive: '#6a9ad0', side: THREE.DoubleSide }), cobble: M('cobble', '#a8a49c', { map: TX.cobble }),
    lamp: M('lampw', '#ffd890', { emissive: '#ffb050' }), bolt: M('bolt', '#4a78b8', { map: TX.bolt }), boltR: M('damask', '#c04040', { map: TX.bolt }),
    meadow: M('meadow', '#a0b868', { map: TX.slope }), maple: M('maple', '#d86a24'), shrub: M('shrub', '#3a8a3c'), shutter: M('shutter', '#3a7aa8', { side: THREE.DoubleSide }),
    ribbon: M('cards', '#ffffff', { map: cardTex(2), flat: '#ffeecc', emissive: '#ff9a28', side: THREE.DoubleSide }), brassP: M('brass', '#f0c040', { phong: true, shininess: 90, specular: 0xffeeaa }),
    puddle: K.water(B('water'), '#7aa8d0', { shine: 100, dark: 0.55 }),
  };
  MT.ribbon.emissiveMap = TX.glow; MT.ribbon.emissiveIntensity = 1.4; MT.glass.emissiveIntensity = 0.55; MT.lamp.emissiveIntensity = 1.2; MT.puddle.map.repeat.set(2, 2);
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
const OPENS_R = [[-10.5, -1.2], [2.2, 7.8]], BIG = [0.5, 5.3]; // the river wall: one very big window behind the Jacquard loom, then the wheel opening
const WHEEL = { x: 5.0, y: 2.1, z: 14.5, r: 2.9 };
function terrainH(x, z) {
  const n = (a, b, p) => tn(a, b, p);
  if (z >= QZ && z <= RIVER_Z1) { const t = clamp01((z - QZ) / 3); return RIVER_Y * sstep(0, 1, t) * (z > RIVER_Z1 - 3 ? (RIVER_Z1 - z) / 3 : 1) + (z > RIVER_Z1 - 3 ? (1 - (RIVER_Z1 - z) / 3) * 0.3 : 0); }
  if (z > RIVER_Z1) { const d = z - RIVER_Z1; return 0.3 + d * 0.22 + Math.max(0, d - 40) * 0.5 + n(x / 40, z / 40, 8) * 8 * Math.min(1, d / 40) + Math.abs(Math.sin(x / 55 + 1.2)) * d * 0.28; }
  if (z < WZ[0] - 3) { const d = WZ[0] - 3 - z; return d * 0.45 + Math.max(0, d - 30) * 0.5 + n(x / 30, z / 30, 8) * 6; }
  return 0;
}
const TST = 8, TX0 = -260, TX1 = 260;
function meshH(x, z) { // the height of the drawn terrain mesh itself (grid of TST, triangles a-b-c and b-d-c), so trees sit on it
  const gi = Math.floor((x - TX0) / TST), gj = Math.floor((z - 0) / TST); const x0 = TX0 + gi * TST, z0 = gj * TST, fx = (x - x0) / TST, fz = (z - z0) / TST;
  const hA = terrainH(x0, z0), hB = terrainH(x0 + TST, z0), hC = terrainH(x0, z0 + TST), hD = terrainH(x0 + TST, z0 + TST);
  return fx + fz <= 1 ? hA + (hB - hA) * fx + (hC - hA) * fz : hD + (hC - hD) * (1 - fx) + (hB - hD) * (1 - fz);
}
function buildTerrain(G) {
  const rng = K.rng(11), X0 = TX0, X1 = TX1;
  for (const [z0, z1, st] of [[QZ + 20, 260, 8], [-190, WZ[0] - 3, 8]]) {
    const z0g = Math.round(z0 / st) * st; // grid aligned to multiples of 8 so meshH agrees
    const pos = [], idx = [], mdw = [], snowIdx = [], rockIdx = [], mapleIdx = [];
    const nx = Math.round((X1 - X0) / st), nz = Math.round((z1 - z0g) / st);
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = X0 + i * st, z = z0g + j * st; const p = V(x, terrainH(x, z), z); pos.push(p.x, p.y, p.z); }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
      const hm = (pos[a * 3 + 1] + pos[b * 3 + 1] + pos[c * 3 + 1] + pos[d * 3 + 1]) / 4, cx = X0 + (i + 0.5) * st, cz = z0g + (j + 0.5) * st, pn = tn(cx / 38, cz / 38, 8);
      (hm > 46 ? snowIdx : hm > 26 ? rockIdx : pn > 0.62 ? mapleIdx : pn < 0.4 ? mdw : idx).push(a, b, c, b, d, c);
    }
    const mk = (ix, m, off) => { if (!ix.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos.map((v, k) => (k % 3 === 1 ? v + off : v)), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from({ length: pos.length / 3 }, (_, k) => [(k % (nx + 1)) * 0.5, Math.floor(k / (nx + 1)) * 0.5]).flat(), 2)); g.setIndex(ix); g.computeVertexNormals(); const me = new THREE.Mesh(g, m); me.receiveShadow = true; G.add(me); };
    const flip = (ix) => { const o = []; for (let k = 0; k < ix.length; k += 3) o.push(ix[k], ix[k + 2], ix[k + 1]); return o; };
    mk(flip(idx), MT.slope, 0); mk(flip(mdw), MT.meadow, 0.02); mk(flip(mapleIdx), MT.maple, 0.03); mk(flip(rockIdx), MT.rock, 0.05); mk(flip(snowIdx), MT.snow, 0.1);
  }
  const mkI = (geo, m, list, fn) => { if (!list.length) return; const im = new THREE.InstancedMesh(geo, m, list.length), m4 = new THREE.Matrix4(); list.forEach((e, i) => { m4.compose(...fn(e)); im.setMatrixAt(i, m4); }); G.add(im); };
  const tg = new THREE.ConeGeometry(1, 1, 6, 1); tg.translate(0, 0.5, 0); const bg = new THREE.IcosahedronGeometry(1, 0), tr = new THREE.CylinderGeometry(0.12, 0.18, 1, 5); tr.translate(0, 0.5, 0);
  const spruce = [], oak = [], red = [], rocks = [], shr = [];
  for (let k = 0; k < 760; k++) {
    const x = (rng() - 0.5) * 340, back = k % 5 === 0, z = back ? -12 - rng() * 70 : RIVER_Z1 + 4 + rng() * 120;
    const y = meshH(x, z); if (y > 24 || y < 0.1) continue;
    const s = 2.4 + rng() * 3.4, kind = rng(), pn = tn(x / 38, z / 38, 8);
    (kind < 0.5 ? spruce : kind < 0.8 ? (pn > 0.58 ? red : oak) : (kind < 0.9 ? rocks : shr)).push([x, y, z, s, rng() * 6]);
  }
  const Q = new THREE.Quaternion(), S3 = (a, b, c) => new THREE.Vector3(a, b, c);
  mkI(tg, MT.tree, spruce, ([x, y, z, s]) => [V(x, y - 0.3, z), Q, S3(s * 0.45, s * 1.5, s * 0.45)]);
  mkI(tg, MT.tree, spruce, ([x, y, z, s]) => [V(x, y + s * 0.9, z), Q, S3(s * 0.3, s * 1.0, s * 0.3)]);
  for (const [list, m] of [[oak, MT.shrub], [red, MT.maple]]) {
    mkI(tr, MT.timberRow, list, ([x, y, z, s]) => [V(x, y - 0.3, z), Q, S3(s * 0.8, s * 0.6, s * 0.8)]);
    mkI(bg, m, list, ([x, y, z, s, r]) => [V(x, y + s * 0.62, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(r, r * 2, 0)), S3(s * 0.62, s * 0.5, s * 0.62)]);
  }
  mkI(bg, MT.stone, rocks, ([x, y, z, s, r]) => [V(x, y + s * 0.1, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(r, r * 2, r)), S3(s * 0.35, s * 0.2, s * 0.3)]);
  mkI(bg, MT.shrub, shr, ([x, y, z, s, r]) => [V(x, y + s * 0.12, z), Q, S3(s * 0.25, s * 0.16, s * 0.25)]);
  for (const [x, z, r, h] of [[-120, 230, 90, 88], [20, 260, 120, 104], [150, 240, 90, 80], [-250, 160, 80, 70], [250, 150, 80, 66], [-60, -170, 100, 90], [90, -190, 110, 95]]) {
    const c = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(r, h, 7, 1), MT.rock)); c.position.copy(V(x, h / 2 - 2, z)); G.add(c);
    const sh = new THREE.Mesh(new THREE.ConeGeometry(r * 0.62, h * 0.4, 7, 1), MT.slope); sh.position.copy(V(x, h * 0.18 - 2, z)); G.add(sh);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.34, h * 0.34, 7, 1), MT.snow); cap.position.copy(V(x, h * 0.83 - 2, z)); G.add(cap);
  }
}
// ---- the mill: boards, ceiling and iron, brick walls with three tall openings on each long side, the roof, the chimney ----------
function openWall(G, zA, zB, mullZ, opens = OPENS, big = false) { // a wall slab from zA to zB with the openings
  const [XL, XR] = WX;
  const [Y0, Y1] = big ? BIG : [OY0, OY1];
  bx(G, XL, XR, 0, Y0, zA, zB, MT.brick, 0.48); bx(G, XL, XR, Y1, WALLH + 0.2, zA, zB, MT.brick, 0.48);
  let xq = XL;
  const gz = zA < mullZ ? zB : zA; // outer face side for shutters
  for (const [a, b] of opens) {
    const isBig = big && b - a > 6, y0 = Y0, y1 = Y1;
    bx(G, xq, a, y0, y1, zA, zB, MT.brick, 0.48); bx(G, a - 0.12, b + 0.12, y1 - 0.1, y1 + 0.34, zA - 0.05, zB + 0.05, MT.iron, 0.5); bx(G, a - 0.1, b + 0.1, y0 - 0.12, y0, zA - 0.1, zB + 0.1, MT.stoneTop, 0.5); xq = b;
    // brick arch voussoirs (lighter stone course) over each opening
    bx(G, a - 0.3, b + 0.3, y1 + 0.34, y1 + 0.6, zA - 0.08, zB + 0.08, MT.stoneTop, 0.5);
    const w = b - a, k = Math.round(w / (isBig ? 1.6 : 1.3));
    for (let i = 1; i < k; i++) bx(G, a + (w * i) / k - 0.05, a + (w * i) / k + 0.05, y0, y1, mullZ - 0.05, mullZ + 0.05, MT.ironDark, 0.4);
    bx(G, a, b, 3.0, 3.1, mullZ - 0.05, mullZ + 0.05, MT.ironDark, 0.4);
    if (isBig) {
      for (const yy of [1.8, 4.0]) bx(G, a, b, yy, yy + 0.08, mullZ - 0.05, mullZ + 0.05, MT.ironDark, 0.4);
      // the transom: leaded glass panes in the top row, lit from the sky; the lower panes are open to the valley
      for (let i = 0; i < k; i++) { const x0 = a + (w * i) / k + 0.05, x1 = a + (w * (i + 1)) / k - 0.05; G.add(poly([[x0, 4.08, mullZ], [x1, 4.08, mullZ], [x1, y1 - 0.02, mullZ], [x0, y1 - 0.02, mullZ]], MT.glass, { uv: [1.2, 1.2], face: [0, 0, 1] })); }
      // curtain swags of blue cloth either side
      for (const [cx, sgn] of [[a + 0.35, 1], [b - 0.35, -1]]) { bx(G, cx - 0.3, cx + 0.3, 0.4, y1 - 0.2, mullZ - 0.7, mullZ - 0.55, MT.bolt, 0.5); bx(G, cx - 0.34, cx + 0.34, y1 - 0.3, y1 - 0.15, mullZ - 0.75, mullZ - 0.5, MT.brassP, 0.5); }
    } else {
      // painted shutters, open, either side of the opening on the outside
      const zo = gz > mullZ ? gz + 0.06 : gz - 0.06;
      for (const x of [a - 0.32, b + 0.02]) bx(G, x, x + 0.3, y0 + 0.1, y1 - 0.1, zo - 0.03, zo + 0.03, MT.shutter, 0.5);
    }
  }
  bx(G, xq, XR, Y0, Y1, zA, zB, MT.brick, 0.48);
}
function buildMill(G) {
  const [XL, XR] = WX, [ZB, ZF] = WZ, WT = 0.6;
  G.add(poly([[XL, 0, ZB], [XR, 0, ZB], [XR, 0, ZF], [XL, 0, ZF]], MT.floor, { uvFn: (p) => [p[2] / 2.4, p[0] / 1.6], face: [0, 1, 0] }));
  G.add(poly([[-5.2, 0.004, ZB], [1.4, 0.004, ZB], [1.4, 0.004, ZF], [-5.2, 0.004, ZF]], MT.wear, { uvFn: (p) => [p[2] / 2.4, p[0] / 1.6], face: [0, 1, 0] }));
  G.add(poly([[XL, CEIL, ZB], [XR, CEIL, ZB], [XR, CEIL, ZF], [XL, CEIL, ZF]], MT.ceil, { uv: [1.2, 1.2], face: [0, -1, 0] }));
  for (let z = ZB + 1; z < ZF; z += 3.1) { bx(G, XL, XR, CEIL - 0.45, CEIL - 0.3, z - 0.1, z + 0.1, MT.iron, 0.6); bx(G, XL, XR, CEIL - 0.3, CEIL, z - 0.04, z + 0.04, MT.ironDark, 0.6); }
  for (const [x, z] of [[-8.6, -4.4], [-8.6, 10], [3.6, -3], [3.6, 10.4], [9.2, -3], [9.2, 10.4], [-1.8, -4.4]]) { cyl(G, [x, 0, z], [x, CEIL - 0.45, z], 0.17, MT.ironDark, 8); bx(G, x - 0.28, x + 0.28, 0, 0.12, z - 0.28, z + 0.28, MT.iron, 0.5); bx(G, x - 0.26, x + 0.26, CEIL - 0.7, CEIL - 0.45, z - 0.26, z + 0.26, MT.iron, 0.5); }
  openWall(G, ZF, ZF + WT, ZF + 0.23, OPENS_R, true);          // the river side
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
function buildExtras(G, anim) {
  const [XL, XR] = WX, [ZB, ZF] = WZ;
  // marble tile inlay under the Jacquard loom, a woven rug runner down the aisle
  G.add(poly([[-10.6, 0.006, 5.0], [-4.0, 0.006, 5.0], [-4.0, 0.006, 10.8], [-10.6, 0.006, 10.8]], MT.tile, { uv: [0.9, 0.9], face: [0, 1, 0] }));
  G.add(poly([[-1.0, 0.008, ZB + 0.5], [1.3, 0.008, ZB + 0.5], [1.3, 0.008, ZF - 0.5], [-1.0, 0.008, ZF - 0.5]], MT.rug, { uvFn: (q) => [q[0] * 0.9, q[2] * 0.45], face: [0, 1, 0] }));
  bx(G, -1.04, -1.0, 0, 0.012, ZB + 0.5, ZF - 0.5, MT.brassP, 0.2);
  // shelves of cloth bolts and spools along the near wall (inside face)
  for (const y of [1.0, 2.0, 3.0]) bx(G, -10.6, 3.0, y, y + 0.08, ZB + 0.05, ZB + 0.7, MT.timber, 0.5);
  for (const [i, x] of Array.from({ length: 24 }, (_, i) => [i, -10.3 + i * 0.55])) for (const [y, m] of [[1.0, i % 2 ? MT.bolt : MT.boltR], [2.0, i % 3 ? MT.boltR : MT.cream], [3.0, i % 2 ? MT.cream : MT.bolt]]) {
    const hgt = 0.35 + h2(i, y) * 0.3; const c = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.62, 10), m)); c.rotation.x = Math.PI / 2; c.position.copy(V(x, y + 0.08 + 0.2, ZB + 0.38)); G.add(c);
    if (i % 4 === 1) bx(G, x - 0.1, x + 0.1, y + 0.08, y + 0.08 + hgt, ZB + 0.12, ZB + 0.3, MT.brassP, 0.3);
  }
  // barrels and a stack of card boxes by the looms; baskets of thread
  for (const [x, z] of [[-1.6, 10.8], [-0.7, 11.2], [9.8, 6.4], [9.9, 7.4]]) { const b = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.9, 12), MT.timber)); b.position.copy(V(x, 0.45, z)); G.add(b); for (const y of [0.18, 0.72]) { const r = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.44 - (y > 0.5 ? 0.0 : 0.04), 0.44, 0.06, 12), MT.ironDark)); r.position.copy(V(x, y, z)); G.add(r); } }
  // hanging lamps (brass shade, glowing lamp) each with a short-range warm point light
  const lampAt = (x, z, y = 4.3, I = 16) => {
    cyl(G, [x, CEIL - 0.3, z], [x, y + 0.3, z], 0.015, MT.ironDark, 4);
    const sh = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.3, 10, 1, true), MT.brassP)); sh.position.copy(V(x, y + 0.15, z)); sh.material.side; G.add(sh);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), MT.lamp); bulb.position.copy(V(x, y - 0.04, z)); G.add(bulb);
    const L = new THREE.PointLight(0xffc070, I, 9, 2); L.position.copy(V(x, y - 0.2, z)); G.add(L);
  };
  lampAt(-7.6, 4.6, 4.2, 20); lampAt(-3.0, 9.4, 4.3, 14); lampAt(1.2, 2.0, 4.4, 14); lampAt(6.2, 5.5, 4.3, 14); lampAt(-1.0, -3.5, 4.3, 12);
  // the punched-card tape: a long ribbon of cards on a wire from the loom's head box across the hall; the holes glow like traces
  const N = 22, GAP = 0.62, L0 = -5.6, L1 = 7.6, RZ = 7.0, RY = 5.0, cg = new THREE.PlaneGeometry(0.4, 0.62);
  cyl(G, [L0, RY + 0.34, RZ], [L1 + 3.3, RY + 0.34, RZ], 0.02, MT.brassP, 4);
  const rib = new THREE.InstancedMesh(cg, MT.ribbon, N), m4 = new THREE.Matrix4(), LL = N * GAP;
  G.add(rib);
  anim.push((t) => { for (let i = 0; i < N; i++) { const x = L0 + ((i * GAP + t * 0.5) % LL); const sag = Math.sin(Math.min(1, Math.max(0, (x - L0) / (L1 + 3.3 - L0))) * Math.PI) * 0.12; m4.compose(V(x, RY - sag, RZ + 0.0), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.0, Math.sin(t + i) * 0.03)), new THREE.Vector3(1, 1, 1)); rib.setMatrixAt(i, m4); } rib.instanceMatrix.needsUpdate = true; });
  // puddles in the yard (reflect the sky)
  for (const [x0, x1, z0, z1] of [[-6, -2.6, -9.6, -8.6], [3.6, 6.6, -11.2, -9.8], [-3, 0.4, 13.6, 14.6]]) { const pw = K.waterSurface(x0, x1, z0, z1, 0.015, MT.puddle, MT.foam, { edges: 'nsew', edgeW: 0.08 }); G.add(pw.group); anim.push((t) => pw.tick(t * 0.3)); }
  // outside: a hand cart, stacked logs, a lamp post, shrub tubs at the gable end and by the doors
  const wheel = (x, y, z) => { const w = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 14), MT.timber)); w.rotation.x = Math.PI / 2; w.position.copy(V(x, y, z)); G.add(w); };
  bx(G, 14.0, 16.6, 0.6, 0.75, -14.0, -12.6, MT.timber, 0.5); bx(G, 14.0, 16.6, 0.75, 1.3, -14.0, -13.9, MT.plank, 0.5); bx(G, 14.0, 16.6, 0.75, 1.3, -12.7, -12.6, MT.plank, 0.5); wheel(15.0, 0.5, -14.1); wheel(15.0, 0.5, -12.5); for (const [dx, c] of [[0.3, MT.bolt], [1.2, MT.boltR], [2.0, MT.cream]]) bx(G, 14.0 + dx - 0.2, 14.0 + dx + 0.3, 0.75, 1.15, -13.7, -12.9, c, 0.5);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6 - r; c++) { const l = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.4, 8), MT.timberRow)); l.rotation.z = Math.PI / 2; l.position.copy(V(-18 + c * 0.46 + r * 0.23, 0.22 + r * 0.4, -10.5)); G.add(l); }
  cyl(G, [-9.0, 0, -10.2], [-9.0, 3.2, -10.2], 0.07, MT.ironDark, 6); bx(G, -9.2, -8.8, 3.2, 3.55, -10.4, -10.0, MT.lamp, 0.3); { const L = new THREE.PointLight(0xffc880, 10, 8, 2); L.position.copy(V(-9.0, 3.1, -10.2)); G.add(L); }
  for (const [x, z] of [[-11.8, -8.8], [11.8, -8.8], [-2.0, -8.8]]) { const t = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.3, 0.5, 10), MT.timber)); t.position.copy(V(x, 0.25, z)); G.add(t); const sb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 0), x > 0 ? MT.maple : MT.shrub); sb.position.copy(V(x, 0.8, z)); G.add(sb); }
  // roof ridge cap and the chimney's pale bands
  bx(G, XL - 0.9, XR + 0.9, 9.6, 9.75, 1.9, 2.15, MT.stoneTop, 0.5);
  for (const y of [8, 12, 16, 20]) { const r = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.25 - y * 0.018, 1.25 - y * 0.018, 0.25, 10), MT.stoneTop)); r.position.copy(V(-12.8, y + 1, 2.8)); G.add(r); }
}
function buildThings(G) {
  const crate = (x0, x1, z0, z1, h, m) => { bx(G, x0, x1, 0, h, z0, z1, m, 0.5); bx(G, x0 + 0.05, x1 - 0.05, h, h + 0.04, z0 + 0.05, z1 - 0.05, MT.cardTop, 0.5); };
  crate(-4.6, -3.7, -3.2, -2.4, 0.55, MT.timber); crate(-4.4, -3.65, -2.8, -2.1, 0.9, MT.plank); crate(-10.2, -9.4, -4.6, -3.7, 0.7, MT.timber);
  crate(3.4, 4.3, -5.6, -4.8, 0.6, MT.plank);
}
// ---- titles (round 15): the layer's name made by the mill itself; every variant in its own group, one shown per frame --------
const TITLE_TEXT = 'Bytecode', TITLE_REC = 'T2';
const F35 = { B: ['110', '101', '110', '101', '110'], Y: ['101', '101', '010', '010', '010'], T: ['111', '010', '010', '010', '010'], E: ['111', '100', '110', '100', '111'], C: ['111', '100', '100', '100', '111'], O: ['111', '101', '101', '101', '111'], D: ['110', '101', '101', '101', '110'] };
function grid35(lines) { // a 3x5 pixel face (drawn here: woven picks, punched holes); lines of capitals, one column and one row between
  const rows = [];
  lines.forEach((ln, li) => { if (li) rows.push(''); for (let r = 0; r < 5; r++) rows.push([...ln.toUpperCase()].map((ch) => { const g = F35[ch]; if (!g) throw new Error('bytecode title: no 3x5 glyph for ' + ch); return g[r]; }).join('0')); });
  const w = Math.max(...rows.map((r) => r.length)), h = rows.length;
  return { w, h, on: (x, y) => { const r = rows[y]; if (!r) return false; const o = (w - r.length) >> 1; return r[x - o] === '1'; } };
}
function gridFont(text, font) { // a canvas font, thresholded to its own pixel grid (fonts are loaded before scenes build)
  const fam = font.match(/px\s+(.+)$/)[1];
  if (!document.fonts.check(font)) throw new Error('bytecode title: font not loaded: ' + fam);
  const c = document.createElement('canvas'); c.width = 400; c.height = 80; const g = c.getContext('2d');
  g.font = font; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; g.fillText(text, 4, 60);
  const d = g.getImageData(0, 0, 400, 80).data; let x0 = 400, x1 = -1, y0 = 80, y1 = -1;
  for (let y = 0; y < 80; y++) for (let x = 0; x < 400; x++) if (d[(y * 400 + x) * 4 + 3] > 127) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < 0) throw new Error('bytecode title: nothing drawn for ' + text);
  return { w: x1 - x0 + 1, h: y1 - y0 + 1, on: (x, y) => x >= 0 && y >= 0 && x <= x1 - x0 && y <= y1 - y0 && d[((y + y0) * 400 + x + x0) * 4 + 3] > 127 };
}
function gridStack(gs, gap) { // grids one above the other, centred
  const w = Math.max(...gs.map((q) => q.w)), h = gs.reduce((a, q) => a + q.h, 0) + gap * (gs.length - 1);
  return { w, h, on: (x, y) => { let top = 0; for (const q of gs) { if (y < top + q.h) return q.on(x - ((w - q.w) >> 1), y - top); top += q.h + gap; } return false; } };
}
// a label texture: the grid at s texels a cell, padded; ground(x, y, W, H) and ink colours; mark(g, cx, cy, s) draws one lit cell
function labelTex(gr, { s = 4, px = 2, py = 2, ground, ink, mark = null }) {
  const W = (gr.w + px * 2) * s, H = (gr.h + py * 2) * s, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const img = g.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = ground(x, y, W, H), p = (y * W + x) * 4; img.data[p] = v[0]; img.data[p + 1] = v[1]; img.data[p + 2] = v[2]; img.data[p + 3] = 255; }
  g.putImageData(img, 0, 0); g.fillStyle = ink;
  for (let y = 0; y < gr.h; y++) for (let x = 0; x < gr.w; x++) if (gr.on(x, y)) { const cx = (x + px) * s, cy = (y + py) * s; if (mark) mark(g, cx, cy, s); else g.fillRect(cx, cy, s, s); }
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.userData.colour = true;
  return { t, aspect: H / W };
}
const face = (G, x0, x1, y0, y1, z, m) => G.add(poly([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], m, { uvFn: (q) => [(q[0] - x0) / (x1 - x0), (q[1] - y0) / (y1 - y0)], face: [0, 0, -1] }));
function buildTitles(G, anim) {
  const B = (n) => PAL.band(n), groups = {};
  const grp = (id) => { const g = new THREE.Group(); G.add(g); groups[id] = g; return g; };
  const TXT = TK.cased('bytecode', TITLE_TEXT, 'upper'), stamps = {};
  // round 16 (owner: "make it a bit more readable from this angle, the distortion is quite noticeable"): T2 weaves the
  // name in the game's title face (a screen-true stamp was tried and dropped: at this distance it overran the cloth)
  const NAME = TK.cased('bytecode', TITLE_TEXT, 'as'), NM = TK.mask(NAME, { font: 'nullion' });
  const clothGround = (x, y, W, H) => { const b = y < 4 || y >= H - 4; const k = 0.95 + ((x + y) % 4 < 2 ? 0.04 : -0.02); return (b ? hx('#cc3333') : hx('#ffeecc')).map((c) => c * k); };
  const cloth = (g, L) => {
    const x0 = -9.6, x1 = -5.6, zf = 6.2 - 0.17, top = 1.33, y0 = top - 1.03;
    const m = mat(B('damask'), '#ffffff', { map: L.t, flat: '#ffcc99', side: THREE.DoubleSide });
    g.add(poly([[x0, top, zf], [x1, top, zf], [x1, y0, zf - 0.02], [x0, y0, zf - 0.02]], m, { uvFn: (q) => [(q[0] - x0) / (x1 - x0), (q[1] - y0) / (top - y0)], face: [0, 0, -1] }));
    g.add(poly([[x0, top, zf], [x1, top, zf], [x1, top + 0.02, 6.2 + 0.1], [x0, top + 0.02, 6.2 + 0.1]], m, { uvFn: () => [0.5, 0.995], face: [0, 1, 0] }));
    return { x0, x1, zf, yc: (top + y0) / 2 };
  };
  const nmGrid = { w: NM.w, h: NM.h, on: (x, y) => x >= 0 && y >= 0 && x < NM.w && y < NM.h && NM.bits[y * NM.w + x] === 1 };
  // T1: a signwriter's board, gilt letters on black, hung on two chains from the iron beam over the aisle
  { const g = grp('T1'), L = labelTex(gridFont(TXT, '16px Silkscreen'), { s: 2, px: 3, py: 3, ground: (x, y, W, H) => ((x === 2 || x === W - 3 || y === 2 || y === H - 3) && x >= 2 && x <= W - 3 && y >= 2 && y <= H - 3 ? hx('#e0b030') : hx('#2c1a08').map((c) => c * (0.94 + (h2(x >> 3, y) - 0.5) * 0.1))), ink: '#f8d860' });
    const x0 = -4.6, x1 = -1.0, y1 = 3.62, y0 = y1 - (x1 - x0) * L.aspect, z = 5.4;
    bx(g, x0 - 0.04, x1 + 0.04, y0 - 0.04, y1 + 0.04, z - 0.03, z + 0.03, MT.timber, 0.5);
    face(g, x0, x1, y0, y1, z - 0.035, mat(B('brass'), '#ffffff', { map: L.t, flat: '#2c1a08', side: THREE.DoubleSide }));
    for (const x of [x0 + 0.3, x1 - 0.3]) { cyl(g, [x, y1 + 0.04, z], [x, CEIL - 0.45, z], 0.018, MT.ironDark, 4); bx(g, x - 0.05, x + 0.05, y1 + 0.04, y1 + 0.1, z - 0.04, z + 0.04, MT.ironDark, 0.2); } }
  // T2: a finished length of cloth hung over the loom's front beam (the woven-silk picture of the Jacquard looms), the
  // name woven into it in the title face, two threads a font pixel (round 16: was a 3x5 face that skewed into blocks)
  { const g = grp('T2'), L = labelTex(nmGrid, { s: 4, px: 3, py: 2, ground: clothGround, ink: '#b02828' });
    cloth(g, L); }
  // T3: a blue enamel sign, the name in two lines, screwed to the brick pier between the big window and the wheel opening
  { const g = grp('T3'), gr = grid35([TXT.slice(0, 4), TXT.slice(4)]);
    const L = labelTex(gr, { s: 6, px: 2, py: 2, ground: (x, y, W, H) => (x < 3 || y < 3 || x >= W - 3 || y >= H - 3 ? hx('#88c0e0') : hx('#2c6890')), ink: '#e8f4fc' });
    const x0 = -1.1, x1 = 2.1, y0 = 0.45, y1 = y0 + (x1 - x0) * L.aspect, z = 12.26;
    bx(g, x0, x1, y0, y1, z, 12.3, MT.shutter, 0.5);
    face(g, x0, x1, y0, y1, z - 0.005, mat(B('shutter'), '#ffffff', { map: L.t, flat: '#2c6890' }));
    bx(g, 0.0, 2.1, y0 + 0.2, y1 - 0.2, 12.3, 12.5, MT.ironDark, 0.3); }
  anim.push(() => {
    const cur = window.SP_TITLE?.['bytecode'] ?? TITLE_REC;
    if (!groups[cur]) throw new Error('bytecode title: no variant ' + cur);
    for (const [id, g] of Object.entries(groups)) g.visible = id === cur;
  });
  return stamps;
}
// ---- the world, once; the sun is moved per shot --------------------------------------------------------------------------------
let W0 = null;
TK.onCase('bytecode', () => { W0 = null; });
function world() {
  init(); if (W0) return W0;
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildTerrain(G); buildMill(G); buildWheel(G, anim);
  hero(G, anim, -10.0, 6.2); buildThings(G); buildExtras(G, anim); const stamps = buildTitles(G, anim);
  for (let k = 0; k < 3; k++) loom(G, 4.8, 8.0, 0.4 + k * 3.6, 2.6, 3.6);
    for (let k = 0; k < 2; k++) loom(G, -10.4, -7.8, -2.6 + k * 2.6, 2.1, 3.6);
    const SUN = K.sun(scene, { toSun: [0.22, 0.55, 0.8], colour: 0xe4eeff, intensity: 3.4, centre: [0, 3, 6], size: 30, depth: 90, mapSize: 512, bias: -0.0006, normalBias: 0.04 });
  scene.add(new THREE.HemisphereLight(0xc4d8f8, 0xa87c50, 2.6));
  scene.fog = new THREE.Fog(0xb8d0e4, 90, 520);
  const sky = K.skyDome(scene, { top: '#4a82c0', mid: '#8cbce4', horizon: '#dceaf4', cloud: '#ffffff', cloudShade: '#a8bacc', cover: 0.6 });
  W0 = { scene, SUN, stamps, update: (t) => { sky.t = t; for (const a of anim) a(t); } };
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
  const cam = camFor(P);
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('bytecode/y3t', w.scene, cam, fl.motion === false ? 0 : t, { K, PAL, R: { critter: CRIT.flat() } }); }
  const ms = K.frame(w.scene, cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.03, edge: 0.45, crease: 0.16, ao: 0.4 });
  w.stamps[window.SP_TITLE?.['bytecode'] ?? TITLE_REC]?.(img, cam);
  return ms;
}
// the shots: a pinhole with a yaw, a sun for the time of day, and the floor the props stand on as screen rectangles
const IN = [-0.3, 0.36, -0.85], OUT = [0.25, 0.5, 0.8], BACK = [0.6, 0.45, -0.5];
const THUMBS = [
  { label: 'inside, across the floor to the river openings', sun: IN, ex: -1.6, ez: -2.2, eye: 1.7, yaw: 0, f: 120, vx: 150, vy: 82, floors: [{ name: 'boards, left', sy: [128, 168], sx: [4, 124], n: 3 }, { name: 'boards, right', sy: [128, 168], sx: [176, 296], n: 2 }] },
  { label: 'outside, the mill front from the far bank', sun: OUT, ex: 3, ez: 43.5, eye: 2.6, yaw: 180 * DEG, f: 175, vx: 150, vy: 84, floors: [{ name: 'quay', sy: [112, 124], sx: [4, 296], n: 3 }] },
  { label: 'close on the Jacquard loom and its cards', sun: IN, ex: -3.5, ez: 1.5, eye: 1.4, yaw: -33 * DEG, f: 150, vx: 150, vy: 88, floors: [{ name: 'boards', sy: [135, 168], sx: [4, 296], n: 4 }] },
  { label: 'the wheel face-on from the far bank', sun: OUT, ex: -6, ez: 43.5, eye: 2.6, yaw: 159 * DEG, f: 300, vx: 150, vy: 84, floors: [{ name: 'quay', sy: [112, 126], sx: [4, 296], n: 4 }] },
  { label: 'a gallery above the floor, looking down', sun: IN, ex: -9.8, ez: -7, eye: 4.4, yaw: 30 * DEG, f: 100, vx: 150, vy: 70, eyeFloor: 4.4, floors: [{ name: 'boards, below', sy: [112, 168], sx: [4, 296], n: 4 }] },
  { label: 'low, the Jacquard loom against the very big window', sun: IN, ex: -2.0, ez: 0.8, eye: 1.3, yaw: -17 * DEG, f: 130, vx: 150, vy: 80, floors: [{ name: 'boards', sy: [118, 168], sx: [4, 296], n: 4 }] },
  { label: 'the gable end and chimney from the yard', sun: BACK, ex: -34, ez: -9, eye: 2.0, yaw: 62 * DEG, f: 120, vx: 150, vy: 84, floors: [{ name: 'yard', sy: [140, 168], sx: [4, 296], n: 4 }] },
];
SCENES['bytecode/y3t'] = {
  name: 'The water mill, Y: richer (three.js)',
  title: 'Bytecode: the water mill at the valley floor, a Jacquard weaving floor driven by the river (three.js)',
  card: 'Version Y (X made richer, round 9): same mill, same descent. Adds mixed materials (marble tile inlay, woven rug, leaded glass transom in a very big window, brass lamps, cloth bolts, cobbles, puddles that reflect the sky), seated trees with oaks, maples, rocks and meadow patches, shutters and brick arches, warm lamp pools against cool window light, and a glowing ribbon of punched cards strung across the hall. The Jacquard loom is the hero, framed low against the big window (the picked shot). X:  Band 2 of the mountain, the valley floor works: brick, cast iron, timber and water, lit by daylight through big openings, the slopes and the sky framed above. A brick mill beside the river: its weaving floor holds the tall Jacquard loom with the chain of punched cards turning one card a pick, rows of looms behind it, a line shaft and belts under the iron-beamed ceiling; through the river-side openings an iron overshot wheel turns on its axle, fed from a timber launder, and its gear drives the shaft. The cards are the instructions, the water is the power: bytecode, fed to a machine that weaves. Camera across the floor to the openings (A3T looked down a hall); other shots go outside to the bank, the wheel and the chimney end. Round 15, titles: the layer\'s name added in three variants (a gilt signboard on chains, woven into a cloth on the loom, an enamel sign on the pier); the recommended one, woven into the cloth, is shown by default.',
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
  titleCase: true,
  titles: [
    { id: 'T1', name: 'Gilt signboard on chains', how: 'A black signwriter\'s board with gilt letters, hung on two chains from the iron beam over the aisle.' },
    { id: 'T2', name: 'Woven into the cloth', how: 'Round 16: the name woven in red into a length of cream cloth hung over the loom\u2019s front beam, after the silk pictures Jacquard looms wove from cards, now in the game\u2019s own title face, two threads a font pixel, so it no longer smears into skewed blocks.', rec: true, why: 'Your pick, readable from this angle: the cloth is still the mill\u2019s own, and the name reads as one word.' },
    { id: 'T3', name: 'Enamel sign on the pier', how: 'A blue enamel sign with the name in two lines, screwed to the brick pier between the big window and the wheel opening, like a station sign.' },
  ],
  thumbs: THUMBS,
  pick: 5,
  pickWhy: 'The whole idea at once: brick mill, iron wheel on its launder, river, spruce, snow peaks and open sky; the lane holds calm river and sky.',
  landed: { XM1: 'yes: brick mill, slate roof, chimney, quay and river read in the outside shots; inside shots show iron beams and columns.', XM2: 'yes: the loom with its chain of punched cards and the damask is large in shots 1 and 3.', XM3: 'partly: low sun makes pools through the near openings on the boards; the interior stays dim in the game dim.', XM4: 'yes: the iron wheel with timber buckets turns under the launder in shots 2 and 4; the gear inside turns with it.', XM5: 'yes: boards, brick courses, ashlar and slate stay calm at one step of contrast.', XM6: 'yes: warm brick and timber against blue sky, water and snow peaks.', XM7: 'yes: seven different places and angles, inside and out.' },
  render() { return { L: { amb: 0.2, key: { dir: [-0.5, -0.7, 0.45], i: 0.6 }, points: [], haze: { pos: 0.68, amt: 0.5 } }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
