// A real rabbit in a clean-room suit. Head and ears are the fork rabbit's (ideas/e5): lilac-white fur, long ears pink inside, black eyes,
// pink nose. The suit is a real one's: white hooded coverall, blue mask, blue gloves and overshoes. The sneeze is the old bunny suit's gag.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, INK, PALE } from '../lib/kit.js';
import { burst, face } from '../lib/signs.js';
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const WHITE = '#f4f6ff', SEAM = '#8d96c8', FUR = '#e2dcec', FUR2 = '#f7f4fb', PINK = '#e79ab0', RED = '#ff5a6a', BLUE = '#3f86e8', MASK = '#86c8f4';
// ears: 'holes' = bare through two cuffed holes in the hood, 'sleeves' = each in a sleeve of the suit
export function makeRabbit(ears_ = 'holes') {
  return () => {
    const G = new THREE.Group(), R = grp(G), B = grp(R);
    const feet = [-1, 1].map((s) => { const f = grp(B, s * 0.23, 0.1, 0.1); ball(f, BLUE, 0.17, 0, 0, 0.1, 0.95, 0.6, 1.75); add(f, new THREE.TorusGeometry(0.125, 0.035, 8, 18), SEAM, 0, 0.085, -0.02).rotation.x = Math.PI / 2; return f; });
    const body = grp(B, 0, 0.14, 0);
    ball(body, WHITE, 0.37, 0, 0.34, -0.02, 1, 1.02, 0.9);
    for (const s of [-1, 1]) ball(body, WHITE, 0.22, s * 0.24, 0.2, -0.04, 0.9, 1, 1.2); // a rabbit's haunches inside the suit
    tube(body, SEAM, [[0, 0.62, 0.27], [0, 0.45, 0.33], [0, 0.25, 0.32], [0, 0.07, 0.22]], 0.018); // the zip
    ball(body, WHITE, 0.17, 0, 0.22, -0.38); // the tail, under the cloth
    const head = grp(body, 0, 0.93, 0.02);
    ball(head, WHITE, 0.4, 0, 0, -0.03, 1.02, 0.96, 0.95);
    const F = grp(head, 0, -0.02, 0.2);
    ball(F, FUR, 0.29, 0, 0, 0.02, 1.06, 0.98, 0.72);
    add(F, new THREE.TorusGeometry(0.3, 0.042, 8, 30), SEAM, 0, 0, 0.07).scale.set(1.06, 0.98, 1); // the hood's elastic round the face
    const muzzle = grp(F, 0, -0.09, 0.2); for (const s of [-1, 1]) ball(muzzle, FUR2, 0.1, s * 0.065, 0, 0.02, 1.05, 0.85, 0.9);
    const nose = grp(F, 0, -0.035, 0.315); const tip = ball(nose, PINK, 0.05, 0, 0, 0, 1.25, 0.9, 0.8); tip.material = tip.material.clone();
    const teeth = grp(muzzle, 0, -0.1, 0.06); for (const s of [-1, 1]) bx(teeth, '#ffffff', 0.05, 0.085, 0.03, s * 0.029, 0, 0);
    const eyes = [-1, 1].map((s) => { const e = grp(F, s * 0.155, 0.075, 0.2); ball(e, INK, 0.072, 0, 0, 0, 0.9, 1.1, 0.7); ball(e, '#ffffff', 0.025, 0.022, 0.028, 0.048); const lid = tube(F, INK, [[s * 0.09, 0.1, 0.27], [s * 0.155, 0.065, 0.285], [s * 0.22, 0.1, 0.24]], 0.018); return { e, lid }; });
    for (const s of [-1, 1]) for (const [y, dy] of [[-0.07, 0.035], [-0.12, -0.045]]) rod(F, SEAM, [s * 0.11, y, 0.27], [s * 0.45, y + dy, 0.24], 0.008);
    const mask = grp(F, 0, -0.155, 0.27); const cloth = grp(mask, 0, 0, 0); ball(cloth, MASK, 0.14, 0, 0, 0, 1.2, 0.6, 0.5); for (const y of [0.022, -0.022]) tube(cloth, '#4f9ad0', [[-0.12, y, 0.045], [0, y, 0.078], [0.12, y, 0.045]], 0.008); for (const s of [-1, 1]) rod(cloth, '#4f9ad0', [s * 0.15, 0, 0], [s * 0.27, 0.07, -0.09], 0.012);
    const ears = [-1, 1].map((s) => {
      const e = grp(head, s * 0.15, 0.31, -0.04);
      if (ears_ === 'sleeves') { ball(e, WHITE, 0.11, 0, 0.3, 0, 0.95, 3.1, 0.65); tube(e, SEAM, [[0, 0.1, 0.075], [0, 0.32, 0.082], [0, 0.52, 0.066]], 0.012); }
      else { ball(e, FUR, 0.11, 0, 0.31, 0, 0.95, 3.1, 0.55); ball(e, PINK, 0.065, 0, 0.33, 0.045, 0.9, 3.7, 0.45); }
      add(e, new THREE.TorusGeometry(0.095, 0.034, 8, 20), SEAM, 0, 0.07, 0).rotation.x = Math.PI / 2;
      return { e, s };
    });
    const arms = [-1, 1].map((s) => { const a = grp(body, s * 0.3, 0.55, 0.1); rod(a, WHITE, [0, 0, 0], [s * 0.02, -0.14, 0.22], 0.1, 0.08); const g = grp(a, s * 0.025, -0.16, 0.255); ball(g, BLUE, 0.1, 0, 0, 0, 1, 0.95, 1.05); ball(g, BLUE, 0.05, -s * 0.07, 0.05, 0.04); add(a, new THREE.TorusGeometry(0.083, 0.022, 8, 16), SEAM, s * 0.018, -0.12, 0.19).rotation.x = 0.55; return { a, s }; });
    // the fur the suit is there to keep in
    const out = face(G, 0, 0, 0), fluff = burst(out, 7, (g, i) => { const c = i % 2 ? FUR2 : '#cdbfe6'; const h = grp(g); h.rotation.z = i * 2.3; ball(h, c, 0.082, 0, 0, 0); ball(h, c, 0.064, 0.085, 0.035, 0); ball(h, c, 0.046, 0.135, 0.095, 0); ball(h, c, 0.05, -0.065, 0.045, 0); }, 1.0, 0.25, -0.75, 1.15);
    const P = new THREE.Vector3();
    return { G, tick(u) {
      const hopIn = u < 0.2 ? u / 0.2 : 1, hopOut = S(0.76, 0.97, u);
      const hops = (k) => (k > 0 && k < 1 ? Math.abs(sin(k * Math.PI * 2)) : 0), lift = u < 0.2 ? hops(hopIn) : hops(hopOut);
      const x = -0.34 + 0.34 * S(0, 1, hopIn) - 0.34 * hopOut;
      const turn = 0.45 - 1.35 * env(u, 0.74, 0.78, 0.95, 0.995);
      B.position.set(x, 0.14 * lift, 0); R.rotation.y = 0; B.rotation.y = turn;
      const wind = env(u, 0.28, 0.47, 0.49, 0.515), snap = env(u, 0.49, 0.52, 0.56, 0.64), oops = env(u, 0.57, 0.6, 0.71, 0.76);
      const crouch = bump(u, 0.19, 0.24) + bump(u, 0.97, 1) * 0.5;
      body.scale.set(1 + 0.07 * wind + 0.06 * crouch, 1 + 0.05 * wind - 0.09 * snap - 0.08 * crouch + 0.05 * lift, 1 + 0.06 * wind);
      body.rotation.x = -0.14 * wind + 0.15 * snap;
      head.rotation.x = -0.24 * wind + 0.14 * snap; head.rotation.y = 0.5 * oops * sin((u - 0.57) * TAU * 8);
      const twitch = env(u, 0.22, 0.26, 0.47, 0.5);
      nose.position.y = -0.035 + 0.022 * twitch * sin(u * TAU * 26); nose.scale.setScalar(1 + 0.55 * S(0.32, 0.48, u) * (1 - S(0.53, 0.58, u)));
      tip.material.color.set(PINK).lerp(new THREE.Color(RED), S(0.3, 0.46, u) * (1 - S(0.55, 0.66, u)));
      const shut = S(0.4, 0.46, u) * (1 - S(0.555, 0.575, u)) > 0.5 || (u > 0.1 && u < 0.115) || (u > 0.9 && u < 0.915);
      eyes.forEach((q) => { q.e.visible = !shut; q.lid.visible = shut; q.e.scale.setScalar(1 + 0.3 * oops); });
      // the mask blows off to one side, hangs from one ear strap, and is pulled back up
      const off = S(0.495, 0.525, u) * (1 - S(0.68, 0.73, u));
      mask.position.set(0.3 * off, -0.155 - 0.13 * off + 0.05 * bump(u, 0.52, 0.57), 0.27 - 0.03 * off); mask.rotation.z = -1.05 * off - 0.3 * off * sin((u - 0.52) * TAU * 9) * (1 - S(0.55, 0.68, u));
      teeth.visible = off > 0.3;
      // ears: up; laid back as the sneeze builds; whipped forward by it; one stays drooping while it looks round
      ears.forEach(({ e, s }) => {
        const flop = 0.45 * lift * sin(u * TAU * 5);
        e.rotation.x = -0.75 * wind + 0.8 * snap + flop * 0.5 - 0.06;
        e.rotation.z = -s * (0.17 + 0.1 * wind + 0.62 * snap + 0.03 * sin(u * TAU * 3 + s)) - (s > 0 ? 1.45 * oops : 0);
      });
      arms.forEach(({ a, s }) => { a.rotation.x = -0.35 * wind + 0.45 * snap - 0.3 * lift - (s > 0 ? 0.95 * env(u, 0.65, 0.69, 0.72, 0.76) : 0); a.rotation.z = s * (0.25 * snap + 0.12 * wind); });
      feet.forEach((f) => { f.rotation.x = 0.35 * lift; });
      G.updateMatrixWorld(true); F.getWorldPosition(P); out.position.set(P.x + 0.34, P.y - 0.2, P.z + 0.35); fluff(S(0.515, 0.76, u));
    } };
  };
}
