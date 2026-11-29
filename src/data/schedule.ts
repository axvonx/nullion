import { enforce } from '../core/enforce';
import { rng } from '../core/day';
import { PROMPTS_PER_DAY } from '../core/layers';

/**
 * The daily schedule: which categories each puzzle asks, in order. It lives in bank/schedule.md as one table
 * row per day, so it can be read and hand-edited.
 *
 * Rows for today and earlier are frozen once they exist. Regenerating (`npm run bank:schedule`) only rewrites
 * future rows and appends new ones, so approving or retiring categories never changes a day someone may already
 * be playing, or invalidates their save.
 */

export type Schedule = ReadonlyMap<number, readonly string[]>;

/** Keep at least this many days scheduled ahead; the tests fail below it, so running out shows up in CI. */
export const MIN_DAYS_AHEAD = 14;
/** How far ahead a regeneration schedules. */
export const SCHEDULE_DAYS_AHEAD = 60;
/** At most this many prompts from one domain on one day. */
export const MAX_PER_DOMAIN = 3;

/**
 * WIP (2026-11-29, NOT LIVE): curation for a broader audience. Both flags are off, and while they are off
 * extendSchedule ignores themes and entry levels, so the generated schedule is exactly what it was.
 *  - themes: bank/themes.md pins categories onto days (New Year: timekeeping bugs; Ada Lovelace Day: women in
 *    computing) before the normal fill, and observance months boost theirs (MONTH_BOOST times as often). Its
 *    `theme` text is meant for later day-specific effects (fireworks) too.
 *  - opener: bank/entry.md rates each category's ENTRY 1-5 (can a computer-literate player name 3 in 30 s?). Each
 *    day then gets at least one prompt at entry <= OPENER_MAX and runs broad to deep, which also matches the
 *    descent down the stack. The ratings are a lenient Haiku first pass: the owner vets them before this goes on.
 */
export const SCHEDULE_WIP = { themes: false, opener: false } as const;
/** WIP: the opener rule's "everyone can enter" bound. */
export const OPENER_MAX = 2;

export type Themes = ReadonlyMap<string, { event: string; theme: string; ids: readonly string[] }>;

/** WIP: how many times more often a boosted (observance-month) category comes up. */
export const MONTH_BOOST = 3;

const WHEN_RULES = [
  /^(\d{4}-)?\d{2}-\d{2}$/, // a date: every year, or that year only            (pins)
  /^(1st|2nd|3rd|4th|last)-(mon|tue|wed|thu|fri|sat|sun)-\d{2}(\+\d+)?$/, // nth weekday of a month, + days  (pins)
  /^day-\d{1,3}$/, // day of the year (Programmers' Day: day-256)           (pins)
  /^\d{2}$/, // a whole month                                               (boosts)
  /^\d{2}-\d{2}\.\.\d{2}-\d{2}$/, // a date range, may wrap the year      (boosts)
];

/** WIP. bank/themes.md: `| when | event | theme | prompts |`. `when` is one of WHEN_RULES; day rules pin their prompts
 * onto the day, month and range rules boost them (MONTH_BOOST). `event` is a stable kebab-case key for the visual side
 * (sky banners, event entities, screen effects: eventsOn). Prompts may be `—` while a theme's categories are unbuilt. */
export function parseThemes(text: string): Themes {
  const out = new Map<string, { event: string; theme: string; ids: string[] }>();
  for (const [n, line] of text.split('\n').entries()) {
    if (!line.startsWith('| ') || line.startsWith('| when ') || line.startsWith('|---')) continue;
    const cells = line.slice(2, -2).split(' | ').map((c) => c.trim());
    enforce(cells.length === 4, `bank/themes.md:${n + 1}: expected 4 cells (when, event, theme, prompts), got ${cells.length}`);
    const [when, event, theme, prompts] = cells as [string, string, string, string];
    enforce(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(event), `bank/themes.md:${n + 1}: event must be a kebab-case key, got ${event}`);
    enforce(WHEN_RULES.some((r) => r.test(when)), `bank/themes.md:${n + 1}: unknown date rule ${when} (MM-DD, YYYY-MM-DD, 2nd-tue-10, 4th-thu-11+4, day-256, MM, MM-DD..MM-DD)`);
    enforce(!out.has(when), `bank/themes.md:${n + 1}: ${when} appears twice`);
    const ids = prompts === '' || prompts === '—' ? [] : prompts.split(', ').map((s) => s.trim());
    enforce(ids.length <= PROMPTS_PER_DAY, `bank/themes.md:${n + 1}: more than ${PROMPTS_PER_DAY} prompts`);
    out.set(when, { event, theme, ids });
  }
  return out;
}

const DOW = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const md = (d: Date) => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Does a day rule (pin) fall on this local date? */
function onDay(when: string, d: Date): boolean {
  if (/^\d{4}-\d{2}-\d{2}$/.test(when)) return `${d.getFullYear()}-${md(d)}` === when;
  if (/^\d{2}-\d{2}$/.test(when)) return md(d) === when;
  const doy = when.match(/^day-(\d+)$/);
  if (doy) return Math.round((d.getTime() - new Date(d.getFullYear(), 0, 1).getTime()) / 86400000) + 1 === Number(doy[1]);
  const m = when.match(/^(1st|2nd|3rd|4th|last)-(\w{3})-(\d{2})(?:\+(\d+))?$/);
  if (!m) return false;
  const [, nth, dow, mon, plus] = m as unknown as [string, string, string, string, string | undefined];
  const back = new Date(d.getFullYear(), d.getMonth(), d.getDate() - Number(plus ?? 0)); // the anchor weekday
  if (back.getMonth() + 1 !== Number(mon) || DOW[back.getDay()] !== dow) return false;
  const week = Math.floor((back.getDate() - 1) / 7) + 1;
  if (nth === 'last') return new Date(back.getFullYear(), back.getMonth(), back.getDate() + 7).getMonth() !== back.getMonth();
  return week === Number(nth[0]);
}

/** Does a month or range rule (boost) cover this local date? */
function inPeriod(when: string, d: Date): boolean {
  if (/^\d{2}$/.test(when)) return d.getMonth() + 1 === Number(when);
  const r = when.match(/^(\d{2}-\d{2})\.\.(\d{2}-\d{2})$/);
  if (!r) return false;
  const [from, to, x] = [r[1]!, r[2]!, md(d)];
  return from <= to ? x >= from && x <= to : x >= from || x <= to;
}

/** The events on a local date (day observances and the months or ranges covering it), for the visual side: sky
 * banners at Application, event entities further down, screen effects. Not behind SCHEDULE_WIP: showing an event
 * changes no saved state, so the render layer may use it as soon as it has art. */
export function eventsOn(themes: Themes, d: Date): { event: string; theme: string; kind: 'day' | 'period' }[] {
  const out: { event: string; theme: string; kind: 'day' | 'period' }[] = [];
  for (const [when, { event, theme }] of themes) {
    if (inPeriod(when, d)) out.push({ event, theme, kind: 'period' });
    else if (onDay(when, d)) out.push({ event, theme, kind: 'day' });
  }
  return out;
}

/** WIP: the categories a date pins and boosts under bank/themes.md. */
export function themesOn(themes: Themes, d: Date): { pins: string[]; boosts: string[] } {
  const pins: string[] = [];
  const boosts: string[] = [];
  for (const [when, { ids }] of themes) {
    if (inPeriod(when, d)) boosts.push(...ids);
    else if (onDay(when, d)) pins.push(...ids.filter((id) => !pins.includes(id)));
  }
  return { pins: pins.slice(0, PROMPTS_PER_DAY), boosts };
}

/** WIP. bank/entry.md: `| id | entry |`, entry 1 (anyone) to 5 (deep internals only). */
export function parseEntry(text: string): ReadonlyMap<string, number> {
  const out = new Map<string, number>();
  for (const [n, line] of text.split('\n').entries()) {
    if (!line.startsWith('| ') || line.startsWith('| id ') || line.startsWith('|---')) continue;
    const [id, e] = line.slice(2, -2).split(' | ').map((c) => c.trim()) as [string, string];
    const v = Number(e);
    enforce(Number.isInteger(v) && v >= 1 && v <= 5, `bank/entry.md:${n + 1}: entry must be 1-5, got ${e}`);
    enforce(!out.has(id), `bank/entry.md:${n + 1}: ${id} appears twice`);
    out.set(id, v);
  }
  return out;
}

/** WIP options for extendSchedule; ignored unless the matching SCHEDULE_WIP flag is on. */
export interface CurationOptions {
  /** Themed categories for a puzzle (from bank/themes.md and the puzzle's date: themesOn). */
  pins?: (puzzle: number) => readonly string[];
  /** Categories an observance month boosts on a puzzle (themesOn): they come up MONTH_BOOST times as often. */
  boosts?: (puzzle: number) => readonly string[];
  /** Entry level per category id (bank/entry.md); a category without one counts as 3. */
  entry?: ReadonlyMap<string, number>;
  /** Override SCHEDULE_WIP (tests exercise the WIP paths with this; the live schedule never sets it). */
  enabled?: Partial<Record<keyof typeof SCHEDULE_WIP, boolean>>;
}

export function parseSchedule(text: string): Schedule {
  const rows = new Map<number, string[]>();
  for (const [n, line] of text.split('\n').entries()) {
    if (!line.startsWith('| ') || line.startsWith('| # ') || line.startsWith('|---')) continue;
    const cells = line.slice(2, -2).split(' | ');
    enforce(cells.length === 3, `bank/schedule.md:${n + 1}: expected 3 cells (#, date, prompts), got ${cells.length}`);
    const puzzle = Number(cells[0]);
    enforce(Number.isInteger(puzzle) && puzzle >= 1, `bank/schedule.md:${n + 1}: bad puzzle number ${cells[0]}`);
    enforce(!rows.has(puzzle), `bank/schedule.md:${n + 1}: puzzle ${puzzle} appears twice`);
    const ids = cells[2]!.split(', ').map((s) => s.trim());
    enforce(ids.length === PROMPTS_PER_DAY, `bank/schedule.md:${n + 1}: puzzle ${puzzle} has ${ids.length} prompts, need ${PROMPTS_PER_DAY}`);
    enforce(new Set(ids).size === ids.length, `bank/schedule.md:${n + 1}: puzzle ${puzzle} repeats a prompt`);
    rows.set(puzzle, ids);
  }
  const nums = [...rows.keys()].sort((a, b) => a - b);
  nums.forEach((p, i) => enforce(p === i + 1, `bank/schedule.md: puzzles must run 1, 2, 3… without gaps; found ${p} at position ${i + 1}`));
  return rows;
}

export function formatSchedule(s: Schedule, dateOf: (puzzle: number) => string): string {
  const nums = [...s.keys()].sort((a, b) => a - b);
  return [
    '# Daily schedule',
    '',
    '<!-- Generated by `npm run bank:schedule`. Rows for today and earlier are frozen: regeneration only rewrites future days. -->',
    '',
    '| # | date | prompts |',
    '|---|---|---|',
    ...nums.map((p) => `| ${p} | ${dateOf(p)} | ${s.get(p)!.join(', ')} |`),
    '',
  ].join('\n');
}

/**
 * Keep rows up to and including `frozenThrough`, and generate the rest up to `through`.
 * Picks favour the categories asked longest ago, never repeat one within the cooldown (as long as the pool
 * allows it), and cap any domain at MAX_PER_DOMAIN per day. The result is deterministic.
 */
export function extendSchedule(
  current: Schedule,
  pool: readonly { id: string; domain: string }[],
  frozenThrough: number,
  through: number,
  curation: CurationOptions = {},
): Map<number, readonly string[]> {
  const on = { ...SCHEDULE_WIP, ...curation.enabled };
  const pins = on.themes ? curation.pins : undefined;
  const entry = on.opener ? curation.entry : undefined;
  const entryOf = (id: string) => entry?.get(id) ?? 3;
  enforce(pool.length >= PROMPTS_PER_DAY, `schedule: need at least ${PROMPTS_PER_DAY} approved categories, have ${pool.length}`);
  const out = new Map<number, readonly string[]>();
  const lastAsked = new Map<string, number>();
  const domainOf = new Map(pool.map((c) => [c.id, c.domain]));
  for (let p = 1; p <= Math.min(frozenThrough, through); p++) {
    const row = current.get(p);
    if (!row) break; // the frozen prefix is only what exists
    out.set(p, row);
    for (const id of row) lastAsked.set(id, p);
  }
  const cooldown = Math.max(0, Math.floor(pool.length / PROMPTS_PER_DAY) - 1);
  for (let p = out.size + 1; p <= through; p++) {
    const r = rng(p * 7919 + 17);
    // A boosted category looks older than it is and has a shorter cooldown, so it comes up MONTH_BOOST times as often.
    const boosted = new Set(on.themes ? (curation.boosts?.(p) ?? []) : []);
    const shift = (id: string) => (boosted.has(id) ? cooldown * (MONTH_BOOST - 1) / MONTH_BOOST : 0);
    // Oldest-asked first; never-asked first of all; ties broken by a seeded shuffle.
    const order = pool
      .map((c) => ({ id: c.id, last: (lastAsked.get(c.id) ?? -Infinity) - shift(c.id), tie: r() }))
      .sort((a, b) => a.last - b.last || a.tie - b.tie);
    const day: string[] = [];
    const perDomain = new Map<string, number>();
    const take = (strict: boolean) => {
      for (const c of order) {
        if (day.length === PROMPTS_PER_DAY) return;
        if (day.includes(c.id)) continue;
        if (strict && p - c.last <= cooldown) continue;
        const d = domainOf.get(c.id)!;
        if (strict && (perDomain.get(d) ?? 0) >= MAX_PER_DOMAIN) continue;
        day.push(c.id);
        perDomain.set(d, (perDomain.get(d) ?? 0) + 1);
      }
    };
    for (const id of pins?.(p) ?? []) {
      enforce(domainOf.has(id), `schedule: puzzle ${p} is themed with ${id}, which is not in the approved pool`);
      if (!day.includes(id)) {
        day.push(id);
        perDomain.set(domainOf.get(id)!, (perDomain.get(domainOf.get(id)!) ?? 0) + 1);
      }
    }
    if (entry && !day.some((id) => entryOf(id) <= OPENER_MAX)) {
      const opener = order.find((c) => entryOf(c.id) <= OPENER_MAX && !day.includes(c.id));
      enforce(opener, `schedule: no category at entry <= ${OPENER_MAX} for puzzle ${p}'s opener`);
      day.push(opener.id);
      perDomain.set(domainOf.get(opener.id)!, (perDomain.get(domainOf.get(opener.id)!) ?? 0) + 1);
    }
    take(true);
    take(false); // a small pool can't honour the cooldown and domain cap every day; fill the rest anyway
    enforce(day.length === PROMPTS_PER_DAY, `schedule: could not fill puzzle ${p}`);
    if (entry) day.sort((a, b) => entryOf(a) - entryOf(b)); // broad to deep (stable: ties keep pick order)
    out.set(p, day);
    for (const id of day) lastAsked.set(id, p);
  }
  return out;
}
