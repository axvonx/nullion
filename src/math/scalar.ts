/** Small sums every layout and animation uses. src/math imports nothing, so any folder may use it; src/architecture.test.ts fails on a second copy. */

/** `v` limited to [lo, hi]. NaN stays NaN. */
export const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v);
export const clamp01 = (v: number): number => clamp(v, 0, 1);
/** From `a` at t = 0 to `b` at t = 1, and on past them. */
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
/** How far `v` is from `from` to `to`: 0 before, 1 after, straight between. */
export const ramp = (from: number, to: number, v: number): number => clamp01((v - from) / (to - from));
/** Hermite smoothstep of t in [0, 1]. */
export const smoothstep = (t: number): number => t * t * (3 - 2 * t);
/** The same for any t: 0 below 0, 1 above 1. */
export const softstep = (t: number): number => smoothstep(clamp01(t));
/** A ramp that starts and stops gently (GLSL's smoothstep, its arguments in the same order). */
export const softRamp = (from: number, to: number, v: number): number => smoothstep(ramp(from, to, v));
