// Set c0: simpler critters for internet, browser, application and bytecode. One body, one trait. Creatures face +x.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, m, INK, PALE, sketch } from '../lib/kit.js';

// ---- motion
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0);
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));
const frac = (v) => v - Math.floor(v);
const kf = (u, ...k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => max(v, hump(c - 0.018, c + 0.018, u)), 0);
// ---- parts
const free = (o) => { o.userData.detached = true; return o; };
const show = (o, k) => { o.visible = k > 0.01; o.scale.setScalar(max(0.001, k)); };
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh.material; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 10), c, x, y, z);
const torus = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 28), c, x, y, z);
const eye = (p, x, y, z, r) => { const g = grp(p, x, y, z), s = Math.sign(z) || 1; ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * 0.35, 0, s * r * 0.55); return g; };
const stage = (yaw = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
/** ground tufts that slide back by `dist`; the loop joins when the whole distance is a multiple of `span` */
function ground(p, col, n, span, z = 0.55) {
  const T = Array.from({ length: n }, (_, i) => { const g = free(grp(p)); ball(g, col, 0.07, 0, 0.02, 0, 1.8, 0.5, 1); return g; });
  return (dist) => T.forEach((g, i) => { const x = frac((i * span / n - dist) / span) * span - span / 2; g.position.set(x, 0, i % 2 ? z : -z); show(g, S(-span / 2, -span / 2 + 0.3, x) * (1 - S(span / 2 - 0.3, span / 2, x))); });
}

// ================================================================ internet: the windsock, plain
function windsock() {
  const { G, R } = stage(0.2); R.position.x = 0.2;
  const POLE = '#8a93a8', OR = '#ff7a2a', WH = '#fff3df';
  const legs = [link(R, POLE, 0.075), link(R, POLE, 0.075), link(R, POLE, 0.09)];
  const feet = [0, 1].map(() => ball(R, '#4a5270', 0.12, 0, 0, 0, 1.5, 0.65, 1));
  const hoop = grp(R); torus(hoop, '#ffd23a', 0.46, 0.065, 0, 0, 0).rotation.y = PI / 2;
  const N = 12, LEN = 0.155;
  const segs = Array.from({ length: N }, (_, i) => add(R, new THREE.CylinderGeometry(1, 1, 1, 18, 1, true), Math.floor(i / 2) % 2 ? WH : OR));
  const caps = Array.from({ length: N }, (_, i) => ball(R, Math.floor(i / 2) % 2 ? WH : OR, 1, 0, 0, 0));
  const lip = torus(R, '#c94e12', 1, 0.16, 0, 0, 0);
  const wisp = (p) => { const g = free(grp(p)); for (const [x, y, r] of [[0, 0, 0.2], [0.2, 0.08, 0.14], [-0.17, -0.07, 0.13], [0.36, -0.04, 0.09]]) ball(g, '#dcefff', r, x, y, 0); return g; };
  const gust = wisp(R), puff = wisp(R);
  const tufts = ground(R, '#dcefff', 6, 2.4, 0.45);
  return { G, tick(u) {
    const gulp = hump(0.2, 0.34, u), p = kf(u, [0.26, 0], [0.7, 1.08]), full = win(0.24, 0.32, 0.66, 0.72, u), out = hump(0.66, 0.8, u);
    const br = sin(u * TAU * 3), cycle = u * TAU * 4;
    const mx = 0.72, my = 1.27 + 0.035 * sin(cycle * 2) - 0.03 * full + 0.07 * out;
    hoop.position.set(mx, my, 0); hoop.rotation.z = 0.04 * br + 0.16 * gulp; hoop.scale.setScalar(1 + 0.2 * gulp);
    let x = mx, y = my; const C = [[x, y]];
    for (let i = 0; i < N; i++) {
      const s = (i + 1) / N, a = 0.09 * sin(u * TAU * 8 - i * 0.7) * s - 0.04 - 0.3 * full * max(0, 1 - Math.abs(s - p) * 2.5) + 0.25 * out * s;
      x -= LEN * cos(a); y += LEN * sin(a); C.push([x, y]);
    }
    const rad = (s) => L(0.44, 0.13, s) + 0.23 * max(0, 1 - ((s - p) / 0.24) ** 2) * S(0.22, 0.28, u) * (1 - S(0.66, 0.72, u)) + 0.04 * out * S(0.7, 1, s);
    segs.forEach((o, i) => {
      const a = C[i], b = C[i + 1], dx = a[0] - b[0], dy = a[1] - b[1], d = Math.hypot(dx, dy), r = rad((i + 0.5) / N);
      o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); o.quaternion.setFromUnitVectors(UP, VA.set(dx / d, dy / d, 0)); o.scale.set(r, d * 1.12, r);
      const c = caps[i]; c.position.set(b[0], b[1], 0); c.quaternion.copy(o.quaternion); const rb = min(r, rad((i + 1.5) / N)); c.scale.set(rb * 0.96, 0.07, rb * 0.96);
    });
    const e = C[N], e0 = C[N - 1]; lip.position.set(e[0], e[1], 0); lip.quaternion.setFromUnitVectors(VA.set(0, 0, 1), VB.set(e0[0] - e[0], e0[1] - e[1], 0).normalize()); lip.scale.setScalar(rad(1));
    const g = S(0.06, 0.27, u); gust.position.set(L(0.95, mx, g * g), my + 0.18 * sin(g * PI), 0); show(gust, S(0.06, 0.11, u) * (1 - S(0.235, 0.28, u)) * 1.15);
    const q = S(0.68, 0.9, u); puff.position.set(e[0] - 0.12 - 0.3 * q, e[1] + 0.2 * q, 0); show(puff, S(0.68, 0.73, u) * (1 - S(0.82, 0.92, u)) * (0.9 + 0.5 * q));
    const hip = [0.5, 0.5 + 0.025 * sin(cycle * 2)];
    place(legs[2], [mx - 0.02, my - 0.44, 0], [hip[0], hip[1], 0]);
    feet.forEach((f, i) => { const ph = cycle + i * PI, fx = hip[0] + 0.2 * cos(ph), fy = 0.08 + 0.13 * max(0, -sin(ph)), z = i ? -0.25 : 0.25; f.position.set(fx, fy, z); place(legs[i], [hip[0], hip[1], 0], [fx, fy, z]); });
    tufts(u * 2.4);
  } };
}
sketch('full-windsock-internet--simple', windsock, 1.3, 0.86, 0, 6);

// ================================================================ internet: the mayfly, three lights
function mayfly() {
  const { G, R } = stage(-0.25);
  const BODY = '#e8a02c', DK = '#9a6c20';
  const make = () => {
    const F = free(grp(R)), skin = [];
    const paint = (mesh) => { skin.push([own(mesh), mesh.material.color.clone()]); return mesh; };
    paint(ball(F, BODY, 0.23, 0.22, 0.01, 0, 1.15, 1, 0.9));
    const hd = grp(F, 0.52, 0.08, 0); paint(ball(hd, BODY, 0.19, 0, 0, 0)); const eyes = [-1, 1].map((s) => eye(hd, 0.09, 0.05, s * 0.15, 0.115));
    for (const s of [-1, 1]) tube(hd, DK, [[0.04, 0.14, s * 0.05], [0.14, 0.33, s * 0.1], [0.3, 0.36, s * 0.14]], 0.018);
    const legs = []; for (const s of [-1, 1]) for (const x of [0.14, 0.33]) { const g = grp(F, x, -0.12, s * 0.09); tube(g, DK, [[0, 0, 0], [0.08, -0.16, s * 0.08], [0.2, -0.24, s * 0.07]], 0.024); legs.push(g); }
    const sh = new THREE.Shape(); sh.moveTo(0.12, 0); sh.quadraticCurveTo(0.16, 0.6, -0.1, 0.96); sh.quadraticCurveTo(-0.38, 0.72, -0.44, 0.3); sh.quadraticCurveTo(-0.34, 0.06, -0.12, 0); sh.lineTo(0.12, 0);
    const wings = [-1, 1].map((s) => { const w = grp(F, 0.2, 0.15, s * 0.07); paint(add(w, new THREE.ShapeGeometry(sh), '#cdeef8')); for (const e of [[-0.1, 0.88], [-0.3, 0.6], [-0.36, 0.28]]) rod(w, '#4a93b8', [0, 0, s * 0.008], [e[0], e[1], s * 0.008], 0.015); return { w, s }; });
    // the tail: three lit beads in a row, then two threads
    const tail = grp(F, -0.02, 0, 0); let at = tail; const joints = [], beads = [];
    for (let i = 0; i < 3; i++) { const j = grp(at, i ? -0.34 : -0.11, 0, 0); joints.push(j); const b = ball(j, '#fff06a', 0.19, -0.06, 0, 0); b.material = new THREE.MeshBasicMaterial({ color: '#fff06a' }); const g = ball(b, '#ffffff', 0.055, 0.04, 0.07, 0.15); g.material = new THREE.MeshBasicMaterial({ color: '#ffffff' }); torus(j, DK, 0.11, 0.035, 0.11, 0, 0).rotation.y = PI / 2; beads.push({ b, g }); at = j; }
    for (const s of [-1, 1]) tube(at, DK, [[-0.2, 0, 0], [-0.38, 0.06, s * 0.06], [-0.55, 0.19, s * 0.12]], 0.02);
    return { F, skin, eyes, legs, wings, joints, beads };
  };
  const old = make(), next = make();
  const lit = new THREE.Color('#fff06a'), off = new THREE.Color('#5a5670'), grey = new THREE.Color('#77748a');
  const pose = (M, u, gone, die) => {
    const flap = TAU * 24 * u;
    M.wings.forEach(({ w, s }) => { w.rotation.x = s * (0.32 + 0.38 * sin(flap) * (1 - 0.8 * die)); });
    M.legs.forEach((l, i) => { l.rotation.z = 0.2 * sin(u * TAU * 4 - 0.8 + i * 0.4); });
    M.joints.forEach((j, i) => { j.rotation.z = 0.11 * sin(u * TAU * 4 - 1 - i * 0.8) + 0.18 * die; });
    M.beads.forEach(({ b, g }, i) => { const k = gone[2 - i]; b.material.color.copy(lit).lerp(off, k); g.material.color.set('#ffffff').lerp(off, k); b.scale.setScalar(1 - 0.18 * k + 0.22 * hump(0, 1, k)); });
    M.skin.forEach(([mat, c]) => mat.color.copy(c).lerp(grey, die));
    M.eyes.forEach((e) => { e.scale.y = min(blink(u, 0.08, 0.44), 1 - 0.85 * die); });
  };
  return { G, tick(u) {
    const gone = [S(0.17, 0.23, u), S(0.36, 0.42, u), S(0.55, 0.61, u)], die = S(0.64, 0.72, u), sink = S(0.7, 0.86, u), born = S(0.76, 0.97, u);
    const bob = 0.09 * sin(u * TAU * 4), dip = -0.09 * (hump(0.19, 0.27, u) + hump(0.38, 0.46, u) + hump(0.57, 0.65, u));
    old.F.position.set(0.3 - 0.2 * sink, 1.0 + bob + dip - 0.7 * sink * sink, 0); old.F.rotation.z = -0.5 * die; show(old.F, 1 - S(0.79, 0.87, u)); pose(old, u, gone, die);
    next.F.position.set(0.3, L(0.4, 1.0, born) + bob * born, 0); next.F.rotation.z = 0.35 * (1 - born); show(next.F, S(0.76, 0.86, u)); pose(next, u, [0, 0, 0], 0);
  } };
}
sketch('mayfly-internet--simple', mayfly, 1.17, 1.08, 0, 7);

// ================================================================ internet: the possum and her three
function possumHead(p, k) {
  const H = grp(p); H.scale.setScalar(k);
  ball(H, '#f4f1ea', 0.26, 0, 0, 0, 1.05, 0.95, 1); cone(H, '#f4f1ea', 0.17, 0.36, 0.33, -0.06, 0).rotation.z = -PI / 2; ball(H, '#f08ca8', 0.065, 0.5, -0.06, 0);
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.07, 0.2, s * 0.17); ball(e, '#24212c', 0.12, -0.01, 0.04, s * 0.02, 0.6, 1, 1); ball(e, '#f08ca8', 0.06, 0.03, 0.04, s * 0.03, 0.6, 1, 1); return e; });
  for (const s of [-1, 1]) ball(H, '#3a3544', 0.1, 0.17, 0.06, s * 0.18, 1.2, 0.85, 0.7);
  return { H, ears, eyes: [-1, 1].map((s) => eye(H, 0.22, 0.07, s * 0.245, 0.07)) };
}
function possum() {
  const { G, R } = stage(0.15), grey = '#8e8a9c', PINK = '#f08ca8';
  const M = grp(R, -0.12, 0, 0), body = grp(M, 0, 0.62, 0);
  ball(body, grey, 0.45, 0, 0, 0, 1.55, 0.92, 0.95);
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.42, 0.4]) { const rd = link(M, grey, 0.07, 0.1), f = ball(M, PINK, 0.085, 0, 0, 0, 1.4, 0.7, 1); legs.push({ rd, f, x, s, ph: (x > 0 ? 0 : PI) + (s > 0 ? 0 : PI) }); }
  const tail = grp(body, -0.66, 0.02, 0); tube(tail, PINK, [[0, 0, 0], [-0.24, -0.14, 0.04], [-0.34, 0.18, 0.08], [-0.16, 0.3, 0.08]], 0.06);
  const neck = grp(body, 0.62, 0.02, 0); const h = possumHead(neck, 1.3); h.H.position.set(0.24, 0.1, 0); h.H.rotation.y = -0.3;
  for (const s of [-1, 1]) ball(h.H, '#9a4fe0', 0.125, 0.2, 0.075, s * 0.25, 1.35, 0.85, 0.5); tube(h.H, '#9a4fe0', [[0.3, 0.1, -0.26], [0.36, 0.15, 0], [0.3, 0.1, 0.26]], 0.045); h.eyes.forEach((e, i) => e.position.set(0.25, 0.075, (i ? 1 : -1) * 0.3));
  const COL = ['#e8574a', '#2fb6e8', '#6cc85a'], HX = [-0.54, -0.03, 0.48], HZ = [0.06, -0.12, 0.06];
  const young = COL.map((col) => { const j = free(grp(M)); j.scale.setScalar(0.92); ball(j, grey, 0.14, -0.03, 0.12, 0, 1.15, 1, 1); const jh = possumHead(j, 0.66); jh.H.position.set(0.09, 0.3, 0); jh.H.rotation.y = -0.55; torus(j, col, 0.12, 0.045, 0.04, 0.19, 0).rotation.set(PI / 2, -0.4, 0);
    tube(j, PINK, [[-0.15, 0.08, 0], [-0.27, 0.06, 0.04], [-0.31, 0.19, 0.05]], 0.028); const paws = [-1, 1].map((s) => ball(j, PINK, 0.05, 0.08, 0.01, s * 0.09, 1.4, 0.8, 1)); return { j, jh, paws }; });
  const tufts = ground(R, '#dcefff', 6, 2.4, 0.5);
  return { G, tick(u) {
    const cyc = u * TAU * 6, dist = u * 2.4, bob = 0.025 * sin(cyc * 2);
    body.position.y = 0.62 + bob; tail.rotation.x = 0.3 * sin(u * TAU * 3); neck.rotation.z = 0.06 * sin(cyc * 2 - 1) - 0.1 * win(0.22, 0.3, 0.42, 0.5, u); neck.rotation.y = 0.45 * win(0.28, 0.36, 0.55, 0.64, u);
    legs.forEach((l) => { const ph = cyc + l.ph, fx = l.x + 0.17 * cos(ph), fy = 0.065 + 0.11 * max(0, -sin(ph)); l.f.position.set(fx + 0.03, fy, l.s * 0.3); place(l.rd, [fx, fy, l.s * 0.3], [l.x, 0.55 + bob, l.s * 0.22]); });
    h.eyes.forEach((e) => { e.scale.y = blink(u, 0.12, 0.7); }); h.ears.forEach((e, i) => { e.rotation.z = 0.14 * sin(cyc * 2 - 2 + i); });
    young.forEach(({ j, jh, paws }, i) => {
      let x = HX[i], y = 0.95 + bob + 0.03 * sin(cyc * 2 - 1.2 - i), z = HZ[i], tilt = 0.08 * sin(cyc - i), run = 0;
      if (i === 0) {
        // the hindmost one slides off her side, scampers along the snow and hops back on
        const slide = S(0.2, 0.3, u), go = S(0.3, 0.5, u), back = S(0.55, 0.72, u), jump = S(0.74, 0.86, u);
        x = L(x, x - 0.14, slide); z = L(z, 0.66, slide); y = L(y, 0.02, slide * slide); tilt = L(tilt, 0, slide) + 0.6 * hump(0.21, 0.3, u);
        x = L(x, 0.62, go); x = L(x, HX[0], back); run = win(0.3, 0.34, 0.69, 0.74, u); y += 0.09 * run * Math.abs(sin(u * TAU * 16));
        if (u > 0.74) { x = HX[0]; y = L(0.02, 0.95 + bob, jump) + 0.4 * sin(PI * jump); z = L(0.66, 0.06, jump); tilt = 0.35 * sin(PI * jump) + 0.08 * sin(cyc) * jump; }
      }
      j.position.set(x, y, z); j.rotation.z = tilt; jh.H.rotation.y = -0.55 - 0.25 * sin(u * TAU * 2 + i * 2) * (i ? 1 : 0); jh.eyes.forEach((e) => { e.scale.y = blink(u, 0.15 + i * 0.27, 0.62 + i * 0.12); });
      paws.forEach((q, n) => { q.position.x = 0.08 + 0.07 * run * sin(u * TAU * 32 + n * PI); });
    });
    tufts(dist);
  } };
}
sketch('possum-internet--simple', possum, 1.18, 0.76, 0, 7);

// ================================================================ browser: the late picture
function lateFrame() {
  const { G, R } = stage(0.3), GOLD = '#ffc53d', GOLD2 = '#c98a1a';
  const F = grp(R), Fr = grp(F);
  bx(Fr, GOLD, 1.24, 0.17, 0.2, 0, 0.49, 0); bx(Fr, GOLD, 1.24, 0.17, 0.2, 0, -0.49, 0); bx(Fr, GOLD, 0.17, 1.14, 0.21, -0.54, 0, 0); bx(Fr, GOLD, 0.17, 1.14, 0.21, 0.54, 0, 0);
  for (const x of [-0.55, 0.55]) for (const y of [-0.5, 0.5]) ball(Fr, GOLD2, 0.13, x, y, 0.05);
  const pic = free(grp(Fr)); bx(pic, '#8fd4ff', 0.94, 0.84, 0.04, 0, 0, 0); ball(pic, '#fff06a', 0.14, 0.23, 0.2, 0.03, 1, 1, 0.3);
  const sh = new THREE.Shape([[-0.47, -0.42], [-0.15, 0.1], [0.06, -0.16], [0.2, -0.02], [0.47, -0.42]].map((q) => new THREE.Vector2(...q))); add(pic, new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }), '#3f9a58', 0, 0, 0.02);
  const legs = [-1, 1].map((k) => ({ k, l: link(R, GOLD2, 0.08), f: ball(R, '#8a5c18', 0.14, 0, 0, 0, 1.5, 0.7, 1.2) }));
  const dust = [-1, 1].map(() => { const g = free(grp(R)); for (const [x, y, r] of [[0, 0, 0.14], [0.17, -0.03, 0.09], [-0.15, -0.04, 0.09]]) ball(g, '#fff0da', r, x, y, 0); return g; });
  const tufts = ground(R, '#c9bfae', 6, 2.4, 0.45);
  // ground covered: trotting, then a smooth stop, standing, then off again
  const speed = (u) => 1 - win(0.32, 0.4, 0.88, 0.96, u), D = [0]; for (let i = 1; i <= 600; i++) D.push(D[i - 1] + speed((i - 0.5) / 600));
  return { G, tick(u) {
    const i = min(599, Math.floor(u * 600)), dist = L(D[i], D[i + 1], u * 600 - i) / D[600];
    const trot = speed(u), cyc = dist * TAU * 6;
    const pop = S(0.5, 0.55, u), gone = S(0.8, 0.87, u), sit = S(0.53, 0.61, u) * (1 - S(0.8, 0.9, u));
    const startle = hump(0.505, 0.58, u), look = hump(0.4, 0.5, u), bump = hump(0.6, 0.67, u);
    const y = 0.97 + 0.07 * Math.abs(sin(cyc)) * trot - 0.34 * sit + 0.2 * startle + 0.07 * bump;
    F.position.set(-0.06 * sit, y, 0); F.rotation.z = -0.07 * trot + 0.05 * sin(cyc) * trot + 0.1 * look * sin(u * TAU * 9) + 0.25 * sit;
    const sq = 1 - 0.12 * hump(0.59, 0.65, u); Fr.scale.set(2 - sq, sq, 1); Fr.position.y = -0.55 * (1 - sq);
    const s = pop * (1 - gone); pic.visible = s > 0.02; pic.scale.setScalar(max(0.001, s * (1 + 0.22 * hump(0.52, 0.62, u))));
    legs.forEach(({ k, l, f }) => {
      const ph = cyc + (k > 0 ? PI : 0), c = cos(F.rotation.z), sn = sin(F.rotation.z), hx = k * 0.3, hy = -0.53;
      const hip = [F.position.x + c * hx - sn * hy, y + sn * hx + c * hy];
      let fx = hx + 0.2 * cos(ph) * trot, fy = 0.1 + 0.16 * max(0, -sin(ph)) * trot;
      fx = L(fx, k * 0.3 + 0.55, sit); fy = L(fy, 0.13, sit); const z = k * 0.14 + 0.3 * sit * (k > 0 ? 0.6 : 1.1);
      f.position.set(fx, fy, z); f.rotation.z = 1.1 * sit; place(l, [hip[0], hip[1], 0], [fx, fy, z]);
    });
    dust.forEach((d, i) => { const k = S(0.58, 0.74, u); d.position.set((i ? 1 : -1) * (0.6 + 0.3 * k), 0.14 + 0.1 * k, 0.35); show(d, hump(0.57, 0.75, u)); });
    tufts(dist * 2.4);
  } };
}
sketch('late-frame-browser--simple', lateFrame, 1.18, 0.9, 0, 7);

// ================================================================ application: the door that will not shut
function door() {
  const { G, R } = stage(0.45), JAMB = '#b0362f', LEAF = '#2fa8a0', BR = '#ffd25a';
  const body = grp(R, -0.15, 0, 0);
  bx(body, JAMB, 0.18, 1.72, 0.28, -0.53, 0.86, 0); bx(body, JAMB, 0.18, 1.72, 0.28, 0.53, 0.86, 0); bx(body, JAMB, 1.3, 0.18, 0.32, 0, 1.79, 0); bx(body, '#6a2a26', 0.88, 0.07, 0.3, 0, 0.035, 0); bx(body, '#141826', 0.88, 1.66, 0.03, 0, 0.87, -0.12);
  const hinge = grp(body, -0.43, 0.08, 0.06), leaf = grp(hinge, 0.43, 0, 0);
  bx(leaf, LEAF, 0.84, 1.6, 0.1, 0, 0.8, 0); bx(leaf, '#cdeeff', 0.46, 0.34, 0.12, 0, 1.28, 0); ball(leaf, BR, 0.075, 0.28, 0.82, 0.09);
  ball(body, '#39405a', 0.22, 0, 1.91, 0.02, 1, 0.6, 1);
  const lamp = ball(body, '#ffffff', 0.25, 0, 2.08, 0.04), lm = own(lamp);
  const pupil = ball(body, INK, 0.095, 0.02, 2.08, 0.27), brow = bx(body, '#39405a', 0.5, 0.11, 0.16, 0, 2.32, 0.22);
  const foot = free(grp(body)), sole = grp(foot); ball(sole, BR, 0.23, 0, -0.04, 0, 1, 1.2, 0.6); ball(sole, '#fff0b0', 0.13, 0, -0.07, 0.11, 1, 1.25, 0.45);
  for (const [x, y, r] of [[-0.16, 0.3, 0.11], [0.02, 0.35, 0.08], [0.16, 0.3, 0.072], [0.26, 0.21, 0.064]]) { ball(sole, BR, r, x, y, 0); ball(sole, '#fff0b0', r * 0.5, x, y, r * 0.8, 1, 1, 0.5); }
  const thigh = link(foot, '#c98a1a', 0.09), shin = link(foot, '#c98a1a', 0.08), knee = ball(foot, '#c98a1a', 0.115, 0, 0, 0);
  for (const x of [-0.53, 0.53]) ball(body, '#39405a', 0.13, x, 0.07, 0.02, 1.25, 0.6, 1.4);
  const lines = [0, 1, 2].map((i) => { const o = free(rod(body, '#fff3b0', [0, -0.11, 0], [0, 0.11, 0], 0.035)); return o; });
  const OFF = new THREE.Color('#4a5068'), ON = new THREE.Color('#ff9a1f');
  const mix = (p, q, k) => p.map((v, i) => L(v, q[i], k));
  return { G, tick(u) {
    // open; swings to; the foot jumps in; it bounces wide, wavers, thinks; the foot goes home; it shuts; it opens again
    const a = kf(u, [0.08, 1.15], [0.12, 1.3], [0.22, 0.5], [0.25, 0.5], [0.31, 1.3], [0.37, 0.9], [0.43, 1.1], [0.5, 1.02], [0.64, 1.02], [0.7, 1.2], [0.78, 0], [0.8, 0.12], [0.82, 0], [0.88, 0], [0.98, 1.15]);
    hinge.rotation.y = -a;
    const kick = S(0.18, 0.225, u) * (1 - S(0.55, 0.66, u));
    const tgt = [0.31, 0.5, 0.62], restF = [0.45, 0.18, 0], hip = [0.4, 0.1, 0.02];
    const ankle = mix(restF, tgt, kick), kn = mix(hip, [0.9, 0.2, 0.42], kick);
    sole.position.set(...ankle); sole.scale.setScalar(max(0.001, 1.15 * S(0, 0.45, kick))); sole.rotation.z = -0.15 + 0.45 * hump(0.22, 0.32, u) + 0.2 * hump(0.45, 0.55, u);
    place(thigh, hip, kn); place(shin, kn, ankle); knee.position.set(...kn); foot.visible = kick > 0.03;
    const glare = win(0.23, 0.27, 0.34, 0.4, u), think = win(0.4, 0.45, 0.6, 0.66, u), shut = win(0.77, 0.8, 0.88, 0.93, u);
    lm.color.copy(ON).lerp(OFF, shut); lamp.scale.setScalar(1 + 0.3 * glare);
    pupil.position.set(0.02 + 0.13 * think * sin((u - 0.4) * TAU * 6), 2.08 - 0.03 * glare + 0.06 * think, 0.27 + 0.07 * glare); pupil.scale.y = max(0.06, min(blink(u, 0.06, 0.52, 0.96), 1 - shut));
    brow.position.y = 2.345 - 0.12 * glare + 0.012 * think - 0.22 * shut; brow.rotation.z = -0.38 * glare + 0.25 * think;
    lines.forEach((o, i) => { const an = -0.5 + i * 0.55; o.position.set(1.0 * cos(an) - 0.1 + 0.05, 0.75 + 0.55 * sin(an), 0.75); o.rotation.z = an - PI / 2; show(o, hump(0.215, 0.3, u)); });
    body.scale.set(1 + 0.04 * hump(0.775, 0.82, u), 1 - 0.05 * hump(0.775, 0.82, u) + 0.008 * sin(u * TAU * 4), 1); body.rotation.z = 0.04 * hump(0.23, 0.35, u) * sin(u * TAU * 22);
  } };
}
sketch('unsaved-door-application--simple', door, 1.34, 1.16, 0, 7);

// ================================================================ application: the sloth and the flower
const SL = '#b59a78', SLD = '#7d6350', FACE = '#f6ead0', MASK = '#4a2f2a';
function slothHead(p) {
  const H = grp(p); ball(H, SL, 0.32, 0, 0, 0); ball(H, FACE, 0.28, 0.1, -0.01, 0, 0.8, 0.95, 1.05); ball(H, INK, 0.065, 0.33, -0.03, 0, 1, 0.8, 1.4); const mouth = ball(H, MASK, 0.07, 0.3, -0.16, 0, 0.5, 0.25, 1.2);
  const eyes = [-1, 1].map((s) => { ball(H, MASK, 0.11, 0.25, 0.045, s * 0.15, 0.6, 0.8, 1.35).rotation.x = s * 0.5; const o = grp(H, 0.33, 0.065, s * 0.125); ball(o, '#fff8e0', 0.07, 0, 0, 0); ball(o, INK, 0.038, 0.055, 0, 0); return o; });
  return { H, mouth, eyes };
}
/** shoulder, elbow, hand: the elbow bends toward `bend`; two curled claws at the hand */
function arm(p, len, r = 0.1) {
  const a = link(p, SL, r, r * 0.85), b = link(p, SL, r * 0.85, r * 0.75), h = ball(p, SL, r, 0, 0, 0), k = ball(p, SL, r * 0.9, 0, 0, 0), c = grp(p);
  ball(c, SL, r * 1.1, 0, 0, 0); for (const z of [-1, 0, 1]) tube(c, FACE, [[0, 0, z * 0.035], [0.05, 0.14, z * 0.065], [0.18, 0.08, z * 0.085]], 0.028);
  return { c, set(H, F, bend) { const d = new THREE.Vector3(...F).sub(new THREE.Vector3(...H)), l = d.length(), mid = new THREE.Vector3(...H).addScaledVector(d, 0.5), n = new THREE.Vector3(...bend); n.addScaledVector(d, -n.dot(d) / max(1e-6, l * l)).normalize(); mid.addScaledVector(n, Math.sqrt(max(0, (len / 2) ** 2 - (l / 2) ** 2))); const K = mid.toArray(); place(a, H, K); place(b, K, F); h.position.set(...H); k.position.set(...K); c.position.set(...F); } };
}
function sloth() {
  const { G, R } = stage(-0.08), W = grp(R);
  bx(W, '#dfe3ee', 2.3, 2.05, 0.08, 0, 1.2, -0.55); bx(W, '#2f5597', 2.3, 0.26, 0.5, 0, 2.32, -0.25); bx(W, '#2f5597', 2.3, 0.12, 0.5, 0, 0.14, -0.15);
  for (const [i, c] of ['#e0604f', '#e6b84a', '#6cc06a'].entries()) ball(W, c, 0.075, -0.97 + i * 0.19, 2.32, 0.08);
  const P = grp(W, -0.38, 2.24, 0.08), B = grp(P, 0, -0.95, 0); B.scale.setScalar(1.15);
  ball(B, SL, 0.42, 0, 0, 0, 0.95, 1.15, 0.85); ball(B, FACE, 0.3, 0.06, -0.08, 0.14, 0.85, 1, 0.8);
  const hold = arm(W, 1.15), reach = arm(W, 1.55), legs = [-1, 1].map(() => arm(W, 0.62));
  const h = slothHead(B); h.H.position.set(0.08, 0.58, 0.22); h.H.rotation.y = -1.2;
  const flower = free(grp(W)); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ball(flower, '#ff4a5e', 0.16, cos(a) * 0.16, sin(a) * 0.16, 0, 1, 1, 0.45); } ball(flower, '#ffe04a', 0.095, 0, 0, 0.06);
  const stem = link(W, '#3f9a58', 0.035), leaf = ball(W, '#57b86e', 0.1, 0, 0, 0, 1.5, 0.5, 0.7);
  const jolts = [-1, 1].map((s) => { const g = free(grp(R)); for (const d of [0, 0.16]) tube(g, '#ffffff', [[s * d, 0.22, 0], [s * (d + 0.08), 0, 0], [s * d, -0.22, 0]], 0.032); return g; });
  const HOME = [0.76, 0.98, 0.14];
  const world = (o, q) => { o.updateWorldMatrix(true, false); W.updateWorldMatrix(true, false); return W.worldToLocal(o.localToWorld(new THREE.Vector3(...q))).toArray(); };
  return { G, tick(u) {
    const shake = win(0.27, 0.3, 0.37, 0.42, u), br = sin(u * TAU * 4);
    W.position.x = 0.1 * shake * sin(u * TAU * 26);
    P.rotation.z = 0.11 * shake * sin(u * TAU * 26 - 1.6) + 0.025 * sin(u * TAU * 2);
    hold.set(world(B, [-0.3, 0.32, 0]), [-0.95, 2.26, 0.2], [-1, -0.2, 0.3]); hold.c.rotation.z = 0.2;
    // reach, very slowly; the shake sends the hand home; reach again, all the way; bring it to the face; munch
    const try1 = kf(u, [0.04, 0], [0.27, 0.78], [0.3, 0.8], [0.36, 0]), try2 = kf(u, [0.44, 0], [0.66, 1]), t = max(try1 * (u < 0.4 ? 1 : 0), try2);
    const bring = S(0.69, 0.79, u), back = S(0.87, 0.995, u);
    const rest = [0.3, 0.86, 0.45], grab = [HOME[0] - 0.06, HOME[1] - 0.04, HOME[2] + 0.08], face = [0.16, 1.55, 0.62];
    let tip = rest.map((v, i) => L(v, grab[i], t)); tip = tip.map((v, i) => L(v, face[i], bring)); tip = tip.map((v, i) => L(v, rest[i], back));
    tip[1] += 0.12 * sin(PI * min(1, t)) * (1 - bring);
    reach.set(world(B, [0.32, 0.28, 0.1]), tip, [0.1, -0.25, 1]); reach.c.rotation.z = -1.3;
    legs.forEach((l, i) => { const s = i ? 1 : -1; l.set(world(B, [s * 0.2, -0.36, 0.08]), world(B, [s * 0.34, -0.66 + 0.025 * br, 0.3]), [s, 0, 0.5]); l.c.rotation.z = PI; });
    const munch = win(0.79, 0.81, 0.88, 0.9, u), surprise = win(0.28, 0.31, 0.38, 0.43, u);
    h.H.rotation.z = -0.22 * t * (1 - bring) + 0.14 * surprise + 0.06 * sin(u * TAU * 24) * munch; h.H.position.y = 0.58 + 0.012 * br;
    const open = 0.55 + 0.65 * surprise - 0.4 * win(0.7, 0.76, 0.9, 0.94, u); h.eyes.forEach((e) => { e.scale.set(1, max(0.12, open * blink(u, 0.14, 0.52)), 1); });
    h.mouth.scale.y = 0.25 + 0.8 * surprise + 0.55 * munch * Math.abs(sin(u * TAU * 24));
    // the flower goes with the hand once picked, is eaten, and another grows
    const picked = S(0.66, 0.7, u), eaten = S(0.79, 0.88, u), grow = S(0.88, 1, u);
    const sway = 0.025 * sin(u * TAU * 3);
    const tall = kf(u, [0.67, HOME[1] - 0.04], [0.76, 0.55], [0.88, 0.55], [0.99, HOME[1] - 0.04]);
    const pos = [L(HOME[0] + sway, tip[0] + 0.04, picked), L(HOME[1], tip[1] + 0.12, picked), L(HOME[2], tip[2] + 0.08, picked)];
    if (u > 0.885) { flower.position.set(HOME[0] + sway, tall + 0.04, HOME[2]); show(flower, grow); } else { flower.position.set(...pos); show(flower, 1 - eaten); }
    place(stem, [0.78, 0.18, 0.1], [HOME[0] + sway, tall, HOME[2] - 0.05]); leaf.position.set(0.89, 0.45, 0.12);
    jolts.forEach((g, i) => { g.position.set((i ? 1.32 : -1.32), 1.9, 0.3); show(g, shake); });
  } };
}
sketch('sloth-application--simple', sloth, 1.56, 1.31, 0, 7);

// ================================================================ bytecode: the brass window
function peephole() {
  const { G, R } = stage(0.25), WOOD = '#8a5236', BRASS = '#e8b84a', DK = '#6a4020';
  const rail = free(grp(R)); bx(rail, WOOD, 2.75, 0.22, 0.34, 0, 0.11, 0); bx(rail, '#b0724a', 2.75, 0.05, 0.36, 0, 0.24, 0);
  const BX = [-0.92, -0.46, 0, 0.46, 0.92], PAIR = [2, 3], Y = 0.82;
  const beads = BX.map((x, i) => { const g = free(grp(R, x, Y, 0)); const red = PAIR.includes(i); ball(g, red ? '#ff4f4f' : '#f4ead2', 0.19, 0, 0, 0); ball(g, '#ffffff', 0.045, 0.06, 0.07, 0.16); return g; });
  for (const x of BX) rod(rail, '#cfd8ee', [x, 0.2, 0], [x, 0.68, 0], 0.035);
  const W = grp(R), head = grp(W);
  for (const y of [-0.36, 0.36]) bx(head, BRASS, 1.2, 0.12, 0.16, 0, y, 0);
  for (const s of [-1, 1]) { bx(head, BRASS, 0.12, 0.84, 0.16, s * 0.57, 0, 0); ball(head, DK, 0.08, s * 0.57, -0.38, 0.07); }
  const lid = grp(head, 0, 0.3, 0.07), flap = bx(lid, '#c04a30', 1.04, 1, 0.07, 0, -0.5, 0), edge = grp(lid);
  bx(edge, DK, 1.08, 0.085, 0.11, 0, 0, 0); for (let i = -3; i <= 3; i++) rod(edge, INK, [i * 0.14, -0.02, 0.05], [i * 0.17, -0.16, 0.1], 0.028, 0.01);
  const legs = [-1, 1].map((s) => ({ s, up: link(W, '#cfd8ee', 0.075), tip: link(W, '#8f9bc0', 0.012, 0.075), hip: ball(W, '#cfd8ee', 0.11, 0, 0, 0), knee: ball(W, '#cfd8ee', 0.078, 0, 0, 0) }));
  return { G, tick(u) {
    // walks in from the left, stops over the red pair, squints, shuts its lid, opens on nothing, walks back
    const A = -0.45, B = 0.23;
    const go = S(0.06, 0.34, u), ret = S(0.72, 0.96, u), cx = L(L(A, B, go), A, ret);
    const walking = win(0.06, 0.1, 0.3, 0.34, u) + win(0.72, 0.76, 0.92, 0.96, u), cyc = (cx - A) / (B - A) * TAU * 3;
    const squint = win(0.35, 0.39, 0.43, 0.46, u), slam = win(0.45, 0.48, 0.57, 0.61, u), proud = hump(0.63, 0.7, u);
    const hy = 0.9 + 0.05 * Math.abs(sin(cyc)) * walking - 0.05 * squint - 0.1 * hump(0.47, 0.52, u) + 0.16 * proud + 0.012 * sin(u * TAU * 5);
    head.position.set(cx, hy, 0.34); head.rotation.z = 0.06 * sin(cyc) * walking - 0.08 * squint + 0.04 * sin(u * TAU * 3);
    const h = 0.1 + 0.14 * squint, down = max(0.06, L(h, 0.72, slam) * blink(u, 0.2, 0.83)); flap.scale.y = down; flap.position.y = -down / 2; edge.position.y = -down;
    legs.forEach(({ s, up, tip, hip, knee }, i) => {
      const lift = 0.2 * max(0, sin(cyc + i * PI)) * walking, fx = cx + s * 0.72 + 0.1 * cos(cyc + i * PI) * walking;
      const H = [cx + s * 0.57, hy - 0.36, 0.34], F = [fx, lift + 0.02, 0.6], K = [L(H[0], F[0], 0.5) + s * 0.16, L(H[1], F[1], 0.5), 0.5];
      place(up, H, K); place(tip, F, K); hip.position.set(...H); knee.position.set(...K);
    });
    const gone = S(0.49, 0.53, u), close = 0, back = S(0.73, 0.86, u);
    beads.forEach((g, i) => { const red = PAIR.includes(i); g.position.set(BX[i], red ? L(Y, 0.4, gone * (1 - back)) + 0.06 * hump(0.37, 0.45, u) + close : Y, 0); if (red) show(g, max(1 - gone, back)); });
  } };
}
sketch('peephole-frame-bytecode--simple', peephole, 1.24, 0.74, 0, 7);

// ================================================================ bytecode: the tongs and the nuts
function tongs() {
  const { G, R } = stage(0.55), WOOD = '#d79a52', DK = '#7a4a2a', BRASS = '#f0c24a', CUP = '#8b95ad';
  const nut = (r) => { const g = free(grp(R)); ball(g, '#c8803c', r, 0, 0, 0, 1, 1.05, 1); ball(g, '#7a4a26', r * 0.95, 0, r * 0.45, 0, 1.08, 0.6, 1.08); rod(g, '#7a4a26', [0, r * 0.9, 0], [r * 0.25, r * 1.35, 0], r * 0.12); return g; };
  const small = [nut(0.18), nut(0.18)], big = nut(0.36);
  const T = grp(R);
  const legs = [-1, 1].map((s) => { const rail = link(T, WOOD, 0.085, 0.105), grip = link(T, DK, 0.115, 0.115), cup = grp(T);
    bx(cup, CUP, 0.1, 0.46, 0.46, s * 0.21, 0.23, 0); bx(cup, CUP, 0.22, 0.08, 0.46, s * 0.12, 0.465, 0); for (const z of [-0.23, 0.23]) bx(cup, CUP, 0.22, 0.46, 0.06, s * 0.12, 0.23, z);
    return { s, rail, grip, cup }; });
  const hinge = grp(T); rod(hinge, BRASS, [0, 0, -0.17], [0, 0, 0.17], 0.16); ball(hinge, DK, 0.07, 0, 0, 0.19);
  const neck = grp(hinge, 0, 0.12, 0); rod(neck, BRASS, [0, 0, 0], [0, 0.18, 0], 0.045);
  const cap = grp(neck, 0, 0.24, 0); rod(cap, '#e0473a', [0, 0.08, 0], [0, -0.1, 0], 0.07, 0.21); ball(cap, '#fff6b0', 0.095, 0, -0.12, 0);
  return { G, tick(u) {
    const come = S(0.04, 0.24, u), leave = S(0.82, 0.98, u), tx = L(L(-0.24, 0, come), -0.24, leave);
    const walking = win(0.04, 0.08, 0.2, 0.24, u) + win(0.82, 0.85, 0.95, 0.98, u), cyc = (tx + 0.24) / 0.24 * TAU;
    const look = win(0.25, 0.28, 0.31, 0.33, u) * -1 + win(0.31, 0.34, 0.37, 0.39, u), wind = win(0.37, 0.42, 0.43, 0.46, u);
    const clap = S(0.44, 0.47, u) * (1 - S(0.51, 0.55, u)), bang = hump(0.465, 0.52, u), amazed = win(0.56, 0.6, 0.63, 0.67, u);
    const again = S(0.69, 0.73, u) * (1 - S(0.77, 0.82, u)), bang2 = hump(0.725, 0.77, u);
    const swing = L(L(L(L(0.74, 0.94, wind), 0.05, clap), 0.84, amazed), 0.05, again) + 0.012 * sin(u * TAU * 5);
    // the two nuts are squeezed together and turn into one; the jaws never go further in than the surface of what they hold
    // the exchange takes a few pictures: the two close up into the one, and later the one parts into the two
    const made = S(0.455, 0.53, u), split = S(0.715, 0.79, u), k = u < 0.6 ? made : 1 - split;
    const hasBig = k > 0.02, twins = k < 0.98;
    const size = L(0.5, 1, k);
    const need = hasBig ? 0.36 * size - 0.03 : (u > 0.4 && u < 0.8 ? 0.3 : 0);
    const spread = max(swing, need);
    const hy = 1.34 - 0.14 * wind + 0.1 * clap - 0.07 * (bang + bang2) + 0.1 * again + 0.12 * amazed + 0.05 * Math.abs(sin(cyc)) * walking;
    T.position.x = tx - 0.04 * amazed; T.rotation.z = 0;
    hinge.position.set(0, hy, 0); neck.rotation.z = -0.6 * look + 0.1 * sin(u * TAU * 30) * hump(0.47, 0.58, u) + 0.25 * amazed;
    legs.forEach(({ s, rail, grip, cup }, i) => {
      const lift = 0.16 * max(0, sin(cyc + i * PI)) * walking + 0.14 * (bang + bang2);
      const fx = s * (spread + 0.04); cup.position.set(fx, lift, 0); const top = [fx + s * 0.2, lift + 0.44, 0];
      place(rail, top, [s * 0.05, hy, 0]); place(grip, top, [L(top[0], 0, 0.34), L(top[1], hy, 0.34), 0]);
    });
    // the small ones ride just inside the jaws
    const x = min(0.3, max(0.18, spread - 0.13)) * (1 - 0.5 * k);
    small.forEach((g, i) => { g.position.set((i ? 1 : -1) * x, 0.19, 0.02); show(g, twins ? 1 - 0.4 * k : 0); });
    big.position.set(0.04 * amazed, L(0.19, 0.37, k) + 0.2 * hump(0.55, 0.65, u), 0.02); show(big, hasBig ? size * (1 + 0.1 * hump(0.56, 0.65, u)) : 0);
  } };
}
sketch('sum-nutcracker-bytecode--simple', tongs, 1.26, 0.9, 0, 7);

// ================================================================ internet: the echo hare
function hare() {
  const { G, R } = stage(0.1), WH = '#f4f7ff', BLUE = '#3f8fe8';
  const H = grp(R), B = grp(H, 0, 0.5, 0);
  ball(B, WH, 0.4, -0.08, 0, 0, 1.25, 1, 0.95); ball(B, WH, 0.17, -0.62, 0.12, 0);
  const hd = grp(B, 0.4, 0.34, 0); ball(hd, WH, 0.3, 0, 0, 0); ball(hd, WH, 0.17, 0.2, -0.08, 0, 1.1, 0.8, 1); ball(hd, '#f08ca8', 0.055, 0.39, -0.05, 0);
  const eyes = [-1, 1].map((s) => eye(hd, 0.14, 0.08, s * 0.24, 0.085));
  const ears = [-1, 1].map((s) => { const e = grp(hd, -0.06, 0.22, s * 0.13); ball(e, WH, 0.11, 0, 0.3, 0, 0.75, 3.1, 0.9); ball(e, BLUE, 0.095, 0, 0.6, 0, 0.82, 1.5, 0.95); return { e, s }; });
  const haunch = [-1, 1].map((s) => ball(B, WH, 0.24, -0.3, -0.12, s * 0.27, 1.1, 1, 0.7));
  const hind = [-1, 1].map((s) => ({ s, o: ball(H, WH, 0.11, -0.16, 0.07, s * 0.29, 2.3, 0.7, 1) }));
  const fore = [-1, 1].map((s) => ({ s, leg: link(H, WH, 0.075), o: ball(H, WH, 0.09, 0.36, 0.06, s * 0.17, 1.4, 0.75, 1) }));
  const ring = free(torus(R, '#8fd0ff', 1, 0.035, -0.1, 0.04, 0)); ring.rotation.x = PI / 2;
  const tufts = ground(R, '#cfe3ff', 6, 2.4, 0.55);
  return { G, tick(u) {
    const thump = win(0.1, 0.13, 0.15, 0.18, u), still = S(0.16, 0.2, u) * (1 - S(0.54, 0.58, u)), heard = win(0.56, 0.6, 0.72, 0.78, u);
    const hop = S(0.72, 0.9, u), air = sin(PI * hop), crouch = hump(0.66, 0.74, u) + hump(0.89, 0.97, u);
    H.position.y = 0.55 * air;
    B.position.y = 0.5 - 0.07 * crouch - 0.04 * thump + 0.012 * sin(u * TAU * 4) * (1 - still); B.rotation.z = 0.22 * sin(TAU * hop) - 0.1 * still * (1 - heard);
    B.scale.set(1 + 0.06 * crouch, 1 - 0.09 * crouch, 1);
    hd.rotation.y = -0.35 * still; hd.rotation.z = -0.22 * still * (1 - heard) + 0.14 * heard;
    ears.forEach(({ e, s }) => { let z = 0.35 + 0.12 * sin(u * TAU * 3 + s); z = L(z, 1.25, still); if (s > 0) z = L(z, -0.1 - 0.16 * hump(0.57, 0.62, u) * sin(u * TAU * 24), heard); else z = L(z, 0.75, heard); e.rotation.z = z + 0.35 * air; e.rotation.x = s * 0.16; });
    eyes.forEach((e) => { e.scale.y = max(0.1, min(blink(u, 0.04, 0.86), 1 - 0.85 * win(0.2, 0.26, 0.5, 0.56, u))); e.scale.x = 1 + 0.2 * heard; });
    hind.forEach(({ s, o }) => { o.position.set(-0.16 - 0.2 * air, 0.07 + (s > 0 ? 0.24 * hump(0.04, 0.12, u) : 0) + 0.04 * air, s * 0.29); o.rotation.z = -0.5 * air; });
    fore.forEach(({ s, leg, o }) => { o.position.set(0.36 + 0.14 * air, 0.065 + 0.16 * air, s * 0.17); place(leg, [o.position.x - 0.03, o.position.y, s * 0.17], [0.24, B.position.y - 0.14, s * 0.15]); });
    // the thump runs out across the snow and comes back
    const out = S(0.14, 0.33, u), back = S(0.38, 0.57, u), r = L(L(0.25, 1.15, out), 0.3, back);
    ring.scale.set(r, r * 0.62, 1); ring.visible = u > 0.13 && u < 0.585; ring.material = m('#8fd0ff');
    ring.scale.z = max(0.001, S(0.13, 0.17, u) * (1 - S(0.54, 0.585, u)) * (1 - 0.35 * out * (1 - back)));
    tufts(2.4 * hop);
  } };
}
sketch('echo-hare-internet', hare, 1.3, 0.9, 0, 6);

// ================================================================ internet: the shuffling buntings
function bunting(p, col) {
  const g = free(grp(p)), B = grp(g, 0, 0.27, 0);
  ball(B, col, 0.21, 0, 0, 0, 1.05, 1, 0.95); ball(B, '#ffffff', 0.14, 0.07, -0.07, 0.04, 1, 0.9, 1.1);
  const head = grp(B, 0.08, 0.17, 0); ball(head, col, 0.145, 0, 0, 0); cone(head, '#ffa02a', 0.055, 0.13, 0.18, -0.01, 0).rotation.z = -PI / 2;
  for (const s of [-1, 1]) { ball(head, INK, 0.034, 0.07, 0.035, s * 0.125); ball(head, '#ffffff', 0.012, 0.085, 0.05, s * 0.152); }
  const wings = [-1, 1].map((s) => { const w = grp(B, -0.02, 0.05, s * 0.17); ball(w, col, 0.13, -0.08, -0.03, s * 0.015, 1.5, 0.75, 0.35); return { w, s }; });
  cone(B, col, 0.07, 0.19, -0.24, 0.04, 0).rotation.z = PI / 2 - 0.25;
  const feet = [-1, 1].map((s) => rod(g, '#ffa02a', [0.02, 0.02, s * 0.07], [0.01, 0.14, s * 0.07], 0.022));
  return { g, B, head, wings, feet };
}
function buntings() {
  const { G, R } = stage(-0.16);
  const COL = ['#eef8ff', '#8fd0ff', '#3f86e0', '#2a2f8c'], START = [2, 0, 3, 1];
  const birds = COL.map((c) => bunting(R, c)), SP = 0.77, X = (i) => (i - 1.5) * SP;
  const snow = free(grp(R)); bx(snow, '#dce8f8', 2.75, 0.1, 0.5, 0, -0.06, 0);
  const SWAPS = [[0.32, [0, 1]], [0.45, [2, 3]], [0.58, [1, 2]]], DUR = 0.11;
  return { G, tick(u) {
    birds.forEach((b, id) => {
      let slot = START.indexOf(id), x = X(slot), y = 0, z = 0, fly = 0, face = 1;
      let order = START.slice();
      for (const [t, [i, j]] of SWAPS) {
        const k = S(t, t + DUR, u), who = order[i] === id ? i : order[j] === id ? j : -1;
        if (who >= 0) { const to = who === i ? j : i; x += (X(to) - X(who)) * k; y += 0.58 * sin(PI * k) * (who === i ? 1 : 0.55); z += (who === i ? -0.3 : 0.3) * sin(PI * k); }
        [order[i], order[j]] = [order[j], order[i]];
      }
      const n = START.indexOf(id);
      // off together up to the right; the next jumble drops in from the upper left
      const off = S(0.74 + 0.035 * id, 0.86 + 0.035 * id, u), land = S(0.058 * n, 0.09 + 0.058 * n, u);
      let px = x, py = y;
      if (u > 0.73) { px = x + 0.3 * off * off; py = 0.95 * off; fly = S(0.73 + 0.035 * id, 0.76 + 0.035 * id, u); }
      else if (u < 0.28) { px = x - 0.2 * (1 - land) ** 2; py = 0.95 * (1 - land) ** 1.5; fly = 1 - S(0.07 + 0.058 * n, 0.1 + 0.058 * n, u); }
      b.g.position.set(px, py, z); show(b.g, 1.04 * (u > 0.73 ? 1 - S(0.83 + 0.035 * id, 0.87 + 0.035 * id, u) : S(0.058 * n, 0.058 * n + 0.035, u)));
      const flap = sin(u * TAU * 22 + id);
      b.wings.forEach(({ w, s }) => { w.rotation.x = -s * (fly * (0.9 + 0.8 * flap) + 1.3 * min(1, y * 3) * (0.6 + 0.4 * flap)); });
      b.head.rotation.z = -0.5 * hump(0.66 + 0.005 * id, 0.73 + 0.005 * id, u) + 0.05 * sin(u * TAU * 3 + id * 2); b.head.rotation.y = 0.5 * sin(u * TAU * 4 + id * 2.1) * (1 - fly);
      b.B.position.y = 0.27 + 0.012 * sin(u * TAU * 6 + id) - 0.04 * hump(0.68, 0.76, u);
    });
  } };
}
sketch('shuffle-buntings-internet', buntings, 1.28, 0.66, 0, 7);

// ================================================================ browser: the cookie mouse
function cookieMouse() {
  const { G, R } = stage(0.2), FUR = '#b5784a', PINK = '#f59ab0';
  const M = grp(R), turn = grp(M), B = grp(turn, 0, 0.45, 0);
  ball(B, FUR, 0.33, -0.05, 0, 0, 1.05, 1.1, 0.92); ball(B, '#f4dcc0', 0.23, 0.1, -0.05, 0, 0.8, 1.05, 0.9);
  const hd = grp(B, 0.08, 0.42, 0); ball(hd, FUR, 0.25, 0, 0, 0); cone(hd, FUR, 0.16, 0.3, 0.23, -0.05, 0).rotation.z = -PI / 2; ball(hd, PINK, 0.055, 0.39, -0.05, 0);
  const ears = [-1, 1].map((s) => { const e = grp(hd, -0.08, 0.2, s * 0.2); ball(e, FUR, 0.17, 0, 0.05, 0, 0.45, 1, 1); ball(e, PINK, 0.12, 0.04, 0.05, 0, 0.45, 1, 1); return e; });
  const eyes = [-1, 1].map((s) => eye(hd, 0.15, 0.07, s * 0.18, 0.075));
  const tail = grp(B, -0.34, -0.2, 0); tube(tail, PINK, [[0, 0, 0], [-0.27, -0.12, 0.03], [-0.45, 0.02, 0.06], [-0.42, 0.28, 0.06]], 0.035);
  const feet = [-1, 1].map((s) => ({ s, leg: link(turn, FUR, 0.07), o: ball(turn, PINK, 0.075, 0, 0, 0, 1.7, 0.7, 1) }));
  const cookie = grp(B, 0.44, 0.02, 0.06);
  // a round biscuit with one bite out of its top edge; a second bite is a piece that goes
  const shape = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = 1.75 + (i / 40) * (TAU - 1.3), q = [cos(a) * 0.3, sin(a) * 0.3]; if (i) shape.lineTo(...q); else shape.moveTo(...q); } shape.quadraticCurveTo(0.02, 0.08, cos(1.75) * 0.3, sin(1.75) * 0.3);
  add(cookie, new THREE.ExtrudeGeometry(shape, { depth: 0.1, bevelEnabled: false }), '#e8a94a', 0, 0, -0.05);
  for (const [x, y] of [[-0.12, 0.08], [0.02, -0.14], [0.14, -0.04], [-0.14, -0.1]]) ball(cookie, '#5a3018', 0.047, x, y, 0.055);
  const piece = grp(cookie, cos(1.18) * 0.21, sin(1.18) * 0.21, 0); ball(piece, '#e8a94a', 0.11, 0, 0, 0, 1, 1, 0.45);
  const paws = [-1, 1].map((s) => ({ s, leg: link(B, FUR, 0.055), o: ball(B, PINK, 0.065, 0, 0, 0) }));
  const crumbs = [0, 1, 2].map(() => free(ball(R, '#e8a94a', 0.045, 0, 0, 0)));
  return { G, tick(u) {
    const go = S(0.04, 0.24, u), home = S(0.78, 0.96, u), x = L(L(-0.42, 0.3, go), -0.42, home);
    const running = win(0.04, 0.07, 0.21, 0.24, u) + win(0.78, 0.81, 0.93, 0.96, u), cyc = (x + 0.42) / 0.72 * TAU * 4;
    turn.rotation.y = PI * win(0.73, 0.79, 0.95, 1, u);
    const lift = win(0.26, 0.31, 0.45, 0.5, u), hop = hump(0.4, 0.49, u) + hump(0.49, 0.56, u), nib = win(0.57, 0.61, 0.7, 0.74, u);
    M.position.set(x, 0.26 * hop + 0.04 * Math.abs(sin(cyc)) * running, 0);
    B.rotation.z = -0.2 * running + 0.08 * lift; hd.rotation.z = 0.25 * lift - 0.2 * nib + 0.1 * nib * sin(u * TAU * 40); hd.rotation.y = -0.2;
    cookie.position.set(0.46 - 0.1 * nib - 0.04 * lift, L(0.02, 0.62, lift) + 0.24 * nib + 0.015 * sin(u * TAU * 5), 0.08 + 0.18 * lift); cookie.rotation.z = 0.12 * sin(u * TAU * 8) * lift;
    paws.forEach(({ s, leg, o }) => { o.position.set(cookie.position.x - 0.2, cookie.position.y - 0.16, s * 0.2 + 0.02); place(leg, [0.12, 0.1, s * 0.24], o.position.toArray()); });
    piece.scale.setScalar(max(0.001, 1 - S(0.63, 0.66, u) + S(0.83, 0.87, u))); piece.visible = u < 0.66 || u > 0.83;
    crumbs.forEach((c, i) => { const k = S(0.63 + i * 0.015, 0.75 + i * 0.015, u); c.position.set(x + 0.45 + 0.14 * i, L(0.9, 0.04, k * k), 0.3); show(c, hump(0.63 + i * 0.015, 0.77 + i * 0.015, u)); });
    eyes.forEach((e) => { e.scale.y = max(0.12, min(blink(u, 0.15, 0.9), 1 - 0.85 * win(0.4, 0.43, 0.54, 0.57, u))); });
    ears.forEach((e, i) => { e.rotation.x = (i ? -1 : 1) * 0.12 * sin(u * TAU * 4); e.rotation.z = -0.3 * running; }); tail.rotation.z = 0.2 * sin(u * TAU * 6) + 0.3 * hop;
    feet.forEach(({ s, leg, o }) => { const ph = cyc + (s > 0 ? PI : 0); o.position.set(0.04 + 0.15 * cos(ph) * running, 0.06 + 0.11 * max(0, -sin(ph)) * running, s * 0.19); place(leg, o.position.toArray(), [-0.04, 0.27, s * 0.15]); });
  } };
}
sketch('cookie-mouse-browser', cookieMouse, 1.06, 0.8, 0, 7);

// ================================================================ browser: the two-tone pigeon
function pigeon() {
  const { G, R } = stage(0.05);
  const P = grp(R), B = grp(P, 0, 0.72, 0), skin = [];
  const paint = (mesh, a, b) => { const mat = own(mesh); skin.push([mat, new THREE.Color(a), new THREE.Color(b)]); return mesh; };
  const light = '#f4f6fb', dark = '#4a4f66';
  paint(ball(B, light, 0.45, -0.05, 0, 0, 1.3, 0.95, 0.95), light, dark);
  const tail = grp(B, -0.55, 0.05, 0); paint(cone(tail, light, 0.2, 0.55, -0.15, 0, 0), '#dde2ee', '#373b50').rotation.z = PI / 2 - 0.2;
  const wings = [-1, 1].map((s) => { const w = grp(B, 0.02, 0.1, s * 0.38); paint(ball(w, light, 0.3, -0.18, -0.08, s * 0.03, 1.4, 0.7, 0.28), '#cdd4e4', '#5d637e'); return { w, s }; });
  const neck = grp(B, 0.38, 0.14, 0); paint(rod(neck, light, [0, 0, 0], [0.13, 0.34, 0], 0.21, 0.16), light, dark);
  const hd = grp(neck, 0.16, 0.42, 0); paint(ball(hd, light, 0.23, 0, 0, 0), light, dark); cone(hd, '#ff9a2a', 0.085, 0.24, 0.29, -0.03, 0).rotation.z = -PI / 2;
  const eyes = [-1, 1].map((s) => eye(hd, 0.09, 0.05, s * 0.19, 0.082));
  const legs = [-1, 1].map((s) => ({ s, leg: link(P, '#ff7a6a', 0.05), o: ball(P, '#ff7a6a', 0.09, 0, 0, 0, 1.8, 0.5, 1.1) }));
  const specks = [[0.2, 0.28], [-0.15, 0.36], [-0.42, 0.14], [0.02, 0.05], [0.34, -0.02], [-0.25, -0.12], [0.1, -0.24], [-0.52, -0.06]].flatMap(([x, y]) => [-1, 1].map((s) => { const k = 1 - ((x + 0.05) / 0.585) ** 2 - (y / 0.43) ** 2; const sp = ball(B, '#dfe4f4', 0.055, x, y, s * (0.43 * Math.sqrt(max(0.05, k)) + (y < 0.16 && y > -0.2 && x < 0.2 && x > -0.45 ? 0.09 : 0.005))); return sp; }));
  const tufts = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * TAU; const g = free(grp(B)); paint(cone(g, light, 0.07, 0.22, 0, 0, 0), light, dark); g.userData.a = a; return g; });
  return { G, tick(u) {
    const r1 = hump(0.26, 0.44, u), r2 = hump(0.74, 0.92, u), ruffle = r1 + r2;
    const k = S(0.33, 0.37, u) * (1 - S(0.81, 0.85, u));
    skin.forEach(([mat, a, b]) => mat.color.copy(a).lerp(b, k));
    specks.forEach((s) => show(s, k));
    const shake = sin(u * TAU * 40) * ruffle;
    B.scale.set(1 + 0.14 * ruffle, 1 + 0.2 * ruffle, 1 + 0.14 * ruffle); B.rotation.z = 0.07 * shake; B.position.y = 0.72 + 0.06 * ruffle;
    const strut = win(0.02, 0.05, 0.1, 0.13, u) + win(0.46, 0.49, 0.54, 0.57, u), cyc = u * TAU * 16;
    const peck = hump(0.12, 0.2, u) + hump(0.19, 0.26, u) + hump(0.58, 0.66, u) + hump(0.65, 0.72, u);
    neck.rotation.z = -1.75 * peck + 0.18 * sin(cyc) * strut + 0.2 * ruffle; hd.rotation.z = 0.5 * peck + 0.12 * sin(u * TAU * 3); neck.position.x = 0.38 + 0.06 * sin(cyc) * strut;
    wings.forEach(({ w, s }) => { w.rotation.x = -s * (0.75 * ruffle + 0.25 * ruffle * sin(u * TAU * 34)); });
    tail.rotation.z = 0.25 * peck + 0.3 * shake;
    tufts.forEach((g) => { const a = g.userData.a; g.position.set(-0.05 + cos(a) * 0.55, sin(a) * 0.42, 0.22 * sin(a * 2)); g.rotation.z = a - PI / 2; show(g, ruffle * 1.1); });
    eyes.forEach((e) => { e.scale.y = max(0.12, min(blink(u, 0.08, 0.53, 0.97), 1 - 0.85 * ruffle)); });
    legs.forEach(({ s, leg, o }, i) => { const lift = 0.1 * max(0, sin(cyc / 1 + i * PI)) * strut; o.position.set(0.05 + s * 0.02, 0.045 + lift, s * 0.19); place(leg, o.position.toArray(), [-0.03, B.position.y - 0.27, s * 0.17]); });
  } };
}
sketch('dark-mode-pigeon-browser', pigeon, 1.02, 0.82, 0, 7);

// ================================================================ browser: the fox that leaves no tracks
function fox() {
  const { G, R } = stage(-0.05), OR = '#f27a24', CREAM = '#fff0da', DK = '#3a2430';
  const F = grp(R, 0.55, 0, 0), B = grp(F, 0, 0.72, 0);
  ball(B, OR, 0.3, 0, 0, 0, 1.65, 0.95, 0.9); ball(B, CREAM, 0.2, 0.24, -0.1, 0, 1.1, 0.9, 1.05);
  const neck = grp(B, 0.4, 0.12, 0), hd = grp(neck, 0.14, 0.26, 0); rod(neck, OR, [-0.02, -0.02, 0], [0.12, 0.24, 0], 0.17, 0.15);
  ball(hd, OR, 0.29, 0, 0, 0); ball(hd, CREAM, 0.17, 0.17, -0.11, 0, 1.3, 0.75, 1.15); rod(hd, CREAM, [0.2, -0.09, 0], [0.47, -0.09, 0], 0.115, 0.07); ball(hd, INK, 0.072, 0.47, -0.085, 0);
  const ears = [-1, 1].map((s) => { const e = grp(hd, -0.08, 0.23, s * 0.17); cone(e, OR, 0.13, 0.32, 0, 0.09, 0); cone(e, DK, 0.07, 0.2, 0.06, 0.06, 0); return e; });
  for (const s of [-1, 1]) ball(hd, DK, 0.13, 0.18, 0.06, s * 0.2, 0.9, 0.75, 0.75); tube(hd, DK, [[0.21, 0.08, -0.23], [0.3, 0.1, 0], [0.21, 0.08, 0.23]], 0.055);
  const eyes = [-1, 1].map((s) => eye(hd, 0.27, 0.07, s * 0.23, 0.07));
  const tail = grp(B, -0.45, 0.06, 0); ball(tail, OR, 0.2, -0.36, 0, 0, 2, 0.9, 0.9); ball(tail, CREAM, 0.14, -0.78, 0, 0, 1.5, 0.95, 0.95);
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.32, 0.3]) legs.push({ x, s, ph: (x > 0 ? 0 : 0.25) + (s > 0 ? 0 : 0.5), leg: link(F, OR, 0.05, 0.085), o: ball(F, DK, 0.08, 0, 0, 0, 1.3, 0.8, 1) });
  // a pale path, leant a little toward us so that the marks on it can be seen
  const path = free(grp(R, 0, -0.05, 0.14)); path.rotation.x = 0.22; bx(path, '#c4cde0', 2.95, 0.07, 0.8, 0.05, 0, 0);
  const MARKS = [-0.98, -0.58, -0.18], SPAWN = 0.24, D = 1.34;
  const prints = MARKS.map((x, i) => { const g = free(grp(path, x, 0.045, i % 2 ? 0.27 : 0.17)); ball(g, DK, 0.105, -0.04, 0, 0, 1, 0.22, 1.3); for (const [px, pz] of [[0.1, -0.14], [0.15, 0], [0.1, 0.14]]) ball(g, DK, 0.05, px, 0, pz, 1.1, 0.45, 1.2); return g; });
  return { G, tick(u) {
    // walks (from u 0.66 round to 0.3), stops, looks back, and brushes the marks out from the oldest forward
    const v = frac(u - 0.66), dist = D * S(0, 0.64, v);
    const walk = win(0, 0.07, 0.57, 0.64, v), cyc = dist / D * 2;
    const glance = win(0.3, 0.37, 0.62, 0.68, u), glad = win(0.57, 0.6, 0.64, 0.67, u);
    const down = win(0.34, 0.41, 0.58, 0.65, u), tipX = L(-0.9, -0.06, S(0.42, 0.56, u));
    B.position.y = 0.72 + 0.035 * sin(cyc * TAU * 2) * walk + 0.008 * sin(u * TAU * 5); B.rotation.z = 0.04 * sin(cyc * TAU) * walk;
    neck.rotation.y = -1.65 * glance; hd.rotation.y = -0.3 * glance; hd.rotation.z = -0.06 + 0.06 * sin(cyc * TAU * 2) * walk + 0.12 * glad;
    legs.forEach((l) => { const p = frac(cyc + l.ph), up = p > 0.65 ? sin(PI * (p - 0.65) / 0.35) : 0, fx = l.x + (p < 0.65 ? 0.2 - 0.4 * p / 0.65 : -0.2 + 0.4 * S(0.65, 1, p)) * 1; l.o.position.set(l.x + (fx - l.x) * walk, 0.06 + 0.2 * up * walk, l.s * 0.2); place(l.leg, l.o.position.toArray(), [l.x, B.position.y - 0.12, l.s * 0.17]); });
    const pivot = F.position.x - 0.45, dx = pivot - tipX, dy = 0.73, len = Math.hypot(dx, dy);
    tail.rotation.z = L(-0.45 + 0.08 * sin(cyc * TAU * 2 - 1) * walk + 0.05 * sin(u * TAU * 4), Math.atan2(dy, dx), down);
    tail.rotation.y = 0.14 * sin(u * TAU * 3) * (1 - down) + 0.3 * down; tail.position.z = 0.13 * down; tail.scale.set(L(1, len / 0.98, down), 1, 1);
    eyes.forEach((e) => { e.scale.y = max(0.1, min(blink(u, 0.2, 0.46), 1 - 0.9 * glad)); }); ears.forEach((e, i) => { e.rotation.z = 0.12 * sin(u * TAU * 4 + i * 2); });
    prints.forEach((g, i) => {
      const x = MARKS[i] + (D - dist), born = S(SPAWN, SPAWN - 0.1, x), swept = u > 0.3 && u < 0.66 ? S(MARKS[i] - 0.1, MARKS[i] + 0.06, tipX) * S(0.4, 0.43, u) : 0;
      g.position.x = x; show(g, born * (1 - swept));
    });
  } };
}
sketch('private-fox-browser', fox, 1.3, 0.72, 0, 7);

// ================================================================ browser: the reload finch
function finch() {
  const { G, R } = stage(0.1), GR = '#4fc25a', DG = '#2a8a44', YE = '#f4e27a';
  const post = free(grp(R)); rod(post, '#8a5a3a', [0, 0, 0], [0, 0.42, 0], 0.08); rod(post, '#a86f48', [-0.34, 0.44, 0], [0.34, 0.44, 0], 0.075);
  const F = free(grp(R)), B = grp(F);
  ball(B, GR, 0.33, 0, 0, 0, 1.05, 1, 0.95); ball(B, YE, 0.24, 0.11, -0.08, 0, 0.95, 0.95, 1.05);
  const hd = grp(B, 0.14, 0.28, 0); ball(hd, GR, 0.22, 0, 0, 0); cone(hd, '#ff9a2a', 0.085, 0.19, 0.26, -0.02, 0).rotation.z = -PI / 2;
  const eyes = [-1, 1].map((s) => eye(hd, 0.1, 0.05, s * 0.18, 0.08));
  const wings = [-1, 1].map((s) => { const w = grp(B, -0.02, 0.07, s * 0.3); ball(w, DG, 0.22, -0.1, -0.05, s * 0.02, 1.4, 0.7, 0.3); return { w, s }; });
  const tail = grp(B, -0.3, 0.03, 0); cone(tail, DG, 0.11, 0.32, -0.13, 0.02, 0).rotation.z = PI / 2 - 0.3; tube(tail, DG, [[-0.2, 0.06, 0], [-0.4, 0.2, 0], [-0.38, 0.36, 0], [-0.26, 0.32, 0]], 0.028);
  const mess = [[-0.1, 0.34, 0.1, 0.5], [-0.3, 0.2, -0.12, 1.2], [-0.34, -0.1, 0.15, 2.0], [0.02, -0.33, 0.12, 3.3], [0.3, -0.16, -0.14, 4.1], [-0.2, 0.05, 0.31, 1.6]].map(([x, y, z, a]) => { const g = grp(B, x, y, z); cone(g, GR, 0.07, 0.26, 0, 0.08, 0); g.rotation.z = a; return g; });
  const tuft = grp(hd, -0.02, 0.19, 0); for (const k of [-1, 1]) cone(tuft, GR, 0.05, 0.22, k * 0.05, 0.07, 0).rotation.z = -k * 0.6;
  const feet = [-1, 1].map((s) => ball(F, '#ff9a2a', 0.07, 0.04, -0.33, s * 0.12, 1.3, 0.8, 1));
  const trail = Array.from({ length: 9 }, (_, i) => free(ball(R, '#c9f5cf', 0.075 - i * 0.005, 0, 0, 0)));
  const HOME = 0.85, RAD = 0.48;
  const path = (k) => [RAD * sin(k * TAU), HOME + RAD * (1 - cos(k * TAU))];
  return { G, tick(u) {
    const crouch = hump(0.3, 0.38, u), k = kf(u, [0.36, 0], [0.62, 1]), k0 = S(0.36, 0.62, u), fly = win(0.36, 0.39, 0.6, 0.64, u);
    const [x, y] = path(k0), land = hump(0.61, 0.69, u);
    F.position.set(x, y + 0.08 - 0.09 * crouch - 0.1 * land, 0); F.rotation.z = TAU * k0; F.scale.setScalar(1.25);
    B.scale.set(1 + 0.1 * crouch + 0.1 * land, 1 - 0.14 * crouch - 0.14 * land + 0.012 * sin(u * TAU * 5), 1);
    const rumpled = 1 - S(0.4, 0.56, u) + S(0.86, 0.99, u);
    mess.forEach((g, i) => show(g, rumpled * (1 + 0.1 * sin(u * TAU * 4 + i)))); show(tuft, rumpled);
    const proud = hump(0.66, 0.86, u);
    wings.forEach(({ w, s }) => { w.rotation.x = -s * (0.25 * rumpled + fly * (0.9 + 0.7 * sin(u * TAU * 26)) + 0.4 * proud); w.rotation.z = -0.2 * rumpled * (s > 0 ? 1 : -0.5); });
    hd.rotation.z = -0.18 * (1 - S(0.3, 0.36, u)) - 0.18 * S(0.9, 1, u) + 0.28 * proud; hd.rotation.y = 0.45 * win(0.1, 0.14, 0.18, 0.22, u) - 0.45 * win(0.2, 0.24, 0.27, 0.3, u);
    tail.rotation.z = 0.12 * sin(u * TAU * 3) + 0.3 * proud * sin(u * TAU * 20);
    eyes.forEach((e) => { e.scale.y = max(0.1, min(blink(u, 0.07, 0.94), 1 - 0.85 * win(0.68, 0.71, 0.8, 0.84, u))); });
    trail.forEach((o, i) => { const kk = S(0.36, 0.62, u - 0.016 * (i + 1) - 0.01); const [a, b] = path(kk); o.position.set(a, b, -0.1); show(o, win(0.4, 0.45, 0.62, 0.72, u - 0.006 * i)); });
  } };
}
sketch('refresh-finch-browser', finch, 1.26, 1.14, 0, 6);

// ================================================================ application: the notification bird
function bellBird() {
  const { G, R } = stage(0.1), BL = '#4f8fe0', DB = '#2f5aa8', GOLD = '#ffd23a';
  const F = free(grp(R)), B = grp(F, 0, 0.62, 0);
  ball(B, BL, 0.42, 0, 0, 0, 1.05, 0.95, 0.95); ball(B, '#e6f0ff', 0.3, 0.14, -0.1, 0, 0.95, 0.9, 1.05);
  const hd = grp(B, 0.14, 0.45, 0); ball(hd, BL, 0.27, 0, 0, 0); cone(hd, '#ff9a2a', 0.09, 0.23, 0.32, -0.02, 0).rotation.z = -PI / 2;
  const eyes = [-1, 1].map((s) => eye(hd, 0.13, 0.06, s * 0.21, 0.095));
  const collar = torus(B, '#e8403c', 0.25, 0.065, 0.11, 0.27, 0); collar.rotation.set(PI / 2 - 0.0, 0, 0); collar.rotation.y = -0.3;
  const bell = grp(B, 0.42, 0.2, 0.1); ball(bell, GOLD, 0.15, 0, -0.14, 0, 1, 1, 1); add(bell, new THREE.CylinderGeometry(0.15, 0.2, 0.09, 18), GOLD, 0, -0.21, 0); ball(bell, '#8a5a10', 0.055, 0, -0.29, 0); torus(bell, GOLD, 0.055, 0.022, 0, 0.02, 0);
  const wings = [-1, 1].map((s) => { const w = grp(B, -0.08, 0.1, s * 0.39); ball(w, DB, 0.27, -0.14, -0.07, s * 0.03, 1.4, 0.7, 0.3); return { w, s }; });
  const tail = grp(B, -0.4, 0.05, 0); cone(tail, DB, 0.14, 0.48, -0.19, 0.05, 0).rotation.z = PI / 2 - 0.4;
  const legs = [-1, 1].map((s) => ({ s, leg: link(F, '#ff9a2a', 0.04), o: ball(F, '#ff9a2a', 0.075, 0, 0, 0, 1.7, 0.55, 1.1) }));
  const rings = [0, 1, 2, 3, 4, 5].map((i) => { const g = free(grp(R)); const s = i < 3 ? -1 : 1; tube(g, '#fff06a', [[-0.02 * s, 0.14, 0], [0.07 * s, 0, 0], [-0.02 * s, -0.14, 0]], 0.035); return { g, s, i: i % 3 }; });
  return { G, tick(u) {
    // in the air at the join: flutters down from there, and at the end climbs back to it
    const arrive = S(0, 0.17, u), leave = S(0.85, 1, u), air = 1 - S(0.13, 0.17, u) + S(0.84, 0.87, u);
    const hop1 = hump(0.2, 0.28, u), hop2 = hump(0.29, 0.37, u);
    const x = u < 0.6 ? L(-0.62, -0.42, arrive) + 0.2 * S(0.2, 0.28, u) + 0.2 * S(0.29, 0.37, u) : L(-0.02, -0.62, leave);
    const y = 0.55 * (u < 0.6 ? 1 - arrive : leave) + 0.04 * sin(u * TAU * 12) * air + 0.22 * (hop1 + hop2);
    F.position.set(x, y, 0);
    const r1 = win(0.4, 0.43, 0.52, 0.56, u), r2 = win(0.68, 0.71, 0.79, 0.83, u), ring = r1 + r2, sh = sin(u * TAU * 30);
    B.rotation.z = 0.12 * sh * ring + 0.1 * hop1; B.position.y = 0.62 + 0.04 * ring + 0.01 * sin(u * TAU * 5); B.scale.y = 1 - 0.1 * (hump(0.17, 0.21, u) + hump(0.83, 0.87, u));
    bell.rotation.z = 0.9 * ring * sin(u * TAU * 30 - 1.4) + 0.12 * sin(u * TAU * 7) - 0.3 * B.rotation.z; bell.scale.setScalar(1 + 0.25 * ring);
    const wait = win(0.55, 0.59, 0.65, 0.69, u);
    hd.rotation.y = -0.5 * wait; hd.rotation.x = 0.4 * wait; hd.rotation.z = 0.1 * ring * sh;
    eyes.forEach((e) => { e.scale.y = blink(u, 0.6, 0.64, 0.25); });
    wings.forEach(({ w, s }) => { w.rotation.x = -s * (air * (0.8 + 0.8 * sin(u * TAU * 24)) + 0.6 * (hop1 + hop2)); });
    tail.rotation.z = 0.15 * sin(u * TAU * 4) + 0.2 * ring * sh;
    legs.forEach(({ s, leg, o }) => { o.position.set(0.04, 0.042 + 0.1 * air, s * 0.17); place(leg, o.position.toArray(), [-0.02, B.position.y - 0.3, s * 0.15]); });
    rings.forEach(({ g, s, i }) => { const k = frac(u * 14 + i / 3); g.position.set(x + 0.42 + s * (0.34 + 0.34 * k), 0.68 + y + 0.1 * k, 0.3); show(g, ring * sin(PI * k) * (0.9 + 0.6 * k)); });
  } };
}
sketch('bell-bird-application', bellBird, 1.14, 0.95, 0, 6);

// ================================================================ application: the settling hen
function hen() {
  const { G, R } = stage(0), WH = '#e9e6de', SPK = '#4a4a5a', RED = '#e8403c';
  const H = grp(R), B = grp(H, 0, 0.7, 0);
  ball(B, WH, 0.5, 0, 0, 0, 1.15, 0.95, 1);
  for (let i = 0; i < 30; i++) { const y = 1 - 2 * (i + 0.5) / 30, a = i * 2.4, r = Math.sqrt(1 - y * y); ball(B, SPK, 0.05, cos(a) * r * 0.567, y * 0.47, sin(a) * r * 0.493); }
  // its tail: a ring of dots that light one after another
  rod(B, SPK, [-0.4, 0.22, 0], [-0.58, 0.4, 0], 0.07);
  const tail = grp(B, -0.66, 0.66, 0); torus(tail, SPK, 0.3, 0.04, 0, 0, 0);
  const dots = Array.from({ length: 8 }, (_, i) => { const a = PI / 2 - i / 8 * TAU; const d = ball(tail, '#55607a', 0.095, cos(a) * 0.3, sin(a) * 0.3, 0); d.material = new THREE.MeshBasicMaterial({ color: '#55607a' }); return d; });
  const DIM = new THREE.Color('#5a6284'), LIT = new THREE.Color('#ffe64a');
  const hd = grp(B, 0.42, 0.45, 0); ball(hd, WH, 0.25, 0, 0, 0); rod(B, WH, [0.3, 0.15, 0], [0.42, 0.42, 0], 0.22, 0.19);
  cone(hd, '#ffa02a', 0.095, 0.23, 0.29, -0.01, 0).rotation.z = -PI / 2; for (const [x, y, r] of [[-0.1, 0.24, 0.09], [0.02, 0.28, 0.105], [0.14, 0.23, 0.08]]) ball(hd, RED, r, x, y, 0, 1, 1, 0.55); ball(hd, RED, 0.07, 0.19, -0.16, 0, 0.8, 1.4, 0.8);
  const eyes = [-1, 1].map((s) => eye(hd, 0.11, 0.06, s * 0.2, 0.085));
  const wings = [-1, 1].map((s) => { const w = grp(B, 0.04, 0.08, s * 0.5); ball(w, '#cfcbc4', 0.3, -0.14, -0.08, s * 0.01, 1.3, 0.75, 0.25); return { w, s }; });
  const legs = [-1, 1].map((s) => ({ s, leg: link(H, '#ffa02a', 0.055), o: ball(H, '#ffa02a', 0.1, 0, 0, 0, 1.8, 0.45, 1.2) }));
  return { G, tick(u) {
    // two turns, a look, a half sit, up again, one more turn, and down
    const spin = kf(u, [0.04, 0], [0.34, 2], [0.5, 2], [0.66, 3]);
    H.rotation.y = TAU * spin + 0.15;
    const turning = win(0.04, 0.08, 0.3, 0.34, u) + win(0.5, 0.53, 0.63, 0.66, u);
    const half = hump(0.37, 0.51, u), sit = S(0.69, 0.77, u) * (1 - S(0.91, 0.98, u)), cyc = spin * TAU * 4;
    const y = 0.7 + 0.045 * Math.abs(sin(cyc)) * turning - 0.16 * half - 0.24 * sit + 0.05 * hump(0.76, 0.82, u) + 0.008 * sin(u * TAU * 6);
    B.position.y = y; B.rotation.x = 0.09 * sin(cyc) * turning + 0.09 * sin(u * TAU * 16) * hump(0.76, 0.86, u); B.scale.set(1 + 0.07 * sit, 1 - 0.04 * sit, 1 + 0.07 * sit);
    hd.rotation.z = -0.15 * turning + 0.12 * sin(cyc * 2) * turning - 0.1 * sit; hd.rotation.y = 0.6 * win(0.34, 0.37, 0.39, 0.42, u) - 0.6 * win(0.4, 0.43, 0.46, 0.49, u);
    eyes.forEach((e) => { e.scale.y = max(0.1, min(blink(u, 0.02, 0.36, 0.67), 1 - 0.9 * S(0.78, 0.82, u) * (1 - S(0.9, 0.93, u)))); });
    wings.forEach(({ w, s }) => { w.rotation.x = -s * (0.45 * half + 0.6 * hump(0.75, 0.83, u) + 0.12 * turning); });
    // the ring stays facing us while she turns; the light runs round it, and all of it shines once she is down
    tail.rotation.y = 0.4 - H.rotation.y;
    const ready = win(0.75, 0.8, 0.9, 0.96, u);
    dots.forEach((d, i) => { const k = max(0, cos(TAU * (u * 8 - i / 8))) ** 3, on = L(k, 1, ready); d.material.color.copy(DIM).lerp(LIT, on); d.scale.setScalar(1 + 0.3 * on); });
    legs.forEach(({ s, leg, o }, i) => { const lift = 0.13 * max(0, sin(cyc + i * PI)) * turning; o.position.set(0.05 + 0.14 * sit, 0.042 + lift, s * 0.2); place(leg, o.position.toArray(), [0, max(0.2, y - 0.34), s * 0.18]); });
  } };
}
sketch('loading-hen-application', hen, 1.14, 0.92, 0, 7);

// ================================================================ application: the bin bot
function binBot() {
  const { G, R } = stage(0.15), BODY = '#57c2b4', DK = '#2f7f78', PAPER = '#fbf7e8';
  const T = grp(R), B = grp(T, 0, 0.22, 0);
  add(B, new THREE.CylinderGeometry(0.46, 0.36, 0.86, 24, 1, true), BODY, 0, 0.43, 0); add(B, new THREE.CylinderGeometry(0.36, 0.36, 0.05, 24), DK, 0, 0.02, 0);
  const inner = add(B, new THREE.CylinderGeometry(0.4, 0.4, 0.04, 24), '#173c3a', 0, 0.7, 0);
  torus(B, DK, 0.46, 0.045, 0, 0.86, 0).rotation.x = PI / 2; torus(B, DK, 0.4, 0.03, 0, 0.27, 0).rotation.x = PI / 2;
  const hinge = grp(B, -0.46, 0.9, 0), lid = grp(hinge, 0.46, 0, 0); add(lid, new THREE.CylinderGeometry(0.49, 0.49, 0.09, 24), DK, 0, 0.02, 0); ball(lid, BODY, 0.13, 0, 0.1, 0, 1, 0.8, 1);
  const eyes = [-1, 1].map((s) => { const g = grp(B, 0, 0.56, 0); g.rotation.y = -0.85 + s * 0.45; ball(g, PALE, 0.14, 0, 0, 0.42, 1, 1, 0.55); ball(g, INK, 0.075, 0.035, 0, 0.49, 1, 1, 0.6); return g; });
  const feet = [-1, 1].map((s) => ({ s, leg: link(T, DK, 0.07), o: ball(T, '#ffb02a', 0.14, 0, 0, 0, 1.5, 0.6, 1.1) }));
  const ball_ = free(grp(R)); add(ball_, new THREE.IcosahedronGeometry(0.19, 0), PAPER); add(ball_, new THREE.IcosahedronGeometry(0.17, 0), '#d8d2c0').rotation.set(0.7, 0.4, 0.2);
  const HOME = -0.6, AT = 0.02, BX = 0.82;
  return { G, tick(u) {
    const go = S(0.05, 0.2, u), home = S(0.82, 0.97, u), x = L(L(HOME, AT, go), HOME, home);
    const walking = win(0.05, 0.08, 0.17, 0.2, u) + win(0.82, 0.85, 0.94, 0.97, u), cyc = (x - HOME) / (AT - HOME) * TAU * 2;
    const open = max(win(0.21, 0.25, 0.34, 0.38, u), win(0.56, 0.585, 0.65, 0.7, u)), gulp = hump(0.34, 0.42, u), queasy = win(0.44, 0.48, 0.54, 0.57, u), burp = hump(0.56, 0.66, u);
    T.position.set(x, 0, 0); T.rotation.z = 0.09 * sin(cyc) * walking - 0.1 * hump(0.21, 0.32, u) + 0.06 * sin(u * TAU * 26) * queasy + 0.14 * burp;
    B.scale.set(1 + 0.1 * gulp - 0.07 * burp + 0.05 * queasy, 1 - 0.13 * gulp + 0.12 * burp + 0.008 * sin(u * TAU * 5), 1 + 0.1 * gulp - 0.07 * burp + 0.05 * queasy);
    hinge.rotation.z = 1.9 * open + 0.12 * queasy * max(0, sin(u * TAU * 22));
    const pat = win(0.69, 0.72, 0.8, 0.82, u), tap = Math.abs(sin((u - 0.7) * TAU * 14));
    // the paper ball: up over the rim and in; later out again in a high arc, back to where it lay
    const up = S(0.25, 0.34, u), out = S(0.59, 0.69, u);
    if (u < 0.45) { ball_.position.set(L(BX, x, up), L(0.19, 1.0, up) + 0.75 * sin(PI * up) - 0.3 * S(0.32, 0.36, u), 0.12 * (1 - up)); ball_.rotation.z = -up * TAU; show(ball_, 1.3 * (1 - S(0.34, 0.37, u))); }
    else { ball_.position.set(L(x, BX, out), L(0.85, 0.19, out) + 0.85 * sin(PI * out) + 0.07 * hump(0.69, 0.74, u) - 0.035 * pat * tap, 0.12 * out); ball_.rotation.z = out * TAU; show(ball_, 1.3 * S(0.585, 0.615, u)); }
    eyes.forEach((e) => { e.scale.y = max(0.12, min(blink(u, 0.02, 0.77), 1 - 0.85 * max(win(0.36, 0.39, 0.45, 0.49, u), win(0.72, 0.75, 0.79, 0.81, u)))); e.position.y = 0.56 + 0.03 * queasy * sin(u * TAU * 20); });
    feet.forEach(({ s, leg, o }, i) => {
      let fx = 0.04 + 0.1 * cos(cyc + i * PI) * walking, fy = 0.085 + 0.13 * max(0, -sin(cyc + i * PI)) * walking;
      if (s > 0) { fx = L(fx, BX - x - 0.08, pat); fy = L(fy, 0.45 + 0.02 - 0.08 * tap, pat); }
      o.position.set(fx, fy, s * 0.24 - (s > 0 ? 0.1 * pat : 0)); place(leg, o.position.toArray(), [0, 0.3, s * 0.2]);
    });
  } };
}
sketch('bin-bot-application', binBot, 1.24, 1.0, 0, 7);

// ================================================================ bytecode: the coffee beetle
function beetle() {
  const { G, R } = stage(0.12), BR = '#a85e30', DK = '#4a2412', TAN = '#f2d39a';
  const T = grp(R), B = grp(T, 0, 0.74, 0);
  const RX = 0.82, RY = 0.6, RZ = 0.44;
  ball(B, BR, 1, 0, 0, 0, RX, RY, RZ);
  // the crease: one big S down the face of the bean
  const face = (x, y) => RZ * Math.sqrt(max(0, 1 - (x / RX) ** 2 - (y / RY) ** 2));
  const crease = (dy, col, r, dz) => tube(B, col, Array.from({ length: 13 }, (_, i) => { const x = -0.7 + 1.4 * i / 12, y = -0.15 * sin(x / 0.7 * PI) - 0.07 + dy; return [x, y, face(x, y) + dz]; }), r);
  crease(0, DK, 0.065, 0); crease(0.06, TAN, 0.025, 0.015);
  const shine = ball(B, '#ffe9c4', 0.09, -0.34, 0.31, face(-0.34, 0.31), 1.7, 0.7, 0.3); shine.rotation.z = 0.4;
  const eyes = [-1, 1].map((s) => { const e = grp(B, s * 0.2, 0.5, 0.2); rod(e, DK, [0, -0.1, 0], [0, 0.14, 0], 0.045); ball(e, PALE, 0.15, 0, 0.23, 0); const p = ball(e, INK, 0.082, 0, 0.23, 0.11); return { e, p, s }; });
  const legs = []; for (const s of [-1, 1]) [-0.5, 0, 0.5].forEach((x, i) => legs.push({ x, s, ph: (i + (s > 0 ? 0 : 1)) % 2 * PI, a: link(T, DK, 0.055), b: link(T, DK, 0.045), k: ball(T, DK, 0.062, 0, 0, 0), f: ball(T, DK, 0.085, 0, 0, 0, 1.4, 0.7, 1) }));
  return { G, tick(u) {
    // walks sideways, shuts up into a plain bean, rocks, a glint, and opens again
    const go = S(0.02, 0.3, u), home = S(0.76, 0.98, u), x = L(L(-0.32, 0.32, go), -0.32, home);
    const moving = win(0.02, 0.06, 0.26, 0.3, u) + win(0.76, 0.8, 0.94, 0.98, u), cyc = (x + 0.32) / 0.64 * TAU * 3;
    const shut = S(0.34, 0.42, u) * (1 - S(0.62, 0.7, u)), rock = sin((u - 0.42) * TAU * 9) * win(0.41, 0.45, 0.52, 0.62, u);
    const y = L(0.74 + 0.035 * Math.abs(sin(cyc)) * moving, RY, shut) + 0.14 * hump(0.66, 0.74, u);
    T.position.x = x + 0.1 * rock; B.position.y = y; B.rotation.z = -0.22 * rock + 0.05 * sin(cyc) * moving; B.scale.set(1 + 0.05 * hump(0.4, 0.45, u), 1 - 0.06 * hump(0.4, 0.45, u) + 0.008 * sin(u * TAU * 5) * (1 - shut), 1);
    const toward = L(1, -1, S(0.7, 0.78, u) * (1 - S(0.96, 1, u)));
    eyes.forEach(({ e, p, s }) => { e.position.set(s * 0.2, L(0.5, 0.12, shut), L(0.2, 0.02, shut)); e.rotation.z = -s * 0.2 * (1 - shut) + 0.1 * sin(u * TAU * 6 + s); p.position.x = 0.05 * toward; p.scale.y = max(0.1, blink(u, 0.2, 0.74, 0.9)); });
    legs.forEach((l) => {
      const p = cyc + l.ph, fx = l.x * 1.3 + 0.12 * cos(p) * moving, fy = 0.06 + 0.14 * max(0, -sin(p)) * moving;
      const H = [l.x * 0.8, y - 0.3, l.s * 0.2], F = [L(fx, l.x * 0.7, shut), L(fy, y - 0.25, shut), L(l.s * 0.42, l.s * 0.14, shut)], K = [L((H[0] + F[0]) / 2 + l.x * 0.25, l.x * 0.75, shut), L(y - 0.27, y - 0.27, shut), L(l.s * 0.45, l.s * 0.16, shut)];
      place(l.a, H, K); place(l.b, K, F); l.k.position.set(...K); l.f.position.set(...F);
    });
    const g = S(0.46, 0.6, u), gx = L(-0.6, 0.6, g); shine.position.set(L(-0.34, gx, win(0.44, 0.47, 0.59, 0.62, u)), 0.31, face(L(-0.34, gx, win(0.44, 0.47, 0.59, 0.62, u)), 0.31)); shine.scale.set(1.7 * (1 + 0.7 * hump(0.46, 0.6, u)), 0.7 * (1 + 0.5 * hump(0.46, 0.6, u)), 0.3);
  } };
}
sketch('coffee-beetle-bytecode', beetle, 1.06, 0.72, 0, 7);

// ================================================================ bytecode: the toad and its caps
function toad() {
  const { G, R } = stage(-0.1), SK = '#8fa83c', DK = '#647a28', BEL = '#e8dfa0';
  const T = grp(R), B = grp(T, 0, 0.36, 0);
  ball(B, SK, 0.45, 0, 0, 0, 1.15, 0.75, 1); ball(B, BEL, 0.34, 0.2, -0.07, 0, 0.9, 0.75, 1.05);
  for (const [x, y, z] of [[-0.25, 0.27, 0.25], [-0.4, 0.14, -0.2], [-0.05, 0.3, -0.3], [-0.38, 0.05, 0.36]]) ball(B, DK, 0.075, x, y, z);
  const hd = grp(B, 0.3, 0.22, 0); ball(hd, SK, 0.29, 0, 0, 0, 1, 0.82, 1.15); const mouth = ball(hd, '#5a2030', 0.16, 0.2, -0.09, 0, 0.7, 0.16, 1.4);
  const eyes = [-1, 1].map((s) => { ball(hd, SK, 0.14, 0.04, 0.17, s * 0.24); return eye(hd, 0.14, 0.21, s * 0.27, 0.11); });
  const legs = [-1, 1].map((s) => ({ s, thigh: ball(T, DK, 0.2, -0.3, 0.23, s * 0.42, 1.25, 0.95, 0.65), foot: ball(T, SK, 0.11, -0.2, 0.06, s * 0.48, 2, 0.55, 1), fore: link(T, SK, 0.085), hand: ball(T, SK, 0.1, 0.45, 0.055, s * 0.3, 1.5, 0.55, 1.1) }));
  const cap = (p, col, r) => { const g = grp(p); add(g, new THREE.CylinderGeometry(r * 0.55, r * 0.9, 0.2, 18), col, 0, 0.1, 0); add(g, new THREE.CylinderGeometry(r * 1.2, r * 1.2, 0.045, 18), col, 0, 0.012, 0); ball(g, '#fff0da', 0.05, 0, 0.215, 0); return g; };
  // three caps ride on its head; the fourth is its own thing on the floor
  const stack = [['#e8483c', 0.25], ['#3f8fe0', 0.23], ['#ffc53d', 0.21]].map(([c, r], i) => cap(hd, c, r));
  const fourth = free(cap(R, '#c264e0', 0.22));
  const tongue = free(link(R, '#f0607a', 0.04));
  const puffs = [0, 1, 2].map(() => free(ball(R, '#dcefff', 0.08, 0, 0, 0)));
  const HOME = -0.58, AT = -0.16, CX = 0.88;
  const at = (o, x, y, z) => { G.updateMatrixWorld(true); return R.worldToLocal(o.localToWorld(new THREE.Vector3(x, y, z))); };
  return { G, tick(u) {
    const h1 = S(0.05, 0.16, u), h2 = S(0.84, 0.97, u), x = L(L(HOME, AT, h1), HOME, h2), air = sin(PI * h1) + sin(PI * h2);
    T.position.set(x, 0.34 * air, 0);
    const squat = hump(0.02, 0.07, u) + hump(0.15, 0.21, u) + hump(0.81, 0.86, u) + hump(0.95, 1, u), sniff = win(0.51, 0.59, 0.6, 0.62, u), sneeze = hump(0.61, 0.68, u);
    B.scale.set(1 + 0.08 * squat, 1 - 0.14 * squat + 0.1 * sniff + 0.012 * sin(u * TAU * 6), 1); B.position.y = 0.36 - 0.03 * squat + 0.04 * sniff; B.rotation.z = 0.2 * sin(TAU * h1) * (u < 0.2 ? 1 : 0) + 0.22 * sniff - 0.28 * sneeze;
    hd.rotation.z = 0.22 * sniff - 0.3 * sneeze;
    mouth.scale.y = 0.16 + 0.7 * win(0.25, 0.28, 0.33, 0.36, u) + 0.9 * sneeze;
    eyes.forEach((e) => { e.scale.y = max(0.1, min(blink(u, 0.1, 0.47, 0.79), 1 - 0.9 * max(sniff, sneeze))); });
    legs.forEach(({ s, thigh, foot, fore, hand }) => { thigh.position.set(-0.3 - 0.08 * air, 0.23 - 0.05 * air, s * 0.42); foot.position.set(-0.2 - 0.3 * air, 0.062 + 0.0 * air, s * 0.48); foot.rotation.z = -0.6 * min(1, air); hand.position.set(0.45 + 0.08 * air, 0.056 + 0.1 * air, s * 0.3); place(fore, hand.position.toArray(), [0.28, B.position.y - 0.08, s * 0.26]); });
    const n = stack.length;
    stack.forEach((c, i) => { const lag = 0.035 * sin(u * TAU * 6 - i * 0.7) * (0.4 + 0.3 * i); c.position.set(-0.06 + lag * 0.5 - 0.05 * sneeze * i, 0.23 + i * 0.2 + 0.07 * i * (hump(0.16, 0.24, u) + hump(0.96, 1, u)) + 0.04 * sneeze * i, 0); c.rotation.z = lag + 0.14 * sin(u * TAU * 16) * hump(0.63, 0.78, u) * (i / 2); });
    // the fourth cap: the tongue lifts it onto the top; the sneeze sends that one, and only that one, back
    const lift = S(0.31, 0.43, u), fly = S(0.63, 0.77, u);
    const top = at(hd, -0.06, 0.23 + n * 0.2, 0), rest = new THREE.Vector3(CX, 0, 0.05);
    if (u < 0.31) fourth.position.copy(rest); else if (u < 0.63) { fourth.position.lerpVectors(rest, top, lift); fourth.position.y += 0.35 * sin(PI * lift); }
    else { fourth.position.lerpVectors(top, rest, fly); fourth.position.y += 0.6 * sin(PI * fly) + 0.08 * hump(0.77, 0.82, u); }
    fourth.rotation.z = TAU * S(0.63, 0.77, u) * -1;
    const mw = at(hd, 0.27, -0.1, 0), reach = S(0.26, 0.31, u) * (1 - S(0.42, 0.46, u));
    const tip = mw.clone().lerp(fourth.position.clone().add(new THREE.Vector3(0, 0.08, 0.12)), reach);
    place(tongue, mw.toArray(), tip.toArray()); tongue.visible = reach > 0.05; tongue.scale.x = tongue.scale.z = max(0.001, min(1, reach * 4));
    puffs.forEach((p, i) => { const k = S(0.62, 0.74, u); p.position.set(mw.x + 0.1 + 0.4 * k, mw.y + (i - 1) * 0.22 * k, 0.15); show(p, hump(0.62, 0.74, u) * 1.2); });
  } };
}
sketch('hat-toad-bytecode', toad, 1.15, 0.8, 0, 7);
