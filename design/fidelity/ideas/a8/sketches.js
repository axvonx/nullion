// Agent 8's critters: rough models. Creatures face +x. Everything moves by continuous values of u.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared helpers
const PI = Math.PI, abs = Math.abs, lerp = (a, b, k) => a + (b - a) * k;
const E = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u)); // up over a..b, down over c..d
const blink = (u, ...at) => 1 - at.reduce((s, a) => s + E(a - 0.03, a, a, a + 0.03, u), 0);
const zero = (k) => max(1e-4, k);
const loose = (o) => { o.userData.detached = true; return o; }; // meant to come apart
const scenery = loose;
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh.material; }; // a colour that can blend
const blend = (mat, a, b, k) => mat.color.set(a).lerp(new THREE.Color(b), k);
const V = (a) => new THREE.Vector3(...a);
// an eye that shuts by closing: returns set(open 0..1)
function eye(p, x, y, z, r, s = Math.sign(z) || 1, lid = INK) {
  const g = grp(p, x, y, z), o = grp(g); ball(o, '#fff6d8', r, 0, 0, 0); ball(o, INK, r * 0.58, r * 0.45, 0.01, s * r * 0.62);
  const shut = grp(g); tube(shut, lid, [[-r, 0.01, s * r * 0.8], [0, -r * 0.35, s * r * 1.08], [r, 0.01, s * r * 0.8]], r * 0.22);
  const set = (k) => { o.scale.y = max(0.1, k); o.scale.z = 0.7 + 0.3 * k; shut.scale.setScalar(zero(1 - k * 1.6)); };
  set(1); return set;
}
const seg = (p, c, a, b, r, r2 = r) => { rod(p, c, a, b, r, r2); ball(p, c, r, ...a); ball(p, c, r2, ...b); };
// a limb that stays joined to both of its ends: set(a, b)
function limb(p, c, r, r2 = r) {
  const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), ea = ball(p, c, r, 0, 0, 0), eb = ball(p, c, r2, 0, 0, 0), up = new THREE.Vector3(0, 1, 0);
  return (a, b) => { const A = V(a), d = V(b).sub(A), len = d.length(); o.position.copy(A).addScaledVector(d, 0.5); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); ea.position.set(...a); eb.position.set(...b); };
}
// a walking foot after distance d: planted (moving back under the body) for `duty` of a stride L, then lifted forward
function gait(d, off, L, h = 0.1, duty = 0.6) {
  const p = (((d / L + off) % 1) + 1) % 1, a = (L * duty) / 2;
  if (p < duty) return { x: a - 2 * a * (p / duty), y: 0 };
  const q = (p - duty) / (1 - duty); return { x: -a + 2 * a * (0.5 - 0.5 * cos(PI * q)), y: h * sin(PI * q) };
}

// ---- the impossible anatomy. These stages are turned to face the camera, so a model's own x is the picture's left to right.
const facing = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; };
const cyl = (p, c, r, len, x, y, z, r2 = r, n = 20) => add(p, new THREE.CylinderGeometry(r2, r, len, n), c, x, y, z);
const ring = (p, c, R, r, x, y, z, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);

// ---- meerkats: telescoping tubes with lamps for heads, all four beams needed to open one shutter
function meerkats() {
  const { G, R } = facing(), tan = '#d99b52', pale = '#f3ddaa', dark = '#4a2a1c', steel = '#8b8b98';
  const SY = 1.55, at = [-1.4, -0.78, 0.78, 1.4], target = [[-0.2, 0.2], [-0.2, -0.2], [0.2, -0.2], [0.2, 0.2]], HI = [1.3, 0.72, 0.72, 1.3];
  loose(bx(R, '#8a6a42', 3.35, 0.3, 0.75, 0, -0.15, 0));
  // the shutter: a ring on a post, four quarter blades, something bright turning behind them
  loose(rod(R, steel, [0, 0, -0.2], [0, SY - 0.5, -0.2], 0.08));
  loose(ring(R, steel, 0.5, 0.075, 0, SY, -0.12)); const back = loose(cyl(R, '#141828', 0.48, 0.05, 0, SY, -0.2)); back.rotation.x = PI / 2;
  const core = grp(R, 0, SY, -0.1); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; loose(rod(core, i % 2 ? '#7ff0ff' : '#ffffff', [0, 0, 0], [cos(a) * 0.4, sin(a) * 0.4, 0], 0.07, 0.015)); }
  loose(ball(core, '#ffffff', 0.13, 0, 0, 0));
  const blades = [[PI / 2, -1, 1], [PI, -1, -1], [1.5 * PI, 1, -1], [0, 1, 1]].map(([from, sx, sy]) => { const g = grp(R, 0, SY, 0); const q = add(g, new THREE.CircleGeometry(0.45, 16, from, PI / 2), '#aab3cc'); loose(q); const lamp = own(loose(ball(g, '#4a5066', 0.085, sx * 0.19, sy * 0.19, 0.02, 1, 1, 0.5))); for (const a of [from, from + PI / 2]) loose(rod(g, dark, [0, 0, 0.012], [cos(a) * 0.45, sin(a) * 0.45, 0.012], 0.022)); return { g, sx, sy, lamp }; });
  const K = at.map((x, k) => {
    const socket = loose(ring(R, steel, 0.23, 0.075, x, 0.02, 0)); socket.rotation.x = PI / 2; loose(cyl(R, INK, 0.21, 0.02, x, 0.005, 0));
    const g = grp(R, x, 0, 0), tubes = [0.19, 0.145, 0.105].map((r, i) => { const t = grp(g); cyl(t, tan, r, 1, 0, 0, 0); const band = grp(t); cyl(band, i % 2 ? dark : pale, r + 0.025, 0.09, 0, 0, 0); return { t, band }; });
    const H = grp(g), face = grp(H); ball(face, tan, 0.23, 0, 0, 0, 1.05, 1, 1);
    const hood = cyl(face, dark, 0.19, 0.14, 0.2, 0, 0, 0.21); hood.rotation.z = -PI / 2;
    const lens = own(ball(face, '#6a5a40', 0.165, 0.25, 0, 0, 0.55, 1, 1)); const lid = grp(face, 0.3, 0, 0); ball(lid, INK, 0.06, 0.04, 0, 0, 0.5, 1, 1);
    for (const s of [-1, 1]) { ball(face, dark, 0.085, -0.04, 0.21, s * 0.13, 0.7, 1, 1); ball(face, dark, 0.1, 0.13, 0.06, s * 0.17, 1.2, 0.8, 0.5); }
    const beam = add(R, new THREE.CylinderGeometry(0.085, 0.035, 1, 8), '#ffe870'); beam.userData.detached = true;
    return { x, g, tubes, H, face, lens, lid, beam };
  });
  const UP = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0), D = new THREE.Vector3(), A = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), qy = new THREE.Quaternion();
  return { G, tick(u) {
    const open = S(0.58, 0.65, u) * (1 - S(0.76, 0.82, u));
    K.forEach((M, k) => {
      const t = 0.03 + [0, 2, 3, 1][k] * 0.11, up = S(t, t + 0.09, u), down = S(0.83, 0.9, u), r = up * (1 - down), over = 0.1 * E(t + 0.06, t + 0.1, t + 0.1, t + 0.15, u);
      const h = lerp(0.2, HI[k], r) + over + 0.012 * sin(u * TAU * 7 + k * 2);
      const seg3 = (h - 0.05) / 3 + 0.06;
      M.tubes.forEach(({ t: tb, band }, i) => { const top = (h * (i + 1)) / 3, len = seg3 + 0.04; tb.position.set(0, top - len / 2, 0); tb.children[0].scale.y = len; band.position.y = len / 2 - 0.04; });
      M.H.position.set(0, h + 0.14, 0);
      const aim = S(t + 0.1, t + 0.15, u) * (1 - S(0.79, 0.83, u));
      A.set(M.x, h + 0.14, 0); D.set(target[k][0], SY + target[k][1], 0.04).sub(A); const dist = D.length(); D.normalize();
      qb.setFromUnitVectors(X, D); if (D.x < 0) qb.setFromAxisAngle(UP, PI).premultiply(qa.setFromUnitVectors(D.clone().set(-1, 0, 0), D));
      const scan = sin(PI * S(t + 0.06, t + 0.11, u)); qy.setFromAxisAngle(UP, -PI / 2 + 0.9 * scan * (k % 2 ? 1 : -1) + 0.08 * sin(u * TAU * 3 + k));
      M.H.quaternion.copy(qy).slerp(qb, aim);
      const on = S(t + 0.13, t + 0.16, u) * (1 - S(0.77, 0.8, u));
      blend(M.lens, '#6a5a40', '#fff6a0', on); M.lid.scale.setScalar(zero(1 - on));
      const reach = S(t + 0.13, t + 0.17, u) * (1 - S(0.77, 0.81, u)), L = max(1e-4, (dist - 0.3) * reach), thick = zero(S(0, 0.15, reach) * (1 + 0.08 * sin(u * TAU * 30 + k)));
      M.beam.position.copy(A).addScaledVector(D, 0.3 + L / 2); M.beam.quaternion.setFromUnitVectors(UP, D); M.beam.scale.set(thick, L, thick);
      const b = blades[k]; blend(b.lamp, '#4a5066', '#ffe23a', S(t + 0.16, t + 0.18, u) * (1 - S(0.79, 0.83, u)));
      const jolt = 0.02 * E(t + 0.16, t + 0.175, t + 0.18, t + 0.2, u);
      b.g.position.set(b.sx * (0.34 * open + jolt), SY + b.sy * (0.34 * open + jolt), 0.03);
    });
    core.rotation.z = -TAU * 1.5 * S(0.58, 0.82, u); core.scale.setScalar(0.75 + 0.45 * open);
  } };
}

// ---- magpie: tweezers for a beak, a watch case for a belly; three minute marks go in and the lid snaps shut
function magpie() {
  const { G, R } = facing(), k = '#39406e', blue = '#2f8ae8', w = '#f4f1e6', gold = '#ffb628', silver = '#c8d2e4';
  const DX = 1.0, DY = 1.05, DR = 0.6, Z = 1.22; R.position.set(0.06, 0, 0.1);
  const dial = loose(cyl(R, '#56679c', 0.74, 0.06, DX, DY, -0.36, 0.74, 40)); dial.rotation.x = PI / 2; loose(ring(R, '#c8d2e4', 0.74, 0.07, DX, DY, -0.33));
  loose(rod(R, silver, [DX, DY, -0.28], [DX + 0.36, DY + 0.5, -0.28], 0.035)); loose(ball(R, silver, 0.08, DX, DY, -0.28)); loose(bx(R, '#6c7088', 0.7, 0.1, 0.4, DX, 0.05, -0.36)); loose(rod(R, '#6c7088', [DX, 0.05, -0.36], [DX, DY - 0.72, -0.36], 0.07));
  const angs = [2.36, 2.75, 3.14], spot = angs.map((a) => [DX + cos(a) * DR, DY + sin(a) * DR, 0.02]);
  const marks = spot.map((p, i) => { const q = loose(bx(R, gold, 0.23, 0.1, 0.07, ...p)); q.rotation.z = angs[i]; return q; });
  for (const a of [0.3, 0.9, 1.5, 1.95, 3.6, 4.3, 5.2, 5.9]) { const q = loose(bx(R, gold, 0.14, 0.06, 0.04, DX + cos(a) * DR, DY + sin(a) * DR, -0.3)); q.rotation.z = a; }
  const P = grp(R, -0.62, 0, 0), B = grp(P, 0, 0.66, 0); P.scale.setScalar(Z);
  ball(B, k, 0.33, -0.04, 0, -0.02, 1.2, 1.05, 0.85); ball(B, w, 0.26, -0.1, -0.1, -0.02, 1.2, 0.8, 1); ball(B, w, 0.14, -0.3, 0.1, 0.2, 1.5, 0.7, 0.6);
  const tail = grp(B, -0.34, 0.05, -0.05); seg(tail, k, [0, 0, 0], [-0.3, 0.2, 0], 0.09, 0.075); const tip = grp(tail, -0.3, 0.2, 0); seg(tip, blue, [0, 0, 0], [-0.22, 0.26, 0], 0.085, 0.045);
  const wing = grp(B, -0.18, 0.14, 0.24); ball(wing, blue, 0.17, -0.19, -0.02, 0, 1.5, 0.65, 0.3); ball(wing, k, 0.09, -0.4, -0.05, 0, 1.6, 0.5, 0.3);
  // the belly: a watch case standing proud of the body, facing us
  const C = grp(B, -0.02, -0.08, 0.3); C.scale.setScalar(0.78); const face = cyl(C, '#e8f4ff', 0.3, 0.09, 0, 0, -0.02); face.rotation.x = PI / 2; ring(C, gold, 0.3, 0.055, 0, 0, 0.035); ring(C, gold, 0.07, 0.025, 0, 0.39, 0);
  const slots = [-0.16, 0, 0.16].map((y) => [0, y, 0.07]);
  const held = slots.map((p) => loose(bx(C, gold, 0.34, 0.085, 0.06, ...p)));
  const hinge = grp(C, -0.33, 0, 0.09), lid = grp(hinge, 0.33, 0, 0); ring(lid, gold, 0.3, 0.05, 0, 0, 0); const glass = cyl(lid, '#9fc8f0', 0.28, 0.035, 0, 0, 0); glass.rotation.x = PI / 2; for (const [x, y, l] of [[-0.08, 0.07, 0.24], [0.01, 0.01, 0.13]]) { const q = bx(lid, '#ffffff', l, 0.035, 0.012, x, y, 0.025); q.rotation.z = 0.75; } rod(hinge, gold, [0, -0.08, 0], [0, 0.08, 0], 0.035);
  const H = grp(B, 0.34, 0.48, 0.05); ball(H, k, 0.24, 0, 0, 0); ball(H, w, 0.12, 0.05, -0.13, 0.08);
  const eyes = [-1, 1].map((s) => eye(H, 0.09, 0.06, s * 0.17, 0.08, s, w));
  const prongs = [-1, 1].map((s) => { const g = grp(H, 0.17, -0.02 + s * 0.05, 0); rod(g, '#eef4ff', [0, s * 0.01, 0], [0.3, s * 0.035, 0], 0.045, 0.036); rod(g, '#eef4ff', [0.3, s * 0.035, 0], [0.52, -s * 0.04, 0], 0.036, 0.016); ball(g, silver, 0.06, 0.02, 0, 0); return { g, s }; });
  const neck = limb(B, k, 0.15, 0.13);
  const legs = [-1, 1].map((s) => { const hip = [-0.06, 0.4, s * 0.14 - 0.02]; return { s, up: limb(P, '#8a8494', 0.035), lo: limb(P, '#8a8494', 0.033), toe: bx(P, '#8a8494', 0.22, 0.045, 0.09, 0, 0, 0) }; });
  const marktmp = new THREE.Vector3();
  // where the head must be for the tweezer tips to sit on a point (in the bird's own frame)
  const at = (x, y, z, rz) => [x - cos(rz) * 0.67, y - sin(rz) * 0.67, z, rz];
  const REST = [0.3, 0.52, 0.05, -0.05], PICK = spot.map(([x, y]) => at((x + 0.62) / Z, y / Z - 0.66, 0.06, y > 1.35 ? 0.2 : y > 1.15 ? 0 : -0.3)), DROP = [-0.06, 0.6, 0.48, -1.35];
  const T = [0.04, 0.24, 0.44];
  const K = [[0, REST]]; T.forEach((t, i) => { K.push([t, i ? DROP : REST], [t + 0.07, PICK[i]], [t + 0.1, PICK[i]], [t + 0.17, DROP]); }); K.push([0.66, DROP], [0.73, REST], [1, REST]);
  const pose = (u) => { let i = 1; while (i < K.length - 1 && u > K[i][0]) i++; const [a, A] = K[i - 1], [b, Bb] = K[i], f = S(a, b, u); return A.map((v, j) => lerp(v, Bb[j], f)); };
  return { G, tick(u) {
    const h = pose(u), proud = E(0.66, 0.72, 0.84, 0.9, u), br = sin(u * TAU * 7);
    B.position.y = 0.66 + 0.012 * br + 0.04 * proud; B.rotation.z = 0.05 * proud; B.scale.set(1, 1 + 0.012 * br, 1);
    H.position.set(h[0], h[1] + 0.008 * br + 0.04 * proud, h[2]); H.rotation.set(0, -0.35 * proud, h[3] + 0.18 * proud);
    neck([0.14, 0.12, 0], [H.position.x, H.position.y, H.position.z]);
    // tweezers gape before a pluck, pinch on it, and open over the case
    let gape = 0.1; T.forEach((t) => { gape += 0.2 * E(t + 0.02, t + 0.06, t + 0.07, t + 0.085, u) + 0.2 * E(t + 0.155, t + 0.17, t + 0.18, t + 0.2, u); });
    prongs.forEach(({ g, s }) => { g.rotation.z = s * (gape - 0.08) * 0.7; });
    eyes.forEach((set) => set(blink(u, 0.02, 0.6, 0.93) * (1 - 0.6 * E(0.74, 0.77, 0.83, 0.86, u))));
    hinge.rotation.y = -2.0 * (1 - S(0.67, 0.71, u) + S(0.9, 0.95, u));
    wing.rotation.set(0, 0, 0.12 * sin(u * TAU * 4) - 0.55 * proud);
    tail.rotation.z = 0.1 * sin(u * TAU * 4) + 0.2 * E(0.68, 0.73, 0.76, 0.86, u); tip.rotation.z = 0.14 * sin(u * TAU * 4 - 0.9);
    legs.forEach((l) => { const hip = [-0.06, B.position.y - 0.24, l.s * 0.13], foot = [0.0, 0.035, l.s * 0.16], knee = [-0.11, (hip[1] + foot[1]) / 2, l.s * 0.15]; l.up(hip, knee); l.lo(knee, foot); l.toe.position.set(foot[0] + 0.07, 0.022, foot[2]); });
    G.updateMatrixWorld(true);
    marks.forEach((m0, i) => {
      const t = T[i], grab = S(t + 0.075, t + 0.095, u), drop = S(t + 0.17, t + 0.21, u);
      // the tweezer tips, in the stage's frame
      marktmp.set(0.67, 0, 0); H.localToWorld(marktmp); R.worldToLocal(marktmp);
      if (u < t + 0.17) { m0.position.set(lerp(spot[i][0], marktmp.x, grab), lerp(spot[i][1], marktmp.y, grab), lerp(spot[i][2], marktmp.z, grab)); m0.scale.setScalar(1 + 0.25 * E(t + 0.05, t + 0.08, t + 0.1, t + 0.13, u)); }
      else if (u < 0.82) { m0.scale.setScalar(zero(1 - S(0, 0.6, drop))); m0.position.y -= 0.0; }
      else { m0.position.set(...spot[i]); m0.scale.setScalar(zero(S(0.84 + i * 0.03, 0.9 + i * 0.03, u))); }
      m0.rotation.z = lerp(angs[i], PI, grab) * (u < 0.82 ? 1 : 0) + (u < 0.82 ? 0 : angs[i]);
      held[i].scale.setScalar(zero(S(t + 0.17, t + 0.2, u) * (1 - S(0.74, 0.8, u)) * (1 + 0.4 * E(t + 0.18, t + 0.2, t + 0.21, t + 0.24, u))));
      held[i].position.y = slots[i][1] + 0.12 * (1 - S(t + 0.17, t + 0.21, u));
    });
  } };
}

// ---- water bears. Constant: mint body in plump creased segments, eight stubby clawed legs, a blunt tube mouth, bead eyes, no ears.
// Curls by drawing itself into a ridged barrel that still shows its mouth dimple and claw tips.
const MINT = '#66d9b8', MINT2 = '#3fae96', CREASE = '#23705f';
function bear(p, n, r, step) {
  const g = grp(p), C = -((n - 1) * step) / 2, roll = grp(g, C, r + 0.12, 0), body = grp(roll, -C, 0, 0), legs = [];
  const segs = []; for (let i = 0; i < n; i++) segs.push(ball(body, MINT, r * (i === 0 || i === n - 1 ? 0.98 : 1.06), -i * step, 0, 0, 0.72, 1, 1));
  const creases = []; for (let i = 0; i < n - 1; i++) { const t = add(body, new THREE.TorusGeometry(r * 0.86, r * 0.075, 6, 24), CREASE, -(i + 0.5) * step, 0, 0); t.rotation.y = PI / 2; creases.push(t); }
  const H = grp(body, r * 0.9, -r * 0.04, 0); ball(H, MINT, r * 0.78, 0, 0, 0); rod(H, MINT, [r * 0.45, -r * 0.12, 0], [r * 1.14, -r * 0.24, 0], r * 0.4, r * 0.34);
  const lip = add(H, new THREE.TorusGeometry(r * 0.26, r * 0.11, 8, 16), MINT2, r * 1.15, -r * 0.242, 0); lip.rotation.y = PI / 2; ball(H, INK, r * 0.2, r * 1.11, -r * 0.235, 0, 0.6, 1, 1);
  const eyes = [-1, 1].map((s) => { const q = grp(H, r * 0.36, r * 0.2, s * r * 0.64); ball(q, INK, r * 0.19, 0, 0, 0); ball(q, '#ffffff', r * 0.07, r * 0.09, r * 0.08, s * r * 0.14); return (k) => { q.scale.y = max(0.18, k); }; });
  const hc = r + 0.12, drop = hc - r * 0.5 - 0.055;
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const x = -(i / 3) * step * (n - 1) + (s < 0 ? step * 0.4 : 0), q = grp(body, x, -r * 0.5, s * r * 0.66);
    seg(q, MINT2, [0, 0, 0], [0.02, -drop, s * r * 0.62], r * 0.34, r * 0.24);
    for (const d of [-1, 0, 1]) tube(q, PALE, [[0.02 + r * 0.08, -drop, s * r * 0.68 + d * r * 0.13], [0.02 + r * 0.32, -drop + 0.004, s * r * 0.76 + d * r * 0.23], [0.02 + r * 0.44, -drop - 0.042, s * r * 0.8 + d * r * 0.27]], r * 0.065);
    legs.push({ q, x, i, s }); }
  const barrel = grp(roll); { const R = r * 1.14; const c = add(barrel, new THREE.CylinderGeometry(R, R, r * 1.5, 24), MINT, 0, 0, 0); c.rotation.z = PI / 2;
    for (const x of [-0.75, 0.75]) ball(barrel, MINT, R, x * r, 0, 0, 0.42, 1, 1);
    for (const x of [-0.72, -0.24, 0.24, 0.72]) { const t = add(barrel, new THREE.TorusGeometry(R, r * 0.085, 6, 28), CREASE, x * r, 0, 0); t.rotation.y = PI / 2; }
    const d = add(barrel, new THREE.TorusGeometry(r * 0.25, r * 0.09, 8, 16), MINT2, r * 1.23, -r * 0.1, 0); d.rotation.y = PI / 2; ball(barrel, INK, r * 0.19, r * 1.19, -r * 0.1, 0, 0.6, 1, 1);
    for (const x of [-0.48, 0, 0.48]) for (const s of [-1, 1]) { const a = 0.62, y = -sin(a) * R, z = s * cos(a) * R; ball(barrel, MINT2, r * 0.2, x * r, y, z); for (const k of [-1, 1]) tube(barrel, PALE, [[x * r + k * r * 0.07, y, z + s * r * 0.14], [x * r + k * r * 0.14 + r * 0.12, y - r * 0.08, z + s * r * 0.24], [x * r + k * r * 0.16 + r * 0.14, y - r * 0.22, z + s * r * 0.2]], r * 0.05); } }
  barrel.scale.setScalar(1e-4);
  return { g, roll, C, eyes,
    // d = distance walked, c = curled 0..1, L = stride
    pose(u, d, c, L) {
      const br = 0.03 * sin(u * TAU * 9), full = S(0.55, 0.95, c), k = S(0, 0.75, c);
      barrel.scale.setScalar(zero(full));
      segs.forEach((o, i) => { o.position.x = lerp(-i * step, C - (i - (n - 1) / 2) * r * 0.36, k); o.position.y = (1 - c) * 0.02 * sin((d / L) * TAU - i * 1.3) + br * r * (1 - c); o.scale.set(lerp(0.72, 0.55, k), 1 + br - 0.08 * k, 1 + br * 0.5 - 0.08 * k); });
      creases.forEach((t, i) => { t.position.set((segs[i].position.x + segs[i + 1].position.x) / 2, (segs[i].position.y + segs[i + 1].position.y) / 2, 0); });
      H.position.set(lerp(r * 0.9, C + r * 0.2, k), lerp(-r * 0.04, -0.03, k) + (1 - c) * 0.015 * sin((d / L) * TAU + 0.6), 0); H.scale.setScalar(lerp(1, 0.8, k)); H.rotation.z = (1 - c) * 0.07 * sin(u * TAU * 5) - 0.12 * E(0, 0.5, 0.5, 1, c);
      eyes.forEach((set) => set((1 - S(0.35, 0.8, c)) * blink(u, 0.08, 0.9)));
      legs.forEach((l) => { const f = gait(d, (l.i % 2) * 0.5 + (l.s > 0 ? 0.25 : 0), L, r * 0.3); l.q.position.set(lerp(l.x + f.x, C + (l.x - C) * 0.3, k), -r * 0.5 + lerp(f.y, r * 0.3, k), l.s * r * lerp(0.66, 0.3, k)); l.q.scale.setScalar(zero(1 - k)); });
    } };
}
function bearSmram() {
  const G = new THREE.Group(), r = 0.27, B = bear(G, 4, r, 0.2), XA = -0.76, XB = -0.27, XD = 1.1, L = (XB - XA) / 2;
  // an open drawer box with a lid hinged on its far side
  const wood = '#9a5a30', dark = '#6a3a22', D = grp(G, XD, 0, 0);
  bx(D, wood, 0.76, 0.06, 0.82, 0, 0.03, 0); for (const z of [-0.38, 0.38]) bx(D, wood, 0.76, 0.72, 0.06, 0, 0.37, z); for (const x of [-0.36, 0.36]) bx(D, x > 0 ? dark : wood, 0.06, 0.72, 0.72, x, 0.37, 0); ball(D, '#e8c868', 0.07, 0.43, 0.32, 0);
  const hinge = grp(D, 0.4, 0.79, 0), lid = bx(hinge, dark, 0.8, 0.07, 0.84, -0.4, 0, 0);
  return { G, tick(u) {
    const curl = E(0.18, 0.26, 0.66, 0.74, u), fin = S(0.27, 0.37, u), out = S(0.53, 0.63, u), f = fin - out;
    const walk1 = S(0, 0.17, u), turn1 = S(0.76, 0.82, u), walk2 = S(0.82, 0.93, u), turn2 = S(0.93, 0.99, u);
    const d = (XB - XA) * (walk1 + walk2) + L * 0.8 * E(0.14, 0.17, 0.76, 0.82, u); // it stops with a foot in the air and carries on from there
    B.pose(u, d, curl, L);
    const cx = XA + (XB - XA) * (walk1 - walk2);
    const rest = cx + B.C, fx = S(0, 0.72, f), px = lerp(rest, XD, fx), py = lerp(r + 0.12, 0.39, S(0.6, 1, f)) + 1.18 * sin(PI * min(1, f * 1.0)) * (1 - 0.25 * S(0.6, 1, f));
    B.g.position.x = px - B.C; B.roll.position.y = py - 0.06 * E(0.22, 0.26, 0.27, 0.3, u) - 0.04 * curl * (1 - S(0, 0.1, f));
    B.roll.rotation.z = -TAU * S(0, 0.8, f);
    B.g.rotation.y = 0; const yaw = PI * (turn1 + turn2); B.g.position.x = (px - B.C) + B.C * (1 - cos(yaw)); B.g.position.z = B.C * sin(yaw); B.g.rotation.y = yaw;
    const shut = E(0.39, 0.45, 0.48, 0.53, u); hinge.rotation.z = -1.85 * (1 - shut) - 0.05 * sin(u * TAU * 40) * E(0.45, 0.46, 0.47, 0.48, u);
  } };
}
function bearKern() {
  const G = new THREE.Group(), r = 0.28, B = bear(G, 3, r, 0.22), XA = -0.62, XB = -0.3, L = (XB - XA) / 2, BX = 0.75;
  loose(bx(G, '#6c7088', 0.09, 1.5, 0.09, BX + 0.55, 0.75, -0.12)); loose(bx(G, '#6c7088', 0.64, 0.08, 0.09, BX + 0.26, 1.49, -0.12));
  const bell = grp(G, BX, 1.47, -0.12); rod(bell, '#c98a22', [0, 0, 0], [0, -0.14, 0], 0.03); add(bell, new THREE.CylinderGeometry(0.11, 0.3, 0.38, 18), '#f0b73a', 0, -0.27, 0); ball(bell, '#f0b73a', 0.12, 0, -0.09, 0); add(bell, new THREE.CylinderGeometry(0.34, 0.34, 0.06, 18), '#c98a22', 0, -0.47, 0);
  const clapper = grp(bell, 0, -0.3, 0); rod(clapper, '#7a5018', [0, 0, 0], [0, -0.32, 0], 0.035); ball(clapper, '#7a5018', 0.11, 0, -0.34, 0);
  const waves = []; for (const s of [-1, 1]) for (const R of [0.46, 0.64]) { const t = loose(add(G, new THREE.TorusGeometry(R, 0.035, 6, 16, 1.1), '#ffe58a', BX, 1.12, 0)); t.rotation.z = (s > 0 ? 0 : PI) - 0.55; waves.push({ t, R }); }
  loose(bx(G, '#4a4f68', 2.0, 0.07, 0.8, -0.3, -0.035, 0));
  const dust = [...Array(6)].map(() => loose(ball(G, '#aab6d8', 0.08, 0, 0, 0)));
  return { G, tick(u) {
    const ring = E(0.19, 0.22, 0.44, 0.58, u), swing = 0.55 * ring * sin((u - 0.19) * TAU * 10);
    bell.rotation.z = swing; clapper.rotation.z = -0.8 * ring * sin((u - 0.215) * TAU * 10);
    waves.forEach(({ t }, i) => { t.scale.setScalar(zero(E(0.2 + (i % 2) * 0.02, 0.235 + (i % 2) * 0.02, 0.42, 0.49, u) * (1 + 0.08 * sin(u * TAU * 20 - i)))); });
    const flinch = E(0.23, 0.26, 0.27, 0.3, u), curl = E(0.29, 0.38, 0.72, 0.81, u), walk1 = S(0.0, 0.2, u), turn1 = S(0.82, 0.86, u), walk2 = S(0.86, 0.95, u), turn2 = S(0.95, 0.995, u);
    B.pose(u, (XB - XA) * (walk1 + walk2), curl, L);
    const full = S(0.55, 0.95, curl);
    const T = [0.42, 0.52, 0.59], Hs = [0.42, 0.16]; let hop = 0, squash = 0; Hs.forEach((h, i) => { if (u > T[i] && u < T[i + 1]) hop = h * sin(PI * (u - T[i]) / (T[i + 1] - T[i])); }); T.forEach((t) => { squash += E(t - 0.014, t, t, t + 0.022, u); });
    const x = XA + (XB - XA) * (walk1 - walk2);
    B.roll.position.y = r + 0.12 + hop + 0.16 * flinch - full * (0.12 - r * 0.25) - 0.04 * squash; B.roll.rotation.z = 0.12 * flinch + 0.1 * sin((u - 0.6) * TAU * 9) * E(0.59, 0.61, 0.62, 0.7, u);
    B.roll.scale.set(1 + 0.14 * squash, 1 - 0.16 * squash, 1 + 0.07 * squash);
    const yaw = PI * (turn1 + turn2); B.g.position.set(x + B.C * (1 - cos(yaw)), 0, B.C * sin(yaw)); B.g.rotation.y = yaw;
    dust.forEach((d, i) => { const t = T[i < 4 ? 1 : 2], k = min(1, max(0, (u - t) / 0.06)), s = i % 2 ? 1 : -1; d.position.set(x + B.C + s * (0.36 + 0.26 * k + (i > 1 ? 0.06 : 0)), 0.09 + 0.1 * k + (i > 1 ? 0.05 : 0), 0.15); d.scale.setScalar(zero(sin(PI * k) * (i > 3 ? 0.8 : 1.2))); });
  } };
}

// ---- latch clam: a chained shell that opens a crack, peeks, and claps shut
function shellHalf(up) {
  const geo = new THREE.SphereGeometry(0.72, 48, 16, 0, TAU, 0, PI / 2), P = geo.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x + 0.72), rib = 1 + 0.1 * cos(a * 16) * min(1, (x + 0.72) / 0.6); P.setXYZ(i, x * rib, y * 0.62 * rib + 0.05 * cos(a * 16) * (1 - y / 0.72), z * rib); }
  geo.computeVertexNormals(); if (!up) geo.scale(1, -0.7, 1); return geo;
}
function clam() {
  const G = new THREE.Group(), C = grp(G, -0.85, 0.34, 0), shell = '#8f6ad6', lip = '#e8c8ff', iron = '#aab6c8';
  const hinge = grp(C, -0.72, 0, 0), top = grp(hinge, 0.72, 0, 0), bot = grp(C);
  add(bot, shellHalf(false), shell); add(top, shellHalf(true), shell);
  const rim = (p) => { const pts = []; for (let i = 0; i <= 48; i++) { const a = (i / 48) * TAU; pts.push([cos(a) * 0.72, 0.035 * sin(a * 9), sin(a) * 0.72]); } tube(p, lip, pts, 0.045); }; rim(top); rim(bot);
  add(bot, new THREE.CylinderGeometry(0.66, 0.66, 0.03, 32), '#2a1440', 0, -0.01, 0);
  ball(bot, '#fffbe8', 0.12, -0.15, 0.09, 0);
  const eyes = [-1, 1].map((s) => { const g = grp(bot, 0.42, 0, s * 0.3), stalk = limb(g, '#e88aa0', 0.05), e = grp(g); const set = eye(e, 0, 0, 0, 0.135, s); return { g, stalk, e, set, s }; });
  // the latch: a heavy bar hinged on the lower shell that swings up over the upper lip
  bx(bot, iron, 0.2, 0.12, 0.16, 0.8, -0.17, 0);
  const latch = grp(C, 0.9, -0.17, 0); bx(latch, '#e8c868', 0.11, 0.5, 0.22, 0, 0.2, 0); ball(latch, '#e8c868', 0.11, 0, 0.45, 0); bx(latch, '#e8c868', 0.2, 0.1, 0.22, -0.07, 0.45, 0); ball(latch, iron, 0.09, 0, 0, 0.1);
  const flash = grp(C, 1.0, 0.28, 0.2); for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.55; loose(rod(flash, '#ffffff', [cos(a) * 0.16, sin(a) * 0.16, 0], [cos(a) * 0.36, sin(a) * 0.36, 0], 0.03)); }
  // the crab that would like to get in: body on `Kb`, so it can lean back on its own planted feet
  const K = grp(G, 1.7, 0, 0.1), Kb = grp(K), red = '#f08a3a', deep = '#b8551f'; ball(Kb, red, 0.23, 0, 0.29, 0, 1.2, 0.85, 1.1);
  const keyes = [-1, 1].map((s) => { rod(Kb, deep, [-0.1, 0.42, s * 0.1], [-0.14, 0.6, s * 0.12], 0.03); return eye(Kb, -0.15, 0.64, s * 0.12, 0.085, s || 1); });
  const brows = [-1, 1].map((s) => rod(Kb, INK, [-0.19, 0.69, s * 0.05], [-0.14, 0.725, s * 0.2], 0.024));
  const klegs = []; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) klegs.push({ s, i, a: limb(K, deep, 0.035), b: limb(K, deep, 0.03) });
  const claws = [-1, 1].map((s) => { const up = limb(K, deep, 0.065, 0.055), lo = limb(K, red, 0.055, 0.05), pincer = grp(K); ball(pincer, red, 0.1, 0, 0, 0); const jaws = [-1, 1].map((t) => { const j = grp(pincer); ball(j, red, 0.09, -0.11, 0, 0, 1.6, 0.55, 0.9); return { j, t }; }); return { s, up, lo, pincer, jaws }; });
  const dust = [0, 1, 2, 3, 4, 5].map(() => loose(ball(G, '#aab6d8', 0.08, 0, 0, 0)));
  const sweat = [0, 1].map(() => loose(ball(G, '#8fe0ff', 0.065, 0, 0, 0, 0.8, 1.3, 0.8)));
  // the restart sign, right over the latch
  const again = grp(G, 0.05, 1.38, 0.2); again.rotation.y = 0.55; const spin = grp(again); loose(add(spin, new THREE.TorusGeometry(0.29, 0.07, 8, 28, TAU * 0.75), '#3fdf7a')); { const t = TAU * 0.75, c = loose(add(spin, new THREE.ConeGeometry(0.15, 0.25, 8), '#3fdf7a', 0.29 * cos(t), 0.29 * sin(t), 0)); c.rotation.z = t; }
  const P3 = [0.475, 0.555, 0.635];
  return { G, tick(u) {
    // .0-.12 gaping, crab idle far off; .13-.19 shuts; .21-.27 latch swings over by itself, flash; .29-.39 crab runs up; .40 grabs;
    // .43-.67 three great heaves; .68-.73 claws slip, it lands on its behind; .73-.80 sulks; .80-.90 restart; .84 latch drops, shell opens
    const shut = S(0.13, 0.19, u) * (1 - S(0.875, 0.945, u)), lock = S(0.21, 0.27, u) * (1 - S(0.84, 0.875, u));
    const come = S(0.29, 0.39, u), grab = S(0.385, 0.425, u) * (1 - S(0.675, 0.69, u)), slip = S(0.675, 0.725, u), sit = S(0.7, 0.735, u) * (1 - S(0.9, 0.97, u));
    const heave = P3.reduce((s, c) => s + E(c - 0.04, c - 0.008, c + 0.012, c + 0.035, u), 0), strain = grab * heave, shake = sin(u * TAU * 60) * strain;
    hinge.rotation.z = max(0.004, 0.8 * (1 - shut) + 0.012 * sin(u * TAU * 5) * (1 - shut) - 0.025 * E(0.18, 0.2, 0.2, 0.23, u));
    latch.rotation.z = -2.05 * (1 - lock) - 0.12 * E(0.265, 0.285, 0.285, 0.31, u);
    flash.scale.setScalar(zero(E(0.25, 0.275, 0.3, 0.35, u)));
    const out = 1 - S(0.09, 0.14, u) + S(0.91, 0.98, u);
    eyes.forEach((q, i) => { const k = out, x = 0.06 + 0.14 * k, y = 0.04 + 0.2 * k; q.stalk([0, 0, 0], [x, y, q.s * 0.035 * k]); q.e.position.set(x, y, q.s * 0.035 * k); q.e.scale.setScalar(zero(0.25 + 0.75 * k)); q.e.rotation.y = 0.3 * sin(u * TAU * 5 + i); q.g.scale.setScalar(zero(S(0, 0.25, k))); q.set(blink(u, 0.04, 0.99)); });
    // crab
    const walk = E(0.29, 0.31, 0.37, 0.39, u) + E(0.92, 0.94, 0.96, 0.98, u);
    const hx = lerp(1.7, 0.84, come) + 0.17 * strain - 0.03 * grab * (1 - heave);
    K.position.x = lerp(lerp(hx, 1.56, slip), 1.7, S(0.9, 0.98, u)); K.position.y = 0.025 * abs(sin(u * TAU * 40)) * walk;
    const lean = 0.2 * grab + 0.3 * strain + 0.8 * E(0.675, 0.71, 0.73, 0.77, u) + 0.25 * E(0.73, 0.77, 0.9, 0.97, u);
    Kb.rotation.z = -lean; Kb.position.set(0.012 * shake, -0.1 * sit - 0.03 * strain + 0.006 * sin(u * TAU * 8), 0); Kb.updateMatrix();
    const at = (x, y, z) => V([x, y, z]).applyMatrix4(Kb.matrix).toArray();
    klegs.forEach((l) => { const x = -0.14 + l.i * 0.14, lift = walk * max(0, sin(u * TAU * 40 + l.i * 2 + l.s)) * 0.07, skid = -0.16 * grab - 0.05 * strain * sin(u * TAU * 34 + l.i), splay = sit * (l.i - 1) * 0.08;
      const foot = [x * 2 + skid + splay, 0.035 + lift - K.position.y, l.s * 0.43], hip = at(x, 0.25, l.s * 0.14), knee = [(hip[0] + foot[0]) / 2 + x * 0.6, max(0.14, (hip[1] + foot[1]) / 2 + 0.14 + lift), l.s * 0.36]; l.a(hip, knee); l.b(knee, foot); });
    claws.forEach((c) => {
      const sh = at(-0.18, 0.31, c.s * 0.17), knob = [0.26 - K.position.x, 0.62, c.s * 0.14 - 0.1];
      const idle = at(-0.44, 0.52 + 0.05 * sin(u * TAU * 6 + c.s), c.s * 0.4), droop = at(-0.3, 0.13, c.s * 0.36), flail = at(-0.4, 0.78, c.s * 0.36);
      const free = idle.map((v, k) => lerp(v, droop[k], sit)).map((v, k) => lerp(v, flail[k], E(0.68, 0.7, 0.72, 0.75, u)));
      const tip = free.map((v, k) => lerp(v, knob[k], grab));
      const elbow = [(sh[0] + tip[0]) / 2 + 0.02, max(sh[1], tip[1]) + 0.2 * (1 - 0.85 * strain) - 0.14 * sit, (sh[2] + tip[2]) / 2 + c.s * 0.1];
      c.up(sh, elbow); c.lo(elbow, tip); c.pincer.position.set(...tip);
      c.jaws.forEach(({ j, t }) => { j.rotation.z = t * lerp(0.6 + 0.2 * sin(u * TAU * 16) * walk, 0.62, grab); });
    });
    keyes.forEach((set) => set(blink(u, 0.06, 0.55) * (1 - 0.85 * strain) * (1 - 0.45 * sit)));
    brows.forEach((o, i) => { o.scale.setScalar(zero(grab)); });
    dust.forEach((d, i) => { const c = P3[floor(i / 2)], k = min(1, max(0, (u - c + 0.02) / 0.07)), s = i % 2 ? 1 : -1; d.position.set(K.position.x - 0.5 - 0.22 * k + (i % 2) * 0.2, 0.08 + 0.2 * k, 0.1 + s * 0.4); d.scale.setScalar(zero(sin(PI * k) * 1.2)); });
    sweat.forEach((d, i) => { const f = (u * 12 + i * 0.5) % 1; d.position.set(K.position.x + 0.05 + 0.3 * f + i * 0.12, 1.05 - 0.2 * f * f + 0.1 * i, 0.1); d.scale.setScalar(zero(grab * S(0.43, 0.47, u) * sin(PI * f))); d.scale.y *= 1.3; });
    again.scale.setScalar(zero(E(0.775, 0.81, 0.9, 0.95, u))); spin.rotation.z = -TAU * 2 * S(0.78, 0.93, u);
  } };
}

// ---- dolphin: leaps one way with its right eye shut, turns under water, leaps back showing the open one
function dolphin() {
  const G = new THREE.Group(), a = '#4fa8d8', b = '#d8eef8';
  loose(bx(G, '#27364f', 3.2, 0.8, 1.75, 0, -0.4, 0));
  const foam = [-0.75, 0.75].map((x) => { const t = loose(add(G, new THREE.TorusGeometry(0.2, 0.04, 6, 20), PALE, x, 0.01, 0)); t.rotation.x = PI / 2; return t; });
  const D = grp(G), body = grp(D);
  const splash = [...Array(16)].map(() => loose(ball(G, '#d8eef8', 0.065, 0, 0, 0)));
  const prof = (x) => [x, 0.05 - 0.3 * x * x], front = grp(body), rear = grp(body, -0.2, 0.03, 0);
  for (let i = 0; i <= 14; i++) { const x = -0.55 + i * 0.072, r = 0.07 + 0.19 * Math.pow(sin(PI * min(0.93, (i + 1.8) / 16.5)), 1.3); const [px, py] = prof(x), back = x < -0.2, p = back ? rear : front, ox = back ? 0.2 : 0, oy = back ? -0.03 : 0; ball(p, a, r, px + ox, py + oy, 0, 1.2, 1, 0.85); if (i > 3 && i < 13) ball(p, b, r * 0.8, px + ox, py + oy - r * 0.34, 0, 1.2, 0.85, 0.98); }
  ball(front, a, 0.19, 0.45, 0.02, 0); rod(front, a, [0.55, -0.03, 0], [0.8, -0.11, 0], 0.085, 0.045); ball(front, a, 0.045, 0.8, -0.11, 0);
  const fin = add(front, new THREE.ConeGeometry(0.15, 0.34, 4), a, -0.08, 0.33, 0); fin.rotation.z = 0.55; fin.scale.z = 0.25;
  const flips = [-1, 1].map((s) => { const g = grp(front, 0.2, -0.14, s * 0.19); const f = ball(g, a, 0.13, -0.05, -0.08, s * 0.05, 0.6, 1.5, 0.25); f.rotation.z = -0.7; f.rotation.x = -s * 0.5; return g; });
  const fl = grp(rear, -0.4, -0.11, 0); ball(fl, a, 0.07, 0, 0, 0, 1.6, 0.8, 1); for (const s of [-1, 1]) { const q = ball(fl, a, 0.13, -0.09, 0, s * 0.12, 0.8, 0.3, 1.4); q.rotation.y = -s * 0.5; }
  const eyes = [-1, 1].map((s) => eye(front, 0.49, 0.07, s * 0.175, 0.078, s));
  const Z = (p, s) => { for (const y of [0.5, -0.5]) loose(bx(p, PALE, s, s * 0.22, 0.03, 0, y * s, 0)); const d = loose(bx(p, PALE, s * 1.25, s * 0.22, 0.03, 0, 0, 0)); d.rotation.z = 0.75; }; const zz = [0.13, 0.09].map((s) => { const g = grp(G); Z(g, s); return g; });
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, f = (u * 2) % 1, g = min(1, f / 0.68), turn = S(0.66, 0.98, f), dir = half ? -1 : 1;
    const air = sin(PI * g), x = dir * (-0.75 + 1.5 * (g * 0.7 + 0.3 * S(0, 1, g))), y = -0.37 + 1.31 * air;
    D.position.set(x, y, 0); D.rotation.set(0, PI * (half + turn), 0); body.rotation.z = 0.75 * sin(TAU * g);
    front.rotation.z = -0.06 * sin(TAU * g - 0.8); rear.rotation.z = 0.28 * sin(u * TAU * 8) * (0.45 + 0.55 * (1 - air)) - 0.2 * sin(TAU * g - 1.0); fl.rotation.z = 0.35 * sin(u * TAU * 8 - 1.1);
    flips.forEach((q) => { q.rotation.z = 0.25 * sin(u * TAU * 6) - 0.3 * air; });
    eyes[1](0.02); eyes[0](blink(u, 0.72)); // one side sleeps: the turn brings the other round
    foam.forEach((t, i) => { const at = i ? 1 : 0, near = (p) => max(0, 1 - abs((((u - p + 0.5) % 1) + 1) % 1 - 0.5) / 0.09); const k = near(at ? 0.33 : 0.0) + near(at ? 0.5 : 0.83); const w = near(at ? 0.33 : 0.0), v = near(at ? 0.5 : 0.83); t.scale.setScalar(zero(min(1.4, (w + v) * 1.3))); });
    [[0.02, -0.75], [0.335, 0.75], [0.52, 0.75], [0.835, -0.75]].forEach(([t, px], j) => { for (let i = 0; i < 4; i++) { const k = min(1, max(0, (((u - t) % 1 + 1) % 1) / 0.11)), q = splash[j * 4 + i], s = (i - 1.5) / 1.5; q.position.set(px + s * 0.45 * k, 0.03 + (0.55 - 0.2 * abs(s)) * sin(PI * k), 0.25 * (i % 2 ? 1 : -1)); q.scale.setScalar(zero(sin(PI * k) * 1.3)); } });
    zz.forEach((z, i) => { const k = E(0.08 + i * 0.03, 0.13 + i * 0.03, 0.23, 0.28, u); z.scale.setScalar(zero(k)); z.position.set(x + 0.15 + i * 0.2, y + 0.52 + i * 0.17 + 0.1 * S(0.08, 0.28, u), 0.2); });
  } };
}

// ---- snails. Constant: butter-yellow foot with a coral stripe, two tall eye stalks with big eyes
const BUTTER = '#e9d85c', CORAL = '#e8705a';
function snailBody(p) {
  const g = grp(p), F = grp(g);
  ball(F, BUTTER, 0.18, 0, 0.11, 0, 3.6, 0.65, 1.15); for (const s of [-1, 1]) tube(F, CORAL, [[-0.55, 0.12, s * 0.19], [0, 0.14, s * 0.212], [0.5, 0.12, s * 0.19]], 0.022);
  const H = grp(F, 0.56, 0.2, 0); ball(H, BUTTER, 0.2, 0, 0, 0, 1, 1.15, 0.95); tube(H, INK, [[0.19, -0.04, -0.07], [0.205, -0.08, 0], [0.19, -0.04, 0.07]], 0.016);
  const stalks = [-1, 1].map((s) => { const q = grp(H, 0.03, 0.14, s * 0.1); rod(q, BUTTER, [0, 0, 0], [0.09, 0.34, s * 0.08], 0.045, 0.035); const tip = grp(q, 0.1, 0.39, s * 0.09); const set = eye(tip, 0, 0, 0, 0.105, s); return { q, set }; });
  return { g, F, H, stalks, pose(u, lean, shutK = 1, n = 3) { stalks.forEach(({ q, set }, i) => { q.rotation.z = lean + 0.2 * sin(u * TAU * n + i * 2.2); q.rotation.x = 0.08 * sin(u * TAU * (n + 1) + i); set(shutK * blink(u, 0.2 + i * 0.01, 0.7 + i * 0.01)); }); } };
}
// glide: how far along its foot ripple it is
const ripple = (B, d) => { const c = sin(d * TAU * 3); B.F.scale.set(1 + 0.1 * c, 1 - 0.06 * c, 1); };
function coil(p, c1, c2, R) { // a flat round spiral shell
  const g = grp(p); ball(g, c1, R, 0, 0, 0, 1, 1, 0.5);
  for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 50; i++) { const f = i / 50, a = -1.2 + f * TAU * 2.2, r = R * 0.82 * (1 - f * 0.9); pts.push([cos(a) * r, sin(a) * r, s * (R * 0.5 * Math.sqrt(max(0, 1 - (r / R) ** 2)) + 0.008)]); } tube(g, c2, pts, 0.028); }
  return g;
}
function snailJit() {
  const { G, R } = facing(), Rd = 0.52, orange = '#f0903a', yellow = '#ffe86a', X0 = -0.5, X1 = 0.35, steel = '#8d97b0';
  const W = grp(R), S0 = grp(W); // S0: the whole snail
  const D = grp(S0); // the drum, which turns over: mouth on one face, walking foot on the other
  const body = cyl(D, orange, Rd, 0.5, 0, 0, 0, Rd, 32); body.rotation.x = PI / 2;
  for (const s of [-1, 1]) { ring(D, '#b8561f', Rd - 0.02, 0.045, 0, 0, s * 0.25); const pts = []; for (let i = 0; i <= 50; i++) { const f = i / 50, a = -1.2 + f * TAU * 2.1, r = 0.4 * (1 - f * 0.9); pts.push([cos(a) * r, sin(a) * r, s * 0.262]); } tube(D, yellow, pts, 0.032); }
  // face one: the pouring mouth
  const M = grp(D, 0, Rd - 0.04, 0);
  add(M, new THREE.LatheGeometry([[0.19, 0], [0.19, 0.1], [0.3, 0.26], [0.36, 0.3], [0.28, 0.29]].map(([x, y]) => new THREE.Vector2(x, y)), 28), '#c8561f');
  const melt = cyl(M, yellow, 0.26, 0.04, 0, 0.26, 0); loose(melt);
  const lidH = grp(M, -0.34, 0.31, 0), lid = grp(lidH, 0.34, 0, 0); cyl(lid, '#8a4020', 0.36, 0.07, 0, 0, 0); ball(lid, '#8a4020', 0.07, 0, 0.07, 0);
  // face two: the foot, on the opposite side of the drum's turn
  const F = grp(D, -Rd - 0.07, 0, 0);
  ball(F, BUTTER, 0.17, 0, 0, 0, 1.15, 3.35, 1.3); for (const y of [-0.34, -0.12, 0.12, 0.34]) ball(F, '#c9a83a', 0.075, -0.14, y, 0, 1, 0.75, 2.1); for (const s of [-1, 1]) tube(F, CORAL, [[0, -0.5, s * 0.19], [-0.02, 0, s * 0.228], [0, 0.5, s * 0.19]], 0.025);
  // the head rides the hub and never turns over
  const H = grp(S0, 0.78, 0, 0.12); ball(H, BUTTER, 0.2, 0, 0, 0, 1, 1.15, 0.95); tube(H, INK, [[0.19, -0.04, -0.07], [0.205, -0.08, 0], [0.19, -0.04, 0.07]], 0.016);
  const stalks = [-1, 1].map((s) => { const q = grp(H, 0.02, 0.14, s * 0.1); rod(q, BUTTER, [0, 0, 0], [0.09, 0.34, s * 0.08], 0.045, 0.035); const tp = grp(q, 0.1, 0.39, s * 0.09); const set = eye(tp, 0, 0, 0, 0.11, s); return { q, set }; });
  const neck = limb(S0, BUTTER, 0.14, 0.16); const hub = ball(S0, BUTTER, 0.12, 0, 0, 0.27, 1, 1, 0.6);
  // the tap
  const tx = X0, TY = 2.02; R.position.set(0.05, 0, -0.1);
  loose(rod(R, steel, [-1.5, 0, -0.55], [-1.5, TY, -0.55], 0.06)); loose(rod(R, steel, [-1.5, TY, -0.55], [tx, TY, 0], 0.06)); loose(ball(R, steel, 0.075, -1.5, TY, -0.55)); loose(ball(R, steel, 0.08, tx, TY, 0)); loose(rod(R, steel, [tx, TY, 0], [tx, TY - 0.2, 0], 0.09)); loose(bx(R, '#5a6478', 0.3, 0.06, 0.3, -1.5, 0.03, -0.55));
  const drops = [0, 1, 2].map(() => loose(ball(R, '#ffc23a', 0.1, 0, 0, 0, 1, 1.5, 1)));
  return { G, tick(u) {
    // .0-.22 filled from the tap; .24 lid shuts; .28-.40 turns over; .42-.82 runs out, turns, back; .84-.96 turns back over
    const over = S(0.29, 0.41, u) * (1 - S(0.84, 0.95, u)), hop = sin(PI * S(0.28, 0.42, u)) + sin(PI * S(0.83, 0.96, u));
    const c1 = S(0.43, 0.56, u), t1 = S(0.56, 0.62, u), c2 = S(0.62, 0.76, u), t2 = S(0.76, 0.82, u), x = X0 + (X1 - X0) * (c1 - c2);
    W.position.x = x; W.rotation.y = PI * (t1 + t2);
    const cy = lerp(Rd + 0.02, Rd + 0.21, over) + 0.42 * hop + 0.035 * abs(sin((c1 + c2) * PI * 5)) + 0.008 * sin(u * TAU * 8);
    D.position.set(0, cy, 0); D.rotation.z = (PI / 2) * over;
    const rain = 1 - S(0.19, 0.23, u) + S(0.955, 0.995, u), full = S(0.0, 0.2, u) * (1 - S(0.45, 0.8, u)) + S(0.99, 1, u) * 0;
    melt.scale.setScalar(zero(max(full, 0.25 * rain))); melt.position.y = 0.2 + 0.09 * full + 0.012 * sin(u * TAU * 20) * rain;
    lidH.rotation.z = 2.0 * (1 - S(0.22, 0.27, u) + S(0.94, 0.985, u));
    const creep = (c1 + c2) * TAU * 6; F.scale.set(1 + 0.1 * sin(creep), 1 + 0.06 * sin(creep) + 0.04 * sin(u * TAU * 10) * (1 - over), 1);
    F.rotation.z = 0.12 * sin(u * TAU * 12) * (1 - over);
    const hy = lerp(cy - 0.15, cy - 0.31, over), nod = E(0.2, 0.24, 0.27, 0.3, u);
    H.position.set(0.8, hy + 0.012 * sin(u * TAU * 8 + 1) - 0.05 * nod, 0.12);
    neck([0.33, cy - 0.22, 0.16], [H.position.x - 0.04, H.position.y - 0.04, 0.12]); hub.position.set(0.33, cy - 0.22, 0.17);
    const lookup = E(0.02, 0.06, 0.18, 0.22, u);
    stalks.forEach(({ q, set }, i) => { q.rotation.z = 0.5 * lookup - 0.35 * E(0.43, 0.46, 0.74, 0.78, u) + 0.14 * sin(u * TAU * 4 + i * 2); set(blink(u, 0.12 + i * 0.01, 0.66) * (1 - 0.7 * E(0.31, 0.33, 0.37, 0.4, u))); });
    drops.forEach((d, i) => { const f = (u * 9 + i / 3) % 1; const top = cy + Rd + 0.2; d.scale.setScalar(zero(rain * S(0, 0.15, f) * (1 - S(0.9, 1, f)))); d.scale.y *= 1.5; d.position.set(tx, TY - 0.25 - (TY - 0.25 - top) * f * (0.4 + 0.6 * f), 0); });
  } };
}
function snailMicro() {
  const { G, R } = facing(), desk = '#7a5236', Rd = 0.4, CY0 = 0.84, CX = -0.1, brass = '#ffd060', green = '#3fdf5a';
  loose(bx(R, desk, 3.1, 0.08, 1.2, 0, -0.04, 0));
  const W = grp(R), B = snailBody(W);
  const D = grp(W, CX, CY0, 0); const body = cyl(D, '#5f7fd8', Rd, 0.42, 0, 0, 0, Rd, 32); body.rotation.x = PI / 2;
  for (const s of [-1, 1]) { ring(D, '#3a55a8', Rd - 0.015, 0.035, 0, 0, s * 0.21); const pts = []; for (let i = 0; i <= 50; i++) { const f = i / 50, a = -1.2 + f * TAU * 2.1, r = 0.31 * (1 - f * 0.9); pts.push([cos(a) * r, sin(a) * r, s * 0.222]); } tube(D, '#c8d8ff', pts, 0.028); }
  const post = rod(W, '#3a55a8', [CX, 0.15, -0.26], [CX, CY0, -0.26], 0.06); const axle = rod(W, '#3a55a8', [CX, CY0, -0.3], [CX, CY0, 0.02], 0.05);
  // seven straight pins, and one bent one (red)
  for (let i = 1; i < 8; i++) { const a = PI / 2 + (i / 8) * TAU; rod(D, brass, [cos(a) * (Rd - 0.02), sin(a) * (Rd - 0.02), 0], [cos(a) * (Rd + 0.17), sin(a) * (Rd + 0.17), 0], 0.045); ball(D, brass, 0.055, cos(a) * (Rd + 0.17), sin(a) * (Rd + 0.17), 0); }
  rod(D, '#e8303c', [0, Rd - 0.02, 0], [0, Rd + 0.11, 0], 0.055); rod(D, '#e8303c', [0, Rd + 0.11, 0], [0.19, Rd + 0.17, 0], 0.055); ball(D, '#e8303c', 0.07, 0.19, Rd + 0.17, 0);
  // the comb the pins pluck
  const comb = grp(W, CX - Rd - 0.42, 0.14, 0); rod(comb, '#8d9ab0', [0, -0.04, 0], [0, CY0 - 0.14, 0], 0.07); bx(comb, '#8d9ab0', 0.14, 0.24, 0.2, 0, CY0 - 0.14, 0);
  const tine = grp(comb, 0.03, CY0 - 0.14, 0); for (const z of [-0.07, 0, 0.07]) bx(tine, '#e8eefc', 0.3, 0.045, 0.04, 0.14, 0, z);
  // the sleeve: a green clip-on cap that goes straight over the bent pin
  const sleeve = grp(R); const tubeS = cyl(sleeve, green, 0.13, 0.36, 0, 0, 0, 0.11); for (const y of [-0.14, 0.1]) cyl(sleeve, '#d8ffd8', 0.145, 0.045, 0, y, 0); loose(tubeS); sleeve.userData.detached = true;
  // the lamp that hands it out
  const lamp = grp(R, 1.35, 0, -0.35); loose(bx(lamp, '#8d9ab0', 0.46, 0.14, 0.36, 0, 0.07, 0)); rod(lamp, '#8d9ab0', [0, 0.14, 0], [0.12, 1.2, 0], 0.05); rod(lamp, '#8d9ab0', [0.12, 1.2, 0], [-0.55, 2.0, 0.1], 0.05);
  const shade = grp(lamp, -0.62, 1.96, 0.2); shade.rotation.z = -0.6; cyl(shade, '#d8584a', 0.36, 0.32, 0, 0, 0, 0.12); const bulb = own(ball(shade, '#fff2a0', 0.18, 0, -0.2, 0)), rays = [];
  for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * 0.55, q = grp(shade, cos(a) * 0.38, -0.2 + sin(a) * 0.38, 0); loose(rod(q, '#ffd84a', [-cos(a) * 0.1, -sin(a) * 0.1, 0], [cos(a) * 0.1, sin(a) * 0.1, 0], 0.032)); rays.push(q); }
  const sw = grp(lamp, 0, 0.17, 0.12), swm = own(bx(sw, green, 0.24, 0.1, 0.14, 0, 0.02, 0));
  const note = (c) => { const g = grp(R); loose(ball(g, c, 0.11, 0, 0, 0, 1.2, 0.9, 0.7)); loose(bx(g, c, 0.04, 0.34, 0.04, 0.11, 0.16, 0)); loose(bx(g, c, 0.16, 0.07, 0.04, 0.17, 0.31, 0)); return g; };
  const good = note(green), sour = grp(R); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU, l = i % 2 ? 0.34 : 0.23; loose(rod(sour, '#e8303c', [cos(a) * 0.08, sin(a) * 0.08, 0], [cos(a) * l, sin(a) * l, 0], 0.06, 0.012)); }
  const plain = [0, 1, 2, 3].map((i) => note('#c8d8ff'));
  const X0 = -0.12;
  return { G, tick(u) {
    // .0-.11 a sleeve drops from the lamp onto the bent pin; .13-.43 one turn: it plays right. .48 lamp off, sleeve falls; .55-.80 one turn: sour
    const off = E(0.46, 0.49, 0.88, 0.91, u);
    sw.rotation.z = lerp(0.3, -0.3, off); blend(swm, green, '#d8404a', off); blend(bulb, '#fff2a0', '#2a2d3c', off); rays.forEach((q, i) => q.scale.setScalar(zero((1 - off) * (1 + 0.15 * sin(u * TAU * 8 + i * PI)))));
    const t1 = S(0.14, 0.42, u), t2 = S(0.56, 0.84, u), spin = TAU * (t1 + t2); D.rotation.z = spin;
    const wince = E(0.62, 0.65, 0.72, 0.78, u), x = X0 + 0.1 * (S(0.14, 0.42, u) - S(0.56, 0.84, u)) - 0.08 * wince;
    W.position.x = x; ripple(B, (t1 + t2) * 2);
    B.pose(u, 0.25 * E(0.0, 0.03, 0.1, 0.13, u) - 0.5 * E(0.5, 0.54, 0.6, 0.63, u) + 0.45 * wince, 1 - 0.95 * E(0.63, 0.66, 0.7, 0.74, u), 4);
    B.H.rotation.z = 0.3 * E(0.0, 0.03, 0.1, 0.13, u) - 0.25 * wince + 0.04 * sin(u * TAU * 5); B.H.rotation.y = 0.12 * wince * sin(u * TAU * 40);
    // bent pin passes the comb (a quarter turn on) ; straight pins tick by
    const frac = (spin / TAU) % 1, turning = E(0.14, 0.17, 0.39, 0.42, u) + E(0.56, 0.59, 0.81, 0.84, u);
    let pluck = 0; for (let i = 0; i < 8; i++) { const d = abs((((frac - 0.25 + i / 8 + 1.5) % 1) - 0.5)); pluck = max(pluck, 1 - d * 24); }
    tine.rotation.z = -0.3 * max(0, pluck) * turning + 0.02 * sin(u * TAU * 6);
    // where the pin's top is, in the stage
    const top = [x + CX, CY0 + Rd + 0.15];
    const come = S(0.01, 0.1, u), fall = S(0.485, 0.56, u), on = S(0.09, 0.1, u) * (1 - fall);
    if (u < 0.1) { sleeve.position.set(lerp(0.72, top[0], come), lerp(1.75, top[1], come) + 0.25 * sin(PI * come), lerp(-0.15, 0, come)); sleeve.rotation.z = -0.6 * (1 - come); sleeve.scale.setScalar(zero(S(0.0, 0.03, u))); }
    else if (u < 0.485) { const a = spin; sleeve.position.set(x + CX - sin(a) * (Rd + 0.15), CY0 + cos(a) * (Rd + 0.15), 0); sleeve.rotation.z = a; sleeve.scale.setScalar(1 + 0.3 * E(0.1, 0.115, 0.12, 0.14, u)); }
    else { sleeve.position.set(top[0] + 0.62 * fall, lerp(top[1], 0.14, fall * fall) + 0.25 * sin(PI * fall), 0.45 * fall); sleeve.rotation.z = -PI / 2 * fall - TAU * fall; sleeve.scale.setScalar(zero(1 - S(0.82, 0.92, u))); }
    const gk = S(0.21, 0.32, u); good.position.set(x + CX - Rd - 0.3 - 0.35 * gk, 1.15 + 0.65 * gk, 0.3); good.scale.setScalar(zero(E(0.21, 0.24, 0.34, 0.4, u) * 1.25));
    const sk = S(0.625, 0.66, u); sour.position.set(x + CX - Rd - 0.35, 1.2 + 0.15 * sk, 0.3); sour.scale.setScalar(zero(E(0.625, 0.65, 0.73, 0.78, u) * 1.35)); sour.rotation.z = 0.2 * sin(u * TAU * 30);
    plain.forEach((n, i) => { const t = [0.155, 0.36, 0.57, 0.785][i], k = S(t, t + 0.09, u); n.position.set(x + CX - Rd - 0.25 - 0.3 * k, 1.05 + 0.55 * k, 0.3); n.scale.setScalar(zero(E(t, t + 0.02, t + 0.06, t + 0.09, u) * 0.6)); });
  } };
}
function snailLandauer() {
  const { G, R } = facing(), SX = -1.05, X0 = -0.42, X1 = 0.82, silver = '#c8d2e4';  R.position.x = 0.12;
  // the spire stays; the body is a zip that pays out of it and winds back
  const sh = grp(R, SX, 0.34, 0); const tilt = grp(sh); tilt.rotation.z = 0.42;
  const whorls = []; let parent = tilt, y = 0;
  for (let i = 0; i < 6; i++) { const r = 0.4 * Math.pow(0.79, i), j = grp(parent, 0, y, 0); ball(j, i % 2 ? '#e35fb0' : '#8a55c8', r, 0, 0, 0, 1.08, 0.72, 1.08); ball(j, '#ffd0ee', r * 0.17, r * 0.55, 0.02, r * 0.86); whorls.push(j); parent = j; y = r * 0.98; }
  add(parent, new THREE.ConeGeometry(0.08, 0.24, 8), '#ffd0ee', 0, y + 0.03, 0);
  const tape = [[0.36, BUTTER], [0.085, BUTTER]].map(([y, c]) => bx(R, c, 1, 0.12, 0.3, 0, y, 0));
  const gap = bx(R, '#3a2a48', 1, 0.17, 0.24, 0, 0.222, 0); const stripe = [0.405, 0.04].map((y) => bx(R, CORAL, 1, 0.04, 0.02, 0, y, 0.155));
  const teeth = []; for (let i = 0; i < 22; i++) for (const s of [-1, 1]) teeth.push({ i, s, o: bx(R, silver, 0.072, 0.135, 0.07, 0, 0.222 + s * 0.034, 0.13) });
  const B = grp(R); // the head, which is also the zip's slider
  const H = grp(B, 0.1, 0.28, 0); ball(H, BUTTER, 0.24, 0, 0, 0, 1, 1.15, 1); tube(H, INK, [[0.23, -0.04, -0.08], [0.25, -0.09, 0], [0.23, -0.04, 0.08]], 0.019);
  const stalks = [-1, 1].map((s) => { const q = grp(H, 0.02, 0.18, s * 0.12); rod(q, BUTTER, [0, 0, 0], [0.09, 0.36, s * 0.08], 0.052, 0.04); const tp = grp(q, 0.1, 0.42, s * 0.09); const set = eye(tp, 0, 0, 0, 0.13, s); return { q, set }; });
  bx(B, silver, 0.2, 0.46, 0.4, -0.12, 0.23, 0);
  const tab = grp(B, -0.14, 0.44, 0.24); ring(tab, silver, 0.085, 0.035, 0, 0.04, 0); bx(tab, silver, 0.14, 0.34, 0.05, 0, -0.18, 0.02);
  const answer = loose(ball(R, '#ffffff', 0.19, 0, 0.19, 0)), shine = loose(ball(R, '#ffe870', 0.055, 0, 0, 0));
  return { G, tick(u) {
    const out = S(0.05, 0.42, u), rev = S(0.58, 0.9, u), x = X0 + (X1 - X0) * (out - rev), len = x - (SX + 0.15);
    B.position.x = x; const creep = (out + rev) * TAU * 5; B.position.y = 0.035 * abs(sin(creep));
    [...tape, gap, ...stripe].forEach((q) => { q.scale.x = len; q.position.x = SX + 0.15 + len / 2; });
    teeth.forEach(({ i, s, o }) => { const tx = x - 0.24 - i * 0.104 - (s > 0 ? 0.052 : 0), k = S(SX + 0.22, SX + 0.34, tx); o.position.x = max(SX + 0.2, tx); o.scale.setScalar(zero(k)); });
    const spent = (len - (X0 - SX - 0.15)) / (X1 - X0); sh.scale.setScalar(1.08 - 0.3 * spent); sh.position.y = 0.34 * (1.08 - 0.3 * spent);
    whorls.forEach((j, i) => { j.rotation.y = TAU * (out - rev) * 2; j.rotation.z = 0.04 * sin((out - rev) * TAU * 3 - i * 0.6) + 0.02 * sin(u * TAU * 5 - i * 0.7); });
    const strain = E(0.41, 0.45, 0.46, 0.49, u), push = E(0.46, 0.5, 0.52, 0.57, u), back = E(0.56, 0.61, 0.86, 0.92, u);
    H.position.set(0.1 - 0.08 * strain + 0.12 * push, 0.28 - 0.06 * strain, 0); H.rotation.z = 0.25 * strain - 0.3 * push - 0.12 * back + 0.04 * sin(u * TAU * 5);
    H.rotation.y = -1.6 * E(0.53, 0.56, 0.57, 0.6, u);
    stalks.forEach(({ q, set }, i) => { q.rotation.z = 0.35 * strain - 0.3 * push + 0.5 * back + 0.16 * sin(u * TAU * 4 + i * 2); set(blink(u, 0.2 + i * 0.01, 0.74) * (1 - 0.85 * strain)); });
    tab.rotation.z = 0.5 * sin(creep * 0.5) * (E(0.05, 0.08, 0.38, 0.42, u) + E(0.58, 0.62, 0.86, 0.9, u)) - 0.4 * push;
    const born = S(0.47, 0.54, u), k = born * (1 - S(0.945, 0.99, u)), ax = X1 + 0.36 + 0.24 * born;
    answer.position.set(ax, 0.19 + 0.3 * sin(PI * S(0.47, 0.57, u)), 0.04); answer.scale.setScalar(zero(k * (1 + 0.05 * sin(u * TAU * 10))));
    shine.position.set(ax - 0.05, answer.position.y + 0.08, 0.23); shine.scale.setScalar(zero(k));
  } };
}

// ---- goat: a sawhorse with a battering log for a head, slung between two ring horns; no barrier stops it
function goat() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.12; const coat = '#c4673f', dark = '#6e3524', horn = '#ffd060', belly = '#f0d0a8', iron = '#8d97b0';
  const P = grp(R), B = grp(P, 0, 1.02, 0);
  bx(B, coat, 1.05, 0.19, 0.46, 0, 0, 0); bx(B, dark, 1.07, 0.05, 0.48, 0, -0.07, 0);
  const tail = grp(B, -0.5, 0.08, 0); seg(tail, coat, [0, 0, 0], [-0.1, 0.24, 0], 0.07, 0.04);
  // the ring horns, big and gold, at both ends of the beam
  const horns = [-1, 1].map((s) => { const g = grp(B, 0.36, 0.05, s * 0.19); const pts = []; for (let i = 0; i <= 24; i++) { const f = i / 24, a = -PI / 2 - f * TAU * 1.12, r = 0.3 * (1 - 0.45 * f); pts.push([cos(a) * r - 0.06, 0.3 + sin(a) * r, s * 0.14 * f]); } for (let i = 0; i < 24; i += 2) seg(g, horn, pts[i], pts[i + 2], 0.095 * (1 - i / 30), 0.095 * (1 - (i + 2) / 30)); return g; });
  const legs = [[0.34, 1, 0], [0.34, -1, 0.5], [-0.46, 1, 0.5], [-0.46, -1, 0]].map(([x, s, off]) => { ball(B, iron, 0.095, x, -0.02, s * 0.3); return { x, s, off, stick: limb(P, coat, 0.075, 0.06), shoe: bx(P, INK, 0.15, 0.08, 0.14, 0, 0, 0) }; });
  // the head: a log with an iron cap, eyes, ears and a beard
  const L = grp(P);
  const trunk = cyl(L, '#a8744a', 0.22, 1.3, 0.175, 0, 0); trunk.rotation.z = -PI / 2;
  const cap = cyl(L, iron, 0.265, 0.28, 0.9, 0, 0); cap.rotation.z = -PI / 2; ball(L, iron, 0.265, 1.04, 0, 0, 0.5, 1, 1);
  for (const x of [-0.34, 0.3]) { const b = ring(L, iron, 0.225, 0.028, x, 0, 0); b.rotation.y = PI / 2; }
  const end = cyl(L, belly, 0.17, 0.04, -0.485, 0, 0); end.rotation.z = -PI / 2;
  const eyes = [], ears = [-1, 1].map((s) => { eyes.push(eye(L, 0.6, 0.07, s * 0.2, 0.13, s)); rod(L, INK, [0.45, 0.26, s * 0.21], [0.75, 0.18, s * 0.23], 0.034); const g = grp(L, 0.4, 0.14, s * 0.2); ball(g, coat, 0.1, -0.1, 0, s * 0.05, 1.7, 0.5, 0.9); return g; });
  const beard = grp(L, 0.7, -0.21, 0); ball(beard, belly, 0.085, 0, 0, 0); rod(beard, belly, [0, 0, 0], [-0.07, -0.3, 0], 0.085, 0.01);
  const ropes = [-0.34, 0.3].flatMap((x) => [-1, 1].map((s) => ({ x, s, set: limb(P, '#e8d8a8', 0.03) })));
  // the barrier: two posts and two rails, each rail in two halves that snap apart
  const rails = [], bar = grp(R); for (const s of [-1, 1]) { loose(bx(bar, '#9aa0b4', 0.12, 1.0, 0.12, 0, 0.5, s * 0.74)); for (const y of [0.42, 0.76]) { const h = loose(grp(bar)); bx(h, '#e8e4d8', 0.11, 0.17, 0.68, 0, 0, 0); for (const k of [-0.2, 0.12]) bx(h, '#d8404a', 0.125, 0.175, 0.13, 0, 0, k); rails.push({ h, s, y }); } }
  const star = grp(bar, -0.05, 0.62, 0.45); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, l = i % 2 ? 0.55 : 0.4; loose(rod(star, i % 2 ? '#ffffff' : '#ffe23a', [cos(a) * 0.16, sin(a) * 0.16, 0], [cos(a) * l, sin(a) * l, 0], 0.055, 0.012)); }
  const puffs = [...Array(4)].map(() => loose(ball(R, '#aab6d8', 0.09, 0, 0, 0)));
  const X0 = -0.85, XS = -0.76, XE = -0.42, HIT = 0.4; bar.position.x = 0.68; R.position.x = -0.02;
  return { G, tick(u) {
    // .0-.14 clacks up; .17-.34 draws the log back and holds; .34-.41 swings; .48-.6 steps into the gap; .68-.92 backs away and the barrier is put back up
    const f = u, a = S(0.0, 0.14, f), b = S(0.5, 0.62, f), home = S(0.68, 0.92, f);
    P.position.x = lerp(lerp(lerp(X0, XS, a), XE, b), X0, home);
    const wind = S(0.17, 0.3, f) * (1 - S(0.34, 0.41, f)), strike = S(0.34, 0.41, f), after = max(0, f - 0.41);
    const swing = strike * (1 - S(0.54, 0.62, f)) * 0.6 * cos(after * 30) * Math.exp(-after * 7);
    const dx = -0.5 * wind + 0.04 * sin(f * TAU * 40) * E(0.27, 0.29, 0.32, 0.34, f) + swing + 0.03 * sin(u * TAU * 8);
    const walk = E(0.0, 0.03, 0.11, 0.14, f) + E(0.5, 0.53, 0.59, 0.62, f) + E(0.68, 0.72, 0.88, 0.92, f);
    const lunge = E(0.34, 0.41, 0.43, 0.5, f);
    B.position.set(0.08 * lunge - 0.05 * wind, 1.04 + 0.05 * walk * abs(sin(u * TAU * 24)) - 0.08 * wind + 0.02 * sin(u * TAU * 10), 0);
    B.rotation.z = 0.12 * wind - 0.09 * lunge;
    const drop = 0.46 - 0.12 * min(1, dx * dx * 2.2);
    L.position.set(B.position.x + dx, B.position.y - drop, 0); L.rotation.z = -0.16 * dx + 0.06 * sin(f * TAU * 6) * walk;
    L.updateMatrix(); P.updateMatrixWorld(true);
    ropes.forEach((r) => { const top = V([r.x, 0.11, r.s * 0.03]).applyMatrix4(B.matrixWorld.identity().compose(B.position, B.quaternion, B.scale)), foot = V([r.x, 0.12, r.s * 0.16]).applyMatrix4(L.matrix); r.set(top.toArray(), foot.toArray()); });
    horns.forEach((h, i) => { h.rotation.z = 0.04 * sin(u * TAU * 12 + i); });
    ears.forEach((e, i) => { e.rotation.z = 0.5 * wind - 0.6 * lunge + 0.15 * sin(u * TAU * 9 + i); });
    beard.rotation.z = -0.9 * swing + 0.5 * wind + 0.15 * sin(u * TAU * 9);
    tail.rotation.z = 0.5 * sin(u * TAU * 16) + 0.5 * wind;
    eyes.forEach((set) => set(blink(u, 0.06, 0.56) * (1 - 0.55 * wind) * (1 - 0.9 * E(0.39, 0.41, 0.43, 0.47, f))));
    legs.forEach((l) => {
      const ph = (f * 26 + l.off * TAU) , lift = walk * 0.13 * max(0, sin(ph)), stride = walk * 0.12 * cos(ph);
      const cz = cos(B.rotation.z), sn = sin(B.rotation.z), hip = [B.position.x + l.x * cz, B.position.y + l.x * sn - 0.02, l.s * 0.3];
      const foot = [l.x + Math.sign(l.x) * (0.2 + 0.05 * wind) + stride, 0.04 + lift, l.s * 0.62];
      l.stick(hip, foot); l.shoe.position.set(foot[0], foot[1], foot[2]);
    });
    puffs.forEach((p, i) => { const k = min(1, max(0, (f - 0.34 - i * 0.01) / 0.1)); p.position.set(XS - 0.5 - 0.3 * k - (i > 1 ? 0.15 : 0), 0.09 + 0.18 * k, 0.45 * (i % 2 ? 1 : -1)); p.scale.setScalar(zero(sin(PI * k))); });
    // the rails fly, lie there, and are lifted back
    const fly = min(1, max(0, (f - HIT) / 0.14)), back = S(0.74, 0.92, f), wide = S(0, 0.3, fly), d0 = 1;
    rails.forEach(({ h, s, y }, i) => {
      const hi = y > 0.6 ? 1 : 0, p0 = [0, y, s * 0.35], p1 = [d0 * (0.25 + 0.2 * hi), 0.09 + 0.001 * i, s * (1.05 - 0.02 * hi)], k = S(0, 1, fly) * (1 - back), air = sin(PI * fly) * (1 - back) * (fly < 1 ? 1 : 0) + 0.45 * sin(PI * back);
      h.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k) + 0.42 * air, lerp(p0[2], p1[2], wide * (1 - back)));
      h.rotation.set(s * 0.5 * sin(PI * fly) * (1 - back), d0 * s * (0.5 + 0.7 * hi) * k + TAU * fly * (hi ? 1 : 0) * (1 - back) * (fly < 1 ? 1 : 0), d0 * (1.2 * sin(PI * fly)) * (fly < 1 ? 1 : 0));
    });
    star.scale.setScalar(zero(E(HIT - 0.03, HIT, HIT + 0.04, HIT + 0.09, f) * 1.2));
    R.position.x = -0.02 + 0.06 * E(HIT - 0.005, HIT + 0.01, HIT + 0.02, HIT + 0.07, f) * sin(f * TAU * 20);
  } };
}

// ---- rooster: asleep on one leg, wakes first, crows, and only then does the big computer stir
function rooster() {
  const G = new THREE.Group(), body = '#f0913a', neckC = '#ffc24a', red = '#e8303c', tailC = '#1f8f7a', tail2 = '#2b4fa8', leg = '#ffd23a';
  const P = grp(G, -0.62, 0, 0), B = grp(P, 0, 0.66, 0);
  ball(B, body, 0.3, 0, 0, 0, 1.25, 1, 0.9); ball(B, neckC, 0.2, 0.2, 0.1, 0, 1, 1.15, 1);
  const tails = [0, 1, 2, 3].map((i) => { const g = grp(B, -0.28, 0.1 - i * 0.02, (i - 1.5) * 0.06); tube(g, i % 2 ? tail2 : tailC, [[0, 0, 0], [-0.16, 0.3 - i * 0.05, 0], [-0.42, 0.3 - i * 0.1, (i - 1.5) * 0.05], [-0.54, 0.02 - i * 0.06, (i - 1.5) * 0.08]], 0.055); ball(g, i % 2 ? tail2 : tailC, 0.055, -0.54, 0.02 - i * 0.06, (i - 1.5) * 0.08); return g; });
  const wings = [-1, 1].map((s) => { const g = grp(B, 0.14, 0.06, s * 0.25); ball(g, '#d86a24', 0.19, -0.18, -0.03, 0, 1.35, 0.75, 0.3); ball(g, tail2, 0.11, -0.38, -0.08, 0, 1.6, 0.55, 0.3); return g; });
  const neck = limb(B, neckC, 0.17, 0.12), H = grp(B, 0.34, 0.4, 0);
  ball(H, neckC, 0.16, 0, 0, 0); for (const [x, y, r] of [[-0.06, 0.17, 0.065], [0.03, 0.2, 0.08], [0.11, 0.17, 0.06]]) ball(H, red, r, x, y, 0, 1, 1.2, 0.5);
  const top = grp(H, 0.13, -0.01, 0); rod(top, leg, [0, 0, 0], [0.19, -0.02, 0], 0.065, 0.01); const jaw = grp(H, 0.12, -0.05, 0); rod(jaw, '#e8a818', [0, 0, 0], [0.15, -0.03, 0], 0.045, 0.008); ball(H, red, 0.055, 0.15, -0.15, 0, 0.8, 1.5, 0.7);
  const eyes = [-1, 1].map((s) => eye(H, 0.07, 0.04, s * 0.125, 0.062, s));
  const legs = [-1, 1].map((s) => ({ s, up: limb(P, leg, 0.045), lo: limb(P, leg, 0.04), toes: [-0.5, 0, 0.5].map(() => limb(P, leg, 0.026, 0.018)) }));
  // the computer: a beige tower and screen with a face that is asleep
  const C = grp(G, 0.78, 0, -0.05); bx(C, '#c8bfa8', 0.5, 0.1, 0.45, 0, 0.05, 0); bx(C, '#c8bfa8', 0.16, 0.3, 0.16, 0, 0.22, 0); const mon = grp(C, 0, 0.55, 0); bx(mon, '#d8d0b8', 0.74, 0.62, 0.3, 0, 0, 0);
  const scr = own(bx(mon, '#1c2030', 0.6, 0.48, 0.02, 0, 0, 0.16)); const face = grp(mon, 0, 0, 0.178);
  const sEyes = [-1, 1].map((s) => bx(face, '#8ff0b0', 0.09, 0.13, 0.012, s * 0.13, 0.05, 0)), mouth = bx(face, '#8ff0b0', 0.2, 0.035, 0.012, 0, -0.12, 0);
  const note = (p, c) => { const g = grp(p); loose(ball(g, c, 0.075, 0, 0, 0, 1.2, 0.9, 0.7)); loose(bx(g, c, 0.028, 0.24, 0.028, 0.072, 0.11, 0)); loose(bx(g, c, 0.11, 0.045, 0.028, 0.11, 0.22, 0)); return g; };
  const notes = [0, 1, 2].map((i) => note(G, i === 1 ? '#7ff0ff' : '#ffe870'));
  const tmp = new THREE.Vector3();
  return { G, tick(u) {
    const wake = S(0.12, 0.2, u) * (1 - S(0.86, 0.95, u)), stretch = E(0.22, 0.3, 0.34, 0.4, u), inhale = E(0.34, 0.41, 0.41, 0.45, u), crow = E(0.42, 0.47, 0.6, 0.66, u), pc = S(0.56, 0.66, u) * (1 - S(0.88, 0.96, u));
    const br = sin(u * TAU * 6);
    B.position.y = 0.66 - 0.06 * (1 - wake) + 0.012 * br + 0.05 * crow + 0.04 * stretch; B.rotation.z = 0.28 * crow - 0.12 * inhale + 0.02 * br; B.scale.set(1 + 0.05 * inhale, 1 + 0.07 * inhale + 0.015 * br, 1);
    H.position.set(0.34 + 0.04 * (1 - wake) - 0.14 * inhale + 0.02 * crow, 0.4 - 0.07 * (1 - wake) + 0.14 * crow - 0.06 * inhale + 0.05 * stretch, 0);
    H.rotation.z = -0.3 * (1 - wake) - 0.2 * inhale + 0.6 * crow + 0.06 * sin(u * TAU * 18) * crow; H.rotation.y = 0.55 * E(0.66, 0.72, 0.8, 0.86, u) * -1;
    neck([0.22, 0.14, 0], [H.position.x, H.position.y, 0]);
    jaw.rotation.z = -0.65 * crow * (0.75 + 0.25 * sin(u * TAU * 24)); top.rotation.z = 0.2 * crow;
    eyes.forEach((set) => set(wake * blink(u, 0.72, 0.8) * (1 - 0.9 * crow)));
    wings.forEach((g, i) => { const s = i ? 1 : -1, flap = E(0.22, 0.27, 0.34, 0.4, u) * (0.6 + 0.4 * sin(u * TAU * 30)); g.rotation.set(-s * 0.9 * flap, 0, -0.5 * flap); });
    tails.forEach((g, i) => { g.rotation.z = 0.08 * sin(u * TAU * 5 - 0.5 - i * 0.3) - 0.3 * crow + 0.2 * inhale - 0.15 * (1 - wake); });
    legs.forEach((l, i) => {
      const tuck = i ? 1 - S(0.14, 0.24, u) + S(0.86, 0.97, u) : 0, z = l.s * 0.13;
      const hip = [0, B.position.y - 0.24, z], foot = [lerp(0.04, -0.03, tuck), lerp(0.04, 0.36, tuck), z], knee = [lerp(-0.07, -0.16, tuck), (hip[1] + foot[1]) / 2 + 0.02 * tuck, z];
      l.up(hip, knee); l.lo(knee, foot); l.toes.forEach((set, k) => { const a = (k - 1) * 0.6; set(foot, [foot[0] + 0.16 * cos(a), foot[1] - 0.02 - 0.06 * tuck, z + 0.16 * sin(a)]); });
    });
    blend(scr, '#1c2030', '#2f6a78', pc); mon.position.y = 0.55 + 0.07 * E(0.57, 0.62, 0.62, 0.68, u) - 0.008 * sin(u * TAU * 6) * (1 - pc); mon.scale.y = 1 - 0.05 * E(0.55, 0.58, 0.58, 0.61, u);
    sEyes.forEach((e) => { e.scale.y = max(0.14, pc * blink(u, 0.76)); }); mouth.scale.set(0.5 + 0.5 * pc, 1 + 1.4 * E(0.62, 0.68, 0.72, 0.78, u), 1);
    notes.forEach((n, i) => { const t0 = 0.45 + i * 0.05, f = S(t0, t0 + 0.2, u); n.scale.setScalar(zero(E(t0, t0 + 0.04, t0 + 0.14, t0 + 0.2, u))); n.position.set(-0.02 + 0.55 * f, 1.38 + 0.25 * sin(f * PI * (1 + i * 0.3)) + i * 0.04, 0.15 * (i - 1)); n.rotation.z = 0.3 * sin(u * TAU * 7 + i * 2); });
  } };
}

// ---- elephant: fans for ears, a ribbed vent hose for a trunk, a chimney on her back: she is the cooling system
function elephant() {
  const { G, R } = facing(), skin = '#8d8ad0', deep = '#6f6cb0', pink = '#f29ab8';
  const P = grp(R, -0.3, 0, 0), B = grp(P, 0, 0.82, 0);
  ball(B, skin, 0.46, -0.14, 0, 0, 1.2, 1, 0.9);
  const tail = grp(B, -0.67, 0.14, 0); seg(tail, deep, [0, 0, 0], [-0.15, -0.3, 0], 0.06, 0.045); ball(tail, INK, 0.065, -0.15, -0.31, 0, 0.8, 1.4, 0.8);
  // the chimney on her back, where the hot air comes out
  const V0 = grp(B, -0.46, 0.34, 0.04); cyl(V0, deep, 0.17, 0.4, 0, 0.16, 0, 0.14); ring(V0, '#c8c6f0', 0.15, 0.05, 0, 0.37, 0).rotation.x = PI / 2; ring(V0, '#c8c6f0', 0.17, 0.035, 0, 0.1, 0).rotation.x = PI / 2; cyl(V0, INK, 0.12, 0.02, 0, 0.375, 0);
  const legs = [[0.2, 1, 0], [0.2, -1, 0.5], [-0.46, 1, 0.5], [-0.46, -1, 0]].map(([x, s, off]) => ({ x, s, off, shaft: limb(P, deep, 0.14, 0.13), foot: add(P, new THREE.CylinderGeometry(0.14, 0.16, 0.1, 14), skin) }));
  const H = grp(B, 0.46, 0.3, 0); ball(H, skin, 0.32, 0, 0, 0, 1, 1.05, 0.95);
  const eyes = [-1, 1].map((s) => eye(H, 0.24, 0.1, s * 0.22, 0.085, s));
  // ears: two caged fans on hubs, turned to face us
  const fans = [-1, 1].map((s) => { const g = grp(H, -0.1, 0.16, s * 0.34); g.position.x = s > 0 ? -0.27 : 0.05; g.position.y = s > 0 ? 0.2 : 0.44; g.position.z = s > 0 ? 0.52 : -0.4; rod(H, deep, [0, 0.05, 0], [g.position.x, g.position.y, g.position.z], 0.09);
    ring(g, deep, 0.4, 0.04, 0, 0, 0.03); const rot = grp(g); for (let i = 0; i < 3; i++) { const q = grp(rot); q.rotation.z = (i / 3) * TAU; ball(q, pink, 0.18, 0.02, 0.19, 0, 0.75, 1.08, 0.14); } ball(g, deep, 0.11, 0, 0, 0.03, 1, 1, 0.8); ball(g, '#fff6d8', 0.04, 0, 0, 0.13); return { g, rot, s }; });
  const N = 18, hose = []; for (let i = 0; i < N; i++) { const g = grp(H); ball(g, i % 2 ? skin : deep, i % 2 ? 0.09 : 0.125, 0, 0, 0, 1, 1, 1); hose.push(g); }
  const mouth = grp(H); add(mouth, new THREE.CylinderGeometry(0.11, 0.19, 0.16, 18, 1, true), pink); const lip = ring(mouth, deep, 0.19, 0.035, 0, -0.08, 0); lip.rotation.x = PI / 2; cyl(mouth, INK, 0.12, 0.03, 0, -0.02, 0);
  // the chip
  const C = grp(R, 1.15, 0, 0); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) loose(bx(C, '#c8ccd8', 0.06, 0.1, 0.1, -0.24 + i * 0.16, 0.05, s * 0.34)); const chip = own(loose(bx(C, '#e8483a', 0.64, 0.22, 0.6, 0, 0.19, 0))); loose(bx(C, '#ffd060', 0.26, 0.02, 0.24, 0, 0.31, 0));
  const wave = (p, c, r = 0.035) => loose(tube(p, c, [[0, -0.16, 0], [0.07, -0.06, 0], [-0.07, 0.05, 0], [0.03, 0.16, 0]], r));
  const heat = [0, 1, 2].map((i) => { const g = grp(C, -0.18 + i * 0.18, 0.5, 0); wave(g, '#ffb03a'); return g; });
  const sucked = [0, 1, 2].map(() => { const g = grp(R); wave(g, '#ff8a2a'); return g; });
  const blown = [0, 1, 2].map(() => loose(new THREE.Mesh(new THREE.BufferGeometry(), m('#ff8a2a')))); blown.forEach((g) => V0.add(g));
  const tmp = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
  return { G, tick(u) {
    const reach = E(0.2, 0.34, 0.74, 0.86, u), work = E(0.34, 0.4, 0.68, 0.74, u), cool = S(0.4, 0.66, u) * (1 - S(0.87, 0.99, u)), nod = E(0.8, 0.85, 0.87, 0.93, u), notice = E(0.08, 0.13, 0.22, 0.3, u);
    const br = sin(u * TAU * 4), sway = sin(u * TAU * 2), hum = sin(u * TAU * 40) * work;
    B.position.set(0.05 * reach, 0.82 + 0.015 * br + 0.006 * hum, 0); B.rotation.z = -0.04 * reach; B.scale.set(1, 1 + 0.02 * br, 1 + 0.02 * work * max(0, sin(u * TAU * 12)));
    H.position.set(0.46, 0.3 + 0.01 * sin(u * TAU * 4 - 0.8) - 0.07 * nod, 0); H.rotation.z = -0.1 * reach - 0.2 * nod + 0.1 * notice;
    // the fans idle slowly and race while she works
    const angle = -TAU * (2 * u + 5 * S(0.18, 0.86, u)); fans.forEach((f) => { f.rot.rotation.z = angle * f.s; });
    eyes.forEach((set) => set(blink(u, 0.08, 0.56) * (1 - 0.75 * nod)));
    const tip = [lerp(0.5, 0.86, reach) + 0.03 * sway, lerp(-0.62, -0.5, reach) + 0.14 * notice, 0.05 * sin(u * TAU * 3) * (1 - reach)];
    const a = [0.25, -0.06, 0], c1 = [lerp(0.62, 0.8, reach), lerp(-0.16, 0.02, reach), 0], c2 = [lerp(0.34, 0.86, reach), lerp(-0.66, -0.1, reach), tip[2] * 0.5];
    const pt = (t) => { const q = 1 - t; return [0, 1, 2].map((k) => q * q * q * a[k] + 3 * q * q * t * c1[k] + 3 * q * t * t * c2[k] + t * t * t * tip[k]); };
    hose.forEach((o, i) => { const t = i / N; o.position.set(...pt(t)); o.scale.setScalar(1 + 0.22 * work * max(0, sin(u * TAU * 16 + i * 0.8))); });
    mouth.position.set(...tip); d.set(...pt(0.95)).sub(tmp.set(...tip)).normalize(); mouth.quaternion.setFromUnitVectors(UP, d);
    legs.forEach((l) => { const lift = l.x > 0 && l.s > 0 ? E(0.04, 0.1, 0.1, 0.18, u) : 0, z = l.s * 0.24, fy = 0.05 + 0.12 * lift; l.shaft([l.x + B.position.x * 0.8, B.position.y - 0.2, z], [l.x, fy + 0.08, z]); l.foot.position.set(l.x, fy, z); });
    tail.rotation.z = 0.12 * sin(u * TAU * 5); tail.rotation.x = 0.25 * sin(u * TAU * 3);
    G.updateMatrixWorld(true); mouth.getWorldPosition(tmp); R.worldToLocal(tmp);
    sucked.forEach((g, i) => { const f = (u * 12 + i / 3) % 1; g.position.set(lerp(1.15 + (i - 1) * 0.16, tmp.x, f * f), lerp(0.48, tmp.y - 0.02, f), lerp(0, tmp.z, f)); g.scale.setScalar(zero(work * (1 - cool * 0.3) * S(0, 0.25, f) * (1 - f * 0.9))); });
    // three ribbons of hot air, rooted in the chimney's mouth and rising: the same wavy heat that was on the chip
    const out = E(0.38, 0.46, 0.72, 0.82, u);
    blown.forEach((g, i) => { const x0 = (i - 1) * 0.085, h = zero(out * (0.62 + 0.1 * sin(u * TAU * 7 + i * 2)));
      const pts = [...Array(13)].map((_, n) => { const f = n / 12; return new THREE.Vector3((x0 * (1 + 2.2 * f) + 0.085 * sin(f * 9 - u * TAU * 14 + i * 1.3) * f) * out, 0.37 + h * f, 0); });
      g.geometry.dispose(); g.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.04 * min(1, out * 1.6), 6); g.visible = out > 0.06; });
    blend(chip, '#e8483a', '#3a86e0', cool);
    heat.forEach((g, i) => { const w = zero(min(1, (1 - cool) * 2.5)); g.scale.set(w, zero((1 - cool) * (0.9 + 0.35 * sin(u * TAU * 7 + i * 2.1))), w); g.position.x = -0.18 + i * 0.18 + 0.025 * sin(u * TAU * 9 + i); });
  } };
}

sketch('meerkats-ring-2', meerkats, 1.53, 0.85, 0, 7);
sketch('magpie-ring-2', magpie, 1.57, 0.98, 0, 8);
sketch('water-bear-smram', bearSmram, 1.6, 0.65, 0, 9);
sketch('water-bear-me-minix-kern', bearKern, 1.27, 0.72, 0, 8);
sketch('clam-smram', clam, 1.6, 0.6, 0, 10);
sketch('dolphin-ring-3', dolphin, 1.55, 0.15, 0, 6);
sketch('snail-jit', snailJit, 1.47, 1.02, 0, 9);
sketch('snail-microcode', snailMicro, 1.35, 0.95, 0, 9);
sketch('snail-landauer', snailLandauer, 1.45, 0.65, 0, 8);
sketch('goat-ring-2', goat, 1.52, 0.8, 0, 9);
sketch('rooster-ring-3', rooster, 1.25, 0.75, 0, 7);
sketch('elephant-ring-2', elephant, 1.42, 1.02, 0, 8);
