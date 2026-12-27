import { didNotLoad } from '../../data/chunk-load';

/** What the Field Manual and its finder share as layers over the whole game: the focus, a press beside them, and files that come late. */

/** Keeps the keyboard's focus in a layer while it is open, and gives it back to the game when it closes. */
export class FocusHold {
  private returnTo: HTMLElement | null = null;
  /** The focus is being moved by the Tab key, not by the game. */
  private tabbing = false;
  /** The layer has closed, and no key was pressed or let go of since: one that is down is the one that closed it. */
  private closing = false;

  /** `el` is open when it is not hidden. `enter` puts the focus where it begins in it. `life`: how long all this is wanted. */
  constructor(private readonly el: HTMLElement, private readonly enter: () => void, life: AbortSignal) {
    window.addEventListener('keydown', (e) => {
      if (el.hidden || e.key !== 'Tab') return;
      this.tabbing = true;
      setTimeout(() => (this.tabbing = false)); // the focus has moved by then
    }, { signal: life });
    // One press does one thing: neither its repeats nor what is left of them when the layer has gone go to what comes under them. Before every other listener.
    window.addEventListener('keydown', (e) => {
      if (!e.repeat) this.closing = false;
      else if ((e.key === 'Enter' || e.key === 'Escape') && !e.isComposing && (!el.hidden || this.closing)) {
        e.preventDefault(); // or the button that has the focus would be clicked
        e.stopImmediatePropagation();
      }
    }, { signal: life, capture: true });
    window.addEventListener('keyup', () => (this.closing = false), { signal: life, capture: true });
    document.addEventListener('focusin', (e) => this.keep(e), { signal: life });
  }

  /** The layer is about to open: whatever has the focus gets it back. */
  take(): void {
    this.returnTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }

  /** The layer has closed. */
  giveBack(): void {
    this.closing = true;
    const to = this.returnTo;
    this.returnTo = null;
    if (to && to.isConnected && !to.closest('[hidden]') && !(to instanceof HTMLInputElement && to.disabled)) to.focus({ preventScroll: true });
  }

  /** The game goes on behind, and gives the focus to its answer box when a prompt opens. It gets it once the layer is closed. */
  private keep(e: FocusEvent): void {
    const { el } = this, { target, relatedTarget: from } = e;
    if (el.hidden || !(target instanceof HTMLElement) || el.contains(target)) return;
    if (!this.tabbing) {
      this.returnTo = target;
      if (from instanceof HTMLElement && el.contains(from)) from.focus({ preventScroll: true }); // where it was, such as in a search line
      if (el.contains(document.activeElement)) return;
    }
    this.enter();
  }
}

/** Closes a layer by a press beside what lies on it, but not by a drag out of that which ends there. */
export function closeBeside(el: HTMLElement, close: () => void): void {
  let beside = false;
  el.addEventListener('pointerdown', (e) => (beside = e.target === el), { capture: true });
  el.addEventListener('click', (e) => {
    if (e.target === el && beside) close();
  });
}

/** What a layer shows, fetched when it first opens, so that the game starts no later for it. */
export class Parts<T> {
  private got: T | null = null;
  private loading = false;

  constructor(private readonly load: () => Promise<T>) {}

  /** Null until they have come. */
  get here(): T | null {
    return this.got;
  }

  /** Asks for them, unless that is going on already. `missing`: they did not arrive, and are asked for again by the next call. */
  async fetch(came: (parts: T) => unknown, missing: () => unknown): Promise<void> {
    if (this.loading) return;
    this.loading = true;
    try {
      this.got = await this.load();
    } catch (e) {
      if (!didNotLoad(e)) return reportError(e); // a bug in them: heard as any uncaught error is
      // Expected: offline, or a page from before a deploy. The game goes on without them.
      console.warn('Field Manual: its files did not arrive', e);
      missing();
      return;
    } finally {
      this.loading = false;
    }
    came(this.got);
  }
}
