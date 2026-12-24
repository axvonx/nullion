// The teacup dormouse (version 2), copied from ideas/touch/dormouse-kernel-sched.js; unchanged, only played faster in sketches.js.
// Agent 9, rounds 2 and 3: the dormouse (five forms), the stowaway cricket, the rendezvous monkeys, the undocumented coelacanth, the cache-line pelican.
// Every story is timed in seconds (t = u * length); values ease, nothing toggles.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const window_ = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));

// motion helpers, all in seconds
const bump = (t, a, b) => (t > a && t < b ? sin((Math.PI * (t - a)) / (b - a)) ** 2 : 0); // out and back, at rest at both ends
const hopP = (t, a, b) => (t > a && t < b ? (t - a) / (b - a) : t >= b ? 1 : 0); // flight progress
const arc = (p) => 4 * p * (1 - p);
const wob = (t, a, f = 17, d = 6) => (t > a ? sin((t - a) * f) * Math.exp(-(t - a) * d) : 0); // settle after a landing
const blink = (t, ...at) => at.reduce((o, a) => o * (1 - bump(t, a - 0.11, a + 0.11)), 1);
const free = (o) => { o.userData.detached = true; return o; };
const own = (o) => { o.material = o.material.clone(); return o; };
// stretch a unit cylinder between two points (legs, necks, cables that must stay joined)
const bone = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const UP = new THREE.Vector3(0, 1, 0), _a = new THREE.Vector3(), _b = new THREE.Vector3();
const link = (o, a, b) => { _a.set(...a); _b.set(...b).sub(_a); const l = max(_b.length(), 1e-3); o.position.copy(_a).addScaledVector(_b, 0.5); o.scale.y = l; o.quaternion.setFromUnitVectors(UP, _b.normalize()); };

// ---- the dormouse. Constant in every form: a plump ginger ball, big round ears, black bead eyes, long whiskers, and a thick
// one-colour bushy tail that wraps over its nose when it sleeps.
const D = { fur: '#e08a3c', dark: '#4a2014', belly: '#ffe6bd', pink: '#f08ca0', tail: '#98481a', white: '#fff8ea' };
const bez = (p, f) => p[0].map((_, i) => (1 - f) ** 3 * p[0][i] + 3 * (1 - f) ** 2 * f * p[1][i] + 3 * (1 - f) * f * f * p[2][i] + f ** 3 * p[3][i]);
const rimMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide, polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: 30000 });
function dormouse() {
  const G = new THREE.Group(), body = ball(G, D.fur, 0.4, 0, 0, 0), tum = ball(G, D.belly, 0.23, 0, 0, 0);
  const H = grp(G); ball(H, D.fur, 0.29, 0, 0, 0); ball(H, D.belly, 0.13, 0.2, -0.1, 0, 1.05, 0.75, 1.2); ball(H, D.pink, 0.05, 0.33, -0.055, 0);
  const mouth = ball(H, '#4a1420', 0.1, 0.26, -0.17, 0);
  const eyes = [-1, 1].map((s) => {
    const socket = grp(H, 0.215, 0.055, s * 0.17), open = grp(socket), sclera = ball(open, '#ffffff', 0.095, 0, 0, 0), pupil = grp(open);
    ball(pupil, INK, 0.093, 0.01, 0, s * 0.006); ball(pupil, '#ffffff', 0.032, 0.082, 0.042, s * 0.04);
    const shut = grp(socket, 0.05, -0.005, s * 0.035); tube(shut, D.dark, [[-0.1, 0.035, s * 0.04], [0.005, -0.04, s * 0.025], [0.07, 0.035, -s * 0.05]], 0.028);
    return { socket, open, shut, sclera, pupil, s };
  });
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.08, 0.21, s * 0.22), disc = grp(e, 0, 0.055, 0); e.rotation.x = s * 0.35; disc.rotation.y = -0.4; ball(disc, D.fur, 0.16, 0, 0, 0, 0.6, 0.95, 1.08); ball(disc, D.pink, 0.105, 0.065, -0.005, 0, 0.55, 0.95, 1.08); return e; });
  for (const s of [-1, 1]) for (const [y, z] of [[0.04, 0.42], [-0.07, 0.45], [-0.18, 0.4]]) rod(H, D.white, [0.24, -0.09, s * 0.1], [0.34, y - 0.02, s * z], 0.009);
  // paws 0,1 are the hands, 2,3 the feet
  const paws = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([f, s]) => { const p = grp(G); ball(p, D.pink, 0.08, 0.02, 0, 0, 1.35, 0.8, 1); return { p, f, s, leg: bone(G, D.fur, 0.1, 0.06) }; });
  const tail = []; for (let i = 0; i < 17; i++) tail.push(ball(G, D.tail, 0.115 + 0.095 * sin(Math.PI * min(1, i / 19 + 0.08)) * (i % 2 ? 0.92 : 1.05), 0, 0, 0));
  for (const t of tail) { const o = free(new THREE.Mesh(t.geometry, rimMat)); o.scale.setScalar(1.14); t.add(o); } // a dark edge, so the tail stays a tail where it lies on the body
  // k 1 = curled asleep. sit = up on its haunches. raise = hands over its head. eye = [near, far]. white 1 = the near eye shows its white; gaze moves the pupil.
  function pose(k, { eye = [0, 0], walk = 0, step = 0, breathe = 0, sit = 0, raise = 0, ear = 0, earBack = 0, peek = 0, yawn = 0, wag = 0, look = 0, big = 0, white = 0, gaze = [0, 0], nod = 0 } = {}) {
    const b = 1 + 0.07 * breathe, mix = (four, up, curl) => L3(L3(four, up, sit), curl, k);
    body.position.set(...mix([-0.1, 0.46, 0], [-0.08, 0.52, 0], [-0.05, 0.4 * b, 0])); body.scale.set(...mix([1.12, 0.92, 0.92], [0.92, 1.18, 0.95], [1.1, 0.95 * b, 1.02 * b]));
    tum.position.set(...mix([0.19, 0.36, 0], [0.16, 0.5, 0], [0.16, 0.27, 0.04])); tum.scale.set(...mix([1, 0.95, 1.05], [0.95, 1.4, 1.1], [1, 0.9, 1]));
    const hp = mix([0.36, 0.68, 0], [0.08, 1.05, 0], [0.3, 0.36 + 0.035 * breathe, 0.17]); H.position.set(hp[0], hp[1] + 0.17 * peek, hp[2]);
    H.rotation.set(0, L(-0.25 * sit, -0.45, k) + look, L(0.02, -0.16, k) + 0.42 * yawn + nod);
    mouth.scale.set(0.9 * yawn + 1e-3, 1.35 * yawn + 1e-3, 1.1 * yawn + 1e-3);
    eyes.forEach((e, i) => {
      const n = i === 1 ? 0 : 1, o = eye[n], w = S(0, 0.45, o), wh = n === 0 ? white : 0;
      e.open.scale.set(w + 1e-3, w * max(o, 0.25) + 1e-3, w + 1e-3); e.shut.scale.setScalar(1 - S(0.1, 0.5, o) + 1e-3); e.socket.scale.setScalar(1 + (n === 0 ? 1.0 * big : 0));
      e.sclera.scale.setScalar(0.6 + 0.4 * wh); e.pupil.scale.setScalar(1 - 0.38 * wh); e.pupil.position.set(wh * 0.055, wh * gaze[1] * 0.045, wh * (e.s * 0.028 + gaze[0] * 0.045));
    });
    ears.forEach((e) => { e.scale.y = 1 + 0.12 * ear; e.rotation.z = earBack; });
    paws.forEach(({ p, f, s, leg }) => {
      const ph = (((walk + (f * s > 0 ? 0 : 0.5)) % 1) + 1) % 1, stance = ph < 0.5, q = (ph - 0.5) * 2; // planted: it moves back at the body's own speed
      const dx = step * (stance ? 0.16 * (1 - 4 * ph) : -0.16 + 0.32 * S(0, 1, q)), dy = step * (stance ? 0 : 0.14 * sin(Math.PI * q));
      let at;
      if (f > 0) { const held = L3([0.4, 0.66, s * 0.13], [0.05, 1.45, s * 0.66], raise); held[2] += s * 0.16 * sin(Math.PI * raise); at = mix([0.36 + dx, 0.07 + dy, s * 0.2], held, [0.36, 0.09, s * 0.2]); } else at = mix([-0.32 + dx, 0.07 + dy, s * 0.26], [0.2, 0.07, s * 0.27], [-0.2, 0.09, s * 0.25]);
      p.position.set(...at);
      const hip = f > 0 ? mix([0.18, 0.4, s * 0.18], [0.08, 0.72, s * 0.28], [0.15, 0.25, s * 0.15]) : mix([-0.3, 0.3, s * 0.2], [-0.1, 0.28, s * 0.24], [-0.2, 0.25, s * 0.18]);
      link(leg, hip, at);
    });
    tail.forEach((t, i) => {
      const f = i / 16, curled = bez([[-0.42, 0.2, 0.02], [-0.55, 0.08, 0.68], [0.22, 0.01, 0.8], [0.68, 0.2, 0.36]], f);
      const four = bez([[-0.46, 0.4, 0], [-0.85, 0.26, 0], [-1.2, 0.3, 0], [-1.22, 0.66, 0]], f), seat = bez([[-0.38, 0.22, 0], [-1.05, 0.1, 0.05], [-0.85, 0.12, 0.75], [-0.02, 0.15, 0.6]], f);
      four[1] += wag * 0.14 * f * sin(walk * TAU - f * 2.4); four[2] = wag * 0.14 * f * sin(walk * TAU * 0.5 - f * 3);
      t.position.set(...mix(four, seat, curled));
    });
  }
  return { G, H, pose };
}
// a drifting "z"
const zed = (p, c = '#cfe0ff') => { const z = free(grp(p)); rod(z, c, [-0.11, 0.11, 0], [0.11, 0.11, 0], 0.032); rod(z, c, [0.11, 0.11, 0], [-0.11, -0.11, 0], 0.032); rod(z, c, [-0.11, -0.11, 0], [0.11, -0.11, 0], 0.032); return z; };
const zzz = (zs, t, T, x, y, z0, on) => zs.forEach((z, i) => { const f = ((t * 4) / T + i / 3) % 1; z.position.set(x + 0.4 * f + 0.12 * i, y + 0.7 * f, z0); z.scale.setScalar(sin(Math.PI * f) * on * 1.1 + 1e-3); });
// a group turned to the camera: in it +x is screen right and +z is towards the viewer
const facing = (p, yaw = 0.55) => { const g = grp(p); g.rotation.y = yaw; return g; };
const envelope = (p) => { const E = free(grp(p)); bx(E, PALE, 0.52, 0.34, 0.05, 0, 0, 0); for (const z of [0.033, -0.033]) { rod(E, '#c0392b', [-0.25, 0.16, z], [0, -0.02, z], 0.02); rod(E, '#c0392b', [0.25, 0.16, z], [0, -0.02, z], 0.02); ball(E, '#c0392b', 0.06, 0, -0.01, z); } return E; };

// kernel-sched: asleep in a teacup. The mailbox flag goes up, a letter flies out and bonks it; it wakes, hops out, sits up and reads the
// letter, posts the answer back, and goes to sleep again.
function dmSched() {
  const G = new THREE.Group(), V = facing(G), cup = '#5fb8d8', rim = '#eaf8ff', cx = -0.5;
  add(V, new THREE.CylinderGeometry(1.34, 1.18, 0.07, 40), rim, cx, 0.035, 0); add(V, new THREE.TorusGeometry(1.29, 0.035, 8, 40), cup, cx, 0.08, 0).rotation.x = Math.PI / 2;
  const C = free(grp(V, cx, 0, 0)); add(C, new THREE.CylinderGeometry(0.96, 0.72, 0.42, 28, 1, true), cup, 0, 0.29, 0); add(C, new THREE.TorusGeometry(0.96, 0.04, 8, 32), rim, 0, 0.5, 0).rotation.x = Math.PI / 2; add(C, new THREE.TorusGeometry(0.17, 0.05, 8, 16), cup, -1.02, 0.3, 0);
  // the mailbox: open towards the cup
  const M = grp(V, 1.45, 0, 0), box = '#d9486a'; rod(M, '#8d9ac0', [0, 0, 0], [0, 0.9, 0], 0.07);
  bx(M, box, 0.66, 0.06, 0.34, 0, 0.9, 0); bx(M, box, 0.66, 0.06, 0.34, 0, 1.42, 0); bx(M, box, 0.06, 0.58, 0.34, 0.32, 1.16, 0); for (const z of [-0.17, 0.17]) bx(M, box, 0.66, 0.58, 0.04, 0, 1.16, z);
  const flag = grp(M, 0.14, 1.22, 0.23); rod(flag, '#ffe36a', [0, 0, 0], [0, 0.52, 0], 0.035); bx(flag, '#ffe36a', 0.26, 0.18, 0.04, -0.13, 0.43, 0);
  const d = dormouse(), O = grp(V); O.add(d.G); d.G.rotation.y = -0.15;
  const E = envelope(V), paper = grp(E, 0, 0.05, 0); bx(paper, '#ffffff', 0.4, 0.34, 0.02, 0, 0.02, 0); for (const y of [0.11, 0.04, -0.03]) bx(paper, '#59648c', 0.28, 0.025, 0.035, 0, y, 0);
  const bang = free(grp(V)); rod(bang, '#ffe36a', [0, 0.14, 0], [0, 0.5, 0], 0.05, 0.095); ball(bang, '#ffe36a', 0.085, 0, 0, 0);
  const zs = [0, 1, 2].map(() => zed(V));
  const T = 10, slot = [1.45, 1.14, 0];
  return { G, tick(u) {
    const t = u * T, wake = S(2.75, 2.95, t) * (1 - S(8.2, 8.7, t));
    const out = hopP(t, 3.5, 4.15), back = hopP(t, 7.35, 8.0), r = out - back, up = out < 1 ? arc(out) : arc(back);
    const jolt = bump(t, 2.7, 3.2), crouch = bump(t, 3.25, 3.55) + bump(t, 4.1, 4.4) + bump(t, 7.1, 7.4) + bump(t, 7.95, 8.3);
    const curl = 1 - S(2.9, 3.5, t) + S(7.9, 8.4, t), sit = S(4.2, 4.7, t) * (1 - S(6.8, 7.2, t));
    const dx = L(cx, 0.1, r), dy = L(0.4, 0.07, r) + 1.15 * up + 0.35 * jolt, dz = L(-0.14, 1.3, r), sc = L(0.86, 0.72, r);
    O.position.set(dx, dy, dz); const sq = 0.15 * crouch - 0.08 * up - 0.1 * jolt + 0.1 * bump(t, 2.5, 2.75); O.scale.set(sc * (1 + 0.6 * sq), sc * (1 - sq), sc * (1 + 0.6 * sq));
    d.pose(curl, { eye: [wake, wake], sit, breathe: (1 - wake) * 1.8 * sin((TAU * t * 3) / T), ear: wake, earBack: 0.5 * wob(t, 2.6, 20, 4), peek: bump(t, 2.7, 3.5), nod: -0.22 * sit + 0.14 * (bump(t, 5.3, 5.7) + bump(t, 5.75, 6.15)), look: 0.1 * sit });
    const bk = S(2.65, 2.85, t) * (1 - S(3.3, 3.55, t)); bang.position.set(cx + 0.05, 1.55 + 0.08 * wob(t, 2.85), 0.3); bang.scale.setScalar(bk * (1 + 0.25 * wob(t, 2.9)) + 1e-3);
    flag.rotation.z = 1.55 * (1 - S(1.3, 1.6, t) * (1 - S(6.9, 7.2, t))) + 0.2 * wob(t, 1.6, 16, 4);
    // the letter: inside the box, out of its mouth, on to the sleeper's head, down to the floor, up into its hands, back into the box
    const P = [[0, slot], [1.6, slot], [1.95, [0.8, 1.2, 0]], [2.55, [cx + 0.25, 1.22, 0.3]], [2.85, [cx + 1.05, 1.35, 0.8]], [3.35, [0.95, 0.2, 1.15]], [4.45, [0.95, 0.2, 1.15]], [4.9, [0.62, 0.47, 1.42]], [6.35, [0.62, 0.47, 1.42]], [6.75, [0.8, 1.3, 0.4]], [6.95, [0.85, 1.14, 0]], [7.3, slot], [10, slot]];
    let i = 0; while (i < P.length - 2 && t > P[i + 1][0]) i++; E.position.set(...L3(P[i][1], P[i + 1][1], S(P[i][0], P[i + 1][0], t)));
    E.rotation.z = -0.35 * bump(t, 1.95, 3.35) + 0.06 * bump(t, 5.0, 6.3) * sin(t * 6); E.scale.setScalar(1 + 0.12 * S(4.5, 4.9, t) * (1 - S(6.35, 6.7, t)));
    const open = S(4.95, 5.35, t) * (1 - S(6.1, 6.4, t)); paper.position.set(0, 0.02 + 0.27 * open, -0.001); paper.scale.set(S(0, 0.3, open) * 0.95 + 1e-3, S(0, 0.6, open) + 1e-3, S(0, 0.3, open) + 1e-3);
    zzz(zs, t, T, cx + 0.5, 0.9, 0.3, 1 - S(1.9, 2.4, t) * (1 - S(8.6, 9.2, t)));
  } };
}
export { dmSched };
