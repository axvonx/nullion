import { enforce } from '#src/core/enforce';
import { MAX_DEPTH, PROMPTS_PER_DAY } from '#src/core/layers';
import { TIERS, byTier, isTierId, type TierId } from '#src/core/tiers';
import { InvalidRecord, type Codec, type RecordFault, type Store, type Unreadable } from '#src/storage';
import type { Game } from './game';
import { recordRounds, roundsProblem, type RoundRecord } from './round-record';

/**
 * Lifetime stats. One compact record per finished daily game, kept apart from the daily save (which prunes old days).
 * Aggregates are recomputed from the records, never stored, so a replay can never double-count.
 */
export interface DayResult {
  /** Final depth in frames. */
  d: number;
  /** The tier of each round's answer, or null for a missed round. */
  t: (TierId | null)[];
  /** Each round's prompt, answer and rejected guesses (2026-12-25; absent on older records). */
  r?: RoundRecord[];
}

interface StatsFile {
  v: 1;
  days: Record<string, DayResult>;
}

export interface Stats {
  played: number;
  /** Consecutive puzzle numbers ending at today or yesterday; 0 once a day has been skipped. */
  streak: number;
  bestStreak: number;
  avgDepth: number;
  bestDepth: number;
  /** Every accepted answer, by tier. */
  tiers: Record<TierId, number>;
}

export type StatsOutcome =
  /** Storage is unavailable (an expected condition): show no stats section. */
  | { kind: 'none' }
  /** `reset` is set when an unreadable record was discarded; the caller must tell the player. */
  | { kind: 'ok'; stats: Stats; reset?: string };

/** The stats file. Anything else is unreadable (InvalidRecord: quarantined by the store, reported by the caller). */
export const STATS_CODEC: Codec<StatsFile> = {
  decode(j) {
    const bad = (code: RecordFault, why: string): never => {
      throw new InvalidRecord(code, why);
    };
    if (typeof j !== 'object' || j === null) return bad('shape', 'not an object');
    const f = j as { v?: unknown; days?: unknown };
    if (f.v !== 1) return bad('version', `unknown version ${String(f.v)}`);
    if (typeof f.days !== 'object' || f.days === null || Array.isArray(f.days)) return bad('shape', 'days missing');
    for (const [k, v] of Object.entries(f.days)) {
      if (!/^\d+$/.test(k)) return bad('shape', `bad puzzle number ${k}`);
      const r = v as Partial<DayResult> | null;
      if (!r || typeof r.d !== 'number' || !Number.isInteger(r.d) || r.d < 0 || r.d > MAX_DEPTH) return bad('value', `#${k}: bad depth`);
      if (!Array.isArray(r.t) || r.t.length !== PROMPTS_PER_DAY) return bad('shape', `#${k}: wrong number of rounds`);
      let sum = 0;
      for (const t of r.t) {
        if (t === null) continue;
        if (!isTierId(t)) return bad('value', `#${k}: unknown tier`);
        sum += TIERS[t as TierId].frames;
      }
      if (sum !== r.d) return bad('contradiction', `#${k}: depth does not match tiers`);
      if (r.r !== undefined) {
        const why = roundsProblem(r.r);
        if (why) return bad('shape', `#${k}: ${why}`);
        if (r.r.length !== r.t.length || r.r.some((x, i) => (x.t ?? null) !== r.t![i])) return bad('contradiction', `#${k}: rounds do not match tiers`);
      }
    }
    return j as StatsFile;
  },
};

const statsRecord = (store: Store) => store.record('stats', STATS_CODEC, { callerReports: true });

/** Pure: aggregates from the per-day records. `today` is the puzzle number the streak is measured against. */
export function computeStats(days: Record<string, DayResult>, today: number): Stats {
  const nums = Object.keys(days)
    .map(Number)
    .sort((a, b) => a - b);
  const tiers = byTier(() => 0);
  let sum = 0;
  let best = 0;
  for (const n of nums) {
    const r = days[n]!;
    sum += r.d;
    best = Math.max(best, r.d);
    for (const t of r.t) if (t) tiers[t]++;
  }
  let bestStreak = 0;
  let run = 0;
  let prev = -Infinity;
  for (const n of nums) {
    run = n === prev + 1 ? run + 1 : 1;
    bestStreak = Math.max(bestStreak, run);
    prev = n;
  }
  // `run` is now the run ending at the latest day; it is the current streak only if that day is today or yesterday.
  const streak = nums.length > 0 && prev >= today - 1 ? run : 0;
  return {
    played: nums.length,
    streak,
    bestStreak,
    avgDepth: nums.length ? Math.round(sum / nums.length) : 0,
    bestDepth: best,
    tiers,
  };
}

/**
 * Called when a real daily game is done: write its record once (keyed by puzzle number, so a reload or replay is a
 * no-op), then return the lifetime stats. An unreadable file is quarantined and reported via `reset`.
 */
export function finishDaily(store: Store, game: Game): StatsOutcome {
  enforce(game.rules.persistsDaily, 'finishDaily on a non-daily game');
  enforce(game.phase.kind === 'done', `finishDaily while ${game.phase.kind}`);
  const rec = statsRecord(store);
  const got = rec.read();
  const file: StatsFile = got.kind === 'ok' ? got.value : { v: 1, days: {} };
  const id = String(game.puzzle);
  if (!file.days[id]) {
    file.days[id] = { d: game.depth, t: game.rounds.map((r) => r.locked?.entry.tier ?? null), r: recordRounds(game.rounds) };
    // Unavailable storage: no stats section (an expected condition). Full: this session still shows what it has.
    if (rec.write(file) === 'unavailable') return { kind: 'none' };
  }
  return { kind: 'ok', stats: computeStats(file.days, game.puzzle), ...(got.kind === 'invalid' ? { reset: got.reason } : {}) };
}

export type StatsRead =
  /** Storage is unavailable or holds no record yet (expected conditions). */
  | { kind: 'none' }
  | { kind: 'ok'; days: Record<string, DayResult>; stats: Stats }
  /** The stored record was unreadable (now quarantined); the caller reports it. */
  | Unreadable;

/** Read the per-day records and their aggregates without writing anything (the player menu's view). */
export function readStats(store: Store, today: number): StatsRead {
  const r = statsRecord(store).read();
  return r.kind === 'ok' ? { kind: 'ok', days: r.value.days, stats: computeStats(r.value.days, today) } : r;
}
