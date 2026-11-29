import { describe, expect, it } from 'vitest';
import { LAYERS } from '../../core/layers';
import { pixelScale } from '../cursor-geom';
import { EVENT_PROPS, withEvents } from './events';
import { placeForSpec, type WorldSpecV4 } from './world';

/** Daily-shaped bands and the scene's lanes (as in rarity-world.test.ts). */
function spec(seed: number, vw: number, events: readonly string[]): WorldSpecV4 {
  const scale = pixelScale(vw, Math.round(vw * 0.625));
  const W = Math.ceil(vw / scale);
  const cx = Math.round(W / 2);
  const consoleHalf = Math.ceil(Math.min(520, vw - 32) / 2 / scale) + 3;
  const heights = [184, 184, 192, 200, 216, 232, 248, 288, 424, 372];
  let y = 28;
  const bands = heights.map((h, i) => {
    const b = { top: i === 0 ? -140 : y, bottom: y + h, keepOut: [] };
    y += h;
    return b;
  });
  return {
    seed,
    scatterSeed: seed * 7919 + 1,
    W,
    bands,
    cursorLane: [cx - 16, cx + 16],
    panelLanes: [[cx - consoleHalf, cx + consoleHalf], [0, Math.ceil(80 / scale)], [W - Math.ceil(150 / scale), W]],
    events,
  };
}

const placedIds = (w: ReturnType<typeof placeForSpec>) => {
  const inLayer = new Set<string>();
  const anywhere = new Set<string>();
  w.forEach((pl, i) => {
    for (const e of [...pl.near, ...pl.far]) anywhere.add(e.def.id);
    for (const e of pl.near) inLayer.add(`${LAYERS[i]!.id}:${e.def.id}`);
  });
  return { inLayer, anywhere };
};

describe('event props (docs/events.md)', () => {
  const all = Object.entries(EVENT_PROPS).flatMap(([layer, list]) => (list ?? []).map((e) => ({ layer, ...e })));

  for (const vw of [390, 1280, 1920]) {
    it(`viewport ${vw}px: absent on an ordinary day, in their layer on their event's day`, () => {
      for (let d = 1; d <= 20; d++) {
        const off = placedIds(placeForSpec(spec(d, vw, [])));
        for (const e of all) expect(off.anywhere.has(e.def.id), `day ${d}: ${e.def.id} placed with no event`).toBe(false);
        const on = placedIds(placeForSpec(spec(d, vw, ['cyber-monday'])));
        for (const e of all.filter((x) => x.event === 'cyber-monday'))
          expect(on.inLayer.has(`${e.layer}:${e.def.id}`), `day ${d}: ${e.def.id} missing on Cyber Monday`).toBe(true);
      }
    });
  }

  it('composes with the rarity gate instead of replacing it', () => {
    const base = { absent: (_l: string, id: string) => id === 'x', required: () => ['y'] };
    const g = withEvents(base as never, ['cyber-monday']);
    expect(g.absent('application', 'x')).toBe(true);
    expect(g.absent('application', 'ev-cart-error')).toBe(false);
    expect(withEvents(base as never, []).absent('application', 'ev-cart-error')).toBe(true);
    expect(g.required('application')).toEqual(expect.arrayContaining(['y', 'ev-cart-error']));
  });
});
