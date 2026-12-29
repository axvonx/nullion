/** Layer `ring-1`: The hypervisor, running whole operating systems as guests. */
import { text } from '#src/text';
import type { LayerArt } from './types';

export const ringMinus1: LayerArt = {
  family: 'ring-1',
  wiki: 'https://en.wikipedia.org/wiki/Hypervisor',
  blurb: text('layers.ring-1.blurb'),
  palette: 'ice',
  form: 'hyper',
  cursor: 'bit',
  stackTheme: {
    accent: '#3c82c8',
    hi: '#bae6ff',
    tint: 'rgba(60, 130, 200, 0.13)',
    border: 'rgba(60, 130, 200, 0.36)',
    anim: 'pulse',
    icon: [
      '#### ####',
      '#  # #  #',
      '# +# #+ #',
      '#  # #  #',
      '#### ####',
      '  .   .  ',
      '#########',
      '# +   + #',
      '#########',
    ],
  },

  sound: {
    timbre: { wave: 'pulse25', filterHz: 1500, q: 2.4, gainScale: 0.82, reverbWet: 0.32 },
    critterCall: (snd, t, p) => {
      // Twin mirror-wisps: stereo-crossing detuned FM shimmer (left ↔ right)
      snd.fmVoice({ carrierHz: 440, modRatio: 2, modIndex: 110, at: t, dur: 0.16, gain: 0.18, pan: p, toPan: -p, swell: true });
      snd.fmVoice({ carrierHz: 447, modRatio: 2, modIndex: 110, at: t + 0.04, dur: 0.16, gain: 0.16, pan: -p, toPan: p, swell: true });
    },
    artifact: (snd, t) => {
      // Faint stereo-echoing dual-voice VM mirror ping
      snd.fmVoice({ carrierHz: 440, modRatio: 2, modIndex: 90, at: t, dur: 0.12, gain: 0.06, pan: -0.65, swell: true });
      snd.fmVoice({ carrierHz: 447, modRatio: 2, modIndex: 90, at: t + 0.09, dur: 0.12, gain: 0.05, pan: 0.65, swell: true });
    },
    cross: (snd, t) => {
      snd.fmVoice({ carrierHz: 440, modRatio: 2, modIndex: 140, at: t, dur: 0.32, gain: 0.24, pan: -0.6, toPan: 0.6, swell: true });
      snd.fmVoice({ carrierHz: 448, modRatio: 2, modIndex: 140, at: t + 0.03, dur: 0.32, gain: 0.24, pan: 0.6, toPan: -0.6, swell: true });
    },
  },
};
