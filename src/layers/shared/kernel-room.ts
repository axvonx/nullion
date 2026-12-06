/** The machine room the Endless kernel layers split from Kernel Core share (docs/art-style.md S6). */
import { tiled, vgrad, vis } from '../../render/art-common';
import { enforce } from '../../core/enforce';
import type { LayerId } from '../../core/layers';
import type { EntityDef } from '../../render/v4/kit';
import type { LayerArt, SetpieceEnv } from '../types';
import { KWALL, R, rect } from './draw-kit';

export const K = '#000000';
export const G = '#555555';
export const L = '#aaaaaa';

/** Steam manifolds across the top and bottom of the band, their brackets in the layer's accent. */
export function room(e: SetpieceEnv, accent: string) {
  const { ctx, W, top, bot } = e;
  for (const py of [top + 4, bot - 12]) {
    rect(ctx, 0, py, W, 7, G);
    rect(ctx, 0, py + 5, W, 2, K);
    for (let x = 20; x < W; x += 40) rect(ctx, x, py - 2, 4, 11, accent);
  }
}

export function pipeV(ctx: CanvasRenderingContext2D, x: number, y0: number, y1: number, w: number, col: string) {
  rect(ctx, x, y0, w, y1 - y0, col);
  rect(ctx, x, y0, 1, y1 - y0, L);
  rect(ctx, x + w - 1, y0, 1, y1 - y0, K);
}

export function pipeH(ctx: CanvasRenderingContext2D, x0: number, x1: number, y: number, h: number, col: string) {
  rect(ctx, x0, y, x1 - x0, h, col);
  rect(ctx, x0, y, x1 - x0, 1, L);
  rect(ctx, x0, y + h - 1, x1 - x0, 1, K);
}

/** The kernel wall with a wash of the layer's accent (`rgb` as "r,g,b") at the top of the band. */
export function kernelBackground(rgb: string): LayerArt['background'] {
  return (ctx, b, { entities }) => {
    const [y0, y1] = vis(b);
    tiled(ctx, KWALL(), 0, y0, b.w, y1 - y0, 0, R(b.top * 0.5));
    vgrad(ctx, b, b.top, b.top + 60, [
      [0, `rgba(${rgb},0.28)`],
      [1, `rgba(${rgb},0)`],
    ]);
    entities();
  };
}

/** Two feet under a body that ends at row y (rule 6: grounded). */
export function feet(p: Parameters<EntityDef['draw']>[0], x0: number, x1: number, y: number, col: string) {
  p.r(x0, y, 2, 1, col);
  p.r(x1 - 1, y, 2, 1, col);
}

/** A renamed copy of another layer's entity, as `Borrow` makes them, for an anchor (borrowing covers only props). */
export function copyEntity(from: LayerArt, fromLayer: LayerId, id: string, prefix: string): EntityDef {
  const d = [...from.library.own, ...from.library.anchors].find((x) => x.id === id);
  enforce(d, `kernel-room: ${fromLayer} has no entity '${id}'`);
  return { ...d, id: `${prefix}-${d.id}`, copyOf: { layer: fromLayer, id: d.id } };
}
