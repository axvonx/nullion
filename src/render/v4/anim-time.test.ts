import { describe, expect, it } from 'vitest';
import { LAYER_ART } from '../../layers';
import type { LayerId } from '../../core/layers';
import { Pen, setPaint, type Ctx, type EntityDef } from './kit';

// Every prop animation must draw at any clock value, negative included: a `Math.floor(t * k) % n` index goes negative
// when t < 0 and reads past its colour list (2026-12-20: the Kernel's semaphore crashed the game at ?depth=18&seed=7).
const TIMES = [-1234.56, -37.3, -2.5, -0.7, -0.01, 0, 0.01, 0.5, 1.99, 13.7, 600.25, 86399.9];

// A context that accepts every drawing call and records nothing: the test is about the pen's colour lookups.
const gradient = { addColorStop: () => undefined };
const ctx = new Proxy({} as Ctx, {
  get: (_t, k) => (k === 'canvas' ? { width: 64, height: 64 } : typeof k === 'string' && /^create\w*Gradient$/.test(k) ? () => gradient : () => undefined),
  set: () => true,
});

describe('prop animations', () => {
  const cases: [LayerId, EntityDef][] = [];
  for (const [id, art] of Object.entries(LAYER_ART) as [LayerId, (typeof LAYER_ART)[LayerId]][]) {
    const lib = art.library;
    for (const def of [...lib.own, ...lib.anchors, ...(lib.events ?? [])]) if (def.anim) cases.push([id, def]);
  }

  it('finds animated props to test', () => {
    expect(cases.length).toBeGreaterThan(20);
  });

  it.each(cases.map(([id, def]) => [`${id}/${def.id}`, id, def] as const))('%s draws at negative and large times', (_name, id, def) => {
    setPaint(LAYER_ART[id].palette, undefined);
    const pen = new Pen();
    for (let v = 0; v < def.sizes.length; v++) {
      const [w, h] = def.sizes[v]!;
      for (const flip of [false, true]) for (const t of TIMES) def.anim!(pen.at(ctx, 0, 0, w, flip, 1), w, h, v, t);
    }
  });
});
