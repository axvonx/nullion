/** Layer `kernel-vfs`: one read() meets the virtual file system, which finds the file and hands it to its filesystem. */
import { text } from '#src/text';
import { kernel } from './kernel';
import { kernelEntry } from './kernel-entry';
import type { LayerArt } from './types';

export const kernelVfs: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Virtual_file_system',
  blurb: text('layers.kernel-vfs.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
  sound: {
    timbre: kernelEntry.sound.timbre,
    critterCall: kernel.sound.critterCall,
    // A pipe valve opening, then the fifth Ab-Eb: the lookup lands.
    cross: (k, t) => {
      k.noiseBurst({ at: t, dur: 0.12, type: 'bandpass', filterHz: 300, q: 1.5, gain: 0.4 });
      k.thud(t, 110, 55, 0.25, 0.4);
      k.voice({ freq: 207.65, at: t + 0.14, dur: 0.09, wave: 'square', gain: 0.1, filterHz: 2600 });
      k.voice({ freq: 311.13, at: t + 0.24, dur: 0.12, wave: 'square', gain: 0.1, filterHz: 2600 });
    },
    // The capsule seating in its flange: a dull clunk and one note of the layer's chord.
    setpiece: (k, t, pan) => {
      k.thud(t, 140, 70, 0.25, 0.25);
      k.noiseBurst({ at: t, dur: 0.05, type: 'bandpass', filterHz: 2000, q: 1.5, gain: 0.12, pan });
      const notes = [207.65, 261.63, 311.13, 392];
      k.voice({ freq: notes[Math.floor(Math.random() * 4)]! * 2, at: t + 0.12, dur: 0.08, wave: 'square', gain: 0.06, filterHz: 2600, pan });
    },
  },
};
