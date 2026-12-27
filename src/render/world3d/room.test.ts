import { describe, expect, it } from 'vitest';
import { heldIn, pictureRate, workOff } from './room';

describe('how often a room is drawn while the camera falls', () => {
  it('does not slow down for the long first picture of the room below', () => {
    // 48 ms, then the usual 5: it was 8 pictures a second for the next two, a stop as every new way down began (2026-12-25)
    expect(pictureRate([], true)).toBe(60);
    expect(pictureRate([48], true)).toBe(60);
    expect(pictureRate([48, 5], true)).toBe(60);
    expect(pictureRate([48, 5, 5], true)).toBe(60);
  });

  it('slows down once every picture is long', () => {
    expect(pictureRate([48, 48, 48], true)).toBe(8);
    expect(pictureRate([20, 20, 20], true)).toBe(30);
  });

  it('draws a room at rest as it was approved, less often where that is too much', () => {
    expect(pictureRate([5, 5, 5], false)).toBe(24);
    expect(pictureRate([40, 40, 40], false)).toBe(10);
    // while a dive waits in it the machine builds the next: half of that, and as approved where a picture takes nothing
    expect(pictureRate([20, 20, 20], false, true)).toBe(10);
    expect(pictureRate([40, 40, 40], false, true)).toBe(6);
    expect(pictureRate([5, 5, 5], false, true)).toBe(24);
    expect(pictureRate([20, 20, 20], true, true)).toBe(30); // a fall is a fall
  });
});

describe('the long sums a room leaves for later', () => {
  function* sum(ms: number, rows: number, done: () => void) {
    for (let i = 0; i < rows; i++) {
      for (const until = performance.now() + ms; performance.now() < until; );
      yield;
    }
    done();
  }

  it('are done in full, in order, and never hold the page for long', async () => {
    const order: string[] = [];
    let held = performance.now();
    let longest = 0;
    const quiet = async () => {
      longest = Math.max(longest, performance.now() - held);
      await new Promise((r) => setTimeout(r, 0));
      held = performance.now();
    };
    await workOff([sum(1, 40, () => order.push('a')), sum(1, 40, () => order.push('b'))], quiet, () => false);
    expect(order).toEqual(['a', 'b']);
    expect(longest).toBeLessThan(40); // 80 ms in one go
  });

  it('stop when the room is let go', async () => {
    let done = false;
    let turns = 0;
    await workOff([sum(1, 100, () => (done = true))], async () => {}, () => ++turns > 2);
    expect(done).toBe(false);
  });
});

describe('what stands still while the camera falls', () => {
  const often = heldIn('wide', false, false, false);
  it('is the flat critters and the shadows, on phones alone', () => {
    expect(often.flat).toBe(false);
    expect(often.shadowEvery).toBeLessThan(1);
    expect(heldIn('phone', true, false, false)).toEqual({ flat: true, shadowEvery: Infinity });
    expect(heldIn('wide', true, false, false)).toEqual(often);
    expect(heldIn('phone', false, false, false)).toEqual(often);
  });
  it('is not the shadows of a one-off way down, nor anything in the finale', () => {
    expect(heldIn('phone', true, true, false)).toEqual({ ...often, flat: true });
    expect(heldIn('phone', true, false, true)).toEqual(often);
  });
});
