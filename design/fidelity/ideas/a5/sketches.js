import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI, clamp = (v) => max(0, min(1, v)), lerp = (a, b, k) => a + (b - a) * k, hump = (a, b, v) => sin(PI * S(a, b, v));
// ---- motion helpers
// eased keyframes [[u, value], ...]; the first and last value must match for the loop to join
const key = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return lerp(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
// a walking foot from the distance walked: planted (moves back exactly as far as the body moves on), then swung forward
const gait = (dist, stride, off = 0) => { const p = (((dist / (2 * stride) + off) % 1) + 1) % 1; if (p < 0.5) return [stride / 2 - p * 2 * stride, 0]; const k = (p - 0.5) * 2; return [-stride / 2 + S(0, 1, k) * stride, sin(PI * k)]; };
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.018, a + 0.018, u)), 0);
const own = (o, c) => { const mat = m(c).clone(); o.forEach((x) => { x.material = mat; }); return mat; };
const mix = (mat, a, b, k) => mat.color.set(a).lerp(new THREE.Color(b), clamp(k));
const loose = (o) => { o.userData.detached = true; return o; };
const size = (o, k, x = 1, y = 1, z = 1) => { o.visible = k > 0.001; o.scale.set(x * k, y * k, z * k); };
// ---- shared parts
function eye(p, x, y, z, r, dir, white = '#ffffff') {
  const g = grp(p, x, y, z), l = Math.hypot(...dir), d = dir.map((v) => v / l), o = grp(g);
  ball(o, white, r, 0, 0, 0); ball(o, INK, r * 0.6, d[0] * r * 0.62, d[1] * r * 0.62, d[2] * r * 0.62);
  const lid = bx(g, INK, r * 1.5, r * 0.3, r * 1.5, d[0] * r * 0.4, 0, d[2] * r * 0.4); lid.visible = false;
  return { g, shut(k) { o.scale.y = 1 - 0.88 * clamp(k); size(lid, S(0.35, 1, k)); } };
}
function zees(p, n = 2, r = 0.09) {
  const zs = Array.from({ length: n }, () => { const z = loose(grp(p)); rod(z, '#ffffff', [-r, r, 0], [r, r, 0], 0.025); rod(z, '#ffffff', [r, r, 0], [-r, -r, 0], 0.025); rod(z, '#ffffff', [-r, -r, 0], [r, -r, 0], 0.025); return z; });
  return (k, x, y, zz) => zs.forEach((z, i) => { const q = k * (n * 0.5 + 0.5) - i * 0.5; size(z, q > 0 && q < 1 ? hump(0, 1, q) * 1.2 : 0); z.position.set(x + 0.25 * q + 0.08 * i, y + 0.55 * q, zz); });
}
// ---- cow: built of square tiles (its pages); the same square cream head with yellow horns and a pink muzzle everywhere
const HIDE = '#f4efe2', SPOT = '#1d1a24', PINK = '#f29ab0', HORN = '#f0c04a', SEAM = '#8a7a80', ORANGE = '#ee7a22';
const tile = (p, c, w, h, d, x = 0, y = 0, z = 0) => bx(p, c, w, h, d, x, y, z);
function cowHead(p) { // nose along +x
  const H = grp(p), K = grp(H); tile(K, HIDE, 0.42, 0.42, 0.42); tile(K, PINK, 0.18, 0.24, 0.48, 0.26, -0.09, 0); for (const s of [-1, 1]) tile(K, INK, 0.04, 0.06, 0.06, 0.35, -0.07, s * 0.12);
  const eyes = [-1, 1].map((s) => eye(K, 0.17, 0.1, s * 0.22, 0.095, [0.6, 0, s]));
  const ears = [-1, 1].map((s) => { const e = grp(K, -0.1, 0.1, s * 0.2); tile(e, SPOT, 0.13, 0.1, 0.18, 0, 0, s * 0.08); tile(K, HORN, 0.09, 0.2, 0.09, 0, 0.29, s * 0.13); return e; });
  tile(K, SPOT, 0.2, 0.06, 0.2, -0.08, 0.22, 0);
  return { H, K, ears, shut: (k) => eyes.forEach((e) => e.shut(k)) };
}
const cubes = (p, n, w, c = HIDE) => Array.from({ length: n }, () => tile(p, c, w, w, w));
// lay a neck of cubes from a to b, bowed by (bx, by)
const lay = (list, a, b, up = 0) => list.forEach((o, i) => { const t = i / (list.length - 1); o.position.set(lerp(a[0], b[0], t), lerp(a[1], b[1], t) + up * sin(PI * t), lerp(a[2], b[2], t)); o.rotation.z = up * cos(PI * t) * 1.4 * Math.sign(b[0] - a[0] || 1); });
function cowLeg(p, x, z) { const g = grp(p, x, 0.45, z); tile(g, HIDE, 0.16, 0.36, 0.16, 0, -0.18, 0); tile(g, SPOT, 0.19, 0.1, 0.19, 0.01, -0.4, 0); return g; }
function cowTail(p, x, s) { const g = grp(p, x, 1.0, 0); tile(g, HIDE, 0.12, 0.07, 0.07, s * 0.05, 0, 0); tile(g, HIDE, 0.07, 0.34, 0.07, s * 0.11, -0.17, 0); tile(g, SPOT, 0.14, 0.14, 0.14, s * 0.11, -0.38, 0); return g; }
function cowCow() {
  const G = new THREE.Group(), R = grp(G), body = grp(R); R.rotation.y = 0.35;
  tile(body, SEAM, 1.44, 0.68, 0.54, 0, 0.78, 0);
  const black = new Set(['0,1', '1,0', '3,0']);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) tile(body, black.has(c + ',' + r) ? SPOT : HIDE, 0.34, 0.34, 0.6, -0.555 + c * 0.37, 0.6 + r * 0.37, 0);
  [-0.55, 0.55].forEach((x) => [-0.2, 0.2].forEach((z) => cowLeg(R, x, z)));
  const A = cowHead(R), B = cowHead(R), na = cubes(R, 7, 0.24), nb = cubes(R, 7, 0.24); // A is on the right, B on the left, noses to the middle
  // the one square both of them hold: a big framed tile with a black diamond, standing on the back and facing us
  const square = () => { const g = grp(R); g.rotation.y = 0.2; tile(g, INK, 0.66, 0.66, 0.12, 0, 0, -0.04); const face = tile(g, HIDE, 0.54, 0.54, 0.14), mat = own([face], HIDE); tile(g, SPOT, 0.2, 0.2, 0.04, 0, 0, 0.08).rotation.z = PI / 4; const foot = tile(g, SEAM, 0.14, 0.2, 0.1, 0, -0.38, -0.04); return { g, mat, foot }; };
  const mine = square(), yours = square(); // together they are one square: the copy is made only when A licks it
  const tongue = tile(R, '#e8557a', 1, 0.13, 0.22);
  const flash = Array.from({ length: 8 }, (_, k) => { const g = loose(grp(R, 0, 1.52, 0.2)); g.rotation.z = (k * TAU) / 8 + PI / 8; rod(g, '#fff3a0', [0.42, 0, 0], [0.62, 0, 0], 0.035); return g; });
  return { G, tick(u) {
    // both look at the one square (.0-.28); the right head licks it (.3-.46); it becomes two, the licked one orange (.46-.6); hold; back to one (.88-.97)
    const split = key(u, [[0, 0], [0.45, 0], [0.57, 1.08], [0.61, 1], [0.87, 1], [0.97, 0], [1, 0]]), k = clamp(split);
    const lean = hump(0.3, 0.39, u) + hump(0.38, 0.47, u), licking = S(0.29, 0.33, u) * (1 - S(0.44, 0.48, u));
    const ink = S(0.4, 0.55, u) * (1 - S(0.86, 0.95, u)), keep = S(0.6, 0.66, u) * (1 - S(0.82, 0.87, u));
    const wob = 0.05 * sin(u * TAU * 40) * licking * lean, y = 1.52 + 0.01 * sin(u * TAU * 4);
    mine.g.position.set(0.39 * split + wob, y, 0.012 * (1 - k)); yours.g.position.set(-0.39 * split + wob, y, -0.012 * (1 - k));
    yours.g.scale.setScalar(1 - 0.012 * (1 - k)); mine.g.scale.setScalar(1 + 0.05 * hump(0.57, 0.68, u)); mix(mine.mat, HIDE, ORANGE, ink);
    // noses: A comes in to lick, then each rests its nose on its own square
    const ax = lerp(1.2, 1.02, licking) - 0.1 * lean + 0.14 * split - 0.1 * keep, ay = 1.6 + 0.08 * hump(0.33, 0.4, u) + 0.08 * hump(0.41, 0.46, u) - 0.06 * keep + 0.015 * sin(u * TAU * 5);
    const bxp = -1.2 - 0.14 * split + 0.1 * keep, by0 = 1.6 - 0.1 * keep + 0.015 * sin(u * TAU * 5 + 2) + 0.03 * sin(u * TAU * 16) * keep;
    A.H.position.set(ax, ay, 0.02); A.H.rotation.y = PI + 0.42; A.K.rotation.z = 0.06 * sin(u * TAU * 3) - 0.16 * licking;
    B.H.position.set(bxp, by0, 0.02); B.H.rotation.y = 0.12; B.K.rotation.z = -0.1 * keep + 0.04 * sin(u * TAU * 3 + 1);
    lay(na, [0.66, 0.98, 0], [ax + 0.12, ay - 0.16, 0], 0.04); lay(nb, [-0.66, 0.98, 0], [bxp - 0.12, by0 - 0.16, 0], 0.04);
    const nose = ax - 0.3, edge = 0.14 + wob, len = max(0.001, (nose - edge) * licking * (0.35 + 0.65 * min(1, lean))); tongue.visible = licking * lean > 0.02; tongue.scale.set(len, 1, 1); tongue.position.set(nose - len / 2, y - 0.14 + 0.3 * (S(0.3, 0.38, u) * (1 - S(0.38, 0.385, u)) + S(0.385, 0.46, u)), 0.18);
    A.shut(max(blink(u, 0.14, 0.95), hump(0.66, 0.82, u) * 0.5)); B.shut(max(blink(u, 0.1, 0.45, 0.95), 0.95 * keep));
    [A, B].forEach((c, j) => c.ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * (0.2 * sin(u * TAU * 5 + j * 2) + 0.3 * hump(j ? 0.66 : 0.56, j ? 0.82 : 0.72, u)); }));
    flash.forEach((g) => { size(g, hump(0.46, 0.6, u)); });
    body.position.y = 0.008 * sin(u * TAU * 3);
  } };
}
function cowMerge() {
  const G = new THREE.Group(), AT = [[-0.31, 1.01], [0, 0.69], [0.31, 1.01]];
  const C = [1, -1].map((side) => { // side 1: the left cow, facing right
    const cw = loose(grp(G)), g = grp(cw), k = side > 0 ? 1.004 : 1; const body = grp(g); tile(body, SEAM, 0.86 * k, 0.6 * k, 0.56 * k, 0, 0.85, 0); for (let c = 0; c < 3; c++) for (let w = 0; w < 2; w++) tile(body, HIDE, 0.28 * k, 0.3 * k, 0.62 * k, (c - 1) * 0.31, 0.69 + w * 0.32, 0);
    const legs = [-0.3, 0.3].flatMap((x) => [-0.19, 0.19].map((z) => cowLeg(g, x, z)));
    const tail = cowTail(g, -side * 0.46, -side), head = cowHead(cw), neck = cubes(cw, 5, 0.22);
    const marks = AT.map(([x, y]) => { const o = loose(tile(G, SPOT, 0.29, 0.31, 0.68)); return { o, x, y, mat: own([o], SPOT) }; });
    return { side, g, body, legs, tail, head, neck, marks };
  });
  const SY = 2.0, sx = (i) => 0.66 + i * 0.34;
  tile(G, '#8a6a80', 1.12, 0.09, 0.42, 1.0, SY, -0.2); tile(G, '#b8bedc', 1.12, 0.5, 0.05, 1.0, SY + 0.22, -0.44); tile(G, '#59638c', 0.09, SY, 0.09, 1.5, SY / 2, -0.45); tile(G, '#59638c', 0.09, 0.09, 0.3, 1.5, SY - 0.06, -0.33);
  const copy = loose(tile(G, ORANGE, 0.27, 0.27, 0.1)), stem = loose(grp(G));
  const stemRod = rod(stem, SEAM, [0, 0, 0], [0, 1, 0], 0.05);
  return { G, tick(u) {
    // two same cows meet nose to nose; their squares light up in pairs; one of each pair goes on the shelf; they become one cow;
    // it chews one square, which is copied; they part, and the shelf gives the rest back
    const x = key(u, [[0, 1.12], [0.04, 1.12], [0.14, 0.86], [0.34, 0.86], [0.46, 0], [0.7, 0], [0.82, 0.86], [0.9, 1.12], [1, 1.12]]);
    const one = S(0.34, 0.46, u) * (1 - S(0.7, 0.8, u));
    const chew = S(0.49, 0.54, u) * (1 - S(0.66, 0.7, u)), bite = chew * sin(u * TAU * 30);
    C.forEach(({ side, g, legs, tail, head, neck, marks }, j) => {
      const cx = -side * x; g.position.x = cx;
      const walk = hump(0.04, 0.14, u) + hump(0.34, 0.46, u) + hump(0.7, 0.9, u);
      legs.forEach((l, i) => { l.rotation.z = 0.35 * sin(x * 16 + (i % 3 ? PI : 0)) * walk; });
      // head: at the inner end of its own cow, then turned to you as one face
      const hx = lerp(cx + side * 0.6, 0, one), hy = lerp(1.34, 1.58, one), hz = lerp(0.04 * side, 0.34, one);
      const px = lerp(hx, AT[0][0] + 0.42, chew), py = lerp(hy, 1.3, chew) + 0.03 * bite, pz = lerp(hz, 0.58, chew);
      head.H.position.set(px, py, pz); head.H.rotation.y = lerp(side > 0 ? 0 : -PI, -PI / 2 + 0.35, one); head.K.rotation.z = 0.18 * hump(0.14, 0.22, u) - 0.45 * chew + 0.06 * bite; head.H.scale.setScalar(side > 0 ? 1.004 : 1);
      lay(neck, [cx + side * lerp(0.4, 0, one), 1.05, lerp(0, 0.25, one)], [px - side * 0.08 * (1 - one), py - 0.14, pz - 0.06], 0.02);
      head.shut(max(blink(u, 0.02, 0.96), chew * 0.7, hump(0.44, 0.49, u)));
      head.ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * (0.2 * sin(u * TAU * 6) + 0.5 * hump(0.45, 0.54, u)); });
      tail.rotation.z = -side * (0.15 * sin(u * TAU * 5) + 0.7 * one * (0.6 + 0.4 * sin(u * TAU * 12)));
      marks.forEach((m2, i) => {
        const lit = hump(0.13 + i * 0.035, 0.27 + i * 0.035, u);
        let px2 = cx + m2.x, py2 = m2.y, pz2 = 0, s = 1 + 0.03 * lit;
        if (side < 0) { const up = S(0.23 + i * 0.025, 0.33 + i * 0.025, u) * (1 - S(0.72 + i * 0.025, 0.83 + i * 0.025, u)); px2 = lerp(px2, sx(i), up); py2 = lerp(py2, SY + 0.19, up) + 0.3 * sin(PI * up); pz2 = lerp(0, -0.2, S(0.6, 1, up)) + 0.1 * sin(PI * up); m2.o.scale.set(s, s, lerp(1, 0.4, S(0.6, 1, up))); }
        else m2.o.scale.set(s, s, 1.01);
        m2.o.position.set(px2, py2, pz2);
        const orange = side > 0 && i === 0 ? S(0.6, 0.7, u) * (1 - S(0.93, 0.99, u)) : 0;
        mix(m2.mat, SPOT, orange > 0 ? ORANGE : '#ffe34a', orange > 0 ? orange : lit);
      });
    });
    // the copy buds off the chewed square, then stays with the left cow as its own
    const bud = S(0.55, 0.62, u) * (1 - S(0.66, 0.72, u));
    size(copy, S(0, 0.3, bud)); copy.scale.multiplyScalar(1.25); copy.position.set(C[0].g.position.x + AT[0][0] - 0.42 * bud, AT[0][1] + 0.34 * bud, 0.3 + 0.25 * bud);
    const from = new THREE.Vector3(C[0].g.position.x + AT[0][0], AT[0][1], 0.3), to = copy.position.clone().sub(from);
    stem.visible = bud > 0.05; stem.position.copy(from); stem.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().normalize()); stemRod.scale.y = 1; stem.scale.set(1, max(0.001, to.length()), 1);
  } };
}
// ---- hedgehog
function hedgehog() {
  const G = new THREE.Group(), sp = '#5a4fb0', sp2 = '#b8b0ff', face = '#f3d9b0';
  const P = grp(G), spin = grp(P); ball(spin, sp, 0.36, 0, 0, 0);
  const n = 70; for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996, d = [cos(a) * r, y, sin(a) * r]; rod(spin, i % 3 ? sp : sp2, d.map((v) => v * 0.3), d.map((v) => v * 0.48), 0.05, 0.006); }
  const F = grp(P, 0.3, -0.1, 0), Fr = grp(F); Fr.rotation.y = -0.5; ball(Fr, face, 0.2, 0.02, 0, 0, 1.2, 1, 1); rod(Fr, face, [0.1, -0.02, 0], [0.42, -0.06, 0], 0.11, 0.04); ball(Fr, INK, 0.06, 0.43, -0.055, 0);
  const eyes = [-1, 1].map((s) => { ball(Fr, '#e79ab0', 0.065, -0.02, 0.17, s * 0.15); return eye(Fr, 0.17, 0.1, s * 0.14, 0.085, [0.7, 0.1, s * 0.6]); });
  const feet = [[0.2, 1], [0.2, -1], [-0.18, 1], [-0.18, -1]].map(([x, s]) => ({ o: ball(P, face, 0.11, x, -0.34, s * 0.2, 1.3, 0.8, 1), x, s }));
  const crate = () => { const c = loose(grp(G)); bx(c, '#2fc4b2', 0.28, 0.3, 0.32, 0, 0, 0); bx(c, '#10655e', 0.29, 0.08, 0.34, 0, 0, 0); bx(c, '#d8fff6', 0.1, 0.09, 0.35, 0, 0.08, 0); return c; };
  const xs = [-0.05, 0.36, 0.77], on = xs.map(crate), lone = crate(); lone.position.set(1.72, 0.15, 0);
  // the strap that makes the three into one load
  const strap = loose(grp(G)); bx(strap, '#ffd23f', 0.9, 0.07, 0.36, 0, 0, 0); for (const s of [-1, 1]) bx(strap, '#ffd23f', 0.05, 0.33, 0.36, s * 0.43, 0, 0);
  // the disk on the left that takes the load, and the chute above that sends new crates
  const FACE = -1.75; bx(G, '#59638c', 0.3, 1.55, 0.6, FACE - 0.15, 0.775, 0); bx(G, '#8f9ac8', 0.34, 0.1, 0.64, FACE - 0.15, 1.6, 0); bx(G, INK, 0.04, 0.44, 0.44, FACE + 0.005, 1.04, 0); const led = ball(G, '#43f0ff', 0.06, FACE - 0.1, 0.45, 0.32), ledm = own([led], '#43f0ff');
  bx(G, '#59638c', 0.14, 0.5, 0.14, FACE - 0.15, 1.85, -0.05); bx(G, '#59638c', -0.2 - (FACE - 0.22), 0.11, 0.14, (-0.2 + FACE - 0.22) / 2, 2.04, -0.05); // the arm that holds the chute
  bx(G, '#59638c', 1.25, 0.16, 0.44, 0.36, 2.02, -0.05); bx(G, INK, 1.12, 0.03, 0.36, 0.36, 1.935, -0.05);
  const R = 0.5, RS = 0.63, X0 = -0.95, X1 = 0.82, TOP = 0.62;
  return { G, tick(u) {
    // looks at the three crates; curls; rolls them up; unrolls wearing them as one strapped load; carries it past the lone crate's side back to the disk
    const x = key(u, [[0, X0], [0.1, X0], [0.14, X0 - 0.06], [0.36, X1], [0.6, X1], [0.76, X0], [1, X0]]);
    const curl = key(u, [[0, 0], [0.07, 0], [0.14, 1], [0.35, 1], [0.43, 0], [1, 0]]);
    const turn = S(0.53, 0.6, u) * (1 - S(0.86, 0.92, u)); P.rotation.y = -PI * turn;
    spin.rotation.z = u < 0.36 ? -(x - X0) / R : lerp(-(X1 - X0) / R, -TAU * Math.round((X1 - X0) / R / TAU), S(0.36, 0.44, u));
    let y = 0.46 - 0.06 * hump(0.04, 0.11, u);
    const line = S(0.36, 0.45, u), feed = S(0.77, 0.86, u);
    const pos = xs.map((cx) => { const xa = cx - Math.sqrt(RS * RS - 0.31 * 0.31), a0 = Math.atan2(-0.31, cx - xa); if (!(u > 0.14 && u < 0.88 && (x >= xa || u > 0.36))) return null; return a0 - (min(x, X1) - xa) / R; });
    pos.forEach((a) => { if (a !== null) y = lerp(max(y, 0.17 - sin(a) * RS), y, line); });
    P.position.set(x, y, 0);
    size(F, 1 - curl * 0.999); F.position.set(0.3 - 0.2 * curl, -0.1, 0); eyes.forEach((e) => e.shut(max(curl, blink(u, 0.03, 0.5, 0.97))));
    Fr.rotation.z = 0.35 * hump(0.01, 0.08, u) + 0.45 * S(0.45, 0.48, u) * (1 - S(0.52, 0.55, u)); // chin up, pleased
    const walked = X1 - x, w = S(0.6, 0.63, u) * (1 - S(0.74, 0.77, u)); feet.forEach(({ o, x: fx, s }, i) => { const [dx, up] = gait(walked, 0.16, i === 0 || i === 3 ? 0 : 0.5); size(o, 1 - curl * 0.999, 1.3, 0.8, 1); o.position.set((fx + dx * w) * (1 - 0.5 * curl), -0.34 * (1 - 0.3 * curl) + 0.08 * up * w, s * 0.2); });
    // the load: its centre rides on the spines, turns with the hedgehog, then slides into the slot (what has gone in is out of sight)
    const cy = y + TOP + 0.03 * Math.abs(sin(walked * 14)) * w, cs = cos(-PI * turn), right = x + 0.43 - 1.25 * feed, k = feed > 0 ? clamp((right - FACE) / 0.86) : 1, mid = feed > 0 ? right - 0.43 * k : x;
    on.forEach((c, i) => {
      const a = pos[i];
      if (a === null) { // waiting in the row; after delivery a new one falls from the chute
        if (u >= 0.88) { const d = S(0.88 + i * 0.02, 0.95 + i * 0.02, u); c.position.set(xs[i], lerp(1.93, 0.15, d * d) + 0.07 * hump(0.95 + i * 0.02, 0.99, u), 0); c.scale.set(1, clamp(d * 4), 1); c.visible = d > 0; }
        else { c.position.set(xs[i], 0.15, 0); c.scale.set(1, 1, 1); c.visible = true; }
        c.rotation.set(0, 0, 0); return; }
      const top = -1.5 * PI + (1 - i) * 0.36, aa = lerp(a, top, line), rr = lerp(RS, TOP + 0.02, line), b = a - Math.atan2(-0.31, Math.sqrt(RS * RS - 0.31 * 0.31));
      const wx = x + cos(aa) * rr, wy = y + sin(aa) * rr, t = S(0.42, 0.47, u), off = (i - 1) * 0.285;
      c.position.set(lerp(wx, mid + off * cs * k, t), lerp(wy, cy, t), lerp(0, -off * sin(-PI * turn), t));
      c.rotation.set(0, -PI * turn * t, u < 0.36 ? b : lerp(b, Math.round(b / TAU) * TAU, line)); c.visible = k > 0.01; c.scale.set(max(0.001, k), 1, 1);
    });
    const tie = S(0.46, 0.5, u) * (u < 0.88 ? 1 : 0); strap.visible = tie > 0 && k > 0.01; strap.scale.set(max(0.001, tie * k), 1 + 0.25 * hump(0.48, 0.54, u), 1 + 0.2 * hump(0.48, 0.54, u)); strap.position.set(mid, cy, 0); strap.rotation.y = -PI * turn;
    mix(ledm, '#2a3050', '#43f0ff', 1 - 0.6 * hump(0.02, 0.7, u) + hump(0.78, 0.9, u));
  } };
}
// ---- jumping spider: its back half is a tape reel that writes a ticked strip
function spider() {
  const G = new THREE.Group(), c = '#58d65a', d = '#1f7a3a', ledge = '#4a3550', top = '#8a6a80', TAPE = '#fff2c4';
  G.position.x = 0.22;
  for (const [x, w] of [[-1.2, 1.52], [1.3, 0.55]]) { bx(G, ledge, w, 0.82, 0.7, x, 0.41, 0); bx(G, top, w + 0.04, 0.08, 0.74, x, 0.86, 0); }
  const snack = grp(G, 1.3, 1.04, 0.1); ball(snack, '#ffd23f', 0.14, 0, 0, 0); ball(snack, '#fff4b0', 0.05, 0.04, 0.07, 0.09); rod(snack, '#4fae4a', [0, 0.1, 0], [0.08, 0.26, 0], 0.03);
  const Z = 0.3, PIN = [-1.86, 0.97], CORNER = [-0.4, 0.95];
  const pin = grp(G, PIN[0], PIN[1], Z); rod(pin, '#ff4a5e', [0, -0.06, 0], [0, 0.14, 0], 0.035); ball(pin, '#ff4a5e', 0.08, 0, 0.16, 0);
  // the strip: a flat band in short pieces, each with its tick, counted from the pin so that what is written stays where it is
  const STEP = 0.15, piece = Array.from({ length: 30 }, () => { const g = loose(grp(G)); bx(g, TAPE, 1, 0.19, 0.03, 0, 0, 0); const t = bx(g, INK, 0.2, 0.12, 0.05, 0, 0, 0); return { g, t }; });
  const P = grp(G), B = grp(P); P.scale.setScalar(1.1);
  const R = grp(B, -0.45, 0.2, 0), spool = grp(R); // the reel
  const disc = (p, col, r, h, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, h, 28), col, 0, 0, z); o.rotation.x = PI / 2; return o; };
  disc(spool, TAPE, 0.3, 0.26, 0); disc(spool, d, 0.13, 0.4, 0);
  for (const z of [-0.16, 0.16]) { add(spool, new THREE.TorusGeometry(0.38, 0.045, 8, 32), c, 0, 0, z); for (let k = 0; k < 3; k++) rod(spool, c, [0, 0, z], [0.38 * cos((k * TAU) / 3), 0.38 * sin((k * TAU) / 3), z], 0.045); }
  disc(spool, '#f6f04a', 0.07, 0.44, 0);
  const H = grp(B, 0.1, 0.03, 0); ball(H, c, 0.23, 0, 0, 0);
  const eyes = [-1, 1].map((s) => eye(H, 0.18, 0.07, s * 0.105, 0.115, [1, 0, s * 0.1])); const jaws = [-1, 1].map((s) => { eye(H, 0.06, 0.19, s * 0.17, 0.045, [0.4, 0.6, s]); const j = grp(H, 0.18, -0.1, s * 0.07); rod(j, '#f6f04a', [0, 0, 0], [0.04, -0.13, s * 0.01], 0.042, 0.025); return j; });
  const legs = []; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const g = grp(B, 0.14 - i * 0.1, -0.04, s * 0.17), dx = 0.22 - i * 0.14; rod(g, c, [0, 0, 0], [dx * 0.6, 0.12, s * 0.24], 0.04); const k = grp(g, dx * 0.6, 0.12, s * 0.24); ball(k, c, 0.04, 0, 0, 0); rod(k, d, [0, 0, 0], [dx * 0.4, -0.34, s * 0.12], 0.038, 0.022); legs.push([g, i, s]); }
  return { G, tick(u) {
    // pins the end; walks to the edge writing the strip; looks back at it, then at the berry; leaps; misses; swings; the reel winds it home
    const x = key(u, [[0, -1.3], [0.07, -1.3], [0.27, -0.62], [0.35, -0.62], [0.39, -0.7], [0.45, -0.1], [0.52, 0.66], [0.58, 0.56], [0.65, 0.42], [0.71, 0.56], [0.76, 0.5], [0.82, 0.32], [0.87, -0.56], [0.97, -1.3], [1, -1.3]]);
    const y = key(u, [[0, 1.2], [0.27, 1.2], [0.35, 1.2], [0.39, 1.14], [0.45, 1.85], [0.52, 1.5], [0.6, 0.36], [0.64, 0.52], [0.68, 0.42], [0.73, 0.42], [0.82, 1.3], [0.86, 1.52], [0.9, 1.2], [1, 1.2]]);
    const rz = key(u, [[0, 0], [0.34, 0], [0.39, 0.22], [0.45, 0.3], [0.52, -0.4], [0.61, 1.0], [0.65, 0.6], [0.7, 1.1], [0.75, 0.85], [0.82, 0.75], [0.89, 0.05], [1, 0]]);
    P.position.set(x, y, 0.05); B.rotation.z = rz; B.scale.y = 1 - 0.18 * hump(0.34, 0.41, u) - 0.12 * hump(0.87, 0.93, u) + 0.03 * sin(u * TAU * 6) * (1 - hump(0.3, 0.9, u));
    const back = S(0.28, 0.31, u) * (1 - S(0.33, 0.36, u));
    H.rotation.y = -0.55 - 0.8 * back; H.rotation.z = -0.25 * back + 0.25 * hump(0.01, 0.08, u) - 0.3 * hump(0.6, 0.72, u);
    // the reel's mouth is at its bottom rim, on the ledge; in the air it trails from the middle of the reel
    const k = S(0.36, 0.44, u) * (1 - S(0.86, 0.93, u)), ox = lerp(-0.45, -0.5, k), oy = lerp(-0.2, 0.2, k);
    const tail = [x + 1.1 * (cos(rz) * ox - sin(rz) * oy), y + 1.1 * (sin(rz) * ox + cos(rz) * oy)];
    const over = tail[0] > CORNER[0] && lerp(PIN[1], tail[1], (CORNER[0] - PIN[0]) / (tail[0] - PIN[0])) < CORNER[1];
    const path = over ? [PIN, CORNER, tail] : [PIN, tail];
    const lens = path.slice(1).map((q, i) => Math.hypot(q[0] - path[i][0], q[1] - path[i][1])), total = lens.reduce((a, b) => a + b, 0);
    const at = (s) => { let i = 0; while (i < lens.length - 1 && s > lens[i]) { s -= lens[i]; i++; } const a = path[i], b = path[i + 1], f = clamp(s / (lens[i] || 1)); return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
    piece.forEach(({ g, t }, i) => {
      const from = i * STEP, len = min(STEP, total - from); g.visible = len > 0.004; if (!g.visible) return;
      const [px, py, ang] = at(from + len / 2); g.position.set(px, py, lerp(Z, 0.3, 0)); g.rotation.z = ang; g.children[0].scale.x = len + 0.012;
      t.scale.x = 0.2; size(t, S(0.06, 0.13, len), 0.2, 1, 1);
    });
    spool.rotation.z = -total / 0.24;
    const climbing = S(0.74, 0.78, u) * (1 - S(0.95, 0.98, u)), flying = S(0.41, 0.45, u) * (1 - S(0.58, 0.64, u)), walking = S(0.07, 0.1, u) * (1 - S(0.25, 0.28, u)) + climbing;
    legs.forEach(([g, i, s]) => { g.rotation.y = 0.35 * sin(x * 30 + i * PI + (s > 0 ? 1.5 : 0)) * walking; g.rotation.x = -s * (0.55 * flying - 0.2 * hump(0.35, 0.43, u)); g.rotation.z = (i < 2 ? 0.45 : -0.45) * flying; });
    jaws.forEach((j, i) => { j.rotation.x = (i ? -1 : 1) * 0.35 * hump(0.47, 0.57, u); });
    eyes.forEach((e) => { e.g.scale.setScalar(1 + 0.35 * S(0.49, 0.54, u) * (1 - S(0.68, 0.74, u))); e.shut(blink(u, 0.04, 0.33, 0.77, 0.985)); });
    snack.position.y = 1.04 + 0.02 * sin(u * TAU * 4);
  } };
}
// ---- sheep: one woolly cloud, five heads on five necks
function sheep() {
  const G = new THREE.Group(), K = '#3a2c48', W = '#fbf6e8';
  G.rotation.y = 0.45;
  const C = grp(G, 0, 0.95, -0.25), wool = grp(C);
  for (const [x, y, z, r] of [[0, 0, 0, 0.55], [-0.5, -0.02, 0.02, 0.4], [0.5, -0.02, 0.02, 0.4], [-0.82, -0.08, 0, 0.26], [0.82, -0.08, 0, 0.26], [-0.3, 0.33, 0, 0.33], [0.3, 0.33, 0, 0.33], [0, 0.42, -0.05, 0.3], [-0.42, -0.24, 0.1, 0.27], [0.42, -0.24, 0.1, 0.27], [0, -0.26, 0.14, 0.3], [-0.2, 0.05, 0.34, 0.27], [0.24, 0.02, 0.32, 0.27]]) ball(wool, W, r, x, y, z);
  const legs = [-0.68, -0.4, -0.12, 0.14, 0.42, 0.68].flatMap((x, i) => [-0.2, 0.16].map((z, j) => { const l = grp(G, x + j * 0.07, 0.68, z - 0.25); rod(l, K, [0, 0, 0], [0, -0.62, 0], 0.05); ball(l, K, 0.07, 0.03, -0.62, 0, 1.4, 0.8, 1); return { l, p: i * 1.9 + j * PI }; }));
  // root on the cloud, asleep place, place in the knot, place at the tuft, bend of the neck on the way
  const S5 = [
    { col: '#c9557a', tuft: '#f7b8c8', root: [-0.62, 0.95, 0.0], rest: [-1.28, 0.98, 0.14], grab: [0.72, 0.5, 0.62], mid: [-0.2, 0.3, 1.0] },
    { col: '#3f7cc0', tuft: '#b8dcf8', root: [-0.42, 1.25, 0.05], rest: [-0.76, 1.72, 0.14], grab: [0.62, 1.12, 0.6], mid: [-0.45, 1.05, 1.0] },
    { col: K, tuft: W, root: [0, 1.3, 0.1], rest: [0.0, 1.9, 0.14], grab: [0.0, 0.36, 1.16], mid: [0.1, 1.45, 0.85] },
    { col: '#b8861c', tuft: '#f6dc8a', root: [0.42, 1.25, 0.05], rest: [0.76, 1.72, 0.14], grab: [-0.62, 1.12, 0.6], mid: [0.45, 0.68, 0.82] },
    { col: '#7a58b8', tuft: '#cdbcf0', root: [0.62, 0.95, 0.0], rest: [1.28, 0.98, 0.14], grab: [-0.72, 0.5, 0.62], mid: [0.2, 0.86, 0.8] },
  ];
  S5.forEach((s, i) => {
    s.neck = Array.from({ length: 30 }, () => ball(G, s.col, 0.067, 0, 0, 0));
    const H = grp(G); s.H = H; H.scale.setScalar(1.3); ball(H, K, 0.14, 0, 0, 0, 1, 1.05, 1); ball(H, K, 0.09, 0, -0.07, 0.09, 1.1, 0.8, 1); ball(H, s.tuft, 0.11, 0, 0.14, 0); ball(H, s.tuft, 0.07, 0.09, 0.12, 0); ball(H, s.tuft, 0.07, -0.09, 0.12, 0);
    s.ears = [-1, 1].map((q) => { const e = grp(H, q * 0.11, 0.03, 0); ball(e, K, 0.055, q * 0.08, -0.01, 0, 1.7, 0.6, 0.7); return e; });
    s.eyes = [-1, 1].map((q) => eye(H, q * 0.065, 0.02, 0.115, 0.064, [q * 0.2, 0, 1]));
  });
  const tuft = loose(grp(G, 0, 0, 1.16)); ball(tuft, '#4fae4a', 0.13, 0, 0.04, 0, 1.3, 0.6, 1.3); for (let k = 0; k < 9; k++) rod(tuft, k % 2 ? '#8ae860' : '#4fae4a', [0, 0, 0], [cos(k * 0.7) * 0.22, 0.27 + 0.06 * (k % 3), sin(k * 0.7) * 0.12], 0.042, 0.008);
  const Z = [zees(G, 2, 0.1), zees(G, 2, 0.08)];
  const bez = (a, b, c, d, t) => [0, 1, 2].map((j) => (1 - t) ** 3 * a[j] + 3 * (1 - t) ** 2 * t * b[j] + 3 * (1 - t) * t * t * c[j] + t ** 3 * d[j]);
  return { G, tick(u) {
    // five heads asleep round one cloud; a tuft; all five lunge at once and cross into a knot; one eats; four unpick themselves and doze off
    const out = key(u, [[0, 0], [0.2, 0], [0.23, -0.08], [0.36, 1.06], [0.4, 1], [0.6, 1], [0.82, 0], [1, 0]]), tug = S(0.36, 0.4, u) * (1 - S(0.58, 0.64, u));
    const yank = sin(u * TAU * 18) * tug;
    C.scale.set(1 - 0.16 * tug + 0.03 * yank + 0.012 * sin(u * TAU * 3), 1 + 0.1 * tug, 1); C.rotation.z = 0.05 * yank;
    S5.forEach((s, i) => {
      const win = i === 2, o = win ? key(u, [[0, 0], [0.2, 0], [0.23, -0.08], [0.36, 1.06], [0.4, 1], [0.7, 1], [0.9, 0], [1, 0]]) : out, q = clamp(o);
      const lift = win ? S(0.46, 0.54, u) * (1 - S(0.7, 0.76, u)) : 0, sad = win ? 0 : S(0.44, 0.52, u) * (1 - S(0.72, 0.82, u));
      const goal = [s.grab[0], s.grab[1] + 1.05 * lift - 0.12 * sad, s.grab[2] + 0.12 * lift];
      const head = [0, 1, 2].map((j) => lerp(s.rest[j], goal[j], o)); head[1] += 0.014 * sin(u * TAU * 4 + i * 1.3) + (win ? 0.025 * sin(u * TAU * 22) * lift : 0.03 * yank * (i % 2 ? 1 : -1));
      const c1 = [lerp(s.root[0], s.mid[0], 0.4 * q), lerp(s.root[1], s.mid[1], 0.6 * q) + 0.15, lerp(s.root[2] + 0.3, s.mid[2], q)];
      const c2 = [lerp(head[0], s.mid[0], q), lerp(head[1] - 0.1, s.mid[1], q), lerp(head[2] - 0.2, s.mid[2], q)];
      s.neck.forEach((b, k) => b.position.set(...bez(s.root, c1, c2, head, k / 29)));
      s.H.position.set(...head);
      const asleep = 1 - S(0.16, 0.2, u) + S(win ? 0.86 : 0.78, win ? 0.93 : 0.86, u);
      s.H.rotation.z = (i - 2) * 0.12 * asleep + (win ? 0.14 * sin(u * TAU * 16) * lift : 0.1 * yank); s.H.rotation.x = 0.25 * sad;
      s.eyes.forEach((e) => e.shut(max(asleep, blink(u, 0.33, 0.66 + i * 0.01), sad * 0.55)));
      s.ears.forEach((e, k) => { e.rotation.z = (k ? -1 : 1) * (0.45 * asleep + 0.55 * sad - 0.5 * hump(0.18, 0.3, u)); });
    });
    legs.forEach(({ l, p }) => { l.rotation.z = 0.4 * sin(u * TAU * 14 + p) * tug + 0.3 * hump(0.23, 0.38, u); l.position.y = 0.68 + 0.04 * max(0, sin(u * TAU * 14 + p)) * tug; });
    // the winner comes up with the tuft in its mouth and munches it down
    const held = S(0.44, 0.5, u), w = S5[2].H.position; tuft.position.set(lerp(0, w.x, held), lerp(0, w.y - 0.36, held), lerp(1.16, w.z + 0.18, held)); size(tuft, key(u, [[0, 0], [0.12, 0], [0.17, 1.4], [0.2, 1.1], [0.46, 1.1], [0.62, 0.75], [0.74, 0], [1, 0]]));
    const zk = u < 0.14 ? (u + 0.12) / 0.26 : u > 0.88 ? (u - 0.88) / 0.26 : 0; Z[0](zk, -0.95, 1.35, 0.2); Z[1](zk, 0.85, 1.6, 0.2);
  } };
}
// ---- snake
const SN = '#3fbf5a', SN2 = '#ffd23f', SKIN = '#e9e0c4';
function snakeHead(p) {
  const H = grp(p); ball(H, SN, 0.21, 0.02, 0, 0, 1.25, 0.85, 1.05); ball(H, SN2, 0.075, -0.04, 0.17, 0, 1.2, 0.6, 1); ball(H, '#d8ef9a', 0.14, 0.09, -0.08, 0, 1.3, 0.6, 1);
  const eyes = [-1, 1].map((s) => eye(H, 0.11, 0.1, s * 0.16, 0.095, [0.4, 0, s], '#ff9a2e'));
  const T = grp(H, 0.24, -0.06, 0); rod(T, '#ff4a5e', [0, 0, 0], [0.16, 0, 0], 0.024); for (const s of [-1, 1]) rod(T, '#ff4a5e', [0.15, 0, 0], [0.27, 0.02, s * 0.08], 0.02, 0.005);
  return { H, T, eyes, flick: (u) => { const k = max(0, sin(u * TAU * 7)) ** 2; T.scale.set(0.25 + 0.9 * k, 1, 1); }, shut: (k) => eyes.forEach((e) => e.shut(k)) };
}
const snakeSegs = (p, n) => Array.from({ length: n }, (_, i) => { const g = grp(p), r = 0.175 * (1 - 0.6 * (i / n) ** 1.5); ball(g, SN, r, 0, 0, 0); if (i % 2) ball(g, SN2, r * 0.55, 0, r * 0.72, 0, 1, 0.6, 1); return g; });
function passenger(p, c) { const g = loose(grp(p)), body = grp(g); ball(body, c, 0.12, 0, 0, 0, 1, 1.1, 1); const eyes = [-1, 1].map((s) => eye(body, 0.03 + 0.045 * s, 0.04, 0.105, 0.04, [0.3, 0, 1])); const feet = [-1, 1].map((s) => ball(g, INK, 0.045, s * 0.06, -0.13, 0.03, 1.3, 0.6, 1.2)); return { g, body, eyes, feet }; }
// the skin: pale paper rings with the same spots along the back, faded
function skinRing(p, i, r, len) { const g = loose(grp(p)); const t = add(g, new THREE.CylinderGeometry(r, r, len, 16, 1, true), i % 2 ? SKIN : '#c4b284'); t.rotation.z = -PI / 2; if (i % 2) ball(g, '#a8905c', 0.085, 0, r, 0, 0.9, 0.3, 1.1); return g; }
// the way round: front straight (where the skin is), right turn, back straight, left turn
const SW = 1.8, SR = 0.55, SL = 2 * SW + TAU * SR;
function snakePath(s) { s = ((s % SL) + SL) % SL; if (s < SW) return [-SW / 2 + s, SR, 1, 0]; s -= SW; if (s < PI * SR) { const a = s / SR; return [SW / 2 + SR * sin(a), SR * cos(a), cos(a), -sin(a)]; } s -= PI * SR; if (s < SW) return [SW / 2 - s, -SR, -1, 0]; s -= SW; const a = s / SR; return [-SW / 2 - SR * sin(a), -SR * cos(a), -cos(a), sin(a)]; }
// head distance along the path: starts poking out of the skin, slides out, waits at the back watching, comes round into the same place
function snakeMove(G, N, [a, b, c, d] = [0.07, 0.27, 0.74, 0.92]) {
  const segs = snakeSegs(G, N), h = snakeHead(G), S0 = 1.75, WAIT = 5.05;
  return (u) => {
    const s = key(u, [[0, S0], [a, S0], [b, WAIT], [c, WAIT], [d, S0 + SL], [1, S0 + SL]]), move = hump(a, b, u) + hump(c, d, u);
    const up = S(b - 0.01, b + 0.06, u) * (1 - S(c - 0.04, c + 0.01, u));
    segs.forEach((g, i) => { const [x, z, tx, tz] = snakePath(s - (i + 1) * 0.12), w = 0.04 * sin((s - i * 0.12) * 9) * move; g.position.set(x - tz * w, 0.18 + up * 0.5 * max(0, 1 - i / 6) ** 1.4, z + tx * w); g.rotation.y = -Math.atan2(tz, tx); });
    const [hx, hz, tx, tz] = snakePath(s); h.H.position.set(hx, 0.23 + 0.55 * up + 0.04 * sin(u * TAU * 5) * up, hz);
    const run = -Math.atan2(tz, tx), look = -1.75; // while waiting it turns round to watch the skin
    h.H.rotation.y = run + Math.atan2(sin(look - run), cos(look - run)) * up - 0.45 * (1 - S(a - 0.02, a + 0.03, u) + S(d - 0.02, d + 0.03, u));
    h.flick(u); h.shut(blink(u, 0.04, 0.45, 0.66));
  };
}
function snakeArch() {
  const G = new THREE.Group(), snake = snakeMove(G, 13), skin = grp(G), rings = Array.from({ length: 10 }, (_, i) => skinRing(skin, i, 0.245, 0.142));
  const P = ['#ff6fb5', '#56c8ff', '#ffa03c'].map((c) => passenger(G, c));
  return { G, tick(u) {
    // in its old skin with three riding on top; slides out and waits; the riders climb down one at a time; only then the empty skin falls in
    snake(u);
    rings.forEach((r, i) => {
      const flat = S(0.62 + (9 - i) * 0.006, 0.68 + (9 - i) * 0.006, u), sink = S(0.74, 0.8, u), born = S(0.9 + i * 0.003, 0.96 + i * 0.003, u), late = u > 0.85;
      const k = late ? 0 : flat, grow = late ? born : 1 - sink;
      r.visible = grow > 0.01; const q = late ? 0.55 + 0.45 * born : 1;
      r.scale.set(late ? max(0.001, clamp(born * 3)) : 1, max(0.001, q * (1 - 0.8 * k) * (late ? 1 : 1 - sink)), q * (1 + 0.3 * k * (i % 2 ? 1 : 0.4)));
      r.position.set(-0.82 + i * 0.14, 0.2 * (late ? 1 : 1 - 0.8 * k) * (late ? 1 : 1 - sink), SR + 0.1 * k * sin(i * 2.5)); r.rotation.y = 0.55 * k * sin(i * 1.7);
    });
    P.forEach((q, i) => {
      const x0 = -0.66 + (2 - i) * 0.0 + i * 0.46, t = 0.31 + i * 0.1, off = S(t, t + 0.08, u), on = S(0.93 + i * 0.012, 0.975 + i * 0.012, u), back = off * (1 - on);
      q.g.position.set(x0 - 0.12 * back, lerp(0.57, 0.16, back) + 0.45 * sin(PI * back) + 0.14 * hump(t - 0.04, t, u), SR + 0.78 * back);
      q.body.rotation.z = 0.12 * sin(u * TAU * 6 + i * 2); q.body.scale.y = 1 - 0.25 * hump(t - 0.05, t - 0.01, u) - 0.25 * hump(t + 0.07, t + 0.12, u); q.eyes.forEach((e) => e.shut(blink(u, 0.1 + i * 0.05, 0.88)));
    });
  } };
}
function snakeVfs() {
  const G = new THREE.Group(), snake = snakeMove(G, 13, [0.08, 0.22, 0.84, 0.97]), xs = [-0.77, 0.06, 0.89], RS = 0.4;
  G.rotation.y = 0.22;
  const worn = [-0.36, -0.02, 0.32], OPEN = 2.0, FRONT = -0.5;
  const lengths = xs.map(() => {
    const g = loose(grp(G)), shell = grp(g), mats = [];
    for (let i = 0; i < 3; i++) { const c = add(shell, new THREE.CylinderGeometry(RS, RS, 0.163, 24, 1, true, FRONT + OPEN / 2, TAU - OPEN), i % 2 ? SKIN : '#c4b284', (i - 1) * 0.16, 0, 0); c.rotation.z = -PI / 2; mats.push(own([c], i % 2 ? SKIN : '#c4b284')); }
    // round mouths at both ends, so each length stays a tube
    for (const q of [-1, 1]) add(shell, new THREE.TorusGeometry(RS, 0.028, 6, 28), '#8f7a48', q * 0.245, 0, 0).rotation.y = PI / 2;
    // a green tick once it has been read
    const tick = loose(grp(G)); rod(tick, '#6dff7a', [-0.14, 0.02, 0], [-0.03, -0.1, 0], 0.05); rod(tick, '#6dff7a', [-0.03, -0.1, 0], [0.17, 0.14, 0], 0.05);
    return { g, shell, mats, tick };
  });
  // the reader: round glasses and an open page
  const rd = loose(grp(G)), body = grp(rd), P = '#ff6fb5';
  ball(body, P, 0.17, 0, 0.29, 0, 1, 1.12, 0.95);
  const lens = [-1, 1].map((q) => { const e = grp(body, q * 0.09, 0.37, 0.17); add(e, new THREE.TorusGeometry(0.082, 0.022, 8, 20), INK, 0, 0, 0.02); ball(e, '#ffffff', 0.072, 0, 0, 0, 1, 1, 0.35); const p = ball(e, INK, 0.032, 0, -0.012, 0.035); return { e, p }; });
  rod(body, INK, [-0.02, 0.38, 0.19], [0.02, 0.38, 0.19], 0.016);
  const page = grp(body, 0, 0.16, 0.22); bx(page, '#ffffff', 0.32, 0.17, 0.02, 0, 0, 0); for (const y of [0.04, -0.03]) bx(page, '#59648c', 0.24, 0.022, 0.03, 0, y, 0.004); for (const q of [-1, 1]) ball(page, P, 0.042, q * 0.17, -0.02, 0.01);
  const feet = [-1, 1].map((q) => ball(rd, INK, 0.055, 0, 0.04, 0, 1.3, 0.7, 1.3));
  const stars = [[0.0, 0.95, -0.2], [-0.75, 0.75, -0.7], [0.55, 0.6, -0.8]].map((p) => { const g = loose(grp(G, ...p)); rod(g, '#fff6a8', [-0.14, 0, 0], [0.14, 0, 0], 0.03); rod(g, '#fff6a8', [0, -0.14, 0], [0, 0.14, 0], 0.03); return g; });
  const READ = [[0.33, 0.42], [0.47, 0.56], [0.61, 0.70]], lit = '#ffe34a';
  return { G, tick(u) {
    snake(u);
    stars.forEach((g, i) => size(g, hump(0.2 + i * 0.025, 0.31 + i * 0.025, u)));
    // the old skin opens into three lengths, their fronts rolling round to the viewer
    const apart = S(0.22, 0.29, u), flat = S(0.775, 0.815, u), gone = S(0.865, 0.905, u), born = S(0.915, 0.975, u), late = u > 0.91;
    lengths.forEach((l, i) => {
      const open = late ? 0 : apart, fl = late ? 0 : flat, wide = lerp(0.72, 1, open), len = lerp(0.69, 1, open);
      const k = late ? max(0.001, born) : max(0.001, 1 - gone);
      l.g.visible = k > 0.01; l.g.position.set(lerp(worn[i], xs[i], open), RS * wide * (1 - 0.86 * fl) * k, SR);
      l.g.scale.set(len * (late ? clamp(born * 2) + 0.001 : 1 - 0.4 * gone), wide * k * (1 - 0.86 * fl), wide * k * (1 + 0.18 * fl));
      l.shell.rotation.x = (PI / 2 - FRONT) * (1 - open);
      const [r0, r1] = READ[i], inside = S(r0 - 0.015, r0 + 0.01, u) * (1 - S(r1 - 0.01, r1 + 0.015, u)), done = S(r1 - 0.035, r1 - 0.01, u) * (1 - S(0.775, 0.805, u));
      l.mats.forEach((mm, j) => mix(mm, j % 2 ? SKIN : '#c4b284', lit, inside));
      size(l.tick, done * (1 + 0.5 * hump(r1 - 0.035, r1 + 0.02, u))); l.tick.position.set(xs[i], 0.98, SR);
    });
    const x = key(u, [[0, -1.42], [0.29, -1.42], [0.33, xs[0]], [0.42, xs[0]], [0.47, xs[1]], [0.56, xs[1]], [0.61, xs[2]], [0.70, xs[2]], [0.765, 1.55], [0.85, 1.55], [0.97, -1.42], [1, -1.42]]);
    const out = S(0.85, 0.885, u) * (1 - S(0.94, 0.975, u));
    const walking = hump(0.29, 0.33, u) + hump(0.42, 0.47, u) + hump(0.56, 0.61, u) + hump(0.70, 0.765, u) + hump(0.85, 0.97, u);
    const step = sin(x * 17);
    rd.position.set(x, 0, SR + 1.0 * out); rd.scale.setScalar(1.08);
    const turn = hump(0.29, 0.33, u) + hump(0.42, 0.47, u) + hump(0.56, 0.61, u) + hump(0.70, 0.765, u) - hump(0.85, 0.97, u);
    body.rotation.y = 0.6 * turn; body.position.y = 0.035 * Math.abs(step) * min(1, walking); body.rotation.z = 0.08 * step * min(1, walking);
    feet.forEach((f, i) => { const q = i ? 1 : -1; f.position.set(q * 0.08 + 0.07 * step * q * min(1, walking), 0.04 + 0.06 * max(0, step * q) * min(1, walking), 0.03); });
    // inside each length the eyes go down the page, line by line
    let rx = 0, ry = 0; READ.forEach(([r0, r1]) => { const w = S(r0, r0 + 0.015, u) * (1 - S(r1 - 0.015, r1, u)), f = clamp((u - r0) / (r1 - r0)); rx += w * 0.03 * sin(f * TAU * 2.5); ry += w; });
    lens.forEach(({ e, p }) => { p.position.set(rx, -0.012 - 0.025 * ry, 0.035); e.scale.y = 1 - 0.85 * max(blink(u, 0.15, 0.8), 0); });
    page.rotation.x = -0.3 * ry;
  } };
}
// ---- alarm clock: one hand that reaches past the rim and clears the stool
function clock() {
  const G = new THREE.Group(), T = '#26b8c8', T2 = '#146a78', brass = '#ffcf4a', HAND = '#ff5a4a';
  G.rotation.y = 0.45;
  const CX = -0.95, SX = 0.55, Z = 0.36, DOOR = 1.6;
  const B = grp(G, CX, 0.96, 0), body = grp(B);
  const d = add(body, new THREE.CylinderGeometry(0.56, 0.56, 0.34, 32), T); d.rotation.x = PI / 2; const f = add(body, new THREE.CylinderGeometry(0.46, 0.46, 0.04, 32), PALE, 0, 0, 0.18); f.rotation.x = PI / 2;
  for (let k = 0; k < 12; k++) if (k % 11 > 1 || k === 0) ball(body, T2, k % 3 ? 0.024 : 0.044, 0.39 * sin((k * TAU) / 12), 0.39 * cos((k * TAU) / 12), 0.2);
  const eyes = [-1, 1].map((s) => eye(body, s * 0.19, 0.3, 0.24, 0.13, [0.25, -0.1, 1]));
  const mouth = ball(body, INK, 0.07, 0, -0.3, 0.2, 1, 1, 0.3);
  const bells = [-1, 1].map((s) => { const g = grp(B); rod(g, T2, [-s * 0.1, -0.24, 0], [0, 0, 0], 0.045); ball(g, brass, 0.22, 0, 0, 0, 1, 0.75, 1); ball(g, T2, 0.055, 0, 0.18, 0); return { g, s }; });
  const legs = [-1, 1].map((s) => { const g = grp(G, CX + s * 0.25, 0.5, 0); rod(g, T2, [0, 0, 0], [0, -0.42, 0], 0.09); ball(g, brass, 0.15, 0.03, -0.42, 0.05, 1.2, 0.6, 1.4); return g; });
  // the hand: it grows out past the rim, with a flat paddle on the end
  const arm = grp(B, 0, 0, Z), shaft = bx(arm, HAND, 1, 0.1, 0.06, 0, 0, 0), paddle = grp(arm); ball(paddle, HAND, 0.19, 0, 0, 0, 0.75, 1.15, 0.5); ball(B, brass, 0.09, 0, 0, Z + 0.02); rod(B, T2, [0, 0, 0.18], [0, 0, Z], 0.04);
  const rays = Array.from({ length: 6 }, (_, k) => { const s = k < 3 ? -1 : 1, g = loose(grp(B, s * 0.55, 0.62 + (k % 3) * 0.14, 0)); g.rotation.z = s * ((k % 3) - 0.6) * 0.5; rod(g, '#fff3a0', [s * 0.05, 0, 0], [s * 0.3, 0, 0], 0.035); return g; });
  // the work stool, and the doorway the jobs come from and go back through
  const stool = grp(G, SX, 0, Z); bx(stool, '#c88a4a', 0.52, 0.1, 0.46, 0, 0.45, 0); for (const x of [-0.18, 0.18]) for (const z of [-0.15, 0.15]) rod(stool, '#8a5a30', [x * 1.25, 0, z], [x, 0.44, z], 0.04);
  for (const z of [Z - 0.34, Z + 0.34]) bx(G, '#59638c', 0.14, 0.86, 0.1, DOOR + 0.12, 0.43, z); bx(G, '#59638c', 0.14, 0.12, 0.78, DOOR + 0.12, 0.91, Z); bx(G, '#10121c', 0.04, 0.84, 0.6, DOOR + 0.17, 0.42, Z);
  const job = (col, dark) => { const g = loose(grp(G)), b = grp(g); ball(b, col, 0.24, 0, 0, 0, 1, 1.05, 1); const e = [-1, 1].map((s) => eye(b, -0.04 + s * 0.09, 0.05, 0.2, 0.075, [-0.3, 0, 1])); const hands = [-1, 1].map((s) => ball(b, dark, 0.075, -0.05 + s * 0.17, -0.08, 0.19)); const feet = [-1, 1].map((s) => ball(g, dark, 0.075, s * 0.1, -0.22, 0.04, 1.4, 0.65, 1.2)); return { g, b, e, hands, feet }; };
  const J = [job('#ff6fb5', '#a8306a'), job('#ffd23f', '#a87a10')];
  const zz = zees(G, 2, 0.11);
  return { G, tick(u) {
    // dozes while one job works alone; a second comes to wait; up come the bells, out grows the hand, it sweeps round, rings and shoves; twice a loop
    const half = u < 0.5 ? 0 : 1, v = (u * 2) % 1, sit = J[half], wait = J[1 - half];
    const wake = S(0.2, 0.27, v) * (1 - S(0.74, 0.84, v)), bellUp = key(v, [[0, 0], [0.21, 0], [0.28, 1.15], [0.31, 1], [0.72, 1], [0.82, 0], [1, 0]]);
    const ang = key(v, [[0, PI / 2], [0.3, PI / 2], [0.4, PI / 2 + 0.55], [0.47, 0.75], [0.5, 0.05], [0.54, -0.3], [0.58, -0.18], [0.66, -0.25], [0.8, PI / 2], [1, PI / 2]]);
    const len = key(v, [[0, 0.3], [0.23, 0.3], [0.34, 1.24], [0.68, 1.24], [0.8, 0.3], [1, 0.3]]);
    arm.rotation.z = ang; shaft.scale.set(len, 1, 1); shaft.position.x = len / 2; paddle.position.x = len; paddle.scale.setScalar(0.45 + 0.55 * S(0.3, 1.2, len));
    const ring = S(0.47, 0.5, v) * (1 - S(0.58, 0.63, v)), doze = 1 - wake;
    bells.forEach(({ g, s }, i) => { g.position.set(s * lerp(0.22, 0.4, bellUp), lerp(0.2, 0.56, bellUp), -0.02); g.rotation.z = -s * 0.6 + 0.4 * sin(u * TAU * 40 + i * PI) * ring; g.scale.setScalar(lerp(0.6, 1, clamp(bellUp)) + 0.22 * ring); });
    B.position.set(CX + 0.035 * sin(u * TAU * 60) * ring, 0.96 - 0.1 * doze + 0.012 * sin(u * TAU * 8) + 0.06 * ring, 0); B.rotation.z = -0.1 * doze + 0.07 * sin(u * TAU * 36) * ring;
    legs.forEach((l, i) => { const s = i ? 1 : -1; l.rotation.z = s * 0.45 * doze; l.position.y = 0.5 - 0.06 * doze; });
    eyes.forEach((e) => { e.g.scale.setScalar(1 + 0.3 * hump(0.2, 0.34, v)); e.shut(max(doze, blink(v, 0.36, 0.68))); });
    size(mouth, max(ring, 0.25 * doze), 1, 1.3, 0.3);
    rays.forEach((r, i) => size(r, ring * (0.8 + 0.3 * sin(u * TAU * 30 + i))));
    zz(((v - 0.82 + 1) % 1) < 0.3 ? ((v - 0.82 + 1) % 1) / 0.3 : 0, CX + 0.5, 1.6, 0.4);
    // the one on the stool works; shoved, it flies off, picks itself up and goes out by the door
    const work = (j, w) => j.hands.forEach((h, i) => { h.position.y = -0.08 + 0.09 * max(0, sin(u * TAU * 34 + i * PI)) * w; });
    const fly = S(0.505, 0.62, v), leave = S(0.68, 0.86, v);
    let x = lerp(SX, 1.05, fly), y = lerp(0.75, 0.29, fly) + 0.55 * sin(PI * fly), z = lerp(Z, Z + 0.72, fly);
    x = lerp(x, DOOR, leave); z = lerp(z, Z, leave); y += 0.08 * Math.abs(sin(v * 60)) * hump(0.68, 0.86, v);
    sit.g.position.set(x, y, z); size(sit.g, 1 - S(0.82, 0.87, v)); sit.g.rotation.z = -TAU * S(0.505, 0.63, v);
    sit.b.scale.set(1 + 0.18 * hump(0.49, 0.53, v), 1 - 0.18 * hump(0.49, 0.53, v) - 0.18 * hump(0.62, 0.67, v), 1);
    work(sit, 1 - S(0.45, 0.5, v)); sit.e.forEach((e) => e.shut(max(blink(v, 0.12, 0.35), hump(0.62, 0.72, v))));
    const come = S(0.08, 0.22, v), on = S(0.58, 0.71, v);
    wait.g.position.set(lerp(lerp(DOOR, 1.18, come), SX, on), lerp(0.29, 0.75, on) + 0.1 * Math.abs(sin(v * 70)) * hump(0.08, 0.22, v) + 0.45 * sin(PI * on), lerp(Z, Z, on));
    size(wait.g, S(0.07, 0.13, v)); wait.g.rotation.z = 0; wait.b.scale.set(1, 1 - 0.2 * hump(0.55, 0.6, v) - 0.2 * hump(0.7, 0.76, v), 1);
    work(wait, S(0.76, 0.82, v)); wait.e.forEach((e) => e.shut(blink(v, 0.26, 0.9)));
  } };
}
// ---- hamster: the same ginger-and-cream face everywhere
const HAM = '#ee9a45', CREAM = '#fdf0d4';
function hamster(p) { // feet at y 0, nose along +x, head turned toward the viewer
  const g = grp(p), B = grp(g); ball(B, HAM, 0.3, -0.08, 0.33, 0, 1.15, 1, 1); ball(B, CREAM, 0.24, 0, 0.25, 0.03, 1.1, 0.85, 1.05); const tail = ball(B, CREAM, 0.07, -0.43, 0.3, 0);
  const H = grp(B, 0.2, 0.52, 0); H.rotation.y = -0.6; ball(H, HAM, 0.24, 0, 0, 0); ball(H, CREAM, 0.1, 0.19, -0.07, 0, 0.9, 0.8, 1.2); ball(H, '#ef7f9a', 0.045, 0.28, -0.04, 0); ball(H, CREAM, 0.08, 0.14, 0.14, 0, 0.8, 1.2, 0.55);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.18, 0.06, s * 0.13), o = grp(e); ball(o, INK, 0.064, 0, 0, 0); ball(o, '#ffffff', 0.023, 0.05, 0.028, s * 0.02); const lid = bx(e, INK, 0.06, 0.022, 0.13, 0.035, 0, 0); return { shut(k) { o.scale.y = 1 - 0.88 * clamp(k); size(lid, S(0.35, 1, k)); } }; });
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.19, s * 0.15); ball(e, HAM, 0.095, 0, 0.03, s * 0.02, 0.6, 1, 1); ball(e, '#ef9fb0', 0.055, 0.04, 0.03, s * 0.02, 0.5, 1, 1); return e; });
  const cheeks = [-1, 1].map((s) => { const c = grp(H, 0.06, -0.1, s * 0.16); ball(c, CREAM, 0.12, 0, 0, 0); return c; });
  const paws = [[0.2, 1], [0.2, -1], [-0.2, 1], [-0.2, -1]].map(([x, s]) => { const f = grp(B, x, 0.12, s * 0.16); ball(f, '#f4a8b6', 0.075, 0.03, -0.07, 0, 1.4, 0.8, 1); rod(f, HAM, [0.02, -0.06, 0], [0, 0.17, 0], 0.055, 0.075); return f; });
  return { g, B, H, eyes, ears, cheeks, paws, tail, shut: (k) => eyes.forEach((e) => e.shut(k)) };
}
const stretch = (o, a, b) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), l = max(d.length(), 1e-3); o.position.copy(A).addScaledVector(d, 0.5); o.scale.y = l; o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
// The hamster runs, a peg on the rim knocks a lever once a lap and a numbered lamp lights; on the third knock the rocket fires.
function hamJit() {
  const G = new THREE.Group(), cy = 0.98, R = 0.86, CX = 0.4, W = grp(G, CX, cy, 0), parts = [];
  G.rotation.y = 0.45; // the wheel is seen almost face on, the runner from the side
  for (const z of [-0.36, 0.36]) parts.push(add(W, new THREE.TorusGeometry(R, 0.045, 8, 48), '#35c8e8', 0, 0, z));
  for (let i = 0; i < 16; i++) { const a = (i * TAU) / 16; parts.push(rod(W, '#35c8e8', [R * cos(a), R * sin(a), -0.36], [R * cos(a), R * sin(a), 0.36], 0.02)); }
  for (let i = 0; i < 4; i++) { const a = PI / 2 + (i * TAU) / 4; parts.push(rod(W, '#35c8e8', [0, 0, -0.38], [R * cos(a), R * sin(a), -0.38], 0.05)); }
  const mat = own(parts, '#35c8e8');
  rod(W, '#ffe14a', [0, R, 0.36], [0, R + 0.17, 0.36], 0.065); ball(W, '#ffe14a', 0.1, 0, R + 0.17, 0.36); // the peg that is counted
  for (const s of [-1, 1]) rod(G, '#9aa0c0', [CX + s * 0.6, 0, -0.46], [CX, cy, -0.46], 0.05); rod(G, PALE, [CX, cy, -0.48], [CX, cy, -0.36], 0.08);
  // the counter over the wheel: the peg knocks its lever, the next number lights
  bx(G, '#59638c', 1.56, 0.5, 0.12, CX, 2.42, 0.2); rod(G, '#9aa0c0', [CX, cy, -0.46], [CX, 2.42, -0.46], 0.035); rod(G, '#9aa0c0', [CX, 2.42, -0.46], [CX, 2.42, 0.16], 0.035);
  const lever = grp(G, CX, 2.2, 0.38); rod(lever, '#ff4a5e', [0, 0, 0], [0, -0.19, 0], 0.04); ball(lever, '#ff4a5e', 0.06, 0, -0.2, 0); ball(G, PALE, 0.07, CX, 2.2, 0.34);
  const GLYPH = [[[-0.05, 0.06, 0.01, 0.12], [0.01, 0.12, 0.01, -0.12]], [[-0.07, 0.08, 0, 0.12], [0, 0.12, 0.07, 0.07], [0.07, 0.07, -0.07, -0.12], [-0.07, -0.12, 0.08, -0.12]], [[-0.07, 0.11, 0.07, 0.11], [0.07, 0.11, -0.01, 0.01], [-0.01, 0.01, 0.07, -0.05], [0.07, -0.05, 0.01, -0.12], [0.01, -0.12, -0.07, -0.09]]];
  const lamps = [0, 1, 2].map((k) => { const g = grp(G, CX - 0.47 + k * 0.47, 2.42, 0.28), o = ball(g, '#2a2e48', 0.21, 0, 0, 0, 1, 1, 0.4), dg = grp(g, 0, 0, 0.11); for (const [x0, y0, x1, y1] of GLYPH[k]) rod(dg, INK, [x0, y0, 0], [x1, y1, 0], 0.028); return { g, dg, mat: own([o], '#2a2e48') }; });
  // the rocket, bolted to the stand behind the wheel
  const rocket = grp(G, -0.92, 0.72, -0.1); rod(rocket, '#e8eef8', [-0.2, 0, 0], [0.22, 0, 0], 0.19); rod(rocket, '#e0453a', [0.22, 0, 0], [0.48, 0, 0], 0.19, 0.01); rod(rocket, '#59638c', [-0.32, 0, 0], [-0.2, 0, 0], 0.18, 0.12); for (const s of [-1, 1]) bx(rocket, '#e0453a', 0.2, 0.16, 0.06, -0.12, s * 0.22, 0);
  rod(G, '#9aa0c0', [-0.92, 0, -0.1], [-0.92, 0.55, -0.1], 0.05);
  const flame = loose(grp(rocket, -0.32, 0, 0)); rod(flame, '#ff8a1e', [0, 0, 0], [-0.55, 0, 0], 0.2, 0.01); rod(flame, '#fff27a', [0, 0, 0.02], [-0.32, 0, 0.02], 0.13, 0.01);
  // the runner: side on, up on four long legs
  const h = hamster(G), floor0 = cy - R + 0.04; h.paws.forEach((q) => { q.visible = false; }); h.H.rotation.y = -0.2;
  const legs = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([f, s]) => ({ f, s, rod: add(G, new THREE.CylinderGeometry(0.06, 0.085, 1, 8), s > 0 ? '#c9742c' : '#a85e22'), foot: ball(G, '#ff9fb4', 0.085, 0, 0, 0, 1.5, 0.75, 1) }));
  const whirl = Array.from({ length: 10 }, () => loose(ball(G, '#ff9fb4', 0.075, 0, 0, 0, 1.5, 0.75, 1)));
  const lines = [0, 1, 2].map((k) => { const l = loose(grp(G, CX - 0.5, 0.36 + k * 0.22, 0.5)); rod(l, '#ffd27a', [-0.42, 0, 0], [0, 0, 0], 0.035); return l; });
  const arcs = [0, 1, 2, 3].map(() => loose(add(G, new THREE.TorusGeometry(R + 0.13, 0.035, 6, 20, 1.0), '#fff3a0', CX, cy, 0.3)));
  // turns of the wheel: one every second and a half, then the rocket; the loop ends on a whole turn at the starting speed
  const T = 8, base = 1 / 1.5, env = (t) => S(4.6, 5.0, t) * (1 - S(6.6, 7.5, t)), N = 1600, sum = [0];
  for (let i = 1; i <= N; i++) sum.push(sum[i - 1] + env((i - 0.5) * T / N) * T / N);
  const extra = 15 - base * T;
  return { G, tick(u) {
    const t = u * T, q = u * N, i0 = min(N - 1, floor(q)), turns = base * t + (extra * lerp(sum[i0], sum[i0 + 1], q - i0)) / sum[N];
    W.rotation.z = -TAU * turns;
    const boost = S(4.6, 5.0, t) * (1 - S(6.6, 7.2, t));
    mix(mat, '#35c8e8', '#ff8a1e', boost);
    // the peg pushes the lever ahead of it until the tip rides over, then the lever springs back
    const ph0 = turns - Math.round(turns), px = (R + 0.17) * sin(TAU * ph0), rel = Math.asin(0.28 / (R + 0.17)) / TAU;
    lever.rotation.z = Math.abs(ph0) <= rel ? max(0, Math.atan2(px, 0.19) + 0.83) : ph0 > rel ? 1.8 * Math.exp(-(ph0 - rel) * 22) * cos((ph0 - rel) * 40) : 0;
    lamps.forEach((l, i) => { const at = 1.5 * (i + 1), on = S(at - 0.06, at + 0.08, t) * (1 - S(7.3, 7.7, t)), pop = hump(at - 0.05, at + 0.5, t); mix(l.mat, '#2a2e48', '#6dff7a', on); l.g.scale.setScalar(1 + 0.35 * pop); size(l.dg, on); });
    size(flame, boost * (1 + 0.15 * sin(t * 38)));
    rocket.position.x = -0.92 + 0.015 * sin(t * 47) * boost;
    // bounding run: legs flung apart, then gathered under
    const ph = (t / 8) * 22 * TAU, sp = sin(ph), hx = CX - 0.04, air = max(0, sp);
    h.g.position.set(hx, floor0, 0.02); h.g.scale.setScalar(1.08);
    h.B.position.y = 0.16 + 0.09 * air * (1 - boost) + 0.02 * sin(t * 40) * boost; h.B.rotation.z = 0.12 * cos(ph) * (1 - boost) - 0.14 * boost; h.B.scale.set(1 + 0.1 * sp * (1 - boost) + 0.14 * boost, 1 - 0.05 * sp - 0.1 * boost, 1);
    legs.forEach((l) => {
      const lag = l.s > 0 ? 0 : 0.55, a = sin(ph - lag), lift = max(0, cos(ph - lag) * l.f);
      const hip = [hx + (l.f > 0 ? 0.14 : -0.24), floor0 + h.B.position.y + 0.22, l.s * 0.15];
      const foot = [hx + (l.f > 0 ? 0.18 + 0.3 * a : -0.26 - 0.3 * a), floor0 + 0.07 + 0.17 * lift, l.s * 0.2];
      const k = 1 - boost, end = foot.map((v, j) => lerp(hip[j], v, k)); stretch(l.rod, hip, end); l.rod.scale.x = l.rod.scale.z = max(0.01, k); l.rod.visible = k > 0.05; l.foot.position.set(...end); size(l.foot, k, 1.5, 0.75, 1);
    });
    whirl.forEach((o, i) => { const a = (i / 10) * TAU - t * 13.3, back = i % 2; o.position.set(hx - 0.04 + 0.4 * cos(a), floor0 + 0.2 + 0.15 * sin(a), back ? -0.2 : 0.24); size(o, boost, 1.5, 0.75, 1); });
    h.H.rotation.z = 0.09 * cos(ph) * (1 - boost) - 0.1 * boost;
    h.ears.forEach((e) => { e.rotation.z = 0.25 * air + 0.9 * boost; }); h.eyes.forEach((e) => e.shut(max(blink(u, 0.1, 0.95), 0.7 * boost)));
    lines.forEach((l, i) => size(l, boost * (0.9 + 0.3 * sin(t * 20 + i * 2))));
    arcs.forEach((o, i) => { size(o, boost); o.rotation.z = -t * 7 + (i * TAU) / 4; });
  } };
}
function hamMm() {
  const G = new THREE.Group(), h = hamster(G); h.g.position.x = -0.7;
  const page = () => { const g = loose(grp(G)); bx(g, '#e8f4ff', 0.26, 0.24, 0.05, 0, 0, 0); for (const y of [0.06, 0, -0.06]) bx(g, '#3b78c8', 0.18, 0.028, 0.07, 0, y, 0); return g; };
  const Q = [0, 1, 2, 3].map(page), block = loose(grp(G)), roll = grp(block); ball(roll, '#c455d8', 0.22, 0, 0, 0); for (const k of [0, 2, 4]) ball(roll, '#e8a0f4', 0.06, 0.2 * cos(k), 0.2 * sin(k), 0); const beyes = [-1, 1].map((s) => eye(block, -0.13, 0.06, 0.17 + s * 0.07, 0.065, [-0.6, 0, 1]));
  const SX = 0.5, SZ = -0.35, HOME = 1.4;
  return { G, tick(u) {
    // four pages one after another into the cheeks; fat and pleased; someone rolls up needing room and bumps; out they all go, back where they were
    const n = [0, 1, 2, 3].reduce((v, i) => v + S(0.1 + i * 0.08, 0.14 + i * 0.08, u) - S(0.67 + i * 0.03, 0.71 + i * 0.03, u), 0), full = n / 4;
    const push = key(u, [[0, 0], [0.62, 0], [0.66, 1], [0.74, 0.5], [0.86, 0], [1, 0]]);
    h.cheeks.forEach((c, i) => { const s = i ? 1 : -1, k = 1 + 0.72 * full + 0.12 * hump(0.63, 0.68, u); c.scale.setScalar(k); c.position.set(0.05 - 0.03 * full, -0.1 - 0.08 * full, s * (0.16 + 0.09 * full)); });
    h.B.scale.set(1, 1 + 0.02 * sin(u * TAU * 5) - 0.12 * hump(0.62, 0.68, u), 1); const munch = sin(u * TAU * 22) * S(0.1, 0.13, u) * (1 - S(0.4, 0.43, u));
    h.H.rotation.z = 0.12 * munch + 0.22 * S(0.44, 0.5, u) * (1 - S(0.56, 0.6, u)) + 0.22 * S(0.66, 0.7, u) * (1 - S(0.82, 0.86, u));
    h.g.position.x = -0.7 - 0.14 * push; h.g.position.y = 0.16 * hump(0.62, 0.71, u); h.g.rotation.z = 0.12 * push;
    h.paws.forEach((q, i) => { q.rotation.z = (i < 2 ? 1 : 0) * (0.5 * S(0.1, 0.14, u) * (1 - S(0.38, 0.44, u))); });
    h.shut(max(blink(u, 0.04, 0.92), S(0.44, 0.48, u) * (1 - S(0.55, 0.58, u)), hump(0.62, 0.7, u))); h.ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * 0.5 * hump(0.62, 0.78, u); });
    const mouth = [h.g.position.x + 0.45, 0.45 + h.g.position.y, 0.2];
    Q.forEach((q, i) => {
      const sy = 0.12 + i * 0.24, j = 3 - i, t = S(0.05 + j * 0.08, 0.14 + j * 0.08, u), back = S(0.67 + i * 0.03, 0.79 + i * 0.03, u), a = t * (1 - back);
      q.position.set(lerp(SX, mouth[0], a), lerp(sy, mouth[1], a) + 0.55 * sin(PI * a), lerp(SZ, mouth[2], a)); q.rotation.set(0, -0.3, back > 0 && back < 1 ? TAU * back : 0);
      const k = 1 - S(0.78, 1, a); q.visible = k > 0.01; q.scale.setScalar(max(0.001, k));
    });
    const bxp = key(u, [[0, HOME], [0.48, HOME], [0.62, 0.17], [0.66, 0.26], [0.72, 0.16], [0.82, 0.16], [0.95, HOME], [1, HOME]]);
    const rolling = S(0.49, 0.52, u) * (1 - S(0.6, 0.63, u)) + S(0.83, 0.86, u) * (1 - S(0.93, 0.96, u));
    block.position.set(bxp, 0.22 + 0.1 * Math.abs(sin(bxp * 7)) * rolling, 0.25); roll.rotation.z = -bxp / 0.22; beyes.forEach((e) => e.shut(blink(u, 0.2, 0.57, 0.8)));
  } };
}
function hamCmos() {
  const G = new THREE.Group(), CX = 0.05;
  // the chip: a black package on a row of silver legs
  loose(bx(G, '#23252f', 1.2, 0.22, 0.85, CX, 0.17, 0)); ball(G, '#6a6e84', 0.05, CX + 0.46, 0.285, 0.28, 1, 0.3, 1);
  for (let k = -2; k <= 2; k++) for (const s of [-1, 1]) { const x = CX + k * 0.24; bx(G, '#d8def4', 0.09, 0.06, 0.2, x, 0.17, s * 0.5); bx(G, '#d8def4', 0.09, 0.17, 0.06, x, 0.085, s * 0.6); }
  // power: a strip on the floor, a plug, a cable to the chip, and the hand that pulls it
  const PX = -1.25; bx(G, '#e8e4d8', 0.55, 0.22, 0.5, PX, 0.11, 0.15); for (const s of [-1, 1]) bx(G, INK, 0.05, 0.02, 0.14, PX + s * 0.09, 0.225, 0.15);
  const plug = loose(grp(G, PX, 0.32, 0.15)); bx(plug, '#e0453a', 0.34, 0.2, 0.3, 0, 0, 0); for (const s of [-1, 1]) bx(plug, '#d8def4', 0.05, 0.2, 0.12, s * 0.09, -0.18, 0);
  const cable = add(G, new THREE.BoxGeometry(0.1, 0.1, 0.1), '#e0453a'); cable.userData.detached = true;
  const hand = loose(grp(G)); ball(hand, '#ffffff', 0.19, 0, 0.3, 0, 1.15, 1, 1); for (const s of [-1, 1]) { rod(hand, '#ffffff', [s * 0.15, 0.3, 0.05], [s * 0.21, 0.02, 0.1], 0.07, 0.055); ball(hand, '#ffffff', 0.06, s * 0.21, 0.02, 0.1); } rod(hand, '#3b78c8', [-0.08, 0.44, 0], [-0.22, 0.66, 0], 0.13, 0.15);
  const h = hamster(G); h.g.position.set(CX - 0.05, 0.28, 0); h.g.scale.setScalar(1.3); h.cheeks.forEach((c) => { c.visible = false; }); h.H.rotation.y = -1.0;
  // the dim copy of every colour, for when the power is off
  const dim = new Map(); G.traverse((o) => { if (!o.isMesh) return; if (!dim.has(o.material)) dim.set(o.material, { mat: o.material.clone(), base: o.material.color.clone() }); o.material = dim.get(o.material).mat; });
  // the charge: cyan lightning bolts
  const shape = new THREE.Shape([[0.04, 0.17], [-0.09, -0.02], [-0.01, -0.01], [-0.05, -0.17], [0.09, 0.03], [0.01, 0.02]].map(([x, y]) => new THREE.Vector2(x, y)));
  const bolt = (p, c) => loose(add(p, new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false }), c));
  const E = [0, 1, 2, 3].map(() => bolt(G, '#43f0ff'));
  // the cheeks: two sealed glass jars (only the far wall is painted, so what is inside shows), a welded cap, no way in
  const jars = [-1, 1].map((s) => {
    const g = grp(h.H, 0.14, -0.14, s * 0.44), glass = new THREE.MeshBasicMaterial({ color: '#8fb8d8', side: THREE.BackSide });
    const o = ball(g, '#8fb8d8', 0.25, 0, 0, 0); o.material = glass;
    for (const [r, t, c] of [[0.255, 0.022, '#ffffff']]) add(g, new THREE.TorusGeometry(r, t, 8, 32), c).rotation.y = PI / 2;
    rod(g, '#d8def4', [0, 0.22, 0], [0, 0.31, 0], 0.11); ball(g, '#d8def4', 0.11, 0, 0.31, 0, 1, 0.45, 1);
    rod(g, '#ffffff', [0.2, 0.05, s * 0.11], [0.2, 0.14, s * 0.05], 0.022);
    const in_ = [0, 1].map((k) => { const b = bolt(g, '#fff25a'); b.position.set(0.1 + 0.03 * k, k ? -0.05 : 0.03, (k ? 0.08 : -0.08)); b.rotation.y = PI / 2; return b; });
    const ring = loose(add(g, new THREE.TorusGeometry(0.31, 0.025, 6, 28), '#43f0ff')); ring.rotation.y = PI / 2;
    return { g, s, glass, in_, ring };
  });
  const zz = zees(G, 2, 0.11);
  const spot = [[1.25, 2.0, 0], [1.55, 1.45, 0], [1.3, 0.95, 0], [1.55, 0.45, 0]];
  return { G, tick(u) {
    // four bolts into the cheeks; a hand pulls the plug and all goes dark; asleep, cheeks still lit; plug back in; the same four come out
    const pull = key(u, [[0, 0], [0.36, 0], [0.41, 1], [0.67, 1], [0.72, 0], [1, 0]]), off = S(0.375, 0.405, u) * (1 - S(0.69, 0.715, u));
    const reach = key(u, [[0, 0], [0.29, 0], [0.355, 1], [0.43, 1], [0.49, 0.35], [0.6, 0.35], [0.66, 1], [0.73, 1], [0.8, 0], [1, 0]]);
    plug.position.set(PX, 0.32 + 0.62 * pull, 0.15); hand.position.set(PX - 0.22 * (1 - reach), 0.32 + 0.55 * pull + 0.55 * (1 - reach) + 0.07 * pull, 0.15);
    const a = new THREE.Vector3(PX + 0.16, plug.position.y, 0.15), b = new THREE.Vector3(CX - 0.6, 0.17, 0.15), m1 = new THREE.Vector3(PX + 0.52, plug.position.y * 0.8, 0.15), m2 = new THREE.Vector3(CX - 0.85, 0.05, 0.15);
    cable.geometry.dispose(); cable.geometry = new THREE.TubeGeometry(new THREE.CubicBezierCurve3(a, m1, m2, b), 20, 0.045, 6);
    dim.forEach(({ mat, base }) => mat.color.copy(base).lerp(new THREE.Color('#14162a'), 0.72 * off));
    const sleep = S(0.42, 0.49, u) * (1 - S(0.72, 0.77, u));
    const sq = 1 + 0.05 * sin(u * TAU * 8) * off;
    G.updateMatrixWorld(true);
    const got = [0, 0], flash = [0, 0];
    E.forEach((e, i) => {
      const j = i % 2, t = S(0.05 + i * 0.05, 0.14 + i * 0.05, u), out = S(0.79 + i * 0.03, 0.88 + i * 0.03, u), k = t * (1 - out);
      const at = jars[j].g.getWorldPosition(new THREE.Vector3());
      e.position.set(lerp(spot[i][0], at.x, k), lerp(spot[i][1], at.y, k) + (j ? 0.15 : 0.6) * sin(PI * k) + 0.04 * sin(u * TAU * 5 + i) * (1 - k), lerp(spot[i][2], at.z + 0.2, k)); e.rotation.y = 0.55;
      size(e, (1 - S(0.82, 0.93, k)) * 1.35);
      const held = S(0.8, 0.94, k), n = j ? (i - 1) / 2 : i / 2; size(jars[j].in_[n], held * 0.95);
      got[j] += held / 2; flash[j] += hump(0.13 + i * 0.05, 0.19 + i * 0.05, u) + hump(0.79 + i * 0.03, 0.85 + i * 0.03, u);
    });
    jars.forEach((q, j) => { q.g.scale.setScalar(sq * (1 + 0.16 * min(1, flash[j]))); mix(q.glass, '#8fb8d8', '#1f9ad0', got[j] * (1 + 0.15 * sin(u * TAU * 12) * off)); size(q.ring, min(1, flash[j])); });
    h.shut(max(sleep, blink(u, 0.02, 0.97), hump(0.33, 0.4, u) * 0, hump(0.8, 0.92, u) * 0.9));
    h.H.rotation.z = -0.4 * sleep - 0.0 + 0.25 * hump(0.74, 0.8, u) - 0.15 * hump(0.79, 0.93, u);
    h.H.rotation.y = -0.6 - 0.9 * hump(0.34, 0.46, u); h.H.position.y = 0.52 - 0.12 * sleep; h.B.scale.set(1 + 0.1 * sleep, 1 - 0.14 * sleep + 0.05 * sin(u * TAU * 8) * sleep, 1);
    zz(clamp((u - 0.48) / 0.19), 0.55, 1.15, 0.3);
  } };
}
// ---- ostrich: one neck right through the body, a head at each end, no tail
function ostrich() {
  const G = new THREE.Group(), F = '#8a5a3c', F2 = '#f6ecd8', SKINP = '#f0a8a0', BEAK = '#f29a2e', POST = '#8890b0';
  G.rotation.y = 0.5;
  const lampAt = (x) => { rod(G, POST, [x, 0, -0.1], [x, 2.2, -0.1], 0.055); ball(G, POST, 0.12, x, 0.03, -0.1, 1.5, 0.4, 1.5); const bulb = ball(G, '#fff27a', 0.24, x, 2.25, -0.05), mat = own([bulb], '#fff27a'), rays = Array.from({ length: 8 }, (_, k) => { const g = loose(grp(G, x, 2.25, -0.05)); g.rotation.z = (k * TAU) / 8 + PI / 8; rod(g, '#fff27a', [0.32, 0, 0], [0.47, 0, 0], 0.035); return g; }); return (k, u) => { mix(mat, '#4a4660', '#fff27a', k); rays.forEach((r, i) => size(r, k * (1 + 0.15 * sin(u * TAU * 8 + i)))); bulb.scale.setScalar(1 + 0.12 * hump(0, 1, k)); }; };
  const inLamp = lampAt(-1.56), outLamp = lampAt(1.56);
  const B = grp(G, 0, 1.0, 0), body = grp(B); ball(body, F, 0.46, 0, 0, 0, 1.15, 0.95, 0.95);
  for (const s of [-1, 1]) for (const [x, y, r] of [[-0.18, 0.06, 0.14], [0, 0.02, 0.17], [0.18, 0.06, 0.14]]) ball(body, F2, r, x, y, s * 0.4, 1.1, 0.75, 0.5);
  const legs = [-1, 1].map((s) => { const hip = [s * 0.17, 0.7, 0.08 * s], foot = [s * 0.27, 0.05, 0.2 * s]; rod(G, SKINP, hip, foot, 0.065, 0.05); ball(G, SKINP, 0.085, foot[0] + s * 0.1, 0.045, foot[2], 2, 0.6, 1.1); });
  const SAND = '#e3bd72', heap = loose(grp(G, -1.14, 0, 0.05)); add(heap, new THREE.SphereGeometry(0.46, 16, 8, 0, TAU, 0, PI / 2), SAND).scale.set(1, 0.85, 0.95); ball(heap, '#f2d698', 0.18, 0.2, 0.03, 0.34, 1, 0.5, 1);
  const puff = Array.from({ length: 7 }, () => loose(ball(G, SAND, 0.075, 0, 0, 0)));
  const ends = [-1, 1].map((s) => {
    const neck = Array.from({ length: 24 }, () => ball(G, SKINP, 0.105, 0, 0, 0));
    const H = grp(G), P = grp(H); ball(P, SKINP, 0.21, 0, 0, 0, 1.1, 0.95, 0.95); rod(P, BEAK, [0.16, -0.02, 0], [0.46, -0.07, 0], 0.095, 0.022);
    const eyes = [-1, 1].map((q) => eye(P, 0.08, 0.1, q * 0.16, 0.11, [0.6, 0, q])); const hair = [0, 1, 2].map((k) => { const g = grp(P, -0.06 - 0.04 * k, 0.16, 0); rod(g, F, [0, 0, 0], [-0.05 - 0.02 * k, 0.17, (k - 1) * 0.06], 0.026, 0.008); return g; });
    return { s, neck, H, P, eyes, hair };
  });
  // the pull cord of the far lamp, held in the right head's beak
  const cord = Array.from({ length: 34 }, () => ball(G, '#fff2c4', 0.032, 0, 0, 0)), knob = ball(G, '#ff4a5e', 0.08, 0, 0, 0);
  const bez = (a, b, c, d, t) => [0, 1].map((j) => (1 - t) ** 3 * a[j] + 3 * (1 - t) ** 2 * t * b[j] + 3 * (1 - t) * t * t * c[j] + t ** 3 * d[j]);
  return { G, tick(u) {
    // left lamp dark: left head up, right head low, pulling the far lamp on. Left lamp lights: left head into the sand, right head up, far lamp out
    const lit = S(0.22, 0.27, u) * (1 - S(0.64, 0.69, u));
    const s = key(u, [[0, 0], [0.27, 0], [0.31, -0.07], [0.43, 1.06], [0.47, 0.97], [0.5, 1], [0.69, 1], [0.73, 1.05], [0.84, -0.06], [0.89, 0.02], [0.93, 0], [1, 0]]), q = clamp(s);
    B.position.y = 1.0 + 0.015 * sin(u * TAU * 4); B.rotation.z = 0.22 * (s - 0.5) ; body.scale.y = 1 + 0.03 * sin(u * TAU * 8);
    inLamp(lit, u); outLamp(1 - S(0.04, 0.3, s), u);
    let beak = [0, 0];
    ends.forEach((e) => {
      const L = e.s < 0, low = L ? s : 1 - s, lq = clamp(low);
      const head = L ? [lerp(-0.98, -1.12, lq), lerp(1.86, 0.24, low)] : [lerp(0.98, 1.1, lq), lerp(1.86, 0.62, low)];
      head[1] += 0.02 * sin(u * TAU * 5 + e.s) * (1 - lq);
      const root = [0, B.position.y], c1 = [e.s * lerp(0.85, 0.75, lq), B.position.y + lerp(-0.06, L ? 0.55 : 0.2, lq)], c2 = [head[0] - e.s * lerp(0.26, 0.04, lq), head[1] + lerp(-0.6, L ? 0.75 : 0.4, lq)];
      e.neck.forEach((b, i) => { const p = bez(root, c1, c2, head, i / 23); b.position.set(p[0], p[1], 0); });
      e.H.position.set(head[0], head[1], 0); e.H.rotation.y = L ? PI + 0.55 : -0.55; e.P.rotation.z = lerp(0.04, L ? -1.15 : -0.6, lq);
      e.eyes.forEach((v) => { v.g.scale.setScalar(1 + 0.25 * (L ? hump(0.22, 0.34, u) : hump(0.4, 0.56, u))); v.shut(max(L ? S(0.42, 0.47, u) * (1 - S(0.66, 0.72, u)) : 0, blink(u, L ? 0.1 : 0.16, 0.6, 0.95))); });
      e.hair.forEach((g, i) => { g.rotation.z = 0.25 * sin(u * TAU * 6 + i + e.s) + 0.6 * hump(0.3, 0.46, u) - 0.6 * hump(0.71, 0.86, u); });
      if (!L) { const a = e.P.rotation.z, bxl = 0.44 * cos(a), byl = -0.07 + 0.44 * sin(a) * 0.9; beak = [head[0] + bxl * cos(-0.55), head[1] + byl, -bxl * sin(-0.55)]; }
    });
    const top = [1.56, 2.05, -0.05], slack = clamp(s) * 0.55;
    cord.forEach((b, i) => { const t = i / 33; b.position.set(lerp(top[0], beak[0], t) + slack * 0.55 * sin(PI * t), lerp(top[1], beak[1], t) - slack * 0.7 * sin(PI * t), lerp(top[2], beak[2], t)); });
    knob.position.set(...beak);
    puff.forEach((p, k) => { const w = k < 4 ? clamp((u - 0.38) / 0.14) : clamp((u - 0.73) / 0.14), a = (k * TAU) / 3.3 + 0.4; size(p, w > 0 && w < 1 ? hump(0, 1, w) * 1.4 : 0); p.position.set(-1.14 + cos(a) * (0.28 + 0.3 * w), 0.3 + 0.55 * sin(PI * w) * (0.6 + 0.4 * sin(k)), sin(a) * (0.3 + 0.2 * w)); });
  } };
}
for (const [id, a] of Object.entries({ 'cow-kernel-mm': [cowCow, 1.42, 1.02, 0, 8], 'cow-ept': [cowMerge, 1.45, 1.05, 0, 9], 'hedgehog-kernel-block': [hedgehog, 1.6, 0.95, 0, 9], 'jumping-spider-kernel-block': [spider, 1.65, 1.02, 0, 8.5], 'sheep-kernel-sched': [sheep, 1.6, 0.95, 0, 7.5], 'moulting-snake-kernel-arch': [snakeArch, 1.55, 0.35, 0, 9], 'moulting-snake-kernel-vfs': [snakeVfs, 1.68, 0.45, 0, 10], 'tick-clock-kernel-arch': [clock, 1.52, 0.92, 0, 10], 'hamster-jit': [hamJit, 1.56, 1.25, 0, 8], 'hamster-kernel-mm': [hamMm, 1.3, 0.65, 0, 7], 'hamster-cmos': [hamCmos, 1.42, 0.95, 0, 8], 'ostrich-cmos': [ostrich, 1.72, 1.15, 0, 7] })) sketch(id, ...a);
