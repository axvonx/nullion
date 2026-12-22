// internet/a3d — assembled from the scratch kit + body (r4-top). Wrapped in a block so helpers stay private.
{
// ---- small drawing kit (shared text, pasted at the top of each version file by the build script) -------------------
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
// signed distance (positive inside) of a simple polygon [[x,y],...]
const polyD = (pts) => {
  const n = pts.length;
  return (x, y) => {
    let inside = false, md = 1e9;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const [ax, ay] = pts[j], [bx, by] = pts[i];
      if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
      const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1, tt = clamp01(((x - ax) * dx + (y - ay) * dy) / l2);
      const ex = ax + dx * tt - x, ey = ay + dy * tt - y, d = ex * ex + ey * ey;
      if (d < md) md = d;
    }
    return inside ? Math.sqrt(md) : -Math.sqrt(md);
  };
};
const bboxOf = (pts, pad = 2) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return [x0 - pad, y0 - pad, x1 + pad, y1 + pad]; };
const ellD = (cx, cy, rx, ry) => (x, y) => (1 - Math.hypot((x - cx) / rx, (y - cy) / ry)) * Math.min(rx, ry);
const capD = (ax, ay, bx, by, r0, r1 = r0) => (x, y) => {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1, t = clamp01(((x - ax) * dx + (y - ay) * dy) / l2);
  return lerp(r0, r1, t) - Math.hypot(x - (ax + dx * t), y - (ay + dy * t));
};
// a solid region: ramp name, base tone, optional per-pixel tone fn(x,y,h) and texture fn when flags.tex
function fillShape(F, fl, box, dist, ramp, o = {}) {
  const { tone = 0, tf, spec = 0, bevel = 2, depth = 0.5, relief = 1, glow = 0, gr = '' } = o;
  shape(F, fl, box, dist, (x, y, h, m, f) => { m.r = typeof ramp === 'function' ? ramp(x, y, h, f) : ramp; m.t = tone + (tf ? tf(x, y, h, f) : 0); m.s = spec; if (glow) { m.g = typeof glow === 'function' ? glow(x, y) : glow; m.gr = gr || m.r; } }, { bevel, depth, relief });
}
const fillPoly = (F, fl, pts, ramp, o = {}) => fillShape(F, fl, bboxOf(pts), polyD(pts), ramp, o);
const fillRectS = (F, fl, x0, y0, x1, y1, ramp, o = {}) => fillShape(F, fl, [x0, y0, x1, y1], rectD(x0, y0, x1, y1), ramp, o);
// darken or lighten the lit result inside a region (cast shadows, light pools), after the light pass
function relightRegion(F, box, dist, k, add = 0) {
  const x0 = Math.max(0, Math.floor(box[0])), y0 = Math.max(0, Math.floor(box[1])), x1 = Math.min(W, Math.ceil(box[2])), y1 = Math.min(H, Math.ceil(box[3]));
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const d = dist(x + 0.5, y + 0.5); if (d <= 0) continue; const w = clamp01(d / 1.2), i = y * W + x; F.I[i] = lerp(F.I[i], F.I[i] * k + add, w); }
}
const clipNote = (take, x, y, w, h, text) => { const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y)), x1 = Math.min(W, Math.round(x + w)), y1 = Math.min(H, Math.round(y + h)); return { take, x: x0, y: y0, w: Math.max(3, x1 - x0), h: Math.max(3, y1 - y0), text }; };
// ramps: shadow, mid (the true colour, at about 0.68 of the ramp), highlight; n steps
const hx = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const toHex = (c) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function mk(sh, mid, hi, n = 7) {
  const a = hx(sh), b = hx(mid), c = hx(hi), m = Math.round(0.68 * (n - 1)), out = [];
  for (let k = 0; k < n; k++) out.push(toHex(k <= m ? mix3(a, b, k / m) : mix3(b, c, (k - m) / (n - 1 - m))));
  return out;
}
// the in-game ramp of a material: same hue family, quieter (mixed toward `to`, scaled)
const quiet = (ramp, to, k = 0.4, sc = 0.82) => ramp.map((h) => toHex(mix3(hx(h), hx(to), k).map((v) => v * sc)));

const relightPoly = (F, pts, k, add = 0) => relightRegion(F, bboxOf(pts, 2), polyD(pts), k, add);

// mirror the whole buffered frame left to right (a thumbnail's alternative composition); call last in post
function mirrorF(F) {
  for (let y = 0; y < H; y++) for (let x = 0; x < W / 2; x++) {
    const a = y * W + x, b = y * W + (W - 1 - x);
    for (const k of ['ramp', 'tone', 'glow', 'glowR', 'spec', 'depth', 'I', 'warm']) { const t = F[k][a]; F[k][a] = F[k][b]; F[k][b] = t; }
  }
}
// ---- shared 3D helpers (pasted before a depth version): pinhole camera, per-pixel plane faces ----------------------------
// ---- the camera: a pinhole at eye height 1.7 m looking down the street (X right, Y down from the eye, Z away) --------
let VX = 205, VY = 82, FOC = 126, EYE = 1.7, ZMAX = 70;
const sxp = (X, Z) => VX + (FOC * X) / Z, syp = (Y, Z) => VY + (FOC * Y) / Z;
// write one pixel of a surface seen at world (X,Y,Z) with world normal N
function put(F, i, m, Z, N, o) {
  const rid = RID[m.r]; if (rid === undefined) throw new Error('browser/b3d: unknown ramp ' + m.r);
  F.ramp[i] = rid; F.tone[i] = m.t; F.spec[i] = m.s; F.depth[i] = clamp01(Math.pow(Z / ZMAX, 1.15)); F.glow[i] = 0;
  if (o === 'sh') { F.nrm[i * 3] = 0.7; F.nrm[i * 3 + 1] = 0.7; F.nrm[i * 3 + 2] = 0.1; return; }
  F.nrm[i * 3] = N[0]; F.nrm[i * 3 + 1] = N[1]; F.nrm[i * 3 + 2] = -N[2];
}
const inPoly = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [ax, ay] = pts[j], [bx, by] = pts[i]; if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) c = !c; } return c; };
const MM = { r: '', t: 0, s: 0 };
// one flat face: world points (coplanar), its normal, and mat(X,Y,Z,m) (return false to leave the pixel alone)
function face(F, fl, P3, N, mat, o = {}) {
  for (const p of P3) if (p[2] < 0.6) return;
  const sp = P3.map(([X, Y, Z]) => [sxp(X, Z), syp(Y, Z)]), [bx0, by0, bx1, by1] = bboxOf(sp, 1);
  const d = N[0] * P3[0][0] + N[1] * P3[0][1] + N[2] * P3[0][2];
  const x0 = Math.max(0, Math.floor(bx0)), x1 = Math.min(W, Math.ceil(bx1)), y0 = Math.max(0, Math.floor(by0)), y1 = Math.min(H, Math.ceil(by1));
  const cool = o.cool;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    if (!inPoly(sp, x + 0.5, y + 0.5)) continue;
    const dx = (x + 0.5 - VX) / FOC, dy = (y + 0.5 - VY) / FOC, den = N[0] * dx + N[1] * dy + N[2]; if (Math.abs(den) < 1e-5) continue;
    const t = d / den; if (t <= 0) continue;
    MM.r = ''; MM.t = o.tone ?? 0; MM.s = 0;
    if (mat(dx * t, dy * t, t, MM) === false) continue;
    if (cool && !MM.r.endsWith('_c')) MM.r += '_c';
    put(F, y * W + x, MM, t, N);
  }
}
const mkm = (r, tone = 0, tf) => (X, Y, Z, m) => { m.r = r; m.t = tone + (tf ? tf(X, Y, Z, m) : 0); };
// anti-aliased fade for fine texture: 1 when a texel is several pixels across, 0 when it is under a pixel
const fadeAt = (Z, size) => clamp01(1 - (Z * Z / (FOC * EYE)) / size * 0.9) * clamp01(size * FOC / Z / 1.5);

const RAMPS = {
  sky: mk('#2f6fb8', '#8ccaf0', '#f2fbff', 8), cloud: mk('#9db6cf', '#e4eff8', '#ffffff', 6),
  seaF: mk('#1d4f86', '#3f86b8', '#9bd0e0', 7), seaN: mk('#16524c', '#3a9a8a', '#a8e0d0', 7),
  foam: mk('#86b0c0', '#e8f4f2', '#ffffff', 5), wet: mk('#25262a', '#5a5856', '#9a948c', 6),
  shingle: mk('#4a4540', '#a39b8e', '#eee6d2', 7), grass: mk('#244a2c', '#5c9440', '#d2e88e', 7),
  brick: mk('#44201e', '#a2452e', '#ecaa78', 7), slate: mk('#1c2430', '#4a5666', '#a2b0c0', 6),
  white: mk('#667890', '#e7ecef', '#ffffff', 6), hull: mk('#0a0c10', '#222930', '#5c6c7c', 5),
  hullR: mk('#3a0f0f', '#a52d28', '#e96a55', 5), buff: mk('#5a4a2a', '#c9a45c', '#f6e2a8', 5),
  deck: mk('#3c2e22', '#8a7152', '#d8c08c', 5), rope: mk('#14100c', '#5c4126', '#cf9d52', 6),
  rock: mk('#241613', '#6a3a2e', '#c8825c', 7), trench: mk('#141313', '#34302e', '#69625a', 5),
  glass: mk('#1a2230', '#587a9c', '#d4eaff', 5), door: mk('#0c0a0a', '#2a2018', '#5a4632', 4),
};
// Light plan: a clear late afternoon; the sun is low over the sea at upper left and a little ahead, so the surf, the wet
// sand and the glitter path are the bright band at left, the station's sea-facing wall and its dish catch warm light (the
// brightest things, right of the cursor lane), and everything turned toward us (the station front, the marker posts'
// fronts, the boulders' near sides) falls into cool shade with long shadows thrown toward the viewer and to the right.
// The shingle is mid-value in the lane. Warm brick and rock against cool blue sea and sky; in the game pass (S2) it dims 0.84.
const RN = Object.keys(RAMPS), RAMPS_ALL = {};
for (const k of RN) RAMPS_ALL[k] = RAMPS[k];
for (const k of RN) RAMPS_ALL[k + '~s2'] = quiet(RAMPS[k], k === 'cloud' ? '#4c6c8c' : k === 'sky' || k === 'seaF' || k === 'seaN' ? '#40607e' : '#4a4a4c', 0.38, 0.84);
ZMAX = 160;
const GY = EYE;
const SUNL = [-0.7, -0.45, 0.55];            // toward the sun: left, up, away
const Xs = (Z) => -4.5 + 0.13 * Z + 0.7 * Math.sin(Z * 0.09);   // the waterline
const CAB = [[-9, 1.5], [-2.2, 5], [2.4, 10], [5.2, 15], [6.6, 19.5]];   // the cable trench, in the ground plane
function cabD(X, Z) { let md = 1e9; for (let i = 0; i + 1 < CAB.length; i++) { const [ax, az] = CAB[i], [bx, bz] = CAB[i + 1], dx = bx - ax, dz = bz - az, t = clamp01(((X - ax) * dx + (Z - az) * dz) / (dx * dx + dz * dz)), d = Math.hypot(X - ax - dx * t, Z - az - dz * t); if (d < md) md = d; } return md; }
const ST = { x0: 6.8, x1: 14.8, z0: 20, z1: 26, h: 4.3 };
const POSTS = []; for (let k = 0; k < 5; k++) { const Z = 6 + k * 2.9, i = Math.min(CAB.length - 2, Math.floor(k * 0.7)); POSTS.push([cabX(Z) + 1.1, Z]); }
function cabX(Z) { for (let i = 0; i + 1 < CAB.length; i++) { const [ax, az] = CAB[i], [bx, bz] = CAB[i + 1]; if (Z >= az && Z <= bz) return ax + ((bx - ax) * (Z - az)) / (bz - az); } return CAB[CAB.length - 1][0]; }
const ROCKS = [[3.2, 7.2, 0.7], [-0.4, 10.5, 0.55], [8.6, 6.5, 0.5], [10.4, 13, 0.9], [1.8, 15, 0.6], [-2.4, 13.5, 0.5]];

// a boulder as a lumpy ellipsoid lit per pixel: the sun is low over the sea behind it, so the near face is cool and dark
// and a warm rim catches the upper left; cracks and a lichen patch break it up
function rock(F, fl, X, Z, rr) {
  const cx = sxp(X, Z), cy = syp(GY - rr * 0.5, Z), pr = (FOC * rr) / Z, rx = pr * 1.2, ry = pr * 0.85, d = clamp01(Z / ZMAX);
  for (let y = Math.max(0, Math.floor(cy - ry - 2)); y < Math.min(H, Math.ceil(cy + ry + 2)); y++) for (let x = Math.max(0, Math.floor(cx - rx - 2)); x < Math.min(W, Math.ceil(cx + rx + 2)); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, nz0 = 1 - u * u - v * v, lump = 0.12 * (vnoise(x / (pr * 0.6 + 1) + X * 7, y / (pr * 0.6 + 1) + Z) - 0.5);
    if (nz0 + lump <= 0) continue;
    const nz = Math.sqrt(Math.max(0.02, nz0)), i = y * W + x;
    MM.r = 'rock'; MM.s = 0.15; MM.t = 0.04 + 0.12 * (1 - nz) - 0.2 * (u * 0.4 + v * 0.55) + (fl.tex ? (hash2(Math.floor(x / 2), Math.floor(y / 2)) - 0.5) * 0.06 : 0);
    if (fl.tex && vnoise(x * 0.4 + X, y * 0.4) > 0.72) MM.t -= 0.12;                   // a crack
    if (fl.tex && vnoise(x * 0.25 + 9, y * 0.25 + Z) > 0.7 && v < 0) { MM.r = 'grass'; MM.t = -0.2; }   // lichen
    F.ramp[i] = RID[MM.r]; F.tone[i] = MM.t; F.spec[i] = MM.s; F.depth[i] = d; F.glow[i] = 0;
    F.nrm[i * 3] = u + lump * 2; F.nrm[i * 3 + 1] = v; F.nrm[i * 3 + 2] = nz;
  }
}
const hull = (pts) => { pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = []; for (const p of pts) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); } for (const p of pts.slice().reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); } return lo.slice(0, -1).concat(up.slice(0, -1)); };
function render(F, fl, P, t) {
  const tt = fl.motion ? t : 0; VX = P.vx ?? 215; VY = P.vy ?? 86; FOC = P.f ?? 124;
  // ---- sky: a low sun's warm glow at upper left
  for (let y = 0; y < Math.min(H, Math.ceil(VY + 1)); y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, u = y / VY, g = Math.exp(-(((x - 40) / 120) ** 2 + ((y - 4) / 60) ** 2));
    MM.r = 'sky'; MM.s = 0; MM.t = -0.14 + 0.38 * sstep(0, 1, u) + 0.2 * g;
    const c = vnoise(x / 60 + tt * 0.01, y / 8 + 5) * 0.6 + vnoise(x / 22 + tt * 0.02, y / 4) * 0.3 * (fl.tex ? 1 : 0.4);
    if (c > 0.62 && y < VY * 0.55) { MM.r = 'cloud'; MM.t = (c - 0.62) * 1.2 - 0.05 + 0.2 * g; }
    put(F, i, MM, ZMAX * 1.4, [0, 0, -1]);
  }
  // far headland (right of the lane), hazy, and the cable ship off the swell at left
  for (let x = 232; x < W; x++) { const top = VY - 3 - 7 * vnoise(x / 34, 2) - 4 * sstep(232, 300, x); for (let y = Math.floor(top); y < VY + 1; y++) { MM.r = y < top + 2 ? 'grass' : 'slate'; MM.t = 0.1 - (y - top) * 0.01; MM.s = 0; put(F, y * W + x, MM, ZMAX * 0.9, [0, 0, -1]); } }
  // ---- the ground: sea, surf, wet sand, shingle, trench, dune grass; each pixel is a point on the ground plane
  for (let y = Math.floor(VY); y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, dyp = y + 0.5 - VY; if (dyp < 0.3) { MM.r = 'seaF'; MM.t = 0.0; MM.s = 0; put(F, i, MM, ZMAX, [0, -1, 0]); continue; }
    const Z = (FOC * GY) / dyp, X = ((x + 0.5 - VX) * Z) / FOC, d = X - Xs(Z), fz = Z * Z / (FOC * GY);   // fz: metres of ground per pixel
    MM.s = 0;
    if (d < 0) {
      const s = -d, near = Math.exp(-s / 16), fa = clamp01(1 - fz / 1.4);
      MM.r = s < 14 ? 'seaN' : 'seaF'; MM.t = -0.16 + 0.26 * near + (fl.tex ? Math.sin(s * 1.3 + Z * 0.08 + tt * 0.7) * 0.05 * fa : 0);
      // the glitter path under the sun, a soft bright band that the swell breaks up
      const gp = Math.exp(-(((x - 70) / 50) ** 2)) * (0.5 + 0.5 * Math.sin(Z * 0.35 + X * 0.15 - tt * 0.9)) * sstep(0, 14, y - VY);
      MM.t += 0.3 * gp; MM.s = 0.3;
      // breaking swell: lines of foam parallel to the shore, running in
      for (let w = 0; w < 3; w++) { const sw = (((tt * 0.12 + w / 3 + Z * 0.0015) % 1) * 15), q = Math.abs(s - sw), wd = 0.3 + 0.7 * (1 - sw / 15); if (q < Math.max(wd, fz * 0.7) * 0.9 && vnoise(Z * 0.5 + w * 7, 1) > 0.32) { MM.r = 'foam'; MM.t = 0.1 + 0.2 * (1 - sw / 15); MM.s = 0; } }
      if (s < 0.9 + 0.5 * Math.sin(Z * 0.5 + tt * 0.8)) { MM.r = 'foam'; MM.t = 0.12 + 0.18 * (1 - s); MM.s = 0; }
      if (s > 0.4 && cabD(X, Z) < 0.18 && s < 9) { MM.r = 'trench'; MM.t = -0.1; }
      put(F, i, MM, Z, [0, -1, 0]); continue;
    }
    let sh = false;
    const wet = d < 1.5 + 0.4 * Math.sin(Z * 0.4) ;
    const cd = cabD(X, Z), fa = fadeAt(Z, 0.075);
    const gX = 18 + 0.1 * Z + 4 * vnoise(Z * 0.07, 3);
    if (X > gX) { // dune grass
      MM.r = 'grass'; MM.t = -0.12 + 0.25 * vnoise(X * 0.5, Z * 0.5) + (hash2(Math.floor(X * 3), Math.floor(Z * 3)) - 0.5) * 0.1 * fadeAt(Z, 0.33) - 0.05 * sstep(0, 3, X - gX < 3 ? 3 - (X - gX) : 0);
      if (X - gX < 1.2) { MM.r = 'shingle'; MM.t = 0.0; }
    } else if (wet) { MM.r = 'wet'; MM.t = 0.0 + 0.1 * (1 - d / 1.5) + (fl.tex ? (hash2(Math.floor(X * 6), Math.floor(Z * 6)) - 0.5) * 0.08 * fa : 0); MM.s = 0.5; }
    else {
      const cell = 0.075, ci = Math.floor(X / cell), cj = Math.floor(Z / cell), hv = hash2(ci, cj);
      MM.r = 'shingle'; MM.t = -0.02 + (hv - 0.5) * 0.22 * fa + 0.05 * sstep(1.5, 5, d) - 0.04 * (1 - sstep(0, 5, d)) + (fl.tex ? (vnoise(X * 0.7, Z * 0.5) - 0.5) * 0.12 : 0);
    }
    // the trench: a dug channel with the cable's rope in it and a mound of shingle either side
    if (!wet && X <= gX) { if (cd < 0.2) { MM.r = cd < 0.07 ? 'rope' : 'trench'; MM.t = cd < 0.07 ? 0.0 + 0.2 * ((Math.floor(Z * 8) % 2) ? 1 : 0) * fadeAt(Z, 0.12) : -0.12; } else if (cd < 0.45) { MM.t += 0.1; } }
    else if (wet && cd < 0.14) { MM.r = 'rope'; MM.t = -0.1; }
    put(F, i, MM, Z, [0, -1, 0], sh ? 'sh' : undefined);
  }
  // ---- the draw list, far to near
  const jobs = [];
  jobs.push([160, () => { // the cable ship, far out on the swell (screen space)
    const sx0 = 52, sy0 = VY + 0.5, sw = 62, sh = 12, hullD = (x, y) => Math.min(rectD(sx0, sy0 - sh * 0.45, sx0 + sw, sy0 + 1)(x, y), (sw * 0.5 - Math.abs(x - sx0 - sw * 0.5)) * 1.2 + (y - sy0 + sh * 0.45) * 0.2 + 4);
    fillShape(F, fl, [sx0 - 2, sy0 - sh, sx0 + sw + 2, sy0 + 2], hullD, 'hullR', { bevel: 1.2, depth: 0.95, tone: -0.05 });
    fillRectS(F, fl, sx0 + 1, sy0 - sh * 0.45 - 0.3, sx0 + sw - 1, sy0 - sh * 0.45 + 1.2, 'hull', { bevel: 0.6, depth: 0.95 });
    fillRectS(F, fl, sx0 + 8, sy0 - sh, sx0 + 22, sy0 - sh * 0.45, 'white', { bevel: 1, depth: 0.95, tone: 0.05 });
    fillRectS(F, fl, sx0 + 10, sy0 - sh * 0.9, sx0 + 20, sy0 - sh * 0.7, 'glass', { bevel: 0.6, depth: 0.95 });
    fillRectS(F, fl, sx0 + sw - 14, sy0 - sh * 1.15, sx0 + sw - 12, sy0 - sh * 0.45, 'hull', { bevel: 0.5, depth: 0.95 });
    fillRectS(F, fl, sx0 + sw - 20, sy0 - sh * 1.15, sx0 + sw - 8, sy0 - sh * 1.05, 'hull', { bevel: 0.5, depth: 0.95 });
  }]);
  // the landing station: sea-facing wall in warm sun, front in shade, a parapet cap, chimney, mast and dish
  jobs.push([ST.z1, () => {
    const { x0, x1, z0, z1, h } = ST, top = GY - h;
    const brick = (X, Y, Z, m, u) => { const hg = GY - Y, fd = fadeAt(Z, 0.1), row = Math.floor(hg / 0.09), off = row & 1 ? 0.12 : 0; m.r = 'brick'; m.t = 0.0 + fd * ((hash2(Math.floor((u + off) / 0.24), row) - 0.5) * 0.14 - ((hg / 0.09) % 1 < 0.2 ? 0.1 : 0) - ((((u + off) / 0.24) % 1) < 0.1 ? 0.08 : 0)); };
    face(F, fl, [[x0, GY, z0], [x0, top, z0], [x0, top, z1], [x0, GY, z1]], [-1, 0, 0], (X, Y, Z, m) => {
      const hg = GY - Y, u = Z - z0; brick(X, Y, Z, m, Z); m.t += 0.08;
      if (hg > h - 0.3) { m.r = 'buff'; m.t = 0.12; return; }
      if (hg < 0.35) { m.r = 'rock'; m.t = -0.1; return; }
      const q = ((u - 0.9) % 1.8 + 1.8) % 1.8; if (u > 0.5 && u < 5.5 && hg > 1.4 && hg < 3.0 && q > 0.4 && q < 1.3) { m.r = 'glass'; m.t = 0.1; m.s = 0.6; return; }
    }, {});
    face(F, fl, [[x0, GY, z0], [x0, top, z0], [x1, top, z0], [x1, GY, z0]], [0, 0, -1], (X, Y, Z, m) => {
      const hg = GY - Y; brick(X, Y, Z, m, X); m.t -= 0.06; m.r = 'brick';
      if (hg > h - 0.3) { m.r = 'buff'; m.t = 0.0; return; }
      if (hg < 0.35) { m.r = 'rock'; m.t = -0.2; return; }
      if (X > x0 + 1.4 && X < x0 + 2.8 && hg < 2.4) { m.r = 'door'; m.t = 0.0; return; }
      if (X > x0 + 4.4 && X < x0 + 6.4 && hg > 1.3 && hg < 3.0) { m.r = 'glass'; m.t = -0.02; return; }
    }, {});
    // a chimney and the dish on its mast
    face(F, fl, [[x0 + 5.5, top, z0 + 1.5], [x0 + 5.5, top - 1.6, z0 + 1.5], [x0 + 6.6, top - 1.6, z0 + 1.5], [x0 + 6.6, top, z0 + 1.5]], [0, 0, -1], (X, Y, Z, m) => { brick(X, Y, Z, m, X); m.t -= 0.06; }, {});
    const mx = x0 + 2.0, mz = z0 + 2.5, bx = sxp(mx, mz), by = syp(top, mz), ty = syp(top - 3.4, mz), r = (FOC * 1.1) / mz;
    fillRectS(F, fl, bx - 0.6, ty, bx + 0.6, by, 'hull', { bevel: 0.5, depth: mz / ZMAX });
    fillShape(F, fl, [bx - r - 1, ty - r - 1, bx + r + 1, ty + r + 1], ellD(bx - 0.5, ty - 1, r * 0.8, r), 'white', { bevel: r * 0.7, depth: mz / ZMAX, tone: 0.1 });
    fillRectS(F, fl, bx + 0.6, ty - 1, bx + 2.6, ty, 'hull', { bevel: 0.4, depth: mz / ZMAX });
  }]);
  // the markers along the cable: banded posts, lit on the sea side, in shade on the front
  for (const [px, pz] of POSTS) jobs.push([pz, () => {
    const w = 0.14, h = 1.15, top = GY - h;
    face(F, fl, [[px - w, GY, pz], [px - w, top, pz], [px - w, top, pz + w * 2], [px - w, GY, pz + w * 2]], [-1, 0, 0], (X, Y, Z, m) => { m.r = Math.floor((GY - Y) / 0.22) % 2 ? 'white' : 'hullR'; m.t = 0.16; }, {});
    face(F, fl, [[px - w, GY, pz], [px - w, top, pz], [px + w, top, pz], [px + w, GY, pz]], [0, 0, -1], (X, Y, Z, m) => { m.r = Math.floor((GY - Y) / 0.22) % 2 ? 'white' : 'hullR'; m.t = -0.14; }, {});
    face(F, fl, [[px - w, top, pz], [px + w, top, pz], [px + w, top, pz + w * 2], [px - w, top, pz + w * 2]], [0, -1, 0], mkm('white', 0.2), {});
  }]);
  // boulders: warm red rock, lit on the sea side, dark under and in front
  for (const [rx, rz, rr] of ROCKS) jobs.push([rz, () => rock(F, fl, rx, rz, rr)]);
  // a length of driftwood along the tideline
  jobs.push([13, () => { const a = [sxp(0.4, 13), syp(GY - 0.12, 13)], b = [sxp(3.6, 13.8), syp(GY - 0.12, 13.8)]; fillShape(F, fl, [a[0] - 3, a[1] - 4, b[0] + 3, b[1] + 4], capD(a[0], a[1], b[0], b[1], Math.max(0.8, (FOC * 0.13) / 13)), 'deck', { bevel: 1.2, depth: 13 / ZMAX }); }]);
  // a coil of cable and a drum near us, the subject of the shot
  jobs.push([3.4, () => { const z = 3.4, cx = sxp(5.4, z), cy = syp(GY - 0.1, z), r = (FOC * 0.85) / z; fillShape(F, fl, [cx - r - 1, cy - r * 0.45, cx + r + 1, cy + r * 0.3], ellD(cx, cy, r, r * 0.3), 'rope', { bevel: r * 0.3, depth: z / ZMAX, tone: 0.05, tf: (x, y) => (fl.tex && Math.floor(((x - cx) + (y - cy) * 3) / 2) % 2 ? 0.14 : 0) }); fillShape(F, fl, [cx - r * 0.5 - 1, cy - r * 0.2, cx + r * 0.5 + 1, cy + r * 0.2], ellD(cx, cy, r * 0.5, r * 0.15), 'trench', { bevel: 1, depth: z / ZMAX, tone: -0.1 }); }]);
  jobs.sort((a, b) => b[0] - a[0]);
  for (const j of jobs) j[1]();
  const L = { amb: 0.36, key: { dir: [-0.7, -0.45, -0.55], i: 0.8 }, points: [], haze: { pos: 0.72, amt: 0.45 } };
  const notes = [
    clipNote('IA1', Math.max(0, sxp(ST.x0, ST.z0) - 6), syp(GY - ST.h, ST.z0) - 12, 50, 44, 'the landing station, sea wall in sun'),
    clipNote('IA2', 160, 120, 100, 44, 'the cable in its trench runs to the station'),
    clipNote('IA3', 0, 74, 120, 40, 'the glitter path and the dark far sea'),
    clipNote('IA4', 200, 120, 90, 48, 'markers throw long shadows toward us'),
    clipNote('IA5', 230, 130, 60, 36, 'warm rock against cool sea'),
    clipNote('IA6', 20, 110, 120, 50, 'surf lines run in'),
    clipNote('IA7', 100, 130, 120, 40, 'shingle cells fade with distance'),
    clipNote('IA9', 52, 58, 64, 20, 'the cable ship out on the swell'),
    clipNote('IA8', 0, 90, 150, 70, 'the swell breaks in lines'),
  ];
  return { L, G: { tt }, notes, keepOut: [{ x: 48, y: 56, w: 70, h: 20 }, { x: 0, y: 100, w: 100, h: 60 }] };
}
function post(F, fl, P, t, ex) {
  if (!fl.light) return;
  // shadows fall away from the sun: toward us and to the right
  const dir = [0.7 / 0.45, -0.55 / 0.45];       // ground offset per metre of height (X, Z)
  const cast = (x0, x1, z0, z1, h, k) => { const ox = dir[0] * h, oz = dir[1] * h, base = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], pts = base.concat(base.map(([X, Z]) => [X + ox, Z + oz])).map(([X, Z]) => [sxp(X, Math.max(0.9, Z)), syp(GY, Math.max(0.9, Z))]); relightPoly(F, hull(pts), k); };
  for (const [px, pz] of POSTS) cast(px - 0.14, px + 0.14, pz, pz + 0.28, 1.15, 0.45);
  for (const [rx, rz, rr] of ROCKS) { cast(rx - rr * 0.7, rx + rr * 0.7, rz - 0.2, rz + 0.2, rr * 1.05, 0.4); const cx = sxp(rx, rz), cy = syp(GY, rz), q = (FOC * rr) / rz; relightRegion(F, [cx - q * 1.4, cy - q * 0.4, cx + q * 1.4, cy + q * 0.4], ellD(cx, cy, q * 1.3, q * 0.3), 0.5); }
  cast(ST.x0, ST.x1, ST.z0, ST.z1, ST.h, 0.33);
  { const c = [sxp(ST.x0 + 3, ST.z0 - 3), syp(GY, ST.z0 - 3)]; relightRegion(F, [c[0] - 50, c[1] - 14, c[0] + 50, c[1] + 14], ellD(c[0], c[1], 46, 12), 1, 0.07); }   // a warm patch where the sun lands in front of the wall
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; F.I[i] *= 1 - 0.18 * F.depth[i] * F.depth[i]; }
}

SCENES['internet/a3d'] = {
  name: 'Cable landing: in depth',
  title: 'Internet: the cable landing beach, from the shingle',
  card: 'Where the net comes ashore, seen from eye height on the shingle: the waterline runs away to a far headland, the cable lies in its trench from the surf up the beach to the low brick landing station, banded marker posts and boulders throw long shadows toward us, and the cable ship rides far out on the swell under a low sun.',
  layer: 'internet',
  mode: 'full',
  ramps: RAMPS_ALL,
  s2: { default: 0.84 },
  takes: [
    { id: 'IA1', name: 'A low station at the end of the line', area: 'form', refs: ['r6', 'r1'], seen: 'Old red brick in even courses with pale mortar (r6); a dark low building on a bank (r1).', rule: 'One brick box with a buff parapet, door, window, a chimney and a dish on a mast; its sea wall in sun, its front in shade.', apply: 'Two faces cast per pixel from the camera, courses in world metres.' },
    { id: 'IA2', name: 'The cable in its trench, running away', area: 'form', refs: ['r7', 'r3'], seen: 'Twisted rope in a dark trench (r7, r3).', rule: 'A cable on the ground plane from the surf to the station, a dark channel with a rope line and a mound either side, shrinking with distance.', apply: 'The trench is a distance field on the ground plane, so it converges toward the station.' },
    { id: 'IA3', name: 'A low sun and its glitter path', area: 'light', refs: ['r1', 'r2', 'r10'], seen: 'Far water darker than the sky, surf the lightest thing on the ground (r1, r2, r10).', rule: 'A low warm sun at upper left; a soft glitter band under it on the sea; sea-facing walls lit, fronts in shade.', apply: 'Per-pixel normals from the faces and the sun vector; the sea tone gains a band near the sun azimuth.' },
    { id: 'IA4', name: 'Long shadows toward the viewer', area: 'light', refs: ['r2', 'r4'], seen: 'Rocks drop dark shadows away from the lit side (r2, r4).', rule: 'Posts, boulders and the station throw shadows toward us and to the right, longer than the objects.', apply: 'Ground shadows by projecting each object along the sun direction onto the ground plane.' },
    { id: 'IA5', name: 'Warm brick and rock, cool sea', area: 'palette', refs: ['r2', 'r3'], seen: 'Red-brown ledges against blue-green water (r2).', rule: 'Brick, rock and rope are the only warm colours; sea, sky and shingle are cool or neutral.', apply: 'Ramps reused from the base version.' },
    { id: 'IA6', name: 'Surf in lines, wet sand, then shingle', area: 'texture', refs: ['r5', 'r2', 'r1'], seen: 'Foam as broken lines at the water line (r5, r2).', rule: 'Foam lines parallel to the shore, broken by noise, thinner with distance; a wet dark band at the waterline.', apply: 'Everything measured as distance from a wavy shoreline on the ground plane.' },
    { id: 'IA7', name: 'Shingle cells that fade with distance', area: 'texture', refs: ['r8', 'r1'], seen: 'Pebbles read as small light and dark cells (r8).', rule: 'Pebbles are 13 cm cells in world units, fading to a flat tone when a cell is under a pixel.', apply: 'fadeAt() on the ground texture.' },
    { id: 'IA8', name: 'The swell runs in', area: 'motion', refs: ['r1', 'r4'], seen: 'The swell comes in as ranks that steepen and break (r1).', rule: 'Foam lines run toward the shore, the glitter path shimmers.', apply: 'Time-driven phases on the shore distance; the surf and the ship are keepOut.' },
    { id: 'IA9', name: 'Red hull, white house, far out', area: 'form', refs: ['r9'], seen: 'A cable ship with a red hull, white house and aft gantry (r9).', rule: 'A small red-hulled ship on the horizon at left.', apply: 'Drawn as a screen-space cut-out at the horizon.' },
  ],
  thumbs: [
    { label: 'the shingle, station at the end of the line' },
    { label: 'vanishing point further right', vx: 232 },
    { label: 'a lower horizon, wider lens', vy: 96, f: 108 },
    { label: 'the horizon higher', vy: 74, f: 136 },
  ],
  pick: 0,
  pickWhy: 'The shore runs to a vanishing point right of the lane; the lane is sea and plain shingle; the brightest things are the station wall and the dish.',
  landed: {
    IA1: 'partly: see the v3 shot.', IA2: 'partly: see the v3 shot.', IA3: 'partly: see the v3 shot.', IA4: 'partly: see the v3 shot.', IA5: 'partly: see the v3 shot.',
    IA6: 'partly: see the v3 shot.', IA7: 'partly: see the v3 shot.', IA8: 'partly: see the v3 shot.', IA9: 'partly: see the v3 shot.',
  },
  render, post,
};
}
