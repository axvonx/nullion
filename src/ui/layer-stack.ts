import { type Layer, type LayerId, type StackMode } from '../core/layers';
import { layerIndexAt, layersFor } from '../core/modes';
import { LAYER_ART } from '../layers';
import { GLYPH_H, GLYPH_W, SPACE_W, WATERMARK_GLYPHS, lineWidth } from '../render/v4/watermark';
import { toCss } from './ui-scale';
import { enforce } from '../core/enforce';
import { TIERS, TIER_IDS, type TierId } from '../core/tiers';
import { look, reducedMotion } from '../looks';
import { tierIcon } from './tier-icons';
import './layer-stack.css';

/**
 * RHS top-down application stack indicator.
 *
 * Accumulates layers top-down as the player descends (starting with Application at the top).
 * Each layer has a palette-matched color, a minimal thematic 9×9 pixel icon, and a subtle
 * idle animation (frozen in Ring −2 and under reduced motion). When descending into a new
 * layer, the block flies in from below and crunches into the underside of the existing stack
 * with a squash, seam sparks, and a micro-recoil on the stack above it.
 */

export type StackAnim = 'blink' | 'pulse' | 'tick' | 'scan' | 'beat' | 'none';

export interface LayerTheme {
  /** Primary signature color matched to the layer's world palette. */
  accent: string;
  /** Secondary highlight pixel color inside the 9×9 icon. */
  hi: string;
  /** Faint thematic fill tint behind the block. */
  tint: string;
  /** Subtle border/outline color when passed (active uses `accent`). */
  border: string;
  /** 9×9 pixel bitmap: '#' = accent, '+' = hi, '.' = dim ink, ' ' = empty. */
  icon: readonly string[];
  /** Subtle idle animation style for the icon / indicator. */
  anim: StackAnim;
}

/** Maximum number of full-height blocks before older top layers compress into thin strata bars (Endless; all 10 Daily layers stay full). */
const MAX_EXPANDED = 10;
/** Stagger between blocks when a single big dive crosses multiple layers at once. */
const STAGGER_MS = 110;
/** Time from block launch until it slams into the underside of the existing stack (matches CSS keyframe impact). */
const IMPACT_MS = 230;
/** Delay after impact before auto-showing the newly entered layer's plain-English tooltip, and how long it stays up. */
const TIP_SHOW_DELAY_MS = 320;
const TIP_HOLD_MS = 3400;

const SVG_NS = 'http://www.w3.org/2000/svg';
const labelPathCache = new Map<string, string>();

function bitmapPathData(text: string): string {
  const hit = labelPathCache.get(text);
  if (hit !== undefined) return hit;
  let x = 0;
  let d = '';
  for (const ch of text) {
    if (ch === ' ') {
      x += SPACE_W;
      continue;
    }
    const rows = WATERMARK_GLYPHS[ch];
    if (rows) {
      for (let r = 0; r < GLYPH_H; r++) {
        const row = rows[r]!;
        let k = 0;
        while (k < GLYPH_W) {
          if (row[k] !== '1') {
            k++;
            continue;
          }
          let run = 1;
          while (k + run < GLYPH_W && row[k + run] === '1') run++;
          d += `M${x + k} ${r}h${run}v1h-${run}z`;
          k += run;
        }
      }
    }
    x += GLYPH_W + 1;
  }
  labelPathCache.set(text, d);
  return d;
}

export function makeLayerIcon(theme: LayerTheme): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 9 9');
  svg.setAttribute('width', '14');
  svg.setAttribute('height', '14');
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('ls-icon');
  if (theme.anim !== 'none') svg.classList.add(`ls-anim-${theme.anim}`);
  let dAccent = '';
  let dDim = '';
  let dHi = '';
  theme.icon.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch !== '#' && ch !== '+' && ch !== '.') {
        x++;
        continue;
      }
      let run = 1;
      while (x + run < row.length && row[x + run] === ch) run++;
      const seg = `M${x} ${y}h${run}v1h-${run}z`;
      if (ch === '+') dHi += seg;
      else if (ch === '#') dAccent += seg;
      else dDim += seg;
      x += run;
    }
  });
  const addPath = (d: string, fill: string, hi = false) => {
    if (!d) return;
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', d);
    p.setAttribute('fill', fill);
    if (hi) p.classList.add('ls-hi');
    svg.append(p);
  };
  addPath(dDim, 'rgba(235,230,214,0.35)');
  addPath(dAccent, theme.accent);
  addPath(dHi, theme.hi, true);
  return svg;
}

/**
 * Render the layer name using the same crude 5×7 bitmap font as the background watermarks, shrunken down
 * into a single-path crisp pixel SVG (2× scale for normal names, 1× scale for very long Endless names).
 */
function makeBitmapLabel(name: string): SVGSVGElement {
  const text = name.toUpperCase();
  const w = Math.max(1, lineWidth(text));
  const scale = w <= 78 ? 2 : 1;
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${w} ${GLYPH_H}`);
  svg.setAttribute('preserveAspectRatio', 'xMinYMid meet');
  svg.setAttribute('width', String(w * scale));
  svg.setAttribute('height', String(GLYPH_H * scale));
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('ls-bitmap');
  const d = bitmapPathData(text);
  if (d) {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', 'currentColor');
    svg.append(path);
  }
  return svg;
}

/** Build a standalone layer badge (same icon + crude 5×7 bitmap label + color theme as the RHS stack) for the reveal's "Reached" row. */
export function createLayerBadge(layer: Layer): HTMLElement {
  const theme = LAYER_ART[layer.id].stackTheme;
  const el = document.createElement('div');
  el.className = 'ls-badge';
  el.dataset.layer = layer.id;
  // The label is a bitmap (and only an icon on phones): the name in words, for screen readers.
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', layer.name);
  el.style.setProperty('--ls-accent', theme.accent);
  el.style.setProperty('--ls-tint', theme.tint);
  el.style.setProperty('--ls-border', theme.border);
  const inner = document.createElement('div');
  inner.className = 'ls-inner';
  inner.append(makeLayerIcon(theme));
  inner.append(makeBitmapLabel(layer.name));
  el.append(inner);
  return el;
}

/** One badge's flight: from where its RHS block was to the standing badge `to`. */
export interface BadgeFlight {
  layer: Layer;
  from: DOMRect;
  to: HTMLElement;
}

export interface BadgeFlightOptions {
  reduced: boolean;
  /** Before the first badge leaves. */
  delayMs: number;
  /** Between one badge leaving and the next (top-down). */
  staggerMs: number;
  /** A badge has landed (the crunch sound). */
  onLand?: (layer: Layer) => void;
  /** All badges have landed (or none flew, e.g. reduced motion). */
  onDone?: () => void;
}

const FLIGHT_MS = 760;

/**
 * Fly the stack's badges (clones of the RHS blocks, sitting exactly where those blocks were) to standing badges
 * elsewhere, top-down, each landing with a crunch squash and seam sparks. Each flyer tracks its destination's live
 * bounding rect on every animation frame, so scrolling the target container mid-flight never strands or drops a
 * flyer. The standing badges stay invisible until their flyer lands. Under reduced motion (or when the source was
 * not on screen) nothing flies: the badges are just there. Returns a cancel function that drops every flyer and
 * shows every badge.
 */
export function flyBadges(flights: readonly BadgeFlight[], opts: BadgeFlightOptions): () => void {
  const flying = opts.reduced ? [] : flights.filter((f) => f.from.width > 0 && f.from.height > 0);
  if (flying.length === 0) {
    opts.onDone?.();
    return () => {};
  }
  const timers: number[] = [];
  const flyers: HTMLElement[] = [];
  interface ActiveFlight {
    f: BadgeFlight;
    flyer: HTMLElement;
    lastW: number;
    startAt: number;
    done: boolean;
  }
  const active: ActiveFlight[] = [];
  let rafId = 0;
  let remaining = flying.length;

  const stopRaf = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  // Batch all layout reads BEFORE any style writes so N flying badges never cause N interleaved reflows;
  // `.ls-flyer` uses `contain: layout style` so width interpolation stays isolated and never squashes the icon.
  const rects: DOMRect[] = [];
  const step = () => {
    rafId = 0;
    const now = performance.now();
    rects.length = 0;
    let any = false;
    for (let i = 0; i < active.length; i++) {
      const a = active[i]!;
      if (a.done) {
        rects.push(a.f.from);
        continue;
      }
      any = true;
      rects.push(a.f.to.getBoundingClientRect());
    }
    for (let i = 0; i < active.length; i++) {
      const a = active[i]!;
      if (a.done) continue;
      const dst = rects[i]!;
      const raw = Math.min(1, Math.max(0, (now - a.startAt) / FLIGHT_MS));
      const p = 1 - (1 - raw) ** 3;
      // Rects are screen pixels; the flyer is styled in the zoomed page's CSS pixels (ui-scale.ts).
      const dx = toCss((dst.left - a.f.from.left) * p);
      const dy = toCss((dst.top - a.f.from.top) * p);
      const w = Math.round(toCss(a.f.from.width + (dst.width - a.f.from.width) * p));
      a.flyer.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      if (w > 0 && w !== a.lastW) {
        a.lastW = w;
        a.flyer.style.width = `${w}px`;
      }
    }
    if (any) rafId = requestAnimationFrame(step);
  };

  const cancel = () => {
    stopRaf();
    for (const t of timers) clearTimeout(t);
    timers.length = 0;
    for (const a of active) a.done = true;
    active.length = 0;
    for (const f of flyers) f.remove();
    flyers.length = 0;
    for (const f of flights) f.to.classList.remove('ls-badge-gone');
  };

  flying.forEach((f, i) => {
    const initW = Math.round(toCss(f.from.width));
    f.to.classList.add('ls-badge-gone');
    const flyer = createLayerBadge(f.layer);
    flyer.classList.add('ls-flyer');
    flyer.style.transition = 'none';
    flyer.style.left = `${Math.round(toCss(f.from.left))}px`;
    flyer.style.top = `${Math.round(toCss(f.from.top))}px`;
    flyer.style.width = `${initW}px`;
    document.body.append(flyer);
    flyers.push(flyer);
    const go = opts.delayMs + i * opts.staggerMs;
    const entry: ActiveFlight = { f, flyer, lastW: initW, startAt: 0, done: false };
    timers.push(
      window.setTimeout(() => {
        entry.startAt = performance.now();
        active.push(entry);
        if (!rafId) rafId = requestAnimationFrame(step);
      }, go),
      window.setTimeout(() => {
        entry.done = true;
        flyer.remove();
        f.to.classList.remove('ls-badge-gone');
        f.to.classList.add('ls-crunch');
        spawnSparks(f.to);
        opts.onLand?.(f.layer);
        timers.push(window.setTimeout(() => f.to.classList.remove('ls-crunch'), 260));
        remaining -= 1;
        if (remaining === 0) {
          stopRaf();
          opts.onDone?.();
        }
      }, go + FLIGHT_MS),
    );
  });
  return cancel;
}

/**
 * Fly the RHS stack-frame counter text from its resting position below the stack directly into the End Card's
 * headline slot at the top, interpolating position and scale on the GPU compositor (zero fontSize/width reflows).
 * Hides the destination until the flyer lands. Returns a cancel function that drops the flyer and restores the headline.
 */
export function flyLabel(
  from: DOMRect,
  to: HTMLElement,
  label: string,
  opts: { reduced: boolean; delayMs: number; onDone?: () => void },
): () => void {
  if (opts.reduced || !label || from.width <= 0 || from.height <= 0 || typeof document === 'undefined') {
    opts.onDone?.();
    return () => {};
  }
  const dst0 = to.getBoundingClientRect();
  const baseW = dst0.width > 0 ? dst0.width : from.width;
  const baseH = dst0.height > 0 ? dst0.height : from.height;
  const fromCx = from.left + from.width / 2;
  const fromCy = from.top + from.height / 2;
  const fromSize = 16;
  const toSize = 26;
  const startScale = fromSize / toSize;

  to.classList.add('ls-badge-gone');
  const flyer = document.createElement('div');
  flyer.className = 'ls-depth-flyer';
  flyer.textContent = label;
  flyer.style.transformOrigin = 'center center';
  flyer.style.left = `${Math.round(toCss(fromCx - baseW / 2))}px`;
  flyer.style.top = `${Math.round(toCss(fromCy - baseH / 2))}px`;
  flyer.style.width = `${Math.round(toCss(baseW))}px`;
  flyer.style.fontSize = `${toSize}px`;
  flyer.style.transform = `translate3d(0px, 0px, 0) scale(${startScale.toFixed(3)})`;
  document.body.append(flyer);

  let startAt = 0;
  let rafId = 0;
  let done = false;
  const timers: number[] = [];

  const stopRaf = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const step = () => {
    rafId = 0;
    if (done) return;
    const now = performance.now();
    const dst = to.getBoundingClientRect();
    const raw = Math.min(1, Math.max(0, (now - startAt) / FLIGHT_MS));
    const p = 1 - (1 - raw) ** 3;
    const dstCx = dst.left + dst.width / 2;
    const dstCy = dst.top + dst.height / 2;
    const dx = toCss((dstCx - fromCx) * p);
    const dy = toCss((dstCy - fromCy) * p);
    const sc = startScale + (1 - startScale) * p;
    flyer.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
    if (raw < 1) rafId = requestAnimationFrame(step);
  };

  const cancel = () => {
    done = true;
    stopRaf();
    for (const t of timers) clearTimeout(t);
    timers.length = 0;
    flyer.remove();
    to.classList.remove('ls-badge-gone');
  };

  timers.push(
    window.setTimeout(() => {
      startAt = performance.now();
      rafId = requestAnimationFrame(step);
    }, opts.delayMs),
    window.setTimeout(() => {
      done = true;
      stopRaf();
      flyer.remove();
      to.classList.remove('ls-badge-gone');
      to.classList.add('ls-crunch');
      timers.push(window.setTimeout(() => to.classList.remove('ls-crunch'), 260));
      opts.onDone?.();
    }, opts.delayMs + FLIGHT_MS),
  );
  return cancel;
}

function makeBlock(layer: Layer, blurb?: string): HTMLLIElement {
  const theme = LAYER_ART[layer.id].stackTheme;
  const li = document.createElement('li');
  li.className = 'ls-block';
  li.dataset.layer = layer.id;
  if (layer.boundary) li.dataset.boundary = layer.boundary;
  li.setAttribute('aria-label', blurb ? `${layer.name}: ${blurb}` : layer.name);
  li.tabIndex = 0;
  li.style.setProperty('--ls-accent', theme.accent);
  li.style.setProperty('--ls-tint', theme.tint);
  li.style.setProperty('--ls-border', theme.border);

  const inner = document.createElement('div');
  inner.className = 'ls-inner';
  inner.append(makeLayerIcon(theme));
  inner.append(makeBitmapLabel(layer.name));
  li.append(inner);

  if (blurb) {
    const tip = document.createElement('div');
    tip.className = 'ls-tip';
    tip.setAttribute('role', 'tooltip');
    const title = document.createElement('span');
    title.className = 'ls-tip-name';
    title.textContent = layer.name;
    const desc = document.createElement('span');
    desc.className = 'ls-tip-desc';
    desc.textContent = blurb;
    tip.append(title, desc);
    li.append(tip);
  }
  return li;
}

function spawnSparks(li: HTMLElement) {
  const wrap = document.createElement('span');
  wrap.className = 'ls-sparks';
  wrap.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 4; i++) {
    const s = document.createElement('i');
    s.className = `ls-spark ls-spark-${i}`;
    wrap.append(s);
  }
  li.append(wrap);
  window.setTimeout(() => wrap.remove(), 420);
}

export interface StackSyncOptions {
  /** Whether newly entered layers should play the fly-in + crunch animation. */
  animate: boolean;
  /** Honors reduced motion (no fly-in, no sparks, no recoil). */
  reduced: boolean;
  /** Animate even when more than 4 layers are added in a single jump (used by the interactive tutorial). */
  forceAnimate?: boolean;
  /** Skip the newly entered layer's auto tooltip (the tutorial's callout explains it instead). */
  noTip?: boolean;
}

export class LayerStack {
  readonly el: HTMLElement;
  readonly depthEl: HTMLElement;
  private list: HTMLOListElement;
  private mode: StackMode | undefined;
  private currentIdx = -1;
  private timers: number[] = [];
  private flyers: HTMLElement[] = [];
  private tipTimer = 0;
  private onCrunch: ((id: LayerId) => void) | undefined;
  private blurbs: Partial<Record<LayerId, string>>;
  /**
   * The tier gauge (the reveal's rarity, look `rarity: stack`): the tiers, icon and name, in a region under the
   * stack's blocks. It opens when an answer is accepted; a box with the cursor's corners follows the dive down the
   * rows and the answer's tier lights as the reveal pops. On Unwind it shuts as the reached layers fly in.
   */
  private readonly rarityEl: HTMLElement;
  /** The dive the box is following, from the answer until Unwind. */
  private rarityDive: { tier: TierId; from: number; to: number; row: number } | undefined;

  constructor(onCrunch?: (id: LayerId) => void, blurbs: Partial<Record<LayerId, string>> = {}) {
    this.onCrunch = onCrunch;
    this.blurbs = blurbs;
    const nav = document.createElement('aside');
    nav.className = 'layer-stack float';
    nav.setAttribute('aria-label', 'Application stack');
    const ol = document.createElement('ol');
    ol.className = 'ls-list';
    const depth = document.createElement('div');
    depth.className = 'ls-depth';
    depth.dataset.el = 'depth';
    const rarity = document.createElement('div');
    rarity.className = 'ls-rarity';
    rarity.setAttribute('aria-hidden', 'true');
    nav.append(ol, rarity, depth);
    this.el = nav;
    this.rarityEl = rarity;
    this.depthEl = depth;
    this.list = ol;

    // Click / tap any layer block to pin its plain-English tooltip open; click again or outside to dismiss.
    ol.addEventListener('click', (ev) => {
      const target = (ev.target as Element | null)?.closest<HTMLElement>('.ls-block');
      if (!target) return;
      ev.stopPropagation();
      const wasPinned = target.classList.contains('is-tip-pinned');
      this.clearPinnedTips();
      if (!wasPinned) {
        this.clearAutoTips();
        target.classList.add('is-tip-pinned');
      }
    });
    if (typeof document !== 'undefined') {
      document.addEventListener('click', (ev) => {
        if (!this.el.contains(ev.target as Node | null)) this.clearPinnedTips();
      });
    }
  }

  /** Sync the visible RHS stack to the current depth and mode. */
  sync(depth: number, mode: StackMode, opts: StackSyncOptions) {
    this.setNextGhost(false);
    const idx = layerIndexAt(Math.max(0, depth), mode);
    if (mode !== this.mode) {
      this.clearTimers();
      this.mode = mode;
      this.currentIdx = -1;
      this.list.replaceChildren();
      this.closeRarity();
    }
    if (idx === this.currentIdx) return;

    const stack = layersFor(mode);
    const prev = this.currentIdx;

    if (idx < prev) {
      // Scrolled back up or reset: trim excess blocks cleanly.
      this.clearTimers();
      if (idx === 0) this.closeRarity();
      while (this.list.children.length > idx + 1) {
        this.list.lastElementChild?.remove();
      }
      this.currentIdx = idx;
      this.refreshStates(idx);
      return;
    }

    const doAnim = opts.animate && !opts.reduced && prev >= 0;
    const start = prev + 1;
    const addedCount = idx - prev;

    let lastBlock: HTMLLIElement | undefined;
    let lastImpactAt = 0;
    for (let i = start; i <= idx; i++) {
      const layer = stack[i]!;
      const block = makeBlock(layer, this.blurbs[layer.id]);
      lastBlock = block;
      const step = i - start;
      if (doAnim) {
        const delay = step * STAGGER_MS;
        block.classList.add('ls-enter');
        block.style.setProperty('--ls-delay', `${delay}ms`);
        const impactAt = delay + IMPACT_MS;
        lastImpactAt = impactAt;
        const t1 = window.setTimeout(() => {
          spawnSparks(block);
          this.bumpAbove(block);
          this.onCrunch?.(layer.id);
        }, impactAt);
        const t2 = window.setTimeout(() => {
          block.classList.remove('ls-enter');
          block.style.removeProperty('--ls-delay');
        }, delay + 520);
        this.timers.push(t1, t2);
      }
      this.list.append(block);
    }

    // If a single jump added many layers (e.g. ?depth=42 deep link), don't spam crunch timers.
    if (doAnim && addedCount > 4 && !opts.forceAnimate) {
      this.clearTimers();
      for (const child of this.list.children) {
        child.classList.remove('ls-enter');
        (child as HTMLElement).style.removeProperty('--ls-delay');
      }
    } else if (opts.animate && !opts.noTip && prev >= 0 && lastBlock && this.blurbs[stack[idx]!.id]) {
      // Auto-reveal the newly entered layer's plain-English tooltip after a short post-impact beat so it stays readable.
      const showAt = doAnim ? lastImpactAt + TIP_SHOW_DELAY_MS : TIP_SHOW_DELAY_MS;
      const targetBlock = lastBlock;
      this.clearAutoTips();
      const tShow = window.setTimeout(() => {
        targetBlock.classList.add('is-tip-auto');
        this.tipTimer = window.setTimeout(() => {
          targetBlock.classList.remove('is-tip-auto');
        }, TIP_HOLD_MS);
      }, showAt);
      this.timers.push(tShow);
    }

    this.currentIdx = idx;
    this.refreshStates(idx);
  }

  /**
   * Show (or take away) the layer below the current one, greyed out and unnamed for screen readers: the tutorial's
   * "deeper in the machine" points at it. Any sync takes it away first, so it never counts as a reached layer.
   */
  setNextGhost(on: boolean) {
    this.list.querySelector('.ls-ghost')?.remove();
    if (!on || !this.mode) return;
    const next = layersFor(this.mode)[this.currentIdx + 1];
    if (!next) return;
    const ghost = makeBlock(next);
    ghost.classList.add('ls-ghost');
    ghost.setAttribute('aria-hidden', 'true');
    ghost.tabIndex = -1;
    this.list.append(ghost);
  }

  /** Update the soft stack-frame counter sitting below the RHS stack layers. */
  setFrames(label: string) {
    if (this.depthEl.textContent !== label) this.depthEl.textContent = label;
  }

  /** Where the RHS stack-frame counter sits on screen right now. */
  depthRect(): DOMRect {
    return this.depthEl.getBoundingClientRect();
  }

  /** The stack's block elements, top to bottom (each carries `data-layer`). */
  blockEls(): HTMLElement[] {
    return [...this.list.children] as HTMLElement[];
  }

  /** Where each layer's block is on screen right now (empty widths when the stack is hidden or off). */
  blockRects(): Map<LayerId, DOMRect> {
    const out = new Map<LayerId, DOMRect>();
    for (const b of this.list.children) out.set((b as HTMLElement).dataset.layer as LayerId, b.getBoundingClientRect());
    return out;
  }

  /** Toggle visibility (hidden on title screen or when look('layerStack') === 'off'). */
  setVisible(on: boolean) {
    this.el.hidden = !on;
  }

  /** Keep clear of the right-hand debug rail when present. */
  setRightReserve(px: number) {
    this.el.style.setProperty('--ls-right', `${16 + px}px`);
  }

  /** Keep clear of the top header bar even when it wraps onto two rows on narrow phones. */
  setTopOffset(px: number) {
    this.el.style.setProperty('--ls-top', `${px}px`);
  }

  private bumpAbove(incoming: HTMLLIElement) {
    const prev = incoming.previousElementSibling as HTMLElement | null;
    if (!prev) return;
    prev.classList.remove('ls-bump');
    void prev.offsetWidth;
    prev.classList.add('ls-bump');
    const above = prev.previousElementSibling as HTMLElement | null;
    if (above) {
      above.classList.remove('ls-bump-soft');
      void above.offsetWidth;
      above.classList.add('ls-bump-soft');
    }
  }

  private refreshStates(activeIdx: number) {
    const children = [...this.list.children] as HTMLElement[];
    const compressBefore = Math.max(0, children.length - MAX_EXPANDED);
    children.forEach((child, i) => {
      const isCurrent = i === activeIdx;
      child.classList.toggle('is-current', isCurrent);
      child.classList.toggle('is-passed', !isCurrent);
      child.classList.toggle('is-strata', i < compressBefore);
      if (isCurrent) child.setAttribute('aria-current', 'step');
      else child.removeAttribute('aria-current');
    });
  }

  /**
   * Append a single newly reached layer by flying a visual clone from `sourceEl` (in the reveal's "Reached" section)
   * directly into its exact destination slot at the bottom of the RHS stack, then triggering the crunch impact + tooltip.
   */
  flyIntoStack(
    sourceEl: HTMLElement,
    layer: Layer,
    mode: StackMode,
    opts: { reduced: boolean; showTip: boolean; delayMs?: number },
  ) {
    const stack = layersFor(mode);
    const targetIdx = stack.findIndex((l) => l.id === layer.id);
    if (targetIdx < 0) return;
    if (mode !== this.mode) {
      this.clearTimers();
      this.mode = mode;
      this.currentIdx = -1;
      this.list.replaceChildren();
    }
    if (targetIdx <= this.currentIdx) return;

    // Ensure any intermediate layers exist (normally called strictly in order).
    for (let i = this.currentIdx + 1; i < targetIdx; i++) {
      this.list.append(makeBlock(stack[i]!, this.blurbs[stack[i]!.id]));
    }

    const block = makeBlock(layer, this.blurbs[layer.id]);
    this.list.append(block);
    this.currentIdx = targetIdx;
    this.refreshStates(targetIdx);

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = block.getBoundingClientRect();
    const canFly = !opts.reduced && srcRect.width > 0 && dstRect.width > 0 && typeof document !== 'undefined';

    if (!canFly) {
      sourceEl.classList.add('ls-badge-gone');
      if (opts.showTip && this.blurbs[layer.id]) this.scheduleAutoTip(block, TIP_SHOW_DELAY_MS);
      return;
    }

    // Hide both the source badge and destination slot while the flying clone travels between them.
    sourceEl.classList.add('ls-badge-gone');
    block.style.opacity = '0';

    const flyer = createLayerBadge(layer);
    flyer.classList.add('ls-flyer', 'into-spine');
    flyer.style.left = `${Math.round(toCss(srcRect.left))}px`;
    flyer.style.top = `${Math.round(toCss(srcRect.top))}px`;
    flyer.style.width = `${Math.round(toCss(srcRect.width))}px`;
    document.body.append(flyer);
    this.flyers.push(flyer);

    const dx = Math.round(toCss(dstRect.left - srcRect.left));
    const dy = Math.round(toCss(dstRect.top - srcRect.top));
    const delayMs = Math.max(0, opts.delayMs ?? 0);
    const flightMs = 760;

    const launch = () => {
      requestAnimationFrame(() => {
        flyer.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        flyer.style.width = `${Math.round(toCss(dstRect.width))}px`;
      });
    };
    if (delayMs > 0) {
      const tGo = window.setTimeout(launch, delayMs);
      this.timers.push(tGo);
    } else {
      launch();
    }

    const tLand = window.setTimeout(() => {
      flyer.remove();
      this.flyers = this.flyers.filter((f) => f !== flyer);
      block.style.opacity = '';
      block.classList.add('ls-crunch');
      spawnSparks(block);
      this.bumpAbove(block);
      this.onCrunch?.(layer.id);
      const tClean = window.setTimeout(() => block.classList.remove('ls-crunch'), 260);
      this.timers.push(tClean);
      if (opts.showTip && this.blurbs[layer.id]) this.scheduleAutoTip(block, TIP_SHOW_DELAY_MS);
    }, delayMs + flightMs);
    this.timers.push(tLand);
  }

  /**
   * An answer was accepted and its dive is starting: open the tier list and follow the dive from `from` to `to`
   * (tickRarity moves the box with the cursor, frame by frame). Only under the look `rarity: stack` (the default).
   */
  showRarity(tier: TierId, from: number, to: number) {
    if (look('rarity') !== 'stack') return;
    const el = this.rarityEl;
    if (!el.firstChild) this.buildRarity();
    this.rarityDive = { tier, from, to, row: TIER_IDS.indexOf(tier) };
    for (const r of this.rarityRows()) r.classList.remove('lit', 'passed');
    this.rarityBox().classList.remove('landed');
    el.style.removeProperty('--lr-shut-ms');
    el.classList.add('open');
    this.placeRarity(0);
    if (reducedMotion()) this.landRarity();
  }

  /** Each frame: put the box where the cursor is in its dive (the same eased progress, overshoot and all). */
  tickRarity(depthShown: number) {
    const d = this.rarityDive;
    if (!d || this.rarityEl.querySelector('.lr-box.landed')) return;
    const span = d.to - d.from;
    const p = span > 0 ? (depthShown - d.from) / span : 1;
    this.placeRarity(Math.max(0, Math.min(TIER_IDS.length - 1, p * d.row)));
  }

  /** The reveal is opening: the box sits on its tier and the tier lights. */
  landRarity() {
    const d = this.rarityDive;
    if (!d) return;
    this.placeRarity(d.row);
    this.rarityRows()[d.row]!.classList.add('lit');
    this.rarityBox().classList.add('landed');
  }

  /**
   * Unwind: the list shuts, over `ms` (as long as the reached layers take to fly in, so it gives up its room as
   * they arrive), and stays shut until the next answer.
   */
  closeRarity(ms = 260) {
    this.rarityDive = undefined;
    this.rarityEl.style.setProperty('--lr-shut-ms', `${ms}ms`);
    this.rarityEl.classList.remove('open');
  }

  /** The tier rows and the box, built the first time the list opens (only the draft look shows it). */
  private buildRarity() {
    const rarity = this.rarityEl;
    const list = document.createElement('div');
    list.className = 'lr-list';
    for (const id of TIER_IDS) {
      const row = document.createElement('div');
      row.className = 'lr-row';
      row.dataset.tier = id;
      const icon = tierIcon(id);
      icon.classList.add('lr-icon');
      const name = document.createElement('span');
      name.className = 'lr-name';
      name.textContent = TIERS[id].name;
      row.append(icon, name);
      list.append(row);
    }
    const box = document.createElement('i');
    box.className = 'lr-box';
    list.append(box);
    const clip = document.createElement('div');
    clip.className = 'lr-clip';
    clip.append(list);
    rarity.append(clip);
  }

  private rarityRows(): HTMLElement[] {
    const rows = [...this.rarityEl.querySelectorAll<HTMLElement>('.lr-row')];
    enforce(rows.length === TIER_IDS.length, 'tier list: a row is missing');
    return rows;
  }

  private rarityBox(): HTMLElement {
    const box = this.rarityEl.querySelector<HTMLElement>('.lr-box');
    enforce(box, 'tier list: the box is missing');
    return box;
  }

  /** The box at `pos` rows down (fractional between rows), its corners in the colour of the row it is mostly over. */
  private placeRarity(pos: number) {
    const rows = this.rarityRows();
    const box = this.rarityBox();
    const i = Math.floor(pos);
    const f = pos - i;
    const a = rows[i]!;
    const b = rows[Math.min(rows.length - 1, i + 1)]!;
    box.style.transform = `translateY(${a.offsetTop + (b.offsetTop - a.offsetTop) * f}px)`;
    box.style.height = `${a.offsetHeight}px`;
    box.dataset.tier = (f < 0.5 ? a : b).dataset.tier;
    rows.forEach((r, k) => r.classList.toggle('passed', k <= pos + 0.5));
  }

  /** Cancel any in-flight badges and snap the stack cleanly to `depth`. */
  flushTo(depth: number, mode: StackMode) {
    this.clearTimers();
    for (const child of this.list.children) (child as HTMLElement).style.opacity = '';
    this.sync(depth, mode, { animate: false, reduced: true });
  }

  private scheduleAutoTip(targetBlock: HTMLElement, showAt: number) {
    this.clearAutoTips();
    const tShow = window.setTimeout(() => {
      targetBlock.classList.add('is-tip-auto');
      this.tipTimer = window.setTimeout(() => {
        targetBlock.classList.remove('is-tip-auto');
      }, TIP_HOLD_MS);
    }, showAt);
    this.timers.push(tShow);
  }

  private clearAutoTips() {
    clearTimeout(this.tipTimer);
    for (const child of this.list.children) child.classList.remove('is-tip-auto');
  }

  private clearPinnedTips() {
    for (const child of this.list.children) child.classList.remove('is-tip-pinned');
  }

  private clearTimers() {
    clearTimeout(this.tipTimer);
    for (const id of this.timers) clearTimeout(id);
    this.timers.length = 0;
    for (const f of this.flyers) f.remove();
    this.flyers.length = 0;
  }
}
