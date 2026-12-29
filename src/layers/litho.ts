/** Layer `litho`: 13.5nm EUV interference fringes etched into crystalline silicon. */
import { ringMinus3 } from './ring-3';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const litho: LayerArt = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Photolithography',
  blurb: text('layers.litho.blurb'),
  palette: 'euv',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#9a68f0',
    hi: '#f4ecff',
    tint: 'rgba(154, 104, 240, 0.14)',
    border: 'rgba(154, 104, 240, 0.38)',
    anim: 'scan',
    icon: ringMinus3.stackTheme.icon,
  },

  sound: {
    timbre: { wave: 'sine', filterHz: 2600, q: 1.2, gainScale: 0.76, reverbWet: 0.38 },
    critterCall: (snd, t, p) => {
      const f = 880 + Math.random() * 320;
      snd.voice({ freq: f, toFreq: f * 1.12, at: t, dur: 0.14, wave: 'sine', gain: 0.16, pan: p, reverb: 0.35 });
    },
  },
};
