// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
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
