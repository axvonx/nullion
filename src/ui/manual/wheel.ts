import './manual.css';
import { enforce } from '../../core/enforce';
import { Drum, ROUND, across, unroll } from '../../game/drum';
import type { Drawer } from '../../game/manual-file';
import { reducedMotion } from '../../looks';
import { text } from '../../text';
import { toCss } from '../ui-scale';
import { isSecondFinger, whenLetGo } from './dom';

/** CSS px from one notch to the next: a name is wider than it is high. */
const PITCH = { across: 148, upright: 58 };
/** The least a finger is given to tap, in CSS px. */
const FINGER = 44;
/** How high it is upright, in CSS px: as low as leaves FINGER to tap of the second notch from the middle. */
const HIGH = 300;
/** How far round the drum notches are drawn, in radians from the middle: past its rim. */
const SEEN = 1.35;
/** A scroll this long after the last, in ms, is a new one. */
const NEW_SCROLL = 220;
/** How long a notch is felt in the finger, in ms. */
const BUZZ = 4;

export interface WheelOptions {
  drawers: Drawer[];
  at: number;
  /** Lying on its side, under a drawer; else upright, beside one. */
  across: boolean;
  /** Draws one more place past the last drawer, black and unnamed, that cannot be chosen: somewhere the player cannot open yet. */
  blankEnd?: boolean;
  /** It stopped at another drawer than before. */
  onRest(i: number): void;
}

/**
 * Chooses a drawer: a drum with a name on each notch, turned by finger, mouse, scroll wheel or keys. How it moves is the
 * Drum's (src/game/drum.ts). It fills the width it is given. It asks for frames only while it turns by itself.
 */
export class Wheel {
  readonly el = document.createElement('div');
  private readonly band = document.createElement('div');
  /** The notches drawn, by number. */
  private readonly cells = new Map<number, HTMLElement>();
  private readonly pitch: number;
  private readonly drum: Drum;
  private drawers: Drawer[];
  private finger: number | null = null;
  /** When the last scroll event was, wherever, and whether that scroll began on the wheel. */
  private scrolled = -Infinity;
  private ours = false;
  private raf = 0;
  private last = 0;
  private readonly size = new ResizeObserver(() => this.paint());
  private readonly life = new AbortController();

  constructor(private readonly o: WheelOptions) {
    const { el, band } = this, { signal } = this.life;
    this.drawers = o.drawers;
    this.pitch = o.across ? PITCH.across : PITCH.upright;
    this.drum = new Drum({ count: o.drawers.length, pitch: this.pitch, at: o.at, onNotch: buzz, onRest: (i) => o.onRest(i) });
    el.className = `mn-wheel ${o.across ? 'mn-wheel-across' : 'mn-wheel-upright'}`;
    el.tabIndex = 0;
    el.setAttribute('role', 'slider');
    el.setAttribute('aria-label', text('cabinet.wheel.label'));
    el.setAttribute('aria-orientation', o.across ? 'horizontal' : 'vertical');
    el.setAttribute('aria-valuemin', '0');
    el.style.touchAction = o.across ? 'pan-y' : 'none';
    el.style.setProperty('--pitch', `${this.pitch}px`);
    if (!o.across) el.style.height = `${HIGH}px`;
    band.className = 'mn-wheel-band';
    const lens = document.createElement('div');
    lens.className = 'mn-wheel-lens';
    el.append(band, lens);
    el.addEventListener('pointerdown', (e) => this.grab(e), { signal });
    el.addEventListener('pointermove', (e) => this.pull(e), { signal });
    el.addEventListener('pointerup', (e) => this.letGo(e.pointerId, e.timeStamp, this.tapped(e)), { signal });
    for (const gone of ['pointercancel', 'lostpointercapture'] as const) el.addEventListener(gone, (e) => this.letGo(e.pointerId, e.timeStamp, 0), { signal }); // the page scrolls instead, or something else took it
    el.addEventListener('keydown', (e) => this.key(e), { signal });
    el.addEventListener('wheel', (e) => this.scroll(e), { signal, passive: false });
    // A scroll belongs to whatever it began over, so running down the page never turns a wheel that slides under the pointer.
    window.addEventListener('wheel', (e) => this.watch(e), { signal, capture: true, passive: true });
    this.size.observe(el);
    this.paint();
  }

  /** The same drawers after a dot or a seal on them changed: it stays in the hand, or goes on turning. */
  update(drawers: Drawer[]): void {
    enforce(drawers.length === this.drawers.length && drawers.every((d, i) => d.id === this.drawers[i]!.id), 'Field Manual: a wheel updated with other drawers');
    this.drawers = drawers;
    for (const [i, c] of this.cells) this.write(c, i);
    this.paint();
  }

  /** Other drawers in their place, there without turning; out of the hand too. */
  reset(drawers: Drawer[], at: number): void {
    enforce(!this.life.signal.aborted, 'Field Manual: a wheel reset after it was disposed of');
    this.drum.reset(drawers.length, at);
    this.drawers = drawers;
    this.finger = null;
    this.el.classList.remove('is-held');
    for (const c of this.cells.values()) c.remove();
    this.cells.clear();
    this.paint();
  }

  dispose(): void {
    this.life.abort();
    this.finger = null;
    this.size.disconnect();
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.el.remove();
  }

  // ---- the hand

  private grab(e: PointerEvent): void {
    if (isSecondFinger(e, this.finger)) return;
    if (this.finger !== null) this.letGo(this.finger, e.timeStamp, 0);
    if (e.button !== 0) return;
    this.finger = e.pointerId;
    this.el.setPointerCapture(e.pointerId);
    whenLetGo(e.pointerId, (end) => this.letGo(end.pointerId, end.timeStamp, 0), this.life.signal);
    this.el.classList.add('is-held');
    this.turn(() => this.drum.down(this.along(e), e.timeStamp));
  }

  private pull(e: PointerEvent): void {
    if (e.pointerId === this.finger) this.turn(() => this.drum.drag(this.along(e), e.timeStamp));
  }

  private letGo(pointerId: number, at: number, notches: number): void {
    if (pointerId !== this.finger) return;
    this.finger = null;
    this.el.classList.remove('is-held');
    this.turn(() => this.drum.up(at, notches * this.pitch));
  }

  /** Where a pointer is along the wheel, in CSS px. */
  private along(e: PointerEvent): number {
    return toCss(this.o.across ? e.clientX : e.clientY);
  }

  /** Which notch a pointer is over, counted from the middle. One the rim leaves less than a finger's room goes to the next inwards. */
  private tapped(e: PointerEvent): number {
    const box = this.el.getBoundingClientRect(), { pitch, length } = this;
    const middle = toCss(this.o.across ? box.x + box.width / 2 : box.y + box.height / 2);
    const edge = (notches: number) => Math.min(length / 2, across(notches, pitch, length));
    let n = Math.round(unroll(this.along(e) - middle, length) / pitch);
    while (n && edge(Math.abs(n) + 0.5) - edge(Math.abs(n) - 0.5) < FINGER) n -= Math.sign(n);
    return n;
  }

  private key(e: KeyboardEvent): void {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const { drum } = this, by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1, PageDown: 5, PageUp: -5 }[e.key];
    if (by) this.turn(() => drum.nudge(by));
    else if (e.key === 'Home') this.turn(() => drum.to(0));
    else if (e.key === 'End') this.turn(() => drum.to(this.drawers.length - 1));
    else return;
    e.preventDefault(); // the page's own keys wait
    e.stopPropagation();
  }

  private watch(e: WheelEvent): void {
    if (e.timeStamp - this.scrolled > NEW_SCROLL) this.ours = e.target instanceof Node && this.el.contains(e.target);
    this.scrolled = e.timeStamp;
  }

  private scroll(e: WheelEvent): void {
    if (!this.ours) return;
    const by = this.o.across && Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!this.turn(() => this.drum.scroll(by))) return;
    e.preventDefault();
    e.stopPropagation();
  }

  /** Does something to the drum, and shows what came of it. */
  private turn<T>(act: () => T): T {
    this.drum.still = reducedMotion();
    const did = act();
    this.paint();
    this.ask();
    return did;
  }

  // ---- frames

  /** Asks for the next frame, if it turns by itself; held, it moves with the finger alone. */
  private ask(since = performance.now()): void {
    if (this.raf || this.finger !== null || !this.drum.moving) return;
    this.last = since;
    this.raf = requestAnimationFrame((now) => this.frame(now));
  }

  private frame(now: number): void {
    this.raf = 0;
    if (this.finger !== null) return;
    this.drum.step(Math.max(0, now - this.last)); // a frame is stamped with its start, which can be before it was asked for
    this.paint();
    this.ask(now);
  }

  // ---- what it shows

  /** How long the drum is, in CSS px; none before it is on the page. */
  private get length(): number {
    return this.o.across ? this.el.clientWidth : this.el.clientHeight;
  }

  private paint(): void {
    const { el, drum, pitch, length, drawers } = this, { name, sealed } = drawers[drum.at]!;
    el.setAttribute('aria-valuemax', String(drawers.length - 1));
    el.setAttribute('aria-valuenow', String(drum.at));
    el.setAttribute('aria-valuetext', sealed ? text('cabinet.wheel.sealed', { name }) : name);
    if (!length) return; // drawn when it has a size
    const radians = pitch / (length * ROUND), most = drawers.length - (this.o.blankEnd ? 0 : 1);
    const from = Math.max(0, Math.ceil(drum.pos - SEEN / radians)), to = Math.min(most, Math.floor(drum.pos + SEEN / radians));
    for (const [i, c] of this.cells)
      if (i < from || i > to) {
        c.remove();
        this.cells.delete(i);
      }
    for (let i = from; i <= to; i++) {
      const c = this.cell(i), on = i - drum.pos, facing = Math.cos(on * radians), px = across(on, pitch, length);
      c.style.transform = this.o.across ? `translateX(${px}px) scaleX(${facing})` : `translateY(${px}px) scaleY(${facing})`;
      if (i < drawers.length) c.style.opacity = String(Math.max(0.12, facing ** 2)); // the blank one is as black everywhere
      c.classList.toggle('is-on', i === drum.at);
    }
    el.style.setProperty('--turned', `${-drum.pos * pitch}px`);
  }

  private cell(i: number): HTMLElement {
    const there = this.cells.get(i);
    if (there) return there;
    const c = document.createElement('div');
    c.className = 'mn-wheel-cell';
    this.write(c, i);
    this.band.append(c);
    this.cells.set(i, c);
    return c;
  }

  private write(c: HTMLElement, i: number): void {
    const d = this.drawers[i];
    if (!d) return c.classList.add('is-blank'); // the one past the last
    c.classList.toggle('is-sealed', d.sealed);
    c.replaceChildren(...(d.no ? [part('mn-wheel-no', d.no)] : []), part('mn-wheel-name', d.name), ...(d.unread ? [part('mn-wheel-new')] : []));
  }
}

function part(className: string, words = ''): HTMLElement {
  const s = document.createElement('span');
  s.className = className;
  s.textContent = words;
  return s;
}

/** A notch felt in the finger. */
export function buzz(): void {
  if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(BUZZ); // before that the browser refuses, and says so
}
