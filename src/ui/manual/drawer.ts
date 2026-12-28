import { STACK_ORDER } from '../../core/layers';
import { enforce } from '../../core/enforce';
import { castKeyOf, manualStore, type ManualEntry } from '../../game/manual';
import { letter, order, type Drawer } from '../../game/manual-file';
import { STILL, stuck, STUCK_SECS } from '../../game/stuck';
import { reducedMotion } from '../../looks';
import { text } from '../../text';
import { manualIconSvg } from '../manual-icon';
import { INTRO, LiftedCard, type Item } from './card';
import { button, make, Switch } from './dom';
import type { LivePlate } from './live';
import { figureOf, stillPicture } from './plate';
import { howToReach } from './reach';
import { LetterStrip } from './strip';
import { playStuck } from './stuck-sound';

export type Order = 'name' | 'rarity';

/** The most a card's picture takes, in CSS px: as .mn-it-pic in manual.css. */
const PICTURE = [88, 66] as const;
/** What a card brought into view keeps free above it, in CSS px: its letter stands out over its edge. */
const ABOVE = 10;
/** A letter counts as reached this far before its card is at the top, in CSS px. */
const NEAR = 60;
/** How far a card's place gives when it is tried and nothing was found for it yet: in CSS px for each inch of a drawer. */
const GIVES = 8;
/** Its steps, evenly over that time; the first and the last are where it lies. */
const STUCK_STEPS: Keyframe[] = Array.from({ length: 71 }, (_, i) => {
  const { out, x, turn } = stuck((i / 70) * STUCK_SECS);
  return { transform: `translate(${(x * GIVES * 2).toFixed(2)}px, ${(-out * GIVES).toFixed(2)}px) rotate(${(turn * 50).toFixed(2)}deg)` };
});
const STILL_STEPS: Keyframe[] = [0, 1].map(() => ({ transform: `translateY(${-STILL.out * GIVES}px)` }));

export interface DrawerOptions {
  /** The manual's one plate, lent to the lifted card. Whoever wants it lowers the card first. */
  live: LivePlate;
  /** Opens a thing's page. */
  open(e: ManualEntry): void;
  /** The player wants its cards in this order. */
  sort(by: Order): void;
}

interface Laid {
  el: HTMLButtonElement;
  /** All it shows: the same again keeps the element, and with it the focus and a loaded picture. */
  face: string;
}

/** One drawer tipped out: its name, a grid of its cards, the letters down the side, and the card lifted from it. */
export class DrawerView {
  readonly el = make('div', 'mn-drawer');
  private readonly name = make('h2', 'mn-drawer-name');
  private readonly sorts: Switch<Order>;
  private readonly grid = make('div', 'mn-grid');
  private readonly strip = new LetterStrip((i) => this.runTo(i));
  private readonly card: LiftedCard;
  private drawer: Drawer | null = null;
  private by: Order = 'name';
  /** Its cards as they lie. */
  private items: Item[] = [];
  private laid = new Map<Item, Laid>();
  /** Until when each that was tried in vain still shakes. */
  private readonly tried = new Map<Item, number>();
  private readonly said = make('p', 'mn-stuck');
  /** The first card of each letter on the strip, by its place among the cards. */
  private stops: number[] = [];
  private up: Item | null = null;
  /** How far down the letter last chosen brought the cards. As long as they lie there it is the one marked: near the foot it may not reach the top. */
  private chosen: number | null = null;

  constructor(o: DrawerOptions) {
    this.sorts = new Switch<Order>('mn-sort', text('cabinet.sort.label'), [['name', text('cabinet.sort.name')], ['rarity', text('cabinet.sort.rarity')]], (by) => o.sort(by));
    this.card = new LiftedCard({ live: o.live, open: (e) => o.open(e), step: (by) => this.step(by), lower: () => this.lower() });
    const body = make('div', 'mn-drawer-body', this.grid, this.strip.el, this.strip.large, this.card.el);
    this.el.append(make('div', 'mn-drawer-head', this.name, this.sorts.el), body, this.said);
    this.said.setAttribute('role', 'status');
    this.grid.addEventListener('scroll', () => this.mark(), { passive: true });
  }

  /** The card that is lifted. */
  get lifted(): Item | null {
    return this.up;
  }

  /** The same drawer again, after something changed, stays as it is scrolled; a lifted card stays up as long as it lies in the drawer shown. */
  show(d: Drawer, by: Order): void {
    const again = this.drawer?.id === d.id && this.by === by, top = again ? this.grid.scrollTop : 0;
    this.drawer = d;
    this.by = by;
    if (!again) this.chosen = null;
    this.name.textContent = d.name;
    this.items = [...(d.id === STACK_ORDER[0] ? [INTRO] as const : []), ...order(d, by, manualStore)];
    const found = d.entries.filter((e) => manualStore.isFound(e.id));
    this.sorts.el.hidden = new Set(found.map((e) => e.rarity)).size < 2;
    this.sorts.set(by);
    this.lay(d, found.length);
    this.grid.scrollTop = top;
    this.mark();
    const at = this.up === null ? -1 : this.items.indexOf(this.up);
    if (at < 0 || at >= this.liftable) this.lower();
    else this.raise(at, !again);
  }

  /** Lifts the card at a place among those shown. */
  lift(i: number): void {
    enforce(i >= 0 && i < this.liftable, `Field Manual: no card ${i} to lift in the drawer ${this.drawer?.id}`);
    this.raise(i, true);
  }

  /** Lifts a thing's card. */
  liftItem(item: Item): void {
    this.lift(this.items.indexOf(item));
  }

  /** Puts the lifted card back, if there is one, and lets go of the plate. */
  lower(): void {
    if (this.up === null) return;
    const from = this.laid.get(this.up)?.el, focused = this.card.el.contains(document.activeElement);
    this.up = null;
    this.card.hide();
    this.grid.style.removeProperty('--under');
    this.grid.querySelector('.is-lifted')?.classList.remove('is-lifted');
    if (focused) from?.focus({ preventScroll: true });
  }

  /** Lets go of the plate too. */
  dispose(): void {
    this.lower();
    this.card.dispose();
    this.strip.dispose();
  }

  /** How many of its cards can be lifted: those found, which lie first. */
  private get liftable(): number {
    return this.items.filter((item) => item === INTRO || manualStore.isFound(item.id)).length;
  }

  /** From the lifted card to the next, or the one before; at either end it stays. */
  step(by: 1 | -1): void {
    if (this.up === null) return;
    const to = this.items.indexOf(this.up) + by;
    if (to >= 0 && to < this.liftable) this.lift(to);
  }

  private raise(i: number, view: boolean): void {
    const item = this.items[i]!, { el } = this.laid.get(item)!;
    this.up = item;
    this.grid.querySelector('.is-lifted')?.classList.remove('is-lifted');
    el.classList.add('is-lifted');
    this.card.show({ item, figure: item === INTRO ? null : figureOf(item, this.drawer!.id), first: i === 0, last: i === this.liftable - 1 });
    const { grid } = this, under = this.card.el.offsetHeight;
    grid.style.setProperty('--under', `${under}px`); // so that the last row can come out from under it
    if (!view) return;
    const top = el.offsetTop - ABOVE, foot = el.offsetTop + el.offsetHeight + ABOVE, room = grid.clientHeight - under;
    const to = foot > grid.scrollTop + room ? foot - room : grid.scrollTop, at = Math.min(top, to); // just into view; the top of it, where there is no room for all
    if (at !== grid.scrollTop) grid.scrollTo({ top: at, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }

  /** Nothing was found for this place yet: it is pulled at, shakes and slams shut. */
  private strain(item: Item, el: HTMLElement): void {
    const now = performance.now(), still = reducedMotion(), ms = (still ? STILL.secs : STUCK_SECS) * 1000;
    if (now < (this.tried.get(item) ?? 0)) return;
    this.tried.set(item, now + ms);
    this.lower();
    el.animate(still ? STILL_STEPS : STUCK_STEPS, ms);
    playStuck(0, still);
    this.said.textContent = text('cabinet.drawer.stuck');
  }

  // ---- the cards

  private lay(d: Drawer, found: number): void {
    const { grid } = this, focused = [...this.laid].find(([, c]) => c.el === document.activeElement)?.[0];
    const letters = this.by === 'name' ? d.entries.slice(0, found).map(letter) : [], set = [...new Set(letters)], lead = this.items.length - d.entries.length;
    this.stops = set.length < 2 ? [] : set.map((l) => letters.indexOf(l) + lead);
    this.strip.set(set);
    this.el.classList.toggle('has-strip', set.length > 1);
    const laid = new Map(this.items.map((item, i): [Item, Laid] => [item, this.make(item, d, this.stops.includes(i))]));
    this.laid = laid;
    const body: HTMLElement[] = d.sealed ? [sealed(d)] : laid.size ? [...laid.values()].map((c) => c.el) : [make('p', 'mn-empty', text('cabinet.drawer.empty'))];
    // Only what changed is moved: a card taken out of the page and put back would lose the focus.
    const stay = new Set<Element>(body);
    for (const c of [...grid.children]) if (!stay.has(c)) c.remove();
    body.forEach((el, i) => grid.children[i] !== el && grid.insertBefore(el, grid.children[i] ?? null));
    if (focused) laid.get(focused)?.el.focus({ preventScroll: true });
  }

  private make(item: Item, d: Drawer, tab: boolean): Laid {
    const figure = item === INTRO ? null : figureOf(item, d.id), isNew = item !== INTRO && manualStore.isUnread(item.id);
    const face = [d.id, item === INTRO || (figure && (castKeyOf(figure) ?? figure.layer)), isNew, tab].join('|'), had = this.laid.get(item);
    if (had?.face === face) return had;
    const el = button('mn-it', () => (item === INTRO || figure ? this.liftItem(item) : this.strain(item, el)));
    if (item === INTRO) el.append(make('span', 'mn-it-pic', manualIconSvg(56)), make('span', 'mn-it-name', text('cabinet.intro.tag')));
    else if (!figure) {
      // Whatever is on this card a player could read, so there is nothing.
      el.classList.add('is-unfound');
      el.setAttribute('aria-label', text('cabinet.page.not-found'));
      el.append(make('span', 'mn-it-pic', '?'));
    } else {
      el.classList.add(`is-${item.rarity}`);
      el.append(make('span', `mn-it-pic${castKeyOf(figure) ? '' : ' is-drawn'}`, stillPicture(figure, ...PICTURE)), make('span', 'mn-it-name', item.name));
      if (tab) el.append(hidden('b', 'mn-it-tab', letter(item)));
      if (isNew) {
        el.append(hidden('i', 'mn-new'));
        el.setAttribute('aria-label', text('cabinet.card.new', { name: item.name }));
      } else if (tab) el.setAttribute('aria-label', item.name);
    }
    return { el, face };
  }

  // ---- the letters

  private runTo(i: number): void {
    this.grid.scrollTop = this.cardAt(this.stops[i]!).offsetTop - ABOVE;
    this.chosen = this.grid.scrollTop; // as far as it went
  }

  private mark(): void {
    if (!this.stops.length) return;
    if (this.chosen !== null && Math.abs(this.grid.scrollTop - this.chosen) < 1) return;
    this.chosen = null;
    const { grid } = this, y = grid.scrollTop + NEAR;
    let at = 0;
    this.stops.forEach((s, i) => {
      if (this.cardAt(s).offsetTop <= y && this.cardAt(s).offsetTop > this.cardAt(this.stops[at]!).offsetTop) at = i; // of a row, the first
    });
    if (grid.scrollTop > 0 && grid.scrollTop + grid.clientHeight >= grid.scrollHeight - 2) at = this.stops.length - 1;
    this.strip.mark(at);
  }

  private cardAt(i: number): HTMLElement {
    return this.laid.get(this.items[i]!)!.el;
  }
}

const hidden = (tag: 'b' | 'i', className: string, words = ''): HTMLElement => {
  const e = make(tag, className, words);
  e.setAttribute('aria-hidden', 'true');
  return e;
};

function sealed(d: Drawer): HTMLElement {
  return make('div', 'mn-sealed', make('p', '', text('cabinet.sealed.heading')), make('p', '', howToReach(d.id)));
}
