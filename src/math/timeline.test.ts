import { describe, expect, it } from 'vitest';
import { timeline } from './timeline';

describe('timeline', () => {
  const T = timeline({ x: 0, alpha: 1 }).move({ x: 10 }, 100).hold(50).move({ x: 0, alpha: 0 }, 200, (p) => p * p);

  it('takes its steps one after another, and leaves alone what a step does not name', () => {
    expect(T.length).toBe(350);
    expect(T.at(50)).toEqual({ x: 5, alpha: 1 });
    expect(T.at(125)).toEqual({ x: 10, alpha: 1 });
    expect(T.at(250)).toEqual({ x: 7.5, alpha: 0.75 }); // half way, eased to a quarter
  });

  it('stands at its first values before, and at its last ones after', () => {
    expect(T.at(-5)).toEqual({ x: 0, alpha: 1 });
    expect(T.at(T.length)).toEqual({ x: 0, alpha: 0 });
    expect(T.at(9999)).toEqual({ x: 0, alpha: 0 });
  });

  it('is not changed by what is built on it', () => {
    const base = timeline({ x: 0 }).move({ x: 1 }, 10);
    const [a, b] = [base.move({ x: 5 }, 10), base.move({ x: -5 }, 10)];
    expect([base.length, a.at(20).x, b.at(20).x]).toEqual([10, 5, -5]);
  });

  it('refuses a step that takes no time', () => {
    expect(() => timeline({ x: 0 }).move({ x: 1 }, 0)).toThrow('a step of 0');
    expect(() => timeline({ x: 0 }).hold(NaN)).toThrow('a step of NaN');
  });
});
