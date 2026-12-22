// Props lab (the "Props" section): how a layer's props sit in a 3D set piece. This file is the shared kit:
// 3D prop forms and their ray-cast raster, cameras, scene maps and placement on them, contact shadows, and the four
// ways of drawing a shot (today's scatter; A drawn views on a hand map; B drawn views on a map read off the scene;
// C small 3D forms lit by the scene). Scene-specific numbers live in 10-maps.js, the props in 20-models.js.
// Spike code, this page only. Everything shared between the props files goes through window.PL.
{
const PL = (window.PL = { models: {}, ramps: {}, maps: {}, layerProps: {}, ideas: {}, errors: [], placed: {} });
window.PROPS_ERRORS = PL.errors;
const D2R = Math.PI / 180;
PL.LANE = [128, 172];

// ---- primitives ---------------------------------------------------------------------------------------------------
// Model space: centimetres; x right, y up, z away from the viewer (a model's front faces -z at yaw 0).
// Floor props stand on y = 0 centred on x = z = 0; wall props have their back on z = 0; hung props hang from y = 0.
const AXES = { x: [0, 2, 1], y: [1, 0, 2], z: [2, 0, 1] }; // extrusion axis, then the profile's (u, v) axes
const planesOfBox = (a, b) => [
  { n: [-1, 0, 0], d: -a[0] }, { n: [1, 0, 0], d: b[0] }, { n: [0, -1, 0], d: -a[1] },
  { n: [0, 1, 0], d: b[1] }, { n: [0, 0, -1], d: -a[2] }, { n: [0, 0, 1], d: b[2] },
];
const K = {
  // box from corner a to corner b
  box: (a, b, m, o = {}) => ({ t: 'pl', pl: planesOfBox(a, b), lo: a.slice(), hi: b.slice(), m, ...o }),
  // capped cylinder along an axis: centre c, radius r, half-length h
  cyl: (axis, c, r, h, m, o = {}) => {
    const k = AXES[axis][0], lo = c.map((v) => v - r), hi = c.map((v) => v + r); lo[k] = c[k] - h; hi[k] = c[k] + h;
    return { t: 'cyl', k, u: AXES[axis][1], v: AXES[axis][2], c, r, h, m, lo, hi, ...o };
  },
  sph: (c, r, m, o = {}) => ({ t: 'sph', c, r, m, lo: c.map((v) => v - r), hi: c.map((v) => v + r), ...o }),
  // capsule from a to b, radius r (rods, rims, chains, legs)
  cap: (a, b, r, m, o = {}) => ({ t: 'cap', a, b, r, m, lo: a.map((v, i) => Math.min(v, b[i]) - r), hi: a.map((v, i) => Math.max(v, b[i]) + r), ...o }),
  // a convex polygon (u, v) extruded along an axis from lo to hi: x → (z, y), y → (x, z), z → (x, y)
  prism: (axis, pts, lo, hi, m, o = {}) => {
    const [k, u, v] = AXES[axis], cu = pts.reduce((s, p) => s + p[0], 0) / pts.length, cv = pts.reduce((s, p) => s + p[1], 0) / pts.length, pl = [];
    for (let i = 0; i < pts.length; i++) {
      const [au, av] = pts[i], [bu, bv] = pts[(i + 1) % pts.length];
      let nu = bv - av, nv = -(bu - au);
      if (nu * (cu - au) + nv * (cv - av) > 0) { nu = -nu; nv = -nv; }
      const l = Math.hypot(nu, nv), n = [0, 0, 0]; n[u] = nu / l; n[v] = nv / l;
      pl.push({ n, d: (nu * au + nv * av) / l });
    }
    const n0 = [0, 0, 0], n1 = [0, 0, 0]; n0[k] = -1; n1[k] = 1; pl.push({ n: n0, d: -lo }, { n: n1, d: hi });
    const LO = [0, 0, 0], HI = [0, 0, 0]; LO[k] = lo; HI[k] = hi;
    LO[u] = Math.min(...pts.map((p) => p[0])); HI[u] = Math.max(...pts.map((p) => p[0]));
    LO[v] = Math.min(...pts.map((p) => p[1])); HI[v] = Math.max(...pts.map((p) => p[1]));
    return { t: 'pl', pl, lo: LO, hi: HI, m, ...o };
  },
  // a ring of capsules (handwheels, hoops, shackles): centre c, radius R, in the plane normal to axis, from a0 to a1
  ring: (axis, c, R, r, m, n = 12, a0 = 0, a1 = Math.PI * 2, o = {}) => {
    const [, u, v] = AXES[axis], out = [];
    for (let i = 0; i < n; i++) {
      const p = (k) => { const a = a0 + ((a1 - a0) * k) / n, q = c.slice(); q[u] += Math.cos(a) * R; q[v] += Math.sin(a) * R; return q; };
      out.push(K.cap(p(i), p(i + 1), r, m, o));
    }
    return out;
  },
};
PL.K = K;

// ray (o, d normalised) against one primitive, in model space: { t, n } or null
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function hitBounds(p, o, d) {
  let tn = -1e9, tf = 1e9;
  for (let k = 0; k < 3; k++) {
    if (Math.abs(d[k]) < 1e-12) { if (o[k] < p.lo[k] - 0.01 || o[k] > p.hi[k] + 0.01) return false; continue; }
    let t1 = (p.lo[k] - 0.01 - o[k]) / d[k], t2 = (p.hi[k] + 0.01 - o[k]) / d[k];
    if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
    if (t1 > tn) tn = t1; if (t2 < tf) tf = t2; if (tn > tf || tf < 0) return false;
  }
  return true;
}
function hitPrim(p, o, d) {
  if (!hitBounds(p, o, d)) return null;
  if (p.t === 'pl') {
    let tn = -Infinity, tf = Infinity, nn = null;
    for (const q of p.pl) {
      const den = dot(q.n, d), num = q.d - dot(q.n, o);
      if (Math.abs(den) < 1e-12) { if (num < 0) return null; continue; }
      const t = num / den;
      if (den < 0) { if (t > tn) { tn = t; nn = q.n; } } else if (t < tf) tf = t;
      if (tn > tf) return null;
    }
    return tn > 0 && nn ? { t: tn, n: nn } : null;
  }
  if (p.t === 'sph') {
    const oc = [o[0] - p.c[0], o[1] - p.c[1], o[2] - p.c[2]], b = dot(oc, d), h = b * b - (dot(oc, oc) - p.r * p.r);
    if (h < 0) return null;
    const t = -b - Math.sqrt(h); if (t <= 0) return null;
    return { t, n: [(o[0] + t * d[0] - p.c[0]) / p.r, (o[1] + t * d[1] - p.c[1]) / p.r, (o[2] + t * d[2] - p.c[2]) / p.r] };
  }
  if (p.t === 'cyl') {
    const { k, u, v, c, r, h } = p, ox = o[u] - c[u], oy = o[v] - c[v], dx = d[u], dy = d[v];
    let best = Infinity, n = null;
    const A = dx * dx + dy * dy;
    if (A > 1e-12) {
      const B = 2 * (ox * dx + oy * dy), C = ox * ox + oy * oy - r * r, disc = B * B - 4 * A * C;
      if (disc >= 0) {
        const t = (-B - Math.sqrt(disc)) / (2 * A), along = o[k] + t * d[k] - c[k];
        if (t > 0 && Math.abs(along) <= h) { best = t; n = [0, 0, 0]; n[u] = (ox + t * dx) / r; n[v] = (oy + t * dy) / r; }
      }
    }
    if (Math.abs(d[k]) > 1e-12) for (const s of [-1, 1]) {
      const t = (c[k] + s * h - o[k]) / d[k];
      if (t > 0 && t < best) { const a = ox + t * dx, b = oy + t * dy; if (a * a + b * b <= r * r) { best = t; n = [0, 0, 0]; n[k] = s; } }
    }
    return n ? { t: best, n } : null;
  }
  if (p.t === 'cap') {
    const { a, b, r } = p, ba = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], oa = [o[0] - a[0], o[1] - a[1], o[2] - a[2]];
    const baba = dot(ba, ba), bard = dot(ba, d), baoa = dot(ba, oa), rdoa = dot(d, oa), oaoa = dot(oa, oa);
    const A = baba - bard * bard, Bq = baba * rdoa - baoa * bard, C = baba * oaoa - baoa * baoa - r * r * baba;
    let best = Infinity, n = null;
    if (A > 1e-9) {
      const h = Bq * Bq - A * C;
      if (h >= 0) {
        const t = (-Bq - Math.sqrt(h)) / A, y = baoa + t * bard;
        if (t > 0 && y > 0 && y < baba) { best = t; n = [0, 1, 2].map((i) => (oa[i] + t * d[i] - (ba[i] * y) / baba) / r); }
      }
    }
    for (const e of [a, b]) { // the end caps: spheres
      const oc = [o[0] - e[0], o[1] - e[1], o[2] - e[2]], bb = dot(oc, d), h = bb * bb - (dot(oc, oc) - r * r);
      if (h < 0) continue;
      const t = -bb - Math.sqrt(h);
      if (t > 0 && t < best) { best = t; n = [0, 1, 2].map((i) => (o[i] + t * d[i] - e[i]) / r); }
    }
    return n ? { t: best, n } : null;
  }
  throw new Error('props: unknown primitive ' + p.t);
}

// ---- models ---------------------------------------------------------------------------------------------------------
// model(id, { name, layer, mount: 'floor' | 'wall' | 'hang', prims: [...], idea }) registers a prop form.
PL.model = (id, o) => {
  if (PL.models[id]) throw new Error('props: duplicate model ' + id);
  if (!['floor', 'wall', 'hang'].includes(o.mount)) throw new Error(`props: model ${id} has mount ${o.mount}`);
  const prims = o.prims.flat(2);
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const p of prims) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p.lo[k]); hi[k] = Math.max(hi[k], p.hi[k]); }
  const m = { id, ...o, prims, lo, hi };
  PL.models[id] = m; (PL.layerProps[o.layer] ??= []).push(id);
  return m;
};

// ---- cameras ---------------------------------------------------------------------------------------------------------
// World: X right, Y down, Z away from the eye. A pinhole at the origin (the scene's own one-point camera), or an
// orthographic camera pitched down a little (rule 5: front view with a hint of top), used to bake drawn views.
PL.pinhole = (vx, vy, f) => ({
  kind: 'pin', vx, vy, f,
  ray(x, y, o, d) { o[0] = o[1] = o[2] = 0; d[0] = (x - vx) / f; d[1] = (y - vy) / f; d[2] = 1; },
  project(w) { return [vx + (f * w[0]) / w[2], vy + (f * w[1]) / w[2]]; },
  depth(w) { return w[2]; },
  pxPer(w) { return f / w[2]; },                       // screen px per world unit at w
  yawTo(w) { return Math.atan2(-w[0], w[2]); },         // the yaw at which a prop at w faces the eye
});
PL.ortho = (cx, cy, k, pitchDeg) => {
  const p = pitchDeg * D2R, v = [0, Math.sin(p), Math.cos(p)], u = [0, Math.cos(p), -Math.sin(p)];
  return {
    kind: 'ortho', cx, cy, k,
    ray(x, y, o, d) { const a = (x - cx) * k, b = (y - cy) * k; o[0] = a; o[1] = b * u[1] - 1e4 * v[1]; o[2] = b * u[2] - 1e4 * v[2]; d[0] = v[0]; d[1] = v[1]; d[2] = v[2]; },
    project(w) { return [cx + w[0] / k, cy + (w[1] * u[1] + w[2] * u[2]) / k]; },
    depth(w) { return w[1] * v[1] + w[2] * v[2] + 1e4; },
    pxPer() { return 1 / k; },
    yawTo() { return 0; },
  };
};

// ---- raster ------------------------------------------------------------------------------------------------------------
// pose = { X, Y, Z, yaw (radians; 0 faces the eye, + turns the front to the right), s (world units per cm) }
function poseXf(pose) {
  const c = Math.cos(pose.yaw), s = Math.sin(pose.yaw), S = pose.s;
  return {
    toW: (p) => [pose.X + S * (p[0] * c - p[2] * s), pose.Y - S * p[1], pose.Z + S * (p[0] * s + p[2] * c)],
    toL(w, out) { const qx = (w[0] - pose.X) / S, qy = -(w[1] - pose.Y) / S, qz = (w[2] - pose.Z) / S; out[0] = qx * c + qz * s; out[1] = qy; out[2] = -qx * s + qz * c; },
    dirL(d, out) { const qx = d[0], qy = -d[1], qz = d[2]; out[0] = qx * c + qz * s; out[1] = qy; out[2] = -qx * s + qz * c; const l = Math.hypot(out[0], out[1], out[2]); out[0] /= l; out[1] /= l; out[2] /= l; },
    // a model-space normal as the engine wants it: x right, y down, z toward the viewer
    nE: (n) => { const wx = n[0] * c - n[2] * s, wz = n[0] * s + n[2] * c; return [wx, -n[1], -wz]; },
  };
}
PL.poseXf = poseXf;
// The screen box of a model at a pose: [x0, y0, x1, y1] (from its bounds' corners).
PL.screenBox = (m, pose, cam) => {
  const X = poseXf(pose); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const a of [m.lo[0], m.hi[0]]) for (const b of [m.lo[1], m.hi[1]]) for (const c of [m.lo[2], m.hi[2]]) {
    const [sx, sy] = cam.project(X.toW([a, b, c])); x0 = Math.min(x0, sx); y0 = Math.min(y0, sy); x1 = Math.max(x1, sx); y1 = Math.max(y1, sy);
  }
  return [Math.floor(x0) - 1, Math.floor(y0) - 1, Math.ceil(x1) + 1, Math.ceil(y1) + 1];
};
// Ray-cast a model into the pixels of box (clipped to w × h): cb(x, y, hit) with hit = { n (engine), m, t, s, z, lp }.
PL.raster = (m, pose, cam, w, h, cb) => {
  const X = poseXf(pose), b = PL.screenBox(m, pose, cam), o = [0, 0, 0], d = [0, 0, 0], ol = [0, 0, 0], dl = [0, 0, 0];
  for (let y = Math.max(0, b[1]); y < Math.min(h, b[3]); y++) for (let x = Math.max(0, b[0]); x < Math.min(w, b[2]); x++) {
    cam.ray(x + 0.5, y + 0.5, o, d); X.toL(o, ol); X.dirL(d, dl);
    let best = null, bp = null;
    for (const p of m.prims) { const r = hitPrim(p, ol, dl); if (r && (!best || r.t < best.t)) { best = r; bp = p; } }
    if (!best) continue;
    const lp = [ol[0] + best.t * dl[0], ol[1] + best.t * dl[1], ol[2] + best.t * dl[2]];
    let mat = bp.m, tone = bp.tone ?? 0;
    if (bp.tex) { const r = bp.tex(lp, best.n); if (r) { if (r.m) mat = r.m; if (r.t !== undefined) tone += r.t; } }
    cb(x, y, { n: X.nE(best.n), m: mat, t: tone, s: bp.spec ?? 0, z: cam.depth(X.toW(lp)), lp });
  }
};

// ---- drawn views (A and B): a model baked to a sprite at one of five views, lit from the top left like today's
// props (rule 4), three tones per material, 1 px outline in the darkest ink (rule 3). Stand-in: these views are baked
// from the same 3D forms as C, not hand-drawn with the Pen; in the game each view would be drawn by hand.
PL.VIEWS = [-90, -45, 0, 45, 90];
const bakes = new Map();
PL.compiledFor = (layer, mode) => {
  const key = layer + '|' + mode;
  if (!bakes.has(key)) bakes.set(key, compileRamps({ title: 'props ' + layer, mode, ramps: PL.ramps[layer] }));
  return bakes.get(key);
};
PL.bakeView = (m, viewDeg, k, mode) => {
  const key = `${m.id}|${viewDeg}|${k.toFixed(3)}|${mode}`;
  if (!bakes.has(key)) bakes.set(key, PL.sprite(m, viewDeg, k, mode));
  return bakes.get(key);
};
// one view, uncached (the turntable turns continuously)
PL.sprite = (m, viewDeg, k, mode) => {
  const R = PL.compiledFor(m.layer, mode), cam0 = PL.ortho(0, 0, k, 10), pose = { X: 0, Y: 0, Z: 0, yaw: viewDeg * D2R, s: 1 };
  const b = PL.screenBox(m, pose, cam0), w = b[2] - b[0] + 2, h = b[3] - b[1] + 2, cam = PL.ortho(-b[0] + 1, -b[1] + 1, k, 10);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d', { willReadFrequently: true }), img = g.createImageData(w, h), D = img.data;
  const L = [-0.55, -0.75, 0.6], ll = Math.hypot(...L);
  PL.raster(m, pose, cam, w, h, (x, y, hit) => {
    const rid = R.ids[hit.m]; if (rid === undefined) throw new Error(`props: ${m.id} uses unknown ramp ${hit.m}`);
    const I = 0.36 + 0.72 * Math.max(0, dot(hit.n, L) / ll), ramp = R.list[rid], n = ramp.length - 1;
    const c = ramp[Math.max(0, Math.min(n, Math.round((I * 0.9 + hit.t) * n)))], p = (y * w + x) * 4;
    D[p] = c[0]; D[p + 1] = c[1]; D[p + 2] = c[2]; D[p + 3] = 255;
  });
  outline(D, w, h, null);
  g.putImageData(img, 0, 0);
  const [ax, ay] = cam.project([0, 0, 0]);
  return { cv, ax: Math.round(ax), ay: Math.round(ay) };
};
// 1 px outline in black (both prototype palettes' darkest ink) on every pixel next to a solid one: on an RGBA buffer
// with alpha (sprites), or on a scene image given the prop mask.
function outline(D, w, h, mask) {
  const solid = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) solid[i] = mask ? mask[i] : D[i * 4 + 3] > 127 ? 1 : 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (solid[i]) continue;
    if ((x > 0 && solid[i - 1]) || (x < w - 1 && solid[i + 1]) || (y > 0 && solid[i - w]) || (y < h - 1 && solid[i + w])) { const p = i * 4; D[p] = D[p + 1] = D[p + 2] = 0; D[p + 3] = 255; }
  }
}
PL.outline = outline;

// ---- maps and placement ---------------------------------------------------------------------------------------------
// A map is { cam, s (world units per cm), regions: [...] }; a region yields candidate poses, each with the mounts it
// takes. Placement walks the regions in order, fills each up to its count, and keeps every prop out of the cursor lane,
// the scene's keepOut (moving parts over their whole travel), the frame edge and every other prop.
const rnd = (a, b) => hash2(a * 7 + 3, b * 13 + 5);
function shuffle(arr, seed) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(seed, i) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// candidates per region kind; each is { X, Y, Z, yaw, mount, region } (Y is where the prop's anchor sits)
function candidates(map, rg, ri) {
  const cam = map.cam, out = [], push = (X, Y, Z, yaw) => out.push({ X, Y, Z, yaw: (yaw ?? rg.yaw ?? 0) * D2R, mount: rg.kind === 'wall' || rg.kind === 'wallx' ? 'wall' : rg.kind === 'hang' ? 'hang' : 'floor', region: rg });
  const scr = (sx, sy, Z) => [((sx - cam.vx) * Z) / cam.f, ((sy - cam.vy) * Z) / cam.f];
  if (rg.kind === 'floor') {
    const rows = rg.rows ?? 6, cols = rg.cols ?? 9;
    // nearest rows first (a prop reads best near the eye), columns in a seeded order within each row
    for (let r = 0; r < rows; r++) {
      const z0 = rg.Z[0] + (rg.Z[1] - rg.Z[0]) * 0.06, z1 = rg.Z[1] - (rg.Z[1] - rg.Z[0]) * 0.03; // inset: deep props keep their feet in
      const Z = z0 * (z1 / z0) ** (rows > 1 ? r / (rows - 1) : 0);
      const [X0, X1] = rg.sx ? [scr(rg.sx[0], 0, Z)[0], scr(rg.sx[1], 0, Z)[0]] : rg.X;
      for (const c of shuffle([...Array(cols).keys()], ri * 17 + r)) push(X0 + ((X1 - X0) * (c + 0.5)) / cols, rg.Y, Z);
    }
    return out;
  } else if (rg.kind === 'wall') { // a wall facing the eye, at depth Z; screen rect sx × sy; Y is the prop's bottom
    for (let y = rg.sy[1]; y >= rg.sy[0]; y -= rg.step ?? 8) for (let x = rg.sx[0]; x <= rg.sx[1]; x += rg.step ?? 8) { const [X, Y] = scr(x, y, rg.Z); push(X, Y, rg.Z); }
  } else if (rg.kind === 'wallx') { // a wall facing across the hall, at X; Z range and Y range (bottoms)
    for (let k = 0; k < (rg.n * 4 || 8); k++) push(rg.X, rg.Y[0] + (rg.Y[1] - rg.Y[0]) * rnd(ri, k), rg.Z[0] + (rg.Z[1] - rg.Z[0]) * rnd(ri + 9, k));
  } else if (rg.kind === 'hang') {
    for (let x = rg.sx[0]; x <= rg.sx[1]; x += rg.step ?? 6) { const [X, Y] = scr(x, rg.sy, rg.Z); push(X, Y, rg.Z); }
  } else if (rg.kind === 'slots') {
    for (const [X, Y, Z] of rg.pts) push(X, Y, Z);
  } else if (rg.kind === 'ledge') { // a ledge along Z (a rail, a shelf) at X, Y
    const n = rg.count ?? 10; for (let k = 0; k < n; k++) push(rg.X, rg.Y, rg.Z[0] + ((rg.Z[1] - rg.Z[0]) * (k + 0.5)) / n);
  } else if (rg.kind === 'cands') {
    for (const c of rg.list) out.push({ ...c, region: rg });
  } else throw new Error('props: unknown region kind ' + rg.kind);
  return rg.ordered ? out : shuffle(out, ri * 31 + 7);
}
PL.candidates = candidates;
const hitRect = (b, r) => b[0] < r.x + r.w && r.x < b[2] && b[1] < r.y + r.h && r.y < b[3];
// place(map, layer, keepOut, opts) -> [{ m, pose, box, region }]
PL.place = (map, layer, keepOut, opts = {}) => {
  const ids = opts.ids ?? PL.layerProps[layer], used = new Map(ids.map((i) => [i, 0])), placed = [];
  map.regions.forEach((rg, ri) => {
    // the prop least used (in this region, then overall) gets the first spot that takes it, then the next prop
    const cands = candidates(map, rg, ri), here = new Map();
    for (let n = 0; n < (rg.n ?? 1); n++) {
      const order = ids.filter((i) => (!rg.only || rg.only.includes(i)))
        .sort((a, b) => (here.get(a) ?? 0) - (here.get(b) ?? 0) || used.get(a) - used.get(b) || rnd(ri * 5 + a.length, placed.length + a.charCodeAt(3)) - rnd(ri * 5 + b.length, placed.length + b.charCodeAt(3)));
      let done = false;
      for (const id of order) {
        const m = PL.models[id];
        for (const c of cands) {
          if (m.mount !== c.mount) continue;
          const pose = { X: c.X, Y: c.Y, Z: c.Z, yaw: c.yaw, s: map.s }, box = PL.screenBox(m, pose, map.cam);
          if (box[0] < 1 || box[1] < 0 || box[2] > W - 1 || box[3] > H) continue;
          if (box[0] < PL.LANE[1] && PL.LANE[0] < box[2]) continue;
          if (keepOut.some((k) => hitRect(box, k))) continue;
          if (placed.some((p) => box[0] < p.box[2] + 3 && p.box[0] < box[2] + 3 && box[1] < p.box[3] + 3 && p.box[1] < box[3] + 3)) continue;
          if (rg.fit && !rg.fit(m, pose, box)) continue;
          // a standing prop's footprint stays on its floor region (its corners at y = 0)
          if (rg.kind === 'floor' && !footOn(m, pose, rg, map)) continue;
          placed.push({ m, pose, box, region: rg }); used.set(id, used.get(id) + 1); here.set(id, (here.get(id) ?? 0) + 1);
          done = true; break;
        }
        if (done) break;
      }
      if (!done) break;
    }
  });
  return placed;
};
function footOn(m, pose, rg, map) {
  const X = poseXf(pose);
  for (const a of [m.lo[0], m.hi[0]]) for (const c of [m.lo[2], m.hi[2]]) {
    const w = X.toW([a, 0, c]);
    if (w[2] < rg.Z[0] - 1e-6 || w[2] > rg.Z[1] + 1e-6) return false;
    if (rg.X && (w[0] < rg.X[0] || w[0] > rg.X[1])) return false;
    if (rg.sx) { const sx = map.cam.project(w)[0]; if (sx < rg.sx[0] || sx > rg.sx[1]) return false; }
  }
  return true;
}

// ---- contact shadow -------------------------------------------------------------------------------------------------
// A standing prop darkens its footprint on the floor (an ellipse a little wider than its base, in the floor's own
// perspective); a wall prop darkens a rim on the wall below and to the right of its back (light from the upper left).
// Returned as tone offsets on scene pixels, applied before the light pass so the set piece's own ramps carry it.
PL.shadow = (p, cam, w, h) => {
  const { m, pose } = p, X = poseXf(pose), out = [], o = [0, 0, 0], d = [0, 0, 0], ol = [0, 0, 0], dl = [0, 0, 0];
  const cx = (m.lo[0] + m.hi[0]) / 2, cz = (m.lo[2] + m.hi[2]) / 2, rx = (m.hi[0] - m.lo[0]) * 0.62 + 2, rz = (m.hi[2] - m.lo[2]) * 0.7 + 2;
  const b = PL.screenBox(m, pose, cam), pad = 4;
  for (let y = Math.max(0, b[1] - pad); y < Math.min(h, b[3] + pad); y++) for (let x = Math.max(0, b[0] - pad); x < Math.min(w, b[2] + pad); x++) {
    cam.ray(x + 0.5, y + 0.5, o, d); X.toL(o, ol); X.dirL(d, dl);
    if (m.mount === 'floor') {
      if (Math.abs(dl[1]) < 1e-6) continue;
      const t = -ol[1] / dl[1]; if (t <= 0) continue;
      const lx = ol[0] + t * dl[0] - cx, lz = ol[2] + t * dl[2] - cz, e = (lx / rx) ** 2 + (lz / rz) ** 2;
      if (e < 1) out.push([y * w + x, e < 0.5 ? -0.4 : -0.2]);
    } else if (m.mount === 'wall') {
      if (Math.abs(dl[2]) < 1e-6) continue;
      const t = -ol[2] / dl[2]; if (t <= 0) continue;
      const lx = ol[0] + t * dl[0], ly = ol[1] + t * dl[1];
      if (lx > m.lo[0] - 1 && lx < m.hi[0] + 3 && ly > m.lo[1] - 4 && ly < m.hi[1] - 1) out.push([y * w + x, -0.22]);
    }
  }
  return out;
};

// ---- the four ways of drawing a shot ----------------------------------------------------------------------------------
// lab(id, method): 'today' (page.js's props pass as is), 'A' (drawn views on the hand map), 'B' (drawn views on the map
// read off the scene, 30-derive.js), 'C' (3D forms on the hand map, ray-cast into the set piece's own buffers before
// its light pass, so its light, haze, warm ramps and in-game dim reach them). draw(P, t, o) paints .cv (W*2 × H*2).
const FLAGS = STAGE.props.flags, FLAGS_GAME = FLAGS; // every shot here is the in-game pass: the set piece dimmed behind the props (S2)
PL.lab = (id, method, opts = {}) => {
  const sc = SCENES[id]; if (!sc) throw new Error(`props: no scene ${id}`);
  const out = document.createElement('canvas'); out.width = W * 2; out.height = H * 2;
  const go = out.getContext('2d'); go.imageSmoothingEnabled = false;
  if (method === 'today') {
    const r = makeRenderer(id);
    return { id, method, cv: out, sc, draw(P, t) { const ex = r.draw('props', P, t); go.clearRect(0, 0, W * 2, H * 2); go.drawImage(r.main, 0, 0, W * 2, H * 2); go.drawImage(r.fx, 0, 0); return { ex, placed: [] }; } };
  }
  const lay = sc.layer, scX = Object.create(sc);
  if (!PL.ramps[lay]) throw new Error(`props: no prop materials for layer ${lay} (PL.ramps.${lay} in props/layers/${lay}.js)`);
  // the scene's source ramps plus the props' own, compiled together at the page's colour depth (the page's renderer
  // may already have written dense ramps into sc; scX starts from the source so its prop colours are snapped too)
  scX._dense = false; scX.ramps = { ...(sc.rampsGame ?? sc.ramps), ...PL.ramps[lay] };
  // props are not dimmed in play (S2), unless opts.dimProps shows what dimming them with the room would do
  const dimTo = opts.dimProps ? (sc.s2?.default ?? S2_DIM) : 1;
  scX.s2 = { ...(sc.s2 ?? {}), ...Object.fromEntries(Object.keys(PL.ramps[lay]).filter((n) => !n.includes('~')).map((n) => [n, dimTo])) };
  const RC = compileRamps(scX), F = new Frame();
  const main = document.createElement('canvas'); main.width = W; main.height = H;
  const g = main.getContext('2d', { willReadFrequently: true }), img = g.createImageData(W, H);
  const fx = document.createElement('canvas'); fx.width = W * 2; fx.height = H * 2; const gf = fx.getContext('2d', { willReadFrequently: true });
  const mask = new Uint8Array(W * H), cache = new Map();
  const lab = {
    id, method, sc, scX, RC, F, cv: out, main, fx,
    // the render without props, for the derived map (B)
    bare(P) { RID = RC.ids; F.clear(); return sc.render(F, FLAGS, P, 0); },
    layout(P, ex) {
      const key = JSON.stringify(P) + JSON.stringify(opts);
      if (!cache.has(key)) {
        const map = opts.map ? opts.map(P, sc) : method === 'B' ? PL.derive(lab, P) : PL.maps[id](P, sc);
        let placed = opts.scatter ? PL.scatter(map, lay, ex.keepOut ?? []) : PL.place(map, lay, ex.keepOut ?? [], opts);
        // opts.fixedScale: every prop at the size it would have at depth fixedScale, wherever it stands (the control)
        if (opts.fixedScale) placed = placed.map((p) => ({ ...p, pose: { ...p.pose, s: (p.pose.s * p.pose.Z) / opts.fixedScale } }));
        const shadows = placed.flatMap((p) => PL.shadow(p, map.cam, W, H));
        let pix = null;
        if (method === 'C') { // the 3D forms' pixels: static, so cast once per shot
          pix = []; const zb = new Float64Array(W * H).fill(1e9);
          placed.forEach((p, pi) => PL.raster(p.m, p.pose, map.cam, W, H, (x, y, hit) => {
            const i = y * W + x;
            if (hit.z < zb[i]) { zb[i] = hit.z; pix.push({ i, pi, ...hit, depth: map.depthOf ? map.depthOf(hit.z) : 0.1 }); }
          }));
          // keep the nearest hit per pixel only
          const last = new Map(); for (const q of pix) if (q.z === zb[q.i]) last.set(q.i, q); pix = [...last.values()];
        }
        cache.set(key, { map, placed, shadows, pix, keepOut: ex.keepOut ?? [] });
      }
      return cache.get(key);
    },
    draw(P, t, o = {}, again = false) {
      RID = RC.ids; F.clear();
      const FLAGS = o.flags ?? FLAGS_GAME; // o.flags: the page's grade renders without the in-game dim
      const ex = sc.render(F, FLAGS, P, t), Lo = lab.layout(P, ex), sprites = method !== 'C';
      if (o.shadow !== false && !opts.scatter) for (const [i, dt] of Lo.shadows) F.tone[i] += dt;
      mask.fill(0);
      if (!sprites) for (const q of Lo.pix) {
        const i = q.i;
        if (!opts.scatter && ex.Zb && ex.Zb[i] && ex.Zb[i] < q.z * 0.999) continue; // the hall's own geometry is in front
        const rid = RC.ids[q.m]; if (rid === undefined) throw new Error(`props: unknown ramp ${q.m}`);
        F.nrm[i * 3] = q.n[0]; F.nrm[i * 3 + 1] = q.n[1]; F.nrm[i * 3 + 2] = q.n[2];
        F.ramp[i] = rid; F.tone[i] = q.t; F.spec[i] = q.s; F.depth[i] = q.depth; F.glow[i] = 0;
        if (ex.Zb) { ex.Zb[i] = q.z; ex.kind[i] = 0; }
        mask[i] = 1;
      }
      lightPass(F, FLAGS, ex.L); sc.post?.call(scX, F, FLAGS, P, t, ex);
      // a textured (three.js) take paints the room itself after this pass, and hands the props only a stand-in light: so
      // there the props are lit by the room as painted, measured around each prop on the previous frame (owner,
      // 2026-12-21: "make the props reflect lighting")
      const roomLit = !sprites && id.endsWith('3t') && !o.flat;
      if (!sprites) finish(F, mask, RC, PL.fill[lay] ?? 0.3, o.flat, roomLit && Lo.lit ? propLight(Lo, F) : null);
      ex.propMask = sprites ? null : mask; // a scene that paints every pixel in postSnap (a 3t take) leaves the props' pixels alone
      snap(F, img, RC, FLAGS, ex.L); kitTarget(F, RC.ids, scX.rampsGame ?? scX.ramps, o.shadow !== false && !opts.scatter ? Lo.shadows : null); try { sc.postSnap?.call(scX, img, FLAGS, P, t, ex, scX); } finally { kitTarget(null); }
      if (roomLit && Lo.lit) tintProps(Lo, img.data, mask);
      if (roomLit) {
        // props take the light measured on the frame before: fine while animating (12 fps), but a jump in time (a still,
        // a shot picked, a check) would light them from another moment, so it measures, then draws again
        const stale = !Lo.lit || !(Math.abs((t ?? 0) - Lo.litT) <= 0.25);
        Lo.lit = measureLight(Lo, img.data, mask); Lo.litT = t ?? 0;
        if (stale) { if (again) throw new Error(`props: ${id}: room light measured twice on one draw`); return lab.draw(P, t, o, true); }
      }
      if (!sprites && o.outline !== false) outline(img.data, W, H, mask);
      g.putImageData(img, 0, 0);
      if (sprites) for (const p of Lo.placed) {
        const cam = Lo.map.cam, w = PL.poseXf(p.pose).toW([0, 0, 0]), [sx, sy] = cam.project(w);
        const alpha = (p.pose.yaw - cam.yawTo(w)) / D2R, view = PL.VIEWS.reduce((a, v) => (Math.abs(v - alpha) < Math.abs(a - alpha) ? v : a), 0);
        const k = 1 / (cam.pxPer(w) * Lo.map.s), sp = PL.bakeView(p.m, view, k, sc.mode);
        g.drawImage(sp.cv, Math.round(sx - sp.ax), Math.round(sy - sp.ay));
      }
      gf.clearRect(0, 0, W * 2, H * 2); sc.fx?.call(scX, gf, FLAGS, P, t, ex);
      go.clearRect(0, 0, W * 2, H * 2); go.drawImage(main, 0, 0, W * 2, H * 2); go.drawImage(fx, 0, 0);
      PL.placed[`${id}|${method}${opts.tag ?? ''}`] = { placed: Lo.placed, keepOut: Lo.keepOut };
      return { ex, ...Lo };
    },
  };
  return lab;
};
// C's finish: after the scene's own light and flatten, a prop pixel keeps at least the layer's fill (so a prop in the
// dark still reads, S2) and sits on its step's centre (no stipple on flat faces).
// lit: per pixel, the room's light around that prop (propLight), for a textured take; it replaces the stand-in light and
// lowers the floor, so a prop in a lamp's pool is bright and one in the dark only just reads.
function finish(F, mask, RC, fill, flat, lit = null) {
  for (let i = 0; i < W * H; i++) {
    if (!mask[i]) continue;
    const rid = F.ramp[i], n = RC.list[rid].length - 1;
    let pos = Math.min(1, F.I[i] * 0.9 + F.tone[i]);
    if (flat) pos = 0.62 + F.tone[i];
    // the room's light measured as painted is low (0.05 to 0.4): a prop takes about 1.35 times it, shaded by its own form
    // (lit.shade: this pixel's stand-in light over the prop's brightest), and stops short of white (owner, 2026-12-21:
    // props looked like flat stickers, and too bright in a lamp's pool)
    if (lit) pos = Math.min(0.9, 0.03 + lit.lum[i] * 1.35 * (0.4 + 0.7 * lit.shade[i])) + F.tone[i];
    pos = Math.max(pos, (lit ? fill * 0.4 : fill) + F.tone[i] * 0.5);
    const k = Math.max(0, Math.min(n, Math.round(pos * n)));
    F.I[i] = (k / n - F.tone[i]) / 0.9;
  }
}
// The light around each placed prop, as painted: mean luminance of the room's pixels in a band to its left, right,
// above and below (the props' own pixels left out). A side with no room pixels (the frame's edge) takes the others' mean.
function measureLight(Lo, data, mask) {
  const box = new Map();
  for (const q of Lo.pix) {
    const x = q.i % W, y = (q.i - x) / W, b = box.get(q.pi);
    if (!b) box.set(q.pi, [x, y, x, y]); else { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
  }
  const lum = (x, y) => { const k = (y * W + x) * 4; return (0.2126 * data[k] + 0.7152 * data[k + 1] + 0.0722 * data[k + 2]) / 255; };
  const rgb = [0, 0, 0];
  const mean = (x0, y0, x1, y1) => {
    let s = 0, c = 0;
    for (let y = Math.max(0, y0); y <= Math.min(H - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) if (!mask[y * W + x]) {
      const k = (y * W + x) * 4; s += lum(x, y); c++; rgb[0] += data[k]; rgb[1] += data[k + 1]; rgb[2] += data[k + 2];
    }
    return c ? s / c : null;
  };
  const out = new Map();
  for (const [pi, [x0, y0, x1, y1]] of box) {
    rgb.fill(0);
    const pad = Math.max(4, Math.round(0.5 * Math.max(x1 - x0, y1 - y0)));
    const s = [mean(x0 - pad, y0, x0 - 1, y1), mean(x1 + 1, y0, x1 + pad, y1), mean(x0, y0 - pad, x1, y0 - 1), mean(x0, y1 + 1, x1, y1 + pad)];
    const known = s.filter((v) => v !== null);
    if (!known.length) throw new Error('props: a prop with no room pixels around it to measure its light');
    const avg = known.reduce((a, v) => a + v, 0) / known.length;
    const sum = rgb[0] + rgb[1] + rgb[2];
    if (!(sum > 0)) throw new Error('props: the room around a prop is pure black: no light colour to take');
    // the room's light colour around the prop, as a hue (sums to 3): the tint multiplies a prop pixel by it
    const hue = rgb.map((v) => (3 * v) / sum);
    out.set(pi, { box: [x0, y0, x1, y1], l: s[0] ?? avg, r: s[1] ?? avg, t: s[2] ?? avg, b: s[3] ?? avg, hue });
  }
  return out;
}
// Per prop pixel, the measured light blended across the prop (left to right and top to bottom), and the pixel's own
// shading: the stand-in light's I here over the brightest I on that prop, so a prop keeps its form under the room's light.
function propLight(Lo, F) {
  const lum = new Float32Array(W * H), shade = new Float32Array(W * H), top = new Map();
  for (const q of Lo.pix) top.set(q.pi, Math.max(top.get(q.pi) ?? 0, F.I[q.i]));
  for (const q of Lo.pix) {
    const m = Lo.lit.get(q.pi), [x0, y0, x1, y1] = m.box, x = q.i % W, y = (q.i - x) / W;
    const u = x1 > x0 ? (x - x0) / (x1 - x0) : 0.5, v = y1 > y0 ? (y - y0) / (y1 - y0) : 0.5;
    lum[q.i] = 0.5 * ((1 - u) * m.l + u * m.r) + 0.5 * ((1 - v) * m.t + v * m.b);
    const t = top.get(q.pi); shade[q.i] = t > 0 ? Math.max(0, Math.min(1, F.I[q.i] / t)) : 0.5;
  }
  return { lum, shade };
}
// The room's light colour on the props (owner, 2026-12-21: "props do not mirror room lighting"): each prop pixel is
// multiplied part-way by the hue measured around its prop, then snapped to the nearest colour already in the frame, so
// the props stay inside the palette the room is painted in.
const TINT = 0.75;
function tintProps(Lo, data, mask) {
  const seen = new Set(), pal = [];
  for (let i = 0; i < W * H; i++) {
    const k = i * 4, c = (data[k] << 16) | (data[k + 1] << 8) | data[k + 2];
    if (!seen.has(c)) { seen.add(c); pal.push([data[k], data[k + 1], data[k + 2]]); }
  }
  const memo = new Map();
  for (const q of Lo.pix) {
    if (!mask[q.i]) continue;
    const m = Lo.lit.get(q.pi); if (!m) throw new Error('props: a prop pixel with no measured light');
    const k = q.i * 4, want = [0, 1, 2].map((j) => data[k + j] * (1 - TINT + TINT * m.hue[j]));
    const key = want.map((v) => Math.round(v / 4)).join(',');
    let best = memo.get(key);
    if (!best) {
      let d = Infinity;
      for (const p of pal) { const e = (p[0] - want[0]) ** 2 + (p[1] - want[1]) ** 2 + (p[2] - want[2]) ** 2; if (e < d) { d = e; best = p; } }
      memo.set(key, best);
    }
    data[k] = best[0]; data[k + 1] = best[1]; data[k + 2] = best[2];
  }
}
// The control for the fixes: today's way of choosing spots (random in the frame, lane and keepOut kept clear) but
// with the 3D forms, so one picture can show what standing on surfaces changes.
PL.scatter = (map, layer, keepOut) => {
  const ids = PL.layerProps[layer], placed = [];
  for (let k = 0; placed.length < 7 && k < 600; k++) {
    const m = PL.models[ids[k % ids.length]], sx = 8 + hash2(k, 13) * (W - 16), sy = 20 + hash2(k, 29) * (H - 30), Z = map.scatterZ;
    const pose = { X: ((sx - map.cam.vx) * Z) / map.cam.f, Y: ((sy - map.cam.vy) * Z) / map.cam.f, Z, yaw: 0, s: map.s };
    const box = PL.screenBox(m, pose, map.cam);
    if (box[0] < 1 || box[1] < 0 || box[2] > W - 1 || box[3] > H) continue;
    if (box[0] < PL.LANE[1] && PL.LANE[0] < box[2]) continue;
    if (keepOut.some((r) => hitRect(box, r))) continue;
    if (placed.some((p) => box[0] < p.box[2] + 3 && p.box[0] < box[2] + 3 && box[1] < p.box[3] + 3 && p.box[1] < box[3] + 3)) continue;
    placed.push({ m, pose, box, region: { kind: 'scatter' } });
  }
  return placed;
};
PL.fill = {};
}
