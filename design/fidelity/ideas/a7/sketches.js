// Agent 7: pantomime horse, trapdoor spider, woodlouse, octopus (four forms), axolotl, nautilus. Creatures face +x.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared parts
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const bez = (p, t) => { const q = 1 - t; return [0, 1, 2].map((i) => q * q * q * p[0][i] + 3 * q * q * t * p[1][i] + 3 * q * t * t * p[2][i] + t * t * t * p[3][i]); };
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
/** one arm along a bezier: a taper of beads with pale suckers under it; returns its tip */
function arm(p, pts, r0 = 0.13, r1 = 0.045, n = 16) {
  for (let i = 0; i < n; i++) { const t = i / (n - 1), q = bez(pts, t), r = L(r0, r1, t); ball(p, i % 2 ? OC : OC2, r, ...q); if (i % 3 === 1 && i < n - 1) ball(p, SUCK, r * 0.48, q[0], q[1] - r * 0.7, q[2] + r * 0.55); }
  return pts[3];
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
  const sock = grp(G, 1.34, 0, 0.34); bx(sock, '#4b5568', 0.36, 0.14, 0.34, 0, 0.07, 0); bx(sock, INK, 0.2, 0.02, 0.16, 0, 0.145, 0);
  const lamp = ball(sock, '#6dffa0', 0.07, 0.13, 0.18, 0.13);
  const H = octoHead(B, 0.44);
  const ang = [28, 70, 112, 152, -152, -112, -70, -28];
  return { G, tick(u) {
    // it walks on seven arms while the eighth lifts its plug high and drives it into the socket
    const up = S(0.04, 0.26, u) * (1 - S(0.32, 0.44, u)), inn = S(0.32, 0.44, u) * (1 - S(0.78, 0.94, u)), step = u * TAU * 4;
    const bob = 0.07 * sin(step * 2) * (1 - inn);
    H.position.set(-0.02 + 0.1 * inn, 0.82 + bob + 0.14 * up - 0.16 * inn, 0); H.rotation.z = 0.16 * up - 0.14 * inn;
    lamp.visible = u > 0.44 && u < 0.82;
    A.clear();
    ang.forEach((d, i) => {
      const a = d * Math.PI / 180, ph = step + i * Math.PI, lift = i ? max(0, sin(ph)) * 0.22 : 0, sw = i ? 0.14 * cos(ph) : 0;
      let tip = [cos(a) * 1.0 + sw, 0.09 + lift, sin(a) * 0.88], mid = [cos(a) * 0.82, 0.55 + lift, sin(a) * 0.74], dir = [cos(a), 0, sin(a)];
      if (i === 0) {
        const rest = [0.9, 0.12, 0.42], high = [0.95, 1.75, 0.5], into = [1.34, 0.42, 0.34];
        tip = L3(L3(rest, high, up), into, inn); mid = L3(L3([0.72, 0.55, 0.3], [0.6, 1.6, 0.45], up), [1.05, 1.0, 0.36], inn); dir = L3(L3([1, 0, 0.3], [0.7, 0.7, 0], up), [0, -1, 0], inn);
      }
      const base = [cos(a) * 0.18 + H.position.x, H.position.y - 0.24, sin(a) * 0.2];
      arm(A, [base, [cos(a) * 0.55, 0.62, sin(a) * 0.5], mid, tip], 0.13, 0.055);
      plug(A, i, tip, dir);
    });
  } };
}
// kernel block layer: a juggler's fan of numbered parcels, let go in a jumbled order
function octoBlock() {
  const G = new THREE.Group(), B = grp(G), A = grp(G), P = grp(G);
  const H = octoHead(B, 0.4);
  bx(G, '#2f3544', 1.3, 0.22, 0.9, 0, 0.11, 0);
  const spots = [[-1.35, 0.62, 0.1], [-1.15, 1.32, -0.15], [-0.62, 1.82, 0.05], [0.0, 2.02, -0.3], [0.66, 1.84, 0.05], [1.2, 1.36, -0.15], [1.38, 0.66, 0.1], [0.95, 0.3, 0.75]];
  const when = [0.52, 0.16, 0.76, 0.34, 0.04, 0.64, 0.25, 0.86];
  const boxes = spots.map((_, i) => [crate(P, i + 1, 0.34), crate(P, i + 1, 0.34)]);
  return { G, tick(u) {
    H.position.set(0, 0.76 + 0.05 * sin(u * TAU * 4), 0); H.rotation.y = -0.5; H.rotation.z = 0.08 * sin(u * TAU * 2);
    A.clear();
    spots.forEach((s, i) => {
      const k = (u - when[i] + 1) % 1, out = S(0, 0.14, k), fresh = S(0.16, 0.34, k);
      // the finished parcel flies off and shrinks; the arm dips and comes up with the next one
      const gone = boxes[i][0], next = boxes[i][1], dip = sin(Math.PI * min(1, k / 0.34)) * 0.38;
      const tip = [s[0] * (1 - 0.3 * (dip / 0.38)), s[1] - dip * (s[1] > 0.5 ? 1 : 0.1), s[2]];
      gone.visible = k < 0.16; gone.position.set(s[0] * (1 + 0.14 * out), s[1] + 0.32 * out, s[2] + 0.2 * out); gone.scale.setScalar(max(0.05, 1 - 0.85 * out)); gone.rotation.z = out * 3;
      next.visible = k >= 0.16; next.scale.setScalar(0.35 + 0.65 * fresh); next.position.set(tip[0], tip[1] + 0.12, tip[2] + 0.06); next.rotation.z = 0.06 * sin(u * TAU * 3 + i);
      const a = Math.atan2(s[1] - 0.9, s[0]);
      arm(A, [[s[0] * 0.14, 0.52, s[2] * 0.3], [s[0] * 0.55, 0.3 + 0.2 * sin(u * TAU * 2 + i), s[2] + 0.2], [tip[0] - cos(a) * 0.35, tip[1] - 0.4, tip[2]], [tip[0], tip[1] - 0.05, tip[2]]], 0.12, 0.055);
    });
  } };
}
// ring -3: flat and wide, head asleep on the shore rocks while the arm tips get on with their own jobs
function octoRing3() {
  const G = new THREE.Group(), B = grp(G), A = grp(G), W = grp(G);
  for (const [x, y, z, r] of [[-0.25, 0.14, -0.2, 0.36], [0.22, 0.1, -0.32, 0.27], [-0.7, 0.1, 0.05, 0.25]]) ball(G, '#59606c', r, x, y, z, 1.25, 0.75, 1);
  const H = octoHead(B, 0.44, true);
  const lever = (x, z) => { const g = grp(G, x, 0, z); bx(g, '#3b4252', 0.3, 0.16, 0.26, 0, 0.08, 0); const h = grp(g, 0, 0.16, 0); rod(h, PALE, [0, 0, 0], [0, 0.3, 0], 0.035); ball(h, '#ff6b4a', 0.085, 0, 0.32, 0); const l = ball(g, '#6dffa0', 0.06, 0.1, 0.19, 0.12); return { h, l, x, z }; };
  const lv = [lever(1.25, -0.35), lever(-1.35, 0.55)];
  const piles = [[0.35, 0.95], [1.35, 0.7]];
  for (const [i, [x, z]] of piles.entries()) bx(G, i ? '#3fb8c8' : '#e0b04a', 0.46, 0.03, 0.36, x, 0.015, z);
  const zs = [0, 1].map(() => { const g = grp(G); bx(g, PALE, 0.2, 0.05, 0.04, 0, 0.09, 0); bx(g, PALE, 0.2, 0.05, 0.04, 0, -0.09, 0); const d = bx(g, PALE, 0.23, 0.05, 0.04, 0, 0, 0); d.rotation.z = 0.8; return g; });
  const peb = [0, 1, 2, 3].map((i) => ball(W, i % 2 ? '#4fd0e0' : '#ffc857', 0.11, 0, 0, 0, 1.2, 0.8, 1));
  return { G, tick(u) {
    const br = sin(u * TAU);
    H.position.set(0, 0.68 + 0.11 * br, 0); H.rotation.z = -0.14 - 0.06 * br; H.rotation.y = -1.0; H.scale.set(1 + 0.03 * br, 1 + 0.07 * br, 1);
    zs.forEach((z, i) => { const k = (u + i * 0.5) % 1; z.position.set(0.55 + 0.5 * k + 0.07 * sin(k * TAU), 1.05 + 0.62 * k, 0.15); z.rotation.y = 0.55; z.scale.setScalar(max(0.05, (0.6 + 0.7 * k) * (1 - S(0.85, 1, k)) * S(0, 0.1, k))); });
    A.clear();
    // arm 1 and 2 pass pebbles from the gold mat to the blue mat and back, out of step
    [0, 1].forEach((k) => {
      const t = (u * 2 + k * 0.5) % 1, s = S(0.1, 0.55, t), back = S(0.65, 1, t), x = L(L(piles[0][0], piles[1][0], s), piles[0][0], back), y = 0.14 + 0.42 * (sin(Math.PI * s) + 0.45 * sin(Math.PI * back)), z = L(piles[0][1], piles[1][1], x > 0.85 ? 1 : 0) + 0.18 * k;
      const zz = L(piles[0][1], piles[1][1], (x - piles[0][0]) / (piles[1][0] - piles[0][0])) + (k ? 0.24 : -0.06);
      const p = peb[k]; p.visible = t < 0.62; p.position.set(x, y - 0.06, zz);
      arm(A, [[0.34, 0.3, 0.1 + 0.2 * k], [0.7 + 0.2 * k, 0.45, 0.5 + 0.3 * k], [x - 0.1, y + 0.25, zz], [x, y + 0.06, zz]], 0.12, 0.045);
    });
    peb[2].position.set(piles[0][0] - 0.12, 0.09, piles[0][1] + 0.05); peb[3].position.set(piles[1][0] + 0.1, 0.09, piles[1][1] + 0.05);
    // arms 3 and 4 throw switches
    lv.forEach((v, i) => {
      const on = S(0.2, 0.3, (u + i * 0.37) % 1) * (1 - S(0.7, 0.8, (u + i * 0.37) % 1)), tilt = 0.6 - 1.2 * on;
      v.h.rotation.z = tilt; v.l.visible = on > 0.5;
      const tip = [v.x - sin(tilt) * 0.34, 0.16 + cos(tilt) * 0.34, v.z + 0.05], s = i ? -1 : 1;
      arm(A, [[s * 0.15, 0.36, i ? 0.2 : -0.15], [s * 0.55, 0.05, v.z + (i ? 0.2 : -0.1)], [tip[0] - s * 0.4, 0.7, v.z], tip], 0.12, 0.045);
    });
    // the other four trail loose, their tips twitching
    [[-0.55, 1.1], [-1.55, -0.3], [0.7, -0.95], [-0.7, -0.9]].forEach(([x, z], i) => {
      const tw = sin(u * TAU * 3 + i * 1.7);
      arm(A, [[x * 0.15, 0.3, z * 0.2], [x * 0.55 - 0.15, 0.05, z * 0.6], [x, 0.06, z + 0.2 * tw], [x + 0.18 * tw, 0.14 + 0.18 * max(0, tw), z - 0.12]], 0.12, 0.04);
    });
  } };
}
// uarch: finishes crates in any order, sets them down in numbered places, hands them on in order
function octoUarch() {
  const G = new THREE.Group(), B = grp(G), A = grp(G), P = grp(G);
  for (let i = 0; i < 7; i++) bx(G, i % 2 ? '#8a5f3c' : '#a5764a', 0.4, 0.12, 1.9, -1.25 + i * 0.43, -0.06, 0.1);
  const H = octoHead(B, 0.4);
  const slots = [-0.78, -0.26, 0.26, 0.78], SZ = 0.86;
  slots.forEach((x, i) => { bx(G, '#eef2f8', 0.42, 0.02, 0.42, x, 0.01, SZ); digit(G, i + 1, x, 0.06, SZ + 0.27, '#ffd84a', 0.055); });
  const boxes = slots.map((_, i) => crate(P, i + 1, 0.34));
  const start = [[-1.15, 0.5, -0.1], [-0.6, 1.3, -0.4], [0.75, 1.3, -0.35], [1.15, 0.5, -0.1]];
  const t0 = [0.28, 0.08, 0.48, 0.18]; // finished in the order 2, 4, 1, 3
  return { G, tick(u) {
    H.position.set(-0.02, 0.72 + 0.04 * sin(u * TAU * 4), -0.15); H.rotation.y = -1.0;
    A.clear();
    slots.forEach((x, i) => {
      const down = S(t0[i], t0[i] + 0.18, u), work = down < 0.02 ? sin(u * TAU * 8 + i * 2) : 0, gone = S(0.76 + i * 0.045, 0.82 + i * 0.045, u), renew = S(0.95, 1, u);
      const from = [start[i][0], start[i][1] + 0.07 * work, start[i][2]], to = [x, 0.19, SZ];
      let at = L3(from, to, down); at[1] += sin(Math.PI * down) * 0.4;
      const b = boxes[i];
      if (renew > 0) { at = from; b.scale.setScalar(max(0.05, renew)); b.visible = true; }
      else { b.scale.setScalar(1); b.visible = gone < 0.95; at = [at[0] + gone * 0.9, at[1] + gone * 0.1, at[2]]; if (gone > 0) b.scale.setScalar(1 - 0.9 * gone); }
      b.position.set(...at); b.rotation.z = 0.12 * work;
      const hold = down < 1 && renew === 0 ? 1 : renew, rest = [x * 0.9, 0.12, 0.42 + 0.1 * (i % 2)];
      const back = down >= 1 ? S(t0[i] + 0.18, t0[i] + 0.28, u) : 0;
      const tip = renew > 0 ? L3(rest, [from[0], from[1] - 0.18, from[2]], renew) : down < 1 ? [at[0], at[1] - 0.18, at[2]] : L3([x, 0.4, SZ - 0.1], rest, back);
      arm(A, [[x * 0.2, 0.45, -0.1], [start[i][0] * 0.8, 0.2 + hold * 0.3, 0.2], [tip[0], tip[1] - 0.1 + 0.3 * (1 - hold), tip[2] - 0.35], tip], 0.12, 0.05);
    });
    [[-1.2, -0.55], [-0.45, -0.95], [0.45, -0.95], [1.2, -0.55]].forEach(([x, z], i) => { const tw = sin(u * TAU * 2 + i * 1.6); arm(A, [[x * 0.2, 0.4, -0.25], [x * 0.6, 0.1, z * 0.6], [x * 0.9, 0.06, z], [x + 0.16 * tw, 0.2 + 0.14 * tw, z + 0.12]], 0.12, 0.04); });
  } };
}

// ---- pantomime horse: two performers in one cloth skin
const CL = '#3f7fd8', CL2 = '#2c5aa8', PATCH = '#e85fa8', HOSE = '#f1ead8';
function leg(p, x, z) { const g = grp(p, x, 0.66, z); rod(g, CL2, [0, 0.08, 0], [0.04, -0.2, 0], 0.13, 0.105); rod(g, HOSE, [0.04, -0.2, 0], [0, -0.54, 0], 0.085, 0.07); for (const y of [-0.3, -0.42]) rod(g, PATCH, [0.028, y, 0], [0.022, y - 0.05, 0], 0.092); ball(g, '#4a2b22', 0.12, 0.08, -0.57, 0, 1.6, 0.75, 1); return g; }
function half(front) {
  const g = new THREE.Group(), s = front ? 1 : -1;
  const body = grp(g, 0, 0.98, 0);
  ball(body, CL, 0.38, s * 0.08, 0, 0, 1.1, 0.95, 0.9);
  rod(body, CL, [s * 0.08, 0, 0], [-s * 0.34, 0, 0], 0.36, 0.34);
  // the open seam: hem, the dark inside and a row of fasteners
  const hem = add(body, new THREE.TorusGeometry(0.34, 0.05, 8, 20), PALE, -s * 0.34, 0, 0); hem.rotation.y = Math.PI / 2;
  const hole = add(body, new THREE.CylinderGeometry(0.31, 0.31, 0.02, 20), '#1b1020', -s * 0.345, 0, 0); hole.rotation.z = Math.PI / 2;
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ball(body, '#ffd84a', 0.04, -s * 0.37, cos(a) * 0.34, sin(a) * 0.34); }
  ball(body, PATCH, 0.14, s * 0.06, 0.17, 0.28, 1.2, 1, 0.4); ball(body, PATCH, 0.12, -s * 0.06, 0.22, -0.27, 1, 1, 0.4);
  const legs = [leg(g, s * 0.16, 0.19), leg(g, -s * 0.12, -0.19)];
  let head = null, tail = null;
  if (front) {
    head = grp(body, 0.3, 0.16, 0);
    rod(head, CL, [0, 0, 0], [0.24, 0.46, 0], 0.2, 0.15);
    ball(head, CL, 0.23, 0.3, 0.55, 0, 1.15, 1, 0.95); rod(head, CL, [0.34, 0.52, 0], [0.64, 0.36, 0], 0.17, 0.15); ball(head, HOSE, 0.17, 0.66, 0.34, 0, 1, 0.95, 1);
    for (const k of [-1, 1]) { ball(head, INK, 0.035, 0.81, 0.38, k * 0.07); rod(head, CL, [0.24, 0.7, k * 0.12], [0.18, 0.98, k * 0.17], 0.085, 0.01); eye(head, [0.42, 0.66, k * 0.19], 0.105, [0.8, -0.2, k * 0.55]); }
    for (let i = 0; i < 6; i++) ball(head, PATCH, 0.1 - i * 0.004, 0.2 - i * 0.055, 0.82 - i * 0.13, 0, 1, 1, 0.6);
  } else {
    tail = grp(body, -0.36, 0.14, 0);
    for (let i = 0; i < 7; i++) ball(tail, PATCH, 0.13 - i * 0.008, -0.1 - 0.055 * i, -0.02 - 0.012 * i * i, 0, 1, 1.15, 0.85);
  }
  return { g, legs, head, tail, body };
}
function horse() {
  const G = new THREE.Group(), F = half(true), R = half(false); G.add(F.g, R.g);
  const P = grp(G); bx(P, '#ffd84a', 0.28, 0.24, 0.28, 0, 0, 0); bx(P, '#b0472f', 0.3, 0.05, 0.3, 0, 0, 0); bx(P, '#b0472f', 0.05, 0.26, 0.3, 0, 0, 0);
  return { G, tick(u) {
    const apart = S(0.14, 0.32, u) * (1 - S(0.7, 0.86, u)), gap = 0.04 + 0.98 * apart;
    F.g.position.x = 0.36 + gap / 2; R.g.position.x = -0.36 - gap / 2;
    const walk = u * TAU * 8, trot = (u > 0.14 && u < 0.32) || (u > 0.7 && u < 0.86) ? 1 : 0;
    [F, R].forEach((h, k) => h.legs.forEach((l, i) => { l.rotation.z = 0.42 * trot * sin(walk + i * Math.PI + k * 1.2); }));
    F.body.position.y = 0.98 + 0.05 * trot * sin(walk * 2); R.body.position.y = 0.98 + 0.05 * trot * sin(walk * 2 + 1.5);
    // the parcel leaves the front half, arcs over the gap, drops into the back half
    const t = S(0.36, 0.62, u); P.visible = u > 0.34 && u < 0.65;
    P.position.set(L(F.g.position.x - 0.36, R.g.position.x + 0.36, t), 1.0 + 0.85 * sin(Math.PI * t), 0.06); P.rotation.z = t * TAU;
    F.head.rotation.z = -0.25 * apart * (1 - S(0.34, 0.4, u)) + 0.16 * sin(u * TAU * 3); R.tail.rotation.x = 0.4 * sin(u * TAU * 4);
  } };
}

// ---- trapdoor spider in its burrow
function spider() {
  const G = new THREE.Group(), c1 = '#e8763a', c2 = '#a8442a', c3 = '#ffc48a';
  bx(G, '#4a4f66', 2.3, 0.62, 1.7, 0, 0.31, 0);
  for (const [x, z] of [[-0.95, 0.6], [0.9, -0.55], [-0.8, -0.6], [0.95, 0.62]]) bx(G, '#707896', 0.22, 0.04, 0.18, x, 0.63, z);
  const hole = add(G, new THREE.CylinderGeometry(0.56, 0.56, 0.02, 24), INK, 0, 0.625, 0);
  const lid = grp(G, -0.6, 0.66, 0), disc = add(lid, new THREE.CylinderGeometry(0.6, 0.6, 0.1, 24), '#8a93b4', 0.6, 0.02, 0); ball(lid, '#c3cbe6', 0.08, 1.02, 0.1, 0); add(lid, new THREE.CylinderGeometry(0.4, 0.4, 0.02, 24), '#6a7296', 0.6, 0.075, 0);
  const Sp = grp(G), body = grp(Sp);
  ball(body, c1, 0.33, -0.3, 0.06, 0, 1.15, 1, 1); for (const [x, y] of [[-0.42, 0.37], [-0.2, 0.36]]) ball(body, c3, 0.09, x, y, 0, 1, 0.5, 1.3);
  ball(body, c2, 0.25, 0.14, 0.02, 0, 1.1, 0.95, 1);
  for (const k of [-1, 1]) { eye(body, [0.35, 0.16, k * 0.105], 0.105, [0.85, 0.1, k * 0.4]); eye(body, [0.27, 0.27, k * 0.19], 0.06, [0.7, 0.4, k * 0.5]); rod(body, c3, [0.34, -0.04, k * 0.08], [0.46, -0.22, k * 0.06], 0.055, 0.015); }
  const legs = [];
  for (const k of [-1, 1]) [[0.2, 35], [0.08, 68], [-0.02, 108], [-0.12, 145]].forEach(([x, d], i) => {
    const g = grp(body, x, -0.02, k * 0.17), a = d * Math.PI / 180;
    const knee = [cos(a) * 0.4, 0.32, k * sin(a) * 0.4], foot = [cos(a) * 0.72, -0.2, k * sin(a) * 0.68];
    rod(g, c1, [0, 0, 0], knee, 0.062, 0.05); rod(g, c2, knee, foot, 0.05, 0.022); ball(g, c3, 0.055, ...knee);
    legs.push({ g, i, k });
  });
  const inst = grp(G); bx(inst, '#ff4f6a', 0.3, 0.3, 0.3, 0, 0, 0); bx(inst, PALE, 0.07, 0.16, 0.32, 0, 0.04, 0); bx(inst, PALE, 0.07, 0.05, 0.32, 0, -0.1, 0);
  const res = grp(G); bx(res, '#4fe08a', 0.3, 0.3, 0.3, 0, 0, 0); for (const [x, y, w, h] of [[-0.06, -0.03, 0.05, 0.12], [0.03, 0.0, 0.05, 0.2]]) { const q = bx(res, INK, w, h, 0.32, x, y, 0); q.rotation.z = x < 0 ? 0.7 : -0.7; }
  return { G, tick(u) {
    // the lid cracks and it peeps; an instruction drops; out it comes, takes it, throws back the answer, down again
    const peep = S(0.04, 0.1, u) * (1 - S(0.24, 0.3, u)), open = S(0.27, 0.34, u) * (1 - S(0.86, 0.93, u)), out = S(0.33, 0.43, u) * (1 - S(0.76, 0.85, u));
    lid.rotation.z = 0.22 * peep + 2.15 * open;
    Sp.visible = u > 0.02 && u < 0.92;
    Sp.position.set(0.03 * peep, 0.3 + 0.12 * peep + 0.62 * out + 0.06 * sin(u * TAU * 8) * out, 0);
    const spread = S(0.82, 1, out); legs.forEach(({ g, i, k }) => { g.visible = out > 0.55; g.scale.setScalar(0.4 + 0.6 * S(0.55, 1, out)); g.rotation.x = 0; g.rotation.z = 0.12 * sin(u * TAU * 6 + i * 1.7) * spread + (i === 0 && u > 0.45 && u < 0.62 ? 0.55 : 0); });
    const fall = S(0.08, 0.5, u), hold = S(0.5, 0.58, u);
    inst.visible = u > 0.08 && u < 0.6; inst.position.set(L(0.66, 0.64, hold), L(L(2.1, 1.35, fall), 0.76, hold), 0.05); inst.rotation.z = (1 - fall) * 4; inst.scale.setScalar(1 - 0.75 * S(0.54, 0.6, u));
    const toss = S(0.62, 0.8, u); res.visible = u > 0.6 && u < 0.98; res.position.set(L(0.55, 0.85, toss), L(1.0, 1.95, toss), 0.05); res.rotation.z = toss * TAU; res.scale.setScalar(max(0.05, S(0.6, 0.66, u) * (1 - S(0.9, 0.98, u))));
    body.rotation.z = 0.18 * (S(0.6, 0.64, u) - S(0.68, 0.74, u));
  } };
}

// ---- woodlouse: violet armour, stalked eyes, a sleeping house, and a pill
const V1 = '#8b4fe0', V2 = '#5b2fae', V3 = '#d9b8ff';
function louse() {
  const G = new THREE.Group(), W = grp(G), Pill = grp(G), House = grp(G), Z = grp(G);
  // house: walls, red roof, a lit window and a shut door, on a base board as wide as the stilts
  bx(House, '#9a7a55', 0.86, 0.07, 1.16, 0, 0.035, 0); bx(House, '#efe2c0', 0.6, 0.38, 0.5, 0, 0.26, 0);
  const roof = add(House, new THREE.ConeGeometry(0.5, 0.34, 4), '#e0483c', 0, 0.62, 0); roof.rotation.y = Math.PI / 4;
  bx(House, '#ffd84a', 0.16, 0.14, 0.03, 0.13, 0.29, 0.26); bx(House, '#7a4a30', 0.13, 0.24, 0.03, -0.14, 0.2, 0.26); bx(House, '#ffd84a', 0.03, 0.13, 0.16, 0.31, 0.29, 0); bx(House, '#59606c', 0.1, 0.2, 0.1, -0.2, 0.62, -0.08);
  const zz = (p, s) => { const g = grp(p); bx(g, PALE, s, s * 0.22, 0.03, 0, s / 2, 0); bx(g, PALE, s, s * 0.22, 0.03, 0, -s / 2, 0); const d = bx(g, PALE, s * 1.25, s * 0.22, 0.03, 0, 0, 0); d.rotation.z = 0.75; return g; };
  const zs = [zz(Z, 0.12), zz(Z, 0.16)];
  // the louse
  const radii = [0.22, 0.3, 0.37, 0.4, 0.38, 0.32, 0.24];
  const seg = radii.map((r, i) => { const g = grp(W, -0.66 + i * 0.19, 0.14, 0); const dome = add(g, new THREE.SphereGeometry(r, 16, 8, 0, TAU, 0, Math.PI * 0.56), i % 2 ? V1 : V2); dome.scale.set(0.5, 1, 1.08); const rim = add(g, new THREE.TorusGeometry(r * 0.99, 0.03, 6, 20, Math.PI), V3, -0.07, 0, 0); rim.rotation.y = Math.PI / 2; rim.scale.x = 1.08; return g; });
  for (const k of [-1, 1]) rod(W, V3, [-0.72, 0.18, k * 0.1], [-0.94, 0.12, k * 0.17], 0.045, 0.012); // the two tail prongs
  const legs = []; for (let i = 0; i < 6; i++) for (const k of [-1, 1]) { const g = grp(W, -0.56 + i * 0.19, 0.17, k * 0.3); rod(g, V3, [0, 0, 0], [0.03, 0.02, k * 0.16], 0.035); rod(g, V3, [0.03, 0.02, k * 0.16], [0.04, -0.15, k * 0.21], 0.035, 0.018); legs.push({ g, i, k }); }
  const head = grp(W, 0.66, 0.2, 0); ball(head, V1, 0.2, 0, 0, 0, 0.9, 0.85, 1.15);
  for (const k of [-1, 1]) { rod(head, V1, [0.06, 0.08, k * 0.12], [0.2, 0.28, k * 0.2], 0.035); eye(head, [0.22, 0.32, k * 0.21], 0.095, [0.85, 0, k * 0.5]); tube(head, V3, [[0.14, 0, k * 0.1], [0.34, 0.12, k * 0.26], [0.46, -0.08, k * 0.36]], 0.025); }
  // the pill: a capsule in two colours, ringed like the armour, eyes peeping
  for (const [s, c] of [[-1, V2], [1, V1]]) { rod(Pill, c, [0, 0, 0], [s * 0.24, 0, 0], 0.36); ball(Pill, c, 0.36, s * 0.24, 0, 0); }
  for (const x of [-0.24, -0.1, 0.1, 0.24]) { const t = add(Pill, new THREE.TorusGeometry(0.362, 0.022, 6, 28), V3, x, 0, 0); t.rotation.y = Math.PI / 2; }
  const peeps = [-1, 1].map((k) => eye(Pill, [0.59, 0.06, k * 0.15], 0.095, [0.9, 0, k * 0.4]));
  return { G, tick(u) {
    // creep up to the sleeping house, hoist it on its back, carry it; watched: curl into a pill; uncurl and back out
    const creep = S(0.02, 0.42, u), curl = u > 0.54 && u < 0.8, leave = S(0.82, 0.99, u);
    const x = L(L(-0.85, 0.55, creep), -0.85, leave), moving = (u < 0.42 || leave > 0) && !curl ? 1 : 0;
    W.visible = !curl; Pill.visible = curl;
    W.position.set(x, 0.01, 0);
    legs.forEach(({ g, i, k }) => { g.rotation.y = 0.5 * moving * sin(u * TAU * 14 + i * 1.3 + (k > 0 ? Math.PI : 0)); });
    seg.forEach((g, i) => { g.position.y = 0.14 + 0.03 * moving * sin(u * TAU * 8 + i * 0.9); });
    const rock = curl ? sin(S(0.56, 0.78, u) * TAU * 2) : 0;
    Pill.position.set(x - 0.08 + 0.14 * rock, 0.37, 0); Pill.rotation.z = -0.35 * rock;
    peeps.forEach((p) => p.scale.setScalar(u > 0.62 && u < 0.72 ? 0.25 : 1));
    const on = S(-0.88, -0.55, x), hy = 0.58 * on + (curl ? 0.18 : 0);
    House.position.set(0.7 + 0.1 * rock, hy, 0); House.rotation.z = 0.2 * sin(Math.PI * on) + 0.05 * sin(u * TAU * 8) * on * moving + 0.08 * rock;
    zs.forEach((z, i) => { const k = (u * 4 + i * 0.5) % 1; z.position.set(1.0 + 0.22 * k + 0.08 * i, hy + 0.66 + 0.4 * k, 0.1); });
  } };
}

// ---- axolotl: walks, loses a leg and a gill, buds them back
function axolotl() {
  const G = new THREE.Group(), B = grp(G), a = '#ff9ec4', b = '#e5638f', g1 = '#ff4f7e';
  const floorG = grp(G); for (let i = 0; i < 5; i++) bx(floorG, '#6a5230', 0.22, 0.02, 0.1, -1.0 + i * 0.5, 0.01, i % 2 ? 0.55 : -0.55);
  const spine = []; for (let i = 0; i < 6; i++) spine.push(ball(B, a, 0.28 - i * 0.018, 0.36 - i * 0.2, 0.42, 0, 1.15, 0.82, 1));
  const tail = []; for (let i = 0; i < 7; i++) { const t = grp(B); ball(t, a, 0.16 - i * 0.017, 0, 0, 0, 1.3, 0.85, 0.75); ball(t, b, 0.21 - i * 0.02, 0, 0.02, 0, 0.75, 1.45, 0.2); tail.push(t); }
  const H = grp(B, 0.66, 0.54, 0); ball(H, a, 0.34, 0, 0, 0, 1.05, 0.8, 1.22);
  for (const k of [-1, 1]) { eye(H, [0.2, 0.11, k * 0.3], 0.1, [0.8, 0.15, k * 0.55]); ball(H, b, 0.06, 0.24, -0.06, k * 0.3, 0.6, 0.6, 1); }
  tube(H, INK, [[0.27, -0.07, -0.24], [0.37, -0.13, 0], [0.27, -0.07, 0.24]], 0.022);
  const gills = []; for (const k of [-1, 1]) for (let i = 0; i < 3; i++) {
    const g = grp(H, -0.1 - i * 0.04, 0.16 - i * 0.14, k * 0.34);
    const tip = [-0.2 - i * 0.05, 0.36 - i * 0.2, k * (0.22 + i * 0.05)]; rod(g, b, [0, 0, 0], tip, 0.055, 0.03);
    for (let j = 1; j <= 4; j++) { const f = j / 4.2, q = tip.map((v) => v * f); ball(g, g1, 0.065 - j * 0.004, q[0] - 0.03, q[1] + 0.05, q[2]); ball(g, g1, 0.05, q[0] + 0.04, q[1] - 0.04, q[2]); }
    gills.push({ g, k, i });
  }
  const legs = []; for (const k of [-1, 1]) for (const [j, x] of [0.28, -0.42].entries()) {
    const g = grp(B, x, 0.37, k * 0.2); rod(g, a, [0, 0, 0], [0.04, -0.08, k * 0.24], 0.09, 0.075); rod(g, a, [0.04, -0.08, k * 0.24], [0.1, -0.32, k * 0.3], 0.075, 0.055);
    for (let t = -1; t <= 1; t++) ball(g, b, 0.048, 0.18, -0.33, k * 0.3 + t * 0.075, 1.4, 0.7, 1);
    legs.push({ g, k, j });
  }
  return { G, tick(u) {
    const w = u * TAU * 3; floorG.position.x = -((u * 3) % 1) * 1.0 + 0.5;
    spine.forEach((s, i) => { s.position.z = 0.07 * sin(w - i * 0.9); });
    tail.forEach((t, i) => t.position.set(-0.74 - i * 0.125, 0.42 + i * 0.01, 0.07 * sin(w - 4.5) * (1 + i * 0.3) + 0.2 * (i / 6) * sin(w - i * 0.8 - 1)));
    H.position.z = 0.07 * sin(w); H.rotation.y = 0.16 * sin(w + 1); H.position.y = 0.54 + 0.03 * sin(w * 2);
    const lost = S(0.2, 0.24, u), grow = S(0.4, 0.94, u), k1 = u < 0.2 ? 1 : u < 0.4 ? 1 - lost : grow;
    legs.forEach(({ g, k, j }) => { const ph = (k > 0 ? 0 : Math.PI) + j * Math.PI; g.rotation.y = 0.45 * sin(w + ph) * k; g.position.y = 0.37 + 0.09 * max(0, cos(w + ph)); const it = k > 0 && j === 1; const s = it ? max(0.22, k1) : 1; g.scale.setScalar(s); });
    gills.forEach(({ g, k, i }) => { g.rotation.z = 0.18 * sin(w + i); g.rotation.x = 0.1 * k * sin(w * 2 + i); g.scale.setScalar(k > 0 && i === 0 ? max(0.001, k1) : 1); });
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
      rooms.push({ i, z, m: sector(Sh, '#7fe0d0', [o0 * 0.5, o0 * 0.84], [o1 * 0.5, o1 * 0.84], a0 + 0.09, a1 - 0.05, d, 0.02), dark: sector(Sh, '#231a3a', [o0 * 0.5, o0 * 0.84], [o1 * 0.5, o1 * 0.84], a0 + 0.09, a1 - 0.05, d, 0.03) });
    }
  }
  ball(Sh, C, 0.14, 0, 0, 0, 1, 1, 1.1);
  // the animal in the mouth of the shell: hood, big eye, short tentacles
  const A = grp(B, 0.34, -0.42, 0); ball(A, '#f4b890', 0.3, 0, 0, 0, 1.05, 0.95, 0.85); ball(A, '#a83c2c', 0.27, -0.02, 0.17, 0, 1.3, 0.55, 0.92);
  for (const [x, z] of [[-0.18, 0.1], [0.02, -0.12], [0.14, 0.13], [0.24, -0.04], [-0.04, 0.16], [-0.1, -0.15]]) ball(A, '#fff2df', 0.038, x, 0.3 - 0.35 * (x - 0.02) ** 2, z); // the spotted hood
  for (const k of [-1, 1]) eye(A, [0.08, 0.0, k * 0.24], 0.135, [0.55, 0, k * 0.8], '#ffd84a');
  const T = grp(A);
  return { G, tick(u) {
    B.position.set(0.32 * sin(u * TAU), 1.08 + 0.3 * sin(u * TAU * 2), 0); B.rotation.z = 0.16 * sin(u * TAU + 1); Sh.rotation.z = 0.08 * sin(u * TAU * 2 + 1);
    // room 2 then room 3 go dark, are sealed off, and light again at the end
    rooms.forEach((r) => { const k = r.i === 2 || r.i === 3, d = k && ((u > 0.3 && u < 0.86) || (u > 0.18 && u < 0.3 && floor(u * 48) % 2 === 0)); r.dark.visible = d; r.m.visible = !d; });
    T.clear();
    for (let i = 0; i < 9; i++) {
      const z = (i % 3 - 1) * 0.16, y = -0.02 - floor(i / 3) * 0.11, w = sin(u * TAU * 4 - i * 0.8), len = 0.5 + 0.12 * sin(u * TAU * 2 + i);
      const pts = [[0.2, y, z], [0.2 + len * 0.45, y - 0.04 + 0.1 * w, z * 1.3], [0.2 + len * 0.8, y - 0.14 - 0.12 * w, z * 1.6], [0.2 + len, y - 0.2 + 0.14 * w, z * 1.8]];
      tube(T, i % 2 ? '#f4b890' : '#ffd9b8', pts, 0.04); ball(T, '#ffd9b8', 0.048, ...pts[3]);
    }
  } };
}

sketch('horse-vmm', horse, 1.7, 0.95);
sketch('trapdoor-spider-ring-1', spider, 1.45, 0.95);
sketch('woodlouse-ring-1', louse, 1.55, 0.75);
sketch('octopus-drivers', octoDrivers, 1.45, 0.75);
sketch('octopus-kernel-block', octoBlock, 1.65, 1.08);
sketch('octopus-ring-3', octoRing3, 1.4, 0.5);
sketch('octopus-uarch', octoUarch, 1.6, 0.65);
sketch('axolotl-me-minix-user', axolotl, 1.5, 0.5);
sketch('nautilus-me-minix-kern', nautilus, 1.6, 0.95);
