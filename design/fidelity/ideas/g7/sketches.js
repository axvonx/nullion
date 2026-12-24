// Set g7: four Virtual file system critters from e7, the same models, played quicker (owner, 2026-12-24). Written by cutting waits and repeats, then speeding up.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, bolt, outline, tick as tickSign, arrow, pop as popK, show as showK } from '../lib/signs.js';
// ---- shared
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
/** eased path through keys [u, value or [x,y,z]] */
const kf = (u, keys) => { let i = 0; while (i < keys.length - 2 && u >= keys[i + 1][0]) i++; const [a, va] = keys[i], [b, vb] = keys[i + 1], k = S(a, b, u); return Array.isArray(va) ? va.map((v, j) => L(v, vb[j], k)) : L(va, vb, k); };
const blink = (u, secs, ...at) => 1 - 0.9 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.1));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const len = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, len, 1); }
const pop = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const own = (o) => { o.material = o.material.clone(); return o; };
const C = (c) => new THREE.Color(c);
const loose = (g) => { g.userData.detached = true; return g; };
const stage = (yaw = -0.4) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return [G, R]; };
const ring = (p, c, R, r, x, y, z, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);
const eye = (p, x, y, z, r, white = PALE) => { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0); const q = ball(e, INK, r * 0.52, 0, 0, r * 0.66); e.userData.look = (dx, dy) => q.position.set(dx * r * 0.55, dy * r * 0.55, r * 0.68); return e; };
/** an eye that looks along +x */
const sideEye = (p, x, y, z, r) => { const w = grp(p, x, y, z); w.rotation.y = Math.PI / 2; return eye(w, 0, 0, 0, r); };
const PI = Math.PI, CAM = 0.55, PITCH = 0.32;
/** a group inside something turned by `yaw` that faces the viewer squarely */
const front = (p, x, y, z, yaw) => { const g = grp(p, x, y, z); g.rotation.set(-PITCH, CAM - yaw, 0, 'YXZ'); return g; };
const FONT = { l: '1 1 1 1 1', o: '000 111 101 101 111', s: '000 111 110 011 111', '+': '000 010 111 010 000', f: '011 010 111 010 010', u: '000 101 101 101 111', n: '000 111 101 101 101', d: '001 111 101 101 111', 0: '111 101 101 101 111', 1: '010 110 010 010 111', 2: '111 001 111 100 111', 3: '111 001 111 001 111', 4: '101 101 111 001 001', 5: '111 100 111 001 111', '-': '000 000 111 000 000', ' ': '0 0 0 0 0', B: '110 101 110 101 110', '#': '01010 11111 01010 11111 01010', ':': '0 1 0 1 0', '.': '0 0 0 0 1', a: '000 011 101 101 011', b: '100 110 101 101 110', e: '010 101 111 100 011', t: '010 111 010 010 011', x: '000 101 010 010 101', N: '1001 1101 1011 1001 1001', T: '111 010 010 010 010', F: '111 100 110 100 100', S: '111 100 111 001 111' };
/** letters built of blocks, middle at (x, y); userData.write(k) shows the first k of it, left to right */
function text(p, str, c, s, x = 0, y = 0, z = 0) {
  const g = grp(p, x, y, z), rows = [...str].map((ch) => FONT[ch].split(' ')), w = rows.reduce((n, r) => n + r[0].length + 1, -1), bits = []; let at = -w / 2;
  for (const r of rows) { r.forEach((line, j) => [...line].forEach((b, i) => { if (b === '1') bits.push([at + i, bx(g, c, s * 1.02, s * 1.02, 0.03, (at + i + 0.5) * s, (2 - j) * s, 0)]); })); at += r[0].length + 1; }
  bits.sort((a, b) => a[0] - b[0]); g.userData.write = (k) => bits.forEach(([, o], i) => { o.visible = i < k * bits.length; }); return g;
}
/** a folder standing on its bottom edge, w wide */
const folderOf = (p, back, frontC, w) => { const g = grp(p); g.scale.setScalar(w / 0.48); bx(g, back, 0.46, 0.34, 0.07, 0, 0.17, -0.04); bx(g, back, 0.2, 0.08, 0.07, -0.13, 0.37, -0.04); bx(g, '#fffdf2', 0.38, 0.28, 0.03, 0.01, 0.2, 0.01); bx(g, frontC, 0.48, 0.28, 0.06, 0, 0.14, 0.05); return g; };

/** the new loop (0..1) to the old story time: segments of [new seconds, old u from, old u to] */
const warp = (segs) => { const total = segs.reduce((n, s) => n + s[0], 0); return (v) => { let t = v * total; for (const [d, a, b] of segs) { if (t < d) return a + (b - a) * t / d; t -= d; } return segs[segs.length - 1][2]; }; };
const W_dangling = warp([[0.4, 0.02, 0.11], [1.0, 0.2, 0.42], [0.12, 0.45, 0.47], [0.5, 0.47, 0.55], [0.3, 0.65, 0.7], [0.45, 0.7, 0.79], [0.25, 0.79, 0.86], [0.8, 0.86, 0.98], [0.1, 0.98, 1.02]]);
const W_trolley = warp([[0.3, 0.11, 0.2], [1.45, 0.2, 0.46], [0.2, 0.46, 0.49], [0.2, 0.59, 0.62], [0.3, 0.62, 0.68], [1.45, 0.68, 0.94], [0.2, 0.94, 0.97]]);
const W_lostBox = warp([[0.2, 0.05, 0.085], [2.3, 0.085, 0.47], [1.45, 0.47, 0.72], [0.85, 0.72, 0.9], [0.55, 0.9, 1.0]]);
const W_treePot = warp([[0.65, 0.03, 0.17], [0.1, 0.17, 0.2], [0.8, 0.2, 0.36], [0.8, 0.36, 0.5], [0.3, 0.5, 0.6], [0.45, 0.6, 0.7], [0.15, 0.7, 0.76], [0.4, 0.76, 0.84], [0.1, 0.84, 0.87], [0.6, 0.87, 0.98]]);
function dangling() {
  const YAW = -0.3, [G, R] = stage(YAW), SH = '#6f8cf5', SQ = 0.72;
  const chalk = loose(grp(R, SQ, 0.012, 0.05)); for (const z of [-0.26, 0.26]) bx(chalk, PALE, 0.6, 0.02, 0.05, 0, 0, z); for (const x of [-0.3, 0.3]) bx(chalk, PALE, 0.05, 0.02, 0.52, x, 0, 0);
  const W = loose(grp(R, -0.2, 0, 0)), feet = [-0.15, 0.15].map((z) => ball(W, SH, 0.13, 0.05, 0.075, z, 1.35, 0.6, 0.9)), legs = feet.map(() => link(W, SH, 0.05)), hip = ball(W, SH, 0.13, 0, 0.35, 0);
  const N = 10, segs = Array.from({ length: N }, () => link(W, SH, 0.09)), joints = Array.from({ length: N + 1 }, () => ball(W, SH, 0.09, 0, 0, 0));
  const head = grp(W), hand = grp(head, 0.12, 0, 0); ball(hand, '#ffffff', 0.18, 0, 0, 0, 1, 1, 0.8); rod(hand, '#ffffff', [0.08, 0.04, 0], [0.48, 0.04, 0], 0.072); ball(hand, '#ffffff', 0.072, 0.48, 0.04, 0);
  for (const y of [-0.05, -0.13]) ball(hand, '#dcdce8', 0.074, 0.12 + y * 0.3, y, 0.03); ball(hand, '#ffffff', 0.064, 0.02, 0.16, 0.02, 1, 1.35, 1); ring(hand, '#c8c8d8', 0.11, 0.035, -0.14, 0, 0).rotation.y = PI / 2;
  const fo = loose(grp(R)); fo.rotation.y = 0.85; const f = folderOf(fo, '#d8942a', '#ffc94a', 0.56); f.position.y = 0.12; const ff = [-0.13, 0.13].map((x) => { const g = grp(fo, x, 0.14, 0); rod(g, '#8a5a2a', [0, 0.03, 0], [0, -0.09, 0], 0.03); ball(g, '#8a5a2a', 0.06, 0.02, -0.1, 0.02, 1.3, 0.6, 1.1); return g; });
  const q = face(G, 0, 0, 0); { const c = '#ffd23e'; q.userData.in = grp(q); tube(q.userData.in, c, [[-0.2, 0.22, 0], [-0.14, 0.42, 0], [0.04, 0.48, 0], [0.21, 0.38, 0], [0.2, 0.2, 0], [0.04, 0.07, 0], [0, -0.14, 0]], 0.09); for (const [x, y] of [[-0.2, 0.22], [0, -0.14]]) ball(q.userData.in, c, 0.09, x, y, 0); ball(q.userData.in, c, 0.115, 0, -0.42, 0); }
  return { G, tick(nt) { const u = W_dangling(nt) % 1; // nt: the new loop (idle motion runs on it), u: the story moment in the old one
    const br = sin(nt * TAU * 3), miss = bump(u, 0.47, 0.55) + bump(u, 0.55, 0.63), tap = 0.22 * (bump(u, 0.03, 0.1) + bump(u, 0.1, 0.17)) + miss, puzzle = env(u, 0.65, 0.69, 0.8, 0.85);
    hip.position.y = 0.34 + 0.01 * br; legs.forEach((l, i) => place(l, [0, hip.position.y, 0], [0.04, 0.09, i ? 0.15 : -0.15]));
    const hx = 0.36 + 0.24 * tap, hy = 1.14 + 0.02 * br - 0.55 * tap + 0.05 * puzzle, p = [[0, 0.34, 0], [-0.5 + 0.1 * tap, 1.15, 0], [-0.05 + 0.1 * tap, hy + 0.34, 0], [hx, hy, 0]];
    const at = (t) => [0, 1, 2].map((i) => (1 - t) ** 3 * p[0][i] + 3 * (1 - t) ** 2 * t * p[1][i] + 3 * (1 - t) * t * t * p[2][i] + t ** 3 * p[3][i]);
    for (let i = 0; i <= N; i++) { joints[i].position.set(...at(i / N)); if (i < N) place(segs[i], at(i / N), at((i + 1) / N)); }
    head.position.set(hx, hy, 0); head.rotation.z = -0.95 - 0.3 * tap + 0.12 * puzzle * sin(nt * TAU * 9);
    // the folder walks off the square, and at the end walks back on
    const go = S(0.2, 0.42, u) - S(0.86, 0.98, u), step = sin((u < 0.6 ? go : -go) * 5 * PI) * (go > 0.001 && go < 0.999 ? 1 : 0);
    fo.position.set(SQ + 0.78 * go, 0.03 + 0.05 * Math.abs(step), 0.05 + 0.1 * go); fo.rotation.z = 0.09 * step; ff.forEach((g, i) => { g.rotation.z = (i ? 0.6 : -0.6) * step; }); showK(fo, 1 - S(0.8, 1, go));
    R.updateMatrixWorld(true); q.position.copy(R.localToWorld(new THREE.Vector3(SQ + 0.42, 0.84 + 0.02 * sin(nt * TAU * 5), 0.1))); q.userData.in.scale.setScalar(0.7); showK(q, popK(0.65, 0.84, u));
  } };
}
sketch('dangling-shadow-userspace--fix', dangling, 1.12, 0.78, 0, 3.92);

function trolley() {
  const YAW = -0.55, [G, R] = stage(YAW), OR = '#ff8a2a', OD = '#c05a1a'; R.position.x = 0.14;
  const NZ = -0.68, WZ = 0.66, NG = 0.3, WG = 0.62, K = 1.35, KIND = [[NZ, NG, '#ffd23a', '#8a6420', 'ext4'], [WZ, WG, '#4a9cff', '#2a4a8a', 'NTFS']];
  for (const [z, g, c, , name] of KIND) { for (const s of [-1, 1]) bx(R, c, 1.95, 0.08, 0.09, 0, 0.08, z + s * g);
    const b = loose(front(R, 1.2, 0.26, z, YAW)); bx(b, c, 0.92, 0.36, 0.05, 0, 0, 0); text(b, name, '#151a30', 0.0495, 0, 0, 0.03); }
  const sleepers = KIND.flatMap(([z, g, , d]) => Array.from({ length: 6 }, (_, i) => ({ i, o: loose(bx(R, d, 0.13, 0.04, g * 2 + 0.24, 0, 0.02, z)) })));
  const P = loose(grp(R)); P.scale.setScalar(K);
  const body = grp(P, 0, 0.42, 0); bx(body, OR, 0.86, 0.36, 0.42, 0, 0.14, 0); bx(body, OD, 0.9, 0.08, 0.46, 0, -0.04, 0); bx(body, '#20303c', 0.04, 0.17, 0.36, 0.44, 0.17, 0);
  const es = [-0.11, 0.11].map((z) => sideEye(body, 0.47, 0.19, z, 0.095));
  const axles = [-0.3, 0.3].map((x) => { const rodg = link(P, '#d8dce8', 0.065), strut = link(P, '#d8dce8', 0.06), wheels = [-1, 1].map((s) => { const w = grp(P), spin = grp(w); add(spin, new THREE.CylinderGeometry(0.2, 0.2, 0.1, 18), '#343844').rotation.x = PI / 2; bx(spin, '#d8dce8', 0.27, 0.05, 0.12, 0, 0, 0); return { w, spin, s }; }); return { x, rodg, strut, wheels }; });
  const sizers = [-1, 1].map((s) => { const g = loose(grp(R)), a = loose(grp(g)); a.rotation.y = -s * PI / 2; arrow(a, '#7dfce8', 0.56); return { g, a, s }; });
  return { G, tick(nt) { const u = W_trolley(nt) % 1; // nt: the new loop (idle motion runs on it), u: the story moment in the old one
    const a = S(0.2, 0.34, u), b = S(0.68, 0.82, u), over = a - b, z = L(NZ, WZ, over), hop = 0.75 * (sin(PI * a) + sin(PI * b));
    const gauge = L(NG / K, WG / K, S(0.27, 0.35, u) - S(0.75, 0.83, u)), click = bump(u, 0.32, 0.4) + bump(u, 0.8, 0.88), crouch = bump(u, 0.14, 0.22) + bump(u, 0.33, 0.39) + bump(u, 0.62, 0.7) + bump(u, 0.81, 0.87);
    P.position.set(0.12, max(0, hop) * 0.75 - 0.03, z);
    body.position.y = 0.42 - 0.08 * crouch + 0.012 * sin(nt * TAU * 13); body.rotation.x = 0.06 * click * sin(nt * TAU * 19);
    axles.forEach((ax) => { place(ax.rodg, [ax.x, 0.31, -gauge], [ax.x, 0.31, gauge]); place(ax.strut, [ax.x, 0.31, 0], [ax.x, body.position.y, 0]); ax.wheels.forEach((w) => { w.w.position.set(ax.x, 0.31, w.s * gauge); w.spin.rotation.z = -nt * TAU * 7; }); });
    sleepers.forEach(({ i, o }) => { const x = (((i * 0.36 - nt * 0.36 * 15) % 2.16) + 2.16) % 2.16 - 1.08; o.position.x = x; pop(o, min(1, max(0, (0.96 - Math.abs(x)) * 6))); });
    es.forEach((e) => { e.scale.y = blink(nt, 4.1, 0.1, 0.6); e.userData.look(0, -0.6 * (sin(PI * a) + sin(PI * b))); });
    const wide = popK(0.24, 0.46, u), slim = popK(0.72, 0.94, u), go = wide ? S(0.27, 0.38, u) : S(0.75, 0.86, u);
    sizers.forEach(({ g, a: q, s }) => { g.position.set(0.12, P.position.y + 1.42, z + s * (wide ? L(0.3, 0.58, go) : L(0.62, 0.34, go))); q.rotation.y = (wide ? -s : s) * PI / 2; showK(g, wide || slim); });
  } };
}
sketch('gauge-crab-kernel-vfs--fix', trolley, 1.48, 0.86, 0, 4.1);

function lostBox() {
  const YAW = 0.42, [G, R] = stage(YAW), WD = '#c08a50', WD2 = '#8f6236', CX = -0.62, TOP = 1.1, BW = 1.94; R.position.x = 0.07;
  const box = loose(grp(R, CX, 0, 0)); bx(box, WD, BW, 0.92, 0.07, 0, 0.64, 0.36); bx(box, WD2, BW, 0.92, 0.07, 0, 0.64, -0.36); for (const k of [-1, 1]) bx(box, WD2, 0.07, 0.92, 0.72, k * (BW / 2 - 0.035), 0.64, 0); bx(box, '#4a3224', BW - 0.1, 0.06, 0.7, 0, 0.22, 0); bx(box, WD2, BW + 0.06, 0.07, 0.12, 0, TOP - 0.02, 0.37);
  for (const x of [-0.55, 0.55]) { rod(box, WD2, [x, 0.06, 0.1], [x, 0.22, 0.1], 0.08); ball(box, '#5a3c26', 0.14, x, 0.07, 0.16, 1.2, 0.5, 1.4); }
  const es = [-0.17, 0.17].map((x) => eye(box, x, 0.86, 0.4, 0.135)); bx(box, '#f4eee0', 1.8, 0.35, 0.03, 0, 0.45, 0.405); text(box, 'lost+found', '#1c2140', 0.045, 0, 0.45, 0.425);
  const pageOf = () => { const g = loose(front(R, 0, 0, 0, YAW)); bx(g, '#fbf8ee', 0.76, 0.84, 0.03, 0, 0, 0); for (const y of [-0.06, -0.17, -0.28]) bx(g, '#a9b4d0', 0.54, 0.04, 0.04, 0, y, 0); return g; };
  const label = (p, str, w, y = 0) => { const g = grp(p, 0, y, 0.035); bx(g, '#ffd84a', w, 0.31, 0.03, 0, 0, 0); text(g, str, '#1c2140', 0.045, 0, 0, 0.025); return g; };
  const old = pageOf(); label(old, '#11', 0.62, 0.23); old.position.set(CX - 0.45, TOP - 0.03, -0.08);
  const pg = pageOf(), gap = grp(pg); for (const y of [0.09, 0.35]) bx(gap, '#7d86a6', 0.6, 0.025, 0.04, 0, y, 0); for (const x of [-0.3, 0.3]) bx(gap, '#7d86a6', 0.025, 0.285, 0.04, x, 0.22, 0);
  const name = loose(front(R, 0, 0, 0, YAW)); label(name, 'a.txt', 0.86); const num = loose(front(R, 0, 0, 0, YAW)); label(num, '#12', 0.62);
  const zap = face(G, 0, 0, 0); bolt(zap, '#fff06a', 0.8);
  const arm = loose(grp(R)), a1 = link(arm, WD2, 0.06), a2 = link(arm, WD2, 0.052), el = ball(arm, WD2, 0.07, 0, 0, 0), mitt = ball(arm, '#f4eee0', 0.105, 0, 0, 0), v = new THREE.Vector3();
  return { G, tick(nt) { const u = W_lostBox(nt) % 1; // nt: the new loop (idle motion runs on it), u: the story moment in the old one
    const br = sin(nt * TAU * 3), HIT = 0.13, FL = [1.0, 0.44, 0.25], SLOT = [CX + 0.42, TOP - 0.03, -0.02];
    let p = kf(u, [[0, FL], [0.47, FL], [0.56, [0.9, 1.72, 0.1]], [0.64, [SLOT[0], 1.72, SLOT[2]]], [0.72, SLOT], [0.85, SLOT], [0.9, [SLOT[0], TOP - 0.45, SLOT[2]]]]); const fresh = u > 0.905; if (fresh) p = [FL[0], FL[1] + 1.1 * (1 - S(0.91, 0.99, u)), FL[2]];
    pg.position.set(...p); pg.rotation.z = 0.07 * sin(nt * 138) * env(u, HIT, HIT + 0.01, HIT + 0.02, HIT + 0.08); showK(pg, fresh ? S(0.91, 0.95, u) : u < 0.902 ? 1 : 0); R.updateMatrixWorld(true);
    const spot = (y, z) => { pg.localToWorld(v.set(0, y, z)); R.worldToLocal(v); return [v.x, v.y, v.z]; }, on = spot(0.23, 0.01), size = pg.scale.x;
    // lightning knocks the name off; it falls away and is gone
    const f = fresh ? 0 : min(1, max(0, (u - HIT) / 0.14)); name.position.set(on[0] + 0.12 * f, on[1] + 0.5 * sin(PI * min(1, f * 0.9)) * (1 - f) - 0.55 * f * f, on[2] + 0.35 * f); name.rotation.z = -1.3 * f; showK(name, fresh ? size : 1 - S(0.65, 1, f));
    R.updateMatrixWorld(true); zap.position.copy(R.localToWorld(v.set(1.02, 1.32, 0.45))); showK(zap, popK(0.085, 0.2, u, 0.03));
    // the hand fetches a number out of the box, sticks it where the name was, and drops the page in
    const IN = [0.02, 0.92, 0.05], UPP = [0.1, 1.5, 0.15], go = S(0.36, 0.43, u), carry = L3(L3(IN, UPP, S(0.3, 0.36, u)), on, go); if (go < 1) carry[2] += 0.15 * sin(PI * go);
    num.position.set(...(go < 1 ? carry : on)); showK(num, u > 0.28 && u < 0.902 ? 1 : 0);
    const grip = [p[0] + 0.2, p[1] + 0.45, p[2] - 0.2], rest = [0.47, 0.46 + 0.02 * br, 0.2]; let h = L3(rest, UPP, S(0.2, 0.25, u)); h = L3(h, IN, S(0.25, 0.29, u)); if (u >= 0.3) h = [carry[0] - 0.3, carry[1] - 0.12, carry[2] + 0.06];
    h = L3(h, grip, S(0.44, 0.475, u)); h = L3(h, [0.42, 1.55, 0.3], S(0.74, 0.8, u)); h = L3(h, rest, S(0.8, 0.88, u));
    const sh = [CX + BW / 2 + 0.02, 0.78, 0.1], e = L3(sh, h, 0.5); e[0] += 0.18 * S(0.7, 0, Math.abs(h[0] - 0.4)); e[1] += 0.06; e[2] -= 0.12 * S(0.43, 0.475, u) * (1 - S(0.8, 0.88, u)); place(a1, sh, e); place(a2, e, h); el.position.set(...e); mitt.position.set(...h);
    es.forEach((q) => { const near = p[0] > 0.6 ? 1 : 0; q.userData.look(near ? 0.8 : L(0.8, 0.1, S(0.56, 0.64, u)), near ? -0.25 : 0.8 * env(u, 0.55, 0.6, 0.86, 0.9)); q.scale.y = blink(nt, 5.35, 0.03, 0.78) * (1 + 0.18 * env(u, HIT, HIT + 0.02, 0.2, 0.25)); });
  } };
}
sketch('lost-found-sack-kernel-vfs--fix', lostBox, 1.35, 1.0, 0, 5.35);

function treePot() {
  const YAW = 0.35, [G, R] = stage(YAW), CLAY = '#d8784a', CD = '#a8502c', BARK = '#8a6248', B2 = '#7a5540', SX = 0.05, SY = 0.62; R.position.x = -0.07;
  // the big tree: trunk, crown of yellow folders, and one low branch sawn off flat
  const big = grp(R, 1.2, 0, -0.25); rod(big, B2, [0, 0, 0], [0.02, 1.7, 0], 0.24, 0.13); rod(big, B2, [0, 0, 0], [0, 0.16, 0], 0.36, 0.23);
  tube(big, B2, [[0, 0.3, 0.02], [-0.45, 0.34, 0.12], [-0.95, 0.36, 0.22], [-1.15, 0.46, 0.25]], 0.13); rod(R, B2, [SX, 0.36, 0], [SX, SY - 0.03, 0], 0.2, 0.27); rod(R, '#e2c490', [SX, SY - 0.03, 0], [SX, SY, 0], 0.27);
  const leaf = (p, x, y, z, a, b, w) => { const g = front(p, x, y, z, YAW); const f = folderOf(g, a, b, w); f.position.y = -w * 0.38; return g; };
  const crown = [[-0.36, 1.66, 0.1], [-0.36, 2.2, 0.0], [0.08, 2.42, 0.05], [0.46, 2.1, 0], [0.42, 1.62, 0.12], [0.02, 1.98, 0.2]].map(([x, y, z]) => { rod(big, B2, [0.02, 1.45, 0], [x, y, z - 0.06], 0.06, 0.035); return leaf(big, x, y, z, '#d8942a', '#ffc94a', 0.42); });
  const P = loose(grp(R)), feet = [-0.15, 0.15].map((x) => ball(P, '#5a3424', 0.115, x, 0.065, 0.08, 1.15, 0.55, 1.3)), pot = grp(P, 0, 0.12, 0);
  add(pot, new THREE.CylinderGeometry(0.36, 0.26, 0.46, 18), CLAY, 0, 0.23, 0); rod(pot, CD, [0, 0.44, 0], [0, 0.54, 0], 0.41); rod(pot, '#4a3024', [0, 0.53, 0], [0, 0.555, 0], 0.34);
  const eyes = [-0.13, 0.13].map((x) => eye(pot, x, 0.24, 0.28, 0.1)), trunk = grp(pot, 0, 0.54, 0); rod(trunk, BARK, [0, 0, 0], [0, 0.6, 0], 0.07, 0.05);
  const branches = [[-1, 0.2, 1.15, 0.5], [1, 0.26, 1.1, 0.48], [-1, 0.44, 0.6, 0.52], [1, 0.5, 0.55, 0.5]].map(([k, y, tilt, len], i) => { const g = grp(trunk, 0, y, 0); const wood = rod(g, BARK, [0, 0, 0], [0, len, 0], 0.035, 0.028); const tip = grp(g, 0, len, 0.05 + 0.02 * i), sq = grp(tip); sq.rotation.set(-PITCH, CAM - YAW, 0, 'YXZ'); const f = folderOf(sq, '#2f7fe0', '#5cb0ff', 0.4); f.position.y = -0.15; return { g, k, tilt, tip, len, wood }; });
  return { G, tick(nt) { const u = W_treePot(nt) % 1; // nt: the new loop (idle motion runs on it), u: the story moment in the old one
    const br = sin(nt * TAU * 3), x = kf(u, [[0, -1.25], [0.03, -1.25], [0.17, -0.72], [0.2, -0.72], [0.31, SX], [0.74, SX], [0.84, -0.72], [0.87, -0.72], [0.98, -1.25], [1, -1.25]]);
    const walk = env(u, 0.02, 0.05, 0.15, 0.18) + env(u, 0.86, 0.89, 0.96, 0.99), step = sin(nt * TAU * 14) * walk, up = S(0.2, 0.31, u), dn = S(0.74, 0.84, u), y = SY * (up - dn) + 0.34 * (sin(PI * up) + sin(PI * dn));
    const squat = bump(u, 0.16, 0.22) + bump(u, 0.3, 0.36) + bump(u, 0.7, 0.76) + bump(u, 0.83, 0.89);
    P.position.set(x, y, 0); feet.forEach((f, i) => { f.position.y = 0.065 + 0.12 * max(0, i ? step : -step); });
    pot.position.y = 0.12 + 0.04 * Math.abs(step) - 0.05 * env(u, 0.33, 0.37, 0.68, 0.72); pot.rotation.z = 0.08 * step; pot.scale.set(1 + 0.08 * squat, 1 - 0.1 * squat + 0.01 * br, 1 + 0.08 * squat);
    trunk.rotation.z = -0.06 * step; crown.forEach((c, i) => { c.rotation.z = 0.05 * sin(nt * TAU + i) + 0.16 * bump(u, 0.31, 0.4) * sin(nt * TAU * 13 + i); }); // the big tree feels it land
    branches.forEach((b, i) => { const o = S(0.37 + 0.025 * i, 0.47 + 0.025 * i, u) * (1 - S(0.61, 0.69, u)), len = L(0.5, 1, o); b.g.rotation.z = -b.k * L(0.12, b.tilt, o); b.wood.scale.y = len; b.wood.position.y = b.len * len / 2; b.tip.position.y = b.len * len; b.tip.rotation.z = -b.g.rotation.z + 0.04 * sin(nt * TAU * 2 + i); b.tip.scale.setScalar(L(0.42, 1, o) + 0.12 * bump(u, 0.46 + 0.02 * i, 0.55 + 0.02 * i)); });
    eyes.forEach((e) => { const happy = env(u, 0.5, 0.54, 0.6, 0.64); e.scale.y = blink(nt, 4.35, 0.1, 0.8) * (1 - 0.8 * happy); e.userData.look(0.7 * env(u, 0.03, 0.07, 0.28, 0.33) - 0.7 * env(u, 0.72, 0.76, 0.94, 0.98), 0.6 * env(u, 0.36, 0.4, 0.46, 0.5)); });
  } };
}
sketch('mount-pot-kernel-vfs--fix', treePot, 1.52, 1.34, 0, 4.35);

