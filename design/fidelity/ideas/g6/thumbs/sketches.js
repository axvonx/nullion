// The other ways of telling each one, kept as stills only.
import { THREE, TAU, sin, grp, ball, INK, S, sketch } from '../../lib/kit.js';
import { tiles } from '../../lib/fx.js';
import { heisenbug, deadBeef, dodo } from '../sketches.js';
const hideBy = (G, f) => G.traverse((o) => { if (o.isMesh && f(o)) o.material = Object.assign(o.material.clone(), { visible: false }); });
sketch('t-bug-stared-at-by-an-eye', () => { const M = heisenbug(), g = M.G.children[1]; while (g.children.length) g.remove(g.children[0]); ball(g, '#ffffff', 0.5, 0, 0, 0); ball(g, '#3f9cf5', 0.27, -0.1, -0.1, 0.32); ball(g, INK, 0.15, -0.13, -0.13, 0.48); return M; }, 1.15, 0.62, 0, 7.5, 'all');
sketch('t-cow-word-left-behind-only', () => { const M = deadBeef(); hideBy(M.G, (o) => o.geometry.type === 'BoxGeometry' && Math.abs(o.geometry.parameters.width - 0.066 * 1.02) < 1e-4); return M; }, 1.42, 0.8, 0, 7, 'all');
sketch('t-dodo-in-wrong-pieces', () => { const M = dodo(); return { G: M.G, tick: M.tick, post: (c, u) => tiles(c, 0.3 + 0.6 * S(0.3, 0.6, u), Math.floor(u * 16), 12) }; }, 1.05, 0.86, 0, 8, 'all');
