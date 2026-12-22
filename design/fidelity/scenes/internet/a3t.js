// internet/a3t: the a3d cable landing rebuilt in three.js (three/kit.js): real shadow maps from the low sun, a sloping
// shingle beach with a berm, pebble, brick, rock and rope textures, a phong sea whose normal map breaks the sun into a
// glitter path, moving foam lines, AO and a post pass that dithers onto the scene's own ramps. Same camera and layout as
// a3d. Needs `T3` (the kit) in scope.
{
const K = T3, { THREE, V, box, poly, mat, ramp, hash2, vnoise, tnoise, rng } = K;
const EYE = 1.7;
const c01 = (v) => Math.max(0, Math.min(1, v));
const ss = (a, b, x) => { const t = c01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
// ---- ramps (a3d's) -----------------------------------------------------------------------------------------------------
const RD = {
  sky: ['#2f6fb8', '#8ccaf0', '#f2fbff', 8], cloud: ['#9db6cf', '#e4eff8', '#ffffff', 6],
  seaF: ['#1d4f86', '#3f86b8', '#9bd0e0', 7], seaN: ['#16524c', '#3a9a8a', '#a8e0d0', 7],
  foam: ['#86b0c0', '#e8f4f2', '#ffffff', 5], wet: ['#25262a', '#5a5856', '#9a948c', 6],
  shingle: ['#4a4540', '#a39b8e', '#eee6d2', 7], grass: ['#244a2c', '#5c9440', '#d2e88e', 7],
  brick: ['#44201e', '#a2452e', '#ecaa78', 7], slate: ['#1c2430', '#4a5666', '#a2b0c0', 6],
  white: ['#667890', '#e7ecef', '#ffffff', 6], hull: ['#0a0c10', '#222930', '#5c6c7c', 5],
  hullR: ['#3a0f0f', '#a52d28', '#e96a55', 5], buff: ['#5a4a2a', '#c9a45c', '#f6e2a8', 5],
  deck: ['#3c2e22', '#8a7152', '#d8c08c', 5], rope: ['#14100c', '#5c4126', '#cf9d52', 6],
  rock: ['#241613', '#6a3a2e', '#c8825c', 7], trench: ['#141313', '#34302e', '#69625a', 5],
  glass: ['#1a2230', '#587a9c', '#d4eaff', 5], door: ['#0c0a0a', '#2a2018', '#5a4632', 4],
};
const R = Object.fromEntries(Object.entries(RD).map(([k, [a, b, c, n]]) => [k, ramp(a, b, c, n)]));
const MID = Object.fromEntries(Object.entries(RD).map(([k, v]) => [k, v[1]]));
// palette bands: the sea may reach the foam whites (the glitter), brick its pale mortar, rock its lichen
const BANDS = [
  { name: 'sky', ramps: [R.sky, R.cloud], cool: false, s2To: '#40607e' },
  { name: 'sea', ramps: [R.seaF, R.seaN, R.foam], cool: false, s2To: '#40607e' },
  { name: 'foam', ramps: [R.foam], s2To: '#40607e' },
  { name: 'brick', ramps: [R.brick, R.buff] },
  { name: 'rock', ramps: [R.rock, R.grass] },
  ...['wet', 'shingle', 'grass', 'slate', 'white', 'hull', 'hullR', 'buff', 'deck', 'rope', 'trench', 'glass', 'door'].map((n) => ({ name: n, ramps: [R[n]] })),
];
// ---- the layout (a3d's numbers) ------------------------------------------------------------------------------------------
const Xs = (Z) => -4.5 + 0.13 * Z + 0.7 * Math.sin(Z * 0.09);   // the waterline
const DW = (Z) => 1.5 + 0.4 * Math.sin(Z * 0.4);                // width of the wet band
const GX = (Z) => 18 + 0.1 * Z + 4 * vnoise(Z * 0.07, 3);       // where the dune grass starts
const CAB = [[-9, 1.5], [-2.2, 5], [2.4, 10], [5.2, 15], [6.6, 19.5]];
function cabX(Z) { for (let i = 0; i + 1 < CAB.length; i++) { const [ax, az] = CAB[i], [bx, bz] = CAB[i + 1]; if (Z >= az && Z <= bz) return ax + ((bx - ax) * (Z - az)) / (bz - az); } return CAB[CAB.length - 1][0]; }
const ST = { x0: 6.8, x1: 14.8, z0: 20, z1: 26, h: 4.3 };
const POSTS = []; for (let k = 0; k < 5; k++) { const Z = 6 + k * 2.9; POSTS.push([cabX(Z) + 1.1, Z]); }
const ROCKS = [[3.2, 7.2, 0.7], [-0.4, 10.5, 0.55], [8.6, 6.5, 0.5], [10.4, 13, 0.9], [1.8, 15, 0.6], [-2.4, 13.5, 0.5]];
// the beach rises from the waterline, with a shingle berm just above the wet band, then a low dune under the grass
function landY(X, Z) {
  const d = X - Xs(Z); if (d <= 0) return 0;
  const g = GX(Z);
  return 0.03 * Math.min(d, 12) + 0.13 * ss(DW(Z) + 0.4, DW(Z) + 1.8, d) * (1 - 0.45 * ss(DW(Z) + 2.2, DW(Z) + 5, d)) + 0.8 * ss(g, g + 4, X);
}
// ---- textures ------------------------------------------------------------------------------------------------------------
// shingle: jittered pebbles (6 cm) with dark gaps, each its own tone, a slow mottle; tiles every metre
function pebbles(size = 128, cell = 8, seed = 1) {
  const n = size / cell, pts = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) pts.push([(i + 0.15 + 0.7 * hash2(i + seed, j)) * cell, (j + 0.15 + 0.7 * hash2(i, j + seed * 3)) * cell, hash2(i * 7 + seed, j * 5)]);
  return K.canvasTex(size, (x, y) => {
    const ci = Math.floor(x / cell), cj = Math.floor(y / cell); let d1 = 1e9, d2 = 1e9, tone = 0, dx0 = 0, dy0 = 0;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
      const ii = ci + a, jj = cj + b, iw = ((ii % n) + n) % n, jw = ((jj % n) + n) % n, p = pts[jw * n + iw];
      const qx = p[0] + (ii - iw) * cell - x, qy = p[1] + (jj - jw) * cell - y, d = qx * qx + qy * qy;
      if (d < d1) { d2 = d1; d1 = d; tone = p[2]; dx0 = qx; dy0 = qy; } else if (d < d2) d2 = d;
    }
    const edge = Math.sqrt(d2) - Math.sqrt(d1);
    if (edge < 1.1) return 0.6 + hash2(x, y + seed) * 0.08;
    let t = 0.84 + (tone - 0.5) * 0.26 + (tnoise(x / 24, y / 24, size / 24) - 0.5) * 0.1 + (hash2(x * 3 + seed, y) - 0.5) * 0.05;
    if (edge < 2.2) t -= 0.06;
    if (dx0 > 0.5 && dy0 > 0.5 && d1 < 6) t += 0.07;   // a lit cap toward the light
    if (tone > 0.93) t -= 0.12; if (tone < 0.05) t += 0.08;  // a few dark flints and pale ones
    return t;
  });
}
// wet sand: fine specks and faint backwash ripples running along the shore
const wetTex = () => K.canvasTex(64, (x, y) => 0.88 + 0.05 * Math.sin(x * 0.55 + tnoise(x / 8, y / 8, 8) * 4) + (hash2(x, y) - 0.5) * 0.1 + (hash2(x * 5, y * 3) > 0.97 ? -0.15 : 0));
// sea: long swell bands along the shore and chop; the matching normal map breaks the sun into glitter
const seaH = (x, y) => 0.55 * Math.sin((x / 128) * Math.PI * 2 * 4 + tnoise(x / 16, y / 16, 8) * 3) * 0.5 + tnoise(x / 8, y / 8, 16) * 0.35 + tnoise(x / 4, y / 4, 32) * 0.2;
const seaTex = () => K.canvasTex(128, (x, y) => 0.88 + (seaH(x, y) - 0.4) * 0.14 + (hash2(x, y) - 0.5) * 0.04);
function seaNormal() {
  const t = K.canvasTex(128, (x, y) => {
    const s = 128, hX = seaH((x + 1) % s, y) - seaH((x + s - 1) % s, y), hY = seaH(x, (y + 1) % s) - seaH(x, (y + s - 1) % s), k = 2.2;
    const nx = -hX * k, ny = -hY * k, nz = 1, l = Math.hypot(nx, ny, nz);
    return [(nx / l * 0.5 + 0.5) * 255, (ny / l * 0.5 + 0.5) * 255, (nz / l * 0.5 + 0.5) * 255];
  });
  t.colorSpace = THREE.NoColorSpace; return t;
}
// old brick (colour): 24 × 9 cm in stretcher bond, each brick its own red, pale sunk mortar, chips and soot
function brickTex() {
  const a = K.hx(MID.brick), dk = K.hx('#7a3424'), or = K.hx('#c0623a'), mort = K.hx('#cdbb98');
  return K.canvasTex(128, (x, y) => {
    const r = Math.floor(y / 8), off = r & 1 ? 8 : 0, c = Math.floor((x + off) / 16), u = (x + off) % 16, v = y % 8;
    if (v === 7 || u === 15) return mort.map((m) => m * (0.9 + hash2(x, y) * 0.12));
    const h = hash2(c * 3 + 1, r * 7), base = h < 0.18 ? dk : h > 0.82 ? or : a;
    let k = 0.94 + (hash2(c, r + 40) - 0.5) * 0.16 + (hash2(x * 3, y * 5) - 0.5) * 0.08 + (tnoise(x / 12, y / 12, 128 / 12 | 0) - 0.5) * 0.1;
    if (v === 0) k += 0.05; if (v === 6) k -= 0.06;
    if (hash2(x * 7 + 3, y * 11) > 0.985) return mort;  // a chip to the mortar
    return base.map((m) => m * k);
  }, { colour: true });
}
// red rock (colour): mottled, cracked, with lichen on top
function rockTex() {
  const a = K.hx(MID.rock), li = K.hx('#7ea24c'), dk = K.hx('#3a2018');
  return K.canvasTex(64, (x, y) => {
    const n = tnoise(x / 9, y / 9, 7), f = tnoise(x / 3, y / 3, 21), cr = Math.abs(tnoise(x / 11 + 3, y / 7, 6) - 0.5) < 0.025;
    if (cr) return dk;
    if (tnoise(x / 6 + 9, y / 6, 10) > 0.68 && y < 30) return li.map((m) => m * (0.85 + f * 0.25));
    return a.map((m) => m * (0.82 + n * 0.22 + (f - 0.5) * 0.12 + (hash2(x, y) - 0.5) * 0.06));
  }, { colour: true });
}
const grassTex = () => K.canvasTex(64, (x, y) => 0.8 + (tnoise(x / 1.5, y / 7, 42) - 0.5) * 0.35 + (tnoise(x / 10, y / 10, 6) - 0.5) * 0.15 + (hash2(x, y) > 0.95 ? 0.15 : 0));
const ropeTex = () => K.canvasTex(32, (x, y) => (((x + y * 2) >> 2) & 1 ? 0.7 : 0.98) + (hash2(x, y) - 0.5) * 0.08, { h: 16 });
const foamTex = () => K.canvasTex(32, (x, y) => (hash2(x, y) > 0.86 ? 0.82 : 0.97) - (tnoise(x / 4, y / 4, 8) > 0.7 ? 0.08 : 0));
const plates = () => K.canvasTex(64, (x, y) => (x % 32 === 0 || y % 21 === 0 ? 0.8 : 0.93) + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.12 + (hash2(x, y) - 0.5) * 0.05 - (y > 40 && hash2(x, 3) > 0.8 ? 0.1 * (y - 40) / 24 : 0));

let PAL = null, MT = null;
function noMapsWhenUntextured(m) {  // the kit's untextured variant keeps a normal map; this one drops it
  const v = m.clone(); v.map = null; v.normalMap = null; v.color = new THREE.Color(m.userData.flat ?? m.color.getHex()); v.userData = { band: m.userData.band };
  m.userData.variants = { untex: v };
}
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'full' });
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  const T = { peb: pebbles(), wet: wetTex(), sea: seaTex(), seaN: seaNormal(), brick: brickTex(), rock: rockTex(), grass: grassTex(), rope: ropeTex(), foam: foamTex(),
    plaster: K.tex.plaster({ seed: 9 }), planks: K.tex.planks({ seed: 3 }), flags: K.tex.flagstones({ seed: 5 }), plates: plates(), glass: K.tex.glass({}) };
  T.rope.repeat.set(160, 1);
  MT = {
    sea: M('sea', '#ffffff', { map: T.sea, phong: true, shininess: 70, specular: 0x8a8a80, flat: MID.seaN }),
    foam: M('foam', '#f4fbfa', { map: T.foam }),
    wet: M('wet', '#7c7872', { map: T.wet, phong: true, shininess: 22, specular: 0x3a3a38 }),
    shingle: M('shingle', '#ffffff', { map: T.peb, flat: MID.shingle }),
    mound: M('shingle', '#c4bcac', { map: T.peb }), stone: M('shingle', '#ffffff', { map: T.peb, flat: MID.shingle }),
    grass: M('grass', '#6fa64c', { map: T.grass }),
    brick: M('brick', new THREE.Color(1.4, 1.22, 1.1), { map: T.brick, flat: MID.brick }),
    buff: M('buff', '#dcb872', { map: T.plaster }), plinth: M('rock', '#7a4636', { map: T.flags }),
    roof: M('slate', MID.slate, { map: T.plaster }), door: M('door', '#3a2c20', { map: T.planks }), glass: M('glass', '#6688aa', { map: T.glass, phong: true, shininess: 60, specular: 0x666666 }),
    white: M('white', '#f2f5f6', { side: THREE.DoubleSide }), whiteP: M('white', '#eef2f4'), redP: M('hullR', '#b83228'),
    steel: M('hull', '#2c343c'), rock: M('rock', '#ffffff', { map: T.rock, flat: MID.rock }),
    drift: M('deck', '#9a8060', { map: T.planks }), rope: M('rope', '#7a5530', { map: T.rope }), trench: M('trench', '#3c3632', { map: T.wet }),
    wrack: M('trench', '#2e2a24'),
    cliff: M('slate', '#5a6676', { map: T.plaster }), cap: M('grass', '#5c8a44', { map: T.grass }),
    shipR: M('hullR', '#b03028', { map: T.plates }), shipK: M('hull', '#262c34'), shipW: M('white', '#eef2f4', { map: T.plates }), shipG: M('glass', '#4a6a8a'),
  };
  MT.sea.normalMap = T.seaN; MT.sea.normalScale = new THREE.Vector2(0.9, 0.9); MT.sea.vertexColors = true; noMapsWhenUntextured(MT.sea);
  MT.shingle.vertexColors = true;
  MT.trench.polygonOffset = true; MT.trench.polygonOffsetFactor = -2; MT.trench.polygonOffsetUnits = -2;
  MT.wrack.polygonOffset = true; MT.wrack.polygonOffsetFactor = -2; MT.wrack.polygonOffsetUnits = -2;
  for (const k of ['shipR', 'shipK', 'shipW', 'shipG', 'cliff', 'cap']) MT[k].fog = k.startsWith('ship') ? false : true;
  MT.T = T;
}
// ---- geometry helpers ----------------------------------------------------------------------------------------------------
// a grid over rows of Z and columns of X (each column a fn of Z, increasing in X), heights from yFn; facing up
function grid(rows, cols, yFn, m, { uv = [1, 1], colour = null, up = false } = {}) {
  const nc = cols.length, pos = new Float32Array(rows.length * nc * 3), col = colour ? new Float32Array(rows.length * nc * 3) : null, idx = [];
  rows.forEach((Z, r) => cols.forEach((cf, c) => {
    const X = cf(Z), i = (r * nc + c) * 3; pos[i] = X; pos[i + 1] = yFn(X, Z, c); pos[i + 2] = -Z;
    if (col) { const k = colour(X, Z, c); col[i] = k.r; col[i + 1] = k.g; col[i + 2] = k.b; }
  }));
  for (let r = 0; r + 1 < rows.length; r++) for (let c = 0; c + 1 < nc; c++) { const a = r * nc + c, b = a + 1, d = a + nc, e = d + 1; idx.push(a, b, d, b, e, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
  if (col) g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const uvs = new Float32Array((pos.length / 3) * 2); for (let i = 0; i < pos.length / 3; i++) { uvs[i * 2] = pos[i * 3] / uv[0]; uvs[i * 2 + 1] = -pos[i * 3 + 2] / uv[1]; }
  g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  if (up) { const nn = new Float32Array(pos.length); for (let i = 1; i < nn.length; i += 3) nn[i] = 1; g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); } else g.computeVertexNormals();
  return K.shadowed(new THREE.Mesh(g, m));
}
const ROWS = (z0, z1, k = 1.05) => { const out = []; for (let z = z0; z < z1; z = Math.max(z * k, z + 0.08)) out.push(z); out.push(z1); return out; };
// a ribbon along a polyline in the ground plane: cross-section [offset, height] pairs, height above the land
function ribbon(path, section, m, { keep = () => true, lift = 0.006, uv = [1, 1] } = {}) {
  const pts = []; for (let i = 0; i + 1 < path.length; i++) { const [ax, az] = path[i], [bx, bz] = path[i + 1], n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.25); for (let k = 0; k < n; k++) pts.push([ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]); }
  pts.push(path[path.length - 1]);
  const pos = [], idx = [], ns = section.length;
  pts.forEach(([x, z], i) => {
    const [px, pz] = pts[Math.max(0, i - 1)], [qx, qz] = pts[Math.min(pts.length - 1, i + 1)], tx = qx - px, tz = qz - pz, l = Math.hypot(tx, tz), nx = tz / l, nz = -tx / l;
    for (const [o, h] of section) { const X = x + nx * o, Z = z + nz * o; pos.push(X, landY(X, Z) + lift + h, -Z); }
  });
  for (let i = 0; i + 1 < pts.length; i++) {
    if (!keep(pts[i][0], pts[i][1])) continue;
    for (let c = 0; c + 1 < ns; c++) { const a = i * ns + c, b = a + 1, d = a + ns, e = d + 1; idx.push(a, d, b, b, d, e); }
  }
  if (!idx.length) throw new Error('internet/a3t: an empty ribbon');
  { const P = (k) => new THREE.Vector3(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]), A = P(idx[0]), n = P(idx[1]).sub(A).cross(P(idx[2]).sub(A));
    if (n.y < 0) for (let k = 0; k < idx.length; k += 3) { const t = idx[k + 1]; idx[k + 1] = idx[k + 2]; idx[k + 2] = t; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  K.worldUV(g, uv[0], uv[1]);
  return K.shadowed(new THREE.Mesh(g, m));
}
function rod(a, b, r, m, seg = 6) {
  const A = V(...a), Bv = V(...b), d = Bv.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), seg);
  K.worldUV(g, 0.5, 0.5);
  const mesh = K.shadowed(new THREE.Mesh(g, m)); mesh.position.copy(A).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return mesh;
}
const lin = (hex) => new THREE.Color(hex);
// ---- the beach and the sea -----------------------------------------------------------------------------------------------
function buildGround(G, anim) {
  const rows = ROWS(0.3, 420, 1.045);
  // the sea: graded from the dark far water to the bright teal over the shallows (vertex colours)
  const S = [900, 300, 60, 30, 18, 14, 10, 6, 3, 1.5, 0];
  const SC = { 900: R.seaF[2], 300: R.seaF[2], 60: R.seaF[3], 30: R.seaF[4], 18: R.seaF[5], 14: R.seaN[4], 10: R.seaN[4], 6: R.seaN[5], 3: R.seaN[5], 1.5: R.seaN[6], 0: R.seaN[6] };
  G.add(grid(rows, S.map((s) => (Z) => Xs(Z) - s), () => 0, MT.sea, { uv: [7, 7], colour: (X, Z, c) => lin(SC[S[c]]) }));
  // the wet band, the shingle (a slow mottle of drift and size), the dune grass
  const wetCols = [0, 0.4, 0.8, 1].map((f) => (Z) => Xs(Z) + DW(Z) * f);
  G.add(grid(rows, wetCols, landY, MT.wet, { uv: [0.9, 0.9] }));
  const cl = (k) => (Z) => Math.min(Xs(Z) + Math.max(DW(Z), k), GX(Z) - 0.01);
  const shCols = [(Z) => Xs(Z) + DW(Z), cl(2.2), cl(2.8), cl(3.4), cl(4.2), cl(5.5), cl(7), cl(9), cl(12), cl(16), (Z) => GX(Z) - 0.01];
  const shTone = (X, Z) => { const d = X - Xs(Z), n = vnoise(X * 0.35, Z * 0.22), k = 1.02 - 0.08 * (1 - ss(0, 4, d)) + 0.05 * ss(2, 6, d) + (n - 0.5) * 0.16; return new THREE.Color(K.toHex(K.hx(MID.shingle).map((v) => v * k * 1.4))); };
  G.add(grid(rows, shCols, landY, MT.shingle, { uv: [1, 1], colour: shTone }));
  const gCols = [0, 0.6, 1.4, 2.4, 3.4, 4.5, 8, 30, 400].map((k) => (Z) => GX(Z) + k);
  G.add(grid(rows, gCols, (X, Z) => landY(X, Z) + 0.12 * (vnoise(X * 0.9, Z * 0.9) - 0.5) * ss(0, 2, X - GX(Z)), MT.grass, { uv: [1.2, 1.2] }));
  // the wrack line: a broken strand of dark weed and wood at the top of the wet band
  const wr = [(Z) => Xs(Z) + DW(Z) + 0.05, (Z) => Xs(Z) + DW(Z) + 0.05 + (vnoise(Z * 0.9, 4) > 0.45 ? 0.07 + 0.1 * vnoise(Z * 3, 1) : 0)];
  G.add(grid(ROWS(1, 60, 1.03), wr, (X, Z) => landY(X, Z) + 0.008, MT.wrack, { uv: [1, 1], up: true }));
  // foam: the shore wash and three swell lines that run in; widths of zero leave gaps
  const frows = ROWS(0.3, 240, 1.04), foams = [];
  const mkFoam = (y) => { const m = grid(frows, [(Z) => Xs(Z), (Z) => Xs(Z)], () => y, MT.foam, { uv: [1.5, 1.5], up: true }); m.receiveShadow = false; m.castShadow = false; G.add(m); return m; };
  const shore = mkFoam(0.012); for (let w = 0; w < 3; w++) foams.push(mkFoam(0.01 + w * 0.001));
  const setStrip = (m, fn) => { const p = m.geometry.attributes.position; frows.forEach((Z, r) => { const [a, b] = fn(Z); p.setX(r * 2, a); p.setX(r * 2 + 1, b); }); p.needsUpdate = true; };
  anim.push((t) => {
    setStrip(shore, (Z) => { const s = 0.9 + 0.5 * Math.sin(Z * 0.5 + t * 0.8), x = Xs(Z); return [x - s, x + 0.15 * (0.5 + 0.5 * Math.sin(Z * 0.5 + t * 0.8))]; });
    foams.forEach((m, w) => setStrip(m, (Z) => {
      const sw = ((t * 0.12 + w / 3 + Z * 0.0015) % 1) * 15, wd = (0.3 + 0.7 * (1 - sw / 15)) * 0.9, x = Xs(Z) - sw;
      return vnoise(Z * 0.5 + w * 7, 1) > 0.32 ? [x - wd, x] : [x, x];
    }));
    MT.T.sea.offset.set(t * 0.012, 0); MT.T.seaN.offset.set(t * 0.012, t * 0.004);
  });
}
// the trench: a dark channel with a mound of shingle either side; the cable lies in it and runs out under the surf
function buildCable(G) {
  const path = [[-12.5, -0.2], ...CAB];
  const onLand = (x, z) => x - Xs(z) > DW(z);
  G.add(ribbon(path, [[-0.5, 0], [-0.33, 0.1], [-0.2, 0.02]], MT.mound, { keep: onLand, uv: [1, 1] }));
  G.add(ribbon(path, [[0.2, 0.02], [0.33, 0.1], [0.5, 0]], MT.mound, { keep: onLand, uv: [1, 1] }));
  G.add(ribbon(path, [[-0.2, 0], [0.2, 0]], MT.trench, { keep: (x, z) => x - Xs(z) > -9, lift: 0.014, uv: [0.9, 0.9] }));
  const pts = []; for (let i = 0; i + 1 < path.length; i++) { const [ax, az] = path[i], [bx, bz] = path[i + 1], n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.4); for (let k = 0; k < n; k++) { const x = ax + ((bx - ax) * k) / n, z = az + ((bz - az) * k) / n; pts.push(V(x, Math.max(-0.02, landY(x, z)) + 0.045, z)); } }
  pts.push(V(6.75, landY(6.6, 19.5) + 0.05, 19.9));
  const tube = K.shadowed(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 220, 0.055, 6), MT.rope)); G.add(tube);
}
// pebbles near us: small flattened stones that throw their own shadows (fewer in the cursor lane)
function buildStones(G, P) {
  const R0 = rng(17), g = new THREE.IcosahedronGeometry(1, 0), N = 240, im = new THREE.InstancedMesh(g, MT.stone, N), o = new THREE.Object3D();
  let n = 0;
  for (let k = 0; k < N * 4 && n < N; k++) {
    const Z = 2.2 + R0() * 10, X = Xs(Z) + DW(Z) + 0.2 + R0() * 9, sx = P.vx + (P.f * X) / Z;
    if (X > GX(Z) - 1 || (sx > 124 && sx < 176 && R0() < 0.75)) continue;
    const r = 0.03 + R0() * R0() * 0.08;
    o.position.copy(V(X, landY(X, Z) + r * 0.25, Z)); o.rotation.set(R0() * 3, R0() * 3, R0() * 3); o.scale.set(r * 1.3, r * 0.55, r); o.updateMatrix(); im.setMatrixAt(n, o.matrix);
    im.setColorAt(n, new THREE.Color(K.toHex(K.hx(MID.shingle).map((v) => v * (1.2 + R0() * 0.5))))); n++;
  }
  im.count = n; G.add(K.shadowed(im));
}
// the landing station: brick box, buff parapet, rock plinth, door, windows with sills, chimney, mast and dish
function buildStation(G0) {
  const { x0, x1, z0, z1, h } = ST, base = landY(x0, z0) - 0.05, by = -0.9, G = new THREE.Group(); G.position.y = base; G0.add(G);
  G.add(box(x0, x1, by, h - 0.3, z0, z1, MT.brick, { uv: [1.92, 1.44] }));
  G.add(box(x0 - 0.06, x1 + 0.06, by, 0.35, z0 - 0.06, z1 + 0.06, MT.plinth, { uv: [1.2, 1.2] }));
  G.add(box(x0 - 0.12, x1 + 0.12, h - 0.3, h, z0 - 0.12, z1 + 0.12, MT.buff, { uv: [2, 2] }));      // parapet cap
  G.add(box(x0 + 0.2, x1 - 0.2, h - 0.25, h - 0.1, z0 + 0.2, z1 - 0.2, MT.roof, { uv: [2, 2] }));    // roof inside the parapet
  // front (toward us): a door with a step and a window with a sill
  G.add(box(x0 + 1.4, x0 + 2.8, 0.3, 2.4, z0 - 0.04, z0 + 0.02, MT.door, { uv: [1, 1] }));
  G.add(box(x0 + 1.25, x0 + 2.95, 2.4, 2.55, z0 - 0.1, z0, MT.buff, { uv: [1, 1] }));
  G.add(box(x0 + 1.2, x0 + 3.0, 0, 0.3, z0 - 0.5, z0, MT.buff, { uv: [1, 1] }));
  G.add(box(x0 + 4.4, x0 + 6.4, 1.3, 3.0, z0 - 0.03, z0 + 0.02, MT.glass, { uv: [0.5, 0.5] }));
  G.add(box(x0 + 4.3, x0 + 6.5, 1.18, 1.3, z0 - 0.14, z0, MT.buff, { uv: [1, 1] }));
  // the sea wall: three windows with sills and lintels
  for (const [a, b] of [[1.3, 2.2], [3.1, 4.0], [4.9, 5.6]]) {
    G.add(box(x0 - 0.03, x0 + 0.02, 1.4, 3.0, z0 + a, z0 + b, MT.glass, { uv: [0.5, 0.5] }));
    G.add(box(x0 - 0.14, x0, 1.28, 1.4, z0 + a - 0.08, z0 + b + 0.08, MT.buff, { uv: [1, 1] }));
    G.add(box(x0 - 0.06, x0, 3.0, 3.14, z0 + a - 0.1, z0 + b + 0.1, MT.buff, { uv: [1, 1] }));
  }
  // a downpipe on the corner, a vent grille, the chimney
  G.add(rod([x0 + 0.12, 0.35, z0 - 0.1], [x0 + 0.12, h - 0.2, z0 - 0.1], 0.05, MT.steel));
  G.add(box(x0 + 7.0, x0 + 7.6, 2.8, 3.2, z0 - 0.04, z0, MT.steel));
  G.add(box(x0 + 5.5, x0 + 6.6, h - 0.3, h + 1.6, z0 + 1.5, z0 + 2.3, MT.brick, { uv: [1.92, 1.44] }));
  G.add(box(x0 + 5.42, x0 + 6.68, h + 1.5, h + 1.66, z0 + 1.42, z0 + 2.38, MT.buff, { uv: [1, 1] }));
  // the mast and the dish, turned to the sea and the sun so it is the brightest thing in the shot
  const mx = x0 + 2.0, mz = z0 + 2.5, mt = h + 3.4;
  G.add(rod([mx, h - 0.1, mz], [mx, mt - 0.4, mz], 0.07, MT.steel));
  G.add(rod([mx, mt - 0.9, mz], [mx + 0.9, h - 0.1, mz + 0.6], 0.035, MT.steel));
  const dish = K.shadowed(new THREE.Mesh(new THREE.SphereGeometry(2.0, 24, 8, 0, Math.PI * 2, 0, 0.6), MT.white));
  const aim = new THREE.Vector3(-0.85, 0.35, 0.4).normalize();   // three coords: left, up, toward us
  dish.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), aim);
  dish.position.copy(V(mx, mt, mz)).addScaledVector(aim, 1.75); G.add(dish);
  G.add(rod([mx, mt, mz], [mx + aim.x * 0.55, mt + aim.y * 0.55, mz - aim.z * 0.55], 0.03, MT.steel));
}
// banded marker posts along the cable
function buildPosts(G) {
  for (const [px, pz] of POSTS) {
    const w = 0.14, y0 = landY(px, pz + w);
    for (let k = 0; k * 0.22 < 1.15; k++) G.add(box(px - w, px + w, k === 0 ? y0 - 0.3 : y0 + k * 0.22, y0 + Math.min(1.15, (k + 1) * 0.22), pz, pz + 2 * w, k % 2 ? MT.whiteP : MT.redP));
    G.add(box(px - w - 0.02, px + w + 0.02, y0 + 1.15, y0 + 1.19, pz - 0.02, pz + 2 * w + 0.02, MT.whiteP));
  }
}
// boulders: lumpy, squat, sunk into the shingle
function buildRocks(G) {
  ROCKS.forEach(([x, z, r], k) => {
    const g = new THREE.IcosahedronGeometry(1, 3), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i), n = 1 + 0.22 * (vnoise(vx * 1.6 + k * 5, vz * 1.6 + vy * 1.3) - 0.5) + 0.08 * (vnoise(vx * 4 + 2, vy * 4 + vz * 4) - 0.5); p.setXYZ(i, vx * n * 1.2 * r, vy * n * 0.85 * r, vz * n * r); }
    g.computeVertexNormals(); K.worldUV(g, 0.9, 0.9);
    const m = K.shadowed(new THREE.Mesh(g, MT.rock)); m.rotation.y = k * 1.3; m.position.copy(V(x, landY(x, z) + r * 0.5 - 0.15, z)); G.add(m);
  });
  // driftwood along the tideline, a coil of cable on its drum hub near us (right, out of frame in the pick)
  G.add(rod([0.4, landY(0.4, 13) + 0.1, 13], [3.6, landY(3.6, 13.8) + 0.1, 13.8], 0.13, MT.drift, 7));
  G.add(rod([3.4, landY(3.4, 13.7) + 0.1, 13.7], [3.9, landY(3.9, 13.3) + 0.25, 13.3], 0.05, MT.drift, 5));
  for (let k = 0; k < 3; k++) { const t = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.75 - k * 0.04, 0.075, 6, 28), MT.rope)); t.rotation.x = -Math.PI / 2; t.position.copy(V(5.4, landY(5.4, 3.4) + 0.08 + k * 0.13, 3.4)); G.add(t); }
}
// the cable ship far out on the swell, kept at screen x 52 whatever the lens (as a3d does)
function buildShip(G, P) {
  const Z = 165, px = Z / P.f, X0 = (52 - P.vx) * px, L = 62 * px, hh = 5.4 * px, B = 14, sh = 12 * px;
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(L - 4, 0); s.lineTo(L + 2, hh); s.lineTo(-2, hh); s.lineTo(0, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: B, bevelEnabled: false }); g.translate(X0, -0.5, -(Z + B)); K.worldUV(g, 6, 4);
  G.add(K.shadowed(new THREE.Mesh(g, MT.shipR)));
  G.add(box(X0 - 2, X0 + L + 2, hh - 0.9, hh + 0.3, Z - 0.1, Z + B, MT.shipK));
  G.add(box(X0 + 8 * px, X0 + 22 * px, hh, sh, Z + 2, Z + B - 2, MT.shipW, { uv: [6, 4] }));
  G.add(box(X0 + 10 * px, X0 + 20 * px, sh * 0.7, sh * 0.88, Z + 1.9, Z + 2.1, MT.shipG));
  G.add(box(X0 + L - 14 * px, X0 + L - 12 * px, hh, sh * 1.15, Z + 3, Z + 5, MT.shipK));
  G.add(box(X0 + L - 20 * px, X0 + L - 8 * px, sh * 1.05, sh * 1.15, Z + 3, Z + 5, MT.shipK));
}
// the far headland right of the lane: a hazy slate cliff with a grass cap
function buildHeadland(G, P) {
  const Z = 175, n = 40, xs = [];
  for (let k = 0; k <= n; k++) xs.push(18 + (k / n) * 260);
  const top = (X) => { const sx = P.vx + (P.f * X) / Z; return EYE + ((3 + 7 * vnoise(sx / 34, 2) + 4 * ss(232, 300, sx)) * Z) / P.f; };
  const face = (yA, yB, m) => { const pos = [], idx = []; xs.forEach((X, i) => { const t = top(X); pos.push(X, yA(t), -Z, X, yB(t), -Z); if (i) { const a = (i - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); K.worldUV(g, 18, 12); const ms = new THREE.Mesh(g, m); ms.receiveShadow = true; G.add(ms); };
  face(() => -1, (t) => t - 2.6, MT.cliff); face((t) => t - 2.6, (t) => t, MT.cap);
}
// one world per shot
const worlds = new Map();
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildGround(G, anim); buildCable(G); buildStones(G, P); buildStation(G); buildPosts(G); buildRocks(G); buildShip(G, P); buildHeadland(G, P);
  const sky = K.skyDome(scene, { top: '#3a7cc2', mid: '#86c4ec', horizon: '#d6ecf8', cloud: '#ffffff', cloudShade: '#a6bccf', cover: 0.67 });
  anim.push((t) => { sky.t = t; });
  K.sun(scene, { toSun: [-0.7, 0.45, 0.55], colour: 0xffe4bc, intensity: 3.9, centre: [5, 0, 13], size: 20 });
  scene.add(new THREE.HemisphereLight(0xa4c8ee, 0xb8a888, 1.7));
  scene.fog = new THREE.Fog(0xb4d2e6, 45, 420);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: EYE, far: 3000 });
  const w = { scene, cam, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
const shot = (P) => ({ vx: 215, vy: 86, f: 124, ...P });
function paint(img, fl, P, t, mask) {
  const w = world(shot(P));
  w.update(fl.motion === false ? 0 : t);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.08, grain: 0.04, edge: 0.45, crease: 0.18, ao: 0.4 });
}
SCENES['internet/a3t'] = {
  name: 'Cable landing: textured (three.js)',
  title: 'Internet: the cable landing beach, from the shingle (three.js)',
  card: 'NEW (three.js): the same cable landing as A3D, rebuilt as real 3D in three.js: the low sun casts real shadows from the station, the marker posts, the boulders, the trench mounds and single pebbles; the beach slopes up from the waterline to a shingle berm; pebbles, old brick, red rock with lichen, twisted rope and wet sand are small noisy textures; the sea is graded from dark far water to teal shallows and its rippled surface breaks the sun into a glitter path. Foam lines run in, the glitter shimmers, the clouds drift.',
  layer: 'internet',
  mode: 'full',
  ramps: R,
  s2: { default: 0.84 },
  takes: [
    { id: 'IT1', name: 'A low brick station, sea wall in sun', area: 'form', refs: ['r6', 'r10'], seen: 'Old red brick in even courses with pale sunk mortar (r6); a low building above the beach (r10).', rule: 'One brick box with a buff parapet, plinth, door, windows with real sills, a chimney and a dish on a mast; the sea wall in sun, the front in shade.', apply: 'three.js boxes with a 24 × 9 cm brick texture tiled in metres; sills and parapet cast their own shadows.' },
    { id: 'IT2', name: 'The cable in its trench', area: 'form', refs: ['r7', 'r3'], seen: 'Twisted rope in a dark trench (r7, r3).', rule: 'A dark channel with a mound of shingle either side, the rope lying in it and running out under the surf.', apply: 'Ribbons with a cross-section along a3d’s cable path; a tube with a twisted-strand texture.' },
    { id: 'IT3', name: 'The sun breaks on the sea', area: 'light', refs: ['r1', 'r2'], seen: 'Far water darker than the sky, a bright broken path under a low sun (r1, r2).', rule: 'A graded sea, teal in the shallows; the glitter path comes from the light, not painted on.', apply: 'A phong sea with a rippled normal map; the specular highlight of the low sun falls where a3d painted its band.' },
    { id: 'IT4', name: 'Long real shadows toward us', area: 'light', refs: ['r2', 'r4'], seen: 'Rocks drop dark shadows away from the lit side (r2, r4).', rule: 'Every solid thing, down to a pebble, throws a shadow toward us and to the right.', apply: 'One directional light with a tight PCF shadow map; AO in the creases.' },
    { id: 'IT5', name: 'Surf in lines, wet sand, a berm of shingle', area: 'texture', refs: ['r5', 'r8'], seen: 'Foam as broken lines at the water line (r5); pebbles as light and dark cells (r8).', rule: 'A wet dark band with a wrack line at its top, then a sloping berm of pebbles; no flat fills.', apply: 'Jittered-cell pebble texture, slow tonal drift in vertex colours, scattered stones near us.' },
    { id: 'IT6', name: 'The swell runs in', area: 'motion', refs: ['r1', 'r4'], seen: 'The swell comes in as ranks that steepen and break (r1).', rule: 'Foam lines run toward the shore and widen; the glitter shimmers; the wash comes and goes.', apply: 'Foam strips rebuilt per frame from a3d’s phases; the sea’s normal map drifts.' },
    { id: 'IT8', name: 'Warm brick and rock, cool sea', area: 'palette', refs: ['r2', 'r6'], seen: 'Red-brown ledges against blue-green water (r2); warm old brick (r6).', rule: 'Brick, rock, rope and the sunlit shingle are the warm notes; sea and sky stay cool; each material dithers only within its own ramp.', apply: 'a3d’s ramps as palette bands; the sea band reaches the foam whites for the glitter.' },
    { id: 'IT7', name: 'Red hull, white house, far out', area: 'form', refs: ['r9'], seen: 'A cable ship with a red hull, white house and aft gantry (r9).', rule: 'A small red-hulled ship on the horizon at left, crisp against the haze.', apply: 'An extruded hull at 165 m kept at a3d’s screen position.' },
  ],
  thumbs: [
    { label: 'the shingle, station at the end of the line' },
    { label: 'vanishing point further right', vx: 232 },
    { label: 'a lower horizon, wider lens', vy: 96, f: 108 },
    { label: 'the horizon higher', vy: 74, f: 136 },
  ],
  pick: 0,
  pickWhy: 'Same as A3D, so the two renderers can be compared shot for shot.',
  landed: {
    IT1: 'yes: the sea wall takes the sun warm and bright, the front is in shade; parapet, sills and chimney cast their own shadows; the dish catches the light.',
    IT2: 'yes: the trench mounds shade the channel and the rope runs from under the surf to the station.',
    IT3: 'yes: the glitter path falls where a3d painted it, broken by the ripple normals; far water darker, shallows teal.',
    IT4: 'yes: posts, boulders, the station and single stones throw long shadows toward us and to the right.',
    IT5: 'partly: the wet band, wrack line and berm read; the pebble texture is a fine speckle and the scattered stones read mostly as dark dots.',
    IT6: 'yes: the foam lines run in and widen, the wash comes and goes, the glitter shimmers.',
    IT7: 'partly: the ship sits where a3d’s does, but backlit its white house reads grey.',
    IT8: 'yes: brick, rock and rope are the warm notes against the cool sea and sky.',
  },

  // the engine path draws nothing (render) and the three.js frame is written in postSnap, honouring the pass flags
  render() {
    return { L: { amb: 0.36, key: { dir: [-0.7, -0.45, -0.55], i: 0.8 }, points: [], haze: { pos: 0.72, amt: 0.45 } }, notes: [],
      keepOut: [{ x: 48, y: 56, w: 70, h: 20 }, { x: 0, y: 100, w: 100, h: 60 }] };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
