// Set e16: rtl, cmos. Redrawn after the reviewers, and two new ones.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, cross, bolt, pop, show, burst } from '../lib/signs.js';

// ---- shared
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const frac = (v) => v - floor(v);
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const free = (o) => { o.userData.detached = true; return o; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 32), c, x, y, z);
const own = (o) => { o.material = o.material.clone(); return o.material.color; };
const C = (h) => new THREE.Color(h);
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; }; // local +x runs across the picture, +z faces the eye
/** an eye looking along dir; .look(dx, dy) moves the pupil, scale.y blinks */
function eye(p, x, y, z, r, dir = [0, 0, 1], white = '#ffffff') {
  const g = grp(p, x, y, z), d = new THREE.Vector3(...dir).normalize().multiplyScalar(r * 0.66);
  ball(g, white, r, 0, 0, 0); const q = ball(g, INK, r * 0.56, d.x, d.y, d.z);
  g.look = (dx, dy) => q.position.set(d.x + dx * r * 0.4, d.y + dy * r * 0.4, d.z);
  return g;
}


// digits as solid shapes facing +z, about 1 high at size 1
const ext = (p, c, sh, s, d) => { const q = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 16 }); q.translate(0, 0, -d / 2); const o = add(p, q, c); o.scale.set(s, s, 1); return o; };
const zero = (p, c, s = 1, d = 0.1) => { const g = grp(p), a = new THREE.Shape(), h = new THREE.Path(); a.absellipse(0, 0, 0.34, 0.5, 0, TAU); h.absellipse(0, 0, 0.16, 0.31, 0, TAU, true); a.holes.push(h); g.o = ext(g, c, a, s, d); return g; };
const one = (p, c, s = 1, d = 0.1) => { const g = grp(p), a = new THREE.Shape([[-0.28, 0.24], [0.0, 0.5], [0.13, 0.5], [0.13, -0.33], [0.29, -0.33], [0.29, -0.5], [-0.25, -0.5], [-0.25, -0.33], [-0.06, -0.33], [-0.06, 0.24], [-0.2, 0.12]].map((q) => new THREE.Vector2(...q))); g.o = ext(g, c, a, s, d); return g; };


// ---- a metronome ticks and all three hop at once, then hold dead still; one misses a tick
function striders() {
  const { G, R } = stage(), BODY = '#8ccaf5', LEG = '#bfe0ff'; R.rotation.order = 'YXZ'; R.rotation.x = 0.28;
  const pool = grp(R, 0, 0, -0.1); add(pool, new THREE.CylinderGeometry(1.75, 1.75, 0.05, 40), '#1b3a68', 0, -0.04, 0).scale.set(1.28, 1, 1.29);
  const HOME = [[0.78, -0.6], [0.08, 0.3], [-0.6, 1.14]], LATE = 2;
  const bugs = HOME.map(() => { const g = free(grp(R)), b = grp(g);
    ball(b, BODY, 0.2, -0.14, 0.4, 0, 1.75, 0.9, 0.95);
    const head = grp(b, 0.25, 0.47, 0); ball(head, BODY, 0.23, 0, 0, 0);
    const eyes = [-1, 1].map((s) => eye(head, 0.11, 0.12, s * 0.16, 0.16, [0.75, 0, s * 0.45]));
    for (const s of [-1, 1]) { rod(head, LEG, [0.1, 0.16, s * 0.06], [0.3, 0.36, s * 0.17], 0.016); ball(head, LEG, 0.035, 0.3, 0.36, s * 0.17); }
    const legs = [[0.06, 1], [0.06, -1], [-0.28, 1], [-0.28, -1]].map(([x, s]) => ({ x, s, front: x > 0, a: link(g, LEG, 0.042), bb: link(g, LEG, 0.03), pad: ball(g, BODY, 0.075, 0, 0, 0, 1.5, 0.45, 1.2) }));
    return { g, b, head, eyes, legs }; });
  const D = 0.34, BEAT = 0.125, START = [0, 0.125, 0.25], DUR = 0.032, TURN = [0.375, 0.415]; // one tick every eighth of the loop
  // one half of the loop: three darts from -1.5 D to +1.5 D. Returns how far along (in darts) and how hard it is pushing
  const darts = (v, late) => { let along = 0, push = 0; START.forEach((t, k) => { const lag = late && k === 1; const a = lag ? 0.2 : t, d = DUR; along += S(a, a + d, v); push += bump(v, a, a + d * 1.3) * (lag ? 1.35 : 1); }); return { along, push }; };
  // the clock: a metronome on a stone at the back, its arm at one side or the other on every tick
  const M = grp(R, 0, 0, -1.72); M.rotation.y = 0; rod(M, '#5b6a9c', [0, -0.02, 0], [0, 0.12, 0], 0.62, 0.54);
  const box = add(M, new THREE.CylinderGeometry(0.2, 0.5, 1.25, 4), '#c86a3a', 0, 0.74, 0); box.rotation.y = PI / 4; ball(M, '#ffe14a', 0.09, 0, 1.4, 0);
  const arm = grp(M, 0, 0.36, 0.4); rod(arm, '#fff1c4', [0, 0, 0], [0, 1.25, 0], 0.045); bx(arm, '#ffe14a', 0.26, 0.2, 0.1, 0, 0.86, 0); ball(arm, '#fff1c4', 0.08, 0, 0, 0);
  return { G, tick(u) {
    arm.rotation.z = 0.62 * cos(PI * u / BEAT);
    const half = u < 0.5 ? 0 : 1, v = u - half * 0.5, dir = half ? -1 : 1, turn = S(TURN[0], TURN[1], v);
    bugs.forEach((q, i) => {
      const late = i === LATE && !half, { along, push } = darts(v, late);
      const x = HOME[i][0] + dir * D * (along - 1.5), z = HOME[i][1];
      // it has not noticed the others leave: looks out at us, then jumps to it
      const dozing = late ? env(v, 0.06, 0.1, 0.165, 0.18) : 0, jolt = late ? env(v, 0.165, 0.18, 0.225, 0.24) : 0;
      const hop = 0.3 * (START.reduce((h, t, k) => { const a = late && k === 1 ? 0.2 : t; return h + bump(v, a, a + DUR); }, 0) + bump(v, TURN[0], TURN[1]));
      q.g.position.set(x, hop, z);
      const right = -0.75, left = -PI + 0.2; // heading back, each looks past the one in front
      q.g.rotation.y = half ? L(left, right - 0, turn) : L(right, left, turn);
      q.g.scale.setScalar(0.864);
      const bob = 0;
      q.b.position.y = bob - 0.05 * dozing; q.b.scale.set(1 + 0.2 * push, 1 - 0.13 * push, 1); q.b.rotation.z = -0.1 * push;
      q.head.rotation.y = -0.65 * dozing * (half ? -1 : 1); q.head.rotation.z = -0.12 * dozing;
      q.eyes.forEach((e) => { e.scale.setScalar(1 + 0.4 * jolt); e.scale.y *= blink(u, 7, 0.11, 0.37, 0.87) * (late ? 1 - 0.5 * dozing : 1); });
      q.legs.forEach((l) => {
        const sweep = push * (l.front ? 0.12 : 0.3);
        const hip = [l.x, 0.38 + bob, l.s * 0.12], foot = [(l.front ? 0.46 : -0.56) - sweep, 0.03, l.s * (l.front ? 0.36 : 0.4)];
        const knee = [(hip[0] + foot[0]) / 2 - sweep * 0.4, 0.5 + bob * 0.5, l.s * 0.34];
        place(l.a, hip, knee); place(l.bb, knee, foot); l.pad.position.set(...foot); });
    });
  } };
}
sketch('tick-striders-rtl--rev', striders, 2.0, 0.56, 0, 7);


// ---- a clean signal on a scope trace: one square pulse, then flat, and out of the flat part a spike with an eye that should not be there
function glitch() {
  const { G, R } = stage(0), LINE = '#5fe0ff', PINK = '#ff5de0', T = 0.065;
  const run = (c, P, r) => P.slice(1).forEach((q, i) => { rod(R, c, [...P[i], 0], [...q, 0], r); ball(R, c, r, ...q, 0); });
  const Y = 0.16, A = -0.02, Z = 1.02;
  run(LINE, [[-1.62, Y], [-1.3, Y], [-1.3, 0.86], [-0.68, 0.86], [-0.68, Y], [A, Y]], T); run(LINE, [[Z, Y], [1.62, Y]], T); ball(R, LINE, T, -1.62, Y, 0); ball(R, LINE, T, Z, Y, 0);
  // the trace runs on underneath; the bolt is folded flat in it until it kinks up
  run(LINE, [[A, Y], [Z, Y]], T);
  const PTS = [[0, 0], [0.34, 0.42], [-0.2, 0.68], [0.26, 1.14], [-0.04, 1.46]], X0 = 0.5, bolt_ = grp(R, X0, Y, 0);
  PTS.slice(1).forEach((q, i) => { const a = PTS[i]; rod(bolt_, PINK, [a[0], a[1], 0], [q[0], q[1], 0], 0.13); ball(bolt_, PINK, 0.132, q[0], q[1], 0); }); ball(bolt_, PINK, 0.13, 0, 0, 0);
  const foot = [-1, 1].map((d) => rod(R, PINK, [X0, Y, 0], [X0 + d * 0.42, Y, 0], 0.125, 0.066));
  const head = grp(bolt_, -0.04, 1.6, 0); ball(head, PINK, 0.34, 0, 0, 0); const e = eye(head, 0, 0.02, 0.24, 0.235);
  const beam = free(ball(R, '#ffffff', 0.12, 0, 0, 0.03));
  // the beam runs along the trace: [u, x, y]
  const PATH = [[0, -1.62, Y], [0.06, -1.3, Y], [0.11, -1.3, 0.86], [0.19, -0.68, 0.86], [0.24, -0.68, Y], [0.36, 0.5, Y], [0.72, 0.5, Y], [0.84, 1.62, Y], [1, 1.62, Y]];
  return { G, tick(u) {
    let i = 0; while (i < PATH.length - 2 && u > PATH[i + 1][0]) i++; const a = PATH[i], b = PATH[i + 1], k = min(1, max(0, (u - a[0]) / (b[0] - a[0])));
    beam.position.set(L(a[1], b[1], k), L(a[2], b[2], k), 0.03); size(beam, (S(0, 0.02, u) - S(0.36, 0.37, u) + S(0.71, 0.72, u)) * (1 - S(0.84, 0.88, u)));
    const h = kf(u, [[0.36, 0], [0.4, 1.12], [0.43, 0.95], [0.46, 1], [0.66, 1], [0.685, 1.07], [0.72, 0]]) + (u > 0.72 ? 0.06 * sin((u - 0.72) * 150) * (1 - S(0.72, 0.84, u)) : 0);
    const wild = env(u, 0.44, 0.47, 0.64, 0.67), hh = max(0, h);
    bolt_.scale.set(max(0.001, min(1, hh * 1.8)), max(0.001, hh), max(0.001, min(1, hh * 1.8))); bolt_.visible = hh > 0.02; bolt_.rotation.z = 0.16 * wild * sin((u - 0.44) * TAU * 7);
    foot.forEach((f) => { f.visible = hh > 0.02; f.scale.x = f.scale.z = 0.5 + 0.5 * min(1, hh * 2); });
    head.scale.setScalar(1 + 0.16 * bump(u, 0.37, 0.46));
    e.look(kf(u, [[0.42, 0], [0.45, -1.1], [0.49, -1.1], [0.52, 1.1], [0.57, 1.1], [0.6, -0.8], [0.64, 0]]), 0);
  } };
}
sketch('glitch-spike-rtl--rev', glitch, 1.42, 1.08, 1, 5);

// ---- the unknown value: 0, 1, 0 until it touches the first card, then X, X, X
function blot() {
  const { G, R } = stage(), DARK = '#5a2a86', DARK2 = '#7a3aa8', PINK = '#ff8cec', CREAM = '#fff1c4';
  const B = grp(R), body = grp(B); B.scale.setScalar(1.2);
  ball(body, DARK2, 0.47, 0, 0.44, 0, 1.08, 0.98, 0.85); ball(body, DARK2, 0.5, 0, 0.31, 0.02, 1.17, 0.66, 0.92);
  cross(grp(body, 0, 0.3, 0.52), PINK, 0.46); const eyes = [-1, 1].map((k) => eye(body, k * 0.17, 0.68, 0.33, 0.135, [0.35, -0.1, 1]));
  // three tiles that each know their answer (0 or 1) until the blot touches the first: then the not-knowing goes down the row
  const W = 0.5, X = [0.27, 0.97, 1.67], AT = [0.3, 0.43, 0.56], BACK = [0.9, 0.86, 0.82];
  const tiles = X.map((x, i) => { const foot = grp(R, x + W / 2, 0, 0), turn = grp(foot, -W / 2, 0.33, 0);
    bx(turn, CREAM, W, 0.64, 0.08, 0, 0, 0.04); bx(turn, DARK2, W, 0.64, 0.08, 0, 0, -0.04);
    const n = (i === 1 ? one : zero)(turn, '#2b2350', 0.5, 0.06); n.position.set(0, 0, 0.12);
    const back = grp(turn, 0, 0, -0.12); back.rotation.y = PI; cross(back, PINK, 0.5);
    return { foot, turn }; });
  return { G, tick(u) {
    const go = S(0.1, AT[0], u) * (1 - S(0.7, 0.82, u)), x = L(-1.19, -0.81, go);
    const crawl = (env(u, 0.1, 0.13, 0.25, 0.3) + env(u, 0.7, 0.73, 0.79, 0.82)) * sin(u * TAU * 14);
    const glad = bump(u, 0.62, 0.69);
    B.position.set(x, 0.16 * glad, 0);
    body.scale.set(1 + 0.12 * crawl, 1 - 0.1 * crawl + 0.025 * sin(u * TAU * 12) + 0.08 * glad, 1);
    eyes.forEach((e) => { e.scale.y = blink(u, 7, 0.05, 0.5, 0.76); e.look(kf(u, [[0.1, 0], [0.2, 1], [0.7, 1], [0.76, -0.8], [0.84, -0.8], [0.92, 0.6], [1, 0]]), -0.3 * env(u, 0.1, 0.2, 0.6, 0.7)); });
    tiles.forEach((t, i) => { const a = AT[i], flip = S(a, a + 0.07, u) - S(BACK[i], BACK[i] + 0.07, u);
      t.turn.rotation.y = PI * flip;
      // it rocks over and taps the next one
      t.foot.rotation.z = -0.42 * bump(u, a + 0.055, a + 0.135) * (i < 2 ? 1 : 0.5);
      t.foot.position.y = 0.3 * bump(u, a - 0.005, a + 0.075) + 0.18 * bump(u, BACK[i] - 0.005, BACK[i] + 0.075); });
  } };
}
sketch('unknown-stain-rtl--rev', blot, 1.74, 0.6, 0, 7);

// ---- teeters on the post between a 0 and a 1, and in the end comes down on one of them
function cat() {
  const { G, R } = stage(0), CREAM = '#f0ddb8', PLUM = '#7a3a72', WOOD = '#8c93b8', TOP = 0.86;
  const F = grp(R); F.rotation.y = 0.45;
  bx(R, WOOD, 0.16, TOP, 0.12, 0, TOP / 2, 0.02); bx(R, '#c9cfe6', 0.22, 0.08, 0.18, 0, TOP - 0.04, 0.02);
  for (const y of [0.25, 0.58]) bx(F, '#8c93b8', 0.08, 0.09, 1.1, 0, y, -0.55);
  for (const z of [-0.55, -1.1]) bx(F, '#8c93b8', 0.12, TOP - 0.1, 0.1, 0, (TOP - 0.1) / 2, z);
  const nums = [-1, 1].map((d) => { const n = (d < 0 ? zero : one)(R, '#6f79a8', 0.62, 0.14); n.position.set(d * 1.34, 0.31, 0.45); return { d, n, col: own(n.o) }; });
  const cat = free(grp(R)), body = grp(cat);
  ball(body, CREAM, 0.34, 0, 0.42, 0, 1, 1.08, 0.9);
  ball(body, PALE, 0.2, 0, 0.36, 0.2, 1, 1.15, 0.7);
  const paws = [-1, 1].map((s) => { const leg = link(body, CREAM, 0.09), paw = ball(body, PALE, 0.11, 0, 0, 0, 1, 0.7, 1.2); return { s, leg, paw }; });
  const head = grp(body, 0, 0.96, 0.08); ball(head, CREAM, 0.34, 0, 0, 0, 1.08, 0.9, 1);
  for (const s of [-1, 1]) { const ear = add(head, new THREE.ConeGeometry(0.14, 0.3, 4), PLUM, s * 0.22, 0.31, 0); ear.rotation.z = -s * 0.35; }
  const eyes = [-1, 1].map((s) => { const g = grp(head, s * 0.14, 0.04, 0.29); ball(g, '#5ee06a', 0.1, 0, 0, 0, 1, 1, 0.7); ball(g, INK, 0.05, 0, 0, 0.07, 0.7, 1.5, 0.7); return g; });
  ball(head, PALE, 0.1, 0, -0.11, 0.29, 1.3, 0.8, 0.8); ball(head, '#ef7f9a', 0.045, 0, -0.07, 0.38);
  for (const s of [-1, 1]) for (const d of [-0.05, 0.04]) rod(head, PALE, [s * 0.12, -0.1, 0.32], [s * 0.52, -0.1 + d * 1.6, 0.27], 0.01);
  const tail = [...Array(13)].map((_, i) => ball(body, i > 10 || i % 3 === 2 ? PLUM : CREAM, 0.1, 0, 0, 0));
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = frac(u * 2), d = half ? -1 : 1;
    // teeters both ways, worse and worse; then over it goes, left one time and right the next
    const END = 0.6, wob = -d * sin(v / END * TAU * 3.25) * (0.1 + 0.5 * min(1, v / END)) * S(0, 0.08, v) * (1 - S(END, END + 0.06, v));
    const off = S(0.6, 0.71, v), back = S(0.86, 0.97, v);
    const x = d * 0.6 * (S(0.6, 0.69, v) - S(0.87, 0.97, v));
    const y = L(TOP, 0, S(0.63, 0.71, v)) + L(0, TOP, back) + 0.42 * bump(v, 0.85, 0.97) + 0.12 * bump(v, 0.6, 0.67);
    const squash = bump(v, 0.7, 0.77) + 0.6 * bump(v, 0.955, 0.998) + 0.5 * bump(v, 0.83, 0.87);
    cat.position.set(x, y, 0.04);
    cat.rotation.z = -wob - d * 0.35 * bump(v, 0.61, 0.71) + 0.25 * d * bump(v, 0.86, 0.96);
    nums.forEach((q) => { const on = q.d === d ? env(v, 0.69, 0.72, 0.85, 0.92) : 0; q.col.copy(C('#6f79a8')).lerp(C('#fff27a'), on); q.n.scale.setScalar(1 + 0.14 * on + 0.16 * (q.d === d ? bump(v, 0.69, 0.76) : 0)); q.n.position.y = 0.31 * q.n.scale.y; });
    body.scale.set(1 + 0.14 * squash, 1 - 0.18 * squash + 0.012 * sin(u * TAU * 14), 1);
    const flail = env(v, 0.08, 0.3, 0.68, 0.72);
    paws.forEach((p) => { const px = p.s * (0.12 + 0.4 * flail), py = 0.07 + flail * (0.4 + 0.9 * p.s * wob), pz = 0.24;
      p.paw.position.set(px, py, pz); place(p.leg, [p.s * 0.16, 0.4, 0.16], [px, py, pz]); });
    head.rotation.set(0, 0, wob * 0.55 + 0.02 * sin(u * TAU * 4));
    const shut = 1 - blink(u, 7, 0.02, 0.39, 0.89);
    eyes.forEach((o) => { o.scale.y = max(0.12, 1 - 0.88 * shut); o.scale.x = 1 + 0.2 * flail; });
    tail.forEach((t, i) => { const k = i / 12, sw = L(-wob * 1.3, 0.12 * sin(u * TAU * 6 - k * 3), off * (1 - back)); t.position.set(-(0.2 + 0.3 * sin(k * 2.2)) + sw * k, 0.22 + 0.9 * k * k, -0.2 - 0.06 * sin(k * 3)); });
  } };
}
sketch('cat-rtl--rev', cat, 1.56, 1.24, 1, 7);

// ---- lamp on, head down; lamp off, head up
const ostrich = (() => {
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
function ostrich() {
  const G = new THREE.Group(), F = '#8a5a3c', F2 = '#f6ecd8', SKINP = '#f0a8a0', BEAK = '#f29a2e';
  rod(G, '#8890b0', [-1.05, 0, 0], [-1.05, 1.5, 0], 0.06); ball(G, '#8890b0', 0.12, -1.05, 0.03, 0, 1.5, 0.4, 1.5);
  const bulb = ball(G, '#fff27a', 0.27, -1.05, 1.65, 0), lamp = own([bulb], '#fff27a'), rays = Array.from({ length: 8 }, (_, k) => { const g = grp(G, -1.05, 1.65, 0); g.rotation.z = (k * TAU) / 8 + PI / 8; rod(g, '#fff27a', [0.38, 0, 0], [0.56, 0, 0], 0.035); return loose(g); });
  const B = grp(G, 0, 0.92, 0); ball(B, F, 0.36, 0, 0, 0, 1.25, 0.92, 0.95);
  const wings = [-1, 1].map((s) => { const w = grp(B, 0.1, 0.06, s * 0.3); for (const [x, y, r] of [[-0.14, 0, 0.17], [-0.3, -0.02, 0.13], [-0.41, -0.05, 0.09]]) ball(w, F2, r, x, y, s * 0.03, 1.2, 0.75, 0.55); return w; });
  const tail = grp(B, -0.4, 0.08, 0); for (const [y, z] of [[0.08, 0], [0.02, 0.12], [0.02, -0.12], [0.18, 0.05]]) ball(tail, F2, 0.13, -0.08, y, z, 1.3, 0.8, 0.8);
  const legs = [-1, 1].map((s) => { const hip = [0.0, 0.7, s * 0.14], foot = [0.06, 0.05, s * 0.18]; const a = add(G, new THREE.CylinderGeometry(0.05, 0.06, 1, 8), SKINP), b = add(G, new THREE.CylinderGeometry(0.04, 0.05, 1, 8), SKINP), k = ball(G, SKINP, 0.065, 0, 0, 0); ball(G, SKINP, 0.07, foot[0] + 0.06, 0.04, foot[2], 2, 0.6, 1.1); return { hip, foot, a, b, k }; });
  const span = (o, p, q) => { const A = new THREE.Vector3(...p), D = new THREE.Vector3(...q).sub(A), len = D.length(); o.position.copy(A).addScaledVector(D, 0.5); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); };
  const neck = Array.from({ length: 16 }, (_, i) => ball(G, SKINP, 0.09 - 0.02 * sin((PI * i) / 15), 0, 0, 0));
  const H = grp(G); ball(H, SKINP, 0.17, 0, 0, 0, 1.1, 0.95, 0.95); const up = rod(H, BEAK, [0.13, -0.02, 0], [0.4, -0.06, 0], 0.075, 0.02); const jaw = grp(H, 0.13, -0.07, 0); rod(jaw, BEAK, [0, 0, 0], [0.23, -0.03, 0], 0.05, 0.015);
  const eyes = [-1, 1].map((s) => eye(H, 0.07, 0.08, s * 0.13, 0.085, [0.6, 0, s])); const hair = [0, 1, 2].map((k) => { const g = grp(H, -0.05 - 0.04 * k, 0.13, 0); rod(g, F, [0, 0, 0], [-0.04 - 0.02 * k, 0.14, (k - 1) * 0.05], 0.022, 0.006); return g; });
  bulb.userData.detached = true;
  const ON = [[0.1, 0.27], [0.41, 0.52], [0.66, 0.86]];
  return { G, tick(u) {
    // the instant the lamp lights the head snaps down; the instant it goes dark the head snaps up
    let on = 0, low = 0, jerk = 0;
    ON.forEach(([a, b]) => { on += S(a, a + 0.016, u) - S(b, b + 0.016, u); low += key(u, [[a + 0.012, 0], [a + 0.05, 1.05], [a + 0.075, 1], [b + 0.012, 1], [b + 0.055, -0.1], [b + 0.085, 0]]); jerk += hump(a, a + 0.1, u) + hump(b, b + 0.1, u); });
    mix(lamp, '#59608c', '#fff27a', on); bulb.scale.setScalar(1 + 0.12 * on); rays.forEach((r) => size(r, on));
    B.position.y = 0.92 - 0.2 * low + 0.015 * sin(u * TAU * 4); B.rotation.z = -0.32 * low;
    legs.forEach((l, i) => { const hip = [l.hip[0], B.position.y - 0.2, l.hip[2]], knee = [-0.04 - 0.2 * low, (hip[1] + l.foot[1]) * 0.5, (hip[2] + l.foot[2]) / 2]; span(l.a, hip, knee); span(l.b, knee, l.foot); l.k.position.set(...knee); });
    const sway = sin(u * TAU * 3) * (1 - clamp(low)) * 0.5;
    const c = cos(B.rotation.z), sn = sin(B.rotation.z), base = [0.32 * c - 0.1 * sn, B.position.y + 0.32 * sn + 0.1 * c, 0];
    const head = [lerp(0.66 + 0.06 * sway, 1.0, low), lerp(2.0, 0.36, clamp(low)) - min(0, low) * 0.9, 0.04 * sway];
    const c1 = [lerp(base[0] + 0.45, base[0] + 0.55, low), lerp(base[1] + 0.3, base[1] + 0.12, low)], c2 = [lerp(head[0] - 0.55, head[0] - 0.02, low), lerp(head[1] - 0.35, head[1] + 0.5, low)];
    neck.forEach((b, i) => { const t = i / 16, a = 1 - t; b.position.set(a * a * a * base[0] + 3 * a * a * t * c1[0] + 3 * a * t * t * c2[0] + t * t * t * head[0], a * a * a * base[1] + 3 * a * a * t * c1[1] + 3 * a * t * t * c2[1] + t * t * t * head[1], head[2] * t); });
    H.position.set(...head); H.rotation.z = -0.8 * clamp(low) + 0.12 * sway;
    H.rotation.y = -0.45 - 0.3 * sway * 0.5;
    jaw.rotation.z = 0;
    eyes.forEach((e) => { e.g.scale.setScalar(1 + 0.25 * jerk); e.shut(blink(u, 0.04, 0.6, 0.95)); });
    hair.forEach((g, i) => { g.rotation.z = 0.25 * sin(u * TAU * 6 + i) - 0.25 * clamp(low); });
    wings.forEach((w, i) => { const s = i ? 1 : -1; w.rotation.x = -s * 0.35 * jerk; }); tail.rotation.z = 0.12 * sin(u * TAU * 5) - 0.5 * low;
  } };
}

return ostrich; })();
sketch('ostrich-cmos--rev', ostrich, 1.4, 1.08, 0, 6);


// ---- asleep but for one blink on every beat, and its belly is lit or dark as the lamp was at that blink
function owl() {
  const { G, R } = stage(0.42), COAT = '#8b6fc4', COAT2 = '#6d53a3', STONE = '#5b6a9c', HUE = [1, 0, 0, 1, 0, 1, 1, 0].map((b) => C(b ? '#ffe14a' : '#3d4468'));
  rod(R, STONE, [-0.5, 0, 0], [-0.5, 0.42, 0], 0.42, 0.36); rod(R, '#7d8cc0', [-0.5, 0.42, 0], [-0.5, 0.5, 0], 0.44, 0.44);
  const B = grp(R, -0.5, 0.5, 0), body = grp(B);
  ball(body, COAT, 0.52, 0, 0.55, 0, 1, 1.12, 0.92);
  const belly = ball(body, '#ffffff', 0.4, 0, 0.47, 0.22, 0.98, 1.05, 0.82), hue = (belly.material = new THREE.MeshBasicMaterial({ color: '#fff' })).color;
  for (const s of [-1, 1]) { const w = ball(body, COAT2, 0.36, s * 0.45, 0.56, -0.04, 0.42, 1.15, 0.85); w.rotation.z = s * 0.12; ball(body, '#ffb23e', 0.1, s * 0.17, 0.04, 0.36, 0.9, 0.6, 1.4); }
  const head = grp(body, 0, 1.17, 0.04); ball(head, COAT, 0.5, 0, 0, 0, 1.08, 0.86, 0.92);
  for (const s of [-1, 1]) { const t = add(head, new THREE.ConeGeometry(0.14, 0.32, 8), COAT, s * 0.34, 0.4, 0); t.rotation.z = -s * 0.4; }
  const beak = add(head, new THREE.ConeGeometry(0.08, 0.2, 8), '#ffb23e', 0, -0.1, 0.49); beak.rotation.x = PI - 0.25;
  const eyes = [-1, 1].map((s) => { const g = grp(head, s * 0.22, 0.05, 0.36); ball(g, '#f4ecff', 0.21, 0, 0, 0, 1, 1, 0.55); const o = eye(g, 0, 0, 0.07, 0.17, [0.45, 0.02, 1]); const lid = grp(g); ball(lid, COAT2, 0.2, 0, 0, 0.09, 1, 1, 0.62); tube(lid, INK, [[-0.13, 0.0, 0.18], [0, -0.06, 0.215], [0.13, 0.0, 0.18]], 0.022); return { o, lid }; });
  // the lamp it watches
  const X = 1.0; rod(R, STONE, [X, 0, 0], [X, 0.09, 0], 0.26, 0.2); rod(R, STONE, [X, 0.05, 0], [X, 1.0, 0], 0.06); rod(R, '#7d8cc0', [X, 0.94, 0], [X, 1.08, 0], 0.16, 0.2);
  const lamp = ball(R, '#ffffff', 0.34, X, 1.34, 0), glow = own(lamp); lamp.material = new THREE.MeshBasicMaterial({ color: '#fff' }); const lc = lamp.material.color; ball(R, '#ffffff', 0.07, X - 0.06, 1.48, 0.27);
  return { G, tick(u) {
    const q = u * 8 + 0.5, i = floor(q), f = q - i, k = S(0, 0.3, f); // the lamp may change between two blinks
    lc.copy(HUE[(i + 7) % 8]).lerp(HUE[i % 8], k); lamp.scale.setScalar(1 + 0.08 * bump(f, 0, 0.3));
    const w = frac(u * 4 + 0.12) - 0.12, open = env(w, -0.05, 0.02, 0.22, 0.32), n = floor(u * 4 + 0.12); // one blink per quarter
    hue.copy(HUE[((n + 3) % 4) * 2]).lerp(HUE[(n % 4) * 2], S(-0.03, 0.03, w));
    belly.scale.set(0.98 * (1 + 0.08 * bump(w, -0.04, 0.12)), 1.05 * (1 + 0.08 * bump(w, -0.04, 0.12)), 0.82);
    eyes.forEach((e) => { e.o.visible = open > 0.03; e.lid.visible = open < 0.97; e.lid.scale.y = max(0.05, 1 - open); e.lid.position.y = 0.17 * open; });
    const br = sin(u * TAU * 4 - 1.2) * (1 - open); body.scale.set(1 - 0.01 * br, 1 + 0.02 * br + 0.05 * open, 1);
    head.position.y = 1.17 - 0.05 * (1 - open); head.rotation.x = 0.1 * (1 - open);
  } };
}
sketch('blinking-owl-rtl', owl, 1.3, 1.02, 0, 7);

// ---- the gap in the row, marked by a ring and nothing else
function shufflers() {
  const { G, R } = stage(0.2), N = 7, SP = 0.46, TEAL = '#2fc7b4', TEAL2 = '#7ff0dc';
  const X = (s) => (s - (N - 1) / 2) * SP;
  const bugs = [...Array(N - 1)].map(() => { const g = grp(R), b = grp(g);
    ball(b, TEAL, 0.21, -0.02, 0.27, 0, 1, 1, 1); ball(b, TEAL2, 0.08, -0.06, 0.45, 0.06, 1.3, 0.6, 1);
    const eyes = [-1, 1].map((s) => eye(b, 0.14, 0.34, s * 0.1, 0.085, [1, 0, s * 0.5]));
    for (const s of [-1, 1]) { rod(b, TEAL2, [0.04, 0.44, s * 0.07], [0.12, 0.66, s * 0.14], 0.016); ball(b, TEAL2, 0.04, 0.12, 0.66, s * 0.14); }
    const feet = [-1, 1].map((s) => ball(g, '#1c7a70', 0.08, 0, 0.05, s * 0.13, 1.4, 0.65, 1));
    return { g, b, eyes, feet }; });
  const MOVE = 0.066, TURN = (1 - 12 * MOVE) / 2;
  const hole = grp(R, 0, 0.28, 0); hole.rotation.y = 0.35; hole.userData.detached = true;
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, q = bx(hole, '#ffd23e', 0.11, 0.07, 0.05, cos(a) * 0.23, sin(a) * 0.23, 0); q.rotation.z = a + PI / 2; }
  return { G, tick(u) {
    // out: six hops rightward, then everyone turns round; back: six hops leftward, then turn again
    const half = u < 0.5 ? 0 : 1, v = u - half * 0.5, turn = S(6 * MOVE, 6 * MOVE + TURN, v);
    let gap = half ? 0 : N - 1;
    for (let n = 0; n < N - 1; n++) gap += (half ? 1 : -1) * S(n * MOVE, (n + 1) * MOVE, v);
    hole.position.x = X(gap);
    hole.rotation.z = -u * TAU * 2;
    bugs.forEach((q, i) => {
      // out: bug i starts in slot i and ends in slot i+1; the rightmost (5) goes first. back: the leftmost goes first.
      const n = half ? i : N - 2 - i, k = min(1, max(0, (v - n * MOVE) / MOVE)), e = S(0, 1, k);
      const from = half ? i + 1 : i, to = half ? i : i + 1, arc = sin(PI * S(0.08, 0.92, k));
      q.g.position.set(L(X(from), X(to), e), 0.56 * arc, 0);
      const face = half ? L(PI, TAU, turn) : L(0, PI, turn);
      q.g.rotation.y = face; q.g.position.y += 0.14 * bump(turn, 0, 1);
      const squash = bump(k, 0.86, 1) + bump(k, 0, 0.14);
      q.b.scale.set(1 + 0.15 * squash, 1 - 0.2 * squash + 0.1 * arc + 0.035 * sin(u * TAU * 14 + i * 1.3), 1);
      q.eyes.forEach((o) => { o.scale.y = blink(u, 9, 0.1 + i * 0.13); });
    });
  } };
}
sketch('hole-queue-cmos--rev', shufflers, 1.38, 0.55, 0, 7);

// ---- bird low: the beads stream under the ledge; bird gone: they wait in line and the gap is empty
function hummer() {
  const { G, R } = stage(0.3), VIOLET = '#9a6ae8', VIOLET2 = '#c4a0ff';
  bx(R, '#3c3158', 3.7, 0.1, 0.8, 0, -0.05, 0);
  for (const x of [-0.56, 0.56]) bx(R, '#6a5a8a', 0.16, 0.5, 0.16, x, 0.25, -0.3);
  bx(R, '#9a8aba', 1.4, 0.16, 0.8, 0, 0.56, 0);
  // the beads: a queue of three waits at the ledge. While the bird is low K of them run through, and nobody follows once it has gone
  const K = 11, GAP = 0.33, HEAD = -0.88, ON = 0.24, OFF = 0.7, V = K * GAP / (OFF - ON);
  const lights = [...Array(K + 3)].map(() => free(ball(R, '#ffe45a', 0.135, 0, 0, 0)));
  const bird = free(grp(R)), b = grp(bird); bird.scale.setScalar(1.2);
  ball(b, VIOLET, 0.27, 0, 0, 0, 1.25, 0.95, 0.85); ball(b, PALE, 0.18, 0.08, -0.08, 0.07, 1.2, 0.8, 0.9);
  const head = grp(b, 0.3, 0.18, 0); ball(head, VIOLET, 0.2, 0, 0, 0); ball(head, '#43f0c0', 0.11, 0.08, -0.1, 0.05, 1.1, 0.8, 1.2);
  const eyes = [-1, 1].map((s) => eye(head, 0.09, 0.05, s * 0.14, 0.075, [0.6, 0, s]));
  rod(head, '#2a2440', [0.16, 0, 0], [0.62, -0.07, 0], 0.035, 0.01);
  for (const s of [-1, 1]) rod(b, VIOLET2, [-0.26, 0, 0], [-0.58, -0.07, s * 0.13], 0.07, 0.015);
  const wings = [-1, 1].map((s) => { const w = grp(b, -0.02, 0.13, s * 0.17); ball(w, VIOLET2, 0.24, -0.08, 0, s * 0.26, 0.65, 0.1, 1.35); return { w, s }; });
  const waves = [0, 1, 2].map(() => { const g = free(grp(R)), t = torus(g, '#7ff0ff', 0.3, 0.035); t.geometry.dispose(); t.geometry = new THREE.TorusGeometry(0.3, 0.04, 8, 24, PI * 0.6); t.rotation.z = -PI / 2 - PI * 0.3; return g; });
  return { G, tick(u) {
    const x = kf(u, [[0, -0.95], [0.06, -0.95], [0.22, 0], [0.7, 0], [0.86, -0.95], [1, -0.95]]);
    const near = env(u, 0.08, 0.23, 0.7, 0.8);
    const y = L(1.84, 1.4, near) + 0.055 * sin(u * TAU * 9);
    const send = env(u, 0.21, 0.25, 0.69, 0.71);
    waves.forEach((w, i) => { const k = frac(u * 9 + i / 3); const r = 0.55 + 0.85 * k; w.position.set(x + 0.04, y - 0.3 - 0.24 * k + 0.3 * r, 0.2); size(w, send * r * (1 - S(0.85, 1, k))); });
    bird.position.set(x, y, 0);
    const face = kf(u, [[0, 0], [0.7, 0], [0.75, PI], [0.88, PI], [0.95, TAU], [1, TAU]]);
    b.rotation.y = face; b.rotation.z = 0.12 - 0.25 * bump(u, 0.06, 0.22);
    wings.forEach((q) => { q.w.rotation.x = -q.s * (0.2 + 0.75 * sin(u * TAU * 45)); });
    eyes.forEach((e) => { e.scale.y = blink(u, 9, 0.33, 0.62); });
    const ran = V * (min(OFF, max(ON, u)) - ON), after = 2 * V * max(0, u - OFF);
    lights.forEach((o, i) => { const px = HEAD - GAP * i + ran + (i < K ? after : 0), k = S(-1.82, -1.6, px) * (1 - S(1.5, 1.7, px)); o.position.set(min(1.75, px), 0.135, 0.08); size(o, k); });
  } };
}
sketch('hover-gate-cmos--rev', hummer, 1.68, 1.24, 0, 7);

// ---- fins through a close-fitting arch, each alight only while it is under it
function finfish() {
  const { G, R } = stage(-0.55), STONE = '#7a6a9a', ORANGE = '#e8862a';
  bx(R, '#3c3158', 3.3, 0.1, 1.1, 0, -0.05, 0);
  for (const z of [-0.23, 0.23]) bx(R, STONE, 0.16, 0.94, 0.2, -0.15, 0.47, z); bx(R, '#9a8aba', 0.2, 0.2, 0.7, -0.15, 1.0, 0); // close about the fin on both sides and over the top
  const shape = new THREE.Shape(); shape.moveTo(-0.24, 0); shape.quadraticCurveTo(-0.08, 0.5, -0.14, 0.78); shape.quadraticCurveTo(0.2, 0.55, 0.24, 0); shape.lineTo(-0.24, 0);
  const fins = [-0.72, -0.24, 0.24].map((dx) => { const g = free(grp(R)); const o = add(g, new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }), ORANGE, 0, 0, -0.04); return { g, dx, col: own(o) }; });
  const head = free(grp(R)), hb = grp(head); ball(hb, ORANGE, 0.3, 0, 0.05, 0, 1.1, 1, 0.95);
  const eyes = [-1, 1].map((s) => eye(hb, 0.14, 0.2, s * 0.2, 0.11, [0.8, 0, s * 0.5]));
  const mouth = grp(hb, 0.29, -0.02, 0); ball(mouth, '#4a1630', 0.12, 0, 0, 0, 0.7, 1, 1.1);
  return { G, tick(u) {
    const x = L(-0.7, 0.62, S(0.02, 0.62, u)), up = S(0.02, 0.1, u) * (1 - S(0.9, 0.97, u));
    fins.forEach((f, i) => { const fx = x + f.dx; f.g.position.set(fx, 0, 0); f.g.scale.set(max(0.001, up), max(0.001, up * (1 + 0.05 * sin(u * TAU * 8 - i * 1.6))), 1); f.g.visible = up > 0.02; f.g.rotation.y = 0;
      const lit = (1 - S(0.2, 0.3, Math.abs(fx + 0.15))) * up; f.col.copy(C(ORANGE)).lerp(C('#fff8a0'), lit); });
    const rise = kf(u, [[0.56, 0], [0.64, 1.15], [0.68, 1], [0.86, 1], [0.93, 0]]), yawn = env(u, 0.69, 0.75, 0.8, 0.85);
    head.position.set(x + 0.68, L(-0.05, 0.2, min(1, rise)) + 0.06 * (rise - 1) * S(0.6, 0.7, u), 0); size(head, min(1.15, rise));
    hb.rotation.z = 0.4 * yawn; hb.scale.set(1 - 0.05 * yawn, 1 + 0.12 * yawn, 1);
    mouth.scale.set(1, 0.18 + 1.5 * yawn, 0.7 + 0.5 * yawn);
    eyes.forEach((o) => { o.scale.y = max(0.12, blink(u, 9, 0.66, 0.88) * (1 - 0.85 * yawn)); });
  } };
}
sketch('fin-swimmer-cmos--rev', finfish, 1.45, 0.6, 0, 7);

// ---- the shock goes down through its iron into the ground, and it is none the worse
const ironSnail = (() => {
const frac = (v) => v - floor(v), clamp = (v, a = 0, b = 1) => min(b, max(a, v)), loose = (o) => { o.userData.detached = true; return o; };
function eye(p, r, x, y, z, dir = [0.6, 0, 0.8]) { const g = grp(p, x, y, z), d = new THREE.Vector3(...dir).normalize(); ball(g, '#ffffff', r, 0, 0, 0); ball(g, INK, r * 0.55, d.x * r * 0.62, d.y * r * 0.62, d.z * r * 0.62); ball(g, '#ffffff', r * 0.16, d.x * r * 1.12 - 0.01, d.y * r * 1.12 + r * 0.22, d.z * r * 1.12); return g; }
function ironSnail() {
  const G = new THREE.Group(), N = grp(G);
  const FLESH = '#f0c8a0', SHELL = '#3f4468', STRIPE = '#e8932f';
  const foot = grp(N); ball(foot, FLESH, 0.2, 0.0, 0.17, 0, 3.25, 0.85, 1.45);
  // the shell: a big whorl and a small one, with a spiral stripe on each side
  const home = grp(N), C = [-0.1, 0.62, 0], A = [0.45, 0.42, 0.33];
  ball(home, SHELL, 1, C[0], C[1], C[2], ...A);
  ball(home, SHELL, 0.21, -0.45, 0.72, 0, 1.1, 1, 0.9);
  ball(home, STRIPE, 0.075, -0.66, 0.78, 0);
  [1, -1].forEach((s) => { const pts = []; for (let i = 0; i <= 44; i++) { const t = i / 44, a = -0.5 + t * TAU * 1.85, rr = 0.87 * (1 - 0.82 * t); const px = cos(a) * rr, py = sin(a) * rr; pts.push([C[0] + px * A[0] - 0.02, C[1] + py * A[1], s * (A[2] * Math.sqrt(max(0, 1 - px * px - py * py)) + 0.004)]); } tube(home, STRIPE, pts, 0.026); });
  // head with two eyes on stalks and two short feelers
  const head = grp(N, 0.52, 0.27, 0); ball(head, FLESH, 0.17, 0.06, 0, 0, 1.15, 0.95, 1);
  const stalks = [1, -1].map((s) => ({ s, rod: link(head, FLESH, 0.042, 0.034), eye: eye(head, 0.085, 0, 0, 0, [0.6, 0, 0.8]), feel: link(head, FLESH, 0.028, 0.02) }));
  // iron armour: three staggered rows of small pointed plates wrap the sides and tail like roof tiles
  const scales = [], IRON = '#4a5165', EDGE = '#aab4ca', RUST = '#8c5540';
  const shield = (w, l, depth) => new THREE.ExtrudeGeometry(new THREE.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, -l * 0.52], [w * 0.22, -l * 0.9], [0, -l], [-w * 0.22, -l * 0.9], [-w / 2, -l * 0.52]].map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: false });
  const rim = shield(0.215, 0.23, 0.012), plate = shield(0.165, 0.185, 0.012);
  // points at equal steps round the foot's outline, leaving the front open for the head
  const ring = (() => { const pts = [], n = 400, T0 = 0.55, T1 = TAU - 0.55; let len = 0, px, pz; for (let i = 0; i <= n; i++) { const t = L(T0, T1, i / n), x = 0.65 * cos(t), z = 0.29 * sin(t); if (i) len += Math.hypot(x - px, z - pz); px = x; pz = z; pts.push([len, x, z]); } return { len, at: (d) => { const q = pts.find((e) => e[0] >= d) ?? pts[n]; const nx = q[1] / (0.65 * 0.65), nz = q[2] / (0.29 * 0.29), k = Math.hypot(nx, nz); return [q[1], q[2], nx / k, nz / k]; } }; })();
  const STEP = ring.len / 11;
  // the iron hem the plates hang from: from the foot's back out to each row of roots
  { const N0 = 48, pos = [], idx = [], rows = [[0.5, 0.34, 0], [1, 0.31, 0.04], [1, 0.22, 0.006]];
    for (let i = 0; i <= N0; i++) { const [x, z, nx, nz] = ring.at(ring.len * i / N0); rows.forEach(([k, y, o]) => pos.push(x * k + nx * o, y, z * k + nz * o)); }
    for (let i = 0; i < N0; i++) for (let j = 0; j < 2; j++) { const q = i * 3 + j; idx.push(q, q + 3, q + 1, q + 1, q + 3, q + 4); }
    const hem = new THREE.BufferGeometry(); hem.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hem.setIndex(idx); hem.computeVertexNormals(); add(N, hem, IRON); }
  [[0.22, 0.012, 0], [0.31, 0.046, 0.5]].forEach(([y, out, shift], row) => {
    for (let i = 0; i < 12 - (shift ? 1 : 0); i++) {
      const [x, z, nx, nz] = ring.at((i + shift) * STEP), r = out + (i % 2) * 0.007;
      const g = grp(N, x + nx * r, y, z + nz * r); g.rotation.y = Math.atan2(nx, nz);
      const tilt = grp(g); add(tilt, rim, EDGE); add(tilt, plate, (i * 5 + row * 3) % 11 === 4 ? RUST : IRON, 0, -0.008, 0.008);
      scales.push({ row, g: tilt, i: (i + shift), side: nz });
    }
  });
  // the spark, and the ground sign it leaves by
  const ZAP = '#ffe14a', zap = bolt(face(G, -0.1, 0, 0.1), ZAP, 0.62), gnd = face(G, -0.02, -0.02, 0.3);
  const bars = [[0.62, -0.1], [0.38, -0.2], [0.16, -0.3]].map(([w, y]) => bx(gnd, ZAP, w, 0.05, 0.05, 0, y, 0));
  const tone = (o) => { o.material = o.material.clone(); return { c: o.material.color, b: o.material.color.clone() }; }, GOLD = new THREE.Color('#fff08a');
  const shellTone = tone(home.children[0]), plateTone = scales.map((c) => ({ row: c.row, t: c.g.children.map(tone) }));
  // how far it has crept: it stops while it hides
  const speed = (u) => 1 - env(u, 0.27, 0.33, 0.66, 0.76), M = 600, run = [0];
  for (let i = 0; i < M; i++) run.push(run[i] + speed((i + 0.5) / M));
  const P = 0.34, DIST = 4 * P, travelled = (u) => { const k = min(M - 1, floor(u * M)); return L(run[k], run[k + 1], u * M - k) / run[M] * DIST; };
  const HIT = 0.44;
  return { G, tick(u) {
    const s = travelled(u), go = speed(u), hide = env(u, 0.33, 0.41, 0.56, 0.68), peek = env(u, 0.56, 0.6, 0.63, 0.66);
    const squash = bump(u, HIT, HIT + 0.075), ring = u > HIT && u < 0.62 ? sin((u - HIT) * 160) * (1 - S(HIT, 0.56, u)) : 0;
    const step = sin((s / P) * TAU);
    N.position.set(0.06 + 0.02 * ring, 0, 0);
    foot.scale.set(1 + 0.025 * step * go - 0.04 * hide, 1 - 0.04 * step * go - 0.08 * squash, 1);
    home.position.set(0.012 * step * go, -0.11 * hide - 0.09 * squash + 0.012 * sin((s / P) * TAU - 1) * go, 0);
    home.rotation.z = 0.035 * ring + 0.02 * sin((s / P) * TAU - 1.6) * go;
    // head draws back under the shell, then one careful look
    const tuck = clamp(hide - 0.3 * peek);
    head.position.set(0.55 - 0.3 * tuck, 0.29 - 0.04 * tuck, 0);
    head.scale.setScalar(1 - 0.22 * tuck);
    const look = env(u, 0.27, 0.31, 0.34, 0.38);
    stalks.forEach((g) => {
      const up = 1 - hide + 0.75 * peek * (g.s > 0 ? 1 : 0.4), sway = sin(u * TAU * 3 + g.s);
      const e = [0.09 + 0.1 * up - 0.1 * look + 0.02 * sway, 0.07 + 0.34 * up + 0.04 * look, g.s * (0.1 + 0.05 * up)];
      place(g.rod, [0.08, 0.08, g.s * 0.08], e); g.eye.position.set(...e); loose(g.eye); show(g.eye, 1 - S(0.5, 0.95, hide - peek * (g.s > 0 ? 1 : 0.6)));
      place(g.feel, [0.2, -0.02, g.s * 0.07], [0.22 + 0.13 * up, -0.04 - 0.02 * up + 0.02 * sway, g.s * (0.09 + 0.07 * up)]);
    });
    // scales: a slow ripple as it creeps; all flare out together when the stone lands
    const flare = 0.5 * env(u, 0.35, 0.41, 0.54, 0.66);
    scales.forEach((c) => { const w = sin((s / P) * TAU + c.i * 0.7) * go; c.g.rotation.set(-(0.14 + 0.035 * w + 0.42 * flare + 0.1 * ring * flare), 0, -0.3 * c.side - 0.05 * w * c.side); });
    // the spark strikes the shell, runs down through the plates row by row and is gone into the ground
    const fall = clamp((u - 0.33) / (HIT - 0.33)); zap.parent.position.y = L(1.36, 1.2, fall * fall * fall); show(zap, clamp((u - 0.31) / 0.05) * (1 - S(HIT, HIT + 0.03, u)) * (1 + 0.12 * sin(u * 240) * (1 - fall)));
    const lit = (t, k) => t.c.copy(t.b).lerp(GOLD, k);
    lit(shellTone, env(u, HIT - 0.012, HIT + 0.03, HIT + 0.04, HIT + 0.1));
    plateTone.forEach((p) => { const a = HIT + (p.row ? 0.035 : 0.065); p.t.forEach((t) => lit(t, env(u, a, a + 0.03, a + 0.04, a + 0.1))); });
    bars.forEach((b, i) => { const a = HIT + 0.1 + i * 0.03; const k = env(u, a, a + 0.02, 0.6, 0.64); b.visible = k > 0.03; b.scale.set(max(0.001, k), 1, 1); });
  } };
}
return ironSnail; })();
sketch('iron-snail-cmos--rev', ironSnail, 1.12, 0.7, 0, 6);

// ---- the light goes out and the cheeks stay full
function hamster() {
  const { G, R } = stage(0.45), HAM = '#e8923c', CREAM = '#f8e6c4', BLUE = '#43e0ff';
  const g = grp(R, -0.2, 0, 0), B = grp(g);
  ball(B, HAM, 0.56, -0.12, 0.58, 0, 1.1, 1, 1); ball(B, CREAM, 0.44, 0.04, 0.46, 0.1, 1.05, 0.9, 1); ball(B, CREAM, 0.12, -0.72, 0.5, 0);
  for (const s of [-1, 1]) ball(B, '#f4a8b6', 0.14, 0.12, 0.08, s * 0.3, 1.5, 0.6, 1);
  const H = grp(B, 0.25, 1.02, 0); ball(H, HAM, 0.43, 0, 0, 0); ball(H, CREAM, 0.17, 0.32, -0.12, 0, 0.9, 0.8, 1.2); ball(H, '#ef7f9a', 0.08, 0.47, -0.07, 0);
  for (const s of [-1, 1]) { ball(H, HAM, 0.17, -0.08, 0.36, s * 0.26, 0.6, 1, 1); ball(H, '#ef9fb0', 0.1, 0.0, 0.36, s * 0.27, 0.5, 1, 1); }
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.32, 0.12, s * 0.23); const o = grp(e); ball(o, INK, 0.11, 0, 0, 0); ball(o, '#ffffff', 0.04, 0.08, 0.05, s * 0.035); const lid = bx(e, INK, 0.08, 0.035, 0.22, 0.06, 0, 0); return { o, lid }; });
  const cheeks = [-1, 1].map((s) => { const c = grp(H, 0.1, -0.2, s * 0.33); const b = ball(c, CREAM, 0.26, 0, 0, 0); b.material = new THREE.MeshBasicMaterial({ color: CREAM }); const gl = ball(c, '#e8fdff', 0.07, 0.15, 0.1, s * 0.17); gl.material = new THREE.MeshBasicMaterial({ color: '#e8fdff' }); return { c, s, col: b.material.color, gl }; });
  const paws = [-1, 1].map((s) => { const arm = link(B, HAM, 0.09), paw = ball(B, '#f4a8b6', 0.11, 0, 0, 0); return { s, arm, paw }; });
  const beadAt = [[1.15, 0.13, 0.28], [1.42, 0.13, 0.0], [1.15, 0.13, -0.28], [1.2, 0.34, 0.02]];
  const beads = beadAt.map(() => { const o = free(grp(R)); const b = ball(o, BLUE, 0.14, 0, 0, 0); b.material = new THREE.MeshBasicMaterial({ color: BLUE }); ball(o, '#e8fdff', 0.045, 0.05, 0.07, 0.11); return o; });
  // the power: one lamp. When it goes out, everything goes dark but what is in the cheeks
  const LX = 1.12, LZ = -0.75; rod(R, '#7a6a9a', [LX, 0, LZ], [LX, 0.08, LZ], 0.28, 0.24); rod(R, '#7a6a9a', [LX, 0.05, LZ], [LX, 1.72, LZ], 0.05); add(R, new THREE.CylinderGeometry(0.17, 0.38, 0.36, 16, 1, true), '#c86a3a', LX, 1.86, LZ);
  const bulb = ball(R, '#fff27a', 0.24, LX, 1.68, LZ), light = (bulb.material = new THREE.MeshBasicMaterial({ color: '#fff27a' })).color;
  const mats = new Map(); G.traverse((o) => { if (o.isMesh && o.material.isMeshToonMaterial) { if (!mats.has(o.material)) { const k = o.material.clone(); mats.set(o.material, { k, b: k.color.clone() }); } o.material = mats.get(o.material).k; } }); const NIGHT = C('#1a1b30');
  const mouth = new THREE.Vector3(), tmp = new THREE.Vector3();
  return { G, tick(u) {
    const sleep = S(0.46, 0.54, u) * (1 - S(0.75, 0.79, u)), breathe = sin(u * TAU * 5) * sleep;
    const inn = [3, 0, 1, 2].map((b, n) => S(0.05 + n * 0.08, 0.13 + n * 0.08, u));
    const out = [3, 0, 1, 2].map((b, n) => S(0.84 + (3 - n) * 0.025, 0.9 + (3 - n) * 0.025, u));
    const full = [3, 0, 1, 2].reduce((k, b, n) => k + (inn[n] - out[n]) / 4, 0);
    const chomp = [0, 1, 2, 3].reduce((k, n) => k + bump(u, 0.11 + n * 0.08, 0.17 + n * 0.08), 0);
    B.scale.set(1 + 0.12 * sleep, 1 - 0.16 * sleep + 0.05 * breathe + 0.012 * sin(u * TAU * 16), 1 + 0.05 * sleep);
    H.position.set(0.25 - 0.02 * sleep, 1.02 - 0.3 * sleep, 0); H.rotation.z = -0.3 * sleep - 0.12 * chomp; H.rotation.y = -0.3 - 0.3 * sleep;
    cheeks.forEach((q) => { const k = 0.6 + 0.8 * full + 0.07 * bump(u % 0.08, 0.04, 0.078) * (u < 0.37 ? 1 : 0); q.c.scale.setScalar(k * (1 + 0.07 * sin(u * TAU * 7) * sleep)); q.c.position.set(0.1, -0.2 - 0.04 * full, q.s * (0.3 + 0.1 * full));
      q.col.copy(C(CREAM)).lerp(C(BLUE), min(1, full * 1.3)).lerp(C('#b8f6ff'), (0.5 + 0.5 * sin(u * TAU * 7)) * sleep * 0.6); size(q.gl, S(0.1, 0.6, full)); });
    eyes.forEach((e) => { const shut = max(sleep, 1 - blink(u, 7, 0.02, 0.97)); e.o.scale.y = 1 - 0.9 * shut; size(e.lid, S(0.4, 1, shut)); });
    g.updateMatrixWorld(true); R.updateMatrixWorld(true);
    H.localToWorld(mouth.set(0.45, -0.22, 0)); R.worldToLocal(mouth);
    beads.forEach((o, n) => { const i = [3, 0, 1, 2].indexOf(n), k = inn[i] * (1 - out[i]), a = beadAt[n];
      o.position.set(L(a[0], mouth.x, k), L(a[1], mouth.y, k) + 0.35 * sin(PI * k), L(a[2], mouth.z, k)); size(o, 1 - S(0.75, 0.98, k)); });
    paws.forEach((p) => { const work = env(u, 0.03, 0.08, 0.37, 0.41) + env(u, 0.82, 0.85, 0.96, 0.99), tap = sin(u * TAU * 12.5) * 0.09 * work;
      const to = [L(0.48, 0.72, work), L(0.42, 0.66 + p.s * tap, work) - 0.22 * sleep, p.s * 0.2]; p.paw.position.set(...to); place(p.arm, [0.22, 0.6, p.s * 0.28], to); });
    const dark = S(0.42, 0.45, u) - S(0.72, 0.75, u); light.copy(C('#fff27a')).lerp(C('#33304a'), dark); mats.forEach((q) => q.k.color.copy(q.b).lerp(NIGHT, 0.8 * dark));
  } };
}
sketch('hamster-cmos--rev', hamster, 1.38, 1.0, 0, 7);

// ---- corked, whole, and the beads get out all the same
const jug = (() => {
const blink = (u, secs, ...at) => 1 - 0.9 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const stage = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; };
const own = (o) => { o.material = o.material.clone(); return o; };
const tint = (o, a, b, k) => o.material.color.set(a).lerp(new THREE.Color(b), min(1, max(0, k)));
const free = (o) => { o.userData.detached = true; return o; };
const hide = (o, s) => o.scale.setScalar(max(0.001, s));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-3, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 28), c, x, y, z);
const poly = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; };
const slab = (p, c, depth, z = 0) => add(p, new THREE.BufferGeometry(), c, 0, 0, z);
const reshape = (o, depth, outline, ...holes) => { const s = poly(outline); for (const h of holes) s.holes.push(poly(h)); o.geometry.dispose(); o.geometry = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); o.geometry.translate(0, 0, -depth / 2); };
const eye = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.66); return { e, q, look(a, b) { q.position.set(a * r * 0.5, b * r * 0.5, r * 0.68); } }; };
function jug() {
  const { G, R } = stage();
  const SK = '#e0894a', SK2 = '#a2542a', CORK = '#d8b98a', CORK2 = '#8d6a44', GLASS = '#1d2458', Q = '#4fc3ff', Q2 = '#e4f8ff', BRASS = '#cfd6e6', MITT = '#fff0d0';
  const glow = (o) => { own(o); o.material.emissive.set('#2f7fb0'); return o; };
  rod(R, SK2, [0, 0, 0], [0, 0.13, 0], 0.54, 0.46);                                 // flat on its base: nothing under it
  const B = grp(R, 0, 0.1, 0);
  ball(B, SK, 0.66, 0, 0.58, 0, 1, 0.98, 0.8);
  rod(B, SK, [0, 1.14, 0], [0, 1.38, 0], 0.22, 0.18); torus(B, SK2, 0.2, 0.05, 0, 1.38, 0).rotation.x = Math.PI / 2;
  // the glass belly: a porthole with the charge in it
  rod(B, GLASS, [0, 0.45, 0.3], [0, 0.45, 0.54], 0.42, 0.42); torus(B, BRASS, 0.43, 0.06, 0, 0.45, 0.54); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ball(B, '#6b7388', 0.028, 0.43 * cos(a), 0.45 + 0.43 * sin(a), 0.6); }
  const glint = bx(B, '#8fa4e8', 0.035, 0.24, 0.01, -0.22, 0.66, 0.66); glint.rotation.z = -0.7;
  const cells = []; for (let r = 0; r < 5; r++) { const y = -0.27 + r * 0.14, w = Math.sqrt(max(0, 0.37 * 0.37 - y * y)), n = Math.max(1, Math.floor(w * 2 / 0.155)); for (let i = 0; i < n; i++) cells.push([(i - (n - 1) / 2) * 0.155 + (r % 2 ? 0.02 : -0.02), 0.45 + y, (i * 7 + r * 3) % 11]); }
  const inside = cells.map(([x, y], i) => free(glow(ball(B, (i % 3) ? Q : Q2, 0.072, x, y, 0.575))));   // loose charge, not parts
  const order = cells.map((c, i) => i).sort((a, b) => cells[b][1] - cells[a][1] || cells[a][2] - cells[b][2]);   // the top ones go first
  const eyes = [-1, 1].map((k) => eye(B, k * 0.15, 1.05, 0.43, 0.115));
  const brows = [-1, 1].map((k) => bx(B, INK, 0.2, 0.045, 0.04, k * 0.19, 1.2, 0.47));
  const cork = grp(B); rod(cork, CORK, [0, -0.14, 0], [0, 0.14, 0], 0.15, 0.2); rod(cork, CORK2, [0, 0.14, 0], [0, 0.19, 0], 0.2, 0.2);
  const arms = [-1, 1].map((k) => ({ k, a: link(B, SK2, 0.065), b: link(B, SK2, 0.065), el: ball(B, SK2, 0.075, 0, 0, 0), sh: ball(B, SK2, 0.09, k * 0.6, 0.55, 0), fist: ball(B, MITT, 0.15, 0, 0, 0) }));
  // where single beads come through the sound clay: anywhere, never twice in the same place
  const at3 = (side, lat, fwd) => [side * 0.66 * cos(lat) * cos(fwd), 0.58 + 0.65 * sin(lat), 0.53 * cos(lat) * sin(fwd)];
  const OUT = [[-1, 0.35, 0.16], [1, 0.1, 0.24], [-1, -0.1, 0.31], [1, 0.45, 0.38], [-1, 0.5, 0.44], [1, -0.15, 0.5], [-1, 0.15, 0.555], [1, 0.3, 0.61], [-1, -0.2, 0.655], [1, 0.0, 0.7], [-1, 0.4, 0.735], [1, 0.5, 0.77]].map(([k, lat, t], i) => [at3(k, lat, 0.55 + 0.12 * (i % 3)), t]);
  const loose = OUT.map((_, i) => { const o = free(glow(ball(R, i % 2 ? Q : Q2, 0.092, 0, 0, 0))); return o; });
  return { G, tick(u) {
    const br = sin(u * TAU * 5), T = 0.17;
    const ram = env(u, 0.02, 0.05, 0.07, 0.1), check = env(u, 0.46, 0.5, 0.56, 0.6), pat = check * max(0, sin((u - 0.46) * TAU * 20));
    const puzzled = env(u, 0.2, 0.28, 0.84, 0.88), lift = S(0.86, 0.9, u);
    B.position.y = 0.1 - 0.035 * ram; B.scale.set(1 + 0.05 * ram, 1 - 0.05 * ram + 0.01 * br - 0.02 * pat, 1);
    B.rotation.z = 0.05 * puzzled * sin((u - 0.2) * TAU * 3);
    const cy = 1.56 - 0.17 * S(0.045, 0.07, u) + 0.17 * lift; cork.position.y = cy - 0.02 * pat;
    arms.forEach((m) => {
      const up = max(1 - S(0.085, 0.13, u), S(0.86, 0.9, u), m.k > 0 ? check : 0);
      const rest = [m.k * 0.93, 0.22 + 0.025 * br, 0.26], top = [m.k * 0.14, cy + 0.27 - 0.05 * ram + 0.1 * (check - pat) * (m.k > 0 ? 1 : 0), 0.04];
      const h = rest.map((v, i) => L(v, top[i], up)), el = [m.k * L(1.02, 0.72, up), L(0.55, 1.45, up), 0.08];
      place(m.a, [m.k * 0.6, 0.55, 0], el); place(m.b, el, h); m.el.position.set(...el); m.fist.position.set(...h);
    });
    // it looks at each bead that gets out, and up at the cork, which is in
    let lx = 0, ly = 0; OUT.forEach(([p, t]) => { const w = env(u, t - 0.01, t + 0.015, t + 0.04, t + 0.055); lx += w * Math.sign(p[0]); ly -= 0.5 * w; });
    eyes.forEach((e) => { e.e.scale.set(1 + 0.15 * puzzled, (1 + 0.15 * puzzled) * blink(u, 7, 0.12, 0.45, 0.85), 1); e.look(max(-1, min(1, lx)) * (1 - check), L(max(-1, min(1, ly)), 1, max(check, lift * (1 - S(0.97, 1, u))))); });
    brows.forEach((b, i) => { const k = i ? 1 : -1; b.rotation.z = puzzled * (k > 0 ? 0.14 : 0.1) - k * 0.12 * ram; b.position.y = 1.21 + puzzled * (k > 0 ? 0.07 : 0.0); b.position.x = k * (0.19 - 0.03 * puzzled); });
    loose.forEach((o, i) => {
      const [at, t] = OUT[i], side = Math.sign(at[0]), d = (u - t) / T, seep = S(0, 0.35, d), fly = min(1, max(0, (d - 0.35) / 0.28)), roll = max(0, min(1, (d - 0.63) / 0.37));
      // swells out of the clay like sweat, lets go, drops and rolls off
      const n = [side * 0.85, 0.1, 0.5], k = L(-0.09, 0.085, seep), y0 = at[1] + 0.1 + n[1] * k;
      o.position.set(at[0] + n[0] * k + side * (0.14 * fly + 0.26 * roll), fly < 1 ? L(y0, 0.09, fly * fly) : 0.09, at[2] + n[2] * k + 0.1 * fly);
      hide(o, d <= 0 || d >= 1 ? 0 : 1 - S(0.85, 1, d)); o.visible = d > 0 && d < 1;
    });
    // every bead that gets out is one fewer inside; new charge comes in as the loop closes
    order.forEach((c, n) => { const gone = n < OUT.length ? S(OUT[n][1] - 0.02, OUT[n][1] + 0.03, u) : 0, back = S(0.9 + 0.004 * (OUT.length - n), 0.93 + 0.004 * (OUT.length - n), u); const o = inside[c]; hide(o, 1 - gone * (1 - back)); o.position.x = cells[c][0] + 0.008 * sin(u * TAU * 11 + c); o.position.y = cells[c][1] + 0.008 * sin(u * TAU * 9 + c * 2.1); });
  } };
}
return jug; })();
sketch('cm-leak-cmos--rev', jug, 1.32, 1.0, 0, 7);


// ---- a weather house: one bar, two figures; one out means the other in
function house() {
  const { G, R } = stage(0.5), WALL = '#8d78b8', WALL2 = '#a893d4', ROOF = '#c0653a', DARK = '#1c1a34', TEAL = '#2f9c8c', ON = '#ffe14a', OFF = '#39497e';
  const FY = 0.3, HH = 0.86, W = 1.9, Z = 0.36;
  const legs = [-1, 1].map((s) => { const g = grp(R, s * 0.52, 0, 0); ball(g, TEAL, 0.19, 0, 0.09, 0.06, 1, 0.55, 1.5); rod(g, TEAL, [0, 0.08, 0], [0, FY + 0.02, 0], 0.08); return g; });
  const B = grp(R, 0, FY, 0);
  bx(B, WALL2, W + 0.1, 0.1, 0.94, 0, 0.05, 0);                                       // floor
  bx(B, DARK, W - 0.1, HH + 0.1, 0.06, 0, 0.14 + HH / 2, -0.38);                               // back wall, dark inside
  for (const s of [-1, 1]) { bx(B, WALL, 0.12, HH, 0.86, s * (W / 2 - 0.06), 0.1 + HH / 2, 0); bx(B, DARK, 0.02, HH, 0.76, s * (W / 2 - 0.13), 0.1 + HH / 2, 0); }
  bx(B, WALL2, 0.16, HH, 0.12, 0, 0.1 + HH / 2, Z); bx(B, WALL2, W, 0.16, 0.12, 0, 0.1 + HH + 0.02, Z);
  // the roof, with the face in its gable
  const tri = new THREE.Shape([[-W / 2 - 0.02, 0], [W / 2 + 0.02, 0], [0, 0.78]].map((q) => new THREE.Vector2(...q))), gable = new THREE.ExtrudeGeometry(tri, { depth: 0.84, bevelEnabled: false }); add(B, gable, WALL, 0, 0.1 + HH + 0.06, -0.42);
  for (const s of [-1, 1]) { const len = Math.hypot(W / 2 + 0.12, 0.88), p = bx(B, ROOF, len, 0.11, 1.12, s * (W / 4 + 0.03), 0.1 + HH + 0.47, 0.02); p.rotation.z = -s * Math.atan2(0.78, W / 2 + 0.02); }
  const eyes = [-1, 1].map((s) => eye(B, s * 0.17, 0.1 + HH + 0.31, 0.44, 0.13));
  // the bar turns on the middle post; a figure stands at each end
  const bar = grp(B, 0, 0.13, Z), A = 0.5; rod(bar, '#cfd6e6', [-A, 0, 0], [A, 0, 0], 0.045);
  const doll = (s, c, c2) => { const g = grp(bar, s * A, 0, 0); rod(g, c, [0, 0, 0], [0, 0.42, 0], 0.19, 0.1); ball(g, c2, 0.17, 0, 0.52, 0); return g; };
  const lit = doll(-1, ON, '#fff6b8'), dim = doll(1, OFF, '#5b6fb0'); lit.traverse((o) => { if (o.isMesh) o.material = new THREE.MeshBasicMaterial({ color: o.material.color }); });
  const NIGHT = C('#1c1a34'), tones = [lit, dim].map((g) => g.children.map((o) => { const c = own(o); return { c, b: c.clone() }; }));
  for (const g of [lit, dim]) for (const s of [-1, 1]) ball(g, INK, 0.035, s * 0.065, 0.54, 0.15);
  return { G, tick(u) {
    // swings over, holds, swings back: twice in a loop
    const v = frac(u * 2), t = kf(v, [[0, -1], [0.36, -1], [0.45, 1.1], [0.49, 0.94], [0.53, 1], [0.86, 1], [0.95, -1.1], [0.985, -0.95], [1, -1]]);
    bar.rotation.y = -0.98 * t; // t = -1: the lit one is out
    lit.rotation.y = dim.rotation.y = 0.98 * t;
    tones.forEach((T, i) => T.forEach((q) => q.c.copy(q.b).lerp(NIGHT, 0.72 * S(-0.3, 0.9, i ? -t : t)))); // in the shade indoors
    const lean = cos(v * TAU);
    B.rotation.z = 0.05 * lean; B.position.y = FY + 0.03 * (bump(v, 0.32, 0.46) + bump(v, 0.82, 0.96));
    legs.forEach((g, i) => { g.position.y = 0.12 * (i ? bump(v, 0.32, 0.44) : bump(v, 0.82, 0.94)); });
    eyes.forEach((e) => { e.look(-0.9 * t, -0.8); e.scale.y = blink(u, 6, 0.2, 0.68); });
  } };
}
sketch('weather-house-cmos', house, 1.42, 1.08, 0, 6);
