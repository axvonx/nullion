// Agent 9, rounds 2 and 3: the dormouse (five forms), the stowaway cricket, the rendezvous monkeys, the undocumented coelacanth, the cache-line pelican.
// Every story is timed in seconds (t = u * length); values ease, nothing toggles.
import { bang, show, pop } from '../lib/signs.js';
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

// ---- undocumented coelacanth: a searchlight sweeps; where it rests, a great blue fish that was there all along blazes out,
// spreads its fins and stares; the light moves on and only its eye is left.
function coelacanth() {
  const G = new THREE.Group(), F = grp(G);
  const wall = grp(G); for (let i = -2; i <= 2; i++) rod(wall, '#4a2a52', [i * 0.65, -0.1, -0.95], [i * 0.65, 2.0, -0.95], 0.022); for (const y of [-0.05, 1.95]) rod(wall, '#4a2a52', [-1.55, y, -0.95], [1.55, y, -0.95], 0.03);
  const lamp = grp(G, 0.1, -0.42, 0.55); add(lamp, new THREE.CylinderGeometry(0.2, 0.26, 0.12, 16), '#aa408c', 0, -0.2, 0);
  const beam = grp(lamp); add(beam, new THREE.CylinderGeometry(0.2, 0.13, 0.3, 16), '#aa408c', 0, 0.05, 0); add(beam, new THREE.CylinderGeometry(0.21, 0.21, 0.04, 16), '#fff2fc', 0, 0.21, 0);
  // a torch beam: pale yellow with a softer rim, from the lamp up to the fish, whose body hides where it ends
  lamp.scale.setScalar(1.4); lamp.position.y = -0.75;
  const spot = free(grp(G, -0.7, -0.94, -0.75)), rays = grp(spot);
  [[0.17, 0.72, '#a8955f'], [0.1, 0.46, '#fff0a6']].forEach(([a, b, c], i) => {
    const o = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-a, 0], [a, 0], [b, 1.68], [-b, 1.68]].map(([x, y]) => new THREE.Vector2(x, y)))), new THREE.MeshBasicMaterial({ color: c })); o.position.z = i * 0.02; free(o); rays.add(o);
  });
  const found = free(grp(G, 1.5, 1.7, 0.3)), mark = bang(found, '#ffe14a', 0.95); found.rotation.set(-0.32, 0.55, 0, 'YXZ');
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
    beam.rotation.z = ang * 0.5; spot.rotation.z = ang * 0.5 - 0.14; rays.scale.set(on + 1e-3, S(0, 0.6, on) + 1e-3, 1); rays.visible = on > 0.03; show(mark, pop(2.2 / T, 4.4 / T, u));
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

sketch('coelacanth-microcode--sign', coelacanth, 2.0, 0.64, 0, 9);
