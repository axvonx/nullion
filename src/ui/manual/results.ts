import '@fontsource/caveat/400.css';
import './manual.css';
import type { LayerId } from '../../core/layers';
import { castKeyOf, manualStore, type ManualEntry } from '../../game/manual';
import { layerName } from '../../game/manual-book';
import { sealedCount } from '../../game/manual-file';
import { layerFor, search } from '../../game/manual-search';
import { text } from '../../text';
import { isPlainEnter, make } from './dom';
import { figureOf, stillPicture } from './plate';

/** How many results a search shows, at most: past these it takes another word. */
const MOST = 30;
/** The most a result's picture takes, in CSS px: as .mn-hit-pic in manual.css. */
const PICTURE = [56, 42] as const;

interface Row {
  el: HTMLElement;
  /** All it shows: the same again keeps the element, and with it a loaded picture. */
  face: string;
}

let made = 0;

/**
 * What a search of the Field Manual found, under the line it was typed into: the same list for the manual's own line and for the finder.
 * The line keeps the focus and the arrows go along the list, so it is a combobox; the list can have the focus itself, where the line would raise
 * a phone's keyboard. Of a thing not found, a result says its rumour and a layer that was reached, and nothing else, not even in its attributes.
 */
export class Results {
  readonly el = make('div', 'mn-results');
  readonly list = make('div', 'mn-hits');
  private readonly count = make('span', 'mn-count');
  private readonly sealed = make('span', 'mn-sealed-count');
  /** What is listed: a query, or null for a list that was given. */
  private query: string | null = null;
  private entries: ManualEntry[] = [];
  private rows: Row[] = [];
  private at = 0;

  /** `open`: the player chose one; `layer` is the one it was shown in. */
  constructor(private readonly line: HTMLInputElement, private readonly open: (e: ManualEntry, layer: LayerId | undefined) => void) {
    const { el, list, count } = this;
    list.id = `mn-hits-${made++}`;
    list.tabIndex = 0;
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-label', text('cabinet.search.results'));
    line.setAttribute('aria-controls', list.id);
    count.setAttribute('role', 'status');
    el.append(make('p', 'mn-counts', count, this.sealed), list);
    for (const on of [line, list]) on.addEventListener('keydown', (e) => this.key(e));
    this.clear();
  }

  /** Lists what a query finds. The same query again, after something changed, stays as it is scrolled and keeps the one chosen. */
  find(query: string): void {
    const all = search(query, manualStore), shown = all.slice(0, MOST), again = !this.el.hidden && query === this.query;
    this.query = query;
    this.lay(shown, again, !all.length ? text('cabinet.search.none') : all.length > MOST ? text('cabinet.search.first', { count: all.length, shown: MOST }) : pages(all.length));
  }

  /** Lists these, all of them. */
  show(entries: ManualEntry[]): void {
    const again = !this.el.hidden && this.query === null;
    this.query = null;
    this.lay(entries, again, pages(entries.length));
  }

  clear(): void {
    this.el.hidden = true;
    this.query = null;
    this.entries = [];
    this.rows = [];
    this.list.replaceChildren();
    this.count.textContent = '';
    this.mark();
  }

  private lay(entries: ManualEntry[], again: boolean, said: string): void {
    const { list } = this, was = again ? this.entries[this.at] : undefined, stay = was ? entries.indexOf(was) : 0, had = new Map(this.entries.map((e, i) => [e, this.rows[i]!]));
    const top = again ? list.scrollTop : 0, sealed = sealedCount(manualStore);
    this.el.hidden = false;
    if (this.count.textContent !== said) this.count.textContent = said; // the same again is not read out again
    this.sealed.hidden = sealed === 0;
    this.sealed.textContent = sealed === 1 ? text('cabinet.search.sealed-one') : text('cabinet.search.sealed', { count: sealed });
    this.entries = entries;
    this.rows = entries.map((e) => this.row(e, had.get(e)));
    this.rows.forEach((r, i) => (r.el.id = `${list.id}-${i}`)); // by its place: a name in it would tell what is not found
    list.hidden = !entries.length;
    list.replaceChildren(...this.rows.map((r) => r.el));
    list.scrollTop = top;
    this.at = stay >= 0 ? stay : Math.min(this.at, Math.max(0, entries.length - 1));
    this.mark();
  }

  private row(e: ManualEntry, had: Row | undefined): Row {
    const layer = layerFor(e, this.query ?? '', manualStore), figure = figureOf(e, layer), face = [layer, figure && (castKeyOf(figure) ?? figure.layer)].join('|');
    if (had?.face === face) return had;
    const pic = make('span', 'mn-hit-pic', figure ? stillPicture(figure, ...PICTURE) : '?');
    pic.setAttribute('aria-hidden', 'true');
    const words = make('span', 'mn-hit-words', make('span', 'mn-hit-name', figure ? e.name : text('cabinet.page.not-found')));
    if (!figure && e.rumour) words.append(make('span', 'mn-pencil', e.rumour));
    const row = make('div', figure ? 'mn-hit' : 'mn-hit is-unfound', pic, words);
    if (layer) row.append(make('span', 'mn-hit-layer', layerName(layer)));
    row.setAttribute('role', 'option');
    row.addEventListener('click', () => this.press(e));
    return { el: row, face };
  }

  // ---- the one chosen

  /** Opens the one that is marked, the first unless the player went on from it; nothing when nothing is listed. */
  choose(): void {
    const e = this.entries[this.at];
    if (e) this.open(e, layerFor(e, this.query ?? '', manualStore));
  }

  private press(e: ManualEntry): void {
    this.at = this.entries.indexOf(e);
    this.mark();
    this.choose();
  }

  private mark(): void {
    const on = this.rows[this.at]?.el;
    this.rows.forEach((r) => r.el.setAttribute('aria-selected', String(r.el === on)));
    this.line.setAttribute('aria-expanded', String(on !== undefined));
    for (const e of [this.line, this.list])
      if (on) e.setAttribute('aria-activedescendant', on.id);
      else e.removeAttribute('aria-activedescendant');
  }

  private key(e: KeyboardEvent): void {
    if (e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
    const last = this.rows.length - 1, ends: Record<string, number> = e.currentTarget === this.list ? { Home: 0, End: last } : {}; // in the line they are the cursor's
    if (e.key === 'Enter') {
      e.preventDefault(); // or it would press the button that gets the focus next
      if (isPlainEnter(e)) this.choose();
      return;
    }
    const ways: Record<string, number> = { ArrowDown: this.at + 1, ArrowUp: this.at - 1, ...ends }, to = ways[e.key];
    if (to === undefined) return;
    e.preventDefault();
    if (last < 0) return;
    this.at = Math.min(last, Math.max(0, to));
    this.mark();
    this.rows[this.at]!.el.scrollIntoView({ block: 'nearest' });
  }
}

const pages = (count: number): string => (count === 1 ? text('cabinet.search.one') : text('cabinet.search.count', { count }));
