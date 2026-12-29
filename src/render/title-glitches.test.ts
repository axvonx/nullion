// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import type { TitleGlitchKind } from '#src/ui/title/title-logo';
import type { ReactionBoxes } from './reaction-boxes';
import type { Surface } from './surface';
import { GHOST, TitleGlitches } from './title-glitches';
import type { Box } from '#src/math/box';

/** A 2D context that only records where it paints. */
function recorder() {
  const marks: { x: number; y: number }[] = [];
  const ctx = {
    globalAlpha: 1,
    fillStyle: '',
    font: '',
    save() {},
    restore() {},
    fillRect(x: number, y: number) {
      marks.push({ x, y });
    },
    fillText(_t: string, x: number, y: number) {
      marks.push({ x, y: y - 4 });
    },
  };
  return { marks, surface: { ctx, W: 320, H: 270 } as unknown as Surface };
}

describe('TitleGlitches', () => {
  it("never paints a ghost, drip or hex tag inside a keep-out area (the cursor's bracket, the start card)", () => {
    const card: Box = { x: 70, y: 120, w: 180, h: 80 };
    const mark: Box = { x: 145, y: 85, w: 30, h: 34 };
    const inside = (p: { x: number; y: number }) =>
      [card, mark].some((k) => p.x >= k.x && p.x < k.x + k.w && p.y >= k.y && p.y < k.y + k.h);
    const kinds: TitleGlitchKind[] = ['mini-ghosts', 'stack-echo', 'pixel-rain', 'hex-corrupt'];
    let painted = 0;
    for (let seed = 1; seed <= 60; seed++)
      for (const kind of kinds) {
        const g = new TitleGlitches();
        const { marks, surface } = recorder();
        g.trigger({ kind, dur: 1, seed }, 320, 270, 100, [card, mark]);
        // Step the drift across the artifacts' lives (dt in s; `now` far enough on that the 1 ms burst is over).
        const t0 = performance.now() + 10;
        for (let f = 0; f < 40; f++) g.draw(surface, {} as ReactionBoxes, t0 + f * 50, 0.05, false);
        expect(marks.filter(inside), `${kind} seed ${seed}`).toEqual([]);
        painted += marks.length;
      }
    expect(painted).toBeGreaterThan(0);
  });
});

it('a ghost comes in over the first 15% of its life and fades over the rest', () => {
  for (let p = 0; p < 1; p += 0.01) expect(GHOST.at(p).alpha).toBeCloseTo(p < 0.15 ? (p / 0.15) * 0.72 : 0.72 * (1 - (p - 0.15) / 0.85), 12);
});
