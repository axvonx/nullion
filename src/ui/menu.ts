import { enforce } from '#src/core/enforce';
import type { Game } from '#src/game/game';
import { text } from '#src/text';
import { pixelIcon } from './pixel-icon';
import { wordmarkCanvas } from '#src/pixel/wordmark';
import './menu.css';
import { CORAL } from '#src/palette';

/**
 * The menu (owner, 2026-12-07; docs/gameplay-ui.md): a ≡ icon key at the left of the top bar, or Esc, opens a
 * full-screen overlay with the clock and what this mode allows. It is never called "pause": the clock never stops
 * (deadlines are wall-clock, docs/persistence.md), so while a round is timed the menu shows the time left, big, in
 * the title face, with the watchdog bar under it. Daily: Resume, a grayed Restart (one stack a day), the Card Catalog
 * and Settings. A pooled run (Endless): Resume, Restart run, Abort run, Back to today's stack; each ends the run, so
 * each asks for a second press. Esc belongs to whatever overlay is on top: it opens the menu only when nothing else is.
 */

/** What ending a run from the menu does; main.ts owns the game and the restarts. */
export interface MenuRunActions {
  /** End the run here and show its end card. */
  abort(): void;
  /** End the run and start a new one. */
  restart(): void;
  /** End the run and go back to today's end card. */
  back(): void;
}

export interface MenuHost {
  game(): Game | undefined;
  /** The game's wall clock (ms). */
  clock(): number;
  /** Another overlay (a modal, the Card Catalog, the tutorial) is open: Esc is its, and the menu stays shut. */
  busy(): boolean;
  openCatalog(): void;
  openSettings(): void;
  runActions(): MenuRunActions;
}

/** The ≡ glyph: three bars, drawn like the gear. */
const BARS = ['         ', '#########', '#########', '         ', '#########', '#########', '         ', '#########', '#########'];

/** Below this share of the answer time left, the menu's clock turns red, like the watchdog (prompt-panel.ts LOW_TIME). */
const LOW_SHARE = 0.25;
const CLOCK_SCALE = 9;
const LOW_FILL = CORAL;

type Armed = 'restart' | 'abort' | 'back' | null;

/** Literal keys, so src/writing.test.ts can see every one used. */
const ENDING_TEXT: Record<Exclude<Armed, null>, { label: () => string; confirm: () => string }> = {
  restart: { label: () => text('menu.run.restart'), confirm: () => text('menu.run.restart.confirm') },
  abort: { label: () => text('menu.run.abort'), confirm: () => text('menu.run.abort.confirm') },
  back: { label: () => text('menu.run.back'), confirm: () => text('menu.run.back.confirm') },
};

/** m:ss, rounding up so the clock reads 0:00 only when time is up. */
export function clockLabel(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * Time left on the watchdog, or null when nothing is timed (between rounds, before the start, after the end, or the
 * timer is off). While the prompt is being read the clock already counts the answer time that follows.
 */
export function watchdogLeft(g: Game, wall: number): { ms: number; share: number } | null {
  const p = g.phase;
  if (p.kind !== 'reading' && p.kind !== 'answering') return null;
  if (p.until === null) return null;
  const fires = p.kind === 'reading' ? p.until + g.answerMs : p.until;
  const ms = Math.max(0, fires - wall);
  return { ms, share: Math.min(1, ms / g.answerMs) };
}

export class GameMenu {
  readonly key: HTMLButtonElement;
  private readonly overlay: HTMLElement;
  private readonly headline: HTMLElement;
  private readonly clockSlot: HTMLElement;
  private readonly bar: HTMLElement;
  private readonly barFill: HTMLElement;
  private readonly opts: HTMLElement;
  private armed: Armed = null;
  private shownClock = '';
  private shownLow = false;
  private returnFocusTo: HTMLElement | null = null;

  constructor(
    mount: HTMLElement,
    dock: HTMLElement,
    private readonly host: MenuHost,
  ) {
    this.key = document.createElement('button');
    this.key.type = 'button';
    this.key.className = 'ui-key ui-key--icon menu-key';
    this.key.setAttribute('aria-label', 'Menu');
    this.key.setAttribute('aria-haspopup', 'dialog');
    this.key.setAttribute('aria-expanded', 'false');
    this.key.setAttribute('aria-controls', 'game-menu');
    this.key.append(pixelIcon(BARS));
    this.key.addEventListener('click', () => (this.isOpen ? this.close() : this.open()));
    dock.prepend(this.key);

    this.overlay = document.createElement('div');
    this.overlay.className = 'game-menu';
    this.overlay.id = 'game-menu';
    this.overlay.setAttribute('role', 'dialog');
    this.overlay.setAttribute('aria-modal', 'true');
    this.overlay.setAttribute('aria-label', 'Menu');
    this.overlay.hidden = true;
    this.overlay.innerHTML = `
      <div class="gm-inner">
        <div class="gm-head" data-el="head"><div class="gm-clock" data-el="clock"></div><div class="gm-bar" data-el="bar"><i data-el="fill"></i></div></div>
        <div class="gm-opts" data-el="opts"></div>
        <div class="gm-foot"><kbd>Esc</kbd> <span data-el="esc"></span></div>
      </div>`;
    const el = (name: string) => {
      const e = this.overlay.querySelector<HTMLElement>(`[data-el="${name}"]`);
      enforce(e, `menu: no ${name} element`);
      return e;
    };
    this.headline = el('head');
    this.clockSlot = el('clock');
    this.bar = el('bar');
    this.barFill = el('fill');
    this.opts = el('opts');
    el('esc').textContent = text('menu.esc');
    // A click on the dimmed backdrop (not the buttons) resumes, like a modal's backdrop.
    this.overlay.addEventListener('pointerdown', (ev) => {
      if (ev.target === this.overlay) this.close();
    });
    mount.append(this.overlay);

    // Capture on window: this runs before the modals' and the Card Catalog's own Escape handlers, so it can see whether
    // one of them is open (and leave the key to it) before they close and make the page look empty.
    window.addEventListener(
      'keydown',
      (ev) => {
        // A menu whose page part was taken down (a test's previous HUD) is gone: it no longer owns any key.
        if (ev.key !== 'Escape' || ev.defaultPrevented || !this.overlay.isConnected) return;
        if (this.isOpen) {
          ev.preventDefault();
          ev.stopPropagation();
          if (this.armed) {
            this.armed = null;
            this.renderOpts();
          } else this.close();
          return;
        }
        if (this.host.busy()) return;
        // Esc in a text field that has text (the end card's search) clears it there; an empty field lets it through.
        const t = ev.target;
        if (t instanceof HTMLInputElement && t.id !== 'guess' && t.value) return;
        ev.preventDefault();
        this.open();
      },
      true,
    );
  }

  get isOpen(): boolean {
    return !this.overlay.hidden;
  }

  open() {
    if (this.isOpen) return;
    this.returnFocusTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.armed = null;
    this.shownClock = '';
    this.overlay.hidden = false;
    this.key.setAttribute('aria-expanded', 'true');
    this.renderOpts();
    this.update(this.host.clock());
    this.opts.querySelector<HTMLElement>('.gm-resume')?.focus({ preventScroll: true });
  }

  close() {
    if (!this.isOpen) return;
    this.overlay.hidden = true;
    this.armed = null;
    this.key.setAttribute('aria-expanded', 'false');
    const back = this.returnFocusTo;
    this.returnFocusTo = null;
    if (back?.isConnected && !(back instanceof HTMLButtonElement && back.disabled)) back.focus({ preventScroll: true });
  }

  /** Per frame while open: the clock and its bar (the game's wall clock, `wall`). */
  update(wall: number) {
    if (!this.isOpen) return;
    const g = this.host.game();
    const left = g ? watchdogLeft(g, wall) : null;
    this.headline.hidden = left === null;
    if (!left) return;
    const label = clockLabel(left.ms);
    const low = left.share < LOW_SHARE;
    if (label !== this.shownClock || low !== this.shownLow) {
      this.shownClock = label;
      this.shownLow = low;
      this.clockSlot.replaceChildren(wordmarkCanvas(label, CLOCK_SCALE, low ? { fill: LOW_FILL } : {}));
      this.clockSlot.setAttribute('aria-label', `${label} left`);
    }
    this.barFill.style.width = `${left.share * 100}%`;
    this.bar.classList.toggle('is-low', low);
  }

  private button(label: string, cls: string, onClick?: () => void, disabled = false): HTMLButtonElement {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ui-key ${cls}`;
    b.textContent = label;
    b.disabled = disabled;
    if (onClick) b.addEventListener('click', onClick);
    return b;
  }

  /** A run-ending button: the first press arms it, the second acts. */
  private ending(id: Exclude<Armed, null>, act: () => void): HTMLButtonElement {
    const armed = this.armed === id;
    const label = armed ? ENDING_TEXT[id].confirm() : ENDING_TEXT[id].label();
    const b = this.button(label, `ui-key--secondary${armed ? ' is-armed' : ''}`, () => {
      if (this.armed !== id) {
        this.armed = id;
        this.renderOpts();
        this.opts.querySelector<HTMLElement>('.is-armed')?.focus({ preventScroll: true });
        return;
      }
      this.close();
      act();
    });
    return b;
  }

  private renderOpts() {
    const g = this.host.game();
    const resume = this.button(`${text('menu.resume')} ▾`, 'ui-key--primary gm-resume', () => this.close());
    const parts: HTMLElement[] = [resume];
    if (!g || g.rules.promptSource === 'day') {
      parts.push(this.button(text('menu.day.restart'), 'ui-key--secondary', undefined, true));
      const row = document.createElement('div');
      row.className = 'gm-row';
      row.append(
        this.button(text('menu.catalog'), 'ui-key--quiet', () => {
          this.close();
          this.host.openCatalog();
        }),
        this.button(text('menu.settings'), 'ui-key--quiet', () => {
          this.close();
          this.host.openSettings();
        }),
      );
      parts.push(row);
    } else {
      const inPlay = g.phase.kind !== 'ready' && g.phase.kind !== 'done';
      if (inPlay) {
        const acts = this.host.runActions();
        parts.push(this.ending('restart', acts.restart), this.ending('abort', acts.abort), this.ending('back', acts.back));
        if (this.armed) {
          const why = document.createElement('p');
          why.className = 'gm-why';
          why.textContent = g.answered > 0 ? text('menu.run.recorded') : text('menu.run.unrecorded');
          parts.push(why);
        }
      }
    }
    this.opts.replaceChildren(...parts);
  }
}
