// Set e5: userspace and kernel-block, mended after the reviews. x runs across, +z is toward the eye.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, pop, tick, cross, bang, outline, burst } from '../lib/signs.js';

// ---- shared
const show = (g, k) => { g.visible = k > 0.3; g.scale.setScalar(max(0.001, k)); }; // never a lone dot
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const hop = (u, a, b) => sin(Math.PI * min(1, max(0, (u - a) / (b - a))));
/** eased path through keys [u, value or [x,y,z]] */
const key = (u, K) => { if (u <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (u <= K[i][0]) { const k = S(K[i - 1][0], K[i][0], u), a = K[i - 1][1], b = K[i][1]; return Array.isArray(a) ? L3(a, b, k) : L(a, b, k); } return K[K.length - 1][1]; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const loose = (o) => { o.userData.detached = true; return o; };
const stage = (turn, shift = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; R.position.set(shift * cos(turn), 0, -shift * sin(turn)); return { G, R }; };
const put = (g, R, x, y, z) => { R.updateMatrix(); g.position.set(x, y, z).applyMatrix4(R.matrix); }; // a stage place, in the unturned root
const eye = (p, x, y, z, r, dx = 1, dz = 0.6) => { const e = grp(p, x, y, z), n = Math.hypot(dx, dz); ball(e, '#ffffff', r, 0, 0, 0); const q = ball(e, INK, r * 0.55, dx / n * r * 0.62, 0, dz / n * r * 0.62); return { e, q, shut: (k) => { e.scale.y = max(0.12, 1 - 0.88 * k); } }; };
const paint = (root) => { const M = []; root.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); M.push([o.material, o.material.color.clone()]); } }); return M; };

// ================= userspace: the yes bird. Every dip knocks out one more y, which shoves the row along
function yesBird() {
  const { G, R } = stage(0.3, -0.1);
  bx(R, '#6a6f86', 2.56, 0.2, 0.7, -0.04, 0.1, 0); bx(R, '#8a90a8', 2.6, 0.05, 0.74, -0.04, 0.21, 0);
  const stand = grp(R, -0.88, 0.23, 0), gold = '#d8a84a', red = '#e0364a';
  for (const z of [-0.24, 0.24]) { rod(stand, gold, [0, 0.04, z], [0, 0.66, z], 0.04); ball(stand, gold, 0.11, 0, 0.04, z, 2, 0.5, 1); }
  rod(stand, gold, [0, 0.66, -0.26], [0, 0.66, 0.26], 0.028);
  const P = grp(stand, 0, 0.66, 0);
  ball(P, '#bfe8f0', 0.25, 0, -0.3, 0); ball(P, red, 0.2, 0.04, -0.34, 0.1, 1, 0.8, 0.9);
  rod(P, red, [0, -0.12, 0], [0, 0.62, 0], 0.07);
  const head = grp(P, 0, 0.74, 0); ball(head, red, 0.22, 0, 0, 0);
  rod(head, '#ffb43a', [0.12, -0.02, 0], [0.5, -0.09, 0], 0.095, 0.02);
  const es = [-1, 1].map((s) => eye(head, 0.13, 0.07, s * 0.15, 0.09, 1, s * 0.6));
  const hat = grp(head, -0.02, 0.18, 0); rod(hat, '#20202c', [0, 0, 0], [0, 0.04, 0], 0.22); rod(hat, '#20202c', [0, 0.02, 0], [0, 0.25, 0], 0.13); rod(hat, '#ffd84a', [0, 0.05, 0], [0, 0.1, 0], 0.137);
  rod(P, '#3a9ad8', [-0.18, -0.34, 0], [-0.44, -0.2, 0], 0.07, 0.02);
  const N = 5, Y = Array.from({ length: N }, () => { const g = loose(grp(R)); g.rotation.set(-0.12, 0.2, 0, 'YXZ'); outline(g, '#fff6c8', [[-0.36, 0.42], [-0.16, 0.42], [0.02, 0.02], [0.17, 0.42], [0.37, 0.42], [0.03, -0.45], [-0.18, -0.45], [-0.08, -0.18]], 0.56); return g; });
  // place of a y by its age, in dips since it was knocked out
  const X = [0.08, 0.54, 1.0, 1.4], FL = 0.235 + 0.255;
  return { G, tick(u) {
    const t = u * N, i0 = floor(t), f = t - i0;
    const dip = S(0.05, 0.42, f) * (1 - S(0.52, 0.96, f)), hit = 0.44;
    P.rotation.z = -1.22 * dip + 0.1 * bump(f, 0.8, 1) + 0.04 * sin(TAU * f); head.rotation.z = -0.12 * dip;
    es.forEach((e) => e.shut(0.9 * dip));
    Y.forEach((g, i) => {
      let a = t - i - hit; a = ((a % N) + N) % N; const n = floor(a), k = a - n, slide = S(0, 0.16, k); // the newcomer pushes at the start of each age
      let x, y = FL, z = 0.12, rz = 0, s = 1;
      if (n === 0) { x = X[0]; s = L(0.2, 1, S(0, 0.12, k)); y = FL + 0.14 * bump(k, 0.02, 0.3) - 0.2 * (1 - S(0, 0.12, k)); }
      else if (n < 3) { x = L(X[n - 1], X[n], slide); y += 0.03 * bump(k, 0.02, 0.2); }
      else if (n === 3) { x = L(X[2], 1.47, S(0, 0.3, k)); const d = max(0, k - 0.14) / 0.5; y -= 1.3 * d * d; rz = -1.1 * min(1, d); s = 1 - S(0.28, 0.46, k); }
      else { x = X[0]; s = 0; }
      g.position.set(x, y, z); g.rotation.z = rz; show(g, s);
    });
  } };
}
sketch('dipping-bird-userspace--rev', yesBird, 1.3, 0.92, 0, 6);

// ================= userspace: the core dump. It jams, plaster dust settles on it, a lens finds the bug, the plaster cracks off
function coreDrummer() {
  const G = new THREE.Group(), D = grp(G);
  const C = { a: '#3f6fd0', b: '#d8a84a', r: '#e0483c', s: '#c8d0dc', p: '#f4ead0', k: '#4a5272' };
  const ring = (p, c, r0, r, x, y, z) => add(p, new THREE.TorusGeometry(r0, r, 8, 24), c, x, y, z);
  const legs = [-1, 1].map((s) => { const g = grp(D, s * 0.11, 0.36, 0); rod(g, C.s, [0, 0.03, 0], [0, -0.31, 0], 0.045); bx(g, C.k, 0.16, 0.08, 0.2, 0.01, -0.32, 0.03); return g; });
  const Body = grp(D, 0, 0.36, 0);
  rod(Body, C.a, [0, -0.02, 0], [0, 0.46, 0], 0.22); for (const y of [0.04, 0.38]) rod(Body, C.b, [0, y, 0], [0, y + 0.05, 0], 0.232);
  const Key = grp(Body, -0.21, 0.28, -0.05); rod(Key, C.b, [0.03, 0, 0], [-0.16, 0, 0], 0.03); for (const s of [-1, 1]) ring(Key, C.b, 0.085, 0.032, -0.22, s * 0.09, 0).rotation.y = 0.5;
  const Head = grp(Body, 0, 0.46, 0); rod(Head, C.s, [0, -0.02, 0], [0, 0.22, 0], 0.15); rod(Head, C.r, [0, 0.22, 0], [0, 0.36, 0], 0.17, 0.12); ball(Head, C.b, 0.055, 0, 0.39, 0);
  for (const s of [-1, 1]) ball(Head, INK, 0.036, s * 0.06, 0.12, 0.14);
  const Drum = grp(Body, 0, 0.08, 0.32); rod(Drum, C.r, [0, -0.1, 0], [0, 0.1, 0], 0.18); rod(Drum, C.p, [0, 0.1, 0], [0, 0.125, 0], 0.185);
  const arms = [-1, 1].map((s) => { const g = grp(Body, s * 0.24, 0.36, 0.02); ball(g, C.b, 0.065, 0, 0, 0); rod(g, C.s, [0, 0, 0], [s * 0.1, -0.1, 0.14], 0.042); rod(g, C.b, [s * 0.1, -0.1, 0.14], [s * 0.02, -0.08, 0.34], 0.032); ball(g, C.p, 0.055, s * 0.02, -0.08, 0.34); return g; });
  const M = paint(D), white = new THREE.Color('#f4f1e8');
  const F = face(G, 0, 0, 0, 1);
  const cloud = Array.from({ length: 9 }, (_, i) => { const g = loose(grp(F)); ball(g, i % 2 ? '#ffffff' : '#dcd8cc', 0.27, 0, 0, 0); return g; });
  const flakes = Array.from({ length: 7 }, (_, i) => { const g = loose(grp(F)); outline(g, '#f4f1e8', [[-0.5, -0.3], [0.1, -0.5], [0.5, 0.1], [-0.1, 0.5]], 0.17 + 0.03 * (i % 3)); return g; });
  const ouch = bang(F, '#ffe14a', 0.42, 0.52, 1.2);
  // the lens, with what it finds inside it
  const lens = loose(grp(F)), glass = add(lens, new THREE.CircleGeometry(0.29, 28), '#cfeaff', 0, 0, 0); glass.userData.detached = true;
  add(lens, new THREE.TorusGeometry(0.3, 0.05, 8, 28), '#ffd45a', 0, 0, 0.02); rod(lens, '#8a4a2a', [0.22, -0.22, 0], [0.5, -0.5, 0], 0.06);
  const bug = grp(lens, 0, 0, 0.06); ball(bug, '#e0283c', 0.12, 0, -0.03, 0, 0.95, 1.2, 0.3); ball(bug, INK, 0.07, 0, 0.12, 0, 1.1, 0.8, 0.4); bx(bug, INK, 0.02, 0.24, 0.02, 0, -0.03, 0.04);
  for (const s of [-1, 1]) [0.06, -0.03, -0.12].forEach((y) => rod(bug, INK, [s * 0.09, y, 0], [s * 0.2, y + (y > 0 ? 0.05 : y < -0.1 ? -0.05 : 0), 0], 0.018));
  return { G, tick(u) {
    const JAM = 0.27, again = S(0.88, 0.94, u), beats = 5; // drums to .27, white .37 to .84, drums again from .9
    const t = u < JAM ? u / JAM * beats * Math.PI : 0, on = u < JAM ? S(0, 0.03, u) : 0;
    const stuck = S(JAM - 0.02, JAM + 0.02, u) * (1 - again), jerk = env(u, JAM, JAM + 0.015, 0.33, 0.36) * sin(u * TAU * 90);
    legs.forEach((l, i) => { l.rotation.x = -0.5 * max(0, (i ? 1 : -1) * sin(t)) * on - 0.75 * i * stuck; });
    arms.forEach((a, i) => { a.rotation.x = -0.15 - 1.0 * max(0, (i ? 1 : -1) * sin(t + 0.6)) * on * (1 - stuck) - (i ? 1.75 : 0.1) * stuck; });
    Key.rotation.x = min(u, JAM) * TAU * 3 / JAM + 0.15 * jerk; Body.rotation.z = 0.05 * sin(t) * on + 0.13 * stuck + 0.03 * jerk; Body.position.set(0.015 * jerk, 0.36 + 0.03 * Math.abs(sin(t)) * on, 0); Head.rotation.z = 0.28 * stuck;
    D.position.x = -0.12; D.position.y = 0;
    show(ouch, pop(JAM, 0.38, u, 0.02));
    const w = S(0.37, 0.41, u) * (1 - S(0.855, 0.875, u)); M.forEach(([mat, c]) => mat.color.lerpColors(c, white, w * 0.9));
    cloud.forEach((g, i) => { const a = i / 9 * TAU, k = S(0.335, 0.46, u), r = 0.2 + 0.1 * k; g.position.set(-0.12 + cos(a) * r * 0.85, 0.72 + sin(a) * r * 1.35 + (i === 8 ? -0.1 : 0), 0.7); show(g, env(u, 0.335, 0.385, 0.4, 0.465)); });
    const crack = min(1, max(0, (u - 0.85) / 0.12)); flakes.forEach((g, i) => { const s = i / 6 * 2 - 1; g.position.set(-0.12 + s * (0.2 + 0.55 * crack), 0.45 + (i * 3 % 7) / 7 * 0.65 + 0.5 * crack - 1.15 * crack * crack, 0.72); g.rotation.z = i + s * 4 * crack; show(g, crack <= 0 || crack >= 1 ? 0 : 1 - S(0.7, 1, crack)); });
    const come = env(u, 0.48, 0.55, 0.77, 0.83), p = key(u, [[0.48, [1.1, 1.55, 0]], [0.56, [0.12, 1.12, 0]], [0.66, [-0.08, 0.66, 0]], [0.77, [-0.08, 0.66, 0]], [0.84, [1.1, 1.3, 0]]]);
    lens.position.set(p[0], p[1], 0.75); show(lens, come);
    const found = S(0.64, 0.67, u); show(bug, found * (1 + 0.3 * bump(u, 0.64, 0.7))); bug.rotation.z = 0.25 * sin(u * TAU * 14) * found;
  } };
}
sketch('core-cast-userspace--rev', coreDrummer, 0.95, 0.76, 1, 7);

// ================= userspace: the fork rabbit. One, two, four on a machine that has room for four; then it goes down
function bunny(p) { // after the second rabbit (a0, 23 December), every copy exactly alike
  const G = grp(p), R = grp(G), a = '#e6e2ee', b = '#b9b0cf', k = '#e79ab0';
  ball(R, a, 0.36, -0.12, 0.36, 0, 1.12, 0.95, 0.85); ball(R, b, 0.22, -0.2, 0.24, 0.2, 1.1, 1, 0.6); ball(R, b, 0.22, -0.2, 0.24, -0.2, 1.1, 1, 0.6); ball(R, a, 0.25, 0.14, 0.5, 0, 0.9, 1.2, 0.8);
  const H = grp(R, 0.24, 0.82, 0); ball(H, a, 0.24, 0, 0, 0, 1.15, 0.95, 0.95); ball(H, a, 0.12, 0.17, -0.05, 0); ball(H, k, 0.05, 0.29, -0.02, 0);
  for (const s of [-1, 1]) ball(H, INK, 0.062, 0.13, 0.05, s * 0.185);
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.16, s * 0.1); ball(e, a, 0.1, 0, 0.25, 0, 0.6, 2.9, 1); ball(e, k, 0.06, 0.035, 0.25, 0, 0.5, 3.2, 0.9); e.rotation.x = s * 0.16; return e; });
  for (const s of [-1, 1]) { rod(R, a, [0.2, 0.4, s * 0.12], [0.3, 0.05, s * 0.13], 0.07, 0.055); ball(R, a, 0.08, 0.34, 0.05, s * 0.13, 1.5, 0.7, 1); }
  ball(R, '#ffffff', 0.13, -0.52, 0.34, 0);
  return { G, H, ears };
}
function forkRabbit() {
  const { G, R } = stage(0.42), TOP = 0.34, K = 0.62;
  bx(R, '#4d5878', 3.1, 0.3, 0.86, 0, 0.17, 0); bx(R, '#7682a6', 3.14, 0.05, 0.9, 0, TOP - 0.015, 0);
  const vents = [-1.25, -1.05, -0.85, -0.65]; vents.forEach((x) => bx(R, '#20263c', 0.1, 0.14, 0.02, x, 0.16, 0.435));
  const lamps = ['#5fe07a', '#ff3b45'].map((c) => { const g = grp(R, 1.2, 0.16, 0.43); ball(g, c, 0.09, 0, 0, 0, 1, 1, 0.5); return g; });
  const X = [-1.14, -0.38, 0.38, 1.14], N = [0, 1, 2, 3].map(() => { const b = bunny(R); loose(b.G); return b; });
  // who: [slot, born from slot, at]. The first sits in slot 1; it makes 2; then 1 makes 0 and 2 makes 3
  const W = [[1, 1, -1], [2, 1, 0.14], [0, 1, 0.38], [3, 2, 0.38]];
  const puffs = X.map((x) => { const g = loose(grp(R, x, TOP + 0.45, 0.1)); return Array.from({ length: 6 }, (_, j) => ball(g, '#d8d2ee', 0.13, 0, 0, 0)); });
  return { G, tick(u) {
    const cram = env(u, 0.6, 0.68, 0.77, 0.79), burstAt = 0.785;
    lamps.forEach((l, i) => { const redOn = env(u, 0.6, 0.62, 0.9, 0.92) > 0.5; l.visible = i ? redOn : !redOn; });
    N.forEach((b, i) => {
      const [to, from, at] = W[i], k = i ? min(1, max(0, (u - at) / 0.13)) : 1, e = S(0, 1, k), up = i ? 4 * k * (1 - k) : 0;
      // the parent dips just before a copy springs out of it
      const load = W.reduce((s, [, f, a], j) => s + (j && f === to && j !== i ? bump(u, a - 0.07, a + 0.03) : 0), 0), land = i ? bump(u, at + 0.12, at + 0.2) : 0;
      const born = i ? S(0, 0.25, k) : 1, gone = i ? S(burstAt, burstAt + 0.03, u) : 0, shake = cram * 0.05 * sin(u * TAU * 46 + i * Math.PI);
      const s = max(1e-3, born * (1 - gone)); b.G.visible = s > 0.02;
      b.G.position.set(L(X[from], X[to], e) + shake - 0.06 * cram * Math.sign(X[to]), TOP + 0.75 * up + 0.12 * Math.abs(sin((u - 0.6) * TAU * 14 + i * 1.6)) * cram, i ? 0.24 * up : 0);
      const sq = 0.2 * load + 0.16 * land; b.G.scale.set(K * s * (1 + 0.6 * sq), K * s * (1 - sq), K * s * (1 + 0.6 * sq));
      b.ears.forEach((q, j) => { q.rotation.z = 0.2 + 0.05 * sin(u * TAU * 3 + j) + 0.6 * bump(u, at, at + 0.16) * (i ? 1 : 0); });
      b.H.rotation.y = i ? 0 : 0.7 * (bump(u, 0.84, 0.91) - bump(u, 0.9, 0.98));
    });
    puffs.forEach((P, n) => { const q = S(burstAt, burstAt + 0.12, u), z = n === 1 ? 0 : env(u, burstAt, burstAt + 0.03, burstAt + 0.05, burstAt + 0.13); P.forEach((o, j) => { const an = j / 6 * TAU; o.position.set(cos(an) * (0.11 + 0.02 * q), sin(an) * (0.11 + 0.02 * q) + 0.1 * q, 0.1 * sin(j * 2)); o.scale.setScalar(max(1e-3, z * 1.15)); o.visible = z > 0.18; }); });
  } };
}
sketch('rabbit--rev', forkRabbit, 1.32, 0.8, 0, 7);

// ================= userspace: the grep magnet. Lines of text go by underneath; only the ones with the red word jump up to it
function grepMagnet() {
  const { G, R } = stage(0.4), RED = '#e8303e', STEEL = '#dfe6f0';
  const B = grp(R), M = grp(B, 0, 1.02, 0.14);
  const arc = new THREE.Shape(); arc.absarc(0, 0.12, 0.42, 0, Math.PI, false); arc.lineTo(-0.42, -0.12); arc.lineTo(-0.17, -0.12); arc.lineTo(-0.17, 0.12); arc.absarc(0, 0.12, 0.17, Math.PI, 0, true); arc.lineTo(0.17, -0.12); arc.lineTo(0.42, -0.12); arc.closePath();
  const geo = new THREE.ExtrudeGeometry(arc, { depth: 0.28, bevelEnabled: false, curveSegments: 18 }); geo.translate(0, 0, -0.14); add(M, geo, RED);
  for (const s of [-1, 1]) bx(M, STEEL, 0.25, 0.16, 0.28, s * 0.295, -0.2, 0);
  const eyes = [-1, 1].map((s) => eye(M, s * 0.13 + 0.05, 0.5, 0.12, 0.13, 0.75, 0.7));
  const legs = [-1, 1].map((k) => ({ k, leg: link(B, '#9aa4bc', 0.055), foot: ball(B, '#9aa4bc', 0.11, 0, 0, 0, 1.5, 0.6, 1.1) }));
  const GAP = 0.78, PAT = [0, 1, 0, 1, 0], N = PAT.length, D = GAP * N, w = 0.62, h = 0.27;
  const line = (hit, i) => { const g = loose(grp(R)); bx(g, '#f3eedb', w, h, 0.09, 0, 0, 0); const cut = hit ? [[-0.19, 0.12, '#8b90a4'], [0.04, 0.24, RED], [0.23, 0.07, '#8b90a4']] : i % 4 ? [[-0.15, 0.2, '#8b90a4'], [0.13, 0.24, '#8b90a4']] : [[-0.1, 0.3, '#8b90a4'], [0.18, 0.14, '#8b90a4']]; for (const [x, l, c] of cut) bx(g, c, l, hit && c === RED ? 0.15 : 0.08, 0.02, x, 0, 0.05); return g; };
  const T = PAT.map(line), T2 = [1, 1].map(line), EDGE = 1.27;
  // ground covered: walks, stands while it shakes the lines off, walks again
  const went = (u) => D * (u < 0.64 ? 0.8 * (u / 0.64) : u < 0.84 ? 0.8 : 0.8 + 0.2 * (u - 0.84) / 0.16);
  const soft = (u) => { let s = 0; for (let i = -3; i <= 3; i++) { const v = u + i * 0.008; s += went(v < 0 ? v + 1 : v > 1 ? v - 1 : v) + (v < 0 ? -D : v > 1 ? D : 0); } return s / 7; };
  const hits = [1, 3], under = (i) => i * GAP / D; // the moment (in ground covered) a line passes below the poles
  const at = (d) => { let a = 0, b = 1; for (let i = 0; i < 30; i++) { const c = (a + b) / 2; if (soft(c) < d) a = c; else b = c; } return (a + b) / 2; };
  const J = hits.map((i) => at(under(i) * D)); // when each jumps
  const OFF = [0.70, 0.74];
  return { G, tick(u) {
    const g = soft(u), walk = 1 - env(u, 0.6, 0.65, 0.83, 0.87), shake = env(u, 0.655, 0.7, 0.76, 0.81), ph = g * 7 / D;
    const bob = 0.03 * Math.abs(sin(ph * TAU)) * walk, tug = J.reduce((s, t) => s + bump(u, t + 0.02, t + 0.09), 0);
    M.position.y = 1.24 + bob - 0.05 * tug; M.rotation.z = 0.11 * sin(u * TAU * 18) * shake - 0.04 * walk;
    legs.forEach(({ k, leg, foot }, i) => { const c = ph + i / 2, f = c - floor(c), st = 0.153, x = f < 0.55 ? L(st, -st, f / 0.55) : L(-st, st, S(0.55, 1, f)), y = f < 0.55 ? 0 : 0.12 * sin(Math.PI * (f - 0.55) / 0.45), p = [k * 0.2 + x, 0.07 + y * walk, -0.27 - k * 0.09]; place(leg, [k * 0.27, M.position.y + 0.12, -0.02], p); foot.position.set(p[0] + 0.03, p[1], p[2]); });
    eyes.forEach((e) => { e.q.position.set(0.05, -0.07 + 0.05 * shake, 0.075); e.shut(max(0.8 * shake, bump(u, 0.52, 0.55), bump(u, 0.9, 0.93))); });
    const inLane = (o, i) => { const x = ((i * GAP - g + 1.95) % D + D) % D - 1.95; o.position.set(x, h / 2 + 0.01, 0.14); o.rotation.z = 0; show(o, 1 - S(EDGE - 0.3, EDGE, Math.abs(x))); return x; };
    const drop = [0.4, -0.28], off = (n) => OFF[1 - n]; // the lower one comes off first
    T.forEach((o, i) => {
      const n = hits.indexOf(i), x0 = inLane(o, i); if (n < 0) return;
      const a = J[n] - 0.03, b = off(n), hangY = M.position.y - 0.28 - h / 2 - n * (h + 0.02);
      if (u >= a && u < b) { const k = min(1, (u - a) / 0.05); o.position.set(L(x0, 0.3 * M.rotation.z * (1 + n), k), L(h / 2, hangY, k * k), 0.14); o.rotation.z = M.rotation.z * k; show(o, 1); }
      else if (u >= b) { const k = min(1, (u - b) / 0.08), x = L(0, drop[n], S(0, 1, k)) - (g - soft(b)); o.position.set(x, L(hangY, h / 2 + 0.01, k * k) + 0.08 * bump(u, b + 0.08, b + 0.12), L(0.14, 1.0, S(0, 1, k))); show(o, 1 - S(EDGE - 0.3, EDGE, Math.abs(x))); }
    });
    // the same two again: last round's pair still sliding away, then the next ones coming in at the right
    T2.forEach((o, n) => {
      const x0 = inLane(o, hits[n]); if (u >= off(n)) { if (x0 < 0) show(o, 0); return; }
      const x = drop[n] - (D - soft(off(n))) - g; o.position.set(x, h / 2 + 0.01, 1.0); show(o, 1 - S(EDGE - 0.3, EDGE, Math.abs(x)));
    });
  } };
}
sketch('grep-magnet-userspace', grepMagnet, 1.27, 0.86, 0, 7);

// ================= kernel-block: a hard drive standing on its short side, shared by the reel and the liar
function drive(p, w, h, d) { // open-fronted, so that the round platter and its arm show; origin at the middle of its foot
  const g = grp(p); bx(g, '#5f7fa6', w, h, d, 0, h / 2, 0); bx(g, '#33465f', w * 0.88, h * 0.9, 0.02, 0, h / 2, d / 2 + 0.005);
  const y = h * 0.37, r = w * 0.38, disc = grp(g, 0, y, d / 2 + 0.035);
  const q = add(disc, new THREE.CylinderGeometry(r, r, 0.05, 28), '#dfe7f2'); q.rotation.x = Math.PI / 2; const hub = add(disc, new THREE.CylinderGeometry(r * 0.28, r * 0.28, 0.07, 16), '#5f7fa6'); hub.rotation.x = Math.PI / 2;
  const mark = bx(disc, '#9fb0c8', r * 0.62, 0.05, 0.02, r * 0.62, 0, 0.025);
  const arm = grp(g, w * 0.34, h * 0.09, d / 2 + 0.08); rod(arm, '#ffb43a', [0, 0, 0], [-w * 0.22, h * 0.2, 0], 0.045, 0.02); ball(arm, '#ffb43a', 0.06, 0, 0, 0);
  return { g, disc, mark, arm };
}

// ================= kernel-block: the reel that will not wait. Three knocks on a disk that never answers
function reelDisk() {
  const { G, R } = stage(0.3), PI = Math.PI;
  const B = grp(R, -0.72, 0, 0), body = grp(B), drum = grp(body);
  for (const z of [-0.16, 0.16]) add(drum, new THREE.CylinderGeometry(0.47, 0.47, 0.09, 24), '#ff8a5a', 0, 0, z).rotation.x = PI / 2;
  add(drum, new THREE.CylinderGeometry(0.3, 0.3, 0.3, 18), '#f3e3b5', 0, 0, 0).rotation.x = PI / 2;
  for (let i = 0; i < 4; i++) bx(drum, '#7a2e22', 0.86, 0.07, 0.02, 0, 0, 0.215).rotation.z = i * PI / 4;
  ball(drum, '#ffd84a', 0.11, 0, 0, 0.22);
  const eyes = [-1, 1].map((s) => eye(body, 0.05 + s * 0.17, 0.52, 0.14, 0.15, 0.7, 0.8));
  const legs = [-1, 1].map((k) => ({ k, leg: link(B, '#b9c0cd', 0.07), foot: ball(B, '#b9c0cd', 0.13, 0, 0, 0, 1.4, 0.55, 1.2) }));
  const arm = link(B, '#9fd8e8', 0.07, 0.035), tipB = ball(B, '#9fd8e8', 0.07, 0, 0, 0), line = loose(link(R, '#ffffff', 0.02));
  const hook = loose(grp(R)); add(hook, new THREE.TorusGeometry(0.1, 0.032, 6, 16, PI * 1.5), '#ffd84a', 0, -0.1, 0).rotation.z = PI; ball(hook, '#ff3355', 0.08, 0, 0.04, 0);
  // the disk: asleep, and it stays asleep
  const DX = 1.12, DH = 0.92, disk = drive(R, 0.76, DH, 0.26); loose(disk.g); disk.g.position.set(DX, 0, 0);
  for (const s of [-1, 1]) tube(disk.g, '#eaf2ff', [[s * 0.17 - 0.09, DH * 0.85, 0.16], [s * 0.17, DH * 0.85 - 0.05, 0.165], [s * 0.17 + 0.09, DH * 0.85, 0.16]], 0.024);
  const dial = face(G, 0, 0, 0), clock = grp(dial);
  const disc = (p, c, r, z, a0 = 0, len = TAU) => add(p, new THREE.CircleGeometry(r, len < TAU ? 3 : 24, a0, len), c, 0, 0, z);
  disc(clock, '#20305e', 0.34, 0); disc(clock, '#f4f8ff', 0.28, 0.02); bx(clock, '#f4f8ff', 0.1, 0.1, 0.04, 0, 0.38, 0);
  const slices = (c) => Array.from({ length: 16 }, (_, i) => disc(clock, c, 0.25, 0.04, PI / 2 - (i + 1) * TAU / 16, TAU / 16 + 0.01));
  const amber = slices('#ffa31e'), red = slices('#ff3b45');
  const nf = face(G, 0, 0, 0), no = cross(nf, '#ff3b45', 1.0);
  return { G, tick(u) {
    const T = [0.02, 0.27, 0.52];
    const cast = T.findIndex((t) => u >= t + 0.06 && u < t + 0.25), since = cast < 0 ? 0 : u - T[cast], n = floor(16 * S(0.07, 0.19, since) + 0.01), up = since >= 0.19;
    amber.forEach((o, i) => { o.visible = !up && i < n; }); red.forEach((o) => { o.visible = up; });
    put(dial, R, -1.0, 1.72, 0); show(clock, cast < 0 ? 0 : pop(T[cast] + 0.06, T[cast] + 0.25, u, 0.025) * (1 + 0.22 * bump(since, 0.185, 0.23))); clock.rotation.z = up ? 0.16 * sin(u * TAU * 60) : 0;
    put(nf, R, DX, 0.46, 0.55); show(no, pop(0.79, 0.97, u, 0.035));
    let out = 0, back = 0, fwd = 0, knock = 0;
    for (const t of T) { out += env(u, t + 0.05, t + 0.1, t + 0.19, t + 0.24); back += bump(u, t, t + 0.07); fwd += bump(u, t + 0.05, t + 0.12); knock += bump(u, t + 0.105, t + 0.125) + bump(u, t + 0.13, t + 0.15) + bump(u, t + 0.155, t + 0.175); }
    const sit = env(u, 0.76, 0.83, 0.93, 1.0), by = 0.82 - 0.3 * sit + 0.012 * sin(u * TAU * 8);
    body.position.set(0, by, 0); body.rotation.z = 0.2 * back - 0.12 * fwd + 0.2 * sit; drum.rotation.z = -out * 7;
    for (const l of legs) { const foot = [L(l.k * 0.34, 0.5, sit), 0.07, L(l.k * 0.18, l.k * 0.34, sit)]; place(l.leg, [l.k * 0.2 * (1 - sit), by - 0.34, l.k * 0.1], foot); l.foot.position.set(...foot); l.foot.rotation.z = 0.6 * sit; }
    const a = key(u, [[0, 0.75], [0.05, 1.9], [0.11, 0.55], [0.22, 0.75], [0.25, 0.75], [0.3, 1.9], [0.36, 0.55], [0.47, 0.75], [0.5, 0.75], [0.55, 1.9], [0.61, 0.55], [0.72, 0.75], [0.83, 0.62], [0.93, 0.62], [1, 0.75]]) - body.rotation.z * 0.3 + 0.06 * knock;
    const root = [0.3, by + 0.22, 0], tip = [root[0] + 1.15 * cos(a), root[1] + 1.15 * sin(a), 0];
    place(arm, root, tip); tipB.position.set(...tip);
    const o = min(1, out), hx = L(tip[0] + 0.05 * sin(TAU * u * 10), DX - B.position.x, o) - 0.4 * back;
    const hy = L(tip[1] - 0.3, DH + 0.24 + 0.14 * knock, o) + 0.4 * fwd * (1 - o);
    hook.position.set(B.position.x + hx, hy, 0); place(line, [B.position.x + tip[0], tip[1], 0], [hook.position.x, hook.position.y + 0.06, 0]);
    disk.g.rotation.z = 0; disk.g.scale.y = 1 + 0.012 * sin(u * TAU * 3); // breathing, no more
    eyes.forEach((e) => { e.q.position.set(0.075, -0.05 * o - 0.03 * sit, 0.075); e.shut(max(bump(u, 0.22, 0.25), bump(u, 0.47, 0.5), 0.6 * sit)); });
  } };
}
sketch('blk-retry-kernel-block--rev', reelDisk, 1.32, 1.02, 0, 7);

// ================= kernel-block: the disk that says done. Tick first, storing second
function hastyDisk() {
  const { G, R } = stage(0.45);
  const B = grp(R), W = 0.92, H = 1.12, D = 0.36, Y0 = 0.3, dv = drive(B, W, H, D); dv.g.position.y = Y0;
  bx(dv.g, INK, 0.62, 0.02, 0.12, 0, H + 0.004, 0); // the slot
  const eyes = [-1, 1].map((s) => eye(dv.g, s * 0.19, H * 0.83, D / 2 + 0.03, 0.135, 0, 1));
  const legs = [-1, 1].map((k) => ({ k, leg: link(R, '#8fb0d4', 0.06), foot: ball(R, '#8fb0d4', 0.11, 0, 0, 0, 1.4, 0.55, 1.3) }));
  const arms = [-1, 1].map((k) => ({ k, up: link(R, '#8fb0d4', 0.045), lo: link(R, '#8fb0d4', 0.045), elbow: ball(R, '#8fb0d4', 0.05, 0, 0, 0), hand: ball(R, '#8fb0d4', 0.085, 0, 0, 0) }));
  const page = loose(grp(R)); bx(page, '#fff3cf', 0.46, 0.54, 0.04, 0, 0, 0); for (const y of [0.14, 0.02, -0.1]) bx(page, '#b08a4a', 0.3, 0.05, 0.02, 0, y, 0.025);
  const F = face(G, 0, 0, 0), ok = tick(F, '#6fdc6a', 0.85);
  return { G, tick(u) {
    // page comes (.02-.12), behind the back (.17-.25), tick (.26-.6), looks both ways (.32-.56), page up and into the slot (.6-.8), platter turns (.78-.95)
    const p = key(u, [[0.02, [-1.32, 1.0, 0.3]], [0.12, [-0.86, 0.86, 0.3]], [0.17, [-0.86, 0.86, 0.3]], [0.21, [-0.86, 0.9, -0.36]], [0.26, [-0.42, 0.95, -0.36]], [0.58, [-0.42, 0.95, -0.36]], [0.645, [-0.3, 1.86, -0.36]], [0.69, [0, 1.86, 0]], [0.79, [0, 1.0, 0]], [1, [0, 1.0, 0]]]);
    const look = -env(u, 0.31, 0.35, 0.41, 0.45) + env(u, 0.42, 0.46, 0.53, 0.57), sly = env(u, 0.24, 0.27, 0.58, 0.62), push = bump(u, 0.7, 0.82), calm = S(0.86, 0.9, u) * (1 - S(0.97, 1, u));
    const by = 0.02 * sin(u * TAU * 4) * (1 - sly) - 0.05 * push; B.position.y = by; B.rotation.z = -0.03 * look;
    page.position.set(p[0], p[1] + by, p[2]); page.rotation.z = 0.12 * env(u, 0.24, 0.27, 0.57, 0.62) + 0.2 * (1 - S(0.04, 0.12, u)); show(page, u > 0.8 ? 0 : S(0.015, 0.05, u));
    legs.forEach((l) => { const f = [l.k * 0.27, 0.06, 0.04]; place(l.leg, [l.k * 0.23, Y0 + 0.05 + by, 0], f); l.foot.position.set(f[0] + l.k * 0.02, f[1], 0.09); });
    // left arm keeps the page; right arm rests, and helps to push it in
    const rest = (k) => [k * 0.66, 0.62 + by, 0.14];
    const holdA = S(0.09, 0.13, u) * (1 - S(0.79, 0.86, u)), grip = [p[0] - L(0.17, 0.2, S(0.62, 0.68, u)), p[1] + by + key(u, [[0.12, -0.2], [0.58, -0.2], [0.66, 0.1], [0.72, 0.29]]), p[2] + (p[2] < -0.1 ? 0.03 : 0.05)];
    if (u > 0.68) grip[1] = max(grip[1], Y0 + H + by + 0.08);
    const holdB = env(u, 0.64, 0.7, 0.79, 0.86), gripB = [p[0] + 0.2, max(p[1] + 0.29 + by, Y0 + H + by + 0.08), p[2] + 0.05];
    arms.forEach((q) => { const h = q.k < 0 ? L3(rest(-1), grip, holdA) : L3(rest(1), gripB, holdB); if (u > 0.76) { const o = q.k < 0 ? holdA : holdB; h[0] += q.k * 1.6 * o * (1 - o); } const s = [q.k * (W / 2 - 0.02), 0.95 + by, 0], mid = L3(s, h, 0.5), high = h[1] > 1.3 ? 0.3 : 0.12; const e = [mid[0] + q.k * high, mid[1] - (h[1] > 1.3 ? 0 : 0.05), mid[2]]; if (q.k < 0 && h[0] > -0.72 && h[1] < 1.4) e[0] = min(e[0], -0.72); place(q.up, s, e); place(q.lo, e, h); q.elbow.position.set(...e); q.hand.position.set(...h); });
    eyes.forEach((e) => { const lx = key(u, [[0, -0.07], [0.12, -0.07], [0.2, -0.07], [0.26, 0], [0.31, 0], [0.35, -0.08], [0.41, -0.08], [0.46, 0.08], [0.53, 0.08], [0.58, 0], [0.9, 0], [1, -0.07]]); e.q.position.set(lx, 0.07 * env(u, 0.6, 0.66, 0.76, 0.82), 0.09); e.shut(max(bump(u, 0.27, 0.3), 0.85 * calm)); });
    put(F, R, 1.02, 1.62, 0); show(ok, pop(0.265, 0.99, u, 0.04));
    const spin = S(0.78, 0.97, u); dv.disc.rotation.z = -spin * TAU * 3; dv.arm.rotation.z = 0.25 * sin(u * TAU * 22) * env(u, 0.79, 0.82, 0.92, 0.96);
  } };
}
sketch('hasty-disk-kernel-block', hastyDisk, 1.3, 1.06, 0, 7);

// ================= userspace: the zombie possum, from d4; the body stays until the mother has taken the note with its result
const PI = Math.PI;
const win = (a, b, u, e = 0.04) => S(a, a + e, u) * (1 - S(b - e, b, u));
const hump = (a, b, u) => (u <= a || u >= b ? 0 : sin(PI * (u - a) / (b - a)) ** 2);   // 0 -> 1 -> 0, at rest at both ends
const kf = (u, ...k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
const puffBall = (G, n, c1, c2, r) => { const g = grp(G); loose(g); const L = Array.from({ length: n }, (_, i) => ball(g, i % 2 ? c1 : c2, r, 0, 0, 0)); return { g, set(x, y, k, spread) { g.position.set(x, y, 0); L.forEach((p, i) => { const a = i / n * TAU; p.position.set(cos(a) * spread * (i % 3 ? 1 : 0.4), sin(a) * spread * (i % 3 ? 1 : 0.4), 0.12 * sin(a * 3)); pshow(p, k > 0.2 ? k : 0); }); pshow(g, k > 0.004 ? 1 : 0); } }; };
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 8), c, x, y, z);
const pinkTail = (p, pts, r = 0.055) => tube(p, '#f08ca8', pts, r);
const pEye = (p, x, y, z, r, look = 0.3) => { const g = grp(p, x, y, z), s = Math.sign(z) || 1; ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * look, 0, s * r * 0.55); return g; };
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => max(v, hump(c - 0.014, c + 0.014, u)), 0);
const lerp = L, pshow = (o, k) => { o.visible = k > 0.12; o.scale.setScalar(max(k, 1e-3)); };
function possumHead(p, x, y, z, k = 1) {
  const H = grp(p, x, y, z); H.scale.setScalar(k);
  ball(H, '#f4f1ea', 0.26, 0, 0, 0, 1.05, 0.95, 1); const sn = cone(H, '#f4f1ea', 0.17, 0.36, 0.33, -0.06, 0); sn.rotation.z = -PI / 2; ball(H, '#f08ca8', 0.065, 0.5, -0.06, 0);
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.07, 0.2, s * 0.17); ball(e, '#24212c', 0.12, -0.01, 0.04, s * 0.02, 0.6, 1, 1); ball(e, '#f08ca8', 0.06, 0.03, 0.04, s * 0.03, 0.6, 1, 1); return e; });
  for (const s of [-1, 1]) ball(H, '#3a3544', 0.1, 0.17, 0.06, s * 0.18, 1.2, 0.85, 0.7);
  return { H, ears, eyes: [-1, 1].map((s) => pEye(H, 0.22, 0.07, s * 0.245, 0.065)) };
}
function possumZombie() {
  const G = new THREE.Group(), grey = '#8e8a9c', PIV = 0.25, K = 0.84; G.rotation.y = 0.3;
  // the little one: on its back, paws up; R rolls it over onto its feet
  const Z = grp(G, 0.8, 0, 0.1); const Zs = grp(Z); const R = grp(Zs, 0, PIV, 0); const B = grp(R, 0, -PIV, 0); const belly = grp(B, 0, 0.25, 0); ball(belly, grey, 0.32, 0, 0, 0, 1.4, 0.75, 1); ball(belly, '#d9d4e0', 0.25, 0, 0.11, 0, 1.35, 0.55, 0.95);
  const paws = []; for (const s of [-1, 1]) for (const x of [-0.22, 0.2]) { const g = grp(B, x, 0.4, s * 0.19); rod(g, grey, [0, 0, 0], [x > 0 ? 0.04 : -0.04, 0.34, s * 0.04], 0.075, 0.05); ball(g, '#f08ca8', 0.08, x > 0 ? 0.04 : -0.04, 0.36, s * 0.04, 1, 0.8, 1); paws.push(g); }
  const tail = grp(B, -0.4, 0.2, 0); pinkTail(tail, [[0, 0, 0], [-0.24, -0.06, 0.1], [-0.36, 0.02, -0.04]]);
  const h = possumHead(B, 0.54, 0.32, 0.04, 1.25);
  const lids = [-1, 1].map((s) => rod(h.H, INK, [0.17, 0.07, s * 0.31], [0.33, 0.06, s * 0.3], 0.028));
  const tongue = grp(h.H, 0.35, -0.13, 0.05); ball(tongue, '#f0607a', 0.075, 0.02, -0.07, 0.01, 0.8, 1.5, 0.7);
  // the ticket
  const tag = grp(G); bx(tag, '#ffe9a8', 0.5, 0.58, 0.05, 0, 0.2, 0); { const o = add(tag, new THREE.TorusGeometry(0.12, 0.042, 8, 20), '#3a2414', 0, 0.2, 0.035); o.scale.set(1, 1.45, 0.6); } rod(tag, '#e8415e', [0, -0.06, 0], [0, -0.13, 0], 0.03); loose(tag);
  // the parent: far bigger
  const P = grp(G); const Ps = grp(P); Ps.scale.setScalar(1.3); const pb = grp(Ps); ball(pb, grey, 0.24, 0, 0.57, 0, 1, 1.35, 1);
  const plegs = [-1, 1].map((s) => { const g = grp(Ps, 0, 0.4, s * 0.12); rod(g, grey, [0, 0, 0], [0.03, -0.35, 0.01 * s], 0.085, 0.06); ball(g, '#f08ca8', 0.065, 0.08, -0.355, 0.01 * s, 1.5, 0.7, 1); return g; });
  const arms = [-1, 1].map((s) => { const g = grp(pb, 0.08, 0.66, s * 0.19); rod(g, grey, [0, 0, 0], [0.27, -0.1, -s * 0.05], 0.06, 0.042); ball(g, '#f08ca8', 0.06, 0.28, -0.105, -s * 0.05); return g; });
  const ph = possumHead(pb, 0.04, 1.06, 0, 1.0); const tie = grp(pb, 0.2, 0.76, 0); rod(tie, '#e8415e', [0, 0, 0], [0.05, -0.28, 0.02], 0.05, 0.015); const ptail = grp(pb, -0.14, 0.36, 0); pinkTail(ptail, [[0, 0, 0], [-0.22, -0.22, 0], [-0.2, 0.0, 0]]);
  const puff = puffBall(G, 10, '#ffffff', '#d9d4e0', 0.12);
  const halo = grp(G); loose(halo); add(halo, new THREE.TorusGeometry(0.27, 0.042, 8, 28), '#ffd23e').rotation.x = PI / 2 - 0.55;
  const HOME = -0.85, SPOT = 0.62, v = new THREE.Vector3();
  return { G, tick(u) {
    const out = S(0.0, 0.15, u), flop = S(0.15, 0.21, u), going = S(0.73, 0.82, u);
    const roll = 1 - flop, walking = out * (1 - out) * 4;
    R.rotation.x = PI * roll; R.position.y = lerp(PIV, 0.56, roll) + 0.3 * hump(0.14, 0.23, u);
    h.H.position.y = lerp(0.32, -0.02, roll); h.H.rotation.set(-PI * roll - 0.2 * (1 - roll), -0.5 * (1 - roll), 0.28 * (1 - roll));
    Z.position.set(lerp(HOME - 0.05, SPOT, out), 0.07 * Math.abs(sin(out * PI * 5)), lerp(-0.55, 0.1, out)); Z.rotation.y = 0.35 * (1 - S(0.11, 0.16, u));
    Zs.scale.set(K, K, K); pshow(Z, S(0.005, 0.05, u) * (1 - S(0.74, 0.8, u)));
    belly.scale.set(1, 1, 1);
    const dead = S(0.18, 0.2, u);
    lids.forEach((l) => { const open = 1 - dead; l.position.y = 0.065 + 0.075 * open; l.visible = open < 0.97; l.scale.x = l.scale.z = max(0.05, 1 - open); });
    h.eyes.forEach((e) => e.scale.set(1, max(0.06, 1 - dead), 1)); pshow(tongue, dead);
    paws.forEach((p, i) => { p.rotation.z = 0.5 * sin(out * PI * 10 + i * PI) * walking; p.rotation.x = 0; }); tail.rotation.y = 0.14 * sin(u * TAU * 3);
    // the mother: turns her back, comes over, takes the note, goes home
    const come = S(0.57, 0.65, u), back = S(0.82, 0.92, u), there = come * (1 - back), moving = min(1, come * (1 - come) * 4 + back * (1 - back) * 4);
    P.position.set(lerp(HOME, -0.2, there), 0.07 * Math.abs(sin((come + back) * PI * 3)) * moving, 0.34);
    P.rotation.y = PI * (S(0.2, 0.26, u) - S(0.51, 0.57, u));
    plegs.forEach((l, i) => { l.rotation.z = 0.5 * sin((come + back) * PI * 6 + i * PI) * moving; });
    pb.rotation.z = -0.22 * win(0.64, 0.74, u) + 0.02 * sin(u * TAU * 4 + 2); tie.rotation.x = 0.25 * sin(u * TAU * 5); ptail.rotation.x = 0.3 * sin(u * TAU * 3);
    ph.eyes.forEach((e) => { e.scale.y = blink(u, 0.09, 0.36, 0.9); }); ph.H.rotation.set(0, -0.35, -0.25 * win(0.64, 0.76, u));
    const reach = kf(u, [0.58, 0], [0.64, 1], [0.67, 2], [0.81, 2], [0.85, 0.6], [0.92, 0.6], [0.97, 0]);
    arms.forEach((a, i) => { a.rotation.z = -0.9 + 0.9 * min(1, reach) + 0.55 * max(0, reach - 1); });
    G.updateMatrixWorld(true); const hand = G.worldToLocal(arms[1].localToWorld(new THREE.Vector3(0.3, -0.08, 0.02))); const toe = G.worldToLocal(paws[2].localToWorld(new THREE.Vector3(-0.04, 0.34, 0.14)));
    const take = S(0.665, 0.715, u), tuck = S(0.92, 0.97, u);
    tag.position.lerpVectors(toe, hand, take); tag.position.y += 0.1 * sin(PI * take) - 0.32 * take; tag.position.z += 0.16 * S(0, 0.4, take); if (tuck > 0) tag.position.y += 0.05 * tuck;
    pshow(tag, S(0.2, 0.24, u) * (1 - tuck));
    h.H.getWorldPosition(v); G.worldToLocal(v); halo.position.set(v.x + 0.02, v.y + 0.5 + 0.03 * sin(u * TAU * 5) + 0.3 * going, v.z); pshow(halo, S(0.2, 0.24, u) * (1 - going));
    puff.set(SPOT, 0.4, 0.8 * hump(0.725, 0.85, u), 0.13);
  } };
}
sketch('possum-userspace--rev', possumZombie, 1.36, 0.9, 0, 7);

// ================= the owner's rodent in a cage: it runs, bumps the wall, bounces off, tries the other one. Userspace: a shipping container. Runtime: a sandbox
function rodent(p, jerboa) { // faces +x, feet on y 0; nose at NOSE, the tail curls up so that it can turn round inside
  const T = grp(p), I = grp(T), fur = jerboa ? '#d9b27a' : '#d8843a', dark = jerboa ? '#a87f4a' : '#9c5522', pale = '#fbeed2', pink = '#f08ca8';
  ball(I, fur, 0.22, -0.02, 0.28, 0, jerboa ? 1.15 : 1.4, 1, 0.95); ball(I, pale, 0.18, 0.02, 0.22, 0, jerboa ? 1.2 : 1.5, 0.85, 0.95);
  const H = grp(I, 0.25, 0.42, 0); ball(H, fur, 0.18, 0, 0, 0, 1.05, 0.95, 0.95); ball(H, pale, 0.1, 0.12, -0.05, 0, 1.1, 0.8, 1); ball(H, pink, 0.035, 0.225, -0.03, 0);
  for (const s of [-1, 1]) { ball(H, INK, 0.056, 0.08, 0.045, s * 0.14); ball(H, '#ffffff', 0.02, 0.1, 0.07, s * 0.188); }
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.06, 0.12, s * 0.1); if (jerboa) { ball(e, fur, 0.1, 0, 0.16, 0, 0.5, 1.9, 0.9); ball(e, pink, 0.07, 0.025, 0.16, s * 0.02, 0.5, 1.9, 0.9); } else { ball(e, dark, 0.07, 0, 0.05, 0, 0.6, 1.1, 1); ball(e, pink, 0.045, 0.02, 0.05, s * 0.01, 0.6, 1.1, 1); } e.rotation.x = s * 0.2; return e; });
  const tail = grp(I, -0.26, 0.26, 0); tube(tail, dark, [[0.04, 0, 0], [-0.13, 0, 0], [-0.21, 0.14, 0], [-0.17, 0.34, 0]], 0.03); ball(tail, jerboa ? '#ffffff' : '#5e3214', 0.055, -0.17, 0.37, 0, 0.9, 1.5, 0.9);
  const legs = [[0.17, 1], [0.17, -1], [-0.17, 1], [-0.17, -1]].map(([x, s]) => { const hind = x < 0, g = grp(I, x, jerboa && !hind ? 0.27 : 0.2, s * 0.12), y = jerboa && !hind ? -0.09 : -0.17; rod(g, hind ? fur : pale, [0, 0.03, 0], [jerboa && !hind ? 0.07 : 0.02, y, 0], 0.05, 0.035); ball(g, pink, 0.045, hind ? 0.05 : jerboa ? 0.08 : 0.04, y + 0.005, 0, hind ? 2 : 1.4, 0.65, 1); return { g, hind, s }; });
  return { T, I, H, ears, tail, legs };
}
const NOSE = 0.52;
function caged(kind) {
  const sand = kind === 'runtime', { G, R } = stage(0.36), XW = 1.3, ZW = 0.56, F = 0.28, TOP = sand ? 1.42 : 1.34;
  const ends = [-1, 1].map((s) => grp(R, s * XW, 0, 0)), front = grp(R);
  if (sand) {
    const glass = '#a9dff0', r = 0.026;
    bx(R, '#8a5a34', 2 * XW + 0.1, 0.16, 2 * ZW + 0.1, 0, 0.08, 0); bx(R, '#f2cf7c', 2 * XW + 0.02, 0.14, 2 * ZW + 0.02, 0, F - 0.07, 0);
    ends.forEach((e) => { for (const z of [-ZW, ZW]) rod(e, glass, [0, F - 0.1, z], [0, TOP, z], r); rod(e, glass, [0, TOP, -ZW], [0, TOP, ZW], r); });
    for (const z of [-ZW, ZW]) rod(front, glass, [-XW, TOP, z], [XW, TOP, z], r);
    for (const [x, l] of [[-1.05, 0.26], [-0.93, 0.14]]) rod(front, '#e8fbff', [x, TOP - 0.12 - l, ZW], [x + l * 0.6, TOP - 0.12, ZW], 0.016); // the shine that says glass
  } else {
    const box = '#2f86c4', rib = '#1f5f96', bar = '#d3dbe8', r = 0.02;
    const slab = (y, h) => { bx(R, box, 2 * XW + 0.12, h, 2 * ZW + 0.12, 0, y, 0); for (let i = 0; i < 11; i++) bx(R, rib, 0.1, h * 0.98, 0.03, (i - 5) * 0.24, y, ZW + 0.065); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) bx(R, rib, 0.03, h * 0.98, 0.13, s * (XW + 0.065), y, (i - 1.5) * 0.29); };
    slab(F / 2, F); slab(TOP + 0.12, 0.26);
    ends.forEach((e) => { for (const z of [-ZW, -ZW / 3, ZW / 3, ZW]) rod(e, bar, [0, F - 0.02, z], [0, TOP, z], r); });
    for (const z of [-ZW, ZW]) for (const x of [-0.65, 0, 0.65]) rod(front, bar, [x, F - 0.02, z], [x, TOP, z], r);
  }
  const A = rodent(R, sand); A.T.position.y = F; loose(A.T);
  const stars = ends.map((e, i) => { const f = loose(grp(R, (i ? 1 : -1) * (XW + 0.08), sand ? 1.08 : 1.0, 0)); f.rotation.set(-0.3, 0.19, 0, 'YXZ'); const s = loose(grp(f)); outline(s, '#ffe14a', Array.from({ length: 16 }, (_, j) => { const a = j * TAU / 16, q = j % 2 ? 0.24 : 0.5; return [cos(a) * q, sin(a) * q]; }), 0.44); return s; });
  const HIT = [0.2, 0.6], WALL = XW - 0.035, SQ = 0.32, home = 0.34;
  return { G, tick(u) {
    // runs right (.07 to .20), bumps, bounces back, shakes its head, turns, runs left (.47 to .60), bumps, the same, turns and looks out
    const face_ = u < 0.36 ? 0 : u < 0.76 ? S(0.36, 0.44, u) : 1 + S(0.76, 0.84, u);
    const second = u >= 0.4, t = HIT[second ? 1 : 0], d = second ? -1 : 1, after = u - t;
    const press = after < 0 ? 0 : S(0, 0.012, after) * (1 - S(0.02, 0.05, after)), sx = 1 - SQ * press;
    const contact = WALL - NOSE; let x;
    if (after < 0) { const k = min(1, max(0, (u - (t - 0.13)) / 0.13)); x = L(-home, contact, k * k * (1.6 - 0.6 * k)); } else if (after < 0.03) x = WALL - NOSE * sx; else x = L(WALL - NOSE * sx, home, 1 - (1 - min(1, (after - 0.03) / 0.09)) ** 2);
    if (after >= 0.03) x = min(x, WALL - NOSE * sx);
    x *= d;
    const run = env(u, t - 0.13, t - 0.115, t - 0.005, t + 0.002), back = after > 0.03 ? hop(after, 0.03, 0.12) : 0, dizzy = env(after, 0.11, 0.125, 0.14, 0.16), crouch = env(u, t - 0.19, t - 0.15, t - 0.13, t - 0.11);
    const beats = sand ? 3 : 4, ph = min(1, max(0, (u - (t - 0.13)) / 0.13)) * beats, up = Math.abs(sin(ph * Math.PI)) * run;
    A.T.position.set(x, F + 0.01 + up * (sand ? 0.15 : 0.07) + (sand ? 0.1 : 0.14) * back, 0); A.T.rotation.y = -Math.PI * face_;
    const turn = env(u, 0.36, 0.385, 0.415, 0.44) + env(u, 0.76, 0.785, 0.815, 0.84);
    A.I.scale.set(sx * (1 + 0.06 * run - 0.06 * crouch), 1 + 0.22 * press - 0.12 * crouch, 1 + 0.18 * press); if (run) A.I.scale.x = min(A.I.scale.x, 1);
    A.I.rotation.z = 0.12 * back; A.I.position.y = 0;
    A.legs.forEach(({ g, hind, s }) => { g.rotation.z = run * 0.85 * sin(ph * TAU + (hind ? Math.PI : 0) + (sand ? 0 : s * 0.35)) + (hind ? -0.5 : 0.5) * back + turn * 0.35 * sin(u * TAU * 40 + s * 1.5 + (hind ? Math.PI : 0)); });
    A.H.rotation.set(0.35 * dizzy * sin(after * TAU * 42), 0.55 * bump(u, 0.86, 0.93) - 0.45 * bump(u, 0.92, 0.995), 0.12 * back - 0.1 * crouch);
    A.ears.forEach((e) => { e.rotation.z = 0.12 + 0.75 * run + 0.3 * press - 0.35 * back; }); A.tail.rotation.z = -0.18 * run * sin(ph * TAU) + 0.06 * sin(u * TAU * 4);
    ends.forEach((e, i) => { const q = u - HIT[1 - i]; e.rotation.z = 0; e.position.x = (i ? 1 : -1) * (XW + (q > 0 && q < 0.1 ? 0.035 * Math.abs(sin(q * TAU * 25)) * (1 - q / 0.1) : 0)); show(stars[i], pop(HIT[1 - i] - 0.002, HIT[1 - i] + 0.09, u, 0.022)); });
  } };
}
sketch('cage-gerbil-userspace', () => caged('userspace'), 1.32, 0.83, 0, 7); sketch('sandbox-jerboa-runtime', () => caged('runtime'), 1.32, 0.78, 0, 7);
