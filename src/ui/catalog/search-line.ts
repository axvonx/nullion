import type { LayerId } from '#src/core/layers';
import { catalogStore, type CatalogEntry } from '#src/game/catalog';
import { unread } from '#src/game/cabinet-file';
import { text } from '#src/text';
import { button, make, searchBox } from './dom';
import { Results } from './results';

export interface SearchLineOptions {
  /** Opens a result's page, first as the thing looks in `layer`. */
  open(e: CatalogEntry, layer: LayerId | undefined): void;
  /** It began to list something, or stopped. */
  onChange(): void;
}

/**
 * The search at the head of the Card Catalog: the line, a button that lists what is new, and the results of either, which its owner puts in the
 * drawer's place while there are any.
 */
export class SearchLine {
  readonly el = make('div', 'cc-line');
  readonly results: Results;
  private readonly box = searchBox();
  private readonly wipe = button('cc-wipe', () => this.wiped(), text('cabinet.search.clear'));
  private readonly fresh = button('cc-fresh', () => this.turnNew());
  private news = false;

  constructor(private readonly o: SearchLineOptions) {
    this.results = new Results(this.box, (e, layer) => o.open(e, layer));
    this.el.append(make('div', 'cc-line-box', this.box, this.wipe), this.fresh);
    this.box.addEventListener('input', () => {
      this.news = false;
      this.run();
    });
    this.wipe.addEventListener('pointerdown', (e) => e.preventDefault()); // the line keeps the focus, and a phone its keyboard, or its lack of one
    this.list();
  }

  /** Whether the results are what the player looks at. */
  get searching(): boolean {
    return this.news || this.box.value.trim() !== '';
  }

  /** Nothing is searched for, and the drawer is back. */
  clear(): void {
    if (!this.searching && !this.box.value) return;
    this.news = false;
    this.box.value = '';
    this.run();
  }

  /** After the catalog's store changed: the same search again. */
  redraw(): void {
    this.run();
  }

  /** Back to the results from a page. On a phone the list takes the focus: in the line it would raise the keyboard. */
  focus(): void {
    const { list } = this.results, onList = this.news || window.matchMedia('(pointer: coarse)').matches;
    (!onList ? this.box : list.hidden ? this.wipe : list).focus({ preventScroll: true });
  }

  /** The cursor into the line, for the next words to take the place of the last. */
  edit(): void {
    this.box.focus({ preventScroll: true });
    this.box.select();
  }

  private run(): void {
    this.list();
    this.o.onChange();
  }

  private list(): void {
    const all = unread(catalogStore);
    this.news &&= all.length > 0;
    this.fresh.hidden = !all.length;
    this.fresh.textContent = text('cabinet.search.new', { count: all.length });
    this.fresh.setAttribute('aria-pressed', String(this.news));
    this.wipe.hidden = !this.box.value;
    if (this.news) this.results.show(all);
    else if (this.searching) this.results.find(this.box.value);
    else this.results.clear();
  }

  private wiped(): void {
    const pressed = document.activeElement === this.wipe; // by a key: it is about to go, and the focus with it
    this.clear();
    if (pressed) this.box.focus({ preventScroll: true });
  }

  private turnNew(): void {
    this.news = !this.news;
    this.box.value = '';
    this.run();
    if (this.news) this.results.list.focus({ preventScroll: true });
  }
}
