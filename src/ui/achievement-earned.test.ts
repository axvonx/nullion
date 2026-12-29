// @vitest-environment happy-dom
import { beforeAll, describe, expect, it } from 'vitest';
import { placeholderViews } from '#src/debug/achievement-placeholders';
import { playEarned } from './achievement-earned';

beforeAll(() => {
  const ctx = new Proxy({}, { get: () => () => undefined, set: () => true });
  HTMLCanvasElement.prototype.getContext = (() => ctx) as never;
  HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
});

const views = () => placeholderViews({ days: {}, runs: [], catalogFound: 0 }, new Set()).map((a) => ({ ...a, earned: true, unread: true }));

describe('earning achievements', () => {
  it('folds all but the three rarest into one "+n more" toast, shown first', () => {
    document.body.innerHTML = '<button class="target"></button>';
    const all = views();
    const five = (['off-by-one', 'npe', 'leak', 'race', 'bitflip'] as const).map((t) => all.find((a) => a.tier === t)!);
    void playEarned(five, document.querySelector<HTMLElement>('.target')!);
    const first = document.querySelector('.ach-toast');
    expect(first?.textContent).toMatch(/\+2 more/);
    expect(document.querySelector('.ach-earn')).toBeNull();
  });

  it('refuses an achievement that is not earned', async () => {
    const [a] = views();
    await expect(playEarned([{ ...a!, earned: false }], document.body)).rejects.toThrow(/not earned/);
  });
});
