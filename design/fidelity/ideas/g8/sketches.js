// Set g8: the juggler's sign says work, the dormouse and the herd are quicker, and the bunny suit has a rabbit in it.
import { sketch } from '../lib/kit.js';
import { juggler, HALF } from './part-juggler.js';
import { dmSched } from './part-dormouse.js';
import { sheep } from './part-sheep.js';

// play a loop in less time: `knots` are [seconds of the new loop, u of the old one]; the corners are rounded so speed changes are not felt
const quicker = (make, knots) => () => {
  const M = make(), secs = knots[knots.length - 1][0];
  const at = (s) => { const w = Math.floor(s / secs), t = s - w * secs; let i = 0; while (i < knots.length - 2 && t > knots[i + 1][0]) i++; const [a, x] = knots[i], [b, y] = knots[i + 1]; return w + x + (y - x) * (t - a) / (b - a); };
  return { ...M, tick(u) { let s = 0; for (let i = -4; i <= 4; i++) s += at(u * secs + i * 0.03); M.tick(((s / 9) % 1 + 1) % 1); } };
};

sketch('two-armed-juggler-kernel-mm--fix', juggler, HALF, 0.96, 0, 7);
// 10 s -> 6.8 s: most of the cut is from the two naps
sketch('dormouse-kernel-sched--fix', quicker(dmSched, [[0, 0], [0.7, 0.13], [1.8, 0.27], [2.45, 0.35], [3.55, 0.49], [4.65, 0.635], [5.8, 0.8], [6.8, 1]]), 1.6, 0.9, 0, 6.8);
// 7 s -> 5 s: shorter sleep and chewing
sketch('sheep-kernel-sched--fix', quicker(sheep, [[0, 0], [0.35, 0.09], [1.0, 0.2], [2.15, 0.4], [3.0, 0.62], [4.45, 0.87], [5.0, 1]]), 1.55, 0.35, 0, 5);
import { makeRabbit } from './part-bunny.js';
sketch('bunny-suit-litho--fix', makeRabbit('holes'), 1.28, 1.08, 0, 5.5);
