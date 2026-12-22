// Set-piece rebuilds: a tiny deferred renderer for pixel art.
// Every object is a distance shape (positive inside). The rasteriser turns distance into a bevel height, so every
// pixel gets a normal; materials give albedo, texture and specular; a light pass adds the key light, point lights,
// haze and shafts; the result snaps to the layer's palette with ordered dither. Spike code, this page only.
const { pal, kit, V4_LIBRARIES } = window.NULLION;
const ASSETS = window.SP_ASSETS;
const W = 300, H = 170, S = 3;
const TAU = Math.PI * 2;

// ---- noise ---------------------------------------------------------------------------------------------------------
const hash2 = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y) => vnoise(x, y) * 0.5 + vnoise(x * 2.03, y * 2.03) * 0.27 + vnoise(x * 4.1, y * 4.1) * 0.15 + vnoise(x * 8.3, y * 8.3) * 0.08;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

// ---- frame buffer --------------------------------------------------------------------------------------------------
// Shading is per material ramp (the clone's trick): a material names a short ramp of palette colours, light picks a
// step on it, and ordered dither only softens the step edges. Glows use their own ramps.
class Frame {
  constructor() {
    const N = W * H;
    this.nrm = new Float32Array(N * 3); this.ramp = new Int16Array(N); this.tone = new Float32Array(N);
    this.glow = new Float32Array(N); this.glowR = new Int16Array(N); this.spec = new Float32Array(N);
    this.depth = new Float32Array(N); this.I = new Float32Array(N); this.warm = new Float32Array(N);
  }
  clear() { this.nrm.fill(0); this.ramp.fill(0); this.tone.fill(0); this.glow.fill(0); this.glowR.fill(0); this.spec.fill(0); this.depth.fill(1); this.I.fill(0); this.warm.fill(0); for (let i = 0; i < W * H; i++) this.nrm[i * 3 + 2] = 1; }
}
let RID = null; // ramp name -> id for the scene being drawn
const MO = { r: '', t: 0, s: 0, g: 0, gr: '' };
// Draw a distance shape: dist(x,y) > 0 inside. mat(x,y,h,o,flags) sets o.r ramp, o.t tone, o.s spec, o.g/o.gr glow.
function shape(F, flags, box, dist, mat, o = {}) {
  const bw = o.bevel ?? 2, depth = o.depth ?? 0.5, k = o.relief ?? 1;
  const x0 = Math.max(0, Math.floor(box[0])), y0 = Math.max(0, Math.floor(box[1]));
  const x1 = Math.min(W, Math.ceil(box[2])), y1 = Math.min(H, Math.ceil(box[3]));
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const d = dist(x + 0.5, y + 0.5);
    if (d <= 0) continue;
    const i = y * W + x, h = Math.min(d, bw) / bw;
    let nx = 0, ny = 0;
    if (flags.light && d < bw + 1) {
      const c = (xx, yy) => Math.min(Math.max(dist(xx, yy), 0), bw) / bw;
      nx = -(c(x + 1.5, y + 0.5) - c(x - 0.5, y + 0.5)) * 0.5 * k * 1.6;
      ny = -(c(x + 0.5, y + 1.5) - c(x + 0.5, y - 0.5)) * 0.5 * k * 1.6;
    }
    const nl = Math.hypot(nx, ny, 1);
    F.nrm[i * 3] = nx / nl; F.nrm[i * 3 + 1] = ny / nl; F.nrm[i * 3 + 2] = 1 / nl;
    MO.r = ''; MO.t = 0; MO.s = 0; MO.g = 0; MO.gr = '';
    mat(x, y, h, MO, flags);
    const rid = RID[MO.r]; if (rid === undefined) throw new Error('unknown ramp ' + MO.r);
    F.ramp[i] = rid; F.tone[i] = MO.t; F.spec[i] = MO.s; F.depth[i] = depth;
    F.glow[i] = MO.g; if (MO.g > 0) { const g = RID[MO.gr]; if (g === undefined) throw new Error('unknown glow ramp ' + MO.gr); F.glowR[i] = g; }
  }
}
function setNormal(F, i, nx, ny, nz) { const l = Math.hypot(nx, ny, nz); F.nrm[i * 3] = nx / l; F.nrm[i * 3 + 1] = ny / l; F.nrm[i * 3 + 2] = nz / l; }
function addGlow(F, i, v, rampName) { if (v > F.glow[i]) { F.glow[i] = v; F.glowR[i] = RID[rampName]; } }

// ---- light pass ----------------------------------------------------------------------------------------------------
// L = { amb, key:{dir:[x,y,z], i}, points:[{x,y,z,i,r,warm}], haze:{pos, amt} }  (intensities are scalars)
function lightPass(F, flags, L) {
  const kd = L.key.dir, kl = Math.hypot(kd[0], kd[1], kd[2]), kx = kd[0] / kl, ky = kd[1] / kl, kz = kd[2] / kl;
  const hx = kx, hy = ky, hz = kz + 1, hl = Math.hypot(hx, hy, hz);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (!flags.light) { F.I[i] = 0.62; F.warm[i] = 0; continue; }
    const nx = F.nrm[i * 3], ny = F.nrm[i * 3 + 1], nz = F.nrm[i * 3 + 2];
    let I = L.amb + L.key.i * Math.max(0, nx * kx + ny * ky + nz * kz), Wm = 0;
    for (const p of L.points) {
      const dx = p.x - x, dy = p.y - y, dz = p.z, dd = Math.hypot(dx, dy, dz);
      if (dd > p.r) continue;
      const c = p.i * (1 - dd / p.r) ** 2 * Math.max(0, (nx * dx + ny * dy + nz * dz) / dd);
      I += c; if (p.warm) Wm += c;
    }
    if (F.spec[i] > 0) I += F.spec[i] * L.key.i * Math.max(0, (nx * hx + ny * hy + nz * hz) / hl) ** 20;
    F.I[i] = I; F.warm[i] = I > 0 ? Wm / I : 0;
  }
}

// ---- palette snap --------------------------------------------------------------------------------------------------
/** The page's colour depth: 2 (richer) unless the owner switched the page back to the game's palettes. */
// PAGE.depth / PAGE.dim: the pick bar's choice for this page's life (Lavish serves the page sandboxed, where
// localStorage throws and a reload forgets); the stored value is only the start-up default outside Lavish.
const PAGE = { depth: null, dim: null, cur: null }; // cur: the layer being compiled or drawn (its own Colours, page.js)
const DEPTH = () => { if (PAGE.cur !== null) { const v = lsGet('nullion.fidelity.depth.' + PAGE.cur); if (v !== null) return Number(v); } if (PAGE.depth !== null) return PAGE.depth; try { const v = localStorage.getItem('nullion.fidelity.depth'); return v === null ? 2 : Number(v); } catch { return 2; } };
const S2_DIM = 0.62; // the default in-game dim; see compileRamps
// The page's in-game dim choice (owner, 2026-12-20: "why are many of the setpieces dimmer…? add other versions"):
// 'game' = rule S2 as drawn (each version's dim ramps and scales), 'half' = halfway back to the drawn colours (every
// material scaled, the dim ramps set aside), 'off' = no dim. Read once per compile.
const DIM = () => { if (PAGE.dim !== null) return PAGE.dim; try { const v = localStorage.getItem('nullion.fidelity.dim'); return v === null ? 'game' : v; } catch { return 'game'; } };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);
function compileRamps(sc) {
  const snapHex = (h) => {
    const c = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    if (sc.customPal) { let best = sc.customPal[0], bd = 1e9; for (const p of sc.customPal) { const d = (p[0] - c[0]) ** 2 * 0.3 + (p[1] - c[1]) ** 2 * 0.59 + (p[2] - c[2]) ** 2 * 0.11; if (d < bd) { bd = d; best = p; } } return best; }
    if (sc.mode === 'full') return c;
    const a = new Uint8ClampedArray([c[0], c[1], c[2], 255]); pal.quantizeRow(a, 0, 1, 0, sc.mode, false); return [a[0], a[1], a[2]];
  };
  const names = Object.keys(sc.ramps), ids = {};
  const hexRGB = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  // a scene compiled at depth > 0 already holds its dense, snapped ramps (written back below): don't snap them again
  let list = names.map((n) => sc.ramps[n].map(sc._dense ? hexRGB : snapHex));
  // Colour depth (owner, 2026-12-20: "increase the color bit depth/variety just to make things more visible and
  // detailed"). At depth d every gap between neighbouring ramp colours gets 2^d - 1 solid in-between shades, mixed in
  // linear light: the colours the layer's own dithering was faking optically. A layer keeps its palette's identity
  // (every new colour is a mix of two of its own), and shading, dims and textures get finer steps. Depth 0 is the game.
  const depth = sc.depth ?? DEPTH();
  if (!(Number.isInteger(depth) && depth >= 0 && depth <= 3)) throw new Error(`${sc.title}: colour depth ${depth}, want 0..3`);
  if (depth > 0 && !sc._dense) {
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const srgb = (v) => Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055));
    const steps = 2 ** depth;
    list = list.map((ramp) => {
      const out = [ramp[0]];
      for (let k = 1; k < ramp.length; k++) {
        const a = ramp[k - 1], b = ramp[k];
        for (let j = 1; j <= steps; j++) { const f = j / steps; out.push(j === steps ? b : a.map((v, c) => srgb(lin(v) * (1 - f) + lin(b[c]) * f))); }
      }
      return out;
    });
  }
  if (depth > 0 && !sc._dense) {
    // Write the dense ramps back into the scene, so its own code that counts ramp steps (flatten's pull onto steps,
    // s2Info) works on the finer steps too. Positions within a ramp keep their meaning (0 dark .. 1 light).
    const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
    sc.rampsGame = sc.ramps; sc.ramps = Object.fromEntries(names.map((n, k) => [n, list[k].map(hex)])); sc._dense = true;
  }
  const palette = new Set(list.flat().map((c) => (c[0] << 16) | (c[1] << 8) | c[2]));
  names.forEach((n, k) => (ids[n] = k));
  const warmOf = names.map((n) => (ids[n + '~w'] ?? -1));
  // In the game (rule S2) a set piece sits behind the props. By default every ramp position is scaled by S2_DIM, which
  // walks a hue-shifting ramp into its dark end (greens go olive, water goes hard blue). Per material a version can
  // instead name its own dimmed ramp, '<name>~s2' (used at the same position), or set its scale in sc.s2[name].
  const dim = DIM();
  if (!['game', 'half', 'off'].includes(dim)) throw new Error(`in-game dim is ${dim}, want game, half or off`);
  const s2Of = names.map((n) => (dim === 'game' ? ids[n + '~s2'] ?? -1 : -1));
  const s2Scale = names.map((n) => {
    const base = n.replace(/~(w|s2)$/, ''), v = sc.s2?.[n] ?? sc.s2?.[base] ?? sc.s2?.default ?? S2_DIM;
    if (!(typeof v === 'number' && v > 0 && v <= 1)) throw new Error(`${sc.title}: s2 scale for ${n} is ${v}, want 0 < s <= 1`);
    if (dim === 'off') return 1;
    if (dim === 'half') return 1 - (1 - (ids[n + '~s2'] !== undefined ? Math.min(v, S2_DIM) : v)) / 2;
    return s2Of[ids[n]] >= 0 || n.endsWith('~s2') ? 1 : v;
  });
  for (const k of Object.keys(sc.s2 ?? {})) if (k !== 'default' && !(k in ids)) throw new Error(`${sc.title}: s2 names unknown ramp ${k}`);
  return { ids, list, warmOf, s2Of, s2Scale, palette, depth };
}
function snap(F, img, R, flags, L) {
  const d = img.data, s2 = !!flags.s2, hz = L.haze;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, b = BAYER[(y & 3) * 4 + (x & 3)] * 0.55;
    let ramp, pos;
    let rid;
    if (F.glow[i] > 0.06) { rid = F.glowR[i]; pos = Math.min(1, F.glow[i]); }
    else {
      rid = F.ramp[i];
      if (F.warm[i] > 0.45 && F.I[i] > 0.5 && R.warmOf[rid] >= 0) rid = R.warmOf[rid];
      pos = Math.min(1, F.I[i] * 0.9 + F.tone[i]);
      if (hz && flags.light) pos += (hz.pos - pos) * F.depth[i] * hz.amt;
    }
    if (s2) { pos *= R.s2Scale[rid]; if (R.s2Of[rid] >= 0) rid = R.s2Of[rid]; }
    ramp = R.list[rid];
    const n = ramp.length - 1, k = Math.max(0, Math.min(n, Math.round(pos * n + b))), c = ramp[k], p = i * 4;
    d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; d[p + 3] = 255;
  }
}

// ---- shared shapes -------------------------------------------------------------------------------------------------
const rectD = (x0, y0, x1, y1) => (x, y) => Math.min(x - x0, x1 - x, y - y0, y1 - y);
const discD = (cx, cy, r) => (x, y) => r - Math.hypot(x - cx, y - cy);
// A spoked gear (take K1): thin rim with teeth, spokes, hub with an arbor hole.
function gearD(g, rot) {
  const { x: cx, y: cy, n, m, spokes } = g;
  const rp = (m * n) / 2, rOut = rp + 0.9 * m, rRoot = rp - 1.1 * m, rimIn = rRoot - Math.max(3, m * 1.6);
  const hubR = Math.max(4, rp * 0.2), sw = Math.max(2.4, rp * 0.09);
  return (x, y) => {
    const dx = x - cx, dy = y - cy, rho = Math.hypot(dx, dy);
    if (rho > rOut + 1) return -1;
    const th = Math.atan2(dy, dx) - rot;
    const f = (((th * n) / TAU) % 1 + 1) % 1, tooth = clamp01(1.6 - Math.abs(f - 0.5) * 5);
    const rEdge = rRoot + (rOut - rRoot) * tooth;
    let d = Math.min(rEdge - rho, rho - rimIn);
    d = Math.max(d, Math.min(hubR - rho, rho - 1.6));
    if (rho < rimIn + 1) {
      for (let k = 0; k < spokes; k++) {
        const a = th - (k * TAU) / spokes, along = rho * Math.cos(a), across = Math.abs(rho * Math.sin(a));
        if (along > 0) d = Math.max(d, Math.min(sw / 2 + along * 0.02 - across, rimIn + 2 - rho));
      }
    }
    return d;
  };
}
const gearR = (g) => (g.m * g.n) / 2 + 0.9 * g.m;


// ---- the small fluid sim (from the fire lab) ----------------------------------------------------------------------
class Fluid {
  constructor(w, h) { this.W = w; this.H = h; const N = w * h; this.vx = new Float32Array(N); this.vy = new Float32Array(N); this.T = new Float32Array(N); this.t2 = new Float32Array(N); this.a = new Float32Array(N); this.b = new Float32Array(N); this.p = new Float32Array(N); this.div = new Float32Array(N); this.curl = new Float32Array(N); this.tick = 0; }
  sample(f, x, y) { const { W: w, H: h } = this; x = Math.max(0, Math.min(w - 1.001, x)); y = Math.max(0, Math.min(h - 1.001, y)); const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, i = y0 * w + x0; return (f[i] * (1 - fx) + f[i + 1] * fx) * (1 - fy) + (f[i + w] * (1 - fx) + f[i + w + 1] * fx) * fy; }
  advect(s, d) { const { W: w, H: h, vx, vy } = this; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; d[i] = this.sample(s, x - vx[i], y - vy[i]); } }
  step(width) {
    const { W: w, H: h, vx, vy, T, curl, p, div } = this; this.tick++;
    const cx = w / 2, half = (w * width) / 2;
    for (let y = h - 5; y < h - 1; y++) for (let x = Math.floor(cx - half); x <= Math.ceil(cx + half); x++) { if (x < 1 || x >= w - 1) continue; const i = y * w + x, e = 1 - Math.abs(x - cx) / half, r = hash2(x + this.tick * 17, y + this.tick * 31); T[i] = Math.max(T[i], Math.min(1, e * 1.3) * (0.6 + 0.5 * r)); vy[i] -= 0.35 * e; vx[i] += (r - 0.5) * 0.5; }
    for (let i = 0; i < w * h; i++) vy[i] -= 0.07 * T[i];
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; curl[i] = (vy[i + 1] - vy[i - 1] - vx[i + w] + vx[i - w]) * 0.5; }
    for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) { const i = y * w + x; let nx = (Math.abs(curl[i + 1]) - Math.abs(curl[i - 1])) * 0.5, ny = (Math.abs(curl[i + w]) - Math.abs(curl[i - w])) * 0.5; const l = Math.hypot(nx, ny) + 1e-5; vx[i] += 0.18 * (ny / l) * curl[i]; vy[i] -= 0.18 * (nx / l) * curl[i]; }
    this.advect(vx, this.a); this.advect(vy, this.b); vx.set(this.a); vy.set(this.b);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; div[i] = (vx[i + 1] - vx[i - 1] + vy[i + w] - vy[i - w]) * 0.5; }
    p.fill(0); for (let it = 0; it < 20; it++) for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; p[i] = (p[i - 1] + p[i + 1] + p[i - w] + p[i + w] - div[i]) * 0.25; }
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; vx[i] -= (p[i + 1] - p[i - 1]) * 0.5; vy[i] -= (p[i + w] - p[i - w]) * 0.5; }
    this.advect(T, this.t2); for (let i = 0; i < w * h; i++) T[i] = Math.max(0, this.t2[i] * 0.94 - 0.004);
  }
}


// ---- scenes register themselves: SCENES.<id> = {...} (one file each in scenes/) -------------------------
const SCENES = {};
const ASSET = (id) => ASSETS.layers[id.split('/')[0]];
