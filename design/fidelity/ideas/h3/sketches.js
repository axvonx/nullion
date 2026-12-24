// Set h3: the will-o'-the-wisp. A person of marsh fire who beckons you after it, pours itself into the cracks of a stone wall, is suddenly on the
// other side, laughs, and pinches itself out like a candle; the next spark is already on this side again.
// x is screen right in the stage, z toward the eye. All of its body is one kind of thing: a flame drawn along a bent line.
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, m, grp, add, ball, bx, tube, INK, sketch } from '../lib/kit.js';
const PI = Math.PI, T = 9, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const keys = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const k = S(K[i - 1][0], K[i][0], t), a = K[i - 1][1], b = K[i][1]; return Array.isArray(a) ? L3(a, b, k) : L(a, b, k); } return K.at(-1)[1]; };
const cat = (P, s) => { const n = P.length - 1, f = min(n - 1e-6, max(0, s * n)), i = floor(f), k = f - i, a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(n, i + 2)]; return b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k * k + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k ** 3)); };

// ---- fire: pale inside, green at the rim, in four flat colours
const fireMat = () => { const q = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uT: { value: 0 } }, vertexShader: 'attribute float heat; varying float vH; varying vec3 vN; varying vec3 vP; void main(){ vH = heat; vN = normalMatrix * normal; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
  fragmentShader: 'uniform float uT; varying float vH; varying vec3 vN; varying vec3 vP; void main(){ float z = abs(normalize(vN).z), v = z * 0.62 + vH * 0.5 + 0.045 * sin(vP.y * 17.0 - uT * 6.28318 * 14.0 + vP.x * 6.0); vec3 c = v > 0.86 ? vec3(1.0, 0.984, 0.8) : v > 0.66 ? vec3(0.9, 0.97, 0.46) : v > 0.42 ? vec3(0.5, 0.87, 0.4) : vec3(0.15, 0.62, 0.48); gl_FragColor = vec4(c, 1.0); }' }); q.color = new THREE.Color('#d8f56a'); return q; };
// a flame along the points P, each [x, y, z, thickness, heat]; set(P) bends it
function flame(p, mat, N = 30, M = 12) {
  const g = new THREE.BufferGeometry(), pos = new Float32Array((N + 1) * M * 3), heat = new Float32Array((N + 1) * M), ix = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M; ix.push(a, b, a + M, b, b + M, a + M); }
  g.setIndex(ix); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('heat', new THREE.BufferAttribute(heat, 1));
  const o = new THREE.Mesh(g, mat); o.frustumCulled = false; p.add(o); const t = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  o.set = (P) => { const Q = Array.from({ length: N + 1 }, (_, i) => cat(P, i / N)); o.visible = P.some((q) => q[3] > 0.012);
    for (let i = 0; i <= N; i++) { const c = Q[i], u = Q[max(0, i - 1)], w = Q[min(N, i + 1)]; t.set(w[0] - u[0], w[1] - u[1], w[2] - u[2]); if (t.lengthSq() < 1e-9) t.set(0, 1, 0); t.normalize(); a.crossVectors(t, Z); if (a.lengthSq() < 1e-4) a.set(1, 0, 0); a.normalize(); b.crossVectors(a, t); const r = max(0.0005, c[3]);
      for (let j = 0; j < M; j++) { const n = i * M + j, x = cos(j / M * TAU) * r, y = sin(j / M * TAU) * r; pos[n * 3] = c[0] + a.x * x + b.x * y; pos[n * 3 + 1] = c[1] + a.y * x + b.y * y; pos[n * 3 + 2] = c[2] + a.z * x + b.z * y; heat[n] = c[4]; } }
    g.attributes.position.needsUpdate = g.attributes.heat.needsUpdate = true; g.computeVertexNormals(); };
  return o; }

// ---- an old dry stone wall, seen from its end; light gets into the gaps
const STONE = ['#8d8290', '#756b80', '#a0949a', '#7f7688'], WX = 0.21;
function wall(p) {
  const B = grp(p), stones = [], uG = { value: new THREE.Vector4(0, 0.8, 0, 0) };
  const core = new THREE.Mesh(new THREE.BoxGeometry(0.21, 1.54, 0.735), new THREE.ShaderMaterial({ uniforms: { uG }, vertexShader: 'varying vec3 vP; void main(){ vP = position + vec3(0.0, 0.79, 0.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform vec4 uG; varying vec3 vP; void main(){ float d = length((vP.xy - uG.xy) * vec2(1.5, 1.0)), v = uG.w * exp(-d * 2.4); vec3 c = v > 0.62 ? vec3(1.0, 0.98, 0.78) : v > 0.38 ? vec3(0.88, 0.96, 0.42) : v > 0.17 ? vec3(0.4, 0.75, 0.36) : vec3(0.13, 0.11, 0.18); gl_FragColor = vec4(c, 1.0); }' })); core.material.color = new THREE.Color('#211c2e'); core.position.y = 0.79; B.add(core);
  const HS = [0.24, 0.19, 0.22, 0.17, 0.21, 0.18, 0.2, 0.16]; let y = 0;
  HS.forEach((h, r) => { const cut = [0.02, -0.07, 0.06, -0.03, 0.08, -0.06, 0.03, -0.02][r], w = WX - 0.012 * r + 0.02, zs = r % 2 ? [-0.4, -0.1, 0.4] : [-0.4, 0.12, 0.4]; // two stones across the end, two along the side
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { const one = r % 3 === 1; if (one && a) continue; const x0 = one ? -w : a ? cut : -w, x1 = one ? w : a ? w : cut, z0 = zs[b], z1 = zs[b + 1], mt = m(STONE[(r * 3 + a * 2 + b) % 4]).clone(), o = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 - 0.035, h - 0.035, z1 - z0 - 0.035), mt); o.position.set((x0 + x1) / 2, y + h / 2, (z0 + z1) / 2); o.rotation.z = 0.05 * sin(r * 5 + a * 3 + b); B.add(o); stones.push(o); } y += h; });
  for (const [x, z, s] of [[-0.03, 0.18, 0.2], [0.04, -0.2, 0.17]]) { const mt = m('#5d6f52').clone(), o = ball(B, '#5d6f52', s, x, y - 0.01, z, 1.05, 0.32, 1.1); o.material = mt; stones.push(o); }
  const GL = new THREE.Color('#a8d84a');
  return { B, light(x, yy, pw, inside, ix) { uG.value.set(ix, 0.82, 0, inside); for (const o of stones) { const d = Math.hypot(o.position.x - x, (o.position.y - yy) * 0.8), side = 1 - S(0.2, 0.95, d), dn = Math.hypot((o.position.x - ix) * 1.3, o.position.y - 0.82); o.material.emissive.copy(GL).multiplyScalar(0.42 * pw * side + 0.75 * inside * Math.exp(-dn * 3.2)); } } };
}

// ---- when things happen, in seconds
const HOLE = 0.82, IN = [2.95, 3.4], OUT = [3.62, 4.08], PINCH = 6.75, DEAD = 7.35, KIN = 7.6; // it kindles on the left at KIN, and the loop starts with it already there
function person(G) {
  const mat = fireMat(), body = flame(G, mat, 44, 14), hair = [0, 1, 2].map(() => flame(G, mat, 14, 8)), arms = [flame(G, mat, 22, 9), flame(G, mat, 22, 9)];
  const face = grp(G); face.userData.detached = true; const ink = new THREE.MeshBasicMaterial({ color: '#12322f', side: THREE.DoubleSide }), dark = (o) => { o.material = ink; return o; };
  const eyes = [-1, 1].map((s) => { const g = grp(face, s * 0.098, 0.03, 0.2); dark(ball(g, INK, 0.05, 0, 0, 0, 0.9, 1.35, 0.5)); const w = ball(g, '#ffffff', 0.017, 0.012, 0.028, 0.025); w.material = new THREE.MeshBasicMaterial({ color: '#ffffff' }); const br = dark(tube(face, INK, [[s * 0.045, 0.125, 0.205], [s * 0.1, 0.15, 0.2], [s * 0.16, 0.15, 0.17]], 0.014)); return { g, br, s }; });
  const shp = (f) => { const h = new THREE.Shape(); f(h); const o = add(face, new THREE.ExtrudeGeometry(h, { depth: 0.03, bevelEnabled: false }), INK, 0, -0.09, 0.2); return dark(o); };
  const smile = dark(tube(face, INK, [[-0.085, -0.075, 0.195], [-0.03, -0.108, 0.218], [0.04, -0.105, 0.218], [0.1, -0.06, 0.192]], 0.015)), laugh = shp((h) => { h.moveTo(-0.1, 0.035); h.quadraticCurveTo(0, 0.0, 0.1, 0.035); h.quadraticCurveTo(0.08, -0.12, 0, -0.12); h.quadraticCurveTo(-0.08, -0.12, -0.1, 0.035); });
  const oh = dark(ball(face, INK, 0.034, 0, -0.1, 0.21, 1, 1.15, 0.5));
  return { mat, body, hair, arms, face, eyes, smile, laugh, oh };
}

const HOME = -0.94, NEAR = -0.84, FAR = 0.94;
function wisp() {
  const Root = new THREE.Group(), G = grp(Root); G.rotation.y = 0.55;
  const w = wall(G), A = grp(G), P = person(A); w.B.rotation.y = -0.2;
  const smoke = flame(G, m('#bdb7d2'), 40, 7); smoke.userData.detached = true;
  const spark = ball(G, '#fff6b8', 1, 0, 0, 0); spark.material = new THREE.MeshBasicMaterial({ color: '#fff6b8' }); spark.userData.detached = true;
  return { G: Root, tick(u) {
    const t = (u % 1) * T, w1 = TAU * t / T, left = t < 3.55 || t >= KIN, d = left ? 1 : -1; P.mat.uniforms.uT.value = u % 1;
    // where it is and how it holds itself
    const kin = t >= KIN ? S(KIN, KIN + 0.75, t) + 0.16 * bump(t, KIN + 0.45, KIN + 1.05) : 1, out = S(PINCH + 0.18, DEAD, t) * (left ? 0 : 1);
    const x = t >= KIN ? HOME : left ? keys(t, [[1.75, HOME], [2.35, NEAR], [2.6, NEAR], [2.95, NEAR - 0.03]]) : FAR, hov = 0.035 * sin(w1 * 6) + 0.08 * bump(t, 2.5, 3.0);
    const ha = left ? 0 : env(t, 4.25, 4.45, 5.2, 5.4), shake = ha * sin(t * TAU * 3.2), sq = 0.1 * bump(t, 2.55, 2.95) * -1 + 0.03 * shake + 0.14 * env(t, PINCH - 0.1, PINCH + 0.15, 9, 9.1) * (left ? 0 : 1) - 0.12 * bump(t, 4.05, 4.4);
    const lean = left ? 0.05 * sin(w1 * 2) + 0.04 * env(t, 1.8, 2.1, 2.5, 2.75) - 0.11 * bump(t, 2.55, 3.05) : -0.05 * sin(w1 * 2) + 0.09 * ha;
    const Y = (y) => 0.1 + hov + y * (1 - sq), X = (y, k = 1) => x + lean * y * 1.2 * k + 0.045 * sin(w1 * 9 - y * 5) * (y > 1.0 ? (y - 1.0) * 2.4 : y < 0.5 ? (0.5 - y) * 2 : 0) * k;
    // it goes into a gap head first, tail last, and comes out the same way
    const inK = (s) => S(0, 1, clamp((t - IN[0]) / (IN[1] - IN[0]) * 1.5 - (1 - s) * 0.5)), outK = (s) => 1 - S(0, 1, clamp((t - OUT[0]) / (OUT[1] - OUT[0]) * 1.5 - (1 - s) * 0.5));
    const pinchAt = [X(1.5), Y(1.55), 0.05], seed = [HOME, 0.62, 0];
    const flow = (q, s) => { let [px, py, pz, r, h] = q; const k = left ? (t < 3.55 ? inK(s) : 0) : outK(s); if (k > 0) { const e = [d * -(WX + 0.05), HOLE + 0.05, 0]; px = L(px, e[0], k); py = L(py, e[1], k) + 0.1 * sin(PI * k); pz = L(pz, 0, k); r *= (1 - k) ** (left ? 0.8 : 0.45); h = L(h, 1, k); }
      if (kin !== 1) { px = L(seed[0], px, kin); py = L(seed[1], py, kin); pz *= kin; r *= kin; } if (out > 0) { px = L(px, pinchAt[0], out); py = L(py, pinchAt[1] - 0.1, out); r *= (1 - out) ** 0.7; h -= 0.35 * out; } return [px, py, pz, r, h]; };
    const curl = -d * 0.2, hy = 1.0; // the tail trails away from the wall
    P.body.set([[X(0.0) + curl * 1.5, Y(0.1), 0, 0.0, -0.1], [X(0.12) + curl * 0.75, Y(0.06), 0, 0.045, 0.05], [X(0.28), Y(0.22), 0, 0.09, 0.2], [X(0.5), Y(0.46), 0, 0.125, 0.4], [X(0.68), Y(0.66), 0, 0.15, 0.5], [X(0.8), Y(0.8), 0, 0.115, 0.5], [X(hy), Y(hy), 0, 0.245, 0.62], [X(1.2), Y(1.2), 0, 0.17, 0.35], [X(1.36), Y(1.36), 0, 0.085, 0.1], [X(1.52), Y(1.55), 0, 0.0, -0.1]].map((q, i) => flow(q, i / 9)));
    P.hair.forEach((o, i) => { const s = i - 1, b = s || 0.4, f = 0.05 * sin(w1 * 9 + i * 2.1), c = [X(1.08), Y(1.08)]; o.set([[c[0] + b * 0.1, c[1], -0.05 * (i === 1 ? 2 : 1), 0.12, 0.35], [c[0] + b * 0.21, c[1] + 0.12, -0.07, 0.09, 0.15], [c[0] + b * 0.27 + f * 0.6, c[1] + 0.27, -0.08, 0.05, 0], [c[0] + b * 0.24 + f * 1.6, c[1] + 0.42 - 0.1 * Math.abs(s), -0.08, 0, -0.1]].map((q, j) => flow(q, 0.67 + 0.11 * j))); });
    // arms: the one away from the wall beckons you, the other points at the wall, holds its belly, or pinches out its own flame
    const beck = left ? env(t, 0.15, 0.4, 1.75, 2.0) + env(t, 2.05, 2.2, 2.4, 2.55) : env(t, 5.35, 5.6, 6.35, 6.55), curlK = 0.5 - 0.5 * cos((left ? t - 0.4 : t - 5.55) * TAU * 1.9), point = left ? env(t, 0.1, 0.4, 2.4, 2.7) : env(t, 5.45, 5.7, 6.3, 6.5), dive = left ? S(2.6, 2.95, t) * (t < 3.6 ? 1 : 0) : 0, pin = left ? 0 : S(6.45, PINCH, t);
    [-d, d].forEach((s, n) => { const sh = [X(0.72) + s * 0.1, Y(0.74), 0.05]; let el = [sh[0] + s * 0.17, Y(0.55), 0.08], ha2 = [sh[0] + s * 0.2, Y(0.36) + 0.02 * sin(w1 * 6 + n), 0.12];
      const mix = (k, e, h) => { el = L3(el, e, k); ha2 = L3(ha2, h, k); };
      if (!n) mix(beck, [sh[0] + s * 0.25, Y(0.6), 0.2], L3([sh[0] + s * 0.33, Y(1.06), 0.3], [sh[0] + s * 0.1, Y(0.8), 0.4], curlK)); else mix(point, [sh[0] + s * 0.16, Y(0.7), 0.1], [sh[0] + s * 0.32, Y(0.82), 0.14]);
      mix(ha, [sh[0] + s * 0.2, Y(0.55), 0.16], [X(0.5) + s * 0.06, Y(0.54), 0.24]); mix(dive, [sh[0] + d * 0.2, Y(0.86), 0.08], [sh[0] + d * 0.36, Y(0.9), 0.05]);
      if (n) mix(pin, [sh[0] + s * 0.36, Y(1.2), 0.08], [X(1.5) + s * 0.05, Y(1.56), 0.06]);
      const dir = [ha2[0] - el[0], ha2[1] - el[1], ha2[2] - el[2]], l = Math.hypot(...dir) || 1, tip = ha2.map((v, i) => v + dir[i] / l * 0.1 + (n ? 0 : [-s * 0.06, 0.02, 0.04][i] * curlK * beck));
      P.arms[n].set([[...sh, 0.05, 0.4], [...el, 0.052, 0.45], [...L3(el, ha2, 0.7), 0.045, 0.5], [...ha2, 0.075, 0.75], [...tip, 0.012, 0.5]].map((q, j) => flow(q, 0.5 + 0.1 * j))); });
    // face
    const fk = flow([X(hy), Y(hy), 0, 1, 0], 0.7), fs = fk[3]; P.face.visible = fs > 0.45; P.face.position.set(fk[0], fk[1], fk[2]); P.face.scale.setScalar(max(0.01, fs)); P.face.rotation.set(-0.26 + 0.05 * shake - 0.18 * ha, d * (0.12 + 0.55 * env(t, 1.15, 1.3, 1.5, 1.65) * (left ? 1 : 0) + 0.7 * dive), 0.1 * d * beck - lean, 'YXZ');
    const wink = left ? env(t, 2.1, 2.18, 2.42, 2.5) : 0, blink = bump(t, 0.8, 0.95) + bump(t, 5.9, 6.05), shut = max(ha, pin); P.eyes.forEach((e, i) => { const c = max(shut, blink, i === 0 ? wink : 0); e.g.scale.set(1 + 0.25 * c, max(0.18, 1 - c), 1); e.br.position.y = 0.03 * beck * (i ? 1 : -0.6) + 0.02 * ha; });
    const o1 = left ? env(t, 2.6, 2.75, 3.6, 3.7) : env(t, PINCH - 0.2, PINCH, 9, 9.1); P.laugh.visible = ha > 0.4; P.oh.visible = !P.laugh.visible && o1 > 0.4; P.smile.visible = !P.laugh.visible && !P.oh.visible; P.laugh.scale.y = 1 + 0.25 * shake;
    // sparks and smoke
    spark.visible = (t > KIN - 0.2 && t < KIN + 0.25) || (t > DEAD - 0.12 && t < DEAD + 0.25); const at = t < KIN - 0.2 ? pinchAt : seed; spark.position.set(...at); spark.scale.setScalar(max(0.001, 0.07 * (at === seed ? S(KIN - 0.2, KIN, t) * (1 - S(KIN + 0.1, KIN + 0.25, t)) : 1 - S(DEAD, DEAD + 0.25, t))));
    { const k = clamp((t - DEAD + 0.08) / 1.45), top = 1.42 + 0.66 * (1 - (1 - k) ** 2), low = L(1.4, top, S(0.3, 1, k)), P2 = Array.from({ length: 9 }, (_, i) => { const e = i / 8, y = L(low, top, e); return [FAR + 0.04 + 0.075 * sin(y * 11 - t * 5) * S(1.4, 1.75, y), y, 0.05, k > 0 && k < 1 ? 0.05 * sin(PI * L(0.12, 0.96, e)) * (1 - S(0.55, 1, k)) * S(0, 0.1, k) : 0, 0]; }); smoke.set(P2); }
    // its light on the stones, and inside them
    const here = left ? 1 - inK(0.4) : 1 - outK(0.4), pw = here * (left ? min(1, kin) : 1 - out), through = clamp((t - 3.1) / 0.85), ix = L(-WX - 0.05, WX + 0.05, S(0.1, 0.95, through)); w.light(fk[0], 0.9, pw, 1.35 * env(t, 3.05, 3.3, 3.85, 4.2) * L(1, 0.62, S(0.2, 0.85, through)), ix);
  }, post: glow };
}
// its light on the air: only pixels of the fire's own colours shine
function glow(c, u) { const s = c.getContext('2d').getImageData(0, 0, W, H).data, o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'), im = g.createImageData(W, H), a = im.data, R = 4, B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], hot = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) { const r = s[i * 4], q = s[i * 4 + 1], b = s[i * 4 + 2]; hot[i] = q > 200 && q > b * 1.2 && s[i * 4 + 3] ? 1 : 0; }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; for (let n = 0; n < 4; n++) a[i + n] = s[i + n]; if (s[i + 3] && s[i] + s[i + 1] + s[i + 2] > 40) continue; let n = 99; for (let q = -R; q <= R; q++) for (let p = -R; p <= R; p++) if (x + p >= 0 && x + p < W && y + q >= 0 && y + q < H && hot[(y + q) * W + x + p]) n = min(n, Math.hypot(p, q)); const th = (B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16; if (n <= R && th < 1.05 - n / (R + 0.6) + 0.06 * sin(u * TAU * 18)) { const e = n < 2 ? [122, 196, 84] : [44, 116, 88]; a[i] = e[0]; a[i + 1] = e[1]; a[i + 2] = e[2]; a[i + 3] = 255; } }
  g.putImageData(im, 0, 0); return o; }
sketch('wisp-bandgap', wisp, 1.24, 0.99, 0, T);
