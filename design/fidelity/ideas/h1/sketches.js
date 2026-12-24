// Set h1: Cerberus, the dog at the gate of the underworld. Asleep he is an ordinary dog with one head. When something wants to pass, the two others come
// out of him glowing like iron from the forge, each head checks the visitor in its own way, and one no is enough: the gate of fire shuts behind him.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, INK, sketch } from '../lib/kit.js';
import { face, tick as yes, cross as no, pop, show } from '../lib/signs.js';
import { halo } from '../lib/fx.js';
const PI = Math.PI, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const keys = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const k = S(K[i - 1][0], K[i][0], t), a = K[i - 1][1], b = K[i][1]; return Array.isArray(a) ? L3(a, b, k) : L(a, b, k); } return K.at(-1)[1]; };
const UP = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3();
const link = (p, mat, top = 1) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(top, 1, 1, 12), mat); p.add(o); return o; };
const place = (o, a, b, r) => { A.set(...a); B.set(...b).sub(A); const n = max(1e-4, B.length()); o.position.copy(A).addScaledVector(B, 0.5); o.quaternion.setFromUnitVectors(UP, B.multiplyScalar(1 / n)); o.scale.set(r, n, r); };
const orb = (p, mat, r, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat); o.position.set(x, y, z); o.scale.set(sx, sy, sz); p.add(o); return o; };
const cone = (p, mat, r, h, x, y, z, n = 8) => { const o = new THREE.Mesh(new THREE.ConeGeometry(r, h, n), mat); o.position.set(x, y, z); p.add(o); return o; };
const plain = (c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide });
const HOT = ['#000000', '#a81c04', '#f25a0c', '#e8961e'].map((c) => new THREE.Color(c));
/** a coat that can glow: 0 = fur, 1 = straight from the forge */
const coat = (...cs) => { const M = cs.map((c) => m(c).clone()); const own = M.map((q) => q.color.clone()); return { M, heat: (h) => { const x = clamp(h) * 3, i = min(2, floor(x)); M.forEach((q, j) => q.color.copy(own[j]).multiplyScalar(1 - (cs[0] === BLACK[0] ? 0.92 : 0.62) * clamp(h * 2.2))); for (const q of M) q.emissive.copy(HOT[i]).lerp(HOT[i + 1], x - i); } }; };
const BLACK = ['#64558a', '#4b3f6c', '#9484b8'], WHITE = ['#f3ead6', '#cdbb9b', '#fffaf0'], RED = ['#d9583a', '#a53a28', '#f0925f'], AMBER = '#ffcf3f', SNAKE = '#7cc04e';

/** one dog's head, looking along +x; the middle of the skull is the origin */
function dogHead(p, cs) {
  const c = coat(...cs), g = grp(p), [fur, dark, pale] = c.M;
  orb(g, fur, 0.235, 0, 0, 0, 1.05, 0.98, 1); orb(g, pale, 0.14, 0.24, -0.035, 0, 1.55, 0.72, 0.95); add(g, new THREE.SphereGeometry(0.062, 10, 8), INK, 0.455, 0.02, 0);
  const jaw = grp(g, 0.06, -0.1, 0); orb(jaw, dark, 0.115, 0.2, -0.035, 0, 1.6, 0.5, 0.9); const mouth = orb(jaw, m('#7c1626'), 0.095, 0.2, 0.0, 0, 1.6, 0.45, 0.85);
  const fangs = [-1, 1].map((s) => { const o = cone(g, m('#fffbe8'), 0.034, 0.12, 0.39, -0.125, s * 0.07, 5); o.rotation.x = PI; return o; });
  const ears = [-1, 1].map((s) => { const e = grp(g, -0.05, 0.15, s * 0.15); const o = cone(e, dark, 0.1, 0.27, 0, 0.11, 0); o.scale.x = 0.6; return { e, s }; });
  const eyes = [-1, 1].map((s) => { const e = grp(g, 0.155, 0.075, s * 0.125); e.rotation.y = -s * 0.5; const w = orb(e, plain(AMBER), 0.084, 0, 0, 0, 0.7, 1, 1), q = orb(e, plain(INK), 0.04, 0.046, 0, 0, 0.7, 1.25, 1), lid = add(e, new THREE.BoxGeometry(0.03, 0.026, 0.12), INK, 0.05, -0.01, 0), brow = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, 0.16), dark); brow.position.set(0.05, 0.085, 0); e.add(brow); return { s, w, q, lid, brow }; });
  return { g, heat: c.heat, fur, dark, pose({ open = 1, big = 0, jaw: j = 0, ear = 0, cross: x = 0 }) {
    jaw.rotation.z = -0.75 * j; mouth.visible = j > 0.08; for (const f of fangs) f.visible = j > 0.2;
    for (const e of ears) e.e.rotation.set(e.s * L(0.2, 0.75, -min(0, ear)), 0, 0.25 - 0.75 * max(0, -ear) + 0.1 * ear);
    for (const e of eyes) { const o = open > 0.12; e.w.visible = e.q.visible = o; e.lid.visible = !o; const r = 1 + 0.3 * big; e.w.scale.set(0.7 * r, max(0.1, open) * r, r); e.q.scale.set(0.7, 1.25 * max(0.1, open), 1); e.q.position.x = 0.058 * r - 0.004; e.brow.rotation.x = -e.s * 0.5 * x; e.brow.position.y = 0.085 * (0.35 + 0.65 * open) + 0.055 * big - 0.03 * x; e.brow.visible = o; }
  } };
}

const T = 9.6;
const WAKE = 1.25, UPB = 1.5, UPE = 2.15, ASK = [3.05, 3.95, 4.85], ROAR = 5.7, QUIET = 7.35, DOWN = [8.15, 8.95];
function cerberus() {
  const Root = new THREE.Group(), G = grp(Root); G.rotation.y = 0.55; // stage: x is right on the screen, z toward the eye
  const YAW = 0.8, DX = -0.32, D = grp(G, DX, 0, 0); D.rotation.y = -YAW; // the dog looks along his own +x
  const inDog = ([x, y, z]) => { const X = x - DX, c = cos(YAW), s = sin(YAW); return [X * c + z * s, y, -X * s + z * c]; };
  const body = coat(...BLACK), [fur, dark] = body.M;
  const hips = orb(D, fur, 1), chest = orb(D, fur, 1), back = link(D, fur, 1);
  const legs = [-1, 1].map((s) => ({ s, sh: orb(D, fur, 0.17), up: link(D, fur, 0.85), el: orb(D, fur, 0.105), lo: link(D, fur, 0.9), paw: orb(D, dark, 0.125, 0, 0, 0, 1.35, 0.7, 1), thigh: orb(D, fur, 0.25), foot: orb(D, dark, 0.115, 0, 0, 0, 1.5, 0.7, 1) }));
  // three heads: black in the middle, white far side (right on the screen), red near side (left)
  const H = [[BLACK, 0], [WHITE, -1], [RED, 1]].map(([c, s]) => { const h = dogHead(D, c); return { ...h, s, n1: link(D, h.fur, 0.86), n2: link(D, h.fur, 0.86), j: orb(D, h.fur, 1), root: orb(D, h.fur, 1) }; });
  // the tail is a snake
  const N = 9, tail = Array.from({ length: N }, () => ({ l: link(D, m(SNAKE), 0.95), b: orb(D, m(SNAKE), 1) })), sh = grp(D); orb(sh, m(SNAKE), 0.095, 0.05, 0, 0, 1.45, 0.8, 1); for (const s of [-1, 1]) orb(sh, m(INK), 0.026, 0.1, 0.045, s * 0.06);
  // the visitor: a small soul
  const V = grp(G); V.userData.detached = true; const vb = grp(V); ball(vb, '#dff3ff', 0.15, 0, 0.17, 0, 1, 1.08, 1); const tip = add(vb, new THREE.ConeGeometry(0.115, 0.24, 10), '#dff3ff', -0.03, 0.36, 0); tip.rotation.z = 0.25;
  const ve = [-1, 1].map((s) => ball(vb, INK, 0.03, s * 0.055 - 0.05, 0.19, 0.135, 1, 1.5, 0.6)), vm = ball(vb, INK, 0.034, -0.05, 0.1, 0.14, 1, 1.1, 0.5);
  // what each head says
  const signs = [no, yes, yes].map((f, i) => { const q = face(Root, 0, 0, 0); const o = f(q, i ? '#7dff72' : '#ff4b3e', 1); o.traverse((x) => { if (x.isMesh) x.material = plain(i ? '#7dff72' : '#ff4b3e'); }); return { q, o }; });
  // the gate: tongues of fire along an arch behind him, from both feet up to the top
  const F = 17, fire = ['#ff5a14', '#ff9a1f', '#ffd84a'].map(plain), arch = grp(G, -0.14, 0, -0.97); arch.userData.detached = true;
  const flames = [-1, 1].flatMap((s) => Array.from({ length: F }, (_, i) => { const k = i / (F - 1), a = PI / 2 * k, g = grp(arch, s * 1.04 * cos(a), 0.02 + 1.79 * sin(a), 0); cone(g, fire[0], 0.13, 0.42, 0, 0.1, 0, 6); orb(g, fire[0], 0.13, 0, -0.1, 0); cone(g, fire[2], 0.07, 0.24, 0, 0.0, 0.12, 6); return { g, k, i, s, a }; }));
  const sparks = Array.from({ length: 14 }, (_, i) => { const g = grp(D); g.userData.detached = true; orb(g, fire[i % 3], 0.035); return { g, i, h: 1 + i % 2, a: i * 2.4 }; });
  return { G: Root, tick(u) {
    const t = (u % 1) * T;
    const sit = t < 5 ? S(UPB, UPE, t) + 0.07 * bump(t, UPE - 0.12, UPE + 0.3) : 1 - S(DOWN[0], DOWN[1], t), br = sin(TAU * t / T * 4);
    const roar = env(t, ROAR, ROAR + 0.16, QUIET - 0.35, QUIET), gather = bump(t, ROAR - 0.4, ROAR + 0.08), shake = roar * sin(t * 44) * 0.012;
    // body
    const hp = L3([-0.42, 0.27, 0], [-0.3, 0.34, 0], sit), cp = L3([0.14, 0.33, 0], [0.1, 0.86, 0], sit); cp[1] += 0.012 * br - 0.08 * gather + 0.03 * roar; cp[0] += -0.07 * gather + 0.07 * roar + shake;
    hips.position.set(...hp); hips.scale.set(0.3, 0.29, 0.31); chest.position.set(...cp); chest.scale.set(0.29, 0.31 + 0.01 * br, 0.32); place(back, hp, cp, 0.285);
    for (const q of legs) { const s = q.s, a = [cp[0] + 0.1, cp[1] - 0.06, s * 0.21], p = L3([0.74, 0.085, s * 0.17], [0.32, 0.085, s * 0.2], sit), e = L3([0.13, 0.12, s * 0.27], [0.24, 0.45, s * 0.22], sit); if (a[1] < 0.2) a[1] = 0.2; q.sh.position.set(...a); place(q.up, a, e, 0.12); q.el.position.set(...e); place(q.lo, e, [p[0] - 0.03, p[1], p[2]], 0.095); q.paw.position.set(...p);
      q.thigh.position.set(hp[0] + 0.12, 0.26, s * 0.25); q.thigh.scale.set(1.15, 1, 0.75); q.foot.position.set(hp[0] + 0.36, 0.08, s * 0.33); }
    // the visitor comes up out of the floor, hops nearer, is looked over, and is blown away
    const hop = 0.13 * (bump(t, 0.6, 0.95) + bump(t, 0.95, 1.3)), fly = clamp((t - ROAR - 0.02) / 0.8), vx = L(1.38, 1.06, S(0.6, 1.3, t)) + 0.02 * sin(t * 40) * env(t, 4.9, 5.2, ROAR, ROAR + 0.1), born = S(0.15, 0.5, t) * (1 - S(0.45, 1, fly));
    V.visible = born > 0.03; V.position.set(vx + 0.35 * fly, hop + 1.2 * fly * (1.25 - 0.5 * fly), 0.45); vb.scale.set(born * (1 + 0.12 * env(t, 4.6, 5.2, ROAR, ROAR + 0.1)), max(0.001, born) * (1 - 0.16 * env(t, 4.6, 5.2, ROAR, ROAR + 0.1)), born); vb.rotation.z = -7 * fly; vm.scale.setScalar(1 + 0.4 * S(5, 5.6, t)); const vis = inDog([vx, 0.25, 0.45]);
    // heads
    const say = [ASK[2], ASK[0], ASK[1]].map((a) => env(t, a - 0.28, a + 0.05, a + 0.42, a + 0.75));
    const both = S(UPE - 0.1, UPE + 0.4, t) * (1 - S(QUIET + 0.3, QUIET + 0.8, t));
    H.forEach((h, i) => { const s = h.s, side = i > 0;
      const g = side ? (t < 5 ? S(UPE - 0.2 + 0.18 * (i - 1), UPE + 0.45 + 0.18 * (i - 1), t) + 0.12 * bump(t, UPE + 0.25 + 0.18 * (i - 1), UPE + 0.7 + 0.18 * (i - 1)) : 1 - S(QUIET + 0.15 + 0.2 * (i - 1), QUIET + 0.6 + 0.2 * (i - 1), t)) : 1;
      const fresh = side ? (t < 5 ? 1 - S(UPE + 0.3 + 0.18 * (i - 1), UPE + 0.95 + 0.18 * (i - 1), t) : S(QUIET + 0.0 + 0.2 * (i - 1), QUIET + 0.3 + 0.2 * (i - 1), t)) : 0; h.heat(max(fresh, 0.42 * roar));
      const vb2 = g > 0.04; signs[i].o.visible = false; h.g.visible = h.n1.visible = h.n2.visible = h.j.visible = h.root.visible = vb2; if (!vb2) return;
      const root = [cp[0] + 0.05, cp[1] + 0.13 * sit, s * 0.13], up = [cp[0] + 0.24, cp[1] + (side ? 0.5 : L(0.62, 0.84, both)), s * 0.68], lie = [0.56, 0.43, 0];
      let hd = side ? L3(root, up, g) : L3(lie, up, sit); const w = say[i];
      const lean = i === 0 ? [0.2, -0.16, 0.2] : i === 1 ? [0.3, -0.16, -0.02] : [0.36, -0.27, -0.06]; hd = hd.map((v, k) => v + lean[k] * w); hd[0] += 0.13 * roar - 0.12 * gather * g + shake; hd[1] += 0.015 * sin(TAU * t / T * 5 + i * 2) * sit + 0.05 * gather * g; if (side) hd[2] += s * 0.07 * roar; else { hd[1] += 0.07 * roar; hd[2] += 0.12 * roar; } if (i === 1) { hd[2] -= 0.1 * say[0]; hd[1] += 0.06 * say[0]; }
      const mid = L3(root, hd, 0.5); mid[0] -= 0.07 * (side ? g : sit); mid[1] += 0.05; mid[2] += s * 0.07 * g;
      const r0 = L(0.2, side ? 0.17 : 0.215, side ? 1 : sit) * (side ? L(0.6, 1, g) : 1); h.root.position.set(...root); h.root.scale.setScalar(r0); place(h.n1, root, mid, r0); h.j.position.set(...mid); h.j.scale.setScalar(r0 * 0.86); place(h.n2, mid, hd, r0 * 0.86);
      // look at the visitor when it is near, else straight ahead
      const dx = vis[0] - hd[0], dy = vis[1] - hd[1], dz = vis[2] - hd[2], ya = Math.atan2(-dz, dx), pa = Math.atan2(dy, Math.hypot(dx, dz)), look = (side ? 1 : sit) * (t < 5 ? 1 : 1 - S(QUIET - 0.2, QUIET + 0.3, t));
      const care = max(0.12 + 0.75 * w, 0.45 * (1 - both) * (side ? 0 : 1), 0.45 * roar), yaw = L([-0.3 * both, 0.25, -0.75][i], ya, look * care), pit = L(L(0, -0.1, sit), i === 1 ? max(-0.42, pa) : pa, look * care) + 0.32 * roar + 0.15 * gather, sniff = i === 2 ? w * 0.05 * sin(t * 26) : 0;
      const nod = i ? 0.22 * bump(t, ASK[i - 1] + 0.28, ASK[i - 1] + 0.62) : 0, nay = i ? 0 : 0.3 * sin((t - ASK[2]) * 15) * env(t, ASK[2] + 0.1, ASK[2] + 0.2, ASK[2] + 0.55, ASK[2] + 0.7);
      h.g.position.set(...hd); h.g.rotation.set(i === 1 ? 0.3 * w : 0, yaw + nay, pit - nod + sniff, 'YZX'); h.g.scale.setScalar((side ? L(0.25, 1, S(0.1, 0.9, g)) : 1.06));
      const sleepy = side ? 0 : t < 5 ? 1 - S(WAKE, WAKE + 0.2, t) : S(8.55, 8.85, t), yawn = side ? 0 : env(t, 7.75, 8.0, 8.2, 8.5);
      h.pose({ open: (1 - sleepy) * (1 - 0.8 * yawn) * (i === 2 ? 1 - 0.55 * w : 1), big: i === 1 ? w : 0.25 * roar, jaw: max(roar, 0.65 * yawn), ear: sleepy ? -0.15 * sleepy + 0.5 * bump(t, 0.75, 1.0) + 0.5 * bump(t, 1.0, 1.25) : L(0.3, -1, roar), cross: max(roar, i === 0 ? env(t, ASK[2] - 0.2, ASK[2], QUIET, QUIET + 0.3) : 0) });
      // the answer hangs over the head that gave it
      const k = pop(i ? ASK[i - 1] + 0.3 : ASK[2] + 0.18, i ? ROAR + 0.12 : ROAR + 0.55, t, 0.16) * 0.36; const c = cos(YAW), q = sin(YAW), X = DX + hd[0] * c - hd[2] * q, Z = hd[0] * q + hd[2] * c; const S2 = signs[i], cx = X * cos(0.55) + Z * sin(0.55), cz = -X * sin(0.55) + Z * cos(0.55); S2.q.position.set(cx, hd[1] + 0.47, cz); show(S2.o, k);
    });
    body.heat(0.34 * roar);
    // the snake: lies along the floor, rises with him, hisses when he roars
    const base = [hp[0] - 0.22, hp[1] - 0.05, 0.05], pts = [base]; for (let i = 1; i <= N; i++) { const k = i / N, w = 0.1 * sin(k * 7 - t * TAU / T * 6) * k; pts.push(L3([base[0] - 0.5 * sin(k * 2.3), L(base[1], 0.07, S(0, 0.45, k)), 0.05 + 0.75 * k * k + w * 0.5], [base[0] - 0.3 * sin(k * 5.2) - 0.22 * k, base[1] + 0.95 * k * k + 0.08 * roar * k, 0.1 + 0.32 * k + w], clamp(sit))); }
    tail.forEach((q, i) => { const r = 0.082 - 0.022 * i / N; place(q.l, pts[i], pts[i + 1], r); q.b.position.set(...pts[i]); q.b.scale.setScalar(r); }); sh.position.set(...pts[N]); sh.rotation.set(0, L(1.2, -0.2, clamp(sit)) - 0.15, 0.15 * roar, 'YZX'); sh.scale.setScalar(1.1);
    // the gate of fire
    for (const f of flames) { const on = S(ROAR + 0.02 + 0.32 * f.k, ROAR + 0.16 + 0.32 * f.k, t) * (1 - S(QUIET - 0.5 + 0.4 * (1 - f.k), QUIET - 0.2 + 0.4 * (1 - f.k), t)), fl = 1 + 0.2 * sin(t * 17 + f.i * 2.1 + f.s); f.g.visible = on > 0.04; f.g.scale.set(on * (1 + 0.1 * sin(t * 13 + f.i)), max(0.001, on * fl), max(0.001, on)); f.g.rotation.z = -f.s * 0.35 * cos(f.a) * 0; }
    // sparks where the two heads go out
    for (const p of sparks) { const t0 = QUIET + 0.45 + 0.2 * (p.h - 1) + 0.03 * (p.i % 4), k = (t - t0) / 0.7, h = H[p.h]; p.g.visible = k > 0 && k < 1; if (p.g.visible) { p.g.position.set(cp[0] + 0.15 + 0.3 * k * cos(p.a), cp[1] + 0.35 + 0.75 * k, h.s * 0.25 + 0.3 * k * sin(p.a)); p.g.scale.setScalar(1 - k * k); } }
  }, post(c, u) { const t = u * T, k = env(t, ROAR, ROAR + 0.3, QUIET - 0.4, QUIET + 0.1); return k > 0.03 ? halo(c, '#ff7a1c', 2, 0.8 * k) : c; } };
}
sketch('cerberus-kernel-entry', cerberus, 1.42, 1.14, 0, T);
