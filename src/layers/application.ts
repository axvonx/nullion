/** Layer `application`: The apps you click, tap and type into. */
import { text } from '#src/text';
import type { LayerArt } from './types';

export const application: LayerArt = {
  family: 'application',
  wiki: 'https://en.wikipedia.org/wiki/Application_software',
  blurb: text('layers.application.blurb'),
  palette: 'full',
  form: 'gui',
  cursor: 'arrow',
  stackTheme: {
    accent: '#7ab8f5',
    hi: '#e8f4ff',
    tint: 'rgba(122, 184, 245, 0.14)',
    border: 'rgba(122, 184, 245, 0.36)',
    anim: 'blink',
    icon: [
      '#########',
      '#+.+....#',
      '#########',
      '#       #',
      '#  +++  #',
      '#  + +  #',
      '#  +++  #',
      '#       #',
      '#########',
    ],
  },
  sound: {
    timbre: { wave: 'triangle', filterHz: 5200, q: 0.8, gainScale: 1.0, reverbWet: 0.24 },
    critterCall: (snd, t, p) => {
      // Cheerful little 2–3 note pixel songbird chirp
      const base = 1180 + Math.random() * 260;
      snd.voice({ freq: base, toFreq: base * 1.32, at: t, dur: 0.055, wave: 'triangle', gain: 0.21, pan: p });
      snd.voice({ freq: base * 1.18, toFreq: base * 1.48, at: t + 0.065, dur: 0.065, wave: 'triangle', gain: 0.19, pan: p });
      if (Math.random() > 0.45) {
        snd.voice({ freq: base * 1.45, toFreq: base * 1.25, at: t + 0.14, dur: 0.05, wave: 'triangle', gain: 0.15, pan: p });
      }
    },
    artifact: (snd, t, pan) => {
      // Distant soft UI notification pop / gentle two-note triangle pip
      snd.voice({ freq: 784, at: t, dur: 0.05, wave: 'triangle', gain: 0.055, pan });
      if (Math.random() > 0.45) {
        snd.voice({ freq: 1046.5, at: t + 0.055, dur: 0.07, wave: 'triangle', gain: 0.045, pan });
      }
    },
  },
};
