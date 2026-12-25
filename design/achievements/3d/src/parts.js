// What the four looks share: the rooms' own surfaces, the cursor (always whole, nothing through it), the picture behind it, rings and light.
import { THREE, M, MID, bx, grp, add, ext, poly, arrowShape, canvasTex, tnoise, hash2, clamp, S, mixHex } from './stage.js';
export const DEEP = ['application', 'runtime', 'libraries', 'userspace', 'kernel', 'drivers', 'firmware', 'ring-1', 'ring-2', 'ring-3'];
const TX = {}; export const tx = (k, f, size = 48) => (TX[k] ??= canvasTex(size, f));
const nz = (x, y, s = 5, n = 0.24) => 0.88 + (tnoise(x / s, y / s, Math.round(48 / s)) - 0.5) * n + (hash2(x, y) - 0.5) * 0.08;
const MAP = {
  application: ['grass', (x, y) => 0.75 + hash2(x, y >> 1) * 0.4], runtime: ['wood', (x, y) => (y % 12 < 1 ? 0.5 : 0.85 + (tnoise(x / 12, y / 2, 24) - 0.5) * 0.4)], libraries: ['lib', (x) => (x % 7 < 1 ? 0.35 : 0.75 + hash2(Math.floor(x / 7), 2) * 0.5)],
  userspace: ['night', (x, y) => (x % 8 > 2 && x % 8 < 6 && y % 12 > 4 && y % 12 < 9 && hash2(x >> 3, (y / 12) | 0) > 0.45 ? 1.9 : 0.75)], kernel: ['rust', (x, y) => { const v = tnoise(x / 6, y / 4, 8); return Math.abs(v - 0.5) < 0.05 ? 1.5 : 0.7 + v * 0.4; }], drivers: ['drv', (x, y) => (x % 16 === 3 && y % 14 > 5 && y % 14 < 8 ? 1.6 : x % 16 < 1 ? 0.5 : nz(x, y, 6, 0.15))],
  firmware: ['pcb', (x, y) => ((y + (x > 24 ? 4 : 0)) % 10 < 2 && hash2(x >> 3, y >> 3) > 0.25 ? 1.5 : 0.72)], 'ring-1': ['blue', (x, y) => (x % 12 < 1 || y % 12 < 1 ? 1.6 : 0.8)], 'ring-2': ['grey', (x, y) => { const d = Math.hypot((x % 24) - 12, (y % 24) - 12); return Math.abs(d - 7) < 1 ? 1.5 : 0.75; }], 'ring-3': ['mono', (x, y) => { const v = tnoise(x / 7, y / 7, 7); return Math.abs(v - 0.5) < 0.07 ? 1.3 : 0.32; }],
};
export const dim = (hex, k) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString();
/** A room's own surface, at k of its brightness. */
export const room = (id, k = 1) => { const [b, f] = MAP[id]; return M(b, k === 1 ? undefined : dim(MID(b), k), { map: tx(id, f) }); };
export const rough = () => tx('rough', (x, y) => 0.9 + (tnoise(x / 5, y / 5, 10) - 0.5) * 0.2);
export const T1 = (tier, k = 1) => M(tier, k === 1 ? undefined : dim(MID(tier), k), { map: rough() });

/** How many layers each tier has, and which room each of the seven stands in when no achievement is named. */
export const COUNT = [1, 1, 2, 3, 4, 5, 6], HOME = ['application', 'runtime', 'userspace', 'drivers', 'firmware', 'ring-2', 'ring-3'];
/** The room an achievement is about: what is seen behind the cursor. */
export const WHERE = { syscall: 'kernel', 'ring-1': 'ring-1', perfect: 'ring-3', seven: 'application', thirty: null, manual: null };

// ---- the cursor: its middle at the group's origin, s units a cursor height, d deep
const CW = 0.7, CH = 1.06;
export function cursor(p, tier, s, { dark = false, d = 0.2, shine = 30 } = {}) {
  const g = grp(p), m = dark ? M('dark', '#6d6684') : M(tier, mixHex(MID(tier), '#ffffff', tier === 'bitflip' ? 0.2 : 0.34), { shine });
  const o = add(g, ext(arrowShape(), d / s, { bevel: 0.02 }), m, -CW / 2, CH / 2, -d / s / 2); o.userData[dark ? 'ghost' : 'cursor'] = true; g.scale.setScalar(s); g.userData.cursor = !dark; return g;
}
/** It comes in from in front of the picture, falling, then goes back into its place: never through what stands round it. e in seconds; lands at LAND. */
export const LAND = 0.46;
export function flyIn(q, home, e, { front = 1.5, up = 2.2 } = {}) {
  q.visible = e >= 0; if (e < 0) return; const u = clamp(e / LAND), a = S(0, 0.62, u), b = S(0.55, 1, u), k = e - LAND;
  const hop = k > 0 && k < 0.2 ? 0.03 * Math.sin((k / 0.2) * Math.PI) : 0; q.position.set(home[0], home[1] + up * (1 - a) ** 1.5 + 0.09 * Math.sin(b * Math.PI) + hop, home[2] + front * (1 - b));
}
/** Overshoot and settle, 0 to 1. */
export const pop = (u) => { const x = clamp(u); return x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2; };

/** The picture behind the cursor, w by h, flat at z: the achievement's own room, quiet so that the cursor stands out. */
export function backdrop(p, it, k, w, h, z) {
  const g = grp(p, 0, 0, z), flat = (m, a, b, x, y, q = 0) => { const o = add(g, new THREE.PlaneGeometry(a, b), m, x, y, q); o.castShadow = false; return o; };
  if (it.id === 'thirty') { flat(M('paper', '#8c8066'), w, h, 0, 0); flat(M('red', '#a82a24'), w, h * 0.2, 0, h * 0.4, 0.01); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) flat(M('ink', '#4a4152'), w * 0.13, h * 0.12, (c - 1.5) * w * 0.23, h * (0.16 - r * 0.24), 0.01); }
  else if (it.id === 'manual') { flat(M('leak', '#1c5468'), w, h, 0, 0); for (const s of [-1, 1]) flat(M('paper', '#8c8066'), w * 0.42, h * 0.84, s * w * 0.225, 0, 0.01); for (const s of [-1, 1]) for (let r = 0; r < 4; r++) flat(M('ink', '#5a4f5c'), w * 0.28, h * 0.05, s * w * 0.225, h * (0.27 - r * 0.18), 0.02); }
  else { const id = WHERE[it.id] ?? HOME[k]; flat(room(id, id === 'ring-3' ? 1 : id === 'application' ? 0.55 : 0.5), w, h, 0, 0); if (it.id === 'syscall') flat(M('glow', '#ffb84a', { glow: true }), w, h * 0.06, 0, h * 0.26, 0.01); if (it.id === 'seven') for (let q = 0; q < 7; q++) flat(M('off-by-one', '#e8e2d0'), w * 0.085, w * 0.085, (q - 3) * w * 0.135, h * 0.42, 0.01); }
  return g;
}
export const rectRing = (a, b, r0, r1) => { const s = poly([[-a - r1, -b - r1], [a + r1, -b - r1], [a + r1, b + r1], [-a - r1, b + r1]]), h = new THREE.Path(); h.moveTo(-a - r0, -b - r0); h.lineTo(-a - r0, b + r0); h.lineTo(a + r0, b + r0); h.lineTo(a + r0, -b - r0); h.closePath(); s.holes.push(h); return s; };
export function light(scene, TW, TH, { amb = ['#a8a0c8', 0.95], key: [kc, ki] = ['#ffe6c4', 2.2], at = [-5, 8, 10] } = {}) {
  scene.add(new THREE.AmbientLight(...amb)); const key = new THREE.DirectionalLight(kc, ki); key.position.set(...at); key.castShadow = true; key.shadow.mapSize.set(1536, 1536); Object.assign(key.shadow.camera, { left: -TW * 0.75, right: TW * 0.75, top: TH * 0.85, bottom: -TH * 0.85, near: 1, far: 40 }); key.shadow.bias = -0.0008; key.shadow.normalBias = 0.012; scene.add(key); return key;
}
/** Swap a part between its earned and its not yet earned colours. */
export const swap = (m, on, off) => (lit) => { m.material = m.userData.mat = lit ? on : off; };
/** Crumbs that jump when it lands: a few for the commonest, many for the rarest. */
export function burst(p, tier, k, [x, y, z], seed) { const bits = Array.from({ length: 4 + k * 3 }, (_, q) => { const m = bx(p, M(q % 3 ? tier : 'paper', undefined, { glow: true }), 0.08, 0.08, 0.02, 0, 0, 0); m.castShadow = false; m.userData.spark = true; return [m, (hash2(q, seed + 3) - 0.5) * 2.8, 1.2 + hash2(q, seed + 9) * 2, 0.6 + hash2(q, seed + 17)]; });
  return (e) => bits.forEach(([m, vx, vy, vz]) => { m.visible = e > 0.02 && e < 0.8; if (m.visible) m.position.set(x + vx * e, y + vy * e - 3.4 * e * e, z + vz * e); }); }
