// copied from ideas/c6 (ring -3 bot, gull, ray), then given their signs
// Set c6: simple, quiet creatures for ring -2, SMRAM and ring -3. In a stage, x is screen right and z is toward the eye.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import * as Sg from '../lib/signs.js';

// ---- shared
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const wave = (u, n, ph = 0) => sin(TAU * (n * u + ph));
/** eased keys [[u, value], ...] */
const kf = (u, k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
const blink = (u, secs, ...at) => 1 - 0.9 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.11));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
/** a bendy limb: rods with ball joints, moved every picture */
function limb(p, c, r, n) { const rods = [], joints = []; for (let i = 0; i < n; i++) rods.push(link(p, c, r)); for (let i = 0; i <= n; i++) joints.push(ball(p, c, r * 1.08, 0, 0, 0)); return (pts) => { joints.forEach((j, i) => j.position.set(...pts[i])); rods.forEach((o, i) => place(o, pts[i], pts[i + 1])); }; }
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
const own = (o) => { o.material = o.material.clone(); return o; };
const CA = new THREE.Color(), CB = new THREE.Color();
const tint = (o, a, b, k) => o.material.color.copy(CA.set(a)).lerp(CB.set(b), k);
const disc = (p, c, r, t, x, y, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, t, 24), c, x, y, z); o.rotation.x = PI / 2; return o; };
const cone = (p, c, r0, r1, h, x, y, z, n = 18) => add(p, new THREE.CylinderGeometry(r1, r0, h, n), c, x, y, z);
const torus = (p, c, R, r, x, y, z, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);
const shrink = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
/** a round eye looking along +z, with a pupil that can look about */
function eye(p, x, y, z, r, white = PALE) { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.62); e.userData.look = (dx, dy) => q.position.set(dx * r * 0.5, dy * r * 0.5, r * 0.62); return e; }


function standby() {
  const { G, R } = stage(0.4); const WH = '#e8ecf6', GR = '#9aa2bc';
  const T = grp(R), B = grp(T);
  bx(B, WH, 0.94, 0.62, 0.66, 0, 0.31, 0); bx(B, GR, 0.98, 0.08, 0.7, 0, 0.62, 0);
  const slot = bx(B, '#232838', 0.76, 0.26, 0.06, 0, 0.34, 0.33);
  const eyes = [-1, 1].map((k) => own(bx(B, '#7ff0ff', 0.15, 0.17, 0.04, k * 0.17, 0.34, 0.37)));
  const ant = grp(B, -0.2, 0.66, 0); rod(ant, GR, [0, 0, 0], [0, 0.46, 0], 0.045); const lamp = own(ball(ant, '#ffb13b', 0.16, 0, 0.56, 0)); const halo = torus(ant, '#ffd27a', 0.27, 0.028, 0, 0.56, 0);
  const feet = [-1, 1].map((k) => ({ k, f: ball(T, GR, 0.17, k * 0.27, 0.09, 0.12, 1.2, 0.6, 1.4), r: link(T, GR, 0.075) }));
  const zs = [0, 1, 2].map(() => { const g = Sg.face(G, 0, 0, 0); Sg.zed(g, '#bfe0ff'); return g; });
  return { G, tick(u) {
    zs.forEach((g, i) => { const k = ((u - 0.9 - i * 0.085 + 2) % 1) / 0.2, on = k < 1; g.position.set(0.74 + 0.42 * k + 0.05 * sin(k * 7), 0.92 + 0.72 * k, 0.3); Sg.show(g, on ? (0.3 + 0.24 * k) * S(0, 0.15, k) * (1 - S(0.8, 1, k)) : 0); });
    const awake = S(0.3, 0.36, u) * (1 - S(0.84, 0.9, u)), up = S(0.34, 0.4, u) * (1 - S(0.83, 0.89, u));
    const x = kf(u, [[0.42, 0], [0.49, 0.62], [0.57, 0.62], [0.66, -0.6], [0.74, -0.6], [0.81, 0]]);
    const run = env(u, 0.41, 0.43, 0.47, 0.5) + env(u, 0.57, 0.59, 0.64, 0.67) + env(u, 0.74, 0.76, 0.8, 0.82), ph = x * 17;
    T.position.x = x;
    B.position.y = 0.02 + 0.32 * up + 0.05 * run * Math.abs(sin(ph)) + 0.015 * wave(u, 4) * (1 - up) + 0.012 * wave(u, 9) * up;
    B.rotation.z = -0.13 * run * cos(ph * 0.5) * (u < 0.57 || u > 0.74 ? 1 : -1) + 0.04 * run * sin(ph);
    B.scale.y = 1 + 0.02 * wave(u, 4) * (1 - up);
    feet.forEach(({ k, f, r }) => { const lift = 0.13 * run * max(0, k * sin(ph)); f.position.set(k * 0.27, 0.09 + lift, 0.12 + 0.22 * (1 - up)); place(r, [k * 0.27, 0.11 + lift, 0.08], [k * 0.25, B.position.y + 0.06, 0]); });
    const beat = max(bump(u, 0.03, 0.14), bump(u, 0.17, 0.28), bump(u, 0.88, 0.99)), on = max(beat, awake);
    tint(lamp, '#6a4a28', '#ffd04a', on); lamp.scale.setScalar(1 + 0.3 * beat); shrink(halo, beat); halo.scale.multiplyScalar(0.7 + 0.5 * beat);
    ant.rotation.z = -0.55 * (1 - up) + 0.16 * run * sin(ph - 1) + 0.05 * wave(u, 3);
    const lx = kf(u, [[0.36, 0], [0.4, 1], [0.54, 1], [0.57, -1], [0.71, -1], [0.74, 1], [0.79, 0]]);
    eyes.forEach((e, i) => { e.position.x = (i ? 0.17 : -0.17) + 0.09 * lx * awake; e.scale.y = max(0.14, awake * blink(u, 7, 0.53, 0.705)); tint(e, '#3a5a6e', '#7ff0ff', awake); });
  } };
}

function gull() {
  const { G, R } = stage(0.25); const WH = '#f4f6fb', GR = '#9fabc4', OR = '#ff9b3d';
  const legs = [-1, 1].map((k) => ({ k, up: limb(R, OR, 0.045, 2), f: ball(R, OR, 0.11, 0, 0, 0, 1.6, 0.4, 1.1) }));
  const B = grp(R, 0, 0.92, 0);
  ball(B, WH, 0.46, -0.06, 0, 0, 1.35, 0.95, 0.9); const tail = cone(B, GR, 0.2, 0.02, 0.55, -0.78, 0.06, 0); tail.rotation.z = PI / 2 - 0.25;
  for (const k of [-1, 1]) { const w = ball(B, GR, 0.3, -0.2, 0.03, k * 0.36, 1.55, 0.72, 0.35); w.rotation.z = 0.12; }
  const H = grp(B, 0.42, 0.5, 0.02); ball(H, WH, 0.31, 0, 0, 0);
  const neck = link(B, WH, 0.2, 0.17);
  const upper = grp(H, 0.25, -0.02, 0.06), lower = grp(H, 0.25, -0.08, 0.06);
  const bk = cone(upper, OR, 0.11, 0.02, 0.36, 0.17, 0, 0); bk.rotation.z = -PI / 2; const bk2 = cone(lower, '#e07b22', 0.08, 0.015, 0.3, 0.14, 0, 0); bk2.rotation.z = -PI / 2;
  const eyes = [-1, 1].map((k) => { const g = grp(H, 0.1, 0.07, k * 0.26); ball(g, PALE, 0.095, 0, 0, 0); ball(g, INK, 0.058, 0.02, 0, k * 0.06); const lid = ball(g, WH, 0.11, 0, 0, k * 0.02, 1, 1, 0.95); const line = rod(g, INK, [-0.08, -0.01, k * 0.11], [0.08, -0.01, k * 0.11], 0.018); return { g, lid, line, k }; });
  const ant = grp(H, -0.05, 0.28, 0); rod(ant, GR, [0, 0, 0], [0, 0.36, 0], 0.028); const tip = own(ball(ant, '#5a6277', 0.09, 0, 0.4, 0));
  const arcs = [0.2, 0.33].map((r) => { const g = grp(ant, 0, 0.4, 0.02); for (const s of [-1, 1]) { const a = torus(g, '#7ff0ff', r, 0.028, 0, 0, 0, 1.2); a.rotation.z = (s > 0 ? 0 : PI) - 0.6; } g.userData.detached = true; return g; });
  const letter = () => { const g = Sg.face(G, 0, 0, 0); bx(g, '#ffd23e', 0.52, 0.34, 0.06, 0, 0, 0); for (const k of [-1, 1]) rod(g, '#8a4a10', [k * 0.25, 0.16, 0.05], [0, -0.03, 0.05], 0.022); return g; };
  const inc = letter(), out = letter(), at = new THREE.Vector3();
  const step = (u) => { G.updateMatrixWorld(true); tip.getWorldPosition(at);
    const a = S(0.02, 0.18, u), gone = S(0.4, 0.46, u); inc.position.set(L(1.62, at.x, a), L(2.12, at.y + 0.22, a) + 0.1 * sin(PI * a) - 0.24 * gone, at.z + 0.1); inc.rotation.z = 0.25 * sin(u * TAU * 9) * (1 - a); Sg.show(inc, S(0.02, 0.06, u) * (1 - gone));
    const b = S(0.57, 0.76, u); out.position.set(L(at.x, -1.35, b), at.y + 0.22 + 0.06 * sin(PI * b), at.z + 0.1); out.rotation.z = 0.2 * sin(PI * b); Sg.show(out, S(0.55, 0.6, u) * (1 - S(0.71, 0.77, u))); };
  return { G, tick(u) {
    const ring = env(u, 0.18, 0.2, 0.34, 0.37), peek = S(0.3, 0.37, u) * (1 - S(0.72, 0.78, u)), lift = env(u, 0.4, 0.46, 0.66, 0.72), chirp = bump(u, 0.49, 0.56) + bump(u, 0.57, 0.63);
    const sway = 0.03 * wave(u, 2);
    B.position.set(sway, 0.93 + 0.018 * wave(u, 4) + 0.05 * lift, 0);
    B.rotation.z = 0.04 * wave(u, 2, 0.2) + 0.08 * lift;
    B.scale.y = 1 + 0.025 * wave(u, 4, 0.2);
    H.position.set(0.42 + 0.06 * lift - 0.08 * (1 - peek), 0.46 + 0.16 * lift - 0.07 * (1 - peek) + 0.012 * wave(u, 4, 0.7), 0.02);
    place(neck, [0.24, 0.12, 0], [H.position.x, H.position.y - 0.05, 0]);
    H.rotation.z = -0.14 * (1 - peek) + 0.22 * chirp; H.rotation.y = -0.6 * env(u, 0.36, 0.42, 0.68, 0.74);
    upper.rotation.z = 0.35 * chirp; lower.rotation.z = -0.5 * chirp;
    ant.rotation.z = 0.5 * wave(u, 26) * ring + 0.06 * wave(u, 3);
    tint(tip, '#5a6277', '#7ff0ff', env(u, 0.18, 0.21, 0.4, 0.46)); tip.scale.setScalar(1 + 0.35 * bump(u, 0.19, 0.27) + 0.35 * bump(u, 0.27, 0.35));
    arcs.forEach((g, i) => shrink(g, bump(u, 0.19 + i * 0.05, 0.35 + i * 0.05)));
    // only the eye nearer the watcher opens
    eyes.forEach(({ g, lid, line, k }) => { const open = k > 0 ? peek : 0; const s = max(0.001, 1 - open); lid.scale.set(1, s, 0.95); lid.visible = s > 0.04; lid.position.y = 0.09 * open; line.visible = s > 0.04; line.position.y = L(-0.01, 0.06, open); g.scale.setScalar(1 + 0.3 * open); });
    legs.forEach(({ k, up, f }) => {
      const tuck = k > 0 ? 1 : 0;
      const foot = [k * 0.14 + 0.02, 0.05 + 0.5 * tuck, k * 0.14];
      const hip = [B.position.x + k * 0.1, B.position.y - 0.32, k * 0.14];
      up([hip, [hip[0] + 0.14 * tuck, L(hip[1], foot[1], 0.5) - 0.02 * tuck, foot[2]], foot]); f.position.set(foot[0] + 0.08, foot[1], foot[2]);
    });
    step(u);
  } };
}

function ray() { // the flat fish, seen flat side on so that it is plainly a fish, with a clock set in its side
  const G = new THREE.Group(), M = grp(G); M.rotation.y = 0.55; const F = grp(M); // F faces the viewer, +x is screen right
  const WH = '#eef2fc', FIN = '#8394c4', LIP = '#f0909c';
  const shapeOf = (pts) => { const h = new THREE.Shape(); h.moveTo(...pts[0]); for (let i = 1; i < pts.length; i += 2) h.quadraticCurveTo(...pts[i], ...pts[i + 1]); const g = new THREE.ExtrudeGeometry(h, { depth: 0.08, bevelEnabled: false, curveSegments: 14 }); g.translate(0, 0, -0.04); return g; };
  const top = grp(F, 0, 0.36, -0.06), low = grp(F, 0, -0.36, -0.06), tail = grp(F, -0.76, 0, 0);
  add(top, shapeOf([[0.45, 0], [0.1, 0.5], [-0.55, 0.34], [-0.45, 0.14], [-0.55, 0]]), FIN);
  add(low, shapeOf([[0.4, 0], [0.05, -0.44], [-0.55, -0.3], [-0.45, -0.12], [-0.55, 0]]), FIN);
  add(tail, shapeOf([[0.1, 0.1], [-0.2, 0.2], [-0.55, 0.5], [-0.35, 0], [-0.55, -0.5], [-0.2, -0.2], [0.1, -0.1]]), FIN);
  ball(F, WH, 1, 0, 0, 0, 0.86, 0.54, 0.2);
  ball(F, LIP, 0.09, 0.84, -0.08, 0.02, 1, 0.65, 0.8); ball(F, LIP, 0.075, 0.82, -0.17, 0.02, 1, 0.55, 0.8);
  const eyes = [[0.5, 0.21, 0.19], [0.68, 0.09, 0.16]].map(([x, y, z]) => { const g = grp(F, x, y, z); ball(g, '#ffffff', 0.115, 0, 0, 0); ball(g, INK, 0.062, 0.025, 0, 0.085); return g; });
  const fin = grp(F, 0.36, -0.2, 0.2); ball(fin, FIN, 0.17, -0.11, -0.03, 0, 1.25, 0.6, 0.25);
  const clock = grp(F, -0.14, 0.01, 0.22);
  const dsc = (c, r, t, z) => { const o = add(clock, new THREE.CylinderGeometry(r, r, t, 28), c, 0, 0, z); o.rotation.x = PI / 2; return o; };
  dsc('#e2a52a', 0.37, 0.07, 0); dsc('#fff6d8', 0.29, 0.04, 0.03);
  for (let i = 0; i < 4; i++) bx(clock, '#6a5030', 0.05, 0.05, 0.02, 0.22 * cos(i * TAU / 4), 0.22 * sin(i * TAU / 4), 0.055);
  const hand = grp(clock, 0, 0, 0.065); bx(hand, '#c4302a', 0.06, 0.26, 0.02, 0, 0.11, 0); ball(clock, INK, 0.055, 0, 0, 0.08);
  const bubbles = [0, 1, 2].map(() => { const t = torus(M, '#bfe6ff', 0.09, 0.024, 0, 0, 0); t.userData.detached = true; return t; });
  return { G, tick(u) {
    const swim = wave(u, 6);
    F.position.set(0.12 * wave(u, 1), 1.1 + 0.11 * wave(u, 2, 0.1), 0); F.rotation.z = 0.09 * wave(u, 2, 0.35); F.rotation.y = 0.07 * wave(u, 6, 0.25);
    tail.rotation.y = 0.65 * swim; tail.rotation.z = 0.07 * wave(u, 6, -0.2);
    top.scale.y = 1 + 0.14 * wave(u, 6, -0.3); low.scale.y = 1 + 0.14 * wave(u, 6, -0.55); fin.rotation.z = 0.35 * wave(u, 6, -0.1);
    const beat = bump(u * 6 % 1, 0, 0.4), n = floor(u * 6), f = u * 6 - n;
    clock.scale.setScalar(1 + 0.12 * beat); hand.rotation.z = -TAU * (n + S(0, 0.14, f)) / 6;
    bubbles.forEach((o, i) => { const k = (u * 2 + i / 3) % 1; o.position.set(F.position.x + 1.05 + 0.1 * sin(k * 9) + 0.12 * k, F.position.y - 0.08 + 0.85 * k, 0); o.scale.setScalar(max(0.001, (0.45 + 0.75 * k) * S(0, 0.12, k) * (1 - S(0.82, 1, k)))); });
    eyes.forEach((g) => (g.scale.y = blink(u, 6, 0.3, 0.86)));
  } };
}


export { standby, gull, ray };
