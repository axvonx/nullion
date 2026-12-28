import { NEUTRAL_QUIPS } from '../game/quip-engine';
import { enforce } from '../core/enforce';
import { layerAt, layerIndexAt, layersFor } from '../core/modes';
import { TIERS, type TierId } from '../core/tiers';
import type { Game, Round } from '../game/game';
import { manualStore } from '../game/manual';
import { sound } from '../audio/sound';
import { look, reducedMotion } from '../looks';
import { prefs } from '../prefs';
import { searchUrl } from '../search';
import { bankSearchQuery } from '../data/bank';
import { text } from '../text';
import type { Scene } from '../render/scene';
import { $, framesLabel, renderGlitchLine, replay, setText, sqSep } from './dom';
import type { LayerStack } from './layer-stack';
import { lineLayout, revealLayout, type LineLayout } from './reveal-layout';
import { RevealLine, SHADE } from './reveal-line';
import { tierIconSmall } from './tier-icons';
import { playTierName } from './tier-name-fx';
import { toCss, uiZoom } from './ui-scale';

/** The answer's name as a web search in a new tab: plain text until hovered (`.wiki-ref`). */
function searchLink(name: string, query: string): HTMLAnchorElement {
  const a = document.createElement('a');
  a.className = 'wiki-ref rv-search';
  a.href = searchUrl(query, prefs.get().searchEngine);
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = name;
  a.title = `Search: ${query}`;
  return a;
}

/** Demos only: how long the rail lets a reveal sit before pressing "Unwind further" for you. Play waits for the player. */
export const REVEAL_MS = 2400;
const REVEAL_FADE_MS = 200;
/** The reveal's hide button appears this long after the reveal is drawn: after its 260 ms pop-in has finished. */
const REVEAL_SETTLE_MS = 700;

/**
 * Each tier's plain line, for reveals the quip engine doesn't voice (the walkthrough, demos). The same pool the engine's
 * neutral lines come from (writing/quips.md, `quips.neutral.*`), so play and the walkthrough read alike.
 */
export const TIER_QUIPS: Record<TierId, readonly string[]> = NEUTRAL_QUIPS;

const PIPS_LIT: Record<TierId, number> = {
  'off-by-one': 1,
  womm: 1,
  npe: 2,
  leak: 3,
  race: 5,
  heisenbug: 6,
  bitflip: 7,
};

/** The depth gauge's rungs, shallow to deep (Works on my machine is a side notch beside the first). */
const GAUGE_RUNGS: readonly TierId[] = ['off-by-one', 'npe', 'leak', 'race', 'heisenbug', 'bitflip'];

/**
 * The reveal's markup: the tier name above the cursor and the details below it. The console's two reveal buttons
 * (`rvNext`, `rvShow`) live in the console form, where they take the entry box's place; the controller wires them.
 */
export const REVEAL_HTML = `
      <div class="reveal" data-el="reveal" hidden role="status" aria-live="polite">
        <div class="rv-gauge" data-el="rvGauge" aria-hidden="true" hidden></div>
        <div class="rv-name" data-el="rvName"></div><div class="rv-name-fx" data-el="rvNameFx" aria-hidden="true"></div>
        <div class="rv-body"><div class="rv-pips" data-el="rvPips" aria-hidden="true"></div><div class="rv-answer" data-el="rvAnswer"></div><div class="rv-line" data-el="rvLine"></div><button type="button" class="ui-key ui-key--quiet rv-hide" data-el="rvHide" hidden aria-label="Hide the reveal to look around and collect props">hide ▾</button></div>
      </div>`;

/** What the reveal reads from the HUD around it. */
export interface RevealHost {
  scene(): Scene | undefined;
  game(): Game | undefined;
  /** The layer stack, whose newest layer explains itself once the reveal is out of the way. */
  layerStack: LayerStack;
  /** A rail demo or scroll mode: there is no descent, so no layer has been reached. */
  isDemo(): boolean;
  isScrollMode(): boolean;
  /** The game clock (ms). */
  clock(): number;
  /** False while a modal or the Field Manual is open above the reveal, so reveal never steals focus behind it. */
  canFocus?: () => boolean;
  /** Optional reveal line override for a round (returns undefined to fall back to the default tier pool). */
  quipProvider?: (round: number, r: Round, kind: TierId | 'timeout') => string | undefined;
}

/**
 * The tier reveal: after a dive lands, the rarity front and centre near the cursor over a soft dim, the console's
 * entry box turned into "Unwind further", and the line (reveal-line.ts) hung from the day's scores down to the name.
 * It owns the reveal's DOM and the console's two reveal buttons, and drives the scene's vignette and hold.
 * The HUD opens it (`showRound`, `showTier`, `showTimeout`), ticks `update(now)` and calls `reset` for a new game.
 */
export class Reveal {
  private readonly el: HTMLElement;
  private readonly name: HTMLElement;
  private readonly answer: HTMLElement;
  private readonly line: HTMLElement;
  private readonly pips: HTMLElement;
  private readonly gauge: HTMLElement;
  private readonly hang = new RevealLine();
  private readonly hideBtn: HTMLElement;
  private readonly showBtn: HTMLElement;
  private readonly nextBtn: HTMLElement;

  private open = false;
  private fadeTimer = 0;
  private cancelGlitch: (() => void) | undefined;
  /** Puts the tier name back to plain text and clears its effect's particles. */
  private cancelNameFx: (() => void) | undefined;
  private readonly nameFx: HTMLElement;
  private quipTurn = 0;
  /** The round whose reveal has been shown (play mode). */
  private shown = -1;
  /** The reveal is folded away (play only) so the world under it can be seen and its props collected. */
  private stowed = false;
  /** When the open reveal was first drawn (update's clock), so its hide button waits for it to settle. */
  private shownAt: number | undefined;
  /** What "Unwind further" does besides closing: the rail's demos set it; in play it advances the game. */
  private onUnwind: ((now: number) => void) | undefined;
  /** The deepest layer whose arrival has been told (its Field Manual drawer unsealed). */
  private reachedIdx = 0;
  /** The open reveal's dive came into a layer the run had not reached before. */
  private newLayer = false;
  /** What the open reveal's line shows; undefined on a time-out, which has none. */
  private lineOf: { tier: TierId; framesOf: (t: TierId) => number } | undefined;

  constructor(
    private readonly root: HTMLElement,
    private readonly host: RevealHost,
  ) {
    const q = <T extends HTMLElement>(name: string) => $<T>(root, `[data-el="${name}"]`);
    this.el = q('reveal');
    this.name = q('rvName');
    this.nameFx = q('rvNameFx');
    this.answer = q('rvAnswer');
    this.line = q('rvLine');
    this.pips = q('rvPips');
    this.gauge = q('rvGauge');
    this.el.prepend(this.hang.el);
    this.hideBtn = q('rvHide');
    this.showBtn = q('rvShow');
    this.nextBtn = q('rvNext');
    // "Unwind further": close the reveal and move the game on (the next prompt, or the end-of-day card).
    this.nextBtn.addEventListener('click', () => this.unwind(host.clock()));
    this.hideBtn.addEventListener('click', () => this.stow(true));
    this.showBtn.addEventListener('click', () => this.stow(false));
    // The console and the scores move with the window (a phone's keyboard, a turned phone): the line hangs between them.
    window.addEventListener('resize', () => {
      // A frame later: the page's zoom and the keyboard's height listen to the same event.
      requestAnimationFrame(() => {
        if (this.open && !this.stowed) this.relayLine();
      });
    });
  }

  get isOpen(): boolean {
    return this.open;
  }

  /** The reveal is folded away (play only). */
  get isStowed(): boolean {
    return this.stowed;
  }

  /** The last round whose reveal was opened, -1 for none. */
  get shownRound(): number {
    return this.shown;
  }

  /** Open the reveal of a round that has landed: its tier, or the lower-key time-out one. Marks the round shown. */
  showRound(round: number, r: Round) {
    this.shown = round;
    const lk = r.locked;
    if (lk) {
      // Always step quipProvider so run telemetry stays in sync even when the bank entry has its own note.
      const dynamic = this.host.quipProvider?.(round, r, lk.entry.tier);
      // A bank note is a pick's story: only a pick tier shows it. A note left on an answer whose tier has since moved
      // falls back to the dynamic quip.
      const custom = (TIERS[lk.entry.tier].pick ? lk.entry.note : undefined) ?? dynamic;
      this.showTier(lk.entry.tier, lk.entry.name, lk.pushed, custom, false, bankSearchQuery(r.question.id, lk.entry.name));
    } else {
      this.showTimeout(this.host.quipProvider?.(round, r, 'timeout'));
    }
  }

  /**
   * Full-screen reveal of an accepted answer's tier. Call when the dive lands. With `search` (the answer's
   * bank/search query) the name is a web search link, like the end card's answer sheet.
   */
  showTier(tier: TierId, name: string, frames: number, note?: string, glitchForce = false, search?: string) {
    this.stopNameFx();
    const t = TIERS[tier];
    const quips = TIER_QUIPS[tier];
    const line = note ?? quips[this.quipTurn++ % quips.length]!;
    setText(this.name, t.name);
    this.name.dataset.text = t.name;
    const framesEl = document.createElement('span');
    framesEl.className = 'rv-frames';
    framesEl.dataset.el = 'rvFrames';
    framesEl.textContent = `+${framesLabel(frames)}`;
    this.answer.replaceChildren(search === undefined ? name : searchLink(name, search), sqSep(), framesEl);
    this.cancelGlitch?.();
    this.cancelGlitch = renderGlitchLine(this.line, line, { force: glitchForce, reduced: reducedMotion() });
    this.openFor(tier);
    this.cancelNameFx = playTierName(this.name, this.nameFx, tier, reducedMotion(), (b) => sound.playNameBeat(b));
  }

  /** The watchdog's lower-key reveal: smaller, no icon pose or rarity, just that the round pushed nothing. */
  showTimeout(overrideLine?: string) {
    this.stopNameFx();
    this.cancelGlitch?.();
    this.cancelGlitch = undefined;
    setText(this.name, text('reveal.timeout.title'));
    delete this.name.dataset.text;
    setText(this.answer, '');
    const bz = this.host.game()?.current()?.buzzer;
    setText(
      this.line,
      bz && !bz.accepted ? text('reveal.timeout.rejected', { guess: bz.guess }) : (overrideLine ?? text('reveal.timeout.line')),
    );
    this.openFor('timeout');
  }

  /**
   * The rail's demo: show a reveal, then press "Unwind further" for the demo after `autoMs`; `then` runs on that press.
   * Pass `autoMs = 0` to keep the reveal open until the user or caller advances it.
   */
  demo(
    tier: TierId,
    name: string,
    frames: number,
    autoMs: number,
    then?: () => void,
    opts?: { note?: string; glitchForce?: boolean },
  ) {
    this.onUnwind = () => {
      this.onUnwind = undefined;
      then?.();
    };
    this.showTier(tier, name, frames, opts?.note, opts?.glitchForce ?? false);
    if (autoMs > 0) this.fadeTimer = window.setTimeout(() => this.unwind(this.host.clock()), autoMs);
  }

  /** Override the console's primary reveal button text (e.g. "Next ▾" during the interactive tutorial). */
  setNextLabel(label: string) {
    setText(this.nextBtn, label);
  }

  /** Close any open reveal immediately without advancing the game (used by the interactive tutorial). */
  close(unstickZLayers = true) {
    this.onUnwind = undefined;
    this.hide(unstickZLayers);
  }

  /** A new game: close any reveal, forget the shown round and any demo, and count the layers down to its depth as reached. */
  reset(g: Game) {
    this.shown = -1;
    this.onUnwind = undefined;
    this.setNextLabel(`${text('console.next')} ▾`);
    this.hide();
    this.reachedIdx = layerIndexAt(g.depth, g.mode);
  }

  /** Once the open reveal has settled (its pop-in is done), offer the hide button. Play only, never demos. */
  update(now: number) {
    if (!this.open || this.host.isDemo() || !this.hideBtn.hidden || this.stowed) return;
    if (this.shownAt === undefined) {
      this.shownAt = now;
      return;
    }
    if (now - this.shownAt >= REVEAL_SETTLE_MS) this.hideBtn.hidden = false;
  }

  /** "Unwind further": close the reveal, let the stack's new layer explain itself, then move on. */
  unwind(now: number) {
    if (!this.open) return;
    const g = this.host.game();
    const isLastRound = Boolean(g?.endsAfterThisRound);
    if (this.newLayer && !isLastRound) this.host.layerStack.tipNewest();
    sound.stopReactions();
    sound.unwind(layerAt(this.host.scene()?.displayDepth ?? 0, g?.mode).id);
    if (!isLastRound) this.host.scene()?.arrive();
    this.hide(!isLastRound);
    if (this.onUnwind) this.onUnwind(now);
    else g?.advance(now);
  }

  private openFor(kind: TierId | 'timeout') {
    const el = this.el;
    this.renderPips(kind);
    // The tier's name sits just above the cursor's bracket mark and the details just below it, so the mascot,
    // mid-reaction, is framed between them; sizes step down where they'd meet the header chips or the console.
    // The maths is pure and unit-tested (reveal-layout.ts).
    const scene = this.host.scene();
    if (scene) {
      const lay = revealLayout(
        toCss(window.innerWidth),
        toCss(window.innerHeight),
        scene.markCss(),
        { name: this.name.textContent ?? '', answer: this.answer.textContent ?? '', line: this.line.textContent ?? '', lowKey: kind === 'timeout' },
        scene.uiReserveRightCss > 0,
      );
      const st = el.style;
      // The cursor's bracket is cut out of the reveal, so the name's effects (Memory leak's drops, Null pointer's
      // falling letters, thrown chips) pass behind the cursor instead of over it.
      const m = scene.markCss();
      st.setProperty('--mark-x', `${Math.round(m.left)}px`);
      st.setProperty('--mark-y', `${Math.round(m.top)}px`);
      st.setProperty('--mark-w', `${Math.round(m.right - m.left)}px`);
      st.setProperty('--mark-h', `${Math.round(m.bottom - m.top)}px`);
      st.setProperty('--name-bottom', `${Math.round(toCss(window.innerHeight) - lay.name.bottom)}px`);
      st.setProperty('--body-top', `${Math.round(lay.body.top)}px`);
      st.setProperty('--name-px', `${lay.namePx}px`);
      st.setProperty('--answer-px', `${lay.answerPx}px`);
      st.setProperty('--line-px', `${lay.linePx}px`);
    }
    el.dataset.tier = kind;
    el.classList.toggle('low-key', kind === 'timeout');
    el.classList.remove('out', 'stowed', 'back');
    el.hidden = false;
    replay(el, 'in');
    this.stowed = false;
    this.shownAt = undefined;
    this.hideBtn.hidden = true;
    this.showBtn.hidden = true;
    this.root.classList.remove('reveal-stowed');
    scene?.setHold(true);
    this.open = true;
    clearTimeout(this.fadeTimer);
    // The console's entry box becomes the "Unwind further" button. Enter or Space presses it; it never closes by
    // itself in play. Clear any paused `.morph` animation so its 0% clip-path can never hide the CTA.
    this.root.querySelector('.console')?.classList.remove('morph');
    this.root.classList.add('unwinding');
    if (this.host.canFocus?.() ?? true) this.nextBtn.focus({ preventScroll: true });
    this.noteReached(kind);
    this.lineOf = kind === 'timeout' || look('rarity') !== 'line' ? undefined : { tier: kind, framesOf: this.framesHere() };
    if (this.lineOf) this.hang.show(this.lineOf.tier, this.linePlace(this.lineOf.tier), this.lineOf.framesOf, reducedMotion());
    else this.hang.clear();
    // The dark core covers everything down to the hide button. Bit Flip's inverted screen turns that core white, so
    // the reveal carries the same span as its own backing (--content-*, CSS px).
    const span = this.contentSpan();
    this.el.style.setProperty('--content-top', `${Math.round(toCss(span.top))}px`);
    this.el.style.setProperty('--content-h', `${Math.round(toCss(span.bottom - span.top))}px`);
    scene?.setVignette(true, this.dark());
  }

  /**
   * The reveal's content, name top to hide button bottom, in screen px: the vignette's dark core stretches to cover
   * it. Layout offsets, not bounding rects, so the pop-in's scale doesn't shrink it.
   */
  private contentSpan(): { top: number; bottom: number } {
    const body = this.hideBtn.parentElement;
    enforce(body, 'reveal: the hide button has no body');
    const z = uiZoom();
    return { top: this.name.offsetTop * z, bottom: (body.offsetTop + body.offsetHeight) * z };
  }

  /** What each tier would have pushed from where this round's dive began (Endless scales them with depth). */
  private framesHere(): (t: TierId) => number {
    const g = this.host.game();
    const pushed = g?.current()?.locked?.pushed;
    if (!g || pushed === undefined || this.host.isDemo()) return (t) => TIERS[t].frames;
    const from = g.depth - pushed;
    return (t) => g.rules.framesFor(t, from);
  }

  /** Hang the line between the day's scores, the name, the details and the console, wherever those are now. */
  private relayLine() {
    if (!this.lineOf) return;
    this.hang.relay(this.linePlace(this.lineOf.tier));
    if (!this.stowed) this.host.scene()?.setVignette(true, this.dark());
  }

  private linePlace(tier: TierId): LineLayout {
    const at = (sel: string) => $(this.root, sel).getBoundingClientRect();
    const { top } = this.contentSpan();
    const from = Math.max(0, toCss(at('.bar-mid').bottom) + 6);
    // Endless's history lies under the hearts on a phone: the rope passes it, the names start below.
    const rowsTop = Math.max(from, toCss(at('[data-el="slots"]').bottom) + 6);
    return lineLayout(tier, from, toCss(top), rowsTop);
  }

  /** What the scene darkens for the reveal: the core behind its words, and the dither behind the line's names (screen px). */
  private dark() {
    const own = this.el.getBoundingClientRect();
    const mid = own.left + own.width / 2;
    const z = uiZoom();
    const shades = this.hang.shades().map((s) => ({ left: mid + s.left * z, right: mid + s.right * z, top: s.top * z, bottom: s.bottom * z, feather: s.feather * z, strength: s.strength }));
    // The frame count stands on nothing: over a bright room it needs the dither too.
    const n = this.host.layerStack.depthRect();
    if (n.width > 0) shades.push({ left: n.left + 6 * z, right: n.right - 6 * z, top: n.top + 6 * z, bottom: n.bottom - 6 * z, feather: 36 * z, strength: SHADE });
    return { span: this.contentSpan(), shades };
  }

  /** The dive that just landed passed these layers for the first time: their Field Manual drawers unseal. */
  private noteReached(kind: TierId | 'timeout') {
    this.newLayer = false;
    const g = this.host.game();
    if (kind === 'timeout' || !g || this.host.isDemo() || this.host.isScrollMode()) return;
    const idx = layerIndexAt(g.depth, g.mode);
    if (idx <= this.reachedIdx) return;
    for (const l of layersFor(g.mode).slice(this.reachedIdx + 1, idx + 1)) manualStore.noteReached(l.id);
    this.reachedIdx = idx;
    this.newLayer = true;
  }

  private stopNameFx() {
    this.cancelNameFx?.();
    this.cancelNameFx = undefined;
  }

  /** Tiny 7-pip pixel rarity ladder on the reveal (hidden on timeout; distinct orange glitch pip for WOMM). */
  private renderPips(kind: TierId | 'timeout') {
    const wrap = this.pips;
    wrap.replaceChildren();
    if (kind === 'timeout') {
      wrap.hidden = true;
      return;
    }
    if (look('rarity') === 'line') {
      wrap.hidden = true;
      this.gauge.hidden = true;
      return;
    }
    if (look('rarity') === 'gauge') {
      wrap.hidden = true;
      this.renderGauge(kind);
      return;
    }
    this.gauge.hidden = true;
    const lit = PIPS_LIT[kind];
    wrap.hidden = false;
    // The tier's rarity icon sits left of the ladder: the hand-drawn 16 px cut, in scale with the pips (it doesn't animate).
    const icon = tierIconSmall(kind);
    icon.classList.add('rv-icon');
    wrap.append(icon);
    wrap.classList.toggle('is-womm', kind === 'womm');
    for (let i = 0; i < 7; i++) {
      const pip = document.createElement('i');
      pip.className = i < lit ? 'rv-pip on' : 'rv-pip';
      wrap.append(pip);
    }
  }

  /**
   * Draft (look `rarity: gauge`): a depth gauge at the screen's left edge, the RHS layer stack's mirror. The six
   * scoring rungs run shallow (top) to deep (bottom), each its tier's icon; Works on my machine is a side notch beside
   * Off-by-one, a sidestep worth the same frame. A bracket drops from above to the answer's rung, falling further the
   * rarer it is, and that rung lights. The end words are placeholder copy: if kept, they move to writing/.
   */
  private renderGauge(kind: TierId) {
    const g = this.gauge;
    g.replaceChildren();
    const rail = document.createElement('div');
    rail.className = 'rg-rail';
    const at = kind === 'womm' ? 0 : GAUGE_RUNGS.indexOf(kind);
    enforce(at >= 0, `renderGauge: tier '${kind}' has no rung`);
    const notch = (id: TierId, i: number, side: boolean) => {
      const n = document.createElement('div');
      n.className = `rg-notch${side ? ' side' : ''}${id === kind ? ' hit' : ''}`;
      n.style.setProperty('--i', String(i));
      n.dataset.tier = id;
      n.append(tierIconSmall(id, 2));
      rail.append(n);
    };
    GAUGE_RUNGS.forEach((id, i) => notch(id, i, false));
    notch('womm', 0, true);
    const mark = document.createElement('i');
    mark.className = `rg-mark${kind === 'womm' ? ' side' : ''}`;
    mark.style.setProperty('--to', String(at));
    g.style.setProperty('--to-ms', `${at * 110}ms`);
    rail.append(mark);
    const end = (txt: string, cls: string) => {
      const e = document.createElement('span');
      e.className = `rg-end ${cls}`;
      e.textContent = txt;
      return e;
    };
    g.append(end('common', 'top'), rail, end('rare', 'bottom'));
    g.dataset.tier = kind;
    g.hidden = false;
  }

  /**
   * Hide or show the reveal in play. Hidden, it folds into a short "show" bar above "Unwind further" and the
   * vignette lifts, so the world under it can be seen and its props collected (the scene blocks prop clicks while
   * the vignette is up). The reaction keeps holding either way; showing pops the reveal back into place.
   */
  private stow(stow: boolean) {
    enforce(this.open, 'stowReveal: no reveal is open');
    if (stow === this.stowed) return;
    this.stowed = stow;
    this.el.classList.remove('in');
    this.el.classList.toggle('stowed', stow);
    if (!stow) {
      replay(this.el, 'back');
      this.relayLine(); // the window may have changed while it was away
    }
    this.root.classList.toggle('reveal-stowed', stow);
    this.showBtn.hidden = !stow;
    this.host.scene()?.setVignette(!stow, stow ? undefined : this.dark());
    // Focus Unwind further in both states so pressing Enter always advances instead of immediately re-hiding.
    this.nextBtn.focus({ preventScroll: true });
  }

  private hide(unstickZLayers = true) {
    if (!this.open) return;
    this.open = false;
    clearTimeout(this.fadeTimer);
    this.cancelGlitch?.();
    this.cancelGlitch = undefined;
    this.stopNameFx();
    this.root.classList.remove('unwinding', 'reveal-stowed');
    this.stowed = false;
    this.hideBtn.hidden = true;
    this.showBtn.hidden = true;
    const scene = this.host.scene();
    scene?.setVignette(false);
    scene?.setHold(false, unstickZLayers);
    const el = this.el;
    el.classList.add('out');
    this.fadeTimer = window.setTimeout(() => {
      el.hidden = true;
      el.classList.remove('out');
      this.hang.clear();
    }, REVEAL_FADE_MS);
  }
}
