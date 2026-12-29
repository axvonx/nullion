/** Layer `runtime`: The engine that runs your code and tidies up its memory. */
import { text } from '#src/text';
import type { LayerArt } from './types';

export const runtime: LayerArt = {
  family: 'runtime',
  wiki: 'https://en.wikipedia.org/wiki/Runtime_system',
  blurb: text('layers.runtime.blurb'),
  palette: 'rgb6',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#8a8aff',
    hi: '#d0d0ff',
    tint: 'rgba(138, 138, 255, 0.14)',
    border: 'rgba(138, 138, 255, 0.36)',
    anim: 'pulse',
    icon: [
      '  #####  ',
      ' #     # ',
      '#  +#+  #',
      '# +   + #',
      '#  +#+  #',
      '#       #',
      ' # +++ # ',
      '  #####  ',
      '   # #   ',
    ],
  },

  sound: {
    timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
    critterCall: (snd, t, p) => {
      // Bouncy helper-blob upward boing / bloop
      const base = 360 + Math.random() * 90;
      snd.voice({ freq: base, toFreq: base * 1.75, at: t, dur: 0.095, wave: 'pulse25', filterHz: 2200, q: 2.2, gain: 0.21, pan: p });
      snd.voice({ freq: base * 1.5, at: t + 0.08, dur: 0.045, wave: 'triangle', gain: 0.15, pan: p });
    },
    artifact: (snd, t, pan) => {
      // Tiny rising GC spark / glassy FM micro-chime
      snd.fmVoice({ carrierHz: 520 + Math.random() * 240, toCarrierHz: 880, modRatio: 2.5, modIndex: 110, at: t, dur: 0.09, gain: 0.055, pan });
    },
  },
};
