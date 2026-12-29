/** Layer `bandgap`: Valence and conduction bands where electrons tunnel through barriers. */
import { litho } from './litho';
import { ringMinus3 } from './ring-3';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const bandgap: LayerArt = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Band_gap',
  blurb: text('layers.bandgap.blurb'),
  palette: 'abyss',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#64bce6',
    hi: '#e6f8ff',
    tint: 'rgba(100, 188, 230, 0.14)',
    border: 'rgba(100, 188, 230, 0.38)',
    anim: 'pulse',
    icon: ringMinus3.stackTheme.icon,
  },

  sound: {
    timbre: { wave: 'sine', filterHz: 2600, q: 1.2, gainScale: 0.76, reverbWet: 0.38 },
    critterCall: litho.sound.critterCall,
  },
};
