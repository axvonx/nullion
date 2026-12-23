// A copy of another set's models, so that signs can be added here (made for d9).
// Set c11: the silicon crystal (litho), the glass sponge (vmm), the siphonophore (kernel-sched).
import { THREE, TAU, sin, cos, max, min, S, m, grp, add, ball, rod, tube, INK } from '../lib/kit.js';
export const REG = {};
const sketch = (id, make) => { REG[id] = make; };

// ---- shared parts
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const blink = (u, ...at) => 1 - 0.88 * max(0, ...at.map((t) => bump(u, t - 0.015, t + 0.015)));
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh.material; };
/** an eye looking along +x: white, ink pupil, glint. Returns the group; set its scale.y to blink. */
function eye(p, r) { const g = grp(p); ball(g, '#ffffff', r, 0, 0, 0, 0.75, 1, 1); ball(g, INK, r * 0.6, r * 0.55, 0, 0, 0.6, 1, 1); ball(g, '#ffffff', r * 0.2, r * 0.9, r * 0.25, r * 0.2); return g; }
const show = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };

// ---------------------------------------------------------------- silicon crystal
function crystal() {
  const G = new THREE.Group(), R = grp(G);
  const EDGE = '#f2f7ff', FACE = 0.82, N = 6, SIDE = TAU / N;
  // six flat faces, each its own shade of silver, one of them turned to the camera and carrying the face
  const facet = m('#ffffff').clone(); facet.vertexColors = true; facet.flatShading = true;
  const body = new THREE.Mesh(new THREE.BufferGeometry(), facet); R.add(body);
  const SHADES = ['#7f8cb4', '#414a72', '#2b3350', '#5d6a94', '#363f62', '#bcc9ee'].map((c) => new THREE.Color(c));
  const bar = () => add(R, new THREE.CylinderGeometry(1, 1, 1, 5), EDGE);
  const edges = Array.from({ length: N * 4 + N * 2 }, bar);
  const UP = new THREE.Vector3(0, 1, 0), V = new THREE.Vector3();
  const place = (o, p, q, w) => { V.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]); const n = V.length(); o.visible = n > 0.01; o.position.set((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2); o.quaternion.setFromUnitVectors(UP, V.normalize()); o.scale.set(w, max(1e-4, n), w); };
  const seed = grp(R); add(seed, new THREE.OctahedronGeometry(0.13), '#c3cde6');
  const eyes = [eye(R, 0.1), eye(R, 0.1)];
  const mouth = add(R, new THREE.TorusGeometry(0.07, 0.018, 6, 12, Math.PI), INK);
  // the face and the edges lie on the turned surface by construction; the parts check samples it too thinly to see that
  for (const o of [...eyes, mouth, ...edges]) o.userData.detached = true;
  const flaws = Array.from({ length: 6 }, (_, i) => { const g = grp(R); g.userData.detached = true; add(g, new THREE.OctahedronGeometry(0.06), i % 2 ? '#ffd86b' : '#ff9bd0'); return g; });
  const glints = [[-0.62, 1.05], [0.62, 0.55], [0.4, 1.5]].map(([x, y]) => { const g = grp(R, x, y, 0.3); g.userData.detached = true; for (const [a, b] of [[0, 0.16], [0, -0.16], [0.1, 0], [-0.1, 0]]) rod(g, EDGE, [0, 0, 0], [a, b, 0], 0.032, 0.004); return g; });
  return { G, tick(u) {
    // grow in order: the neck draws up, the shoulder opens out of its foot, the body lengthens under it; then the reverse
    const neck = S(0.08, 0.26, u) * (1 - S(0.9, 0.985, u));
    const wide = S(0.27, 0.45, u) * (1 - S(0.83, 0.93, u));
    const tall = S(0.43, 0.62, u) * (1 - S(0.75, 0.87, u));
    const rb = L(0.05, 0.48, wide), H = 0.66 * tall, sh = 0.52 * wide, nl = neck * L(0.6, 0.26, tall);
    const top = H + sh + nl;
    const P = [[0.001, 0], [rb * 0.9, 0], [rb, 0.07 * wide], [rb, 0.07 * wide + H], [0.05, 0.07 * wide + H + sh], [0.05, max(top, 0.07 * wide + H + sh) + 0.002], [0.001, max(top, 0.07 * wide + H + sh) + 0.004]];
    const radAt = (y) => { for (let i = 1; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; if (y >= a[1] && y <= b[1] && b[1] > a[1]) return L(a[0], b[0], (y - a[1]) / (b[1] - a[1])); } return y < 0.1 ? rb : 0.05; };
    const at = (k, i) => { const a = FACE - SIDE / 2 + k * SIDE; return [P[i][0] * sin(a), P[i][1], P[i][0] * cos(a)]; };
    const pos = [], col = [], sweep = S(0.61, 0.8, u);
    for (let k = 0; k < N; k++) for (let i = 0; i < P.length - 1; i++) {
      const q = [at(k, i), at(k + 1, i), at(k + 1, i + 1), at(k, i), at(k + 1, i + 1), at(k, i + 1)];
      // the mirror flash runs round the faces one after another
      const flash = 0.75 * max(0, 1 - Math.abs(sweep * 8 - 1 - ((k + 2) % N)) / 1.4) * (sweep > 0 && sweep < 1 ? 1 : 0);
      const slope = i === 3 ? 1.18 : 1, c = SHADES[k].clone().multiplyScalar(slope).lerp(new THREE.Color('#ffffff'), flash);
      for (const v of q) { pos.push(...v); col.push(min(1, c.r), min(1, c.g), min(1, c.b)); }
    }
    body.geometry.dispose(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); body.geometry = g;
    body.visible = top > 0.02;
    let e = 0;
    for (let k = 0; k < N; k++) { for (const i of [1, 2, 3, 4]) place(edges[e++], at(k, i), at(k, i + 1), 0.016); for (const i of [2, 3]) place(edges[e++], at(k, i), at(k + 1, i), wide > 0.05 ? 0.014 : 0.001); }
    // hop when full grown
    const squash = bump(u, 0.615, 0.66) * 0.09 + bump(u, 0.725, 0.77) * 0.1;
    R.position.y = sin(Math.PI * S(0.645, 0.735, u)) * 0.2; R.scale.set(1 + squash, 1 - squash, 1 + squash);
    // the seed sits on the floor, then rides up on top
    const big = L(1.7, 1, neck);
    seed.position.set(0, max(top + 0.07 * neck, 0.13 * big) + bump(u, 0.01, 0.08) * 0.14, 0); seed.scale.setScalar(big); seed.rotation.y = FACE - Math.PI / 4;
    // one pair of eyes, one size, sliding from the seed down the neck on to the front face, and back up
    const k = S(0.3, 0.6, u) * (1 - S(0.77, 0.92, u));
    const y = L(seed.position.y, 0.07 + H * 0.75 + sh * 0.18, k);
    const out = L(0.12 * big, max(0.06, radAt(y) * 0.866 + 0.012), k);
    const f = [sin(FACE), cos(FACE)], t = [cos(FACE), -sin(FACE)];
    eyes.forEach((o, i) => { const d = i ? 0.11 : -0.11; o.position.set(f[0] * out + t[0] * d, y, f[1] * out + t[1] * d); o.rotation.y = FACE - Math.PI / 2; o.scale.set(1, blink(u, 0.05, 0.68, 0.9), 1); });
    const my = y - 0.16, mr = radAt(max(0.08, my)) * 0.866 + 0.02;
    mouth.position.set(mr * f[0], my, mr * f[1]); mouth.rotation.set(0, FACE, Math.PI); show(mouth, S(0.56, 0.62, u) * (1 - S(0.76, 0.8, u)));
    flaws.forEach((o, i) => { const q = S(0.12 + i * 0.022, 0.25 + i * 0.022, u), side = i % 2 ? 1 : -1; o.position.set(side * (0.05 + 0.6 * q) * 0.86, 0.14 + 0.08 * i + 0.22 * sin(Math.PI * q) - 0.1 * q, -side * (0.05 + 0.6 * q) * 0.5); o.rotation.z = q * 5 * side; show(o, sin(Math.PI * q) * 1.3); });
    glints.forEach((o, i) => show(o, bump(u, 0.64 + i * 0.035, 0.73 + i * 0.035)));
  } };
}
sketch('silicon-crystal-litho', crystal, 1.05, 0.86, 0, 8);

// ---------------------------------------------------------------- glass sponge with its two shrimp
function shrimp(p, c, c2) {
  const g = grp(p), bob = grp(g);
  ball(bob, c, 0.125, 0, 0, 0, 1.1, 1, 0.95);
  ball(bob, c2, 0.1, -0.12, -0.01, 0); ball(bob, c, 0.08, -0.205, -0.055, 0); ball(bob, c2, 0.062, -0.25, -0.125, 0);
  const fan = grp(bob, -0.255, -0.18, 0); for (const z of [-0.6, 0, 0.6]) rod(fan, c, [0, 0.01, 0], [-0.035, -0.08, z * 0.12], 0.025, 0.045);
  const eyes = [-1, 1].map((k) => { const e = eye(bob, 0.062); e.position.set(0.085, 0.075, k * 0.068); e.rotation.y = -k * 0.45; return e; });
  const claws = [-1, 1].map((k) => { const a = grp(bob, 0.05, -0.05, k * 0.08); rod(a, c2, [0, 0, 0], [-0.04, -0.02, k * 0.13], 0.03); const h = grp(a, -0.04, -0.02, k * 0.15); ball(h, c, 0.055, 0, 0, 0, 1.2, 0.9, 0.9); ball(h, c, 0.03, 0.065, 0.025, 0, 1.5, 0.7, 0.8); ball(h, c, 0.03, 0.065, -0.025, 0, 1.5, 0.7, 0.8); return a; });
  const feelers = [-1, 1].map((k) => { const f = grp(bob, 0.07, 0.11, k * 0.04); tube(f, c2, [[0, 0, 0], [-0.06, 0.065, k * 0.04], [-0.19, 0.08, k * 0.07]], 0.012); return f; });
  return { g, bob, eyes, claws, fan, feelers };
}
function sponge() {
  const G = new THREE.Group(), R = grp(G);
  const GLASS = '#dcf3f0', DIM = '#8fc3c9', ROCK = '#5b4a6e';
  const Y0 = 0.14, HT = 1.56, N = 4, STEP = 0.33, A = Math.PI / (N * STEP), TC = -0.15, R0 = 0.79;
  const rad = (y) => L(0.3, R0, S(-0.1, 0.95, y)) - 0.04 * S(1.2, HT, y);
  const lean = (y) => 0.3 * (y / HT) ** 2 - 0.12; // the horn curves over, as the real one does
  const LX = 0.85, LZ = -0.52; // screen right
  const camA = 1.02; // the angle round the tube that faces the camera
  for (let k = 0; k < N; k++) for (const d of [1, -1]) {
    // each strand in short pieces, so the far side can be dimmer than the near one
    const at = (y) => { const th = TC + Math.PI / N + (TAU * k) / N + d * A * (y - 3 * STEP); return [rad(y) * cos(th) + LX * lean(y), Y0 + y, rad(y) * sin(th) + LZ * lean(y), th]; };
    const n = 10; for (let i = 0; i < n; i++) { const q = [0, 0.5, 1].map((t) => at(((i + t) / n) * HT)); const far = cos(q[1][3] - camA) < -0.2; tube(R, far ? DIM : GLASS, q.map((v) => v.slice(0, 3)), far ? 0.011 : 0.021); }
  }
  for (const [y, r] of [[0, 0.03], [HT, 0.026]]) { const o = add(R, new THREE.TorusGeometry(rad(y), r, 8, 36), GLASS, LX * lean(y), Y0 + y, LZ * lean(y)); o.rotation.x = Math.PI / 2; }
  // the sieve lid over the top
  for (let k = 0; k < 4; k++) { const th = (k / 4) * Math.PI + 0.35, r = rad(HT), ox = LX * lean(HT), oz = LZ * lean(HT), y = Y0 + HT; tube(R, GLASS, [[ox + r * cos(th), y, oz + r * sin(th)], [ox + 0.5 * r * cos(th), y + 0.15, oz + 0.5 * r * sin(th)], [ox, y + 0.21, oz], [ox - 0.5 * r * cos(th), y + 0.15, oz - 0.5 * r * sin(th)], [ox - r * cos(th), y, oz - r * sin(th)]], 0.022); }
  { const o = add(R, new THREE.TorusGeometry(rad(HT) * 0.62, 0.02, 6, 28), GLASS, LX * lean(HT), Y0 + HT + 0.14, LZ * lean(HT)); o.rotation.x = Math.PI / 2; }
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, ox = LX * lean(HT), oz = LZ * lean(HT), r = rad(HT); rod(R, GLASS, [ox + r * cos(a), Y0 + HT, oz + r * sin(a)], [ox + (r + 0.1) * cos(a), Y0 + HT + 0.05, oz + (r + 0.1) * sin(a)], 0.022, 0.005); }
  // foot: a lump of rock with a beard of glassy root hairs
  const fx = LX * lean(0), fz = LZ * lean(0);
  ball(R, ROCK, 0.4, fx, 0.02, fz, 1.2, 0.3, 1.1); ball(R, ROCK, 0.18, fx - 0.4, 0.02, fz + 0.16, 1.2, 0.5, 1); ball(R, ROCK, 0.14, fx + 0.42, 0.01, fz - 0.12, 1.2, 0.5, 1);
  for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU + 0.2, l = i % 2 ? 0.5 : 0.62; tube(R, GLASS, [[fx + 0.24 * cos(a), Y0 + 0.14, fz + 0.24 * sin(a)], [fx + 0.4 * cos(a), 0.15, fz + 0.4 * sin(a)], [fx + l * cos(a + 0.25), 0.01, fz + l * sin(a + 0.25)]], 0.013); }
  G.userData.fit = { rad, lean, LX, LZ, Y0, HT, R };
  const a = shrimp(R, '#ffb03a', '#ff8a1f'), b = shrimp(R, '#ff5f86', '#ff86a3');
  a.g.scale.setScalar(1.15); b.g.scale.setScalar(1.15); G.userData.fit.shr = [a.g, b.g];
  const dirC = [cos(TC), sin(TC)], yC = Y0 + 3 * STEP;
  /** place a shrimp: r out along angle th, height y, heading hd round the vertical, nose up by pitch */
  const put = (s, r, th, y, hd, pitch = 0, roll = 0) => { s.g.position.set(r * cos(th), y, r * sin(th)); s.g.rotation.set(0, -hd, 0); s.bob.rotation.set(roll, 0, pitch); };
  const mix = (p, q, k) => p.map((v, i) => L(v, q[i], k));
  const RIGHT = [cos(-0.55), sin(-0.55)], FRONT = [cos(camA), sin(camA)]; // across the picture, and toward the camera
  return { G, tick(u) {
    const w = sin(u * TAU * 3), w2 = sin(u * TAU * 3 + 2);
    const axis = (h) => [LX * lean(h), Y0 + h, LZ * lean(h)];
    // the pink one: home low down; to the window; head and claws out, stuck; pops back; a cuddle on the right; home
    const C3 = axis(3 * STEP), at = (r) => [C3[0] + dirC[0] * r, C3[1], C3[2] + dirC[1] * r];
    const home = [axis(0.55)[0], Y0 + 0.55, axis(0.55)[2]];
    const gate = at(0.34), out = at(rad(3 * STEP) + 0.07);
    const C = axis(1.0), side = (d) => [C[0] + RIGHT[0] * d + FRONT[0] * 0.04, C[1], C[2] + RIGHT[1] * d + FRONT[1] * 0.04];
    let p = mix(home, gate, S(0.12, 0.23, u));
    p = mix(p, out, S(0.24, 0.32, u));
    const tug = env(u, 0.33, 0.36, 0.55, 0.58), heave = tug * sin((u - 0.33) * TAU * 16);
    p[0] += dirC[0] * 0.035 * heave; p[2] += dirC[1] * 0.035 * heave;
    p = mix(p, at(0.0).map((v, i) => (i === 1 ? v - 0.08 : v)), S(0.575, 0.65, u));
    const nuzzle = env(u, 0.77, 0.8, 0.87, 0.9), lean2 = nuzzle * 0.012 * (1 + sin(u * TAU * 12));
    p = mix(p, side(0.25 - lean2), S(0.67, 0.76, u));
    p = mix(p, home, S(0.92, 1, u));
    p[1] += 0.022 * w;
    // heading: straight out of the window; at the cuddle, toward its mate and half toward us
    let hd = L(2.3, TC, S(0.1, 0.22, u));
    hd = L(hd, 1.8, S(0.66, 0.75, u));
    hd = L(hd, 2.3, S(0.92, 1, u));
    b.g.position.set(...p); b.g.rotation.set(0, -hd, 0); b.bob.rotation.set(0, 0.22 * tug * sin(u * TAU * 8), 0.16 * tug * sin(u * TAU * 16) + 0.06 * w);
    // the orange one: waits above, comes down on the left to comfort it
    const up = [axis(1.31)[0] - RIGHT[0] * 0.36 + 0.06 * cos(u * TAU), Y0 + 1.31 + 0.015 * w2, axis(1.31)[2] - RIGHT[1] * 0.36 + 0.06 * sin(u * TAU)];
    const over = side(-0.32); over[1] = Y0 + 1.34;
    const near = side(-0.25 + lean2);
    let q = mix(up, over, env(u, 0.715, 0.78, 0.9, 0.98));
    q = mix(q, near, env(u, 0.775, 0.825, 0.875, 0.93));
    q[1] += 0.022 * w2 * (1 - env(u, 0.72, 0.8, 0.88, 0.93)) + 0.022 * w * env(u, 0.72, 0.8, 0.88, 0.93);
    let ha = L(0.3, 1.1, bump(u, 0.05, 0.6));
    ha = L(ha, 0.25, env(u, 0.66, 0.74, 0.9, 0.98));
    a.g.position.set(...q); a.g.rotation.set(0, -ha, 0); a.bob.rotation.set(0, 0, -0.35 * env(u, 0.36, 0.42, 0.56, 0.62) + 0.06 * w2);
    // claws folded in for the cuddle, so nobody is poked
    for (const [s, k] of [[a, env(u, 0.66, 0.75, 0.9, 0.97)], [b, env(u, 0.66, 0.75, 0.92, 0.98)]]) s.claws.forEach((c) => { c.scale.z = 1 - max(0.65 * k, s === b ? 0.3 * (env(u, 0.2, 0.24, 0.3, 0.34) + env(u, 0.55, 0.58, 0.64, 0.68)) : 0); });
    // the sponge sways a little and shudders while the pink one heaves
    R.rotation.z = 0.02 * sin(u * TAU) + 0.028 * tug * sin(u * TAU * 14);
    R.rotation.x = 0.014 * sin(u * TAU * 2);
    for (const [s, ph] of [[a, 0], [b, 1.7]]) {
      const busy = s === b ? tug : 0;
      s.fan.rotation.z = 0.35 * sin(u * TAU * (6) + ph) + 0.5 * busy * sin(u * TAU * 28);
      s.claws.forEach((c, i) => { c.rotation.x = (i ? 1 : -1) * 0.16 * sin(u * TAU * 5 + ph); c.rotation.y = 0.2 * sin(u * TAU * 4 + ph + i); });
      s.feelers.forEach((f, i) => { f.rotation.z = 0.2 * sin(u * TAU * 4 + ph + i); });
      s.eyes.forEach((e) => { e.scale.setScalar(1.12); e.scale.y *= blink(u, 0.1 + ph * 0.05, 0.66); });
    }
    // stuck: the pink one's claws reach out ahead of it and scrabble
    b.claws.forEach((c, i) => { c.rotation.y += (i ? 1 : -1) * env(u, 0.3, 0.36, 0.54, 0.58) * (1.25 + 0.35 * sin(u * TAU * 16 + i * 3)); });
  } };
}
sketch('glass-sponge-vmm', sponge, 1.16, 0.9, 0, 8);

// ---------------------------------------------------------------- siphonophore
function siphonophore() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; // swim across the picture
  const STEM = '#ff8a1f', CLEAR = '#9fdcff', WARM = '#ffd000', RIM = '#4f8fe0', CRUMB = '#c6ff5a';
  const stemY = (x, u) => 0.93 + 0.42 * x + 0.065 * sin(x * 3.2 + u * TAU * 2);
  const stem = Array.from({ length: 16 }, () => add(R, new THREE.CylinderGeometry(0.04, 0.04, 1, 8), STEM));
  // the float at the front, and its lookout
  const head = grp(R); const headMat = own(ball(head, STEM, 0.1, 0, 0, 0, 1.35, 1, 1)); ball(head, '#ffd08a', 0.05, 0.12, 0.02, 0);
  const lookEyes = [-1, 1].map((k) => { const e = eye(head, 0.06); e.position.set(0.075, 0.075, k * 0.065); e.rotation.y = -k * 0.6; return e; });
  // four swimming bells, all the same fellow, above and below in turn
  const bells = Array.from({ length: 4 }, (_, i) => {
    const g = grp(R), side = i % 2 ? -1 : 1, b = grp(g);
    const prof = [[0.19, -0.2], [0.145, -0.13], [0.152, -0.02], [0.155, 0.06], [0.125, 0.14], [0.07, 0.2], [0.001, 0.235]].map(([r, y]) => new THREE.Vector2(r, y));
    const shell = add(b, new THREE.LatheGeometry(prof, 20), CLEAR); shell.rotation.z = -Math.PI / 2; const mat = own(shell); mat.transparent = true; mat.opacity = 0.85;
    const lip = add(b, new THREE.TorusGeometry(0.185, 0.022, 8, 24), RIM, -0.2, 0, 0); lip.rotation.y = Math.PI / 2; const lipMat = own(lip);
    ball(b, '#24416e', 0.165, -0.185, 0, 0, 0.18, 1, 1); b.rotation.y = 0.2;
    ball(b, '#ffffff', 0.035, 0.07, 0.1, 0.12, 1.5, 0.8, 0.6);
    rod(g, STEM, [0, -side * 0.24, side * 0.015], [0, -side * 0.1, 0], 0.03);
    const eyes = [-1, 1].map((k) => { const e = eye(b, 0.055); const a = k * 0.42; e.position.set(0.165 * cos(1.45 + a), 0.0, 0.165 * sin(1.45 + a)); e.rotation.y = -(1.45 + a); return e; });
    return { g, b, mat, lipMat, eyes, side, x: 0.62 - i * 0.325 };
  });
  // the fisher at the back: a frilly orange one with long lines
  const fisher = grp(R); const fishMat = own(ball(fisher, STEM, 0.13, 0, 0, 0));
  const MA = 1.1, mouth = grp(fisher, 0.102 * cos(MA), -0.098, 0.102 * sin(MA)); mouth.rotation.y = -MA; ball(mouth, INK, 0.075, 0, 0, 0, 0.35, 1, 1.15);
  const lump = grp(R); ball(lump, CRUMB, 0.1, 0, 0, 0, 1.15, 1, 1); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; ball(fisher, i % 2 ? '#ffb24a' : '#ff6a2a', 0.07, 0.085 * cos(a) - 0.02, 0.085 * sin(a), 0.035 * cos(a * 2)); }
  const fe = [-1, 1].map((k) => { const e = eye(fisher, 0.055); e.position.set(0.19 * cos(1.1 + k * 0.42), 0.02, 0.19 * sin(1.1 + k * 0.42)); e.rotation.y = -(1.1 + k * 0.42); return e; });
  const line = (n, r, c) => Array.from({ length: n }, () => add(R, new THREE.CylinderGeometry(r, r, 1, 6), c));
  const lines = [line(12, 0.022, '#ffb24a'), line(12, 0.018, '#ff8a4a'), line(12, 0.018, '#ff8a4a')];
  const tips = lines.map(() => ball(R, '#ff5a2a', 0.038, 0, 0, 0));
  const crumb = grp(R); crumb.userData.detached = true; ball(crumb, CRUMB, 0.085, 0, 0, 0); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; rod(crumb, CRUMB, [0, 0, 0], [0.14 * cos(a), 0.14 * sin(a), 0], 0.022, 0.006); }
  const UP = new THREE.Vector3(0, 1, 0), V = new THREE.Vector3();
  const place = (o, p, q) => { V.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]); const n = max(1e-4, V.length()); o.position.set((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2); o.quaternion.setFromUnitVectors(UP, V.normalize()); o.scale.set(1, n * 1.08, 1); };
  return { G, tick(u) {
    const X0 = -0.85, X1 = 0.99;
    for (let i = 0; i < stem.length; i++) { const x = L(X0, X1, i / stem.length), x2 = L(X0, X1, (i + 1) / stem.length); place(stem[i], [x, stemY(x, u), 0], [x2, stemY(x2, u), 0]); }
    head.position.set(X1 + 0.02, stemY(X1, u), 0); head.rotation.z = 0.12 * sin(u * TAU * 2 + 1);
    fisher.position.set(X0, stemY(X0, u), 0);
    // the fisher's long line: hangs, reaches for the crumb, curls it up to its mouth
    const fy = stemY(X0, u);
    const reach = env(u, 0.2, 0.3, 0.33, 0.45), haul = S(0.33, 0.45, u);
    const spot = [-0.55, 0.12, 0.12];
    const mouth3 = [X0 + 0.2 * cos(MA), fy - 0.085, 0.2 * sin(MA)];
    lines.forEach((segs, j) => {
      const sway = 0.07 * sin(u * TAU * 3 + j * 2.1);
      let end = [X0 - 0.14 - 0.17 * j + sway, max(0.04, fy - (j ? 0.4 + 0.08 * j : 0.5)), (j - 1) * 0.12];
      let mid = [X0 - 0.03 - 0.08 * j - sway, fy - 0.33, (j - 1) * 0.08];
      if (!j) { // the catching line
        end = end.map((v, i) => L(v, spot[i], reach));
        end = end.map((v, i) => L(v, mouth3[i] + [0.06, -0.06, 0.04][i], env(u, 0.33, 0.45, 0.5, 0.62)));
        mid = mid.map((v, i) => L(v, [X0 - 0.2, fy - 0.35, 0.08][i], env(u, 0.33, 0.4, 0.45, 0.55)));
      }
      const at = (t) => [0, 1, 2].map((i) => (1 - t) ** 2 * [X0 + 0.02, fy - 0.1, 0.06][i] + 2 * t * (1 - t) * mid[i] + t * t * end[i]);
      segs.forEach((o, i) => place(o, at(i / segs.length), at((i + 1) / segs.length)));
      tips[j].position.set(...end); tips[j].scale.setScalar(j ? 1 : 1.35);
    });
    // the crumb: drifts in, is caught, goes up to the mouth and is eaten
    const drift = S(0.02, 0.3, u);
    if (u < 0.33) crumb.position.set(L(-1.25, spot[0], drift), spot[1] + 0.12 * sin(drift * 9) * (1 - drift), 0.14);
    else crumb.position.set(...[0, 1, 2].map((i) => L([spot[0], spot[1], 0.14][i], mouth3[i] + [0.03, 0, 0.04][i], haul)));
    crumb.rotation.z = u * TAU * 2;
    show(crumb, S(0.02, 0.1, u) * (1 - S(0.455, 0.495, u)));
    { const o = S(0.34, 0.4, u) * (1 - S(0.49, 0.52, u)); mouth.scale.set(1, max(0.001, o), max(0.001, o)); mouth.visible = o > 0.02; }
    // the meal goes forward along the stem, one member at a time: fisher, then each bell in order, then the lookout
    const T0 = 0.49, DT = 0.068;
    const meal = (k) => env(u, T0 + k * DT, T0 + k * DT + 0.012, T0 + (k + 1) * DT - 0.012, T0 + (k + 1) * DT);
    const all = env(u, 0.915, 0.94, 0.965, 0.995);
    const stops = [X0, ...bells.map((bl) => bl.x).reverse(), X1];
    const gone = min(5, max(0, (u - T0) / DT - 0.5)), seg = min(4, Math.floor(gone)), lk = L(stops[seg], stops[seg + 1], S(0.1, 0.9, gone - seg));
    lump.position.set(lk, stemY(lk, u), 0.05); show(lump, S(0.51, 0.54, u) * (1 - S(T0 + 5.5 * DT, T0 + 6 * DT, u)));
    const paint = (mat, base, f) => mat.color.set(base).lerp(new THREE.Color(WARM), f);
    fisher.scale.setScalar(1 + 0.3 * meal(0) + 0.08 * all); fisher.rotation.z = 0.18 * sin(u * TAU * 3) * (1 - env(u, 0.3, 0.36, 0.48, 0.54));
    paint(fishMat, STEM, max(meal(0), all));
    bells.forEach((bl, i) => {
      const order = 4 - i, f = max(meal(order), all); // the hindmost bell is i 3, first after the fisher
      // pumping one after another, never all at once
      const beat = max(0, sin(u * TAU * 6 - order * 1.3)) ** 2;
      const y = stemY(bl.x, u) + bl.side * (0.24 + 0.035 * f);
      bl.g.position.set(bl.x, y, bl.side * -0.015);
      const s = 1.2 + 0.28 * meal(order) + 0.1 * all;
      bl.b.scale.set(s * (1 - 0.11 * beat), s * (1 + 0.07 * beat), s * (1 + 0.07 * beat));
      bl.b.rotation.z = bl.side * (0.3 + 0.08 * beat);
      paint(bl.mat, CLEAR, f); paint(bl.lipMat, RIM, f * 0.6);
      bl.eyes.forEach((e) => { e.scale.y = (1 - 0.82 * f) * blink(u, 0.08 + i * 0.035, 0.36); });
    });
    const hf = max(meal(5), all);
    head.scale.setScalar(1.3 + 0.45 * meal(5) + 0.1 * all); paint(headMat, STEM, hf);
    lookEyes.forEach((e) => { e.scale.y = (1 - 0.8 * hf) * blink(u, 0.15); });
    fe.forEach((e) => { e.scale.y = (1 - 0.8 * max(meal(0), all)) * blink(u, 0.13, 0.82); });
    R.position.set(0.1 * sin(u * TAU) + 0.1, 0.06 * sin(u * TAU * 2), 0);
  } };
}
sketch('siphonophore-kernel-sched', siphonophore, 1.18, 0.9, 0, 8);
