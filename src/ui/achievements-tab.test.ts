// @vitest-environment happy-dom
import { beforeAll, describe, expect, it } from 'vitest';
import { PLACEHOLDER_ACHIEVEMENTS, placeholderViews } from '#src/debug/achievement-placeholders';
import type { AchievementRecords } from '#src/game/achievements';
import type { RunResult } from '#src/game/endless-save';
import { AchievementsTab } from './achievements-tab';

/**
 * The Achievements tab from real records: a perfect day, an Endless run past the Landauer limit and 25 Card Catalog
 * entries, computed by the achievement logic and drawn as the tab. Each plate's state and tier must follow.
 */

beforeAll(() => {
  const ctx = new Proxy({}, { get: () => () => undefined, set: () => true });
  HTMLCanvasElement.prototype.getContext = (() => ctx) as never;
  HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
});

const PERFECT_DAY = 5;
const LANDAUER_AT = Date.UTC(2026, 11, 1);
const records: AchievementRecords = {
  days: { [String(PERFECT_DAY)]: { d: 91, t: Array(7).fill('bitflip') } },
  runs: [{ at: LANDAUER_AT, s: 7, d: 2500, t: { bitflip: 3 }, m: 1, h: 2 } satisfies RunResult],
  catalogFound: 25,
};

function setup(opened: Set<string>) {
  document.body.innerHTML = '';
  const tab = new AchievementsTab({
    open: (ids) => {
      ids.forEach((id) => opened.add(id));
      tab.render(placeholderViews(records, opened));
    },
  });
  document.body.append(tab.render(placeholderViews(records, opened)));
  const slot = (id: string) => [...document.querySelectorAll<HTMLElement>('.pm-slot')].find((s) => s.dataset.id === id)!;
  const state = (id: string) => slot(id).querySelector('.pm-plate')!.className.replace('pm-plate is-', '');
  const tier = (id: string) => slot(id).querySelector<HTMLImageElement>('.pm-plate-icon')?.dataset.icon;
  return { tab, slot, state, tier };
}

describe('achievements tab from records', () => {
  it('draws every plate in its state, with its tier', () => {
    const { slot, state, tier } = setup(new Set(['p-perfect', 'p-kernel']));
    const expected: Record<string, string> = {
      'p-kernel': 'earned', // depth 91 crossed the Kernel; opened
      'p-ring1': 'unread',
      'p-perfect': 'earned', // opened
      'p-fencepost': 'locked', // no day of Off-by-ones
      'p-leaks': 'locked',
      'p-cosmic': 'locked', // 7 Bit Flips in dailies, goal 10
      'p-week': 'locked',
      'p-uptime': 'locked',
      'p-run': 'unread',
      'p-tapes': 'locked',
      'p-landauer': 'unread',
      'p-notes': 'unread',
      'p-clean': 'unread', // hidden, but earned: no misses and a Bit Flip
      'p-blank': 'hidden', // hidden and not earned: faceless
      'p-flipflop': 'unread', // hidden, earned
    };
    expect(Object.keys(expected).sort()).toEqual(PLACEHOLDER_ACHIEVEMENTS.map((a) => a.id).sort());
    for (const a of PLACEHOLDER_ACHIEVEMENTS) {
      expect([a.id, state(a.id)]).toEqual([a.id, expected[a.id]]);
      if (expected[a.id] === 'hidden') {
        expect(tier(a.id)).toBeUndefined();
        expect(slot(a.id).textContent).toBe('???');
      } else {
        expect([a.id, tier(a.id)]).toEqual([a.id, a.tier]);
        expect(slot(a.id).textContent).toBe(a.name);
      }
      const lock = slot(a.id).querySelector('.pm-lock');
      expect([a.id, Boolean(lock)]).toEqual([a.id, expected[a.id] === 'unread' || expected[a.id] === 'locked']);
    }
  });

  it('tallies earned of total per tier, rarest last', () => {
    setup(new Set());
    const rows = [...document.querySelectorAll('.pm-tally-row')].map((r) => [r.querySelector('.pm-tally-name')!.textContent, r.querySelector('.pm-tally-n')!.textContent]);
    expect(rows.map((r) => r[0])).toEqual(['Off-by-one', 'Works on my machine', 'Null pointer exception', 'Memory leak', 'Race condition', 'Heisenbug', 'Bit Flip']);
    expect(rows.at(-1)![1]).toBe('2/2');
    expect(rows[0]![1]).toBe('2/3');
  });

  it('opens them all, and pops an earned one up with its name, tier and when', () => {
    const opened = new Set<string>();
    const { slot, state } = setup(opened);
    document.querySelector<HTMLButtonElement>('.pm-ach-all')!.click();
    expect(state('p-landauer')).toBe('earned');
    expect(document.querySelector('.pm-ach-all')).toBeNull();
    slot('p-perfect').click();
    const pop = document.querySelector('.pm-pop')!;
    expect(pop.querySelector('.pm-pop-name')!.textContent).toBe('Amet');
    expect(pop.querySelector('.pm-pop-tier')!.textContent).toMatch(/Bit Flip/);
    expect(pop.textContent).toMatch(new RegExp(`Earned on #${PERFECT_DAY}`));
    slot('p-uptime').click();
    expect(document.querySelectorAll('.pm-pop').length).toBe(1);
    expect(document.querySelector('.pm-pop')!.textContent).toMatch(/1 of 30/);
  });
});
