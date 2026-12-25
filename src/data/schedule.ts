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
/** How far ahead a regeneration schedules, at least (scheduleDaysAhead goes further when a lane's cycle is longer). */
export const SCHEDULE_DAYS_AHEAD = 60;
/** At most this many prompts from one domain on one day. */
export const MAX_PER_DOMAIN = 3;

/** Domains every day draws from, with how many prompts a day (owner, 2026-12-03: everyday-computing is first-class).
 * Each is its own lane with its own rotation; the other domains share the remaining prompts. */
export const FIRST_CLASS: Readonly<Record<string, number>> = { 'everyday-computing': 1 };
/** A category rests for this share of its lane's cycle (categories / prompts a day) before it can be drawn again.
 * The draw among rested categories is random, so a day's companions differ from one cycle to the next: a strict
 * oldest-first order replayed the same days in the same order every cycle (noticed 2026-12-03). */
export const COOLDOWN_SHARE = 2 / 3;
/** A category older than this share of its lane's cycle is due: it goes ahead of the draw. The average wait is the
 * cycle whatever the rule, so waits spread between the two shares; forcing at the cycle itself (tried first) made
 * most picks forced, oldest first, and whole days came back together. */
export const DUE_SHARE = 4 / 3;

/**
 * Curation for a broader audience (scaffolded 2026-11-29, live since 2026-12-03; the tests switch rules off
 * through CurationOptions.enabled).
 *  - themes: bank/themes.md pins categories onto days (New Year: timekeeping bugs; Ada Lovelace Day: women in
 *    computing) before the normal fill, and observance months boost theirs (MONTH_BOOST times as often). A category
 *    pinned in the coming weeks is held back so its day is not a repeat, and the file's Reserved line keeps a
 *    category for its pinned days only.
 *  - opener: bank/entry.md rates each category's ENTRY 1-5 (can a computer-literate player name 3 in 30 s?). Each
 *    day then gets at least one prompt at entry <= OPENER_MAX, at most MAX_HARD at entry >= HARD_MIN, and runs broad
 *    to deep, which also matches the descent down the stack. The ratings are a lenient Haiku pass the owner has not
 *    vetted yet (REVIEW.md).
 *  - clusters: bank/clusters.md groups categories by topic (Linux kernel internals, cryptographic primitives…).
 *    Two prompts from one cluster within CLUSTER_GAP days are rare, not impossible (owner, 2026-12-05): a seeded
 *    CLUSTER_SLIP share of draws ignores the rule, and a day that cannot fill drops it before cooldowns or the
 *    domain cap. Before it, the 13 Linux-internals prompts came within a day of each other 9 times in 70 days.
 */
export const CURATION = { themes: true, opener: true, clusters: true } as const;
/** A cluster asked on day p is held back through day p + CLUSTER_GAP (0 would mean: only not twice on one day). */
export const CLUSTER_GAP = 1;
/** The share of draws that ignore the cluster rule, so a near-repeat stays possible (rare, not impossible). */
export const CLUSTER_SLIP = 0.05;
/** The opener rule's "everyone can enter" bound. */
export const OPENER_MAX = 2;
/** Entry levels from here up are specialist prompts; a day gets at most MAX_HARD of them. */
export const HARD_MIN = 4;
export const MAX_HARD = 2;

export type Themes = ReadonlyMap<string, { event: string; theme: string; ids: readonly string[] }>;

/** How many times more often a boosted (observance-month) category comes up. */
export const MONTH_BOOST = 3;

const WHEN_RULES = [
  /^(\d{4}-)?\d{2}-\d{2}$/, // a date: every year, or that year only            (pins)
  /^(1st|2nd|3rd|4th|last)-(mon|tue|wed|thu|fri|sat|sun)-\d{2}(\+\d+)?$/, // nth weekday of a month, + days  (pins)
  /^day-\d{1,3}$/, // day of the year (Programmers' Day: day-256)           (pins)
  /^\d{2}$/, // a whole month                                               (boosts)
  /^\d{2}-\d{2}\.\.\d{2}-\d{2}$/, // a date range, may wrap the year      (boosts)
];

/** bank/themes.md: `| when | event | theme | prompts |`. `when` is one of WHEN_RULES; day rules pin their prompts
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

const RESERVED = 'Reserved for their pinned days: ';

/** bank/themes.md's Reserved line: categories kept out of the general rotation, asked only on the days that pin them
 * (timekeeping-bug: 15 answers, right for New Year and too thin for a monthly slot). `—` for none. */
export function parseReserved(text: string): ReadonlySet<string> {
  const lines = text.split('\n').filter((l) => l.startsWith(RESERVED));
  enforce(lines.length === 1, `bank/themes.md: expected exactly one "${RESERVED}…" line, found ${lines.length}`);
  const list = lines[0]!.slice(RESERVED.length).trim();
  const ids = list === '—' ? [] : list.split(', ').map((s) => s.trim());
  for (const id of ids) enforce(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id), `bank/themes.md: reserved ${id} is not a category id`);
  return new Set(ids);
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
 * banners at Application, event entities further down, screen effects. */
export function eventsOn(themes: Themes, d: Date): { event: string; theme: string; kind: 'day' | 'period' }[] {
  const out: { event: string; theme: string; kind: 'day' | 'period' }[] = [];
  for (const [when, { event, theme }] of themes) {
    if (inPeriod(when, d)) out.push({ event, theme, kind: 'period' });
    else if (onDay(when, d)) out.push({ event, theme, kind: 'day' });
  }
  return out;
}

/** The categories a date pins and boosts under bank/themes.md. */
export function themesOn(themes: Themes, d: Date): { pins: string[]; boosts: string[] } {
  const pins: string[] = [];
  const boosts: string[] = [];
  for (const [when, { ids }] of themes) {
    if (inPeriod(when, d)) boosts.push(...ids);
    else if (onDay(when, d)) pins.push(...ids.filter((id) => !pins.includes(id)));
  }
  return { pins: pins.slice(0, PROMPTS_PER_DAY), boosts };
}

/** bank/clusters.md: `| id | cluster |`, the topic cluster of each category (kebab-case key). */
export function parseClusters(text: string): ReadonlyMap<string, string> {
  const out = new Map<string, string>();
  for (const [n, line] of text.split('\n').entries()) {
    if (!line.startsWith('| ') || line.startsWith('| id ') || line.startsWith('|---')) continue;
    const cells = line.slice(2, -2).split(' | ').map((c) => c.trim());
    enforce(cells.length === 2, `bank/clusters.md:${n + 1}: expected 2 cells (id, cluster), got ${cells.length}`);
    const [id, cluster] = cells as [string, string];
    enforce(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(cluster), `bank/clusters.md:${n + 1}: cluster must be a kebab-case key, got ${cluster}`);
    enforce(!out.has(id), `bank/clusters.md:${n + 1}: ${id} appears twice`);
    out.set(id, cluster);
  }
  return out;
}

/** bank/entry.md: `| id | entry |`, entry 1 (anyone) to 5 (deep internals only). */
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

/** Curation inputs for extendSchedule; a rule runs only when its CURATION flag is on and its input is given. */
export interface CurationOptions {
  /** Themed categories for a puzzle (from bank/themes.md and the puzzle's date: themesOn). */
  pins?: (puzzle: number) => readonly string[];
  /** Categories an observance month boosts on a puzzle (themesOn): they come up MONTH_BOOST times as often. */
  boosts?: (puzzle: number) => readonly string[];
  /** Categories asked only on the days that pin them (parseReserved). */
  reserved?: ReadonlySet<string>;
  /** Entry level per category id (bank/entry.md); a category without one counts as 3 (the tests allow that for drafts only). */
  entry?: ReadonlyMap<string, number>;
  /** Topic cluster per category id (bank/clusters.md); a category without one is never held back by the rule. */
  clusters?: ReadonlyMap<string, string>;
  /** Override CURATION (the tests switch rules off with this; the live schedule never sets it). */
  enabled?: Partial<Record<keyof typeof CURATION, boolean>>;
}

/** The live schedule's curation: bank/themes.md and bank/entry.md against the approved pool. A theme row may name a
 * category that is not approved yet (planned ahead, or retired since): it pins and boosts nothing until it is. */
export function liveCuration(
  themesText: string,
  entryText: string,
  clustersText: string,
  approved: ReadonlySet<string>,
  dateOf: (puzzle: number) => Date,
): CurationOptions {
  const themes = parseThemes(themesText);
  const live = (ids: readonly string[]) => ids.filter((id) => approved.has(id));
  return {
    pins: (p) => live(themesOn(themes, dateOf(p)).pins),
    boosts: (p) => live(themesOn(themes, dateOf(p)).boosts),
    reserved: parseReserved(themesText),
    entry: parseEntry(entryText),
    clusters: parseClusters(clustersText),
  };
}

/** A lane's rotation: `cycle` days to ask all of its `size` categories at `perDay`, the `cooldown` a category rests
 * before it can be drawn again, and the age past which it is `due`. No category waits two cycles (the tests pin
 * that on the real pool's shape). */
export function rotation(size: number, perDay: number): { cycle: number; cooldown: number; due: number } {
  const cycle = Math.ceil(size / perDay);
  return { cycle, cooldown: Math.floor(cycle * COOLDOWN_SHARE), due: Math.ceil(cycle * DUE_SHARE) };
}

/** How far ahead a regeneration schedules this pool: at least SCHEDULE_DAYS_AHEAD, and past every lane's `due` age, so
 * a category approved today has its day in the file (at 82 everyday-computing categories, one a day, a fixed 60 days
 * left game-company out: 2026-12-25). */
export function scheduleDaysAhead(pool: readonly { id: string; domain: string }[], reserved: ReadonlySet<string> = new Set()): number {
  const drawn = pool.filter((c) => !reserved.has(c.id));
  const quotas = Object.entries(FIRST_CLASS);
  const lanes = quotas.map(([domain, q]) => rotation(drawn.filter((c) => c.domain === domain).length, q));
  const rest = PROMPTS_PER_DAY - quotas.reduce((sum, [, q]) => sum + q, 0);
  lanes.push(rotation(drawn.filter((c) => FIRST_CLASS[c.domain] === undefined).length, rest));
  return Math.max(SCHEDULE_DAYS_AHEAD, ...lanes.map((l) => l.due));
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
 * Keep rows up to and including `frozenThrough`, and generate the rest up to `through`. Deterministic.
 *
 * Each day: the themed pins, then each first-class domain's prompts (FIRST_CLASS), an opener if none is in yet, and
 * the other domains for the rest. Within a lane, categories never asked or due (DUE_SHARE) go first, oldest first;
 * the others are drawn at random from those past their cooldown. No domain gets more than
 * MAX_PER_DOMAIN a day. Each pass runs at three levels: every rule, every rule but the cluster rule (the softest),
 * then none. A pool too small for these rules still fills its days (the last level ignores them).
 */
export function extendSchedule(
  current: Schedule,
  pool: readonly { id: string; domain: string }[],
  frozenThrough: number,
  through: number,
  curation: CurationOptions = {},
): Map<number, readonly string[]> {
  const on = { ...CURATION, ...curation.enabled };
  const pins = on.themes ? curation.pins : undefined;
  const boosts = on.themes ? curation.boosts : undefined;
  const reserved = (on.themes ? curation.reserved : undefined) ?? new Set<string>();
  const entry = on.opener ? curation.entry : undefined;
  const entryOf = (id: string) => entry?.get(id) ?? 3;
  const hard = (id: string) => entry !== undefined && entryOf(id) >= HARD_MIN;
  const clusterOf = on.clusters ? curation.clusters : undefined;
  const domainOf = new Map(pool.map((c) => [c.id, c.domain]));
  const drawn = pool.filter((c) => !reserved.has(c.id)); // the general rotation
  enforce(drawn.length >= PROMPTS_PER_DAY, `schedule: need at least ${PROMPTS_PER_DAY} approved categories in rotation, have ${drawn.length}`);

  // Lanes: one per first-class domain that has categories, and 'rest' for everything else.
  const REST = 'rest';
  const laneOf = (id: string) => (FIRST_CLASS[domainOf.get(id)!] !== undefined ? domainOf.get(id)! : REST);
  const quota = new Map<string, number>();
  for (const c of drawn) if (laneOf(c.id) !== REST) quota.set(laneOf(c.id), FIRST_CLASS[c.domain]!);
  const firstClass = [...quota.keys()].sort();
  quota.set(REST, PROMPTS_PER_DAY - [...quota.values()].reduce((a, b) => a + b, 0));
  enforce(quota.get(REST)! >= 0, `schedule: FIRST_CLASS asks for more than ${PROMPTS_PER_DAY} prompts a day`);
  const rot = new Map([...quota].map(([lane, q]) => [lane, rotation(drawn.filter((c) => laneOf(c.id) === lane).length, Math.max(q, 1))]));
  const longestRest = Math.max(...[...rot.values()].map((r) => r.cooldown));

  const out = new Map<number, readonly string[]>();
  const lastAsked = new Map<string, number>();
  const clusterLast = new Map<string, number>();
  const asked = (id: string, p: number) => {
    lastAsked.set(id, p);
    const cl = clusterOf?.get(id);
    if (cl !== undefined) clusterLast.set(cl, p);
  };
  for (let p = 1; p <= Math.min(frozenThrough, through); p++) {
    const row = current.get(p);
    if (!row) break; // the frozen prefix is only what exists
    out.set(p, row);
    for (const id of row) asked(id, p);
  }

  for (let p = out.size + 1; p <= through; p++) {
    const r = rng(p * 7919 + 17);
    const rs = rng(p * 7919 + 101); // the cluster rule's slips: their own stream, so the rule off leaves the draw as it was
    // A boosted category ages MONTH_BOOST times as fast, so it is rested and due that many times as soon.
    const boosted = new Set(boosts?.(p) ?? []);
    const order = drawn
      .map((c) => {
        const { cooldown, due } = rot.get(laneOf(c.id))!;
        const last = lastAsked.get(c.id) ?? -Infinity;
        const age = (p - last) * (boosted.has(c.id) ? MONTH_BOOST : 1);
        return { id: c.id, lane: laneOf(c.id), last, rested: age > cooldown, due: age > due, tie: r(), slip: rs() < CLUSTER_SLIP };
      })
      // Due (never asked, or past DUE_SHARE of the cycle) first, oldest first; the others in a seeded shuffle.
      .sort((a, b) => Number(b.due) - Number(a.due) || (a.due && a.last !== b.last ? a.last - b.last : a.tie - b.tie));
    const todays = pins?.(p) ?? [];
    // Pinned within the longest cooldown from now: held back, so the themed day is not a repeat.
    const soon = new Set<string>();
    if (pins) for (let q = p + 1; q <= p + longestRest; q++) for (const id of pins(q)) soon.add(id);

    const day: string[] = [];
    const perDomain = new Map<string, number>();
    const perLane = new Map<string, number>();
    let hards = 0;
    const add = (id: string) => {
      day.push(id);
      perDomain.set(domainOf.get(id)!, (perDomain.get(domainOf.get(id)!) ?? 0) + 1);
      perLane.set(laneOf(id), (perLane.get(laneOf(id)) ?? 0) + 1);
      if (hard(id)) hards++;
    };
    /** The cluster rule: this category's cluster is already in the day, or was asked within CLUSTER_GAP days. */
    const crowded = (id: string) => {
      const cl = clusterOf?.get(id);
      if (cl === undefined) return false;
      const last = clusterLast.get(cl);
      return day.some((d) => clusterOf!.get(d) === cl) || (last !== undefined && p - last <= CLUSTER_GAP);
    };
    /** Rule levels: 2 every rule, 1 every rule but the cluster rule, 0 none. */
    const fits = (c: (typeof order)[number], level: 0 | 1 | 2) =>
      !day.includes(c.id) &&
      (level === 0 ||
        (c.rested && !soon.has(c.id) && (perDomain.get(domainOf.get(c.id)!) ?? 0) < MAX_PER_DOMAIN && !(hard(c.id) && hards >= MAX_HARD) &&
          (level === 1 || c.slip || !crowded(c.id))));
    /** Fill `lane` (or any lane) up to `until` prompts in the day, counting that lane's own picks against `cap`. */
    const take = (lane: string | undefined, level: 0 | 1 | 2, until: number, cap = Infinity) => {
      for (const c of order) {
        if (day.length >= until || (lane !== undefined && (perLane.get(lane) ?? 0) >= cap)) return;
        if ((lane === undefined || c.lane === lane) && fits(c, level)) add(c.id);
      }
    };
    const levels = [2, 1] as const;

    for (const id of todays) {
      enforce(domainOf.has(id), `schedule: puzzle ${p} is themed with ${id}, which is not in the approved pool`);
      if (!day.includes(id)) add(id);
    }
    for (const lane of firstClass) {
      for (const level of levels) take(lane, level, PROMPTS_PER_DAY, quota.get(lane)!);
      take(lane, 0, PROMPTS_PER_DAY, quota.get(lane)!); // a small lane cannot always honour its cooldown
    }
    if (entry && !day.some((id) => entryOf(id) <= OPENER_MAX) && day.length < PROMPTS_PER_DAY) {
      const easy = order.filter((c) => entryOf(c.id) <= OPENER_MAX);
      const opener =
        easy.find((c) => c.lane === REST && fits(c, 2)) ??
        easy.find((c) => fits(c, 2)) ??
        easy.find((c) => c.lane === REST && fits(c, 1)) ??
        easy.find((c) => fits(c, 1)) ??
        easy.find((c) => fits(c, 0));
      enforce(opener, `schedule: no category at entry <= ${OPENER_MAX} for puzzle ${p}'s opener`);
      add(opener.id);
    }
    for (const level of levels) take(REST, level, PROMPTS_PER_DAY);
    for (const level of levels) take(undefined, level, PROMPTS_PER_DAY); // rest ran short (a tiny pool): any lane, rules kept
    take(undefined, 0, PROMPTS_PER_DAY); // a small pool can't honour the rules every day; fill the rest anyway
    enforce(day.length >= PROMPTS_PER_DAY, `schedule: could not fill puzzle ${p}`);
    const picked = day.slice(0, PROMPTS_PER_DAY); // more pins than prompts never happens: parseThemes caps a row, themesOn the day
    if (entry) picked.sort((a, b) => entryOf(a) - entryOf(b)); // broad to deep (stable: ties keep pick order)
    out.set(p, picked);
    for (const id of picked) asked(id, p);
  }
  return out;
}
