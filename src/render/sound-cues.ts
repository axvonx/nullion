import { enforce } from '../core/enforce';

/**
 * Sound cues (docs/sound.md, "Seeing sound"; owner 2026-12-06, SFX lab round 7): every world sound shows where it came
 * from. A small pixel glyph pops out of the thing that made it and floats up for about a second: a note for a critter's
 * call, a puff for a critter leaving, a spark for micro-foley, a burst for a setpiece event. Every glyph has a dark 1 px
 * outline so it reads on light layers (Application's sky) as well as dark ones. Under reduced motion the cue is a
 * still blink of corner brackets around the source instead.
 *
 * Cues show whether or not sound is on: they are part of the world's animation, and captions for players who can't
 * hear. Screen-space and short-lived, so a cue doesn't follow a scroll that happens during its second.
 */

export type CueKind = 'critter' | 'exit' | 'foley' | 'setpiece';

const COL: Record<CueKind, string> = { critter: '#9ce0ff', exit: '#b8b2c8', foley: '#ffb000', setpiece: '#7ee0a1' };
const OUTLINE = '#000000';

const GLYPH: Record<CueKind, readonly string[]> = {
  critter: ['...XX..', '...X.X.', '...X..X', '...X...', '...X...', '.XXX...', 'XXXX...', 'XXXX...', '.XX....'],
  exit: ['.XX.', 'X..X', 'X..X', '.XX.'],
  foley: ['...X...', '...X...', '.X.X.X.', '..XXX..', 'XXXXXXX', '..XXX..', '.X.X.X.', '...X...', '...X...'],
  setpiece: ['X..X..X', '.X.X.X.', '..XXX..', 'XXX.XXX', '..XXX..', '.X.X.X.', 'X..X..X'],
};

/** How long a cue lives, ms: an exit is a quick puff. */
const LIFE: Record<CueKind, number> = { critter: 1100, exit: 700, foley: 1100, setpiece: 1100 };
/** At most this many cues on screen; the oldest goes first. */
const MAX_CUES = 12;

interface Cue {
  x: number;
  y: number;
  kind: CueKind;
  born: number;
  vx: number;
}

export class SoundCues {
  private cues: Cue[] = [];

  /** A cue at screen position x, y (canvas pixels), born at `now` (ms, the clock `draw` gets; later: it waits). */
  add(x: number, y: number, kind: CueKind, now: number) {
    enforce(Number.isFinite(x) && Number.isFinite(y), `sound cue: bad position ${x},${y}`);
    this.cues.push({ x, y, kind, born: now, vx: (Math.random() - 0.5) * 18 });
    if (this.cues.length > MAX_CUES) this.cues.shift();
  }

  /**
   * The arrival flourish (`arrivalNotes`) seen: one cue per note, at its time, fanning out left and right from the
   * cursor at x, y.
   */
  addArrival(notes: readonly { at: number; kind: CueKind | 'cross' }[], x: number, y: number, now: number) {
    notes.forEach((n, i) => {
      const side = i % 2 ? 1 : -1;
      this.add(x + side * (8 + i * 6), y - 4, n.kind === 'cross' ? 'setpiece' : n.kind, now + n.at * 1000);
    });
  }

  /** Draw the live cues and drop the finished ones. `reduced`: reduced motion, a still blink instead of a glyph. */
  draw(ctx: CanvasRenderingContext2D, reduced: boolean, now: number) {
    this.cues = this.cues.filter((c) => now - c.born < LIFE[c.kind]);
    for (const c of this.cues) {
      if (now < c.born) continue;
      const k = (now - c.born) / LIFE[c.kind];
      if (reduced) {
        if (Math.floor(k * 4) % 2 === 0) brackets(ctx, Math.round(c.x), Math.round(c.y), COL[c.kind]);
        continue;
      }
      const sec = (now - c.born) / 1000;
      ctx.save();
      ctx.globalAlpha = k < 0.15 ? k / 0.15 : 1 - Math.max(0, (k - 0.55) / 0.45);
      const x = c.x + c.vx * sec + Math.sin(sec * 6) * 2 - 3;
      const y = c.y - 10 - 34 * sec;
      glyph(ctx, GLYPH[c.kind], Math.round(x), Math.round(y), COL[c.kind]);
      ctx.restore();
    }
  }
}

/** A bitmap glyph with a 1 px outline all round. */
function glyph(ctx: CanvasRenderingContext2D, rows: readonly string[], x: number, y: number, col: string) {
  const on = (i: number, j: number) => rows[j]?.[i] === 'X';
  const w = rows[0]!.length;
  ctx.fillStyle = OUTLINE;
  for (let j = -1; j <= rows.length; j++) {
    for (let i = -1; i <= w; i++) {
      if (on(i, j)) continue;
      let edge = false;
      for (let dj = -1; dj <= 1 && !edge; dj++) for (let di = -1; di <= 1 && !edge; di++) edge = on(i + di, j + dj);
      if (edge) ctx.fillRect(x + i, y + j, 1, 1);
    }
  }
  ctx.fillStyle = col;
  rows.forEach((r, j) => {
    for (let i = 0; i < r.length; i++) if (r[i] === 'X') ctx.fillRect(x + i, y + j, 1, 1);
  });
}

/** Four corner brackets around x, y, outlined. */
function brackets(ctx: CanvasRenderingContext2D, x: number, y: number, col: string) {
  const r = 7;
  for (const [fill, grow] of [[OUTLINE, 1], [col, 0]] as const) {
    ctx.fillStyle = fill;
    for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
      ctx.fillRect(x + dx * r - 2 - grow, y + dy * r - grow, 4 + 2 * grow, 1 + 2 * grow);
      ctx.fillRect(x + dx * r - grow, y + dy * r - 2 - grow, 1 + 2 * grow, 4 + 2 * grow);
    }
  }
}
