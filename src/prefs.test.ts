import { describe, expect, it } from 'vitest';
import { DEFAULT_PREFS, PREFS_CODEC } from './prefs';
import { openStore } from './storage';
import { MemStorage } from '#src/test-support/mem-storage';

describe('saved prefs', () => {
  const load = (saved: unknown) => {
    const mem = new MemStorage();
    mem.setItem('nullion.prefs', JSON.stringify(saved));
    const s = openStore(mem, false);
    return { value: s.live('prefs', PREFS_CODEC, DEFAULT_PREFS).get(), problems: s.problems() };
  };

  it('values older builds wrote read as their current names; a missing setting takes its default', () => {
    const { value, problems } = load({ autocorrect: 'auto', sound: 'on', volume: 'high', motion: 'reduced', searchEngine: 'altavista' });
    expect(value).toEqual({ ...DEFAULT_PREFS, autocorrect: 'auto', sound: 'full', volume: 4, motion: 'reduced' });
    expect(problems).toEqual([]);
  });

  it('keeps the rarities that open the catalog in their own order, none included, and refuses one there is not', () => {
    expect(load({ catalogOpens: ['error', 'rare', 'error'] }).value.catalogOpens).toEqual(['rare', 'error']);
    expect(load({ catalogOpens: [] }).value.catalogOpens).toEqual([]);
    expect(load({ motion: 'full' }).value.catalogOpens).toEqual(['legendary', 'mythic', 'error']);
    expect(load({ catalogOpens: ['shiny'] }).problems).toHaveLength(1);
    expect(load({ catalogOpens: 'rare' }).problems).toHaveLength(1);
  });

  it('garbage is reported and reset, never silently kept or overwritten (store.ts swallowed it)', () => {
    const { value, problems } = load({ ...DEFAULT_PREFS, motion: 'sideways' });
    expect(value).toEqual(DEFAULT_PREFS);
    expect(problems.map((p) => [p.code, p.reason])).toEqual([['value', 'motion is "sideways", not one of system, full, reduced']]);
    expect(problems[0]!.callerReports).toBe(false); // the app's notice tells the player
  });
});
