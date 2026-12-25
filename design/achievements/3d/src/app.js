import { mountStage, THREE } from './stage.js'; import { SIX, SEVEN, rank, LABEL } from './items.js'; import * as ERR from './error.js'; import * as GUARD from './guard.js'; import { LIGHT } from './light.js'; import g, { soldered, cell as cg } from './g.js';
export const DIR = { g2: soldered(true), g }, CELL = { g2: cg, g: cg }; export { SIX, SEVEN, rank, THREE, LIGHT, ERR, GUARD };
/** only: show just these items (by index); seven: the row of seven tiers, in this order (0 commonest). */
export function mount(canvas, dir, { list = null, only = null, seven = null, cols = 3, labels = false, w = 2.4 } = {}) { const items = list ?? (seven ? seven.map((i) => SEVEN[i]) : only ? only.map((i) => SIX[i]) : SIX), n = Math.min(cols, items.length); return Object.assign(mountStage(canvas, DIR[dir](items, n, labels ? LABEL : 0, w)), { items, cols: n }); }
/** How tall the picture must be for a width, in the page's own pixels. */
export const tall = (dir, w, { cols = 3, rows = 2, labels = true } = {}) => { const c = CELL[dir]; return (w * rows * (c.h + (labels ? LABEL : 0))) / (cols * c.w); };
/** The game's own pixel on a screen (src/render/cursor-geom.ts). */
export const pixel = (w, h) => Math.max(2, Math.min(Math.round(h / 270), Math.floor(w / 240)));
