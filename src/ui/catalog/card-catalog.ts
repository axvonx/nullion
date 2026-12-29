import './shell.css';
import { enforce } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import { catalogEntryById, catalogStore } from '#src/game/catalog';
import { reducedMotion } from '#src/looks';
import { ANY, store } from '#src/storage';
import { text } from '#src/text';
import { Missing } from '#src/render/models/missing';
import { button, make } from './dom';
import { closeBeside, FocusHold, Parts } from './overlay';

/** What the catalog shows once it is open: the card catalog, or the flat cabinet where that cannot be drawn. */
export interface Shelf {
  readonly el: HTMLElement;
  /** At an entry's page; else at the drawer of `layer`, where the player is; else where it was left. */
  open(entryId?: string, layer?: LayerId): void;
  /** One step back. False when there is nothing left to step back from. */
  back(): boolean;
  /** The cursor into its search line. */
  find(): void;
  /** True if it took the key. */
  key(e: KeyboardEvent): boolean;
  focus(): void;
  /** After the catalog's store changed. */
  redraw(): void;
  dispose(): void;
}
export interface Shown {
  /** Drawn in 3D: it fills the window. */
  deep: boolean;
  /** It stands in for one whose files did not arrive, which are asked for again when the catalog is next opened. */
  stopgap?: boolean;
  /** `lost`: it cannot be drawn any more. Throws Missing if it cannot be drawn at all. */
  shelf(lost: () => void): Shelf;
}

/** All that is shown in the catalog, and its styles. It comes when the catalog is first opened, so that the game starts no later for it. */
async function loadShown(): Promise<Shown> {
  if (!mayBeDeep()) return loadFlat();
  const { CatalogWall, catalogFiles } = await import('./wall');
  try {
    const files = await catalogFiles();
    return { deep: true, shelf: (lost) => new CatalogWall(files, lost) };
  } catch (e) {
    if (!(e instanceof Missing)) throw e;
    console.warn(e.message); // its pictures did not arrive: the flat one needs none
    return { ...(await loadFlat()), stopgap: true };
  }
}
const mayBeDeep = (): boolean => typeof WebGL2RenderingContext !== 'undefined';
async function loadFlat(): Promise<Shown> {
  const [{ Cabinet }, { LivePlate }] = await Promise.all([import('./cabinet'), import('./live')]);
  return {
    deep: false,
    shelf: () => {
      const live = new LivePlate(), cabinet = new Cabinet(live), put = cabinet.dispose.bind(cabinet);
      return Object.assign(cabinet, {
        dispose: () => {
          put();
          live.dispose();
        },
      });
    },
  };
}

/**
 * The Card Catalog (docs/card-catalog.md): a layer over the whole game. This part is there from the start: it opens and closes, and keeps the
 * keyboard and the focus while it is open. What it shows is a Shelf, new each time it opens.
 */
export class CardCatalog {
  readonly el = make('div', 'cc');
  private readonly box = make('section', 'cc-box');
  private readonly shut: HTMLButtonElement;
  private readonly wait = make('p', 'cc-wait');
  private readonly life = new AbortController();
  private readonly unsubscribe: () => void;
  private readonly hold: FocusHold;
  private parts: Parts<Shown>;

  private shelf: Shelf | null = null;
  /** Where to open once the parts are here. */
  private wanted: [entryId?: string, layer?: LayerId] = [];

  constructor(mount: HTMLElement, private readonly load: () => Promise<Shown> = loadShown) {
    const { el, box, wait } = this, { signal } = this.life;
    this.parts = new Parts(load);
    this.shut = button('cc-close', () => this.close(), '×');
    this.shut.setAttribute('aria-label', text('cabinet.close'));
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', text('cabinet.page.head'));
    wait.setAttribute('role', 'status');
    box.classList.toggle('is-catalog', mayBeDeep());
    box.append(this.shut, wait);
    el.append(box);
    el.hidden = true;
    mount.append(el);
    closeBeside(el, () => this.close());
    this.hold = new FocusHold(el, () => (this.shelf ? this.shelf.focus() : this.shut.focus({ preventScroll: true })), signal);
    window.addEventListener('keydown', (e) => this.key(e), { signal });
    this.unsubscribe = catalogStore.subscribe(() => this.shelf?.redraw());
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
    enforce(entryId === undefined || catalogEntryById(entryId), `Card Catalog: opened at an unknown entry ${entryId}`);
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

  /** Nothing behind it can be seen. */
  get hidesAll(): boolean {
    return this.isOpen && this.shelf !== null && this.box.classList.contains('is-catalog');
  }

  /** Puts the cursor in its search line. False when there is none, because it is not open or its files are not here. */
  find(): boolean {
    this.shelf?.find();
    return this.shelf !== null;
  }

  close(): void {
    if (!this.isOpen) return;
    this.el.hidden = true;
    this.empty();
    if (this.parts.here?.stopgap) this.parts = new Parts(this.load);
    this.hold.giveBack();
  }

  private fill(shown: Shown): void {
    this.wait.textContent = '';
    if (!this.shelf) {
      try {
        this.shelf = shown.shelf(() => this.flatten());
      } catch (e) {
        if (!(e instanceof Missing)) throw e;
        console.warn(e.message);
        return this.flatten(...this.wanted);
      }
      this.box.classList.toggle('is-catalog', shown.deep); // it had the size of the likelier one while it waited
      this.box.append(this.shelf.el);
    }
    this.shelf.open(...this.wanted);
    this.shelf.focus();
  }

  /** The catalog cannot be drawn, or not any more, for the browser took its WebGL away: the flat cabinet from now on. */
  private flatten(...at: [entryId?: string, layer?: LayerId]): void {
    this.empty();
    this.box.classList.remove('is-catalog');
    this.parts = new Parts(loadFlat);
    if (this.isOpen) this.open(...at);
  }

  private empty(): void {
    this.shelf?.dispose();
    this.shelf = null;
  }

  // ---- the keyboard

  private key(e: KeyboardEvent): void {
    if (!this.isOpen || e.isComposing) return;
    if (e.key === 'Escape') {
      if (!this.shelf?.back()) this.close();
    } else if (!this.shelf?.key(e)) return;
    e.preventDefault();
  }
}
