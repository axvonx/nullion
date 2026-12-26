import { describe, expect, it, vi } from 'vitest';
import { Drum, across, unroll } from './drum';

const PITCH = 40, LENGTH = 320;
const drum = (o: Partial<ConstructorParameters<typeof Drum>[0]> = {}) => new Drum({ count: 34, pitch: PITCH, ...o });

/** A hand on a drum, and a clock: a frame every 16 ms. */
class Hand {
  t = 0;
  /** Where the drum was at each frame. */
  readonly seen: number[] = [];
  constructor(readonly d: Drum) {}
  wait(ms: number): this {
    for (const end = this.t + ms; this.t < end; ) {
      this.t += 16;
      this.d.step(16);
      this.seen.push(this.d.pos);
    }
    return this;
  }
  down(px = 0): this {
    this.d.down(px, this.t);
    return this;
  }
  /** From one place to another in so many frames, evenly. */
  drag(from: number, to: number, frames: number): this {
    for (let k = 1; k <= frames; k++) {
      this.wait(16);
      this.d.drag(from + ((to - from) * k) / frames, this.t);
    }
    return this;
  }
  /** Lets go, `off` screen px from the middle of the drum. */
  up(off = 0): this {
    this.d.up(this.t, unroll(off, LENGTH));
    return this;
  }
  /** Milliseconds until it is still. */
  settle(): number {
    const from = this.t;
    while (this.d.moving) {
      if (this.t - from > 5000) throw new Error('it never stops');
      this.wait(16);
    }
    return this.t - from;
  }
}
const FLICK = 64; // px in a frame of 16 ms: 4,000 px a second

describe('a drum under the hand', () => {
  it('follows a drag exactly', () => {
    const d = drum({ at: 10 });
    new Hand(d).down(200).drag(200, 100, 5);
    expect(d.pos).toBe(12.5);
    expect(d.moving).toBe(true);
  });
  it.each([[4000, 33], [2000, 26]])('rests on a whole notch after a flick of %i px a second, in time and never past it', (speed, rest) => {
    const d = drum(), h = new Hand(d).down().drag(0, -4 * 0.016 * speed, 4).up();
    expect(h.settle()).toBeLessThanOrEqual(1300);
    expect(d.pos).toBe(rest); // the end, and short of it
    expect(Math.max(...h.seen)).toBe(rest);
  });
  it.each([['first', 0, 4000], ['last', 33, -4000]])('gives a little past the %s notch, and comes back', (_, at, px) => {
    const d = drum({ at }), h = new Hand(d).down().drag(0, px, 40);
    expect(Math.abs(d.pos - at)).toBeGreaterThan(0.8);
    expect(Math.abs(d.pos - at)).toBeLessThan(0.9);
    expect(d.at).toBe(at);
    h.up().settle();
    expect(d.pos).toBe(at);
  });
  it('stays where it is caught', () => {
    const d = drum(), h = new Hand(d).down().drag(0, -4 * FLICK, 4).up().wait(160);
    const caught = d.pos;
    expect(d.moving).toBe(true);
    h.down(50).wait(320);
    expect(d.pos).toBe(caught);
    h.up(120).settle(); // off the middle: a catch is no tap
    expect(d.pos).toBe(Math.round(caught));
  });
  it('goes to the notch that was tapped, as the curve shows it', () => {
    for (const n of [-3, -1, 0, 2]) {
      const d = drum({ at: 10 });
      new Hand(d).down().wait(48).up(across(n, PITCH, LENGTH)).settle();
      expect(d.pos).toBe(10 + n);
    }
    const d = drum({ at: 10 }); // 130 px is 3.25 notches laid flat, and the fourth on the curve
    new Hand(d).down().up(130).settle();
    expect(d.pos).toBe(14);
  });
  it('takes no order while a finger holds it', () => {
    const d = drum({ at: 10 }), h = new Hand(d).down();
    d.nudge(3);
    h.wait(320);
    expect(d.pos).toBe(10);
    h.up().settle();
    expect(d.pos).toBe(10);
  });
});

describe('a drum turned otherwise', () => {
  it('turns a notch for a click of a mouse wheel', () => {
    const d = drum({ at: 10 }), h = new Hand(d);
    expect(d.scroll(100)).toBe(true);
    h.settle();
    expect(d.pos).toBe(11);
    d.scroll(-100);
    h.settle();
    expect(d.pos).toBe(10);
  });
  it('turns a notch for every 36 of a trackpad', () => {
    const d = drum({ at: 10 }), h = new Hand(d);
    const after = [1, 2, 3, 4, 5, 6].map(() => (d.scroll(12), h.settle(), d.pos));
    expect(after).toEqual([10, 10, 11, 11, 11, 12]);
  });
  it('leaves a scroll at an end to the page', () => {
    expect(drum().scroll(-100)).toBe(false);
    expect(drum().scroll(100)).toBe(true);
    expect(drum({ at: 33 }).scroll(12)).toBe(false);
  });
  it('is nudged from where it is going, no further than the ends', () => {
    const d = drum({ at: 30 }), h = new Hand(d);
    d.nudge(1);
    d.nudge(1);
    h.settle();
    expect(d.pos).toBe(32);
    d.nudge(5);
    h.settle();
    expect(d.pos).toBe(33);
    d.to(4);
    h.settle();
    expect(d.pos).toBe(4);
  });
  it('is simply there when still, and under a reset', () => {
    const onRest = vi.fn(), d = drum({ still: true, onRest });
    d.to(7);
    expect([d.pos, d.moving]).toEqual([7, false]);
    expect(onRest.mock.calls).toEqual([[7]]);
    d.down(0, 0);
    d.drag(-100, 16);
    d.up(200);
    expect([d.pos, d.moving]).toEqual([10, false]); // 9.5, rounded
    onRest.mockClear();
    d.reset(5, 2);
    expect([d.pos, d.at, d.moving]).toEqual([2, 2, false]);
    d.nudge(9);
    expect(onRest.mock.calls).toEqual([[4]]);
  });
  it('outlasts a frame that comes late', () => {
    const d = drum();
    d.to(20);
    d.step(60_000);
    expect(d.pos).toBeGreaterThan(0);
    expect(d.pos).toBeLessThan(20);
  });
  it('refuses a notch it does not have', () => {
    expect(() => drum({ count: 0 })).toThrow('invariant');
    expect(() => drum({ at: 34 })).toThrow('invariant');
    expect(() => drum().to(34)).toThrow('invariant');
    expect(() => drum().reset(3, 3)).toThrow('invariant');
  });
});

describe('what a drum tells', () => {
  it('tells every notch it passes, and once where it stops', () => {
    const passed: number[] = [], rested: number[] = [];
    const d = drum({ onNotch: (i) => passed.push(i), onRest: (i) => rested.push(i) }), h = new Hand(d);
    d.to(5);
    h.settle();
    h.wait(320);
    expect(passed).toEqual([1, 2, 3, 4, 5]);
    expect(rested).toEqual([5]);
  });
  it('tells no stop where it already was, nor while it is held', () => {
    const onRest = vi.fn(), d = drum({ at: 5, onRest }), h = new Hand(d);
    h.down().drag(0, -80, 10).wait(320); // two notches on, held
    h.drag(-80, 0, 10).wait(160).up().settle();
    expect(d.pos).toBe(5);
    expect(onRest).not.toHaveBeenCalled();
  });
});

/** How the prototype the owner turned and approved behaves: gestures, where each comes to rest and after how many ms. */
const GESTURES: [name: string, at: number, play: (h: Hand) => unknown, rest: number, ms: number][] = [
  ['a slow drag', 10, (h) => h.down().drag(0, -130, 40).wait(96).up(), 13, 336],
  ['a gentle flick', 10, (h) => h.down().drag(0, -30, 5).up(), 13, 816],
  ['a hard flick', 0, (h) => h.down().drag(0, -4 * FLICK, 4).up(), 33, 1264],
  ['a flick half as hard, backwards', 30, (h) => h.down().drag(0, 2 * FLICK, 4).up(), 4, 1248],
  ['a flick into an end', 27, (h) => h.down().drag(0, -4 * FLICK, 4).up(), 33, 144],
  ['a drag past an end', 1, (h) => h.down().drag(0, 300, 20).up(), 0, 336],
  ['a catch in mid-spin', 2, (h) => h.down().drag(0, -4 * FLICK, 4).up().wait(112).down(40).wait(80).up(100), 15, 256],
  ['a catch flung back', 2, (h) => h.down().drag(0, -4 * FLICK, 4).up().wait(112).down().drag(0, 40, 4).up(), 9, 976],
  ['a tap off the middle', 10, (h) => h.down().wait(64).up(130), 14, 560],
  ['three quick clicks of a mouse wheel', 10, (h) => [1, 2, 3].forEach(() => (h.d.scroll(100), h.wait(48))), 13, 448],
  ['a run of a trackpad, and back', 10, (h) => [4, 9, 20, 34, 41, 30, 17, 8, 3, -12, -30].forEach((n) => (h.d.scroll(n), h.wait(16))), 14, 448],
  ['Page Down, and an arrow on the way', 10, (h) => (h.d.nudge(5), h.wait(64), h.d.nudge(1)), 16, 544],
];
describe('the feel of the prototype', () => {
  it.each(GESTURES)('%s', (_, at, play, rest, ms) => {
    const h = new Hand(drum({ at }));
    play(h);
    expect([h.settle(), h.d.pos]).toEqual([ms, rest]);
  });
});
