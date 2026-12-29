/**
 * The Nulland Void's landing menu (docs/void.md, "The UI" and "The lantern"; Void round 7 (1), (2)). Lantern light:
 * no panels, the words are light in the dark, and a sky lantern marks the chosen line. The lantern is the Blender
 * build rendered into the in-game look (`void-menu/lantern.png`, a row per clip; made by
 * `art/void/pipeline/lantern/menupost.py`): each frame holds its lean, squash, stretch and bend, and the clip's travel
 * comes as per-frame offsets that this file maps onto the distance it has to cover, so the motion's timing stays the
 * one designed (the Void's motion rule, "Motion: rubber"). Embers are drawn here, shed from the mouth, so they trail.
 *
 * The lantern flies in from beyond the top-left corner when the menu opens, walks between lines, hops on a choice,
 * shakes its head at a line that isn't built yet, now and then catches a gust, and launches away when you summon the
 * Landauer limit, which is the menu's last line and asks once more first (round 7 (2)).
 *
 * Canvas at 2 screen px per dither px; the words are DOM, so they stay sharp and selectable by screen readers.
 */
import { enforce } from '#src/core/enforce';
import atlasUrl from './void-menu/lantern.png?url';
import atlas from '#src/ui/void-menu/lantern.json';
import './void-font.css';
import './void-menu.css';

/** Debug text (debug-only words stay in code, docs/writing.md); moves to writing/ when the Void ships. */
export const VOID_MENU_TEXT = {
  head: 'Nothing is ticking.',
  stroll: 'Keep strolling',
  manual: 'The Card Catalog',
  summon: 'Summon the Landauer limit',
  confirm: 'Summon it? Choose again to go back up.',
  notYet: 'Not built yet.',
} as const;

type ClipName = 'idle' | 'walk' | 'walkup' | 'flyin' | 'launch' | 'select' | 'no' | 'gust';
interface Clip { row: number; frames: number; offsets: [number, number][] }
const CLIPS = atlas.clips as Record<ClipName, Clip>;
const CELL = atlas.cell;
const FPS = atlas.fps;
/** Index a list that must have the entry (a missing one is a bug in this file or the atlas). */
const nth = <T,>(xs: readonly T[], i: number, what: string): T => {
  const x = xs[i];
  enforce(x !== undefined, `void menu: no ${what} ${i}`);
  return x;
};
const AX = nth(atlas.anchor, 0, 'anchor');
const AY = nth(atlas.anchor, 1, 'anchor');
const MOUTH_Y = nth(atlas.mouth, 1, 'mouth');
const D = 2; // screen px per dither px (lantern light, docs/void.md)
const PAL = ['#5a2e6e', '#dc716f', '#f18e7c', '#fca77a', '#fcc374', '#fde287', '#fff6d8'];
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((b) => (b + 0.5) / 16);

interface Line { key: 'stroll' | 'manual' | 'summon'; built: boolean }
const LINES: Line[] = [
  { key: 'stroll', built: false },
  { key: 'manual', built: false },
  { key: 'summon', built: true },
];

/** A clip playing from a place to a place: `travel` maps its own offsets onto the distance (see the header). */
interface Playing { clip: ClipName; t0: number; from: { x: number; y: number }; to: { x: number; y: number }; loop: boolean; done?: () => void }

export interface VoidMenuHost {
  reduced(): boolean;
  /** The player summoned the Landauer limit: the lantern has gone and the words have faded. */
  leave(): void;
}

export class VoidMenu {
  readonly el: HTMLDivElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly g: CanvasRenderingContext2D;
  private readonly items: HTMLDivElement[] = [];
  private readonly note: HTMLDivElement;
  private readonly sheet = new Image();
  private sel = 0;
  private confirming = false;
  private leaving = false;
  private playing: Playing | null = null;
  private raf = 0;
  private last = 0;
  private nextGust = 0;
  private embers: { x: number; y: number; vx: number; vy: number; life: number }[] = [];
  private shown = { x: 0, y: 0 }; // the lantern's place last frame, in dither px
  private readonly onKey = (e: KeyboardEvent) => this.key(e);

  constructor(private readonly host: VoidMenuHost) {
    this.el = document.createElement('div');
    this.el.className = 'void-menu';
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'void-menu-canvas';
    const g = this.canvas.getContext('2d', { willReadFrequently: false });
    enforce(g !== null, 'void menu: no 2d context');
    this.g = g;
    const words = document.createElement('div');
    words.className = 'void-menu-words';
    words.setAttribute('role', 'menu');
    const head = Object.assign(document.createElement('div'), { className: 'void-menu-head', textContent: VOID_MENU_TEXT.head });
    words.append(head);
    LINES.forEach((l, i) => {
      const it = Object.assign(document.createElement('div'), { className: 'void-menu-item', textContent: VOID_MENU_TEXT[l.key] });
      it.setAttribute('role', 'menuitem');
      it.addEventListener('pointerenter', () => this.move(i));
      it.addEventListener('click', () => (this.move(i), this.choose()));
      this.items.push(it);
      words.append(it);
    });
    this.note = Object.assign(document.createElement('div'), { className: 'void-menu-note' });
    words.append(this.note);
    this.el.append(this.canvas, words);
    this.sheet.src = atlasUrl;
  }

  /** Call once the element is on screen and fully faded in. */
  async start(): Promise<void> {
    await this.sheet.decode();
    this.resize();
    addEventListener('resize', this.resize);
    // capture: the game's prompt underneath must not hear the keys (it may still hold focus)
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    addEventListener('keydown', this.onKey, true);
    this.el.classList.add('is-open');
    this.mark();
    const at = this.lineAt(0);
    if (this.host.reduced()) this.play('idle', at, at, true);
    else {
      // from beyond the top-left corner: the clip's own arc, stretched to start off-screen
      const off = { x: -CELL, y: -CELL };
      this.shown = off;
      this.play('flyin', off, at, false, () => this.idle());
    }
    this.last = performance.now();
    this.nextGust = this.last + 9000 + Math.random() * 9000;
    this.raf = requestAnimationFrame(this.frame);
  }

  destroy(): void {
    cancelAnimationFrame(this.raf);
    removeEventListener('resize', this.resize);
    removeEventListener('keydown', this.onKey, true);
    this.el.remove();
  }

  private readonly resize = () => {
    this.canvas.width = Math.ceil(innerWidth / D);
    this.canvas.height = Math.ceil(innerHeight / D);
    this.g.imageSmoothingEnabled = false;
  };

  /** The lantern's resting place beside line i, in dither px: in the margin left of the words. */
  private lineAt(i: number): { x: number; y: number } {
    const r = nth(this.items, i, 'line').getBoundingClientRect();
    return { x: Math.round((r.left - 30) / D), y: Math.round((r.top + r.height / 2) / D) };
  }

  private key(e: KeyboardEvent): void {
    if (this.leaving) return;
    const k = e.key;
    if (k === 'ArrowDown' || k === 's' || k === 'j') this.move(Math.min(LINES.length - 1, this.sel + 1));
    else if (k === 'ArrowUp' || k === 'w' || k === 'k') this.move(Math.max(0, this.sel - 1));
    else if (k === 'Enter' || k === ' ') this.choose();
    else if (k === 'Escape') this.move(LINES.length - 1);
    else return;
    e.preventDefault();
    e.stopPropagation();
  }

  private move(i: number): void {
    if (this.leaving || i === this.sel) return;
    const from = this.shown;
    const down = i > this.sel;
    this.sel = i;
    this.confirming = false;
    this.mark();
    const to = this.lineAt(i);
    if (this.host.reduced()) return this.play('idle', to, to, true);
    this.play(down ? 'walk' : 'walkup', { ...from }, to, false, () => this.idle());
  }

  private choose(): void {
    if (this.leaving) return;
    const line = nth(LINES, this.sel, 'line');
    const at = this.lineAt(this.sel);
    if (!line.built) {
      this.say(VOID_MENU_TEXT.notYet);
      if (!this.host.reduced()) this.play('no', at, at, false, () => this.idle());
      return;
    }
    if (!this.confirming) {
      this.confirming = true;
      this.mark();
      if (!this.host.reduced()) this.play('select', at, at, false, () => this.idle());
      return;
    }
    this.leaving = true;
    this.el.classList.remove('is-open');
    if (this.host.reduced()) return this.host.leave();
    const up = { x: at.x, y: at.y - this.canvas.height - CELL };
    this.play('launch', at, up, false, () => this.host.leave());
  }

  private say(text: string): void {
    this.note.textContent = text;
    this.note.classList.remove('is-on');
    void this.note.offsetWidth; // restart the fade
    this.note.classList.add('is-on');
  }

  private mark(): void {
    this.items.forEach((it, j) => {
      it.classList.toggle('is-sel', j === this.sel);
      it.textContent = j === this.sel && this.confirming ? VOID_MENU_TEXT.confirm : VOID_MENU_TEXT[nth(LINES, j, 'line').key];
    });
    if (!this.confirming) this.note.classList.remove('is-on');
  }

  private idle(): void {
    const at = this.lineAt(this.sel);
    this.play('idle', at, at, true);
  }

  private play(clip: ClipName, from: { x: number; y: number }, to: { x: number; y: number }, loop: boolean, done?: () => void): void {
    this.playing = { clip, t0: performance.now(), from, to, loop, done };
  }

  /**
   * Where the clip puts the lantern at frame f: its offsets are progress, not distance. Each axis runs from the
   * clip's first offset (0) to its last (1), so anticipation and overshoot (progress below 0 or past 1) survive at any
   * distance. An axis the clip doesn't travel on stays as the clip moves it, at the rendered scale.
   */
  private travel(p: Playing, f: number): { x: number; y: number } {
    const o = CLIPS[p.clip].offsets;
    const [x0, y0] = nth(o, 0, 'offset');
    const [xn, yn] = nth(o, o.length - 1, 'offset');
    const [x, y] = nth(o, f, 'offset');
    const ax = (to: number, from: number, v: number, v0: number, vn: number) =>
      Math.abs(vn - v0) > 0.5 ? from + ((v - v0) / (vn - v0)) * (to - from) : from + (to - from) * (f / (o.length - 1)) + (v - v0);
    return { x: ax(p.to.x, p.from.x, x, x0, xn), y: ax(p.to.y, p.from.y, y, y0, yn) };
  }

  private readonly frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    const p = this.playing;
    enforce(p !== null, 'void menu: a frame with no clip');
    const c = CLIPS[p.clip];
    // a clip started by a key press starts at performance.now(), a little after this frame's timestamp
    let f = Math.max(0, Math.floor(((now - p.t0) / 1000) * FPS));
    if (f >= c.frames) {
      if (p.loop) f %= c.frames;
      else {
        f = c.frames - 1;
        if (p.done) {
          const done = p.done;
          p.done = undefined;
          done();
        }
      }
    }
    if (p.clip === 'idle' && now > this.nextGust && !this.leaving && !this.host.reduced()) {
      this.nextGust = now + 14000 + Math.random() * 12000;
      const at = this.lineAt(this.sel);
      this.play('gust', at, at, false, () => this.idle());
    }
    const pos = this.travel(p, f);
    const vy = (pos.y - this.shown.y) / Math.max(dt, 1e-3);
    const vx = (pos.x - this.shown.x) / Math.max(dt, 1e-3);
    this.shown = pos;
    const g = this.g;
    g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const cx = Math.round(pos.x);
    const cy = Math.round(pos.y);
    // embers (the owner's "little trails"): shed from the mouth, drift down and away from the move, cool and wink out
    if (!this.host.reduced()) {
      const speed = Math.hypot(vx, vy);
      if (Math.random() < 0.3 + Math.min(0.6, speed * 0.01))
        this.embers.push({ x: cx + (Math.random() - 0.5) * 4, y: cy + (MOUTH_Y - AY), vx: (Math.random() - 0.5) * 3 - vx * 0.05, vy: 6 + Math.random() * 6 - vy * 0.08, life: 0 });
      for (const e of this.embers) {
        e.life += dt;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.vy *= 0.98;
      }
      while (this.embers.length && nth(this.embers, 0, 'ember').life > 1.6) this.embers.shift();
      for (const e of this.embers) {
        const heat = 1 - e.life / 1.6;
        const px = Math.round(e.x);
        const py = Math.round(e.y);
        if (heat < nth(BAY, (py & 3) * 4 + (px & 3), 'dither cell') * 0.9) continue; // cooling embers wink out through the dither
        g.fillStyle = nth(PAL, Math.max(1, Math.min(6, Math.round(1 + heat * 5))), 'colour');
        g.fillRect(px, py, 1, 1);
      }
    }
    g.drawImage(this.sheet, f * CELL, c.row * CELL, CELL, CELL, cx - AX, cy - AY, CELL, CELL);
  };
}
