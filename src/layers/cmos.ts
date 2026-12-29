/** Layer `cmos`: FinFET transistors, doped wells and stacked copper metal interconnects. */
import { firmware } from './firmware';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const cmos: LayerArt = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/CMOS',
  blurb: text('layers.cmos.blurb'),
  palette: 'wafer',
  form: 'raw',
  cursor: 'underscore',
  stackTheme: {
    accent: '#b478f0',
    hi: '#52d6da',
    tint: 'rgba(180, 120, 240, 0.14)',
    border: 'rgba(180, 120, 240, 0.38)',
    anim: 'pulse',
    icon: firmware.stackTheme.icon,
  },
  sound: {
    timbre: { wave: 'triangle', filterHz: 3200, q: 1.8, gainScale: 0.82, reverbWet: 0.18 },
    critterCall: (snd, t, p) => {
      snd.fmVoice({ carrierHz: 660, modRatio: 3.1, modIndex: 120, at: t, dur: 0.09, gain: 0.18, pan: p });
    },
  },
};
