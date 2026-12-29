import LOADING from 'virtual:writing/loading';
import { textOf } from '#src/text-of';

/** The loading screen's words, and only those: the whole catalog comes with the game. */
const { text } = textOf(LOADING);

export const skipText = () => text('loading.skip');

/** The time left. Nothing while the load has shown too little. */
export function timeLeft(ms: number | undefined): string {
  if (ms === undefined) return '';
  const s = ms / 1000;
  if (s > 75) return text('loading.left.long');
  const n = s > 20 ? Math.round(s / 5) * 5 : Math.max(1, Math.round(s));
  return n === 1 ? text('loading.left.one') : text('loading.left.some', { n });
}
