// Set h21: the network cowboy. A network plug in a hat whose own cable is the lasso; whatever it fixes, the other end gives.
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, m, grp, add, ball, bx, INK, sketch } from '../lib/kit.js';
import { face, tick as check, pop, show } from '../lib/signs.js';
const PI = Math.PI, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k)), V3 = (a) => new THREE.Vector3(...a);
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const key = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return L(K[i - 1][1], K[i][1], S(K[i - 1][0], K[i][0], t)); return K.at(-1)[1]; };
const T = 9, HALF = 0.95, CY = 0.74, PY = 0.62, PZ = -0.55, PR = 0.085, JX = 0.46, LX = -0.6; // the pipe: its height, depth and thickness; where it is joined, and where it leaks
const JOIN = 2.72, SLAP1 = 3.12, POP1 = 4.75, SLAP2 = 5.95, POP2 = 8.2, CATCH = 1.9; // the end is back in place, first patch, the old patch gives, second patch, the first one gives
const PIPE = '#3d6fb8', RING = '#93a9d0', CABLE = '#46b36b', BOOT = '#8a5230', TAN = '#c98a45', PLASTER = '#f3c08e';

// a tube that is bent anew for every picture
const hose = (p, mat, r, n = 26) => { const o = new THREE.Mesh(new THREE.BufferGeometry(), mat); p.add(o); const f = (curve) => { o.geometry.dispose(); o.geometry = new THREE.TubeGeometry(curve, n, r, 8); }; f.mesh = o; return f; };
const bez = (a, b, c, d) => new THREE.CubicBezierCurve3(V3(a), V3(b), V3(c), V3(d));
// a sticking plaster: flat in the hand, bent round the pipe once it is on
function plaster(p, turn, r) {
  const g = grp(p), sh = new THREE.Shape(), l = 0.2, h = 0.062; sh.absarc(l - h, 0, h, -PI / 2, PI / 2); sh.absarc(-l + h, 0, h, PI / 2, PI * 1.5); sh.closePath();
  const pad = (w, q, c, d) => { const G = new THREE.PlaneGeometry(w, q, 14, 6), P = G.attributes.position; for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i); if (w > 0.3) { const e = max(0, Math.abs(x) - (l - h)); y *= Math.sqrt(max(0.02, 1 - (e / h) ** 2)); } const a = x * cos(turn) - y * sin(turn), b = x * sin(turn) + y * cos(turn); r ? P.setXYZ(i, a, (r + d) * sin(b / r + 0.25), (r + d) * cos(b / r + 0.25)) : P.setXYZ(i, a, b, d); } G.computeVertexNormals(); add(g, G, c); };
  pad(l * 2, h * 2, PLASTER, 0.012); pad(0.12, 0.09, '#fff0dc', 0.022); return g;
}
const hatOn = (p, M) => { const g = grp(p); g.userData.detached = true; const put = (geo, c, y) => { const o = new THREE.Mesh(geo, M(c)); o.position.y = y; g.add(o); }, b = new THREE.CylinderGeometry(0.36, 0.36, 0.035, 28, 3), P = b.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); P.setX(i, x * 1.12); P.setY(i, P.getY(i) + 1.1 * x * x - 0.35 * z * z); } b.computeVertexNormals(); put(b, TAN, 0);
  const c = new THREE.CylinderGeometry(0.17, 0.2, 0.24, 20, 4), Q = c.attributes.position; for (let i = 0; i < Q.count; i++) if (Q.getY(i) > 0.1) Q.setY(i, Q.getY(i) + 0.6 * Math.abs(Q.getX(i)) - 0.05); c.computeVertexNormals(); put(c, TAN, 0.13); put(new THREE.CylinderGeometry(0.198, 0.209, 0.055, 20), '#d8433b', 0.05); return g; };

// what the pipe carries, drawn in whole pixels
const px = ([x, y, z]) => [75 + (0.969 * x + 0.247 * z) * 60 / HALF, 60 - ((y - CY) * 0.993 - 0.12 * (-0.247 * x + 0.969 * z)) * 60 / HALF];
const GLYPH = { 0: ['111', '101', '101', '101', '111'], 1: ['010', '110', '010', '010', '111'], '>': ['100', '010', '001', '010', '100'], s: ['000', '011', '110', '011', '110'], h: ['100', '100', '110', '101', '101'], _: ['111', '111', '111', '111', '111'], n: ['00110', '00101', '00100', '11100', '11100'] };
const draw = (g, ch, x, y, z, col) => { x = Math.round(x); y = Math.round(y); const R = GLYPH[ch], w = R[0].length * z; if (x < 2 || y < 2 || x + w > W - 2 || y + 5 * z > H - 2) return; for (const [c, o] of [['#07080e', 1], [col, 0]]) { g.fillStyle = c; R.forEach((r, j) => [...r].forEach((b, i) => { if (b === '1') g.fillRect(x + i * z - o, y + j * z - o, z + 2 * o, z + 2 * o); })); } };
const rnd = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
const loose = (t) => t < JOIN || t >= POP2, leak = (t) => t >= POP1 && t < SLAP2; // is the end off; does the other hole leak

function cowboy() {
  const G = new THREE.Group();
  // its own paints: it is only there over the line, so when the line gives it turns to scan lines for a moment
  const ghost = { value: 0 }, own = new Map(), M = (c) => { if (!own.has(c)) { const q = new THREE.MeshToonMaterial({ color: c, gradientMap: m('#ffffff').gradientMap, side: THREE.DoubleSide }); q.onBeforeCompile = (s) => { s.uniforms.ghost = ghost; s.fragmentShader = 'uniform float ghost;\n' + s.fragmentShader.replace('#include <opaque_fragment>', 'if (ghost > 0.5) { if (mod(gl_FragCoord.y, 4.0) < 1.0) discard; float l = dot(outgoingLight, vec3(0.3, 0.59, 0.11)); outgoingLight = vec3(0.1, 0.5, 0.62) * (0.5 + 1.3 * l); }\n#include <opaque_fragment>'); }; own.set(c, q); } return own.get(c); };
  const me = (o, c) => { o.material = M(c); return o; };
  // the line: a fixed half, and a loose half that rears up like a calf on a rope
  const left = bez([-0.88, 0, PZ], [-0.88, 0.55, PZ], [-0.9, PY, PZ], [-0.74, PY, PZ]); hose(G, m(PIPE), PR)(left); const straight = add(G, new THREE.CylinderGeometry(PR, PR, JX + 0.76, 14), PIPE, (JX - 0.76) / 2, PY, PZ); straight.rotation.z = PI / 2;
  for (const x of [-0.88, 1.06]) { add(G, new THREE.CylinderGeometry(0.15, 0.17, 0.07, 18), RING, x, 0.035, PZ); }
  const collar = (p, x) => { const o = add(p, new THREE.CylinderGeometry(0.115, 0.115, 0.07, 18), RING, x, 0, 0); o.rotation.z = PI / 2; return o; }, hole = (p, x) => { const o = add(p, new THREE.CylinderGeometry(0.07, 0.07, 0.012, 16), INK, x, 0, 0); o.rotation.z = PI / 2; };
  const stub = grp(G, JX, PY, PZ); collar(stub, -0.035); hole(stub, 0.004); const arm = hose(G, m(PIPE), PR), tip = grp(G); tip.userData.detached = arm.mesh.userData.detached = true; collar(tip, -0.035); hole(tip, 0.004);
  const gash = ball(G, INK, 0.05, LX, PY + 0.075, PZ + 0.02, 1.3, 0.45, 0.9);
  // the patches: on the joint, on the hole, and an old one that has held so far
  const on1 = grp(G, JX, PY, PZ), p1 = [0.55, -0.55].map((a) => plaster(on1, a, 0.118)), on2 = grp(G, LX, PY, PZ), p2 = [0.55, -0.55].map((a) => plaster(on2, a, 0.098)); const old = grp(G, 0, 0, 0); on1.rotation.x = on2.rotation.x = -0.35;
  const fly = [0, 1].map(() => { const g = grp(G); g.userData.detached = true; plaster(g, 0.55, 0); plaster(g, -0.55, 0).position.z = 0.012; return g; });
  const flow = Array.from({ length: 5 }, () => ball(G, '#7fd4ff', 0.096, 0, 0, 0, 1.25, 1, 1)); for (const o of flow) o.userData.detached = true; // light inside the pipe
  // the cowboy
  const R = grp(G), B = grp(R), box = (c, w, h, d, x, y, z) => me(bx(B, c, w, h, d, x, y, z), c); box('#e6edf6', 0.42, 0.42, 0.28, 0, 0, 0); box('#b9c6d8', 0.16, 0.26, 0.05, 0, -0.02, -0.16); box('#5a6680', 0.36, 0.13, 0.012, 0, -0.13, 0.14); for (let i = 0; i < 6; i++) box('#f2c23c', 0.036, 0.13, 0.02, -0.15 + i * 0.06, -0.13, 0.15);
  const eyes = [-1, 1].map((s) => { const o = grp(B, s * 0.095, 0.075, 0.15); me(ball(o, '#ffffff', 0.074, 0, 0, 0, 1, 1.15, 0.6), '#ffffff'); const q = me(ball(o, INK, 0.041, 0, 0, 0.036, 1, 1.1, 0.5), INK); return { o, q, s }; }), mouth = me(ball(B, '#7a2436', 0.036, 0, -0.035, 0.14, 1, 1, 0.6), '#7a2436');
  const hat = hatOn(B, M); const cable = M(CABLE), arms = [-1, 1].map((s) => ({ s, line: hose(G, cable, 0.03, 12), hand: me(ball(G, '#fff', 0.056, 0, 0, 0), '#ffffff') })), legs = [-1, 1].map((s) => ({ s, line: hose(G, cable, 0.04, 8), foot: me(ball(G, BOOT, 0.075, 0, 0, 0, 1.45, 0.75, 1), BOOT), heel: me(bx(G, BOOT, 0.1, 0.09, 0.1, 0, 0, 0), BOOT) }));
  const tail = hose(G, cable, 0.024, 16), rope = hose(G, cable, 0.024, 16), ring = hose(G, cable, 0.024, 36), knot = me(ball(G, CABLE, 0.042, 0, 0, 0), CABLE), held = grp(G); plaster(held, 0.5, 0); held.userData.detached = true;
  const F = face(G, 0, 0, 0.3, 1), ok = check(F, '#6fdc6a', 0.34), O = { t: 0 };
  // the loose end: where it is and which way it points
  const end = (t) => { const w = TAU * t / T, calm = env(t, CATCH, CATCH + 0.1, JOIN, JOIN + 0.1), a = 1 - 0.55 * calm; let e = [0.72 + 0.13 * a * sin(w * 13) + 0.05 * calm * sin(w * 46), 1.02 + 0.08 * a * sin(w * 21 + 1), PZ], d = PI * 0.66 + 0.5 * a * sin(w * 13 + 0.9) + 0.12 * calm * sin(w * 46); const k = t < 5 ? S(2.25, JOIN, t) : 1 - (t < POP2 ? 0 : 1 - Math.exp(-9 * (t - POP2)) * cos((t - POP2) * 11)); e = L3(e, [JX, PY, PZ], k); d = L(d, PI, k); return { e, d, k, dir: [cos(d), sin(d), 0] }; };
  const rx = (t) => key(t, [[0, -0.12], [1.95, -0.12], [2.25, 0.02], [2.72, -0.1], [3.02, -0.05], [3.5, -0.05], [4.65, -0.12], [5.05, -0.12], [5.4, -0.2], [6.4, -0.2], [7.9, 0.1], [8.22, 0.1], [8.6, -0.12]]);
  return { G, tick(u) {
    const t = (u % 1) * T; O.t = t; // it is only there over the line: when that gives, so does the cowboy, for a moment
    const q = min(t >= POP1 ? t - POP1 : 9, t >= POP2 ? t - POP2 : 9), gn = floor(q * 60 / 5 + 1e-6); ghost.value = gn === 0 || gn === 2 ? 1 : 0; const x = rx(t) + (gn === 0 ? 0.05 : gn === 2 ? -0.06 : 0), v = (rx(min(T, t + 0.03)) - rx(max(0, t - 0.03))) / 0.06, E = end(t);
    // the line
    const strain = S(7.55, POP2, t) * (t < POP2 ? 1 : 0), strain2 = S(4.1, POP1, t) * (t < POP1 ? 1 : 0), shake = 0.012 * strain * sin(t * 60); const e = [E.e[0] + 0.03 * strain, E.e[1] + shake, PZ], back = (q) => [e[0] - E.dir[0] * q, e[1] - E.dir[1] * q, PZ];
    const curve = bez([1.06, 0.02, PZ], [1.06, L(0.45, 0.5, E.k), PZ], back(L(0.35, 0.42, E.k)), back(0.03)); arm(curve); tip.position.set(...e); tip.rotation.z = E.d;
    const joined = !loose(t); on1.visible = t >= SLAP1 && t < POP2; on1.scale.setScalar(1 + 0.35 * bump(t, SLAP1 - 0.05, SLAP1 + 0.2) + 0.12 * strain * (0.6 + 0.4 * sin(t * 40))); on2.visible = !leak(t); on2.scale.setScalar(1 + 0.35 * bump(t, SLAP2 - 0.05, SLAP2 + 0.2) + 0.14 * strain2 * (0.6 + 0.4 * sin(t * 40))); gash.visible = leak(t);
    fly.forEach((g, i) => { const q = t - (i ? POP2 : POP1), a = i ? [JX, PY, 0] : [LX, PY + 0.05, 0], vx = i ? -0.25 : 0.2; g.visible = q >= 0 && q < 0.75; g.position.set(a[0] + vx * q, max(0.03, a[1] + 2.6 * q - 5.2 * q * q), 0.1); g.rotation.z = q * 9; g.scale.setScalar(1 - S(0.5, 0.75, q) * 0.98); });
    // what goes through it, as long as it is whole
    flow.forEach((o, i) => { const f = 5 / T, s = (t * f + i / 5) % 1, sj = 0.62, tb = ((t - (s - sj) / f) % T + T) % T; let p; if (s < 0.2) p = left.getPoint(s / 0.2); else if (s < sj) p = V3([L(-0.74, JX - 0.05, (s - 0.2) / (sj - 0.2)), PY, PZ]); else p = curve.getPoint(1 - (s - sj) / (1 - sj)); const k = S(0, 0.05, s) * (1 - S(0.95, 1, s)); o.visible = k > 0.92 && (s < sj || !loose(tb)); o.position.copy(p); o.scale.set(max(0.05, 0.9 * k), max(0.05, k), max(0.05, k)); });
    // where the hands and the rope are
    const twirl = env(t, 0.05, 0.3, 1.5, 1.68) , ph = t * 2.7 * TAU, throwK = S(1.56, CATCH - 0.02, t), caught = t >= CATCH - 0.02 && t < 3.3, pull = env(t, CATCH, 2.1, 2.7, 2.95), heave = env(t, 2.2, 2.5, 2.7, 2.9), walk = clamp(Math.abs(v) / 0.1) * (1 - pull), glad = env(t, 3.35, 3.6, 4.55, 4.75) + env(t, 6.35, 6.6, 8.0, 8.2), shock = env(t, POP1, POP1 + 0.06, 5.05, 5.25) + env(t, POP2, POP2 + 0.06, 8.6, 8.85);
    const hit = bump(t, SLAP1 - 0.08, SLAP1 + 0.2) + bump(t, SLAP2 - 0.08, SLAP2 + 0.2), step = (x + 0.29) / 0.27 * TAU * 1.5 + (t > 6 ? 0 : 1);
    const yaw = key(t, [[0, 0.3], [1.4, 0.3], [1.9, 0.48], [3.3, 0.48], [3.6, -0.45], [4.7, -0.45], [5, -0.55], [6.2, -0.55], [6.6, 0.5], [8.2, 0.5], [8.7, 0.3], [9, 0.3]]), hop = 0.09 * (bump(t, POP1, POP1 + 0.3) + bump(t, POP2, POP2 + 0.35));
    const lean = 0.1 * bump(t, 1.35, 1.65) - 0.2 * bump(t, 1.6, 1.95) + 0.2 * pull + 0.14 * heave + 0.02 * pull * sin(t * 50) - 0.12 * bump(t, SLAP1 - 0.2, SLAP1 + 0.25) + 0.12 * bump(t, SLAP2 - 0.25, SLAP2 + 0.25) + 0.05 * walk * sin(step) + 0.05 * twirl * sin(ph) + 0.08 * shock;
    const by = 0.4 - 0.05 * pull + hop + 0.02 * walk * Math.abs(sin(step)) + 0.012 * twirl * cos(ph) + 0.006 * sin(u * TAU * 10); R.position.x = x; B.position.set(-0.1 * pull, by, 0); B.rotation.set(0, yaw, lean, 'ZYX'); const sq = 0.08 * hit - 0.05 * hop * 10; B.scale.set(1 + sq, 1 - sq, 1); B.updateMatrix(); const pt = (a, b, c) => { const q = new THREE.Vector3(a, b, c).applyMatrix4(B.matrix); return [q.x + x, q.y, q.z]; };
    // right hand: the rope. Left hand: the patch, out of the hat
    const shR = pt(0.21, -0.03, 0.02), shL = pt(-0.21, -0.03, 0.02), swing = 0.05 * walk * sin(step); let hR = [shR[0] + 0.1, shR[1] - 0.12, shR[2] + 0.12 + swing];
    hR = L3(hR, [x + 0.36 + 0.03 * cos(ph), 0.98 + 0.02 * sin(ph), 0.2], S(0, 0.25, t) * (1 - S(1.6, 1.8, t))); hR = L3(hR, [x + 0.34 - 0.06 * heave, 0.52, 0.12], env(t, 1.62, 1.85, 3.3, 3.5));
    const pick = (a) => env(t, a - 0.45, a - 0.28, a - 0.24, a - 0.14), put = (a) => env(t, a - 0.2, a, a + 0.12, a + 0.32), both = pull * (1 - S(2.55, 2.7, t)); let hL = [shL[0] - 0.09, shL[1] - 0.12, shL[2] + 0.1 - swing]; hL = L3(hL, [shL[0] - 0.16, shL[1] + 0.13, 0.12], shock * 0.9); hL = L3(hL, [hR[0] - 0.1, 0.5, 0.2], both);
    const brim = pt(-0.27, 0.3, 0.16), tipHat = env(t, 3.5, 3.65, 3.85, 4.05); hL = L3(hL, brim, max(pick(SLAP1), pick(SLAP2), tipHat)); hL = L3(hL, [JX - 0.03, PY - 0.01, PZ + 0.2], put(SLAP1)); hL[2] += 0.32 * bump(t, SLAP1 - 0.26, SLAP1 + 0.02) + 0.3 * bump(t, SLAP1 + 0.1, SLAP1 + 0.36); hL = L3(hL, [LX + 0.03, PY + 0.02, PZ + 0.17], put(SLAP2));
    for (const { s, line, hand } of arms) { const a = s > 0 ? shR : shL, h = s > 0 ? hR : hL; const mid = [(a[0] + h[0]) / 2 + 0.03 * s, (a[1] + h[1]) / 2 - 0.05, (a[2] + h[2]) / 2 + 0.05]; line(new THREE.QuadraticBezierCurve3(V3(a), V3(mid), V3(h))); hand.position.set(...h); }
    const hold = [SLAP1, SLAP2].map((a) => t > a - 0.3 && t < a ? S(a - 0.3, a - 0.22, t) : 0), hk = max(...hold); held.visible = hk > 0.02; held.scale.setScalar(max(0.01, hk)); held.position.set(hL[0], hL[1], hL[2] + 0.07);
    const lift = max(pick(SLAP1), pick(SLAP2)); hat.position.set(0.03 * lift, 0.225 + 0.09 * lift + 0.13 * bump(t, POP1, POP1 + 0.35) + 0.13 * bump(t, POP2, POP2 + 0.35), 0); hat.rotation.set(-0.06, 0, -0.22 * lift - 0.2 * tipHat + 0.04 * twirl * sin(ph));
    for (const { s, line, foot, heel } of legs) { const a = step + (s > 0 ? 0 : PI), dirn = Math.sign(v || 1), z = s * -0.02 + 0.03, fx = x + s * 0.115 + 0.05 * walk * cos(a) * dirn + pull * (s > 0 ? 0.1 : 0.02), fy = 0.055 + 0.06 * walk * max(0, sin(a)) + hop * 0.9 + 0.012 * twirl * max(0, s * sin(ph)), tw = yaw > 0 ? 1 : -1, look = clamp(Math.abs(yaw) / 0.3) * tw, hp = pt(s * 0.1, -0.19, 0); foot.position.set(fx + 0.035 * look, fy, z); heel.position.set(fx - 0.01 * look, fy + 0.02, z); foot.rotation.z = heel.rotation.z = 0.35 * pull * (s > 0 ? 1 : 0.6); line(new THREE.LineCurve3(V3(hp), V3([fx - 0.005 * look, fy + 0.03, z]))); }
    // the rope: out of its back, through the hand, round in a loop. Idle: a coil in the hand
    const coilC = [hR[0] + 0.02, hR[1] - 0.12, hR[2] + 0.03], over = [hR[0] + 0.05 * cos(ph), hR[1] + 0.2, hR[2] - 0.02], grab = back(0.12), up = S(0, 0.28, t); let C = L3(coilC, over, up), nrm = L3([0.25, 0.1, 1], [0.28 * sin(ph), 1, 0.62 + 0.15 * cos(ph)], up), rad = L(0.105, 0.27, up), sweep = 1;
    if (t > 1.56) { C = L3(over, grab, throwK); C[1] += 0.2 * sin(PI * throwK); C[2] += 0.12 * sin(PI * throwK); nrm = L3(nrm, E.dir, throwK); rad = L(0.27, 0.2, throwK) - 0.085 * S(CATCH - 0.04, CATCH + 0.12, t); }
    if (t > SLAP1 + 0.1) { sweep = 1 - S(SLAP1 + 0.1, SLAP1 + 0.32, t); if (t > 3.45) { C = coilC; nrm = [0.25, 0.1, 1]; rad = 0.105; sweep = S(3.5, 3.8, t); } }
    const N = V3(nrm).normalize(), Hv = V3(hR), Cv = V3(C), toH = Hv.clone().sub(Cv), e1 = (up > 0.02 && t < 1.56 ? new THREE.Vector3(cos(ph), 0, sin(ph)) : toH.clone()); e1.addScaledVector(N, -e1.dot(N)).normalize(); const e2 = N.clone().cross(e1), at = (a) => Cv.clone().addScaledVector(e1, rad * cos(a)).addScaledVector(e2, rad * sin(a)); let near = at(0); if (t > SLAP1 + 0.1 && t < 3.52) near = near.lerp(Hv, S(SLAP1 + 0.24, 3.44, t));
    const sag = 0.05 * (1 - pull) * (t > 1.56 ? 1 : 0), midR = Hv.clone().lerp(near, 0.5); midR.y -= sag; midR.z += 0.03; rope(new THREE.QuadraticBezierCurve3(Hv, midR, near.clone().add(new THREE.Vector3(0, 0.001, 0)))); knot.position.copy(near);
    const arc = new THREE.Curve(), sw = max(0.02, sweep) * TAU; arc.getPoint = (k, o = new THREE.Vector3()) => o.copy(sweep < 0.03 ? near.clone().addScaledVector(e2, 0.01 * k) : at(sw * k)); ring(arc);
    const b0 = pt(-0.05, -0.1, -0.15), b1 = pt(0.32, -0.3, -0.2); tail(bez(b0, b1, [L(b1[0], hR[0], 0.7), hR[1] - 0.18, L(b1[2], hR[2], 0.7)], hR));
    // face
    const look = [clamp(0.5 + yaw) * 2 - 1, twirl * 0.7 + 0.2 * pull], shut = max(bump(t, 0.4, 0.56), heave * 0.75, 0.3 * glad, bump(t, SLAP1 - 0.05, SLAP1 + 0.2), bump(t, SLAP2 - 0.05, SLAP2 + 0.2)), wide = 1 + 0.25 * shock; for (const { o, q } of eyes) { o.scale.set(wide, wide * (1 - 0.85 * shut), 1); q.position.set(0.024 * look[0], 0.028 * look[1], 0.038); }
    mouth.scale.set(0.9 + 0.5 * shock, 0.35 + 0.65 * glad + 1.0 * shock, 0.6); mouth.visible = true;
    const g1 = pop(SLAP1 + 0.12, 4.1, t / 1, 0.16), g2 = pop(SLAP2 + 0.12, 6.95, t, 0.16); show(ok, max(g1, g2)); F.position.set(t < 5 ? JX + 0.02 : LX, 1.02, 0);
  }, post(c) {
    const g = c.getContext('2d'), t = O.t, DT = 0.1, N = Math.round(T / DT);
    for (let k = 0; k < N; k++) { const born = k * DT, age = ((t - born) % T + T) % T, life = 0.62; if (age > life) continue; const ch = rnd(k, 2) < 0.5 ? '0' : '1', col = age > life - 0.14 ? '#3d8fc4' : '#8fe8ff'; let a = null;
      if (loose(born) && loose(t) || loose(born) && age < life && t < 5) { const E = end(born), stub = k % 3 === 0, d = stub ? [1, 0.1] : E.dir, s = stub ? 0.8 : 1.35, w = (rnd(k, 5) - 0.5) * 0.7, o = stub ? [JX, PY] : E.e; if (E.k < (stub ? 0.9 : 0.45)) a = [o[0] + (d[0] - d[1] * w) * s * age, o[1] + (d[1] + d[0] * w) * s * age - 1.9 * age * age, PZ + 0.1]; }
      if (leak(born)) a = [LX + (rnd(k, 6) - 0.55) * 0.75 * age, PY + 0.1 + (1.9 + 0.4 * rnd(k, 7)) * age - 2.3 * age * age, PZ + 0.1];
      if (a && !(Math.abs(a[0] - 0.05 - rx(t)) < 0.42 && a[1] < 1.02)) { const [x, y] = px(a); draw(g, ch, x - 1, y - 2, 1, col); } }
    // the command it types while the rope goes round
    if (t > 0.12 && t < 1.95) { const s = '>ssh', n = min(4, floor((t - 0.12) / 0.14) + 1); let X = 12; for (let i = 0; i < n; i++) { draw(g, s[i], X, 16, 2, '#8dff9a'); X += s[i] === '>' ? 11 : 8; } if (floor(t / 0.25) % 2 === 0) draw(g, '_', X, 16, 2, '#8dff9a'); }
    // whistling
    for (const [a, b, dir] of [[3.75, 4.65, -1], [6.75, 8.05, 1]]) for (let i = 0; a + i * 0.45 < b - 0.3; i++) { const q = (t - a - i * 0.45) / 0.8; if (q < 0 || q > 1 || t > b + 0.12) continue; const [x, y] = px([rx(a + i * 0.45) + dir * (0.42 + 0.12 * q), 0.72 + 0.42 * q, 0.1]); draw(g, 'n', x - 4 + 2 * sin(q * 7), y - 5, 2, '#ffe28a'); }
    return c; } };
}
const at = (s) => [0, 5, 10, 15].map((f) => (s + f / 60) / T);
sketch('cowboy-internet', cowboy, HALF, CY, 1, T, [...at(POP1), ...at(POP2)]);
