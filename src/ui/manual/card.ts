import { castKeyOf, MANUAL_RARITIES, manualStore, type ManualEntry, type ManualSighting } from '../../game/manual';
import { reducedMotion } from '../../looks';
import { text } from '../../text';
import { hudBookSvg } from '../manual-icon';
import { button, isSecondFinger, make, whenLetGo } from './dom';
import { fitIn, type LivePlate } from './live';
import { plateCanvas } from './plate';

/** The card intro(7), on how to read the manual: the first of the first drawer. It has no page. */
export const INTRO = 'intro';
export type Item = ManualEntry | typeof INTRO;

/** How far a swipe goes to turn to the next card, and how far a press may stray and still be one, in px. */
const SWIPE = 40, TAP = 6;
/** The most a 2D drawing takes, in CSS px. */
const DRAWING = [220, 140] as const;

export interface CardOptions {
  /** The manual's one plate, lent. */
  live: LivePlate;
  /** To the next card, or the one before. */
  step(by: 1 | -1): void;
  lower(): void;
  open(e: ManualEntry): void;
}

export interface Shown {
  item: Item;
  /** How it looks; null for what is not found, which says nothing of it, and for the intro. */
  figure: ManualSighting | null;
  first: boolean;
  last: boolean;
}

/**
 * The card lifted out of a drawer: the creature alive, what it is, and the way to its page. Dragging the creature turns it; a swipe that
 * starts anywhere else goes to the next card. The click that ends either presses nothing.
 */
export class LiftedCard {
  readonly el = make('section', 'mn-card');
  private readonly picture = make('div', 'mn-card-pic');
  private readonly name = make('h3', 'mn-card-name');
  private readonly words = make('div', 'mn-card-words');
  private readonly page: HTMLButtonElement;
  private readonly previous: HTMLButtonElement;
  private readonly next: HTMLButtonElement;
  private item: Item | null = null;
  /** What the picture shows, so that showing the same again leaves the creature as it is turned. */
  private pictured: string | null = null;
  private down: { id: number; x: number; y: number; turns: boolean } | null = null;
  private dragged = false;
  private readonly life = new AbortController();

  constructor(private readonly o: CardOptions) {
    const { el, picture } = this;
    this.page = button('mn-card-open', () => this.item && this.item !== INTRO && o.open(this.item), text('cabinet.card.open'));
    this.previous = button('mn-step', () => o.step(-1), '‹');
    this.previous.setAttribute('aria-label', text('cabinet.card.previous'));
    this.next = button('mn-step', () => o.step(1), '›');
    this.next.setAttribute('aria-label', text('cabinet.card.next'));
    const back = button('mn-step mn-card-back', () => o.lower(), text('cabinet.card.back'));
    el.append(picture, make('div', 'mn-card-text', this.name, this.words), make('div', 'mn-card-keys', this.page, this.previous, back, this.next));
    el.hidden = true;
    el.tabIndex = -1;
    el.setAttribute('role', 'group');
    el.addEventListener('pointerdown', (e) => this.press(e));
    el.addEventListener('pointermove', (e) => this.pull(e));
    el.addEventListener('pointerup', (e) => this.release(e));
    el.addEventListener('click', (e) => {
      if (!this.dragged || e.detail === 0) return; // 0: a key pressed it
      this.dragged = false;
      e.preventDefault();
      e.stopPropagation();
    }, true);
    new ResizeObserver(() => this.fit()).observe(picture);
  }

  show({ item, figure, first, last }: Shown): void {
    const lifts = this.item === null, e = item === INTRO ? null : item, found = figure !== null;
    this.el.hidden = false;
    if (lifts) this.el.classList.toggle('is-lifting', !reducedMotion());
    if (item !== this.item) this.el.scrollTop = 0;
    this.item = item;
    const name = !e ? text('cabinet.intro.name') : found ? e.name : text('cabinet.page.not-found');
    this.name.textContent = name;
    this.el.setAttribute('aria-label', name);
    this.words.replaceChildren(...(!e ? intro() : found ? told(e) : e.rumour ? [make('p', 'mn-pencil', e.rumour)] : []));
    this.page.hidden = !e;
    // Not `disabled`, which would take the focus from the one just pressed.
    this.previous.setAttribute('aria-disabled', String(first));
    this.next.setAttribute('aria-disabled', String(last));
    this.draw(e, figure);
    if (lifts) this.el.focus({ preventScroll: true });
  }

  hide(): void {
    if (this.item === null) return;
    this.item = null;
    this.pictured = null;
    this.down = null;
    this.dragged = false;
    this.el.hidden = true;
    this.picture.replaceChildren();
    this.o.live.show(null, '');
  }

  dispose(): void {
    this.hide();
    this.life.abort();
  }

  private draw(e: ManualEntry | null, figure: ManualSighting | null): void {
    const { live } = this.o, key = figure ? castKeyOf(figure) : undefined, now = !e ? INTRO : !figure ? '?' : `${e.id}|${key ?? figure.layer}`;
    if (now === this.pictured) return;
    this.pictured = now;
    this.picture.className = `mn-card-pic ${!e ? 'is-intro' : !figure ? 'is-ghost' : key ? 'is-room' : 'is-drawn'}`;
    this.picture.replaceChildren(key ? live.el : figure ? plateCanvas(figure, ...DRAWING, 'sprite', new Set()) : e ? make('b', '', '?') : hudBookSvg(112));
    live.show(key ?? null, key && e ? e.name : '');
    this.fit();
  }

  private fit(): void {
    if (this.o.live.el.parentNode === this.picture) fitIn(this.picture, this.o.live);
  }

  // ---- the hand

  private press(e: PointerEvent): void {
    if (isSecondFinger(e, this.down?.id)) return;
    this.down = null;
    this.dragged = false;
    if (e.button !== 0) return;
    this.down = { id: e.pointerId, x: e.clientX, y: e.clientY, turns: e.target instanceof Node && this.o.live.el.contains(e.target) };
    whenLetGo(e.pointerId, () => this.down?.id === e.pointerId && (this.down = null), this.life.signal); // after release(), if it ends on the card
  }

  private pull(e: PointerEvent): void {
    const d = this.down;
    if (d?.id !== e.pointerId || this.dragged || Math.hypot(e.clientX - d.x, e.clientY - d.y) < TAP) return;
    this.dragged = true;
    if (!d.turns) this.el.setPointerCapture(e.pointerId); // so that it ends here, wherever it is let go; not sooner, or no button would be clicked
  }

  private release(e: PointerEvent): void {
    const d = this.down;
    if (d?.id !== e.pointerId) return;
    this.down = null;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.turns && Math.abs(dx) >= SWIPE && Math.abs(dx) > Math.abs(dy)) this.o.step(dx < 0 ? 1 : -1);
  }
}

function told(e: ManualEntry): Node[] {
  const word = make('span', `mn-hl is-${e.rarity}`, MANUAL_RARITIES[e.rarity].label.toLowerCase());
  return [make('p', 'mn-pencil', word), make('p', '', e.blurb)];
}

function intro(): Node[] {
  return [make('p', '', text('cabinet.intro.description')), make('p', '', text('cabinet.intro.logging')), make('p', '', text('cabinet.intro.rarity'))];
}

/** How a thing looks in a layer if it was found there, else where it was found first; null if it was not. */
export function figureOf(e: ManualEntry, layer: string): ManualSighting | null {
  if (!manualStore.isFound(e.id)) return null;
  const seen = e.sightings.filter((s) => manualStore.hasLayer(e.id, s.layer));
  return seen.find((s) => s.layer === layer) ?? seen[0] ?? null;
}
