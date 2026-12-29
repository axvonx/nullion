/** Layer `vmm`: Virtual device models pretending to be disks, NICs and consoles. */
import { ringMinus1 } from './ring-1';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const vmm: LayerArt = {
  family: 'ring-1',
  wiki: 'https://en.wikipedia.org/wiki/Virtual_machine',
  blurb: text('layers.vmm.blurb'),
  palette: 'sodium',
  form: 'hyper',
  cursor: 'bit',
  stackTheme: { ...ringMinus1.stackTheme, accent: '#c4a020', hi: '#fff096', tint: 'rgba(196, 160, 32, 0.13)', border: 'rgba(196, 160, 32, 0.36)' },

  sound: {
    timbre: { wave: 'pulse25', filterHz: 1500, q: 2.4, gainScale: 0.82, reverbWet: 0.32 },
    critterCall: ringMinus1.sound.critterCall,
  },
};
