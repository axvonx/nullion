/** Layer `libraries`: Shared code every program leans on. */
import { runtime } from './runtime';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const libraries: LayerArt = {
  family: 'libraries',
  wiki: 'https://en.wikipedia.org/wiki/Library_(computing)',
  blurb: text('layers.libraries.blurb'),
  palette: 'rgb4',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#e08b3e',
    hi: '#ffe082',
    tint: 'rgba(224, 139, 62, 0.14)',
    border: 'rgba(224, 139, 62, 0.38)',
    anim: 'none',
    icon: [
      ' ##  ##  ',
      ' #+##+# #',
      ' ##  ##+#',
      ' ##  ## #',
      ' #+##+# #',
      ' ##  ##+#',
      ' ##  ## #',
      '#########',
      '.........',
    ],
  },
  sound: {
    timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
    critterCall: (snd, t, p) => {
      // Same blob vocabulary, toned down a few notes and softer
      const base = 260 + Math.random() * 60;
      snd.voice({ freq: base, toFreq: base * 1.45, at: t, dur: 0.105, wave: 'triangle', filterHz: 1400, q: 1.5, gain: 0.19, pan: p });
    },
    artifact: runtime.sound.artifact,
  },
};
