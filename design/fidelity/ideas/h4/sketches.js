// Set h4: the baku, the beast that eats bad dreams. He is the pillow a computer sleeps on (there are real pillows carved in his shape). The computer dreams of
// another computer; the dream goes bad; the pillow lifts its head and drinks the dream through its trunk, swells up with it, sleeper and all, until its
// light runs out through the gold flowers on his coat. The sleeper never wakes. His skin and trunk are bent anew for every picture, so nothing comes apart.
import { THREE, TAU, sin, cos, max, min, floor, S, W, H, m, grp, add, ball, bx, INK, sketch } from '../lib/kit.js';
import { face, zed, show } from '../lib/signs.js';
import { rnd } from '../lib/fx.js';
const PI = Math.PI, T = 9.5, HALF = 1.26, CY = 1.0, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k)), lin = (t, a, b) => clamp((t - a) / (b - a));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const key = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const k = S(K[i - 1][0], K[i][0], t), a = K[i - 1][1], b = K[i][1]; return typeof a === 'number' ? L(a, b, k) : a.map((v, j) => (typeof v === 'number' ? L(v, b[j], k) : L3(v, b[j], k))); } return K.at(-1)[1]; };
const TEAL = '#2fa693', FLAME = '#ee7a34', CREAM = '#fff1cf', GOLD = '#f2bd3a', RED = '#c93b35', CASE = '#d9cba4';
const V = new THREE.Vector3(), C1 = new THREE.Color();

// ---- when things happen, in seconds
const BAD = [0.55, 0.85], SUCK = [2.5, 3.3], RUN = [2.95, 3.85], FILL = [4.0, 4.55], TURN = [6.1, 6.55], EMPTY = [6.5, 7.2], NEW = [8.5, 9.1];

// ---- one skin for all of him, lit from inside at the place where the dream is
const U = () => ({ gP: { value: new THREE.Vector3() }, gR: { value: 0 }, gK: { value: 0 }, gC: { value: new THREE.Color() }, gH: { value: new THREE.Color() }, mA: { value: 0 }, mS: { value: 0 }, mX: { value: new THREE.Vector2() }, mD: { value: 0 }, wave: { value: -9 }, ax: { value: new THREE.Vector3(1, 1, 1) } });
const skinMat = (u, body) => { const mat = new THREE.MeshToonMaterial({ color: TEAL, gradientMap: m('#ffffff').gradientMap, side: THREE.DoubleSide }); mat.onBeforeCompile = (s) => { Object.assign(s.uniforms, u);
  s.vertexShader = 'attribute vec3 dir; varying vec3 vD;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvD = dir;');
  s.fragmentShader = `varying vec3 vD; uniform vec3 gP, gC, gH; uniform float gR, gK, mA, mS, mD, wave; uniform vec2 mX; uniform vec3 ax;
float flower(vec3 d, vec3 c) { vec3 e = normalize(cross(vec3(0.0, 1.0, 0.13), c)), f = cross(c, e); vec3 g = (d - c) * ax / 0.58; vec2 q = vec2(dot(g, e), g.y + 0.0001); if (dot(d, c) < 0.0) return 0.0; float r = length(q), a = atan(q.y, q.x); return r < 0.05 ? 2.0 : r < 0.155 + 0.035 * cos(a * 6.0) ? 1.0 : 0.0; }
float hsh(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
` + s.fragmentShader.replace('#include <color_fragment>', body ? `vec3 dd = normalize(vD); float fl = 0.0;
for (int i = 0; i < 12; i++) { float k = float(i), z = i < 6 ? 1.0 : -1.0; k = mod(k, 6.0); vec3 c = k < 1.0 ? vec3(-0.12, 0.28, 0.95) : k < 2.0 ? vec3(0.5, 0.42, 0.75) : k < 3.0 ? vec3(-0.68, 0.34, 0.65) : k < 4.0 ? vec3(0.24, -0.1, 0.96) : k < 5.0 ? vec3(-0.4, -0.12, 0.88) : vec3(0.75, -0.08, 0.65); c.z *= z; fl = max(fl, flower(dd, normalize(c))); }
if (dd.y < -0.52) diffuseColor.rgb = mod(dd.y * 11.0, 2.0) < 0.75 ? vec3(0.75, 0.16, 0.1) : vec3(1.0, 0.86, 0.6);
if (fl > 0.5) diffuseColor.rgb = fl > 1.5 ? vec3(0.62, 0.13, 0.08) : vec3(0.88, 0.5, 0.045);` : 'if (vD.y > 0.5) diffuseColor.rgb = vec3(0.03, 0.14, 0.14); else if (vD.x > 0.5) diffuseColor.rgb = vec3(0.012, 0.012, 0.018);').replace('#include <opaque_fragment>', `
${body ? 'if (fl > 0.5) { float w = wave - length(dd - normalize(vec3(0.35, 0.0, 0.94))); if (w > 0.0 && w < 1.9) outgoingLight = w < 0.8 ? vec3(1.0, 0.95, 0.62) : vec3(1.0, 0.72, 0.16); }' : ''}
vec2 q = -vViewPosition.xy - (viewMatrix * vec4(gP, 1.0)).xy; float gd = length(q) / max(gR, 0.001);
if (gK > 0.02 && gd < 1.0) { float st = gd < 0.62 ? 1.0 : gd < 0.82 ? 0.6 : 0.28; outgoingLight = mix(outgoingLight, gd < 0.4 ? gH : gC, st * gK);
  if (mS > 0.01) { vec2 p = (q - mX) / mS; p = vec2(cos(mA) * p.x + sin(mA) * p.y, -sin(mA) * p.x + cos(mA) * p.y); vec2 a = abs(p); 
    if (max(a.x, a.y) < 1.0 && hsh(floor(p * 3.5) + 3.0) > mD) { vec3 ink = vec3(0.09, 0.012, 0.03); outgoingLight = ink; vec2 e = vec2(a.x - 0.38, p.y - 0.28); bool eye = max(abs(e.x), abs(e.y)) < 0.25 && abs(abs(e.x) - abs(e.y)) < 0.11; bool mouth = a.x < 0.42 && abs(p.y + 0.38) < 0.1; if (eye || mouth) outgoingLight = gH; } } }
#include <opaque_fragment>`); }; mat.customProgramCacheKey = () => 'baku' + body; return mat; };

// a bent tube through a few points, its thickness given along the way; the end is closed
function hose(p, mat, n = 30, sides = 12) {
  const g = new THREE.BufferGeometry(), N = (n + 2) * (sides + 1), P = new Float32Array(N * 3), D = new Float32Array(N * 3), I = []; for (let i = 0; i <= n; i++) for (let j = 0; j < sides; j++) { const a = i * (sides + 1) + j, b = a + sides + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('dir', new THREE.BufferAttribute(D, 3)); g.setIndex(I); const o = new THREE.Mesh(g, mat); o.frustumCulled = false; p.add(o);
  return { o, set(pts, r, ring = 0) { const c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), tan = new THREE.Vector3(), side = new THREE.Vector3(), up = new THREE.Vector3(0, 0, 1), q = new THREE.Vector3();
    for (let i = 0; i <= n + 1; i++) { const s = min(1, i / n); c.getPoint(s, q); c.getTangent(s, tan); side.crossVectors(up, tan).normalize(); up.crossVectors(tan, side).normalize(); const e = i > n ? 0.001 : r(s); if (i > n) q.addScaledVector(tan, -0.03 * ring);
      for (let j = 0; j <= sides; j++) { const a = j / sides * TAU, k = (i * (sides + 1) + j) * 3; for (let x = 0; x < 3; x++) P[k + x] = q.getComponent(x) + e * (cos(a) * side.getComponent(x) + sin(a) * up.getComponent(x)); D[k] = i > n ? 1 : 0; D[k + 1] = ring && i < n - 1 && i > 6 && i % 4 === 0 ? 1 : 0; } }
    g.attributes.position.needsUpdate = g.attributes.dir.needsUpdate = true; g.computeVertexNormals(); return c; } };
}

// ---- the dream: flat pictures on a plane that faces the viewer, every point of which can be drawn into the trunk
const DR = { yaw: 0.55, pitch: 0.32 }, E1 = new THREE.Vector3(cos(DR.yaw), 0, -sin(DR.yaw)), E2 = new THREE.Vector3(-sin(DR.yaw) * sin(DR.pitch), cos(DR.pitch), -cos(DR.yaw) * sin(DR.pitch)), EN = new THREE.Vector3().crossVectors(E1, E2);
function dream(G) {
  const parts = [], mk = (pts, idx, col, lay) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts.length * 3), 3)); g.setIndex(idx); const mat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }), o = new THREE.Mesh(g, mat); o.frustumCulled = false; o.userData.detached = true; G.add(o); const q = { o, pts, lay, mat }; parts.push(q); return q; };
  const quad = (a, b, c, d, col, lay, n = 6) => { const P = [], I = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const u = i / n, v = j / n, x = [0, 1].map((k) => L(L(a[k], b[k], u), L(d[k], c[k], u), v)); P.push(x); if (i < n && j < n) { const s = j * (n + 1) + i; I.push(s, s + 1, s + n + 1, s + 1, s + n + 2, s + n + 1); } } return mk(P, I, col, lay); };
  const rect = (x, y, w, h, col, lay) => quad([x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2], col, lay);
  const line = (x0, y0, x1, y1, w, col, lay) => { const d = Math.hypot(x1 - x0, y1 - y0), a = (y0 - y1) / d * w / 2, b = (x1 - x0) / d * w / 2; return quad([x0 - a, y0 - b], [x1 - a, y1 - b], [x1 + a, y1 + b], [x0 + a, y0 + b], col, lay, 3); };
  const CIR = [[0, 0, 0.3], [-0.31, -0.05, 0.19], [0.31, -0.05, 0.19], [-0.17, 0.16, 0.2], [0.15, 0.18, 0.21], [-0.13, -0.17, 0.18], [0.16, -0.16, 0.18]], far = (a) => { let r = 0; const c = cos(a), s = sin(a); for (const [x, y, q] of CIR) { const b = x * c + y * s, d = b * b - (x * x + y * y - q * q); if (d > 0) r = max(r, b + Math.sqrt(d)); } return r; };
  const cloud = (k, col, lay) => { const P = [[0, 0]], I = [], A = 96, R = 7; for (let j = 1; j <= R; j++) for (let i = 0; i < A; i++) P.push([i / A * TAU, j / R, k]); for (let i = 0; i < A; i++) { const n = (i + 1) % A; I.push(0, 1 + i, 1 + n); for (let j = 0; j < R - 1; j++) { const a = 1 + j * A; I.push(a + i, a + A + i, a + n, a + n, a + A + i, a + A + n); } } const q = mk(P, I, col, lay); q.polar = true; return q; };
  const rim = cloud(0, '#aebbe8', -0.02), fill = cloud(0.045, '#eef2ff', 0);
  quad([0.17, -0.2], [0.24, -0.15], [0.24, 0.24], [0.17, 0.2], '#a89a74', 0.02); const top = quad([-0.21, 0.2], [0.17, 0.2], [0.24, 0.24], [-0.13, 0.24], '#f0e4c0', 0.02), box = rect(-0.02, 0, 0.38, 0.4, CASE, 0.03), scr = rect(-0.02, 0.045, 0.3, 0.23, '#17383a', 0.05); rect(0.07, -0.13, 0.12, 0.03, '#6f6650', 0.05);
  const ok = [rect(-0.09, 0.075, 0.045, 0.075, '#8dffc0', 0.07), rect(0.05, 0.075, 0.045, 0.075, '#8dffc0', 0.07), rect(-0.02, -0.02, 0.1, 0.03, '#8dffc0', 0.07), rect(-0.08, 0.0, 0.03, 0.03, '#8dffc0', 0.07), rect(0.04, 0.0, 0.03, 0.03, '#8dffc0', 0.07)];
  const no = [-0.09, 0.05].flatMap((x) => [line(x - 0.045, 0.035, x + 0.045, 0.125, 0.032, '#fff4e0', 0.07), line(x - 0.045, 0.125, x + 0.045, 0.035, 0.032, '#fff4e0', 0.07)]).concat([0, 1, 2, 3].map((i) => line(-0.11 + i * 0.045, i % 2 ? -0.015 : -0.045, -0.065 + i * 0.045, i % 2 ? -0.045 : -0.015, 0.028, '#fff4e0', 0.07)));
  const col = (q, a, b, k) => q.mat.color.set(a).lerp(C1.set(b), k);
  return { set({ at, size, bad, spin, shake, tip, k, t }) {
    const vis = size > 0.03 && k < 1; parts.forEach((q) => { q.o.visible = vis; }); if (!vis) return; ok.forEach((q) => { q.o.visible = bad < 0.5; }); no.forEach((q) => { q.o.visible = bad >= 0.5; });
    col(fill, '#eef2ff', '#6b4d86', bad); col(rim, '#aebbe8', '#35234f', bad); col(scr, '#17383a', '#e2312b', bad); col(box, CASE, '#d9a886', bad); col(top, '#f0e4c0', '#f0c4a0', bad);
    const tx = V.set(...tip).sub(new THREE.Vector3(...at)), gx = tx.dot(E1), gy = tx.dot(E2), gz = tx.dot(EN), ca = cos(spin), sa = sin(spin);
    for (const q of parts) { const P = q.o.geometry.attributes.position; q.pts.forEach((p, i) => { let x, y; if (q.polar) { if (p.length < 3) { x = y = 0; } else { const a = p[0], saw = Math.abs(((a / TAU * 13 + 0.02 * sin(t * 19)) % 1 + 1) % 1 - 0.5) * 2, r = (far(a) * (1 + 0.025 * sin(a * 3 + t * TAU / T * 6)) * (1 + bad * (0.2 * saw - 0.12)) - p[2]) * p[1]; x = r * cos(a); y = r * sin(a); } } else { x = p[0] + shake[0]; y = p[1] - 0.01 + shake[1]; [x, y] = [ca * x - sa * y, sa * x + ca * y]; }
        x *= size; y *= size; let z = q.lay; const d = Math.hypot(x - gx, y - gy), g = k > 0 ? S(0, 1, clamp(k * 2.1 - d * 1.15)) : 0, w = g * (1 - g) * 0.5; // the near side goes first, and it all turns a little on its way in
        const nx = -(y - gy) * w, ny = (x - gx) * w; x = L(x, gx, g) + nx; y = L(y, gy, g) + ny; z = L(z, gz, g);
        P.setXYZ(i, at[0] + E1.x * x + E2.x * y + EN.x * z, at[1] + E1.y * x + E2.y * y + EN.y * z, at[2] + E1.z * x + E2.z * y + EN.z * z); }); P.needsUpdate = true; }
  } };
}

// ---- the sleeper: an old computer, always asleep
function sleeper(p) {
  const g = grp(p), q = grp(g), F = 0.206; bx(q, CASE, 0.5, 0.5, 0.4, 0, 0.27, 0); bx(q, '#b9ab84', 0.44, 0.04, 0.34, 0, 0.02, 0); bx(q, '#17383a', 0.4, 0.3, 0.02, 0, 0.335, F - 0.005); bx(q, '#6f6650', 0.17, 0.035, 0.02, 0.1, 0.1, F - 0.005);
  const arc = (x, y, r, up, w = 0.022) => { const o = add(q, new THREE.TorusGeometry(r, w, 5, 12, PI), '#8dffc0', x, y, F + 0.012); if (!up) o.rotation.z = PI; return o; };
  const lids = [-0.095, 0.095].map((x) => arc(x, 0.375, 0.05, 0)), smile = arc(0, 0.27, 0.04, 0, 0.018), brows = [-1, 1].map((s) => { const o = bx(q, '#8dffc0', 0.1, 0.026, 0.02, s * 0.095, 0.435, F + 0.012); o.rotation.z = s * -0.45; return o; }), sad = arc(0, 0.235, 0.045, 1, 0.018);
  const drop = ball(q, '#7fd0ff', 0.042, 0.2, 0.6, 0.2, 1, 1.35, 1); drop.userData.detached = true;
  return { g, q, set(worry, t, breath) { brows.forEach((o, i) => { o.visible = worry > 0.4; o.position.y = 0.44 - 0.012 * sin(t * 30 + i); }); smile.visible = worry <= 0.4; sad.visible = !smile.visible; lids.forEach((o) => { o.scale.y = worry > 0.4 ? 0.45 : 1; o.position.y = worry > 0.4 ? 0.36 : 0.375; }); smile.scale.set(1 + 0.25 * breath, 1, 1); const k = ((t - 0.95) / 0.8) % 1; show(drop, worry > 0.6 && k >= 0 ? env(k, 0, 0.15, 0.8, 1) : 0); drop.position.set(0.29, 0.5 - 0.2 * k, 0.12); } };
}

function baku() {
  const G = new THREE.Group(), u = U(), hide = skinMat(u, true), pipe = skinMat(u, false);
  // the body: one ball of skin, flat under him and square like a cushion when he lies down, round when he is full
  const bg = new THREE.BufferGeometry().copy(new THREE.SphereGeometry(1, 48, 30)), B0 = bg.attributes.position.array.slice(); bg.setAttribute('dir', new THREE.BufferAttribute(B0.slice(), 3)); const body = new THREE.Mesh(bg, hide); body.frustumCulled = false; G.add(body);
  const neck = hose(G, pipe, 10, 14), trunk = hose(G, pipe, 36, 12), tail = hose(G, pipe, 12, 8), tuft = [0, 1, 2, 3].map((i) => { const o = ball(G, i % 2 ? '#ffa23f' : FLAME, 1, 0, 0, 0); return o; });
  const cush = grp(G), pad = ball(cush, RED, 0.4, 0, 0, 0, 1.0, 0.2, 0.82), cord = add(cush, new THREE.TorusGeometry(0.4, 0.024, 6, 30), GOLD); cord.rotation.x = PI / 2; cord.scale.y = 0.82; for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { ball(cush, GOLD, 0.05, x * 0.3, -0.01, z * 0.24); }
  const host = sleeper(G), D = dream(G), dots = [0, 1].map((i) => { const o = ball(G, '#eef2ff', 0.05 + 0.025 * i, 0, 0, 0); o.userData.detached = true; o.material = o.material.clone(); return o; });
  // the head: looks along +x
  const HD = grp(G); const skull = ball(HD, TEAL, 0.27, 0, 0, 0, 1.05, 1, 0.98), cheeks = [1, -1].map((s) => ball(HD, TEAL, 0.15, 0.1, -0.1, s * 0.14)), jaw = ball(HD, CREAM, 0.13, 0.13, -0.2, 0, 1.2, 0.6, 1);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 11; i++) { const a = (i + j / 2) / 11 * TAU, r = j ? 0.24 : 0.285; ball(HD, i % 2 ^ j ? CREAM : '#f1d8a0', j ? 0.115 : 0.1, j ? -0.24 : -0.13, 0.02 + r * cos(a), r * sin(a) * 0.98); }
  const ears = [1, -1].map((s) => { const g = grp(HD, -0.05, 0.12, s * 0.235); ball(g, TEAL, 0.17, 0, 0.05, s * 0.09, 0.4, 0.95, 0.9); ball(g, FLAME, 0.115, 0.045, 0.05, s * 0.095, 0.4, 0.95, 0.9); return { g, s }; });
  const eyes = [1, -1].map((s) => { const g = grp(HD, 0.205, 0.075, s * 0.145); g.rotation.y = -s * 0.5; const w = ball(g, '#fff8d8', 0.082, 0, 0, 0, 0.65, 1, 1), p = ball(g, INK, 0.047, 0.04, 0, 0, 0.6, 1, 1), lid = add(g, new THREE.TorusGeometry(0.058, 0.021, 5, 12, PI), INK, 0.045, 0.02, 0); lid.rotation.set(0, PI / 2, PI); const brow = ball(HD, FLAME, 0.09, 0.2, 0.185, s * 0.14, 0.6, 0.5, 1.05); brow.rotation.x = s * -0.35; return { g, w, p, lid, brow, s }; });
  const tusks = [1, -1].map((s) => { const o = add(HD, new THREE.ConeGeometry(0.052, 0.34, 7), '#fffaf0', 0.31, -0.14, s * 0.2); o.rotation.set(s * 0.25, 0, -1.72); return o; });
  // paws of a tiger
  const LEGS = [[0.62, -0.45, 1], [0.62, -0.45, -1], [-0.62, -0.42, 1], [-0.62, -0.42, -1]].map(([dx, dy, s], i) => { const arm = hose(G, m(FLAME), 6, 10), paw = grp(G); ball(paw, '#ffa851', 0.125, 0, 0, 0, 1.15, 0.8, 1); for (const z of [-0.07, 0, 0.07]) ball(paw, CREAM, 0.045, 0.125, -0.02, z); for (const x of [-0.055, 0.015]) { const o = add(paw, new THREE.TorusGeometry(0.112, 0.016, 5, 12, PI), '#7a3018', x, 0, 0); o.rotation.y = PI / 2; o.scale.y = 0.86; } return { arm, paw, dx, dy, s, front: i < 2, hip: i < 2 ? null : ball(G, FLAME, 0.21, 0, 0, 0, 1.1, 1, 0.8) }; });
  const zs = [0, 1].map(() => { const f = face(G, 0, 0, 0), z = zed(f, '#cfe3ff', 1); return { f, z }; });
  const bits = Array.from({ length: 9 }, (_, i) => { const f = face(G, 0, 0, 0), o = bx(f, i % 3 ? '#ffd75e' : '#fff3b0', 1, 1, 0.2, 0, 0, 0); o.material = o.material.clone(); o.material.emissive.set(i % 3 ? '#a87a10' : '#a89a50'); return { f, i }; });
  const lamp = new THREE.PointLight('#ff6a3c', 0, 3, 1.2); G.add(lamp);
  let glow = { k: 0, x: 0, y: 0, gold: 0 };
  return { G, tick(uu) {
    const t = ((uu % 1) + 1) % 1 * T, breath = sin(TAU * t / T * 5);
    // how full he is: arrives with an overshoot, is squeezed once, and goes down slowly
    const full = t < TURN[0] ? S(FILL[0], FILL[1], t) * (1 + 0.1 * bump(t, 4.35, 4.85)) : (1 - S(EMPTY[0], EMPTY[1], t)) * (1 - 0.16 * bump(t, TURN[0], EMPTY[0] + 0.2)), held = env(t, 4.3, 4.6, 6.0, 6.2), wake = env(t, 1.0, 1.45, 7.75, 8.35);
    const buck = [[4.72, 2.5], [5.12, 0.95], [5.5, 3.3], [5.86, 1.5]].map(([s, a]) => ({ k: bump(t, s - 0.13, s + 0.24), a })), kick = buck.reduce((s, b, i) => s + b.k * (i % 2 ? -1 : 1), 0), any = min(1, buck.reduce((s, b) => s + b.k, 0));
    const gulp = bump(t, 3.92, 4.2), a = 0.74 + 0.02 * full - 0.02 * gulp, b = L(0.32 + 0.008 * breath + 0.035 * wake, 0.6, full), c = L(0.43, 0.62, full), cy = b + 0.0 + 0.012 * full, cx = -0.22, round = clamp(full);
    // the skin, pushed out from inside where the thing in there kicks
    const P = bg.attributes.position, at = (n, far = 1) => { const e = L(0.72, 1, round), q = n.map((v) => Math.sign(v) * Math.abs(v) ** e), l = L(Math.hypot(...q.map((v) => Math.abs(v) ** 2.6)) ** 0.0, 1, 1); let push = 0; for (const f of buck) if (f.k > 0.01) { const x = cos(f.a), y = sin(f.a), d = n[0] * (E1.x * x + E2.x * y) + n[1] * (E1.y * x + E2.y * y) + n[2] * (E1.z * x + E2.z * y); push += 0.24 * f.k * S(0.72, 1, d); } const s = far * l * (1 + push); return [cx + q[0] * a * s, max(0.015, cy + q[1] * b * s), q[2] * c * s]; };
    for (let i = 0; i < P.count; i++) { const p = at([B0[i * 3], B0[i * 3 + 1], B0[i * 3 + 2]]); P.setXYZ(i, ...p); } P.needsUpdate = true; bg.computeVertexNormals();
    const topY = max(at([0.12, 0.99, 0])[1], at([-0.25, 0.96, 0])[1], at([-0.5, 0.86, 0])[1], at([0.5, 0.86, 0])[1], at([-0.35, 0.86, 0.35])[1], cy + b);
    // the sleeper rides on the cushion
    const roll = 0.1 * kick + 0.05 * sin(t * 7) * held, hy = topY + 0.035; cush.position.set(cx, topY - 0.005, 0); cush.rotation.set(0, 0, roll * 0.6); host.g.position.set(cx - 0.02, hy + 0.03 + 0.05 * any * 0.6, 0); host.g.rotation.set(0, 0.32, roll, 'YXZ');
    const worry = env(t, 0.68, 0.8, 3.0, 3.1); host.q.position.x = 0.012 * worry * sin(t * 42) * (t < 3 ? 1 : 0); host.set(worry, t, breath);
    // the head
    const [hp, look] = key(t, [[0, [[0.7, 0.33, 0.06], [0, 0.42, 0]]], [1.15, [[0.7, 0.33, 0.06], [0, 0.42, 0]]], [1.75, [[0.84, 0.84, 0.05], [0.28, 0.4, 0]]], [2.4, [[0.86, 0.86, 0.05], [0.34, 0.36, 0]]], [2.7, [[0.88, 0.8, 0.05], [0.42, 0.3, 0]]], [3.3, [[0.86, 0.84, 0.05], [0.36, 0.3, 0]]], [3.7, [[0.88, 0.86, 0.05], [0.1, 0.4, 0]]], [4.05, [[0.86, 0.94, 0.05], [0.3, 0.42, 0]]], [4.4, [[0.9, 0.8, 0.05], [-0.1, 0.5, 0]]], [6.05, [[0.9, 0.8, 0.05], [-0.06, 0.5, 0]]], [6.35, [[0.86, 0.72, 0.05], [-0.22, 0.5, 0]]], [6.85, [[0.82, 0.78, 0.05], [0.2, 0.42, 0]]], [7.1, [[0.8, 0.82, 0.05], [0.34, 0.42, 0]]], [7.55, [[0.82, 0.76, 0.05], [0.0, 0.42, 0]]], [8.3, [[0.7, 0.33, 0.06], [0, 0.42, 0]]], [T, [[0.7, 0.33, 0.06], [0, 0.42, 0]]]]);
    const shake = held * 0.012 * sin(t * 44); HD.position.set(hp[0] + shake, hp[1] + 0.02 * kick + (1 - wake) * 0.005 * breath, hp[2]); HD.rotation.set(0, -look[1], look[0] + 0.06 * kick, 'YZX'); HD.updateMatrixWorld(true); const loc = (x, y, z) => HD.localToWorld(V.set(x, y, z)).toArray();
    neck.set([at([0.5, 0.25, 0], 0.55), at([0.86, 0.42, 0], 0.86), loc(-0.12, -0.02, 0)], (s) => L(0.3, 0.215, s) + 0.07 * bump(t, 3.95, 4.3) * bump(s, 0.1 + 0.5 * (1 - lin(t, 3.95, 4.3)), 0.7 + 0.4 * (1 - lin(t, 3.95, 4.3))));
    const mouth = bump(t, 3.72, 4.15), puff = 0.35 * env(t, 3.68, 3.85, 3.98, 4.15) + 0.28 * held + 0.3 * env(t, 6.85, 6.98, 7.02, 7.12); cheeks.forEach((o) => o.scale.setScalar(1 + puff)); jaw.position.y = -0.2 - 0.02 * mouth;
    ears.forEach(({ g, s }) => { const flap = 0.5 * bump(t, 1.25, 1.6) + 0.35 * bump(t, 3.95, 4.25) + 0.25 * any + 0.12 * sin(t * 24) * env(t, SUCK[0], 2.7, 3.2, 3.4); g.rotation.set(s * (L(0.75, -0.1, wake) - flap), 0, 0); });
    // one eye first, then both
    const calm = env(t, 6.75, 6.95, T, T + 1), wide = 0.22 * env(t, 1.5, 1.7, 2.1, 2.3) + 0.35 * env(t, 3.75, 3.9, 4.3, 4.5) + 0.12 * held;
    eyes.forEach(({ g, w, p, lid, brow, s }, i) => { const o = S(0.98 + 0.28 * i, 1.12 + 0.28 * i, t) * (1 - S(6.12, 6.2, t)) * (1 - bump(t, 1.86, 2.02)) * (1 - 0.35 * env(t, SUCK[0], 2.65, 3.3, 3.5)); g.scale.setScalar(1 + wide); w.visible = p.visible = o > 0.12; w.scale.y = max(0.1, o); p.scale.y = max(0.1, min(1, o * 1.2)); lid.visible = o <= 0.12; const lk = key(t, [[0, [0, 0]], [1.15, [0.2, 0.0]], [1.35, [0.9, -0.5]], [3.6, [0.8, -0.4]], [3.75, [-0.9, 0]], [4.1, [0.4, 0]], [4.6, [-0.5, -0.8 * s]], [5.2, [0.8, -0.3]], [5.9, [-0.5, 0]], [T, [0, 0]]]); p.position.set(0.04, lk[0] * 0.03, -lk[1] * 0.028); lid.rotation.x = calm || t < 1 ? PI : t > 6 && t < 6.8 ? 0 : PI; brow.position.y = 0.185 + 0.03 * wide / 0.3 - 0.03 * env(t, SUCK[0], 2.65, 3.3, 3.5) - 0.02 * (1 - wake) - 0.035 * env(t, 6.05, 6.2, 6.6, 6.8); });
    // the trunk: curled up; up and over to the dream; pinched shut; up for the hiccup
    const REST = [[0.38, -0.1, 0], [0.54, -0.2, 0], [0.7, -0.2, 0], [0.82, -0.11, 0], [0.82, 0.04, 0]], REACH = [[0.42, 0.06, 0], [0.55, 0.34, 0], [0.42, 0.66, 0], [0.12, 0.85, 0], [-0.24, 0.86, 0]], SHUT = [[0.38, -0.08, 0], [0.48, -0.24, 0], [0.47, -0.4, 0], [0.56, -0.5, 0], [0.68, -0.44, 0]], HICK = [[0.4, -0.02, 0], [0.55, 0.08, 0], [0.62, 0.26, 0], [0.6, 0.44, 0], [0.64, 0.6, 0]], WIND = REACH.map(([x, y, z], i) => [x + 0.03 * i, y - 0.03 * i, z]);
    const tr = key(t, [[0, REST], [1.35, REST], [1.62, SHUT.map((p, i) => [p[0] + 0.06 * i, p[1] + 0.09 * i, 0])], [2.12, REACH], [2.36, WIND], [2.52, REACH], [3.45, REACH], [3.95, HICK], [4.45, SHUT], [6.7, SHUT], [7.02, HICK], [7.4, HICK], [7.75, SHUT], [8.35, REST], [T, REST]]);
    const sniff = env(t, 2.05, 2.15, 2.4, 2.5) * sin(t * 34) * 0.02, root = loc(0.15, -0.03, 0), pts = [loc(0.02, 0, 0), root, ...tr.map((p, i) => [HD.position.x + p[0] + 0.012 * i * kick, max(0.1, HD.position.y + p[1] + sniff * i * 0.5 + 0.012 * i * held * sin(t * 16 + i)), HD.position.z + p[2] + 0.02 * i])];
    const run = lin(t, ...RUN), bs = 1.0 - 0.95 * run, on = env(t, RUN[0], RUN[0] + 0.1, RUN[1] - 0.05, RUN[1] + 0.05), hic = bump(t, 6.98, 7.2);
    const curve = trunk.set(pts, (s) => L(0.165, 0.072, S(0, 0.75, s)) + 0.03 * S(0.9, 1, s) * (1 + 0.8 * env(t, 2.1, 2.5, 3.2, 3.4) - 1.1 * held) + 0.115 * on * Math.exp(-(((s - bs) / 0.1) ** 2)) + 0.03 * hic * S(0.7, 1, s), 1), tip = curve.getPoint(1).toArray(), lump = curve.getPoint(clamp(bs));
    tusks.forEach((o, i) => { o.position.z = (i ? -1 : 1) * (0.2 + 0.03 * puff); });
    // legs lie on the floor; when he is full they stick out of the ball
    LEGS.forEach(({ arm, paw, dx, dy, s, front, hip }, i) => { const sh = at([dx * 0.8, dy, s * 0.72], L(0.74, 0.92, round)), lie = front ? [cx + 0.86, 0.1, s * 0.36] : [cx - 0.26, 0.1, s * 0.53], out = at([dx, dy * 1.15, s * 0.66], 1), air = [out[0] + (front ? 0.13 : -0.1), out[1] - 0.05 + 0.05 * sin(t * 15 + i * 1.7) * held + 0.02 * kick, out[2] + s * 0.12], f = L3(lie, air, S(0.1, 0.9, full)), mid = L3(sh, f, 0.5); mid[1] += 0.06 * (1 - full); hip?.position.set(...sh); arm.set([sh, mid, f], (q) => L(0.19, 0.105, q)); paw.position.set(...f); paw.rotation.set(0, front ? 0 : L(-s * 0.3, PI - s * 0.7, 0), -0.5 * full * (front ? -1 : 1) + 0.0); });
    const tb = at([-0.93, 0.25, 0], 0.93), sw = 0.09 * sin(TAU * t / T * 4) + 0.16 * env(t, 1.3, 1.6, 2.4, 2.8) * sin(t * 9) + 0.2 * any, te = [tb[0] - 0.24, tb[1] - 0.02 + 0.16 * wake + 0.14 * full, 0.12 + sw]; tail.set([at([-0.8, 0.2, 0], 0.7), tb, L3(tb, te, 0.6).map((v, i) => v + (i === 1 ? 0.07 : 0)), te], (s) => L(0.075, 0.045, s)); tuft.forEach((o, i) => { o.position.set(te[0] - 0.03 - 0.045 * i, te[1] + [0, 0.05, -0.05, 0.02][i], te[2] + 0.03 * sin(i * 2.4)); o.scale.set(0.11 - 0.012 * i, 0.085 - 0.01 * i, 0.075 - 0.008 * i); });
    // the dream
    const size = t > NEW[0] - 0.01 ? S(0, 0.75, lin(t, ...NEW)) * (1 + 0.1 * sin(PI * lin(t, ...NEW))) : 1, bad = S(BAD[0], BAD[1], t) * (t < 8 ? 1 : 0), trem = bad * env(t, 0.6, 0.9, 9, 9.1), k = t < 8 ? lin(t, ...SUCK) : 0, home = [-0.12, 1.8 + 0.015 * sin(TAU * t / T * 3), 0.0];
    const lean = 0.05 * env(t, 2.3, 2.5, 3.5, 3.6); D.set({ at: [home[0] + lean, home[1], home[2]], size: size * 1.02, bad, spin: 0.09 * sin(t * 21) * trem + 0.05 * sin(TAU * t / T * 4) * (1 - trem), shake: [0.012 * trem * sin(t * 47), 0.01 * trem * sin(t * 39)], tip, k, t });
    if (t > SUCK[1] && t < NEW[0]) D.set({ size: 0, k: 1 });
    dots.forEach((o, i) => { const s = t > 8 ? S(8.3 + 0.12 * i, 8.45 + 0.12 * i, t) : 1 - S(2.5 + 0.08 * (1 - i), 2.62 + 0.08 * (1 - i), t); show(o, s); o.position.set(-0.56 + 0.05 * i, [1.24, 1.38][i] + 0.012 * sin(TAU * t / T * 6 + i), 0.12); o.material.color.set('#eef2ff').lerp(C1.set('#6b4d86'), bad); });
    // still asleep, all the way through
    zs.forEach(({ f, z }, i) => { const s = (t - 3.3 - i * 0.55) / 1.1, kk = s - floor(s), live = s > 0 && t - kk * 1.1 < 7.2; f.position.set(cx - 0.34 - 0.2 * kk, min(hy, cy + b + 0.035) + 0.48 + 0.38 * kk, 0.15); show(z, live ? env(kk, 0, 0.2, 0.75, 1) * (0.17 + 0.09 * kk) : 0); });
    // the light: runs down the trunk with the lump, fills him, turns gold, and leaves through the flowers
    const gold = S(TURN[0], TURN[1] - 0.1, t), inB = S(4.0, 4.25, t), bc = [cx + 0.18, cy + 0.02, 0.35], head = loc(0, 0, 0.1), p = t < RUN[1] ? lump.toArray() : L3(head, bc, S(3.9, 4.25, t));
    u.gP.value.set(...p); u.gR.value = t < RUN[1] ? 0.24 : L(0.26, 0.56, inB) * (1 - 0.25 * S(TURN[0], TURN[1], t) + 0.2 * bump(t, TURN[0], TURN[1])) * L(1, 0.7, S(EMPTY[0], EMPTY[1], t)); const thr = 0.86 + 0.14 * sin(t * 13); u.gK.value = env(t, RUN[0], RUN[0] + 0.1, 6.55, 7.0) * L(1, thr, inB); u.gC.value.set('#ff4a2a').lerp(C1.set('#ffb020'), gold); u.gH.value.set('#ff9a4a').lerp(C1.set('#fff0a0'), gold);
    u.mS.value = 0.21 * S(4.12, 4.35, t); u.mA.value = 0.25 * sin(t * 5) + 0.5 * kick + 0.1 * sin(t * 40) * held; const kx = buck.reduce((s, b) => [s[0] + b.k * cos(b.a), s[1] + b.k * sin(b.a)], [0, 0]); u.mX.value.set(0.13 * kx[0], 0.11 * kx[1]); u.mD.value = t > 7.5 || t < 4 ? 1 : 1.02 * lin(t, TURN[0] + 0.05, TURN[1] + 0.05); u.ax.value.set(a, b, c); u.wave.value = t > 6.3 && t < 8.3 ? L(0, 4, lin(t, 6.3, 8.3)) : -9;
    lamp.position.set(p[0] + 0.3, p[1] + 0.2, p[2] + 0.9); lamp.color.copy(u.gC.value); lamp.intensity = 0.7 * u.gK.value;
    const yx = p[0] * E1.x + p[2] * E1.z, yy = p[0] * E2.x + (p[1] - CY) * E2.y + p[2] * E2.z; glow = { k: u.gK.value * L(0.35, 1, inB), r: L(16, 47, S(4.0, 4.5, t)), x: W / 2 + yx * H / 2 / HALF, y: H / 2 - yy * H / 2 / HALF, gold };
    // the hiccup: what is left of it, a few bits of light
    bits.forEach(({ f, i }) => { const kk = lin(t, 6.98 + 0.05 * i, 7.65 + 0.06 * i), sp = (rnd(i, 4) - 0.5); const o = t < 7.12 ? tip : [1.42, 1.4, 0.15]; f.position.set(o[0] + sp * 0.8 * S(0, 0.5, kk) - 0.12 * kk, o[1] + 0.05 + (0.3 + 0.4 * rnd(i, 7)) * (1 - (1 - kk) ** 2), o[2] + sp * 0.2 * kk); show(f, kk > 0 && kk < 1 ? (0.055 + 0.05 * rnd(i, 2)) * (1 - S(0.5, 1, kk)) : 0); });
  }, post(c) { if (glow.k < 0.03) return c; const g = c.getContext('2d'), im = g.getImageData(0, 0, W, H), d = im.data, near = [[0xa8, 0x2c, 0x2a], [0xc8, 0x8a, 0x22]][glow.gold > 0.5 ? 1 : 0], B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) { const i = (y * W + x) * 4; if (d[i + 3]) continue; const q = Math.hypot(x - glow.x, y - glow.y) / glow.r; if (q > 1) continue; if ((B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16 < glow.k * (1 - q) * 1.3) { d[i] = near[0]; d[i + 1] = near[1]; d[i + 2] = near[2]; d[i + 3] = 255; } } g.putImageData(im, 0, 0); return c; } };
}
sketch('baku-vmm', baku, HALF, CY, 0, T);
