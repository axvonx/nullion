// Set f0: six critters that say it sooner. One beat each, in a short loop. Creatures face +x.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, outline } from '../lib/signs.js';

const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0);
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));
const frac = (v) => v - Math.floor(v);
const kf = (u, ...k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => max(v, hump(c - 0.018, c + 0.018, u)), 0);
// ---- parts
const free = (o) => { o.userData.detached = true; return o; };
const show = (o, k) => { o.visible = k > 0.01; o.scale.setScalar(max(0.001, k)); };
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh.material; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 10), c, x, y, z);
const torus = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 28), c, x, y, z);
const eye = (p, x, y, z, r) => { const g = grp(p, x, y, z), s = Math.sign(z) || 1; ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * 0.35, 0, s * r * 0.55); return g; };
const stage = (yaw = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
/** ground tufts that slide back by `dist`; the loop joins when the whole distance is a multiple of `span` */
function ground(p, col, n, span, z = 0.55) {
  const T = Array.from({ length: n }, (_, i) => { const g = free(grp(p)); ball(g, col, 0.07, 0, 0.02, 0, 1.8, 0.5, 1); return g; });
  return (dist) => T.forEach((g, i) => { const x = frac((i * span / n - dist) / span) * span - span / 2; g.position.set(x, 0, i % 2 ? z : -z); show(g, S(-span / 2, -span / 2 + 0.3, x) * (1 - S(span / 2 - 0.3, span / 2, x))); });
}

// ================================================================ internet: the windsock, plain
// ================================ internet: the mayfly. Three hops, three lights, down.
function mayfly() {
  const { G, R } = stage(-0.25);
  const BODY = '#e8a02c', DK = '#9a6c20';
  const make = () => {
    const F = free(grp(R)), skin = [];
    const paint = (mesh) => { skin.push([own(mesh), mesh.material.color.clone()]); return mesh; };
    paint(ball(F, BODY, 0.23, 0.22, 0.01, 0, 1.15, 1, 0.9));
    const hd = grp(F, 0.52, 0.08, 0); paint(ball(hd, BODY, 0.19, 0, 0, 0)); const eyes = [-1, 1].map((s) => eye(hd, 0.09, 0.05, s * 0.15, 0.115));
    for (const s of [-1, 1]) tube(hd, DK, [[0.04, 0.14, s * 0.05], [0.14, 0.33, s * 0.1], [0.3, 0.36, s * 0.14]], 0.018);
    const legs = []; for (const s of [-1, 1]) for (const x of [0.14, 0.33]) { const g = grp(F, x, -0.12, s * 0.09); tube(g, DK, [[0, 0, 0], [0.08, -0.16, s * 0.08], [0.2, -0.24, s * 0.07]], 0.024); legs.push(g); }
    const sh = new THREE.Shape(); sh.moveTo(0.12, 0); sh.quadraticCurveTo(0.16, 0.6, -0.1, 0.96); sh.quadraticCurveTo(-0.38, 0.72, -0.44, 0.3); sh.quadraticCurveTo(-0.34, 0.06, -0.12, 0); sh.lineTo(0.12, 0);
    const wings = [-1, 1].map((s) => { const w = grp(F, 0.2, 0.15, s * 0.07); paint(add(w, new THREE.ShapeGeometry(sh), '#cdeef8')); for (const e of [[-0.1, 0.88], [-0.3, 0.6], [-0.36, 0.28]]) rod(w, '#4a93b8', [0, 0, s * 0.008], [e[0], e[1], s * 0.008], 0.015); return { w, s }; });
    // the tail: three lit beads in a row, then two threads
    const tail = grp(F, -0.02, 0, 0); let at = tail; const joints = [], beads = [];
    for (let i = 0; i < 3; i++) { const j = grp(at, i ? -0.34 : -0.11, 0, 0); joints.push(j); const b = ball(j, '#fff06a', 0.19, -0.06, 0, 0); b.material = new THREE.MeshBasicMaterial({ color: '#fff06a' }); const g = ball(b, '#ffffff', 0.055, 0.04, 0.07, 0.15); g.material = new THREE.MeshBasicMaterial({ color: '#ffffff' }); torus(j, DK, 0.11, 0.035, 0.11, 0, 0).rotation.y = PI / 2; beads.push({ b, g }); at = j; }
    for (const s of [-1, 1]) tube(at, DK, [[-0.2, 0, 0], [-0.38, 0.06, s * 0.06], [-0.55, 0.19, s * 0.12]], 0.02);
    return { F, skin, eyes, legs, wings, joints, beads };
  };
  const old = make(), next = make();
  const lit = new THREE.Color('#fff06a'), off = new THREE.Color('#5a5670'), grey = new THREE.Color('#77748a');
  const pose = (M, u, gone, die) => {
    const flap = TAU * 14 * u;
    M.wings.forEach(({ w, s }) => { w.rotation.x = s * (0.32 + 0.38 * sin(flap) * (1 - 0.8 * die)); });
    M.legs.forEach((l, i) => { l.rotation.z = 0.2 * sin(u * TAU * 2 - 0.8 + i * 0.4); });
    M.joints.forEach((j, i) => { j.rotation.z = 0.11 * sin(u * TAU * 2 - 1 - i * 0.8) + 0.18 * die; });
    M.beads.forEach(({ b, g }, i) => { const k = gone[2 - i]; b.material.color.copy(lit).lerp(off, k); g.material.color.set('#ffffff').lerp(off, k); b.scale.setScalar(1 - 0.18 * k + 0.22 * hump(0, 1, k)); });
    M.skin.forEach(([mat, c]) => mat.color.copy(c).lerp(grey, die));
    M.eyes.forEach((e) => { e.scale.y = max(0.1, min(blink(u, 0.3), 1 - 0.85 * die)); });
  };
  return { G, tick(u) {
    // each hop ends in a dip, and there a light goes out; with the last one it drops, and the next flies in with all three
    const T = [0.1, 0.29, 0.48], gone = T.map((t) => S(t, t + 0.045, u)), die = S(0.52, 0.6, u), drop = S(0.54, 0.8, u), born = S(0.62, 0.92, u);
    const hop = 0.2 * (hump(0.12, 0.29, u) + hump(0.31, 0.48, u)) - 0.1 * T.reduce((v, t) => v + hump(t - 0.02, t + 0.09, u), 0);
    old.F.position.set(0.3 + 0.25 * drop, 1.0 + hop - 0.62 * drop * drop, 0); old.F.rotation.z = -0.55 * die; show(old.F, 1 - S(0.62, 0.79, u)); pose(old, u, gone, die);
    next.F.position.set(L(-0.75, 0.3, born), L(1.55, 1.0, born), L(-0.9, 0, born)); next.F.rotation.z = -0.35 * hump(0.62, 0.95, u); show(next.F, S(0.58, 0.88, u)); pose(next, u, [0, 0, 0], 0);
  } };
}
sketch('mayfly-internet--quick', mayfly, 1.17, 1.08, 0, 3.2);

// ================================ internet: the slime mould. Two ways to one apple; the short one is kept.
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
function bigEye(p, r, x, y, z, dir = [0.6, 0, 0.8]) { const g = grp(p, x, y, z), d = new THREE.Vector3(...dir).normalize(); ball(g, '#ffffff', r, 0, 0, 0); ball(g, INK, r * 0.55, d.x * r * 0.62, d.y * r * 0.62, d.z * r * 0.62); ball(g, '#ffffff', r * 0.16, d.x * r * 1.12 - 0.01, d.y * r * 1.12 + r * 0.22, d.z * r * 1.12); return g; }
function slime() {
  const { G, R: Q } = stage(0.3);
  const Y = '#ffd21f', Y2 = '#f0a800', HI = '#fff08a';
  const body = grp(Q, -0.6, 0, 0), skin = grp(body);
  const dome = ball(skin, Y, 0.4, 0, 0.29, 0, 1.12, 0.86, 1);
  const feet = [0.2, 1.25, 2.35, 3.3, 4.25, 5.35].map((a) => ({ a, o: ball(body, Y, 0.15, 0, 0, 0) }));
  const spots = [[-0.2, 0.55, 0.19, 0.055], [-0.05, 0.63, -0.02, 0.07], [-0.3, 0.35, 0.3, 0.045]].map(([x, y, z, r]) => ball(skin, Y2, r, x, y, z));
  const eyes = [bigEye(skin, 0.115, 0.04, 0.55, 0.33, [0.45, 0.05, 0.9]), bigEye(skin, 0.115, 0.3, 0.52, 0.25, [0.6, 0.05, 0.8])];
  // closed eyes are a dark arched line where the eye was
  const lids = [[0.04, 0.55, 0.335, 0.45, 0.9], [0.3, 0.52, 0.255, 0.6, 0.8]].map(([x, y, z, dx, dz]) => { const g = grp(skin, x + dx * 0.075, y, z + dz * 0.075); g.rotation.y = Math.atan2(dx, dz); tube(g, INK, [[-0.085, -0.02, -0.02], [0, 0.035, 0.012], [0.085, -0.02, -0.02]], 0.022); return g; });
  const smile = tube(skin, INK, [[0.16, 0.37, 0.415], [0.23, 0.335, 0.405], [0.31, 0.36, 0.37]], 0.018);
  // feelers: chains of beads that overlap, each ending in a little fan
  const feeler = (n) => { const g = grp(Q), beads = Array.from({ length: n }, () => ball(g, Y, 0.1, 0, 0, 0)), tip = grp(g); ball(tip, Y, 0.105, 0, 0, 0); const toes = [-1, 0, 1].map((k) => ball(tip, HI, 0.055, 0, 0, 0)); return { beads, tip, toes }; };
  const near = feeler(24), far = feeler(46);
  const lay = (f, a, b, c, grow, thick, pulse, u) => {
    const n = f.beads.length;
    const at = (s) => [0, 1, 2].map((i) => (1 - s) * (1 - s) * a[i] + 2 * s * (1 - s) * b[i] + s * s * c[i]);
    f.beads.forEach((o, i) => { const s = i / (n - 1) * grow, p = at(s), w = 1 + pulse * 0.45 * max(0, sin(TAU * (i / 8 + u * 7))) ** 2; o.position.set(...p); o.scale.setScalar(L(1.15, 0.7, i / (n - 1)) * thick * w * (0.4 + 0.6 * S(0, 0.15, grow))); o.visible = grow > 0.02; });
    const p = at(grow), q = at(max(0, grow - 0.05)), h = Math.atan2(p[2] - q[2], p[0] - q[0]);
    f.tip.position.set(...p); show(f.tip, S(0, 0.25, grow) * L(1, thick, 0.5));
    f.toes.forEach((o, i) => { const an = h + (i - 1) * 0.9 + 0.2 * sin(u * TAU * 4 + i * 2); o.position.set(cos(an) * 0.13, i === 1 ? 0.02 : -0.01, sin(an) * 0.13); });
  };
  const apple = free(grp(Q, 0.76, 0, 0.1)), fruit = grp(apple); ball(fruit, '#e8434f', 0.21, 0, 0.2, 0, 1.05, 0.95, 1); rod(fruit, '#6b4326', [0, 0.36, 0], [0.03, 0.5, 0], 0.028); ball(fruit, '#6fc25a', 0.075, 0.11, 0.46, 0, 1.5, 0.5, 0.8); ball(fruit, '#ffd9d4', 0.04, -0.06, 0.29, 0.17);
  return { G, tick(u) {
    // both arms hold the apple; the long way round goes thin and is drawn in, while the short one swells and feeds
    const reach = S(0.0, 0.3, u), thin = S(0.38, 0.52, u), back = S(0.5, 0.72, u), fat = env(u, 0.36, 0.5, 0.86, 0.99), happy = env(u, 0.6, 0.65, 0.85, 0.9), br = sin(u * TAU * 2);
    skin.scale.set(1 + 0.05 * fat - 0.015 * br, 1 + 0.03 * br + 0.05 * happy, 1);
    feet.forEach(({ a, o }, i) => { const w = sin(u * TAU * 2 + i * 1.7); o.position.set(cos(a) * (0.37 + 0.03 * w), 0.085, sin(a) * (0.31 + 0.025 * w)); o.scale.set(1.15, 0.58, 1); });
    const shut = min(1, happy + hump(0.12, 0.2, u)); eyes.forEach((o) => { free(o); o.scale.set(1, max(0.03, 1 - shut), 1); o.visible = shut < 0.96; }); lids.forEach((o) => show(free(o), shut));
    lay(near, [-0.32, 0.17, 0.12], [0.1, 0.2, 0.16], [0.53, 0.16, 0.12], 1, 0.6 + 0.75 * fat, fat, u);
    lay(far, [-0.62, 0.52, -0.05], [0.12, 2.0, -0.1], [0.74, 0.5, 0.06], max(0, reach - back), 0.85 - 0.4 * thin, 0, u);
    fruit.rotation.z = 0.12 * sin(u * TAU * 7) * fat + 0.1 * hump(0.27, 0.36, u);
  } };
}
sketch('slime-mould-internet--quick', slime, 0.96, 0.62, 0, 3.6);

// ================================ browser: the lazy picture. A spinner, then the picture; round again.
function lateFrame() {
  const { G, R } = stage(0.3), GOLD = '#ffc53d', GOLD2 = '#c98a1a';
  const Tw = grp(R), F = grp(Tw), Fr = grp(F);
  bx(Fr, GOLD, 1.24, 0.17, 0.2, 0, 0.49, 0); bx(Fr, GOLD, 1.24, 0.17, 0.2, 0, -0.49, 0); bx(Fr, GOLD, 0.17, 1.14, 0.21, -0.54, 0, 0); bx(Fr, GOLD, 0.17, 1.14, 0.21, 0.54, 0, 0);
  for (const x of [-0.55, 0.55]) for (const y of [-0.5, 0.5]) ball(Fr, GOLD2, 0.13, x, y, 0.05);
  const pic = free(grp(Fr)); bx(pic, '#8fd4ff', 0.94, 0.84, 0.04, 0, 0, 0); ball(pic, '#fff06a', 0.14, 0.23, 0.2, 0.03, 1, 1, 0.3);
  const sh = new THREE.Shape([[-0.47, -0.42], [-0.15, 0.1], [0.06, -0.16], [0.2, -0.02], [0.47, -0.42]].map((q) => new THREE.Vector2(...q))); add(pic, new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }), '#3f9a58', 0, 0, 0.02);
  const legs = [-1, 1].map((k) => ({ k, l: link(Tw, GOLD2, 0.08), f: ball(Tw, '#8a5c18', 0.14, 0, 0, 0, 1.5, 0.7, 1.2) }));
  const spinner = free(grp(Fr)); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ball(spinner, i < 3 ? '#ffffff' : i < 5 ? '#b9c6ee' : '#6c7aa8', 0.092 - i * 0.007, 0.26 * cos(a), 0.26 * sin(a), 0.02); }
  // two eyes on the top bar, with heavy lids until there is something to show
  const eyes = [-1, 1].map((s) => { const g = grp(Fr, s * 0.17, 0.64, 0.05); ball(g, PALE, 0.145, 0, 0, 0); const p = ball(g, INK, 0.075, 0.03, -0.02, 0.1); const lid = add(g, new THREE.SphereGeometry(0.165, 18, 9, 0, TAU, 0, PI / 2), GOLD2); return { g, p, lid }; });
  return { G, tick(u) {
    const come = S(0.36, 0.41, u), have = come * (u < 0.94 ? 1 : 0), joy = hump(0.36, 0.52, u), hop = hump(0.8, 1, u), sway = sin(u * TAU * 2);
    const awake = win(0.34, 0.39, 0.9, 0.97, u), tap = u < 0.34 ? Math.abs(sin(u / 0.34 * TAU * 1.5)) : 0;
    const y = 0.9 + 0.16 * joy + 0.05 * hump(0.55, 0.66, u) - 0.05 * hump(0.77, 0.84, u);
    Tw.position.y = 0.3 * hop; Tw.rotation.y = TAU * S(0.8, 1, u); F.position.set(0, y, 0); F.rotation.z = 0.035 * sway * (1 - joy);
    Fr.scale.set(1 - 0.05 * joy, 1 + 0.06 * joy, 1);
    spinner.rotation.z = -u * TAU * 3; show(spinner, have > 0.02 ? 0 : 1);
    pic.visible = have > 0.02; pic.scale.setScalar(max(0.001, have));
    eyes.forEach(({ lid, p }) => { lid.rotation.x = L(-0.42, -1.3, awake); p.position.y = L(-0.045, 0.0, awake); });
    legs.forEach(({ k, l, f }) => { const a = F.rotation.z, hip = [cos(a) * k * 0.3 + sin(a) * 0.53, y + sin(a) * k * 0.3 - cos(a) * 0.53, 0], up = k > 0 ? 0.09 * tap : 0; f.position.set(k * 0.32, 0.1 + up, 0.05); f.rotation.z = up * 2; place(l, hip, [k * 0.32, 0.1 + up, 0]); });
  } };
}
sketch('late-frame-browser--quick', lateFrame, 1.18, 0.92, 0, 2.8);

// ================================ browser: the fox. The tail wipes each print as soon as it is made.
function fox() {
  const { G, R } = stage(-0.05), OR = '#f27a24', CREAM = '#fff0da', DK = '#3a2430';
  const F = grp(R, 0.6, 0, 0), B = grp(F, 0, 0.66, 0);
  ball(B, OR, 0.3, 0, 0, 0, 1.65, 0.95, 0.9); ball(B, CREAM, 0.2, 0.24, -0.1, 0, 1.1, 0.9, 1.05);
  const neck = grp(B, 0.4, 0.12, 0), hd = grp(neck, 0.14, 0.26, 0); rod(neck, OR, [-0.02, -0.02, 0], [0.12, 0.24, 0], 0.17, 0.15);
  ball(hd, OR, 0.29, 0, 0, 0); ball(hd, CREAM, 0.17, 0.17, -0.11, 0, 1.3, 0.75, 1.15); rod(hd, CREAM, [0.2, -0.09, 0], [0.47, -0.09, 0], 0.115, 0.07); ball(hd, INK, 0.072, 0.47, -0.085, 0);
  hd.scale.setScalar(1.12);
  // ears pushed up through the brim, either side of the crown
  const ears = [-1, 1].map((s) => { const e = grp(hd, -0.14, 0.33, s * 0.31); e.rotation.x = s * 0.3; cone(e, OR, 0.12, 0.34, 0, 0.1, 0); cone(e, DK, 0.065, 0.2, 0.055, 0.08, 0); return e; });
  const HAT = '#7a5cd0', hat = grp(hd, -0.02, 0.25, 0); hat.rotation.z = 0.06;
  add(hat, new THREE.CylinderGeometry(0.46, 0.46, 0.055, 28), HAT, 0.02, 0, 0); add(hat, new THREE.CylinderGeometry(0.19, 0.25, 0.3, 24), HAT, 0, 0.17, 0); add(hat, new THREE.CylinderGeometry(0.245, 0.258, 0.085, 24), '#efe9d6', 0, 0.075, 0);
  // two round dark glasses, joined over the nose
  const RIM = '#241a3c', glints = [];
  const eyes = [-1, 1].map((s) => { const e = grp(hd, 0.29, 0.045, s * 0.21); e.rotation.y = Math.atan2(-s * 0.62, 0.78) + PI / 2;
    add(e, new THREE.CylinderGeometry(0.125, 0.125, 0.04, 24), '#3b3566').rotation.x = PI / 2; torus(e, RIM, 0.14, 0.036, 0, 0, 0.02);
    const gl = grp(e, -0.04, 0.045, 0.045); ball(gl, '#ffffff', 0.036, 0, 0, 0); glints.push(gl); return e; });
  tube(hd, RIM, [[0.37, 0.08, -0.12], [0.45, 0.12, 0], [0.37, 0.08, 0.12]], 0.03);
  const tail = grp(B, -0.45, 0.06, 0); ball(tail, OR, 0.2, -0.36, 0, 0, 2, 0.9, 0.9); ball(tail, CREAM, 0.14, -0.78, 0, 0, 1.5, 0.95, 0.95);
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.34, 0.32]) legs.push({ x, s, ph: (x > 0) === (s > 0) ? 0 : 0.5, leg: link(F, OR, 0.095, 0.125), o: ball(F, DK, 0.115, 0, 0, 0, 1.3, 0.85, 1.05) });
  // a pale path, leant a little toward us so that the marks on it can be seen
  const path = free(grp(R, 0, -0.05, 0.14)); path.rotation.x = 0.1; bx(path, '#c4cde0', 2.95, 0.07, 0.8, 0.05, 0, 0);
  const D = 1.26, FROM = 0.3, TIP = -0.72, N = 3;
  const prints = Array.from({ length: N }, (_, i) => { const g = free(grp(path, 0, 0.045, i % 2 ? 0.24 : 0.1)); ball(g, DK, 0.115, -0.04, 0, 0, 1, 0.22, 1.3); for (const [px, pz] of [[0.11, -0.15], [0.16, 0], [0.11, 0.15]]) ball(g, DK, 0.055, px, 0, pz, 1.1, 0.45, 1.2); return g; });
  return { G, tick(u) {
    const cyc = u * 3, at = (FROM - TIP) / D, beat = frac(3 * (u - at)); // beat 0: the tail crosses a print
    B.position.y = 0.66 + 0.02 * sin(cyc * TAU * 2); B.rotation.z = 0.03 * sin(cyc * TAU);
    neck.rotation.y = -0.3; hd.rotation.y = -0.2; hd.rotation.z = -0.04 + 0.05 * sin(cyc * TAU * 2);
    legs.forEach((l) => { const p = frac(cyc + l.ph), up = p > 0.65 ? sin(PI * (p - 0.65) / 0.35) : 0, fx = l.x + (p < 0.65 ? 0.13 - 0.26 * p / 0.65 : -0.13 + 0.26 * S(0.65, 1, p)); l.o.position.set(fx, 0.085 + 0.12 * up, l.s * 0.21); place(l.leg, l.o.position.toArray(), [l.x, B.position.y - 0.08, l.s * 0.18]); });
    tail.scale.x = 1.1; tail.rotation.z = 0.6 - 0.03 * sin(cyc * TAU); tail.rotation.y = 0.12 + 0.42 * sin(beat * TAU); tail.position.z = 0.08;
    glints.forEach((g) => show(g, 1 + 1.2 * hump(0.4, 0.6, u))); ears.forEach((e, i) => { e.rotation.z = 0.12 * sin(u * TAU * 2 + i * 2); });
    prints.forEach((g, i) => { const x = FROM - frac(u + i / N) * D; g.position.x = x; show(g, S(FROM, FROM - 0.08, x) * S(TIP - 0.07, TIP + 0.03, x)); });
  } };
}
sketch('private-fox-browser--quick', fox, 1.3, 0.7, 0, 2.7);

// ================================ application: the bin bot. In, and out again whole.
function binBot() {
  const { G, R } = stage(0.15), BODY = '#57c2b4', DK = '#2f7f78', PAPER = '#fbf7e8';
  const T = grp(R), B = grp(T, 0, 0.22, 0);
  add(B, new THREE.CylinderGeometry(0.46, 0.36, 0.86, 24, 1, true), BODY, 0, 0.43, 0); add(B, new THREE.CylinderGeometry(0.36, 0.36, 0.05, 24), DK, 0, 0.02, 0);
  const inner = add(B, new THREE.CylinderGeometry(0.4, 0.4, 0.04, 24), '#173c3a', 0, 0.7, 0);
  torus(B, DK, 0.46, 0.045, 0, 0.86, 0).rotation.x = PI / 2; torus(B, DK, 0.4, 0.03, 0, 0.27, 0).rotation.x = PI / 2;
  const hinge = grp(B, -0.46, 0.9, 0), lid = grp(hinge, 0.46, 0, 0); add(lid, new THREE.CylinderGeometry(0.49, 0.49, 0.09, 24), DK, 0, 0.02, 0); ball(lid, BODY, 0.13, 0, 0.1, 0, 1, 0.8, 1);
  const eyes = [-1, 1].map((s) => { const g = grp(B, 0, 0.56, 0); g.rotation.y = 0.5 + s * 0.4; ball(g, PALE, 0.14, 0, 0, 0.42, 1, 1, 0.55); ball(g, INK, 0.075, 0.035, 0, 0.49, 1, 1, 0.6); return g; });
  const feet = [-1, 1].map((s) => ({ s, leg: link(T, DK, 0.07), o: ball(T, '#ffb02a', 0.14, 0, 0, 0, 1.5, 0.6, 1.1) }));
  const ball_ = free(grp(R)); add(ball_, new THREE.IcosahedronGeometry(0.19, 0), PAPER); add(ball_, new THREE.IcosahedronGeometry(0.17, 0), '#d8d2c0').rotation.set(0.7, 0.4, 0.2);
  const X = -0.32, BX = 0.78;
  return { G, tick(u) {
    const open = max(win(0.05, 0.12, 0.29, 0.35, u), win(0.52, 0.57, 0.72, 0.8, u)), gulp = hump(0.29, 0.43, u), full = win(0.33, 0.38, 0.5, 0.55, u), burp = hump(0.5, 0.64, u);
    T.position.set(X, 0, 0); T.rotation.z = -0.07 * win(0.04, 0.12, 0.26, 0.32, u) + 0.09 * burp + 0.03 * sin(u * TAU * 12) * full;
    B.scale.set(1 + 0.1 * gulp - 0.06 * burp + 0.05 * full, 1 - 0.13 * gulp + 0.1 * burp, 1 + 0.1 * gulp - 0.06 * burp + 0.05 * full);
    hinge.rotation.z = 1.75 * open;
    const up = S(0.1, 0.3, u), out = S(0.55, 0.77, u), b = 0.16 * hump(0.76, 0.87, u) + 0.05 * hump(0.87, 0.94, u) + 0.05 * hump(0.02, 0.1, u);
    if (u < 0.43) { ball_.position.set(L(BX, X, up), L(0.24, 1.0, up) + 0.72 * sin(PI * up) + b, 0.12 * (1 - up)); ball_.rotation.z = up * TAU; show(ball_, 1.3 * (1 - S(0.3, 0.33, u))); }
    else { ball_.position.set(L(X, BX, out), L(1.0, 0.24, out) + 0.72 * sin(PI * out) + b, 0.12 * out); ball_.rotation.z = -out * TAU; show(ball_, 1.3 * S(0.54, 0.57, u)); }
    eyes.forEach((e) => { e.scale.y = max(0.12, min(blink(u, 0.95), 1 - 0.85 * win(0.32, 0.36, 0.46, 0.51, u))); });
    feet.forEach(({ s, leg, o }) => { o.position.set(0.06, 0.085, s * 0.22); place(leg, o.position.toArray(), [0, 0.3, s * 0.2]); });
  } };
}
sketch('bin-bot-application--quick', binBot, 1.3, 1.06, 0, 3);

// ================================ application: the window crab. Click: an icon with eyes. Click: back.
{
const bump = (a, b, u) => sin(Math.PI * S(a, b, u));
const scr = (x, y, z) => [0.852 * x + 0.523 * z, y, -0.523 * x + 0.852 * z];
const pointer = (p, s = 1) => { const g = face(p, 0, 0, 0), P = [[0, 0], [0, -0.46], [0.11, -0.36], [0.19, -0.54], [0.29, -0.5], [0.21, -0.32], [0.35, -0.31]]; outline(g, '#ffffff', P, s); const rim = outline(g, INK, P, s * 1.24, -0.03 * s, 0.055 * s); rim.position.z = -0.08; return g; };
function hollow(s, c, w = 1.05, { top = 1.05, d = 0.92, dz = 0.37, y0 = 0, lintel = 0.82 } = {}) {
  const h = lintel - y0 - 0.09, ym = y0 + 0.09 + h / 2, t = d / 2 - dz;
  bx(s, c, w, 0.09, d, 0, y0 + 0.045, 0); bx(s, c, w, top - lintel, d, 0, (top + lintel) / 2, 0); bx(s, c, 0.06, h, d, -w / 2 + 0.03, ym, 0);
  for (const k of [-1, 1]) { bx(s, c, w, h, t, 0, ym, k * (dz + t / 2)); bx(s, INK, w - 0.08, h, 0.012, 0.02, ym, k * (dz - 0.006)); }
  bx(s, INK, 0.012, h, dz * 2, -w / 2 + 0.066, ym, 0); bx(s, INK, w - 0.08, 0.012, dz * 2, 0.02, lintel - 0.006, 0);
}
const homeWindow = (s) => { hollow(s, '#4a78c8'); bx(s, '#eef2fa', 0.9, 0.66, 0.02, 0, 0.46, 0.465); bx(s, '#2f5597', 1.05, 0.2, 0.96, 0, 0.94, 0); for (const [i, c] of ['#e0604f', '#e6b84a', '#6cc06a'].entries()) ball(s, c, 0.06, -0.36 + i * 0.17, 0.94, 0.485); for (const [i, y] of [0.64, 0.46, 0.28].entries()) bx(s, '#7f95c0', [0.62, 0.72, 0.45][i], 0.07, 0.02, [-0.07, -0.02, -0.15][i], y, 0.48); };
function crab(C) {
  const w = crabW(C);
  return { B: w.B, eyes: w.eyes, pose(u, tuck, fear, peep, ph, walk) {
    const c = S(0, 0.12, tuck), narrow = 1 - 0.8 * c;
    w.pose(u, tuck, fear, peep, peep * sin(u * TAU * 7) * 0.45);
    w.B.position.set(0.56 - 1.06 * tuck + 0.22 * peep, 0.3 - 0.03 * c + 0.02 * walk * sin(ph * 2), 0); w.tail.position.y = 0.1; w.tail.scale.x = 1 + 0.45 * (1 - c) - 0.45 * tuck; // out: the tail still reaches into the doorway
    w.legs.forEach(({ g, i, k }) => { const n = i * 2 + (k > 0 ? 1 : 0); g.position.x = (0.04 - i * 0.11) * 0.55; g.position.z = k * (0.21 - 0.05 * c); g.scale.set(0.75 - 0.05 * c, 1 - 0.45 * c, narrow); g.rotation.y = 0.2 * sin(ph + n * 1.6) * walk * (1 - c); g.rotation.x = 0.2 * max(0, cos(ph + n * 1.6)) * walk * (1 - c) * (n % 2 ? -1 : 1); });
    w.claws.forEach(({ g, h, k }, i) => { g.position.set(g.position.x, -0.02 + 0.04 * c + 0.05 * fear * (1 - c), k * (0.24 - 0.15 * c)); g.scale.set(1, 1, narrow); const small = 1 - 0.32 * S(0.15, 0.6, tuck); h.scale.set(small, small, small / narrow); g.rotation.z = 0.1 * sin(ph + i * 2) * walk * (1 - c); });
    const fold = 0.9 * S(0, 0.45, tuck) * (1 - 0.3 * peep);
    w.eyes.forEach(({ g, w: e }, i) => { g.rotation.z = fold + 0.05 * sin(u * TAU * 4 + i) * (1 - c); e.rotation.z = -fold; });
  } };
}
function crabW(C) {
  const c1 = '#c4567c', c2 = '#8e3a60', c3 = '#f29bb0', B = grp(C, 0, 0.3, 0);
  ball(B, c1, 0.24, 0, 0, 0, 0.9, 0.72, 1.3); ball(B, c3, 0.16, 0.09, -0.07, 0, 0.9, 0.6, 1.3);
  const tail = grp(B, -0.1, 0, 0); ball(tail, c3, 0.17, -0.07, 0, 0); ball(tail, c2, 0.125, -0.22, -0.07, 0.03); ball(tail, c3, 0.09, -0.28, -0.17, 0.09); ball(tail, c2, 0.065, -0.22, -0.2, 0.16);
  const eyes = [-1, 1].map((k) => { const g = grp(B, 0.12, 0.12, k * 0.11); rod(g, c1, [0, 0, 0], [0.05, 0.3, k * 0.04], 0.042); const w = grp(g, 0.055, 0.35, k * 0.045); ball(w, PALE, 0.11, 0, 0, 0); ball(w, INK, 0.062, 0.075, 0.005, k * 0.008); return { g, w }; });
  const claws = [[1, 1.35], [-1, 0.9]].map(([k, z]) => { const g = grp(B, 0.14, -0.02, k * 0.24); rod(g, c2, [0, 0, 0], [0.14, -0.02, k * 0.3], 0.06); const h = grp(g, 0.16, 0, k * 0.37); ball(h, c3, 0.15 * z, 0, 0, 0, 0.75, 0.95, 1);
    tube(h, c3, [[0, 0.07 * z, k * 0.08 * z], [0.02, 0.21 * z, k * 0.12 * z], [0.03, 0.31 * z, k * 0.05 * z]], 0.045 * z); ball(h, c3, 0.045 * z, 0.03, 0.31 * z, k * 0.05 * z);
    const j = grp(h, 0, 0.07 * z, -k * 0.07 * z); tube(j, c3, [[0, 0, 0], [0.02, 0.1 * z, -k * 0.06 * z], [0.03, 0.2 * z, -k * 0.035 * z]], 0.038 * z); ball(j, c3, 0.038 * z, 0.03, 0.2 * z, -k * 0.035 * z); return { g, h, j, k }; });
  const legs = []; for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const g = grp(B, 0.04 - i * 0.11, -0.05, k * 0.25), x = -0.09 * i + 0.05; rod(g, c1, [0, 0, 0], [x, 0.08, k * 0.22], 0.05); ball(g, c1, 0.05, x, 0.08, k * 0.22); rod(g, c1, [x, 0.08, k * 0.22], [x * 1.6, -0.24, k * 0.34], 0.045, 0.018); legs.push({ g, i, k }); }
  return { B, tail, legs, claws, eyes, pose(u, tuck, fear, peep, look) {
    const br = sin(u * TAU * 6);
    tail.scale.x = 1 - 0.45 * tuck; B.rotation.z = 0.08 * fear * (1 - tuck);
    legs.forEach(({ g, i, k }) => { g.scale.set(1 - 0.3 * tuck, 1 - 0.55 * tuck, 1 - 0.75 * tuck); g.rotation.x = 0.04 * br * k * (1 - tuck) * (i % 2 ? 1 : -1); });
    eyes.forEach(({ g, w }, i) => { const fold = 0.3 * tuck * (1 - 0.6 * peep); g.rotation.set(0, look, fold + 0.05 * sin(u * TAU * 4 + i)); w.rotation.z = -fold; w.scale.set(1 + 0.2 * fear, blink(u, 0.07, 0.68, 0.93) * (1 + 0.25 * fear), 1 + 0.2 * fear); });
    claws.forEach(({ g, j, k }, i) => { g.position.z = k * (0.24 - (k > 0 ? 0.16 : 0.1) * tuck); g.scale.set(1 - 0.35 * tuck, 1, 1 - 0.45 * tuck); g.position.y = -0.02 - 0.08 * tuck + 0.06 * fear * (1 - tuck) + 0.014 * sin(u * TAU * 5 + i * 2.5) * (1 - tuck); j.rotation.x = -k * (0.12 + 0.2 * bump(0.02, 0.07, u) + 0.2 * bump(0.09, 0.13, u) + 0.2 * bump(0.9, 0.96, u)) + k * 0.25 * tuck; });
  } };
}
function windowCrab() {
  const G = new THREE.Group(), W0 = grp(G, 0, 0, 0), C = grp(W0), sh = grp(C, -0.45, 0, 0); W0.rotation.y = -0.18; homeWindow(sh);
  const yellow = ball(sh, '#ffcf3a', 0.085, -0.19, 0.94, 0.49, 1, 1, 0.6); bx(sh, '#5a3a08', 0.09, 0.028, 0.02, -0.19, 0.94, 0.545);
  // the task bar it stands on, with two other icons
  const bar = free(grp(W0)); bx(bar, '#39446e', 2.7, 0.14, 1.12, -0.05, -0.07, 0); for (const [x, c] of [[-1.2, '#f0a24a'], [-0.84, '#6cc06a']]) { bx(bar, c, 0.28, 0.28, 0.28, x, 0.14, 0.2); bx(bar, '#fff8e8', 0.14, 0.14, 0.02, x, 0.14, 0.345); }
  const me = crab(C), ptr = pointer(G, 0.85);
  return { G, tick(u) {
    const tuck = S(0.15, 0.25, u) * (1 - S(0.66, 0.78, u)), small = S(0.2, 0.3, u) * (1 - S(0.58, 0.68, u)), peep = win(0.32, 0.37, 0.54, 0.6, u), press = hump(0.09, 0.17, u), press2 = hump(0.51, 0.59, u);
    me.pose(u, tuck * (1 - 0.3 * peep), hump(0.12, 0.2, u), peep, u * TAU * 2, 0.4 * (1 - tuck));
    me.eyes.forEach(({ w }) => w.scale.multiplyScalar(1 + 0.75 * small)); me.B.rotation.y = -0.45 * (1 - S(0, 0.3, tuck)); me.B.position.x += 0.1 * (1 - tuck);
    const k = 1 - 0.46 * small + 0.07 * hump(0.64, 0.78, u); C.scale.set(k, k * (1 - 0.12 * press2 - 0.12 * hump(0.28, 0.36, u)), k); C.position.set(0.3 - 0.28 * small, 0, 0.2 * small);
    yellow.scale.setScalar(1 - 0.4 * press);
    const go = S(0.27, 0.5, u) * (1 - S(0.62, 0.95, u)), A = [-0.58, 1.2], E = [-0.4, 0.3]; ptr.position.set(...scr(L(A[0], E[0], go) + (u < 0.55 ? 0.45 : 0) * sin(PI * go), L(A[1], E[1], go) - 0.05 * (press + press2), 0.95)); ptr.scale.setScalar(1 - 0.16 * (press + press2));
  } };
}
sketch('hermit-window--quick', windowCrab, 1.28, 0.62, 0, 4);
}