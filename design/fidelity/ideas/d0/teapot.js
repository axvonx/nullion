// Set b0: internet, browser, application. Living objects, no animals.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, cross, pop } from '../lib/signs.js';

// ---- shared parts
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const frac = (v) => v - floor(v);
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a unit rod whose two ends are placed every picture */
const link = (p, c, r, r2 = r, seg = 8) => add(p, new THREE.CylinderGeometry(r2, r, 1, seg), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
/** key frames [[u, value...], ...], eased between neighbours; the first and last must match to loop */
function keys(u, K) { let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], k = S(a[0], b[0], u); return a.slice(1).map((v, j) => L(v, b[j + 1], k)); }
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh.material; };
const prism = (pts, depth, bevel = 0.02) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 });
/** the mouse pointer: its tip is at the group's origin */
function pointer(p, s = 1) {
  const g = grp(p); g.userData.detached = true;
  const inner = grp(g); inner.scale.setScalar(s);
  add(inner, prism([[0, 0], [0, -0.44], [0.11, -0.34], [0.18, -0.5], [0.27, -0.46], [0.2, -0.31], [0.34, -0.3]], 0.07), '#ffffff', 0, 0, -0.035);
  return g;
}
/** burst of short rays, grown by scale */
function burst(p, c, r0, r1, n = 8) { const g = grp(p); g.userData.detached = true; for (let i = 0; i < n; i++) { const a = i / n * TAU + 0.3; rod(g, c, [cos(a) * r0, sin(a) * r0, 0], [cos(a) * r1, sin(a) * r1, 0], 0.04, 0.012); } return g; }
const show = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const DIGITS = { 1: '010110010010111', 4: '101101111001001', 8: '111101111101111' };
const digit = (p, n, x, y, z, c, s) => { const d = DIGITS[n]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s * 1.04, s * 1.04, 0.03, x + (i % 3 - 1) * s, y + (2 - floor(i / 3)) * s, z); };

function teapot() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.4;
  const CH = '#f6f4ee', BLUE = '#3565d8', TEA = '#d98a1f';
  const P = grp(R), T = grp(P), Y = grp(T);
  ball(Y, CH, 0.56, 0, 0, 0, 1.04, 0.9, 1.04);
  const band = add(Y, new THREE.TorusGeometry(0.555, 0.065, 8, 40), BLUE, 0, -0.06, 0); band.rotation.x = Math.PI / 2; band.scale.set(1.025, 1.025, 1);
  const rim = add(Y, new THREE.TorusGeometry(0.29, 0.045, 8, 28), BLUE, 0, 0.45, 0); rim.rotation.x = Math.PI / 2;
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ball(Y, BLUE, 0.055, cos(a) * 0.53, 0.19, sin(a) * 0.53); }
  // spout: a tapering curve of beads; handle: a loop
  const curve = new THREE.CatmullRomCurve3([[0.42, -0.16, 0], [0.72, -0.04, 0], [0.82, 0.24, 0], [0.99, 0.36, 0]].map((q) => new THREE.Vector3(...q)));
  for (let i = 0; i < 14; i++) { const t = i / 13, p = curve.getPoint(t); ball(Y, i > 11 ? BLUE : CH, L(0.17, 0.075, t), p.x, p.y, 0); }
  tube(Y, BLUE, [[-0.46, 0.26, 0], [-0.83, 0.3, 0], [-0.93, 0, 0], [-0.77, -0.24, 0], [-0.46, -0.24, 0]], 0.07);
  const hinge = grp(Y, -0.27, 0.48, 0), lid = grp(hinge, 0.27, 0, 0);
  ball(lid, CH, 0.29, 0, 0, 0, 1, 0.55, 1); ball(lid, BLUE, 0.1, 0, 0.2, 0);
  const feet = [[0.3, 0.26], [-0.34, 0.22], [0.02, -0.34]].map(([x, z]) => ({ x, z, o: ball(Y, BLUE, 0.12, x, -0.53, z, 1.1, 0.95, 1.1) }));
  const cup = (body, liquid, mark) => { const g = grp(R); g.userData.detached = true; add(g, new THREE.CylinderGeometry(0.22, 0.17, 0.36, 20, 1, true), body, 0, 0.19, 0); add(g, new THREE.CylinderGeometry(0.17, 0.17, 0.03, 20), body, 0, 0.02, 0);
    const lip = add(g, new THREE.TorusGeometry(0.22, 0.025, 6, 24), body, 0, 0.37, 0); lip.rotation.x = Math.PI / 2; const h = add(g, new THREE.TorusGeometry(0.11, 0.035, 8, 16), body, 0.23, 0.2, 0);
    const liq = add(g, new THREE.CylinderGeometry(0.19, 0.19, 0.03, 20), liquid, 0, 0.3, 0);
    if (mark === 'bean') { ball(g, '#5a3018', 0.11, 0, 0.19, 0.2, 0.8, 1.15, 0.35); rod(g, '#f6e2c4', [0.02, 0.08, 0.245], [-0.02, 0.3, 0.245], 0.014); }
    else { ball(g, '#4bbf5a', 0.1, 0, 0.2, 0.2, 0.7, 1.2, 0.3); rod(g, '#e9ffe9', [-0.01, 0.1, 0.235], [0.01, 0.29, 0.235], 0.012); }
    return { g, liq, h }; };
  const coffee = cup('#e8c08a', '#f6f4ee', 'bean'), tea = cup('#9fd8ff', TEA, 'leaf');
  tea.h.position.x = -0.23;
  const stream = link(R, TEA, 0.045); stream.userData.detached = true;
  const sign = grp(R); sign.userData.detached = true; bx(sign, '#23283c', 0.86, 0.48, 0.07, 0, 0, 0); bx(sign, '#ffd23a', 0.94, 0.56, 0.04, 0, 0, -0.04); [4, 1, 8].forEach((n, i) => digit(sign, n, (i - 1) * 0.26, -0.14, 0.05, '#ffffff', 0.07));
  const no = cross(face(R, 1.33, 0.84, 0.45), '#ff4038', 0.66);
  const puffs = [0, 1, 2].map(() => { const o = ball(R, '#ffffff', 0.09, 0, 0, 0); o.userData.detached = true; return o; });
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    // turns its back on the coffee, pours to the left, turns round again
    const turn = S(0.27, 0.36, u) * (1 - S(0.85, 0.94, u));
    const lean = -0.24 * env(u, 0.12, 0.18, 0.23, 0.27) + 0.13 * bump(u, 0.23, 0.3);
    const tip = 0.34 * env(u, 0.55, 0.63, 0.76, 0.82) - 0.14 * bump(u, 0.5, 0.57);
    const hop = 0.24 * bump(u, 0.27, 0.36) + 0.22 * bump(u, 0.85, 0.94);
    const rattle = env(u, 0.36, 0.39, 0.46, 0.5);
    P.position.set(0, 0.65 + 0.015 * br + hop + 0.05 * rattle * Math.abs(sin(u * TAU * 24)), 0);
    T.rotation.z = lean + tip + 0.03 * sin(u * TAU * 3) * (1 - turn);
    Y.rotation.y = -Math.PI * turn; Y.scale.set(1 - 0.02 * br, 1 + 0.025 * br, 1 - 0.02 * br);
    hinge.rotation.z = rattle * (0.35 + 0.35 * sin(u * TAU * 24)) + 0.22 * bump(u, 0.09, 0.16) + 0.45 * env(u, 0.42, 0.45, 0.48, 0.53);
    feet.forEach((f, i) => { f.o.position.y = -0.53 + 0.1 * (i === 0 ? bump(u, 0.02, 0.07) + bump(u, 0.07, 0.11) : 0); });
    // the coffee cup slides up, asks, is refused, droops away
    const cin = S(0.04, 0.17, u), cout = S(0.6, 0.78, u);
    coffee.g.position.set(L(L(1.3, 1.14, cin), 1.26, cout), 0.2 * bump(u, 0.17, 0.22) + 0.14 * bump(u, 0.22, 0.26), 0.12);
    coffee.g.rotation.z = 0.1 * env(u, 0.16, 0.19, 0.25, 0.3) - 0.3 * env(u, 0.42, 0.5, 0.72, 0.8);
    coffee.liq.visible = false; show(coffee.g, env(u, 0.03, 0.1, 0.72, 0.8));
    // the tea cup arrives on the other side and is filled
    const tin = S(0.42, 0.55, u), tout = S(0.86, 0.99, u);
    tea.g.position.set(L(L(-1.34, -1.12, tin), -1.34, tout), 0.2 * bump(u, 0.8, 0.86), 0.04);
    show(tea.g, env(u, 0.41, 0.5, 0.92, 0.99));
    const full = S(0.62, 0.76, u); tea.liq.position.y = L(0.05, 0.33, full); tea.liq.scale.set(L(0.85, 1.1, full), 1, L(0.85, 1.1, full));
    // the tea stream from the spout's tip
    const a = T.rotation.z, tx = -0.99, ty = 0.36, sx = tx * cos(a) - ty * sin(a), sy = P.position.y + tx * sin(a) + ty * cos(a);
    const flow = env(u, 0.615, 0.65, 0.74, 0.78);
    place(stream, [sx, sy, 0], [-1.1, max(0.1, tea.liq.position.y), 0.02]); stream.scale.x = stream.scale.z = max(0.001, flow); stream.visible = flow > 0.05;
    // the sign pops out of the lid
    const up = S(0.4, 0.47, u), gone = S(0.56, 0.62, u);
    sign.position.set(0.14, L(1.05, 1.74, up) + 0.07 * bump(u, 0.46, 0.51) + 0.02 * br, 0.2); sign.rotation.z = 0.07 * sin(u * TAU * 7);
    show(sign, up * (1 - gone));
    puffs.forEach((o, i) => { const k = min(1, max(0, (u - 0.38 - i * 0.025) / 0.13)); o.position.set(0.1 + (i - 1) * 0.24 * k, 1.15 + 0.35 * k, 0); show(o, sin(Math.PI * k) * 1.2); });
    show(no, pop(0.29, 0.56, u));
  } };
}
sketch('teapot-418-browser--sign', teapot, 1.33, 0.92, 0, 8.5);
