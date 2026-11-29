import { readFileSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { formatLocalDate, puzzleNumber, EPOCH } from '../core/day';
import { parseIndex } from './bank-format';
import {
  MIN_DAYS_AHEAD, OPENER_MAX, SCHEDULE_DAYS_AHEAD, SCHEDULE_WIP, extendSchedule, formatSchedule, parseEntry, parseSchedule, parseThemes, themesOn, eventsOn,
} from './schedule';

const indexPath = new URL('../../bank/index.md', import.meta.url);
const schedulePath = new URL('../../bank/schedule.md', import.meta.url);
const dateOf = (p: number) => formatLocalDate(new Date(EPOCH.y, EPOCH.m - 1, EPOCH.d + p - 1));

describe('daily schedule', () => {
  it('bank/schedule.md is valid, scheduled far enough ahead, and only asks approved categories from today on', () => {
    const approved = parseIndex(readFileSync(indexPath, 'utf8')).filter((r) => r.status === 'approved');
    const today = puzzleNumber(new Date());
    if (process.env.UPDATE_SCHEDULE === '1') {
      // Regenerate: today and earlier stay frozen, the future is rescheduled from the current approved pool.
      const current = parseSchedule(readFileSync(schedulePath, 'utf8'));
      const next = extendSchedule(current, approved, today, today + SCHEDULE_DAYS_AHEAD);
      writeFileSync(schedulePath, formatSchedule(next, dateOf));
    }
    const s = parseSchedule(readFileSync(schedulePath, 'utf8'));
    const last = Math.max(...s.keys());
    expect(last - today, `bank/schedule.md ends at #${last}; run npm run bank:schedule`).toBeGreaterThanOrEqual(MIN_DAYS_AHEAD);
    const ok = new Set(approved.map((r) => r.id));
    for (const [p, ids] of s) {
      if (p < today) continue;
      for (const id of ids) expect(ok.has(id), `puzzle #${p} asks ${id}, which is not approved`).toBe(true);
    }
  });

  it('frozen rows survive regeneration; the future honours cooldown and the domain cap', () => {
    const pool = Array.from({ length: 28 }, (_, i) => ({ id: `c${i}`, domain: `d${i % 4}` }));
    const first = extendSchedule(new Map(), pool, 0, 30);
    expect(first.size).toBe(30);
    // Days 1..10 are frozen; growing the pool only changes the future.
    const bigger = [...pool, ...Array.from({ length: 14 }, (_, i) => ({ id: `n${i}`, domain: 'd0' }))];
    const second = extendSchedule(first, bigger, 10, 40);
    for (let p = 1; p <= 10; p++) expect(second.get(p)).toEqual(first.get(p));
    expect(second.size).toBe(40);
    const cooldown = Math.floor(28 / 7) - 1;
    const lastSeen = new Map<string, number>();
    for (let p = 1; p <= 30; p++) {
      const day = first.get(p)!;
      expect(new Set(day).size).toBe(7);
      for (const id of day) {
        const prev = lastSeen.get(id);
        if (prev !== undefined) expect(p - prev).toBeGreaterThan(cooldown);
        lastSeen.set(id, p);
      }
      const perDomain = new Map<string, number>();
      for (const id of day) perDomain.set(pool.find((c) => c.id === id)!.domain, (perDomain.get(pool.find((c) => c.id === id)!.domain) ?? 0) + 1);
      for (const n of perDomain.values()) expect(n).toBeLessThanOrEqual(3);
    }
  });

  it('rejects malformed schedules loudly', () => {
    expect(() => parseSchedule('| 1 | d | a, b |\n')).toThrow(/has 2 prompts/);
    expect(() => parseSchedule('| 2 | d | a, b, c, d, e, f, g |\n')).toThrow(/without gaps/);
    expect(() => parseSchedule('| 1 | d | a, a, c, d, e, f, g |\n')).toThrow(/repeats/);
  });

  describe('WIP curation (themes, opener): off in the live schedule', () => {
    const bankDir = new URL('../../bank/', import.meta.url);
    it('is off, so regeneration is unchanged', () => {
      expect(SCHEDULE_WIP).toEqual({ themes: false, opener: false });
    });

    it('bank/themes.md and bank/entry.md parse, and name only categories that exist', () => {
      const ids = new Set(parseIndex(readFileSync(indexPath, 'utf8')).map((r) => r.id));
      for (const { ids: themed } of parseThemes(readFileSync(new URL('themes.md', bankDir), 'utf8')).values())
        for (const id of themed) expect(ids.has(id), `bank/themes.md names ${id}, which has no bank file`).toBe(true);
      for (const id of parseEntry(readFileSync(new URL('entry.md', bankDir), 'utf8')).keys())
        expect(ids.has(id), `bank/entry.md rates ${id}, which has no bank file`).toBe(true);
    });

    it('pins themed categories, guarantees an opener, and orders each day broad to deep', () => {
      const pool = Array.from({ length: 28 }, (_, i) => ({ id: `c${i}`, domain: `d${i % 4}` }));
      const entry = new Map(pool.map((c, i) => [c.id, i < 3 ? 1 : 4] as const));
      const s = extendSchedule(new Map(), pool, 0, 20, {
        pins: (p) => (p === 5 ? ['c27', 'c26'] : []),
        entry,
        enabled: { themes: true, opener: true },
      });
      expect(s.get(5)).toEqual(expect.arrayContaining(['c27', 'c26']));
      for (const day of s.values()) {
        expect(day.some((id) => entry.get(id)! <= OPENER_MAX)).toBe(true);
        const levels = day.map((id) => entry.get(id)!);
        expect(levels).toEqual([...levels].sort((a, b) => a - b));
      }
      // Off (the default), the same call ignores both.
      expect(extendSchedule(new Map(), pool, 0, 20, { pins: () => ['c27'], entry })).toEqual(extendSchedule(new Map(), pool, 0, 20));
    });

    it('resolves day rules to pins and month rules to boosts', () => {
      const t = parseThemes(
        ['| 2nd-tue-10 | ada | Ada | a |', '| 4th-thu-11+4 | cyber-monday | Cyber Monday | b |', '| day-256 | prog | Programmers | c |',
         '| last-fri-07 | sysadmin | Sysadmin | d |', '| 10 | october | October | e |', '| 12-20..01-05 | holidays | Holidays | f |',
         '| 2026-11-30 | once | once | g |'].join('\n'),
      );
      const on = (y: number, m: number, d: number) => themesOn(t, new Date(y, m - 1, d));
      expect(on(2026, 10, 13).pins).toEqual(['a']); // Ada Lovelace Day 2026: 2nd Tuesday of October
      expect(on(2026, 10, 6).pins).toEqual([]);
      expect(on(2026, 10, 13).boosts).toEqual(['e']);
      expect(on(2026, 11, 30).pins).toEqual(['b', 'g']); // Cyber Monday 2026: Monday after Thanksgiving (Nov 26)
      expect(on(2027, 11, 29).pins).toEqual(['b']); // 2027: Thanksgiving Nov 25
      expect(on(2026, 9, 13).pins).toEqual(['c']); // day 256 of a common year
      expect(on(2028, 9, 12).pins).toEqual(['c']); // and of a leap year
      expect(on(2026, 7, 31).pins).toEqual(['d']); // last Friday of July 2026
      expect(on(2026, 7, 24).pins).toEqual([]);
      expect(on(2027, 1, 2).boosts).toEqual(['f']); // a range wrapping the year
      expect(eventsOn(t, new Date(2026, 10, 30)).map((e) => e.event)).toEqual(['cyber-monday', 'once']);
    });

    it('boosted categories come up noticeably more often', () => {
      const pool = Array.from({ length: 70 }, (_, i) => ({ id: `c${i}`, domain: `d${i % 5}` }));
      const count = (s: Map<number, readonly string[]>) => [...s.values()].filter((d) => d.includes('c0')).length;
      const base = extendSchedule(new Map(), pool, 0, 60);
      const boosted = extendSchedule(new Map(), pool, 0, 60, { boosts: () => ['c0'], enabled: { themes: true } });
      expect(count(boosted)).toBeGreaterThanOrEqual(2 * count(base));
    });

    it('rejects malformed theme and entry tables loudly', () => {
      expect(() => parseThemes('| 1-1 | x | x | a |\n')).toThrow(/date rule/);
      expect(() => parseThemes('| 10-31 | Halloween! | x | a |\n')).toThrow(/kebab-case/);
      expect(() => parseEntry('| a | 7 |\n')).toThrow(/1-5/);
    });
  });
});
