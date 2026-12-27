// One-shots computed sample by sample: the drums, the crash, the rooms. No recordings here. Same input, same output.
const rng = (s) => () => ((s = Math.imul(s ^ (s >>> 15), 1 | s), s ^= s + Math.imul(s ^ (s >>> 7), 61 | s), (s ^ (s >>> 14)) >>> 0) / 4294967296) * 2 - 1;
const { sin, exp, tanh, PI, min, max, pow } = Math, TAU = PI * 2;
function svf(sr, type) { // state variable filter; f and q may change every sample
  let a = 0, b = 0; return (x, f, q = 0.7) => { const g = Math.tan(PI * min(f, sr * 0.45) / sr), k = 1 / q, d = 1 / (1 + g * (g + k)), h = (x - a * (g + k) - b) * d, bp = g * h + a, lp = g * bp + b; a = g * h + bp; b = g * bp + lp; return type === 'hp' ? h : type === 'bp' ? bp : lp; }; }
const make = (sr, secs, f) => { const n = Math.floor(sr * secs), o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = f(i / sr, i); const e = min(n, Math.floor(sr * 0.004)); for (let i = 0; i < e; i++) o[n - 1 - i] *= i / e; return o; };
const norm = (o, p = 0.95) => { let m = 0; for (const v of o) m = max(m, Math.abs(v)); for (let i = 0; i < o.length; i++) o[i] *= p / m; return o; };

/** The kick: a sine that falls from about 700 Hz to the key's root (take: "the long fall"), driven hard, with a click on top. */
export function kick(sr, root = 55) {
  const r = rng(7), hp = svf(sr, 'hp'), lp = svf(sr, 'lp'), body = svf(sr, 'bp'); let ph = 0;
  return norm(make(sr, 0.36, (t) => {
    const f = root + 520 * exp(-t / 0.009) + 150 * exp(-t / 0.032); ph += f / sr;
    const env = t < 0.04 ? 1 : exp(-(t - 0.04) / 0.082), s = sin(TAU * ph) * env, d = tanh(s * 4.2) * 0.8 + tanh(s * 14) * 0.16 * exp(-t / 0.06);
    const click = hp(r(), 2500) * exp(-t / 0.0035) * 0.55, grit = body(tanh(s * 9), 900, 0.8) * 0.3 * exp(-t / 0.05);
    return lp(d + click + grit, 9000, 0.6) * min(1, (0.36 - t) / 0.03);
  }));
}
export const clap = (sr) => { const r = rng(21), b = svf(sr, 'bp'), h = svf(sr, 'hp'); return norm(make(sr, 0.28, (t) => { let e = 0; for (const d of [0, 0.011, 0.021]) if (t >= d) e = max(e, exp(-(t - d) / 0.0045)); if (t > 0.03) e = max(e, 0.75 * exp(-(t - 0.03) / 0.05)); return tanh(h(b(r(), 1500, 1.1), 700) * e * 5); })); };
export const snare = (sr) => { const r = rng(5), b = svf(sr, 'bp'), h = svf(sr, 'hp'); let p = 0; return norm(make(sr, 0.26, (t) => { p += (175 + 160 * exp(-t / 0.012)) / sr; return tanh(3.2 * (0.55 * sin(TAU * p) * exp(-t / 0.05) + 0.9 * h(b(r(), 2300, 0.6), 500) * exp(-t / 0.07))); })); };
export const rim = (sr) => { let p = 0, q = 0; return norm(make(sr, 0.07, (t) => { p += 1660 / sr; q += 520 / sr; return tanh(4 * (sin(TAU * p) * 0.6 + sin(TAU * q)) * exp(-t / 0.009)); })); };
const METAL = [205.3, 304.4, 369.6, 522.7, 540, 800]; // the six squares of the old drum machines
const metal = (sr, mul, seed) => { const ph = METAL.map((_, i) => ((i * 0.37 + seed) % 1)); return () => { let s = 0; for (let i = 0; i < 6; i++) { ph[i] = (ph[i] + METAL[i] * mul / sr) % 1; s += ph[i] < 0.5 ? 1 : -1; } return s / 6; }; };
export const hat = (sr, decay, secs, seed = 1, f = 7800) => { const r = rng(seed * 13 + 3), m = metal(sr, 1.42, seed * 0.13), h = svf(sr, 'hp'), h2 = svf(sr, 'hp'), l = svf(sr, 'lp'); return norm(make(sr, secs, (t) => l(tanh(2.4 * h2(h(m() * 0.75 + r() * 0.6, f, 0.9), f * 0.8)), 13500) * exp(-t / decay) * min(1, t / 0.0006))); };
export const ride = (sr) => { const m = metal(sr, 2.03, 0.2), m2 = metal(sr, 2.71, 0.5), b = svf(sr, 'bp'), h = svf(sr, 'hp'), r = rng(31); return norm(make(sr, 0.7, (t) => tanh(2 * h(b(m() + m2() * 0.6 + r() * 0.25, 6200, 0.8), 3800)) * (0.55 * exp(-t / 0.02) + 0.45 * exp(-t / 0.2)))); };
export const crash = (sr) => { const m = metal(sr, 1.83, 0.7), r = rng(77), h = svf(sr, 'hp'), l = svf(sr, 'lp'); return norm(make(sr, 2.6, (t) => l(h(m() * 0.45 + r() * 0.8, 3200), 4500 + 9000 * exp(-t / 0.5)) * exp(-t / 0.62))); };
export const boom = (sr, root = 55) => { let p = 0; const r = rng(3), l = svf(sr, 'lp'); return norm(make(sr, 1.7, (t) => { p += (root * 0.75 + root * 1.6 * exp(-t / 0.16)) / sr; return tanh(2.6 * sin(TAU * p)) * exp(-t / 0.5) + l(r(), 200 + 2600 * exp(-t / 0.12)) * exp(-t / 0.3) * 0.7; })); };
export const reverse = (o) => Float32Array.from(o).reverse();
/** A room: noise that dies away, darker as it goes. Left and right differ. early: a few hard walls first */
export function room(sr, secs, bright, dark, early = 0, seed = 1) {
  return [0, 1].map((c) => { const r = rng(seed * 101 + c * 57 + 9), l = svf(sr, 'lp'), h = svf(sr, 'hp'), o = make(sr, secs, (t) => h(l(r(), dark + (bright - dark) * exp(-t / (secs * 0.18)), 0.6), 180) * exp(-t / (secs * 0.16)) * min(1, t / 0.002));
    for (let k = 0; k < early; k++) { const i = Math.floor(sr * (0.007 + 0.011 * k + 0.0037 * ((k * 7 + c * 3) % 5))); o[i] += (k % 2 ? -1 : 1) * 0.55 * pow(0.78, k); }
    let e = 0; for (const v of o) e += v * v; const g = 1 / Math.sqrt(e); for (let i = 0; i < o.length; i++) o[i] *= g; return o; }); }
export const noise = (sr, secs) => { const r = rng(99); return make(sr, secs, () => r()); };

/** Hits made out of recordings: parts are laid over each other, some noise is added, everything goes through one overdriven stage and is cut short, so it is one object and not a layer. */
export function forge(sr, S, parts, { secs = 0.25, drive = 4, hp = 60, lp = 9000, decay = 0.1, hold = 0.02, hiss = 0, hissF = 3000, crush = 0, ring = 0, seed = 1 } = {}) {
  const r = rng(seed * 17 + 5), h = svf(sr, 'hp'), l = svf(sr, 'lp'), nb = svf(sr, 'bp'); let c = 0, held = 0;
  return norm(make(sr, secs, (t, i) => { let x = 0; for (const [k, rate, v, late = 0] of parts) { const a = S[k], q = (i - late * sr) * rate, j = Math.floor(q); if (j >= 0 && j + 1 < a.length) x += (a[j] + (a[j + 1] - a[j]) * (q - j)) * v; }
    if (hiss) x += nb(r(), hissF, 0.7) * hiss; if (ring) x *= sin(TAU * ring * t); const env = t < hold ? 1 : exp(-(t - hold) / decay); x = l(h(tanh(x * drive), hp), lp) * env; if (crush) { if (c++ % crush === 0) held = Math.round(x * 12) / 12; return held; } return x; })); }
/** The iron kick: the same long fall, but its tail is overdriven until it growls and a steel plate is inside the first moment. */
export function ironKick(sr, S, root = 55, { tail = 0.115, dirt = 7, plate = 0.5, secs = 0.41 } = {}) {
  const r = rng(7), hp = svf(sr, 'hp'), lp = svf(sr, 'lp'), pb = svf(sr, 'bp'), gb = svf(sr, 'bp'), a = S.slam, d = S.door; let ph = 0;
  return norm(make(sr, secs, (t, i) => { const f = root + 430 * exp(-t / 0.011) + 120 * exp(-t / 0.04); ph += f / sr; const env = t < 0.05 ? 1 : exp(-(t - 0.05) / tail), s = sin(TAU * ph) * env; const j = i >> 1, st = pb(((a[j] ?? 0) + (d[i] ?? 0) * 0.8), 520, 0.6) * exp(-t / 0.06) * plate * 2.2;
    const low = tanh(s * 3.2), bent = tanh((s + 0.18 * env + st) * dirt) - tanh(0.18 * env * dirt), grit = gb(bent, 420, 0.5) * 0.75; return lp(tanh(low * 0.85 + grit + st * 0.4 + hp(r(), 2200) * exp(-t / 0.004) * 0.5), 6500, 0.6) * min(1, (secs - t) / 0.04); })); }

/** A hit that starts high and rolls off into the sub: it lands on the root at once, then keeps sinking. from, to: in roots; plate: steel in the first moment; rub: rubble over it */
export function deepHit(sr, S, root, { from = 5, to = 0.6, secs = 0.8, tail = 0.25, dirt = 3, plate = 0.25, rub = 0 }) { const r = rng(41), l = svf(sr, 'lp'), n = svf(sr, 'lp'), b = svf(sr, 'bp'), low = max(30, root * to); let ph = 0;
  return norm(make(sr, secs, (t, i) => { const f = low + (root - low) * exp(-t / (secs * 0.3)) + root * (from - 1) * exp(-t / 0.02); ph += f / sr; const env = t < 0.05 ? 1 : exp(-(t - 0.05) / tail), st = b(S.slam[i >> 1] ?? 0, 420, 0.6) * exp(-t / 0.08) * plate * 2; return (l(tanh(sin(TAU * ph) * dirt) * 0.9, 900, 0.6) * env + st + rub * n(r(), 90 + 1400 * exp(-t / 0.15)) * exp(-t / (secs * 0.25))) * min(1, (secs - t) / 0.06); })); }

/** A struck barrel: a low drum with a steel rim, overdriven. mul: its pitch in roots */
export function barrel(sr, S, root, mul, { secs = 0.42, tail = 0.11, dirt = 4, rim = 0.35 } = {}) { const l = svf(sr, 'lp'), b = svf(sr, 'bp'); let ph = 0; return norm(make(sr, secs, (t, i) => { const f = root * mul * (1 + 1.5 * exp(-t / 0.014) + 0.18 * exp(-t / 0.09)); ph += f / sr; const env = t < 0.03 ? 1 : exp(-(t - 0.03) / tail); return (l(tanh(sin(TAU * ph) * env * dirt), 1100, 0.7) * 0.9 + b(S.tube[i] ?? 0, 620 * mul ** 0.5, 0.8) * exp(-t / 0.035) * rim * 2.4) * min(1, (secs - t) / 0.05); })); }
