// rtl/c3d: the sluice floor. RTL is logic gates and flip-flops, with the clock latching what the gates decided; here it is
// drawn the way a circuit is drawn, as a plan: a flooded stone floor seen straight down (a floor plan, no horizon), the
// wires channels cut in the floor and the gates stone blocks in the gate symbols' own outlines (a D for AND, a shield for
// OR, a triangle and a bubble for NOT). Two channels must both run to pass an AND block: each input has a sluice leaf
// with a lit float (a signal) waiting behind it, and the water goes on only when both have come. The clock is a stone
// ratchet wheel in a round chamber that steps one quarter turn per tick; under it the output water drops into a holding
// basin and the float it carried stays there, latched, until the next round. Lamps on bollards stand at the junctions.
// LIGHT PLAN: no sky. Each bollard lamp throws a small pool (short range); a faint key from the upper left is only what
// gives a gate its lit and dark edges and its long short shadow toward the lower right. Brightest things: the floats and
// the lamp caps (outside the cursor lane x 128-172). Water is never plain floor: a coping of stone round every channel,
// a hard pale line on the lit coping edge, a dark side under the north-west bank stepping to light on the south-east, and
// dashes of pale light sliding along the flow. Four blues: stone is the two darkest, water the middle two, floats and
// lamp caps and the lit edges the top. In the game (rule S2) stone drops a step; floats and lamps keep theirs.
// The shot is a plan: the ONE view in the stack with no corridor, no vanishing point and no hanging lantern.
{
const K = '#040c18', D = '#123866', M = '#3ab2e6', Lt = '#e4f8ff';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const fr = (v) => v - Math.floor(v);
const sm = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const TP = 0.55;                        // flat intensity 0.62 * 0.9: a tone of p - TP sits at ramp position p
const LX = -0.62, LY = -0.62;           // toward the key light on the plan (upper left)
const CYC = 40, TAU0 = 8, SPEED = 18;   // the round: seconds; the still frame sits at tau 8; float speed px/s
// ---- the layout, in plan px at zoom 1 (300 x 170) -----------------------------------------------------------------------
const CH = [
  { id: 'A', w: 10, pts: [[-10, 28], [50, 28], [50, 40], [82, 40]] },
  { id: 'Bin', w: 10, pts: [[-10, 66], [22, 66]] },
  { id: 'B2', w: 10, pts: [[42, 66], [50, 66], [50, 58], [82, 58]] },
  { id: 'O1', w: 10, pts: [[98, 49], [112, 49], [112, 142], [184, 142], [184, 57], [202, 57]] },
  { id: 'C', w: 10, pts: [[186, -10], [186, 41], [202, 41]] },
  { id: 'O2', w: 10, pts: [[224, 50], [244, 50]] },
  { id: 'Clk', w: 6, pts: [[254, -10], [254, 40]] },
  { id: 'LO', w: 10, pts: [[254, 58], [254, 128]] },
];
for (const c of CH) { c.cum = [0]; for (let i = 1; i < c.pts.length; i++) c.cum.push(c.cum[i - 1] + Math.hypot(c.pts[i][0] - c.pts[i - 1][0], c.pts[i][1] - c.pts[i - 1][1])); c.len = c.cum[c.cum.length - 1]; }
const chById = Object.fromEntries(CH.map((c) => [c.id, c]));
const WH = { x: 254, y: 50, rOut: 17, rPit: 14, rWheel: 11 };           // the clock chamber
const BASIN = { x0: 233, y0: 108, x1: 277, y1: 150, rim: 3.2 };       // the holding basin
const LAMPS = [[43, 36], [60, 64], [106, 40], [121, 135], [181, 151], [192, 29], [233, 41], [244, 97], [273, 56], [30, 84]];
// sluices: the leaf's centre, which way the channel runs there, and where a float waits (arc length) behind it
const SLUICES = [{ ch: 'A', at: [62, 40], vert: false }, { ch: 'B2', at: [62, 58], vert: false }, { ch: 'O1', at: [184, 100], vert: true }, { ch: 'C', at: [186, 28], vert: true }, { ch: 'Clk', at: [254, 25], vert: true }];
// ---- the round (tau seconds): who waits where, and when the gates open --------------------------------------------------
// a float on a channel: starts at t0, runs to arc sg, waits for wait seconds, runs on, and is gone at arc send
const FLOATS = [
  { id: 'A', ch: 'A', t0: 0, sg: 77, wait: 8.7, send: 97 },
  { id: 'B2', ch: 'B2', t0: 9, sg: 24, wait: 1.67, send: 43 },
  { id: 'O1', ch: 'O1', t0: 12.7, sg: 214, wait: 5.4, send: 277 },
  { id: 'C', ch: 'C', t0: 1, sg: 31, wait: 27.3, send: 66 },
  { id: 'O2', ch: 'O2', t0: 31.6, sg: 10, wait: 3.84, send: 20 },
  { id: 'Clk', ch: 'Clk', t0: 0, sg: 28, wait: 34.4, send: 50 },
];
const LATCH = { t0: 37.3, ch: 'LO', hold: 36.7 };                    // the float carried to the basin and kept there
function at(ch, s) { const c = chById[ch]; s = clamp(s, 0, c.len); let i = 1; while (i < c.cum.length - 1 && c.cum[i] < s) i++; const u = (s - c.cum[i - 1]) / (c.cum[i] - c.cum[i - 1] || 1); return [c.pts[i - 1][0] + (c.pts[i][0] - c.pts[i - 1][0]) * u, c.pts[i - 1][1] + (c.pts[i][1] - c.pts[i - 1][1]) * u]; }
function floatsAt(tau) {
  const out = [];
  for (const f of FLOATS) {
    const u = (((tau - f.t0) % CYC) + CYC) % CYC, arr = f.sg / SPEED;
    let s, waiting = false;
    if (u < arr) s = u * SPEED; else if (u < arr + f.wait) { s = f.sg; waiting = true; } else s = f.sg + (u - arr - f.wait) * SPEED;
    if (s > f.send) continue;
    const [x, y] = at(f.ch, s); out.push({ id: f.id, x, y, waiting });
  }
  const u = (((tau - LATCH.t0) % CYC) + CYC) % CYC, c = chById.LO, arr = c.len / SPEED;
  if (u < LATCH.hold) { const s = Math.min(c.len, u * SPEED), [x, y] = at('LO', s); out.push({ id: 'L', x, y, waiting: u >= arr, latched: u >= arr }); }
  return out;
}
// the wheel: a quarter turn at the tick, then still
const TICK = 36, STEP = 1.4;
const wheelAngle = (tau) => (Math.PI / 2) * sm(0, 1, (((tau % CYC) + CYC) % CYC - TICK) / STEP);
// ---- the frame: world <-> screen ---------------------------------------------------------------------------------------
const shot = (P) => ({ k: 1, cx: 150, cy: 85, ...P });
const toW = (P, x, y) => [P.cx + (x - 150) / P.k, P.cy + (y - 85) / P.k];
const toS = (P, X, Y) => [150 + (X - P.cx) * P.k, 85 + (Y - P.cy) * P.k];
// ---- shapes (world px): positive inside ---------------------------------------------------------------------------------
const convex = (pts) => { const es = pts.map((u, i) => { const v = pts[(i + 1) % pts.length], dx = v[0] - u[0], dy = v[1] - u[1], l = Math.hypot(dx, dy) || 1; return [u[0], u[1], dx / l, dy / l]; });
  let a = 0; for (let i = 0; i < pts.length; i++) { const u = pts[i], v = pts[(i + 1) % pts.length]; a += u[0] * v[1] - v[0] * u[1]; } const sg = a > 0 ? 1 : -1;
  return (x, y) => { let m = 1e9; for (const [px, py, ux, uy] of es) { const d = sg * (ux * (y - py) - uy * (x - px)); if (d < m) m = d; } return m; }; };
const rectW = (x0, y0, x1, y1) => (x, y) => Math.min(x - x0, x1 - x, y - y0, y1 - y);
const discW = (cx, cy, r) => (x, y) => r - Math.hypot(x - cx, y - cy);
const TALL = [
  { id: 'AND', box: [72, 33, 101, 65], d: (() => { const r = rectW(74, 35, 86, 63), c = discW(86, 49, 14); return (x, y) => Math.max(r(x, y), c(x, y)); })() },
  { id: 'OR', box: [194, 33, 230, 67], d: (x, y) => Math.min(41 - Math.hypot(x - 198, y - 22), 41 - Math.hypot(x - 198, y - 78), Math.hypot(x - 184, y - 50) - 15, x - 195) },
  { id: 'NOT', box: [18, 56, 46, 76], d: (() => { const t = convex([[20, 58], [38, 66], [20, 74]]), b = discW(41.5, 66, 3.6); return (x, y) => Math.max(t(x, y), b(x, y)); })() },
  { id: 'RING', box: [WH.x - 19, WH.y - 19, WH.x + 19, WH.y + 19], d: (x, y) => {
    const rho = Math.hypot(x - WH.x, y - WH.y); if (rho > WH.rOut || rho < WH.rPit) return Math.min(WH.rOut - rho, rho - WH.rPit);
    return -1; } },
  { id: 'BASIN', box: [BASIN.x0 - 1, BASIN.y0 - 1, BASIN.x1 + 1, BASIN.y1 + 1], d: (x, y) => { const o = rectW(BASIN.x0, BASIN.y0, BASIN.x1, BASIN.y1)(x, y), i = rectW(BASIN.x0 + BASIN.rim, BASIN.y0 + BASIN.rim, BASIN.x1 - BASIN.rim, BASIN.y1 - BASIN.rim)(x, y); return i > 0 ? -1 : o; } },
];
for (const [x, y] of LAMPS) TALL.push({ id: 'bollard', box: [x - 4, y - 4, x + 4, y + 4], d: discW(x, y, 3.2), cap: [x, y] });
for (const s of SLUICES) {
  const [x, y] = s.at, hw = s.ch === 'Clk' ? 4.6 : 6.4;
  TALL.push(s.vert ? { id: 'post', box: [x - hw - 2, y - 2, x + hw + 2, y + 2], d: (xx, yy) => Math.max(rectW(x - hw - 1.2, y - 1.2, x - hw + 1.2, y + 1.2)(xx, yy), rectW(x + hw - 1.2, y - 1.2, x + hw + 1.2, y + 1.2)(xx, yy)) }
    : { id: 'post', box: [x - 2, y - hw - 2, x + 2, y + hw + 2], d: (xx, yy) => Math.max(rectW(x - 1.2, y - hw - 1.2, x + 1.2, y - hw + 1.2)(xx, yy), rectW(x - 1.2, y + hw - 1.2, x + 1.2, y + hw + 1.2)(xx, yy)) });
}
const leafD = (s) => { const [x, y] = s.at, hw = s.ch === 'Clk' ? 3.2 : 4.4; return s.vert ? rectW(x - hw, y - 0.9, x + hw, y + 0.9) : rectW(x - 0.9, y - hw, x + 0.9, y + hw); };
// ---- the static plan, built once per shot -------------------------------------------------------------------------------
function chNear(x, y) {
  let best = null;
  for (const c of CH) for (let i = 1; i < c.pts.length; i++) {
    const [ax, ay] = c.pts[i - 1], [bx, by] = c.pts[i], vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy, u = clamp(((x - ax) * vx + (y - ay) * vy) / l2, 0, 1);
    const px = ax + vx * u, py = ay + vy * u, dx = x - px, dy = y - py, d = Math.hypot(dx, dy);
    if (!best || d - c.w / 2 < best.e0) { const l = Math.sqrt(l2); best = { c, d, e0: d - c.w / 2, s: c.cum[i - 1] + u * l, cr: ((-vy * dx + vx * dy) / l), nx: d > 1e-6 ? dx / d : 0, ny: d > 1e-6 ? dy / d : 0 }; }
  }
  return best;
}
let CACHE = new Map();
function build(P) {
  const key = JSON.stringify(P); if (CACHE.has(key)) return CACHE.get(key);
  const N = W * H, cl = new Uint8Array(N), ed = new Float32Array(N), fs = new Float32Array(N), cr = new Float32Array(N), lc = new Float32Array(N), wx = new Float32Array(N), wy = new Float32Array(N), tall = new Uint8Array(N), chi = new Uint8Array(N);
  // cl: 0 stone, 1 channel water, 2 pool water, 3 coping
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, [X, Y] = toW(P, x + 0.5, y + 0.5); wx[i] = X; wy[i] = Y;
    const n = chNear(X, Y), h = n.c.w / 2;
    // the pit round the wheel and the basin are still pools
    const rho = Math.hypot(X - WH.x, Y - WH.y), inPit = rho < WH.rPit, inBasin = X > BASIN.x0 + BASIN.rim && X < BASIN.x1 - BASIN.rim && Y > BASIN.y0 + BASIN.rim && Y < BASIN.y1 - BASIN.rim;
    if (inPit || inBasin) { cl[i] = 2; ed[i] = inPit ? WH.rPit - rho : Math.min(X - BASIN.x0 - BASIN.rim, BASIN.x1 - BASIN.rim - X, Y - BASIN.y0 - BASIN.rim, BASIN.y1 - BASIN.rim - Y); continue; }
    if (n.e0 < 0) { cl[i] = 1; ed[i] = -n.e0; fs[i] = n.s; cr[i] = n.cr; lc[i] = n.nx * LX + n.ny * LY; chi[i] = CH.indexOf(n.c) + 1; }
    else if (n.e0 < 2.4) { cl[i] = 3; ed[i] = n.e0; lc[i] = n.nx * LX + n.ny * LY; }
    else { ed[i] = n.e0; }
  }
  // shadows of the tall things fall toward the lower right, four px
  for (const T of TALL) {
    const b = T.box; const [sx0, sy0] = toS(P, b[0], b[1]), [sx1, sy1] = toS(P, b[2], b[3]);
    for (let y = Math.max(0, Math.floor(sy0) - 1); y < Math.min(H, Math.ceil(sy1) + 1); y++) for (let x = Math.max(0, Math.floor(sx0) - 1); x < Math.min(W, Math.ceil(sx1) + 1); x++) { const i = y * W + x; if (T.d(wx[i], wy[i]) > 0) tall[i] = 1; }
  }
  const sh = new Uint8Array(N);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (tall[i]) continue; for (let d = 1; d <= 3; d++) { const xx = x - d * P.k, yy = y - d * P.k; if (xx >= 0 && yy >= 0 && tall[(yy | 0) * W + (xx | 0)]) { sh[i] = d; break; } } }
  const c = { cl, ed, fs, cr, lc, wx, wy, tall, sh, chi };
  CACHE.set(key, c); return c;
}
// ---- the stone: flags in rows, joints, a few dark and a few wet ----------------------------------------------------------
function stoneTone(X, Y, f) {
  const row = Math.floor(Y / 20), off = 0, col = Math.floor((X + off) / 20), jx = fr((X + off) / 20) * 20, jy = fr(Y / 20) * 20;
  let p = 0.2 + (hash2(col, row) - 0.5) * 0.1;
  if (f.tex) { if (jx < 1 || jy < 1) p -= 0.12; else if (jx > 19 || jy > 19) p += 0.04; if (hash2(col + 99, row) > 0.93) p -= 0.07; if (vnoise(X * 0.07, Y * 0.07) > 0.72) p += 0.05; }
  return p;
}
const KEY = { amb: 0.26, key: { dir: [-0.5, -0.5, 0.7], i: 0.45 } };
const lampPts = LAMPS.map(([x, y]) => [x, y]);
const KEYS = ['nrm', 'ramp', 'tone', 'glow', 'glowR', 'spec', 'depth'];
const CACHED = new Map();
function cached(F, fl, P, draw) {
  if (!fl.motion) return draw();
  const key = JSON.stringify(P) + (fl.light ? 'L' : '') + (fl.tex ? 'T' : ''); let c = CACHED.get(key);
  if (!c) { draw(); c = {}; for (const k of KEYS) c[k] = F[k].slice(); CACHED.set(key, c); return; }
  for (const k of KEYS) F[k].set(c[k]);
}
function drawStatic(F, fl, P) {
  const B = build(P), k = P.k;
  // floor, coping, water
  shape(F, fl, [0, 0, W, H], () => 9, (x, y, h, o, f) => {
    const i = y * W + x, X = B.wx[i], Y = B.wy[i], cls = B.cl[i];
    o.s = 0;
    if (cls === 1 || cls === 2) {
      o.r = 'water'; let p;
      if (cls === 1) { // dark under the north-west bank, stepping to light toward the south-east; a hard pale edge on the lit side
        const e = B.ed[i], l = B.lc[i], w = CH[B.chi[i] - 1].w / 2;
        p = 0.16 - 0.1 * l * (1 - e / w) * 1.3 + (f.tex ? (hash2(x >> 1, y >> 1) - 0.5) * 0.03 : 0);
        if (e < 1.1 / k + 0.2) p = l < -0.15 ? 0.9 : l > 0.3 ? 0.04 : 0.3;
      } else { p = 0.16; if (B.ed[i] < 1.2 / k + 0.2) p = 0.7; }
      o.t = p - TP;
    } else if (cls === 3) { // coping: pale stone, a lit lip
      o.r = 'st'; const e = B.ed[i]; let p = 0.52 + (hash2(x >> 2, y >> 2) - 0.5) * 0.05; if (e > 1.6 / k) p = 0.5; o.t = p - TP;
    } else {
      o.r = 'st'; let p = stoneTone(X, Y, f); const e = B.ed[i];
      if (e < 5.5 / k) p -= 0.05 * (1 - e / (5.5 / k)); // wet stone round the water
      o.t = p - TP;
    }
    if (B.sh[i]) { const d = B.sh[i]; o.t -= 0.2 - d * 0.02; }
  }, { depth: 1, bevel: 1 });
  // the gate blocks, the clock ring, the basin rim, bollards, sluice posts: raised stone with a lit edge
  for (const T of TALL) {
    const [sx0, sy0] = toS(P, T.box[0], T.box[1]), [sx1, sy1] = toS(P, T.box[2], T.box[3]);
    shape(F, fl, [sx0 - 1, sy0 - 1, sx1 + 1, sy1 + 1], (x, y) => T.d(...toW(P, x, y)) * k, (x, y, h, o, f) => {
      const [X, Y] = toW(P, x, y);
      o.r = 'st'; o.s = T.id === 'post' ? 0.3 : 0.15; let p = 0.5 + (hash2(Math.floor(X / 3), Math.floor(Y / 3)) - 0.5) * 0.06;
      if (f.tex && (T.id === 'AND' || T.id === 'OR' || T.id === 'NOT')) { const row = Math.floor(Y / 5); if (fr(Y / 5) < 0.14 || fr((X + (row & 1) * 4) / 8) < 0.1) p -= 0.09; }
      if (T.id === 'BASIN') p = 0.46; if (T.id === 'bollard') p = 0.55 + h * 0.05;
      o.t = p - TP;
    }, { depth: 0.5, bevel: 2.2 });
  }
  // sluice leaves: an iron board across the channel with a pale top
  for (const s of SLUICES) {
    const d = leafD(s), [x, y] = s.at, [sx, sy] = toS(P, x, y);
    shape(F, fl, [sx - 8 * k, sy - 8 * k, sx + 8 * k, sy + 8 * k], (xx, yy) => d(...toW(P, xx, yy)) * k, (xx, yy, h, o) => { o.r = 'ir'; o.t = 0.52 - TP + h * 0.08; o.s = 0.4; }, { depth: 0.5, bevel: 1.2 });
  }
  // lamp caps
  for (const [x, y] of LAMPS) {
    const [sx, sy] = toS(P, x, y), r = 1.2 * k;
    shape(F, fl, [sx - r - 1, sy - r - 1, sx + r + 1, sy + r + 1], discW(sx, sy, r), (xx, yy, h, o) => { o.r = 'lamp'; o.g = 1; o.gr = 'lamp'; o.t = 0; }, { depth: 0.4, bevel: 1 });
  }
}
// ---- the water's flow: dashes of light sliding along every channel, the pit and the basin ripple slowly -------------------
function drawFlow(F, fl, P, t) {
  const B = build(P), k = P.k, tt = fl.motion ? t : 0, laneX0 = 128, laneX1 = 172;
  shape(F, fl, [0, 0, W, H], (x, y) => (B.cl[y * W + x] === 1 || B.cl[y * W + x] === 2 ? 9 : -1), (x, y, h, o, f) => {
    const i = y * W + x, cls = B.cl[i]; o.s = 0; o.r = 'water';
    const lane = 1 - 0.8 * sm(laneX0 - 6, laneX0 + 4, x) * (1 - sm(laneX1 - 4, laneX1 + 6, x)); // calm in the cursor lane
    let p;
    if (cls === 1) {
      const c = CH[B.chi[i] - 1], e = B.ed[i], l = B.lc[i], w = c.w / 2;
      p = 0.16 - 0.1 * l * (1 - e / w) * 1.3;
      if (e < 1.1 / k + 0.2) p = l < -0.15 ? 0.9 : l > 0.3 ? 0.04 : 0.3;
      else if (f.tex) {
        const ln = Math.floor((B.cr[i] + w) / 3), s = B.fs[i], sp = 7 + c.w * 0.3 + ln * 1.5, per = 17 + ln * 5 + (c.w & 3) * 2;
        const ph = fr((s - tt * sp) / per + hash2(ln, c.w + B.chi[i]) + B.chi[i] * 0.37), cen = Math.abs(fr((B.cr[i] + w) / 3) - 0.5) < 0.2;
        if (cen && ph < 0.34 - ln * 0.04) p = 0.62 + 0.3 * lane * (ph < 0.12 ? 1 : 0.6);
        else p += 0.04 * Math.sin(s * 0.5 - tt * 2 + ln);
      }
    } else {
      const X = B.wx[i], Y = B.wy[i], pit = Math.hypot(X - WH.x, Y - WH.y) < WH.rPit;
      p = 0.16 + (f.tex ? (hash2(x >> 1, y >> 1) - 0.5) * 0.04 : 0);
      if (B.ed[i] < 1.2 / k + 0.2) p = 0.7; else if (B.ed[i] < 2.4 / k) p = 0.08;
      if (!pit && f.tex) { const fl0 = floatsAt(((tt + TAU0) % CYC)).find((q) => q.id === 'L' && q.latched); if (fl0) { const rr = Math.hypot(X - fl0.x, Y - fl0.y), ph = fr(rr / 6 - tt * 0.25); if (rr > 3 && rr < 14 && ph < 0.14) p += 0.26 * (1 - rr / 15); } }
    }
    if (B.sh[i]) p -= 0.16; // shade under the tall stone
    o.t = p - TP;
  }, { depth: 1, bevel: 1 });
}
// floats: a lit buoy with a ring of foam; waiting ones breathe
function drawFloats(F, fl, P, t, tau) {
  const k = P.k, out = [];
  for (const f of floatsAt(tau)) {
    const [sx, sy] = toS(P, f.x, f.y), br = f.waiting && fl.motion ? 0.25 * Math.sin(t * 2.2 + f.x) : 0, r = 2.7 * k;
    if (sx < -6 || sx > W + 6 || sy < -6 || sy > H + 6) continue;
    shape(F, fl, [sx - r - 3, sy - r - 3, sx + r + 3, sy + r + 3], discW(sx, sy, r + 1.8 * k), (x, y, h, o, ff) => { const d = Math.hypot(x - sx, y - sy); o.r = 'lamp'; o.s = 0; o.t = 0; o.g = d < r * 0.75 ? 1 : d < r ? 0.74 + br : 0.5; o.gr = 'lamp'; }, { depth: 0.3, bevel: 1 });
    out.push([sx, sy]);
  }
  return out;
}
// the clock wheel: four paddles on a hub, a ratchet ring of eight teeth, a pawl; steps a quarter turn at the tick
function wheelD(ang) {
  return (X, Y) => {
    const dx = X - WH.x, dy = Y - WH.y, rho = Math.hypot(dx, dy); if (rho > WH.rWheel + 1) return -1;
    const th = Math.atan2(dy, dx) - ang; let d = -1;
    d = Math.max(d, 3.4 - rho);                                 // hub
    for (let q = 0; q < 4; q++) { const a = th - q * Math.PI / 2, al = rho * Math.cos(a), ac = Math.abs(rho * Math.sin(a)); if (al > 0) d = Math.max(d, Math.min(1.5 - ac, WH.rWheel - rho, al + 1)); } // paddles
    const ring = Math.min(7.2 - rho, rho - 5.6); const f = fr(th * 8 / (2 * Math.PI)), tooth = clamp01(1.4 - Math.abs(f - 0.5) * 4); d = Math.max(d, Math.min(ring + tooth * 1.4, rho - 5.0));
    return d;
  };
}
function drawWheel(F, fl, P, tau) {
  const ang = wheelAngle(tau), d = wheelD(ang), k = P.k, [sx, sy] = toS(P, WH.x, WH.y), R = (WH.rWheel + 2) * k;
  shape(F, fl, [sx - R, sy - R, sx + R, sy + R], (x, y) => d(...toW(P, x, y)) * k, (x, y, h, o, f) => { o.r = 'ir'; o.s = 0.3; o.t = 0.5 - TP + h * 0.08; }, { depth: 0.5, bevel: 1.4 });
  // the pawl at the ring's top-left
  const [px, py] = toS(P, WH.x - 5.5, WH.y - 12.5);
  shape(F, fl, [px - 4 * k, py - 3 * k, px + 4 * k, py + 3 * k], (x, y) => rectW(px - 3 * k, py - 1 * k, px + 3 * k, py + 1 * k)(x, y), (x, y, h, o) => { o.r = 'ir'; o.t = 0.55 - TP; o.s = 0.3; }, { depth: 0.5, bevel: 1 });
}
const NAME = 'rtl/c3d';
function notes(P) { const n = []; return n; }
const ko = (P, X0, Y0, X1, Y1) => { const [a, b] = toS(P, X0, Y0), [c, d] = toS(P, X1, Y1), x0 = Math.max(0, Math.floor(a)), y0 = Math.max(0, Math.floor(b)), x1 = Math.min(W, Math.ceil(c)), y1 = Math.min(H, Math.ceil(d)); return x1 > x0 && y1 > y0 ? [{ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }] : []; };
SCENES[NAME] = {
  title: 'RTL: the sluice floor, plan view',
  name: 'The sluice floor: a logic circuit in water',
  card: 'A flooded stone floor seen straight down, drawn the way a circuit is drawn: water channels are the wires and the gates are stone blocks in the gate symbols\u2019 own outlines (a D for AND, a shield for OR, a triangle and a bubble for NOT). Each input channel has a sluice leaf and a lit float (a signal) waiting behind it; the AND block opens only when both have come. The clock is a stone ratchet wheel in a round chamber that steps a quarter turn per tick, passing the output water into a holding basin where the float stays latched until the next round. Lamps on bollards stand at the junctions. Its one motion: floats advancing to the gates and waiting, the clock stepping, the water sliding.',
  layer: 'rtl', mode: 'blueprint', customPal: null,
  s2: { default: 0.8 },
  ramps: { st: [K, D, M, Lt], 'st~s2': [K, K, D, M], water: [K, D, M, Lt], 'water~s2': [K, D, D, M], ir: [K, D, M, Lt], 'ir~s2': [K, D, M, M], lamp: [D, M, Lt, Lt], 'lamp~s2': [D, M, Lt, Lt] },
  takes: [
    { id: 'P1', name: 'A plan, not a view', area: 'form', refs: ['r1', 'r2'], seen: 'Burnham\u2019s park plan (r1) and Nolli\u2019s Rome (r2) show water, roads and masses as flat shapes read from straight above, solid against void.', rule: 'A circuit is a diagram: seen from straight above, wires, gates and basins read as shapes in a plane, and nothing converges.', apply: 'A straight-down view of the whole floor: channels as ribbons, gates as flat outlines, no horizon and no vanishing point.' },
    { id: 'P2', name: 'Gates are gate symbols', area: 'form', refs: ['r5', 'r6'], seen: 'The die floorplan (r5) and the core-rope grid (r6) are blocks joined by runs of wire, each block a known outline.', rule: 'A logic gate is recognised by its outline, so each stone block takes its symbol: a D for AND, a shield for OR, a triangle with a bubble for NOT.', apply: 'Three stone blocks in those outlines, inputs entering the flat side and the output leaving the point; channels run under them.' },
    { id: 'P3', name: 'Both must flow', area: 'form', refs: ['r7', 'r10'], seen: 'A canal lock (r7, r10) holds water behind a gate until it is opened.', rule: 'AND is a gate that needs two things: two inputs, each with its own sluice, and nothing passes until both have arrived.', apply: 'A sluice leaf and two stone posts on every input channel, a lit float waiting behind each, and a dark output until both are there.' },
    { id: 'P4', name: 'The clock is a ratchet', area: 'form', refs: ['r3', 'r6'], seen: 'Piranesi\u2019s giant wheel (r3) is a great wheel with teeth, and the rope memory (r6) is a grid kept and changed one step at a time.', rule: 'The clock is the one thing that changes state, and only at a tick: a ratchet that advances one tooth and holds.', apply: 'A stone wheel with four paddles and a toothed ring in a round chamber, stepping a quarter turn and holding; below it the basin keeps the float.' },
    { id: 'P5', name: 'Lamps at the junctions', area: 'light', refs: ['r4', 'r1'], seen: 'Piranesi\u2019s pier lamp (r4) makes one pool of light and leaves the rest in dark.', rule: 'Each pool of light is a lamp with a short reach, at a place where wires meet; between them the floor falls dark.', apply: 'Ten bollards with lit caps and a pool each (short range), at the junctions and the corners; a faint key from the upper left only edges the stone.' },
    { id: 'P6', name: 'Water is not floor', area: 'light', refs: ['r7', 'r10', 'r4'], seen: 'Water in the lock (r7) has a hard pale line at the gate and a dark flat under the wall; Constable\u2019s lock (r10) breaks it into dashes of light.', rule: 'Water reads when it has a bright hard edge, a dark side stepping to light and moving streaks; flagstone has joints and none of these.', apply: 'A coping with a pale line on the lit edge, water dark under the north-west bank stepping to light, and dashes of light sliding along the flow.' },
    { id: 'P7', name: 'Flags, courses, coping', area: 'texture', refs: ['r8', 'r2'], seen: 'Old brick (r8) is courses with dark joints and a few darker stones; Nolli\u2019s hatch (r2) is one dark and one white.', rule: 'One step of contrast at low frequency: joints and a few dark flags.', apply: 'Flagstones 18 by 9 in staggered rows, a few darker flags, wet stone round the water, coursed gate blocks.' },
    { id: 'P8', name: 'Four blues', area: 'palette', refs: ['r9', 'r2'], seen: 'CGA palette 1 (r9) is four colours in broad bands; Nolli (r2) keeps to two.', rule: 'Stone is the two darkest blues, water the middle two, and only signals, lamps and lit edges take the top.', apply: 'Stone on the dark steps, water on the mid steps, floats, lamp caps and the water\u2019s lit edge on the pale blue.' },
    { id: 'P9', name: 'Wait, tick, latch', area: 'motion', refs: ['r3', 'r7'], seen: 'A lock fills slowly and its gate opens at once (r7).', rule: 'The round is slow waiting and one quick step: floats arrive and wait, both are released, and the clock steps once.', apply: 'A 40 s round: floats run to their sluices and wait, the AND opens, the water runs the long way round to the OR, the wheel steps a quarter turn and the float is latched in the basin; water dashes slide throughout.' },
  ],
  thumbs: [
    { label: 'the whole floor (the pick)', k: 1, cx: 150, cy: 85 },
    { label: 'AND gate and its two sluices', k: 1.6, cx: 80, cy: 52 },
    { label: 'OR gate and the clock', k: 1.45, cx: 225, cy: 62 },
    { label: 'clock, tick and basin', k: 1.7, cx: 254, cy: 90 },
    { label: 'the left half, wider floor', k: 1.15, cx: 120, cy: 85 },
    { label: 'the long way round', k: 1.2, cx: 150, cy: 105 },
  ],
  pick: 0, pickWhy: 'The whole floor reads as one circuit at 75 px: inputs enter on the left, the AND block at upper left, the long channel round the bottom, the OR block and the clock wheel at upper right and the basin at lower right; the lane crosses only dry stone and the dim bottom channel.',
  landed: {
    P1: 'yes: straight-down plan, channels as ribbons and gates as flat outlines, no horizon and no vanishing point.',
    P2: 'yes: a D-shaped AND block, a shield-shaped OR block and a triangle with a bubble for NOT, channels running under them.',
    P3: 'partly: a sluice leaf with two posts and a lit float waiting sit on every input, but the leaves are small at 75 px.',
    P4: 'yes: a round chamber with a four-paddle toothed wheel steps a quarter turn into a square basin holding a lit float.',
    P5: 'yes: ten bollard lamps with short pools at the junctions, the floor falling dark between them.',
    P6: 'partly: dark water inside a pale coping with a lit edge and sliding dashes; reads as channels, the dashes are faint.',
    P7: 'yes: square flagstones with joints and darker flags, coursed gate blocks, damp stone beside the water.',
    P8: 'yes: stone on the dark blues, water darkest with pale dashes, floats, lamp caps and lit edges on the pale blue.',
    P9: 'yes: floats wait at the gates, the wheel steps once per 40 s round and the latched float stays in the basin.'
  },
  render(F, fl, P0, t) {
    const P = shot(P0), tau = ((fl.motion ? t : 0) + TAU0) % CYC;
    cached(F, fl, P, () => drawStatic(F, fl, P));
    drawFlow(F, fl, P, t);
    drawFloats(F, fl, P, t, tau);
    drawWheel(F, fl, P, tau);
    const lights = LAMPS.map(([x, y]) => { const [sx, sy] = toS(P, x, y); return { x: sx, y: sy, z: 9 * P.k, i: 0.65, r: 19 * P.k }; });
    for (const f of floatsAt(tau)) { const [sx, sy] = toS(P, f.x, f.y); lights.push({ x: sx, y: sy, z: 5 * P.k, i: 0.35, r: 12 * P.k }); }
    const L = { amb: KEY.amb, key: KEY.key, points: lights, haze: { pos: 0, amt: 0 } };
    const keepOut = [...ko(P, WH.x - 19, WH.y - 19, WH.x + 19, WH.y + 19), ...ko(P, BASIN.x0 - 2, BASIN.y0 - 2, BASIN.x1 + 2, BASIN.y1 + 2)];
    return { L, notes: [], keepOut };
  },
  lib: { CH, chById, TALL, LAMPS, SLUICES, WH, BASIN, floatsAt, wheelAngle, CYC, TAU0, SPEED, at, build, shot, toS, toW, leafD, stoneTone },
};
}
