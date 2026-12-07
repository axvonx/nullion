import { buildAnswerSet, type AnswerSet, type Question } from '../core/answers';
import { PROMPTS_PER_DAY } from '../core/layers';
import { isNonCanonical, type CategoryEntry } from '../core/match';
import { ANSWER_MS } from '../core/modes';
import { TIER_IDS, TIERS, type TierId } from '../core/tiers';
import { categoryTerms, loadBankCategory } from '../data/bank';
import { reducedMotion } from '../looks';
import { sound } from '../audio/sound';
import type { Scene } from '../render/scene';
import { text } from '../text';
import { refLink, replay, setSqText, sqSep } from './dom';
import type { EndCard } from './end-card';
import type { LayerStack } from './layer-stack';
import type { Reveal } from './reveal';
import { playOnHover, tierIcon } from './tier-icons';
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

/**
 * Push the camera visually further than a normal single round so every answer — even a +1 common pick —
 * visibly crosses layer boundaries and populates the right-hand stack diagram, while the displayed frame count
 * still matches the real tier score (+1..+13).
 */
export function tutorialVisualDepth(frames: number): number {
  return Math.max(6, Math.round(frames * 2.5 + 3.5));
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
  visualDepth: number;
}

/**
 * Reusable standalone tutorial message box: consistent width, centered enlarged text, no window controls,
 * keeping alignment and presentation identical across every tutorial beat.
 */
function createMessageBox(opts: {
  tag: 'div' | 'section';
  extraClass: string;
  dataEl: string;
  ariaLabel?: string;
  live?: boolean;
  button?: { dataEl: string; extraClass: string; onClick: () => void };
}): { el: HTMLElement; textEl: HTMLElement; btn?: HTMLButtonElement } {
  const el = document.createElement(opts.tag);
  el.className = `tut-term panel ${opts.extraClass}`;
  el.dataset.el = opts.dataEl;
  el.hidden = true;
  if (opts.ariaLabel) el.setAttribute('aria-label', opts.ariaLabel);
  if (opts.live) {
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
  }

  const textEl = document.createElement('div');
  textEl.className = 'tut-term-msg';
  el.append(textEl);

  let btn: HTMLButtonElement | undefined;
  if (opts.button) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ui-key ui-key--primary ${opts.button.extraClass}`;
    btn.dataset.el = opts.button.dataEl;
    btn.addEventListener('click', opts.button.onClick);
    el.append(btn);
  }
  return { el, textEl, btn };
}

/**
 * Interactive playable How-to-Play tutorial:
 * 0. Zips camera to depth 0, shows prompts/timer rule + "Unwind the stack".
 * 1. Presents the real "Name a programming language" prompt, dimming the outer screen and highlighting the console.
 *    Timing out dims the outer screen, highlights the timeout message in the same spot + "Okay", then visibly types
 *    APL into the prompt and zooms down.
 * 2. Dives visually deeper than normal and shows the real tier Reveal, outlining the tier name (in its tier color,
 *    matched to "rarer") and exact frame count (in amber, matched to "stack frames") + NEXT button.
 * 3. Morphs/expands the highlight into the 7-tier bug ladder: the box appears, tiers pop in one after another, and
 *    the player's just-answered tier highlights in sync + NEXT.
 * 4. On NEXT, flies the newly crossed layers into the RHS stack while morphing the highlight onto the depth counter
 *    (amber, matched to "stack frames") and RHS layer stack (cyan, matched to "deeper in the machine") + NEXT.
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
  private focusRingTimer = 0;
  private tierTimers: number[] = [];
  private lastRingRect: { left: number; top: number; width: number; height: number } | undefined;
  private launchedFromTitle = false;
  private savedDepth = 0;
  private savedScroll = false;

  private readonly dimEl: HTMLElement;
  private readonly focusRingEl: HTMLElement;
  private readonly skipBtn: HTMLButtonElement;
  private readonly introEl: HTMLElement;
  private readonly introTextEl: HTMLElement;
  private readonly introBtn: HTMLButtonElement;
  private readonly calloutEl: HTMLElement;
  private readonly calloutTextEl: HTMLElement;
  private readonly tiersCardEl: HTMLElement;
  private readonly tiersListEl: HTMLElement;
  private readonly nextDockEl: HTMLElement;
  private readonly nextDockBtn: HTMLButtonElement;

  constructor(private readonly host: TutorialHost) {
    const root = host.root;

    // Soft/medium outer screen dim backdrop for spotlight steps.
    this.dimEl = document.createElement('div');
    this.dimEl.className = 'tut-dim';
    this.dimEl.dataset.el = 'tutDim';
    this.dimEl.hidden = true;

    // Highlight rectangle: shrinks from full viewport on first focus, then morphs smoothly between targets.
    this.focusRingEl = document.createElement('div');
    this.focusRingEl.className = 'tut-focus-ring';
    this.focusRingEl.dataset.el = 'tutFocusRing';
    this.focusRingEl.setAttribute('aria-hidden', 'true');
    this.focusRingEl.hidden = true;

    // Escape hatch: small quiet gray button centered at the bottom below the primary CTA / console.
    this.skipBtn = document.createElement('button');
    this.skipBtn.type = 'button';
    this.skipBtn.className = 'tut-skip';
    this.skipBtn.dataset.el = 'tutSkip';
    this.skipBtn.hidden = true;
    this.skipBtn.textContent = `${text('title.tutorial.skip')} (Esc)`;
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

    root.append(
      this.dimEl,
      this.focusRingEl,
      this.skipBtn,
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
      if (!scene || this.answer.visualDepth <= 0) return this.answer.frames;
      const frac = Math.max(0, Math.min(1, scene.displayDepth / this.answer.visualDepth));
      return Math.round(frac * this.answer.frames);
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
    this.skipBtn.textContent = `${text('title.tutorial.skip')} (Esc)`;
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
    this.introTextEl.textContent = text('title.rule.prompts', { prompts: PROMPTS_PER_DAY, seconds: ANSWER_MS / 1000 });
    this.introEl.hidden = false;
    replay(this.introEl, 'settle-in');
    this.introBtn.focus({ preventScroll: true });
  }

  private enterQuestion() {
    if (this.step !== 'intro' || !this.set) return;
    this.step = 'question';
    this.host.root.classList.remove('tut-step-intro');
    this.introEl.hidden = true;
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
    const frames = TIERS[entry.tier].frames;
    const visualDepth = tutorialVisualDepth(frames);
    this.answer = { entry, frames, visualDepth };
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
      scene.diveTo(visualDepth, entry.tier, frames, true, () => {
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
    const framesColor = 'var(--ink)';
    const allFrames = TIER_IDS.map((id) => TIERS[id].frames);
    this.showCallout(text('title.rule.frames', { min: Math.min(...allFrames), max: Math.max(...allFrames) }), {
      highlights: [
        { phrase: 'rarer', color: tierColor },
        { phrase: 'stack frames', color: framesColor },
      ],
    });

    // Outline the tier name (matching "rarer") and exact frame count (matching "stack frames" in its own --ink color).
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
      this.tiersListEl.append(li);
    });

    // Fade in without touching transform: translateY(-50%) so getBoundingClientRect() is exact immediately.
    this.tiersCardEl.hidden = false;
    replay(this.tiersCardEl, 'tut-fade-in');
    if (!still && ownRow) {
      const target = ownRow;
      this.tierTimers.push(
        window.setTimeout(() => {
          if (this.step !== 'bugs') return;
          target.classList.add('is-own-lit');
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

    // Fly the newly crossed layers into the RHS stack right now upon hitting NEXT, synced with the morphed spotlight.
    this.host.layerStack.sync(this.answer.visualDepth, 'daily', {
      animate: true,
      reduced: reducedMotion(),
      forceAnimate: true,
    });
    this.setSpotlights(this.host.layerStack.el);
    this.showCallout(text('title.rule.depth'));
    this.showNextDock(`${text('title.tutorial.next')} ▾`);
  }

  private enterSame() {
    if (!this.answer || !this.set) return;
    this.step = 'same';
    this.host.root.classList.add('tut-step-endcard');

    const { entry, frames, visualDepth } = this.answer;
    const q = this.set.questions[0]!;
    const rows = [{ kind: 'answer' as const, question: q.id, prompt: q.prompt, tier: entry.tier, name: entry.name, pushed: frames }];
    this.host.card.show(rows, frames, 0, { tutorial: true, stackDepth: visualDepth, answerSet: this.set });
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
    this.skipBtn.textContent = text('title.tutorial.return');
    this.showCallout(text('title.tutorial.ready'));
    const finalLabel =
      this.launchedFromTitle && this.host.isTitleReady() ? `${text('title.tutorial.play')} ▾` : text('title.tutorial.done');
    this.showNextDock(finalLabel);
  }

  private setDim(level: 'none' | 'soft' | 'medium') {
    this.dimEl.hidden = level === 'none';
    this.dimEl.classList.toggle('is-soft', level === 'soft');
  }

  private showCallout(line: string, opts?: { aboveConsole?: boolean; highlights?: CalloutHighlight[] }) {
    this.calloutEl.classList.toggle('above-console', Boolean(opts?.aboveConsole));
    this.renderCalloutText(line, opts?.highlights);
    this.calloutEl.hidden = false;
    replay(this.calloutEl, 'settle-in');
  }

  private renderCalloutText(line: string, highlights?: CalloutHighlight[]) {
    if (!highlights?.length) {
      setSqText(this.calloutTextEl, line);
      return;
    }
    const lower = line.toLowerCase();
    const spans: { start: number; end: number; color: string }[] = [];
    for (const h of highlights) {
      const idx = lower.indexOf(h.phrase.toLowerCase());
      if (idx >= 0) spans.push({ start: idx, end: idx + h.phrase.length, color: h.color });
    }
    spans.sort((a, b) => a.start - b.start);
    const nodes: (string | Node)[] = [];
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
    this.calloutTextEl.replaceChildren(...nodes);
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
    for (const el of this.host.root.querySelectorAll<HTMLElement>('.tut-spot')) {
      el.classList.remove('tut-spot');
      el.style.removeProperty('--spot-c');
    }
    for (const { el, color } of items) {
      el.classList.add('tut-spot');
      if (color) el.style.setProperty('--spot-c', color);
    }
    this.shrinkFocusRing(items.map((i) => i.el));
  }

  private clearTierTimers() {
    for (const id of this.tierTimers) clearTimeout(id);
    this.tierTimers.length = 0;
  }

  /**
   * Animate the highlight rectangle onto `els`: if no rectangle is active yet, start encapsulating the whole
   * viewport and rapidly shrink onto the target; if one already exists, smoothly morph from its previous rect.
   */
  private shrinkFocusRing(els: HTMLElement[]) {
    clearTimeout(this.focusRingTimer);
    const ring = this.focusRingEl;
    if (reducedMotion() || !els.length) {
      ring.hidden = true;
      this.lastRingRect = undefined;
      return;
    }

    const rects = els
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.width > 0 && r.height > 0);
    if (!rects.length) return;

    const pad = 6;
    const left = Math.round(toCss(Math.min(...rects.map((r) => r.left))) - pad);
    const top = Math.round(toCss(Math.min(...rects.map((r) => r.top))) - pad);
    const width = Math.round(Math.max(16, toCss(Math.max(...rects.map((r) => r.right))) + pad - left));
    const height = Math.round(Math.max(16, toCss(Math.max(...rects.map((r) => r.bottom))) + pad - top));
    const nextRect = { left, top, width, height };

    const prev = this.lastRingRect;
    this.lastRingRect = nextRect;

    ring.classList.remove('is-shrinking', 'is-settled');
    if (prev) {
      // Morph directly from the previous highlighted rectangle.
      Object.assign(ring.style, {
        left: `${prev.left}px`,
        top: `${prev.top}px`,
        width: `${prev.width}px`,
        height: `${prev.height}px`,
      });
    } else {
      // First highlight: start encapsulating the entire viewport.
      const vw = toCss(window.innerWidth || 1280);
      const vh = toCss(window.innerHeight || 800);
      Object.assign(ring.style, {
        left: '0px',
        top: '0px',
        width: `${vw}px`,
        height: `${vh}px`,
      });
    }
    ring.hidden = false;
    void ring.offsetWidth;

    ring.classList.add('is-shrinking');
    Object.assign(ring.style, {
      left: `${nextRect.left}px`,
      top: `${nextRect.top}px`,
      width: `${nextRect.width}px`,
      height: `${nextRect.height}px`,
    });

    this.focusRingTimer = window.setTimeout(() => {
      ring.classList.add('is-settled');
      this.focusRingTimer = window.setTimeout(() => {
        ring.hidden = true;
        ring.classList.remove('is-shrinking', 'is-settled');
      }, 220);
    }, 380);
  }

  private clearSpotlights() {
    clearTimeout(this.focusRingTimer);
    this.lastRingRect = undefined;
    this.focusRingEl.hidden = true;
    this.focusRingEl.classList.remove('is-shrinking', 'is-settled');
    for (const el of this.host.root.querySelectorAll<HTMLElement>('.tut-spot')) {
      el.classList.remove('tut-spot');
      el.style.removeProperty('--spot-c');
    }
  }
}
