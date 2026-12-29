/** Layer `kernel`: The core of the operating system, in charge of everything above. */
import { text } from '#src/text';
import type { LayerArt } from './types';
import { userspace } from './userspace';

export const kernel: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Kernel_(operating_system)',
  blurb: text('layers.kernel.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: {
    accent: '#ff5f56',
    hi: '#ffcf5c',
    tint: 'rgba(255, 95, 86, 0.15)',
    border: 'rgba(255, 95, 86, 0.42)',
    anim: 'tick',
    icon: [
      '   # #   ',
      ' # ### # ',
      ' ####### ',
      '###+++###',
      ' ##+ +## ',
      '###+++###',
      ' ####### ',
      ' # ### # ',
      '   # #   ',
    ],
  },
  sound: {
    timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
    critterCall: (snd, t, p) => {
      // Robotic thread-bot servo blip + crisp 2-pip IRQ chirp
      snd.fmVoice({ carrierHz: 480, toCarrierHz: 720, modRatio: 2.5, modIndex: 140, at: t, dur: 0.065, gain: 0.19, pan: p, crush: true });
      snd.voice({ freq: 880, at: t + 0.07, dur: 0.028, wave: 'pulse12', gain: 0.17, pan: p, crush: true });
    },
    artifact: userspace.sound.artifact,
    cross: (snd, t) => {
      snd.thud(t, 140, 50, 0.18, 0.42);
      snd.noiseBurst({ at: t, dur: 0.22, type: 'bandpass', filterHz: 2400, toFilterHz: 260, q: 2.2, gain: 0.36, crush: true });
    },
  },
};
