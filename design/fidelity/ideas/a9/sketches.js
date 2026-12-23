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

// ---- the dormouse. Constant in every form: a plump ginger ball, small round ears, big black bead eyes, long whiskers, and for a tail
// a thick golden power cord that ends in a big cream plug with two steel prongs. Each form uses the plug its own way.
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
  const N = 56, tail = []; for (let i = 0; i < N; i++) tail.push(own(ball(G, D.tail, 0.072, 0, 0, 0)));
  for (const t of tail) { const o = free(new THREE.Mesh(t.geometry, rimMat)); o.scale.setScalar(1.25); t.add(o); } // a dark edge, so the cord stays a cord where it lies on the body
  const plug = grp(G); plug.scale.setScalar(1.25); bx(plug, D.white, 0.26, 0.32, 0.32, 0, 0, 0); bx(plug, '#59648c', 0.07, 0.35, 0.35, -0.07, 0, 0); add(plug, new THREE.CylinderGeometry(0.09, 0.13, 0.14, 12), D.white, -0.18, 0, 0).rotation.z = Math.PI / 2;
  for (const y of [-0.085, 0.085]) bx(plug, '#e6c14a', 0.34, 0.065, 0.14, 0.29, y, 0);
  const X = new THREE.Vector3(1, 0, 0), tg = new THREE.Vector3();
  // the cord along four control points (in G's space): the first is the rump, the last is where the plug sits
  const cord = (c) => { tail.forEach((t, i) => t.position.set(...bez(c, i / (N - 1)))); plug.position.set(...c[3]); tg.set(c[3][0] - c[2][0], c[3][1] - c[2][1], c[3][2] - c[2][2]).normalize(); plug.quaternion.setFromUnitVectors(X, tg); };
  // k 1 = curled asleep. sit = up on its haunches. raise = hands over its head. eye = [near, far]. white 1 = the near eye shows its white; gaze moves the pupil.
  function pose(k, { eye = [0, 0], walk = 0, step = 0, breathe = 0, sit = 0, raise = 0, ear = 0, earBack = 0, peek = 0, yawn = 0, look = 0, big = 0, white = 0, gaze = [0, 0], nod = 0 } = {}) {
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
    const curled = [[-0.45, 0.2, -0.05], [-1.0, 0.0, 0.75], [0.1, 0.0, 1.0], [0.62, 0.17, 0.72]], seat = [[-0.38, 0.18, 0], [-1.2, -0.02, 0.05], [-0.8, 0.04, 0.95], [0.2, 0.17, 0.75]];
    cord(curled.map((p, i) => L3(seat[i], p, k)));
  }
  return { G, H, pose, cord, tail, plug, body, tum, paws, eyes, ears };
}
// the cord's far points given in another group's space
const cordIn = (d, V, pts, rump = [-0.45, 0.2, -0.05]) => { V.parent ? V.parent.updateMatrixWorld(true) : V.updateMatrixWorld(true); const c = [rump, ...pts.map((q) => d.G.worldToLocal(V.localToWorld(new THREE.Vector3(...q))).toArray())]; d.cord(c); return c; };
// give every mesh under o its own material and return a function that fades them all towards a colour
const fader = (o, to, skip = new Set()) => { const L_ = []; const T = new THREE.Color(to); o.traverse((q) => { if (q.isMesh && !skip.has(q) && q.material !== rimMat) { own(q); L_.push([q.material, q.material.color.clone()]); } }); return (k) => L_.forEach(([mt, c]) => mt.color.copy(c).lerp(T, k)); };
// a drifting "z"
const zed = (p, c = '#cfe0ff') => { const z = free(grp(p)); rod(z, c, [-0.11, 0.11, 0], [0.11, 0.11, 0], 0.032); rod(z, c, [0.11, 0.11, 0], [-0.11, -0.11, 0], 0.032); rod(z, c, [-0.11, -0.11, 0], [0.11, -0.11, 0], 0.032); return z; };
const zzz = (zs, t, T, x, y, z0, on) => zs.forEach((z, i) => { const f = ((t * 4) / T + i / 3) % 1; z.position.set(x + 0.4 * f + 0.12 * i, y + 0.7 * f, z0); z.scale.setScalar(sin(Math.PI * f) * on * 1.1 + 1e-3); });
// a group turned to the camera: in it +x is screen right and +z is towards the viewer
const facing = (p, yaw = 0.55) => { const g = grp(p); g.rotation.y = yaw; return g; };
const envelope = (p) => { const E = free(grp(p)); bx(E, PALE, 0.52, 0.34, 0.05, 0, 0, 0); for (const z of [0.033, -0.033]) { rod(E, '#c0392b', [-0.25, 0.16, z], [0, -0.02, z], 0.02); rod(E, '#c0392b', [0.25, 0.16, z], [0, -0.02, z], 0.02); ball(E, '#c0392b', 0.06, 0, -0.01, z); } return E; };

// kernel-sched: only a pale wire outline, not breathing, its cord plugged into the mailbox. A letter lands, colour pours down the cord and
// fills it in; it reads, answers, and drains back to an outline.
function dmSched() {
  const G = new THREE.Group(), V = facing(G), wire = '#dbe7ff';
  add(V, new THREE.CylinderGeometry(1.75, 1.75, 0.05, 40), '#3c4566', -0.05, 0.025, 0.2);
  const M = grp(V, 1.38, 0, 0), box = '#d9486a'; rod(M, '#8d9ac0', [0, 0, 0], [0, 0.9, 0], 0.09);
  bx(M, box, 0.66, 0.06, 0.34, 0, 0.9, 0); bx(M, box, 0.66, 0.06, 0.34, 0, 1.42, 0); bx(M, box, 0.06, 0.58, 0.34, 0.32, 1.16, 0); for (const z of [-0.17, 0.17]) bx(M, box, 0.66, 0.58, 0.04, 0, 1.16, z);
  bx(V, '#1c2032', 0.2, 0.52, 0.52, 1.24, 0.5, 0.08);
  const flag = grp(M, 0.14, 1.22, 0.23); rod(flag, '#ffe36a', [0, 0, 0], [0, 0.52, 0], 0.035); bx(flag, '#ffe36a', 0.26, 0.18, 0.04, -0.13, 0.43, 0);
  const d = dormouse(), O = grp(V), F_ = grp(O); F_.add(d.G); d.G.rotation.y = -0.15;
  // the cord (with its plug) is drawn apart from the body, so it is there whole while the body is only an outline
  const c = dormouse(), C = grp(V, -0.4, 0.06, 0); C.add(c.G); c.G.rotation.y = -0.15; for (const q of c.G.children) if (q !== c.plug && !c.tail.includes(q)) q.visible = false;
  // the outline, drawn where the sleeper would be: one line round the curl, the ears, two shut eyes and a nose
  const W_ = grp(V, -0.4, 0.06, 0); free(W_);
  const line = (pts, r = 0.03) => tube(W_, wire, pts, r), arcOf = (cx, cy, rx, ry, a0, a1, z) => Array.from({ length: 11 }, (_, i) => { const a = L(a0, a1, i / 10); return [cx + rx * cos(a), cy + ry * sin(a), z]; });
  line(arcOf(-0.07, 0.43, 0.49, 0.42, 1.05, 4.6, 0.2)); line(arcOf(0.3, 0.4, 0.31, 0.3, -1.9, 2.25, 0.3));
  line(arcOf(0.17, 0.74, 0.12, 0.13, -0.3, 3.6, 0.3), 0.025); line(arcOf(0.46, 0.72, 0.11, 0.12, -0.4, 3.4, 0.3), 0.025);
  line(arcOf(0.24, 0.45, 0.09, 0.06, Math.PI, TAU, 0.45), 0.025); line(arcOf(0.48, 0.45, 0.07, 0.05, Math.PI, TAU, 0.45), 0.025); ball(W_, wire, 0.045, 0.57, 0.33, 0.45);
  line([[-0.13, 0.02, 0.2], [0.2, 0.08, 0.3], [0.22, 0.12, 0.3]], 0.025);
  const E = envelope(V), paper = grp(E, 0, 0.05, 0); bx(paper, '#ffffff', 0.4, 0.34, 0.02, 0, 0.02, 0); for (const y of [0.11, 0.04, -0.03]) bx(paper, '#59648c', 0.28, 0.025, 0.035, 0, y, 0);
  const gold = new THREE.Color(D.tail), pale = new THREE.Color(wire), T = 10, slot = [1.38, 1.14, 0];
  return { G, tick(u) {
    const t = u * T;
    const fill = S(3.55, 4.35, t) * (1 - S(7.7, 8.5, t)), inCord = S(2.75, 3.7, t), outCord = S(8.3, 9.2, t);
    const wake = S(4.35, 4.6, t) * (1 - S(7.3, 7.6, t)), sit = S(4.5, 5.05, t) * (1 - S(7.0, 7.55, t));
    const s = fill * (1 + 0.12 * wob(t, 4.35, 14, 5)) + 1e-3; O.position.set(-0.4, 0.06, 0);
    F_.scale.setScalar(s); F_.position.set(-0.45 * (1 - s), 0.25 * (1 - s), 0);
    W_.scale.setScalar(1 - S(0.75, 1, fill) + 1e-3);
    d.pose(1 - sit, { eye: [wake * blink(t, 6.9), wake * blink(t, 6.9)], sit, breathe: fill * 1.6 * sin(t * 4), ear: wake, earBack: 0.5 * wob(t, 4.4, 20, 4), nod: -0.22 * sit + 0.16 * (bump(t, 5.85, 6.2) + bump(t, 6.2, 6.55)) });
    cordIn(c, V, [[-1.55, 0.0, 1.15], [0.35, 0.3, 0.6], [0.76, 0.5, 0.1]], L3([-0.45, 0.2, -0.05], [-0.34, 0.24, 0], sit));
    d.tail.forEach((b) => (b.visible = false)); d.plug.visible = false;
    c.tail.forEach((b, i) => { const f = i / (c.tail.length - 1), front = 1.1 - inCord * 1.2 + outCord * 1.2, on = S(front - 0.06, front + 0.06, f); b.material.color.copy(pale).lerp(gold, on); b.scale.setScalar(0.62 + 0.38 * on + 2.8 * max(0, 1 - Math.abs(f - front) / 0.1) * (inCord * (1 - inCord) + outCord * (1 - outCord))); });
    flag.rotation.z = 1.55 * (1 - S(2.6, 2.85, t) * (1 - S(7.3, 7.6, t))) + 0.2 * wob(t, 2.85, 16, 4);
    // the letter: flies in from far off, into the box; out into its hands; back in; then the answer leaves
    const P = [[5.0, slot], [5.3, [0.8, 1.3, 0.35]], [5.65, [0.22, 0.68, 0.62]], [6.55, [0.22, 0.68, 0.62]], [6.9, [0.8, 1.3, 0.35]], [7.2, slot]];
    let pos = slot, es = 0;
    const inP = ((t + 1.0) % T) / 3.7; // 9.0 .. 2.7 of the next round
    if (inP < 1) { const k = S(0, 1, inP); pos = bez([[-2.0, 2.15, 0.2], [-0.6, 2.5, 0.3], [0.2, 1.1, 0.3], slot], k); es = S(0, 0.12, inP) * (1 - 0.6 * S(0.9, 1, inP)); }
    else if (t >= 5.0 && t < 7.2) { let i = 0; while (i < P.length - 2 && t > P[i + 1][0]) i++; pos = L3(P[i][1], P[i + 1][1], S(P[i][0], P[i + 1][0], t)); es = 0.4 + 0.6 * S(5.0, 5.3, t) * (1 - S(6.9, 7.2, t)); }
    else if (t >= 7.55 && t < 8.9) { const k = S(7.55, 8.9, t); pos = bez([slot, [0.4, 1.7, 0], [0.9, 2.3, 0], [2.0, 2.3, 0]], k); es = 0.4 + 0.6 * S(0, 0.3, k) - S(0.8, 1, k); }
    E.position.set(...pos); E.scale.setScalar(es + 1e-3); E.rotation.z = 0.25 * sin(t * 5) * (inP < 1 ? 1 : 0);
    const open = S(5.6, 5.9, t) * (1 - S(6.35, 6.6, t)); paper.position.set(0, 0.02 + 0.27 * open, -0.001); paper.scale.set(S(0, 0.3, open) * 0.95 + 1e-3, S(0, 0.6, open) + 1e-3, S(0, 0.3, open) + 1e-3);
  } };
}
// firmware: asleep on a row of memory sticks, its plug in them. In suspend everything is dark except the cord and the sticks.
// One eye opens, the lamp and the colour come full on; a huge yawn and stretch, and down into the very same hollow.
function dmFirmware() {
  const G = new THREE.Group(), V = facing(G), d = dormouse(), O = grp(V, -0.25, 0.53, 0); O.add(d.G); d.G.rotation.y = -0.15;
  const mat = add(V, new THREE.CylinderGeometry(1.3, 1.3, 0.04, 36), '#4a3a50', -0.1, 0.02, 0.2);
  const sticks = free(grp(V, -0.25, 0, 0.12)), chips = [];
  bx(sticks, '#2b3044', 2.24, 0.1, 0.2, 0, 0.19, 0);
  for (let i = 0; i < 5; i++) { const x = -0.92 + i * 0.46;
    bx(sticks, '#2f9a5f', 0.34, 0.24, 1.6, x, 0.36, 0); for (const z of [-0.62, 0.62]) bx(sticks, '#59648c', 0.4, 0.26, 0.14, x, 0.13, z);
    for (let k = 0; k < 4; k++) bx(sticks, '#e6c14a', 0.05, 0.13, 0.06, x - 0.12 + k * 0.08, 0.34, 0.81);
    for (const z of [0.36, 0.62]) chips.push(own(bx(sticks, '#16202a', 0.22, 0.06, 0.2, x, 0.5, z))); }
  bx(V, '#1c2032', 0.26, 0.44, 0.46, 0.93, 0.24, 1.15);
  const lamp = grp(V, 1.4, 0, 0.1); add(lamp, new THREE.CylinderGeometry(0.2, 0.25, 0.3, 14), '#59648c', 0, 0.15, 0); rod(lamp, '#8d9ac0', [0, 0.3, 0], [0, 0.95, 0], 0.07);
  const glow = own(ball(lamp, '#2f6b4a', 0.2, 0, 1.08, 0));
  const rays = grp(lamp, 0, 1.08, 0); for (let i = 0; i < 5; i++) { const a = (i / 4) * Math.PI; rod(free(rays), '#c9ffd9', [0.3 * cos(a), 0.3 * sin(a), 0], [0.47 * cos(a), 0.47 * sin(a), 0], 0.032); }
  const zs = [0, 1, 2].map(() => zed(V)), dim = new THREE.Color('#274a3a'), lit = new THREE.Color('#d8ffe4'), mid = new THREE.Color('#57b884'), T = 10;
  const dark = fader(d.G, '#10121e', new Set([...d.tail, ...d.plug.children])), darkMat = fader(mat, '#10121e');
  const gold = new THREE.Color(D.tail), hot = new THREE.Color('#fffbe0'), chip = new THREE.Color('#16202a'), live = new THREE.Color('#7dffb0');
  return { G, tick(u) {
    const t = u * T, br = sin((TAU * t * 4) / T), one = S(2.6, 3.0, t) * (1 - S(7.9, 8.3, t)), two = S(3.5, 3.9, t) * (1 - S(7.3, 7.7, t));
    const sit = S(3.6, 4.4, t) * (1 - S(6.6, 7.6, t)), raise = S(4.3, 5.0, t) * (1 - S(6.0, 6.6, t)), yawn = S(4.5, 5.1, t) * (1 - S(5.9, 6.4, t));
    const on = S(2.8, 3.2, t) * (1 - S(7.9, 8.5, t));
    d.pose(1 - S(3.3, 4.0, t) + S(7.1, 7.9, t), { eye: [one * (1 - yawn) * blink(t, 3.25), two * (1 - yawn)], sit, raise, yawn, breathe: (1 - one) * 2.2 * br, ear: one, earBack: 0.5 * yawn + 0.4 * wob(t, 2.6, 26, 5) });
    d.G.position.x = 0.025 * sin(t * 36) * bump(t, 5.0, 6.0); d.G.rotation.y = -0.15 - 1.3 * sit; d.G.scale.set(1 - 0.05 * raise, 1 + 0.1 * raise + 0.05 * wob(t, 7.9), 1 - 0.05 * raise);
    cordIn(d, V, [[-1.75, -0.1, 1.1], [-0.35, 0.22, 1.7], [0.42, 0.25, 1.3]], L3([-0.45, 0.2, -0.05], [-0.34, 0.24, 0], sit));
    dark(0.8 * (1 - on)); darkMat(0.6 * (1 - on));
    d.tail.forEach((b, i) => { const f = i / (d.tail.length - 1), q = max(0, sin(TAU * (f * 3 + t * 1.2))) ** 6 * (1 - on); b.material.color.copy(gold).lerp(hot, q); b.scale.setScalar(1 + 0.35 * q); });
    chips.forEach((o, i) => o.material.color.copy(chip).lerp(live, (1 - on) * (0.55 + 0.45 * sin(TAU * t * 1.2 - (i >> 1) * 1.3))));
    const pulse = S(-0.6, 1, br);
    glow.material.color.copy(dim).lerp(mid, pulse).lerp(lit, on); glow.scale.setScalar(1 + 0.22 * (1 - on) * pulse + 0.15 * on + 0.2 * wob(t, 3.0, 14, 4)); rays.scale.setScalar(on + 1e-3);
    zzz(zs, t, T, 0.25, 1.45, 0.4, 1 - S(2.2, 2.6, t) * (1 - S(8.3, 8.9, t)));
  } };
}
// kernel: its belly is a trunk. It packs its acorns, scarf, ears and even its eyes, snaps the clasp, pulls its plug and goes flat and dark
// under the snow; then plug in, up it comes, and each thing goes back exactly where it was.
function dmKernel() {
  const G = new THREE.Group(), V = facing(G), d = dormouse(); V.add(d.G);
  add(V, new THREE.CylinderGeometry(1.7, 1.7, 0.05, 40), '#3c4a58', 0, 0.025, 0.15);
  const snowPatch = add(V, new THREE.CylinderGeometry(1.62, 1.62, 0.03, 40), '#dfe8fa', 0, 0.055, 0.15);
  d.body.visible = d.tum.visible = false; d.paws.forEach(({ leg }) => (leg.visible = false));
  // the trunk, with the head on it
  const K = grp(V), brass = '#e6c14a', strap = '#6b3418';
  bx(K, D.fur, 1.02, 0.8, 0.5, 0, 0.52, 0); for (const x of [-0.53, 0.53]) bx(K, strap, 0.07, 0.84, 0.54, x, 0.52, 0);
  for (const x of [-0.53, 0.53]) for (const y of [0.13, 0.91]) ball(K, brass, 0.075, x, y, 0.26);
  bx(K, '#1c0d0a', 0.9, 0.68, 0.02, 0, 0.52, 0.255);
  const lid = grp(K, 0, 0.16, 0.32); bx(lid, D.belly, 0.94, 0.72, 0.07, 0, 0.36, 0); for (const x of [-0.27, 0.27]) bx(lid, strap, 0.08, 0.73, 0.02, x, 0.36, 0.045);
  const clasp = grp(lid, 0, 0.66, 0.07); bx(clasp, brass, 0.24, 0.17, 0.06, 0, 0, 0); ball(clasp, '#4a2a10', 0.045, 0, -0.01, 0.035, 1, 1.3, 0.5);
  K.add(d.H);
  const scarf = grp(V), sc = '#2fb8a8'; add(scarf, new THREE.TorusGeometry(0.25, 0.085, 8, 28), sc, 0, 0, 0).rotation.x = Math.PI / 2; rod(scarf, sc, [0.14, 0, 0.21], [0.24, -0.34, 0.34], 0.085); rod(scarf, PALE, [0.215, -0.26, 0.318], [0.228, -0.29, 0.327], 0.095); free(scarf);
  const acorn = () => { const a = free(grp(V)); ball(a, '#e6b25a', 0.17, 0, 0, 0, 1, 1.2, 1); ball(a, '#6b4a22', 0.19, 0, 0.13, 0, 1, 0.55, 1); rod(a, '#6b4a22', [0, 0.2, 0], [0.05, 0.34, 0], 0.035); return a; };
  const acorns = [acorn(), acorn()];
  const eyes = [-1, 1].map(() => { const e = free(grp(V)); ball(e, '#ffffff', 0.125, 0, 0, 0); ball(e, INK, 0.095, 0, 0, 0.055); ball(e, '#ffffff', 0.032, 0.035, 0.04, 0.14); return e; });
  const ears = [-1, 1].map(() => { const e = free(grp(V)); ball(e, D.fur, 0.135, 0, 0, 0, 1.05, 0.98, 0.55); ball(e, D.pink, 0.085, 0, -0.01, 0.05, 1, 0.95, 0.55); return e; });
  d.ears.forEach((e) => (e.visible = false)); d.eyes.forEach((e) => { e.open.visible = false; });
  // the wall socket its plug comes out of
  const post = grp(V, -1.48, 0, 0.2); bx(post, '#8d9ac0', 0.16, 0.82, 0.54, 0, 0.41, 0); bx(post, '#1c2032', 0.05, 0.46, 0.46, 0.1, 0.45, 0);
  const W2 = '#f4f8ff';
  const flakes = []; for (let i = 0; i < 11; i++) { const f = free(grp(V)); for (let j = 0; j < 3; j++) { const a = (j / 3) * Math.PI; rod(f, W2, [-0.11 * cos(a), -0.11 * sin(a), 0], [0.11 * cos(a), 0.11 * sin(a), 0], 0.022); } flakes.push(f); }
  const dark = fader(K, '#141a30'), T = 10, inside = [0, 0.48, 0.33];
  return { G, tick(u) {
    const t = u * T;
    const flat = S(5.05, 5.6, t) * (1 - S(6.75, 7.25, t));
    const open = S(0.9, 1.35, t) * (1 - S(4.15, 4.5, t)) + S(7.25, 7.6, t) * (1 - S(9.2, 9.55, t));
    lid.rotation.x = 1.62 * open + 0.07 * wob(t, 1.35, 18, 5) * (1 - S(3.9, 4.1, t)); clasp.scale.setScalar(1 + 0.6 * wob(t, 4.5, 20, 6) + 0.5 * bump(t, 0.7, 1.0));
    const breathe = 0.015 * sin((TAU * t * 5) / T) * (1 - flat);
    K.scale.set(1 + 0.2 * flat, (1 - 0.66 * flat) * (1 + breathe + 0.05 * wob(t, 4.45, 16, 5) + 0.09 * wob(t, 7.25, 14, 4)), 1 + 0.1 * flat);
    dark(0.78 * flat);
    d.pose(0, { sit: 1, eye: [0, 0] }); d.eyes.forEach((e) => { e.shut.scale.setScalar(1e-3); });
    d.H.position.set(0, 1.13 - 0.05 * S(3.7, 4.1, t) * (1 - S(7.6, 8.0, t)), 0.04); d.H.rotation.set(0, -Math.PI / 2 + 0.22 * sin((TAU * t) / T) * (1 - flat), 0.1 * (bump(t, 1.4, 2.2) + bump(t, 8.3, 9.1)) * -1);
    d.paws.forEach(({ p, f, s }) => { if (f > 0) p.position.set(s * 0.64 * (1 + 0.2 * flat), (0.5 + 0.12 * bump(t, 0.7, 1.3)) * (1 - 0.66 * flat), 0.12); else p.position.set(s * 0.3, 0.09, 0.34 - 0.16 * open); p.rotation.y = -Math.PI / 2; });
    d.paws.forEach(({ p, f }) => { if (f > 0) p.scale.setScalar(1.25); });
    // packing: 0 = in its place, 1 = in the trunk; hidden once the lid has shut on it
    const gone = 1 - S(4.15, 4.4, t) * (1 - S(7.35, 7.6, t));
    const pack = (a, b, c, e) => S(a, b, t) - S(c, e, t), fly = (o, from, k, to, h, sIn) => { o.position.set(...L3(from, to, k)); o.position.y += h * arc(k); o.scale.setScalar(L(1, sIn, k) * (k > 0.98 ? gone : 1) + 1e-3); o.rotation.z = k * 2.5 * (from[0] < 0 ? -1 : 1); };
    fly(acorns[0], [1.02, 0.24, 0.4], pack(1.4, 2.0, 8.6, 9.2), [0.24, 0.34, 0.45], 0.7, 0.85); fly(acorns[1], [-0.9, 0.24, 0.75], pack(1.75, 2.35, 8.3, 8.9), [-0.22, 0.34, 0.45], 0.7, 0.85);
    fly(scarf, [0, 0.95, 0.04], pack(2.35, 2.95, 7.95, 8.55), [0, 0.66, 0.44], 0.45, 0.7);
    ears.forEach((e, i) => { const s = i ? 1 : -1; fly(e, [s * 0.23, 1.42, 0.04], pack(2.95 + 0.15 * i, 3.45 + 0.15 * i, 7.75 + 0.1 * i, 8.25 + 0.1 * i), [s * 0.25, 0.68, 0.43], 0.4, 0.8); });
    eyes.forEach((e, i) => { const s = i ? 1 : -1, k = pack(3.55 + 0.2 * i, 4.05 + 0.2 * i, 7.6 + 0.05 * i, 8.0 + 0.1 * i); fly(e, [s * 0.14, 1.19, 0.27], k, [s * 0.12, 0.44, 0.45], 0.55, 0.9); e.rotation.z = 0; e.scale.y *= max(0.1, blink(t, 0.45, 9.75)); });
    cordIn(d, V, [[-0.7, 0.05, -0.2], [-0.35 - 0.3 * S(4.6, 5.0, t) * (1 - S(6.5, 6.9, t)), 0.45, 0.95], L3([-1.08, 0.45, 0.2], [-0.78, 0.2, 0.78], S(4.6, 5.0, t) * (1 - S(6.45, 6.85, t)))], [-0.4, 0.3, -0.28]);
    // the plug goes in prongs first
    d.plug.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0.4 * S(4.6, 5.0, t) * (1 - S(6.45, 6.85, t))).normalize());
    const snow = S(4.6, 5.9, t) * (1 - S(6.5, 7.3, t));
    snowPatch.scale.set(0.45 + 0.55 * S(0, 1, snow), 0.4 + 1.4 * snow, 0.45 + 0.55 * S(0, 1, snow)); snowPatch.visible = snow > 0.02;
    flakes.forEach((f, i) => { const p = ((t * 5) / T + i * 0.273) % 1, x = -1.55 + ((i * 0.755 + 0.13 * (i % 4)) % 1) * 3.1; f.position.set(x + 0.1 * sin(TAU * p + i), L(2.35, 0.12, p), -0.5 + (i % 3) * 0.2); f.rotation.z = p * 3 + i; f.scale.setScalar(S(0, 0.15, p) * (1 - S(0.88, 1, p)) * (0.45 + 0.55 * flat) + 1e-3); });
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
  bx(G, '#1c2032', 0.22, 0.4, 0.42, 0.2, 0.22, 0.98);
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
    const out = S(1.7, 2.3, t) * (1 - S(8.1, 8.7, t));
    cordIn(d, G, [L3([-1.75, 0.3, 0.9], [x - 1.0, y + 0.1, 0.7], out), L3([-1.25, 0.2, 1.25], [x - 0.2, y + 0.05, 1.15], out), L3([-0.26, 0.24, 1.02], [x + 0.7, y + 0.17, 0.72], out)]);
    if (out < 0.999) d.plug.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(1, 0, 0).applyAxisAngle(UP, -d.G.rotation.y).normalize());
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
// me-minix-user: a hand switches the lamp off and the room goes dark. The plug stays in the wall, the power never stops running down the
// cord, and one eye winds up out of the sleeper on a tube to look about.
function dmMinix() {
  const G = new THREE.Group(), V = facing(G), d = dormouse(), O = grp(V, -0.3, 0.05, 0); O.add(d.G); d.G.rotation.y = -0.4;
  const mat1 = own(add(V, new THREE.CylinderGeometry(0.85, 0.85, 0.035, 40), '#8a3a4c', -0.1, 0.018, 0.1)), mat2 = own(add(V, new THREE.CylinderGeometry(0.62, 0.62, 0.045, 40), '#d9605a', -0.1, 0.022, 0.1));
  add(V, new THREE.CylinderGeometry(0.28, 0.34, 0.08, 20), '#59648c', -1.45, 0.04, -0.2); rod(V, '#8d9ac0', [-1.45, 0.05, -0.2], [-1.45, 2.0, -0.2], 0.05); tube(V, '#8d9ac0', [[-1.45, 1.97, -0.2], [-1.3, 2.3, -0.2], [-0.8, 2.32, -0.2], [-0.55, 2.1, -0.2]], 0.05);
  const shade = own(add(V, new THREE.CylinderGeometry(0.17, 0.52, 0.42, 24, 1, true), '#ffd66a', -0.55, 1.93, -0.2)); const bulb = own(ball(V, '#fffbe0', 0.19, -0.55, 1.77, -0.2));
  const chain = grp(V, -0.08, 1.74, -0.1); const link1 = bone(chain, '#c8d4e6', 0.02), knob = ball(chain, '#e6c14a', 0.085, 0, -0.5, 0);
  const rays = []; for (let i = 0; i < 5; i++) { const a = Math.PI * (1.12 + i * 0.19), r = grp(V, -0.55, 1.73, -0.2); rays.push(r); rod(free(r), '#fff2b0', [0.34 * cos(a), 0.34 * sin(a), 0], [0.56 * cos(a), 0.56 * sin(a), 0], 0.028); }
  const wall = grp(V, 1.72, 0, 0.3), wm = own(bx(wall, '#6a5a8c', 0.6, 1.85, 0.12, 0, 0.93, 0)); bx(V, '#1c2032', 0.24, 0.58, 0.5, 1.52, 0.45, 0.6);
  const spark = new THREE.MeshBasicMaterial({ color: '#fff7b0' });
  const sparks = [0, 1, 2].map(() => { const g = free(grp(V)); ball(g, '#fffbe0', 0.12, 0, 0, 0).material = spark; return g; });
  // the periscope: three sliding sections and the eye on top
  const tubes = [0.13, 0.105, 0.085].map((r) => bone(V, '#c8d4e6', r)), collars = [0.17, 0.145].map((r) => ball(V, '#59648c', r, 0, 0, 0, 1, 0.6, 1));
  const peri = free(grp(V)); ball(peri, D.fur, 0.3, 0, 0, -0.1); const eye = grp(peri); ball(eye, '#ffffff', 0.31, 0, 0, 0.06); const pupil = grp(eye); ball(pupil, INK, 0.16, 0, 0, 0.32, 1, 1, 0.5); ball(pupil, '#ffffff', 0.05, 0.07, 0.07, 0.41);
  const arm = bone(V, '#3f6fd0', 0.085), hand = grp(V); ball(hand, PALE, 0.13, 0, 0, 0, 1.1, 1, 0.8); for (const y of [0.09, -0.09]) rod(hand, PALE, [-0.05, y, 0], [-0.22, y * 0.3, 0], 0.045); bx(hand, '#27479a', 0.1, 0.24, 0.2, 0.14, 0, 0);
  const cols = [[mat1, '#8a3a4c', '#2e2038'], [mat2, '#d9605a', '#4a2c48'], [shade, '#ffd66a', '#4a4668'], [bulb, '#fffbe0', '#2a2840'], [wm, '#6a5a8c', '#3a3452']].map(([o, a, b]) => [o, new THREE.Color(a), new THREE.Color(b)]);
  const zs = [0, 1, 2].map(() => zed(V)), v = new THREE.Vector3(), T = 10;
  return { G, tick(u) {
    const t = u * T, off = S(1.95, 2.15, t) * (1 - S(8.05, 8.25, t));
    cols.forEach(([o, a, b]) => o.material.color.copy(a).lerp(b, off)); rays.forEach((r) => r.scale.setScalar(1 - off + 1e-3));
    const pull = bump(t, 1.7, 2.3) + bump(t, 7.8, 8.4), ky = -0.5 - 0.22 * pull, sway = 0.1 * (wob(t, 2.3, 11, 1.8) + wob(t, 8.4, 11, 2));
    knob.position.set(sway, ky, 0); link(link1, [0, 0, 0], [sway, ky, 0]);
    const reach = S(0.7, 1.55, t) * (1 - S(2.45, 3.2, t)) + S(6.8, 7.65, t) * (1 - S(8.55, 9.3, t));
    const h = L3([1.77, 1.25, -0.02], [0.14 + sway, 1.74 + ky, -0.1], reach); hand.position.set(...h); link(arm, [1.82, 1.25, -0.02], [h[0] + 0.14, h[1], h[2]]);
    const up = S(3.0, 3.9, t) * (1 - S(7.0, 7.8, t)), gx = -S(4.1, 4.5, t) + 2 * S(5.2, 5.7, t) - S(6.5, 6.9, t);
    d.pose(1, { eye: [0, 0], breathe: sin((TAU * t * 3) / T), ear: up });
    d.eyes[1].shut.scale.setScalar(1 - S(0, 0.15, up) + 1e-3);
    const c = cordIn(d, V, [[-1.2, 0.0, 1.35], [0.35, 0.3, 1.25], [1.04, 0.42, 0.75]]);
    d.plug.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(1, 0, -0.1).normalize().applyAxisAngle(UP, -d.G.rotation.y));
    V.updateMatrixWorld(true);
    d.eyes[1].socket.getWorldPosition(v); V.worldToLocal(v); const base = [v.x - 0.02, v.y, v.z - 0.04];
    const top = [base[0] + 0.3 * up, base[1] + 1.05 * up + 0.04 * wob(t, 3.9, 14, 4), base[2] + 0.1 * up];
    tubes.forEach((o, i) => link(o, L3(base, top, i / 3), L3(base, top, (i + 1) / 3))); collars.forEach((o, i) => { o.position.set(...L3(base, top, (i + 1) / 3)); o.scale.setScalar(S(0.05, 0.4, up) + 1e-3); o.scale.y *= 0.6; });
    peri.position.set(...top); peri.scale.setScalar(S(0, 0.3, up) * (1 + 0.15 * wob(t, 3.9, 18, 5)) + 1e-3); peri.rotation.y = 0.55 + 0.7 * gx; eye.scale.y = max(0.1, blink(t, 5.0, 6.95)); pupil.position.y = 0.05 * bump(t, 5.9, 6.5);
    tubes.forEach((o) => (o.visible = up > 0.01));
    const cur = new THREE.CubicBezierCurve3(...c.map((q) => V.worldToLocal(d.G.localToWorld(new THREE.Vector3(...q)))));
    sparks.forEach((s, i) => { const f = 1 - (((t * 6) / T + i / 3) % 1); s.position.copy(cur.getPoint(f)); s.position.y += 0.04; s.scale.setScalar(S(0.02, 0.14, f) * (1 - S(0.82, 0.95, f)) * 1.1 + 1e-3); });
    zzz(zs, t, T, 0.35, 0.95, 0.3, 1 - S(0.3, 0.8, t) * (1 - S(9.3, 9.8, t)));
  } };
}
// ---- stowaway cricket: a box of matches, nothing else. The sticks stand up and joint into a singer, which strikes its own leg on the
// box, lights up and chirps, then lies back down in a row and the lid shuts.
function cricket() {
  const G = new THREE.Group(), V = grp(G), wood = '#f2d9a0', red = '#e0503a', LEN = 0.82;
  V.position.x = 0.35;
  const box = grp(V, -0.98, 0, 0); bx(box, '#d9b26a', 1.0, 0.06, 0.92, 0, 0.03, 0); for (const z of [-0.46, 0.46]) bx(box, '#c24a3a', 1.0, 0.26, 0.05, 0, 0.16, z); bx(box, '#d9b26a', 0.05, 0.26, 0.92, -0.5, 0.16, 0);
  bx(box, '#5a3424', 0.08, 0.3, 0.92, 0.5, 0.17, 0); for (let i = 0; i < 9; i++) ball(box, '#a9744a', 0.022, 0.545, 0.09 + 0.08 * (i % 3), -0.36 + i * 0.09);
  const lid = grp(box, -0.52, 0.36, 0); bx(lid, '#c24a3a', 1.1, 0.08, 1.0, 0.55, 0.03, 0); bx(lid, PALE, 0.6, 0.09, 0.56, 0.55, 0.035, 0);
  // where each match goes in the singer: its tail, its head (x forward)
  const at = [];
  for (const [y, z] of [[0.56, 0], [0.5, 0.1], [0.5, -0.1]]) at.push({ a: [-0.02, y - 0.02, z], b: [0.78, y + 0.06, z], part: 'body' });
  for (const s of [1, -1]) at.push({ a: [0.5, 0.64, s * 0.08], b: [1.14, 0.82, s * 0.25], part: 'eye', s });
  for (const s of [1, -1]) at.push({ a: [0.86, 0.82, s * 0.06], b: [1.2, 1.5, s * 0.3], part: 'feel', s });
  for (const s of [1, -1]) { at.push({ a: [0.3, 0.52, s * 0.18], b: [-0.2, 1.14, s * 0.34], part: 'thigh', s }); at.push({ a: [-0.2, 1.14, s * 0.34], b: [-0.36, 0.34, s * 0.34], part: 'shin', s }); }
  for (const s of [1, -1]) for (const x of [0.36, 0.66]) at.push({ a: [x, 0.56, s * 0.1], b: [x + 0.18, 0.06, s * 0.45], part: 'leg', s });
  const sticks = at.map((q, i) => {
    const g = free(grp(V)), stick = rod(g, wood, [0, -LEN / 2, 0], [0, LEN / 2, 0], 0.048), head = grp(g, 0, LEN / 2, 0), r = ball(head, red, 0.09, 0, 0, 0, 1, 1.35, 1);
    let pupil = null; if (q.part === 'eye') { pupil = grp(g, 0, LEN / 2, 0); ball(pupil, '#ffffff', 0.135, 0, 0, 0); ball(pupil, INK, 0.075, 0, 0, 0); }
    return { g, head, pupil, i, ...q };
  });
  const flame = free(grp(V)); ball(flame, '#ff8a2a', 0.26, 0, 0.12, 0, 0.9, 1.6, 0.9); ball(flame, '#ffe36a', 0.16, 0, 0.04, 0.14, 0.9, 1.4, 0.9);
  const notes = [0, 1, 2].map(() => { const n = free(grp(V)); ball(n, '#ffe58a', 0.12, 0, 0, 0, 1.3, 1, 1); rod(n, '#ffe58a', [0.12, 0, 0], [0.12, 0.42, 0], 0.038); rod(n, '#ffe58a', [0.12, 0.42, 0], [0.3, 0.28, 0], 0.038); return n; });
  const T = 9, va = new THREE.Vector3(), vb = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
  return { G, tick(u) {
    const t = u * T, open = S(0.35, 1.2, t) * (1 - S(8.0, 8.7, t));
    lid.rotation.z = 2.05 * open + 0.1 * wob(t, 1.2, 20, 5) + 0.05 * max(0, wob(t, 8.7, 24, 6));
    const whole = S(2.9, 3.2, t) * (1 - S(6.4, 6.6, t)), sing = S(3.7, 3.9, t) * (1 - S(5.9, 6.1, t));
    const strokes = [3.75, 4.45, 5.15], scrape = strokes.reduce((o, a) => o + bump(t, a, a + 0.55), 0), lit = strokes.reduce((o, a) => o + bump(t, a + 0.2, a + 0.75), 0);
    const hop = 0.03 * sin((TAU * t * 6) / T) * whole + 0.05 * scrape, turn = 0.14 * (bump(t, 3.1, 3.55) - bump(t, 3.45, 3.9));
    sticks.forEach((m_) => {
      const { g, i, part, s } = m_;
      const k = S(1.45 + i * 0.075, 2.15 + i * 0.075, t) - S(6.5 + (14 - i) * 0.05, 7.3 + (14 - i) * 0.05, t);
      let a = [...m_.a], b = [...m_.b];
      if (part !== 'leg' && part !== 'shin') { a[1] += hop; b[1] += hop; } else if (part === 'leg') a[1] += hop;
      if (part === 'feel') { b[0] += 0.14 * sin((TAU * t * 5) / T + s) * whole; b[1] += 0.1 * sin((TAU * t * 7) / T + s * 2); b[2] += turn * s; }
      if (part === 'eye') { b[2] += turn; b[1] += 0.05 * sin((TAU * t * 3) / T) * whole; }
      if (s === 1 && part === 'thigh') { b[1] -= 0.16 * scrape; a[1] += 0; }
      if (s === 1 && part === 'shin') { a[1] += hop - 0.16 * scrape; b[0] += 0.02 * scrape; b[1] += 0.26 * scrape; b[2] += 0.08; }
      if (part === 'thigh') { b[1] += s === 1 ? 0 : hop; }
      // lying: side by side in the box, heads staggered
      const la = [-0.98 - LEN / 2 + (i % 2) * 0.07, 0.12 + (i % 3) * 0.012, -0.39 + i * 0.056], lb = [la[0] + LEN, la[1], la[2]];
      va.set(...lb).sub(_a.set(...la)).normalize(); qa.setFromUnitVectors(UP, va);
      vb.set(...b).sub(_a.set(...a)); const len = vb.length(); qb.setFromUnitVectors(UP, vb.normalize());
      g.position.set(...L3([(la[0] + lb[0]) / 2, la[1], la[2]], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], k)); g.position.y += 0.75 * arc(min(1, max(0, k)));
      g.quaternion.slerpQuaternions(qa, qb, k); g.scale.y = L(1, len / LEN, k);
      m_.head.scale.set(1, 1 / g.scale.y, 1);
      if (m_.pupil) { const e = S(0.75, 1, k); m_.pupil.scale.set(e + 1e-3, (e * max(0.1, blink(t, 3.35, 6.2))) / g.scale.y + 1e-3, e + 1e-3); m_.pupil.quaternion.copy(g.quaternion).invert(); m_.pupil.position.y = LEN / 2; m_.pupil.children[1].position.set(0.055, 0.015 - 0.045 * sing, 0.105); }
    });
    flame.position.set(-0.4, 0.3 + 0.2 * scrape, 0.62); flame.scale.setScalar(lit * whole * (1 + 0.15 * sin(t * 30)) * 1.15 + 1e-3);
    notes.forEach((n, i) => { const p = hopP(t, 3.95 + i * 0.7, 5.25 + i * 0.7); n.position.set(0.2 + 0.35 * i + 0.12 * sin(p * 9), 1.4 + 0.75 * p, 0.2); n.scale.setScalar(sin(Math.PI * p) * 1.1 + 1e-3); });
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

// ---- undocumented coelacanth: keys grow out of its back. A searchlight presses them one at a time, each pops up again; the last,
// with nothing written on it, stays down, a hatch drops open in its side on a working gear, and the fish stares at itself
function coelacanth() {
  const G = new THREE.Group(), F = grp(G);
  const lit = [], mat = (o) => { own(o); lit.push([o, o.material.color.clone()]); return o; };
  const blue = '#3f6fd0', deep = '#27479a', fin = '#5f95e8';
  const Y = 0.8, b = (p, c, ...a) => mat(ball(p, c, ...a));
  const RX = 0.9, RY = 0.56, RZ = 0.36;
  b(F, blue, 0.42, 0.05, Y, 0, RX / 0.42, RY / 0.42, RZ / 0.42); b(F, blue, 0.34, 0.66, Y, 0, 1.2, 1.15, 0.85); b(F, deep, 0.2, -0.78, Y, 0, 1.8, 0.9, 0.6);
  // the keys: tall caps on stems along the spine, the head end first; the fifth is blank
  const XS = [0.52, 0.21, -0.1, -0.41, -0.72], UPY = [1.62, 1.66, 1.66, 1.62, 1.54];
  const keys = XS.map((x, i) => {
    const g = grp(F, x, UPY[i], 0); mat(rod(g, '#8fa6d8', [0, -0.46, 0], [0, -0.1, 0], 0.05)); const cap = own(bx(g, '#eef4ff', 0.26, 0.27, 0.22, 0, 0, 0));
    const ink = (w, h, px, py, r = 0) => { const o = bx(g, INK, w, h, 0.03, px, py, 0.115); o.rotation.z = r; };
    if (i === 0) { ink(0.17, 0.05, 0, 0); ink(0.05, 0.17, 0, 0); }
    if (i === 1) { ink(0.17, 0.045, 0, 0.045); ink(0.17, 0.045, 0, -0.045); }
    if (i === 2) add(g, new THREE.TorusGeometry(0.065, 0.025, 8, 20), INK, 0, 0, 0.115);
    if (i === 3) { ink(0.19, 0.05, 0, 0, 0.8); ink(0.19, 0.05, 0, 0, -0.8); }
    return { g, cap, x, y: UPY[i] };
  });
  // the hatch in its side: a dark hole, a gear, and a door hinged along the bottom
  const hz = 0.37;
  const hole = bx(F, '#05040c', 0.56, 0.48, 0.03, -0.14, Y - 0.1, hz - 0.035); mat(add(F, new THREE.TorusGeometry(0.34, 0.03, 8, 4), '#8fa6d8', -0.14, Y - 0.1, hz - 0.01)).rotation.z = Math.PI / 4;
  const gear = grp(F, -0.14, Y - 0.1, hz); add(gear, new THREE.CylinderGeometry(0.15, 0.15, 0.05, 18), '#ffd83a', 0, 0, 0).rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; bx(gear, '#ffd83a', 0.08, 0.08, 0.05, 0.165 * cos(a), 0.165 * sin(a), 0).rotation.z = a; } ball(gear, INK, 0.05, 0, 0, 0.03);
  const door = grp(F, -0.14, Y - 0.36, hz + 0.035); mat(bx(door, deep, 0.6, 0.52, 0.035, 0, 0.26, 0)); mat(ball(door, fin, 0.045, 0, 0.42, 0.03));
  // the searchlight: hung from above, turned to the key it is trying, with a solid cone of light down to it
  const PIV = [-0.1, 2.62, 0];
  mat(rod(G, '#8a8fb4', [PIV[0], 3.0, 0], [PIV[0], 2.66, 0], 0.035));
  const lamp = grp(G, ...PIV); add(lamp, new THREE.CylinderGeometry(0.22, 0.1, 0.28, 18), '#e0569c', 0, 0.04, 0); ball(lamp, '#e0569c', 0.11, 0, 0.19, 0);
  lamp.children[0].rotation.x = Math.PI;
  const bulb = own(ball(lamp, '#fff6a8', 0.17, 0, -0.1, 0, 1, 0.45, 1));
  const cone = free(add(G, new THREE.CylinderGeometry(0.09, 0.15, 1, 18, 1, true), '#fff2a0'));
  const jaw = grp(F, 0.82, Y - 0.14, 0); mat(ball(jaw, deep, 0.17, 0.13, -0.02, 0, 1.5, 0.55, 1.1)); tube(F, INK, [[1.16, Y - 0.08, 0.05], [1.05, Y - 0.14, 0.24], [0.84, Y - 0.15, 0.33]], 0.024);
  const eyes = [-1, 1].map((s) => { const e = grp(F, 0.86, Y + 0.12, s * 0.27); ball(e, '#ffe36a', 0.16, 0, 0, 0, 1, 1, 0.6); const p = grp(e, 0, 0, s * 0.085); ball(p, INK, 0.075, 0, 0, 0, 1, 1, 0.5); ball(p, '#ffffff', 0.028, 0.035, 0.035, s * 0.035); return { e, p }; });
  const lobe = (x, y, z, dir, s) => { const g = grp(F, x, y, z); mat(rod(g, deep, [0, 0, 0], [dir[0], dir[1], s * 0.14], 0.09, 0.065)); const p = grp(g, dir[0], dir[1], s * 0.14); const q = b(p, fin, 0.17, dir[0] * 0.55, dir[1] * 0.55, 0, 1.4, 0.7, 0.25); q.rotation.z = Math.atan2(dir[1], dir[0]); return { g, p }; };
  const fins = [lobe(0.44, Y - 0.36, 0.22, [0.05, -0.27], 1), lobe(0.44, Y - 0.36, -0.22, [0.05, -0.27], -1), lobe(-0.56, Y - 0.28, 0.14, [-0.17, -0.22], 1), lobe(-0.56, Y - 0.28, -0.14, [-0.17, -0.22], -1)];
  const tail = grp(F, -1.06, Y, 0); mat(rod(tail, deep, [0.06, 0, 0], [-0.4, 0, 0], 0.11, 0.055)); const fan = grp(tail, -0.14, 0, 0); b(fan, fin, 0.22, 0, 0.16, 0, 1.3, 0.95, 0.2); b(fan, fin, 0.22, 0, -0.16, 0, 1.3, 0.95, 0.2); b(tail, fin, 0.11, -0.46, 0, 0, 1.3, 1, 0.3);
  const bang = free(grp(G, 1.55, 2.0, 0.3)); rod(bang, '#ff4a5e', [0.02, 0.12, 0], [0.1, 0.5, 0], 0.05, 0.085); ball(bang, '#ff4a5e', 0.075, 0, -0.05, 0);
  const dim = new THREE.Color('#2d2c48'), v = new THREE.Vector3(), T = 10;
  G.rotation.y = 0.55;
  return { G, tick(u) {
    const t = u * T, w = (TAU * t) / T;
    const PRESS = [1.3, 2.05, 2.8, 3.55, 4.55];
    const on = S(0.4, 0.8, t) * (1 - S(8.3, 8.7, t));
    const found = S(4.55, 4.75, t) * (1 - S(8.2, 8.55, t)), opened = S(5.1, 5.6, t) * (1 - S(8.0, 8.5, t)), stare = S(5.5, 5.9, t) * (1 - S(7.9, 8.3, t));
    F.position.set(0.02 * sin(w), 0.035 * sin(w * 2) * (1 - stare), 0); F.rotation.z = 0.025 * cos(w * 2) * (1 - stare) - 0.05 * stare + 0.05 * wob(t, 5.1, 12, 3); F.rotation.y = -0.28 * stare;
    keys.forEach((q, i) => {
      const down = i < 4 ? bump(t, PRESS[i] - 0.22, PRESS[i] + 0.3) : found;
      q.g.position.y = q.y - 0.24 * down + (i < 4 ? 0.04 * wob(t, PRESS[i] + 0.3, 24, 7) : 0);
      const hot = i < 4 ? bump(t, PRESS[i] - 0.3, PRESS[i] + 0.36) : found;
      q.cap.material.color.set('#eef4ff').lerp(new THREE.Color(i < 4 ? '#ffe34a' : '#ff9a2e'), hot);
    });
    door.rotation.x = 2.25 * opened + 0.1 * wob(t, 5.6, 14, 4); gear.rotation.z = t * TAU / 2.5; gear.scale.setScalar(1 + 0.22 * opened);
    // the lamp swings from key to key, arriving as each is pressed
    let x = XS[0]; for (let i = 1; i < 5; i++) x = L(x, XS[i], S(PRESS[i] - 0.55, PRESS[i] - 0.18, t)); x = L(x, XS[0], S(8.8, 9.8, t));
    G.updateMatrixWorld(true);
    const i = PRESS.findIndex((p) => t < p + 0.4), n = i < 0 ? 4 : i; keys[n].g.getWorldPosition(v); G.worldToLocal(v);
    const gx = x + F.position.x, ty = v.y + 0.13;
    _a.set(gx - PIV[0], ty - PIV[1], 0).normalize(); lamp.quaternion.setFromUnitVectors(UP, _a.clone().negate());
    const from = [PIV[0] + _a.x * 0.12, PIV[1] + _a.y * 0.12, 0], to = [gx, ty, 0]; link(cone, from, to); cone.scale.x = cone.scale.z = max(0.001, on); cone.visible = on > 0.02;
    bulb.material.color.set('#4a4660').lerp(new THREE.Color('#fff6a8'), on);
    const beat = w * 9 * 1, calm = 1 - stare;
    fins.forEach(({ g, p }, k) => { const ph = k === 0 || k === 3 ? 0 : Math.PI; g.rotation.z = 0.4 * sin(beat + ph) * calm + (k < 2 ? 0.7 : -0.5) * stare; g.rotation.x = (k % 2 ? -1 : 1) * -0.5 * stare; p.rotation.z = 0.35 * sin(beat + ph - 0.9) * calm; });
    tail.rotation.y = 0.4 * sin(beat) * calm; tail.rotation.z = 0.25 * stare; fan.rotation.y = 0.35 * sin(beat - 0.9) * calm; jaw.rotation.z = -0.55 * stare;
    eyes.forEach(({ e, p }) => { const k = 1 + 0.45 * stare + 0.15 * wob(t, 5.5, 18, 4); e.scale.set(k, k * max(0.08, blink(t, 0.9, 8.9) * blink(t, 3.2)), 1); p.position.x = -0.065 * stare; p.position.y = -0.055 * stare; p.scale.setScalar(1 - 0.3 * stare); });
    bang.scale.setScalar(max(0.001, stare * (1 + 0.3 * wob(t, 5.5, 14, 3)))); bang.visible = stare > 0.02;
    for (const [o, c] of lit) o.material.color.copy(dim).lerp(c, 0.55 + 0.45 * on);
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
  const upper = grp(H, 0.16, 0.0, 0); rod(upper, bill, [0, 0.03, 0], [1.82, 0.02, 0], 0.085, 0.05); ball(upper, '#d8462c', 0.07, 1.83, -0.005, 0, 1.1, 1, 1);
  // the lower bill: a rigid tray with eight wells on a hinge at the mouth
  const lower = grp(H, 0.12, -0.08, 0), W0 = 0.12, SP = 0.215;
  rod(lower, bill, [0, 0, 0], [W0, -0.04, 0], 0.08, 0.08);
  bx(lower, '#7a2e18', 8 * SP + 0.05, 0.05, 0.34, W0 + 4 * SP, -0.085, 0);
  for (const s of [-1, 1]) bx(lower, bill, 8 * SP + 0.05, 0.12, 0.045, W0 + 4 * SP, -0.035, s * 0.165);
  for (let i = 0; i <= 8; i++) bx(lower, pouch, 0.05, 0.2, 0.39, W0 + i * SP, 0.005, 0);
  const bag = grp(H, 0.2, -0.12, 0); add(bag, new THREE.SphereGeometry(0.2, 20, 10, 0, TAU, Math.PI / 2, Math.PI / 2), pouch, 0, 0, 0).scale.set(1.2, 1.3, 0.7);
  const feet = [-1, 1].map((s) => { const f = grp(B, -0.2, 0.05, s * 0.45); ball(f, foot, 0.11, 0, 0, 0, 1.5, 0.3, 1); return f; });
  // the row of eight; the fifth is the one it wants
  const fish = Array.from({ length: 8 }, (_, i) => { const gold = i === 4, g = free(grp(G)), c = gold ? '#ffd83a' : '#9fd8e8', body = ball(g, c, 0.085, 0, 0, 0, 1.35, 1, 0.7), tl = grp(g, -0.11, 0, 0); ball(tl, gold ? '#f0a020' : '#5fb0cc', 0.06, -0.035, 0, 0, 1, 1.35, 0.3); for (const s of [-1, 1]) ball(g, INK, 0.022, 0.06, 0.02, s * 0.055); return { g, tl, i, gold, x: -0.02 + i * 0.215 }; });
  // a glint over the one it wants, and a "!" when it gets them all
  const glint = free(grp(G)); for (const [dx, dy, r] of [[0.2, 0, 0.032], [0, 0.2, 0.032], [0.09, 0.09, 0.018], [-0.09, 0.09, 0.018]]) rod(glint, '#fff6a8', [-dx, -dy, 0], [dx, dy, 0], r);
  const bang = free(grp(G)); rod(bang, '#ffe36a', [0, 0.14, 0], [0, 0.46, 0], 0.055, 0.1); ball(bang, '#ffe36a', 0.09, 0, -0.02, 0);
  const v = new THREE.Vector3(), T = 9, SP_ = 0.215;
  // head keys: [time, x, y, pitch, upper jaw, tray angle (against the head), pouch]
  const K = [[0, 0.3, 1.3, -0.05, 0.22, 0, 1], [0.5, 0.3, 1.3, -0.05, 0.22, 0, 1], [1.2, 0.46, 1.0, -0.4, 0.08, 0.1, 1], [2.1, 0.47, 0.98, -0.42, 0.08, 0.1, 1], [2.7, 0.3, 1.25, 0.05, 0.75, -0.05, 1], [3.5, 0.54, 0.19, 0, 0.6, 0, 1], [3.95, 0.54, 0.19, 0, 0.6, 0, 1], [4.7, 0.2, 1.05, 0, 0.62, 0, 1], [6.3, 0.2, 1.08, 0, 0.62, 0, 1], [7.0, 0.14, 1.15, 0.48, 0.45, 0, 1.5], [7.65, 0.18, 1.2, 0.46, 0.1, 0, 1.6], [8.6, 0.3, 1.3, -0.05, 0.22, 0, 1], [9, 0.3, 1.3, -0.05, 0.22, 0, 1]];
  const key = (t, j) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; return L(K[i][j], K[i + 1][j], S(K[i][0], K[i + 1][0], t)); };
  return { G, tick(u) {
    const t = u * T, bob = 0.022 * sin((TAU * t * 4) / T), dip = bump(t, 3.3, 4.3);
    B.position.set(-0.85, bob - 0.04 * dip, 0); B.rotation.z = 0.025 * sin((TAU * t * 4) / T - 0.8) - 0.04 * dip;
    const hx = key(t, 1), hy = key(t, 2) + bob * 0.5 * (1 - dip), pit = key(t, 3);
    H.position.set(hx, hy, 0); H.rotation.z = pit; upper.rotation.z = key(t, 4) + 0.04 * wob(t, 4.7, 18, 4); lower.rotation.z = key(t, 5) - B.rotation.z * dip + 0.015 * wob(t, 4.7, 16, 4);
    bag.scale.setScalar(key(t, 6));
    const s0 = [0.33, 0.55, 0], s1 = [L(0.75, 0.0, S(0, 1, 1 - (hy - 0.3))), L(0.7, 0.45, 1 - (hy - 0.3)) + 0.25, 0], s2 = [hx - 0.13 * cos(pit), hy - 0.13 * sin(pit) - 0.02, 0];
    neck.forEach((n, i) => { const f = i / 10, g = 1 - f; n.position.set(g * g * s0[0] + 2 * g * f * s1[0] + f * f * s2[0], g * g * s0[1] + 2 * g * f * s1[1] + f * f * s2[1], 0); });
    const gulp = hopP(t, 7.2, 8.2), gi = (1 - gulp) * 10, i0 = Math.min(9, Math.max(0, Math.floor(gi))); lump.position.lerpVectors(neck[i0].position, neck[i0 + 1].position, gi - i0); lump.scale.setScalar(sin(Math.PI * gulp) * 1.15 + 1e-3);
    wings.forEach(({ w, s }) => { w.rotation.x = s * (-0.45 * (bump(t, 4.9, 5.7) + bump(t, 5.6, 6.4)) - 0.25 * bump(t, 2.3, 2.9) - 0.3 * wob(t, 7.9, 12, 3)); w.rotation.z = -0.1 * bump(t, 3.3, 4.4); });
    tailF.rotation.z = 0.5 * wob(t, 8.0, 20, 3) + 0.06 * sin((TAU * t * 6) / T); feet.forEach((f, i) => { f.position.x = -0.2 + 0.09 * sin((TAU * t * 4) / T + i * Math.PI); });
    const stare = S(4.85, 5.05, t) * (1 - S(6.2, 6.5, t));
    eyes.forEach((e) => { e.scale.set(1 + 0.6 * stare, max(0.08, blink(t, 1.75, 8.5)) * (1 + 0.6 * stare), 1 + 0.6 * stare); });
    const gl = bump(t, 1.0, 1.7) + bump(t, 1.75, 2.45); glint.position.set(-0.02 + 4 * 0.215, 0.36, 0.2); glint.scale.setScalar(gl * 1.1 + 1e-3); glint.rotation.z = 0.3 * sin(t * 4);
    const bk = S(4.95, 5.15, t) * (1 - S(6.0, 6.3, t)); bang.position.set(-0.75, 1.95 + 0.06 * wob(t, 5.15), 0); bang.scale.setScalar(bk * (1 + 0.25 * wob(t, 5.15)) + 1e-3);
    G.updateMatrixWorld(true);
    fish.forEach((f) => {
      const { i, g, gold } = f, row = [f.x, 0.075 + 0.022 * sin((TAU * t * 6) / T + i), 0];
      const take = S(3.45, 3.75, t), gone = S(6.75 + (7 - i) * 0.0 + i * 0.05, 7.35 + i * 0.05, t);
      const pop = gold ? S(4.75, 5.1, t) * (1 - S(6.2, 6.6, t)) : 0;
      v.set(0.12 + SP_ * (i + 0.5), 0.03 + 0.34 * pop + 0.04 * wob(t, 5.1, 14, 4) * (gold ? 1 : 0), 0); lower.localToWorld(v);
      const q0 = L3(row, [v.x, v.y, v.z], take);
      v.set(0.05, -0.03, 0); H.localToWorld(v);
      const q = L3(q0, [v.x, v.y, v.z], gone);
      const rise = S(8.0 + i * 0.05, 8.55 + i * 0.05, t);
      if (t > 7.95) g.position.set(row[0], L(0.0, row[1], rise), 0); else g.position.set(...q);
      g.scale.setScalar((t > 7.95 ? rise + 1e-3 : 1 - S(0.6, 1, gone) + 1e-3) * (gold ? 1.3 + 0.4 * pop : 1)); g.rotation.set(0, 0, (t < 7.95 ? (take * (1 - gone)) * (gold ? pop * 1.2 : 0) : 0)); f.tl.rotation.y = 0.45 * sin((TAU * t * 16) / T + i);
    });
  } };
}

sketch('dormouse-kernel-sched', dmSched, 1.78, 0.9, 0, 10);
sketch('dormouse-firmware', dmFirmware, 1.6, 0.8, 0, 10);
sketch('dormouse-kernel', dmKernel, 1.62, 0.98, 0, 10);
sketch('dormouse-ring-1', dmRing, 2.08, 1.52, 0, 10);
sketch('dormouse-me-minix-user', dmMinix, 1.7, 1.1, 0, 10);
sketch('cricket-me-minix-user', cricket, 1.7, 0.82, 0, 9);
sketch('monkeys-me-minix-kern', monkeys, 1.95, 1.3, 0, 10);
sketch('coelacanth-microcode', coelacanth, 1.75, 1.4, 0, 10);
sketch('pelican-uarch', pelican, 1.95, 1.08, 0, 9);
