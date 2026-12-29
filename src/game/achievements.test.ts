import { describe, expect, it } from 'vitest';
import type { TierId } from '#src/core/tiers';
import {
  anyDay,
  bestStreak,
  computeAchievements,
  countOverDays,
  countOverRuns,
  loadOpened,
  saveOpened,
  tierTally,
  type AchievementDef,
  type AchievementRecords,
} from './achievements';
import { openStore } from '#src/storage';
import { MemStorage } from '#src/test-support/mem-storage';
import type { RunResult } from './endless-save';
import type { DayResult } from './stats';

const day = (d: number, t: (TierId | null)[]): DayResult => ({ d, t });
const run = (at: number, d: number): RunResult => ({ at, s: 1, d, t: {}, m: 0, h: 3 });
const rec = (o: Partial<AchievementRecords>): AchievementRecords => ({ days: {}, runs: [], catalogFound: 0, ...o });
const def = (id: string, goal: number, progress: AchievementDef['progress'], tier: TierId = 'npe'): AchievementDef => ({ id, group: 'answers', tier, estimate: true, goal, progress });

describe('achievements are computed from records', () => {
  const days = { '12': day(20, ['leak', 'leak', null]), '10': day(3, ['off-by-one']), '11': day(45, ['bitflip']) };

  it('finds the first day a condition held, in puzzle order', () => {
    expect(anyDay(rec({ days }), (d) => d.d >= 15)).toEqual({ value: 1, day: 11 });
    expect(anyDay(rec({ days }), (d) => d.d >= 100)).toEqual({ value: 0 });
  });

  it('counts over days and over runs, and says when the goal was reached', () => {
    expect(countOverDays(rec({ days }), 2, (d) => d.t.filter((t) => t === 'leak').length)).toEqual({ value: 2, day: 12 });
    expect(countOverDays(rec({ days }), 5, () => 1)).toEqual({ value: 3 });
    expect(countOverRuns(rec({ runs: [run(100, 50), run(200, 2600), run(300, 2600)] }), 1, (r) => (r.d >= 2500 ? 1 : 0))).toEqual({ value: 2, at: 200 });
  });

  it('takes the best streak, not the current one', () => {
    const streaky = { '1': day(1, []), '2': day(1, []), '3': day(1, []), '7': day(1, []) };
    expect(bestStreak(rec({ days: streaky }), 3)).toEqual({ value: 3, day: 3 });
    expect(bestStreak(rec({ days: streaky }), 4)).toEqual({ value: 3 });
  });

  it('marks earned ones unread until opened, caps progress at the goal, and keeps when only once earned', () => {
    const defs = [def('a', 1, (r) => anyDay(r, (d) => d.d >= 15)), def('b', 2, () => ({ value: 5, day: 9 })), def('c', 10, () => ({ value: 4, day: 9 }))];
    const [a, b, c] = computeAchievements(defs, rec({ days }), new Set(['a']));
    expect(a).toMatchObject({ earned: true, unread: false, day: 11 });
    expect(b).toMatchObject({ earned: true, unread: true, progress: 2 });
    expect(c).toMatchObject({ earned: false, unread: false, progress: 4 });
    expect(c!.day).toBeUndefined();
  });

  it('hands a definition its own goal, which it states once', () => {
    const [a] = computeAchievements([def('a', 2, (r, goal) => countOverDays(r, goal, () => 1))], rec({ days }), new Set());
    expect(a).toMatchObject({ earned: true, day: 11, progress: 2 });
  });

  it('throws on a duplicate id or a bad goal', () => {
    expect(() => computeAchievements([def('a', 1, () => ({ value: 0 })), def('a', 1, () => ({ value: 0 }))], rec({}), new Set())).toThrow(/duplicate/);
    expect(() => computeAchievements([def('a', 0, () => ({ value: 0 }))], rec({}), new Set())).toThrow(/goal/);
  });

  it('tallies earned and total per tier', () => {
    const s = computeAchievements([def('a', 1, () => ({ value: 1 }), 'leak'), def('b', 1, () => ({ value: 0 }), 'leak'), def('c', 1, () => ({ value: 1 }), 'bitflip')], rec({}), new Set());
    const t = tierTally(s);
    expect(t.leak).toEqual({ earned: 1, total: 2 });
    expect(t.bitflip).toEqual({ earned: 1, total: 1 });
    expect(t.race).toEqual({ earned: 0, total: 0 });
  });
});

describe('opened achievements are the one saved piece', () => {
  it('round-trips, and reads nothing stored (or no storage) as nothing opened', () => {
    const s = openStore(new MemStorage(), true);
    expect(loadOpened(openStore(null, true))).toEqual({ kind: 'ok', opened: new Set() });
    expect(loadOpened(s)).toEqual({ kind: 'ok', opened: new Set() });
    expect(saveOpened(s, new Set(['b', 'a']))).toBe(true);
    expect(loadOpened(s)).toEqual({ kind: 'ok', opened: new Set(['a', 'b']) });
    expect(saveOpened(openStore(null, true), new Set())).toBe(false);
  });

  it('quarantines and reports an unreadable value', () => {
    const mem = new MemStorage();
    const s = openStore(mem, true);
    mem.setItem('nullion.debug.achievements.opened', '{"not":"a list"}');
    const r = loadOpened(s);
    expect(r.kind).toBe('invalid');
    expect(mem.getItem('nullion.debug.achievements.opened')).toBeNull();
    expect(mem.getItem('nullion.debug.quarantine.achievements.opened')).toBe('{"not":"a list"}');
  });
});
