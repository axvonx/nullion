// Set h14: the disks that were shouted at (Block layer), and the helper who was half a second late (Dynamic linker).
import { THREE, TAU, sin, cos, max, min, floor, S, W, H, m, grp, add, ball, bx, rod, INK, sketch } from '../lib/kit.js';
const PI = Math.PI, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const free = (o) => { o.userData.detached = true; return o; }, own = (o) => { o.material = o.material.clone(); return o; };
const UP = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3();
const link = (p, c, top = 0.85) => add(p, new THREE.CylinderGeometry(top, 1, 1, 8), c);
const place = (o, a, b, r) => { A.set(...a); B.set(...b).sub(A); const n = max(1e-4, B.length()); o.position.copy(A).addScaledVector(B, 0.5); o.quaternion.setFromUnitVectors(UP, B.multiplyScalar(1 / n)); o.scale.set(r, n, r); };
// where a point of the model lands in the picture (the camera of the kit)
const YAW = 0.55, PITCH = 0.32, RT = new THREE.Vector3(cos(YAW), 0, -sin(YAW)), UW = new THREE.Vector3(-sin(YAW) * sin(PITCH), cos(PITCH), -cos(YAW) * sin(PITCH));
const pixel = (o, half, cy) => { o.updateWorldMatrix(true, false); const v = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld); v.y -= cy; return [W / 2 + v.dot(RT) * 60 / half, H / 2 - v.dot(UW) * 60 / half]; };
const canvas = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
const paint = (c, f) => { const s = c.getContext('2d').getImageData(0, 0, W, H).data, o = canvas(), g = o.getContext('2d'), im = g.createImageData(W, H); f(s, im.data); g.putImageData(im, 0, 0); return o; };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

// ================= the shouting howler and the stack of disks
const TS = 7.6, HS = 1.12, CS = 0.9;
const CRY = [[1.15, 1.27, 2.0, 2.15], [3.45, 3.57, 4.55, 4.72]]; // the two shouts, in seconds
const cry = (t) => max(env(t, ...CRY[0]) * 0.8, env(t, ...CRY[1]));
const shook = (t) => { let k = 0; for (const [i, [a, , , d]] of CRY.entries()) { const amp = i ? 1 : 0.75; k = max(k, t < a + 0.06 ? 0 : t < d ? amp * S(a + 0.06, a + 0.2, t) : amp * Math.exp(-(t - d) * 4.2)); } return k; };
function shouting() {
  const G = new THREE.Group(), FUR = '#b5501f', MANE = '#e07a2c', SKIN = '#43283a', TEAL = '#3f7fd6', METAL = '#8f9cb8';
  // ---- the howler: sits, cups its hands round its mouth, throat swells before it shouts
  const M = grp(G, -0.78, 0, 0.12); M.rotation.y = -0.12; const bod = grp(M); const belly = ball(bod, FUR, 0.29, 0, 0.33, 0, 0.95, 1.15, 1); ball(bod, MANE, 0.2, 0.12, 0.3, 0, 0.9, 1.1, 0.95);
  for (const s of [1, -1]) { ball(M, FUR, 0.17, 0.1, 0.17, 0.2 * s, 1.35, 1, 0.8); ball(M, SKIN, 0.08, 0.32, 0.06, 0.22 * s, 1.5, 0.75, 1); }
  add(M, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.18, 0.12, -0.05], [-0.36, 0.1, -0.08], [-0.45, 0.3, -0.1], [-0.42, 0.6, -0.1], [-0.42, 0.85, -0.1], [-0.52, 0.99, -0.1], [-0.61, 0.9, -0.1], [-0.55, 0.81, -0.1]].map((q) => new THREE.Vector3(...q))), 40, 0.05, 7), FUR);
  const hd = grp(bod, 0.08, 0.78, 0), mane = ball(hd, MANE, 0.25, -0.02, -0.06, 0, 0.95, 1.08, 1.1), throat = ball(hd, MANE, 0.15, 0.1, -0.2, 0); ball(hd, FUR, 0.24, -0.01, 0.06, 0, 1, 0.95, 1.05);
  for (const s of [1, -1]) { ball(hd, SKIN, 0.095, -0.03, 0.12, 0.26 * s, 0.7, 1, 0.6); ball(hd, '#c98a86', 0.055, 0.01, 0.12, 0.285 * s, 0.7, 1, 0.6); }
  ball(hd, SKIN, 0.19, 0.085, 0.03, 0, 0.9, 0.9, 0.95); const muzzle = ball(hd, '#5c3a4c', 0.13, 0.2, -0.06, 0, 1, 0.8, 1.05), mouth = grp(hd, 0.29, -0.07, 0); ball(mouth, '#120508', 0.16, 0, 0, 0, 0.55, 1, 1); ball(mouth, '#e0455a', 0.115, 0.045, -0.04, 0, 0.5, 0.7, 0.85);
  const mEyes = [1, -1].map((s) => { const e = grp(hd, 0.235, 0.115, 0.095 * s); ball(e, '#fff8ea', 0.066, 0, 0, 0, 0.8, 1, 1); ball(e, INK, 0.036, 0.042, 0, 0); return e; });
  const mArm = [1, -1].map((s) => ({ s, up: link(M, FUR), lo: link(M, FUR), el: ball(M, FUR, 0.07, 0, 0, 0), hand: ball(M, SKIN, 0.085, 0, 0, 0, 1.2, 1.2, 0.6) }));
  // ---- the stack: a foot with a little screen, four platters on a spindle, a head and two arms that end in read heads
  const K = grp(G, 0.56, 0, -0.1), face = grp(K); face.rotation.y = -1.2; // turned between the howler and us
  add(K, new THREE.CylinderGeometry(0.46, 0.53, 0.32, 24), '#3b4570', 0, 0.23, 0); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + 0.5; ball(K, '#232946', 0.1, 0.38 * cos(a), 0.06, 0.38 * sin(a), 1, 0.7, 1); }
  const scr = grp(face, 0.485, 0.24, 0); scr.rotation.z = 0.2; bx(scr, '#0c1022', 0.08, 0.27, 0.64, 0, 0, 0); const NB = 9, bars = Array.from({ length: NB }, (_, i) => { const o = own(bx(scr, '#5ce07a', 0.03, 1, 0.068, 0.045, 0, -0.265 + i * 0.066)); o.material.emissive.set('#103a18'); return o; });
  const spindle = link(K, METAL, 1), N = 4, plates = Array.from({ length: N }, (_, i) => { const g = grp(K), r = grp(g); own(add(r, new THREE.CylinderGeometry(0.5, 0.5, 0.075, 32), i % 2 ? '#e8a06c' : '#dde6f4', 0, 0, 0)); add(r, new THREE.CylinderGeometry(0.16, 0.16, 0.12, 16), METAL); for (const a of [0, PI]) { const w = grp(r); w.rotation.y = a; bx(w, i % 2 ? '#8a4420' : '#6f7ea6', 0.2, 0.082, 0.13, 0.405, 0, 0); } return { g, r }; });
  const top = grp(K), hk = grp(top); ball(hk, TEAL, 0.33, 0, 0.2, 0, 1, 0.82, 1); add(hk, new THREE.CylinderGeometry(0.2, 0.24, 0.1, 18), METAL, 0, -0.03, 0); const fc = grp(hk); 
  const eyes = [1, -1].map((s) => { const e = grp(fc, 0.265, 0.26, 0.125 * s); e.rotation.y = -0.35 * s; ball(e, '#ffffff', 0.105, 0, 0, 0, 0.7, 1, 1); const q = ball(e, INK, 0.055, 0.06, 0, 0, 0.7, 1, 1), shut = grp(e, 0.06, 0, 0); ball(shut, TEAL, 0.118, -0.05, 0, 0, 0.7, 1, 1); for (const d of [1, -1]) rod(shut, INK, [0.045, 0.055 * d, 0.05 * s], [0.055, 0, -0.045 * s], 0.017); return { e, q, shut }; });
  const mo = ball(fc, '#1a1030', 0.07, 0.315, 0.115, 0, 0.5, 1, 1.3);
  const arm = [1, -1].map((s) => ({ s, up: link(K, METAL, 1), lo: link(K, METAL, 0.7), el: ball(K, '#5e6c92', 0.055, 0, 0, 0), hand: ball(K, '#ffc64a', 0.075, 0, 0, 0, 1.2, 0.75, 1) }));
  const st = { k: 0, x: 0, y: 0, t: 0 }, turn = (t) => { // how far the platters have turned: they stop dead at a shout. Whole turns at the end.
    const speed = (v) => 1 - clamp(shook(v) * 2.4), n = 152; let a = 0, all = 0; for (let i = 0; i < n; i++) { const v = (i + 0.5) / n * TS, s = speed(v); all += s; if (v < t) a += s * clamp((t - i / n * TS) / (TS / n)); } return a / all * TAU * 8; };
  return { G, tick(u) {
    const t = (u % 1) * TS, c = cry(t), sh = shook(t), hush = env(t, 5.35, 5.5, 6.55, 6.8), puff = max(env(t, 0.45, 1.05, 1.15, 1.3) * 0.8, env(t, 2.65, 3.35, 3.45, 3.6) * 1.1, env(t, 4.95, 5.4, 6.55, 6.85) * 1.1), buzz = c * sin(t * TAU * 11);
    // the howler
    const lean = 0.12 * c - 0.16 * puff * (1 - hush); bod.rotation.z = -lean; bod.position.x = 0.04 * c; bod.scale.set(1 + 0.05 * puff, 1 + 0.06 * puff + 0.012 * sin(TAU * u * 5), 1 + 0.05 * puff);
    hd.rotation.z = 0.24 * puff * (1 - hush) - 0.02 * c + 0.03 * buzz; hd.position.x = 0.08 + 0.04 * c; throat.scale.setScalar(1 + 0.75 * puff - 0.1 * c); muzzle.scale.set(1 + 0.25 * c, 0.8 + 0.25 * c, 1.05); mouth.scale.set(1, L(0.1, 1.2 + 0.1 * buzz, c), L(0.6, 1.15, c));
    mEyes.forEach((e, i) => { const sq = max(0.75 * c, bump(t, 0.2, 0.36), bump(t, 7.0, 7.16)); const wide = env(t, 5.45, 5.55, 6.5, 6.7); e.scale.set(1 + 0.3 * wide, (1 - 0.85 * sq) * (1 + 0.35 * wide), 1 + 0.3 * wide); });
    M.updateWorldMatrix(true, true); const cup = max(env(t, 0.75, 1.1, 2.1, 2.4), env(t, 3.0, 3.4, 4.65, 4.95), env(t, 5.0, 5.3, 5.5, 5.8)), inM = (o, x, y, z) => M.worldToLocal(o.localToWorld(new THREE.Vector3(x, y, z))).toArray();
    for (const a of mArm) { const shd = inM(bod, 0.05, 0.55, 0.22 * a.s), knee = [0.3, 0.27, 0.23 * a.s], by = inM(hd, 0.33, -0.07, 0.2 * a.s), wave = hush * (1 - S(6.4, 6.6, t)), hand = L3(L3(knee, by, cup), [0.12 + 0.05 * sin(t * TAU * 3 + a.s), 0.78 + 0.1 * sin(t * TAU * 3 + a.s * 1.6), 0.46 * a.s], wave), el = L3(shd, hand, 0.5); el[1] -= 0.09; el[2] += 0.12 * a.s; place(a.up, shd, el, 0.07); place(a.lo, el, hand, 0.06); a.el.position.set(...el); a.hand.position.set(...hand); }
    // the platters: thrown out of line, each its own way, and back
    const spin = turn(t), shake = (i, f) => sin(t * TAU * f + i * 2.1), hop = 0.09 * sh, off = (i) => { const d = i % 2 ? -0.7 : 1; return [sh * (0.15 * d + 0.04 * shake(i, 7)) + sh * 0.07, 0.53 + 0.2 * i + hop * (0.4 + 0.35 * i) + 0.02 * sh * shake(i, 9), sh * 0.07 * shake(i + 3, 6)]; };
    plates.forEach((p, i) => { p.g.position.set(...off(i)); p.g.rotation.set(sh * 0.07 * shake(i, 8), 0, sh * (i % 2 ? 0.13 : -0.12) + sh * 0.05 * shake(i + 1, 7)); p.r.rotation.y = spin * (i % 2 ? 1 : 1) + i * 0.8; });
    const o3 = off(N - 1), tp = [o3[0] * 0.45 + 0.05 * sh, o3[1] + 0.13 + 0.04 * sh, 0]; top.position.set(...tp); top.rotation.z = -0.1 * sh + 0.05 * sh * shake(2, 7) + 0.03 * sin(TAU * u * 4) * (1 - sh); place(spindle, [0, 0.35, 0], [tp[0], tp[1] + 0.02, 0], 0.09);
    const see = max(env(t, 2.35, 2.55, 3.45, 3.5), env(t, 4.95, 5.1, 6.6, 6.9), 0), fear = env(t, 2.9, 3.15, 3.45, 3.52), proud = env(t, 5.75, 5.95, 6.8, 7.1); fc.rotation.y = L(-1.0, -1.9, see * 0.75) ; hk.rotation.x = 0;
    eyes.forEach((e) => { const cl = max(clamp(sh * 3) * (sh > 0.25 ? 1 : 0), 0), bl = max(bump(t, 0.5, 0.66), proud * 0.0), o = max(0.08, 1 - bl) * (1 + 0.22 * fear) * (1 - 0.45 * proud); e.shut.visible = cl > 0.5; e.q.visible = cl <= 0.5; e.e.scale.set(1, cl > 0.5 ? 1 : o, 1 + 0.15 * fear); e.q.position.set(0.06, 0, -0.03 * see * 0); });
    mo.scale.set(0.5, 0.3 + 1.0 * max(clamp(sh * 1.5), 0.6 * fear), 1.3 - 0.4 * fear + 0.5 * proud);
    // its arms: reading between the platters, over its ears, and at last on the howler's mouth
    K.updateWorldMatrix(true, true); const jaw = K.worldToLocal(hd.localToWorld(new THREE.Vector3(0.35, -0.07, 0.03))).toArray(), ears = max(clamp(sh * 2.2), env(t, 3.0, 3.3, 3.5, 3.6));
    for (const a of arm) { const f = a.s > 0 ? 0 : 1, sho = [tp[0] - 0.02, tp[1] - 0.02, 0.2 * a.s], q = a.s > 0 ? 2.05 : -0.35, reach = 0.5 + 0.07 * sin(TAU * u * (a.s > 0 ? 9 : 7)), read = [reach * cos(q), 0.83, reach * sin(q)], qe = -fc.rotation.y + 1.65 * a.s, side = [0.33 * cos(qe), 0.2, 0.33 * sin(qe)], ear = [tp[0] + side[0], tp[1] + side[1], side[2]], grab = a.s > 0 ? hush : 0; const hand = L3(L3(read, ear, ears), jaw, grab), qo = L(q, qe, ears), out = [0.68 * cos(qo), L(1.08, tp[1] - 0.02, ears), 0.68 * sin(qo)], el = L3(out, [L(sho[0], jaw[0], 0.5), L(sho[1], jaw[1], 0.5) + 0.12, L(sho[2], jaw[2], 0.5) + 0.12], grab);
      const root = [tp[0] + 0.17 * cos(qo), tp[1], 0.17 * sin(qo)]; place(a.up, root, el, 0.042); place(a.lo, el, hand, 0.042); a.el.position.set(...el); a.hand.position.set(...hand); a.hand.scale.set(1.2 + 0.5 * grab, 0.75 + 0.9 * grab, 1 + 0.6 * grab); }
    // the screen: how long the last reads took; two spikes, one for each shout
    bars.forEach((o, i) => { const v = t - 0.1 - i * 0.3, k = cry(((v % TS) + TS) % TS), hh = 0.03 + 0.18 * k; o.scale.y = hh; o.position.y = -0.105 + hh / 2; o.material.color.set(k > 0.3 ? '#ff4a3c' : '#5ce07a'); });
    [st.x, st.y] = pixel(mouth, HS, CS); st.k = c; st.t = t;
  }, post(c) { if (st.k < 0.04) return c; // the shout runs through the stack: every ring of it pushes the picture aside as it passes
    const front = (q) => sin(q * 0.27 - st.t * TAU * 4.2), ink = hex('#07080e'), lit = hex('#fff0a8');
    return paint(c, (s, d) => { for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const dx = x - st.x, dy = y - st.y, q = Math.hypot(dx, dy), j = (y * W + x) * 4, w = 1.9 * st.k * S(22, 40, q) * S(100, 88, y) * L(0.55, 1, S(42, 56, y)) * (dx > 10 ? 1 : 0), X = min(W - 1, max(0, Math.round(x - w * front(q)))), i = (y * W + X) * 4; for (let n = 0; n < 4; n++) d[j + n] = s[i + n];
      if (st.k < 0.5 || dx < 6 || Math.abs(dy) > dx * 0.72) continue; const v = ((q * 0.27 - st.t * TAU * 4.2) / TAU % 1 + 1) % 1, e = q - (v > 0.5 ? v - 1 : v) * 23.3 > 46 ? null : v < 0.14 ? lit : v < 0.19 || v > 0.95 ? ink : null; if (e) { d[j] = e[0]; d[j + 1] = e[1]; d[j + 2] = e[2]; d[j + 3] = 255; } } }); } };
}
sketch('shouting-disks-kernel-block', shouting, HS, CS, 0, TS);

// ================= the helper who is half a second late
const TB = 9.6, HB = 1.0, CB = 0.72;
const STOP = [4.55, 6.35]; // the half second, which we see slowly
function late() {
  const G = new THREE.Group(), R = grp(G, -0.015, 0, 0); R.rotation.y = 0.16; const RUST = '#c4501f', PLUM = '#5a2030', TEAL = '#12b596', DEEP = '#0b6f68', GOLD = '#ffcb45', still = []; // still = what stops with the clock
  const keep = (p) => p.traverse((o) => { if (o.isMesh) { own(o); still.push({ o, c: o.material.color.clone(), g: null }); } });
  const legs = (p, c, x) => [-1, 0, 1].flatMap((f) => [1, -1].map((s) => ({ f, s, x: x + f * 0.1, up: link(p, c), lo: link(p, c, 0.7), kn: ball(p, c, 0.04, 0, 0, 0) })));
  const step = (Q, t, on, bx0, by) => Q.forEach((l) => { const ph = t * 2.2 + (l.f + (l.s > 0 ? 1 : 0)) * 0.5, up = max(0, sin(ph * TAU)) * on, ft = [l.x + l.f * 0.13 + 0.07 * cos(ph * TAU) * on, 0.02 + 0.07 * up, 0.36 * l.s], hip = [l.x + bx0, 0.36 + by, 0.09 * l.s], kn = [(hip[0] + ft[0]) / 2 + 0.05 * l.f, 0.36 + by * 0.55 + 0.03 * up, 0.27 * l.s]; place(l.up, hip, kn, 0.034); place(l.lo, kn, ft, 0.03); l.kn.position.set(...kn); });
  const goggle = (p, x, y, z, r, col = '#fff8ea') => [1, -1].map((s) => { const e = grp(p, x, y, z * s); e.rotation.y = -0.4 * s; ball(e, col, r, 0, 0, 0, 0.7, 1, 1); const q = ball(e, INK, r * 0.55, r * 0.55, 0, 0, 0.7, 1, 1); return { e, q, s }; });
  const feelers = (p, c, x, y, beads) => [1, -1].map((s) => { const g = grp(p, x, y, (beads ? 0.08 : 0.11) * s); if (beads) for (let i = 0; i < 5; i++) ball(g, c, 0.034, 0.05 * i, 0.045 * i - 0.004 * i * i, 0.045 * s * i); else { rod(g, c, [0, 0, 0], [0.02, 0.11, 0.13 * s], 0.022); rod(g, c, [0.02, 0.11, 0.13 * s], [0.19, 0.14, 0.2 * s], 0.02); } return g; });
  // ---- the ant
  const AX = 0.545, Aq = grp(R, AX, 0, 0), Ab = grp(Aq); ball(Ab, RUST, 0.15, 0, 0.42, 0, 1.25, 0.95, 0.95); const gas = grp(Ab, -0.17, 0.42, 0); ball(gas, RUST, 0.05, 0, 0, 0); ball(gas, PLUM, 0.205, -0.185, -0.02, 0, 1.12, 0.98, 1.0); 
  const aLegs = legs(Aq, '#8a3414', 0), Ah = grp(Ab, 0.17, 0.5, 0), An = grp(Ah, 0.06, 0.06, 0); ball(Ab, RUST, 0.08, 0.13, 0.46, 0); ball(An, RUST, 0.2, 0, 0, 0, 1.02, 1, 1.05); ball(An, RUST, 0.12, 0.12, -0.08, 0, 1, 0.8, 1.1); for (const s of [1, -1]) rod(An, '#6b2410', [0.17, -0.1, 0.07 * s], [0.29, -0.13, 0.02 * s], 0.035, 0.015);
  const aEye = goggle(An, 0.14, 0.055, 0.125, 0.08), aFeel = feelers(An, '#8a3414', 0.13, 0.13);
  // ---- the beetle: flat shield, short wing cases, and a tail of rings curled over its back, as the real one carries it
  const Bq = grp(R), Bb = grp(Bq); ball(Bb, TEAL, 0.16, 0, 0.38, 0, 1.1, 0.8, 1.15); for (const s of [1, -1]) ball(Bb, '#0f9a82', 0.12, -0.14, 0.41, 0.075 * s, 1.15, 0.8, 0.9); const tail = Array.from({ length: 7 }, (_, i) => ball(Bb, i % 2 ? '#ffb02e' : DEEP, 1, 0, 0, 0));
  const bLegs = legs(Bq, '#0a5b58', 0), Bh = grp(Bb, 0.2, 0.5, 0); ball(Bb, TEAL, 0.09, 0.13, 0.43, 0); ball(Bh, TEAL, 0.175, 0, 0, 0, 1, 0.95, 1.02); for (const s of [1, -1]) rod(Bh, '#0a5b58', [0.12, -0.08, 0.06 * s], [0.25, -0.1, 0.02 * s], 0.032, 0.012);
  const bEye = goggle(Bh, 0.125, 0.045, 0.105, 0.075, '#ffe04a'), bFeel = feelers(Bh, '#0a5b58', 0.05, 0.14, 1), smile = add(Bh, new THREE.TorusGeometry(0.075, 0.014, 5, 12, PI), INK, 0.155, -0.045, 0); smile.rotation.set(0, PI / 2, PI);
  // its mask: the front of an ant's head, on a hinge at the back of its own
  const mk = grp(Bh, -0.06, 0.1, 0), face = grp(mk, 0.06, -0.1, 0), shell = add(face, new THREE.SphereGeometry(0.215, 16, 12, 0, PI), RUST); shell.rotation.y = PI / 2; shell.scale.set(1.04, 1, 1.05); ball(face, RUST, 0.115, 0.17, -0.09, 0, 0.8, 0.75, 1.1);
  const mEye = goggle(face, 0.185, 0.05, 0.12, 0.078), mFeel = feelers(face, '#8a3414', 0.15, 0.13); for (const s of [1, -1]) rod(face, '#fff0c0', [0, 0.0, 0.215 * s], [-0.17, 0.02, 0.1 * s], 0.016);
  // ---- the key
  const Kq = grp(R), key = grp(Kq); rod(key, GOLD, [-0.62, 0, 0], [0.72, 0, 0], 0.042); const bow = add(key, new THREE.TorusGeometry(0.135, 0.045, 6, 18), GOLD, 0.87, 0, 0); for (const [x, h] of [[-0.56, 0.2], [-0.42, 0.14]]) bx(key, GOLD, 0.085, h, 0.07, x, h / 2, 0); add(key, new THREE.CylinderGeometry(0.065, 0.065, 0.05, 10), GOLD, 0.68, 0, 0).rotation.z = PI / 2;
  keep(Aq); keep(key); const tooth = free(grp(R)), tb = own(bx(tooth, '#35ff9e', 0.095, 0.17, 0.085, 0, 0, 0)); tb.material.emissive.set('#0fae5c'); const cool = new THREE.Color('#565a96'), st = { k: 0, half: 0, x: 0, y: 0, txt: 0, ax: 0, ay: 0 };
  return { G, tick(u) {
    const t = (u % 1) * TB, tt = t < STOP[0] ? t : t < STOP[1] ? STOP[0] : t - STOP[1] + STOP[0], frozen = env(t, STOP[0], STOP[0] + 0.22, STOP[1] - 0.12, STOP[1]);
    const lift = S(1.65, 2.1, t) * (1 - S(7.66, 8.0, t)), slip = S(1.8, 2.1, t) * (1 - S(7.44, 7.66, t)), march = env(t, 2.1, 2.4, 4.45, 4.55), hup = (v) => 0.17 * (bump(v, 2.35, 3.05) + bump(v, 3.35, 4.05)); // ant and helper lift together, twice
    const third = 0.17 * S(4.3, 4.52, t) * (1 - S(6.95, 7.25, t)), ay = hup(t) + third + 0.15 * bump(t, 7.22, 7.44) + 0.2 * bump(t, 7.42, 7.68), bLate = 0.17 * S(STOP[1], STOP[1] + 0.13, t) * (1 - S(6.95, 7.25, t));
    // the ant
    const back = env(t, 6.65, 6.9, 8.35, 8.7), poke = env(t, 7.5, 7.62, 7.75, 7.95), tug = (t < 1.4 ? 1 : 0) * bump((t + 0.2) % 0.8, 0, 0.7) + (t > 8.6 ? bump((t + 0.2) % 0.8, 0, 0.7) : 0), pleased = env(t, 2.0, 2.2, 4.1, 4.3);
    Ab.position.set(0.05 * tug, ay * 0.85, 0); Ab.rotation.z = -0.06 * tug + 0.05 * back; gas.rotation.z = 0.06 * sin(t * TAU * 2.2) * march; An.rotation.set(0, 0, 0); Ah.rotation.y = -2.5 * back; Ah.position.y = 0.5 + 0.05 * back; step(aLegs, t, max(march, tug), 0.05 * tug, ay * 0.85); An.position.set(0.06, 0.06, 0);
    aEye.forEach((e, i) => { const bl = max(bump(t, 0.9, 1.05), pleased * 0.55), nar = env(t, 6.95, 7.1, 7.6, 7.7), w = max(env(t, 6.38, 6.45, 6.7, 6.9), env(t, 7.68, 7.76, 8.3, 8.5)); e.e.scale.set(1, (1 - 0.85 * bl) * (1 - 0.5 * nar) * (1 + 0.28 * w), 1 + 0.2 * w); }); aFeel.forEach((g, i) => { g.rotation.z = -0.5 * poke * (i ? 0 : 1) + 0.35 * env(t, 6.38, 6.45, 6.7, 6.9) + 0.1 * sin(t * TAU * 2 + i) * (t < STOP[0] || t > STOP[1] ? 1 : 0) * 0.6; });
    // the beetle: behind the key, mask on, under the key, out from under it while the clock stands still, caught
    const wear = S(0.55, 0.95, t) * (1 - env(t, 4.85, 5.1, 5.95, 6.2)) * (1 - S(7.62, 7.8, t)), duck = env(t, 1.4, 1.6, 1.75, 2.05) + env(t, 4.62, 4.8, 6.12, 6.32), away = env(t, 4.62, 4.9, 6.02, 6.3), caught = S(7.62, 7.75, t) * (1 - S(9.1, 9.5, t)), bxx = L(-0.635, -0.575, lift) - 0.1 * away;
    Bq.position.set(bxx, 0, 0); const by = hup(t) + bLate - 0.1 * duck + 0.09 * bump(t, 7.64, 7.92) - 0.04 * caught; Bb.position.set(0, by * 0.85, 0); Bb.rotation.z = 0.05 * caught; step(bLegs, t, max(march, env(t, 1.0, 1.2, 1.5, 1.8), away * (bump(t, 4.62, 4.95) + bump(t, 6.0, 6.3))), 0, by * 0.85);
    const side = t > 4 && t < 7 ? 1 - wear : 0, over = side ? 0 : 1 - wear; mk.rotation.y = 2.0 * side; mk.rotation.z = 1.75 * over + 0.25 * bump(t, 7.62, 8.0); mk.position.set(-0.06 - 0.05 * over, 0.1 + 0.03 * over + 0.05 * side, -0.05 * side); Bh.rotation.set(0, 0.35 * env(t, 0.1, 0.3, 0.5, 0.7) * -1 - 0.75 * env(t, 5.1, 5.25, 5.75, 5.95) - 0.4 * caught, 0.1 * sin(t * TAU * 2.2) * march * 0.5 + 0.16 * away);
    bEye.forEach((e) => { const w = caught * (1 - S(8.5, 8.9, t)); e.e.scale.set(1, (1 + 0.4 * w) * (1 - 0.9 * max(bump(t, 0.3, 0.42), bump(t, 5.4, 5.52))), 1 + 0.25 * w); e.q.scale.set(0.7 * (1 - 0.3 * w), 1 - 0.3 * w, 1 - 0.3 * w); }); smile.scale.set(1, L(1, -0.8, caught * (1 - S(8.6, 9.0, t))) || 0.01, 1); bFeel.forEach((g, i) => { g.visible = wear < 0.4; g.rotation.z = 0.12 * sin(t * TAU * 1.5 + i); }); mEye.forEach((e) => { e.q.position.z = 0; });
    const curl = L(1, 0.72, caught) - 0.1 * sin(t * TAU * 2.2) * march * 0.4; let px = -0.27, py = 0.4, dir = PI - 0.1; const wide = [0.13, 0.142, 0.145, 0.138, 0.125, 0.105, 0.075]; tail.forEach((o, i) => { o.position.set(px, py, 0); o.scale.set(wide[i] * 0.62, wide[i] * 0.85, wide[i] * 1.05); o.rotation.z = dir; dir -= 0.44 * curl; px += 0.082 * cos(dir); py += 0.082 * sin(dir); });
    // the key: lies with one end on the ground beside the ant until somebody takes that end
    R.updateWorldMatrix(true, true); const f = [AX + 0.23 + 0.05 * tug, 0.56 + ay * 0.85 + 0.24, 0], floorEnd = [-0.33 + 0.05 * tug, 0.06, 0.5], headEnd = [-0.33, 0.5 + 0.23 + (t > STOP[0] && t < STOP[1] ? 0 : by * 0.85 + 0.085 * duck), 0], r = L3(floorEnd, headEnd, lift); r[1] += 0.18 * bump(t, 1.6, 2.15) + 0.06 * bump(t, 7.42, 7.72); r[2] = 0.5 * (1 - slip);
    const fr = L3([f[0] - 0.03, f[1] - 0.26, 0.29], f, lift); fr[2] = 0.29 * (1 - slip); A.set(...r); B.set(...fr).sub(A).normalize(); Kq.position.copy(A).addScaledVector(B, 0.36); Kq.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), B);
    // the extra tooth it leaves on the key
    const slot = Kq.localToWorld(new THREE.Vector3(-0.28, 0.1, 0)); R.worldToLocal(slot); const hand = [bxx + 0.4, 0.4, 0.24], put = S(5.3, 5.62, t), gone = S(7.7, 8.2, t); tooth.visible = t > 5.05 && gone < 0.97; const p = L3(hand, slot.toArray(), put); tooth.position.set(p[0] + 0.1 * gone, p[1] + 0.16 * sin(PI * put) + 0.45 * sin(PI * gone * 0.8) - 0.3 * gone, p[2] + 0.5 * gone); if (put >= 1 && !gone) tooth.quaternion.copy(Kq.quaternion); else tooth.rotation.set(0, 0, 6 * gone); tooth.scale.setScalar(S(5.05, 5.25, t) * (1 - S(0.7, 1, gone)) + 0.001);
    for (const s of still) s.o.material.color.copy(s.c).lerp(cool, 0.86 * frozen);
    st.k = frozen; st.half = S(STOP[0] + 0.2, STOP[1] - 0.2, t); st.txt = env(t, STOP[0] + 0.3, STOP[0] + 0.4, 7.4, 7.5);
  }, post(c) { return dial(c, st); } };
}
// the clock behind them, stopped: half of it runs by. And the words "0.5 s", dot for dot.
const DIG = { 0: '###|#.#|#.#|#.#|###', '.': '.|.|.|.|#', 5: '###|#..|###|..#|###', s: '.##|#..|.#.|..#|##.', ' ': '.|.|.|.|.' };
function dial(c, st) {
  let o = c;
  if (st.k > 0.02) o = paint(c, (s, d) => { const cx = 74.5, cy = 61.5, R = 55 * st.k, sw = st.half * PI; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = (y * W + x) * 4; if (s[i + 3]) { for (let n = 0; n < 4; n++) d[i + n] = s[i + n]; continue; } const X = x - cx, Y = y - cy, q = Math.hypot(X, Y); if (q > R) continue; let a = Math.atan2(X, -Y); if (a < 0) a += TAU; const near = Math.round(a / (TAU / 12)) * TAU / 12, tk = Math.abs(sin(a - near)) * q < (Math.round(a / (TAU / 12)) % 3 ? 0.8 : 1.6) && q > R - 8 && q < R - 3, hand = st.half > 0 && Math.abs(sin(a - sw)) * q < 1.2 && cos(a - sw) > 0 && q < R - 5; const col = q > R - 2 ? '#8e86e0' : hand || tk ? '#e9e4ff' : a < sw ? '#5146a0' : '#2f2a62', e = hex(col); d[i] = e[0]; d[i + 1] = e[1]; d[i + 2] = e[2]; d[i + 3] = 255; } });
  if (st.txt > 0.5) { if (o === c) { o = canvas(); o.getContext('2d').drawImage(c, 0, 0); } const g = o.getContext('2d'), z = 2, dots = []; let x = 0; for (const ch of '0.5 s') { const rows = DIG[ch].split('|'); rows.forEach((l, y) => [...l].forEach((v, i) => { if (v === '#') dots.push([x + i, y]); })); x += rows[0].length + 1; } const X = 75 - x, Y = 14; g.fillStyle = '#07080e'; for (const [a, b] of dots) g.fillRect(X + a * z - 1, Y + b * z - 1, z + 2, z + 2); g.fillStyle = '#ffe45c'; for (const [a, b] of dots) g.fillRect(X + a * z, Y + b * z, z, z); }
  return o;
}
sketch('half-second-linker', late, HB, CB, 0, TB, [7.45 / TB]);
