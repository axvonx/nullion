/** Layer `jit`: Just-in-time compilers forging hot loops into native machine code. */
import { runtime } from './runtime';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const jit: LayerArt = {
  family: 'runtime',
  wiki: 'https://en.wikipedia.org/wiki/Just-in-time_compilation',
  blurb: text('layers.jit.blurb'),
  palette: 'rgb6',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#ff8a4c',
    hi: '#fff078',
    tint: 'rgba(255, 138, 76, 0.15)',
    border: 'rgba(255, 138, 76, 0.4)',
    anim: 'beat',
    icon: [
      '    ###  ',
      '   ###   ',
      '  ###    ',
      ' +++++++ ',
      '    ###  ',
      '   ###   ',
      '  ##     ',
      ' #       ',
      '         ',
    ],
  },

  sound: {
    timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
    critterCall: runtime.sound.critterCall,
  },
};
