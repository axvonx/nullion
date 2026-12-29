/** Layer `linker`: The dynamic linker resolving symbols and wiring shared objects together. */
import { libraries } from './libraries';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const linker: LayerArt = {
  family: 'libraries',
  wiki: 'https://en.wikipedia.org/wiki/Linker_(computing)',
  blurb: text('layers.linker.blurb'),
  palette: 'rgb4',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#d4a656',
    hi: '#fff0a6',
    tint: 'rgba(212, 166, 86, 0.14)',
    border: 'rgba(212, 166, 86, 0.36)',
    anim: 'blink',
    icon: [
      '###   ###',
      '# #   # #',
      '###+++###',
      '    +    ',
      '   +++   ',
      '    +    ',
      '###+++###',
      '# #   # #',
      '###   ###',
    ],
  },

  sound: {
    timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
    critterCall: libraries.sound.critterCall,
  },
};
