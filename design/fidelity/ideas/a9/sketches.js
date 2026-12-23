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

// ---- the dormouse. Constant in every form: a plump ginger ball, small round ears, big black bead eyes, long whiskers, and a long
// slim golden tail with a cream tip that lies low and wraps round to its nose when it sleeps.
const D = { fur: '#e08a3c', dark: '#4a2014', belly: '#ffe6bd', pink: '#f08ca0', tail: '#ffc468', white: '#fff8ea' };
const bez = (p, f) => p[0].map((_, i) => (1 - f) ** 3 * p[0][i] + 3 * (1 - f) ** 2 * f * p[1][i] + 3 * (1 - f) * f * f * p[2][i] + f ** 3 * p[3][i]);
const rimMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide, polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: 30000 });
function dormouse() {
  const G = new THREE.Group(), body = ball(G, D.fur, 0.4, 0, 0, 0), tum = ball(G, D.belly, 0.23, 0, 0, 0);
  const H = grp(G); ball(H, D.fur, 0.29, 0, 0, 0); ball(H, D.belly, 0.13, 0.2, -0.1, 0, 1.05, 0.75, 1.2); ball(H, D.pink, 0.05, 0.33, -0.055, 0);
  const mouth = ball(H, '#4a1420', 0.1, 0.26, -0.17, 0);
  const eyes = [-1, 1].map((s) => {
    const socket = grp(H, 0.215, 0.055, s * 0.17), open = grp(socket), sclera = ball(open, '#ffffff', 0.108, 0, 0, 0), pupil = grp(open);
    ball(pupil, INK, 0.106, 0.01, 0, s * 0.006); ball(pupil, '#ffffff', 0.036, 0.094, 0.048, s * 0.045);
    const shut = grp(socket, 0.05, -0.005, s * 0.035); tube(shut, D.dark, [[-0.1, 0.035, s * 0.04], [0.005, -0.04, s * 0.025], [0.07, 0.035, -s * 0.05]], 0.028);
    return { socket, open, shut, sclera, pupil, s };
  });
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.08, 0.21, s * 0.22), disc = grp(e, 0, 0.055, 0); e.rotation.x = s * 0.35; disc.rotation.y = -0.4; ball(disc, D.fur, 0.12, 0, -0.015, 0, 0.6, 0.95, 1.08); ball(disc, D.pink, 0.075, 0.05, -0.02, 0, 0.55, 0.95, 1.08); return e; });
  for (const s of [-1, 1]) for (const [y, z] of [[0.04, 0.42], [-0.07, 0.45], [-0.18, 0.4]]) rod(H, D.white, [0.24, -0.09, s * 0.1], [0.34, y - 0.02, s * z], 0.009);
  // paws 0,1 are the hands, 2,3 the feet
  const paws = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([f, s]) => { const p = grp(G); ball(p, D.pink, 0.08, 0.02, 0, 0, 1.35, 0.8, 1); return { p, f, s, leg: bone(G, D.fur, 0.1, 0.06) }; });
  const tail = []; for (let i = 0; i < 27; i++) tail.push(ball(G, i > 21 ? D.white : D.tail, i > 21 ? 0.128 - (i - 22) * 0.011 : 0.085 + 0.048 * S(0, 14, i), 0, 0, 0));
  for (const t of tail) { const o = free(new THREE.Mesh(t.geometry, rimMat)); o.scale.setScalar(1.2); t.add(o); } // a dark edge, so the tail stays a tail where it lies on the body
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
      const f = i / 26, curled = bez([[-0.45, 0.2, -0.05], [-0.9, 0.08, 0.8], [0.25, 0.02, 0.88], [0.64, 0.36, 0.34]], f);
      const four = bez([[-0.48, 0.34, 0], [-0.8, 0.02, 0], [-1.05, 0.02, 0.05], [-1.5, 0.14, 0.1]], f), seat = bez([[-0.38, 0.18, 0], [-1.2, -0.02, 0.05], [-0.8, 0.04, 0.95], [0.18, 0.11, 0.66]], f);
      four[1] += wag * 0.08 * f * sin(walk * TAU - f * 2.4); four[2] += wag * 0.12 * f * sin(walk * TAU * 0.5 - f * 3);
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
    const dx = L(cx, 0.05, r), dy = L(0.34, 0.07, r) + 0.9 * up + 0.35 * jolt, dz = L(-0.14, 1.18, r), sc = L(0.86, 0.72, r);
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
// firmware: curled in its nest, a little lamp beside it breathing slowly. One eye opens, the lamp comes full on; it sits up where it is for a
// huge yawn and stretch, then curls down into the very same hollow.
function dmFirmware() {
  const G = new THREE.Group(), V = facing(G), d = dormouse(), O = grp(V, -0.2, 0.05, 0); O.add(d.G); d.G.rotation.y = -0.15;
  add(V, new THREE.CylinderGeometry(0.98, 0.98, 0.05, 36), '#4a3a50', -0.2, 0.025, 0.08); add(V, new THREE.TorusGeometry(0.98, 0.11, 8, 30), '#c9a04e', -0.2, 0.11, 0.08).rotation.x = Math.PI / 2;
  const lamp = grp(V, 1.15, 0, 0.1); add(lamp, new THREE.CylinderGeometry(0.2, 0.25, 0.3, 14), '#59648c', 0, 0.15, 0); rod(lamp, '#8d9ac0', [0, 0.3, 0], [0, 0.55, 0], 0.07);
  const glow = own(ball(lamp, '#2f6b4a', 0.2, 0, 0.68, 0));
  const rays = grp(lamp, 0, 0.68, 0); for (let i = 0; i < 5; i++) { const a = (i / 4) * Math.PI; rod(free(rays), '#c9ffd9', [0.3 * cos(a), 0.3 * sin(a), 0], [0.47 * cos(a), 0.47 * sin(a), 0], 0.032); }
  const zs = [0, 1, 2].map(() => zed(V)), dim = new THREE.Color('#274a3a'), lit = new THREE.Color('#d8ffe4'), mid = new THREE.Color('#57b884'), T = 10;
  return { G, tick(u) {
    const t = u * T, br = sin((TAU * t * 4) / T), one = S(2.6, 3.0, t) * (1 - S(8.0, 8.4, t)), two = S(3.5, 3.9, t) * (1 - S(7.3, 7.7, t));
    const sit = S(3.6, 4.4, t) * (1 - S(6.6, 7.6, t)), raise = S(4.3, 5.0, t) * (1 - S(6.0, 6.6, t)), yawn = S(4.5, 5.1, t) * (1 - S(5.9, 6.4, t));
    const shiver = 0.025 * sin(t * 36) * bump(t, 5.0, 6.0);
    d.pose(1 - S(3.3, 4.0, t) + S(7.1, 7.9, t), { eye: [one * (1 - yawn) * blink(t, 3.25), two * (1 - yawn)], sit, raise, yawn, breathe: (1 - one) * 2.2 * br, ear: one, earBack: 0.5 * yawn + 0.4 * wob(t, 2.6, 26, 5) });
    d.G.position.x = shiver; d.G.rotation.y = -0.15 - 1.3 * sit; d.G.scale.set(1 - 0.05 * raise, 1 + 0.1 * raise + 0.05 * wob(t, 7.9), 1 - 0.05 * raise);
    const on = S(2.8, 3.1, t) * (1 - S(8.1, 8.6, t)), pulse = S(-0.6, 1, br);
    glow.material.color.copy(dim).lerp(mid, pulse).lerp(lit, on); glow.scale.setScalar(1 + 0.22 * (1 - on) * pulse + 0.15 * on + 0.2 * wob(t, 3.0, 14, 4)); rays.scale.setScalar(on + 1e-3);
    zzz(zs, t, T, 0.25, 0.95, 0.4, 1 - S(2.2, 2.6, t) * (1 - S(8.3, 8.9, t)));
  } };
}
// kernel: curled up with its acorns in a scarf. Snow falls and buries the lot until there is nothing but a white mound; it melts, and there is
// everything exactly as it was, and the sleeper opens its eyes.
function dmKernel() {
  const G = new THREE.Group(), V = facing(G), d = dormouse(), O = grp(V, -0.05, 0.05, 0); O.add(d.G); d.G.rotation.y = -0.15;
  add(V, new THREE.CylinderGeometry(1.55, 1.55, 0.05, 40), '#3c4a58', 0, 0.025, 0.05);
  // the scarf lies round the seam of head and body
  const sc = '#2fb8a8', A = new THREE.Vector3(-0.05, 0.4, 0), axis = new THREE.Vector3(0.35, -0.04, 0.17).normalize(), sf = grp(d.G); sf.position.copy(A).addScaledVector(axis, 0.3); sf.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), axis);
  add(sf, new THREE.TorusGeometry(0.285, 0.085, 8, 28), sc, 0, 0, 0); for (let i = 0; i < 7; i++) { const a = 0.25 + i * 0.45; const s = add(sf, new THREE.TorusGeometry(0.089, 0.028, 6, 14), PALE, 0.285 * cos(a), 0.285 * sin(a), 0); s.rotation.set(Math.PI / 2, a, 0, 'ZYX'); }
  const end = grp(d.G), tip = [[0.14, 0.56, 0.4], [0.02, 0.45, 0.75], [-0.06, 0.2, 0.97], [-0.3, 0.07, 1.06]]; tube(end, sc, tip, 0.09); tube(end, PALE, [[-0.04, 0.3, 0.93], [-0.055, 0.235, 0.965]], 0.098); for (const k of [-0.07, 0, 0.07]) rod(end, PALE, [-0.3, 0.07, 1.06], [-0.45, 0.06, 1.05 + k], 0.022);
  const acorn = (x, z, r) => { const a = grp(V, x, 0.25, z); a.rotation.z = r; ball(a, '#e6b25a', 0.17, 0, 0, 0, 1, 1.2, 1); ball(a, '#6b4a22', 0.19, 0, 0.13, 0, 1, 0.55, 1); rod(a, '#6b4a22', [0, 0.2, 0], [0.05, 0.34, 0], 0.035); };
  acorn(1.12, 0.2, -0.25); acorn(-1.18, 0.3, 0.2); acorn(0.92, 0.6, 0.3);
  const mound = grp(V, 0, 0.04, 0.1), W2 = '#f4f8ff'; add(mound, new THREE.SphereGeometry(1, 28, 12, 0, TAU, 0, Math.PI / 2), W2, 0, 0, 0).scale.set(1.5, 1.08, 1.2); ball(mound, W2, 0.34, -0.5, 0.82, 0, 1.2, 0.7, 1); ball(mound, W2, 0.28, 0.5, 0.86, 0.2, 1.2, 0.7, 1);
  const flakes = []; for (let i = 0; i < 9; i++) { const f = free(grp(V)); for (let j = 0; j < 3; j++) { const a = (j / 3) * Math.PI; rod(f, W2, [-0.11 * cos(a), -0.11 * sin(a), 0], [0.11 * cos(a), 0.11 * sin(a), 0], 0.022); } flakes.push(f); }
  const zs = [0, 1, 2].map(() => zed(V)), T = 10;
  return { G, tick(u) {
    const t = u * T, deep = S(1.6, 4.2, t) * (1 - S(5.6, 7.3, t)), snowing = S(0.7, 1.3, t) * (1 - S(5.3, 5.9, t));
    mound.scale.set(S(0, 0.25, deep) * L(0.8, 1, deep) + 1e-3, deep + 1e-3, S(0, 0.25, deep) * L(0.8, 1, deep) + 1e-3);
    flakes.forEach((f, i) => { const p = ((t * 5) / T + i * 0.381) % 1, x = -1.45 + ((i * 0.755 + 0.13 * (i % 4)) % 1) * 2.9; f.position.set(x + 0.1 * sin(TAU * p + i), L(2.3, 0.12 + deep * max(0.1, 1.05 * (1 - (x / 1.5) ** 2)), p), -0.3 + (i % 3) * 0.55); f.rotation.z = p * 3 + i; f.scale.setScalar(S(0, 0.15, p) * (1 - S(0.88, 1, p)) * snowing + 1e-3); });
    const open = S(7.7, 8.1, t) * (1 - S(8.9, 9.3, t));
    d.pose(1, { eye: [open * blink(t, 8.55), open * blink(t, 8.55)], breathe: 1.4 * sin((TAU * t * 3) / T), peek: 0.5 * open, ear: open + 0.6 * wob(t, 7.6, 22, 4) });
    zzz(zs, t, T, 0.5, 0.95, 0.4, 1 - S(1.6, 2.2, t) * (1 - S(9.2, 9.7, t)));
  } };
}
// ring-1: asleep in a socket while somebody waits for it. A claw lifts the sleeper to a shelf, the one waiting hops in and uses the socket,
// hops out again, and the claw puts the sleeper back: it never knew.
function dmRing() {
  const G = new THREE.Group();
  bx(G, '#2f3650', 1.55, 0.1, 1.45, -0.8, 0.05, 0); for (const a of [-1, 1]) { bx(G, '#8d9ac0', 1.55, 0.13, 0.08, -0.8, 0.155, a * 0.72); bx(G, '#8d9ac0', 0.08, 0.13, 1.45, -0.8 + a * 0.77, 0.155, 0); for (let i = -2; i <= 2; i++) bx(G, '#e6c14a', 0.07, 0.07, 0.17, -0.8 + i * 0.27, 0.05, a * 0.8); }
  const glow = [-1, 1].map((a) => own(bx(G, '#2f6b4a', 1.45, 0.05, 0.14, -0.8, 0.23, a * 0.72)));
  bx(G, '#59648c', 1.45, 0.09, 1.3, 1.02, 0.9, 0.03); for (const x of [0.38, 1.66]) for (const z of [-0.55, 0.6]) rod(G, '#3c4566', [x, 0, z], [x, 0.9, z], 0.045);
  const d = dormouse(), O = grp(G); O.add(d.G); d.G.rotation.y = -0.35;
  const cap = grp(d.H, -0.02, 0.26, 0), pink = '#d0407a', curve = [[0, 0, 0], [-0.04, 0.52, 0], [-0.42, 0.66, 0.12], [-0.6, 0.24, 0.3]];
  for (let i = 0; i < 9; i++) ball(cap, i % 3 === 2 ? D.white : pink, 0.135 - i * 0.008, ...bez(curve, i / 8)); add(cap, new THREE.TorusGeometry(0.125, 0.045, 8, 18), D.white, 0, 0, 0).rotation.x = Math.PI / 2; ball(cap, D.white, 0.14, -0.62, 0.18, 0.31);
  const rail = 3.25; rod(G, '#3c4566', [-1.3, rail, 0], [1.5, rail, 0], 0.06); for (const x of [-1.3, 1.5]) ball(G, '#59648c', 0.1, x, rail, 0);
  const trolley = grp(G, 0, rail, 0); bx(trolley, '#5fd3c4', 0.32, 0.16, 0.2, 0, 0, 0); const cable = bone(G, '#5fd3c4', 0.04);
  const claw = grp(G), steel = '#c8fff4'; ball(claw, '#5fd3c4', 0.14, 0, 1.3, 0);
  const fingers = [-1, 1].map((s) => { const f = grp(claw, 0, 1.3, 0); tube(f, steel, [[0, 0, 0], [s * 0.6, -0.08, 0], [s * 0.92, -0.6, 0], [s * 0.8, -1.18, 0]], 0.055); ball(f, '#5fd3c4', 0.095, s * 0.8, -1.18, 0); return { f, s }; });
  const guest = grp(G), body = grp(guest); ball(body, '#8fd06a', 0.33, 0, 0.36, 0, 1, 1.05, 1);
  const gEyes = [-1, 1].map((s) => { const e = grp(body, 0.24, 0.48, s * 0.13); ball(e, '#ffffff', 0.11, 0, 0, 0); ball(e, INK, 0.06, 0.09, 0, s * 0.012); return e; });
  const feel = [-1, 1].map((s) => { const a = grp(body, 0, 0.65, s * 0.08); rod(a, '#8fd06a', [0, 0, 0], [0.02, 0.27, s * 0.12], 0.025); ball(a, '#f5e663', 0.065, 0.02, 0.27, s * 0.12); return a; });
  for (const s of [-1, 1]) ball(body, '#4f8a3a', 0.1, 0.05, 0.06, s * 0.18, 1.4, 0.7, 1);
  const zs = [0, 1, 2].map(() => zed(G)), dim = new THREE.Color('#2f6b4a'), lit = new THREE.Color('#d8ffe4'), T = 10;
  return { G, tick(u) {
    const t = u * T, go = S(1.7, 3.0, t), ret = S(7.4, 8.7, t), k = go - ret, swing = go < 1 ? go : ret;
    const x = L(-0.8, 1.02, k), y = L(0.11, 0.945, k) + 0.75 * sin(Math.PI * swing);
    O.position.set(x, y, 0); O.scale.set(0.93, 0.93 * (1 - 0.08 * bump(t, 2.95, 3.2) - 0.08 * bump(t, 8.65, 8.9)), 0.93); d.pose(1, { breathe: 1.6 * sin((TAU * t * 4) / T), ear: bump(t, 3.0, 3.4) });
    cap.rotation.z = 0.25 * (bump(t, 1.8, 2.7) - bump(t, 7.5, 8.4)) + 0.2 * (wob(t, 3.0, 14, 3) + wob(t, 8.7, 14, 3));
    zzz(zs, t, T, x + 0.35, y + 0.85, 0.35, 1 - bump(t, 1.4, 3.4) - bump(t, 7.1, 9.0));
    // the claw: down, closes, carries, opens, up, and waits to one side (twice)
    const down1 = S(0.5, 1.45, t) * (1 - S(3.3, 3.9, t)), down2 = S(6.2, 7.05, t) * (1 - S(9.05, 9.6, t)), shut = S(1.4, 1.7, t) * (1 - S(3.0, 3.3, t)) + S(7.1, 7.4, t) * (1 - S(8.75, 9.05, t));
    const carried = (t >= 1.45 && t < 3.3) || (t >= 7.05 && t < 9.05);
    const px = carried ? x : t < 1.45 ? -0.8 : t < 7.05 ? L(L(1.02, 0.6, S(3.9, 4.6, t)), 1.02, S(5.5, 6.3, t)) : -0.8;
    const low = carried ? y : px < 0 ? 0.11 : 0.945, dn = t < 5 ? down1 : down2;
    claw.position.set(px, L(1.55, low, dn), 0); fingers.forEach(({ f, s }) => { f.rotation.z = s * 0.42 * (1 - shut); });
    trolley.position.x = px; link(cable, [px, rail - 0.03, 0], [px, claw.position.y + 1.32, 0]);
    // the one waiting: fidgets beside the socket, two hops in, busy (the socket lights up), two hops back
    const h1 = hopP(t, 3.15, 3.6), h2 = hopP(t, 3.7, 4.2), o1 = hopP(t, 5.9, 6.4), o2 = hopP(t, 6.5, 7.0);
    const gx = L(L(L(L(-2.45, -1.9, h1), -0.8, h2), -1.9, o1), -2.45, o2), fidget = 0.14 * (bump(t, 0.3, 0.75) + bump(t, 0.9, 1.35) + bump(t, 9.3, 9.75)), busy = S(4.25, 4.5, t) * (1 - S(5.6, 5.85, t));
    const gy = 0.5 * arc(h1) + 0.85 * arc(h2) + 0.85 * arc(o1) + 0.5 * arc(o2) + fidget + busy * 0.3 * Math.abs(sin((t - 4.25) * 7));
    const floorY = 0.1 * (S(0.6, 0.9, h2) - S(0.1, 0.4, o1));
    guest.position.set(gx, floorY + 0.012 + gy, 0.05);
    const sq = 0.2 * (bump(t, 3.57, 3.77) + bump(t, 4.18, 4.4) + bump(t, 5.7, 5.95) + bump(t, 6.37, 6.57)) - 0.08 * sin(Math.PI * h2) + 0.03 * sin((TAU * t * 9) / T);
    body.scale.set(1 + 0.5 * sq, 1 - sq, 1 + 0.5 * sq); body.rotation.y = TAU * S(4.4, 5.6, t);
    gEyes.forEach((e) => e.scale.set(1, max(0.08, blink(t, 1.6, 9.5)), 1)); feel.forEach((a, i) => { a.rotation.z = 0.35 * sin(Math.PI * h2) - 0.35 * sin(Math.PI * o1) + 0.6 * (wob(t, 4.2, 16, 4) + wob(t, 3.6, 16, 4)) + 0.08 * sin((TAU * t * 5) / T + i * 2); });
    glow.forEach((o) => o.material.color.copy(dim).lerp(lit, busy * (0.6 + 0.4 * sin(t * 12))));
  } };
}
// me-minix-user: a hand pulls the lamp off and the room goes dark. The sleeper does not move, but one enormous eye opens and looks about, and
// the power still runs down its cord. The hand switches the lamp back on and the eye shuts.
function dmMinix() {
  const G = new THREE.Group(), V = facing(G), d = dormouse(), O = grp(V, -0.3, 0.05, 0); O.add(d.G); d.G.rotation.y = -0.4;
  const mat1 = own(add(V, new THREE.CylinderGeometry(0.85, 0.85, 0.035, 40), '#8a3a4c', -0.1, 0.018, 0.1)), mat2 = own(add(V, new THREE.CylinderGeometry(0.62, 0.62, 0.045, 40), '#d9605a', -0.1, 0.022, 0.1));
  add(V, new THREE.CylinderGeometry(0.28, 0.34, 0.08, 20), '#59648c', -1.45, 0.04, -0.2); rod(V, '#8d9ac0', [-1.45, 0.05, -0.2], [-1.45, 2.0, -0.2], 0.05); tube(V, '#8d9ac0', [[-1.45, 1.97, -0.2], [-1.3, 2.3, -0.2], [-0.8, 2.32, -0.2], [-0.55, 2.1, -0.2]], 0.05);
  const shade = own(add(V, new THREE.CylinderGeometry(0.17, 0.52, 0.42, 24, 1, true), '#ffd66a', -0.55, 1.93, -0.2)); const bulb = own(ball(V, '#fffbe0', 0.19, -0.55, 1.77, -0.2));
  const chain = grp(V, -0.08, 1.74, -0.1); const link1 = bone(chain, '#c8d4e6', 0.02), knob = ball(chain, '#e6c14a', 0.085, 0, -0.5, 0);
  const rays = []; for (let i = 0; i < 5; i++) { const a = Math.PI * (1.12 + i * 0.19), r = grp(V, -0.55, 1.73, -0.2); rays.push(r); rod(free(r), '#fff2b0', [0.34 * cos(a), 0.34 * sin(a), 0], [0.56 * cos(a), 0.56 * sin(a), 0], 0.028); }
  // the wall the arm reaches round, with the socket on it
  const wall = grp(V, 1.72, 0, 0.3), wm = own(bx(wall, '#6a5a8c', 0.6, 1.85, 0.12, 0, 0.93, 0)); bx(wall, PALE, 0.5, 0.6, 0.06, -0.1, 0.46, 0.09);
  const path = [[1.47, 0.42, 0.56], [1.25, 0.1, 0.85], [0.9, 0.09, 1.05], [0.45, 0.1, 1.0], [0.2, 0.16, 0.78]];
  tube(V, '#ffb020', path, 0.06); bx(V, '#c8d4e6', 0.3, 0.3, 0.2, 1.53, 0.42, 0.52); bx(V, '#c8d4e6', 0.17, 0.17, 0.17, 0.19, 0.17, 0.76);
  const spark = new THREE.MeshBasicMaterial({ color: '#fff7b0' });
  const sparks = [0, 1, 2].map(() => { const g = free(grp(V)); ball(g, '#fffbe0', 0.11, 0, 0, 0).material = spark; return g; });
  const cur = new THREE.CatmullRomCurve3(path.map((q) => new THREE.Vector3(...q)));
  const arm = bone(V, '#3f6fd0', 0.085), hand = grp(V); ball(hand, PALE, 0.13, 0, 0, 0, 1.1, 1, 0.8); for (const y of [0.09, -0.09]) rod(hand, PALE, [-0.05, y, 0], [-0.22, y * 0.3, 0], 0.045); bx(hand, '#27479a', 0.1, 0.24, 0.2, 0.14, 0, 0);
  const cols = [[mat1, '#8a3a4c', '#2e2038'], [mat2, '#d9605a', '#4a2c48'], [shade, '#ffd66a', '#4a4668'], [bulb, '#fffbe0', '#2a2840'], [wm, '#6a5a8c', '#3a3452']].map(([o, a, b]) => [o, new THREE.Color(a), new THREE.Color(b)]);
  const zs = [0, 1, 2].map(() => zed(V)), T = 10;
  return { G, tick(u) {
    const t = u * T, off = S(1.95, 2.15, t) * (1 - S(8.05, 8.25, t));
    cols.forEach(([o, a, b]) => o.material.color.copy(a).lerp(b, off)); rays.forEach((r) => r.scale.setScalar(1 - off + 1e-3));
    const pull = bump(t, 1.7, 2.3) + bump(t, 7.8, 8.4), ky = -0.5 - 0.22 * pull, sway = 0.1 * (wob(t, 2.3, 11, 1.8) + wob(t, 8.4, 11, 2));
    knob.position.set(sway, ky, 0); link(link1, [0, 0, 0], [sway, ky, 0]);
    // the hand: out from behind the wall, takes the knob, tugs it, goes back
    const reach = S(0.7, 1.55, t) * (1 - S(2.45, 3.2, t)) + S(6.8, 7.65, t) * (1 - S(8.55, 9.3, t));
    const h = L3([1.77, 1.25, -0.02], [0.14 + sway, 1.74 + ky, -0.1], reach); hand.position.set(...h); link(arm, [1.82, 1.25, -0.02], [h[0] + 0.14, h[1], h[2]]);
    const one = S(3.4, 3.9, t) * (1 - S(7.5, 7.95, t)), gx = -S(4.1, 4.5, t) + 2 * S(5.2, 5.7, t) - S(6.6, 7.0, t), gy = bump(t, 6.0, 6.8);
    d.pose(1, { eye: [one * blink(t, 5.95), 0], big: one + 0.2 * wob(t, 3.9, 18, 5), white: one, gaze: [gx, gy], breathe: sin((TAU * t * 3) / T) });
    sparks.forEach((s, i) => { const f = ((t * 6) / T + i / 3) % 1; s.position.copy(cur.getPoint(f)); s.position.y += 0.03; s.scale.setScalar(S(0, 0.12, f) * (1 - S(0.88, 1, f)) * (0.65 + 0.55 * off) + 1e-3); });
    zzz(zs, t, T, 0.35, 0.95, 0.3, 1 - S(0.3, 0.8, t) * (1 - S(9.3, 9.8, t)));
  } };
}

// ---- stowaway cricket: the matchbox lid flips up, out it hops to the roof, sings, hops home and the lid shuts.
function cricket() {
  const G = new THREE.Group(), a = '#63b95a', b = '#2f6e3c', c = '#c6ee8c';
  const box = grp(G, -0.95, 0, 0); bx(box, '#d9b26a', 1.1, 0.06, 0.8, 0, 0.03, 0); for (const z of [-0.4, 0.4]) bx(box, '#c24a3a', 1.1, 0.3, 0.05, 0, 0.18, z); for (const x of [-0.55, 0.55]) bx(box, '#d9b26a', 0.05, 0.3, 0.8, x, 0.18, 0);
  const lid = grp(box, -0.55, 0.335, 0); bx(lid, '#c24a3a', 1.16, 0.09, 0.86, 0.58, 0.03, 0); bx(lid, PALE, 0.62, 0.1, 0.48, 0.58, 0.035, 0);
  const house = grp(G, 0.95, 0, 0); bx(house, '#7a6a8c', 0.85, 0.55, 0.7, 0, 0.27, 0); bx(house, '#ffe58a', 0.17, 0.2, 0.72, 0.12, 0.28, 0); bx(house, '#9a5a78', 1.05, 0.12, 0.9, 0, 0.61, 0);
  const C = grp(G), B = grp(C, 0, 0.27, 0);
  ball(B, a, 0.17, -0.08, 0, 0, 1.8, 0.85, 0.95); const wings = [-1, 1].map((s) => { const w = grp(B, 0.08, 0.1, s * 0.05); ball(w, b, 0.12, -0.25, 0, 0, 2.3, 0.45, 0.8); return { w, s }; });
  const H = grp(B, 0.27, 0.08, 0); ball(H, a, 0.19, 0, 0, 0); ball(H, c, 0.08, 0.13, -0.09, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.09, 0.09, s * 0.14); ball(e, '#ffffff', 0.13, 0, 0, 0); ball(e, INK, 0.078, 0.09, 0.01, s * 0.035); return e; });
  const feel = [-1, 1].map((s) => { const f = grp(H, 0.02, 0.17, s * 0.07); tube(f, c, [[0, 0, 0], [0.16, 0.3, s * 0.07], [0.02, 0.5, s * 0.2], [-0.3, 0.5, s * 0.32]], 0.02); return f; });
  const hind = [-1, 1].map((s) => { const g = grp(B, -0.08, 0, s * 0.15), thigh = grp(g); rod(thigh, c, [0, 0, 0], [-0.28, 0.3, s * 0.1], 0.075, 0.035); const shin = grp(thigh, -0.28, 0.3, s * 0.1); rod(shin, b, [0, 0, 0], [0.05, -0.55, s * 0.04], 0.035); rod(shin, b, [0.05, -0.55, s * 0.04], [0.18, -0.56, s * 0.05], 0.03); return { thigh, shin, s }; });
  for (const s of [-1, 1]) for (const x of [0.03, 0.2]) { rod(B, b, [x, -0.05, s * 0.12], [x + 0.08, -0.12, s * 0.27], 0.03); rod(B, b, [x + 0.08, -0.12, s * 0.27], [x + 0.12, -0.25, s * 0.3], 0.025); }
  const notes = [0, 1, 2].map(() => { const n = free(grp(G)); ball(n, '#ffe58a', 0.095, 0, 0, 0, 1.3, 1, 1); rod(n, '#ffe58a', [0.095, 0, 0], [0.095, 0.34, 0], 0.03); rod(n, '#ffe58a', [0.095, 0.34, 0], [0.23, 0.23, 0], 0.03); return n; });
  const T = 8;
  return { G, tick(u) {
    const t = u * T, open = S(0.4, 1.6, t) * (1 - S(7.0, 7.9, t)), grow = S(0.9, 1.5, t) * (1 - S(6.7, 7.1, t)), rise = S(1.3, 1.8, t) * (1 - S(6.5, 6.9, t));
    lid.rotation.z = 2.3 * open + 0.1 * wob(t, 1.6, 20, 5) + 0.05 * max(0, wob(t, 7.9, 24, 6));
    const go = hopP(t, 2.4, 3.1), back = hopP(t, 5.6, 6.3), air = arc(go) * (go < 1 ? 1 : 0) + arc(back) * (back < 1 ? 1 : 0), k = go - back;
    const crouch = bump(t, 2.05, 2.45) + bump(t, 3.08, 3.4) + bump(t, 5.3, 5.65) + bump(t, 6.28, 6.6), sing = S(3.45, 3.7, t) * (1 - S(4.9, 5.1, t));
    C.position.set(L(-0.95, 0.95, k), L(0.06 + 0.03 * rise, 0.685, k) + 0.85 * air, 0.05);
    const sc = L(0.32, 1.08, grow); C.scale.set(sc, sc * (1 - 0.18 * crouch), sc);
    C.rotation.y = Math.PI * (S(5.0, 5.45, t) + S(6.45, 6.85, t));
    B.position.y = 0.27 - 0.05 * crouch + 0.08 * sing + 0.012 * sin((TAU * t * 6) / T) + 0.03 * sing * sin(t * 25);
    B.rotation.z = 0.3 * air + 0.25 * (bump(go, 0, 0.5) - bump(go, 0.5, 1) + bump(back, 0, 0.5) - bump(back, 0.5, 1)) + 0.28 * sing;
    H.rotation.y = 0.55 * (bump(t, 1.5, 1.9) - bump(t, 1.8, 2.2)) * 1.4 - 0.4 * sing * sin((TAU * t) / 1.4);
    eyes.forEach((e) => { e.scale.y = max(0.08, blink(t, 1.95, 4.6) * (1 - 0.6 * sing)); });
    hind.forEach(({ thigh, shin }) => { thigh.rotation.z = 0.75 * air - 0.12 * crouch; shin.rotation.z = -1.25 * air + 0.12 * crouch; });
    wings.forEach(({ w, s }) => { w.rotation.z = -0.65 * sing; w.rotation.x = s * 0.35 * sing * sin(t * 30); });
    feel.forEach((f, i) => { f.rotation.z = 0.12 * sin((TAU * t * 4) / T + i * 2) + 0.55 * (bump(t, 2.5, 3.0) + bump(t, 5.7, 6.2)) - 0.45 * (wob(t, 3.1, 14, 4) + wob(t, 6.3, 14, 4)); f.scale.setScalar(0.25 + 0.75 * grow); });
    notes.forEach((n, i) => { const p = hopP(t, 3.6 + i * 0.3, 4.6 + i * 0.3); n.position.set(0.95 - 0.45 - 0.35 * p + i * 0.42 + 0.08 * sin(p * 9), 1.25 + 0.75 * p, 0.1); n.scale.setScalar(sin(Math.PI * p) * 1.1 + 1e-3); });
  } };
}

// ---- rendezvous monkeys: one waits, holding up a parcel; the other swings in, takes it, swings off, and brings the answer back.
function monkey(fur) {
  const G = new THREE.Group(), face = '#ffe2bf', d = '#1d4a52';
  // origin is the grip on the rail; the monkey hangs below, facing +x
  tube(G, fur, [[0.07, -0.02, 0], [0, 0.09, 0], [-0.09, -0.01, 0], [-0.02, -0.25, 0], [-0.2, -0.5, 0], [-0.14, -0.72, 0]], 0.055);
  ball(G, fur, 0.22, -0.1, -0.88, 0, 0.95, 1.2, 0.9); ball(G, face, 0.14, 0.04, -0.9, 0, 0.8, 1.25, 0.95); ball(G, fur, 0.14, -0.05, -1.14, 0);
  const H = grp(G, 0.02, -1.36, 0); ball(H, fur, 0.26, 0, 0, 0); ball(H, face, 0.19, 0.13, -0.03, 0, 0.8, 1, 1.15);
  const eyes = []; for (const s of [-1, 1]) { ball(H, fur, 0.11, -0.04, 0.02, s * 0.27, 0.6, 1, 1); ball(H, '#f08ca0', 0.065, 0.02, 0.02, s * 0.29, 0.6, 1, 1); const e = grp(H, 0.25, 0.05, s * 0.1); ball(e, '#ffffff', 0.085, 0, 0, 0); ball(e, INK, 0.052, 0.065, 0, s * 0.008); eyes.push(e); }
  tube(H, d, [[0.27, -0.11, -0.06], [0.29, -0.14, 0], [0.27, -0.11, 0.06]], 0.018);
  const arms = [-1, 1].map((s) => { const g = grp(G, -0.02, -0.82, s * 0.2); rod(g, fur, [0, 0, 0], [0.42, 0, 0], 0.065, 0.05); const hand = ball(g, face, 0.08, 0.45, 0, 0); return { g, hand }; });
  for (const s of [-1, 1]) { rod(G, fur, [-0.14, -1.0, s * 0.14], [0.14, -0.9, s * 0.3], 0.07, 0.05); rod(G, fur, [0.14, -0.9, s * 0.3], [0.14, -1.15, s * 0.26], 0.05, 0.04); ball(G, fur, 0.065, 0.17, -1.17, s * 0.26, 1.3, 0.8, 1); }
  return { G, arms, H, eyes };
}
function monkeys() {
  const G = new THREE.Group(), V = grp(G); V.rotation.y = 0.4;
  rod(V, '#c9cfe6', [-1.95, 2.15, 0], [1.95, 2.15, 0], 0.06);
  // two bunches of leaves: each monkey comes out of its own and goes back into it
  for (const side of [-1, 1]) Array.from({ length: 30 }, (_, i) => [((i % 3) - 1) * 0.3 + 0.1 * sin(i * 7), 0.42 + Math.floor(i / 3) * 0.215 + 0.08 * sin(i * 5), 0.22 + 0.05 * sin(i * 3)]).forEach(([x, y, r], i) => free(ball(V, ['#3f8a48', '#57a85a', '#2f6e3c', '#6fbf62'][(i * 3 + Math.floor(i / 3)) % 4], r, side * (1.6 + x), y, 0.62 + (i % 4) * 0.05, 1, 0.85, 0.55)));
  for (const side of [-1, 1]) free(ball(V, '#2f6e3c', 0.42, side * 1.62, 1.4, 0.5, 1, 2.2, 0.3));
  const A = monkey('#2f9aa6'), B = monkey('#7a5fc0'); const hA = grp(V, 0, 2.15, 0), hB = grp(V, 0, 2.15, 0); hA.add(A.G); hB.add(B.G); hA.scale.setScalar(1.12); hB.scale.setScalar(1.12); for (const M of [A, B]) M.eyes.forEach((e) => e.children.forEach((c) => c.scale.multiplyScalar(1.3))); B.G.rotation.y = Math.PI;
  const parcel = (col, ribbon, w) => { const p = free(grp(V)); bx(p, col, w, w, 0.36, 0, 0, 0); bx(p, ribbon, w + 0.02, 0.09, 0.38, 0, 0, 0); bx(p, ribbon, 0.09, w + 0.02, 0.38, 0, 0, 0); for (const s of [-1, 1]) ball(p, ribbon, 0.085, s * 0.09, w / 2 + 0.05, 0, 1.3, 0.8, 1); return p; };
  const ask = parcel('#e8b24a', '#c0392b', 0.38);
  const reply = free(grp(V)); bx(reply, '#fff8ea', 0.4, 0.36, 0.3, 0, 0, 0); rod(reply, '#1f9d4f', [-0.12, 0.0, 0.17], [-0.03, -0.09, 0.17], 0.035); rod(reply, '#1f9d4f', [-0.03, -0.09, 0.17], [0.13, 0.1, 0.17], 0.035);
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), grip = (M) => { M.arms[0].hand.getWorldPosition(v1); M.arms[1].hand.getWorldPosition(v2); v1.add(v2).multiplyScalar(0.5); V.worldToLocal(v1); return [v1.x, v1.y, 0]; };
  const T = 10, hide = 1.62, meet = 0.57;
  return { G, tick(u) {
    const t = u * T;
    const ain = S(0.2, 1.3, t) * (1 - S(8.7, 9.8, t)), bin = S(3.4, 4.3, t) * (1 - S(5.0, 5.9, t)) + S(6.5, 7.3, t) * (1 - S(8.0, 8.8, t));
    const ax = L(-hide, -meet + 0.02, ain), bxp = L(hide, meet, bin);
    hA.position.x = ax; hB.position.x = bxp;
    // the body trails behind the grip while travelling, then swings to rest
    const lean = (a, b) => bump(t, a, b);
    hA.rotation.z = -0.45 * lean(0.2, 1.3) + 0.45 * lean(8.7, 9.8) + 0.1 * wob(t, 1.3, 9, 2.5) + 0.03 * sin((TAU * t * 3) / T);
    hB.rotation.z = 0.5 * (lean(3.4, 4.3) + lean(6.5, 7.3)) - 0.5 * (lean(5.0, 5.9) + lean(8.0, 8.8)) - 0.09 * (wob(t, 4.3, 11, 3) + wob(t, 7.3, 11, 3));
    const gave = S(4.5, 4.75, t), got = S(7.45, 7.75, t);
    // waiting: holds the thing out, looks at us, looks along the rail, gives it an impatient shake
    const shake = 0.12 * sin(t * 18) * (bump(t, 2.4, 3.1) + bump(t, 5.9, 6.5));
    A.arms.forEach(({ g }, i) => { g.rotation.z = -0.02 - 0.75 * (S(4.75, 5.1, t) * (1 - S(7.0, 7.4, t))) * (i ? 1 : 0.8) + shake; });
    B.arms.forEach(({ g }) => { g.rotation.z = -0.02 + 0.04 * sin((TAU * t * 6) / T); });
    const wait = S(1.4, 1.7, t) * (1 - S(3.5, 3.9, t)), wait2 = S(5.5, 5.8, t) * (1 - S(6.6, 6.9, t));
    A.H.rotation.set(0, -0.75 - 0.55 * wait * (1 - S(2.2, 2.5, t)) + 0.45 * wait * S(2.2, 2.5, t) - 0.35 * wait2, -0.18 * wait * S(2.2, 2.5, t) + 0.2 * sin((TAU * t * 8) / T) * bump(t, 7.9, 8.7));
    B.H.rotation.set(0, 0.85, 0);
    A.eyes.forEach((e) => { e.scale.y = max(0.08, blink(t, 1.9, 6.2) * (1 - 0.8 * bump(t, 7.85, 8.75))); }); B.eyes.forEach((e) => { e.scale.y = max(0.08, blink(t, 4.45)); });
    G.updateMatrixWorld(true);
    const pa = grip(A), pb = grip(B);
    // the parcel rides with the asker until handed over; the answer arrives in the other one's hands
    ask.position.set(...L3(pa, pb, gave * (1 - S(9.85, 9.95, t)))); ask.scale.setScalar(1 - S(5.75, 5.95, t) + S(9.9, 10, t) + 1e-3);
    if (t < 0.05) ask.scale.setScalar(1);
    reply.position.set(...L3(pb, pa, got)); reply.scale.setScalar(S(6.3, 6.5, t) * (1 - S(9.75, 9.9, t)) + 1e-3);
  } };
}

// ---- undocumented coelacanth: a searchlight sweeps; where it rests, a great blue fish that was there all along blazes out,
// spreads its fins and stares; the light moves on and only its eye is left.
function coelacanth() {
  const G = new THREE.Group(), F = grp(G);
  const wall = grp(G); for (let i = -2; i <= 2; i++) rod(wall, '#4a2a52', [i * 0.65, -0.1, -0.95], [i * 0.65, 2.0, -0.95], 0.022); for (const y of [-0.05, 1.95]) rod(wall, '#4a2a52', [-1.55, y, -0.95], [1.55, y, -0.95], 0.03);
  const lamp = grp(G, 0.1, -0.42, 0.55); add(lamp, new THREE.CylinderGeometry(0.2, 0.26, 0.12, 16), '#aa408c', 0, -0.2, 0);
  const beam = grp(lamp); add(beam, new THREE.CylinderGeometry(0.2, 0.13, 0.3, 16), '#aa408c', 0, 0.05, 0); add(beam, new THREE.CylinderGeometry(0.21, 0.21, 0.04, 16), '#fff2fc', 0, 0.21, 0);
  const rays = grp(beam, 0, 0.23, 0); for (const a of [-1, 0, 1]) for (const [f, e] of [[0.05, 0.26], [0.42, 0.63], [0.79, 1]]) free(rod(rays, '#ffd8f6', [a * (0.13 + 0.2 * f), 0.6 * f, 0], [a * (0.13 + 0.2 * e), 0.6 * e, 0], 0.028));
  const lit = [], mat = (o) => { own(o); lit.push([o, o.material.color.clone()]); return o; };
  const blue = '#3f6fd0', deep = '#27479a', fin = '#5f95e8', fleck = '#e6f0ff';
  const Y = 0.95, b = (p, c, ...a) => mat(ball(p, c, ...a));
  b(F, blue, 0.42, 0.05, Y, 0, 1.75, 0.95, 0.66); b(F, blue, 0.34, 0.55, Y, 0, 1.25, 1, 0.75); b(F, deep, 0.2, -0.68, Y, 0, 1.8, 0.9, 0.6);
  for (const [x, y] of [[-0.35, 0.12], [-0.08, -0.14], [0.18, 0.16], [0.32, -0.08], [-0.55, -0.02], [0.02, 0.24], [-0.22, -0.02]]) for (const s of [-1, 1]) b(F, fleck, 0.045, x, Y + y, s * (0.28 - Math.abs(y) * 0.3), 1.3, 1, 0.5);
  const jaw = grp(F, 0.66, Y - 0.14, 0); mat(ball(jaw, deep, 0.17, 0.13, -0.02, 0, 1.5, 0.55, 1.1)); tube(F, INK, [[0.98, Y - 0.06, 0.05], [0.88, Y - 0.12, 0.2], [0.66, Y - 0.13, 0.27]], 0.022);
  const eyes = [-1, 1].map((s) => { const e = grp(F, 0.7, Y + 0.09, s * 0.22); ball(e, '#ffe36a', 0.14, 0, 0, 0, 1, 1, 0.6); const p = grp(e, 0.04, 0, s * 0.075); ball(p, INK, 0.065, 0, 0, 0, 1, 1, 0.5); ball(p, '#ffffff', 0.026, 0.035, 0.035, s * 0.03); return { e, p }; });
  const lobe = (x, y, z, dir, s) => { const g = grp(F, x, y, z); mat(rod(g, deep, [0, 0, 0], [dir[0], dir[1], s * 0.14], 0.09, 0.065)); const p = grp(g, dir[0], dir[1], s * 0.14); const q = b(p, fin, 0.17, dir[0] * 0.55, dir[1] * 0.55, 0, 1.4, 0.7, 0.25); q.rotation.z = Math.atan2(dir[1], dir[0]); return { g, p }; };
  const fins = [lobe(0.3, Y - 0.26, 0.19, [-0.05, -0.27], 1), lobe(0.3, Y - 0.26, -0.19, [-0.05, -0.27], -1), lobe(-0.3, Y - 0.26, 0.14, [-0.13, -0.22], 1), lobe(-0.3, Y - 0.26, -0.14, [-0.13, -0.22], -1)];
  const top = [lobe(-0.35, Y + 0.3, 0, [-0.13, 0.22], 0), lobe(-0.42, Y - 0.22, 0, [-0.18, -0.2], 0)];
  const spines = grp(F, 0.12, Y + 0.34, 0); for (let i = 0; i < 4; i++) mat(rod(spines, fin, [-i * 0.09, 0, 0], [-0.1 - i * 0.12, 0.3 - i * 0.035, 0], 0.035, 0.008));
  const tail = grp(F, -0.92, Y, 0); mat(rod(tail, deep, [0.06, 0, 0], [-0.46, 0, 0], 0.11, 0.055)); const fan = grp(tail, -0.16, 0, 0); b(fan, fin, 0.22, 0, 0.15, 0, 1.3, 0.95, 0.2); b(fan, fin, 0.22, 0, -0.15, 0, 1.3, 0.95, 0.2); b(tail, fin, 0.11, -0.52, 0, 0, 1.3, 1, 0.3);
  const dim = new THREE.Color('#2d2c48'), T = 9;
  return { G, tick(u) {
    const t = u * T, w = (TAU * t) / T;
    // the light: in from the left, rests on the fish, on to the right, goes out, returns to the left unseen
    const ang = 0.72 - 0.72 * S(0.6, 2.2, t) - 0.72 * S(5.6, 7.1, t) + 1.44 * S(7.7, 8.5, t), on = S(0.1, 0.6, t) * (1 - S(7.1, 7.6, t));
    beam.rotation.z = ang; rays.scale.setScalar(on + 1e-3);
    const l = S(1.5, 2.2, t) * (1 - S(5.7, 6.5, t)), start = S(2.1, 2.5, t) * (1 - S(5.4, 6.2, t)), x = 0.22 * sin(w);
    F.position.set(x - 0.12 * bump(t, 2.15, 2.6), 0.07 * sin(w * 2) + 0.14 * bump(t, 2.2, 3.0), 0); F.rotation.z = 0.04 * cos(w * 2) + 0.1 * wob(t, 2.25, 10, 2.2);
    const beat = w * 9;
    fins.forEach(({ g, p }, i) => { const ph = i === 0 || i === 3 ? 0 : Math.PI; g.rotation.z = (0.45 + 0.35 * start) * sin(beat + ph); g.rotation.x = (i % 2 ? -1 : 1) * -0.45 * start; p.rotation.z = 0.35 * sin(beat + ph - 0.9); p.scale.setScalar(1 + 0.3 * start); });
    top.forEach(({ g, p }, i) => { g.rotation.x = 0.35 * sin(beat + i * 2); p.scale.setScalar(1 + 0.3 * start); }); tail.rotation.y = 0.42 * sin(beat); fan.rotation.y = 0.35 * sin(beat - 0.9);
    spines.scale.y = 0.6 + 0.9 * start + 0.25 * wob(t, 2.4, 16, 4); jaw.rotation.z = -0.6 * (bump(t, 2.3, 3.4) + 0.5 * bump(t, 4.0, 4.8));
    eyes.forEach(({ e, p }) => { const k = 1 + 0.3 * start + 0.15 * wob(t, 2.2, 18, 4); e.scale.set(k, k * max(0.08, blink(t, 0.9, 4.6, 8.0)), 1); p.scale.setScalar(1 - 0.25 * start); });
    for (const [o, c] of lit) o.material.color.copy(dim).lerp(c, l);
  } };
}

// ---- cache-line pelican: it wants the one gold fish, scoops up the whole row of eight, tips the lot down and the next row
// rises.
function pelican() {
  const G = new THREE.Group(), white = '#f6f3ea', grey = '#c9cbd8', black = '#2a2a34', bill = '#f08a3c', pouch = '#ffd25a', foot = '#f07858';
  bx(G, '#1f5f8a', 3.0, 0.08, 1.2, 0.15, -0.04, 0); for (const [x, z] of [[-1.1, 0.45], [-0.2, -0.45], [0.9, 0.45], [1.45, -0.35]]) free(bx(G, '#4f9ec4', 0.3, 0.012, 0.05, x, 0.006, z));
  const B = grp(G, -0.85, 0, 0);
  ball(B, white, 0.46, 0, 0.36, 0, 1.3, 0.8, 0.9); ball(B, white, 0.22, 0.32, 0.45, 0, 1.1, 1.1, 1);
  const tailF = grp(B, -0.52, 0.45, 0); ball(tailF, grey, 0.16, -0.08, 0.03, 0, 1.6, 0.5, 1);
  const wings = [-1, 1].map((s) => { const w = grp(B, 0.1, 0.52, s * 0.38); ball(w, grey, 0.3, -0.24, -0.03, s * 0.03, 1.35, 0.62, 0.3); ball(w, black, 0.17, -0.6, -0.05, s * 0.03, 1.5, 0.45, 0.3); return { w, s }; });
  const neck = []; for (let i = 0; i < 11; i++) neck.push(ball(B, white, 0.17 - 0.045 * sin((Math.PI * i) / 10), 0, 0, 0));
  const lump = ball(B, white, 0.21, 0, 0, 0);
  const H = grp(B); ball(H, white, 0.2, 0, 0, 0, 1.1, 1, 1); for (let i = 0; i < 3; i++) rod(H, white, [-0.14, 0.12, 0], [-0.34 - i * 0.02, 0.26 - i * 0.07, 0], 0.035, 0.006);
  const eyes = [-1, 1].map((s) => { ball(H, '#f4a6b0', 0.1, 0.08, 0.05, s * 0.145, 1, 1, 0.6); const e = grp(H, 0.1, 0.07, s * 0.19); ball(e, '#ffffff', 0.075, 0, 0, 0); ball(e, INK, 0.048, 0.045, 0, s * 0.035); return e; });
  const upper = grp(H, 0.16, 0.0, 0); rod(upper, bill, [0, 0.03, 0], [1.18, 0.02, 0], 0.085, 0.045); ball(upper, '#d8462c', 0.065, 1.19, -0.005, 0, 1.1, 1, 1);
  const lower = grp(H, 0.12, -0.08, 0); for (const s of [-1, 1]) tube(lower, bill, [[0, 0, s * 0.1], [0.55, 0, s * 0.19], [1.0, 0, s * 0.11], [1.2, 0, 0]], 0.035);
  const bag = grp(lower, 0.56, 0, 0); add(bag, new THREE.SphereGeometry(0.55, 24, 10, 0, TAU, Math.PI / 2, Math.PI / 2), pouch, 0, 0, 0).scale.set(1.08, 1, 0.34);
  const feet = [-1, 1].map((s) => { const f = grp(B, -0.2, 0.05, s * 0.45); ball(f, foot, 0.11, 0, 0, 0, 1.5, 0.3, 1); return f; });
  // the row of eight; the fifth is the one it wants
  const fish = Array.from({ length: 8 }, (_, i) => { const gold = i === 4, g = free(grp(G)), c = gold ? '#ffd83a' : '#9fd8e8', body = ball(g, c, 0.085, 0, 0, 0, 1.35, 1, 0.7), tl = grp(g, -0.11, 0, 0); ball(tl, gold ? '#f0a020' : '#5fb0cc', 0.06, -0.035, 0, 0, 1, 1.35, 0.3); for (const s of [-1, 1]) ball(g, INK, 0.022, 0.06, 0.02, s * 0.055); return { g, tl, i, gold, x: -0.02 + i * 0.215 }; });
  // a glint over the one it wants, and a "!" when it gets them all
  const glint = free(grp(G)); for (const [dx, dy, r] of [[0.2, 0, 0.032], [0, 0.2, 0.032], [0.09, 0.09, 0.018], [-0.09, 0.09, 0.018]]) rod(glint, '#fff6a8', [-dx, -dy, 0], [dx, dy, 0], r);
  const bang = free(grp(G)); rod(bang, '#ffe36a', [0, 0.14, 0], [0, 0.46, 0], 0.055, 0.1); ball(bang, '#ffe36a', 0.09, 0, -0.02, 0);
  const v = new THREE.Vector3(), T = 9;
  // head keys: [time, x, y, pitch, upper jaw, lower jaw, pouch depth]
  const K = [[0, 0.3, 1.3, -0.05, 0, 0, 0.12], [0.4, 0.3, 1.3, -0.05, 0, 0, 0.12], [1.1, 0.5, 0.98, -0.47, 0, 0, 0.12], [2.3, 0.51, 0.96, -0.48, 0, 0, 0.12], [2.8, 0.15, 1.5, 0.3, 0.45, -0.25, 0.15], [3.4, 0.55, 0.33, -0.04, 0.55, -0.22, 0.45], [3.8, 0.7, 0.32, 0, 0.55, -0.22, 0.55], [4.6, 0.35, 1.3, 0.04, 0.72, -0.05, 0.85], [6.3, 0.3, 1.36, 0.12, 0.72, -0.05, 0.85], [7.0, 0.22, 1.36, 0.65, 0.2, -0.2, 0.6], [7.6, 0.25, 1.36, 0.55, 0, 0, 0.14], [8.6, 0.3, 1.3, -0.05, 0, 0, 0.12], [9, 0.3, 1.3, -0.05, 0, 0, 0.12]];
  const key = (t, j) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; return L(K[i][j], K[i + 1][j], S(K[i][0], K[i + 1][0], t)); };
  return { G, tick(u) {
    const t = u * T, bob = 0.022 * sin((TAU * t * 4) / T), dip = bump(t, 3.5, 4.5);
    B.position.set(-0.85, bob - 0.06 * dip, 0); B.rotation.z = 0.025 * sin((TAU * t * 4) / T - 0.8) - 0.05 * dip;
    const hx = key(t, 1), hy = key(t, 2) + bob * 0.5, pit = key(t, 3);
    H.position.set(hx, hy, 0); H.rotation.z = pit; upper.rotation.z = key(t, 4) + 0.04 * wob(t, 4.6, 18, 4); lower.rotation.z = key(t, 5);
    const depth = key(t, 6) * (1 + 0.16 * wob(t, 4.6, 13, 2.6)); bag.scale.set(1, depth, 1 + 0.6 * S(0.3, 0.85, depth));
    const s0 = [0.33, 0.55, 0], s1 = [L(0.75, 0.0, S(0, 1, 1 - (hy - 0.3))), L(0.7, 0.45, 1 - (hy - 0.3)) + 0.25, 0], s2 = [hx - 0.13 * cos(pit), hy - 0.13 * sin(pit) - 0.02, 0];
    neck.forEach((n, i) => { const f = i / 10, g = 1 - f; n.position.set(g * g * s0[0] + 2 * g * f * s1[0] + f * f * s2[0], g * g * s0[1] + 2 * g * f * s1[1] + f * f * s2[1], 0); });
    const gulp = hopP(t, 6.9, 7.9), gi = (1 - gulp) * 10, i0 = Math.min(9, Math.max(0, Math.floor(gi))); lump.position.lerpVectors(neck[i0].position, neck[i0 + 1].position, gi - i0); lump.scale.setScalar(sin(Math.PI * gulp) * 1.05 + 1e-3);
    wings.forEach(({ w, s }) => { w.rotation.x = s * (-0.45 * (bump(t, 4.6, 5.4) + bump(t, 5.3, 6.1)) - 0.25 * bump(t, 2.5, 3.1) - 0.3 * wob(t, 7.7, 12, 3)); w.rotation.z = -0.1 * bump(t, 3.5, 4.6); });
    tailF.rotation.z = 0.5 * wob(t, 7.8, 20, 3) + 0.06 * sin((TAU * t * 6) / T); feet.forEach((f, i) => { f.position.x = -0.2 + 0.09 * sin((TAU * t * 4) / T + i * Math.PI); });
    const stare = S(4.55, 4.8, t) * (1 - S(6.2, 6.5, t));
    eyes.forEach((e) => { e.scale.set(1 + 0.6 * stare, max(0.08, blink(t, 1.75, 8.3)) * (1 + 0.6 * stare), 1 + 0.6 * stare); });
    const gl = bump(t, 1.0, 1.7) + bump(t, 1.75, 2.45); glint.position.set(-0.02 + 4 * 0.215, 0.36, 0.2); glint.scale.setScalar(gl * 1.1 + 1e-3); glint.rotation.z = 0.3 * sin(t * 4);
    const bk = S(4.65, 4.85, t) * (1 - S(6.0, 6.3, t)); bang.position.set(-0.75, 1.95 + 0.06 * wob(t, 4.85), 0); bang.scale.setScalar(bk * (1 + 0.25 * wob(t, 4.85)) + 1e-3);
    G.updateMatrixWorld(true);
    fish.forEach((f) => {
      const { i, g, gold } = f, row = [f.x, 0.075 + 0.022 * sin((TAU * t * 6) / T + i), 0];
      const take = S(3.5 + i * 0.04, 3.95 + i * 0.04, t), gone = S(6.4 + (gold ? 0.35 : i * 0.03), 6.95 + (gold ? 0.35 : i * 0.03), t);
      v.set(0.2 + (i % 4) * 0.23 + (i > 3 ? 0.11 : 0), (i > 3 ? 0.19 : 0.07) + 0.015 * sin((TAU * t * 14) / T + i * 2), (i % 2 ? 0.07 : -0.07) * (gold ? 0 : 1));
      if (gold) v.set(0.52, 0.46, 0);
      lower.localToWorld(v); const p = L3(row, [v.x, v.y, v.z], take);
      if (gone > 0) { v.set(0.02, -0.04, 0); H.localToWorld(v); }
      const q = gone > 0 ? L3(p, [v.x, v.y, v.z], gone) : p;
      // the next row rises out of the water
      const rise = S(7.9 + i * 0.05, 8.45 + i * 0.05, t);
      if (t > 7.8) g.position.set(row[0], L(0.0, row[1], rise), 0); else g.position.set(...q);
      g.scale.setScalar((t > 7.8 ? rise + 1e-3 : 1 - S(0.55, 1, gone) + 1e-3) * (gold ? 1.5 : 1)); g.rotation.set(0, 0, (take * (1 - take)) * 1.6 + (i % 2) * 0.3 * take * (1 - gone) * (t < 7.8 ? 1 : 0)); f.tl.rotation.y = 0.45 * sin((TAU * t * 16) / T + i);
    });
  } };
}

sketch('dormouse-kernel-sched', dmSched, 1.6, 0.9, 0, 10);
sketch('dormouse-firmware', dmFirmware, 1.42, 0.75, 0, 10);
sketch('dormouse-kernel', dmKernel, 1.55, 0.85, 0, 10);
sketch('dormouse-ring-1', dmRing, 2.08, 1.52, 0, 10);
sketch('dormouse-me-minix-user', dmMinix, 1.7, 1.1, 0, 10);
sketch('cricket-me-minix-user', cricket, 1.85, 0.8, 0, 8);
sketch('monkeys-me-minix-kern', monkeys, 1.95, 1.3, 0, 10);
sketch('coelacanth-microcode', coelacanth, 1.8, 0.85, 0, 9);
sketch('pelican-uarch', pelican, 1.68, 0.96, 0, 9);
