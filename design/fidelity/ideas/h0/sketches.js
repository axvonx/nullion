// Set h0: the domovoi, the spirit of the house. Embers fly out of the stove and cool into his hair; he feeds the fire, holds out his bowl, gets no thanks
// and sulks, and the fire goes out. A bowl of milk and a heart make it good again, and he goes back into the fire hair by hair.
import { W, H, THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, INK, m, sketch } from '../lib/kit.js';
import { heart, face as facing, pop, show } from '../lib/signs.js';
import { halo, over } from '../lib/fx.js';
const EDGE = 79; // the picture's column where the stove starts: his light is his own
const PI = Math.PI, T = 10, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const key = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], k = S(a[0], b[0], t); return Array.isArray(a[1]) ? L3(a[1], b[1], k) : L(a[1], b[1], k); } return K.at(-1)[1]; };
const FUR = ['#7d5139', '#94633f', '#66402f'], GREY = '#e3e6e6', GREY2 = '#bcc5cc', SKIN = '#e3a27c', EMBER = new THREE.Color('#ff8a1e'), GOLD = new THREE.Color('#ffd95a');
const UP = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3(), V = new THREE.Vector3();
const place = (o, a, b, r) => { A.set(...a); B.set(...b).sub(A); const n = max(1e-4, B.length()); o.position.copy(A).addScaledVector(B, 0.5); o.quaternion.setFromUnitVectors(UP, B.multiplyScalar(1 / n)); o.scale.set(r, n, r); };
const own = (o) => { o.material = o.material.clone(); o.userData.base = o.material.color.clone(); return o; };
const glow = (o, h) => { const q = o.material; q.color.copy(o.userData.base).lerp(EMBER, h); q.emissive.copy(EMBER).lerp(GOLD, max(0, h - 0.6)).multiplyScalar(h * 0.85); };
const link = (p, c, taper) => own(add(p, new THREE.CylinderGeometry(taper, 1, 1, 6), c));

// ---- when things happen, in seconds
const OUT = [-0.12, 1.2], ASK = 3.55, SULK = 4.95, THANK = 6.75, DRINK = 7.35, HOME = [8.9, 10.05];
const X = -0.6, FIRE = [0.6, 0.45, 0.12], MOUTH = [0.6, 0.55, 0.62];

function domovoi() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; // from here x is across the picture and z comes towards us
  // ---- the stove: whitewashed brick with an arched mouth
  const st = grp(R, 0.6, 0, 0), warm = [], W2 = (o, cold) => { own(o); warm.push([o, new THREE.Color(cold)]); return o; };
  const sh = new THREE.Shape([[-0.46, 0.12], [0.46, 0.12], [0.46, 1.1], [-0.46, 1.1]].map((p) => new THREE.Vector2(...p))), ho = new THREE.Path(); ho.moveTo(-0.27, 0.3); ho.lineTo(0.27, 0.3); ho.lineTo(0.27, 0.56); ho.absarc(0, 0.56, 0.27, 0, PI, false); ho.lineTo(-0.27, 0.3); sh.holes.push(ho);
  const front = new THREE.ExtrudeGeometry(sh, { depth: 0.56, bevelEnabled: false, curveSegments: 12 }); front.translate(0, 0, -0.18);
  W2(add(st, front, '#f1e6d2'), '#8593b3'); W2(bx(st, '#3a1f1c', 0.9, 0.96, 0.06, 0, 0.61, -0.2), '#171a28'); W2(bx(st, '#b8543a', 1.02, 0.14, 0.72, 0, 0.07, 0.1), '#59628a'); W2(bx(st, '#b8543a', 1.02, 0.1, 0.68, 0, 1.13, 0.08), '#59628a'); W2(bx(st, '#f1e6d2', 0.32, 0.2, 0.3, 0.2, 1.27, -0.02), '#8593b3'); W2(bx(st, '#b8543a', 0.4, 0.07, 0.38, 0.2, 1.4, -0.02), '#59628a');
  for (const s of [-1, 1]) { const d = W2(bx(st, '#3f7fc0', 0.09, 0.09, 0.03, s * 0.35, 0.94, 0.385), '#4a5a86'); d.rotation.z = PI / 4; }
  for (const s of [-1, 1]) { const q = rod(st, '#6d4327', [-0.2, 0.34, 0.1 + s * 0.04], [0.2, 0.37, 0.1 - s * 0.06], 0.05); q.userData.detached = true; }
  const tongues = [-2, -1, 0, 1, 2].flatMap((i) => [0, 1].map((j) => { const o = add(st, new THREE.ConeGeometry(1, 1, 7), j ? '#ffe36a' : '#ff7a1f'); own(o); o.material.emissive.set(j ? '#ffd23e' : '#ff5a10').multiplyScalar(0.75); o.userData.detached = true; return { o, i, j }; }));
  const smoke = Array.from({ length: 4 }, (_, i) => { const o = ball(R, '#aab0c2', 1, 0, 0, 0); o.userData.detached = true; return { o, i }; });
  // ---- him
  const B0 = grp(R), skin = [], P = (o) => { own(o); skin.push(o); return o; };
  const core = P(ball(B0, FUR[2], 1, 0, 0.5, 0, 0.32, 0.42, 0.27)), HD = grp(B0, 0, 0.93, 0.05);
  P(ball(HD, FUR[2], 0.27, 0, 0.04, -0.03, 1, 1, 0.95)); P(ball(HD, SKIN, 0.225, 0, 0, 0.075, 1, 0.95, 0.9)); const nose = P(ball(HD, '#e07a5c', 0.082, 0, -0.03, 0.3, 1, 0.95, 1));
  const eyes = [-1, 1].map((s) => { const g = grp(HD, s * 0.1, 0.07, 0.245), w = ball(g, '#ffe65c', 0.074, 0, 0, 0, 1, 1, 0.6), p = ball(g, INK, 0.036, 0, 0, 0.036, 1, 1, 0.5), lid = add(HD, new THREE.TorusGeometry(0.056, 0.016, 5, 10, PI), INK, s * 0.1, 0.05, 0.275); w.material = w.material.clone(); w.material.emissive.set('#ffb000').multiplyScalar(0.35); return { g, w, p, lid, s }; });
  const brows = [-1, 1].map((s) => { const g = grp(HD, s * 0.11, 0.18, 0.25); P(ball(g, GREY, 0.105, 0, 0, 0, 1, 0.42, 0.5)); return { g, s }; });
  const lip = [-1, 1].map((s) => { const o = P(ball(HD, GREY, 0.115, s * 0.09, -0.115, 0.26, 1, 0.44, 0.5)); return { o, s }; }), mouth = ball(HD, '#6b1f22', 0.07, 0, -0.17, 0.262, 1, 0.8, 0.5);
  const ears = [-1, 1].map((s) => { const o = P(add(HD, new THREE.ConeGeometry(0.075, 0.26, 6), SKIN, s * 0.27, 0.17, -0.02)); o.rotation.z = -s * 0.55; return o; });
  const feet = [-1, 1].map((s) => { const g = grp(B0, s * 0.17, 0.065, 0.1); P(ball(g, '#dfb75e', 0.13, 0, 0, 0.05, 0.85, 0.5, 1.25)); return { g, s }; }), legs = [-1, 1].map((s) => link(B0, FUR[2], 0.9));
  // hair: root and tip, in his own frame; hd = belongs to the head
  const tufts = []; const tuft = (c, a, b, r, hd = 0, beard = 0) => { const o = link(R, c, 0.15); o.userData.detached = true; tufts.push({ o, a, b, r, hd, beard, y: a[1] + (hd ? 0.93 : 0), n: tufts.length, rd: ((tufts.length * 37) % 23) / 23 }); };
  [[0.78, 0.19, 12], [0.62, 0.29, 15], [0.45, 0.33, 16], [0.29, 0.31, 16]].forEach(([y, r, n], j) => { for (let i = 0; i < n; i++) { const a = (i + j / 2) / n * TAU; tuft(FUR[(i + j) % 3], [sin(a) * r, y, cos(a) * r * 0.86], [sin(a) * (r + 0.1), y - 0.24, cos(a) * (r + 0.1) * 0.86], 0.085); } });
  for (let i = 0; i < 15; i++) { const a = PI + (i / 14 - 0.5) * 4.0, k = i % 3; tuft(FUR[(i + 1) % 3], [sin(a) * 0.2, 0.06, cos(a) * 0.2 - 0.02], [sin(a) * 0.35, -0.1 - 0.05 * k, cos(a) * 0.33 - 0.03], 0.09, 1); }
  for (let i = 0; i < 13; i++) { const a = i / 13 * TAU; tuft(FUR[i % 3], [sin(a) * 0.15, 0.2, cos(a) * 0.13 - 0.03], [sin(a) * 0.27, 0.42 - 0.05 * (i % 2) + 0.03 * cos(a * 3), cos(a) * 0.2 - 0.06], 0.075, 1); }
  for (let j = 0; j < 2; j++) for (let i = 0; i < 9 - j * 3; i++) { const x = i / (8 - j * 3) * 2 - 1; tuft((i + j) % 2 ? GREY2 : GREY, [x * (0.21 - j * 0.06), -0.1 + 0.05 * x * x, 0.2 - 0.1 * x * x + j * 0.04], [x * (0.2 - j * 0.06), -0.56 + 0.2 * x * x + j * 0.06, 0.34 - 0.06 * x * x + j * 0.03], 0.075, 1, 1); }
  const arms = [-1, 1].map((s) => ({ s, up: P(link(B0, '#a9714a', 0.95)), lo: P(link(B0, '#b98056', 0.75)), el: P(ball(B0, '#a9714a', 1, 0, 0, 0)), hand: P(ball(B0, SKIN, 1, 0, 0, 0)) })); legs.forEach((o) => skin.push(o));
  // ---- the log, the bowl, the thanks
  const log = grp(R), lg = new THREE.CylinderGeometry(0.066, 0.066, 0.46, 9); lg.rotateX(PI / 2); add(log, lg, '#f2ece0'); for (const [y, z] of [[1, -0.12], [0.3, 0.03], [0.9, 0.13]]) bx(log, '#4a4048', 0.09, 0.02, 0.03, 0.02, 0.066 * y, z); for (const s of [-1, 1]) { const e = new THREE.CylinderGeometry(0.05, 0.05, 0.02, 9); e.rotateX(PI / 2); add(log, e, '#e0a35c', 0, 0, s * 0.225); } log.traverse((o) => { o.userData.detached = true; });
  const bowl = grp(R); { const pr = [[0, 0], [0.09, 0], [0.16, 0.06], [0.185, 0.14], [0.155, 0.14], [0.12, 0.05], [0, 0.04]].map((p) => new THREE.Vector2(...p)); add(bowl, new THREE.LatheGeometry(pr, 14), '#d8402f'); const inn = add(bowl, new THREE.CylinderGeometry(0.15, 0.1, 0.02, 14), '#5a1712', 0, 0.115, 0); inn.userData.detached = true; } const milk = add(bowl, new THREE.CylinderGeometry(1, 0.9, 0.02, 14), '#ffffff'); milk.material = milk.material.clone(); milk.material.emissive.set('#8a8a8a'); bowl.traverse((o) => { o.userData.detached = true; });
  const hs = facing(R, X - 0.02, 0, 0.3), hh = heart(hs, '#ff5f86', 1), grey = heart(hs, '#8d93a8', 1), hollow = heart(grey, '#2b3042', 0.62, 0, 0); hollow.position.z = 0.08; hs.rotation.set(-0.32, 0, 0);

  return { G, tick(u) {
    const t = (u % 1) * T, built = S(OUT[0] + 0.2, OUT[1] - 0.15, t), gone = S(HOME[0] + 0.25, HOME[1] - 0.1, t), k0 = built * (1 - gone);
    const sulk = env(t, SULK, SULK + 0.35, THANK + 0.35, THANK + 0.7), happy = env(t, DRINK + 0.35, DRINK + 0.6, 11, 12), ask = env(t, ASK, ASK + 0.3, SULK - 0.15, SULK + 0.1), drink = env(t, DRINK, DRINK + 0.2, DRINK + 0.65, DRINK + 0.85);
    // which way he looks: at the stove, at us, away from it all, then at us again
    const psi = key(t, [[1.3, 0.25], [1.6, 0.95], [3.15, 0.95], [3.55, 0.1], [4.85, 0.1], [5.2, -0.85], [6.9, -0.85], [7.2, 0.05], [8.8, 0.12], [9.1, 0.5]]);
    const sq = 0.14 * bump(t, 1.2, 1.55) - 0.09 * bump(t, 1.05, 1.3) + 0.08 * bump(t, 2.15, 2.5) - 0.07 * bump(t, 2.45, 2.75) + 0.08 * bump(t, 4.8, 5.12) + 0.05 * sulk + 0.17 * env(t, 6.95, 7.15, 7.2, 7.42) + 0.1 * bump(t, 8.0, 8.2) + 0.1 * bump(t, 8.42, 8.62) + 0.012 * sin(TAU * t * 0.8);
    const hop = 0.17 * bump(t, 8.12, 8.48) + 0.05 * bump(t, 1.35, 1.6) + 0.06 * bump(t, 4.95, 5.2), sc = max(0.02, L(0.12, 1, k0));
    // he comes from the fire and goes back to it along the same arc
    const way = (k) => { const a = L3([X, 0, 0.05], [MOUTH[0], 0.42, 0.42], S(0, 1, k)); a[1] += 0.22 * sin(PI * k); return a; }, pos = way(t < 5 ? 1 - S(OUT[0] + 0.15, OUT[1] - 0.2, t) : S(HOME[0] + 0.3, HOME[1] - 0.05, t));
    B0.position.set(pos[0], pos[1] + hop, pos[2]); B0.visible = k0 > 0.02; B0.rotation.set(0.1 * bump(t, 2.3, 2.75) + 0.1 * ask * 0.8, psi, 0.03 * sin(t * 6) * happy * 0.6); const w = 1 / Math.sqrt(1 - sq); B0.scale.set(sc * w, sc * (1 - sq), sc * w);
    // ---- face
    const lookIn = env(t, 6.6, 6.75, 6.95, 7.2);
    HD.rotation.set(0.12 * env(t, 1.5, 1.8, 3.0, 3.3) - 0.08 * ask + 0.13 * sulk - 0.32 * drink, 0.75 * lookIn - 0.12 * sin((t - ASK) * 5) * ask, 0.16 * ask * S(4.1, 4.4, t) - 0.05 * sulk);
    const blink = max(bump(t, 1.75, 1.9), bump(t, 4.3, 4.45)), shut = max(happy, drink, sulk * (1 - S(6.55, 6.7, t)) * S(5.35, 5.5, t)), open = clamp(1 - max(blink, shut)), wide = 1 + 0.24 * ask + 0.18 * lookIn;
    for (const e of eyes) { e.g.visible = open > 0.12; e.g.scale.set(wide, wide * max(0.1, open) * (1 - 0.35 * sulk * (1 - lookIn)), 1); e.p.position.x = 0.022 * (lookIn - sulk) ; e.p.position.y = 0.012 * ask; e.lid.visible = open <= 0.12; const up = t > 7.2; e.lid.rotation.z = up ? 0 : PI; e.lid.position.y = up ? 0.045 : 0.09; }
    for (const b of brows) { b.g.position.y = 0.18 + 0.025 * ask + 0.015 * happy - 0.04 * sulk + 0.02 * lookIn; b.g.position.z = 0.245 - 0.02 * ask; b.g.rotation.z = b.s * (-0.1 - 0.4 * ask + 0.62 * sulk - 0.15 * happy); }
    for (const l of lip) { l.o.rotation.z = l.s * (-0.25 + 0.55 * happy - 0.4 * sulk); l.o.position.y = -0.115 + 0.025 * happy; }
    mouth.visible = ask + happy > 0.2; mouth.scale.set(0.65 + 0.6 * happy, 0.5 + 0.55 * happy, 0.5); nose.scale.setScalar(1 + 0.12 * sulk);
    for (const f of feet) { const st1 = [1.35, 3.2, 4.9, 6.9].reduce((v, a) => v + bump(t, a + (f.s > 0 ? 0 : 0.16), a + 0.2 + (f.s > 0 ? 0 : 0.16)), 0); f.g.position.y = 0.065 + 0.07 * st1; f.g.rotation.x = -0.45 * sulk * (f.s > 0 ? 1 : 0) * max(0, sin((t - 5.2) * TAU * 1.6)); }
    legs.forEach((o, i) => place(o, [(i ? 1 : -1) * 0.15, 0.32, 0], [(i ? 1 : -1) * 0.17, 0.08, 0.06], 0.1));
    // ---- hands
    for (const a of arms) { const s = a.s, rest = [s * 0.43, 0.36, 0.16], behind = [s * 0.44, 0.42, -0.2], hold = [s * 0.13, 0.52, 0.52], give = [s * 0.12, 0.6, 0.78], bowlH = [s * 0.18, 0.5, 0.62], cross = [-s * 0.17, 0.5 + 0.05 * s, 0.47], floorH = [s * 0.17, 0.2, 0.5], sip = [s * 0.17, 0.81, 0.45], wave = [s * 0.46, 1.0 + 0.06 * sin(t * 14 + s), 0.12];
      const h = key(t, [[1.5, rest], [1.75, behind], [2.1, hold], [2.35, [s * 0.13, 0.46, 0.44]], [2.6, give], [3.1, rest], [3.4, behind], [3.7, bowlH], [4.75, bowlH], [4.95, floorH], [5.15, rest], [5.4, cross], [6.75, cross], [7.0, rest], [7.18, floorH], [7.25, floorH], [7.5, sip], [8.0, sip], [8.18, wave], [8.6, wave], [8.85, rest]]);
      const sho = [s * 0.27, 0.72, 0.04], cr = env(t, 5.2, 5.4, 6.75, 6.95), mid = L3(sho, h, 0.5), el = [mid[0] + s * L(0.13, 0.3, cr), mid[1] - L(0.07, 0.03, cr), mid[2] - L(0.05, -0.06, cr)];
      place(a.up, sho, el, 0.105); place(a.lo, el, h, 0.09); a.el.position.set(...el); a.el.scale.setScalar(0.1); a.hand.position.set(...h); a.hand.scale.setScalar(0.09); a.h = h; }
    R.updateMatrixWorld(true); const MB = B0.matrix.clone(), MH = MB.clone().multiply(HD.matrix), out = (p, hd) => V.set(...p).applyMatrix4(hd ? MH : MB).toArray();
    // ---- hair: every tuft is an ember first
    for (const f of tufts) { const born = OUT[0] + 0.6 * f.y * 0.75 + 0.12 * f.rd, die = HOME[0] + 0.1 + 0.45 * f.y * 0.75 + 0.1 * f.rd, k = t < 5 ? S(born, born + 0.55, t) : 1 - S(die, die + 0.45, t);
      const heat = t < 5 ? 1 - S(born + 0.45, born + 1.0, t) : S(HOME[0] - 0.2 + 0.3 * f.y, HOME[0] + 0.1 + 0.3 * f.y, t); glow(f.o, heat); f.o.visible = k > 0.02; if (!f.o.visible) continue;
      const br = f.beard ? 0 : sulk * (0.75 + 0.1 * sin(t * 22 + f.n)), c = f.hd ? [0, 0.04, -0.03] : [0, f.a[1] - 0.02, 0], tip = L3(f.b, f.a.map((v, i) => v + (v - c[i]) * 0.75), br * 0.8), sway = 0.014 * sin(t * TAU * 0.6 + f.n); tip[0] += sway; if (f.beard) { const tuck = env(t, 5.0, 5.25, 7.2, 7.5); tip[1] += 0.17 * tuck * (f.a[1] - f.b[1]) / 0.46; tip[2] += 0.07 * tuck; } tip[1] += (f.beard ? 0.1 : 0.05) * bump(t, 8.3, 8.6) * 1.5;
      const a = out(f.a, f.hd), b = out(tip, f.hd), an = f.rd * TAU, q = L3(FIRE, a, k), arc = sin(PI * k), fly = [q[0] + 0.12 * cos(an) * arc, q[1] + (0.35 + 0.35 * f.rd) * arc, L(q[2], max(q[2], 0.62 + 0.15 * f.rd), min(1, arc * 1.6))];
      const e = 0.075, tipF = [fly[0] - (a[0] - FIRE[0]) * 0.09, fly[1] - 0.07 * cos(PI * k), fly[2]]; const land = S(0.75, 1, k); place(f.o, L3(fly, a, land), L3(tipF, b, land), L(0.028, f.r * (0.4 + 0.6 * sc), land)); }
    const hot = t < 5 ? 1 - S(0.9, 1.65, t) : S(HOME[0], HOME[0] + 0.4, t); for (const o of skin) glow(o, hot);
    // ---- the fire answers him
    const fire = 0.62 + 0.18 * env(t, 0, 0.1, 1, 1.5) - 0.3 * env(t, 1.0, 1.6, 2.7, 2.85) + 0.5 * env(t, 2.78, 2.95, 3.2, 3.8) - 0.75 * env(t, 5.3, 5.9, 7.65, 7.85) + 0.55 * env(t, 7.7, 7.95, 8.3, 8.7) + 0.5 * bump(t, 9.2, 9.95);
    for (const f of tongues) { const fl = 1 + 0.16 * sin(TAU * t * (2 + (f.i & 1)) + f.i * 2) + 0.08 * sin(TAU * t * 5 + f.i), hgt = max(0, fire) * (0.46 - 0.075 * Math.abs(f.i)) * fl * (f.j ? 0.62 : 1), ok = hgt > 0.02; f.o.visible = ok; if (!ok) continue; f.o.scale.set(0.1 * (f.j ? 0.6 : 1), hgt, 0.09); f.o.position.set(f.i * 0.085, 0.36 + hgt / 2, 0.17 + (f.j ? 0.07 : 0)); }
    const cold = S(5.5, 6.1, t) * (1 - S(7.7, 7.95, t)); for (const [o, c] of warm) o.material.color.copy(o.userData.base).lerp(c, cold);
    for (const s of smoke) { const k = (t * 0.5 + s.i / 4) % 1, on = 1 - S(5.6 + k, 5.9 + k, t) * (1 - S(7.9 + k * 0.6, 8.1 + k * 0.6, t)), r = 0.075 * S(0, 0.25, k) * (1 - S(0.55, 1, k)) * on; s.o.visible = r > 0.012; s.o.scale.setScalar(max(0.001, r)); s.o.position.set(0.8 + 0.05 * sin(k * 7 + s.i), 1.47 + 0.3 * k, -0.02); }
    // ---- the log: out from behind his back, into the mouth
    const held = out([0, 0.52 + (arms[0].h[1] - 0.52), arms[0].h[2] + 0.12]), kt = S(2.55, 2.85, t); log.visible = t > 1.82 && t < 2.86; const pl = L3(held, [0.6, 0.46, 0.2], kt); pl[1] += 0.12 * sin(PI * kt); pl[2] += 0.42 * sin(PI * kt); log.position.set(...pl); log.rotation.y = L(psi, 0, S(0, 0.4, kt)); log.scale.setScalar(max(0.01, S(1.82, 2.0, t)));
    // ---- the bowl: held out empty, put down, filled by somebody, emptied by him
    const spot = [X + 0.12, 0, 0.62], hb = out([0, arms[0].h[1] - 0.05, arms[0].h[2] + 0.02]), down = env(t, 4.78, 4.95, 7.22, 7.32); bowl.visible = t > 3.42 && t < 8.3; bowl.position.set(...L3(hb, spot, down)); bowl.rotation.set(-0.75 * drink + 0.5 * env(t, 3.7, 3.95, 4.65, 4.85), 0, 0); bowl.scale.setScalar(max(0.01, S(3.42, 3.6, t) * (1 - S(8.05, 8.25, t))));
    const full = S(THANK - 0.45, THANK - 0.1, t) * (1 - S(DRINK + 0.35, DRINK + 0.6, t)); milk.visible = full > 0.05; milk.scale.set(L(0.1, 0.158, full), 1, L(0.1, 0.158, full)); milk.position.y = L(0.05, 0.135, full);
    const fall = S(SULK - 0.2, SULK + 0.4, t); show(grey, 0.32 * pop(ASK + 0.25, SULK + 0.45, t, 0.2)); grey.position.y = -0.3 * fall * fall; grey.rotation.z = 0.14 * sin((t - ASK) * 5) * (1 - fall) + 1.1 * fall;
    show(hh, 0.36 * pop(THANK - 0.45, 7.95, t, 0.25) * (1 + 0.12 * sin(t * 9))); hs.position.set(X, 1.62 + 0.02 * sin(TAU * t * 0.8), 0);
  }, post(c, u) { const him = document.createElement('canvas'); him.width = W; him.height = H; him.getContext('2d').drawImage(c, 0, 0, EDGE, H, 0, 0, EDGE, H); const t = (u % 1) * T, k = max(1 - S(0.9, 1.7, t), env(t, 7.8, 8.1, 9.7, 10), S(8.8, 9.2, t)); return k < 0.03 ? c : over(halo(halo(him, '#ffc24a', 1, 1.6 * k), '#b8571c', 2, 0.7 * k), c); } };
}
sketch('domovoi-userspace', domovoi, 1.1, 0.8, 0, T);
