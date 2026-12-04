import { enforce } from '../core/enforce';
import { TIER_IDS, type TierId } from '../core/tiers';
import type { SaveStorage } from './daily-save';
import type { RunResult } from './endless-save';
import type { DayResult } from './stats';
import { storageKey } from '../keys';

/**
 * Achievements are computed from the records the game already keeps, never stored as events (USER-PROFILE-PLAN.md
 * §3): existing players get credit on day one, and the count can never drift from their history. The only new saved
 * state is which earned achievements the player has opened in the menu (`loadOpened` / `saveOpened`).
 *
 * Rarity reuses the answer tier ladder: an achievement's tier is how rare it is. Until play data exists every tier is
 * a designed estimate (`estimate`). Works on my machine sits off the ladder, as it does for answers: it marks joke
 * and booby-prize achievements (owner, 2026-12-03). A hidden achievement shows as a faceless plate at its tier's true
 * height, so its rarity shows and its identity doesn't (owner, 2026-12-03).
 *
 * The definitions carry no words: names and descriptions live with whoever supplies the list (for now placeholders,
 * debug-only: src/debug/achievement-placeholders.ts).
 */

export type AchievementGroup = 'descent' | 'answers' | 'showing-up' | 'endless' | 'field-manual' | 'secret';
export const ACHIEVEMENT_GROUPS: readonly AchievementGroup[] = ['descent', 'answers', 'showing-up', 'endless', 'field-manual', 'secret'];

/** Everything an achievement can be computed from. */
export interface AchievementRecords {
  /** The daily record, by puzzle number. */
  days: Record<string, DayResult>;
  /** Finished Endless runs, oldest first. */
  runs: readonly RunResult[];
  /** Field Manual entries logged. */
  manualFound: number;
}

/** Progress towards a goal, and when the goal was first met, if the records can say. */
export interface Progress {
  value: number;
  /** Puzzle number of the day it was earned (daily records), when known. */
  day?: number;
  /** Wall-clock ms it was earned (Endless runs), when known. */
  at?: number;
}

export interface AchievementDef {
  id: string;
  group: AchievementGroup;
  tier: TierId;
  /** The tier is a designed estimate until play data exists. */
  estimate: boolean;
  hidden?: boolean;
  goal: number;
  progress(r: AchievementRecords): Progress;
}

export interface AchievementState {
  def: AchievementDef;
  /** Capped at the goal. */
  progress: number;
  earned: boolean;
  /** Earned and not yet opened in the menu. */
  unread: boolean;
  day?: number;
  at?: number;
}

/** Every definition's state, in definition order. Ids must be unique. */
export function computeAchievements(defs: readonly AchievementDef[], records: AchievementRecords, opened: ReadonlySet<string>): AchievementState[] {
  const ids = new Set<string>();
  return defs.map((def) => {
    enforce(!ids.has(def.id), `achievements: duplicate id ${def.id}`);
    ids.add(def.id);
    enforce(Number.isInteger(def.goal) && def.goal > 0, `achievements: ${def.id} has goal ${def.goal}`);
    const p = def.progress(records);
    enforce(Number.isFinite(p.value) && p.value >= 0, `achievements: ${def.id} progress ${p.value}`);
    const earned = p.value >= def.goal;
    return {
      def,
      progress: Math.min(p.value, def.goal),
      earned,
      unread: earned && !opened.has(def.id),
      ...(earned && p.day !== undefined ? { day: p.day } : {}),
      ...(earned && p.at !== undefined ? { at: p.at } : {}),
    };
  });
}

// --- progress helpers: each walks the records in order, so it can say when the goal was first met

/** Days in puzzle order. */
export function daysInOrder(days: Record<string, DayResult>): [number, DayResult][] {
  return Object.entries(days)
    .map(([k, d]) => [Number(k), d] as [number, DayResult])
    .sort((a, b) => a[0] - b[0]);
}

/** 1 once some day meets `test`; `day` is the first such day. */
export function anyDay(r: AchievementRecords, test: (d: DayResult) => boolean): Progress {
  for (const [n, d] of daysInOrder(r.days)) if (test(d)) return { value: 1, day: n };
  return { value: 0 };
}

/** A running count over days (`per` adds each day's share); `day` is when it first reached `goal`. */
export function countOverDays(r: AchievementRecords, goal: number, per: (d: DayResult) => number): Progress {
  let total = 0;
  let day: number | undefined;
  for (const [n, d] of daysInOrder(r.days)) {
    total += per(d);
    if (day === undefined && total >= goal) day = n;
  }
  return day === undefined ? { value: total } : { value: total, day };
}

/** The longest run of consecutive puzzle numbers played; `day` is when it first reached `goal`. */
export function bestStreak(r: AchievementRecords, goal: number): Progress {
  let best = 0;
  let cur = 0;
  let prev: number | undefined;
  let day: number | undefined;
  for (const [n] of daysInOrder(r.days)) {
    cur = prev !== undefined && n === prev + 1 ? cur + 1 : 1;
    prev = n;
    best = Math.max(best, cur);
    if (day === undefined && cur >= goal) day = n;
  }
  return day === undefined ? { value: best } : { value: best, day };
}

/** A running count over Endless runs; `at` is when it first reached `goal`. */
export function countOverRuns(r: AchievementRecords, goal: number, per: (run: RunResult) => number): Progress {
  let total = 0;
  let at: number | undefined;
  for (const run of r.runs) {
    total += per(run);
    if (at === undefined && total >= goal) at = run.at;
  }
  return at === undefined ? { value: total } : { value: total, at };
}

/** Answers of `tier` in a day. */
export const dayTier = (d: DayResult, tier: TierId) => d.t.filter((t) => t === tier).length;

// --- which earned achievements have been opened (the one piece of saved state)

const OPENED_KEY = storageKey('achievements.opened');

export type OpenedLoad = { kind: 'none' } | { kind: 'ok'; opened: Set<string> } | { kind: 'invalid'; reason: string };

/**
 * The ids the player has opened. Missing storage (an expected condition) reads as none opened; a stored value
 * that isn't a list of ids is removed and reported, like a bad save.
 */
export function loadOpened(storage: SaveStorage | null): OpenedLoad {
  if (!storage) return { kind: 'none' };
  let raw: string | null;
  try {
    raw = storage.getItem(OPENED_KEY);
  } catch {
    return { kind: 'none' };
  }
  if (raw === null) return { kind: 'ok', opened: new Set() };
  let j: unknown;
  try {
    j = JSON.parse(raw);
  } catch {
    j = undefined;
  }
  if (Array.isArray(j) && j.every((x) => typeof x === 'string')) return { kind: 'ok', opened: new Set(j as string[]) };
  try {
    storage.removeItem(OPENED_KEY);
  } catch {
    /* unavailable storage */
  }
  return { kind: 'invalid', reason: `the stored list of opened achievements was not readable: ${raw.slice(0, 80)}` };
}

/** Save the opened ids. Returns false when storage is unavailable (an expected condition). */
export function saveOpened(storage: SaveStorage | null, opened: ReadonlySet<string>): boolean {
  if (!storage) return false;
  try {
    storage.setItem(OPENED_KEY, JSON.stringify([...opened].sort()));
    return true;
  } catch {
    return false;
  }
}

/** Earned achievements per tier, and how many each tier has in all (the menu's rarity tally). */
export function tierTally(states: readonly AchievementState[]): Record<TierId, { earned: number; total: number }> {
  const out = Object.fromEntries(TIER_IDS.map((t) => [t, { earned: 0, total: 0 }])) as Record<TierId, { earned: number; total: number }>;
  for (const s of states) {
    out[s.def.tier].total++;
    if (s.earned) out[s.def.tier].earned++;
  }
  return out;
}
