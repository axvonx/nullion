import './shell.css';
import { enforce } from '../../core/enforce';
import type { LayerId } from '../../core/layers';
import { didNotLoad } from '../../data/chunk-load';
import { manualEntryById, manualStore } from '../../game/manual';
import { reducedMotion } from '../../looks';
import { ANY, store } from '../../storage';
import { text } from '../../text';
import type { Cabinet } from './cabinet';
import { button, make } from './dom';
import type { LivePlate } from './live';

interface Parts {
  Cabinet: typeof Cabinet;
  LivePlate: typeof LivePlate;
}
/** All that is shown in the manual, and its styles. It comes when the manual is first opened, so that the game starts no later for it. */
async function loadParts(): Promise<Parts> {
  const [{ Cabinet }, { LivePlate }] = await Promise.all([import('./cabinet'), import('./live')]);
  return { Cabinet, LivePlate };
}

/**
 * The Field Manual (docs/field-manual.md): a layer over the whole game. This part is there from the start: it opens and closes, and keeps the
 * keyboard and the focus while it is open. What it shows is a Cabinet, new each time it opens.
 */
export class FieldManual {
  readonly el = make('div', 'mn');
  private readonly box = make('section', 'mn-box');
  private readonly shut: HTMLButtonElement;
  private readonly wait = make('p', 'mn-wait');
  private readonly life = new AbortController();
  private readonly unsubscribe: () => void;

  private parts: Parts | null = null;
  private loading = false;
  private cabinet: Cabinet | null = null;
  /** The one plate that shows a creature alive; the cabinet lends it on. */
  private live: LivePlate | null = null;
  /** Where to open once the parts are here. */
  private wanted: [entryId?: string, layer?: LayerId] = [];

  private returnFocusTo: HTMLElement | null = null;
  /** The focus is being moved by the Tab key, not by the game. */
  private tabbing = false;
  private pressedBeside = false;

  constructor(mount: HTMLElement, private readonly load = loadParts) {
    const { el, box, wait } = this, { signal } = this.life;
    this.shut = button('mn-close', () => this.close(), '×');
    this.shut.setAttribute('aria-label', text('cabinet.close'));
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', text('cabinet.page.head'));
    wait.setAttribute('role', 'status');
    box.append(this.shut, wait);
    el.append(box);
    el.hidden = true;
    mount.append(el);
    // A press beside the manual closes it, but not a drag out of it that ends there.
    el.addEventListener('pointerdown', (e) => (this.pressedBeside = e.target === el), { capture: true });
    el.addEventListener('click', (e) => {
      if (e.target === el && this.pressedBeside) this.close();
    });
    window.addEventListener('keydown', (e) => this.key(e), { signal });
    document.addEventListener('focusin', (e) => this.keepFocus(e), { signal });
    this.unsubscribe = manualStore.subscribe(() => this.cabinet?.redraw());
  }

  dispose(): void {
    this.unsubscribe();
    this.life.abort();
    this.el.hidden = true; // so that files still on their way open nothing
    this.empty();
    this.el.remove();
  }

  get isOpen(): boolean {
    return !this.el.hidden;
  }

  /** Opens at an entry's page; else at the drawer of `layer`, where the player is; else where it was left. */
  open(entryId?: string, layer?: LayerId): void {
    enforce(entryId === undefined || manualEntryById(entryId), `Field Manual: opened at an unknown entry ${entryId}`);
    if (!this.isOpen) {
      this.returnFocusTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      this.el.hidden = false;
      this.el.classList.toggle('is-opening', !reducedMotion());
      this.el.classList.toggle('is-still', reducedMotion());
      this.shut.focus({ preventScroll: true }); // at once, or Enter would press what is behind
      store.record('manual.page', ANY).remove();
    }
    this.wanted = [entryId, layer];
    if (this.parts) this.fill(this.parts);
    else void this.fetch();
  }

  close(): void {
    if (!this.isOpen) return;
    this.el.hidden = true;
    this.empty();
    const to = this.returnFocusTo;
    this.returnFocusTo = null;
    if (to && to.isConnected && !to.closest('[hidden]') && !(to instanceof HTMLInputElement && to.disabled)) to.focus({ preventScroll: true });
  }

  private async fetch(): Promise<void> {
    if (this.loading) return;
    this.loading = true;
    this.wait.textContent = text('cabinet.loading');
    this.wait.classList.remove('is-missing');
    try {
      this.parts = await this.load();
    } catch (e) {
      if (!didNotLoad(e)) return reportError(e); // a bug in them: heard as any uncaught error is
      // Expected: offline, or a page from before a deploy. The game goes on without the manual, and the next time it opens it is asked for again.
      console.warn('Field Manual: its files did not arrive', e);
      this.wait.textContent = text('cabinet.missing');
      this.wait.classList.add('is-missing');
      return;
    } finally {
      this.loading = false;
    }
    if (this.isOpen) this.fill(this.parts);
  }

  private fill(parts: Parts): void {
    this.wait.textContent = '';
    if (!this.cabinet) {
      this.live = new parts.LivePlate();
      this.cabinet = new parts.Cabinet(this.live);
      this.box.append(this.cabinet.el);
    }
    this.cabinet.open(...this.wanted);
    this.cabinet.focus();
  }

  private empty(): void {
    this.cabinet?.dispose();
    this.cabinet = null;
    this.live?.dispose();
    this.live = null;
  }

  // ---- the keyboard

  private key(e: KeyboardEvent): void {
    if (!this.isOpen) return;
    if (e.key === 'Tab') {
      this.tabbing = true;
      setTimeout(() => (this.tabbing = false)); // the focus has moved by then
      return;
    }
    if (e.key === 'Escape') {
      if (!this.cabinet?.back()) this.close();
    } else if (!this.cabinet?.key(e)) return;
    e.preventDefault();
  }

  /** The game goes on behind, and gives the focus to its answer box when a prompt opens. It gets it once the manual is closed. */
  private keepFocus(e: FocusEvent): void {
    if (!this.isOpen || !(e.target instanceof HTMLElement) || this.el.contains(e.target)) return;
    if (!this.tabbing) this.returnFocusTo = e.target;
    if (this.cabinet) this.cabinet.focus();
    else this.shut.focus({ preventScroll: true });
  }
}
