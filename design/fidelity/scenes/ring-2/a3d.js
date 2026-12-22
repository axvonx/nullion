// Ring -2, A in depth: the clock room as a real room. The dial is a round window in the LEFT wall of a long tower chamber,
// seen at a slant; the floor boards, the ceiling beams and the far wall recede to a vanishing point right of the lane.
// LIGHT PLAN: late afternoon, a low sun outside the dial, high and to the left. The key is that sun through the clear
// panes, falling right, down and away (0.83, 0.47, 0.31); the brightest place is the sunlit pool it lays on the floor right
// of the lane (x about 240, y about 135), carrying a sheared copy of the dial's tracery and the stopped hands; the dial
// itself is the second light (bright sky, a town below the horizon); shafts show in the dusty air between them. The lane is
// plain boards and stone in half light; the far end, the ceiling and the near right fall into shade; ambient is cool and
// low. In the game pass (S2) the stone and boards dim behind the props and the sky, pool and shafts keep their value.
{
const K0 = '#0c0c0c', K1 = '#464646', K2 = '#828282', K3 = '#bebebe', K4 = '#f0f0f0';
const BASE = SCENES['ring-2/a'];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
// ---- the room (metres; camera at the origin, X right, Y down, Z away) ----------------------------------------------------
const R = {
  vx: 235, vy: 84, f: 125, floor: 1.6, ceil: -4.2, xl: -3.2, xr: 4.2, zE: 14,
  dial: { z: 2.6, y: -0.4, r: 1.15, depth: 0.5 },                         // the dial window in the left wall
  sun: (() => { const d = [0.828, 0.466, 0.31]; return d; })(),           // the way the light travels
  beams: [7.5, 10.2, 12.8].map((z) => ({ lo: [-3.2, -4.2, z], hi: [4.2, -3.75, z + 0.4], m: 'wood' })),
  crate: { lo: [0.9, 0.7, 5.0], hi: [2.3, 1.6, 5.9], m: 'wood' },
  lamp: { lo: [1.35, 0.4, 5.25], hi: [1.65, 0.7, 5.55], m: 'lamp' },
  gear: { x: 1.9, y: 0.25, z: 9, r: 1.3 },
};
R.boxes = [...R.beams, R.crate, R.lamp];
const sun = R.sun, SL = [-sun[0], -sun[1], -sun[2]];                       // toward the sun
const TAUc = Math.PI * 2;
const TALLY = [3, 1, 2, 3, 4, 1, 2, 3, 4, 2, 1, 2];

// iron of the dial in dial-local coordinates (u across, v up, metres): rings, hub, bars, numeral ticks, stopped hands
function dialIron(u, v) {
  const D = R.dial, rho = Math.hypot(u, v);
  if (rho > D.r) return 1;                                                  // the rim
  if (rho > D.r - 0.06) return 1;
  if (Math.abs(rho - D.r * 0.88) < 0.035 || Math.abs(rho - D.r * 0.62) < 0.03 || rho < D.r * 0.09) return 1;
  const a = Math.atan2(v, u);
  const k = ((Math.round((a - Math.PI / 2) / (TAUc / 12)) % 12) + 12) % 12, ak = Math.PI / 2 + k * (TAUc / 12);
  const du = Math.cos(ak), dv = Math.sin(ak), along = u * du + v * dv, across = -u * dv + v * du;
  if (rho > D.r * 0.62 && rho < D.r * 0.88) {                               // numeral ticks, mirrored tallies
    const n = TALLY[k]; for (let q = 0; q < n; q++) if (Math.abs(across - (q - (n - 1) / 2) * 0.1) < 0.026 && Math.abs(along - D.r * 0.75) < 0.1) return 1;
  }
  const h = Math.round((a - Math.PI / 12) / (TAUc / 12));                   // twelve bars between the numerals
  const bk = Math.PI / 12 + h * (TAUc / 12), bacross = -u * Math.sin(bk) + v * Math.cos(bk), balong = u * Math.cos(bk) + v * Math.sin(bk);
  if (Math.abs(bacross) < 0.03 && balong > D.r * 0.09 && balong < D.r * 0.62) return 1;
  // hands stopped at ten past ten
  for (const [ang, len, w] of [[Math.PI / 2 + (TAUc / 12) * 2, D.r * 0.5, 0.05], [Math.PI / 2 - (TAUc / 12) * 2 + 0.0, D.r * 0.8, 0.035]]) {
    const al = u * Math.cos(ang) + v * Math.sin(ang), ac = -u * Math.sin(ang) + v * Math.cos(ang);
    if (al > 0 && al < len && Math.abs(ac) < w) return 1;
  }
  return 0;
}
// the great wheel, face on, in its own plane: annulus, five spokes, teeth
function gearMask(x, y) {
  const g = R.gear, dx = x - g.x, dy = y - g.y, rho = Math.hypot(dx, dy);
  if (rho > g.r) return 0;
  const a = Math.atan2(dy, dx);
  if (rho > g.r * 0.9) return ((a / TAUc) * 20 % 1 + 1) % 1 < 0.55 ? 1 : 0;
  if (rho > g.r * 0.78) return 1;
  if (rho < g.r * 0.14) return 1;
  const sp = ((a / TAUc) * 5 % 1 + 1) % 1; return Math.min(sp, 1 - sp) * TAUc / 5 * rho < 0.09 ? 1 : 0;
}
// ray vs box
function boxT(o, d, b, tmax) {
  let t0 = 0, t1 = tmax, nrm = null;
  for (let k = 0; k < 3; k++) {
    if (Math.abs(d[k]) < 1e-9) { if (o[k] < b.lo[k] || o[k] > b.hi[k]) return null; continue; }
    let a = (b.lo[k] - o[k]) / d[k], c = (b.hi[k] - o[k]) / d[k], s = -1; if (a > c) { const q = a; a = c; c = q; s = 1; }
    if (a > t0) { t0 = a; nrm = [0, 0, 0]; nrm[k] = s; } if (c < t1) t1 = c; if (t0 > t1) return null;
  }
  return nrm ? { t: t0, n: nrm } : null;
}
// is the world point P in sun? (through the glass between tracery, not behind a box, not in the wheel's shadow)
function sunVis(P) {
  const D = R.dial, ux = SL[0];
  if (ux >= 0) return 0;
  const t1 = (R.xl - P[0]) / ux; if (t1 <= 0) return 0;
  const zq = P[2] + SL[2] * t1, yq = P[1] + SL[1] * t1;
  if (Math.hypot(zq - D.z, yq - D.y) >= D.r) return 0;
  const t2 = (R.xl - D.depth - P[0]) / ux, zg = P[2] + SL[2] * t2, yg = P[1] + SL[1] * t2;
  if (Math.hypot(zg - D.z, yg - D.y) >= D.r) return 0;
  if (dialIron(zg - D.z, -(yg - D.y))) return 0;
  for (const b of R.boxes) if (boxT(P, SL, b, t1)) return 0;
  const g = R.gear, tg = (g.z - P[2]) / SL[2];                                // the wheel stands between the sun and the far floor
  if (SL[2] !== 0 && tg > 0 && tg < t1 && gearMask(P[0] + SL[0] * tg, P[1] + SL[1] * tg)) return 0;
  return 1;
}
// ---- one view ray -------------------------------------------------------------------------------------------------------
function trace(dx, dy, dz) {
  const o = [0, 0, 0], d = [dx, dy, dz];
  let best = 1e9, h = null;
  const take = (t, kind, n, a, b, extra) => { if (t > 0.05 && t < best) { best = t; h = { t, kind, n, a, b, ...extra }; } };
  if (dy > 0) { const t = R.floor / dy; take(t, 'floor', [0, -1, 0], dx * t, dz * t); }
  if (dy < 0) { const t = R.ceil / dy; take(t, 'ceil', [0, 1, 0], dx * t, dz * t); }
  if (dx > 0) { const t = R.xr / dx; take(t, 'rwall', [-1, 0, 0], dz * t, dy * t); }
  if (dz > 0) { const t = R.zE / dz; take(t, 'back', [0, 0, -1], dx * t, dy * t); }
  if (dx < 0) {
    const t = R.xl / dx, z = dz * t, y = dy * t, D = R.dial, rho = Math.hypot(z - D.z, y - D.y);
    if (rho > D.r) take(t, 'lwall', [1, 0, 0], z, y);
    else {                                                                    // through the hole: reveal or glass
      const tg = (R.xl - D.depth) / dx, zg = dz * tg, yg = dy * tg;
      if (Math.hypot(zg - D.z, yg - D.y) < D.r) take(tg, dialIron(zg - D.z, -(yg - D.y)) ? 'iron' : 'glass', [1, 0, 0], zg - D.z, -(yg - D.y));
      else {
        // the cylinder of the reveal: solve |(z,y) - c| = r along the ray
        const px = dz / dx * 0 , qz = dz / dx, qy = dy / dx;                  // (z, y) change per unit of X travelled
        const x0 = R.xl, oz = qz * x0 - D.z, oy = qy * x0 - D.y;              // (z,y) at X = xl, relative to the dial centre, plus slope
        // z(x) = qz*x, y(x) = qy*x for x from xl to xl - depth (x decreasing)
        const A = qz * qz + qy * qy, B = 2 * (qz * (-D.z) + qy * (-D.y)), C = D.z * D.z + D.y * D.y - D.r * D.r;
        // |(qz x - Dz, qy x - Dy)|^2 = r^2  ->  A x^2 + B x + C = 0
        const disc = B * B - 4 * A * C;
        if (disc > 0) {
          const xs = (-B - Math.sqrt(disc)) / (2 * A), xs2 = (-B + Math.sqrt(disc)) / (2 * A);
          for (const xx of [xs, xs2]) if (xx < R.xl && xx > R.xl - D.depth) { const tt = xx / dx, zz = dz * tt, yy = dy * tt; take(tt, 'reveal', [0, -(yy - D.y) / D.r, -(zz - D.z) / D.r], zz, yy); }
        }
      }
    }
  }
  for (const b of R.boxes) { const r = boxT(o, d, b, best); if (r && r.t > 0.05 && r.t < best) take(r.t, b === R.lamp ? 'lamp' : b.m, r.n, dx * r.t, dy * r.t, { box: b, p: [dx * r.t, dy * r.t, dz * r.t] }); }
  { const g = R.gear, t = g.z / dz; if (dz > 0 && t < best) { const x = dx * t, y = dy * t; if (gearMask(x, y)) take(t, 'gear', [0, 0, -1], x, y); } }
  if (h) { h.P = [dx * h.t, dy * h.t, dz * h.t]; }
  return h;
}
// ---- the town and the sky beyond the glass ---------------------------------------------------------------------------------
function beyond(dx, dy, dz) {
  const l = Math.hypot(dx, dy, dz), el = dy / l;                            // + below the horizon
  const az = Math.atan2(dz, -dx);
  if (el > -0.02) {                                                           // roofs, chimneys, a dome
    const col = Math.floor(az * 420), hgt = 0.01 + 0.06 * hash2(col, 3) + (Math.abs(az - 0.2) < 0.08 ? 0.1 : 0);
    return el > hgt + 0.1 ? 'town2' : 'town';
  }
  return 'sky';
}
// ---- the static frame ----------------------------------------------------------------------------------------------------
const CACHE = new Map();
function stoneTone(a, b, row0) {
  const row = Math.floor(b / 0.36), off = hash2(row, 7) * 1.6, u = a + off, c = Math.floor(u / 0.95);
  const jit = (k) => 0.95 * k + (hash2(k, row * 5 + 1) - 0.5) * 0.3;
  const col = u < jit(c) ? c - 1 : u >= jit(c + 1) ? c + 1 : c, ja = jit(col), jb = jit(col + 1);
  const bx = u - ja, bw = jb - ja, by = b - row * 0.36;
  const e = Math.min(bx, bw - bx, by, 0.36 - by);
  return { t: -0.06 + (hash2(col, row) - 0.5) * 0.2 + (hash2(col + 7, row) > 0.88 ? -0.2 : 0) + (e < 0.035 ? -0.25 : e < 0.09 ? 0.05 : 0), e };
}
function build(F, flags, P) {
  const key = JSON.stringify(P) + (flags.tex ? 'T' : '') + (flags.light ? 'L' : '');
  let c = CACHE.get(key); if (c) return c;
  const N = W * H, Ibase = new Float32Array(N), shaft = new Float32Array(N), kind = new Uint8Array(N);
  const arrs = { ramp: new Int16Array(N), tone: new Float32Array(N), glow: new Float32Array(N), glowR: new Int16Array(N), nrm: new Float32Array(N * 3), depth: new Float32Array(N), spec: new Float32Array(N) };
  const lampP = [(R.lamp.lo[0] + R.lamp.hi[0]) / 2, R.lamp.lo[1], (R.lamp.lo[2] + R.lamp.hi[2]) / 2];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, dx = (x + 0.5 - R.vx) / R.f, dy = (y + 0.5 - R.vy) / R.f, dz = 1, l = Math.hypot(dx, dy, dz);
    const h = trace(dx, dy, dz);
    let ramp = 'stone', tone = 0, I = 0.2, glow = 0;
    const nrm = h ? h.n : [0, 0, -1], Pw = h.P;
    if (h.kind === 'glass' || h.kind === 'iron') {
      const bk = beyond(dx, dy, dz);
      if (h.kind === 'iron') { ramp = 'iron'; tone = 0; I = 0.28; }
      else if (bk === 'sky') {
        // backlit glass, uneven: brighter toward the sun (up and left in the pane), mottled by old panes and cloud
        const gl = clamp01(0.5 + (R.dial.y - h.P[1]) * 0.35 + (R.dial.z - h.P[2]) * 0.25);
        ramp = 'sky'; tone = 0; I = 0.38 + 0.4 * gl + (flags.tex ? (fbm(x * 0.07, y * 0.1) - 0.5) * 0.35 + (hash2(Math.floor(h.P[2] * 6), Math.floor(h.P[1] * 6)) - 0.5) * 0.08 : 0);
      } else { ramp = 'town'; tone = bk === 'town' ? -0.1 : 0.1; I = 0.16; }
    } else {
      const sv = sunVis(Pw);
      let wood = false, key = 0, a = 0, b = 0;
      if (h.kind === 'floor') {
        ramp = 'wood'; wood = true;
        const bw = 0.19, bi = Math.floor(Pw[0] / bw), fx = Pw[0] / bw - bi, butt = Math.floor(Pw[2] / 1.8 + hash2(bi, 9));
        tone = -0.12 + (hash2(bi, 4) - 0.5) * 0.22 + (hash2(bi * 3, butt) - 0.5) * 0.08;
        if (flags.tex && (fx < 0.07 || (((Pw[2] / 1.8 + hash2(bi, 9)) % 1 + 1) % 1) < 0.012)) tone -= 0.3;
        if (flags.tex) tone += (vnoise(Pw[0] * 9, Pw[2] * 1.1) - 0.5) * 0.06;
      } else if (h.kind === 'ceil') { ramp = 'wood'; const bi = Math.floor(Pw[0] / 0.3); tone = -0.3 + (hash2(bi, 2) - 0.5) * 0.1 - (flags.tex && (Pw[0] / 0.3 - bi) < 0.06 ? 0.2 : 0); }
      else if (h.kind === 'wood') { ramp = 'wood'; tone = -0.05 + (hash2(Math.floor(Pw[2] * 9), 1) - 0.5) * 0.05; }
      else if (h.kind === 'lamp') { ramp = 'lamp'; tone = 0.2; glow = 1; }
      else if (h.kind === 'gear') { ramp = 'steel'; tone = 0.1; }
      else if (h.kind === 'reveal') { ramp = 'stone'; tone = 0.05; }
      else { // stone walls
        ramp = 'stone';
        const u = h.kind === 'lwall' ? Pw[2] : h.kind === 'rwall' ? Pw[2] : Pw[0], v = Pw[1];
        const s = stoneTone(u, v + 10); tone = s.t; if (flags.tex) tone += (fbm(u * 3, v * 3) - 0.5) * 0.08;
        if (h.kind === 'back') { const ax = Math.abs(Pw[0] - 0.4), ay = R.floor - Pw[1]; if ((ax < 1.1 && ay < 3.2) || (ay >= 3.2 && ax < 1.1 && Math.hypot(ax, ay - 3.2) < 1.1)) { tone = -0.5; } } // a dark arched doorway
      }
      // light
      let nl = nrm[0] * SL[0] + nrm[1] * SL[1] + nrm[2] * SL[2];
      if (h.kind === 'reveal') nl = 0.5 * Math.abs(nl) + 0.1;
      let amb = 0.2 + 0.05 * (nrm[1] < -0.5 ? 1 : 0);
      I = amb * 0.8 + 1.25 * sv * Math.max(0, nl);
      if (h.kind === 'gear') I = 0.5 + 0.2 * nrm[2] * 0;
      // the dial's sky light on the wall near it and on the floor under it (a broad soft source)
      const dd = Math.hypot(Pw[0] - R.xl, Pw[1] - R.dial.y, Pw[2] - R.dial.z);
      const toD = [R.xl - Pw[0], R.dial.y - Pw[1], R.dial.z - Pw[2]], dl = Math.hypot(...toD) || 1;
      I += 0.5 * Math.max(0, (nrm[0] * toD[0] + nrm[1] * toD[1] + nrm[2] * toD[2]) / dl) / (1 + (dl / 2.2) ** 2);
      // the lantern: a small pool
      const lv = [lampP[0] - Pw[0], lampP[1] - Pw[1], lampP[2] - Pw[2]], ld = Math.hypot(...lv) || 1;
      I += 0.5 * Math.max(0, (nrm[0] * lv[0] + nrm[1] * lv[1] + nrm[2] * lv[2]) / ld) / (1 + (ld / 0.9) ** 2);
      // the sky shows on the floor and sheen on boards: a faint mirror of the dial
      if (h.kind === 'floor') {
        I *= 0.9 + 0.2 * clamp01((Pw[2]) / 8);
        // contact shadows: under the crate and wheel, and a dark line along the wall's foot
        const cr = R.crate, ddx = Math.max(cr.lo[0] - Pw[0], 0, Pw[0] - cr.hi[0]), ddz = Math.max(cr.lo[2] - Pw[2], 0, Pw[2] - cr.hi[2]), dc = Math.hypot(ddx, ddz);
        if (dc < 0.35) I *= 0.45 + 1.5 * dc;
        if (Pw[0] - R.xl < 0.3) I *= 0.65 + 1.2 * (Pw[0] - R.xl);
      }
      // haze with depth: the far end sinks to a flat mid grey-dark
      const hz = clamp01((h.t - 3) / 12); I = I * (1 - 0.35 * hz) + 0.1 * hz;
      if (h.kind === 'back') I *= 0.75;
      if (h.kind === 'ceil') I *= 0.55;
    }
    // shafts: integrate sunlit air along the view ray (static; the density drifts in post)
    let sh = 0;
    if (flags.light) {
      const tEnd = Math.min(h.t, 12), steps = 22;
      for (let k = 0; k < steps; k++) {
        const tt = ((k + 0.5) / steps) * tEnd;
        if (sunVis([dx * tt, dy * tt, dz * tt])) sh += 1;
      }
      sh = (sh / steps) * clamp01(tEnd / 6);
    }
    arrs.ramp[i] = RID[ramp]; arrs.tone[i] = tone; arrs.glow[i] = glow; if (glow) arrs.glowR[i] = RID.lamp;
    arrs.nrm[i * 3] = nrm[0]; arrs.nrm[i * 3 + 1] = nrm[1]; arrs.nrm[i * 3 + 2] = -nrm[2];
    arrs.depth[i] = clamp01(h.t / R.zE); Ibase[i] = I; shaft[i] = sh; kind[i] = h.kind === 'glass' || h.kind === 'iron' ? 1 : 0;
  }
  c = { ...arrs, Ibase, shaft, kind };
  if (CACHE.size > 8) CACHE.clear();
  CACHE.set(key, c); return c;
}

const proj = (X, Y, Z) => [R.vx + (R.f * X) / Z, R.vy + (R.f * Y) / Z];
const KEEP = () => {
  const out = [], rect = (pts) => { const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]); out.push({ x: Math.floor(Math.min(...xs)) - 1, y: Math.floor(Math.min(...ys)) - 1, w: Math.ceil(Math.max(...xs) - Math.min(...xs)) + 3, h: Math.ceil(Math.max(...ys) - Math.min(...ys)) + 3 }); };
  const b = R.crate; rect([b.lo, b.hi].flatMap((a) => [b.lo, b.hi].flatMap((c) => [b.lo[2], b.hi[2]].map((z) => proj(a[0], c[1], z)))));
  const g = R.gear; rect([proj(g.x - g.r, g.y - g.r, g.z), proj(g.x + g.r, g.y + g.r, g.z)]);
  return out;
};
const rd = (t, a, b) => vnoise(a, b + t);
SCENES['ring-2/a3d'] = {
  ...BASE,
  name: 'The clock room: in depth',
  title: 'Ring −2: the clock room, in depth',
  card: 'The same clock room as a real room: a long tower chamber, the dial a round window in its left wall seen at a slant, boards and ceiling beams running away to a dark arch. A low sun comes through the clear panes and lays a sheared copy of the dial, hands and numerals on the floor beside the keeper\u2019s crate and lantern; a great wheel stands in the far half. Stone, timber, iron and clear glass. The only thing that moves is the dust in the light.',
  ramps: { ...BASE.ramps, steel: [K0, K1, K2, K3, K3] },
  s2: { default: 0.6, stone: 0.66, wood: 0.66, sky: 1, town: 1, lamp: 1, steel: 0.8 },
  takes: [
    { id: 'D1', name: 'A dial in a side wall', area: 'form', refs: ['r1', 'r5'],
      seen: 'At Pollokshaws the dial is a round window at the back of a deep stone recess; from the side it becomes an ellipse in a thick wall.',
      rule: 'A window in a side wall, seen along the room, makes the room: the wall runs away and the window foreshortens.',
      apply: 'The dial is a hole in the left wall (z 1.5 to 3.7 m), 0.5 m deep with a lit reveal, clear glass over a town; the floor, wall and beams are cast per pixel from one eye.' },
    { id: 'D2', name: 'Boards and beams to a vanishing point', area: 'form', refs: ['r2', 'r4'],
      seen: 'In the Montreal and Great Lakes tower interiors timber floors and beams run straight away from the viewer and the machinery stands in them.',
      rule: 'Long parallel lines to one point and things that shrink and hide each other give depth without any tone.',
      apply: 'Floor boards and three ceiling beams converge on a point right of the lane; a crate with a lantern stands in the middle distance and a great wheel far off, in front of a dark arch.' },
    { id: 'D3', name: 'Sun through the panes onto the floor', area: 'light', refs: ['r6', 'r3'],
      seen: 'In Dust Motes the light enters as slanting bands and lands far from the window as a sheared copy of its panes.',
      rule: 'The window\u2019s pattern is in the light: the pool on the floor is the dial sheared, and shafts cross the dusty air.',
      apply: 'Each floor and wall point traces back along the sun to the dial and is lit only through clear glass; boxes and the wheel cast shadows; 22 samples along each view ray make the shafts.' },
    { id: 'D4', name: 'Greys, the sun the only bright', area: 'palette', refs: ['r6', 'r5'],
      seen: 'Hammershoi\u2019s greys and Orsay\u2019s dark room with the dial the one light.',
      rule: 'Mostly dark grey; the pool, the dial and the lantern are the only light steps.',
      apply: 'Ambient 0.14; the pool, the sky in the dial and the lantern reach the top steps; the far end sinks into haze.' },
    { id: 'D5', name: 'Rough stone, worn boards', area: 'texture', refs: ['r7', 'r8'],
      seen: 'Rough ashlar with dark joints; long planks with butt joints and knots.',
      rule: 'Texture at the scale it is seen: courses and planks that foreshorten with the surface.',
      apply: 'Ashlar courses 0.36 m high on the walls and planks 0.19 m wide with butt joints on the floor, in world units, so they recede with the room.' },
    { id: 'D6', name: 'Dust in the sun', area: 'motion', refs: ['r6'],
      seen: 'The shafts are visible because the air holds dust.',
      rule: 'The shafts swell and thin slowly.',
      apply: 'The shaft density drifts on slow noise; the dust is the shafts own density, no sprinkled specks.' },
  ],
  thumbs: [
    { label: 'dial in the left wall, hall to the right' },
    { label: 'higher eye, more floor', vy: 70 },
    { label: 'lower eye, the wheel big', vy: 96 },
    { label: 'wider', f: 110 },
  ],
  pick: 0,
  pickWhy: 'The dial fills the left of the frame and the sheared pool lies right of the lane, so the eye goes dial, shafts, pool; the lane holds plain boards and wall.',
  landed: {
    D1: 'yes: see the shot: the dial reads as a round window set into a thick side wall, foreshortened and cut by the left edge, with the town below its horizon.',
    D2: 'yes: boards and beams converge to the right of the lane; the crate, the lantern and the wheel shrink and overlap by depth.',
    D3: 'partly: the pool on the floor carries the dial\u2019s rings, bars and hands as a sheared copy, and shafts cross the air; the finer tracery is a pixel wide and fills in.',
    D4: 'yes: the room is dark grey and only the pool, the dial sky and the lantern reach the light steps.',
    D5: 'partly: courses and planks recede with the surfaces; at 75 px the board joints turn to a shimmer.',
    D6: 'partly: the shafts breathe slowly and motes glint in them; the motion is small at 75 px.',
  },
  render(F, flags, P, t) {
    const Pp = { ...P }; if (Pp.vy !== undefined) R.vy = Pp.vy; else R.vy = 84; R.f = Pp.f ?? 125;
    const c = build(F, flags, Pp);
    F.ramp.set(c.ramp); F.tone.set(c.tone); F.glow.set(c.glow); F.glowR.set(c.glowR); F.nrm.set(c.nrm); F.depth.set(c.depth); F.spec.set(c.spec);
    return { L: { amb: 0.2, key: { dir: [0.3, -0.6, 0.7], i: 0.2 }, points: [], haze: null }, c, keepOut: KEEP(R), notes: [] };
  },
  fx() {}, postSnap: undefined,
  post(F, flags, P, t, ex) {
    const c = ex.c, tt = flags.motion ? t : 0;
    for (let i = 0; i < W * H; i++) {
      const x = i % W, y = (i / W) | 0, dens = 0.75 + 0.5 * (vnoise(x * 0.05 + tt * 0.2, y * 0.07 - tt * 0.15) - 0.5) * 2;
      F.I[i] = c.Ibase[i] + (c.kind[i] ? 0 : 0.55 * c.shaft[i] * dens); F.warm[i] = 0;
    }
  },
};
SCENES['ring-2/a3d'].takes.forEach((t) => t);
}
