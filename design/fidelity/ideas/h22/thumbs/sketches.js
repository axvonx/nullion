// Quick other ways to tell the two ideas; the ones that won are in ../sketches.js
import { THREE, TAU, sin, cos, max, min, floor, S, grp, ball, bx, rod, INK, sketch } from '../../lib/kit.js';
import { face, reload, tick, pop, show, burst } from '../../lib/signs.js';
import { droneBody, parcel, satBody, fan, BOX, REST } from '../sketches.js';
delete (await import('../../lib/kit.js')).MODELS['drone-internet']; delete (await import('../../lib/kit.js')).MODELS['satellite-internet'];
// the far drone: the farther from the mast, the lower and slower it flies
sketch('drone-far', () => { const G = new THREE.Group(), R = droneBody(G), p = parcel(R.B); p.position.y = -0.56; rod(G, '#8b93ab', [-1.2, 0, 0], [-1.2, 1.7, 0], 0.06); ball(G, '#5fe0ff', 0.12, -1.2, 1.75, 0); return { G, tick(u) { const k = 0.5 - 0.5 * cos(u * TAU); R.D.position.set(-0.55 + 1.5 * k, 1.7 - 0.85 * k + 0.05 * sin(u * TAU * 8) * k, 0); R.rotors.forEach((r) => { r.rotation.y = u * TAU * 12; }); } }; }, 1.45, 1.17, 0, 5);
// the cut cable: the drone carries the parcel over the gap
sketch('drone-gap', () => { const G = new THREE.Group(), R = droneBody(G), p = parcel(R.B); p.position.y = -0.56; for (const s of [-1, 1]) { rod(G, '#59c08a', [s * 1.5, 0.12, 0], [s * 0.55, 0.12, 0], 0.1); rod(G, '#ffd23e', [s * 0.55, 0.12, 0], [s * 0.4, 0.2, 0], 0.03); } return { G, tick(u) { R.D.position.set(0.9 * sin(u * TAU), 1.5 + 0.05 * sin(u * TAU * 5), 0); R.rotors.forEach((r) => { r.rotation.y = u * TAU * 12; }); } }; }, 1.45, 1.17, 0, 4);
// the crooner: sings down and sways; the ground sways along
sketch('sat-song', () => { const G = new THREE.Group(), T = satBody(G); T.eyes.forEach((e) => { e.l.visible = false; }); ball(G, '#3f8fe0', 0.46, 0, 0.3, 0); return { G, tick(u) { T.A.position.set(0.2 * sin(u * TAU), 2, 0); T.A.rotation.z = -0.2 * sin(u * TAU); T.mouth.scale.y = 0.5 + max(0, sin(u * TAU * 4)); T.wings.forEach(({ g, s }) => { g.rotation.z = s * 0.3 * sin(u * TAU * 2); }); } }; }, 1.4, 1.16, 1, 4);
// the lamp: one steady cone over the ground, turning from place to place
sketch('sat-lamp', () => { const G = new THREE.Group(), T = satBody(G); T.eyes.forEach((e) => { e.l.visible = false; }); bx(G, '#63c767', 2.4, 0.12, 0.6, 0, 0.1, 0); const c = grp(T.N, 0, -0.35, 0); rod(c, '#8fe9ff', [0, -1.0, 0], [0, 0, 0], 0.5, 0.1); return { G, tick(u) { T.A.position.set(0, 2, 0); T.N.rotation.z = 0.35 * sin(u * TAU); } }; }, 1.4, 1.16, 1, 4);
// the first full telling of the drone: it loses the parcel, makes another just like it and delivers that one (read as sending again, not as wireless)
const PI = Math.PI, L = (a, b, k) => a + (b - a) * k, env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u)), hump = (a, b, v) => sin(PI * min(1, max(0, (v - a) / (b - a)))), free = (o) => { o.userData.detached = true; return o; };
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.013, a + 0.013, u)), 0);
function drone() {
  const G = new THREE.Group(), R = droneBody(G), { D, B, F, eyes, mouth, rotors, claws } = R, one = parcel(G), two = parcel(G);
  const bitsG = free(grp(G, -0.3, 0.12, 0)), bits = burst(bitsG, 7, (g, i) => { const w = 0.08 + 0.09 * ((i * 5) % 7) / 6, o = bx(g, i % 3 ? '#d59a58' : '#fff1c8', w, w, w, 0.13 * sin(i * 2.4), 0.02 + 0.11 * ((i * 3) % 7) / 6, 0); o.rotation.z = i; }, 0.42, 0.1, 0.1, PI - 0.1);
  // the computer it is for
  const C = grp(G, 0.98, 0, 0.05); C.rotation.y = 0.3; bx(C, '#c9d3e6', 0.92, 0.07, 0.62, 0, 0.035, 0); bx(C, '#5b678a', 0.74, 0.02, 0.3, 0, 0.075, -0.05); bx(C, '#94a1bf', 0.24, 0.02, 0.14, 0, 0.075, 0.2);
  const lid = grp(C, 0, 0.08, -0.3); bx(lid, '#c9d3e6', 0.92, 0.64, 0.05, 0, 0.32, 0); bx(lid, '#20305c', 0.82, 0.54, 0.02, 0, 0.32, 0.028);
  const bars = fan(lid, '#5fe0ff', '#4a5a8c', 0.42); bars.position.set(0, 0.17, 0.045); const ok = tick(lid, '#6fe86a', 0.5, 0, 0.32); ok.position.z = 0.05; ok.children[0].scale.z = 0.4;
  const sign = face(B, 0, 0.62, 0), air = fan(sign, '#5fe0ff', null, 0.5), again = reload(sign, '#ffd23e', 0.4, 0, 0.21);
  return { G, tick(u) {
    // where it is: comes in, stops when it drops the first one, goes on to the computer, sets the second down, back
    const lost = 0.2, made = 0.44, down = 0.7, go = S(0.0, 0.2, u) * 0.75, x = L(L(-0.95, 0.94, go * 0.42 + S(0.5, 0.65, u) * 0.685), -0.95, S(0.86, 1, u)), low = env(u, 0.63, down, 0.715, 0.775), bob = 0.035 * sin(u * TAU * 6);
    const y = 1.52 + bob - low * (0.68 + bob) + 0.13 * hump(0.2, 0.3, u) - 0.1 * env(u, 0.31, 0.35, 0.38, 0.42);
    D.position.set(x, y, 0.05); const speed = hump(0, 0.2, u) * 0.6 + hump(0.5, 0.65, u) - hump(0.86, 1, u); B.rotation.z = -0.24 * speed; B.rotation.y = 0.12 * sin(u * TAU * 3);
    rotors.forEach((r, i) => { r.rotation.y = (i % 2 ? 1 : -1) * u * TAU * 23 + i; });
    const strain = env(u, 0.36, 0.42, 0.43, 0.46) + env(u, 0.93, 0.955, 0.96, 0.98), sq = 0.16 * strain - 0.12 * (hump(0.44, 0.5, u) + hump(0.965, 1, u)); B.scale.set(1 + sq * 0.8, 1 - sq, 1 + sq * 0.8);
    // claws: hold, let go, hold, let go
    const hold = 1 - S(lost - 0.015, lost + 0.01, u) + env(u, made, made + 0.03, down - 0.005, down + 0.015) + S(0.965, 0.995, u); claws.forEach((c, i) => { c.rotation.z = (i ? 1 : -1) * L(0.6, 0.0, min(1, hold)); });
    // parcels
    const hang = (p, k) => { const c = cos(B.rotation.z), s = sin(B.rotation.z), r = L(-0.2, REST, k); p.position.set(x - s * r, y + c * r * B.scale.y, 0.05); p.rotation.set(0, 0.25 + B.rotation.y, B.rotation.z); };
    const fall = min(1, max(0, (u - lost) / 0.085)), born = S(0.965, 1, u); one.visible = u < lost + 0.085 || u > 0.968;
    if (u > 0.9) { hang(one, born); one.scale.setScalar(max(0.05, born)); } else { hang(one, 1); one.scale.setScalar(1); if (u > lost) { one.position.set(L(x, -0.3, S(0, 1, fall)), L(1.52 + REST, 0.24, fall * fall), 0.05); one.rotation.z = -fall * 1.9; } }
    bits((u - lost - 0.083) / 0.15);
    const b2 = S(made, made + 0.035, u), eat = S(0.79, 0.825, u); two.visible = u > made + 0.003 && u < 0.822; hang(two, b2); two.scale.setScalar(max(0.05, b2)); if (u > down) { two.position.set(0.94, 0.08 + BOX / 2 * (1 - eat), 0.05); two.rotation.set(0, 0.25 + B.rotation.y * (1 - S(down, down + 0.03, u)), 0); two.scale.set(1 - 0.35 * eat, max(0.02, 1 - eat), 1 - 0.35 * eat); }
    // the computer swallows it
    const shut = env(u, 0.785, 0.825, 0.85, 0.875), chew = 0.12 * hump(0.825, 0.84, u); lid.rotation.x = L(-0.28, PI / 2 - 0.02, shut) - chew; C.scale.y = 1 - 0.0 * shut;
    const got = env(u, 0.85, 0.86, 0.96, 0.975); ok.visible = got > 0.5; bars.visible = !ok.visible; bars.userData.set(u < 0.05 || u > 0.9 ? 0 : u < 0.14 ? 1 : u < lost ? 2 : u < 0.54 ? 0 : u < 0.6 ? 1 : u < 0.66 ? 2 : 3);
    // the sign over its head: sending, nothing, again, sending
    const send = u < lost || (u > 0.5 && u < 0.72); show(air, send ? 0.5 : 0); air.userData.set(1 + floor((u * 7.5 * 2.4) % 3)); const r = pop(0.32, 0.495, u, 0.03); show(again, r); again.rotation.z = -u * TAU * 5;
    // face
    const fright = env(u, lost, lost + 0.02, 0.34, 0.38), glad = env(u, 0.85, 0.87, 0.93, 0.95), look = env(u, lost, lost + 0.03, 0.33, 0.37) + low, shutE = max(blink(u, 0.1, 0.56), strain * 0.75, glad * 0.8);
    F.rotation.z = -0.3 * min(1, look); eyes.forEach(({ e, q }) => { e.scale.set(1, (1 + 0.3 * fright) * (1 - 0.85 * shutE), 1 + 0.2 * fright); q.position.set(0.05, -0.04 * min(1, look), 0); }); mouth.scale.set(0.5, 0.6 + 1.1 * fright, 1 + 0.6 * glad - 0.2 * fright);
  } };
}
sketch('drone-again', drone, 1.53, 1.2, 0, 7.5);
