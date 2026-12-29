/** Layer `firmware`: Code built into the hardware that starts the machine. */
import { text } from '#src/text';
import type { LayerArt } from './types';

export const firmware: LayerArt = {
  family: 'firmware',
  wiki: 'https://en.wikipedia.org/wiki/Firmware',
  blurb: text('layers.firmware.blurb'),
  palette: 'green',
  form: 'bios',
  cursor: 'bioscell',
  stackTheme: {
    accent: '#4cd97b',
    hi: '#b8ffcf',
    tint: 'rgba(76, 217, 123, 0.13)',
    border: 'rgba(76, 217, 123, 0.38)',
    anim: 'blink',
    icon: [
      '#########',
      '#.......#',
      '#.#####.#',
      '#.# + #.#',
      '#.#+++#.#',
      '#.# + #.#',
      '#.#####.#',
      '#.......#',
      '#########',
    ],
  },
  sound: {
    timbre: { wave: 'square', filterHz: 4200, q: 1.0, gainScale: 0.84, reverbWet: 0.1 },
    critterCall: (snd, t, p) => {
      // Sentinel drone: distant miniature 1000 Hz POST ping + relay click
      snd.noiseBurst({ at: t, dur: 0.012, type: 'highpass', filterHz: 3200, gain: 0.16, pan: p, reverb: 0 });
      snd.voice({ freq: 1000, at: t + 0.012, dur: 0.045, wave: 'square', gain: 0.18, pan: p, reverb: 0.1 });
    },
    artifact: (snd, t, pan) => {
      // Distant miniature BIOS POST micro-beep or relay tick
      if (Math.random() > 0.4) {
        snd.voice({ freq: 1000, at: t, dur: 0.038, wave: 'square', gain: 0.06, pan, reverb: 0.1 });
      } else {
        snd.noiseBurst({ at: t, dur: 0.014, type: 'highpass', filterHz: 3200, gain: 0.07, pan, reverb: 0 });
      }
    },
    cross: (snd, t) => {
      snd.noiseBurst({ at: t, dur: 0.018, type: 'highpass', filterHz: 3000, gain: 0.22, reverb: 0 });
      snd.voice({ freq: 1000, at: t + 0.015, dur: 0.15, wave: 'square', gain: 0.34, attack: 0.002, reverb: 0.15 });
    },
  },
};
