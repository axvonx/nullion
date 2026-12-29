import { enforce } from '#src/core/enforce';

/** What a post-pass draws into: the scene canvas with a same-size scratch canvas for copy-and-displace effects. */
export interface Surface {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  scratch: HTMLCanvasElement;
  scratchCtx: CanvasRenderingContext2D;
  /** Scene size in scene pixels. */
  W: number;
  H: number;
}

export function get2d(c: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = c.getContext('2d', { willReadFrequently: true });
  enforce(ctx, '2D canvas unavailable');
  return ctx;
}
