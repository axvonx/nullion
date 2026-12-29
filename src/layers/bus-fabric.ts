/** Layer `bus-fabric`: PCIe lanes, DMA rings and memory-mapped I/O crisscrossing the board. */
import { drivers } from './drivers';
import { text } from '#src/text';
import type { LayerArt } from './types';

export const busFabric: LayerArt = {
  family: 'drivers',
  wiki: 'https://en.wikipedia.org/wiki/PCI_Express',
  blurb: text('layers.bus-fabric.blurb'),
  palette: 'cga4',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: drivers.stackTheme,
  sound: {
    timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
    critterCall: drivers.sound.critterCall,
  },
};
