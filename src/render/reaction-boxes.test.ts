import { describe, expect, it } from 'vitest';
import { ReactionBoxes } from './reaction-boxes';

describe('ReactionBoxes', () => {
  it('picks reaction targets: distinct on-screen things in a seeded order, else a scatter of cells', () => {
    const c = new ReactionBoxes();
    const a = { x: 10, y: 10, w: 8, h: 8 };
    const off = { x: -50, y: 10, w: 8, h: 8 };
    c.set([a, off, { x: 30, y: 30, w: 8, h: 8 }]);
    const picked = c.reactionTargets(7, 10, 200, 100);
    expect(picked).toHaveLength(2); // the off-screen one is skipped
    expect(picked).not.toContainEqual([-50, 10, 8, 8]);
    expect(c.reactionTargets(7, 10, 200, 100)).toEqual(picked); // seeded
    expect(c.reactionTargets(7, 1, 200, 100)).toHaveLength(1);
    c.set([]);
    const scatter = c.reactionTargets(7, 5, 200, 100);
    expect(scatter.length).toBeGreaterThan(0);
    for (const [x, y, w, h] of scatter) {
      expect([w, h]).toEqual([24, 20]);
      expect(x + w).toBeLessThanOrEqual(200);
      expect(y + h).toBeLessThanOrEqual(100);
    }
  });
});
