// A, "One letter short": the crew puts up the word ENDLESS and the last S still hangs from its cable. Upright phones get two rows, END over LESS.
import { THREE, M, S, TAU, bx, rod, cyl, grp, letters, board, critter, hat, lamps, pool, fit } from './stage.js';
import disk from 'critter:hasty-disk-kernel-block'; import crab from 'critter:hermit-container'; import tin from 'critter:b6-ept-chalk-ept'; import picture from 'critter:late-frame-browser';
import mouse from 'critter:cookie-mouse-browser'; import clock from 'critter:tick-clock-kernel-arch'; import tower from 'critter:backstep-tower-drivers';
export default function scene(s, tall) {
  const k = 0.3, H = 7 * k, all = []; lamps(s, tall ? { at: [-4, 14, 14], to: [0, 3.4, 0], wide: 0.62 } : { at: [-6, 11, 12], to: [0, 1.6, 0.5], wide: 0.62 });
  if (tall) pool(s, { at: [0, 3.6], rx: 6.4, rz: 7 }); else pool(s, { at: [0, 1.4], rx: 12.5, rz: 6 });
  const word = (t) => { const g = letters(s, t, k, 0.5, M('green', '#38cf7e')); return g; };
  /** a plank walk on poles, from x0 to x1 at height y */
  const walk = (x0, x1, y, foot = 0, n = 3) => { bx(s, M('wood'), x1 - x0, 0.14, 1.1, (x0 + x1) / 2, y - 0.07, 0); for (let i = 0; i < n; i++) { const x = x0 + 0.25 + ((x1 - x0 - 0.5) * i) / (n - 1); for (const z of [-0.45, 0.45]) rod(s, M('steel'), [x, foot, z], [x, y - 0.14, z], 0.06); } for (let i = 0; i < n - 1; i++) { const a = x0 + 0.25 + ((x1 - x0 - 0.5) * i) / (n - 1), b = x0 + 0.25 + ((x1 - x0 - 0.5) * (i + 1)) / (n - 1); rod(s, M('steel'), [a, foot + 0.1, -0.45], [b, y - 0.25, -0.45], 0.04); } };
  const add = (d, o) => { const c = critter(s, d, o); all.push(c); return c; };
  const hang = grp(s); let sx, sy;
  if (tall) {
    const Y1 = 2.9, Y2 = Y1 + H + 0.75; walk(-3.75, 3.75, Y1); walk(-3.75, 1.9, Y2, Y1, 2);
    const a = word('END'); a.position.set(-0.95, Y2, 0); const b = word('LES'); b.position.set(-3.45 + b.userData.w / 2, Y1, 0); sx = -3.45 + b.userData.w + 0.3 + 0.75; sy = Y1 + 0.75; // the hook of the last S
  } else { const Y = 2.15; walk(-6.6, 6.6, Y, 0, 5); const a = word('ENDLES'); a.position.set(-6.15 + a.userData.w / 2, Y, 0); sx = -6.15 + a.userData.w + 0.3 + 0.75; sy = Y + 0.62; }
  const last = letters(hang, 'S', k, 0.5, M('green', '#38cf7e')); hang.position.set(sx, sy + H + 9, 0); last.position.y = -9 - H; rod(hang, M('steel', '#b9c6ea'), [0, 0, 0], [0, -8.45, 0], 0.035); for (const x of [-0.5, 0.5]) rod(hang, M('steel', '#b9c6ea'), [0, -8.45, 0], [x, -9, 0], 0.03);
  const P = tall ? { disk: [-2.3, 0, 1.7], crab: [2.2, 0, 1.5], clock: [2.95, 0, 5.4], tower: [-2.65, 0, 5.4], picture: [0.05, 0, 1.4], board: [-0.05, 0, 5.8] } : { disk: [-5.6, 0, 2.4], crab: [5.1, 0, 2.3], tin: [-3.25, 0, 2.6], clock: [3.05, 0, 2.7], tower: [-7.5, 0, 1.6], picture: [7.6, 0, 1.3], board: [0.15, 0, 2.6] };
  add(disk, { at: P.disk, size: 1.05, yaw: 0.1 }).wear(hat('hatw'), [0.05, 0], { size: 0.36, turn: 0.44 });
  add(crab, { at: P.crab, size: 0.95, yaw: -0.25, phase: 0.2 }).wear(hat(), [0, 0.1], { size: 0.42, turn: 0.3 });
  if (!tall) add(tin, { at: P.tin, size: 0.95, yaw: -0.2 });
  add(clock, { at: P.clock, size: tall ? 0.85 : 1, yaw: -0.15, phase: 0.55 }).wear(hat(), [0, 0], { size: 0.38, sink: 0.3, turn: 0.4 });
  add(tower, { at: P.tower, size: 1.0, yaw: 0.2 });
  add(picture, { at: P.picture, size: 0.95, yaw: -0.2 }).wear(hat(), [0.02, 0.05], { size: 0.3, sink: -0.15, turn: 0.3 });
  add(mouse, { at: tall ? [-2.0, 2.9 + H + 0.75 + H, 0] : [-4.35, 2.15 + H, 0], size: 0.72, yaw: 0.1 }).wear(hat(), [-0.2, 0.06], { size: 0.2, turn: 1.3 });
  const b = board(s, ['NOT', 'FINISHED'], 0.066, { edge: M('wood') }); b.position.set(P.board[0], 0.02, P.board[2]); b.rotation.x = -0.16; rod(s, M('wood'), [P.board[0], 1.2, P.board[2] - 0.25], [P.board[0], 0, P.board[2] - 0.9], 0.05);
  return { still: 1.1, tick(t) { all.forEach((c) => c.pose(t)); hang.rotation.z = 0.035 * Math.sin((t * TAU) / 5.2); last.rotation.y = 0.28 * Math.sin((t * TAU) / 7.4 + 0.6); },
    shot: (a, up) => fit(up ? { look: [0, 2.7, 0], w: 9, h: 15, pitch: 0.34, yaw: 0 } : { look: [0.1, 2.0, 0], w: 18.2, h: 8.6, pitch: 0.14 }, a) };
}
