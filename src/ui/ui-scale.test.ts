import { describe, expect, it } from 'vitest';
import { backingScale, uiZoomFor } from './ui-scale';

describe('canvas backing scale under the UI zoom', () => {
  it('gives one backing pixel per device pixel, so zoomed pixel art is not stretched (the singularity foreground was)', () => {
    for (const [w, h, dpr] of [[1920, 1080, 1], [2560, 1440, 1], [3840, 2160, 1], [1440, 900, 2]] as const) {
      const zoom = uiZoomFor(w, h);
      const cssWidth = w / zoom; // what the canvas is sized to (toCss(innerWidth))
      expect(Math.round(cssWidth * backingScale(dpr, zoom))).toBe(w * dpr); // its backing store vs the screen
    }
  });
});
