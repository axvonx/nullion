import { describe, expect, it } from 'vitest';
import { LAP_S, REST_S, SLOTS, STEP_S, WORD_ROWS, fallenAt, lettering, roomsAt, wordsAt, wordsSpeed } from './motion';

const TURN = Math.PI * 2;

describe('the last screen’s motion', () => {
  it('starts the words at the back, brings them home, and rests them at the front between laps', () => {
    expect(Math.abs(wordsAt(0))).toBeCloseTo(TURN / 2, 1);
    for (let t = LAP_S / 2 + 0.01; t < LAP_S / 2 + REST_S; t += 0.25) expect(Math.abs(wordsAt(t))).toBeLessThan(0.06);
  });

  it('never jumps: the end of a lap is its start a full turn on', () => {
    for (let t = 0.05; t < 60; t += 1 / 60) {
      const d = wordsAt(t) - wordsAt(t - 1 / 60);
      expect(Math.abs(d - TURN * Math.round(d / TURN))).toBeLessThan(0.12);
      expect(Math.abs(wordsSpeed(t))).toBeLessThan(7); // a whole turn read as speed flashed the disc for a frame
    }
  });

  it('keeps every room in its slot until its ring has gone past, and goes round for ever', () => {
    const count = 32, seen = new Set<number>();
    let before = new Map(roomsAt(0, count, 4).map((r) => [r.slot, r.room]));
    for (let step = 1; step <= count * 2; step++) {
      const now = roomsAt(step * STEP_S + 0.01, count, 4);
      expect(new Set(now.map((r) => r.slot)).size).toBe(SLOTS);
      expect(now.filter((r) => before.get(r.slot) !== r.room)).toHaveLength(1);
      now.forEach((r) => seen.add(r.room));
      before = new Map(now.map((r) => [r.slot, r.room]));
    }
    expect(seen.size).toBe(count);
  });

  it('drops a digit, then spreads its rings where it landed', () => {
    const kinds = new Set<number>();
    for (let t = 0; t < 40; t += 0.1) {
      const { bit, burst } = fallenAt(t);
      expect(bit[3] >= 0).toBe(burst[3] === 0);
      if (bit[3] >= 0) kinds.add(bit[3]);
    }
    expect([...kinds].sort()).toEqual([0, 1]);
  });
});

describe('the painted words', () => {
  it('sets the message in sentence case, tails and all, with a dark edge round the ink', () => {
    const { data, w, h } = lettering('Goodbye, world!');
    expect(h).toBe(WORD_ROWS);
    const ink = (row: number) => Array.from({ length: w }, (_, x) => data[(row * w + x) * 4]!).filter(Boolean).length;
    expect(ink(1)).toBeGreaterThan(0); // the y's tail, on the lowest row inside the border
    expect(ink(0)).toBe(0);
    expect(ink(h - 1)).toBe(0);
    for (let i = 0; i < w * h; i++) if (data[i * 4]) expect(data[i * 4 + 1]).toBe(255);
  });

  it('refuses a letter it has no shape for', () => {
    expect(() => lettering('Grüße')).toThrow(/no letter shape/);
  });
});
