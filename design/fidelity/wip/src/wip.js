// NULLION_WIP.mount(canvas, { which: 'letters' | 'shaft' | 'stairs', reduced }) -> { resize(cssW, cssH), frame(seconds) -> ms, dispose() }
import { mountStage } from './stage.js'; import letters from './letters.js'; import shaft from './shaft.js'; import stairs from './stairs.js';
const ALL = { letters, shaft, stairs };
export function mount(canvas, { which, reduced = false }) { if (!(which in ALL)) throw new Error(`wip: no presentation ${which}`); return mountStage(canvas, ALL[which], { reduced }); }
