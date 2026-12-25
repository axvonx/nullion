import { mountStage } from './stage.js'; import { SIX, SEVEN, rank, LABEL } from './items.js'; import a, { cell as ca } from './a.js'; import b, { cell as cb } from './b.js'; import c, { cell as cc } from './c.js';
export const DIR = { a, b, c }, CELL = { a: ca, b: cb, c: cc }; export { SIX, SEVEN, rank };
/** only: show just these items (by index); seven: the row of seven tiers. */
export function mount(canvas, dir, { only = null, seven = false, cols = 3, labels = false } = {}) { const items = seven ? SEVEN : only ? only.map((i) => SIX[i]) : SIX, n = Math.min(cols, items.length); return Object.assign(mountStage(canvas, DIR[dir](items, n, labels ? LABEL : 0)), { items, cols: n }); }

/** How tall the picture must be for a width, in the page's own pixels. */
export const tall = (dir, w) => { const c = CELL[dir]; return dir === 'c' ? (w * 2 * (c.h + 0.36) * 0.95) / (3 * c.w) : (w * (2 * (c.h + LABEL) + (dir === 'a' ? 0.36 : 0))) / (3 * c.w + (dir === 'a' ? 0.34 : 0)); };
/** The game's own pixel on a screen (src/render/cursor-geom.ts). */
export const pixel = (w, h) => Math.max(2, Math.min(Math.round(h / 270), Math.floor(w / 240)));
