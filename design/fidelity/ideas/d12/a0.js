// copied from ideas/a0 (the boot), then given its sign
// The first five ideas (coordinator). The worked example for the others.
import { THREE, W, H, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import * as Sg from '../lib/signs.js';
const lerp = (a, b, k) => a + (b - a) * k, pop = (a, b, u) => { const k = min(1, max(0, (u - a) / (b - a))); return k <= 0 ? 0 : 1 - Math.exp(-6 * k) * cos(k * 9) * (1 - k); }, bump = (a, b, u) => sin(Math.PI * S(a, b, u)), blink = (u, ...at) => { let k = 1; for (const t of at) k = min(k, max(0.08, Math.min(1, Math.abs(u - t) / 0.014))); return k; };
const bang = (p, x, y, z) => { const g = grp(p, x, y, z); rod(g, '#ffd23e', [0, 0.14, 0], [0, 0.5, 0], 0.045, 0.085); ball(g, '#ffd23e', 0.065, 0, 0, 0); g.userData.detached = true; return (k) => g.scale.setScalar(max(1e-3, k)); };
// marks on the floor that slide by; x wraps, and each mark grows in at one end and shrinks away at the other
const ground = (p, gap, n, z, c = '#4a5070') => { const D = Array.from({ length: n }, (_, i) => z.map((zz, j) => bx(p, c, 0.2, 0.02, 0.06, 0, 0, zz)).flat()), w = gap * n; return (went) => D.forEach((r, i) => r.forEach((o, j) => { const x = (((i + j * 0.5) * gap - went + w * 50) % w) - w / 2, k = S(0, 0.35, w / 2 - Math.abs(x)); o.position.x = x; o.scale.set(max(k, 1e-3), 1, max(k, 1e-3)); })); };

function boot() {
  const G = new THREE.Group(), B = grp(G), a = '#8c4a34', b = '#5e2e24', sole = '#2b2230', l = '#e8c868';
  const s = new THREE.Shape(); s.moveTo(-0.42, 0); s.lineTo(0.62, 0); s.quadraticCurveTo(0.78, 0.04, 0.74, 0.22); s.quadraticCurveTo(0.66, 0.42, 0.36, 0.44); s.quadraticCurveTo(0.14, 0.5, 0.1, 0.74); s.lineTo(0.14, 1.12); s.quadraticCurveTo(-0.12, 1.02, -0.42, 1.16); s.quadraticCurveTo(-0.34, 0.6, -0.42, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.09, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0.1, -0.15); add(B, g, a);
  bx(B, sole, 1.16, 0.1, 0.5, 0.13, 0.05, 0); bx(B, sole, 0.34, 0.12, 0.48, -0.28, -0.03, 0);
  const col = add(B, new THREE.TorusGeometry(0.24, 0.07, 8, 16), b, -0.14, 1.2, 0); col.rotation.x = Math.PI / 2; col.scale.set(1.25, 1, 1);
  const hole = add(B, new THREE.CylinderGeometry(0.25, 0.25, 0.05, 16), INK, -0.14, 1.215, 0); hole.scale.set(1.2, 1, 0.95);
  const E = grp(B, -0.02, 1.5, 0); const shade = add(G, new THREE.CylinderGeometry(0.62, 0.62, 0.02, 24), '#141724', 0.13, 0, 0); shade.userData.detached = true; const eyes = [-1, 1].map((k) => { const e = ball(E, '#fff3c0', 0.14, 0, 0, k * 0.132); const q = ball(e, INK, 0.07, 0.09, 0.01, k * 0.02); return e; });
  for (let i = 0; i < 4; i++) { const y = 0.6 + i * 0.15, x = 0.29 - i * 0.055 - (i ? 0.03 : -0.06); rod(B, l, [x, y, -0.17], [x + 0.01, y + 0.05, 0.17], 0.028); }
  const arms = [-1, 1].map((k) => ({ k, h: grp(B) }));
  const pose = (u, pull, y, lean, land, squint) => { // pull: how far the laces are hauled up; y: height off the floor
    B.position.y = 0.09 + y; B.rotation.z = lean; B.scale.set(1 + 0.1 * land - 0.05 * pull, 1 - 0.16 * land + 0.07 * pull, 1 + 0.08 * land); shade.scale.set(1.15 - 0.5 * y, 1, 0.6 - 0.28 * y);
    for (const e of eyes) { e.scale.y = (1 - 0.25 * squint) * blink(u, 0.06, 0.9); e.position.y = -0.03 * (1 - e.scale.y); }
    for (const A of arms) { A.h.clear(); const up = 1.06 + 0.74 * pull + 0.03 * sin(u * TAU * 2 + A.k), k = A.k; // in the boot's own space, so both ends stay on it: out of the top eyelet, round the side under the eyes, gripping the collar
      tube(A.h, l, [[0.12, 1.02, k * 0.16], k > 0 ? [0.02, 1.04 + 0.1 * pull, 0.47] : [0.4, 1.04 + 0.2 * pull, -0.42], [k > 0 ? -0.4 - 0.08 * pull : 0.3, up, k * (0.46 + 0.08 * pull)], [-0.36, 1.23, k * 0.19]], 0.035); ball(A.h, '#fff0b0', 0.065, -0.36, 1.23, k * 0.19); }
  };
  return { G, B, E, pose, tick(u) { // it takes hold, heaves twice, rises, hangs there trembling, slips and lands with a bump
    const h1 = bump(0.1, 0.24, u), pull = max(0.45 * h1, S(0.26, 0.44, u) * (1 - S(0.7, 0.76, u))), hold = S(0.4, 0.46, u) * (1 - S(0.68, 0.72, u)), y = 0.07 * h1 + 0.6 * S(0.3, 0.46, u) * (1 - (u > 0.7 ? min(1, ((u - 0.7) / 0.07) ** 2) : 0)) + hold * 0.03 * sin(u * TAU * 5) + 0.1 * bump(0.775, 0.84, u);
    pose(u, pull, y, 0.14 * pull + hold * (0.05 * sin(u * TAU * 4) + 0.012 * sin(u * TAU * 34)), bump(0.755, 0.8, u) + 0.4 * bump(0.835, 0.89, u) + 0.35 * bump(0.24, 0.3, u) + 0.08 * bump(0.9, 0.99, u), max(h1, pull));
  } };
}
function bootee() { // squat and wide: it strains and strains, manages one little hop, and flops back
  const b = boot(), G = new THREE.Group(), Q = grp(G); Q.add(b.G); Q.scale.set(1.12, 0.62, 1.3); b.G.traverse((o) => { const c = o.material?.color.getHexString(); if (c === '8c4a34') o.material = m('#4f7a5a'); else if (c === '5e2e24') o.material = m('#2f4d3a'); }); bx(b.B, '#2f4d3a', 0.42, 0.24, 0.5, 0.52, 0.18, 0); b.E.position.y = 1.56; b.E.scale.set(0.95, 1.45, 0.82);
  const pw = Sg.face(G, -0.55, 2.12, 0.4); const P = '#7ff0ff'; const ring = add(pw, new THREE.TorusGeometry(0.22, 0.06, 8, 28, TAU * 0.76), P, 0, 0, 0); ring.rotation.z = TAU / 4 + TAU * 0.12; rod(pw, P, [0, 0.03, 0], [0, 0.31, 0], 0.06);
  const dust = Sg.burst(G, 8, (g) => ball(g, '#cfc8b8', 0.11, 0, 0, 0), 1.25, 0.05, -0.12, Math.PI + 0.12); const dg = grp(G, 0.1, 0.08, -0.15); dg.userData.detached = true; G.children.slice(-9, -1).forEach((c) => dg.add(c)); dg.scale.set(1, 0.4, 1);
  return { G, tick(u) { Sg.show(pw, Sg.pop(0.53, 0.86, u, 0.05) * 1.15); dust(min(1, max(0, (u - 0.62) / 0.16))); const strain = S(0.08, 0.34, u) * (1 - S(0.5, 0.56, u)), tremble = S(0.2, 0.42, u) * (1 - S(0.44, 0.48, u)), k = min(1, max(0, (u - 0.46) / 0.16)), k2 = min(1, max(0, (u - 0.655) / 0.08));
    b.pose(u, strain, 4 * k * (1 - k) * 0.62 + 4 * k2 * (1 - k2) * 0.1, tremble * 0.05 * sin(u * TAU * 26) - 0.22 * sin(TAU * k) * (k < 1 ? 1 : 0), 0.7 * bump(0.38, 0.48, u) + bump(0.61, 0.67, u) + 0.4 * bump(0.73, 0.82, u) + 0.12 * bump(0.84, 1, u), strain); } };
}

export { bootee };
