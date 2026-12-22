// userspace/a3t: the a3d avenue rebuilt in three.js (three/kit.js): both rows of fronts with real windows, sills, lintels,
// cornices, shopfront piers and awnings, the El as columns, girders and an open deck of ties (so its shadow stripes the
// street), the train, the PID 1 spire, calm textures for CGA, and the kit's post pass. Same camera (eye 1.7 m at x −2.5,
// focal 130 px, vanishing point x 215) and layout numbers as a3d, converted to y up (y = 1.7 − a3d Y); the right row is
// lower (6.7–14.7 m, a3d's 10.7–20.7). Nightfall (owner, 2026-12-21): a dark sky with stars, a weak moon from the old sun's
// side (right, behind) for the forms, and the city lit from within: windows, shops, neon fascias, street lamps whose point
// lights pool on the street, the train's windows, the spire's strips. Nothing flickers or blinks in the cursor lane
// (screen x 112–188); the lane's windows and shops take the dimmer amber. Needs `T3` in scope.
{
const K = T3, { THREE, V, box, poly, boxes, mat, hash2, tnoise, canvasTex } = K;
const CAMX = -2.5, EYE = 1.7, PITCH = 14.5, SPZ = 112;
const TO_SUN = [0.75, 0.62, -0.25];
const fr = (v) => v - Math.floor(v);
// ---- the lots (a3d's numbers) ---------------------------------------------------------------------------------------------
const LOTS = [];
for (let k = 0; k < 7; k++) for (const s of [-1, 1]) {
  const z0 = 7 + k * PITCH + (s > 0 ? 3 : 0), len = 11.5 - (hash2(k, s + 4) > 0.8 ? 4 : 0);
  const Hh = (s < 0 ? 28 : 5) + hash2(k * 3 + s + 9, 4) * (s < 0 ? 26 : 8), set = hash2(k, 7 + s) * 1.2;
  LOTS.push({ k, s, z0, z1: z0 + len, len, top: Hh + EYE, xf: s * (9 + set), brick: hash2(k * 5 + s, 8) > 0.45 });
}
// ---- ramps: cga16-muted steps for a city at nightfall (owner, 2026-12-21: "by light the city i meant to put lights in the
// window and keep the sky dark"). The sky walks blue 0 to 2 with a violet horizon; walls sit on their own dark steps (brick
// brown, stone grey); unlit panes are night blue; lit windows, shop interiors, lamps and signs carry the warm family (and a
// little cyan and magenta), so the light comes from inside the city.
const C = (f, ...k) => k.map((i) => SP_PAL['cga16-muted'][f][i]);
const R = {
  sky: [...C('blue', 0, 1, 2), ...C('magenta', 0, 1), ...C('grey', 6)],
  street: [...C('grey', 0, 1, 2, 3, 4), ...C('warm', 2, 3)],
  walk: [...C('grey', 1, 2, 3, 4, 5), ...C('warm', 3, 4)],
  brick: [...C('grey', 1), ...C('warm', 0, 1, 2, 3, 4)],
  stone: [...C('grey', 1, 2, 3, 4, 5), ...C('warm', 3)],
  glass: [...C('blue', 0, 1, 2), ...C('grey', 1)],
  shop: [...C('warm', 2, 3, 4, 5), ...C('grey', 6)], shopDim: C('warm', 1, 2, 3, 4),
  lamp: [...C('warm', 3, 4, 5), ...C('grey', 6)], lampLo: C('warm', 2, 3, 4), tv: C('cyan', 2, 3, 4),
  steel: [...C('blue', 0, 1), ...C('grey', 1, 2, 3, 4)],
  car: C('red', 0, 1, 2, 3),
  awnR: C('red', 0, 1, 2, 3), awnG: C('green', 0, 1, 2, 3), awnB: C('blue', 0, 1, 2, 3),
  sign: [...C('grey', 0, 1), ...C('blue', 0)], neonM: C('magenta', 2, 3, 4), neonC: C('cyan', 2, 3, 4),
  spire: [...C('grey', 1, 2, 3, 4, 5), ...C('warm', 3, 4)],
  crown: C('cyan', 1, 2, 3, 4),
  beacon: C('red', 1, 2, 3, 4),
  far: [...C('blue', 0, 1, 2), ...C('warm', 3, 4)],
  roof: C('grey', 0, 1, 2),
  tank: [...C('warm', 0, 1, 2), ...C('grey', 1)],
  // the critters' own band (props page only; nothing in the set piece uses it): the horned daemons' sprite colours
  critter: [...C('red', 2, 3), ...C('warm', 2, 3, 5), ...C('magenta', 2, 4), ...C('grey', 0, 2)],
};
// no cool twins: in CGA they collapse onto blue and grey and turn every wall the same. The lit bands quiet toward warm in
// the game's S2 row, so the windows stay lamplight and don't go grey.
const WARM_S2 = new Set(['shop', 'shopDim', 'lamp', 'lampLo']);
const BANDS = [
  { name: 'sky', ramps: [R.sky], cool: false, s2To: '#202880' },
  ...Object.keys(R).filter((n) => n !== 'sky').map((n) => ({ name: n, ramps: [R[n]], cool: false, ...(WARM_S2.has(n) ? { s2To: '#c68b39', s2k: 0.2, s2s: 0.95 } : {}) })),
];
// ---- textures: one step of contrast at low frequency (Round 2: small palettes want calm surfaces) ------------------------
const TEX = {
  // brick: 0.45 m courses (a3d's), a dark mortar line per course, staggered heads, a soft patch now and then
  // (colour: orange brick, pale grey mortar, so the courses survive the CGA snap where light lands)
  brick: () => canvasTex(64, (x, y) => {
    const row = Math.floor(y / 8), u = fr((x + (row & 1 ? 8 : 0)) / 16);
    if (y % 8 === 7) return [176, 170, 160];
    const k = 1 + (hash2(Math.floor((x + (row & 1 ? 8 : 0)) / 16), row) - 0.5) * 0.06 + (tnoise(x / 16, y / 16, 4) - 0.5) * 0.08 - (u < 1 / 16 ? 0.12 : 0);
    return [184 * k, 98 * k, 44 * k];
  }, { colour: true }),
  // ashlar: big blocks, faint joints
  stone: () => canvasTex(64, (x, y) => (y % 16 === 15 || (x + (Math.floor(y / 16) & 1 ? 16 : 0)) % 32 === 31 ? 0.84 : 0.95 + (tnoise(x / 16, y / 16, 4) - 0.5) * 0.08)),
  // asphalt: slow patches, a darker patched trench, a few cracks
  street: () => canvasTex(64, (x, y) => {
    // sealed tar seams: a transverse joint, a patched trench edge, one wandering crack; the rest only slow patches
    if (y === 0 || x === 18 || x === 27 || (Math.abs(fr((x + y * 0.4 + Math.sin(y * 0.2) * 3) / 64) - 0.5) < 0.012 && y > 20)) return 0.62;
    return 0.95 + (tnoise(x / 14, y / 14, 64 / 14) - 0.5) * 0.08;
  }),
  // flagstones 1.5 m with dark joints
  walk: () => canvasTex(32, (x, y) => (x % 16 === 0 || y % 16 === 0 ? 0.6 : 0.95 + (hash2(x >> 4, y >> 4) - 0.5) * 0.08)),
  // plate girder: vertical stiffeners every 1.5 m (u along the girder)
  girder: () => canvasTex(32, (x, y) => (x % 16 < 2 ? 0.8 : 0.95) - (y < 2 || y > 29 ? 0.08 : 0)),
  // the spire's piers and window strips, art-deco: v up, u across (2 m a repeat); some strip panes lit (a glow texture,
  // black elsewhere, picks them out)
  piers: () => canvasTex(64, (x, y) => ((x >>= 1, y >>= 1), x % 16 < 6 ? 0.98 : y % 8 < 2 ? 0.86 : 0.55)),
  piersGlow: () => canvasTex(64, (x, y) => ((x >>= 1, y >>= 1), x % 16 >= 7 && x % 16 < 15 && y % 8 >= 3 && hash2(x >> 4, (y >> 3) + 17) > 0.62 ? [190, 140, 66] : [0, 0, 0]), { colour: true }),
  // far blocks at night: dark walls, a window grid about half lit (the same texture drives the glow, so only panes shine)
  far: () => canvasTex(32, (x, y) => (x % 8 < 3 && y % 8 < 4 ? (hash2(x >> 3, (y >> 3) + 11) > 0.45 ? [222, 176, 92] : [22, 30, 58]) : [16, 20, 40]), { colour: true }),
  // a lit shop seen through its glass (box faces map 0..1): a bright ceiling band, shelves as darker lines, two dark
  // silhouettes of displays low down, warm all over
  shopIn: () => canvasTex(32, (x, y) => {
    const k = y < 5 ? 1.0 : y % 7 === 0 ? 0.55 : (y > 20 && ((x > 4 && x < 11) || (x > 19 && x < 27))) ? 0.5 : 0.82 + (hash2(x >> 2, y >> 2) - 0.5) * 0.08;
    return [236 * k, 190 * k, 110 * k];
  }, { colour: true }),
  // tank staves
  staves: () => canvasTex(16, (x, y) => (x % 4 === 0 ? 0.75 : 0.92) - (y % 8 === 0 ? 0.1 : 0)),
};
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(spWiden('cga16-muted', BANDS, R), { mode: 'cga16-muted' });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  const T = Object.fromEntries(Object.entries(TEX).map(([k, f]) => [k, f()]));
  // glow(band, hex, k): a lit material, its light its own (emissive), so it reads in the dark
  const glow = (band, hex, k, o = {}) => { const m = M(band, hex, { ...o, emissive: hex }); m.emissiveIntensity = k; return m; };
  const shopM = (band, k) => { const m = M(band, '#ffffff', { map: T.shopIn, flat: '#c68b39', emissive: '#ffffff' }); m.emissiveMap = T.shopIn; m.emissiveIntensity = k; return m; };
  MT = {
    street: M('street', '#b8b8c0', { map: T.street }), paint: M('street', '#c4c4c4', {}),
    walk: M('walk', '#a8a8ac', { map: T.walk }), kerb: M('walk', '#c8c8c8', {}),
    brick: M('brick', '#ffffff', { map: T.brick, flat: '#8a4a22' }), stone: M('stone', '#c2c2c6', { map: T.stone }),
    trimB: M('brick', '#c8c0b0', {}), trimS: M('stone', '#e0e0e0', {}),
    glass: M('glass', '#2a3a70', {}),
    // lit windows: bright lamplight, a dimmer amber (the lane's only kind), a cool television; three slow flickers
    lamp: glow('lamp', '#e8c068', 0.85), lampLo: glow('lampLo', '#b87a30', 0.6), tv: glow('tv', '#5ba7a9', 0.7),
    flick: [0, 1, 2].map(() => glow('lamp', '#e8c068', 0.85)),
    shop: shopM('shop', 0.95), shopDim: shopM('shopDim', 0.4),
    head: glow('lamp', '#f4e4a0', 1.0),
    sign: M('sign', '#1a1a20', {}), neonM: glow('neonM', '#d29ec5', 0.8), neonC: glow('neonC', '#93cecc', 0.8),
    awn: { awnR: M('awnR', '#b01818', { side: THREE.DoubleSide }), awnG: M('awnG', '#109a28', { side: THREE.DoubleSide }), awnB: M('awnB', '#2838c0', { side: THREE.DoubleSide }) },
    roof: M('roof', '#3a3a3a', {}),
    steel: M('steel', '#8a92a8', {}), girder: M('steel', '#8a92a8', { map: T.girder }), tie: M('steel', '#5a5e6a', {}),
    car: M('car', '#c02020', {}), carRoof: M('steel', '#7a7a80', {}),
    spire: M('spire', '#c8c8cc', { map: T.piers, emissive: '#ffffff' }), spirePlain: M('spire', '#d0d0d4', {}), crown: glow('crown', '#367e84', 0.55),
    beacon: glow('beacon', '#d6917a', 1.0),
    far: M('far', '#ffffff', { map: T.far, flat: '#1e2f60', emissive: '#ffffff' }), tank: M('tank', '#9a5a2a', { map: T.staves }), cone: M('roof', '#2a2a2a', {}),
    star: glow('sky', '#e1ded5', 1.0),
    // titles: gilt letters, window paint, street-sign enamel and its white, neon
    tGilt: glow('lamp', '#f0d890', 0.75), tPaint: M('sign', '#120c0a', {}),
    tEnamel: M('awnG', '#0c6a20', {}), tEnamelW: glow('stone', '#ffffff', 1.0), tEnamelL: glow('stone', '#ffffff', 2.5), tNeon: glow('neonC', '#a8f0ee', 1.0),
  };
  MT.spire.emissiveMap = T.piersGlow; MT.far.emissiveMap = T.far; MT.far.emissiveIntensity = 0.8;
  MT.star.fog = false;
  MT.street.polygonOffset = true; MT.street.polygonOffsetFactor = 1; MT.street.polygonOffsetUnits = 1;
  MT.paint.polygonOffset = true; MT.paint.polygonOffsetFactor = -2; MT.paint.polygonOffsetUnits = -2;
}
// a face of a lot, in its own frame: u along the face, y up, d out from it. Maps a local box to a scene box.
function faceFrame(L, which) {
  const out = -L.s; // the street face looks across the avenue
  if (which === 'street') return { len: L.len, at: (u0, u1, y0, y1, d0, d1) => [Math.min(L.xf + out * d0, L.xf + out * d1), Math.max(L.xf + out * d0, L.xf + out * d1), y0, y1, L.z0 + u0, L.z0 + u1] };
  // the front face (toward the camera, at z0), u running from the street corner away from the avenue
  return { len: 10, at: (u0, u1, y0, y1, d0, d1) => [Math.min(L.xf + L.s * u0, L.xf + L.s * u1), Math.max(L.xf + L.s * u0, L.xf + L.s * u1), y0, y1, L.z0 - d1, L.z0 - d0] };
}
// screen x of a scene point under shot P (for keeping bright things out of the lane)
const sxOf = (P, X, Z) => P.vx + (P.f * (X - CAMX)) / Z;
function buildLot(G, I, L, P) {
  const wm = L.brick ? MT.brick : MT.stone, trim = L.brick ? I.trimB : I.trimS;
  const lower = Math.min(L.top, 24 + EYE), mats = [wm, wm, MT.roof, MT.roof, wm, wm];
  const lo = L.s < 0 ? -26 : L.xf, hi = L.s < 0 ? L.xf : 26;
  const b1 = box(lo, hi, 0, lower, L.z0, L.z1, wm, { uv: [3.6, 3.6] }); b1.material = mats; G.add(b1);
  const tiers = [{ y0: 0, y1: lower, inset: 0, zin: 0 }];
  if (L.top > 24 + EYE) {
    const xf2 = L.xf + L.s * 2.5, lo2 = L.s < 0 ? -26 : xf2, hi2 = L.s < 0 ? xf2 : 26;
    const b2 = box(lo2, hi2, lower, L.top, L.z0 + 0.8, L.z1 - 0.8, wm, { uv: [3.6, 3.6] }); b2.material = mats; G.add(b2);
    tiers.push({ y0: lower, y1: L.top, inset: 2.5, zin: 0.8 });
  }
  tiers.forEach((tr, ti) => {
    const sub = { ...L, xf: L.xf + L.s * tr.inset, z0: L.z0 + tr.zin, len: L.len - 2 * tr.zin };
    for (const which of ['street', 'front']) {
      const F = faceFrame(sub, which), A = (I2, ...a) => I2.add(...F.at(...a));
      const len = which === "street" ? sub.len : 10;
      // the cornice and coping at the top of the tier, a sill course over the shop floor
      A(trim, which === 'front' ? -0.45 : -0.45, len + 0.45, tr.y1 - 0.75, tr.y1 - 0.25, 0, 0.45);
      A(trim, which === 'front' ? -0.1 : -0.1, len + 0.1, tr.y1 - 0.25, tr.y1, 0, 0.12);
      let yStart = tr.y0 + 0.6;
      if (ti === 0) {
        yStart = 5.4;
        A(trim, 0, len, 5.0, 5.3, 0, 0.25);
        // the shop floor: piers every 5 m, glass, a stall riser, a fascia sign, an awning on some bays
        const nb = Math.max(1, Math.round(len / 5)), bw = len / nb;
        for (let b = 0; b < nb; b++) {
          const u0 = b * bw, u1 = u0 + bw, mid = (u0 + u1) / 2;
          const [x0, x1, , , z0, z1] = F.at(mid, mid, 0, 0, 0, 0), sx = sxOf(P, (x0 + x1) / 2, (z0 + z1) / 2);
          const lane = sx >= 112 && sx <= 188, hs = hash2(L.k * 11 + b, L.s + (which === 'front' ? 70 : 60));
          A(trim, u0, u0 + 0.5, 0, 5.0, 0, 0.16);
          // most shops are open and lit (dimmer in the lane, so it stays calm); a few are shut
          A(hs < 0.18 ? I.glass : lane ? I.shopDim : I.shop, u0 + 0.6, u1 - 0.1, 0.55, 3.4, 0, 0.03);
          A(trim, u0 + 0.5, u1, 0, 0.55, 0, 0.08);
          // fascia signs: dark boards, some lit in neon away from the lane
          A(!lane && hs > 0.62 ? (hs > 0.81 ? I.neonC : I.neonM) : I.sign, u0 + 0.5, u1, 3.6, 4.5, 0, 0.1);
          const aw = which === 'street' && hash2(L.k * 7 + b, L.s + 40) > 0.45 && (sx < 112 || sx > 188);
          if (aw) {
            const kind = ['awnR', 'awnG', 'awnB'][Math.floor(hash2(L.k + b * 3, L.s + 50) * 3)];
            const p = (u, y, d) => { const q = F.at(u, u, y, y, d, d); return [q[0], y, q[4]]; };
            G.add(poly([p(u0 + 0.6, 3.55, 0.05), p(u1 - 0.1, 3.55, 0.05), p(u1 - 0.1, 2.85, 1.5), p(u0 + 0.6, 2.85, 1.5)], MT.awn[kind], { uv: [1, 1] }));
            G.add(poly([p(u0 + 0.6, 2.85, 1.5), p(u1 - 0.1, 2.85, 1.5), p(u1 - 0.1, 2.55, 1.5), p(u0 + 0.6, 2.55, 1.5)], MT.awn[kind], { uv: [1, 1] }));
          }
        }
      }
      // upper floors: windows on a 2.6 m bay and 3.6 m floor grid, with sills and lintels that cast shadows
      const nw = Math.max(1, Math.floor((len - 0.6) / 2.6)), pad = (len - nw * 2.6) / 2;
      for (let yb = yStart; yb + 3.0 <= tr.y1 - 0.9; yb += 3.6) for (let j = 0; j < nw; j++) {
        const u = pad + j * 2.6 + 0.65;
        const [x0, x1, , , z0, z1] = F.at(u + 0.65, u + 0.65, 0, 0, 0, 0), sx = sxOf(P, (x0 + x1) / 2, (z0 + z1) / 2);
        // about two in three windows lit: lamplight, amber, now and then a television, a few flickering slowly; the
        // lane's lit windows are all the dim amber and none flicker
        const r = hash2(Math.floor(u / 2.6) + L.k * 31 + (which === 'front' ? 7 : 0), Math.floor(yb / 3.6) + L.s * 13), lane = sx >= 112 && sx <= 188;
        const pane = r < 0.34 ? I.glass : lane ? I.lampLo : r < 0.64 ? I.lamp : r < 0.88 ? I.lampLo : r < 0.94 ? I.tv : I.flick[Math.floor(hash2(r * 1e4, 5) * 3)];
        A(pane, u, u + 1.3, yb + 0.7, yb + 2.6, 0, 0.02);
        A(trim, u - 0.15, u + 1.45, yb + 0.55, yb + 0.7, 0, 0.14);
        A(trim, u - 0.1, u + 1.4, yb + 2.6, yb + 2.8, 0, 0.08);
      }
    }
  });
  // wooden water tanks on some low roofs (the base's U8)
  if (L.s > 0 && hash2(L.k, 31) > 0.35) {
    const tx = L.xf + 3.5 + hash2(L.k, 32) * 4, tz = (L.z0 + L.z1) / 2, y0 = L.top;
    for (const [dx, dz] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) G.add(box(tx + dx - 0.1, tx + dx + 0.1, y0, y0 + 2, tz + dz - 0.1, tz + dz + 0.1, MT.steel));
    const tg = new THREE.CylinderGeometry(1.4, 1.4, 2.6, 14); K.worldUV(tg, 1.5, 1.5);
    const t = K.shadowed(new THREE.Mesh(tg, MT.tank)); t.position.copy(V(tx, y0 + 3.3, tz)); G.add(t);
    const c = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(1.55, 0.9, 14), MT.cone)); c.position.copy(V(tx, y0 + 5.05, tz)); G.add(c);
  }
}
// the El (a3d's numbers): columns every 9 m, bent caps, two plate girders and an open deck of ties you can see through
function buildEl(G, I) {
  for (let k = -1; k < 12; k++) {
    const z = 8 + k * 9;
    for (const x of [5.5, 8.2]) G.add(box(x, x + 0.6, 0, 6.4, z, z + 0.6, MT.steel));
    G.add(box(5.3, 8.9, 6.4, 7.0, z - 0.1, z + 0.8, MT.steel));
  }
  for (const [x0, x1] of [[5.3, 5.5], [8.7, 8.9]]) G.add(box(x0, x1, 6.4, 7.5, -8, 112, MT.girder, { uv: [3, 1.1] }));
  for (const [x0, x1] of [[6.2, 6.45], [7.75, 8.0]]) G.add(box(x0, x1, 6.7, 7.0, -8, 112, MT.steel));
  for (let z = -7.8; z < 111.8; z += 1.0) I.tie.add(5.5, 8.7, 7.0, 7.18, z, z + 0.4);
  for (const x of [6.3, 7.85]) G.add(box(x - 0.05, x + 0.05, 7.18, 7.32, -8, 112, MT.steel));
}
// the train: two red cars rolling away along the deck (a 30 s loop; a3d's was 60 s)
function buildTrain(G, anim) {
  const T = new THREE.Group(); G.add(T); const len = 12;
  for (let c = 0; c < 2; c++) {
    const z = c * (len + 0.7);
    T.add(box(5.9, 8.3, 7.7, 10.1, z, z + len, MT.car));
    T.add(box(5.95, 8.25, 10.1, 10.4, z + 0.2, z + len - 0.2, MT.carRoof));
    T.add(box(6.0, 8.2, 7.32, 7.7, z + 0.8, z + 2.6, MT.tie)); T.add(box(6.0, 8.2, 7.32, 7.7, z + len - 2.6, z + len - 0.8, MT.tie));
    for (let w = z + 1.0; w < z + len - 1.2; w += 1.8) T.add(box(5.86, 5.9, 8.8, 9.6, w, w + 1.1, MT.lamp));
  }
  anim.push((t) => { T.position.z = -(18 + 70 * fr(t / 30)); }); // owner, round 9: a bit faster (was a 60 s loop)
}
// the PID 1 spire at the end of the avenue (a3d's tiers), far blocks behind it
function buildSpire(G) {
  const tiers = [[6, 0, 27.7], [4.2, 27.7, 45.7], [3, 45.7, 61.7], [1.8, 61.7, 71.7]];
  for (const [r, y0, y1] of tiers) {
    G.add(box(-r, r, y0, y1, SPZ - r, SPZ + r, MT.spire, { uv: [4, 4] }));
    G.add(box(-r - 0.3, r + 0.3, y1 - 0.6, y1, SPZ - r - 0.3, SPZ + r + 0.3, MT.spirePlain));
  }
  G.add(box(-1.3, 1.3, 71.7, 79.7, SPZ - 1.3, SPZ + 1.3, MT.crown));
  const cap = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(1.84, 3, 4), MT.crown)); cap.rotation.y = Math.PI / 4; cap.position.copy(V(0, 81.2, SPZ)); G.add(cap);
  G.add(box(-0.2, 0.2, 82.7, 91.7, SPZ - 0.15, SPZ + 0.15, MT.steel));
  G.add(box(-0.45, 0.45, 91.7, 92.6, SPZ - 0.45, SPZ + 0.45, MT.beacon)); // the aircraft light, blinking slowly
  for (let k = 0; k < 14; k++) {
    const z = 128 + hash2(k, 3) * 40, xx = -55 + k * 8.5 + hash2(k, 9) * 4, hh = 20 + hash2(k, 5) * 48;
    if (Math.abs(xx) < 9) continue;
    G.add(box(xx, xx + 8, 0, hh + EYE, z, z + 10, MT.far, { uv: [3, 3] }));
  }
}
// street lamps: a post on each kerb, an arm out over the street, a lit head and a short-range warm light that pools on the
// street and pavement (no shadow: cheap). Left posts sit between the left shopfronts, right ones between the El's bents.
const LAMPS = [...[1.5, 24, 42, 60, 78, 96].map((z) => ({ x: -8.55, arm: 1.1, z })), ...[12.5, 30.5, 48.5, 66.5, 84.5].map((z) => ({ x: 8.95, arm: -1.25, z }))];
function buildLamps(G) {
  for (const L of LAMPS) {
    const hx = L.x + L.arm;
    G.add(box(L.x - 0.09, L.x + 0.09, 0.15, 5.0, L.z - 0.09, L.z + 0.09, MT.steel));
    G.add(box(Math.min(L.x, hx) - 0.05, Math.max(L.x, hx) + 0.05, 4.9, 5.0, L.z - 0.05, L.z + 0.05, MT.steel));
    G.add(box(hx - 0.28, hx + 0.28, 4.62, 4.9, L.z - 0.2, L.z + 0.2, MT.head));
    const lt = new THREE.PointLight(0xffb868, 60, 15, 2); lt.position.copy(V(hx, 4.4, L.z)); G.add(lt);
  }
}
// stars: a sprinkle of 1–2 px points on the dome, none in the lane
function buildStars(G, P) {
  const S = boxes(MT.star);
  for (let k = 0; k < 70; k++) {
    const az = (hash2(k, 91) - 0.5) * 1.6, el = 0.12 + hash2(k, 92) * 0.55, D = 260, s = hash2(k, 93) > 0.85 ? 2.8 : 1.9;
    const x = CAMX + D * Math.sin(az) * Math.cos(el), y = EYE + D * Math.sin(el), z = D * Math.cos(az) * Math.cos(el);
    const sx = sxOf(P, x, z); if (sx >= 112 && sx <= 188) continue;
    S.add(x - s / 2, x + s / 2, y - s / 2, y + s / 2, z - s / 2, z + s / 2);
  }
  const m = S.build(); m.castShadow = m.receiveShadow = false; G.add(m);
}
// ---- titles (round 15): the layer's name built into the corner building, each variant its own group ----------------------
// Letters are hand-drawn 5 × 7 pixel glyphs laid as small boxes, one box per glyph pixel, sized so a glyph pixel is one game
// pixel in the picked shot (shot 0's numbers, so the letters stay put in the other shots). The corner building's front (z 7)
// faces the camera; everything sits on it or in front of it, left of the cursor lane.
const GLYPHS = {
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  C: ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'],
  // round 17, letter case: a lowercase drawn to match, x-height five rows from the third (p folds its tail into the cell,
  // as small pixel faces do), so every case of the name sets in the same hand-drawn letters
  o: ['.....', '.....', '.###.', '#...#', '#...#', '#...#', '.###.'],
  s: ['.....', '.....', '.####', '#....', '.###.', '....#', '####.'],
  u: ['.....', '.....', '#...#', '#...#', '#...#', '#..##', '.##.#'],
  e: ['.....', '.....', '.###.', '#...#', '#####', '#....', '.###.'],
  r: ['.....', '.....', '#.##.', '##..#', '#....', '#....', '#....'],
  p: ['.....', '.....', '####.', '#...#', '####.', '#....', '#....'],
  a: ['.....', '.....', '.###.', '....#', '.####', '#...#', '.####'],
  c: ['.....', '.....', '.###.', '#....', '#....', '#....', '.###.'],
};
// the name in the owner's chosen case; the variants were designed in capitals (round 15)
const NAME = 'OS userspace';
const T0 = { vx: 215, vy: 98, f: 130 };
// screen column / row of the picked shot → scene x / y on a plane facing the camera at depth Z
const pxX = (c, Z) => CAMX + ((c - T0.vx) * Z) / T0.f, pxY = (r, Z) => EYE - ((r - T0.vy) * Z) / T0.f;
// bold (round 17): every glyph pixel also inks the one to its right, so stems are two pixels like the doubled rows and
// the letters read as even strokes rather than thin, tall ones
function textWidth(text, { gap = 1, sp = 3, bold = false } = {}) {
  let w = 0; [...text].forEach((ch, i) => { w += (i ? gap : 0) + (ch === ' ' ? sp : bold ? 6 : 5); }); return w;
}
// lay text as boxes: top-left at screen (c0, r0), h rows tall (7 glyph rows stretched), front face at depth Z, d deep
function stamp(B, text, c0, r0, h, Z, d, { gap = 1, sp = 3, bold = false } = {}) {
  let c = c0;
  for (const ch of text) {
    if (ch === ' ') { c += sp + gap; continue; }
    const g = GLYPHS[ch]; if (!g) throw new Error(`userspace titles: no glyph for ${ch}`);
    for (let r = 0; r < h; r++) {
      const row = g[Math.floor((r * 7) / h)];
      for (let x = 0; x < (bold ? 6 : 5); x++) if (row[x] === '#' || (bold && row[x - 1] === '#')) B.add(pxX(c + x, Z), pxX(c + x + 1, Z), pxY(r0 + r + 1, Z), pxY(r0 + r, Z), Z, Z + d);
    }
    c += (bold ? 6 : 5) + gap;
  }
  return c - gap - c0;
}
function buildTitles(G) {
  const groups = {}, TITLE = TK.cased('userspace', NAME, 'upper'), sp = TITLE.indexOf(' '), w = textWidth(TITLE);
  const grp = (id) => { const g = new THREE.Group(); G.add(g); groups[id] = g; return g; };
  const lay = (g, m, ...a) => { const B = boxes(m); stamp(B, ...a); g.add(B.build()); };
  // T1: gilt letters on a black fascia board over the corner shop, two gooseneck lamps above it
  {
    const g = grp('T1'), Zb = 6.84, c0 = Math.round(41 - w / 2);
    g.add(box(-14.3, -9.62, 3.6, 4.5, Zb, 6.9, MT.sign));
    lay(g, MT.tGilt, TITLE, c0, 47, 14, Zb - 0.03, 0.03);
    for (const x of [-12.9, -10.6]) {
      g.add(box(x - 0.03, x + 0.03, 4.5, 4.95, 6.92, 6.98, MT.steel));
      g.add(box(x - 0.03, x + 0.03, 4.89, 4.95, 6.55, 6.92, MT.steel));
      g.add(box(x - 0.12, x + 0.12, 4.78, 4.9, 6.45, 6.62, MT.head));
    }
  }
  // T2: dark letters painted on the corner shop's lit window, "OS" small over the rest
  {
    const g = grp('T2'), Z = 6.95, small = TITLE.slice(0, sp), big = TITLE.slice(sp + 1), wb = textWidth(big, { gap: 2 }), ws = textWidth(small, { gap: 2 });
    lay(g, MT.tPaint, small, Math.round(40 - ws / 2), 72, 7, Z, 0.02, { gap: 2 });
    lay(g, MT.tPaint, big, Math.round(40 - wb / 2), 83, 14, Z, 0.02, { gap: 2 });
    const B = boxes(MT.tPaint); B.add(pxX(Math.round(40 - wb / 2), Z), pxX(Math.round(40 + wb / 2), Z), pxY(100, Z), pxY(99, Z), Z, Z + 0.02); g.add(B.build());
  }
  // T3: an enamel street sign, white on green, on a post at the near kerb
  {
    const g = grp('T3'), Z = 3.73, xp = -8.6, zp = 3.82, c0 = Math.ceil(T0.vx + (T0.f * (xp + 0.05 - CAMX)) / zp) + 4;
    const wb = textWidth(TITLE, { bold: true });
    g.add(box(xp - 0.05, xp + 0.05, 0.15, 3.35, zp - 0.05, zp + 0.05, MT.steel));
    g.add(box(xp - 0.08, xp + 0.08, 3.35, 3.45, zp - 0.08, zp + 0.08, MT.steel));
    const x1 = pxX(c0 + wb + 4, Z);
    g.add(box(xp + 0.05, x1, pxY(67, Z + 0.02), pxY(48, Z + 0.02), Z + 0.02, Z + 0.06, MT.tEnamel));
    g.add(box(xp + 0.05, x1, pxY(68, Z + 0.06), pxY(47, Z + 0.06), Z + 0.06, Z + 0.07, MT.tEnamelW)); // the enamel's white rim, seen as a 1 px border
    lay(g, MT.tEnamelL, TITLE, c0, 50, 14, Z, 0.02, { bold: true }); // round 17: bold, lit harder, on the brightest white
  }
  // T4: neon tubes on a dark raceway on the wall above the shop sign
  {
    // (out on brackets in front of the sill course, which would hide the tubes' feet from the low eye)
    const g = grp('T4'), Z = 6.6, c0 = Math.round(41 - w / 2), y = pxY(24, 6.65);
    g.add(box(pxX(c0 - 1, 6.63), pxX(c0 + w + 1, 6.63), y - 0.05, y + 0.05, 6.63, 6.7, MT.sign));
    for (const k of [0.15, 0.5, 0.85]) { const x = pxX(c0 + w * k, 6.7); g.add(box(x - 0.04, x + 0.04, y - 0.04, y + 0.04, 6.7, 7.0, MT.steel)); }
    lay(g, MT.tNeon, TITLE, c0, 17, 13, Z, 0.03);
  }
  return groups;
}
// one world per shot; a change of letter case rebuilds them
const worlds = new Map();
TK.onCase('userspace', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  const I = Object.fromEntries(['glass', 'lamp', 'lampLo', 'tv', 'shop', 'shopDim', 'sign', 'neonM', 'neonC', 'trimB', 'trimS', 'tie'].map((k) => [k, boxes(MT[k])]));
  I.flick = MT.flick.map((m) => boxes(m));
  G.add(poly([[-80, 0, -5], [80, 0, -5], [80, 0, 260], [-80, 0, 260]], MT.street, { uv: [6.4, 6.4], face: [0, 1, 0] }));
  for (const s of [-1, 1]) {
    G.add(box(s < 0 ? -30 : 8.1, s < 0 ? -8.1 : 30, 0, 0.15, -5, 120, MT.walk, { uv: [3, 3] }));
    G.add(box(s < 0 ? -8.3 : 8.0, s < 0 ? -8.0 : 8.3, 0, 0.16, -5, 120, MT.kerb));
  }
  for (let z = 2; z < 110; z += 7) G.add(poly([[-0.55, 0.01, z], [-0.4, 0.01, z], [-0.4, 0.01, z + 3], [-0.55, 0.01, z + 3]], MT.paint, { uv: [1, 1], face: [0, 1, 0] }));
  for (const L of LOTS) buildLot(G, I, L, P);
  buildEl(G, I); buildTrain(G, anim); buildSpire(G);
  buildLamps(G); buildStars(G, P);
  const titles = buildTitles(G);
  anim.push(() => { // the page switches the title without a rebuild: read it every frame
    const cur = window.SP_TITLE?.['userspace'] ?? 'T3';
    if (!(cur in titles)) throw new Error(`userspace titles: no variant ${cur}`);
    for (const [k, g] of Object.entries(titles)) g.visible = k === cur;
  });
  for (const b of Object.values(I).flat()) G.add(b.build());
  // nightfall: a deep blue sky going violet at the horizon, a few dark clouds
  const sky = K.skyDome(scene, { top: '#0f1836', mid: '#1e2f60', horizon: '#3c2a5a', cloud: '#2a3466', cloudShade: '#161c3c', cover: 0.7 });
  anim.push((t) => { sky.t = t; });
  // a weak moon from the old sun's side keeps the forms; the city's own lights do the rest
  K.sun(scene, { toSun: TO_SUN, colour: 0x8898d0, intensity: 0.9, centre: [0, 8, 48], size: 62, depth: 320, mapSize: 2048, /* was 4096: a 97 ms tick in the scroll test, round 10 */ bias: -0.0005, normalBias: 0.04 });
  scene.add(new THREE.HemisphereLight(0x34447c, 0x4a3420, 1.1));
  scene.fog = new THREE.Fog(0x1a2048, 90, 340);
  // the slow flickers (three phases, 7–11 s) and the beacon's blink (4 s), all outside the lane
  anim.push((t) => {
    MT.flick.forEach((m, i) => { m.emissiveIntensity = 0.5 + 0.35 * Math.cos((2 * Math.PI * t) / (7 + 2 * i) + i * 2.1); });
    MT.beacon.emissiveIntensity = fr(t / 4) < 0.5 ? 1.0 : 0.25;
  });
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: EYE, ex: CAMX, near: 0.3, far: 600 });
  const w = { scene, cam, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
const shot = (P) => ({ vx: 215, vy: 98, f: 130, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p);
  w.update(fl.motion === false ? 0 : t);
  if (window.SP_MODE === 'props') P3.furnish('userspace/a3t', w.scene, w.cam, fl.motion === false ? 0 : t, { K, PAL, R });
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.06, grain: 0.02, edge: 0.45, crease: 0.15, ao: 0.38 });
}
SCENES['userspace/a3t'] = {
  name: 'The city: textured (three.js)',
  title: 'Userspace: the city, in depth (three.js)',
  card: 'NEW (three.js): the same avenue as A3D, rebuilt as real 3D in three.js: two rows of brick and stone fronts with real windows, sills, lintels, cornices, shopfront piers and a few awnings, the El on its iron bents with an open deck of ties, a red train rolling along it, and the PID 1 spire at the end. Nightfall (relit 2026-12-21: lights in the windows, the sky kept dark): a deep blue sky with a few stars, and the city lit from within: about two windows in three glow (lamplight, amber, a television; a few fade slowly in and out), the shops are open and lit, some fascias glow in neon, street lamps on both kerbs pool warm light on the street, the train’s windows are lit and the spire’s strips glow under a blinking aircraft light. A weak moon keeps the forms. The cursor lane stays calm: its windows and shops take a dimmer amber and nothing there flickers. Calm brick, stone and asphalt textures dither in muted CGA. The train crawls away and clouds drift. Titles added (round 15, titles): the layer’s name on the corner building or in front of it, in four variants; the recommended one is shown by default. Round 17, titles: the street sign\u2019s letters are bolder and brighter, and the name follows the chosen letter case (a lowercase was drawn to match the sign\u2019s letters).',
  layer: 'userspace',
  titleCase: true,
  mode: 'cga16-muted',
  titles: [
    { id: 'T1', name: 'The corner shop’s sign', how: 'Gilt letters on a black fascia board over the corner shop, lit by two gooseneck lamps, like an old shopfront nameboard; it covers that shop’s pink neon fascia.' },
    { id: 'T2', name: 'Painted on the shop window', how: 'Dark sign-writer’s letters on the corner shop’s lit window, a small OS over the rest and a rule under it, like lettering painted on plate glass.' },
    { id: 'T3', name: 'Street sign at the corner', how: 'Round 17: a green enamel street sign on a post at the near kerb, like a New York street-name blade, hung in front of the corner shop; its white letters are now bolder and lit brighter so they read more easily, with a white rim.', rec: true,
      why: 'It names the avenue itself, so the layer reads as the place you are standing in, and white on green is the clearest contrast in the scene.' },
    { id: 'T4', name: 'Neon over the shop', how: 'Cyan neon tubes on a dark raceway, on brackets out from the brick above the corner shop’s sign, like a bar’s neon on a wall.' },
  ],
  ramps: (({ critter, ...set }) => set)(R), // without the critters' band: the graded passes re-snap to every colour listed here
  s2: { default: S2_DIM },
  takes: [
    { id: 'UT1', name: 'The avenue runs to one landmark', area: 'form', refs: ['r5', 'r4', 'r8'],
      seen: 'Seventh Avenue and the Times Building views end the avenue on one tower, the rows converging on it.',
      rule: 'Two rows of fronts with setbacks lead to the spire at the vanishing point.',
      apply: 'A3D’s lots as meshes on both sides, setback tiers on the tall left row, the spire’s tiers, crown and needle at 112 m.' },
    { id: 'UT2', name: 'The El is a bridge you can see through', area: 'form', refs: ['r1', 'r6', 'r9'],
      seen: 'Church Street El and the Union Loop: a deck on iron bents over the street; the street below is barred with the shadow of its ties.',
      rule: 'Columns, bent caps, plate girders and an open deck of ties; the bents shrink down the street.',
      apply: 'Bents every 9 m, two riveted plate girders, ties every 0.55 m with gaps between, two rails, a two-car train on top.' },
    { id: 'UT3', name: 'The city is lit from within', area: 'light', refs: ['r1', 'r5', 'r13'],
      seen: 'The avenue pictures are full of windows and shopfronts; at night those are what light a street (owner, 2026-12-21: lights in the windows, the sky kept dark).',
      rule: 'A dark sky; the light comes from windows, shops, signs and street lamps, each pooling only where it reaches; a weak moon keeps the forms.',
      apply: 'Emissive panes, shop interiors and neon fascias; a short-range point light under each lamp head; a dim moon with a shadow map; a deep blue sky dome with stars.' },
    { id: 'UT4', name: 'Facades are windows, sills and cornices', area: 'texture', refs: ['r11', 'r3', 'r2'],
      seen: 'Facade 021 A and Meryon’s etching are rhythms of windows, bands and cornices.',
      rule: 'Every front carries its grid of windows with sills and lintels that cast small shadows, a cornice, and a shop floor of piers, glass and signs; brick shows its courses.',
      apply: 'Instanced glass, sills and lintels on a 2.6 × 3.6 m grid; calm brick, ashlar, asphalt and flagstone textures of one step.' },
    { id: 'UT5', name: 'Brick orange, shade in its own hue', area: 'palette', refs: ['r10', 'r5'],
      seen: 'The skyline background and Seventh Avenue: warm brick, blue shadow.',
      rule: 'Lamplight on brick lands on orange, the dark on the material’s own darker step (brick brown, stone and street grey), unlit panes night blue, lit ones warm.',
      apply: 'Each material dithers in its own muted CGA ramp, no cool twins; awnings are few and kept out of the lane.' },
    { id: 'UT6', name: 'The train crawls away', area: 'motion', refs: ['r6', 'r12'],
      seen: 'The El train crossing is the place’s motion.',
      rule: 'One slow machine; clouds drift behind it, a few windows fade slowly, away from the lane.',
      apply: 'Two red cars with lit windows run along the deck in a 60 s loop; keepOut covers the deck. Three window groups fade over 7–11 s and the spire’s light blinks every 4 s, all outside the lane.' },
  ],
  thumbs: [
    { label: 'down the avenue: the El on the right, the spire ahead', vx: 215, vy: 98, f: 130 },
    { label: 'wider: more of the left row', vx: 220, vy: 94, f: 112 },
    { label: 'telephoto: the spire close', vx: 212, vy: 104, f: 170 },
    { label: 'low: the street at the eye', vx: 216, vy: 110, f: 140 },
  ],
  pick: 0,
  pickWhy: 'Same as A3D, so the two renderers can be compared shot for shot.',
  landed: {
    UT1: 'yes: the rows narrow to the spire right of the lane, with far blocks behind it.',
    UT2: 'yes: the bents shrink down the right side under the girders, the train on top.',
    UT3: 'yes: a dark starry sky over many lit windows and shops; lamp pools mark the near street and run down both kerbs, under the El too; judged from the shots.',
    UT4: 'partly: windows, sills, cornices and shop piers read on the near fronts; brick courses fade to flat orange past the middle distance.',
    UT5: 'partly: lamplit brick is orange, the dark brown and grey, lit panes warm; the near street’s pool goes brownish; judged from the shots.',
    UT6: 'yes: the train crawls along the El with lit windows; clouds drift; a few windows fade slowly.',
  },
  // the engine path draws nothing (render) and the three.js frame is written in postSnap, honouring the pass flags
  render(F, fl, P) {
    const p = shot(P), sx = (X, Z) => p.vx + (p.f * (X - CAMX)) / Z, sy = (y, Z) => p.vy + (p.f * (EYE - y)) / Z;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const a of [5.9, 8.3]) for (const b of [7.2, 10.4]) for (const c of [18, 18 + 70 + 24.7]) { x0 = Math.min(x0, sx(a, c)); x1 = Math.max(x1, sx(a, c)); y0 = Math.min(y0, sy(b, c)); y1 = Math.max(y1, sy(b, c)); }
    x0 = Math.max(0, Math.floor(x0) - 2); y0 = Math.max(0, Math.floor(y0) - 2); x1 = Math.min(W, Math.ceil(x1) + 2); y1 = Math.min(H, Math.ceil(y1) + 2);
    const pts = LAMPS.filter((L) => L.z < 30).map((L) => ({ x: Math.round(sx(L.x + L.arm, L.z)), y: Math.round(sy(4.4, L.z)), z: 20, i: 0.9, r: 90, warm: true }));
    return { L: { amb: 0.22, key: { dir: [-0.68, -0.56, 0.47], i: 0.25 }, points: pts, haze: { pos: 0.62, amt: 0.3 } }, notes: [], keepOut: [{ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }] };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
