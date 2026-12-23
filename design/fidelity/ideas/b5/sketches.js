// Set b5: bots and things for Drivers, Bus fabric and Firmware. Each model's own x is the picture's left to right (root turned 0.55).
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared parts
const CY = '#55ffff', CY2 = '#1f9db0', MG = '#ff55ff', MG2 = '#a8309e', WH = '#f4f6ff', GR = '#5a6277', DK = '#2b3044';
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
/** eased keyframes [[u, value], ...] */
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u < k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.85 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.11));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod whose two ends can be moved every picture */
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const len = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, len, 1); }
const own = (o) => { o.material = o.material.clone(); return o; };
const C1 = new THREE.Color(), C2 = new THREE.Color();
const mix = (o, a, b, k) => o.material.color.copy(C1.set(a)).lerp(C2.set(b), k);
const stage = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; };
const prop = (p, x = 0, y = 0, z = 0) => { const g = grp(p, x, y, z); g.userData.detached = true; return g; };
/** a jointed leg from a hip to a foot on the floor */
function leg(p, c, shoeC, r = 0.06) {
  const g = grp(p), a = link(g, c, r), b = link(g, c, r), knee = ball(g, c, r * 1.25, 0, 0, 0), shoe = ball(g, shoeC, r * 1.8, 0, 0, 0, 1.45, 0.65, 1);
  return (hip, foot, out = 0.1) => { const at = [foot[0], foot[1] + r * 1.1, foot[2]], k = [(hip[0] + at[0]) / 2 + out, (hip[1] + at[1]) / 2, (hip[2] + at[2]) / 2]; place(a, hip, k); place(b, k, at); knee.position.set(...k); shoe.position.set(at[0] + 0.03, at[1], at[2]); };
}
/** an eye: a white disc that looks along +z, with a pupil that moves */
function eye(p, at, r) { const e = grp(p, ...at); ball(e, WH, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.5, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look(x, y, open = 1) { q.position.set(x * r * 0.45, y * r * 0.45, r * 0.52); e.scale.y = open; } }; }

// ================= drivers: The Backstep, three blocks that stack and unstack
function backstep() {
  const { G, R } = stage();
  function block(kind) {
    const g = grp(R), body = grp(g), legs = [leg(g, WH, kind === 1 ? CY : MG), leg(g, WH, kind === 1 ? CY : MG)];
    let lamp, face;
    if (kind === 0) { // drum
      add(body, new THREE.CylinderGeometry(0.4, 0.4, 0.42, 24), CY, 0, 0.21, 0);
      for (const y of [0.04, 0.38]) add(body, new THREE.CylinderGeometry(0.43, 0.43, 0.08, 24), CY2, 0, y, 0);
      lamp = own(ball(body, DK, 0.1, 0, 0.21, 0.41));
    } else if (kind === 1) { // box
      bx(body, MG, 0.62, 0.4, 0.55, 0, 0.2, 0); bx(body, MG2, 0.66, 0.08, 0.59, 0, 0.38, 0); bx(body, MG2, 0.66, 0.08, 0.59, 0, 0.03, 0);
      lamp = own(ball(body, DK, 0.1, 0, 0.21, 0.29));
    } else { // cap with one lens
      add(body, new THREE.CylinderGeometry(0.34, 0.34, 0.12, 24), '#b9c0d8', 0, 0.06, 0);
      add(body, new THREE.SphereGeometry(0.33, 24, 12, 0, TAU, 0, Math.PI / 2), WH, 0, 0.11, 0);
      ball(body, CY2, 0.2, 0.02, 0.2, 0.27, 1, 1, 0.5); face = eye(body, [0.02, 0.2, 0.34], 0.15); lamp = own(ball(body, DK, 0.08, 0, 0.46, 0));
    }
    return { g, body, legs, lamp, face,
      /** x, y of the block's underside; tuck 1 = legs folded away; tilt */
      set(x, y, tuck, tilt = 0, sq = 0, stride = 0) {
        const H = 0.27 * (1 - tuck); body.position.set(x, y + H, 0); body.rotation.z = tilt; body.scale.set(1 + sq * 0.12, 1 - sq * 0.2, 1 + sq * 0.12);
        legs.forEach((l, i) => { const k = i ? 1 : -1, s = sin(stride + i * Math.PI); const hip = [x + k * 0.17, y + H + 0.04, 0.12]; l(hip, [x + k * 0.19 + s * 0.06 * (1 - tuck), y + max(0, cos(stride + i * Math.PI)) * 0.05 * (1 - tuck), 0.14], k * 0.07); });
        g.children.forEach((c, i) => { if (i > 0) c.visible = tuck < 0.97; });
      } };
  }
  const drum = block(0), box = block(1), cap = block(2);
  const DRUM = -0.02, BOX = -0.93, CAP = 0.9;
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const dt = env(u, 0.07, 0.15, 0.84, 0.92), drumTop = 0.42 + 0.27 * (1 - dt);
    // box: hop on (0.18..0.3), hop off (0.69..0.81)
    const on = S(0.19, 0.3, u), off = S(0.71, 0.82, u), bIn = on - off, bt = env(u, 0.27, 0.31, 0.69, 0.73);
    const bx_ = L(BOX, DRUM, bIn), by = L(0, drumTop, bIn) + bump(u, 0.19, 0.3) * 0.45 + bump(u, 0.71, 0.82) * 0.45;
    const boxTop = by + 0.42 + 0.27 * (1 - bt);
    drum.set(DRUM, 0, dt, 0, bump(u, 0.28, 0.35) * 0.8 + bump(u, 0.55, 0.6) * 0.2);
    box.set(bx_, by, bt, 0, bump(u, 0.15, 0.2) + bump(u, 0.44, 0.5) * 0.35 + bump(u, 0.68, 0.72), u * TAU * 16);
    // cap: leaps up (0.37..0.45), teeters on the edge (0.45..0.53), falls (0.53..0.6), sits dazed
    const up = S(0.37, 0.45, u), fall = S(0.53, 0.6, u), k = up - fall;
    const cx = L(CAP, DRUM + 0.3, k) + sin(u * TAU * 22) * 0.04 * env(u, 0.45, 0.47, 0.51, 0.53);
    const cyy = L(0, boxTop, k) + bump(u, 0.37, 0.45) * 0.3 + bump(u, 0.6, 0.65) * 0.14;
    const tilt = -env(u, 0.45, 0.52, 0.56, 0.6) * 0.75 + sin(u * TAU * 24) * 0.1 * env(u, 0.45, 0.47, 0.5, 0.53) + sin(u * TAU * 26) * 0.16 * env(u, 0.6, 0.62, 0.65, 0.68);
    cap.set(cx, cyy, env(u, 0.6, 0.62, 0.66, 0.69), tilt, bump(u, 0.33, 0.38) + bump(u, 0.59, 0.63), u * TAU * 16);
    const lx = kf(u, [[0, -0.9], [0.19, -0.9], [0.3, -0.8], [0.37, -0.3], [0.45, -0.6], [0.53, 0.5], [0.6, -0.7], [0.68, -0.9], [0.83, -0.9], [0.9, -0.6], [1, -0.9]]);
    const ly = kf(u, [[0, -0.3], [0.2, 0.2], [0.33, 0.6], [0.45, -0.8], [0.56, 0.8], [0.66, 0.7], [0.72, 0.1], [0.82, -0.3], [1, -0.3]]);
    cap.face.look(lx, ly - bump(u, 0.92, 0.97), blink(u, 8, 0.03, 0.66, 0.95));
    cap.body.position.y += br * 0.008;
    mix(drum.lamp, DK, WH, env(u, 0.12, 0.16, 0.83, 0.87));
    mix(box.lamp, DK, WH, env(u, 0.3, 0.33, 0.68, 0.71));
    mix(cap.lamp, DK, MG, env(u, 0.52, 0.55, 0.65, 0.7));
  } };
}
sketch('backstep-tower-drivers', backstep, 1.15, 0.86, 0, 8);

// ================= drivers: The Stuck Bell
function bell() {
  const { G, R } = stage();
  const B = grp(R), body = grp(B), legs = [leg(B, CY, WH, 0.07), leg(B, CY, WH, 0.07)];
  add(body, new THREE.SphereGeometry(0.46, 28, 14, 0, TAU, 0, Math.PI / 2), MG, 0, 0.22, 0);
  add(body, new THREE.CylinderGeometry(0.47, 0.54, 0.24, 28), MG, 0, 0.1, 0);
  add(body, new THREE.CylinderGeometry(0.58, 0.58, 0.07, 28), MG2, 0, -0.02, 0);
  ball(body, WH, 0.07, -0.24, 0.55, 0.3, 1, 1.6, 0.5);
  const dial = eye(body, [0.06, 0.18, 0.49], 0.18);
  const clap = grp(body, 0, 0.66, 0); ball(clap, CY2, 0.1, 0, 0, 0); rod(clap, CY, [0, 0, 0], [0.06, 0.26, 0], 0.045); rod(clap, CY, [0.06, 0.26, 0], [0.2, 0.34, 0], 0.045); const knob = ball(clap, CY, 0.12, 0.23, 0.34, 0);
  // the lid on its rod, which waits above and behind
  const lid = prop(R);
  add(lid, new THREE.CylinderGeometry(0.7, 0.7, 0.62, 28, 1, true), '#8d97b4', 0, 0.31, 0);
  add(lid, new THREE.SphereGeometry(0.7, 28, 10, 0, TAU, 0, Math.PI / 2), '#aab3cc', 0, 0.62, 0).scale.y = 0.62;
  add(lid, new THREE.CylinderGeometry(0.74, 0.74, 0.09, 28, 1, true), CY2, 0, 0.04, 0);
  ball(lid, CY, 0.11, 0, 1.1, 0);
  const crane = prop(R); bx(crane, GR, 0.34, 0.08, 0.34, 0.98, 0.04, -1.0); rod(crane, GR, [0.98, 0.06, -1.0], [0.98, 2.0, -1.0], 0.05); ball(crane, GR, 0.08, 0.98, 2.0, -1.0); const armC = link(crane, GR, 0.035);
  // sound arcs
  const waves = [-1, 1].map((k) => { const g = prop(R); const arcs = [0, 1].map((i) => { const a = add(g, new THREE.TorusGeometry(0.2 + i * 0.2, 0.035, 6, 16, 1.5), i ? CY : WH); a.rotation.z = k > 0 ? -0.75 : Math.PI - 0.75; return a; }); return { g, arcs, k }; });
  return { G, tick(u) {
    const ring = env(u, 0.14, 0.24, 0.52, 0.57), beat = u * TAU * 30, hop = max(0, sin(u * TAU * 12)) * 0.2 * ring;
    const down = kf(u, [[0, 0], [0.5, 0], [0.54, -0.08], [0.6, 1], [0.86, 1], [0.95, 0]]);
    const shuffle = env(u, 0.63, 0.68, 0.8, 0.86);
    const x = kf(u, [[0, 0], [0.12, 0], [0.22, -0.25], [0.34, 0.28], [0.46, -0.15], [0.56, 0], [0.66, 0], [0.73, -0.22], [0.8, 0], [1, 0]]);
    const y = 0.3 + hop + sin(u * TAU * 4) * 0.012 - bump(u, 0.585, 0.63) * 0.12 - env(u, 0.6, 0.66, 0.9, 0.97) * 0.07;
    body.position.set(x, y, 0); body.rotation.z = sin(beat) * 0.1 * ring + kf(u, [[0, 0], [0.05, 0.14], [0.11, -0.14], [0.15, 0]]); body.scale.set(1, 1 - bump(u, 0.58, 0.63) * 0.14, 1);
    legs.forEach((l, i) => { const k = i ? 1 : -1, step = sin(u * TAU * 16 + i * Math.PI) * shuffle; l([x + k * 0.2, y, 0.05], [x + k * 0.25 + step * 0.08, max(0, hop - 0.02) + max(0, step) * 0.07, 0.1], k * 0.09); });
    clap.rotation.z = sin(beat) * 0.55 * ring - env(u, 0.57, 0.61, 0.9, 0.97) * 1.15 - (1 - ring) * 0.08;
    clap.scale.setScalar(1 - env(u, 0.57, 0.61, 0.9, 0.96) * 0.35);
    lid.position.set(x * down, L(1.45, 0.4, down) + shuffle * max(0, sin(u * TAU * 16)) * 0.04, L(-0.9, 0, min(1, max(0, down)) ** 0.35));
    lid.rotation.z = shuffle * sin(u * TAU * 16) * 0.05;
    lid.scale.setScalar(L(0.45, 1, min(1, max(0, down))));
    place(armC, [0.98, 2.0, -1.0], [lid.position.x, lid.position.y + 1.12 * lid.scale.y, lid.position.z]);
    waves.forEach(({ g, arcs, k }) => { g.position.set(x + k * 0.6, y + 0.45, 0.2); arcs.forEach((a, i) => a.scale.setScalar(max(0.001, ring * (0.75 + 0.35 * sin(beat * 0.5 - i * 2))))); g.visible = ring > 0.02; });
    dial.look(kf(u, [[0, 0], [0.04, -1], [0.1, 1], [0.16, 0], [0.34, 1], [0.46, -1], [0.56, 0], [1, 0]]), kf(u, [[0, -0.2], [0.53, 0.2], [0.57, 1], [0.66, -0.5], [1, -0.2]]), blink(u, 7, 0.02, 0.97) * (1 - 0.55 * env(u, 0.88, 0.92, 0.96, 1)));
  } };
}
sketch('stuck-bell-drivers', bell, 1.34, 1.08, 0, 7);

// ================= drivers: The Wedger
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const prism = (pts, depth) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: false });
/** a thin wedge lying along +x: thick at the near end, a sharp tip */
function wedge(p, c, len, thick, depth) { const g = new THREE.BoxGeometry(len, thick, depth); const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); P.setXYZ(i, x + len / 2, x > 0 ? (y > 0 ? -thick * 0.36 : -thick / 2) : y, P.getZ(i)); } g.computeVertexNormals(); return add(p, g, c); }
function wedger() {
  const { G, R } = stage();
  // the floor, drawn as one bright line, so that the gap under the short leg is plain
  const fl = prop(R); bx(fl, WH, 2.7, 0.05, 0.6, 0, -0.025, 0);
  const cart = grp(R);
  bx(cart, CY, 0.7, 0.24, 0.46, 0, 0.3, 0); bx(cart, CY2, 0.74, 0.07, 0.5, 0, 0.2, 0);
  const wheels = [-0.23, 0.23].map((x) => { const w = grp(cart, x, 0.14, 0.26); add(w, new THREE.CylinderGeometry(0.14, 0.14, 0.1, 18), DK).rotation.x = Math.PI / 2; bx(w, WH, 0.18, 0.04, 0.02, 0, 0, 0.06); return w; });
  const stalk = link(cart, WH, 0.045), head = grp(cart);
  ball(head, MG, 0.2, 0, 0, -0.03); const lens = eye(head, [0.04, -0.01, 0.15], 0.14);
  // the fan of spare wedges on its back
  const fan = [WH, CY, CY2].map((c, i) => { const g = grp(cart, -0.2, 0.42, -0.08 + i * 0.05); wedge(g, c, 0.55, 0.19, 0.035); return g; });
  // the one it uses: thick at the back, thin at the tip, which goes in first
  const W = 0.62, HB = 0.33, HT = 0.05;
  const used = prop(R); add(used, prism([[0, 0], [W, 0], [W, HT], [0, HB]], 0.34), MG, 0, 0, -0.17); bx(used, WH, 0.05, HB, 0.36, 0.025, HB / 2, 0);
  const push = link(used, CY2, 0.045);
  // the machine with one short leg: it stands on the long one and see-saws
  const M = prop(R), PX = 0.95, tilt = grp(M, PX, 0, 0), GAP = 0.235;
  bx(tilt, WH, 0.95, 0.66, 0.46, -0.41, 0.78, 0); bx(tilt, CY2, 0.99, 0.09, 0.5, -0.41, 1.14, 0);
  const tag = grp(tilt, -0.5, 0.82, 0.24); bx(tag, '#ffe45c', 0.34, 0.26, 0.02, 0, 0, 0); for (const y of [0.05, -0.05]) bx(tag, INK, 0.24, 0.04, 0.02, 0, y, 0.01);
  for (const z of [-0.15, 0.15]) { bx(tilt, MG2, 0.14, 0.47, 0.12, -0.02, 0.235, z); bx(tilt, MG2, 0.14, 0.47 - GAP, 0.12, -0.8, GAP + (0.47 - GAP) / 2, z); }
  bx(tilt, DK, 0.2, 0.05, 0.44, -0.8, GAP + 0.025, 0);
  // marks: a clack where the short foot hits, shake lines at the top corner
  const clack = grp(prop(R), 0.15, 0.08, 0.34); for (const a of [2.6, 2.0, 1.2, 0.5]) rod(clack, '#ffe45c', [0.14 * cos(a), 0.14 * sin(a), 0], [0.34 * cos(a), 0.34 * sin(a), 0], 0.03, 0.012);
  const shake = [-1, 1].map((s) => { const g = grp(prop(R), 0.5 + s * 0.68, 1.12, 0.1); for (const k of [0, 1]) tube(g, WH, [-0.6, -0.2, 0.2, 0.6].map((a) => [s * (0.05 + 0.11 * k) * cos(a) + s * 0.03, (0.19 + 0.08 * k) * sin(a), 0]), 0.022); return g; });
  const level = [-1, 1].map((s) => { const g = grp(prop(R), 0.5 + s * 0.62, 1.42, 0.1); rod(g, '#7dffb0', [-0.02, -0.02, 0], [s * 0.16, 0.14, 0], 0.035, 0.012); return g; });
  return { G, tick(u) {
    const x = kf(u, [[0, -0.86], [0.08, -0.86], [0.24, -0.73], [0.9, -0.73], [1, -0.86]]);
    cart.position.set(x, sin(u * TAU * 6) * 0.008, 0);
    wheels.forEach((w) => (w.rotation.z = -(x + 0.86) / 0.14));
    // it rocks until the wedge goes in; while the wedge slides the box is held tipped the other way, gap wide open
    const rocking = 1 - S(0.46, 0.52, u) + S(0.9, 0.96, u);
    const ph = u * TAU * 10;
    const hit = 0.305, away = -0.09;
    let th = rocking * ((hit + away) / 2 + (hit - away) / 2 * sin(ph));
    th += away * S(0.46, 0.52, u) * (1 - S(0.6, 0.635, u));
    th += 0.05 * sin(S(0.635, 0.7, u) * TAU * 2) * (1 - S(0.635, 0.7, u));
    tilt.rotation.z = th;
    size(clack, rocking * S(0.8, 0.98, sin(ph)) + bump(u, 0.62, 0.7) * 1.2);
    shake.forEach((g) => size(g, rocking * S(0.1, 0.8, Math.abs(cos(ph)))));
    level.forEach((g) => size(g, bump(u, 0.645, 0.74) * 1.2));
    // the wedge: out of the fan, down to the floor, a pull back, then in under the short leg
    const down = S(0.4, 0.48, u) - S(0.88, 0.95, u), inn = S(0.53, 0.62, u) - S(0.84, 0.89, u), back = bump(u, 0.48, 0.545) * 0.08;
    const fx = x + 0.4, ex = -0.06;
    const px = L(L(x - 0.2, fx, down), ex, inn) - back, py = L(0.62, 0, down) + 0.42 * sin(Math.PI * down) * (1 - inn);
    used.position.set(px, py, 0.02); used.rotation.z = L(2.0, 0, down); size(used, S(0.39, 0.43, u) * (1 - S(0.93, 0.96, u)));
    if (used.scale.x < 0.01) used.position.x = x - 0.2;
    place(push, [x + 0.34 - px, 0.3 - py, 0], [0.02, 0.16, 0]); push.visible = inn > 0.02 && inn < 0.99;
    // the lamp: to the label, to the gap, then pleased
    const read = env(u, 0.24, 0.29, 0.37, 0.41), happy = env(u, 0.66, 0.69, 0.82, 0.86);
    const hx = 0.2 + read * 0.14, hy = 0.82 + read * 0.02 + bump(u, 0.67, 0.73) * 0.14 + bump(u, 0.74, 0.8) * 0.1;
    place(stalk, [0.14, 0.4, 0.05], [hx - 0.05, hy - 0.05, 0.06]); head.position.set(hx, hy, 0.06);
    head.rotation.z = kf(u, [[0, 0], [0.24, 0], [0.29, 0.1], [0.4, 0.1], [0.45, -0.6], [0.6, -0.6], [0.66, 0.25], [0.72, -0.15], [0.8, 0.1], [0.88, 0], [1, 0]]);
    const gx = kf(u, [[0, 0.8], [0.24, 1], [0.32, 0.7], [0.37, 1], [0.42, -0.6], [0.47, 0.9], [0.64, 1], [0.84, 0.9], [0.92, -0.5], [1, 0.8]]);
    const gy = kf(u, [[0, 0], [0.24, 0.1], [0.42, 0.6], [0.47, -1], [0.62, -1], [0.66, 0.3], [0.84, 0], [1, 0]]);
    lens.look(gx, gy, blink(u, 8, 0.1, 0.8) * (1 - 0.6 * happy));
    fan.forEach((b, i) => (b.rotation.z = 2.35 - i * 0.34 + bump(u, 0.36, 0.44) * 0.3 * sin(u * TAU * 40 - i) + happy * 0.1 * sin(u * TAU * 30 + i)));
  } };
}
sketch('shim-bot-drivers', wedger, 1.3, 0.76, 0, 8);

// ================= bus fabric: The Empty Answer
function emptyAnswer() {
  const { G, R } = stage();
  const W = 0.86, H = 0.92, SX = 0.02;
  // the slot rail and two neighbouring cards
  const rail = prop(R); bx(rail, '#1d6e78', 2.3, 0.14, 0.34, 0.02, 0.07, -0.12); bx(rail, INK, 0.9, 0.03, 0.2, SX, 0.145, -0.12);
  const card = (p, x, y, z) => { const g = grp(p, x, y, z); bx(g, '#2fb5b0', W, H, 0.08, 0, H / 2, 0); bx(g, WH, 0.36, 0.26, 0.04, -0.14, 0.56, 0.05); for (const i of [0, 1, 2]) bx(g, MG, 0.12, 0.09, 0.04, 0.24, 0.7 - i * 0.17, 0.05); for (let i = 0; i < 7; i++) bx(g, '#ffd45c', 0.07, 0.12, 0.04, -0.33 + i * 0.11, 0.07, 0.05); return g; };
  const pulled = prop(R), c = card(pulled, 0, 0, 0);
  // the puller that lifts the card: a post with a jointed arm and a grip
  const lifter = prop(R); bx(lifter, GR, 0.3, 0.08, 0.3, -0.5, 0.04, -0.85); rod(lifter, GR, [-0.5, 0.06, -0.85], [-0.5, 2.0, -0.85], 0.05); ball(lifter, GR, 0.085, -0.5, 2.0, -0.85); const hoist = link(lifter, WH, 0.035), grip = bx(lifter, WH, 0.2, 0.09, 0.14, 0, 0, 0);
  // the hole: a frame of nothing, on two legs
  const F = grp(R), frame = grp(F), legs = [leg(F, MG, WH, 0.055), leg(F, MG, WH, 0.055)];
  for (const k of [-1, 1]) bx(frame, MG, 0.11, H + 0.1, 0.14, k * (W / 2), H / 2, 0);
  bx(frame, MG, W + 0.11, 0.11, 0.14, 0, H + 0.04, 0); bx(frame, MG2, W + 0.11, 0.2, 0.16, 0, 0, 0);
  for (let i = 0; i < 7; i++) bx(frame, '#ffd45c', 0.07, 0.1, 0.05, -0.33 + i * 0.11, -0.04, 0.085);
  const lamps = [...Array(8)].map((_, i) => own(ball(frame, DK, 0.052, -0.36 + i * 0.103, 0.14, 0.09)));
  const rays = [...Array(8)].map((_, i) => rod(frame, '#fff6a8', [(i - 3.5) * 0.09, 0.22, 0.07], [(i - 3.5) * 0.16, 0.66, 0.07], 0.014));
  // the asker: a probe on a post
  const P = prop(R); bx(P, GR, 0.34, 0.1, 0.34, 1.06, 0.05, 0.2); rod(P, GR, [1.06, 0.1, 0.2], [1.06, 0.62, 0.2], 0.06);
  const arm = link(P, WH, 0.045), tip = ball(P, CY, 0.09, 0, 0, 0), elbow = ball(P, GR, 0.09, 1.06, 0.62, 0.2);
  const cross = prop(R, 0.93, 1.34, 0.2); const strokes = [1, -1].map((k) => { const g = grp(cross); g.rotation.z = k * 0.78; bx(g, '#ff4a6a', 0.12, 0.5, 0.08, 0, 0, k * 0.01); return g; });
  const ask = prop(R); const q = [0, 1, 2].map(() => ball(ask, WH, 0.05, 0, 0, 0));
  return { G, tick(u) {
    // the card is lifted out and set back and up; later it comes home
    const away = S(0.06, 0.2, u) - S(0.82, 0.93, u);
    pulled.position.set(L(SX, -0.62, S(0.35, 1, away)), L(0.13, 1.25, S(0, 0.65, away)), L(-0.12, -0.55, S(0.3, 1, away)));
    pulled.scale.setScalar(1 - 0.34 * S(0.1, 0.8, away)); pulled.rotation.z = S(0.4, 1, away) * 0.18;
    const top = [pulled.position.x - sin(pulled.rotation.z) * H * pulled.scale.y, pulled.position.y + cos(pulled.rotation.z) * H * pulled.scale.y, pulled.position.z];
    place(hoist, [-0.5, 2.0, -0.85], top); grip.position.set(...top); grip.rotation.z = pulled.rotation.z;
    // the hole steps in
    const walk = S(0.2, 0.34, u) - S(0.7, 0.82, u), x = L(-0.86, SX, walk), moving = env(u, 0.2, 0.22, 0.32, 0.34) + env(u, 0.7, 0.72, 0.8, 0.82);
    const z = L(0.3, -0.12, S(0.55, 1, walk)), yy = 0.36, step = 0.14 * S(0.4, 0.7, walk);
    const lean = kf(u, [[0, 0], [0.1, 0.1], [0.19, -0.06], [0.36, 0], [0.43, -0.2], [0.5, -0.2], [0.53, 0.07], [0.6, 0], [1, 0]]);
    frame.position.set(x - sin(lean) * 0.2, yy + moving * Math.abs(sin(u * TAU * 16)) * 0.07 + sin(u * TAU * 5) * 0.012 + bump(u, 0.5, 0.56) * 0.07, z); frame.rotation.z = lean + moving * sin(u * TAU * 16) * 0.05;
    legs.forEach((l, i) => { const k = i ? 1 : -1, s = sin(u * TAU * 16 + i * Math.PI) * moving; l([x + k * 0.27, frame.position.y - 0.04, z], [x + k * 0.3 + s * 0.1, max(0, s) * 0.09 + step, z + 0.06], k * 0.06); });
    // every lamp at once
    const lit = env(u, 0.5, 0.53, 0.66, 0.7);
    lamps.forEach((o) => { mix(o, '#d9c4e8', '#fff6a8', lit); o.scale.setScalar(1 + lit * 0.45 + bump(u, 0.5, 0.57) * 0.3); });
    rays.forEach((o) => { o.scale.set(1, max(0.001, lit), 1); o.position.y = 0.2 + 0.21 * lit; o.visible = lit > 0.02; });
    const reach = env(u, 0.36, 0.44, 0.48, 0.55), droop = env(u, 0.6, 0.66, 0.76, 0.84);
    const T = [L(L(0.98, 0.52, reach), 1.02, droop), L(L(1.12, 0.72, reach), 0.36, droop), L(0.2, 0.08, reach)];
    place(arm, [1.06, 0.62, 0.2], T); tip.position.set(...T);
    q.forEach((b, i) => { const k = env(u, 0.4 + i * 0.015, 0.43 + i * 0.015, 0.49, 0.52); b.position.set(0.9 - i * 0.13, 1.28 + i * 0.02, 0.2); b.scale.setScalar(max(0.001, k)); b.visible = k > 0.02; });
    strokes.forEach((g, i) => { const k = S(0.58 + i * 0.05, 0.63 + i * 0.05, u) * (1 - S(0.77, 0.83, u)); g.scale.set(k > 0.02 ? 1 : 0.001, max(0.001, k), 1); g.visible = k > 0.02; });
  } };
}
sketch('all-ones-bus-fabric', emptyAnswer, 1.3, 1.04, 0, 8);

// ================= bus fabric: The Waiting Wheels
function wheels() {
  const { G, R } = stage();
  const N = 4, lane = (i) => ({ y: 0.08 + i * 0.5, z: -i * 0.3 });
  const road = prop(R);
  for (let i = 0; i < N; i++) { const l = lane(i); bx(road, '#155661', 2.3, 0.07, 0.3, 0, l.y - 0.055, l.z); }
  const stop = grp(road); const bar = own(bx(stop, MG, 0.08, 1.95, 0.08, 0.52, 1.03, -0.06));
  for (const k of [-1, 1]) for (let i = 0; i < N; i++) { const l = lane(i); bx(road, INK, 0.14, l.y + 0.42, 0.2, k * 1.19, (l.y + 0.42) / 2 - 0.02, l.z); }
  const W = [...Array(N)].map((_, i) => {
    const g = prop(R), spin = grp(g);
    add(spin, new THREE.TorusGeometry(0.17, 0.052, 10, 24), '#3fe0d0');
    for (const a of [0, 1, 2]) bx(spin, WH, 0.32, 0.035, 0.03, 0, 0, -0.02).rotation.z = a * Math.PI / 3;
    const hub = grp(g, 0, 0, 0.06); ball(hub, MG, 0.105, 0, 0, 0, 1, 1, 0.6); const glint = ball(hub, WH, 0.042, 0, 0, 0.07);
    return { g, spin, glint };
  });
  const band = [...Array(N - 1)].map(() => link(prop(R), '#fff6a8', 0.026));
  const arrive = [0.34, 0.27, 0.62, 0.41];
  return { G, tick(u) {
    const pos = W.map((w, i) => {
      const l = lane(i), a = arrive[i], stopX = 0.27;
      const go = S(0.72, 0.86, u), inK = S(a - 0.22, a, u);
      let x = L(-0.9, stopX, inK) + go * (1.08 - stopX);
      const waiting = env(u, a, a + 0.03, 0.62, 0.66) * (a < 0.6 ? 1 : 0);
      x += -waiting * Math.abs(sin((u - a) * TAU * 9)) * 0.07;
      const size = u > 0.915 ? S(0.92 + i * 0.008, 0.975 + i * 0.008, u) : 1 - S(0.84, 0.91, u);
      const X = u > 0.915 ? -0.9 : x;
      const hop = bump(u, 0.66 + i * 0.004, 0.72 + i * 0.004) * 0.09;
      const bob = sin(u * TAU * 8 + i * 1.7) * 0.012;
      w.g.position.set(X, l.y + 0.227 + hop + bob, l.z); w.g.scale.setScalar(max(0.001, size)); w.g.visible = size > 0.02;
      w.spin.rotation.z = -(u > 0.915 ? 0 : x + 0.9) / 0.22;
      // the hubs glance: at the late one while waiting, forward when going
      const gx = 0.045 * (go > 0.5 ? 1 : 0) + 0.045 * S(0.72, 0.76, u) * 0 + kf(u, [[0, 0.03], [a, 0.03], [a + 0.05, -0.04], [0.6, -0.04], [0.68, 0.035], [1, 0.03]]) * (go > 0.5 ? 0 : 1);
      const gy = (i < 2 ? 1 : -1) * 0.04 * env(u, a, a + 0.05, 0.6, 0.66) * (a < 0.6 ? 1 : 0);
      w.glint.position.set(gx, gy, 0.07);
      return [X, l.y + 0.227 + hop + bob, l.z + 0.05, size];
    });
    band.forEach((b, i) => { const p = pos[i], q = pos[i + 1], k = min(p[3], q[3]); place(b, p, q); b.scale.x = b.scale.z = max(0.001, k) * (1 + bump(u, 0.63, 0.72) * 1.2); b.visible = k > 0.05; });
    const open = env(u, 0.66, 0.715, 0.87, 0.93);
    bar.scale.y = 1 - 0.99 * open; bar.position.y = -0.03 + 0.975 * bar.scale.y; // it sinks out of the way mix(bar, MG, '#7dffb0', env(u, 0.64, 0.69, 0.88, 0.94));
  } };
}
sketch('waiting-rings-bus-fabric', wheels, 1.34, 1.14, 0, 8);

// ================= bus fabric: The Keep-a-Copy Reel
function reel() {
  const { G, R } = stage();
  const AX = -0.62, AY = 0.86;
  const B = grp(R), drum = grp(B), legs = [leg(B, MG, WH, 0.07), leg(B, MG, WH, 0.07)];
  const axle = grp(drum); axle.rotation.y = -0.72;
  const disc = (p, c, r, h, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, h, 28), c, 0, 0, z); o.rotation.x = Math.PI / 2; return o; };
  disc(axle, '#cdd3e6', 0.47, 0.09, -0.27); disc(axle, '#2fb5b0', 0.33, 0.46, 0); for (const z of [-0.16, -0.06, 0.04, 0.14]) add(axle, new THREE.TorusGeometry(0.335, 0.022, 6, 32), '#8ff5e8', 0, 0, z);
  const face = grp(axle, 0, 0, 0.27); disc(face, WH, 0.47, 0.09, 0);
  const holes = [0, 1, 2].map((i) => ball(face, '#155661', 0.075, cos(i * TAU / 3) * 0.3, sin(i * TAU / 3) * 0.3, 0.045, 1, 1, 0.3));
  const crank = grp(axle, 0, 0, 0.36); ball(crank, MG, 0.11, 0, 0, 0); rod(crank, MG, [0, 0, 0.02], [0.5, 0, 0.02], 0.055); ball(crank, MG, 0.09, 0.52, 0, 0.02);
  const clip = rod(drum, MG2, [0, 0.42, 0], [0, 0.56, 0], 0.035);
  const parcel = (p, c, rib) => { const g = grp(p), v = grp(g); v.rotation.y = -0.4; const a = own(bx(v, c, 0.3, 0.26, 0.26, 0, 0, 0)), b = own(bx(v, rib, 0.32, 0.06, 0.28, 0, 0, 0)), d = own(bx(v, rib, 0.07, 0.28, 0.28, 0, 0, 0)); return { g, a, b, d }; };
  const first = parcel(prop(R), MG, WH), spare = parcel(prop(R), '#cfe6ee', '#9fc4d0'), next = parcel(prop(R), '#cfe6ee', '#9fc4d0');
  const cordG = prop(R), cord = link(cordG, '#3fe0d0', 0.028);
  // the far end: a socket with one flag
  const E = prop(R); bx(E, '#155661', 0.34, 0.66, 0.4, 1.08, 0.33, 0); bx(E, INK, 0.05, 0.34, 0.3, 0.9, 0.44, 0);
  rod(E, GR, [1.12, 0.66, 0], [1.12, 1.45, 0], 0.035);
  const flag = grp(E, 1.12, 1.4, 0); const cloth = own(bx(flag, '#ff3b4f', 0.4, 0.28, 0.05, -0.2, -0.04, 0));
  const END = [0.72, 0.5, 0.05], SPOUT = [AX + 0.18, AY - 0.3, 0.12], CLIP = [AX, AY + 0.68, 0.06];
  return { G, tick(u) {
    const wind = env(u, 0.3, 0.33, 0.42, 0.45);
    const turn = S(0.05, 0.22, u) * -2 * TAU / 3 + S(0.3, 0.44, u) * 4 * TAU / 3 - S(0.48, 0.64, u) * 2 * TAU / 3;
    face.rotation.z = turn;
    const sway = sin(u * TAU * 5) * 0.015 + wind * sin(u * TAU * 40) * 0.025;
    drum.position.set(AX - bump(u, 0.27, 0.34) * 0.08, AY + sway + bump(u, 0.72, 0.78) * 0.12, 0);
    drum.rotation.z = kf(u, [[0, 0], [0.24, -0.08], [0.29, 0.16], [0.36, 0.05], [0.46, -0.06], [0.64, -0.08], [0.7, 0], [0.73, 0.14], [0.78, -0.06], [0.84, 0], [1, 0]]);
    legs.forEach((l, i) => { const k = i ? 1 : -1; l([drum.position.x + k * 0.18, drum.position.y - 0.36, 0], [AX + k * 0.3, 0, 0.1], k * 0.12); });
    // the crank is the gaze: down the line while waiting, spinning while winding
    crank.rotation.z = kf(u, [[0, -0.05], [0.05, 0], [0.22, -0.12], [0.27, 0.25], [0.3, 0]]) + S(0.3, 0.44, u) * 2 * TAU + kf(u, [[0.44, 0], [0.48, 0.9], [0.52, -0.1], [0.64, -0.1], [0.7, -0.1], [0.74, 1.6], [0.8, -1], [0.88, 0], [1, -0.05]]);
    const go = (k) => [L(SPOUT[0], END[0], k), L(SPOUT[1], END[1], k) - sin(Math.PI * k) * 0.06, L(SPOUT[2], END[2], k)];
    // the first parcel arrives broken and drops
    const out1 = S(0.07, 0.22, u), drop = S(0.3, 0.4, u);
    const p1 = go(out1); first.g.position.set(p1[0] - drop * 0.2, p1[1] - drop * 0.36, p1[2] + drop * 0.45);
    first.g.rotation.z = -bump(u, 0.22, 0.3) * 0.3 - S(0.23, 0.27, u) * 0.5 - drop * 1.6;
    const s1 = u < 0.5 ? S(0.02, 0.08, u) * (1 - S(0.36, 0.44, u)) : 0; first.g.scale.setScalar(max(0.001, s1)); first.g.visible = s1 > 0.02;
    mix(first.a, MG, '#4a3550', S(0.22, 0.26, u)); mix(first.b, WH, '#2a2030', S(0.22, 0.26, u)); mix(first.d, WH, '#2a2030', S(0.22, 0.26, u));
    // the spare: pale on the clip, then sent out solid, then thrown away
    const send = S(0.46, 0.62, u), toss = S(0.74, 0.84, u);
    const fromClip = S(0.44, 0.52, u);
    const at = [L(CLIP[0], go(send)[0], fromClip), L(CLIP[1], go(send)[1], fromClip), L(CLIP[2], go(send)[2], fromClip)];
    // once sent, the pale record of it stays on the clip until the green flag
    const s2 = S(0.0, 0.07, u) * (1 - S(0.66, 0.72, u));
    spare.g.position.set(...at); spare.g.scale.setScalar(max(0.001, s2)); spare.g.visible = s2 > 0.02;
    mix(spare.a, '#cfe6ee', MG, S(0.45, 0.5, u)); mix(spare.b, '#9fc4d0', WH, S(0.45, 0.5, u)); mix(spare.d, '#9fc4d0', WH, S(0.45, 0.5, u));
    const s3 = S(0.46, 0.53, u) * (1 - S(0.8, 0.85, u));
    next.g.position.set(CLIP[0] - toss * 0.45, CLIP[1] + sin(Math.PI * toss) * 0.18 - toss * toss * 0.7, CLIP[2] + toss * 0.4); next.g.rotation.z = toss * 4; next.g.scale.setScalar(max(0.001, s3)); next.g.visible = s3 > 0.02;
    // the cord reaches whatever is out on the line
    let tipK = out1; if (u > 0.3) tipK = 1 - S(0.3, 0.43, u); if (u > 0.46) tipK = send; if (u > 0.68) tipK = 1 - S(0.72, 0.86, u);
    const t = go(tipK); place(cord, SPOUT, [t[0] + 0.001, t[1], t[2]]); cord.visible = tipK > 0.02;
    // the flag: red, down, then green
    const red = env(u, 0.23, 0.27, 0.36, 0.4), green = env(u, 0.64, 0.68, 0.8, 0.86), up = max(red, green);
    mix(cloth, '#ff3b4f', '#4dff8a', S(0.42, 0.5, u) - S(0.92, 0.98, u));
    flag.rotation.z = L(1.45, 0, up) + sin(u * TAU * 24) * 0.12 * up; flag.scale.setScalar(0.55 + 0.6 * up);
  } };
}
sketch('replay-reel-bus-fabric', reel, 1.12, 0.84, 0, 8);

// ================= firmware: The Leaving Stair
function stair() {
  const { G, R } = stage();
  const G1 = '#3f9e62', G2 = '#2c7248', G3 = '#8fe0a8', LIT = '#d9ffe4';
  // the ledge and its little door
  const E = prop(R); bx(E, '#1f4a33', 0.56, 0.14, 0.6, 0.98, 1.1, 0); bx(E, '#1f4a33', 0.14, 1.1, 0.4, 1.19, 0.52, -0.06);
  bx(E, '#2c7248', 0.14, 0.56, 0.5, 1.2, 1.44, 0); const door = bx(E, INK, 0.02, 0.42, 0.34, 1.12, 1.39, 0);
  const S0 = grp(R), base = grp(S0), feet = [-0.2, 0.3].map((x) => ball(S0, G3, 0.11, x, 0.065, 0.2, 1.4, 0.65, 1));
  bx(base, G2, 0.74, 0.11, 0.56, 0.06, 0.16, 0);
  const pivot = [-0.3, 0.22];
  const steps = [0, 1, 2, 3].map((i) => { const t = bx(S0, i % 2 ? G1 : '#4fb877', 0.32, 0.1, 0.54, 0, 0, 0), arm = [link(S0, G2, 0.035), link(S0, G2, 0.035)], lip = bx(S0, G3, 0.05, 0.11, 0.55, 0, 0, 0); return { t, arm, lip }; });
  const post = link(S0, G3, 0.04), head = grp(S0); ball(head, G3, 0.18, 0, 0, -0.03); const lens = eye(head, [0.04, 0, 0.13], 0.13);
  add(head, new THREE.ConeGeometry(0.25, 0.17, 18), G1, 0, 0.17, 0); ball(head, G3, 0.05, 0, 0.27, 0);
  const cube = prop(R), cv = grp(cube); cv.rotation.y = 0.45; bx(cv, LIT, 0.22, 0.22, 0.22, 0, 0, 0); bx(cv, '#6dffa0', 0.24, 0.06, 0.24, 0, 0, 0);
  // where the cube rests: floor, the four treads, the ledge, the door
  const stops = [[-1.08, 0.11], [-0.19, 0.53], [0.09, 0.75], [0.37, 0.97], [0.62, 1.29], [0.9, 1.29], [1.12, 1.33]];
  const when = [0.3, 0.335, 0.375, 0.415, 0.455, 0.495, 0.535, 0.575];
  return { G, tick(u) {
    const x = kf(u, [[0, -0.42], [0.03, -0.42], [0.17, 0], [0.74, 0], [0.92, -0.42], [1, -0.42]]);
    const walking = env(u, 0.03, 0.05, 0.15, 0.17) + env(u, 0.74, 0.76, 0.9, 0.92);
    S0.position.set(x, 0, 0);
    feet.forEach((f, i) => { const s = sin(u * TAU * 18 + i * Math.PI) * walking; f.position.y = 0.065 + max(0, s) * 0.09; });
    const rock = walking * sin(u * TAU * 18) * 0.045;
    base.position.y = Math.abs(rock) * 0.5 + sin(u * TAU * 4) * 0.008;
    steps.forEach((st, i) => {
      // unfold bottom first, fold top first
      const open = S(0.17 + i * 0.025, 0.22 + i * 0.025, u) - S(0.63 + (3 - i) * 0.03, 0.675 + (3 - i) * 0.03, u);
      const tx = L(0.02 + i * 0.012, -0.19 + i * 0.28, open), ty = L(0.265 + i * 0.075, 0.37 + i * 0.22, open) + base.position.y;
      st.t.position.set(tx, ty, 0); st.lip.position.set(tx - 0.14, ty, 0); st.t.rotation.z = st.lip.rotation.z = rock;
      st.arm.forEach((a, k) => place(a, [pivot[0], pivot[1] + base.position.y, k ? -0.22 : 0.22], [tx, ty, k ? -0.22 : 0.22]));
    });
    // the lamp: watches the cube, looks round, then leads the way out
    const hx = -0.36, hy = 0.82 + env(u, 0.18, 0.28, 0.6, 0.68) * 0.34 + base.position.y;
    place(post, [-0.3, 0.2 + base.position.y, 0.28], [hx, hy, 0.3]); head.position.set(hx, hy, 0.3);
    head.rotation.z = kf(u, [[0, 0], [0.57, 0], [0.6, 0.25], [0.66, -0.25], [0.72, 0], [1, 0]]);
    const lx = kf(u, [[0, -1], [0.03, -1], [0.1, 1], [0.17, -1], [0.28, -0.9], [0.34, 0.4], [0.5, 1], [0.58, 1], [0.61, -1], [0.66, 1], [0.7, -0.2], [0.76, -1], [1, -1]]);
    const ly = kf(u, [[0, -0.6], [0.17, -0.8], [0.34, -0.2], [0.5, 0.3], [0.58, 0.2], [0.7, -0.3], [0.76, 0], [0.92, -0.6], [1, -0.6]]);
    lens.look(lx, ly, blink(u, 9, 0.12, 0.62, 0.95));
    // the cube hops up and goes in at the door
    let p = stops[0];
    for (let i = 1; i < stops.length; i++) { const k = S(when[i - 1], when[i - 1] + 0.035, u); if (k > 0) p = [L(stops[i - 1][0], stops[i][0], k), L(stops[i - 1][1], stops[i][1], k) + sin(Math.PI * k) * 0.14]; }
    const fresh = S(0.92, 0.98, u), size = u > 0.85 ? fresh : 1 - S(0.57, 0.61, u);
    const at = u > 0.85 ? stops[0] : p;
    cube.position.set(at[0], at[1] + bump(u, 0.24, 0.29) * 0.14 + (u < 0.3 ? Math.abs(sin(u * TAU * 3)) * 0.02 : 0), u > 0.85 || u < 0.3 ? 0.2 : L(0.2, 0, S(0.3, 0.335, u)));
    cube.scale.setScalar(max(0.001, size)); cube.visible = size > 0.02;
  } };
}
sketch('folding-stair-firmware', stair, 1.12, 0.88, 0, 9);

// ================= firmware: The Fast Shadow
function shadow() {
  const { G, R } = stage();
  const STONE = '#35583f', STONE2 = '#24402d', SH = '#173524', PALE_G = '#f0fff4', PIN = '#d5e8dc';
  const back = prop(R); bx(back, '#86c79b', 2.66, 1.42, 0.04, 0, 0.71, -0.36); bx(back, '#2c4a36', 2.66, 0.06, 0.8, 0, -0.03, 0);
  const pads = [-0.02, 0.45, 0.92].map((x) => own(bx(back, '#173a27', 0.36, 0.05, 0.4, x, 0.02, 0.1)));
  /** one chip outline: body, a notch at the top, four pins down each side, two stubby ones to walk on */
  const chip = (p, c, pin, notch, d) => {
    const g = grp(p), body = grp(g);
    const parts = [bx(body, c, 0.48, 0.74, d, 0, 0.57, 0), add(body, new THREE.CircleGeometry(0.11, 18, Math.PI, Math.PI), notch, 0, 0.942, d / 2 + 0.006)];
    const pins = [];
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const y = 0.33 + i * 0.165; pins.push(bx(body, pin, 0.14, 0.075, d * 0.6, s * 0.3, y, 0), bx(body, pin, 0.07, 0.12, d * 0.6, s * 0.37, y - 0.025, 0)); }
    const legs = [-0.13, 0.13].map((x) => { const l = grp(g, x, 0, 0); bx(l, pin, 0.09, 0.22, d * 0.6, 0, 0.13, 0); bx(l, pin, 0.17, 0.07, d * 0.8, 0.03, 0.035, 0); return l; });
    return { g, body, legs, parts, pins };
  };
  const C = chip(R, STONE, PIN, STONE2, 0.2);
  const lids_ = [-0.1, 0.1].map((x) => { const e = grp(C.body, x, 0.62, 0.11); ball(e, '#c9e8d2', 0.075, 0, 0, 0, 1, 1, 0.4); const q = ball(e, INK, 0.038, 0.012, -0.012, 0.03); const lid = bx(e, STONE2, 0.18, 0.06, 0.05, 0, 0.055, 0.035); return { e, q, lid }; });
  const mouth = bx(C.body, INK, 0.14, 0.03, 0.02, 0, 0.42, 0.11);
  const sweat = [0, 1].map(() => ball(prop(R), '#7fd8ff', 0.06, 0, 0, 0, 0.8, 1.3, 0.8));
  // its shadow: the very same outline, flat
  const Wg = prop(R), sh = chip(Wg, SH, SH, '#86c79b', 0.03);
  const mats = own(sh.parts[0]).material; [sh.parts[0], ...sh.pins, ...sh.legs.flatMap((l) => l.children)].forEach((o) => (o.material = mats));
  const eyes = [-0.11, 0.12].map((x) => eye(sh.body, [x, 0.62, 0.03], 0.115));
  const lines = [0, 1, 2, 3].map((i) => { const g = grp(prop(R), 0, 0.25 + i * 0.22, 0.12); bx(g, WH, 0.42 - (i % 2) * 0.12, 0.04, 0.02, -0.21, 0, 0); return g; });
  const dust = [0, 1, 2].map(() => ball(prop(R), '#e8fff0', 0.09, 0, 0, 0));
  return { G, tick(u) {
    // one laboured step: lift, hang there straining, and at last put it down; later it shuffles back
    const lift = S(0.3, 0.38, u) * (1 - S(0.66, 0.7, u)), go = S(0.36, 0.68, u) - S(0.86, 0.98, u), strain = env(u, 0.32, 0.38, 0.62, 0.66);
    const x = -0.82 + 0.3 * go;
    C.g.position.set(x, 0, 0); C.g.rotation.z = -0.16 * lift + 0.015 * sin(u * TAU * 40) * strain;
    C.g.position.y = 0.05 * lift;
    C.legs[1].position.set(0.13 + 0.14 * lift, 0.14 * lift, 0); C.legs[0].position.set(-0.13 - 0.04 * lift, 0, 0);
    C.body.scale.set(1 + 0.04 * bump(u, 0.67, 0.73), 1 + 0.008 * sin(u * TAU * 3) - 0.08 * bump(u, 0.67, 0.73), 1);
    lids_.forEach(({ e, q, lid }) => { e.scale.y = blink(u, 8, 0.08, 0.8) * (1 - 0.55 * strain); lid.position.y = L(0.045, 0.08, env(u, 0.22, 0.27, 0.34, 0.38)); q.position.x = 0.012 + 0.022 * env(u, 0.18, 0.24, 0.8, 0.86); });
    mouth.scale.set(1 - 0.35 * strain, 1 + 2.2 * strain, 1);
    sweat.forEach((o, i) => { const p = (u * 12 + i / 2) % 1, k = strain * sin(Math.PI * p), s = i ? 1 : -1; o.position.set(x + s * (0.42 + 0.14 * p), 1.02 - 0.3 * p, 0.15); size(o, k); });
    dust.forEach((o, i) => { const k = bump(u, 0.67, 0.78); o.position.set(x + 0.3 + 0.18 * i + 0.1 * S(0.67, 0.78, u), 0.08 + 0.05 * i, 0.2); size(o, k * (1 - i * 0.2)); });
    // the shadow: on the wall behind; peels off, pales, dashes over three lamps, waits, whips home
    const off = S(0.12, 0.22, u) - S(0.82, 0.88, u);
    const run = kf(u, [[0, 0], [0.28, 0], [0.31, -0.08], [0.41, 1], [0.76, 1], [0.84, 0]]);
    const home = x + L(0.26, 0.8, off), sx = L(home, 0.94, max(0, run)) + Math.min(0, run);
    const fast = bump(u, 0.31, 0.41) + bump(u, 0.76, 0.84);
    Wg.position.set(sx, L(0.14, 0.02, off) + 0.14 * bump(u, 0.12, 0.22) + 0.06 * fast, L(-0.32, 0.12, off));
    Wg.scale.set(1 + 0.25 * fast, 1 - 0.14 * fast + 0.1 * bump(u, 0.41, 0.46), 1);
    Wg.rotation.z = (u < 0.6 ? -0.28 : 0.28) * fast;
    mats.color.set(SH).lerp(new THREE.Color(PALE_G), S(0.14, 0.22, u) - S(0.81, 0.87, u));
    const tap = env(u, 0.48, 0.5, 0.64, 0.66);
    sh.legs[1].position.y = tap * Math.abs(sin(u * TAU * 24)) * 0.12; sh.legs[0].position.y = 0.08 * fast * Math.abs(sin(u * TAU * 40));
    const lx = kf(u, [[0, 0], [0.22, -1], [0.28, 1], [0.43, 1], [0.47, -1], [0.66, -1], [0.7, 0.3], [0.73, -1], [0.82, 0], [1, 0]]);
    const open = S(0.15, 0.2, u) - S(0.82, 0.86, u);
    eyes.forEach((e) => { e.look(lx, -0.1); size(e.e, open); e.e.scale.y *= blink(u, 8, 0.55, 0.71); });
    lines.forEach((g, i) => { const k = bump(u, 0.31, 0.45) + bump(u, 0.76, 0.86), dir = u < 0.6 ? 1 : -1; g.position.x = sx - dir * (0.36 + 0.03 * (i % 2)); g.rotation.y = dir > 0 ? 0 : Math.PI; size(g, k * 1.1); });
    pads.forEach((p, i) => mix(p, '#173a27', '#eaff9a', env(u, [0.33, 0.36, 0.39][i], [0.35, 0.38, 0.41][i], 0.76, 0.82)));
  } };
}
sketch('quick-shadow-firmware', shadow, 1.14, 0.64, 0, 8);
