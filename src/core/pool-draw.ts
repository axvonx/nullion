import type { Question } from './answers';
import { enforce } from './enforce';

/**
 * How a pooled run (Endless) draws its next prompt from the whole bank (owner, 2026-12-06: a uniform draw "takes a
 * little from everything, deep and shallow too", so a run was won by memorising trivia, not by knowing a field).
 *
 * Two dials, both keyed by depth:
 * - **Home domain.** Each stretch of the stack has a domain that is its topic: the surface asks everyday computing,
 *   the language runtimes ask languages and tools, the OS asks OS internals, everything under the drivers asks
 *   hardware and security. A prompt comes from the home domain `homeShare` of the time; otherwise from one of the
 *   other domains, picked evenly by domain (not by category, so the biggest domain does not crowd out the rest).
 * - **Entry level** (bank/entry.md, 1 anyone to 5 deep internals). Each stretch has a ceiling, never drawn above,
 *   and a target the draw leans toward (weight halves per level away from it), so difficulty climbs with depth.
 *
 * A category seen in the last `cooldown` prompts is not drawn while a fresh one is eligible.
 */
export interface PoolRules {
  /** Ascending by `from`: the stretch at a depth is the last one whose `from` it has reached. */
  readonly stretches: readonly PoolStretch[];
  /** The chance a prompt comes from its stretch's home domain (when it has an eligible fresh category). */
  readonly homeShare: number;
}

export interface PoolStretch {
  readonly from: number;
  /** The domain this stretch is about, or null: every domain alike. */
  readonly home: string | null;
  /** Highest entry level drawn here. */
  readonly maxEntry: number;
  /** The entry level the draw leans toward. */
  readonly targetEntry: number;
}

export function stretchAt(rules: PoolRules, depth: number): PoolStretch {
  enforce(rules.stretches.length > 0 && rules.stretches[0]!.from === 0, 'pool rules: the first stretch must start at 0');
  let s = rules.stretches[0]!;
  for (const x of rules.stretches) if (depth >= x.from) s = x;
  return s;
}

/** The fields a pooled draw reads; a question without them cannot be in a pool (Game checks at construction). */
export function poolFields(q: Question): { domain: string; entry: number } {
  enforce(q.domain !== undefined && q.entry !== undefined, `pooled prompt ${q.id} has no domain or entry level`);
  return { domain: q.domain, entry: q.entry };
}

/**
 * The next prompt of a pooled run at `depth`. `recent` is the cooldown list, oldest first. `rand` is this draw's
 * own random stream (the caller seeds it per round, so a restored run draws on without replaying earlier draws).
 *
 * When no category is at or under the ceiling (a small test pool), the ceiling rises to the lowest entry level the
 * pool has: the draw is defined for every non-empty pool.
 */
export function drawPooled(
  pool: readonly Question[],
  rules: PoolRules,
  depth: number,
  recent: readonly string[],
  rand: () => number,
): Question {
  enforce(pool.length > 0, 'drawPooled: empty pool');
  const stretch = stretchAt(rules, depth);
  const lowest = Math.min(...pool.map((q) => poolFields(q).entry));
  const ceiling = Math.max(stretch.maxEntry, lowest);
  const eligible = pool.filter((q) => poolFields(q).entry <= ceiling);
  const seen = new Set(recent);
  const fresh = eligible.filter((q) => !seen.has(q.id));
  if (fresh.length === 0) {
    // Every eligible category is cooling down: the one seen longest ago (recent is oldest first).
    const rank = (q: Question) => recent.indexOf(q.id);
    return eligible.reduce((a, b) => (rank(b) < rank(a) ? b : a));
  }

  const home = stretch.home === null ? [] : fresh.filter((q) => poolFields(q).domain === stretch.home);
  const away = fresh.filter((q) => !home.includes(q));
  let candidates: Question[];
  if (home.length > 0 && (away.length === 0 || rand() < rules.homeShare)) candidates = home;
  else {
    const domains = [...new Set(away.map((q) => poolFields(q).domain))].sort();
    const d = domains[Math.floor(rand() * domains.length)]!;
    candidates = away.filter((q) => poolFields(q).domain === d);
  }

  const weights = candidates.map((q) => 2 ** -Math.abs(poolFields(q).entry - stretch.targetEntry));
  let r = rand() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < candidates.length; i++) {
    r -= weights[i]!;
    if (r < 0) return candidates[i]!;
  }
  return candidates[candidates.length - 1]!; // r landed on the total itself (float rounding)
}
