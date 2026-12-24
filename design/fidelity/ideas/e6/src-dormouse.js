// the dormouse's own body (from d4/src-dormouse.js), with a power cord for a tail; the hibernation story is new.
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
const D = { fur: '#e08a3c', dark: '#4a2014', belly: '#ffe6bd', pink: '#f08ca0', tail: '#a9521f', white: '#fff8ea' };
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
  const tail = []; for (let i = 0; i < 44; i++) tail.push(ball(G, '#ffc93e', 0.066, 0, 0, 0));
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
  }
  return { G, H, pose, tail };
}
// a drifting "z"
const zed = (p, c = '#cfe0ff') => { const z = free(grp(p)); rod(z, c, [-0.11, 0.11, 0], [0.11, 0.11, 0], 0.032); rod(z, c, [0.11, 0.11, 0], [-0.11, -0.11, 0], 0.032); rod(z, c, [-0.11, -0.11, 0], [0.11, -0.11, 0], 0.032); return z; };
const zzz = (zs, t, T, x, y, z0, on) => zs.forEach((z, i) => { const f = ((t * 4) / T + i / 3) % 1; z.position.set(x + 0.4 * f + 0.12 * i, y + 0.7 * f, z0); z.scale.setScalar(sin(Math.PI * f) * on * 1.1 + 1e-3); });
// a group turned to the camera: in it +x is screen right and +z is towards the viewer
const facing = (p, yaw = 0.55) => { const g = grp(p); g.rotation.y = yaw; return g; };

// hibernation: the cord comes out of the socket, the lamp goes dark, the snow lies still over it; plugged in again, everything is where it was
function dmKernel() {
  const G = new THREE.Group(), V = facing(G), d = dormouse(), O = grp(V, -0.42, 0.05, 0); O.add(d.G); d.G.rotation.y = -0.15;
  add(V, new THREE.CylinderGeometry(1.32, 1.32, 0.05, 40), '#3c4a58', -0.42, 0.025, 0.05);
  const acorn = (x, z, r) => { const a = grp(V, x, 0.25, z); a.rotation.z = r; ball(a, '#e6b25a', 0.17, 0, 0, 0, 1, 1.2, 1); ball(a, '#6b4a22', 0.19, 0, 0.13, 0, 1, 0.55, 1); rod(a, '#6b4a22', [0, 0.2, 0], [0.05, 0.34, 0], 0.035); };
  acorn(-1.38, 0.1, 0.2); acorn(-1.12, 0.52, -0.2); acorn(0.5, -0.32, -0.15);
  const mound = grp(V, -0.42, 0.04, 0.08), W2 = '#f4f8ff'; add(mound, new THREE.SphereGeometry(1, 28, 12, 0, TAU, 0, Math.PI / 2), W2, 0, 0, 0).scale.set(1.26, 1.12, 1.16);
  const flakes = []; for (let i = 0; i < 7; i++) { const f = free(grp(V)); for (let j = 0; j < 3; j++) { const a = (j / 3) * Math.PI; rod(f, W2, [-0.12 * cos(a), -0.12 * sin(a), 0], [0.12 * cos(a), 0.12 * sin(a), 0], 0.026); } flakes.push(f); }
  // the socket: a stout post with a dark face on the side of the nest, and a lamp on top
  const P = grp(V, 1.62, 0, 0.3); bx(P, '#7f8aa8', 0.34, 0.8, 0.46, 0, 0.4, 0); bx(P, '#5a6484', 0.44, 0.08, 0.56, 0, 0.04, 0); bx(P, '#262a3a', 0.05, 0.36, 0.36, -0.17, 0.5, 0);
  const lamp = own(ball(P, '#59ff8a', 0.12, 0, 0.87, 0)), LIT = new THREE.Color('#62ff92'), OUT = new THREE.Color('#33404a');
  const plug = free(grp(V)); rod(plug, '#fff3d6', [-0.2, 0, 0], [0.06, 0, 0], 0.09, 0.15); rod(plug, '#fff3d6', [0.06, 0, 0], [0.12, 0, 0], 0.15); for (const z of [-0.065, 0.065]) bx(plug, '#c9d0e0', 0.16, 0.05, 0.04, 0.2, 0, z);
  const zs = [0, 1, 2].map(() => zed(V)), T = 10, IN = [1.32, 0.5, 0.3], OUTP = [0.96, 0.5, 0.36], LIE = [0.98, 0.13, 0.82];
  return { G, tick(u) {
    const t = u * T, deep = S(2.6, 4.4, t) * (1 - S(6.9, 8.1, t)), snowing = S(1.9, 2.3, t) * (1 - S(4.6, 5.9, t));
    mound.visible = deep > 0.01; mound.scale.set(S(0, 0.3, deep) * L(0.8, 1, deep) + 1e-3, deep + 1e-3, S(0, 0.3, deep) * L(0.8, 1, deep) + 1e-3);
    flakes.forEach((f, i) => { const p = ((t * 6) / T + i * 0.381) % 1, x = -1.45 + ((i * 0.755 + 0.13 * (i % 4)) % 1) * 2.0; f.position.set(x + 0.1 * sin(TAU * p + i), L(2.35, 0.12 + deep * max(0.1, 1.1 * (1 - ((x + 0.42) / 1.26) ** 2)), p), -0.2 + (i % 3) * 0.5); f.rotation.z = p * 3 + i; f.scale.setScalar(S(0, 0.15, p) * (1 - S(0.88, 1, p)) * snowing + 1e-3); });
    // the plug: pulled, dropped, and pushed home again
    const pull = S(0.75, 1.1, t), fall = S(1.1, 1.5, t), rise = S(5.95, 6.4, t), push = S(6.4, 6.65, t), on = 1 - S(0.85, 0.95, t) + S(6.55, 6.65, t);
    let p = L3(L3(IN, OUTP, pull), LIE, fall); p = L3(L3(p, OUTP, rise), IN, push); p[1] += 0.12 * bump(t, 1.45, 1.75) + 0.15 * sin(Math.PI * rise);
    const lie = fall * (1 - rise); plug.position.set(...p); plug.rotation.set(0, -0.35 * lie, 0.12 * bump(t, 1.4, 1.8) - 0.0 * lie, 'YXZ');
    lamp.material.color.copy(OUT).lerp(LIT, on); lamp.scale.setScalar(1 + 0.12 * on + 0.5 * bump(t, 6.5, 7.0));
    // the cord: out of its back, low round the front of the nest, up to the plug
    G.updateMatrixWorld(true);
    const e = [p[0] - 0.2, p[1], p[2] + 0.07 * lie], A = [[-0.88, 0.25, -0.02], [-1.5, 0.04, 1.0], [0.3, 0.02, 1.35], [e[0] - 0.42, e[1] - 0.12 * (1 - lie), e[2] + 0.1], e];
    const at = (f) => { let q = A; while (q.length > 1) q = q.slice(1).map((b, i) => L3(q[i], b, f)); return q[0]; };
    const v = new THREE.Vector3(), inv = d.G.matrixWorld.clone().invert();
    d.tail.forEach((b, i) => { v.set(...at(i / 43)); v.y = max(v.y, 0.1); V.localToWorld(v).applyMatrix4(inv); b.position.copy(v); });
    const open = S(8.1, 8.45, t) * (1 - S(9.3, 9.7, t)), asleep = (1 - S(0.85, 1.2, t)) + S(9.75, 10, t);
    d.pose(1, { eye: [open * blink(t, 9.0), open * blink(t, 9.0)], breathe: 1.4 * sin((TAU * t * 3) / T), peek: 0.5 * open, ear: open + 0.6 * wob(t, 8.0, 22, 4) });
    zzz(zs, t, T, 0.15, 0.95, 0.4, asleep);
  } };
}
export { dmKernel };
