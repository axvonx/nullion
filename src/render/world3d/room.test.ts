import { describe, expect, it } from 'vitest';
import { pictureRate } from './room';

describe('how often a room is drawn while the camera falls', () => {
  it('does not slow down for the long first picture of the room below', () => {
    // 48 ms, then the usual 5: it was 8 pictures a second for the next two, a stop as every new way down began (2026-12-25)
    expect(pictureRate([], true)).toBe(60);
    expect(pictureRate([48], true)).toBe(60);
    expect(pictureRate([48, 5], true)).toBe(60);
    expect(pictureRate([48, 5, 5], true)).toBe(60);
  });

  it('slows down once every picture is long', () => {
    expect(pictureRate([48, 48, 48], true)).toBe(8);
    expect(pictureRate([20, 20, 20], true)).toBe(30);
  });

  it('draws a room at rest as it was approved, less often where that is too much', () => {
    expect(pictureRate([5, 5, 5], false)).toBe(24);
    expect(pictureRate([40, 40, 40], false)).toBe(10);
  });
});
