import { sound } from '#src/audio/sound';
import { enforce } from '#src/core/enforce';
import { STACK_ORDER, type LayerId } from '#src/core/layers';
import { catalogEntryById, catalogStore, type CatalogEntry } from '#src/game/catalog';
import { homeLayer } from '#src/game/catalog-layers';
import { drawers, type Drawer, type Filing } from '#src/game/cabinet-file';
import { text } from '#src/text';
import { INTRO } from './card';
import { make, Switch } from './dom';
import { DrawerView, type Order } from './drawer';
import type { LivePlate } from './live';
import { CatalogPage } from './page';
import { readPlace, writePlace } from './place';
import { SearchLine } from './search-line';
import { Wheel } from './wheel';

/** Where the wheel stands beside the drawer, and a page's two leaves side by side: as in catalog.css. */
const WIDE = '(min-width: 901px) and (min-height: 521px)';

/**
 * What the Card Catalog shows once it is open: the wheel that chooses a drawer, the drawer, and a page over both. It passes the one plate
 * between the lifted card and the page, and remembers where the player is.
 */
export class Cabinet {
  readonly el = make('div', 'cc-cabinet');
  private readonly desk = make('div', 'cc-desk');
  private readonly cover = make('div', 'cc-cover');
  private readonly filings: Switch<Filing>;
  private readonly drawer: DrawerView;
  private readonly search: SearchLine;
  private readonly page: CatalogPage;
  private readonly wide = window.matchMedia(WIDE);
  private readonly life = new AbortController();
  private wheel: Wheel | null = null;

  private how: Filing = 'layer';
  private by: Order = 'name';
  private all: Drawer[] = [];
  private at = 0;
  /** The layer whose drawer was open last, whatever the filing is now. */
  private layer: LayerId = STACK_ORDER[0]!;
  /** The page that is open. */
  private entry: CatalogEntry | null = null;
  /** The card that was lifted when the page was opened, which comes back after it. */
  private under: CatalogEntry | null = null;

  /** `live`: the catalog's one plate, lent. */
  constructor(live: LivePlate) {
    this.filings = new Switch<Filing>('cc-filing', text('cabinet.filing.label'), [['layer', text('cabinet.filing.layer')], ['name', text('cabinet.filing.name')], ['rarity', text('cabinet.filing.rarity')]], (how) => this.file(how));
    this.drawer = new DrawerView({ live, open: (e) => this.turnTo(e, this.how === 'layer' ? this.layer : undefined), sort: (by) => this.sort(by) });
    this.page = new CatalogPage({ live, go: (id) => this.turnTo(known(id)), back: () => this.back() });
    this.search = new SearchLine({ open: (e, layer) => this.turnTo(e, layer), onChange: () => this.sift() });
    this.desk.append(make('div', 'cc-top', this.search.el, this.filings.el), make('div', 'cc-place', this.drawer.el, this.search.results.el));
    this.cover.append(this.page.el);
    this.cover.hidden = true;
    this.el.append(this.desk, this.cover);
    void sound.drawers.want(); // for a place that is tried in vain
    this.wide.addEventListener('change', () => this.standWheel(), { signal: this.life.signal });
  }

  /**
   * Goes to an entry's page; else to the drawer of `layer`, where the player is; else to where the catalog was left, the first time to the first
   * drawer they have reached. A layer without a drawer (the Void's) counts as none.
   */
  open(entryId?: string, layer?: LayerId): void {
    const here = STACK_ORDER.find((l) => l === layer);
    if (entryId !== undefined) {
      const e = known(entryId);
      this.goTo(drawerFor(e, here));
      this.turnTo(e, here);
      return;
    }
    if (here) return this.goTo(here);
    const left = readPlace(), e = left.entry === null ? undefined : catalogEntryById(left.entry); // an entry can have gone with a new version
    this.goTo(left.layer ?? STACK_ORDER.find((l) => catalogStore.hasReached(l))!);
    if (e) this.turnTo(e);
  }

  /** One step back: from the page to its card or to the results, from the card or the results to the drawer. False when there is nothing left to step back from. */
  back(): boolean {
    if (this.entry) {
      this.shut();
      this.redraw(); // its dot is gone
      if (this.under && this.all[this.at]!.entries.includes(this.under)) this.drawer.liftItem(this.under);
      else this.focus();
      this.under = null;
      this.remember();
      return true;
    }
    if (this.drawer.lifted !== null) this.drawer.lower();
    else if (this.search.searching) this.search.clear();
    else return false;
    return true;
  }

  /** Puts the cursor in the search line, from a page too. */
  find(): void {
    if (this.entry) this.back();
    this.search.edit();
  }

  /** Right and left, wherever the focus is but in the search line, go to the next card and the one before. True if it took the key. */
  key(e: KeyboardEvent): boolean {
    if (this.entry || this.drawer.lifted === null || e.altKey || e.ctrlKey || e.metaKey) return false;
    if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.target instanceof HTMLInputElement) return false;
    this.drawer.step(e.key === 'ArrowRight' ? 1 : -1);
    return true;
  }

  /** The keyboard begins on the page if one is open, else with the results of a search, else on the wheel. */
  focus(): void {
    if (!this.entry && this.search.searching) this.search.focus();
    else (this.entry ? this.page.el.querySelector<HTMLElement>('.cc-back') : this.wheel?.el)?.focus({ preventScroll: true });
  }

  /** After the catalog's store changed: all of it again, in its place. */
  redraw(): void {
    const { id } = this.all[this.at]!, was = this.all;
    this.all = drawers(this.how, catalogStore);
    const at = this.all.findIndex((d) => d.id === id);
    this.at = at < 0 ? Math.min(this.at, this.all.length - 1) : at;
    const ids = (ds: Drawer[]) => ds.map((d) => d.id).join('|');
    if (ids(was) === ids(this.all)) this.wheel!.update(this.all); // and goes on turning
    else this.wheel!.reset(this.all, this.at);
    this.showDrawer();
    this.search.redraw();
    if (this.entry) this.page.show(this.entry);
  }

  dispose(): void {
    this.shut();
    this.drawer.dispose();
    this.wheel?.dispose();
    this.life.abort();
    this.el.remove();
  }

  // ---- drawers

  /** To the drawer of a layer, with nothing lifted from it and no page open. */
  private goTo(layer: LayerId): void {
    this.shut();
    this.under = null;
    this.drawer.lower();
    this.search.clear();
    this.how = 'layer';
    this.layer = layer;
    this.fill(STACK_ORDER.indexOf(layer));
  }

  private file(how: Filing): void {
    this.search.clear();
    if (how === this.how) return;
    this.how = how;
    const { lifted } = this.drawer, all = drawers(how, catalogStore), home = how === 'layer' ? STACK_ORDER.indexOf(this.layer) : 0;
    const thing = lifted === INTRO ? null : lifted, holds = (d: Drawer) => thing !== null && d.entries.includes(thing);
    const at = holds(all[home]!) ? home : all.findIndex(holds);
    this.fill(at < 0 ? home : at);
  }

  private sort(by: Order): void {
    this.by = by;
    this.showDrawer();
  }

  /** The wheel anew, stopped at a drawer, and that drawer. */
  private fill(at: number): void {
    this.all = drawers(this.how, catalogStore);
    enforce(this.all[at], `Card Catalog: no drawer ${at} when filed by ${this.how}`);
    this.at = at;
    this.filings.set(this.how);
    this.standWheel();
    this.arrive();
  }

  private arrive(): void {
    if (this.how === 'layer') this.layer = STACK_ORDER[this.at]!;
    this.showDrawer();
    this.remember();
  }

  private showDrawer(): void {
    this.drawer.show(this.all[this.at]!, this.by);
  }

  /** A wheel for this filing and this screen, in the place of the last. */
  private standWheel(): void {
    const had = this.wheel, focused = had?.el === document.activeElement;
    this.wheel = new Wheel({ drawers: this.all, at: this.at, across: !this.wide.matches, blankEnd: this.how === 'layer', onRest: (i) => this.rest(i) });
    if (had) {
      had.el.replaceWith(this.wheel.el);
      had.dispose();
    } else this.desk.append(this.wheel.el);
    if (focused) this.wheel.el.focus({ preventScroll: true });
  }

  /** The wheel stopped at another drawer. */
  private rest(i: number): void {
    this.at = i;
    this.drawer.lower();
    this.search.clear();
    this.arrive();
  }

  /** The results of a search lie in the drawer's place while there are any, and a lifted card would be under them. */
  private sift(): void {
    const { searching } = this.search;
    if (searching) this.drawer.lower();
    this.desk.classList.toggle('is-searching', searching);
    if (!searching && this.search.results.el.contains(document.activeElement)) this.focus(); // they had it, and are gone
  }

  // ---- the page

  /** Opens a page, first as the thing looks in `layer`. */
  private turnTo(e: CatalogEntry, layer?: LayerId): void {
    if (!this.entry) {
      const { lifted } = this.drawer;
      this.under = lifted === INTRO ? null : lifted;
      this.drawer.lower(); // it gives up the plate
    }
    this.entry = e;
    this.cover.hidden = false;
    this.el.classList.add('has-page');
    this.desk.inert = true;
    this.page.show(e, layer);
    this.focus();
    this.remember();
  }

  private shut(): void {
    if (!this.entry) return;
    this.entry = null;
    this.page.leave();
    this.cover.hidden = true;
    this.el.classList.remove('has-page');
    this.desk.inert = false;
  }

  private remember(): void {
    writePlace({ layer: this.layer, entry: this.entry?.id ?? null });
  }
}

function known(id: string): CatalogEntry {
  const e = catalogEntryById(id);
  enforce(e, `Card Catalog: no entry ${id}`);
  return e;
}

/** The drawer a thing's page lies on when it was not taken from one: the player's if the thing lives there, else the first of its layers they have reached, its home first. */
function drawerFor(e: CatalogEntry, here: LayerId | undefined): LayerId {
  const home = homeLayer(e), layers = [here, home, ...STACK_ORDER].filter((l): l is LayerId => l !== undefined && e.sightings.some((s) => s.layer === l));
  return layers.find((l) => catalogStore.hasReached(l)) ?? home;
}
