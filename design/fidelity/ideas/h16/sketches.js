// Set h16: the weasel who opens a parcel on its way, leaves a bug in the server inside, and seals it again.
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, m, grp, add, ball, bx, INK, sketch } from '../lib/kit.js';
const PI = Math.PI, L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const key = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const k = S(K[i - 1][0], K[i][0], t), a = K[i - 1][1], b = K[i][1]; return Array.isArray(a) ? L3(a, b, k) : L(a, b, k); } return K.at(-1)[1]; };
const UP = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3();
const bone = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
const link = (o, a, b) => { A.set(...a); B.set(...b).sub(A); const l = max(1e-3, B.length()); o.position.copy(A).addScaledVector(B, 0.5); o.scale.y = l; o.quaternion.setFromUnitVectors(UP, B.multiplyScalar(1 / l)); };
const bez = (P, k) => { const j = 1 - k; return [0, 1, 2].map((i) => j * j * j * P[0][i] + 3 * j * j * k * P[1][i] + 3 * j * k * k * P[2][i] + k * k * k * P[3][i]); };

// ---- signs, drawn on the finished picture in whole pixels
const HALF = 0.93, CY = 0.68, YAW = 0.55, PIT = 0.32, U = H / 2 / HALF;
const at = (x, y, z) => { const q = x * sin(YAW) + z * cos(YAW); return [W / 2 + (x * cos(YAW) - z * sin(YAW)) * U, H / 2 - ((y - CY) * cos(PIT) - q * sin(PIT)) * U]; };
const GL = { 0: '111101101101111', 1: '010110010010111', u: '000101101101111', n: '000110101101101', o: '000111101101111', p: '000111101111100', e: '000111111100111', d: '001111101101111', t: '010111010010011', s: '000011110011110', a: '000011101101111', l: '010010010010011' };
const word = (g, s, x, y, c) => { g.fillStyle = c; [...s].forEach((h, k) => [...GL[h]].forEach((b, i) => b === '1' && g.fillRect(x + k * 4 + i % 3, y + floor(i / 3), 1, 1))); };
const TICK = [[0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1], [0, 2], [1, 3], [2, 4], [3, 3], [4, 2], [5, 1], [6, 0]];
const pill = (g, x, y, k) => { const w = Math.round(48 * k); if (w < 4) return; const l = Math.round(x - 23), t = Math.round(y - 5); g.save(); g.beginPath(); g.rect(Math.round(x - w / 2), t - 1, w, 13); g.clip(); g.fillStyle = '#07080e'; g.fillRect(l - 1, t - 1, 48, 13); g.fillStyle = '#fff4dc'; g.fillRect(l, t, 46, 11); word(g, 'unopened', l + 3, t + 3, '#4a3a5e'); g.fillStyle = '#23994a'; for (const [a, b] of TICK) g.fillRect(l + 37 + a, t + 3 + b, 1, 1); g.restore(); };
const digit = (g, ch, x, y, c) => { x = Math.round(x); y = Math.round(y); g.fillStyle = '#07080e'; g.fillRect(x - 3, y - 4, 7, 9); word(g, ch, x - 1, y - 2, c); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// ---- materials that dissolve in whole pixels: the walls of the parcel when we look through them
const veil = () => { const k = { value: 0 }, M = (c) => { const q = new THREE.MeshToonMaterial({ color: c, gradientMap: m('#ffffff').gradientMap, side: THREE.DoubleSide }); q.onBeforeCompile = (s) => { s.uniforms.gone = k; s.fragmentShader = 'uniform float gone;\nfloat b2(vec2 p){p=floor(p);return fract(p.x/2.+p.y*p.y*.75);}\n' + s.fragmentShader.replace('void main() {', 'void main() { if (b2(gl_FragCoord.xy*.5)*.25+b2(gl_FragCoord.xy)+.03 < gone) discard;'); }; return q; }; return { k, M }; };

const PX = 0.42, PW = 0.88, PH = 0.6, PD = 0.64; // the parcel
function parcel(G) {
  const P = grp(G, PX, 0, 0), v = veil(), KR = v.M('#c98d4e'), KR2 = v.M('#d9a263'), TAPE = v.M('#f0dcae'), RED = v.M('#e2392f'), LAB = v.M('#fff7e4'), INKM = v.M('#4a3a5e'), as = (o, M) => { o.material = M; return o; }, th = 0.04;
  const IN = '#22366e'; bx(P, IN, PW - 0.02, th, PD - 0.02, 0, th / 2, 0); bx(P, IN, PW - 0.02, PH, 0.02, 0, PH / 2, -PD / 2 + 0.03); bx(P, IN, 0.02, PH, PD - 0.04, -PW / 2 + 0.03, PH / 2, 0);
  bx(P, '#a8713a', PW, PH, 0.02, 0, PH / 2, -PD / 2 + 0.01); bx(P, '#a8713a', 0.02, PH, PD, -PW / 2 + 0.01, PH / 2, 0);
  as(bx(P, '#fff', PW, PH, 0.02, 0, PH / 2, PD / 2 - 0.01), KR); as(bx(P, '#fff', 0.02, PH, PD, PW / 2 - 0.01, PH / 2, 0), KR);
  as(bx(P, '#fff', 0.24, 0.17, 0.012, 0.2, 0.2, PD / 2 + 0.003), LAB); for (const [y, w] of [[0.235, 0.16], [0.2, 0.12], [0.165, 0.16]]) as(bx(P, '#fff', w, 0.016, 0.012, 0.2, y, PD / 2 + 0.008), INKM);
  const lid = grp(P, 0, PH, -PD / 2); as(bx(lid, '#fff', PW + 0.04, 0.05, PD + 0.04, 0, 0.025, PD / 2), KR2); as(bx(lid, '#fff', PW + 0.04, 0.1, 0.025, 0, -0.02, PD + 0.015), KR2);
  as(bx(lid, '#fff', 0.12, 0.012, PD + 0.05, -0.2, 0.055, PD / 2), TAPE); as(bx(lid, '#fff', 0.12, 0.13, 0.012, -0.2, -0.005, PD + 0.033), TAPE);
  const seal = grp(lid, -0.2, -0.05, PD + 0.045); const wax = as(add(seal, new THREE.CylinderGeometry(0.095, 0.105, 0.035, 14), '#fff'), RED); wax.rotation.x = PI / 2; const s2 = as(add(seal, new THREE.CylinderGeometry(0.05, 0.05, 0.02, 12), '#fff', 0, 0, 0.018), v.M('#ff8a78')); s2.rotation.x = PI / 2;
  // edges that stay when the walls are looked through
  const fr = grp(P), c = '#8fdcff', x = PW / 2, z = PD / 2, e = (a, b) => { const o = bone(fr, c, 0.011); link(o, a, b); }; for (const y of [0.02, PH + 0.03]) { e([-x, y, z], [x, y, z]); e([x, y, z], [x, y, -z]); e([x, y, -z], [-x, y, -z]); e([-x, y, -z], [-x, y, z]); } for (const [a, b] of [[-x, z], [x, z], [x, -z], [-x, -z]]) e([a, 0.02, b], [a, PH + 0.03, b]);
  // the server
  const SV = grp(P, 0.06, th, 0); bx(SV, '#aeb9d2', 0.66, 0.2, 0.46, 0, 0.1, 0); bx(SV, '#5d6a8c', 0.6, 0.13, 0.02, 0, 0.1, 0.235); for (let i = 0; i < 3; i++) bx(SV, '#dfe6f5', 0.11, 0.075, 0.02, -0.21 + i * 0.14, 0.1, 0.245); for (let i = 0; i < 2; i++) ball(SV, '#5dff86', 0.026, 0.19 + i * 0.07, 0.1, 0.25);
  return { P, lid, seal, fr, gone: (k) => { v.k.value = k * 1.4; fr.visible = k > 0.35; } };
}
function bug(G) { // the little spy: red, six legs, one feeler with a lamp
  const g = grp(G); ball(g, '#ff4438', 0.085, 0, 0.075, 0, 1.15, 0.85, 1); ball(g, '#2a1420', 0.05, 0.085, 0.075, 0.02); for (const s of [-1, 1]) { ball(g, '#ffffff', 0.027, 0.115, 0.1, 0.02 + s * 0.028); for (let i = 0; i < 3; i++) { const o = bone(g, '#2a1420', 0.012); link(o, [-0.05 + i * 0.05, 0.05, s * 0.06], [-0.07 + i * 0.07, 0, s * 0.115]); } }
  const f = bone(g, '#2a1420', 0.012); link(f, [0, 0.12, 0], [-0.03, 0.18, 0]); const lamp = ball(g, '#7a3030', 0.035, -0.03, 0.185, 0); const off = lamp.material, on = new THREE.MeshBasicMaterial({ color: '#ffe95e' }); return { g, lamp: (k) => { lamp.material = k > 0.5 ? on : off; lamp.scale.setScalar(k > 0.5 ? 1.4 : 1); } };
}
const FUR = '#b5602c', DARK = '#7c3b1c', CREAM = '#ffe9c4', PAW = '#5b2a16';
function weasel(G) {
  const N = 15, sp = Array.from({ length: N }, (_, i) => { const k = i / (N - 1), r = L(0.118, 0.082, k) + 0.008 * sin(k * PI); return { k, r, o: ball(G, FUR, r, 0, 0, 0), b: ball(G, CREAM, r * 0.86, 0, 0, 0) }; });
  const tl = Array.from({ length: 11 }, (_, i) => ball(G, i > 6 ? '#2b1a1c' : FUR, 0.05 + 0.012 * sin(i / 10 * PI) * 1.3 - 0.0012 * i, 0, 0, 0));
  const legs = [-1, 1].map((s) => ({ s, th: ball(G, FUR, 0.088, 0, 0, 0, 1, 1.15, 0.85), lo: bone(G, FUR, 0.036), ft: ball(G, PAW, 0.055, 0, 0, 0, 1.6, 0.7, 1) }));
  const arms = [-1, 1].map((s) => ({ s, sh: ball(G, FUR, 0.05, 0, 0, 0), up: bone(G, FUR, 0.036), hd: ball(G, PAW, 0.048, 0, 0, 0) }));
  const hd = grp(G); ball(hd, FUR, 0.148, 0, 0, 0, 1.18, 0.86, 0.95); ball(hd, CREAM, 0.1, 0.11, -0.055, 0, 1.15, 0.68, 0.98); ball(hd, '#1b1018', 0.036, 0.225, -0.02, 0); const jaw = ball(hd, '#5a1626', 0.045, 0.13, -0.1, 0.03, 1, 0.5, 0.9);
  for (const s of [-1, 1]) { ball(hd, FUR, 0.058, -0.06, 0.055, s * 0.15, 0.7, 1, 1); ball(hd, '#ffb59a', 0.034, -0.035, 0.055, s * 0.165, 0.7, 1, 1); }
  // dark glasses and a hat
  const gl = grp(hd, 0.115, 0.035, 0); for (const s of [-1, 1]) { ball(gl, '#101018', 0.062, 0, 0, s * 0.068, 0.6, 0.85, 1); bx(gl, '#e8f4ff', 0.012, 0.018, 0.03, 0.036, 0.02, s * 0.068 + 0.012); const o = bone(gl, '#101018', 0.012); link(o, [0, 0.01, s * 0.12], [-0.13, 0.02, s * 0.15]); } bx(gl, '#101018', 0.03, 0.02, 0.05, 0.01, 0.01, 0);
  const hat = grp(hd, -0.01, 0.115, 0); hat.rotation.z = 0.08; const cy = (c, a, b, h, y) => add(hat, new THREE.CylinderGeometry(a, b, h, 18), c, 0, y, 0); cy('#59678f', 0.175, 0.175, 0.022, 0); cy('#59678f', 0.105, 0.128, 0.13, 0.07); cy('#ffd23e', 0.13, 0.132, 0.035, 0.03);
  return { hd, jaw, hat, pose(p) { // p: P (4 points of the back), side (which way the belly points), tail (4 points), feet, thigh, hands, head
      const pts = sp.map((q) => bez(p.P, q.k)); sp.forEach((q, i) => { const a = pts[max(0, i - 1)], b = pts[min(N - 1, i + 1)], d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d) || 1, n = [d[1] / l, -d[0] / l], bl = 1 + 0.12 * (p.fat ?? 0) * sin(q.k * PI); q.o.position.set(...pts[i]); q.o.scale.setScalar(bl); q.b.position.set(pts[i][0] + n[0] * q.r * 0.36, pts[i][1] + n[1] * q.r * 0.36, pts[i][2]); q.b.scale.set(bl, bl, 0.86 * bl); });
      tl.forEach((o, i) => o.position.set(...bez(p.tail, i / 10))); const hip = pts[1], sh = bez(p.P, 0.8);
      for (const { s, th, lo, ft } of legs) { const f = p.feet[s < 0 ? 0 : 1], h = [hip[0] + 0.02, hip[1] - 0.02, hip[2] + s * 0.085]; th.position.set(...h); link(lo, h, f); ft.position.set(f[0] + 0.03 * (p.toe ?? 1), f[1], f[2]); ft.rotation.z = p.footTurn ?? 0; }
      for (const { s, sh: q, up, hd: h } of arms) { const f = p.hands[s < 0 ? 0 : 1], a = [sh[0], sh[1], sh[2] + s * 0.085]; q.position.set(...a); link(up, a, f); h.position.set(...f); }
      hd.position.set(...p.head); hd.rotation.set(p.nod?.[0] ?? 0, p.look ?? 0, p.tilt ?? 0, 'YZX'); } };
}

const T = 9.6, HX = -0.52; // where he stands
function opened() {
  const G = new THREE.Group(), box = parcel(G), W1 = weasel(G), BG = bug(G); BG.g.userData.detached = true;
  const RC = grp(G); RC.userData.detached = true; bx(RC, '#ffd23e', 0.1, 0.17, 0.06, 0, 0, 0); bx(RC, '#4a3a5e', 0.06, 0.05, 0.02, 0, 0.035, 0.03); ball(RC, '#e2392f', 0.02, 0, -0.04, 0.03); const ae = bone(RC, '#e9eefb', 0.012); link(ae, [0.03, 0.08, 0], [0.03, 0.2, 0]); ball(RC, '#e9eefb', 0.022, 0.03, 0.2, 0);
  let st = {};
  return { G, tick(u) {
    const t = u * T, open = S(1.3, 1.65, t) * (1 - S(4.25, 4.5, t) ** 1.5), dive = S(1.7, 2.2, t) * (1 - S(3.55, 4.05, t)), work = env(t, 2.15, 2.35, 3.4, 3.65), listen = env(t, 5.65, 5.95, 8.5, 8.85), ray = env(t, 5.95, 6.35, 8.1, 8.5);
    const breathe = 0.008 * sin(u * TAU * 6), sway = 0.02 * sin(t * 7.5) * env(t, 6.4, 6.8, 7.9, 8.2), up = 0.05 * env(t, 0.15, 0.35, 0.9, 1.1);
    // the parcel
    box.lid.rotation.x = -1.9 * open - 0.05 * bump(t, 1.62, 1.95); box.P.rotation.z = 0.025 * work * sin(t * 24); box.P.scale.y = 1 - 0.06 * bump(t, 4.44, 4.7) - 0.03 * bump(t, 4.82, 4.96) - 0.03 * bump(t, 5.06, 5.2); box.gone(ray);
    // the weasel: standing, or poured over the edge of the box
    const step = 0.1 * env(t, 0.95, 1.3, 1.6, 1.75) + 0.1 * env(t, 4.05, 4.25, 5.2, 5.5), x = HX + step - 0.12 * listen, wig = work * sin(t * 24);
    const lean = 0.2 * env(t, 4.35, 4.7, 5.15, 5.4), st0 = [[x, 0.23, 0], [x - 0.1, 0.42, 0], [x - 0.02 + sway + 0.4 * lean, 0.6 + up, 0], [x + 0.05 + sway + lean, 0.83 + breathe + up - 0.2 * lean, 0]], over = [[-0.2, 0.66 + 0.02 * wig, 0], [-0.06, 0.96, 0], [0.17, 1.0, 0], [0.2, 0.6 + 0.03 * wig, 0]];
    const mid = [[x + 0.03, 0.27, 0], [x - 0.06, 0.75, 0], [x + 0.18, 1.12, 0], [x + 0.42, 0.98, 0]]; // rears up and leans across
    const three = (a, b, c) => (dive < 0.5 ? L3(a, b, S(0, 0.5, dive)) : L3(b, c, S(0.5, 1, dive))), many = (a, b, c) => a.map((q, i) => three(q, b[i], c[i])), P = st0.map((q, i) => three(q, mid[i], over[i]));
    const hip = P[0], kick = (s) => [-0.42 + 0.03 * s * wig, 0.52 + 0.13 * s * sin(t * 15) * work, s * 0.1], lift = S(0.55, 1, dive);
    const walk = bump(t, 0.95, 1.3) + bump(t, 5.2, 5.5), foot = (s) => L3([x + 0.05, 0.04 + 0.05 * walk * max(0, s * sin(t * 18)), s * 0.1], kick(s), lift);
    const tw = 0.05 * sin(u * TAU * 5) + 0.1 * listen * sin(t * 7.5), tail = many([[x - 0.06, 0.17, 0], [x - 0.25, 0.03, 0], [x - 0.36, 0.1, 0], [x - 0.34 + tw, 0.42, 0]], [[x - 0.05, 0.22, 0], [x - 0.24, 0.1, 0], [x - 0.36, 0.2, 0], [x - 0.36, 0.5, 0]], [[-0.24, 0.72, 0], [-0.4, 0.9, 0], [-0.34, 1.12, 0], [-0.46 + 0.12 * wig, 1.24, 0]]);
    const nk = P[3], look = key(t, [[0, 0], [0.12, -0.75], [0.42, -0.75], [0.65, 0.9], [0.92, 0.9], [1.15, 0], [4.1, 0], [5.25, 0], [5.4, -0.8], [5.65, -0.8], [6, 0], [8.8, 0], [9.0, -0.55], [9.4, -0.55], [9.6, 0]]);
    const tilt = dive < 0.5 ? L(0, -0.25, S(0, 0.5, dive)) : L(-0.25, -1.45, S(0.5, 1, dive)), head = [nk[0] + 0.05 * (1 - dive) + 0.02 * dive, nk[1] + 0.1 * (1 - dive) - 0.12 * lift, 0];
    // hands: the bug is held up, then taken inside; the lid is lifted and pressed shut; the receiver
    const lidY = PH + 0.05, rest = (s) => [x + 0.13 + 0.4 * lean, 0.53 + breathe, s * 0.075], edge = [PX - PW / 2 + 0.02, lidY + 0.03, 0.24], pat = bump(t, 4.74, 4.92) + bump(t, 4.98, 5.16);
    const lifting = env(t, 1.12, 1.32, 1.5, 1.72), shutting = env(t, 4.05, 4.25, 5.1, 5.35), inside = (s) => [0.3, 0.36 + 0.03 * s * wig, s * 0.09];
    const hB0 = three(rest(-1), [x + 0.5, 0.88, -0.09], inside(-1)), show = env(t, 0.1, 0.4, 1.75, 2.0);
    let near = L3(three(rest(1), [x + 0.5, 0.84, 0.09], inside(1)), [x + 0.18, 0.6 + 0.02 * sin(t * 12), 0.13], show * (1 - dive)), far = L3(hB0, [edge[0] - 0.01, edge[1] + 0.12 * S(1.3, 1.6, t), -0.12], lifting * (1 - dive));
    const down = 1 - S(4.25, 4.5, t), onLid = [edge[0], lidY + 0.05 + 0.12 * down], seal = [PX - 0.2, PH + 0.03 + 0.07 * pat, PD / 2 + 0.1 + 0.07 * pat], reach = S(4.5, 4.72, t);
    near = L3(near, L3([...onLid, 0.14], seal, reach), shutting * (1 - dive)); far = L3(far, [...onLid, -0.12], shutting * (1 - dive));
    const RP = [x + 0.24 + sway, 0.53 + 0.012 * sin(t * 15) * ray, 0.13]; near = L3(near, RP, listen);
    W1.pose({ P, tail, feet: [foot(-1), foot(1)], footTurn: -1.2 * lift, toe: 1 - 1.6 * lift, hands: [far, near], head, look: look * (1 - dive), tilt: tilt + 0.12 * listen + 0.5 * sway, fat: 0 });
    W1.jaw.scale.set(1 + 0.3 * listen, 0.35 + 0.5 * listen + 0.25 * bump(t, 5.1, 5.6), 0.9);
    // the bug: in his paw, then on the server for good, though nobody can see it
    const give = S(2.55, 2.75, t), home = [PX - 0.13, 0.245, 0.08], held = [near[0] + 0.03, near[1] + 0.045, near[2] + 0.02]; BG.g.position.set(...L3(held, home, give)); const bs = t > 8.6 ? 0 : S(0.08, 0.35, t); /* he takes the next one out of his fur */ BG.g.visible = bs > 0.03; BG.g.scale.setScalar(max(0.01, bs * 1.35)); BG.g.rotation.z = (1 - give) * 0.25 * sin(t * 16);
    const beat = ray > 0.9 ? (t - 6.4) / 0.55 % 1 : 1; BG.lamp(ray > 0.9 && beat < 0.5 ? 1 : 0); BG.g.rotation.y = 0.35 * give;
    RC.visible = listen > 0.05; RC.scale.setScalar(max(0.01, listen)); RC.position.set(near[0] + 0.03, near[1] + 0.05, near[2] + 0.03);
    const p1 = 1 - S(1.25, 1.42, t), p2 = S(5.12, 5.3, t); st = { t, ray, pill: max(p1, p2), from: [home[0] - 0.03, home[1] + 0.36, home[2]], to: [RP[0] + 0.06, RP[1] + 0.29, RP[2]] };
  }, post(c) {
    const o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'), { t, from, to } = st, a = at(...from), b = at(...to);
    // the call: rings that leave the bug, go through the walls and out into the air
    if (t > 6.4 && t < 8.6) { const im = g.createImageData(W, H), d = im.data; for (let i = 0; i < 5; i++) { const s = (t - 6.4 - i * 0.55) / 1.1; if (s <= 0 || s >= 1 || i > 2) continue; const r = 7 + 38 * s, f = 1 - S(0.45, 1, s); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = Math.abs(Math.hypot(x - a[0], y - a[1]) - r); if (q < 1.3 && (B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16 < f) { const j = (y * W + x) * 4; d[j] = 255; d[j + 1] = 96; d[j + 2] = 82; d[j + 3] = 255; } } } g.putImageData(im, 0, 0); }
    g.drawImage(c, 0, 0);
    if (t > 6.4) [...'101'].forEach((ch, i) => { const s = (t - 6.45 - i * 0.55) / 0.95; if (s > 0 && s < 1) { const k = S(0, 1, s); digit(g, ch, L(a[0], b[0], k), L(a[1], b[1], k) - 9 * sin(PI * k), '#ffe95e'); } });
    const p = at(PX, 1.12, 0); pill(g, p[0], p[1], st.pill); return o;
  } };
}
sketch('opened-parcel-ring-2', opened, HALF, CY, 0, T);

