// The hole that walks. A guard stands on his gold plate, whose value is 101. A flat blue tile with a hole in it, eyes on its rim and the jaws of an antlion
// inside, creeps over the plate and under his feet. Whatever is read through the tile is nought, so the 101 is 000, the guard goes blank from the feet up, and down he goes.
import { THREE, W, H, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, INK, sketch } from '../lib/kit.js';
import { face } from '../lib/signs.js';
const PI = Math.PI, T = 8.6, HALF = 1.02, CY = 0.6, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const key = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return L(K[i - 1][1], K[i][1], S(K[i - 1][0], K[i][0], t)); return K.at(-1)[1]; };
const PX = 0.42, HX = -0.48, TOP = 0.17; // the plate, the hole's own place, the height of the hole's rim
const BLUE = '#2f9fd6', LIGHT = '#8fe4ff', GOLD = '#e8b23c';

// the guard and the jaws are cut off at the hole; the guard also goes blank, from the feet up, inside the light
const uni = () => ({ cut: { value: -9 }, blank: { value: -9 } });
const skin = (u) => { const M = new Map(); return (o) => { const c = o.material.color.getHex(); if (!M.has(c)) { const q = o.material.clone(); q.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xyz;'); s.fragmentShader = 'varying vec3 vW; uniform float cut, blank;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', 'if (vW.y < cut) discard;').replace('#include <opaque_fragment>', 'if (vW.y < blank) { float l = dot(outgoingLight, vec3(0.3, 0.59, 0.11)); outgoingLight = blank - vW.y < 0.05 ? vec3(1.0) : l > 0.75 ? vec3(1.0) : l > 0.3 ? vec3(0.42, 0.78, 0.95) : l > 0.03 ? vec3(0.2, 0.5, 0.76) : vec3(0.05, 0.17, 0.36); }\n#include <opaque_fragment>'); }; q.customProgramCacheKey = () => 'h13hole'; M.set(c, q); } o.material = M.get(c); }; };
const dress = (g, f) => g.traverse((o) => { if (o.isMesh) f(o); });

function guard(p) {
  const g = grp(p), B = grp(g), STEEL = '#b9c6da', DARK = '#59637c';
  const feet = [-1, 1].map((s) => { const f = grp(g, 0, 0, s * 0.09); bx(f, DARK, 0.17, 0.09, 0.12, 0.02, 0.045, 0); bx(f, DARK, 0.09, 0.14, 0.09, -0.01, 0.13, 0); return f; });
  const chest = add(B, new THREE.CylinderGeometry(0.13, 0.185, 0.3, 12), STEEL, 0, 0.3, 0); bx(B, '#d8483e', 0.06, 0.24, 0.17, 0.145, 0.29, 0).rotation.z = 0.18; add(B, new THREE.CylinderGeometry(0.185, 0.19, 0.06, 12), DARK, 0, 0.17, 0);
  const arms = [-1, 1].map((s) => { const a = grp(B, 0, 0.4, s * 0.15); ball(a, STEEL, 0.075, 0, 0, 0); const o = add(a, new THREE.CylinderGeometry(0.045, 0.045, 0.2, 8), DARK, 0, -0.1, 0); ball(a, '#e9eef8', 0.065, 0, -0.21, 0); return { a, s }; });
  const N = grp(B, 0, 0.5, 0); ball(N, STEEL, 0.185, 0, 0.1, 0, 1, 1.05, 1); add(N, new THREE.CylinderGeometry(0.19, 0.17, 0.07, 14), '#8b98b4', 0, -0.01, 0); bx(N, INK, 0.08, 0.1, 0.27, 0.148, 0.11, 0);
  const eyes = [-1, 1].map((s) => bx(N, '#fff3c4', 0.03, 0.065, 0.055, 0.186, 0.11, s * 0.065));
  const plume = [0, 1, 2, 3].map((i) => ball(N, i % 2 ? '#ff6a4e' : '#d8483e', 0.075 - i * 0.008, -0.02 - i * 0.065, 0.31 + 0.02 * i - 0.02 * i * i, 0));
  return { g, B, N, feet, arms, eyes, plume };
}
const digit = (p, x) => { const g = grp(p, x, 0, 0), one = grp(g), nil = grp(g), q = (o, x, y, w, h) => { const b = bx(o, '#ffffff', w, h, 0.05, x, y, 0); b.material = new THREE.MeshBasicMaterial({ color: '#ffe27a' }); return b; };
  q(one, 0, 0, 0.05, 0.25); q(one, -0.04, 0.085, 0.05, 0.05); q(one, 0, -0.105, 0.15, 0.045); for (const k of [-1, 1]) { q(nil, k * 0.055, 0, 0.045, 0.25); q(nil, 0, k * 0.103, 0.15, 0.045); } return { g, one, nil, all: [...one.children, ...nil.children] }; };

function hole() {
  const G = new THREE.Group(), O = grp(G, 0, 0, 0), u = uni(), uj = uni();
  // the plate: the memory he guards
  bx(O, '#a8742a', 0.74, 0.05, 0.74, PX, 0.025, 0); bx(O, GOLD, 0.66, 0.02, 0.66, PX, 0.055, 0);
  // the tile
  const K = grp(O), R = 0.43; K.rotation.y = PI; for (const k of [-1, 1]) { bx(K, BLUE, 1.0, 0.09, 0.14, 0, TOP - 0.045, k * R); bx(K, BLUE, 0.14, 0.09, 0.72, k * R, TOP - 0.045, 0); } const dark = bx(K, '#04050c', 0.74, 0.02, 0.74, 0, TOP - 0.05, 0); for (const k of [-1, 1]) for (const j of [-1, 1]) bx(K, '#1c6fa4', 0.12, 0.015, 0.12, k * R, TOP + 0.005, j * R);
  const paws = [-1, 1].flatMap((s) => [-1, 0, 1].map((i) => { const g = grp(K, i * 0.32, TOP - 0.06, s * 0.49); ball(g, '#a4552a', 0.055, 0, 0, s * 0.02); ball(g, '#a4552a', 0.05, 0, -0.06, s * 0.075, 1.2, 0.8, 1); return { g, i, s }; }));
  const eyes = [-1, 1].map((s) => { const g = grp(K, R + 0.01, TOP + 0.0, s * 0.17), up = grp(g); ball(up, '#a4552a', 0.08, 0, 0.02, 0); const w = ball(up, '#fff8e0', 0.115, 0, 0.12, 0), pu = ball(up, INK, 0.062, -0.03, 0.12, 0.085), lid = add(up, new THREE.SphereGeometry(0.126, 14, 8, 0, TAU, 0, PI / 2), '#c46a34', 0, 0.12, 0); return { g, up, w, pu, lid, s }; });
  // the jaws of an antlion: two hooks with teeth, hinged under the eyes
  const jaws = [-1, 1].map((s) => { const g = grp(K, 0.28, TOP - 0.08, s * 0.13), c = new THREE.CatmullRomCurve3([[0, 0, 0], [-0.02, 0.2, 0.17], [-0.16, 0.42, 0.24], [-0.38, 0.55, 0.17], [-0.53, 0.55, 0.0]].map(([x, y, z]) => new THREE.Vector3(x, y, z * s))), n = 12, at = (i) => c.getPoint(i / n), w = (i) => L(0.068, 0.02, i / n);
    for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1), d = b.clone().sub(a), o = add(g, new THREE.CylinderGeometry(w(i + 1), w(i), d.length() * 1.15, 7), i > 9 ? '#5a2418' : '#c0602c'); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
    for (const i of [4, 6, 8]) { const a = at(i), o = add(g, new THREE.ConeGeometry(0.028, 0.11, 6), '#f0cfa0', a.x - 0.02, a.y, a.z - s * 0.06); o.rotation.x = s * -PI / 2; } return { g, s }; });
  dress(K, () => 0); jaws.forEach((j) => dress(j.g, skin(uj)));
  const P = guard(O); dress(P.g, skin(u));
  const F = face(O, PX, 1.36, 0), D = [-1, 0, 1].map((i) => digit(F, i * 0.23));
  const st = { x: 0, beam: 0 };
  return { G, tick(uu) {
    const t = ((uu % 1) + 1) % 1 * T;
    // the tile: a step, a freeze while he looks, then under him in one go; back again with a full mouth
    const x = key(t, [[0, HX], [0.75, HX], [1.0, HX + 0.13], [2.05, HX + 0.13], [2.75, PX], [5.25, PX], [6.05, HX], [T, HX]]), v = bump(t, 0.75, 1.0) + bump(t, 2.05, 2.75) + bump(t, 5.25, 6.05), beam = env(t, 2.75, 3.1, 4.55, 4.8);
    const chew = env(t, 4.65, 4.75, 5.15, 5.3) + 0.6 * env(t, 5.3, 5.4, 5.9, 6.1), mun = chew * Math.abs(sin(t * 11)), wind = env(t, 6.2, 6.42, 6.46, 6.54), spit = bump(t, 6.44, 6.8), flat = env(t, 1.12, 1.24, 1.85, 1.98);
    K.position.set(x, 0.045 * mun - 0.0 + 0.09 * spit, 0); K.rotation.z = 0.06 * chew * sin(t * 11) + 0.1 * wind - 0.13 * spit; K.scale.set(1 + 0.03 * mun, 1, 1 + 0.03 * mun);
    paws.forEach(({ g, i, s }) => { const ph = t * 26 + i * 2.1 + (s > 0 ? PI : 0), out = 1 - flat; g.position.x = i * 0.32 + 0.045 * v * sin(ph); g.position.z = s * L(0.4, 0.49, out); g.position.y = TOP - 0.06 + 0.03 * v * max(0, cos(ph)); });
    // eyes: on the guard; flat and shut while he looks; squeezed while chewing
    const shut = max(flat, bump(t, 0.35, 0.5), 0.55 * chew, bump(t, 7.9, 8.05), 0.5 * env(t, 6.2, 6.4, 6.5, 6.6)), wide = 0.25 * env(t, 2.9, 3.2, 4.0, 4.2) + 0.2 * spit, away = env(t, 7.0, 7.1, 7.75, 7.85);
    eyes.forEach(({ g, up, pu, lid, s }) => { up.scale.set(1 + wide, L(1 + wide, 0.16, flat), 1 + wide); lid.rotation.set(0, 0, L(-1.0, 0.75, shut)); const h = 0.015 + 0.045 * env(t, 2.8, 3.0, 4.1, 4.4); pu.position.set(L(-0.075, 0.02, away), 0.12 + L(h, 0.05, away), L(-0.03, -0.08, away)); });
    // the jaws: tips out of the hole; up beside him; shut; down with him
    const up = key(t, [[0, 0.32], [1.05, 0.32], [1.2, 0.0], [1.9, 0.0], [2.1, 0.12], [2.75, 0.12], [3.25, 1], [3.95, 1.06], [4.1, 1.0], [4.5, 0.05], [6.1, 0.05], [6.4, 0.0], [6.6, 0.5], [7.0, 0.32], [T, 0.32]]), open = key(t, [[0, 0.1], [2.75, 0.1], [3.3, 0.62], [3.88, 0.72], [4.0, 0.02], [6.4, 0.0], [6.55, 0.6], [7.1, 0.1], [T, 0.1]]);
    jaws.forEach(({ g, s }) => { g.position.y = TOP - 0.08 - (1 - up) * 0.62; g.rotation.set(s * open * 0.8, 0, 0); }); uj.cut.value = TOP - 0.045 + K.position.y;
    // the guard
    const rail = bump(t, 2.12, 2.6), gone = t > 4.56 && t < 4.95, fall = S(4.02, 4.5, t), look = env(t, 0.25, 0.4, 0.75, 0.9) * 0.6 + env(t, 3.15, 3.32, 3.62, 3.75), turn = env(t, 1.1, 1.22, 1.75, 1.9) + 0.25 * env(t, 5.3, 5.4, 5.6, 5.7) - 0.25 * env(t, 5.75, 5.85, 6.1, 6.2), hang = env(t, 2.8, 2.95, 4.05, 4.2), fly = clamp((t - 6.5) / 0.55), land = bump(t, 7.02, 7.4), woozy = env(t, 7.1, 7.2, 7.8, 8.1), scare = env(t, 3.55, 3.68, 4.6, 4.7);
    let gx = PX, gy = 0.065 + rail * 0.05 + S(2.1, 2.3, t) * (TOP - 0.065 + 0.03) + hang * 0.025 * sin(t * 13), rot = 0; if (t > 4.7) gy = 0.065;
    if (t < 4.7) gy -= fall * 1.12; if (t >= 4.9) { gx = x; gy = L(-0.75, -0.35, S(4.95, 5.2, t)) + 0.02 * mun - 0.22 * wind; } if (t >= 6.5) { gx = L(HX, PX, fly ** 1.7); gy = L(-0.5, 0.065, fly) + 4 * 0.6 * fly * (1 - fly) + 0.0; rot = fly < 1 ? TAU * S(0.12, 1, fly) : 0; }
    P.g.visible = !gone; P.g.position.set(gx + 0.012 * scare * sin(t * 47), gy, 0); P.g.rotation.set(0, 0, 0); P.B.rotation.z = 0.12 * woozy * sin((t - 7.1) * 9); P.g.scale.set(1 + 0.18 * land, 1 - 0.2 * land, 1 + 0.18 * land);
    if (rot) { const c = 0.4; P.g.rotation.z = -rot; P.g.position.x -= c * sin(rot); P.g.position.y += c * (1 - cos(rot)); }
    u.cut.value = (t > 2.8 && t < 4.7) || (t > 4.7 && fly < 0.35) ? TOP - 0.045 + K.position.y : -9; u.blank.value = t > 2.7 && t < 4.7 ? TOP + 1.2 * S(2.8, 3.35, t) - 0.02 : -9;
    P.N.rotation.set(0, turn * -2.0 + 0.25 * woozy * sin((t - 7.1) * 9), -0.5 * look + 0.25 * scare); P.N.position.y = 0.5 + 0.05 * scare; const bl = max(bump(t, 0.12, 0.24), bump(t, 5.2, 5.34), bump(t, 5.64, 5.78), bump(t, 7.95, 8.1), woozy > 0.5 ? 0.7 : 0); P.eyes.forEach((e) => { e.scale.set(1, max(0.15, (1 - bl) * (1 + 0.45 * scare)), 1 + 0.3 * scare); });
    P.arms.forEach(({ a, s }, i) => { const w = scare * (2.3 + 0.45 * sin(t * 25 + i * PI)) + (fly > 0 && fly < 1 ? 1.9 : 0) + 0.25; a.rotation.set(-s * w, 0, 0); });
    P.feet.forEach((f, i) => { f.position.y = 0.02 * bump(t, 0, 0.2); f.rotation.z = 0.7 * scare * sin(t * 25 + i * PI); f.position.x = 0.05 * scare * sin(t * 25 + i * PI); }); P.plume.forEach((o, i) => { o.position.y = 0.31 + 0.02 * i - 0.02 * i * i + 0.03 * i * scare + 0.012 * i * sin(t * TAU / T * 6 + i); });
    // what is read there
    D.forEach((d, i) => { const at = 3.02 + i * 0.13, back = 5.85 + i * 0.1, nil = i === 1 || (t >= at && t < back), h = 0.13 * (bump(t, at - 0.1, at + 0.16) + bump(t, back - 0.1, back + 0.16)), cold = t >= at && t < back; d.nil.visible = nil; d.one.visible = !nil; d.g.position.y = -h * 0.6; d.g.scale.set(1, 1, 1); d.all.forEach((o) => o.material.color.set(cold ? LIGHT : i === 1 ? '#c99a3c' : '#ffe27a')); });
    st.x = x; st.beam = beam; st.t = t; st.y = K.position.y;
  }, post(c) { // the light over the hole: dots that thin out upwards, only where the picture is empty
    if (st.beam < 0.02) return c; const o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'); g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, W, H), d = im.data, s = H / 2 / HALF, cy = cos(0.55), sy = sin(0.55), cp = cos(0.32), sp = sin(0.32), P = (x, y, z) => [W / 2 + (x * cy - z * sy) * s, H / 2 - ((y - CY) * cp - (x * sy + z * cy) * sp) * s];
    const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => P(st.x + a * 0.36, TOP, b * 0.36)), xs = C.map((q) => q[0]), x0 = Math.ceil(min(...xs)), x1 = floor(max(...xs)), mid = (C[0][1] + C[2][1]) / 2, high = 62 * st.beam, B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const low = (x) => { let y = -1; for (let i = 0; i < 4; i++) { const a = C[i], b = C[(i + 1) % 4], k = (x - a[0]) / (b[0] - a[0]); if (k >= 0 && k <= 1) y = max(y, L(a[1], b[1], k)); } return y; };
    const rise = floor(st.t * 24); for (let x = x0; x <= x1; x++) for (let y = floor(low(x)); y > mid - high && y > 1; y--) { const i = (y * W + x) * 4; if (d[i + 3]) continue; const e = min(x - x0, x1 - x), k = (1 - (mid + 16 - y) / (high + 16)) * 0.62 + (e < 2 ? 0.35 : 0); if ((B4[((y + rise) & 3) * 4 + (x & 3)] + 0.5) / 16 < k * st.beam) { const q = e < 2 ? [143, 228, 255] : [47, 135, 190]; d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; d[i + 3] = 255; } }
    g.putImageData(im, 0, 0); return o;
  } };
}
sketch('memory-sinkhole-smram', hole, HALF, CY, 0, T, [3.02 / T, 3.15 / T, 3.28 / T, 5.85 / T, 6.05 / T, 6.5 / T]);
