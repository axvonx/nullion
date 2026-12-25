// Libraries' props are the props section's long-room set (props/20-models.js); the dust-beam variant shares A's hall.
PL.sameMap('libraries/a2', 'libraries/a');
// X, the pattern store: a level camera (yawed, pitch by the vanishing point); each thumb names its own visible floor in `pl`
PL.maps['libraries/x3t'] = (P) => { const fy = Math.max(...P.pl.map((r) => r.sy[1])); return PL.quickMap({ label: 'pattern store floor', horizon: P.vy, vx: P.vx, front: { y: fy, personPx: (1.7 * (fy - P.vy)) / P.eh }, floors: P.pl.map((r) => ({ name: 'floor', sy: r.sy, sx: r.sx, n: r.n ?? 3 })) }); };
PL.sameMap('libraries/y-3t', 'libraries/a'); PL.sameMap('libraries/y', 'libraries/a'); // y is a2 with texture: same hall, same hand map (it fits a's one shot; other shots fall back)
