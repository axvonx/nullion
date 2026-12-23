// Agent 7: pantomime horse, trapdoor spider, woodlouse, octopus (four forms), axolotl, nautilus. Creatures face +x.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared parts
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const bez = (p, t) => { const q = 1 - t; return [0, 1, 2].map((i) => q * q * q * p[0][i] + 3 * q * q * t * p[1][i] + 3 * q * t * t * p[2][i] + t * t * t * p[3][i]); };
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
/** eyelids: 1 open, dips over about 0.18 s at each time given (u), for a loop of `secs` */
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.1));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod whose two ends can be moved every picture */
function link(p, c, r) { return add(p, new THREE.CylinderGeometry(r, r, 1, 8), c); }
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const L = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, L, 1); }
/** n steps of walking: at progress w (0..1) the body has gone `body` steps and the two feet stand or swing; a standing foot never slides */
function walker(w, n) {
  const q = w * (n + 1), feet = [0, 0], lift = [0, 0];
  for (let i = 0; i <= n; i++) { const k = i % 2, from = feet[k], to = min(i + 1, n), t = min(1, max(0, q - i)); feet[k] = from + (to - from) * S(0, 1, t); if (t > 0 && t < 1) lift[k] = sin(Math.PI * t) * min(1, to - from); }
  return { body: q * n / (n + 1), feet, lift };
}
/** a steady tread: the foot's place under its hip after the body has gone `d`; it stands still on the floor for `duty` of each stride */
function tread(d, stride, phase, duty = 0.6) {
  const c = d / stride + phase, f = c - floor(c);
  if (f < duty) return { x: stride * (duty / 2 - f), y: 0 };
  const k = (f - duty) / (1 - duty);
  return { x: stride * duty * (-0.5 + S(0, 1, k)) - stride * (1 - duty) * k * (1 - k) * (1 - 2 * k), y: sin(Math.PI * k) ** 2 };
}
const eye = (p, at, r, look = [1, 0, 0], white = PALE, bar = false) => { const e = grp(p, ...at); ball(e, white, r, 0, 0, 0); ball(e, INK, r * 0.52, look[0] * r * 0.66, look[1] * r * 0.66, look[2] * r * 0.66, bar ? 0.8 : 1, bar ? 0.6 : 1, bar ? 1.35 : 1); return e; };
const DIGITS = ['010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001010010010', '111101111101111'];
/** digit n (1..8) as little blocks on a face that looks along +z */
const digit = (p, n, x, y, z, c = INK, s = 0.05) => { const d = DIGITS[n - 1]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s, s, 0.02, x + (i % 3 - 1) * s, y + (2 - floor(i / 3)) * s, z); };
/** a parcel with its number on the two faces the eye can see */
const crate = (p, n, w = 0.32, c = '#e8b45a') => { const o = grp(p), g = grp(o); g.rotation.y = 0.55; bx(g, c, w, w, w, 0, 0, 0); bx(g, '#8a5a2a', w * 1.04, w * 0.1, w * 1.04, 0, w * 0.45, 0); digit(g, n, 0, -0.01, w / 2 + 0.012, INK, w * 0.16); return o; };

// ---- the octopus: one head for all four (violet, gold eyes with bar pupils, three pale spots on the brow)
const OC = '#a96fd8', OC2 = '#7d4aad', OSP = '#f3ddff', SUCK = '#f2a8c8';
function octoHead(p, r = 0.42, shut = false) {
  const H = grp(p);
  ball(H, OC, r * 1.05, -r * 0.42, r * 0.34, 0, 1.05, 1.08, 0.95);
  ball(H, OC, r * 0.88, r * 0.12, 0, 0);
  for (const [x, y, z, s] of [[0.42, 1.0, 0, 0.17], [0.0, 1.27, 0.22, 0.13], [-0.05, 1.27, -0.26, 0.13]]) ball(H, OSP, r * s, r * x, r * y, r * z);
  for (const k of [-1, 1]) {
    const at = [r * 0.74, r * 0.24, k * r * 0.56];
    if (shut) { // the same bulge as the open eye, closed by a lid a shade darker than the skin, one dark lash curve turned to the eye
      const e = grp(H, ...at); ball(e, OC2, r * 0.35, 0, 0, 0);
      const n = new THREE.Vector3(1, 0.05, k * 0.45).normalize(), side = new THREE.Vector3(-n.z, 0, n.x).normalize(), R = r * 0.38;
      tube(e, INK, [-1, -0.5, 0, 0.5, 1].map((f) => { const v = n.clone().multiplyScalar(cos(f * 0.95)).addScaledVector(side, sin(f * 0.95)); return [v.x * R, v.y * R + r * (0.11 * f * f - 0.09), v.z * R]; }), r * 0.075); }
    else eye(H, at, r * 0.34, [0.85, -0.1, k * 0.5], '#ffd84a', true);
  }
  return H;
}
const lids = (H, k) => H.children.forEach((c) => { if (c.isGroup) c.scale.y = k; });
/** one arm: a pool of beads laid along a bezier each picture, with pale suckers under it */
function armMaker(p, r0 = 0.13, r1 = 0.045, n = 24) {
  const g = grp(p), beads = [], suck = [];
  for (let i = 0; i < n; i++) { const o = add(g, new THREE.SphereGeometry(L(r0, r1, i / (n - 1)), 12, 9), i % 4 < 2 ? OC : OC2); beads.push(o); if (i % 4 === 1 && i < n - 1) { const q = add(g, new THREE.SphereGeometry(L(r0, r1, i / (n - 1)) * 0.48, 8, 6), SUCK); suck.push([q, i]); } }
  return (pts) => { beads.forEach((o, i) => o.position.set(...bez(pts, i / (n - 1)))); suck.forEach(([o, i]) => { const q = bez(pts, i / (n - 1)), r = L(r0, r1, i / (n - 1)); o.position.set(q[0], q[1] - r * 0.7, q[2] + r * 0.55); }); };
}

// drivers: every arm ends in a different plug
function plug(p, kind, at, dir) {
  const g = grp(p, ...at); g.scale.setScalar(1.3); g.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(...dir).normalize());
  const M = '#dfe6ee', D = '#39404e';
  if (kind === 0) { bx(g, D, 0.14, 0.14, 0.24, 0.03, 0, 0); bx(g, M, 0.18, 0.08, 0.18, 0.18, 0, 0); }
  if (kind === 1) { rod(g, D, [0, 0, 0], [0.12, 0, 0], 0.09); rod(g, M, [0.1, 0, 0], [0.32, 0, 0], 0.035); for (const x of [0.18, 0.25]) rod(g, INK, [x, 0, 0], [x + 0.02, 0, 0], 0.04); ball(g, M, 0.045, 0.33, 0, 0); }
  if (kind === 2) { bx(g, '#3f7fe0', 0.1, 0.16, 0.34, 0.03, 0, 0); for (let i = -2; i <= 2; i++) rod(g, '#ffd84a', [0.08, 0.035 * (i % 2), i * 0.055], [0.18, 0.035 * (i % 2), i * 0.055], 0.016); }
  if (kind === 3) { bx(g, '#e8f4ff', 0.22, 0.15, 0.17, 0.08, 0, 0); bx(g, '#ffb03a', 0.04, 0.08, 0.14, 0.19, 0.01, 0); bx(g, '#9fb4c8', 0.2, 0.03, 0.07, 0.05, 0.1, 0); }
  if (kind === 4) { ball(g, '#f2efe4', 0.11, 0.04, 0, 0); for (const z of [-0.055, 0.055]) rod(g, '#c9a24a', [0.08, 0, z], [0.28, 0, z], 0.028); }
  if (kind === 5) { rod(g, '#e0483c', [0, 0, 0], [0.14, 0, 0], 0.08); rod(g, M, [0.14, 0, 0], [0.2, 0, 0], 0.07); rod(g, M, [0.2, 0, 0], [0.29, 0, 0], 0.025); }
  if (kind === 6) { bx(g, '#f2efe4', 0.16, 0.18, 0.18, 0.05, 0, 0); bx(g, D, 0.1, 0.11, 0.11, 0.17, 0, 0); }
  if (kind === 7) { rod(g, '#3fbf74', [0, 0, 0], [0.1, 0, 0], 0.1); rod(g, M, [0.1, 0, 0], [0.22, 0, 0], 0.075); for (const [y, z] of [[0.03, 0], [-0.025, 0.035], [-0.025, -0.035]]) ball(g, INK, 0.016, 0.225, y, z); }
}
function octoDrivers() {
  const G = new THREE.Group(), B = grp(G), A = grp(G);
  const sock = grp(G, 1.34, 0, 0.34); bx(sock, '#4b5568', 0.5, 0.14, 0.54, 0, 0.07, 0); bx(sock, INK, 0.3, 0.02, 0.4, 0, 0.145, 0); sock.userData.detached = true;
  const lamp = ball(sock, '#6dffa0', 0.08, 0.2, 0.17, 0.22);
  const H = octoHead(B, 0.44);
  const ang = [28, 70, 112, 152, -152, -112, -70, -28];
  const arms = ang.map((d, i) => { const run = armMaker(A, 0.13, 0.06, 26), g = grp(A); plug(g, i, [0, 0, 0], [1, 0, 0]); return { run, pl: g.children[0] }; });
  const X = new THREE.Vector3(1, 0, 0), D = new THREE.Vector3();
  return { G, tick(u) {
    // one arm rears up with its plug, dips a little past the socket and settles in; the others take turns shifting their footing
    const up = env(u, 0.06, 0.24, 0.3, 0.44), inn = env(u, 0.3, 0.44, 0.74, 0.9), wob = bump(u, 0.43, 0.52) * 0.06;
    const br = sin(u * TAU * 3);
    H.position.set(-0.02 + 0.12 * inn - 0.06 * bump(u, 0.02, 0.1), 0.84 + 0.035 * br + 0.14 * up - 0.14 * inn, 0); H.rotation.z = 0.04 * br + 0.16 * up - 0.14 * inn; H.rotation.x = 0.05 * sin(u * TAU * 2);
    lids(H, blink(u, 6, 0.14, 0.62, 0.68));
    lamp.scale.setScalar(0.25 + 0.9 * env(u, 0.45, 0.5, 0.74, 0.82) * (1 + 0.15 * sin(u * TAU * 18)));
    ang.forEach((d, i) => {
      const a = d * Math.PI / 180;
      // a step: the tip lifts, swings out and comes back; standing tips do not move
      const t0 = [0, 0.08, 0.52, 0.2, 0.62, 0.36, 0.78, 0.9][i], lift = i ? bump(u, t0, t0 + 0.12) : 0;
      let tip = [cos(a) * (1.0 + 0.12 * lift), 0.14 + 0.32 * lift, sin(a) * (0.88 + 0.1 * lift)], mid = [cos(a) * 0.82, 0.55 + 0.24 * lift, sin(a) * 0.74], dir = [cos(a), 0, sin(a)];
      if (i === 0) {
        const rest = [0.9, 0.16, 0.42], high = [0.95, 1.75, 0.5], into = [1.34, 0.56 - wob * 2, 0.34];
        tip = L3(L3(rest, high, up), into, inn); mid = L3(L3([0.72, 0.55, 0.3], [0.6, 1.6, 0.45], up), [1.08, 1.12, 0.36], inn); dir = L3(L3([1, 0, 0.3], [0.7, 0.7, 0], up), [0, -1, 0], inn);
      }
      const base = [cos(a) * 0.18 + H.position.x, H.position.y - 0.22, sin(a) * 0.2];
      arms[i].run([base, [cos(a) * 0.55, 0.62 + 0.04 * br, sin(a) * 0.5], mid, tip]);
      arms[i].pl.position.set(...tip); arms[i].pl.quaternion.setFromUnitVectors(X, D.set(...dir).normalize());
    });
  } };
}
// kernel block layer: a juggler's fan of numbered parcels, let go in a jumbled order
function octoBlock() {
  const G = new THREE.Group(), B = grp(G), A = grp(G), P = grp(G);
  const H = octoHead(B, 0.4);
  const runs = Array.from({ length: 8 }, () => armMaker(A, 0.12, 0.065, 28));
  bx(G, '#2f3544', 1.3, 0.22, 0.9, 0, 0.11, 0);
  const spots = [[-1.35, 0.62, 0.1], [-1.15, 1.32, -0.15], [-0.62, 1.82, 0.05], [0.0, 2.02, -0.3], [0.66, 1.84, 0.05], [1.2, 1.36, -0.15], [1.38, 0.66, 0.1], [0.95, 0.3, 0.75]];
  const when = [0.52, 0.16, 0.76, 0.34, 0.04, 0.64, 0.25, 0.86];
  const boxes = spots.map((_, i) => [crate(P, i + 1, 0.34), crate(P, i + 1, 0.34)]);
  boxes.forEach(([g]) => { g.userData.detached = true; });
  return { G, tick(u) {
    H.position.set(0, 0.76 + 0.06 * sin(u * TAU * 4), 0); H.rotation.y = -0.5 + 0.16 * sin(u * TAU * 2); H.rotation.z = 0.09 * sin(u * TAU * 3);
    lids(H, blink(u, 6, 0.2, 0.57, 0.9));
    spots.forEach((s, i) => {
      const k = (u - when[i] + 1) % 1, out = S(0, 0.17, k), fresh = S(0.17, 0.36, k);
      // the finished parcel flies off and shrinks; the arm dips and comes up with the next one
      const gone = boxes[i][0], next = boxes[i][1], dip = bump(k, 0.02, 0.4) * 0.38;
      const tip = [s[0] * (1 - 0.3 * (dip / 0.38)), s[1] - dip * (s[1] > 0.5 ? 1 : 0.1), s[2]];
      gone.position.set(s[0] * (1 + 0.14 * out), s[1] + 0.32 * out, s[2] + 0.2 * out); gone.scale.setScalar(max(0.001, (1 - out) * (1 - S(0.9, 1, 1 - k)))); gone.rotation.z = out * 2.6;
      next.scale.setScalar(max(0.001, fresh * (1 + 0.14 * bump(k, 0.28, 0.46)))); next.position.set(tip[0], tip[1] - 0.06 + 0.17 * fresh, tip[2] + 0.03); next.rotation.z = 0.06 * sin(u * TAU * 3 + i);
      const a = Math.atan2(s[1] - 0.9, s[0]);
      runs[i]([[s[0] * 0.14, 0.56 + 0.05 * sin(u * TAU * 4), s[2] * 0.3], [s[0] * 0.55, 0.42 + 0.14 * sin(u * TAU * 2 + i), s[2] + 0.2], [tip[0] - cos(a) * 0.35, tip[1] - 0.4, tip[2]], [tip[0], tip[1] - 0.05, tip[2]]]);
    });
  } };
}
// ring -3: flat and wide, head asleep on the shore rocks while the arm tips get on with their own jobs
function octoRing3() {
  const G = new THREE.Group(), B = grp(G), A = grp(G), W = grp(G);
  for (const [x, y, z, r] of [[-0.25, 0.14, -0.2, 0.36], [0.22, 0.1, -0.32, 0.27], [-0.7, 0.1, 0.05, 0.25]]) ball(G, '#59606c', r, x, y, z, 1.25, 0.75, 1);
  const H = octoHead(B, 0.44, true);
  const runs = Array.from({ length: 8 }, () => armMaker(A, 0.12, 0.05, 30));
  const lever = (x, z) => { const g = grp(G, x, 0, z); bx(g, '#3b4252', 0.3, 0.16, 0.26, 0, 0.08, 0); const h = grp(g, 0, 0.16, 0); rod(h, PALE, [0, 0, 0], [0, 0.3, 0], 0.035); ball(h, '#ff6b4a', 0.085, 0, 0.32, 0); const l = ball(g, '#6dffa0', 0.06, 0.1, 0.19, 0.12); return { h, l, x, z }; };
  
  const lv = [lever(1.25, -0.35), lever(-1.35, 0.55)];
  const piles = [[0.35, 0.95], [1.35, 0.7]];
  for (const [i, [x, z]] of piles.entries()) bx(G, i ? '#3fb8c8' : '#e0b04a', 0.46, 0.03, 0.36, x, 0.015, z);
  const zs = [0, 1].map(() => { const g = grp(G); bx(g, PALE, 0.2, 0.05, 0.04, 0, 0.09, 0); bx(g, PALE, 0.2, 0.05, 0.04, 0, -0.09, 0); const d = bx(g, PALE, 0.23, 0.05, 0.04, 0, 0, 0); d.rotation.z = 0.8; return g; });
  const peb = [0, 1, 2, 3].map((i) => ball(W, i % 2 ? '#4fd0e0' : '#ffc857', 0.11, 0, 0, 0, 1.2, 0.8, 1)); W.userData.detached = true;
  return { G, tick(u) {
    const br = sin(u * TAU);
    H.position.set(0, 0.68 + 0.11 * br, 0); H.rotation.z = -0.14 - 0.06 * br; H.rotation.y = -1.0; H.scale.set(1 + 0.03 * br, 1 + 0.07 * br, 1);
    zs.forEach((z, i) => { const k = (u + i * 0.5) % 1; z.position.set(0.55 + 0.5 * k + 0.07 * sin(k * TAU), 1.05 + 0.62 * k, 0.15); z.rotation.y = 0.55; z.scale.setScalar(max(0.05, (0.6 + 0.7 * k) * (1 - S(0.85, 1, k)) * S(0, 0.1, k))); });
    // arms 1 and 2 each lift a pebble across to the other mat, set it down, and later carry it back
    [0, 1].forEach((k) => {
      const t = (u * 2 + k * 0.5) % 1, go = S(0.06, 0.46, t), back = S(0.56, 0.96, t), f = k ? 1 - go + back : go - back;
      const x = L(piles[0][0], piles[1][0], f), y = 0.11 + 0.42 * (sin(Math.PI * go) + sin(Math.PI * back)) * (k ? 1.25 : 1), z = L(piles[0][1], piles[1][1], f) + (k ? 0.26 : -0.08);
      peb[k].position.set(x, y, z);
      runs[k]([[0.3 - 0.1 * k, 0.34, 0.1 + 0.2 * k], [0.7 + 0.2 * k, 0.45, 0.5 + 0.3 * k], [x - 0.1, y + 0.3, z], [x, y + 0.07, z]]);
    });
    peb[2].position.set(piles[0][0] - 0.34, 0.09, piles[0][1] + 0.12); peb[3].position.set(piles[1][0] + 0.3, 0.09, piles[1][1] + 0.16);
    // arms 3 and 4 throw switches
    lv.forEach((v, i) => {
      const on = S(0.2, 0.3, (u + i * 0.37) % 1) * (1 - S(0.7, 0.8, (u + i * 0.37) % 1)), tilt = 0.6 - 1.2 * on;
      v.h.rotation.z = tilt; v.l.scale.setScalar(0.3 + 0.8 * on);
      const tip = [v.x - sin(tilt) * 0.34, 0.16 + cos(tilt) * 0.34, v.z + 0.05], s = i ? -1 : 1;
      runs[2 + i]([[s * 0.15, 0.4, i ? 0.2 : -0.15], [s * 0.55, 0.14, v.z + (i ? 0.2 : -0.1)], [tip[0] - s * 0.4, 0.7, v.z], tip]);
    });
    // the other four trail loose, their tips twitching
    [[-0.55, 1.1], [-1.55, -0.3], [0.7, -0.95], [-0.7, -0.9]].forEach(([x, z], i) => {
      const tw = sin(u * TAU * 3 + i * 1.7);
      runs[4 + i]([[x * 0.15, 0.34, z * 0.2], [x * 0.55 - 0.15, 0.12, z * 0.6], [x, 0.11, z + 0.2 * tw], [x + 0.18 * tw, 0.13 + 0.09 * (1 + tw), z - 0.12]]);
    });
  } };
}
// uarch: finishes crates in any order, sets them down in numbered places, hands them on in order
function octoUarch() {
  const G = new THREE.Group(), B = grp(G), A = grp(G), P = grp(G);
  for (let i = 0; i < 7; i++) bx(G, i % 2 ? '#8a5f3c' : '#a5764a', 0.4, 0.12, 1.9, -1.25 + i * 0.43, -0.06, 0.1);
  const H = octoHead(B, 0.4);
  const runs = Array.from({ length: 8 }, () => armMaker(A, 0.12, 0.055, 28));
  const slots = [-0.78, -0.26, 0.26, 0.78], SZ = 0.86;
  slots.forEach((x, i) => { bx(G, '#eef2f8', 0.42, 0.02, 0.42, x, 0.01, SZ); digit(G, i + 1, x, 0.06, SZ + 0.27, '#ffd84a', 0.055); });
  const boxes = slots.map((_, i) => crate(P, i + 1, 0.34));
  const start = [[-1.15, 0.5, -0.1], [-0.82, 1.32, -0.4], [0.85, 1.32, -0.35], [1.15, 0.5, -0.1]];
  P.userData.detached = true;
  const t0 = [0.28, 0.08, 0.48, 0.18]; // finished in the order 2, 4, 1, 3
  return { G, tick(u) {
    H.position.set(-0.02, 0.72 + 0.05 * sin(u * TAU * 4), -0.18); H.rotation.y = -1.0 + 0.2 * sin(u * TAU * 2); H.rotation.z = 0.06 * sin(u * TAU * 3);
    lids(H, blink(u, 7, 0.12, 0.55, 0.73));
    slots.forEach((x, i) => {
      const down = S(t0[i], t0[i] + 0.18, u), work = sin(u * TAU * 14 + i * 2) * (1 - S(t0[i] - 0.05, t0[i], u)) * S(0.99, 1, 1 - u + 0.0) + sin(u * TAU * 14 + i * 2) * (1 - S(t0[i] - 0.05, t0[i], u)) * (1 - S(0.99, 1, 1 - u + 0.0));
      const gone = S(0.72 + i * 0.045, 0.82 + i * 0.045, u), renew = S(0.93, 0.995, u), b = boxes[i];
      const from = [start[i][0], start[i][1] + 0.06 * work * (down < 0.02 ? 1 : 0), start[i][2]], to = [x, 0.19, SZ];
      let at = L3(from, to, down); at[1] += sin(Math.PI * down) * 0.62;
      // handed on: it rises and dwindles, left to right; a new job grows where the last one started
      if (u > 0.91) { at = from; b.scale.setScalar(max(0.001, renew)); }
      else { at = [at[0], at[1] + gone * gone * 0.9, at[2]]; b.scale.setScalar(max(0.001, 1 - gone)); }
      b.position.set(...at); b.rotation.z = 0.12 * work;
      const rest = [x * 1.1, 0.14, 0.38 + 0.1 * (i % 2)], behind = [at[0], at[1] - 0.04, at[2] - 0.18];
      const back = S(t0[i] + 0.19, t0[i] + 0.3, u);
      const tip = u > 0.91 ? L3(rest, [from[0], from[1] - 0.04, from[2] - 0.18], renew) : down < 1 ? behind : L3([to[0], to[1] - 0.04, to[2] - 0.18], rest, back);
      runs[i]([[x * 0.2, 0.48, -0.12], [start[i][0] * 0.8, 0.42, 0.15], [tip[0], tip[1] + 0.12, tip[2] - 0.35], tip]);
    });
    [[-1.2, -0.55], [-0.45, -0.95], [0.45, -0.95], [1.2, -0.55]].forEach(([x, z], i) => { const tw = sin(u * TAU * 2 + i * 1.6); runs[4 + i]([[x * 0.2, 0.44, -0.25], [x * 0.6, 0.14, z * 0.6], [x * 0.9, 0.11, z], [x + 0.16 * tw, 0.24 + 0.14 * tw, z + 0.12]]); });
  } };
}

// ---- pantomime horse: two performers in one cloth skin
const CL = '#3f7fd8', CL2 = '#2c5aa8', PATCH = '#e85fa8', HOSE = '#f1ead8';
/** a performer's leg: hip in the cloth, knee, shoe on the floor */
function leg(p, x, z) { const g = grp(p); const thigh = link(g, CL2, 0.11), shin = link(g, HOSE, 0.078), knee = ball(g, CL2, 0.11, 0, 0, 0), bands = [0.35, 0.65].map(() => link(g, PATCH, 0.092)), shoe = ball(g, '#4a2b22', 0.12, 0, 0, 0, 1.6, 0.75, 1);
  return { x, set(hipY, foot, lift) { const hip = [x, hipY, z], ankle = [x + foot, 0.11 + 0.16 * lift, z], k = L3(hip, ankle, 0.5); k[0] += 0.07 + 0.1 * lift; place(thigh, hip, k); place(shin, k, ankle); knee.position.set(...k); bands.forEach((b, i) => { const f = 0.35 + 0.3 * i; place(b, L3(k, ankle, f), L3(k, ankle, f + 0.09)); }); shoe.position.set(x + foot + 0.07, 0.085 + 0.16 * lift, z); shoe.rotation.z = -0.25 * lift; } }; }
function half(front) {
  const g = new THREE.Group(), s = front ? 1 : -1;
  const body = grp(g, 0, 0.98, 0);
  ball(body, CL, 0.38, s * 0.08, 0, 0, 1.1, 0.95, 0.9);
  rod(body, CL, [s * 0.08, 0, 0], [-s * 0.34, 0, 0], 0.36, 0.34);
  // the open seam: hem, the dark inside and a row of fasteners
  const seam = grp(body); seam.userData.detached = true;
  const hem = add(seam, new THREE.TorusGeometry(0.34, 0.035, 8, 24), PALE, -s * 0.34, 0, 0); hem.rotation.y = Math.PI / 2;
  const hole = add(seam, new THREE.CylinderGeometry(0.31, 0.31, 0.02, 20), '#1b1020', -s * 0.345, 0, 0); hole.rotation.z = Math.PI / 2;
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ball(seam, '#ffd84a', 0.035, -s * 0.355, cos(a) * 0.34, sin(a) * 0.34); }
  ball(body, PATCH, 0.14, s * 0.06, 0.17, 0.28, 1.2, 1, 0.4); ball(body, PATCH, 0.12, -s * 0.06, 0.22, -0.27, 1, 1, 0.4);
  const legs = [leg(g, s * 0.16, 0.19), leg(g, -s * 0.12, -0.19)];
  let head = null, tail = null; const eyes = [], ears = [];
  if (front) {
    head = grp(body, 0.3, 0.16, 0);
    rod(head, CL, [0, 0, 0], [0.24, 0.46, 0], 0.2, 0.15);
    ball(head, CL, 0.23, 0.3, 0.55, 0, 1.15, 1, 0.95); rod(head, CL, [0.34, 0.52, 0], [0.64, 0.36, 0], 0.17, 0.15); ball(head, HOSE, 0.17, 0.66, 0.34, 0, 1, 0.95, 1);
    for (const k of [-1, 1]) { ball(head, INK, 0.035, 0.81, 0.38, k * 0.07); const e = grp(head, 0.24, 0.7, k * 0.12); rod(e, CL, [0, 0, 0], [-0.06, 0.28, k * 0.05], 0.085, 0.01); ears.push(e); eyes.push(eye(head, [0.42, 0.66, k * 0.19], 0.105, [0.8, -0.2, k * 0.55])); }
    for (let i = 0; i < 6; i++) ball(head, PATCH, 0.1 - i * 0.004, 0.2 - i * 0.055, 0.82 - i * 0.13, 0, 1, 1, 0.6);
  } else {
    tail = [];
    let q = grp(body, -0.4, 0.14, 0);
    for (let i = 0; i < 7; i++) { ball(q, PATCH, 0.13 - i * 0.008, 0, 0, 0, 1, 1.15, 0.85); tail.push(q); q = grp(q, -0.075, -0.03 - 0.012 * i, 0); }
  }
  return { g, legs, head, tail, body, eyes, ears };
}
function horse() {
  const G = new THREE.Group(), F = half(true), R = half(false); G.add(F.g, R.g);
  const P = grp(G); P.userData.detached = true; bx(P, '#ffd84a', 0.28, 0.24, 0.28, 0, 0, 0); bx(P, '#b0472f', 0.3, 0.05, 0.3, 0, 0, 0); bx(P, '#b0472f', 0.05, 0.26, 0.3, 0, 0, 0);
  const NEAR = 0.375, FAR = 0.86, N = 3;
  return { G, tick(u) {
    // three steps apart, the parcel thrown across, three steps back together
    const open = u < 0.5, w = open ? walker(S(0.08, 0.3, u) * 0.999999 + 0, N) : walker(S(0.68, 0.9, u), N);
    const gone = w.body / N, x = open ? L(NEAR, FAR, gone) : L(FAR, NEAR, gone), dir = open ? 1 : -1, step = (FAR - NEAR) / N;
    const fx = x, rx = -x;
    F.g.position.x = fx; R.g.position.x = rx;
    const br = sin(u * TAU * 4), crouch = bump(u, 0.31, 0.39), catchIt = bump(u, 0.56, 0.66);
    [F, R].forEach((h, k) => {
      const s = k ? -1 : 1, bodyY = 0.98 + 0.015 * br - 0.04 * (w.lift[0] + w.lift[1]) * 0.6 - 0.07 * (k ? catchIt : crouch);
      h.body.position.y = bodyY;
      h.legs.forEach((l, i) => { const off = (w.feet[i] - w.body) * step * dir * s; l.set(bodyY - 0.2, off, w.lift[i]); });
    });
    const t = S(0.36, 0.6, u);
    P.position.set(L(fx - 0.16, rx + 0.16, t), 0.98 + 0.8 * sin(Math.PI * t), 0.02); P.rotation.z = t * TAU;
    P.scale.setScalar(max(0.001, S(0.02, 0.12, u) * (1 - S(0.9, 0.98, u))));
    F.head.rotation.z = 0.07 * sin(u * TAU * 4 - 0.6) - 0.22 * crouch + 0.2 * bump(u, 0.38, 0.5) - 0.06;
    F.eyes.forEach((e) => { e.scale.y = blink(u, 6, 0.04, 0.63, 0.66); });
    F.ears.forEach((e, i) => { e.rotation.z = 0.18 * sin(u * TAU * 4 - 1.4 + i) + 0.3 * bump(u, 0.44, 0.6); });
    R.tail.forEach((q, i) => { q.rotation.x = 0.13 * sin(u * TAU * 4 - i * 0.55); q.rotation.z = -0.14 * bump(u, 0.58 + i * 0.008, 0.72 + i * 0.008) + 0.03 * sin(u * TAU * 8 - i * 0.5); });
  } };
}

// ---- trapdoor spider in its burrow
function spider() {
  const G = new THREE.Group(), c1 = '#e8763a', c2 = '#a8442a', c3 = '#ffc48a';
  const ground = grp(G); ground.userData.detached = true;
  bx(ground, '#4a4f66', 2.3, 0.62, 1.7, 0, 0.31, 0);
  for (const [x, z] of [[-0.95, 0.6], [0.9, -0.55], [-0.8, -0.6], [0.95, 0.62]]) bx(ground, '#707896', 0.22, 0.04, 0.18, x, 0.63, z);
  const collar = add(ground, new THREE.TorusGeometry(0.585, 0.045, 8, 32), '#9a8f7a', 0, 0.625, 0); collar.rotation.x = Math.PI / 2; // the silk collar the lid sits on
  const hole = add(ground, new THREE.CylinderGeometry(0.56, 0.56, 0.02, 24), INK, 0, 0.625, 0);
  const lid = grp(ground, -0.6, 0.66, 0), disc = add(lid, new THREE.CylinderGeometry(0.6, 0.6, 0.1, 24), '#8a93b4', 0.6, 0.02, 0); ball(lid, '#c3cbe6', 0.08, 1.02, 0.1, 0); add(lid, new THREE.CylinderGeometry(0.4, 0.4, 0.02, 24), '#6a7296', 0.6, 0.075, 0);
  const Sp = grp(G), body = grp(Sp);
  ball(body, c1, 0.33, -0.27, 0.05, 0, 1.1, 0.95, 1); for (const [x, y] of [[-0.39, 0.34], [-0.18, 0.33]]) ball(body, c3, 0.09, x, y, 0, 1, 0.5, 1.3);
  ball(body, c2, 0.25, 0.14, 0.02, 0, 1.1, 0.95, 1);
  const eyes = [];
  for (const k of [-1, 1]) { eyes.push(eye(body, [0.35, 0.16, k * 0.105], 0.105, [0.85, 0.1, k * 0.4])); eyes.push(eye(body, [0.27, 0.22, k * 0.17], 0.065, [0.7, 0.4, k * 0.5])); rod(body, c3, [0.34, -0.04, k * 0.08], [0.46, -0.22, k * 0.06], 0.055, 0.015); }
  const legs = [];
  for (const k of [-1, 1]) [[0.2, 35], [0.08, 68], [-0.02, 108], [-0.12, 145]].forEach(([x, d], i) => {
    const g = grp(body), a = d * Math.PI / 180;
    legs.push({ a: link(g, c1, 0.056), b: link(g, c2, 0.034), j: ball(g, c3, 0.058, 0, 0, 0), tip: ball(g, c2, 0.045, 0, 0, 0), i, k, x, ang: a });
  });
  const inst = grp(G); inst.userData.detached = true; bx(inst, '#ff4f6a', 0.28, 0.28, 0.28, 0, 0, 0); bx(inst, PALE, 0.06, 0.14, 0.3, 0, 0.04, 0); bx(inst, PALE, 0.06, 0.05, 0.3, 0, -0.09, 0);
  const res = grp(G); res.userData.detached = true; bx(res, '#4fe08a', 0.28, 0.28, 0.28, 0, 0, 0); for (const [x, y, w, h] of [[-0.06, -0.03, 0.05, 0.12], [0.03, 0.0, 0.05, 0.2]]) { const q = bx(res, INK, w, h, 0.3, x, y, 0); q.rotation.z = x < 0 ? 0.7 : -0.7; }
  return { G, tick(u) {
    // the lid cracks and it peeps; an instruction drops; out it comes, catches it, throws back the answer, down again
    const peep = env(u, 0.07, 0.15, 0.24, 0.3), open = env(u, 0.27, 0.36, 0.86, 0.93), out = env(u, 0.34, 0.46, 0.76, 0.86);
    const slam = bump(u, 0.925, 0.97), idle = bump(u, 0.0, 0.07);
    lid.rotation.z = 0.22 * peep + 2.2 * open + 0.16 * bump(u, 0.355, 0.42) + 0.09 * slam + 0.04 * idle;
    const catchIt = S(0.46, 0.52, u), eat = S(0.57, 0.64, u), toss = S(0.66, 0.82, u);
    const y = 0.23 + 0.12 * peep + 0.74 * out + 0.09 * bump(u, 0.43, 0.5) - 0.07 * bump(u, 0.5, 0.57) + 0.015 * sin(u * TAU * 7) * out;
    Sp.position.set(0.05, y, 0);
    body.rotation.z = -0.07 * bump(u, 0.3, 0.38) + 0.2 * env(u, 0.44, 0.52, 0.56, 0.62) - 0.14 * bump(u, 0.62, 0.68) + 0.2 * bump(u, 0.65, 0.73);
    eyes.forEach((e) => { e.scale.y = blink(u, 7, 0.19, 0.74); });
    const reach = env(u, 0.4, 0.48, 0.58, 0.66), spread = S(0.55, 1, out);
    const block = [L(0.68, 0.5, eat), L(L(2.0, 1.34, S(0.14, 0.5, u) ** 1), 0.98, eat) , 0];
    block[1] = L(L(2.0, 1.36, S(0.16, 0.5, u)), y + 0.02, eat);
    legs.forEach((l) => {
      const { i, k, x, ang } = l, root = [x, -0.02, k * 0.17], w = 0.04 * sin(u * TAU * 7 + i * 1.7 + k) * spread;
      // folded small in the burrow, unfolding once above the rim
      let knee = L3([x + cos(ang) * 0.1, 0.16, k * 0.22], [x + cos(ang) * 0.42, 0.32 + w, k * sin(ang) * 0.42], spread);
      let foot = L3([x + cos(ang) * 0.15, -0.08, k * 0.24], [x + cos(ang) * 0.72, 0.65 - y + max(0, w), k * sin(ang) * 0.68], spread);
      if (i === 0) { const hand = [block[0] - 0.05 - 0.05, block[1] - y - 0.02, k * 0.17]; knee = L3(knee, [0.55, 0.42, k * 0.34], reach); foot = L3(foot, hand, reach); }
      place(l.a, root, knee); place(l.b, knee, foot); l.j.position.set(...knee); l.tip.position.set(...foot);
    });
    inst.position.set(...block); inst.rotation.z = (1 - catchIt) * 5 * (1 - S(0.16, 0.5, u));
    inst.scale.setScalar(max(0.001, S(0.1, 0.17, u) * (1 - S(0.585, 0.645, u))));
    res.position.set(L(0.52, 0.9, toss), y + 0.02 + 1.0 * sin(toss * Math.PI * 0.6), 0.02); res.rotation.z = toss * TAU;
    res.scale.setScalar(max(0.001, S(0.63, 0.69, u) * (1 - S(0.79, 0.86, u))));
  } };
}

// ---- woodlouse: violet armour, stalked eyes, a sleeping house, and a pill
const V1 = '#8b4fe0', V2 = '#5b2fae', V3 = '#d9b8ff';
function louse() {
  const G = new THREE.Group(), W = grp(G), House = grp(G), Z = grp(G); House.userData.detached = true; Z.userData.detached = true;
  // house: walls, red roof, a lit window and a shut door, on a base board as wide as the stilts
  bx(House, '#9a7a55', 0.86, 0.07, 1.16, 0, 0.035, 0); bx(House, '#efe2c0', 0.6, 0.38, 0.5, 0, 0.26, 0);
  const roof = add(House, new THREE.ConeGeometry(0.5, 0.34, 4), '#e0483c', 0, 0.62, 0); roof.rotation.y = Math.PI / 4;
  bx(House, '#ffd84a', 0.16, 0.14, 0.03, 0.13, 0.29, 0.26); bx(House, '#7a4a30', 0.13, 0.24, 0.03, -0.14, 0.2, 0.26); bx(House, '#ffd84a', 0.03, 0.13, 0.16, 0.31, 0.29, 0); bx(House, '#59606c', 0.1, 0.2, 0.1, -0.2, 0.62, -0.08);
  const zz = (p, s) => { const g = grp(p); bx(g, PALE, s, s * 0.22, 0.03, 0, s / 2, 0); bx(g, PALE, s, s * 0.22, 0.03, 0, -s / 2, 0); const d = bx(g, PALE, s * 1.25, s * 0.22, 0.03, 0, 0, 0); d.rotation.z = 0.75; return g; };
  const zs = [zz(Z, 0.12), zz(Z, 0.16)];
  // the louse: segments strung along a spine that can curl into a ball
  const radii = [0.22, 0.3, 0.37, 0.4, 0.38, 0.32, 0.24];
  const seg = radii.map((r, i) => { const g = grp(W); const dome = add(g, new THREE.SphereGeometry(r, 16, 10, 0, TAU, 0, Math.PI * 0.56), i % 2 ? V1 : V2); dome.scale.set(0.55, 1, 1.08); const rim = add(g, new THREE.TorusGeometry(r * 0.99, 0.028, 6, 24, Math.PI), V3, -0.07, 0, 0); rim.rotation.y = Math.PI / 2; rim.scale.x = 1.08; return g; });
  for (const k of [-1, 1]) rod(seg[0], V3, [-0.05, 0.04, k * 0.1], [-0.27, -0.02, k * 0.17], 0.045, 0.012); // the two tail prongs
  const legs = []; for (let i = 0; i < 6; i++) for (const k of [-1, 1]) { const g = grp(W); legs.push({ a: link(g, V3, 0.035), b: link(g, V3, 0.028), i, k }); }
  const head = grp(W); ball(head, V1, 0.2, 0, 0, 0, 0.95, 0.85, 1.15);
  const eyes = [], feel = [];
  for (const k of [-1, 1]) { rod(head, V1, [0.06, 0.08, k * 0.12], [0.2, 0.26, k * 0.2], 0.035); eyes.push(eye(head, [0.22, 0.29, k * 0.21], 0.095, [0.85, 0, k * 0.5])); const f = grp(head, 0.14, 0, k * 0.1); tube(f, V3, [[0, 0, 0], [0.2, 0.12, k * 0.16], [0.32, -0.08, k * 0.26]], 0.025); feel.push(f); }
  const X0 = -1.08, X1 = 0.55, STEP = 0.19;
  return { G, tick(u) {
    // creep up to the sleeping house, hoist it, carry it; watched: curl into a pill; uncurl and back out
    const creep = S(0.02, 0.4, u), leave = S(0.82, 0.99, u), c = env(u, 0.5, 0.62, 0.72, 0.82);
    const x = L(L(X0, X1, creep), X0, leave), d = L(X0, X1, creep) - X0 + leave * (X0 - X1);
    const rock = sin(S(0.6, 0.74, u) * TAU * 2) * env(u, 0.58, 0.62, 0.7, 0.76);
    // spine: arc length s from the middle segment; curled, it goes once round a circle of radius R
    const LEN = 1.62, R = LEN / TAU, k = c / R, cy = L(0.14, 2 * R + 0.27, c); // curled, the spine's ring rests its two ends on the floor
    const at = (s) => (k < 1e-3 ? [s, cy, 0] : [sin(k * s) / k, cy - (1 - cos(k * s)) / k, -k * s]);
    const moving = max(env(u, 0.02, 0.05, 0.36, 0.4), env(u, 0.82, 0.85, 0.96, 0.99));
    W.position.set(x + 0.12 * rock - 0.04 * c, 0, 0); W.rotation.z = 0;
    const turn = -0.45 * rock, ct = cos(turn), st = sin(turn), mid = cy - R * c;
    const spin = (q) => [q[0] * ct - (q[1] - mid) * st, mid + q[0] * st + (q[1] - mid) * ct, q[2] + turn];
    seg.forEach((g, i) => { const q = spin(at(-0.66 + i * STEP)); g.position.set(q[0], q[1] + 0.022 * moving * sin(d * 22 - i * 0.9) + 0.008 * sin(u * TAU * 6 - i * 0.5) * (1 - c), 0); g.rotation.z = q[2]; g.scale.setScalar(1 + 0.02 * sin(u * TAU * 5 - i * 0.3)); });
    const h = spin(at(0.66)); head.position.set(h[0], h[1] + 0.06 * (1 - c), 0); head.rotation.z = h[2] * (1 - 0.45 * c) + 0.12 * sin(u * TAU * 4) * (1 - c) * (1 - moving); head.scale.setScalar(1 - 0.12 * c);
    eyes.forEach((e) => { e.scale.y = blink(u, 7, 0.46, 0.78) * (1 - 0.75 * env(u, 0.62, 0.65, 0.69, 0.72)); });
    feel.forEach((f, i) => { f.rotation.z = 0.22 * sin(u * TAU * 9 + i * 2) - 0.5 * c; f.rotation.y = 0.2 * sin(u * TAU * 7 + i * 3); });
    legs.forEach(({ a, b, i, k: side }) => {
      const sx = -0.56 + i * STEP, q = spin(at(sx)), ang = q[2], inx = -sin(ang), iny = cos(ang);
      const g = tread(d, 0.2, i * 0.34 + (side > 0 ? 0.5 : 0), 0.55);
      const hip = [q[0] + 0.02 * inx, q[1] + 0.02 * iny, side * 0.3];
      const foot0 = [sx + g.x, 0.02 + 0.09 * g.y, side * 0.51], foot1 = [q[0] - 0.16 * inx, q[1] - 0.16 * iny, side * 0.34], foot = L3(foot0, foot1, c);
      const knee = L3(hip, foot, 0.5); knee[2] += side * 0.08; knee[1] += 0.05 * (1 - c);
      place(a, hip, knee); place(b, knee, foot);
    });
    const on = S(-1.0, -0.72, x), top = L(0.575, 2 * R + 0.71, c);
    House.position.set(0.7 + 0.1 * rock - 0.02 * c, top * on + 0.012 * sin(u * TAU * 5) * on + 0.07 * bump(x, -0.86, -0.6), 0);
    House.rotation.z = -0.14 * sin(Math.PI * on) + 0.035 * sin(d * 14) * on * moving + 0.07 * rock;
    zs.forEach((z, i) => { const f = (u * 4 + i * 0.5) % 1; z.position.set(1.0 + 0.22 * f + 0.08 * i, House.position.y + 0.66 + 0.4 * f, 0.1); z.scale.setScalar(max(0.001, S(0, 0.2, f) * (1 - S(0.75, 1, f)))); });
  } };
}

// ---- axolotl: walks, loses a leg and a gill, buds them back
function axolotl() {
  const G = new THREE.Group(), B = grp(G), a = '#ff9ec4', b = '#e5638f', g1 = '#ff4f7e';
  const floorG = grp(G); floorG.userData.detached = true; const SPAN = 2.4, dashes = []; for (let i = 0; i < 6; i++) dashes.push(bx(floorG, '#6a5230', 0.22, 0.02, 0.1, 0, 0.01, i % 2 ? 0.55 : -0.55));
  const spine = []; for (let i = 0; i < 6; i++) spine.push(ball(B, a, 0.28 - i * 0.018, 0.36 - i * 0.2, 0.42, 0, 1.15, 0.82, 1));
  const tail = []; for (let i = 0; i < 7; i++) { const t = grp(B); ball(t, a, 0.17 - i * 0.012, 0, 0, 0, 1.4, 0.9, 0.85); ball(t, b, 0.22 - i * 0.016, 0, 0.02, 0, 0.8, 1.45, 0.25); tail.push(t); }
  const H = grp(B, 0.66, 0.54, 0); ball(H, a, 0.34, 0, 0, 0, 1.05, 0.8, 1.22);
  const eyes = [];
  for (const k of [-1, 1]) { eyes.push(eye(H, [0.2, 0.11, k * 0.3], 0.1, [0.8, 0.15, k * 0.55])); ball(H, b, 0.06, 0.24, -0.06, k * 0.3, 0.6, 0.6, 1); }
  tube(H, INK, [[0.27, -0.07, -0.24], [0.37, -0.13, 0], [0.27, -0.07, 0.24]], 0.022);
  const gills = []; for (const k of [-1, 1]) for (let i = 0; i < 3; i++) {
    const g = grp(H, -0.1 - i * 0.04, 0.16 - i * 0.14, k * 0.34);
    const tip = [-0.2 - i * 0.05, 0.34 - i * 0.18, k * (0.22 + i * 0.05)]; rod(g, b, [0, 0, 0], tip, 0.055, 0.03);
    for (let j = 1; j <= 4; j++) { const f = j / 4.2, q = tip.map((v) => v * f); ball(g, g1, 0.065 - j * 0.004, q[0] - 0.03, q[1] + 0.04, q[2]); ball(g, g1, 0.05, q[0] + 0.03, q[1] - 0.03, q[2]); }
    gills.push({ g, k, i });
  }
  const legs = []; for (const k of [-1, 1]) for (const [j, x] of [0.28, -0.42].entries()) {
    const g = grp(B); const up = link(g, a, 0.082), low = link(g, a, 0.065), el = ball(g, a, 0.085, 0, 0, 0), foot = grp(g);
    ball(foot, b, 0.075, 0, 0, 0, 1.2, 0.6, 1); for (let t = -1; t <= 1; t++) ball(foot, b, 0.048, 0.08, -0.01, t * 0.07, 1.4, 0.7, 1);
    legs.push({ up, low, el, foot, x, k, j });
  }
  const STRIDE = 0.4, N = 6, D = STRIDE * N;
  return { G, tick(u) {
    const d = u * D, w = TAU * d / STRIDE;
    dashes.forEach((q, i) => { const f = ((i * SPAN / 6 - d * (SPAN / D)) % SPAN + SPAN) % SPAN; q.position.x = f - 1.3; const s = max(0.001, S(0, 0.3, f) * (1 - S(SPAN - 0.3, SPAN, f))); q.scale.set(s, 1, s); });
    spine.forEach((s, i) => { s.position.z = 0.08 * sin(w - i * 0.9); s.position.y = 0.42 + 0.018 * sin(w * 2 - i * 0.7); });
    tail.forEach((t, i) => { t.position.set(-0.73 - i * 0.115, 0.42 + i * 0.01, 0.08 * sin(w - 4.5) * (1 + i * 0.2) + 0.14 * (i / 6) * sin(w - 4.5 - i * 0.55)); t.rotation.y = 0.24 * (i / 6) * cos(w - 4.5 - i * 0.55); });
    H.position.z = 0.08 * sin(w + 0.9); H.rotation.y = 0.17 * sin(w + 1.6); H.position.y = 0.54 + 0.035 * sin(w * 2 + 0.6); H.rotation.z = 0.04 * sin(w * 2);
    eyes.forEach((e) => { e.scale.y = blink(u, 6, 0.12, 0.47, 0.86); });
    const lost = S(0.2, 0.26, u), grow = S(0.4, 0.94, u), k1 = u < 0.33 ? 1 - lost : grow + (1 - grow) * 0;
    const stump = max(0.22, k1);
    legs.forEach(({ up, low, el, foot, x, k, j }) => {
      const it = k > 0 && j === 1, s = it ? stump : 1;
      const g = tread(d, STRIDE, (k > 0 ? 0 : 0.5) + j * 0.5, 0.62);
      const hip = [x, 0.38, k * 0.17 + 0.08 * sin(w - j * 3.6)], full = [x + g.x + 0.08, 0.06 + 0.13 * g.y, k * 0.54];
      const toe = L3(hip, full, s), elbow = L3(hip, [x + g.x * 0.4, 0.33 + 0.06 * g.y, k * 0.45], s);
      place(up, hip, elbow); place(low, elbow, toe); el.position.set(...elbow); foot.position.set(...toe); foot.scale.setScalar(s); up.scale.x = up.scale.z = 0.6 + 0.4 * s;
    });
    gills.forEach(({ g, k, i }) => { g.rotation.z = 0.2 * sin(w - 1.2 - i * 0.6) + 0.05; g.rotation.x = 0.12 * k * sin(w * 2 - i); g.scale.setScalar(k > 0 && i === 0 ? stump : 1); });
  } };
}

// ---- nautilus: a cutaway shell of sealed rooms; one goes dark and it swims on
function sector(p, c, r0, r1, a0, a1, z, depth) {
  const s = new THREE.Shape(), N = 8, at = (r, a) => [r * cos(a), r * sin(a)];
  for (let i = 0; i <= N; i++) { const f = i / N, q = at(L(r0[1], r1[1], f), L(a0, a1, f)); i ? s.lineTo(...q) : s.moveTo(...q); }
  for (let i = N; i >= 0; i--) { const f = i / N, q = at(L(r0[0], r1[0], f), L(a0, a1, f)); s.lineTo(...q); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); g.translate(0, 0, z - depth / 2); return add(p, g, c);
}
function nautilus() {
  const G = new THREE.Group(), B = grp(G), Sh = grp(B, -0.2, 0, 0), C = '#f6ead2', RS = '#c8502f';
  const R = (a) => 0.86 * Math.exp(-0.19 * (a + 0.9)); // a = angle turned back from the mouth
  const rad = (i) => R(-0.9 + i * 0.5);
  const rooms = [], N = 13;
  for (let i = 0; i < N; i++) {
    const t0 = -0.9 + i * 0.5, t1 = t0 + 0.5, a0 = t0, a1 = t1, o0 = rad(i), o1 = rad(i + 1), in0 = o0 * 0.42, in1 = o1 * 0.42;
    sector(Sh, i % 2 ? C : RS, [in0, o0], [in1, o1], a0, a1, 0, 0.34 * (1 - i * 0.04));
    sector(Sh, i % 2 ? '#c9b48e' : '#7f2f22', [o0 * 0.2, in0], [o1 * 0.2, in1], a0, a1, 0, 0.34 * (1 - i * 0.04));
    if (i < 9) for (const z of [-1, 1]) {
      const d = z * (0.175 * (1 - i * 0.04));
      const q = sector(Sh, '#7fe0d0', [o0 * 0.5, o0 * 0.84], [o1 * 0.5, o1 * 0.84], a0 + 0.09, a1 - 0.05, d, 0.02); q.material = q.material.clone(); rooms.push({ i, m: q });
    }
  }
  ball(Sh, C, 0.14, 0, 0, 0, 1, 1, 1.1);
  // the animal in the mouth of the shell: hood, big eye, short tentacles
  const A = grp(B, 0.34, -0.42, 0); ball(A, '#f4b890', 0.3, 0, 0, 0, 1.05, 0.95, 0.85); ball(A, '#a83c2c', 0.27, -0.02, 0.17, 0, 1.3, 0.55, 0.92);
  for (const [x, z] of [[-0.18, 0.1], [0.02, -0.12], [0.14, 0.13], [0.24, -0.04], [-0.04, 0.16], [-0.1, -0.15]]) ball(A, '#fff2df', 0.038, x, 0.3 - 0.35 * (x - 0.02) ** 2, z); // the spotted hood
  for (const k of [-1, 1]) eye(A, [0.08, 0.0, k * 0.24], 0.135, [0.55, 0, k * 0.8], '#ffd84a');
  const T = grp(A), eyes = A.children.filter((c) => c.isGroup && c !== T);
  const LIT = new THREE.Color('#7fe0d0'), OFF = new THREE.Color('#231a3a');
  return { G, tick(u) {
    // three jet pulses a loop: a squeeze, a push, a long glide
    const jet = sin(u * TAU * 3), push = sin(u * TAU * 3 - 1.1);
    B.position.set(0.3 * sin(u * TAU) + 0.07 * push, 1.08 + 0.24 * sin(u * TAU * 2) + 0.05 * jet, 0); B.rotation.z = 0.13 * sin(u * TAU + 1) + 0.05 * push; Sh.rotation.z = 0.07 * sin(u * TAU * 3 - 1.9);
    A.scale.set(1 + 0.05 * jet, 1 - 0.04 * jet, 1); A.rotation.z = 0.08 * sin(u * TAU * 3 - 0.5);
    eyes.forEach((e) => { e.scale.y = blink(u, 7, 0.14, 0.5, 0.78); });
    // two rooms fill with dark one after the other, and clear again
    rooms.forEach((r) => { const late = r.i === 3 ? 0.05 : 0, k = r.i === 2 || r.i === 3 ? env(u, 0.24 + late, 0.36 + late, 0.78 + late, 0.9 + late) : 0; r.m.material.color.copy(LIT).lerp(OFF, k); });
    T.children.forEach((o) => o.geometry.dispose()); T.clear();
    for (let i = 0; i < 9; i++) {
      const z = (i % 3 - 1) * 0.16, y = -0.02 - floor(i / 3) * 0.11, w = sin(u * TAU * 6 - i * 0.5), w2 = sin(u * TAU * 6 - i * 0.5 - 1.2), len = 0.52 + 0.1 * sin(u * TAU * 3 - 1.6);
      const pts = [[0.2, y, z], [0.2 + len * 0.45, y - 0.04 + 0.08 * w, z * 1.3], [0.2 + len * 0.8, y - 0.13 + 0.11 * w2, z * 1.6], [0.2 + len, y - 0.19 + 0.15 * sin(u * TAU * 6 - i * 0.5 - 2.3), z * 1.8]];
      tube(T, i % 2 ? '#f4b890' : '#ffd9b8', pts, 0.04); ball(T, '#ffd9b8', 0.048, ...pts[3]);
    }
  } };
}

// ---- emperor penguins: two meet at a gap, each waits for the other for ever, until the chick stops one
function penguinBody() {
  const g = new THREE.Group(), B = grp(g), K = '#232a40', W = '#f6f4ea', Y = '#ffc23d', O = '#ff8a3d';
  ball(B, K, 0.4, -0.05, 0.78, 0, 0.95, 1.6, 0.98); ball(B, W, 0.36, 0.07, 0.72, 0, 0.9, 1.6, 0.95); ball(B, '#ffe79a', 0.22, 0.12, 1.12, 0, 0.95, 0.9, 1.15);
  rod(B, K, [-0.28, 0.34, 0], [-0.52, 0.1, 0], 0.13, 0.015);
  const H = grp(B, 0.02, 1.43, 0); ball(H, K, 0.25, 0, 0, 0, 1.05, 0.95, 1);
  rod(H, K, [0.18, 0.0, 0], [0.38, -0.02, 0], 0.085, 0.05); rod(H, K, [0.37, -0.02, 0], [0.5, -0.1, 0], 0.05, 0.012); rod(H, O, [0.2, -0.05, 0], [0.4, -0.075, 0], 0.032, 0.015);
  const eyes = [];
  for (const k of [-1, 1]) { ball(H, Y, 0.13, -0.09, -0.08, k * 0.17, 0.9, 1.2, 0.6); eyes.push(eye(H, [0.14, 0.07, k * 0.19], 0.08, [0.75, -0.1, k * 0.6])); }
  const wings = [-1, 1].map((k) => { const w = grp(B, -0.04, 1.04, k * 0.31); ball(w, K, 0.13, 0, -0.3, k * 0.05, 0.9, 3, 0.45); return { w, k }; });
  const feet = [-1, 1].map((k) => { const f = grp(g); ball(f, '#4a3a44', 0.09, 0.14, 0.052, 0, 2.2, 0.55, 1.1); for (const z of [-0.06, 0, 0.06]) ball(f, O, 0.028, 0.33, 0.045, z); const leg = link(g, '#4a3a44', 0.075); return { f, leg, k }; });
  return { g, B, H, eyes, wings, feet };
}
/** a walk along straight legs of floor: at time u the body's place, each foot's place and how high it is lifted */
function route(u, start, legsOf) {
  let from = start;
  for (const [a, b, to, n] of legsOf) {
    if (u < a) break;
    if (u < b) { const w = walker((u - a) / (b - a), n), at = (d) => [L(from[0], to[0], d / n), L(from[1], to[1], d / n)]; return { body: at(w.body), feet: w.feet.map(at), lift: w.lift }; }
    from = to;
  }
  return { body: from, feet: [from, from], lift: [0, 0] };
}
function chick() {
  const g = new THREE.Group(), B = grp(g), F = '#b9bdc9';
  ball(B, F, 0.24, 0, 0.26, 0, 1, 1.15, 0.95); for (const k of [-1, 1]) { ball(g, '#4a3a44', 0.07, k * 0.1, 0.03, 0.08, 1, 0.55, 1.6); }
  const H = grp(B, 0, 0.6, 0); ball(H, '#20242f', 0.18, 0, 0, 0); ball(H, '#f6f4ea', 0.15, 0, -0.03, 0.06, 1.05, 0.9, 0.9); rod(H, '#20242f', [0, -0.05, 0.17], [0, -0.08, 0.3], 0.045, 0.008);
  const eyes = [-1, 1].map((k) => eye(H, [k * 0.075, 0.015, 0.165], 0.05, [k * 0.1, 0, 1]));
  return { g, B, H, eyes };
}
function penguin() {
  const Root = new THREE.Group(), G = grp(Root), P = [penguinBody(), penguinBody()]; G.rotation.y = 0.55; G.add(P[0].g, P[1].g); // seen side-on: the gap runs left to right
  // the gap: two blocks of ice, one behind and one in front, room for one penguin between them
  const ice = grp(G); ice.userData.detached = true; for (const z of [-0.7, 0.7]) { bx(ice, '#8fd0ec', 0.36, 0.5, 0.34, 0, 0.25, z); bx(ice, '#e8fbff', 0.4, 0.08, 0.38, 0, 0.52, z); }
  const C = chick(); G.add(C.g); C.g.position.set(0, 0.55, 0.7);
  // its sign: no way through for you
  const arm = link(G, '#b9bdc9', 0.05), stick = link(G, '#8a5a2a', 0.028), sign = grp(G);
  const disc = add(sign, new THREE.CylinderGeometry(0.25, 0.25, 0.06, 8), '#e8332f'); disc.rotation.set(Math.PI / 2, Math.PI / 8, 0); bx(sign, '#ffffff', 0.3, 0.08, 0.09, 0, 0, 0);
  const NEAR = 1.2, END = 1.45;
  const A = [[0.02, 0.13, [-NEAR, 0], 3], [0.53, 0.64, [-1.45, -0.85], 3], [0.73, 0.79, [-0.7, -1.0], 2], [0.83, 0.855, [-0.45, 0], 2], [0.855, 0.925, [END, 0], 5]];
  const Bq = [[0.02, 0.13, [NEAR, 0], 3], [0.65, 0.8, [-END, 0], 8]];
  return { G: Root, tick(u) {
    const paths = [route(u, [-END, 0], A), route(u, [END, 0], Bq)];
    // a turn on the spot at the end, so the loop starts again with the two swapped
    const turn = [S(0.925, 0.995, u), S(0.82, 0.9, u)];
    P.forEach((p, i) => {
      const { body, feet, lift } = paths[i], yaw = (i ? Math.PI : 0) + Math.PI * turn[i], c = cos(yaw), sn = sin(yaw);
      const step = turn[i] > 0 && turn[i] < 1 ? [max(0, sin(turn[i] * TAU * 1.5)), max(0, -sin(turn[i] * TAU * 1.5))] : [0, 0];
      p.g.position.set(body[0], 0, body[1]); p.g.rotation.y = yaw;
      const rock = lift[0] - lift[1] + step[0] - step[1], br = sin(u * TAU * 6);
      // "after you": a deep bow with a flipper swept toward the gap, both at the very same moment, twice
      const bow = bump(u, 0.15, 0.29) + bump(u, 0.31, 0.45), flinch = i ? 0 : bump(u, 0.48, 0.56), thanks = i ? bump(u, 0.585, 0.66) : 0;
      p.B.rotation.set(0.11 * rock, 0, -0.46 * bow - 0.22 * thanks + 0.36 * flinch);
      p.B.position.set(0, 0.012 * br + 0.035 * (lift[0] + lift[1]) + 0.2 * flinch, 0);
      p.H.rotation.set(0, 0.18 * sin(u * TAU * 8) * env(u, 0.43, 0.45, 0.48, 0.5), -0.2 * bow - 0.3 * thanks + 0.3 * flinch - 0.3 * (i ? 0 : env(u, 0.64, 0.68, 0.76, 0.8)));
      p.eyes.forEach((e) => { e.scale.y = blink(u, 9, 0.095, 0.465, 0.75) * (1 - 0.0); });
      p.wings.forEach(({ w: q, k }) => {
        const near = k === (i ? -1 : 1); // the flipper on the side we see
        q.rotation.set(-k * (0.14 + 0.45 * bow * (near ? 1 : 0.3) + 0.7 * flinch + 0.12 * (lift[0] + lift[1]) + 0.03 * br), 0, (near ? 1.6 : 0.8) * bow + 0.12 * rock);
      });
      p.feet.forEach((f, j) => {
        const k = f.k, wx = feet[j][0] - body[0], wz = feet[j][1] - body[1]; // the foot's place on the floor, as the body sees it
        const fx = wx * c - wz * sn, fz = wx * sn + wz * c + k * 0.17, up = 0.13 * (lift[j] + step[j]);
        f.f.position.set(fx, up, fz); place(f.leg, [-0.03, 0.34, k * 0.17], [fx + 0.05, 0.07 + up, fz]);
      });
    });
    // the chick watches one, then the other; it has had enough, and swings the sign into one face
    const stop = env(u, 0.43, 0.5, 0.6, 0.66), clear = env(u, 0.6, 0.66, 0.9, 0.98), hop = bump(u, 0.45, 0.53);
    C.g.position.y = 0.55 + 0.14 * hop; C.B.scale.set(1, 1 + 0.02 * sin(u * TAU * 9) - 0.08 * bump(u, 0.42, 0.46), 1);
    C.H.rotation.set(0, 0.7 * sin(u * TAU * 7) * env(u, 0.1, 0.16, 0.4, 0.44) - 0.65 * stop + 0.55 * env(u, 0.66, 0.72, 0.8, 0.86), 0.1 * stop);
    C.eyes.forEach((e) => { e.scale.y = blink(u, 9, 0.22, 0.62, 0.93); });
    // at rest it hangs edge-on, so no red shows; it swings round into the face only when the chick has had enough
    const at = L3(L3([0.42, 0.95, 1.02], [-0.66, 1.46, 0.5], stop), [0.1, 2.05, 0.95], clear);
    const hand = [L(0.3, -0.24, stop) * (1 - clear) + 0.24 * clear, 0.9 + C.g.position.y - 0.55 + 0.1 * clear, 0.98];
    at[1] += 0.65 * sin(Math.PI * stop); at[2] += 0.2 * sin(Math.PI * stop); // it goes up and over the chick's head, never through it
    sign.position.set(...at); sign.rotation.set(0, L(Math.PI / 2 - 0.55, -0.55, max(stop, clear)), 0.12 * sin(u * TAU * 16) * env(u, 0.5, 0.52, 0.57, 0.6)); sign.scale.setScalar(0.75 + 0.6 * stop * (1 - clear) + 0.35 * clear + 0.3 * bump(u, 0.47, 0.55));
    place(arm, [L(0.17, -0.17, stop) * (1 - clear) + 0.17 * clear, 0.34 + C.g.position.y, 0.88], hand); place(stick, hand, at);
  } };
}

sketch('horse-vmm', horse, 1.7, 0.95, 0, 6);
sketch('trapdoor-spider-ring-1', spider, 1.45, 0.95, 0, 7);
sketch('woodlouse-ring-1', louse, 1.6, 0.8, 0, 7.5);
sketch('octopus-drivers', octoDrivers, 1.45, 0.78, 0, 6);
sketch('octopus-kernel-block', octoBlock, 1.65, 1.08, 0, 6);
sketch('octopus-ring-3', octoRing3, 1.4, 0.55, 0, 7);
sketch('octopus-uarch', octoUarch, 1.6, 0.7, 0, 7);
sketch('axolotl-me-minix-user', axolotl, 1.5, 0.5, 0, 6);
sketch('nautilus-me-minix-kern', nautilus, 1.6, 0.95, 0, 7);
sketch('penguin-me-minix-kern', penguin, 1.75, 1.02, 0, 9);
