// Set e6, kernel: hen, lantern (from d4/src-c2.js), raccoon, heron (d4), dormouse (d4), glass cat (a4), mended as work.json says.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { reload, zed } from '../lib/signs.js';

// ---- shared
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
/** eased path through keys [u, value or [x,y,z]] */
const kf = (u, keys) => { let i = 0; while (i < keys.length - 2 && u >= keys[i + 1][0]) i++; const [a, va] = keys[i], [b, vb] = keys[i + 1], k = S(a, b, u); return Array.isArray(va) ? va.map((v, j) => L(v, vb[j], k)) : L(va, vb, k); };
const blink = (u, secs, ...at) => 1 - 0.9 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.1));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const len = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, len, 1); }
const pop = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const own = (o) => { o.material = o.material.clone(); return o; };
const C = (c) => new THREE.Color(c);
const loose = (g) => { g.userData.detached = true; return g; };
const stage = (yaw = -0.4) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return [G, R]; };
const ring = (p, c, R, r, x, y, z, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);
const eye = (p, x, y, z, r, white = PALE) => { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0); const q = ball(e, INK, r * 0.52, 0, 0, r * 0.66); e.userData.look = (dx, dy) => q.position.set(dx * r * 0.55, dy * r * 0.55, r * 0.68); return e; };
/** an eye that looks along +x */
const sideEye = (p, x, y, z, r) => { const w = grp(p, x, y, z); w.rotation.y = Math.PI / 2; return eye(w, 0, 0, 0, r); };
function sleeper() {
  const [G, R] = stage(-0.0), ST = '#9aa3b8', ST2 = '#6d7690', ST3 = '#c3cadb';
  R.rotation.y = 0.35;
  bx(R, ST2, 0.95, 0.16, 0.7, 0, 0.08, 0); bx(R, ST, 0.7, 0.12, 0.55, 0, 0.22, 0);
  const post = loose(grp(R)); rod(post, ST, [0, -0.22, 0], [0, 0.22, 0], 0.23, 0.2);
  const head = loose(grp(R)); bx(head, ST, 0.98, 0.72, 0.56, 0, 0, 0); bx(head, ST2, 1.08, 0.09, 0.64, 0, -0.39, 0);
  const eyes = [-0.23, 0.23].map((x) => {
    const shut = grp(head, x, 0.1, 0.3); tube(shut, INK, [[-0.15, 0.04, 0], [0, -0.06, 0.01], [0.15, 0.04, 0]], 0.03);
    const open = grp(head, x, 0.1, 0.29); bx(open, '#ffe27a', 0.32, 0.27, 0.03, 0, 0, 0); const q = bx(open, INK, 0.11, 0.12, 0.03, 0, 0, 0.025); return { shut, open, q };
  });
  const mouth = bx(head, INK, 0.34, 0.05, 0.04, 0, -0.19, 0.285);
  const cap = loose(grp(R)); rod(cap, ST2, [0, -0.1, 0], [0, 0.12, 0], 0.72, 0.3); rod(cap, ST3, [0, -0.14, 0], [0, -0.1, 0], 0.74); rod(cap, ST, [0, 0.12, 0], [0, 0.2, 0], 0.16); ball(cap, ST3, 0.12, 0, 0.25, 0);
  const bell = grp(cap, 0.66, -0.12, 0.15); rod(bell, ST2, [0, 0, 0], [0, -0.13, 0], 0.02); rod(bell, '#ffd84a', [0, -0.37, 0], [0, -0.11, 0], 0.17, 0.06); ball(bell, '#ffd84a', 0.065, 0, -0.11, 0); ball(bell, '#a86a2a', 0.055, 0, -0.39, 0);
  const rings = [0, 1].map((i) => loose(ring(R, '#fff2a0', 0.25 + 0.11 * i, 0.022, 0.66, 1.2, 0.2)));
  const pebbles = [[0.03, [-1.3, 1.6, 0.3], [-0.55, 1.62, 0.3], [-1.05, 0.17, 0.6]], [0.14, [1.35, 1.3, 0.3], [0.56, 1.15, 0.32], [1.1, 0.17, 0.55]], [0.25, [-1.15, 1.95, 0.2], [-0.2, 1.86, 0.25], [-0.62, 0.17, 0.8]]].map(([t, a, b, c]) => { const g = loose(grp(R)); rod(g, '#e0362e', [0, 0, -0.045], [0, 0, 0.045], 0.2); for (const a of [1, -1]) bx(g, '#ffffff', 0.25, 0.065, 0.04, 0, 0, 0.06).rotation.z = a * TAU / 8; return { g, t, a, b, c }; });
  const all = [post, head, cap], base = R.children.filter((o) => o.isMesh), cloud = [[0, 0.95, 0.55, 0.62], [-0.5, 0.75, 0.6, 0.5], [0.5, 0.8, 0.6, 0.52], [-0.32, 1.4, 0.55, 0.52], [0.36, 1.45, 0.5, 0.52], [0, 0.4, 0.75, 0.5], [-0.55, 0.35, 0.7, 0.36], [0.55, 0.35, 0.7, 0.36], [0, 1.75, 0.4, 0.4]].map(([x, y, z, r]) => { const g = loose(grp(R, x, y, z)); ball(g, '#e4e8f2', r, 0, 0, 0); return { g, x, y }; });
  const Z = [0, 1, 2].map(() => { const g = loose(grp(G)); g.rotation.set(-0.3, 0.55, 0, 'YXZ'); zed(g, '#9fd0ff', 0.44); return g; });
  const LIT = C('#ffe27a'), OUT = C('#2a2c3a'); eyes.forEach(({ open }) => { own(open.children[0]); });
  return { G, tick(u) {
    const old = u < 0.745, eyesOpen = old ? S(0.5, 0.54, u) : 1 - S(0.92, 0.965, u), wake = eyesOpen, br = sin(u * TAU * 4) * (1 - wake);
    const knock = pebbles.reduce((a, c) => a + bump(u, c.t + 0.06, c.t + 0.12), 0), hit = bump(u, 0.645, 0.7);
    const up = old ? 1 : S(0.765, 0.835, u) + 0.12 * bump(u, 0.81, 0.87);   // a new one grows where the old one stood
    post.position.set(0, 0.49 * up, 0); post.scale.setScalar(max(0.001, up));
    head.position.set(0, (1.1 + 0.02 * br) * up, 0); head.rotation.z = 0.07 * (1 - wake) + 0.02 * knock; head.scale.set(up * (1 + 0.02 * br) + 0.001, up * (1 + 0.035 * br) + 0.001, up + 0.001);
    cap.position.set(0, (1.56 + 0.05 * br + 0.06 * wake + 0.1 * hit) * up, 0); cap.scale.setScalar(max(0.001, up)); cap.rotation.z = 0.07 * (1 - wake) - 0.05 * knock;
    base.forEach((o) => o.scale.setScalar(max(0.001, up))); base[0].position.y = 0.08 * up; base[1].position.y = 0.22 * up;
    [...all, ...base].forEach((o) => { o.visible = up > 0.03; });
    const ringing = env(u, 0.42, 0.44, 0.53, 0.58);
    bell.rotation.z = 0.75 * ringing * sin(u * TAU * 30) + 0.04 * sin(u * TAU * 4);
    rings.forEach((r, i) => pop(r, env(u, 0.43 + 0.03 * i, 0.47 + 0.03 * i, 0.52, 0.56)));
    { const on = 1 - S(0.42, 0.46, u) + S(0.965, 1, u); Z.forEach((g, i) => { const f = (u * 4 + i / 3) % 1; g.position.set(0.7 + 0.45 * f, 1.84 + 0.26 * f, 0.3); pop(g, on * sin(Math.PI * f) * (0.7 + 0.5 * f)); }); }
    const down = old ? S(0.56, 0.59, u) : 0, dark = old ? S(0.68, 0.7, u) : 0;
    eyes.forEach(({ shut, open, q }, i) => { pop(shut, 1 - S(0, 0.6, wake)); open.visible = wake > 0.05; open.scale.set(S(0, 0.5, wake) + 1e-3, wake * blink(u, 7, 0.875) + 1e-3, S(0, 0.5, wake) + 1e-3); q.position.set((i ? -0.05 : 0.05) * down, -0.02 - 0.065 * down, 0.025); open.children[0].material.color.copy(LIT).lerp(OUT, dark); });
    mouth.scale.set(1 - 0.35 * down, 1 + 1.6 * down, 1);
    // the orders bounce off the sleeper and wait at its foot; once it is awake they jump up and take hold
    pebbles.forEach((c, i) => { const s = 0.635 + 0.012 * i, fly = S(c.t, c.t + 0.09, u), after = S(c.t + 0.09, c.t + 0.18, u), go = S(s, s + 0.045, u); let p = L3(c.a, c.b, fly); p[1] += 0.2 * sin(Math.PI * fly); p = L3(p, c.c, after); p[1] += 0.35 * sin(Math.PI * after); p = L3(p, [[-0.3, 0.85, 0.42], [0.32, 0.85, 0.42], [0, 1.28, 0.42]][i], go); p[1] += 0.3 * sin(Math.PI * go); p[2] += 0.25 * sin(Math.PI * go); c.g.position.set(...p); c.g.rotation.set(-0.25, 0.2, 0.3 * sin(u * 50) * (1 - after)); pop(c.g, u < 0.74 ? S(c.t, c.t + 0.03, u) : 0); });
    cloud.forEach(({ g, x, y }, i) => { const k = env(u, 0.685 + 0.002 * i, 0.72, 0.76, 0.805) * 1.15; pop(g, k > 0.22 ? k : 0); const o = S(0.755, 0.805, u); g.position.set(x * (1 - 0.9 * o), L(y, 1.55 + 0.15 * (y - 1), o), g.position.z); });
  } };
}


// ================= kernel: a blue walker that changes a bad leg without stopping
function panicHen() {
  const [G, R] = stage(-0.4), RED = '#b8503a', DR = '#8a3428', LEG = '#e0a040';
  const P = grp(R);
  const feet = [0.2, -0.2].map((z) => { const f = loose(grp(R, 0, 0.05, z)); ball(f, LEG, 0.07, 0, 0, 0, 1, 0.8, 1); for (const dz of [-0.09, 0, 0.09]) rod(f, LEG, [0, 0, 0], [0.19, -0.02, dz], 0.028); return f; });
  const legs = [0, 1].map(() => link(R, LEG, 0.04));
  const body = grp(P, 0, 0.66, 0); ball(body, RED, 0.45, 0, 0, 0, 1.12, 0.95, 0.9); for (const k of [-1, 0, 1]) rod(body, DR, [-0.36, 0.12, k * 0.08], [-0.74, 0.46 - 0.08 * Math.abs(k), k * 0.22], 0.1, 0.02);
  const wings = [-1, 1].map((k) => { const g = grp(body, 0.05, 0.08, k * 0.39); ball(g, DR, 0.27, -0.08, -0.06, 0, 1.2, 0.75, 0.3); return { g, k }; });
  const neck = grp(body, 0.3, 0.2, 0); rod(neck, RED, [0, 0, 0], [0.14, 0.32, 0], 0.19, 0.15);
  const head = grp(neck, 0.16, 0.4, 0); ball(head, RED, 0.22, 0, 0, 0); rod(head, LEG, [0.16, -0.02, 0], [0.4, -0.08, 0], 0.09, 0.01); ball(head, DR, 0.06, 0.15, -0.17, 0, 0.8, 1.5, 0.6);
  const es = [sideEye(head, 0.14, 0.05, 0.14, 0.085), sideEye(head, 0.14, 0.05, -0.14, 0.085)];
  const lamps = [-1, 1].map((k) => { const s = grp(head, -0.02, 0.17, k * 0.09); s.rotation.x = k * 0.42; rod(s, INK, [0, 0, 0], [0, 0.22, 0], 0.025); const b = own(ball(s, '#2a6a44', 0.1, 0, 0.27, 0)); const halo = loose(ring(s, '#8affb0', 0.15, 0.022, 0, 0.27, 0)); halo.rotation.y = 0.9; return { s, b, halo }; });
  const mats = new Map(); R.traverse((o) => { if (!o.isMesh || lamps.some((l) => l.b === o)) return; const h = '#' + o.material.color.getHexString(); if (![RED, DR, LEG].includes(h)) return; if (!mats.has(h)) mats.set(h, o.material.clone()); o.material = mats.get(h); });
  const paint = [...mats].map(([h, mat]) => ({ mat, on: C(h), off: C({ [RED]: '#8d93a3', [DR]: '#666c7e', [LEG]: '#a9adb8' }[h]) }));
  const sign = loose(grp(G, 1.12, 1.74, 0)); sign.rotation.set(-0.3, 0.55, 0, 'YXZ'); const arrow = reload(sign, '#ffffff', 0.68);
  return { G, tick(u) {
    const T = 7, t = u * T;
    const walk = env(t, 0, 0.2, 1.7, 1.85), frozen = S(1.68, 1.8, t) * (1 - S(5.75, 6.2, t));       // stopped dead for four seconds
    const grey = S(1.75, 2.0, t) * (1 - S(5.0, 5.9, t)); paint.forEach(({ mat, on, off }) => mat.color.copy(on).lerp(off, grey)); // the colour goes, and comes back with the turning arrow
    const peck = bump(t, 0.15, 0.8) + bump(t, 0.9, 1.55), jolt = t > 1.7 ? sin((t - 1.7) * 38) * Math.exp(-(t - 1.7) * 7) : 0;
    const ph = sin(min(t, 1.8) * TAU * 1.25);
    feet.forEach((f, i) => { const s = i ? -ph : ph, lift = max(0, s) * walk + (i === 0 ? 0.95 * frozen : 0); f.position.set(0.02 + 0.14 * s * walk + (i === 0 ? 0.2 * frozen : 0), 0.05 + 0.2 * lift, i ? -0.2 : 0.2); place(legs[i], [0, 0.34, i ? -0.18 : 0.18], [f.position.x, f.position.y, f.position.z]); f.rotation.z = -0.5 * (i === 0 ? frozen : 0); });
    const breathe = sin(TAU * u * 10) * (1 - frozen);
    body.position.y = 0.66 + 0.02 * breathe + 0.03 * Math.abs(ph) * walk; body.rotation.z = -0.22 * peck + 0.1 * frozen; body.rotation.x = 0.1 * jolt;
    neck.rotation.z = -1.35 * peck + 0.16 * frozen - 0.07 * ph * walk; head.rotation.z = 0.45 * peck; head.rotation.x = 0.15 * jolt;
    wings.forEach(({ g, k }) => { g.rotation.x = -k * (0.02 * breathe + 0.5 * frozen); });
    es.forEach((e) => { e.scale.setScalar(1 + 0.35 * frozen); e.scale.y *= blink(u, T, 0.12, 0.925); e.userData.look(0, 0); });
    const beat = frozen * (1 - S(5.0, 5.3, t)) * S(0.25, 0.75, 0.5 - 0.5 * cos((t - 1.8) * TAU / 0.6)); // both lamps together
    lamps.forEach(({ b, halo }) => { b.material.color.copy(C('#2a6a44')).lerp(C('#d8ffd0'), beat); b.scale.setScalar(1 + 0.5 * beat); pop(halo, beat * 1.3); });
    // the restart: the arrow goes round and she comes back to life
    pop(arrow, env(t, 4.6, 4.85, 6.2, 6.45)); arrow.visible = arrow.scale.x > 0.15; arrow.rotation.z = -TAU * 2 * S(4.7, 6.2, t);
  } };
}

export { sleeper, panicHen };
