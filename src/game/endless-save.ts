import { enforce } from '#src/core/enforce';
import type { StackMode } from '#src/core/layers';
import { rulesFor } from '#src/core/modes';
import { TIER_IDS, isTierId, type TierId } from '#src/core/tiers';
import { ANY, InvalidRecord, type Codec, type Store } from '#src/storage';
import { InvalidSaveError, type Game } from './game';
import { recordRounds, roundsProblem, type RoundRecord } from './round-record';

/**
 * The Endless run save and personal best. One run at a time: `nullion.endless.run` holds the run in progress (its
 * mode, prompt seed, rounds and phase, as `Game.snapshot`), so a reload, a closed tab or a new day resumes it with
 * the same wall-clock deadlines as the daily game. A finished run is removed and its depth kept as the best when it
 * beats it (`nullion.endless.best`), and every finished run adds one compact record to the run log
 * (`nullion.endless.runs`), which is what achievements and a profile can count later: history cannot be rebuilt
 * from a best. A run ended early from the menu is recorded like any other, marked aborted, unless nothing was
 * answered, which leaves no record. Storage trouble means no persistence, never an error; a save that is present but unusable is
 * quarantined and reported (src/storage.ts), like the daily save.
 */

/** One finished Endless run, as played (frames per answer change with depth, so depth is stored, never recomputed). */
export interface RunResult {
  /** When it ended (wall-clock ms). */
  at: number;
  /** The run's seed. */
  s: number;
  /** Final depth in frames. */
  d: number;
  /** Answers per tier; a tier with none is absent. */
  t: Partial<Record<TierId, number>>;
  /** Rounds that ended without an answer. */
  m: number;
  /** Hearts left when it ended. */
  h: number;
  /** Ended early from the menu (2026-12-07; absent on older records and on runs that ran out of hearts). */
  a?: true;
  /** Fast-travelled into the Void during the run (2026-12-16; absent otherwise and on older records). */
  j?: true;
  /** Each round's prompt, answer and rejected guesses, in order (2026-12-25; absent on older records). */
  r?: RoundRecord[];
}

interface RunsFile {
  v: 1;
  runs: RunResult[];
}

const count = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x) && x >= 0;

/** The run log. Anything else is unreadable. */
const RUNS_CODEC: Codec<RunsFile> = {
  decode(j) {
    const bad = (why: string): never => {
      throw new InvalidRecord(`the stored Endless run log was not readable: ${why}`);
    };
    if (typeof j !== 'object' || j === null) return bad('not an object');
    const f = j as { v?: unknown; runs?: unknown };
    if (f.v !== 1 || !Array.isArray(f.runs)) return bad('not a version-1 log');
    for (const r of f.runs as (Partial<RunResult> | null)[]) {
      if (!r || typeof r.at !== 'number' || !Number.isInteger(r.s) || !count(r.d) || !count(r.m) || !count(r.h)) return bad('a bad run');
      if (typeof r.t !== 'object' || r.t === null || Array.isArray(r.t)) return bad('a bad run');
      if ('a' in r && r.a !== true) return bad('a bad run');
      if ('j' in r && r.j !== true) return bad('a bad run');
      for (const [k, n] of Object.entries(r.t)) if (!isTierId(k) || !count(n) || n === 0) return bad('a bad run');
      if (r.r !== undefined) {
        const why = roundsProblem(r.r);
        if (why) return bad(why);
        const tally = tallyOf(r.r.map((x) => x.t));
        if (tally.m !== r.m || TIER_IDS.some((id) => tally.t[id] !== r.t![id])) return bad('its rounds do not match its answers');
      }
    }
    return j as RunsFile;
  },
};

/** Answers per tier (a tier with none is absent) and rounds without one. */
function tallyOf(tiers: readonly (TierId | undefined)[]): Pick<RunResult, 't' | 'm'> {
  const t: RunResult['t'] = {};
  let m = 0;
  for (const id of tiers) {
    if (id) t[id] = (t[id] ?? 0) + 1;
    else m++;
  }
  return { t, m };
}

function resultOf(game: Game, now: number): RunResult {
  const { t, m } = tallyOf(game.rounds.map((r) => r.locked?.entry.tier));
  return { at: now, s: game.seed, d: game.depth, t, m, h: game.hearts, ...(game.aborted ? { a: true as const } : {}), ...(game.jumped ? { j: true as const } : {}), r: recordRounds(game.rounds) };
}

/**
 * Add a finished run to the log, once: a second call for the same run (same seed, depth and rounds as the newest
 * record) adds nothing. An unreadable log is quarantined by the read and reported by the app's notice; this run
 * starts a fresh log.
 */
function logRun(store: Store, game: Game, now: number): void {
  const rec = store.record('endless.runs', RUNS_CODEC);
  const got = rec.read();
  const file: RunsFile = got.kind === 'ok' ? got.value : { v: 1, runs: [] };
  const r = resultOf(game, now);
  const last = file.runs[file.runs.length - 1];
  if (last && last.s === r.s && last.d === r.d && last.m === r.m && JSON.stringify(last.t) === JSON.stringify(r.t)) return;
  file.runs.push(r);
  rec.write(file);
}

export type RunsLoad = { kind: 'none' } | { kind: 'runs'; runs: RunResult[] } | { kind: 'invalid'; reason: string };

/** The log of finished runs, oldest first. One that is stored but malformed is quarantined and reported. */
export function loadRuns(store: Store): RunsLoad {
  const r = store.record('endless.runs', RUNS_CODEC, { callerReports: true }).read();
  return r.kind === 'ok' ? { kind: 'runs', runs: r.value.runs } : r;
}

export interface EndlessBest {
  depth: number;
  /** Answers in that run. */
  rounds: number;
  /** When it ended (wall-clock ms). */
  at: number;
}

/** Only a real Endless run persists: the mode keeps runs, and no debug setting is changing the rules. */
export function canPersistRun(o: { mode: StackMode; unlimited: boolean; timer: boolean; scroll: boolean; outside: boolean }): boolean {
  return rulesFor(o.mode).persistsRun && !o.unlimited && o.timer && !o.scroll && !o.outside;
}

/** The saved run is read by restoring it into the game: Game.restore is its validator. */
function restoring(game: Game): Codec<true> {
  return {
    decode(json) {
      try {
        game.restore(json);
      } catch (e) {
        if (e instanceof InvalidSaveError) throw new InvalidRecord(e.message);
        throw e; // a real bug in restore(), not a bad save
      }
      return true;
    },
    encode: () => game.snapshot(),
  };
}

/** Just the seed, to build the run's Game before loadRun; a save without a usable one reads as no seed (loadRun
 *  then reports the save). */
const SEED: Codec<number | null> = {
  decode: (j) => {
    const seed = (j as { seed?: unknown } | null)?.seed;
    return typeof seed === 'number' && Number.isInteger(seed) ? seed : null;
  },
};

/** The seed of the saved run, so the caller can build its `Game` with it before `loadRun`; null when there is none. */
export function savedRunSeed(store: Store): number | null {
  const r = store.record('endless.run', SEED).read();
  return r.kind === 'ok' ? r.value : null;
}

/** What has to be there before a saved run can be restored: the prompts it has asked, and how deep it got (which room it stands in). */
export interface RunPlan {
  asked: readonly string[];
  depth: number;
}

/** Null for a save that says too little: loadRun then reports it. */
const PLAN: Codec<RunPlan | null> = {
  decode: (j) => {
    const { framesFor } = rulesFor('endless');
    const rounds = (j as { rounds?: unknown } | null)?.rounds;
    if (!Array.isArray(rounds)) return null;
    const asked: string[] = [];
    let depth = 0;
    for (const r of rounds as ({ q?: unknown; locked?: { tier?: unknown } } | null)[]) {
      if (typeof r?.q !== 'string') return null;
      asked.push(r.q);
      const tier = r.locked?.tier;
      if (typeof tier === 'string' && isTierId(tier)) depth += framesFor(tier, depth);
    }
    return { asked, depth };
  },
};

export function savedRunPlan(store: Store): RunPlan | null {
  const r = store.record('endless.run', PLAN).read();
  return r.kind === 'ok' ? r.value : null;
}

export type RunLoad = { kind: 'none' } | { kind: 'resumed' } | { kind: 'invalid'; reason: string };

/** Restore the saved run into `game` (not started, built with `savedRunSeed`). */
export function loadRun(store: Store, game: Game): RunLoad {
  const r = store.record('endless.run', restoring(game), { callerReports: true }).read();
  return r.kind === 'ok' ? { kind: 'resumed' } : r;
}

/**
 * Write the run in progress. When it has ended, drop it, add it to the run log and keep its depth if it is the best;
 * returns the new best then (so the end card can say so), otherwise null. A full or blocked store means no
 * persistence: the run still plays.
 */
export function saveRun(store: Store, game: Game, now: number): EndlessBest | null {
  enforce(game.rules.persistsRun, `saveRun on a ${game.mode} game`);
  if (game.phase.kind === 'ready') return null;
  const run = store.record('endless.run', restoring(game));
  if (game.phase.kind !== 'done') {
    run.write(true);
    return null;
  }
  run.remove();
  // An aborted run with nothing answered leaves no trace (owner, 2026-12-07): no log record, no best.
  if (game.aborted && game.answered === 0) return null;
  logRun(store, game, now);
  const prev = store.record('endless.best', BEST_CODEC).read(); // unreadable: the app's notice says so
  if (prev.kind === 'ok' && prev.value.depth >= game.depth) return null;
  const best: EndlessBest = { depth: game.depth, rounds: game.answered, at: now };
  return store.record('endless.best', BEST_CODEC).write(best) === 'ok' ? best : null;
}

/** Is there a run to resume? */
export function hasRun(store: Store): boolean {
  return store.record('endless.run', ANY).read().kind === 'ok';
}

export function clearRun(store: Store): void {
  store.record('endless.run', ANY).remove();
}

export type BestLoad = { kind: 'none' } | { kind: 'best'; best: EndlessBest } | { kind: 'invalid'; reason: string };

const BEST_CODEC: Codec<EndlessBest> = {
  decode(j) {
    const b = j as Partial<EndlessBest> | null;
    if (b && typeof b.depth === 'number' && typeof b.rounds === 'number' && typeof b.at === 'number')
      return { depth: b.depth, rounds: b.rounds, at: b.at };
    throw new InvalidRecord(`the stored Endless best was not a record: ${JSON.stringify(j).slice(0, 80)}`);
  },
};

/** The personal best. One that is stored but malformed is quarantined and reported: by the caller, or (when
 *  `callerReports` is false) by the app's notice. */
export function loadBest(store: Store, callerReports = true): BestLoad {
  const r = store.record('endless.best', BEST_CODEC, { callerReports }).read();
  return r.kind === 'ok' ? { kind: 'best', best: r.value } : r;
}

/** A fresh run's prompt seed. */
export function newRunSeed(): number {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0]!;
}
