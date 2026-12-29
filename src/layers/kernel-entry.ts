/** Layer `kernel-entry`: The syscall gate, seccomp checks and VFS facade into Ring 0. */
import { kernel } from './kernel';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const kernelEntry: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/System_call',
  blurb: text('layers.kernel-entry.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
  sound: {
    timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
    critterCall: kernel.sound.critterCall,
  },
};
