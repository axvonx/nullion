/** Layer `kernel-arch`: Interrupt controllers, spinlocks, RCU and raw hardware bridges. */
import { kernel } from './kernel';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const kernelArch: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Interrupt_descriptor_table',
  blurb: text('layers.kernel-arch.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
  sound: {
    timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
    critterCall: kernel.sound.critterCall,
  },
};
