// Set d5: the kernel-entry and kernel-vfs critters that got a symbol. Copied from c2 and a4, then changed. See judged.json.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, reload, outline, tick as tickSign, cross, star, lock, arrow, bang, pop as popK, show as showK } from '../lib/signs.js';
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
const leaves = (p) => ['#e8943a', '#d8b848', '#c8603a'].map((c) => { const g = loose(grp(p)); ball(g, c, 0.09, 0, 0, 0, 1.4, 0.3, 0.9); rod(g, c, [-0.1, 0, 0], [-0.19, 0, 0], 0.012); return g; });
const blow = (ls, u, a, b, x0, x1, ys) => ls.forEach((g, i) => { const k = S(a + 0.025 * i, b + 0.025 * i, u); g.position.set(L(x0, x1, k), ys[i] + 0.12 * sin(k * 9 + i), 0.45 - 0.2 * i); g.rotation.set(k * 7, k * 4, k * 9 + i); pop(g, sin(Math.PI * k) * 1.3); });


const puff = (p, c = '#d6d2e6') => { const g = loose(grp(p)); ball(g, c, 0.11, 0, 0, 0); ball(g, c, 0.085, 0.11, -0.03, 0.02); ball(g, c, 0.08, -0.1, -0.02, 0.03); return g; };
// a question mark, about 1 unit tall
const query = (p, c) => { const g = loose(grp(p)); tube(g, c, [[-0.24, 0.22, 0], [-0.17, 0.42, 0], [0.05, 0.48, 0], [0.24, 0.34, 0], [0.2, 0.14, 0], [0.02, 0.01, 0], [0, -0.17, 0]], 0.095); for (const q of [[-0.24, 0.22], [0, -0.17]]) ball(g, c, 0.095, q[0], q[1], 0); ball(g, c, 0.12, 0, -0.43, 0); return g; };

function twoHat() {
  const [G, R] = stage(0.42), SHELL = '#d8dce8', BLUE = '#3a78e0', REDC = '#e0483c';
  bx(R, '#ffd23a', 0.12, 0.02, 0.85, 0.07, 0.01, 0);
  const P = loose(grp(R));
  const feet = [0.22, -0.22].map((z) => ball(P, '#343844', 0.13, 0, 0.07, z, 1.3, 0.55, 1));
  const body = grp(P, 0, 0.1, 0); body.rotation.y = -0.55; ball(body, SHELL, 0.4, 0, 0.4, 0); ball(body, '#20303c', 0.27, 0.2, 0.45, 0, 0.8, 0.6, 1.05);
  const es = [-0.11, 0.11].map((z) => ball(body, '#7dfce8', 0.065, 0.41, 0.46, z, 0.5, 1.2, 1));
  const cap = grp(body, 0, 0.77, 0); const c1 = own(ball(cap, BLUE, 0.31, 0, 0, 0, 1, 0.75, 1)), c2 = own(bx(cap, BLUE, 0.3, 0.05, 0.46, 0.32, 0.0, 0)); const knob = ball(cap, PALE, 0.07, 0, 0.25, 0);
  const GOLD = '#ffd23a', crown = grp(body, 0, 0.73, 0); add(crown, new THREE.CylinderGeometry(0.31, 0.27, 0.17, 20, 1, true), GOLD, 0, 0.085, 0); ring(crown, '#e09a1a', 0.275, 0.028, 0, 0.01, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU, x = cos(a) * 0.28, z = sin(a) * 0.28; add(crown, new THREE.ConeGeometry(0.1, 0.24, 8), GOLD, x, 0.27, z); ball(crown, GOLD, 0.05, x, 0.4, z); }
  ball(crown, '#e0483c', 0.065, 0.3, 0.085, 0, 0.6, 1, 1);
  const gleams = [[0.0, 1.42], [0.18, 1.7], [0.98, 1.52]].map(([x, y]) => { const f = face(G, x, y, 0.3); star(f, '#fff6b0', 0.3, 0, 0, 4, 0.12); return f; });
  return { G, tick(u) {
    const x = kf(u, [[0, -0.82], [0.02, -0.82], [0.22, -0.42], [0.27, -0.42], [0.39, 0.52], [0.64, 0.52], [0.76, -0.42], [0.8, -0.42], [0.98, -0.82], [1, -0.82]]);
    const trot = env(u, 0.01, 0.04, 0.2, 0.23) + env(u, 0.81, 0.84, 0.95, 0.99), step = sin(u * TAU * 22) * trot;
    const h1 = S(0.27, 0.39, u), h2 = S(0.64, 0.76, u), jump = 0.34 * (sin(Math.PI * h1) + sin(Math.PI * h2));
    const squat = bump(u, 0.22, 0.29) + bump(u, 0.38, 0.45) + bump(u, 0.59, 0.66) + bump(u, 0.75, 0.82);
    const bow = env(u, 0.45, 0.5, 0.54, 0.59), br = sin(u * TAU * 6);
    P.position.set(x, max(0, jump), 0);
    feet.forEach((f, i) => { const s = i ? step : -step; f.position.set(0.13 * s, 0.07 + 0.13 * max(0, s), i ? -0.22 : 0.22); });
    body.scale.set(1 + 0.1 * squat, 1 - 0.14 * squat + 0.015 * br, 1 + 0.1 * squat); body.rotation.z = -0.45 * bow - 0.06 * trot;
    const k1 = S(0.29, 0.38, u), k2 = S(0.66, 0.75, u), red = k1 - k2;
    const isCrown = red > 0.5; pop(cap, isCrown ? 2 - 2 * red : 1 - 2 * red); pop(crown, isCrown ? (2 * red - 1) * 1.18 : 0);
    crown.position.y = 0.73 + 0.24 * sin(Math.PI * k1) + 0.24 * sin(Math.PI * k2); crown.rotation.y = TAU * (k1 + k2);
    gleams.forEach((g, i) => showK(g, popK(0.38 + 0.03 * i, 0.5 + 0.03 * i, u)));
    cap.position.y = 0.77 + 0.24 * (sin(Math.PI * k1) + sin(Math.PI * k2)); cap.rotation.x = TAU * k1 + TAU * k2;
    es.forEach((e) => e.scale.set(0.5, 1.2 * blink(u, 7, 0.14, 0.9) * (1 - 0.8 * bow), 1));
  } };
}

function toad() {
  const [G, R] = stage(-0.85), GR = '#7aa84a', DG = '#557a34', BELLY = '#d8d890';
  const body = grp(R);
  ball(body, GR, 0.6, -0.2, 0.55, 0, 0.95, 0.9, 1.05); ball(body, BELLY, 0.42, 0.04, 0.34, 0, 0.8, 0.7, 1);
  for (const z of [-0.55, 0.55]) { ball(body, DG, 0.27, -0.3, 0.22, z, 1.2, 0.85, 0.75); ball(body, DG, 0.12, 0.06, 0.06, z, 2, 0.5, 1); ball(body, DG, 0.11, 0.42, 0.06, z * 0.6, 1.5, 0.55, 1); rod(body, DG, [0.1, 0.42, z * 0.62], [0.42, 0.08, z * 0.6], 0.075); }
  // the mouth: a dark doorway with three bars; a lower lip rises to shut it
  bx(body, '#2a1020', 0.12, 0.34, 0.74, 0.32, 0.66, 0);
  for (const z of [-0.2, 0, 0.2]) rod(body, '#e8d8a0', [0.4, 0.49, z], [0.4, 0.83, z], 0.028);
  bx(body, DG, 0.2, 0.07, 0.82, 0.34, 0.85, 0); const jaw = grp(body, 0.36, 0.47, 0); const lip = bx(jaw, DG, 0.18, 1, 0.8, 0, 0.5, 0);
  const eyes = [-0.27, 0.27].map((z) => { ball(body, GR, 0.19, 0.06, 1.03, z); return sideEye(body, 0.17, 1.08, z, 0.14); });
  const fly = (square) => { const g = loose(grp(R)); if (square) bx(g, '#ff7a5a', 0.24, 0.24, 0.24, 0, 0, 0); else ball(g, '#7ad8ff', 0.075, 0, 0, 0); const w = [-1, 1].map((k) => { const h = grp(g, -0.02, square ? 0.13 : 0.06, 0); ball(h, PALE, 0.09, 0, 0.02, k * 0.08, 0.8, 0.25, 1); return { h, k }; }); return { g, w }; };
  const rounds = [fly(false), fly(false)], sq = fly(true);
  const no = face(G, 1.1, 1.32, 0.37); cross(no, '#ff4a3a', 0.62);
  return { G, tick(u) {
    const br = sin(u * TAU * 5), gulp = bump(u, 0.2, 0.27) + bump(u, 0.4, 0.47), bonk = bump(u, 0.6, 0.66), shut = S(0.67, 0.73, u) * (1 - S(0.84, 0.9, u));
    body.scale.set(1 - 0.02 * br, 1 + 0.025 * br - 0.09 * gulp, 1 + 0.06 * gulp);
    body.position.x = -0.09 * bonk; body.rotation.z = 0.09 * bonk - 0.03 * bump(u, 0.14, 0.2);
    lip.scale.y = 0.09 + 0.34 * shut; lip.position.y = lip.scale.y / 2;
    rounds.forEach((f, i) => { const t0 = 0.02 + 0.2 * i, k = S(t0, t0 + 0.2, u); const p = L3([1.9, 1.2 - 0.3 * i, 0.3], [0.2, 0.66, i ? -0.1 : 0.1], k); p[1] += 0.18 * sin(k * 12) * (1 - k); f.g.position.set(...p); pop(f.g, S(t0, t0 + 0.03, u) * (1 - S(t0 + 0.19, t0 + 0.21, u))); f.w.forEach((w) => { w.h.rotation.x = w.k * 0.7 * sin(u * TAU * 40); }); });
    const k = S(0.42, 0.6, u), q = min(1, max(0, (u - 0.6) / 0.09)), r = min(1, max(0, (u - 0.69) / 0.07));
    let p = L3([1.9, 1.3, 0.2], [0.57, 0.66, 0], k); p[1] += 0.18 * sin(k * 10) * (1 - k);
    if (u > 0.6) p = [0.57 + 0.6 * q + 0.22 * r, L(0.66, 0.12, q * q) + 0.22 * sin(Math.PI * q) * (1 - q) + 0.2 * sin(Math.PI * r), 0.25 * q + 0.08 * r];
    sq.g.position.set(...p); sq.g.rotation.z = -Math.PI * (q + r) / 2; pop(sq.g, S(0.42, 0.46, u) * (1 - S(0.82, 0.88, u))); sq.w.forEach((w) => { w.h.rotation.x = w.k * 0.7 * sin(u * TAU * 40); pop(w.h, 1 - S(0.6, 0.64, u)); });
    showK(no, popK(0.6, 0.88, u));
    eyes.forEach((e) => { const sour = shut; e.scale.y = blink(u, 7, 0.3, 0.95) * (1 - 0.65 * sour) * (1 - 0.6 * gulp); e.userData.look(0, 0.5 * env(u, 0.04, 0.08, 0.14, 0.2) + 0.5 * env(u, 0.44, 0.48, 0.54, 0.6) - 0.3 * sour); });
  } };
}

function pillar() {
  const [G, R] = stage(), RED = '#e0483c', DK = '#8c2a2a';
  R.rotation.y = 0.15;
  const box = loose(grp(R, -0.15, 0, 0)), trunk = grp(box, 0, 0.12, 0);
  rod(box, INK, [0, 0, 0], [0, 0.18, 0], 0.46); rod(trunk, RED, [0, 0.05, 0], [0, 1.15, 0], 0.43);
  const cap = grp(trunk, 0, 1.15, 0); rod(cap, DK, [0, 0, 0], [0, 0.1, 0], 0.54); ball(cap, RED, 0.45, 0, 0.09, 0, 1, 0.42, 1);
  const front = grp(trunk, 0.06, 0, 0.39);
  const dial = grp(front, 0, 0.9, 0.04); rod(dial, '#ffd84a', [0, 0, -0.04], [0, 0, 0.05], 0.2); const de = eye(dial, 0, 0, 0.04, 0.15);
  bx(front, INK, 0.46, 0.15, 0.06, 0, 0.57, 0.03); const flap = grp(front, 0, 0.66, 0.07); bx(flap, DK, 0.52, 0.11, 0.07, 0, -0.055, 0); const lip = grp(front, 0, 0.49, 0.06); bx(lip, DK, 0.52, 0.06, 0.07, 0, 0, 0);
  const arms = [-1, 1].map((k) => { const g = loose(grp(R)); return { k, a: link(g, DK, 0.05), b: link(g, DK, 0.042), e: ball(g, DK, 0.07, 0, 0, 0), h: ball(g, '#f4eee0', 0.11, 0, 0, 0) }; });
  const slip = loose(grp(R)); for (const s of [-1, 1]) { const h = bx(slip, '#f4eee0', 0.22, 0.28, 0.02, s * 0.1, 0, 0); h.rotation.y = s * 0.5; }
  const tk = loose(grp(R)); bx(tk, '#ffd84a', 0.56, 0.4, 0.04, 0, 0, 0);
  const no = face(G, 0, 0, 0); cross(no, '#ff3a34', 1);
  return { G, tick(u) {
    const br = sin(u * TAU * 4);
    const inn = S(0.08, 0.28, u), chew = env(u, 0.29, 0.33, 0.46, 0.5), shrug = env(u, 0.5, 0.56, 0.61, 0.66), give = env(u, 0.64, 0.7, 0.8, 0.86);
    const wig = sin(u * TAU * 24) * chew;
    trunk.rotation.z = 0.07 * wig + 0.09 * shrug - 0.08 * give; trunk.scale.set(1 + 0.06 * chew * Math.abs(wig) - 0.015 * br, 1 + 0.015 * br - 0.08 * shrug + 0.09 * bump(u, 0.58, 0.65) - 0.05 * Math.abs(wig), 1);
    cap.position.y = 1.15 + 0.3 * shrug; cap.rotation.z = 0.25 * shrug;
    dial.rotation.y = 0.3 * env(u, 0.06, 0.12, 0.24, 0.3); de.userData.look(0.9 * env(u, 0.05, 0.1, 0.22, 0.3) + 0.8 * give, 0.7 * shrug - 0.5 * give);
    de.scale.y = blink(u, 7, 0.55, 0.92) * (1 - 0.7 * chew);
    const open = env(u, 0.2, 0.25, 0.28, 0.31) + Math.abs(wig) * 0.6 + env(u, 0.63, 0.67, 0.7, 0.75);
    flap.rotation.x = -0.9 * open; lip.position.y = 0.49 - 0.07 * open;
    let sp = L3([1.25, 1.55, 0.7], [-0.09, 0.69, 0.66], inn); sp[1] += 0.22 * sin(inn * 11) * (1 - inn);
    slip.position.set(...sp); slip.rotation.z = 0.5 * sin(u * TAU * 12) * (1 - inn); const gone = S(0.27, 0.31, u); slip.position.z -= 0.2 * gone; pop(slip, S(0.06, 0.1, u) * (1 - gone));
    arms.forEach((c) => {
      const shp = [-0.15 + c.k * 0.4, 0.72, 0.18];
      let h = [-0.15 + c.k * 0.68, 0.42 + 0.025 * br, 0.3];
      h = L3(h, [-0.15 + c.k * 0.28, 0.42 + 0.14 * c.k * wig, 0.62], chew);
      h = L3(h, [-0.15 + c.k * 0.86, 1.18, 0.3], shrug);
      if (c.k === 1) h = L3(h, [0.6, 0.74, 0.75], give);
      const e = L3(shp, h, 0.5); e[0] += c.k * 0.14; e[1] -= 0.08; place(c.a, shp, e); place(c.b, e, h); c.e.position.set(...e); c.h.position.set(...h);
    });
    const out = S(0.65, 0.71, u), off = S(0.81, 0.96, u);
    let tp = L3([-0.09, 0.69, 0.4], [0.78, 0.76, 0.78], out); tp = L3(tp, [1.4, 0.3, 0.6], off); tp[1] += 0.45 * sin(Math.PI * off);
    tk.position.set(...tp); tk.rotation.z = 0.1 * sin(u * TAU * 9) * out + 2 * off; pop(tk, S(0.65, 0.69, u) * (1 - S(0.9, 0.96, u)));
    const ride = S(0.65, 0.72, u), on = [tp[0] + 0.05, tp[1], tp[2] + 0.14];
    let np = L3([0.6, 1.55, 0.6], on, ride); np[1] += 0.12 * sin(Math.PI * ride);
    R.updateMatrixWorld(true); no.position.copy(R.localToWorld(new THREE.Vector3(...np)));
    showK(no, popK(0.52, 0.96, u) * L(0.68, 0.36, ride));
  } };
}

function post() {
  const [G, R] = stage(), A = '#e0483c', B = '#f4eee0';
  R.rotation.y = 0.15;
  const P = loose(grp(R));
  const feet = [-0.26, 0.26].map((x) => ball(P, '#4b5568', 0.17, x, 0.09, 0.1, 1.2, 0.55, 1.3));
  const body = grp(P); for (let i = 0; i < 5; i++) rod(body, i % 2 ? B : A, [0, 0.2 + i * 0.13, 0], [0, 0.2 + (i + 1) * 0.13, 0], 0.15); ball(body, '#4b5568', 0.19, 0, 0.21, 0, 1, 0.7, 1);
  const legs = [0, 1].map(() => link(P, '#4b5568', 0.06));
  const head = grp(body, 0, 1.3, 0), drum = grp(head); rod(drum, '#8fa0c8', [0, -0.46, 0], [0, 0.46, 0], 0.56); rod(drum, '#ffd84a', [0, 0.46, 0], [0, 0.54, 0], 0.6); rod(drum, '#ffd84a', [0, -0.54, 0], [0, -0.46, 0], 0.6); ball(drum, '#ffd84a', 0.11, 0, 0.6, 0); rod(head, '#8a2a24', [0, -0.5, 0], [0, -0.46, 0], 0.2);
  const fa = grp(drum, 0, 0, 0.56); bx(fa, '#c9d2ea', 0.54, 0.44, 0.05, 0, 0.03, 0); bx(fa, INK, 0.42, 0.32, 0.03, 0, 0.03, 0.025); const sh = [0.11, -0.05].map((y) => bx(fa, '#7a86aa', 0.44, 0.15, 0.04, 0, y, 0.05));
  const fbw = grp(drum); fbw.rotation.y = Math.PI; const fb = grp(fbw, 0, 0, 0.56); bx(fb, '#12301f', 0.66, 0.34, 0.05, 0, -0.18, 0); const cells = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) cells.push(bx(fb, (i + j) % 2 ? '#4cff8a' : '#c8ff6a', 0.12, 0.11, 0.03, -0.23 + i * 0.153, -0.25 + j * 0.14, 0.035));
  const eyes = [[-0.3, 0.16, 0.15], [0.0, 0.27, 0.17], [0.3, 0.16, 0.15]].map(([x, y, r]) => eye(fb, x, y, 0.0, r));
  const locks = ['#ff5a4a', '#6fdc6a'].map((c) => { const f = face(G, 0, 0, 0); const l = lock(f, c, 0.7); return { f, l }; });
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const x = kf(u, [[0, -0.4], [0.02, -0.4], [0.24, 0.35], [0.76, 0.35], [0.98, -0.4], [1, -0.4]]);
    const walking = env(u, 0.01, 0.05, 0.21, 0.25) + env(u, 0.75, 0.79, 0.95, 0.99), step = sin(u * TAU * 18) * walking;
    P.position.x = x; body.position.y = 0.05 * Math.abs(step) + 0.008 * br; body.rotation.z = 0.08 * step;
    const opened = u > 0.38 && u < 0.67, snap = bump(u, 0.37, 0.45) + bump(u, 0.66, 0.74);
    locks.forEach(({ f, l }, i) => { f.position.set(x * cos(0.15), 2.13 + 0.13 * bump(u, 0.31, 0.43) + 0.1 * bump(u, 0.62, 0.73), -x * sin(0.15)); showK(f, opened === (i === 1) ? 1 + 0.3 * snap : 0); });
    const s = locks[1].l.userData.shackle; s.position.set(0.11, 0.085, 0);
    feet.forEach((f, i) => { const s = i ? step : -step; f.position.y = 0.09 + 0.17 * max(0, s); });
    legs.forEach((l, i) => place(l, [(i ? 0.1 : -0.1), 0.26 + body.position.y, 0], [feet[i].position.x, feet[i].position.y, feet[i].position.z]));
    const turn = S(0.31, 0.43, u) - S(0.62, 0.73, u), wind = -0.35 * bump(u, 0.26, 0.32) + 0.18 * bump(u, 0.42, 0.49) + 0.3 * bump(u, 0.57, 0.63) - 0.15 * bump(u, 0.72, 0.78);
    head.position.y = 1.3 + 0.02 * br + 0.18 * bump(u, 0.31, 0.43) + 0.13 * bump(u, 0.62, 0.73);
    head.rotation.y = Math.PI * turn + wind + 0.28 * turn * sin((u - 0.46) * TAU * 5) * env(u, 0.45, 0.48, 0.59, 0.62);
    sh[0].position.y = 0.11 + 0.008 * br; sh[1].position.y = -0.05 - 0.008 * br;
    eyes.forEach((e, i) => { const open = S(0.38 + 0.025 * i, 0.43 + 0.025 * i, u) * (1 - S(0.63, 0.68, u)); e.scale.y = max(0.08, open) * blink(u, 7, 0.53 + 0.015 * i); e.userData.look(sin((u - 0.46) * TAU * 5) * env(u, 0.45, 0.48, 0.59, 0.62), -0.2); });
    cells.forEach((c, i) => pop(c, 0.45 + 0.55 * env(u, 0.39 + 0.008 * i, 0.45 + 0.008 * i, 0.6, 0.68) + 0.1 * sin(u * TAU * 8 + i)));
  } };
}

function bucket() {
  const [G, R] = stage(), TIN = '#9fb0bc', TD = '#687884';
  R.rotation.y = 0.15;
  const P = loose(grp(R));
  const feet = [-0.24, 0.24].map((x) => ball(P, '#4a4458', 0.14, x, 0.075, 0.14, 1.2, 0.55, 1.3));
  const legs = [0, 1].map(() => link(P, '#4a4458', 0.045));
  const body = grp(P, 0, 0.62, 0), shell = grp(body);
  add(shell, new THREE.CylinderGeometry(0.52, 0.38, 0.72, 20, 1, true), TIN); add(shell, new THREE.CylinderGeometry(0.5, 0.37, 0.7, 20, 1, true), '#2a3038', 0, 0.01, 0); add(shell, new THREE.CylinderGeometry(0.38, 0.38, 0.05, 20), TD, 0, -0.35, 0);
  ring(shell, TD, 0.52, 0.045, 0, 0.36, 0).rotation.x = Math.PI / 2; ring(shell, TD, 0.43, 0.022, 0, -0.14, 0).rotation.x = Math.PI / 2;
  ball(shell, TD, 0.13, -0.3, -0.04, 0.34, 1, 1.2, 0.5);
  const brow = grp(shell, 0, 0.2, 0); const h = ring(brow, '#d8dce8', 0.53, 0.028, 0, 0, 0, Math.PI); h.rotation.x = Math.PI / 2; for (const x of [-0.53, 0.53]) ball(brow, TD, 0.06, x * 0.94, 0, 0);
  const eyes = [-0.17, 0.17].map((x) => eye(shell, x, 0.04, 0.45, 0.12));
  const scraps = [0, 1, 2].map(() => { const g = loose(grp(R)); add(g, new THREE.DodecahedronGeometry(0.17), '#f4eee0').scale.set(1.25, 0.6, 1); bx(g, '#4a78d8', 0.2, 0.03, 0.04, 0, 0.11, 0); return g; });
  const dust = [0, 1, 2, 3].map(() => puff(R));
  return { G, tick(u) {
    dust.forEach((d, i) => { const k = S(0.6 + 0.035 * i, 0.77 + 0.035 * i, u); d.position.set((i - 1.5) * 0.34 * (0.4 + k), 0.66 - 0.4 * k + 0.12 * sin(k * 5 + i), 0.75 + 0.2 * k); pop(d, sin(Math.PI * k) ** 0.6 * 1.45); });
    const br = sin(u * TAU * 5);
    const gulp = [0.13, 0.25, 0.37].reduce((a, t) => a + bump(u, t, t + 0.08), 0);
    const peer = env(u, 0.47, 0.54, 0.58, 0.62), shake = env(u, 0.6, 0.64, 0.7, 0.74), sh = sin(u * TAU * 30) * shake;
    const hop = bump(u, 0.78, 0.88) + bump(u, 0.89, 0.99);
    P.position.set(0, 0.34 * hop, 0);
    body.position.y = 0.62 + 0.015 * br - 0.08 * gulp + 0.12 * shake - 0.07 * (bump(u, 0.75, 0.8) + bump(u, 0.86, 0.91));
    body.scale.set(1 + 0.1 * gulp, 1 - 0.12 * gulp + 0.015 * br, 1 + 0.1 * gulp);
    shell.rotation.x = 0.75 * peer + 1.7 * shake; shell.rotation.z = 0.2 * sh + 0.04 * sin(u * TAU * 2);
    brow.rotation.x = -0.35 * gulp - 0.5 * peer + 0.06 * br;
    eyes.forEach((e) => { e.userData.look(0.15 * sh, 0.9 * env(u, 0.06, 0.12, 0.42, 0.47) + 0.9 * peer - 0.2); e.scale.y = blink(u, 7, 0.04, 0.45, 0.76) * (1 - 0.5 * min(1, gulp)); });
    feet.forEach((f) => { f.position.y = 0.075; }); legs.forEach((l, i) => place(l, [i ? 0.2 : -0.2, body.position.y - 0.34, 0], [feet[i].position.x, 0.08, 0.14]));
    scraps.forEach((s, i) => { const t = 0.02 + 0.12 * i, k = S(t, t + 0.15, u); const from = [i === 1 ? -0.9 : 0.9, 1.4, 0.1]; const p = L3(from, [0, 0.85, 0], k); p[1] += 0.2 * sin(Math.PI * k); s.position.set(...p); s.rotation.set(u * 25, u * 19 + i, 0); pop(s, S(t, t + 0.03, u) * (1 - S(t + 0.13, t + 0.155, u))); });
  } };
}

function trolley() {
  const [G, R] = stage(-0.55), OR = '#ff8a2a', OD = '#c05a1a', RAIL = '#aab4c8'; R.position.x = 0.14;
  const NZ = -0.68, WZ = 0.66, NG = 0.3, WG = 0.62, K = 1.35; // the two tracks' middles and half-gauges
  for (const [z, g] of [[NZ, NG], [WZ, WG]]) for (const s of [-1, 1]) bx(R, RAIL, 1.95, 0.07, 0.07, 0, 0.075, z + s * g);
  const sleepers = [[NZ, NG], [WZ, WG]].flatMap(([z, g]) => Array.from({ length: 6 }, (_, i) => ({ i, o: loose(bx(R, '#6a4a3a', 0.13, 0.04, g * 2 + 0.24, 0, 0.02, z)) })));
  const P = loose(grp(R)); P.scale.setScalar(K);
  const body = grp(P, 0, 0.42, 0); bx(body, OR, 0.86, 0.36, 0.42, 0, 0.14, 0); bx(body, OD, 0.9, 0.08, 0.46, 0, -0.04, 0); bx(body, '#20303c', 0.04, 0.17, 0.36, 0.44, 0.17, 0);
  const es = [-0.11, 0.11].map((z) => sideEye(body, 0.47, 0.19, z, 0.095));
  const lamp = grp(body, -0.18, 0.32, 0); rod(lamp, INK, [0, 0, 0], [0, 0.18, 0], 0.025); ball(lamp, '#ffd84a', 0.075, 0, 0.21, 0);
  const axles = [-0.3, 0.3].map((x) => { const rodg = link(P, '#d8dce8', 0.065); const strut = link(P, '#d8dce8', 0.06); const wheels = [-1, 1].map((s) => { const w = grp(P); const spin = grp(w); add(spin, new THREE.CylinderGeometry(0.2, 0.2, 0.1, 18), '#343844').rotation.x = Math.PI / 2; bx(spin, '#d8dce8', 0.27, 0.05, 0.12, 0, 0, 0); return { w, spin, s }; }); return { x, rodg, strut, wheels }; });
  const sizers = [-1, 1].map((s) => { const g = loose(grp(R)), a = loose(grp(g)); a.rotation.y = -s * Math.PI / 2; arrow(a, '#7dfce8', 0.56); return { g, a, s }; });
  return { G, tick(u) {
    const a = S(0.2, 0.34, u), b = S(0.68, 0.82, u), over = a - b;
    const z = L(NZ, WZ, over), hop = 0.75 * (sin(Math.PI * a) + sin(Math.PI * b));
    const gauge = L(NG / K, WG / K, S(0.36, 0.43, u) - S(0.84, 0.91, u));
    const click = bump(u, 0.39, 0.47) + bump(u, 0.87, 0.95);
    const crouch = bump(u, 0.14, 0.22) + bump(u, 0.33, 0.39) + bump(u, 0.62, 0.7) + bump(u, 0.81, 0.87);
    P.position.set(0, max(0, hop) * 0.75 - 0.035, z);
    body.position.y = 0.42 - 0.08 * crouch + 0.012 * sin(u * TAU * 20); body.rotation.x = 0.1 * click * sin(u * TAU * 30);
    axles.forEach((ax) => { place(ax.rodg, [ax.x, 0.31, -gauge], [ax.x, 0.31, gauge]); place(ax.strut, [ax.x, 0.31, 0], [ax.x, body.position.y, 0]); ax.wheels.forEach((w) => { w.w.position.set(ax.x, 0.31, w.s * gauge); w.spin.rotation.z = -u * TAU * 8; }); });
    sleepers.forEach(({ i, o }) => { const x = (((i * 0.36 - u * 0.36 * 18) % 2.16) + 2.16) % 2.16 - 1.08; o.position.x = x; pop(o, min(1, max(0, (0.96 - Math.abs(x)) * 6))); });
    es.forEach((e) => { e.scale.y = blink(u, 7, 0.1, 0.56) * (1 - 0.6 * click); e.userData.look(0, -0.7 * (sin(Math.PI * a) + sin(Math.PI * b)) * 0.8); });
    lamp.rotation.z = 0.3 * (sin(Math.PI * a) - sin(Math.PI * b)) + 0.06 * sin(u * TAU * 7);
    const wide = popK(0.34, 0.56, u), slim = popK(0.82, 1.0, u), go = wide ? S(0.36, 0.47, u) : S(0.84, 0.95, u);
    sizers.forEach(({ g, a, s }) => { g.position.set(0.2, 1.62, z + s * (wide ? L(0.3, 0.58, go) : L(0.62, 0.34, go))); a.rotation.y = (wide ? -s : s) * Math.PI / 2; showK(g, wide || slim); });
  } };
}

function sackKeeper() {
  const [G, R] = stage(), SK = '#7fae8c';
  R.rotation.y = 0.15;
  const sack = loose(grp(R)), bag = grp(sack, 0, 0.85, -0.1);
  ball(bag, SK, 0.58, 0, 0, 0, 1, 1.02, 0.8); rod(bag, SK, [0, 0.42, 0], [0, 0.72, 0], 0.3, 0.13); rod(bag, '#c9a24a', [0, 0.68, 0], [0, 0.75, 0], 0.17); for (const [x, z] of [[-0.12, 0], [0.04, 0.05], [0.14, -0.03]]) rod(bag, SK, [x * 0.5, 0.73, z], [x * 1.7, 0.98, z], 0.06, 0.1);
  for (const [x, y, c] of [[-0.3, -0.2, '#b57a6a'], [0.3, -0.27, '#8a7ab0']]) { const q = bx(bag, c, 0.22, 0.2, 0.05, x, y, 0.4); q.rotation.z = x * 1.3; }
  const btn = grp(bag, 0.18, 0.17, 0.46); const be = eye(btn, 0, 0, 0, 0.14);
  const mouth = bx(bag, INK, 0.3, 0.028, 0.03, 0.02, -0.08, 0.47); for (let i = 0; i < 4; i++) bx(bag, INK, 0.022, 0.09, 0.03, -0.09 + i * 0.073, -0.08, 0.48);
  const legs = [-0.25, 0.25].map((x) => ({ x, a: link(sack, '#c9a24a', 0.05), f: ball(sack, '#c9a24a', 0.12, 0, 0, 0, 1.4, 0.55, 1.1) }));
  const hook = loose(grp(R)), h1 = link(hook, '#d8dce8', 0.05), h2 = link(hook, '#d8dce8', 0.045), elb = ball(hook, '#d8dce8', 0.07, 0, 0, 0), claw = grp(hook); ring(claw, '#d8dce8', 0.12, 0.035, 0, -0.11, 0, Math.PI * 1.4).rotation.z = Math.PI * 0.6;
  const box = loose(grp(R)); bx(box, '#e8b45a', 0.38, 0.38, 0.32, 0, 0, 0); bx(box, '#8a5a2a', 0.39, 0.06, 0.33, 0, 0.15, 0); bx(box, '#f4eee0', 0.09, 0.39, 0.33, 0, 0, 0);
  const ask = face(G, 1.03, 1.99, 0.15); query(ask, '#ffffff').scale.setScalar(0.66);
  return { G, tick(u) {
    showK(ask, popK(0.4, 0.62, u)); ask.rotation.z = 0.16 * sin((u - 0.4) * TAU * 7) * env(u, 0.4, 0.45, 0.55, 0.6);
    const br = sin(u * TAU * 5);
    const sx = kf(u, [[0, -0.6], [0.04, -0.6], [0.24, 0.05], [0.68, 0.05], [0.9, -0.6], [1, -0.6]]);
    const walking = env(u, 0.03, 0.07, 0.21, 0.25) + env(u, 0.68, 0.72, 0.88, 0.92), step = sin(u * TAU * 16) * walking;
    const gulp = bump(u, 0.62, 0.7);
    sack.position.set(sx, 0, 0); bag.position.y = 0.85 + 0.02 * br + 0.07 * Math.abs(step); bag.rotation.z = 0.12 * step - 0.14 * env(u, 0.24, 0.29, 0.32, 0.36); bag.scale.set(1 + 0.1 * gulp - 0.015 * br, 1 - 0.1 * gulp + 0.02 * br, 1);
    legs.forEach((l, i) => { const lift = max(0, i ? step : -step), ft = [l.x + 0.12 * (i ? step : -step), 0.07 + 0.16 * lift, 0.05]; place(l.a, [l.x * 0.8, bag.position.y - 0.45, -0.05], ft); l.f.position.set(...ft); });
    const look = env(u, 0.38, 0.43, 0.52, 0.57);
    be.userData.look(0.9 * env(u, 0.05, 0.1, 0.6, 0.66), -0.6 * env(u, 0.1, 0.2, 0.3, 0.36) + 0.3 * look); be.scale.y = blink(u, 8, 0.02, 0.48, 0.8);
    mouth.scale.y = 1 + 5 * env(u, 0.56, 0.6, 0.64, 0.68);
    // the box: lies by the way, is hooked up, turned over in front of the eye, tucked in at the neck
    const carry = S(0.3, 0.41, u), tuck = S(0.56, 0.66, u), turn = S(0.42, 0.55, u);
    let p = L3([1.1, 0.2, 0.15], [0.95, 1.35, 0.35], carry); p[1] += 0.2 * sin(Math.PI * carry);
    p = L3(p, [sx, 1.62, -0.1], tuck); p[1] += 0.25 * sin(Math.PI * tuck);
    if (u > 0.8) p = [1.1, 0.2 + 1.4 * (1 - S(0.85, 0.95, u)) + 0.12 * bump(u, 0.95, 0.99), 0.15];
    box.position.set(...p); box.rotation.set(TAU * turn, TAU * S(0.45, 0.55, u), 0); pop(box, u < 0.8 ? 1 - S(0.63, 0.69, u) : S(0.83, 0.88, u));
    const reach = env(u, 0.23, 0.29, 0.62, 0.68);
    const shp = [sx + 0.46, bag.position.y + 0.02, 0.28];
    const tip = L3([sx + 0.86, bag.position.y + 0.12 + 0.04 * br, 0.4], [p[0] + 0.02, p[1] + 0.34, p[2]], u < 0.8 ? reach : 0);
    const e = L3(shp, tip, 0.5); e[1] += 0.3; e[2] += 0.1; place(h1, shp, e); place(h2, e, tip); elb.position.set(...e); claw.position.set(...tip);
  } };
}

const A = (() => {
const G3 = () => new THREE.Group();
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const bump = (a, b, u) => sin(Math.PI * S(a, b, u));
const show = (o, k) => o.scale.setScalar(max(1e-3, k));                    // things arrive and leave by growing and shrinking
const blink = (u, ...at) => 1 - 0.85 * max(0, ...at.map((a) => bump(a - 0.018, a + 0.018, u)));
// a smooth curve through keyframes [[u, v], ...] that joins up: flat where it holds or turns, flowing where it travels
function path(u, ks) {
  const n = ks.length - 1, sl = (i) => (ks[i + 1][1] - ks[i][1]) / (ks[i + 1][0] - ks[i][0]);
  const tan = (i) => { const a = sl(i === 0 || i === n ? n - 1 : i - 1), b = sl(i === 0 || i === n ? 0 : i); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  let i = 0; while (i < n - 1 && u > ks[i + 1][0]) i++;
  const [x0, y0] = ks[i], [x1, y1] = ks[i + 1], h = x1 - x0, t = clamp((u - x0) / h), t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * tan(i) + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * tan(i + 1);
}
const torus = (p, c, r, t, x, y, z) => add(p, new THREE.TorusGeometry(r, t, 8, 20), c, x, y, z);
const UP = V(0, 1, 0);
// a limb that always reaches from one point to another
function limb(p, c, r, r2 = r) {
  const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
  o.set = (a, b) => { const d = b.clone().sub(a), L = max(1e-3, d.length()); o.position.copy(a).addScaledVector(d, 0.5); o.scale.set(1, L, 1); o.quaternion.setFromUnitVectors(UP, d.normalize()); };
  return o;
}
const redraw = (g, c, pts, r) => { for (const o of g.children) o.geometry.dispose(); g.clear(); return tube(g, c, pts, r); };
// where a point of one group sits, in the space of another
const at = (from, to, x, y, z) => { from.updateWorldMatrix(true, false); to.updateWorldMatrix(true, false); return to.worldToLocal(from.localToWorld(V(x, y, z))); };
// a foot that is planted while the body goes over it: d = distance walked, stride = one full step
function gait(d, stride, ph) {
  const p = (((d / stride + ph) % 1) + 1) % 1;
  if (p < 0.5) return [stride * (0.25 - p), 0];
  const k = (p - 0.5) * 2; return [stride * (-0.25 + 0.5 * S(0, 1, k)), sin(Math.PI * k)];
}

// x = screen right, z = towards the viewer
const screen = (G, x = 0) => grp(G, x * cos(0.55), 0, -x * sin(0.55)).rotateY(0.55);
const free = (o) => { o.userData.detached = true; return o; };

const YEL = '#ffd84a', ORG = '#f08a2c';
function pufferFace(p) {
  const F = grp(p), eyes = [];
  for (const s of [-1, 1]) { const e = grp(F, 0, 0.1, s * 0.17); ball(e, '#ffffff', 0.14, 0, 0, 0); ball(e, INK, 0.075, 0.11, 0, s * 0.02); eyes.push(e); }
  const lips = torus(F, ORG, 0.08, 0.045, 0.08, -0.13, 0); lips.rotation.y = Math.PI / 2; F.lips = lips; F.eyes = (k) => eyes.forEach((e) => { e.scale.y = k; }); return F;
}
function puffer() {
  const G = G3(), W = screen(G), P = grp(W), body = grp(P); ball(body, YEL, 0.5, 0, 0, 0); ball(body, PALE, 0.45, 0.02, -0.12, 0, 1.02, 0.85, 1.02);
  for (let i = 0; i < 42; i++) { const y = 1 - (2 * (i + 0.5)) / 42, r = Math.sqrt(1 - y * y), a = i * 2.4, v = V(cos(a) * r, y, sin(a) * r); if (v.x > 0.35 && v.z > 0.1) continue; rod(body, ORG, v.clone().multiplyScalar(0.47).toArray(), v.clone().multiplyScalar(0.67).toArray(), 0.045, 0.004); }
  const F = pufferFace(P); F.rotation.y = -0.6;
  const fins = [-1, 1].map((s) => { const g = grp(P, -0.05, -0.05, s * 0.48); ball(g, ORG, 0.17, -0.12, 0, s * 0.04, 1, 0.7, 0.18); return g; });
  const tail = grp(P, -0.48, 0, 0); ball(tail, ORG, 0.21, -0.16, 0, 0, 0.9, 1, 0.15);
  const red = '#e8503f', deep = '#a92f2a';
  const crabs = [-1.3, 0, 1.3].map((x, i) => {
    const g = grp(W, x, 0, 0.25), b = grp(g), dir = i === 2 ? -1 : 1;
    ball(b, red, 0.24, 0, 0.2, 0, 1.4, 0.75, 1);
    const eyes = [-1, 1].map((s) => { rod(b, red, [s * 0.11, 0.3, 0.08], [s * 0.13, 0.47, 0.1], 0.028); const e = grp(b, s * 0.13, 0.5, 0.1); ball(e, PALE, 0.075, 0, 0, 0); ball(e, INK, 0.042, 0, 0, 0.06); return e; });
    for (const s of [-1, 1]) for (const k of [0, 1, 2]) { rod(g, deep, [s * 0.2, 0.18, -0.08 + k * 0.1], [s * (0.43 + k * 0.02), 0.2, -0.12 + k * 0.14], 0.032); rod(g, deep, [s * (0.43 + k * 0.02), 0.2, -0.12 + k * 0.14], [s * (0.48 + k * 0.02), 0.02, -0.12 + k * 0.14], 0.03, 0.012); }
    const arm = limb(b, red, 0.06), claw = grp(b), jaws = [-1, 1].map((s) => { const j = grp(claw); ball(j, red, 0.085, s * 0.055, 0.07, 0, 0.75, 1.5, 0.8); return j; }); ball(claw, red, 0.085, 0, 0, 0);
    const small = grp(b); rod(small, red, [-dir * 0.25, 0.2, 0.1], [-dir * 0.4, 0.28, 0.2], 0.045); ball(small, red, 0.085, -dir * 0.43, 0.32, 0.2);
    const line = free(grp(W)), tag = free(bx(W, ['#57b8ff', '#63e06a', '#ff6fb0'][i], 0.27, 0.19, 0.05, 0, 0, 0));
    return { b, dir, eyes, arm, claw, jaws, small, line, tag };
  });
  const snips = crabs.map(() => { const f = face(G, 0, 0, 0); star(f, '#ffffff', 0.62, 0, 0, 4, 0.11); return f; });
  const air = [0, 1, 2, 3].map(() => { const g = puff(W); g.userData.detached = true; return g; });
  return { G, tick(u) {
    const cut = [0.14, 0.53, 0.3], grab = S(0.84, 0.9, u);             // left, then right, and a long wait before the middle one
    const flat = S(0.66, 0.73, u) * (1 - S(0.9, 0.97, u));
    const px = path(u, [[0, 0], [0.14, 0], [0.2, 0.1], [0.3, 0.06], [0.36, 0], [0.53, 0], [0.6, 0.12], [0.66, 0.35], [0.73, 0.75], [0.79, 0.15], [0.86, 0], [1, 0]]) + 0.035 * sin(u * TAU * 17) * bump(0.33, 0.55, u);
    const py = path(u, [[0, 1.55], [0.14, 1.55], [0.2, 1.64], [0.3, 1.62], [0.36, 1.72], [0.53, 1.72], [0.66, 2.3], [0.72, 2.25], [0.86, 1.14], [0.9, 1.14], [0.97, 1.6], [1, 1.55]]) + 0.035 * sin(u * TAU * 9);
    P.position.set(px, py, 0); P.scale.set(1 + 0.12 * flat, 1 - 0.68 * flat, 1 - 0.1 * flat); P.rotation.z = 0.1 * sin(u * TAU * 5) + 0.35 * flat * sin(u * TAU * 14);
    body.scale.setScalar(1 + 0.03 * sin(u * TAU * 10)); F.position.set(0.3, 0.02, 0.22);
    F.eyes(blink(u, 0.08, 0.39, 0.82) * (1 - 0.6 * flat) * (1 + 0.25 * bump(0.55, 0.68, u)));
    fins.forEach((f, i) => { f.rotation.y = (i ? -1 : 1) * 0.5 * sin(u * TAU * 18); }); tail.rotation.y = 0.55 * sin(u * TAU * 14);
    air.forEach((a, i) => { const k = S(0.66 + 0.028 * i, 0.8 + 0.028 * i, u); a.position.set(px - 0.75 - 0.85 * k, py - 0.05 + (i - 1.5) * 0.22 * k, 0.1); showK(a, sin(Math.PI * k) * (1.75 - 0.15 * i)); });
    crabs.forEach((c, i) => {
      const gone = S(cut[i], cut[i] + 0.025, u) * (1 - grab), drop = S(cut[i] + 0.01, cut[i] + 0.09, u) * (1 - grab);
      const strain = i === 1 ? bump(0.34, 0.54, u) : 0;
      const nip = popK(cut[i], cut[i] + 0.1, u, 0.025); G.updateMatrixWorld(true);
      snips[i].position.copy(at(c.b, G, c.dir * 0.3, 0.86, 0.15)); snips[i].rotation.z = 3 * (u - cut[i]); showK(snips[i], nip);
      c.b.position.y = -0.04 * strain + 0.012 * sin(u * TAU * 11 + i * 2); c.b.rotation.z = 0.05 * strain * sin(u * TAU * 30) + c.dir * 0.12 * drop;
      const grip = V(c.dir * 0.3, 0.72 - 0.22 * drop, 0.05);
      c.arm.set(V(c.dir * 0.25, 0.22, 0.05), grip); c.claw.position.copy(grip);
      c.jaws.forEach((j, k) => { j.rotation.z = (k ? -1 : 1) * 0.95 * gone; });
      c.small.rotation.z = c.dir * 0.3 * bump(cut[i] + 0.06, cut[i] + 0.16, u) * sin(u * TAU * 25);
      c.eyes.forEach((e) => { e.scale.y = blink(u, 0.21 + i * 0.2, 0.93); });
      // the string: from the fish's belly to the claw, or hanging loose from the fish
      const root = V(px + (i - 1) * 0.25, py - 0.43 * P.scale.y, 0.1);
      const held = at(c.b, W, grip.x, grip.y + 0.07, grip.z);
      const hang = V(root.x + (i - 1) * 0.3 + 0.08 * sin(u * TAU * 8 + i), max(0.1, root.y - 0.72), 0.3);
      const end = held.lerp(hang, drop), mid = root.clone().add(end).multiplyScalar(0.5); mid.x += (i - 1) * 0.08; mid.z += 0.1;
      redraw(c.line, PALE, [root.toArray(), mid.toArray(), end.toArray()], 0.02);
      c.tag.position.copy(mid); c.tag.rotation.z = (i - 1) * 0.5 + 0.2 * drop * sin(u * TAU * 7 + i);
    });
  } };
}
return { puffer };
})();

// the ring lizard: the hoop carries one thing, a question out through the gate and a tick home
function lizard() {
  const G = new THREE.Group(), tan = '#d9b36c', brown = '#8a5a3b', belly = '#f1dfb0', R = 0.54;
  for (const z of [-0.5, 0.5]) rod(G, '#7b86b5', [0, 0, z], [0, 1.66, z], 0.065); rod(G, '#7b86b5', [0, 1.66, -0.55], [0, 1.66, 0.55], 0.075);
  const lamp = ball(G, '#57b8ff', 0.11, 0, 1.82, 0);
  const W = grp(G), turned = grp(W); turned.rotation.y = 0.3; const hoop = grp(turned);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU, s = grp(hoop, cos(a) * R, sin(a) * R, 0); s.rotation.z = a; const k = i < 3 ? 0.7 + i * 0.1 : 1; ball(s, i % 2 ? tan : brown, 0.12 * k, 0, 0, 0, 0.9, 1.2, 1.1); if (i < 14) for (const z of [-0.07, 0.07]) { const c = add(s, new THREE.ConeGeometry(0.048, 0.14, 5), brown, 0.135, 0, z); c.rotation.z = -Math.PI / 2; } }
  const H = grp(hoop, R, 0.02, 0); H.rotation.z = 0.15; H.scale.setScalar(1.2); ball(H, tan, 0.2, 0, 0, 0, 1, 1.15, 1.1); ball(H, belly, 0.11, -0.02, -0.19, 0, 0.9, 1.1, 1); for (const z of [-1, 1]) { ball(H, PALE, 0.085, 0.06, 0.05, z * 0.18); ball(H, INK, 0.048, 0.08, 0.05, z * 0.245); }
  const q = face(G, 0, 0, 0), t = face(G, 0, 0, 0); query(q, '#6ac4ff').scale.setScalar(0.62); tickSign(t, '#6fff6a', 0.66);
  return { G, tick(u) {
    const x = -1.12 * cos(u * TAU), y = R + 0.15;
    W.position.set(x, y, 0); hoop.rotation.z = -x / R;
    const asking = popK(-0.001, 0.36, u) + popK(0.96, 1.2, u), done = popK(0.36, 0.95, u);
    for (const [o, k] of [[q, u < 0.36 ? (u < 0.04 ? 1 : asking) : popK(0.96, 1.2, u)], [t, done]]) { o.position.set(x, y, 0.02); showK(o, k); }
    lamp.scale.setScalar(1 + 0.6 * bump(u, 0.19, 0.31) + 0.6 * bump(u, 0.69, 0.81));
  } };
}
// the signal jack: a letter arrives while the visitor is indoors; the jack waits, peeking, letter ready, and springs up as the visitor comes out
function jack() {
  const [G, R] = stage(0.45), mag = '#d64fb0', cyan = '#4fd0e0', gold = '#ffd23f', wall = '#6f7bb0', GR = '#63e06a';
  const HX = 0.5, BX = -0.74;
  for (const x of [-0.45, 0.45]) { bx(R, wall, 0.14, 1.1, 0.14, HX + x, 0.55, -0.35); bx(R, '#56608f', 0.08, 1.1, 0.8, HX + x * 1.08, 0.55, -0.78); }
  bx(R, '#3a4066', 1.02, 1.1, 0.08, HX, 0.55, -1.2); bx(R, wall, 1.04, 0.2, 0.14, HX, 1.1, -0.35); bx(R, '#e0704f', 1.22, 0.3, 1.1, HX, 1.34, -0.7);
  const door = grp(R, HX + 0.38, 0, -0.3); bx(door, '#c98d52', 0.76, 1.0, 0.07, -0.38, 0.5, 0); ball(door, gold, 0.06, -0.63, 0.48, 0.06);
  const J = loose(grp(R, BX, 0, 0.15)), B = grp(J, 0, 0.17, 0);
  bx(B, mag, 0.66, 0.6, 0.6, 0, 0.3, 0); bx(B, cyan, 0.7, 0.09, 0.64, 0, 0.05, 0); bx(B, cyan, 0.7, 0.09, 0.64, 0, 0.56, 0); ball(B, gold, 0.11, 0, 0.3, 0.3, 1, 1, 0.3);
  const lid = grp(B, -0.33, 0.62, 0); bx(lid, cyan, 0.7, 0.1, 0.64, 0.35, 0.05, 0);
  for (const s of [-1, 1]) ball(J, gold, 0.13, 0.03, 0.085, s * 0.2, 1.6, 0.65, 1);
  const coil = [0, 1, 2, 3, 4].map(() => add(B, new THREE.TorusGeometry(0.12, 0.028, 8, 20), '#c9cfe6'));
  const head = grp(B); ball(head, PALE, 0.23, 0, 0, 0); const he = [];
  for (const s of [-1, 1]) { const e = grp(head, 0.16, 0.06, s * 0.11); ball(e, '#ffffff', 0.09, 0, 0, 0); ball(e, INK, 0.05, 0.08, 0, 0); he.push(e); ball(head, mag, 0.05, 0.17, -0.07, s * 0.16); }
  ball(head, '#e0453f', 0.065, 0.23, -0.04, 0); const hat = grp(head, 0, 0.18, 0); add(hat, new THREE.ConeGeometry(0.15, 0.32, 8), gold, 0, 0.15, 0); ball(hat, cyan, 0.065, 0, 0.32, 0);
  const note = loose(grp(R)); bx(note, '#ffffff', 0.44, 0.31, 0.03, 0, 0, 0); for (const s of [-1, 1]) rod(note, '#8c93b8', [s * 0.21, 0.145, 0.025], [0, -0.01, 0.025], 0.013); ball(note, '#e0453f', 0.075, 0, -0.01, 0.025, 1, 1, 0.4);
  const V = loose(grp(R)), vb = grp(V); ball(vb, GR, 0.22, 0, 0.3, 0, 1, 1.05, 1);
  const ve = [-1, 1].map((s) => eye(vb, s * 0.09, 0.36, 0.18, 0.08)); rod(vb, '#3a9c48', [0, 0.5, 0], [0, 0.66, 0], 0.02); ball(vb, gold, 0.05, 0, 0.67, 0);
  const vf = [-1, 1].map((s) => ball(V, '#3a9c48', 0.085, s * 0.11, 0.06, 0.02, 1, 0.7, 1.4));
  const mark = face(G, 0, 0, 0); bang(mark, gold, 0.55);
  // the hands that hold the letter: one glove on an arm for the clown, two small green ones for the visitor
  const armG = loose(grp(R)), arm = link(armG, PALE, 0.045), glove = ball(armG, mag, 0.085, 0, 0, 0);
  const hands = [-1, 1].map(() => loose(ball(R, '#3a9c48', 0.07, 0, 0, 0)));
  const DOOR = [HX - 0.05, 0.45], IN = [HX - 0.05, -0.72];
  return { G, tick(u) {
    const goOut = S(0.47, 0.59, u), goIn = S(0.82, 0.93, u), out = goOut - goIn;
    const walking = env(u, 0.47, 0.49, 0.57, 0.59) + env(u, 0.82, 0.84, 0.91, 0.93), st = sin(u * TAU * 22) * walking;
    V.position.set(DOOR[0], 0.12 * bump(u, 0.645, 0.71), L(IN[1], DOOR[1], out));
    V.rotation.y = -1.15 * env(u, 0.58, 0.62, 0.79, 0.82) + Math.PI * env(u, 0.8, 0.84, 0.94, 0.97);
    vb.position.y = 0.04 * Math.abs(st) + 0.008 * sin(u * TAU * 9);
    vf.forEach((f, i) => { f.position.y = 0.06 + 0.08 * max(0, i ? st : -st); });
    ve.forEach((e) => { e.scale.y = blink(u, 7, 0.6, 0.79) * (1 + 0.35 * env(u, 0.645, 0.665, 0.71, 0.75)); });
    door.rotation.y = -1.6 * (env(u, 0.43, 0.48, 0.6, 0.65) + env(u, 0.79, 0.83, 0.92, 0.96));
    V.visible = out > 0.1 || door.rotation.y < -0.25;
    // the jack: shut, catches the letter, waits with its eyes over the rim, springs, folds away
    const peek = env(u, 0.12, 0.18, 0.62, 0.64), up = env(u, 0.625, 0.66, 0.78, 0.84), k = up * (1 + 0.14 * sin(u * TAU * 20) * env(u, 0.65, 0.66, 0.68, 0.73));
    const open = env(u, 0.0, 0.03, 0.12, 0.17);
    lid.rotation.z = max(1.7 * open, max(1.12 * env(u, 0.1, 0.16, 0.8, 0.86), 2.2 * up));
    B.scale.set(1, 1 - 0.09 * bump(u, 0.12, 0.17) - 0.07 * bump(u, 0.59, 0.63), 1); J.rotation.z = 0.035 * sin(u * TAU * 40) * bump(u, 0.56, 0.63);
    const hx = 0.07 * (1 - up) + 0.4 * k, hy = 0.4 + 0.39 * peek + 0.7 * k + 0.012 * sin(u * TAU * 8) * peek;
    head.position.set(hx, hy, 0.04 * peek); head.rotation.y = -0.85 * (1 - up) - 0.3 * up; pop(head, max(peek, up)); pop(hat, up);
    he.forEach((e) => { e.scale.y = blink(u, 7, 0.27, 0.4, 0.74); });
    coil.forEach((c, i) => { const f = (i + 0.5) / 5; c.position.set(hx * f * f, 0.55 + (hy - 0.75) * f, 0); c.rotation.x = Math.PI / 2; pop(c, S(0.3, 0.6, k)); });
    const fly = S(0.02, 0.13, u), rest = [BX + 0.36, 0.68 + 0.012 * sin(u * TAU * 8), 0.53], offer = [BX + 0.82, 1.04, 0.5], held = [V.position.x - 0.06, 0.19 + V.position.y, V.position.z + 0.3];
    const give = S(0.63, 0.67, u), take = S(0.73, 0.78, u);
    let np = L3([BX - 0.35, 1.9, 0.5], rest, fly); np[1] += 0.3 * sin(Math.PI * fly);
    np = L3(L3(np, offer, give), held, take);
    note.position.set(...np); note.scale.setScalar(1); note.rotation.z = 0.6 * (1 - fly) - 0.22 * fly * (1 - give);
    pop(note, u < 0.3 ? S(0.0, 0.035, u) : (V.visible || u < 0.8 ? 1 : 0));
    const holds = (peek > 0.5 || up > 0.3) && take < 0.45;
    armG.visible = holds; const hand = [np[0] - 0.2, np[1] - 0.05, np[2] + 0.02]; glove.position.set(...hand); place(arm, [BX + hx - 0.05, 0.17 + hy - 0.2, 0.15 + 0.1], hand);
    hands.forEach((h, i) => { h.visible = note.visible && take > 0.55; h.position.set(np[0] + (i ? 0.22 : -0.22), np[1] - 0.02, np[2] + 0.02); });
    R.updateMatrixWorld(true);
    mark.position.copy(R.localToWorld(new THREE.Vector3(DOOR[0] + 0.76, 0.95, 0.45))); showK(mark, popK(0.655, 0.76, u));
  } };
}

sketch('mode-hat-kernel-entry--sign', twoHat, 1.1, 0.76, 0, 7);
sketch('picky-toad-kernel-entry--sign', toad, 1.1, 0.6, 0, 7);
sketch('slip-mouth-kernel-entry--sign', pillar, 1.15, 0.83, 0, 7);
sketch('two-face-post-kernel-entry--sign', post, 1.5, 1.25, 0, 7);
sketch('ring-lizard-kernel-entry--sign', lizard, 1.5, 0.95, 0, 6);
sketch('signal-jack-kernel-entry--sign', jack, 1.58, 0.95, 0, 7);
sketch('bottomless-bin-kernel-vfs--sign', bucket, 1.12, 0.79, 0, 7);
sketch('gauge-crab-kernel-vfs--sign', trolley, 1.48, 0.7, 0, 7);
sketch('lost-found-sack-kernel-vfs--sign', sackKeeper, 1.36, 1.0, 0, 8);
sketch('puffer-kernel-vfs--sign', A.puffer, 1.65, 1.28, 0, 10);
