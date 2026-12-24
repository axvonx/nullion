// Set h10: the letter that turns round at 500 miles, and the purse that is 42 KB until somebody opens it.
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, INK, sketch } from '../lib/kit.js';
const PI = Math.PI, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0), arc = (p) => 4 * p * (1 - p);
const key = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return L(K[i - 1][1], K[i][1], S(K[i - 1][0], K[i][0], t)); return K.at(-1)[1]; };
const free = (o) => { o.userData.detached = true; return o; }, vis = (o, k) => { o.visible = k > 0.02; o.scale.setScalar(max(1e-3, k)); };
const UP = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3();
const link = (o, a, b) => { A.set(...a); B.set(...b).sub(A); const l = max(1e-3, B.length()); o.position.copy(A).addScaledVector(B, 0.5); o.scale.y = l; o.quaternion.setFromUnitVectors(UP, B.multiplyScalar(1 / l)); };
const bone = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
const glowMat = (c) => new THREE.MeshToonMaterial({ color: c, gradientMap: m('#ffffff').gradientMap, side: THREE.DoubleSide, emissive: '#000000' });
const basic = (c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide });
const poly = (p, mat, P, d, z) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(P.map(([x, y]) => new THREE.Vector2(x, y))), { depth: d, bevelEnabled: false }); const o = new THREE.Mesh(g, mat); o.position.z = z; p.add(o); return o; };
const FONT = { 0: '010101101101010', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100110001110', 6: '111100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001111', '.': '000000000000010', K: '101101110101101', M: '101111111101101', G: '111100101101111', T: '111010010010010', P: '111101111100100', B: '110101110101110', m: '000000111111101', i: '010000010010010', ' ': '000000000000000' };
const cells = (s) => { const o = []; let x = 0; for (const c of s) { const w = c === ' ' ? 2 : c === '.' || c === 'i' ? 3 : 4; [...FONT[c]].forEach((b, i) => { if (b === '1') o.push([x + i % 3 - (w === 3 ? 1 : 0), floor(i / 3)]); }); x += w; } return [o, x - 1]; };

// ================= the letter. It runs at the speed of light, and the time it is given is up after 500 miles
const LT = 9.2, HOME = -0.84, STOP = -0.06, LINE = STOP + 0.36;
const RUN1 = [0.5, 1.15], WALK1 = [2.95, 4.05], RUN2 = [4.6, 5.25], WALK2 = [7.35, 8.7];
const GOLD = '#ffe36b';
function letter() {
  const G = new THREE.Group(), PAPER = glowMat('#fff4dc'), FLAP = glowMat('#f0d9ae'), EDGE = glowMat('#c79a62'), RED = glowMat('#e2453f'), LEG = glowMat('#33406e'), SHOE = glowMat('#e2453f'), MITT = glowMat('#ffffff'), lit = [PAPER, FLAP, EDGE, RED, LEG, SHOE, MITT];
  const me = (o, mat) => { o.material = mat; return o; };
  // the milestone and the box beyond it
  const ST = grp(G, LINE + 0.19, 0, -0.2); me(bx(ST, '#fff', 0.44, 0.44, 0.1, 0, 0.22, 0), m('#7d8bb0')); const cap = add(ST, new THREE.CylinderGeometry(0.22, 0.22, 0.1, 18, 1, false, 0, TAU), '#7d8bb0', 0, 0.44, 0); cap.rotation.x = PI / 2;
  const word = (s, y, px) => { const [c, w] = cells(s); for (const [x, r] of c) bx(ST, '#ffffff', px, px, 0.02, (x - w / 2 + 0.5) * px, y - r * px, 0.055); }; word('500', 0.545, 0.034); for (const [x, y] of [[0, 0], [1, 0], [3, 0], [0, 1], [2, 1], [4, 1], [0, 2], [2, 2], [4, 2], [6, 0], [6, 1], [6, 2], [6, -2]]) bx(ST, '#ffffff', 0.034, 0.034, 0.02, (x - 3) * 0.034, 0.25 - y * 0.034, 0.055);
  const MB = grp(G, 0.96, 0, 0), BLUE = '#3f86e8'; bx(MB, '#59617c', 0.08, 0.4, 0.08, 0, 0.2, 0); bx(MB, BLUE, 0.34, 0.3, 0.26, 0, 0.53, 0); const roof = add(MB, new THREE.CylinderGeometry(0.13, 0.13, 0.34, 18), BLUE, 0, 0.68, 0); roof.rotation.z = PI / 2;
  bx(MB, INK, 0.02, 0.07, 0.2, -0.171, 0.66, 0); const lid = grp(MB, -0.18, 0.71, 0); bx(lid, '#9cc6ff', 0.025, 0.1, 0.23, 0, -0.05, 0); const flag = grp(MB, 0.08, 0.58, 0.145); bx(flag, '#ffd23e', 0.035, 0.24, 0.03, 0, 0.1, 0); bx(flag, '#ffd23e', 0.13, 0.09, 0.03, 0.05, 0.19, 0);
  // the letter
  const E = grp(G), P = grp(E), w = 0.31, h = 0.215; me(bx(P, '#fff', w * 2, h * 2, 0.1, 0, 0, 0), PAPER);
  for (const s of [-1, 1]) me(rod(P, '#fff', [s * w * 0.97, -h * 0.95, 0.052], [s * 0.05, -0.02, 0.052], 0.011), EDGE);
  const fl = grp(P, 0, h, 0.052); poly(fl, EDGE, [[-w, 0], [w, 0], [0, -0.27]], 0.016, 0); poly(fl, FLAP, [[-w + 0.03, 0], [w - 0.03, 0], [0, -0.235]], 0.02, 0.004); me(ball(fl, '#fff', 0.052, 0, -0.235, 0.03, 1, 1, 0.5), RED);
  const eyes = [-1, 1].map((s) => { const o = grp(P, s * 0.115, 0.05, 0.09); ball(o, '#ffffff', 0.082, 0, 0, 0, 1, 1.15, 0.6); const q = ball(o, INK, 0.044, 0, 0, 0.04, 1, 1.1, 0.5); return { o, q, s }; });
  const mouth = ball(P, '#5a1626', 0.045, 0, -0.105, 0.06, 1, 1, 0.5);
  const legs = [-1, 1].map((s) => ({ s, up: me(bone(E, '#fff', 0.034), LEG), lo: me(bone(E, '#fff', 0.032), LEG), kn: me(ball(E, '#fff', 0.034, 0, 0, 0), LEG), sh: me(ball(E, '#fff', 0.066, 0, 0, 0, 1.35, 0.7, 1), SHOE) }));
  const arms = [-1, 1].map((s) => ({ s, up: me(bone(E, '#fff', 0.027), LEG), hd: me(ball(E, '#fff', 0.055, 0, 0, 0), MITT) }));
  // light: the streaks behind it while it runs, and the line it leaves on the ground, which ends at the milestone
  const light = basic(GOLD), beams = [[0.62, 0.05, 0.034], [0.42, -0.02, 0.05], [0.24, 0.02, 0.03]].map(([y, z, r]) => { const o = free(add(G, new THREE.BoxGeometry(1, r, 0.02), '#fff')); o.material = light; return { o, y, z }; });
  const line = free(add(G, new THREE.BoxGeometry(1, 0.035, 0.05), '#fff', 0, 0.0, 0.16)); line.material = light; const mark = free(add(G, new THREE.BoxGeometry(0.035, 0.13, 0.05), '#fff', LINE, 0.045, 0.16)); mark.material = light;
  // the time limit: a clock that fills up while it runs
  const CK = free(grp(G)), face = add(CK, new THREE.CylinderGeometry(0.15, 0.15, 0.03, 24), '#ffffff'); face.rotation.x = PI / 2; bx(CK, '#59617c', 0.05, 0.06, 0.03, 0, 0.17, 0); const full = basic('#ff4a44'), ok = basic('#3fc46a');
  const pies = Array.from({ length: 24 }, (_, i) => { const o = new THREE.Mesh(new THREE.CircleGeometry(0.115, 6, TAU / 4 - (i + 1) / 24 * TAU, TAU / 24 + 0.02), ok); o.position.z = 0.02; CK.add(o); return o; }), hand = grp(CK, 0, 0, 0.03); bx(hand, INK, 0.022, 0.12, 0.01, 0, 0.055, 0);
  const V = new THREE.Vector3();
  const xAt = (t) => t < RUN1[1] ? L(HOME, STOP, S(RUN1[0], RUN1[1], t)) : t < WALK1[0] ? STOP : t < WALK1[1] ? L(STOP, HOME, S(...WALK1, t)) : t < RUN2[1] ? L(HOME, STOP, S(RUN2[0], RUN2[1], t)) : L(STOP, HOME, S(...WALK2, t));
  return { G, tick(u) {
    const t = u * LT, x = xAt(t), v = (xAt(t + 0.02) - xAt(t - 0.02)) / 0.04, fast = S(0.6, 1.6, v), walk = S(0.1, 0.4, -v);
    const air = S(4.93, 5.25, t) * (1 - S(5.95, 6.12, t) ** 2), hang = env(t, 5.2, 5.27, 5.9, 5.97), flat = env(t, 6.05, 6.13, 6.6, 6.95), dive = S(4.95, 5.2, t) * (1 - S(6.6, 6.95, t));
    const brake = env(t, 1.02, 1.12, 1.35, 1.55), reach = env(t, 1.45, 1.7, 2.2, 2.4), sad = env(t, 2.25, 2.5, 3.9, 4.1) + env(t, 6.95, 7.2, 8.45, 8.7), ready = env(t, 0.12, 0.38, 0.44, 0.56) + env(t, 4.15, 4.45, 4.54, 4.66);
    const yaw = key(t, [[0, 0.5], [2.35, 0.5], [2.85, -0.75], [3.95, -0.75], [4.25, 0.5], [6.95, 0.5], [7.35, -0.75], [8.6, -0.75], [8.95, 0.5]]);
    const ph = fast > 0.02 || hang > 0 ? t * 5.2 * TAU : x * 2.2 * TAU / 0.62, still = 1 - max(fast, walk, hang);
    const tremble = reach * 0.008 * sin(t * 60), bob = 0.035 * fast * Math.abs(sin(ph)) + 0.018 * walk * Math.abs(sin(ph)) + 0.006 * sin(u * TAU * 8) * still;
    const hip = 0.27 - 0.08 * ready + 0.04 * reach - 0.02 * brake + bob - 0.02 * sad; // height of its lower edge
    E.position.set(x, 0, 0); const lean = -0.24 * fast * (1 - dive) + 0.36 * brake - 0.2 * reach - 0.12 * ready - 0.62 * dive * (1 - S(5.9, 6.1, t)) , low = 0.5 * air;
    P.position.set(-0.05 * brake + 0.05 * reach + 0.06 * ready, L(hip + h, L(0.42, 0.52, air) + 0.34 * air - 0.16 * flat, dive) + 0.02 * hang * sin(t * 26), 0); P.rotation.set(0, yaw * (1 - 0.4 * dive), lean + tremble);
    // lying in the air or on the ground its front looks up and to the viewer
    P.rotation.order = 'YXZ'; P.rotation.x = -0.0 * dive; const sq = 1 + 0.12 * fast - 0.1 * bump(t, 1.08, 1.4) + 0.1 * bump(t, 5.0, 5.25), sy = 1 - 0.25 * bump(t, 6.08, 6.3); P.scale.set(1 + 0.45 * (sq - 1) + 0.12 * (1 - sy), (1 - 0.08 * ready) * sy, 1);
    P.updateMatrix(); const pt = (a, b, c) => V.set(a, b, c).applyMatrix4(P.matrix).toArray();
    // legs: hip on the paper, foot on the ground (or running on in the air)
    for (const { s, up, lo, kn, sh } of legs) { const a = ph + (s > 0 ? 0 : PI), z = s * 0.06, hp = pt(s * 0.11, -h, 0), run = max(fast * (1 - brake), walk * 0.6);
      let ft = [s * 0.1 + 0.02 + run * 0.22 * cos(a) + 0.22 * brake * (s > 0 ? 1 : 0.7) - 0.1 * ready * (s < 0 ? 1.6 : -0.4), 0.045 + run * 0.17 * max(0, -sin(a)), z]; if (walk > 0.3) ft[0] = s * 0.06 - 0.02 + run * 0.2 * cos(a);
      ft[1] += 0; const fly = [hp[0] - 0.08 + 0.17 * cos(a), hp[1] - 0.19 + 0.08 * sin(a), z]; ft = L3(ft, fly, dive * S(0, 0.3, air)); ft[0] += 0.1 * s * flat; ft[1] = max(0.045, ft[1]);
      const bend = L(yaw < 0 ? -0.05 : 0.05, 0, dive), kx = [(hp[0] + ft[0]) / 2 + bend, (hp[1] + ft[1]) / 2 + 0.02 * dive, (hp[2] + z) / 2]; link(up, hp, kx); link(lo, kx, ft); kn.position.set(...kx); sh.position.set(ft[0] + 0.03 * (yaw < 0 ? -1 : 1) * (1 - dive), ft[1], z); sh.rotation.z = -0.6 * air + 0.5 * brake; }
    for (const { s, up, hd } of arms) { const a = ph + (s > 0 ? PI : 0), sh = pt(s * 0.29, -0.03, 0.02), sw = max(fast, walk * 0.5);
      let hn = [sh[0] + s * 0.07 + 0.15 * sw * cos(a), sh[1] - 0.12 + 0.05 * sw * sin(a) - 0.03 * sad, sh[2] + 0.06]; hn = L3(hn, s > 0 ? [sh[0] + 0.24, 0.68 + 0.015 * sin(t * 42), 0] : [sh[0] - 0.14, sh[1] + 0.1, sh[2]], reach); hn = L3(hn, [sh[0] - 0.1 * s, sh[1] + 0.17, sh[2] + 0.1], brake * 0.8);
      const d2 = S(0, 0.4, air), out = [sh[0] + (s > 0 ? 0.22 : -0.15), sh[1] + 0.08 + 0.04 * hang * sin(t * 40 + s), sh[2]]; hn = L3(hn, out, d2); hn = L3(hn, [sh[0] + s * 0.12, 0.08, sh[2] + 0.05], flat); link(up, sh, hn); hd.position.set(...hn); }
    const shut = max(bump(t, 0.02, 0.2), bump(t, 2.5, 2.7), bump(t, 7.05, 7.25), bump(t, 3.4, 3.6), bump(t, 8.0, 8.2), flat * 0.8), wide = 1 + 0.25 * max(brake, hang, reach * 0.7);
    for (const { o, q, s } of eyes) { o.scale.set(wide, wide * (1 - 0.88 * shut) * (1 - 0.35 * sad) * (1 - 0.3 * ready), 1); q.position.set(0.05 * sin(yaw) + 0.022 * (reach + brake + hang), -0.03 * sad, 0.04); }
    mouth.scale.set(1 + 0.2 * fast, 0.35 + 0.8 * max(brake, hang, 0.6 * reach) + 0.25 * fast, 0.5); fl.rotation.x = -0.9 * max(brake, hang * 0.8) * (0.8 + 0.2 * sin(t * 40)) - 0.12 * fast;
    // light
    const g = max(fast * (1 - brake), 0) * (1 - hang), col = new THREE.Color(GOLD).multiplyScalar(0.75 * g); for (const M of lit) M.emissive.copy(col);
    beams.forEach(({ o, y, z }, i) => { const len = g * (0.55 - 0.1 * i) * min(1, (x - HOME) / 0.4) + 0.001; o.visible = len > 0.03; o.scale.x = len; o.position.set(x - 0.2 - len / 2, y + 0.42 * air, z - 0.08); });
    const two = t > 4.4, r0 = two ? RUN2 : RUN1, end = min(LINE, max(HOME, x + 0.31 * S(HOME, HOME + 0.3, x))), from = HOME - 0.2, gone = two ? S(6.5, 7.3, t) : S(2.3, 3.0, t), a = L(from, LINE, gone), b = t < r0[0] ? from : t < r0[1] ? L(from, LINE, S(r0[0], r0[1], t)) : LINE;
    line.visible = b - a > 0.03; line.scale.x = max(0.001, b - a); line.position.x = (a + b) / 2; mark.visible = t > r0[1] - 0.03 && gone < 0.97;
    // the clock over it
    const c0 = two ? 4.28 : 0.2, c1 = two ? 6.35 : 2.45, used = S(r0[0], r0[1], t) , ring = t > r0[1] ? 1 - S(0, 0.75, t - r0[1]) : 0; vis(CK, S(c0, c0 + 0.16, t) * (1 - S(c1 - 0.18, c1, t)) * (1 + 0.22 * ring)); CK.position.set(x + 0.02, 1.0 + 0.38 * S(4.9, 5.2, t) * (1 - S(5.95, 6.15, t)), 0.1); CK.rotation.z = 0.3 * ring * sin(t * 55);
    pies.forEach((o, i) => { o.visible = used * 24 > i + 0.01; o.material = used > 0.97 ? full : ok; }); hand.rotation.z = -used * TAU;
    lid.rotation.z = -1.1 * max(env(t, 0.75, 1.0, 2.2, 2.5), env(t, 4.85, 5.1, 6.1, 6.4)); flag.rotation.z = 0;
  }, post: (c) => shine(c) };
}
// a soft edge of light round everything drawn in the pure gold
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const shine = (c) => { const g = c.getContext('2d'), im = g.getImageData(0, 0, W, H), d = im.data, s = d.slice(), is = (x, y) => { const i = (y * W + x) * 4; return x >= 0 && y >= 0 && x < W && y < H && s[i + 3] && s[i] > 250 && Math.abs(s[i + 1] - 227) < 5 && Math.abs(s[i + 2] - 107) < 8; };
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = (y * W + x) * 4; if (s[i + 3] && s[i] + s[i + 1] + s[i + 2] > 60) continue; let n = 9; for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) if (is(x + a, y + b)) n = min(n, Math.hypot(a, b)); if (n < 3.6 && (B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16 < 1.1 - n * 0.27) d.set([222, 132, 40, 255], i); } g.putImageData(im, 0, 0); return c; };
sketch('500-mile-mail-internet', letter, 0.99, 0.66, 1, LT);

// ================= the purse. 42 KB when it is shut
const ZT = 9, HM = 0.68, RM = 1.12, POP = 1.45, FLOOD = [2.35, 5.15], HUNG = [5.2, 6.25], BACK = [6.3, 7.75];
const rnd = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
const PINK = '#e0457f', DEEP = '#a92a62', BRASS = '#ffd257', DARK = '#3a0d26';
const BODY = [[0, 0], [0.2, 0.0], [0.31, 0.05], [0.345, 0.14], [0.32, 0.26], [0.27, 0.34]], LID = [[0.27, 0], [0.25, 0.06], [0.17, 0.11], [0, 0.13]];
const lathe = (P, n = 20) => new THREE.LatheGeometry(P.map(([x, y]) => new THREE.Vector2(x, y)), n);
const merge = (list) => { const pos = [], nor = [], col = []; for (const [g0, c, mtx] of list) { const g = g0.index ? g0.toNonIndexed() : g0; if (mtx) g.applyMatrix4(mtx); const p = g.attributes.position, n = g.attributes.normal, q = new THREE.Color(c); for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); col.push(q.r, q.g, q.b); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g; };
const T4 = (x, y, z, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeScale(sx, sy, sz));
const hull = new THREE.MeshBasicMaterial({ color: '#2a0a1c', side: THREE.BackSide });
// a computer that no longer answers: the colour goes out of the heap, from the ground up
const pale = { value: 0 }, hangs = (mat) => { mat.onBeforeCompile = (s) => { s.uniforms.pale = pale; s.fragmentShader = 'uniform float pale;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `
  { ivec2 q = ivec2(mod(gl_FragCoord.xy, 4.0)); int n = q.y * 4 + q.x; float b[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); float k = pale * 1.9 - gl_FragCoord.y / 120.0; if ((b[n] + 0.5) / 16.0 < k) { float l = dot(outgoingLight, vec3(0.3, 0.59, 0.11)); outgoingLight = vec3(0.34, 0.37, 0.45) + l * 0.75; } }
#include <opaque_fragment>`); }; return mat; };
const toon = (c, o = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: m('#ffffff').gradientMap, side: THREE.DoubleSide, ...o });
function purse(p, own) { // own = its colours stay when the rest goes pale
  const M = (c) => (own ? m(c) : hangs(toon(c))), K = grp(p), b = grp(K), put = (g, c, x = 0, y = 0, z = 0, q = b) => { const o = new THREE.Mesh(g, M(c)); o.position.set(x, y, z); q.add(o); return o; };
  const sack = put(lathe(BODY, 24), PINK); sack.scale.z = 0.8; const hu = free(new THREE.Mesh(lathe(BODY, 24), hull)); hu.scale.set(1.09, 1.07, 0.9); hu.position.y = -0.015; b.add(hu);
  const inside = put(new THREE.CircleGeometry(0.262, 24), DARK, 0, 0.325, 0); inside.rotation.x = -PI / 2; inside.scale.y = 0.8;
  const teeth = (q, y, off) => { for (let i = 0; i < 22; i++) { const a = (i + off) / 22 * TAU, o = put(new THREE.BoxGeometry(0.042, 0.04, 0.03), BRASS, cos(a) * 0.278, y, sin(a) * 0.278 * 0.8, q); o.rotation.y = -a + PI / 2; } }; teeth(b, 0.335, 0);
  const top = grp(b, 0, 0.352, -0.2), T = grp(top, 0, 0, 0.2); const dome = put(lathe(LID, 24), PINK, 0, 0.018, 0, T); dome.scale.z = 0.8; teeth(T, 0.018, 0.5); const hl = free(new THREE.Mesh(lathe(LID, 24), hull)); hl.scale.set(1.1, 1.2, 0.9); T.add(hl); const under = put(new THREE.CircleGeometry(0.25, 24), DARK, 0, 0.02, 0, T); under.rotation.x = -PI / 2; under.scale.y = 0.8;
  const eyes = [-1, 1].map((s) => { const o = grp(b, s * 0.115, 0.185, 0.235); put(new THREE.SphereGeometry(0.082, 14, 10), '#ffffff', 0, 0, 0, o).scale.set(1, 1.1, 0.7); const q = put(new THREE.SphereGeometry(0.043, 12, 8), INK, 0, 0, 0.045, o); q.scale.z = 0.5; return { o, q, s }; });
  const mouth = put(new THREE.SphereGeometry(0.04, 12, 8), DARK, 0, 0.082, 0.25); mouth.scale.z = 0.5;
  const pull = grp(b); put(new THREE.BoxGeometry(0.06, 0.07, 0.06), '#fff0b8', 0, 0, 0, pull); const tab = put(new THREE.BoxGeometry(0.045, 0.12, 0.02), '#fff0b8', 0, -0.075, 0.03, pull);
  const feet = [-1, 1].map((s) => { const o = put(new THREE.SphereGeometry(0.075, 12, 8), DEEP, s * 0.14, 0.02, 0.1); o.scale.set(1, 0.6, 1.3); return o; });
  return { K, b, top, eyes, mouth, feet, open(k) { top.rotation.x = -1.75 * k; }, zip(k) { const a = L(-0.15, PI + 0.15, k); pull.position.set(cos(a) * 0.3, 0.35, sin(a) * 0.3 * 0.8 + 0.01); pull.rotation.y = -a + PI / 2; }, look(x, y, shut = 0, wide = 0) { for (const e of eyes) { e.o.scale.set(1 + 0.25 * wide, (1 + 0.25 * wide) * (1 - 0.88 * shut), 1); e.q.position.set(0.03 * x, 0.035 * y, 0.045); } } };
}
const kB = (n) => { let i = 0; while (n >= 999.5 && i < 4) { n /= 1000; i++; } return (n < 9.95 && i ? n.toFixed(1) : String(Math.round(n))) + ' ' + 'KMGTP'[i] + 'B'; };
function bomb() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; const me = purse(R, true), N = 420;
  const kids = [[-0.62, 0.32], [0.62, 0.3], [-0.24, 0.72], [0.34, 0.7]].map(([x, z], i) => ({ ...purse(R, false), x, z, r: Math.hypot(x, z), i })), KS = 0.52;
  // the small ones: all the same purse
  const unit = merge([[lathe(BODY, 10), PINK, T4(0, 0, 0, 1, 1, 0.8)], [lathe(LID, 10), PINK, T4(0, 0.36, 0, 1, 1, 0.8)], [new THREE.CylinderGeometry(0.29, 0.29, 0.07, 12), BRASS, T4(0, 0.35, 0, 1, 1, 0.8)], ...[-1, 1].map((s) => [new THREE.SphereGeometry(0.1, 8, 6), '#ffffff', T4(s * 0.13, 0.19, 0.22, 1, 1.1, 0.6)]), ...[-1, 1].map((s) => [new THREE.SphereGeometry(0.055, 6, 5), INK, T4(s * 0.13, 0.19, 0.28, 1, 1, 0.5)])]);
  const shell = merge([[lathe(BODY, 10), PINK, T4(0, -0.03, 0, 1.16, 1.12, 0.95)], [lathe(LID, 10), PINK, T4(0, 0.35, 0, 1.16, 1.4, 0.95)]]);
  const many = free(new THREE.InstancedMesh(unit, hangs(toon('#ffffff', { vertexColors: true })), N)), rim = free(new THREE.InstancedMesh(shell, hull, N)); many.frustumCulled = rim.frustumCulled = false; R.add(many, rim);
  // where each one comes to rest: s says how far the heap has grown when it lands there
  const items = Array.from({ length: N }, (_, i) => { const s = ((i + 0.5) / N) ** 0.42, a = i * 2.39996 + rnd(i) * 0.6, r = s * RM * Math.sqrt(rnd(i, 3)) * 0.98; const z0 = sin(a) * r, y = max(0, HM * (s - r / RM) - (z0 > 0 && Math.abs(cos(a) * r) < 0.42 ? 0.13 : 0)), size = L(0.4, 0.3, rnd(i, 5)); const from = r < 0.2 || (z0 < 0 || Math.abs(cos(a) * r) > 0.35) && rnd(i, 7) < 0.5 ? -1 : floor(rnd(i, 8) * 4);
    return { s, x: cos(a) * r, z: sin(a) * r * 0.8, y, size, from, yaw: (rnd(i, 9) - 0.5) * 1.6, tilt: (rnd(i, 11) - 0.5) * 0.9, up: 0.24 + 0.16 * rnd(i, 12), spin: floor(rnd(i, 13) * 3 - 1) * TAU }; });
  const grow = (t) => t < BACK[0] ? clamp((t - FLOOD[0]) / (FLOOD[1] - FLOOD[0])) ** 1.35 : 1 - S(BACK[0], BACK[1] - 0.25, t), when = (s) => FLOOD[0] + s ** (1 / 1.35) * (FLOOD[1] - FLOOD[0]);
  const leave = items.map((q) => { let a = BACK[0], b = BACK[1]; for (let i = 0; i < 20; i++) { const c = (a + b) / 2; if (grow(c) > q.s) a = c; else b = c; } return a; }), hopY = (s) => HM * s + 0.05 * S(0, 0.2, s), sit = (t) => (t < BACK[0] ? grow(min(t + 0.32 * S(FLOOD[0], FLOOD[0] + 0.5, t), BACK[0] - 0.01)) : 1 - S(BACK[0] + 0.3, BACK[1], t));
  const Q = new THREE.Quaternion(), EU = new THREE.Euler(), M4 = new THREE.Matrix4(), PV = new THREE.Vector3(), SV = new THREE.Vector3(), O = { txt: '42 KB', y: 0 };
  const kidY = (k, s) => max(0, HM * (s - k.r / RM));
  return { G, tick(u) {
    const t = u * ZT, s = grow(t), y = hopY(sit(t)), rattle = env(t, 0.75, 1.0, 1.3, 1.45), press = bump(t, 2.9, 3.5) + bump(t, 3.95, 4.5), out = env(t, FLOOD[0], FLOOD[0] + 0.1, FLOOD[1] - 0.05, FLOOD[1] + 0.15), suck = env(t, BACK[0] - 0.05, BACK[0] + 0.1, BACK[1] - 0.05, BACK[1] + 0.05), hung = env(t, 5.15, 5.3, 6.1, 6.25), hic = bump(t, 8.2, 8.42);
    pale.value = S(HUNG[0], HUNG[0] + 0.45, t) * (1 - S(HUNG[1] - 0.12, HUNG[1] + 0.12, t));
    const jolt = out * sin(t * 48) * 0.5 + 0.5 * out; me.K.position.set(0.012 * rattle * sin(t * 70), y + 0.1 * bump(t, POP - 0.05, POP + 0.25) + 0.05 * hic, 0);
    const fat = 1 + 0.07 * rattle * sin(t * 34) + 0.09 * bump(t, POP - 0.12, POP + 0.08) + 0.07 * jolt * out + 0.06 * suck * sin(t * 40) + 0.12 * bump(t, BACK[1] - 0.05, BACK[1] + 0.35) + 0.01 * sin(u * TAU * 5); me.b.scale.set(fat, 2 - fat, fat);
    me.K.rotation.z = 0.07 * out * sin(t * 13); const op = S(POP - 0.04, POP + 0.1, t) * (1 - S(BACK[1] - 0.02, BACK[1] + 0.12, t)) * (1 - 0.6 * press) * (1 + 0.08 * out * sin(t * 40)) + 0.1 * rattle * max(0, sin(t * 34)); me.open(op); me.zip(S(1.05, 1.38, t) * (1 - S(BACK[1] + 0.12, BACK[1] + 0.4, t)));
    const shut = max(bump(t, 0.35, 0.55), press * 0.9, bump(t, BACK[1] - 0.05, BACK[1] + 0.3), bump(t, 5.6, 5.76), hic); me.look(hung * sin((t - 5.15) * 7.5) + 0.8 * bump(t, 1.75, 2.35), -0.7 * out - 0.5 * hung - 0.5 * bump(t, 1.75, 2.35) + 0.6 * rattle, shut, max(out, hung, rattle * 0.7)); me.mouth.scale.set(1, 0.4 + 1.1 * max(out, hung * 0.6, rattle * 0.5), 0.5);
    // the first four: they come out, look about, and open too
    kids.forEach((k) => { const a0 = POP + 0.02 + k.i * 0.09, p = clamp((t - a0) / 0.5), b0 = BACK[1] - 0.5 + k.i * 0.07, q = S(b0, b0 + 0.38, t), rest = [k.x, kidY(k, s), k.z], me0 = [0, y + 0.3, 0]; let at = L3(me0, rest, p); at[1] += 0.42 * arc(p); if (q > 0) { at = L3(rest, me0, q); at[1] += 0.45 * sin(PI * q); }
      k.K.position.set(...at); const size = KS * S(0, 0.35, p) * (1 - S(0.75, 1, q)); vis(k.K, size); k.K.visible = p > 0 && q < 1 && size > 0.02; const land = bump(t, a0 + 0.47, a0 + 0.72), sh = out * sin(t * 44 + k.i * 2); k.b.scale.set(1 + 0.2 * land + 0.05 * sh, 1 - 0.25 * land - 0.05 * sh, 1 + 0.2 * land); k.K.rotation.set(0, k.x * 0.3, (1 - p) * k.x * 3);
      const oo = S(2.25 + k.i * 0.05, 2.4 + k.i * 0.05, t) * (1 - S(BACK[1] - 0.75, BACK[1] - 0.6, t)); k.open(oo); k.zip(oo); k.look(-k.x * (1 - out) * 1.2, 0.8 * (1 - out), bump(t, 2.05, 2.2), out); k.mouth.scale.set(1, 0.4 + 1.1 * out, 0.5); });
    let n = 0; items.forEach((q, i) => { const land = when(q.s), a = land - 0.42, b = leave[i], fly = clamp((t - a) / 0.42), ret = clamp((t - b) / 0.4); if (t <= a || t >= b + 0.4) return;
      const src = q.from < 0 ? null : kids[q.from], s0 = grow(a), o = src ? [src.x, kidY(src, s0) + 0.36 * KS, src.z] : [0, hopY(s0) + 0.34, 0], rest = [q.x, q.y, q.z]; let at, size = q.size;
      if (ret > 0) { const e = ret * ret, g = [0, y + 0.36, 0]; at = L3(rest, g, e); at[1] += 0.42 * sin(PI * e); if (q.z > 0) at[0] += (q.x < 0 ? -0.4 : 0.4) * sin(PI * e) ; size *= 1 - S(0.75, 1, e); } else { at = L3(o, rest, fly); at[1] += (src ? q.up * (q.from > 1 ? 0.3 : 0.75) : q.up) * arc(fly); size *= S(0, 0.3, fly); }
      EU.set(q.tilt * fly + (1 - fly) * 2, q.yaw + (1 - fly) * q.spin + ret * 3, q.tilt * 0.7 + (1 - fly) * 1.5); Q.setFromEuler(EU); M4.compose(PV.set(...at), Q, SV.setScalar(max(0.01, size))); many.setMatrixAt(n, M4); rim.setMatrixAt(n, M4); n++; });
    many.count = rim.count = n; many.visible = rim.visible = n > 0; many.instanceMatrix.needsUpdate = rim.instanceMatrix.needsUpdate = true;
    // how much it is by now: 42 KB to 4.5 PB
    const full = 42 * 10 ** (Math.log10(4.5e12 / 42) * (t < BACK[0] ? clamp((t - POP) / (FLOOD[1] - POP)) : 1 - S(BACK[0], BACK[1], t))); O.txt = kB(full); O.y = y; O.big = clamp(op);
  }, post(c) { const g = c.getContext('2d'), [px, w] = cells(O.txt), X = Math.round(75 - w), Y = Math.max(5, Math.round(60 - (O.y + 0.8 + 0.3 * O.big - ZC) * 120 / 2 / ZH * cos(0.32))); g.fillStyle = '#07080e'; for (const [x, y] of px) g.fillRect(X + x * 2 - 1, Y + y * 2 - 1, 4, 4); g.fillStyle = O.txt.endsWith('PB') ? '#ff6a5e' : O.txt.endsWith('KB') ? '#ffffff' : '#ffd257'; for (const [x, y] of px) g.fillRect(X + x * 2, Y + y * 2, 2, 2); return c; } };
}
const ZH = 1.1, ZC = 0.78;
sketch('zip-bomb-userspace', bomb, ZH, ZC, 0, ZT);
