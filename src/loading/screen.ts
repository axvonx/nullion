import '@fontsource/silkscreen/400.css';
import '@fontsource/vt323/400.css';
import './loading.css';
import { pixelScale } from '../render/cursor-geom';
import { pictureFor } from '../render/world3d/picture';
import { uiZoomFor } from '../ui/ui-scale';
import { Drawing } from './drawing';
import { progress, timeLeft } from './progress';

/** PROTOTYPE (pins/loading-screen.md): the first room draws itself while the game loads, with the time left and a way past it. */

/** Shown only when more than this is left, and not before the load has had this long to show its pace. */
const WORTH_MS = 1000;
const JUDGE_MS = 300;
const LEAVE_MS = 320;

export const NOTICE = 'Skipping loading. Expect brief instability.';

/** What the running game tells the screen. */
export interface Behind {
  /** The first room stands. */
  stands(): boolean;
  /** The screen goes: `drawing` is there when the player skipped, to be shown unfinished. */
  leave(drawing: Drawing | undefined): void;
}

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export class LoadingScreen {
  private el: HTMLElement | undefined;
  private g: CanvasRenderingContext2D | undefined;
  private drawing: Drawing | undefined;
  private behind: Behind | undefined;
  private began = 0;
  private last = 0;
  private raf = 0;
  /** For looking at afterwards: the estimate every frame, and when things happened. */
  readonly log: [at: number, left: number | undefined][] = [];
  readonly marks: Record<string, number> = {};

  /** `game`: bytes of the game itself still to come, 0 when it already runs. */
  start(room: string, name: string, game: number) {
    this.close();
    progress.begin(room, game);
    this.began = this.last = performance.now();
    this.behind = undefined;
    this.log.length = 0;
    const { framing } = this.picture();
    this.drawing = new Drawing(room, framing);
    this.drawing.begun.catch((e: unknown) => console.error(e));
    this.name = name;
    void Promise.all(['24px VT323', '12px Silkscreen'].map((f) => document.fonts.load(f))).then(() => (this.lettered = true));
    this.raf = requestAnimationFrame(this.frame);
  }
  private name = '';
  private lettered = false;

  private picture() {
    const s = pixelScale(innerWidth, innerHeight, devicePixelRatio);
    const W = Math.ceil(innerWidth / s);
    const H = Math.ceil(innerHeight / s) + 1;
    return { s, W, H, ...pictureFor(W, H, 0) };
  }

  /** The game runs, behind the screen: from here on it can be skipped. A load that never needed the screen is over at once. */
  ready(behind: Behind) {
    this.behind = behind;
    this.marks['runs'] = performance.now();
    if (!this.el && !this.worth()) this.go(undefined);
    else this.el?.classList.add('can-skip');
  }

  /** Nothing of the world behind it can be seen. Not while it finishes: the world is drawn again before it goes. */
  get covers(): boolean {
    return this.el !== undefined && !(this.behind?.stands() ?? false);
  }

  /** Nothing to show after all (a round under way, the intro): away with it. */
  drop() {
    this.close();
  }

  private worth(): boolean {
    const left = progress.left();
    return left !== undefined && left > WORTH_MS;
  }

  private show() {
    const el = document.createElement('div');
    el.className = 'loading';
    el.style.setProperty('zoom', String(uiZoomFor(innerWidth, innerHeight)));
    el.innerHTML = `<canvas aria-hidden="true"></canvas><i class="ld-frame"></i>
      <button type="button" class="ld-skip">Skip loading</button>
      <div class="ld-plate"><div class="ld-a"><small>Drawing</small><span></span></div>
        <div class="ld-b"><span>Lines</span><span>Clay</span><span>Colour</span><span>Light</span></div>
        <div class="ld-c" role="status"><small>Finished in</small><span></span></div></div>`;
    el.querySelector('.ld-a span')!.textContent = this.name;
    el.querySelector('button')!.addEventListener('click', () => this.skip());
    el.classList.toggle('can-skip', this.behind !== undefined);
    if (document.querySelector('.endless-whiteout')) el.classList.add('from-white');
    document.documentElement.append(el);
    addEventListener('keydown', this.key, true);
    this.g = el.querySelector('canvas')!.getContext('2d')!;
    this.el = el;
    this.marks['shown'] = performance.now();
  }

  private readonly key = (e: KeyboardEvent) => {
    if (e.key === 'Tab' || e.metaKey || e.ctrlKey || e.altKey) return;
    e.stopPropagation();
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Escape') return;
    e.preventDefault();
    if (this.behind && !e.repeat) this.skip();
  };

  private skip() {
    if (this.behind) this.go(this.drawing);
  }

  /** Off the screen; the drawing goes with it, unfinished, or not at all. */
  private go(drawing: Drawing | undefined) {
    const { behind, el } = this;
    this.marks['left'] = performance.now();
    this.behind = undefined;
    removeEventListener('keydown', this.key, true);
    cancelAnimationFrame(this.raf);
    this.el = undefined;
    if (el) {
      el.classList.add('out');
      setTimeout(() => el.remove(), drawing || still() ? 0 : LEAVE_MS);
    }
    behind!.leave(drawing);
    if (drawing) this.finish(drawing);
  }

  /** After a skip: the drawing goes on in the room itself, with the load. */
  hurry = false;
  private finish(drawing: Drawing) {
    let last = performance.now();
    const step = (now: number) => {
      if (this.stands()) this.hurry = true;
      drawing.advance(this.hurry ? [1, 1, 1, 1] : this.steps(), Math.min(100, now - last) * (this.hurry ? 2 : 1), still());
      last = now;
      if (!drawing.finished) requestAnimationFrame(step);
      else this.marks['finished'] = now;
    };
    this.hurry = false;
    requestAnimationFrame(step);
  }
  /** Whether the room stands, asked also after the screen has gone. */
  stands: () => boolean = () => false;

  private close() {
    cancelAnimationFrame(this.raf);
    removeEventListener('keydown', this.key, true);
    this.el?.remove();
    this.el = undefined;
    this.behind = undefined;
  }

  /** What each step of the drawing stands for: the game and its words, the room's files, putting it together, its lights. */
  private steps(): [number, number, number, number] {
    return [progress.of('game') * 0.6 + progress.of('words') * 0.4, progress.of('files'), progress.of('build'), progress.of('light')];
  }

  private readonly frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(100, Math.max(0, now - this.last));
    const left = progress.tick(Math.max(0, now - this.last));
    this.last = now;
    this.log.push([now, left]);
    const d = this.drawing!;
    if (!this.el) {
      if (now - this.began < JUDGE_MS || !d.canvas.width || d.canvas.width === 300 || !this.lettered) return;
      if (progress.left() !== undefined && !this.worth()) return;
      this.show();
    }
    const el = this.el!;
    const over = this.behind?.stands() ?? false;
    const steps = over ? ([1, 1, 1, 1] as const) : this.steps();
    let anew = d.advance(steps, over ? dt * 2.5 : dt, still());
    const p = this.picture();
    const c = this.g!.canvas;
    if (c.width !== p.W || c.height !== p.H) {
      anew = true;
      c.width = p.W;
      c.height = p.H;
      const zoom = uiZoomFor(innerWidth, innerHeight);
      c.style.width = `${(p.W * p.s) / zoom}px`;
      c.style.height = `${(p.H * p.s) / zoom}px`;
      el.classList.toggle('upright', p.framing === 'phone');
    }
    if (anew) d.paint(this.g!, Math.round((p.W - p.w) / 2), p.framing === 'phone' ? 0 : Math.round((p.H - p.h) / 2), p.w, p.h);
    const text = over ? 'Ready' : timeLeft(left);
    const out = el.querySelector('.ld-c span')!;
    if (out.textContent !== text) out.textContent = text;
    el.querySelectorAll('.ld-b span').forEach((s, i) => (s.className = steps[i]! >= 1 ? 'ok' : steps[i]! > 0 ? 'on' : ''));
    if (over && d.finished) this.go(undefined);
  };
}

export const loading = new LoadingScreen();
