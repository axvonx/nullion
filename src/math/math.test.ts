import { describe, expect, it } from 'vitest';
import { cssOf, mixRgb, rgbOf, shade } from './color';
import { easeInOutCubic, easeInOutQuart, easeOutBack, easeOutCubic, easeOutQuart, heave, spring } from './ease';
import { fnv1a, hashInt, hashPair, hashSin, hashString, rng } from './hash';
import { fbm, valueNoise, weave } from './noise';
import { clamp, ramp, softRamp, softstep } from './scalar';
import { expMeanVar, stability, weibullRamp } from './stats';

describe('hashes', () => {
  // The art's scatter, the day's order and the quips are dealt by these: a changed value deals them all anew.
  it('keep their values', () => {
    const r = rng(7);
    expect([fnv1a('nullion'), fnv1a(''), hashString('nullion'), hashInt(42), hashPair(3, 9), hashSin(127.1), r(), r()]).toMatchInlineSnapshot(`
      [
        4255377298,
        2166136261,
        0.2675196749623865,
        0.6052086122799665,
        0.42825282411649823,
        0.32561142705526436,
        0.011704753153026104,
        0.06195825757458806,
      ]
    `);
    expect([valueNoise(1.5, 2.25, 3), fbm(1.5, 2.25), weave(5, 6)]).toMatchInlineSnapshot(`
      [
        0.34335965502032195,
        0.7166400409579085,
        0.71875,
      ]
    `);
  });
});

describe('ramps and easings', () => {
  it('run from 0 to 1 and hold', () => {
    for (const f of [easeOutCubic, easeOutQuart, easeInOutCubic, easeInOutQuart, easeOutBack, softstep, (p: number) => ramp(0, 1, p), (p: number) => softRamp(0, 1, p)]) {
      expect(f(0)).toBeCloseTo(0, 12);
      expect(f(1)).toBeCloseTo(1, 12);
    }
    expect([ramp(2, 4, 1), ramp(2, 4, 3), ramp(2, 4, 9), softRamp(2, 4, 3)]).toEqual([0, 0.5, 1, 0.5]);
    expect(ramp(4, 2, 3.5)).toBe(0.25); // downwards too
  });
  it('a spring overshoots and settles; a heave pulls back first', () => {
    expect(Math.max(...Array.from({ length: 50 }, (_, i) => spring(i / 50)))).toBeGreaterThan(1);
    expect(spring(3)).toBeCloseTo(1, 3);
    expect(heave(0.1, 1)).toBeLessThan(0);
  });
  it('clamp leaves NaN to be seen', () => expect(clamp(NaN, 0, 1)).toBeNaN());
});

describe('colors', () => {
  it('reads, mixes and shades #rrggbb, and nothing else', () => {
    expect(rgbOf('#8b8598')).toEqual([139, 133, 152]);
    expect(cssOf(mixRgb([0, 0, 0], [255, 255, 255], 0.5))).toBe('rgb(128,128,128)');
    expect([shade('#808080', 2), shade('#808080', 0.5), shade('#808080', 1)]).toEqual(['rgb(255,255,255)', 'rgb(64,64,64)', 'rgb(128,128,128)']);
    expect(() => rgbOf('#fff')).toThrow('#rrggbb');
  });
});

describe('statistics', () => {
  it('weigh the newest most, and an old outlier half', () => {
    expect(expMeanVar([], 0.5)).toEqual([0.5, 0]);
    expect(expMeanVar([0, 1], 0.5)[0]).toBeCloseTo(2 / 3, 12);
    expect(expMeanVar([1, 0], 0.5, [true, false])[0]).toBeLessThan(expMeanVar([1, 0], 0.5)[0]);
    expect([stability(0, 0.2), stability(0.2, 0.2)]).toEqual([1, 0.5]);
    expect([weibullRamp(1, 2), weibullRamp(50, 2)]).toEqual([0, 1]);
  });
});
