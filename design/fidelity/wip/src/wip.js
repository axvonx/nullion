// NULLION_WIP.mount(canvas, { which: 'letters', reduced }) -> { resize(cssW, cssH), frame(seconds) -> ms, dispose() }
import { mountStage } from './stage.js'; import letters from './letters.js';
const ALL = { letters }; // the owner's pick, 2026-12-25; the other two stay in shaft.js and stairs.js
export function mount(canvas, { which, reduced = false }) { if (!(which in ALL)) throw new Error(`wip: no presentation ${which}`); return mountStage(canvas, ALL[which], { reduced }); }
