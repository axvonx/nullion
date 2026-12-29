import type { Spent } from '#src/render/world3d/room';

/**
 * Debug build only: how the last dive ran on this machine, for a phone nobody can profile. From when the cursor sets off until it lands, and for a while of
 * the reveal after it: the page's own frames, and the pictures of the 3D rooms with what each took (docs/performance.md, "On a phone").
 */

/** How long after the landing the reveal is watched, in ms: its name plays that long. */
const REVEAL_MS = 2500;

const middle = (l: readonly number[]) => [...l].sort((a, b) => a - b)[l.length >> 1] ?? 0;

/** Frames or pictures as they come, by when. */
class Row {
  readonly at: number[] = [];
  /** How many a second, over `ms`. */
  rate(ms: number) {
    return ms > 0 ? Math.round((this.at.length * 1000) / ms) : 0;
  }
  /** The longest between two. */
  get gap() {
    return Math.round(this.at.reduce((most, t, i) => (i ? Math.max(most, t - this.at[i - 1]!) : most), 0));
  }
}

export class PaceMeter {
  private from: { at: number; depth: number } | undefined;
  private lastDepth: number | undefined;
  private landed: number | undefined;
  private over = 0;
  private dive = new Row();
  private reveal = new Row();
  private pics = new Row();
  private spent: Spent[] = [];
  private to = 0;
  private any = false;

  /** A frame of the page: whether a dive is under way, and where the cursor is. */
  frame(now: number, diving: boolean, depth: number) {
    const before = this.lastDepth ?? depth;
    this.lastDepth = depth;
    if (diving && !this.from && depth !== before) {
      this.from = { at: now, depth: before };
      this.landed = undefined;
      this.dive = new Row();
      this.reveal = new Row();
      this.pics = new Row();
      this.spent = [];
      this.any = true;
    }
    if (this.from && diving) {
      this.dive.at.push(now);
      this.over = now;
      this.to = depth;
    } else if (this.from && this.landed === undefined) this.landed = now;
    if (this.landed === undefined || !this.from) return;
    this.reveal.at.push(now);
    this.over = now;
    if (now - this.landed >= REVEAL_MS || diving) this.from = undefined;
  }

  picture(now: number, spent: Spent) {
    if (!this.from || this.landed !== undefined) return;
    this.pics.at.push(now);
    this.spent.push(spent);
  }

  text(): string {
    if (!this.any) return 'No dive yet: run one above.';
    const { at } = this.dive;
    const ms = (at.at(-1) ?? 0) - (at[0] ?? 0);
    const part = (k: keyof Spent) => middle(this.spent.map((s) => s[k]));
    const [draw, chip, back] = [part('draw'), part('chip'), part('back')];
    return [
      `Dive: ${(ms / 1000).toFixed(1)} s, to ${Math.round(this.to)} frames${this.landed === undefined ? ' (under way)' : ''}`,
      `Page: ${this.dive.rate(ms)} a second, longest gap ${this.dive.gap} ms`,
      this.spent.length ? `3D: ${this.pics.rate(ms)} pictures a second, longest gap ${this.pics.gap} ms` : '3D: no pictures from a worker',
      ...(this.spent.length ? [`A picture: ${(draw + chip + back).toFixed(1)} ms (drawing ${draw.toFixed(1)}, graphics chip ${chip.toFixed(1)}, fetching ${back.toFixed(1)})`] : []),
      ...(this.landed === undefined ? [] : [`Reveal: ${this.reveal.rate(this.over - this.landed)} a second, longest gap ${this.reveal.gap} ms`]),
    ].join('\n');
  }

  /** Watch the scene, whatever world is behind it. */
  watch(scene: { readonly diving: boolean; readonly displayDepth: number; readonly backdrop?: { onPicture?: ((way: boolean, spent: Spent) => void) | undefined } | undefined }) {
    const heard = (_: boolean, spent: Spent) => this.picture(performance.now(), spent);
    // by the clock and not by the time a frame is told, which hides one that came late
    const step = () => {
      if (scene.backdrop && scene.backdrop.onPicture !== heard) scene.backdrop.onPicture = heard;
      this.frame(performance.now(), scene.diving, scene.displayDepth);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}

export const paceMeter = new PaceMeter();
