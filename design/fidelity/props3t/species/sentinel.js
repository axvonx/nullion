// The Sentinel Drone (src/layers/firmware.ts critters; Field Manual crit-sentinel: "Drifts in rigid, metronomic sweeps —
// never jumps, never lands, never blinks out of rhythm"): a hovering scanner drone, a squashed disc with a lens to the
// front, two rotors on arms, an aerial with a lit tip; the lens pulses on and off on the beat (the sprite's eye:
// floor(t * 2 + phase) % 2). Built once here for Firmware (props3t/firmware.critters.js) and its visitors in Ring −1
// (props3t/ring-1.critters.js): each layer gives its own materials, size, loop and lamp.
// P3.species.sentinel(kit, o) -> { obj, tick }, front to the eye (-z), its centre at the origin.
//   o.mats   { shell, shellD (arms and hubs), leg (rotor blades, aerial mast), neon (aerial tip), lensOn, lensOff }
//   o.k      which individual: its beat
//   o.scale  metres per model unit (the model is 3.8 units rotor tip to rotor tip)
//   o.loop   the layer's loop (s): the rotors and the pitch close it
//   o.lamp   { colour, intensity, distance } the point light under it
//   o.rims   optional: a material for a flat bright cap on top and a belly plate (the sprite's two light rows)
// Envelope in model units (for route checks): |x| (side to side, rotors turning) <= 1.9; y -0.4 .. 1.01; front (toward
// the eye) <= 1.0, back <= 0.85.
(P3.species ??= {}).sentinel = ({ THREE, V, box }, { mats: m, k, scale, loop, lamp, rims }) => {
  for (const n of ['shell', 'shellD', 'leg', 'neon', 'lensOn', 'lensOff']) if (!m?.[n]) throw new Error(`species sentinel: no material ${n}`);
  if (!(Number.isFinite(k) && scale > 0 && loop > 0 && lamp)) throw new Error('species sentinel: needs k, scale, loop and lamp');
  const W = (Math.PI * 2) / loop;
  const rod = (g, a, b, r, mat) => {
    const A0 = V(...a), B0 = V(...b), d = B0.clone().sub(A0), me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), mat);
    me.position.copy(A0).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); g.add(me); return me;
  };
  const ball = (g, r, x, y, z, mat, seg = 10) => { const me = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg - 3)), mat); me.position.copy(V(x, y, z)); g.add(me); return me; };
  const g = new THREE.Group();                              // the model is built front to +x, and turned to the eye below
  const disc = ball(g, 0.85, 0, 0, 0, m.shell, 16); disc.scale.set(1, 0.4, 1);
  const lens = ball(g, 0.34, 0.66, -0.02, 0, m.lensOn, 10);
  // the plates stand proud of the disc all round, so no edge of theirs grazes it
  if (rims) for (const [y, r] of [[0.3, 0.62], [-0.3, 0.62]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(y > 0 ? r * 0.8 : r, y > 0 ? r : r * 0.8, 0.1, 20), rims); c.position.y = y; g.add(c); }
  const rot = [];
  for (const s of [-1, 1]) {
    rod(g, [0, 0.1, 0], [0, 0.2, s * 1.35], 0.07, m.shellD);
    ball(g, 0.1, 0, 0.2, s * 1.35, m.shellD, 6);                                                           // the hub the rotor turns on
    const r = new THREE.Group(); r.position.copy(V(0, 0.23, s * 1.35)); r.add(box(-0.55, 0.55, -0.03, 0.03, -0.06, 0.06, m.leg)); g.add(r); rot.push(r);
  }
  rod(g, [0, 0.3, 0], [0, 0.85, 0], 0.05, m.leg); ball(g, 0.11, 0, 0.9, 0, m.neon, 6);
  const pl = new THREE.PointLight(lamp.colour, lamp.intensity, lamp.distance, 1.5); pl.position.y = -0.5; g.add(pl);
  g.scale.setScalar(scale);
  g.rotation.y = -Math.PI / 2;
  const obj = new THREE.Group(); obj.add(g);
  return { obj, tick: (t) => {
    g.rotation.z = 0.06 * Math.sin(5 * W * t + k);                                                         // a slight pitch with the loop
    for (const r of rot) r.rotation.y = 120 * W * t;
    lens.material = Math.floor(t * 2 + k) % 2 === 0 ? m.lensOn : m.lensOff;                                // the game's pulse: on, off, each half second
  } };
};
