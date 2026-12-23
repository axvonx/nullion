// Set d15 (cmos, litho): the recommended versions, with a symbol or effect added. The models are in part-*.js.
import { sketch } from '../lib/kit.js';
import { shufflers, hummer, turtle } from './part-c8.js';
import { stencil, drop, bunny } from './part-c9.js';
import { pane, top4 } from './part-b9.js';
import { ostrich } from './part-a5.js';
import { salamander, firefly } from './part-a10.js';

sketch('hole-queue-cmos--sign', shufflers, 1.38, 0.55, 0, 7);
sketch('hover-gate-cmos--sign', hummer, 1.6, 1.24, 0, 7);
sketch('tortoise-cmos--sign', turtle, 1.3, 0.98, 0, 7);
sketch('cm-antenna-cmos--sign', pane, 1.25, 0.95, 0, 7);
sketch('ostrich-cmos--sign', ostrich, 1.52, 1.04, 0, 6);
sketch('bunny-suit-litho--sign', bunny, 1.02, 0.82, 0, 6);
sketch('li-opc-litho--sign', stencil, 1.13, 0.6, 0, 6);
sketch('li-droplet-litho--sign', drop, 1.26, 0.98, 0, 6);
sketch('li-etcher-litho--sign', top4, 1.42, 1.14, 0, 7);
sketch('salamander-litho--sign', salamander, 1.3, 0.55, 0, 7);
sketch('firefly-litho--sign', firefly, 1.15, 0.75, 0, 4);
