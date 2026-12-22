// bus-fabric/d3d: the switch wall. A pump room below decks, seen square-on and a little from below: one great wall of
// iron plate where three cyan inlet pipes come in from the left, cross in an X over a through-line and meet a round
// valve body with a big handwheel (the switch); four magenta outlet pipes leave it and end at labelled hatches. Small lit
// floats ride the pipes (packets), a little water runs in the gutter at the foot of the wall, and a walkway of grating
// holds the props in pools from low wall lamps.
{
// LIGHT PLAN: no daylight. Six caged bulkhead lamps on the wall: three high (left, over the inlets; mid, over the X; one
// magenta-warm above the valve body, the brightest thing in the frame at x ~ 238), three low (two left, one right) that lay
// pools on the walkway where the props stand. The floats on the pipes are small lights of their own, cyan going in and
// magenta coming out. The wall is near black between lamps; pipes cast shadows on it. The lane (x 128-172) holds three
// plain pipes crossing in half light and a dim lit patch of plate; nothing there blinks. In the game pass (S2) the plate
// and iron step down, the lamps and floats keep their value.
const NE = SP_PAL['pcie-neon'], ink = NE.ink, cy = NE.cyan, mg = NE.magenta, wh = NE.white;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const fr = (v) => v - Math.floor(v);
const sstep = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
// ---- the room, metres. Wall coordinates: X right, Hh up from the walkway. World (camera at origin): x right, y DOWN, z away.
const ZW = 7.5, E = 1.5;                 // the wall's distance; the eye's height above the walkway
const ZS0 = 6.0, ZS1 = 6.75, GD = 0.28;   // the gutter: open water strip between the walkway and a ledge at the wall's foot, GD deep
const DEF = { vx: 125, vy: 104, f: 135, eye: E };
// pipes: a, b = [X, Hh] centre-line ends; r; dz = axis distance from the wall; c = 'c' inlet (cyan, flows A to B), 'm' outlet (magenta)
const HUB = { X: 5.0, H: 3.9, R: 1.0, zF: ZW - 1.35, zB: ZW - 0.35 };
const PIPES = [
  { id: 'I1', a: [-7.6, 6.2], b: [2.8, 6.2], r: 0.24, dz: 0.95, c: 'c' },
  { id: 'I1d', a: [2.8, 6.2], b: [4.3, 3.05], r: 0.24, dz: 0.95, c: 'c' },
  { id: 'I2', a: [-7.6, 3.9], b: [4.1, 3.9], r: 0.27, dz: 0.55, c: 'c' },
  { id: 'I3', a: [-7.6, 1.9], b: [2.8, 1.9], r: 0.24, dz: 0.75, c: 'c' },
  { id: 'I3d', a: [2.8, 1.9], b: [4.3, 4.75], r: 0.24, dz: 0.75, c: 'c' },
  { id: 'O1a', a: [5.7, 4.6], b: [6.7, 6.1], r: 0.21, dz: 0.7, c: 'm' },
  { id: 'O1b', a: [6.7, 6.1], b: [7.65, 6.1], r: 0.21, dz: 0.7, c: 'm' },
  { id: 'O2', a: [5.9, 3.9], b: [7.65, 3.9], r: 0.23, dz: 0.55, c: 'm' },
  { id: 'O3', a: [5.0, 3.0], b: [5.0, 2.15], r: 0.23, dz: 0.6, c: 'm' },
  { id: 'O4', a: [5.6, 3.2], b: [7.5, 2.05], r: 0.2, dz: 0.8, c: 'm' },
  { id: 'D1', a: [-2.6, 1.9], b: [-2.6, 1.35], r: 0.2, dz: 0.75, c: 'c' },
  { id: 'D2', a: [-6.2, 3.9], b: [-6.2, 4.95], r: 0.2, dz: 0.55, c: 'c' },
  { id: 'D3', a: [-4.7, 3.9], b: [-4.7, 3.45], r: 0.2, dz: 0.55, c: 'c' },
];
// hatches (doors in the wall): [x0, x1, h0, h1], n tally bars on the plate, colour of the status lamp
const HATCHES = [
  { x0: -3.4, x1: -1.8, h0: 0.25, h1: 1.35, n: 1, c: 'c' },
  { x0: -6.95, x1: -5.45, h0: 4.95, h1: 5.85, n: 2, c: 'c' },
  { x0: -5.5, x1: -3.9, h0: 2.15, h1: 3.45, n: 3, c: 'c' },
  { x0: 7.65, x1: 9.1, h0: 5.15, h1: 6.9, n: 1, c: 'm' },
  { x0: 7.65, x1: 9.1, h0: 2.95, h1: 4.55, n: 2, c: 'm' },
  { x0: 4.3, x1: 5.7, h0: 0.25, h1: 2.15, n: 3, c: 'm' },
  { x0: 6.9, x1: 8.4, h0: 0.25, h1: 2.05, n: 4, c: 'm' },
];
// caged bulkhead lamps on the wall: X, H, boss r, stand-off, light (I, R), warm
const LAMPS = [
  { X: -5.0, H: 5.3, r: 0.2, dz: 0.42, I: 1.25, R: 8, warm: 0 },
  { X: 3.4, H: 6.95, r: 0.2, dz: 0.42, I: 1.2, R: 8, warm: 0 },
  { X: 5.0, H: 5.85, r: 0.24, dz: 0.5, I: 1.6, R: 7.5, warm: 1 },
  { X: -5.7, H: 1.05, r: 0.18, dz: 0.4, I: 1.5, R: 6.5, warm: 0 },
  { X: -1.2, H: 1.05, r: 0.18, dz: 0.4, I: 1.3, R: 6.5, warm: 0 },
  { X: 6.3, H: 0.95, r: 0.18, dz: 0.4, I: 1.4, R: 6.5, warm: 0 },
];
// the packets: floats strapped to the pipes. Each path is a list of pipe ids end to end; n floats spread along it
const PATHS = [
  { ids: ['I1', 'I1d'], n: 3, c: 'c', off: 0.0 }, { ids: ['I2'], n: 3, c: 'c', off: 0.35 }, { ids: ['I3', 'I3d'], n: 3, c: 'c', off: 0.7 },
  { ids: ['O1a', 'O1b'], n: 1, c: 'm', off: 0.1 }, { ids: ['O2'], n: 1, c: 'm', off: 0.5 }, { ids: ['O3'], n: 1, c: 'm', off: 0.2 }, { ids: ['O4'], n: 1, c: 'm', off: 0.6 },
];
const SPEED = 0.4;
const pipeById = Object.fromEntries(PIPES.map((p) => [p.id, p]));
const plen = (p) => Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]);
// a float's place at time m: along its path's pipes
function floats(m) {
  const out = [];
  PATHS.forEach((P, k) => {
    const segs = P.ids.map((id) => pipeById[id]), L = segs.reduce((s, p) => s + plen(p), 0);
    for (let j = 0; j < P.n; j++) {
      const s = (((j + P.off) / P.n) * L + SPEED * m) % L;
      let acc = 0;
      for (const p of segs) {
        const l = plen(p);
        if (s <= acc + l) {
          const u = (s - acc) / l, ux = (p.b[0] - p.a[0]) / l, uh = (p.b[1] - p.a[1]) / l;
          // no floats in the cursor lane (X 0 to 2.8 at this camera): they fade out over half a metre either side
          const X0 = p.a[0] + (p.b[0] - p.a[0]) * u, edge = X0 <= 0 ? Math.min(1, -X0 / 0.5) : X0 >= 2.8 ? Math.min(1, (X0 - 2.8) / 0.5) : 0;
          const fade = Math.min(1, s / 0.5, (L - s) / 0.5, edge);
          out.push({ X: p.a[0] + (p.b[0] - p.a[0]) * u, H: p.a[1] + (p.b[1] - p.a[1]) * u, dz: p.dz - p.r - 0.1, ux, uh, c: P.c, fade, k: k * 10 + j });
          break;
        }
        acc += l;
      }
    }
  });
  return out;
}
const WHEEL = { r: 1.0, zw: HUB.zF - 0.15, spokes: 4 };
const wheelAng = (m) => -m * 0.18;
// ---- geometry for the ray caster (world: x right, y down, z away) --------------------------------------------------------
const Pw = (X, Hh, dz) => [X, E - Hh, ZW - dz];
const mkCyl = (A, B, r, extra) => { // A, B world points
  const d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], l = Math.hypot(...d);
  return { P0: A, u: [d[0] / l, d[1] / l, d[2] / l], l, r, ...extra };
};
const CYLS = PIPES.map((p) => mkCyl(Pw(p.a[0], p.a[1], p.dz), Pw(p.b[0], p.b[1], p.dz), p.r, { mat: p.c === 'c' ? 'pipec' : 'pipem', pipe: p }));
// stems (brackets) from the wall to a pipe, every 2.4 m along the long runs
const STEMS = [];
for (const p of PIPES) {
  const l = plen(p); if (l < 1.6) continue;
  for (let s = 1.0; s < l - 0.6; s += 2.4) {
    const u = s / l, X = p.a[0] + (p.b[0] - p.a[0]) * u, Hh = p.a[1] + (p.b[1] - p.a[1]) * u;
    if (X > -0.5 && X < 2.7 && p.id.startsWith('I') && !p.id.endsWith('d')) continue; // clear lane
    STEMS.push(mkCyl([X, E - Hh, ZW], [X, E - Hh, ZW - p.dz + p.r * 0.5], 0.05, { mat: 'iron' }));
  }
}
const JOINTS = []; // spheres at pipe ends that meet another pipe
for (const p of PIPES) for (const e of [p.a, p.b]) {
  if (Math.abs(e[0]) > 7) continue;
  JOINTS.push({ c: Pw(e[0], e[1], p.dz), r: p.r * 1.22, mat: p.c === 'c' ? 'pipec' : 'pipem' });
}
// ray vs a finite cylinder (open ends), from o along d (not unit): nearest t > eps
function cylHit(o, d, C, eps = 0.01) {
  const { P0, u, r, l } = C;
  const dd = d[0] * u[0] + d[1] * u[1] + d[2] * u[2];
  const ox = o[0] - P0[0], oy = o[1] - P0[1], oz = o[2] - P0[2], od = ox * u[0] + oy * u[1] + oz * u[2];
  const wx = d[0] - dd * u[0], wy = d[1] - dd * u[1], wz = d[2] - dd * u[2];
  const qx = ox - od * u[0], qy = oy - od * u[1], qz = oz - od * u[2];
  const A = wx * wx + wy * wy + wz * wz; if (A < 1e-9) return -1;
  const B = 2 * (qx * wx + qy * wy + qz * wz), Cc = qx * qx + qy * qy + qz * qz - r * r, D = B * B - 4 * A * Cc; if (D < 0) return -1;
  const t = (-B - Math.sqrt(D)) / (2 * A); if (t < eps) return -1;
  const s = od + t * dd; if (s < 0 || s > l) return -1;
  return t;
}
function sphHit(o, d, S, eps = 0.01) {
  const ox = o[0] - S.c[0], oy = o[1] - S.c[1], oz = o[2] - S.c[2];
  const A = d[0] * d[0] + d[1] * d[1] + d[2] * d[2], B = 2 * (ox * d[0] + oy * d[1] + oz * d[2]), C = ox * ox + oy * oy + oz * oz - S.r * S.r, D = B * B - 4 * A * C;
  if (D < 0) return -1; const t = (-B - Math.sqrt(D)) / (2 * A); return t < eps ? -1 : t;
}
// z-axis cylinder (hub body, lamp bosses): centre world x, y; z from zF (near) to zB (far); returns {t, kind: 'side'|'face', n}
function zCylHit(a, b, cx, cy, R, zF, zB) {
  let best = null;
  const A = a * a + b * b, B = -2 * (a * cx + b * cy), C = cx * cx + cy * cy - R * R, D = B * B - 4 * A * C;
  if (D > 0) { const t = (-B - Math.sqrt(D)) / (2 * A); if (t >= zF && t <= zB) best = { t, kind: 'side', n: [(a * t - cx) / R, (b * t - cy) / R, 0] }; }
  const x = a * zF, y = b * zF; if (Math.hypot(x - cx, y - cy) < R && (!best || zF < best.t)) best = { t: zF, kind: 'face', n: [0, 0, -1], rho: Math.hypot(x - cx, y - cy) / R, x: x - cx, y: y - cy };
  return best;
}
// ---- hatches and the wall, in wall coordinates --------------------------------------------------------------------------------
function hatchPix(X, Hh, m) {
  for (let k = 0; k < HATCHES.length; k++) {
    const q = HATCHES[k], e = Math.min(X - q.x0, q.x1 - X, Hh - q.h0, q.h1 - Hh);
    if (e < 0) continue;
    if (e < 0.1) return { r: 'iron', t: e < 0.03 ? -0.2 : 0.14, n: e < 0.1 ? [0, 0, -1] : null };
    const w = q.x1 - q.x0, h = q.h1 - q.h0, u = (X - q.x0) / w, v = (Hh - q.h0) / h;
    const lamp = q.c === 'm' ? 'lampm' : 'lampc';
    // status lamp, bottom left corner of the door
    if (Math.hypot((X - q.x0 - 0.3) * 1, Hh - q.h0 - 0.28) < 0.1) return { r: lamp, t: 0, g: 0.7 };
    if (Math.hypot(X - q.x0 - 0.3, Hh - q.h0 - 0.28) < 0.16) return { r: 'iron', t: 0.15 };
    // name plate across the top, with n tally bars
    if (v > 0.74 && v < 0.93 && u > 0.12 && u < 0.88) {
      const pu = (u - 0.12) / 0.76, bar = Math.floor(pu * (q.n * 2 + 1)), onb = bar % 2 === 1 && Math.abs(fr(pu * (q.n * 2 + 1)) - 0.5) < 0.3;
      return { r: 'nameplate', t: onb && v > 0.78 && v < 0.89 ? -0.42 : 0.04 };
    }
    // dogs on the right edge: three iron lugs
    for (const dv of [0.2, 0.45, 0.62]) if (u > 0.86 && Math.abs(v - dv) < 0.05) return { r: 'iron', t: 0.2 };
    // panel seams
    if (Math.abs(u - 0.5) < 0.012 || Math.abs(fr(v * 2.4) - 0.5) > 0.485) return { r: 'hull', t: -0.32 };
    // rivets
    if (fr(X * 4) < 0.1 && (Math.abs(u - 0.06) < 0.05 || Math.abs(u - 0.94) < 0.05) && fr(Hh * 4) < 0.1) return { r: 'iron', t: 0.2 };
    return { r: 'hull', t: -0.1 + (hash2(k, Math.floor(v * 8)) - 0.5) * 0.08 };
  }
  return null;
}
function wallMat(X, Hh, tex) {
  const hx = hatchPix(X, Hh, 0);
  if (hx) return hx;
  // riveted plate: 1.5 m wide, 0.9 m high, staggered; a lit lip over each seam and a dark line under it
  const v = Hh / 0.9, u = (X + 20) / 1.5 + (Math.floor(v) & 1) * 0.5, fu = fr(u), fv = fr(v), cu = Math.floor(u), cv = Math.floor(v);
  let t = -0.12 + (hash2(cu, cv) - 0.5) * 0.14;
  if (fv < 0.03) t -= 0.26; else if (fv < 0.055) t += 0.1; else if (fu < 0.018) t -= 0.2;
  else if (tex) {
    if ((fv < 0.14 || fv > 0.88) && fr(X * 5) < 0.12) t += 0.14; // rivet rows
    t += (vnoise(X * 1.6, Hh * 1.3) - 0.5) * 0.12;
  }
  if (tex && Hh < 0.9) t -= 0.14 * (1 - Hh / 0.9);                // the wet foot of the wall
  if (tex && Hh < 0.9 && Hh > 0.82) t += 0.12;                      // a tide mark
  return { r: 'wall', t };
}
// ---- one view ray -----------------------------------------------------------------------------------------------------------
const EPS = 0.02;
function trace(a, b, tex, withDyn) {
  const d = [a, b, 1];
  let best = ZW + 0.01, hit = { kind: 'wall', t: ZW };
  const take = (t, h) => { if (t < best) { best = t; hit = { t, ...h }; } };
  if (b > 0) {
    const Zf = E / b;
    if (Zf < ZS0) take(Zf, { kind: 'floor', n: [0, -1, 0] });
    else if (Zf < ZS1) {
      const Zw = (E + GD) / b;
      if (Zw <= ZS1) take(Zw, { kind: 'water', n: [0, -1, 0] }); else take(ZS1, { kind: 'lip', n: [0, 0, -1] });
    } else if (Zf < ZW) take(Zf, { kind: 'ledge', n: [0, -1, 0] });
  }
  for (const C of CYLS) { const t = cylHit([0, 0, 0], d, C); if (t > 0 && t < best) { const P = [a * t, b * t, t], s = (P[0] - C.P0[0]) * C.u[0] + (P[1] - C.P0[1]) * C.u[1] + (P[2] - C.P0[2]) * C.u[2]; take(t, { kind: 'pipe', C, s, P }); } }
  for (const C of STEMS) { const t = cylHit([0, 0, 0], d, C); if (t > 0 && t < best) take(t, { kind: 'stem', C, P: [a * t, b * t, t] }); }
  for (const S of JOINTS) { const t = sphHit([0, 0, 0], d, S); if (t > 0 && t < best) take(t, { kind: 'joint', S, P: [a * t, b * t, t] }); }
  { const hb = zCylHit(a, b, HUB.X, E - HUB.H, HUB.R, HUB.zF, HUB.zB); if (hb && hb.t < best) take(hb.t, { kind: 'hub' + hb.kind, hb, n: hb.n }); }
  { const hb = zCylHit(a, b, HUB.X, E - HUB.H, HUB.R * 1.14, HUB.zF + 0.5, HUB.zF + 0.62); if (hb && hb.t < best) take(hb.t, { kind: 'hubring' + hb.kind, hb, n: hb.n }); } // the flange
  { const hb = zCylHit(a, b, HUB.X, E - HUB.H, 0.3, HUB.zF - 0.18, HUB.zF + 0.5); if (hb && hb.t < best) take(hb.t, { kind: 'boss' + hb.kind, hb, n: hb.n }); }
  LAMPS.forEach((L, k) => { const hb = zCylHit(a, b, L.X, E - L.H, L.r, ZW - L.dz - 0.1, ZW - 0.05); if (hb && hb.t < best) take(hb.t, { kind: 'lamp' + hb.kind, hb, n: hb.n, L }); });
  if (withDyn) { // the wheel, face-on at WHEEL.zw
    const t = WHEEL.zw, x = a * t - HUB.X, y = b * t - (E - HUB.H), rho = Math.hypot(x, y);
    if (rho < WHEEL.r + 0.2 && t < best) {
      const ang = Math.atan2(y, x) - withDyn.ang, rim = Math.abs(rho - WHEEL.r) < 0.16, hub = rho < 0.38;
      let n = null;
      if (rim) { const uu = (rho - WHEEL.r) / 0.16; n = [x / rho * uu * 0.8, y / rho * uu * 0.8, -Math.sqrt(1 - Math.min(1, uu * uu * 0.64))]; }
      else if (hub) n = [x / 0.38 * 0.6, y / 0.38 * 0.6, -0.8];
      else if (rho < WHEEL.r) {
        const sp = (Math.PI * 2) / WHEEL.spokes, k = Math.round(ang / sp), da = ang - k * sp, off = Math.sin(da) * rho;
        if (Math.abs(off) < 0.09) { const px = Math.cos(k * sp + withDyn.ang + Math.PI / 2), py = Math.sin(k * sp + withDyn.ang + Math.PI / 2); n = [px * (off / 0.09) * 0.7 * Math.sign(1), py * (off / 0.09) * 0.7, -0.7]; }
      }
      if (n) take(t, { kind: 'wheel', n, rho });
    }
  }
  return { ...hit, a, b, t: best, P: hit.P || [a * best, b * best, best] };
}
// ---- surface and light ------------------------------------------------------------------------------------------------------
const lampW = LAMPS.map((L) => ({ p: Pw(L.X, L.H, L.dz), I: L.I, R: L.R, warm: L.warm }));
// does a pipe or the hub stand between the point P and a lamp?
function shadowed(P, Lp, skip) {
  const d = [Lp[0] - P[0], Lp[1] - P[1], Lp[2] - P[2]];
  for (const C of CYLS) { if (C === skip) continue; const t = cylHit(P, d, C, 0.02); if (t > 0 && t < 0.98) return true; }
  const hb = (() => { // the hub body as a z-cylinder
    const A = d[0] * d[0] + d[1] * d[1]; if (A < 1e-9) return false;
    const ox = P[0] - HUB.X, oy = P[1] - (E - HUB.H), B = 2 * (ox * d[0] + oy * d[1]), C = ox * ox + oy * oy - HUB.R * HUB.R, D = B * B - 4 * A * C; if (D < 0) return false;
    const t = (-B - Math.sqrt(D)) / (2 * A); if (t < 0.02 || t > 0.98) return false; const z = P[2] + d[2] * t; return z > HUB.zF && z < HUB.zB;
  })();
  return hb;
}
function shade(P, n, kind, skip, extra) {
  let I = 0.09, W = 0;
  for (let k = 0; k < lampW.length; k++) {
    const L = lampW[k], dx = L.p[0] - P[0], dy = L.p[1] - P[1], dz = L.p[2] - P[2], dd = Math.hypot(dx, dy, dz);
    if (dd > L.R) continue;
    let c = 1.6 * L.I * (1 - dd / L.R) ** 2 * Math.max(0, (n[0] * dx + n[1] * dy + n[2] * dz) / dd);
    if (c < 0.02) continue;
    if ((kind === 'wall' || kind === 'floor' || kind === 'ledge' || kind === 'hatch') && shadowed(P, L.p, skip)) c *= 0.12;
    I += c; if (L.warm) W += c;
  }
  return { I, warm: I > 0 ? W / I : 0 };
}
const N = W * H;
const CACHE = new Map();
const pxOf = (P, X, Hh, Z) => [P.vx + (P.f * X) / Z, P.vy + (P.f * (P.eye - Hh)) / Z];
// pipe surface: paint with flange rings, a flow chevron and wear
function pipeMat(h, tex) {
  const C = h.C, p = C.pipe, s = h.s, P = h.P;
  const rx = P[0] - C.P0[0] - s * C.u[0], ry = P[1] - C.P0[1] - s * C.u[1], rz = P[2] - C.P0[2] - s * C.u[2];
  const n = [rx / C.r, ry / C.r, rz / C.r];
  // the in-plane perpendicular to the axis, for the "across" coordinate (-1 .. 1 over the visible half)
  const across = n[0] * -C.u[1] + n[1] * C.u[0];
  let t = -0.02 + (hash2(Math.floor(s * 3), p.id.charCodeAt(1) + p.id.length) - 0.5) * 0.12;
  if (tex) t += (vnoise(s * 1.7 + p.a[0], across * 2 + p.a[1]) - 0.5) * 0.12;
  const ring = fr((s + 0.4) / 2.4);
  let r = C.mat;
  if (ring < 0.05) { t += 0.2; } else if (ring > 0.05 && ring < 0.08) t -= 0.22; // flange band: a lit lip, a dark line
  // flow chevron: a white >, pointing the way the packets travel
  const sc = fr((s - 0.9) / 3.2) * 3.2, ch = 0.65 - Math.abs(across) * 0.55;
  if (plen(p) > 2.6 && Math.abs(across) < 0.7 && Math.abs(sc - ch) < 0.075) { r = 'iron'; t = 0.35; }
  return { r, t, n };
}
function lampMat(h) {
  const hb = h.hb;
  if (h.kind === 'lampface') { const rho = hb.rho; return { r: rho < 0.62 && fr((Math.atan2(hb.y, hb.x) / Math.PI) * 2 + 0.25) > 0.18 ? 'lamp' : 'iron', t: rho < 0.62 ? 0.1 : 0.0, g: rho < 0.62 && fr((Math.atan2(hb.y, hb.x) / Math.PI) * 2 + 0.25) > 0.18 ? 0.95 : 0, n: [0, 0, -1] }; }
  return { r: 'iron', t: -0.05, n: h.n };
}
function surf(h, tex, m) {
  const P = h.P;
  switch (h.kind) {
    case 'wall': {
      const X = P[0], Hh = E - P[1], q = wallMat(X, Hh, tex), nn = [0, 0, -1];
      if (q.n === null) nn[2] = -0.9; // frame bevel: tilt a little
      return { r: q.r, t: q.t, g: q.g || 0, n: nn, kd: q.r === 'wall' ? 'wall' : 'hatch', P: [X, P[1], ZW] };
    }
    case 'floor': {
      // grating: bars along x every 0.12 m, slits between, cross bars every 0.6 m
      const u = fr(P[0] / 0.12), v = fr(P[2] / 0.6), slit = u > 0.55 && v > 0.12 && v < 0.94;
      const plate = Math.floor(P[2] / 1.2) + Math.floor(P[0] / 1.5);
      let t = -0.05 + (hash2(plate, 5) - 0.5) * 0.1; if (slit) t = -0.5; else if (v < 0.06) t += 0.1;
      if (tex) t += (vnoise(P[0] * 2, P[2] * 3) - 0.5) * 0.08;
      return { r: 'grate', t, g: 0, n: [0, -1, 0], kd: 'floor' };
    }
    case 'ledge': { const u = fr(P[0] / 1.5), t = -0.2 + (hash2(Math.floor(P[0] / 1.5), 4) - 0.5) * 0.1 - (u < 0.02 ? 0.2 : 0); return { r: 'hull', t, g: 0, n: [0, -1, 0], kd: 'ledge' }; }
    case 'lip': return { r: 'iron', t: -0.15 + (fr(P[0] / 1.5) < 0.02 ? -0.2 : 0), g: 0, n: [0, 0, -1], kd: 'lip' };
    case 'water': {
      const t = -0.1 + (tex ? (vnoise(P[0] * 2 - m * 0.5, P[2] * 3) - 0.5) * 0.12 : 0);
      return { r: 'water', t, g: 0, n: [0, -1, 0], kd: 'water' };
    }
    case 'pipe': { const q = pipeMat(h, tex); return { r: q.r, t: q.t, g: 0, n: q.n, kd: 'pipe', spec: 0.5 }; }
    case 'stem': { const C = h.C, s = 0, n = [(P[0] - C.P0[0]), (P[1] - C.P0[1]), 0]; const l = Math.hypot(n[0], n[1]) || 1; return { r: 'iron', t: -0.1, g: 0, n: [n[0] / l, n[1] / l, 0], kd: 'pipe' }; }
    case 'joint': { const n = [(P[0] - h.S.c[0]) / h.S.r, (P[1] - h.S.c[1]) / h.S.r, (P[2] - h.S.c[2]) / h.S.r]; return { r: h.S.mat, t: 0.1 + (tex ? (vnoise(P[0] * 4, P[1] * 4) - 0.5) * 0.1 : 0), g: 0, n, kd: 'pipe', spec: 0.4 }; }
    case 'hubside': return { r: 'iron', t: -0.12 + (fr(P[2] / 0.18) < 0.06 ? 0.15 : 0), g: 0, n: h.n, kd: 'pipe' };
    case 'hubring': case 'hubringside': case 'hubringface': return { r: 'iron', t: 0.05, g: 0, n: h.n, kd: 'pipe' };
    case 'hubface': {
      const hb = h.hb, rho = hb.rho, ang = Math.atan2(hb.y, hb.x), n = [0, 0, -1];
      let r = 'pipem', t = -0.05;
      if (rho > 0.88) { r = 'iron'; t = 0.0; if (Math.abs(fr(ang / (Math.PI / 6) + 0.5) - 0.5) < 0.12 && rho > 0.9 && rho < 0.98) t = 0.3; }  // bolts round the rim
      else if (rho > 0.84) { r = 'iron'; t = -0.25; }
      else if (rho > 0.18 && rho < 0.8) {   // a dial plate in the face: ticks round it
        const tk = Math.abs(fr(ang / (Math.PI / 12) + 0.5) - 0.5) < 0.1 && rho > 0.55 && rho < 0.75;
        if (tk) { r = 'nameplate'; t = 0.1; } else { r = 'hull'; t = -0.25 + (tex ? (vnoise(hb.x * 5, hb.y * 5) - 0.5) * 0.1 : 0); }
      }
      return { r, t, g: 0, n, kd: 'pipe' };
    }
    case 'bossside': return { r: 'iron', t: 0.1, g: 0, n: h.n, kd: 'pipe' };
    case 'bossface': return { r: 'iron', t: 0.2, g: 0, n: [0, 0, -1], kd: 'pipe' };
    case 'lampface': case 'lampside': { const q = lampMat(h); return { ...q, kd: 'pipe' }; }
    case 'wheel': return { r: 'iron', t: 0.2, g: 0, n: h.n, kd: 'pipe', spec: 0.6 };
  }
  throw new Error('unknown kind ' + h.kind);
}
function pixel(F, x, y, P, tex, light, m, dyn, out, i) {
  const a = (x + 0.5 - P.vx) / P.f, b = (y + 0.5 - P.vy) / P.f;
  const h = trace(a, b, tex, dyn);
  const q = surf(h, tex, m), world = [a * h.t, b * h.t, h.t];
  let I, warm = 0;
  if (q.g > 0.5 && q.r.startsWith('lamp')) { I = 0.5; }
  else { const s = shade(h.kind === 'wall' ? q.P : world, q.n, q.kd, h.C, null); I = s.I; warm = s.warm; }
  // haze toward the far wall is mild; the dark sinks the rest
  out.ramp[i] = RID[q.r]; out.tone[i] = q.t; out.glow[i] = q.g || 0; out.glowR[i] = q.g ? RID[q.r] : 0;
  out.nrm[i * 3] = q.n[0]; out.nrm[i * 3 + 1] = q.n[1]; out.nrm[i * 3 + 2] = -q.n[2];
  out.depth[i] = clamp(h.t / ZW, 0, 1); out.spec[i] = q.spec || 0; out.I[i] = I; out.warm[i] = warm;
}
function build(F, flags, P) {
  const key = JSON.stringify(P) + (flags.tex ? 'T' : '') + (flags.light ? 'L' : '');
  let c = CACHE.get(key); if (c) return c;
  c = { ramp: new Int16Array(N), tone: new Float32Array(N), glow: new Float32Array(N), glowR: new Int16Array(N), nrm: new Float32Array(N * 3), depth: new Float32Array(N), spec: new Float32Array(N), I: new Float32Array(N), warm: new Float32Array(N), wet: [] };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; pixel(F, x, y, P, flags.tex, flags.light, 0, null, c, i);
    if (c.ramp[i] === RID.water) c.wet.push(i);
  }
  if (CACHE.size > 8) CACHE.clear();
  CACHE.set(key, c); return c;
}
const hubPx = (P) => { const [x, y] = pxOf(P, HUB.X, HUB.H, WHEEL.zw); return { x, y, r: (P.f * (WHEEL.r + 0.15)) / WHEEL.zw }; };
const rd = (t, a, b) => vnoise(a, b + t);
function render(F, flags, P0, t) {
  const P = { ...DEF, ...P0 };
  const m = flags.motion ? t : 0, c = build(F, flags, P);
  F.ramp.set(c.ramp); F.tone.set(c.tone); F.glow.set(c.glow); F.glowR.set(c.glowR); F.nrm.set(c.nrm); F.depth.set(c.depth); F.spec.set(c.spec);
  const dyn = { ang: wheelAng(m) }, hp = hubPx(P), x0 = Math.max(0, Math.floor(hp.x - hp.r)), x1 = Math.min(W - 1, Math.ceil(hp.x + hp.r)), y0 = Math.max(0, Math.floor(hp.y - hp.r)), y1 = Math.min(H - 1, Math.ceil(hp.y + hp.r));
  const ex = { c, P, wheel: [], caps: [], x0, x1, y0, y1 };
  const out = { ramp: F.ramp, tone: F.tone, glow: F.glow, glowR: F.glowR, nrm: F.nrm, depth: F.depth, spec: F.spec, I: new Float32Array(N), warm: new Float32Array(N) };
  // the wheel's box is redrawn every frame (it turns); its light goes to ex.dynI
  ex.dynI = new Map();
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const i = y * W + x; pixel(F, x, y, P, flags.tex, flags.light, m, dyn, out, i); ex.dynI.set(i, [out.I[i], out.warm[i]]);
  }
  // the floats: small capsules strapped on the pipes, each its own light
  const caps = floats(m).filter((q) => q.fade >= 0.05);
  for (const q of caps) {
    const Z = ZW - q.dz, [cx, cy] = pxOf(P, q.X, q.H, Z), len = (P.f * 0.3) / Z, wid = (P.f * 0.12) / Z, sc = q.fade;
    const ex2 = q.ux * len * sc, ey2 = -q.uh * len * sc, inLane = sstep(-0.9, -0.1, q.X) * (1 - sstep(2.3, 3.1, q.X)); // dim in the lane
    const glow = 0.95 * (1 - 0.75 * inLane);
    const rr = wid * sc + 0.4, lx = Math.hypot(ex2, ey2) || 1;
    for (let y = Math.floor(cy - len - 2); y <= cy + len + 2; y++) for (let x = Math.floor(cx - len - 2); x <= cx + len + 2; x++) {
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      const px = x + 0.5 - cx, py = y + 0.5 - cy, ux = ex2 / lx, uy = ey2 / lx, along = clamp(px * ux + py * uy, -lx, lx), dd = Math.hypot(px - ux * along, py - uy * along);
      if (dd > rr) continue;
      const i = y * W + x; ex.caps.push(i);
      F.ramp[i] = RID[q.c === 'c' ? 'lampc' : 'lampm']; F.tone[i] = dd < rr * 0.45 ? 0.2 : 0; F.glow[i] = glow; F.glowR[i] = F.ramp[i]; F.nrm[i * 3] = 0; F.nrm[i * 3 + 1] = 0; F.nrm[i * 3 + 2] = 1; ex.dynI.set(i, [0.55, q.c === 'c' ? 0 : 1]);
    }
    q.px = cx; q.py = cy; q.glowK = 1 - 0.7 * inLane;
  }
  ex.floats = caps;
  const pad = 2;
  return { L: { amb: 0.2, key: { dir: [0, -1, -0.3], i: 0 }, points: [], haze: null }, ex, keepOut: [{ x: Math.floor(hp.x - hp.r) - pad, y: Math.floor(hp.y - hp.r) - pad, w: Math.ceil(2 * hp.r) + 2 * pad, h: Math.ceil(2 * hp.r) + 2 * pad }], notes: [], c, ...ex };
}
function post(F, flags, P0, t, ex) {
  const c = ex.c, m = flags.motion ? t : 0;
  for (let i = 0; i < N; i++) { F.I[i] = c.I[i]; F.warm[i] = c.warm[i]; }
  // the flowing water: bands slide along the gutter
  if (flags.tex) for (const i of c.wet) { const x = i % W, y = (i / W) | 0; F.I[i] += 0.16 * (vnoise(x * 0.18 - m * 1.4, y * 0.9) - 0.5) + 0.04; }
  for (const [i, [I, w]] of ex.dynI) { F.I[i] = I; F.warm[i] = w; }
  // each float lights the iron near it
  for (const q of ex.floats) {
    const R = 11, cx = Math.round(q.px), cy = Math.round(q.py), w = q.c === 'c' ? 0 : 1;
    for (let y = cy - R; y <= cy + R; y++) for (let x = cx - R; x <= cx + R; x++) {
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      const d = Math.hypot(x - q.px, y - q.py); if (d > R) continue;
      const i = y * W + x, add = 0.4 * q.fade * q.glowK * (1 - d / R) ** 2, nI = F.I[i] + add;
      F.warm[i] = (F.warm[i] * F.I[i] + w * add) / nI; F.I[i] = nI;
    }
  }
}
const T = SCENES;
SCENES['bus-fabric/d3d'] = {
  title: 'Bus fabric: the switch wall',
  name: 'The switch wall',
  card: 'NEW: a pump room below decks, seen square-on and a little from below. Three cyan pipes come in from the left, cross in an X over a through-line and meet a round valve body with a big handwheel; four magenta pipes leave it and end at hatches labelled with tally bars. Lit floats ride the pipes, a little water runs in the gutter at the foot of the wall, and the walkway in front is lit in pools from low lamps.',
  layer: 'bus-fabric', mode: 'pcie-neon', customPal: null,
  ramps: {
    wall: [ink[0], ink[0], ink[1], cy[0], cy[1], cy[2]], 'wall~w': [ink[0], ink[1], mg[0], mg[1], mg[2], mg[3]],
    pipec: [ink[1], cy[0], cy[1], cy[2], cy[3], wh[1]], 'pipec~w': [ink[1], mg[0], mg[1], mg[2], mg[3], wh[1]],
    pipem: [ink[1], mg[0], mg[1], mg[2], mg[3], wh[1]],
    iron: [ink[0], ink[1], wh[0], wh[1], wh[2]], 'iron~w': [ink[0], ink[1], mg[1], mg[2], mg[3]],
    hull: [ink[0], ink[0], ink[1], wh[0], wh[1]], 'hull~w': [ink[0], ink[1], mg[0], mg[1], mg[2]],
    nameplate: [ink[1], wh[1], wh[2], wh[3]],
    water: [ink[0], ink[1], cy[0], cy[1]],
    grate: [ink[0], ink[1], cy[0], cy[1], wh[0], wh[1]], 'grate~w': [ink[0], ink[1], mg[0], mg[1], mg[2], mg[3]],
    dark: [ink[0], ink[1]],
    lampm: [mg[1], mg[2], mg[3], mg[4], wh[3]], lampc: [cy[1], cy[2], cy[3], cy[4], wh[3]], lamp: [wh[1], wh[2], wh[3]],
  },
  s2: { default: 0.62, lamp: 1, lampm: 1, lampc: 1, water: 0.8 },
  takes: [
    { id: 'D1', name: 'A manifold seen square-on', area: 'form', refs: ['r1', 'r2'],
      seen: 'In the fire-pump room (r1) and the molasses pumping station (r2) the pipes run flat across a wall with tees, elbows, flanges and handwheels, stacked in front of one another.',
      rule: 'Pipes read as routing when they cross at different depths, bend at 45 degrees and meet at one body with a wheel on it.',
      apply: 'Three inlets, three depths: two of them cross in an X over the through-line and meet the valve body; four outlets leave it.' },
    { id: 'D2', name: 'A big wheel is the switch', area: 'form', refs: ['r2', 'r1'],
      seen: 'The handwheels on the molasses lines (r2) are the only round, bright, turned thing on a wall of pipes.',
      rule: 'One large round part on a flat run of pipes is where the eye goes; everything bends toward it.',
      apply: 'A round valve body with a bolted flange and a five-spoke handwheel off the lane; every pipe ends at it or leaves it.' },
    { id: 'D3', name: 'Lamps on the wall, pools on the walk', area: 'light', refs: ['r6', 'r3'],
      seen: 'Nadar\u2019s catacomb (r6) has a pool of light only where the lamp is; Piranesi\u2019s piers (r3) are mostly black with a few lit faces.',
      rule: 'Light is one wall lamp and what it reaches; pipes throw shadows on the plate behind them.',
      apply: 'Six caged bulkhead lamps (three high, three low over the walkway) with real cast shadows from the pipes onto the plate.' },
    { id: 'D4', name: 'CGA four: cyan in, magenta out', area: 'palette', refs: ['r9'],
      seen: 'CGA palette 1 is black, cyan, magenta and white (r9).',
      rule: 'Colour says direction: cyan pipes go in, magenta pipes come out, white is iron and lamps, black is the room.',
      apply: 'Inlets painted cyan, outlets magenta, plate dark teal, iron grey-white, the valve lamp warm.' },
    { id: 'D5', name: 'Painted pipe, riveted plate, grating', area: 'texture', refs: ['r10', 'r2'],
      seen: 'The pipes in r2 are banded with flanges and worn paint; ambientCG\u2019s metal (r10) is brushed with dark seams.',
      rule: 'One step of contrast: dark plate seams with lit lips and rivet rows, flange bands and white flow chevrons on the pipes, slits in the grating.',
      apply: 'Plate courses 1.5 by 0.9 m, flange bands every 2.4 m, chevrons every 3.2 m pointing the way the floats go, grating slits.' },
    { id: 'D6', name: 'Floats ride the pipes', area: 'motion', refs: ['r4', 'r8'],
      seen: 'Dudley\u2019s cable (r4) pays out slowly; lighthouse lanterns (r8) are small bright cores.',
      rule: 'One slow steady travel: lit floats move along the pipes at walking pace, in on cyan, out on magenta.',
      apply: 'Floats at 0.4 m/s, each a small light; the wheel turns slowly; water slides along the gutter; the lane keeps its floats dim.' },
    { id: 'D7', name: 'Hatches with tally plates', area: 'form', refs: ['r1'],
      seen: 'Doors in r1\u2019s wall have plates and dogs.',
      rule: 'A destination reads as a labelled door: name plate, dogs, a status lamp.',
      apply: 'Seven hatches with a tally-bar plate (1 to 4 bars), three dogs, a status lamp coloured by its pipe.' },
  ],
  thumbs: [
    { label: 'square-on, a little from below' },
    { label: 'lower eye, more wall', vy: 112, eye: 1.2 },
    { label: 'longer lens: the switch closer', vx: 60, f: 170 },
    { label: 'wider: the whole wall', f: 112, vy: 100 },
    { label: 'higher eye, more walkway', vy: 92, eye: 1.8 },
    { label: 'shifted right: inlets in frame', vx: 160 },
  ],
  pick: 0,
  pickWhy: 'The valve body and its wheel sit right of the lane with the lit magenta lamp over it; the inlets cross the lane as plain pipes; the walkway takes the props in two low pools.',
  landed: {
    D1: 'yes: two cyan diagonals cross in an X over a straight cyan run and meet the round valve body at three depths; four magenta pipes leave it',
    D2: 'yes: the bolted valve body with its dial face and a spoked handwheel is the one round bright part, right of the lane',
    D3: 'partly: pipes cast shadows on the plate and the low lamps lay two pools on the wall foot; the walkway grating stays dark, the pools barely reach it',
    D4: 'yes: cyan pipes in, magenta pipes out, white iron and lamps, black room',
    D5: 'partly: plate courses, flange bands, white chevrons and grating read at 300 px; at 75 px the plate courses turn to a faint grid',
    D6: 'partly: floats slide along the pipes and the wheel turns; the gutter water is too dark to see move',
    D7: 'yes: seven hatches with a tally-bar plate, dogs and a coloured status lamp, three left of the lane and four right',
  },
  render, post,
  lib: { ZW, E, ZS0, ZS1, GD, DEF, HUB, PIPES, HATCHES, LAMPS, PATHS, WHEEL, floats, wheelAng, STEMS, JOINTS, pipeById, plen },
};
}
