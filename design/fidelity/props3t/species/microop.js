// The game's Micro-Op in 3D (src/layers/uarch.ts critters, which microcode spreads; Field Manual "Micro-Op", crit-uarch:
// "a small grey-bordered black rectangle"). The sprite, kept: a 6 x 6 block that flickers between white and grey six
// times a second, a 4 x 2 ink slot through its middle, and a white 1 x 2 nub on the side it is heading for. No legs: it
// glides. Shared by the two layers that show it (props3t/uarch.critters.js, props3t/microcode.critters.js): each passes
// its own palette steps, size and state (k, t) -> { dir }. Origin: the middle of the block; the front faces the eye.
{
const S = (window.P3Species ??= {});
if (S.microop) throw new Error('species microop: loaded twice');
/** A closed rounded box w x h x d, edge radius r (BoxGeometry pushed out from its inner box: always faces outward). */
const rbox = (THREE, w, h, d, r) => {
  const g = new THREE.BoxGeometry(w, h, d, 6, 6, 6), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    c.set(Math.max(-w / 2 + r, Math.min(w / 2 - r, v.x)), Math.max(-h / 2 + r, Math.min(h / 2 - r, v.y)), Math.max(-d / 2 + r, Math.min(d / 2 - r, v.z)));
    v.sub(c).normalize(); n.setXYZ(i, v.x, v.y, v.z); v.multiplyScalar(r).add(c); p.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
};
/** size: the block's width and height (m); c: { ink, grey, white } hex steps of the layer's critter ramp. */
S.microop = ({ THREE, M }, { size, c, k, state }) => {
  for (const key of ['ink', 'grey', 'white']) if (!c[key]) throw new Error(`species microop: no ${key} colour`);
  if (!(size > 0) || typeof state !== 'function') throw new Error('species microop: needs size and state(k, t)');
  const u = size / 6, D = 2.6 * u; // one sprite pixel; the chip's thickness
  const lit = (hex, glow) => M('critter', { colour: hex, emissive: '#' + new THREE.Color(hex).multiplyScalar(glow).getHexString(), fill: 0 });
  const white = lit(c.white, 0.55), grey = lit(c.grey, 0.45), ink = lit(c.ink, 0);
  const obj = new THREE.Group(), mesh = (g, m) => { const o = new THREE.Mesh(g, m); obj.add(o); return o; };
  const body = rbox(THREE, size, size, D, u * 0.55), shellA = mesh(body, white), shellB = mesh(body, grey);
  // the slot, 4 x 2 pixels, through the chip: a plate on the front face and one on the back, each sunk into the body
  for (const s of [1, -1]) mesh(rbox(THREE, 4 * u, 2 * u, u * 0.5, u * 0.12), ink).position.set(0, 0, s * (D / 2 - u * 0.12));
  // the nub: 1 x 2 pixels, standing out of the leading side, its root inside the body
  const nub = mesh(rbox(THREE, 1.2 * u, 2 * u, 1.5 * u, u * 0.3), white);
  const tick = (t) => {
    const s = state(k, t);
    const ghost = Math.floor(t * 6 + k * 2.1) % 2 === 0;
    shellA.visible = ghost; shellB.visible = !ghost;
    nub.position.set(s.dir * (size / 2 + 0.25 * u), 0, 0);
  };
  tick(0);
  return { obj, tick };
};
}
