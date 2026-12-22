// Kernel's props are the props section's engine-room set (props/20-models.js); the live-fire variant shares A's room.
PL.sameMap('kernel/a2', 'kernel/a');
// X, the winding engine house: props stand on the hall's floor wherever each thumb shows it (screen bands per thumb, below)
{ const PL = window.PL;
PL.maps['kernel/x3t'] = (P, sc) => {
  const p = { vx: 140, vy: 96, f: 120, ex: -3.2, ey: 1.7, ...P }, fl = P.floor ?? { sy: [p.vy + 28, 160], sx: [20, 120], n: 2 };
  const fy = Math.min(166, fl.sy[1]);
  return PL.quickMap({ label: 'engine house floor', horizon: p.vy, vx: p.vx, front: { y: fy, personPx: (1.7 * (fy - p.vy)) / p.ey }, floors: [{ name: 'floor', sy: fl.sy, sx: fl.sx, n: fl.n ?? 2 }] });
};
}
{ const PL = window.PL; PL.maps['kernel/y3t'] = PL.maps['kernel/x3t']; }
{ const PL = window.PL; PL.maps['kernel/z3t'] = PL.maps['kernel/x3t']; }
{ const PL = window.PL; PL.maps['kernel/z4-3t'] = PL.maps['kernel/x3t']; }
{ const PL = window.PL; PL.maps['kernel/z5-3t'] = PL.maps['kernel/x3t']; }
{ const PL = window.PL; PL.maps['kernel/z6-3t'] = PL.maps['kernel/x3t']; }
