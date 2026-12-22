// drivers/z5-3t (round 12: the tokens ride the whole belt loop round both drums instead of jumping back at the top; from z4-3t). Before: drivers/z4-3t (round 11: the belt now wraps real pulleys and the stone stands further left; from z3t). Before: drivers/z3t (version Z = Y with the stone: owner, 2026-12-21: "Put the rosetta stone in front of this, in that dead space
// between the large cogs and the small little wheel, and fix clipping issues"). The reduction bay of Y, now with the
// Rosetta-style tablet of drivers/a3t (one text in three invented scripts, its upper right corner broken away) standing on a
// low plinth on the slab floor in front of the gear frame, where the oil puddle was, under its own hung lamp. The notice
// plate on the bulkhead stays. Clipping fixed: the great gear no longer dips into the frame's base (the train is
// tilted 10 degrees, not 15), the pipe run clears the wall pilasters, the cable trays hang below the ceiling beams, the screens
// sit on the wall between pilasters, rock bolts and glowing veins sit on the rock's own facets, the dial, the coupling and the
// wall lamp sit on flattened patches of the back wall, nothing floats off a wall. Needs `T3` (the kit) in scope.
{
const K = T3, { THREE, V, box, mat } = K;
const { dark: dK, slate: dS, gold: dG, cream: dC } = SP_PAL['drv-museum'];
const Kd = dK[1], K0 = dK[0], S = dS[2], S1 = dS[1], G = dG[3], G2 = dG[2], Cr = dC[1];
const h2 = K.hash2, tn = K.tnoise, TAU2 = Math.PI * 2;
// ---- layout (metres: x right, y up, z away; the floor is y 0) ------------------------------------------------------------
const BACKFLAT = [[0.807 + 1.2, 2.125, 1.5], [3.6 + 1.2, 4.9, 1.9], [3.12 + 1.2, 3.4, 0.9]];   // coupling, dial, wall lamp (x measured from ROCKX = -1.2)
const XL = -7, XR = 6.5, ZB = 14, YC = 7.4;               // left concrete wall, right rock wall, back wall, ceiling
const ZA = 7.0, ZB2 = 7.55, TH = 0.3;                       // gear planes: G1+G2 at ZA, G2b+G3 at ZB2 (the plane's back face)
const MOD = 0.08;
const GEARS = [
  { n: 12, x: -3.0, y: 2.5, z: ZA },   // G1: the small fast one, fed by the belt
  { n: 30, x: -1.32, y: 2.5, z: ZA },  // G2
  { n: 14, x: -1.32, y: 2.5, z: ZB2 }, // G2b: coaxial with G2
  { n: 40, x: 0.766, y: 1.94, z: ZB2 },// G3: the great slow one, its shaft goes into the rock
];
const ALPHA = (-10 * Math.PI) / 180, W1 = 0.3;
const ROCKX = -1.2;                                         // the back wall is concrete left of this and rock right of it
// ---- bands ---------------------------------------------------------------------------------------------------------------
const SP = (r) => spSpan('drv-museum', r);
const BANDS = [
  { name: 'void', ramps: [SP([K0, Kd])], cool: false },
  ...[['concrete', [Kd, S1, S]], ['floor', [Kd, S1, S]], ['steel', [Kd, S1, S, G2]], ['rock', [Kd, S1, S]], ['gear', [Kd, G2, G, Cr]],
    ['brass', [Kd, S, G, Cr]], ['glow', [G, Cr]], ['belt', [Kd, S1]], ['sign', [Kd, S1, S, Cr]], ['stone', [Kd, S, G, Cr]], ['plinth', [Kd, S1, S]], ['pipe', [Kd, S, G2]], ['oil', [Kd, G2, G]], ['haz', [Kd, G2, G, Cr]], ['tok', [G, Cr]]].map(([name, r]) => ({ name, ramps: [SP(r)], cool: false })),
];
const R = Object.fromEntries(BANDS.map((b) => [b.name, b.ramps[0]]));
for (const n of Object.keys(R)) if (n !== 'void') R[n + '~s2'] = R[n].map((h, i, a) => a[Math.max(0, i - 1)]);
// the critters' ramps (owner, 2026-12-22: "a small critter ramp so critters keep the game's colours"): the Bus-Beetle
// sprite's own colours (bodies #55ffff and #ff55ff, the white crest and feet, dark eyes), used only by critters
// (props3t/drivers.critters.js). drv-museum holds no cyan or magenta and the kit snaps every band to the mode's
// palette, so the palette here is built in a mode of museum colours plus these; the set piece's ramps are museum
// colours and snap to themselves.
const CRIT = [['#0a3a3a', '#1a7a7a', '#33bbbb', '#55ffff'], ['#3a0a3a', '#7a1a7a', '#bb33bb', '#ff55ff'], ['#7a7a7a', '#bbbbbb', '#ffffff'], ['#05060a', '#1c1c24']];
const CRIT_MODE = 'drv-museum+critter';
BANDS.push({ name: 'critter', ramp: 'sign', ramps: CRIT, cool: false });
let PAL = null, MT = null, SIGN = null, PUD = [];
// ---- the stone: a3t's tablet at 0.95 scale (1.12 m wide, 1.58 m tall, 0.3 m thick), on a 0.4 m plinth, face at z SZ ----------
const SX = -2.8, SZ = 4.2, STH = 0.3, SY = 0.4, SC = 0.95, SWM = 1.32 * SC, SHM = 1.86 * SC;
const OUTLINE = [[-0.6, 0], [0.63, 0], [0.66, 0.5], [0.65, 1.2], [0.64, 1.42], [0.55, 1.47], [0.5, 1.56], [0.41, 1.59], [0.36, 1.68],
  [0.25, 1.72], [0.2, 1.8], [0.08, 1.84], [-0.2, 1.86], [-0.5, 1.84], [-0.65, 1.8], [-0.66, 1.1], [-0.64, 0.16], [-0.62, 0.07]].map(([x, y]) => [x * SC, y * SC]);
const TW = 72, TH2 = 102;
// the upper register: square pictographs, 5 × 5, sparse strokes (a sun, an eye, a figure, a plug, a chip, a wave...)
const GLYPHS = [
  ['.###.', '#...#', '#.#.#', '#...#', '.###.'], ['.....', '.###.', '#.#.#', '.###.', '.....'], ['..#..', '.###.', '..#..', '.#.#.', '#...#'],
  ['.#.#.', '.#.#.', '#####', '.###.', '..#..'], ['#.#.#', '#####', '#...#', '#####', '#.#.#'], ['.....', '#.#.#', '.#.#.', '.....', '#####'],
  ['#...#', '.#.#.', '..#..', '.#.#.', '#...#'], ['.###.', '.#.#.', '.###.', '..#..', '.###.'], ['..#..', '..##.', '..#..', '..##.', '..#..'],
  ['.###.', '#...#', '#...#', '#...#', '#...#'], ['##...', '.#...', '.###.', '...#.', '...##'], ['#....', '#....', '#####', '....#', '....#'],
  ['..#..', '.#.#.', '#...#', '.....', '#####'], ['#.#..', '###..', '..#..', '..###', '..#.#'],
];
function scriptMap() {
  const M = new Uint8Array(TW * TH2), put = (x, y) => { if (x >= 3 && x < TW - 3 && y >= 3 && y < TH2 - 2) M[y * TW + x] = 1; };
  const hline = (x0, x1, y) => { for (let x = x0; x <= x1; x++) put(x, y); };
  // register 1: four rows of ten glyphs; the second row holds a cartouche (a rounded frame round three glyphs)
  const CART = { row: 1, c0: 3, c1: 5 };
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) {
    if (r === CART.row && (c === CART.c0 - 1 || c === CART.c1 + 1)) continue;
    if (h2(r * 13 + c, 5) < 0.08) continue;
    const g = GLYPHS[Math.floor(h2(c * 7 + r, r + 3) * GLYPHS.length)], x0 = 7 + c * 6, y0 = 6 + r * 8;
    for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) if (g[j][i] === '#') put(x0 + i, y0 + j);
  }
  { const x0 = 7 + CART.c0 * 6 - 2, x1 = 7 + CART.c1 * 6 + 6, y0 = 6 + CART.row * 8 - 2, y1 = y0 + 8;
    hline(x0 + 1, x1 - 1, y0); hline(x0 + 1, x1 - 1, y1); for (let y = y0 + 1; y < y1; y++) { put(x0, y); put(x1, y); } }
  hline(4, TW - 5, 39);
  // register 2: four lines of joined cursive: each word a baseline stroke carrying teeth, loops, tall ascenders and a
  // tail at its end, with dots above or below some letters
  for (let k = 0; k < 4; k++) {
    const yb = 47 + k * 7; let x = 5 + Math.floor(h2(k, 21) * 3);
    while (x < TW - 9) {
      const len = 6 + Math.floor(h2(x, k + 30) * 9), x1 = Math.min(x + len, TW - 6);
      hline(x, x1, yb);
      for (let u = x + 1; u < x1 - 1;) {
        const q = h2(u, k + 40);
        if (q < 0.3) { put(u, yb - 1); u += 2; }                                           // a tooth
        else if (q < 0.55) { put(u, yb - 1); put(u, yb - 2); put(u + 1, yb - 3); put(u + 2, yb - 2); put(u + 2, yb - 1); u += 4; } // a loop
        else if (q < 0.72) { for (let y = 1; y <= 4; y++) put(u, yb - y); put(u + 1, yb - 4); u += 3; }  // an ascender with a hook
        else u += 2;
        if (h2(u, k + 45) > 0.85) put(u - 1, h2(u, k + 46) > 0.5 ? yb - 5 : yb + 2);   // a dot
      }
      put(x1 + 1, yb + 1); put(x1 + 1, yb + 2); put(x1, yb + 3);                           // the tail
      x = x1 + 3 + Math.floor(h2(x, k + 70) * 2);
    }
  }
  hline(4, TW - 5, 72);
  // register 3: three lines of runes, ticks up, down or through a stem line, in groups; a gap in the stem between words
  for (let k = 0; k < 3; k++) {
    const ys = 79 + k * 8; let x = 5;
    while (x < TW - 8) {
      const n = 2 + Math.floor(h2(x, k + 80) * 4), x1 = Math.min(x + n * 2, TW - 5);
      hline(x, x1, ys);
      for (let t = x + 1; t < x1; t += 2) {
        const q = h2(t, k + 90);
        if (q < 0.3) { put(t, ys - 1); put(t, ys - 2); put(t, ys - 3); }
        else if (q < 0.55) { put(t, ys + 1); put(t, ys + 2); put(t, ys + 3); }
        else if (q < 0.8) { put(t, ys - 2); put(t, ys - 1); put(t, ys + 1); put(t, ys + 2); }
        else put(t, ys - 2);
      }
      x = x1 + 3;
    }
  }
  return M;
}
// ---- the notice: one message in three scripts, as a bitmap (row 0 at the top) ------------------------------------------------
const SW = 96, SH = 44;
function signMap() {
  const M = new Uint8Array(SW * SH), put = (x, y) => { if (x >= 3 && x < SW - 3 && y >= 3 && y < SH - 3) M[y * SW + x] = 1; };
  const hl = (x0, x1, y) => { for (let x = x0; x <= x1; x++) put(x, y); };
  // line 1: square pictographs, 5 x 5
  for (let c = 0; c < 13; c++) { const x0 = 6 + c * 7; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const e = i === 0 || i === 4 || j === 0 || j === 4; if (h2(c * 31 + i, j + 9) > (e ? 0.45 : 0.72)) put(x0 + i, 5 + j); } }
  hl(5, SW - 6, 13);
  // line 2: joined cursive with teeth, loops and dots
  { let x = 6; const yb = 22;
    while (x < SW - 10) { const len = 7 + Math.floor(h2(x, 4) * 9), x1 = Math.min(x + len, SW - 7); hl(x, x1, yb);
      for (let u = x + 1; u < x1 - 1;) { const q = h2(u, 8); if (q < 0.3) { put(u, yb - 1); u += 2; } else if (q < 0.55) { put(u, yb - 1); put(u, yb - 2); put(u + 1, yb - 3); put(u + 2, yb - 2); put(u + 2, yb - 1); u += 4; } else if (q < 0.72) { for (let y = 1; y <= 4; y++) put(u, yb - y); u += 3; } else u += 2; }
      put(x1 + 1, yb + 1); put(x1, yb + 2); x = x1 + 4; } }
  hl(5, SW - 6, 28);
  // line 3: runes, ticks up, down or through a stem
  { let x = 6; const ys = 36;
    while (x < SW - 8) { const n = 2 + Math.floor(h2(x, 14) * 4), x1 = Math.min(x + n * 2, SW - 6); hl(x, x1, ys);
      for (let t = x + 1; t < x1; t += 2) { const q = h2(t, 19); if (q < 0.3) { put(t, ys - 1); put(t, ys - 2); put(t, ys - 3); } else if (q < 0.55) { put(t, ys + 1); put(t, ys + 2); put(t, ys + 3); } else if (q < 0.8) { put(t, ys - 2); put(t, ys - 1); put(t, ys + 1); put(t, ys + 2); } else put(t, ys - 2); }
      x = x1 + 3; } }
  return M;
}
function init() {
  if (PAL) return;
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  window.NULLION.pal.addPalette(CRIT_MODE, [...Object.values(SP_PAL['drv-museum']).flat(), ...CRIT.flat()].map(rgb), 40);
  PAL = K.palette(BANDS, { mode: CRIT_MODE });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  // board-marked concrete: 0.2 m boards (five to a metre), each its own tone, butt joints, tie holes on a 0.6 m grid, streaks of damp
  const boardT = K.canvasTex(60, (x, y) => {
    const b = Math.floor(y / 12), v = y % 12, off = (b * 23) % 60, xs = (x + off) % 60;
    if (v === 0) return 0.6;
    if (xs === 0 && b % 2 === 0) return 0.66;
    if (x % 30 >= 14 && x % 30 <= 16 && y % 36 >= 22 && y % 36 <= 24) return 0.3;      // a tie hole
    let t = 0.9 + (h2(b, 5) - 0.5) * 0.1 + (h2(x >> 3, b + 11) - 0.5) * 0.05 + (tn(x / 10, y / 10, 6) - 0.5) * 0.07;
    if (v === 1) t -= 0.04;
    if (h2(x >> 2, 3) > 0.9 && v > 4) t -= 0.07;                                     // a damp run down the face
    return t;
  });
  const slabT = K.canvasTex(64, (x, y) => {
    const u = x % 32, v = y % 32;
    if (u === 0 || v === 0) return 0.5;
    let t = 0.88 + (h2(x >> 5, (y >> 5) + 4) - 0.5) * 0.1 + (tn(x / 12, y / 12, 5) - 0.5) * 0.1;
    if (tn(x / 22 + 4, y / 22 + 2, 3) > 0.72) t -= 0.14;                              // an oil patch
    if (u > 6 && u < 26 && v > 14 && v < 18 && h2(x >> 5, y >> 5) > 0.5) t += 0.08;   // a worn tread line
    if ((u % 16 === 8) && (v % 16 === 8)) t -= 0.12;                                   // a drain rivet
    return t;
  });
  const plateT = K.canvasTex(64, (x, y) => {
    const u = x % 32, v = y % 32;
    if (u === 0 || v === 0) return 0.5;
    if (u === 1 || v === 1) return 1.0;
    if ((u < 5 || u > 27) && v % 10 === 5) return 1.06;
    return 0.86 + (tn(x / 9, y / 9, 7) - 0.5) * 0.1 + (h2(x >> 2, y) - 0.5) * 0.04;
  });
  const gearT = K.canvasTex(32, (x, y) => 0.9 + (tn(x / 5, y / 5, 6) - 0.5) * 0.16 + (h2(x, y) - 0.5) * 0.04);
  const rockT = K.canvasTex(64, (x, y) => {
    let t = 0.84 + (tn(x / 14, y / 14, 4) - 0.5) * 0.2 + (tn(x / 5, y / 5, 12) - 0.5) * 0.1;
    if (tn(x / 9 + 7, y / 4 + 1, 7) > 0.74) t -= 0.18;                                // a seam
    t += Math.sin(y * 0.55 + tn(x / 20, 3, 4) * 5) * 0.06;                            // strata bands
    if (h2(x, y + 40) > 0.985) t += 0.2;                                               // a mineral glint
    return t;
  });
  const pipeT = K.canvasTex(32, (x, y) => (y % 16 === 0 ? 0.55 : 0.9 + (tn(x / 6, y / 6, 5) - 0.5) * 0.12));
  const hazT = K.canvasTex(32, (x, y) => (((x + y) >> 3) & 1 ? 0.95 : 0.35) + (h2(x, y) - 0.5) * 0.06);
  const marbleT = K.canvasTex(64, (x, y) => 0.9 + (tn(x / 16 + 3, y / 7, 5) - 0.5) * 0.25 + (Math.abs(Math.sin((x + tn(x / 9, y / 9, 6) * 30) * 0.2)) < 0.07 ? -0.25 : 0));
  const scrT = K.canvasTex(32, (x, y) => (y % 3 === 0 ? 0.55 : 0.95) * (h2(x >> 1, y >> 2) > 0.55 ? 1 : 0.7));
  const clothT = K.canvasTex(32, (x, y) => 0.8 + ((x + y) % 4 === 0 ? 0.1 : 0) + (tn(x / 4, y / 6, 4) - 0.5) * 0.25);
  const dialT = K.canvasTex(64, (x, y) => { const dx = x - 32, dy = y - 32, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (r > 30) return 0.4; if (r > 25 && Math.round(a * 8) % 2 === 0 && r < 29) return 1.0; if (Math.abs(a + 0.9) < 0.05 && r < 24) return 1.0; return 0.55 + (30 - r) * 0.004; });
  const SM = signMap(), STM = scriptMap();
  // the stone's face: the scripts cut as grooves, each groove's lower lip catching the light from above, a few pits
  const stoneT = K.canvasTex(TW, (x, y) => {
    if (STM[y * TW + x]) return 0.36;
    let t = 0.9 + (tn(x / 9, y / 9, 8) - 0.5) * 0.1;
    if (y > 0 && STM[(y - 1) * TW + x]) t = 1.0;
    else if (h2(x, y) > 0.975) t -= 0.12;
    return t;
  }, { h: TH2 });
  const stoneSideT = K.canvasTex(32, (x, y) => 0.8 + (tn(x / 4, y / 4, 8) - 0.5) * 0.18);
  const signT = K.canvasTex(SW, (x, y) => {
    if (x < 2 || y < 2 || x >= SW - 2 || y >= SH - 2) return 0.35;
    if (SM[y * SW + x]) return 1.0;
    return 0.42 + (tn(x / 6, y / 6, 12) - 0.5) * 0.08;
  }, { h: SH });
  SIGN = { w: SW, h: SH };
  const dsd = THREE.DoubleSide;
  MT = {
    wall: M('concrete', '#9a948a', { map: boardT }), wallDS: M('concrete', '#9a948a', { map: boardT, side: dsd }), ceil: M('concrete', '#6e6a62', { map: boardT }),
    floor: M('floor', '#8e887c', { map: slabT, phong: true, shininess: 14, specular: 0x14110c }),
    steel: M('steel', '#847c70', { map: plateT, phong: true, shininess: 26, specular: 0x2a2418 }), steelDark: M('steel', '#4c473f', { map: plateT }),
    rock: M('rock', '#7e786c', { map: rockT, side: dsd }),
    gear: M('gear', '#c9a050', { map: gearT, phong: true, shininess: 50, specular: 0x5a4624, side: dsd }),
    brass: M('brass', '#d0a850', { map: gearT, phong: true, shininess: 40, specular: 0x4a3a1c }),
    pipe: M('pipe', '#8a7a58', { map: pipeT }), cable: M('belt', '#2a2620'), belt: M('belt', '#38322a'),
    marble: M('floor', '#bdb4a0', { map: marbleT, phong: true, shininess: 80, specular: 0x6a5a3a }), enamel: M('haz', '#a8502a', { phong: true, shininess: 90, specular: 0x7a5a3a }),
    screen: M('tok', '#c8a050', { map: scrT, emissive: '#e0a850' }), cloth: M('belt', '#6a5a3c', { map: clothT, side: dsd }), dial: M('sign', '#e8dcb8', { map: dialT, emissive: '#b08030' }),
    haz: M('haz', '#d8b050', { map: hazT }), tok: M('tok', Cr, { emissive: '#ffd890' }), oil: K.water('oil', '#9a7a3a', { shine: 140, dark: 1.0 }), foam: M('brass', '#d0a850'),
    sign: M('sign', '#d8ceb0', { map: signT }),
    stone: [M('stone', '#a89e88', { map: stoneT }), M('stone', '#6a6256', { map: stoneSideT })],
    plinth: M('plinth', '#6e675c', { map: slabT }), plinthCap: M('plinth', '#8a8274', { map: slabT }),
    glow: M('glow', Cr, { emissive: '#f0e0b0' }), sod: M('glow', G, { emissive: '#e0a04a' }), void: M('void', K0, { side: dsd }),
  };
}
// ---- parts -----------------------------------------------------------------------------------------------------------------
const UPV = new THREE.Vector3(0, 1, 0);
function rod(a, b, r, m, segs = 8) {
  const A = V(...a), B = V(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), segs);
  const mesh = K.shadowed(new THREE.Mesh(g, m)); mesh.position.copy(A).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(UPV, d.normalize()); return mesh;
}
const zcyl = (x, y, z0, z1, r, m, segs = 14) => rod([x, y, z0], [x, y, z1], r, m, segs);
function gearGeo(n, rp, thick, holes) {
  const p = TAU2 / n, ro = rp + MOD, rr = rp - MOD * 1.25, s = new THREE.Shape();
  for (let i = 0; i < n; i++) {
    const a = i * p;
    for (const [da, r] of [[-0.26, rr], [-0.13, ro], [0.13, ro], [0.26, rr]]) { const q = a + da * p * 2; const X = Math.cos(q) * r, Y = Math.sin(q) * r; if (i === 0 && da === -0.26) s.moveTo(X, Y); else s.lineTo(X, Y); }
  }
  s.closePath();
  const hub = Math.min(0.2, rp * 0.28), rim = rr - 0.12;
  if (holes) for (let k = 0; k < holes; k++) {   // lightening windows between the spokes
    const a0 = (k / holes) * TAU2 + 0.18, a1 = ((k + 1) / holes) * TAU2 - 0.18, h = new THREE.Path(), ri = hub + 0.14, ro2 = rim;
    if (ro2 - ri < 0.1) continue;
    h.moveTo(Math.cos(a0) * ri, Math.sin(a0) * ri); h.lineTo(Math.cos(a0) * ro2, Math.sin(a0) * ro2);
    for (let j = 1; j <= 6; j++) { const a = a0 + ((a1 - a0) * j) / 6; h.lineTo(Math.cos(a) * ro2, Math.sin(a) * ro2); }
    h.lineTo(Math.cos(a1) * ri, Math.sin(a1) * ri);
    for (let j = 5; j >= 0; j--) { const a = a0 + ((a1 - a0) * j) / 6; h.lineTo(Math.cos(a) * ri, Math.sin(a) * ri); }
    s.holes.push(h);
  }
  return new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 1 });
}
// the rock's push along its normal at lattice point (i, j): noise, flattened to 0 inside each patch of `flat` ([u, v, radius] in
// metres across and up the wall) so a dial, a flange or a lamp can sit on a true plane
function rockD(i, j, nu, nv, amp, seed, o, u, v, flat) {
  const fx = i / nu, fy = j / nv, edge = Math.min(fx, 1 - fx, fy, 1 - fy) < 0.02 ? 0.4 : 1;
  let d = (tn(i * 0.55 + seed, j * 0.55, 64) - 0.4) * amp * edge + (h2(i + seed * 7, j) - 0.5) * amp * 0.5 * edge;
  if (flat) {
    const lu = Math.hypot(u[0], u[1], u[2]), lv = Math.hypot(v[0], v[1], v[2]);
    for (const [pu, pv, r] of flat) { const q = Math.hypot(fx * lu - pu, fy * lv - pv) / r, w = q < 0.7 ? 0 : q > 1 ? 1 : (q - 0.7) / 0.3; d *= w * w * (3 - 2 * w); }
  }
  return d;
}
function rockPlane(G, o, u, v, nrm, nu, nv, amp, seed, flat) {
  // a displaced grid of flat facets: origin o, edge vectors u and v (full lengths), pushed along nrm by value noise
  const pos = [], idx = [], P = (i, j) => {
    const fx = i / nu, fy = j / nv, edge = Math.min(fx, 1 - fx, fy, 1 - fy) < 0.02 ? 0.4 : 1;
    const d = rockD(i, j, nu, nv, amp, seed, o, u, v, flat);
    return [o[0] + u[0] * fx + v[0] * fy + nrm[0] * d, o[1] + u[1] * fx + v[1] * fy + nrm[1] * d, o[2] + u[2] * fx + v[2] * fy + nrm[2] * d];
  };
  const grid = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) grid.push(P(i, j));
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = grid[j * (nu + 1) + i], b = grid[j * (nu + 1) + i + 1], c = grid[(j + 1) * (nu + 1) + i + 1], d = grid[(j + 1) * (nu + 1) + i];
    for (const t of (i + j) & 1 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]) for (const q of t) pos.push(q[0], q[1], -q[2]);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); K.worldUV(g, 3, 3);
  const m = K.shadowed(new THREE.Mesh(g, MT.rock)); G.add(m); return m;
}
function buildRoom(G) {
  const wide = XR - XL;
  G.add(box(XL - 0.5, XR + 0.5, -0.4, 0, -6, ZB + 0.6, MT.floor, { uv: [2, 2] }));
  G.add(box(XL - 0.5, XR + 0.5, YC, YC + 0.5, -6, ZB + 0.6, MT.ceil, { uv: [1, 1] }));
  // ceiling beams across, 0.4 deep, every 3.5 m
  for (let z = -2; z < ZB; z += 3.5) G.add(box(XL, XR, YC - 0.45, YC, z, z + 0.4, MT.wall, { uv: [1, 1] }));
  // left wall: board-marked concrete with a plinth line and pilasters; the front stretch is concrete too
  G.add(box(XL - 0.5, XL, 0, YC, -6, ZB + 0.6, MT.wall, { uv: [1, 1] }));
  for (let z = -2; z < ZB; z += 4.2) G.add(box(XL, XL + 0.35, 0, YC, z, z + 0.5, MT.wall, { uv: [1, 1] }));
  G.add(box(XL, XL + 0.12, 0, 0.5, -6, ZB, MT.steelDark, { uv: [1, 1] }));
  // back wall: concrete bulkhead to the left, cut rock to the right
  G.add(box(XL - 0.5, ROCKX, 0, YC, ZB, ZB + 0.6, MT.wall, { uv: [1, 1] }));
  G.add(box(ROCKX - 0.15, ROCKX + 0.1, 0, YC, ZB - 0.5, ZB, MT.wall, { uv: [1, 1] }));   // the bulkhead's edge, proud
  rockPlane(G, [ROCKX, 0, ZB], [XR + 0.5 - ROCKX, 0, 0], [0, YC, 0], [0, 0, -1], 24, 14, 0.9, 3, BACKFLAT);
  // right wall: all rock, the concrete lining ending halfway up the front
  rockPlane(G, [XR, 0, -6], [0, 0, ZB + 6.4], [0, YC, 0], [-1, 0, 0], 30, 12, 0.9, 11, null);
  // rock lumps at the foot of the right wall and the back corner
  for (const [x, z, s] of [[5.7, 11.8, 0.9], [5.4, 4.5, 0.7], [4.3, 13.2, 0.8], [2.8, 13.5, 0.6], [5.9, 8, 0.7]]) {
    const g = new THREE.IcosahedronGeometry(s, 1), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = 0.78 + h2(Math.round(p.getX(i) * 9) + z * 3, Math.round(p.getY(i) * 9) + 5) * 0.42; p.setXYZ(i, p.getX(i) * k * 1.2, Math.max(-0.1, p.getY(i)) * k * 0.8, p.getZ(i) * k); }
    const gg = g.toNonIndexed(); gg.computeVertexNormals(); K.worldUV(gg, 2, 2);
    const m = K.shadowed(new THREE.Mesh(gg, MT.rock)); m.position.copy(V(x, s * 0.25, z)); G.add(m);
  }
  // rock bolts: plates seated on the right wall's own lattice points (the wall's surface is at x = XR - d), proud by 0.07
  const RW = (i, j) => [XR - rockD(i, j, 30, 12, 0.9, 11, [XR, 0, -6], [0, 0, ZB + 6.4], [0, YC, 0], null), (j * YC) / 12, -6 + (i * (ZB + 6.4)) / 30];
  const bolts = K.boxes(MT.steelDark);
  for (let j = 2; j < 12; j += 2) for (let i = 4; i < 30; i += 3) { const [x, y, z] = RW(i, j); bolts.add(x - 0.07, x + 0.1, y - 0.07, y + 0.07, z - 0.07, z + 0.07); }
  G.add(bolts.build());
  // oil puddles on the slab, mirroring the lamps
  for (const [x0, x1, z0, z1] of [[-3.6, -0.4, 2.3, 3.6], [1.6, 4.2, 2.2, 4.4], [-6.2, -4.6, 7.6, 9.5]]) { const p = K.waterSurface(x0, x1, z0, z1, 0.012, MT.oil, MT.foam, { edges: '', edgeW: 0.05 }); G.add(p.group); PUD.push(p); }
  // glowing vein traces: rods along the facet edges of the right wall, lifted 0.03 m off the rock
  for (let k = 0; k < 7; k++) {
    const i = 5 + k * 3, j = 2 + (k * 5) % 8, a = RW(i, j), b = RW(i + 1, j + 1);
    G.add(rod([a[0] - 0.03, a[1], a[2]], [b[0] - 0.03, b[1], b[2]], 0.025, MT.sod, 4));
  }
}
// pipes and cables: a pipe run down the left wall, cable trays on the ceiling
function buildServices(G, lamps) {
  const R1 = 0.13;
  // the pipe run stands 0.6 m off the wall: clear of the pilasters (0.35 deep), its brackets and flanges between them
  G.add(rod([XL + 0.6, 5.3, -5], [XL + 0.6, 5.3, ZB - 0.1], R1, MT.pipe, 10));
  G.add(rod([XL + 0.6, 4.7, -5], [XL + 0.6, 4.7, ZB - 0.1], 0.09, MT.pipe, 8));
  for (let z = -3.8; z < ZB - 0.2; z += 2.5) { const f = rod([XL + 0.6, 5.3, z], [XL + 0.6, 5.3, z + 0.12], R1 + 0.05, MT.steel, 10); G.add(f); G.add(box(XL, XL + 0.6, 4.6, 5.45, z, z + 0.1, MT.steelDark)); }
  // a vertical pipe down the bulkhead to a valve wheel
  G.add(rod([-6.2, 0, ZB - 0.3], [-6.2, 5.3, ZB - 0.3], 0.11, MT.pipe, 8));
  { const t = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.035, 5, 14), MT.brass)); t.position.copy(V(-6.2, 1.5, ZB - 0.55)); G.add(t); }
  // cable trays across the ceiling at the right, three runs of black cable
  // (hung from the beams' undersides at YC - 0.45, so they pass under the beams, not through them)
  const TY = YC - 0.58;
  for (const x of [3.2, 4.0]) { G.add(box(x - 0.18, x + 0.18, TY - 0.06, TY, -5, ZB - 0.1, MT.steelDark)); for (const dx of [-0.1, 0, 0.1]) G.add(rod([x + dx, TY + 0.04, -5], [x + dx, TY + 0.04, ZB - 0.1], 0.04, MT.cable, 5)); }
  for (let z = -4.5; z < ZB - 0.3; z += 2) for (const x of [3.2, 4.0]) { if ([-2, 1.5, 5, 8.5, 12].some((b) => z + 0.3 > b - 0.3 && z < b + 0.7)) continue; G.add(box(x - 0.2, x + 0.2, TY - 0.14, TY + 0.1, z, z + 0.06, MT.steelDark)); }
  for (const x of [3.2, 4.0]) for (const b of [-2, 1.5, 5, 8.5, 12]) G.add(box(x - 0.03, x + 0.03, TY, YC - 0.45, b + 0.15, b + 0.2, MT.steelDark));
  // a cable loop sagging down the left to the motor
  { const pts = []; for (let j = 0; j <= 14; j++) { const u = j / 14; pts.push(V(-6.85, YC - 0.5 - 3.1 * Math.sin((u * Math.PI) / 2) ** 0.8, 4.6 + 0.8 * u)); } G.add(K.shadowed(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.045, 5), MT.cable))); }
  // the notice: a steel plate on the bulkhead
  G.add(box(-6.0, -1.7, 5.0, 6.6, ZB - 0.12, ZB, MT.sign));
  G.add(box(-6.12, -1.58, 6.6, 6.68, ZB - 0.14, ZB, MT.steel)); G.add(box(-6.12, -1.58, 4.92, 5.0, ZB - 0.14, ZB, MT.steel));
  for (const x of [-6.12, -1.66]) G.add(box(x, x + 0.08, 4.92, 6.68, ZB - 0.14, ZB, MT.steel));
  // hero: a great dial (glass face, brass bezel) over the coupling, reading the slow shaft
  { const d = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.12, 28), MT.dial); d.rotation.x = Math.PI / 2; d.position.copy(V(3.6, 4.9, ZB - 0.06)); G.add(d);
    const b = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.1, 6, 28), MT.brass)); b.position.copy(V(3.6, 4.9, ZB - 0.1)); G.add(b); }
  // lit screens: a bank of three status screens on the left wall
  for (const z0 of [0.2, 3.0, 7.0]) { G.add(box(XL, XL + 0.08, 2.12, 3.28, z0 - 0.08, z0 + 1.18, MT.steelDark)); G.add(box(XL + 0.06, XL + 0.11, 2.2, 3.2, z0, z0 + 1.1, MT.screen)); }
  // a crate under a cloth tarp and a paper manifest
  G.add(box(4.3, 5.4, 0, 0.9, 2.2, 3.2, MT.steelDark)); G.add(box(4.2, 5.5, 0.88, 1.0, 2.1, 3.3, MT.cloth)); G.add(box(4.5, 5.0, 0.5, 0.7, 2.18, 2.2, MT.sign));
  // a lamp over the notice
  G.add(box(-4.6, -3.1, 6.85, 7.0, ZB - 0.5, ZB, MT.steelDark));
  G.add(box(-4.5, -3.2, 6.8, 6.86, ZB - 0.45, ZB - 0.05, MT.glow));
  lamps.push([new THREE.PointLight(0xffe4b0, 5, 8, 1.4), V(-3.85, 6.3, ZB - 1.0)]);
}
// the stone on its plinth, in front of the frame where the floor was empty; its own hung lamp lights it (see world())
function buildStone(G) {
  G.add(box(SX - 0.84, SX + 0.84, 0, 0.1, SZ - 0.38, SZ + 0.78, MT.plinthCap, { uv: [1, 1] }));
  G.add(box(SX - 0.72, SX + 0.72, 0.1, 0.3, SZ - 0.26, SZ + 0.66, MT.plinth, { uv: [1, 1] }));
  G.add(box(SX - 0.78, SX + 0.78, 0.3, SY, SZ - 0.32, SZ + 0.72, MT.plinthCap, { uv: [1, 1] }));
  G.add(box(SX - 0.2, SX + 0.2, 0.14, 0.24, SZ - 0.28, SZ - 0.26, MT.brass));
  const shape = new THREE.Shape(OUTLINE.map(([x, y]) => new THREE.Vector2(SX + x, SY + y)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: STH, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1 });
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - SX + SWM / 2) / SWM, (p.getY(i) - SY) / SHM);
  const st = K.shadowed(new THREE.Mesh(g, MT.stone)); st.position.z = -(SZ + STH); G.add(st);
}
// the reduction gear: the frame, four gears, the shafts, the belt drive and the motor
const spin = [];
function buildGearbox(G, anim) {
  const [g1, g2, g2b, g3] = GEARS, rp = (g) => (g.n * MOD) / 2;
  // base, frame uprights and the back plate
  G.add(box(-4.5, 2.9, 0.0, 0.35, ZA - 0.55, ZB2 + 0.75, MT.steel, { uv: [1, 1] }));
  for (const x of [-4.5, 2.7]) { G.add(box(x, x + 0.2, 0.35, 4.6, ZA - 0.55, ZB2 + 0.7, MT.steel, { uv: [1, 1] })); }
  G.add(box(-4.5, 2.9, 0.35, 0.43, ZA - 0.6, ZA - 0.5, MT.haz, { uv: [6, 1] }));
  G.add(box(-4.5, 2.9, 0.0, 0.1, ZA - 1.0, ZA - 0.6, MT.haz, { uv: [8, 1] }));
  // a catwalk grid of bolts on the base and a small oil can
  const bolts = K.boxes(MT.steelDark);
  for (let x = -4.2; x < 2.8; x += 0.5) bolts.add(x, x + 0.08, 0.35, 0.42, ZA - 0.45, ZA - 0.37);
  G.add(bolts.build());
  // the gears
  const meshes = GEARS.map((g, k) => {
    const r = rp(g), geo = gearGeo(g.n, r, TH, k === 0 ? 0 : 5), m = K.shadowed(new THREE.Mesh(geo, MT.gear)); m.position.copy(V(g.x, g.y, g.z)); G.add(m);
    const hub = zcyl(g.x, g.y, g.z + 0.2, g.z - TH - 0.1, 0.16, MT.brass, 12); G.add(hub);
    return m;
  });
  // shafts: G2 and G2b share one from the back plate; G1 has its own, G3's runs into the rock
  G.add(zcyl(g1.x, g1.y, ZB2 + 0.5, g1.z - 1.9, 0.1, MT.brass, 10));
  G.add(zcyl(g2.x, g2.y, ZB2 + 0.5, g2b.z - TH - 0.12, 0.13, MT.brass, 10));
  G.add(zcyl(g3.x, g3.y, g3.z - TH - 0.12, ZB - 0.3, 0.2, MT.steel, 14));
  // bearing blocks on the back plate
  for (const g of [g1, g2, g3]) G.add(box(g.x - 0.28, g.x + 0.28, g.y - 0.28, g.y + 0.28, ZB2 + 0.28, ZB2 + 0.5, MT.steelDark));
  // the coupling in the rock: a collar and flange where the great shaft goes in, bolted, with a lit ring of stone round it
  { const c = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.5, 20), MT.steel)); c.rotation.x = Math.PI / 2; c.position.copy(V(g3.x, g3.y, ZB - 0.5)); G.add(c);
    const f = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.16, 20), MT.steelDark)); f.rotation.x = Math.PI / 2; f.position.copy(V(g3.x, g3.y, ZB - 0.08)); G.add(f);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU2, b = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 6), MT.brass)); b.rotation.x = Math.PI / 2; b.position.copy(V(g3.x + Math.cos(a) * 0.72, g3.y + Math.sin(a) * 0.72, ZB - 0.2)); G.add(b); } }
  // the belt drive: a spoked wheel on G1's shaft, a small pulley on the motor, a belt
  const WX = g1.x, WY = g1.y, WZ = g1.z - 1.9, MX = -5.7, MY = 1.45, MZ = WZ;
  // pulleys: a gold drum with a flange either side and steel spokes, so the rim reads against the wall; the belt is a flat strip lying on the drums
  const BW = 0.16, BT = 0.04, RW = 0.6, RS = 0.22;   // belt width, thickness, drum radii
  const pulley = (x, y, r, spokes, spokeLen) => {
    const g = new THREE.Group(); g.position.copy(V(x, y, WZ));
    const d = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, BW + 0.04, 24), MT.gear)); d.rotation.x = Math.PI / 2; g.add(d);
    for (const sz of [-1, 1]) { const f = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r + 0.05, r + 0.05, 0.03, 24), MT.brass)); f.rotation.x = Math.PI / 2; f.position.z = sz * (BW / 2 + 0.035); g.add(f); }
    for (let k = 0; k < spokes; k++) { const sp = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(spokeLen, 0.07, 0.05), MT.steel)); sp.rotation.z = (k / spokes) * Math.PI; sp.position.z = BW / 2 + 0.07; g.add(sp); }
    const hb = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.18, 10), MT.brass)); hb.rotation.x = Math.PI / 2; hb.position.z = BW / 2 + 0.07; g.add(hb);
    G.add(g); return g;
  };
  const wheel = pulley(WX, WY, RW, 4, RW * 2 - 0.1), small = pulley(MX, MY, RS, 3, RS * 2 - 0.05);
  // belt: two tangent runs of flat strips, each resting on both drums (inner face on the drum surface)
  const R1 = RW + BT / 2, R2 = RS + BT / 2, dx = MX - WX, dy = MY - WY, dd = Math.hypot(dx, dy), ang = Math.atan2(dy, dx), off = Math.asin((R1 - R2) / dd), BELT = {};
  for (const sgn of [1, -1]) {
    const na = ang + sgn * (Math.PI / 2 - off), nx = Math.cos(na), ny = Math.sin(na);
    const p1 = [WX + nx * R1, WY + ny * R1], p2 = [MX + nx * R2, MY + ny * R2], len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const strip = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(len, BT, BW), MT.belt)); strip.position.copy(V((p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2, WZ)); strip.rotation.z = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]); G.add(strip);
    BELT[sgn] = { p1, p2, nx, ny };
  }
  // the motor: a finned cylinder along z on a concrete plinth, its pulley shaft out of the front
  G.add(box(MX - 0.9, MX + 0.9, 0, 0.8, MZ - 0.2, MZ + 2.4, MT.marble, { uv: [1, 1] }));
  { const m = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.9, 18), MT.enamel)); m.rotation.x = Math.PI / 2; m.position.copy(V(MX, 1.45, MZ + 1.3)); G.add(m);
    for (let k = 0; k < 6; k++) { const t = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.04, 4, 18), MT.steelDark)); t.position.copy(V(MX, 1.45, MZ + 0.7 + k * 0.26)); G.add(t); }
    G.add(zcyl(MX, MY, MZ + 0.5, MZ - 0.1, 0.06, MT.brass, 8)); G.add(box(MX - 0.35, MX + 0.35, 0.8, 1.2, MZ + 0.2, MZ + 2.2, MT.steelDark)); }
  const UPK = BELT[-1].p1[1] > BELT[1].p1[1] ? -1 : 1;
  const toks = []; for (let k = 0; k < 16; k++) { const q = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.1), MT.tok); G.add(q); toks.push(q); }
  // the abstract blend: glowing tokens ride the whole belt loop, at the belt's own speed and in the drums' own sense (both
  // turn counter-clockwise as seen, so the lower run carries them from the motor to the wheel and the upper run brings them
  // back): along the lower run, round the wheel's drum, back along the upper run, round the motor pulley, never jumping
  // (round 12: owner: "the stones seem to teleport at the top of the chain"; z4 slid them along the upper run only and reset
  // them at the wheel end)
  const LO = BELT[UPK === -1 ? 1 : -1], HI = BELT[UPK], RO = BT / 2 + 0.05;   // token centre stands this far off the belt's centre line
  const aOf = (b) => Math.atan2(b.ny, b.nx);
  // the loop as segments, CCW: lower run (motor -> wheel), wheel arc (lower normal -> upper normal, CCW), upper run
  // (wheel -> motor), pulley arc (upper normal -> lower normal, CCW)
  const ccw = (a0, a1) => { let d = a1 - a0; while (d <= 0) d += TAU2; return d; };
  const aW0 = aOf(LO), aW1 = aOf(HI), dW = ccw(aW0, aW1), aP0 = aOf(HI), aP1 = aOf(LO), dP = ccw(aP0, aP1);
  const segs = [
    { kind: 'line', a: LO.p2, b: LO.p1, n: [LO.nx, LO.ny], len: Math.hypot(LO.p1[0] - LO.p2[0], LO.p1[1] - LO.p2[1]) },
    { kind: 'arc', c: [WX, WY], r: R1, a0: aW0, da: dW, len: R1 * dW },
    { kind: 'line', a: HI.p1, b: HI.p2, n: [HI.nx, HI.ny], len: Math.hypot(HI.p1[0] - HI.p2[0], HI.p1[1] - HI.p2[1]) },
    { kind: 'arc', c: [MX, MY], r: R2, a0: aP0, da: dP, len: R2 * dP },
  ];
  const LOOP = segs.reduce((s, g) => s + g.len, 0), NT = 16, VB = W1 * R1;   // belt speed (m/s) = the wheel's rim speed at the belt's centre line
  const at = (d) => {   // position and tangent angle at arc length d along the loop
    d = ((d % LOOP) + LOOP) % LOOP;
    for (const g of segs) {
      if (d <= g.len || g === segs[segs.length - 1]) {
        if (g.kind === 'line') { const u = Math.min(1, d / g.len); return [g.a[0] + (g.b[0] - g.a[0]) * u + g.n[0] * RO, g.a[1] + (g.b[1] - g.a[1]) * u + g.n[1] * RO, Math.atan2(g.b[1] - g.a[1], g.b[0] - g.a[0])]; }
        const a = g.a0 + Math.min(g.da, d / g.r), rr = g.r + RO; return [g.c[0] + Math.cos(a) * rr, g.c[1] + Math.sin(a) * rr, a + Math.PI / 2];
      }
      d -= g.len;
    }
    throw new Error('drivers/z5-3t: belt loop walk fell off the end');
  };
  anim.push((t) => { toks.forEach((q, k) => { const [x, y, a] = at(VB * t + (k / NT) * LOOP); q.position.copy(V(x, y, WZ)); q.rotation.z = a; }); });
  anim.push((t) => {
    const th1 = W1 * t, th2 = (29 * Math.PI - 12 * th1) / 30, th3 = ((14 + 40) * ALPHA + 39 * Math.PI - 14 * th2) / 40;
    meshes[0].rotation.z = th1; meshes[1].rotation.z = th2; meshes[2].rotation.z = th2; meshes[3].rotation.z = th3;
    wheel.rotation.z = th1; small.rotation.z = th1 * (R1 / R2);   // the motor pulley turns at the belt's ratio, so the tokens don't slide on it
  });
}
function buildLamps(G, anim, lamps) {
  // caged sodium lamps on rods from the ceiling, swaying a little; the one over the gears is the key
  const hang = (x, z, drop, k, light) => {
    const pv = new THREE.Group(); pv.position.copy(V(x, YC - 0.45, z)); G.add(pv); G.add(rod([x, YC - 0.45, z], [x, YC, z], 0.03, MT.steelDark, 5));
    const r = rod([0, 0, 0], [0, -drop, 0], 0.025, MT.steelDark, 5); r.position.set(0, 0, 0); r.castShadow = false;
    const rr = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, drop, 5), MT.steelDark); rr.position.y = -drop / 2; pv.add(rr);
    const cap = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.22, 0.2, 10), MT.steel)); cap.position.y = -drop - 0.05; pv.add(cap);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 7), MT.sod); bulb.position.y = -drop - 0.22; pv.add(bulb);
    for (let q = 0; q < 6; q++) { const a = (q / 6) * TAU2, b = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 4), MT.steelDark); b.position.set(Math.cos(a) * 0.19, -drop - 0.2, Math.sin(a) * 0.19); pv.add(b); }
    light.position.set(0, -drop - 0.3, 0); pv.add(light);
    anim.push((t) => { pv.rotation.z = 0.05 * Math.sin((t * TAU2) / 6 + k * 2); pv.rotation.x = 0.03 * Math.sin((t * TAU2) / 8 + k); });
  };
  for (const l of lamps) l[0].position.copy(l[1]);
  return hang;
}
// ---- titles (round 15): the layer's name in the bay, several variants; only the chosen one shows, in the mode's name ------
const TITLE_REC = 'T1', TITLE_TEXT = { daily: 'Drivers', endless: 'Device drivers' };
const enforce = (ok, msg) => { if (!ok) throw new Error('drivers/z5-3t: ' + msg); };
// round 17: a grey board texture of a kit mask, one texel per mask pixel (values multiply the material colour): `ink` the
// letters, `ground` the field, `rim` a one-texel border, `shadow` a one-texel shadow line under and right of each letter
function kitTex(m, { ink = 1, ground = 0.2, rim = null, shadow = null, pad = 4 }) {
  const grey = (v) => `rgb(${Math.round(v * 255)},${Math.round(v * 255)},${Math.round(v * 255)})`;
  const c = TK.canvasOf(m, { ink: grey(ink), ground: grey(ground), border: rim === null ? null : grey(rim), shadow: shadow === null ? null : grey(shadow), pad });
  const t = TK.texture(THREE, c); t.userData.colour = false; return { tex: t, w: c.width, h: c.height };
}
// a binary mask of text set in Silkscreen at its own pixel size (8 px), one cell per font pixel: for letters built of lamps
function textCells(lines, gapRows = 2) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), F = '400 8px "Silkscreen"';
  g.font = F; const cap = Math.round(g.measureText('H').actualBoundingBoxAscent); enforce(cap > 0, 'Silkscreen did not load');
  const W = Math.ceil(Math.max(...lines.map((l) => g.measureText(l).width))) + 4, H = lines.length * cap + (lines.length - 1) * gapRows + 4;
  c.width = W; c.height = H; g.font = F; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
  lines.forEach((l, i) => { const lw = g.measureText(l).width; g.fillText(l, Math.round((W - lw) / 2), 2 + cap + i * (cap + gapRows)); });
  const d = g.getImageData(0, 0, W, H).data, M = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] >= 128) M.push([x, y]);
  enforce(M.length > 0, 'empty lamp mask');
  const xs = M.map((q) => q[0]), ys = M.map((q) => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys);
  return { cells: M.map(([x, y]) => [x - x0, y - y0]), w: Math.max(...xs) - x0 + 1, h: Math.max(...ys) - y0 + 1 };
}
// a chain of steel links from (x, y0) down to (x, y1) at depth z
function chain(g, x, y0, y1, z, m) { for (let y = y0; y > y1 + 0.02; y -= 0.09) g.add(box(x - 0.012, x + 0.012, Math.max(y1, y - 0.08), y, z - 0.012, z + 0.012, m)); }
// a face plane carrying a text texture, its front at scene depth z (facing the camera), centred on (cx, cy)
function face(cx, cy, z, w, h, m) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); pl.position.copy(V(cx, cy, z)); pl.receiveShadow = true; return pl; }
function buildTitles(G, anim, lights) {
  const M = (band, colour, o) => mat(PAL.band(band), colour, o), groups = {};
  const variant = (id, designed, fn) => {
    const g = new THREE.Group(); g.name = 'title-' + id; G.add(g); groups[id] = g;
    for (const mode of ['daily', 'endless']) { const s = new THREE.Group(); s.name = mode; g.add(s); fn(s, TK.cased('drivers', TITLE_TEXT[mode], designed), mode); }
  };
  const light = (g, c, i, r, p) => { const pl = new THREE.PointLight(c, i, r, 1.5); pl.position.copy(V(...p)); g.add(pl); lights.push([pl, i]); };
  // a small sodium sign lamp: a shade on an arm out from (x, y, z) toward the camera by `out`, its spot aimed at (tx, ty, tz)
  const signLamp = (g, x, y, z, out, tx, ty, tz, i = 7, ang = 0.75) => {
    g.add(box(x - 0.015, x + 0.015, y, y + 0.03, z - out, z, MT.steelDark));
    g.add(box(x - 0.07, x + 0.07, y - 0.06, y + 0.03, z - out - 0.07, z - out + 0.05, MT.steelDark));
    g.add(box(x - 0.05, x + 0.05, y - 0.075, y - 0.06, z - out - 0.05, z - out + 0.03, MT.sod));
    const sp = new THREE.SpotLight(0xffc070, i, 3, ang, 0.6, 1.2); sp.position.copy(V(x, y - 0.08, z - out)); sp.target.position.copy(V(tx, ty, tz));
    g.add(sp); g.add(sp.target); lights.push([sp, i]);
  };
  const lines = (txt, mode) => (mode === 'endless' ? txt.split(' ') : [txt]);
  // T1: an enamel nameboard hung on chains from the front ceiling beam, over the belt wheel, upper left; round 17: the
  // game's title face at about one texel a screen pixel, a raised steel frame, two sign lamps on arms over it
  variant('T1', 'upper', (g, txt, mode) => {
    const m = TK.lines(lines(txt, mode), { font: 'nullion' }, 2), { tex, w, h } = kitTex(m, { ink: 0.95, ground: 0.17, rim: 0.5, pad: 4 });
    const px = 0.034, bw = w * px, bh = h * px, cx = -4.5, y1 = 3.92, y0 = y1 - bh, x0 = cx - bw / 2, x1 = cx + bw / 2, z = 5.2;
    g.add(box(x0 - 0.05, x1 + 0.05, y0 - 0.05, y1 + 0.05, z - 0.02, z + 0.04, MT.steelDark));                  // the backing plate
    for (const [a, b, c, d] of [[x0 - 0.05, x1 + 0.05, y1, y1 + 0.05], [x0 - 0.05, x1 + 0.05, y0 - 0.05, y0], [x0 - 0.05, x0, y0, y1], [x1, x1 + 0.05, y0, y1]])
      g.add(box(a, b, c, d, z - 0.06, z - 0.02, MT.steel));                                                      // the raised frame
    g.add(face(cx, (y0 + y1) / 2, z - 0.021, bw, bh, M('sign', '#d8ceb0', { map: tex })));
    for (const x of [x0 + 0.3, x1 - 0.3]) { chain(g, x, YC - 0.45, y1 + 0.05, z, MT.steelDark); g.add(box(x - 0.04, x + 0.04, y1 + 0.05, y1 + 0.1, z - 0.04, z + 0.04, MT.steel)); }
    for (const x of [cx - bw * 0.27, cx + bw * 0.27]) signLamp(g, x, y1 + 0.05, z - 0.06, 0.42, x, (y0 + y1) / 2 - 0.05, z, 6, 0.85);
  });
  // T2: a cast builder's plate bolted to the front of the gear frame's base; round 17: raised brass letters in the title
  // face, one block per letter pixel standing proud of a black ground, so the frame's lamp catches their tops
  variant('T2', 'upper', (g, txt) => {
    const m = TK.mask(txt, { font: 'nullion' }), px = 0.036, cx = 0.15, cy = 0.365, z0 = 6.33, z1 = 6.45;
    const lw = m.w * px, lh = m.h * px, x0 = cx - lw / 2 - 0.22, x1 = cx + lw / 2 + 0.22, y0 = cy - lh / 2 - 0.09, y1 = cy + lh / 2 + 0.09;
    g.add(box(x0, x1, y0, y1, z0, z1, M('steel', '#2a2620')));
    for (const [a, b, c, d] of [[x0, x1, y1 - 0.03, y1], [x0, x1, y0, y0 + 0.03], [x0, x0 + 0.03, y0, y1], [x1 - 0.03, x1, y0, y1]]) g.add(box(a, b, c, d, z0 - 0.03, z0, MT.brass));
    const bl = K.boxes(MT.brass), lx = cx - lw / 2, ly = cy + lh / 2;
    for (let j = 0; j < m.h; j++) for (let i = 0; i < m.w; i++) if (m.bits[j * m.w + i]) bl.add(lx + i * px, lx + (i + 1) * px, ly - (j + 1) * px, ly - j * px, z0 - 0.035, z0);
    g.add(bl.build());
    for (const x of [x0 + 0.1, x1 - 0.1]) for (const y of [y0 + 0.1, y1 - 0.1]) g.add(box(x - 0.025, x + 0.025, y - 0.025, y + 0.025, z0 - 0.04, z0, MT.brass));
  });
  // T3: a museum label on a small lectern beside the stone, tilted back to the visitor; round 17: a book serif from the
  // kit at about one texel a screen pixel, dark on cream, a thin rule round it
  variant('T3', 'as', (g, txt, mode) => {
    const m = TK.lines(lines(txt, mode), { font: 'TeX Gyre Termes', weight: 700, px: mode === "endless" ? 12 : 14, threshold: 0.45 }, 2);
    const { tex, w: tw, h: th } = kitTex(m, { ink: 0.1, ground: 1, rim: 0.35, pad: 4 }), px = 0.026, w = tw * px, h = th * px;
    const cx = -1.3, cy = 1.15, z = 4.05, tilt = 0.28;
    const p = new THREE.Group(); p.position.copy(V(cx, cy, z)); p.rotation.x = -tilt; g.add(p);
    const body = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, h + 0.08, 0.05), MT.steelDark); body.position.z = -0.03; K.shadowed(body); p.add(body);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M('sign', '#d8ceb0', { map: tex })); f.receiveShadow = true; p.add(f);
    for (const x of [cx - w / 2 + 0.12, cx + w / 2 - 0.12]) g.add(box(x - 0.03, x + 0.03, 0, cy - 0.05, z + 0.06, z + 0.12, MT.steelDark));
    g.add(box(cx - w / 2 + 0.02, cx + w / 2 - 0.02, 0, 0.03, z - 0.05, z + 0.25, MT.steelDark));
  });
  // T4: a lamp board, letters of small sodium lamps on a dark steel board, hung on chains from the front beam, upper right
  // (Silkscreen at its own pixel size: one lamp per font pixel)
  variant('T4', 'upper', (g, txt, mode) => {
    const T = textCells(lines(txt, mode)), c = mode === 'endless' ? 0.046 : 0.05;
    const cx = 2.05, cy = 3.85, z = 5.2, bw = T.w * c + 0.24, bh = Math.max(0.62, T.h * c + 0.22);
    const x0 = cx - bw / 2, x1 = cx + bw / 2, y0 = cy - bh / 2, y1 = cy + bh / 2;
    g.add(box(x0, x1, y0, y1, z - 0.03, z + 0.03, MT.steelDark));
    g.add(box(x0, x1, y1 - 0.03, y1, z - 0.06, z + 0.03, MT.steel)); g.add(box(x0, x1, y0, y0 + 0.03, z - 0.06, z + 0.03, MT.steel));
    const lamps = K.boxes(MT.sod), lx = cx - (T.w * c) / 2, ly = cy + (T.h * c) / 2;
    for (const [i, j] of T.cells) { const x = lx + i * c, y = ly - j * c; lamps.add(x + c * 0.12, x + c * 0.88, y - c * 0.88, y - c * 0.12, z - 0.07, z - 0.03); }
    const lm = lamps.build(); lm.castShadow = false; g.add(lm);
    for (const x of [x0 + 0.3, x1 - 0.3]) chain(g, x, YC - 0.45, y1, z, MT.steelDark);
    light(g, 0xffb050, 2.5, 3.0, [cx, cy - 0.2, 4.6]);
  });
  anim.push(() => {
    const cur = window.SP_TITLE?.drivers ?? TITLE_REC, mode = window.SP_TITLE_MODE === 'endless' ? 'endless' : 'daily';
    enforce(groups[cur], 'unknown title ' + cur);
    for (const [id, g] of Object.entries(groups)) { g.visible = id === cur; for (const s of g.children) s.visible = s.name === mode; }
  });
}
// ---- one world per shot ----------------------------------------------------------------------------------------------------
const worlds = new Map(), lampLights = [];
TK.onCase('drivers', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = [], lights = []; scene.add(G);
  const fixed = [];
  buildRoom(G); buildServices(G, fixed); buildGearbox(G, anim); buildStone(G);
  const hang = buildLamps(G, anim, []);
  buildTitles(G, anim, lights);
  const spot = new THREE.SpotLight(0xffb458, 130, 16, 0.8, 0.8, 1.2); spot.castShadow = true; spot.shadow.mapSize.set(512, 512); spot.shadow.bias = -0.0015; spot.shadow.normalBias = 0.02; spot.shadow.camera.near = 0.5;
  hang(-0.9, ZA - 0.5, 1.3, 0, spot); G.add(spot.target); spot.target.position.copy(V(-0.9, 2.3, ZB2 + 0.2));
  lights.push([spot, spot.intensity]);
  // the stone's lamp: a caged sodium lamp hung over the aisle in front of it, its cone just wider than the tablet
  const sl = new THREE.SpotLight(0xffc878, 46, 10, 0.34, 0.85, 0.8); sl.castShadow = true; sl.shadow.mapSize.set(1024, 1024); sl.shadow.bias = -0.0015; sl.shadow.normalBias = 0.02; sl.shadow.camera.near = 0.5;
  hang(SX, 2.9, 2.0, 3, sl); G.add(sl.target); sl.target.position.copy(V(SX, SY + 0.7, SZ));
  lights.push([sl, sl.intensity]);
  for (const [i, [x, y, z, c, ii, rr]] of [[-5.2, 3.2, ZA - 1.2, 0xffbc60, 11, 9], [3.2, 3.4, ZB - 3.5, 0xffb050, 14, 10], [4.6, 2.6, 3.5, 0xffb858, 8, 9], [-3.2, 6.4, 1.0, 0xffe6bc, 6, 10], [1.5, 6.5, 4.0, 0xffe6bc, 6, 10], [2.2, 1.6, ZB - 1.4, 0xffa040, 8, 6], [0.8, 2.6, ZA - 2.2, 0xffc878, 9, 7]].entries()) {
    const pl = new THREE.PointLight(c, ii, rr, 1.5); pl.position.copy(V(x, y, z)); scene.add(pl); lights.push([pl, ii]);
    void i;
  }
  for (const [pl, pos] of fixed) { pl.position.copy(pos); scene.add(pl); lights.push([pl, pl.intensity]); }
  // two fluorescent tubes near the front (cream, along x), a caged sodium lamp on the coupling side
  for (const [x, z] of [[-3.2, 1.0], [1.5, 4.0]]) { G.add(box(x - 0.9, x + 0.9, YC - 0.2, YC, z - 0.1, z + 0.1, MT.steelDark)); G.add(box(x - 0.85, x + 0.85, YC - 0.24, YC - 0.2, z - 0.07, z + 0.07, MT.glow)); }
  G.add(box(3.0, 3.25, 3.3, 3.5, ZB - 0.3, ZB - 0.1, MT.sod)); G.add(box(2.9, 3.35, 3.5, 3.56, ZB - 0.35, ZB, MT.steelDark)); G.add(box(2.9, 3.35, 3.24, 3.3, ZB - 0.35, ZB, MT.steelDark));
  for (const [x, y, z, c, ii, rr] of [[-5.6, 2.2, ZA + 0.4, 0xffc070, 9, 6], [5.2, 4.5, 9.5, 0xffa040, 12, 9], [0.8, 0.9, 3.0, 0xffcc80, 5, 5]]) { const pl = new THREE.PointLight(c, ii, rr, 1.5); pl.position.copy(V(x, y, z)); scene.add(pl); lights.push([pl, ii]); }
  scene.add(new THREE.AmbientLight(0xffe0b0, 0.42));
  scene.fog = new THREE.Fog(0x1a1208, 14, 36);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex, ez: P.ez, near: 0.1, far: 80 });
  const w = { scene, cam, lights, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
function shot(P) { return { eye: 1.7, ex: -1.0, ez: -2.5, f: 190, vy: 86, vx: 150, ...P }; }
function dimOf(fl, sc) {
  if (!fl.s2) return 1;
  const d = typeof DIM === 'function' ? DIM() : 'game', v = sc.s2.default;
  return d === 'off' ? 1 : d === 'half' ? 1 - (1 - v) / 2 : v;
}
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p), k = dimOf(fl, SCENES['drivers/z5-3t']);
  for (const [L, i] of w.lights) L.intensity = i * k;
  MT.glow.emissiveIntensity = MT.sod.emissiveIntensity = MT.tok.emissiveIntensity = k;
  w.update(fl.motion === false ? 0 : t); for (const p of PUD) p.tick(fl.motion === false ? 0 : t);
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('drivers/z5-3t', w.scene, w.cam, fl.motion === false ? 0 : t, { K, PAL, R: { ...R, critter: CRIT[2] } }); } // the props page: the critters
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, s2: false, spread: 0.09, grain: 0.012, edge: 0.4, crease: 0.14, ao: 0.5 });
}
function proj(p, x, y, z) { const d = z - p.ez; return [p.vx + ((x - p.ex) * p.f) / d, p.vy - ((y - p.eye) * p.f) / d]; }
SCENES['drivers/z5-3t'] = {
  title: 'Drivers: the reduction bay, tokens round the belt (Z5, three.js)',
  name: 'Reduction bay, tokens round the belt',
  card: 'Z5 = Z4 with one fix (owner, round 12: "the stones seem to teleport at the top of the chain, fix that"): in Z4 the glowing tokens slid up the upper belt run from the motor to the great wheel and, at the wheel, jumped back to the motor. Now they ride the whole closed belt: along the lower run from the motor pulley to the wheel, round the far side of the wheel\u2019s drum, back along the upper run, round the motor pulley, sixteen of them evenly spaced, at the belt\u2019s own speed (the wheel\u2019s rim speed) and in the drums\u2019 own turning sense, so nothing pops; the motor pulley now turns at the belt ratio so the tokens do not slide on it. Nothing else changed. Z4 = Z with (owner, round 11: "still some clipping/connection issues at the top of the chain, move the stone to the left somewhat"): the belt drive is rebuilt so it visibly connects: the belt wheel and motor pulley are gold drums with flanges, the belt is a flat strip lying exactly on both drums along the true tangent lines (no gap, no pass-through), the glowing tokens ride that strip, and the Rosetta stone stands further left (x -2.8, was -2.0). Z = Y with the Rosetta-style stone in front of the gears, and its clipping fixed. NEW (three.js), after Y (owner, 2026-12-21: "Put the rosetta stone in front of this, in that dead space between the large cogs and the small little wheel, and fix clipping issues"). The tablet from drivers/a3t (one text in three invented scripts: square pictographs with a cartouche, looped cursive, stem-and-tick runes; its upper right corner broken away) stands at 0.95 scale on a low plinth on the slab floor, in the aisle between the belt wheel and the great gears where the oil puddle was, lit by a hung sodium lamp of its own so its face is the brightest thing in the frame. The notice plate on the bulkhead stays, so the same message reads twice: the old stone up front, the shop sign behind. Clipping fixed: the great gear no longer sinks into the frame base (ratio train tilted 10 degrees, still at true mesh phase, frame widened), the pipe run stands off the wall clear of the pilasters, the cable trays hang below the ceiling beams, the screens sit between pilasters and on the wall, rock bolts and glowing veins sit on the rock facets, and the dial, coupling flange and wall lamp sit on flattened patches of the back wall; ceiling lamps now have stems. Everything else is Y: sodium key lamp, board-marked concrete and cut rock, hazard stripes, oil puddles, tokens on the belt, ratios turning. Sound: bronze gears, leather belt on steel drums, an electric motor, concrete and rock · hall · the belt and its tokens loop round the drums (about 46 s a lap), the input wheel turns at 0.3 rad/s with the gears at their ratios, two lamps sway on 6 and 8 s. Round 15, titles: the layer\u2019s name was added in four variants (a hung nameboard, a builder\u2019s plate, a museum label, a lamp board); the recommended one is shown by default.',
  layer: 'drivers',
  mode: 'drv-museum',
  customPal: null,
  s2: { default: 0.62 },
  ramps: R,
  takes: [
    { id: 'X1', name: 'Translation as a gear train', area: 'form', refs: ['r1', 'r4', 'r3'], seen: 'The shaft alley shows one great shaft crossing a hull on its bearings (r1); Hine\u2019s mechanic works among pumps and flywheels (r4); Piranesi\u2019s wheel is a machine drawn as architecture (r3).', rule: 'A driver reads as one rotation made into another: a small fast part feeding a large slow part through teeth you can count.', apply: 'Four bronze gears, 12, 30, 14 and 40 teeth, meshing at their true phase; the output shaft is the thick one.' },
    { id: 'X2', name: 'Concrete giving way to rock', area: 'form', refs: ['r10', 'r5', 'r7'], seen: 'A car-park ramp is poured concrete with its form-board grain (r10); the NORAD tunnel is cut rock under bolts and mesh (r5); Phillips shaft is timbered, then bare rock (r7).', rule: 'Depth is told by the wall: built on one side, raw on the other, the join visible.', apply: 'The left wall and bulkhead are board-marked concrete; the right wall and the back right are displaced rock facets with bolt plates; a lump of rock sits on the floor.' },
    { id: 'X3', name: 'Sodium over a machine', area: 'light', refs: ['r5', 'r4'], seen: 'NORAD\u2019s lamps burn on rock and leave the roof black (r5); the pump house is lit by one source over the work (r4).', rule: 'A work lamp over the machine is the key; the rest of the level is two steps down.', apply: 'A shadowed spot in a caged lamp over the gears; weak sodium points at the motor and the coupling; cream tubes at the front.' },
    { id: 'X4', name: 'Board marks, plate seams, rock facets', area: 'texture', refs: ['r6', 'r8', 'r10'], seen: 'Metal plates have rivet lines (r6), rock is faceted with dark seams (r8), form-board concrete has tie holes and joints (r10).', rule: 'One step of contrast per surface: boards and tie holes, plate seams and rivets, rock seams.', apply: 'Four canvas textures at metre scale.' },
    { id: 'X5', name: 'Museum gold to sodium', area: 'palette', refs: ['r9', 'r5'], seen: 'The Sala mine is drawn in warm browns with white where the lamps fall (r9).', rule: 'The layer\u2019s slate, dark and gold, but the gold is now a lamp\u2019s, and the bronze gears catch it.', apply: 'drv-museum only: gears and lamps reach gold and cream; walls stay slate and dark.' },
    { id: 'X6', name: 'The notice in three scripts', area: 'texture', refs: ['r2'], seen: 'The shaft alley is full of stencilled plates and labels (r2).', rule: 'A plate says one thing three ways, in pictographs, cursive and runes, like the old tablet.', apply: 'A cream-on-steel plate on the bulkhead, three registers divided by rules.' },
    { id: 'X7', name: 'One slow ratio', area: 'motion', refs: ['r1'], seen: 'A shaft alley holds one slow turning thing.', rule: 'Everything turns at its tooth ratio, slowly, and two lamps sway; nothing flickers.', apply: 'The input wheel turns at 0.3 rad/s; the pairs counter-turn at 12/30 and 14/40 of it; lamps sway 0.05 rad.' },
    { id: 'Z1', name: 'The tablet in the aisle', area: 'form', refs: ['r11', 'r4'], seen: 'A single object on a pedestal, square to the eye, with everything else falling back behind it (r11); the pump-house mechanic works in the room around his machine (r4).', rule: 'The stone stands frontal on a low plinth in the empty floor in front of the frame, so the gears, belt wheel and rock stay in view round it.', apply: 'A 1.25 m tablet on a 0.4 m plinth at x -2.0, face at z 4.2, clear of the belt wheel (z 5.1) and the frame base (z 6.0).' },
    { id: 'Z2', name: 'A work lamp for one thing', area: 'light', refs: ['r12', 'r5'], seen: 'One work light lights one place on a dark stage; the house around it is near black (r12); NORAD\u2019s lamps burn on rock (r5).', rule: 'The stone has its own hung sodium spot, narrow, so its face and plinth cap are the brightest things, and the gear key lamp stays the second light.', apply: 'A caged lamp on a stem over the aisle with a 0.34 rad spot at the stone, with a real shadow onto the plinth and floor.' },
    { id: 'Z3', name: 'Same notice, older hand', area: 'texture', refs: ['r2', 'r11'], seen: 'The shaft alley is full of stencilled plates (r2); a cut face reads by the lip of each groove catching the light (r11).', rule: 'The stone and the bulkhead plate carry the same message in the same three registers, the stone cut in grooves and the plate stencilled.', apply: 'a3t\u2019s grooved scripts on the stone face, the plate as before.' },
    { id: 'Z4', name: 'Nothing passes through anything', area: 'form', refs: ['r1', 'r2', 'r10'], seen: 'In a real alley, shafts, pipes and walls are seated on brackets and bearings: every part touches what holds it (r1, r2); a poured wall has fixings only where there are fixings (r10).', rule: 'Every part either stands on, hangs from or bolts to something; none sinks into a neighbour or floats off a wall.', apply: 'The great gear clear of the base, pipes clear of pilasters, trays under the beams, screens, dial, flange and lamps on the wall, bolts and veins on the rock facets.' },
    { id: 'Z5', name: 'A belt on its drums', area: 'form', refs: ['r1', 'r2'], seen: 'Line-shaft belts in the shaft alley run flat on crowned pulleys, meeting the rim along a straight tangent (r1, r2).', rule: 'A belt touches the drum along a tangent and wraps no further; both ends are on a rim.', apply: 'Gold drum pulleys with flanges, a flat strip along the exact tangent line, tokens riding on its face.' },
    { id: 'Z6', name: 'The stone to the left', area: 'form', refs: ['r11', 'r4'], seen: 'A single object on a pedestal sits off-centre with the machine beside it (r11).', rule: 'The stone gives the gear train room and stays clear of the belt.', apply: 'Stone and plinth moved 0.8 m to the left; its lamp and seat moved with it.' },
    { id: 'Z7', name: 'A load rides the loop', area: 'motion', refs: ['r1', 'r2'], seen: 'A line-shaft belt is one closed loop: whatever sits on it goes round the pulley with it and comes back on the other run (r1, r2).', rule: 'A token never jumps: it travels the whole loop, round each drum, at the belt\u2019s speed and in the drum\u2019s sense.', apply: 'Sixteen tokens on the loop (lower run, wheel arc, upper run, pulley arc), placed by arc length at the wheel\u2019s rim speed; the motor pulley turns at the belt ratio.' },
  ],
  thumbs: [
    { label: 'the stone before the gears (the pick)', ex: -1.4, ez: -0.6, f: 190, eye: 2.3, vy: 66, vx: 150 },
    { label: 'close: the stone and the small wheel', ex: -2.3, ez: 1.2, eye: 1.5, f: 240, vy: 84, vx: 150 },
    { label: 'the whole bay from the front', ex: -1.0, ez: -2.5, f: 190, vy: 86, vx: 150 },
    { label: 'from the motor: belt, stone, great gear', ex: -5.2, ez: 0.8, eye: 1.4, f: 210, vy: 92, vx: 200 },
    { label: 'from the right: the stone against the frame', ex: 3.4, ez: 1.0, eye: 1.6, f: 190, vy: 90, vx: 90 },
    { label: 'beside the frame: the great shaft into the rock', ex: 4.6, ez: 8.2, eye: 1.5, f: 190, vy: 95, vx: 285 },
  ],
  pick: 0,
  titleCase: true,
  titles: [
    { id: 'T1', name: 'Hung nameboard', how: 'Round 17: cream letters in the game\u2019s own title face on a dark enamel board in a raised steel frame, hung on two chains from the front ceiling beam over the belt wheel and lit by two small sodium lamps on arms above it, after an enamel platform sign.', rec: true, why: 'It reads at a glance in the empty upper left: the letters are drawn about as fine as the screen shows, the frame and its own lamps make it a fitting of the bay rather than a label, and it covers nothing the shot is about.' },
    { id: 'T2', name: 'Builder\u2019s plate', how: 'Round 17: raised brass block letters in the title face standing proud of a black cast plate with a brass rim, bolted to the front of the gear frame\u2019s base, after a locomotive builder\u2019s plate.' },
    { id: 'T3', name: 'Museum label', how: 'Round 17: dark serif letters, finer, on a cream panel with a thin rule, on a small lectern beside the stone, tilted back to the visitor, after a museum exhibit label.' },
    { id: 'T4', name: 'Lamp board', how: 'Letters made of small sodium lamps on a dark steel board hung on chains from the front beam at the upper right, after a lamp-bulb station indicator.' },
  ],
  pickWhy: 'The owner asked for the stone in front of the gears: square to the eye, its three registers legible, lit by its own lamp, with the great gear, small gear, belt and rock all still visible round it. (Y\u2019s pick: the whole idea in one frame: the fast small gear at the left, the great slow one at the right, the shaft into the rock, the three-script plate above, and both wall materials.)',
  landed: { Z7: 'yes: in a strip of frames at 0.5 s steps across the wheel end of the upper run (r12/drivers-wrap.png) every token keeps its place in the line: they come down the upper run from the wheel, go round the far side of the wheel drum and along the lower run, passing behind the stone; none vanishes or reappears. Weak: the lower run is dark on the dark motor, so its tokens read more than its strip.', Z5: 'yes: the belt wheel and pulley now read as gold drums with flanges; the strip meets both rims with no gap or overlap (checked in the pick and the motor shot).', Z6: 'yes: the stone moved 0.8 m left, clear of the belt run.', X1: 'yes: four bronze gears at true mesh phase', X2: 'yes: concrete left, rock right', X3: 'yes: one lamp, a real shadow', X4: 'yes: boards, plates, rock', X5: 'yes: slate, dark, gold', X6: 'yes: the plate', X7: 'yes: ratios turn',
    Z1: 'yes: the tablet stands frontal on its plinth in the aisle under the gears, clear of the belt wheel and frame; gears, belt and rock still read round it.', Z2: 'yes: its own sodium spot makes the face and the plinth cap the brightest area; the gear key lamp is second.', Z3: 'partly: the three registers read in the close shot; in the pick (about 0.7 px per texel) they read as three bands of marks.', Z4: 'partly: every clip I found is fixed (great gear and base, pipes and pilasters, trays and beams, screens, dial, flange, lamp, bolts, veins, lamp stems); checked by eye in six shots, not by an automatic intersection test.' },
  render(F, fl, P) {
    const p = shot(P), keepOut = [];
    const rect = (x0, y0, z0, x1, y1, z1) => {
      const a = proj(p, x0, y1, z0), b = proj(p, x1, y0, z1), c = proj(p, x0, y1, z1), d = proj(p, x1, y0, z0);
      const X0 = Math.min(a[0], b[0], c[0], d[0]), X1 = Math.max(a[0], b[0], c[0], d[0]), Y0 = Math.min(a[1], b[1], c[1], d[1]), Y1 = Math.max(a[1], b[1], c[1], d[1]);
      if (X1 < 0 || X0 > 300 || Y1 < 0 || Y0 > 170) return;
      keepOut.push({ x: Math.floor(Math.max(0, X0)), y: Math.floor(Math.max(0, Y0)), w: Math.ceil(Math.min(300, X1) - Math.max(0, X0)), h: Math.ceil(Math.min(170, Y1) - Math.max(0, Y0)) });
    };
    rect(-4.2, 0.2, ZA - 0.3, 2.6, 4.2, ZB2 + 0.2);        // the gear train
    rect(-6.4, 0.8, ZA - 2.2, -2.2, 3.2, ZA - 1.6);         // the wheel and belt
    rect(SX - 0.85, 0, SZ - 0.4, SX + 0.85, SY + SHM, SZ + 0.8);   // the stone and its plinth
    return { L: { amb: 0.2, key: { dir: [0, -1, 0.2], i: 0.3 }, points: [], haze: null }, notes: [], keepOut };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
