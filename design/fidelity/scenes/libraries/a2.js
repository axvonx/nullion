// Libraries a2: the long room with the sun through the rose. A beam of parallel light falls from the rose to the floor
// (lit through the light pass, so it is dimmed per material in the game), and dust rides a small simulated air current:
// the sunlit patch warms the floor, the warm air rises through the beam, eddies and sinks along the cases. A mote is
// drawn only while it is inside the beam, so motes catch the light and lose it by drifting, never by blinking.
{
const A = SCENES['libraries/a'], L = A.lib;

// ---- the beam: a cylinder of sun from the rose (or the lunette) to a patch on the floor ----------------------------
function beamOf(G) {
  const lun = G.end === 'lunette', R = lun ? 0.62 : G.rose, cy = lun ? -G.hs - 0.42 : L.winY(G);
  const C = [0, cy, G.zE - 0.02], Zf = Math.max(G.zE * 0.5, G.zE - 2.9), Xf = 0.3;       // patch centre on the floor
  let ux = Xf - C[0], uy = G.hf - C[1], uz = Zf - C[2]; const ul = Math.hypot(ux, uy, uz); ux /= ul; uy /= ul; uz /= ul;
  return { C, R, u: [ux, uy, uz], Zf, Xf };
}
// Is world point (X, Y, Z) in the sun? 0 outside; inside, 1 through glass and 0 where tracery shades it (the floor patch
// is the rose's image, as Hammershøi's floor holds the window's panes, take D2).
function sunAt(G, B, X, Y, Z, tracery) {
  const [cx, cy, cz] = B.C, [ux, uy, uz] = B.u, px = X - cx, py = Y - cy, pz = Z - cz, a = px * ux + py * uy + pz * uz;
  if (a <= 0) return 0;
  const qx = px - a * ux, qy = py - a * uy, qz = pz - a * uz, d = Math.hypot(qx, qy, qz);
  if (d >= B.R) return 0;
  if (!tracery) return 1;
  const k = -pz / uz, wx = X + ux * k, wy = Y + uy * k;               // back along the ray to the window plane
  return L.endWindow(G, wx, wy) === 2 ? 0.25 : 1;
}
// Light: sun on what the beam touches (the floor patch, a case, the trolley), and the air in the beam one step lighter
// than what is behind it, in proportion to the length of sunlit air along the view ray (take D1). The veil is its own
// ramp ('shaft'): a lift on the material behind would stall in dark ramps (the end wall is black and #550000 only).
function rampLevels(sc) {
  const lv = [];
  for (const [n, id] of Object.entries(RID)) lv[id] = sc.ramps[n].map((h) => parseInt(h.slice(1, 3), 16) / 85);
  return lv;
}
function beamLight(sc, F, G, B, Zb, kind, flags) {
  const [cx, cy, cz] = B.C, [ux, uy, uz] = B.u, R2 = B.R * B.R, cu = cx * ux + cy * uy + cz * uz;
  const Cp = [cx - cu * ux, cy - cu * uy, cz - cu * uz], lv = rampLevels(sc), SH = RID.shaft, s2 = !!flags.s2;
  const name = []; for (const [n, id] of Object.entries(RID)) name[id] = n;
  const warmOf = name.map((n) => RID[n + '~w'] ?? -1), s2Of = name.map((n) => RID[n + '~s2'] ?? -1);
  const s2Sc = name.map((n) => (RID[n + '~s2'] !== undefined || n.endsWith('~s2') ? 1 : sc.s2?.[n] ?? sc.s2?.[n.replace(/~(w|s2)$/, '')] ?? sc.s2?.default ?? S2_DIM));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, Zs = Zb[i]; if (!Zs) continue;
    const dx = (x + 0.5 - G.vx) / G.f, dy = (y + 0.5 - G.vy) / G.f, ru = dx * ux + dy * uy + uz;
    const rp = [dx - ru * ux, dy - ru * uy, 1 - ru * uz];
    const a = rp[0] * rp[0] + rp[1] * rp[1] + rp[2] * rp[2], b = -2 * (rp[0] * Cp[0] + rp[1] * Cp[1] + rp[2] * Cp[2]);
    const c = Cp[0] * Cp[0] + Cp[1] * Cp[1] + Cp[2] * Cp[2] - R2, disc = b * b - 4 * a * c;
    let len = 0;
    if (disc > 0) {
      const sq = Math.sqrt(disc); let z0 = (-b - sq) / (2 * a), z1 = (-b + sq) / (2 * a);
      // only downstream of the window: (z r - C) . u >= 0, and only in front of the surface
      if (ru < 0) z1 = Math.min(z1, cu / ru); else z0 = Math.max(z0, cu / ru);
      z0 = Math.max(z0, 0.3); z1 = Math.min(z1, Zs - 0.01);
      if (z1 > z0) {
        len = (z1 - z0) * Math.hypot(dx, dy, 1);
        // the beam is a bundle of shafts, one per opening in the rose (D6, d2): the air is lit only where the ray's
        // stretch through the beam runs in a channel of glass, so the tracery draws dark lines down the beam
        // near the window only: lower down the shafts blur into one beam, as in the photograph
        const zm = (z0 + z1) / 2, am = (dx * zm - cx) * ux + (dy * zm - cy) * uy + (zm - cz) * uz, near = clamp01(1 - am / 1.4);
        if (flags.tex && near > 0) { let lit = 0; for (let k = 0; k < 6; k++) { const z = z0 + ((k + 0.5) / 6) * (z1 - z0); if (sunAt(G, B, dx * z, dy * z, z, true) === 1) lit++; } len *= 1 - near * 0.7 * (1 - lit / 6); }
      }
    }
    // the surface itself in the sun, by its normal; tracery shades it (D2)
    const X = dx * Zs, Y = dy * Zs, sun = sunAt(G, B, X, Y, Zs, flags.tex);
    if (sun > 0 && (kind[i] === L.K.FLOOR || kind[i] >= 98)) {   // the floor, the ladder and the trolley: a lit case beside it read as a second mass
      const nx = F.nrm[i * 3], ny = F.nrm[i * 3 + 1], nz = -F.nrm[i * 3 + 2], lam = Math.max(0, -(nx * ux + ny * uy + nz * uz));
      const add = 0.55 * sun * lam, I = F.I[i]; F.I[i] = I + add; F.warm[i] = clamp01((F.warm[i] * I + add * 1.2) / (I + add));
    }
    if (len < 0.05 || F.glow[i] > 0.06) continue;
    if (kind[i] === L.K.END && L.endWindow(G, X, Y) !== 0) continue;   // the rose stays crisp: looking up the beam is not glare here
    // the veil: what level (0 black .. 3 #ffaa55) is behind, then one step more where the beam is thick, never past
    // #aa5500 over a dark ground and never darker than the ground
    let rid = F.ramp[i]; if (F.warm[i] > 0.45 && F.I[i] > 0.5 && warmOf[rid] >= 0) rid = warmOf[rid];
    let pos = Math.min(1, F.I[i] * 0.9 + F.tone[i]); if (s2) { pos *= s2Sc[rid]; if (s2Of[rid] >= 0) rid = s2Of[rid]; }
    const L0 = lv[rid], bg = L0[Math.max(0, Math.min(L0.length - 1, Math.round(pos * (L0.length - 1))))];
    // one whole step or none, so the veil is flat with clean edges, no stipple; in the game only the beam's core lifts
    const lift = len > (s2 ? 0.75 : 0.5) ? 1 : 0, tgt = Math.max(bg, Math.min(2, bg + lift));
    if (tgt <= bg + 0.02) continue;
    F.ramp[i] = SH; F.tone[i] = 0; F.depth[i] = 0; F.warm[i] = 0; F.I[i] = tgt / 3 / 0.9;
  }
}

// ---- the air: a small 2D fluid across the hall (X, Y), from the fire lab's solver, cooled and slowed ---------------
// Heat comes from the sunlit floor patch; buoyancy lifts it, vorticity confinement keeps eddies, a slow curl-noise
// stir stands for draughts. Stepped at 12 per second from a warm-up, so t = 0 is already a developed room.
const NX = 22, NY = 26, X0 = -1, X1 = 1, Y0 = -1.95, Y1 = 0.36, CW = (X1 - X0) / NX, CH = (Y1 - Y0) / NY;
const STEP = 1 / 12, WARM = 40, SNAP_EVERY = 120, NM = 900;
const ZS = 3.8;                                            // motes live in the last ZS units of the hall
class Air {
  constructor() {
    const N = NX * NY; this.vx = new Float32Array(N); this.vy = new Float32Array(N); this.T = new Float32Array(N);
    this.a = new Float32Array(N); this.b = new Float32Array(N); this.p = new Float32Array(N); this.dv = new Float32Array(N); this.cu = new Float32Array(N);
    this.mx = new Float32Array(NM); this.my = new Float32Array(NM); this.mz = new Float32Array(NM); this.n = 0;
    for (let k = 0; k < NM; k++) { this.mx[k] = X0 + 0.06 + hash2(k, 1) * (X1 - X0 - 0.12); this.my[k] = Y0 + 0.4 + hash2(k, 2) * (Y1 - Y0 - 0.5); this.mz[k] = hash2(k, 3); }
  }
  copyFrom(o) { for (const k of ['vx', 'vy', 'T', 'mx', 'my', 'mz']) this[k].set(o[k]); this.n = o.n; return this; }
  clone() { return new Air().copyFrom(this); }
  samp(f, x, y) { x = Math.max(0, Math.min(NX - 1.001, x)); y = Math.max(0, Math.min(NY - 1.001, y)); const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, i = y0 * NX + x0; return (f[i] * (1 - fx) + f[i + 1] * fx) * (1 - fy) + (f[i + NX] * (1 - fx) + f[i + NX + 1] * fx) * fy; }
  advect(s, d) { const { vx, vy } = this; for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const i = y * NX + x; d[i] = this.samp(s, x - vx[i], y - vy[i]); } }
  step() {
    const { vx, vy, T, cu, p, dv } = this, n = ++this.n, tt = n * STEP;
    // heat from the sunlit patch on the floor (x round Xf, the bottom rows)
    for (let y = NY - 2; y < NY; y++) for (let x = 0; x < NX; x++) { const X = X0 + (x + 0.5) * CW, e = clamp01(1 - Math.abs(X - 0.3) / 0.45); if (e > 0) T[y * NX + x] = Math.min(1, T[y * NX + x] + 0.05 * e); }
    // buoyancy, and a slow stir: the curl of a drifting noise field (draughts from the doors and the cold glass)
    for (let y = 1; y < NY - 1; y++) for (let x = 1; x < NX - 1; x++) {
      const i = y * NX + x, s = 0.16, ph = tt * 0.035;
      const ps = (xx, yy) => vnoise(xx * s + ph, yy * s - ph * 0.7) + 0.5 * vnoise(xx * s * 2.1 - ph * 1.3, yy * s * 2.1 + 7);
      const fx = ps(x, y + 0.5) - ps(x, y - 0.5), fy = -(ps(x + 0.5, y) - ps(x - 0.5, y));
      vx[i] += 0.0028 * fx; vy[i] += 0.0028 * fy - 0.0022 * T[i];
    }
    for (let y = 1; y < NY - 1; y++) for (let x = 1; x < NX - 1; x++) { const i = y * NX + x; cu[i] = (vy[i + 1] - vy[i - 1] - vx[i + NX] + vx[i - NX]) * 0.5; }
    for (let y = 2; y < NY - 2; y++) for (let x = 2; x < NX - 2; x++) { const i = y * NX + x; const gx = (Math.abs(cu[i + 1]) - Math.abs(cu[i - 1])) * 0.5, gy = (Math.abs(cu[i + NX]) - Math.abs(cu[i - NX])) * 0.5, l = Math.hypot(gx, gy) + 1e-5; vx[i] += 0.12 * (gy / l) * cu[i]; vy[i] -= 0.12 * (gx / l) * cu[i]; }
    this.advect(vx, this.a); this.advect(vy, this.b); vx.set(this.a); vy.set(this.b);
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) if (x === 0 || y === 0 || x === NX - 1 || y === NY - 1) { const i = y * NX + x; vx[i] = 0; vy[i] = 0; } // walls, floor, vault
    for (let y = 1; y < NY - 1; y++) for (let x = 1; x < NX - 1; x++) { const i = y * NX + x; dv[i] = (vx[i + 1] - vx[i - 1] + vy[i + NX] - vy[i - NX]) * 0.5; }
    p.fill(0); for (let it = 0; it < 18; it++) for (let y = 1; y < NY - 1; y++) for (let x = 1; x < NX - 1; x++) { const i = y * NX + x; p[i] = (p[i - 1] + p[i + 1] + p[i - NX] + p[i + NX] - dv[i]) * 0.25; }
    for (let y = 1; y < NY - 1; y++) for (let x = 1; x < NX - 1; x++) { const i = y * NX + x; vx[i] -= (p[i + 1] - p[i - 1]) * 0.5; vy[i] -= (p[i + NX] - p[i - NX]) * 0.5; }
    for (let i = 0; i < NX * NY; i++) { vx[i] *= 0.985; vy[i] *= 0.985; }
    this.advect(T, this.a); for (let i = 0; i < NX * NY; i++) T[i] = Math.max(0, this.a[i] * 0.975);
    // motes ride the air (cells per step → world units), settle a hair, jiggle (Brownian), drift slowly along the hall
    const { mx, my, mz } = this;
    for (let k = 0; k < NM; k++) {
      const gx = (mx[k] - X0) / CW - 0.5, gy = (my[k] - Y0) / CH - 0.5;
      const j1 = hash2(k * 31 + n, 5) - 0.5, j2 = hash2(k * 17 + n, 9) - 0.5;
      mx[k] += this.samp(vx, gx, gy) * CW + j1 * 0.0016;
      my[k] += this.samp(vy, gx, gy) * CH + j2 * 0.0016 + 0.00012;
      mz[k] += (vnoise(k * 0.37, n * 0.004) - 0.5) * 0.0016;
      if (mx[k] < X0 + 0.04) mx[k] = 2 * (X0 + 0.04) - mx[k]; if (mx[k] > X1 - 0.04) mx[k] = 2 * (X1 - 0.04) - mx[k];
      if (my[k] < Y0 + 0.04) my[k] = 2 * (Y0 + 0.04) - my[k]; if (my[k] > Y1 - 0.02) my[k] = 2 * (Y1 - 0.02) - my[k];
      if (mz[k] < 0) mz[k] = -mz[k]; if (mz[k] > 1) mz[k] = 2 - mz[k];
    }
  }
}
// The air at time t: same t, same picture. Snapshots every 10 s let a step back (a thumbnail drawn at t = 0 while the
// page runs) resume from the nearest earlier state instead of the start.
// In the game nobody sees the air while the room waits for the player or the page is away, and stepping through all of
// that in the next picture held a phone for a third of a second in the middle of a fall (2026-12-26). So there the air
// stands still over a gap: MOST steps after the last picture it stops, and goes on with the next one. The gaps are kept,
// so a moment asked for again has the picture it had. The workshop, which jumps about in time, has every step.
const MOST = 12;                                           // steps: a second, more than any pause between two pictures somebody watches
const SIM = { cur: null, head: null, snaps: new Map(), asked: 0, gaps: [] }; // head: the furthest air so far; asked: the furthest moment, in steps with the gaps in; gaps: { from, to, lost: steps left out up to its end }
/** How many steps the air has taken at time t. */
function stepsAt(t) {
  const at = Math.max(0, Math.round((t + WARM) / STEP)), { asked, gaps } = SIM;
  if (globalThis.SP_GAME && asked && at > asked + MOST) gaps.push({ from: asked + MOST, to: at, lost: (gaps.at(-1)?.lost ?? 0) + at - asked - MOST });
  SIM.asked = Math.max(asked, at);
  for (let k = gaps.length - 1; k >= 0; k--) if (at > gaps[k].from) return Math.max(at, gaps[k].to) - gaps[k].lost;
  return at;
}
function airAt(t) { const s = airTo(t); for (;;) { const q = s.next(); if (q.done) return q.value; } }
/** The same, a few steps at a time (three/kit.js, inParts). It works on an air of its own until it is done: a picture of another moment may be drawn in between, which moves SIM.cur on. */
function* airTo(t) {
  const target = stepsAt(t); let a = null;
  for (const s of [SIM.cur, SIM.head, ...SIM.snaps.values()]) if (s && s.n <= target && (!a || s.n > a.n)) a = s;
  a = !a ? new Air() : a.n < target ? a.clone() : a;
  while (a.n < target) { a.step(); if (a.n % SNAP_EVERY === 0 && !SIM.snaps.has(a.n) && SIM.snaps.size < 400) SIM.snaps.set(a.n, a.clone()); yield; }
  if (!SIM.head || a.n > SIM.head.n) SIM.head = a;
  return (SIM.cur = a);
}

// Motes on the effects layer (2× finer): only those inside the beam, in front of whatever is behind them. A mote is one
// step lighter than the snapped pixel behind it (read from the frame postSnap hands over), so it shows on the veil
// and on the dark alike; a fifth of them, the big ones, two steps (D3, d6).
const LIFT = ['#550000', '#aa5500', '#ffaa55', '#ffffaa'], LIFT_S2 = ['#550000', '#aa5500', '#aa5500', '#ffaa55'];
function motes(g, flags, G, B, air, Zb, img) {
  const lift = flags.s2 ? LIFT_S2 : LIFT, d = img.data;
  for (let k = 0; k < NM; k++) {
    const X = air.mx[k], Y = air.my[k], Z = G.zE - 0.05 - air.mz[k] * Math.min(ZS, G.zE - 0.6);
    const s = sunAt(G, B, X, Y, Z, false); if (!s) continue;
    const [sx, sy] = L.proj(G, X, Y, Z); if (sx < 0 || sy < 0 || sx >= W || sy >= H) continue;
    if (sx > 124 && sx < 176) continue;                                              // the cursor lane stays calm
    const i = Math.floor(sy) * W + Math.floor(sx);
    if (Zb[i] < Z) continue;                                                         // hidden behind the ladder, a case
    const [cx, cy, cz] = B.C, [ux, uy, uz] = B.u, px = X - cx, py = Y - cy, pz = Z - cz, a = px * ux + py * uy + pz * uz;
    const dr = Math.hypot(px - a * ux, py - a * uy, pz - a * uz) / B.R, big = hash2(k, 77) > 0.8 && dr < 0.75;
    const lv = Math.round(d[i * 4] / 85);                                            // the warm family: red tells the step
    g.fillStyle = lift[Math.min(3, lv + (big ? 1 : 0))];
    g.fillRect(Math.floor(sx * 2), Math.floor(sy * 2), 1, 1);
  }
}

const takesA2 = [
  { id: 'D1', name: 'A shaft is a one-step lift of the air', area: 'light', refs: ['d1', 'd2'],
    seen: 'Hammershøi paints the shafts as parallel bands barely lighter than the grey room, with straight hard edges; the patch on the floor is far brighter than the shaft (d1). In Bari the beam from the rose slants down toward the camera with crisp edges and lands on the floor as the brightest thing in the nave (d2).',
    rule: 'The beam is a cylinder of parallel light, not a fan or a halo: straight edges, the air in it one step lighter than what is behind, the patch it lands on the brightest surface.',
    apply: 'beamLight(): an exact ray–cylinder intersection per pixel, cut at the window and at the surface; the length of sunlit air lifts the pixel one step on its own veil ramp, never past #aa5500 over a dark ground.' },
  { id: 'D2', name: 'The patch is the window’s image', area: 'light', refs: ['d3', 'd1', 'd2'],
    seen: 'The rose lands on the Bari floor as a ring of bright petals with dark tracery between, stretched into an oval by the low sun (d3, d2); Hammershøi’s floor patch carries the window bars as dark lines (d1).',
    rule: 'Trace each sunlit point back along the beam to the window: where it meets tracery it is in shade, so the patch is a stretched rose.',
    apply: 'sunAt() traces back to the end wall and asks endWindow(); tracery shades to a quarter.' },
  { id: 'D6', name: 'A bundle of petal shafts', area: 'texture', refs: ['d2'],
    seen: 'In Bari the beam is not one solid column: each opening of the rose throws its own shaft, and dark lines from the tracery run the whole length of the beam, converging back toward the window (d2).',
    rule: 'The air in the beam is lit only where the view ray runs in a channel of glass; the tracery draws dark lines down the beam, parallel to it.',
    apply: 'beamLight() samples six points along each ray’s stretch through the beam and traces each back to the rose; only the glass ones count.' },
  { id: 'D3', name: 'Dust drifts on warm air', area: 'motion', refs: ['d4', 'd1', 'd5'],
    seen: 'Heat rising from a hot iron in a schlieren photograph: a plume that leans, folds back on itself and breaks into eddies a little above the source (d4). Hammershøi’s title is the dust dancing in the beam; the dust itself is never painted, the shaft exists because of it (d1).',
    rule: 'Motes follow a slow air current, not straight lines: the sun warms the patch, the warm air rises through the beam, leans and turns over along the cases, draughts stir it.',
    apply: 'Air: a 22 × 26 fluid across the hall (buoyancy from the patch, vorticity, a curl-noise stir, pressure solve), stepped at 12 per second from a 40 s warm-up; 900 motes ride it, settle a hair and jiggle.' },
  { id: 'D4', name: 'A mote shows only in the sun', area: 'motion', refs: ['d5', 'd1', 'r5'],
    seen: 'Specks against dark wood: sparse, tiny, mixed in size, a few bright and most faint (d5); outside the shaft the same dust is invisible, Hammershøi’s room beside the beam is clear (d1), and Spitzweg’s only bright dust is in his one shaft (r5).',
    rule: 'A mote is drawn only while it is inside the beam, one step lighter than what is behind it (a fifth, the big ones, two): it appears by drifting in and is gone by drifting out, so nothing blinks.',
    apply: 'motes(): each mote tests the cylinder, the depth buffer (the ladder and the cases hide it) and the cursor lane, then reads the snapped pixel behind it and takes the next step up.' },
  { id: 'D5', name: 'Sun in an amber room', area: 'palette', refs: ['d1', 'r1', 'r5'],
    seen: 'Hammershøi’s sun is a warm white against cool grey (d1); in the brown Long Room and Spitzweg’s olive room, sun is the yellowest, lightest value (r1, r5).',
    rule: 'In rgb4 the sun climbs the same warm ramps one or two steps: #aa5500 air in the beam, #ffaa55 on the patch and the motes; nothing new enters the palette.',
    apply: 'beamLight() raises light and warmth, so the warm ~w ramps carry the patch; the veil has its own four-step ramp of the same colours; in the game the s2 ramps dim them with the rest.' },
];

SCENES['libraries/a2'] = {
  ...A,
  // the beam's veil: one step over what is behind it (beamLight); in the game it may not pass #aa5500
  ramps: { ...A.ramps, shaft: ['#000000', '#550000', '#aa5500', '#ffaa55'] },
  s2: { ...A.s2, shaft: 1 },
  name: 'Dust in the light',
  title: 'Libraries: the long room, sun through the rose',
  card: 'The long room on a sunny afternoon: the sun comes through the rose and falls as one slanting beam onto the floor halfway down the hall, laying the rose’s image on the boards. The patch warms the air, the air turns over, and the dust it carries shows only while it is in the sun. Its one slow motion is still the ladder; the beam’s dust is the room breathing.',
  takes: [...A.takes, ...takesA2],
  pickWhy: 'The same hall as A, so the props mapped on A stay valid; with the vanishing point right of the lane the beam runs from the rose down to the right-hand floor, and every mote stays out of x 128–172.',
  landed: {
    ...A.landed,
    D1: 'partly: a flat beam one whole step over the air, from under the rose down to the floor, with clean edges and no halo (after the review it lost its stipple and the lit case beside it); seen nearly end-on it reads as a beam up close, but at a glance it is a lit wedge under the rose, not Bari’s long shaft.',
    D2: 'partly: the patch is a stretched oval with darker spokes from the tracery, but at this size only two or three spokes resolve; it reads as a patch with marks, not yet as the rose.',
    D3: 'yes: the motes drift up through the middle of the beam and curl out at its sides (motion shots 0–3); the field is a real fluid, not a fixed path, so no two seconds repeat.',
    D4: 'yes: motes appear and vanish only at the beam’s edge, one step over what is behind them, so they show on the veil too, and in the game (they had vanished there before the review); none in the cursor lane; the ladder hides those behind it.',
    D5: 'yes: the beam and patch use only the warm ramps already in the scene, and in the game they step down with them.',
    D6: 'partly: dark lines from the tracery run down the beam near the window, but lower down the ray crosses so many channels that the beam fills in.',
  },
  render(F, flags, P, t) {
    const ex = A.render.call(this, F, flags, P, t);
    ex.B = beamOf(ex.G);
    const n = ex.notes, clip = (x, y, w, h, take, text) => { const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y)), x1 = Math.min(W, Math.round(x + w)), y1 = Math.min(H, Math.round(y + h)); if (x1 - x0 > 2 && y1 - y0 > 2) n.push({ take, x: x0, y: y0, w: x1 - x0, h: y1 - y0, text }); };
    const G = ex.G, B = ex.B, [wx, wy] = L.proj(G, B.C[0], B.C[1], B.C[2]), [fx, fy] = L.proj(G, B.Xf, G.hf, B.Zf), r = (B.R * G.f) / B.Zf;
    clip(Math.min(wx, fx) - r, wy, Math.abs(fx - wx) + 2 * r, fy - wy, 'D1', 'the beam');
    clip(fx - r, fy - 6, 2 * r, 12, 'D2', 'the rose on the floor');
    clip(Math.min(wx, fx) - r * 0.6, wy + 8, Math.abs(fx - wx) + r * 1.2, (fy - wy) * 0.6, 'D3', 'dust on the warm air');
    clip(fx + r * 0.4, (wy + fy) / 2, r * 0.7, 10, 'D4', 'motes only in the sun');
    clip(fx - r * 0.5, fy - 3, r, 6, 'D5', '#ffaa55 on the patch');
    clip(wx - r * 0.4, wy + 4, r * 1.2, (fy - wy) * 0.35, 'D6', 'tracery lines down the beam');
    return ex;
  },
  post(F, flags, P, t, ex) {
    if (!flags.light) return;
    L.relight(F, ex.G, ex.Zb, ex.kind, P, flags, t, ex.lamps);
    beamLight(this, F, ex.G, ex.B, ex.Zb, ex.kind, flags);
    L.flatten.call(this, F, flags, ex.G);
  },
  // not a paint pass: it only hands the snapped frame to fx, so each mote can be one step over what is behind it
  postSnap(img, flags, P, t, ex) { ex.img = img; },
  fx(g, flags, P, t, ex) {
    if (!(flags.motion && flags.light)) return;
    motes(g, flags, ex.G, ex.B, airAt(t), ex.Zb, ex.img);
  },
};
SCENES['libraries/a2'].lib = { ...L, beamOf, sunAt, beamLight, airAt, airTo, Air };
}
