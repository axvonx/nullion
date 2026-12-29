import { CELL_H, CELL_W, GAP, GLYPHS, WORDMARK_FILL, WORDMARK_HIGHLIGHT, WORDMARK_OUTLINE, WORDMARK_SHADOW, drawGlyph } from '#src/pixel/wordmark';
import { hashSin } from '#src/math/hash';
import { AMBER, YELLOW } from '#src/palette';

/**
 * The game's name coming down letter by letter while it loads, the last one when everything is there. Drawn in the
 * wordmark's own pixels, on a canvas from the top of the screen to under the word, so what lands is the title itself.
 */
const WORD = [...'nullion'];
const FALL_MS = 420;
/** The least time between two letters, and once everything is loaded. */
const APART_MS = 200;
const HURRY_MS = 85;

const scatter = (n: number) => hashSin(n * 127.1 + 311.7);

export class Letters {
  readonly canvas = document.createElement('canvas');
  private readonly g = this.canvas.getContext('2d')!;
  /** When each letter set off. */
  private readonly off: number[] = [];
  private dust: { x: number; y: number; vx: number; vy: number; t: number }[] = [];
  private last = 0;

  constructor() {
    this.canvas.setAttribute('aria-hidden', 'true');
  }

  size(w: number, h: number) {
    if (this.canvas.width === w && this.canvas.height === h) return;
    this.canvas.width = w;
    this.canvas.height = h;
  }

  /** Everything is down. */
  get landed(): boolean {
    return this.off.length === WORD.length && this.last - this.off.at(-1)! > FALL_MS + 160;
  }

  /** `share` of the load that is done, 1 only when all of it is. `padX`: free font pixels at each side; `y`: the row of the letters' top. */
  draw(now: number, share: number, padX: number, y: number, still: boolean) {
    const dt = Math.min(50, now - this.last);
    this.last = now;
    const want = share >= 1 ? WORD.length : Math.min(WORD.length - 1, Math.floor(share * WORD.length + 0.35));
    if (this.off.length < want && now - (this.off.at(-1) ?? -Infinity) >= (share >= 1 ? HURRY_MS : APART_MS)) this.off.push(still ? now - 2000 : now);
    const { g } = this;
    g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (const [i, at] of this.off.entries()) {
      const x = padX + i * (CELL_W + GAP);
      this.letter(i, now - at, x, y);
    }
    for (const d of this.dust) {
      d.t -= dt / 380;
      d.vy += dt * 0.09;
      d.x += (d.vx * dt) / 1000;
      d.y += (d.vy * dt) / 1000;
      g.fillStyle = `rgba(255,176,0,${Math.max(0, d.t).toFixed(2)})`;
      g.fillRect(Math.round(d.x), Math.round(d.y), 1, 1);
    }
    this.dust = this.dust.filter((d) => d.t > 0);
  }

  private readonly hit = new Set<number>();
  /** Splinters where a letter comes down. */
  private lands(i: number, x: number, y: number) {
    if (this.hit.has(i)) return;
    this.hit.add(i);
    for (let k = 0; k < 7; k++) this.dust.push({ x: x + scatter(i * 9 + k) * CELL_W, y: y + CELL_H, vx: (scatter(k + i * 31) - 0.5) * 34, vy: -8 - scatter(k * 7 + i) * 16, t: 1 });
  }

  private letter(i: number, t: number, x: number, y: number) {
    const k = Math.min(1, t / FALL_MS);
    const since = t - FALL_MS;
    let row = -CELL_H - 2 + (y + CELL_H + 2) * k * k;
    if (since >= 0) {
      if (since < 1000) this.lands(i, x, y);
      row = y - (since > 40 && since < 130 ? 1 : 0); // one small bounce
    }
    const hot = since < 90;
    drawGlyph(this.g, GLYPHS[WORD[i]!]!, x, row, hot ? AMBER : since < 200 ? YELLOW : WORDMARK_FILL, WORDMARK_OUTLINE, since < 0 ? undefined : WORDMARK_SHADOW, hot ? '#ffe9a8' : WORDMARK_HIGHLIGHT);
  }
}
