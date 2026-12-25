// ring-2/a3t: the stopped-time chamber, front-on (three.js, three/kit.js). Revised 2026-12-21 after the owner found the
// clock-in-a-side-wall tunnel "too similar to firmware" (a one-point tunnel with a great disc on a side wall). Now the
// camera faces the far wall square on: a wide, shallow stone chamber whose far wall holds a great round dial, seen from
// behind (its numerals mirrored), its frosted glass back-lit by the light outside and the stopped movement a shadow on
// it. The light comes *toward* the viewer through the dial's iron, down three steps across the whole width, so the floor
// pool and the shafts are the dial sheared forward. Either side, an arched niche of shelves holds the saved state as
// rows of iron deed boxes; two sea chests stand on the flags in front. Riveted deck beams across the ceiling and a
// bolted porthole bezel round the dial are the maritime notes. Five greys; the dial and the pool are the only brights.
// Scene coordinates: x right, y up from the floor, z away from the eye; the camera is at (0, EYE, 0) looking along z.
{
const K = T3, { THREE, V, box, poly, mat } = K;
const K0 = '#0c0c0c', K1 = '#464646', K2 = '#828282', K3 = '#bebebe', K4 = '#f0f0f0', C = [K0, K1, K2, K3, K4];
const EYE = 1.6, CEIL = 8.2, XW = 9, ZW = 9, WD = 1.0, Z0 = -0.5;      // half-width, far wall's face, its thickness
const D = { x: 0, y: 4.25, r: 3.3 }, ZT = ZW + WD - 0.1, ZG = ZW + WD - 0.04; // the dial; its tracery and glass planes
const STEPS = [[6.2, 0.22], [6.6, 0.44], [7.0, 0.66]], DAIS = 0.66;     // [front z, top y]: three steps the width of the room
const NICHES = [[-7.6, -4.4], [4.4, 7.6]], NICHE_TOP = 4.6;             // arched niches (x0, x1), the arch springs at y 4.6
const SHELVES = [1.55, 2.65, 3.75];
const CHESTS = [[-4.8, -3.6], [3.6, 4.8]], CHEST = { z0: 3.9, z1: 4.6, h: 0.62 };
const BEAMS = [2.6, 5.2, 7.8];
const TO_SUN = [0, 0.75, 0.66];                                          // from behind the dial, high: the light falls toward the eye
const TALLY = [3, 1, 2, 3, 4, 1, 2, 3, 4, 2, 1, 2], TAU = Math.PI * 2;
const R = {
  frost: [K1, K2, K3, K3, K4], stone: [K0, K1, K2, K3], wood: [K0, K1, K2, K3, K4], iron: [K0, K0, K1, K2],
  steel: [K0, K1, K2, K3, K3], lamp: [K2, K3, K4],
  critter: C,                                         // the Frozen Ghost's greys, only for the critters
  'frost~s2': [K1, K1, K2, K2, K3], 'lamp~s2': [K1, K2, K2],
};
// bands: the frosted glass is the background (no edges); every other material keeps the five greys
const BANDS = [
  { name: 'frost', ramp: 'frost', ramps: [C.slice(1)], cool: false },
  { name: 'stone', ramp: 'stone', ramps: [C], cool: false }, { name: 'wood', ramp: 'wood', ramps: [C], cool: false },
  { name: 'iron', ramp: 'iron', ramps: [C.slice(0, 3)], cool: false }, { name: 'steel', ramp: 'steel', ramps: [C], cool: false },
  { name: 'lamp', ramp: 'lamp', ramps: [C.slice(2)], cool: false },
  { name: 'critter', ramp: 'critter', ramps: [C], cool: false },
];
let PAL = null, MT = null, LADDERS = null;
const n01 = (x, y, p) => K.tnoise(x, y, p) - 0.5;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'gray' });
  // ashlar in 0.45 m courses, blocks about 1.1 m, staggered: dark joints, one step of tone per block
  const stone = K.canvasTex(128, (x, y) => {
    const row = Math.floor(y / 16), off = Math.floor(K.hash2(row, 7) * 32), u = (x + off) % 128, c = Math.floor(u / 32), bu = u % 32, bv = y % 16;
    if (bu < 2 || bv < 2) return 0.45;
    let g = 0.9 + (K.hash2(c + row * 5, 3) - 0.5) * 0.14 + n01(x / 16, y / 16, 8) * 0.06 + (K.hash2(x, y) - 0.5) * 0.03;
    if (K.hash2(c + 7, row) > 0.9) g -= 0.1;
    return g;
  });
  // the floor: big square flags, 1.2 m, laid square to the dial (joints run across the room and toward it)
  const flags = K.canvasTex(128, (x, y) => {
    const c = Math.floor(x / 64), r = Math.floor(y / 64), u = x % 64, v = y % 64;
    if (u < 2 || v < 2) return 0.5;
    return 0.88 + (K.hash2(c, r + 11) - 0.5) * 0.16 + n01(x / 18, y / 18, 7.1) * 0.07 + (K.hash2(x, y) - 0.5) * 0.03;
  });
  // the frosted glass seen from inside: bright, a little brighter at the middle, the stopped movement behind it a soft shadow
  const GEARS = [[0.3, 0.34, 0.17, 16], [0.62, 0.58, 0.13, 12], [0.66, 0.27, 0.08, 9], [0.4, 0.66, 0.06, 8]];
  const frost = K.canvasTex(128, (x, y) => {
    const u = x / 128, v = 1 - y / 128, rc = Math.hypot(u - 0.5, v - 0.5);
    let g = 0.8 + 0.16 * clamp01(1 - rc * 2.2) + n01(x / 10, y / 10, 12.8) * 0.05;
    for (const [gx, gy, gr, nt] of GEARS) {
      const d = Math.hypot(u - gx, v - gy), a = Math.atan2(v - gy, u - gx), rr = gr * (((a / TAU) * nt + 8) % 1 < 0.5 ? 1 : 0.88);
      if (d < rr && !(d > gr * 0.25 && d < gr * 0.7)) g = Math.min(g, 0.6);
    }
    if (Math.abs(u - 0.47) < 0.012 && v > 0.05 && v < 0.46) g = Math.min(g, 0.6);          // the pendulum rod, held
    if (Math.hypot(u - 0.47, v - 0.08) < 0.05) g = Math.min(g, 0.6);                        // and its bob
    return g;
  });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  const glass = new THREE.MeshBasicMaterial({ color: 0xffffff, map: frost }); glass.userData = { band: PAL.band('frost'), flat: '#dcdcdc' };
  MT = {
    stone: M('stone', '#8e8e8e', { map: stone }), floor: M('stone', '#9a9a9a', { map: flags }), ceil: M('wood', '#6e6e6e', { map: K.tex.planks({ seed: 21, n: 8 }) }),
    beam: M('iron', '#5a5a5a', { emissive: '#141414' }), chest: M('wood', '#a6a6a6', { map: K.tex.planks({ seed: 3, n: 5 }) }),
    band: M('iron', '#4a4a4a'), iron: M('iron', '#4a4a4a'), steel: M('steel', '#c8c8c8', { emissive: '#262626' }),
    box: M('steel', '#9c9c9c'), shelf: M('wood', '#8a8a8a', { map: K.tex.planks({ seed: 8, n: 2 }) }),
    dark: M('stone', '#1a1a1a'), sign: M('wood', '#3a3a3a', { map: K.tex.planks({ seed: 14, n: 3 }) }), paint: M('wood', '#f0f0f0', { emissive: '#3a3a3a' }), cast: M('steel', '#f0f0f0', { emissive: '#4a4a4a' }), rim: M('wood', '#6a6a6a'), lamp: M('lamp', '#ffffff', { emissive: '#d0d0d0' }), glass,
  };
  const snap = (h) => window.NULLION.pal.snapColor(h, 'gray'), lum = (h) => K.hx(h)[0];
  const uniq = (a) => [...new Set(a.map(snap))].sort((p, q) => lum(p) - lum(q)).map(K.hx);
  LADDERS = [uniq(C), uniq(K.quietOf(C))];
}
const bx = (G, x0, x1, y0, y1, z0, z1, m, uv = 1) => G.add(box(x0, x1, y0, y1, z0, z1, m, { uv: [uv, uv] }));
function cyl(G, r, len, m, pos, axis = 'z', seg = 10) {
  const c = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), m));
  if (axis === 'z') c.rotation.x = Math.PI / 2; else if (axis === 'x') c.rotation.z = Math.PI / 2;
  c.position.copy(V(...pos)); G.add(c); return c;
}
function rod(G, a, b, r, m) {
  const A = V(...a), B = V(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), 6);
  const mesh = K.shadowed(new THREE.Mesh(g, m)); mesh.position.copy(A).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); G.add(mesh);
}
// ---- the titles (round 15, revised round 17): the layer's name made in the room's own iron, stone and wood ------------------
// Round 17: every variant is set in the game's own title face (TK.mask, nullion) at one texel per screen pixel (or two)
// in the picked shot, as real relief or real cut-outs. The face's hyphen is a full-width bar on the middle row, the
// same width as a digit: it reads as the minus of Ring −2, so '−' maps to it.
const NAMES = { daily: 'Ring \u22122', endless: 'System Management Mode' };
const PICK_F = 150;                                                 // the picked shot's focal length: cells are sized for it
const named = (mode) => TK.cased('ring-2', NAMES[mode], 'upper').replace(/\u2212/g, '-');
// lay a mask's ink as merged row runs of boxes: (x0, ytop) is its top-left corner, cell its size, [z0, z1] its depth
function relief(G, m, x0, ytop, cell, z0, z1, mt) {
  for (let r = 0; r < m.h; r++) for (let c = 0; c < m.w; c++) {
    if (!m.bits[r * m.w + c]) continue; let e = c; while (e + 1 < m.w && m.bits[r * m.w + e + 1]) e++;
    G.add(box(x0 + c * cell, x0 + (e + 1) * cell, ytop - (r + 1) * cell, ytop - r * cell, z0, z1, mt)); c = e;
  }
}
// snap a height so a row edge falls on a screen pixel in the picked shot (y seen at depth z, cell = z / f)
const snapY = (y, cell) => EYE - Math.round((EYE - y) / cell) * cell;
// lay cells as merged row runs: cell(c, r) -> [x0, x1, y0, y1, z0, z1] for a run of cells c0..c1 on row r
function runs(G, w, rows, filled, place, m) {
  for (let r = 0; r < rows; r++) for (let c = 0; c < w; c++) {
    if (!filled(c, r)) continue; let e = c; while (e + 1 < w && filled(e + 1, r)) e++;
    G.add(box(...place(c, e, r), m)); c = e;
  }
}
// T1: an iron strap across the lower dial, the letters cut through it and lit by the glass behind; one cut per screen
// pixel, the strap edged with a raised lip top and bottom like a forged band
const T1M = 3;                                                      // margin rows above and below the letters
function t1Grid(mode) {
  const cell = (ZT - 0.1) / PICK_F, words = named(mode).split(' ');
  const m = mode === 'endless' ? TK.lines(words, { gap: 1 }, 2) : TK.mask(named(mode), { gap: 2 });
  const top = snapY(D.y + (mode === 'endless' ? -0.35 : -0.55), cell) - D.y, rows = m.h + 2 * T1M, c0 = Math.floor(m.w / 2);
  return { cell, top, rows, hole(u, v) {
    const r = Math.floor((top - v) / cell); if (r < 0 || r >= rows) return null;
    const mr = r - T1M, c = Math.floor(u / cell) + c0; if (mr < 0 || mr >= m.h || c < 0 || c >= m.w) return false;
    return m.bits[mr * m.w + c] === 1;
  } };
}
function buildT1(G, mode) {
  const g = t1Grid(mode), z0 = ZT - 0.1, z1 = ZT - 0.04, n = Math.ceil(D.r / g.cell) + 1, w = 2 * n;
  const ux = (c) => (c - n) * g.cell, vy = (r) => g.top - r * g.cell;
  const iron = (c, r) => { const u = ux(c) + g.cell / 2, v = vy(r) - g.cell / 2; return Math.hypot(u, v) < D.r + 0.2 && g.hole(u, v) === false; };
  runs(G, w, g.rows, iron, (c0, c1, r) => [D.x + ux(c0), D.x + ux(c1 + 1), D.y + vy(r + 1), D.y + vy(r), z0, z1], MT.iron);
  for (const r of [0, g.rows - 1]) {                                // the lips, proud of the strap
    const v = vy(r) - g.cell / 2, hw = Math.sqrt(Math.max(0, (D.r + 0.1) ** 2 - v * v));
    bx(G, D.x - hw, D.x + hw, D.y + vy(r + 1), D.y + vy(r), z0 - 0.04, z0, MT.band);
  }
}
// T2: cast-steel letters fixed to the far wall over the two niches, the dial between the words; a hooded lamp over each
// word lights them from above (they are in relief, so their tops catch it and they cast a shadow line on the stone)
function buildT2(G, mode) {
  const cell = (ZW - 0.07) / PICK_F, ws = named(mode).split(' ');
  const sides = mode === 'endless' ? [{ m: TK.lines([ws[0], ws[1]], { gap: 2 }, 3), k: 1 }, { m: TK.mask(ws[2], { gap: 2 }), k: 1 }]
    : [{ m: TK.mask(ws[0], { gap: 2 }), k: 2 }, { m: TK.mask(ws.slice(1).join(' '), { gap: 2 }), k: 2 }];
  sides.forEach(({ m, k }, side) => {
    const c = cell * k, cx = side ? 6 : -6, x0 = cx - Math.round(m.w / 2) * c, yt = snapY(7.7, cell);
    relief(G, m, x0, yt, c, ZW - 0.07, ZW, MT.cast);
    const lx = cx, ly = yt + 0.3, lz = ZW - 0.8;                  // the lamp: a hood on a bracket from the wall
    rod(G, [lx, ly, ZW], [lx, ly, lz], 0.025, MT.iron);
    bx(G, lx - 0.22, lx + 0.22, ly - 0.02, ly + 0.06, lz - 0.14, lz + 0.1, MT.iron);
    const glow = box(lx - 0.16, lx + 0.16, ly - 0.05, ly - 0.02, lz - 0.1, lz + 0.06, MT.lamp); glow.castShadow = false; G.add(glow);
    const l = new THREE.PointLight(0xffffff, 1.1, 4.5, 1); l.position.copy(V(lx, ly - 0.15, lz)); G.add(l);
  });
}
// T3: a ship's nameboard on two chains from the last deck beam, over the bezel; the letters carved in and painted pale,
// a moulded rim round the board
function buildT3(G, mode) {
  const zb = 7.97, cell = zb / PICK_F, m = TK.mask(named(mode), { gap: 2 }), pad = 4 * cell;
  const w = m.w * cell + 2 * pad, yt = snapY(7.32, cell), yb = yt - m.h * cell - 2 * pad;
  bx(G, -w / 2, w / 2, yb, yt, zb, zb + 0.08, MT.sign, 0.9);
  bx(G, -w / 2 - 0.05, w / 2 + 0.05, yt, yt + 0.05, zb - 0.03, zb + 0.1, MT.rim); bx(G, -w / 2 - 0.05, w / 2 + 0.05, yb - 0.05, yb, zb - 0.03, zb + 0.1, MT.rim);
  for (const s of [-1, 1]) bx(G, s < 0 ? -w / 2 - 0.05 : w / 2, s < 0 ? -w / 2 : w / 2 + 0.05, yb, yt, zb - 0.03, zb + 0.1, MT.rim);
  for (const s of [-1, 1]) rod(G, [s * (w / 2 - 0.3), yt + 0.05, zb + 0.04], [s * (w / 2 - 0.3), CEIL - 0.5, zb + 0.04], 0.025, MT.iron);
  const x0 = -Math.floor(m.w / 2) * cell, y0 = yt - pad;
  relief(G, m, x0, y0, cell, zb - 0.012, zb, MT.paint);
  const l = new THREE.PointLight(0xffffff, 1.4, 2.6, 1.4); l.position.copy(V(0, yb - 0.5, zb - 0.9)); G.add(l);   // the dial's glow from below, caught
}
const TITLE_BUILD = { T1: buildT1, T2: buildT2, T3: buildT3 }, TITLE_REC = 'T1';
const titleNow = () => ({ id: window.SP_TITLE?.['ring-2'] ?? TITLE_REC, mode: window.SP_TITLE_MODE === 'endless' ? 'endless' : 'daily' });
let T1HOLE = null, SHAFT_TAG = ''; const T1GRIDS = {};                                              // the cut strap, for the shaft test (null when T1 is not shown)
// ---- the chamber ---------------------------------------------------------------------------------------------------------
function buildRoom(G) {
  G.add(poly([[-XW, 0, Z0], [XW, 0, Z0], [XW, 0, ZW], [-XW, 0, ZW]], MT.floor, { uv: [2.4, 2.4], face: [0, 1, 0] }));
  bx(G, -XW - 0.3, XW + 0.3, CEIL, CEIL + 0.2, Z0, ZW + WD, MT.ceil, 2.4);
  for (const s of [-1, 1]) bx(G, s < 0 ? -XW - 0.3 : XW, s < 0 ? -XW : XW + 0.3, 0, CEIL, Z0, ZW, MT.stone, 4.6);
  // three steps the width of the room up to the dais at the dial's foot
  for (const [z, y] of STEPS) bx(G, -XW, XW, 0, y, z, ZW, MT.floor, 2.4);
  // the far wall, a metre thick: the round hole of the dial and the two arched niches (shape in x, y; extruded toward the eye)
  const s = new THREE.Shape(); s.moveTo(-XW, 0); s.lineTo(XW, 0); s.lineTo(XW, CEIL); s.lineTo(-XW, CEIL); s.lineTo(-XW, 0);
  const hole = new THREE.Path(); hole.absarc(D.x, D.y, D.r, 0, TAU, true); s.holes.push(hole);
  for (const [x0, x1] of NICHES) {
    const p = new THREE.Path(), cx = (x0 + x1) / 2, r = (x1 - x0) / 2;
    p.moveTo(x0, DAIS); p.lineTo(x0, NICHE_TOP); p.absarc(cx, NICHE_TOP, r, Math.PI, 0, true); p.lineTo(x1, DAIS); p.lineTo(x0, DAIS); s.holes.push(p);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: WD, bevelEnabled: false, curveSegments: 48 }); g.translate(0, 0, -(ZW + WD));
  K.worldUV(g, 4.6, 3.6); G.add(K.shadowed(new THREE.Mesh(g, MT.stone)));
  for (const [x0, x1] of NICHES) {                                          // the niche's back, its shelves and the saved state
    bx(G, x0 - 0.1, x1 + 0.1, DAIS, NICHE_TOP + (x1 - x0) / 2 + 0.1, ZW + WD - 0.02, ZW + WD + 0.2, MT.dark);
    SHELVES.forEach((y, k) => {
      bx(G, x0, x1, y - 0.07, y, ZW + 0.1, ZW + WD, MT.shelf, 0.8);
      const n = 5, w = (x1 - x0 - 0.3) / n;
      for (let b = 0; b < n; b++) {
        const bx0 = x0 + 0.15 + b * w + 0.06, bx1 = bx0 + w - 0.12, bh = 0.5 + 0.08 * (K.hash2(b + k * 7, x0 | 0) > 0.6 ? 1 : 0);
        bx(G, bx0, bx1, y, y + bh, ZW + 0.25, ZW + 0.85, MT.box, 0.5);
        bx(G, (bx0 + bx1) / 2 - 0.09, (bx0 + bx1) / 2 + 0.09, y + bh * 0.45, y + bh * 0.68, ZW + 0.23, ZW + 0.25, MT.iron);   // label plate
      }
    });
    // a small lantern hanging in the arch
    const lx = (x0 + x1) / 2, ly = NICHE_TOP + 0.4, lz = ZW + 0.5;
    rod(G, [lx, ly + 0.3, lz], [lx, NICHE_TOP + (x1 - x0) / 2, lz], 0.02, MT.iron);
    bx(G, lx - 0.16, lx + 0.16, ly + 0.26, ly + 0.32, lz - 0.16, lz + 0.16, MT.iron);
    const glow = box(lx - 0.12, lx + 0.12, ly - 0.06, ly + 0.26, lz - 0.12, lz + 0.12, MT.lamp); glow.castShadow = false; G.add(glow);
    bx(G, lx - 0.16, lx + 0.16, ly - 0.1, ly - 0.06, lz - 0.16, lz + 0.16, MT.iron);
  }
  // riveted deck beams across the room (they run left to right: no line leads into the picture)
  for (const z of BEAMS) {
    bx(G, -XW, XW, CEIL - 0.5, CEIL, z, z + 0.35, MT.beam);
    for (let x = -XW + 0.6; x < XW; x += 1.2) cyl(G, 0.05, 0.04, MT.iron, [x, CEIL - 0.3, z - 0.02], 'z', 6);
  }
  // the glass, the light outside it: flat (casts nothing, catches nothing)
  const glass = new THREE.Mesh(new THREE.CircleGeometry(D.r + 0.02, 64), MT.glass);
  glass.position.copy(V(D.x, D.y, ZG)); glass.castShadow = glass.receiveShadow = false; G.add(glass);
}
// the dial's iron, in the plane just inside the glass: (u right, v up) from the centre, numerals mirrored (seen from behind)
function buildDial(G) {
  const r = D.r, at = (u, v, z = ZT) => [D.x + u, D.y + v, z], m = MT.iron;
  const ring = (rad, w, z = ZT, mm = m) => { const t = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(rad, w, 5, 72), mm)); t.position.copy(V(...at(0, 0, z))); G.add(t); };
  ring(r - 0.04, 0.06);                                            // the inner two rings are in the sets below (cut behind the strap)
  cyl(G, r * 0.09, 0.12, m, at(0, 0), 'z', 16);
  // spokes and tallies: one set whole, and one per name with the stretch behind the T1 strap left out (else it would show
  // through the cut letters); the scene shows the set that matches the title
  const sets = {};
  for (const key of ['whole', 'daily', 'endless']) {
    const S = new THREE.Group(); G.add(S); sets[key] = S;
    const band = key === 'whole' ? null : (() => { const g = t1Grid(key); return [g.top - g.rows * g.cell - 0.05, g.top + 0.05]; })();
    const seg = (p0, p1, w) => {                                    // p in (u, v); split at the band's two v lines
      const parts = [[p0, p1]];
      if (band) { parts.length = 0; const cut = []; for (const vc of band) { const tt = (vc - p0[1]) / (p1[1] - p0[1]); if (tt > 0 && tt < 1) cut.push(tt); } const ts = [0, ...cut.sort(), 1];
        for (let i = 0; i < ts.length - 1; i++) { const q0 = ts[i], q1 = ts[i + 1], vm = p0[1] + (p1[1] - p0[1]) * (q0 + q1) / 2; if (vm > band[0] && vm < band[1]) continue; parts.push([q0, q1].map((q) => [p0[0] + (p1[0] - p0[0]) * q, p0[1] + (p1[1] - p0[1]) * q])); } }
      for (const [a0, a1] of parts) rod(S, at(...a0), at(...a1), w, m);
    };
    for (const [rr, ww] of [[r * 0.88, 0.05], [r * 0.62, 0.045]]) for (let q = 0; q < 96; q++) {
      const a0 = q * TAU / 96, a1 = (q + 1) * TAU / 96; seg([Math.cos(a0) * rr, Math.sin(a0) * rr], [Math.cos(a1) * rr, Math.sin(a1) * rr], ww);
    }
    for (let h = 0; h < 12; h++) { const a = Math.PI / 12 + h * TAU / 12; seg([Math.cos(a) * r * 0.09, Math.sin(a) * r * 0.09], [Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62], 0.04); }
    for (let k = 0; k < 12; k++) {                                                  // hour k at our angle 90° + k·30°: mirrored
      const ak = Math.PI / 2 + k * TAU / 12, du = Math.cos(ak), dv = Math.sin(ak), n = TALLY[k];
      for (let q = 0; q < n; q++) {
        const ac = (q - (n - 1) / 2) * 0.13, a0 = r * 0.75 - 0.15, a1 = r * 0.75 + 0.15;
        seg([du * a0 - dv * ac, dv * a0 + du * ac], [du * a1 - dv * ac, dv * a1 + du * ac], 0.04);
      }
    }
  }
  const hand = (h, len, w) => { const a = Math.PI / 2 + h * TAU / 12; rod(G, at(0, 0, ZT - 0.12), at(Math.cos(a) * len, Math.sin(a) * len, ZT - 0.12), w, m); };
  hand(10.17, r * 0.5, 0.075); hand(2, r * 0.8, 0.05);                              // stopped at ten past ten
  // the porthole bezel on the wall's face: a heavy iron ring and 24 bolts
  ring(D.r + 0.12, 0.16, ZW - 0.08, MT.band);
  for (let k = 0; k < 24; k++) { const a = k * TAU / 24; cyl(G, 0.07, 0.1, MT.steel, [D.x + Math.cos(a) * (D.r + 0.12), D.y + Math.sin(a) * (D.r + 0.12), ZW - 0.24], 'z', 6); }
  return sets;
}
function buildChests(G) {
  for (const [x0, x1] of CHESTS) {
    const { z0, z1, h } = CHEST;
    bx(G, x0, x1, 0, h, z0, z1, MT.chest, 0.9);
    bx(G, x0 - 0.02, x1 + 0.02, h - 0.06, h + 0.04, z0 - 0.02, z1 + 0.02, MT.chest, 0.9);                 // the lid
    for (const xb of [x0 + 0.18, x1 - 0.26]) bx(G, xb, xb + 0.08, 0, h + 0.05, z0 - 0.03, z1 + 0.03, MT.band);   // iron straps
    bx(G, (x0 + x1) / 2 - 0.07, (x0 + x1) / 2 + 0.07, h - 0.24, h - 0.05, z0 - 0.04, z0, MT.steel);            // the hasp
  }
}
// ---- the shafts: the sun test marched along each view ray ------------------------------------------------------------------
const SL = (() => { const n = Math.hypot(...TO_SUN); return TO_SUN.map((v) => v / n); })();
const BOXES = BEAMS.map((z) => ({ lo: [-XW, CEIL - 0.5, z], hi: [XW, CEIL, z + 0.35] }));
function dialIron(u, v) {
  const r = D.r, rho = Math.hypot(u, v);
  const cut = T1HOLE?.hole(u, v); if (cut === false) return 1;
  if (rho > r - 0.1) return 1;
  if (cut === true) return 0;                                      // the rings and spokes are left out behind the strap
  if (Math.abs(rho - r * 0.88) < 0.05 || Math.abs(rho - r * 0.62) < 0.045 || rho < r * 0.09) return 1;
  const a = Math.atan2(v, u), h = Math.round((a - Math.PI / 12) / (TAU / 12)), bk = Math.PI / 12 + h * (TAU / 12);
  return Math.abs(-u * Math.sin(bk) + v * Math.cos(bk)) < 0.04 && rho < r * 0.62 ? 1 : 0;
}
function boxHit(o, d, b, tmax) {
  let t0 = 0, t1 = tmax;
  for (let k = 0; k < 3; k++) {
    if (Math.abs(d[k]) < 1e-9) { if (o[k] < b.lo[k] || o[k] > b.hi[k]) return false; continue; }
    let a = (b.lo[k] - o[k]) / d[k], c = (b.hi[k] - o[k]) / d[k]; if (a > c) [a, c] = [c, a];
    t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) return false;
  }
  return true;
}
function sunVis(P) {
  const s1 = (ZW - P[2]) / SL[2]; if (s1 <= 0) return 0;
  if (Math.hypot(P[0] + SL[0] * s1 - D.x, P[1] + SL[1] * s1 - D.y) >= D.r) return 0;
  const s2 = (ZT - P[2]) / SL[2], u = P[0] + SL[0] * s2 - D.x, v = P[1] + SL[1] * s2 - D.y;
  if (Math.hypot(u, v) >= D.r || dialIron(u, v)) return 0;
  for (const b of BOXES) if (boxHit(P, SL, b, s1)) return 0;
  return 1;
}
// distance along a view ray (direction (dx, -dy, 1) from the eye) to the floor, steps, ceiling, side walls or far wall
function hitT(dx, dy) {
  let t = ZW;
  if (dy > 0) { let tf = EYE / dy; if (tf > STEPS[0][0]) tf = Math.max(STEPS[0][0], (EYE - DAIS) / dy); t = Math.min(t, tf); }
  if (dy < 0) t = Math.min(t, (EYE - CEIL) / dy);
  if (dx !== 0) t = Math.min(t, XW / Math.abs(dx));
  return t;
}
const shaftCache = new Map();
function shafts(P) {
  const key = JSON.stringify(P) + SHAFT_TAG; if (shaftCache.has(key)) return shaftCache.get(key);
  const out = new Float32Array(W * H), steps = 24;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const dx = (x + 0.5 - P.vx) / P.f, dy = (y + 0.5 - P.vy) / P.f, tEnd = hitT(dx, dy);
    let s = 0; for (let k = 0; k < steps; k++) { const t = ((k + 0.5) / steps) * tEnd; if (sunVis([dx * t, EYE - dy * t, t])) s++; }
    out[y * W + x] = (s / steps) * clamp01(tEnd / 5);
  }
  if (shaftCache.size > 8) shaftCache.clear(); shaftCache.set(key, out); return out;
}
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
// lift each pixel in a shaft up its own grey ladder (normal or in-game), never past the second-lightest grey
function layShafts(img, P, t, fl, mask) {
  // on a way down the room is still SP_LEFT rows below its place, and its light with it
  const sh = shafts(P), d = img.data, down = Math.round(window.SP_LEFT ?? 0) * W;
  for (let i = Math.max(0, down); i < W * H; i++) {
    const s = sh[i - down]; if (s < 0.02 || mask?.[i]) continue;
    const x = i % W, y = (i / W) | 0, dens = 0.75 + 0.5 * (vnoise(x * 0.05 + t * 0.2, y * 0.07 - t * 0.15) - 0.5) * 2, lane = x >= 124 && x <= 176 ? 0.35 : 1;
    const v = 1.1 * s * dens * lane, lift = Math.floor(v) + (BAY[(y & 3) * 4 + (x & 3)] < v - Math.floor(v) ? 1 : 0); if (!lift) continue;
    const p = i * 4;
    for (const L of LADDERS) {
      const k = L.findIndex((c) => c[0] === d[p] && c[1] === d[p + 1] && c[2] === d[p + 2]); if (k < 0) continue;
      const top = L.length - 2, nk = k >= top ? k : Math.min(top, k + lift); d.set(L[nk], p); break;
    }
  }
}
// ---- one world per shot ----------------------------------------------------------------------------------------------------
const worlds = new Map();
TK.onCase('ring-2', () => { worlds.clear(); shaftCache.clear(); for (const k of Object.keys(T1GRIDS)) delete T1GRIDS[k]; });
const shot = (P) => ({ vx: 150, vy: 100, f: 118, ...P });
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(); scene.add(G);
  buildRoom(G); const tracery = buildDial(G); buildChests(G);
  const titles = {};
  for (const id of Object.keys(TITLE_BUILD)) for (const mode of ['daily', 'endless']) { const g = new THREE.Group(); TITLE_BUILD[id](g, mode); g.visible = false; scene.add(g); titles[id + '/' + mode] = g; }
  K.sun(scene, { toSun: TO_SUN, colour: 0xffffff, intensity: 9, centre: [0, 2, 6], size: 11, depth: 34, bias: -0.0003, normalBias: 0.01 });
  scene.add(new THREE.HemisphereLight(0xb0b0b0, 0x606060, 0.85));
  const dial = new THREE.PointLight(0xffffff, 9, 11, 1.2); dial.position.copy(V(D.x, D.y, ZW - 0.6)); scene.add(dial);   // the glass's glow on the wall
  const lamps = NICHES.map(([x0, x1]) => { const l = new THREE.PointLight(0xffffff, 2.4, 3.2, 1.4); l.position.copy(V((x0 + x1) / 2, NICHE_TOP + 0.4, ZW + 0.2)); scene.add(l); return l; });
  scene.fog = new THREE.Fog(0x161616, 7, 26);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: EYE, near: 0.1, far: 60 });
  const w = { scene, cam, lamps, titles, tracery }; worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p), tt = fl.motion === false ? 0 : t, tn = titleNow(), key = tn.id + '/' + tn.mode;
  if (!w.titles[key]) throw new Error('ring-2: no title ' + key);
  for (const [k, g] of Object.entries(w.titles)) g.visible = k === key;
  for (const [k, g] of Object.entries(w.tracery)) g.visible = k === (tn.id === 'T1' ? tn.mode : 'whole');
  T1HOLE = tn.id === 'T1' ? (T1GRIDS[tn.mode] ??= t1Grid(tn.mode)) : null; SHAFT_TAG = tn.id === 'T1' ? 'T1/' + tn.mode : '';
  w.lamps.forEach((l, k) => { l.intensity = 2.4 * (0.82 + 0.18 * Math.sin(tt * 0.9 + k * 2.1)); });   // the niche lanterns breathe
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('ring-2/a3t', w.scene, w.cam, tt, { K, PAL: PAL, R: R }); } // the props page: the layer's critters (props3t/ring-2.critters.js)
  const ms = K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.07, grain: 0.025, edge: 0.45, crease: 0.2, ao: 0.45 });
  if (fl.light !== false) layShafts(img, p, tt, fl, mask);
  return ms;
}
const proj = (p, X, y, Z) => [p.vx + (p.f * X) / Z, p.vy + (p.f * (EYE - y)) / Z];
SCENES['ring-2/a3t'] = {
  titleCase: true,
  title: 'Ring −2: the stopped-time chamber, front-on (three.js)',
  name: 'The stopped clock: textured (three.js)',
  card: 'NEW (three.js), revised: the room where the machine goes when it stops the world. We face the far wall of a wide, shallow stone chamber square on; a great dial fills it, seen from behind, its frosted glass lit by the day outside, the stopped movement a shadow on it and the hands held at ten past ten. That light falls toward us through the dial’s iron, down three steps that cross the room, and lies on the flags as the dial sheared. Either side an arched niche of shelves keeps the saved state in rows of iron deed boxes; two sea chests wait on the floor; riveted deck beams cross overhead. Five greys; only the dust in the light and the niche lanterns move. Round 15, titles: the layer’s name was added in three ways the owner picks from; the recommended one is shown by default. Round 17: the letters were redrawn in the game’s title face, finer, and lit by the place.',
  titles: [
    { id: 'T1', name: 'Cut through an iron strap on the dial', how: 'Round 17: the letters are now cut in the game’s own title face, fine and even, through a forged iron strap with a raised lip along both edges, bolted across the lower half of the dial; the glass behind lights them like the maker’s name on a station clock, and the long Endless name sits in three lines.', rec: true, why: 'It sits where the eye already goes, the room’s one light shines through the letters so they need no lamp of their own, and both names now read cleanly.' },
    { id: 'T2', name: 'Cast letters over the niches', how: 'Round 17: raised steel letters in the game’s title face fixed to the stone above the two niches, the dial between the words, each word lit by a small hooded lamp on a bracket, like the name cast on a station building.' },
    { id: 'T3', name: 'A ship’s nameboard on chains', how: 'Round 17: a dark wooden nameboard with a moulded rim, hung on two chains from the last deck beam over the dial, its letters in the game’s title face painted pale like a ship’s name and caught by the dial’s glow.' },
  ],
  layer: 'ring-2',
  mode: 'gray',
  ramps: R,
  s2: { default: 0.6, stone: 0.66, wood: 0.66, frost: 1, lamp: 1, steel: 0.95 },
  takes: [
    { id: 'S1', name: 'The dial seen square on, from inside', area: 'form', refs: ['r5', 'r9'],
      seen: 'At Orsay the dial is the whole far wall, met head-on: a dark room, a disc of light, the iron numerals and hands black against it, read backwards.',
      rule: 'Facing the subject square on makes it a wall, not a window on the way somewhere: one centre, symmetry, nothing leading off.',
      apply: 'The camera looks straight at a metre-thick far wall; the dial (6.6 m across) sits in it on the centre line, numerals mirrored.' },
    { id: 'S2', name: 'A wide, shallow chamber, lines across', area: 'form', refs: ['r4', 'r2'],
      seen: 'Behind the Great Lakes and Montreal faces the room is shallow and wide; the faces, floor and beams run across the view.',
      rule: 'If the long lines run left to right (steps, beams, shelves) the room reads as a chamber; lines into the picture would make it a tunnel again.',
      apply: 'Side walls 18 m apart are slivers at the frame’s edge; three steps, three riveted deck beams and the niche shelves are all horizontal.' },
    { id: 'S3', name: 'The light comes toward us', area: 'light', refs: ['r6', 'r5'],
      seen: 'Hammershøi’s light falls in slanting bands from the window and lands as its panes; at Orsay the room is in silhouette against the glass.',
      rule: 'Light from behind the subject throws its pattern forward, at the viewer: the floor carries the dial sheared, the room stays in shade.',
      apply: 'A high sun behind the far wall, through the dial’s iron and down the steps; the shafts are a ray test marched along each view ray.' },
    { id: 'S4', name: 'Greys, the glass the one bright', area: 'palette', refs: ['r6', 'r5'],
      seen: 'Hammershøi’s greys; the Orsay room nearly black with the dial the only light.',
      rule: 'Mostly the dark greys; the glass, the pool and the lanterns take the light steps.',
      apply: 'Every material dithers on the five greys; stone and boxes sit two steps under the glass.' },
    { id: 'S5', name: 'The movement behind the glass', area: 'texture', refs: ['r3', 'r1'],
      seen: 'Inside the Caledonian and Pollokshaws dials the movement and its rods stand right behind the face.',
      rule: 'Behind frosted glass the mechanism is only a soft shadow: it says “there is a machine, stopped” without detail.',
      apply: 'The glass texture carries four gear silhouettes and the held pendulum one grey under the glass; ashlar and flags stay one step of tone.' },
    { id: 'S6', name: 'Rough ashlar, square flags', area: 'texture', refs: ['r7'],
      seen: 'Rough ashlar with dark joints.',
      rule: 'Stone at the scale it is seen: courses on the wall, big flags on the floor, both calm on five greys.',
      apply: '0.45 m courses on the walls, 1.2 m flags laid square to the dial, one step of tone each.' },
    { id: 'S7', name: 'Only the dust moves', area: 'motion', refs: ['r6'],
      seen: 'The shafts are visible because the air holds dust.',
      rule: 'Time has stopped: nothing in the room moves but the dust in the light and the lantern flames.',
      apply: 'The shaft density drifts on slow noise (softer in the cursor lane); the two niche lanterns breathe out of step.' },
  ],
  thumbs: [
    { label: 'front-on, the dial centred' },
    { label: 'closer: the dial fills the frame', f: 150, vy: 108 },
    { label: 'higher eye: more floor and pool', vy: 84 },
    { label: 'wider: the niches and chests in', f: 96 },
  ],
  pick: 0,
  pickWhy: 'Square on with the dial on the centre line: the opposite of Firmware’s tunnel, and the chests and niches frame it.',
  landed: {
    S1: 'yes: the dial fills the middle of the far wall, seen head-on, mirrored numerals and stopped hands black on the glass.',
    S2: 'yes: steps, beams and shelves run across; the side walls are slivers at the edges.',
    S3: 'yes: the pool runs from the dais down the steps toward us, the tracery sheared in it; shafts cross the air.',
    S4: 'yes: the room sits in the dark greys; glass, pool and lanterns take the light.',
    S5: 'partly: the gears read as soft shadows on the glass at full size; at 75 px they are a mottle.',
    S6: 'partly: courses and flags read near; far off they settle into flat greys.',
    S7: 'partly: the dust and lanterns move slowly; small at 75 px.',
  },
  render(F, fl, P) {
    const p = shot(P), rect = (pts) => { const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]); return { x: Math.floor(Math.min(...xs)) - 1, y: Math.floor(Math.min(...ys)) - 1, w: Math.ceil(Math.max(...xs) - Math.min(...xs)) + 3, h: Math.ceil(Math.max(...ys) - Math.min(...ys)) + 3 }; };
    const keepOut = CHESTS.map(([x0, x1]) => rect([x0, x1].flatMap((X) => [0, CHEST.h + 0.1].flatMap((y) => [CHEST.z0, CHEST.z1].map((Z) => proj(p, X, y, Z))))));
    return { L: { amb: 0.2, key: { dir: [0, -0.6, 0.7], i: 0.2 }, points: [], haze: null }, keepOut, notes: [] };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
