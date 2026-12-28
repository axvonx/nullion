import { enforce } from '../../core/enforce';
import type { LayerId } from '../../core/layers';
import { manualEntryById, manualStore, type ManualEntry, type ManualSighting } from '../../game/manual';
import castPlates from '../../render/models/cast-plates.json';

/** The Field Manual's pictures of what lives in the stack: the 3D rooms' stills. */

/** A still to draw on a plate, and its size. It may still be loading. */
export interface Sprite {
  w: number;
  h: number;
  image: HTMLImageElement;
}

/**
 * Stills of the 3D rooms' cast, by key: their sizes, where each was cut from the 150 x 120 picture, and the moment of its
 * motion it shows, in seconds (scripts/world3d/plates.py). The pictures are in public/cast/.
 */
const CAST_PLATES = castPlates as unknown as Readonly<Record<string, readonly [w: number, h: number, x: number, y: number, at: number]>>;
export function castPlate(key: string): (typeof CAST_PLATES)[string] {
  const plate = CAST_PLATES[key];
  enforce(plate, `plate: cast ${key} has none (scripts/world3d/plates.py)`);
  return plate;
}
/** Where a cast member's still is. */
export const castUrl = (key: string): string => `${import.meta.env.BASE_URL}cast/${key}.webp`;

const castImages = new Map<string, HTMLImageElement>();
/** A cast member's still, fetched when a page first shows it. One that failed to arrive is asked for again next time. */
function castImage(key: string): HTMLImageElement {
  let img = castImages.get(key);
  if (!img) {
    img = new Image();
    castImages.set(key, img);
    img.addEventListener('error', () => {
      castImages.delete(key);
      console.warn(`plate: ${key} did not load`);
    });
    img.src = castUrl(key);
  }
  return img;
}

/** All of it: an image knows its width as soon as its first bytes are in, and draws nothing yet. */
const isLoaded = (img: HTMLImageElement) => img.complete && img.naturalWidth > 0;

/** How a thing looks in a layer if it was found there, else where it was found first; null if it was not. */
export function figureOf(e: ManualEntry, layer: string | undefined): ManualSighting | null {
  if (!manualStore.isFound(e.id)) return null;
  const seen = e.sightings.filter((s) => manualStore.hasLayer(e.id, s.layer));
  return seen.find((s) => s.layer === layer) ?? seen[0] ?? null;
}

/** What a page shows of a critter or prop: its still. */
export function spriteFor(s: ManualSighting): Sprite {
  const [w, h] = castPlate(s.castKey);
  return { w, h, image: castImage(s.castKey) };
}

/** A still "photo" of a logged appearance (its frame at t = 0), fitting maxW × maxH CSS px: the end card's strip. */
export function specimenPhoto(entryId: string, layer: LayerId, maxW: number, maxH: number): HTMLCanvasElement {
  const entry = manualEntryById(entryId);
  enforce(entry, `specimenPhoto: unknown entry ${entryId}`);
  const s = entry.sightings.find((x) => x.layer === layer);
  enforce(s, `specimenPhoto: ${entryId} has no appearance in ${layer}`);
  return plateCanvas(s, maxW, maxH, 'sprite');
}

/**
 * How large to show a w x h picture in maxW x maxH, in CSS px to a pixel of it. An integer upscale, in screens of `dpr`
 * pixels to a CSS px, keeps pixels crisp; a picture bigger than its box shrinks to fit.
 */
export function scaleToFit(w: number, h: number, maxW: number, maxH: number, dpr: number): number {
  const fit = Math.min(maxW / w, maxH / h);
  return fit * dpr >= 1 ? Math.floor(fit * dpr) / dpr : fit;
}

/** A picture of `s` for a card among many: the still, fetched only when it is about to be seen. */
export function stillPicture(s: ManualSighting, maxW: number, maxH: number): HTMLElement {
  const key = s.castKey, [w, h] = castPlate(key), k = scaleToFit(w, h, maxW, maxH, window.devicePixelRatio || 1), img = document.createElement('img');
  img.loading = 'lazy'; // before its src, or it is fetched at once
  img.decoding = 'async';
  img.alt = '';
  img.draggable = false;
  img.width = Math.round(w * k);
  img.height = Math.round(h * k);
  img.addEventListener('error', () => console.warn(`plate: ${key} did not load`), { once: true });
  img.src = castUrl(key);
  return img;
}

/** A canvas showing `s` at an integer scale that fits maxW × maxH CSS px; silhouettes are flat ink. */
export function plateCanvas(s: ManualSighting, maxW: number, maxH: number, mode: 'sprite' | 'silhouette'): HTMLCanvasElement {
  const { w, h, image } = spriteFor(s);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const k = scaleToFit(w, h, maxW, maxH, window.devicePixelRatio || 1);
  c.style.width = `${Math.floor(w * k)}px`;
  c.style.height = `${Math.floor(h * k)}px`;
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  ctx.imageSmoothingEnabled = false;
  const paint = () => {
    ctx.drawImage(image, 0, 0);
    if (mode === 'silhouette') {
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = '#3a3a42';
      ctx.fillRect(0, 0, w, h);
    }
  };
  if (isLoaded(image)) paint();
  else image.addEventListener('load', paint, { once: true });
  return c;
}
