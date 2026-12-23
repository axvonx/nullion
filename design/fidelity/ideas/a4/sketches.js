// Agent 4's sketches: cat (4 forms), heron, mudskipper, ring lizard, jack-in-the-box, beaver, pufferfish (2 forms), raccoon.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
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

// ---- shared cat: the same face (green eyes, plum ears, pink nose) and the same ringed tail in every layer
const CREAM = '#f3e4c4', PLUM = '#5a3f7a', PINK = '#ee8fa6', GREEN = '#a6e84a';
function catHead(p) {
  const H = grp(p); ball(H, CREAM, 0.25, 0, 0, 0, 1, 0.9, 1.08);
  const eyes = [], ears = [];
  for (const s of [-1, 1]) {
    const e = grp(H, 0.2, 0.04, s * 0.11); ball(e, GREEN, 0.082, 0, 0, 0, 0.7, 1, 1); ball(e, INK, 0.045, 0.052, 0, 0, 0.6, 1.4, 0.8); eyes.push(e);
    const ear = add(H, new THREE.ConeGeometry(0.11, 0.24, 4), PLUM, -0.02, 0.26, s * 0.15); ear.rotation.x = s * 0.28; ears.push(ear);
    for (const d of [-0.035, 0.035]) rod(H, PALE, [0.19, -0.07 + d * 0.5, s * 0.09], [0.2, -0.07 + d * 2, s * 0.38], 0.008);
  }
  ball(H, PALE, 0.09, 0.19, -0.09, 0, 0.8, 0.8, 1.2); ball(H, PINK, 0.035, 0.265, -0.05, 0);
  H.eyes = (k) => eyes.forEach((e) => { e.scale.y = k; }); H.flick = (k) => { ears[1].rotation.z = 0.35 * k; };
  return H;
}
function catTail(p, n = 10) {
  const T = grp(p), seg = [];
  for (let i = 0; i < n; i++) seg.push(ball(T, i >= n - 2 ? PLUM : i % 3 === 2 ? PLUM : CREAM, 0.085, 0, 0, 0));
  T.lay = (f) => seg.forEach((s, i) => s.position.set(...f(i / (n - 1))));
  return T;
}

// 1. application: pours itself to fit the window
function catApp() {
  const G = G3(), bars = [0, 1, 2, 3].map(() => bx(G, '#5a86e0', 1, 1, 0.5, 0, 0, -0.05));
  const bar = bx(G, '#2f4f9c', 1, 0.2, 0.52, 0, 0, -0.05), dots = ['#e0604f', '#e6b84a', '#6cc06a'].map((c) => ball(G, c, 0.055, 0, 0, 0.21));
  const body = ball(G, CREAM, 0.5, 0, 0, 0), patch = ball(G, PLUM, 0.5, 0, 0, 0), H = catHead(G), T = catTail(G, 12), paws = [0, 1].map(() => ball(G, PALE, 0.11, 0, 0, 0, 1.2, 0.8, 1));
  bars.forEach((b) => { b.userData.detached = true; });                    // a box it sits in, not part of the cat
  return { G, tick(u) {
    // the window moves first (with a little give), the cat follows a moment later
    const W = (v) => path(v, [[0, 2.7], [0.14, 2.7], [0.18, 2.8], [0.34, 0.95], [0.38, 1.04], [0.41, 1.0], [0.47, 1.0], [0.5, 0.95], [0.66, 1.68], [0.71, 1.58], [0.74, 1.6], [0.8, 1.6], [0.83, 1.52], [0.98, 2.74], [1, 2.7]]);
    const Hh = (v) => path(v, [[0, 0.74], [0.14, 0.74], [0.18, 0.72], [0.34, 2.26], [0.38, 2.16], [0.41, 2.2], [0.47, 2.2], [0.5, 2.26], [0.66, 1.24], [0.71, 1.32], [0.74, 1.3], [0.8, 1.3], [0.83, 1.34], [0.98, 0.72], [1, 0.74]]);
    const w = W(u), h = Hh(u), cw = min(w, W((u + 0.985) % 1) + 0.02), ch = min(h, Hh((u + 0.985) % 1) + 0.02);
    const t = 0.1, y0 = 0.1;
    const set = (b, sx, sy, x, y) => { b.scale.set(sx, sy, 1); b.position.set(x, y, -0.05); };
    set(bars[0], w + 2 * t, t, 0, y0 - t / 2); set(bars[1], w + 2 * t, t, 0, y0 + h + t / 2); set(bars[2], t, h, -w / 2 - t / 2, y0 + h / 2); set(bars[3], t, h, w / 2 + t / 2, y0 + h / 2);
    bar.scale.x = w + 2 * t; bar.position.y = y0 + h + 0.19; dots.forEach((d, i) => d.position.set(-w / 2 + 0.05 + i * 0.14, y0 + h + 0.19, 0.21));
    const wide = S(1.5, 2.6, cw), tall = S(1.35, 2.15, ch), br = 1 + 0.018 * sin(u * TAU * 4);
    const bw = cw * 0.96, bh = ch * lerp(0.82, 0.95, max(wide, tall)) * (1 - 0.2 * wide) * br;
    body.scale.set(bw, bh, 0.52); body.position.set(0, y0 + bh / 2, -0.02);
    patch.scale.set(bw * 0.42, bh * 0.36, 0.44); patch.position.set(-bw * 0.17, y0 + bh * 0.66, 0.03);
    const hx = lerp(0, cw / 2 - 0.46, wide), hy = y0 + lerp(lerp(ch * 0.62, 0.34, wide), ch - 0.46, tall);
    H.position.set(hx, hy, 0.29); H.rotation.y = -lerp(1.25, 0.8, wide); H.rotation.z = 0.09 * sin(u * TAU * 2);
    H.eyes(blink(u, 0.12, 0.47, 0.8)); H.flick(bump(0.42, 0.47, u));
    paws.forEach((p, i) => p.position.set(hx - 0.2 + i * 0.4 - 0.1 * wide, y0 + 0.09 + tall * (bump(0.42 + i * 0.04, 0.47 + i * 0.04, u) + bump(0.47 + i * 0.04, 0.52 + i * 0.04, u)) * 0.22, 0.22));
    T.lay((f) => [lerp(-bw / 2 + 0.2, bw / 2 - 0.3, f * 0.6), y0 + 0.14 + 0.14 * sin(f * 3 + u * TAU * 5) * f, 0.1 + 0.24 * S(0, 0.45, f)]);
  } };
}
sketch('cat-application', catApp, 1.8, 1.25, 0, 8);

// 2. kernel: sits and licks the inked paw, it stays violet, it walks on and prints
const VIOLET = '#9a35f0', GLASS = '#cdeefa';
// hollow glass: whatever is under the ink line is violet, the rest is pale glass; the line tilts and ripples as it sloshes
function glassMat() {
  const u = { uLevel: { value: 0 }, uTilt: { value: 0 }, uWave: { value: 0 }, uPhase: { value: 0 }, uInk: { value: new THREE.Color(VIOLET) }, uTop: { value: new THREE.Color('#e7c4ff') } };
  const mat = m(GLASS).clone();
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = 'varying vec3 vW; uniform float uLevel, uTilt, uWave, uPhase; uniform vec3 uInk, uTop;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat line = uLevel + uTilt * vW.x + uWave * sin(vW.x * 11.0 + uPhase);\nif (vW.y < line) diffuseColor.rgb = vW.y > line - 0.055 ? uTop : uInk;');
  };
  mat.set = (level, tilt, wave, phase) => { u.uLevel.value = level; u.uTilt.value = tilt; u.uWave.value = wave; u.uPhase.value = phase; };
  return mat;
}
function catKernel() {
  const G = G3(), W = screen(G), C = grp(W, 0.25, 0, 0), ink = glassMat(), first = glassMat();
  const glass = (o, mat = ink) => { o.material = mat; return o; };
  const chest = glass(ball(C, CREAM, 0.3, 0, 0, 0, 1, 1, 0.95)), rump = glass(ball(C, CREAM, 0.34, 0, 0, 0)), mid = glass(ball(C, CREAM, 0.28, 0, 0, 0));
  const H = catHead(C); H.scale.setScalar(1.15);
  const T = catTail(C, 14); for (const g of [H, T]) g.traverse((o) => { if (o.isMesh && o.material === m(CREAM)) o.material = ink; });
  const tongue = ball(C, '#ff5f8f', 1, 0, 0, 0);
  // glints: what says glass
  const glint = (s) => { const o = ball(C, '#ffffff', s, 0, 0, 0, 0.35, 1.5, 0.35); o.rotation.z = -0.5; return o; };
  const g1 = glint(0.075), g2 = glint(0.06), g3 = glint(0.032);
  const inked = { up: glass(limb(C, CREAM, 0.095), first), low: glass(limb(C, CREAM, 0.095), first), paw: glass(ball(C, CREAM, 0.13, 0, 0, 0, 1.15, 0.8, 1), first) };
  const legs = [[1, -1, 0.75], [0, 1, 0.5], [0, -1, 0]].map(([front, s, ph]) => ({ front, s, ph, up: glass(limb(C, CREAM, 0.09)), paw: glass(ball(C, CREAM, 0.105, 0, 0, 0, 1.25, 0.75, 1.05)) }));
  const thighs = [-1, 1].map((s) => ({ s, o: glass(ball(C, CREAM, 0.21, 0, 0, 0, 1.1, 1, 0.55)) }));
  const STRIDE = 0.5, D = 3 * STRIDE, P0 = 0.25 + 0.36;
  const puddle = grp(W, 0.25 + 0.66, 0.035, 0.26); free(ball(puddle, VIOLET, 0.24, 0, 0, 0, 1.1, 0.16, 1.1)); for (const [x, z, r] of [[0.27, -0.12, 0.08], [0.2, 0.2, 0.065], [-0.22, 0.17, 0.05]]) free(ball(puddle, VIOLET, r, x, 0, z, 1, 0.35, 1));
  const splash = [0, 1, 2, 3, 4].map(() => free(ball(W, VIOLET, 0.055, 0, 0, 0)));
  const prints = [1, 2, 3].map((k) => { const p = grp(W, 0, 0.06, 0.3), q = grp(p); q.rotation.x = 0.95; free(ball(q, VIOLET, 0.11, -0.03, 0, 0, 1.05, 0.2, 0.95)); for (const [x, z] of [[0.08, -0.16], [0.17, -0.02], [0.1, 0.14]]) free(ball(q, VIOLET, 0.052, x, 0, z, 1, 0.45, 1)); return { p, k }; });
  return { G, tick(u) {
    const gone = S(0.9, 0.945, u), born = S(0.945, 0.995, u);
    const fresh = u < 0.945;                                             // the old cat until it is switched off, then a clean one
    const v = fresh ? u : 0;
    const d = D * path(v, [[0, 0], [0.66, 0], [0.69, 0.07], [0.86, 0.93], [0.89, 1], [1, 1]]);
    const sit = 1 - S(0.62, 0.68, v);
    const walk = S(0.66, 0.7, v) * (1 - S(0.85, 0.89, v));
    const dip = S(0.04, 0.1, v) * (1 - S(0.13, 0.17, v));                 // up, and plop into the ink
    const lift = S(0.33, 0.39, v) * (1 - S(0.58, 0.63, v));               // the inked paw raised to be licked
    const lick = S(0.39, 0.42, v) * (1 - S(0.55, 0.58, v));
    const beat = 0.5 - 0.5 * cos((v - 0.4) / 0.052 * TAU), stroke = lick * beat;
    const shock = bump(0.2, 0.34, v);
    const br = 0.008 * sin(u * TAU * 8), bobw = 0.03 * walk * Math.abs(sin((d / STRIDE) * TAU));
    const ch = V(lerp(0.28, 0.1, sit), lerp(0.62, 0.8, sit) + br + bobw + 0.04 * shock, 0), ru = V(lerp(-0.36, -0.24, sit), lerp(0.6, 0.34, sit) + bobw, 0);
    chest.position.copy(ch); rump.position.copy(ru);
    const dv = ch.clone().sub(ru); mid.position.copy(ru).addScaledVector(dv, 0.5); mid.scale.set(dv.length() / 0.46, 1, 1); mid.rotation.z = Math.atan2(dv.y, dv.x);
    H.position.set(ch.x + lerp(0.28, 0.16, sit), ch.y + lerp(0.3, 0.45, sit) - 0.05 * lick + 0.07 * stroke, 0);
    H.rotation.set(0, lerp(0, -0.42, sit), -0.45 * bump(0.02, 0.2, v) - 0.3 * lick + 0.34 * stroke + 0.2 * shock);
    H.eyes(blink(u, 0.015, 0.52, 0.64, 0.8) * (1 - 0.75 * lick) * (1 + 0.45 * shock)); H.flick(bump(0.57, 0.61, v) + shock);
    for (const t of thighs) t.o.position.set(ru.x + 0.04, ru.y - 0.04, t.s * 0.22);
    for (const l of legs) {
      const hip = l.front ? V(ch.x + 0.06, ch.y - 0.1, l.s * 0.18) : V(ru.x + 0.02, ru.y - 0.08, l.s * 0.25);
      const [dx, up] = gait(d, STRIDE, l.ph);
      const rest = l.front ? 0.34 : lerp(-0.38, 0.02, sit);
      const foot = V(rest + dx * walk, 0.08 + 0.13 * up * walk, l.s * (l.front ? 0.2 : 0.29));
      l.up.set(hip, foot); l.paw.position.copy(foot);
    }
    const [dx, up] = gait(d, STRIDE, 0.25);
    const floorP = V(0.36 + dx * walk, 0.09 + 0.14 * up * walk, 0.22);
    const paw = floorP.clone(); paw.lerp(V(0.66, 0.09, 0.26), S(0.04, 0.1, v) * (1 - S(0.3, 0.36, v)));
    paw.y += 0.45 * bump(0.04, 0.105, v);
    paw.lerp(V(0.74, 0.96 + 0.04 * stroke, 0.26), lift);
    const sh = V(ch.x + 0.08, ch.y - 0.08, 0.2), elbow = sh.clone().lerp(paw, 0.5); elbow.y -= 0.14 * lift; elbow.x += 0.04 * lift;
    inked.up.set(sh, elbow); inked.low.set(elbow, paw); inked.paw.position.copy(paw);
    const mouth = at(H, C, 0.25, -0.13, 0.02), tip = V(paw.x - 0.08, paw.y - 0.12 + 0.24 * beat, paw.z + 0.08), t = lick * (0.55 + 0.45 * sin(Math.PI * min(1, beat * 1.15)));
    const tv = tip.clone().sub(mouth).multiplyScalar(t), L = max(1e-3, tv.length());
    tongue.position.copy(mouth).addScaledVector(tv, 0.5); tongue.scale.set(max(1e-3, L * 0.6), max(1e-3, 0.06 * min(1, lick * 3)), max(1e-3, 0.085 * min(1, lick * 3))); tongue.rotation.set(0, 0, Math.atan2(tv.y, tv.x)); tongue.visible = lick > 0.02;
    const base = V(ru.x - 0.27, ru.y + 0.02, -0.04);
    T.lay((f) => [base.x - lerp(0.36, 0.5, sit) * f + 0.1 * sit * f * f * f, max(0.09, base.y + lerp(0.62 * f * f, -0.45 * f + 0.75 * f * f * f, sit) + 0.06 * f * sin(u * TAU * 6 - f * 3)), base.z + 0.2 * f * sin(u * TAU * 3 - f * 2.5)]);
    g1.position.set(ch.x + 0.14, ch.y + 0.04, 0.28); g2.position.set(ru.x - 0.1, ru.y + 0.08, 0.34); g3.position.set(H.position.x + 0.02, H.position.y + 0.14, 0.25);
    // the ink: up the dipped leg first, then into the body to a level line that stays there
    const full = lerp(0.62, 0.72, sit) + bobw, legUp = S(0.1, 0.2, v), fill = S(0.18, 0.34, v);
    const slosh = bump(0.3, 0.42, v) * sin(v * TAU * 16) * 0.16 + lick * 0.09 * sin((v - 0.4) / 0.052 * TAU) + 0.11 * walk * sin((d / STRIDE) * TAU);
    const level = fill > 0 ? lerp(-0.05, full, fill) * (fresh ? 1 - gone : 1) : -1;
    ink.set(level, slosh, 0.022 * fill, u * TAU * 12);
    first.set(max(level, legUp > 0 ? lerp(-0.05, 1.3, legUp) * (fresh ? 1 - gone : 1) : -1), slosh * fill, 0.022 * fill, u * TAU * 12);
    splash.forEach((s, i) => { const q = S(0.1, 0.19, v), a = i * 1.3 + 0.4; s.position.set(0.91 + cos(a) * 0.45 * q, 0.05 + 0.35 * sin(Math.PI * q), 0.26 + sin(a) * 0.3 * q); show(s, sin(Math.PI * q)); });
    for (const { p, k } of prints) { p.position.x = P0 + k * STRIDE - d; show(p, S(STRIDE * (k - 0.25) - 0.01, STRIDE * (k - 0.25) + 0.08, d) * (1 - gone)); p.visible = p.scale.x > 0.14; }
    puddle.position.x = u < 0.86 ? 0.91 - d : 0.91; show(puddle, u < 0.86 ? 1 - S(0.79, 0.855, u) : S(0.87, 0.93, u));
    const k = fresh ? 1 - gone : born; show(C, k); C.position.x = 0.25; C.visible = k > 0.03;
  } };
}
sketch('cat-kernel', catKernel, 1.2, 0.68, 0, 10);

// 3. rtl: on the fence between a 0 and a 1 it comes apart in the middle, one half each way on a spring, then snaps to one side
function catFence() {
  const G = G3(), Y = 0.72, wood = '#8c93b8';
  for (const x of [-0.36, 0.36]) rod(G, wood, [x, 0, -0.05], [x, Y - 0.05, -0.05], 0.085);
  bx(G, '#c9cfe6', 0.98, 0.12, 0.3, 0, Y - 0.06, -0.05); bx(G, wood, 0.72, 0.08, 0.1, 0, 0.3, -0.05);
  const zero = grp(G, -1.76, 0.5, -0.1); torus(zero, '#4fd0e0', 0.25, 0.1, 0, 0, 0).scale.set(1, 1.4, 1);
  const one = grp(G, 1.76, 0.5, -0.1); rod(one, '#ffb02e', [0.03, -0.43, 0], [0.03, 0.45, 0], 0.1); rod(one, '#ffb02e', [0.03, 0.43, 0], [-0.2, 0.2, 0], 0.085); rod(one, '#ffb02e', [-0.2, -0.42, 0], [0.24, -0.42, 0], 0.09);
  // the two halves, each a group whose origin is its cut face on the floor line; front looks to the 1, back to the 0
  const half = (dir) => {
    const g = grp(G), b = grp(g), mat = m(CREAM).clone(), cream = (o) => { o.material = mat; return o; };
    cream(ball(b, CREAM, 0.27, dir * 0.24, 0.45, 0, 1.0, 1.0, 0.95));
    cream(rod(b, CREAM, [0, 0.45, 0], [dir * 0.24, 0.45, 0], 0.25));
    const disc = add(b, new THREE.CylinderGeometry(0.25, 0.25, 0.05, 20), PLUM, 0, 0.45, 0); disc.rotation.z = Math.PI / 2;
    const core = add(b, new THREE.CylinderGeometry(0.15, 0.15, 0.06, 20), PINK, 0, 0.45, 0); core.rotation.z = Math.PI / 2;
    const legs = [-1, 1].map((s) => ({ s, up: cream(limb(b, CREAM, 0.085)), paw: ball(b, PALE, 0.11, 0, 0, 0, 1.2, 0.75, 1.1) }));
    return { g, b, mat, legs, dir };
  };
  const front = half(1), back = half(-1);
  const H = catHead(front.b); H.scale.setScalar(1.3); for (const o of H.children) if (o.isMesh && o.material === m(CREAM)) o.material = front.mat;
  for (const s of [-1, 1]) ball(back.b, CREAM, 0.19, -0.3, 0.38, s * 0.15, 1, 1.05, 0.7).material = back.mat;
  const T = catTail(back.b, 15); T.traverse((o) => { if (o.isMesh && o.material === m(CREAM)) o.material = back.mat; });
  const spring = grp(G), steel = '#eef2ff';
  const coil = (a, b, k) => { for (const o of spring.children) o.geometry.dispose(); spring.clear(); if (k < 0.04) return;
    const turns = 6, pts = []; for (let i = 0; i <= turns * 14; i++) { const f = i / (turns * 14), an = f * turns * TAU, r = 0.17 * S(0, 0.12, k); pts.push(a.clone().lerp(b, f).add(V(0, sin(an) * r, cos(an) * r))); }
    add(spring, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 28, 0.036, 6), steel); };
  const warm = new THREE.Color('#ffb02e'), cool = new THREE.Color('#4fd0e0'), cream = new THREE.Color(CREAM);
  return { G, tick(u) {
    const side = u < 0.5 ? 1 : -1, v = (u * 2) % 1;
    const teeter = sin(min(v, 0.22) / 0.22 * TAU * 2) * 0.16 * S(0, 0.05, v) * (1 - S(0.17, 0.22, v));
    const split = S(0.18, 0.3, v) * (1 - S(0.56, 0.61, v));               // apart, then the spring hauls it shut
    const dither = S(0.26, 0.32, v) * (1 - S(0.52, 0.57, v));
    const gather = S(0.56, 0.62, v), jump = S(0.64, 0.74, v), home = S(0.86, 0.96, v);
    const off = jump - home;                                              // down beside the winner, and back up
    const hop = bump(0.64, 0.74, v) * 0.34 + bump(0.86, 0.96, v) * 0.55;
    const squash = bump(0.73, 0.8, v) + bump(0.955, 0.999, v) + 0.6 * bump(0.83, 0.87, v);
    const tug = dither * 0.09 * sin((v - 0.26) * TAU * 11);               // first one half gets ahead, then the other
    const mid = side * (0.25 * bump(0.55, 0.66, v) + 0.72 * off), y = lerp(Y, 0.02, off) + hop, z = 0.12 + 0.2 * off;
    const recoil = bump(0.61, 0.68, v) * 0.14;
    for (const h of [front, back]) {
      const d = h.dir, x = mid + d * 0.6 * split + d * (tug * d) + side * recoil * 0.4;
      h.g.position.set(x, y - 0.06 * split, z);
      h.g.rotation.z = -d * 0.3 * split + d * tug * 1.4 - teeter - side * 0.25 * bump(0.64, 0.74, v);
      h.b.scale.set(1 + 0.08 * squash, 1 - 0.14 * squash + 0.012 * sin(u * TAU * 9), 1);
      const pulse = dither * (0.5 + 0.5 * d * sin((v - 0.26) * TAU * 22));
      h.mat.color.copy(cream).lerp(d > 0 ? warm : cool, 0.85 * pulse);
      for (const l of h.legs) {
        const hip = V(d * 0.3, 0.36, l.s * 0.16), stand = V(d * 0.3, 0.07, l.s * 0.19);
        const reach = V(d * (0.62 + 0.06 * sin(u * TAU * 40 + l.s)), 0.3 + 0.11 * l.s * sin((v - 0.26) * TAU * 14), l.s * 0.22);
        const p = stand.lerp(reach, split); l.up.set(hip, p); l.paw.position.copy(p);
      }
    }
    const look = side * S(0.62, 0.7, v) * (1 - S(0.78, 0.84, v));
    const swing = dither * sin((v - 0.26) * TAU * 7);
    H.position.set(0.36 + 0.04 * look, 0.89 - 0.05 * squash, 0.05); H.rotation.set(0, -Math.PI / 2 + 0.3 + 0.55 * look + 0.7 * swing, 0);
    H.eyes(lerp(blink(v, 0.11, 0.79, 0.84), 1.35, split)); H.flick(bump(0.6, 0.68, v));
    T.lay((f) => [-0.45 - 0.28 * sin(f * 2.2) - 0.06 * f * sin(u * TAU * 8 - f * 3), 0.55 + 0.75 * f - 0.15 * f * f, -0.12 + 0.08 * sin(u * TAU * 5 - f * 3) * f]);
    front.g.updateMatrixWorld(true); back.g.updateMatrixWorld(true);
    coil(back.b.localToWorld(V(0, 0.45, 0)), front.b.localToWorld(V(0, 0.45, 0)), split);
    const win = 1 + 0.22 * bump(0.66, 0.86, v);
    one.scale.setScalar(side > 0 ? win : 1); zero.scale.setScalar(side < 0 ? win : 1); one.position.y = 0.5 * one.scale.y; zero.position.y = 0.5 * zero.scale.y;
  } };
}
sketch('cat-rtl', catFence, 1.8, 0.95, 1, 9);

// 4. landauer: asleep in the hollow marked 0 (or 1), climbs to the hump, curls up the same way and the mark goes out, heat rises
function catRidge() {
  const G = G3(), DIP = 1.12;
  const ground = (x) => 0.62 + 0.46 * Math.exp(-((x / 0.42) ** 2)) + 0.3 * S(1.55, 1.8, Math.abs(x));
  const sh = new THREE.Shape(); sh.moveTo(-1.82, 0); for (let i = 0; i <= 91; i++) { const x = -1.82 + i * 0.04; sh.lineTo(x, ground(x)); } sh.lineTo(1.82, 0);
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: false }); g.translate(0, 0, -0.25); free(add(G, g, '#3f4a78'));
  const own = (o) => { o.material = o.material.clone(); return free(o); };
  const sign = (x, col, one) => {
    const s = grp(G, x, 0.3, 0.33), plate = own(bx(s, '#242a48', 0.52, 0.54, 0.04, 0, 0, -0.04)), parts = [];
    if (one) for (const [a, b, r] of [[[0.02, -0.18, 0], [0.02, 0.19, 0], 0.06], [[0.02, 0.18, 0], [-0.11, 0.06, 0], 0.05], [[-0.11, -0.18, 0], [0.15, -0.18, 0], 0.05]]) parts.push(own(rod(s, col, a, b, r)));
    else { const t = own(torus(s, col, 0.14, 0.058, 0, 0, 0)); t.scale.set(1, 1.35, 1); parts.push(t); }
    const dim = new THREE.Color('#59628c'), lit = new THREE.Color(col), off = new THREE.Color('#242a48'), on = new THREE.Color('#fff6d8');
    s.light = (k) => { s.scale.setScalar(1 + 0.12 * k); parts.forEach((p) => p.material.color.lerpColors(dim, lit, k)); plate.material.color.lerpColors(off, on, k); };
    return s;
  };
  const zero = sign(-DIP, '#1593b8', false), one = sign(DIP, '#e8720c', true);
  const C = grp(G), B = grp(C);
  ball(B, CREAM, 0.3, -0.08, 0.27, 0, 1.4, 0.9, 1); ball(B, PLUM, 0.17, -0.2, 0.44, 0.08, 1.3, 0.65, 1.2);
  const feet = [[0.2, 1], [0.2, -1], [-0.34, 1], [-0.34, -1]].map(([x, s]) => ({ x, s, up: limb(C, CREAM, 0.085), paw: ball(C, PALE, 0.105, 0, 0, 0, 1.2, 0.8, 1) }));
  const H = catHead(B); H.scale.setScalar(1.2);
  const lids = [-1, 1].map((s) => rod(H, INK, [0.27, 0.035, s * 0.05], [0.27, 0.035, s * 0.18], 0.018));
  const T = catTail(B, 14);
  const heat = [0, 1, 2, 3, 4, 5].map((i) => { const w = free(grp(G)); tube(w, i % 2 ? '#ff5a36' : '#ff9a2e', [[0, 0, 0], [0.09, 0.13, 0], [-0.07, 0.27, 0], [0.05, 0.42, 0]], 0.06); return w; });
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = (u * 2) % 1, from = half ? 1 : -1;       // from = the side it sleeps on first
    const x = path(v, [[0, from * DIP], [0.22, from * DIP], [0.39, 0], [0.76, 0], [0.92, -from * DIP], [1, -from * DIP]]);
    const up = S(0.15, 0.22, v) * (1 - S(0.39, 0.46, v)) + S(0.72, 0.77, v) * (1 - S(0.92, 0.98, v));   // on its feet
    const walk = S(0.22, 0.25, v) * (1 - S(0.36, 0.39, v)) + S(0.76, 0.79, v) * (1 - S(0.89, 0.92, v));
    const stretch = bump(0.15, 0.23, v);
    // which way it faces: it turns to its way while getting up, and back to the front-on curl while lying down
    const dir1 = from < 0 ? 0 : Math.PI, dir2 = from < 0 ? Math.PI : 0;
    const yaw = v < 0.6 ? dir1 * (S(0.14, 0.21, v) - S(0.39, 0.46, v)) : dir2 * (S(0.71, 0.77, v) - S(0.92, 0.98, v));
    const br = sin(u * TAU * 12), sl = (ground(x + 0.3) - ground(x - 0.3)) / 0.6;
    let y = 0; for (let i = -2; i <= 2; i++) { const dx = i * 0.09; y = max(y, ground(x + dx) - sl * dx * 0.7); }
    const step = sin(x * TAU * 2.6) * walk;
    C.position.set(x, y, 0.03); C.rotation.set(0, yaw, Math.atan(sl) * walk * (cos(yaw) >= 0 ? 1 : -1), 'ZYX');
    B.position.y = 0.24 * up + 0.04 * Math.abs(step);
    B.rotation.z = -0.3 * stretch;
    B.scale.set(1 + 0.1 * stretch - 0.012 * br * (1 - up), 1 + 0.03 * br * (1 - up), 1);
    feet.forEach((f, i) => { const s = (i === 0 || i === 3) ? 1 : -1; const curled = V(f.x > 0 ? 0.12 + f.s * 0.13 : -0.2 + f.s * 0.1, 0.1, f.x > 0 ? 0.23 : 0.1 * f.s);
      const stand = V(f.x + 0.12 * s * step + (f.x > 0 ? 0.16 * stretch : 0), 0.09 + 0.1 * max(0, s * cos(x * TAU * 2.6)) * walk, f.s * 0.21);
      const p = curled.lerp(stand, up), wx = x + p.x * cos(yaw); p.y += up * (ground(wx) - y - (wx - x) * sl * walk); f.up.set(V(f.x * 0.8, 0.22 + 0.24 * up, f.s * 0.14), p); f.paw.position.copy(p); });
    H.position.set(lerp(0.14, 0.38, up), lerp(0.38, 0.55, up) + 0.05 * stretch, lerp(0.22, 0, up));
    H.rotation.set(0, lerp(-Math.PI / 2, 0, up), -0.14 * (1 - up) + 0.3 * stretch);
    const awake = S(0.11, 0.16, v) * (1 - S(0.43, 0.48, v)) + S(0.68, 0.73, v) * (1 - S(0.95, 0.99, v));
    H.eyes(lerp(0.05, 1, awake)); H.flick(bump(0.09, 0.14, v) + bump(0.66, 0.71, v));
    lids.forEach((l) => show(l, 1 - awake));
    T.lay((f) => [lerp(-0.45 + 0.82 * S(0.2, 1, f) - 0.14 * sin(f * 3.14), -0.42 - 0.34 * f, up), lerp(0.3 - 0.22 * S(0, 0.5, f), 0.32 + 0.55 * f * f, up), lerp(-0.05 + 0.4 * S(0, 0.55, f), 0.05 * sin(u * TAU * 9 - f * 3), up)]);
    // the mark under the hollow it sleeps in is lit; it goes out as the cat leaves for the hump, the other lights as it settles there
    const mine = 1 - S(0.3, 0.42, v), other = S(0.88, 0.97, v);
    zero.light(from < 0 ? mine : other); one.light(from < 0 ? other : mine);
    heat.forEach((w, i) => { const a = 0.44 + (i % 3) * 0.015 + floor(i / 3) * 0.13, k = S(a, a + 0.17, v);
      w.position.set((i % 3 - 1) * 0.46 + 0.02, ground(0) + 0.82 - 0.1 * Math.abs(i % 3 - 1) + 0.42 * k, 0.12); show(w, sin(Math.PI * k) * 1.25); });
  } };
}
sketch('cat-landauer', catRidge, 1.66, 1.1, 1, 10);

// ---- heron: picks the fattest parcel
// ---- heron: its neck is a spring balance; it hangs each parcel from its hooked beak, reads the dial on its chest, eats the heaviest
function heron() {
  const G = G3(), slate = '#8fb4d9', dark = '#35507c', white = '#eef2f7', beak = '#ffc62e', steel = '#dfe8f5', cord = '#f2e3b3';
  const B = grp(G, -0.85, 1.12, 0); ball(B, slate, 0.34, 0, 0, 0, 1.45, 0.85, 0.8); ball(B, dark, 0.26, -0.25, 0.06, 0.12, 1.5, 0.6, 0.6); ball(B, dark, 0.26, -0.25, 0.06, -0.12, 1.5, 0.6, 0.6);
  const tail = grp(B, -0.35, 0, 0); rod(tail, dark, [0, 0, 0], [-0.45, -0.22, 0], 0.12, 0.02);
  rod(G, beak, [-0.85, 0.95, -0.12], [-0.8, 0.03, -0.12], 0.035); for (const z of [-0.09, 0, 0.09]) rod(G, beak, [-0.8, 0.03, -0.12], [-0.64, 0.025, -0.12 + z], 0.022);
  const L2 = grp(G, -0.8, 0.92, 0.12); rod(L2, beak, [0, 0, 0], [0.22, -0.36, 0], 0.035); rod(L2, beak, [0.22, -0.36, 0], [-0.08, -0.45, 0], 0.03); ball(L2, beak, 0.04, 0.22, -0.36, 0);
  // the dial, big on its chest, turned to the viewer
  const D = grp(G, -0.6, 1.0, 0.34); D.rotation.y = 0.55;
  const disc = (r, h, c, z) => { const o = add(D, new THREE.CylinderGeometry(r, r, h, 28), c, 0, 0, z); o.rotation.x = Math.PI / 2; return o; };
  disc(0.36, 0.14, '#c99b3a', 0); disc(0.3, 0.03, '#fdfaf0', 0.075);
  const ang = (k) => 2.2 - 4.4 * k;                                       // 0 = lower left, 1 = lower right, clockwise
  for (let i = 0; i <= 10; i++) { const k = i / 10, a = ang(k), c = k > 0.7 ? '#e8503f' : INK; rod(D, c, [-sin(a) * 0.205, cos(a) * 0.205, 0.095], [-sin(a) * 0.28, cos(a) * 0.28, 0.095], k > 0.7 ? 0.028 : 0.014); }
  const mark = grp(D, 0, 0, 0.11); ball(mark, '#e8503f', 0.045, 0, 0.25, 0);
  const needle = grp(D, 0, 0, 0.13); rod(needle, INK, [0, -0.07, 0], [0, 0.245, 0], 0.035, 0.008); ball(needle, '#c99b3a', 0.05, 0, 0, 0.01);
  // the neck: a coil you can see into
  const neck = grp(G), H = grp(G);
  ball(H, white, 0.19, 0, 0, 0, 1.25, 0.95, 0.9); const eyes = [];
  for (const s of [-1, 1]) { const e = grp(H, 0.07, 0.05, s * 0.14); ball(e, '#ffe07a', 0.075, 0, 0, 0); ball(e, INK, 0.042, 0.03, 0, s * 0.05); eyes.push(e); rod(H, INK, [0.1, 0.12, s * 0.11], [-0.42, 0.22, s * 0.06], 0.028, 0.008); }
  const jaw = (dy) => { const g = grp(H, 0.14, dy, 0), c = add(g, new THREE.ConeGeometry(dy > 0 ? 0.065 : 0.045, 0.5, 6), beak, 0.25, 0, 0); c.rotation.z = -Math.PI / 2; return g; };
  const upper = jaw(0.02), lower = jaw(-0.06);
  const hook = grp(H, 0.6, 0.02, 0); rod(hook, steel, [0, 0, 0], [0, -0.12, 0], 0.025); const curl = add(hook, new THREE.TorusGeometry(0.055, 0.024, 6, 14, Math.PI * 1.5), steel, -0.055, -0.12, 0); curl.rotation.z = Math.PI;
  const parcel = (s) => { const p = grp(G); p.userData.detached = true; bx(p, '#c98d52', s, s, s, 0, s / 2, 0); bx(p, '#f2e3b3', s * 0.22, s * 1.04, s * 1.04, 0, s / 2, 0); add(p, new THREE.TorusGeometry(0.06, 0.018, 6, 14), cord, 0, s + 0.045, 0); p.s = s; return p; };
  const P = [[0.2, 0.24], [0.78, 0.48], [1.45, 0.27]].map(([x, s]) => { const p = parcel(s); p.x = x; return p; }), next = parcel(0.48);
  add(G, new THREE.CylinderGeometry(0.34, 0.34, 0.45, 14), '#7b86b5', 0.78, 2.55, -0.65); add(G, new THREE.CylinderGeometry(0.39, 0.39, 0.09, 14), '#5a648f', 0.78, 2.33, -0.65);
  rod(G, '#5a648f', [1.75, 0, -0.8], [1.75, 2.75, -0.8], 0.06); rod(G, '#5a648f', [1.75, 2.72, -0.8], [0.78, 2.78, -0.65], 0.06);
  const pick = (p) => [p.x - 0.6, p.s + 0.2];                              // where the head must be for the hook to take the loop
  const rest = [-0.3, 2.0], p1 = pick(P[0]), p2 = pick(P[1]), p3 = pick(P[2]);
  const h1 = [-0.3, 1.78], h2 = [0.3, 1.22], h3 = [0.2, 1.72], high = [-0.15, 1.95];
  const keys = [[0, rest], [0.02, rest], [0.08, p1], [0.1, p1], [0.16, h1], [0.2, h1], [0.245, p1], [0.265, p1], [0.325, p2], [0.345, p2], [0.415, h2], [0.47, h2], [0.515, p2], [0.535, p2], [0.585, p3], [0.6, p3], [0.645, h3], [0.675, h3], [0.715, p3], [0.73, p3], [0.77, p2], [0.785, p2], [0.83, high], [0.87, rest], [1, rest]];
  const curve = (i) => keys.map(([t, q]) => [t, q[i]]), KX = curve(0), KY = curve(1);
  return { G, tick(u) {
    const hx = path(u, KX), hy = path(u, KY) + 0.008 * sin(u * TAU * 10);
    const up = S(0.8, 0.84, u) * (1 - S(0.87, 0.92, u));                    // head back to swallow
    H.position.set(hx, hy, 0); H.rotation.z = -0.05 + 0.75 * up; eyes.forEach((e) => { e.scale.y = blink(u, 0.04, 0.3, 0.55, 0.9) * (1 + 0.2 * bump(0.42, 0.5, u)); });
    const gape = bump(0.8, 0.86, u) * 0.6; upper.rotation.z = gape * 0.6; lower.rotation.z = -gape * 0.6;
    const q0 = V(-0.62, 1.32, 0), q3 = V(hx - 0.14 * cos(H.rotation.z), hy - 0.14 * sin(H.rotation.z), 0);
    const load = S(0.36, 0.43, u) * (1 - S(0.48, 0.53, u));                 // the heavy one straightens the neck out
    const c = new THREE.CubicBezierCurve3(q0, V(lerp(-0.2, -0.45, load), lerp(2.0, 1.5, load), 0), V(q3.x - lerp(0.55, 0.3, load), q3.y + lerp(0.3, 0.05, load), 0), q3);
    const lump = 1 - S(0.855, 0.945, u) * 0.93, gulp = S(0.835, 0.86, u) * (1 - S(0.94, 0.965, u));
    const turns = 9, n = turns * 14, pts = []; const fr = c.computeFrenetFrames(n, false);
    for (let i = 0; i <= n; i++) { const f = i / n, a = f * turns * TAU, r = 0.19 - 0.06 * S(0.75, 1, f) + 0.14 * gulp * Math.exp(-(((f - lump) / 0.09) ** 2)); pts.push(c.getPointAt(f).addScaledVector(fr.normals[i], cos(a) * r).addScaledVector(fr.binormals[i], sin(a) * r)); }
    for (const o of neck.children) o.geometry.dispose(); neck.clear(); add(neck, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 24, 0.033, 6), steel);
    const hk = at(hook, G, 0, -0.14, 0);
    const held = [S(0.09, 0.105, u) * (1 - S(0.25, 0.265, u)), S(0.335, 0.35, u) * (1 - S(0.515, 0.53, u)), S(0.59, 0.605, u) * (1 - S(0.715, 0.73, u))];
    const takeBig = S(0.775, 0.79, u);
    P.forEach((p, i) => { if (i === 1) return; p.position.set(p.x, 0, 0).lerp(V(hk.x, hk.y - p.s - 0.05, 0), held[i]); });
    // the winner: hooked, flipped up into the bill, then down inside the coil where it can be watched
    const fat = P[1], mouth = S(0.81, 0.85, u), down = S(0.855, 0.945, u);
    fat.position.set(fat.x, 0, 0).lerp(V(hk.x, hk.y - fat.s - 0.05, 0), max(held[1], takeBig));
    if (mouth > 0) { const inCoil = c.getPointAt(1 - down * 0.93); fat.position.lerp(V(inCoil.x, inCoil.y - fat.s * 0.25, 0), mouth); }
    show(fat, lerp(1, 0.64, mouth) * (1 - S(0.93, 0.96, u)));
    const dr = S(0.9, 0.98, u), land = bump(0.965, 1, u); next.position.set(P[1].x, lerp(2.3, 0, dr * dr), lerp(-0.65, 0, S(0.9, 0.955, u))); show(next, S(0.87, 0.91, u));
    next.scale.set(next.scale.x * (1 + 0.16 * land), next.scale.y * (1 - 0.18 * land), next.scale.z * (1 + 0.16 * land));
    // the reading: the needle swings to the weight and rings; the red bead stays at the most seen
    const swing = (a, b, w) => (S(a, a + 0.035, u) + 0.22 * bump(a + 0.025, a + 0.05, u) - 0.1 * bump(a + 0.05, a + 0.07, u)) * (1 - S(b, b + 0.03, u)) * w;
    const read = swing(0.1, 0.215, 0.27) + swing(0.355, 0.49, 0.9) + swing(0.605, 0.68, 0.34) + swing(0.79, 0.93, 0.9);
    needle.rotation.z = ang(read + 0.008 * sin(u * TAU * 20));
    const best = max(0.27 * S(0.1, 0.135, u), 0.9 * S(0.355, 0.39, u)) * (1 - S(0.94, 0.99, u)); mark.rotation.z = ang(best);
    B.scale.setScalar(1 + 0.1 * bump(0.92, 0.99, u) + 0.012 * sin(u * TAU * 7)); B.rotation.z = -0.07 * load;
    L2.rotation.z = 0.1 * sin(u * TAU * 3) + 0.15 * load; tail.rotation.z = 0.25 * load + 0.06 * sin(u * TAU * 4);
  } };
}
sketch('heron-kernel', heron, 1.72, 1.38, 0, 10);

// ---- mudskipper: out of the water onto the mud, blue plates off, orange plates on; puts them back, takes the blue ones home
function mudskipper() {
  const G = G3(), W = screen(G), skin = '#a7c957', dark = '#5f7f33', fin = '#ff8c42';
  const LEVEL = 0.52, BANK = 0.5, HOME = -0.66, SHORE = 0.42;
  // the mud bank
  const bs = new THREE.Shape(); bs.moveTo(-0.22, 0); bs.lineTo(-0.22, 0.34); bs.quadraticCurveTo(-0.16, BANK, 0.08, BANK); for (let i = 1; i <= 8; i++) bs.lineTo(0.08 + i * 0.2, BANK + (i % 2 ? 0.015 : -0.005)); bs.lineTo(1.72, 0.3); bs.lineTo(1.72, 0);
  const bg = new THREE.ExtrudeGeometry(bs, { depth: 1.3, bevelEnabled: false }); bg.translate(0, 0, -0.65); free(add(W, bg, '#8a6244'));
  for (const [x, y, r] of [[0.15, 0.2, 0.07], [0.62, 0.32, 0.05], [1.05, 0.14, 0.08], [1.45, 0.27, 0.05]]) free(ball(W, '#5f402c', r, x, y, 0.65, 1.3, 0.8, 0.3));
  // the pool, with a moving wavy top
  const pool = free(add(W, new THREE.BufferGeometry(), '#2f8fe0', 0, 0, 0)), foam = free(grp(W));
  const F = grp(W), B = grp(F);
  ball(B, skin, 0.25, 0.3, 0.05, 0, 1.15, 1, 1.05); ball(B, PALE, 0.19, 0.32, -0.05, 0, 1.2, 0.65, 1.05);
  ball(B, skin, 0.23, 0.04, 0, 0, 1.35, 0.95, 0.9); ball(B, skin, 0.18, -0.27, -0.03, 0, 1.45, 0.9, 0.85);
  for (const [x, y] of [[0.1, 0.1], [-0.14, 0.1], [-0.02, -0.02], [-0.34, 0.04]]) ball(B, '#3ec9d6', 0.045, x, y, 0.2);
  const eyes = [-1, 1].map((s) => { ball(B, skin, 0.14, 0.34, 0.29, s * 0.14); const e = grp(B, 0.38, 0.39, s * 0.16); ball(e, PALE, 0.135, 0, 0, 0); ball(e, INK, 0.07, 0.05, 0.02, s * 0.09); return e; });
  rod(B, INK, [0.58, -0.02, -0.12], [0.58, -0.02, 0.12], 0.017);
  const tail = grp(B, -0.47, -0.04, 0); rod(tail, skin, [0.05, 0, 0], [-0.28, 0, 0], 0.13, 0.06); const tip = grp(tail, -0.27, 0, 0); rod(tip, skin, [0, 0, 0], [-0.12, 0, 0], 0.065, 0.045); { const ts = new THREE.Shape(); ts.moveTo(0.02, 0.05); ts.quadraticCurveTo(-0.2, 0.2, -0.38, 0.06); ts.quadraticCurveTo(-0.24, -0.1, 0.02, -0.05); const tg = new THREE.ExtrudeGeometry(ts, { depth: 0.04, bevelEnabled: false }); tg.translate(-0.08, 0, -0.02); add(tip, tg, fin); }
  // the tall spiky back fin: what says mudskipper
  const sail = grp(B, -0.26, 0.1, 0), ss = new THREE.Shape(); ss.moveTo(0.04, 0); const SP = [[0.02, 0.44], [-0.13, 0.4], [-0.27, 0.32], [-0.4, 0.22]];
  SP.forEach(([x, y], i) => { ss.lineTo(x, y); ss.lineTo(x - 0.09, y * 0.55); }); ss.lineTo(-0.5, -0.04);
  const sg = new THREE.ExtrudeGeometry(ss, { depth: 0.04, bevelEnabled: false }); sg.translate(0, 0, -0.02); add(sail, sg, fin); for (const [x, y] of SP) rod(sail, '#c2461f', [x * 0.3 - 0.04, 0, 0.025], [x, y, 0.025], 0.014);
  // front fins it props itself on: a stout upper part and a broad ribbed fan spread on the mud (no feet, no toes)
  const fins = [-1, 1].map((s) => { const pad = grp(W), fs = new THREE.Shape(); fs.moveTo(-0.07, 0.2); fs.lineTo(0.08, 0.2); fs.quadraticCurveTo(0.3, 0.13, 0.34, 0); fs.lineTo(-0.2, 0); fs.quadraticCurveTo(-0.17, 0.12, -0.07, 0.2); const fg = new THREE.ExtrudeGeometry(fs, { depth: 0.04, bevelEnabled: false }); fg.translate(0, 0, -0.02); add(pad, fg, fin); for (const x of [-0.13, 0.03, 0.2]) rod(pad, '#c2461f', [0, 0.18, s * 0.025], [x, 0.02, s * 0.025], 0.014, 0.011); return { s, up: limb(W, dark, 0.085, 0.07), pad }; });
  const stack = (c, rim) => { const g = free(grp(W)); for (let i = 0; i < 3; i++) { const p = grp(g, 0, i * 0.1, 0); add(p, new THREE.CylinderGeometry(0.21, 0.16, 0.07, 20), c, 0, 0, 0); add(p, new THREE.CylinderGeometry(0.225, 0.225, 0.02, 20), rim, 0, 0.036, 0); } return g; };
  const blue = stack('#2f6fe0', '#a8d0ff'), orange = stack('#e8620f', '#ffc23d');
  const drops = [...Array(14)].map((_, i) => free(ball(W, i % 3 ? '#9fd8ff' : '#e6f6ff', 0.075, 0, 0, 0)));
  const rings = [0, 1].map(() => { const r = free(torus(W, '#e6f6ff', 0.3, 0.02, HOME, LEVEL, 0)); r.rotation.x = Math.PI / 2; return r; });
  return { G, tick(u) {
    // the water
    const wy = (x) => LEVEL + 0.04 * sin(x * 9 - u * TAU * 7) + 0.015 * sin(x * 17 + u * TAU * 5);
    const ws = new THREE.Shape(); ws.moveTo(-1.86, 0); const top = []; for (let i = 0; i <= 41; i++) { const x = -1.86 + i * 0.04; ws.lineTo(x, wy(x)); top.push([x, wy(x), 0.57]); } ws.lineTo(-0.22, 0);
    pool.geometry.dispose(); pool.geometry = new THREE.ExtrudeGeometry(ws, { depth: 1.12, bevelEnabled: false }); pool.geometry.translate(0, 0, -0.56); redraw(foam, '#cdeeff', top, 0.022);
    const x = path(u, [[0, HOME], [0.09, HOME], [0.2, SHORE], [0.48, SHORE], [0.54, SHORE + 0.2], [0.58, SHORE + 0.2], [0.63, SHORE], [0.84, SHORE], [0.95, HOME], [1, HOME]]);
    const leap = bump(0.09, 0.2, u) + bump(0.84, 0.95, u);
    const ashore = S(0.09, 0.2, u) * (1 - S(0.84, 0.95, u));
    const squash = bump(0.06, 0.1, u) + bump(0.19, 0.24, u) + bump(0.81, 0.85, u) + 0.7 * bump(0.93, 0.98, u);
    const y = lerp(LEVEL - 0.06 + 0.025 * sin(u * TAU * 7), BANK + 0.32, ashore) + 0.68 * leap - 0.05 * squash;
    F.position.set(x, y, 0); F.rotation.z = 0.45 * (bump(0.08, 0.15, u) - bump(0.15, 0.22, u)) - 0.3 * (bump(0.84, 0.9, u) - bump(0.9, 0.97, u)) + 0.14 * S(0.19, 0.24, u) * (1 - S(0.8, 0.84, u));
    B.scale.set(1 + 0.08 * squash, 1 - 0.1 * squash, 1);
    tail.rotation.y = 0.28 * sin(u * TAU * 11); tip.rotation.y = 0.35 * sin(u * TAU * 11 - 1.1);
    sail.scale.y = 1 + 0.06 * sin(u * TAU * 8) - 0.15 * squash;
    eyes.forEach((e) => { e.scale.y = blink(u, 0.04, 0.33, 0.6, 0.98); });
    const walk = S(0.48, 0.49, u) * (1 - S(0.53, 0.54, u)) + S(0.58, 0.59, u) * (1 - S(0.62, 0.63, u));
    fins.forEach((f) => {
      const root = at(B, W, 0.18, -0.08, f.s * 0.18);
      const land = V(x + 0.3 + 0.07 * f.s * sin(x * 40) * walk, BANK + 0.035 + 0.1 * max(0, f.s * cos(x * 40)) * walk, f.s * 0.42), swim = at(F, W, 0.22 - 0.06 * sin(u * TAU * 8), -0.22, f.s * 0.4);
      const planted = S(0.16, 0.2, u) * (1 - S(0.84, 0.88, u));
      const p = swim.lerp(land, planted), wrist = p.clone(); wrist.y += 0.17;
      f.up.set(root, wrist); f.pad.position.copy(p); f.pad.rotation.z = -0.5 * (1 - planted);
    });
    const back = at(B, W, -0.06, 0.27, 0);
    const move = (o, a, b, k, high) => { o.position.copy(a).lerp(b, k); o.position.y += high * sin(Math.PI * k); o.rotation.z = lerp(o === blue ? F.rotation.z : 0, 0, k) + 0.3 * sin(Math.PI * k); };
    const blueDown = V(-0.02, BANK + 0.04, 0.55), pile = V(1.45, BANK + 0.04, 0);
    move(blue, back, blueDown, S(0.25, 0.34, u) * (1 - S(0.74, 0.82, u)), 0.55);
    const on = S(0.36, 0.45, u) * (1 - S(0.64, 0.72, u));
    orange.position.copy(pile).lerp(back, on); orange.position.y += 0.65 * sin(Math.PI * on); orange.rotation.z = lerp(0, F.rotation.z, on) - 0.3 * sin(Math.PI * on);
    // splashes: out, and back in
    const sp = [[S(0.09, 0.2, u), -0.55], [S(0.91, 0.999, u), HOME]];
    drops.forEach((d, i) => { const [k, cx] = sp[i < 7 ? 0 : 1], a = (i % 7) / 6 * 2 - 1;
      d.position.set(cx + a * (0.2 + 0.55 * k), LEVEL + (0.75 - 0.3 * Math.abs(a)) * sin(Math.PI * min(1, k * 1.1)) - 0.05 * k, 0.35 + 0.25 * ((i % 3) / 2)); show(d, sin(Math.PI * k) * 1.4); });
    rings.forEach((r, i) => { const k = (u * 6 + i * 0.5) % 1; r.position.set(HOME, wy(HOME) + 0.02, 0); show(r, (0.6 + 1.4 * k) * S(0, 0.15, k) * (1 - S(0.75, 1, k)) * (1 - ashore)); r.scale.y *= 0.55; });
  } };
}
sketch('mudskipper-kernel-entry', mudskipper, 1.62, 0.85, 0, 10);

// ---- ring lizard: tail in its jaws, a wheel with four stubby legs; drops blue beads at one box for green ones, and back
// ---- ring lizard: its curled back is a belt of little cups that never stops: blue goes out over the top, green comes home underneath
function lizard() {
  const G = G3(), W = screen(G), tan = '#d9b36c', brown = '#8a5a3b', belly = '#f1dfb0', BLUE = '#57b8ff', GRN = '#63e06a';
  const Cy = 1.12, R = 0.6, TR = 0.93, BX = 1.42, BT = 0.42, N = 10;
  for (const s of [-1, 1]) { const g = grp(W, s * BX, 0, 0), c = s < 0 ? BLUE : GRN; bx(g, '#7b86b5', 0.46, BT, 0.5, 0, BT / 2, 0); bx(g, c, 0.54, 0.08, 0.58, 0, BT, 0); add(g, new THREE.CylinderGeometry(0.19, 0.19, 0.02, 16), INK, 0, BT + 0.045, 0); ball(g, c, 0.13, 0, 0.2, 0.26, 1, 1, 0.3); }
  const L = grp(W, 0, Cy, 0), body = grp(L);
  for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU, r = 0.165 - 0.06 * S(0.45, 1, i / 40); ball(body, i % 4 ? tan : brown, r, cos(a + 2.5) * R, sin(a + 2.5) * R, 0); }
  for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU, o = add(body, new THREE.ConeGeometry(0.06, 0.17, 4), brown, cos(a) * (R - 0.18), sin(a) * (R - 0.18), 0); o.rotation.z = a + Math.PI / 2; }
  // it stands on four splayed legs, clear of the belt in front and behind
  for (const [a, z] of [[-2.15, 1], [-0.99, 1], [-2.15, -1], [-0.99, -1]]) { const hip = [cos(a) * R, sin(a) * R, z * 0.12], knee = [cos(a) * R * 1.45, -0.6, z * 0.42], foot = [cos(a) * R * 1.3, -Cy + 0.07, z * 0.5];
    rod(L, '#b98d50', hip, knee, 0.085, 0.065); ball(L, '#b98d50', 0.072, ...knee); rod(L, '#b98d50', knee, foot, 0.062, 0.05); for (const d of [-0.11, 0, 0.11]) rod(L, belly, foot, [foot[0] + d, -Cy + 0.03, foot[2] + 0.1], 0.03, 0.015); }
  // the head, turned to the viewer, biting its own tail
  const H = grp(L, cos(2.5) * R, sin(2.5) * R, 0.24); H.scale.setScalar(1.3);
  ball(H, tan, 0.2, 0, 0.03, 0, 1.15, 1, 0.9);
  const jaw = (s) => { const g = grp(H, -0.1, -0.07 + s * 0.04, 0.02), c = add(g, new THREE.ConeGeometry(0.085, 0.28, 4), s > 0 ? tan : belly, -0.11, -0.07, -0.05); c.rotation.z = 2.15; return g; };
  jaw(1); jaw(-1);
  const eyes = [-1, 1].map((s) => { const e = grp(H, s * 0.1 - 0.01, 0.1, 0.16); ball(e, PALE, 0.085, 0, 0, 0); ball(e, INK, 0.048, 0, -0.01, 0.055); return e; });
  const cups = [...Array(N)].map(() => { const g = grp(W), link = limb(W, '#3a3550', 0.022); add(g, new THREE.CylinderGeometry(0.13, 0.09, 0.14, 14, 1, true), '#c9cfe6', 0, 0, 0); add(g, new THREE.CylinderGeometry(0.09, 0.09, 0.02, 14), '#8c93b8', 0, -0.07, 0); const lip = torus(g, '#8c93b8', 0.13, 0.018, 0, 0.07, 0); lip.rotation.x = Math.PI / 2; return { g, link }; });
  const balls = (c) => [...Array(N)].map(() => free(ball(W, c, 0.105, 0, 0, 0))), blue = balls(BLUE), green = balls(GRN);
  const track = torus(L, '#3a3550', R + 0.14, 0.022, 0, 0, -0.04);
  return { G, tick(u) {
    const turn = u * TAU;                                                 // one full turn of the belt a loop
    eyes.forEach((e) => { e.scale.y = blink(u, 0.22, 0.71); });
    H.position.z = 0.24 + 0.012 * sin(u * TAU * N); L.position.y = Cy; H.rotation.z = 0.06 * sin(u * TAU * 4);
    cups.forEach((c, i) => {
      // t = how far round, 0..1, from the far left going over the top to the right and home underneath
      const t = (i / N + u) % 1, a = Math.PI - t * TAU, p = V(cos(a) * TR, Cy + sin(a) * TR, 0.04);
      c.g.position.copy(p); c.link.set(V(cos(a) * (R + 0.14), Cy + sin(a) * (R + 0.14), -0.04), V(p.x, p.y - 0.02, p.z - 0.09));
      const hold = V(p.x, p.y + 0.075, p.z), hop = (from, to, k, h) => from.clone().lerp(to, k).add(V(0, h * sin(Math.PI * k), 0.12 * sin(Math.PI * k)));
      const inL = V(-BX, BT - 0.1, 0.04), inR = V(BX, BT - 0.1, 0.04);
      // blue: out of the left box into the cup, carried over the top, tipped into the right box
      const bIn = S(0.04, 0.14, t), bOut = S(0.38, 0.5, t), b = blue[i];
      b.position.copy(bOut > 0 ? hop(hold, inR, bOut, 0.35) : hop(inL, hold, bIn, 0.6)); show(b, S(0.03, 0.07, t) * (1 - S(0.47, 0.5, t)));
      const gIn = S(0.52, 0.62, t), gOut = S(0.88, 0.99, t), gr = green[i];
      gr.position.copy(gOut > 0 ? hop(hold, inL, gOut, 0.3) : hop(inR, hold, gIn, 0.25)); show(gr, S(0.51, 0.55, t) * (1 - S(0.96, 0.99, t)));
    });
    track.rotation.z = -turn;
  } };
}
sketch('ring-lizard-kernel-entry', lizard, 1.42, 1.07, 0, 9);

// ---- jack-in-the-box: a letter flies into it and it shuts tight; only when the visitor comes back out does it spring and hand it over
function jack() {
  const G = G3(), W = screen(G), mag = '#d64fb0', cyan = '#4fd0e0', gold = '#ffd23f', wall = '#6f7bb0';
  const HX = 0.2;
  for (const x of [-0.48, 0.48]) bx(W, wall, 0.14, 1.1, 0.14, HX + x, 0.55, -0.32); for (const x of [-0.52, 0.52]) bx(W, '#56608f', 0.08, 1.1, 0.9, HX + x, 0.55, -0.82);
  bx(W, '#56608f', 1.12, 1.1, 0.08, HX, 0.55, -1.27); bx(W, wall, 1.14, 0.22, 0.14, HX, 1.11, -0.32); bx(W, '#e0704f', 1.3, 0.14, 1.15, HX, 1.29, -0.77); bx(W, '#1a1e33', 1.0, 0.03, 0.95, HX, 0.015, -0.8);
  const door = grp(W, HX + 0.41, 0, -0.33); bx(door, '#c98d52', 0.82, 1.0, 0.07, -0.41, 0.5, 0); ball(door, gold, 0.06, -0.7, 0.48, 0.06);
  // the bush it comes from and goes back behind
  const bush = free(grp(W, 1.33, 0, 0.6)); for (const [x, y, r] of [[-0.14, 0.27, 0.3], [0.14, 0.3, 0.3], [0, 0.62, 0.36], [-0.08, 0.95, 0.28], [0.12, 0.98, 0.24], [0, 1.2, 0.2]]) ball(bush, '#2f8a5a', r, x, y, 0, 1, 1, 0.55); for (const [x, y] of [[-0.18, 0.5], [0.17, 0.72], [-0.04, 1.06]]) ball(bush, '#57b877', 0.07, x, y, 0.21);
  // the box
  const J = grp(W, -0.93, 0, 0.1), B = grp(J, 0, 0.19, 0);
  bx(B, mag, 0.66, 0.6, 0.6, 0, 0.3, 0); bx(B, cyan, 0.7, 0.09, 0.64, 0, 0.05, 0); bx(B, cyan, 0.7, 0.09, 0.64, 0, 0.56, 0); ball(B, gold, 0.11, 0, 0.3, 0.3, 1, 1, 0.3);
  const lid = grp(B, -0.33, 0.61, 0); bx(lid, cyan, 0.7, 0.1, 0.64, 0.35, 0.05, 0); ball(lid, gold, 0.08, 0.35, 0.11, 0, 1, 0.6, 1);
  for (const s of [-1, 1]) { ball(J, gold, 0.13, 0.03, 0.085, s * 0.2, 1.6, 0.65, 1); rod(J, gold, [0.0, 0.08, s * 0.2], [0, 0.22, s * 0.2], 0.06); }
  const coil = grp(B), head = grp(B); ball(head, PALE, 0.23, 0, 0, 0); const eyes = [];
  for (const s of [-1, 1]) { const e = grp(head, 0.16, 0.06, s * 0.11); ball(e, '#ffffff', 0.09, 0, 0, 0); ball(e, INK, 0.05, 0.08, 0, s * 0.01); eyes.push(e); ball(head, mag, 0.05, 0.17, -0.07, s * 0.15); } ball(head, '#e0453f', 0.065, 0.23, -0.04, 0);
  const hat = grp(head, 0, 0.18, 0); add(hat, new THREE.ConeGeometry(0.15, 0.32, 8), gold, 0, 0.15, 0); ball(hat, cyan, 0.065, 0, 0.32, 0);
  const note = free(grp(W)); bx(note, '#ffffff', 0.46, 0.32, 0.03, 0, 0, 0); for (const s of [-1, 1]) rod(note, '#8c93b8', [s * 0.22, 0.15, 0.025], [0, -0.01, 0.025], 0.012); ball(note, '#e0453f', 0.075, 0, -0.01, 0.025, 1, 1, 0.4);
  const arm = free(limb(W, PALE, 0.04));
  // the visitor
  const V0 = free(grp(W)), vb = grp(V0); ball(vb, '#63e06a', 0.22, 0, 0.3, 0, 1, 1.05, 1);
  const ve = [-1, 1].map((s) => { const e = grp(vb, 0.17, 0.36, s * 0.09); ball(e, PALE, 0.08, 0, 0, 0); ball(e, INK, 0.044, 0.064, 0, 0); return e; });
  rod(vb, '#3a9c48', [0, 0.5, 0], [0, 0.66, 0], 0.02); ball(vb, gold, 0.05, 0, 0.67, 0);
  const vf = [-1, 1].map((s) => ball(V0, '#3a9c48', 0.085, 0, 0.06, s * 0.11, 1.4, 0.7, 1));
  const hands = [-1, 1].map((s) => ({ s, up: limb(V0, '#3a9c48', 0.035), h: ball(V0, '#63e06a', 0.065, 0, 0, 0) }));
  const bang = free(grp(W)); rod(bang, gold, [0, 0.13, 0], [0, 0.42, 0], 0.05, 0.075); ball(bang, gold, 0.07, 0, 0, 0);
  const BUSH = [1.33, -0.05], MID = [HX + 0.1, 0.18], IN = [HX, -0.82], OUT = [HX, 0.78], BY = [0.72, 0.0];
  const route = [[0, BUSH], [0.17, BUSH], [0.27, MID], [0.33, IN], [0.5, IN], [0.6, OUT], [0.83, OUT], [0.88, BY], [0.95, BUSH], [1, BUSH]];
  const face = [[0, Math.PI], [0.17, Math.PI], [0.265, Math.PI], [0.285, Math.PI / 2], [0.42, Math.PI / 2], [0.47, -Math.PI / 2], [0.645, -Math.PI / 2], [0.68, -Math.PI * 0.8], [0.79, -Math.PI * 0.8], [0.82, -Math.PI / 2], [0.83, -Math.PI / 2], [0.86, 0], [0.97, 0], [1, Math.PI]];
  return { G, tick(u) {
    const x = path(u, route.map(([t, p]) => [t, p[0]])), z = path(u, route.map(([t, p]) => [t, p[1]]));
    const walk = S(0.17, 0.19, u) * (1 - S(0.31, 0.33, u)) + S(0.5, 0.52, u) * (1 - S(0.58, 0.6, u)) + S(0.83, 0.85, u) * (1 - S(0.93, 0.95, u));
    const startle = bump(0.645, 0.71, u);
    V0.position.set(x, 0.28 * startle, z); V0.rotation.y = path(u, face);
    const st = sin((x + z) * 15);
    vf.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(0.1 * s * st * walk, 0.06 + 0.08 * max(0, s * cos((x + z) * 15)) * walk, s * 0.11); });
    vb.position.y = 0.035 * Math.abs(st) * walk + 0.008 * sin(u * TAU * 9); vb.scale.set(1, 1 - 0.12 * bump(0.7, 0.76, u), 1);
    ve.forEach((e) => { e.scale.y = blink(u, 0.025, 0.615, 0.93) * (1 + 0.4 * S(0.645, 0.67, u) * (1 - S(0.74, 0.78, u))); });
    show(bang, S(0.645, 0.665, u) * (1 - S(0.73, 0.76, u))); bang.position.set(HX + 0.42, 0.85 + 0.28 * startle, 0.95);
    bush.rotation.z = 0.035 * sin(u * TAU * 5); bush.scale.y = 1 + 0.015 * sin(u * TAU * 9);
    door.rotation.y = -1.55 * (S(0.19, 0.24, u) * (1 - S(0.335, 0.38, u)) + S(0.46, 0.5, u) * (1 - S(0.615, 0.645, u)));
    // the spring: nothing at all shows until the visitor is out and standing
    const pop = path(u, [[0, 0], [0.63, 0], [0.668, 1.14], [0.7, 0.92], [0.73, 1.05], [0.755, 1], [0.81, 1], [0.86, 0], [1, 0]]), k = clamp(pop);
    head.visible = coil.visible = k > 0.01;
    const clunk = bump(0.135, 0.17, u), swell = bump(0.595, 0.645, u);
    B.scale.set(1 + 0.05 * clunk, 1 - 0.08 * clunk - 0.06 * swell, 1); J.rotation.z = 0.02 * sin(u * TAU * 60) * swell;
    const hx = 0.5 * pop, hy = 0.34 + 0.9 * pop;
    head.position.set(hx, hy, 0); head.scale.setScalar(0.45 + 0.55 * k); head.rotation.z = -0.25 * k; head.rotation.y = -0.5;
    eyes.forEach((e) => { e.scale.y = blink(u, 0.79); }); show(hat, k);
    lid.rotation.z = path(u, [[0, 0], [0.03, 0], [0.065, 1.9], [0.11, 1.9], [0.14, 0], [0.628, 0], [0.65, 2.35], [0.69, 2.05], [0.73, 2.2], [0.81, 2.2], [0.87, 0], [1, 0]]);
    const top = hy - 0.2, pts = []; for (let i = 0; i <= 40; i++) { const f = i / 40; pts.push([hx * f * f + 0.11 * cos(f * TAU * 4) * (1 - 0.9 * S(0.8, 1, f)), 0.3 + (top - 0.3) * f, 0.11 * sin(f * TAU * 4) * (1 - 0.9 * S(0.8, 1, f))]); } redraw(coil, '#c9cfe6', pts, 0.03);
    // the letter: flies in from behind the roof, is held out, is taken, is carried off
    const take = S(0.76, 0.8, u), holdV = V(x + 0.02, 0.92 + V0.position.y + vb.position.y, z + 0.02);
    const offer = V(HX - 0.22, 1.02, 0.82), inbox = at(B, W, 0, 0.3, 0);
    note.rotation.set(0, 0, 0); note.scale.setScalar(1);
    if (u < 0.3) {
      const f = S(0.025, 0.13, u), a = V(0.3, 1.0, -1.6), c = at(B, W, 0, 1.25, 0), d = at(B, W, 0, 0.3, 0);
      const hi = V(0.15, 1.75, -1.55), p = a.clone().lerp(hi, min(1, f * 3.3)); if (f > 0.3) p.copy(hi).lerp(V(-0.2, 2.05, -0.2), min(1, (f - 0.3) * 5)); if (f > 0.5) p.copy(V(-0.2, 2.05, -0.2)).lerp(c, min(1, (f - 0.5) * 3.3)); if (f > 0.8) p.copy(c).lerp(d, (f - 0.8) * 5);
      note.position.copy(p); note.rotation.z = 0.5 * sin(f * TAU) ; note.visible = u > 0.02 && u < 0.14;
    } else {
      note.visible = u > 0.63 && u < 0.985;
      const out = S(0.635, 0.668, u), p = inbox.clone().lerp(offer, out);
      note.position.copy(p).lerp(holdV, take); note.rotation.z = (1 - take) * 0.1 * sin(u * TAU * 14) * out; note.scale.setScalar(lerp(0.6, 1.1, out) - 0.1 * take);
    }
    arm.visible = k > 0.3 && take < 0.6; arm.set(at(head, W, 0.08, -0.14, 0.12), note.position);
    const reach = S(0.745, 0.775, u) * (1 - S(0.96, 0.99, u));
    hands.forEach((h) => { const sh = V(0, 0.3 + vb.position.y, h.s * 0.19), rest = V(0.03, 0.2 + vb.position.y, h.s * 0.27);
      const grip = at(W, V0, note.position.x, note.position.y - 0.04, note.position.z); grip.z += h.s * 0.21;
      const p = rest.lerp(take > 0 ? grip : V(0.34, 0.72, h.s * 0.2), reach); h.h.position.copy(p); h.up.set(sh, p); });
  } };
}
sketch('signal-jack-kernel-entry', jack, 1.58, 0.95, 0, 10);

// ---- beaver: the plan is carved on a board; a wave knocks the stack down; it reads the board and puts every log back
function beaver() {
  const G = G3(), S0 = screen(G, -0.15), fur = '#c2723a', dk = '#7d4424', face = '#f0c892', bark = '#8a5c36', cut = '#e8c085';
  const BX = -1.38;
  for (const s of [-1, 1]) rod(S0, bark, [BX + s * 0.27, 0, -0.22], [BX + s * 0.27, 0.5, -0.22], 0.05);
  bx(S0, '#efe0b4', 0.78, 0.74, 0.09, BX, 0.74, -0.22);
  const SL = [[-0.2, 0.19], [0.2, 0.19], [0, 0.535]];           // where the three logs belong, as drawn and as stacked
  const marks = SL.map(([x, y]) => { const c = grp(S0, BX + x * 0.86, 0.45 + y * 0.82, -0.165); torus(c, '#4d2a18', 0.14, 0.033, 0, 0, 0); ball(c, '#4d2a18', 0.045, 0, 0, 0, 1, 1, 0.4); return c; });
  const logs = SL.map(() => { const g = free(grp(S0)); add(g, new THREE.CylinderGeometry(0.19, 0.19, 0.56, 16), bark, 0, 0, 0).rotation.x = Math.PI / 2; for (const s of [-1, 1]) { add(g, new THREE.CylinderGeometry(0.15, 0.15, 0.02, 16), cut, 0, 0, s * 0.285).rotation.x = Math.PI / 2; torus(g, bark, 0.075, 0.018, 0, 0, s * 0.3); } return g; });
  const PX = 0.88, slot = SL.map(([x, y]) => V(PX + x, y, 0));
  const lie = [V(0.45, 0.19, 1.32), V(1.38, 0.19, 0.78), V(1.02, 0.19, -0.66)], yaw = [1.25, 1.0, 1.45];
  add(S0, new THREE.CylinderGeometry(0.34, 0.34, 0.05, 24), '#2f7fd0', 1.78, 0.025, -0.2);
  const wave = free(grp(S0)); const wb = grp(wave); ball(wb, '#3f9fe0', 0.4, 0, 0.35, 0, 0.85, 1.3, 1); for (const [x, y, r] of [[-0.12, 0.8, 0.27], [-0.36, 0.88, 0.2], [-0.54, 0.76, 0.14]]) ball(wb, '#3f9fe0', r, x, y, 0); for (const [x, y, r] of [[-0.62, 0.66, 0.1], [-0.44, 1.02, 0.09], [-0.18, 1.06, 0.1], [0.08, 0.98, 0.07]]) ball(wb, '#eaf6ff', r, x, y, 0.08);
  const W = grp(S0), B = grp(W, 0, 0.45, 0);
  ball(B, fur, 0.35, -0.05, 0, 0, 1.15, 1.05, 0.95); ball(B, face, 0.23, 0.1, -0.1, 0, 1.1, 0.95, 1.05);
  const H = grp(B, 0.3, 0.33, 0); ball(H, fur, 0.26, 0, 0, 0, 1.05, 0.95, 1.05); ball(H, face, 0.16, 0.17, -0.08, 0, 1, 0.85, 1.2); ball(H, INK, 0.062, 0.33, -0.03, 0); const eyes = [];
  for (const s of [-1, 1]) { ball(H, dk, 0.06, -0.08, 0.24, s * 0.18); const e = grp(H, 0.18, 0.09, s * 0.16); ball(e, PALE, 0.085, 0, 0, 0); ball(e, INK, 0.052, 0.06, 0, s * 0.045); eyes.push(e); bx(H, '#ffd23f', 0.05, 0.15, 0.085, 0.28, -0.2, s * 0.048); }
  const tail = grp(B, -0.36, -0.2, 0); ball(tail, '#6e605c', 0.28, -0.3, 0, 0, 1.35, 0.22, 0.9); for (let i = 0; i < 4; i++) bx(tail, '#4d2a18', 0.035, 0.03, 0.38, -0.5 + i * 0.13, 0.052, 0);
  const arms = [-1, 1].map((s) => ({ s, up: limb(W, dk, 0.075), paw: ball(W, dk, 0.1, 0, 0, 0, 1.2, 0.85, 1) }));
  const feet = [-1, 1].map((s) => ({ s, f: ball(W, dk, 0.14, 0, 0, 0, 1.7, 0.55, 1), leg: limb(W, dk, 0.09) }));
  const HOME = -0.22;
  const TRIP = [0.72, 0.63, 0.81];                                    // when the trip for each log starts
  return { G, tick(u) {
    // where the beaver stands
    const keys = [[0, HOME, 0], [0.22, HOME, 0], [0.3, -0.5, 0], [0.4, -0.5, 0], [0.45, -0.52, 0.1], [0.58, -0.52, 0.1],
      [0.63, lie[1].x - 0.5, lie[1].z], [0.66, lie[1].x - 0.5, lie[1].z], [0.71, slot[1].x - 0.52, 0],
      [0.73, lie[0].x - 0.5, lie[0].z], [0.75, lie[0].x - 0.5, lie[0].z], [0.8, slot[0].x - 0.52, 0],
      [0.82, lie[2].x - 0.55, lie[2].z], [0.84, lie[2].x - 0.55, lie[2].z], [0.89, 0.06, 0], [0.94, HOME, 0], [1, HOME, 0]];
    const x = path(u, keys.map((k) => [k[0], k[1]])), z = path(u, keys.map((k) => [k[0], k[2]]));
    const walk = S(0.57, 0.6, u) * (1 - S(0.92, 0.95, u));
    const around = S(0.37, 0.43, u) * (1 - S(0.56, 0.62, u));
    W.position.set(x, 0.3 * bump(0.22, 0.3, u), z); W.rotation.y = -Math.PI * around;
    const stride = u * TAU * 34;
    const dazed = bump(0.27, 0.4, u), hit = bump(0.22, 0.32, u), cheer = bump(0.91, 0.99, u);
    B.position.y = 0.45 + 0.02 * walk * Math.abs(sin(stride)) + 0.008 * sin(u * TAU * 9); B.rotation.z = 0.35 * hit; B.rotation.x = 0.05 * walk * sin(stride);
    H.rotation.z = 0.2 * bump(0.11, 0.2, u) - 0.12 * around + 0.15 * cheer; H.rotation.y = 0.45 * sin(u * TAU * 22) * dazed - 0.5 * bump(0.11, 0.2, u);
    eyes.forEach((e) => { e.scale.y = blink(u, 0.04, 0.34, 0.6, 0.91) * (1 + 0.3 * bump(0.13, 0.23, u)); });
    feet.forEach((o) => { const lift = max(0, o.s * sin(stride)) * walk, p = V(0.02 + 0.1 * o.s * cos(stride) * walk, 0.075 + 0.09 * lift, o.s * 0.24); o.f.position.copy(p); o.leg.set(at(B, W, -0.02, -0.22, o.s * 0.2), p); });
    // the logs
    const held = [0, 0, 0];
    logs.forEach((g, i) => {
      const a = S(0.215 + i * 0.008, 0.31 + i * 0.008, u), t = TRIP[i];
      const back = S(t + 0.025, t + 0.085, u);
      held[i] = S(t - 0.01, t + 0.02, u) * (1 - S(t + 0.085, t + 0.105, u));
      g.position.copy(slot[i]).lerp(lie[i], a * (1 - back)); g.position.y += 0.55 * sin(Math.PI * a) * (1 - S(0.4, 0.5, u)) + (i === 2 ? 0.25 : 0.35) * sin(Math.PI * back);
      g.rotation.y = yaw[i] * a * (1 - back);
    });
    // paws: at rest, patting the board, or on the log being carried
    const tap = (i) => bump(0.44 + i * 0.04, 0.49 + i * 0.04, u);
    marks.forEach((c, i) => c.scale.setScalar(1 + 0.45 * tap(i) + 0.45 * bump(TRIP[i] + 0.07, TRIP[i] + 0.13, u)));
    for (const o of arms) {
      const sh = at(B, W, 0.14, -0.02, o.s * 0.25);
      const p = at(B, W, 0.36, -0.2, o.s * 0.24);
      if (o.s === -1) marks.forEach((c, i) => { if (tap(i) > 0) p.lerp(at(S0, W, c.position.x + 0.02, c.position.y, -0.08), tap(i)); });
      logs.forEach((g, i) => { if (held[i] > 0) p.lerp(at(S0, W, g.position.x - 0.12, g.position.y - 0.02, g.position.z + o.s * 0.24 * cos(g.rotation.y)), held[i]); });
      if (cheer > 0) p.lerp(at(B, W, 0.2, 0.45, o.s * 0.42), cheer);
      o.paw.position.copy(p); o.up.set(sh, p);
    }
    tail.rotation.z = 0.08 * sin(u * TAU * 6) - 0.9 * bump(0.92, 0.955, u) + 0.35 * bump(0.95, 0.985, u);
    // the wave: swells out of the pool, rears up, breaks over the stack and drains back
    const rise = S(0.09, 0.19, u) * (1 - S(0.25, 0.36, u)), crash = S(0.19, 0.25, u), drain = S(0.27, 0.37, u);
    wave.position.set(lerp(1.78, 1.05, crash * (1 - drain)), 0, -0.2 * (1 - crash * (1 - drain)));
    wave.scale.set(max(1e-3, rise) * (1 + 0.5 * crash), max(1e-3, rise) * (1.25 - 0.85 * crash), max(1e-3, rise));
    wb.rotation.z = 0.35 * crash; wave.visible = rise > 0.02;
  } };
}
sketch('beaver-kernel-vfs', beaver, 1.72, 0.68, 0, 10);

// ---- pufferfish: the same yellow face; spiny ball held by name tags, or a pleated bellows on puppet strings
const YEL = '#ffd84a', ORG = '#f08a2c';
function pufferFace(p) {
  const F = grp(p), eyes = [];
  for (const s of [-1, 1]) { const e = grp(F, 0, 0.1, s * 0.17); ball(e, '#ffffff', 0.14, 0, 0, 0); ball(e, INK, 0.075, 0.11, 0, s * 0.02); eyes.push(e); }
  const lips = torus(F, ORG, 0.08, 0.045, 0.08, -0.13, 0); lips.rotation.y = Math.PI / 2; F.lips = lips; F.eyes = (k) => eyes.forEach((e) => { e.scale.y = k; }); return F;
}
function puffer() {
  const G = G3(), W = screen(G), P = grp(W), body = grp(P), R = 0.58;
  // a paper balloon: ten puffed gores in two yellows, a paper collar top and bottom
  for (let i = 0; i < 10; i++) { const g = new THREE.SphereGeometry(R, 8, 16, (i / 10) * TAU, TAU / 10), q = g.attributes.position;
    for (let k = 0; k < q.count; k++) { const a = Math.atan2(q.getZ(k), -q.getX(k)), f = ((a / TAU) * 10 + 20 - i) % 10, s = 1 + 0.09 * sin(Math.PI * clamp(f)); q.setX(k, q.getX(k) * s); q.setZ(k, q.getZ(k) * s); }
    g.computeVertexNormals(); add(body, g, i % 2 ? YEL : '#f5b52c'); }
  for (const s of [-1, 1]) add(body, new THREE.CylinderGeometry(0.15, 0.15, 0.09, 16), ORG, 0, s * (R - 0.005), 0);
  const F = pufferFace(P); F.rotation.y = -1.0;
  const fins = [-1, 1].map((s) => { const g = grp(P, -0.05, -0.05, s * 0.6); ball(g, ORG, 0.19, -0.12, 0, s * 0.03, 1, 0.7, 0.16); return g; });
  const tail = grp(P, -0.6, 0, 0); ball(tail, ORG, 0.23, -0.14, 0, 0, 0.9, 1, 0.13);
  const red = '#e8503f', deep = '#a92f2a', HUE = ['#57b8ff', '#63e06a', '#ff6fb0'];
  const ribbon = (p, c) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(17 * 2 * 3), 3)); const idx = []; for (let i = 0; i < 16; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(idx); const o = free(add(p, g, c));
    o.lay = (a, b, c2, d, w) => { const cv = new THREE.CubicBezierCurve3(a, b, c2, d), q = g.attributes.position; for (let i = 0; i <= 16; i++) { const pt = cv.getPoint(i / 16); q.setXYZ(i * 2, pt.x - w, pt.y, pt.z); q.setXYZ(i * 2 + 1, pt.x + w, pt.y, pt.z); } q.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); o.visible = w > 0.004; };
    return o; };
  const crabs = [-1.25, 0, 1.25].map((x, i) => {
    const g = grp(W, x, 0, 0.3), b = grp(g);
    ball(b, red, 0.24, 0, 0.2, 0, 1.35, 0.75, 1);
    const eyes = [-1, 1].map((s) => { rod(b, red, [s * 0.11, 0.3, 0.08], [s * 0.13, 0.47, 0.1], 0.028); const e = grp(b, s * 0.13, 0.5, 0.1); ball(e, PALE, 0.075, 0, 0, 0); ball(e, INK, 0.042, 0, 0, 0.06); return e; });
    for (const s of [-1, 1]) for (const k of [0, 1, 2]) { rod(g, deep, [s * 0.2, 0.18, -0.08 + k * 0.1], [s * (0.43 + k * 0.02), 0.2, -0.12 + k * 0.14], 0.032); rod(g, deep, [s * (0.43 + k * 0.02), 0.2, -0.12 + k * 0.14], [s * (0.48 + k * 0.02), 0.02, -0.12 + k * 0.14], 0.03, 0.012); }
    // the free claw is a big pair of pincers that does the cutting
    const dir = i === 2 ? -1 : 1, arm = limb(b, red, 0.065), claw = grp(b), jaws = [-1, 1].map((s) => { const j = grp(claw); add(j, new THREE.ConeGeometry(0.095, 0.42, 6), red, s * 0.04, 0.21, 0); return j; }); ball(claw, red, 0.11, 0, 0, 0);
    const hold = grp(b); rod(hold, red, [-dir * 0.22, 0.2, 0.12], [-dir * 0.06, 0.34, 0.26], 0.045); ball(hold, red, 0.085, -dir * 0.04, 0.36, 0.28);
    // its luggage tag
    const tag = free(grp(W)); bx(tag, HUE[i], 0.34, 0.24, 0.05, 0, -0.06, 0); const tip = bx(tag, HUE[i], 0.17, 0.17, 0.05, 0, 0.06, 0); tip.rotation.z = Math.PI / 4; ball(tag, INK, 0.035, 0, 0.09, 0.03); for (const y of [-0.06, -0.13]) bx(tag, PALE, 0.22, 0.03, 0.02, 0, y, 0.03);
    const lower = ribbon(W, HUE[i]), upper = ribbon(W, HUE[i]), root = free(ball(P, HUE[i], 0.11, 0, 0, 0, 1, 0.6, 1));
    const puff = [0, 1, 2].map(() => free(ball(W, '#ffffff', 0.1, 0, 0, 0)));
    return { b, x, dir, eyes, arm, claw, jaws, tag, lower, upper, root, puff };
  });
  return { G, tick(u) {
    const cut = [0.2, 0.52, 0.37];                                          // left, right, and last the middle one
    const order = [0.2, 0.37, 0.52];
    const a1 = S(0.205, 0.26, u), a2 = S(0.375, 0.43, u), flat = S(0.525, 0.6, u);
    const born = S(0.9, 0.98, u), old = u < 0.88;
    const size = old ? 1 - 0.17 * a1 - 0.17 * a2 : 1;
    const away = old ? S(0.6, 0.86, u) : 0;
    const shake = order.reduce((s, c) => s + bump(c, c + 0.08, u) * sin((u - c) * TAU * 30), 0);
    const px = 0.85 * away * away + 0.04 * sin(u * TAU * 3) * away + 0.05 * shake, py = 1.6 + 0.05 * sin(u * TAU * 5) + 0.75 * S(0.6, 0.84, u) * (old ? 1 : 0);
    P.position.set(px, py, 0);
    const k = old ? size * (1 - 0.5 * S(0.7, 0.86, u)) * (1 - S(0.83, 0.875, u)) : born, f = old ? flat : 0;
    P.scale.set(max(1e-3, k * (1 + 0.2 * f)), max(1e-3, k * (1 - 0.8 * f)), max(1e-3, k)); P.rotation.z = 0.06 * sin(u * TAU * 4) + f * (0.35 * sin(u * TAU * 9) - 0.2);
    F.position.set(0.31, 0.02, 0.49); F.eyes(blink(u, 0.08, 0.31, 0.72) * (1 + 0.35 * bump(0.53, 0.66, u)) * (1 - 0.6 * f));
    fins.forEach((o, i) => { o.rotation.y = (i ? -1 : 1) * 0.5 * sin(u * TAU * 18); }); tail.rotation.y = 0.55 * sin(u * TAU * 14);
    crabs.forEach((c, i) => {
      const at_ = cut[i], regrow = old ? 1 : S(0.91, 0.995, u);
      const reach = S(at_ - 0.07, at_ - 0.025, u) * (1 - S(at_ + 0.025, at_ + 0.08, u));
      const snip = S(at_ - 0.012, at_ + 0.004, u), done = old && u > at_;
      c.b.position.y = 0.012 * sin(u * TAU * 11 + i * 2) + 0.09 * bump(at_ + 0.02, at_ + 0.1, u);
      c.eyes.forEach((e) => { e.scale.y = blink(u, 0.13 + i * 0.27, 0.75 + i * 0.07); });
      const grip = V(c.x * 0 - c.dir * 0.04, 0.36, 0.3), end = V(c.x - c.dir * 0.04, 0.2 + c.b.position.y, 0.6);
      const root = V((i - 1) * 0.28, -R * 0.86, 0.3); c.root.position.copy(root); show(c.root, regrow);
      const rootW = at(P, W, root.x, root.y, root.z);
      const cutAt = rootW.clone().lerp(end, 0.55); cutAt.z += 0.06;
      // pincers come up beside the ribbon, open, and shut on it
      const tipHome = V(c.dir * 0.42, 0.44, 0.22), tipCut = V(cutAt.x - c.x - c.dir * 0.02, cutAt.y - c.b.position.y - 0.21, cutAt.z - 0.3);
      const pos = tipHome.lerp(tipCut, reach); c.claw.position.copy(pos); c.arm.set(V(c.dir * 0.25, 0.24, 0.05), pos);
      const open = 0.25 + 0.6 * reach * (1 - snip) - 0.2 * snip * reach; c.jaws.forEach((j, n) => { j.rotation.z = (n ? -1 : 1) * open; });
      c.tag.position.set(end.x, end.y - 0.05, end.z + 0.04); c.tag.scale.setScalar(0.85); c.tag.rotation.z = (i - 1) * 0.12 + 0.3 * bump(at_, at_ + 0.14, u) * sin(u * TAU * 25);
      if (!done) {
        const tipW = rootW.clone().lerp(end, regrow);
        c.lower.lay(rootW, rootW.clone().lerp(tipW, 0.33).add(V((i - 1) * 0.08, 0, 0.1)), rootW.clone().lerp(tipW, 0.66).add(V(0, 0, 0.1)), tipW, 0.075 * S(0, 0.1, regrow)); c.upper.lay(rootW, rootW, rootW, rootW, 0);
      } else {
        const fall = S(at_, at_ + 0.07, u);
        const stump = cutAt.clone().lerp(V(end.x + (i - 1) * 0.05, 0.5, end.z + 0.04), fall);
        c.lower.lay(stump, stump.clone().lerp(end, 0.33).add(V(0.12 * fall * c.dir, 0.06, 0)), stump.clone().lerp(end, 0.66), end, 0.075);
        const hang = V(rootW.x + (i - 1) * 0.1 + 0.08 * sin(u * TAU * 8 + i), rootW.y - 0.34 * k, rootW.z + 0.05);
        const free_ = cutAt.clone().lerp(hang, fall);
        c.upper.lay(rootW, rootW.clone().lerp(free_, 0.4).add(V(0, 0, 0.08)), rootW.clone().lerp(free_, 0.7), free_, 0.075 * min(1, k * 2.5));
      }
      c.tag.visible = true;
      // a puff of air out of the skin where the name was
      c.puff.forEach((p, n) => { const q = old ? S(at_ + n * 0.008, at_ + 0.085 + n * 0.008, u) : 0, o = at(P, W, root.x, root.y + 0.1, root.z + 0.25); p.position.set(o.x + (i - 1) * 0.55 * q + (n - 1) * 0.16 * q, o.y - 0.05 - 0.2 * q + (n - 1) * 0.1 * q, o.z + 0.2 * q); show(p, sin(Math.PI * q) * (1.15 - n * 0.2)); });
    });
  } };
}
sketch('puffer-kernel-vfs', puffer, 1.65, 1.28, 0, 10);

function bellows() {
  const G = G3();
  rod(G, '#a8794a', [-0.9, 2.1, 0], [0.9, 2.1, 0], 0.06); rod(G, '#a8794a', [0, 2.1, -0.45], [0, 2.1, 0.45], 0.05);
  const lines = [0, 1, 2, 3].map(() => limb(G, PALE, 0.012)), P = grp(G);
  const discs = [...Array(7)].map((_, i) => { const g = grp(P); ball(g, i % 2 ? '#e3ac28' : YEL, 0.3, 0, 0, 0, 0.55, 1, 1); if (!(i % 2)) for (const a of [-0.55, 0.35, 0.95]) ball(g, '#8a5a2a', 0.04, 0, 0.295 * cos(a), 0.295 * sin(a), 1.6, 0.7, 0.7); if (i === 2 || i === 4) ball(g, '#8c93b8', 0.035, 0, 0.3, 0); ball(g, PALE, 0.27, 0, -0.06, 0.01, 0.6, 0.9, 1.01); return g; });
  const snout = ball(P, YEL, 0.2, 0, 0, 0), F = pufferFace(P), tail = grp(P); ball(tail, ORG, 0.19, -0.13, 0, 0, 0.9, 1, 0.15); 
  const fins = [-1, 1].map((s) => { const g = grp(P); ball(g, ORG, 0.14, -0.08, 0, s * 0.05, 1, 0.7, 0.18); return g; });
  F.lips.visible = false;
  const beak = grp(F, 0.08, -0.14, 0), mouth = ball(beak, INK, 0.125, 0, 0, 0), bills = [1, -1].map((s) => { const j = grp(beak), c = add(j, new THREE.ConeGeometry(0.115, 0.27, 10), '#f7c84a', 0.14, s * 0.055, 0); c.rotation.z = -Math.PI / 2; c.scale.x = 0.6; return j; });
  const air = [0, 1, 2].map(() => free(grp(P))); air.forEach((a) => { ball(a, '#bfe8ff', 0.11, 0, 0, 0); ball(a, '#ffffff', 0.04, 0.02, 0.05, 0.08); });
  return { G, tick(u) {
    const swell = path(u, [[0, 0], [0.18, 0], [0.22, -0.04], [0.31, 0.32], [0.37, 0.25], [0.48, 0.66], [0.54, 0.58], [0.66, 1.04], [0.71, 0.97], [0.75, 1], [0.82, 1], [0.93, -0.03], [1, 0]]);
    const x = path(u, [[0, -0.75], [0.22, 0.3], [0.45, 0.2], [0.68, 0], [0.82, 0], [1, -0.75]]);
    const y = 1.0 + 0.11 * sin(u * TAU * 4) + 0.15 * max(0, swell) * sin(u * TAU * 7);
    P.position.set(x, y, 0); P.rotation.z = 0.09 * sin(u * TAU * 4 + 1);
    const len = lerp(0.7, 1.2, swell), rad = lerp(0.62, 2.0, swell);
    discs.forEach((d, i) => { const f = i / 6, r = Math.sqrt(max(0.15, 1 - (2 * f - 1) ** 2 * 0.75)) * rad * (i % 2 ? 0.86 : 1); d.position.x = (f - 0.5) * len; d.scale.set(1, r, r); });
    const front = len / 2, sc = lerp(0.85, 1.15, swell);
    snout.position.set(front - 0.06, 0, 0); snout.scale.setScalar(sc);
    F.position.set(front + 0.04, 0, 0); F.scale.setScalar(sc); const GULP = [0.215, 0.405, 0.575];
    const gape = max(...GULP.map((t) => bump(t - 0.075, t + 0.035, u)), 0.7 * bump(0.8, 0.96, u));
    bills.forEach((j, i) => { j.rotation.z = (i ? -1 : 1) * 0.95 * gape; }); show(mouth, 0.2 + 1.0 * gape);
    air.forEach((a, i) => { const q = S(GULP[i] - 0.11, GULP[i] + 0.012, u); a.position.set(front + 0.2 + 0.85 * (1 - q), -0.15 - 0.2 * sin(Math.PI * q), 0.16); show(a, S(GULP[i] - 0.11, GULP[i] - 0.065, u) * (1 - S(GULP[i] - 0.01, GULP[i] + 0.02, u)) * 1.15); });
    F.eyes(blink(u, 0.12, 0.77));
    tail.position.set(-front - 0.02, 0, 0); tail.rotation.y = 0.55 * sin(u * TAU * 12) * (1 - 0.7 * clamp(swell));
    fins.forEach((f, i) => { f.position.set(0, -0.05, (i ? 1 : -1) * (0.3 * rad * 0.86 + 0.01)); f.rotation.y = (i ? -1 : 1) * 0.55 * sin(u * TAU * 14); });
    const top = (i) => at(discs[i], G, 0, 0.31, 0), flank = (i, s) => at(discs[i], G, 0, 0.28, s * 0.12);
    [[V(-0.85, 2.1, 0), top(2)], [V(0.85, 2.1, 0), top(4)], [V(0, 2.1, -0.43), flank(2, -1)], [V(0, 2.1, 0.43), flank(4, 1)]].forEach(([a, b], i) => lines[i].set(a, b));
  } };
}
sketch('puffer-vmm', bellows, 1.35, 1.15, 0, 9);

// ---- raccoon: washes each used page blank before it is handed on
function raccoon() {
  const G = G3(), grey = '#9aa3b8', dk = '#2c2a3d', light = '#e9ebf2', wood = '#b06f45';
  const B = grp(G, -0.55, 0.45, 0); ball(B, grey, 0.38, 0, 0, 0, 1.05, 1.05, 1); ball(B, light, 0.25, 0.16, -0.05, 0, 0.95, 1.05, 1.1);
  const U = grp(B, 0.12, 0.2, 0), H = grp(U, 0.16, 0.26, 0.06);
  ball(U, grey, 0.22, 0.05, 0.08, 0);
  ball(H, grey, 0.27, 0, 0, 0, 1, 0.95, 1.12); ball(H, light, 0.14, 0.2, -0.09, 0, 1.1, 0.85, 1.25); ball(H, INK, 0.055, 0.36, -0.07, 0);
  const eyes = [-1, 1].map((s) => {
    ball(H, dk, 0.13, 0.17, 0.04, s * 0.15, 0.85, 0.85, 1.15); const e = grp(H, 0.26, 0.05, s * 0.14); ball(e, '#ffffff', 0.07, 0, 0, 0); ball(e, INK, 0.043, 0.055, 0, s * 0.008);
    ball(H, light, 0.06, 0.17, 0.18, s * 0.14, 0.8, 0.5, 1.3); ball(H, dk, 0.1, -0.02, 0.26, s * 0.2, 0.6, 1, 0.9); ball(H, light, 0.05, 0.035, 0.25, s * 0.2, 0.6, 1, 1); return e; });
  for (const s of [-1, 1]) { ball(G, dk, 0.13, -0.31, 0.07, s * 0.3, 1.7, 0.55, 1); rod(G, grey, [-0.58, 0.28, s * 0.22], [-0.38, 0.09, s * 0.3], 0.12, 0.08); }
  const arms = [-1, 1].map((s) => ({ s, up: limb(G, grey, 0.1, 0.065), hand: ball(G, dk, 0.085, 0, 0, 0) }));
  // the slanted desk the page is wiped on
  const TILT = 0.5, DP = V(0.55, 0.42, 0.14), desk = grp(G, DP.x, DP.y, DP.z); desk.rotation.x = TILT; bx(desk, wood, 1.02, 0.07, 0.72, 0, -0.035, 0);
  for (const x of [-0.42, 0.42]) rod(G, '#8c93b8', [DP.x + x, 0, DP.z], [DP.x + x, DP.y - 0.05, DP.z], 0.05);
  const onDesk = (x, y, z) => V(DP.x + x, DP.y + y * cos(TILT) - z * sin(TILT), DP.z + y * sin(TILT) + z * cos(TILT));
  const clean = new THREE.Color('#ffffff'), used = new THREE.Color('#e3cf98');
  const page = () => { const g = grp(G); g.userData.detached = true; const sheet = bx(g, '#e3cf98', 0.88, 0.03, 0.58, 0, 0, 0); sheet.material = sheet.material.clone();
    g.marks = []; for (let col = 0; col < 6; col++) for (let row = 0; row < 3; row++) { const o = bx(g, '#5b2f86', 0.1, 0.035, 0.055, -0.33 + col * 0.132, 0.006, -0.17 + row * 0.17 + 0.035 * ((col + row) % 2)); o.rotation.y = ((col * 5 + row * 3) % 4) * 0.4 - 0.6; g.marks.push({ o, col }); }
    g.paint = (k) => { sheet.material.color.copy(used).lerp(clean, k); g.marks.forEach((q) => show(q.o, 1 - clamp(k * 1.5 - q.col * 0.1))); }; return g; };
  const A = page(), N = page(), E = page();
  const dirty = V(1.42, 0.13, -0.5), done = V(0.45, 0.07, 0.95);
  for (const [p, c] of [[dirty, '#bda570'], [done, '#dfe4ee']]) bx(G, c, 0.9, p.y - 0.02, 0.6, p.x, (p.y - 0.02) / 2, p.z);
  // the tail: ringed, and it ends in a long felt board eraser on a swivel
  const T = grp(G), tail = [...Array(24)].map((_, i) => ball(T, i % 5 < 3 ? grey : dk, 0.135 - 0.04 * i / 23, 0, 0, 0));
  const E2 = grp(G), felt = grp(E2); bx(E2, '#c98d52', 0.6, 0.13, 0.3, 0, 0.11, 0); for (let i = 0; i < 6; i++) bx(felt, i % 2 ? '#6a6f8c' : dk, 0.1, 0.13, 0.32, -0.25 + i * 0.1, -0.02, 0); ball(E2, '#8c93b8', 0.085, 0, 0.21, 0);
  const dust = [...Array(10)].map(() => free(ball(G, '#f4f6ff', 0.09, 0, 0, 0)));
  G.rotation.y = -0.3; G.position.x = -0.12;
  return { G, tick(u) {
    const wipe = S(0.15, 0.22, u) * (1 - S(0.55, 0.62, u));                 // eraser down on the page
    const sweep = sin((u - 0.2) / 0.33 * TAU * 2.5) * S(0.19, 0.23, u) * (1 - S(0.5, 0.54, u));
    const onto = onDesk(0, 0.03, 0);
    const slideIn = S(0.02, 0.13, u), slideOut = S(0.72, 0.9, u);
    A.position.copy(dirty).lerp(onto, slideIn); A.position.y += 0.35 * sin(Math.PI * slideIn);
    A.position.lerp(done, slideOut); A.position.y += 0.3 * sin(Math.PI * slideOut); A.position.z += 0.18 * sin(Math.PI * slideOut);
    A.rotation.x = TILT * slideIn * (1 - slideOut); A.paint(S(0.22, 0.5, u));
    N.position.set(dirty.x, dirty.y - 0.006, dirty.z); N.paint(0); E.position.set(done.x, done.y - 0.006, done.z); E.paint(1);
    const reach = S(0, 0.03, u) * (1 - S(0.13, 0.18, u)) + S(0.64, 0.72, u) * (1 - S(0.9, 0.96, u));
    const peer = bump(0.58, 0.72, u);
    U.rotation.z = -0.25 * peer - 0.08 * wipe - 0.15 * bump(0.0, 0.14, u) - 0.15 * bump(0.72, 0.9, u); U.rotation.y = -0.45 * bump(0.73, 0.93, u);
    B.scale.set(1, 1 + 0.015 * sin(u * TAU * 5), 1);
    H.rotation.z = -0.2 * wipe + 0.04 * sweep; H.rotation.x = 0.2 * bump(0.6, 0.72, u); H.rotation.y = -0.25 + 0.3 * sweep * wipe;
    eyes.forEach((e) => { e.scale.y = blink(u, 0.08, 0.4, 0.66, 0.93) * (1 - 0.6 * bump(0.67, 0.75, u)); });
    for (const o of arms) {
      const sh = at(U, G, 0.02, 0.0, o.s * 0.23);
      const rest = V(-0.14, 0.38 + 0.012 * sin(u * TAU * 5 + o.s), o.s * 0.22);
      const grip = V(max(A.position.x - 0.42, -0.12), min(A.position.y, 0.65), clamp(A.position.z + o.s * 0.22, -0.4, 0.75));
      const hand = rest.lerp(grip, min(1, reach)); o.hand.position.copy(hand); o.up.set(sh, hand);
    }
    const high = V(0.05, 1.78 + 0.04 * sin(u * TAU * 3), -0.2), low = onDesk(0.19 * sweep, 0.14, 0.02 * sin(u * TAU * 20) * wipe);
    E2.position.copy(high).lerp(low, wipe); E2.position.y += 0.25 * bump(0.15, 0.22, u) + 0.15 * bump(0.55, 0.62, u);
    E2.rotation.set(TILT * wipe, 0, lerp(-0.3 + 0.08 * sin(u * TAU * 3), -0.1 * sweep, wipe));
    E2.updateMatrixWorld(true);
    const end = at(E2, G, 0, 0.23, 0), root = V(-0.86, 0.34, -0.06);
    const c = new THREE.CubicBezierCurve3(root, V(-1.55, 0.75 + 0.1 * sin(u * TAU * 2), -0.3), V(lerp(-0.9, -0.55, wipe), lerp(2.25, 1.75, wipe), -0.3), end);
    tail.forEach((t, i) => t.position.copy(c.getPoint(i / 23)));
    dust.forEach((d, i) => { const q = (u * 14 + i * 0.1) % 1, s = i % 2 ? 1 : -1, on = S(0.21, 0.26, u) * (1 - S(0.5, 0.58, u)); const o = onDesk(0.19 * sweep + s * (0.3 + 0.25 * q), 0.08 + 0.3 * q, -0.2 + (i % 5) * 0.1); d.position.copy(o); show(d, on * sin(Math.PI * q) * (0.6 + 0.4 * (i % 3))); });
  } };
}
sketch('raccoon-kernel', raccoon, 1.55, 0.98, 0, 8);
