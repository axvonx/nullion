import '@fontsource/caveat/400.css';
import '@fontsource/courier-prime/700.css';
import './termes.css';
import './manual.css';
import { sound } from '../../audio/sound';
import { enforce } from '../../core/enforce';
import { STACK_ORDER, type LayerId } from '../../core/layers';
import { castKeyOf, MANUAL_RARITIES, manualEntryById, manualStore, type ManualEntry, type ManualSighting } from '../../game/manual';
import { layerName, oldName } from '../../game/manual-book';
import { inOrder, visible } from '../../game/manual-file';
import { rarityShare } from '../../game/rarity';
import { reducedMotion } from '../../looks';
import { text } from '../../text';
import { sqSep } from '../dom';
import { button, make, outside } from './dom';
import { fitIn, type LivePlate } from './live';
import { plateCanvas } from './plate';
import { stampDate } from './stamp';

/** The most a 2D drawing, a silhouette and a figure's picture take, in CSS px. */
const DRAWING = [260, 170] as const, GHOST = [260, 190] as const, FIGURE = [58, 44] as const;
/** How long a stamp falls, in ms: as `mn-thunk` in manual.css. */
const THUNK = 300;

const section = (title: string, ...body: (Node | string)[]): Node[] => [make('h3', 'mn-sec', title), make('div', 'mn-said', ...body)];

/** Out of the game. U+FE0E: an arrow of the text, not an emoji. */
const leading = (label: string, url: string): HTMLElement => outside('mn-link mn-out', label, url, `${label}\u00A0↗\uFE0E`);

export interface PageOptions {
  /** The manual's one plate, lent: the page places it, shows things on it and sizes it, and never disposes of it. */
  live: LivePlate;
  /** To another entry's page. */
  go(entryId: string): void;
  /** To the drawer it was taken from. */
  back(): void;
}

/**
 * One entry's page, over all the layers of the stack it lives in: its picture and figures on one leaf, its words on the other,
 * side by side or, on a small screen, one under the other. It fills the box it is put in and scrolls inside it.
 *
 * show() the same entry again whenever the manual store changes: the creature stays as it is turned, and stamps that were wet stay wet.
 * leave() when the page is put away, which lets go of the plate and dries them.
 */
export class ManualPage {
  readonly el = make('article', 'mn-page');
  private readonly mount = make('div', 'mn-mount');
  private readonly plate = make('section', 'mn-leaf mn-plate');
  private readonly words = make('section', 'mn-leaf mn-words');
  /** The entry on show, until leave(). */
  private entry: ManualEntry | null = null;
  /** What the plate shows for it; undefined before it was asked. */
  private key: string | null | undefined;
  /** Its layers whose stamps were wet when it was first shown. */
  private wet: ReadonlySet<LayerId> | null = null;
  /** When each of its stamps began to fall. */
  private readonly thunks = new Map<LayerId, number>();
  /** The layer last picked, by entry. */
  private readonly picked = new Map<string, LayerId>();
  /** Repaints the 2D drawings that move. */
  private readonly moving = new Set<() => void>();
  private raf = 0;

  constructor(private readonly o: PageOptions) {
    const back = button('mn-back', () => o.back(), make('span', '', '◀'), text('cabinet.page.back'));
    back.firstElementChild!.setAttribute('aria-hidden', 'true');
    this.plate.append(this.mount);
    this.el.append(back, this.plate, this.words);
    new ResizeObserver(() => this.fit()).observe(this.mount);
  }

  /** `at`: first as it looks in this layer, if it was found there. */
  show(e: ManualEntry, at?: LayerId): void {
    if (at && manualStore.hasLayer(e.id, at)) this.picked.set(e.id, at);
    if (e !== this.entry) {
      this.forget();
      this.entry = e;
      this.el.scrollTop = this.plate.scrollTop = this.words.scrollTop = 0;
    }
    if (!this.wet && manualStore.isUnread(e.id)) {
      this.wet = new Set(e.sightings.map((s) => s.layer).filter((l) => manualStore.isWet(e.id, l)));
      queueMicrotask(() => manualStore.markRead(e.id)); // the store tells its listeners, who may show this page again
    }
    this.moving.clear();
    if (manualStore.isFound(e.id)) this.found(e);
    else this.blank(e);
    this.play();
  }

  leave(): void {
    this.forget();
    this.moving.clear();
    this.play();
    this.o.live.show(null, '');
  }

  private forget(): void {
    this.entry = null;
    this.key = undefined;
    this.wet = null;
    this.thunks.clear();
  }

  // ---- the leaves

  private found(e: ManualEntry): void {
    const all = e.sightings.filter((s) => STACK_ORDER.includes(s.layer)), seen = all.filter((s) => manualStore.hasLayer(e.id, s.layer));
    const s = seen.find((x) => x.layer === this.picked.get(e.id)) ?? seen[0] ?? all[0];
    enforce(s, `Field Manual: ${e.id} lives in no layer of the stack`);
    this.el.setAttribute('aria-label', e.name);
    const key = castKeyOf(s);
    if (key) this.picture('is-room');
    else this.picture('is-drawn', plateCanvas(s, ...DRAWING, 'sprite', this.moving));
    this.enliven(key ?? null, e.name);
    const caption = make('p', 'mn-caption', text('cabinet.page.caption', { name: e.name, layer: layerName(s.layer) }));
    this.lay(e.term ?? '', [caption, this.figures(e, all, s), this.rarity(e)], this.sections(e, s));
  }

  /** A page not found yet: the silhouette from the shallowest layer reached, and the rumour. Where none is reached it is sealed, rumour and all. */
  private blank(e: ManualEntry): void {
    const s = e.sightings.find((x) => STACK_ORDER.includes(x.layer) && manualStore.hasReached(x.layer)), nothing = text('cabinet.page.blank');
    this.el.setAttribute('aria-label', nothing);
    if (s) this.picture('is-ghost', plateCanvas(s, ...GHOST, 'silhouette', this.moving));
    else this.picture('is-sealed', text('cabinet.page.sealed'));
    this.enliven(null, '');
    this.lay('???', [], [make('p', 'mn-blank', nothing), ...(s && e.rumour ? [make('p', 'mn-pencil mn-rumour', e.rumour)] : [])]);
  }

  /** Puts a page's parts on its two leaves. The mount never leaves its place, so what is turned or has the focus there keeps it. */
  private lay(corner: string, plate: Node[], words: Node[]): void {
    const chosen = [...this.plate.querySelectorAll('.mn-fig')].findIndex((f) => f === document.activeElement);
    for (const n of [...this.plate.childNodes]) if (n !== this.mount) n.remove();
    this.mount.before(this.head(corner, text('cabinet.page.head')));
    this.mount.after(...plate);
    this.words.replaceChildren(this.head(text('cabinet.page.head'), corner), ...words);
    this.plate.querySelectorAll<HTMLElement>('.mn-fig')[chosen]?.focus({ preventScroll: true });
  }

  private head(left: string, right: string): HTMLElement {
    return make('div', 'mn-head', make('span', '', left), make('span', '', right));
  }

  // ---- the picture

  /** What lies in the mount beside the plate: a drawing, or nothing. */
  private picture(kind: 'is-room' | 'is-drawn' | 'is-ghost' | 'is-sealed', ...body: (Node | string)[]): void {
    const { mount } = this, { live } = this.o;
    mount.className = `mn-mount ${kind}`;
    for (const n of [...mount.childNodes]) if (n !== live.el) n.remove();
    mount.append(...body);
    if (kind === 'is-room' && live.el.parentNode !== mount) mount.append(live.el);
  }

  private enliven(key: string | null, alt: string): void {
    if (key !== this.key) this.o.live.show(key, alt);
    this.key = key;
    this.fit();
  }

  private fit(): void {
    if (this.key) fitIn(this.mount, this.o.live);
  }

  /** Repaints while a 2D drawing is on show, and only then. */
  private play(): void {
    cancelAnimationFrame(this.raf);
    if (!this.moving.size) return;
    this.raf = requestAnimationFrame(() => {
      for (const paint of this.moving) paint();
      this.play();
    });
  }

  private figures(e: ManualEntry, all: ManualSighting[], shown: ManualSighting): HTMLElement {
    const row = make('div', 'mn-figs');
    for (const s of all) {
      const seen = manualStore.hasLayer(e.id, s.layer), box = make('span', 'mn-fig-box');
      const fig = button('mn-fig', () => this.pick(e, s.layer), box);
      fig.disabled = !seen;
      if (this.isSealed(e, s.layer)) {
        fig.classList.add('is-sealed');
        fig.append(text('cabinet.page.sealed'));
      } else {
        box.append(plateCanvas(s, ...FIGURE, seen ? 'sprite' : 'silhouette', this.moving));
        fig.classList.add(!seen ? 'is-unseen' : castKeyOf(s) ? 'is-room' : 'is-drawn');
        fig.append(`${layerName(s.layer)}${seen ? '' : ' ?'}`);
      }
      if (seen) fig.setAttribute('aria-pressed', String(s === shown));
      row.append(fig);
    }
    return row;
  }

  private pick(e: ManualEntry, layer: LayerId): void {
    this.picked.set(e.id, layer);
    this.show(e);
  }

  /** A layer the player has not reached. An older save can have something found in one, which is no secret then. */
  private isSealed(e: ManualEntry, layer: LayerId): boolean {
    return !manualStore.hasReached(layer) && !manualStore.hasLayer(e.id, layer);
  }

  /** Pencilled under the figures, the word gone over with a highlighter. */
  private rarity(e: ManualEntry): HTMLElement {
    const p = make('p', 'mn-pencil mn-rarity', make('span', `mn-hl is-${e.rarity}`, MANUAL_RARITIES[e.rarity].label.toLowerCase()));
    p.append(sqSep(), rarityShare(e.rarity));
    return p;
  }

  // ---- the words

  private sections(e: ManualEntry, s: ManualSighting): Node[] {
    const { link, takes } = e, out: Node[] = [make('h3', 'mn-name', e.name)];
    if (e.also !== undefined) out.push(make('p', 'mn-also', text('cabinet.page.also', { name: oldName(e.also) })));
    out.push(...section(text('cabinet.page.description'), e.blurb));
    out.push(...section(text('cabinet.page.note'), e.note, ...(link ? [make('br'), leading(link.label, link.url)] : [])));
    if (takes) out.push(...section(text('cabinet.page.takes'), takes.url === undefined ? takes.text : leading(takes.text, takes.url)));
    if (e.bugs) out.push(...section(text('cabinet.page.bugs'), e.bugs));
    const also = this.seeAlso(e);
    if (also.length) out.push(...section(text('cabinet.page.see-also'), ...also));
    const foot = this.stamp(e, s.layer);
    if (foot) out.push(foot);
    return out;
  }

  /**
   * Links to the pages it refers to: what is found by its name, in the order written. Of the rest, those with a card in some drawer, all
   * alike and in the drawers' order, so that nothing tells which they are.
   */
  private seeAlso(e: ManualEntry): (Node | string)[] {
    const others = (e.seeAlso ?? []).map((id) => {
      const other = manualEntryById(id);
      enforce(other, `Field Manual: ${e.id} sees also unknown entry ${id}`);
      return other;
    });
    const isFound = (x: ManualEntry) => manualStore.isFound(x.id), rest = others.filter((x) => !isFound(x) && visible(x, manualStore)).sort(inOrder(manualStore));
    return [...others.filter(isFound), ...rest].flatMap((x, i) => [i ? ', ' : '', button('mn-link', () => this.o.go(x.id), isFound(x) ? x.name : text('cabinet.page.not-found'))]);
  }

  /** The date it was first seen in a layer, and during what; none where it was not. */
  private stamp(e: ManualEntry, layer: LayerId): HTMLElement | null {
    const first = manualStore.firstSeen(e.id, layer);
    if (!first) return null;
    const stamp = make('div', 'mn-stamp', first.at === null ? text('cabinet.page.logged') : stampDate(first.at)), foot = make('div', 'mn-foot', stamp);
    if (this.wet?.has(layer)) {
      const now = performance.now(), began = this.thunks.get(layer) ?? now;
      stamp.classList.add('is-wet');
      if (!this.thunks.has(layer)) {
        this.thunks.set(layer, now);
        sound.stackCrunch(layer);
      }
      // Marking the page read shows it again before the stamp has fallen: the new one falls too.
      if (now - began < THUNK && !reducedMotion()) stamp.classList.add('is-thunk');
    }
    // As if by hand: a little off, always the same for the same stamp, and never off the page.
    const off = (what: string, from: number, to: number) => from + hash01(`${e.id}|${layer}|${what}`) * (to - from);
    stamp.style.setProperty('--x', `${Math.round(off('sx', -12, 12))}px`);
    stamp.style.setProperty('--r', `${off('sr', -8, -2.5).toFixed(1)}deg`);
    if (first.prompt) {
      const during = make('p', 'mn-pencil mn-found', text('cabinet.page.found-during', { prompt: first.prompt.toLowerCase() }));
      during.style.setProperty('--x', `${Math.round(off('fx', -7, 7))}px`);
      during.style.setProperty('--r', `${off('fr', -1.6, 1.2).toFixed(1)}deg`);
      foot.append(during);
    }
    return foot;
  }
}

/** 0 to 1, always the same for a string. */
function hash01(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000;
}
