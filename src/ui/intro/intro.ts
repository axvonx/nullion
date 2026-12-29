import './intro.css';
import { enforce } from '#src/core/enforce';
import { PROMPTS_PER_DAY } from '#src/core/layers';
import { TIERS, TIER_IDS, type TierId } from '#src/core/tiers';
import type { IntroBeat } from '#src/audio/intro-sounds';
import { sound } from '#src/audio/sound';
import { reducedMotion } from '#src/looks';
import { NUDGE_MAX_X, pixelScale } from '#src/render/cursor-geom';
import { text } from '#src/text';
import { toCss, uiZoom } from '#src/pixel/ui-scale';
import { panelTall, type Box } from './cells';
import { ANSWER_AT, DIM_AT, NAME, ORDER, SHOTS, buttonTop, layoutFor, type Layout, type Shot, type ShotId, type Stage, type Words } from './film';

/**
 * The first-run intro, live (docs/intro.md): film.ts draws its shots on a canvas above the game, and this runs the
 * clock, the player's keys, the sounds and the real game underneath, whose cursor, prompt and dive the film shows.
 * It plays once for a new player, can be skipped at any moment, and Ready goes straight to the day's first prompt.
 */

/** The answer it types: a real Heisenbug of the How to play prompt (intro.test.ts checks it against the bank). */
export const INTRO_ANSWER: { name: string; tier: TierId } = { name: 'BCPL', tier: 'heisenbug' };

/** What the intro needs of the world. Nothing here says how the world is drawn, so its art can change freely. */
export interface IntroWorld {
  /** The room kept for the cursor at rest, in CSS px of the (zoomed) page. */
  markCss(): { top: number; bottom: number; left: number; right: number };
  /** The cursor's brackets exactly as drawn now, in the same px. */
  bracketsCss(): { top: number; bottom: number; left: number; right: number };
  /** How far the world has slid up from the top of the stack, in scene px. */
  readonly sunk: number;
  diveTo(depth: number, tier: TierId, frames: number): void;
  /** Milliseconds until that dive lands. */
  readonly diveLeft: number;
  /** Back to the top at once and at rest, as if nothing had happened. */
  returnToTop(): void;
}
export interface IntroHost {
  world: IntroWorld;
  /** The page's game UI: hidden, then faded in, and inert until the intro is over. */
  root: HTMLElement;
  /** The prompt's panel, already holding the How to play prompt, and its answer box. */
  prompt: HTMLElement;
  input: HTMLInputElement;
  /** The game's UI back to its own state at the top of the stack (nothing shows it yet). */
  reset(): void;
  /** Let the title screen show again. */
  toTitle(): void;
  /** Start the day's first prompt. */
  play(): void;
  /** The intro's layer is gone. */
  done(): void;
}

/** Nothing happens until the player's first key or tap (browsers allow no sound before one). This long after their last, the rest types itself. */
const PAUSE_S = 0.8;
/** Between self-typed letters; the one after "null" waits a beat longer. */
const LETTER_S = 0.11;
/** After the last letter, before the pull-back. */
const TYPED_TAIL_S = 0.27;
/** The light has opened enough to read the prompt: its clock starts here, seconds into `start`. */
const PLAY_AT_S = 0.75;
/** CSS px the Ready button's slices reach below its face, fanned out under the mouse (`.ui-key--primary` in ui/chrome/keys.css). */
export const SLICES = 12;
/** Frames the world draws behind the black before the film starts, so its first (slow) one isn't seen. */
const WARM_FRAMES = 8;

export function introWords(touch: boolean): Words {
  return {
    hint: touch ? text('intro.hint.touch') : text('intro.hint.keys'),
    prompts: text('intro.prompts', { prompts: PROMPTS_PER_DAY }),
    kinds: text('intro.kinds', { tiers: TIER_IDS.length }),
    rarer: text('intro.rarer'),
    ready: text('intro.ready'),
  };
}

export class Intro {
  private readonly el = document.createElement('div');
  private readonly canvas = document.createElement('canvas');
  private readonly ctx: CanvasRenderingContext2D;
  private readonly skipBtn = document.createElement('button');
  private readonly readyBtn = document.createElement('button');
  private readonly words: Words;
  private readonly still = reducedMotion();
  private shot: ShotId;
  /** Seconds into the shot. The film keeps its own time, so a hidden tab pauses it. */
  private t = 0;
  private last = 0;
  private warm = 0;
  private typed: number[] = [];
  private typeNextAt = Infinity;
  private answered = 0;
  private playing = false;
  private layout!: Layout;
  private prompt: Box = [0, 0, 0, 0];
  private button: Box = [0, 0, 0, 0];
  private readonly off = new AbortController();

  constructor(private readonly host: IntroHost) {
    const touch = !window.matchMedia('(pointer: fine)').matches;
    this.words = introWords(touch);
    this.shot = this.still ? 'still' : 'type';
    const ctx = this.canvas.getContext('2d');
    enforce(ctx, 'intro: 2D canvas unavailable');
    this.ctx = ctx;

    const { words } = this;
    this.el.className = 'intro';
    this.el.setAttribute('role', 'dialog');
    this.el.setAttribute('aria-modal', 'true');
    this.el.tabIndex = -1;
    this.el.setAttribute('aria-label', `${NAME}. ${words.prompts}. ${words.kinds}. ${words.rarer}. ${words.ready}`);
    this.canvas.setAttribute('aria-hidden', 'true');
    this.readyBtn.type = this.skipBtn.type = 'button';
    this.readyBtn.className = 'ui-key ui-key--primary intro-ready';
    this.readyBtn.textContent = text('intro.button');
    this.readyBtn.hidden = !this.still;
    this.readyBtn.addEventListener('click', () => this.press());
    this.skipBtn.className = 'intro-skip';
    this.skipBtn.textContent = touch ? text('intro.skip') : `${text('intro.skip')} (Esc)`;
    this.skipBtn.addEventListener('click', () => this.skip());
    this.el.append(this.canvas, this.readyBtn, this.skipBtn);

    host.root.classList.add('in-intro');
    host.root.inert = true;
    document.body.append(this.el);
    this.place();

    const { signal } = this.off;
    // Capture, so nothing in the game sees the keys that belong to the intro.
    window.addEventListener('keydown', (ev) => this.onKey(ev), { capture: true, signal });
    this.el.addEventListener('pointerdown', (ev) => {
      sound.out.unlock();
      if (!(ev.target instanceof HTMLButtonElement)) this.type();
    }, { signal });
    window.addEventListener('resize', () => this.place(), { signal });
    // A touch counts as the player's permission to play sound only as it lifts.
    this.el.addEventListener('pointerup', () => sound.out.unlock(), { signal });
    (this.still ? this.readyBtn : this.el).focus({ preventScroll: true }); // the layer's label reads the words out
  }

  /** Whether any of the world can show now (or is about to): the scene draws only then, so nothing unseen makes a sound. */
  get worldShows(): boolean {
    if (this.warm < WARM_FRAMES || !this.def.black) return true;
    return (this.shot === 'race' && this.t > 1.2) || (this.shot === 'rarer' && this.t < 0.1);
  }

  /**
   * Whether the world may build its rooms now, in steps long enough to be seen: while the film waits for the player (the
   * caret for a first key, the button for a press), never in between. They used to be built as the world first showed.
   */
  get letsBuild(): boolean {
    return this.shot === 'type' || this.shot === 'ready' || this.shot === 'still';
  }

  private get def(): Omit<Shot, 'id'> {
    return SHOTS[this.shot];
  }

  private onKey(ev: KeyboardEvent) {
    if (this.shot === 'start' || this.shot === 'skipped') return; // the game's own keys are back
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    // Only keys that type (and Esc) are the intro's: F5, F11, Tab and the rest stay the browser's.
    if (ev.key.length !== 1 && !['Enter', 'Backspace', 'Escape'].includes(ev.key)) return;
    ev.stopImmediatePropagation();
    sound.out.unlock();
    if (ev.key === 'Escape') {
      ev.preventDefault();
      return this.skip();
    }
    if (ev.target instanceof HTMLButtonElement && this.el.contains(ev.target)) return; // Enter or Space presses it
    ev.preventDefault();
    if (ev.key === 'Enter' && !this.readyBtn.hidden) this.press();
    else if (!ev.repeat) this.type();
  }

  /** The next letter of the name, whatever was pressed. */
  private type() {
    if (this.shot !== 'type' || this.warm < WARM_FRAMES || this.typed.length === NAME.length) return;
    this.letter();
    this.typeNextAt = this.t + PAUSE_S;
  }
  private letter() {
    sound.game.intro('key', this.typed.length);
    this.typed.push(this.t);
  }

  /** Per frame, from Hud.update. */
  update(now: number) {
    const dt = this.last ? Math.min(0.1, (now - this.last) / 1000) : 0;
    this.last = now;
    if (this.warm < WARM_FRAMES) {
      this.warm++;
      this.draw();
      return;
    }
    const from = this.t;
    this.t += dt;
    // the screen dims over the fall's last stretch: the dive takes as long as its ways down do, and the film waits for it
    if (this.shot === 'fall' && this.t > DIM_AT && this.host.world.diveLeft > (this.def.sec - DIM_AT) * 1000) this.t = Math.max(from, DIM_AT);
    if (this.shot === 'type') {
      while (this.typed.length < NAME.length && this.t >= this.typeNextAt) {
        this.letter();
        this.typeNextAt = this.t + (this.typed.length === 4 ? LETTER_S * 1.5 : LETTER_S);
      }
    }
    this.cues(from, this.t);
    this.direct();
    const end = this.shot === 'type' && this.typed.length === NAME.length ? this.typed.at(-1)! + TYPED_TAIL_S : this.def.sec;
    if (this.t >= end) {
      const over = this.t - end;
      const next = ORDER[ORDER.indexOf(this.shot) + 1];
      if (this.shot === 'skipped' || !next) return this.finish();
      this.enter(next, over);
    }
    this.draw();
  }

  private enter(shot: ShotId, t = 0) {
    this.shot = shot;
    this.t = t;
    const { world, input } = this.host;
    if (shot === 'prompt') this.place(); // the prompt is laid out by now
    if (shot === 'fall') {
      input.value = '';
      const { frames } = TIERS[INTRO_ANSWER.tier];
      world.diveTo(frames, INTRO_ANSWER.tier, frames);
    }
    if (shot === 'flip') this.surface();
    if (shot === 'ready') this.readyBtn.hidden = false;
    this.cues(-1, t);
    this.direct();
  }

  /** The black has hidden the fall: put the game back at the top of the stack. */
  private surface() {
    this.host.world.returnToTop();
    this.host.reset();
  }

  private cues(from: number, to: number) {
    for (const [at, beat, i] of this.def.cues as readonly (readonly [number, IntroBeat, number])[]) if (at > from && at <= to) sound.game.intro(beat, i);
  }

  /** The real game's part of the shot. */
  private direct() {
    const { t, host } = this;
    if (this.shot === 'prompt') {
      this.fadeUi(Math.min(1, t / 0.35));
      this.openPrompt(panelTall(t - 0.02));
      const n = ANSWER_AT.filter((at) => t >= at).length;
      if (n !== this.answered) {
        this.answered = n;
        host.input.value = INTRO_ANSWER.name.slice(0, n);
      }
    }
    if (this.shot === 'fall') this.openPrompt(1);
    if (this.shot === 'ready') {
      this.readyBtn.style.scale = `1 ${panelTall(t - 0.04).toFixed(3)}`;
      if (t > 0.3 && document.activeElement !== this.readyBtn && document.activeElement !== this.skipBtn) this.readyBtn.focus({ preventScroll: true });
    }
    if (this.shot === 'start' && t >= PLAY_AT_S && !this.playing) {
      this.playing = true;
      host.play();
    }
  }

  private fadeUi(k: number) {
    this.host.root.style.setProperty('--intro-ui', k.toFixed(3));
  }

  private openPrompt(tall: number) {
    this.host.root.style.setProperty('--intro-prompt', tall.toFixed(3));
  }

  private press() {
    if (this.shot !== 'ready' && this.shot !== 'still') return;
    sound.out.unlock();
    this.release();
    if (this.still) {
      this.surface();
      this.host.play();
      return this.finish();
    }
    this.enter('start');
  }

  private skip() {
    if (this.shot === 'start' || this.shot === 'skipped') return;
    sound.stopReactions();
    this.surface();
    this.release();
    this.host.toTitle();
    if (this.still) return this.finish();
    this.enter('skipped');
  }

  /** Give the page back: from here the intro's layer only fades away over it. */
  private release() {
    const { root, input } = this.host;
    this.el.classList.add('leaving');
    this.readyBtn.hidden = this.skipBtn.hidden = true;
    root.classList.remove('in-intro');
    root.style.removeProperty('--intro-ui');
    root.style.removeProperty('--intro-prompt');
    root.inert = false;
    input.value = '';
  }

  private finish() {
    this.off.abort();
    this.el.remove();
    this.host.done();
  }

  /* ---------- where things are ---------- */
  private ratio = 1;

  private place() {
    const r = this.el.getBoundingClientRect();
    const [w, h] = [r.width || window.innerWidth, r.height || window.innerHeight];
    this.ratio = Math.min(2, window.devicePixelRatio || 1);
    this.layout = layoutFor(w, h, this.ratio, pixelScale(window.innerWidth, window.innerHeight, window.devicePixelRatio));
    this.canvas.width = this.layout.W;
    this.canvas.height = this.layout.H;
    this.readyBtn.style.top = `${toCss(buttonTop(this.layout) / this.ratio)}px`;
    this.prompt = this.boxOf(this.host.prompt);
    this.button = this.boxOf(this.readyBtn);
  }

  /** An element's box at rest (unhidden, unscaled), in canvas px. */
  private boxOf(el: HTMLElement): Box {
    const { hidden } = el;
    const { scale } = el.style;
    el.hidden = false;
    el.style.scale = '1';
    const r = el.getBoundingClientRect();
    el.hidden = hidden;
    el.style.scale = scale;
    return [r.left * this.ratio, r.top * this.ratio, r.width * this.ratio, r.height * this.ratio];
  }

  private stage(): Stage {
    const { world } = this.host;
    const m = world.markCss();
    const b = world.bracketsCss();
    const k = uiZoom() * this.ratio;
    const [x, y, w, h] = this.button;
    const lean = NUDGE_MAX_X * this.layout.px; // markCss allows for the cursor leaning toward the mouse
    return {
      cursor: [m.left * k + lean, m.top * k, (m.right - m.left) * k - 2 * lean, (m.bottom - m.top) * k],
      mark: [b.left * k, b.top * k, (b.right - b.left) * k, (b.bottom - b.top) * k],
      prompt: this.prompt,
      button: this.button,
      buttonStack: [x, y, w, h + SLICES * k],
      sunk: world.sunk * this.layout.px,
    };
  }

  private draw() {
    const { ctx, layout } = this;
    this.skipBtn.classList.toggle('covered', (layout.narrow && this.shot === 'prompt') || ((layout.narrow || layout.short) && this.shot === 'fall'));
    ctx.clearRect(0, 0, layout.W, layout.H);
    ctx.globalAlpha = 1;
    this.def.draw({ c: ctx, A: layout, words: this.words, at: this.stage(), typed: this.typed }, this.t);
  }
}
