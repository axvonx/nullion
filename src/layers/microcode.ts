/** Layer `microcode`: the core's own firmware, the ROM sequences behind complex instructions and the patches to them. */
import { text } from '#src/text';
import { drivers } from './drivers';
import type { LayerArt } from './types';
import { uarch } from './uarch';

export const microcode: LayerArt = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Microcode',
  blurb: text('layers.microcode.blurb'),
  palette: 'rose',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#d65cb4',
    hi: '#fac4ec',
    tint: 'rgba(214, 92, 180, 0.14)',
    border: 'rgba(214, 92, 180, 0.38)',
    anim: 'scan',
    icon: drivers.stackTheme.icon,
  },
  sound: {
    timbre: uarch.sound.timbre,
    critterCall: uarch.sound.critterCall,
    // A tape winding up to speed, the click of the slot, and the C pedal under an Ab: the patch is in.
    cross: (k, t) => {
      k.voice({ freq: 200, toFreq: 1400, at: t, dur: 0.45, wave: 'sawtooth', gain: 0.05, filterHz: 3000 });
      k.noiseBurst({ at: t + 0.46, dur: 0.02, type: 'bandpass', filterHz: 5000, q: 2, gain: 0.3 });
      k.voice({ freq: 65.41, at: t + 0.4, dur: 1.2, wave: 'triangle', gain: 0.15, filterHz: 300 });
      k.voice({ freq: 207.65, at: t + 0.5, dur: 0.6, wave: 'square', gain: 0.025, filterHz: 1200 });
    },
  },
};
