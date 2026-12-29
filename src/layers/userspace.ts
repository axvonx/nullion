/** Layer `userspace`: The operating system’s own programs and services. */
import { text } from '#src/text';
import type { LayerArt } from './types';

export const userspace: LayerArt = {
  family: 'userspace',
  wiki: 'https://en.wikipedia.org/wiki/User_space_and_kernel_space',
  blurb: text('layers.userspace.blurb'),
  palette: 'cga16',
  form: 'shell',
  cursor: 'block',
  stackTheme: {
    accent: '#5c85ff',
    hi: '#99d6ff',
    tint: 'rgba(92, 133, 255, 0.14)',
    border: 'rgba(92, 133, 255, 0.38)',
    anim: 'blink',
    icon: [
      '#########',
      '#       #',
      '# +     #',
      '#  +    #',
      '#   +   #',
      '#  +    #',
      '# + +++ #',
      '#       #',
      '#########',
    ],
  },
  sound: {
    timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
    critterCall: (snd, t, p) => {
      // Mischievous low crunchy daemon mutter / double chuckle
      const base = 175 + Math.random() * 45;
      snd.voice({ freq: base, toFreq: base * 0.82, at: t, dur: 0.055, wave: 'pulse12', filterHz: 1100, gain: 0.2, pan: p, crush: true });
      snd.voice({ freq: base * 1.15, toFreq: base * 0.9, at: t + 0.068, dur: 0.065, wave: 'pulse12', filterHz: 1200, gain: 0.18, pan: p, crush: true });
    },
    artifact: (snd, t, pan) => {
      // Rapid 2-pip bit-crushed IRQ / bus-trace packet burst + tiny static tick
      snd.noiseBurst({ at: t, dur: 0.016, type: 'bandpass', filterHz: 2400, gain: 0.06, pan, crush: true });
      snd.voice({ freq: 440 + Math.floor(Math.random() * 4) * 110, at: t, dur: 0.032, wave: 'pulse12', gain: 0.065, pan, crush: true });
      snd.voice({ freq: 660 + Math.floor(Math.random() * 3) * 90, at: t + 0.042, dur: 0.028, wave: 'pulse12', gain: 0.05, pan: -pan * 0.5, crush: true });
    },
  },
};
