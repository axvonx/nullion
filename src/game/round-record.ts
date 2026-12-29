import { isTierId, type TierId } from '#src/core/tiers';
import type { Round } from './game';

/**
 * One round of a finished day or Endless run, kept for good (owner, 2026-12-25): the live saves drop their answers
 * once the day or run is over, and achievements or old end cards can only look back at what was kept. The names are
 * as they stood when played, so a renamed or retired answer still reads right.
 *
 * Records written before this have no rounds: whatever reads them must take "not known" as an answer.
 */
export interface RoundRecord {
  /** The prompt's question id. */
  q: string;
  /** The accepted answer's name and the tier it scored; both absent when the round was missed. */
  n?: string;
  t?: TierId;
  /** The rejected guesses as typed, in order; absent when there were none. */
  x?: string[];
}

export const recordRounds = (rounds: readonly Round[]): RoundRecord[] =>
  rounds.map((r) => ({
    q: r.question.id,
    ...(r.locked ? { n: r.locked.entry.name, t: r.locked.entry.tier } : {}),
    ...(r.rejected.length ? { x: [...r.rejected] } : {}),
  }));

/** Why stored rounds are unreadable, or null when they are fine. */
export function roundsProblem(j: unknown): string | null {
  if (!Array.isArray(j)) return 'rounds are not a list';
  for (const r of j as (Partial<Record<keyof RoundRecord, unknown>> | null)[]) {
    if (typeof r !== 'object' || r === null || typeof r.q !== 'string' || !r.q) return 'a round without a prompt';
    if ((r.n === undefined) !== (r.t === undefined)) return 'a round with half an answer';
    if (r.n !== undefined && (typeof r.n !== 'string' || !isTierId(r.t))) return 'a round with a bad answer';
    if (r.x !== undefined && !(Array.isArray(r.x) && r.x.every((g) => typeof g === 'string'))) return 'a round with bad guesses';
  }
  return null;
}
