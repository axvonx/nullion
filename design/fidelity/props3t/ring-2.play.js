// Ring -2 on the layers page (see application.play.js): where critters stand in the stopped-time chamber, and the padlock that wakes up as the lock that
// eats its key (owner, 2026-12-24: "Wakes up").
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const VID = 'ring-2/a3t', { THREE } = T3;
// the turtle's steps: its walk as drawn (when it goes and when it stands), its feet made to push it forwards and further
const env = (t, a, b, c, d) => st(a, b, t) * (1 - st(c, d, t)), going = (t) => 1 - env(t, 1.5, 1.7, 3.4, 3.6) - env(t, 4.45, 4.7, 8.9, 9.1), LOOP = 9.8, REACH = 0.14;
const WAY = (() => { const a = [0], n = 490; for (let i = 0; i < n; i++) a.push(a[i] + going(((i + 0.5) / n) * LOOP) * (LOOP / n) * 4 * REACH * 9 / LOOP); return a; })(), crawl = (u) => { const q = Math.min(1, Math.max(0, u)) * 490, i = Math.min(489, Math.floor(q)); return mix(WAY[i], WAY[i + 1], q - i); };
const FEET = [[0.44, 0.4], [0.44, -0.4], [-0.42, 0.38], [-0.42, -0.38]], A = new THREE.Vector3(), B_ = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
const step = (M, u) => { const kids = M.G.children[0].children; FEET.forEach(([x, z], i) => { const foot = kids[1 + 2 * i], leg = kids[2 + 2 * i]; if (foot?.geometry?.type !== 'SphereGeometry' || leg?.geometry?.type !== 'CylinderGeometry') throw new Error('turtle: its legs are not where they were drawn');
  const k = (u * 9 + (i === 0 || i === 3 ? 0 : 0.5)) % 1, w = going(u * LOOP), dx = -w * REACH * (k < 0.5 ? Math.cos(k * 2 * Math.PI) : 4 * k - 3); foot.position.x = x + dx; // on the floor (the second half) at an even pace, so that it grips
  A.set(x * 0.85, 0.24, z * 0.82); B_.set(x + dx, foot.position.y + 0.02, z).sub(A); const l = B_.length(); leg.position.copy(A).addScaledVector(B_, 0.5); leg.scale.set(1, l, 1); leg.quaternion.setFromUnitVectors(UP, B_.divideScalar(l)); }); };
const PAIRS = {
  'b6-r2-padlock-ring-2': { prop: 'sm-dlck', rest: 0, kind: 'wakes up', on: 'It wakes up', off: 'Back to a padlock',
    pose(M, k) { // it stands shut on the floor, a keyhole and nothing else; it rattles, stretches up on two feet, two eyes open, the shackle springs up, and the key drops out
      const P = (M.parts ??= (() => { const [R, again] = M.G.children, [C, key] = R.children, B = C.children.find((c) => c.isGroup && c.children.length > 6), legs = C.children.filter((c) => c !== B), gr = B?.children.filter((c) => c.isGroup) ?? [];
        if (!key || !again || legs.length !== 4 || gr.length !== 4) throw new Error(`padlock: its parts are not where they were drawn (${legs.length} ${gr.length})`);
        const [sh, e1, e2, mouth] = gr; return { C, B, key, legs, sh, eyes: [e1, e2], mouth, plain: new Map([B, ...legs].map((o) => [o, o.scale.clone()])) }; })());
      const { C, B, key, legs, sh, eyes, mouth } = P; for (const o of legs) { o.visible = true; const q = P.plain.get(o); if (o.geometry.type === 'SphereGeometry') o.scale.copy(q); else o.scale.x = o.scale.z = q.x; } for (const e of eyes) { e.visible = true; e.scale.x = e.scale.z = 1; } key.visible = true; if (k >= 1) return; // the drawing itself sets only some of these sizes anew each moment
      const up = st(0.2, 0.42, k), look = st(0.4, 0.56, k), open = st(0.56, 0.66, k), drop = st(0.68, 0.92, k), rattle = Math.sin(k * 80) * st(0.02, 0.06, k) * (1 - st(0.14, 0.2, k));
      C.position.x = mix(-0.3, C.position.x, st(0.7, 1, k)); B.position.y = mix(0, B.position.y, up) + 0.1 * Math.sin(Math.PI * open); B.rotation.z += 0.05 * rattle; sh.position.y = mix(1.2, sh.position.y, open); mouth.scale.setScalar(1.12 + 0.7 * Math.sin(Math.PI * drop));
      for (const o of legs) { o.visible = up > 0.03; o.position.y *= up; o.scale.multiplyScalar(Math.max(up, 1e-3)); }
      for (const e of eyes) { e.visible = look > 0.03; e.scale.multiplyScalar(Math.max(look, 1e-3)); }
      key.visible = drop > 0.02; const a = [C.position.x, B.position.y + 0.27, 0.34], b = key.position.clone(); key.position.set(mix(a[0], b.x, drop), mix(a[1], b.y, drop) + 0.45 * Math.sin(Math.PI * drop), mix(a[2], b.z, drop)); key.rotation.z = -Math.PI * 2 * (1 - drop); key.scale.multiplyScalar(Math.max(st(0, 0.3, drop), 1e-3));
    } },
};
P3C.layer('ring-2', { vid: VID, title: 'Ring \u22122', solo: 'r3', glow: 0.9, gain: 1.25, floor: 0, critters: window.SP_ROSTER['ring-2'], pairs: PAIRS, still: {}, mine: { 'crit-ghost': { day: 1 } }, // today's game's own: one block hung in the air
  // natural sizes: small animals and hand-held things smaller than the big ones
  size: { 'peek-chest-smram': 0.8, 'pretend-typewriter-smram': 0.78, 'b6-r2-padlock-ring-2': 0.85, 'space-goose-smram': 0.85, 'dust-sheet-smram': 0.9, 'elephant-ring-2': 1.4, 'cerberus-kernel-entry': 1.3, 'goat-ring-2': 1.2, 'tortoise-smram': 1.15 },
  // five greys, lit by the dial: each critter keeps only a tinge of its own colours
  tone: { ramp: ['#0c0c0c', '#969696', '#f4f4f4'], keep: 0.3, keepOf: { 'lost-time-ring-2': 0.5, 'elephant-ring-2': 0.4, 'cerberus-kernel-entry': 0.45, 'goat-ring-2': 0.5, 'magpie-ring-2': 0.45, 'tortoise-smram': 0.42, 'rowhammer-ept': 0.45, 'space-goose-smram': 0.4, 'memory-sinkhole-smram': 0.4, 'fever-haze-uarch': 0.42, 'opened-parcel-ring-2': 0.4, 'meerkats-ring-2': 0.45 } },
  // who walks: only the turtle that brought Urashima home, which stepped on the spot on its card. It crawls the width of the room between the near critters and the steps, and stands still while he is
  // stopped and while the box is open, as drawn. The goat, the magpie, the hooded walker and the walking hole cover their own ground; the rest stand
  walk: { like: { id: 'like', at: [0, 0, 5.85], w: 38, h: 30 }, lanes: [{ id: 'across', z: 5.85, start: 0.2 }], who: { 'lost-time-ring-2': { heading: 0, d: crawl, after: step } } },
  spots: [ // at: the middle of a real, clear surface; room: the space there (along x, up, along z), in metres; w, h: the most pixels
    { id: 'l3', at: [-3.02, 0, 4.44], room: [1.01, 1.23, 0.6], w: 34, h: 25 },
    { id: 'l2', at: [-1.48, 0, 4.62], room: [1.42, 1.72, 0.85], w: 45, h: 33 },
    { id: 'l1', at: [-5.64, 0.66, 7.83], room: [3, 2.92, 1.44], w: 39, h: 29 },
    { id: 'r3', at: [2.83, 0, 4.62], room: [1.42, 1.72, 0.85], w: 45, h: 33 },
    { id: 'r2', at: [2.95, 0.66, 7.83], room: [2.6, 2.92, 1.44], w: 39, h: 29 },
    { id: 'r1', at: [5.85, 0.66, 7.83], room: [3, 2.92, 1.4], w: 39, h: 29 } ] });
P3.def('sm-dlck', { layer: 'ring-2', name: 'Padlock', game: 'One-Way Latch', mount: 'floor', how: 'A big padlock, shut, with a keyhole and no key. It can wake up: then it is the lock that eats its key.', build: P3C.asProp('b6-r2-padlock-ring-2', { size: 0.5, pair: PAIRS['b6-r2-padlock-ring-2'], turn: 0 }) });
for (const s of P3.seats[VID]) if (s.id === 'pool') s.only.push('sm-dlck'); // it takes its turn there with the others
}
