// Props lab: the hand maps (direction A, and C uses them too), one per scene id, fitted to the scene's picked shot.
// A map says where props can go and which way each surface faces: floors (props stand on them), walls (props hang on
// them, backs to the wall), rails (props hang from them), slots (exact spots, e.g. one per bay). If a scene's pick
// changes, the map throws, so the page fails loudly and the map is re-fitted (numbers below), not silently wrong.
{
const PL = window.PL;
// a hand map's shot, by base id: the page shows today's props at any other shot of the version (PL.fitsShot)
PL.handShot = {};
const fitted = (id, sc, P, want) => {
  if (JSON.stringify(PL.handShot[id]) !== JSON.stringify(want)) throw new Error(`props: ${id}'s hand map calls fitted() with a shot that PL.handShot does not record`);
  if (JSON.stringify(P) !== JSON.stringify(want)) throw new Error(`props: the hand map for ${id} was fitted to ${JSON.stringify(want)}, the shot is ${JSON.stringify(P)}: re-fit props/10-maps.js`);
};

// ---- Kernel A, the engine room ---------------------------------------------------------------------------------------
// The scene is an elevation: a brick wall seen straight on, a strip of chequer-plate floor below it. Its own numbers:
// the floor meets the wall at y 150, bricks are 12 × 5 px. A brick is about 21 × 6.5 cm, so the wall is about 1.8 cm per
// px; a pinhole camera 10 m from the wall with the eye 1.6 m above the floor puts the floor's back edge at y 150 and its
// front at the frame's bottom: the floor is about 1.6 m deep, and props on it grow by about a fifth toward the front.
PL.handShot['kernel/a'] = { label: 'fire at the left edge, drum cut by the right edge', drum: 'big', fire: 20, floor: 150 };
PL.maps['kernel/a'] = (P, sc) => {
  fitted('kernel/a', sc, P, { label: 'fire at the left edge, drum cut by the right edge', drum: 'big', fire: 20, floor: 150 });
  const cam = PL.pinhole(150, 60, 562);
  return {
    cam, s: 1, label: 'engine room',
    depthOf: () => 0.12, scatterZ: 990,
    regions: [
      { kind: 'floor', name: 'floor', Y: 160, Z: [830, 985], sx: [0, 300], n: 2, rows: 5, cols: 60, yaw: 0 },
      { kind: 'wall', name: 'brick, above the firebox', Z: 1000, sx: [2, 40], sy: [34, 86], n: 2, step: 5, only: ['kr-keybox', 'kr-telegraph'] },
      { kind: 'wall', name: 'brick, beside the column', Z: 1000, sx: [98, 120], sy: [44, 88], n: 1, step: 4, only: ['kr-telegraph', 'kr-bell'] },
      { kind: 'wall', name: 'brick, over the drum', Z: 1000, sx: [196, 298], sy: [30, 40], n: 1, step: 4, only: ['kr-bell'] },
      { kind: 'hang', name: 'the line shaft', Z: 940, sx: [4, 296], sy: 26.5, n: 1, step: 5 },
    ],
  };
};

// ---- Libraries A, the long room ---------------------------------------------------------------------------------------
// The scene casts a real one-point hall (half width 1, floor 0.36 below the eye, a bay every 0.62, pier fronts at
// |X| = 0.83). The camera comes from the shot; the regions are in the hall's own units. One hall unit is about 4.2 m
// (a shelf pitch of 0.072 is 30 cm).
PL.handShot['libraries/a'] = { label: 'down the hall, rose right', vx: 200, vy: 108, f: 130, zE: 6, end: 'rose' };
PL.maps['libraries/a'] = (P, sc) => {
  fitted('libraries/a', sc, P, { label: 'down the hall, rose right', vx: 200, vy: 108, f: 130, zE: 6, end: 'rose' });
  const cam = PL.pinhole(P.vx, P.vy, P.f), hf = 0.36, front = 1 - 0.17;
  return {
    cam, s: 1 / 420, label: 'long room',
    depthOf: (z) => Math.min(1, z / P.zE), scatterZ: 1.1,
    regions: [
      // one bust per bay, in front of the left piers, turned to face across the hall (the Long Room's own rhythm)
      { kind: 'slots', name: 'pier fronts, left', pts: [0.93, 1.55].map((z) => [-front + 0.05, hf, z]), yaw: 90, n: 1, only: ['lib-bust'], ordered: true },
      // in the bays along the left wall: backs to the cases, fronts across the hall
      { kind: 'floor', name: 'along the left cases', Y: hf, X: [-front + 0.02, -0.6], Z: [0.78, 1.4], yaw: 90, n: 1, rows: 4, cols: 3 },
      // down the middle: free-standing, facing the way you look
      { kind: 'floor', name: 'down the middle', Y: hf, X: [-0.4, 0.42], Z: [0.9, 3.6], yaw: 0, n: 2, rows: 6, cols: 7 },
      // along the right cases, fronts across the hall (the ladder's track keeps most of it clear)
      { kind: 'floor', name: 'along the right cases', Y: hf, X: [0.6, front - 0.02], Z: [0.78, 4.5], yaw: -90, n: 1, rows: 6, cols: 2 },
    ],
  };
};

// A demonstration map for the "smaller further away" fix: the same book tower at three depths, all clear of the lane,
// the ladder's track and the trolley's (which take the middle of the far hall).
PL.maps['libraries/a demo'] = (P, sc) => {
  const m = PL.maps['libraries/a'](P, sc), hf = 0.36;
  return { ...m, regions: [[0.0, 1.0], [-0.2, 1.4], [0.2, 1.95]].map(([X, Z]) => ({ kind: 'slots', pts: [[X, hf, Z]], yaw: 0, n: 1, only: ['lib-booktower'] })) };
};

// ---- quick maps: any version, from four numbers a designer reads off the shot ---------------------------------------
// quickMap({ horizon, vx, front: { y, personPx }, floors, walls, hangs, label }) builds a one-point pinhole camera
// (units: cm) whose horizon is at screen y `horizon` (it may lie above the frame, negative, or below a high view) and
// on which a 170 cm person standing at screen y `front.y` is `front.personPx` tall; everything else scales from that.
//   floors: [{ sy: [top, bottom], sx: [left, right], n, yaw, only, name }]  a floor band; props stand on it
//   walls:  [{ base, sx: [l, r], sy: [top, bottom], n, only, name }]       a wall facing the eye, standing on the floor
//                                                                            at screen y `base` (sets its depth)
//   hangs:  [{ base, sx: [l, r], y, n, only, name }]                       a rail or beam at screen y, depth from base
// yaw (degrees) turns props on a floor band to face across a hall (+90 faces right). Throws on numbers that can't be.
PL.quickMap = (o) => {
  const { horizon, front } = o, vx = o.vx ?? 150, f = 300;
  if (!(front && front.y > horizon && front.personPx > 2)) throw new Error(`props: quickMap needs front.y below the horizon and personPx > 2, got ${JSON.stringify(o.front)} with horizon ${horizon}`);
  const Zf = (f * 170) / front.personPx, E = ((front.y - horizon) * Zf) / f, cam = PL.pinhole(vx, horizon, f);
  const zAt = (sy) => { if (!(sy > horizon + 0.5)) throw new Error(`props: quickMap screen y ${sy} is not below the horizon ${horizon}`); return (f * E) / (sy - horizon); };
  const regions = [];
  for (const r of o.floors ?? []) regions.push({ kind: 'floor', name: r.name ?? 'floor', Y: E, Z: [zAt(r.sy[1]), zAt(r.sy[0])], sx: r.sx, n: r.n ?? 2, rows: 5, cols: 8, yaw: r.yaw ?? 0, only: r.only });
  for (const r of o.walls ?? []) regions.push({ kind: 'wall', name: r.name ?? 'wall', Z: zAt(r.base), sx: r.sx, sy: r.sy, n: r.n ?? 1, step: 4, only: r.only });
  for (const r of o.hangs ?? []) regions.push({ kind: 'hang', name: r.name ?? 'rail', Z: zAt(r.base), sx: r.sx, sy: r.y, n: r.n ?? 1, step: 4, only: r.only });
  if (!regions.length) throw new Error('props: quickMap with no floors, walls or hangs');
  return { cam, s: 1, label: o.label ?? 'quick map', depthOf: (z) => Math.min(1, z / (Zf * 6)), scatterZ: Zf, regions };
};
// map ids for variants that share their base's geometry: PL.sameMap('kernel/a2', 'kernel/a')
PL.mapBase = {};
PL.sameMap = (id, base) => { PL.mapBase[id] = base; PL.maps[id] = (P, sc) => PL.maps[base](P, sc); };
/** Whether the new props can stand in shot P of version id: false only for a hand map fitted to another shot. */
PL.fitsShot = (id, P) => { const want = PL.handShot[PL.mapBase[id] ?? id]; return !want || JSON.stringify(want) === JSON.stringify(P); };
}
