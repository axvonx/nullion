/** Layer `smram`: Locked hardware-shielded memory invisible to the OS and hypervisor. */
import { ringMinus2 } from './ring-2';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const smram: LayerArt = {
  family: 'ring-2',
  wiki: 'https://en.wikipedia.org/wiki/System_Management_Mode',
  blurb: text('layers.smram.blurb'),
  palette: 'sepia',
  form: 'smm',
  cursor: 'bit',
  stackTheme: { ...ringMinus2.stackTheme, accent: '#b49c78', hi: '#f0e6d2', tint: 'rgba(180, 156, 120, 0.12)', border: 'rgba(180, 156, 120, 0.36)' },

  sound: {
    timbre: { wave: 'pulse25', filterHz: 1300, q: 2.2, gainScale: 0.8, reverbWet: 0 },
  },
};
