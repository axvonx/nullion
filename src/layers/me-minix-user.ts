/** Layer `me-minix-user`: A tiny hidden MINIX 3 userspace running even when your PC is off. */
import { text } from '#src/text';
import type { LayerArt } from './types';
import { userspace } from './userspace';

export const meMinixUser: LayerArt = {
  family: 'userspace',
  wiki: 'https://en.wikipedia.org/wiki/Minix_3',
  blurb: text('layers.me-minix-user.blurb'),
  palette: 'amber',
  form: 'shell',
  cursor: 'block',
  stackTheme: {
    accent: '#f0a830',
    hi: '#ffe090',
    tint: 'rgba(240, 168, 48, 0.14)',
    border: 'rgba(240, 168, 48, 0.38)',
    anim: 'blink',
    icon: userspace.stackTheme.icon,
  },

  sound: {
    timbre: { wave: 'pulse12', filterHz: 3400, q: 2.6, gainScale: 0.78, reverbWet: 0.08, short: true },
    critterCall: (snd, t, p) => {
      snd.voice({ freq: 920 + Math.random() * 240, toFreq: 680, at: t, dur: 0.04, wave: 'pulse12', gain: 0.17, pan: p, crush: true });
    },
  },
};
