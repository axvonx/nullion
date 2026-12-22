// The Bus-Beetle, Drivers' critter (src/layers/drivers.ts critters; Field Manual crit-beetle), shown in Drivers and as a
// visitor in Ring −1. Moved here from props3t/ring-1.critters.js so both layers build the same beetle; each layer keeps
// its own def, materials, size, routes and checks.
//   P3.species.beetle.build({ mats, gait, bob, ph, scale }) -> { obj, tick }
//     mats   { shell, crest, belly, head, eye, leg, foot? }: the layer's materials (foot: a pad on each leg's tip)
//     gait   the legs' stride in rad/s; bob: the body's bob in rad/s (both whole cycles per loop); ph: the bob's phase
//     splay  how much further out the hips stand (unit beetle), so the middle legs clear the shell's side
//     scale  size factor on the unit beetle (2.25 long from tail to antenna tips, 0.84 high, feet on y 0)
// The obj's front faces the eye (-z) at yaw 0; inside it is built front to +x.
{
P3.species ??= {};
if (P3.species.beetle) throw new Error('species beetle: defined twice');
function build({ mats, gait, bob, ph, scale, splay = 0 }) {
  const { THREE, V } = T3;
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const rod = (into, a, b, r, m) => {
    const A0 = V(...a), B0 = V(...b), d = B0.clone().sub(A0), me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), m);
    me.position.copy(A0).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); into.add(me); return me;
  };
  const ball = (into, r, x, y, z, m, seg = 10) => { const me = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg - 3)), m); me.position.copy(V(x, y, z)); into.add(me); return me; };
  const half = (r) => new THREE.SphereGeometry(r, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  const sh = new THREE.Mesh(half(0.8), mats.shell); sh.scale.set(1.0, 0.8, 0.62); sh.position.y = 0.2; body.add(sh);
  const crest = new THREE.Mesh(half(0.8), mats.crest); crest.scale.set(1.02, 0.83, 0.07); crest.position.y = 0.2; body.add(crest);  // the crest: a thin slice of the shell, just proud of it
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.1, 20), mats.belly); belly.scale.set(1, 1, 0.6); belly.position.y = 0.17; body.add(belly); // the belly plate, the shell's own outline
  const head = ball(body, 0.36, 0.86, 0.32, 0, mats.head); head.scale.set(1, 0.9, 1);
  for (const s of [-1, 1]) { ball(body, 0.1, 1.1, 0.38, s * 0.17, mats.eye, 6); rod(body, [1.08, 0.5, s * 0.1], [1.45, 0.8, s * 0.3], 0.04, mats.leg); }
  // legs: three a side, tucked under the shell's rim, so the feet stay on the floor whichever way it faces
  const legs = [];
  [-0.38, 0.02, 0.4].forEach((x, i) => { for (const s of [-1, 1]) {
    const L0 = new THREE.Group(); L0.position.copy(V(x, 0.22, s * (0.28 + splay))); g.add(L0);
    rod(L0, [0, 0, 0], [0, 0.18, s * 0.2], 0.05, mats.leg); ball(L0, 0.055, 0, 0.18, s * 0.2, mats.leg, 6);   // hip to knee, the knee just out from the shell's rim
    rod(L0, [0, 0.18, s * 0.2], [0, -0.22, s * 0.1], 0.04, mats.leg);                                           // the foot's tip on y 0
    if (mats.foot) ball(L0, 0.07, 0, -0.15, s * 0.118, mats.foot, 6);                                            // a pad on the tip, its underside on the floor
    legs.push([L0, (i + (s > 0 ? 1 : 0)) % 2]);                                                                  // a tripod gait
  } });
  g.scale.setScalar(scale);
  const obj = new THREE.Group(); g.rotation.y = -Math.PI / 2; obj.add(g);
  return { obj, tick: (t) => {
    for (const [L0, grp] of legs) { const u = gait * t + grp * Math.PI; L0.rotation.y = 0.25 * Math.sin(u); L0.position.y = 0.22 + 0.04 * Math.max(0, Math.cos(u)); }
    body.position.y = 0.015 * Math.sin(bob * t + ph);
  } };
}
P3.species.beetle = { build };
}
