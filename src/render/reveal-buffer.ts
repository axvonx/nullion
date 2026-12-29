import { BAYER16 } from '#src/math/noise';
import type { Backdrop } from './backdrop';
import { pixelScale } from './cursor-geom';
import { quantizeRow } from './palettes';
import { FLICKER_FLOOR_MS, bufferBlock } from './reaction-fx';
import { get2d } from './surface';

const VIGNETTE_MS = 260;
/** Scene px of solid core kept beyond the reveal's content (its text shadows and the hide button's edge). */
const SPAN_PAD = 4;

/** A soft patch of the reveal's dither: `strength` of the pixels are black inside the box, none `feather` px away from it. */
export interface Shade {
  left: number;
  right: number;
  top: number;
  bottom: number;
  feather: number;
  strength: number;
}

/** How dark a shade is at a point: 0 none, 1 all black. */
function shadeAt(s: Shade, x: number, y: number): number {
  const dx = Math.max(0, s.left - x, x - s.right) / s.feather;
  const dy = Math.max(0, s.top - y, y - s.bottom) / s.feather;
  const t = Math.min(1, Math.hypot(dx, dy));
  return s.strength * (1 - t * t * (3 - 2 * t));
}

/** What the reveal asks of its dim. */
export interface VignetteOptions {
  maxBlock?: number;
  cyFrac?: number;
  blob?: boolean;
  blobAlpha?: number;
  blobCx?: number;
  blobHalfW?: number;
  blobHalfH?: number;
  /** Content the dark core must cover, top and bottom in screen px (the tier reveal's text and buttons). */
  span?: { top: number; bottom: number };
  /** More of the same dither behind things that lie beyond the core (the hanging line's names), in screen px. */
  shades?: readonly Shade[];
}

/**
 * The reveal's backdrop as the frame buffer degrading on purpose: the picture behind the cursor drops to coarser
 * and coarser blocks (1 → 2 → 4 → 8 over VIGNETTE_MS, and back on release), is quantised to a coarse
 * palette, and is dimmed by ordered dither (black pixels at a density that deepens toward the middle) instead of
 * flat bands. The cursor, tier name and answer are drawn after and stay crisp. Reduced motion jumps to the end state.
 */
export class RevealBuffer {
  /** Up, or on its way there; `at`: since when, less what an earlier fade had already done. */
  on = false;
  private at = -Infinity;
  private cfg = {
    span: null as { top: number; bottom: number } | null,
    shades: [] as Shade[],
    maxBlock: 8,
    cxFrac: 0.5,
    cyFrac: null as number | null,
    blob: false,
    blobAlpha: 0,
    blobCx: 0.5,
    blobHalfW: 0.1,
    blobHalfH: 0.13,
  };
  /**
   * The frame as the reveal opened. The black region (the core and the darker half of its feather) samples this,
   * not the live frame, so nothing moving behind the reveal (a held jiggle, critters, ambience) flickers through it.
   * Cleared when the reveal closes, retaken on the next one. `arrived`: it shows the room itself, not the way there.
   */
  private still: { pixels: Uint8ClampedArray; arrived: boolean } | undefined;
  /** Outside the black region the reveal shows the world refreshed at most every FLICKER_FLOOR_MS, never per frame. */
  private live: Uint8ClampedArray | undefined;
  private liveAt = -Infinity;
  /** The settled picture (W × H, lazily allocated), so that 60/120 Hz frames blit one image instead of re-running getImageData. */
  private readonly cache = document.createElement('canvas');
  private readonly cacheCtx = get2d(this.cache);
  private cacheValid = false;

  /** The screen has another size: let go of the settled picture. */
  resize() {
    this.cacheValid = false;
    if (this.cache.width > 0 || this.cache.height > 0) this.cache.width = this.cache.height = 0;
  }

  /** Dim the middle of the screen, or give it back. `left`: where the canvas begins, in screen px. */
  set(on: boolean, left: number, opts?: VignetteOptions) {
    if (on) {
      const scale = pixelScale(window.innerWidth, window.innerHeight, window.devicePixelRatio);
      this.cfg = {
        span: opts?.span ? { top: Math.floor(opts.span.top / scale) - SPAN_PAD, bottom: Math.ceil(opts.span.bottom / scale) + SPAN_PAD } : null,
        shades: (opts?.shades ?? []).map((s) => ({ ...s, left: (s.left - left) / scale, right: (s.right - left) / scale, top: s.top / scale, bottom: s.bottom / scale, feather: s.feather / scale })),
        maxBlock: opts?.maxBlock ?? 8,
        cxFrac: 0.5,
        cyFrac: opts?.cyFrac ?? null,
        blob: opts?.blob ?? false,
        blobAlpha: opts?.blobAlpha ?? 1,
        blobCx: opts?.blobCx ?? 0.5,
        blobHalfW: opts?.blobHalfW ?? 0.1,
        blobHalfH: opts?.blobHalfH ?? 0.13,
      };
      this.cacheValid = false;
      if (this.on) return;
      this.still = undefined; // retaken on the reveal's first frame
      this.live = undefined;
    } else if (!this.on) {
      return;
    } else this.resize();
    const now = performance.now();
    // Reversing mid-fade starts from where the fade got to.
    const k = Math.max(0, Math.min(1, (now - this.at) / VIGNETTE_MS));
    this.on = on;
    this.at = now - (1 - k) * VIGNETTE_MS;
  }

  /** Update Dottybase's single moving & morphing shadow blob (center X, half-extents, and overall alpha). */
  setBlob(blobAlpha: number, blobCx: number, blobHalfW: number, blobHalfH: number) {
    this.cfg.blobAlpha = blobAlpha;
    this.cfg.blobCx = blobCx;
    this.cfg.blobHalfW = blobHalfW;
    this.cfg.blobHalfH = blobHalfH;
  }

  /** How far the reveal's vignette is in: 0 off, 1 fully up (it eases over VIGNETTE_MS both ways). */
  level(now: number, reduced: boolean): number {
    const k = reduced ? 1 : Math.max(0, Math.min(1, (now - this.at) / VIGNETTE_MS));
    return this.on ? k : 1 - k;
  }

  /** Over the picture so far. True if it did: the picture is then down to a coarse palette. */
  draw(ctx: CanvasRenderingContext2D, now: number, { W, H, cursorY, world, reduced }: { W: number; H: number; cursorY: number; world: Backdrop | undefined; reduced: boolean }): boolean {
    const a = this.level(now, reduced);
    if (a <= 0) return false;
    const { cfg } = this;
    const settled = !cfg.blob && this.on && a >= 1;
    // Once the reveal vignette has settled, reuse the cached backdrop between 250ms FLICKER_FLOOR_MS ticks
    // (and indefinitely under reduced motion): 1 drawImage instead of 2 full-screen getImageData/putImageData passes.
    if (settled && this.cacheValid && (!world || this.still?.arrived) && (reduced || now - this.liveAt < FLICKER_FLOOR_MS)) {
      ctx.drawImage(this.cache, 0, 0);
      return true;
    }
    const bs = Math.min(cfg.maxBlock, bufferBlock(a));
    const img = ctx.getImageData(0, 0, W, H);
    const d = img.data;
    // Blocks sample copies (the still and the floored live frame) while the buffer is rewritten in place.
    // A backdrop's picture can be a frame or two behind its camera: the still is taken anew until it shows the place itself.
    if (world && !this.still?.arrived) {
      this.still = { pixels: new Uint8ClampedArray(d), arrived: world.arrived };
      this.cacheValid = false;
    } else if (!this.still || this.still.pixels.length !== d.length) this.still = { pixels: new Uint8ClampedArray(d), arrived: this.still?.arrived ?? false };
    const still = this.still.pixels;
    // The world behind the reveal updates at most 4 times a second (none under reduced motion: it stays still).
    if (!this.live || this.live.length !== d.length) {
      this.live = new Uint8ClampedArray(d);
      this.liveAt = now;
    } else if (!reduced && now - this.liveAt >= FLICKER_FLOOR_MS) {
      this.live.set(d);
      this.liveAt = now;
    }
    const live = this.live;
    const cx = Math.round(W * cfg.cxFrac);
    const cy = cfg.cyFrac !== null ? Math.round(H * cfg.cyFrac) : Math.round(cursorY);
    // Single moving & morphing SDF shadow blob (Dottybase): travels with her from right -> center -> left,
    // expanding dynamically to fit the message width in the middle and contracting back as she walks off.
    const innerW = Math.min(Math.round(W * 0.28), 118);
    const innerH = Math.round(H * 0.19);
    // The core reaches at least innerH either side of the cursor, and further where the reveal's content does.
    const innerUp = cfg.span ? Math.max(innerH, cy - cfg.span.top) : innerH;
    const innerDown = cfg.span ? Math.max(innerH, cfg.span.bottom - cy) : innerH;
    const invFeatherX = 1 / Math.max(32, Math.round(W * 0.16));
    const invFeatherY = 1 / Math.max(26, Math.round(H * 0.15));
    const blobX = cfg.blobCx * W;
    const bodyRx = Math.max(22, Math.round(W * cfg.blobHalfW));
    const bodyRy = Math.max(20, Math.round(H * cfg.blobHalfH));
    const cornerR = Math.min(bodyRx, bodyRy) * 0.55;
    const boxX = Math.max(0, bodyRx - cornerR);
    const boxY = Math.max(0, bodyRy - cornerR);
    const invBlobFeather = 1 / Math.max(26, Math.round(Math.min(W, H) * 0.14));
    const outerDim = cfg.blob ? 0.05 : 0.12;
    const dimScale = 1 - outerDim;
    const alpha16 = (cfg.blob ? cfg.blobAlpha * a : a) * 16;
    const halfBs = bs >> 1;
    for (let y = 0; y < H; y++) {
      const sy = Math.min(H - 1, y - (y % bs) + halfBs);
      const syOff = sy * W;
      const yOff = y * W;
      const dyRaw = y < cy ? cy - y - innerUp : y - cy - innerDown;
      const dy = dyRaw > 0 ? dyRaw * invFeatherY : 0;
      const dy2 = dy * dy;
      const qy = Math.abs(y - cy) - boxY;
      const qyPos = qy > 0 ? qy : 0;
      const qyPos2 = qyPos * qyPos;
      const bRow = (y & 3) * 4;
      const shades = cfg.shades.filter((s) => y > s.top - s.feather && y < s.bottom + s.feather);
      for (let x = 0; x < W; x++) {
        const sx = Math.min(W - 1, x - (x % bs) + halfBs);
        const si = (syOff + sx) << 2;
        const i = (yOff + x) << 2;
        let smooth: number;
        if (cfg.blob) {
          const qx = Math.abs(x - blobX) - boxX;
          const qxPos = qx > 0 ? qx : 0;
          const dist = Math.sqrt(qxPos * qxPos + qyPos2) + Math.min(qx > qy ? qx : qy, 0) - cornerR;
          const bt = dist <= 0 ? 0 : dist * invBlobFeather >= 1 ? 1 : dist * invBlobFeather;
          smooth = bt * bt * (3 - 2 * bt);
        } else {
          const dxRaw = Math.abs(x - cx) - innerW;
          const dx = dxRaw > 0 ? dxRaw * invFeatherX : 0;
          if (dx === 0 && dy === 0) {
            smooth = 0;
          } else {
            const t2 = dx * dx + dy2;
            const t = t2 >= 1 ? 1 : Math.sqrt(t2);
            smooth = t * t * (3 - 2 * t);
          }
        }
        // The black region (core and the darker half of the feather) shows the still frame; the world flickers on
        // only outside it.
        let shade = 0;
        for (const s of shades) shade = 1 - (1 - shade) * (1 - shadeAt(s, x, y));
        const from = smooth < 0.5 || shade > 0.5 ? still : live;
        const step = BAYER16[bRow + (x & 3)]!;
        if (step < (1 - smooth * dimScale * (1 - shade)) * alpha16) {
          d[i] = 0;
          d[i + 1] = 0;
          d[i + 2] = 0;
        } else {
          d[i] = from[si]!;
          d[i + 1] = from[si + 1]!;
          d[i + 2] = from[si + 2]!;
        }
      }
      quantizeRow(d, yOff << 2, W, y, 'rgb4', true);
    }
    ctx.putImageData(img, 0, 0);
    if (settled) {
      if (this.cache.width !== W || this.cache.height !== H) {
        this.cache.width = W;
        this.cache.height = H;
      }
      this.cacheCtx.putImageData(img, 0, 0);
      this.cacheValid = true;
    }
    return true;
  }
}
