import { hasModel, loadModel, modelRoom, type Model } from '../../render/models/files';
import size from '../../render/models/look.json';
import type { ModelLook } from '../../render/models/look';
import { reducedMotion } from '../../looks';
import { castPlate, castUrl, scaleToFit } from './plate';

/** Where a plate gets its models and what draws them. Tests pass fakes. */
export interface LiveDeps {
  load(key: string): Promise<Model>;
  look(): Promise<ModelLook>;
}
const PACKED: LiveDeps = { load: loadModel, look: async () => new (await import('../../render/models/look')).ModelLook() };

/** Radians for a pixel of dragging, and for a press of an arrow key. */
const DRAG = 1 / 100, KEY = Math.PI / 12;
/** How it runs on when let go: at the speed of the last FLICK ms, evenly down to none in COAST seconds. */
const FLICK = 90, COAST = 0.5;
/** Seconds to face the front again. */
const FACE = 0.3;
/** Two taps this close, in ms, are one double tap; a tap moves less than this, in px. */
const TWICE = 350, TAP = 6;

const px = (n: number) => `${n}px`;

/**
 * A found critter or prop on its plate: its still at once, then its model in the same place, doing its own act and turned by dragging.
 * Where a model cannot be had the still stays. It asks for frames only while something moves.
 *
 * Make one for the whole manual and move `el` to where it is wanted: each has a WebGL context of its own, from its first model
 * until dispose(). `show(null, '')` when nothing shows it, or it goes on moving unseen.
 *
 * The box of `el` is the room the thing needs to turn in all the way round (`room`, in pixels of the picture, times the scale):
 * nothing is ever drawn outside it, it is known as soon as show() returns, and the still's middle is not always its own.
 * `fit` sets the scale.
 */
export class LivePlate {
  readonly el = document.createElement('div');
  /** Holds the still and the canvas at one CSS px to a pixel of theirs, and is scaled as a whole: laid out apart, they end up a screen pixel off each other. */
  private readonly stage = document.createElement('div');
  private readonly canvas = document.createElement('canvas');
  private still: HTMLImageElement | null = null;
  private key: string | null = null;
  private box: { w: number; h: number } | null = null;
  /** What was last asked for: whatever arrives for an earlier one is let be. */
  private asked = 0;
  private gone = false;
  private readonly said = new Set<string>();

  private looking: Promise<ModelLook> | null = null;
  private look: ModelLook | null = null;
  /** The model to draw, once it is here. */
  private model: Model | null = null;
  private live = false;

  private raf = 0;
  /** When the last frame was, if frames follow on each other. */
  private last: number | null = null;
  private seconds = 0;
  /** How far it is turned from its front, in radians: to the right is more. */
  private turned = 0;
  /** A turn that goes on by itself: how far it has come after so many seconds. */
  private glide: { t: number; secs: number; at(t: number): number } | null = null;
  private drag: { id: number; from: number; x: number; moved: boolean; trail: { x: number; t: number }[] } | null = null;
  private tapped = -Infinity;

  constructor(private readonly deps: LiveDeps = PACKED) {
    const { el, stage, canvas } = this;
    el.className = 'mn-live';
    el.setAttribute('role', 'img');
    el.tabIndex = 0;
    el.hidden = true;
    Object.assign(el.style, { position: 'relative', overflow: 'hidden', touchAction: 'pan-y', userSelect: 'none' });
    canvas.width = size.canvas.w;
    canvas.height = size.canvas.h;
    canvas.hidden = true;
    Object.assign(canvas.style, { position: 'absolute', imageRendering: 'pixelated' });
    Object.assign(stage.style, { position: 'absolute', left: '0', top: '0', transformOrigin: '0 0' });
    stage.append(canvas);
    el.append(stage);
    el.addEventListener('pointerdown', (e) => this.grab(e));
    el.addEventListener('pointermove', (e) => this.pull(e));
    el.addEventListener('pointerup', (e) => this.release(e));
    el.addEventListener('pointercancel', (e) => this.drag?.id === e.pointerId && (this.drag = null)); // the page scrolls instead
    el.addEventListener('keydown', (e) => {
      const way = { ArrowLeft: -KEY, ArrowRight: KEY }[e.key];
      if (!way || !this.live || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault(); // the page's own arrows wait
      e.stopPropagation();
      this.turn(way);
    });
  }

  get state(): 'still' | 'live' {
    return this.live ? 'live' : 'still';
  }

  /** The room what it shows needs, in pixels of the picture. */
  get room(): { w: number; h: number } {
    if (this.key === null) return { w: 0, h: 0 };
    if (hasModel(this.key)) return modelRoom(this.key);
    const [w, h, x, y] = castPlate(this.key), { picture } = size; // about the picture's middle, as a model's is
    return { w: 2 * Math.max(picture.w / 2 - x, x + w - picture.w / 2), h: 2 * Math.max(picture.h / 2 - y, y + h - picture.h / 2) };
  }

  /** Shows a cast member, from the front: its still at once, then the model. null: nothing. */
  show(key: string | null, alt: string): void {
    this.asked++;
    this.rest();
    this.key = key;
    this.model = null;
    this.live = false;
    this.turned = 0;
    this.drag = null;
    this.tapped = -Infinity;
    this.still?.remove();
    this.still = null;
    this.canvas.hidden = true;
    this.el.hidden = key === null;
    this.el.setAttribute('aria-label', alt);
    if (key === null) return;
    const still = (this.still = document.createElement('img')); // a new one: an old one would show the last thing until the next has come
    still.alt = '';
    still.draggable = false;
    Object.assign(still.style, { position: 'absolute', maxWidth: 'none', imageRendering: 'pixelated' });
    still.addEventListener('error', () => this.say(`the still of ${key} did not load`));
    still.src = castUrl(key);
    this.stage.prepend(still);
    this.layOut();
    if (hasModel(key)) void this.enliven(key, this.asked);
  }

  /** Shows things as large as fit in a box this wide and high, in CSS px, each of their pixels a whole number of the screen's. */
  fit(maxW: number, maxH: number): void {
    this.box = { w: maxW, h: maxH };
    this.layOut();
  }

  /** Turns it by so many radians, its front to the right. A still does not turn. */
  turn(dYaw: number): void {
    if (!this.live) return;
    this.glide = null;
    this.turned += dYaw;
    this.ask();
  }

  /** Back to the front, the short way round. */
  face(): void {
    if (!this.live) return;
    const from = Math.atan2(Math.sin(this.turned), Math.cos(this.turned));
    this.turned = from;
    if (reducedMotion()) return this.turn(-from);
    this.glide = { t: 0, secs: FACE, at: (t) => from * (1 - (t / FACE) ** 2 * (3 - (2 * t) / FACE)) };
    this.ask();
  }

  dispose(): void {
    this.show(null, '');
    this.gone = true;
    this.dropLook();
    this.el.remove();
  }

  // ---- what it shows

  private layOut(): void {
    if (this.key === null || !this.still) return;
    const { room, canvas, still } = this, { picture } = size, [w, h, x, y] = castPlate(this.key);
    const k = this.box ? scaleToFit(room.w, room.h, this.box.w, this.box.h, window.devicePixelRatio || 1) : 1;
    Object.assign(this.el.style, { width: px(room.w * k), height: px(room.h * k) });
    this.stage.style.transform = `scale(${k})`;
    Object.assign(still.style, { width: px(w), height: px(h), left: px((room.w - picture.w) / 2 + x), top: px((room.h - picture.h) / 2 + y) }); // cut from the 150 x 120 picture, about the middle
    Object.assign(canvas.style, { left: px((room.w - canvas.width) / 2), top: px((room.h - canvas.height) / 2) });
  }

  private async enliven(key: string, asked: number): Promise<void> {
    let look: ModelLook, model: Model;
    try {
      [look, model] = await Promise.all([this.theLook(), this.deps.load(key)]);
    } catch (e) {
      this.say(e instanceof Error ? e.message : String(e));
      return;
    }
    if (asked !== this.asked) return;
    this.look = look;
    this.model = model;
    this.seconds = model.at;
    this.ask();
  }

  private theLook(): Promise<ModelLook> {
    if (!this.looking) {
      const p = this.deps.look();
      this.looking = p;
      p.catch(() => this.looking === p && (this.looking = null)); // asked for again next time
    }
    return this.looking;
  }

  /** Lets go of what draws; the next show() gets a new one. */
  private dropLook(): void {
    void this.looking?.then((l) => l.dispose(), () => undefined); // one that never came was reported where it was awaited
    this.looking = null;
    this.look = null;
  }

  /** The still is there and the page works, so a failure is told once and no more. */
  private say(what: string): void {
    if (this.gone || this.said.has(what)) return;
    this.said.add(what);
    console.warn(`Field Manual: ${what}; the still stays`);
  }

  // ---- frames

  private ask(): void {
    if (!this.raf) this.raf = requestAnimationFrame((now) => this.frame(now));
  }

  private rest(): void {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.last = null;
    this.glide = null;
  }

  private frame(now: number): void {
    this.raf = 0;
    const { look, model } = this, ctx = this.canvas.getContext('2d');
    if (!look || !model || !ctx) return;
    if (look.lost) return this.lose();
    const dt = this.last === null ? 0 : Math.min(0.1, (now - this.last) / 1000), quiet = reducedMotion(); // a page left and come back to goes on where it was
    this.seconds = quiet ? model.at : this.seconds + dt;
    if (this.glide) {
      const t = (this.glide.t = Math.min(this.glide.secs, this.glide.t + dt));
      this.turned = this.glide.at(t);
      if (t === this.glide.secs) this.glide = null;
    }
    look.draw(model, model.view.yaw - this.turned, model.view.pitch, this.seconds, ctx); // the eye goes the other way round
    if (!this.live) {
      this.live = true;
      this.canvas.hidden = false;
      if (this.still) this.still.hidden = true;
    }
    const more = this.glide !== null || (model.tick !== undefined && !quiet);
    this.last = more ? now : null;
    if (more) this.ask();
  }

  private lose(): void {
    this.rest();
    this.model = null;
    this.live = false;
    this.drag = null;
    this.canvas.hidden = true;
    if (this.still) this.still.hidden = false;
    this.dropLook();
    this.say('the graphics card took its WebGL context back');
  }

  // ---- the hand

  private grab(e: PointerEvent): void {
    if (this.drag || e.button !== 0 || !this.live) return;
    this.glide = null; // caught
    this.drag = { id: e.pointerId, from: e.clientX, x: e.clientX, moved: false, trail: [{ x: e.clientX, t: e.timeStamp }] };
    this.el.setPointerCapture(e.pointerId);
  }

  private pull(e: PointerEvent): void {
    const d = this.drag;
    if (d?.id !== e.pointerId) return;
    this.turn((e.clientX - d.x) * DRAG);
    d.x = e.clientX;
    d.moved ||= Math.abs(d.x - d.from) >= TAP;
    d.trail = d.trail.filter((p) => e.timeStamp - p.t <= FLICK);
    d.trail.push({ x: d.x, t: e.timeStamp });
  }

  private release(e: PointerEvent): void {
    const d = this.drag;
    if (d?.id !== e.pointerId) return;
    this.drag = null;
    if (!d.moved) {
      if (e.timeStamp - this.tapped < TWICE) {
        this.tapped = -Infinity;
        this.face();
      } else this.tapped = e.timeStamp;
      return;
    }
    const start = d.trail.find((p) => e.timeStamp - p.t <= FLICK);
    if (!start || start.t === e.timeStamp || reducedMotion()) return;
    const from = this.turned, speed = ((e.clientX - start.x) * DRAG) / ((e.timeStamp - start.t) / 1000); // radians a second
    if (speed === 0) return;
    this.glide = { t: 0, secs: COAST, at: (t) => from + speed * t * (1 - t / (2 * COAST)) };
    this.ask();
  }
}
