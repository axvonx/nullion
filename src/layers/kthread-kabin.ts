/** Layer `kthread-kabin`: 1978 · Cozy timber cabin where off-duty kworkers chop workqueue logs by a softirq hearth. */
import { kernel } from './kernel';
import { text } from '../text';
import type { LayerArt } from './types';

export const kthreadKabin: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Thread_(computing)',
  blurb: text('layers.kthread-kabin.blurb'),
  palette: 'rgb4',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: {
    accent: '#e88438',
    hi: '#fff4b8',
    tint: 'rgba(232, 132, 56, 0.16)',
    border: 'rgba(232, 132, 56, 0.44)',
    anim: 'blink',
    icon: [
      '    #    ',
      '   ###   ',
      '  #####  ',
      ' ####### ',
      '#########',
      ' #     # ',
      ' # +++ # ',
      ' # +#+ # ',
      ' ####### ',
    ],
  },
  sound: {
    timbre: { wave: 'triangle', filterHz: 2000, q: 1.4, gainScale: 0.8, reverbWet: 0.28 },
    critterCall: kernel.sound.critterCall,
  },
};
