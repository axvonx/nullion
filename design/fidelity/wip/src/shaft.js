// B, "More floors": the stack in section, floor under floor, the lowest one still being dug. One bucket goes down past all of them.
import { M, S, TAU, bx, rod, cyl, grp, board, critter, hat, lamps, fit, mixHex, THREE } from './stage.js';
import ant from 'critter:ant-libraries'; import suit from 'critter:bunny-suit-litho'; import porter from 'critter:three-dial-porter-microcode'; import moss from 'critter:moss-back-runtime'; import skater from 'critter:skate-bot-jit';
import sweeper from 'critter:night-sweeper-kernel-mm'; import mopper from 'critter:place-keeper-ring-2';
export default function scene(s, tall) {
  const all = [], G = tall ? 2.5 : 2.4, W = tall ? 3.55 : 4.3, X = tall ? 0 : 3.95, D = 1.5; lamps(s, { at: [-6, 4, 24], to: [0, tall ? -4 : -3, 0], wide: 0.6, key: 4.2, fill: 1.3, map: 2048 });
  const add = (d, o) => { const c = critter(s, d, { ...o, at: [X + o.at[0], o.at[1], o.at[2]] }); all.push(c); return c; };
  const dim = (c, k) => mixHex(c, '#05060c', k), floors = tall ? 5 : 4;
  const hole = -W + 0.75; // the bucket's way, at the left end of every floor
  for (let i = 0; i < floors; i++) { const y = -i * G, q = i / (floors - 0.4) * 0.85, last = i === floors - 1, x0 = hole + 0.65, x1 = last ? W * 0.45 : W;
    bx(s, M('steel', dim('#5d6b96', q)), x1 - x0, 0.26, D * 2, X + (x0 + x1) / 2, y - 0.13, 0); bx(s, M('orange', dim('#e8601c', q)), x1 - x0, 0.08, 0.04, X + (x0 + x1) / 2, y - 0.08, D + 0.02);
    if (last) for (let j = 0; j < 4; j++) rod(s, M('steel', '#7c8ab4'), [X + x1, y - 0.13, D - 0.4 - j * 0.7], [X + x1 + 0.7 + (j % 2) * 0.35, y - 0.13, D - 0.4 - j * 0.7], 0.04); }
  const deep = -(floors - 1) * G; for (const x of [hole + 0.85, W - 0.15]) for (let i = 0; i < floors - 1; i++) rod(s, M('steel', dim('#8b9ac8', i / floors)), [X + x, -i * G - 0.26, -D + 0.15], [X + x, -(i + (x > 0 && i === floors - 2 ? 0.55 : 1)) * G, -D + 0.15], 0.09);
  // the hoist: a beam over the hole, a wheel, a rope and a bucket
  const T = 2.7; rod(s, M('wood'), [X + hole + 1.1, 0, 0], [X + hole + 1.1, T, 0], 0.1); rod(s, M('wood'), [X + hole + 1.1, T, 0], [X + hole - 0.35, T, 0], 0.1); rod(s, M('wood'), [X + hole + 1.1, T - 0.9, 0], [X + hole + 0.3, T, 0], 0.07);
  const wheel = cyl(s, M('hat'), 0.3, 0.3, 0.14, X + hole, T - 0.3, 0, 14); wheel.rotation.x = Math.PI / 2; for (const a of [0, 1.57]) bx(wheel, M('ink'), 0.5, 0.17, 0.08, 0, 0, 0).rotation.y = a;
  const line = rod(s, M('steel', '#b9c6ea'), [0, 0, 0], [0, 1, 0], 0.035), pail = grp(s); cyl(pail, M('orange'), 0.26, 0.36, 0.5, 0, 0.25, 0, 12); rod(pail, M('steel', '#b9c6ea'), [-0.34, 0.5, 0], [0, 0.95, 0], 0.03); rod(pail, M('steel', '#b9c6ea'), [0.34, 0.5, 0], [0, 0.95, 0], 0.03);
  const low = tall ? deep - 1.2 : deep + 0.6, way = (t) => { const u = ((t / 16) % 1 + 1) % 1; return u < 0.5 ? S(0.04, 0.46, u) : 1 - S(0.54, 0.96, u); };
  // who works where
  const F = (i) => -i * G;
  const A = tall ? { ant: [0.2, 0, 0.1], suit: [2.55, 0, 0.4], porter: [0.75, F(1), 0.2], mopper: [0.7, F(2), 0.1], moss: [0.8, F(3), 0], sweeper: [-0.3, F(4), 0.1] }
    : { ant: [-0.6, 0, 0.1], suit: [3.2, 0, 0.3], porter: [-0.6, F(1), 0.2], mopper: [2.4, F(1), 0.1], skater: [-0.7, F(2), 0.3], moss: [2.9, F(2), 0], sweeper: [-0.9, F(3), 0] };
  add(ant, { at: A.ant, size: 0.86, hide: (q) => { q.geometry.computeBoundingBox(); const b = q.geometry.boundingBox; return b.max.x - b.min.x > 2; } }).wear(hat(), [0.56, 0], { size: 0.16, turn: 1.57 });
  add(suit, { at: A.suit, size: 0.92, yaw: 0.0, phase: 0.1 });
  add(porter, { at: A.porter, size: tall ? 0.9 : 0.85, phase: 0.1 }).wear(hat(), [0, 0.05], { size: 0.36, turn: 0.55 });
  add(mopper, { at: A.mopper, size: tall ? 1.15 : 0.95, phase: 0.2 }).wear(hat(), [-0.35, 0.25], { size: 0.38, turn: 0.4 });
  if (A.skater) add(skater, { at: A.skater, size: 0.85 });
  add(moss, { at: A.moss, size: tall ? 0.9 : 0.86 });
  add(sweeper, { at: A.sweeper, size: tall ? 1.1 : 0.95 }).wear(hat(), [0, 0], { size: 0.38, sink: 0.28, turn: 0.4 });
  const sign = tall ? board(s, ['ENDLESS', 'STILL DIGGING'], 0.074, { edge: M('hat') }) : board(s, ['ENDLESS', 'STILL', 'DIGGING'], 0.115, { edge: M('hat') });
  const at = tall ? [0.2, 3.05, 0.2] : [-5.0, -3.6, 0.6]; sign.position.set(...at); if (!tall) sign.rotation.y = 0.1; /* square to the eye */ for (const x of [-1, 1]) rod(s, M('steel', '#b9c6ea'), [at[0] + x * sign.userData.w * 0.4, at[1] + sign.userData.h, at[2] - 0.02], [at[0] + x * sign.userData.w * 0.4, 14, at[2] - 0.02], 0.035);
  return { still: 3, tick(t) { all.forEach((c) => c.pose(t)); const y = -0.4 + (low + 0.4) * way(t) + 0.0; pail.position.set(X + hole, y, 0); const top = T - 0.3, foot = y + 0.95; line.position.set(X + hole, (top + foot) / 2, 0); line.scale.y = top - foot; wheel.rotation.y = -y / 0.3; },
    shot: (a, up) => fit(up ? { look: [0.1, -3.75, 0], w: 8.2, h: 17.8, pitch: 0.1 } : { look: [0.2, -2.5, 0], w: 17.4, h: 11.2, pitch: 0.12, yaw: -0.06 }, a) };
}
