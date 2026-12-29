/** Layer `kernel-block`: the block layer, where a page-cache miss becomes bios queued for the disk. */
import { text } from '#src/text';
import { kernel } from './kernel';
import { kernelEntry } from './kernel-entry';
import type { LayerArt } from './types';

export const kernelBlock: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/I/O_scheduling',
  blurb: text('layers.kernel-block.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
  sound: {
    timbre: kernelEntry.sound.timbre,
    critterCall: kernel.sound.critterCall,
    // A latch, a heavy thud, then a short run of ticks: bios going down the queue.
    cross: (k, t) => {
      k.noiseBurst({ at: t, dur: 0.06, type: 'bandpass', filterHz: 900, q: 4, gain: 0.5 });
      k.thud(t, 98, 49, 0.25, 0.35);
      for (let i = 0; i < 6; i++) k.noiseBurst({ at: t + 0.08 + i * 0.03, dur: 0.025, type: 'bandpass', filterHz: 4200, q: 6, gain: 0.08 });
    },
    // A coupling: the clank, and the G-Bb of the bed on a buffer's ring.
    setpiece: (k, t, pan) => {
      k.noiseBurst({ at: t, dur: 0.05, type: 'bandpass', filterHz: 1600, q: 8, gain: 0.35, pan });
      k.noiseBurst({ at: t + 0.03, dur: 0.08, type: 'bandpass', filterHz: 700, q: 5, gain: 0.22, pan });
      for (const f of [196, 233.08]) k.voice({ freq: f, at: t, dur: 0.35, wave: 'sawtooth', gain: 0.04, filterHz: 1800, pan });
    },
  },
};
