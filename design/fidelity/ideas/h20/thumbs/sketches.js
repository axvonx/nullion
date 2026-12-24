// Three quick ways to tell it: the tower has the face; only the tiny block has one; the tiny block walks off and is called back.
import { THREE, TAU, sin, cos, max, S, grp, ball, bx, rod, INK, sketch } from '../../lib/kit.js';
const B = [['#5b6a94', 0.34, 0.27, -0.4, 0], ['#7f92c4', 1.02, 0.15, -0.03, 0.27], ['#6f86bf', 0.66, 0.48, 0.02, 0.42], ['#5b6a94', 0.4, 0.25, -0.24, 0.9], ['#8fa3d6', 0.42, 0.25, 0.19, 0.9], ['#6478ad', 0.54, 0.22, 0.04, 1.15], ['#8fa3d6', 0.24, 0.19, -0.06, 1.37]];
const eyes = (p, r, x, y, z, d, px, py) => [-1, 1].forEach((s) => { ball(p, '#fff', r, x + s * d, y, z, 1, 1.15, 0.5); ball(p, INK, r * 0.5, x + s * d + px, y + py, z + r * 0.45, 1, 1, 0.4); });
const make = (kind) => () => { const G = new THREE.Group(), T = grp(G); for (const [c, w, h, x, y] of B) bx(T, c, w, h, 0.42, x, y + h / 2, 0);
  const t = grp(G, 0.38, 0, 0.1); bx(t, '#ff8a2a', 0.18, 0.2, 0.18, 0, 0.17, 0); for (const s of [-1, 1]) rod(t, '#9c4a12', [s * 0.05, 0, 0], [s * 0.05, 0.08, 0], 0.025);
  if (kind === 0) { eyes(T, 0.1, 0.02, 0.7, 0.21, 0.14, 0.03, -0.04); eyes(t, 0.036, 0, 0.19, 0.09, 0.045, 0, 0.01); } else eyes(t, 0.045, 0, 0.19, 0.09, 0.048, 0, 0.01);
  if (kind === 2) { bx(G, '#ffffff', 0.4, 0.2, 0.03, 0.95, 0.5, 0.1); }
  return { G, tick(u) { t.rotation.z = 0.16 * sin(u * TAU); T.rotation.z = 0.04 * sin(u * TAU); if (kind === 2) { t.position.x = 0.38 + 0.6 * (0.5 - 0.5 * cos(u * TAU)); T.rotation.z = -0.12 * (0.5 - 0.5 * cos(u * TAU)); } } }; };
sketch('thumb-tower-face', make(0), 0.98, 0.82, 1); sketch('thumb-tiny-face', make(1), 0.98, 0.82, 1); sketch('thumb-walks-off', make(2), 0.98, 0.82, 1);
