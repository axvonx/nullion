import { enforce } from '../core/enforce';
import type { StackMode } from '../core/layers';
import { rulesFor } from '../core/modes';
import { TIER_IDS, type TierId } from '../core/tiers';
import { storageKey } from '../keys';
import { InvalidSaveError, type Game } from './game';
import type { SaveStorage } from './daily-save';

/**
 * The Endless run save and personal best. One run at a time: `nullion.endless.run` holds the run in progress (its
 * mode, prompt seed, rounds and phase, as `Game.snapshot`), so a reload, a closed tab or a new day resumes it with
 * the same wall-clock deadlines as the daily game. A finished run is removed and its depth kept as the best when it
 * beats it (`nullion.endless.best`), and every finished run adds one compact record to the run log
 * (`nullion.endless.runs`), which is what achievements and a profile can count later: history cannot be rebuilt
 * from a best. Storage trouble means no persistence, never an error; a save that is present but unusable is removed
 * and reported, like the daily save.
 */
const RUN_KEY = storageKey('endless.run');
const BEST_KEY = storageKey('endless.best');
const RUNS_KEY = storageKey('endless.runs');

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
}

interface RunsFile {
  v: 1;
  runs: RunResult[];
}

const count = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x) && x >= 0;

/** Null when `raw` is not a run log. */
function parseRuns(raw: string): RunsFile | null {
  let j: unknown;
  try {
    j = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof j !== 'object' || j === null) return null;
  const f = j as { v?: unknown; runs?: unknown };
  if (f.v !== 1 || !Array.isArray(f.runs)) return null;
  for (const r of f.runs as (Partial<RunResult> | null)[]) {
    if (!r || typeof r.at !== 'number' || !Number.isInteger(r.s) || !count(r.d) || !count(r.m) || !count(r.h)) return null;
    if (typeof r.t !== 'object' || r.t === null || Array.isArray(r.t)) return null;
    for (const [k, n] of Object.entries(r.t)) if (!(TIER_IDS as readonly string[]).includes(k) || !count(n) || n === 0) return null;
  }
  return j as RunsFile;
}

function resultOf(game: Game, now: number): RunResult {
  const t: Partial<Record<TierId, number>> = {};
  let m = 0;
  for (const r of game.rounds) {
    if (r.locked) t[r.locked.entry.tier] = (t[r.locked.entry.tier] ?? 0) + 1;
    else m++;
  }
  return { at: now, s: game.seed, d: game.depth, t, m, h: game.hearts };
}

/**
 * Add a finished run to the log, once: a second call for the same run (same seed, depth and rounds as the newest
 * record) adds nothing. An unreadable log is left alone here; `loadRuns` removes and reports it at the next start.
 */
function logRun(storage: SaveStorage, game: Game, now: number): void {
  const raw = storage.getItem(RUNS_KEY);
  const file = raw === null ? { v: 1 as const, runs: [] } : parseRuns(raw);
  if (!file) return;
  const r = resultOf(game, now);
  const last = file.runs[file.runs.length - 1];
  if (last && last.s === r.s && last.d === r.d && last.m === r.m && JSON.stringify(last.t) === JSON.stringify(r.t)) return;
  file.runs.push(r);
  storage.setItem(RUNS_KEY, JSON.stringify(file));
}

export type RunsLoad = { kind: 'none' } | { kind: 'runs'; runs: RunResult[] } | { kind: 'invalid'; reason: string };

/** The log of finished runs, oldest first. One that is stored but malformed is removed and reported, like a bad save. */
export function loadRuns(storage: SaveStorage | null): RunsLoad {
  if (!storage) return { kind: 'none' };
  let raw: string | null;
  try {
    raw = storage.getItem(RUNS_KEY);
  } catch {
    return { kind: 'none' };
  }
  if (raw === null) return { kind: 'none' };
  const file = parseRuns(raw);
  if (file) return { kind: 'runs', runs: file.runs };
  try {
    storage.removeItem(RUNS_KEY);
  } catch {
    /* unavailable storage */
  }
  return { kind: 'invalid', reason: `the stored Endless run log was not readable: ${raw.slice(0, 80)}` };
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

/** The seed of the saved run, so the caller can build its `Game` with it before `loadRun`; null when there is none. */
export function savedRunSeed(storage: SaveStorage | null): number | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(RUN_KEY);
    if (raw === null) return null;
    const seed = (JSON.parse(raw) as { seed?: unknown }).seed;
    return typeof seed === 'number' && Number.isInteger(seed) ? seed : null;
  } catch {
    return null; // unreadable here; loadRun reports it
  }
}

export type RunLoad = { kind: 'none' } | { kind: 'resumed' } | { kind: 'invalid'; reason: string };

/** Restore the saved run into `game` (not started, built with `savedRunSeed`). */
export function loadRun(storage: SaveStorage | null, game: Game): RunLoad {
  if (!storage) return { kind: 'none' };
  let raw: string | null;
  try {
    raw = storage.getItem(RUN_KEY);
  } catch {
    return { kind: 'none' };
  }
  if (raw === null) return { kind: 'none' };
  try {
    game.restore(JSON.parse(raw));
    return { kind: 'resumed' };
  } catch (e) {
    const reason = e instanceof InvalidSaveError ? e.message : e instanceof SyntaxError ? `not valid JSON (${e.message})` : null;
    if (reason === null) throw e; // a real bug in restore(), not a bad save
    clearRun(storage);
    return { kind: 'invalid', reason };
  }
}

/**
 * Write the run in progress. When it has ended, drop it, add it to the run log and keep its depth if it is the best;
 * returns the new best then (so the end card can say so), otherwise null.
 */
export function saveRun(storage: SaveStorage | null, game: Game, now: number): EndlessBest | null {
  if (!storage) return null;
  enforce(game.rules.persistsRun, `saveRun on a ${game.mode} game`);
  if (game.phase.kind === 'ready') return null;
  try {
    if (game.phase.kind !== 'done') {
      storage.setItem(RUN_KEY, JSON.stringify(game.snapshot()));
      return null;
    }
    storage.removeItem(RUN_KEY);
    logRun(storage, game, now);
    const prev = loadBest(storage);
    if (prev.kind === 'best' && prev.best.depth >= game.depth) return null;
    const best: EndlessBest = { depth: game.depth, rounds: game.rounds.filter((r) => r.locked).length, at: now };
    storage.setItem(BEST_KEY, JSON.stringify(best));
    return best;
  } catch {
    return null; // quota or blocked storage is an expected condition
  }
}

/** Is there a run to resume? */
export function hasRun(storage: SaveStorage | null): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(RUN_KEY) !== null;
  } catch {
    return false;
  }
}

export function clearRun(storage: SaveStorage | null): void {
  if (!storage) return;
  try {
    storage.removeItem(RUN_KEY);
  } catch {
    /* unavailable storage */
  }
}

export type BestLoad = { kind: 'none' } | { kind: 'best'; best: EndlessBest } | { kind: 'invalid'; reason: string };

/** The personal best. One that is stored but malformed is removed and reported, like a bad save. */
export function loadBest(storage: SaveStorage | null): BestLoad {
  if (!storage) return { kind: 'none' };
  let raw: string | null;
  try {
    raw = storage.getItem(BEST_KEY);
  } catch {
    return { kind: 'none' };
  }
  if (raw === null) return { kind: 'none' };
  let b: Partial<EndlessBest> | null = null;
  try {
    b = JSON.parse(raw) as Partial<EndlessBest>;
  } catch {
    /* reported below */
  }
  if (b && typeof b.depth === 'number' && typeof b.rounds === 'number' && typeof b.at === 'number')
    return { kind: 'best', best: { depth: b.depth, rounds: b.rounds, at: b.at } };
  try {
    storage.removeItem(BEST_KEY);
  } catch {
    /* unavailable storage */
  }
  return { kind: 'invalid', reason: `the stored Endless best was not a record: ${raw.slice(0, 80)}` };
}

/** A fresh run's prompt seed. */
export function newRunSeed(): number {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0]!;
}
