// Set d6: symbols for memory management and the block layer. Starts from c3 (and the earlier b4 cage).
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, show, pop, zed, tick, cross } from '../lib/signs.js';
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const key = (u, K) => { if (u <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (u <= K[i][0]) return L(K[i - 1][1], K[i][1], S(K[i - 1][0], K[i][0], u)); return K[K.length - 1][1]; };
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const hop = (u, a, b) => sin(PI * min(1, max(0, (u - a) / (b - a))));
const frac = (v) => v - floor(v);
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const stage = (turn = 0.55, shift = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; R.position.set(shift * cos(turn), 0, -shift * sin(turn)); return { G, R }; };
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.012; };
const free = (o) => { o.userData.detached = true; return o; };
const tread = (d, stride, phase, duty = 0.6) => { const c = d / stride + phase, f = c - floor(c); if (f < duty) return { x: stride * (duty / 2 - f), y: 0 }; const k = (f - duty) / (1 - duty); return { x: stride * duty * (-0.5 + S(0, 1, k)) - stride * (1 - duty) * k * (1 - k) * (1 - 2 * k), y: sin(PI * k) ** 2 }; };
// symbols live in the unturned root, facing the viewer; this turns a stage place into a root place
const put = (g, R, x, y, z) => { R.updateMatrix(); g.position.set(x, y, z).applyMatrix4(R.matrix); };
const lit = (u, a, b) => pop(0, b - a, frac(u - a), 0.035); // shows from a to b, which may run past the loop's end
const eye = (p, x, y, z, r, dx = 1, dz = 0.6) => { const e = grp(p, x, y, z), n = Math.hypot(dx, dz); ball(e, '#ffffff', r, 0, 0, 0); const q = ball(e, INK, r * 0.55, dx / n * r * 0.62, 0, dz / n * r * 0.62); return { e, q, shut: (k) => { e.scale.y = max(0.12, 1 - 0.88 * k); } }; };


function sweeper() {
  const { G, R } = stage(0.3);
  const W = grp(R), b = grp(W); W.scale.setScalar(1.2);
  ball(b, '#7fa8d8', 0.55, 0, 0.42, 0, 1, 1.05, 1); add(b, new THREE.CylinderGeometry(0.57, 0.57, 0.14, 24), '#4c6690', 0, 0.4, 0);
  const lampMat = ball(b, '#3a4a6a', 0.14, 0, 1.06, 0); lampMat.material = lampMat.material.clone(); rod(b, '#4c6690', [0, 0.94, 0], [0, 1.02, 0], 0.08);
  const eyes = [-1, 1].map((s) => eye(b, s * 0.19, 0.64, 0.5, 0.11, 0, 1));
  const lids = [-1, 1].map((s) => bx(b, INK, 0.17, 0.028, 0.02, s * 0.19, 0.63, 0.615));
  const skirt = grp(W, 0, 0.36, 0); const bristles = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * TAU, o = grp(skirt, cos(a) * 0.5, 0, sin(a) * 0.5); o.rotation.y = -a; const q = grp(o); rod(q, i % 2 ? '#e8b84a' : '#c98f2a', [0, 0, 0], [0.19, -0.33, 0], 0.065, 0.045); return { q, a }; });
  const crumbs = [[-1.1, 0.25], [-0.88, -0.2], [-0.76, 0.55], [0.8, 0.45], [0.95, -0.15], [1.14, 0.2], [-1.24, -0.1], [1.26, -0.05]].map(([x, z], i) => ({ x, z, i, o: free(bx(R, ['#ff6a8a', '#8ee04a', '#fff0b0'][i % 3], 0.17, 0.17, 0.17, 0, 0, 0)) }));
  const path = (u) => key(u, [[0, 0], [0.34, 0], [0.44, -0.48], [0.62, 0.5], [0.72, -0.2], [0.8, 0], [1, 0]]);
  // each crumb is taken at the moment the skirt's edge reaches it
  for (const c of crumbs) { let t = 0.36; while (Math.hypot(path(t) - c.x, c.z) > 0.9) { t += 0.002; if (t > 0.76) throw new Error('the sweeper never reaches crumb ' + c.i); } c.when = t; }
  const Z = [0.87, 0.96, 1.05].map(() => zed(face(G, 0, 0, 0), '#dce9ff', 0.5));
  const AMBER = new THREE.Color('#ffb21e'), DIM = new THREE.Color('#3a4a6a');
  return { G, tick(u) {
    const wake = env(u, 0.24, 0.31, 0.82, 0.9), amber = env(u, 0.22, 0.27, 0.82, 0.9);
    const x = path(u);
    const sweeping = env(u, 0.33, 0.37, 0.76, 0.8), wag = sin(TAU * u * 24) * sweeping;
    W.position.set(x, 0, 0);
    b.position.y = -0.1 * (1 - wake) + 0.018 * sin(TAU * u * 4) * (1 - wake) + 0.05 * Math.abs(wag);
    b.scale.set(1 + 0.04 * (1 - wake), 1 - 0.04 * (1 - wake) + 0.1 * bump(u, 0.27, 0.34), 1);
    b.rotation.z = 0.13 * wag; b.rotation.y = 0.2 * wag;
    skirt.position.y = 0.36 - 0.02 * (1 - wake); skirt.rotation.y = 0.35 * wag;
    for (const br of bristles) br.q.rotation.z = 0.18 * (1 - wake) - 0.02 + 0.22 * sweeping * sin(TAU * u * 24 + br.a * 2);
    lampMat.material.color.copy(DIM).lerp(AMBER, amber); lampMat.scale.setScalar(1 + 0.45 * amber + 0.25 * bump(u, 0.24, 0.3));
    const shut = 1 - wake;
    eyes.forEach((e) => size(e.e, S(0.05, 0.4, wake))); eyes.forEach((e) => e.shut(max(shut, bump(u, 0.56, 0.59))));
    lids.forEach((l) => size(l, 1 - S(0.1, 0.4, wake)));
    // asleep: Zs drift up off the lamp, to the right; the last has gone before the crumbs have piled up
    Z.forEach((z, i) => { const k = frac(u - [0.87, 0.96, 1.05][i]) / 0.17, g = z.parent; put(g, R, x, 0, 0); g.position.x += 0.3 + 0.62 * k; g.position.y += 1.38 + 0.36 * k; g.position.z += 0.3; show(z, k < 1 ? S(0, 0.2, k) * (1 - S(0.8, 1, k)) * (0.65 + 0.55 * k) : 0); });
    for (const c of crumbs) {
      const start = 0.012 + c.i * 0.018, fall = min(1, max(0, (u - start) / 0.065)), land = start + 0.065;
      const take = S(c.when, c.when + 0.07, u);
      // dropped from above, gathering speed, one small bounce; later dragged along the floor, gone only once under the dome
      c.o.position.set(L(c.x, x, take), L(1.52, 0.086, fall * fall) + 0.13 * hop(u, land, land + 0.03), L(c.z, 0, take));
      c.o.rotation.set(0, c.i + 2 * take, 2.5 * (1 - fall) * (c.i % 2 ? 1 : -1));
      size(c.o, S(start, start + 0.008, u) * (1 - S(0.75, 1, take)));
    }
  } };
}

function ducks() {
  const { G, R } = stage(0.55); // head on to the pair, so that they read as mirror images
  const make = (side) => {
    const g = free(grp(R)), b = grp(g), T = '#2fd0c0', T2 = '#1b9a98';
    g.position.x = side * 0.84; g.rotation.y = side < 0 ? -0.22 : PI + 0.22;
    ball(b, T, 0.34, 0, 0, 0, 1.25, 0.95, 1); ball(b, T, 0.14, -0.4, 0.1, 0, 1.3, 0.8, 0.8); for (const s of [-1, 1]) ball(b, T2, 0.2, -0.05, 0.02, s * 0.28, 1.3, 0.75, 0.45);
    const h = grp(b, 0.28, 0.36, 0); ball(h, T, 0.23, 0, 0, 0); rod(b, T, [0.2, 0.08, 0], [0.28, 0.3, 0], 0.14, 0.13); ball(h, '#ffb21e', 0.12, 0.24, -0.05, 0, 1.4, 0.55, 1.1);
    const eyes = [-1, 1].map((s) => eye(h, 0.11, 0.06, s * 0.18, 0.08, 0.7, s));
    const feet = [-1, 1].map((k) => ({ k, leg: link(g, '#ffb21e', 0.045), foot: ball(g, '#ffb21e', 0.11, 0, 0, 0, 1.35, 0.4, 1) }));
    return { g, b, h, eyes, feet, side };
  };
  const A = make(-1), B = make(1);
  // one red bobble hat, and the copy of it
  const hat = () => { const o = free(grp(R)); add(o, new THREE.SphereGeometry(0.2, 18, 9, 0, TAU, 0, PI / 2), '#ff3b52', 0, 0, 0); add(o, new THREE.CylinderGeometry(0.225, 0.225, 0.065, 20), '#fff6dc', 0, 0.01, 0); ball(o, '#fff6dc', 0.085, 0, 0.23, 0); return o; };
  const one = hat(), two = hat(), V = new THREE.Vector3();
  const crown = (d) => { R.updateMatrixWorld(true); d.h.localToWorld(V.set(-0.02, 0.19, 0)); R.worldToLocal(V); return [V.x, V.y, V.z]; };
  return { G, tick(u) {
    const joy = env(u, 0.6, 0.63, 0.8, 0.83), jump = hop(u, 0.62, 0.7) + hop(u, 0.71, 0.79), toss = bump(u, 0.82, 0.9);
    for (const d of [A, B]) {
      const me = d === A, land = me ? bump(u, 0.21, 0.28) : bump(u, 0.53, 0.6);
      // both tread in step the whole time, the same picture mirrored
      const st = u * 10;
      d.b.position.y = 0.52 + 0.03 * Math.abs(sin(PI * st * 2)) * (1 - joy) + 0.2 * jump - 0.06 * land;
      d.b.scale.y = 1 - 0.1 * land; d.b.rotation.x = 0.1 * sin(TAU * st) * (1 - joy);
      // the one without the hat looks at it, puzzled, until it has its own
      const want = me ? 0 : env(u, 0.24, 0.3, 0.46, 0.53);
      d.h.rotation.set(0.28 * want, 0, -0.16 * want + 0.3 * toss + 0.22 * (me ? env(u, 0.14, 0.18, 0.2, 0.24) : 0));
      for (const f of d.feet) { const lift = max(0, sin(TAU * st + (f.k > 0 ? 0 : PI))) * (1 - joy), y = 0.045 + 0.09 * lift + 0.2 * jump; place(f.leg, [0, d.b.position.y - 0.22, f.k * 0.14], [0, y, f.k * 0.17]); f.foot.position.set(0.05, y, f.k * 0.17); }
      const shut = max(joy, bump(u, 0.06, 0.09), bump(u, 0.96, 0.99));
      d.eyes.forEach((e) => { e.e.scale.setScalar(1 + 0.4 * want); e.e.scale.y *= max(0.12, 1 - 0.88 * shut); });
    }
    const a = crown(A), b = crown(B);
    // the hat drops on the first duck
    const fall = S(0.11, 0.22, u), off = S(0.83, 0.95, u);
    const fly = (o, at, side) => { o.position.set(at[0] + side * 0.35 * off, at[1] + 0.75 * sin(off * PI * 0.62), at[2]); o.rotation.z = -side * 2.2 * off; };
    fly(one, a, -1); one.position.y += (1 - fall * fall) * 0.6; size(one, S(0.1, 0.13, u) * (1 - S(0.88, 0.95, u)));
    // a second one lifts off it and sails over to the other duck
    const k = S(0.38, 0.53, u);
    if (k < 1) { two.position.set(L(a[0], b[0], k), L(a[1], b[1], k) + 0.24 * S(0.33, 0.38, u) * (1 - k) + 0.62 * sin(PI * k), L(a[2], b[2], k) + 0.1 * sin(PI * k)); two.rotation.z = -TAU * S(0.4, 0.52, u); }
    else fly(two, b, 1);
    size(two, S(0.33, 0.37, u) * (1 - S(0.88, 0.95, u)));
  } };
}

function reel() {
  const { G, R } = stage(0.3);
  const B = grp(R, -0.5, 0, 0), body = grp(B), drum = grp(body);
  for (const z of [-0.16, 0.16]) add(drum, new THREE.CylinderGeometry(0.47, 0.47, 0.09, 24), '#ff8a5a', 0, 0, z).rotation.x = PI / 2;
  add(drum, new THREE.CylinderGeometry(0.3, 0.3, 0.3, 18), '#f3e3b5', 0, 0, 0).rotation.x = PI / 2;
  for (let i = 0; i < 4; i++) bx(drum, '#7a2e22', 0.86, 0.07, 0.02, 0, 0, 0.215).rotation.z = i * PI / 4;
  ball(drum, '#ffd84a', 0.11, 0, 0, 0.22); rod(drum, '#ffd84a', [0.24, 0.24, 0.22], [0.24, 0.24, 0.36], 0.06);
  const eyes = [-1, 1].map((s) => eye(body, 0.05 + s * 0.17, 0.52, 0.14, 0.15, 0.7, 0.8));
  const legs = [-1, 1].map((k) => ({ k, leg: link(B, '#b9c0cd', 0.07), foot: ball(B, '#b9c0cd', 0.13, 0, 0, 0, 1.4, 0.55, 1.2) }));
  const arm = link(B, '#9fd8e8', 0.07, 0.035), tipB = ball(B, '#9fd8e8', 0.07, 0, 0, 0), line = free(link(R, '#ffffff', 0.02));
  const hook = free(grp(R)); add(hook, new THREE.TorusGeometry(0.1, 0.032, 6, 16, PI * 1.5), '#ffd84a', 0, -0.1, 0).rotation.z = PI; ball(hook, '#ff3355', 0.08, 0, 0.04, 0);
  // how long it will wait: a dial that fills while the line is out, goes red when the time is up, and a cross when it gives up
  const dial = face(G, 0, 0, 0), clock = grp(dial); dial.userData.detached = true;
  const disc = (p, c, r, z, a0 = 0, len = TAU) => add(p, new THREE.CircleGeometry(r, len < TAU ? 3 : 24, a0, len), c, 0, 0, z);
  disc(clock, '#20305e', 0.34, 0); disc(clock, '#f4f8ff', 0.28, 0.02); bx(clock, '#f4f8ff', 0.1, 0.1, 0.04, 0, 0.38, 0);
  const slices = (c) => Array.from({ length: 16 }, (_, i) => disc(clock, c, 0.25, 0.04, PI / 2 - (i + 1) * TAU / 16, TAU / 16 + 0.01));
  const amber = slices('#ffa31e'), red = slices('#ff3b45');
  const no = cross(dial, '#ff3b45', 0.72);
  return { G, tick(u) {
    const T = [0.02, 0.27, 0.52];
    const cast = T.findIndex((t) => u >= t + 0.06 && u < t + 0.25), since = cast < 0 ? 0 : u - T[cast], n = floor(16 * S(0.07, 0.19, since) + 0.01), up = since >= 0.19;
    amber.forEach((o, i) => { o.visible = !up && i < n; }); red.forEach((o) => { o.visible = up; });
    put(dial, R, -1.02, 1.66, 0); show(clock, cast < 0 ? 0 : pop(T[cast] + 0.06, T[cast] + 0.25, u, 0.025) * (1 + 0.22 * bump(since, 0.185, 0.23))); clock.rotation.z = up ? 0.16 * sin(u * TAU * 60) : 0;
    show(no, pop(0.78, 0.97, u, 0.035));
    let out = 0, back = 0, fwd = 0, tap = 0;
    for (const t of T) { out += env(u, t + 0.05, t + 0.1, t + 0.19, t + 0.24); back += bump(u, t, t + 0.07); fwd += bump(u, t + 0.05, t + 0.12); tap += env(u, t + 0.11, t + 0.13, t + 0.17, t + 0.19); }
    const sit = env(u, 0.76, 0.83, 0.93, 1.0);
    const by = 0.82 - 0.3 * sit + 0.04 * hop(u, 0.95, 1) + 0.012 * sin(u * TAU * 8);
    body.position.set(0, by, 0); body.rotation.z = 0.2 * back - 0.16 * fwd + 0.2 * sit;
    drum.rotation.z = -out * 7;
    for (const l of legs) {
      const tapping = l.k > 0 ? tap * Math.abs(sin(TAU * u * 36)) : 0;
      const foot = [L(l.k * 0.34, 0.62, sit), 0.07 + 0.13 * tapping, L(l.k * 0.18, l.k * 0.34, sit)];
      place(l.leg, [l.k * 0.2 * (1 - sit), by - 0.34, l.k * 0.1], foot); l.foot.position.set(...foot); l.foot.rotation.z = 0.4 * tapping + 0.6 * sit;
    }
    const a = key(u, [[0, 0.6], [0.05, 1.9], [0.11, 0.5], [0.22, 0.75], [0.25, 0.6], [0.3, 1.9], [0.36, 0.5], [0.47, 0.75], [0.5, 0.6], [0.55, 1.9], [0.61, 0.5], [0.72, 0.75], [0.83, 0.05], [0.93, 0.05], [1, 0.6]]) - body.rotation.z * 0.3;
    const root = [0.3, by + 0.22, 0], tip = [root[0] + 1.15 * cos(a), root[1] + 1.15 * sin(a), 0];
    place(arm, root, tip); tipB.position.set(...tip);
    const dangle = 0.3 + 0.1 * sit;
    const hx = L(tip[0] + 0.05 * sin(TAU * u * 10), 1.62, min(1, out)) - 0.5 * back;
    const hy = L(tip[1] - dangle, 0.24, min(1, out)) + 0.4 * fwd * (1 - out);
    hook.position.set(B.position.x + hx, max(0.24, hy), 0); place(line, [B.position.x + tip[0], tip[1], 0], [hook.position.x, hook.position.y + 0.06, 0]);
    eyes.forEach((e) => { e.q.position.set(0.075, -0.05 * min(1, out) - 0.04 * sit, 0.075); e.shut(max(bump(u, 0.22, 0.25), bump(u, 0.47, 0.5), 0.6 * sit)); });
  } };
}

function chest() {
  const { G, R } = stage(0.4);
  const B = grp(R), STEEL = '#8fd6ea', w = 0.5, y0 = 0.5, y1 = 1.3, dz = 0.3;
  const C = grp(B);
  for (const x of [-w, w]) for (const z of [-dz, dz]) { rod(C, STEEL, [x, y0, z], [x, y1, z], 0.05); ball(C, STEEL, 0.07, x, y1, z); }
  for (const z of [-dz, dz]) rod(C, STEEL, [-w, y1, z], [w, y1, z], 0.05); for (const x of [-w, w]) { rod(C, STEEL, [x, y1, -dz], [x, y1, dz], 0.05); for (const z of [-dz, dz]) ball(C, STEEL, 0.07, x, y0, z); } // open underneath: nothing for the crate to pass through
  const eyes = [-1, 1].map((s) => eye(C, s * 0.17, y1 + 0.09, dz, 0.14, 0.2, 1));
  const legs = [-1, 1].flatMap((i) => [-1, 1].map((j) => ({ i, j, leg: link(R, STEEL, 0.055), foot: ball(R, STEEL, 0.095, 0, 0, 0, 1.3, 0.6, 1.2) })));
  const crate = free(grp(R)); bx(crate, '#ffd05a', 0.4, 0.4, 0.4, 0, 0, 0); bx(crate, '#a5701e', 0.42, 0.08, 0.42, 0, 0, 0);
  const done = tick(face(G, 0, 0, 0), '#6fdc6a', 0.78); // "all saved", said too soon
  return { G, tick(u) {
    // there while it stands proud; it drops with the crate; it is back once the crate is really inside
    const fell = S(0.235, 0.31, u) * (u < 0.5 ? 1 : 0), g = done.parent;
    put(g, R, 0, 0, 0); g.position.x += 1.03 + 0.05 * fell; g.position.y += 1.58 - 1.05 * fell * fell; done.rotation.z = -1.4 * fell;
    show(done, u < 0.5 ? 1 - S(0.27, 0.32, u) : pop(0.73, 1.2, u, 0.04));
    // proud (.0-.2), the crate slips out (.23), looks down (.3-.46), squats over it (.5-.66), stands again (.7-.84), proud
    const squat = env(u, 0.48, 0.6, 0.68, 0.82);
    const proud = max(1 - S(0.19, 0.23, u), S(0.82, 0.9, u)), look = env(u, 0.28, 0.34, 0.5, 0.58);
    const rise = -0.38 * squat + 0.08 * proud + 0.012 * sin(u * TAU * 8) * (1 - squat) + 0.12 * bump(u, 0.22, 0.3);
    B.position.y = rise; B.scale.set(1 + 0.05 * proud, 1 + 0.04 * proud, 1);
    C.rotation.z = -0.06 * look * sin(TAU * u * 9) * 0.6;
    C.rotation.x = 0.22 * look; C.position.z = -0.2 * look;
    for (const l of legs) { const hip = [l.i * w * 0.9, y0 + rise, l.j * dz * 0.85 - 0.02 * look], foot = [l.i * (w + 0.1 + 0.18 * squat), 0.06, l.j * (dz + 0.08 + 0.1 * squat)]; place(l.leg, hip, foot); l.foot.position.set(...foot); }
    const inside = y0 + rise + 0.23;
    let y;
    if (u < 0.23) y = inside;
    else if (u < 0.62) { const fall = S(0.23, 0.3, u); y = L(inside, 0.2, fall * fall) + 0.14 * bump(u, 0.3, 0.36) + 0.04 * bump(u, 0.36, 0.39); }
    else y = L(0.2, inside, S(0.64, 0.7, u));
    crate.position.set(0, y, 0); crate.rotation.z = 0.12 * bump(u, 0.3, 0.37);
    eyes.forEach((e) => { e.q.position.set(0.02, -0.085 * look, 0.085 - 0.02 * look); e.shut(max(0.75 * env(u, 0.02, 0.06, 0.16, 0.2), 0.75 * env(u, 0.86, 0.9, 0.98, 1), bump(u, 0.4, 0.44))); e.e.scale.x = 1 + 0.2 * bump(u, 0.24, 0.34); });
  } };
}

function parity() {
  const { G, R } = stage(0.5);
  const Q = grp(R, 0, 0.98, 0), s = 0.5, d = 0.36, dy = 0.42;
  const PIPS = { 1: [[0, 0]], 2: [[-1, 1], [1, -1]], 3: [[-1, 1], [0, 0], [1, -1]], 6: [[-1, 1.1], [1, 1.1], [-1, 0], [1, 0], [-1, -1.1], [1, -1.1]] };
  const cube = (n, body, dot) => { const o = free(grp(Q)); bx(o, body, s, s, s, 0, 0, 0); const pips = PIPS[n].map(([x, y]) => ball(o, dot, n === 6 ? 0.064 : 0.082, x * 0.145, y * 0.145, s / 2 + 0.005, 1, 1, 0.5)); return { o, pips }; };
  const C = [cube(2, '#f4f8ff', '#20305e'), cube(3, '#f4f8ff', '#20305e'), cube(1, '#f4f8ff', '#20305e'), cube(6, '#8ff0ff', '#c2187a')];
  const AT = [[-d, dy], [d, dy], [-d, -dy], [d, -dy]];
  const drops = Array.from({ length: 10 }, (_, i) => ({ o: free(ball(R, '#cfefff', 0.07, 0, 0, 0)), a: i / 10 * TAU }));
  // what the other three know, sent over to build the lost one again
  const bits = [0, 2, 3].flatMap((i) => [0, 1, 2].map((j) => ({ i, j, o: free(ball(Q, '#ffd23e', 0.085, 0, 0, 0)) })));
  return { G, tick(u) {
    const hit = 0.34;
    const lean = env(u, 0.4, 0.5, 0.72, 0.82), turn = env(u, 0.36, 0.46, 0.72, 0.82);
    Q.position.set(0.24 * sin(TAU * u), 0.98 + 0.08 * sin(u * TAU * 3), 0); Q.rotation.z = 0.06 * sin(u * TAU * 2) + 0.14 * bump(u, hit, 0.46);
    Q.rotation.y = 0.12 * sin(TAU * u * 2);
    const gone = S(hit - 0.005, hit + 0.02, u) * (1 - S(0.52, 0.68, u));
    const swell = S(0.2, hit, u) * (1 - S(hit, hit + 0.02, u));
    C.forEach((c, i) => {
      const [x, y] = AT[i], ph = TAU * (u * 5 + i * 0.27), near = i === 1 ? 0 : 0.14 * lean;
      c.o.position.set(x * (1 - near) - 0.07 * (i !== 1) * bump(u, hit, 0.46) + 0.02 * cos(ph), y * (1 - near) + 0.045 * sin(ph), 0);
      c.o.rotation.set(i !== 1 && y < 0 ? -0.3 * turn : 0, i !== 1 && x < 0 ? 0.45 * turn : 0, 0.07 * sin(ph) + (i !== 1 ? -0.22 * lean * (i === 3 ? -0.6 : 1) : 0));
      c.o.scale.setScalar(1 + 0.12 * bump(u, 0.62 + 0.02 * i, 0.74 + 0.02 * i));
    });
    size(C[1].o, (1 - gone) * (1 + 0.34 * swell + 0.18 * bump(u, 0.66, 0.76)));
    C[1].o.rotation.z += 0.09 * sin(TAU * u * 40) * swell;
    C[1].pips.forEach((p, k) => size(p, u < 0.5 ? 1 : S(0.66 + k * 0.035, 0.7 + k * 0.035, u)));
    for (const b of bits) {
      const k = min(1, max(0, (u - 0.46 - 0.045 * b.j - 0.006 * b.i) / 0.11)), from = C[b.i].o.position, side = b.i === 2 ? -1 : 1, arc = sin(PI * k);
      b.o.position.set(L(from.x, d, k) + (b.i === 0 ? 0 : 0.14 * side * arc), L(from.y, dy, k) + (b.i === 0 ? 0.3 : b.i === 2 ? 0.14 : 0.1) * arc, 0.34 + 0.12 * arc);
      size(b.o, k <= 0 || k >= 1 ? 0 : min(1, 8 * k, 8 * (1 - k)));
    }
    const t = S(hit, hit + 0.13, u), show = S(hit, hit + 0.015, u) * (1 - S(hit + 0.06, hit + 0.13, u));
    for (const b of drops) { size(b.o, show); b.o.position.set(Q.position.x + d + cos(b.a) * (0.2 + 0.55 * t), Q.position.y + dy + sin(b.a) * (0.2 + 0.55 * t) - 0.25 * t * t, 0.15); }
  } };
}

function wire() {
  const { G, R } = stage(0.3, 0.12);
  const B = grp(R), C = grp(B), h = 0.56, ROD = '#cfe6ff';
  for (const a of [-h, h]) for (const b of [-h, h]) { rod(C, ROD, [a, b, -h], [a, b, h], 0.05); rod(C, ROD, [-h, a, b], [h, a, b], 0.05); rod(C, ROD, [a, -h, b], [a, h, b], 0.05); }
  for (const x of [-h, h]) for (const y of [-h, h]) for (const z of [-h, h]) ball(C, ROD, 0.07, x, y, z);
  bx(C, '#8fb0d8', 2 * h, 0.07, 2 * h, 0, -h, 0); // a floor to hold what it gets
  const eyes = [-1, 1].map((s) => eye(C, s * 0.2, h + 0.08, h + 0.02, 0.15, 0.2, 1));
  const legs = [[-h, h, 0], [h, h, 0.5], [-h, -h, 0.5], [h, -h, 0]].map(([x, z, ph]) => ({ x, z, ph, leg: link(R, ROD, 0.045), foot: ball(R, ROD, 0.09, 0, 0, 0, 1.4, 0.6, 1.2) }));
  // the thought, and the one box: in the thought, then in the cage, then back in the thought
  const think = face(G, 0, 0, 0), cloud = grp(think); think.userData.detached = true;
  const puff = (r, x, y, z = 0) => { const o = add(cloud, new THREE.CylinderGeometry(r, r, 0.06, 24), '#ffffff', x, y, z); o.rotation.x = Math.PI / 2; };
  puff(0.3, -0.25, -0.02, -0.002); puff(0.4, 0, 0.04); puff(0.3, 0.27, -0.02, 0.002); puff(0.27, -0.08, -0.15, 0.004); puff(0.25, 0.14, -0.16, -0.004);
  const beads = [[0.38, -0.44, 0.095], [0.45, -0.63, 0.055]].map(([x, y, r]) => ball(think, '#ffffff', r, x, y, 0));
  const box = free(grp(G)); bx(box, '#ffc61e', 0.46, 0.46, 0.46, 0, 0, 0); bx(box, '#a5701e', 0.475, 0.1, 0.475, 0, 0, 0);
  const V = new THREE.Vector3(), P = new THREE.Vector3();
  return { G, tick(u) {
    const x = key(u, [[0, -0.4], [0.06, -0.4], [0.3, 0.36], [0.8, 0.36], [1, -0.4]]);
    const walking = env(u, 0.05, 0.08, 0.28, 0.31) + env(u, 0.8, 0.83, 0.97, 1);
    const k = S(0.43, 0.57, u) * (1 - S(0.74, 0.86, u)); // 0: the box is a thought, 1: it is in the cage
    const land = bump(u, 0.55, 0.62);
    const y = 0.34 + h + 0.035 * Math.abs(sin(u * TAU * 12)) * walking - 0.1 * land + 0.06 * Math.abs(sin(u * TAU * 18)) * env(u, 0.6, 0.63, 0.72, 0.75);
    B.position.set(x, y, 0); C.scale.set(1 + 0.05 * land, 1 - 0.04 * land, 1 + 0.05 * land);
    for (const l of legs) {
      const t = walking > 0.001 ? tread(u < 0.5 ? x + 0.4 : 0.76 - x, 0.38, l.ph) : { x: 0, y: 0 };
      const foot = [x + l.x * 1.08 + t.x * walking * (u < 0.5 ? 1 : -1), 0.05 + 0.13 * t.y * walking, l.z];
      place(l.leg, [x + l.x, y - h, l.z], foot); l.foot.position.set(...foot);
    }
    // eyes on the thought, then on the box as it comes down, shut with pleasure while it has it
    const up = 1 - S(0.43, 0.47, u) + S(0.84, 0.9, u), held = env(u, 0.6, 0.64, 0.7, 0.74);
    eyes.forEach((e, i) => { e.q.position.set(-0.06 * up, 0.075 * up - 0.06 * (1 - up), 0.12); e.shut(max(held, bump(u, 0.18, 0.21))); });
    put(think, R, x - 0.86, 0, 0); think.position.y = 2.18;
    show(cloud, lit(u, 0.84, 1.47)); beads.forEach((o, i) => show(o, lit(u, i ? 0.81 : 0.825, 1.45 + 0.01 * i)));
    think.updateMatrixWorld(true); think.localToWorld(V.set(0, 0, 0.34)); // where the box sits in the thought
    put(box, R, x, y - h + 0.27, 0); P.copy(box.position);
    const over = S(0, 0.55, k), down = k * k;
    box.position.set(L(V.x, P.x, over), L(V.y, P.y, down) + 0.3 * sin(PI * k) * (1 - k), L(V.z, P.z, over));
    box.rotation.y = 0.3 + 0.35 * sin(u * TAU * 7) * (1 - k); box.scale.setScalar(L(0.8, 1, S(0, 0.5, k)));
  } };
}

sketch('night-sweeper-kernel-mm--sign', sweeper, 1.15, 0.72, 0, 8);
sketch('mm-wire-kernel-mm--sign', wire, 1.6, 1.2, 0, 7);
sketch('mirror-ducks-kernel-block--sign', ducks, 1.24, 0.84, 0, 7);
sketch('blk-retry-kernel-block--sign', reel, 1.3, 0.98, 0, 9);
sketch('blk-flush-kernel-block--sign', chest, 1.15, 0.8, 0, 8);
sketch('blk-parity-kernel-block--sign', parity, 1.15, 0.98, 0, 7);
