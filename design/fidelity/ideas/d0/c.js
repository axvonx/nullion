// Set c0: simpler critters for internet, browser, application and bytecode. One body, one trait. Creatures face +x.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, m, INK, PALE, sketch } from '../lib/kit.js';
import { face, sun, moon, outline, star, pop } from '../lib/signs.js';

// ---- motion
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0);
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));
const frac = (v) => v - Math.floor(v);
const kf = (u, ...k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => max(v, hump(c - 0.018, c + 0.018, u)), 0);
// ---- parts
const free = (o) => { o.userData.detached = true; return o; };
const show = (o, k) => { o.visible = k > 0.03; o.scale.setScalar(max(0.001, k)); };
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh.material; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 10), c, x, y, z);
const torus = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 28), c, x, y, z);
const eye = (p, x, y, z, r) => { const g = grp(p, x, y, z), s = Math.sign(z) || 1; ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * 0.35, 0, s * r * 0.55); return g; };
const stage = (yaw = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
/** ground tufts that slide back by `dist`; the loop joins when the whole distance is a multiple of `span` */
function ground(p, col, n, span, z = 0.55) {
  const T = Array.from({ length: n }, (_, i) => { const g = free(grp(p)); ball(g, col, 0.07, 0, 0.02, 0, 1.8, 0.5, 1); return g; });
  return (dist) => T.forEach((g, i) => { const x = frac((i * span / n - dist) / span) * span - span / 2; g.position.set(x, 0, i % 2 ? z : -z); show(g, S(-span / 2, -span / 2 + 0.3, x) * (1 - S(span / 2 - 0.3, span / 2, x))); });
}

function windsock() {
  const { G, R } = stage(0.2); R.position.x = 0.2;
  const POLE = '#8a93a8', OR = '#ff7a2a', WH = '#fff3df';
  const legs = [link(R, POLE, 0.075), link(R, POLE, 0.075), link(R, POLE, 0.09)];
  const feet = [0, 1].map(() => ball(R, '#4a5270', 0.12, 0, 0, 0, 1.5, 0.65, 1));
  const hoop = grp(R); torus(hoop, '#ffd23a', 0.46, 0.065, 0, 0, 0).rotation.y = PI / 2;
  const N = 12, LEN = 0.155;
  const segs = Array.from({ length: N }, (_, i) => add(R, new THREE.CylinderGeometry(1, 1, 1, 18, 1, true), Math.floor(i / 2) % 2 ? WH : OR));
  const caps = Array.from({ length: N }, (_, i) => ball(R, Math.floor(i / 2) % 2 ? WH : OR, 1, 0, 0, 0));
  const lip = torus(R, '#c94e12', 1, 0.16, 0, 0, 0);
  // the weather sign for wind: lines blowing to the left, ending in curls
  const wisp = (p) => { const outer = free(grp(p)), g = grp(outer), C = '#d6f4ff';
    const line = (x1, y, curl, r) => { const pts = [[x1, y, 0], [-0.08, y, 0]]; if (curl) for (let i = 1; i <= 8; i++) { const a = i / 8 * 4.4; pts.push([-0.08 - curl * sin(a), y + curl * (1 - cos(a)) * Math.sign(r), 0]); } else pts.push([-0.3, y, 0]); tube(g, C, pts, 0.046); }; g.scale.setScalar(1.18);
    line(0.34, 0.13, 0.11, 1); line(0.24, -0.13, 0.09, -1); line(0.4, 0.0, 0, 1); return outer; };
  const gust = wisp(R), puff = wisp(R);
  const tufts = ground(R, '#dcefff', 6, 2.4, 0.45);
  return { G, tick(u) {
    const gulp = hump(0.2, 0.34, u), p = kf(u, [0.26, 0], [0.7, 1.08]), full = win(0.24, 0.32, 0.66, 0.72, u), out = hump(0.66, 0.8, u);
    const br = sin(u * TAU * 3), cycle = u * TAU * 4;
    const mx = 0.72, my = 1.27 + 0.035 * sin(cycle * 2) - 0.03 * full + 0.07 * out;
    hoop.position.set(mx, my, 0); hoop.rotation.z = 0.04 * br + 0.16 * gulp; hoop.scale.setScalar(1 + 0.2 * gulp);
    let x = mx, y = my; const C = [[x, y]];
    for (let i = 0; i < N; i++) {
      const s = (i + 1) / N, a = 0.09 * sin(u * TAU * 8 - i * 0.7) * s - 0.04 - 0.3 * full * max(0, 1 - Math.abs(s - p) * 2.5) + 0.25 * out * s;
      x -= LEN * cos(a); y += LEN * sin(a); C.push([x, y]);
    }
    const rad = (s) => L(0.44, 0.13, s) + 0.23 * max(0, 1 - ((s - p) / 0.24) ** 2) * S(0.22, 0.28, u) * (1 - S(0.66, 0.72, u)) + 0.04 * out * S(0.7, 1, s);
    segs.forEach((o, i) => {
      const a = C[i], b = C[i + 1], dx = a[0] - b[0], dy = a[1] - b[1], d = Math.hypot(dx, dy), r = rad((i + 0.5) / N);
      o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); o.quaternion.setFromUnitVectors(UP, VA.set(dx / d, dy / d, 0)); o.scale.set(r, d * 1.12, r);
      const c = caps[i]; c.position.set(b[0], b[1], 0); c.quaternion.copy(o.quaternion); const rb = min(r, rad((i + 1.5) / N)); c.scale.set(rb * 0.96, 0.07, rb * 0.96);
    });
    const e = C[N], e0 = C[N - 1]; lip.position.set(e[0], e[1], 0); lip.quaternion.setFromUnitVectors(VA.set(0, 0, 1), VB.set(e0[0] - e[0], e0[1] - e[1], 0).normalize()); lip.scale.setScalar(rad(1));
    const g = S(0.06, 0.27, u); gust.position.set(L(0.98, mx + 0.06, g * g), my + 0.08 * sin(g * PI), 0.12); show(gust, S(0.04, 0.09, u) * (1 - S(0.23, 0.28, u)) * 1.05);
    const q = S(0.68, 0.9, u); puff.position.set(e[0] - 0.3 - 0.08 * q, e[1] + 0.12 * q, 0.1); show(puff, S(0.68, 0.73, u) * (1 - S(0.84, 0.93, u)) * (0.85 + 0.25 * q));
    const hip = [0.5, 0.5 + 0.025 * sin(cycle * 2)];
    place(legs[2], [mx - 0.02, my - 0.44, 0], [hip[0], hip[1], 0]);
    feet.forEach((f, i) => { const ph = cycle + i * PI, fx = hip[0] + 0.2 * cos(ph), fy = 0.08 + 0.13 * max(0, -sin(ph)), z = i ? -0.25 : 0.25; f.position.set(fx, fy, z); place(legs[i], [hip[0], hip[1], 0], [fx, fy, z]); });
    tufts(u * 2.4);
  } };
}
function bunting(p, col) {
  const g = free(grp(p)), B = grp(g, 0, 0.27, 0);
  ball(B, col, 0.21, 0, 0, 0, 1.05, 1, 0.95); ball(B, '#ffffff', 0.14, 0.07, -0.07, 0.04, 1, 0.9, 1.1);
  const head = grp(B, 0.08, 0.17, 0); ball(head, col, 0.145, 0, 0, 0); cone(head, '#ffa02a', 0.055, 0.13, 0.18, -0.01, 0).rotation.z = -PI / 2;
  for (const s of [-1, 1]) { ball(head, INK, 0.034, 0.07, 0.035, s * 0.125); ball(head, '#ffffff', 0.012, 0.085, 0.05, s * 0.152); }
  const wings = [-1, 1].map((s) => { const w = grp(B, -0.02, 0.05, s * 0.17); ball(w, col, 0.13, -0.08, -0.03, s * 0.015, 1.5, 0.75, 0.35); return { w, s }; });
  cone(B, col, 0.07, 0.19, -0.24, 0.04, 0).rotation.z = PI / 2 - 0.25;
  const feet = [-1, 1].map((s) => rod(g, '#ffa02a', [0.02, 0.02, s * 0.07], [0.01, 0.14, s * 0.07], 0.022));
  return { g, B, head, wings, feet };
}
function buntings() {
  const { G, R } = stage(-0.16);
  const COL = ['#eef8ff', '#8fd0ff', '#3f86e0', '#2a2f8c'], START = [2, 0, 3, 1];
  const birds = COL.map((c) => bunting(R, c)), SP = 0.77, X = (i) => (i - 1.5) * SP;
  const snow = free(grp(R)); bx(snow, '#dce8f8', 2.75, 0.1, 0.5, 0, -0.06, 0);
  // drawn once they are in order: pale end to dark end, in their own colours
  const AC = ['#eef8ff', '#8fd0ff', '#3f86e0', '#4f55d0'], AX = -1.25, AW = 0.55;
  const arrowBits = AC.map((c, i) => { const g = free(grp(R, AX + AW * i, -0.3, 0.34)); bx(g, c, AW, 0.1, 0.08, AW / 2, 0, 0); return g; });
  const tip = free(grp(R, 0, -0.3, 0.34)); outline(tip, AC[3], [[0, 0.2], [0.34, 0], [0, -0.2]], 1);
  const SWAPS = [[0.32, [0, 1]], [0.45, [2, 3]], [0.58, [1, 2]]], DUR = 0.11;
  return { G, tick(u) {
    birds.forEach((b, id) => {
      let slot = START.indexOf(id), x = X(slot), y = 0, z = 0, fly = 0, face = 1;
      let order = START.slice();
      for (const [t, [i, j]] of SWAPS) {
        const k = S(t, t + DUR, u), who = order[i] === id ? i : order[j] === id ? j : -1;
        if (who >= 0) { const to = who === i ? j : i; x += (X(to) - X(who)) * k; y += 0.58 * sin(PI * k) * (who === i ? 1 : 0.55); z += (who === i ? -0.3 : 0.3) * sin(PI * k); }
        [order[i], order[j]] = [order[j], order[i]];
      }
      const n = START.indexOf(id);
      // off together up to the right; the next jumble drops in from the upper left
      const off = S(0.82 + 0.025 * id, 0.92 + 0.025 * id, u), land = S(0.058 * n, 0.09 + 0.058 * n, u);
      let px = x, py = y;
      if (u > 0.8) { px = x + 0.3 * off * off; py = 0.95 * off; fly = S(0.81 + 0.025 * id, 0.84 + 0.025 * id, u); }
      else if (u < 0.28) { px = x - 0.2 * (1 - land) ** 2; py = 0.95 * (1 - land) ** 1.5; fly = 1 - S(0.07 + 0.058 * n, 0.1 + 0.058 * n, u); }
      b.g.position.set(px, py, z); show(b.g, 1.04 * (u > 0.8 ? 1 - S(0.89 + 0.025 * id, 0.92 + 0.025 * id, u) : S(0.058 * n, 0.058 * n + 0.035, u)));
      const flap = sin(u * TAU * 22 + id);
      b.wings.forEach(({ w, s }) => { w.rotation.x = -s * (fly * (0.9 + 0.8 * flap) + 1.3 * min(1, y * 3) * (0.6 + 0.4 * flap)); });
      b.head.rotation.z = -0.5 * hump(0.66 + 0.005 * id, 0.73 + 0.005 * id, u) + 0.05 * sin(u * TAU * 3 + id * 2); b.head.rotation.y = 0.5 * sin(u * TAU * 4 + id * 2.1) * (1 - fly);
      b.B.position.y = 0.27 + 0.012 * sin(u * TAU * 6 + id) - 0.04 * hump(0.68, 0.76, u);
    });
    const d = S(0.68, 0.77, u) * 4, away = 1 - S(0.87, 0.92, u);
    const gone = (1 - away) * 4; // it leaves as it came, the pale end first
    arrowBits.forEach((g, i) => { const a = min(1, max(0, gone - i)), k = min(1, max(0, d - i)) - a; g.visible = k > 0.03; g.position.x = AX + AW * (i + a); g.scale.x = max(0.001, k); });
    tip.position.x = AX + AW * d; show(tip, S(0.68, 0.7, u) * away * (1 + 0.3 * hump(0.77, 0.83, u)));
  } };
}
function lateFrame() {
  const { G, R } = stage(0.3), GOLD = '#ffc53d', GOLD2 = '#c98a1a';
  const F = grp(R), Fr = grp(F);
  bx(Fr, GOLD, 1.24, 0.17, 0.2, 0, 0.49, 0); bx(Fr, GOLD, 1.24, 0.17, 0.2, 0, -0.49, 0); bx(Fr, GOLD, 0.17, 1.14, 0.21, -0.54, 0, 0); bx(Fr, GOLD, 0.17, 1.14, 0.21, 0.54, 0, 0);
  for (const x of [-0.55, 0.55]) for (const y of [-0.5, 0.5]) ball(Fr, GOLD2, 0.13, x, y, 0.05);
  const pic = free(grp(Fr)); bx(pic, '#8fd4ff', 0.94, 0.84, 0.04, 0, 0, 0); ball(pic, '#fff06a', 0.14, 0.23, 0.2, 0.03, 1, 1, 0.3);
  const sh = new THREE.Shape([[-0.47, -0.42], [-0.15, 0.1], [0.06, -0.16], [0.2, -0.02], [0.47, -0.42]].map((q) => new THREE.Vector2(...q))); add(pic, new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }), '#3f9a58', 0, 0, 0.02);
  const legs = [-1, 1].map((k) => ({ k, l: link(R, GOLD2, 0.08), f: ball(R, '#8a5c18', 0.14, 0, 0, 0, 1.5, 0.7, 1.2) }));
  const spinner = free(grp(Fr)); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ball(spinner, i < 3 ? '#ffffff' : i < 5 ? '#b9c6ee' : '#6c7aa8', 0.092 - i * 0.007, 0.26 * cos(a), 0.26 * sin(a), 0.02); }
  const dust = [-1, 1].map(() => { const g = free(grp(R)); for (const [x, y, r] of [[0, 0, 0.14], [0.17, -0.03, 0.09], [-0.15, -0.04, 0.09]]) ball(g, '#fff0da', r, x, y, 0); return g; });
  const tufts = ground(R, '#c9bfae', 6, 2.4, 0.45);
  // ground covered: trotting, then a smooth stop, standing, then off again
  const speed = (u) => 1 - win(0.32, 0.4, 0.88, 0.96, u), D = [0]; for (let i = 1; i <= 600; i++) D.push(D[i - 1] + speed((i - 0.5) / 600));
  return { G, tick(u) {
    const i = min(599, Math.floor(u * 600)), dist = L(D[i], D[i + 1], u * 600 - i) / D[600];
    const trot = speed(u), cyc = dist * TAU * 6;
    const pop = S(0.5, 0.55, u), gone = S(0.8, 0.87, u), sit = S(0.53, 0.61, u) * (1 - S(0.8, 0.9, u));
    const startle = hump(0.505, 0.58, u), look = hump(0.4, 0.5, u), bump = hump(0.6, 0.67, u);
    const y = 0.97 + 0.07 * Math.abs(sin(cyc)) * trot - 0.34 * sit + 0.2 * startle + 0.07 * bump;
    F.position.set(-0.06 * sit, y, 0); F.rotation.z = -0.07 * trot + 0.05 * sin(cyc) * trot + 0.1 * look * sin(u * TAU * 9) + 0.25 * sit;
    const sq = 1 - 0.12 * hump(0.59, 0.65, u); Fr.scale.set(2 - sq, sq, 1); Fr.position.y = -0.55 * (1 - sq);
    spinner.rotation.z = -u * TAU * 7; // one turn a second
    show(spinner, (1 - S(0.48, 0.5, u)) + S(0.86, 0.89, u));
    const s = pop * (1 - gone); pic.visible = s > 0.02; pic.scale.setScalar(max(0.001, s * (1 + 0.22 * hump(0.52, 0.62, u))));
    legs.forEach(({ k, l, f }) => {
      const ph = cyc + (k > 0 ? PI : 0), c = cos(F.rotation.z), sn = sin(F.rotation.z), hx = k * 0.3, hy = -0.53;
      const hip = [F.position.x + c * hx - sn * hy, y + sn * hx + c * hy];
      let fx = hx + 0.2 * cos(ph) * trot, fy = 0.1 + 0.16 * max(0, -sin(ph)) * trot;
      fx = L(fx, k * 0.3 + 0.55, sit); fy = L(fy, 0.13, sit); const z = k * 0.14 + 0.3 * sit * (k > 0 ? 0.6 : 1.1);
      f.position.set(fx, fy, z); f.rotation.z = 1.1 * sit; place(l, [hip[0], hip[1], 0], [fx, fy, z]);
    });
    dust.forEach((d, i) => { const k = S(0.58, 0.74, u); d.position.set((i ? 1 : -1) * (0.6 + 0.3 * k), 0.14 + 0.1 * k, 0.35); show(d, hump(0.57, 0.75, u)); });
    tufts(dist * 2.4);
  } };
}
function pigeon() {
  const { G, R } = stage(0.05);
  const P = grp(R), B = grp(P, 0, 0.72, 0), skin = [];
  const paint = (mesh, a, b) => { const mat = own(mesh); skin.push([mat, new THREE.Color(a), new THREE.Color(b)]); return mesh; };
  const light = '#f4f6fb', dark = '#4a4f66';
  paint(ball(B, light, 0.45, -0.05, 0, 0, 1.3, 0.95, 0.95), light, dark);
  const tail = grp(B, -0.55, 0.05, 0); paint(cone(tail, light, 0.2, 0.55, -0.15, 0, 0), '#dde2ee', '#373b50').rotation.z = PI / 2 - 0.2;
  const wings = [-1, 1].map((s) => { const w = grp(B, 0.02, 0.1, s * 0.38); paint(ball(w, light, 0.3, -0.18, -0.08, s * 0.03, 1.4, 0.7, 0.28), '#cdd4e4', '#5d637e'); return { w, s }; });
  const neck = grp(B, 0.38, 0.14, 0); paint(rod(neck, light, [0, 0, 0], [0.13, 0.34, 0], 0.21, 0.16), light, dark);
  const hd = grp(neck, 0.16, 0.42, 0); paint(ball(hd, light, 0.23, 0, 0, 0), light, dark); cone(hd, '#ff9a2a', 0.085, 0.24, 0.29, -0.03, 0).rotation.z = -PI / 2;
  const eyes = [-1, 1].map((s) => eye(hd, 0.09, 0.05, s * 0.19, 0.082));
  const legs = [-1, 1].map((s) => ({ s, leg: link(P, '#ff7a6a', 0.05), o: ball(P, '#ff7a6a', 0.09, 0, 0, 0, 1.8, 0.5, 1.1) }));
  const sky = face(R, -0.22, 1.82, 0), day = sun(sky, '#ffd23e', 0.66), night = moon(sky, '#dfe8ff', 0.66);
  return { G, tick(u) {
    const r1 = hump(0.26, 0.44, u), r2 = hump(0.74, 0.92, u), ruffle = r1 + r2;
    const k = S(0.33, 0.37, u) * (1 - S(0.81, 0.85, u));
    skin.forEach(([mat, a, b]) => mat.color.copy(a).lerp(b, k));
    // the sun sinks away to one side as the moon rises from the other, and back again
    const set = S(0.29, 0.37, u), rise = S(0.33, 0.43, u), set2 = S(0.77, 0.85, u), rise2 = S(0.81, 0.91, u);
    const sunUp = u < 0.57; show(day, sunUp ? 1 - S(0.32, 0.37, u) : S(0.81, 0.86, u));
    if (!sunUp) day.position.set(-0.5 * (1 - rise2), -0.22 * (1 - rise2) ** 2, 0); else day.position.set(0.5 * set, -0.22 * set * set, 0);
    night.position.set(u < 0.57 ? -0.5 * (1 - rise) : 0.5 * set2, u < 0.57 ? -0.22 * (1 - rise) ** 2 : -0.22 * set2 * set2, 0); show(night, S(0.33, 0.38, u) * (1 - S(0.8, 0.85, u)));
    day.rotation.z = -u * TAU;
    const shake = sin(u * TAU * 40) * ruffle;
    B.scale.set(1 + 0.14 * ruffle, 1 + 0.2 * ruffle, 1 + 0.14 * ruffle); B.rotation.z = 0.07 * shake; B.position.y = 0.72 + 0.06 * ruffle;
    const strut = win(0.02, 0.05, 0.1, 0.13, u) + win(0.46, 0.49, 0.54, 0.57, u), cyc = u * TAU * 16;
    const peck = hump(0.12, 0.2, u) + hump(0.19, 0.26, u) + hump(0.58, 0.66, u) + hump(0.65, 0.72, u);
    neck.rotation.z = -1.75 * peck + 0.18 * sin(cyc) * strut + 0.2 * ruffle; hd.rotation.z = 0.5 * peck + 0.12 * sin(u * TAU * 3); neck.position.x = 0.38 + 0.06 * sin(cyc) * strut;
    wings.forEach(({ w, s }) => { w.rotation.x = -s * (0.75 * ruffle + 0.25 * ruffle * sin(u * TAU * 34)); });
    tail.rotation.z = 0.25 * peck + 0.3 * shake;
    eyes.forEach((e) => { e.scale.y = max(0.12, min(blink(u, 0.08, 0.53, 0.97), 1 - 0.85 * ruffle)); });
    legs.forEach(({ s, leg, o }, i) => { const lift = 0.1 * max(0, sin(cyc / 1 + i * PI)) * strut; o.position.set(0.05 + s * 0.02, 0.045 + lift, s * 0.19); place(leg, o.position.toArray(), [-0.03, B.position.y - 0.27, s * 0.17]); });
  } };
}
function fox() {
  const { G, R } = stage(-0.05), OR = '#f27a24', CREAM = '#fff0da', DK = '#3a2430';
  const F = grp(R, 0.55, 0, 0), B = grp(F, 0, 0.66, 0);
  ball(B, OR, 0.3, 0, 0, 0, 1.65, 0.95, 0.9); ball(B, CREAM, 0.2, 0.24, -0.1, 0, 1.1, 0.9, 1.05);
  const neck = grp(B, 0.4, 0.12, 0), hd = grp(neck, 0.14, 0.26, 0); rod(neck, OR, [-0.02, -0.02, 0], [0.12, 0.24, 0], 0.17, 0.15);
  ball(hd, OR, 0.29, 0, 0, 0); ball(hd, CREAM, 0.17, 0.17, -0.11, 0, 1.3, 0.75, 1.15); rod(hd, CREAM, [0.2, -0.09, 0], [0.47, -0.09, 0], 0.115, 0.07); ball(hd, INK, 0.072, 0.47, -0.085, 0);
  hd.scale.setScalar(1.12);
  // ears pushed up through the brim, either side of the crown
  const ears = [-1, 1].map((s) => { const e = grp(hd, -0.14, 0.33, s * 0.31); e.rotation.x = s * 0.3; cone(e, OR, 0.12, 0.34, 0, 0.1, 0); cone(e, DK, 0.065, 0.2, 0.055, 0.08, 0); return e; });
  const HAT = '#7a5cd0', hat = grp(hd, -0.02, 0.25, 0); hat.rotation.z = 0.06;
  add(hat, new THREE.CylinderGeometry(0.46, 0.46, 0.055, 28), HAT, 0.02, 0, 0); add(hat, new THREE.CylinderGeometry(0.19, 0.25, 0.3, 24), HAT, 0, 0.17, 0); add(hat, new THREE.CylinderGeometry(0.245, 0.258, 0.085, 24), '#efe9d6', 0, 0.075, 0);
  // two round dark glasses, joined over the nose
  const RIM = '#241a3c', glints = [];
  const eyes = [-1, 1].map((s) => { const e = grp(hd, 0.29, 0.045, s * 0.21); e.rotation.y = Math.atan2(-s * 0.62, 0.78) + PI / 2;
    add(e, new THREE.CylinderGeometry(0.125, 0.125, 0.04, 24), '#3b3566').rotation.x = PI / 2; torus(e, RIM, 0.14, 0.036, 0, 0, 0.02);
    const gl = grp(e, -0.04, 0.045, 0.045); ball(gl, '#ffffff', 0.036, 0, 0, 0); glints.push(gl); return e; });
  tube(hd, RIM, [[0.37, 0.08, -0.12], [0.45, 0.12, 0], [0.37, 0.08, 0.12]], 0.03);
  const tail = grp(B, -0.45, 0.06, 0); ball(tail, OR, 0.2, -0.36, 0, 0, 2, 0.9, 0.9); ball(tail, CREAM, 0.14, -0.78, 0, 0, 1.5, 0.95, 0.95);
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.34, 0.32]) legs.push({ x, s, ph: (x > 0) === (s > 0) ? 0 : 0.5, leg: link(F, OR, 0.095, 0.125), o: ball(F, DK, 0.115, 0, 0, 0, 1.3, 0.85, 1.05) });
  // a pale path, leant a little toward us so that the marks on it can be seen
  const path = free(grp(R, 0, -0.05, 0.14)); path.rotation.x = 0.22; bx(path, '#c4cde0', 2.95, 0.07, 0.8, 0.05, 0, 0);
  const MARKS = [-0.98, -0.58, -0.18], SPAWN = 0.24, D = 1.34;
  const prints = MARKS.map((x, i) => { const g = free(grp(path, x, 0.045, i % 2 ? 0.27 : 0.17)); ball(g, DK, 0.105, -0.04, 0, 0, 1, 0.22, 1.3); for (const [px, pz] of [[0.1, -0.14], [0.15, 0], [0.1, 0.14]]) ball(g, DK, 0.05, px, 0, pz, 1.1, 0.45, 1.2); return g; });
  return { G, tick(u) {
    // walks (from u 0.66 round to 0.3), stops, looks back, and brushes the marks out from the oldest forward
    const v = frac(u - 0.66), dist = D * S(0, 0.64, v);
    const walk = win(0, 0.07, 0.57, 0.64, v), cyc = dist / D * 2;
    const glance = win(0.3, 0.37, 0.62, 0.68, u), glad = win(0.57, 0.6, 0.64, 0.67, u);
    const down = win(0.34, 0.41, 0.58, 0.65, u), tipX = L(-0.9, -0.06, S(0.42, 0.56, u));
    B.position.y = 0.66 + 0.022 * sin(cyc * TAU * 2) * walk + 0.008 * sin(u * TAU * 5); B.rotation.z = 0.04 * sin(cyc * TAU) * walk;
    neck.rotation.y = -0.8 * glance; hd.rotation.y = -0.25 * glance; hd.rotation.z = -0.06 + 0.06 * sin(cyc * TAU * 2) * walk + 0.12 * glad;
    legs.forEach((l) => { const p = frac(cyc + l.ph), up = p > 0.65 ? sin(PI * (p - 0.65) / 0.35) : 0, fx = l.x + (p < 0.65 ? 0.13 - 0.26 * p / 0.65 : -0.13 + 0.26 * S(0.65, 1, p)); l.o.position.set(l.x + (fx - l.x) * walk, 0.085 + 0.12 * up * walk, l.s * 0.21); place(l.leg, l.o.position.toArray(), [l.x, B.position.y - 0.08, l.s * 0.18]); });
    const pivot = F.position.x - 0.45, dx = pivot - tipX, dy = 0.73, len = Math.hypot(dx, dy);
    tail.rotation.z = L(-0.45 + 0.08 * sin(cyc * TAU * 2 - 1) * walk + 0.05 * sin(u * TAU * 4), Math.atan2(dy, dx), down);
    tail.rotation.y = 0.14 * sin(u * TAU * 3) * (1 - down) + 0.3 * down; tail.position.z = 0.13 * down; tail.scale.set(L(1, len / 0.98, down), 1, 1);
    glints.forEach((g) => show(g, 1 + 1.3 * hump(0.27, 0.34, u) + 1.3 * hump(0.93, 0.99, u))); ears.forEach((e, i) => { e.rotation.z = 0.12 * sin(u * TAU * 4 + i * 2); });
    prints.forEach((g, i) => {
      const x = MARKS[i] + (D - dist), born = S(SPAWN, SPAWN - 0.1, x), swept = u > 0.3 && u < 0.66 ? S(MARKS[i] - 0.1, MARKS[i] + 0.06, tipX) * S(0.4, 0.43, u) : 0;
      g.position.x = x; show(g, born * (1 - swept));
    });
  } };
}
function finch() {
  const { G, R } = stage(0.45), GR = '#4fc25a', DG = '#2a8a44', YE = '#f4e27a';
  const post = free(grp(R)); rod(post, '#8a5a3a', [0, 0, 0], [0, 0.42, 0], 0.08); rod(post, '#a86f48', [-0.34, 0.44, 0], [0.34, 0.44, 0], 0.075);
  const F = free(grp(R)), turn = grp(F), B = grp(turn); turn.rotation.y = PI + 0.75; // faces left, so that the loop runs clockwise
  ball(B, GR, 0.33, 0, 0, 0, 1.05, 1, 0.95); ball(B, YE, 0.24, 0.11, -0.08, 0, 0.95, 0.95, 1.05);
  const hd = grp(B, 0.14, 0.28, 0); ball(hd, GR, 0.22, 0, 0, 0); cone(hd, '#ff9a2a', 0.085, 0.19, 0.26, -0.02, 0).rotation.z = -PI / 2;
  const eyes = [-1, 1].map((s) => eye(hd, 0.1, 0.05, s * 0.18, 0.08));
  const wings = [-1, 1].map((s) => { const w = grp(B, -0.02, 0.07, s * 0.3); ball(w, DG, 0.22, -0.1, -0.05, s * 0.02, 1.4, 0.7, 0.3); return { w, s }; });
  const tail = grp(B, -0.3, 0.03, 0); cone(tail, DG, 0.11, 0.32, -0.13, 0.02, 0).rotation.z = PI / 2 - 0.3; tube(tail, DG, [[-0.2, 0.06, 0], [-0.4, 0.2, 0], [-0.38, 0.36, 0], [-0.26, 0.32, 0]], 0.028);
  const feet = [-1, 1].map((s) => ball(F, '#ff9a2a', 0.07, 0.04, -0.33, s * 0.12, 1.3, 0.8, 1));
  // the coat is dull until the reload
  const coat = [], seen = new Map();
  B.traverse((o) => { if (!o.isMesh) return; const hex = '#' + o.material.color.getHexString(), dull = { [GR]: '#83957c', [DG]: '#566a58', [YE]: '#c9c2a0' }[hex]; if (!dull) return; if (!seen.has(hex)) { const mat = o.material.clone(); seen.set(hex, mat); coat.push([mat, new THREE.Color(dull), new THREE.Color(hex)]); } o.material = seen.get(hex); });
  const gleams = [[-0.55, 1.35], [0.6, 1.0]].map(([x, y]) => star(face(R, x, y, 0.4), '#fff6a0', 0.34, 0, 0, 4, 0.13));
  const HOME = 0.85, RAD = 0.55, BLUE = '#7fd8ff', W2 = 0.085, A0 = -PI / 2, N = 40, FULL = 0.8;
  const path = (k) => [-RAD * sin(k * TAU), HOME + RAD * (1 - cos(k * TAU))];
  // the reload arrow, drawn a little further with every step
  const icon = free(grp(R));
  const flat = (pts) => { const q = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.1, bevelEnabled: false }); q.translate(0, 0, -0.05); return q; };
  const arcs = Array.from({ length: N }, (_, i) => { const s = FULL * (i + 1) / N, a1 = A0 - s * TAU, n = Math.ceil(s * 40) + 2, out = [], inn = [];
    for (let j = 0; j <= n; j++) { const a = A0 + (a1 - A0) * j / n; out.push([(RAD + W2) * cos(a), (RAD + W2) * sin(a)]); inn.unshift([(RAD - W2) * cos(a), (RAD - W2) * sin(a)]); }
    const g = grp(icon); add(g, flat([...out, ...inn]), BLUE);
    const nx = cos(a1), ny = sin(a1), tx = sin(a1), ty = -cos(a1), at = (k, j) => [nx * (RAD + k) + tx * j, ny * (RAD + k) + ty * j];
    add(g, flat([at(0.24, -0.02), at(0, 0.32), at(-0.24, -0.02)]), BLUE); g.visible = false; return g; });
  return { G, tick(u) {
    const crouch = hump(0.3, 0.38, u), k = kf(u, [0.36, 0], [0.62, 1]), k0 = S(0.36, 0.62, u), fly = win(0.36, 0.39, 0.6, 0.64, u);
    const [x, y] = path(k0), land = hump(0.61, 0.69, u);
    F.position.set(x, y + 0.08 - 0.09 * crouch - 0.1 * land, 0); F.rotation.z = TAU * k0; F.scale.setScalar(1.25);
    B.scale.set(1 + 0.1 * crouch + 0.1 * land, 1 - 0.14 * crouch - 0.14 * land + 0.012 * sin(u * TAU * 5), 1);
    const rumpled = 1 - S(0.4, 0.56, u) + S(0.9, 0.99, u);
    coat.forEach(([mat, a, b]) => mat.color.copy(b).lerp(a, rumpled));
    const proud = hump(0.66, 0.86, u);
    wings.forEach(({ w, s }) => { w.rotation.x = -s * (0.25 * rumpled + fly * (0.9 + 0.7 * sin(u * TAU * 26)) + 0.4 * proud); w.rotation.z = -0.2 * rumpled * (s > 0 ? 1 : -0.5); });
    hd.rotation.z = -0.18 * (1 - S(0.3, 0.36, u)) - 0.18 * S(0.9, 1, u) + 0.28 * proud; hd.rotation.y = 0.45 * win(0.1, 0.14, 0.18, 0.22, u) - 0.45 * win(0.2, 0.24, 0.27, 0.3, u);
    tail.rotation.z = 0.12 * sin(u * TAU * 3) + 0.3 * proud * sin(u * TAU * 20);
    eyes.forEach((e) => { e.scale.y = max(0.1, min(blink(u, 0.07, 0.94), 1 - 0.85 * win(0.68, 0.71, 0.8, 0.84, u), 1 - 0.45 * rumpled)); });
    // drawn behind the bird; then the finished arrow lifts off it, turns upright, and pops
    const lift = S(0.52, 0.66, u), sweep = L(max(0, k0 - 0.25), FULL, lift); // the arrow head stays well behind the bird, and the ring lifts off as the bird comes down
    const step = Math.round(min(1, sweep / FULL) * N) - 1, size = 1 - S(0.87, 0.93, u);
    arcs.forEach((g, i) => { g.visible = i === step && size > 0.03 && u > 0.36 && sweep > 0.2; }); // not as a stub: it would poke out from under the bird
    icon.position.set(0, L(HOME + RAD + 0.08, 2.05, lift), -0.25); icon.rotation.z = -3.39 * lift;
    icon.scale.setScalar(max(0.001, L(1, 0.82, lift) * size * (1 + 0.18 * hump(0.73, 0.8, u))));
    gleams.forEach((g, i) => show(g, hump(0.66 + 0.05 * i, 0.8 + 0.05 * i, u) * 1.1));
  } };
}

sketch('full-windsock-internet--sign', windsock, 1.38, 0.86, 0, 6);
sketch('shuffle-buntings-internet--sign', buntings, 1.3, 0.47, 0, 7);
sketch('late-frame-browser--sign', lateFrame, 1.18, 0.9, 0, 7);
sketch('dark-mode-pigeon-browser--sign', pigeon, 1.2, 0.99, 0, 7);
sketch('private-fox-browser--sign', fox, 1.3, 0.7, 0, 7);
sketch('refresh-finch-browser--sign', finch, 1.49, 1.32, 0, 6);
