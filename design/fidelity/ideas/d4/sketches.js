// Set d4: userspace and kernel critters with a symbol for what they do. Each model is the critter's own code (src-*.js) plus its sign.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, sketch } from '../lib/kit.js';
import { tick as tickSign, gear, star, arrow, zed, bang, show } from '../lib/signs.js';
import { umbrella, pointer, sleeper, dippingBird, idleBot, panicHen, porter } from './src-c2.js';
import { possumZombie } from './src-possum.js';
import { raccoon } from './src-raccoon.js';
import { heron } from './src-heron.js';
import { dmKernel } from './src-dormouse.js';

const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const lerp = (a, b, k) => a + (b - a) * k;
const loose = (g) => { g.userData.detached = true; return g; };
// turn a symbol to the eye; yaw = how far its parent is already turned
const look = (g, yaw = 0) => { g.rotation.set(-0.3, 0.55 - yaw, 0, 'YXZ'); return g; };
const at = (p, x, y, z, yaw = 0) => loose(look(grp(p, x, y, z), yaw));
// n Z's rising from (x, y, z), `beats` of them a loop each
const snore = (p, x, y, z, { c = '#9fd0ff', size = 0.34, dx = 0.35, dy = 0.6, beats = 3 } = {}) => { const Z = [0, 1, 2].map(() => { const g = at(p, x, y, z); zed(g, c, size); return g; }); return (u, on) => Z.forEach((g, i) => { const f = (u * beats + i / 3) % 1; g.position.set(x + dx * f, y + dy * f, z); show(g, on * sin(Math.PI * f) * (0.7 + 0.5 * f)); }); };
const wrap = (make, extra) => () => { const M = make(); M.G.userData.umbrella = M; const e = extra(M); return { G: M.G, tick(u) { M.tick(u); e(u); } }; };

// yes bird: a green tick floats up from every dip
sketch('dipping-bird-userspace--sign', wrap(dippingBird, ({ G }) => {
  const dips = [0.2, 1.3, 2.4, 3.5, 6.9].map((s) => { const g = at(G, 0, 0, 0); tickSign(g, '#6fdc6a', 0.52); return { s, g }; });
  return (u) => dips.forEach(({ s, g }) => { const k = ((u * 8 - s - 0.45 + 8) % 8) / 1.15; g.position.set(lerp(0.98, 1.16, k), lerp(1.42, 2.0, k), 0.3); show(g, k >= 1 ? 0 : S(0, 0.18, k) * (1 - S(0.75, 1, k)) * (1 + 0.25 * sin(Math.PI * min(1, k / 0.3)))); });
}), 1.25, 0.96, 0, 7);

// nohup umbrella: the wind nearly blows the flame out, and the umbrella swings down to stand between them
const gustLine = (p) => { const g = loose(grp(p)); tube(g, '#d6ecff', [[-0.55, 0, 0], [-0.15, 0.015, 0], [0.12, 0.02, 0], [0.24, 0.09, 0], [0.19, 0.18, 0], [0.09, 0.15, 0]], 0.05); return g; };
sketch('hangup-umbrella-userspace--sign', wrap(umbrella, ({ G }) => {
  const winds = [[1.1, 0], [0.62, 0.035], [0.25, 0.07]].map(([y, d]) => ({ y, d, g: gustLine(G) })), M = G.userData.umbrella;
  return (u) => {
    const lean = env(u, 0.34, 0.4, 0.62, 0.68), blown = env(u, 0.29, 0.34, 0.36, 0.43);
    M.Up.rotation.z += 0.95 * lean; M.lantern.rotation.z = -M.Up.rotation.z; M.Can.position.y += 0.12 * (1 - lean);
    M.fl.rotation.z = -1.0 * blown + 0.07 * sin(u * TAU * 11); M.fl.scale.setScalar((1.15 + 0.08 * sin(u * TAU * 19)) * (1 - 0.45 * blown) * (1 + 0.2 * env(u, 0.45, 0.5, 0.62, 0.68)));
    winds.forEach(({ y, d, g }, i) => { const k = ((u - 0.25 - d) / 0.11), on = env(u, 0.24 + d, 0.27 + d, 0.6, 0.65), f = k < 0 ? 0 : k % 1; const stop = u > 0.37 ? -0.95 + 0.12 * i : 0.15; g.position.set(lerp(-0.85, stop, f), y, 0.2); const s = k < 0 ? 0 : on * sin(Math.PI * S(-0.05, 1.05, f)); show(g, s > 0.45 ? s : 0); });
  };
}), 1.22, 0.9, 0, 7);

// dangling link: a question mark over the square where the thing was
const query = (p, c, s) => { const g = grp(p); g.scale.setScalar(s); tube(g, c, [[-0.2, 0.22, 0], [-0.14, 0.42, 0], [0.04, 0.48, 0], [0.21, 0.38, 0], [0.2, 0.2, 0], [0.04, 0.07, 0], [0, -0.14, 0]], 0.085); for (const [x, y] of [[-0.2, 0.22], [0, -0.14]]) ball(g, c, 0.085, x, y, 0); ball(g, c, 0.11, 0, -0.4, 0); return g; };
sketch('dangling-shadow-userspace--sign', wrap(pointer, ({ G }) => {
  const q = at(G, 0.82, 0.8, 0.2); query(q, '#ffd23e', 0.85);
  return (u) => { const k = env(u, 0.74, 0.78, 0.89, 0.93); q.position.y = 0.95 + 0.1 * k + 0.03 * sin(u * TAU * 8); q.children[0].rotation.z = 0.18 * sin(u * TAU * 7); show(q, k); };
}), 1.15, 0.78, 0, 7);

// zombie possum: flat under a halo until its mother comes and takes its note (in src-possum.js)
sketch('possum-userspace--sign', possumZombie, 1.36, 0.9, 0, 7);

// idle bot: Z's while it has nothing to do; work arrives as a gear and gets its spot
sketch('idle-bot-kernel--sign', wrap(idleBot, ({ G }) => {
  const g = at(G, 0, 0, 0), wheel = gear(g, '#ffb02e', 0.72);
  const z = snore(G, 0.05, 1.45, 0.3, { beats: 4, dy: 0.45, size: 0.4 });
  return (u) => {
    const half = u < 0.5 ? 0 : 1, v = (u * 2) % 1, dir = half ? -1 : 1;
    const botX = dir * lerp(0.5, -0.5, S(0.42, 0.72, v)), drop = S(0.18, 0.34, v), down = S(0.66, 0.8, v), awake = env(v, 0.34, 0.4, 0.74, 0.84);
    g.position.set(dir * lerp(0.98, 0.7, down), lerp(lerp(1.66, 1.56, drop), 0.42, down) + 0.04 * sin(v * TAU * 6) * drop * (1 - down), 0.1);
    wheel.rotation.z = -dir * (2 * v + 7 * S(0.8, 1, v)); show(g, env(v, 0.17, 0.24, 0.92, 0.99));
    z(u, 1 - min(1, awake * 3));
    G.children.slice(-3).forEach((c) => { c.position.x += botX; });
  };
}), 1.32, 0.94, 0, 7);

// panic hen: the warning triangle, pulsing with the lamps
const warning = (p, s) => { const g = grp(p); g.scale.setScalar(s); const tri = (c, pts, d) => { const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), q = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }); q.translate(0, 0, -d / 2); return add(g, q, c); };
  tri('#ffd23e', [[-0.56, -0.4], [0.56, -0.4], [0.06, 0.52], [-0.06, 0.52]], 0.12); bx(g, INK, 0.13, 0.36, 0.05, 0, 0.02, 0.085); bx(g, INK, 0.13, 0.12, 0.05, 0, -0.28, 0.085); return g; };
sketch('panic-hen-kernel--sign', wrap(panicHen, ({ G }) => {
  const w = at(G, 1.02, 1.42, 0); warning(w, 0.66);
  return (u) => { const t = u * 8, on = env(t, 2.6, 2.85, 5.45, 5.7), beat = S(0.25, 0.85, 0.5 - 0.5 * cos((t - 2.75) * TAU / 0.7)); show(w, on * (0.92 + 0.18 * beat) * (1 + 0.2 * sin(Math.PI * S(2.6, 3.05, t)))); };
}), 1.08, 0.85, 0, 7);

// snatch-and-sack: "!" when the ball turns up, Z's from the sack that is still asleep
sketch('two-part-porter-kernel--sign', wrap(porter, ({ G }) => {
  const e = at(G, 1.25, 0.98, 0.5); bang(e, '#ffe14a', 0.95); e.children[0].scale.x = 1.5;
  const z = snore(G, -0.62, 0.95, 0.4, { size: 0.44, dx: -0.4, dy: 0.7, beats: 4 });
  return (u) => { const t = u * 8, k = env(t, 0.55, 0.75, 1.25, 1.45); e.position.y = 0.92 + 0.12 * sin(Math.PI * S(0.55, 1.0, t)); show(e, k); z(u, t < 4 ? 1 - S(3.2, 3.5, t) : S(7.3, 7.7, t)); };
}), 1.36, 0.96, 0, 7);

// the one that will not wake: close buttons bounce off (in src-c2.js), Z's while it sleeps
sketch('stone-sleeper-kernel--sign', wrap(sleeper, ({ G }) => {
  const z = snore(G, 0.7, 1.84, 0.3, { size: 0.44, dx: 0.45, dy: 0.26, beats: 4 });
  return (u) => z(u, 1 - env(u, 0.48, 0.52, 0.86, 0.9));
}), 1.28, 1.02, 0, 7);

// washing raccoon: a sparkle on each sheet as it comes out blank
sketch('raccoon-kernel--sign', wrap(raccoon, ({ G, A }) => {
  const sp = [[-0.28, 0.27, 0.34], [0.3, 0.14, 0.26]].map(([x, y, s]) => { const g = at(G, 0, 0, 0, G.rotation.y); star(g, '#fff27a', s, 0, 0, 4, 0.13); return { g, x, y }; });
  return (u) => { sp.forEach(({ g, x, y }, i) => { const a = env(u, 0.55 + 0.04 * i, 0.6 + 0.04 * i, 0.7 + 0.04 * i, 0.75 + 0.04 * i), b = env(u, 0.84 + 0.03 * i, 0.87 + 0.03 * i, 0.91 + 0.03 * i, 0.95 + 0.02 * i), k = max(a, b); const pile = u > 0.8; g.position.set(A.position.x + (pile ? x : [0.34, 0.38][i]), A.position.y + (pile ? y + 0.06 : [0.3, -0.02][i]), A.position.z + 0.1); g.children[0].rotation.z = 0.6 * sin(u * TAU * 8 + i); show(g, k * 1.15); }); };
}), 1.2, 0.68, 0, 7);

// hibernating dormouse: the Z's keep coming out of the snow (in src-dormouse.js)
sketch('dormouse-kernel--sign', dmKernel, 1.55, 0.85, 0, 7);

// reaper heron: a red arrow over the biggest parcel while it looks them over
sketch('heron-kernel--sign', wrap(heron, ({ G }) => {
  const a = at(G, 0.78, 0.82, 0.25); const m = arrow(a, '#ff453a', 0.6); m.rotation.z = -Math.PI / 2;
  return (u) => { const k = env(u, 0.1, 0.15, 0.4, 0.45); a.position.y = 0.82 + 0.07 * sin(u * TAU * 16); show(a, k); };
}), 1.6, 1.08, 0, 6);
