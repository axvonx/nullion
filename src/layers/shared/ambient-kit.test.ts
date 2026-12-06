import { describe, expect, it } from 'vitest';
import { ALL_LAYER_IDS } from '../../core/layers';
import { LAYER_ART } from '..';
import type { AmbientEnv } from '../types';

/**
 * A layer's micro-foley (`sound.artifact`) only plays when its ambient animation calls `pulse` at something visible
 * (docs/sound.md). Six layers once had a foley recipe that nothing ever triggered; this keeps every recipe reachable.
 */
describe('ambient micro-foley', () => {
  const W = 480;
  const H = 300;
  const ctx = { fillRect() {}, globalAlpha: 1, fillStyle: '' } as unknown as CanvasRenderingContext2D;

  /** Run a layer's ambient particles (the scene draws 12) for `secs` of art time at 60 fps; count pulses in view. */
  function pulses(id: (typeof ALL_LAYER_IDS)[number], secs: number) {
    const ambient = LAYER_ART[id].ambient;
    let n = 0;
    const pulse = (x: number, y: number) => {
      expect(x >= -2 && x <= W + 2 && y >= -2 && y <= H + 2, `${id}: pulse at ${x},${y} is off screen`).toBe(true);
      n++;
    };
    for (let f = 0; f < secs * 60; f++) {
      const t = f / 60;
      for (let i = 0; i < 12; i++) {
        const s1 = (i * 0.37 + 0.11) % 1;
        const s2 = (i * 0.53 + 0.29) % 1;
        const s3 = (i * 0.71 + 0.43) % 1;
        ambient?.({ ctx, W, H, t, col: (h: string) => h, i, s1, s2, s3, pulse } as AmbientEnv);
      }
    }
    return n;
  }

  for (const id of ALL_LAYER_IDS) {
    if (!LAYER_ART[id].sound.artifact) continue;
    it(`${id}: its ambient animation asks for its foley`, () => {
      expect(pulses(id, 40), `${id} has sound.artifact but its ambient never calls pulse`).toBeGreaterThan(0);
    });
  }
});
