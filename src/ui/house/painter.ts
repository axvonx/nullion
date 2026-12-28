import type { Plan } from './layout';
import { sheet } from './canvas';
import { paintHouse, type Painted } from './paint';

/** The painted house as a picture, and where things are in it. */
export interface BigHouse extends Omit<Painted, 'data'> {
  readonly c: HTMLCanvasElement;
}

function hang(p: Painted): BigHouse {
  const [c, g] = sheet(p.w, p.h);
  const im = g.createImageData(p.w, p.h);
  im.data.set(p.data);
  g.putImageData(im, 0, 0);
  return { c, w: p.w, h: p.h, x0: p.x0, y0: p.y0, ridge: p.ridge, smoke: p.smoke, scale: p.scale };
}

/** Have the house painted, beside the page where there are workers. `then` is not called once it has been called off (the function returned). */
export function paintAhead(plan: Plan, tints: string[], ground: number, then: (h: BigHouse) => void): () => void {
  if (typeof Worker === 'undefined') {
    then(hang(paintHouse(plan, tints, ground)));
    return () => undefined;
  }
  const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module', name: 'house' });
  w.onmessage = (e: MessageEvent<Painted>) => {
    w.terminate();
    then(hang(e.data));
  };
  w.onerror = (e) => {
    w.terminate();
    console.error(new Error(`house: its worker broke, so the page paints it: ${e.message}`));
    then(hang(paintHouse(plan, tints, ground)));
  };
  w.postMessage({ plan, tints, ground });
  return () => w.terminate();
}
