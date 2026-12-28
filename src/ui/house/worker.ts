// Paints the big house beside the page: a quarter of a second on a laptop, a few times that on a phone.
import { paintHouse } from './paint';
import type { Plan } from './layout';

const here = self as unknown as { onmessage: ((e: MessageEvent<{ plan: Plan; tints: string[]; ground: number }>) => void) | null; postMessage(m: unknown, over: Transferable[]): void };
here.onmessage = (e) => {
  const p = paintHouse(e.data.plan, e.data.tints, e.data.ground);
  here.postMessage(p, [p.data.buffer]);
};
