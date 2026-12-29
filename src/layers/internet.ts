/** Layer `internet`: Autonomous systems, BGP routes and undersea fiber above your machine. */
import { application } from './application';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const internet: LayerArt = {
  family: 'application',
  wiki: 'https://en.wikipedia.org/wiki/Border_Gateway_Protocol',
  blurb: text('layers.internet.blurb'),
  palette: 'full',
  form: 'gui',
  cursor: 'arrow',
  stackTheme: {
    accent: '#7cd4ff',
    hi: '#ffffff',
    tint: 'rgba(124, 212, 255, 0.14)',
    border: 'rgba(124, 212, 255, 0.36)',
    anim: 'pulse',
    icon: [
      '  #####  ',
      ' # + # # ',
      '#  # #  #',
      '#########',
      '#  # #  #',
      '#########',
      '#  # #  #',
      ' # # + # ',
      '  #####  ',
    ],
  },
  sound: {
    timbre: { wave: 'triangle', filterHz: 5200, q: 0.8, gainScale: 1.0, reverbWet: 0.24 },
    critterCall: application.sound.critterCall,
  },
};
