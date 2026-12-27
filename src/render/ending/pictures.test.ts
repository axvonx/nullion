import { existsSync } from 'node:fs';
import { expect, it } from 'vitest';
import { ENDLESS_LAYERS } from '../../core/layers';

it('every layer of Endless has its two pictures for the last screen (scripts/world3d/ending.mjs), and the screen its stand-ins', () => {
  const missing = [...ENDLESS_LAYERS.flatMap((l) => [`${l.id}-1024`, `${l.id}-1536`]), 'still-wide', 'still-phone'].filter((f) => !existsSync(`public/ending/${f}.webp`));
  expect(missing).toEqual([]);
});
