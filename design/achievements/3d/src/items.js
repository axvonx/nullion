// The six achievements every direction shows, in the same places. `say` is the plain condition, never a name: names are the owner's.
import { TIERS } from './stage.js';
export const SIX = [
  { id: 'syscall', tier: 'off-by-one', say: 'Cross the syscall boundary' }, { id: 'ring-1', tier: 'leak', say: 'Reach Ring −1' }, { id: 'perfect', tier: 'bitflip', say: 'A perfect day' },
  { id: 'seven', tier: 'womm', say: 'Seven Off-by-ones in a day' }, { id: 'thirty', tier: 'leak', say: '30 dailies in a row' }, { id: 'manual', tier: 'leak', say: 'Log a whole layer' },
];
export const SEVEN = TIERS.map((tier) => ({ id: 'plain', tier, say: '' }));
export const rank = (t) => TIERS.indexOf(t);
/** Where item i stands in a grid of cols, cells w by h, centred on 0, 0. */
export const LABEL = 0.6; // room under each thing for its two short lines, in the menu
export const place = (i, n, cols, w, h) => { const rows = Math.ceil(n / cols), c = i % cols, r = (i / cols) | 0; return [(c - (cols - 1) / 2) * w, ((rows - 1) / 2 - r) * h]; };
