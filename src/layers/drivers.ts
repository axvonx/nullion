/** Layer `drivers`: The translators between the operating system and the hardware. */
import { text } from '#src/text';
import type { LayerArt } from './types';
import { userspace } from './userspace';

export const drivers: LayerArt = {
  family: 'drivers',
  wiki: 'https://en.wikipedia.org/wiki/Device_driver',
  blurb: text('layers.drivers.blurb'),
  palette: 'cga4',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: {
    accent: '#55ffff',
    hi: '#ff66ff',
    tint: 'rgba(85, 255, 255, 0.13)',
    border: 'rgba(85, 255, 255, 0.38)',
    anim: 'scan',
    icon: [
      '  # # #  ',
      ' ####### ',
      '##     ##',
      ' # +++ # ',
      '## + + ##',
      ' # +++ # ',
      '##     ##',
      ' ####### ',
      '  # # #  ',
    ],
  },
  sound: {
    timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
    critterCall: (snd, t, p) => {
      // Fast bus-beetle click-clack skitter
      for (let k = 0; k < 3; k++) {
        snd.noiseBurst({ at: t + k * 0.032, dur: 0.014, type: 'highpass', filterHz: 2800 + k * 400, gain: 0.17, pan: p, crush: true });
        snd.voice({ freq: 640 + k * 140, at: t + k * 0.032, dur: 0.02, wave: 'square', gain: 0.14, pan: p, crush: true });
      }
    },
    artifact: userspace.sound.artifact,
  },
};
