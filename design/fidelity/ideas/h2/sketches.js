// Set h2: one of the Fates. A heap of golden thread weaves her, row by row from the hem up; she spins a thread, measures it with a finger and cuts it.
// It was the thread she was made of: she comes undone from the top down, back into the heap that weaves the next one.
import { THREE, TAU, sin, cos, max, min, floor, S, W, H, grp, add, ball, INK, sketch } from '../lib/kit.js';
const PI = Math.PI, T = 10, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const path = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return L3(K[i - 1][1], K[i][1], S(K[i - 1][0], K[i][0], t)); return K.at(-1)[1]; };
const UP = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3();
const link = (p, c, taper = 1, n = 8) => add(p, new THREE.CylinderGeometry(taper, 1, 1, n), c);
const place = (o, a, b, r) => { A.set(...a); B.set(...b).sub(A); const n = max(1e-4, B.length()); o.position.copy(A).addScaledVector(B, 0.5); o.quaternion.setFromUnitVectors(UP, B.multiplyScalar(1 / n)); o.scale.set(r, n, r); };
const ROBE = '#b03352', ROBE2 = '#8e2443', CLOTH = '#f3ead6', HOOD = '#2c8486', SKIN = '#dba27c', GIRD = '#e8d9b4', WOOL = '#cdd2ee', STEEL = '#c9d6ea', WOOD = '#8a5a35', GOLD = '#ffd84a', DEAD = '#8f8676';
const gold = new THREE.Color(GOLD), dead = new THREE.Color(DEAD);

// ---- when things happen, in seconds
const WEAVE = [0.12, 1.6], WAKE = 1.7, DROP = [2.15, 3.95], REEL = [4.05, 4.5], HOP = [4.8, 5.2, 5.6, 6.0], GRAB = 6.6, UPTO = 7.0, SNIP = 7.5, UNDO = [7.95, 9.72];

// ---- the picture: she is woven, and comes undone, in rows of three pixels; one loose strand runs between the row and the heap
const RGB = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), HX = 117, HY = 108, TOP = 8, OVER = 7, BOT = 113, ROW = 3;
const weave = (c, k, col, t) => { const g0 = c.getContext('2d').getImageData(0, 0, W, H), s = g0.data, o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'), im = g.createImageData(W, H), d = im.data, mark = new Uint8Array(W * H), e = RGB(col), e2 = e.map((v) => v * 0.68 | 0);
  const n = (BOT - TOP) / ROW, h = k * (n + OVER), k1 = clamp(h / n), past = clamp((h - n) / OVER), at = floor(h), f = h - at; let head = null;
  for (let r = 0; r < n + 2; r++) { if (r > at || k <= 0) break; const y1 = BOT - r * ROW, y0 = y1 - ROW; let a = W, b = -1; for (let y = max(0, y0); y < min(H, y1); y++) for (let x = 0; x < W; x++) if (s[(y * W + x) * 4 + 3]) { a = min(a, x); b = max(b, x); } if (b < 0) continue;
    const go = r < at ? 1 : f, right = r % 2 === 0, edge = right ? a + (b - a) * go : b - (b - a) * go, age = h - r; // the newest rows are still bare thread
    for (let y = y0; y < y1; y++) for (let x = a; x <= b; x++) { if (right ? x > edge : x < edge) continue; const i = (y * W + x) * 4; if (!s[i + 3]) continue; for (let q = 0; q < 4; q++) d[i + q] = s[i + q]; const bare = age < 2.2 || age < 5 && (x + r * 2) % 4 < 2; if (bare) { const m = y === y1 - 1 ? e2 : e; for (let q = 0; q < 3; q++) d[i + q] = m[q]; } }
    head = [edge, y0 + 1]; }
  const dot = (x, y) => { x = Math.round(x); y = Math.round(y); for (let b = 0; b < 2; b++) for (let a = 0; a < 2; a++) if (x + a > 1 && x + a < W - 2 && y + b > 1 && y + b < H - 2) mark[(y + b) * W + x + a] = 1; };
  // the heap: loops lying on one another
  const size = 1 - k1, loops = size > 0.02 ? Math.round(1 + 6 * size) : 0; for (let j = 0; j < loops; j++) { const w = (17 - j * 1.6) * (0.25 + 0.75 * size), y = HY + 2 - j * 2.1 * size; for (let a = 0; a < 60; a++) { const q = a / 60 * TAU; dot(HX + (j % 2 ? 1.5 : -1.5) + cos(q) * w, y + sin(q) * 2.4 + 0.8 * sin(q * 3 + j * 2 + t * 5)); } }
  if (head) { const [x, y] = head, mx = HX + 5 + 5 * sin(t * 13), my = L(HY - 6, y, 0.85); for (let i = Math.round(200 * past); i <= 200 && past < 1; i++) { const q = i / 200, p = 1 - q; dot(p * p * HX + 2 * p * q * mx + q * q * x, p * p * (HY - 8 * size) + 2 * p * q * my + q * q * y); } }
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const j = y * W + x, i = j * 4; if (mark[j]) { const m = mark[j - W] && (x + y) % 5 < 2 ? e2 : e; d[i] = m[0]; d[i + 1] = m[1]; d[i + 2] = m[2]; d[i + 3] = 255; } else if (mark[j - 1] || mark[j + 1] || mark[j - W] || mark[j + W]) { d[i] = 7; d[i + 1] = 8; d[i + 2] = 14; d[i + 3] = 255; } }
  g.putImageData(im, 0, 0); return o; };
// the living thread is her lamp: what lies near it is lit warm, in steps
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const lamp = (c, k) => { const g0 = c.getContext('2d').getImageData(0, 0, W, H), s = g0.data, D = new Uint8Array(W * H).fill(99); let any = 0; for (let i = 0; i < W * H; i++) if (s[i * 4 + 3] && Math.abs(s[i * 4] - 255) < 6 && Math.abs(s[i * 4 + 1] - 216) < 7 && Math.abs(s[i * 4 + 2] - 74) < 12) { D[i] = 0; any = 1; } if (!any) return c;
  for (let y = 1; y < H; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; D[i] = min(D[i], D[i - 1] + 2, D[i - W] + 2, D[i - W - 1] + 3, D[i - W + 1] + 3); } for (let y = H - 2; y >= 0; y--) for (let x = W - 2; x > 0; x--) { const i = y * W + x; D[i] = min(D[i], D[i + 1] + 2, D[i + W] + 2, D[i + W + 1] + 3, D[i + W - 1] + 3); }
  for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) { const j = y * W + x, i = j * 4, v = D[j] / 2; if (!v || v > 12) continue; const b = (B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16; if (s[i + 3]) { const q = k * (v < 4 ? 0.34 : v < 8 ? 0.2 : 0.1); if (s[i] + s[i + 1] + s[i + 2] > 60) { s[i] = L(s[i], 255, q); s[i + 1] = L(s[i + 1], 205, q); s[i + 2] = L(s[i + 2], 90, q * 0.7); } } else if (v <= 3.2 && b < k * (0.95 - v * 0.25)) { s[i] = 201; s[i + 1] = 140; s[i + 2] = 44; s[i + 3] = 255; } }
  const o = document.createElement('canvas'); o.width = W; o.height = H; o.getContext('2d').putImageData(g0, 0, 0); return o; };

// cloth that falls in pleats: P = [[y, radius]], n pleats, how deep
const pleats = (P, n, deep, all = 0) => { const g = new THREE.LatheGeometry(P.map(([y, r]) => new THREE.Vector2(r, y)), n * 4), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z), k = 1 + deep * cos(a * n) * (all || S(P.at(-1)[0], P[0][0], y)); p.setXYZ(i, x * k, y, z * k); } g.computeVertexNormals(); return g; };

const fate = () => {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.5; // she faces the viewer; x is to the right in the picture
  const skirt = add(R, pleats([[0.02, 0.5], [0.12, 0.47], [0.4, 0.36], [0.7, 0.27], [0.88, 0.22]], 11, 0.13), ROBE); skirt.scale.z = 0.8; add(skirt, pleats([[0.07, 0.492], [0.15, 0.468]], 11, 0.13, 0.97), GIRD);
  const top = grp(R, 0, 0.86, 0), chest = add(top, pleats([[-0.04, 0.215], [0.12, 0.25], [0.3, 0.27], [0.42, 0.2], [0.5, 0.1]], 8, 0.03), ROBE2); chest.scale.z = 0.8;
  const gird = add(top, new THREE.CylinderGeometry(0.235, 0.24, 0.08, 16), GIRD, 0, 0.0, 0); gird.scale.z = 0.85;
  // the head: an old face and white hair in a hood
  const head = grp(top, 0, 0.66, 0.05);
  ball(head, HOOD, 0.3, 0, 0.05, -0.06, 1, 1.02, 0.95); add(head, new THREE.CylinderGeometry(0.28, 0.4, 0.42, 18, 1, true, 0.62, TAU - 1.24), HOOD, 0, -0.16, -0.05); // hood, falling to the shoulders
  const peak = add(head, new THREE.ConeGeometry(0.2, 0.34, 12), HOOD, -0.06, 0.33, -0.12); peak.rotation.z = 0.5; peak.rotation.x = -0.25;
  ball(head, CLOTH, 0.25, 0, 0.055, 0.035, 0.98, 1, 0.95); for (const q of [-1, 1]) { const o = link(head, CLOTH, 0.7); place(o, [q * 0.2, 0.08, 0.12], [q * 0.235, -0.36, 0.17], 0.062); ball(head, CLOTH, 0.06, q * 0.235, -0.36, 0.17); } // white hair
  ball(head, SKIN, 0.235, 0, -0.02, 0.1, 0.92, 1.05, 0.95); ball(head, SKIN, 0.11, 0, -0.2, 0.2, 1, 0.8, 1); // face and chin
  const nose = ball(head, '#c98258', 0.062, 0.0, -0.05, 0.36, 0.85, 1.35, 1.5);
  const eyes = [-1, 1].map((s) => { const e = grp(head, s * 0.1, 0.045, 0.295), w = ball(e, '#fffdf2', 0.066, 0, 0, 0, 1, 1, 0.5), p = ball(e, INK, 0.034, 0, 0, 0.03, 1, 1.1, 0.5), lid = add(head, new THREE.BoxGeometry(0.115, 0.026, 0.04), INK, s * 0.1, 0.035, 0.325), brow = add(head, new THREE.BoxGeometry(0.15, 0.045, 0.08), '#efe6d2', s * 0.1, 0.135, 0.31); return { s, e, w, p, lid, brow }; });
  const mouth = add(head, new THREE.TorusGeometry(0.06, 0.017, 5, 12, PI), '#5b2230', 0, -0.17, 0.325); mouth.rotation.z = PI;
  // arms with wide sleeves
  const arms = [-1, 1].map((s) => ({ s, up: link(R, ROBE, 0.8), lo: link(R, ROBE, 1.35), el: ball(R, ROBE, 1, 0, 0, 0), wr: link(R, SKIN), hand: ball(R, SKIN, 1, 0, 0, 0), fin: link(R, SKIN) }));
  // the distaff is stuck in her girdle, so both hands are free
  const WC = [-0.72, 1.5, 0.2], W0 = [-0.66, 1.26, 0.28];
  place(link(R, WOOD), [-0.17, 0.84, 0.2], [-0.8, 1.84, 0.2], 0.025);
  for (const [x, y, z, r] of [[0, 0, 0, 0.19], [0.05, -0.15, 0.03, 0.14], [-0.1, 0.1, 0, 0.14], [0.09, 0.08, 0.05, 0.12], [-0.1, -0.06, 0.06, 0.13]]) ball(R, WOOL, r, WC[0] + x, WC[1] + y, WC[2] + z);
  { const r = add(R, new THREE.TorusGeometry(0.17, 0.03, 6, 16), ROBE, WC[0] + 0.0, WC[1] + 0.02, WC[2]); r.rotation.set(PI / 2, -0.5, 0); r.scale.setScalar(1.08); }
  // the spindle: a stick, a round weight, and the thread it has wound
  const sp = grp(R); add(sp, new THREE.CylinderGeometry(0.02, 0.014, 0.4, 6), WOOD, 0, -0.2, 0); add(sp, new THREE.CylinderGeometry(0.1, 0.1, 0.05, 12), '#e9e2d0', 0, -0.33, 0); bxs(sp); const cop = add(sp, new THREE.SphereGeometry(1, 12, 8), GOLD, 0, -0.2, 0); cop.material = new THREE.MeshBasicMaterial({ color: GOLD });
  function bxs(p) { const o = add(p, new THREE.BoxGeometry(0.09, 0.055, 0.21), '#3b5f8f', 0, -0.33, 0); return o; } // a mark on the weight, so one sees it turn
  // the shears
  const sh = grp(R); sh.userData.detached = true; sh.scale.setScalar(1.2); const half = [-1, 1].map((s) => { const g = grp(sh, 0, 0, s * 0.022); const b = add(g, new THREE.ExtrudeGeometry(new THREE.Shape([[-0.045, -0.04], [0.05, -0.04], [0.045, 0.1], [0.0, 0.36], [-0.03, 0.34]].map(([x, y]) => new THREE.Vector2(x * s, y))), { depth: 0.03, bevelEnabled: false }), STEEL, 0, 0, -0.015); const l = add(g, new THREE.BoxGeometry(0.045, 0.16, 0.035), STEEL, -s * 0.02, -0.1, 0); l.rotation.z = -s * 0.25; const r = add(g, new THREE.TorusGeometry(0.062, 0.024, 6, 14), '#5f6f8c', -s * 0.055, -0.22, 0); return { g, s }; }); ball(sh, '#5f6f8c', 0.03, 0, 0, 0.04);
  // the thread
  const N = 14, seg = () => Array.from({ length: N }, () => { const o = add(R, new THREE.CylinderGeometry(1, 1, 1, 5), GOLD); o.material = new THREE.MeshBasicMaterial({ color: GOLD }); o.userData.detached = true; return o; }), one = seg(), two = seg();
  const lay = (Q, f, r, tint) => Q.forEach((o, i) => { const a = f(i / N), b = f((i + 1) / N), d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); o.visible = d > 0.004; if (!o.visible) return; place(o, a, b, r); o.scale.y *= 1.12; o.material.color.copy(gold).lerp(dead, tint ? tint((i + 0.5) / N) : 0); });
  const ticks = HOP.map(() => { const o = add(R, new THREE.BoxGeometry(0.05, 0.2, 0.05), '#74f0ff'); o.material = new THREE.MeshBasicMaterial({ color: '#74f0ff' }); o.userData.detached = true; return o; });
  const spark = Array.from({ length: 6 }, (_, i) => { const o = add(R, new THREE.BoxGeometry(0.05, 0.05, 0.05), '#fff3b0'); o.material = new THREE.MeshBasicMaterial({ color: '#fff3b0' }); o.userData.detached = true; return o; });
  const HAND2 = [1.0, 0.9, 0.34], TX = (k) => L3(W0, HAND2, k), MK = [0.23, 0.38, 0.53, 0.68], CUT = 0.68, V = new THREE.Vector3();
  return { G, tick(u) {
    const t = (u % 1) * T, breath = sin(TAU * u * 5);
    const spun = S(DROP[0], DROP[1], t), reel = S(REEL[0], REEL[1], t), down = spun * (1 - reel), whirl = 34 * S(DROP[0], DROP[1] + 0.3, t) * 1;
    // ---- the body leans with the work
    const tilt = 0.05 * env(t, 2, 2.3, 3.9, 4.2) * sin((t - 2.1) * 7) - 0.07 * env(t, 4.1, 4.5, 7.3, 7.7) + 0.06 * env(t, 6.9, 7.1, 7.45, 7.55), dip = 0.03 * bump(t, 2.0, 2.35) + 0.035 * bump(t, 4.0, 4.4) + 0.045 * bump(t, SNIP - 0.12, SNIP + 0.25) + 0.008 * breath;
    top.rotation.z = -tilt; top.position.y = 0.86 - dip; skirt.scale.y = 1 - dip * 0.9; skirt.rotation.z = 0; top.updateMatrix(); const onTop = (x, y, z) => V.set(x, y, z).applyMatrix4(top.matrix).toArray();
    // ---- hands. right: spins, then holds the thread out. left: feeds the wool, then the finger, then the shears
    const pinch = [0.46, 1.17 + 0.05 * sin((t - 2.1) * 7) * env(t, 2.1, 2.3, 3.8, 4), 0.42];
    const rh = path(t, [[1.8, [0.42, 1.0, 0.42]], [2.1, pinch], [REEL[0], pinch], [REEL[1], HAND2], [7.95, HAND2], [8.45, [0.5, 0.68, 0.44]]]);
    const feed = 0.5 + 0.5 * sin((t - 2.1) * 7), near = L3(W0, pinch, 0.12 + 0.3 * feed);
    const touch = (i) => { const p = TX(MK[i]); return [p[0] - 0.02, p[1] - 0.15, p[2] + 0.06]; }, belt = [-0.22, 0.74, 0.32];
    const hopy = HOP.reduce((a, h, i) => a + (i ? -0.09 * bump(t, h - 0.3, h) : 0), 0);
    const cutP = TX(CUT), ang = -0.75, gripAt = (p) => [p[0] - 0.22 * 1.2 * sin(-ang), p[1] - 0.22 * 1.2 * cos(ang), p[2] + 0.03];
    let lh = path(t, [[1.8, [-0.4, 1.12, 0.42]], [2.15, near], [3.95, near], [4.4, [-0.44, 0.98, 0.42]], [HOP[0], touch(0)], [HOP[0] + 0.12, touch(0)], [HOP[1], touch(1)], [HOP[1] + 0.12, touch(1)], [HOP[2], touch(2)], [HOP[2] + 0.12, touch(2)], [HOP[3], touch(3)], [HOP[3] + 0.18, touch(3)], [GRAB - 0.05, belt], [GRAB + 0.05, belt], [UPTO, gripAt([cutP[0] - 0.12, cutP[1] - 0.15, cutP[2]])], [7.7, gripAt([cutP[0] - 0.12, cutP[1] - 0.15, cutP[2]])], [8.05, [0.12, 0.92, 0.46]]]);
    lh = [lh[0], lh[1] + hopy, lh[2]];
    const pos = [lh, rh]; arms.forEach((a, i) => { const h = pos[i], s = onTop(a.s * 0.2, 0.33, 0.02), d = Math.hypot(h[0] - s[0], h[1] - s[1], h[2] - s[2]), len = 0.4, bend = Math.sqrt(max(0.0009, len * len - d * d / 4)); const mid = L3(s, h, 0.5), hi = i ? env(t, 4.05, 4.45, 7.95, 8.4) : 0, el = [mid[0] + a.s * bend * L(0.45, 0.35, hi), mid[1] + bend * L(-0.82, 0.93, hi), mid[2] + bend * L(0.35, 0.1, hi)], w = L3(el, h, 0.74);
      place(a.up, s, el, 0.095); place(a.lo, el, w, 0.078); a.el.position.set(...el); a.el.scale.setScalar(0.082); place(a.wr, L3(el, h, 0.6), h, 0.045); a.hand.position.set(...h); a.hand.scale.setScalar(0.066); const pt = i === 0 ? env(t, 4.5, 4.7, 6.2, 6.4) : 0; a.fin.visible = pt > 0.05; if (a.fin.visible) place(a.fin, h, [h[0] + 0.015, h[1] + 0.125 * pt, h[2] - 0.03], 0.026); });
    // ---- the spindle hangs from the right hand and whirls down
    const drop = 0.02 + 0.6 * down, sway = 0.05 * sin((t - 2.1) * 3.5) * down, tip = [rh[0] + sway, rh[1] - drop, rh[2] + 0.02]; sp.position.set(...tip); sp.rotation.set(0, whirl, sway * 0.6); cop.scale.set(L(0.035, 0.075, spun), 0.1, L(0.035, 0.075, spun));
    // ---- the thread
    const cut = t >= SNIP, q = t - SNIP, hum = t > UPTO - 0.1 && !cut ? 0.012 * sin(t * 40) * S(UPTO - 0.1, UPTO + 0.2, t) : 0, pluck = HOP.reduce((a, h) => a + (t > h ? 0.045 * Math.exp(-(t - h) * 9) * cos((t - h) * 30) * S(h, h + 0.03, t) : 0), 0), sag = 0.1 * (1 - S(4.2, 4.5, t));
    const grown = S(1.72, 2.05, t), R0 = 0.021, hangs = (o, l, a0) => { const a = a0 * Math.exp(-q * 5) * cos(q * 9); return (k) => { const b = a * (0.55 + 0.45 * k); return [o[0] + sin(b) * l * k, o[1] - cos(b) * l * k, o[2]]; }; }, die = S(0, 0.45, q);
    const full = Math.hypot(...HAND2.map((v, i) => v - W0[i]));
    if (!cut) { lay(one, (k) => { const p = L3(W0, [rh[0], rh[1], rh[2]], k * grown); p[1] -= sin(PI * k) * (sag + pluck) - sin(PI * k) * hum; return p; }, R0); lay(two, (k) => L3(rh, tip, k), R0); }
    else { const s = S(0, 0.1, q); lay(one, hangs(W0, full * CUT * L(1, 0.62, S(0, 0.5, q)) * (1 - S(8.2, 8.62, t)), PI / 2 * 1.04), R0, (k) => S(1 - die * 1.6, 1.15 - die * 1.6 + 0.2, k)); lay(two, hangs([rh[0], rh[1] - 0.03, rh[2] + 0.05], full * (1 - CUT), -PI / 2 * 1.04), R0, (k) => S(1 - die * 1.6, 1.15 - die * 1.6 + 0.2, k)); }
    cop.material.color.copy(gold).lerp(dead, S(0.25, 0.6, q));
    ticks.forEach((o, i) => { const k = env(t, HOP[i], HOP[i] + 0.1, SNIP - 0.02, SNIP + 0.12), p = TX(MK[i]); o.visible = k > 0.03; o.position.set(p[0], p[1] - sin(PI * MK[i]) * pluck, p[2]); o.scale.set(1, k * (1 + 0.35 * bump(t, HOP[i], HOP[i] + 0.25)), 1); });
    spark.forEach((o, i) => { const k = q / 0.35, a = i / 6 * TAU + 0.4, r = 0.08 + 0.26 * (1 - (1 - k) ** 2); o.visible = k > 0 && k < 1; if (o.visible) { o.position.set(cutP[0] + cos(a) * r, cutP[1] + sin(a) * r, cutP[2] + 0.12); o.scale.setScalar(1.2 * (1 - k * 0.75)); o.rotation.z = a; } });
    // ---- the shears hang at her girdle until they are wanted
    const held = S(GRAB, UPTO, t), rest = [belt[0], belt[1] - 0.15, belt[2]], grip = [lh[0], lh[1], lh[2]], open = 0.5 * env(t, UPTO - 0.25, UPTO + 0.05, SNIP - 0.07, SNIP) + 0.06 + 0.16 * bump(t, 7.75, 7.95), rz = L(PI, TAU + ang, held);
    const piv = held > 0 ? [grip[0] - sin(rz) * 0.264, grip[1] + cos(rz) * 0.264, grip[2] + 0.04] : [belt[0] , belt[1] - 0.264, belt[2] + 0.04]; sh.position.set(...piv); sh.rotation.z = rz; for (const h of half) h.g.rotation.z = -h.s * open;
    // ---- the face
    const shut = (t < WAKE ? 1 : 0) || max(bump(t, 4.02, 4.18), bump(t, 7.62, 7.68)), pleased = env(t, 7.62, 7.7, 8.0, 8.08), aim = env(t, UPTO, UPTO + 0.15, SNIP + 0.02, SNIP + 0.12), oh = S(8.05, 8.18, t);
    const target = t < 4.2 ? tip : t < 6.3 ? lh : t < 6.75 ? belt : t < 7.75 ? cutP : [0, 3, 0.4], tw = [2, 4.2, 6.3, 6.75, 7.95].reduce((a, h) => a * (1 - bump(t, h - 0.1, h + 0.1) * 0.6), 1);
    const hx = path(t, [[1.7, [0, 0, 0]], [2.2, [0.45, 0.2, -0.05]], [3.9, [0.45, 0.32, -0.05]], [4.4, [0.2, 0.05, 0]], [HOP[0], [-0.35, 0.05, 0.06]], [HOP[3], [0.3, 0.05, -0.04]], [GRAB, [-0.2, 0.3, 0]], [UPTO, [0.38, 0.1, -0.12]], [SNIP + 0.05, [0.38, 0.12, -0.12]], [7.75, [0.05, -0.04, 0.05]], [8.05, [0, 0, 0]], [8.25, [0, -0.28, 0]]]); head.rotation.set(hx[1] + 0.06 * bump(t, 7.75, 7.95), hx[0], hx[2], 'YXZ');
    const gx = clamp((target[0] - 0.02) * 0.8 + 0.5) * 2 - 1, gy = clamp((target[1] - 1.5) * 0.7 + 0.5) * 2 - 1;
    for (const e of eyes) { const sq = max(shut, pleased, e.s < 0 ? aim : 0), k = 1 - sq; e.e.visible = k > 0.15; e.e.scale.set(1, max(0.1, k) * (1 + 0.25 * oh), 1); e.p.position.set(0.03 * gx * tw, 0.034 * gy * tw, 0.03); e.lid.visible = k <= 0.35; e.brow.position.y = 0.135 + 0.025 * oh - 0.03 * aim; e.brow.rotation.z = e.s * (0.32 * aim + 0.12 - 0.3 * oh); }
    mouth.scale.set(1 - 0.35 * oh, L(L(0.25, 1.1, pleased), -1.1, oh), 1); nose.scale.y = 1.35;
  }, post(c, u) { const t = (u % 1) * T, k = S(WEAVE[0], WEAVE[1], t) * 0.5 + 0.5 * clamp((t - WEAVE[0]) / (WEAVE[1] - WEAVE[0])), z = clamp((t - UNDO[0]) / (UNDO[1] - UNDO[0])), all = t < UNDO[0] ? k : 1 - z ** 1.4, glow = env(t, 1.7, 2.1, SNIP, SNIP + 0.4); if (glow > 0.02) c = lamp(c, glow);
    if (all >= 1) return c; const warm = t < 5 ? 1 : S(UNDO[1] - 0.25, UNDO[1] + 0.25, t), hex = '#' + new THREE.Color('#a99a78').lerp(gold, warm).getHexString(); return weave(c, all, hex, u * TAU * 2 / 5 * 1); } };
};
sketch('fate-kernel-sched', fate, 1.13, 0.98, 0, T);
