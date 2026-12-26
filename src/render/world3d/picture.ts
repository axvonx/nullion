import type { Framing } from './files';

/** Drawn pixels of the approved pictures (three/kit.js). */
export const PIC_W = 300;
export const PIC_H = 170;
export const PHONE_AREA = 0.74;
const UPRIGHT = 1.1;

/** A screen's picture: which shot, its size, and how many of its rows, from the top, hold the approved view. */
export interface Picture {
  framing: Framing;
  w: number;
  h: number;
  view: number;
}

/** The upright shot is never framed in fewer rows: below about 170 its picture has less than a pixel to each of the approved one's, and comes out white. */
const LEAST_VIEW = 190;

/**
 * The picture that covers a canvas `W` x `H`. `held`: how high the upright shot already stands at this very width, 0 if it
 * doesn't. It stays as it is when the page gets lower (some browsers shorten it for the keyboard): only its bottom is cut.
 */
export function pictureFor(W: number, H: number, held: number): Picture {
  if (H > W * UPRIGHT || held) {
    const h = Math.max(H, held, Math.ceil(LEAST_VIEW / PHONE_AREA));
    return { framing: 'phone', w: W, h, view: Math.round(h * PHONE_AREA) };
  }
  const w = Math.max(PIC_W, W, Math.ceil((H * PIC_W) / PIC_H));
  const h = Math.round((PIC_H * w) / PIC_W);
  return { framing: 'wide', w, h, view: h };
}
