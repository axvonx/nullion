// Set h7: two Error critters, the goose from space and the torn chameleon. The fault itself (path, jolt, colours) is set g6's, copied as it is:
// a place is a number from 0 to 15, one step is 5 pixels, every jump flips one bit; a rainbow copy stays behind, red and cyan edges where it lands.
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, sketch } from '../lib/kit.js';
import { fade, move, over, slices, split, flat, rainbow, hold } from '../lib/fx.js';
const PI = Math.PI, clamp = (v) => max(0, min(1, v)), L = (a, b, k) => a + (b - a) * k;
const key = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u)), hump = (a, b, v) => sin(PI * S(a, b, v));
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.014, a + 0.014, u)), 0);
const free = (o) => { o.userData.detached = true; return o; }, size = (o, k) => { o.visible = k > 0.02; o.scale.setScalar(max(1e-3, k)); };
const YAW = 0.55, PIT = 0.32, RT = [cos(YAW), 0, -sin(YAW)], UP = [-sin(PIT) * sin(YAW), cos(PIT), -sin(PIT) * cos(YAW)], FW = [sin(YAW) * cos(PIT), sin(PIT), cos(YAW) * cos(PIT)];

// ---- the shared fault -------------------------------------------------------------------------------------------------------
const STEP = 5, one = (a, b) => { const d = a ^ b; if (!d || d & (d - 1)) throw new Error(`jump ${a} to ${b} is not one bit`); };
// PATH = [[u, number], ...], first at u 0; checks the rule, and that the loop closes by one flip or none
const path = (P) => { P.forEach(([, n], i) => { const q = P[(i + 1) % P.length][1]; if (i < P.length - 1 || q !== n) one(n, q); }); const back = P.at(-1)[1] !== P[0][1];
  return (u) => { let i = P.findLastIndex(([t]) => u >= t - 1e-6); const was = i ? P[i - 1][1] : back ? P.at(-1)[1] : P[0][1], next = P[i + 1]?.[0] ?? (back ? 1 : 9); return { n: P[i][1], was, i, age: i || back ? u - P[i][0] : 9, left: next - u }; }; };
const colours = (c, u) => rainbow(flat(c, '#a8a8a8'), u, 1, 3);
// c drawn at number 0 -> the critter at its number, with the copy it left behind
const jolt = (c, q, secs, u, ghost = (g, age) => (age < 0.36 ? fade(colours(g, u), age < 0.12 ? 0.9 : age < 0.24 ? 0.55 : 0.25) : null), last = (v) => v) => {
  const age = q.age * secs, left = q.left * secs; let o = c; if (left < 0.09) o = slices(o, 0.9, q.i, 7, 8); else if (age < 0.07) o = slices(o, 0.7, q.i + 5, 9, 8);
  o = last(split(o, age < 0.07 ? 4 : age < 0.15 ? 3 : age < 0.24 ? 2 : 1)); const g = age < 2 && q.was !== q.n ? ghost(c, age) : null, at = move(o, q.n * STEP, 0); return g ? over(move(g, q.was * STEP, 0), at) : at; };
const layer = (f) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; f(g); return c; };
const rows = (c, a, b) => layer((g) => g.drawImage(c, 0, a, W, b - a, 0, a, W, b - a));

const PXY = (px, cy, p) => [75 + px * (RT[0] * p.x + RT[2] * p.z), 60 - px * (UP[0] * p.x + UP[1] * (p.y - cy) + UP[2] * p.z)]; // where a point is in the picture
const V = () => new THREE.Vector3();

// ================= the goose from space: the length of her neck is a number, 0011, and it is written over her back. A spark from above turns one 0 into a 1: 0111, seven steps
// of neck instead of three. She looks down at how far away she is. The next spark hits the same bit and turns it back.
const GS = 7, GH = 1.22, GC = 0.93, GP = 60 / GH, X0 = -3, HIT = [0.19, 0.68], NECK = [3, 7]; NECK.reduce((a, b) => (one(a, b), b));
const longNeck = (u) => u >= HIT[0] && u < HIT[1], ROWX = 35, ROWY = 33, BIT = [ROWX + 9 + 3, ROWY + 5]; // the struck bit is worth 4, so the second from the left
const DIGIT = ['111101101101111', '010110010010111'], digit = (g, d, x, y, z, col) => { for (const [off, c] of [[1, '#07080e'], [0, col]]) { g.fillStyle = c; [...DIGIT[d]].forEach((v, k) => { if (v === '1') g.fillRect(x + (k % 3) * z - off, y + floor(k / 3) * z - off, z + off * 2, z + off * 2); }); } };
export function goose() {
  const WHITE = '#fbf6ea', GREY = '#8f8a99', PALE2 = '#d5cfda', BILL = '#ff9430', G = new THREE.Group(), P = grp(G, RT[0] * X0 / GP, 0, RT[2] * X0 / GP), B = grp(P);
  ball(B, WHITE, 0.4, 0, 0, 0, 1.35, 0.86, 0.95); ball(B, WHITE, 0.29, 0.34, 0.07, 0, 1, 1.05, 0.95); rod(B, WHITE, [-0.34, 0.03, 0], [-0.74, 0.2, 0], 0.25, 0.07); for (const z of [-0.07, 0.07]) rod(B, PALE2, [-0.58, 0.15, z], [-0.82, 0.27, z * 1.6], 0.07, 0.03);
  const wings = [-1, 1].map((s) => { const g = grp(B, 0.2, 0.13, s * 0.3); ball(g, GREY, 0.27, -0.24, -0.02, s * 0.07, 1.35, 0.72, 0.4); rod(g, GREY, [-0.38, -0.01, s * 0.07], [-0.74, 0.08, s * 0.02], 0.12, 0.035); for (const y of [0.02, -0.08]) rod(g, PALE2, [-0.2, y, s * 0.165], [-0.46, y + 0.03, s * 0.14], 0.022); return g; });
  const N = grp(B, 0.42, 0.18, 0), necks = NECK.map((n) => { const l = n * STEP / GP / cos(PIT), g = grp(N); tube(g, WHITE, [[-0.03, -0.12, 0], [0.03, l * 0.3, 0], [-0.015, l * 0.7, 0], [0, l + 0.05, 0]], 0.115); return { g, l }; });
  const Hd = grp(N); ball(Hd, GREY, 0.19, 0.03, 0.05, 0, 1.12, 0.98, 0.98); const up = grp(Hd, 0.18, 0.04, 0); rod(up, BILL, [-0.04, 0, 0], [0.24, -0.035, 0], 0.095, 0.05); ball(up, BILL, 0.052, 0.24, -0.035, 0);
  const jaw = grp(Hd, 0.16, -0.04, 0); rod(jaw, '#e06a1c', [-0.02, 0, 0], [0.22, -0.01, 0], 0.062, 0.035);
  const eyes = [-1, 1].map((s) => { const e = grp(Hd, 0.1, 0.1, s * 0.135); ball(e, '#ffffff', 0.082, 0, 0, 0); const q = ball(e, INK, 0.046, 0.04, 0, s * 0.04); const lid = tube(Hd, INK, [[0.05, 0.1, s * 0.195], [0.105, 0.065, s * 0.208], [0.16, 0.09, s * 0.18]], 0.017); return { e, q, s, lid }; });
  const legs = [-1, 1].map((s) => { const g = grp(P, 0.0, 0.03, s * 0.17), r = rod(g, BILL, [0, 0, 0], [0, 1, 0], 0.05); for (const z of [-0.1, 0, 0.1]) rod(g, BILL, [-0.02, 0, 0], [0.19, 0, z], 0.045, 0.035); bx(g, BILL, 0.13, 0.03, 0.15, 0.1, 0, 0); return { g, r }; });
  const now = { head: [0, 0], was: [0, 0], stem: [0, 0] }, v = V();
  return { G, now, tick(u) {
    const long = longNeck(u), oh = env(u, HIT[0] + 0.012, HIT[0] + 0.03, HIT[1] - 0.05, HIT[1] - 0.01), down = env(u, 0.25, 0.285, 0.38, 0.41) + env(u, 0.5, 0.53, 0.59, 0.62), calm = sin(u * TAU * 3);
    const wob = [HIT[0], HIT[1]].reduce((a, h, i) => { const k = (u - h) * GS; return k > 0 && k < 1.4 ? a + (i ? 0.1 : 0.17) * Math.exp(-3 * k) * (1 - S(1, 1.4, k)) * sin(k * 17) : a; }, 0);
    const y = 0.55; B.position.y = y + 0.01 * calm; B.rotation.z = 0.04; legs.forEach(({ r }) => { r.scale.y = y - 0.16; r.position.y = (y - 0.16) / 2; });
    necks.forEach(({ g }, i) => { g.visible = long === !!i; }); const l = necks[+long].l; Hd.position.set(0, l, 0);
    N.rotation.z = 0.03 * calm + wob - 0.16 * down - B.rotation.z; Hd.rotation.z = -N.rotation.z * 0.6 + 0.04 - 0.6 * down; Hd.rotation.y = -0.3 - 0.25 * env(u, 0.41, 0.43, 0.49, 0.51); jaw.rotation.z = -0.3 * oh * (1 - 0.4 * down); up.rotation.z = 0.06 * oh;
    wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * 0.4 * env(u, HIT[0], HIT[0] + 0.015, 0.23, 0.27); });
    const bl = blink(u, 0.08, 0.45, 0.76, 0.8, 0.94), big = 1 + 0.22 * oh; eyes.forEach(({ e, q, s, lid }) => { lid.visible = false; e.scale.set(big, big * (1 - 0.88 * bl), big); q.position.set(0.04 + 0.012 * down, 0.005 - 0.022 * down, s * 0.04); });
    G.updateMatrixWorld(true); const at = (o, x, yy, z) => PXY(GP, GC, o.localToWorld(v.set(x, yy, z))); now.head = at(Hd, 0.03, 0.05, 0); now.was = at(N, 0.03, necks[+!long].l + 0.05, 0); now.stem = at(N, 0, 0.05, 0);
  }, post(c, u) {
    const t = u * GS; let o = c;
    for (const h of HIT) { const age = t - h * GS; // the neck jumps: the head's old place keeps a rainbow copy
      if (age >= 0 && age < 0.45) { const [hx, hy] = now.head, [wx, wy] = now.was, bits = layer((g) => { g.save(); g.beginPath(); g.rect(hx - 11, hy - 12, 34, 23); g.clip(); g.drawImage(c, 0, 0); g.restore(); }), stem = layer((g) => { g.strokeStyle = '#fff'; g.lineWidth = 10; g.beginPath(); g.moveTo(...now.stem); g.lineTo(wx, wy); g.stroke(); });
        const k = age < 0.18 ? 0.95 : age < 0.32 ? 0.6 : 0.3; o = over(fade(colours(over(stem, move(bits, wx - hx, wy - hy)), u), k), split(o, age < 0.07 ? 4 : age < 0.15 ? 3 : 2)); } }
    return over(o, layer((g) => {
      const since = max(0, ...HIT.map((h) => (t >= h * GS ? 0.3 - (t - h * GS) : 0))), n = longNeck(u) ? NECK[1] : NECK[0]; // the row of bits: ones bright, noughts dim, the struck one big and white for a moment
      for (let b = 0; b < 4; b++) { const d = (n >> (3 - b)) & 1, x = ROWX + b * 9, hit = b === 1 && since > 0; if (!hit) digit(g, d, x, ROWY, 2, d ? '#ffe14a' : '#8b93b8'); }
      if (since > 0) digit(g, longNeck(u) ? 1 : 0, BIT[0] - 4, BIT[1] - 7, 3, '#ffffff');
      HIT.forEach((h) => { const age = t - h * GS, [X, Y] = BIT; // one tiny spark, straight as a ray
        if (age > -0.45 && age < 0) { const k = 1 + age / 0.45, A = [X - 17, 4], at = (f) => [A[0] + (X - A[0]) * f, A[1] + (Y - 4 - A[1]) * f]; for (let m = 0; m < 26; m++) { const f = k - m * 0.02; if (f < 0) break; const [x, y] = at(f), w = m < 3 ? 4 : m < 11 ? 3 : 2; g.fillStyle = m < 3 ? '#ffffff' : m < 11 ? '#fff27a' : '#ff9a4a'; g.fillRect(Math.round(x - w / 2), Math.round(y - w / 2), w, w); } }
        if (age >= 0 && age < 0.24) { const R = 9 + Math.round(age * 30); g.fillStyle = age < 0.12 ? '#ffffff' : '#fff27a'; for (let a = 0; a < 8; a++) g.fillRect(Math.round(X + cos((a + 0.5) * TAU / 8) * R) - 1, Math.round(Y + sin((a + 0.5) * TAU / 8) * R) - 1, 2, 2); } });
    }));
  } };
}
sketch('space-goose-smram', goose, GH, GC, 0, GS, 'all');

// ================= the torn chameleon: a screen that shows two moments at once. It moves on, but above a line the picture is still the last one: legs here, head there.
// The line does not travel: it is at one height, then gone, then at another
const CS = 7, CH2 = 1.22, CC = 0.62, CP = 60 / CH2, CX = -17;
const TEAR = [[0.12, 0.46, 71], [0.64, 0.82, 50]], tearAt = (u) => TEAR.find(([a, b]) => u >= a - 1e-6 && u < b - 1e-6); // from, to, height in the picture
const lowAt = path([[0, 0], [0.12, 8], [0.64, 0]]), highAt = path([[0, 0], [0.46, 8], [0.82, 0]]);
export function chameleon() {
  const SKIN = '#22b867', DARK = '#0f7a5a', LINEC = '#d2ffe0', G = new THREE.Group(), P = grp(G, RT[0] * CX / CP, 0, RT[2] * CX / CP), B = grp(P, 0, 0.54, 0);
  ball(B, SKIN, 0.36, 0, 0, 0, 1.32, 0.92, 0.62); ball(B, SKIN, 0.28, -0.05, 0.15, 0, 1.35, 0.85, 0.55); ball(B, SKIN, 0.22, 0.36, 0.06, 0, 1.1, 0.95, 0.8);
  for (let i = 0; i < 7; i++) { const a = 2.55 - i * 0.29; const o = add(B, new THREE.ConeGeometry(0.055, 0.13, 5), DARK, -0.05 + cos(a) * 0.4, 0.15 + sin(a) * 0.255, 0); o.rotation.z = a - PI / 2; }
  for (const s of [-1, 1]) { tube(B, LINEC, [[-0.4, 0.05, s * 0.125], [-0.15, 0.09, s * 0.205], [0.12, 0.08, s * 0.215], [0.34, 0.05, s * 0.165]], 0.035); for (const x of [-0.27, -0.03, 0.2]) ball(B, DARK, 0.085, x, -0.1, s * (0.2 - 0.12 * x * x), 0.6, 1.5, 0.35); }
  const curl = grp(P, -0.8, 0.5, 0), T = []; curl.rotation.y = 0.3; for (let i = 0; i < 46; i++) { const f = i / 45; T.push(ball(curl, i % 9 > 6 ? DARK : SKIN, 0.105 * (1 - 0.6 * f), 0, 0, 0)); } rod(B, SKIN, [-0.3, 0.06, 0], [-0.62, 0.13, 0.02], 0.2, 0.1);
  const Hd = grp(B, 0.52, 0.15, 0); ball(Hd, SKIN, 0.22, 0.05, 0, 0, 1.15, 0.95, 0.85); rod(Hd, SKIN, [0.1, -0.02, 0], [0.36, -0.07, 0], 0.18, 0.09); ball(Hd, SKIN, 0.09, 0.36, -0.07, 0);
  const cas = ball(Hd, SKIN, 0.2, -0.11, 0.16, 0, 1.2, 1.5, 0.5); cas.rotation.z = 0.75; tube(Hd, DARK, [[0.17, 0.17, 0], [0.04, 0.32, 0], [-0.13, 0.41, 0], [-0.31, 0.4, 0]], 0.036);
  const jaw = grp(Hd, 0.02, -0.13, 0); rod(jaw, LINEC, [0, 0, 0], [0.32, -0.03, 0], 0.12, 0.06);
  const eyes = [-1, 1].map((s) => { const e = grp(Hd, 0.13, 0.07, s * 0.15); ball(e, DARK, 0.155, 0, 0, 0); const look = grp(e); ball(look, '#ffffff', 0.125, 0, 0, s * 0.07); ball(look, INK, 0.066, 0, 0, s * 0.165); return { e, look, s }; });
  const legs = []; for (const x of [-0.3, 0.3]) for (const s of [-1, 1]) { const g = grp(P, x, 0.42, s * 0.14), hi = rod(g, SKIN, [0, 0, 0], [0, 1, 0], 0.066), lo = rod(g, SKIN, [0, 0, 0], [0, 1, 0], 0.055), kn = ball(g, SKIN, 0.07, 0, 0, 0), ft = grp(g); for (const d of [-1, 1]) rod(ft, DARK, [0, 0.02, 0], [0.11 * d, -0.03, s * 0.04], 0.05, 0.036); legs.push({ g, hi, lo, kn, ft, x, s }); }
  const span = (o, a, b) => { const A = V().set(...a), D = V().set(...b).sub(A), l = D.length(); o.position.copy(A).addScaledVector(D, 0.5); o.scale.y = l; o.quaternion.setFromUnitVectors(V().set(0, 1, 0), D.normalize()); };
  return { G, tick(u) {
    // first the legs are ahead: they walk, stop and tap a foot; the head looks down after them. then everything under the eyebrows is ahead, and it looks up for its crest
    const step = u * TAU * 9, going = env(u, 0.12, 0.13, 0.19, 0.22) + env(u, 0.64, 0.645, 0.68, 0.71), tap = env(u, 0.25, 0.27, 0.42, 0.45), calm = sin(u * TAU * 3), w = 1 - env(u, 0.12, 0.14, 0.44, 0.46);
    const down = env(u, 0.17, 0.205, 0.43, 0.46), eyeUp = env(u, 0.67, 0.695, 0.79, 0.82), pleased = env(u, 0.5, 0.53, 0.59, 0.62), shake = 0.09 * env(u, 0.3, 0.32, 0.37, 0.4) * sin(u * TAU * 22);
    B.position.y = 0.54 + 0.012 * calm * w; B.rotation.z = 0.025 * calm * w; Hd.rotation.z = -0.02 - 0.2 * down + 0.16 * eyeUp + 0.05 * calm * w; Hd.position.y = 0.2 + 0.1 * down; Hd.rotation.y = 0.05 + shake; jaw.rotation.z = -0.07 - 0.25 * eyeUp - 0.1 * down;
    T.forEach((o, i) => { const f = i / 45, a = 0.95 + f * (9.6 + 0.35 * calm * w), r = 0.33 * (1 - 0.86 * f); o.position.set(cos(a) * r, sin(a) * r, 0); });
    legs.forEach(({ hi, lo, kn, ft, x, s }) => { const ph = step + (x * s > 0 ? PI : 0), fx = (x > 0 ? 0.12 : -0.06) + 0.13 * going * sin(ph), fy = -0.36 + 0.1 * going * max(0, cos(ph)) + (x > 0 && s > 0 ? 0.085 * tap * max(0, sin(u * TAU * 21)) : 0), k = [(x > 0 ? -0.1 : 0.12) + 0.06 * going * sin(ph), -0.17 + fy * 0.12 + 0.05, s * 0.24], F = [fx, fy, s * 0.2]; span(hi, [0, 0.06, 0], k); span(lo, k, F); kn.position.set(...k); ft.position.set(...F); });
    // each eye turns for itself, as theirs do
    eyes.forEach(({ e, look, s }, i) => { const free1 = (1 - eyeUp) * (1 - down) * (1 - pleased), roll = (n) => sin(u * TAU * n + i * 2.2) * free1; look.rotation.set(s * (0.62 * down - 0.6 * eyeUp) + 0.35 * roll(2), s * (0.4 * roll(3) + 0.42 * down + 0.3 * eyeUp), 0); e.scale.set(1, 1 - 0.8 * max(blink(u, 0.06, 0.9), pleased * 0.7), 1); e.scale.multiplyScalar(1 + 0.14 * max(down, eyeUp)); });
  }, post(c, u) {
    const t = tearAt(u), a = lowAt(u), b = highAt(u); if (!t) return jolt(c, b, CS, u);
    const y = t[2], age = (u - t[0]) * CS, both = over(jolt(rows(c, 0, y), b, CS, u), jolt(rows(c, y, H), a, CS, u));
    return over(both, layer((g) => { const s = both.getContext('2d').getImageData(0, y - 1, W, 2).data; let l = W, r = -1; for (let x = 0; x < W * 2; x++) if (s[x * 4 + 3]) { l = min(l, x % W); r = max(r, x % W); } if (r < 0) return; g.fillStyle = age < 0.1 ? '#ffffff' : '#c8ffff'; g.fillRect(max(2, l - 5), y - 1, min(W - 2, r + 6) - max(2, l - 5), age < 0.1 ? 3 : 1); }));
  } };
}
sketch('torn-chameleon-browser', chameleon, CH2, CC, 0, CS, 'all');
