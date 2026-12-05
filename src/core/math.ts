/** The small number helpers every animation and layout uses: one copy each (they used to be redefined per file,
 *  one with its arguments in another order). */

/** `v` limited to [lo, hi]. NaN stays NaN. */
export const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v);
export const clamp01 = (v: number): number => clamp(v, 0, 1);
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
/** Hermite smoothstep of t in [0, 1]. */
export const smoothstep = (t: number): number => t * t * (3 - 2 * t);
export const easeOutCubic = (p: number): number => 1 - (1 - p) ** 3;
export const easeInOutCubic = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** Overshoots a little past 1 before settling (the tier dives' bounce). */
export function easeOutBack(p: number): number {
  const c1 = 1.25;
  const c3 = c1 + 1;
  return 1 + c3 * (p - 1) ** 3 + c1 * (p - 1) ** 2;
}
