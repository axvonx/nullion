// The upright phone's shot of the ship's hold (see phone.js for the words used here): from two metres further back and a little to the left, straight down the hold: the whole nameboard over the open tank with its lamp, the level
// board beside it, the pump at the right, and the bare tank top before the tank as the stage,
// which here has a lantern over it, out of the picture: in the approved picture nobody sees this part of the hold, and it has no light of its own.
P3PHONE.views['kernel-mm'] = {
  cam: { ex: 0.9, eye: 2.9, ez: -6.2, f: 264, vx: 125, vy: 70, fall: { ex: 0.9, ez: -2, f: 165, vx: 125, vy: 70, from: 0.82 } },
  spots: [{ id: 'l1', px: [44, 224], w: 54, h: 34 }, { id: 'r1', px: [150, 224], w: 54, h: 34 }, { id: 'l2', px: [46, 271], w: 60, h: 38 }, { id: 'r2', px: [148, 271], w: 60, h: 38 }],
  dress: ({ THREE, scene }) => { const l = new THREE.PointLight(0xffb060, 9, 6.5, 2), g = new THREE.Group(); l.position.copy(T3.V(1.0, 2.3, 0.3)); g.add(l); const near = l.clone(); near.position.set(0.6, 2.6, 2.6); g.add(near); return [g, P3PHONE.behind(THREE, scene, { at: -3, least: 1.5 })]; },
  seats: { stage: true, post: { px: [146, 168], yaw: 0, scale: 0.8 } },
};
