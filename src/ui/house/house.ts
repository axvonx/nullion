import './house.css';
import { enforce } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import { sound } from '#src/audio/sound';
import { reducedMotion } from '#src/looks';
import { cursorRow, pixelScale } from '#src/render/cursor-geom';
import { text } from '#src/text';
import { toCss, uiZoom } from '#src/pixel/ui-scale';
import { sheet, type Pen } from './canvas';
import { lookFrom, middleOf, nearestRoom, panWithin, planFor, roomAt, roomX, roomY, type Look, type Plan } from './layout';
import { amberEdge, littleFold, littleHeight, littleHouse, type LittleHouse } from './little';
import { paintAhead, type BigHouse } from './painter';
import { Pictures } from './pictures';
import { Plume } from './plume';
import { SHEET, SHUT_FOLD, SHUT_HEIGHT, WindowHouse } from './window';
import { weave } from '#src/math/noise';
import { clamp, clamp01, lerp, softRamp, softstep } from '#src/math/scalar';
import { AMBER, CREAM, NIGHT_1, NIGHT_3 } from '#src/palette';

/**
 * The way back up the stack once a run is over (owner, 2026-12-27/28): a little house hangs from the round panel;
 * pressing it steps out of the room into the big one, every room you came through cut open; pressing a room goes in.
 * The little one keeps to its roof and its rock, and comes down whole when the player scrolls up past the top of the card.
 * It only shows and asks: where the player stands is the world's (HouseHost.visit), and the game is not touched.
 */
export interface HouseRun {
  readonly rooms: readonly { readonly id: LayerId; readonly name: string; readonly tint: string }[];
  /** The first room below the grass; as many as there are rooms if the run never got that far. */
  readonly ground: number;
  /** The room the player stands in. */
  readonly at: number;
  /** 'day': a window for every room. 'run': one window and the layer's number, floors that scroll. */
  readonly face: 'day' | 'run';
  /** Layers in the whole stack. */
  readonly total: number;
  /** The room each round landed in. */
  readonly landed: readonly number[];
  /** It was over when the page loaded: the house need not wait for the card. */
  readonly arrived: boolean;
}

export interface RoomView {
  readonly image: HTMLCanvasElement | HTMLImageElement;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly cursor: boolean;
}

export interface HouseHost {
  /** The world's canvas: the big house is laid over it. */
  readonly world: HTMLCanvasElement;
  /** What the player sees in the room they stand in, now: the part of `image` that fills the screen, and whether their cursor is in it. */
  view(): RoomView;
  /** Stand in a room, at once. */
  visit(room: number): void;
  cardUp(): boolean;
  putCardAway(): void;
  /** Nothing lies over the game that has the keys to itself. */
  keysFree(): boolean;
}

const OUTLINE = NIGHT_1;
const LINK = '#a89fb6';
const LINK_DARK = '#4a4458';
/** Seconds from a room out to the whole house, and back. */
const ZOOM = 1.05;
/** The hanging part's sheet, in screen pixels: how wide, and the row the house hangs from. */
const HANG_W = 250;
const HANG_TOP = 4;
/** A tap moves less than this; pulled further than this, the house answers like a bell. */
const TAP = 9;
const PULL = 10;
/** The little house drops in this long after the end card came up. */
const WAIT = 0.6;
/** Folded away or let down in this long; left half way for this long, it goes the way it was going. */
const FOLD = 0.18;
const REST = 0.16;
/** Stills that have not come by then are left for later: the house hangs with their colours. */
const PATIENCE = 4;
/** A screen's new shape has to hold this long before the house is made again for it: a dragged window edge has a new one every frame. */
const SETTLED = 0.25;

/** What is drawn for one shape of screen. */
interface Fitted {
  W: number;
  H: number;
  dpr: number;
  plan: Plan;
  pictures: Pictures;
}

export class House {
  private readonly hang = document.createElement('div');
  private readonly hangC: HTMLCanvasElement;
  private readonly hangG: Pen;
  private readonly key = document.createElement('button');
  private readonly big: HTMLCanvasElement;
  private readonly bigG: Pen;
  private readonly rooms = document.createElement('nav');

  private run: HouseRun | undefined;
  private at = 0;
  private wentOut = false;

  // ---- what it is drawn from
  private W = 0;
  private H = 0;
  private dpr = 0;
  private plan: Plan | undefined;
  private pictures: Pictures | undefined;
  private house: BigHouse | undefined;
  private plume: Plume | undefined;
  private corners: HTMLCanvasElement | undefined;
  private callOff: (() => void) | undefined;
  /** The pictures are another set than the hanging house was drawn from. */
  private fresh = false;
  /** The shape seen last and since when, and the house in the making for it: the old one stays up until that is whole. */
  private shape = { key: '', since: 0 };
  private next: { fitted: Fitted; house: BigHouse | undefined; since: number } | undefined;
  /** The daily's, by how many of its rows are up in its roof: drawn when it first hangs so. */
  private day: ((up: number) => { house: LittleHouse; hot: HTMLCanvasElement }) | undefined;
  private window: WindowHouse | undefined;

  // ---- how it moves
  private last: number | undefined;
  private t = 0;
  private since = 0;
  private out = false;
  private z = 0;
  private pan = 0;
  private v = 0;
  private glide: number | undefined;
  private lit: number | undefined;
  /** The room of the last screen, as the player left it. */
  private left: { room: number; picture: HTMLCanvasElement } | undefined;
  /** A room pressed while the house was still opening. */
  private wanted: number | undefined;
  private flash = 0;
  private focused: number | undefined;
  private dim: number[] = [];
  private card = 0;
  private drop = 0;
  private fall = 0;
  private hung = 0;
  private kicked = false;
  private sway = 0;
  private swing = 0;
  private pull = 0;
  /** How much of the little house is let down: 0 its roof and rock, 1 all of it. `letTo`: where the player's scrolling has it. */
  private down = 0;
  private letTo = 0;
  private letBy = 0;
  private letSince = 0;
  private touching: number | undefined;
  /** At Endless's last screen the page has it: how far the card is above its place, in the page's pixels. */
  private above: number | null = null;
  private roomMade = -1;

  // ---- the pointer
  private over: { x: number; y: number } | undefined;
  private overKey: { x: number; y: number } | undefined;
  private grip: { x: number; y: number; moved: number } | undefined;
  private keyGrip: { x: number; y: number; from: number; moved: number; floors: boolean; lets: boolean; touch: boolean } | undefined;

  constructor(
    private readonly root: HTMLElement,
    dock: HTMLElement,
    private readonly slots: HTMLElement,
    private readonly host: HouseHost,
  ) {
    [this.hangC, this.hangG] = sheet(1, 1);
    [this.big, this.bigG] = sheet(1, 1);
    this.hang.className = 'house-hang';
    this.key.type = 'button';
    this.key.className = 'house-key';
    this.key.setAttribute('aria-expanded', 'false');
    this.hang.append(this.hangC, this.key);
    dock.append(this.hang);
    this.big.className = 'house-big';
    this.big.setAttribute('aria-hidden', 'true');
    this.rooms.className = 'house-rooms';
    this.rooms.setAttribute('aria-label', text('house.rooms'));
    host.world.after(this.big);
    root.append(this.rooms);
    this.hang.hidden = this.big.hidden = this.rooms.hidden = true;
    // the panel fills up, turns its pages and gets company: the house goes with it
    const moved = new ResizeObserver(() => this.makeRoomForIt());
    moved.observe(slots);
    moved.observe(slots.parentElement!);
    this.wireKey();
    this.wireBig();
    this.wireKeys();
    this.wireScroll();
  }

  /** The whole house is what the player looks at, or is on its way in or out. */
  get isOpen(): boolean {
    return this.out || this.z > 0;
  }
  /** The player has been out in the house since the run ended: the world is a place to be again, not an ending. */
  get wandering(): boolean {
    return this.wentOut;
  }

  /** Hang the house of a run that is over, or take it down. */
  offer(run: HouseRun | undefined) {
    if (!run && !this.run) return;
    this.callOff?.();
    this.callOff = undefined;
    this.run = run;
    this.wentOut = this.out = this.kicked = false;
    this.z = this.v = this.drop = this.fall = this.hung = this.sway = this.swing = this.pull = this.down = this.letTo = this.letBy = this.since = this.flash = 0;
    this.glide = this.lit = this.wanted = this.focused = this.last = undefined;
    this.house = this.left = undefined;
    this.dim = [];
    this.day = undefined;
    this.window = undefined;
    this.pictures = undefined;
    this.plan = this.next = undefined;
    this.shape = { key: '', since: 0 };
    this.grip = this.keyGrip = this.over = this.overKey = undefined;
    this.hang.hidden = this.big.hidden = this.rooms.hidden = true;
    this.root.classList.toggle('has-house', run !== undefined);
    this.root.classList.remove('house-open');
    this.markSlots();
    if (!run) return;
    enforce(run.rooms.length > 0 && run.at < run.rooms.length, `house: room ${run.at} of ${run.rooms.length}`);
    enforce(run.landed.every((i) => i < run.rooms.length), 'house: an answer landed below the last room');
    this.at = run.at;
    this.card = this.host.cardUp() ? 1 : 0;
    this.rooms.replaceChildren(
      ...run.rooms.map(({ name }, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = name;
        b.addEventListener('focus', () => {
          this.focused = i;
          this.glide = i;
          this.v = 0;
        });
        b.addEventListener('blur', () => (this.focused = undefined));
        b.addEventListener('click', () => this.enter(i));
        return b;
      }),
    );
    this.label();
    this.makeRoomForIt();
  }

  /** The house hangs under the round panel, as near the middle of the screen as the panel reaches, and the end card starts below it. */
  private makeRoomForIt() {
    const run = this.run;
    if (!run) return;
    const bar = this.slots.closest<HTMLElement>('.bar')!;
    const b = bar.getBoundingClientRect(); // it may be on its way in (Endless's last screen)
    const panel = this.slots.getBoundingClientRect();
    const chip = panel.bottom - b.top;
    const reach = Math.max(0, panel.width / 2 - 44 * (b.width / Math.max(1, toCss(b.width)))); // half the eaves stay under it
    const middle = panel.left + panel.width / 2;
    this.hang.style.left = `${Math.round(toCss(Math.min(middle + reach, Math.max(middle - reach, window.innerWidth / 2)) - b.left))}px`;
    this.hang.style.top = `${Math.round(toCss(chip))}px`;
    const under = run.face === 'day' ? 4 : 14; // the daily's rock ends in a point, which may reach over the card's edge
    const { whole, fold } = this.sizes(run);
    const top = bar.offsetTop + Math.round(toCss(chip)) + 6 + under;
    this.hangsTo = bar.offsetTop + Math.round(toCss(chip)) + HANG_TOP + 8 + whole * 2 + 24; // the plate it hangs on, and a little sky
    this.roomMade = this.up(run);
    this.root.style.setProperty('--card-top', `${top + (whole - this.roomMade) * 2}px`);
    this.root.style.setProperty('--card-rest', `${top + (whole - fold) * 2}px`);
  }
  private hangsTo = 0;

  /** The little house's height, and how much of it goes up into the roof, in its own pixels. */
  private sizes(run: HouseRun) {
    const n = run.rooms.length;
    return run.face === 'day' ? { whole: littleHeight(n), fold: littleFold(n) } : { whole: SHUT_HEIGHT, fold: SHUT_FOLD };
  }
  private up(run: HouseRun): number {
    return Math.round((1 - this.down) * this.sizes(run).fold);
  }

  // ---------------------------------------------------------------------------------------------
  // Let down by scrolling up

  /** The player scrolls up past the top (or down again, less than nothing), by so many of the page's pixels. */
  private let(by: number) {
    if (!this.run || this.out || this.above !== null || by === 0) return;
    this.letTo = clamp01(this.letTo + by / (2 * this.sizes(this.run).fold));
    this.letBy = by;
    this.letSince = 0;
  }

  /** Endless's last screen: the card comes up the page, and the house folds as it comes to its place. `above`: how far it still has to go; null off that page. */
  cardAbove(above: number | null) {
    if (above === null && this.above !== null) this.letTo = 0;
    this.above = above;
  }

  private wireScroll() {
    /** Neither the card nor anything under the pointer has anything left to scroll up to. */
    const atTop = (e: Event) => {
      if (this.host.cardUp() && this.root.querySelector('.console')!.scrollTop > 0) return false;
      for (let el = e.target instanceof Element ? e.target : null; el; el = el.parentElement) if (el.scrollTop > 0) return false;
      return true;
    };
    const ours = () => this.run !== undefined && !this.hang.hidden && this.root.isConnected && this.host.keysFree();
    window.addEventListener(
      'wheel',
      (e) => {
        if (e.defaultPrevented || e.ctrlKey || !ours()) return; // (with Ctrl it is a zoom)
        const by = toCss(e.deltaY * (e.deltaMode === 1 ? 16 : 1));
        if (by > 0 || atTop(e)) this.let(-by);
      },
      { passive: true },
    );
    const one = (e: TouchEvent) => (e.touches.length === 1 && e.target !== this.key ? e.touches[0]!.clientY : undefined);
    window.addEventListener('touchstart', (e) => (this.touching = one(e)), { passive: true });
    window.addEventListener(
      'touchmove',
      (e) => {
        const y = one(e);
        const by = y === undefined || this.touching === undefined ? 0 : toCss(y - this.touching);
        this.touching = y;
        if (ours() && (by < 0 || atTop(e))) this.let(by);
      },
      { passive: true },
    );
    for (const type of ['touchend', 'touchcancel'] as const) window.addEventListener(type, () => (this.touching = undefined), { passive: true });
    // the card is read on: however it was scrolled, the room is the card's
    this.root.addEventListener(
      'scroll',
      (e) => {
        if (e.target instanceof Element && e.target.classList.contains('console') && e.target.scrollTop > 2 && this.above === null) this.letTo = 0;
      },
      { capture: true, passive: true },
    );
    window.addEventListener('keydown', (e) => {
      if (!['ArrowUp', 'PageUp', 'Home'].includes(e.key) || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || this.out || !ours() || !atTop(e)) return;
      this.let(1e4);
    });
  }

  /** Whole while it is the way back out of the big house; else as far down as the player has scrolled it. */
  private fold(dt: number, run: HouseRun, still: boolean) {
    const { fold } = this.sizes(run);
    const covered = this.host.cardUp();
    if (covered !== this.covered) this.letTo = 0;
    this.covered = covered;
    this.letSince += dt;
    if (this.touching === undefined && !this.keyGrip?.lets && this.letSince > REST) this.letTo = this.letTo > (this.letBy > 0 ? 0.25 : 0.75) ? 1 : 0;
    const paged = covered && this.above !== null;
    const to = paged ? clamp01(this.above! / (2 * fold)) : this.out && !covered ? 1 : this.letTo;
    const step = dt / (paged ? 0.06 : FOLD);
    this.down = still || this.hung === 0 ? to : to > this.down ? Math.min(to, this.down + step) : Math.max(to, this.down - step);
    if (this.window) this.window.up = this.up(run);
    if (this.up(run) !== this.roomMade) this.makeRoomForIt();
  }
  private covered = false;

  // ---------------------------------------------------------------------------------------------
  // Out into the house and back

  /** Press the little house: out, or back into the room you came from. */
  press() {
    if (!this.run) return;
    this.swing += 5;
    this.fall += 2.2;
    const covered = this.host.cardUp();
    if (this.out && !covered) return this.enter(this.at);
    sound.game.click();
    if (covered) this.host.putCardAway();
    if (!this.out) this.goOut();
  }

  private goOut() {
    const { plan } = this;
    if (!plan) return;
    this.out = this.wentOut = true;
    this.pan = middleOf(plan, this.at);
    this.v = 0;
    this.glide = undefined;
    this.label();
  }

  /** Look at a room of the house, out in it first if need be. */
  show(room: number) {
    if (!this.run) return;
    enforce(room < this.run.rooms.length, `house: no room ${room}`);
    if (this.host.cardUp()) this.host.putCardAway();
    if (!this.out) this.goOut();
    this.glide = this.lit = room;
    this.flash = 1;
    this.v = 0;
  }

  private enter(room: number) {
    if (!this.run || !this.out) return;
    if (room !== this.at && this.z < 0.9) {
      this.wanted = this.lit = room; // still on the way out of the room it is in, which the picture is held by: in as soon as it is out
      this.flash = 1;
      return;
    }
    this.wanted = undefined;
    sound.game.click();
    if (room !== this.at) {
      this.keep();
      this.at = room;
      this.host.visit(room);
    }
    this.out = false;
    this.grip = undefined; // the sheet goes with the pointer still down on it, and is never told that it let go
    this.v = 0;
    this.glide = undefined;
    if (this.rooms.contains(document.activeElement)) this.key.focus({ preventScroll: true });
    this.label();
  }

  /** The end of Endless looks like nothing in its room's still, so its picture stays as it was left. */
  private keep() {
    const { image, x, y, w, h, cursor } = this.host.view();
    if (cursor || w <= 0 || h <= 0) return;
    const [c, g] = sheet(480, Math.round((480 * h) / w));
    g.drawImage(image, x, y, w, h, 0, 0, c.width, c.height);
    this.left = { room: this.at, picture: c };
  }

  private label() {
    const { run } = this;
    if (!run) return;
    this.key.setAttribute('aria-expanded', String(this.out));
    this.key.setAttribute('aria-label', this.out ? text('house.key.back', { layer: run.rooms[this.at]!.name }) : text('house.key.open'));
    this.rooms.hidden = !this.out;
    this.root.classList.toggle('house-open', this.out);
  }

  /** The room the panel and the little house speak of: the one being passed, or the one stood in. */
  private get here(): number {
    if (!this.out || !this.plan) return this.at;
    return this.glide ?? nearestRoom(this.plan, this.run!.rooms.length, this.pan);
  }

  private markedSlot: number | undefined;
  private markSlots() {
    const here = this.out ? this.here : undefined;
    if (here === undefined && this.markedSlot === undefined) return;
    this.markedSlot = here;
    for (const s of this.slots.querySelectorAll<HTMLElement>('.slot[data-round]')) s.classList.toggle('here', here !== undefined && this.run?.landed[Number(s.dataset.round)] === here);
  }

  // ---------------------------------------------------------------------------------------------
  // The pointer and the keys

  private wireKey() {
    const { key } = this;
    /** From the house's top middle, in the hanging sheet's pixels. */
    const spot = (e: PointerEvent) => {
      const b = this.hangC.getBoundingClientRect();
      return { x: toCss(e.clientX - b.left) - HANG_W / 2, y: toCss(e.clientY - b.top) - HANG_TOP - 8 };
    };
    key.addEventListener('pointerenter', (e) => {
      this.overKey = spot(e);
      if (e.pointerType !== 'touch') this.window?.open(true, this.here);
    });
    key.addEventListener('pointerleave', (e) => {
      if (this.keyGrip) return; // held: it answers wherever the pointer goes
      this.overKey = undefined;
      if (e.pointerType !== 'touch') this.window?.open(false, this.here);
    });
    key.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      const p = spot(e);
      this.overKey = p;
      this.keyGrip = { ...p, from: p.y, moved: 0, floors: this.window?.isOpen ?? false, lets: !this.window?.isOpen && !this.out && this.letTo < 1 && this.above === null, touch: e.pointerType === 'touch' };
      key.setPointerCapture(e.pointerId);
    });
    key.addEventListener('pointermove', (e) => {
      if (!e.isPrimary) return;
      const p = spot(e);
      this.overKey = p;
      const g = this.keyGrip;
      if (!g) return;
      const dy = p.y - g.y;
      g.moved += Math.abs(p.x - g.x) + Math.abs(dy);
      if (g.floors) this.window?.drag(dy / 2);
      else if (g.lets) this.let(dy);
      else if (!this.window) this.pull = clamp(p.y - g.from, 0, 14);
      g.x = p.x;
      g.y = p.y;
    });
    const up = (e: PointerEvent) => {
      const g = this.keyGrip;
      if (!g || !e.isPrimary) return;
      this.keyGrip = undefined;
      this.window?.release();
      const far = this.pull > PULL;
      if (e.type !== 'pointerup') return;
      if (g.touch) this.overKey = undefined;
      if (g.moved < TAP) {
        if (this.window) this.pressWindow(this.window, spot(e), g.touch);
        else this.press();
      } else if (far) this.press();
    };
    key.addEventListener('pointerup', up);
    key.addEventListener('pointercancel', up);
    // the pointer's press is answered above, as it lets go; this is the keyboard's
    key.addEventListener('click', (e) => {
      if (e.detail === 0) this.press();
    });
    key.addEventListener(
      'wheel',
      (e) => {
        if (!this.window?.isOpen && !this.out) return; // it is let down, or goes up again (wireScroll)
        e.preventDefault();
        if (this.window?.isOpen) this.window.push(e.deltaY * 2.2);
        else this.push(e.deltaY);
      },
      { passive: false },
    );
    // a finger anywhere else closes it again
    window.addEventListener('pointerdown', (e) => {
      if (this.window?.isOpen && e.target !== key) this.window.open(false, this.here);
    });
  }

  /** Endless's: a finger opens it first; then a room shows that room in the big house, and anything else is the house itself. */
  private pressWindow(w: WindowHouse, p: { x: number; y: number }, touch: boolean) {
    if (touch && !w.isOpen) return w.open(true, this.here);
    const way = w.arrowAt(p.x, p.y);
    if (way) return w.push(way * 238);
    const room = w.roomAt(p.x, p.y);
    w.open(false, this.here);
    if (room === undefined) return this.press();
    this.swing += 2;
    sound.game.click();
    this.show(room);
  }

  private push(by: number) {
    this.glide = undefined;
    if (this.plan) this.v += (by * 9 * this.plan.rw) / this.W;
  }

  private wireBig() {
    const c = this.big;
    const spot = (e: PointerEvent) => ({ x: e.clientX, y: e.clientY });
    c.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !e.isPrimary || !this.out) return; // one finger moves it: a second is not another drag
      e.preventDefault(); // the focus stays where it is
      this.over = spot(e);
      this.grip = { ...spot(e), moved: 0 };
      this.v = 0;
      this.glide = undefined;
      c.setPointerCapture(e.pointerId);
    });
    c.addEventListener('pointermove', (e) => {
      if (!e.isPrimary) return;
      this.over = spot(e);
      const g = this.grip;
      if (!g || !this.plan) return;
      const dy = (e.clientY - g.y) / this.plan.px;
      g.moved += Math.abs(e.clientX - g.x) + Math.abs(e.clientY - g.y);
      g.x = e.clientX;
      g.y = e.clientY;
      this.pan -= dy;
      this.v = lerp(this.v, -dy * 60, 0.5);
    });
    const up = (e: PointerEvent) => {
      if (!e.isPrimary) return;
      const g = this.grip;
      this.grip = undefined;
      if (!g || e.type !== 'pointerup' || g.moved >= TAP) return;
      const room = this.roomUnder(spot(e));
      if (e.pointerType === 'touch') this.over = undefined;
      if (room !== undefined) this.enter(room);
    };
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
    c.addEventListener('pointerleave', () => {
      if (!this.grip) this.over = undefined;
    });
    c.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        if (this.out) this.push(e.deltaY);
      },
      { passive: false },
    );
  }

  private wireKeys() {
    window.addEventListener('keydown', (e) => {
      if (!this.out || !this.run || !this.root.isConnected || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || !this.host.keysFree() || this.host.cardUp()) return; // over it, the card has them
      const n = this.run.rooms.length;
      const to = { ArrowUp: this.here - 1, ArrowDown: this.here + 1, PageUp: this.here - 2, PageDown: this.here + 2, Home: 0, End: n - 1 }[e.key];
      if (e.key === 'Escape') {
        if (!e.repeat) this.enter(this.at);
      } else if (to !== undefined) (this.rooms.children[clamp(to, 0, n - 1)] as HTMLElement).focus({ preventScroll: true });
      else return;
      e.preventDefault();
    });
  }

  private look(): Look {
    return lookFrom(this.plan!, this.W, this.H, this.at, this.pan, this.z);
  }
  private roomUnder(p: { x: number; y: number }): number | undefined {
    return this.plan && this.run ? roomAt(this.plan, this.look(), this.run.rooms.length, p.x, p.y) : undefined;
  }

  // ---------------------------------------------------------------------------------------------
  // Every frame

  update(now: number) {
    const { run } = this;
    if (!run) return;
    const dt = this.last === undefined ? 0 : Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.fit(run);
    this.gather(run);
    this.step(dt, run);
    this.markSlots();
    this.drawHang(run);
    this.drawBig(run);
  }

  /** The screen's shape is the rooms' shape: another one is another house, which takes this one's place when it is whole. */
  private fit(run: HouseRun) {
    const W = window.innerWidth;
    const H = Math.max(window.innerHeight, document.documentElement.clientHeight || 0); // the world's own measure (Scene.resize)
    const dpr = window.devicePixelRatio || 1;
    if (W <= 0 || H <= 0) return;
    const key = `${W} ${H} ${dpr}`;
    if (key !== this.shape.key) {
      this.shape = { key, since: this.since };
      this.makeRoomForIt();
    }
    const has = (f: Fitted | undefined) => f !== undefined && f.W === W && f.H === H && f.dpr === dpr;
    const { plan, pictures } = this;
    const up = plan && pictures && { W: this.W, H: this.H, dpr: this.dpr, plan, pictures };
    if (has(up)) {
      if (this.next) this.callOff?.(); // back to the shape it had
      this.next = undefined;
      return;
    }
    if (!has(this.next?.fitted)) {
      if (up && this.since - this.shape.since < SETTLED) return;
      const to = planFor(W, H, dpr);
      const fitted: Fitted = { W, H, dpr, plan: to, pictures: new Pictures(run.rooms.map((r) => r.id), to.upright, H / W) };
      const next = { fitted, house: undefined as BigHouse | undefined, since: this.since };
      this.callOff?.();
      this.callOff = paintAhead(to, run.rooms.map((r) => r.tint), run.ground, (h) => {
        if (this.next === next) next.house = h;
        else this.setHouse(h); // it is up already, with nothing before it to wait behind
      });
      this.next = next;
    }
    const next = this.next!;
    next.fitted.pictures.gather();
    const whole = next.house !== undefined && (next.fitted.pictures.all || this.since - next.since > PATIENCE);
    if (up && this.house && !whole) return;
    this.next = undefined;
    this.putUp(next.fitted);
    if (next.house) this.setHouse(next.house);
  }

  private putUp({ W, H, dpr, plan, pictures }: Fitted) {
    const was = this.plan;
    this.pan = was ? (this.pan / (was.rh / 2 + was.gap)) * (plan.rh / 2 + plan.gap) : middleOf(plan, this.at);
    [this.W, this.H, this.dpr, this.plan, this.pictures] = [W, H, dpr, plan, pictures];
    this.big.width = Math.round(W * dpr);
    this.big.height = Math.round(H * dpr);
    this.corners = undefined;
    this.fresh = true;
  }

  private setHouse(h: BigHouse) {
    this.house = h;
    this.plume = new Plume(h.scale);
  }

  /** The hanging house is drawn once its pictures are there, and once more if some came late. */
  private gather(run: HouseRun) {
    const p = this.pictures;
    if (!p) return;
    const more = p.gather() || this.fresh;
    this.fresh = false;
    const drawn = this.day !== undefined || this.window !== undefined;
    if (drawn ? !(more && p.all) : !p.all && this.since < PATIENCE) return;
    const rooms = run.rooms.map((r, i) => ({ ...r, picture: p.at(i) }));
    if (run.face === 'run') this.window = new WindowHouse(rooms, run.ground, run.total, reducedMotion);
    else {
      const drawn = new Map<number, { house: LittleHouse; hot: HTMLCanvasElement }>();
      this.day = (up) => {
        let d = drawn.get(up);
        if (!d) {
          const house = littleHouse(rooms, run.ground, up);
          drawn.set(up, (d = { house, hot: amberEdge(house.c) }));
        }
        return d;
      };
    }
    this.hang.hidden = false;
  }

  private step(dt: number, run: HouseRun) {
    const still = reducedMotion();
    const go = (v: number, to: number, speed: number) => (still ? to : v < to ? Math.min(to, v + dt * speed) : Math.max(to, v - dt * speed));
    this.t += dt;
    this.since += dt;
    this.card = go(this.card, this.host.cardUp() ? 1 : 0, 3.2);
    if (this.house || !this.out) this.z = go(this.z, this.out ? 1 : 0, 1 / ZOOM); // pressed before it is painted: it opens once it is
    if (this.wanted !== undefined && this.z >= 0.9) this.enter(this.wanted);
    this.fold(dt, run, still);
    this.flash = Math.max(0, this.flash - dt / 1.6);
    // the little house: it drops in on its chains, and swings
    if (!this.keyGrip) this.pull *= Math.exp(-dt * 11);
    if (!this.hang.hidden && (run.arrived || this.since > WAIT)) {
      if (still) {
        this.drop = 1;
        this.hung = 9;
      } else {
        this.hung += dt;
        this.fall += ((1 - this.drop) * 210 - this.fall * 13) * dt;
        this.drop += this.fall * dt;
      }
      if (this.hung > 0.16 && !this.kicked) {
        this.kicked = true;
        this.swing += 4.5;
      }
    }
    this.swing += (-this.sway * 30 - this.swing * 1.5) * dt;
    this.sway = still ? 0 : this.sway + this.swing * dt;
    this.window?.step(dt, this.here);
    // the big one
    const { plan } = this;
    if (!plan) return;
    if (this.glide !== undefined) {
      const d = middleOf(plan, this.glide) - this.pan;
      this.pan += d * (still ? 1 : Math.min(1, dt * 4.5));
      if (Math.abs(d) < 0.5) this.glide = undefined;
    }
    if (!this.grip) {
      this.pan += this.v * dt;
      this.v *= Math.exp(-dt * 3.2);
    }
    if (this.house) this.pan = panWithin(plan, run.rooms.length, this.house.ridge - this.house.y0, this.pan, this.hangsTo * uiZoom());
  }

  // ---------------------------------------------------------------------------------------------
  // Drawing

  private drawBig(run: HouseRun) {
    const { house, plan, plume } = this;
    const shows = this.z > 0 && house !== undefined;
    if (this.big.hidden === shows) this.big.hidden = !shows;
    if (!shows || !plan || !plume) return;
    const g = this.bigG;
    const { W, H } = this;
    const still = reducedMotion();
    const k = softstep(this.z);
    const look = this.look();
    const { u } = look;
    const near = this.here;
    const hover = this.out && !this.grip && this.over ? this.roomUnder(this.over) : undefined;
    this.big.classList.toggle('on-room', hover !== undefined);
    this.big.classList.toggle('is-held', this.grip !== undefined);
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.imageSmoothingEnabled = false;
    g.fillStyle = '#0c0a11';
    g.fillRect(0, 0, W, H);
    // the house, only the rows in view
    const snap = (v: number) => Math.round(v * this.dpr) / this.dpr;
    const ox = look.x - house.x0 * u;
    const oy = look.y - house.y0 * u;
    const a = Math.max(0, Math.floor(-oy / u));
    const b = Math.min(house.h, Math.ceil((H - oy) / u));
    if (b > a) g.drawImage(house.c, 0, a, house.w, b - a, snap(ox), snap(oy + a * u), snap(house.w * u), snap((b - a) * u));
    if (oy + (house.smoke.y + 2 * house.scale) * u > 0)
      g.drawImage(plume.at(still ? 3 : this.t), snap(ox + (house.smoke.x - 3.2 * house.scale) * u), snap(oy + (house.smoke.y - plume.h + 1) * u), snap(plume.w * u), snap(plume.h * u));
    // its rooms
    const q = plan.px / 2;
    for (let i = 0; i < run.rooms.length; i++) {
      const X = look.x + roomX(plan, i) * u;
      const Y = look.y + roomY(plan, i) * u;
      const x = snap(X);
      const y = snap(Y);
      const w = snap(X + plan.rw * u) - x;
      const h = snap(Y + plan.rh * u) - y;
      if (y > H || y + h < 0 || x > W || x + w < 0) continue;
      const marked = i === hover || i === this.focused || (i === this.lit && this.flash > 0);
      if (k > 0.5 && marked && (i === hover || i === this.focused || Math.sin(this.flash * 22) > 0)) {
        const e = Math.round(u * 4);
        g.fillStyle = AMBER;
        g.fillRect(x - e, y - e, w + 2 * e, h + 2 * e);
        g.fillStyle = OUTLINE;
        g.fillRect(x - 2, y - 2, w + 4, h + 4);
      }
      g.imageSmoothingEnabled = u < 0.9 * (W / plan.rw);
      const picture = (i === this.left?.room ? this.left.picture : undefined) ?? this.pictures?.at(i);
      let live: RoomView | undefined;
      if (i === this.at) {
        // the room you are in goes on living: it is the world's own picture
        live = this.host.view();
        if (live.w > 0 && live.h > 0) g.drawImage(live.image, live.x, live.y, live.w, live.h, x, y, w, h);
      } else if (picture) g.drawImage(picture, x, y, w, h);
      else {
        g.fillStyle = run.rooms[i]!.tint;
        g.fillRect(x, y, w, h);
      }
      g.imageSmoothingEnabled = false;
      const want = marked || i === near ? 0 : 0.34;
      this.dim[i] = lerp(this.dim[i] ?? want, want, still ? 1 : 0.14);
      g.globalAlpha = this.dim[i]! * k;
      g.fillStyle = '#0a0812';
      g.fillRect(x, y, w, h);
      g.globalAlpha = 1;
      if (live?.cursor && k > 0.5) this.drawCursor(x + w / 2, y + (h * cursorRow(W, H, window.devicePixelRatio) * pixelScale(W, H, window.devicePixelRatio)) / H, q);
    }
    g.globalAlpha = k;
    g.drawImage((this.corners ??= darkCorners(plan.vw, plan.vh)), 0, 0, W, H);
    g.globalAlpha = 1;
  }

  /** You are here: the game's cursor in its brackets, `q` screen pixels to a pixel. */
  private drawCursor(x0: number, y0: number, q: number) {
    const g = this.bigG;
    const x = Math.round(x0 - 14 * q);
    const y = Math.round(y0 - 14 * q);
    const r = (a: number, b: number, w: number, h: number, c: string) => {
      g.fillStyle = c;
      g.fillRect(x + a * q, y + b * q, w * q, h * q);
    };
    r(0, 0, 28, 28, '#000');
    for (const cx of [0, 1]) for (const cy of [0, 1]) {
      r(cx * 20, cy * 26, 8, 2, AMBER);
      r(cx * 26, cy * 20, 2, 8, AMBER);
    }
    if (reducedMotion() || Math.sin(this.t * 6) > -0.3) r(11, 7, 6, 14, CREAM);
  }

  private drawHang(run: HouseRun) {
    const { window: endless, day } = this;
    if (!endless && !day) return;
    const g = this.hangG;
    const height = endless ? 440 : littleHeight(run.rooms.length) * 2 + 64;
    const k = Math.max(1, Math.round((window.devicePixelRatio || 1) * uiZoom()));
    if (this.hangC.width !== HANG_W * k || this.hangC.height !== height * k) {
      this.hangC.width = HANG_W * k;
      this.hangC.height = height * k;
      this.hangC.style.height = `${height}px`;
    }
    g.setTransform(k, 0, 0, k, 0, 0);
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, HANG_W, height);
    const hot = this.overKey !== undefined || this.key.matches(':focus-visible');
    if (endless) this.drawWindow(endless, hot);
    else this.drawDay(run, day!(this.up(run)), hot);
  }

  private sized = '';
  /** The key covers the house as it hangs now. */
  private keyAt(w: number, h: number) {
    const s = `${w},${h}`;
    if (s === this.sized) return;
    this.sized = s;
    Object.assign(this.key.style, { top: `${HANG_TOP}px`, width: `${w}px`, height: `${h}px`, marginLeft: `${-w / 2}px` });
  }

  /** Its own dark place, so that it never hangs brown on brown. */
  private plate(w: number, h: number, a: number) {
    if (a <= 0) return;
    const g = this.hangG;
    const cx = HANG_W / 2;
    g.globalAlpha = a;
    g.fillStyle = '#000';
    g.fillRect(cx - w / 2 - 2, 0, w + 4, h + 8);
    g.fillStyle = '#34303f';
    g.fillRect(cx - w / 2, 0, w, h);
    g.fillStyle = NIGHT_3;
    g.fillRect(cx - w / 2 + 1, 0, w - 2, h - 1);
    g.globalAlpha = 1;
  }

  /** Two chains, `spread` screen pixels off the middle, down to where the house hangs `dy` below the sheet's top row. */
  private chains(h: number, spread: number, dy: number, at: (y: number) => number) {
    const g = this.hangG;
    for (const s of [-1, 1])
      for (let y = -h - 20; y < 12; y++) {
        const Y = HANG_TOP + dy + y * 2;
        if (Y < 0) continue;
        const link = ((y % 4) + 4) % 4;
        const x = HANG_W / 2 + s * spread + at(y);
        g.fillStyle = OUTLINE;
        g.fillRect(x - 4, Y, 8, 2);
        g.fillStyle = LINK;
        g.fillRect(x - (link === 3 ? 1 : 2), Y, link === 3 ? 2 : 4, 2);
        if (link !== 1) continue;
        g.fillStyle = LINK_DARK;
        g.fillRect(x - 1, Y, 2, 2);
      }
  }

  private drawDay(run: HouseRun, { house, hot: amber }: { house: LittleHouse; hot: HTMLCanvasElement }, hot: boolean) {
    const g = this.hangG;
    const cx = HANG_W / 2;
    const dy = Math.round(-(1 - this.drop) * (house.h + 12) + this.pull * 0.5) * 2 + 8;
    const at = (y: number) => Math.round(this.sway * (y + 8) * 0.09) * 2;
    this.keyAt(92, house.h * 2 + 10);
    this.plate(112, house.h * 2 + 20, softstep(this.z) * (1 - this.card));
    this.chains(house.h, 30, dy, at);
    // somebody is home: slow puffs, square ones
    for (let i = 0; i < 5; i++) {
      const f = ((reducedMotion() ? 0.3 : this.t * 0.13) + i / 5) % 1;
      const r = 2 * (1 + Math.floor(f * 3));
      g.globalAlpha = 0.55 * (1 - f);
      g.fillStyle = '#b9b2c6';
      g.fillRect(Math.round((cx + 22 + at(0) + Math.sin(f * 5 + i) * 4.8 + f * 18) / 2) * 2, Math.round((HANG_TOP + dy - 2 - f * 52) / 2) * 2, r, r);
    }
    g.globalAlpha = 1;
    // swung row by row, so it stays pixels
    const im = hot ? amber : house.c;
    for (let y = 0; y < im.height; y++) g.drawImage(im, 0, y, im.width, 1, cx - house.cx * 2 + at(y), HANG_TOP + dy + y * 2, im.width * 2, 2);
    // its lights come on from the top, and yours is the bright one
    const here = this.here;
    const each = Math.min(0.13, 1.3 / run.rooms.length);
    house.windows.forEach((w, i) => {
      if (w.h <= 0) return;
      const x = cx + w.x * 2 + at(w.y);
      const y = HANG_TOP + dy + w.y * 2;
      if (this.hung < 0.75 + i * each) {
        g.globalAlpha = 0.82;
        g.fillStyle = '#0c0a11';
        g.fillRect(x, y, w.w * 2, w.h * 2);
        g.globalAlpha = 1;
      } else if (i === here && (reducedMotion() || Math.sin(this.t * 5) > -0.2)) {
        g.fillStyle = AMBER;
        g.fillRect(x - 2, y - 2, w.w * 2 + 4, w.h * 2 + 4);
        g.fillStyle = '#fffbe6';
        g.fillRect(x, y, w.w * 2, w.h * 2);
      }
    });
  }

  private drawWindow(w: WindowHouse, hot: boolean) {
    const g = this.hangG;
    const k = w.openness;
    const h = w.height;
    const dy = Math.round(-(1 - this.drop) * (h + 12)) * 2 + 8;
    const at = (y: number) => Math.round(this.sway * (y + 8) * 0.09 * (1 - k)) * 2;
    this.keyAt(w.halfWidth * 4 + 24, h * 2 + 12);
    this.plate(w.halfWidth * 4 + 32, h * 2 + 16, Math.max(softstep(this.z) * (1 - this.card), k));
    this.chains(h, Math.round(lerp(15, 36, k)) * 2, dy, at);
    const p = this.overKey;
    w.paint({ at: this.at, here: this.here, hot, hover: p && w.isOpen ? w.roomAt(p.x, p.y) : undefined, blink: reducedMotion() || Math.sin(this.t * 5) > -0.2 });
    for (let y = 0; y < h; y++) g.drawImage(w.c, 0, y * 2, SHEET.w, 2, HANG_W / 2 - SHEET.w / 2 + at(y), HANG_TOP + dy + y * 2, SHEET.w, 2);
  }
}

/** The rooms' own soft dark corners, over the whole house. */
function darkCorners(w: number, h: number): HTMLCanvasElement {
  const [c, g] = sheet(w, h);
  const im = g.createImageData(w, h);
  for (let y = 0, z = 0; y < h; y++)
    for (let x = 0; x < w; x++, z += 4) {
      const a = softRamp(0.42, 1.02, Math.hypot((x / w - 0.5) * 1.25, (y / h - 0.5) * 1.35)) * 0.62;
      im.data.set([10, 7, 16, (Math.floor(a * 14 + weave(x, y)) / 14) * 255], z);
    }
  g.putImageData(im, 0, 0);
  return c;
}
