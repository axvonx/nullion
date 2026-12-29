/** Layer `landauer`: The thermodynamic floor of computation: kT ln 2 per erased bit. */
import { ringMinus3 } from './ring-3';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const landauer: LayerArt = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Landauer%27s_principle',
  blurb: text('layers.landauer.blurb'),
  palette: 'abyss',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#9ce0ff',
    hi: '#ffffff',
    tint: 'rgba(156, 224, 255, 0.14)',
    border: 'rgba(156, 224, 255, 0.42)',
    anim: 'beat',
    icon: ringMinus3.stackTheme.icon,
  },
  sound: {
    timbre: { wave: 'sine', filterHz: 2600, q: 1.2, gainScale: 0.76, reverbWet: 0.38 },
    critterCall: (snd, t, p) => {
      const f = 110;
      snd.voice({ freq: f, toFreq: f * 1.12, at: t, dur: 0.14, wave: 'sine', gain: 0.16, pan: p, reverb: 0.35 });
    },
  },
};
