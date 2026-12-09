import { buildAnswerSet, type AnswerSet, type Question } from '../core/answers';
import { PROMPTS_PER_DAY } from '../core/layers';
import { isNonCanonical, type CategoryEntry } from '../core/match';
import { ANSWER_MS } from '../core/modes';
import { TIER_IDS, TIERS, type TierId } from '../core/tiers';
import { categoryTerms, loadBankCategory } from '../data/bank';
import { reducedMotion } from '../looks';
import { sound } from '../audio/sound';
import { CURSOR_FRAC } from '../render/cursor-geom';
import type { Scene } from '../render/scene';
import { text } from '../text';
import { refLink, replay, setSqText, sqSep } from './dom';
import type { EndCard } from './end-card';
import type { LayerStack } from './layer-stack';
import type { Reveal } from './reveal';
import { playOnHover, playTierIcon, tierIcon } from './tier-icons';
import { toCss } from './ui-scale';

export const TUTORIAL_CATEGORY_ID = 'programming-language';

const TIER_COLOR: Record<TierId, string> = {
  'off-by-one': 'var(--t-offbyone)',
  womm: 'var(--t-womm)',
  npe: 'var(--t-npe)',
  leak: 'var(--t-leak)',
  race: 'var(--t-race)',
  heisenbug: 'var(--t-heisenbug)',
  bitflip: 'var(--t-bitflip)',
};

interface CalloutHighlight {
  phrase: string;
  color: string;
}

export const TUTORIAL_QUESTION: Question = {
  id: TUTORIAL_CATEGORY_ID,
  tag: TUTORIAL_CATEGORY_ID,
  call: 'name_a(programming_language)',
  prompt: 'Name a programming language',
};

/** The tutorial's beats as frames of the backtrace it unwinds: the callout's titlebar shows `#n / LAST_FRAME`. */
const STEP_FRAME: Partial<Record<TutorialStep, number>> = {
  intro: 0,
  question: 1,
  timeout: 1,
  reveal: 2,
  bugs: 3,
  depth: 4,
  same: 5,
  midnight: 6,
  ready: 7,
};
const LAST_FRAME = 7;

/** The spotlight's corner brackets jump to a new target in this many stepped frames (docs/gameplay-ui.md). */
const CORNER_FRAMES = 4;
const CORNER_FRAME_MS = 45;
/** A callout line types in within this long, however long it is. */
const TYPE_TOTAL_MS = 300;
const TYPE_TICK_MS = 16;

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** The world cursor's frame on screen (CSS px): centred, CURSOR_FRAC down; where the spotlight's corners start from. */
function cursorBox(): Box {
  const w = toCss(window.innerWidth);
  const h = toCss(window.innerHeight);
  return { left: Math.round(w / 2 - 30), top: Math.round(h * CURSOR_FRAC - 34), width: 60, height: 68 };
}

/** Four corner brackets, the cursor's own (`.tut-corners i`), coloured by `--c`. */
function makeCorners(): HTMLElement {
  const el = document.createElement('div');
  el.className = 'tut-corners';
  el.setAttribute('aria-hidden', 'true');
  el.hidden = true;
  for (let i = 0; i < 4; i++) el.append(document.createElement('i'));
  return el;
}

function placeBox(el: HTMLElement, b: Box) {
  el.style.left = `${Math.round(b.left)}px`;
  el.style.top = `${Math.round(b.top)}px`;
  el.style.width = `${Math.round(b.width)}px`;
  el.style.height = `${Math.round(b.height)}px`;
}

function lerpBox(a: Box, b: Box, k: number): Box {
  return {
    left: a.left + (b.left - a.left) * k,
    top: a.top + (b.top - a.top) * k,
    width: a.width + (b.width - a.width) * k,
    height: a.height + (b.height - a.height) * k,
  };
}

let cachedSetPromise: Promise<AnswerSet> | undefined;

export function loadTutorialAnswerSet(): Promise<AnswerSet> {
  if (!cachedSetPromise) {
    cachedSetPromise = loadBankCategory(TUTORIAL_CATEGORY_ID).then((cat) => {
      const q: Question = { ...TUTORIAL_QUESTION, prompt: cat.prompt, ...(cat.accepts ? { accepts: cat.accepts } : {}), ...(cat.strip.length ? { strip: cat.strip } : {}) };
      return buildAnswerSet('tutorial', 'Tutorial', categoryTerms(cat), [q]);
    });
    // A failed fetch (offline, a deploy replaced the chunk) is not cached: the next "How to play" tries again.
    cachedSetPromise.catch(() => (cachedSetPromise = undefined));
  }
  return cachedSetPromise;
}

export type TutorialStep =
  | 'idle'
  | 'loading'
  | 'intro'
  | 'question'
  | 'timeout'
  | 'diving'
  | 'reveal'
  | 'bugs'
  | 'depth'
  | 'same'
  | 'midnight'
  | 'ready';

export interface TutorialHost {
  root: HTMLElement;
  consoleEl: HTMLElement;
  plainEl: HTMLElement;
  input: HTMLInputElement;
  feedbackEl: HTMLElement;
  depthEl: HTMLElement;
  scene(): Scene | undefined;
  reveal: Reveal;
  card: EndCard;
  layerStack: LayerStack;
  clock(): number;
  /** Whether the underlying live game is still waiting on the Title screen (so the final CTA can start today's stack). */
  isTitleReady(): boolean;
  startLiveFromTitle(): void;
  showPrompt(prompt: string, elapsed: number): void;
  setWatchdog(left: number, durationMs: number, timed?: boolean): void;
  /** Called when the tutorial starts or exits so the HUD can suspend/restore live game state cleanly. */
  onStart(): void;
  onExit(): void;
  notify(message: string, kind: 'info' | 'error'): void;
  /** Optional injected answer-set loader for tests. */
  loadSet?: () => Promise<AnswerSet>;
}

interface TutorialAnswer {
  entry: CategoryEntry;
  frames: number;
}

/**
 * The tutorial's message box, in Debugger Chrome (docs/ui-style.md §1): a titlebar naming the tutorial and the beat
 * as a backtrace frame (`#2 / 7`), with the skip key at its right end, over one centred line.
 */
function createMessageBox(opts: {
  tag: 'div' | 'section';
  extraClass: string;
  dataEl: string;
  ariaLabel?: string;
  live?: boolean;
  button?: { dataEl: string; extraClass: string; onClick: () => void };
}): { el: HTMLElement; barEl: HTMLElement; frameEl: HTMLElement; textEl: HTMLElement; btn?: HTMLButtonElement } {
  const el = document.createElement(opts.tag);
  el.className = `tut-term panel ${opts.extraClass}`;
  el.dataset.el = opts.dataEl;
  el.hidden = true;
  if (opts.ariaLabel) el.setAttribute('aria-label', opts.ariaLabel);

  const barEl = document.createElement('div');
  barEl.className = 'tut-bar';
  const name = document.createElement('span');
  name.className = 'tut-bar-name';
  name.textContent = text('title.tutorial.heading');
  const frameEl = document.createElement('span');
  frameEl.className = 'tut-bar-frame';
  name.append(frameEl);
  barEl.append(name);

  const textEl = document.createElement('div');
  textEl.className = 'tut-term-msg';
  if (opts.live) {
    textEl.setAttribute('role', 'status');
    textEl.setAttribute('aria-live', 'polite');
  }
  el.append(barEl, textEl);

  let btn: HTMLButtonElement | undefined;
  if (opts.button) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ui-key ui-key--primary ${opts.button.extraClass}`;
    btn.dataset.el = opts.button.dataEl;
    btn.addEventListener('click', opts.button.onClick);
    el.append(btn);
  }
  return { el, barEl, frameEl, textEl, btn };
}

/**
 * Interactive playable How-to-Play tutorial:
 * 0. Zips camera to depth 0, shows prompts/timer rule + "Unwind the stack".
 * 1. Presents the real "Name a programming language" prompt, dimming the outer screen and highlighting the console.
 *    Timing out dims the outer screen, highlights the timeout message in the same spot + "Okay", then visibly types
 *    APL into the prompt and zooms down.
 * 2. Dives to the answer's real depth (its frames, as in the game) and shows the real tier Reveal, bracketing the
 *    tier name (in its tier colour, matched to "rarer") and exact frame count (amber, matched to "stack frames") + NEXT.
 * 3. Jumps the brackets onto the 7-tier bug ladder: the box appears, tiers pop in one after another, and the
 *    player's just-answered tier is bracketed in its colour + NEXT.
 * 4. On NEXT, flies the reached layers into the RHS stack, the next layer below shown greyed out, and brackets the
 *    stack + NEXT.
 *
 * The spotlight is the cursor's own corner brackets: they leave the cursor (or the last target) and jump to the next
 * target in CORNER_FRAMES stepped frames, with one frame of colour split on landing, then follow it while the beat
 * lasts. Callout lines type in. Under reduced motion both happen at once.
 * 5. Opens a shrunken End Card (soft outer dim + morphed highlight, no Share/stats/links) + "Everyone gets the same stack and questions." + NEXT.
 * 6. Shows "Unwind the next one at midnight." + NEXT.
 * 7. Shows "Ready to play?" + "Unwind today’s stack" (or "Back to nullion" when today is already done).
 */
export class Tutorial {
  private step: TutorialStep = 'idle';
  private set: AnswerSet | undefined;
  private answer: TutorialAnswer | undefined;
  private pendingTimeoutEntry: CategoryEntry | undefined;
  private questionStart = 0;
  private rejectedCount = 0;
  private pendingCorrection: CategoryEntry | undefined;
  private typeTimer = 0;
  private tierTimers: number[] = [];
  /** Corner-bracket sets (one per spotlit target), their targets, and where each set last landed. */
  private corners: HTMLElement[] = [];
  private spotItems: { el: HTMLElement; color?: string }[] = [];
  private cornerBoxes: Box[] = [];
  private cornerTimer = 0;
  private cornerMoving = false;
  private lineTimer = 0;
  private launchedFromTitle = false;
  private savedDepth = 0;
  private savedScroll = false;

  private readonly dimEl: HTMLElement;
  private readonly skipBtn: HTMLButtonElement;
  private readonly introEl: HTMLElement;
  private readonly introBarEl: HTMLElement;
  private readonly introFrameEl: HTMLElement;
  private readonly introTextEl: HTMLElement;
  private readonly introBtn: HTMLButtonElement;
  private readonly calloutEl: HTMLElement;
  private readonly calloutBarEl: HTMLElement;
  private readonly calloutFrameEl: HTMLElement;
  private readonly calloutTextEl: HTMLElement;
  private readonly tiersCardEl: HTMLElement;
  private readonly tiersListEl: HTMLElement;
  private readonly nextDockEl: HTMLElement;
  private readonly nextDockBtn: HTMLButtonElement;

  constructor(private readonly host: TutorialHost) {
    const root = host.root;

    // Soft/medium outer screen dim for spotlight steps: an ordered dither of black pixels, like the reveal's.
    this.dimEl = document.createElement('div');
    this.dimEl.className = 'tut-dim';
    this.dimEl.dataset.el = 'tutDim';
    this.dimEl.hidden = true;

    // Escape hatch: a quiet key at the right end of whichever message box's titlebar is up.
    this.skipBtn = document.createElement('button');
    this.skipBtn.type = 'button';
    this.skipBtn.className = 'ui-key ui-key--quiet tut-skip';
    this.skipBtn.dataset.el = 'tutSkip';
    this.skipBtn.hidden = true;
    this.skipBtn.textContent = skipLabel();
    this.skipBtn.addEventListener('click', () => this.exit(false));

    // Step 0: Standalone intro box.
    const intro = createMessageBox({
      tag: 'section',
      extraClass: 'tut-intro',
      dataEl: 'tutIntro',
      ariaLabel: 'How to play',
      button: { dataEl: 'tutStart', extraClass: 'title-start tut-box-btn', onClick: () => this.enterQuestion() },
    });
    this.introEl = intro.el;
    this.introBarEl = intro.barEl;
    this.introFrameEl = intro.frameEl;
    this.introTextEl = intro.textEl;
    this.introBtn = intro.btn!;
    this.introBtn.innerHTML = `<span></span><span class="title-arrow" aria-hidden="true">▾</span>`;
    this.introBtn.querySelector('span')!.textContent = text('title.start');

    // Floating standalone callout used across question, timeout, reveal, bugs, depth, same, midnight, ready.
    const callout = createMessageBox({
      tag: 'div',
      extraClass: 'tut-callout',
      dataEl: 'tutCallout',
      live: true,
    });
    this.calloutEl = callout.el;
    this.calloutBarEl = callout.barEl;
    this.calloutFrameEl = callout.frameEl;
    this.calloutTextEl = callout.textEl;

    // Step 3: Illuminated 7-tier bug ladder card.
    this.tiersCardEl = document.createElement('section');
    this.tiersCardEl.className = 'tut-tiers-card panel';
    this.tiersCardEl.dataset.el = 'tutTiersCard';
    this.tiersCardEl.setAttribute('aria-label', 'Bug tiers');
    this.tiersCardEl.hidden = true;
    const tiersHead = document.createElement('div');
    tiersHead.className = 'title-how-title';
    setSqText(tiersHead, text('title.tiers.heading'));
    this.tiersListEl = document.createElement('ol');
    this.tiersListEl.className = 'title-tiers tut-tiers-list';
    this.tiersCardEl.append(tiersHead, this.tiersListEl);

    // Persistent bottom CTA dock (Okay / Next / Unwind today’s stack) in the exact same spot as .rv-next.
    this.nextDockEl = document.createElement('div');
    this.nextDockEl.className = 'tut-next-dock';
    this.nextDockEl.dataset.el = 'tutNextDock';
    this.nextDockEl.hidden = true;
    this.nextDockBtn = document.createElement('button');
    this.nextDockBtn.type = 'button';
    this.nextDockBtn.className = 'ui-key ui-key--primary tut-next-btn';
    this.nextDockBtn.dataset.el = 'tutNext';
    this.nextDockBtn.addEventListener('click', () => this.advance());
    this.nextDockEl.append(this.nextDockBtn);

    this.calloutBarEl.append(this.skipBtn);
    root.append(
      this.dimEl,
      this.introEl,
      this.tiersCardEl,
      this.calloutEl,
      this.nextDockEl,
    );

    // Global Escape hatch while the tutorial is running.
    document.addEventListener('keydown', (ev) => {
      if (!this.isActive) return;
      if (ev.key === 'Escape') {
        ev.preventDefault();
        this.exit(false);
      }
    });
  }

  get isActive(): boolean {
    return this.step !== 'idle';
  }

  get currentStep(): TutorialStep {
    return this.step;
  }

  /** Displayed depth text override while the tutorial is running (matches real frames rather than boosted visual depth). */
  displayedFrames(): number | undefined {
    if (!this.isActive) return undefined;
    if (this.step === 'intro' || this.step === 'question' || this.step === 'timeout' || this.step === 'loading') return 0;
    if (!this.answer) return 0;
    if (this.step === 'diving') {
      const scene = this.host.scene();
      if (!scene) return this.answer.frames;
      return Math.round(Math.max(0, Math.min(this.answer.frames, scene.displayDepth)));
    }
    return this.answer.frames;
  }

  /** Start the interactive tutorial. Saves current depth so exiting restores where the player came from. */
  async start(opts: { fromTitle: boolean; savedDepth: number; savedScroll: boolean }) {
    if (this.isActive) {
      this.exit(false);
      return;
    }
    this.launchedFromTitle = opts.fromTitle;
    this.savedDepth = opts.savedDepth;
    this.savedScroll = opts.savedScroll;
    this.answer = undefined;
    this.pendingTimeoutEntry = undefined;
    this.rejectedCount = 0;
    this.pendingCorrection = undefined;
    this.step = 'loading';
    this.host.onStart();
    this.host.root.classList.add('in-tutorial');
    this.skipBtn.textContent = skipLabel();
    this.skipBtn.hidden = false;

    // Zip camera straight back to the top (depth 0).
    const scene = this.host.scene();
    scene?.setTarget(0, reducedMotion());
    this.host.layerStack.flushTo(0, 'daily');
    this.host.card.hide();
    this.host.reveal.close(true);
    this.host.setWatchdog(1, ANSWER_MS, false);

    // Load the real programming-language bank (cached after first run).
    const loader = this.host.loadSet ?? loadTutorialAnswerSet;
    try {
      this.set = await loader();
    } catch (e) {
      // An expected failure (the network): leave the tutorial and say why, instead of quietly doing nothing.
      this.exit(false);
      this.host.notify(text('notices.tutorial.unavailable', { reason: e instanceof Error ? e.message : String(e) }), 'error');
      return;
    }
    if (this.step !== 'loading') return; // user pressed Escape while loading
    this.enterIntro();
  }

  /** Handle form submission during Step 1 (`question`). Returns true if the tutorial consumed the submit. */
  handleSubmit(guess: string, now: number): boolean {
    if (!this.isActive) return false;
    if (this.step === 'reveal') {
      this.host.reveal.unwind(now);
      return true;
    }
    if (this.step !== 'question' || !this.set) return true;
    const trimmed = guess.trim();
    if (!trimmed) return true;

    const scene = this.host.scene();
    const fb = this.host.feedbackEl;
    const input = this.host.input;
    const q = this.set.questions[0]!;

    // Confirming a pending typo correction.
    if (this.pendingCorrection && input.classList.contains('corrected') && trimmed.toLowerCase() === this.pendingCorrection.name.toLowerCase()) {
      const entry = this.pendingCorrection;
      this.pendingCorrection = undefined;
      input.classList.remove('corrected');
      input.value = '';
      fb.className = 'feedback ok';
      fb.textContent = text('console.corrected', { name: entry.name });
      this.lockAndDive(entry);
      return true;
    }

    this.pendingCorrection = undefined;
    input.classList.remove('corrected');

    const res = this.set.check(q.id, trimmed);
    if (res.kind === 'rejected') {
      this.rejectedCount++;
      input.value = '';
      fb.className = 'feedback fault';
      const hint = this.rejectedCount >= 2 ? q.accepts ?? text('console.hint.generic') : undefined;
      if (hint) {
        const hintEl = document.createElement('span');
        hintEl.className = 'fb-hint';
        hintEl.replaceChildren(sqSep(), text('console.hint', { hint }));
        fb.replaceChildren(text('console.rejected'), hintEl);
      } else {
        fb.textContent = text('console.rejected');
      }
      replay(this.host.consoleEl, 'reject');
      scene?.rejectNudge();
      sound.reject('application');
      return true;
    }

    // Anything but the canonical name exactly as written is shown corrected and waits for Enter (as in the game).
    if (isNonCanonical(guess, res)) {
      this.pendingCorrection = res.entry;
      input.value = res.entry.name;
      input.classList.add('corrected');
      input.focus({ preventScroll: true });
      input.setSelectionRange(res.entry.name.length, res.entry.name.length);
      fb.className = 'feedback hint';
      fb.textContent = text('console.suggestion', { name: res.entry.name });
      sound.suggest('application');
      replay(fb, 'settle-in');
      return true;
    }

    input.value = '';
    fb.className = 'feedback ok';
    fb.textContent = res.corrected ? text('console.corrected', { name: res.entry.name }) : '';
    this.lockAndDive(res.entry);
    return true;
  }

  /** Per-frame tick from Hud.update(). Drives the 25s question timer and auto-save timeout. */
  update(now: number) {
    if (!this.isActive) return;
    this.followTargets();
    if (this.step === 'question') {
      const elapsed = Math.max(0, now - this.questionStart);
      const left = Math.max(0, 1 - elapsed / ANSWER_MS);
      this.host.setWatchdog(left, ANSWER_MS, true);
      if (elapsed >= ANSWER_MS) {
        this.onTimeout();
      }
    }
  }

  /** Advance from the persistent bottom CTA dock (timeout -> diving, bugs -> depth -> same -> midnight -> ready -> exit). */
  advance() {
    switch (this.step) {
      case 'timeout':
        this.acknowledgeTimeout();
        break;
      case 'bugs':
        this.enterDepth();
        break;
      case 'depth':
        this.enterSame();
        break;
      case 'same':
        this.enterMidnight();
        break;
      case 'midnight':
        this.enterReady();
        break;
      case 'ready':
        this.exit(this.launchedFromTitle && this.host.isTitleReady());
        break;
      default:
        break;
    }
  }

  /** Cleanly terminate the tutorial and restore the prior scene/HUD state (or start today's stack). */
  exit(startLive: boolean) {
    if (!this.isActive) return;
    clearTimeout(this.typeTimer);
    clearTimeout(this.lineTimer);
    this.clearTierTimers();
    this.step = 'idle';
    this.answer = undefined;
    this.pendingTimeoutEntry = undefined;
    this.pendingCorrection = undefined;

    this.clearSpotlights();
    this.setDim('none');
    this.skipBtn.hidden = true;
    this.introEl.hidden = true;
    this.calloutEl.hidden = true;
    this.calloutEl.classList.remove('above-console');
    this.tiersCardEl.hidden = true;
    this.nextDockEl.hidden = true;
    this.host.layerStack.setNextGhost(false);
    this.host.consoleEl.classList.remove('is-tut-typing');
    this.host.root.classList.remove('in-tutorial', 'tut-step-intro', 'tut-step-endcard', 'tut-has-dock');

    this.host.reveal.setNextLabel(`${text('console.next')} ▾`);
    this.host.reveal.close(true);
    this.host.scene()?.setVignette(false);
    this.host.card.hide();
    this.host.input.classList.remove('corrected');
    this.host.input.value = '';
    this.host.feedbackEl.textContent = '';
    this.host.setWatchdog(1, ANSWER_MS, false);

    const scene = this.host.scene();
    if (startLive) {
      scene?.setTarget(0, true);
      this.host.layerStack.flushTo(0, 'daily');
      this.host.onExit();
      this.host.startLiveFromTitle();
      return;
    }

    scene?.setTarget(this.savedDepth, true);
    this.host.onExit();
    if (this.savedScroll) {
      this.host.layerStack.flushTo(this.savedDepth, 'daily');
    }
  }

  private enterIntro() {
    this.step = 'intro';
    this.host.root.classList.add('tut-step-intro');
    this.introBarEl.append(this.skipBtn);
    this.introFrameEl.textContent = frameLabel('intro');
    this.typeLine(this.introTextEl, text('title.rule.prompts', { prompts: PROMPTS_PER_DAY, seconds: ANSWER_MS / 1000 }));
    this.introEl.hidden = false;
    replay(this.introEl, 'settle-in');
    this.introBtn.focus({ preventScroll: true });
  }

  private enterQuestion() {
    if (this.step !== 'intro' || !this.set) return;
    this.step = 'question';
    this.host.root.classList.remove('tut-step-intro');
    this.introEl.hidden = true;
    this.calloutBarEl.append(this.skipBtn);
    sound.unlock();
    sound.diveStart();
    this.host.scene()?.introDive();

    const q = this.set.questions[0]!;
    this.host.showPrompt(q.prompt, Infinity);
    this.host.input.value = '';
    this.host.input.disabled = false;
    this.host.input.placeholder = text('title.tutorial.placeholder');
    this.host.feedbackEl.className = 'feedback';
    this.host.feedbackEl.textContent = '';
    this.questionStart = this.host.clock();
    this.host.setWatchdog(1, ANSWER_MS, true);
    replay(this.host.consoleEl, 'settle');

    // Softly dim the outer screen, float the prompt-rule message above the console, and highlight the prompt.
    this.setDim('soft');
    this.showCallout(text('title.rule.answer'), { aboveConsole: true });
    this.setSpotlights(this.host.consoleEl);
    this.host.input.focus({ preventScroll: true });
  }

  /** Timeout save step: dim outer screen, highlight timeout message in the same spot as the prompt rule + "Okay". */
  private onTimeout() {
    if (this.step !== 'question' || !this.set) return;
    const q = this.set.questions[0]!;
    const entries = this.set.entries(q.id);
    // Pick APL (Race condition, +5 frames) so the auto-save dives deep into Kernel.
    this.pendingTimeoutEntry =
      entries.find((e) => e.name === 'APL') ??
      entries.find((e) => e.tier === 'race') ??
      entries.find((e) => e.tier === 'leak') ??
      entries[0]!;

    this.step = 'timeout';
    this.host.input.disabled = true;
    this.host.input.value = '';
    this.host.input.classList.remove('corrected');
    this.host.setWatchdog(0, ANSWER_MS, false);
    this.host.feedbackEl.textContent = '';

    replay(this.host.consoleEl, 'bark');
    sound.bark();
    this.setDim('medium');
    this.showCallout(text('title.tutorial.timeout'), { aboveConsole: true });
    this.showNextDock(text('title.tutorial.okay'));
    this.setSpotlights(this.calloutEl);
  }

  /** Player pressed "Okay" on the timeout save step: gently dim outer screen, visibly type APL with a block caret, then dive! */
  private acknowledgeTimeout() {
    if (this.step !== 'timeout' || !this.pendingTimeoutEntry) return;
    const entry = this.pendingTimeoutEntry;
    this.pendingTimeoutEntry = undefined;
    this.step = 'diving';
    this.calloutEl.hidden = true;
    this.nextDockEl.hidden = true;
    this.host.root.classList.remove('tut-has-dock');
    this.setDim('soft');
    this.setSpotlights(this.host.consoleEl);
    this.host.consoleEl.classList.add('is-tut-typing');

    const name = entry.name;
    if (reducedMotion()) {
      this.host.input.value = name;
      this.typeTimer = window.setTimeout(() => {
        if (this.step !== 'diving') return;
        this.host.consoleEl.classList.remove('is-tut-typing');
        this.host.input.value = '';
        this.lockAndDive(entry);
      }, 360);
      return;
    }

    let idx = 0;
    this.host.input.value = '▌';
    const typeNext = () => {
      if (this.step !== 'diving') return;
      idx++;
      this.host.input.value = idx < name.length ? `${name.slice(0, idx)}▌` : name;
      sound.countdownTick(Math.max(1, name.length - idx + 1), 'application');
      if (idx < name.length) {
        this.typeTimer = window.setTimeout(typeNext, 200);
      } else {
        this.typeTimer = window.setTimeout(() => {
          if (this.step !== 'diving') return;
          this.host.consoleEl.classList.remove('is-tut-typing');
          this.host.input.value = '';
          this.lockAndDive(entry);
        }, 420);
      }
    };
    this.typeTimer = window.setTimeout(typeNext, 220);
  }

  private lockAndDive(entry: CategoryEntry) {
    // The dive goes exactly as deep as the game would take this answer, so the depth step teaches the real map.
    const frames = TIERS[entry.tier].frames;
    this.answer = { entry, frames };
    this.step = 'diving';
    this.clearSpotlights();
    this.setDim('none');
    this.calloutEl.hidden = true;
    this.calloutEl.classList.remove('above-console');
    this.host.consoleEl.classList.remove('is-tut-typing');
    this.host.input.disabled = true;
    this.host.setWatchdog(0, ANSWER_MS, false);

    const scene = this.host.scene();
    if (scene) {
      scene.diveTo(frames, entry.tier, frames, true, () => {
        if (this.step === 'diving') this.enterReveal();
      });
    } else {
      this.enterReveal();
    }
  }

  private enterReveal() {
    if (!this.answer) return;
    this.step = 'reveal';
    const { entry, frames } = this.answer;
    this.host.reveal.setNextLabel(`${text('title.tutorial.next')} ▾`);
    this.host.reveal.demo(
      entry.tier,
      entry.name,
      frames,
      0,
      () => {
        if (this.step === 'reveal') this.enterBugs();
      },
      { ...(entry.note ? { note: entry.note } : {}) },
    );

    const tierColor = TIER_COLOR[entry.tier];
    const framesColor = 'var(--signal)';
    const allFrames = TIER_IDS.map((id) => TIERS[id].frames);
    this.showCallout(text('title.rule.frames', { min: Math.min(...allFrames), max: Math.max(...allFrames) }), {
      highlights: [
        { phrase: 'rarer', color: tierColor },
        { phrase: 'stack frames', color: framesColor },
      ],
    });

    // Bracket the tier name (matching "rarer") and exact frame count (matching "stack frames", amber like the frame chip).
    const rvName = this.host.root.querySelector<HTMLElement>('[data-el="rvName"]');
    const rvFrames = this.host.root.querySelector<HTMLElement>('[data-el="rvFrames"]');
    const targets: { el: HTMLElement; color?: string }[] = [];
    if (rvName) targets.push({ el: rvName, color: tierColor });
    if (rvFrames) targets.push({ el: rvFrames, color: framesColor });
    if (targets.length) this.setSpotlightsColored(targets);
  }

  private enterBugs() {
    if (!this.answer) return;
    this.step = 'bugs';
    this.clearTierTimers();
    this.host.reveal.close(false);
    this.setDim('medium');

    // Build the compact 7-tier bug ladder: the box appears first, then tiers pop in sequentially and the player's tier highlights in sync.
    const ownTier = this.answer.entry.tier;
    const ownColor = TIER_COLOR[ownTier];
    const still = reducedMotion();
    this.tiersListEl.replaceChildren();
    let ownRow: HTMLLIElement | undefined;
    let ownIcon: HTMLImageElement | undefined;
    let ownPopDelay = 0;
    TIER_IDS.forEach((id, idx) => {
      const t = TIERS[id];
      const li = document.createElement('li');
      const popDelay = 140 + idx * 75;
      if (!still) {
        li.classList.add('tut-tier-pop');
        li.style.setProperty('--pop-delay', `${popDelay}ms`);
      }
      if (id === ownTier) {
        li.classList.add('is-own');
        li.style.setProperty('--own-c', ownColor);
        ownRow = li;
        ownPopDelay = popDelay;
        if (still) li.classList.add('is-own-lit');
      }
      const name = refLink(t.name, t.wiki, t.name);
      name.classList.add('tt-name', `tier-${t.id}`);
      const right = document.createElement('span');
      right.className = 'tt-frames';
      right.textContent = id === ownTier ? `+${t.frames} ◀` : `+${t.frames}`;
      const icon = tierIcon(t.id);
      playOnHover(li, icon);
      li.append(icon, name, right);
      if (id === ownTier) {
        ownIcon = icon;
        const corners = makeCorners();
        corners.hidden = false;
        li.append(corners);
      }
      this.tiersListEl.append(li);
    });

    // Fade in without touching transform: translateY(-50%) so getBoundingClientRect() is exact immediately.
    this.tiersCardEl.hidden = false;
    replay(this.tiersCardEl, 'tut-fade-in');
    if (!still && ownRow && ownIcon) {
      const target = ownRow;
      const icon = ownIcon;
      this.tierTimers.push(
        window.setTimeout(() => {
          if (this.step !== 'bugs') return;
          target.classList.add('is-own-lit');
          playTierIcon(icon);
        }, ownPopDelay + 120),
      );
    }
    this.setSpotlights(this.tiersCardEl);
    this.showCallout(text('title.rule.bugs'));
    this.showNextDock(`${text('title.tutorial.next')} ▾`);
  }

  private enterDepth() {
    if (!this.answer) return;
    this.step = 'depth';
    this.clearTierTimers();
    this.tiersCardEl.hidden = true;
    this.setDim('medium');
    this.host.layerStack.setVisible(true);

    // Fly the reached layers into the RHS stack right now upon hitting NEXT, and show the next one down greyed out:
    // the answer's real depth, so a +1 answer stays in Application and the line still has somewhere to point.
    // No auto tooltip: the callout is the explanation, and on a phone the tooltip covers the spine.
    this.host.layerStack.sync(this.answer.frames, 'daily', {
      animate: true,
      reduced: reducedMotion(),
      forceAnimate: true,
      noTip: true,
    });
    this.host.layerStack.setNextGhost(true);
    this.setSpotlights(this.host.layerStack.el);
    this.showCallout(text('title.rule.depth'));
    this.showNextDock(`${text('title.tutorial.next')} ▾`);
  }

  private enterSame() {
    if (!this.answer || !this.set) return;
    this.step = 'same';
    this.host.root.classList.add('tut-step-endcard');

    const { entry, frames } = this.answer;
    const q = this.set.questions[0]!;
    const rows = [{ kind: 'answer' as const, question: q.id, prompt: q.prompt, tier: entry.tier, name: entry.name, pushed: frames }];
    this.host.layerStack.setNextGhost(false);
    this.host.card.show(rows, frames, 0, { tutorial: true, stackDepth: frames, answerSet: this.set });
    this.setDim('soft');
    this.setSpotlights(this.host.consoleEl);
    this.showCallout(text('title.rule.same'));
    this.showNextDock(`${text('title.tutorial.next')} ▾`);
  }

  private enterMidnight() {
    if (!this.answer) return;
    this.step = 'midnight';
    this.showCallout(text('title.rule.midnight'));
    this.showNextDock(`${text('title.tutorial.next')} ▾`);
  }

  private enterReady() {
    if (!this.answer) return;
    this.step = 'ready';
    this.clearSpotlights();
    this.setDim('none');
    // From the title the primary starts today's stack, so the skip key is the other way out; anywhere else both
    // would just leave, so only the primary stays.
    const startsDay = this.launchedFromTitle && this.host.isTitleReady();
    this.skipBtn.textContent = text('title.tutorial.return');
    this.skipBtn.hidden = !startsDay;
    this.showCallout(text('title.tutorial.ready'));
    this.showNextDock(startsDay ? `${text('title.tutorial.play')} ▾` : text('title.tutorial.done'));
  }

  private setDim(level: 'none' | 'soft' | 'medium') {
    this.dimEl.hidden = level === 'none';
    this.dimEl.classList.toggle('is-soft', level === 'soft');
  }

  private showCallout(line: string, opts?: { aboveConsole?: boolean; highlights?: CalloutHighlight[] }) {
    this.calloutEl.classList.toggle('above-console', Boolean(opts?.aboveConsole));
    this.calloutFrameEl.textContent = frameLabel(this.step);
    this.typeLine(this.calloutTextEl, line, opts?.highlights);
    this.calloutEl.hidden = false;
    replay(this.calloutEl, 'settle-in');
  }

  /**
   * Put `line` into `el` one span per character and type it in: the whole line takes TYPE_TOTAL_MS at most, the
   * next character carries the amber block caret, and untyped characters keep their place (transparent), so the box
   * never resizes. The text is all there from the start for screen readers and tests. Reduced motion: at once.
   */
  private typeLine(el: HTMLElement, line: string, highlights?: CalloutHighlight[]) {
    clearTimeout(this.lineTimer);
    const chars: HTMLElement[] = [];
    const spell = (s: string): HTMLElement[] =>
      [...s].map((ch) => {
        const c = document.createElement('span');
        c.className = 'tut-ch';
        c.textContent = ch;
        chars.push(c);
        return c;
      });
    const nodes = this.calloutNodes(line, highlights).map((n) => {
      if (typeof n === 'string') return spell(n);
      n.replaceChildren(...spell(n.textContent ?? ''));
      return [n];
    });
    el.replaceChildren(...nodes.flat());
    if (reducedMotion() || chars.length === 0) return;

    el.classList.add('is-typing');
    for (const c of chars) c.classList.add('pend');
    chars[0]!.classList.add('caret');
    const ticks = Math.max(1, Math.ceil(TYPE_TOTAL_MS / TYPE_TICK_MS));
    const perTick = Math.max(1, Math.ceil(chars.length / ticks));
    let shown = 0;
    const tick = () => {
      chars[shown]?.classList.remove('caret');
      const until = Math.min(chars.length, shown + perTick);
      for (; shown < until; shown++) chars[shown]!.classList.remove('pend');
      if (shown < chars.length) {
        chars[shown]!.classList.add('caret');
        this.lineTimer = window.setTimeout(tick, TYPE_TICK_MS);
      } else {
        el.classList.remove('is-typing');
      }
    };
    this.lineTimer = window.setTimeout(tick, TYPE_TICK_MS);
  }

  /** The line as text runs and `<mark>`s for its highlighted phrases (each mark carries its colour in `--hl-c`). */
  private calloutNodes(line: string, highlights?: CalloutHighlight[]): (string | HTMLElement)[] {
    if (!highlights?.length) return [line];
    const lower = line.toLowerCase();
    const spans: { start: number; end: number; color: string }[] = [];
    for (const h of highlights) {
      const idx = lower.indexOf(h.phrase.toLowerCase());
      if (idx >= 0) spans.push({ start: idx, end: idx + h.phrase.length, color: h.color });
    }
    spans.sort((a, b) => a.start - b.start);
    const nodes: (string | HTMLElement)[] = [];
    let pos = 0;
    for (const s of spans) {
      if (s.start < pos) continue;
      if (s.start > pos) nodes.push(line.slice(pos, s.start));
      const mark = document.createElement('mark');
      mark.className = 'tut-hl';
      mark.style.setProperty('--hl-c', s.color);
      mark.textContent = line.slice(s.start, s.end);
      nodes.push(mark);
      pos = s.end;
    }
    if (pos < line.length) nodes.push(line.slice(pos));
    return nodes;
  }

  private showNextDock(label: string) {
    this.host.root.classList.add('tut-has-dock');
    this.nextDockBtn.textContent = label;
    this.nextDockEl.hidden = false;
    this.nextDockBtn.focus({ preventScroll: true });
  }

  private setSpotlights(...els: HTMLElement[]) {
    this.setSpotlightsColored(els.map((el) => ({ el })));
  }

  private setSpotlightsColored(items: { el: HTMLElement; color?: string }[]) {
    for (const el of this.host.root.querySelectorAll<HTMLElement>('.tut-spot')) el.classList.remove('tut-spot');
    for (const { el } of items) el.classList.add('tut-spot');
    this.jumpCorners(items);
  }

  private clearTierTimers() {
    for (const id of this.tierTimers) clearTimeout(id);
    this.tierTimers.length = 0;
  }

  /** Where a spotlit element's brackets sit (CSS px, padded), or undefined while it has no box. */
  private targetBox(el: HTMLElement): Box | undefined {
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return undefined;
    const pad = 6;
    return {
      left: toCss(r.left) - pad,
      top: toCss(r.top) - pad,
      width: toCss(r.width) + pad * 2,
      height: toCss(r.height) + pad * 2,
    };
  }

  /**
   * Send one set of corner brackets to each item: from where that set last landed (or from the cursor, when the
   * spotlight is fresh) in CORNER_FRAMES stepped jumps, then one frame of colour split. Reduced motion: in place.
   */
  private jumpCorners(items: { el: HTMLElement; color?: string }[]) {
    clearTimeout(this.cornerTimer);
    this.spotItems = items;
    while (this.corners.length < items.length) {
      const c = makeCorners();
      this.host.root.append(c);
      this.corners.push(c);
    }
    const to = items.map((i) => this.targetBox(i.el));
    const from = items.map((_, k) => this.cornerBoxes[k] ?? this.cornerBoxes[0] ?? cursorBox());
    this.corners.forEach((c, k) => {
      c.hidden = k >= items.length || !to[k];
      if (k < items.length) c.style.setProperty('--c', items[k]!.color ?? 'var(--signal)');
    });
    const land = () => {
      this.cornerMoving = false;
      to.forEach((b, k) => {
        if (!b) return;
        placeBox(this.corners[k]!, b);
        if (!reducedMotion()) replay(this.corners[k]!, 'tut-land');
      });
    };
    this.cornerBoxes = to.map((b, k) => b ?? from[k]!);
    if (reducedMotion()) {
      land();
      return;
    }
    this.cornerMoving = true;
    let f = 0;
    const step = () => {
      f++;
      if (f >= CORNER_FRAMES) {
        land();
        return;
      }
      to.forEach((b, k) => b && placeBox(this.corners[k]!, lerpBox(from[k]!, b, f / CORNER_FRAMES)));
      this.cornerTimer = window.setTimeout(step, CORNER_FRAME_MS);
    };
    to.forEach((b, k) => b && placeBox(this.corners[k]!, from[k]!));
    this.cornerTimer = window.setTimeout(step, CORNER_FRAME_MS);
  }

  /** Per frame: keep landed brackets on their targets as those move (a reveal settling, a resize, the stack growing). */
  private followTargets() {
    if (this.cornerMoving) return;
    this.spotItems.forEach((item, k) => {
      const b = this.targetBox(item.el);
      const c = this.corners[k]!;
      c.hidden = !b;
      if (!b) return;
      this.cornerBoxes[k] = b;
      placeBox(c, b);
    });
  }

  private clearSpotlights() {
    clearTimeout(this.cornerTimer);
    this.cornerMoving = false;
    this.spotItems = [];
    this.cornerBoxes = [];
    for (const c of this.corners) c.hidden = true;
    for (const el of this.host.root.querySelectorAll<HTMLElement>('.tut-spot')) el.classList.remove('tut-spot');
  }
}

/** The skip key's label: the Esc hint only where there is a keyboard to press it on. */
function skipLabel(): string {
  const skip = text('title.tutorial.skip');
  return window.matchMedia('(pointer: fine)').matches ? `${skip} (Esc)` : skip;
}

/** The titlebar's frame number for a beat, e.g. `#2 / 7`. */
function frameLabel(step: TutorialStep): string {
  const n = STEP_FRAME[step];
  return n === undefined ? '' : `#${n} / ${LAST_FRAME}`;
}

