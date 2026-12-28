import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ACT_SOUNDS } from '../../audio/acts';
import { Acts, coming, director, HEARD, type Often, stepBack } from './acts';
import cast from './cast.json';

const rooms = cast as unknown as Record<string, { critters: string[]; props: string[] }>;

describe('what critters and props do, as recordings', () => {
  it('belongs to somebody who stands in a room that is heard, and its file is there', () => {
    const there = [...HEARD].flatMap((id) => [...rooms[id]!.critters, ...rooms[id]!.props]);
    for (const key of Object.keys(ACT_SOUNDS)) {
      expect(there, key).toContain(key);
      expect(existsSync(`src/audio/acts/${key}.flac`), key).toBe(true);
    }
  });

  it('shows a mark in every stretch that can be heard', () => {
    for (const [key, a] of Object.entries(ACT_SOUNDS)) for (const [from, to] of a.parts) expect(a.cues.some((t) => t >= from - 0.05 && t <= to + 0.1), key).toBe(true);
  });
});

describe('who is heard', () => {
  /** No rests: the turns alone. */
  const often = (gap: number, most: number, rests: Partial<Often> = {}): Often => ({ most, gap, rest: 0, grow: 1, chance: 1, quiet: 1e9, ...rests });
  const two = { a: { parts: [[0, 1]] as [number, number][] }, b: { parts: [[0, 1]] as [number, number][] } };

  it('one at a time, with a gap after it', () => {
    const d = director(two, often(3, 1), () => 0.5);
    d.reset(0);
    expect(d.offer({ key: 'a', wait: 0, now: 1, secs: 4 })).toMatchObject({ key: 'a' });
    expect(d.offer({ key: 'b', wait: 0, now: 2, secs: 4 })).toBeUndefined();
    expect(d.offer({ key: 'b', wait: 0, now: 6, secs: 4 })).toMatchObject({ key: 'b' });
  });

  it('an act that sounds late in its round leaves the quiet before it to the others', () => {
    const d = director({ late: { parts: [[19, 20]] }, b: { parts: [[0, 1]] } }, often(3, 1), () => 0.5);
    d.reset(0);
    expect(d.offer({ key: 'late', wait: 0, now: 1, secs: 21 })).toMatchObject({ key: 'late', wait: 19 });
    expect(d.offer({ key: 'b', wait: 0, now: 5, secs: 4 })).toMatchObject({ key: 'b' });
    expect(d.offer({ key: 'b', wait: 0, now: 17, secs: 4 })).toBeUndefined(); // 'late' is due at 20
  });

  it('several at once, and never more than the cap', () => {
    const secs: Record<string, number> = { a: 3, b: 3.5, c: 4, d: 5, e: 7 };
    const d = director(Object.fromEntries(Object.keys(secs).map((k) => [k, { parts: [[0, 2]] as [number, number][] }])), often(0.5, 3), () => 0.5);
    d.reset(0);
    const played: number[] = [];
    for (let t = 1; t < 300; t += 0.5) for (const [key, every] of Object.entries(secs)) if (t % every === 0 && d.offer({ key, wait: 0, now: t, secs: every })) played.push(t);
    const together = played.map((t) => played.filter((o) => o <= t && o + 2 > t).length);
    expect(Math.max(...together)).toBe(3);
  });

  it("one other at a time while somebody plays the day's tune, and as many as before in the rests", () => {
    const secs: Record<string, number> = { a: 3, b: 3.5, c: 4, d: 5, e: 7 };
    const d = director(Object.fromEntries(Object.keys(secs).map((k) => [k, { parts: [[0, 2]] as [number, number][] }])), often(0.5, 3), () => 0.5);
    d.reset(0);
    const phrase = (t: number) => t % 40 < 20;
    const played: number[] = [];
    for (let t = 1; t < 400; t += 0.5) for (const [key, every] of Object.entries(secs)) if (t % every === 0 && d.offer({ key, wait: 0, now: t, secs: every, few: phrase(t) })) played.push(t);
    const together = (t: number) => played.filter((o) => o <= t && o + 2 > t).length;
    expect(Math.max(...played.filter(phrase).map(together))).toBe(1);
    expect(played.filter(phrase).length).toBeGreaterThan(20);
    expect(Math.max(...played.filter((t) => !phrase(t)).map(together))).toBe(3);
  });

  /** What is heard of acts of a second that come round every `secs`, from `from` to `to`. */
  const listen = (d: ReturnType<typeof director>, secs: Record<string, number>, from: number, to: number) => {
    const got: { key: string; at: number }[] = [];
    for (let t = from; t < to; t += 0.5) for (const [key, every] of Object.entries(secs)) if (t % every === 0 && d.offer({ key, wait: 0, now: t, secs: every })) got.push({ key, at: t });
    return got;
  };

  it('nobody again before a rest, longer each time', () => {
    const d = director(two, often(0, 3, { rest: 10, grow: 2 }), () => 0.5);
    d.reset(0);
    expect(listen(d, { a: 1 }, 1, 80).map((h) => h.at)).toEqual([1, 12, 33, 74]); // a second long, then 10, 20 and 40 of rest
  });

  it('a rest goes on through an answer', () => {
    const d = director(two, often(0, 3, { rest: 10 }), () => 0.5);
    d.reset(0);
    expect(listen(d, { a: 1 }, 1, 5)).toHaveLength(1);
    d.reset(5);
    expect(listen(d, { a: 1 }, 6, 20).map((h) => h.at)).toEqual([12]);
  });

  it('after a silence the rests are cut short, and still nobody plays twice running', () => {
    const d = director(two, often(0, 3, { rest: 20, grow: 3, quiet: 8 }), () => 0.5);
    d.reset(0);
    const got = listen(d, { a: 3, b: 4 }, 1, 300);
    for (let i = 1; i < got.length; i++) {
      expect(got[i]!.key).not.toBe(got[i - 1]!.key);
      expect(got[i]!.at - got[i - 1]!.at).toBeLessThan(20);
    }
  });

  it('leaves out the share it should, but never the one who breaks a silence', () => {
    const d = director(two, often(0, 3, { chance: 0.5, quiet: 8 }), () => 0.9);
    d.reset(0);
    expect(listen(d, { a: 1 }, 1, 20).map((h) => h.at)).toEqual([9, 19]);
  });

  it('together no louder than two of them', () => {
    expect([1, 2].map(stepBack)).toEqual([1, 1]);
    for (const n of [3, 4, 6]) expect(n * stepBack(n) ** 2).toBeCloseTo(2);
  });

  it('nobody is left out for somebody who comes round more often', () => {
    const d = director(two, often(1, 1), () => 0.5);
    d.reset(0);
    const heard: Record<string, number> = { a: 0, b: 0 };
    for (let t = 1; t < 200; t += 0.5) for (const [key, secs] of [['a', 2], ['b', 7]] as const) if (t % secs === 0 && d.offer({ key, wait: 0, now: t, secs })) heard[key]!++;
    expect(heard.b).toBeGreaterThan(10);
    expect(heard.a).toBeGreaterThan(10);
  });
});

describe('when somebody acts next', () => {
  const mouse = { k: 'cookie-mouse-browser', at: 10 };

  it('is the next round of its own act', () => {
    expect(coming(15, [mouse], [], () => 4)).toEqual([{ key: mouse.k, round: '2@10.00', start: 18, secs: 4 }]);
  });

  it('is never while it sleeps, leaves or is about to rest', () => {
    for (const how of [{ asleep: true }, { ev: 'leave' }, { ev: 'sleep' }, { restAt: 18 }]) expect(coming(15, [{ ...mouse, ...how }], [], () => 4)).toEqual([]);
  });

  it("is on the room's clock for a prop", () => {
    expect(coming(5, [], ['app-intercom'], () => undefined)).toEqual([{ key: 'app-intercom', round: '2', start: 8, secs: 4 }]);
  });
});

describe('a room at rest', () => {
  const run = (from: number, to: number, live: (t: number) => boolean, silent = false) => {
    const played: { key: string; at: number }[] = [];
    const marks: { key: string; at: number }[] = [];
    let hushed = 0;
    let now = 0;
    const acts = new Acts(silent ? undefined : { want() {}, play: (key, o) => played.push({ key, at: now + o.wait - o.from }), level() {}, hush: () => hushed++ }, (key) => marks.push({ key, at: now }));
    for (now = from; now < to; now += 1 / 60) acts.tick(now, live(now), () => coming(now, [], ['app-intercom'], () => undefined), () => 0);
    return { played, marks, hushed };
  };

  it('plays an act on its picture and lets its marks out with it', () => {
    const { played, marks } = run(1, 12, () => true);
    expect(played.length).toBeGreaterThan(0);
    for (const p of played) expect(p.at % 4).toBeCloseTo(0.05, 1);
    const first = ACT_SOUNDS['app-intercom']!.cues[0]!;
    expect(marks[0]!.at - (played[0]!.at - 0.05)).toBeCloseTo(first, 1);
  });

  it('shows the marks with nothing to play them', () => {
    expect(run(1, 12, () => true, true).marks.length).toBeGreaterThan(0);
  });

  it('stops when the player falls on', () => {
    const { marks, hushed } = run(1, 12, (t) => t < 3.7); // the act was told at 3.5
    expect(marks).toEqual([]);
    expect(hushed).toBe(1);
  });
});
