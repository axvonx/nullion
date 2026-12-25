import '@fontsource/courier-prime/700.css';
import { ANY, InvalidRecord, store, type Codec } from '../../storage';
import '@fontsource/caveat/400.css';
import './binder.css';
import { sound } from '../../audio/sound';
import { enforce } from '../../core/enforce';
import { DAILY_LAYERS, ENDLESS_LAYERS, TRUE_ENDLESS_LAYERS, type LayerId } from '../../core/layers';
import {
  VOLUMES,
  buildBook,
  chapterNo,
  homeChapterNo,
  homeSightings,
  homeVolume,
  isListed,
  isVolumeOpen,
  listedChapters,
  manTag,
  spreadOf,
  volume,
  volumeOfLayer,
  volumesOf,
  type Chapter,
  type Leaf,
  type Spread,
  type Stub,
  type VolumeId,
} from '../../game/manual-book';
import { castKeyOf, MANUAL_RARITIES, manualEntryById, manualStore, type ManualEntry, type ManualSighting } from '../../game/manual';
import { formatRate, shownRate } from '../../game/rarity';
import { reducedMotion } from '../../looks';
import { CritterSystem } from '../../render/critters';
import { LAYER_ART } from '../../layers';
import { drawEntity, setPaint } from '../../render/v4/kit';
import { V4_LIBRARIES } from '../../render/v4/libraries';
import { drawTopicProp, TOPIC_PROPS } from '../../render/v4/topics';
import { GLYPH_H, GLYPH_W, SPACE_W, WATERMARK_GLYPHS, lineWidth } from '../../render/v4/watermark';
import { CELL_H, CELL_W, GLYPHS, WORDMARK_OUTLINE, drawGlyph, layoutWord } from '../wordmark';
import { text } from '../../text';
import { sqSep } from '../dom';
import { toCss } from '../ui-scale';
import castPlates from './cast-plates.json';

/**
 * The Field Manual as an archive ring binder of manual pages (docs/field-manual.md). Layout comes from the pure
 * book model (src/game/manual-book.ts); this file only renders it. Wide screens show a spread, phones one leaf.
 */

const LAYER_NAME = new Map<LayerId, string>([
  ...ENDLESS_LAYERS.map((l): [LayerId, string] => [l.id, l.name]),
  ...TRUE_ENDLESS_LAYERS.map((l): [LayerId, string] => [l.id, l.name]),
  ...DAILY_LAYERS.map((l): [LayerId, string] => [l.id, l.name]),
]);
/** Compact ≤4-character indicator shown inside each HABITAT chip. */
const LAYER_CODE: Record<LayerId, string> = {
  application: 'APP',
  runtime: 'RT',
  libraries: 'LIB',
  userspace: 'USER',
  kernel: 'KERN',
  drivers: 'DRV',
  firmware: 'FW',
  'ring-1': 'R-1',
  'ring-2': 'R-2',
  'ring-3': 'R-3',
  internet: 'BGP',
  browser: 'DOM',
  bytecode: 'AST',
  jit: 'JIT',
  linker: 'ELF',
  'kernel-entry': 'SYS',
  'kernel-vfs': 'VFS',
  'kernel-mm': 'MM',
  'kernel-block': 'BLK',
  'kernel-sched': 'SCHD',
  'kernel-arch': 'IRQ',
  'bus-fabric': 'DMA',
  vmm: 'VMM',
  ept: 'EPT',
  smram: 'TSEG',
  'me-minix-user': 'ME3U',
  'me-minix-kern': 'ME3K',
  microcode: 'UCOD',
  uarch: 'UOP',
  rtl: 'RTL',
  cmos: 'CMOS',
  litho: 'EUV',
  bandgap: 'GAP',
  landauer: 'KT',
  'slab-spa': 'SLAB',
  'kthread-kabin': 'KTH',
};

/** Crisp 1x 5×7 bitmap SVG for compact habitat chips (same pixel font as the RHS layer stack). */
function bitmapCode(code: string): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const text = code.toUpperCase();
  const w = Math.max(1, lineWidth(text));
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${w} ${GLYPH_H}`);
  svg.setAttribute('width', String(w));
  svg.setAttribute('height', String(GLYPH_H));
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('bd-hab-code');
  let x = 0;
  for (const ch of text) {
    if (ch === ' ') {
      x += SPACE_W;
      continue;
    }
    const rows = WATERMARK_GLYPHS[ch];
    if (rows) {
      for (let r = 0; r < GLYPH_H; r++) {
        const row = rows[r]!;
        for (let k = 0; k < GLYPH_W; k++) {
          if (row[k] !== '1') continue;
          const rect = document.createElementNS(ns, 'rect');
          rect.setAttribute('x', String(x + k));
          rect.setAttribute('y', String(r));
          rect.setAttribute('width', '1');
          rect.setAttribute('height', '1');
          rect.setAttribute('fill', 'currentColor');
          svg.append(rect);
        }
      }
    }
    x += GLYPH_W + 1;
  }
  return svg;
}

/** Deterministic 0..1 hash from a string key so stamp/note placement feels hand-stamped without jumping on re-render. */
function hash01(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000;
}
/**
 * Where the binder was left: the volume last open (null: the shelf) and each volume's last spread, by its left folio.
 * Until 2026-12-14 (one book) it was the Daily book's folio as a bare string: read as Volume I's page. Before
 * 2026-12-05 it was raw text under `manual.page`, which the store (JSON only) can't read; that key is just deleted.
 */
export interface BinderPlace {
  last: VolumeId | null;
  pages: Partial<Record<VolumeId, string>>;
}
const isVolumeId = (x: unknown): x is VolumeId => VOLUMES.some((v) => v.id === x);
export const PLACE: Codec<BinderPlace> = {
  decode(j) {
    if (typeof j === 'string') return { last: 'daily', pages: { daily: j } };
    if (typeof j !== 'object' || j === null) throw new InvalidRecord('the binder place was not an object');
    const { last, pages } = j as { last?: unknown; pages?: unknown };
    if (last !== null && !isVolumeId(last)) throw new InvalidRecord(`the binder place's volume was ${String(last)}`);
    if (typeof pages !== 'object' || pages === null) throw new InvalidRecord('the binder place had no pages');
    const out: Partial<Record<VolumeId, string>> = {};
    for (const [k, v] of Object.entries(pages)) {
      if (!isVolumeId(k) || typeof v !== 'string') throw new InvalidRecord(`the binder place had a bad page ${k}`);
      out[k] = v;
    }
    return { last, pages: out };
  },
};
const placeRecord = () => store.record('manual.spread', PLACE);
function readPlace(): BinderPlace {
  const r = placeRecord().read();
  return r.kind === 'ok' ? r.value : { last: null, pages: {} }; // none yet, unavailable or unreadable: the shelf
}
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

/** A rubber date stamp: "26 NOV 2026". */
export function stampDate(at: number): string {
  const d = new Date(at);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/** A volume's title: "Daily", "Endless", "The Nulland Void". */
function volumeTitle(id: VolumeId): string {
  switch (id) {
    case 'daily':
      return text('binder.volume.daily');
    case 'endless':
      return text('binder.volume.endless');
    case 'void':
      return text('binder.volume.void');
  }
}

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};

const portraits = new CritterSystem();

/** A sprite to draw on a plate: its native size and a draw call at time t. */
interface Sprite {
  w: number;
  h: number;
  draw(ctx: CanvasRenderingContext2D, t: number): void;
  /** A still that is still loading: `draw` does nothing before it is there. */
  image?: HTMLImageElement;
}

/** Stills of the 3D rooms' cast, by key: their sizes, then where each was cut from (scripts/world3d/plates.py). The pictures are in public/cast/. */
const CAST_PLATES = castPlates as unknown as Readonly<Record<string, readonly [w: number, h: number, x: number, y: number, at: number]>>;
const castImages = new Map<string, HTMLImageElement>();
/** A cast member's still, fetched when a page first shows it. One that failed to arrive is asked for again next time. */
function castImage(key: string): HTMLImageElement {
  let img = castImages.get(key);
  if (!img) {
    img = new Image();
    castImages.set(key, img);
    img.addEventListener('error', () => {
      castImages.delete(key);
      console.warn(`binder: the plate ${key} did not load`);
    });
    img.src = `${import.meta.env.BASE_URL}cast/${key}.webp`;
  }
  return img;
}

/** All of it: an image knows its width as soon as its first bytes are in, and draws nothing yet. */
const isLoaded = (img: HTMLImageElement) => img.complete && img.naturalWidth > 0;

/** What a page shows of a 3D room's critter or prop: its still. */
function castSprite(key: string): Sprite {
  const size = CAST_PLATES[key];
  enforce(size, `binder: cast ${key} has no plate (scripts/world3d/plates.py)`);
  const image = castImage(key);
  return { w: size[0], h: size[1], image, draw: (ctx) => void (isLoaded(image) && ctx.drawImage(image, 0, 0)) };
}

/** What a 3D room holds shows as it stands there; the rest is the 2D world's own drawing. */
function spriteFor(s: ManualSighting): Sprite | undefined {
  const cast = castKeyOf(s);
  if (cast) return castSprite(cast);
  if (s.entityId) {
    const lib = V4_LIBRARIES[s.layer];
    const def = lib.near.find((d) => d.id === s.entityId) ?? lib.anchors.find((d) => d.id === s.entityId);
    enforce(def, `binder: ${s.layer}:${s.entityId} is not in V4_LIBRARIES`);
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
    enforce(tp, `binder: unknown topic prop ${s.topicId}`);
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

/** A canvas showing `s` at an integer scale that fits maxW × maxH CSS px; silhouettes are flat ink. */
function plateCanvas(s: ManualSighting, maxW: number, maxH: number, mode: 'sprite' | 'silhouette', live: Set<() => void>): HTMLCanvasElement {
  const sp = spriteFor(s);
  const c = el('canvas', sp?.image ? 'bd-px bd-still' : 'bd-px');
  if (!sp) return c;
  c.width = sp.w;
  c.height = sp.h;
  const fit = Math.min(maxW / sp.w, maxH / sp.h);
  // Integer upscale keeps pixels crisp; a sprite bigger than its box (an anchor in a figure thumbnail) shrinks to fit.
  // A still is ten times a sprite's size, so it snaps to the screen's own pixels instead.
  const dpr = sp.image ? window.devicePixelRatio || 1 : 1;
  const k = fit * dpr >= 1 ? Math.floor(fit * dpr) / dpr : fit;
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

export class FieldManualBinder {
  readonly el: HTMLElement;
  private sheet: HTMLElement;
  private leaves: [HTMLElement, HTMLElement];
  private tabs: HTMLElement;
  private habPop: HTMLElement;
  private idxPop: HTMLElement;
  private shelf: HTMLElement;
  /** The open volume, or null while the shelf shows. */
  private vol: VolumeId | null = null;
  private book: Spread[] = [];
  private at = 0;
  private selected = new Map<string, LayerId>();
  /** Stamps that were wet when their spread was first shown this visit: they stay glossy until the page turns. */
  private freshWet = new Map<string, Set<LayerId>>();
  /** Stamps whose thunk already played this visit (`entry|layer`). */
  private thunked = new Set<string>();
  private query = '';
  private live = new Set<() => void>();
  private raf = 0;
  /** Each volume's chapters for what is logged now (which old pages Volume I lists depends on it). */
  private chapters = new Map<VolumeId, Chapter[]>();
  private unsub: () => void;
  private returnFocusTo: HTMLElement | null = null;

  constructor(mount: HTMLElement) {
    const wrap = el('div', 'bd-backdrop');
    wrap.hidden = true;
    wrap.innerHTML = `
      <section class="bd" role="dialog" aria-modal="true" aria-label="Field Manual">
        <div class="bd-shelf" data-bd="shelf" hidden></div>
        <div class="bd-stickies" data-bd="tabs"></div>
        <div class="bd-sheet" data-bd="sheet">
          <article class="bd-leaf bd-l" data-bd="l"></article>
          <div class="bd-rings" aria-hidden="true"><i></i><i></i><i></i></div>
          <article class="bd-leaf bd-r" data-bd="r"></article>
        </div>
        <button type="button" class="bd-edge bd-prev" data-bd="prev" aria-label="Previous page">◀</button>
        <button type="button" class="bd-edge bd-next" data-bd="next" aria-label="Next page">▶</button>
        <button type="button" class="bd-close" data-bd="close" aria-label="Close Field Manual">×</button>
        <div class="bd-hab-pop" data-bd="habPop" role="tooltip" hidden></div>
        <div class="bd-idx-pop" data-bd="idxPop" role="tooltip" hidden></div>
      </section>`;
    mount.append(wrap);
    this.el = wrap;
    const q = (k: string) => wrap.querySelector<HTMLElement>(`[data-bd="${k}"]`)!;
    this.sheet = q('sheet');
    this.shelf = q('shelf');
    this.leaves = [q('l'), q('r')];
    this.tabs = q('tabs');
    this.habPop = q('habPop');
    this.idxPop = q('idxPop');
    q('close').addEventListener('click', () => this.close());
    q('prev').addEventListener('click', () => this.step(-1));
    q('next').addEventListener('click', () => this.step(1));
    wrap.addEventListener('click', (ev) => {
      if (ev.target === wrap) this.close();
    });
    // Horizontal swipe on the sheet turns spreads on touch devices without interfering with vertical scrolling.
    let swipeX = 0;
    let swipeY = 0;
    let swipeT = 0;
    let swipeActive = false;
    let suppressClickUntil = 0;
    this.sheet.addEventListener(
      'click',
      (ev) => {
        if (Date.now() < suppressClickUntil) {
          ev.preventDefault();
          ev.stopPropagation();
        }
      },
      true,
    );
    this.sheet.addEventListener(
      'touchstart',
      (ev) => {
        if (ev.touches.length !== 1) {
          swipeActive = false;
          return;
        }
        const target = ev.target;
        // Allow swiping across full-width row buttons (Contents / Permuted Index); only exclude text/select inputs.
        if (target instanceof Element && target.closest('input, select, textarea')) {
          swipeActive = false;
          return;
        }
        const t = ev.touches[0]!;
        swipeX = t.clientX;
        swipeY = t.clientY;
        swipeT = Date.now();
        swipeActive = true;
      },
      { passive: true },
    );
    this.sheet.addEventListener(
      'touchmove',
      (ev) => {
        if (!swipeActive || ev.touches.length !== 1) return;
        const t = ev.touches[0]!;
        const dx = t.clientX - swipeX;
        const dy = t.clientY - swipeY;
        // Once the gesture is clearly vertical, let the sheet scroll without triggering a page turn.
        if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) swipeActive = false;
      },
      { passive: true },
    );
    this.sheet.addEventListener(
      'touchend',
      (ev) => {
        if (!swipeActive || ev.changedTouches.length !== 1) return;
        swipeActive = false;
        const t = ev.changedTouches[0]!;
        const dx = t.clientX - swipeX;
        const dy = t.clientY - swipeY;
        if (Date.now() - swipeT > 650) return;
        if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
        suppressClickUntil = Date.now() + 350;
        this.step(dx < 0 ? 1 : -1);
      },
      { passive: true },
    );
    this.sheet.addEventListener(
      'touchcancel',
      () => {
        swipeActive = false;
      },
      { passive: true },
    );
    window.addEventListener('keydown', (ev) => {
      if (this.el.hidden || ev.target instanceof HTMLInputElement) return;
      if (ev.key === 'Escape') this.close();
      else if (this.vol === null) return;
      else if (ev.key === 'ArrowLeft') this.step(-1);
      else if (ev.key === 'ArrowRight') this.step(1);
      else if (ev.key === 'Home') this.go(1);
      else return;
      ev.preventDefault();
    });
    this.unsub = manualStore.subscribe(() => {
      this.chapters.clear();
      if (!this.el.hidden) this.rebuild();
    });
  }

  dispose() {
    this.unsub();
    cancelAnimationFrame(this.raf);
  }

  private chaptersOf(vol: VolumeId): Chapter[] {
    let c = this.chapters.get(vol);
    if (!c) this.chapters.set(vol, (c = listedChapters(vol, (id) => manualStore.isFound(id))));
    return c;
  }

  get isOpen(): boolean {
    return !this.el.hidden;
  }

  /**
   * Open the binder: at an entry's page (in its home volume); else at the chapter of `layer`, the layer the player
   * is at, in the volume that holds it (staying on the last page read when it is already in that chapter); else where
   * it was left, the shelf the first time. A layer in a volume with no book (the Void's) opens the shelf.
   */
  open(entryId?: string, layer?: LayerId) {
    if (this.el.hidden) {
      this.returnFocusTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    this.el.hidden = false;
    store.record('manual.page', ANY).remove();
    const place = readPlace();
    if (entryId) {
      const entry = manualEntryById(entryId);
      enforce(entry, `binder: open at unknown entry ${entryId}`);
      this.enterVolume(homeVolume(entry).id, place);
      this.at = Math.max(0, spreadOf(this.book, entryId));
    } else if (layer && isVolumeOpen(volumeOfLayer(layer).id)) {
      const vol = volumeOfLayer(layer).id;
      this.enterVolume(vol, place);
      const no = chapterNo(layer);
      if (this.book[this.at]?.chapter !== no) this.at = Math.max(0, this.book.findIndex((s) => s.chapter === no));
    } else if (place.last && !layer) {
      this.enterVolume(place.last, place);
    } else {
      this.vol = null;
    }
    this.render();
    this.sheet.scrollTop = 0;
    // Move focus into the binder so Enter/Space cannot fire controls (like Unwind further) behind it.
    this.el.querySelector<HTMLElement>('[data-bd="close"]')?.focus({ preventScroll: true });
    if (!reducedMotion()) this.play('bd-opening', 360);
    this.loop();
  }

  /** Make `vol` the open book, at its last page read (a folio no longer in it, or none: its title page). */
  private enterVolume(vol: VolumeId, place: BinderPlace = readPlace()) {
    enforce(isVolumeOpen(vol), `binder: Volume ${volume(vol).numeral} has no book yet`);
    this.vol = vol;
    this.book = buildBook(vol, (l) => !manualStore.hasReached(l), this.chaptersOf(vol));
    const folio = place.pages[vol];
    this.at = Math.max(0, folio === undefined ? 0 : this.book.findIndex((s) => s.folios[0] === folio));
  }

  /** Pull a volume off the shelf. */
  private openVolume(vol: VolumeId) {
    this.leaveSpread();
    this.enterVolume(vol);
    this.render();
    this.sheet.scrollTop = 0;
    if (!reducedMotion()) this.play('bd-opening', 360);
  }

  /** Close the book and zoom out to the shelf. */
  private toShelf() {
    if (this.vol === null) return;
    this.leaveSpread();
    this.vol = null;
    this.render();
    if (!reducedMotion()) this.play('bd-shelving', 320);
  }

  close() {
    if (this.el.hidden) return;
    this.el.hidden = true;
    this.freshWet.clear();
    this.thunked.clear();
    cancelAnimationFrame(this.raf);
    const target = this.returnFocusTo;
    this.returnFocusTo = null;
    if (target && target.isConnected && !target.closest('[hidden]') && !(target instanceof HTMLInputElement && target.disabled)) {
      target.focus({ preventScroll: true });
    }
  }

  /** Rebuild the book (sealing can change while open) and keep the same page. */
  private rebuild() {
    if (this.vol === null) {
      this.render();
      return;
    }
    // A page is the same page wherever it is now: logging an old one moves those after it along.
    const { left, folios } = this.book[this.at]!;
    this.book = buildBook(this.vol, (l) => !manualStore.hasReached(l), this.chaptersOf(this.vol));
    const i = left.kind === 'plate' ? spreadOf(this.book, left.entry.id) : this.book.findIndex((s) => s.folios[0] === folios[0]);
    this.at = i >= 0 ? i : Math.min(this.at, this.book.length - 1);
    this.render();
  }

  private loop() {
    cancelAnimationFrame(this.raf);
    const tick = () => {
      if (this.el.hidden) return;
      for (const f of this.live) f();
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  private play(cls: string, ms: number) {
    const target = cls === 'bd-opening' || cls === 'bd-shelving' ? this.el.querySelector<HTMLElement>('.bd')! : this.sheet;
    target.classList.remove(cls);
    void target.offsetWidth;
    target.classList.add(cls);
    window.setTimeout(() => target.classList.remove(cls), ms);
  }

  /** One spread forward or back. Phones show a spread as one scrolling page (the left leaf above the right one). */
  private step(dir: -1 | 1) {
    if (this.vol === null) return;
    if (this.at + dir < 0 || this.at + dir >= this.book.length) return;
    this.turn(this.at + dir, dir);
  }

  private turn(to: number, dir: -1 | 1) {
    this.leaveSpread();
    this.at = to;
    this.render();
    // A new page starts at its top (phones scroll a spread); re-renders in place (a figure, the index search) keep it.
    this.sheet.scrollTop = 0;
    if (!reducedMotion()) this.play(dir > 0 ? 'bd-turn-next' : 'bd-turn-prev', 260);
  }

  /** Jump to a spread; a jump of several pages riffles. */
  private go(to: number) {
    if (this.vol === null || to < 0 || to === this.at) return;
    const far = Math.abs(to - this.at) > 1;
    const fwd = to > this.at;
    this.leaveSpread();
    this.at = to;
    this.render();
    // A new page starts at its top (phones scroll a spread); re-renders in place (a figure, the index search) keep it.
    this.sheet.scrollTop = 0;
    if (!reducedMotion()) this.play(far ? 'bd-riffle' : fwd ? 'bd-turn-next' : 'bd-turn-prev', far ? 420 : 260);
  }

  /** Leaving an entry's spread dries the stamps that were fresh on it. */
  private leaveSpread() {
    if (this.vol === null) return;
    const s = this.book[this.at];
    if (s?.left.kind === 'plate') this.freshWet.delete(s.left.entry.id);
  }

  private render() {
    const bd = this.el.querySelector<HTMLElement>('.bd')!;
    bd.classList.toggle('on-shelf', this.vol === null);
    this.shelf.hidden = this.vol !== null;
    this.sheet.hidden = this.vol === null;
    const prev = this.el.querySelector<HTMLButtonElement>('[data-bd="prev"]')!;
    const next = this.el.querySelector<HTMLButtonElement>('[data-bd="next"]')!;
    prev.hidden = next.hidden = this.vol === null;
    const place = readPlace();
    if (this.vol === null) {
      placeRecord().write({ ...place, last: null }); // unavailable or full: the binder opens at the shelf next time
      this.live.clear();
      this.hideHabPop();
      this.renderShelf();
      this.renderTabs(undefined);
      return;
    }
    const s = this.book[this.at]!;
    placeRecord().write({ last: this.vol, pages: { ...place.pages, [this.vol]: s.folios[0] } });
    // First view of an entry spread: note its wet stamps, then dry them in the save (they stay glossy here).
    if (s.left.kind === 'plate') {
      const e = s.left.entry;
      if (manualStore.isUnread(e.id) && !this.freshWet.has(e.id)) {
        this.freshWet.set(e.id, new Set(e.sightings.map((x) => x.layer).filter((l) => manualStore.isWet(e.id, l))));
        queueMicrotask(() => manualStore.markRead(e.id));
      }
    }
    this.live.clear();
    this.hideHabPop();
    this.leaves[0].replaceChildren(...this.leaf(s.left, s.folios[0], 'l'));
    this.leaves[1].replaceChildren(...this.leaf(s.right, s.folios[1], 'r'));
    this.renderTabs(s);
    prev.disabled = this.at === 0;
    next.disabled = this.at === this.book.length - 1;
  }

  /** The shelf: one spine per volume. A volume with no book yet (the Void's) has a blank spine and can't be pulled. */
  private renderShelf() {
    const row = el('div', 'bd-shelf-row');
    for (const v of VOLUMES) {
      const open = isVolumeOpen(v.id);
      const spine = el('button', `bd-spine vol-${v.id}${open ? '' : ' blank'}`);
      spine.type = 'button';
      spine.disabled = !open;
      if (open) {
        const found = this.chaptersOf(v.id)
          .flatMap((c) => c.entries)
          .filter((e) => manualStore.isFound(e.id)).length;
        const unread = this.chaptersOf(v.id).some((c) => c.entries.some((e) => manualStore.isUnread(e.id)));
        spine.setAttribute('aria-label', text('binder.shelf.spine-label', { numeral: v.numeral, title: volumeTitle(v.id) }));
        spine.append(
          el('span', 'bd-spine-label', 'Field Manual'),
          el('span', 'bd-spine-title', volumeTitle(v.id)),
          el('span', 'bd-spine-count', found ? String(found) : ''),
          el('span', 'bd-spine-no', v.numeral),
        );
        if (unread) spine.append(el('i', 'bd-wetdot'));
        spine.addEventListener('click', () => this.openVolume(v.id));
      } else {
        spine.setAttribute('aria-label', text('binder.shelf.blank-label', { numeral: v.numeral }));
        spine.append(el('span', 'bd-spine-no', v.numeral));
      }
      row.append(spine);
    }
    this.shelf.replaceChildren(row, el('div', 'bd-shelf-board'), el('p', 'bd-shelf-note', text('binder.shelf.note')));
  }

  /** Sticky-note bookmarks on the binder's top edge: out to the shelf, back to the title page, into the index. */
  private renderTabs(s: Spread | undefined) {
    const note = (cls: string, label: string, sub: string, onClick: () => void, here: boolean) => {
      const b = el('button', `bd-sticky ${cls}${here ? ' here' : ''}`);
      b.type = 'button';
      b.setAttribute('aria-label', `${label} (bookmark)`);
      b.append(el('span', 'bd-sticky-k', 'bookmark'), el('span', 'bd-sticky-l', label), el('span', 'bd-sticky-s', sub));
      b.addEventListener('click', onClick);
      return b;
    };
    if (this.vol === null || !s) {
      this.tabs.replaceChildren();
      return;
    }
    const v = volume(this.vol);
    const unread = this.chaptersOf(v.id).reduce((n, c) => n + c.entries.filter((e) => manualStore.isUnread(e.id)).length, 0);
    this.tabs.replaceChildren(
      note('to-shelf', `↥ ${text('binder.tabs.shelf')}`, text('binder.tabs.shelf-sub', { numeral: v.numeral }), () => this.toShelf(), false),
      note(
        'to-title',
        `↩ ${text('binder.tabs.title')}`,
        unread === 0 ? text('binder.tabs.contents') : unread === 1 ? text('binder.tabs.new-stamp', { count: unread }) : text('binder.tabs.new-stamps', { count: unread }),
        () => this.go(0),
        this.at === 0,
      ),
      note('to-index', `${text('binder.tabs.index')} →`, text('binder.tabs.index-sub'), () => this.go(this.book.length - 1), s.left.kind === 'index'),
    );
  }

  /** Follow a stub: to the entry's pages, in its home volume (a Volume II stub of a Daily entry opens Volume I). */
  private followStub(st: Stub) {
    this.selected.set(st.entry.id, st.layer);
    this.goToEntry(st.entry.id, st.home);
  }

  /** Turn to an entry's pages, switching volumes when they live in another. */
  private goToEntry(entryId: string, vol: VolumeId) {
    if (vol !== this.vol) {
      this.leaveSpread();
      this.enterVolume(vol);
      this.at = Math.max(0, spreadOf(this.book, entryId));
      this.render();
      this.sheet.scrollTop = 0;
      if (!reducedMotion()) this.play('bd-riffle', 420);
      return;
    }
    this.go(spreadOf(this.book, entryId));
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Leaves

  /** Running head with the folio on the outer edge and the section tag on the inner (spine) edge; no footer. */
  private frame(tag: string, folio: string, side: 'l' | 'r', body: Node[]): Node[] {
    const head = el('div', 'bd-mhead');
    const folioEl = el('span', 'bd-mh-folio', folio);
    const midEl = el('span', 'bd-mh-mid', 'Field Manual');
    const tagEl = el('span', 'bd-mh-tag', tag);
    if (side === 'l') head.append(folioEl, midEl, tagEl);
    else head.append(tagEl, midEl, folioEl);
    const holes = el('div', 'bd-holes');
    holes.innerHTML = '<i></i><i></i><i></i>';
    const main = el('div', 'bd-body');
    main.append(...body);
    return [holes, head, main];
  }

  private sec(title: string, ...body: (Node | string)[]): Node[] {
    const b = el('div', 'bd-mb');
    b.append(...body);
    return [el('div', 'bd-ms', title), b];
  }

  private leaf(l: Leaf, folio: string, side: 'l' | 'r'): Node[] {
    switch (l.kind) {
      case 'title':
        return this.titleLeaf(folio, side);
      case 'intro':
        return this.frame('INTRO(7)', folio, side, [
          ...this.sec('NAME', text('binder.intro.name')),
          ...this.sec('DESCRIPTION', text('binder.intro.description')),
          ...this.sec('', text('binder.intro.logging')),
          ...this.sec('RARITY', text('binder.intro.rarity')),
          ...this.sec('SEE ALSO', text('binder.intro.see-also')),
        ]);
      case 'contents':
        return this.contentsLeaf(folio, side);
      case 'notes':
        return this.frame('NOTES', folio, side, [el('p', 'bd-pencil bd-pencil-block', text('binder.notes.pencilled'))]);
      case 'divider':
        return this.dividerLeaf(l.chapter, folio);
      case 'chapter-list':
        return this.chapterListLeaf(l.chapter, folio, side);
      case 'sealed':
        return this.frame(`CHAPTER ${l.chapter.no}`, folio, side, [
          el('p', 'bd-blank', text('binder.sealed.heading')),
          el('p', 'bd-blank-sub', text('binder.sealed.reach', { layer: l.chapter.name })),
        ]);
      case 'plate':
        return this.plateLeaf(l.entry, folio, side);
      case 'text':
        return this.textLeaf(l.entry, folio, side);
      case 'index':
        return this.indexLeaf(l.half, folio, side);
    }
  }

  /** White-fill, black-outline "nullion" wordmark (matching the title screen) with periodic title-style homage glitches. */
  private titleWordmark(): HTMLCanvasElement {
    const { glyphs, width } = layoutWord('nullion');
    const padX = 4;
    const padY = 4;
    const w = width + padX * 2;
    const h = CELL_H + padY * 2;
    const c = el('canvas', 'bd-t-wm');
    c.width = w;
    c.height = h;
    c.style.width = `${w * 4}px`;
    c.setAttribute('role', 'img');
    c.setAttribute('aria-label', 'nullion');
    const ctx = c.getContext('2d');
    if (!ctx) return c;
    ctx.imageSmoothingEnabled = false;

    const FILL = '#ffffff';
    const OUT = WORDMARK_OUTLINE;
    const SHADOW = 'rgba(13, 11, 18, 0.28)';
    const HEX_POOL = ['0', '1', 'x', 'F', 'A', 'E', '3'] as const;

    let nextAt = performance.now() + 1400 + Math.random() * 1000;
    let until = 0;
    let kind = 0;
    let pick = 0;
    let dir = 1;
    let bandY = 0;
    let hexCh: string = '0';
    let lastDrawn = -1;

    const paint = (now: number) => {
      const glitching = !reducedMotion() && now >= nextAt && now < until;
      if (!reducedMotion() && now >= nextAt && until < nextAt) {
        until = nextAt + 220 + Math.random() * 140;
        kind = Math.floor(Math.random() * 8);
        pick = Math.floor(Math.random() * glyphs.length);
        dir = Math.random() < 0.5 ? -1 : 1;
        bandY = padY + 2 + Math.floor(Math.random() * (CELL_H - 4));
        hexCh = HEX_POOL[Math.floor(Math.random() * HEX_POOL.length)]!;
      } else if (!reducedMotion() && until >= nextAt && now >= until) {
        nextAt = now + 2000 + Math.random() * 1000;
      }
      const stateKey = glitching ? 1 : 0;
      if (stateKey === lastDrawn) return;
      lastDrawn = stateKey;

      ctx.clearRect(0, 0, w, h);
      glyphs.forEach((g, i) => {
        const isHit = glitching && i === pick;
        const gx = padX + g.x;
        const gy = padY;
        if (glitching && kind === 0) {
          // null-zero: o -> 0, l/i -> 1
          const alt = g.ch === 'o' ? '0' : g.ch === 'l' || g.ch === 'i' ? '1' : g.ch;
          const rows = GLYPHS[alt] ?? g.rows;
          const fill = alt !== g.ch ? '#ffe25a' : FILL;
          drawGlyph(ctx, rows, gx, gy, fill, OUT, SHADOW, '');
        } else if (isHit && kind === 1) {
          // bitflip: invert one letter (dark fill, white outline)
          drawGlyph(ctx, g.rows, gx, gy, OUT, FILL, SHADOW, '');
        } else if (isHit && kind === 2) {
          // heisenbug: twin ghost offset
          drawGlyph(ctx, g.rows, gx - dir, gy, 'rgba(62, 90, 154, 0.45)', 'transparent', 'transparent', '');
          drawGlyph(ctx, g.rows, gx + dir, gy, FILL, OUT, SHADOW, '');
        } else if (isHit && kind === 3) {
          // hex-corrupt: swap one letter with a hex digit
          drawGlyph(ctx, GLYPHS[hexCh] ?? g.rows, gx, gy, '#ffb000', OUT, SHADOW, '');
        } else if (glitching && kind === 4 && (i === pick || i === (pick + 1) % glyphs.length)) {
          // race: two letters jitter out of phase
          const dy = i === pick ? dir : -dir;
          drawGlyph(ctx, g.rows, gx, gy + dy, FILL, OUT, SHADOW, '');
        } else if (isHit && kind === 5) {
          // npe: letter drops out to a hollow void box
          ctx.fillStyle = OUT;
          ctx.fillRect(gx, gy + 1, CELL_W, CELL_H - 1);
          ctx.fillStyle = '#f1f0ec';
          ctx.fillRect(gx + 1, gy + 2, CELL_W - 2, CELL_H - 3);
        } else {
          drawGlyph(ctx, g.rows, gx, gy, FILL, OUT, SHADOW, '');
        }
      });

      if (glitching && kind === 6) {
        // bit-shift: 2px horizontal slice shear
        const slice = ctx.getImageData(0, bandY, w, 2);
        ctx.clearRect(0, bandY, w, 2);
        ctx.putImageData(slice, dir, bandY);
      } else if (glitching && kind === 7) {
        // scan-dropout: clear alternating rows across the picked letter
        const gx = padX + glyphs[pick]!.x;
        for (let r = 0; r < CELL_H; r += 2) ctx.clearRect(gx - 1, padY + r, CELL_W + 2, 1);
      }
    };

    paint(0);
    if (!reducedMotion()) this.live.add(() => paint(performance.now()));
    return c;
  }

  private titleLeaf(folio: string, side: 'l' | 'r'): Node[] {
    const t = el('div', 'bd-titlepage');
    const v = volume(this.vol!);
    t.append(this.titleWordmark(), el('div', 'bd-t-sub', 'Field Manual'), el('div', 'bd-t-vol', text('binder.title.volume', { numeral: v.numeral, title: volumeTitle(v.id) })));
    const n = this.chaptersOf(v.id)
      .flatMap((c) => c.entries)
      .filter((e) => manualStore.isFound(e.id)).length;
    if (n) t.append(el('div', 'bd-pencil bd-pencil-block', text('binder.title.logged-count', { count: n })));
    return this.frame('', folio, side, [t]);
  }

  private contentsLeaf(folio: string, side: 'l' | 'r'): Node[] {
    const table = el('div', 'bd-ct');
    for (const c of this.chaptersOf(this.vol!)) {
      const open = manualStore.hasReached(c.layer);
      const row = el('button', `bd-ct-row${open ? '' : ' sealed'}`);
      row.type = 'button';
      const name = el('span', 'bd-ct-name', open ? c.name : text('binder.contents.sealed', { name: c.name }));
      if (open) {
        if (c.entries.some((e) => manualStore.isUnread(e.id))) name.append(el('i', 'bd-wetdot'));
        const boxes = el('span', 'bd-boxes');
        for (const e of c.entries) boxes.append(el('i', manualStore.isFound(e.id) ? 'on' : ''));
        name.append(boxes);
        // Volume II's Daily chapters hold only stubs: their pages are in Volume I.
        if (!c.entries.length && c.stubs.length && c.stubs.every((st) => st.home !== this.vol)) name.append(el('span', 'bd-ct-see', text('binder.contents.see-volume', { numeral: volume(c.stubs[0]!.home).numeral })));
      }
      row.append(el('span', 'bd-ct-n', c.no), name, el('span', 'bd-ct-p', `${c.no}-1`));
      row.addEventListener('click', () => this.go(this.book.findIndex((s) => s.chapter === c.no)));
      table.append(row);
    }
    const idx = el('button', 'bd-ct-row');
    idx.type = 'button';
    idx.append(el('span', 'bd-ct-n', ''), el('span', 'bd-ct-name bd-it', text('binder.contents.index')), el('span', 'bd-ct-p', 'I-1'));
    idx.addEventListener('click', () => this.go(this.book.length - 1));
    table.append(idx);
    return this.frame('CONTENTS', folio, side, [table, el('div', 'bd-gloss', text('binder.contents.gloss'))]);
  }

  private dividerLeaf(c: Chapter, folio: string): Node[] {
    const open = manualStore.hasReached(c.layer);
    // Lettered Endless supplements ("5a") take their Daily neighbour's tint.
    const d = el('div', `bd-divider${open ? '' : ' sealed'} tint-${Number.parseInt(c.no, 10) % 3}`);
    d.append(el('div', 'bd-div-num', c.no), el('div', 'bd-div-name', c.name), el('div', 'bd-div-sub', open ? LAYER_ART[c.layer].blurb : text('binder.divider.sealed')));
    if (!open) d.append(el('div', 'bd-seal', 'SEALED'));
    d.append(el('div', 'bd-div-folio', folio));
    return [d];
  }

  private chapterListLeaf(c: Chapter, folio: string, side: 'l' | 'r'): Node[] {
    const list = el('div', 'bd-ct');
    c.entries.forEach((e, k) => {
      const found = manualStore.isFound(e.id);
      const row = el('button', `bd-ct-row${found ? '' : ' locked'}`);
      row.type = 'button';
      const name = el('span', 'bd-ct-name', found ? e.name : '???');
      if (manualStore.isUnread(e.id)) name.append(el('i', 'bd-wetdot'));
      row.append(el('span', 'bd-ct-n', found ? '✓' : '·'), name, el('span', 'bd-ct-p', `${c.no}-${3 + 2 * k}`));
      row.addEventListener('click', () => this.go(spreadOf(this.book, e.id)));
      list.append(row);
    });
    for (const st of c.stubs) {
      const found = manualStore.isFound(st.entry.id);
      const row = el('button', 'bd-ct-row stub');
      row.type = 'button';
      const away = st.home !== this.vol ? `, Vol. ${volume(st.home).numeral}` : '';
      const homeNo = homeChapterNo(st.entry);
      row.append(
        el('span', 'bd-ct-n', ''),
        el('span', 'bd-ct-name bd-it', found ? text('binder.contents.stub-found', { name: st.entry.name, tag: `${manTag(st.entry)}${away}` }) : text('binder.contents.stub-unfound', { chapter: `${homeNo}${away}` })),
        el('span', 'bd-ct-p', ''),
      );
      row.addEventListener('click', () => this.followStub(st));
      list.append(row);
    }
    if (!c.entries.length && !c.stubs.length) list.append(el('p', 'bd-blank-sub', text('binder.chapter.empty')));
    return this.frame(`CHAPTER ${c.no}`, folio, side, [el('div', 'bd-ms', 'IN THIS CHAPTER'), list]);
  }

  /** The entry's appearances in its home volume's layers: the figures its pages show. */
  private bookSightings(e: ManualEntry): ManualSighting[] {
    const ds = homeSightings(e);
    enforce(ds.length > 0, `binder: ${e.id} has no appearance in its home volume's layers`);
    return ds;
  }

  /** The appearance a found entry's pages show: the one picked in the figure strip, else the shallowest found. */
  private shown(e: ManualEntry): ManualSighting {
    const ds = this.bookSightings(e);
    const pick = this.selected.get(e.id);
    const found = ds.filter((s) => manualStore.hasLayer(e.id, s.layer));
    return found.find((s) => s.layer === pick) ?? found[0] ?? ds[0]!;
  }

  private plateLeaf(e: ManualEntry, folio: string, side: 'l' | 'r'): Node[] {
    const tag = manTag(e);
    const ds = this.bookSightings(e);
    if (!manualStore.isFound(e.id)) {
      const ghost = el('div', 'bd-ghost');
      ghost.append(plateCanvas(ds[0]!, 300, 220, 'silhouette', this.live));
      return this.frame('???', folio, side, [ghost]);
    }
    const s = this.shown(e);
    const letter = (i: number) => String.fromCharCode(97 + i);
    const mount = el('div', 'bd-mount');
    // A 3D room's still is 150 × 120 at most: room for it at twice its size on a spread, a little less on a phone.
    const [w, h] = !castKeyOf(s) ? [260, 170] : innerWidth > 720 ? [300, 240] : [260, 190];
    mount.append(plateCanvas(s, w, h, 'sprite', this.live));
    const cap = el('div', 'bd-figcap');
    cap.append(el('b', '', `Figure ${folio}${letter(ds.indexOf(s))}.`), ` ${text('binder.plate.caption', { name: e.name, layer: LAYER_NAME.get(s.layer) ?? s.layer })}`);
    const strip = el('div', 'bd-figrow');
    ds.forEach((x, i) => {
      const seen = manualStore.hasLayer(e.id, x.layer);
      const fig = el('button', `bd-fig${x === s ? ' sel' : ''}${seen ? '' : ' unseen'}`);
      fig.type = 'button';
      fig.disabled = !seen;
      const box = el('div', 'bd-fig-box');
      box.append(plateCanvas(x, 46, 36, seen ? 'sprite' : 'silhouette', this.live));
      fig.append(box, el('span', 'bd-fig-cap', `(${letter(i)}) ch. ${chapterNo(x.layer)}${seen ? '' : ' ?'}`));
      if (seen)
        fig.addEventListener('click', () => {
          this.selected.set(e.id, x.layer);
          this.render();
        });
      strip.append(fig);
    });
    // Rarity: pencilled under the figures, the tier word scrawled over with highlighter.
    const meta = MANUAL_RARITIES[e.rarity];
    const rate = formatRate(shownRate(e, s));
    const rar = el('div', 'bd-pencil bd-rarity');
    const perRate = (r: string) => (homeVolume(e).per === 'runs' ? text('binder.plate.rate-runs', { rate: r }) : text('binder.plate.rate-days', { rate: r }));
    // The 3D rooms' cast and props have no measured share: the tier word stands alone.
    rar.append(el('span', `bd-hl hl-${e.rarity}`, meta.label.toLowerCase()));
    if (s.topicId) rar.append(sqSep(), text('binder.plate.rate-questions'));
    else if (rate) rar.append(sqSep(), perRate(rate));
    return this.frame(tag, folio, side, [mount, cap, strip, rar]);
  }

  private hideHabPop() {
    this.habPop.hidden = true;
    this.idxPop.hidden = true;
  }

  private placePop(pop: HTMLElement, anchor: HTMLElement, gap = 8) {
    const bd = this.el.querySelector<HTMLElement>('.bd')!;
    const bdR = bd.getBoundingClientRect();
    const aR = anchor.getBoundingClientRect();
    const pR = pop.getBoundingClientRect();
    const pad = 10;
    let left = aR.left - bdR.left + aR.width / 2 - pR.width / 2;
    left = Math.max(pad, Math.min(bdR.width - pR.width - pad, left));
    let top = aR.top - bdR.top - pR.height - gap;
    if (top < pad) top = aR.bottom - bdR.top + gap;
    // Rects are screen pixels; the page may be zoomed on big screens (ui-scale.ts).
    pop.style.left = `${Math.round(toCss(left))}px`;
    pop.style.top = `${Math.round(toCss(top))}px`;
  }

  /** Tiny layer-name-only tooltip for an index bitmap square (no color square, no description). */
  private showLayerNamePop(anchor: HTMLElement, layer: LayerId) {
    this.idxPop.hidden = true;
    const pop = this.habPop;
    pop.className = 'bd-hab-pop bd-hab-pop-mini';
    pop.replaceChildren(el('span', '', LAYER_NAME.get(layer) ?? layer));
    pop.hidden = false;
    this.placePop(pop, anchor, 6);
  }

  /** Compact page snapshot popup for hovering an index listing: sprite image + description only. */
  private showIndexPreview(anchor: HTMLElement, e: ManualEntry) {
    const pop = this.idxPop;
    const s = this.shown(e);
    const thumb = el('div', 'bd-idx-thumb');
    const dummyLive = new Set<() => void>();
    thumb.append(plateCanvas(s, 140, 88, 'sprite', dummyLive));
    const desc = el('div', 'bd-idx-desc', `${e.blurb} ${e.note}`.trim());
    pop.replaceChildren(thumb, desc);
    pop.hidden = false;
    this.placePop(pop, anchor, 8);
  }

  private showHabPop(anchor: HTMLElement, layer: LayerId, detail?: string) {
    this.idxPop.hidden = true;
    const pop = this.habPop;
    pop.className = 'bd-hab-pop';
    const art = LAYER_ART[layer];
    const head = el('div', 'bd-hab-pop-head');
    const dot = el('i', 'bd-hab-pop-dot');
    dot.style.background = art.stackTheme.accent;
    head.append(dot, el('b', '', LAYER_NAME.get(layer) ?? layer));
    const nodes: Node[] = [head, el('div', 'bd-hab-pop-blurb', art.blurb)];
    if (detail) nodes.push(el('div', 'bd-hab-pop-det', detail));
    pop.replaceChildren(...nodes);
    pop.hidden = false;
    this.placePop(pop, anchor, 8);
  }

  /** HABITAT: the home volume's own strip (10 cells in Volume I, the whole stack in Volume II), and the spine mark. */
  private buildHabitat(e: ManualEntry, shown: ManualSighting): HTMLElement {
    const wrap = el('div', 'bd-hab-wrap');
    const home = homeVolume(e);
    const byLayer = new Map(e.sightings.map((x) => [x.layer, x]));
    const row = el('div', 'bd-hab');
    for (const l of home.layers) {
      const sighting = byLayer.get(l);
      const present = Boolean(sighting);
      const isCurrent = l === shown.layer;
      const seen = present && manualStore.hasLayer(e.id, l);
      const cls = `bd-hab-cell${isCurrent ? ' you' : present ? ' on' : ' off'}`;
      const cell = el('button', cls);
      cell.type = 'button';
      const accent = LAYER_ART[l].stackTheme.accent;
      cell.style.setProperty('--hb-accent', accent);
      const fullName = LAYER_NAME.get(l) ?? l;
      cell.setAttribute('aria-label', `${fullName}${isCurrent ? ' (in figure)' : present ? ' (present)' : ''}`);
      cell.append(bitmapCode(LAYER_CODE[l]));
      const open = () => this.showHabPop(cell, l, sighting?.detailNote);
      cell.addEventListener('pointerenter', open);
      cell.addEventListener('focus', open);
      cell.addEventListener('pointerleave', () => this.hideHabPop());
      cell.addEventListener('blur', () => this.hideHabPop());
      if (seen) {
        cell.addEventListener('click', () => {
          this.selected.set(e.id, l);
          this.render();
        });
      }
      row.append(cell);
    }
    wrap.append(row, this.spineMark(e));
    return wrap;
  }

  /**
   * The I · II · III spine mark: the open volume's numeral is inked, another lights when the entry appears in that
   * volume's own layers and jumps to it there (its page, or the stub of its first appearance). III stays dark until
   * the Void has a book.
   */
  private spineMark(e: ManualEntry): HTMLElement {
    const mark = el('div', 'bd-spinemark');
    const lit = volumesOf(e);
    VOLUMES.forEach((v, i) => {
      if (i) mark.append(el('span', 'bd-sm-sep', '·'));
      const here = v.id === this.vol;
      const on = lit.includes(v.id);
      const b = el('button', `bd-sm${here ? ' here' : on ? ' on' : ''}`, v.numeral);
      b.type = 'button';
      const can = on && !here && isVolumeOpen(v.id);
      b.disabled = !can;
      const vars = { numeral: v.numeral, title: volumeTitle(v.id) };
      b.setAttribute('aria-label', here ? text('binder.spinemark.here', vars) : on ? text('binder.spinemark.also', vars) : text('binder.spinemark.not', vars));
      if (can) b.addEventListener('click', () => this.jumpToVolume(e, v.id));
      mark.append(b);
    });
    return mark;
  }

  /** From the spine mark: the entry in another volume, at its pages if they live there, else at its first stub. */
  private jumpToVolume(e: ManualEntry, vol: VolumeId) {
    if (homeVolume(e).id === vol) {
      this.goToEntry(e.id, vol);
      return;
    }
    const v = volume(vol);
    const first = e.sightings.find((s) => v.owns.has(s.layer));
    enforce(first, `binder: ${e.id} lit Volume ${v.numeral} with no appearance in it`);
    this.leaveSpread();
    this.enterVolume(vol);
    const no = chapterNo(first.layer);
    // The chapter's list, where the stub is; a sealed chapter shows its divider.
    const list = this.book.findIndex((s) => s.chapter === no && s.right.kind === 'chapter-list');
    this.at = Math.max(0, list >= 0 ? list : this.book.findIndex((s) => s.chapter === no));
    this.render();
    this.sheet.scrollTop = 0;
    if (!reducedMotion()) this.play('bd-riffle', 420);
  }

  private textLeaf(e: ManualEntry, folio: string, side: 'l' | 'r'): Node[] {
    const tag = manTag(e);
    if (!manualStore.isFound(e.id)) {
      // The rumour is hand-written per entry (docs/field-manual.md); an entry without one just shows the blank page.
      return this.frame('???', folio, side, [
        el('p', 'bd-blank', text('binder.text.blank')),
        e.rumour ? el('p', 'bd-pencil bd-pencil-block', e.rumour) : null,
      ].filter((n): n is HTMLParagraphElement => n !== null));
    }
    const s = this.shown(e);
    const name = el('span');
    name.append(el('b', '', manTag(e).replace(/\(.*\)$/, '').toLowerCase()), ` — ${e.name}`);
    const body: Node[] = [...this.sec('NAME', name), ...this.sec('HABITAT', this.buildHabitat(e, s))];
    if (s.critterLayer) {
      const bh = el('span', 'bd-behav');
      for (const m of LAYER_ART[s.critterLayer].critters.motions) bh.append(el('span', '', m));
      body.push(...this.sec('BEHAVIOR', bh));
    }
    body.push(...this.sec('DESCRIPTION', e.blurb, ' ', e.note));
    if (e.bugs) body.push(...this.sec('BUGS', e.bugs));
    // Only pages this binder holds: an old one the Daily can't meet, and nobody has logged, has no page to turn to.
    const also = (e.seeAlso ?? []).map((id) => {
      const other = manualEntryById(id);
      enforce(other, `binder: ${e.id} sees also unknown entry ${id}`);
      return other;
    });
    const listed = also.filter((x) => isListed(x, (id) => manualStore.isFound(id)));
    if (listed.length) {
      const sa = el('span');
      listed.forEach((other, i) => {
        if (i) sa.append(', ');
        const a = el('button', 'bd-link', manTag(other));
        a.type = 'button';
        a.addEventListener('click', () => this.goToEntry(other.id, homeVolume(other).id));
        sa.append(a);
      });
      body.push(...this.sec('SEE ALSO', sa));
    }
    const st = manualStore.firstSeen(e.id, s.layer);
    if (st) {
      const fresh = this.freshWet.get(e.id)?.has(s.layer) ?? false;
      const stamp = el('div', `bd-stamp${fresh ? ' wet' : ''}`, st.at === null ? 'LOGGED' : stampDate(st.at));
      const key = `${e.id}|${s.layer}`;
      if (fresh && !this.thunked.has(key)) {
        this.thunked.add(key); // once per visit; later renders show it still wet but settled
        if (!reducedMotion()) stamp.classList.add('thunk');
        sound.stackCrunch(s.layer);
      }
      const foot = el('div', 'bd-sighting-foot');
      // Subtle deterministic hand-stamped jitter, bounded so neither stamp nor note ever clips off the page.
      const sx = Math.round((hash01(`${key}|sx`) - 0.5) * 24);
      const sr = (-8 + hash01(`${key}|sr`) * 5.5).toFixed(1);
      stamp.style.setProperty('--st-x', `${sx}px`);
      stamp.style.setProperty('--st-r', `${sr}deg`);
      foot.append(stamp);
      if (st.prompt) {
        const found = el('div', 'bd-pencil bd-found', text('binder.text.found-during', { prompt: st.prompt.toLowerCase() }));
        const fx = Math.round((hash01(`${key}|fx`) - 0.5) * 14);
        const fr = (-1.6 + hash01(`${key}|fr`) * 2.8).toFixed(1);
        found.style.setProperty('--fd-x', `${fx}px`);
        found.style.setProperty('--fd-r', `${fr}deg`);
        foot.append(found);
      }
      body.push(foot);
    }
    return this.frame(tag, folio, side, body);
  }

  private buildIndexEntries(): ManualEntry[] {
    const q = this.query.toLowerCase();
    return this.chaptersOf(this.vol!)
      .flatMap((c) => c.entries)
      .filter((e) => manualStore.isFound(e.id))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
      .filter((e) => !q || e.name.toLowerCase().includes(q) || manTag(e).toLowerCase().includes(q));
  }

  private buildIndexTable(mine: ManualEntry[]): HTMLElement {
    const table = el('div', 'bd-idx');
    for (const e of mine) {
      const row = el('div', 'bd-idx-row');
      row.setAttribute('role', 'button');
      row.tabIndex = 0;

      const name = el('span', 'bd-idx-name', e.name);
      const meta = MANUAL_RARITIES[e.rarity];
      const rar = el('span', 'bd-idx-rar');
      rar.append(el('span', `bd-hl hl-${e.rarity}`, meta.label.toLowerCase()));

      // Layer discovery bitmap: one tiny colored square per possible layer; found layers filled, unfound outlined.
      const bits = el('span', 'bd-idx-bits');
      for (const s of this.bookSightings(e)) {
        const found = manualStore.hasLayer(e.id, s.layer);
        const sq = el('i', `bd-idx-bit${found ? ' on' : ''}`);
        sq.style.setProperty('--hb-accent', LAYER_ART[s.layer].stackTheme.accent);
        sq.addEventListener('pointerenter', (ev) => {
          ev.stopPropagation();
          this.showLayerNamePop(sq, s.layer);
        });
        sq.addEventListener('pointerleave', (ev) => {
          ev.stopPropagation();
          this.habPop.hidden = true;
          this.showIndexPreview(row, e);
        });
        bits.append(sq);
      }

      const tag = el('span', 'bd-idx-tag', manTag(e));
      row.append(name, rar, bits, tag);

      row.addEventListener('pointerenter', () => this.showIndexPreview(row, e));
      row.addEventListener('focus', () => this.showIndexPreview(row, e));
      row.addEventListener('pointerleave', () => this.hideHabPop());
      row.addEventListener('blur', () => this.hideHabPop());
      row.addEventListener('click', () => this.go(spreadOf(this.book, e.id)));
      row.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          this.go(spreadOf(this.book, e.id));
        }
      });
      table.append(row);
    }
    return table;
  }

  /** Refresh index result tables in place so typing in search never destroys the focused <input> on mobile. */
  private refreshIndexResults() {
    this.hideHabPop();
    const entries = this.buildIndexEntries();
    const mid = Math.ceil(entries.length / 2);
    const leftBody = this.leaves[0].querySelector('.bd-body');
    const rightBody = this.leaves[1].querySelector('.bd-body');
    if (leftBody) {
      leftBody.querySelector('.bd-idx')?.replaceWith(this.buildIndexTable(entries.slice(0, mid)));
      leftBody.querySelector('.bd-blank-sub')?.remove();
      if (!entries.length) {
        const anyFound = this.chaptersOf(this.vol!).some((c) => c.entries.some((e) => manualStore.isFound(e.id)));
        leftBody.append(el('p', 'bd-blank-sub', anyFound ? text('binder.index.no-match') : text('binder.index.empty')));
      }
    }
    if (rightBody) {
      rightBody.querySelector('.bd-idx')?.replaceWith(this.buildIndexTable(entries.slice(mid)));
    }
  }

  private indexLeaf(half: 0 | 1, folio: string, side: 'l' | 'r'): Node[] {
    const entries = this.buildIndexEntries();
    const mid = Math.ceil(entries.length / 2);
    const mine = half === 0 ? entries.slice(0, mid) : entries.slice(mid);
    const body: Node[] = [];
    if (half === 0) {
      const search = el('label', 'bd-search');
      const input = el('input');
      input.type = 'search';
      input.placeholder = text('binder.index.search');
      input.value = this.query;
      input.setAttribute('aria-label', 'Search the index');
      input.addEventListener('input', () => {
        this.query = input.value.trim();
        this.refreshIndexResults();
      });
      search.append('search: ', input);
      body.push(search);
    }
    body.push(this.buildIndexTable(mine));
    if (half === 0 && !entries.length) {
      const anyFound = this.chaptersOf(this.vol!).some((c) => c.entries.some((e) => manualStore.isFound(e.id)));
      body.push(el('p', 'bd-blank-sub', anyFound ? text('binder.index.no-match') : text('binder.index.empty')));
    }
    return this.frame('INDEX', folio, side, body);
  }
}
