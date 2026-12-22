// Landauer, version C in depth: the hole at the bottom of everything. LIGHT PLAN: no sun and no lamp down here; the one
// light is the hole's own accretion disk (the game's idle hole, render/black-hole.ts: shadow R, disk 1.35R to 3.7R seen
// at tilt 0.5, turning slowly, inner faster). Brightest: the inner disk's left side and the thin photon ring at the left
// of the shadow (the game's -cos a beaming), outside the cursor lane; the lane holds the shadow, the darkest value on
// screen. The anchor chain from the ship far above is lit from below by the disk, rims toward it, tops black; the
// trench lip in the near corners catches a grazing rim of disk light and falls into black away from it. Cool only
// (abyss): K0 black water and shadow, K1 the far disk and the faint light from far above, K2 the disk, K3 its hot inner
// edge, the photon ring and the lone bit. In the game (rule S2) the disk dims by 0.9 and keeps its cyan; the shadow stays black.
// A bent-ray caster: every pixel's ray is integrated through the hole's gravity (Schwarzschild photon orbits, units of
// the horizon radius), so the disk's far side lifts over the shadow and its underside shows beneath it by geometry, not
// by drawing; the hits are cached per shot and each frame only turns the disk's pattern (Kepler: r^-1.5).
{
const K0 = '#03040a', K1 = '#101c40', K2 = '#4ca8d6', K3 = '#e6f8ff';
// the disk's own heat (abyss-hot, palettes.js; the game's finale ramp): white-gold inside, orange, red, dark red at the rim
const H0 = '#fff0c8', H1 = '#ffc260', H2 = '#f2922a', H3 = '#dc5a1a', H4 = '#a82a12', H5 = '#6a1410', H6 = '#2e0c14';
const BC = 2.598;                 // critical impact parameter (photon capture), horizon radii: the shadow's radius
const RIN = 1.35 * BC, ROUT = 3.7 * BC; // the game's disk: 1.35R to 3.7R of the shadow radius R
const D = 40;                     // camera to hole, horizon radii
const SPIN = 0.35;                // the game's idleSpin, rad/s at the disk's inner edge
const NLINK = 140;                // most links of the chain (a long chain in the wide shot)
const NR = 96, NA = 720;          // the disk pattern table (radius × angle)
const ri = Math.round;
// periodic value noise (period p in y) so the disk pattern closes on itself
const pn = (x, y, p) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const m = (k) => ((k % p) + p) % p, h = (i, j) => hash2(i, m(j) + 311);
  const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
// the disk's matter: concentric bands, long thin arcs along the orbit, a hot inner rim and a ragged outer fade
const PAT = new Float32Array(NR * NA), PATF = new Float32Array(NR * NA);
for (let i = 0; i < NR; i++) {
  const u = (i + 0.5) / NR;
  const band = 0.62 + 0.38 * pn(u * 15, 0.5, 64) * (0.6 + 0.4 * pn(u * 41, 3.5, 64));
  for (let j = 0; j < NA; j++) {
    const a = j / NA, streak = pn(u * 46, a * 40, 40) * 0.7 + pn(u * 90, a * 22, 22) * 0.3;
    const rag = u > 0.6 ? clamp01(1 - (u - 0.6) / 0.4 - (pn(u * 8, a * 14, 14) - 0.5) * 0.7) : 1;
    PAT[i * NA + j] = clamp01(band * (0.35 + 0.95 * streak) * rag * clamp01(u / 0.03));
    PATF[i * NA + j] = clamp01(0.85 * rag * clamp01(u / 0.03)); // flat: the untextured passes
  }
}
// beaming: the side of the disk turning toward the camera is brighter. The matter moves toward falling a (see render), so
// the approaching side is where -cos(a) is largest, scaled by cos(tilt) (head-on, nobody is approaching: even light)
const dop = (a, ce = 1) => 0.7 + 0.3 * -Math.cos(a) * ce;
const heat = (r) => Math.pow(RIN / r, 1.25);
let cache = { key: null };
function frameOf(P) {
  const e = ((P.e ?? 30) * Math.PI) / 180, rl = ((P.roll ?? 0) * Math.PI) / 180, R = P.R ?? 31, cx = P.cx ?? 150, cy = P.cy ?? 96, f = (R * D) / BC;
  const cr = Math.cos(rl), sr = Math.sin(rl), tl = (v) => [-sr * v[1], cr * v[1], v[2]]; // the disk's plane turned about the view axis
  const X = [cr, sr, 0], N = tl([0, Math.cos(e), -Math.sin(e)]), FR = tl([0, -Math.sin(e), -Math.cos(e)]); // in-plane x; disk normal; in-plane toward us
  const proj = (q) => [cx + (q[0] / q[2]) * f, cy - (q[1] / q[2]) * f];
  const onDisk = (r, a, h = 0) => { const u = r * Math.cos(a), w = r * Math.sin(a); return [u * X[0] + w * FR[0] + h * N[0], u * X[1] + w * FR[1] + h * N[1], D + w * FR[2] + h * N[2]]; };
  return { e, ce: Math.cos(e), cr, sr, R, cx, cy, f, X, N, FR, proj, onDisk };
}
// the trench lip in the near corners (camera height above it HS, lip distance by world x)
const HS = 2.77;
const lipZ = (x) => 19 + 12 * (Math.min(1, Math.max(0, (Math.abs(x) - 2.2) / 5.5)) ** 1.4) + (fbm(x * 0.9 + 7, 2) - 0.5) * 2.6;
const siltH = (x, z) => 0.025 * Math.sin(z * 3.1 + x * 1.3 + fbm(x * 0.7, z * 0.7) * 5) + 0.12 * fbm(x * 1.6, z * 1.6);
function build(P) {
  const G = frameOf(P), { cx, cy, f, N } = G, NP = W * H;
  const c = {
    key: JSON.stringify(P), G, cap: new Uint8Array(NP), nh: new Uint8Array(NP), hr: new Float32Array(NP * 3), ha: new Float32Array(NP * 3), ho: new Uint8Array(NP * 3),
    bg: new Float32Array(NP), ring: new Float32Array(NP), shelf: new Uint8Array(NP), sI: new Float32Array(NP), sT: new Float32Array(NP),
  };
  const x = [0, 0, 0], v = [0, 0, 0];
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const i = py * W + px, dx = (px + 0.5 - cx) / f, dy = -(py + 0.5 - cy) / f, dl = Math.hypot(dx, dy, 1);
    // the trench lip first (near the camera, far from the hole: a straight ray)
    if (dy < 0) {
      const t = -HS / (dy / dl), wx = t * dx / dl, wz = t / dl;
      if (wz < lipZ(wx)) {
        c.shelf[i] = 1;
        // disk light on the silt: twelve points on the disk at r 5, beamed like the disk, falling off with distance
        const e1 = 0.02, hgt = siltH(wx, wz), nx = -(siltH(wx + e1, wz) - hgt) / e1, nz = -(siltH(wx, wz + e1) - hgt) / e1, nl = Math.hypot(nx, 1, nz);
        let L = 0;
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * TAU, q = G.onDisk(5, a), lx = q[0] - wx, ly = q[1] + HS, lz = q[2] - wz, ll = Math.hypot(lx, ly, lz);
          L += dop(a, G.ce) * Math.max(0, (nx * lx + ly + nz * lz) / (nl * ll)) / (ll * ll);
        }
        const edge = clamp01(1 - (lipZ(wx) - wz) / 2.2); // the lip itself catches the most
        c.sI[i] = L * 32 + edge * 0.22; c.sT[i] = hash2(Math.floor(wx * 6), Math.floor(wz * 6)) > 0.93 ? -0.12 : 0;
        continue;
      }
    }
    // the bent ray: x'' = -1.5 h² x / r^5 about the hole (horizon radius 1), from the camera at (0, 0, -D)
    x[0] = 0; x[1] = 0; x[2] = -D; v[0] = dx / dl; v[1] = dy / dl; v[2] = 1 / dl;
    const cxv = x[1] * v[2] - x[2] * v[1], cyv = x[2] * v[0] - x[0] * v[2], czv = x[0] * v[1] - x[1] * v[0], h2 = cxv * cxv + cyv * cyv + czv * czv;
    let r = D, s0 = x[0] * N[0] + x[1] * N[1] + x[2] * N[2], rmin = D, nh = 0, out = 0;
    const camTop = s0 > 0; // the camera's side of the disk, whichever way it is tilted
    for (let step = 0; step < 2400; step++) {
      const dt = Math.min(1.5, 0.05 * r), k = -1.5 * h2 / (r ** 5);
      v[0] += k * x[0] * dt * 0.5; v[1] += k * x[1] * dt * 0.5; v[2] += k * x[2] * dt * 0.5;
      const ox = x[0], oy = x[1], oz = x[2];
      x[0] += v[0] * dt; x[1] += v[1] * dt; x[2] += v[2] * dt;
      r = Math.hypot(x[0], x[1], x[2]);
      const k2 = -1.5 * h2 / (r ** 5);
      v[0] += k2 * x[0] * dt * 0.5; v[1] += k2 * x[1] * dt * 0.5; v[2] += k2 * x[2] * dt * 0.5;
      if (r < rmin) rmin = r;
      const s1 = x[0] * N[0] + x[1] * N[1] + x[2] * N[2];
      if ((s0 > 0) !== (s1 > 0) && nh < 3) {
        const u = s0 / (s0 - s1), hx = ox + (x[0] - ox) * u, hy = oy + (x[1] - oy) * u, hz = oz + (x[2] - oz) * u, hr = Math.hypot(hx, hy, hz);
        if (hr >= RIN && hr <= ROUT) {
          const a = Math.atan2(hx * G.FR[0] + hy * G.FR[1] + hz * G.FR[2], hx * G.X[0] + hy * G.X[1]);
          c.hr[i * 3 + nh] = hr; c.ha[i * 3 + nh] = a; c.ho[i * 3 + nh] = (s0 > 0) === camTop ? 0 : 1; nh++;
        }
      }
      s0 = s1;
      if (r < 1.0) { out = 1; break; }
      if (r > D * 1.3 && x[0] * v[0] + x[1] * v[1] + x[2] * v[2] > 0) { out = 2; break; }
    }
    c.nh[i] = nh; c.cap[i] = out === 1 ? 1 : 0;
    if (out !== 1) {
      const vl = Math.hypot(v[0], v[1], v[2]), vy = v[1] / vl;
      c.bg[i] = clamp01((vy + 0.16) / 0.42);                         // the faint light from far above, bent round the hole
      c.ring[i] = clamp01(1 - Math.max(0, rmin - 1.5) / 0.22);        // the photon ring: rays that skimmed the photon sphere
    }
  }
  // the photon ring: the escaping pixels touching the shadow (the near-critical rays are thinner than a pixel)
  for (let i = W; i < NP - W; i++) {
    if (c.cap[i] || c.shelf[i]) { c.ring[i] = 0; continue; }
    const nb = c.cap[i - 1] + c.cap[i + 1] + c.cap[i - W] + c.cap[i + W];
    c.ring[i] = nb ? 1 : Math.max(0, c.ring[i] - 0.6);
  }
  return c;
}
// the anchor chain from the ship far above: world line straight up from a point on the disk's far left
function chainLinks(G, t, m, P = {}) {
  const q = G.onDisk((P.cr ?? 0.78) * ROUT, ((P.ca ?? 200) * Math.PI) / 180), L = 0.55, S0 = 2.6, vs = 0.11, CN = P.cn ?? 14;
  const g = (s) => 1 + 1.5 * clamp01(1 - s / S0) ** 2; // tides: the last links stretch toward the hole
  const out = [], ph = m ? ((t * vs) / L) % 1 : 0;
  let s = CN - ph * L;
  for (let k = 0; k < NLINK && s > 0.05; k++) {
    const gg = g(s), sway = Math.sin(s * 0.45 + (m ? t * 0.21 : 0)) * 0.12 * Math.min(1, s / 4);
    const [sx, sy] = G.proj([q[0] + sway, q[1] + s, q[2]]), [, sy2] = G.proj([q[0] + sway, q[1] + s - L * gg, q[2]]);
    out.push({ wx: q[0] + sway, wy: q[1] + s - (L * gg) / 2, wz: q[2], L, x: sx, y: (sy + sy2) / 2, h: (sy2 - sy) * 1.18, w: (0.42 / q[2]) * G.f / Math.sqrt(gg), face: k % 2 === 0, s, gg });
    s -= L * gg;
  }
  return { links: out, foot: G.proj(q), q };
}
SCENES['landauer/x3d'] = {
  title: 'Landauer limit: the hole at the bottom, in depth',
  name: 'The black hole: in depth',
  card: 'The bottom of the stack: the world’s one black hole, idle, in black water below everything. Its shadow sits in the middle; its accretion disk turns slowly around it, and the disk’s far side is bent up over the shadow and under it by the hole’s gravity. An anchor chain from the ship far above runs down into the disk, its last links drawn long; a lone bit hovers above and, now and then, is erased into rings of heat. Debris streams fall in. The slow motion is the disk turning, inner faster. Version X adds what makes it the bottom of the mountain: the trench lip is raw bedded rock, and a seventh shot looks back up a shaft of rock with lit levels climbing away. Seven shots: edge-on, a blade, head-on, the rim close up, wide, from below and up the shaft; beaming, spin and ring follow each.',
  layer: 'landauer',
  mode: 'abyss-hot',
  ramps: {
    void: [K0, K0, K1, K2], hole: [K0, K0], disk: [K0, H6, H5, H4, H3, H2, H1, H0], ring: [H2, H1, H0, H0],
    iron: [K0, K1, H5, H2], silt: [K0, K1, H5, H3], bit: [K1, K2, K3], kt: [K0, K1, K2],
    'disk~s2': [K0, H6, H5, H4, H3, H2, H1], 'silt~s2': [K0, K0, K1, H5],
  },
  s2: { default: 0.8, disk: 0.9, ring: 0.85, void: 1, hole: 1 },
  takes: [
    { id: 'H1', name: 'The far side bent over and under', area: 'form', refs: ['r1', 'r3'],
      seen: 'In the Goddard simulation (r1) the disk is a thin flat band in front of the shadow, and the same disk’s far side shows again as an arch over the shadow and a smaller one under it; our own Void render (r3) keeps the ring standing behind the hole.',
      rule: 'The arch is the disk seen round the hole, so it should come from bent rays, not from a drawn ring: it must be the same matter, turning with the disk.',
      apply: 'Every pixel’s ray is integrated through Schwarzschild photon orbits; up to three disk crossings per ray are cached and coloured from one turning pattern, so the arch over and under the shadow turns with the disk.' },
    { id: 'H2', name: 'A thin photon ring hugs the shadow', area: 'light', refs: ['r1', 'r2'],
      seen: 'A thin bright line just outside the black disc in r1; in the EHT image (r2) one soft lopsided ring round a black disc.',
      rule: 'The shadow’s edge is a 1 px light line, brightest on the beamed side; the shadow inside is the darkest value on screen.',
      apply: 'Rays that skim the photon sphere (closest approach under about 1.6 horizon radii) add a ring glow; captured rays stay K0.' },
    { id: 'H3', name: 'One side beams', area: 'light', refs: ['r1', 'r2', 'r4'],
      seen: 'r1’s disk is brightest on the left, r2’s ring brightest low on one side; La Tour (r4) has one source in a black field and the light falls off within a body’s length.',
      rule: 'The light is lopsided: the left of the disk is the key, the right dims, and nothing else lights the scene.',
      apply: 'Disk emission × beaming 0.7 + 0.3·(−cos a) (the game’s 0.55 + 0.45, softened so the right side and the front band carry light) × heat (r_in/r)^1.25; the chain and the trench lip are lit only by that disk.' },
    { id: 'H4', name: 'A chain hangs into the dark', area: 'form', refs: ['r7', 'r8', 'r9'],
      seen: 'Piranesi’s chains (r7) hang in heavy festoons from the vault; the launch photo (r8) shows stud-link chain in long hanks; Earle’s steerage (r9) has one chain dropping straight through the deck.',
      rule: 'One chain, straight down, links alternating face-on and edge-on; it reads as a ship’s anchor chain at 300 px and as a dark line at 75.',
      apply: 'A chain from above the frame to the disk’s far left: oval face-on links with a stud, then edge-on bars; near the disk its links stretch (the hole’s tides).' },
    { id: 'H5', name: 'Streaks, not dots', area: 'texture', refs: ['r1', 'r3'],
      seen: 'The simulated disk (r1) is fine concentric streaks and bands; the Void render (r3) rings of stepped light.',
      rule: 'Texture is long thin arcs along the orbit and a few broad bands; no speckle.',
      apply: 'A periodic noise table in (radius, angle): bands × long arcs, a hot inner rim, a ragged outer fade.' },
    { id: 'H6', name: 'Matte iron, rim-lit', area: 'texture', refs: ['r10', 'r9'],
      seen: 'Black powder-coated steel (r10) is near black with one soft highlight; the chain in r9 is a dark line with light only on its edges.',
      rule: 'The chain is K0–K1 with one rim step toward the light, never a mid-grey body.',
      apply: 'Links in an iron ramp lit by the light pass from below-right (toward the disk), little ambient.' },
    { id: 'H7', name: 'Black water, cyan light', area: 'palette', refs: ['r2', 'r5', 'r6'],
      seen: 'r2 is one ring of light in black; NOAA’s dead vents (r5) stand in black water; Piranesi’s plate XIV (r6) picks out pale slabs on crosshatched black.',
      rule: 'Four colours, most of the frame black; the light colours belong to the disk alone.',
      apply: 'Abyss K0–K3: water and shadow K0, far disk and the faint light from above K1, disk K2, inner rim, photon ring and bit K3.' },
    { id: 'H8', name: 'Kepler turn, things fall in', area: 'motion', refs: ['r1', 'r3', 'r8'],
      seen: 'The disk is matter in orbit (r1, r3); the chain in r8 pays out in hanks.',
      rule: 'One slow motion: the disk turns at the game’s idle spin, inner faster (r^-1.5); the chain pays out link by link; debris spirals in; the bit is erased into heat rings.',
      apply: 'Disk pattern offset by 0.35·t·(r_in/r)^1.5 rad; chain slides 0.11 radii/s; two debris streams on 50 s inward spirals; the game’s bit cycle (0.28 Hz).' },
    { id: 'X1', name: 'The floor of the world is raw rock', area: 'form', refs: ['r5', 'r6'],
      seen: 'NOAA’s dead vents (r5) are broken slabs of rock standing in black water, lit by one lamp; Piranesi’s plate XIV (r6) picks out blocks with one raking light and leaves the rest black.',
      rule: 'Under the hole there is no silt plain: the floor is broken, bedded rock in angular slabs, lit grazing by the disk alone, so that the bottom of the stack is the bottom of a mountain.',
      apply: 'The trench lip is rock in horizontal layers (a bedded texture, a dark joint between layers, each layer its own tone) with angular slabs of different sizes, some tilted, that throw shadows away from the hole.' },
    { id: 'X2', name: 'The levels climb away above', area: 'light', refs: ['r8', 'r9'],
      seen: 'The anchor chain in r8 pays out in long hanks; Earle’s steerage (r9) has one chain dropping straight through the decks above.',
      rule: 'One shot looks back up the mountain: the chain rising out of the hole, and small work lamps beside dark openings in the rock face, each one a level that was passed on the way down, fading with height.',
      apply: 'Shot 7: two rock faces rise either side of the chain; every 6 m a dark opening and a warm lamp, alternating sides; only the four lowest light the rock around them.' },
    { id: 'X3', name: 'Rock takes the heat', area: 'texture', refs: ['r6', 'r10'],
      seen: 'r6’s slabs are pale on the lit faces and black in the cracks; the material (r10) is near-black with one soft highlight.',
      rule: 'Rock is the one place the disk’s heat can land and stay: faces toward the disk burn dark red to orange, faces away go to black, and the beds show as stripes.',
      apply: 'A rock band (black, dark red, red, orange) with bedded texture; the disk’s three point lights do the rest.' },
  ],
  thumbs: [
    { label: 'edge-on, a little above (as r1): the halo over and under the shadow, chain left, bit right (the old pick)', e: 16, R: 36, cy: 94 },
    { label: 'a blade: edge-on, the disk a thin hot line and the halo standing over the shadow', e: 4, R: 34, cy: 92 },
    { label: 'head-on: down the spin axis, the disk a full ring and the shadow at its centre', e: 88, R: 30, cy: 88, bx: 244, by: 26 },
    { label: 'close on the rim: the shadow’s edge and the photon ring, the disk running off the frame', e: 22, R: 84, cx: 150, cy: 132, bit: 0, ca: 215 },
    { label: 'wide: the anchor chain all the way down from the ship, the hole small at the bottom', e: 18, R: 18, cy: 136, cn: 46, bx: 238, by: 30 },
    { label: 'low, looking up: the disk’s underside and its halo, from below', e: -30, roll: 9, R: 38, cy: 84 },
    { label: 'the shaft: from the bottom looking up, raw rock walls with lit levels climbing away, the chain in the middle (the three.js version draws the walls)', e: 14, R: 20, cy: 116, cn: 52, bit: 0, walls: 10 },
  ],
  pick: 0,
  pickWhy: 'Agent’s pick: the old classic (nearly edge-on, the far side arching over and under the shadow, chain left, bit right); the owner called it classic and asked only for more shots, so it stays first. The other six move the camera: a thin blade, head-on, close on the rim, wide with the whole chain, from below, and up a shaft of raw rock with lit levels (three.js only).',
  landed: {
    H1: 'yes: the disk’s far side arches over the shadow and a thinner arc shows under it, both from the bent rays, turning with the disk.',
    H2: 'partly: a 1 px ring sits on the shadow’s edge, brightest at the left and fading toward the right; it is thinner and brighter than r2’s soft ring.',
    H3: 'partly: the side turning toward the camera (the left, turned with the disk in tilted shots, even head-on) is the brightest patch and lights the chain and the lip; beaming is softened from the game’s 0.55 + 0.45 so the front band reads across the shadow.',
    H4: 'yes: a stud-link chain from above the frame to the disk’s far left, links alternating, the last ones stretched.',
    H5: 'yes: long thin arcs and broad bands, no speckle; the outer edge ragged.',
    H6: 'partly: the links are rim-lit, but they read as mid cyan rather than near-black iron.',
    H7: 'yes: cool abyss colours for the water, shadow, bit and rings, and the disk alone in warm heat (white-gold inside, orange, red at the rim; palettes.js abyss-hot); most of the frame stays black.',
    X1: 'partly: in the three.js version the lip is bedded rock in warm layers with angular slabs at the frame corners; it is a small strip at the bottom of most shots, so the rock mostly reads in shots 1 and 7 (this ray-cast version keeps its smooth lip).',
    X2: 'partly: shot 7 (three.js only) shows two rock faces going up either side with dark openings and warm lamps, fading with height; with a lens this narrow only a few levels fit in the frame.',
    X3: 'yes: the rock burns dark red to orange where the disk lights it and goes black away from it; the beds show as stripes, and the cool bit stays the only blue on screen.',
    H8: 'yes: the disk turns (inner faster), the chain pays out, debris clumps spiral in, the bit is erased into rings (motion frames).',
  },

  render(F, flags, P, t) {
    const m = !!flags.motion, tt = m ? t : 0, key = JSON.stringify(P), lit = !!flags.light, tex = flags.tex !== false;
    if (cache.key !== key) cache = build(P);
    const c = cache, G = c.G, ids = RID, shelfOn = P.shelf !== 0;
    F.clear();
    const ph = SPIN * tt, pat = tex ? PAT : PATF;
    for (let i = 0; i < W * H; i++) {
      if (c.shelf[i] && shelfOn) { F.ramp[i] = ids.silt; F.tone[i] = tex ? c.sT[i] : 0; F.depth[i] = 0.2; continue; }
      // the disk crossings, front to back (the matter falls toward lower a, so aa = a + phase: the side turning toward us is where -cos a peaks, as dop assumes)
      let acc = 0, tr = 1;
      for (let k = 0; k < c.nh[i]; k++) {
        const r = c.hr[i * 3 + k], a = c.ha[i * 3 + k], ir = Math.min(NR - 1, Math.floor(((r - RIN) / (ROUT - RIN)) * NR));
        const aa = a + ph * Math.pow(RIN / r, 1.5), j = ((Math.floor((aa / TAU) * NA) % NA) + NA) % NA, d = pat[ir * NA + j];
        const em = lit ? d * heat(r) * dop(a, G.ce) * (c.ho[i * 3 + k] ? 0.8 : 1) * (k ? 0.85 : 1) : d * 0.45;
        acc += tr * em; tr *= 1 - 0.9 * d;
      }
      const sx = -(((i % W) + 0.5 - G.cx) * G.cr - ((((i / W) | 0) + 0.5 - G.cy)) * G.sr) / G.R; // along the approaching side of the disk, whichever way it is turned
      const ring = lit ? c.ring[i] * tr * (1 - G.ce * (1 - clamp01(sx + 0.75) ** 1.5)) : 0; // an arc: bright on the approaching side, even head-on
      if (acc > 0.02 || ring > 0.05) {
        F.ramp[i] = ids.disk; F.glowR[i] = ids.disk; F.glow[i] = Math.min(1, 0.1 + acc * (lit ? 1.45 : 1));
        if (ring > 0.3) { F.glowR[i] = ids.ring; F.glow[i] = Math.min(1, Math.max(F.glow[i], 0.2 + ring * 0.75)); }
        continue;
      }
      if (c.cap[i]) { F.ramp[i] = ids.hole; continue; }
      F.ramp[i] = ids.void; F.glowR[i] = ids.void; F.glow[i] = lit ? 0.07 + c.bg[i] * 0.26 : 0.07;
    }
    // debris streams falling in: two inward spirals, a little above the disk, hidden behind the shadow and in the lane
    if (tex) for (let st = 0; st < 2; st++) {
      const a0 = st ? (150 * Math.PI) / 180 : (-40 * Math.PI) / 180, da = -1.45; // spiralling the way the disk turns
      for (let k = 0; k < 12; k++) {
        const s = (Math.floor(k / 4) / 3 + (k % 4) * 0.014 + (m ? tt * 0.02 : 0) + st * 0.17) % 1;
        for (let tail = 0; tail < 3; tail++) {
          const ss = s - tail * 0.012; if (ss < 0) continue;
          const r = 15 * Math.pow(RIN / 15, ss), a = a0 + ss * da, q = G.onDisk(r, a, 2.4 * (1 - ss) ** 2), [sx, sy] = G.proj(q);
          const X = ri(sx), Y = ri(sy); if (X < 0 || X >= W || Y < 0 || Y >= H) continue;
          if (X >= 124 && X <= 176) continue;
          if (q[2] > D && Math.hypot(sx - G.cx, sy - G.cy) < G.R * 1.02) continue;
          const i = Y * W + X; if (c.shelf[i] && shelfOn) continue;
          addGlow(F, i, lit ? (tail ? 0.55 - tail * 0.12 : 0.6 + 0.4 * (1 - r / 15)) : 0.6, 'disk');
        }
      }
    }
    // the anchor chain
    const ch = chainLinks(G, tt, m, P), cutY = ch.foot[1];
    if (P.chain !== 0) for (const l of ch.links) {
      const hw = Math.max(0.7, l.w / 2), hh = Math.max(1.4, l.h / 2);
      if (l.y + hh < 0) continue;
      if (l.face) {
        shape(F, flags, [l.x - hw - 2, l.y - hh - 2, l.x + hw + 2, Math.min(cutY, l.y + hh + 2)], (x, y) => {
          const ex = (x - l.x) / hw, ey = (y - l.y) / hh, dd = Math.hypot(ex, ey), ring = (0.34 - Math.abs(dd - 0.72)) * Math.min(hw, hh);
          const stud = hw > 1.6 ? Math.min(0.55 - Math.abs(y - l.y), hw * 0.7 - Math.abs(x - l.x)) : -1;
          return y > cutY ? -1 : Math.max(ring, stud, hw < 1.6 ? (1 - dd) * hw : -1);
        }, (x, y, h, o) => { o.r = 'iron'; o.t = -0.08 + (tex ? (hash2(ri(x), ri(y)) - 0.5) * 0.06 : 0); o.s = 0.3; }, { depth: 0.5, bevel: 0.9 });
      } else {
        shape(F, flags, [l.x - 2, l.y - hh - 1, l.x + 2, Math.min(cutY, l.y + hh + 1)], (x, y) => (y > cutY ? -1 : Math.min(0.75 - Math.abs(x - l.x), hh - Math.abs(y - l.y))),
          (x, y, h, o) => { o.r = 'iron'; o.t = -0.12; o.s = 0.3; }, { depth: 0.5, bevel: 0.8 });
      }
    }
    // the lone bit above the hole (the game's cycle), erased into kT ln 2 rings of heat
    const bx = P.bx ?? 216, by = P.by ?? 24, cyc = m ? (tt * 0.28) % 1 : 0;
    const bitOn = P.bit !== 0;
    if (!bitOn) { /* a shot without the bit */ } else if (cyc < 0.65) {
      const one = m && Math.floor(tt * 0.28) % 2 === 1;
      const glyph = one ? (x, y) => Math.max(Math.min(1 - Math.abs(x - bx), 4 - Math.abs(y - by)), Math.min(1 - Math.abs(y - (by + 3.5)), 3 - Math.abs(x - bx)), Math.min(0.7 - Math.abs(y - (by - 2.5)), x < bx ? 1.6 - (bx - x) : -1))
        : (x, y) => { const ex = (x - bx) / 2.6, ey = (y - by) / 4.1, dd = Math.hypot(ex, ey); return (0.28 - Math.abs(dd - 0.8)) * 3; };
      shape(F, flags, [bx - 5, by - 6, bx + 5, by + 6], glyph, (x, y, h, o) => { o.r = 'bit'; o.gr = 'bit'; o.g = 0.95; }, { depth: 0.6, bevel: 0.5, relief: 0 });
      for (let y = by - 7; y <= by + 7; y++) for (let x = bx - 7; x <= bx + 7; x++) { const dd = Math.hypot(x - bx, (y - by) * 0.8); if (dd < 7 && dd > 3.6) addGlow(F, y * W + x, 0.2 + 0.1 * (1 - dd / 7), 'kt'); }
    } else {
      const q = (cyc - 0.65) / 0.35;
      for (const [r0, gain] of [[3 + q * 22, 0.75], [2 + q * 13, 0.55]]) {
        for (let y = Math.max(0, ri(by - r0 - 1)); y <= Math.min(H - 1, ri(by + r0 + 1)); y++) for (let x = ri(bx - r0 - 1); x <= ri(bx + r0 + 1); x++) {
          if (x < 178 || x >= W) continue;
          const dd = Math.hypot(x + 0.5 - bx, (y + 0.5 - by) * 1.15);
          if (Math.abs(dd - r0) < 0.6) addGlow(F, y * W + x, gain * (1 - q * 0.85), 'kt');
        }
      }
    }
    const keepOut = [{ x: ri(ch.foot[0]) - 12, y: 0, w: 24, h: ri(cutY) + 2 }, ...(bitOn ? [{ x: bx - 28, y: 0, w: 56, h: by + 28 }] : [])];
    return { L: { amb: 0.1, key: { dir: [0.35, 0.85, 0.4], i: 0.95 }, points: [{ x: ch.foot[0] + 10, y: ch.foot[1] + 6, z: 10, i: 0.9, r: 70 }], haze: { pos: 0, amt: 0 } }, notes: [], keepOut, cam: c };
  },
  // shared with c3t (the three.js rebuild): the lens map, the pattern and the layout
  lib: { build, frameOf, chainLinks, PAT, PATF, NR, NA, RIN, ROUT, D, BC, SPIN, HS, lipZ, siltH, dop },
  post(F, flags, P, t, ex) {
    if (!flags.light || P.shelf === 0) return;
    const c = ex.cam;
    for (let i = 0; i < W * H; i++) if (c.shelf[i] && F.glow[i] <= 0.06) F.I[i] = 0.06 + Math.min(0.85, c.sI[i]);
  },
};
}
