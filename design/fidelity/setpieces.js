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
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);
function compileRamps(sc) {
  const snapHex = (h) => {
    const c = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    if (sc.customPal) { let best = sc.customPal[0], bd = 1e9; for (const p of sc.customPal) { const d = (p[0] - c[0]) ** 2 * 0.3 + (p[1] - c[1]) ** 2 * 0.59 + (p[2] - c[2]) ** 2 * 0.11; if (d < bd) { bd = d; best = p; } } return best; }
    if (sc.mode === 'full') return c;
    const a = new Uint8ClampedArray([c[0], c[1], c[2], 255]); pal.quantizeRow(a, 0, 1, 0, sc.mode, false); return [a[0], a[1], a[2]];
  };
  const names = Object.keys(sc.ramps), list = names.map((n) => sc.ramps[n].map(snapHex)), ids = {};
  names.forEach((n, k) => (ids[n] = k));
  const warmOf = names.map((n) => (ids[n + '~w'] ?? -1));
  return { ids, list, warmOf };
}
function snap(F, img, R, flags, L) {
  const d = img.data, s2 = flags.s2 ? 0.62 : 1, hz = L.haze;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, b = BAYER[(y & 3) * 4 + (x & 3)] * 0.55;
    let ramp, pos;
    if (F.glow[i] > 0.06) { ramp = R.list[F.glowR[i]]; pos = Math.min(1, F.glow[i]); }
    else {
      let rid = F.ramp[i];
      if (F.warm[i] > 0.45 && F.I[i] > 0.5 && R.warmOf[rid] >= 0) rid = R.warmOf[rid];
      ramp = R.list[rid]; pos = Math.min(1, F.I[i] * 0.9 + F.tone[i]);
      if (hz && flags.light) pos += (hz.pos - pos) * F.depth[i] * hz.amt;
    }
    pos *= s2;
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

// ---- scenes --------------------------------------------------------------------------------------------------------
const SCENES = {};

// Kernel: the machine room. Takes K1 (movement in a frame, spoked gears), K2 (light on rims, dark gaps, rust),
// K3 (giant flywheel cut by the frame, brick hall, high windows).
SCENES.kernel = {
  title: 'Kernel: the machine room',
  layer: 'kernel', mode: 'cga16',
  ramps: {
    mortar: ['#000000'],
    brick: ['#000000', '#000000', '#aa0000', '#aa5500'],
    brickDark: ['#000000', '#000000', '#555555', '#aa0000'],
    iron: ['#000000', '#555555', '#aaaaaa', '#ffffff'],
    rust: ['#000000', '#555555', '#aa5500', '#aaaaaa'],
    frame: ['#000000', '#000000', '#555555', '#aaaaaa'],
    brass: ['#000000', '#aa5500', '#ffff55', '#ffffff'],
    floor: ['#000000', '#555555', '#aaaaaa'],
    sill: ['#000000', '#555555', '#aaaaaa'],
    glass: ['#0000aa', '#5555ff', '#55ffff', '#ffffff'],
    fire: ['#aa0000', '#aa5500', '#ff5555', '#ffff55'],
  },
  takes: [
    ['K1', 'Movement in a frame', 'Clock movements hang their gears in an iron or timber frame; the gears are spoked with thin rims (gears 0, 1, 3).', 'Gear train on arbors in an iron A-frame; spoked gears, not discs.'],
    ['K2', 'Light on rims, dark gaps', 'Old movement gears read by bright rims and tooth tips; the gaps between spokes are black; rust on iron (gears 2).', 'Bevel normals give rim highlights; rust patches switch iron to a rust ramp; one brass wheel.'],
    ['K3', 'Giant wheel in a brick hall', 'Engine-room flywheels fill the frame and are cut off by it; brick walls, light from high windows (engine 1, 2).', 'A flywheel cropped by one edge; brick back wall; window light in shafts.'],
  ],
  thumbs: [
    { fly: 'right', train: 0.36, windows: 2, floor: 26 },
    { fly: 'left', train: 0.62, windows: 2, floor: 26 },
    { fly: 'none', train: 0.5, windows: 3, floor: 22 },
    { fly: 'right', train: 0.3, windows: 0, floor: 34 },
    { fly: 'both', train: 0.5, windows: 1, floor: 26 },
    { fly: 'left', train: 0.7, windows: 3, floor: 18 },
  ],
  pick: 0,
  landed: { K1: 'yes: frame, arbors and spoked gears read in v2', K2: 'yes: rims catch the light, brass wheel, sparse brown rust', K3: 'partly: the cropped flywheel lands; the window shafts barely show on a black 16-colour wall' },
  pickWhy: 'The flywheel cut by the right edge gives the scale K3 asks for, and the train left of centre leaves the middle clear for the cursor lane.',
  render(F, flags, P, t) {
    const floorY = H - P.floor;
    shape(F, flags, [0, 0, W, floorY], () => 99, (x, y, h, o) => { o.r = 'mortar'; }, { depth: 1 });
    shape(F, flags, [0, 0, W, floorY], (x, y) => {
      const row = Math.floor(y / 5), off = (row % 2) * 6, bx = ((x + off) % 12 + 12) % 12, by = y % 5;
      return Math.min(bx - 0.5, 11.5 - bx, by - 0.5, 4.5 - by);
    }, (x, y, h, o, fl) => {
      const row = Math.floor(y / 5), id = Math.floor((x + (row % 2) * 6) / 12);
      o.r = hash2(id, row) > 0.55 ? 'brick' : 'brickDark';
      o.t = -0.17 - (y / floorY) * 0.05 + (fl.tex ? (fbm(x * 0.04, y * 0.06) - 0.5) * 0.14 : 0);
    }, { depth: 0.9, bevel: 1.2 });
    const wins = [];
    for (let k = 0; k < P.windows; k++) {
      const wx = 18 + k * 44, wy = 10, ww = 18, wh = 36; wins.push([wx, wy, ww, wh]);
      const arch = (x, y, pad) => { const top = wy + ww / 2; return y < top ? ww / 2 + pad - Math.hypot(x - wx - ww / 2, y - top) : Math.min(x - wx + pad, wx + ww + pad - x, wy + wh + pad - y); };
      shape(F, flags, [wx - 2, wy - 2, wx + ww + 2, wy + wh + 2], (x, y) => arch(x, y, 2), (x, y, h, o) => { o.r = 'sill'; o.s = 0.3; }, { depth: 0.85, bevel: 1.5 });
      shape(F, flags, [wx, wy, wx + ww, wy + wh], (x, y) => Math.min(arch(x, y, 0), Math.abs(x - wx - ww / 2) - 0.6, Math.abs(((y - wy) % 9) - 4.5) > 3.8 ? -1 : 9),
        (x, y, h, o, fl) => { o.r = 'sill'; o.g = 0.35 + (fl.tex ? vnoise(x * 0.25, y * 0.12) * 0.35 : 0.15) + (y - wy) / wh * -0.1; o.gr = 'glass'; }, { depth: 0.85, bevel: 1 });
    }
    shape(F, flags, [0, floorY, W, H], (x, y) => { const px = ((x % 24) + 24) % 24; return Math.min(px - 0.5, 23.5 - px, y - floorY + 0.5); },
      (x, y, h, o, fl) => { o.r = 'floor'; o.t = -0.2 + (fl.tex ? (fbm(x * 0.06, y * 0.2) - 0.5) * 0.16 : 0); o.s = 0.2; }, { depth: 0.3, bevel: 1.5 });
    const flies = P.fly === 'both' ? ['left', 'right'] : P.fly === 'none' ? [] : [P.fly];
    for (const side of flies) {
      const g = { x: side === 'right' ? W + 6 : -6, y: floorY - 70, n: 64, m: 2.6, spokes: 6 };
      const R = gearR(g), d = gearD(g, (side === 'right' ? -1 : 1) * t * 0.05);
      shape(F, flags, [g.x - R, g.y - R, g.x + R, g.y + R], d, (x, y, h, o, fl) => ironMat(x, y, h, o, fl, g, 0), { depth: 0.12, bevel: 2.2 });
    }
    const tx = W * P.train, fy = 40, fx0 = tx - 64, fx1 = tx + 74;
    for (const px of [fx0, fx1]) {
      shape(F, flags, [px - 4, fy, px + 4, floorY], rectD(px - 3, fy, px + 3, floorY), (x, y, h, o, fl) => ironMat(x, y, h, o, fl, null, 1), { depth: 0.45, bevel: 2 });
      shape(F, flags, [px - 8, floorY - 5, px + 8, floorY], rectD(px - 7, floorY - 5, px + 7, floorY), (x, y, h, o, fl) => ironMat(x, y, h, o, fl, null, 1), { depth: 0.45, bevel: 2 });
    }
    shape(F, flags, [fx0 - 8, fy - 6, fx1 + 8, fy + 1], rectD(fx0 - 7, fy - 6, fx1 + 7, fy), (x, y, h, o, fl) => ironMat(x, y, h, o, fl, null, 1), { depth: 0.45, bevel: 2 });
    for (let rx = fx0 - 4; rx < fx1 + 6; rx += 8) shape(F, flags, [rx - 2, fy - 5, rx + 2, fy - 1], discD(rx, fy - 3, 1.4), (x, y, h, o) => { o.r = 'iron'; o.s = 0.6; }, { depth: 0.44, bevel: 1.4 });
    const m = 2.4, g1 = { x: tx - 22, y: fy + 46, n: 24, m, spokes: 5 };
    const r1 = (m * g1.n) / 2, r2 = (m * 16) / 2, r3 = (m * 12) / 2, a12 = 0.42, a23 = -0.75;
    const g2 = { x: g1.x + Math.cos(a12) * (r1 + r2), y: g1.y + Math.sin(a12) * (r1 + r2), n: 16, m, spokes: 4 };
    const g3 = { x: g2.x + Math.cos(a23) * (r2 + r3), y: g2.y + Math.sin(a23) * (r2 + r3), n: 12, m, spokes: 3 };
    const A1 = t * 0.35, A2 = a12 + Math.PI + (Math.PI - g1.n * (A1 - a12)) / g2.n, A3 = a23 + Math.PI + (Math.PI - g2.n * (A2 - a23)) / g3.n;
    [[g1, A1, 0], [g2, A2, 2], [g3, A3, 0]].forEach(([g, a, metal]) => {
      const R = gearR(g); shape(F, flags, [g.x - R, g.y - R, g.x + R, g.y + R], gearD(g, a), (x, y, h, o, fl) => ironMat(x, y, h, o, fl, g, metal), { depth: 0.3, bevel: 2 });
    });
    for (const g of [g1, g2, g3]) shape(F, flags, [g.x - 3, g.y - 3, g.x + 3, g.y + 3], discD(g.x, g.y, 1.8), (x, y, h, o) => { o.r = 'brass'; o.s = 0.8; }, { depth: 0.29, bevel: 1.8 });
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.9);
    const L = {
      amb: 0.22, key: { dir: [-0.62, -0.55, 0.56], i: 0.72 },
      points: [{ x: W * 0.5, y: H + 6, z: 20, i: 0.5 * (0.7 + 0.3 * pulse), r: 110, warm: true }],
      haze: { pos: 0.3, amt: 0.35 },
    };
    return { L, wins };
  },
  post(F, flags, P, t, extra) {
    if (!flags.light) return;
    for (const [wx, wy, ww] of extra.wins) {
      for (let y = wy; y < H; y++) for (let x = 0; x < W; x++) {
        const u = x - (wx + (y - wy) * 0.95);
        if (u < -2 || u > ww + 6) continue;
        const along = (y - wy) / (H - wy), edge = Math.min(u + 2, ww + 6 - u) / 5;
        F.I[y * W + x] += clamp01(edge) * (1 - along) * 0.3 * (flags.tex ? 0.5 + 0.9 * fbm(x * 0.04 + t * 0.05, y * 0.03) : 1);
      }
    }
  },
  fx(g, flags, P, t, extra) {
    if (!flags.motion) return;
    for (const [wx, wy, ww] of extra.wins) for (let k = 0; k < 10; k++) {
      const ph = hash2(k, wx) * 100, y = wy + ((t * 3 + ph * 7) % 110), x = wx + (y - wy) * 0.95 + hash2(k, 3) * ww + Math.sin(t * 0.7 + ph) * 2;
      g.fillStyle = flags.s2 ? '#555555' : '#aaaaaa'; g.fillRect(Math.round(x * 2), Math.round(y * 2), 1, 1);
    }
  },
};
function ironMat(x, y, h, o, fl, g, metal) {
  // metal 0 iron, 1 frame iron, 2 brass. K2: rust patches switch the ramp; grain shifts tone.
  o.r = metal === 2 ? 'brass' : metal === 1 ? 'frame' : 'iron';
  o.s = metal === 2 ? 0.9 : 0.5;
  if (fl.tex) {
    if (metal !== 2 && fbm(x * 0.07 + 3, y * 0.07) > 0.64) o.r = 'rust';
    if (g) { const th = Math.atan2(y - g.y, x - g.x), rho = Math.hypot(x - g.x, y - g.y); o.t = -vnoise(rho * 0.9, th * 6) * 0.14; }
    else o.t = -vnoise(x * 0.5, y * 0.08) * 0.12;
  }
}

// JIT: the hot-loop forge. Takes J1 (the pour is the light), J2 (spark curtain), J3 (truss hall, receding lamps,
// moulds in rows), J4 (induction coil wraps the crucible).
SCENES.jit = {
  title: 'JIT compiler: the forge',
  layer: 'jit', mode: 'rgb6',
  ramps: {
    wall: ['#000000', '#000000', '#330033'],
    steel: ['#000000', '#333333', '#333366', '#666699'], 'steel~w': ['#330000', '#663300', '#996633', '#cc6633'],
    refr: ['#000000', '#331100', '#333333', '#664433'], 'refr~w': ['#330000', '#663300', '#993333', '#cc6633'],
    copper: ['#330000', '#663300', '#996633', '#cc9966'],
    rail: ['#333300', '#666633', '#999933', '#cccc66'], 'rail~w': ['#330000', '#993300', '#cc6600', '#ffcc33'],
    plate: ['#000000', '#000000', '#333333'], 'plate~w': ['#000000', '#330000', '#663300'],
    melt: ['#661400', '#cc3300', '#ff6600', '#ffaa33', '#ffee99', '#ffffff'],
    lamp: ['#16223a', '#2c4a78', '#6a9acc', '#cce6ff'],
    night: ['#000033', '#000033', '#003366'],
  },
  takes: [
    ['J1', 'The pour is the light', 'In the mill photo the melt is the brightest thing; orange spills onto rails and girders, overhead lamps are cool blue (pour 2).', 'The pour and the splash are the key lights; lit surfaces switch to warm ramps; lamps are cool, dim points.'],
    ['J2', 'Spark curtain', 'Sparks fall in arcs from the stream and the splash (pour 1, 2).', 'Sparks on the fine effects grid, thrown up and falling.'],
    ['J3', 'Truss hall, moulds in rows', 'Foundry halls recede under roof trusses with a row of lamps; moulds stand in rows on the floor (pour 3, 4).', 'Truss lattice and lamps behind; a row of ingot moulds, the filled ones still glowing.'],
    ['J4', 'Coil round the crucible', 'An induction furnace is a crucible wrapped in a copper coil (crucible 0).', 'Copper coil bands round the crucible.'],
  ],
  thumbs: [
    { cx: 0.36, moulds: 'right', truss: true, rail: true },
    { cx: 0.62, moulds: 'left', truss: true, rail: true },
    { cx: 0.5, moulds: 'right', truss: false, rail: true },
    { cx: 0.28, moulds: 'right', truss: true, rail: false },
    { cx: 0.72, moulds: 'left', truss: false, rail: false },
    { cx: 0.44, moulds: 'right', truss: true, rail: false },
  ],
  pick: 0,
  landed: { J1: 'yes: the floor, rails and posts turn warm near the pour', J2: 'yes', J3: 'partly: moulds and lamps land; the trusses read as dotted lines', J4: 'partly: reads as stripes, not yet as a coil' },
  pickWhy: 'Crucible left, pour toward the right: the stream crosses the middle, so the one motion (S3) sits where the eye goes, and the moulds read as a row.',
  sim: null,
  render(F, flags, P, t) {
    const floorY = H - 22, dir = P.moulds === 'right' ? 1 : -1;
    shape(F, flags, [0, 0, W, floorY], () => 99, (x, y, h, o, fl) => { o.r = 'wall'; o.t = -0.2 + (fl.tex ? (fbm(x * 0.02, y * 0.04) - 0.5) * 0.4 : 0); }, { depth: 1 });
    for (let k = 0; k < 4; k++) {
      const wx = 24 + k * 72, wy = 34;
      shape(F, flags, [wx, wy, wx + 20, wy + 50], (x, y) => { const top = wy + 10; const inside = y < top ? 10 - Math.hypot(x - wx - 10, y - top) : Math.min(x - wx, wx + 20 - x, wy + 50 - y); return Math.min(inside, Math.abs(x - wx - 10) - 0.6); },
        (x, y, h, o, fl) => { o.r = 'wall'; o.g = 0.4 + (fl.tex ? vnoise(x * 0.3, y * 0.1) * 0.4 : 0.2); o.gr = 'night'; }, { depth: 0.95, bevel: 1 });
    }
    if (P.truss) {
      shape(F, flags, [0, 6, W, 32], (x, y) => {
        const chord = Math.min(Math.abs(y - 8), Math.abs(y - 28)) - 1.6;
        const p = ((x % 20) + 20) % 20, diag = Math.abs((y - 8) - (p < 10 ? p * 2 : (20 - p) * 2)) / 2.2 - 1.1;
        return -Math.min(chord, diag);
      }, (x, y, h, o, fl) => { o.r = 'steel'; o.t = -0.15 - (fl.tex ? fbm(x * 0.1, y * 0.1) * 0.15 : 0); o.s = 0.3; }, { depth: 0.7, bevel: 1.2 });
    }
    shape(F, flags, [0, floorY, W, H], () => 99, (x, y, h, o, fl) => { o.r = 'plate'; o.t = fl.tex && ((x + (y % 4 < 2 ? 0 : 2)) % 4 === 0) && y % 2 === 0 ? 0.15 : 0; o.s = 0.4; }, { depth: 0.3 });
    const cx = W * P.cx, cy = 74, pourX = cx + dir * 68;
    const moulds = [];
    for (let k = 0; k < 6; k++) { const mx = pourX + dir * (k * 24) - 9; if (mx < -20 || mx > W) continue; moulds.push([mx, k]); }
    for (const [mx, k] of moulds) {
      shape(F, flags, [mx - 1, floorY - 10, mx + 20, floorY + 1], rectD(mx, floorY - 10, mx + 19, floorY + 1), (x, y, h, o, fl) => { o.r = 'steel'; o.t = fl.tex ? -fbm(x * 0.2, y * 0.2) * 0.2 : 0; o.s = 0.3; }, { depth: 0.28, bevel: 1.8 });
      const heat = k === 0 ? 0.95 : Math.max(0, 0.7 - k * 0.15);
      if (heat > 0) shape(F, flags, [mx + 2, floorY - 9, mx + 17, floorY - 6], rectD(mx + 2, floorY - 9, mx + 17, floorY - 6), (x, y, h, o, fl) => {
        o.r = 'steel'; o.g = heat * (0.85 + (fl.tex ? (vnoise(x * 0.5 + t * (k === 0 ? 2 : 0.2), y) - 0.5) * 0.4 : 0)); o.gr = 'melt';
      }, { depth: 0.27, bevel: 1 });
    }
    const tilt = dir * (0.28 + 0.04 * Math.sin(t * 0.4)), ca = Math.cos(tilt), sa = Math.sin(tilt);
    const local = (x, y) => [(x - cx) * ca + (y - cy) * sa, -(x - cx) * sa + (y - cy) * ca];
    for (const px of [cx - 31, cx + 31]) {
      shape(F, flags, [px - 4, cy - 4, px + 4, floorY], rectD(px - 3, cy - 2, px + 3, floorY), (x, y, h, o) => { o.r = 'steel'; o.s = 0.4; }, { depth: 0.36, bevel: 1.8 });
      shape(F, flags, [px - 6, cy - 6, px + 6, cy + 6], discD(px, cy, 5), (x, y, h, o) => { o.r = 'steel'; o.s = 0.7; }, { depth: 0.32, bevel: 2.5 });
    }
    const body = (x, y) => { const [u, v] = local(x, y); const half = 25 - Math.max(0, v - 6) ** 2 * 0.05 - (v + 20) * 0.06; const lip = v < -17 ? 2 : 0; return Math.min(half + lip - Math.abs(u), v + 21, 22 - v - Math.max(0, Math.abs(u) - 12) * 0.35); };
    shape(F, flags, [cx - 40, cy - 40, cx + 40, cy + 36], body, (x, y, h, o, fl) => {
      const [u, v] = local(x, y); const band = ((v + 40) % 5) < 2 && v > -8 && v < 12;
      if (band) { o.r = 'copper'; o.s = 0.9; }
      else { o.r = 'refr'; o.t = fl.tex ? -fbm(x * 0.15, y * 0.15) * 0.25 : 0; o.s = 0.15; }
    }, { depth: 0.34, bevel: 3, relief: 1.2 });
    shape(F, flags, [cx - 30, cy - 34, cx + 30, cy - 10], (x, y) => { const [u, v] = local(x, y); return Math.min(22 - Math.abs(u), 2.5 - Math.abs(v + 19)); },
      (x, y, h, o, fl) => { o.r = 'refr'; o.g = 0.8 + (fl.tex ? vnoise(x * 0.3 + t, y) * 0.2 : 0.1); o.gr = 'melt'; }, { depth: 0.33, bevel: 1 });
    const sx0 = cx + dir * 26, sy0 = cy - 20, sx1 = pourX, sy1 = floorY - 9;
    const streamD = (x, y) => { if (y < sy0 - 1 || y > sy1 + 1) return -1; const k = (y - sy0) / (sy1 - sy0); const sxk = sx0 + (sx1 - sx0) * Math.sqrt(clamp01(k)); const w = 2.2 - k * 0.8 + (flags.motion ? Math.sin(y * 0.8 - t * 20) * 0.4 : 0); return w - Math.abs(x - sxk); };
    shape(F, flags, [Math.min(sx0, sx1) - 4, sy0 - 2, Math.max(sx0, sx1) + 4, sy1 + 2], streamD, (x, y, h, o) => { o.r = 'refr'; o.g = 0.92; o.gr = 'melt'; }, { depth: 0.3, bevel: 1 });
    if (P.rail) {
      const ry = floorY - 22, rx1 = W * 0.42, railMat = (x, y, h, o) => { o.r = 'rail'; o.s = 0.7; };
      shape(F, flags, [0, ry - 2, rx1, ry + 2], rectD(0, ry - 1.5, rx1, ry + 1.5), railMat, { depth: 0.02, bevel: 1.5 });
      shape(F, flags, [0, ry + 9, rx1, ry + 13], rectD(0, ry + 9.5, rx1, ry + 12), railMat, { depth: 0.02, bevel: 1.5 });
      for (let px = 6; px < rx1; px += 26) shape(F, flags, [px - 2, ry - 2, px + 2, H], rectD(px - 1.5, ry - 2, px + 1.5, H), railMat, { depth: 0.02, bevel: 1.5 });
    }
    if (flags.motion) { if (!this.sim) this.sim = new Fluid(44, 60); this.sim.step(0.4); this.sim.step(0.4); }
    const flick = flags.motion ? 0.85 + 0.3 * vnoise(t * 6, 1) : 1;
    const lamps = [];
    if (P.truss) for (let k = 0; k < 4; k++) lamps.push({ x: 40 + k * 74, y: 32, z: 16, i: 0.25, r: 60 });
    const L = {
      amb: 0.1, key: { dir: [0.2, -0.8, 0.5], i: 0.25 },
      points: [{ x: sx1, y: sy1, z: 14, i: 1.6 * flick, r: 150, warm: true }, { x: sx0, y: sy0, z: 10, i: 0.8, r: 70, warm: true }, ...lamps],
      haze: { pos: 0.15, amt: 0.4 },
    };
    return { L, splash: [sx1, sy1], lamps, floorY };
  },
  post(F, flags, P, t, extra) {
    if (!flags.light) return;
    for (const l of extra.lamps) for (let y = Math.max(0, l.y - 12); y < Math.min(H, l.y + 12); y++) for (let x = Math.max(0, l.x - 12); x < Math.min(W, l.x + 12); x++) {
      const d = Math.hypot(x - l.x, y - l.y); if (d < 12) addGlow(F, y * W + x, (1 - d / 12) ** 1.5 * 0.9, 'lamp');
    }
    if (flags.motion && this.sim) {
      const s = this.sim, [sx, sy] = extra.splash, ox = Math.round(sx - s.W / 2), oy = Math.round(sy - s.H + 4);
      for (let y = 0; y < s.H; y++) for (let x = 0; x < s.W; x++) {
        const X = ox + x, Y = oy + y; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
        const T = s.T[y * s.W + x]; if (T > 0.08) addGlow(F, Y * W + X, T ** 1.2 * 0.95, 'melt');
      }
    }
  },
  sparks: [],
  fx(g, flags, P, t, extra) {
    if (!flags.motion) return;
    const [sx, sy] = extra.splash;
    for (let k = 0; k < 3; k++) this.sparks.push({ x: sx, y: sy - 2, vx: (Math.random() - 0.5) * 2.4, vy: -1.2 - Math.random() * 2.2, age: 0 });
    for (const s of this.sparks) {
      const px = s.x, py = s.y; s.x += s.vx; s.y += s.vy; s.vy += 0.16; s.age++;
      if (s.y > extra.floorY) { s.y = extra.floorY; s.vy *= -0.3; s.vx *= 0.6; }
      g.strokeStyle = s.age < 8 ? '#ffff99' : s.age < 16 ? '#ffcc33' : '#ff6633';
      g.beginPath(); g.moveTo(px * 2 + 0.5, py * 2 + 0.5); g.lineTo(s.x * 2 + 0.5, s.y * 2 + 0.5); g.lineWidth = 1; g.stroke();
    }
    this.sparks = this.sparks.filter((s) => s.age < 26);
  },
};

// Application: the wallpaper. Takes A1 (mirror lake), A2 (snow on ridges, lit from one side), A3 (conifer belt),
// A4 (far peaks paler). Palette: 24 colours extracted from the lake photos.
SCENES.application = {
  title: 'Application: the wallpaper',
  layer: 'application', mode: 'full', customPal: ASSETS.lakePalette,
  ramps: {
    sky: ['#285990', '#41799a', '#86b4cc', '#8edefe', '#c8cfd2'],
    cloud: ['#86a0a1', '#b3b8b2', '#c8cfd2', '#e0e4e3'],
    rockFar: ['#495052', '#5d6472', '#7d8288', '#8d929a'],
    rockNear: ['#171e22', '#3a3a35', '#55534e', '#74786e', '#8d9282'],
    snow: ['#86a0a1', '#b3b8b2', '#c8cfd2', '#e0e4e3'],
    pine: ['#08101a', '#17222a', '#3b553d', '#4e6151'],
  },
  takes: [
    ['A1', 'Mirror lake', 'The lakes double the mountains upside down, darker and bluer, with a thin bright shoreline (lake 0–3).', 'The lake reflects the drawn scene, flipped, darkened and broken by ripples.'],
    ['A2', 'Snow on ridges, lit from one side', 'Snow lies in streaks on ridges and gullies; each ridge is lit on one face (lake 0, 3).', 'Ridged-noise heightfield with real normals; snow by height, slope and noise.'],
    ['A3', 'Conifer belt', 'A dark band of pointed trees between rock and water (lake 1, 3).', 'A row of conifer silhouettes along the shore.'],
    ['A4', 'Far peaks paler', 'Distant ridges fade toward the sky colour (lake 0, 3).', 'A paler ramp and haze on the far range.'],
  ],
  thumbs: [
    { shore: 0.72, peak: 0.6, forest: true, lake: true },
    { shore: 0.62, peak: 0.3, forest: true, lake: true },
    { shore: 0.8, peak: 0.5, forest: false, lake: true },
    { shore: 0.86, peak: 0.7, forest: true, lake: false },
    { shore: 0.66, peak: 0.45, forest: false, lake: true },
    { shore: 0.76, peak: 0.25, forest: true, lake: true },
  ],
  pick: 0,
  landed: { A1: 'yes: the ranges and trees mirror with a ripple', A2: 'yes after a fix: lit left flanks, shaded right, gullies; snow streaks mostly on the far peak', A3: 'yes', A4: 'yes' },
  pickWhy: 'Shore at about 70% keeps enough lake for the mirror (A1) and the main peak off-centre, clear of the cursor lane.',
  render(F, flags, P, t) {
    const shoreY = Math.round(H * P.shore), baseY = P.lake ? shoreY : H;
    shape(F, flags, [0, 0, W, baseY], () => 99, (x, y, h, o) => { o.r = 'sky'; o.g = 0.1 + 0.9 * clamp01(y / baseY) ** 1.3; o.gr = 'sky'; }, { depth: 0 });
    const drift = flags.motion ? t * 2.2 : 0;
    shape(F, flags, [0, 2, W, baseY * 0.55], (x, y) => (fbm((x + drift) * 0.018, y * 0.05) - 0.5 - Math.abs(y - 22) * 0.012) * 40,
      (x, y, h, o, fl) => { o.r = 'cloud'; o.t = fl.tex ? (h - 1) * 0.15 : 0; }, { depth: 0.2, bevel: 5, relief: 1.6 });
    const ranges = [
      { seed: 11, base: baseY - 30, amp: 46, sc: 0.016, depth: 0.8, ramp: 'rockFar', peakX: (1 - P.peak) * W },
      { seed: 37, base: baseY - 2, amp: 72, sc: 0.012, depth: 0.15, ramp: 'rockNear', peakX: P.peak * W },
    ];
    for (const R of ranges) {
      const ridge = (x) => R.base - R.amp * (0.55 * Math.exp(-(((x - R.peakX) / (W * 0.22)) ** 2)) + 0.45 * (1 - Math.abs(fbm(x * R.sc + R.seed, R.seed) * 2 - 1)));
      const hf = (x, y) => 1 - Math.abs(fbm(x * 0.05 + R.seed, y * 0.065) * 2 - 1);
      const y0 = Math.floor(R.base - R.amp - 2);
      shape(F, flags, [0, y0, W, baseY], (x, y) => y - ridge(x), (x, y, h, o, fl) => {
        const hh = (R.base - y) / R.amp, slope = Math.abs(hf(x + 1, y) - hf(x - 1, y));
        const streak = fl.tex ? fbm(x * 0.05 + y * 0.03, y * 0.22) - 0.5 : 0;
        const snow = (hh - 0.5) * 2.2 + streak * 2.4 - slope * 3;
        o.r = snow > 0.35 ? 'snow' : R.ramp; o.t = 0;
      }, { depth: R.depth, bevel: 1.5, relief: 0.5 });
      if (flags.light) for (let y = Math.max(0, y0); y < baseY; y++) for (let x = 0; x < W; x++) {
        if (y < ridge(x)) continue; const i = y * W + x; if (F.depth[i] !== Math.fround(R.depth)) continue;
        // broad faces from the silhouette (left flanks lit, right flanks shaded), with gullies running down them
        const dr = (ridge(x + 2) - ridge(x - 2)) / 4, fall = clamp01((y - ridge(x)) / (R.amp * 0.9));
        const gully = flags.tex ? (fbm(x * 0.07 - y * 0.035, y * 0.02) - 0.5) * 1.4 : 0;
        setNormal(F, i, dr * 2.6 * (1 - fall * 0.5) + gully, -0.35, 1);
      }
    }
    if (P.forest) {
      const fy = baseY;
      shape(F, flags, [0, fy - 16, W, fy + 1], (x, y) => {
        let best = y - (fy - 3) > 0 ? 1 : -1;
        for (let k = Math.floor(x / 4) - 2; k <= Math.floor(x / 4) + 2; k++) {
          const tx = k * 4 + hash2(k, 5) * 3, th = 7 + hash2(k, 9) * 9, top = fy - th;
          if (y < top) continue; best = Math.max(best, ((y - top) / th) * 3.2 + 0.4 - Math.abs(x - tx));
        }
        return best;
      }, (x, y, h, o, fl) => { o.r = 'pine'; o.t = fl.tex ? (vnoise(x * 0.6, y * 0.3) - 0.5) * 0.25 : 0; }, { depth: 0.05, bevel: 1.2 });
    }
    return { L: { amb: 0.3, key: { dir: [-0.75, -0.4, 0.45], i: 0.75 }, points: [], haze: { pos: 0.7, amt: 0.3 } }, shoreY, lakeOn: P.lake };
  },
  // A1: the mirror is drawn from the snapped picture above the shore, then snapped again to the photo palette
  postSnap(img, flags, P, t, extra, sc) {
    if (!extra.lakeOn) return;
    const d = img.data, s = extra.shoreY, pals = sc.customPal;
    for (let y = s; y < H; y++) for (let x = 0; x < W; x++) {
      const k = y - s, wob = Math.sin(k * 1.3 - (flags.motion ? t * 1.6 : 0) + x * 0.03) * Math.min(1.2, k * 0.04);
      const sx = Math.max(0, Math.min(W - 1, Math.round(x + wob))), sy = Math.max(0, s - 1 - k), j = (sy * W + sx) * 4, p = (y * W + x) * 4;
      const dk = 0.82 - k * 0.003, b = BAYER[(y & 3) * 4 + (x & 3)] * 12;
      let r = d[j] * dk * 0.82 + 4 + b, g = d[j + 1] * dk * 0.92 + 12 + b, bl = d[j + 2] * dk + 26 + b;
      if (k === 0) { r += 70; g += 70; bl += 60; }
      if (flags.tex && hash2(x, y) > 0.985) { r += 60; g += 60; bl += 60; }
      let best = pals[0], bd = 1e9; for (const c of pals) { const dd = (c[0] - r) ** 2 * 0.3 + (c[1] - g) ** 2 * 0.59 + (c[2] - bl) ** 2 * 0.11; if (dd < bd) { bd = dd; best = c; } }
      d[p] = best[0]; d[p + 1] = best[1]; d[p + 2] = best[2]; d[p + 3] = 255;
    }
  },
  fx() {},
};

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

// ---- page ----------------------------------------------------------------------------------------------------------
const STAGES = [
  { key: 'v1', name: 'v1 forms', flags: { light: false, tex: false, motion: false }, note: 'Shapes and flat colour only.' },
  { key: 'v2', name: 'v2 light', flags: { light: true, tex: false, motion: false }, note: 'Bevel normals, key light, point lights, haze.' },
  { key: 'v3', name: 'v3 texture + motion', flags: { light: true, tex: true, motion: true }, note: 'Textures, shafts and glows, the one motion, effects.' },
  { key: 'props', name: 'v3 behind real props', flags: { light: true, tex: true, motion: true, s2: true }, note: 'Dimmed for rule S2, with the layer’s own baked props on top.' },
];

function makeCanvas(w, h, scale) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.style.width = w * scale + 'px'; c.style.height = h * scale + 'px'; return c; }

function propsLayer(sc) {
  // the layer's real props, scattered like a band would (deterministic), drawn on top
  kit.setPaint(sc.mode === 'full' ? 'full' : sc.mode, undefined);
  const defs = V4_LIBRARIES[sc.layer].near.filter((d) => !d.text);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  let placed = [];
  for (let k = 0, tries = 0; placed.length < 11 && tries < 200; tries++, k++) {
    const def = defs[Math.floor(hash2(k, 77) * defs.length)], b = kit.baked(def, 0, 0);
    const x = Math.round(hash2(k, 13) * (W - b.width)), y = Math.round(10 + hash2(k, 29) * (H - b.height - 14));
    if (Math.abs(x + b.width / 2 - W / 2) < 22) continue; // cursor lane
    if (placed.some(([px, py, pw, ph]) => x < px + pw + 4 && px < x + b.width + 4 && y < py + ph + 4 && py < y + b.height + 4)) continue;
    placed.push([x, y, b.width, b.height]); g.drawImage(b, x, y);
  }
  return c;
}

function sceneBlock(host, id) {
  const sc = SCENES[id];
  const sec = document.createElement('section'); sec.className = 'sp';
  sec.innerHTML = `<h3>${sc.title}</h3>`;
  // now
  const now = document.createElement('figure'); now.innerHTML = `<img src="${ASSETS[id]}" style="width:${W * S}px;display:block"><figcaption>Now: the game today (screenshot at ×3, props included).</figcaption>`;
  sec.append(now);
  // takes
  const tk = document.createElement('table'); tk.className = 'takes';
  tk.innerHTML = '<tr><th>take</th><th>seen</th><th>applied as</th><th>landed?</th></tr>' + sc.takes.map(([k, n, seen, apply]) => `<tr><td><b>${k}</b> ${n}</td><td>${seen}</td><td>${apply}</td><td class="landed">${sc.landed?.[k] ?? ''}</td></tr>`).join('');
  sec.append(tk);
  // thumbnails
  const th = document.createElement('div'); th.className = 'thumbs';
  const thTitle = document.createElement('p'); thTitle.className = 'note'; thTitle.innerHTML = `Value thumbnails (click one to rebuild below from it). My pick: <b>#${sc.pick + 1}</b>. ${sc.pickWhy}`;
  sec.append(thTitle, th);
  const F = new Frame(), RC = compileRamps(sc);
  sc.thumbs.forEach((P, k) => {
    RID = RC.ids; F.clear(); const tf = { light: true, tex: false, motion: false }; const ex = sc.render(F, tf, P, 0); lightPass(F, tf, ex.L); sc.post?.call(sc, F, tf, P, 0, ex);
    const c = makeCanvas(W, H, 1); const g = c.getContext('2d'), img = g.createImageData(W, H);
    snap(F, img, RC, tf, ex.L); sc.postSnap?.call(sc, img, tf, P, 0, ex, sc);
    for (let i = 0; i < W * H; i++) { const l = (0.3 * img.data[i * 4] + 0.59 * img.data[i * 4 + 1] + 0.11 * img.data[i * 4 + 2]) / 255; const v = Math.round(clamp01(l * 1.2) * 3) * 85; img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; }
    g.putImageData(img, 0, 0); c.title = `thumbnail ${k + 1}`;
    const f = document.createElement('figure'); f.className = 'thumb' + (k === sc.pick ? ' picked' : ''); f.append(c); const cap = document.createElement('figcaption'); cap.textContent = `#${k + 1}`; f.append(cap);
    f.onclick = () => { sc.pick = k; for (const e of th.children) e.classList.remove('picked'); f.classList.add('picked'); rebuild(); };
    th.append(f);
  });
  // builds
  const row = document.createElement('div'); row.className = 'builds';
  sec.append(row); host.append(sec);
  const views = STAGES.map((st) => {
    const fig = document.createElement('figure'); const stack = document.createElement('div'); stack.className = 'stack';
    const cv = makeCanvas(W, H, S), fx = makeCanvas(W * 2, H * 2, S / 2);
    stack.append(cv, fx); fig.append(stack); const cap = document.createElement('figcaption'); cap.innerHTML = `<b>${st.name}</b>: ${st.note}`; fig.append(cap); row.append(fig);
    return { st, cv, fx, g: cv.getContext('2d'), gf: fx.getContext('2d'), img: cv.getContext('2d').createImageData(W, H) };
  });
  let props = null;
  function draw(v, t) {
    const P = sc.thumbs[sc.pick];
    RID = RC.ids; F.clear(); const ex = sc.render(F, v.st.flags, P, t); lightPass(F, v.st.flags, ex.L); sc.post?.call(sc, F, v.st.flags, P, t, ex);
    snap(F, v.img, RC, v.st.flags, ex.L); sc.postSnap?.call(sc, v.img, v.st.flags, P, t, ex, sc); v.g.putImageData(v.img, 0, 0);
    if (v.st.key === 'props') { props ??= propsLayer(sc); v.g.drawImage(props, 0, 0); }
    v.gf.clearRect(0, 0, W * 2, H * 2); sc.fx?.call(sc, v.gf, v.st.flags, P, t, ex);
  }
  function rebuild() { for (const v of views) draw(v, 0); }
  rebuild();
  let visible = false;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(row);
  return { tick(t) { if (!visible) return; for (const v of views) if (v.st.flags.motion) draw(v, t); } };
}

const host = document.getElementById('sp-host');
const blocks = ['kernel', 'jit', 'application'].map((id) => sceneBlock(host, id));
let last = 0;
function loop(now) {
  requestAnimationFrame(loop);
  if (now - last < 1000 / 12 - 1) return; last = now;
  const t0 = performance.now();
  for (const b of blocks) b.tick(now / 1000);
  window.spMs = performance.now() - t0;
}
requestAnimationFrame(loop);
window.SP_SCENES = SCENES;
