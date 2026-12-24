// the heron (from d4/src-heron.js): the parcels are now programs in a tray that runs out of room.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, INK } from '../lib/kit.js';
const blink = (u, ...at) => 1 - 0.88 * max(0, ...at.map((a) => 1 - Math.abs(u - a) / 0.02));
const G3 = () => new THREE.Group();
const lerp = (a, b, k) => a + (b - a) * k;
const bump = (a, b, u) => sin(Math.PI * S(a, b, u));
// keyframes [[u, v], ...], eased between
const key = (u, ks) => { let i = 0; while (i < ks.length - 2 && u > ks[i + 1][0]) i++; return lerp(ks[i][1], ks[i + 1][1], S(ks[i][0], ks[i + 1][0], u)); };
const torus = (p, c, r, t, x, y, z) => add(p, new THREE.TorusGeometry(r, t, 8, 20), c, x, y, z);
function heron() {
  const G = G3(), slate = '#8fb4d9', dark = '#35507c', white = '#eef2f7', beak = '#ffc62e';
  const B = grp(G, -0.55, 1.12, 0); ball(B, slate, 0.34, 0, 0, 0, 1.45, 0.85, 0.8); ball(B, dark, 0.26, -0.25, 0.06, 0.12, 1.5, 0.6, 0.6); ball(B, dark, 0.26, -0.25, 0.06, -0.12, 1.5, 0.6, 0.6); rod(B, dark, [-0.35, 0, 0], [-0.8, -0.22, 0], 0.12, 0.02);
  rod(G, beak, [-0.55, 0.9, -0.12], [-0.5, 0.03, -0.12], 0.035); for (const z of [-0.09, 0, 0.09]) rod(G, beak, [-0.5, 0.03, -0.12], [-0.34, 0.02, -0.12 + z], 0.022);
  const L2 = grp(G, -0.5, 0.92, 0.12); rod(L2, beak, [0, 0, 0], [0.22, -0.36, 0], 0.035); rod(L2, beak, [0.22, -0.36, 0], [-0.08, -0.45, 0], 0.03);
  const neck = [...Array(14)].map((_, i) => ball(G, i % 2 ? white : slate, 0.095 - i * 0.002, 0, 0, 0));
  const H = grp(G); ball(H, white, 0.17, 0, 0, 0, 1.25, 0.95, 0.9); for (const s of [-1, 1]) { ball(H, '#ffe07a', 0.07, 0.07, 0.04, s * 0.13); ball(H, INK, 0.038, 0.1, 0.04, s * 0.18); rod(H, INK, [0.14, 0.12, s * 0.1], [-0.42, 0.2, s * 0.06], 0.028, 0.008); }
  const jaws = [1, -1].map((k) => { const g = grp(H, 0.14, -0.02, 0), o = add(g, new THREE.ConeGeometry(0.06, 0.6, 6), beak, 0.3, k * 0.018, 0); o.rotation.z = -Math.PI / 2; return { g, k }; });
  // a tray of programs, packed from left to right: when one swells the others are pushed together
  const X0 = 0.3, W = 1.42, DP = 0.6; bx(G, '#6c5a86', W + 0.12, 0.06, DP + 0.12, X0 + W / 2, 0.03, 0); for (const k of [-1, 1]) { bx(G, '#8f7bb0', 0.06, 0.24, DP + 0.12, X0 + W / 2 + k * (W / 2 + 0.03), 0.12, 0); bx(G, k > 0 ? '#8f7bb0' : '#6c5a86', W + 0.12, k > 0 ? 0.13 : 0.24, 0.06, X0 + W / 2, k > 0 ? 0.065 : 0.12, k * (DP / 2 + 0.03)); }
  const block = (c) => { const g = grp(G); g.userData.detached = true; bx(g, c, 1, 1, 1, 0, 0.5, 0); const es = [-1, 1].map((k) => { const e = grp(g, k * 0.23, 0.64, 0.5); ball(e, '#ffffff', 0.2, 0, 0, 0, 1, 1.15, 0.5); const q = ball(e, INK, 0.105, 0, 0, 0.1, 1, 1.2, 0.5); return { e, q }; }); const mouth = bx(g, INK, 0.26, 0.07, 0.03, 0, 0.27, 0.5); return { g, es, mouth }; };
  const mob = [block('#4fc3a8'), block('#e8503a'), block('#f0b63c'), block('#5fa8f0')], FAT = 1;
  return { G, tick(u) {
    const key2 = (ks) => key(u, ks), BIG = 0.72, SM = 0.26;
    const swell = S(0.1, 0.4, u) + 0.0, fresh = u > 0.88;                    // it swells; it is eaten; a small new one moves in
    const eaten = u >= 0.565 && !fresh, fsize = fresh ? SM * S(0.89, 0.96, u) : SM + (BIG - SM) * swell;
    const room = fresh ? SM * S(0.88, 0.94, u) : u < 0.565 ? fsize : BIG * (1 - S(0.585, 0.7, u)); // the width it takes up in the tray
    const jam = S(0.75, 1, swell) * (1 - S(0.58, 0.64, u)), relief = S(0.6, 0.68, u) * (1 - S(0.82, 0.9, u));
    const w = SM - 0.04 * jam, gap = (W - 3 * w - room) / 5; let x = X0 + gap;
    const spot = mob.map((_, i) => { const s = i === FAT ? room : w, c = x + s / 2; x += s + gap; return c; });
    const fx = spot[FAT];
    // the head: a look along the tray, down onto the big one, up with it, and swallow
    const hx = key2([[0, 0.05], [0.12, 0.2], [0.26, 0.75], [0.42, 0.45], [0.49, 0.55], [0.55, 0.55], [0.67, 0.1], [0.9, 0.05], [1, 0.05]]);
    const hy = key2([[0, 1.92], [0.12, 1.75], [0.26, 1.75], [0.42, 1.85], [0.49, 1.36], [0.55, 1.36], [0.67, 2.02], [0.9, 1.92], [1, 1.92]]);
    const tilt = key2([[0, -0.2], [0.12, -0.6], [0.26, -0.95], [0.42, -1.1], [0.49, -1.25], [0.55, -1.25], [0.67, 0.6], [0.79, 0.6], [0.9, -0.2], [1, -0.2]]);
    H.position.set(hx, hy, 0); H.rotation.z = tilt;
    const p0 = [-0.2, 1.22], p3 = [hx - 0.1 * cos(tilt), hy - 0.1 * sin(tilt)], p1 = [0.3, 1.35], p2 = [p3[0] - 0.55, p3[1] + 0.15];
    const at = (t) => [0, 1].map((k) => (1 - t) ** 3 * p0[k] + 3 * (1 - t) ** 2 * t * p1[k] + 3 * (1 - t) * t * t * p2[k] + t ** 3 * p3[k]);
    const g0 = S(0.72, 0.87, u), lump = bump(0.715, 0.88, u) > 0.02 ? S(0.715, 0.745, u) * (1 - S(0.85, 0.88, u)) : 0;
    neck.forEach((n, i) => { const f = i / 13; n.position.set(...at(f), 0); n.scale.setScalar(1 + 1.35 * lump * Math.exp(-(((f - (1 - g0) * 0.95) / 0.13) ** 2))); });
    const gape = S(0.43, 0.475, u) * (1 - S(0.505, 0.53, u)) * 0.24 + S(0.56, 0.62, u) * (1 - S(0.7, 0.735, u)) * 0.3 + 0.05 * S(0.52, 0.54, u) * (1 - S(0.62, 0.7, u));
    jaws.forEach(({ g, k }) => { g.rotation.z = k * gape; });
    mob.forEach(({ g, es, mouth }, i) => {
      const s = i === FAT ? fsize : w, me = i === FAT; g.position.set(spot[i], 0.06 + (me ? 0 : 0.05 * relief * Math.abs(sin(u * TAU * 7 + i))), 0); g.rotation.z = 0; g.scale.set(s, (me ? s : SM + 0.1 * jam) * (1 + 0.03 * sin(u * TAU * 6 + i)), me ? min(s, DP) : SM);
      if (me && u > 0.53 && !fresh) { const lift = S(0.55, 0.66, u), sw = S(0.655, 0.72, u), r = lerp(0.66, 0.2, sw), tip = [hx + r * cos(tilt), hy + r * sin(tilt)], z = 1 - 0.35 * S(0.56, 0.66, u) - 0.6 * sw;
        const held = [tip[0] + 0.1 * (1 - sw), tip[1] - BIG * z * (0.93 - 0.43 * sw)]; g.position.set(lerp(fx, held[0], S(0.545, 0.57, u)), lerp(0.06, held[1], S(0.545, 0.6, u)), 0); g.scale.multiplyScalar(z); g.visible = u < 0.722; } else g.visible = s > 0.03;
      const open = me ? 1 : 1 + 0.25 * jam - 0.75 * relief; es.forEach(({ e, q }) => { e.scale.y = max(0.12, open * blink(u, 0.05 + 0.03 * i)); q.position.x = me ? 0 : 0.07 * jam * (i < FAT ? 1 : -1); q.position.y = 0.07 * (me ? S(0.4, 0.46, u) * (1 - S(0.88, 0.9, u)) : 0); });
      mouth.scale.set(me ? 1.2 : 1 + 0.6 * relief - 0.3 * jam, me ? 1 : 1 + 1.5 * jam, 1); });
    B.scale.setScalar(1 + 0.12 * bump(0.84, 0.95, u)); L2.rotation.z = 0.15 * sin(u * TAU * 2);
  } };
}
export { heron };
