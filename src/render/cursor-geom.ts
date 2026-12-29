import { SPRITES, type Sprite } from '#src/pixel/sprites';

/**
 * Where the player's cursor and its bracket mark sit on screen. Pure (no DOM), shared by the scene's drawing and
 * the HUD's reveal layout, and unit-tested so the reveal's text never lands on the cursor.
 */

/** The cursor rests in clear air this far down the screen, above the floating console. */
export const CURSOR_FRAC = 0.37;
/** Extra share of the screen height the cursor sinks through a 3D layer's depths alongside the camera drop. */
export const CURSOR_SINK_FRAC = 0.14;
/** Half-size of the cursor's bracket box, the same for every cursor form (it breathes by +1). */
export const MARK_RX = 9;
export const MARK_RY = 11;
/** The brackets' black edge and breathing reach this far beyond MARK_RY (see Scene.drawMark). */
const MARK_EDGE = 3;

export type CursorForm = 'arrow' | 'ibeam' | 'block' | 'underscore' | 'bioscell' | 'bit';

/** Scene rows on a usual screen: the owner's pick on the density slider (2026-12-25: 6 real pixels each in a 977-high window at 2x). */
const ROWS = 326;
/** Never finer than this on a screen that could show the coarser grid of before: the cursor gets too small, and old 1x laptops too slow. */
const LEAST = 2.5;

/**
 * CSS pixels per scene pixel, always a whole number of the screen's real pixels (`dpr` of them to a CSS pixel), so every
 * scene pixel is the same size. About 326 scene rows on any screen, so the world reads the same size everywhere; capped by
 * width (at least 240 scene pixels across) so phones and portrait tablets keep a wide-enough world; never below 2.
 */
export function pixelScale(viewportW: number, viewportH: number, dpr = 1): number {
  const coarse = Math.max(2, Math.min(Math.round(viewportH / 270), Math.floor(viewportW / 240)));
  const want = (viewportH * dpr) / ROWS;
  const low = Math.floor(want);
  const real = want > Math.sqrt(low * (low + 1)) ? low + 1 : low; // the nearer by ratio: a step finer is as big as a step coarser
  return Math.min(coarse, Math.max(real, Math.ceil(Math.min(LEAST, coarse) * dpr)) / dpr);
}

/** The scene's canvas for a viewport: CSS pixels per scene pixel, its columns, and its rows. One row is spare, below: the sub-pixel slide moves the canvas up by under a scene pixel. */
export function sceneGrid(viewportW: number, viewportH: number, dpr = 1): { scale: number; W: number; H: number } {
  const scale = pixelScale(viewportW, viewportH, dpr);
  return { scale, W: Math.ceil(viewportW / scale), H: Math.ceil(viewportH / scale) + 1 };
}

/** The height the scene covers: the full layout viewport, so a phone's keyboard opening or closing doesn't shrink the canvas and leave black under it. */
export function coveredHeight(): number {
  return Math.max(window.innerHeight, document.documentElement.clientHeight || 0);
}

/** The scene's resting cursor row, in scene pixels, for a viewport. */
export function cursorRow(viewportW: number, viewportH: number, dpr = 1): number {
  const scale = pixelScale(viewportW, viewportH, dpr);
  return Math.round(Math.ceil(viewportH / scale) * CURSOR_FRAC);
}

/** Extra scene rows the cursor sinks downward at a 3D room's sink progress `sink` (0 at top, 1 at floor). */
export function cursorSinkRows(rows: number, sink: number): number {
  return Math.round(rows * CURSOR_SINK_FRAC * Math.max(0, Math.min(1, sink)));
}

/**
 * Centre of the bracket mark for a sprite drawn with its hotspot at (x, y): centred on the glyph, except a short
 * glyph (the underscore) sits at the bottom of the box, the way it sits at the bottom of a text cell.
 */
export function markCenter(spr: Sprite, x: number, y: number): { cx: number; cy: number } {
  const ox = x - spr.hx;
  const oy = y - spr.hy;
  return { cx: Math.round(ox + spr.w / 2), cy: Math.round(spr.h < 8 ? oy + spr.h - 7 : oy + spr.h / 2) };
}

/** Every sprite a cursor form can show at rest or in a reaction (the bit flips; Works on my machine is an hourglass). */
export function formSprites(form: CursorForm): Sprite[] {
  const own = form === 'bit' ? [SPRITES.bit0, SPRITES.bit1, SPRITES.bit] : [SPRITES[form]];
  return [...own, SPRITES.hourglass];
}

/** Vertical extent of the bracket mark, in scene pixels, over every sprite the form may show at the resting row. */
export function markExtentY(form: CursorForm, row: number): { top: number; bottom: number } {
  let top = Infinity;
  let bottom = -Infinity;
  for (const s of formSprites(form)) {
    const { cy } = markCenter(s, 0, row);
    top = Math.min(top, cy - MARK_RY - MARK_EDGE);
    bottom = Math.max(bottom, cy + MARK_RY + MARK_EDGE);
  }
  return { top, bottom };
}

/**
 * The mark's left and right edges (scene px) for a cursor drawn at column `col`, black edge and breathing included,
 * widened by how far the cursor can lean toward the mouse (NUDGE_MAX_X), so whatever passes behind it stays hidden.
 */
export function markExtentX(form: CursorForm, col: number): { left: number; right: number } {
  let left = Infinity;
  let right = -Infinity;
  for (const s of formSprites(form)) {
    const { cx } = markCenter(s, col, 0);
    left = Math.min(left, cx - MARK_RX - MARK_EDGE - NUDGE_MAX_X);
    right = Math.max(right, cx + MARK_RX + MARK_EDGE + NUDGE_MAX_X);
  }
  return { left, right };
}

/** How far (scene px) the cursor leans toward the player's real mouse at most: a tactile hint, not a follow. */
export const NUDGE_MAX_X = 3;
export const NUDGE_MAX_Y = 2;

/**
 * Where the cursor leans toward the real mouse pointer: (dx, dy) is the pointer minus the cursor, in scene px, and
 * `reach` the distance (scene px) at which the lean is full. The lean grows smoothly with distance and never passes
 * NUDGE_MAX_X / NUDGE_MAX_Y, so the cursor stays in its lane.
 */
export function cursorNudge(dx: number, dy: number, reach: number): { x: number; y: number } {
  const d = Math.hypot(dx, dy);
  if (d === 0 || reach <= 0) return { x: 0, y: 0 };
  const k = Math.min(1, d / reach);
  const ease = k * (2 - k); // eases out: near the cursor it barely moves
  return { x: (dx / d) * ease * NUDGE_MAX_X, y: (dy / d) * ease * NUDGE_MAX_Y };
}
