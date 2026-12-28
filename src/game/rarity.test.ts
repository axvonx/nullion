import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { enforce } from '../core/enforce';
import { GATED_APPEARANCES, gateFor, presenceRate, RARITY_PERIOD, RARITY_SHARE, RATE_WINDOW, spawnsOn } from './rarity';
import { V4_LIBRARIES } from '../render/v4/libraries';

describe('rarity gates', () => {
  it('common appearances spawn every day; the others hit their period within a few points over ten years', () => {
    for (let d = 1; d <= 400; d++) expect(spawnsOn(d, 'x', 'kernel', 'common')).toBe(true);
    for (const r of ['uncommon', 'rare', 'mythic'] as const) {
      const days = 3650;
      let on = 0;
      for (let d = 1; d <= days; d++) if (spawnsOn(d, 'some-entry', 'firmware', r)) on++;
      expect(Math.abs(on / days - 1 / RARITY_PERIOD[r]!), `${r}: ${on}/${days}`).toBeLessThan(0.03);
    }
  });

  it('places nothing by the rarities only the 3D rooms use', () => {
    for (const r of ['epic', 'legendary', 'error'] as const) expect(() => spawnsOn(1, 'x', 'kernel', r)).toThrow(/2D world/);
  });

  it('is deterministic and independent per (entry, layer)', () => {
    const a = Array.from({ length: 60 }, (_, d) => spawnsOn(d, 'lock-ness', 'userspace', 'uncommon'));
    const b = Array.from({ length: 60 }, (_, d) => spawnsOn(d, 'lock-ness', 'userspace', 'uncommon'));
    const c = Array.from({ length: 60 }, (_, d) => spawnsOn(d, 'lock-ness', 'firmware', 'uncommon'));
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
  });

  it('gates only scatter props: an anchor is a landmark and is always present', () => {
    expect(GATED_APPEARANCES.length).toBeGreaterThan(0);
    for (const g of GATED_APPEARANCES) {
      const lib = V4_LIBRARIES[g.layer];
      expect(lib.anchors.some((d) => d.id === g.entityId), `${g.entryId} gates anchor ${g.layer}:${g.entityId}`).toBe(false);
      expect(lib.near.some((d) => d.id === g.entityId), `${g.entryId}: ${g.layer}:${g.entityId} is not a scatter prop`).toBe(true);
    }
  });

  it('gateFor(seed) marks off-day appearances absent and on-day ones required', () => {
    const g = GATED_APPEARANCES[0]!;
    let sawOn = false;
    let sawOff = false;
    for (let d = 1; d <= 60; d++) {
      const gate = gateFor(d);
      const on = spawnsOn(d, g.entryId, g.layer, g.rarity);
      expect(gate.absent(g.layer, g.entityId)).toBe(!on);
      expect(gate.required(g.layer).includes(g.entityId)).toBe(on);
      if (on) sawOn = true;
      else sawOff = true;
    }
    expect(sawOn && sawOff).toBe(true);
  });

  it('presenceRate is the share of a fixed four-year window of days the appearance is on', () => {
    expect(presenceRate('anything', 'kernel', 'common')).toBe(1);
    const r = presenceRate('lock-ness', 'userspace', 'uncommon');
    expect(r).toBeGreaterThan(0.4);
    expect(r).toBeLessThan(0.6);
  });

});

/** What the 3D rooms draw from: their critters, and today's own of each Daily layer, which play.js adds. */
function pool(): { k: string; r: string; l: string; a: string[] }[] {
  const own = /const MINE = (\{[\s\S]*?\}), own = MINE/.exec(readFileSync('design/fidelity/play.js', 'utf8'));
  enforce(own, 'rarity.test: play.js no longer lists the rooms\u2019 own critters as MINE');
  const mine = new Function(`return ${own[1]}`)() as Record<string, Record<string, { r: string }>>, { pool: all } = JSON.parse(readFileSync('design/fidelity/props3t/critters/manifest.json', 'utf8'));
  return [...all, ...Object.entries(mine).flatMap(([l, cs]) => Object.entries(cs).map(([k, c]) => ({ k, r: c.r, l, a: [] })))];
}

describe('the share a page shows', () => {
  it('is what the rooms\u2019 own rule deals out, to a rounding', async () => {
    const path = '../../design/fidelity/ideas/lib/roll.js', { day } = await import(/* @vite-ignore */ path), all = pool(), shown = new Set(), n: Record<string, number> = {};
    let total = 0;
    for (let d = 1; d <= RATE_WINDOW; d++) for (const { c } of (Object.values(day(all, 'few', d, 10, shown)) as { c: { r: string } }[][]).flat()) [n[c.r], total] = [(n[c.r] ?? 0) + 1, total + 1];
    for (const [r, share] of Object.entries(RARITY_SHARE)) expect(Math.abs((100 * n[r]!) / total - share), `${r}: dealt ${((100 * n[r]!) / total).toFixed(2)}%`).toBeLessThan(share < 1 ? 0.1 : 0.6);
  });
  it('comes to a hundred', () => expect(Object.values(RARITY_SHARE).reduce((a, b) => a + b)).toBeCloseTo(100));
});
