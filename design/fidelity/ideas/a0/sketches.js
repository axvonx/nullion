// The first five ideas (coordinator). The worked example for the others.
import { THREE, W, H, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
// ---- 1. hermit crab: the same crab, a different shell per layer. Faces +x.
const SHELLS = {
  window(s) { bx(s, '#4a78c8', 0.95, 0.85, 0.5, 0, 0.45, 0); bx(s, '#e8edf5', 0.83, 0.56, 0.54, 0, 0.36, 0); bx(s, '#2f5597', 0.95, 0.15, 0.56, 0, 0.8, 0); for (const [i, c] of ['#e0604f', '#e6b84a', '#6cc06a'].entries()) bx(s, c, 0.09, 0.08, 0.6, -0.36 + i * 0.14, 0.8, 0); for (const y of [0.48, 0.34, 0.22]) bx(s, '#8fa3c4', 0.55, 0.05, 0.57, -0.08, y, 0); },
  container(s) { bx(s, '#3f8a5c', 1.05, 0.72, 0.66, 0, 0.4, 0); for (let i = 0; i < 6; i++) bx(s, '#2d6a45', 0.07, 0.6, 0.71, -0.42 + i * 0.165, 0.4, 0); for (const y of [0.06, 0.76]) bx(s, '#8d9a94', 1.1, 0.08, 0.72, 0, y, 0); bx(s, PALE, 0.3, 0.17, 0.74, 0, 0.45, 0); },
  page(s) { for (let i = 0; i < 4; i++) { const q = bx(s, i % 2 ? '#d9cfae' : '#f0e8cc', 0.92, 0.14, 0.7, (i % 2) * 0.04, 0.12 + i * 0.16, 0); q.rotation.y = (i - 1.5) * 0.09; } const top = grp(s, 0.04, 0.68, 0); top.rotation.y = 0.13; for (let a = -1; a <= 1; a++) { bx(top, '#5c8f96', 0.05, 0.05, 0.6, a * 0.24, 0, 0); bx(top, '#5c8f96', 0.8, 0.05, 0.05, 0, 0.005, a * 0.2); } },
  guest(s) { bx(s, '#9aa39a', 0.8, 0.8, 0.72, 0, 0.46, 0); bx(s, '#12241a', 0.6, 0.52, 0.75, 0, 0.5, 0); const z = 0.385; bx(s, '#5fd38a', 0.3, 0.14, 0.02, 0, 0.42, z); for (const a of [-0.09, 0.09]) { bx(s, '#5fd38a', 0.04, 0.16, 0.02, a, 0.54, z); bx(s, '#c8ffd8', 0.09, 0.08, 0.03, a, 0.63, z); } for (const a of [-0.21, 0.21]) bx(s, '#5fd38a', 0.09, 0.09, 0.02, a, 0.46, z); bx(s, '#6d756d', 0.5, 0.08, 0.5, 0, 0.04, 0); },
  nested(s) { bx(s, '#c69a3e', 0.44, 0.4, 0.4, 0, 0.42, 0); bx(s, '#7e5c1e', 0.46, 0.06, 0.42, 0, 0.42, 0); const e = 0.42, y0 = 0.05, y1 = 0.85; for (const x of [-e, e]) for (const z of [-0.34, 0.34]) rod(s, '#7fc4cf', [x, y0, z], [x, y1, z], 0.045); for (const y of [y0, y1]) { for (const z of [-0.34, 0.34]) rod(s, '#7fc4cf', [-e - 0.03, y, z], [e + 0.03, y, z], 0.045); for (const x of [-e, e]) rod(s, '#7fc4cf', [x, y, -0.34], [x, y, 0.34], 0.045); } bx(s, '#4d8c98', 0.84, 0.05, 0.68, 0, 0.05, 0); rod(s, '#7fc4cf', [0, 0.05, 0], [0, 0.25, 0], 0.05); },
};
function hermit(kind) {
  const G = new THREE.Group(), C = grp(G), c1 = '#c4567c', c2 = '#8e3a60', c3 = '#e88aa0';
  const sh = grp(G, -0.42, 0.2, 0); SHELLS[kind](sh); const [mx, mw] = { window: [0.485, 0.4], container: [0.54, 0.5], page: [0.5, 0.5], guest: [0.41, 0.5] }[kind] ?? []; if (mx) bx(sh, '#15101c', 0.05, 0.5, mw, mx, 0.32, 0); // the way in
  const B = grp(C, 0.2, 0.3, 0); ball(B, c1, 0.26, 0, 0, 0, 1.25, 0.8, 1); ball(B, c2, 0.2, -0.3, 0.02, 0, 1.3, 0.9, 1);
  const eyes = [-1, 1].map((s) => { rod(B, c1, [0.16, 0.1, s * 0.1], [0.24, 0.4, s * 0.13], 0.035); ball(B, PALE, 0.085, 0.25, 0.44, s * 0.13); return ball(B, INK, 0.055, 0.31, 0.45, s * 0.14); });
  const feel = [-1, 1].map((s) => { const f = grp(B, 0.24, 0.1, s * 0.05); for (let i = 0; i < 6; i++) ball(f, c3, 0.032 - i * 0.002, 0.06 + i * 0.075, 0.05 + 0.12 * sin(i * 0.55), s * (0.02 + i * 0.05)); return f; });
  const claw = (s, k) => { const g = grp(B, 0.18, -0.06, s * 0.2); rod(g, c2, [0, 0, 0], [0.2, -0.04, s * 0.1], 0.06); const h = grp(g, 0.26, -0.03, s * 0.12); ball(h, c1, 0.15 * k, 0, 0, 0, 1.2, 0.9, 0.7); rod(h, c3, [0.1 * k, 0.05 * k, 0], [0.36 * k, 0.1 * k, 0], 0.07 * k, 0.02); const j = grp(h, 0.1 * k, -0.05 * k, 0); rod(j, c3, [0, 0, 0], [0.24 * k, 0, 0], 0.055 * k, 0.015); return { g, j }; };
  const cl = [claw(1, 1.25), claw(-1, 0.75)];
  const legs = []; for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const g = grp(B, -0.02 - i * 0.17, -0.04, s * 0.18); rod(g, c1, [0, 0, 0], [0.03, 0.1, s * 0.2], 0.05); rod(g, c2, [0.03, 0.1, s * 0.2], [0.06, -0.24, s * 0.32], 0.05, 0.02); legs.push([g, i * 2 + (s > 0 ? 1 : 0)]); }
  return { G, tick(u) { // walk, a fright into the shell, a peep, out
    const tuck = S(0.5, 0.56, u) * (1 - 0.35 * S(0.68, 0.72, u)) * (1 - S(0.82, 0.92, u)), w = u < 0.5 ? sin(u * TAU * 4) : 0;
    B.position.x = 0.2 - 0.5 * tuck; const k = 1 - 0.25 * tuck; B.scale.set(k, k, k * (1 - 0.5 * tuck)); legs.forEach(([g]) => { g.visible = tuck < 0.3; }); sh.position.y = 0.2 - 0.18 * S(0.52, 0.6, u) * (1 - S(0.84, 0.92, u)) + 0.02 * w; sh.rotation.z = 0.05 * w;
    legs.forEach(([g, i]) => { g.rotation.y = 0.28 * (u < 0.5 ? sin(u * TAU * 4 + i * 1.6) : 0); }); feel.forEach((f, i) => { f.rotation.z = 0.25 * sin(u * TAU * 3 + i * 2); }); cl.forEach(({ g, j }, i) => { g.rotation.z = 0.12 * sin(u * TAU * 2 + i); j.rotation.z = -0.3 - 0.25 * sin(u * TAU * 4 + i); });
  } };
}
// ---- 2. rabbit: one becomes two becomes three, the oldest fades to an outline and goes
function bunny() {
  const G = new THREE.Group(), R = grp(G), a = '#e6e2ee', b = '#b9b0cf', p = '#e79ab0';
  ball(R, a, 0.36, -0.12, 0.36, 0, 1.12, 0.95, 0.85); ball(R, b, 0.24, -0.2, 0.26, 0.2, 1.1, 1, 0.6); ball(R, b, 0.24, -0.2, 0.26, -0.2, 1.1, 1, 0.6); ball(R, a, 0.25, 0.14, 0.5, 0, 0.9, 1.2, 0.8);
  const H = grp(R, 0.26, 0.82, 0); ball(H, a, 0.22, 0, 0, 0, 1.15, 0.95, 0.9); ball(H, a, 0.12, 0.17, -0.05, 0); ball(H, p, 0.045, 0.28, -0.02, 0);
  for (const s of [-1, 1]) { ball(H, INK, 0.055, 0.12, 0.05, s * 0.165); }
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.16, s * 0.09); ball(e, a, 0.09, 0, 0.27, 0, 0.6, 3.2, 1); ball(e, p, 0.06, 0.035, 0.27, 0, 0.5, 3.3, 0.9); return e; });
  for (const s of [-1, 1]) { rod(R, a, [0.2, 0.4, s * 0.12], [0.3, 0.05, s * 0.13], 0.07, 0.055); ball(R, a, 0.08, 0.34, 0.05, s * 0.13, 1.5, 0.7, 1); ball(R, b, 0.09, 0, 0.06, s * 0.24, 2.4, 0.7, 1); }
  ball(R, '#ffffff', 0.13, -0.52, 0.34, 0);
  return { G, R, H, ears };
}
function rabbit() {
  const G = new THREE.Group(), N = [0, 1, 2].map(() => { const b = bunny(); G.add(b.G); return b; });
  const spots = [[0, 0], [1.25, 0.1], [-1.25, 0.1]], T0 = [0, 0.22, 0.5];
  return { G, tick(u) { N.forEach((b, i) => {
    const k = S(T0[i], T0[i] + 0.13, u), from = i === 0 ? spots[0] : spots[0], hop = i ? sin(Math.PI * k) * 0.75 : 0, squash = i === 0 ? 0.16 * (sin(Math.PI * S(0.14, 0.24, u)) + sin(Math.PI * S(0.42, 0.52, u))) : 0;
    b.G.visible = i === 0 || k > 0.02; b.G.position.set(from[0] + (spots[i][0] - from[0]) * k, hop, from[1] + (spots[i][1] - from[1]) * k);
    const out = i ? 1 - S(0.86, 0.96, u) : 1; b.G.scale.set((1 + squash * 0.7) * out || 1e-3, (1 - squash) * out || 1e-3, (1 + squash) * out || 1e-3);
    b.ears.forEach((e, s) => { e.rotation.z = 0.28 + 0.12 * sin(u * TAU * 2 + s * 2 + i) + 0.5 * (hop > 0.05 ? 1 : 0); e.rotation.x = (s ? 1 : -1) * 0.16; }); b.H.rotation.z = 0.06 * sin(u * TAU * 3 + i);
  }); } };
}
// ---- 3. boot: it lifts itself off the floor by its own laces
function boot() {
  const G = new THREE.Group(), B = grp(G), a = '#8c4a34', b = '#5e2e24', sole = '#2b2230', l = '#e8c868';
  const s = new THREE.Shape(); s.moveTo(-0.42, 0); s.lineTo(0.62, 0); s.quadraticCurveTo(0.78, 0.04, 0.74, 0.22); s.quadraticCurveTo(0.66, 0.42, 0.36, 0.44); s.quadraticCurveTo(0.14, 0.5, 0.1, 0.74); s.lineTo(0.14, 1.12); s.quadraticCurveTo(-0.12, 1.02, -0.42, 1.16); s.quadraticCurveTo(-0.34, 0.6, -0.42, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.09, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0.1, -0.15); add(B, g, a);
  bx(B, sole, 1.16, 0.1, 0.5, 0.13, 0.05, 0); bx(B, sole, 0.34, 0.12, 0.48, -0.28, -0.03, 0);
  const col = add(B, new THREE.TorusGeometry(0.24, 0.07, 8, 16), b, -0.14, 1.2, 0); col.rotation.x = Math.PI / 2; col.scale.set(1.25, 1, 1);
  const hole = add(B, new THREE.CylinderGeometry(0.25, 0.25, 0.05, 16), INK, -0.14, 1.215, 0); hole.scale.set(1.2, 1, 0.95);
  const E = grp(B, -0.02, 1.47, 0); const shade = add(G, new THREE.CylinderGeometry(0.62, 0.62, 0.02, 24), '#141724', 0.13, 0, 0); const eyes = [-1, 1].map((k) => { const e = ball(E, '#fff3c0', 0.14, 0, 0, k * 0.15); const q = ball(e, INK, 0.07, 0.09, 0.01, k * 0.02); return e; });
  for (let i = 0; i < 4; i++) { const y = 0.6 + i * 0.15, x = 0.29 - i * 0.055 - (i ? 0.03 : -0.06); rod(B, l, [x, y, -0.17], [x + 0.01, y + 0.05, 0.17], 0.028); }
  const arms = [-1, 1].map((k) => { const h = grp(G); return { k, h, o: null }; });
  return { G, tick(u) {
    const pull = S(0.1, 0.4, u) * (1 - S(0.62, 0.68, u)), hang = pull > 0.9 ? 0.03 * sin(u * TAU * 6) : 0, y = 0.36 * pull + hang, land = S(0.66, 0.69, u) * (1 - S(0.72, 0.82, u));
    B.position.y = 0.09 + y; B.rotation.z = 0.16 * pull + 0.05 * sin(u * TAU * 5) * pull; B.scale.set(1 + 0.06 * land, 1 - 0.1 * land, 1);
    shade.scale.set(1.15 - 0.35 * pull, 1, 0.6 - 0.2 * pull); for (const e of eyes) e.scale.y = pull > 0.2 ? 0.55 : 1;
    for (const A of arms) { A.h.clear(); const X = -0.02 - 0.16 * pull, Y = B.position.y, up = 1.28 + 0.62 * pull, z = A.k * 0.24; // each lace: out of the top eyelet, up, bent over itself, gripping the pull-loop
      tube(A.h, l, [[0.12, Y + 1.02, A.k * 0.16], [0.42 - 0.2 * pull, Y + 1.0 + 0.4 * pull, z * 1.9], [0.0, Y + up - 0.25 * pull, z * 2.3], [X - 0.16, Y + 1.2 + 0.1 * pull, z * 1.5]], 0.035); ball(A.h, '#fff0b0', 0.06, X - 0.16, Y + 1.2 + 0.1 * pull, z * 1.5); }
  } };
}
// ---- 4. lattice looper: a chain of atoms; the hump travels, the chain stays one length
function looper() {
  const G = new THREE.Group(), n = 9, P = '#4fc3a8', Q = '#7a6fd6', bs = [], links = grp(G), N = grp(G);
  for (const x of [-1.5, -0.75, 0, 0.75, 1.5]) for (const z of [-0.7, 0, 0.7]) ball(N, '#59648c', 0.07, x, 0, z);
  for (const z of [-0.7, 0, 0.7]) rod(N, '#3c4566', [-1.5, 0, z], [1.5, 0, z], 0.025); for (const x of [-1.5, -0.75, 0, 0.75, 1.5]) rod(N, '#3c4566', [x, 0, -0.7], [x, 0, 0.7], 0.02);
  for (let i = 0; i < n; i++) bs.push(ball(G, i === n - 1 ? '#f0b35a' : i % 2 ? P : Q, i === n - 1 ? 0.2 : 0.155, 0, 0, 0));
  const face = grp(G); for (const s of [-1, 1]) { ball(face, INK, 0.05, 0.16, 0.07, s * 0.09); const h = [0.02, 0.17, s * 0.07], t = [0.1, 0.34, s * 0.13]; rod(face, '#f0b35a', h, t, 0.022); ball(face, '#ffe2a8', 0.04, ...t); }
  return { G, tick(u) { // two looper steps: the tail is drawn up into a loop, then the head reaches out
    const step = (u * 2) % 1, went = u * 1.5, base = 0.75 * floor(u * 2) - went + 0.1; N.position.x = -(went % 0.75) + 0.375; const // the ground slides by, so it really travels
      pull = S(0, 0.42, step), reach = S(0.5, 0.92, step), L = 1.5, tail = base - L / 2 + 0.75 * pull * 1, head = base + L / 2 + 0.75 * reach, span = head - tail;
    let lo = 0, hi = 2; const len = (h) => { let d = 0, a = [0, 0]; for (let i = 1; i <= 60; i++) { const f = i / 60, q = [span * f, h * sin(Math.PI * f) ** 2]; d += Math.hypot(q[0] - a[0], q[1] - a[1]); a = q; } return d; };
    for (let k = 0; k < 22; k++) { const h = (lo + hi) / 2; if (len(h) < L * 1.0) lo = h; else hi = h; } const h = lo;
    const pts = []; let d = 0, a = [0, 0], j = 1; pts.push(a); const tot = len(h); for (let i = 1; i <= 240 && j < n; i++) { const f = i / 240, q = [span * f, h * sin(Math.PI * f) ** 2]; d += Math.hypot(q[0] - a[0], q[1] - a[1]); a = q; if (d >= (tot * j) / (n - 1) - 1e-4 || i === 240) { pts.push(q); j++; } } while (pts.length < n) pts.push([span, 0]);
    links.clear(); bs.forEach((b, i) => { b.position.set(tail + pts[i][0], 0.24 + pts[i][1], 0); if (i) rod(links, '#c9cfe6', b.position.toArray(), bs[i - 1].position.toArray(), 0.04); }); face.position.copy(bs[n - 1].position);
  } };
}
// ---- 5. gecko on a wall (the wall is the picture plane), head to the right
function gecko(kind) {
  const G = new THREE.Group(), a = '#3cc3cf', b = '#22808f', p = '#e04fa8', q = '#f6a6d6';
  const wall = bx(G, '#262b3c', 3.3, 2.1, 0.08, 0, 0, -0.1); for (const [x, y, w, h] of [[-0.9, 0.72, 1.5, 0.05], [0.9, -0.75, 1.5, 0.05], [1.35, 0.2, 0.05, 1.5], [-1.4, -0.3, 0.05, 1.2]]) bx(G, '#4a4f78', w, h, 0.03, x, y, -0.05);
  const B = grp(G, 0.15, 0, 0.12); ball(B, a, 0.24, 0, 0, 0, 1.9, 0.95, 0.6); ball(B, a, 0.2, 0.4, 0, 0, 1.2, 0.9, 0.65); for (const [x, y] of [[-0.25, 0.08], [0, -0.07], [0.22, 0.09], [-0.1, 0.12]]) ball(B, p, 0.055, x, y, 0.125, 1, 1, 0.5);
  const H = grp(B, 0.68, 0, 0.02); ball(H, a, 0.2, 0, 0, 0, 1.35, 1, 0.65); ball(H, a, 0.12, 0.2, 0, 0, 1.2, 1, 0.7); for (const s of [-1, 1]) { ball(H, '#ffe07a', 0.085, 0.04, s * 0.14, 0.08); ball(H, INK, 0.045, 0.06, s * 0.15, 0.15, 0.6, 1.4, 1); }
  const legs = [[0.34, 1], [0.34, -1], [-0.3, 1], [-0.3, -1]].map(([x, s], i) => { const g = grp(B, x, s * 0.14, -0.02), f = x > 0 ? 1 : -1; rod(g, a, [0, 0, 0], [0.1 * f, s * 0.26, 0.02], 0.07); rod(g, b, [0.1 * f, s * 0.26, 0.02], [0.24 * f, s * 0.42, -0.02], 0.06, 0.045); for (let k = -1.5; k <= 1.5; k++) { const an = s * (0.9 + k * 0.5) * 1, ex = 0.24 * f + cos(an) * 0.17 * f, ey = s * 0.42 + sin(an) * 0.17; rod(g, b, [0.24 * f, s * 0.42, -0.02], [ex, ey, -0.02], 0.025); ball(g, q, 0.05, ex, ey, -0.02, 1, 1, 0.5); } return { g, s, ph: (i === 0 || i === 3) ? 0 : Math.PI }; });
  const mk = (n) => { const T = new THREE.Group(), seg = []; if (kind === 'card') { const c = grp(T, -0.5, 0, 0); bx(c, '#2f7d5a', 0.62, 0.42, 0.07, -0.42, 0, 0); bx(c, '#1c2030', 0.2, 0.2, 0.05, -0.36, 0.03, 0.05); for (let i = 0; i < 5; i++) bx(c, '#f0c75a', 0.13, 0.05, 0.09, -0.06, -0.16 + i * 0.08, 0); bx(c, '#c9cfd8', 0.05, 0.5, 0.1, -0.74, 0, 0); T.card = c; } for (let i = 0; i < n; i++) seg.push(ball(T, i % 2 ? p : a, 0.135 * (1 - i / (n + 1.5)), 0, 0, 0, 1.15, 1, 0.8)); if (kind === 'card') seg.forEach((q, i) => { if (i > 0) T.remove(q); }); return { T, seg }; };
  const tail = mk(9), loose = mk(9), stub = mk(9); B.add(tail.T, stub.T); G.add(loose.T); const seat = (t, amp, u, k = 1) => t.seg.forEach((s, i) => s.position.set(-0.46 - i * 0.105 * k, amp * (i / 8) * sin(u * TAU * 3 - i * 0.6), 0));
  return { G, tick(u) {
    const off = u > 0.4 && u < 0.97, w = u < 0.36 ? sin(u * TAU * 7) : 0, dash = S(0.38, 0.46, u) * (1 - S(0.84, 1, u));
    B.position.x = 0.05 + 0.46 * dash; B.rotation.z = 0.07 * w; legs.forEach((l) => { l.g.rotation.z = 0.25 * (u < 0.36 ? sin(u * TAU * 7 + l.ph) : u < 0.5 && u > 0.4 ? sin(u * TAU * 16 + l.ph) : 0); });
    tail.T.visible = !off; seat(tail, 0.18, u); const grow = S(0.62, 0.96, u); stub.T.visible = off && grow > 0.03; stub.T.scale.setScalar(1); stub.seg.forEach((s, i) => { s.visible = grow * 9 > i; s.position.set(-0.46 - i * 0.105 * grow, 0.18 * (i / 8) * sin(u * TAU * 3 - i * 0.6), 0); s.scale.set(1.15 * grow, grow, 0.8 * grow); });
    loose.T.visible = off && u < 0.8; const f = S(0.4, 0.8, u); if (kind === 'card') { tail.T.card.rotation.z = 0.08 * sin(u * TAU * 3); stub.T.card.scale.setScalar(max(0.01, grow)); loose.T.rotation.z = -0.5 * f; } loose.T.position.set(0.05, -0.55 * f * f, 0.12); loose.seg.forEach((s, i) => s.position.set(-0.46 - i * 0.105, (0.12 + 0.12 * (1 - f)) * sin(u * TAU * 14 - i * 0.9), 0));
  } };
}
// ---- the other forms: no creature is the same in two layers
function rabbitQueue() { // three in a line, one hop at a time, left to right
  const G = new THREE.Group(), N = [-1.25, 0, 1.25].map((x) => { const b = bunny(); G.add(b.G); b.x = x; return b; });
  const sign = bx(G, '#d9b44a', 0.62, 0.05, 0.62, 0, 0.0, 0);
  return { G, tick(u) { N.forEach((b, i) => { const k = (u * 3 - i + 3) % 3, h = k < 1 ? sin(Math.PI * S(0.1, 0.9, k)) : 0, sq = k > 0.9 && k < 1.2 ? 0.14 : 0; b.G.position.set(b.x, 0.03 + h * 0.8, 0); b.G.scale.set(1 + sq * 0.6, 1 - sq, 1 + sq * 0.6); b.ears.forEach((e, s) => { e.rotation.z = 0.25 + 0.6 * h; e.rotation.x = (s ? 1 : -1) * 0.16; }); }); sign.position.x = N[floor(u * 3) % 3].x; } };
}
function bootee() { // squat and wide: it strains, and manages a hop
  const b = boot(), G = new THREE.Group(), Q = grp(G); Q.add(b.G); Q.scale.set(1.12, 0.62, 1.3); b.G.traverse((o) => { if (o.material && o.material.color.getHexString() === '8c4a34') o.material = m('#4f7a5a'); else if (o.material && o.material.color.getHexString() === '5e2e24') o.material = m('#2f4d3a'); }); bx(b.G.children[0], '#2f4d3a', 0.42, 0.24, 0.5, 0.52, 0.18, 0);
  return { G, tick(u) { const v = (u * 2) % 1; b.tick(0.1 + 0.62 * (v < 0.5 ? S(0, 0.5, v) * 0.45 : 0.45 + S(0.5, 0.7, v) * 0.55)); Q.rotation.z = 0.05 * sin(u * TAU * 8) * (v < 0.5 ? 1 : 0); } };
}
function looperClimb() { // the same chain up a post of the lattice
  const l = looper(), G = new THREE.Group(), Q = grp(G, 0.25, 1, 0); Q.add(l.G); Q.rotation.z = Math.PI / 2; for (const o of l.G.children[1].children) if (Math.abs(o.position.z) > 0.1) o.visible = false;
  return { G, tick: l.tick };
}
function geckoWire() { // an emulated device: only the outline of one
  const g = gecko(), line = new THREE.LineBasicMaterial({ color: '#6fe08f' }), swap = []; g.G.traverse((o) => { if (o.isMesh) swap.push(o); });
  for (const o of swap) { const q = o.geometry.parameters, small = o.geometry.type === 'SphereGeometry' && q.radius < 0.07; if (o.position.z === -0.1 && o.geometry.type === 'BoxGeometry') { o.material = m('#10201a'); continue; } if (small) { o.material = new THREE.MeshBasicMaterial({ visible: false }); continue; } const geo = o.geometry.type === 'SphereGeometry' ? new THREE.SphereGeometry(q.radius, 6, 4) : o.geometry; const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 1), line); o.material = new THREE.MeshBasicMaterial({ visible: false }); o.add(e); }
  return g;
}
for (const [id, a] of Object.entries({ 'hermit-window': [() => hermit('window')], 'hermit-container': [() => hermit('container')], 'hermit-page': [() => hermit('page')], 'hermit-guest': [() => hermit('guest')], 'hermit-nested': [() => hermit('nested')], rabbit: [rabbit, 1.7, 0.7], boot: [boot, 1.45, 1.05], looper: [looper, 1.75, 0.4], gecko: [gecko, 1.45, 0, 1], 'rabbit-queue': [rabbitQueue, 1.7, 0.8], 'boot-small': [bootee, 1.2, 0.6], 'looper-climb': [looperClimb, 2.15, 1.0], 'gecko-card': [() => gecko('card'), 1.45, 0, 1], 'gecko-wire': [geckoWire, 1.45, 0, 1] })) sketch(id, ...a);
