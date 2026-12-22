// Agent 6's proposals: bat, eels, centipede, barnacle, frog. Rough models and one motion each; every creature faces +x.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI;
// ---- shared parts
function eye(p, x, y, z, r, white = PALE) { const g = grp(p, x, y, z); ball(g, white, r, 0, 0, 0); ball(g, INK, r * 0.58, r * 0.62, 0, z > 0 ? r * 0.22 : -r * 0.22); ball(g, '#ffffff', r * 0.18, r * 1.14, r * 0.2, z > 0 ? r * 0.3 : -r * 0.3); return g; }
const glow = (p, c, r, x, y, z) => { const o = ball(p, c, r, x, y, z); o.material = new THREE.MeshBasicMaterial({ color: c }); return o; };

// ---- bat: hangs under a pipe facing the viewer, wrapped in its wings like a cloak; throws them wide to catch a packet
function batWing(p, s) {
  // outline at rest (wrapped round the front) and thrown open: shoulder, elbow, wrist, three finger tips, hip as [x, out, y]
  const REST = { A: [0.14, 0.24, -0.62], E: [0.12, 0.39, -0.42], W: [0.2, 0.31, -0.13], F1: [0.29, 0.0, -0.66], F2: [0.33, -0.01, -0.45], F3: [0.3, -0.01, -0.24], H: [0.1, 0.14, -0.07] };
  const OPEN = { A: [0, 0.18, -0.58], E: [-0.02, 0.52, -0.3], W: [0.02, 0.78, -0.46], F1: [0.05, 1.22, -0.82], F2: [0, 1.24, -0.28], F3: [-0.05, 0.9, 0.0], H: [-0.03, 0.12, -0.16] };
  const g = grp(p), skin = new THREE.BufferGeometry(); add(g, skin, '#6e3f63'); const bones = grp(g);
  return (o) => {
    const P = {}; for (const k in REST) { const q = REST[k].map((v, i) => v + (OPEN[k][i] - v) * o); P[k] = new THREE.Vector3(q[0], q[2], s * q[1]); }
    const scallop = (a, b) => P[a].clone().add(P[b]).multiplyScalar(0.5).lerp(P.W, 0.3 * o);
    const rim = [P.F1, scallop('F1', 'F2'), P.F2, scallop('F2', 'F3'), P.F3, scallop('F3', 'H'), P.H, P.A, P.E, P.F1];
    const v = []; for (let i = 0; i < rim.length - 1; i++) v.push(P.W, rim[i], rim[i + 1]);
    skin.setFromPoints(v); skin.computeVertexNormals();
    bones.clear(); const up = (q) => [q.x + 0.025, q.y, q.z];
    for (const [a, b, r] of [['A', 'E', 0.045], ['E', 'W', 0.038], ['W', 'F1', 0.022], ['W', 'F2', 0.022], ['W', 'F3', 0.022]]) rod(bones, '#d995bd', up(P[a]), up(P[b]), r, r * 0.6);
    ball(bones, '#efe9d6', 0.04, ...up(P.W));
  };
}
function bat() {
  const G = new THREE.Group(), a = '#c9864a', b = '#4a2742', p = '#f2a0b0';
  rod(G, '#3d6f78', [-1.1, 1.62, 0], [1.1, 1.62, 0], 0.1); for (const x of [-0.85, 0.85]) rod(G, '#8fbac0', [x - 0.04, 1.62, 0], [x + 0.04, 1.62, 0], 0.14);
  const B = grp(G, 0, 1.52, 0.02); // turned to face the viewer, so both wings show
  for (const s of [-1, 1]) rod(B, b, [0, 0.03, s * 0.1], [0, -0.22, s * 0.13], 0.04);
  ball(B, a, 0.22, 0, -0.42, 0, 0.95, 1.25, 1);
  const wings = [-1, 1].map((s) => batWing(B, s));
  const H = grp(B, 0.1, -0.8, 0); ball(H, a, 0.24, 0, 0, 0);
  ball(H, '#dca878', 0.1, 0.19, 0.07, 0, 1, 0.8, 1.1); ball(H, INK, 0.035, 0.29, 0.07, 0);
  for (const s of [-1, 1]) { eye(H, 0.18, -0.05, s * 0.12, 0.085); }
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.02, -0.14, s * 0.14); const o = add(e, new THREE.ConeGeometry(0.14, 0.42, 14), a, 0, -0.2, 0); o.rotation.x = PI; o.scale.x = 0.6; const q = add(e, new THREE.ConeGeometry(0.09, 0.32, 12), p, 0.05, -0.18, 0); q.rotation.x = PI; q.scale.x = 0.5; return e; });
  const packet = grp(G); bx(packet, '#ff55ff', 0.16, 0.16, 0.16, 0, 0, 0); bx(packet, '#ffffff', 0.1, 0.17, 0.17, 0.11, 0, 0);
  return { G, tick(u) {
    const k = (u * 2) % 1, x = -1.2 + 2.4 * k, look = max(-1, min(1, x / 0.8)), near = 1 - min(1, Math.abs(x) / 0.9), open = S(0.28, 0.39, k) * (1 - S(0.7, 0.86, k));
    packet.position.set(x, 0.1, 0.5); packet.visible = k > 0.03 && k < 0.97;
    B.rotation.y = -1.0; B.rotation.x = 0.08 * sin(u * TAU); B.position.x = 0.04 * sin(u * TAU);
    H.rotation.y = -0.1 + 0.6 * look * (1 - 0.3 * open); H.rotation.z = -0.2 * look;
    ears.forEach((e, i) => { const s = i ? 1 : -1; e.rotation.x = -s * (0.7 - 0.35 * near); e.rotation.z = look * 0.7; });
    wings.forEach((w) => w(open));
  } };
}

// ---- eels: the same face and the same spotted crest in both forms; a dark one and a pale one, always opposite
const EEL = { dark: ['#5b2f6e', '#f0b23c'], pale: ['#f6d77a', '#8a3f66'] };
function eel(G, tone, n, r) {
  const [c, spot] = EEL[tone], seg = [], head = grp(G);
  for (let i = 0; i < n; i++) { const g = grp(G), k = r * (1 - 0.62 * (i / n)); ball(g, c, k, 0, 0, 0, 1.25, 1, 1); if (i % 2 === 0) ball(g, spot, k * 0.45, 0, k * 0.85, 0, 1, 0.7, 1); seg.push(g); }
  ball(head, c, r * 1.35, 0, 0, 0, 1.3, 1, 1); ball(head, c, r * 0.8, r * 1.3, -r * 0.45, 0, 1.3, 0.55, 0.9); ball(head, '#2a0f22', r * 0.62, r * 1.45, -r * 0.12, 0, 1.3, 0.3, 0.95);
  for (const s of [-1, 1]) eye(head, r * 0.75, r * 0.7, s * r * 0.85, r * 0.55, '#ffffff');
  return { seg, head, spot };
}
function eelsLane() {
  const G = new THREE.Group(), N = 16, E = [eel(G, 'dark', N, 0.13), eel(G, 'pale', N, 0.13)];
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) bx(G, '#2f6d74', 0.2, 0.035, 0.05, -1.3 + i * 0.37, 0.02, s * 0.3);
  const zap = grp(G); for (const [x, y, r] of [[0, 0.1, 0.6], [0.06, -0.06, -0.6], [0, -0.22, 0.6]]) { const q = glow(zap, '#ffffff', 0.05, x, y, 0); q.scale.set(1, 3.2, 1); q.rotation.z = r; }
  return { G, tick(u) { const jolt = 0.3 * sin(PI * S(0.5, 0.66, u)) * (1 + 0.3 * sin(u * TAU * 12)); zap.visible = u > 0.46 && u < 0.6; zap.position.set(0.1, 0.78 + jolt, 0.15); E.forEach((e, j) => { const s = j ? -1 : 1;
    const at = (i) => [0.82 - i * 0.12, 0.6 + jolt + s * (0.34 + 0.26 * sin(u * TAU * 2 - i * 0.5) * min(1, 0.35 + i / 6)), s * -0.05];
    e.seg.forEach((g, i) => g.position.set(...at(i + 1)));
    const h = at(0), h1 = at(1); e.head.position.set(h[0], h[1], h[2]); e.head.rotation.z = Math.atan2(h[1] - h1[1], h[0] - h1[0]); });
  } };
}
function eelsRing() {
  const G = new THREE.Group(), W0 = grp(G, 0, 0.72, 0), N = 9, E = [eel(W0, 'dark', N, 0.17), eel(W0, 'pale', N, 0.17)]; W0.rotation.y = 0.55;
  add(G, new THREE.CylinderGeometry(0.62, 0.62, 0.02, 28), '#2c2148', 0, -0.2, 0);
  return { G, tick(u) { const spin = u * PI * 2;
    E.forEach((e, j) => { const base = j * PI + spin, step = PI * 0.8 / N;
      // head to tail round one upright ring, each eel a half of it: as one is carried up the other is carried down
      const at = (i) => { const t = base - i * step, R = 0.6 + 0.04 * sin(i * 1.1 - u * TAU * 4); return [R * cos(t), R * sin(t), 0]; };
      e.seg.forEach((g, i) => { g.position.set(...at(i + 1)); g.rotation.z = base - (i + 1) * step + PI / 2; });
      e.head.position.set(...at(0)); e.head.rotation.z = base + PI / 2; e.head.scale.y = cos(base + PI / 2) < 0 ? -1 : 1; });
  } };
}

// ---- centipede: one head everywhere (big eyes, two ball-tipped feelers, orange with cream bands)
const CA = '#f28c38', CB = '#ffd9a0', CL = '#a33d2a';
function chead(p, r) {
  const H = grp(p); ball(H, CA, r, 0, 0, 0); for (const s of [-1, 1]) eye(H, r * 0.62, r * 0.45, s * r * 0.55, r * 0.46, '#ffffff');
  const f = [-1, 1].map((s) => { const g = grp(H, r * 0.2, r * 0.8, s * r * 0.35); tube(g, CL, [[0, 0, 0], [r * 0.3, r * 0.9, s * r * 0.4], [r * 1.0, r * 1.15, s * r * 0.7]], r * 0.11); ball(g, CB, r * 0.24, r * 1.0, r * 1.15, s * r * 0.7); return g; });
  return { H, f };
}
function leg(p, s, r, len, col = CL) { const g = grp(p, 0, -r * 0.3, s * r * 0.7); const a = rod(g, col, [0, 0, 0], [0, 0.04, s * len * 0.7], 0.035); const b = rod(g, col, [0, 0.04, s * len * 0.7], [0.03, -len * 0.75, s * len], 0.035, 0.022); return { g, a, b }; }
// bus fabric: sixteen narrow ribbed segments, a pair each; the rear half folds up and is dragged, and it walks on
function centiLane() {
  const G = new THREE.Group(), N = 16, segs = [];
  for (let i = 0; i < N; i++) { const g = grp(G), lit = ball(g, i % 2 ? CA : CB, 0.16, 0, 0, 0, 0.55, 1, 1.1); const legs = [-1, 1].map((s) => ({ s, ...leg(g, s, 0.16, 0.24) })); segs.push({ g, lit, legs }); }
  const head = chead(G, 0.24);
  const slats = [0, 1, 2, 3, 4].map(() => bx(G, '#2f6d74', 0.22, 0.02, 0.95, 0, -0.02, 0));
  return { G, tick(u) { const off = S(0.34, 0.46, u) * (1 - S(0.82, 0.94, u));
    slats.forEach((b, i) => { b.position.x = -1.2 + ((i * 0.52 - u * 2.6 * 2) % 2.6 + 2.6) % 2.6; });
    segs.forEach((q, i) => { const dead = i >= 8 ? off * S(0, 1, (off * 9 - (N - 1 - i)) ) : 0, ph = u * TAU * 6 - i * 0.8;
      q.g.position.set(0.98 - (i + 1) * 0.135, 0.26 - 0.13 * dead, 0.1 * sin(u * TAU * 3 - i * 0.45));
      q.lit.material = m(dead > 0.5 ? '#6b6478' : i % 2 ? CA : CB);
      q.legs.forEach((l) => { l.g.rotation.y = 0.55 * sin(ph + (l.s > 0 ? PI : 0)) * (1 - dead); l.g.rotation.x = -l.s * (max(0, cos(ph + (l.s > 0 ? PI : 0))) * 0.35 * (1 - dead) + 1.9 * dead); }); });
    head.H.position.set(1.08, 0.33 + 0.02 * sin(u * TAU * 6), 0.1 * sin(u * TAU * 3 + 0.4)); head.f.forEach((f, i) => { f.rotation.z = 0.25 * sin(u * TAU * 4 + i * 2); });
  } };
}
// extended page tables: coiled in a spiral, twenty four legs round the rim, lit one by one in groups of 5 5 5 5 4
function centiNest() {
  const G = new THREE.Group(), N = 12, segs = [], R = 0.72;
  for (let i = 0; i < N; i++) { const t = -i * (TAU * 0.86 / N), g = grp(G, R * cos(t), 0.27, -R * sin(t)); g.rotation.y = t + PI / 2; const body = ball(g, i % 2 ? CA : CB, 0.19, 0, 0, 0, 1.05, 0.95, 1); const legs = [1, -1].map((s) => ({ s, ...leg(g, s, 0.19, 0.24) })); segs.push({ g, body, legs, t }); }
  const head = chead(G, 0.23), H = head.H;
  const tally = [0, 1, 2, 3, 4].map((k) => ball(G, '#44505c', 0.085, -0.4 + k * 0.2, 0.95, -0.2));
  return { G, tick(u) { const n = floor(u * 27); // 24 reads, then a short rest with all lit
    let c = 0; segs.forEach((q) => q.legs.forEach((l) => { const done = c < n, now = c === min(n, 23) && n < 24; const col = m(now ? '#ffffff' : done ? '#7dffb0' : CL); l.a.material = col; l.b.material = col; l.g.rotation.x = now ? -l.s * 0.75 : 0; l.g.scale.setScalar(now ? 1.3 : 1); c++; }));
    tally.forEach((b, k) => { const full = min(24, n) >= [5, 10, 15, 20, 24][k]; b.material = full ? new THREE.MeshBasicMaterial({ color: '#7dffb0' }) : m('#44505c'); b.scale.setScalar(full ? 1.15 : 0.85); });
    const t = TAU * 0.86 / N; H.position.set(R * cos(t), 0.36 + (n >= 24 ? 0.22 * sin((u * 27 - 24) / 3 * PI) : 0), -R * sin(t)); H.rotation.y = -0.6; head.f.forEach((f, i) => { f.rotation.z = 0.3 * sin(u * TAU * 4 + i * 2); });
  } };
}
// logic gates: a long flat millipede; one pair of legs at a time, a lit hump runs head to tail, the head waits for it
function milli() {
  const G = new THREE.Group(), N = 13, segs = [];
  for (let i = 0; i < N; i++) { const g = grp(G), body = ball(g, i % 2 ? CA : CB, 0.15, 0, 0, 0, 0.6, 1, 1.1); const legs = [-1, 1].map((s) => [-0.035, 0.035].map((dx) => { const q = leg(g, s, 0.15, 0.19); q.g.position.x = dx; return q; })); segs.push({ g, body, legs }); }
  const head = chead(G, 0.2); const lamp = glow(G, '#9fe8ff', 0.09, 0, 0, 0);
  return { G, tick(u) { const k = min(N - 1, S(0.04, 0.74, u) * (N + 1.5) - 1), step = S(0.76, 0.94, u);
    segs.forEach((q, i) => { const d = Math.abs(i - k), h = max(0, 1 - d / 1.7); const go = 0.22 * S(0.76 + i * 0.008, 0.9 + i * 0.008, u) * (1 - S(0.95, 1, u)); q.g.position.set(0.82 + go - (i + 1) * 0.142, 0.22 + 0.3 * h * h * (3 - 2 * h), 0); q.body.material = d < 0.7 ? new THREE.MeshBasicMaterial({ color: '#d9fbff' }) : m(i % 2 ? CA : CB); q.g.scale.setScalar(1 + 0.12 * h); q.legs.forEach((pair) => pair.forEach((l) => { l.g.rotation.y = 0.9 * sin(h * PI) ; })); });
    lamp.visible = u > 0.04 && u < 0.76; lamp.position.set(0.82 - (k + 1) * 0.142, 0.75 + 0.1 * sin(u * TAU * 8), 0);
    const got = S(0.72, 0.78, u) * (1 - S(0.95, 1, u)); head.H.position.set(0.88 + 0.22 * step * (1 - S(0.95, 1, u)), 0.3 + 0.34 * sin(PI * step), 0); head.H.rotation.z = 0.18 * got * sin(u * TAU * 10) - 0.25 * (1 - got) * S(0.1, 0.2, u) * (1 - step);
    head.f.forEach((f, i) => { f.rotation.z = got * 0.5 + 0.1 * sin(u * TAU * 3 + i); });
  } };
}

// ---- barnacle: a stubborn cone on the vault wall; the lid splits, one eye and a feathery arm come out
function barnacle() {
  const G = new THREE.Group(), a = '#e8dcc0', b = '#b7a58a', f = '#ff6f8f';
  bx(G, '#1d3b2a', 2.7, 2.1, 0.08, 0, 0, -0.1); for (const x of [-1.15, 1.15]) for (const y of [-0.8, 0, 0.8]) ball(G, '#3f7a55', 0.07, x, y, -0.05);
  const B = grp(G, -0.15, -0.1, 0.06); B.rotation.set(-0.3, 0.38, 0);
  const cone = add(B, new THREE.CylinderGeometry(0.34, 0.68, 0.5, 8, 1, true), a, 0, 0, 0.22); cone.rotation.x = PI / 2;
  for (let i = 0; i < 7; i++) { const t = i * TAU / 7 + 0.2, k = i % 2 ? 1 : 0.7; rod(B, b, [0.66 * cos(t), 0.66 * sin(t), 0], [0.36 * cos(t), 0.36 * sin(t), 0.5], 0.09, 0.045); rod(B, i % 2 ? a : b, [0.38 * cos(t), 0.38 * sin(t), 0.42], [0.37 * cos(t), 0.37 * sin(t), 0.47 + 0.24 * k], 0.11, 0.004); }
  for (const [x, y, k] of [[-0.95, -0.55, 1], [-0.7, -0.78, 0.65], [0.92, -0.68, 0.8]]) { const q = add(G, new THREE.CylinderGeometry(0.09 * k, 0.21 * k, 0.2 * k, 7), a, x, y, 0.03); q.rotation.x = PI / 2; ball(G, '#23101c', 0.07 * k, x, y, 0.1 * k + 0.04, 1, 0.5, 0.5); }
  add(B, new THREE.CircleGeometry(0.33, 16), '#23101c', 0, 0, 0.4);
  const lids = [-1, 1].map((s) => { const h = grp(B, s * 0.34, 0, 0.47); const sh = new THREE.Shape(); sh.moveTo(0, -0.3); sh.quadraticCurveTo(-s * 0.1, -0.36, -s * 0.34, 0); sh.quadraticCurveTo(-s * 0.1, 0.36, 0, 0.3); sh.lineTo(0, -0.3); add(h, new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }), '#8d7a66'); return h; });
  const E = grp(B, -0.04, 0, 0.3); const stalk = rod(E, f, [0, 0, -0.2], [0, 0, 0.2], 0.07); ball(E, '#fff6d8', 0.19, 0, 0, 0.25); const iris = grp(E, 0, 0, 0.25); ball(iris, '#ff9a2e', 0.12, 0, 0, 0.17, 1, 1, 0.5); ball(iris, INK, 0.07, 0, 0, 0.22, 1, 1, 0.5); ball(iris, '#ffffff', 0.028, 0.045, 0.045, 0.27);
  const arm = grp(B, 0.14, 0.1, 0.45);
  const fr = [-1, 0, 1].map((k) => { const g = grp(arm), pts = [[0, 0, 0], [0.34, 0.24 + k * 0.1, 0.12], [0.68, 0.32 + k * 0.26, 0.16], [0.88, 0.18 + k * 0.44, 0.16]]; tube(g, f, pts, 0.035); const c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))); for (let i = 2; i <= 9; i++) { const p = c.getPoint(i / 9.4), t = c.getTangent(i / 9.4); for (const s of [-1, 1]) rod(g, '#ffc4d0', p.toArray(), [p.x - t.y * s * 0.12 + t.x * 0.05, p.y + t.x * s * 0.12 + t.y * 0.05, p.z], 0.02, 0.008); } return { g, k }; });
  return { G, tick(u) { const open = S(0.08, 0.2, u) * (1 - S(0.84, 0.88, u)), reach = S(0.24, 0.42, u) * (1 - S(0.78, 0.83, u));
    lids.forEach((l, i) => { l.rotation.y = (i ? 1 : -1) * 2.0 * open; });
    E.visible = open > 0.15; E.position.z = 0.05 + 0.45 * S(0.14, 0.26, u) * (1 - S(0.79, 0.85, u)); iris.position.set(0.06 * sin(u * TAU * 3), 0.05 * cos(u * TAU * 2), 0.25);
    arm.visible = reach > 0.03; arm.scale.setScalar(max(0.01, reach)); arm.rotation.z = 0.35 * sin(u * TAU * 5) * reach;
    fr.forEach(({ g, k }) => { g.rotation.z = 0.2 * k * sin(u * TAU * 8); });
    const snap = S(0.86, 0.88, u) * (1 - S(0.9, 0.97, u)); B.scale.set(1 + 0.08 * snap, 1 - 0.08 * snap, 1 - 0.2 * snap);
  } };
}

// ---- frog: the same gold eyes and three back spots in both forms
function froghead(p, skin, spot, r) {
  const H = grp(p); ball(H, skin, r, 0, 0, 0, 1.05, 0.72, 1.15);
  const eyes = [-1, 1].map((s) => { const g = grp(H, r * 0.15, r * 0.6, s * r * 0.62); ball(g, skin, r * 0.46, 0, 0, 0); ball(g, '#ffd23f', r * 0.34, r * 0.22, r * 0.1, s * r * 0.08); ball(g, INK, r * 0.2, r * 0.47, r * 0.13, s * r * 0.1, 0.8, 1, 1.3); return g; });
  for (const s of [-1, 1]) tube(H, INK, [[r * 1.04, -r * 0.1, 0], [r * 0.9, -r * 0.2, s * r * 0.6], [r * 0.45, -r * 0.18, s * r * 1.02]], r * 0.05);
  return { H, eyes };
}
const spots = (p, spot, x, y) => { for (const [dx, dz, k] of [[0.08, 0.1, 1], [-0.1, -0.08, 1.2], [-0.24, 0.08, 0.8]]) ball(p, spot, 0.07 * k, x + dx, y - Math.abs(dx) * 0.12, dz, 1, 0.45, 1); };
// drivers: squat, big folded thighs; one leap, then three smaller bounces that die away, then it sits for the count
function frogBounce() {
  const G = new THREE.Group(), a = '#2fd6dc', b = '#1a8fa6', c = '#ff55ff', belly = '#d8fbf4';
  const F = grp(G), B = grp(F, 0, 0.27, 0); ball(B, a, 0.3, -0.06, 0.02, 0, 1.25, 0.85, 1.05); ball(B, belly, 0.24, 0.06, -0.06, 0, 1.15, 0.7, 1); spots(B, c, -0.04, 0.27);
  const hd = froghead(B, a, c, 0.25); hd.H.position.set(0.31, 0.13, 0);
  const hind = [-1, 1].map((s) => { const hip = grp(B, -0.24, -0.06, s * 0.27); const th = grp(hip); ball(th, b, 0.14, 0.13, 0, 0, 1.6, 0.85, 0.75); const kn = grp(th, 0.3, 0.02, s * 0.04); rod(kn, a, [0, 0, 0], [-0.3, -0.04, s * 0.05], 0.07, 0.05); const ft = grp(kn, -0.3, -0.04, s * 0.05); for (const k of [-1, 0, 1]) { rod(ft, a, [0, 0, 0], [0.22, -0.03, k * 0.1 + s * 0.04], 0.035, 0.02); ball(ft, c, 0.042, 0.22, -0.03, k * 0.1 + s * 0.04); } return { hip, th, kn, ft }; });
  for (const s of [-1, 1]) { rod(B, a, [0.24, -0.02, s * 0.22], [0.36, -0.22, s * 0.32], 0.065, 0.045); for (const k of [-1, 0, 1]) ball(B, c, 0.038, 0.45, -0.235, s * 0.32 + k * 0.07); }
  const pad = bx(G, '#5b5f66', 1.7, 0.06, 0.8, 0, -0.04, 0), ticks = [0, 1, 2, 3].map((i) => ball(G, '#3a3d44', 0.045, 0.3 + i * 0.16, 0.03, 0.42));
  const HOPS = [[0.1, 0.4, 0.95], [0.43, 0.56, 0.42], [0.58, 0.67, 0.2], [0.69, 0.75, 0.09]];
  return { G, tick(u) {
    let y = 0, air = 0, sq = 0; for (const [a0, a1, h] of HOPS) { if (u >= a0 && u < a1) { const k = (u - a0) / (a1 - a0); y = h * 4 * k * (1 - k); air = min(1, h * 2) * sin(PI * k); } sq = max(sq, h * max(0, 1 - Math.abs(u - a1) / 0.022)); }
    sq += 0.45 * S(0.03, 0.09, u) * (1 - S(0.09, 0.12, u));
    const x = -0.3 + 0.5 * S(0.1, 0.75, u) - 0.5 * S(0.9, 0.99, u); F.position.set(x, y + 0.45 * 4 * max(0, (u - 0.9) / 0.09) * max(0, 1 - (u - 0.9) / 0.09) * 0.5, 0);
    F.scale.set(1 + 0.3 * sq, 1 - 0.38 * sq, 1 + 0.25 * sq); B.rotation.z = 0.22 + (u > 0.1 && u < 0.25 ? 0.35 : 0) * air - (u > 0.25 && u < 0.4 ? 0.3 : 0) * air;
    hind.forEach((l) => { l.th.rotation.z = 0.55 - 1.5 * air; l.kn.rotation.z = -0.65 + 1.2 * air; l.ft.rotation.z = 0.1 - 0.7 * air; });
    ticks.forEach((t, i) => { const lit = u > HOPS[i][1] - 0.01 && u < 0.9; t.material = m(lit ? (i === 3 || u > 0.79 ? '#ffffff' : c) : '#3a3d44'); t.scale.setScalar(u > 0.79 && u < 0.9 ? 1.5 : 1); });
  } };
}
// band gap: upright on the lower ledge, throat sac pumping; a weak flash does nothing, a strong one sends it to the top
function frogGap() {
  const G = new THREE.Group(), a = '#ff9a3c', b = '#c65a22', c = '#7a2f3f', st = '#4a6c9a';
  for (const [x, y, w] of [[0.6, 0.1, 1.2], [-0.72, 0.9, 1.05]]) { bx(G, st, w, 0.14, 0.7, x, y, 0); bx(G, '#9fd0ff', w, 0.04, 0.72, x, y + 0.08, 0); }
  const F = grp(G), B = grp(F, 0, 0.63, 0); B.scale.setScalar(1.5); ball(B, a, 0.23, -0.06, 0.02, 0, 1, 1.2, 1); spots(B, c, -0.14, 0.25);
  const hd = froghead(B, a, c, 0.23); hd.H.position.set(0.08, 0.34, 0);
  const sac = ball(B, '#fff0c2', 0.16, 0.2, 0.14, 0);
  const hind = [-1, 1].map((s) => { const g = grp(B, -0.14, -0.14, s * 0.21); const th = rod(g, b, [0, 0, 0], [0.22, 0.14, s * 0.1], 0.09, 0.07), sh = rod(g, a, [0.22, 0.14, s * 0.1], [0.02, -0.1, s * 0.15], 0.065, 0.045); for (const k of [-1, 0, 1]) ball(g, c, 0.04, 0.18, -0.11, s * 0.15 + k * 0.07); rod(g, a, [0.02, -0.1, s * 0.15], [0.17, -0.11, s * 0.15], 0.03); const long = grp(B, -0.1, -0.16, s * 0.15); rod(long, b, [0, 0, 0], [-0.08, -0.34, s * 0.06], 0.085, 0.06); rod(long, a, [-0.08, -0.34, s * 0.06], [-0.14, -0.66, s * 0.08], 0.055, 0.035); for (const k of [-1, 0, 1]) ball(long, c, 0.04, -0.14 + 0.03, -0.69, s * 0.08 + k * 0.07); return { g, long }; });
  for (const s of [-1, 1]) { rod(B, a, [0.1, 0.08, s * 0.17], [0.22, -0.2, s * 0.2], 0.055, 0.035); for (const k of [-1, 0, 1]) ball(B, c, 0.035, 0.27, -0.21, s * 0.2 + k * 0.06); }
  const flash = grp(G), core = glow(flash, '#ffffff', 0.11, 0, 0, 0); for (let i = 0; i < 6; i++) { const t = i * TAU / 6; const r = rod(flash, '#ffffff', [0.14 * cos(t), 0.14 * sin(t), 0], [0.27 * cos(t), 0.27 * sin(t), 0], 0.028); r.material = new THREE.MeshBasicMaterial({ color: '#ffffff' }); }
  const photon = glow(G, '#ffd23f', 0.09, 0, 0, 0);
  return { G, tick(u) {
    const weak = u > 0.08 && u < 0.24, strong = u > 0.34 && u < 0.46;
    flash.visible = weak || strong; const k = weak ? (u - 0.08) / 0.16 : (u - 0.34) / 0.12; flash.position.set(1.6 - 0.45 * k, 0.9, 0.1); flash.scale.setScalar(weak ? 0.42 : 1.15); flash.rotation.z = u * 20;
    const up = S(0.45, 0.56, u), down = S(0.76, 0.84, u), y = 0.8 * up - 0.8 * down; F.position.set(0.55 - 1.25 * S(0.55, 1, up) + 1.25 * S(0, 0.45, down), y + 0.35 * (sin(PI * up) + sin(PI * down)), 0);
    const air = max(sin(PI * S(0.45, 0.56, u)), sin(PI * down));
    hind.forEach((l) => { l.g.visible = air < 0.35; l.long.visible = air >= 0.35; });
    const pump = max(0, sin(u * TAU * 6)) * (air > 0.1 ? 0 : 1); sac.scale.setScalar(0.45 + 0.75 * pump);
    const sq = 0.3 * max(0, 1 - Math.abs(u - 0.85) / 0.04) + 0.12 * max(0, 1 - Math.abs(u - 0.25) / 0.03); F.scale.set(1 + sq * 0.6, 1 - sq, 1 + sq * 0.6);
    hd.H.rotation.z = weak ? 0.2 * sin(k * PI) : 0;
    const g = (u - 0.84) / 0.14; photon.visible = g > 0 && g < 1; photon.position.set(1.05 + 0.5 * max(0, g), 0.85 + 0.3 * sin(max(0, g) * 14) * 0.4, 0.25); photon.scale.setScalar(1.3 - 0.6 * max(0, g));
  } };
}

sketch('bat-bus-fabric', bat, 1.18, 0.84);
sketch('eels-bus-fabric', eelsLane, 1.2, 0.68);
sketch('eels-cmos', eelsRing, 1.08, 0.68);
sketch('centipede-bus-fabric', centiLane, 1.38, 0.28);
sketch('centipede-ept', centiNest, 1.08, 0.38);
sketch('centipede-rtl', milli, 1.05, 0.35);
sketch('barnacle-firmware', barnacle, 1.24, 0.02, 1);
sketch('frog-drivers', frogBounce, 1.2, 0.68);
sketch('frog-bandgap', frogGap, 1.45, 1.2);
