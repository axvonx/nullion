import { enforce } from '#src/core/enforce';
import { clamp, lerp, softstep } from '#src/math/scalar';

/** What the house is made of, in its own drawn pixels ("art pixels"). A room is a small copy of the screen, so it keeps the screen's shape. */
export interface Plan {
  readonly upright: boolean;
  /** The screen, in art pixels. */
  readonly vw: number;
  readonly vh: number;
  /** A room; the stairwell between the two columns; the wood between two rooms of a column. */
  readonly rw: number;
  readonly rh: number;
  readonly shaft: number;
  readonly gap: number;
  /** The wall beside the rooms, how far the roof reaches past it, and the wood between the roof and the first room. */
  readonly wall: number;
  readonly over: number;
  readonly frieze: number;
  /** Screen pixels to one of these. */
  readonly px: number;
}

/** Taller than this, a screen gets the phone's house (the rooms change over at the same shape: render/world3d/picture.ts). */
const UPRIGHT = 1.1;
/** Never drawn finer than this many screen pixels, however small the window. */
const LEAST = 1.5;

export function planFor(W: number, H: number, dpr: number): Plan {
  enforce(W > 0 && H > 0, `house: a screen of ${W} x ${H}`);
  const upright = H > W * UPRIGHT;
  const want = W / (upright ? 195 : 640);
  const px = Math.max(Math.ceil(LEAST * dpr), Math.round(want * dpr)) / dpr; // whole device pixels, so it stays crisp
  const vw = Math.ceil(W / px);
  const vh = Math.ceil(H / px);
  const k = vw / (upright ? 195 : 640);
  const s = (n: number) => Math.round(n * k);
  const rw = s(upright ? 69 : 208);
  const rh = Math.round((rw * H) / W);
  return upright ? { upright, vw, vh, rw, rh, shaft: s(21), gap: s(16), wall: s(7), over: s(8), frieze: s(17), px } : { upright, vw, vh, rw, rh, shaft: s(58), gap: s(20), wall: s(18), over: s(44), frieze: s(40), px };
}

/** The rooms go down in two columns, each half a room lower than the one before: where room `i` is, from the first one's corner. */
export const roomX = (p: Plan, i: number) => (i % 2 ? p.rw + p.shaft : 0);
export const roomY = (p: Plan, i: number) => Math.round(i * (p.rh / 2 + p.gap));

/** The house as the screen looks at it: from right in a room (`z` 0: the room fills the screen) to all of its width (`z` 1). */
export interface Look {
  /** Screen pixels to an art pixel. */
  readonly u: number;
  /** Where the first room's corner is on the screen. */
  readonly x: number;
  readonly y: number;
}

/** `at`: the room stood in. `pan`: the height looked at once outside, in art pixels from the first room's top. */
export function lookFrom(p: Plan, W: number, H: number, at: number, pan: number, z: number): Look {
  const near = W / p.rw; // the room is as wide as the screen
  const u = Math.exp(lerp(Math.log(near), Math.log(p.px), softstep(z)));
  const inside = near === p.px ? 1 : (u - p.px) / (near - p.px);
  const cx = lerp(p.rw + p.shaft / 2, roomX(p, at) + p.rw / 2, inside);
  const cy = lerp(pan, roomY(p, at) + p.rh / 2, inside);
  return { u, x: W / 2 - cx * u, y: H / 2 - cy * u };
}

/** The room at a point of the screen. */
export function roomAt(p: Plan, look: Look, n: number, x: number, y: number): number | undefined {
  const X = (x - look.x) / look.u;
  const Y = (y - look.y) / look.u;
  for (let i = 0; i < n; i++) if (X >= roomX(p, i) && X < roomX(p, i) + p.rw && Y >= roomY(p, i) && Y < roomY(p, i) + p.rh) return i;
  return undefined;
}

export const middleOf = (p: Plan, i: number) => roomY(p, i) + p.rh / 2;

/** The room nearest the height looked at. */
export function nearestRoom(p: Plan, n: number, pan: number): number {
  let b = 0;
  for (let i = 1; i < n; i++) if (Math.abs(middleOf(p, i) - pan) < Math.abs(middleOf(p, b) - pan)) b = i;
  return b;
}

/** How far up and down it can be looked at: the ridge comes clear of the little house hanging over it, the last room up to where a thumb is. `ridge`: the roof's top, from the first room's. `under`: where the little house ends, in screen pixels. */
export function panWithin(p: Plan, n: number, ridge: number, pan: number, under = 0): number {
  const top = ridge - Math.max((p.upright ? 104 : 150) * (p.vw / (p.upright ? 195 : 640)), under / p.px) + p.vh / 2;
  const foot = middleOf(p, n - 1) + p.rh * 0.42;
  return clamp(pan, Math.min(top, foot), foot);
}
