// Microarchitecture on the layers page (see application.play.js): where critters stand on the quay of the cave harbour: one row at the front, before the props, which stand at the water's edge. The three micro-ops fly over the harbour, above the boats.
{
const VID = 'uarch/z6-3t', PAIRS = {}; // none settled
// The scene moves its harbour before a camera that stays at the origin, and critters are placed by the camera: it is handed over as the harbour sees it (as in vmm.play.js).
const { choose } = P3; P3.choose = (a) => { if (a.vid !== VID || !P3C.state.uarch) return choose(a); const { scene, camera } = a, q = a.camera.clone(); scene.updateWorldMatrix(true, false); q.matrixWorld.copy(scene.matrixWorld).invert().multiply(camera.matrixWorld); q.matrixWorldInverse.copy(q.matrixWorld).invert(); q.position.setFromMatrixPosition(q.matrixWorld); q.projectionMatrix.copy(camera.projectionMatrix); q.projectionMatrixInverse.copy(camera.projectionMatrixInverse); return choose({ ...a, camera: q }); };
P3C.layer('uarch', { vid: VID, title: 'Microarchitecture', solo: 'r1', glow: 1, gain: 1.15, floor: 0.8, critters: window.SP_ROSTER['uarch'], pairs: PAIRS, still: {}, mine: { 'crit-uarch': { day: 3 } },
  tone: { ramp: ['#03141c', '#3a94c0', '#e6fbff'], keep: 0.72 }, // all blue and dim: a drawing keeps most of its own hue, or it turns to mud
  size: {},
  spots: [ { id: 'l1', px: [28, 167], w: 33, h: 26 }, { id: 'l2', px: [68, 167], w: 33, h: 26 }, { id: 'l3', px: [108, 168], w: 33, h: 26 },
    { id: 'r1', px: [193, 167], w: 33, h: 26 }, { id: 'r2', px: [232, 167], w: 33, h: 26 }, { id: 'r3', px: [272, 167], w: 33, h: 26 } ] });
}
