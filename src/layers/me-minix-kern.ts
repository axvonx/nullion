/** Layer `me-minix-kern`: The message-passing microkernel deep inside the management core. */
import { kernel } from './kernel';
import { meMinixUser } from './me-minix-user';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const meMinixKern: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Minix',
  blurb: text('layers.me-minix-kern.blurb'),
  palette: 'amber',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: {
    accent: '#e08820',
    hi: '#ffd878',
    tint: 'rgba(224, 136, 32, 0.14)',
    border: 'rgba(224, 136, 32, 0.38)',
    anim: 'tick',
    icon: kernel.stackTheme.icon,
  },

  sound: {
    timbre: { wave: 'pulse12', filterHz: 3400, q: 2.6, gainScale: 0.78, reverbWet: 0.08, short: true },
    critterCall: meMinixUser.sound.critterCall,
  },
};
