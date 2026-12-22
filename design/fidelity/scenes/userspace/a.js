// OS userspace, version a: the city of processes on a late afternoon. Seen from a roof over its parapet (Meryon, Abbott):
// an elevated line crosses the avenue below, the district beyond climbs to a cluster of towers, and the PID 1 spire, the
// first process and parent of all, stands over everything. The city is ray-cast once per shot (boxes, tanks, cones) with
// sun shadows; per frame only the train, the steam off the roofs and the clouds are drawn again.
{
// ---- the camera: level (verticals stay vertical), lens shift sets the horizon line ------------------------------------
function camera(P) {
  const f = P.f ?? 270, cx = 150, cy = P.hy ?? 78, camH = P.camH ?? 26, yaw = ((P.yaw ?? 0) * Math.PI) / 180;
  const cs = Math.cos(yaw), sn = Math.sin(yaw);
  const toCam = (X, Y, Z) => [X * cs - Z * sn, Y - camH, X * sn + Z * cs];
  const proj = (X, Y, Z) => { const [xc, yc, zc] = toCam(X, Y, Z); return [cx + (f * xc) / zc, cy - (f * yc) / zc, zc]; };
  // world X that lands on screen x = sx at world depth Z
  const xAt = (sx, Z) => { const a = (sx - cx) / f; return (Z * (sn + a * cs)) / (cs - a * sn); };
  return { f, cx, cy, camH, cs, sn, toCam, proj, xAt };
}
// toward the sun, world (x east, y up, z north): late afternoon, low in the west-south-west (take U4)
function sunOf(P) {
  const el = ((P.sunEl ?? 20) * Math.PI) / 180, az = ((P.sunAz ?? 35) * Math.PI) / 180;
  return [-Math.cos(el) * Math.cos(az), Math.sin(el), -Math.cos(el) * Math.sin(az)];
}

// ---- the city: lots on a street grid, tiers for towers, tanks on roofs, the El, the spire ------------------------------
// kinds: 0 box, 1 vertical cylinder, 2 cone (apex up). mats: building styles and parts.
const M = { stone: 0, brick: 1, deco: 2, spire: 3, crown: 4, roof: 5, tank: 6, cone: 7, steel: 8, deck: 9, block: 10, chimney: 11, legs: 12 };
const EL = { z: 90, top: 10.5, bot: 9.2, half: 4 };
function city(P, C) {
  const seed = P.seed ?? 3, R = (a, b) => hash2(a * 7919 + seed * 104729, b * 31 + seed * 7);
  const O = [], add = (o) => { O.push(o); return o; };
  const box = (x0, x1, y0, y1, z0, z1, mat, b = {}) => add({ k: 0, x0, x1, y0, y1, z0, z1, mat, ...b });
  const spZ = P.spZ ?? 1000, spX = C.xAt(P.spireSx ?? 222, spZ);
  const inView = (x0, x1, z) => { const a = C.toCam(x0, 0, z), b = C.toCam(x1, 0, z); return Math.max(a[0] / a[2], b[0] / b[2]) > -0.62 && Math.min(a[0] / a[2], b[0] / b[2]) < 0.62; };
  // a building on a lot: a plain block, or a tower in tiers (base, shaft, crown) when tall (take U2's grammar, smaller)
  const building = (x0, x1, z0, z1, h, id, near) => {
    const r1 = R(id, 1), r2 = R(id, 2), w = x1 - x0, d = z1 - z0;
    const style = h > 70 ? M.deco : r1 < 0.45 ? M.brick : M.stone;
    const b = { id, ws: style === M.deco ? 2 : Math.floor(R(id, 4) * 4), fh: 3.4 + r2 * 0.9, bay: style === M.deco ? 2.4 + r1 * 0.8 : 3 + r2 * 1.2, tone: (R(id, 3) - 0.5) * 0.08 };
    if (h > 70) {
      const ix = w * (0.12 + r2 * 0.08), iz = d * (0.12 + r2 * 0.08);
      box(x0, x1, 0, h * 0.3, z0, z1, style, b);
      box(x0 + ix, x1 - ix, h * 0.3, h * 0.86, z0 + iz, z1 - iz, style, b);
      box(x0 + ix * 2.4, x1 - ix * 2.4, h * 0.86, h, z0 + iz * 2.4, z1 - iz * 2.4, style, b);
    } else box(x0, x1, 0, h, z0, z1, style, b);
    // roof furniture on low and middle roofs: wooden water tanks on legs (U8), chimney stacks
    if (h < 60 && !near) {
      if (R(id, 5) < 0.5 && w > 9) {
        const tx = x0 + 3 + R(id, 6) * (w - 6), tz = z0 + d * (0.3 + R(id, 7) * 0.4), r = 2.2 + R(id, 8) * 0.9, lg = 2.2 + R(id, 9) * 1.5, bh = 3.6 + R(id, 10) * 1.6;
        box(tx - r * 0.75, tx + r * 0.75, h, h + lg, tz - r * 0.75, tz + r * 0.75, M.legs, b);
        add({ k: 1, cx: tx, cz: tz, r, y0: h + lg, y1: h + lg + bh, mat: M.tank, id });
        add({ k: 2, cx: tx, cz: tz, r: r * 1.08, y0: h + lg + bh, y1: h + lg + bh + r * 0.62, mat: M.cone, id });
      }
      if (R(id, 11) < 0.55 && z0 > 100) { const cx = x0 + 1.5 + R(id, 12) * (w - 3); box(cx - 0.8, cx + 0.8, h, h + 2.5 + R(id, 13) * 3, z0 + 1, z0 + 2.6, M.chimney, b); }
    }
  };
  // near block, between our roof and the avenue: low and old
  let id = 1;
  for (let x = C.xAt(-20, 40) - 30; x < C.xAt(320, 74) + 10;) {
    const w = 8 + R(id, 20) * 12;
    for (const [z0, z1] of [[20, 46], [48, 74]]) { building(x, x + w - 0.6, z0, z1, 6 + R(id, 21) * 4, id, z1 < 50 || R(id, 22) < 0.6); id++; }
    x += w;
  }
  // the district beyond the avenue: block rows 64 m deep, cross streets 20 m; avenues every 110 m
  for (let z = 106; z < 2100; z += 84) {
    const lotMin = z < 400 ? 10 : z < 900 ? 16 : 24;
    const span = 0.62 * z + 60, xa = C.xAt(150, z);
    for (let bx = Math.floor((xa - span) / 134) * 134 + ((z * 13) % 40); bx < xa + span; bx += 134) {
      for (let x = bx; x < bx + 110;) {
        const w = Math.min(bx + 110 - x, lotMin + R(id, 30) * lotMin * 1.4);
        if (w < 6) break;
        for (const [z0, z1] of [[z, z + 31], [z + 33, z + 64]]) {
          id++;
          if (!inView(x, x + w, z0)) continue;
          const cx = x + w / 2, cz = (z0 + z1) / 2;
          // towers cluster around the spire (r10: the landmark rises out of a dense knot of towers)
          const cl = Math.exp(-(((cx - spX) / 380) ** 2 + ((cz - spZ) / 520) ** 2));
          let h = 14 + 30 * R(id, 31) ** 2;
          if (R(id, 32) < 0.06 + 0.55 * cl) h = 60 + R(id, 33) * (30 + 60 * cl);
          // clear sky round PID 1 (U1): towers whose column of the screen is near its shaft stay low
          { const sxA = C.proj(cx, 0, cz)[0], sxS = C.proj(spX, 0, spZ)[0]; if (Math.abs(sxA - sxS) < 22 && cz > spZ - 500) h = Math.min(h, 70); }
          // keep the near district low enough to see over (camera is on a 26 m roof)
          h = Math.min(h, 16 + (z0 - 106) * 0.32);
          building(x + 0.5, x + w - 0.5, z0, z1, h, id, false);
        }
        x += w;
      }
    }
  }
  // the lane block (take U10): a narrow apartment slab the El runs straight through, centred on the cursor lane
  let lane = null;
  if (P.lane !== false) {
    const lx = C.xAt(150, EL.z - 8), w = P.laneW ?? 15;
    lane = { x0: lx - w / 2, x1: lx + w / 2, z0: EL.z - 8, z1: EL.z + 8, h: P.laneH ?? 30 };
    // clear what the block stands on, then build it
    for (let k = O.length - 1; k >= 0; k--) { const o = O[k]; if (o.k === 0 && o.z1 > lane.z0 - 1 && o.z0 < lane.z1 + 1 && o.x1 > lane.x0 && o.x0 < lane.x1) O.splice(k, 1); }
    box(lane.x0, lane.x1, 0, lane.h, lane.z0, lane.z1, M.block, { id: 999, fh: 3.1, bay: 3.4, tone: 0 });
    box(lane.x0 - 0.4, lane.x1 + 0.4, lane.h, lane.h + 0.8, lane.z0 - 0.4, lane.z1 + 0.4, M.block, { id: 998, fh: 99, bay: 99, tone: 0.06 });
  }
  // the El (U9): a deck on bents across the avenue, columns every 14 m
  const elX0 = C.xAt(-60, EL.z) - 20, elX1 = C.xAt(360, EL.z) + 20;
  box(elX0, elX1, EL.bot, EL.top, EL.z - EL.half, EL.z + EL.half, M.deck, { id: 900 });
  for (let x = Math.floor(elX0 / 14) * 14; x < elX1; x += 14) {
    for (const s of [-1, 1]) box(x - 0.45, x + 0.45, 0, EL.bot, EL.z + s * 3.4 - 0.45, EL.z + s * 3.4 + 0.45, M.steel, { id: 901 });
    box(x - 0.5, x + 0.5, EL.bot - 0.9, EL.bot, EL.z - 4, EL.z + 4, M.steel, { id: 902 });
  }
  // PID 1 (U1, U2): podium, a shaft of piers, three setbacks in patina, a lantern and a needle
  const sp = { x: spX, z: spZ };
  const tier = (hw, y0, y1, mat) => box(spX - hw, spX + hw, y0, y1, spZ - hw, spZ + hw, mat, { id: 777, fh: 3.8, bay: 2.6, tone: 0 });
  tier(30, 0, 40, M.spire); tier(21, 40, 190, M.spire); tier(17, 190, 225, M.spire);
  tier(13, 225, 245, M.crown); tier(9.5, 245, 260, M.crown); tier(6, 260, 270, M.crown);
  add({ k: 2, cx: spX, cz: spZ, r: 2.6, y0: 270, y1: 305, mat: M.crown, id: 777 });
  return { O, sp, lane, spZ, spX };
}

// ---- ray casting ----------------------------------------------------------------------------------------------------------
// Returns t and the normal of the nearest hit of ray o + t d against object q (or Infinity).
const HIT = { t: 0, nx: 0, ny: 0, nz: 0 };
function hitObj(q, ox, oy, oz, dx, dy, dz, tMax) {
  if (q.k === 0) {
    let t0 = 0, t1 = tMax, ax = 0;
    for (let a = 0; a < 3; a++) {
      const o = a === 0 ? ox : a === 1 ? oy : oz, d = a === 0 ? dx : a === 1 ? dy : dz;
      const lo = a === 0 ? q.x0 : a === 1 ? q.y0 : q.z0, hi = a === 0 ? q.x1 : a === 1 ? q.y1 : q.z1;
      if (Math.abs(d) < 1e-9) { if (o < lo || o > hi) return Infinity; continue; }
      let ta = (lo - o) / d, tb = (hi - o) / d, sg = -1;
      if (ta > tb) { const s = ta; ta = tb; tb = s; sg = 1; }
      if (ta > t0) { t0 = ta; ax = (a + 1) * sg; }
      if (tb < t1) t1 = tb;
      if (t0 > t1) return Infinity;
    }
    if (ax === 0) return Infinity; // the origin is inside
    HIT.t = t0; HIT.nx = Math.abs(ax) === 1 ? Math.sign(ax) : 0; HIT.ny = Math.abs(ax) === 2 ? Math.sign(ax) : 0; HIT.nz = Math.abs(ax) === 3 ? Math.sign(ax) : 0;
    return t0;
  }
  const px = ox - q.cx, pz = oz - q.cz;
  if (q.k === 1) {
    let best = Infinity;
    const a = dx * dx + dz * dz, b = 2 * (px * dx + pz * dz), c = px * px + pz * pz - q.r * q.r, D = b * b - 4 * a * c;
    if (D >= 0 && a > 1e-12) { const t = (-b - Math.sqrt(D)) / (2 * a), y = oy + t * dy; if (t > 0 && t < tMax && y >= q.y0 && y <= q.y1) { best = t; HIT.nx = (px + t * dx) / q.r; HIT.ny = 0; HIT.nz = (pz + t * dz) / q.r; } }
    if (dy < 0) { const t = (q.y1 - oy) / dy, x = px + t * dx, z = pz + t * dz; if (t > 0 && t < best && t < tMax && x * x + z * z <= q.r * q.r) { best = t; HIT.nx = 0; HIT.ny = 1; HIT.nz = 0; } }
    HIT.t = best; return best;
  }
  // cone, apex at y1: x² + z² = k² (y1 − y)²
  const k = q.r / (q.y1 - q.y0), py = oy - q.y1, k2 = k * k;
  const a = dx * dx + dz * dz - k2 * dy * dy, b = 2 * (px * dx + pz * dz - k2 * py * dy), c = px * px + pz * pz - k2 * py * py, D = b * b - 4 * a * c;
  if (D < 0 || Math.abs(a) < 1e-12) return Infinity;
  const sD = Math.sqrt(D);
  for (const t of (a > 0 ? [(-b - sD) / (2 * a), (-b + sD) / (2 * a)] : [(-b + sD) / (2 * a), (-b - sD) / (2 * a)])) {
    const y = oy + t * dy;
    if (t > 0 && t < tMax && y >= q.y0 && y <= q.y1) {
      const hx = px + t * dx, hz = pz + t * dz, hr = Math.hypot(hx, hz) || 1, ny = k;
      const l = Math.hypot(1, ny); HIT.nx = hx / hr / l; HIT.nz = hz / hr / l; HIT.ny = ny / l; HIT.t = t; return t;
    }
  }
  return Infinity;
}
function bounds(q) {
  return q.k === 0 ? [q.x0, q.x1, q.y0, q.y1, q.z0, q.z1] : [q.cx - q.r, q.cx + q.r, q.y0, q.y1, q.cz - q.r, q.cz + q.r];
}

// A uniform grid over the ground for shadow rays (take U4: towers throw long shadows over lower roofs)
const CELL = 16;
function shadowGrid(O) {
  const g = new Map();
  O.forEach((q, n) => {
    const [x0, x1, , , z0, z1] = bounds(q);
    for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++) for (let j = Math.floor(z0 / CELL); j <= Math.floor(z1 / CELL); j++) {
      const key = i * 4096 + j; let l = g.get(key); if (!l) g.set(key, (l = [])); l.push(n);
    }
  });
  return g;
}
function inShadow(G, O, x, y, z, s, maxH) {
  // march the cells under the ray's ground track until the ray is above every roof
  const hd = Math.hypot(s[0], s[2]), tEnd = Math.min(1400, (maxH - y) / s[1]);
  let tt = 0; const step = CELL * 0.5 / hd;
  let lastKey = -1e9; const seen = new Set();
  while (tt < tEnd) {
    const px = x + s[0] * tt, pz = z + s[2] * tt, key = Math.floor(px / CELL) * 4096 + Math.floor(pz / CELL);
    if (key !== lastKey) {
      lastKey = key; const l = G.get(key);
      if (l) for (const n of l) { if (seen.has(n)) continue; seen.add(n); if (hitObj(O[n], x, y, z, s[0], s[1], s[2], 1e5) < 1e5) return true; }
    }
    tt += step;
  }
  return false;
}

// ---- materials --------------------------------------------------------------------------------------------------------
// The facade (take U7, r11): piers and window columns; punched windows only where a floor is at least 3 px tall.
function facade(q, u, v, pf, lit, flags, side, top) {
  if (!flags.tex) return 0;
  let t = q.tone ?? 0;
  const fh = q.fh ?? 3.6, bay = q.bay ?? 3;
  // a cornice: a lighter course under each roof line (r4, r7), where it is at least a pixel tall
  if (top - v < Math.max(0.8, pf * 1.1) && q.mat !== M.spire) t += lit ? 0.1 : 0.06;
  // party walls (r1, r7): the side walls of row buildings are blank brick, big calm planes; towers have windows round
  if (side && (q.mat === M.stone || q.mat === M.brick) && top < 60) return t + (flags.tex ? (vnoise(u * 0.15, v * 0.15) - 0.5) * 0.05 : 0);
  if (v < fh * 1.1 && q.mat !== M.deco) t -= 0.12; // shopfronts and lobbies: the dark ground floor
  const fu = (((u / bay) % 1) + 1) % 1, fv = (((v / fh) % 1) + 1) % 1;
  // glass on the sunny side is darker than the wall; on the shadow side it reflects the sky (lighter): Abbott, Mabel
  const glass = lit ? -0.3 : 0.2, ws = q.ws ?? 0;
  if (q.mat === M.block) { const mid = Math.abs(u - (q.x1 - q.x0) / 2) < 1.2; if (mid && fv > 0.35 && fv < 0.8) t += glass * 0.8; else if (fv < 0.08) t -= 0.06; return t; }
  if (fh / pf >= 2.6 && bay / pf >= 2.4) {
    // window grammars per building: punched, paired, piers, a warehouse's sparse tall openings
    const win = ws === 0 ? fu > 0.3 && fu < 0.75 && fv > 0.3 && fv < 0.82
      : ws === 1 ? (fu > 0.12 && fu < 0.42 || fu > 0.58 && fu < 0.88) && fv > 0.32 && fv < 0.8
      : ws === 2 ? fu > 0.35 && fu < 0.85 && fv > 0.15
      : fu > 0.4 && fu < 0.65 && fv > 0.2 && fv < 0.9 && (Math.floor(u / bay) & 1) === 0;
    if (win) t += glass;
  }
  else if (bay / pf >= 1.9) { if (fu > 0.35 && fu < 0.85) t += glass * 0.75; }
  return t;
}
const RAMP_OF = (mat, d, P) => {
  if (mat === M.crown) return 'crown';
  if (mat === M.steel || mat === M.deck || mat === M.legs) return d > 400 ? 'mid' : 'steel';
  if (mat === M.tank) return d > 500 ? 'mid' : 'tank';
  if (mat === M.cone) return d > 500 ? 'mid' : 'hat';
  if (mat === M.spire) return 'spire';
  if (d > 700) return 'far';
  if (d > 260) return 'mid';
  if (mat === M.brick) return 'brick';
  return 'stone';
};

// ---- the static city, cast once per shot ------------------------------------------------------------------------------
const FIELDS = ['nrm', 'ramp', 'tone', 'glow', 'glowR', 'spec', 'depth'];
const CACHE = new Map();
function castCity(F, flags, P, C, sun, CT, sunScr) {
  const { O } = CT, N = W * H;
  // per column lists by projected bounding box
  const cols = Array.from({ length: W }, () => []);
  const oy0 = new Float32Array(O.length), oy1 = new Float32Array(O.length);
  O.forEach((q, n) => {
    const [x0, x1, y0, y1, z0, z1] = bounds(q);
    let sx0 = 1e9, sx1 = -1e9, sy0 = 1e9, sy1 = -1e9, behind = false;
    for (const X of [x0, x1]) for (const Y of [y0, y1]) for (const Z of [z0, z1]) {
      const [sx, sy, zc] = C.proj(X, Y, Z); if (zc < 0.5) { behind = true; continue; }
      sx0 = Math.min(sx0, sx); sx1 = Math.max(sx1, sx); sy0 = Math.min(sy0, sy); sy1 = Math.max(sy1, sy);
    }
    if (behind) { sx0 = -1; sx1 = W; sy0 = -1; sy1 = H; }
    oy0[n] = sy0 - 1; oy1[n] = sy1 + 1;
    for (let x = Math.max(0, Math.floor(sx0) - 1); x <= Math.min(W - 1, Math.ceil(sx1) + 1); x++) cols[x].push(n);
  });
  const G = shadowGrid(O), shadow = new Uint8Array(N), dist = new Float32Array(N).fill(1e9), sky = [];
  const maxH = 450;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const xc = (x + 0.5 - C.cx) / C.f, yc = -(y + 0.5 - C.cy) / C.f;
    let dx = xc * C.cs + C.sn, dy = yc, dz = -xc * C.sn + C.cs;
    const l = Math.hypot(dx, dy, dz); dx /= l; dy /= l; dz /= l;
    let best = Infinity, bq = -1, nx = 0, ny = 0, nz = 0;
    for (const n of cols[x]) {
      if (y < oy0[n] || y > oy1[n]) continue;
      const t = hitObj(O[n], 0, C.camH, 0, dx, dy, dz, best);
      if (t < best) { best = t; bq = n; nx = HIT.nx; ny = HIT.ny; nz = HIT.nz; }
    }
    if (dy < 0) { const t = -C.camH / dy; if (t < best && t < 4000) { best = t; bq = -2; nx = 0; ny = 1; nz = 0; } }
    if (bq === -1) { sky.push(i); continue; }
    const hx = dx * best, hy = C.camH + dy * best, hz = dz * best;
    dist[i] = best;
    const [sx, sy, sz] = C.toCam(nx, ny + C.camH, nz); // normal into camera space (rotation only)
    setNormal(F, i, sx, -sy, -sz);
    F.depth[i] = Math.min(1, best / 2200);
    const lit = nx * sun[0] + ny * sun[1] + nz * sun[2] > 0.05;
    if (flags.light && lit && best < 1700) shadow[i] = inShadow(G, O, hx + nx * 0.05, hy + ny * 0.05, hz + nz * 0.05, sun, maxH) ? 1 : 0;
    else shadow[i] = lit ? 0 : 2;
    const pf = best / C.f, litFace = lit && !shadow[i];
    if (bq === -2) {
      // the avenue and the cross streets: asphalt, a lighter kerb line
      F.ramp[i] = RID.street; F.tone[i] = flags.tex ? (vnoise(hx * 0.3, hz * 0.3) - 0.5) * 0.06 : 0; continue;
    }
    const q = O[bq];
    F.ramp[i] = RID[RAMP_OF(q.mat, best, P)];
    let t = 0;
    if (ny > 0.9 && q.k === 0) {
      // roofs: tar and gravel, a lighter parapet coping at the edge (r5, r7)
      F.ramp[i] = RID[best > 700 ? 'far' : best > 260 ? 'mid' : 'roof'];
      const edge = Math.min(hx - q.x0, q.x1 - hx, hz - q.z0, q.z1 - hz);
      t = (q.tone ?? 0) - 0.04 + (edge < 0.7 ? 0.1 : 0) + (flags.tex ? (vnoise(hx * 0.5, hz * 0.5) - 0.5) * 0.08 : 0);
    } else if (q.mat === M.tank || q.mat === M.cone) {
      // wooden staves and hoops (r7): hoops as darker rings on the barrel, the cone a plain shingled hat
      if (flags.tex && q.mat === M.tank) { const fv = ((hy - q.y0) / 0.9) % 1; if (fv < 0.25) t -= 0.12; t += (hash2(Math.floor(Math.atan2(hz - q.cz, hx - q.cx) * 9), q.id) - 0.5) * 0.08; }
      if (q.mat === M.cone) t += 0.06;
    } else if (q.mat === M.deck) {
      // the El's plate girder (r6, r9): a lattice of diagonals on its street face, a darker lower flange
      if (flags.tex && Math.abs(nz) > 0.5) { const u = hx, v = hy - EL.bot; if (((u % 2.8) + 2.8) % 2.8 < 0.45) t += 0.1; if (v < 0.3) t -= 0.15; }
    } else if (q.mat === M.steel || q.mat === M.legs || q.mat === M.chimney) {
      t = -0.04;
    } else if (q.mat === M.crown) {
      // the patina crown: vertical ribs
      if (flags.tex && q.k === 0) { const u = Math.abs(nx) > 0.5 ? hz : hx; t += ((u % 2.2) + 2.2) % 2.2 < 0.7 ? 0.08 : -0.02; }
    } else {
      const u = Math.abs(nx) > 0.5 ? hz - q.z0 : hx - q.x0, v = hy;
      t = facade(q, u, v, pf, litFace, flags, Math.abs(nx) > 0.5, q.y1);
      // the shaft's corner piers on the spire read as two lit edges (Pennell's Times shaft)
      if (q.mat === M.spire && flags.tex) { const e = Math.min(Math.abs(u), Math.abs((Math.abs(nx) > 0.5 ? q.z1 - q.z0 : q.x1 - q.x0) - u)); if (e < 2.5) t += 0.08; }
    }
    F.tone[i] = t;
  }
  return { shadow, dist, sky };
}

// ---- the train (U10): three cars on the deck, raycast in their screen box against the cached depth ----------------------
function trainCars(P, t, C) {
  const period = P.trainPeriod ?? 46, v = P.trainV ?? 3.6, len = 14, gap = 0.9;
  const xL = C.xAt(-10, EL.z), xR = C.xAt(310, EL.z), span = xR - xL + 3 * (len + gap);
  const head = xL + (((t + (P.trainPhase ?? 9)) % period) / period) * Math.max(span, v * period);
  const cars = [];
  for (let k = 0; k < 3; k++) { const x1 = head - k * (len + gap), x0 = x1 - len; cars.push({ k: 0, x0, x1, y0: EL.top + 0.25, y1: EL.top + 3.7, z0: EL.z - 1.4, z1: EL.z + 1.4, car: k }); }
  return cars;
}

// ---- steam off the roofs (U11): a stationary plume with noise carried through it by the wind ---------------------------
function plumes(P, C, CT, dist) {
  // the vents: chimney tops on the near and middle roofs, picked so the plumes lie clear of the lane
  const out = [];
  const chim = CT.O.filter((q) => q.mat === M.chimney && q.z0 > 100 && q.z0 < 420);
  for (const q of chim) {
    const cx = (q.x0 + q.x1) / 2, cz = (q.z0 + q.z1) / 2, [sx, sy, zc] = C.proj(cx, q.y1, cz);
    if (sx < 12 || sx > 288 || (sx > 92 && sx < 186) || sy < 30 || sy > 140) continue; // a plume bends east up to 36 px: sources left of 92 stay out of the lane
    if (out.some((p) => Math.abs(p.sx - sx) < 40)) continue;
    // only a vent we can see: the chimney's own top must be the nearest thing at its pixel
    if (Math.abs(dist[Math.round(sy + 1) * W + Math.round(sx)] - zc) > 4) continue;
    // and open air above it: the column must not rise straight behind a nearer block
    let open = 0; for (let k = 4; k <= 24; k += 4) { const yy = Math.round(sy - k), xx = Math.round(sx + k * k / 60); if (yy >= 0 && xx < W && dist[yy * W + xx] > zc) open++; }
    if (open < 5) continue;
    out.push({ sx, sy, d: zc, s: C.f / zc, id: q.id });
    if (out.length >= (P.plumes ?? 3)) break;
  }
  return out;
}

// Flat faces sit at a ramp step's centre so they read as solid planes (Sheeler, r1), not stipple: each pixel is pulled
// most of the way to its step (the kernel scene's flatten, adapted: haze comes from L, warm ramps unused here).
function flatten(F, flags, L) {
  const len = [], sc2 = [], len2 = [];
  for (const [nm, id] of Object.entries(RID)) {
    len[id] = this.ramps[nm].length - 1;
    const own = this.ramps[nm + '~s2'], base = nm.replace(/~(w|s2)$/, '');
    sc2[id] = own || nm.endsWith('~s2') ? 1 : (this.s2?.[nm] ?? this.s2?.[base] ?? this.s2?.default ?? S2_DIM);
    len2[id] = own ? own.length - 1 : len[id];
  }
  const hz = flags.light ? L.haze : { pos: 0, amt: 0 }, PULL = 0.8;
  for (let i = 0; i < W * H; i++) {
    if (F.glow[i] > 0.06) continue;
    const rid = F.ramp[i];
    let pos = Math.min(1, F.I[i] * 0.9 + F.tone[i]);
    pos += (hz.pos - pos) * F.depth[i] * hz.amt;
    const s2 = flags.s2 ? sc2[rid] : 1, n = flags.s2 ? len2[rid] : len[rid]; if (!n) continue;
    const v = pos * s2 * n, q = Math.round(v), tgt = (q + (v - q) * (1 - PULL)) / n / s2;
    // undo the haze the snap will apply again, then the tone and scale
    const pre = F.depth[i] * hz.amt < 1 ? (tgt - hz.pos * F.depth[i] * hz.amt) / (1 - F.depth[i] * hz.amt) : tgt;
    F.I[i] = (pre - F.tone[i]) / 0.9;
  }
}

// a cumulus: lumps (discs on a noisy outline) above a flat base; the shade climbs from the base and is lighter on the
// upper left, facing the low sun (Denis, r13)
const CLOUDS = [{ x: 100, base: 28, w: 66, h: 15 }, { x: 196, base: 17, w: 40, h: 9 }, { x: 420, base: 33, w: 56, h: 13 }];
function cloudAt(x, y, t, P) {
  const span = W + 140;
  for (const c of P.clouds ?? CLOUDS) {
    const cx = ((((c.x + t * 0.7) % span) + span) % span) - 70, dx = (x - cx) / (c.w / 2), up = (c.base - y) / c.h;
    if (up < 0 || up > 1.15 || Math.abs(dx) > 1.3) continue;
    // the heap's outline: a dome narrowing upward, its edge broken into lumps by noise
    const edge = Math.sqrt(Math.max(0, 1 - up * up * 0.55)) * (1 - 0.25 * up) + (fbm(x * 0.09 + c.x, y * 0.12) - 0.5) * 0.55;
    if (Math.abs(dx) > edge) continue;
    const lit = clamp01(up * 0.9 + (-dx) * 0.25 + (fbm(x * 0.15 + 9, y * 0.18) - 0.5) * 0.4);
    return 0.18 + lit * 0.78;
  }
  return 0;
}

const BIRDS = { x: 66, y: 50, rx: 26, ry: 9 };

SCENES['userspace/a'] = {
  title: 'OS userspace: the city',
  name: 'The city',
  card: 'The city of programs on a late afternoon, seen from a roof over its parapet: an elevated line runs across the avenue below and through an apartment block, the district beyond climbs to a knot of towers, and the PID 1 spire, the first process and parent of all, stands over everything with a patina crown. Masonry, tar roofs, wooden water tanks, riveted steel; sun low from the west, long shadows, a blue sky still lit. The one slow motion is the train crossing; steam leans off the roofs, birds wheel, clouds drift.',
  layer: 'userspace',
  mode: 'cga16-muted',
  // colours: cga16 as muted ramps (palettes.js, cga16-muted; spCga maps each colour, spSteps walks repeated steps)
  ramps: spCga({
    // (U12) the sky glows from a dark band at the top through light blue toward pale at the horizon
    sky: ['#0000aa', '#5555ff', '#5555ff', '#aaaaaa', '#aaaaaa'],
    cloud: ['#555555', '#aaaaaa', '#aaaaaa', '#ffffff'],
    // (U5, U6) masonry by distance: near fronts dark blue, the middle grey, the far pale with light-blue shadows
    stone: ['#000000', '#0000aa', '#555555', '#aaaaaa', '#aaaaaa'],
    brick: ['#000000', '#0000aa', '#aa5500', '#aa5500', '#aaaaaa'],
    mid: ['#0000aa', '#0000aa', '#aaaaaa', '#aaaaaa', '#ffffff'],
    far: ['#5555ff', '#5555ff', '#aaaaaa', '#aaaaaa', '#ffffff'],
    spire: ['#000000', '#0000aa', '#555555', '#555555', '#ffffff'],
    crown: ['#000000', '#00aaaa', '#00aaaa', '#55ffff'],
    roof: ['#000000', '#000000', '#555555', '#555555', '#aaaaaa'],
    steel: ['#000000', '#000000', '#555555', '#aaaaaa'],
    tank: ['#000000', '#555555', '#555555', '#aaaaaa'],
    hat: ['#000000', '#555555', '#aa5500', '#aa5500'],
    street: ['#000000', '#555555', '#555555', '#aaaaaa'],
    car: ['#000000', '#aa0000', '#aa0000', '#ff5555'],
    steam: ['#555555', '#aaaaaa', '#aaaaaa', '#ffffff'],
    coping: ['#000000', '#000000', '#555555', '#aaaaaa'],
    // S2, behind the props: each material one step quieter in its own family, so the city still reads as a city
    // (near blue, middle grey, far grey on a light-blue sky) and nothing reaches white, yellow or light cyan
    'sky~s2': ['#0000aa', '#5555ff', '#5555ff', '#5555ff', '#5555ff'],
    'cloud~s2': ['#5555ff', '#555555', '#555555', '#aaaaaa'],
    'stone~s2': ['#000000', '#0000aa', '#0000aa', '#555555', '#555555'],
    'brick~s2': ['#000000', '#0000aa', '#aa5500', '#aa5500', '#aa5500'],
    'mid~s2': ['#0000aa', '#0000aa', '#555555', '#555555', '#aaaaaa'],
    'far~s2': ['#5555ff', '#5555ff', '#555555', '#555555', '#aaaaaa'],
    'spire~s2': ['#000000', '#0000aa', '#0000aa', '#0000aa', '#555555'],
    'crown~s2': ['#000000', '#0000aa', '#00aaaa', '#00aaaa'],
    'roof~s2': ['#000000', '#000000', '#555555', '#555555', '#555555'],
    'steel~s2': ['#000000', '#000000', '#555555', '#555555'],
    'tank~s2': ['#000000', '#555555', '#555555', '#555555'],
    'hat~s2': ['#000000', '#555555', '#aa5500', '#aa5500'],
    'street~s2': ['#000000', '#555555', '#555555', '#555555'],
    'car~s2': ['#000000', '#000000', '#aa0000', '#aa0000'],
    'steam~s2': ['#555555', '#555555', '#aaaaaa', '#aaaaaa'],
    'coping~s2': ['#000000', '#000000', '#555555', '#555555'],
  }),
  s2: { default: S2_DIM },
  takes: [
    { id: 'U1', name: 'One landmark closes the view', area: 'form', refs: ['r2', 'r4'],
      seen: 'Hiroshige ends Suruga Street on Fuji: the only shape in the print not made by the street, placed where the two rows of roofs converge. Pennell sets the Times tower dead in the street, about twice the height of the walls beside it, and leaves the sky around its top empty.',
      rule: 'A city reads as one named place when a single tower breaks its skyline by about 1.8 times the next tallest, with clear sky around its top.',
      apply: 'PID 1 stands about 1 km out, 305 m to its needle; the towers clustered round it stop at about 170 m; its needle reaches the top of the frame and no cloud starts over it.' },
    { id: 'U2', name: 'Base, shaft, setbacks, needle', area: 'form', refs: ['r4', 'r10'],
      seen: "Pennell's tower is a heavier base, a plain shaft whose corners are lit piers, a crown of stacked setbacks and a mast. The pixel skyline (r10, 250 x 170 px, our size) draws its spire in the same order and gives the crown its own colour.",
      rule: 'A tower is told by its order (base, shaft, crown, needle); the crown in its own colour makes it the landmark from far away.',
      apply: 'The spire: a 60 m podium, a 42 m shaft with lit corner piers, three setbacks and a lantern in patina (cyan ramp, ribbed), and a cone needle.' },
    { id: 'U3', name: 'Over the parapet', area: 'form', refs: ['r3', 'r5'],
      seen: "Meryon looks over Paris from Notre-Dame's balustrade, the chimera and the stone filling the right and bottom; Abbott's Seventh Avenue is taken over a parapet whose coping crosses the bottom of the frame.",
      rule: 'A stone ledge along the bottom edge puts the viewer on a roof above the city, and in the game gives the props a ledge to stand on.',
      apply: 'A coping 10 px deep along the bottom, lit along its top edge, a joint every 23 px. A carved horned daemon on it (Meryon’s Stryge, the layer’s own critter) was tried twice and dropped.' },
    { id: 'U4', name: 'A low sun, long shadows', area: 'light', refs: ['r1', 'r6'],
      seen: "Sheeler builds the street from flat planes in full sun beside planes in black shadow, with the shadows' shapes as big as the buildings'. The HAER Wabash view shows one tower's shadow lying diagonally across the lower roofs and the El.",
      rule: 'One sun, low (20°) and behind the left shoulder: west faces brightest, fronts mid, east faces and everything behind a taller block in shade. Shadows are cast by the geometry, never painted.',
      apply: 'The city is ray-cast with a shadow ray per lit pixel toward the sun (azimuth 35°, elevation 20°); shaded pixels keep only the sky’s fill.' },
    { id: 'U5', name: 'Haze lifts the distance', area: 'light', refs: ['r5', 'r8'],
      seen: "A 6 x 5 grey grid of Abbott's Seventh Avenue: near walls 0.15–0.2, the far end of the avenue 0.5–0.6. In Poellot's photograph the Empire State is nearly the sky's value; the near roofs are the darkest thing.",
      rule: 'Value climbs with distance: the near district dark, the middle grey, the far pale, the farthest shadows almost the sky.',
      apply: 'Ramps by distance: near masonry fronts dark blue, the middle (260–700 m) grey, beyond 700 m pale grey with light-blue shadows; the engine haze pulls depth toward the middle of each ramp.' },
    { id: 'U6', name: "Mabel's afternoon palette", area: 'palette', refs: ['r7', 'r1'],
      seen: "k-means on Mabel's photograph: light-blue sky 25%, dark blue-greys 60% (#2a3946, #131c25, #35566f), warm grey and pale stone 15% (#78776e, #bebca9). Sheeler: near black 31%, brown 21%, salmon and cream 29%.",
      rule: 'In the muted CGA ramps: a soft light-blue sky, the city mostly slate-navy and near black in shade, lit planes mid and pale grey, brick lit brown; the palest warm grey only for steam and clouds; no yellow.',
      apply: 'Ramps stone, brick, mid, far, roof, tank; brick party walls turn brown in the sun.' },
    { id: 'U7', name: 'Piers, windows, party walls', area: 'texture', refs: ['r11', 'r1', 'r7'],
      seen: 'The ambientCG facade is pale stone piers between dark window columns, about 1:2. Sheeler and Mabel both show blank side walls of row buildings standing above their neighbours as calm planes.',
      rule: 'Windows only where a floor is at least 2.6 px tall, else piers as stripes, else plain; side walls of low buildings blank; glass darker than the wall in sun, lighter (sky in it) in shade.',
      apply: 'facade(): four window grammars (punched, paired, piers, a warehouse’s sparse openings) by building, a cornice line under each roof, a dark ground floor; side walls blank below 60 m.' },
    { id: 'U8', name: 'Tanks on the roofs', area: 'form', refs: ['r7', 'r5'],
      seen: "Mabel's foreground tank: a stave barrel on a steel stand under a shallow cone hat, hoops every few staves high, and more of them on every low roof behind; Abbott's tanks stand black on the roofs against the haze.",
      rule: 'The wooden water tank on legs is the sign of a low roof in this city; half the low roofs carry one.',
      apply: 'Tanks on about half the roofs under 60 m: a barrel of 2.2–3.1 m radius on legs, darker hoops every 0.9 m, a brown cone hat.' },
    { id: 'U9', name: 'The El on its steel', area: 'form', refs: ['r6', 'r9'],
      seen: 'The Union Loop and the Coenties Slip curve: a plate-girder deck on bents, columns at the kerbs, the cars a long box with a band of windows; the deck is a dark line under them.',
      rule: 'The El reads as a dark deck on regular bents across the avenue, with the train on top in a brighter colour.',
      apply: 'A deck 9.2–10.5 m up, column pairs every 14 m, girder stiffeners every 2.8 m; cars 14 m long, red, a grey window band reflecting the sky.' },
    { id: 'U10', name: 'The line runs through a block', area: 'motion', refs: ['r12'],
      seen: 'At Liziba the monorail enters a residential block at about a third of its height and comes out of the other side; the block rises well above the line.',
      rule: 'The train is the one slow motion; it disappears into a block standing in the cursor lane and comes out beyond it, so the lane stays still.',
      apply: 'A 15 m slab stands on the El at the lane, about 30 m tall; three cars cross left to right at 3.6 m/s (about 11 px/s), every 46 s.' },
    { id: 'U11', name: 'Steam off the roofs', area: 'motion', refs: ['r8'],
      seen: "In Poellot's photograph steam leaves a roof vent as a dense white column, then rolls low and sideways in the wind, broken into billows.",
      rule: 'A plume in a steady wind keeps its outline while billows travel through it: an outline that rises then bends downwind, and noise carried along it by the wind. A full fluid solver is not needed for that.',
      apply: 'Two or three chimney tops clear of the lane emit a plume 44 px tall that bends east; fbm noise moves through it at the wind speed and the billows lighten on the sun’s side.' },
    { id: 'U12', name: 'A dark band along the top', area: 'palette', refs: ['r2'],
      seen: 'Hiroshige grades the sky: a band of deeper colour along the top edge (ichimonji bokashi), paling toward the horizon, which in Suruga Street is warm.',
      rule: 'The sky is a graded field: darker at the top edge, palest at the horizon.',
      apply: 'Sky glow from deep blue dithered along the top 16 px, light blue through the middle, toward pale grey at the horizon.' },
    { id: 'U13', name: 'Cumulus lit from the sun side', area: 'light', refs: ['r13'],
      seen: "Denis's early-evening clouds: heaps with flat grey bases and rounded tops, lit warm on the side toward the low sun, darker underneath.",
      rule: 'Clouds are heaps, not bands: a flat base, a lumpy dome, the shade climbing from the base and lighter on the sun side.',
      apply: 'cloudAt(): three heaps drift east at 0.7 px/s; the shade rises from grey at the base to white at the sunward top.' },
    { id: 'U14', name: 'Birds wheel over the roofs', area: 'motion', refs: ['r3'],
      seen: 'Meryon fills the air above the roofs with birds circling the tower, dark strokes against the sky.',
      rule: 'Secondary life in the sky: a few birds glide on a slow circle, wings held in a shallow V.',
      apply: 'Six birds on the 2x effects layer circle at about 0.35 rad/s over the left roofs, gliding with a slight rise and fall.' },
  ],
  thumbs: [
    { label: 'spire right of the lane, the El across, sun from the left', seed: 3, spireSx: 222 },
    { label: 'spire left of the lane', seed: 5, spireSx: 70 },
    { label: 'a higher roof: more district, the skyline low', seed: 3, spireSx: 222, camH: 40, hy: 64 },
    { label: 'telephoto: the towers stacked, the spire huge', seed: 7, spireSx: 228, f: 400, hy: 92 },
    { label: 'no block in the lane: the train crosses it', seed: 3, spireSx: 222, lane: false },
    { label: 'the camera turned: the El runs off to the right', seed: 4, spireSx: 210, yaw: 9 },
  ],
  pick: 0,
  pickWhy: "Agent's pick: the spire right of the lane rises alone into clear sky, the El crosses the whole width under the skyline, and the lane holds one calm block the train passes through.",
  landed: {
    U1: 'yes: PID 1 rises to about y 8, well above the cluster, with clear sky round its top (towers in its screen column are capped at 70 m); its dark shaft stands against pale neighbours, and its patina crown is the only cyan in the picture. It still reads at 75 px wide.',
    U2: 'partly: the stepped patina crown, lantern and needle read; at 1 km the shaft is 12 px wide and half hidden by the cluster, so its lit corner piers and the podium hardly show.',
    U3: 'partly: the coping reads as a stone ledge across the bottom (and the props pass uses it as one). The horned Stryge daemon on it was tried twice and dropped: it read as a snail, then as a smudge on the busy near roofs. Next: set it on a cornice against the sky.',
    U4: 'partly: the shadows are cast by the geometry (a ray per lit pixel); they show as long dark wedges across the near roofs on the right and on the middle district, but at this size they read as dark patches more than as the shapes of the towers that throw them.',
    U5: 'yes: after review the values climb with distance. The near fronts are grey with blue windows, the middle and far fronts pale grey, and the far shadows light blue. The spire is kept darker than its neighbours, so it stands out.',
    U6: "yes: measured on the texture pass: #555555 33%, sky #5555ff 22%, light grey 14%, #0000aa 14%, brown 7% (sunlit brick), black 7% (cast-shadow cores only), red 1% (the train), white under 1%. Mabel's split is a quarter sky, mostly shade and a warm lit share; after review, black went from 16% to 7%.",
    U7: 'partly: four window grammars, cornice lines, dark ground floors and blank party walls (brown in the sun right of the lane) are all there; at full size the regular window grids still dominate and look a little toy-like.',
    U8: 'yes: stave tanks with brown cone hats stand on the low roofs; the near one in front of the El reads at once.',
    U9: 'yes: a dark deck on column pairs crosses the avenue under the skyline; three red cars with a grey window band run on it.',
    U10: "partly: the train disappears into the block in the lane and comes out the other side. After review the block's front is plain grey with one narrow column of stair windows, so the lane stays still. Seen straight on, the block shows no portal, so it reads as a building in front of the line rather than one the line runs through.",
    U11: "partly: after review the plumes are lower (32 px) and their noise is weaker, so they no longer jump shape. Two plumes from visible chimneys rise, bend east and carry billows downwind. They read as steam at full size, but as ragged ribbons rather than Poellot's dense rolls.",
    U12: 'yes: a dithered dark-blue band along the top 16 px, light blue below.',
    U13: 'partly: three heaps with flat grey bases and lit rounded tops drift east; they are small and read more as caps than as Denis’s towering cumulus.',
    U14: 'partly: six birds circle over the left roofs on the 2x layer; at 2 px they show only at full size.',
  },

  render(F, flags, P, t) {
    const C = camera(P), sun = sunOf(P);
    const [scx, scy, scz] = C.toCam(sun[0], sun[1] + C.camH, sun[2]);
    const key = JSON.stringify(P) + flags.light + flags.tex;
    let cached = CACHE.get(key);
    if (!cached) {
      F.clear();
      const CT = city(P, C);
      const res = castCity(F, flags, P, C, sun, CT);
      const s = {}; for (const f of FIELDS) s[f] = F[f].slice();
      cached = { s, CT, ...res, plumes: plumes(P, C, CT, res.dist) };
      if (CACHE.size > 10) CACHE.delete(CACHE.keys().next().value);
      CACHE.set(key, cached);
    }
    for (const f of FIELDS) F[f].set(cached.s[f]);
    const shadow = cached.shadow.slice(), dist = cached.dist;
    const tm = flags.motion ? t : 0;

    // the sky (U13): glow from the zenith down to a pale horizon, brighter toward the sun off the left edge
    const sunX = scz > 0.2 ? C.cx + (C.f * scx) / scz : scx < 0 ? -90 : W + 90, sunY = scz > 0.2 ? C.cy - (C.f * scy) / scz : C.cy - 30;
    for (const i of cached.sky) {
      const x = i % W, y = (i / W) | 0, e = clamp01(y / C.cy);
      let g = 0.3 - 0.24 * clamp01(1 - y / 16) + 0.5 * e * e * e + 0.04 * Math.exp(-(((x - sunX) / 120) ** 2 + ((y - sunY) / 90) ** 2));
      F.glow[i] = Math.min(0.97, g); F.glowR[i] = RID.sky;
      if (flags.tex) {
        // clouds (U14, r13): a few cumulus heaps drifting east; flat grey bases, rounded tops lit on the sun's side
        const c = cloudAt(x, y, tm, P);
        if (c > 0) { F.glowR[i] = RID.cloud; F.glow[i] = c; }
      }
    }

    // the train
    const cars = trainCars(P, tm, C);
    let tb = null;
    {
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const q of cars) for (const X of [q.x0, q.x1]) for (const Y of [q.y0, q.y1]) for (const Z of [q.z0, q.z1]) { const [sx, sy] = C.proj(X, Y, Z); x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); }
      x0 = Math.max(0, Math.floor(x0)); x1 = Math.min(W - 1, Math.ceil(x1)); y0 = Math.max(0, Math.floor(y0)); y1 = Math.min(H - 1, Math.ceil(y1));
      tb = { y0, y1 };
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const i = y * W + x, xc = (x + 0.5 - C.cx) / C.f, yc = -(y + 0.5 - C.cy) / C.f;
        let dx = xc * C.cs + C.sn, dy = yc, dz = -xc * C.sn + C.cs; const l = Math.hypot(dx, dy, dz); dx /= l; dy /= l; dz /= l;
        let best = dist[i], hit = null;
        for (const q of cars) { const tt = hitObj(q, 0, C.camH, 0, dx, dy, dz, best); if (tt < best) { best = tt; hit = { q, nx: HIT.nx, ny: HIT.ny, nz: HIT.nz }; } }
        if (!hit) continue;
        const { q, nx, ny, nz } = hit, hx = dx * best, hy = C.camH + dy * best;
        const [sx, sy, sz] = C.toCam(nx, ny + C.camH, nz); setNormal(F, i, sx, -sy, -sz);
        F.glow[i] = 0; F.depth[i] = best / 2200; shadow[i] = nx * sun[0] + ny * sun[1] + nz * sun[2] > 0.05 ? 0 : 2;
        F.ramp[i] = ny > 0.5 ? RID.steel : RID.car;
        // a window band reflecting the sky, a dark skirt, the car ends
        let tt = 0; const v = hy - q.y0, u = hx - q.x0;
        if (flags.tex && ny < 0.5) { if (v > 1.6 && v < 2.6 && ((u % 1.6) + 1.6) % 1.6 > 0.4 && u > 1 && u < 13) { F.ramp[i] = RID.steel; tt = 0.25; } else if (v < 0.5) tt = -0.25; }
        F.tone[i] = tt;
      }
    }

    // steam (U11)
    const pl = cached.plumes, wind = 3.2;
    if (flags.tex) for (const p of pl) {
      // a column that rises off the vent, then bends east in the wind and spreads (r8); billows ride up it
      const Hh = 32, Wd = 26;
      for (let y = Math.max(0, Math.floor(p.sy - Hh)); y < Math.min(H, p.sy + 1); y++) for (let x = Math.max(0, Math.floor(p.sx - 4)); x < Math.min(W, p.sx + Wd + 8); x++) {
        const i = y * W + x; if (dist[i] < p.d - 2) continue;
        const up = (p.sy - y) / Hh, cxp = p.sx + Wd * 0.8 * up * up, rad = 2 + 9 * up;
        const off = (x - cxp) / rad; if (Math.abs(off) > 1.5) continue;
        const n = fbm((x - tm * wind) * 0.085, (y + tm * 3) * 0.085);
        const dens = (1 - Math.abs(off) / 1.5) * (1 - up ** 1.4) * 1.1 + (n - 0.5) * 1.3 - 0.25;
        if (dens <= 0) continue;
        F.glowR[i] = RID.steam; F.glow[i] = clamp01(0.22 + dens * 0.6 + (off < -0.1 ? 0.16 : -0.04)); shadow[i] = 0;
      }
    }

    // ---- the foreground: our roof's parapet (U3), a stone coping the props stand on, and the stone daemon
    const yP = H - 10;
    shape(F, flags, [0, yP - 1, W, H], (x, y) => Math.min(y - yP, H + 4 - y), (x, y, h, o, fl) => {
      o.r = 'coping'; o.t = (y < yP + 2 ? 0.12 : -0.05) + (fl.tex ? (vnoise(x * 0.4, y * 0.6) - 0.5) * 0.1 + (x % 23 === 0 ? -0.2 : 0) : 0);
    }, { depth: 0, bevel: 2 });
    for (let k = yP; k < H; k++) for (let x = 0; x < W; x++) shadow[k * W + x] = 0;
    const L = { amb: 0.22, key: { dir: [scx, -scy, -scz], i: 0.82 }, points: [], haze: { pos: 0.5, amt: 0.35 } };
    // notes and keepOut
    const notes = [], box = (take, x, y, w, h, text) => { x = Math.max(0, Math.round(x)); y = Math.max(0, Math.round(y)); w = Math.min(W - x, Math.round(w)); h = Math.min(H - y, Math.round(h)); if (w > 0 && h > 0) notes.push({ take, x, y, w, h, text }); };
    const keepOut = [], ko = (x, y, w, h) => { x = Math.max(0, Math.floor(x)); y = Math.max(0, Math.floor(y)); w = Math.min(W - x, Math.ceil(w)); h = Math.min(H - y, Math.ceil(h)); if (w > 0 && h > 0) keepOut.push({ x, y, w, h }); };
    ko(0, tb.y0 - 1, W, tb.y1 - tb.y0 + 3);
    for (const p of pl) ko(p.sx - 5, p.sy - 33, 44, 34);
    // annotations, computed from this shot's geometry
    const CT = cached.CT, sbox = (x0, x1, y0, y1, z0, z1) => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const X of [x0, x1]) for (const Y of [y0, y1]) for (const Z of [z0, z1]) { const [sx, sy] = C.proj(X, Y, Z); a = Math.min(a, sx); b = Math.max(b, sx); c = Math.min(c, sy); d = Math.max(d, sy); } return [a, c, b - a, d - c]; };
    const sp = sbox(CT.spX - 30, CT.spX + 30, 0, 305, CT.spZ - 30, CT.spZ + 30), spTop = Math.max(0, sp[1]);
    box('U1', sp[0] - 4, spTop, sp[2] + 8, C.cy - spTop, 'PID 1 over the skyline');
    { const c = sbox(CT.spX - 13, CT.spX + 13, 225, 305, CT.spZ - 13, CT.spZ + 13); box('U2', c[0] - 2, Math.max(0, c[1]), c[2] + 4, c[3] + 2, 'setbacks, crown, needle'); }
    box('U3', 0, yP, W, H - yP, 'the parapet: a ledge for the props');
    { // where the cast shadows are densest (U4)
      let best = 0, bx = 0, by = 0;
      for (let gy = 40; gy < yP - 20; gy += 10) for (let gx = 0; gx < W - 40; gx += 10) { let n = 0; for (let y = gy; y < gy + 20; y++) for (let x = gx; x < gx + 40; x++) n += shadow[y * W + x] === 1 ? 1 : 0; if (n > best && (gx + 40 < 126 || gx > 174)) { best = n; bx = gx; by = gy; } }
      if (best) box('U4', bx, by, 40, 20, 'shadows cast by the low sun');
    }
    box('U5', Math.min(W - 70, sp[0] + sp[2] + 4), C.cy - 40, 66, 36, 'the far towers paler');
    box('U6', 0, C.cy - 10, 120, 50, 'shadow blues, lit greys and brick');
    { // a building face with windows and a blank party wall beside it (U7)
      box('U7', 176, C.cy - 30, 60, 50, 'windows, piers, party walls');
    }
    { const tk = CT.O.find((q) => { if (q.k !== 1) return false; const [sx, sy, zc] = C.proj(q.cx, (q.y0 + q.y1) / 2, q.cz); if (sx < 4 || sx > W - 4 || sy < 4 || sy > yP - 2) return false; return Math.abs(dist[Math.round(sy) * W + Math.round(sx)] - zc) < q.r + 3; });
      if (tk) { const [sx, sy] = C.proj(tk.cx, tk.y1, tk.cz); notes.push({ take: 'U8', x: Math.round(sx), y: Math.max(0, Math.round(sy) - 2), text: 'water tank on a roof' }); } }
    { const d = sbox(C.xAt(0, EL.z), C.xAt(120, EL.z), 0, EL.top + 3.7, EL.z - 4, EL.z + 4); box('U9', d[0], d[1], d[2], d[3], 'the El on its bents'); }
    if (CT.lane) { const l = sbox(CT.lane.x0, CT.lane.x1, 0, CT.lane.h, CT.lane.z0, CT.lane.z0); box('U10', l[0], l[1], l[2], Math.min(l[3], yP - l[1]), 'the line runs through this block'); }
    if (pl[0]) box('U11', pl[0].sx - 4, pl[0].sy - 40, 40, 40, 'steam bends in the wind');
    box('U12', 0, 0, W, 8, 'dark band along the top');
    { const c = (P.clouds ?? CLOUDS)[0], span = W + 140, cx = ((((c.x + tm * 0.7) % span) + span) % span) - 70; box('U13', cx - c.w / 2, c.base - c.h * 1.2, c.w, c.h * 1.3, 'cumulus lit from the sun side'); }
    box('U14', BIRDS.x - BIRDS.rx - 4, BIRDS.y - BIRDS.ry - 4, BIRDS.rx * 2 + 8, BIRDS.ry * 2 + 8, 'birds wheel over the roofs');
    return { L, notes, keepOut, shadow, C, sun, plumes: pl, train: tb, parapet: yP };
  },

  // birds (U14, Meryon r3): a few wheel slowly over the roofs on the 2x layer, gliding, wings held in a shallow V
  fx(g, flags, P, t, ex) {
    if (!flags.motion) return;
    g.fillStyle = SP_PAL['cga16-muted'].grey[0];
    for (let k = 0; k < 6; k++) {
      const a = t * (0.32 + hash2(k, 3) * 0.08) + (k * TAU) / 6 + hash2(k, 5), r = 0.7 + hash2(k, 7) * 0.3;
      const X = Math.round((BIRDS.x + Math.cos(a) * BIRDS.rx * r) * 2), Y = Math.round((BIRDS.y + Math.sin(a) * BIRDS.ry * r + Math.sin(t * 0.9 + k) * 1.5) * 2);
      const tilt = Math.sin(a) > 0 ? 1 : 0; // the near half of the circle: wings flatter
      g.fillRect(X - 2, Y - 1 + tilt, 1, 1); g.fillRect(X - 1, Y, 1, 1); g.fillRect(X, Y, 1, 1); g.fillRect(X + 1, Y - 1 + tilt, 1, 1);
    }
  },

  // the sun's shadows (U4): shadowed pixels keep only the sky's fill; flat faces pulled to their step's centre
  post(F, flags, P, t, ex) {
    // the forms pass gets no light, but its flat faces are pulled to step centres too (no stipple on flat colour)
    if (!flags.light) { flatten.call(this, F, flags, ex.L); return; }
    const sh = ex.shadow;
    for (let i = 0; i < W * H; i++) if (sh[i] === 1) F.I[i] = 0.26 + Math.max(0, -F.nrm[i * 3 + 1]) * 0.06;
    flatten.call(this, F, flags, ex.L);
  },
};
}
