// The two instruments and the air round them, sample by sample. Same input, same output.
export const SR = 44100; const TAU = Math.PI * 2, { sin, exp, min, max } = Math;
export const hz = (p) => 261.6256 * 2 ** (p / 12);
export const rng = (s) => () => ((s = Math.imul(s ^ (s >>> 15), 1 | s), s ^= s + Math.imul(s ^ (s >>> 7), 61 | s), (s ^ (s >>> 14)) >>> 0) / 4294967296) * 2 - 1;
const smooth = (x) => { x = min(1, max(0, x)); return x * x * (3 - 2 * x); };
function band(f, q) { const w = TAU * f / SR, a = sin(w) / (2 * q), c = Math.cos(w); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = (a * x - a * x2 + 2 * c * y1 - (1 - a) * y2) / (1 + a); x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
/** adds partials [[multiple, gain, how fast it fades in], ...] of one note into o */
function partials(o, t, secs, f, gain, list, env, seed) { const n = Math.floor(secs * SR), i0 = Math.floor(t * SR), r = rng(seed);
  for (const [m, g, late = 0] of list) { if (f * m > 9500 || g < 1e-4) continue; let c = 1, s = 0; const ph = r() * Math.PI, w = TAU * f * m / SR, cw = Math.cos(w), sw = sin(w); c = Math.cos(ph); s = sin(ph);
    for (let i = 0; i < n; i++) { const x = i / SR, e = env(x); o[i0 + i] += s * g * gain * e * (late ? smooth(x / late) * (0.55 + 0.45 * e) : 1); const k = c * cw - s * sw; s = s * cw + c * sw; c = k; } } }
/** a small concertina: one free reed and, quieter, its neighbour a hair sharp; the bellows swell in a long note */
export function reed(o, t, len, p, v, seed) { const f = hz(p), rel = 0.11, secs = len + rel, list = [];
  const env = (x) => smooth(x / 0.055) * (x > len ? smooth(1 - (x - len) / rel) : 1) * (0.82 + 0.18 * sin(Math.PI * min(1, x / max(0.5, len))));
  for (let m = 1; m <= 24; m++) { const F = f * m, body = 1 / (1 + (F / 1500) ** 2) + 0.22 * exp(-(((F - 1250) / 420) ** 2)); list.push([m, body / m ** 0.55 * (m % 2 ? 1 : 0.72), m > 2 ? 0.05 + m * 0.006 : 0]); }
  partials(o, t, secs, f, 0.3 * v, list, env, seed); partials(o, t, secs, f * 2 ** (5 / 1200), 0.1 * v, list, env, seed + 1);
  const r = rng(seed + 2), b = band(1900, 0.8), i0 = Math.floor(t * SR); for (let i = 0; i < secs * SR; i++) o[i0 + i] += b(r()) * 0.012 * v * env(i / SR); }
/** a stopped wooden pipe: nearly a pure tone with a little third, a soft breath as it starts to speak, and a quiet octave above in the melody */
export function pipe(o, t, len, p, v, seed, lead = true) { const f = hz(p), rel = 0.09, secs = len + rel, at = lead ? 0.032 : 0.045;
  const env = (x) => smooth(x / at) * (x > len ? smooth(1 - (x - len) / rel) : 1) * (1 - 0.035 * (1 + sin(TAU * 4.7 * (x + t))) * smooth((x - 0.25) / 0.4));
  partials(o, t, secs, f, 0.42 * v, [[1, 1], [2, 0.05, 0.05], [3, 0.16, 0.03], [5, 0.035, 0.05], [7, 0.01, 0.05], ...(lead ? [[2, 0.13, 0.04], [4, 0.025, 0.06]] : [])], env, seed);
  const r = rng(seed + 2), b = band(min(5000, f * 3), 2.5), i0 = Math.floor(t * SR), g = (lead ? 0.16 : 0.07) * v; for (let i = 0; i < 0.09 * SR; i++) { const x = i / SR; o[i0 + i] += b(r()) * g * smooth(x / 0.006) * exp(-x / 0.022); } }
/** a small space: four delays that feed each other. secs: how long it rings, dark: 0 to 1; returns left and right of the ringing alone. It goes round the loop once more, so the tail of the end lies under the start */
export function air(x, secs, dark, pre) { const T = [1301, 1699, 2087, 2503], D = T.map((n) => new Float32Array(n)), k = [0, 0, 0, 0], lp = [0, 0, 0, 0], g = T.map((n) => 10 ** (-3 * n / SR / secs)), L = new Float32Array(x.length), R = new Float32Array(x.length), P = Math.floor(pre * SR), N = x.length;
  for (let i = -Math.floor(3 * SR); i < N; i++) { const y = D.map((d, j) => d[k[j]]), h = (y[0] + y[1] + y[2] + y[3]) / 2, u = x[(i - P + 2 * N) % N]; if (i >= 0) { L[i] = y[0] + y[2] * 0.6 - y[3] * 0.4; R[i] = y[1] + y[3] * 0.6 - y[2] * 0.4; }
    for (let j = 0; j < 4; j++) { lp[j] += (1 - dark) * (y[j] - h - lp[j]); D[j][k[j]] = u * 0.5 + lp[j] * g[j]; k[j] = (k[j] + 1) % T[j]; } } return [L, R]; }
/** loudest 400 ms in LUFS (BS.1770 weighting) */
export function moment(L, R, from = 0, to = L.length) { const K = (x) => { const bq = (x, [b0, b1, b2, a1, a2]) => { const y = new Float64Array(x.length); let p = 0, q = 0, r = 0, s = 0; for (let i = 0; i < x.length; i++) { const v = b0 * x[i] + b1 * p + b2 * q - a1 * r - a2 * s; q = p; p = x[i]; s = r; r = v; y[i] = v; } return y; };
    const f = (f0, Q) => { const K = Math.tan(Math.PI * f0 / SR); return [K, 1 + K / Q + K * K, Q]; }; const [a, A, qa] = f(1681.974450955533, 0.7071752369554196), Vh = 10 ** (3.999843853973347 / 20), Vb = Vh ** 0.4996667741545416, [b, B, qb] = f(38.13547087602444, 0.5003270373238773);
    return bq(bq(x, [(Vh + Vb * a / qa + a * a) / A, 2 * (a * a - Vh) / A, (Vh - Vb * a / qa + a * a) / A, 2 * (a * a - 1) / A, (1 - a / qa + a * a) / A]), [1, -2, 1, 2 * (b * b - 1) / B, (1 - b / qb + b * b) / B]); };
  const l = K(L.subarray(from, to)), r = K(R.subarray(from, to)), n = Math.floor(0.4 * SR); let s = 0, best = 0; for (let i = 0; i < l.length; i++) { s += l[i] ** 2 + r[i] ** 2; if (i >= n) s -= l[i - n] ** 2 + r[i - n] ** 2; if (i >= n - 1) best = max(best, s); } return -0.691 + 10 * Math.log10(best / n + 1e-14); }
