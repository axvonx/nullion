/** Layer `kernel-sched`: the scheduler, where the reader sleeps until the disk answers and another task runs. */
import { text } from '#src/text';
import { kernel } from './kernel';
import type { LayerArt } from './types';

export const kernelSched: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Scheduling_(computing)',
  blurb: text('layers.kernel-sched.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
  sound: {
    timbre: kernel.sound.timbre,
    critterCall: kernel.sound.critterCall,
    // Two clock ticks, then the F an octave up: the reader goes to sleep.
    cross: (k, t) => {
      k.noiseBurst({ at: t, dur: 0.03, type: 'bandpass', filterHz: 2500, q: 8, gain: 0.25 });
      k.noiseBurst({ at: t + 0.22, dur: 0.03, type: 'bandpass', filterHz: 1800, q: 8, gain: 0.25 });
      k.voice({ freq: 349.23, at: t + 0.45, dur: 0.9, wave: 'sine', gain: 0.1 });
      k.voice({ freq: 698.46, at: t + 0.45, dur: 0.5, wave: 'sine', gain: 0.03 });
    },
    // A car passing: the escapement's soft tick.
    setpiece: (k, t, pan) => {
      k.noiseBurst({ at: t, dur: 0.04, type: 'bandpass', filterHz: 1100, q: 5, gain: 0.16, pan });
    },
  },
};
