/** Layer `slab-spa`: 1994 · Misty cedar bathhouse of kmalloc caches, freelist pools & OOM steam vents. */
import { libraries } from './libraries';
import { text } from '../text';
import type { LayerArt } from './types';

export const slabSpa: LayerArt = {
  family: 'libraries',
  wiki: 'https://en.wikipedia.org/wiki/Slab_allocation',
  blurb: text('layers.slab-spa.blurb'),
  palette: 'full',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#5cc8c0',
    hi: '#d4f5f0',
    tint: 'rgba(92, 200, 192, 0.16)',
    border: 'rgba(92, 200, 192, 0.44)',
    anim: 'pulse',
    icon: [
      '  +   +  ',
      '   +   + ',
      '         ',
      '#########',
      '#+++++++#',
      '#+#+++#+#',
      '#########',
      ' #     # ',
      '#########',
    ],
  },
  sound: {
    timbre: { wave: 'sine', filterHz: 1800, q: 1.0, gainScale: 0.78, reverbWet: 0.45 },
    critterCall: libraries.sound.critterCall,
  },
};
