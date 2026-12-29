import '@fontsource/silkscreen/400.css';
import '@fontsource/vt323/400.css';
import './loading.css';
import { coveredHeight, cursorRow, markExtentY, pixelScale, sceneGrid } from '#src/render/cursor-geom';
import { reducedMotion } from '#src/looks';
import { cornerOf, leanOf, pictureFor, type Picture } from '#src/render/world/picture';
import type { LayerId } from '#src/core/layers';
import { uiZoomFor } from '#src/pixel/ui-scale';
import { titlePlace } from '#src/ui/title/title-place';
import { WORDMARK_FILL, drawWord, wordWidth } from '#src/pixel/wordmark';
import { Drawing } from './drawing';
import { Letters } from './letters';
import { progress } from './progress';
import { skipText, timeLeft } from './words';

/** The first room draws itself while the game loads and the game's name comes down letter by letter, with the time left and a way past it (docs/loading.md). */

/** Shown only when more than this is left, and not before the load has had this long to show its pace. */
const WORTH_MS = 1000;
const JUDGE_MS = 300;
const UNKNOWN_MS = 2000;
const LEAVE_MS = 320;

/** What the running game tells the screen. */
export interface Behind {
  /** The first room stands, or none will: a machine that gets still pictures. */
  stands(): boolean;
  /** This machine only gets the still pictures. */
  stills?(): boolean;
  /** The screen goes: `drawing` is there when the player skipped, to be shown unfinished. */
  leave(drawing: Drawing | undefined, shown: boolean): void;
}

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
  start(room: LayerId, game: number, to: 'title' | 'card') {
    this.close();
    this.room = room;
    this.to = to;
    progress.begin(room, game);
    this.began = this.last = performance.now();
    this.behind = undefined;
    this.log.length = 0;
    this.up = undefined;
    this.drawing = new Drawing(room, this.picture().framing);
    void Promise.all(['24px VT323', '12px Silkscreen'].map((f) => document.fonts.load(f))).then(() => (this.lettered = true));
    this.raf = requestAnimationFrame(this.frame);
  }
  /** The room it draws. */
  room: LayerId | '' = '';
  /** Where the name ends up: on the title, or on the card that opens an Endless run. */
  private to: 'title' | 'card' = 'title';
  private lettered = false;

  /** The picture as it stands, and the canvas width it is for. */
  private up: (Picture & { W: number }) | undefined;

  /** The scene's canvas and the room's picture on it, as the world behind has them (`Scene.resize`, `Dive.draw`). */
  private picture() {
    const { scale, W, H } = sceneGrid(innerWidth, coveredHeight(), devicePixelRatio);
    this.up = { W, ...pictureFor(W, H, this.heldAt(W)) };
    return { scale, H, ...this.up };
  }

  /** How high its upright picture stands on a canvas `W` wide, 0 for none: it stays so when the page gets lower, and so does the room behind it. */
  heldAt(W: number): number {
    return this.up?.framing === 'phone' && this.up.W === W ? this.up.h : 0;
  }

  /**
   * The game runs, behind the screen: from here on it can be skipped. A load that never needed the screen is over at once,
   * and `rush` (a round's clock runs) takes the player in without being asked, the drawing going on in sight.
   */
  ready(behind: Behind, rush = false) {
    this.behind = behind;
    this.marks['runs'] = performance.now();
    if (!this.el && (rush || !this.worth())) this.go(undefined);
    else if (rush) this.go(this.drawing);
    else this.el?.classList.add('can-skip');
  }

  /** From when a load begins until the screen has gone, also while it is not shown. */
  get underWay(): boolean {
    return this.room !== '';
  }

  /** Nothing of the world behind it can be seen. Not while it finishes: the world is drawn again before it goes. */
  get covers(): boolean {
    return this.el !== undefined && !(this.behind?.stands() ?? false);
  }

  /** Nothing to show after all (a round under way, the intro): away with it. */
  drop() {
    this.close();
  }

  /** Whether what is left is worth a screen; a load that has not shown its pace yet may be, for a while. */
  private worth(): boolean {
    const left = progress.left();
    return left === undefined ? performance.now() - this.began < UNKNOWN_MS : left > WORTH_MS;
  }

  private show() {
    const el = document.createElement('div');
    el.className = 'loading';
    el.innerHTML = `<canvas class="ld-room" aria-hidden="true"></canvas><div class="ld-time" role="status"></div><button type="button" class="ld-skip"></button>`;
    this.letters = new Letters();
    this.letters.canvas.className = 'ld-word';
    el.append(this.letters.canvas);
    this.said = undefined;
    this.sized = '';
    const skip = el.querySelector('button')!;
    skip.textContent = skipText();
    skip.addEventListener('click', () => this.skip());
    el.classList.toggle('can-skip', this.behind !== undefined);
    if (document.querySelector('.endless-whiteout')) el.classList.add('from-white');
    document.documentElement.append(el);
    addEventListener('keydown', this.key, true);
    this.g = el.querySelector<HTMLCanvasElement>('.ld-room')!.getContext('2d')!;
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

  private letters: Letters | undefined;
  private said: string | undefined;
  /** The page its canvas is sized for. */
  private sized = '';

  /** The name's place: where the title has it, or in Endless the card that follows. CSS pixels of the page, `c` to a font pixel. */
  private nameAt(): { c: number; padX: number; bottom: number; upright: boolean } {
    const zoom = uiZoomFor(innerWidth, innerHeight);
    const vw = innerWidth / zoom;
    const vh = innerHeight / zoom;
    if (this.to === 'card') {
      // Hud.teleportIn: nullion at 6 and ENDLESS at 3, 14 apart, in the middle
      const c = Math.min(6, (vw - 32) / 64);
      const high = 12 * c + 14 + 12 * Math.min(3, (vw - 32) / 64);
      return { c, padX: 1, bottom: vh - ((vh - high) / 2 + 12 * c), upright: false };
    }
    const scale = pixelScale(innerWidth, innerHeight, devicePixelRatio) / zoom;
    const m = markExtentY('arrow', cursorRow(innerWidth, innerHeight, devicePixelRatio));
    const mark = { top: m.top * scale, bottom: m.bottom * scale };
    let wide = Math.min(620, vw - 20);
    let { logoBottom } = titlePlace(vw, vh, mark, wide * 0.4);
    if (vh <= 480) {
      wide = Math.min(wide, Math.max(180, (vh - logoBottom - 12) * 2.5));
      ({ logoBottom } = titlePlace(vw, vh, mark, wide * 0.4));
    }
    return { c: wide / 75, padX: 7, bottom: logoBottom, upright: vh > vw * 1.1 };
  }

  /** The name so far: its canvas put in its place and drawn. */
  private name(letters: Letters, now: number, share: number) {
    const high = innerHeight / uiZoomFor(innerWidth, innerHeight);
    const wide = innerWidth / uiZoomFor(innerWidth, innerHeight);
    const at = this.nameAt();
    const under = this.to === 'title' ? 13 : 2; // free rows under the letters, as in the picture that follows
    const rows = Math.ceil((high - at.bottom) / at.c);
    const cols = at.padX === 1 ? 64 : 61 + 2 * at.padX;
    letters.size(cols, rows);
    Object.assign(letters.canvas.style, { width: `${cols * at.c}px`, height: `${rows * at.c}px`, bottom: `${at.bottom}px`, left: `${(wide - cols * at.c) / 2}px` });
    letters.draw(now, share, at.padX, rows - under - 9, reducedMotion());
    return { ...at, foot: high - at.bottom - under * at.c };
  }

  /** Skipped: the letters still missing come down at once, over the title, which has them all when they have. */
  private lateLetters() {
    const letters = this.letters!;
    const over = document.createElement('div');
    over.className = 'ld-late';
    over.style.setProperty('zoom', String(uiZoomFor(innerWidth, innerHeight)));
    over.append(letters.canvas);
    document.documentElement.append(over);
    document.documentElement.classList.add('ld-hurry');
    const step = (now: number) => {
      this.name(letters, now, 1);
      if (!letters.landed) return void requestAnimationFrame(step);
      over.remove();
      document.documentElement.classList.remove('ld-hurry');
    };
    step(performance.now());
  }

  /** The name so far, and the time left under it. */
  private write(now: number, left: number | undefined, over: boolean) {
    const { c, foot, upright } = this.name(this.letters!, now, over ? 1 : progress.through());
    const text = over ? '' : timeLeft(left);
    const box = this.el!.querySelector<HTMLElement>('.ld-time')!;
    const k = c * 0.46;
    box.style.top = `${foot + (upright ? 11.6 : 3.2) * c}px`; // upright, the first room's own sign is right under the name
    if (text === this.said) return;
    this.said = text;
    box.replaceChildren();
    box.setAttribute('aria-label', text);
    if (!text) return;
    const t = document.createElement('canvas');
    t.width = wordWidth(text) + 3;
    t.height = 12;
    t.style.width = `${t.width * k}px`;
    drawWord(t.getContext('2d')!, text, 1, 1, { fill: WORDMARK_FILL });
    box.append(t);
  }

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
    this.room = '';
    if (el) {
      el.classList.add('out');
      setTimeout(() => el.remove(), drawing || reducedMotion() ? 0 : LEAVE_MS);
    }
    behind!.leave(drawing, el !== undefined);
    if (drawing && el) this.lateLetters();
    if (drawing) this.finish(drawing);
  }

  /** After a skip: the drawing goes on in the room itself, with the load. */
  hurry = false;
  private finish(drawing: Drawing) {
    let last = performance.now();
    const step = (now: number) => {
      if (this.stands()) this.hurry = true;
      drawing.advance(this.hurry ? [1, 1, 1, 1] : this.steps(), Math.min(100, now - last) * (this.hurry ? 2 : 1), reducedMotion());
      last = now;
      if (drawing.broken) return;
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
    this.room = '';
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
    const p = this.picture();
    if (p.framing !== this.drawing!.framing) this.drawing = new Drawing(this.room as LayerId, p.framing); // the page was turned: it soon is as far as the other was
    const d = this.drawing!;
    const corner = cornerOf(p, p.W, p.H, leanOf(this.room as LayerId));
    let anew = d.fit(p, p.W, p.H, corner, this.behind?.stills?.());
    if (!this.el) {
      if (this.behind && (this.behind.stands() || d.broken || !this.worth())) return this.go(undefined);
      if (d.broken || now - this.began < JUDGE_MS || !d.there || !this.lettered) return;
      if (progress.left() !== undefined && !this.worth()) return;
      this.show();
    }
    const over = this.behind?.stands() ?? false;
    const steps = over ? ([1, 1, 1, 1] as const) : this.steps();
    anew = d.advance(steps, over ? dt * 2.5 : dt, reducedMotion()) || anew;
    const c = this.g!.canvas;
    const zoom = uiZoomFor(innerWidth, innerHeight);
    const size = [p.W, p.H, p.scale, zoom].join();
    if (size !== this.sized) {
      anew = true;
      this.sized = size;
      c.width = p.W;
      c.height = p.H;
      this.el!.style.setProperty('zoom', String(zoom));
      c.style.width = `${(p.W * p.scale) / zoom}px`;
      c.style.height = `${(p.H * p.scale) / zoom}px`;
    }
    if (anew) d.paint(this.g!, corner.x, corner.y);
    this.write(now, left, over);
    if (over && (d.finished || d.broken) && this.letters!.landed) this.go(undefined);
  };
}

export const loading = new LoadingScreen();
