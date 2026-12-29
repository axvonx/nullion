/** Layer `ring-2`: System Management Mode, which can pause everything above it. */
import { text } from '#src/text';
import type { LayerArt } from './types';

export const ringMinus2: LayerArt = {
  family: 'ring-2',
  wiki: 'https://en.wikipedia.org/wiki/System_Management_Mode',
  blurb: text('layers.ring-2.blurb'),
  palette: 'gray',
  form: 'smm',
  cursor: 'bit',
  stackTheme: {
    accent: '#b8b8c0',
    hi: '#f0f0f5',
    tint: 'rgba(184, 184, 192, 0.12)',
    border: 'rgba(184, 184, 192, 0.36)',
    // Ring −2 freezes time: intentionally static.
    anim: 'none',
    icon: [
      '  #####  ',
      ' #     # ',
      '#   +   #',
      '#   +   #',
      '#   +++ #',
      '#       #',
      '#       #',
      ' #     # ',
      '  #####  ',
    ],
  },
  frozenTime: true,
  sound: {
    timbre: { wave: 'pulse25', filterHz: 1300, q: 2.2, gainScale: 0.8, reverbWet: 0 },
    cross: (snd, t) => {
      snd.voice({ freq: 380, toFreq: 48, at: t, dur: 0.14, wave: 'square', filterHz: 1400, toFilterHz: 240, gain: 0.34, reverb: 0 });
      snd.noiseBurst({ at: t + 0.12, dur: 0.025, type: 'highpass', filterHz: 2600, gain: 0.28, reverb: 0 });
    },
  },
};
