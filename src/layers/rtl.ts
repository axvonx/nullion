/** Layer `rtl`: NAND gates, flip-flops and the clock tree pulsing in lockstep. */
import { text } from '#src/text';
import type { LayerArt } from './types';
import { uarch } from './uarch';

export const rtl: LayerArt = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Register-transfer_level',
  blurb: text('layers.rtl.blurb'),
  palette: 'blueprint',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#48b4e6',
    hi: '#d8f4ff',
    tint: 'rgba(72, 180, 230, 0.14)',
    border: 'rgba(72, 180, 230, 0.38)',
    anim: 'tick',
    icon: [
      '##       ',
      '  #####  ',
      '  #    # ',
      '  # ++  #',
      '  # + + #',
      '  # ++  #',
      '  #    # ',
      '  #####  ',
      '##       ',
    ],
  },

  sound: {
    timbre: { wave: 'square', filterHz: 5400, q: 1.2, gainScale: 0.82, reverbWet: 0.06, short: true },
    critterCall: uarch.sound.critterCall,
  },
};
