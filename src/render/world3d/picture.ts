import type { LayerId } from '../../core/layers';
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

/** A window narrower than the picture cuts its sides; these rooms have their name near one, and lean to it: -1 keeps all of the left, 1 all of the right. */
const LEAN: Partial<Record<LayerId, number>> = { userspace: -0.85, drivers: -0.9, firmware: -0.9 };
export const leanOf = (id: LayerId) => LEAN[id] ?? 0;

/** Where a picture's top left corner goes on a canvas `W` x `H`, for a room (or a change of rooms) that leans by `lean`. */
export function cornerOf({ framing, w, h }: Picture, W: number, H: number, lean: number): { x: number; y: number } {
  return { x: Math.round(((W - w) / 2) * (1 + lean)), y: framing === 'phone' ? 0 : Math.round((H - h) / 2) };
}

/** The upright shot as it was framed (REF in the workshop's phone.js). */
const SHOT = { w: 195, h: 312 };
/**
 * The loading screen's drawings as they are baked (scripts/loading/bake.mjs), and the point of them that stays in the middle of the
 * view on every screen. The upright one is larger than any screen shows of it: the room's camera never stretches its shot, a wider or
 * longer screen sees more round the same middle. It reaches from pages 1.1 times as high as wide to 2.5 times.
 */
export const DRAWN = {
  wide: { w: 480, h: 272, cx: 240, cy: 136 },
  phone: { w: 384, h: 490, cx: 192, cy: 182 },
} as const satisfies Record<Framing, { w: number; h: number; cx: number; cy: number }>;

/**
 * Pixels of the picture to one of its drawing's: what the room's own camera does (three/kit.js, and `shot` in phone.js). `still`: what a
 * machine that only gets the still pictures sees; an upright one always fills the width (`StillRoom.paint`), round the same middle.
 */
export function drawnScale({ framing, w, view }: Picture, still = false): number {
  if (framing === 'wide') return w / DRAWN.wide.w;
  return still ? w / SHOT.w : Math.min(w / SHOT.w, view / SHOT.h);
}
