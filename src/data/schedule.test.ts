import { readFileSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { formatLocalDate, puzzleNumber, EPOCH } from '../core/day';
import { parseIndex } from './bank-format';
import {
  CLUSTER_GAP, CURATION, FIRST_CLASS, HARD_MIN, MAX_HARD, MAX_PER_DOMAIN, MIN_DAYS_AHEAD, OPENER_MAX, SCHEDULE_DAYS_AHEAD, extendSchedule, scheduleDaysAhead,
  formatSchedule, liveCuration, parseClusters, parseEntry, parseReserved, parseSchedule, parseThemes, rotation, themesOn, eventsOn,
} from './schedule';

const indexPath = new URL('../../bank/index.md', import.meta.url);
const schedulePath = new URL('../../bank/schedule.md', import.meta.url);
const bankDir = new URL('../../bank/', import.meta.url);
const dayOf = (p: number) => new Date(EPOCH.y, EPOCH.m - 1, EPOCH.d + p - 1);
const dateOf = (p: number) => formatLocalDate(dayOf(p));
const themesText = () => readFileSync(new URL('themes.md', bankDir), 'utf8');
const clustersText = () => readFileSync(new URL('clusters.md', bankDir), 'utf8');
const [FIRST] = Object.keys(FIRST_CLASS) as [string];

/** A pool shaped like the real one (2026-12-03): 180 categories over four domains and 22 in the first-class one. */
const realShaped = [
  ...Array.from({ length: 180 }, (_, i) => ({ id: `c${i}`, domain: `d${i % 4}` })),
  ...Array.from({ length: 22 }, (_, i) => ({ id: `e${i}`, domain: FIRST })),
];

describe('daily schedule', () => {
  it('bank/schedule.md is valid, scheduled far enough ahead, and only asks approved categories from today on', () => {
    const approved = parseIndex(readFileSync(indexPath, 'utf8')).filter((r) => r.status === 'approved');
    const today = puzzleNumber(new Date());
    if (process.env.UPDATE_SCHEDULE === '1') {
      // Regenerate: today and earlier stay frozen, the future is rescheduled from the current approved pool.
      const current = parseSchedule(readFileSync(schedulePath, 'utf8'));
      const curation = liveCuration(themesText(), readFileSync(new URL('entry.md', bankDir), 'utf8'), clustersText(), new Set(approved.map((r) => r.id)), dayOf);
      const next = extendSchedule(current, approved, today, today + scheduleDaysAhead(approved, parseReserved(themesText())), curation);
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
    // Stale check: the scheduler asks every category within two cycles, so one missing from the file's last two
    // cycles was approved after the last regeneration (156 of 202 sat unscheduled until 2026-12-03).
    const reserved = parseReserved(themesText());
    const lanes = [approved.filter((r) => r.domain !== FIRST && !reserved.has(r.id)).length / (7 - FIRST_CLASS[FIRST]!),
      approved.filter((r) => r.domain === FIRST && !reserved.has(r.id)).length / FIRST_CLASS[FIRST]!];
    const window = 2 * Math.ceil(Math.max(...lanes));
    const recent = new Set([...s].filter(([p]) => p > last - window).flatMap(([, ids]) => ids));
    const missing = approved.filter((r) => !reserved.has(r.id) && !recent.has(r.id)).map((r) => r.id);
    expect(missing, `approved but not in the schedule's last ${window} days; run npm run bank:schedule`).toEqual([]);
    // A reserved category plays only on a day that pins it, so one that no day pins would never be asked.
    const pinned = new Set([...parseThemes(themesText())].filter(([when]) => !/^\d{2}$/.test(when) && !when.includes('..')).flatMap(([, t]) => t.ids));
    for (const id of reserved) expect(pinned.has(id), `bank/themes.md reserves ${id}, which no day pins`).toBe(true);
  });

  it('a regeneration reaches far enough to ask every category, however long the first-class lane is', () => {
    expect(scheduleDaysAhead(realShaped)).toBe(SCHEDULE_DAYS_AHEAD);
    const long = [...realShaped, ...Array.from({ length: 68 }, (_, i) => ({ id: `n${i}`, domain: FIRST }))]; // 90 in the lane
    const days = scheduleDaysAhead(long);
    expect(days).toBeGreaterThanOrEqual(90);
    const asked = new Set([...extendSchedule(new Map(), long, 0, days).values()].flat());
    expect(long.filter((c) => !asked.has(c.id))).toEqual([]);
    expect(scheduleDaysAhead(long, new Set(long.filter((c) => c.id.startsWith('n')).map((c) => c.id)))).toBe(SCHEDULE_DAYS_AHEAD);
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
    const { cooldown } = rotation(28, 7);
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
      for (const n of perDomain.values()) expect(n).toBeLessThanOrEqual(MAX_PER_DOMAIN);
    }
  });

  it('on a pool shaped like the real one: one first-class prompt a day, rests honoured, nobody waits two cycles, no day replays', () => {
    const days = 400;
    const s = extendSchedule(new Map(), realShaped, 0, days);
    const lane = (id: string) => (id.startsWith('e') ? rotation(22, FIRST_CLASS[FIRST]!) : rotation(180, 7 - FIRST_CLASS[FIRST]!));
    const lastSeen = new Map<string, number>();
    for (let p = 1; p <= days; p++) {
      const day = s.get(p)!;
      expect(day.filter((id) => id.startsWith('e')).length, `first-class prompts on day ${p}`).toBe(FIRST_CLASS[FIRST]);
      for (const id of day) {
        const prev = lastSeen.get(id);
        if (prev !== undefined) {
          expect(p - prev, `${id} came back on day ${p} before its rest was over`).toBeGreaterThan(lane(id).cooldown);
          expect(p - prev, `${id} waited from day ${prev} to day ${p}`).toBeLessThanOrEqual(2 * lane(id).cycle);
        }
        lastSeen.set(id, p);
      }
    }
    for (const c of realShaped) expect(days - lastSeen.get(c.id)!, `${c.id} is not coming back`).toBeLessThanOrEqual(2 * lane(c.id).cycle);
    // The failure this replaced: oldest-first replayed whole days, in order, every cycle. After the first pass
    // through the pool no two days share more than 4 of their 7 prompts (4 is the worst of ~57,000 pairs).
    const sets = [...s].filter(([p]) => p > 60).map(([, d]) => new Set(d));
    let worst = 0;
    for (let i = 0; i < sets.length; i++) for (let j = i + 1; j < sets.length; j++) worst = Math.max(worst, [...sets[i]!].filter((id) => sets[j]!.has(id)).length);
    expect(worst).toBeLessThanOrEqual(4);
  });

  it('rejects malformed schedules loudly', () => {
    expect(() => parseSchedule('| 1 | d | a, b |\n')).toThrow(/has 2 prompts/);
    expect(() => parseSchedule('| 2 | d | a, b, c, d, e, f, g |\n')).toThrow(/without gaps/);
    expect(() => parseSchedule('| 1 | d | a, a, c, d, e, f, g |\n')).toThrow(/repeats/);
  });

  describe('curation (themes, opener, clusters)', () => {
    it('is live', () => {
      expect(CURATION).toEqual({ themes: true, opener: true, clusters: true });
    });

    it('bank/clusters.md parses, names only categories that exist, and covers every approved one', () => {
      const index = parseIndex(readFileSync(indexPath, 'utf8'));
      const ids = new Set(index.map((r) => r.id));
      const clusters = parseClusters(clustersText());
      for (const id of clusters.keys()) expect(ids.has(id), `bank/clusters.md names ${id}, which has no bank file`).toBe(true);
      const missing = index.filter((r) => r.status === 'approved' && !clusters.has(r.id)).map((r) => r.id);
      expect(missing, 'approved without a topic cluster: add a line to bank/clusters.md (the nearest neighbour\'s cluster)').toEqual([]);
      expect(() => parseClusters('| a | Linux Stuff |\n')).toThrow(/kebab-case/);
      expect(() => parseClusters('| a | x |\n| a | y |\n')).toThrow(/twice/);
    });

    it('on the real pool, near-repeats of a topic cluster are rare but not impossible, and rests still hold', () => {
      const approved = parseIndex(readFileSync(indexPath, 'utf8')).filter((r) => r.status === 'approved');
      const entry = parseEntry(readFileSync(new URL('entry.md', bankDir), 'utf8'));
      const clusters = parseClusters(clustersText());
      const days = 400;
      const near = (s: Map<number, readonly string[]>) => {
        let n = 0;
        for (let p = 1; p <= days; p++)
          for (let q = p; q <= Math.min(days, p + CLUSTER_GAP); q++) {
            const a = s.get(p)!.map((id) => clusters.get(id));
            const b = s.get(q)!.map((id) => clusters.get(id));
            for (const [i, x] of a.entries()) for (const [j, y] of b.entries()) if (x === y && (q > p || i < j)) n++;
          }
        return n;
      };
      const off = extendSchedule(new Map(), approved, 0, days, { entry, clusters, enabled: { clusters: false } });
      const on = extendSchedule(new Map(), approved, 0, days, { entry, clusters });
      const [before, after] = [near(off), near(on)];
      console.log(`cluster near-repeats within ${CLUSTER_GAP} day(s) over ${days} days: ${before} without the rule, ${after} with it`);
      expect(after, 'the cluster rule barely changed anything').toBeLessThanOrEqual(before / 4);
      expect(after, 'near-repeats should stay possible (owner: rare, not impossible)').toBeGreaterThan(0);
      // The rule is the softest: it never costs a category its rest.
      const lastSeen = new Map<string, number>();
      for (let p = 1; p <= days; p++)
        for (const id of on.get(p)!) {
          const prev = lastSeen.get(id);
          const lane = approved.find((r) => r.id === id)!.domain === FIRST
            ? rotation(approved.filter((r) => r.domain === FIRST).length, FIRST_CLASS[FIRST]!)
            : rotation(approved.filter((r) => r.domain !== FIRST).length, 7 - FIRST_CLASS[FIRST]!);
          if (prev !== undefined) expect(p - prev, `${id} came back on day ${p} before its rest was over`).toBeGreaterThan(lane.cooldown);
          lastSeen.set(id, p);
        }
    });

    it('bank/themes.md and bank/entry.md parse, and name only categories that exist', () => {
      const ids = new Set(parseIndex(readFileSync(indexPath, 'utf8')).map((r) => r.id));
      for (const { ids: themed } of parseThemes(themesText()).values())
        for (const id of themed) expect(ids.has(id), `bank/themes.md names ${id}, which has no bank file`).toBe(true);
      const entry = parseEntry(readFileSync(new URL('entry.md', bankDir), 'utf8'));
      for (const id of entry.keys()) expect(ids.has(id), `bank/entry.md rates ${id}, which has no bank file`).toBe(true);
      // An unrated category is scheduled as a 3: 29 approved ones, most of everyday-computing, were until 2026-12-03.
      const unrated = parseIndex(readFileSync(indexPath, 'utf8')).filter((r) => r.status === 'approved' && !entry.has(r.id)).map((r) => r.id);
      expect(unrated, 'approved without an entry level: add a line to bank/entry.md (1 anyone … 5 deep internals)').toEqual([]);
    });

    it('pins themed categories, guarantees an opener, and orders each day broad to deep', () => {
      const pool = Array.from({ length: 28 }, (_, i) => ({ id: `c${i}`, domain: `d${i % 4}` }));
      const entry = new Map(pool.map((c, i) => [c.id, i < 3 ? 1 : 4] as const));
      const s = extendSchedule(new Map(), pool, 0, 20, {
        pins: (p) => (p === 5 ? ['c27', 'c26'] : []),
        entry,
      });
      expect(s.get(5)).toEqual(expect.arrayContaining(['c27', 'c26']));
      for (const day of s.values()) {
        expect(day.some((id) => entry.get(id)! <= OPENER_MAX)).toBe(true);
        const levels = day.map((id) => entry.get(id)!);
        expect(levels).toEqual([...levels].sort((a, b) => a - b));
      }
      // Switched off, the same call ignores both.
      expect(extendSchedule(new Map(), pool, 0, 20, { pins: () => ['c27'], entry, enabled: { themes: false, opener: false } })).toEqual(extendSchedule(new Map(), pool, 0, 20));
    });

    it('caps specialist prompts per day', () => {
      // A third of the rest lane is specialist: chance alone would put three or more on many days.
      const entry = new Map(realShaped.map((c, i) => [c.id, c.domain === FIRST ? 1 : i % 3 === 0 ? 5 : 3] as const));
      const capped = extendSchedule(new Map(), realShaped, 0, 120, { entry });
      for (const [p, day] of capped) expect(day.filter((id) => entry.get(id)! >= HARD_MIN).length, `specialist prompts on day ${p}`).toBeLessThanOrEqual(MAX_HARD);
      const free = extendSchedule(new Map(), realShaped, 0, 120);
      expect([...free.values()].some((day) => day.filter((id) => entry.get(id)! >= HARD_MIN).length > MAX_HARD)).toBe(true);
    });

    it('holds a category back before its themed day, and asks a reserved one on its days only', () => {
      const pinDay = 100;
      const s = extendSchedule(new Map(), realShaped, 0, 200, { pins: (p) => (p === pinDay ? ['c7', 'e3'] : []), reserved: new Set(['e3']) });
      const asked = (id: string) => [...s].filter(([, d]) => d.includes(id)).map(([p]) => p);
      expect(asked('e3')).toEqual([pinDay]);
      expect(asked('c7')).toContain(pinDay);
      const before = Math.max(...asked('c7').filter((p) => p < pinDay));
      expect(pinDay - before).toBeGreaterThan(rotation(180, 7 - FIRST_CLASS[FIRST]!).cooldown);
      expect(parseReserved('Reserved for their pinned days: a-b, c\n')).toEqual(new Set(['a-b', 'c']));
      expect(parseReserved('Reserved for their pinned days: —\n').size).toBe(0);
      expect(() => parseReserved('| 01-01 | x | x | a |\n')).toThrow(/exactly one/);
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
      const boosted = extendSchedule(new Map(), pool, 0, 60, { boosts: () => ['c0'] });
      expect(count(boosted)).toBeGreaterThanOrEqual(2 * count(base));
    });

    it('rejects malformed theme and entry tables loudly', () => {
      expect(() => parseThemes('| 1-1 | x | x | a |\n')).toThrow(/date rule/);
      expect(() => parseThemes('| 10-31 | Halloween! | x | a |\n')).toThrow(/kebab-case/);
      expect(() => parseEntry('| a | 7 |\n')).toThrow(/1-5/);
    });
  });
});
