import { enforce } from '../../core/enforce';

export type Pen = CanvasRenderingContext2D;

export function sheet(w: number, h: number): [HTMLCanvasElement, Pen] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  enforce(g, 'house: no 2D canvas');
  g.imageSmoothingEnabled = false;
  return [c, g];
}

/** A filled block, in the units of a drawing `k` pixels to the unit. */
export const blocks =
  (g: Pen, k = 1) =>
  (x: number, y: number, w: number, h: number, c: string) => {
    g.fillStyle = c;
    g.fillRect(Math.round(x) * k, Math.round(y) * k, Math.round(w) * k, Math.round(h) * k);
  };
export type Block = ReturnType<typeof blocks>;
