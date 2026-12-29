import { describe, expect, it } from 'vitest';
import type { CursorForm } from '#src/render/cursor-geom';
import { HATS, iconLayout, ICON_H, ICON_W, type HatId } from './player-icon';

const FORMS: CursorForm[] = ['arrow', 'ibeam', 'block', 'underscore', 'bioscell', 'bit'];

describe('player icon layout', () => {
  it('fits every cursor form, breathing step and morph frame on the canvas without touching the brackets', () => {
    for (const form of FORMS)
      for (const bit of [0, 1] as const)
        for (const breathe of [0, 1] as const)
          for (const morph of [undefined, 0, 0.125, 0.25, 0.5, 0.75, 0.875])
            for (const hat of [undefined, ...(Object.keys(HATS) as HatId[])])
              expect(() => iconLayout({ form, bit, breathe, morph, ...(hat ? { hat } : {}) })).not.toThrow();
  });

  it('bumps the brackets outward mid-morph and throws six sparkles', () => {
    const rest = iconLayout({ form: 'arrow', bit: 1, breathe: 0, morph: undefined });
    const mid = iconLayout({ form: 'arrow', bit: 1, breathe: 0, morph: 0.5 });
    expect(rest.sparkles).toHaveLength(0);
    expect(mid.sparkles).toHaveLength(6);
    expect(mid.backing.w).toBeGreaterThan(rest.backing.w);
    expect(ICON_W).toBeGreaterThan(mid.backing.w);
    expect(ICON_H).toBeGreaterThan(mid.backing.h);
  });

  it('sits the underscore at the bottom of the box, like a text cell', () => {
    const u = iconLayout({ form: 'underscore', bit: 1, breathe: 0, morph: undefined });
    const a = iconLayout({ form: 'arrow', bit: 1, breathe: 0, morph: undefined });
    expect(u.sy + u.sprite.h).toBe(a.sy + a.sprite.h + 1);
  });
});
