// The light behind the cursor: a second, thinner outline in the cursor's own shape, cut in five from bottom to top. Each tier from Null pointer up lights one more colour of the spectrum; Bit Flip closes it, a whole running rainbow.
import { THREE, M, bx, grp, arrowShape, TIERS } from './stage.js'; import { LIGHT } from './light.js';
export const LIT = [0, 0, 1, 2, 3, 4, 5], SEG = 5, STEP = 0.13;
const FIVE = [['red', '#ff4632'], ['bitflip', '#ffe25a'], ['grass', '#5fe04a'], ['blue', '#4aa0ff'], ['race', '#c070ff']]; // the first tier to light has red, the next yellow on top of it, and so on
const RAIN = [['red', '#ff4632'], ['womm', '#ff9432'], ['bitflip', '#ffe25a'], ['grass', '#5fe04a'], ['leak', '#4ae0f0'], ['blue', '#4aa0ff'], ['race', '#b468ff'], ['heisenbug', '#ff60d0']];
const mats = ([b, c], k = 1) => M(b, '#' + new THREE.Color(c).multiplyScalar(k).getHexString(), { glow: true }), OFF = M('dark', '#5e587a'), OFF2 = M('dark', '#2c2839');
export const colour = (k, q) => (k === 6 ? '#ffffff' : FIVE[q][1]);
const P = arrowShape().getPoints().map((p) => [p.x - 0.35, p.y + 0.53]);
/** How far a point is from the cursor's shape (0 inside it). */
function dist(x, y) { let d = 1e9, inside = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, ay] = P[i], [bx2, by] = P[j]; if (ay > y !== by > y && x < ((bx2 - ax) * (y - ay)) / (by - ay) + ax) inside = !inside; const ux = bx2 - ax, uy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * ux + (y - ay) * uy) / (ux * ux + uy * uy || 1))); d = Math.min(d, Math.hypot(x - ax - t * ux, y - ay - t * uy)); } return inside ? 0 : d; }
/** Flat pieces of the band between a and b away from the cursor, n of them by height, `slit` left dark between two. s: the cursor's size. */
function pieces(s, a, b, n, slit, reach) { const c = 0.016, H = 0.53 * s + reach, W = 0.35 * s + reach, h = (2 * H) / n, out = Array.from({ length: n }, () => []);
  for (let y = -H; y < H; y += c) { const m = y + c / 2, q = Math.min(n - 1, Math.floor((m + H) / h)), into = m + H - q * h; if (slit && ((q > 0 && into < slit / 2) || (q < n - 1 && h - into < slit / 2))) continue; let from = null;
    for (let x = -W; x <= W + c; x += c) { const d = dist((x + c / 2) / s, m / s) * s, on = d > a && d <= b && x < W; if (on && from === null) from = x; if (!on && from !== null) { out[q].push(from, y, 0, x, y, 0, x, y + c, 0, from, y, 0, x, y + c, 0, from, y + c, 0); from = null; } } }
  return out.map((v) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array((v.length / 3) * 2).fill(0), 2)); g.computeVertexNormals(); return g; }); }
const flat = (p, g, m, z) => { const o = new THREE.Mesh(g, m); o.position.z = z; o.userData.rim = true; p.add(o); return o; };
const paint = (o, m) => { o.material = o.userData.mat = m; };
/** Which colour piece q of n shows, q seconds after it landed; null: still dark. The rainbow runs once it is closed. */
const at = (k, q, n, f, t, hue = q / n) => { if (k < 6) return q < LIT[k] && f > q * STEP ? FIVE[q] : null; const o = (q / n) * SEG; if (!(f > o * STEP)) return null; const run = f > SEG * STEP + 0.25 ? Math.floor(t * 5) : 0; return RAIN[(((Math.floor(hue * RAIN.length) + run) % RAIN.length) + RAIN.length) % RAIN.length]; };
export function outline(p, s, k, soft) { const g = grp(p), [gap, w, far] = soft ? [0.02, 0.085, 0.19] : [0.03, 0.125, 0.125], n = k === 6 ? 16 : SEG, slit = k === 6 ? 0 : soft ? 0 : 0.036;
  const back = flat(g, pieces(s, -1, soft ? 0.02 : 0.165, 1, 0, 0.17)[0], M('dark', '#0c0a11'), -0.012); void back;
  const a = pieces(s, gap, w, n, slit, far).map((q) => flat(g, q, OFF, 0)), b = soft ? pieces(s, w, 0.14, n, 0, far).map((q) => flat(g, q, OFF2, 0)) : [], c = soft ? pieces(s, 0.14, far, n, 0, far).map((q) => flat(g, q, OFF2, 0)) : [];
  return { g, tick(f, t) { a.forEach((o, q) => { const m = at(k, q, n, f, t); paint(o, m ? mats(m) : OFF); }); b.forEach((o, q) => { const m = at(k, q, n, f, t); o.visible = !!m; if (m) paint(o, mats(m, 0.6)); }); c.forEach((o, q) => { const m = at(k, q, n, f, t); o.visible = !!m; if (m) paint(o, mats(m, 0.3)); }); } }; }
/** The other reading: the legs of a chip round the inside of the picture frame, lit by height. */
export function legs(p, ow, h, k) { const L = 0.13, w = 0.06, list = [], put = (x, y, a, b) => { const o = bx(p, OFF, a, b, 0.05, x, y, 0.15); o.castShadow = false; o.userData.rim = true; list.push([o, y, (Math.atan2(y - h / 2, x) / 6.2832 + 1) % 1]); }, nx = 7, ny = 8;
  for (const s of [-1, 1]) for (let i = 0; i < ny; i++) put(s * (ow - 0.005), ((i + 0.5) / ny) * h, L, w); for (const y of [0.005, h - 0.005]) for (let i = 0; i < nx; i++) put(((i + 0.5) / nx - 0.5) * 2 * ow * 0.94, y, w, L);
  return { g: p, tick(f, t) { for (const [o, y, hue] of list) { const n = k === 6 ? 16 : SEG, m = at(k, Math.max(0, Math.min(n - 1, Math.floor((y / h) * n))), n, f, t, hue); paint(o, m ? mats(m) : OFF); } } }; }

// ---- G2: a thin strip of light on the chip's own rim, clear of the pins, with real lamps along it (stage.js draws what they light)
const SLICES = 32, FILL = 5 * STEP, turn = (x, y) => (Math.atan2(x, y) / 6.28318 + 1) % 1; // 0 at the top, clockwise
const pure = (h) => { const c = new THREE.Color(h), lo = Math.min(c.r, c.g, c.b); return c.set(c.r - lo * 0.9, c.g - lo * 0.9, c.b - lo * 0.9); }, LAMPS = ['#ff1c10', '#ffc414', '#28e020', '#2070ff', '#a030ff'].map(pure), col = ['#ff1c10', '#ff6a10', '#ffc414', '#28e020', '#18d0e8', '#2070ff', '#8a30ff', '#ff30b0'].map(pure), hot = ([b, c], dim = 1) => M(b, '#' + (b === 'red' ? new THREE.Color('#e63a2c') : new THREE.Color(c).lerp(new THREE.Color('#ffffff'), 0.1)).multiplyScalar(dim).getHexString(), { glow: true });
export const BOUNCE = 0.25;
/** r: half the chip's width; z: the strip's height. Returns the lamps and their clock (f: seconds after the cursor landed). */
export function edge(chip, r, k, z) { const all = k === 6, lamps = [], strips = [], w0 = 0.03, w1 = 0.018, mid = (w1 - w0) / 2, wide = w0 + w1, R = r + mid;
  // corner to corner, clockwise from the top left
  const at = (u) => { const s = (((u % 1) + 1) % 1) * 4, e = Math.floor(s), v = (s - e) * 2 - 1; return [[v * R, R], [R, -v * R], [-v * R, -R], [-R, v * R]][e]; }, hue = (x, y) => turn(x, y), high = (y) => Math.min(SEG - 1, Math.max(0, Math.floor(((y + R) / (2 * R)) * SEG)));
  const bar = (x, y, w, h, q, u) => { const o = bx(chip, FIVE_M[DIMS][0], w, h, 0.03, x, y, z); o.castShadow = o.receiveShadow = false; o.userData.rim = true; o.visible = false; strips.push([o, q, u, y]); };
  const lamp = (x, y, q, u, len) => { const nx = Math.abs(x) >= R - 1e-6 ? Math.sign(x) : 0, ny = Math.abs(y) >= R - 1e-6 ? Math.sign(y) : 0, put = (out, h, pow) => { const l = new THREE.PointLight('#000000', 0, 1.15, 2); l.position.set(x + nx * out, y + ny * out, h); l.userData.lamp = true; chip.add(l); lamps.push([l, q, u, y, pow * len]); }; put(0.11, z + (all ? 0.025 : 0.06), 1); put(0.32, 0.24, BOUNCE); }; // the second is the light the board throws back: low, outside the pins, weaker
  if (all) for (let i = 0; i < SLICES; i++) { const [x, y] = at((i + 0.5) / SLICES), side = Math.abs(x) >= R - 1e-6, L = (2 * R) / (SLICES / 4) + 0.002; bar(x, y, side ? wide : L, side ? L : wide, 0, hue(x, y)); if (i % 2 === 0) { const p = at((i + 1) / SLICES + 1e-4); lamp(p[0], p[1], 0, hue(...p), (2 * R) / 4); } }
  else for (let q = 0; q < LIT[k]; q++) { const h = (2 * R) / SEG, y = -R + (q + 0.5) * h; for (const s of [-1, 1]) { bar(s * R, y, wide, h, q, 0); lamp(s * R, y, q, 0, h); } if (!q) { bar(0, -R, 2 * R + wide, wide, 0, 0); const n = Math.ceil((2 * R) / 0.32); for (let i = 0; i < n; i++) lamp(-R + ((i + 0.5) * 2 * R) / n, -R, 0, 0, (2 * R) / n); } }
  const c = new THREE.Color(), run = (f) => Math.max(0, f - FILL - 0.15) * 0.28, on = (q, y, f) => (all ? ((y + R) / (2 * R)) * FILL : q * STEP);
  return { lamps, tick(f) { const u0 = run(f), v = LIGHT[TIERS[k]] / 100, dim = Math.round(Math.min(1, v) * DIMS); // v squared: what lands on the board goes through a square root on its way to the screen (stage.js), so the slider feels even
    for (const [o, q, u, y] of strips) { o.visible = f > on(q, y, f); if (o.visible) paint(o, all ? RAIN_M[dim][Math.floor((((u - u0) % 1) + 1) * RAIN.length) % RAIN.length] : FIVE_M[dim][q]); }
    for (const [l, q, u, y, pow] of lamps) { const e = f - on(q, y, f); if (e <= 0) { l.intensity = 0; continue; } if (all) { const a = ((((u - u0) % 1) + 1) % 1) * col.length, i = Math.floor(a); c.copy(col[i % col.length]).lerp(col[(i + 1) % col.length], a - i); } else c.copy(LAMPS[q]); l.color.copy(c); l.intensity = POWER * v * v * pow * (1 + 1.6 * Math.max(0, 1 - e / 0.35)); } } }; }
// the strip itself dims to a little over half at 0, so a lit segment still reads as lit
const POWER = 1.15, DIMS = 8, dims = (list) => Array.from({ length: DIMS + 1 }, (_, i) => list.map((m) => hot(m, 0.4 + (0.6 * i) / DIMS))), FIVE_M = dims(FIVE), RAIN_M = dims(RAIN);
