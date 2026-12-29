import { clamp01, lerp, smoothstep } from './scalar';

/** How a move goes from 0 to 1. `p` is the share of its time that has passed. */

export const easeOutCubic = (p: number): number => 1 - (1 - p) ** 3;
export const easeOutQuart = (p: number): number => 1 - (1 - clamp01(p)) ** 4;
export const easeInOutCubic = (p: number): number => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const easeInOutQuart = (p: number): number => (p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2);

/** Overshoots a little past 1 before settling (the tier dives' bounce). */
export function easeOutBack(p: number): number {
  const c1 = 1.25;
  const c3 = c1 + 1;
  return 1 + c3 * (p - 1) ** 3 + c1 * (p - 1) ** 2;
}

/** Released toward 1, `t` seconds ago: overshoots a little and settles. `hz`: how quick; `ring`: 0 dead to 1 bouncy. */
export function spring(t: number, hz = 4, ring = 0.45): number {
  if (t <= 0) return 0;
  const z = 1 - 0.75 * ring;
  const w = hz * 2 * Math.PI;
  const d = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + ((z * w) / d) * Math.sin(d * t));
}

/** 0..1 with a small pull-back first, then a springy arrival, over `dur` seconds: a move is prepared. */
export function heave(t: number, dur: number): number {
  const p = t / dur;
  if (p <= 0) return 0;
  if (p < 0.2) return -0.05 * smoothstep(p / 0.2);
  return lerp(-0.05, 1, spring((p - 0.2) * dur, 1.35 / dur, 0.35));
}
