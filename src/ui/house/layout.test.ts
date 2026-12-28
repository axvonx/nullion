import { describe, expect, it } from 'vitest';
import { lookFrom, middleOf, nearestRoom, panWithin, planFor, roomAt, roomX, roomY } from './layout';
import { paintHouse } from './paint';

const SCREENS = [
  [1280, 800, 1],
  [1366, 768, 1],
  [1920, 1080, 2],
  [2560, 1080, 1],
  [900, 700, 1],
  [390, 844, 3],
  [412, 915, 2.625],
  [360, 640, 2],
  [844, 390, 3],
  [768, 1024, 2],
] as const;

describe('the house on any screen', () => {
  it.each(SCREENS)('%i x %i at %d: a room has the screen’s shape, two of them and the stair fit across it, in whole device pixels', (W, H, dpr) => {
    const p = planFor(W, H, dpr);
    expect(p.rw / p.rh / (W / H)).toBeGreaterThan(0.97);
    expect(p.rw / p.rh / (W / H)).toBeLessThan(1.03);
    expect(2 * (p.rw + p.wall) + p.shaft).toBeLessThanOrEqual(p.vw);
    expect(Math.abs(p.px * dpr - Math.round(p.px * dpr))).toBeLessThan(1e-9);
  });

  it.each(SCREENS)('%i x %i at %d: from inside a room, that room is the screen, and only it is under the pointer', (W, H, dpr) => {
    const p = planFor(W, H, dpr);
    for (const at of [0, 1, 4]) {
      const look = lookFrom(p, W, H, at, 0, 0);
      expect(look.x + roomX(p, at) * look.u).toBeCloseTo(0, 6);
      expect(p.rw * look.u).toBeCloseTo(W, 6);
      expect(Math.abs(look.y + roomY(p, at) * look.u)).toBeLessThan(look.u);
      expect(roomAt(p, look, 7, W / 2, H / 2)).toBe(at);
    }
  });

  it('out of the room it is looked at from the middle, at its own size, and can be scrolled from the roof to the last room', () => {
    const p = planFor(1280, 800, 1);
    const out = lookFrom(p, 1280, 800, 6, middleOf(p, 3), 1);
    expect(out.u).toBeCloseTo(p.px, 9);
    expect(out.x + (p.rw + p.shaft / 2) * out.u).toBeCloseTo(640, 6);
    expect(roomAt(p, out, 7, out.x + (roomX(p, 3) + 5) * out.u, 400)).toBe(3);
    expect(roomAt(p, out, 7, 640, 400)).toBeUndefined(); // the stair
    expect(nearestRoom(p, 7, middleOf(p, 3) + 3)).toBe(3);
    for (let i = 0; i < 7; i++) expect(panWithin(p, 7, -240, middleOf(p, i))).toBe(middleOf(p, i)); // every room can be brought to the middle
    expect(panWithin(p, 7, -240, -1e6)).toBeLessThan(0);
  });

  it.each(SCREENS)('%i x %i at %d: looked up at as far as it goes, its ridge is clear of the little house', (W, H, dpr) => {
    const p = planFor(W, H, dpr);
    for (const under of [0, 190, 250]) {
      const look = lookFrom(p, W, H, 0, panWithin(p, 7, -200, -1e6, under), 1);
      expect(look.y - 200 * look.u).toBeGreaterThan(under - look.u) /* a drawn pixel */;
    }
  });
});

describe('the painted house', () => {
  const tints = ['#7ab8f5', '#8a8aff', '#e08b3e'];
  it('is as wide as the screen and has a place for every room, above and below ground', () => {
    for (const [W, H, dpr, n, ground] of [[1280, 800, 1, 3, 1], [390, 844, 2, 1, 1], [390, 844, 2, 3, 2], [844, 390, 3, 2, 2]] as const) {
      const p = planFor(W, H, dpr);
      const h = paintHouse(p, tints.slice(0, n), ground);
      expect(h.w).toBe(p.vw);
      expect(h.data).toHaveLength(h.w * h.h * 4);
      expect(h.y0 + roomY(p, n - 1) + p.rh).toBeLessThan(h.h);
      expect(h.ridge).toBeGreaterThan(0);
    }
  });
});
