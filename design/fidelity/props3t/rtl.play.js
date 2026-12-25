// Logic gates on the layers page (see application.play.js): where critters and props stand on the rock between the channels.
// The shot looks straight down. Whoever stood upright there would show only the top of its head, so everybody leans back LEAN degrees, feet towards the lower edge of the picture: the eye then sees them from the front
// and a little above, as in every other room. They are still in the room: at their true distance, on its floor, in its light, and casting their shadow on the rock. (scene x = (px - 150) / 10, z = (85 - py) / 10 on the picture)
{
const VID = 'rtl/z3t', { THREE } = T3, LEAN = 60 * Math.PI / 180, X = new THREE.Vector3(1, 0, 0), UP = new THREE.Vector3(0, 1, 0), back = new THREE.Quaternion().setFromAxisAngle(X, -LEAN);
const PAIRS = {}; // none settled
/** The same eye, turned the other way round the point p by the lean: what stands upright for it is what leans for the real one. */
const upright = (camera, p) => { const q = camera.clone(), turn = new THREE.Matrix4().makeTranslation(p.x, p.y, p.z).multiply(new THREE.Matrix4().makeRotationX(LEAN)).multiply(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z));
  q.matrixAutoUpdate = false; q.matrixWorld.copy(turn).multiply(camera.matrixWorld); q.matrixWorldInverse.copy(q.matrixWorld).invert(); q.position.setFromMatrixPosition(q.matrixWorld); q.projectionMatrix.copy(camera.projectionMatrix); q.projectionMatrixInverse.copy(camera.projectionMatrixInverse); return q; };
const ground = (px, camera) => { const { w, h } = P3.view(), d = new THREE.Vector3((px[0] / w) * 2 - 1, 1 - (px[1] / h) * 2, 0.5).unproject(camera).sub(camera.position); return camera.position.clone().addScaledVector(d, -camera.position.y / d.y); };
const { choose } = P3;
P3.choose = (a) => {
  const L = P3C.L.rtl, S = P3C.state.rtl; if (a.vid !== VID || !S) return choose(a);
  const ph = globalThis.SP_PHONE ?? null, all = S.out, props = S.props, foot = new Map(); a.camera.updateMatrixWorld();
  try { S.props = null; for (const e of all) { S.out = all; // each one's place, seen from where it would stand upright
    if (e.gone || L.mine[e.k] || (e.ev === 'arrive' && a.t < e.ev0) || (ph && !ph.takes(e, S, L))) continue;
    const s = ph ? ph.spot(e) : L.spots.find((q) => q.id === e.spot), p = ground(s.px, a.camera); foot.set(e.k, p); S.out = [e]; choose({ ...a, camera: upright(a.camera, p) }); }
  } finally { S.out = all; S.props = props; }
  for (const it of Object.values(a.items)) if (it.d.mount !== 'roam') for (const { pivot } of it.inst) { const o = pivot.children[0]; if (o.userData.leans) continue; o.userData.leans = true; // a prop leans the same way, its front edge on its place and nothing under the floor
    o.rotation.x = -LEAN; o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o); o.position.y = 0.02 - b.min.y; }
  const show = choose(a);
  for (const [k, p] of foot) { const s = show[k]?.[0], live = s && L.cur[k]?.form; if (!s) continue; const way = s.path; s.path = (t) => { const w = way(t), at = new THREE.Vector3(w.at[0], w.at[1], -w.at[2]).sub(p).applyAxisAngle(X, -LEAN).add(p);
    live.outer.quaternion.copy(back).multiply(new THREE.Quaternion().setFromAxisAngle(UP, w.yaw * Math.PI / 180)); const u = live.outer.scale.x, y = w.yaw * Math.PI / 180, deep = Math.max(0, ...live.foot.hull.map(([x, z]) => (x * Math.sin(y) - z * Math.cos(y)) * u)) * Math.sin(LEAN); return { at: [at.x, 0.01 + deep - live.foot.low * u * Math.cos(LEAN), -at.z], yaw: 0 }; }; }
  return show;
};
P3C.layer('rtl', { vid: VID, title: 'Logic gates', solo: 'l3', glow: 0.8, gain: 1.25, floor: 0, critters: window.SP_ROSTER['rtl'], pairs: PAIRS, still: {}, mine: { 'crit-rtl': { day: ['r-top-right'] } },
  tone: { ramp: ['#040c18', '#2c78b4', '#e4f8ff'], keep: 0.62, keepOf: { 'two-ended-wire-rtl': 1, 'either-not-both-rtl': 0.8 } }, size: { 'tick-striders-rtl': 0.8 },
  spots: [ // three on the open rock at the left, two between the channel and the basin, one right of the basin's inlet; the cursor's lane is x 128 to 172
    { id: 'l1', px: [27, 137], w: 38, h: 28 }, { id: 'l2', px: [78, 137], w: 38, h: 28 }, { id: 'l3', px: [50, 163], w: 42, h: 30 },
    { id: 'r1', px: [212, 106], w: 34, h: 28 }, { id: 'r2', px: [212, 161], w: 36, h: 30 }, { id: 'r3', px: [277, 110], w: 28, h: 28 } ] });
// the game's own scuttler runs its short straight way on the strip of rock below the long channel, where nobody else stands
for (const s of P3.seats[VID]) if (s.id === 'r-top-right') { const way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [-4.3 + (p.at[0] - 6.3) * 0.72, p.at[1], -7.45] }; }; }
}
