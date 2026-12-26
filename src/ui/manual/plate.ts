import { enforce } from '../../core/enforce';
import type { LayerId } from '../../core/layers';
import { castKeyOf, manualEntryById, manualStore, type ManualEntry, type ManualSighting } from '../../game/manual';
import { LAYER_ART } from '../../layers';
import { reducedMotion } from '../../looks';
import { CritterSystem } from '../../render/critters';
import { drawEntity, setPaint } from '../../render/v4/kit';
import { V4_LIBRARIES } from '../../render/v4/libraries';
import { drawTopicProp, TOPIC_PROPS } from '../../render/v4/topics';
import castPlates from '../../render/models/cast-plates.json';

/** The Field Manual's pictures of what lives in the stack: the 3D rooms' stills, and the 2D world's own drawings. */

const portraits = new CritterSystem();

/** A sprite to draw on a plate: its native size and a draw call at time t. */
export interface Sprite {
  w: number;
  h: number;
  draw(ctx: CanvasRenderingContext2D, t: number): void;
  /** A still that is still loading: `draw` does nothing before it is there. */
  image?: HTMLImageElement;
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

/** What a page shows of a 3D room's critter or prop: its still. */
function castSprite(key: string): Sprite {
  const [w, h] = castPlate(key), image = castImage(key);
  return { w, h, image, draw: (ctx) => void (isLoaded(image) && ctx.drawImage(image, 0, 0)) };
}

/** How a thing looks in a layer if it was found there, else where it was found first; null if it was not. */
export function figureOf(e: ManualEntry, layer: string | undefined): ManualSighting | null {
  if (!manualStore.isFound(e.id)) return null;
  const seen = e.sightings.filter((s) => manualStore.hasLayer(e.id, s.layer));
  return seen.find((s) => s.layer === layer) ?? seen[0] ?? null;
}

/** What a 3D room holds shows as it stands there; the rest is the 2D world's own drawing. */
export function spriteFor(s: ManualSighting): Sprite | undefined {
  const cast = castKeyOf(s);
  if (cast) return castSprite(cast);
  if (s.entityId) {
    const lib = V4_LIBRARIES[s.layer];
    const def = lib.near.find((d) => d.id === s.entityId) ?? lib.anchors.find((d) => d.id === s.entityId);
    enforce(def, `plate: ${s.layer}:${s.entityId} is not in V4_LIBRARIES`);
    const [w, h] = def.sizes[0]!;
    return {
      w,
      h,
      draw: (ctx, t) => {
        setPaint(LAYER_ART[s.layer].palette, undefined);
        drawEntity(ctx, def, 0, 1, 0, 0, false, t);
      },
    };
  }
  if (s.critterLayer) {
    const layer = s.critterLayer;
    return { w: 26, h: 22, draw: (ctx, t) => portraits.portrait(ctx, layer, false, 8, 10, t) };
  }
  if (s.topicId) {
    const tp = TOPIC_PROPS.find((p) => p.id === s.topicId);
    enforce(tp, `plate: unknown topic prop ${s.topicId}`);
    return {
      w: 36,
      h: 26,
      draw: (ctx, t) => {
        setPaint(LAYER_ART[s.layer].palette, undefined);
        drawTopicProp(ctx, tp, 36, 26, 0, 0, t, 0);
      },
    };
  }
  return undefined;
}

/** A still "photo" of a logged appearance (its frame at t = 0), fitting maxW × maxH CSS px: the end card's strip. */
export function specimenPhoto(entryId: string, layer: LayerId, maxW: number, maxH: number): HTMLCanvasElement {
  const entry = manualEntryById(entryId);
  enforce(entry, `specimenPhoto: unknown entry ${entryId}`);
  const s = entry.sightings.find((x) => x.layer === layer);
  enforce(s, `specimenPhoto: ${entryId} has no appearance in ${layer}`);
  enforce(spriteFor(s), `specimenPhoto: ${entryId} in ${layer} has nothing to draw`);
  return plateCanvas(s, maxW, maxH, 'sprite', new Set());
}

/**
 * How large to show a w x h picture in maxW x maxH, in CSS px to a pixel of it. An integer upscale, in screens of `dpr`
 * pixels to a CSS px, keeps pixels crisp; a picture bigger than its box (an anchor in a figure thumbnail) shrinks to fit.
 */
export function scaleToFit(w: number, h: number, maxW: number, maxH: number, dpr: number): number {
  const fit = Math.min(maxW / w, maxH / h);
  return fit * dpr >= 1 ? Math.floor(fit * dpr) / dpr : fit;
}

/**
 * A picture of `s` that does not move, for a card among many: the room's still, fetched only when it is about to be seen, or the 2D
 * world's drawing.
 */
export function stillPicture(s: ManualSighting, maxW: number, maxH: number): HTMLElement {
  const key = castKeyOf(s);
  if (!key) return plateCanvas(s, maxW, maxH, 'sprite', new Set());
  const [w, h] = castPlate(key), k = scaleToFit(w, h, maxW, maxH, window.devicePixelRatio || 1), img = document.createElement('img');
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
export function plateCanvas(s: ManualSighting, maxW: number, maxH: number, mode: 'sprite' | 'silhouette', live: Set<() => void>): HTMLCanvasElement {
  const sp = spriteFor(s);
  const c = document.createElement('canvas');
  if (!sp) return c;
  c.width = sp.w;
  c.height = sp.h;
  // A still is ten times a sprite's size, so it snaps to the screen's own pixels instead of the page's.
  const k = scaleToFit(sp.w, sp.h, maxW, maxH, sp.image ? window.devicePixelRatio || 1 : 1);
  c.style.width = `${Math.floor(sp.w * k)}px`;
  c.style.height = `${Math.floor(sp.h * k)}px`;
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  ctx.imageSmoothingEnabled = false;
  const paint = (t: number) => {
    ctx.clearRect(0, 0, sp.w, sp.h);
    sp.draw(ctx, t);
    if (mode === 'silhouette') {
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = '#3a3a42';
      ctx.fillRect(0, 0, sp.w, sp.h);
      ctx.globalCompositeOperation = 'source-over';
    }
  };
  paint(0);
  if (sp.image) {
    if (!isLoaded(sp.image)) sp.image.addEventListener('load', () => paint(0), { once: true });
  } else if (mode === 'sprite' && !reducedMotion()) live.add(() => paint(performance.now() / 1000));
  return c;
}
