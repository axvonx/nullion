import { rng } from '../core/day';
import { PROMPTS_PER_DAY } from '../core/layers';
import { TIERS, type TierId } from '../core/tiers';
import { computeStats, type DayResult } from '../game/stats';
import type { Achievement, Consumable, CosmeticItem, PlayerProfile, Tape } from '../ui/player-menu';
import type { HatId } from '../ui/player-icon';
import { DEFAULT_BRACKET } from '../ui/player-icon';

/**
 * Made-up profile content for the debug player menu. Achievements, cosmetics, consumables and tapes have no real
 * system yet, so every source shows these; `sampleDaily` stands in for the stats record when the menu's switch is on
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

const ACHIEVEMENTS: Achievement[] = [
  { id: 'syscall', name: 'Syscall', desc: 'Cross into the Kernel in a daily', progress: 1, goal: 1, ink: '#ff5f56' },
  { id: 'hypervisor', name: 'Hypervisor', desc: 'Reach Ring −1 in a daily', progress: 1, goal: 1, ink: '#28c76f' },
  { id: 'nullion', name: 'One in a Nullion', desc: 'Reach Ring −3: a perfect day', progress: 1, goal: 1, ink: '#e8eeff' },
  { id: 'cosmic', name: 'Cosmic ray', desc: 'Score 10 Bit Flips', progress: 10, goal: 10, ink: '#ffe25a' },
  { id: 'landauer', name: 'Landauer', desc: 'Reach 2,500 frames in Endless', progress: 1, goal: 1, fresh: true, unlocks: 'unlocks fast-dive', ink: '#7ee0a1' },
  { id: 'fooled', name: 'Works on my machine', desc: 'Fall for the Bit Flip fake-out 25 times', progress: 17, goal: 25, ink: '#ff9f43' },
  { id: 'uptime', name: 'Uptime', desc: 'Play 30 days in a row', progress: 12, goal: 30, ink: '#ffb000' },
  { id: 'field', name: 'Field notes', desc: 'Log 25 Field Manual entries', progress: 19, goal: 25, ink: '#8fb7ff' },
  { id: 'santa', name: 'Kept warm', desc: 'Find what makes the Santa hat stay', progress: 0, goal: 1, hidden: true, ink: '#e0303a' },
  { id: 'dream', name: 'Lucid', desc: 'Wake the machine from True Endless', progress: 0, goal: 1, hidden: true, ink: '#c58bff' },
];

const HAT_ITEMS: CosmeticItem<HatId | null>[] = [
  { id: 'none', name: 'none', value: null, status: 'owned' },
  { id: 'santa', name: 'Santa', value: 'santa', status: 'limited', note: 'Free for everyone until Dec 31' },
  { id: 'party', name: 'Party', value: 'party', status: 'kept', note: 'Kept: you found the easter egg' },
  { id: 'locked-hat', name: 'locked', value: null, status: 'locked' },
];

const BRACKET_ITEMS: CosmeticItem<string>[] = [
  { id: 'amber', name: 'Amber', value: DEFAULT_BRACKET, status: 'owned' },
  { id: 'phosphor', name: 'Phosphor', value: '#4cd97b', status: 'owned', note: 'From Hypervisor' },
  { id: 'bitflip', name: 'Bit Flip', value: '#ffe25a', status: 'owned', note: 'From Cosmic ray' },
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
export function sampleExtras(today: number): Pick<PlayerProfile, 'achievements' | 'hats' | 'brackets' | 'consumables' | 'tapes'> {
  return {
    achievements: ACHIEVEMENTS.map((a) => ({ ...a })),
    hats: HAT_ITEMS,
    brackets: BRACKET_ITEMS,
    consumables: CONSUMABLES,
    tapes: sampleTapes(today),
  };
}

export function sampleProfile(today: number): PlayerProfile {
  const days = sampleDays(today);
  return {
    today,
    daily: { kind: 'ok', days, stats: computeStats(days, today) },
    endlessBest: { depth: 2500, rounds: 41, at: Date.UTC(2026, 10, 28) },
    ...sampleExtras(today),
  };
}
