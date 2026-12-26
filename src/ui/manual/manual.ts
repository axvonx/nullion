import './shell.css';
import { enforce } from '../../core/enforce';
import type { LayerId } from '../../core/layers';
import { manualEntryById, manualStore } from '../../game/manual';
import { reducedMotion } from '../../looks';
import { ANY, store } from '../../storage';
import { text } from '../../text';
import type { Cabinet } from './cabinet';
import { button, make } from './dom';
import type { LivePlate } from './live';
import { closeBeside, FocusHold, Parts } from './overlay';

interface Shown {
  Cabinet: typeof Cabinet;
  LivePlate: typeof LivePlate;
}
/** All that is shown in the manual, and its styles. It comes when the manual is first opened, so that the game starts no later for it. */
async function loadShown(): Promise<Shown> {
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
  private readonly hold: FocusHold;
  private readonly parts: Parts<Shown>;

  private cabinet: Cabinet | null = null;
  /** The one plate that shows a creature alive; the cabinet lends it on. */
  private live: LivePlate | null = null;
  /** Where to open once the parts are here. */
  private wanted: [entryId?: string, layer?: LayerId] = [];

  constructor(mount: HTMLElement, load: () => Promise<Shown> = loadShown) {
    const { el, box, wait } = this, { signal } = this.life;
    this.parts = new Parts(load);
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
    closeBeside(el, () => this.close());
    this.hold = new FocusHold(el, () => (this.cabinet ? this.cabinet.focus() : this.shut.focus({ preventScroll: true })), signal);
    window.addEventListener('keydown', (e) => this.key(e), { signal });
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
      this.hold.take();
      this.el.hidden = false;
      this.el.classList.toggle('is-opening', !reducedMotion());
      this.el.classList.toggle('is-still', reducedMotion());
      this.shut.focus({ preventScroll: true }); // at once, or Enter would press what is behind
      store.record('manual.page', ANY).remove();
    }
    this.wanted = [entryId, layer];
    if (this.parts.here) return this.fill(this.parts.here);
    this.wait.textContent = text('cabinet.loading');
    this.wait.classList.remove('is-missing');
    void this.parts.fetch(
      (shown) => this.isOpen && this.fill(shown),
      () => {
        this.wait.textContent = text('cabinet.missing');
        this.wait.classList.add('is-missing');
      },
    );
  }

  /** Puts the cursor in its search line. False when there is none, because it is not open or its files are not here. */
  find(): boolean {
    this.cabinet?.find();
    return this.cabinet !== null;
  }

  close(): void {
    if (!this.isOpen) return;
    this.el.hidden = true;
    this.empty();
    this.hold.giveBack();
  }

  private fill(shown: Shown): void {
    this.wait.textContent = '';
    if (!this.cabinet) {
      this.live = new shown.LivePlate();
      this.cabinet = new shown.Cabinet(this.live);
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
    if (!this.isOpen || e.isComposing) return;
    if (e.key === 'Escape') {
      if (!this.cabinet?.back()) this.close();
    } else if (!this.cabinet?.key(e)) return;
    e.preventDefault();
  }
}
