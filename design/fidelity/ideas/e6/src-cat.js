// the glass cat (from a4/sketches.js, version 2), sitting only: the ink comes from a sealed box and a restart clears it.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { reload, lock } from '../lib/signs.js';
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
  const G = G3(), W = screen(G, -0.4), C = grp(W, 0.25, 0, 0), ink = glassMat(), first = glassMat();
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
  const STRIDE = 0.5;
  // the sealed box: black all over, a lid that is shut, and a leak at its foot
  const box = grp(W, 1.32, 0, -0.06); bx(box, '#15161e', 0.52, 0.46, 0.52, 0, 0.23, 0); bx(box, '#4c526a', 0.58, 0.05, 0.58, 0, 0.47, 0); bx(box, '#15161e', 0.55, 0.1, 0.55, 0, 0.53, 0); bx(box, '#4c526a', 0.55, 0.05, 0.55, 0, 0.025, 0); const seal = lock(box, '#ffc93e', 0.42, 0, 0.3); seal.position.z = 0.29;
  const leak = grp(box, -0.272, 0.16, 0.17); ball(leak, INK, 0.075, 0.01, 0, 0, 0.3, 0.8, 1); rod(leak, VIOLET, [-0.012, 0, 0], [-0.03, -0.14, 0], 0.045, 0.05); const drop = ball(leak, VIOLET, 0.055, 0, 0, 0);
  const puddle = grp(W, 1.0, 0.03, 0.42); free(ball(puddle, VIOLET, 0.28, 0, 0, 0, 1.25, 0.14, 1.05));
  const sign = free(grp(W, 1.3, 1.4, 0)); sign.rotation.x = -0.32; const arrow = reload(sign, '#ffffff', 0.62);
  return { G, tick(u) {
    const v = u, d = 0, sit = 1, walk = 0;    // the stained cat until it is switched off, then a clear one
    const drain = S(0.8, 0.92, u), off = S(0.77, 0.79, u) * (1 - S(0.925, 0.945, u));
    const lift = S(0.36, 0.43, v) * (1 - S(0.7, 0.76, v)), lick = S(0.43, 0.46, v) * (1 - S(0.66, 0.7, v));
    const BEAT = 0.075, beat = 0.5 - 0.5 * cos((v - 0.435) / BEAT * TAU), stroke = lick * beat;
    const shock = bump(0.2, 0.36, v);
    const br = 0.008 * sin(u * TAU * 8), bobw = 0.03 * walk * Math.abs(sin((d / STRIDE) * TAU));
    const ch = V(lerp(0.28, 0.1, sit), lerp(0.62, 0.8, sit) + br + bobw + 0.04 * shock, 0), ru = V(lerp(-0.36, -0.24, sit), lerp(0.6, 0.34, sit) + bobw, 0);
    chest.position.copy(ch); rump.position.copy(ru);
    const dv = ch.clone().sub(ru); mid.position.copy(ru).addScaledVector(dv, 0.5); mid.scale.set(dv.length() / 0.46, 1, 1); mid.rotation.z = Math.atan2(dv.y, dv.x);
    H.position.set(ch.x + lerp(0.28, 0.16, sit), ch.y + lerp(0.3, 0.45, sit) - 0.05 * lick + 0.07 * stroke, 0);
    H.rotation.set(0, lerp(0, -0.42, sit), -0.45 * bump(0.0, 0.2, v) - 0.3 * lick + 0.34 * stroke + 0.2 * shock);
    H.eyes((1 - 0.92 * off) * blink(u, 0.015) * (1 - 0.75 * lick) * (1 + 0.45 * shock)); H.flick(shock);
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
    const paw = floorP.clone(); paw.lerp(V(0.66, 0.09, 0.26), S(0.04, 0.11, v) * (1 - S(0.74, 0.8, v)));
    paw.y += 0.4 * bump(0.03, 0.115, v);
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
    const full = lerp(0.62, 0.72, sit) + bobw, legUp = S(0.11, 0.21, v), fill = S(0.19, 0.34, v);
    const slosh = bump(0.3, 0.42, v) * sin(v * TAU * 12) * 0.14 + lick * 0.08 * sin((v - 0.435) / BEAT * TAU);
    const level = fill > 0 ? lerp(lerp(-0.05, full, fill), -0.05, drain) : -1;
    ink.set(level, slosh, 0.022 * fill, u * TAU * 12);
    first.set(max(level, legUp > 0 ? lerp(lerp(-0.05, 1.3, legUp), -0.05, drain) : -1), slosh * fill, 0.022 * fill, u * TAU * 12);
    { const q = (u * 3) % 1; drop.position.set(-0.03, -0.13 * S(0, 1, q), 0); drop.scale.setScalar(0.6 + 0.6 * sin(Math.PI * q)); }
    puddle.scale.set(1 + 0.04 * sin(u * TAU * 3), 1, 1 + 0.04 * sin(u * TAU * 3));
    // the restart: eyes shut, and the ink runs out of it in step with the turning arrow; the cat never leaves
    show(arrow, S(0.75, 0.78, u) * (1 - S(0.955, 0.985, u))); arrow.visible = arrow.scale.x > 0.12; arrow.rotation.z = -TAU * 2 * S(0.77, 0.95, u);
  } };
}
export { catKernel };
