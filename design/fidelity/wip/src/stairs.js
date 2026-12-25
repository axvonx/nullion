// C, "Tea break": seen from above, the stairs go down into the dark and stop; the crew sits round the hole with a teapot.
import { M, bx, rod, grp, board, critter, hat, lamps, pool, fit, mixHex } from './stage.js';
import teapot from 'critter:teapot-418-browser'; import toad from 'critter:picky-toad-kernel-entry'; import idle from 'critter:idle-bot-kernel'; import cone from 'critter:full-windsock-internet'; import hen from 'critter:loading-hen-application';
import box from 'critter:unknown-device-drivers'; import raccoon from 'critter:raccoon-kernel';
export default function scene(s, tall) {
  const all = []; lamps(s, { at: [-5, 15, 8], to: [0, 0, 0.3], wide: 0.7, key: 4.8 });
  const add = (d, o) => { const c = critter(s, d, o); all.push(c); return c; };
  // the hole, B wide and L long, and the steps going down in it toward us from its far end; the last ones are missing
  const B = tall ? 2.6 : 3.4, L = tall ? 6.2 : 5.2, z0 = tall ? -2.9 : -2.1, z1 = z0 + L, N = tall ? 5 : 4, run = 0.66, rise = 0.36;
  pool(s, tall ? { at: [0, -0.2], rx: 6.4, rz: 8.6, hole: [-B / 2, B / 2, z0, z1] } : { at: [0, 0.3], rx: 10.5, rz: 6, hole: [-B / 2, B / 2, z0, z1] });
  const lip = M('hat', '#d8951c'); for (const x of [-1, 1]) bx(s, lip, 0.14, 0.14, L + 0.28, x * (B / 2 + 0.07), 0.05, z0 + L / 2); bx(s, lip, B, 0.14, 0.14, 0, 0.05, z1 + 0.07);
  for (let i = 0; i < N; i++) { const q = i / N, z = z0 + run * (i + 0.5), y = -rise * (i + 1); bx(s, M('wood', mixHex('#d59a62', '#000000', q)), B, 0.12, run + 0.06, 0, y + 0.06, z); bx(s, M('wood', mixHex('#6d3f2b', '#000000', q)), B, rise, 0.06, 0, y + rise / 2, z - run / 2);
    for (const x of [-1, 1]) bx(s, M('steel', mixHex('#36416a', '#000000', q)), 0.06, rise * (i + 1), run, x * (B / 2 + 0.03), y / 2, z); }
  const P = tall ? { cone: [-2.75, 0, -3.3], box: [2.85, 0, -3.0], teapot: [-2.95, 0, -0.4], toad: [2.7, 0, 0.1], raccoon: [-2.75, 0, 2.7], hen: [2.75, 0, 3.0], idle: [-0.1, 0, 5.1] }
    : { cone: [-6.2, 0, -1.6], teapot: [-3.85, 0, -0.3], raccoon: [-5.0, 0, 2.2], box: [3.5, 0, -1.3], hen: [6.1, 0, -1.2], toad: [3.3, 0, 2.0], idle: [5.8, 0, 2.0] };
  add(cone, { at: P.cone, size: tall ? 0.95 : 1.1, phase: 0.2 }); add(idle, { at: P.idle, size: 1.05 });
  add(teapot, { at: P.teapot, size: tall ? 0.95 : 1.1, yaw: 0.1 }).wear(hat(), [0, 0], { size: 0.34, sink: 0.2, turn: 0.4 });
  add(toad, { at: P.toad, size: 1.1, yaw: -0.5, phase: 0.3 }).wear(hat(), [-0.12, -0.1], { size: 0.3, turn: 0.8 });
  add(hen, { at: P.hen, size: 1.0, yaw: -0.3 }).wear(hat(), [0.45, -0.05], { size: 0.2, sink: 0.12, turn: 1.57 });
  add(box, { at: P.box, size: 1.05 });
  add(raccoon, { at: P.raccoon, size: 1.1, phase: 0.1 }).wear(hat('hatw'), [0.2, 0.1], { size: 0.22, turn: 1.0 });
  const b = board(s, ['ENDLESS NEEDS', 'MORE STAIRS'], tall ? 0.082 : 0.075, { edge: M('wood') }), y = tall ? 1.0 : 0.75, z = z0 - (tall ? 1.9 : 0.5); b.position.set(0, y, z); b.rotation.x = -0.3; for (const x of [-1, 1]) rod(s, M('wood'), [x * b.userData.w * 0.36, 0, z - 0.08], [x * b.userData.w * 0.36, y + 0.2, z - 0.1], 0.08);
  return { still: 1.4, tick(t) { all.forEach((c) => c.pose(t)); }, shot: (a, up) => fit(up ? { look: [0, 0, 0.2], w: 8.6, h: 13, pitch: 0.85 } : { look: [0, 0.35, 0.3], w: 15.6, h: 9.2, pitch: 0.72 }, a) };
}
