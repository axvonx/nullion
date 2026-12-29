/** Layer `uarch`: Out-of-order μops, branch predictors and L1/L2/L3 cache banks. */
import { drivers } from './drivers';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const uarch: LayerArt = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Microarchitecture',
  blurb: text('layers.uarch.blurb'),
  palette: 'blueprint',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#58c4f0',
    hi: '#dff6ff',
    tint: 'rgba(88, 196, 240, 0.14)',
    border: 'rgba(88, 196, 240, 0.38)',
    anim: 'scan',
    icon: drivers.stackTheme.icon,
  },

  sound: {
    timbre: { wave: 'square', filterHz: 5400, q: 1.2, gainScale: 0.82, reverbWet: 0.06, short: true },
    critterCall: (snd, t, p) => {
      snd.voice({ freq: 1320, at: t, dur: 0.022, wave: 'square', gain: 0.17, pan: p, reverb: 0.05 });
    },
  },
};
