/**
 * Layer `kernel-mm`: memory management, where the read finds (or misses) the page cache. Endless's successor to
 * Daily's Kernel, whose looks and sounds it shares.
 */
import { text } from '#src/text';
import { kernel } from './kernel';
import type { LayerArt } from './types';

export const kernelMm: LayerArt = {
  ...kernel,
  wiki: 'https://en.wikipedia.org/wiki/Memory_management_(operating_systems)',
  blurb: text('layers.kernel-mm.blurb'),
  sound: {
    ...kernel.sound,
    // A low thud, then a riffle of pages.
    cross: (k, t) => {
      k.thud(t, 98, 49, 0.25, 0.4);
      for (let i = 0; i < 14; i++) k.noiseBurst({ at: t + 0.02 + i * 0.022, dur: 0.018, type: 'bandpass', filterHz: 3500, q: 3, gain: 0.12 });
    },
  },
};
