/** Layer `ept`: Two-dimensional nested page tables and IOMMU quarantine gates. */
import { ringMinus1 } from './ring-1';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const ept: LayerArt = {
  family: 'ring-1',
  wiki: 'https://en.wikipedia.org/wiki/Second_Level_Address_Translation',
  blurb: text('layers.ept.blurb'),
  palette: 'teal',
  form: 'hyper',
  cursor: 'bit',
  stackTheme: { ...ringMinus1.stackTheme, accent: '#1c9c8e', hi: '#a0fcec', tint: 'rgba(28, 156, 142, 0.13)', border: 'rgba(28, 156, 142, 0.36)' },

  sound: {
    timbre: { wave: 'pulse25', filterHz: 1500, q: 2.4, gainScale: 0.82, reverbWet: 0.32 },
    critterCall: ringMinus1.sound.critterCall,
  },
};
