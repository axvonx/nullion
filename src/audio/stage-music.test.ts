import { describe, expect, it } from 'vitest';
import { DROP, LOOP, stageMix, TUNE } from './stage-music';

const at = (o: Partial<Parameters<typeof stageMix>[0]> = {}) => stageMix({ x: 0, up: 0, near: 1, open: 1, ...o });

describe("the Audio Driver's music", () => {
  it('is on the side its stage stands on, its two speakers apart', () => {
    const right = at({ x: 0.6 });
    expect(right.left.x).toBeGreaterThan(0);
    expect(right.right.x).toBeGreaterThan(right.left.x);
    const left = at({ x: -0.6 });
    expect(left.right.x).toBeLessThan(0);
    const ahead = at();
    expect(ahead.left.x).toBeCloseTo(-ahead.right.x);
    expect(ahead.left.z).toBeLessThan(0); // -z is ahead of the player
  });

  it('comes from below before the room and from above after it', () => {
    expect(at({ up: -1 }).left.y).toBeLessThan(-0.9);
    expect(at({ up: 1 }).right.y).toBeGreaterThan(0.9);
    for (const up of [-1, -0.4, 0, 0.7, 1]) for (const x of [-1, 0, 1]) {
      const { left } = at({ up, x });
      expect(Math.hypot(left.x, left.y, left.z)).toBeCloseTo(1);
    }
  });

  it('is nothing far away, grows and clears as it nears, and stands back behind the prompt', () => {
    expect(at({ near: 0 }).gain).toBe(0);
    const steps = [0.1, 0.3, 0.5, 0.8, 1].map((near) => at({ near }));
    for (let i = 1; i < steps.length; i++) {
      expect(steps[i]!.gain).toBeGreaterThan(steps[i - 1]!.gain);
      expect(steps[i]!.hz).toBeGreaterThan(steps[i - 1]!.hz);
    }
    const back = at({ open: 0 });
    expect(back.gain).toBeLessThan(at().gain / 2);
    expect(back.hz).toBeLessThan(at().hz / 10);
  });

  it('leaves a phone, which has no bass, more of the top when it stands back', () => {
    expect(stageMix({ x: 0, up: 0, near: 1, open: 0 }, true).hz).toBeGreaterThan(at({ open: 0 }).hz);
  });

  it('loops inside its recording, on whole bars, with room at both ends for the codec', () => {
    const bar = (60 / 154) * 4;
    expect(LOOP.secs / bar).toBeCloseTo(32, 3);
    expect(DROP / bar).toBeCloseTo(16, 3);
    expect(LOOP.from).toBeGreaterThan(0.1);
  });
});

describe("a critter's tune", () => {
  const tune = (o: Partial<Parameters<typeof stageMix>[0]> = {}, phone = false) => stageMix({ x: 0, up: 0, near: 1, open: 1, ...o }, phone, TUNE);

  it('is half as loud and just as clear when held back, and louder on a phone as the other critters are', () => {
    expect(tune({ open: 0 }).gain).toBeCloseTo(tune().gain / 2, 3);
    expect(tune({ open: 0 }).hz).toBeCloseTo(tune().hz);
    expect(tune({}, true).gain).toBeCloseTo(tune().gain * 2.8, 3);
  });

  it('comes and goes as the stage does, and is as it was recorded in the room', () => {
    expect(tune({ near: 0 }).gain).toBe(0);
    expect(tune({ near: 0.3 }).hz).toBeLessThan(tune().hz / 5);
    expect(tune({ up: -1 }).left.y).toBeLessThan(-0.9);
    expect(tune().hall).toBe(0);
  });
});
