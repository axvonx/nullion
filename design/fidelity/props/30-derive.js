// Props lab, direction B: the map read off the set piece itself, from what the engine keeps per pixel (normal, depth)
// plus whatever geometry the scene returns. Two cases, and the page shows both:
// - a scene that casts a real camera (Libraries A returns its hall, G, and a depth per pixel, Zb): its normals are true,
//   so floors (normal up), walls facing left or right and walls facing you come straight off the buffer, and depth
//   gives each spot's scale. What it can't know is how big a hall unit is in centimetres: one declared number.
// - a scene drawn from 2D shapes (Kernel A): its normals are bevels of 2D shapes, flat inside every shape, so they say
//   nothing about floor or wall; depth is one number per shape. What still comes off it: the farthest plane is the
//   wall, the top edge of a nearer shape is a ledge, its bottom edge something to hang from, and a nearer shape that
//   runs to the frame's bottom is a floor band. It can't give scale or perspective: everything is one size, front on.
// Also the drawing of either map (hand or derived) as the overlay.
{
const PL = window.PL;
const C = (PL.CLS = { NONE: 0, FLOOR: 1, WALLF: 2, WALLR: 3, WALLL: 4, CEIL: 5, LEDGE: 6, HANG: 7 });
// the one number a derived map can't read off a scene: centimetres per world unit (ray-cast) or per pixel (2D)
PL.derivedScale = { 'libraries/a': { cmPerUnit: 420 }, 'kernel/a': { cmPerPx: 1.8 } };
PL.derive = (lab, P) => {
  const F = lab.F, ex = lab.bare(P), cls = new Uint8Array(W * H), geo = !!(ex.Zb && ex.G), id = lab.id;
  const ds = PL.derivedScale[id]; if (!ds) throw new Error(`props: no derived scale for ${id}`);
  const regions = [], arrows = [];
  let cam, s;
  if (geo) {
    const G = ex.G; cam = PL.pinhole(G.vx, G.vy, G.f); s = 1 / ds.cmPerUnit;
    for (let i = 0; i < W * H; i++) {
      if (F.glow[i] > 0.06) continue;
      const nx = F.nrm[i * 3], ny = F.nrm[i * 3 + 1], nz = F.nrm[i * 3 + 2];
      cls[i] = ny < -0.8 ? C.FLOOR : nz > 0.8 ? C.WALLF : nx > 0.8 ? C.WALLR : nx < -0.8 ? C.WALLL : ny > 0.8 ? C.CEIL : C.NONE;
    }
    // floor spots on a grid; a spot within a quarter unit of a wall turns its back to that wall
    const groups = { 90: [], 0: [], [-90]: [] }, world = (x, y, i) => { const Z = ex.Zb[i]; return [((x + 0.5 - G.vx) / G.f) * Z, ((y + 0.5 - G.vy) / G.f) * Z, Z]; };
    for (let y = H - 3; y > G.vy + 4; y -= 4) for (let x = 3; x < W - 3; x += 5) {
      const i = y * W + x; if (cls[i] !== C.FLOOR) continue;
      const [X, Y, Z] = world(x, y, i);
      let yaw = 0;
      for (const dir of [-1, 1]) {
        let j = x; while (j > 0 && j < W - 1 && cls[y * W + j] === C.FLOOR) j += dir;
        const k = y * W + j, want = dir < 0 ? C.WALLR : C.WALLL;
        if (cls[k] === want && Math.abs(world(j, y, k)[0] - X) < 0.25) yaw = dir < 0 ? 90 : -90;
      }
      groups[yaw].push({ X, Y, Z, yaw: yaw * Math.PI / 180, mount: 'floor' });
    }
    for (const [yaw, list] of Object.entries(groups)) if (list.length) regions.push({ kind: 'cands', name: `floor, facing ${yaw}`, list, n: yaw === '0' ? 2 : 2, yaw: +yaw });
    for (const [yaw, list] of Object.entries(groups)) list.filter((_, k) => k % 23 === 5).forEach((c) => arrows.push({ X: c.X, Y: c.Y, Z: c.Z, yaw: +yaw }));
    // walls facing across the hall: arrows on a sparse grid
    for (let y = 8; y < H; y += 22) for (let x = 6; x < W; x += 26) { const i = y * W + x; if (cls[i] === C.WALLR || cls[i] === C.WALLL) { const [X, Y, Z] = world(x, y, i); arrows.push({ X, Y, Z, yaw: cls[i] === C.WALLR ? 90 : -90 }); } }
  } else {
    // a pinhole can't be read off 2D shapes; an orthographic camera at one scale stands in, front on
    const k = ds.cmPerPx; cam = PL.ortho(150, 85, k, 10); s = 1;
    const u1 = Math.cos(10 * Math.PI / 180), at = (sx, sy) => [(sx - 150) * k, ((sy - 85) * k) / u1, 0];
    const dep = F.depth;
    for (let i = 0; i < W * H; i++) if (dep[i] >= 0.9 && F.glow[i] <= 0.06) cls[i] = C.WALLF;
    const runs = (test) => { const out = []; for (let y = 1; y < H - 1; y++) { let x0 = -1; for (let x = 0; x <= W; x++) { const on = x < W && test(y * W + x); if (on && x0 < 0) x0 = x; if (!on && x0 >= 0) { if (x - x0 >= 8) out.push([y, x0, x - 1]); x0 = -1; } } } return out; };
    const ledges = runs((i) => dep[i] + 0.1 < dep[i - W]), hangs = runs((i) => dep[i] + 0.1 < dep[i + W] && dep[i + W] >= 0.9);
    const floorC = [], ledgeC = [], hangC = [], wallC = [];
    for (const [y, x0, x1] of ledges) {
      const mid = Math.round((x0 + x1) / 2); let band = true;
      for (let yy = y; yy < H; yy++) if (Math.abs(dep[yy * W + mid] - dep[y * W + mid]) > 0.02) { band = false; break; }
      for (let x = x0; x <= x1; x++) cls[y * W + x] = C.LEDGE;
      if (band && H - y > 8) {
        for (let yy = y + 1; yy < H; yy++) for (let x = x0; x <= x1; x++) cls[yy * W + x] = C.FLOOR;
        for (let yy = y + 3; yy < H - 2; yy += 4) for (let x = x0 + 4; x <= x1 - 4; x += 5) floorC.push({ ...xyz(at(x, yy)), yaw: 0, mount: 'floor' });
      } else for (let x = x0 + 3; x <= x1 - 3; x += 4) ledgeC.push({ ...xyz(at(x, y)), yaw: 0, mount: 'floor' });
    }
    for (const [y, x0, x1] of hangs) { for (let x = x0; x <= x1; x++) if (cls[y * W + x] !== C.LEDGE) cls[y * W + x] = C.HANG; for (let x = x0 + 3; x <= x1 - 3; x += 5) hangC.push({ ...xyz(at(x, y + 1)), yaw: 0, mount: 'hang' }); }
    for (let y = 12; y < H - 4; y += 5) for (let x = 2; x < W - 2; x += 5) if (cls[y * W + x] === C.WALLF) wallC.push({ ...xyz(at(x, y)), yaw: 0, mount: 'wall' });
    // a wall prop or a hung one must have wall behind it, every pixel of its box
    const onWall = (m, pose, b) => { for (let y = Math.max(0, b[1]); y < Math.min(H, b[3]); y++) for (let x = Math.max(0, b[0]); x < Math.min(W, b[2]); x++) { const c = cls[y * W + x]; if (c !== C.WALLF && c !== C.HANG) return false; } return true; };
    regions.push({ kind: 'cands', name: 'floor band', list: floorC, n: 2 }, { kind: 'cands', name: 'ledges', list: ledgeC, n: 1 },
      { kind: 'cands', name: 'wall', list: wallC, n: 3, fit: onWall }, { kind: 'cands', name: 'hang', list: hangC, n: 1, fit: onWall });
  }
  return { cam, s, regions, derived: { cls, arrows, geo }, depthOf: geo ? (z) => Math.min(1, z / ex.G.zE) : () => 0.12, scatterZ: 1 };
};
const xyz = ([X, Y, Z]) => ({ X, Y, Z });

// ---- the overlay: regions and which way each faces (2× finer than the scene) -------------------------------------------
const COL = { floor: '#6fd08c', wall: '#7fd6ff', wallx: '#7fd6ff', hang: '#ff9ecf', slots: '#ffd86f', ledge: '#ffd86f' };
const CLS_COL = { 1: '#6fd08c', 2: '#7fd6ff', 3: '#55c8d8', 4: '#55c8d8', 5: '#8a8a8a', 6: '#ffd86f', 7: '#ff9ecf' };
function arrow(g, cam, X, Y, Z, yaw, len, col) {
  const [ax, ay] = cam.project([X, Y, Z]), th = (yaw * Math.PI) / 180;
  g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2;
  if (Math.abs(yaw) < 1) { // faces you: a ring with a dot
    g.beginPath(); g.arc(ax * 2, ay * 2, 6, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(ax * 2, ay * 2, 2, 0, Math.PI * 2); g.fill(); return;
  }
  const [bx, by] = cam.project([X + Math.sin(th) * len, Y, Z - Math.cos(th) * len]);
  let dx = (bx - ax) * 2, dy = (by - ay) * 2; const l = Math.hypot(dx, dy) || 1; const L = Math.max(14, Math.min(34, l)); dx = (dx / l) * L; dy = (dy / l) * L;
  g.beginPath(); g.moveTo(ax * 2, ay * 2); g.lineTo(ax * 2 + dx, ay * 2 + dy); g.stroke();
  const ux = dx / L, uy = dy / L; g.beginPath(); g.moveTo(ax * 2 + dx, ay * 2 + dy); g.lineTo(ax * 2 + dx - ux * 7 - uy * 5, ay * 2 + dy - uy * 7 + ux * 5); g.lineTo(ax * 2 + dx - ux * 7 + uy * 5, ay * 2 + dy - uy * 7 - ux * 5); g.closePath(); g.fill();
}
PL.drawMap = (g, map, keepOut) => {
  g.clearRect(0, 0, W * 2, H * 2);
  g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(PL.LANE[0] * 2, 0, (PL.LANE[1] - PL.LANE[0]) * 2, H * 2);
  g.setLineDash([5, 4]); g.strokeStyle = '#e07a6f'; g.lineWidth = 2;
  for (const k of keepOut) g.strokeRect(k.x * 2 + 1, k.y * 2 + 1, k.w * 2 - 2, k.h * 2 - 2);
  g.setLineDash([]);
  const cam = map.cam;
  if (map.derived) {
    const { cls, arrows } = map.derived, img = g.getImageData(0, 0, W * 2, H * 2), D = img.data;
    for (let y = 0; y < H * 2; y++) for (let x = 0; x < W * 2; x++) {
      const c = cls[(y >> 1) * W + (x >> 1)]; if (!c) continue;
      const strong = c === 6 || c === 7, col = CLS_COL[c], p = (y * W * 2 + x) * 4, a = strong ? 0.95 : (x + y) % 6 === 0 ? 0.55 : 0.12;
      D[p] = D[p] * (1 - a) + parseInt(col.slice(1, 3), 16) * a; D[p + 1] = D[p + 1] * (1 - a) + parseInt(col.slice(3, 5), 16) * a; D[p + 2] = D[p + 2] * (1 - a) + parseInt(col.slice(5, 7), 16) * a; D[p + 3] = Math.max(D[p + 3], strong ? 255 : 150);
    }
    g.putImageData(img, 0, 0);
    for (const a of arrows) arrow(g, cam, a.X, a.Y, a.Z, a.yaw, 0.2, '#ffffff');
    if (!map.derived.geo) for (const rg of map.regions) if (rg.list.length) { const c = rg.list[Math.floor(rg.list.length / 2)]; arrow(g, cam, c.X, c.Y, c.Z, 0, 1, '#ffffff'); }
    return;
  }
  for (const rg of map.regions) {
    const col = COL[rg.kind]; g.strokeStyle = col; g.fillStyle = col + '30'; g.lineWidth = 2;
    const poly = (pts) => { g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x * 2, y * 2) : g.moveTo(x * 2, y * 2))); g.closePath(); g.fill(); g.stroke(); };
    if (rg.kind === 'floor') {
      const Xs = (Z) => (rg.sx ? rg.sx.map((sx) => ((sx - cam.vx) * Z) / cam.f) : rg.X);
      const [a, b] = Xs(rg.Z[0]), [c, d] = Xs(rg.Z[1]);
      poly([cam.project([a, rg.Y, rg.Z[0]]), cam.project([b, rg.Y, rg.Z[0]]), cam.project([d, rg.Y, rg.Z[1]]), cam.project([c, rg.Y, rg.Z[1]])]);
      const Zm = Math.sqrt(rg.Z[0] * rg.Z[1]), [e, f] = Xs(Zm);
      arrow(g, cam, (e + f) / 2, rg.Y, Zm, rg.yaw ?? 0, (f - e) * 0.3, '#ffffff');
    } else if (rg.kind === 'wall') {
      poly([[rg.sx[0], rg.sy[0] - 4], [rg.sx[1], rg.sy[0] - 4], [rg.sx[1], rg.sy[1]], [rg.sx[0], rg.sy[1]]]);
      const Zc = rg.Z; arrow(g, cam, ((rg.sx[0] + rg.sx[1]) / 2 - cam.vx) * Zc / cam.f, ((rg.sy[0] + rg.sy[1]) / 2 - cam.vy) * Zc / cam.f, Zc, 0, 1, '#ffffff');
    } else if (rg.kind === 'hang') {
      g.beginPath(); g.moveTo(rg.sx[0] * 2, rg.sy * 2); g.lineTo(rg.sx[1] * 2, rg.sy * 2); g.stroke();
      for (let x = rg.sx[0]; x <= rg.sx[1]; x += 12) { g.beginPath(); g.moveTo(x * 2, rg.sy * 2); g.lineTo(x * 2, rg.sy * 2 + 8); g.stroke(); }
    } else if (rg.kind === 'slots') {
      for (const [X, Y, Z] of rg.pts) { const [x, y] = cam.project([X, Y, Z]); g.fillRect(x * 2 - 5, y * 2 - 5, 10, 10); g.strokeRect(x * 2 - 5, y * 2 - 5, 10, 10); arrow(g, cam, X, Y, Z, rg.yaw ?? 0, 0.15, '#ffffff'); }
    } else if (rg.kind === 'ledge') {
      const [x0, y0] = cam.project([rg.X, rg.Y, rg.Z[0]]), [x1, y1] = cam.project([rg.X, rg.Y, rg.Z[1]]);
      g.beginPath(); g.moveTo(x0 * 2, y0 * 2); g.lineTo(x1 * 2, y1 * 2); g.stroke();
    }
  }
};
}
