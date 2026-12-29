/** Layer `ring-3`: The Intel Management Engine, a hidden computer inside your computer. */
import { text } from '#src/text';
import type { LayerArt } from './types';

export const ringMinus3: LayerArt = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Intel_Management_Engine',
  blurb: text('layers.ring-3.blurb'),
  palette: 'onebit',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#e8eeff',
    hi: '#ffffff',
    tint: 'rgba(232, 238, 255, 0.12)',
    border: 'rgba(232, 238, 255, 0.42)',
    anim: 'beat',
    icon: [
      '    #    ',
      '  #####  ',
      ' #     # ',
      ' # +++ # ',
      '## + + ##',
      ' # +++ # ',
      ' #     # ',
      '  #####  ',
      '    #    ',
    ],
  },
  sound: {
    timbre: { wave: 'square', filterHz: 6000, q: 0.7, gainScale: 0.88, reverbWet: 0, short: true },
    critterCall: (snd, t, p) => {
      // Stark 1-bit piezo bit-mote snap
      snd.voice({ freq: Math.random() > 0.5 ? 1760 : 880, at: t, dur: 0.02, wave: 'square', gain: 0.19, pan: p, crush: true, reverb: 0 });
    },
    artifact: (snd, t, pan) => {
      // Stark 1-bit piezo micro-snap / bit-flip tick
      snd.voice({ freq: Math.random() > 0.5 ? 1760 : 880, at: t, dur: 0.018, wave: 'square', gain: 0.065, pan, crush: true, reverb: 0 });
    },
    cross: (snd, t) => {
      snd.noiseBurst({ at: t, dur: 0.02, type: 'highpass', filterHz: 4000, gain: 0.3, crush: true, reverb: 0 });
      snd.voice({ freq: 1760, at: t, dur: 0.045, wave: 'square', gain: 0.32, attack: 0.001, reverb: 0 });
      snd.voice({ freq: 880, at: t + 0.06, dur: 0.035, wave: 'square', gain: 0.26, attack: 0.001, reverb: 0 });
    },
  },
};
