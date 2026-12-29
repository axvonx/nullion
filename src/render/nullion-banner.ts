import type { NullionBannerState } from './reaction-fx';
import type { Surface } from './surface';
import { CELL_H, CELL_W, layoutWord, wordWidth } from '#src/pixel/wordmark';
import { hashInt } from '#src/math/hash';
import { CREAM, CYAN, MAGENTA, NIGHT_2, YELLOW } from '#src/palette';

/**
 * Reusable offscreen cache for the stepped ~12Hz banner frame so identical ticks (and the entire locked/frozen
 * climax) blit in a single `drawImage` instead of issuing ~4,200–4,900 `fillRect` calls on every 60Hz frame.
 */
let bannerCache: HTMLCanvasElement | null = null;
let bannerCacheCtx: CanvasRenderingContext2D | null = null;
let bannerCacheKey = '';

function ensureBannerCache(W: number, H: number): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!bannerCache) {
    bannerCache = document.createElement('canvas');
    bannerCacheCtx = bannerCache.getContext('2d', { willReadFrequently: true });
  }
  if (!bannerCacheCtx) return null;
  if (bannerCache.width !== W || bannerCache.height !== H) {
    bannerCache.width = W;
    bannerCache.height = H;
    bannerCacheKey = '';
  }
  return bannerCacheCtx;
}

/**
 * "ONE IN A / NULLION" dramatic pixel sequence shared by Bit Flip and Works on my machine:
 * dims the background so only the centered words command the stage, sparkles each row into existence
 * with rapid TitleLogo-style slice/chroma glitches (both rows in the title's 7×9 face: outline and drop shadow), then either snaps crisp & inverted into Bit Flip's
 * +13 dive or freezes dead still for Works on my machine's fake-out.
 */
export function drawNullionBanner(s: Surface, now: number, b: NullionBannerState, reduced: boolean) {
  const { ctx, W, H } = s;
  if (b.dim > 0) {
    ctx.fillStyle = `rgba(6, 5, 10, ${b.dim.toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
  }

  // Crisp ~12Hz stepped glitch clock during buildup (restrained enough to stay immediately readable); locked still on WOMM freeze or Bit Flip climax.
  const glitching = !reduced && !b.locked;
  const tick = b.frozen ? 13 : Math.floor(now / 85);

  const key = `${W}|${H}|${tick}|${b.top.toFixed(3)}|${b.bottom.toFixed(3)}|${b.dissolve.toFixed(3)}|${b.locked ? 1 : 0}|${b.frozen ? 1 : 0}|${reduced ? 1 : 0}`;
  const cctx = ensureBannerCache(W, H);
  if (cctx && bannerCache && key === bannerCacheKey) {
    ctx.drawImage(bannerCache, 0, 0);
    return;
  }

  const target = cctx ?? ctx;
  if (cctx) {
    cctx.clearRect(0, 0, W, H);
    cctx.globalAlpha = 1;
  }

  const row1 = 'ONE IN A';
  const row2 = 'nullion';
  const s1 = Math.max(1, Math.min(4, Math.floor((W * 0.76) / wordWidth(row1))));
  const s2 = Math.max(2, Math.min(6, Math.floor((W * 0.84) / wordWidth(row2))));
  const h1 = CELL_H * s1;
  const h2 = CELL_H * s2;
  const gap = Math.max(6, Math.round(s2 * 2.2));
  const totalH = h1 + gap + h2;
  const y1 = Math.round(H * 0.44 - totalH / 2);
  const y2 = y1 + h1 + gap;

  const drawRow = (text: string, scale: number, y0: number, progress: number, seedBase: number, mainCol: string) => {
    if (progress <= 0) return;
    const { glyphs, width } = layoutWord(text);
    const x0 = Math.round((W - width * scale) / 2);

    // Compute gentle per-row horizontal slice tear offsets so the words stay legible on first-time fake-outs.
    const rowShift: number[] = [];
    for (let r = 0; r < CELL_H; r++) {
      if (!glitching) {
        rowShift.push(0);
      } else {
        const h = hashInt(tick * 31 + seedBase + r * 17);
        rowShift.push(h > 0.87 ? (hashInt(tick * 19 + r * 23) > 0.5 ? 1 : -1) * scale : 0);
      }
    }

    const chromaOff = glitching && hashInt(tick * 13 + seedBase) > 0.58 ? 1 : 0;

    // Collect the lit pixels first: the title's look is shadow, then a 1 font-pixel outline, then ink on top.
    interface Lit { px: number; py: number; fresh: boolean; pixH: number }
    const lit: Lit[] = [];
    glyphs.forEach((g, ci) => {
      const cx = x0 + g.x * scale;
      for (let r = 0; r < CELL_H; r++) {
        const row = g.rows[r]!;
        const sx = rowShift[r]!;
        for (let k = 0; k < CELL_W; k++) {
          if (row[k] !== '#') continue;
          const pixH = hashInt(seedBase + ci * 41 + r * 11 + k * 7);
          if (pixH > progress) continue;
          if (b.dissolve > 0 && pixH < b.dissolve) continue;

          let px = cx + k * scale + sx;
          let py = y0 + r * scale;
          if (b.dissolve > 0 && !reduced) {
            const drift = b.dissolve * 14;
            px += Math.round((hashInt(seedBase + ci * 13 + k) - 0.5) * drift);
            py -= Math.round(hashInt(seedBase + r * 19 + k) * drift);
          }
          lit.push({ px, py, fresh: progress < 1 && progress - pixH < 0.16, pixH });
        }
      }
    });
    target.fillStyle = 'rgba(0,0,0,0.68)';
    for (const p of lit) target.fillRect(p.px + 2 * scale, p.py + 2 * scale, scale, scale);
    target.fillStyle = NIGHT_2;
    for (const p of lit) {
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) target.fillRect(p.px + dx * scale, p.py + dy * scale, scale, scale);
    }
    for (const { px, py, fresh, pixH } of lit) {
      // Chromatic aberration ghosts during rapid glitch
      if (chromaOff > 0) {
        target.globalAlpha = 0.5;
        target.fillStyle = CYAN;
        target.fillRect(px - chromaOff, py, scale, scale);
        target.fillStyle = MAGENTA;
        target.fillRect(px + chromaOff, py, scale, scale);
        target.globalAlpha = 1;
      }
      // Main pixel (flashes bright white/cyan at birth sparkle)
      target.fillStyle = fresh ? (pixH > 0.5 ? '#ffffff' : CYAN) : mainCol;
      target.fillRect(px, py, scale, scale);
      if (fresh && !reduced) {
        // Tiny + sparkle glint on newly materialized pixels
        target.fillStyle = '#ffffff';
        target.fillRect(px - 1, py + Math.floor(scale / 2), 1, 1);
        target.fillRect(px + scale, py + Math.floor(scale / 2), 1, 1);
        target.fillRect(px + Math.floor(scale / 2), py - 1, 1, 1);
        target.fillRect(px + Math.floor(scale / 2), py + scale, 1, 1);
      }
    }
  };

  drawRow(row1, s1, y1, b.top, 101, b.locked ? '#ffffff' : CREAM);
  drawRow(row2, s2, y2, b.bottom, 307, b.locked ? YELLOW : YELLOW);

  // Ambient sparkle pips around the words during buildup & climax.
  if (!reduced && (b.top > 0 || b.bottom > 0)) {
    const sparkCount = b.locked ? 18 : 12;
    for (let i = 0; i < sparkCount; i++) {
      const h1s = hashInt(tick * 29 + i * 53 + 7);
      const h2s = hashInt(tick * 43 + i * 71 + 11);
      const sx = Math.round(W * 0.1 + h1s * W * 0.8);
      const sy = Math.round(y1 - 14 + h2s * (totalH + 28));
      target.fillStyle = i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? YELLOW : CYAN;
      target.fillRect(sx, sy, 1, 1);
      if (i % 4 === 0) {
        target.fillRect(sx - 1, sy, 3, 1);
        target.fillRect(sx, sy - 1, 1, 3);
      }
    }
  }
  target.globalAlpha = 1;
  if (cctx && bannerCache) {
    bannerCacheKey = key;
    ctx.drawImage(bannerCache, 0, 0);
  }
}
