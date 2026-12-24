// Three ways to tell the billboard with eyes: the ad opens between shut lids; the board turns over in strips; blinds with the words on them come down over the eyes.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, INK, sketch } from '../../lib/kit.js';
import { TEX, drawA } from '../ads.js';
const base = () => { const G = new THREE.Group(), B = grp(G, 0, 0, 0); B.rotation.set(-0.12, -0.25, 0, 'YXZ'); rod(B, '#5b6480', [0, 0, -0.1], [0, 0.6, -0.1], 0.07); return [G, B]; };
const eyes = (p, z = 0) => [-0.36, 0.36].map((x) => { const g = grp(p, x, 0, z); ball(g, '#ffffff', 0.27, 0, 0, 0, 1, 1, 0.4); ball(g, INK, 0.12, 0, 0, 0.09, 1, 1, 0.4); return g; });
sketch('a-slit', () => { const [G, B] = base(), b = grp(B, 0, 1, 0), t = TEX(); bx(b, '#e8694a', 2.1, 1.06, 0.12, 0, 0, -0.07); const E = eyes(b); add(b, t.geo, INK, 0, 0, 0.2).material = t.mat;
  return { G, tick(u) { const shut = S(0.2, 0.28, u) * (1 - S(0.85, 0.93, u)); E.forEach((g) => { g.scale.y = 1 - 0.92 * shut; }); t.draw((g) => drawA(g, 1.8), S(0.28, 0.36, u) * (1 - S(0.77, 0.85, u))); } }; }, 1, 0.88, 1, 4);
sketch('b-strips', () => { const [G, B] = base(), b = grp(B, 0, 1, 0), N = 8, P = Array.from({ length: N }, (_, i) => { const g = grp(b, (i - 3.5) * 0.255, 0, 0); bx(g, '#e8694a', 0.25, 1.0, 0.06, 0, 0, 0); bx(g, '#20264a', 0.25, 1.0, 0.02, 0, 0, -0.05); return g; }), t = TEX(), E = eyes(b, 0.04), q = add(b, t.geo, INK, 0, 0, 0.06); q.material = t.mat;
  return { G, tick(u) { const k = S(0.2, 0.4, u) * (1 - S(0.75, 0.95, u)); P.forEach((g) => { g.rotation.y = Math.PI * k; }); E.forEach((g) => { g.scale.x = max(0.02, 1 - 2.5 * k); g.visible = k < 0.4; }); t.draw((g) => drawA(g, 1.8), k > 0.9 ? 1 : 0); } }; }, 1, 0.88, 1, 4);
sketch('c-blinds', () => { const [G, B] = base(), b = grp(B, 0, 1, 0); bx(b, '#e8694a', 2.1, 1.06, 0.12, 0, 0, -0.07); eyes(b); const t = TEX(), q = add(b, t.geo, INK, 0, 0, 0.2); q.material = t.mat;
  return { G, tick(u) { const k = S(0.2, 0.35, u) * (1 - S(0.77, 0.92, u)); q.scale.y = max(0.001, k); q.position.y = 0.467 * (1 - k); q.visible = k > 0.01; t.draw((g) => drawA(g, 1.8), 1); } }; }, 1, 0.88, 1, 4);
