import { TIERS } from '#src/core/tiers';
import { anyDay, bestStreak, computeAchievements, countOverDays, countOverRuns, dayTier, type AchievementDef, type AchievementRecords } from '#src/game/achievements';
import { enforce } from '#src/core/enforce';
import type { TierId } from '#src/core/tiers';
import { playEarned } from '#src/ui/player/achievement-earned';
import type { AchievementView } from '#src/ui/player/achievements-tab';

/**
 * Placeholder achievements for testing the system in the debug build (owner, 2026-12-03: "NONE for today, just do
 * placeholders lorem ipsum ... debug-only for testing"). The names are lorem ipsum on purpose; the descriptions say
 * the real condition so a tester can check it. The real list, its names and its words (writing/achievements.md) are
 * the owner's, later. Every tier is an estimate. Works on my machine marks the joke and booby-prize ones.
 */

export interface PlaceholderAchievement extends AchievementDef {
  name: string;
  desc: string;
  unlocks?: string;
}

const KERNEL = 15;
const RING_MINUS_1 = 42;
const PERFECT = 91;
const LANDAUER = 2500;

export const PLACEHOLDER_ACHIEVEMENTS: readonly PlaceholderAchievement[] = [
  { id: 'p-kernel', name: 'Lorem ipsum', desc: 'Cross into the Kernel in a daily.', group: 'descent', tier: 'off-by-one', estimate: true, goal: 1, progress: (r) => anyDay(r, (d) => d.d >= KERNEL) },
  { id: 'p-ring1', name: 'Dolor sit', desc: 'Reach Ring −1 in a daily.', group: 'descent', tier: 'race', estimate: true, goal: 1, progress: (r) => anyDay(r, (d) => d.d >= RING_MINUS_1) },
  { id: 'p-perfect', name: 'Amet', desc: 'Reach Ring −3: a perfect day.', group: 'descent', tier: 'bitflip', estimate: true, goal: 1, progress: (r) => anyDay(r, (d) => d.d >= PERFECT) },
  { id: 'p-fencepost', name: 'Consectetur', desc: 'Seven Off-by-ones in one day.', group: 'answers', tier: 'womm', estimate: true, goal: 1, progress: (r) => anyDay(r, (d) => dayTier(d, 'off-by-one') === d.t.length && d.t.length > 0) },
  { id: 'p-leaks', name: 'Adipiscing', desc: `25 ${TIERS.leak.name} answers in all.`, group: 'answers', tier: 'npe', estimate: true, goal: 25, progress: (r, goal) => countOverDays(r, goal, (d) => dayTier(d, 'leak')) },
  { id: 'p-cosmic', name: 'Elit sed', desc: `10 ${TIERS.bitflip.name} answers in all.`, group: 'answers', tier: 'heisenbug', estimate: true, goal: 10, progress: (r, goal) => countOverDays(r, goal, (d) => dayTier(d, 'bitflip')) },
  { id: 'p-week', name: 'Do eiusmod', desc: 'Play 7 dailies.', group: 'showing-up', tier: 'off-by-one', estimate: true, goal: 7, progress: (r, goal) => countOverDays(r, goal, () => 1) },
  { id: 'p-uptime', name: 'Tempor', desc: 'Play 30 dailies in a row (your best streak counts).', group: 'showing-up', tier: 'leak', estimate: true, goal: 30, progress: (r, goal) => bestStreak(r, goal) },
  { id: 'p-run', name: 'Incididunt', desc: 'Finish an Endless run.', group: 'endless', tier: 'off-by-one', estimate: true, goal: 1, progress: (r, goal) => countOverRuns(r, goal, () => 1) },
  { id: 'p-tapes', name: 'Ut labore', desc: 'Finish 10 Endless runs.', group: 'endless', tier: 'npe', estimate: true, goal: 10, progress: (r, goal) => countOverRuns(r, goal, () => 1) },
  {
    id: 'p-landauer',
    name: 'Et dolore',
    desc: `Reach ${LANDAUER.toLocaleString('en-US')} frames in Endless.`,
    unlocks: 'Lorem ipsum unlock',
    group: 'endless',
    tier: 'heisenbug',
    estimate: true,
    goal: 1,
    progress: (r, goal) => countOverRuns(r, goal, (run) => (run.d >= LANDAUER ? 1 : 0)),
  },
  { id: 'p-notes', name: 'Magna aliqua', desc: 'Log 25 Card Catalog entries.', group: 'catalog', tier: 'leak', estimate: true, goal: 25, progress: (r) => ({ value: r.catalogFound }) },
  { id: 'p-clean', name: 'Ut enim', desc: 'A daily with no misses and a Bit Flip.', group: 'secret', tier: 'race', estimate: true, hidden: true, goal: 1, progress: (r) => anyDay(r, (d) => d.t.every((t) => t !== null) && d.t.includes('bitflip')) },
  { id: 'p-blank', name: 'Ad minim', desc: 'A daily where every round timed out.', group: 'secret', tier: 'womm', estimate: true, hidden: true, goal: 1, progress: (r) => anyDay(r, (d) => d.t.length > 0 && d.t.every((t) => t === null)) },
  { id: 'p-flipflop', name: 'Veniam', desc: 'Two Bit Flips in one daily.', group: 'secret', tier: 'bitflip', estimate: true, hidden: true, goal: 1, progress: (r) => anyDay(r, (d) => dayTier(d, 'bitflip') >= 2) },
];

/** The placeholders' states from `records`, as the menu shows them. */
export function placeholderViews(records: AchievementRecords, opened: ReadonlySet<string>): AchievementView[] {
  return computeAchievements(PLACEHOLDER_ACHIEVEMENTS, records, opened).map((st) => {
    const d = st.def as PlaceholderAchievement;
    return {
      id: d.id,
      name: d.name,
      desc: d.desc,
      group: d.group,
      tier: d.tier,
      estimate: d.estimate,
      hidden: d.hidden ?? false,
      earned: st.earned,
      unread: st.unread,
      progress: st.progress,
      goal: d.goal,
      ...(st.day !== undefined ? { day: st.day } : {}),
      ...(st.at !== undefined ? { at: st.at } : {}),
      ...(d.unlocks ? { unlocks: d.unlocks } : {}),
    };
  });
}

/** The earn animation for one placeholder of `tier`, or five of different tiers, into the player's cursor icon. */
export function playEarnedDemo(which: TierId | 'five'): Promise<void> {
  const target = document.querySelector<HTMLElement>('.hud-player');
  enforce(target, 'achievement demo: no player icon in the dock');
  const all = placeholderViews({ days: {}, runs: [], catalogFound: 0 }, new Set()).map((a) => ({ ...a, earned: true, unread: true }));
  const pick =
    which === 'five'
      ? (['off-by-one', 'npe', 'leak', 'race', 'bitflip'] as const).map((t) => all.find((a) => a.tier === t)!)
      : all.filter((a) => a.tier === which).slice(0, 1);
  enforce(pick.length && pick.every(Boolean), `achievement demo: no placeholder of tier ${which}`);
  return playEarned(pick, target);
}
