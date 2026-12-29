import { lerp } from './scalar';

/** An upright rectangle: its upper left corner and its size, in whatever unit its owner says. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Whether two share any of their inside; edges that only touch do not count. */
export const overlap = (a: Box, b: Box): boolean => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** From `a` at k = 0 to `b` at k = 1. */
export const mixBox = (a: Box, b: Box, k: number): Box => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });
