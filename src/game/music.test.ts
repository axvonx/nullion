import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { djDay, tuneOf } from './music';

const DAYS = Array.from({ length: 730 }, (_, i) => i + 1);

describe('the days with a tune', () => {
  it('are about 85 in a hundred, and never the Audio Driver’s', () => {
    const some = DAYS.filter((d) => tuneOf(d, 'daily'));
    expect(some.length / DAYS.length).toBeGreaterThan(0.83);
    expect(some.length / DAYS.length).toBeLessThan(0.87);
    expect(some.filter(djDay)).toEqual([]);
    expect(DAYS.filter(djDay).length).toBeGreaterThan(30);
  });

  it('change the tune from one to the next, and Endless has the other one', () => {
    const some = DAYS.filter((d) => tuneOf(d, 'daily'));
    for (const [i, d] of some.entries()) {
      if (i) expect(tuneOf(d, 'daily')).not.toBe(tuneOf(some[i - 1]!, 'daily'));
      expect(tuneOf(d, 'endless')).toBeDefined();
      expect(tuneOf(d, 'endless')).not.toBe(tuneOf(d, 'daily'));
    }
    expect(DAYS.filter((d) => !tuneOf(d, 'daily') && tuneOf(d, 'endless'))).toEqual([]);
  });

  it('are worked out with the same dice as the rooms deal the Audio Driver’s with', () => {
    const drivers = readdirSync('public/world').filter((f) => f.startsWith('drivers-')).map((f) => readFileSync(`public/world/${f}`, 'utf8')).join('');
    expect(drivers).toMatch(/n\s*\*\s*6151\s*\+\s*17/);
    expect(drivers).toMatch(/k:\s*["'`]audio-driver-drivers["'`],\s*days:\s*16\b/);
  });
});
