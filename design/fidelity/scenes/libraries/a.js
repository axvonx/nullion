// Libraries: the long reading room. A one-point hall cast per pixel (walls, piers, gallery, barrel vault, end wall),
// lit in `post` from world positions, so perspective, shelves and spines all come from rules, not placed pixels.
{
// ---- the hall -------------------------------------------------------------------------------------------------------
// Camera at the origin looking down +Z; X right, Y down (as on screen). The hall is 2 wide (A = 1 is the half width).
const HALL = {
  A: 1, hf: 0.36, hs: 1.0,          // floor below the eye, vault springs at Y = -hs
  gY: -0.4, st: 0.05, bh: 0.12, gd: 0.26, // gallery floor, slab, balustrade height, how far the gallery juts out
  pd: 0.17, pw: 0.06, B: 0.62,       // piers jut pd, half width pw, one bay every B
  cd: 0.2, ch: 0.07,                 // cornice under the vault
  sh: 0.072,                         // shelf pitch
};
const K = { FLOOR: 1, VAULT: 2, CASE: 3, PIERF: 4, PIERS: 5, BAL: 6, SOFF: 7, CORN: 8, END: 9, GLASS: 10, TRAC: 11, RIB: 12, SKY: 13 };
const geom = (P) => ({ ...HALL, vx: P.vx ?? 150, vy: P.vy ?? 92, f: P.f ?? 95, zE: P.zE ?? 6, end: P.end ?? 'rose', sky: !!P.sky, gallery: P.gallery ?? true, rose: P.rose ?? 0.5, ladder: P.ladder ?? (P.vx >= 150 ? 1 : -1), sun: P.sun ?? (P.vx >= 150 ? -1 : 1) });
const pierC = (G, Z) => Math.round((Z - G.B * 0.5) / G.B) * G.B + G.B * 0.5;   // nearest pier centre
const inPier = (G, Z) => Math.abs(Z - pierC(G, Z)) < G.pw;
const nextPierNear = (G, Z) => { const c = Math.ceil((Z + G.pw - G.B * 0.5) / G.B) * G.B + G.B * 0.5; return c - G.pw; };
const winY = (G) => -G.hs - (G.end === 'lunette' ? 0.35 : 0.22);

// Cast one pixel. Returns kind, Z (= ray t), world normal (Y down, Z away) in h.
function cast(G, px, py, h) {
  const dx = (px - G.vx) / G.f, dy = (py - G.vy) / G.f;
  let best = 1e9, kind = 0, nx = 0, ny = 0, nz = 0;
  const take = (z, k, a, b, c) => { if (z > 0.05 && z < best) { best = z; kind = k; nx = a; ny = b; nz = c; } };
  if (dy > 0) take(G.hf / dy, K.FLOOR, 0, -1, 0);
  if (dy < 0) { // barrel vault, centre (0, -hs), radius A
    const a = dx * dx + dy * dy, b = 2 * dy * G.hs, c = G.hs * G.hs - G.A * G.A, disc = b * b - 4 * a * c;
    if (disc > 0) { const z = (-b + Math.sqrt(disc)) / (2 * a), X = dx * z, Y = dy * z; if (Y < -G.hs) take(z, K.VAULT, -X / G.A, -(Y + G.hs) / G.A, 0); }
  }
  if (dx !== 0) {
    const s = dx < 0 ? -1 : 1, adx = Math.abs(dx);
    if (G.gallery) {
      const zb = (G.A - G.gd) / adx, yb = dy * zb;
      if (yb > G.gY - G.bh && yb < G.gY + G.st) take(zb, K.BAL, -s, 0, 0);
      if (dy < 0) { const zs = (G.gY + G.st) / dy, X = Math.abs(dx * zs); if (X > G.A - G.gd && X < G.A) take(zs, K.SOFF, 0, 1, 0); }
    }
    const zc = (G.A - G.cd) / adx, yc = dy * zc;
    if (yc > -G.hs && yc < -G.hs + G.ch) take(zc, K.CORN, -s, 0, 0);
    if (dy < 0) { const zs = (-G.hs + G.ch) / dy, X = Math.abs(dx * zs); if (X > G.A - G.cd && X < G.A) take(zs, K.SOFF, 0, 1, 0); }
    const zf = (G.A - G.pd) / adx, yf = dy * zf, zw = G.A / adx;
    if (yf > -G.hs && yf < G.hf) {
      if (inPier(G, zf)) take(zf, K.PIERF, -s, 0, 0);
      else { const zn = nextPierNear(G, zf); if (zn < zw) take(zn, K.PIERS, 0, 0, -1); else take(zw, K.CASE, -s, 0, 0); }
    } else { const yw = dy * zw; if (yw > -G.hs && yw < G.hf) take(zw, K.CASE, -s, 0, 0); }
  }
  if (best > G.zE) { best = G.zE; kind = K.END; nx = 0; ny = 0; nz = -1; }
  h.kind = kind; h.Z = best; h.X = dx * best; h.Y = dy * best; h.nx = nx; h.ny = ny; h.nz = nz; h.fp = best / G.f;
  return h;
}

// The end window: a rose (radial tracery, take L8) or Boullée's lunette.
function endWindow(G, X, Y) {
  if (G.end === 'rose') {
    const cy = winY(G), r = Math.hypot(X, Y - cy), R = G.rose;
    if (r > R) return 0;
    if (r > R - 0.06) return 2; // stone ring
    const th = Math.atan2(Y - cy, X), spokes = 12;
    const a = ((th / TAU) * spokes % 1 + 1) % 1, onSpoke = Math.min(a, 1 - a) * (TAU / spokes) * r < 0.025;
    if (r < 0.1) return r < 0.06 ? 1 : 2;
    if (Math.abs(r - R * 0.55) < 0.025) return 2;
    if (onSpoke) return 2;
    return 1;
  }
  if (G.end === 'lunette') {
    const r = Math.hypot(X, Y + G.hs);
    if (Y > -G.hs + 0.02 || r > 0.86) return 0;
    if (r > 0.8 || Y > -G.hs - 0.03) return 2;
    const m = Math.abs(((X / 0.2) % 1 + 1) % 1 - 0.5) * 0.2;
    return m > 0.085 ? 2 : 1;
  }
  return 0;
}

// ---- materials ------------------------------------------------------------------------------------------------------
const BOOKS = ['tan', 'tan', 'tan', 'tan', 'tan', 'tan', 'tan', 'tan', 'calf', 'calf', 'calf', 'calf', 'calf', 'vellum', 'olive', 'morocco'];

// A wall of books (takes L2, L6). `along` runs across the spines (Z on the back wall of an alcove, X on a stack's side),
// `key` tells bays apart; shelf rows come from Y, so the shelves line up round the corner of every alcove.
function bookMat(G, h, o, fl, key, along, isSide) {
  const Y = h.Y, pitch = G.sh, px = pitch / h.fp; // shelf pitch in pixels
  const lowerTop = G.gallery ? G.gY + G.st : -G.hs + G.ch;
  if (Y > G.hf - 0.06) { o.r = 'pier'; o.t = -0.05; return; }              // plinth
  if (G.gallery && Y < lowerTop && Y > G.gY - G.bh - 0.04) { o.r = 'pier'; o.t = -0.1; return; }
  const row = Math.floor((Y - lowerTop) / pitch), v = ((Y - lowerTop) / pitch) - row; // 0 top .. 1 bottom of a shelf
  const shelfEdge = v > 0.86;
  if (px < 2.2) { // too far for shelves to resolve: the wall reads as one leather tone with faint banding
    o.r = 'tan'; o.t = -0.12 + (shelfEdge ? -0.08 : 0) + (fl.tex ? (hash2(key * 7 + row, 3) - 0.5) * 0.12 : 0); return;
  }
  if (shelfEdge) { o.r = 'pier'; o.t = 0.04; return; }
  const bw = 0.012, bi = Math.floor(along / bw + (fl.tex ? vnoise(row * 3.1, along * 9) * 0.8 : 0));
  const hb = hash2(bi * 13 + row, key * 31), top = 0.1 + hash2(bi, row + 99) * hash2(bi + 5, row) * 0.3;
  if (v < top) { o.r = 'gap'; return; }                                       // dark gap above the books
  if (!fl.tex) { o.r = 'tan'; o.t = -0.08; return; }
  const name = BOOKS[Math.floor(hb * BOOKS.length)];
  o.r = name; o.t = (hash2(bi, row * 7) - 0.5) * 0.08;
  const edge = ((along / bw) % 1 + 1) % 1; if (edge < 0.18 && h.fp < bw * 0.6) o.t -= 0.08;   // spine gap, only where a spine is wide enough
  const bandY = top + (1 - top) * 0.18;                                       // a tooled band near the head
  if (name !== 'vellum' && Math.abs(v - bandY) < 0.06 && px > 3.5) o.t -= 0.22;
  if ((name === 'tan' || name === 'calf') && hb > 0.5 && v > bandY + 0.08 && v < bandY + 0.22 && px > 4.5) { o.r = 'vellum'; o.t = -0.12; } // paper label
}
function caseMat(G, h, o, fl, side) {
  // the back wall of an alcove: recessed, between two stacks
  const Z = h.Z, c = pierC(G, Z), u = (Z - c) / G.B, px = G.sh / h.fp;      // -0.5..0.5 across the bay
  if (Math.abs(u) < 0.02 + G.pw / G.B) { o.r = 'pier'; return; }
  if (Math.abs(u) > 0.49 && px > 2) { o.r = 'pier'; o.t = -0.05; return; } // mid upright
  bookMat(G, h, o, fl, Math.round((Z - G.B * 0.5) / G.B) * 2 + side, Z, false);
}
function stackSideMat(G, h, o, fl, side) {
  // the side of a stack, facing down the hall toward the viewer: the Long Room's alcoves are lined with books on
  // three faces (r1, r2), so this face carries shelves too; a dark upright where it meets the pier front
  const X = Math.abs(h.X), u = (G.A - X) / G.pd;                              // 0 at the wall .. 1 at the pier front
  if (u > 0.72 || u < 0.06) { o.r = 'pier'; o.t = u > 0.72 ? -0.02 : -0.06; return; } // the stack's end frame (r2's pilaster) and the wall corner
  bookMat(G, h, o, fl, Math.round((h.Z - G.B * 0.5) / G.B) * 2 + side + 500, X, true);
}

function hallMat(G, h, o, fl) {
  const { X, Y, Z } = h, side = X < 0 ? 0 : 1;
  switch (h.kind) {
    case K.FLOOR: {
      o.r = 'floor'; o.s = 1;
      if (Math.abs(X) > G.A - G.pd) { o.r = 'pier'; o.t = -0.15; return; }   // alcove floor, under the cases
      const board = Math.floor((X + 3) / 0.11), seam = Math.abs(((X + 3) / 0.11) % 1 - 0.5) > 0.45;
      // board-to-board tone only near the viewer: far off, per-board tones crossed a ramp step one board at a time and
      // drew a sunburst of spikes out of the light pool (review, round 3); there the pool keeps the light's own contour
      const near = clamp01(1.6 - h.fp / 0.012);
      o.t = -0.05 + (fl.tex ? (hash2(board, 3) - 0.5) * 0.12 * near + (seam && h.fp < 0.016 ? -0.14 : 0) : 0);
      if (fl.tex && h.fp < 0.016) {
        // planks end in butt joints (r1's boards), staggered from board to board (L7); a grain streak was tried and
        // dropped: near the viewer the floor sits between black and #550000, so a streak reads as one more seam
        const j = ((Z / 0.7 + hash2(board, 9)) % 1) * 0.7;
        if (j < 0.012 * Z * Z) o.t -= 0.14;
      }
      return;
    }
    case K.VAULT: {
      const c = pierC(G, Z), dz = Math.abs(Z - c);
      if (dz < 0.045) { o.r = 'pier'; o.t = 0.0; return; }                  // transverse rib at every bay
      const th = Math.atan2(Y + G.hs, X), b = th / (Math.PI / 30), bi = Math.floor(b), seam = Math.abs((b % 1) - 0.5) > 0.42;
      if (G.sky && Math.abs(X) < 0.16) { o.r = 'oak'; o.g = 0.55 + (fl.tex ? vnoise(Z * 3, X * 9) * 0.2 : 0.1); o.gr = 'glass'; return; }
      o.r = 'oak'; o.t = 0.02 + (fl.tex ? (seam && h.fp < 0.03 && bi % 2 === 0 ? -0.12 : 0) : 0);
      return;
    }
    case K.CASE: caseMat(G, h, o, fl, side); return;
    case K.PIERF: {
      o.r = 'pier'; o.t = 0.02;
      // shelf marks: a column of small gilt letters up the pier face (take L2)
      const c = pierC(G, Z), u = (Z - c) / G.pw;
      if (fl.tex && Math.abs(u) < 0.3 && h.fp < 0.016) {
        const lowerTop = G.gallery ? G.gY + G.st : -G.hs;
        const v = ((Y - lowerTop) / G.sh) % 1;
        if (Y > lowerTop && Y < G.hf - 0.08 && v > 0.4 && v < 0.56) { o.r = 'vellum'; o.t = -0.2; }
      }
      // fluting, as in the Long Room piers
      if (fl.tex && h.fp < 0.02 && Math.abs(((u * 2.5) % 1 + 1) % 1 - 0.5) < 0.12) o.t -= 0.08;
      return;
    }
    case K.PIERS: stackSideMat(G, h, o, fl, side); return;
    case K.BAL: {
      o.r = 'pier'; o.t = 0.02;
      const top = Y < G.gY - G.bh + 0.025, base = Y > G.gY;
      if (top) { o.r = 'oak'; o.t = 0.04; return; }                        // the handrail
      if (!base && fl.tex && h.fp < 0.03 && ((Z / 0.05) % 1) < 0.45) o.t = -0.2; // balusters
      return;
    }
    case K.SOFF: o.r = 'pier'; o.t = -0.2; return;
    case K.CORN: { o.r = 'oak'; o.t = Y < -G.hs + 0.02 ? 0.05 : -0.05; return; }
    case K.END: {
      const w = endWindow(G, X, Y);
      if (w === 1) { if (!fl.light) { o.r = 'vellum'; o.t = 0.1; return; } o.r = 'lead'; o.g = 0.5 + (fl.tex ? vnoise(X * 14, Y * 14) * 0.35 : 0.2); o.gr = 'glass'; return; }
      if (w === 2) { o.r = 'lead'; return; }
      // end wall: panelled oak with a door-height case
      o.r = Y < -G.hs ? 'oak' : 'pier'; o.t = -0.08 + (Math.abs(((X / 0.25) % 1 + 1) % 1 - 0.5) > 0.44 ? -0.12 : 0);
      return;
    }
  }
}

// ---- static cache -----------------------------------------------------------------------------------------------------
const CACHE = new Map();
function staticFrame(F, flags, P) {
  const key = JSON.stringify(P) + (flags.light ? 'L' : '') + (flags.tex ? 'T' : '');
  let c = CACHE.get(key);
  if (!c) {
    const G = geom(P), h = {}, Zb = new Float32Array(W * H), kind = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      cast(G, x + 0.5, y + 0.5, h);
      MO.r = ''; MO.t = 0; MO.s = 0; MO.g = 0; MO.gr = '';
      hallMat(G, h, MO, flags);
      const rid = RID[MO.r]; if (rid === undefined) throw new Error('libraries: unknown ramp ' + MO.r);
      F.ramp[i] = rid; F.tone[i] = MO.t; F.spec[i] = MO.s; F.depth[i] = clamp01(h.Z / G.zE);
      F.glow[i] = MO.g; if (MO.g > 0) F.glowR[i] = RID[MO.gr];
      F.nrm[i * 3] = h.nx; F.nrm[i * 3 + 1] = h.ny; F.nrm[i * 3 + 2] = -h.nz;   // engine: z toward the viewer
      Zb[i] = h.Z; kind[i] = h.kind;
    }
    c = { G, Zb, kind, ramp: F.ramp.slice(), tone: F.tone.slice(), spec: F.spec.slice(), depth: F.depth.slice(), glow: F.glow.slice(), glowR: F.glowR.slice(), nrm: F.nrm.slice() };
    if (CACHE.size > 24) CACHE.clear();
    CACHE.set(key, c);
  } else {
    F.ramp.set(c.ramp); F.tone.set(c.tone); F.spec.set(c.spec); F.depth.set(c.depth); F.glow.set(c.glow); F.glowR.set(c.glowR); F.nrm.set(c.nrm);
  }
  return c;
}

// ---- the rolling ladder (take L9) ----------------------------------------------------------------------------------
// It rides a rail under the gallery on the left wall, from one bay to the next and back: ease out, glide, ease in,
// a small overshoot that settles, then a rest. Period 18 s.
const LADDER_T = 18;
function ladderZ(t) {
  const ph = ((t % LADDER_T) + LADDER_T) % LADDER_T, a = HALL.B * 2, b = HALL.B * 4;
  const move = (p) => { const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; const settle = p > 0.8 ? Math.sin((p - 0.8) / 0.2 * Math.PI) * 0.025 : 0; return e + settle; };
  if (ph < 1) return a;
  if (ph < 7) return a + (b - a) * move((ph - 1) / 6);     // six seconds a glide (review, round 3: four read as a slide)
  if (ph < 10) return b;
  if (ph < 16) return b + (a - b) * move((ph - 10) / 6);
  return a;
}
function drawLadder(F, flags, G, t, Zb, kind) {
  const z0 = ladderZ(flags.motion ? t : 0), wz = 0.13;
  const topY = (G.gallery ? G.gY + G.st : -G.hs + G.ch) + 0.02, sd = G.ladder, xTop = sd * (G.A - G.pd - 0.03), xBot = sd * (G.A - G.pd - 0.3);
  const proj = (X, Y, Z) => [G.vx + (G.f * X) / Z, G.vy + (G.f * Y) / Z];
  const rails = [0, wz].map((d) => [proj(xTop, topY, z0 + d), proj(xBot, G.hf, z0 + d)]);
  const seg = (x, y, a, b, r) => { const vx = b[0] - a[0], vy = b[1] - a[1], l2 = vx * vx + vy * vy, k = clamp01(((x - a[0]) * vx + (y - a[1]) * vy) / l2); return r - Math.hypot(x - a[0] - vx * k, y - a[1] - vy * k); };
  const rr = Math.max(0.8, (0.016 * G.f) / z0);          // never thinner than the rungs can show at the far stop
  const rungs = [];
  for (let k = 1; k < 9; k++) { const p = k / 9; rungs.push([[rails[0][0][0] + (rails[0][1][0] - rails[0][0][0]) * p, rails[0][0][1] + (rails[0][1][1] - rails[0][0][1]) * p], [rails[1][0][0] + (rails[1][1][0] - rails[1][0][0]) * p, rails[1][0][1] + (rails[1][1][1] - rails[1][0][1]) * p]]); }
  const dist = (x, y) => Math.max(seg(x, y, rails[0][0], rails[0][1], rr), seg(x, y, rails[1][0], rails[1][1], rr), ...rungs.map(([a, b]) => seg(x, y, a, b, Math.max(0.75, rr * 0.7))));
  const xs = [...rails.flat().map((p) => p[0])], ys = [...rails.flat().map((p) => p[1])];
  const box = [Math.min(...xs) - 2, Math.min(...ys) - 2, Math.max(...xs) + 2, Math.max(...ys) + 2];
  shape(F, flags, box, dist, (x, y, h, o) => { o.r = 'ladder'; o.t = 0.1; }, { depth: clamp01(z0 / G.zE), bevel: 1.2 });
  // the brass rail it hangs from
  const r0 = proj(xTop, topY, 0.6), r1 = proj(xTop, topY, G.zE);
  shape(F, flags, [Math.min(r0[0], r1[0]) - 1, Math.min(r0[1], r1[1]) - 2, Math.max(r0[0], r1[0]) + 1, Math.max(r0[1], r1[1]) + 2], (x, y) => seg(x, y, r0, r1, 0.75), (x, y, h, o) => { o.r = 'ladder'; o.t = 0.05; }, { depth: 0.4, bevel: 1 });
  // mark the ladder's pixels so the light pass treats them at the ladder's depth
  for (let y = Math.max(0, Math.floor(box[1])); y < Math.min(H, box[3]); y++) for (let x = Math.max(0, Math.floor(box[0])); x < Math.min(W, box[2]); x++) if (dist(x + 0.5, y + 0.5) > 0) { Zb[y * W + x] = z0; kind[y * W + x] = 99; }
}

// ---- light ---------------------------------------------------------------------------------------------------------
// Warm light from the end window (L3), a high side light from the right (Saenredam's clerestory, L3/L4), a glossy floor
// that mirrors the window (Long Room), pier shadows in the bays, haze down the hall.
function relight(F, G, Zb, kind, P, flags, t, lamps = []) {
  const wy = winY(G), Lw = [0, wy, G.zE - 0.2], ki = P.key ?? 1;
  let sx = 0.45 * G.sun, sy = -1, sz = 0.25; const sl = Math.hypot(sx, sy, sz); sx /= sl; sy /= sl; sz /= sl;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, Z = Zb[i]; if (!Z) continue;
    const dx = (x + 0.5 - G.vx) / G.f, dy = (y + 0.5 - G.vy) / G.f, X = dx * Z, Y = dy * Z;
    const nx = F.nrm[i * 3], ny = F.nrm[i * 3 + 1], nz = -F.nrm[i * 3 + 2];
    // end window: a big soft warm source
    const lx = Lw[0] - X, ly = Lw[1] - Y, lz = Lw[2] - Z, ld = Math.hypot(lx, ly, lz) || 1;
    let w = 0.6 * ki * Math.max(0, (nx * lx + ny * ly + nz * lz) / ld) / (1 + (ld / 4) ** 2);
    // high side light
    let s = 0.42 * Math.max(0, nx * sx + ny * sy + nz * sz);
    const k = kind[i];
    if (k === K.CASE) {
      // the pier on the window side of each bay shades the recess next to it (pier depth × light slope)
      const zn = nextPierNear(G, Z), behind = zn - Z;
      if (behind > 0 && behind < G.pd * 0.9) w *= 0.45;
      s = s * (X * G.sun < 0 ? 1 : 0.6) + 0.24;
    }
    if (k === K.SOFF) { w *= 0.4; s = 0; }
    // a stack's side faces the viewer, away from both windows: it is lit by what the waxed floor and the far end bounce
    // back down the hall, a little more low down (r1: the alcove books are as bright as the floor)
    if (k === K.PIERS) s = 0.08 + 0.2 * clamp01(Z / 2.6) + 0.1 * clamp01((Y + 0.2) / 0.6);
    // the near walls sink into dusk (L4): what lights them comes from the far end, so it thins toward the viewer
    if (k === K.CASE || k === K.PIERS) s *= 0.5 + 0.5 * clamp01((Z - 0.4) / 2.4);
    if (k === K.FLOOR) { s *= 0.3; w *= 0.8; }
    // the floor darkens toward the viewer and toward the cases (r1: the aisle's middle mirrors the bright end), so the
    // lit pool has a rounded edge, not one straight line across the hall
    let I = ((P.amb ?? 0.3) + w + s) * (k === K.FLOOR ? (0.62 + 0.38 * clamp01(Z / 3)) * (1 - 0.3 * (X / G.A) ** 2) : 1);
    // and the nearest books a step below the far ones, so contrast rises toward the lit end (review, round 3)
    if (k === K.CASE || k === K.PIERS) I *= 0.7 + 0.3 * clamp01((Z - 0.5) / 1.6);
    if (k === K.FLOOR) {
      // mirror of the end window on the waxed floor, smeared along the boards
      const zr = G.zE - Z, rX = X + dx * zr + (flags.tex ? (vnoise(X * 3, Z * 0.3) - 0.5) * 0.08 : 0), rY = Y - dy * zr;
      const R = G.end === 'lunette' ? 0.8 : G.rose, streak = clamp01(1 - Math.abs(rX) / (R * 0.6)) * clamp01(1 - Math.abs(rY - wy) / (R * 4));
      // each plank (a board between two butt joints) mirrors a little differently, so the reflection breaks into
      // glints along the boards instead of running down the floor like a spill
      const bd = Math.floor((X + 3) / 0.11), pl = Math.floor(Z / 0.7 + hash2(bd, 9)), gloss = flags.tex ? 0.35 + 0.9 * hash2(bd * 7 + pl, 5) : 1;
      const fade = clamp01((Z - 2.2) / 1.4);   // no tongue toward the viewer (review, round 3: it read as a spill)
      I += 0.32 * streak * gloss * fade; w += 0.3 * streak * fade;
    }
    if (k === K.END && F.glow[i] === 0) I += 0.35 * Math.max(0, 1 - Math.hypot(X, Y - wy) / 1.6) + 0.1;
    if (k === 99) I = Math.max(I, 0.62);   // the ladder: lit stiles and rungs
    if (k === 98) I = Math.max(I, 0.55);   // the trolley, in the window's light
    for (const l of lamps) {               // wall lamps: a small warm pool on the pier and the cases beside it
      const ex = l.X - X, ey = l.Y - Y, ez = l.Z - Z, d = Math.hypot(ex, ey, ez);
      if (d < 0.5) { const c = l.i * (1 - d / 0.5) ** 2; I += c; w += c; }
    }
    F.I[i] = I; F.warm[i] = I > 0 ? clamp01((w * 1.25) / I) : 0;
  }
}

// Flat fills (review, AP-8): the engine dithers wherever a pixel lands between two ramp steps, which covered the vault and
// floor in a 1-px checker. Here haze is applied first, the warm ramp is chosen, and each pixel is pulled most of the
// way to the centre of its step for the pass it is in (the in-game pass is dimmed ×0.62), so dither stays only in narrow
// bands where the light really changes.
// The in-game scale and step count per ramp id, matching the engine's S2 choice (a '<name>~s2' ramp, the scene's s2
// table, or S2_DIM), so flat fills land on step centres in the props pass too.
function s2Info(sc, flags) {
  const sc2 = [], len = [];
  for (const [n, id] of Object.entries(RID)) {
    const base = n.replace(/~(w|s2)$/, ''), own = RID[n + '~s2'] !== undefined;
    sc2[id] = !flags.s2 || own || n.endsWith('~s2') ? 1 : (sc.s2?.[n] ?? sc.s2?.[base] ?? sc.s2?.default ?? S2_DIM);
    len[id] = sc.ramps[flags.s2 && own ? n + '~s2' : n].length - 1;
  }
  return { sc2, len };
}
function flatten(F, flags, G) {
  const ids = RID, warm = [], { sc2, len } = s2Info(this, flags);
  for (const [n, id] of Object.entries(ids)) warm[id] = ids[n + '~w'] ?? -1;
  const HZ = 0.32, HA = 0.4, PULL = 0.8;
  for (let i = 0; i < W * H; i++) {
    if (F.glow[i] > 0.06) continue;
    let rid = F.ramp[i];
    if (F.warm[i] > 0.45 && F.I[i] > 0.5 && warm[rid] >= 0) rid = warm[rid];
    F.ramp[i] = rid; F.warm[i] = 0;
    let pos = Math.min(1, F.I[i] * 0.9 + F.tone[i]);
    pos += (HZ - pos) * F.depth[i] * HA;
    const n = len[rid], s2 = sc2[rid]; if (!n) continue;
    const v = pos * s2 * n, q = Math.round(v), tgt = q + (v - q) * (1 - PULL);
    F.I[i] = (tgt / n / s2 - F.tone[i]) / 0.9;
  }
}

// ---- secondary life: wall lamps breathing, a book trolley at the far end, dust in the window's light ------------
const proj = (G, X, Y, Z) => [G.vx + (G.f * X) / Z, G.vy + (G.f * Y) / Z];
function lampList(G) {
  const out = [], Y = G.gallery ? G.gY + G.st + 0.14 : -0.3;
  for (const side of [-1, 1]) for (let k = 1; k < 7; k++) {
    const Z = G.B * (k + 0.5), X = side * (G.A - G.pd - 0.03), [sx] = proj(G, X, Y, Z);
    if (Z > G.zE - 0.3 || sx < 2 || sx > W - 2 || (sx > 120 && sx < 180)) continue; // keep the cursor lane dark
    out.push({ X, Y, Z, k: k + side * 10 });
  }
  return out;
}
function drawLamps(F, flags, G, t, Zb, kind) {
  const out = [];
  for (const l of lampList(G)) {
    // a slow breath, each lamp out of step with the next; never off
    const b = 0.5 + 0.5 * Math.sin((t / 7) * TAU + l.k * 1.7), i = 0.16 + 0.08 * b;
    const [cx, cy] = proj(G, l.X, l.Y, l.Z), r = Math.min(2, Math.max(0.9, (0.022 * G.f) / l.Z));
    shape(F, flags, [cx - r - 1, cy - r - 1, cx + r + 1, cy + r + 1], discD(cx, cy, r), (x, y, h, o, fl) => { o.r = 'lead'; if (fl.light) { o.g = 0.42 + 0.14 * b; o.gr = 'glass'; } }, { depth: 0.3, bevel: 1 });
    shape(F, flags, [cx - 1, cy + r - 1, cx + 1, cy + r + 2.5 * r], rectD(cx - 0.5, cy + r, cx + 0.5, cy + r * 2.4), (x, y, h, o) => { o.r = 'brass'; o.t = -0.1; }, { depth: 0.3, bevel: 0.6 });
    out.push({ X: l.X * 0.97, Y: l.Y, Z: l.Z, i: 0.2 });  // the pool on the pier holds still: breathing, its edge crawled over the gallery (review, round 3)
  }
  return out;
}
// The trolley crosses the far end of the hall between two bays, pauses, comes back. Period 26 s.
function trolleyX(t) {
  const P = 26, ph = ((t % P) + P) % P, e = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
  if (ph < 9) return -0.45 + 0.9 * e(ph / 9);
  if (ph < 13) return 0.45;
  if (ph < 22) return 0.45 - 0.9 * e((ph - 13) / 9);
  return -0.45;
}
function drawTrolley(F, flags, G, t, Zb, kind) {
  const Z = G.zE - 0.7, X = trolleyX(t), w = 0.28, hgt = 0.26, Yb = G.hf - 0.06;
  const [x0, y1] = proj(G, X - w / 2, Yb, Z), [x1, y0] = proj(G, X + w / 2, Yb - hgt, Z), u = G.f / Z;
  const box = [x0 - 1, y0 - 2, x1 + 1, y1 + 3];
  const body = (x, y) => Math.max(rectD(x0, y0 + u * 0.1, x1, y0 + u * 0.13)(x, y), rectD(x0, y1 - u * 0.04, x1, y1)(x, y), rectD(x0, y0 + u * 0.1, x0 + 0.9, y1)(x, y), rectD(x1 - 0.9, y0 + u * 0.1, x1, y1)(x, y));
  const books = rectD(x0 + 1, y0, x1 - 1, y0 + u * 0.1), lower = rectD(x0 + 1, y1 - u * 0.12, x1 - 1, y1 - u * 0.04);
  shape(F, flags, box, (x, y) => Math.max(books(x, y), lower(x, y)), (x, y, h, o, fl) => { o.r = fl.tex && hash2(Math.floor(x), 9) > 0.6 ? 'calf' : 'tan'; }, { depth: Z / G.zE, bevel: 0.6 });
  shape(F, flags, box, body, (x, y, h, o) => { o.r = 'oak'; o.t = 0.05; }, { depth: Z / G.zE, bevel: 0.6 });
  for (const wx of [x0 + 1, x1 - 1]) shape(F, flags, [wx - 2, y1 - 1, wx + 2, y1 + 3], discD(wx, y1 + 0.8, 1), (x, y, h, o) => { o.r = 'pier'; }, { depth: Z / G.zE, bevel: 0.5 });
  for (let y = Math.max(0, Math.floor(box[1])); y < Math.min(H, box[3]); y++) for (let x = Math.max(0, Math.floor(box[0])); x < Math.min(W, box[2]); x++) {
    const d = Math.max(body(x + 0.5, y + 0.5), books(x + 0.5, y + 0.5), lower(x + 0.5, y + 0.5));
    if (d > 0) { Zb[y * W + x] = Z; kind[y * W + x] = 98; }
  }
  return { x: Math.max(0, x0 - 2), y: Math.max(0, y0 - 2), w: x1 - x0 + 4, h: y1 - y0 + 5 };
}
// The moving parts' whole travel, for keepOut: the ladder between its two stops (with the settle's overshoot) and the
// trolley between its two ends. Projection is monotonic in Z and X, so the union of the end boxes covers the travel.
function movingParts(G) {
  const out = [], clip = (x0, y0, x1, y1) => { x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(W, Math.ceil(x1)); y1 = Math.min(H, Math.ceil(y1)); if (x1 > x0 && y1 > y0) out.push({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }); };
  const topY = (G.gallery ? G.gY + G.st : -G.hs + G.ch) + 0.02, sd = G.ladder, xTop = sd * (G.A - G.pd - 0.03), xBot = sd * (G.A - G.pd - 0.3);
  const pts = [];
  for (const z of [HALL.B * 2 * 0.97, HALL.B * 4 * 1.03 + 0.13]) pts.push(proj(G, xTop, topY, z), proj(G, xBot, G.hf, z));
  clip(Math.min(...pts.map((q) => q[0])) - 2, Math.min(...pts.map((q) => q[1])) - 2, Math.max(...pts.map((q) => q[0])) + 2, Math.max(...pts.map((q) => q[1])) + 2);
  const Z = G.zE - 0.7, Yb = G.hf - 0.06, [a0, a1] = proj(G, -0.45 - 0.14, Yb - 0.26, Z), [b0, b1] = proj(G, 0.45 + 0.14, Yb, Z);
  clip(a0 - 2, a1 - 2, b0 + 2, b1 + 4);
  return out;
}
// Dust motes drifting in the cone of light under the rose (fx layer, 2× finer). A mote is drawn only where the light
// is, so motes fade in and out by drifting, never by blinking.
function dust(g, flags, G, t) {
  const wy = winY(G), [rx, ry] = proj(G, 0, wy, G.zE - 0.2), R = (G.rose * G.f) / G.zE;
  for (let k = 0; k < 22; k++) {
    const sp = 0.6 + hash2(k, 3) * 0.8, ph = hash2(k, 7), along = ((t * sp * 0.012 + ph) % 1 + 1) % 1;
    const x = rx + (hash2(k, 11) - 0.5) * R * 5 + Math.sin(t * 0.3 + k) * 3 - along * R * 1.5;
    const y = ry + along * (G.vy + (G.f * G.hf) / G.zE - ry + 30);
    const c = 1 - Math.hypot((x - rx) / (R * 3.2), (y - ry) / 70);
    if (c < 0.15 || x < 176) continue;
    g.fillStyle = flags.s2 ? (c > 0.55 ? '#aa5500' : '#550000') : c > 0.55 ? '#ffaa55' : '#aa5500';
    g.fillRect(Math.round(x * 2), Math.round(y * 2), 1, 1);
  }
}
// Annotations: where each landed take shows, computed from the shot's geometry.
function notesFor(G, P, t, cart) {
  const n = [], clip = (x, y, w, h, take, text) => { const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y)); const x1 = Math.min(W, Math.round(x + w)), y1 = Math.min(H, Math.round(y + h)); if (x1 - x0 > 2 && y1 - y0 > 2) n.push({ take, x: x0, y: y0, w: x1 - x0, h: y1 - y0, text }); };
  const wy = winY(G), [rx, ry] = proj(G, 0, wy, G.zE), R = ((G.end === 'lunette' ? 0.86 : G.rose) * G.f) / G.zE;
  const [, vTop] = proj(G, 0, -G.hs - G.A, 2.2);
  clip(G.vx - 70, Math.max(0, vTop), 140, ry - R - Math.max(0, vTop) - 2, 'L1', 'timber vault, a rib per bay');
  const pz = G.B * 1.5, [px0, py0] = proj(G, -(G.A - G.pd), G.gY - G.bh, pz), [, py1] = proj(G, -(G.A - G.pd), G.hf, pz);
  if (px0 > 0) clip(px0 - 5, py0, 10, py1 - py0, 'L2', 'lettered pier, gallery above');
  clip(rx - R - 3, ry - R - 3, 2 * R + 6, 2 * R + 6, 'L8', G.end === 'lunette' ? 'Boullée’s lunette' : 'the rose');
  const [, fy] = proj(G, 0, G.hf, G.zE);
  clip(rx - 12, fy, 24, Math.min(H - fy, 40), 'L3', 'window mirrored on the floor');
  const lz = G.B * 1.5, [lx0, ly0] = proj(G, -G.A, G.gY + G.st, lz), [lx1, ly1] = proj(G, -G.A, G.hf, lz * 1.7);
  clip(Math.min(lx0, lx1), ly0, Math.abs(lx1 - lx0), ly1 - ly0, 'L6', 'tan spines in ranks');
  clip(0, ly0 - 30, Math.min(110, G.vx - 40), 26, 'L4', 'near walls left in dusk');
  clip(Math.min(lx0, lx1), ly1 - 12, 30, 10, 'L5', 'amber books hold after the dim');
  const sd = G.ladder, za = G.B * 2, zb = G.B * 4 + 0.13, [ax] = proj(G, sd * (G.A - G.pd), 0, za), [bx] = proj(G, sd * (G.A - G.pd), 0, zb);
  const [, ly] = proj(G, 0, G.gY, za), [, lyb] = proj(G, 0, G.hf, za);
  clip(Math.min(ax, bx) - 6, ly, Math.abs(ax - bx) + 18, lyb - ly, 'L9', 'the ladder’s two bays');
  clip(cart.x, cart.y, cart.w, cart.h, 'L10', 'book trolley');
  const sz = G.B * 1.5 - G.pw, [sx0, sy0] = proj(G, -G.A, G.gY + G.st + 0.02, sz), [sx1, sy1] = proj(G, -(G.A - G.pd), G.hf - 0.06, sz);
  clip(Math.min(sx0, sx1), sy0, Math.abs(sx1 - sx0), sy1 - sy0, 'L11', 'a stack’s side, shelved');
  const [fx0, fy0] = proj(G, -0.6, G.hf, 1.4), [fx1] = proj(G, -0.1, G.hf, 1.4);
  clip(fx0, fy0, fx1 - fx0, H - fy0, 'L7', 'butt joints, staggered');
  return n;
}

SCENES['libraries/a'] = {
  name: 'The long room',
  title: 'Libraries: the long reading room',
  card: 'The hall where every program borrows what it did not write: a long timber-vaulted room of bays, shelf after lettered shelf of leather volumes going back into warm dusk, lit from a round window at the far end. Oak, leather, brass and old glass; quiet, patient, a little dusty. Its one slow motion: the rolling ladder gliding to another bay and back.',
  layer: 'libraries',
  mode: 'rgb4',
  // the in-game pass (rule S2): keep each material's identity behind the props, dim the rest
  s2: { default: 0.8, oak: 0.88, floor: 0.88, tan: 0.88, pier: 0.72 },
  ramps: {
    oak: ['#000000', '#550000', '#550000', '#aa5500', '#aa5500', '#ffaa55'],
    'oak~w': ['#000000', '#550000', '#aa5500', '#ffaa55', '#ffffaa'],
    pier: ['#000000', '#000000', '#550000', '#550000', '#aa5500'],
    'pier~w': ['#000000', '#000000', '#550000', '#aa5500', '#ffaa55'],
    floor: ['#000000', '#550000', '#aa5500', '#aa5500', '#ffaa55'],
    'floor~w': ['#000000', '#550000', '#aa5500', '#ffaa55', '#ffffaa'],
    tan: ['#000000', '#550000', '#aa5500', '#aa5500', '#aa5500', '#ffaa55'],
    'tan~w': ['#000000', '#550000', '#aa5500', '#ffaa55'],
    calf: ['#000000', '#550000', '#550000', '#aa5500'],
    vellum: ['#000000', '#550000', '#aaaa55', '#aaaa55'],
    ladder: ['#000000', '#550000', '#aa5500', '#ffaa55'],
    morocco: ['#000000', '#550000', '#aa0000', '#aa5555'],
    olive: ['#000000', '#000000', '#555500', '#aaaa55'],
    gap: ['#000000'],
    brass: ['#000000', '#555500', '#aaaa55', '#ffff55'],
    lead: ['#000000', '#000000', '#550000', '#555500'],
    glass: ['#550000', '#aa5500', '#ffaa55', '#ffffaa'],
    // in the game (S2), per material: the bright things that would outshine the props (the rose and lamp glass, the
    // ladder and its brass rail, gilt labels and lettering) get their own quieter ramps in the same hue family
    'glass~s2': ['#550000', '#550000', '#aa5500', '#aa5500', '#ffaa55'],
    'ladder~s2': ['#000000', '#550000', '#aa5500', '#aa5500'],
    'brass~s2': ['#000000', '#000000', '#555500', '#555500'],
    'vellum~s2': ['#000000', '#550000', '#550000', '#555500'],
    'olive~s2': ['#000000', '#000000', '#555500', '#555500'],
    'morocco~s2': ['#000000', '#550000', '#550000', '#aa0000'],
  },
  takes: [
    {"id": "L1", "name": "Barrel vault over bays", "area": "form", "refs": ["r1", "r3", "r4"], "seen": "The Long Room’s timber barrel vault fills the top half of the frame; a dark transverse rib crosses it at every bay, and the ribs shrink toward a small far end (r1). Boullée draws the same tunnel in one-point perspective, coffers converging on an end arch (r3); Saenredam’s St Bavo vault is ochre boards between ribs (r4).", "rule": "The hall is one-point perspective with the vault over about half the height; one rib per pier; boards run lengthwise; everything shrinks with distance, nothing is drawn at screen size.", "apply": "The scene is cast per pixel through a hall two units wide (walls, piers, gallery, barrel vault, end wall); ribs and boards come from the pier spacing and the board angle."},
    {"id": "L2", "name": "Bays with lettered piers", "area": "form", "refs": ["r2", "r1"], "seen": "Dark fluted piers stand proud of recessed cases; each pier face carries a column of gilt shelf letters a to o, one per shelf (r2). A gallery with a balustrade splits the wall into two tiers and runs the length of the room (r1).", "rule": "Pier fronts are the darkest value and jut out, so in perspective they hide the far back cases (their sides, L11, carry the books there); gallery and balustrade make two tiers; each pier gets one pale mark per shelf.", "apply": "Pier fronts and sides, recessed cases, gallery soffit, balusters and handrail; small pale marks on the near pier faces."},
    {"id": "L3", "name": "Light from the far end", "area": "light", "refs": ["r3", "r4", "r1"], "seen": "Boullée lights his hall from the end arch and a roof slot (r3); Saenredam lets daylight fall from high windows onto the far vault and the floor (r4). Measured on the Long Room photo (grey copy, fifths top to bottom): 0.23 0.24 0.31 0.31 0.32, so the floor and book walls are brighter than the vault, and the far end is brightest (r1).", "rule": "One warm source at the far end, a weak high side light, the near vault darkest, the floor about as bright as the books and darker near the viewer.", "apply": "Light is computed per pixel from world positions: the rose as a soft warm point light, side light from the upper left, the floor darkened toward the camera and mirroring the window as a streak along the boards, pier shadows in the bays, haze down the hall."},
    {"id": "L4", "name": "One warm pool, the rest in dusk", "area": "light", "refs": ["r5"], "seen": "In The Bookworm one shaft lights a stretch of pale books and the old man; the rest of the room sinks into olive-brown dark, the ceiling fresco barely lit (r5).", "rule": "Only one place is lit warmly; the near walls stay in shade, so the eye goes down the hall and the cursor lane stays calm.", "apply": "The left wall gets no direct light; the warm ramps (~w) switch on only where the window dominates, in the far third."},
    {"id": "L5", "name": "No brown in rgb4", "area": "palette", "refs": ["r1", "r5", "r8"], "seen": "Median-cut on the Long Room photo gives #241a14 #3e2e21 #513826 #664f36 #84653c #a18359; snapped per channel these land on black, olive #555500, grey and #aa5555 (r1). Spitzweg’s darks are olive-brown (#2d3230, #403f34, r5); the Larousse oak and cedar plates are orange-brown to red-brown (r8).", "rule": "rgb4 has no brown, so wood is built from black, #550000 and #aa5500 (hue 0 to 30) with #ffaa55 only where the window lights it; olive only in brass and vellum. Ramps keep a long #aa5500 middle so the dimmed in-game pass (×0.62) still shows lit books and floor.", "apply": "All ramps: oak, pier, floor, tan, calf; warm ~w variants for the window’s reach."},
    {"id": "L6", "name": "Leather spines in ranks", "area": "texture", "refs": ["r2", "r9"], "seen": "Long Room spines are mostly tan and brown calf, a few vellum and dark; they stand flush, heights varying a little, with a dark tooled band near the head and pale paper labels (r2). The pixel bookshelf draws each spine 3 px wide with a cap band, a dark gap above the row and a lit 1-px shelf edge (r9).", "rule": "One leather family with few outliers; a dark gap above each row; band and label only where a spine is wide enough to carry them; below 2 px per shelf the wall becomes banded tan.", "apply": "caseMat: spine width 0.012, ramp picked per book from a weighted list (half tan), head band, labels on wide spines, the far-wall fallback."},
    {"id": "L7", "name": "Grain along the board", "area": "texture", "refs": ["r8"], "seen": "The oak (chêne) and cedar plates show long low-contrast streaks along the grain, never across it; cedar is warm red-brown (r8).", "rule": "Grain is a one-step tone streak stretched along each board, weaker than the seams between boards.", "apply": "Value noise stretched along Z on vault and floor boards (±0.03 to 0.08), darker seams between boards near the viewer."},
    {"id": "L8", "name": "A rose at the far end", "area": "form", "refs": ["r7", "r6"], "seen": "Notre-Dame’s north rose: radiating lights, two rings, a hub; the stone tracery is darker than every pane (r7). The Library of Congress dome: eight ribs running to a central oculus (r6).", "rule": "The far window is a round rose with 12 spokes, one inner ring and a hub; tracery dark, glass warm; small, because it is far away.", "apply": "endWindow(): rose on the end wall. Glass amber, not the blue of r7, because Runtime above is blue-violet (S5)."},
    {"id": "L9", "name": "The ladder rolls to a shelf", "area": "motion", "refs": ["r5", "r1"], "seen": "Spitzweg’s reader stands on a library ladder with a book under his arm (r5); the Long Room’s upper cases are reached from ladders and the gallery (r1).", "rule": "One thing moves: a rolling ladder on a brass rail under the gallery glides two bays down the hall and back, easing out, gliding, easing in, overshooting slightly and settling, then resting. Period 18 s.", "apply": "drawLadder() and ladderZ() on the right wall, out of the cursor lane."},
    {"id": "L10", "name": "The room keeps breathing", "area": "motion", "refs": ["r4", "r5", "r1"], "seen": "Saenredam hangs a brass chandelier on a long cord in the light from the high windows, and the light itself is the event (r4); Spitzweg’s room is lit by one shaft in which you can almost see the dust (r5); the Long Room is a working room, with display cases and visitors down the middle (r1).", "rule": "Besides the ladder, the hall is quietly in use: dust drifts through the window’s light, wall lamps breathe on a slow cycle each out of step, a book trolley crosses the far end and rests. All slow, none blinks, none enters the cursor lane.", "apply": "dust() on the fx layer inside the light cone, drawLamps() on pier fronts outside the lane with a matching warm pool in relight, drawTrolley() at the far end."},
    {"id": "L11", "name": "Alcoves lined on three faces", "area": "form", "refs": ["r1", "r2"], "seen": "In the Long Room every bay is an alcove between two stacks that jut from the wall; the stacks’ sides, which face down the hall, are shelved like the back wall, so the photo reads as a row of lit book faces stepping away, each framed by a dark lettered pier (r1, near left and right; r2, the alcove beside Socrates).", "rule": "A stack’s side is books, not a dark slab; the dark goes to the pier front and a narrow end frame, so every bay reads as dark upright, lit books, dark upright down the length of the hall. Shelves line up round the alcove’s corner.", "apply": "stackSideMat(): the sides of the piers carry the same shelves as the back cases (one bookMat for both), with an end frame for the outer quarter; relight gives them the bounce from the floor and far end, thinning toward the viewer."},
  ],
  thumbs: [
    { label: 'down the hall, rose right', vx: 200, vy: 108, f: 130, zE: 6, end: 'rose' },
    { label: 'Boullée: lunette and roof light, left', vx: 100, vy: 104, f: 120, zE: 5, end: 'lunette', sky: true },
    { label: 'the long tunnel', vx: 205, vy: 100, f: 140, zE: 11, end: 'rose' },
    { label: 'short hall, the rose fills the end', vx: 210, vy: 112, f: 110, zE: 2.6, end: 'rose', rose: 0.62 },
    { label: 'one wall, nearly side-on', vx: 330, vy: 100, f: 110, zE: 6, end: 'rose', sun: 1, ladder: -1 },
    { label: 'one tier of tall cases', vx: 200, vy: 108, f: 130, zE: 6, end: 'rose', gallery: false },
  ],
  pick: 0,
  pickWhy: 'The vanishing point sits right of the cursor lane, so the brightest things (the rose and its floor reflection) fall outside x 128–172 and the lane holds only the shaded left bays, the vault and the floor; a narrower lens and a lower eye give the vault, not the floor, the frame.',
  landed: {"L1": "yes: the vault with a rib per bay takes the top half and converges on the far end in every pass from v1.", "L2": "partly: piers, gallery, balusters and handrail read, and since round 3 each stack ends in a dark frame beside its pier; the shelf marks are still small pale dots on the near piers, not letters (a near pier face is about 15 px wide, a letter would be 3 px). Next: letters on the 2× effects layer for the two nearest piers only.", "L3": "yes: the rose lights the far vault, end wall and floor, the near vault is darkest. Round 3: the floor pool has a rounded edge (it darkens toward the cases and the viewer) and the window’s reflection breaks into glints on separate planks that stop short of the viewer; before, per-board tones drew a sunburst of spikes, and then a tongue that read as a spill.", "L4": "yes: the far end is the one warm place; since the round 3 review the nearest books sit a step below the far ones (#550000 with #aa5500 glints) and the near vault and floor are in dusk, so contrast rises toward the rose.", "L5": "partly: one warm amber family, and lit books and floor keep #aa5500 after the in-game dim; the darks are #550000, so the hall reads redder than r1’s umber (the olive mix read green). In game (S2), round 3: the bright materials that competed with the props get their own quieter ramps in the same hue: rose and lamp glass top out at #aa5500 with #ffaa55 only in the rose’s hub, the ladder and its rail at #aa5500, brass, labels and gilt to olive #555500, morocco and olive spines one step down.", "L6": "yes: near bays read as ranks of tan spines with gaps and bands, now on the stacks’ sides as well as the back cases (L11); far bays fall back to banded tan.", "L7": "partly: near floor boards end in staggered butt joints and the seams stay; the grain streak itself is dropped: near the viewer the floor sits between black and #550000, so a one-step streak reads as one more seam, and dither reads as speckle.", "L8": "yes: a small amber rose with spokes, ring and hub at the far end, dark tracery against warm glass.", "L10": "yes: dust drifts under the rose, lamps on the near left pier and the right wall breathe on a 7 s cycle, the trolley crosses the far end (motion shots).", "L9": "yes: the ladder has lit amber stiles and rail and glides two bays and back, now over six seconds each way with ease and a small settle (it read as a slide at four); its rungs keep a minimum width so they don’t vanish at the far stop; its whole travel is kept clear of props.", "L11": "yes: every bay is a dark pier front, a dark end frame and a lit face of books; at 300 px wide the hall reads as a library, which it did not with black stack sides (round 2)."},
  render(F, flags, P, t) {
    const c = staticFrame(F, flags, P);
    const Zb = c.Zb.slice(), kind = c.kind.slice();
    const tt = flags.motion ? t : 0, lamps = drawLamps(F, flags, c.G, tt, Zb, kind);
    const cart = drawTrolley(F, flags, c.G, tt, Zb, kind);
    drawLadder(F, flags, c.G, t, Zb, kind);
    const L = { amb: 0.3, key: { dir: [0.3, -0.8, 0.5], i: 0.4 }, points: [], haze: { pos: 0.32, amt: 0 } };
    return { L, G: c.G, Zb, kind, lamps, notes: notesFor(c.G, P, tt, cart), keepOut: movingParts(c.G) };
  },
  post(F, flags, P, t, ex) {
    if (!flags.light) return;
    relight(F, ex.G, ex.Zb, ex.kind, P, flags, t, ex.lamps);
    flatten.call(this, F, flags, ex.G);
  },
  fx(g, flags, P, t, ex) { if (flags.motion && flags.light) dust(g, flags, ex.G, t); },
};
// what the variants (a2, a3) build on
SCENES['libraries/a'].lib = { HALL, K, geom, cast, endWindow, pierC, nextPierNear, winY, proj, staticFrame, relight, flatten, drawLamps, drawTrolley, drawLadder, movingParts, notesFor, dust };
}
