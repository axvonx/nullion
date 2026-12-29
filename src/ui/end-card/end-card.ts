import { BANK_LABEL, VERSION } from '#src/version';
import { look, reducedMotion } from '#src/looks';
import { text } from '#src/text';
import { enforce } from '#src/core/enforce';
import { formatCountdown, msUntilNextDay, puzzleNumber } from '#src/core/day';
import type { CategoryEntry } from '#src/core/match';
import type { LayerId } from '#src/core/layers';
import { layerAt, layerIndexAt, layersFor, rulesFor } from '#src/core/modes';
import { TIER_IDS, TIERS, type TierId } from '#src/core/tiers';
import type { Game, Round } from '#src/game/game';
import { catalogStore } from '#src/game/catalog';
import { specimenPhoto } from '#src/ui/catalog/plate';
import { catalogIconSvg } from '#src/ui/catalog-icon';
import { buildShareText, deliverShare, glyphLine, siteUrl } from '#src/game/share';
import type { StatsOutcome } from '#src/game/stats';
import { SHEET_COLUMN, answerSheet, openingTier, questionQuery, searchSheet, tierAnswers, tierCounts, type SheetGroup } from './answer-sheet';
import { prefs } from '#src/prefs';
import { searchUrl } from '#src/search';
import { elementsOf, framesLabel, refLink, replay, setLineWithStackFrames, setSqText, sqSep } from '#src/ui/dom';
import { LAYER_ART } from '#src/layers/index';
import { bankSearchQuery, bankSourcesFor } from '#src/data/bank';
import { sourcesBadge } from '#src/ui/prompt-info';
import { missedAnswerUrl, suggestQuestionUrl } from '#src/ui/issues';
import { playOnHover, tierIcon, tierIconSmall } from '#src/ui/tier-icons';
import { createLayerBadge, flyBadges, flyLabel, type BadgeFlight } from '#src/ui/layer-stack';
import { sound } from '#src/audio/sound';
import { wordmarkCanvas } from '#src/pixel/wordmark';
import { endingRooms } from './ending-rooms';
import { toCss } from '#src/pixel/ui-scale';
import { clamp01 } from '#src/math/scalar';
import { CREAM } from '#src/palette';

/** How long the card takes to fold into its "show" bar (matches the CSS). */
const FOLD_MS = 180;

/** One line of the day's record: an accepted answer, or a round that pushed nothing. */
export type RecordRow = {
  /** The prompt's question id: lets the row open its answer sheet. */
  question?: string;
  /** The prompt's text, shown in the row's centre. Rows built without a game (a test, a demo) may leave it out. */
  prompt?: string;
} & (
  | {
      kind: 'answer';
      tier: TierId;
      name: string;
      /** Frames the answer pushed (the tier's own in Daily; scaled in Endless). */
      pushed: number;
    }
  | { kind: 'miss'; miss: NonNullable<Round['miss']> }
);

/** A finished game's rows, in round order. */
export function rowsOf(g: Game): RecordRow[] {
  return g.rounds.map((r): RecordRow => {
    const at = { question: r.question.id, prompt: r.question.prompt };
    if (r.locked) return { ...at, kind: 'answer', tier: r.locked.entry.tier, name: r.locked.entry.name, pushed: r.locked.pushed };
    enforce(r.miss, `rowsOf: round ${r.question.id} has no outcome`);
    return { ...at, kind: 'miss', miss: r.miss };
  });
}

/** The share button says what it will do: native share where the device has it, else copy. */
function shareLabel(): string {
  return typeof navigator.share === 'function' ? text('end-card.share.share') : text('end-card.share.copy');
}

/** How many specimen photos the end card's Card Catalog block shows. */
const CATALOG_PHOTOS = 5;

/** The end card's markup: it sits inside the console panel and replaces the prompt when the game is done. */
export const END_CARD_HTML = `
        <div class="result" data-el="result" hidden>
          <section class="end-top" data-el="endTop" tabindex="-1" hidden><h1 class="end-say" data-el="endSay"></h1><button type="button" class="end-more" data-el="endMore" aria-label="Scroll down to your run"><svg viewBox="0 0 10 10" aria-hidden="true"><path fill="#000" d="M0 1h3v1h1v1h2V2h1V1h3v4H9v1H8v1H7v1H6v1H4V8H3V7H2V6H1V5H0z"/><path fill="${CREAM}" d="M1 2h1v1h1v1h1v1h2V4h1V3h1V2h1v2H8v1H7v1H6v1H4V6H3V5H2V4H1z"/></svg></button></section>
          <div class="eod-body" data-el="eodBody">
          <section class="eod-summary" aria-label="Your stack">
            <div class="wordmark" data-el="wordmark"><span class="wm-word" data-wm="nullion">nullion</span> <span class="wm-no" data-el="puzzleNo"></span></div>
            <div class="headline" data-el="headline"></div>
            <ol class="eod-stack" data-el="eodStack" aria-label="The stack you reached, top-down"></ol>
          </section>
          <div class="eod-h" data-el="backtraceHeading"></div>
          <div class="next-day" data-el="nextDay"></div>
          <ol class="record" data-el="record"></ol>
          <div class="result-share" data-el="share"><button type="button" class="ui-key ui-key--primary share-big" data-el="copy"></button><div class="endless-best" data-el="endlessBest" hidden></div><button type="button" class="ui-key ui-key--endless endless-go" data-el="endlessBtn" hidden></button><button type="button" class="ui-key ui-key--secondary endless-back" data-el="endlessBack" hidden></button></div>
          <div class="stats" data-el="stats" hidden></div>
          <div class="result-catalog"><button type="button" class="cc-end" data-el="catalogEndBtn"><span class="cc-end-top"><span class="cc-end-book" data-el="catalogEndBook"><span class="hud-catalog-badge" data-el="catalogEndBadge" hidden></span></span><span class="cc-end-text"><strong data-el="catalogEndTitle">Card Catalog</strong><span class="cc-end-sub" data-el="catalogEndSub"></span></span></span><span class="cc-end-photos" data-el="catalogEndPhotos" hidden></span></button></div>
          <div class="result-links" data-el="resultLinks"></div>
          <button type="button" class="ui-key ui-key--quiet eod-hide" data-el="eodHide" aria-label="Hide this card to look at the world behind it">hide ▾</button>
          <div class="build-tag" data-el="buildTag"><span class="build-wm" data-wm="nullion">nullion</span> v${VERSION} · ${BANK_LABEL}</div>
          </div>
          <button type="button" class="ui-key ui-key--primary eod-show" data-el="eodShow" hidden aria-label="Show the end-of-day card again">show ▴</button>
        </div>`;

/** What the end card reads from the HUD around it. */
export interface EndCardHost {
  game(): Game | undefined;
  /** The game clock (ms). */
  clock(): number;
  /** A visible message (a stats file that could not be read). */
  notify(message: string, kind: 'info' | 'error'): void;
  openCatalog(): void;
  /** Endless's last screen: how far the top bar is in and how dark the picture is (0 to 1), and how far the card is above its place under the bar
   *  (in pixels; null where there are no words to scroll back to), or null when it is gone. */
  ending(at: { down: number; dim: number; above: number | null } | null): void;
  /** The last screen is what lies behind the card: not another room of the run, nor its house. */
  atEnd(): boolean;
  /** Endless from the end card, or null where it isn't offered (see `EndlessHook`). */
  endless(): EndlessHook | null;
}

/**
 * Endless from the end card. The daily card offers to enter it (or resume a saved run), only once the day is done;
 * an Endless card shows the personal best and goes back to today's stack.
 */
export interface EndlessHook {
  /** An unfinished run is saved. */
  resume: boolean;
  /** The best run's depth, and whether the run just ended set it. */
  best: { depth: number; isNew: boolean } | null;
  /** Press on it; `returned` when the player is back on this card without having gone anywhere. */
  enter(returned: () => void): void;
  back(): void;
}

/** How long the Enter button's white-out takes (the button turns white, then the white fills the screen). */
const ENTER_GLOW_MS = 650;

/** Pixel pops while the Endless button is hovered: how often, and their colours (the button's greens). */
const POP_EVERY_MS = 90;
const POP_COLORS = ['#4ee08a', '#3ddc84', '#9cf0b0', '#d8ffe4'];

/**
 * Square pixels popping off the button's edges while it's hovered or focused (none under reduced motion). Each pop
 * starts on a random point of the edge and flies outward; the CSS animation fades it and it removes itself.
 */
function popPixels(btn: HTMLElement) {
  let timer = 0;
  const pop = () => {
    const w = btn.clientWidth;
    const h = btn.clientHeight;
    for (let k = 0; k < 2; k++) {
      const side = Math.floor(Math.random() * 4);
      const along = Math.random();
      const [x, y, dx, dy] =
        side === 0 ? [along * w, 0, 0, -1] : side === 1 ? [w, along * h, 1, 0] : side === 2 ? [along * w, h, 0, 1] : [0, along * h, -1, 0];
      const p = document.createElement('span');
      p.className = 'endless-pop';
      const reach = 10 + Math.random() * 14;
      const drift = (Math.random() - 0.5) * 12;
      p.style.left = `${Math.round(x - 2)}px`;
      p.style.top = `${Math.round(y - 2)}px`;
      p.style.setProperty('--dx', `${Math.round(dx * reach + (dy ? drift : 0))}px`);
      p.style.setProperty('--dy', `${Math.round(dy * reach + (dx ? drift : 0))}px`);
      p.style.setProperty('--pop', POP_COLORS[Math.floor(Math.random() * POP_COLORS.length)]!);
      p.addEventListener('animationend', () => p.remove());
      btn.append(p);
    }
  };
  const start = () => {
    if (timer || reducedMotion() || btn.classList.contains('lit')) return;
    pop();
    timer = window.setInterval(pop, POP_EVERY_MS);
  };
  const stop = () => {
    clearInterval(timer);
    timer = 0;
  };
  const onEnter = (ev: PointerEvent) => {
    if (ev.pointerType !== 'mouse') return;
    start();
  };
  btn.addEventListener('pointerenter', onEnter);
  btn.addEventListener('focus', start);
  btn.addEventListener('pointerleave', stop);
  btn.addEventListener('blur', stop);
  btn.addEventListener('click', stop);
}

/**
 * The white-out: a white box over the pressed button that grows to fill the screen. It stays until the teleport's
 * own flash (which starts white) takes over: `Hud.teleportIn` removes it.
 */
function whiteOutFrom(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const vw = Math.max(1, toCss(window.innerWidth));
  const vh = Math.max(1, toCss(window.innerHeight));
  const x = toCss(r.left);
  const y = toCss(r.top);
  const sx = Math.max(0.01, toCss(r.width) / vw);
  const sy = Math.max(0.01, toCss(r.height) / vh);
  const w = document.createElement('div');
  w.className = 'endless-whiteout';
  w.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
  document.body.append(w);
  // Next frame: expand via GPU transform only (zero layout reflows).
  requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('full')));
}

/**
 * The end-of-day card: the day's backtrace (rows, answer sheets), the share text and button, the lifetime stats,
 * the Card Catalog button and the next-puzzle countdown. Daily shows the plain backtrace; the strike modes show the
 * KERNEL PANIC headline and a capped glyph row (`ModeRules`). It owns the card's DOM; the HUD builds and shows it
 * with `show`, ticks `updateNextDay` and `reset`s it for a new game.
 */
/** The end card's `[data-el]` elements, under its `result` root. */
const CARD_ELS = [
  'backtraceHeading',
  'copy',
  'endlessBack',
  'endlessBest',
  'endlessBtn',
  'eodBody',
  'eodHide',
  'eodShow',
  'eodStack',
  'headline',
  'catalogEndBadge',
  'catalogEndBook',
  'catalogEndBtn',
  'catalogEndPhotos',
  'catalogEndSub',
  'nextDay',
  'puzzleNo',
  'record',
  'resultLinks',
  'stats',
  'endTop',
  'endSay',
  'endMore',
  'share',
  'wordmark',
] as const;

export class EndCard {
  private readonly els: Readonly<Record<(typeof CARD_ELS)[number] | 'result', HTMLElement>>;
  private shownNow = false;
  private shareText = '';
  /** Records the finished day and returns the lifetime stats; undefined when this game does not count (Endless, debug). */
  private statsSource: (() => StatsOutcome) | undefined;
  private nextDaySig = '';
  /** A daily game for the real current day (not a debug date), so the card counts down to the next one. */
  private liveDaily = false;
  private cancelFlight: (() => void) | undefined;
  private stowed = false;
  private foldTimer = 0;
  /** The console, while it is Endless's last screen. */
  private ending: HTMLElement | undefined;
  private reachedBadges: { layer: ReturnType<typeof layersFor>[number]; el: HTMLElement }[] = [];

  constructor(
    el: HTMLElement,
    private readonly host: EndCardHost,
  ) {
    this.els = { result: el, ...elementsOf(el, CARD_ELS) };
    this.els.nextDay.textContent = text('end-card.next.waiting');
    // The word "nullion" is always the title's pixel face; the puzzle number joins it in build().
    for (const w of el.querySelectorAll<HTMLElement>('[data-wm]')) w.replaceChildren(wordmarkCanvas(w.dataset.wm!, w.classList.contains('build-wm') ? 1 : 3));
    // The Card Catalog: the HUD's own book (and its unread badge), the logged count beside it, and still photos of
    // the most recently logged specimens under it.
    this.els.catalogEndBook.prepend(catalogIconSvg(32));
    this.els.catalogEndBtn.addEventListener('click', () => host.openCatalog());
    const syncCatalogBadges = () => {
      const unread = catalogStore.unreadCount();
      const found = catalogStore.foundCount();
      setSqText(this.els.catalogEndSub, found > 0 ? text('end-card.catalog.found', { found }) : text('end-card.catalog.none'));
      this.els.catalogEndBadge.textContent = String(unread);
      this.els.catalogEndBadge.hidden = unread === 0;
      this.els.catalogEndBtn.setAttribute('aria-label', unread > 0 ? `Card Catalog (${unread} new)` : 'Card Catalog');
      const recent = catalogStore.recentSightings(CATALOG_PHOTOS);
      this.els.catalogEndPhotos.replaceChildren(
        ...recent.map(({ entryId, layer }) => {
          const frame = document.createElement('span');
          frame.className = 'fm-photo';
          frame.append(specimenPhoto(entryId, layer, 44, 34));
          return frame;
        }),
      );
      this.els.catalogEndPhotos.hidden = recent.length === 0;
    };
    syncCatalogBadges();
    catalogStore.subscribe(syncCatalogBadges);
    this.els.eodHide.addEventListener('click', () => {
      const { endTop } = this.els;
      if (!this.ending || endTop.hidden) return this.stow(true);
      endTop.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' }); // what lies behind it is the page above
      endTop.focus({ preventScroll: true });
    });
    this.els.eodShow.addEventListener('click', () => this.stow(false));
    popPixels(this.els.endlessBtn);
    this.els.copy.addEventListener('click', () => {
      // Native share where it exists, the clipboard otherwise. No way to do either is an expected condition: say so.
      void deliverShare(this.shareText, navigator).then((res) => {
        if (res === 'cancelled') return;
        this.els.copy.textContent = res === 'copied' ? text('end-card.share.copied') : res === 'shared' ? text('end-card.share.shared') : text('end-card.share.failed');
        if (res === 'failed') return;
        window.setTimeout(() => {
          this.els.copy.textContent = shareLabel();
        }, 2000);
      });
    });
  }

  /** The card is folded away to its "show" bar so the world behind it can be looked at. */
  get isStowed(): boolean {
    return this.stowed;
  }

  /**
   * Hide or show the card (the reveal's hide / show, for the end card): hidden, the card folds down into a small
   * "show" bar; showing pops it back up. Reduced motion skips the fold and the pop. `quiet`: the focus stays where it is.
   */
  stow(on: boolean, quiet = false) {
    enforce(this.shownNow, 'end card: stow while the card is not shown');
    if (on === this.stowed) return;
    clearTimeout(this.foldTimer);
    const card = this.els.result;
    const settle = () => {
      card.classList.remove('folding');
      card.classList.add('stowed');
      this.els.endTop.hidden = true; // as tall as the screen, it would lie over the house and the room
      this.els.eodShow.hidden = false;
      if (!quiet) this.els.eodShow.focus({ preventScroll: true });
    };
    this.stowed = on;
    if (on) {
      this.scrolled();
      if (reducedMotion()) settle();
      else {
        card.classList.add('folding');
        this.foldTimer = window.setTimeout(settle, FOLD_MS);
      }
      return;
    }
    card.classList.remove('folding', 'stowed');
    this.els.eodShow.hidden = true;
    this.openEnding();
    if (!reducedMotion()) replay(this.els.eodBody, 'back');
    if (!quiet) (this.ending ? (this.els.endTop.hidden ? this.els.copy : this.els.endTop) : this.els.eodHide).focus({ preventScroll: true });
  }

  /** Back to the open card, at once (a new card or game). */
  private unstow() {
    clearTimeout(this.foldTimer);
    this.stowed = false;
    this.els.result.classList.remove('folding', 'stowed');
    this.els.eodShow.hidden = true;
  }

  /** The card has been built and shown for the current game. */
  get isShown(): boolean {
    return this.shownNow;
  }

  /** A new game: the card goes away, and the footer counts down only for a real daily game of today. */
  reset(g: Game, statsSource: (() => StatsOutcome) | undefined) {
    this.statsSource = statsSource;
    this.liveDaily = g.rules.persistsDaily && g.puzzle === puzzleNumber(new Date(this.host.clock()));
    this.nextDaySig = '';
    this.els.nextDay.hidden = !g.rules.persistsDaily; // an Endless run waits for no midnight: the next one starts at once
    this.els.nextDay.textContent = text('end-card.next.waiting');
    this.hide();
    this.els.copy.textContent = shareLabel();
  }

  /**
   * The card of a run that reached the bottom is a screen of its own over the finale's last picture (render/ending/): the
   * words by themselves; scrolled down, the top bar comes in and the run's card with it, over the picture dimmed.
   */
  private setEnding(on: boolean) {
    const c = this.els.result.closest<HTMLElement>('.console'), { endMore, share } = this.els;
    if (!c) return enforce(!on, 'end card: the last screen is the console, and there is none'); // the card on its own, in tests
    this.ending = on ? c : undefined;
    c.classList.toggle('is-ending', on);
    if (on) this.els.backtraceHeading.before(share);
    else this.els.record.after(share);
    this.els.endSay.textContent = on ? text('end-card.ending.message') : '';
    c.onscroll = on ? () => this.scrolled() : null;
    endMore.onclick = on
      ? () => {
          this.els.eodBody.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
          this.els.copy.focus({ preventScroll: true });
        }
      : null;
    if (on) this.openEnding();
    else {
      this.els.endTop.hidden = true;
      this.host.ending(null);
    }
  }

  /** The player is at the last screen again, from another room: at its words. */
  backToWords() {
    if (!this.ending || !this.els.endTop.hidden) return;
    if (this.stowed) return this.stow(false);
    this.openEnding(); // the card was opened over the house
    this.els.endTop.focus({ preventScroll: true });
  }

  /** Its first page is the words, where they are behind it; over another room of the run it is the card alone. */
  private openEnding() {
    const c = this.ending;
    if (!c) return;
    this.els.endTop.hidden = !this.host.atEnd();
    c.scrollTop = 0;
    this.scrolled();
  }

  private scrolled() {
    const c = this.ending;
    if (!c) return;
    const u = this.stowed || this.els.endTop.hidden ? 1 : clamp01(c.scrollTop / (Math.max(1, c.clientHeight) * 0.75));
    this.els.endMore.style.opacity = String(1 - clamp01(u * 4));
    this.els.endMore.style.pointerEvents = u > 0.2 ? 'none' : '';
    const above = this.stowed || this.els.endTop.hidden ? null : Math.max(0, this.els.endTop.offsetHeight - c.scrollTop);
    this.host.ending({ down: u, dim: this.stowed ? 0 : u * 0.74, above });
  }

  /** Put the card away (a new game, or a rail demo taking over the console). */
  hide() {
    this.cancelFlight?.();
    this.cancelFlight = undefined;
    this.els.eodStack.classList.remove('is-flying');
    this.unstow();
    this.shownNow = false;
    this.els.result.classList.remove('is-tutorial', 'is-bottom');
    this.els.result.hidden = true;
    this.els.result.closest('.console')?.classList.remove('has-result', 'has-tutorial-result');
    this.setEnding(false);
  }

  /** End of day: the result card, straight away (no replay): the day's backtrace, most recent frame first. */
  show(
    rows: RecordRow[],
    depth: number,
    puzzle: number,
    opts?: { tutorial?: boolean; bottom?: boolean; stackDepth?: number; answerSet?: import('#src/core/answers').AnswerSet; still?: boolean },
  ) {
    const tutorial = Boolean(opts?.tutorial);
    const bottom = Boolean(opts?.bottom);
    this.shownNow = true;
    this.unstow();
    this.els.result.classList.toggle('is-tutorial', tutorial);
    this.els.result.classList.toggle('is-bottom', bottom);
    this.setEnding(bottom);
    this.build(rows, depth, puzzle, opts);
    if (!tutorial) this.buildEndless(bottom);
    this.els.result.hidden = false;
    const consoleEl = this.els.result.closest('.console');
    consoleEl?.classList.add('has-result');
    consoleEl?.classList.toggle('has-tutorial-result', tutorial);
    // `still`: rendered in place (a reload of a finished game), no settle-in.
    if (!opts?.still && !bottom) replay(this.els.result, 'settle-in');
    else this.els.result.classList.remove('settle-in');
    // The last screen opens on its words: the keys scroll it from there, and Tab goes to the arrow.
    if (!tutorial) (bottom ? this.els.endTop : this.els.copy).focus({ preventScroll: true });
  }

  /**
   * The summary card's stack flies in: the RHS stack-frame counter flies into the headline at the top first,
   * followed top-down by each RHS block (`from`, where it was on screen when the day ended) with a crunch where it
   * lands. Reduced motion, or a stack that was not on screen, just shows the headline and badges. Call right after `show`.
   */
  flyStackIn(from: ReadonlyMap<LayerId, DOMRect>, reduced: boolean, depthFrom?: DOMRect, depthLabel?: string) {
    this.cancelFlight?.();
    const flights: BadgeFlight[] = [];
    for (const b of this.reachedBadges) {
      const rect = from.get(b.layer.id);
      enforce(rect, `end card: no right-hand block for ${b.layer.id} to fly from`);
      flights.push({ layer: b.layer, from: rect, to: b.el });
    }
    const ol = this.els.eodStack;
    ol.classList.add('is-flying');
    const stopLabel = depthFrom
      ? flyLabel(depthFrom, this.els.headline, depthLabel ?? this.els.headline.textContent ?? '', { reduced, delayMs: 220 })
      : () => {};
    const stopBadges = flyBadges(flights, {
      reduced,
      delayMs: 320,
      staggerMs: Math.min(110, Math.floor(1200 / Math.max(1, flights.length))),
      onLand: (l) => sound.game.stackCrunch(l.id),
      onDone: () => ol.classList.remove('is-flying'),
    });
    this.cancelFlight = () => {
      stopLabel();
      stopBadges();
      ol.classList.remove('is-flying');
    };
  }

  /**
   * The card: a summary line and a backtrace of the day, one row per round, #0 being the last answer. A row shows
   * its frame numbers and the tier's cursor icon; hovering, focusing or tapping it opens it in place (no layout
   * shift) to the tier, the answer and a larger icon. Every row's accessible name says all of it. Each row keeps
   * a trailing slot with a dropdown arrow: the prompt's answer sheet from the loaded set (see answer-sheet.ts).
   */
  private build(
    rows: RecordRow[],
    depth: number,
    puzzle: number,
    opts?: { tutorial?: boolean; bottom?: boolean; stackDepth?: number; answerSet?: import('#src/core/answers').AnswerSet },
  ) {
    const ol = this.els.record;
    const answerSet = opts?.answerSet ?? this.host.game()?.set;
    ol.replaceChildren();
    let d = 0;
    const frames = rows.map((r) => {
      const n = r.kind === 'answer' ? r.pushed : 0;
      const span = { r, from: d + 1, to: d + n, n };
      d += n;
      return span;
    });
    const inLayer: { li: HTMLElement; r: RecordRow; depth: number }[] = [];
    frames.reverse().forEach(({ r, from, to, n }, i) => {
      const li = document.createElement('li');
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'bt-row';
      // The tutorial's card has one row and it is there to show the answer, so it opens without a hover or tap.
      row.setAttribute('aria-expanded', String(Boolean(opts?.tutorial)));
      const prompt = r.prompt ?? answerSet?.questions.find((q) => q.id === r.question)?.prompt;
      const num = document.createElement('span');
      num.className = 'bt-n';
      num.textContent = `#${i}`;
      const icon = document.createElement('span');
      icon.className = 'bt-icon';
      const ic = tierIcon(r.kind === 'answer' ? r.tier : 'timeout');
      icon.append(ic);
      // The centre names the question; hovering, focusing or tapping the row swaps in what the player did with it.
      const mid = document.createElement('span');
      mid.className = 'bt-mid';
      const q = document.createElement('span');
      q.className = 'bt-q';
      q.textContent = prompt ?? '';
      const det = document.createElement('span');
      det.className = 'bt-detail';
      const span = n === 0 ? 'no frames' : n === 1 ? `frame ${from}` : `frames ${from}–${to}`;
      const more = document.createElement('span');
      more.className = 'bt-more';
      more.setAttribute('aria-hidden', 'true');
      if (r.kind === 'answer') {
        const t = TIERS[r.tier];
        const ans = document.createElement('span');
        ans.className = 'bt-ans';
        ans.textContent = r.name;
        const name = refLink(t.name, t.wiki, t.name);
        name.classList.add('bt-tier');
        name.dataset.tier = t.id;
        if (!t.wiki) name.title = text('end-card.row.womm-tooltip', { tier: t.name, frames: framesLabel(t.frames) });
        det.append(ans, sqSep(), name, sqSep(), `+${n}`, sqSep(), span);
        row.setAttribute('aria-label', `#${i}: ${prompt ? `${prompt}: ` : ''}${r.name}, ${t.name}, ${span}`);
      } else {
        row.classList.add('timeout');
        setSqText(det, r.miss === 'timeout' ? text('end-card.row.timed-out') : text('end-card.row.skipped'));
        row.setAttribute('aria-label', `#${i}: ${prompt ? `${prompt}: ` : ''}${r.miss === 'timeout' ? 'timed out' : 'skipped'}, no frames`);
      }
      // A row without a prompt text has no centre to swap: it shows its detail all the time.
      if (!prompt) row.classList.add('no-prompt');
      mid.append(q, det);
      // Tap (and click) pins a row open; hover and keyboard focus open it while they last (CSS).
      row.addEventListener('click', () => {
        const open = row.getAttribute('aria-expanded') !== 'true';
        for (const b of ol.querySelectorAll('.bt-row')) b.setAttribute('aria-expanded', 'false');
        row.setAttribute('aria-expanded', String(open));
      });
      // The icon acts out its bug while the row is hovered, focused or open.
      playOnHover(row, ic);
      row.append(num, icon, mid, more);
      // Keep the row and its overlay icon buttons in a header wrapper so `height: 100%` never stretches over an open sheet.
      const head = document.createElement('div');
      head.className = 'bt-head';
      head.append(row);
      const ref = prompt && r.question ? this.questionLink(i, prompt) : undefined;
      if (ref) head.append(ref);
      const sheetBtn = this.answerSheetFor(li, i, r, puzzle, answerSet);
      if (sheetBtn) head.append(sheetBtn.toggle);
      li.append(head);
      if (sheetBtn) li.append(sheetBtn.panel);
      ol.append(li);
      inLayer.unshift({ li, r, depth: from - 1 });
    });
    if (opts?.bottom) ol.replaceChildren(...endingRooms(inLayer));
    // The share text is emoji glyphs only (oldest first), so it pastes cleanly anywhere. Frame scores stay out of it.
    const mode = opts?.tutorial ? 'daily' : this.host.game()?.mode ?? 'daily';
    const stackDepth = opts?.stackDepth ?? depth;
    const layerName = layerAt(stackDepth, mode).name;
    const rules = rulesFor(mode);
    const glyphs = glyphLine(rows.map((r) => (r.kind === 'answer' ? r.tier : null)), rules.shareGlyphs);
    this.els.backtraceHeading.textContent = rules.backtraceHeading();
    const bottom = Boolean(opts?.bottom);
    this.els.record.setAttribute('aria-label', bottom ? `${rules.backtraceHeading()}, layer by layer` : `${rules.backtraceHeading()}, most recent first`);
    // A run ended from the menu says so instead of KERNEL PANIC.
    const aborted = !opts?.tutorial && !bottom && this.host.game()?.aborted === true;
    const headline = bottom
      ? text('end-card.headline.bottom', { layers: String(layersFor(mode).length), frames: framesLabel(depth) })
      : aborted
        ? text('end-card.headline.aborted', { frames: framesLabel(depth), layer: layerName })
        : rules.headline(framesLabel(depth), layerName);
    this.setPuzzleNo(opts?.tutorial ? 'DEMO' : rules.puzzleChip(puzzle));
    setLineWithStackFrames(
      this.els.headline,
      bottom
        ? text('end-card.summary.bottom', { frames: framesLabel(depth) })
        : aborted
          ? text('end-card.summary.aborted', { frames: framesLabel(depth) })
          : rules.cardLine(framesLabel(depth)),
    );
    this.shareText = buildShareText({
      mode,
      puzzle,
      headline,
      glyphs,
      url: siteUrl(location),
    });
    this.buildReached(stackDepth, mode);
    if (opts?.tutorial) {
      this.els.stats.hidden = true;
      this.els.stats.replaceChildren();
    } else {
      this.buildStats();
    }
    // Prefilled GitHub Issue links for missed answers and question ideas.
    const rejected = this.host.game() ? this.host.game()!.rounds.flatMap((r) => r.rejected) : [];
    const missLink = document.createElement('a');
    missLink.className = 'issue-link';
    missLink.href = missedAnswerUrl({ guesses: rejected, puzzle });
    missLink.target = '_blank';
    missLink.rel = 'noopener noreferrer';
    missLink.textContent = text('end-card.link.missed');
    const ideaLink = document.createElement('a');
    ideaLink.className = 'issue-link';
    ideaLink.href = suggestQuestionUrl();
    ideaLink.target = '_blank';
    ideaLink.rel = 'noopener noreferrer';
    ideaLink.textContent = text('end-card.link.suggest');
    this.els.resultLinks.replaceChildren(missLink, sqSep(), ideaLink);
  }

  /** The stack as it stood on the right-hand side at the end of the day: the same badges, top-down, the deepest one lit. */
  private buildReached(depth: number, mode: Parameters<typeof layerIndexAt>[1]) {
    const ol = this.els.eodStack;
    const stack = layersFor(mode ?? 'daily');
    const last = layerIndexAt(Math.max(0, depth), mode);
    this.reachedBadges = [];
    ol.replaceChildren();
    ol.style.setProperty('--eod-rows', String(Math.ceil((last + 1) / (last >= 12 ? 2 : 1))));
    ol.classList.toggle('wide', last >= 12);
    for (let i = 0; i <= last; i++) {
      const li = document.createElement('li');
      const badge = createLayerBadge(stack[i]!);
      badge.classList.add(i === last ? 'is-current' : 'is-passed');
      // The badge is a bitmap, so the link carries the layer's name in words, for hover and for screen readers.
      const link = refLink('', LAYER_ART[stack[i]!.id].wiki, stack[i]!.name);
      link.classList.add('eod-layer-link');
      link.setAttribute('aria-label', `${stack[i]!.name}: read about it on Wikipedia`);
      link.append(badge);
      li.append(link);
      if (i === last) {
        li.classList.add('is-current');
        li.style.setProperty('--ls-accent', LAYER_ART[stack[i]!.id].stackTheme.accent);
        li.style.setProperty('--ls-tint', LAYER_ART[stack[i]!.id].stackTheme.tint);
      }
      ol.append(li);
      this.reachedBadges.push({ layer: stack[i]!, el: badge });
    }
  }

  /** The Endless line under Share: enter/resume on a finished day, the best and the way back on a finished run. */
  private buildEndless(bottom = false) {
    const btn = this.els.endlessBtn as HTMLButtonElement;
    const back = this.els.endlessBack as HTMLButtonElement;
    const bestEl = this.els.endlessBest;
    btn.hidden = true;
    back.hidden = true;
    bestEl.hidden = true;
    btn.classList.remove('lit');
    btn.disabled = false;
    const g = this.host.game();
    const hook = this.host.endless();
    if (!g || !hook) return;
    // A finished day enters (or resumes) Endless; a finished run re-enters a new one or goes back to today.
    const daily = g.rules.persistsDaily;
    if (daily || g.rules.persistsRun) {
      btn.textContent = !daily ? text('end-card.endless.reenter') : hook.resume ? text('end-card.endless.resume') : text('end-card.endless.enter');
      // The label rides along for the glitch's offset copy (CSS `attr(data-text)`).
      btn.dataset.text = btn.textContent;
      btn.onclick = () => {
        // Just for fun: the button fades to white and the white grows from it to fill the screen, then the run
        // starts (straight away under reduced motion).
        btn.disabled = true;
        const returned = () => {
          btn.disabled = false;
          btn.classList.remove('lit');
          btn.focus({ preventScroll: true });
        };
        if (reducedMotion()) return hook.enter(returned);
        btn.classList.add('lit');
        window.setTimeout(() => whiteOutFrom(btn), ENTER_GLOW_MS * 0.4);
        window.setTimeout(() => hook.enter(returned), ENTER_GLOW_MS);
      };
      btn.hidden = false;
    }
    if (g.rules.persistsRun) {
      if (hook.best) {
        const frames = framesLabel(hook.best.depth);
        // On the last screen the run's frames stand above it.
        bestEl.textContent = !hook.best.isNew ? text('end-card.endless.best', { frames }) : bottom ? text('end-card.ending.new-best') : text('end-card.endless.new-best', { frames });
        bestEl.classList.toggle('is-new', hook.best.isNew);
        bestEl.hidden = false;
      }
      back.textContent = text('end-card.endless.back');
      back.onclick = () => hook.back();
      back.hidden = false;
    }
  }

  /** The chip ("#7", "ENDLESS") is set in the same pixel face as "nullion". */
  private setPuzzleNo(chip: string) {
    const el = this.els.puzzleNo;
    el.dataset.chip = chip;
    el.replaceChildren(wordmarkCanvas(chip, 3));
    this.els.wordmark.setAttribute('aria-label', `nullion ${chip}`);
  }

  /** The row's small link-out icon: a web search for what the question means in computing. */
  private questionLink(i: number, prompt: string): HTMLAnchorElement {
    const ref = document.createElement('a');
    ref.className = 'bt-ref';
    ref.href = searchUrl(questionQuery(prompt), prefs.get().searchEngine);
    ref.target = '_blank';
    ref.rel = 'noopener noreferrer';
    ref.textContent = '↗';
    ref.setAttribute('aria-label', `#${i}: what is “${prompt}”? (opens a new tab)`);
    ref.title = text('end-card.row.whats-this');
    return ref;
  }

  /**
   * The row's dropdown: an arrow button over the row's last slot that opens the prompt's other answers in place.
   * The sheet is built on first open. Needs the loaded answer set (the day is over, so showing it spoils nothing).
   */
  private answerSheetFor(
    li: HTMLElement,
    i: number,
    r: RecordRow,
    puzzle: number,
    overrideSet?: import('#src/core/answers').AnswerSet,
  ): { toggle: HTMLButtonElement; panel: HTMLElement } | undefined {
    const set = overrideSet ?? this.host.game()?.set;
    if (!set || !r.question) return undefined;
    const qid = r.question;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'bt-sheet-btn';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', `#${i}: other answers to this prompt`);
    toggle.textContent = '▾';
    const panel = document.createElement('div');
    panel.className = 'bt-sheet';
    panel.id = `bt-sheet-${i}`;
    panel.hidden = true;
    toggle.setAttribute('aria-controls', panel.id);
    let built = false;
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      if (open && !built) {
        built = true;
        const prompt = set.questions.find((q) => q.id === qid)?.prompt;
        enforce(prompt, `answer sheet: no question ${qid} in the loaded set`);
        // No heading: the sources line and the search box already say what this is.
        const others = set.entries(qid).filter((e) => r.kind !== 'answer' || e.name !== r.name);
        // Where this prompt's answers come from: on the end card only here, in the drop-down (bank/sources/<id>.json).
        const sources = bankSourcesFor(qid);
        const from: HTMLElement[] = [];
        if (sources) {
          const p = document.createElement('p');
          p.className = 'sheet-sources src-badge';
          p.setAttribute('aria-label', text('console.sources.label'));
          p.replaceChildren(...sourcesBadge(sources, true));
          from.push(p);
        }
        // The column look lists the player's own answer too, marked; the grouped look shows only the others.
        const body =
          look('answerSheet') === 'column'
            ? [this.tierColumnSheet(set.entries(qid), qid, r.kind === 'answer' ? { tier: r.tier, name: r.name } : undefined)]
            : this.sheetNodes(answerSheet(others, puzzle, qid), qid);
        panel.replaceChildren(...from, ...body);
      }
      toggle.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      li.classList.toggle('sheet-open', open);
    });
    return { toggle, panel };
  }

  private sheetNodes(groups: SheetGroup[], qid: string): HTMLElement[] {
    return groups.map((g) => {
      const box = document.createElement('section');
      box.className = 'sheet-group';
      const head = document.createElement('div');
      head.className = 'sheet-head';
      const name = refLink(TIERS[g.tier].name, TIERS[g.tier].wiki, TIERS[g.tier].name);
      name.classList.add('bt-tier');
      name.dataset.tier = g.tier;
      head.append(name, sqSep(), String(g.total));
      const list = document.createElement('ul');
      list.className = 'sheet-list';
      const fill = (entries: readonly CategoryEntry[]) => list.replaceChildren(...entries.map((e) => this.sheetItem(e, qid)));
      box.append(head, list);
      fill(g.shown);
      if (g.total > g.shown.length) {
        const more = document.createElement('button');
        more.type = 'button';
        more.className = 'ui-key ui-key--quiet sheet-more';
        more.setAttribute('aria-expanded', 'false');
        const rest = g.total - g.shown.length;
        more.textContent = `+${rest} more`;
        more.addEventListener('click', () => {
          const open = more.getAttribute('aria-expanded') !== 'true';
          more.setAttribute('aria-expanded', String(open));
          more.textContent = open ? 'show fewer' : `+${rest} more`;
          fill(open ? g.all : g.shown);
        });
        box.append(more);
      }
      return box;
    });
  }

  /**
   * The tier-column sheet (look `answerSheet: column`): a search box on top, and below it a column of the tiers'
   * cursor icons, shallow at the top and the rarest at the bottom, beside one tier's answers (the player's own
   * marked "▪ you"). Hovering or focusing a
   * tab, or tapping it on a touch screen, overlays its name in a box drawn like that tier's cursor pose. A search
   * spans every tier: hits are listed under their tiers' names, and the column counts them, dimming tiers with none.
   */
  private tierColumnSheet(entries: readonly CategoryEntry[], qid: string, own?: { tier: TierId; name: string }): HTMLElement {
    const box = document.createElement('div');
    box.className = 'ts';
    const search = document.createElement('input');
    search.type = 'search';
    search.className = 'ts-search';
    search.placeholder = text('end-card.sheet.search');
    search.setAttribute('aria-label', text('end-card.sheet.search'));
    search.autocomplete = 'off';
    search.spellcheck = false;
    const body = document.createElement('div');
    body.className = 'ts-body';
    const col = document.createElement('div');
    col.className = 'ts-col';
    col.setAttribute('role', 'tablist');
    col.setAttribute('aria-orientation', 'vertical');
    col.setAttribute('aria-label', 'Tiers');
    const pane = document.createElement('div');
    pane.className = 'ts-pane';
    pane.setAttribute('role', 'tabpanel');
    const paneHead = document.createElement('div');
    paneHead.className = 'ts-head';
    const list = document.createElement('div');
    list.className = 'ts-results';
    const empty = document.createElement('p');
    empty.className = 'ts-empty';
    pane.append(paneHead, list, empty);
    const tip = document.createElement('div');
    tip.className = 'ts-tip';
    tip.setAttribute('aria-hidden', 'true');
    tip.hidden = true;
    body.append(col, pane, tip);
    box.append(search, body);

    const counts = tierCounts(entries);
    let current = openingTier(entries, own?.tier);
    const tabs = new Map<TierId, HTMLButtonElement>();

    let tipTimer = 0;
    const showTip = (t: TierId, linger?: number) => {
      const tab = tabs.get(t)!;
      window.clearTimeout(tipTimer);
      tip.replaceChildren(tierIconSmall(t), TIERS[t].name);
      tip.dataset.tier = t;
      tip.style.top = `${tab.offsetTop + tab.offsetHeight / 2}px`;
      tip.style.left = `${tab.offsetLeft + tab.offsetWidth + 8}px`;
      tip.hidden = false;
      if (linger) tipTimer = window.setTimeout(() => (tip.hidden = true), linger);
    };
    const hideTip = () => {
      window.clearTimeout(tipTimer);
      tip.hidden = true;
    };

    const render = () => {
      const q = search.value.trim();
      const hits = q ? searchSheet(entries, q) : undefined;
      const hitCounts = hits ? tierCounts(hits.map((h) => h.entry)) : undefined;
      box.classList.toggle('is-searching', !!hits);
      for (const [t, tab] of tabs) {
        const n = (hitCounts ?? counts).get(t)!;
        tab.setAttribute('aria-selected', String(!hits && t === current));
        tab.tabIndex = t === current ? 0 : -1;
        tab.classList.toggle('is-empty', n === 0);
        tab.querySelector('.ts-n')!.textContent = String(n);
        tab.setAttribute('aria-label', `${TIERS[t].name}: ${n} ${hits ? 'matching answer' : 'answer'}${n === 1 ? '' : 's'}`);
      }
      if (hits) {
        paneHead.replaceChildren(`${hits.length} match${hits.length === 1 ? '' : 'es'}`);
        // Hits under their tiers' names, deepest first (searchSheet's order), like the column beside them.
        const groups: HTMLElement[] = [];
        for (const t of [...SHEET_COLUMN].reverse()) {
          const mine = hits.filter((h) => h.entry.tier === t);
          if (!mine.length) continue;
          const sec = document.createElement('section');
          sec.className = 'ts-group';
          const h = document.createElement('div');
          h.className = 'ts-group-head';
          const name = document.createElement('span');
          name.className = 'bt-tier';
          name.dataset.tier = t;
          name.textContent = TIERS[t].name;
          h.append(tierIconSmall(t), name, sqSep(), String(mine.length));
          const ul = document.createElement('ul');
          ul.className = 'sheet-list ts-list';
          ul.append(...mine.map((x) => this.sheetItem(x.entry, qid, x.via, x.entry.name === own?.name)));
          sec.append(h, ul);
          groups.push(sec);
        }
        list.replaceChildren(...groups);
        empty.textContent = text('end-card.sheet.no-match', { query: q });
        empty.hidden = hits.length > 0;
        return;
      }
      if (!current) {
        paneHead.replaceChildren();
        list.replaceChildren();
        empty.textContent = text('end-card.sheet.empty-tier');
        empty.hidden = false;
        return;
      }
      const name = document.createElement('span');
      name.className = 'bt-tier';
      name.dataset.tier = current;
      name.textContent = TIERS[current].name;
      paneHead.replaceChildren(tierIconSmall(current), name, sqSep(), String(counts.get(current)));
      const answers = tierAnswers(entries, current);
      const ul = document.createElement('ul');
      ul.className = 'sheet-list ts-list';
      ul.append(...answers.map((e) => this.sheetItem(e, qid, undefined, e.name === own?.name)));
      list.replaceChildren(ul);
      empty.textContent = text('end-card.sheet.empty-tier');
      empty.hidden = answers.length > 0;
    };

    const pick = (t: TierId) => {
      current = t;
      // A tab is a way out of a search: picking one shows that tier whole.
      search.value = '';
      render();
    };

    for (const t of SHEET_COLUMN) {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'ts-tab';
      tab.dataset.tier = t;
      tab.setAttribute('role', 'tab');
      const n = document.createElement('span');
      n.className = 'ts-n';
      const ic = tierIcon(t);
      playOnHover(tab, ic);
      tab.append(ic, n);
      tab.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && showTip(t));
      tab.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && hideTip());
      tab.addEventListener('focus', () => tab.matches(':focus-visible') && showTip(t));
      tab.addEventListener('blur', hideTip);
      // Touch has no hover: a tap names the tier for a moment as it opens it.
      tab.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && showTip(t, 1400));
      tab.addEventListener('click', () => pick(t));
      tab.addEventListener('keydown', (e) => {
        const step = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = SHEET_COLUMN[(SHEET_COLUMN.indexOf(t) + step + SHEET_COLUMN.length) % SHEET_COLUMN.length]!;
        pick(next);
        tabs.get(next)!.focus();
      });
      tabs.set(t, tab);
      col.append(tab);
    }
    search.addEventListener('input', render);
    search.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && search.value) {
        e.stopPropagation();
        search.value = '';
        render();
      }
    });
    render();
    return box;
  }

  private sheetItem(e: CategoryEntry, qid: string, via?: string, mine = false): HTMLElement {
    const li = document.createElement('li');
    // Each answer is a web search for its bank/search query ("spinlock" -> "spinlock busy waiting ..."), in a new tab.
    const a = document.createElement('a');
    a.className = 'sheet-a';
    const query = bankSearchQuery(qid, e.name);
    a.href = searchUrl(query, prefs.get().searchEngine);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = e.name;
    a.title = `${e.note ? `${e.note}\n` : ''}Search: ${query}`;
    li.append(a);
    if (mine) {
      // The player's own answer: underlined, then ▪ you.
      a.classList.add('is-own');
      const you = document.createElement('span');
      you.className = 'sheet-you';
      you.append(sqSep(), text('end-card.sheet.you'));
      li.append(you);
    }
    if (via) {
      // Found by an alias or other spelling: say which, so the hit makes sense.
      const v = document.createElement('span');
      v.className = 'sheet-note';
      v.textContent = ` (${via})`;
      li.append(v);
    }
    if (e.note && TIERS[e.tier].pick) {
      const note = document.createElement('span');
      note.className = 'sheet-note';
      note.textContent = ` — ${e.note}`;
      li.append(note);
    }
    return li;
  }

  /** "Your stats" on the end card. Hidden when this game doesn't count or storage is unavailable. */
  private buildStats() {
    const box = this.els.stats;
    const out = this.statsSource?.();
    if (!out || out.kind === 'none') {
      box.hidden = true;
      box.replaceChildren();
      return;
    }
    const { stats } = out;
    const head = document.createElement('h3');
    head.className = 'stats-head';
    head.textContent = text('end-card.stats.heading');
    // Two blocks, each in its own box: the numbers across all days, then every answer by tier (untitled: the icons and names say it).
    const totals = document.createElement('section');
    totals.className = 'stats-block';
    totals.setAttribute('aria-label', 'Totals across all days');
    const grid = document.createElement('dl');
    grid.className = 'stats-grid';
    const cell = (label: string, value: string) => {
      const d = document.createElement('div');
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = value;
      d.append(dd, dt);
      grid.append(d);
    };
    cell(text('end-card.stats.played'), String(stats.played));
    cell(text('end-card.stats.streak'), String(stats.streak));
    cell(text('end-card.stats.best-streak'), String(stats.bestStreak));
    cell(text('end-card.stats.avg-frames'), String(stats.avgDepth));
    cell(text('end-card.stats.best-frames'), String(stats.bestDepth));
    totals.append(grid);
    const tiers = document.createElement('section');
    tiers.className = 'stats-block';
    const dist = document.createElement('ul');
    dist.className = 'stats-dist';
    dist.setAttribute('aria-label', 'Every answer you have given, by tier');
    const max = Math.max(1, ...TIER_IDS.map((id) => stats.tiers[id]));
    for (const id of TIER_IDS) {
      const li = document.createElement('li');
      li.className = `tier-${id}`;
      const name = refLink(TIERS[id].name, TIERS[id].wiki, TIERS[id].name);
      name.classList.add('sd-name');
      const bar = document.createElement('span');
      bar.className = 'sd-bar';
      const fill = document.createElement('i');
      fill.style.width = `${(stats.tiers[id] / max) * 100}%`;
      bar.append(fill);
      const n = document.createElement('span');
      n.className = 'sd-n';
      n.textContent = String(stats.tiers[id]);
      li.append(tierIconSmall(id), name, bar, n);
      dist.append(li);
    }
    tiers.append(dist);
    box.replaceChildren(head, totals, tiers);
    if (out.reset !== undefined) {
      const warn = document.createElement('p');
      warn.className = 'stats-warn';
      warn.textContent = text('notices.stats.reset', { reason: out.reset });
      box.append(warn);
      this.host.notify(warn.textContent, 'error');
    }
    box.hidden = false;
  }

  /** The end card's footer: a live countdown to the next puzzle, then a reload prompt once local midnight passes. */
  updateNextDay(wall: number) {
    if (!this.liveDaily) return;
    const el = this.els.nextDay;
    const now = new Date(wall);
    if (puzzleNumber(now) !== this.host.game()!.puzzle) {
      if (this.nextDaySig === 'new') return;
      this.nextDaySig = 'new';
      const raw = text('end-card.next.reload');
      const parts = raw.split(/ ?\u25AA ?/);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ui-key ui-key--secondary next-day-reload';
      b.textContent = parts.length > 1 ? parts.slice(1).join(' ') : raw;
      b.addEventListener('click', () => location.reload());
      if (parts.length > 1 && parts[0]) el.replaceChildren(parts[0], sqSep(), b);
      else el.replaceChildren(b);
      return;
    }
    const txt = text('end-card.next.countdown', { countdown: formatCountdown(msUntilNextDay(now)) });
    if (txt === this.nextDaySig) return;
    this.nextDaySig = txt;
    el.textContent = txt;
  }
}
