// Set f4: kernel, kernel entry, virtual file system and memory critters cut to their one beat. Times inside tick() are seconds.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, show, pop, cross, zed, gear, star, burst, tick as tickSign } from '../lib/signs.js';
const PI = Math.PI, clamp = (v) => max(0, min(1, v)), L = (a, b, k) => a + (b - a) * k, lerp = L;
const key = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const key3 = (u, k) => [0, 1, 2].map((j) => key(u, k.map(([t, p]) => [t, p[j]])));
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2, hump = (a, b, v) => sin(PI * S(a, b, v));
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.018, a + 0.018, u)), 0);
const V = (...a) => new THREE.Vector3(...a), UP = V(0, 1, 0), VA = V(0, 0, 0), VB = V(0, 0, 0);
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const free = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const size = (o, k, x = 1, y = 1, z = 1) => { o.visible = k > 0.001; o.scale.set(max(1e-3, x * k), max(1e-3, y * k), max(1e-3, z * k)); };
const stage = (turn = 0.55, shift = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; R.position.set(shift * cos(turn), 0, -shift * sin(turn)); return { G, R }; };
const put = (g, R, x, y, z) => { R.updateMatrix(); g.position.set(x, y, z).applyMatrix4(R.matrix); }; // a stage place, for a symbol in the unturned root
const eye = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, '#ffffff', r, 0, 0, 0, 1, 1, 0.6); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.42, 1, 1, 0.6); return { e, q, look: (a, b) => q.position.set(a * r, b * r, r * 0.42), shut: (k) => { e.scale.y = max(0.12, 1 - 0.88 * k); } }; };
// a page block with dark edges, so blocks side by side can be counted
const block = (p, c, w, h, d) => { const j = free(grp(p)); bx(j, c, w, h, d, 0, 0, 0); const e = 0.028; for (const a of [-1, 1]) for (const b of [-1, 1]) { bx(j, INK, w + 0.01, e, e, 0, a * h / 2, b * d / 2); bx(j, INK, e, h + 0.01, e, a * w / 2, 0, b * d / 2); bx(j, INK, e, e, d + 0.01, a * w / 2, b * h / 2, 0); } return j; };
const own = (o) => { o.material = o.material.clone(); return o; };
const C = (c) => new THREE.Color(c), mix = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const eyeball = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, '#ffffff', r, 0, 0, 0); const q = ball(e, INK, r * 0.52, 0, 0, r * 0.66); return { e, look: (a, b) => q.position.set(a * r * 0.55, b * r * 0.55, r * 0.68) }; };
const lid = (p, c, x, y, z, w, r = 0.03) => tube(p, c, [[x - w, y + 0.05, z], [x - w * 0.5, y - 0.025, z], [x, y - 0.05, z], [x + w * 0.5, y - 0.025, z], [x + w, y + 0.05, z]], r); // a closed eye
// Z's that rise from (x, y, z), `beats` of them a loop each
const snore = (G, x, y, z, { size: s = 0.44, dx = 0.4, dy = 0.4, beats = 2 } = {}) => { const Z = [0, 1].map(() => { const g = face(G, x, y, z); zed(g, '#9fd0ff', s); return g; }); return (u, on) => Z.forEach((g, i) => { const f = (u * beats + i / 2) % 1; g.position.set(x + dx * f, y + dy * f, z); show(g, on * S(0, 0.2, f) * (1 - S(0.8, 1, f)) * (0.75 + 0.45 * f)); }); };

// ================= kernel: the idle bot sleeps on the chip; a gear rolls up, gets the place, is done, and the bot flops back
function idleBot() {
  const { G, R } = stage(0.32, 0.17), GR = '#aab0bc', GD = '#777d8c', CAP = '#4a6ad8', T = 3.6;
  const chip = free(grp(R)); bx(chip, '#2c8a62', 1.2, 0.12, 0.95, 0, 0.08, 0); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) bx(chip, '#ffd23e', 0.13, 0.07, 0.12, -0.42 + 0.28 * i, 0.04, s * 0.52);
  const P = free(grp(R)); P.scale.setScalar(0.88);
  const feet = [-0.33, 0.33].map((x) => ball(P, '#343844', 0.17, x, 0.09, 0.12, 1.3, 0.55, 1.2));
  const body = grp(P, 0, 0.1, 0); bx(body, GR, 1.2, 0.72, 0.72, 0, 0.42, 0); bx(body, GD, 1.24, 0.1, 0.76, 0, 0.1, 0); bx(body, '#20303c', 0.96, 0.34, 0.04, 0, 0.45, 0.37);
  const open = [-0.23, 0.23].map((x) => bx(body, '#7dfce8', 0.2, 0.2, 0.03, x, 0.45, 0.4)), shut = [-0.23, 0.23].map((x) => { const g = grp(body, x, 0.45, 0.41); lid(g, '#7dfce8', 0, 0, 0, 0.14, 0.032); return g; });
  const cap = grp(body, -0.12, 0.78, 0); rod(cap, PALE, [0, -0.02, 0], [0, 0.09, 0], 0.38); rod(cap, CAP, [0, 0.08, 0], [0, 0.42, 0], 0.35, 0.13);
  const tip = grp(cap, 0, 0.4, 0); rod(tip, CAP, [0, 0, 0], [-0.44, -0.03, 0], 0.13, 0.06); ball(tip, CAP, 0.13, 0, 0, 0); ball(tip, PALE, 0.14, -0.5, -0.05, 0);
  const W = free(grp(R)), wheel = gear(W, '#ffb02e', 1); const z = snore(G, 0.5, 1.32, 0.3, { size: 0.5, beats: 2, dy: 0.42 });
  return { G, tick(u) {
    const t = u * T, h1 = S(0.85, 1.3, t), h2 = S(2.35, 2.8, t), awake = env(t, 0.72, 0.85, 2.8, 2.95), hop = sin(PI * h1) + sin(PI * h2), br = sin(u * TAU * 2) * (1 - awake);
    const sq = bump(t, 0.72, 0.95) + bump(t, 1.22, 1.45) + bump(t, 2.25, 2.45) + 1.3 * bump(t, 2.72, 3.05), x = -1.2 * (h1 - h2);
    P.position.set(x, 0.14 * S(0.65, 0.35, -x) * (x > -0.65 ? 1 : 0) + 0.3 * hop, 0);
    P.position.y = max(P.position.y, 0.14 * (1 - S(0.4, 0.9, -x)) + 0.3 * hop);
    body.position.y = 0.04 + 0.08 * awake; body.scale.set(1 - 0.02 * br + 0.07 * sq, 1 + 0.05 * br - 0.12 * sq, 1); body.rotation.z = 0.05 * (1 - awake) + 0.1 * (sin(PI * h1) - sin(PI * h2));
    feet.forEach((f) => { f.position.y = 0.09 - 0.04 * min(1, hop); });
    open.forEach((e) => { e.visible = awake > 0.15; e.scale.y = max(0.01, 0.62 * awake); e.position.x = (e === open[0] ? -0.23 : 0.23) + 0.09 * env(t, 0.75, 0.9, 2.15, 2.4); }); shut.forEach((e) => { e.visible = awake <= 0.15; });
    cap.rotation.z = 0.05 * br; tip.rotation.z = 0.35 + 0.2 * br - 0.9 * min(1, hop);
    const gx = 1.03 * (1 - S(0.92, 1.4, t)), edge = max(0, gx - 0.62), wy = max(0.47, 0.15 + Math.sqrt(max(0, 0.47 ** 2 - edge ** 2))); W.position.set(gx, wy + 0.22 * S(2.2, 2.42, t), 0); wheel.rotation.z = (1.03 - gx) / 0.46 - TAU * 1.25 * S(1.3, 2.4, t); show(W, 0.92 * pop(0.62, 2.45, t, 0.2));
    z(u, 1 - min(1, awake * 2));
  } };
}
sketch('idle-bot-kernel--quick', idleBot, 1.45, 0.94, 0, 3.6);

// ================= kernel: the stone lantern sleeps on, whatever hits it
function sleeper() {
  const { G, R } = stage(0.35), ST = '#9aa3b8', ST2 = '#6d7690', ST3 = '#c3cadb', T = 3;
  bx(R, ST2, 0.95, 0.16, 0.7, 0, 0.08, 0); bx(R, ST, 0.7, 0.12, 0.55, 0, 0.22, 0); rod(R, ST, [0, 0.26, 0], [0, 0.78, 0], 0.23, 0.2);
  const top = grp(R, 0, 0.7, 0), head = grp(top, 0, 0.4, 0); bx(head, ST, 0.98, 0.72, 0.56, 0, 0, 0); bx(head, ST2, 1.08, 0.09, 0.64, 0, -0.39, 0);
  for (const x of [-0.24, 0.24]) lid(head, INK, x, 0.08, 0.29, 0.17, 0.036); const mouth = ball(head, INK, 0.07, 0, -0.17, 0.27, 1.1, 1, 0.5);
  const cap = grp(top, 0, 0.86, 0); rod(cap, ST2, [0, -0.1, 0], [0, 0.12, 0], 0.72, 0.3); rod(cap, ST3, [0, -0.14, 0], [0, -0.1, 0], 0.74); rod(cap, ST, [0, 0.12, 0], [0, 0.2, 0], 0.16); ball(cap, ST3, 0.12, 0, 0.25, 0);
  // a kill order: from the side, off the stone, onto the ground
  const orders = [-1, 1].map((s) => { const g = free(grp(R)); rod(g, '#e0362e', [0, 0, -0.05], [0, 0, 0.05], 0.24); for (const a of [1, -1]) bx(g, '#ffffff', 0.32, 0.08, 0.04, 0, 0, 0.065).rotation.z = a * TAU / 8; const f = face(G, 0, 0, 0); put(f, R, s * 0.62, 1.12, 0.45); return { g, s, fx: burst(f, 5, (p) => star(p, '#ffe14a', 0.2, 0, 0, 4, 0.13), 0.4) }; });
  const z = snore(G, 0.42, 1.98, 0.3, { size: 0.5, dx: 0.4, dy: 0.12 });
  return { G, tick(u) {
    const br = sin(u * TAU * 2); let jolt = 0;
    orders.forEach(({ g, s, fx }, i) => {
      const t = ((u - i * 0.5 + 1) % 1) * T, fly = min(1, max(0, (t - 0.1) / 0.4)), off = min(1, max(0, (t - 0.5) / 0.4)), hop = min(1, max(0, (t - 0.9) / 0.22));
      const p = mix(mix([s * 1.5, 1.42, 0.3], [s * 0.79, 1.08, 0.3], fly), [s * 1.12, 0.24, 0.42], off); p[1] += 0.22 * sin(PI * off) + 0.1 * sin(PI * hop); g.position.set(...p); g.rotation.set(-0.15, 0.15, -s * (5 * fly - TAU * 0.8 * off) + s * 0.03);
      show(g, S(0.02, 0.2, t) * (1 - S(2.65, 2.95, t))); fx((t - 0.48) / 0.4); if (t > 0.5) jolt += -s * Math.exp(-6 * (t - 0.5)) * sin((t - 0.5) * 22) * (1 - S(1, 1.4, t));
    });
    top.rotation.z = 0.05 * jolt; head.scale.set(1 + 0.012 * br, 1 + 0.02 * br, 1); cap.position.y = 0.875 + 0.02 * br; cap.rotation.z = 0.05 * jolt; mouth.scale.set(1.1 + 0.35 * br, 1 + 0.5 * br, 0.5); z(u, 1);
  } };
}
sketch('stone-sleeper-kernel--quick', sleeper, 1.36, 1.04, 0, 3);

// ================= kernel entry: the officer checks one sheet and stamps another
function inspector() {
  const { G, R } = stage(-0.15), COAT = '#2f5fb0', DARK = '#1e2f5c', DX = 0.66, CZ = 0.12, T = 4;
  const desk = free(grp(R, DX, 0, 0.1)); bx(desk, '#8a6248', 0.72, 0.4, 0.42, 0, 0.2, 0); bx(desk, '#a87a52', 0.88, 0.08, 0.56, 0, 0.43, 0);
  const card = free(grp(R, DX, 0.86, CZ)); bx(card, '#fffdf2', 0.72, 0.78, 0.05, 0, 0, 0);
  const cup = grp(card, 0, 0, 0.04); bx(cup, '#2f7fe0', 0.33, 0.32, 0.03, -0.05, -0.07, 0); ring(cup, '#2f7fe0', 0.11, 0.035, 0.14, -0.06, 0); for (const x of [-0.13, 0.03]) rod(cup, '#2f7fe0', [x, 0.15, 0], [x + 0.04, 0.3, 0], 0.03);
  const back = grp(card, 0, 0, -0.04); back.rotation.y = PI; ball(back, INK, 0.25, -0.03, -0.08, 0, 1, 1, 0.18); rod(back, INK, [0.08, 0.1, 0], [0.17, 0.23, 0], 0.05); ball(back, '#ff5a3a', 0.1, 0.2, 0.27, 0, 1, 1, 0.3);
  const man = free(grp(R)); rod(man, COAT, [0, 0, 0], [0, 0.92, 0], 0.4, 0.24); rod(man, DARK, [0, 0.36, 0], [0, 0.46, 0], 0.345, 0.325); for (const y of [0.6, 0.76]) ball(man, '#ffd23e', 0.045, 0.15, y, 0.3 - 0.17 * (y - 0.5));
  const head = grp(man, 0, 1.14, 0); ball(head, '#f3c7a0', 0.34, 0, 0, 0, 1, 0.98, 0.95); const eyes = [-0.13, 0.13].map((x) => eyeball(head, x, 0.05, 0.27, 0.095));
  for (const s of [-1, 1]) ball(head, '#5a3422', 0.12, s * 0.09, -0.13, 0.3, 1.25, 0.5, 0.5).rotation.z = -s * 0.3; const mouth = ball(head, INK, 0.075, 0, -0.23, 0.25, 1, 1, 0.5);
  const hat = grp(head, 0, 0.2, 0); rod(hat, DARK, [0, 0, 0], [0, 0.12, 0], 0.32); rod(hat, COAT, [0, 0.12, 0], [0, 0.26, -0.01], 0.32, 0.43); ball(hat, COAT, 0.43, 0, 0.26, -0.01, 1, 0.14, 1); ball(hat, INK, 0.27, 0, 0.0, 0.25, 1, 0.12, 0.75); ball(hat, '#ffd23e', 0.075, 0, 0.15, 0.36, 1, 1.1, 0.5);
  const arm = free(grp(R)), sleeve = link(arm, COAT, 0.095, 0.08), stamp = grp(arm); ball(stamp, '#ffffff', 0.12, 0, 0, 0); rod(stamp, '#8a5230', [0, 0.16, 0], [0, -0.2, 0], 0.055); ball(stamp, '#a8683c', 0.09, 0, 0.17, 0); rod(stamp, '#e0483c', [0, -0.18, 0], [0, -0.3, 0], 0.19, 0.16);
  const thief = free(grp(R)), SL = '#7a4fb0', t1 = link(thief, SL, 0.085), t2 = link(thief, SL, 0.075), tj = ball(thief, SL, 0.085, 0, 0, 0), glove = grp(thief); ball(glove, '#ffffff', 0.13, 0, 0, 0); for (const x of [-0.06, 0.06]) rod(glove, '#ffffff', [x, 0, 0.05], [x, -0.11, 0.1], 0.045);
  const boom = face(G, 0, 0, 0); put(boom, R, DX, 0.92, 0.55); star(boom, '#ff7a2a', 1.35, 0, 0, 9, 0.3); star(boom, '#ffd84a', 0.95, 0, 0, 9, 0.3).position.z = 0.08; star(boom, '#fff6d0', 0.5, 0, 0, 9, 0.3).position.z = 0.16;
  const puffs = [[-0.2, 0.6, 0.26], [0.22, 0.66, 0.24], [0.02, 0.86, 0.3], [0.2, 1.08, 0.2]].map(([x, y, q]) => { const g = free(grp(R)); ball(g, '#b9bccb', q, 0, 0, 0); return { g, x, y }; });
  const ok = face(G, 0, 0, 0); tickSign(ok, '#6fdc6a', 0.66); put(ok, R, DX, 1.62, 0.1);
  return { G, tick(u) {
    const t = u * T, HIT = 2.15, read = 1 - S(0.75, 1.0, t) + S(3.45, 3.8, t), away = env(t, 0.75, 1.0, 1.85, 2.1), hurt = env(t, HIT, HIT + 0.12, 2.75, 3.15), askew = env(t, HIT, HIT + 0.14, 2.95, 3.3), br = sin(u * TAU * 3);
    man.position.set(-0.45 - 0.12 * hurt, 0.18 * bump(t, HIT, HIT + 0.4), 0.05); man.rotation.z = -0.1 * read + 0.05 * away + 0.16 * hurt; head.rotation.y = 0.45 + 0.6 * read - 0.95 * away; head.rotation.z = -0.13 * bump(t, 0.15, 0.55); head.position.y = 1.14 + 0.01 * br; hat.position.set(0.05 * askew, 0.2 + 0.05 * askew + 0.05 * bump(t, HIT, HIT + 0.5), 0); hat.rotation.z = -0.42 * askew;
    eyes.forEach(({ e, look }) => { look(0.3 * read - 0.2 * away, -0.25 * read + 0.35 * away); e.scale.setScalar(1 + 0.35 * hurt); e.scale.y *= 1 - 0.85 * hump(0.88, 1.04, t); }); size(mouth, hurt > 0.05 ? hurt : 0, 1, 1, 0.5);
    const flip = S(1.22, 1.55, t), gone = t > HIT + 0.03 && t < 3.0; card.rotation.y = t > 2.9 ? 0 : -PI * flip; card.position.y = 0.86 + (t > 2.9 ? 0.4 * (1 - S(3.0, 3.35, t)) : 0); show(card, t < 2.9 ? 1 - S(HIT, HIT + 0.1, t) : S(3.0, 3.2, t));
    const up = env(t, 0.9, 1.2, 1.57, 1.9), g = [DX + 0.02, L(0.2, 1.34, up), L(-0.42, 0, S(0.75, 1, up))], j = [DX + 0.02, L(0.12, 1.16, up), -0.38], b = [DX + 0.02, 0.08, -0.38]; thief.visible = up > 0.02; place(t1, b, j); place(t2, j, g); tj.position.set(...j); glove.position.set(...g); glove.rotation.y = -0.5 * sin(PI * flip);
    const lift = env(t, 0.8, 1.05, 1.85, 2.1), press = S(1.88, HIT, t) * (1 - S(HIT + 0.08, HIT + 0.4, t)); let hp = [-0.98, 0.72 + 0.012 * br, 0.4]; hp = mix(hp, [-1.12, 1.32, 0.42], max(lift, hurt * (1 - press))); hp = mix(hp, [DX - 0.1, 0.92, CZ + 0.36], press); hp[1] += 0.28 * sin(PI * press);
    place(sleeve, [man.position.x - 0.14, 0.78 + man.position.y, 0.24], hp); stamp.position.set(...hp); stamp.rotation.x = PI / 2 * press;
    puffs.forEach(({ g, x, y }, i) => { const k = (t - HIT - 0.2 - 0.03 * i) / 0.58; g.position.set(DX + 0.06 + x * (1 + 0.3 * k), y + 0.12 + 0.35 * max(0, k), 0.12); show(g, k <= 0 || k >= 1 ? 0 : S(0, 0.25, k) * (1 - S(0.55, 1, k))); }); show(boom, 1.1 * env(t, HIT, HIT + 0.12, HIT + 0.3, HIT + 0.55)); boom.children.forEach((o, i) => { o.rotation.z = (i - 1) * 0.5 * (t - HIT); }); show(ok, pop(0.12, 0.98, t, 0.2));
  } };
}
sketch('card-swapper-kernel-entry--quick', inspector, 1.26, 0.97, 0, 4);

// ================= kernel entry: one hop over the line, the other cap
function twoHat() {
  const { G, R } = stage(0.36), BLUE = '#3a78e0', RED = '#e0483c', T = 2.8;
  const floorG = free(grp(R)); bx(floorG, '#27498f', 1.1, 0.08, 1.0, -0.6, 0.04, 0); bx(floorG, '#93302a', 1.1, 0.08, 1.0, 0.6, 0.04, 0); bx(floorG, '#ffd23a', 0.12, 0.13, 1.0, 0, 0.065, 0);
  const P = free(grp(R)), feet = [0.2, -0.2].map((z) => ball(P, '#343844', 0.14, 0, 0.08, z, 1.3, 0.55, 1));
  const body = grp(P, 0, 0.1, 0); ball(body, '#d8dce8', 0.42, 0, 0.42, 0); ball(body, '#20303c', 0.3, 0.18, 0.46, 0, 0.88, 0.62, 1.05);
  const es = [-0.13, 0.13].map((z) => ball(body, '#7dfce8', 0.08, 0.42, 0.47, z, 0.5, 1.2, 1));
  const cap = grp(body, 0, 0.8, 0), c1 = own(ball(cap, BLUE, 0.34, 0, 0, 0, 1, 0.75, 1)), c2 = own(bx(cap, BLUE, 0.32, 0.06, 0.5, 0.36, 0, 0)); ball(cap, PALE, 0.08, 0, 0.27, 0);
  return { G, tick(u) {
    const t = u * T, h1 = S(0.3, 0.85, t), h2 = S(1.7, 2.25, t), air = sin(PI * h1) + sin(PI * h2), x = 0.6 * (2 * (h1 - h2) - 1), sq = bump(t, 0.12, 0.38) + bump(t, 0.78, 1.05) + bump(t, 1.52, 1.78) + bump(t, 2.18, 2.45), turn = S(1.15, 1.45, t) - S(2.5, 2.8, t);
    P.position.set(x, 0.08 + 0.42 * air, 0); body.rotation.y = -0.62 - 1.9 * turn; feet.forEach((f, i) => { f.position.set(0, 0.08 - 0.04 * air, i ? -0.2 : 0.2); }); 
    const a = -(0.62 + 1.9 * turn); feet.forEach((f, i) => { const s = i ? -0.2 : 0.2; f.position.set(sin(a) * s, 0.08 - 0.04 * air, cos(a) * s); f.rotation.y = a; });
    body.scale.set(1 + 0.12 * sq, 1 - 0.16 * sq + 0.012 * sin(u * TAU * 4), 1 + 0.12 * sq);
    const k1 = S(0.36, 0.84, t), k2 = S(1.76, 2.24, t), col = C(BLUE).lerp(C(RED), S(0.55, 0.65, t) - S(1.95, 2.05, t)); c1.material.color.copy(col); c2.material.color.copy(col);
    cap.position.y = 0.8 + 0.3 * (sin(PI * k1) + sin(PI * k2)) - 0.03 * sq; cap.rotation.x = TAU * (k1 + k2);
    es.forEach((e) => e.scale.set(0.5, 1.2 * (1 - 0.88 * (hump(1.2, 1.4, t) + hump(2.55, 2.75, t))), 1));
  } };
}
sketch('mode-hat-kernel-entry--quick', twoHat, 1.2, 0.94, 0, 2.8);

// ================= kernel VFS: two pages in, bin on its head, nothing out
function bucket() {
  const { G, R } = stage(0.15), TIN = '#9fb0bc', TD = '#687884', T = 3.4;
  const P = free(grp(R, 0, 0.53, 0)), Q = grp(P, 0, -0.53, 0);
  const feet = [-0.24, 0.24].map((x) => ball(Q, '#4a4458', 0.14, x, 0.08, 0.1, 1.2, 0.55, 1.3)), legs = [0, 1].map(() => link(Q, '#4a4458', 0.05));
  const shell = grp(Q, 0, 0.64, 0); add(shell, new THREE.CylinderGeometry(0.52, 0.38, 0.72, 20, 1, true), TIN); add(shell, new THREE.CylinderGeometry(0.5, 0.37, 0.7, 20, 1, true), '#1c2028', 0, 0.01, 0); add(shell, new THREE.CylinderGeometry(0.38, 0.38, 0.05, 20), TD, 0, -0.35, 0);
  ring(shell, TD, 0.52, 0.045, 0, 0.36, 0).rotation.x = PI / 2; ring(shell, TD, 0.43, 0.022, 0, -0.14, 0).rotation.x = PI / 2;
  const eyes = [-0.18, 0.18].map((x) => eyeball(shell, x, 0.06, 0.45, 0.135));
  const pages = [0, 1].map(() => { const g = free(grp(R)); bx(g, '#fffdf2', 0.42, 0.52, 0.035, 0, 0, 0); for (let i = 0; i < 4; i++) for (const z of [-1, 1]) bx(g, '#4a78d8', i === 3 ? 0.16 : 0.28, 0.035, 0.012, i === 3 ? -0.06 : 0, 0.16 - 0.105 * i, z * 0.022); return g; });
  return { G, tick(u) {
    const t = u * T, gulp = bump(t, 0.5, 0.78) + bump(t, 1.0, 1.28), f1 = S(1.35, 1.8, t), f2 = S(2.75, 3.2, t), over = env(t, 1.75, 1.85, 2.7, 2.8);
    const shakes = [1.88, 2.14, 2.4].reduce((a, s) => a + sin(PI * min(1, max(0, (t - s) / 0.26))), 0), sh = sin((t - 1.88) * TAU * 7.7) * env(t, 1.88, 1.95, 2.55, 2.66);
    P.rotation.z = -PI * (f1 + f2) + 0.13 * sh; P.position.y = 0.53 + 0.42 * (sin(PI * f1) + sin(PI * f2)) + 0.4 * shakes + 0.09 * Math.abs(sh);
    const sq = gulp + bump(t, 1.22, 1.42) + bump(t, 3.12, 3.38); shell.position.y = 0.64 - 0.05 * sq; shell.scale.set(1 + 0.08 * sq, 1 - 0.1 * sq, 1 + 0.08 * sq);
    legs.forEach((l, i) => { const x = i ? 0.24 : -0.24, k = over * 0.07 * sin(t * 24 + i * PI); feet[i].position.set(x + k, 0.08, 0.1); place(l, [x * 0.85, shell.position.y - 0.34, 0], [x + k, 0.08, 0.08]); });
    eyes.forEach(({ e, look }) => { look(0.15 * sh, 0.9 * env(t, 0.02, 0.12, 0.98, 1.15) - 0.75 * over); e.scale.y = 1 - 0.7 * min(1, gulp); });
    pages.forEach((g, i) => { const k = min(1, max(0, (t - 0.5 * i + 0.0) / 0.62)), s = i ? -1 : 1; g.position.set(s * 0.72 * (1 - k) ** 1.3, 1.98 - 1.4 * k ** 1.7, 0.02); g.rotation.set(0.25 * sin(k * 5), 0.4, s * (0.7 - 0.7 * k) + 0.25 * sin(k * 9) * (1 - k)); show(g, k <= 0 || k >= 1 ? 0 : S(0, 0.2, k) * (1 - 0.35 * S(0.6, 0.85, k)) * (1 - S(0.88, 1, k))); });
  } };
}
sketch('bottomless-bin-kernel-vfs--quick', bucket, 1.27, 1.04, 0, 3.4);

// ================= memory: the quill fills its four boxes and is thrown back at the fifth
function quill() {
  const { G, R } = stage(0.2, -0.14), T = 3.4, BOX = [-1.1, -0.6, -0.1, 0.4];
  const row = free(grp(R)); for (const x of BOX) { bx(row, '#8a5a34', 0.49, 0.1, 0.72, x, 0.05, 0); bx(row, '#f4e6c2', 0.42, 0.03, 0.64, x, 0.1, 0); }
  bx(row, '#a01f1c', 0.49, 0.1, 0.72, 0.9, 0.05, 0); for (let i = 0; i < 3; i++) bx(row, i % 2 ? '#fff4e6' : '#ec3b36', 0.44, 0.03, 0.215, 0.9, 0.1, -0.215 + 0.215 * i);
  bx(row, '#2c7468', 0.49, 0.1, 0.72, 1.4, 0.05, 0); bx(row, '#bff0de', 0.42, 0.03, 0.64, 1.4, 0.1, 0);
  const squig = (p, c, x) => { const g = free(grp(p, x, 0.13, 0.12)); tube(g, c, [[-0.13, 0, 0.09], [-0.07, 0, -0.09], [0, 0, 0.09], [0.07, 0, -0.09], [0.14, 0, 0.06]], 0.034); return g; };
  squig(row, '#1f7a5c', 1.4); const marks = BOX.map((x) => squig(R, '#2a5ad8', x));
  const gate = free(grp(R, 0.76, 0.1, 0)); for (let i = 0; i < 5; i++) bx(gate, i % 2 ? '#fff4e6' : '#ec3b36', 0.1, 0.19, 0.15, 0, 0.24, -0.3 + i * 0.15); for (const z of [-0.3, 0.3]) bx(gate, '#8b2a2a', 0.07, 0.18, 0.08, 0, 0.09, z);
  const no = face(G, 0, 0, 0); cross(no, '#ff5a52'); put(no, R, 1.36, 1.0, 0);
  // the bird's feather: a nib, a shaft, a plume with a cut in its edge, and two eyes
  const Q = grp(R), F = grp(Q); rod(F, '#2a2636', [0, 0, 0], [0, 0.17, 0], 0.012, 0.06); rod(F, '#e0b050', [0, 0.15, 0], [0, 0.55, 0], 0.05, 0.045);
  const pl = (c, pts, d, z = 0) => { const sh = new THREE.Shape(); sh.moveTo(...pts[0]); sh.splineThru(pts.slice(1).map((p) => new THREE.Vector2(...p))); const q = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 20 }); q.translate(0, 0, z - d / 2); return add(F, q, c); };
  // plume: each side a row of barbs that end in points, with a cut on either side
  const edge = [[0, 0.34], [0.2, 0.36], [0.19, 0.46], [0.33, 0.52], [0.3, 0.62], [0.4, 0.72], [0.34, 0.8], [0.42, 0.92], [0.17, 0.98], [0.4, 1.12], [0.32, 1.18], [0.34, 1.32], [0.22, 1.36], [0.16, 1.52], [0.04, 1.54], [-0.12, 1.72], [-0.16, 1.54], [-0.28, 1.5], [-0.26, 1.38], [-0.38, 1.28], [-0.14, 1.12], [-0.42, 1.08], [-0.36, 0.96], [-0.42, 0.84], [-0.34, 0.76], [-0.36, 0.62], [-0.24, 0.56], [-0.22, 0.42], [-0.08, 0.42]];
  { const q = new THREE.ExtrudeGeometry(new THREE.Shape(edge.map(([a, b]) => new THREE.Vector2(a, b))), { depth: 0.12, bevelEnabled: false }); q.translate(0, 0, -0.06); add(F, q, '#ffffff'); } tube(F, '#d79a34', [[0, 0.5, 0.07], [0.01, 0.9, 0.07], [-0.02, 1.2, 0.07], [-0.1, 1.6, 0.07]], 0.028);
  for (const s of [-1, 1]) for (const y of [0.56, 1.12, 1.3]) rod(F, '#a9bce0', [s * 0.05, y - 0.05, 0.06], [s * 0.26, y + 0.09, 0.06], 0.02);
  const eyes = [-0.125, 0.125].map((x) => eyeball(F, x * 1.1, 0.82, 0.09, 0.125));
  return { G, tick(u) {
    const t = u * T, D = 0.3, at = (i) => 0.12 + D * i; // a dab in each box, then two runs at the barrier, then one leap home
    let x = BOX[0], y = 0; for (let i = 1; i < 4; i++) { const k = S(at(i) - 0.2, at(i), t); x += 0.5 * k; y += 0.17 * sin(PI * k); }
    const hits = [1.32, 1.86]; let bend = 0; for (const h of hits) { const go = t < h ? S(h - 0.2, h, t) ** 1.5 : 1 - S(h, h + 0.24, t); x += 0.17 * go; if (t > h) { bend += Math.exp(-5 * (t - h)) * sin((t - h) * 17) * (1 - S(0.42, 0.54, t - h)); y += 0.14 * sin(PI * S(h, h + 0.24, t)); } }
    const home = S(2.6, 3.15, t); x = L(x, BOX[0], home); y += 0.45 * sin(PI * home);
    Q.position.set(x, 0.12 + y, 0.12); const dab = [0, 1, 2, 3].reduce((a, i) => a + bump(t, at(i) - 0.06, at(i) + 0.14), 0) + bump(t, 3.1, 3.3), run = hits.reduce((a, h) => a + env(t, h - 0.22, h - 0.05, h, h + 0.05), 0);
    F.rotation.z = 0.1 - 0.1 * dab - 0.18 * run + 0.42 * bend + 0.3 * bump(t, 2.6, 3.15); F.scale.set(1 + 0.05 * dab, 1 - 0.09 * dab, 1);
    marks.forEach((g, i) => { const k = S(at(i) - 0.04, at(i) + 0.12, t) * (1 - S(2.6 + 0.07 * (3 - i), 2.8 + 0.07 * (3 - i), t)); g.visible = k > 0.03; g.scale.set(max(0.01, k), 1, max(0.01, k)); });
    const shock = env(t, 1.32, 1.4, 2.4, 2.6); eyes.forEach(({ e, look }) => { look(0.6 - 1.2 * home * (1 - S(3.15, 3.3, t)), -0.35 + 0.4 * shock); e.scale.setScalar(1 + 0.22 * shock); e.scale.y *= 1 - 0.88 * (hump(3.1, 3.3, t) + hump(2.2, 2.38, t)); });
    gate.rotation.z = -hits.reduce((a, h) => a + (t > h ? 0.3 * Math.exp(-6 * (t - h)) * sin((t - h) * 24) : 0), 0) * (1 - S(2.4, 2.6, t)); show(no, pop(1.3, 2.6, t, 0.18) * (0.66 + 0.16 * bump(t, 1.84, 2.1)));
  } };
}
sketch('runaway-quill-mm-kernel-mm--quick', quill, 1.42, 0.8, 0, 3.4);

// ================= memory: one shove, and the green gaps are one green space
function walrus() {
  const { G, R } = stage(0.27, -0.1);
  const a = '#c9785c', d = '#8e4a3c', l = '#efb59a', P = 0.4, HOME = [0.1, 0.9, 1.7], ROW = [0.9, 1.3, 1.7];
  const lane = free(grp(R)); bx(lane, '#454d78', 3.75, 0.08, 1.2, 0.1, 0.04, 0); for (const x of [-1.8, 2.0]) bx(lane, '#8b8fa3', 0.1, 0.34, 1.2, x, 0.17, 0);
  const pads = [0, 1, 2].map(() => free(bx(R, '#7dea7a', 1, 0.03, 1.06, 0, 0.09, 0))); // free floor: between the pages, and behind them
  const used = HOME.map(() => { const j = block(R, '#3fb6e0', 0.385, 0.385, 0.385); return j; });
  const K = grp(R); K.scale.setScalar(0.84);
  const chest = ball(K, a, 0.46, 0, 0, 0), belly = ball(K, a, 0.4, 0, 0, 0, 1.15, 0.9, 0.95), rear = ball(K, a, 0.28, 0, 0, 0, 1.25, 0.8, 0.95);
  const fan = [-1, 1].map(() => ball(K, d, 0.14, 0, 0, 0, 1.6, 0.35, 0.8));
  const H = grp(K); ball(H, a, 0.3, 0, 0, 0); const snout = grp(H, 0.2, -0.08, 0);
  for (const s of [-1, 1]) { ball(snout, l, 0.15, 0.04, 0, s * 0.11); rod(snout, '#fff8e0', [0.04, -0.08, s * 0.09], [0.1, -0.46, s * 0.13], 0.065, 0.025); }
  ball(snout, INK, 0.055, 0.17, 0.1, 0, 0.8, 0.7, 1.4);
  const eyes = [-1, 1].map((s) => { const g = grp(H, 0.17, 0.13, s * 0.21); ball(g, '#fff8e0', 0.08, 0, 0, 0); ball(g, INK, 0.047, 0.044, 0.004, s * 0.04); return g; });
  const neck = ball(K, a, 0.34, 0, 0, 0);
  const arm = [-1, 1].map((s) => ({ s, up: link(K, d, 0.11, 0.1), j: ball(K, d, 0.11, 0, 0, 0), f: ball(K, d, 0.12, 0, 0, 0, 2, 0.5, 1.2) }));
  return { G, tick(u) {
    // it shoves the pages against the wall (0-1.3), slides back so the one wide space shows (1.3-2.2), slaps the floor and they spread again
    const t = u * 3, front = key(t, [[0, -0.1], [1.3, 0.7], [1.36, 0.7], [1.66, -0.1], [3, -0.1]]);
    const push = 1 - S(1.3, 1.45, t) + S(2.7, 2.95, t), lead = push, proud = env(t, 1.55, 1.72, 2.0, 2.12), rise = env(t, 2.08, 2.24, 2.27, 2.37), low = 0.5 * push, reach = 0, br = sin(u * TAU * 3);
    const hx = -0.33 - 0.06 * push + 0.2 * reach, hy = 0.8 + 0.1 * lead + 0.2 * proud + 0.18 * rise - 0.2 * low + 0.012 * br;
    K.position.x = front;
    H.position.set(hx, hy, 0); H.rotation.z = -0.5 * low + 0.3 * proud;
    const bxp = -0.68 + 0.06 * reach, cy = 0.5 + 0.06 * lead + 0.1 * proud + 0.14 * rise + 0.008 * br;
    chest.position.set(bxp, cy, 0); chest.scale.set(1.05 + 0.06 * lead, 1 + 0.015 * br + 0.1 * proud, 0.95);
    belly.position.set(bxp - 0.36 - 0.05 * lead, 0.43 + 0.08 * lead + 0.05 * rise, 0); rear.position.set(bxp - 0.64 - 0.09 * lead, 0.33, 0);
    fan.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(rear.position.x - 0.32, 0.17, s * 0.18); f.rotation.y = s * (0.5 + 0.15 * sin(u * TAU * 5)); });
    neck.position.set(L(bxp, hx, 0.62), L(cy, hy, 0.62), 0);
    eyes.forEach((e) => { e.scale.setScalar(1 - 0.9 * max(env(t, 0.15, 0.3, 1.2, 1.35), env(t, 1.6, 1.7, 1.95, 2.05))); });
    arm.forEach(({ s, up, j, f }) => { const sh = [bxp + 0.16, cy - 0.12, s * 0.33], ft = [bxp + 0.24 + 0.1 * lead, 0.16 + 0.1 * lead * Math.abs(sin(u * TAU * 7)) + 0.34 * rise, s * 0.56]; place(up, sh, ft); j.position.set(...sh); f.position.set(...ft); f.rotation.z = 0.5 * rise; });
    // the used pages: pushed, each by the one before it; the slap makes them slide apart again
    const apart = S(2.37, 2.72, t); let prev = -9;
    const X = t < 1.36 ? HOME.map((h, i) => (prev = i ? max(h, prev + P) : max(h, front + 0.2))) : ROW.map((r, i) => L(r, HOME[i], apart));
    used.forEach((j, i) => { j.position.set(X[i], 0.274 + 0.07 * hump(2.36, 2.56, t) * (i < 2 ? 1 : 0.6), 0); });
    const pad = (o, a, b, y = 0) => { const n = b - a; o.visible = n > 0.03; o.scale.x = max(0.01, n); o.position.set((a + b) / 2, 0.09 + y, 0); };
    pad(pads[0], X[0] + 0.21, X[1] - 0.21); pad(pads[1], X[1] + 0.21, X[2] - 0.21); pad(pads[2], -0.12, X[0] - 0.21, 0.07 * bump(t, 1.62, 1.95));
  } };
}
sketch('walrus-runtime--quick', walrus, 1.72, 0.6, 0, 3);
