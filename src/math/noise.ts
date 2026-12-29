import { hashPair } from './hash';
import { smoothstep } from './scalar';

/** Soft noise and the game's woven dither, by the pixel. */

/** Value noise, 0 to 1. */
export function valueNoise(x: number, y: number, seed = 0): number {
  const a = Math.floor(x);
  const b = Math.floor(y);
  const u = smoothstep(x - a);
  const v = smoothstep(y - b);
  const p = hashPair(a + seed * 131, b);
  const q = hashPair(a + 1 + seed * 131, b);
  const r = hashPair(a + seed * 131, b + 1);
  const t = hashPair(a + 1 + seed * 131, b + 1);
  return p + (q - p) * u + (r - p) * v + (p - q - r + t) * u * v;
}
/** Three sizes of it, one over another. */
export const fbm = (x: number, y: number, seed = 0): number =>
  valueNoise(x, y, seed) * 0.55 + valueNoise(x * 2.1, y * 2.1, seed + 1) * 0.29 + valueNoise(x * 4.3, y * 4.3, seed + 2) * 0.16;

/** The 4x4 Bayer matrix, 0..15, by row. */
export const BAYER16: readonly number[] = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
/** The same as thresholds, in the middle of their steps: 1/32 .. 31/32. */
export const BAYER01: readonly number[] = BAYER16.map((v) => (v + 0.5) / 16);
/** The dither's threshold at a pixel. */
export const weave = (x: number, y: number): number => BAYER01[(y & 3) * 4 + (x & 3)]!;
