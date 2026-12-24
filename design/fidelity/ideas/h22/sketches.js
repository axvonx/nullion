// Set h22: two of the owner's ideas for the Internet. A drone with a parcel (wireless) and a satellite with its beams.
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, sketch } from '../lib/kit.js';
import { face, tick, zed, show } from '../lib/signs.js';
const PI = Math.PI, L = (a, b, k) => a + (b - a) * k, env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u)), hump = (a, b, v) => sin(PI * min(1, max(0, (v - a) / (b - a))));
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.013, a + 0.013, u)), 0), free = (o) => { o.userData.detached = true; return o; };
// a piece of a ring, drawn flat: from angle a to b, middle radius r, w thick
const arc = (p, c, r, w, a, b, d = 0.05) => { const s = new THREE.Shape(); s.absarc(0, 0, r + w / 2, a, b, false); s.absarc(0, 0, r - w / 2, b, a, true); const q = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 16 }); q.translate(0, 0, -d / 2); return add(p, q, c); };
// the wireless sign: a dot and two bows. Its zero is the dot. set(n): how many of the three parts are lit
export const fan = (p, on, off, s) => { const g = free(grp(p)); g.scale.setScalar(s); const mk = (c) => [ball(g, c, 0.13, 0, 0, 0, 1, 1, 0.5), arc(g, c, 0.36, 0.15, PI * 0.25, PI * 0.75), arc(g, c, 0.66, 0.15, PI * 0.25, PI * 0.75)]; const A = mk(on), B = off ? mk(off) : null; g.userData.set = (n) => { A.forEach((o, i) => { o.visible = i < n; }); B?.forEach((o, i) => { o.visible = i >= n; }); }; return g; };

// ================= the drone: takes a parcel through the air from the router to the laptop, over a cable that is too short
export const BOX = 0.4, REST = -0.56; // the parcel hangs this far below the middle of the drone
export function droneBody(G) {
  const SHELL = '#ff7440', DARK = '#8f3350', D = grp(G), B = grp(D);
  ball(B, SHELL, 0.36, 0, 0, 0, 1.12, 0.86, 1); ball(B, DARK, 0.27, 0, -0.13, 0, 1.1, 0.78, 1.0);
  const F = grp(B, 0, 0.02, 0); F.rotation.y = -0.82; ball(F, '#fff1dc', 0.27, 0.165, 0, 0, 0.9, 0.84, 1.1);
  const eyes = [-1, 1].map((s) => { const e = grp(F, 0.37, 0.055, s * 0.125); ball(e, '#ffffff', 0.112, 0, 0, 0, 0.7, 1.1, 1); const q = ball(e, INK, 0.066, 0.05, 0, 0, 0.6, 1.1, 1); return { e, q }; }), mouth = ball(F, DARK, 0.05, 0.385, -0.115, 0, 0.5, 0.6, 1);
  const rotors = []; for (const a of [0.88, 2.32, 3.96, 5.52]) { const x = 0.56 * sin(a + 0.55 - PI / 4 + 0.68), z = 0.56 * cos(a + 0.55 - PI / 4 + 0.68); rod(B, DARK, [x * 0.4, 0.17, z * 0.4], [x, 0.3, z], 0.065, 0.055); rod(B, DARK, [x, 0.25, z], [x, 0.4, z], 0.06); const r = grp(B, x, 0.41, z); bx(r, '#d8f1ff', 0.46, 0.035, 0.1, 0, 0, 0); ball(r, '#ffd23e', 0.05, 0, 0.01, 0); rotors.push(r); }
  rod(B, DARK, [0, 0.24, 0], [0, 0.5, 0], 0.028); ball(B, '#ffd23e', 0.055, 0, 0.52, 0);
  const claws = [-1, 1].map((s) => { const o = grp(B); o.rotation.y = 0.55; const g = grp(o, s * 0.22, -0.18, 0); rod(g, DARK, [0, 0, 0], [s * 0.06, -0.2, 0], 0.04); rod(g, DARK, [s * 0.06, -0.2, 0], [s * 0.04, -0.4, 0], 0.04, 0.034); return g; });
  return { D, B, F, eyes, mouth, rotors, claws };
}
export const parcel = (p) => { const g = free(grp(p)), b = BOX, t = '#fff1c8'; bx(g, '#d59a58', b, b, b, 0, 0, 0); bx(g, t, b * 0.2, b + 0.015, b + 0.015, 0, 0, 0); bx(g, '#3f7fe0', b * 0.52, b * 0.46, 0.012, 0, 0, b / 2 + 0.01); return g; };
export function drone() {
  const G = new THREE.Group(), R = droneBody(G), { D, B, F, eyes, mouth, rotors, claws } = R, box = parcel(G), YAWP = 0.25;
  // the sender: a router, and its cable, which is far too short
  const Q = grp(G, -1.15, 0, 0.05); Q.rotation.y = 0.35; bx(Q, '#3b4a8f', 0.8, 0.2, 0.5, 0, 0.12, 0); bx(Q, '#5569b8', 0.8, 0.04, 0.5, 0, 0.24, 0); const led = [-0.24, -0.08, 0.08].map((x) => [bx(Q, '#27305f', 0.09, 0.07, 0.03, x, 0.12, 0.255), bx(Q, '#6fe86a', 0.09, 0.07, 0.04, x, 0.12, 0.257)]);
  for (const s of [-1, 1]) { rod(Q, '#27305f', [s * 0.33, 0.24, -0.2], [s * 0.43, 0.7, -0.24], 0.045, 0.04); }
  const cable = tube(G, '#ffc23e', [[-0.82, 0.1, 0.12], [-0.6, 0.06, 0.3], [-0.42, 0.055, 0.46], [-0.27, 0.055, 0.43], [-0.14, 0.06, 0.4]], 0.05); const plug = grp(G, -0.14, 0.07, 0.4); plug.rotation.y = 0.1; bx(plug, '#e9f0ff', 0.2, 0.13, 0.16, 0.08, 0, 0); bx(plug, '#d08a1e', 0.05, 0.05, 0.12, 0.17, 0.05, 0);
  // the computer it is for
  const C = grp(G, 1.1, 0, 0.05); C.rotation.y = 0.3; bx(C, '#c9d3e6', 0.92, 0.07, 0.62, 0, 0.035, 0); bx(C, '#5b678a', 0.74, 0.02, 0.3, 0, 0.075, -0.05); bx(C, '#94a1bf', 0.24, 0.02, 0.14, 0, 0.075, 0.2);
  const lid = grp(C, 0, 0.08, -0.3); bx(lid, '#c9d3e6', 0.92, 0.64, 0.05, 0, 0.32, 0); bx(lid, '#20305c', 0.82, 0.54, 0.02, 0, 0.32, 0.028);
  const bars = fan(lid, '#5fe0ff', '#4a5a8c', 0.46); bars.position.set(0, 0.14, 0.045); const ok = tick(lid, '#6fe86a', 0.5, 0, 0.32); ok.position.z = 0.05; ok.children[0].scale.z = 0.4;
  const sign = face(B, 0, 0.61, 0), air = fan(sign, '#5fe0ff', null, 0.6), X0 = -1.13, X1 = 1.06, TOP = 0.26 + BOX / 2, KEY = 0.08 + BOX / 2;
  return { G, tick(u) {
    // down to the router, up, across, down to the laptop, up, and back
    const take = 0.1, put = 0.55, over = S(0.17, 0.45, u), back = S(0.76, 0.98, u), x = L(X0, X1, over - back), high = 1.55 + 0.03 * sin(u * TAU * 5), dn0 = u < 0.5 ? env(u, 0.0, 0.08, 0.12, 0.21) : 0, dn1 = env(u, 0.43, 0.53, 0.565, 0.64);
    const y = L(L(high, TOP - REST, dn0), KEY - REST, dn1), fly = hump(0.17, 0.45, u) - hump(0.76, 0.98, u); D.position.set(x, y, 0.05);
    B.rotation.z = -0.22 * fly; B.rotation.y = 0.1 * sin(u * TAU * 2) * (1 - max(dn0, dn1)); rotors.forEach((r, i) => { r.rotation.y = (i % 2 ? 1 : -1) * u * TAU * 17 + i; });
    const hop = 0.08 * (hump(0.1, 0.16, u) - hump(0.14, 0.22, u)) + 0.06 * hump(0.7, 0.8, u); B.scale.set(1 + hop * 0.7, 1 - hop, 1 + hop * 0.7);
    const hold = env(u, take - 0.015, take + 0.01, put, put + 0.02); claws.forEach((c, i) => { c.rotation.z = (i ? 1 : -1) * L(0.6, 0, hold); });
    // the parcel: out of the router, along through the air, into the laptop
    const born = S(0.93, 0.99, u), out = u > 0.9 ? born : 1, eat = S(0.65, 0.685, u); box.visible = u < 0.683 || u > 0.933;
    if (u > 0.9 || u < take) { box.position.set(X0, 0.26 + BOX / 2 * out, 0.05); box.rotation.set(0, YAWP, 0); box.scale.set(0.6 + 0.4 * out, max(0.02, out), 0.6 + 0.4 * out); }
    else if (u < put) { const c = cos(B.rotation.z), s = sin(B.rotation.z), w = S(take, take + 0.03, u); box.position.set(x - s * REST, y + c * REST * L(1, B.scale.y, w), 0.05); box.rotation.set(0, YAWP + B.rotation.y, B.rotation.z); box.scale.setScalar(1); }
    else { box.position.set(X1, 0.08 + BOX / 2 * (1 - eat), 0.05); box.rotation.set(0, YAWP, 0); box.scale.set(1 - 0.35 * eat, max(0.02, 1 - eat), 1 - 0.35 * eat); }
    const shut = env(u, 0.645, 0.685, 0.705, 0.735), chew = 0.12 * hump(0.685, 0.703, u); lid.rotation.x = L(-0.28, PI / 2 - 0.02, shut) - chew;
    const got = u > 0.695 && u < 0.92; ok.visible = got; bars.visible = !got; bars.userData.set(u > 0.9 || u < 0.19 ? 0 : u < 0.27 ? 1 : u < 0.35 ? 2 : 3);
    // the wireless sign goes along with it for as long as it carries something; the router's lamps run while it sends
    show(air, 0.6 * env(u, 0.1, 0.14, 0.54, 0.58)); air.userData.set(u < 0.13 ? 1 : 2 + (floor(u * 5.5 * 2.2) % 2 ? 0 : 1)); led.forEach(([a, b], i) => { const l = u > 0.93 || u < 0.55 ? floor(u * 5.5 * 3) % 3 !== i : i === 0; a.visible = !l; b.visible = l; });
    // on the way it looks down at the cable that lies there for nothing, and is pleased with itself
    const see = env(u, 0.2, 0.225, 0.315, 0.335), proud = env(u, 0.33, 0.35, 0.42, 0.44), glad = env(u, 0.71, 0.73, 0.84, 0.86), look = max(see, dn0, dn1), shutE = max(blink(u, 0.05, 0.6, 0.92), 0.85 * max(proud, glad));
    F.rotation.z = -0.3 * look + 0.16 * proud; eyes.forEach(({ e, q }) => { e.scale.set(1, (1 + 0.15 * see) * (1 - 0.85 * shutE), 1); q.position.set(0.05, -0.04 * look, 0); }); mouth.scale.set(0.5, 0.6 + 0.3 * max(proud, glad), 1 + 0.9 * max(proud, glad));
  } };
}
sketch('drone-internet', drone, 1.6, 1.25, 0, 5.5);

// ================= the satellite: calls down to everybody at once, and nods off before the answer is back
const FONT = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001111', m: '0000011110101011010110101', s: '000011100001110', ' ': '000000000000000' };
const write = (c, t, x, y, col) => { const o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'); g.drawImage(c, 0, 0); for (const [dx, dy, k] of [[-1, 0, INK], [1, 0, INK], [0, -1, INK], [0, 1, INK], [0, 0, col]]) { g.fillStyle = k; let X = x; for (const q of t) { if (q === ' ') { X += 4; continue; } const n = FONT[q].length / 5; [...FONT[q]].forEach((b, i) => { if (b === '1') g.fillRect(X + (i % n) * 2 + dx, y + floor(i / n) * 2 + dy, 2, 2); }); X += n * 2 + 2; } } return o; };
const dish = (p, c, r) => { const q = new THREE.SphereGeometry(r, 16, 6, 0, TAU, 0, PI * 0.36); q.translate(0, -r, 0); return add(p, q, c); }; // a bowl, its back at 0, open towards -y
export function satBody(G) {
  const A = grp(G), GOLD = '#f4b42e', B = grp(A); bx(B, GOLD, 0.56, 0.5, 0.42, 0, 0, 0); bx(B, '#c57a1e', 0.58, 0.07, 0.44, 0, -0.23, 0); bx(B, '#ffd96a', 0.58, 0.06, 0.44, 0, 0.23, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(B, s * 0.125, 0.045, 0.21); ball(e, '#ffffff', 0.1, 0, 0, 0, 1, 1.1, 0.5); const q = ball(e, INK, 0.056, 0, 0, 0.04, 1, 1.1, 0.5), l = grp(e); rod(l, '#7a3d12', [-0.085, 0.012, 0.03], [0, -0.03, 0.045], 0.022); rod(l, '#7a3d12', [0, -0.03, 0.045], [0.085, 0.012, 0.03], 0.022); return { e, q, l, w: e.children[0] }; }), mouth = ball(B, '#7a2a1c', 0.055, 0, -0.115, 0.21, 1, 1, 0.4);
  const N = grp(B, 0, -0.26, 0); rod(N, '#8b93ab', [0, 0.02, 0], [0, -0.1, 0], 0.06); const d = dish(N, '#f3f5ff', 0.36); d.position.y = -0.08; rod(N, '#8b93ab', [0, -0.1, 0], [0, -0.28, 0], 0.022); ball(N, '#ff5a52', 0.05, 0, -0.29, 0);
  const wings = [-1, 1].map((s) => { const g = grp(B, s * 0.28, 0.05, 0); rod(g, '#8b93ab', [0, 0, 0], [s * 0.16, 0, 0], 0.035); const o = grp(g, s * 0.14, 0, 0); for (let i = 0; i < 2; i++) { bx(o, '#e7ebf7', 0.36, 0.44, 0.04, s * (0.18 + i * 0.37), 0, 0); for (const y of [-0.1, 0.1]) bx(o, '#3257c8', 0.31, 0.17, 0.05, s * (0.18 + i * 0.37), y, 0); } return { g, s }; });
  return { A, B, eyes, mouth, N, wings };
}
const EARS = [-1.02, 0, 1.02];
export function satellite() {
  const G = new THREE.Group(), T = satBody(G), { A, B, eyes, mouth, N, wings } = T;
  ball(G, '#3f8fe0', 0.46, 0, 0.3, 0); for (const [x, y, z, r, k] of [[-0.2, 0.42, 0.33, 0.17, 0.9], [-0.1, 0.18, 0.39, 0.1, 1.2], [0.2, 0.3, 0.35, 0.15, 1.3], [0.05, 0.66, 0.22, 0.12, 0.7]]) ball(G, '#63c767', r, x, y, z, 1.1, k, 0.42);
  const ears = EARS.map((a) => { const g = grp(G, 0.5 * sin(a), 0.3 + 0.5 * cos(a), 0); g.rotation.z = -a * 0.8; rod(g, '#6a7390', [0, -0.08, 0], [0, 0.13, 0], 0.035); const h = grp(g, 0, 0.13, 0); const d = dish(h, '#f3f5ff', 0.2); d.rotation.x = PI; rod(h, '#6a7390', [0, 0, 0], [0, 0.17, 0], 0.018); const q = [ball(h, '#56607e', 0.05, 0, 0.18, 0), ball(h, '#7dff7a', 0.065, 0, 0.18, 0)]; return { g, h, q }; });
  const DOWN = [0, 1, 2].map(() => free(grp(G))), downs = DOWN.map((g) => arc(g, '#8fe9ff', 1, 0.06, PI * 1.5 - 0.62, PI * 1.5 + 0.62, 0.03)), up = free(grp(G)), ua = [arc(up, '#7dff7a', 0.2, 0.065, PI * 0.2, PI * 0.8, 0.04), arc(up, '#7dff7a', 0.38, 0.065, PI * 0.2, PI * 0.8, 0.04)];
  const Z = face(G, 0.4, 2.62, 0.3, 1), z = [zed(Z, '#e7f0ff', 0.2), zed(Z, '#e7f0ff', 0.2)]; let ms = 0;
  return { G, tick(u) {
    const call = env(u, 0.02, 0.05, 0.2, 0.24), doze = S(0.36, 0.5, u) * (1 - S(0.835, 0.85, u)), jolt = env(u, 0.835, 0.85, 0.89, 0.93), glad = env(u, 0.89, 0.92, 0.97, 1), nod = doze * (0.5 + 0.5 * sin(u * TAU * 4));
    A.position.set(0.03 * sin(u * TAU), 2.46 + 0.03 * sin(u * TAU * 2) - 0.08 * doze + 0.04 * hump(0.835, 0.9, u), 0); A.rotation.z = 0.13 * doze + 0.03 * sin(u * TAU * 2) * (1 - doze) + 0.03 * jolt * sin(u * TAU * 40);
    const beat = call * hump(0, 1, (u * 6 * 2.75) % 1); N.scale.set(1 + 0.16 * beat, 1 - 0.1 * beat, 1 + 0.16 * beat); B.scale.set(1 + 0.05 * beat, 1 - 0.05 * beat, 1);
    wings.forEach(({ g, s }) => { g.rotation.z = s * (0.05 + 0.13 * call * (0.5 + 0.5 * sin(u * TAU * 12)) - (0.85 + 0.06 * nod) * doze + 0.25 * jolt + 0.2 * glad * (0.5 + 0.5 * sin(u * TAU * 18))); });
    // the call: three bows that widen on the way down and reach all three together
    DOWN.forEach((g, i) => { const k = (u - 0.05 - i * 0.055) / 0.24, on = k > 0 && k < 1; g.visible = on; const r = L(0.3, 1.5, k); g.position.set(0.16, 2.12, -0.62); g.scale.set(r, r, 1); });
    // they hear it, all at once; one answers
    const heard = [0, 1, 2].map((i) => env(u, 0.275, 0.29, 0.44, 0.46)); ears.forEach(({ h, q }, i) => { q[1].visible = heard[i] > 0.5; h.rotation.z = 0.32 * env(u, 0.275, 0.29, 0.42, 0.46) * sin(u * TAU * 16); h.scale.setScalar(1 + (i === 1 ? 0.18 * hump(0.32, 0.38, u) : 0)); });
    const k = (u - 0.35) / 0.485; up.visible = k > 0 && k < 1; up.position.set(0, L(0.98, 1.54, k), 0.3); ua[1].visible = k > 0.08;
    z.forEach((q, i) => { const f = (u * 6 / 1.5 + i * 0.5) % 1; show(q, doze > 0.95 ? 0.2 * 5 * hump(0, 1, f) * 0.95 : 0); q.position.set(0.1 + 0.18 * f, 0.02 + 0.3 * f, 0); });
    const shut = doze > 0.75, squint = max(blink(u, 0.27, 0.33), S(0.36, 0.44, u) * (1 - S(0.835, 0.845, u)) * 0.75); eyes.forEach(({ e, q, l, w }) => { l.visible = shut; w.visible = q.visible = !l.visible; const h = (1 + 0.35 * jolt) * (1 - 0.85 * squint); w.scale.set(1 + 0.2 * jolt, 1.1 * h, 0.5); q.scale.set(1, 1.1 * min(1, h), 0.5); q.position.set(0, -0.035 * max(call, env(u, 0.24, 0.26, 0.4, 0.44)), 0.04); });
    mouth.scale.set(1 + 0.5 * call + 0.5 * glad, 0.35 + 0.6 * glad + 1.1 * beat + 1.3 * jolt + 0.25 * nod, 0.4);
    ms = u < 0.05 || u > 0.985 ? -1 : 10 * floor(12 * min(1, (u - 0.05) / 0.24) + 12 * min(1, max(0, (u - 0.35) / 0.485)) + 1e-6); // about 120 ms down, 120 ms back up
  }, post(c, u) { if (ms < 0) return c; const t = ms + ' ms', w = t.length * 8 - 2; return write(c, t, 147 - w, 98, u > 0.835 ? '#7dff7a' : '#ffffff'); } };
}
sketch('satellite-internet', satellite, 1.64, 1.41, 1, 6, [0.05, 0.835, 0.985]);
