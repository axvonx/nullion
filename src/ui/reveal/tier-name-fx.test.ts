// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { NameBeat } from '#src/audio/answer-sounds';
import type { TierId } from '#src/core/tiers';
import { playTierName } from './tier-name-fx';

describe('playTierName', () => {
  it('keeps each word unbreakable, so a long name wraps only between words, and leaves the text unchanged', () => {
    const name = document.createElement('div');
    const layer = document.createElement('div');
    name.textContent = 'Null pointer exception';
    playTierName(name, layer, 'npe', true, () => {});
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
    const cancel = playTierName(name, layer, tier, reduced, () => {});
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

describe("the run's foley (SFX lab round 8, owner 2026-12-06)", () => {
  afterEach(() => vi.useRealTimers());

  const NAMES: Record<TierId, string> = {
    'off-by-one': 'Off-by-one',
    womm: 'Works on my machine',
    npe: 'Null pointer exception',
    leak: 'Memory leak',
    race: 'Race condition',
    heisenbug: 'Heisenbug',
    bitflip: 'Bit Flip',
  };

  /** Run `tier`'s effect to the end; each beat with the ms it played at. */
  function beats(tier: TierId, reduced = false, cancelAt?: number) {
    vi.useFakeTimers();
    Element.prototype.animate ??= () => ({}) as Animation;
    const name = document.createElement('div');
    const layer = document.createElement('div');
    name.textContent = NAMES[tier];
    const out: (NameBeat & { ms: number })[] = [];
    const t0 = Date.now();
    const cancel = playTierName(name, layer, tier, reduced, (b) => out.push({ ...b, ms: Date.now() - t0 }));
    if (cancelAt !== undefined) {
      vi.advanceTimersByTime(cancelAt);
      cancel();
    }
    vi.advanceTimersByTime(10_000);
    cancel();
    return out;
  }
  const count = (bs: NameBeat[]) => bs.reduce<Record<string, number>>((m, b) => ({ ...m, [b.beat]: (m[b.beat] ?? 0) + 1 }), {});

  it('plays each tier its beats, one per thing that happens', () => {
    expect(count(beats('off-by-one'))).toEqual({ cell: 10, tip: 1 });
    expect(count(beats('womm'))).toEqual({ check: 5, sag: 1 });
    expect(count(beats('npe'))).toEqual({ deref: 20, stamp: 1, 'drop-back': 1 });
    expect(count(beats('leak'))).toEqual({ drip: 18 });
    expect(count(beats('race'))).toEqual({ jitter: 10, clash: 1 });
    expect(count(beats('heisenbug'))).toEqual({ ghost: 12 });
    expect(count(beats('bitflip'))).toEqual({ comet: 1, strike: 1 });
  });

  it('times them to the picture: the tip after the last letter lands, the stamp after the letters fall, the strike as the comet lands', () => {
    const ob = beats('off-by-one');
    expect(ob.find((b) => b.beat === 'tip')!.ms).toBe(10 * 60 + 320);
    expect(Math.max(...ob.filter((b) => b.beat === 'cell').map((b) => b.ms))).toBeLessThan(10 * 60 + 320);
    expect(beats('npe').find((b) => b.beat === 'stamp')!.ms).toBe(120 + 20 * 45 + 250 + 500);
    expect(beats('bitflip').map((b) => [b.beat, b.ms])).toEqual([['comet', 0], ['strike', 600]]);
  });

  it('is silent under reduced motion (nothing moves to sync to) and once cancelled', () => {
    expect(beats('bitflip', true)).toEqual([]);
    expect(beats('leak', false, 1000).length).toBeLessThan(3);
  });
});

describe('tier-name-fx.css', () => {
  it("never sets position on the name itself: .rv-name is placed absolutely above the cursor, and position: relative would lift it off screen", async () => {
    const { readFileSync } = await import('node:fs');
    const css = readFileSync('src/ui/reveal/tier-name-fx.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    // Rules whose selector is only name classes (.nf-ob, .nf-womm.is-still, …): no descendant, no pseudo-element.
    const nameRules = [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)].filter(([, sel]) =>
      sel!.split(',').some((s) => /^\s*(\.nf-[a-z]+)(\.[a-z-]+)*\s*$/.test(s) && !/\.nf-(l|w|word|chip|chip-t|neck|tear|puddle|check|seg)\b/.test(s)),
    );
    expect(nameRules.length).toBeGreaterThan(0);
    for (const [, sel, body] of nameRules) expect(body, sel!.trim()).not.toMatch(/(^|;)\s*position\s*:/);
  });
});
