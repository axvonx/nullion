import { enforce } from '#src/core/enforce';
import { DEBUG } from '#src/keys';
import { hasModel, loadModel, modelRoom, type Model, type Room } from '#src/render/models/files';
import size from '#src/render/models/look.json';
import type { ModelLook } from '#src/render/models/look';
import { brings, Missing } from '#src/render/models/missing';
import { reducedMotion } from '#src/looks';
import { isSecondFinger, whenLetGo } from './dom';
import { castPlate, castUrl, scaleToFit } from './plate';
import { clamp } from '#src/math/scalar';

/**
 * Where a plate gets its models and what draws them; each rejects with Missing where there is none to be had. Both take a moment to make, in
 * which nothing is painted: not before the still is, which is when `shown` settles. Tests pass fakes.
 */
export interface LiveDeps {
  load(key: string, shown: Promise<void>): Promise<Model>;
  look(shown: Promise<void>): Promise<ModelLook>;
}
const PACKED: LiveDeps = {
  load: loadModel,
  look: async (shown) => {
    const [{ ModelLook }] = await Promise.all([brings(import('#src/render/models/look'), 'what draws them'), shown]);
    return new ModelLook();
  },
};

/** What could not be drawn, for a fault of its own: not tried again before the page is loaded anew. */
const broken = new Set<string>();

/** Radians for a pixel of dragging, and for a press of an arrow key. */
const DRAG = 1 / 100, KEY = Math.PI / 12;
/** How it runs on when let go: at the speed of the last FLICK ms, evenly down to none in COAST seconds. */
const FLICK = 90, COAST = 0.5;
/** Seconds to face the front again. */
const FACE = 0.3;
/** A step of its motion may take this long, in ms, and it is drawn every frame. For each ms over, it stands still for so many, while the game goes on, but never longer than LONGEST. */
const CHEAP = 12, REST = 8, LONGEST = 1000;
/** Two taps this close, in ms, are one double tap; a tap moves less than this, in px. */
const TWICE = 350, TAP = 6;

/** As low and as high as it is seen from: a tilt further than this stops there. */
const tilt = (pitch: number) => clamp(pitch, size.tilt.from, size.tilt.to);

const px = (n: number) => `${n}px`;

interface Point {
  x: number;
  y: number;
}

/**
 * A found critter or prop on its plate: its still at once, then its model in the same place, doing its own act and turned by dragging;
 * a mouse tilts it too, while a finger that goes up or down scrolls the page. Where a model cannot be had the still stays. It asks for
 * frames only while something moves, and draws a model that takes long less often, so that it doesn't hold up the game.
 *
 * Make one for the whole catalog and move `el` to where it is wanted: each has a WebGL context of its own, from its first model
 * until dispose(). `show(null, '')` when nothing shows it, or it goes on moving unseen.
 *
 * The box of `el` is the room the thing needs to turn in all the way round (`room`, in pixels of the picture, times the scale). It is
 * known as soon as show() returns, and the still's middle is not always its own. `fit` sets the scale. Only a thing tilted by a mouse is
 * drawn beyond the box: above and below it, half of (`tilted` - `h`) each, which its owner leaves free or cuts off.
 */
export class LivePlate {
  readonly el = document.createElement('div');
  /** As large as the thing ever gets. Holds the still and the canvas at one CSS px to a pixel of theirs, and is scaled as a whole: laid out apart, they end up a screen pixel off each other. */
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
  private ctx: CanvasRenderingContext2D | null = null;
  private live = false;

  private raf = 0;
  /** When the last frame was, if frames follow on each other. */
  private last: number | null = null;
  private seconds = 0;
  /** The moment of its motion it was drawn at last, when it may go on from there, and what the step before took, in ms. */
  private posed = 0;
  private due = 0;
  private took = 0;
  /** It was turned since it was drawn. */
  private swung = false;
  /** How far it is turned from its front, in radians: to the right is more. */
  private turned = 0;
  /** From how high it is seen, in radians. */
  private pitch = 0;
  /** A turn that goes on by itself: how far it has come, and from how high it is seen, after so many seconds. */
  private glide: { t: number; secs: number; at(t: number): [turned: number, pitch: number] } | null = null;
  private readonly life = new AbortController();
  private drag: { id: number; from: Point; at: Point; tilts: boolean; moved: boolean; trail: (Point & { t: number })[] } | null = null;
  private tapped = -Infinity;

  /** `strict`: a model that fails is an uncaught error, as any bug is. Not in the shipped game, which goes on with the still. */
  constructor(private readonly deps: LiveDeps = PACKED, private readonly strict: boolean = DEBUG) {
    const { el, stage, canvas } = this;
    el.className = 'cc-live';
    el.setAttribute('role', 'img');
    el.tabIndex = 0;
    el.hidden = true;
    Object.assign(el.style, { position: 'relative', touchAction: 'pan-y', userSelect: 'none' });
    canvas.width = size.canvas.w;
    canvas.height = size.canvas.h;
    canvas.hidden = true;
    Object.assign(canvas.style, { position: 'absolute', imageRendering: 'pixelated' });
    Object.assign(stage.style, { position: 'absolute', left: '0', overflow: 'hidden', transformOrigin: '0 0', pointerEvents: 'none' });
    stage.append(canvas);
    el.append(stage);
    el.addEventListener('pointerdown', (e) => this.grab(e));
    el.addEventListener('pointermove', (e) => this.pull(e));
    el.addEventListener('pointerup', (e) => this.release(e));
    for (const gone of ['pointercancel', 'lostpointercapture'] as const) el.addEventListener(gone, (e) => this.drag?.id === e.pointerId && (this.drag = null)); // the page scrolls instead, or something else took it
    el.addEventListener('keydown', (e) => {
      const way = { ArrowLeft: [-KEY, 0], ArrowRight: [KEY, 0], ArrowUp: [0, -KEY], ArrowDown: [0, KEY] }[e.key];
      if (!way || !this.live || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault(); // the page's own arrows wait
      e.stopPropagation();
      this.turn(way[0]!, way[1]);
    });
  }

  get state(): 'still' | 'live' {
    return this.live ? 'live' : 'still';
  }

  /** The room what it shows needs, in pixels of the picture. */
  get room(): Room {
    if (this.key === null) return { w: 0, h: 0, tilted: 0 };
    if (hasModel(this.key)) return modelRoom(this.key);
    const [w, h, x, y] = castPlate(this.key), { picture } = size; // about the picture's middle, as a model's is
    const wide = 2 * Math.max(picture.w / 2 - x, x + w - picture.w / 2), high = 2 * Math.max(picture.h / 2 - y, y + h - picture.h / 2);
    return { w: wide, h: high, tilted: high };
  }

  /** Shows a cast member, from the front: its still at once, then the model. null: nothing. */
  show(key: string | null, alt: string): void {
    enforce(!this.gone, 'Card Catalog: a plate shown after it was disposed of');
    this.asked++;
    this.rest();
    this.key = key;
    this.model = null;
    this.live = false;
    this.turned = 0;
    this.took = 0; // its first picture takes longer than any other, and does not count
    this.due = -Infinity;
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
    if (hasModel(key) && !broken.has(key)) void this.enliven(key, this.asked, painted(still));
  }

  /** Shows things as large as fit in a box this wide and high, in CSS px, each of their pixels a whole number of the screen's. A tilt may go beyond (`room`). */
  fit(maxW: number, maxH: number): void {
    this.box = { w: maxW, h: maxH };
    this.layOut();
  }

  /** Turns it by so many radians, its front to the right, and tilts it, its top this way. A still does not turn. */
  turn(dYaw: number, dPitch = 0): void {
    if (!this.live) return;
    this.glide = null;
    this.turned += dYaw;
    this.pitch = tilt(this.pitch + dPitch);
    this.swung = true;
    this.ask();
  }

  /** Back to how its still shows it, the short way round. */
  face(): void {
    if (!this.live || !this.model) return;
    const from = Math.atan2(Math.sin(this.turned), Math.cos(this.turned)), high = this.pitch, { pitch } = this.model.view;
    const left = (t: number) => 1 - (t / FACE) ** 2 * (3 - (2 * t) / FACE);
    this.glide = { t: reducedMotion() ? FACE : 0, secs: FACE, at: (t) => [from * left(t), pitch + (high - pitch) * left(t)] };
    this.ask();
  }

  dispose(): void {
    this.show(null, '');
    this.gone = true;
    this.life.abort();
    this.dropLook();
    this.el.remove();
  }

  // ---- what it shows

  private layOut(): void {
    if (this.key === null || !this.still) return;
    const { room, canvas, still } = this, { picture } = size, [w, h, x, y] = castPlate(this.key);
    const k = this.box ? scaleToFit(room.w, room.h, this.box.w, this.box.h, window.devicePixelRatio || 1) : 1;
    Object.assign(this.el.style, { width: px(room.w * k), height: px(room.h * k) });
    Object.assign(this.stage.style, { width: px(room.w), height: px(room.tilted), top: px(((room.h - room.tilted) / 2) * k), transform: `scale(${k})` });
    Object.assign(still.style, { width: px(w), height: px(h), left: px((room.w - picture.w) / 2 + x), top: px((room.tilted - picture.h) / 2 + y) }); // cut from the 150 x 120 picture, about the middle
    Object.assign(canvas.style, { left: px((room.w - canvas.width) / 2), top: px((room.tilted - canvas.height) / 2) });
  }

  private async enliven(key: string, asked: number, shown: Promise<void>): Promise<void> {
    const came = await Promise.allSettled([this.theLook(shown), this.deps.load(key, shown)] as const);
    for (const c of came)
      if (c.status === 'rejected') {
        if (c.reason instanceof Missing) this.say(c.reason.message);
        else if (this.strict) reportError(c.reason); // heard as any uncaught error is
        else this.giveUp(key, c.reason);
      }
    const [look, model] = came;
    if (asked !== this.asked || look.status === 'rejected' || model.status === 'rejected') return;
    this.ctx ??= this.canvas.getContext('2d');
    if (!this.ctx) return this.say('no 2D canvas');
    this.look = look.value;
    this.model = model.value;
    this.seconds = model.value.at;
    this.pitch = model.value.view.pitch;
    this.ask();
  }

  private theLook(shown: Promise<void>): Promise<ModelLook> {
    if (this.look?.lost) this.dropLook(); // nothing was drawn since, so nobody noticed
    if (!this.looking) {
      const p = this.deps.look(shown);
      this.looking = p;
      p.catch(() => this.looking === p && (this.looking = null)); // asked for again next time
    }
    return this.looking;
  }

  /** Lets go of what draws; the next show() gets a new one. */
  private dropLook(): void {
    void this.looking?.then((l) => l.dispose(), () => undefined).catch((e: unknown) => (this.strict ? reportError(e) : console.error(e))); // one that never came was reported where it was awaited
    this.looking = null;
    this.look = null;
  }

  /** One whose drawing has a fault stays a still, and the game goes on, as it does when a room fails (Dive.fail). The log gets the fault itself. */
  private giveUp(key: string, fault: unknown): void {
    broken.add(key);
    console.error(fault);
  }

  /** The still is there and the page works, so a failure is told once and no more. */
  private say(what: string): void {
    if (this.gone || this.said.has(what)) return;
    this.said.add(what);
    console.warn(`Card Catalog: ${what}; the still stays`);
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
    this.swung = false;
  }

  private frame(now: number): void {
    this.raf = 0;
    const { look, model, ctx } = this;
    enforce(look && model && ctx, 'Card Catalog: a frame with nothing to draw');
    if (look.lost) return this.lose();
    const dt = this.last === null ? 0 : Math.min(0.1, (now - this.last) / 1000), quiet = reducedMotion(), moves = model.tick !== undefined && !model.still && !quiet; // a page left and come back to goes on where it was
    this.seconds = quiet ? model.at : this.seconds + dt;
    const turns = this.swung || this.glide !== null;
    this.swung = false;
    if (this.glide) {
      const t = (this.glide.t = Math.min(this.glide.secs, this.glide.t + dt));
      [this.turned, this.pitch] = this.glide.at(t);
      if (t === this.glide.secs) this.glide = null;
    }
    const steps = !this.live || (this.seconds !== this.posed && (quiet || (moves && now >= this.due)));
    if (steps) this.posed = this.seconds;
    if (steps || turns) {
      const began = performance.now();
      try {
        look.draw(model, model.view.yaw - this.turned, this.pitch, this.posed, ctx); // the eye goes the other way round
      } catch (e) {
        if (look.lost) return this.lose(); // no fault of the model's
        if (this.strict) throw e;
        this.giveUp(this.key!, e);
        return this.stand(); // what draws them may have been left in any state: the next gets a new one
      }
      if (steps) {
        const took = performance.now() - began, dear = Math.min(took, this.took); // the less of two, or something else that had the machine would count
        this.due = dear > CHEAP ? now + dear + Math.min(LONGEST, (dear - CHEAP) * REST) : now;
        this.took = this.live ? took : 0;
      }
    }
    if (!this.live) {
      this.live = true;
      this.canvas.hidden = false;
      if (this.still) this.still.hidden = true;
    }
    const more = this.glide !== null || moves;
    this.last = more ? now : null;
    if (more) this.ask();
  }

  private lose(): void {
    this.stand();
    this.say('the graphics card took its WebGL context back');
  }

  /** Back to the still, with nothing left of what was live. */
  private stand(): void {
    this.rest();
    this.model = null;
    this.live = false;
    this.drag = null;
    this.canvas.hidden = true;
    if (this.still) this.still.hidden = false;
    this.dropLook();
  }

  // ---- the hand

  private grab(e: PointerEvent): void {
    if (isSecondFinger(e, this.drag?.id)) return;
    this.drag = null;
    if (e.button !== 0 || !this.live) return;
    this.glide = null; // caught
    const at = { x: e.clientX, y: e.clientY };
    this.drag = { id: e.pointerId, from: at, at, tilts: e.pointerType === 'mouse', moved: false, trail: [{ ...at, t: e.timeStamp }] };
    this.el.setPointerCapture(e.pointerId);
    whenLetGo(e.pointerId, () => this.drag?.id === e.pointerId && (this.drag = null), this.life.signal);
  }

  private pull(e: PointerEvent): void {
    const d = this.drag;
    if (d?.id !== e.pointerId) return;
    const at = { x: e.clientX, y: d.tilts ? e.clientY : d.at.y };
    this.turn((at.x - d.at.x) * DRAG, (at.y - d.at.y) * DRAG);
    d.at = at;
    d.moved ||= Math.hypot(at.x - d.from.x, at.y - d.from.y) >= TAP;
    d.trail = d.trail.filter((p) => e.timeStamp - p.t <= FLICK);
    d.trail.push({ ...at, t: e.timeStamp });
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
    const { turned, pitch } = this, per = (DRAG * 1000) / (e.timeStamp - start.t); // radians a second for each pixel since
    const round = (d.at.x - start.x) * per, over = (d.at.y - start.y) * per;
    if (!round && !over) return;
    const come = (t: number) => t * (1 - t / (2 * COAST));
    this.glide = { t: 0, secs: COAST, at: (t) => [turned + round * come(t), tilt(pitch + over * come(t))] };
    this.ask();
  }
}

/** When a picture that was just put on the page has been painted there, or will never come. */
async function painted(img: HTMLImageElement): Promise<void> {
  if (!img.complete) await new Promise((done) => { for (const end of ['load', 'error'] as const) img.addEventListener(end, done, { once: true }); });
  await new Promise(requestAnimationFrame);
  await new Promise((done) => setTimeout(done)); // a frame is painted after what was asked for in it
}

/** Sizes the plate to an element that holds it. A mouse tilts what it shows too, which takes more height; where there is none it need not be smaller for that. */
export function fitIn(box: HTMLElement, live: LivePlate): void {
  const { clientWidth: w, clientHeight: h } = box, { room } = live;
  if (!w || !h) return; // sized when it is on the page
  live.fit(w, window.matchMedia('(any-pointer: fine)').matches ? (h * room.h) / room.tilted : h);
}
