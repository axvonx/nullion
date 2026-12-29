import { describe, expect, it } from 'vitest';
import { layersFor } from '#src/core/modes';
import { LETTERS } from './pixel-letters';

describe('the pixel face for layer names', () => {
  it('has a letter for everything in every layer name', () => {
    for (const mode of ['daily', 'endless'] as const)
      for (const l of layersFor(mode)) for (const ch of l.name.toUpperCase()) if (ch !== ' ') expect(LETTERS[ch], `${ch} in ${l.name}`).toBeDefined();
  });
});
