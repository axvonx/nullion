import { PROMPTS_PER_DAY } from '#src/core/layers';
import { TIERS, type TierId } from '#src/core/tiers';
import { computeStats, type DayResult } from '#src/game/stats';
import type { Consumable, CosmeticItem, PlayerProfile, Tape } from '#src/ui/player/player-menu';
import type { RunResult } from '#src/game/endless-save';
import { placeholderViews } from './achievement-placeholders';
import type { HatId } from '#src/ui/player/player-icon';
import { DEFAULT_BRACKET } from '#src/ui/player/player-icon';
import { rng } from '#src/math/hash';
import { YELLOW } from '#src/palette';

/**
 * Made-up profile content for the debug player menu. Cosmetics, consumables and tapes have no real system yet, so
 * every source shows these; achievements are computed from the sample records here (and from the real ones on
 * "real"); `sampleDaily` stands in for the stats record when the menu's switch is on
 * "sample". Deterministic per puzzle number, so screenshots are stable.
 */

const WEIGHTS: [TierId, number][] = [
  ['off-by-one', 30],
  ['womm', 8],
  ['npe', 24],
  ['leak', 18],
  ['race', 11],
  ['heisenbug', 6],
  ['bitflip', 3],
];

function roll(r: () => number): TierId | null {
  if (r() < 0.06) return null;
  let x = r() * WEIGHTS.reduce((s, [, w]) => s + w, 0);
  for (const [t, w] of WEIGHTS) if ((x -= w) < 0) return t;
  return 'off-by-one';
}

const dayOf = (t: (TierId | null)[]): DayResult => ({ d: t.reduce((s, x) => s + (x ? TIERS[x].frames : 0), 0), t });

/** Records for about 29 of the last 34 days, one of them perfect, today not yet finished. */
export function sampleDays(today: number): Record<string, DayResult> {
  const r = rng(today * 7919);
  const days: Record<string, DayResult> = {};
  for (let n = today - 34; n < today; n++) {
    if (n === today - 9 || n === today - 20 || n === today - 21 || n === today - 30 || n === today - 31) continue;
    days[String(n)] = n === today - 12 ? dayOf(Array(PROMPTS_PER_DAY).fill('bitflip')) : dayOf(Array.from({ length: PROMPTS_PER_DAY }, () => roll(r)));
  }
  return days;
}

/** Sample achievements opened this session (sample data is never saved). */
const sampleOpened = new Set<string>();
export function openSampleAchievements(ids: string[]) {
  for (const id of ids) sampleOpened.add(id);
}

/** Sample Endless runs, from the sample tapes. */
function sampleRuns(today: number): RunResult[] {
  return sampleTapes(today)
    .slice()
    .reverse()
    .map((tp, i) => {
      const t: RunResult['t'] = {};
      for (const r of tp.rounds) if (r.tier) t[r.tier] = (t[r.tier] ?? 0) + 1;
      return { at: Date.UTC(2026, 10, 15 + i * 4), s: tp.n, d: tp.depth, t, m: tp.rounds.filter((r) => !r.tier).length, h: tp.outcome === 'panic' ? 0 : 2 };
    });
}

const HAT_ITEMS: CosmeticItem<HatId | null>[] = [
  { id: 'none', name: 'none', value: null, status: 'owned' },
  { id: 'santa', name: 'Santa', value: 'santa', status: 'limited', note: 'Free for everyone until Dec 31' },
  { id: 'party', name: 'Party', value: 'party', status: 'kept', note: 'Kept: you found the easter egg' },
  { id: 'locked-hat', name: 'locked', value: null, status: 'locked' },
];

const BRACKET_ITEMS: CosmeticItem<string>[] = [
  { id: 'amber', name: 'Amber', value: DEFAULT_BRACKET, status: 'owned' },
  { id: 'phosphor', name: 'Phosphor', value: '#4cd97b', status: 'owned', note: 'From Hypervisor' },
  { id: 'bitflip', name: 'Bit Flip', value: YELLOW, status: 'owned', note: 'From Cosmic ray' },
  { id: 'locked-bracket', name: 'locked', value: '#3e384b', status: 'locked' },
];

const CONSUMABLES: Consumable[] = [
  { id: 'revive', name: 'Revive', count: 2, desc: 'Carry on after a kernel panic' },
  { id: 'heart', name: 'Extra heart', count: 1, desc: 'Start a run with 4 hearts' },
  { id: 'fast-dive', name: 'Fast-dive', count: 'unlocked', desc: 'Straight down to the Landauer limit' },
];

function sampleTapes(today: number): Tape[] {
  const r = rng(today * 104729);
  const make = (n: number, target: number, outcome: Tape['outcome'], date: string): Tape => {
    const rounds: Tape['rounds'] = [];
    let depth = 0;
    let misses = 0;
    while (depth < target) {
      const t = roll(r);
      if (!t) {
        rounds.push({ tier: null, pushed: 0 });
        misses++;
        continue;
      }
      const pushed = Math.max(TIERS[t].frames, Math.round(TIERS[t].frames * (38 / (1 + depth / 400))));
      depth += pushed;
      rounds.push({ tier: t, pushed });
    }
    if (outcome === 'panic') while (misses++ < 3) rounds.push({ tier: null, pushed: 0 });
    return { n, depth: Math.min(depth, 2500), outcome, date, rounds };
  };
  return [make(4, 2500, 'landauer', '2026-11-28'), make(3, 1410, 'panic', '2026-11-24'), make(2, 702, 'panic', '2026-11-19'), make(1, 388, 'panic', '2026-11-15')];
}

/** Everything but the daily record and Endless best, which the caller fills from storage or `sampleDays`. */
export function sampleExtras(today: number): Pick<PlayerProfile, 'hats' | 'brackets' | 'consumables' | 'tapes'> {
  return {
    hats: HAT_ITEMS,
    brackets: BRACKET_ITEMS,
    consumables: CONSUMABLES,
    tapes: sampleTapes(today),
  };
}

/** `opened`: which sample achievements count as opened (the session's own set by default). */
export function sampleProfile(today: number, opened: ReadonlySet<string> = sampleOpened): PlayerProfile {
  const days = sampleDays(today);
  return {
    today,
    daily: { kind: 'ok', days, stats: computeStats(days, today) },
    endlessBest: { depth: 2500, rounds: 41, at: Date.UTC(2026, 10, 28) },
    achievements: placeholderViews({ days, runs: sampleRuns(today), catalogFound: 19 }, opened),
    ...sampleExtras(today),
  };
}
