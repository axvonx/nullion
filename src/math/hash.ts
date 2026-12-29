/**
 * Chance that comes out the same every time. The kinds are not interchangeable: art, the day's order and quips are picked by them, so
 * swapping one for another, or changing a constant, deals everything anew. hash.test.ts pins their values.
 */

/** FNV-1a: a string to 32 bits, unsigned. */
export function fnv1a(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

/** A string to [0, 1). FNV-1a stirred once more, or strings that differ only at their end come out alike. */
export function hashString(s: string): number {
  let h = fnv1a(s);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** A whole number to [0, 1). */
export function hashInt(n: number): number {
  let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

/** A pair of whole numbers (a pixel, a cell) to [0, 1). */
export function hashPair(a: number, b = 0): number {
  let t = Math.imul(a * 374761393 + b * 668265263, 1274126177);
  t ^= t >>> 15;
  t = Math.imul(t, 2246822519);
  return ((t ^ (t >>> 13)) >>> 0) / 4294967296;
}

/** The shaders' hash, fract(sin(x) * 43758.5453): any number to [0, 1). The caller spreads its inputs out into `x`. */
export function hashSin(x: number): number {
  const s = Math.sin(x) * 43758.5453;
  return s - Math.floor(s);
}

/** mulberry32: a row of numbers in [0, 1), the same for the same seed. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
