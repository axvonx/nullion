import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { enforce } from '#src/core/enforce';
import { RARITY_SHARE, RATE_WINDOW } from './rarity';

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
