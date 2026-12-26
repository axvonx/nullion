import { describe, expect, it } from 'vitest';
import { sizeAt } from './look';

describe('how large a model is drawn', () => {
  const fit = [0.8, 0.5] as const;

  it('is as large as its still from the front, and as small as it gets from its sides and back', () => {
    expect(sizeAt(0, 0, fit)).toBe(1);
    for (const turned of [0.6, Math.PI / 2, Math.PI, -Math.PI, -0.6]) expect(sizeAt(turned, 0, fit)).toBeCloseTo(0.8);
  });

  it('grows back on the way round, however often it went round', () => {
    expect(sizeAt(2 * Math.PI, 0, fit)).toBeCloseTo(1);
    expect(sizeAt(2 * Math.PI - 0.2, 0, fit)).toBeCloseTo(sizeAt(0.2, 0, fit));
    const steps = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((t) => sizeAt(t, 0, fit));
    expect([...steps].sort((a, b) => b - a)).toEqual(steps);
  });

  it('counts turning and tilting each for itself', () => {
    expect(sizeAt(0, -0.6, fit)).toBeCloseTo(0.5);
    expect(sizeAt(1, 0.7, fit)).toBeCloseTo(0.4);
    expect(sizeAt(1, 0.7, [1, 1])).toBe(1);
  });
});
