/** Layer `bytecode`: Parsed syntax trees and virtual instructions before execution. */
import { runtime } from './runtime';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const bytecode: LayerArt = {
  family: 'runtime',
  wiki: 'https://en.wikipedia.org/wiki/Bytecode',
  blurb: text('layers.bytecode.blurb'),
  palette: 'rgb6',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#a98cff',
    hi: '#ffd56b',
    tint: 'rgba(169, 140, 255, 0.14)',
    border: 'rgba(169, 140, 255, 0.36)',
    anim: 'pulse',
    icon: [
      '   +++   ',
      '    #    ',
      '  #####  ',
      '  #   #  ',
      ' ##   ## ',
      '  #   #  ',
      ' + # # + ',
      '   # #   ',
      '  +   +  ',
    ],
  },

  sound: {
    timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
    critterCall: runtime.sound.critterCall,
  },
};
