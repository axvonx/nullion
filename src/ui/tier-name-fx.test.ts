// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { playTierName } from './tier-name-fx';

describe('playTierName', () => {
  it('keeps each word unbreakable, so a long name wraps only between words, and leaves the text unchanged', () => {
    const name = document.createElement('div');
    const layer = document.createElement('div');
    name.textContent = 'Null pointer exception';
    playTierName(name, layer, 'npe', true);
    expect(name.textContent).toBe('Null pointer exception');
    expect([...name.querySelectorAll('.nf-w')].map((w) => w.textContent)).toEqual(['Null', 'pointer', 'exception']);
    expect(name.querySelectorAll('.nf-w .nf-l')).toHaveLength(20);
  });
});

describe('the settled name idles', () => {
  afterEach(() => vi.useRealTimers());

  function settled(tier: 'npe' | 'bitflip', reduced: boolean) {
    vi.useFakeTimers();
    const name = document.createElement('div');
    const layer = document.createElement('div');
    name.textContent = tier === 'npe' ? 'Null pointer exception' : 'Works on my machine';
    // happy-dom lacks the Web Animations API that the runs use; the idle loops under test don't need it.
    Element.prototype.animate ??= () => ({}) as Animation;
    const cancel = playTierName(name, layer, tier, reduced);
    if (!reduced) vi.advanceTimersByTime(10_000);
    return { name, cancel };
  }

  it('starts its loop once settled (owner, 2026-12-06: a frozen pose read as an artifact)', () => {
    const { name, cancel } = settled('npe', false);
    expect(name.classList.contains('is-idle')).toBe(true);
    const nulls = () => name.querySelectorAll('.is-null').length;
    const seen = new Set<number>();
    for (let i = 0; i < 12; i++) {
      vi.advanceTimersByTime(650);
      seen.add(nulls());
    }
    // The two O's stay 0 and one more letter comes and goes.
    expect([...seen].sort()).toEqual([2, 3]);
    cancel();
    expect(name.classList.contains('is-idle')).toBe(false);
    expect(name.querySelectorAll('.is-null')).toHaveLength(0);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('never idles under reduced motion', () => {
    const { name } = settled('bitflip', true);
    expect(name.classList.contains('is-idle')).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('tier-name-fx.css', () => {
  it("never sets position on the name itself: .rv-name is placed absolutely above the cursor, and position: relative would lift it off screen", async () => {
    const { readFileSync } = await import('node:fs');
    const css = readFileSync('src/ui/tier-name-fx.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    // Rules whose selector is only name classes (.nf-ob, .nf-womm.is-still, …): no descendant, no pseudo-element.
    const nameRules = [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)].filter(([, sel]) =>
      sel!.split(',').some((s) => /^\s*(\.nf-[a-z]+)(\.[a-z-]+)*\s*$/.test(s) && !/\.nf-(l|w|word|chip|chip-t|neck|tear|puddle|check|seg)\b/.test(s)),
    );
    expect(nameRules.length).toBeGreaterThan(0);
    for (const [, sel, body] of nameRules) expect(body, sel!.trim()).not.toMatch(/(^|;)\s*position\s*:/);
  });
});
