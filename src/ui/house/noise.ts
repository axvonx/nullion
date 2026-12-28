/** Small numbers for drawing by the pixel: chance that is the same every time, soft noise, colour. No page code: the house is painted in a worker. */
export type Rgb = [number, number, number];

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Soft step from 0 at `a` to 1 at `b`. */
export const soft = (a: number, b: number, x: number) => {
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
export const ease = (k: number) => soft(0, 1, k);

export const hash = (a: number, b = 0) => {
  let t = Math.imul(a * 374761393 + b * 668265263, 1274126177);
  t ^= t >>> 15;
  t = Math.imul(t, 2246822519);
  return ((t ^ (t >>> 13)) >>> 0) / 4294967296;
};
/** Value noise, 0 to 1. */
export const vn = (x: number, y: number, s = 0) => {
  const a = Math.floor(x);
  const b = Math.floor(y);
  const f = x - a;
  const g = y - b;
  const u = f * f * (3 - 2 * f);
  const v = g * g * (3 - 2 * g);
  const p = hash(a + s * 131, b);
  const q = hash(a + 1 + s * 131, b);
  const r = hash(a + s * 131, b + 1);
  const t = hash(a + 1 + s * 131, b + 1);
  return p + (q - p) * u + (r - p) * v + (p - q - r + t) * u * v;
};
/** Three sizes of it, one over another. */
export const fbm = (x: number, y: number, s = 0) => vn(x, y, s) * 0.55 + vn(x * 2.1, y * 2.1, s + 1) * 0.29 + vn(x * 4.3, y * 4.3, s + 2) * 0.16;

export const rgb = (hex: string): Rgb => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
export const blend = (a: Rgb, b: Rgb, k: number): Rgb => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const times = (c: Rgb, m: number): Rgb => [c[0] * m, c[1] * m, c[2] * m];

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
/** The game's woven 4x4 dither: the threshold at a pixel, 0 to 1. */
export const weave = (x: number, y: number) => (BAYER[(y & 3) * 4 + (x & 3)]! + 0.5) / 16;
