import '@fontsource/courier-prime/700.css';
import './termes.css';
import './catalog.css';
import type { DrawerSound } from '../../audio/drawers';
import { sound } from '../../audio/sound';
import { enforce } from '../../core/enforce';
import { STACK_ORDER, type LayerId } from '../../core/layers';
import { catalog, homes, HOWS, WHICHES, type How, type Section, type Seeing, type Slot, type Which } from '../../game/catalog-file';
import { Drum } from '../../game/drum';
import { castKeyOf, manualEntryById, manualStore, type ManualEntry, type ManualSighting } from '../../game/manual';
import { layerName, oldName } from '../../game/manual-book';
import { inOrder, unread, visible } from '../../game/manual-file';
import { rarityShare } from '../../game/rarity';
import { reducedMotion } from '../../looks';
import type { Figure, Front, Tab } from '../../render/catalog/front';
import type { Page } from '../../render/catalog/opened';
import { type Name, Panel } from '../../render/catalog/panel';
import type { Picture } from '../../render/catalog/paper';
import { type Grain, stuffFiles } from '../../render/catalog/stuff';
import { type Hit, Wall } from '../../render/catalog/wall';
import { hasModel } from '../../render/models/files';
import { text } from '../../text';
import { manualIconSvg } from '../manual-icon';
import { Bar, BAR } from './bar';
import { button, isSecondFinger, make, outside } from './dom';
import { readPlace, writePlace } from './place';
import { castUrl, figureOf, spriteFor } from './plate';
import { stampDate } from './stamp';
import { playStuck } from './stuck-sound';
import { buzz } from './wheel';

/** What it takes to stand the catalog up; rejects with Missing where that is not to be had. */
export const catalogFiles = (): Promise<Grain> => stuffFiles();

type Openable = Extract<Front, { kind: 'thing' | 'guide' }>;
interface Cell {
  front: Front;
  section: number;
  slot: Slot | null;
}

const seeing: Seeing = {
  isFound: (id) => manualStore.isFound(id),
  hasReached: (l) => manualStore.hasReached(l),
  hasLayer: (id, l) => manualStore.hasLayer(id, l),
  isUnread: (id) => manualStore.isUnread(id),
  isWet: (id, l) => manualStore.isWet(id, l),
  firstLogged: (id) => {
    const all = manualStore.foundLayers(id).flatMap((l) => manualStore.firstSeen(id, l)?.at ?? []);
    return all.length ? Math.min(...all) : null;
  },
};

/** The guide's drawer is no entry of the manual. */
const GUIDE = 'intro';
/** A press that moved less, in px, is a tap; a drawer pulled so far, in px, is out, and past this much of that it opens. */
const TAP = 8, PULLED = 170, ENOUGH = 0.13;
/** px of a swipe over an open drawer that goes to the next, and radians for a px of turning its creature. */
const SWIPE = 40, TURN = 0.011;
/** Of a drag's last so many ms its speed is taken, and it runs on for so many ms. */
const TRAIL = 90, COAST = 260;
/** ms after the last letter typed until it is searched for. */
const TYPED = 220;
/** Of what a locked drawer gives when it is pulled, how much one does under a seal. */
const SEALED = 0.45;
/** What the × at the upper right takes up, in CSS px. */
const CLOSE = 52;

interface Press {
  id: number;
  hit: Hit;
  x: number;
  y: number;
  lastX: number;
  far: number;
  touch: boolean;
  goal: number;
  trail: { t: number; y: number }[];
  pulling: boolean;
  tab: LayerId | null;
  /** Degrees the pointer stands at round the dial. */
  angle: number;
}

/**
 * The Field Manual as a card catalog: a wall of drawers, each of which comes out and unfolds into a creature's page. This is what it means and
 * how it is handled; how it looks is render/catalog. Everything that is only drawn has a button or a line of text of its own here, unseen,
 * for the keyboard and for screen readers.
 */
export class Catalog {
  readonly el = make('div', 'ct');
  private readonly canvas = make('canvas', 'ct-canvas');
  private readonly line = make('input', 'ct-line');
  private readonly grip = make('div', 'ct-drum');
  private readonly keys: Record<'dial' | 'latch' | 'turn', HTMLButtonElement>;
  private readonly said = make('p', 'ct-said');
  private readonly page = make('section', 'ct-page');
  /** What a phone has in place of the dial, the latch, the switch and the drum. */
  private readonly bar = new Bar({ file: (i) => this.file(HOWS[i]!), flip: () => this.flip(), show: (i) => this.show(WHICHES[i]!), goTo: (i) => this.toSection(i) });
  private readonly wall: Wall;
  private readonly watch: ResizeObserver;
  private readonly life = new AbortController();

  private how: How = 'layer';
  private which: Which = 'all';
  private readonly turned: Record<How, boolean> = { layer: false, name: false, rarity: false, date: false };
  private query = '';
  private typing = 0;
  private sections: Section[] = [];
  private starts: number[] = [];
  private cells: Cell[] = [];
  /** The store changed while a drawer was open: the wall is filed again when it is shut. */
  private stale = false;

  private drum = new Drum({ count: 1, pitch: 40 });
  private drumTo = 0;
  /** The drum was turned by hand, and the wall follows it; else it follows the wall. */
  private byDrum = false;
  private drumHand: number | null = null;
  /** The section chosen on the drum, as long as the wall is where that sent it: a row can begin several. */
  private chosen: { section: number; goal: number } | null = null;
  /** The drawer last tried or opened, from where the arrows go on, until the wall is moved. */
  private last = -1;

  /** The page that is out: whose, as it looks in which layer, and which of its stamps were wet when it was opened. */
  private shown: { cell: Openable; entry: ManualEntry | null; layer: LayerId; wet: ReadonlySet<LayerId>; stamped: Set<LayerId> } | null = null;
  /** How a creature was last looked at, where its drawer stands for all of its layers. */
  private readonly looks = new Map<string, LayerId>();
  private afterwards: (() => void) | null = null;
  private press: Press | null = null;
  private sized = '';

  /** `lost`: it cannot be drawn any more, and has to be given up. */
  constructor(grain: Grain, lost: () => void) {
    const { el, canvas, line, grip, said, page } = this, { signal } = this.life;
    this.keys = { dial: button('ct-key', () => this.file(next(HOWS, this.how))), latch: button('ct-key', () => this.show(next(WHICHES, this.which))), turn: button('ct-key', () => this.flip()) };
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'application');
    canvas.setAttribute('aria-label', text('cabinet.wall.label'));
    line.type = 'text';
    line.autocomplete = 'off';
    line.spellcheck = false;
    line.enterKeyHint = 'search';
    for (const [k, v] of Object.entries({ 'aria-label': text('cabinet.search.label'), autocapitalize: 'none', autocorrect: 'off' })) line.setAttribute(k, v);
    grip.tabIndex = 0;
    for (const [k, v] of Object.entries({ role: 'slider', 'aria-orientation': 'vertical', 'aria-label': text('cabinet.wheel.label') })) grip.setAttribute(k, v);
    said.setAttribute('role', 'status');
    page.hidden = true;
    el.append(canvas, line, this.keys.dial, this.keys.latch, this.keys.turn, grip, this.bar.el, page, said);

    this.wall = new Wall(canvas, grain, {
      sound: (name, o) => sound.playDrawer(name as DrawerSound, o),
      glitch: (small) => sound.playDrawerError(small),
      shut: () => this.hasShut(),
      landed: () => this.landed(),
      moved: () => this.place(),
      drum: (ms) => this.turnDrum(ms),
      missing: (e) => reportError(e),
    }, { back: text('cabinet.page.shut') });
    this.wall.calm = reducedMotion();
    canvas.addEventListener('webglcontextlost', () => signal.aborted || lost(), { signal });
    void sound.wantDrawers();

    canvas.addEventListener('pointerdown', (e) => this.down(e), { signal });
    canvas.addEventListener('pointermove', (e) => this.move(e), { signal });
    canvas.addEventListener('pointerup', (e) => this.up(e), { signal });
    canvas.addEventListener('pointercancel', () => this.dropped(), { signal });
    canvas.addEventListener('pointerleave', () => {
      if (this.press) return;
      this.wall.over = -1;
      this.wall.point(0, 0);
      this.wall.wake();
    }, { signal });
    el.addEventListener('wheel', (e) => this.wheel(e), { signal, passive: false });
    this.holdDrum(signal);
    for (const what of ['focus', 'blur'] as const) line.addEventListener(what, () => this.invite(), { signal });
    line.addEventListener('input', () => {
      sound.playDrawer('tick', { gain: 1.3 });
      this.invite();
      this.typed(this.line.value);
    }, { signal });
    this.watch = new ResizeObserver(() => this.fit());
    this.watch.observe(el);
  }

  dispose(): void {
    this.remember();
    this.life.abort();
    clearTimeout(this.typing);
    this.watch.disconnect();
    this.wall.dispose();
    this.el.remove();
  }

  // ---- what its owner asks of it

  /** To an entry's page; else to the drawers of `layer`, where the player is; else to where the manual was left. */
  open(entryId?: string, layer?: LayerId): void {
    this.fit();
    const here = STACK_ORDER.find((l) => l === layer);
    if (entryId !== undefined) return this.goTo(known(entryId), here);
    if (here) return this.toLayer(here);
    const left = readPlace(), e = left.entry === null ? undefined : manualEntryById(left.entry); // an entry can have gone with a new version
    this.toLayer(left.layer ?? STACK_ORDER.find((l) => manualStore.hasReached(l))!);
    if (e && manualStore.isFound(e.id)) this.goTo(e, left.layer ?? undefined);
  }

  /** One step back: from an open drawer to the wall, from a search to all of it. False when there is nothing to step back from. */
  back(): boolean {
    if (this.bar.isUp) this.bar.shut();
    else if (this.shown) this.pushBack();
    else if (this.query || this.line.value) this.search('');
    else return false;
    return true;
  }

  find(): void {
    this.bar.shut();
    const go = () => {
      this.line.focus({ preventScroll: true });
      this.line.select();
    };
    if (this.shown) this.pushBack(go);
    else if (this.wall.out >= 0) this.afterwards = go; // it is on its way back into the wall
    else go();
  }

  focus(): void {
    this.canvas.focus({ preventScroll: true });
  }

  redraw(): void {
    if (this.shown) this.stale = true;
    else this.refresh();
  }

  key(e: KeyboardEvent): boolean {
    const { key, target } = e, { wall } = this;
    if (e.altKey || e.ctrlKey || e.metaKey) return false;
    if (this.shown) {
      if (key === 'ArrowRight' || key === 'ArrowLeft') this.leaf(key === 'ArrowRight' ? 1 : -1);
      else if (key === 'ArrowUp' || key === 'ArrowDown') this.tabBy(key === 'ArrowDown' ? 1 : -1);
      else return false;
      return true;
    }
    if (target instanceof HTMLButtonElement || target === this.grip) return target === this.grip && this.drumKey(key);
    const typing = target === this.line, by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: wall.cols, ArrowUp: -wall.cols }[key];
    if (key === 'Enter') {
      if (this.line.value.trim() !== this.query) this.search(this.line.value); // typed just now
      this.act(wall.picked >= 0 ? wall.picked : this.last >= 0 ? this.last : this.query ? 1 : 0);
    }
    else if (key === 'PageDown' || key === 'PageUp') this.nudge(key === 'PageDown' ? 1 : -1);
    else if (by && !(typing && Math.abs(by) === 1)) this.pick((wall.picked >= 0 ? wall.picked : this.last >= 0 ? this.last : Math.round(wall.at) * wall.cols) + by);
    else if (!typing && [...key].length === 1 && !' /`'.includes(key)) {
      this.line.focus({ preventScroll: true });
      this.line.value += key;
      this.typed(this.line.value);
    } else return false;
    return true;
  }

  // ---- filing

  /** Files the wall. `roll`: its columns turn to where they stop. */
  private lay({ roll = false, row = 0 } = {}): void {
    this.sort();
    this.wall.file(this.cells.map((c) => c.front), { row, roll, answers: this.query !== '' });
    this.settings();
    this.byDrum = false;
    this.chosen = null;
    this.last = -1;
    this.drumTo = this.sectionAt();
    this.drum.reset(this.sections.length, this.drumTo);
    this.announceDrum();
    this.stale = false;
  }

  private sort(): void {
    const { how, which, query } = this;
    this.sections = catalog({ how, which, query, turned: this.turned[how] }, seeing, Date.now());
    this.cells = [];
    this.starts = [];
    if (how === 'layer' && which === 'all' && !query && !this.turned.layer) this.cells.push({ front: guide(), section: 0, slot: null });
    this.sections.forEach((s, section) => {
      this.starts.push(this.cells.length);
      this.cells.push({ front: titled(s, which), section, slot: null }, ...s.slots.map((slot) => ({ front: this.fronted(slot), section, slot })));
    });
  }

  /** The same again after the store changed, in its place where it can be. */
  private refresh(): void {
    const was = this.cells.map((c) => (c.slot ? c.slot.entry.id + (c.slot.layer ?? '') : c.front.id.split('|')[0])).join(), { at } = this.wall;
    this.sort();
    const now = this.cells.map((c) => (c.slot ? c.slot.entry.id + (c.slot.layer ?? '') : c.front.id.split('|')[0])).join();
    if (was !== now) return this.lay({ row: at });
    this.wall.refresh(this.cells.map((c) => c.front));
    this.settings();
    this.stale = false;
  }

  /** What the controls show. */
  private settings(): void {
    const { how, which } = this, hows = [text('cabinet.filing.layer'), text('cabinet.filing.name'), text('cabinet.filing.rarity'), text('cabinet.filing.date')];
    const whiches = [text('cabinet.which.all'), text('cabinet.which.found'), text('cabinet.which.new', { count: unread(manualStore).length })], ends = ENDS[how]();
    const names: Name[] = this.sections.map((s) => ({ name: s.name, rarity: s.rarity, fresh: s.slots.some((x) => x.fresh) }));
    this.wall.set({ hows, how: HOWS.indexOf(how), searching: this.query !== '', whiches, which: WHICHES.indexOf(which), ends, turned: this.turned[how], fileBy: text('cabinet.wall.file-by'), blank: how === 'layer' && which === 'all' && !this.query, invite: this.invitation() }, names);
    this.keys.dial.setAttribute('aria-label', `${text('cabinet.filing.label')}: ${hows[HOWS.indexOf(how)]}`);
    this.keys.latch.setAttribute('aria-label', `${text('cabinet.wall.latch')}: ${whiches[WHICHES.indexOf(which)]}`);
    this.keys.turn.setAttribute('aria-label', `${text('cabinet.wall.order')}: ${ends[Number(this.turned[how])]}`);
    this.bar.set({ hows, how: HOWS.indexOf(how), ends, turned: this.turned[how], whiches, which: WHICHES.indexOf(which), sections: this.sections.map((section) => ({ section, note: noteOf(section, which) })) });
    this.grip.setAttribute('aria-valuemin', '1');
    this.grip.setAttribute('aria-valuemax', String(names.length));
  }

  private file(how: How): void {
    if (how !== this.how) sound.playDrawer('detent', { rate: 0.8, pan: 0.5, wait: 0.12 });
    else if (!this.query) return this.settings(); // the knob goes back to its stop
    this.how = how;
    this.forget();
    this.lay({ roll: true });
  }
  private flip(): void {
    sound.playDrawer('latch', { pan: 0.5, rate: this.turned[this.how] ? 1.08 : 0.92 });
    this.turned[this.how] = !this.turned[this.how];
    this.forget();
    this.lay({ roll: true });
  }
  private show(which: Which): void {
    if (which === this.which) return;
    sound.playDrawer('latch', { pan: 0.5 });
    this.which = which;
    this.lay({ roll: true });
  }

  private invitation(): string {
    return this.line.value || document.activeElement === this.line ? '' : text('cabinet.wall.invite');
  }
  private invite(): void {
    this.wall.panel.invite(this.invitation());
    this.wall.wake();
  }
  private typed(words: string): void {
    clearTimeout(this.typing);
    this.typing = window.setTimeout(() => this.search(words), words ? TYPED : 0);
  }
  private search(words: string): void {
    clearTimeout(this.typing);
    if (this.line.value !== words) this.line.value = words;
    this.invite();
    if (words.trim() === this.query) return;
    this.query = words.trim();
    this.lay({ roll: true });
    const [s] = this.sections;
    this.say(`${s!.name}, ${noteOf(s!, this.which)}`);
  }
  /** Nothing is searched for, without the wall being filed for it. */
  private forget(): void {
    clearTimeout(this.typing);
    this.query = this.line.value = '';
    this.invite();
  }

  /** To the drawers of a layer, all of them, filed by layer. */
  private toLayer(layer: LayerId): void {
    this.how = 'layer';
    this.which = 'all';
    this.turned.layer = false;
    this.forget();
    this.sort();
    const at = this.starts[this.sections.findIndex((s) => s.id === layer)];
    enforce(at !== undefined, `Field Manual: no drawers of ${layer}`);
    this.lay({ row: this.rowOf(layer === STACK_ORDER[0] ? 0 : at) });
  }

  private rowOf(cell: number): number {
    return Math.floor(cell / this.wall.cols);
  }

  /** To a creature's drawer, which opens if it was found; else it is stuck. */
  private goTo(e: ManualEntry, here?: LayerId): void {
    const at = homes(e), found = manualStore.isFound(e.id), met = at.filter((l) => manualStore.hasLayer(e.id, l)), reached = at.filter((l) => manualStore.hasReached(l));
    const layer = [here, ...met, ...reached].find((l): l is LayerId => l !== undefined && at.includes(l) && (!found || met.includes(l))) ?? at[0];
    enforce(layer, `Field Manual: ${e.id} lives in no layer of the stack`);
    this.toLayer(layer);
    const i = this.cells.findIndex((c) => c.slot?.entry === e && c.slot.layer === layer), sealed = this.starts[this.sections.findIndex((s) => s.id === layer)]!;
    this.wall.scrollTo(this.rowOf(Math.max(0, i < 0 ? sealed : i)) - (i < 0 ? 0 : 0.6), true);
    this.act(i < 0 ? sealed : i);
  }

  // ---- drawers

  /** What it stands for, in a drawer of the wall. */
  private fronted({ entry: e, layer, look, visitor, met, fresh }: Slot): Front {
    const tabs = tabsOf(e), lit = layer ?? (met ? this.lookOf(e, look) : null), known = manualStore.isFound(e.id), marks = known ? tabs.map((t) => Number(t.met)).join('') : '';
    if (!met) return { kind: 'locked', id: `${e.id}|${layer ?? ''}|locked|${marks}`, key: e.id, tabs: known ? tabs : [], lit, visitor };
    enforce(lit, `Field Manual: ${e.id} was found nowhere`);
    return { kind: 'thing', id: `${e.id}|${layer ?? ''}|${lit}|${fresh}|${marks}`, key: e.id, name: e.name, rarity: e.rarity, figure: figured(sightingIn(e, lit)), tabs, lit, visitor, fresh };
  }
  private lookOf(e: ManualEntry, look: LayerId | null): LayerId {
    const last = this.looks.get(e.id), at = last && manualStore.hasLayer(e.id, last) ? last : look ?? undefined, s = figureOf(e, at);
    enforce(s, `Field Manual: ${e.id} was found nowhere`);
    return s.layer;
  }

  /** How far to the side a drawer is heard. */
  private panOf(i: number): number {
    return ((i % this.wall.cols) / this.wall.cols - 0.5) * 0.8;
  }

  /** A drawer is tried. */
  private act(i: number): void {
    const c = this.cells[i];
    if (!c || this.shown) return;
    const { front } = c;
    if (front.kind === 'thing' || front.kind === 'guide') {
      this.takeOut(i, front, 0);
      this.unfold();
      return;
    }
    if (front.kind === 'title' && !front.sealed) return;
    this.wall.reveal(i);
    this.wall.picked = -1;
    this.last = i;
    if (!this.wall.strain(i, front.kind === 'title' ? SEALED : 1)) return;
    playStuck(this.panOf(i), reducedMotion());
    this.say(text('cabinet.drawer.stuck'));
  }

  private pick(i: number): void {
    const to = Math.max(0, Math.min(this.cells.length - 1, i));
    this.wall.picked = to;
    this.byDrum = false;
    this.wall.reveal(to);
    const { front, section, slot } = this.cells[to]!;
    this.say(front.kind === 'title' ? `${front.name}, ${front.note}` : front.kind === 'locked' ? text('cabinet.page.not-found') : front.kind === 'thing' && front.fresh ? text('cabinet.card.new', { name: front.name }) : front.name);
    void section;
    void slot;
  }

  // ---- the one that is open

  private begin(front: Openable, slot: Slot | null): Page {
    const e = slot?.entry ?? null;
    if (!e || front.kind === 'guide') {
      this.shown = { cell: front, entry: null, layer: STACK_ORDER[0]!, wet: new Set(), stamped: new Set() };
      return guidePage(front.key);
    }
    const wet = new Set(homes(e).filter((l) => manualStore.isWet(e.id, l)));
    this.shown = { cell: front, entry: e, layer: front.lit, wet, stamped: new Set() };
    return this.written(e, front.lit, wet);
  }

  private takeOut(i: number, front: Openable, t: number): void {
    const { slot } = this.cells[i]!;
    clearTimeout(this.typing); // what is typed is searched for once this is shut
    this.last = i;
    this.wall.picked = this.wall.over = -1;
    this.wall.reveal(i);
    this.wall.take(i, front, this.begin(front, slot), t);
    this.el.classList.add('is-open');
  }
  private unfold(): void {
    const { cell } = this.shown!;
    if (cell.kind === 'thing' && cell.rarity === 'error') sound.playDrawerError();
    else sound.playDrawer(this.wall.out % 2 ? 'open' : 'open2', { pan: this.panOf(this.wall.out) });
    this.wall.opened.unfold();
    this.mirror();
    this.read();
  }
  /** Its page is looked at: its stamps dry, though they stay wet as long as it is open. */
  private read(): void {
    const { entry } = this.shown!;
    if (entry && manualStore.isUnread(entry.id)) queueMicrotask(() => manualStore.markRead(entry.id));
    this.remember();
  }
  private landed(): void {
    const { shown } = this;
    if (!shown) return;
    const { cell } = shown;
    sound.playDrawer('wood', { rate: 0.8, gain: 0.8 });
    if (cell.kind === 'thing') {
      if (cell.rarity === 'error') sound.playDrawerError(true);
      else sound.playRarity(cell.rarity);
    }
    this.stamp();
    this.mirror();
  }
  private stamp(): void {
    const { wet, stamped, layer } = this.shown!;
    if (!wet.has(layer) || stamped.has(layer)) return;
    stamped.add(layer);
    sound.stackCrunch(layer);
  }

  private pushBack(then: (() => void) | null = null): void {
    if (!this.shown) return;
    this.press = null; // or the hand that was pulling it would go on
    this.wall.hold(false);
    this.afterwards = then;
    sound.playDrawer('latch', { gain: 0.6 });
    this.shown = null;
    this.mirror();
    this.remember();
    this.focus();
    this.wall.opened.shut();
  }
  private hasShut(): void {
    this.wall.out = -1;
    this.el.classList.remove('is-open');
    if (this.line.value.trim() !== this.query) this.search(this.line.value);
    else if (this.stale) this.refresh();
    const then = this.afterwards;
    this.afterwards = null;
    then?.();
  }

  /** The next drawer that opens, or the one before. */
  private leaf(by: 1 | -1): void {
    const { opened, out } = this.wall;
    if (!this.shown || opened.t < 1 || opened.changing) return;
    const all = this.cells.flatMap((c, i) => (c.front.kind === 'thing' || c.front.kind === 'guide' ? [i] : []));
    if (all.length < 2) return;
    this.swap(all[(all.indexOf(out) + by + all.length) % all.length]!);
  }
  private swap(i: number): void {
    const { front, slot } = this.cells[i]!;
    enforce(front.kind === 'thing' || front.kind === 'guide', `Field Manual: drawer ${i} does not open`);
    sound.playDrawer('paper');
    this.last = i;
    this.wall.change(i, front, this.begin(front, slot));
    this.mirror();
    this.read();
  }

  /** The same creature in another of its layers; one it was not met in only rattles. */
  private toTab(layer: LayerId): void {
    const { shown, wall } = this;
    if (!shown?.entry || wall.opened.t < 1 || layer === shown.layer) return;
    const { entry } = shown;
    if (!manualStore.hasLayer(entry.id, layer)) {
      sound.playDrawer('locked', { gain: 0.6 });
      wall.opened.rattle(layer);
      return;
    }
    shown.layer = layer;
    if (this.cells[wall.out]?.slot?.layer === null) {
      this.looks.set(entry.id, layer);
      this.stale = true;
    }
    sound.playDrawer('notch', { gain: 1.6 });
    sound.playDrawer('paper', { wait: 0.03 });
    wall.opened.turnTo(this.written(entry, layer, shown.wet), wall.view);
    this.stamp();
    this.mirror();
  }
  private tabBy(by: 1 | -1): void {
    const { shown } = this;
    if (!shown?.entry) return;
    const met = homes(shown.entry).filter((l) => manualStore.hasLayer(shown.entry!.id, l)), to = met[met.indexOf(shown.layer) + by];
    if (to) this.toTab(to);
  }

  /** A link to another creature. */
  private follow(id: string): void {
    const { shown, wall } = this;
    if (!shown || wall.opened.t < 1 || wall.opened.changing) return;
    const e = known(id);
    if (!manualStore.isFound(id)) return this.pushBack(() => this.goTo(e));
    let i = this.cells.findIndex((c) => c.slot?.entry === e && c.front.kind === 'thing');
    if (i < 0) {
      // it is not among the drawers on show: all of them, then
      this.toLayer(figureOf(e, undefined)!.layer);
      i = this.cells.findIndex((c) => c.slot?.entry === e && c.front.kind === 'thing');
    }
    this.swap(i);
  }

  /** A link was pressed where it is drawn: to an outside page by its unseen twin, which is a real link, or to another creature. */
  private pressLink(id: string): void {
    const out = this.page.querySelector<HTMLAnchorElement>(`a[data-id="link:${id}"]`);
    if (out) out.click();
    else this.follow(id);
  }

  private written(e: ManualEntry, layer: LayerId, wet: ReadonlySet<LayerId>): Page {
    const first = manualStore.firstSeen(e.id, layer), sections: Page['sections'] = [], { link, takes } = e;
    sections.push({ title: text('cabinet.page.note'), body: e.note, ...(link ? { out: { id: 'out:link', ...link } } : {}) });
    if (takes) sections.push({ title: text('cabinet.page.takes'), ...(takes.url === undefined ? { body: takes.text } : { body: '', out: { id: 'out:takes', label: takes.text, url: takes.url } }) });
    if (e.bugs) sections.push({ title: text('cabinet.page.bugs'), body: e.bugs });
    const links = linksOf(e);
    if (links.length) sections.push({ title: text('cabinet.page.see-also'), body: '', links });
    return {
      key: e.id, name: e.name, also: e.also === undefined ? '' : text('cabinet.page.also', { name: oldName(e.also) }), corner: e.term ?? '', rarity: e.rarity,
      rate: rarityShare(e.rarity),
      lead: [e.blurb], sections,
      stamp: first ? { date: first.at === null ? text('cabinet.page.logged').toUpperCase() : stampDate(first.at), during: first.prompt ? text('cabinet.page.found-during', { prompt: first.prompt.toLowerCase() }) : '', wet: wet.has(layer) } : null,
      tabs: tabsOf(e), layer, room: roomOf(layer), figure: figured(sightingIn(e, layer)),
    };
  }

  // ---- for the keyboard and for screen readers

  private say(words: string): void {
    this.said.textContent = words;
  }

  /** The open page in words, and a button for each thing on it that can be pressed. */
  private mirror(): void {
    const { page, wall } = this, p = this.shown ? wall.opened.page : null;
    page.hidden = !this.shown;
    if (!this.shown || !p || wall.opened.changing) return;
    const had = page.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset.id : undefined;
    const spot = <T extends HTMLElement>(b: T, id: string, at: [number, number] | null) => {
      b.dataset.id = id;
      if (at) Object.assign(b.style, { left: `${at[0]}px`, top: `${at[1]}px` });
      return b;
    };
    const full = wall.opened.t === 1, tab = (t: Tab) => {
      const b = spot(button('ct-spot', () => this.toTab(t.layer), t.met ? t.name : text('cabinet.page.not-found')), t.layer, full ? wall.tabAt(t.layer) : null);
      b.setAttribute('aria-pressed', String(t.layer === p.layer));
      return b;
    };
    const go = (id: 'prev' | 'back' | 'next', words: string, f: () => void) => spot(button(`ct-spot is-${id}`, f, words), id, full ? wall.openedAt(id) : null);
    page.setAttribute('aria-label', p.name);
    page.replaceChildren(
      go('back', text('cabinet.page.shut'), () => this.pushBack()), go('prev', text('cabinet.card.previous'), () => this.leaf(-1)), go('next', text('cabinet.card.next'), () => this.leaf(1)),
      ...(p.tabs.length > 1 ? p.tabs.map(tab) : []),
      make('h3', '', p.name), ...(p.also ? [make('p', '', p.also)] : []),
      // the layer too, which is seen by its room
      make('p', '', [p.corner, this.shown.entry ? layerName(p.layer) : '', p.rarity, p.rate].filter(Boolean).join(', ')), ...p.lead.map((l) => make('p', '', l)),
      ...p.sections.flatMap((s) => [...(s.title ? [make('h4', '', s.title)] : []), ...(s.body ? [make('p', '', s.body)] : []), ...(s.out ? [spot(outside('ct-spot', s.out.label, s.out.url, s.out.label), `link:${s.out.id}`, full ? wall.linkAt(s.out.id) : null)] : []), ...(s.links ?? []).map((l) => spot(button('ct-spot', () => this.follow(l.id), l.label), `link:${l.id}`, full ? wall.linkAt(l.id) : null))]),
      ...(p.stamp ? [make('p', '', [p.stamp.date, p.stamp.during].filter(Boolean).join(', '))] : []),
    );
    if (had) [...page.querySelectorAll<HTMLElement>('[data-id]')].find((b) => b.dataset.id === had)?.focus({ preventScroll: true });
    if (full) this.say(p.name);
  }

  /** Puts what is unseen over what is drawn. */
  private place(): void {
    const set = (el: HTMLElement, part: Parameters<Wall['rect']>[0]) => {
      const { x, y, w, h } = this.wall.rect(part);
      Object.assign(el.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
      return h;
    };
    set(this.line, 'line');
    for (const k of ['dial', 'latch', 'turn'] as const) set(this.keys[k], k);
    const high = set(this.grip, 'drum');
    this.drum = new Drum({ count: Math.max(1, this.sections.length), pitch: Panel.pitch(high), at: this.drumTo, still: reducedMotion(), onNotch: (i) => this.notch(i) });
    if (this.shown) this.mirror();
  }

  private fit(): void {
    const { el } = this, { clientWidth: w, clientHeight: h } = el, zoom = w ? el.getBoundingClientRect().width / w : 1, dense = window.devicePixelRatio * zoom, now = `${w}|${h}|${dense}`;
    if (!w || !h || now === this.sized) return;
    this.sized = now;
    this.wall.size(w, h, dense, { corner: CLOSE, bar: BAR });
    const { phone } = this.wall;
    if (!phone) this.bar.shut();
    this.bar.el.hidden = !phone;
    for (const c of [this.grip, ...Object.values(this.keys)]) c.hidden = phone;
  }

  // ---- the drum

  private sectionAt(): number {
    const { wall, chosen } = this;
    if (chosen?.goal === wall.goal) return chosen.section;
    if (Math.round(wall.at) === 0) return 0;
    const last = Math.round(wall.at) * wall.cols + wall.cols - 1;
    return Math.max(0, this.starts.filter((at) => at <= last).length - 1);
  }

  private turnDrum(ms: number): { pos: number; moving: boolean } {
    const { drum, wall } = this;
    if (!this.byDrum) {
      const to = this.sectionAt();
      if (to !== this.drumTo) {
        this.drumTo = to;
        if (!wall.phone) drum.to(to);
        this.announceDrum();
      }
    } else if (!drum.moving && wall.at === wall.goal) {
      this.byDrum = false;
      this.drumTo = drum.at;
    }
    drum.step(ms);
    return { pos: drum.pos, moving: drum.moving };
  }
  private notch(i: number): void {
    if (!this.wall.rolling) sound.playDrawer('notch', { gain: this.byDrum ? 1 : 0.5, pan: 0.5, gap: 0.03 });
    if (!this.byDrum || this.shown) return;
    buzz();
    this.drumTo = i;
    this.wall.scrollTo(this.rowOf(i ? this.starts[i]! : 0));
    this.chosen = { section: i, goal: this.wall.goal };
    this.last = -1;
    this.announceDrum();
  }
  /** On a phone: at once to a section. */
  private toSection(i: number): void {
    sound.playDrawer('notch');
    this.last = -1;
    this.wall.scrollTo(this.rowOf(i ? this.starts[i]! : 0));
    this.chosen = { section: i, goal: this.wall.goal };
    this.drumTo = i;
    this.announceDrum();
    this.wall.wake();
  }
  private nudge(by: number): void {
    if (this.wall.phone) return this.toSection(Math.max(0, Math.min(this.sections.length - 1, this.drumTo + by)));
    this.byDrum = true;
    this.drum.nudge(by);
    this.wall.wake();
  }
  private drumKey(key: string): boolean {
    const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1, PageDown: 5, PageUp: -5, Home: -this.sections.length, End: this.sections.length }[key];
    if (by) this.nudge(by);
    return by !== undefined;
  }
  private announceDrum(): void {
    const s = this.sections[this.drumTo];
    this.bar.here(this.drumTo);
    this.grip.setAttribute('aria-valuenow', String(this.drumTo + 1));
    if (s) this.grip.setAttribute('aria-valuetext', s.sealed ? text('cabinet.wheel.sealed', { name: s.name }) : s.name);
  }

  private holdDrum(signal: AbortSignal): void {
    const { grip } = this, along = (e: PointerEvent) => {
      const r = grip.getBoundingClientRect();
      return ((e.clientY - r.top) / r.height) * grip.clientHeight;
    };
    grip.addEventListener('pointerdown', (e) => {
      if (isSecondFinger(e, this.drumHand) || e.button !== 0) return;
      this.drumHand = e.pointerId;
      grip.setPointerCapture(e.pointerId);
      this.byDrum = true;
      this.drum.down(along(e), e.timeStamp);
      this.wall.wake();
    }, { signal });
    grip.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.drumHand) return;
      this.drum.drag(along(e), e.timeStamp);
      this.wall.wake();
    }, { signal });
    const up = (e: PointerEvent) => {
      if (e.pointerId !== this.drumHand) return;
      this.drumHand = null;
      const off = along(e) - grip.clientHeight / 2, r = Panel.radius(grip.clientHeight);
      this.drum.up(e.timeStamp, e.type === 'pointerup' ? r * Math.asin(Math.max(-1, Math.min(1, off / r))) : 0);
      this.wall.wake();
    };
    grip.addEventListener('pointerup', up, { signal });
    grip.addEventListener('pointercancel', up, { signal });
  }

  private wheel(e: WheelEvent): void {
    e.preventDefault();
    if (this.shown) return;
    if (e.target === this.grip) {
      this.byDrum = true;
      this.drum.scroll(e.deltaY);
      this.wall.wake();
      return;
    }
    this.byDrum = false;
    this.last = -1;
    this.wall.scrollTo(this.wall.goal + (e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY) / this.wall.rowPx);
  }

  // ---- the hand

  /** Where the pointer is on the picture, 0 to 1. The page may be zoomed, so this is by its share of it. */
  private spot(e: PointerEvent): [number, number] {
    const r = this.canvas.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  }
  private angle(e: PointerEvent): number {
    const [x, y] = this.spot(e), [cx, cy] = this.wall.hub, { clientWidth: w, clientHeight: h } = this.canvas;
    return (Math.atan2(x * w - cx, cy - y * h) * 180) / Math.PI;
  }

  private down(e: PointerEvent): void {
    if (e.button !== 0 || isSecondFinger(e, this.press?.id)) return;
    this.canvas.focus({ preventScroll: true });
    const hit = this.wall.hit(...this.spot(e));
    this.press = { id: e.pointerId, hit, x: e.clientX, y: e.clientY, lastX: e.clientX, far: 0, touch: e.pointerType !== 'mouse', goal: this.wall.goal, trail: [], pulling: false, tab: null, angle: hit.at === 'knob' ? this.angle(e) : 0 };
    this.canvas.setPointerCapture(e.pointerId);
    if (hit.at === 'creature') this.wall.hold(true);
    this.wall.wake();
  }

  private move(e: PointerEvent): void {
    const { press: p, wall } = this, [x, y] = this.spot(e);
    if (e.pointerType === 'mouse') wall.point(x * 2 - 1, y * 2 - 1);
    if (!p) {
      const hit = wall.hit(x, y);
      if (e.pointerType === 'mouse') wall.over = hit.at === 'drawer' ? hit.i : -1;
      this.canvas.style.cursor = this.cursor(hit);
      wall.wake(0.4);
      return;
    }
    if (p.id !== e.pointerId) return;
    const dy = e.clientY - p.y;
    p.far = Math.max(p.far, Math.hypot(e.clientX - p.x, dy));
    if (p.hit.at === 'tab') {
      const hit = wall.hit(x, y);
      if (hit.at === 'tab' && hit.tab !== (p.tab ?? p.hit.tab)) this.toTab((p.tab = hit.tab));
    } else if (p.hit.at === 'creature') wall.opened.turn((e.clientX - p.lastX) * TURN);
    else if (p.hit.at === 'knob' && p.far > TAP) {
      const now = this.angle(e);
      wall.panel.twist(((now - p.angle + 540) % 360) - 180);
      p.angle = now;
    } else if (p.hit.at === 'drawer') this.drag(p, p.hit.i, e, dy);
    p.lastX = e.clientX;
    wall.wake(0.4);
  }

  /** A finger scrolls the wall; a mouse, which has a wheel for that, pulls the drawer out. */
  private drag(p: Press, i: number, e: PointerEvent, dy: number): void {
    const { wall } = this;
    if (p.touch) {
      if (p.far <= TAP) return;
      this.byDrum = false;
      this.last = -1;
      wall.scrollTo(p.goal - dy / this.rowPx(), true);
      p.trail.push({ t: e.timeStamp, y: e.clientY });
      while (p.trail.length > 2 && e.timeStamp - p.trail[0]!.t > TRAIL) p.trail.shift();
      return;
    }
    const front = this.cells[i]?.front;
    if (p.far <= 6 || (front?.kind !== 'thing' && front?.kind !== 'guide')) return;
    if (!p.pulling) {
      if (dy <= 0) return;
      p.pulling = true;
      sound.playDrawer('open', { gain: 0.5 });
      this.takeOut(i, front, 0);
    }
    wall.opened.pull(Math.max(0, Math.min(1, dy / PULLED)) * 0.36, wall.view);
  }
  /** A row in px as the pointer counts them. */
  private rowPx(): number {
    return (this.wall.rowPx * this.canvas.getBoundingClientRect().height) / this.canvas.clientHeight;
  }

  private up(e: PointerEvent): void {
    const { press: p, wall } = this;
    if (!p || p.id !== e.pointerId) return;
    this.press = null;
    wall.hold(false);
    const { hit, far } = p;
    if (hit.at === 'knob') return this.file(far > TAP ? HOWS[wall.panel.drop()]! : next(HOWS, this.how));
    if (p.pulling) {
      if (wall.opened.t > ENOUGH) this.unfold();
      else this.pushBack();
      return;
    }
    if (p.touch && far > TAP && hit.at === 'drawer') {
      const [a, b] = [p.trail[0], p.trail.at(-1)];
      if (a && b && a !== b && e.timeStamp - b.t < 60) wall.scrollTo(wall.goal - (((b.y - a.y) / Math.max(8, b.t - a.t)) * COAST) / this.rowPx());
      return;
    }
    const dx = e.clientX - p.x;
    if (p.touch && hit.at === 'page' && Math.abs(dx) > SWIPE && Math.abs(dx) > 1.5 * Math.abs(e.clientY - p.y)) return this.leaf(dx < 0 ? 1 : -1);
    if (far <= TAP) this.tap(hit);
  }
  private dropped(): void {
    const { press } = this;
    this.press = null;
    if (press?.hit.at === 'knob') this.file(HOWS[this.wall.panel.drop()]!);
    if (press?.pulling) this.pushBack();
    this.wall.hold(false);
  }

  private tap(hit: Hit): void {
    if (hit.at === 'go') {
      if (hit.go === 'back') this.pushBack();
      else this.leaf(hit.go === 'next' ? 1 : -1);
    } else if (hit.at === 'tab') this.toTab(hit.tab);
    else if (hit.at === 'link') this.pressLink(hit.id);
    else if (hit.at === 'away') this.pushBack();
    else if (hit.at === 'turn') this.flip();
    else if (hit.at === 'latch') this.show(hit.to === null ? next(WHICHES, this.which) : WHICHES[hit.to]!);
    else if (hit.at === 'dial') this.file(hit.to === null ? next(HOWS, this.how) : HOWS[hit.to]!);
    else if (hit.at === 'line') this.line.focus({ preventScroll: true });
    else if (hit.at === 'drawer') this.act(hit.i);
  }

  private cursor(hit: Hit): string {
    if (hit.at === 'creature' || hit.at === 'knob') return 'grab';
    if (hit.at === 'line') return 'text';
    if (hit.at === 'drawer') {
      const f = this.cells[hit.i]?.front;
      return f && (f.kind !== 'title' || f.sealed) ? 'pointer' : 'default';
    }
    return hit.at === 'nothing' || hit.at === 'page' ? 'default' : 'pointer';
  }

  // ---- where the player is

  private remember(): void {
    const { shown } = this, s = this.sections[this.sectionAt()], layer = STACK_ORDER.find((l) => (this.how === 'layer' && !this.query ? l === s?.id : l === shown?.layer));
    writePlace({ layer: layer ?? readPlace().layer, entry: shown?.entry?.id ?? null });
  }
}

const ENDS: Readonly<Record<How, () => [string, string]>> = {
  layer: () => [text('cabinet.order.top'), text('cabinet.order.deep')],
  name: () => [text('cabinet.order.a'), text('cabinet.order.z')],
  rarity: () => [text('cabinet.order.common'), text('cabinet.order.rare')],
  date: () => [text('cabinet.order.newest'), text('cabinet.order.oldest')],
};

const next = <T>(all: readonly T[], at: T): T => all[(all.indexOf(at) + 1) % all.length]!;

function known(id: string): ManualEntry {
  const e = manualEntryById(id);
  enforce(e, `Field Manual: no entry ${id}`);
  return e;
}

function sightingIn(e: ManualEntry, layer: LayerId): ManualSighting {
  const s = e.sightings.find((x) => x.layer === layer);
  enforce(s, `Field Manual: ${e.id} is not seen in ${layer}`);
  return s;
}

const tabsOf = (e: ManualEntry): Tab[] => homes(e).map((layer) => ({ layer, name: layerName(layer), met: manualStore.hasLayer(e.id, layer) }));
/** The kernel is entered by its first room in Endless, and that is the one there is a picture of. */
const roomOf = (layer: LayerId): string => (layer === 'kernel' ? 'kernel-entry' : layer);

function noteOf(s: Section, which: Which): string {
  if (s.sealed) return text('cabinet.label.sealed');
  if (s.kind === 'nothing') return text('cabinet.label.none');
  if (s.kind === 'unfound') return text('cabinet.label.unfound');
  if (s.kind === 'layer' && which === 'all') return text('cabinet.label.found', { found: s.slots.filter((x) => x.met).length, count: s.slots.length });
  return s.slots.length === 1 ? text('cabinet.label.one') : text('cabinet.label.count', { count: s.slots.length });
}
function titled(s: Section, which: Which): Front {
  const note = noteOf(s, which);
  return { kind: 'title', id: `${s.kind}:${s.id}|${note}`, name: s.name, note, rarity: s.rarity, sealed: s.sealed };
}

const guide = (): Openable => ({ kind: 'guide', id: GUIDE, key: GUIDE, name: text('cabinet.intro.tag'), note: text('cabinet.guide.hand') });
function guidePage(key: string): Page {
  const layer = STACK_ORDER[0]!;
  return {
    key, name: text('cabinet.intro.name'), also: '', corner: text('cabinet.guide.tag'), rarity: null, rate: '', lead: [text('cabinet.intro.description')],
    sections: [{ title: '', body: text('cabinet.intro.logging') }, { title: '', body: text('cabinet.intro.rarity') }], stamp: null, tabs: [], layer, room: roomOf(layer),
    figure: { id: GUIDE, model: null, still: drawnIcon },
  };
}

/**
 * The pages it refers to: what is found by its name, in the order written. Of the rest, those with a drawer somewhere, all alike and in the
 * order of the drawers, so that nothing tells which they are.
 */
function linksOf(e: ManualEntry): { id: string; label: string }[] {
  const all = (e.seeAlso ?? []).map(known), found = all.filter((x) => manualStore.isFound(x.id)), rest = all.filter((x) => !manualStore.isFound(x.id) && visible(x, manualStore)).sort(inOrder(manualStore));
  return [...found.map((x) => ({ id: x.id, label: x.name })), ...rest.map((x) => ({ id: x.id, label: text('cabinet.page.not-found') }))];
}

const pictures = new Map<string, Promise<Picture>>();
/** Fetched or drawn once. One that failed to arrive is asked for again next time. */
function pictured(id: string, make_: () => Promise<Picture>): Promise<Picture> {
  let p = pictures.get(id);
  if (!p) {
    pictures.set(id, (p = make_()));
    p.catch((e: unknown) => {
      pictures.delete(id);
      console.warn(`Field Manual: no picture ${id}: ${String(e)}`);
    });
  }
  return p;
}
async function fetched(url: string): Promise<Picture> {
  const img = new Image();
  img.src = url;
  await img.decode();
  return img;
}

/** How something looks in a layer: the 3D room's still and model, or the 2D world's own drawing. */
function figured(s: ManualSighting): Figure {
  const cast = castKeyOf(s);
  if (cast) return { id: cast, model: hasModel(cast) ? cast : null, still: () => pictured(cast, () => fetched(castUrl(cast))) };
  const id = `${s.layer}:${s.entityId ?? s.critterLayer ?? s.topicId}`;
  return {
    id, model: null,
    still: () => pictured(id, async () => {
      const sprite = spriteFor(s), c = document.createElement('canvas'), g = c.getContext('2d');
      enforce(sprite && g, `Field Manual: ${id} has nothing to draw`);
      c.width = sprite.w;
      c.height = sprite.h;
      sprite.draw(g, 0);
      return c;
    }),
  };
}
function drawnIcon(): Promise<Picture> {
  return pictured(GUIDE, async () => {
    const svg = manualIconSvg(56);
    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    return fetched(`data:image/svg+xml,${encodeURIComponent(svg.outerHTML)}`);
  });
}
