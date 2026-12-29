/** Layer `browser`: The DOM tree, CSS layout engine and GPU compositor framing your apps. */
import { application } from './application';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const browser: LayerArt = {
  family: 'application',
  wiki: 'https://en.wikipedia.org/wiki/Web_browser',
  blurb: text('layers.browser.blurb'),
  palette: 'full',
  form: 'gui',
  cursor: 'arrow',
  stackTheme: {
    accent: '#68a8f0',
    hi: '#d8ecff',
    tint: 'rgba(104, 168, 240, 0.14)',
    border: 'rgba(104, 168, 240, 0.36)',
    anim: 'scan',
    icon: [
      '#########',
      '#+++....#',
      '#########',
      '#   #   #',
      '# + # . #',
      '#   #   #',
      '# + # . #',
      '#   #   #',
      '#########',
    ],
  },
  sound: {
    timbre: { wave: 'triangle', filterHz: 5200, q: 0.8, gainScale: 1.0, reverbWet: 0.24 },
    critterCall: application.sound.critterCall,
  },
};
