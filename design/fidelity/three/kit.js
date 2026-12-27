// three/kit.js: the shared kit for "textured" (<v>3t) set pieces rendered with three.js. Spike code, this page only.
// One WebGL renderer for the whole page renders a scene at 300 × 170, then a post pass turns it into pixel art:
// cheap AO, a 1 px dark edge from depth and normal breaks, faint static grain, and a Bayer 4×4 ordered dither onto a
// small palette per material band (each band = the scene's own ramps, plus cool and in-game (S2) variants).
// Read THREE-PORT.md before using it. Scene coordinates everywhere: x right, y up, z AWAY from the camera (metres).
import * as THREE from './three.module.js';
export { THREE };
export const W = 300, H = 170;

// ---- noise and colour ------------------------------------------------------------------------------------------------
export const hash2 = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
// tileable value noise: period p cells
export function tnoise(x, y, p) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const m = (k) => ((k % p) + p) % p, h = (i, j) => hash2(m(i), m(j) + 977);
  const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const hx = (h) => { if (!/^#[0-9a-f]{6}$/i.test(h)) throw new Error(`three kit: expected #rrggbb, got ${h}`); return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; };
export const toHex = (c) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
export const mix3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
// the page's ramp builder (same as the 3d takes' mk): shadow → mid → highlight in n steps
export function ramp(sh, mid, hi, n = 7) {
  const a = hx(sh), b = hx(mid), c = hx(hi), m = Math.round(0.68 * (n - 1)), out = [];
  for (let k = 0; k < n; k++) out.push(toHex(k <= m ? mix3(a, b, k / m) : mix3(b, c, (k - m) / (n - 1 - m))));
  return out;
}
// a face turned from the sun: the ramp mixed toward a cool tint (the 3d takes' `_c` ramps)
export const coolOf = (r, to = '#3c5090', k = 0.34, sc = 0.9) => r.map((h) => toHex(mix3(hx(h), hx(to), k).map((v) => v * sc)));
// the in-game dim (rule S2): quieter, same hue family (the 3d takes' `~s2` ramps)
export const quietOf = (r, to = '#4d4844', k = 0.4, sc = 0.84) => r.map((h) => toHex(mix3(hx(h), hx(to), k).map((v) => v * sc)));
// setS2Style('grey' | 'rich'): the in-game dim's style. grey (as the game): the S2 rows, each colour mixed toward grey.
// rich (owner, 2026-12-22, round 18: "don't wash everything out"): the pixel's light is lowered and matched in its band's
// own colours, so the set piece steps back darker with its hues, saturation and shading kept. The page sets rich on the
// props page (the start of the grading pass).
let S2STYLE = 'grey', RICHDIM = 0.74;
// setRichDim(v): the rich dim's light, 0.3..1 (1 = no dim); the props page's visibility panel sets it per layer
export function setRichDim(v) { if (!(v >= 0.3 && v <= 1)) throw new Error(`three kit: rich dim ${v}, want 0.3..1`); RICHDIM = v; }
// what the page asks for now, for a scene whose own shader finds its colours (Libraries' room; frame()'s `exact`)
export const asked = () => ({ style: S2STYLE, dim: RICHDIM, depth: KDEPTH, scale: globalThis.SP_PHONE?.scale ?? SCALE }); // the phone's shot: how much finer a pixel sees than the approved picture's (phone.js)
export function setS2Style(s) { if (s !== 'grey' && s !== 'rich') throw new Error(`three kit: S2 style ${s}, want grey or rich`); S2STYLE = s; }

// ---- palette: bands of colours the post pass may use -------------------------------------------------------------------
// bands: [{ name, ramps: [[hex…], …], cool = true, s2To = '#4d4844' }]. Band 0 is the background (sky): no edges, no AO.
// A band holds every colour of its ramps (+ their cool variants), at most 32; its S2 row holds the same colours quieted.
const PCOLS = 128, PROWS = 64, BASE_COLS = 32;
// Colour depth (the page's Colours, per layer: 0 as the game, 2 richer, 3 most; owner 2026-12-21: "more color depth
// options per-layer ... i still cannot tell what things really are"). The page sets it before each draw; at depth d
// every gap between neighbouring colours of a ramp gets 2^d - 1 in-between shades mixed in linear light, like the
// drawn versions' compileRamps. Depth 0 is byte-for-byte the old palette. Every colour a texture holds is added to
// window.SP_KIT_COLOURS so the checker accepts the in-between shades as palette colours.
let KDEPTH = 0;
export function setDepth(d) { if (!(Number.isInteger(d) && d >= 0 && d <= 3)) throw new Error(`three kit: colour depth ${d}, want 0..3`); KDEPTH = d; }
const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const unlin = (v) => Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055));
function denseRamp(cs, steps) { // cs: [[r,g,b]…] -> with steps-1 mixes in each gap
  if (steps <= 1 || cs.length < 2) return cs;
  const out = [cs[0]];
  for (let i = 1; i < cs.length; i++) {
    const a = cs[i - 1], b = cs[i];
    for (let s = 1; s < steps; s++) { const t = s / steps; out.push([0, 1, 2].map((c) => unlin(lin(a[c]) + (lin(b[c]) - lin(a[c])) * t))); }
    out.push(b);
  }
  return out;
}
// mode: the scene's palette mode; anything but 'full' snaps every colour to the layer palette (the checker demands it)
export function palette(bands, { mode = 'full' } = {}) {
  if (bands.length > 32) throw new Error(`three kit: ${bands.length} bands, at most 32`);
  const snap = mode === 'full' ? (h) => h : (h) => { const P = window.NULLION?.pal; if (!P) throw new Error('three kit: a palette mode needs window.NULLION.pal (the review page)'); return P.snapColor(h, mode); };
  const index = {};
  // per band: its ramps (and their cool variants), each as snapped colours and as snapped quiet (S2) colours
  const rows = bands.map((b, i) => {
    index[b.name] = i;
    const ramps = b.cool !== false ? b.ramps.concat(b.ramps.map((r) => coolOf(r))) : b.ramps;
    const n = ramps.reduce((s, r) => s + r.length, 0);
    if (n > BASE_COLS) throw new Error(`three kit: band ${b.name} has ${n} colours, at most ${BASE_COLS}`);
    const snapB = b.own ? (h) => h : snap; // own: a band that keeps its colours in a one-colour palette mode (critters)
    return ramps.map((r) => ({ base: r.map((h) => hx(snapB(h))), s2: quietOf(r, b.s2To ?? '#4d4844', b.s2k ?? 0.4, b.s2s ?? 0.84).map((h) => hx(snapB(h))) }));
  });
  const texes = new Map();
  window.SP_KIT_COLOURS ??= new Set();
  const texFor = (depth) => {
    if (texes.has(depth)) return texes.get(depth);
    const data = new Uint8Array(PCOLS * PROWS * 4), colours = [];
    rows.forEach((ramps, i) => {
      let d = depth, base, s2;
      for (;; d--) { // a band too full for this depth takes fewer in-between shades
        const steps = 2 ** d;
        base = ramps.flatMap((r) => denseRamp(r.base, steps)); s2 = ramps.flatMap((r) => denseRamp(r.s2, steps));
        if (base.length <= PCOLS) break;
      }
      base.forEach((c, k) => { data.set([...c, 255], (i * PCOLS + k) * 4); data.set([...s2[k], 255], ((i + 32) * PCOLS + k) * 4); colours.push(c, s2[k]); });
    });
    for (const c of colours) window.SP_KIT_COLOURS.add((c[0] << 16) | (c[1] << 8) | c[2]);
    const tex = new THREE.DataTexture(data, PCOLS, PROWS, THREE.RGBAFormat);
    tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.needsUpdate = true;
    const out = { tex, colours: new Set(colours.map((c) => toHex(c))) }; texes.set(depth, out); return out;
  };
  return { bands, index, get tex() { return texFor(KDEPTH).tex; }, get colours() { return texFor(KDEPTH).colours; },
    band: (n) => { const i = index[n]; if (i === undefined) throw new Error(`three kit: unknown band ${n}`); return i; } };
}

// ---- noisy canvas textures (64–128 px, nearest filtering, tile in world metres via worldUV) ------------------------------
// fn(x, y) returns a grey value 0..1 (a multiplier for the material colour) or [r, g, b] 0..255.
// In the game it is only asked for: its picture is painted a row at a time before the room is drawn (paintSome, which page.js's warm works off), and whatever is left
// of it when somebody asks for the canvas, as the renderer does the first time something wears it. Painting them was most of the longest steps of building a room
// (2026-12-26). fn may not lean on what changes after the call. after(g): what is drawn over it once it is painted.
const UNPAINTED = new Map(); // canvas -> paints its next row and says whether that was the last, in the order they were asked for
export function canvasTex(size, fn, { h = size, colour = false, after = null } = {}) {
  const c = document.createElement('canvas'); c.width = size; c.height = h;
  let rows = (function* () {
    const g = c.getContext('2d'), img = g.createImageData(size, h);
    for (let y = 0; y < h; y++, yield) for (let x = 0; x < size; x++) {
      const v = fn(x, y), p = (y * size + x) * 4;
      if (typeof v === 'number') { const q = Math.max(0, Math.min(255, Math.round(v * 255))); img.data[p] = img.data[p + 1] = img.data[p + 2] = q; }
      else { img.data[p] = v[0]; img.data[p + 1] = v[1]; img.data[p + 2] = v[2]; }
      img.data[p + 3] = 255;
    }
    g.putImageData(img, 0, 0); after?.(g);
  })();
  const t = new THREE.CanvasTexture(c);
  // once it is painted the plain canvas takes the painter's place, and what fn held on to (a wall's own points) can go
  const row = () => { if (!rows.next().done) return false; rows = fn = after = null; UNPAINTED.delete(c); Object.defineProperty(t.source, 'data', { value: c, writable: true, enumerable: true, configurable: true }); return true; };
  if (globalThis.SP_GAME) { UNPAINTED.set(c, row); Object.defineProperty(t.source, 'data', { get() { while (!row()); return c; }, enumerable: true, configurable: true }); } else while (!row()); // (a clone of the texture has the same source)
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestMipmapNearestFilter;
  t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.userData.colour = colour;
  return t;
}
/** Paint what textures are still to be painted, for `ms`. Whether any is left. */
export function paintSome(ms) { for (const end = performance.now() + ms; UNPAINTED.size; ) { UNPAINTED.values().next().value(); if (performance.now() >= end) break; } return UNPAINTED.size > 0; }
// ---- a room built a little at a time --------------------------------------------------------------------------------------
// In the game nothing may hold the page for long (page.js's warm; 2026-12-26: a room built during the first question stopped a phone for a third of a second). compile(draw, upTo, ms) builds for so many ms; false: it stopped part of the way. Then goOn(ms) builds on until it says true, and
// compile is asked again. What may stop is a generator run by inParts; scripts/world3d/steps.mjs makes generators of the scenes' and the ways' long functions as they are packed.
const LATER = new Error('three kit: more to build, but not now'), OPEN = new Map(); // whose -> { key, steps }: begun and not taken yet
let UNTIL = Infinity, STOPPED = null;
/** Take steps until the turn is over, at least one. Whether they are all done. */
function run(o) { while (!o.done) { let q; try { q = o.steps.next(); } catch (e) { q = { done: true }; o.failed = e; } if (q.done) { o.done = true; o.value = q.value; } else if (performance.now() >= UNTIL) return false; } return true; } // (what fails is thrown to whoever asks for it)
const turn = (ms, f) => { if (UNTIL !== Infinity) throw new Error('three kit: a turn inside a turn'); UNTIL = performance.now() + ms; try { return f(); } finally { UNTIL = Infinity; } };
/** What steps() (a generator) returns. While a room is being built it may stop part of the way (compile catches that); asked again for the same picture (the first argument says which: a shot, a name), it goes on.
 * `who` has one under way at a time: a building turn that asks for another is a mistake. A picture on the screen (no turn's time runs) may come between two turns: what it asks for is there whole when it is drawn. If that is what is
 * half built, it is finished for both; if it is another (the room at another moment), it is made beside it, and what is half built goes on afterwards as if nothing had been. So two of steps() may be under way: what they share must be right after each step. */
export function inParts(who, [of], steps) {
  const key = JSON.stringify(of); let o = OPEN.get(who); if (o && o.key !== key && UNTIL === Infinity && !SHOT?.compile) return through(steps());
  if (o && o.key !== key) throw new Error(`three kit: asked for ${key} while ${o.key} is half built`);
  if (!o) OPEN.set(who, (o = { key, steps: steps(), done: false }));
  if (!run(o)) { STOPPED = o; throw LATER; }
  OPEN.delete(who); if (o.failed) throw o.failed; return o.value;
}
/** The same steps, all at once. */
export function through(steps) { for (;;) { const q = steps.next(); if (q.done) return q.value; } }
/** Build on where compile stopped. Whether that part is done (then ask compile again). */
export function goOn(ms) { if (!STOPPED) throw new Error('three kit: nothing was stopped'); if (turn(ms, () => run(STOPPED))) STOPPED = null; return !STOPPED; }
const fr = (v) => v - Math.floor(v);
export const tex = {
  // setts in staggered courses: per-stone tone, dark joints, a lit upper edge, specks
  cobbles({ size = 128, cols = 10, rows = 10, seed = 1, joint = 0.55, vary = 0.16 } = {}) {
    const cw = size / cols, ch = size / rows;
    return canvasTex(size, (x, y) => {
      const r = Math.floor(y / ch), off = r & 1 ? cw / 2 : 0, c = Math.floor((x + off) / cw), u = fr((x + off) / cw), v = fr(y / ch);
      const e = Math.min(u, 1 - u) * cw, f = Math.min(v, 1 - v) * ch, cc = ((c % cols) + cols) % cols;
      if (e < 1 || f < 1) return joint + hash2(x, y + seed) * 0.08;
      const st = hash2(cc + seed * 31, r + seed * 7);
      let t = 0.86 + (st - 0.5) * vary * 2 + (tnoise(x / 6, y / 6, size / 6) - 0.5) * 0.08 + (hash2(x * 3 + seed, y) - 0.5) * 0.06;
      if (e < 2.2 || f < 2.2) t -= 0.07; if (v < 0.28 && f >= 1) t += 0.05; if (hash2(cc * 7 + seed, r * 3) > 0.93) t -= 0.14;
      return t;
    });
  },
  // big flags: seams, slow mottling, a few cracks
  flagstones({ size = 128, n = 2, seed = 2 } = {}) {
    const s = size / n;
    return canvasTex(size, (x, y) => {
      const i = Math.floor(x / s), j = Math.floor(y / s), u = fr(x / s), v = fr(y / s);
      if (u * s < 1 || v * s < 1) return 0.62;
      let t = 0.9 + (hash2(i + seed, j) - 0.5) * 0.12 + (tnoise(x / 9, y / 9, size / 9) - 0.5) * 0.1 + (hash2(x, y * 7 + seed) - 0.5) * 0.06;
      if (Math.abs(fr(u * 1.7 + v * 0.6 + hash2(i, j)) - 0.5) < 0.012 && hash2(i * 5, j + seed) > 0.5) t -= 0.12;
      return t;
    });
  },
  // plaster: soft mottling, patched repairs, rain stains running down from the top, a few cracks
  plaster({ size = 128, seed = 3, patches = 7, stains = 6 } = {}) {
    const R = rng(seed), P = [], S = [];
    for (let k = 0; k < patches; k++) P.push([R() * size, R() * size, 6 + R() * 16, 4 + R() * 10, (R() - 0.5) * 0.16]);
    for (let k = 0; k < stains; k++) S.push([R() * size, 3 + R() * 3, 20 + R() * 50]);
    return canvasTex(size, (x, y) => {
      let t = 0.92 + (tnoise(x / 10, y / 10, size / 10) - 0.5) * 0.08 + (tnoise(x / 3, y / 3, size / 3) - 0.5) * 0.05 + (hash2(x + seed, y) - 0.5) * 0.04;
      for (const [px, py, w, h, d] of P) if (Math.abs(x - px) < w && Math.abs(y - py) < h) t += d * (Math.abs(x - px) > w - 1 || Math.abs(y - py) > h - 1 ? 0.5 : 1);
      for (const [sx, sw, sl] of S) { const dx = Math.abs(x - sx + Math.sin(y * 0.2) * 1.2); if (dx < sw && y < sl) t -= 0.1 * (1 - y / sl) * (1 - dx / sw); }
      return t;
    });
  },
  // roof tiles in courses: each course a dark lap line, each tile lighter at its top
  tiles({ size = 64, rows = 4, cols = 4, seed = 4 } = {}) {
    const rh = size / rows, cw = size / cols;
    return canvasTex(size, (x, y) => {
      const r = Math.floor(y / rh), off = r & 1 ? cw / 2 : 0, c = Math.floor((x + off) / cw), v = fr(y / rh), u = fr((x + off) / cw);
      if (v > 0.84) return 0.5; if (u * cw < 1) return 0.7;
      return 0.84 + (hash2(c + seed, r) - 0.5) * 0.2 + (0.5 - v) * 0.12 + (hash2(x, y + seed) - 0.5) * 0.06;
    });
  },
  // planks: n boards with grain streaks and dark joints
  planks({ size = 64, n = 8, seed = 5 } = {}) {
    const bh = size / n;
    return canvasTex(size, (x, y) => {
      const b = Math.floor(y / bh), v = fr(y / bh);
      if (v * bh < 1) return 0.55;
      return 0.86 + (hash2(b + seed, 1) - 0.5) * 0.16 + (tnoise(x / 10, y * 1.5, size / 10) - 0.5) * 0.14 + (hash2(x * 5, b) - 0.5) * 0.05;
    });
  },
  // louvred shutter slats (for a box face mapped 0..1)
  slats({ size = 32, n = 8 } = {}) {
    const s = size / n;
    return canvasTex(size, (x, y) => (x < 2 || x > size - 3 ? 0.78 : fr(y / s) < 0.3 ? 0.62 : 0.92 + (hash2(x, y) - 0.5) * 0.06));
  },
  // dressed stone blocks with mortar
  ashlar({ size = 64, rows = 8, cols = 4, seed = 6 } = {}) {
    const rh = size / rows, cw = size / cols;
    return canvasTex(size, (x, y) => {
      const r = Math.floor(y / rh), off = r & 1 ? cw / 2 : 0, c = Math.floor((x + off) / cw);
      if (fr(y / rh) * rh < 1 || fr((x + off) / cw) * cw < 1) return 1.0;
      return 0.86 + (hash2(c + seed, r) - 0.5) * 0.14 + (hash2(x, y * 3 + seed) - 0.5) * 0.06;
    });
  },
  // striped canvas (colour): two stripes across u, a faint weave
  stripes(c0, c1, { size = 64, h = 16 } = {}) {
    const a = hx(c0), b = hx(c1);
    return canvasTex(size, (x, y) => { const k = 1 + (((x + y) & 1) ? -0.04 : 0.02) + (hash2(x, y) - 0.5) * 0.05; return (x < size / 2 ? a : b).map((v) => v * k); }, { h, colour: true });
  },
  // fruit on a tray (colour): round fruits in clumps of one colour, lit from the upper left, dark gaps
  produce(colours, { size = 64, cell = 8, seed = 7 } = {}) {
    const cs = colours.map(hx), n = size / cell;
    return canvasTex(size, (x, y) => {
      const i = Math.floor(x / cell), j = Math.floor(y / cell), u = fr(x / cell) - 0.5, v = fr(y / cell) - 0.5, r = Math.hypot(u, v);
      const col = cs[Math.floor(hash2(Math.floor(i / 2) % (n / 2) + seed, Math.floor(j / 2) % (n / 2)) * cs.length)];
      if (r > 0.46) return [28, 22, 18];
      const k = 0.78 + (0.46 - r) * 0.5 + (u + v < 0 ? 0.12 : -0.08) + (hash2(i, j + seed) - 0.5) * 0.1 + (r < 0.12 && u < 0 && v < 0 ? 0.25 : 0);
      return col.map((c) => c * k);
    }, { colour: true });
  },
  // basket weave
  weave({ size = 32 } = {}) { return canvasTex(size, (x, y) => (((Math.floor(x / 4) + Math.floor(y / 3)) & 1) ? 0.72 : 0.95) + (hash2(x, y) - 0.5) * 0.08); },
  // water: soft ripple rings
  ripples({ size = 64 } = {}) { return canvasTex(size, (x, y) => 0.85 + 0.12 * Math.sin((tnoise(x / 8, y / 8, size / 8) * 6 + x / size * Math.PI * 4)) ); },
  // window glass: mullion cross and a lighter pane corner
  glass({ size = 16 } = {}) { return canvasTex(size, (x, y) => (x < 1 || y < 1 || x === size / 2 || y === size / 2 ? 0.55 : x + y < size * 0.6 ? 1.0 : 0.82)); },
};

// ---- geometry in scene coordinates (z away) --------------------------------------------------------------------------
export const V = (x, y, z) => new THREE.Vector3(x, y, -z);
// world-space UVs so textures tile at a fixed size in metres: su × sv metres per texture repeat.
// The face's dominant normal axis picks the plane; swap exchanges u and v (e.g. tile rows on a roof).
export function worldUV(geo, su, sv = su, { swap = false } = {}) {
  geo.computeVertexNormals?.();
  const p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = -p.getZ(i), ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let a, b;
    if (ax >= ay && ax >= az) { a = z; b = y; } else if (ay >= az) { a = x; b = z; } else { a = x; b = y; }
    if (swap) [a, b] = [b, a];
    uv[i * 2] = a / su; uv[i * 2 + 1] = b / sv;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}
// an axis-aligned box from x0..x1, y0..y1, z0..z1 (scene coords), shadows on
export function box(x0, x1, y0, y1, z0, z1, mat, { uv = null, swap = false } = {}) {
  const g = new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0));
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, -(z0 + z1) / 2);
  if (uv) worldUV(g, uv[0], uv[1] ?? uv[0], { swap });
  return shadowed(new THREE.Mesh(g, mat));
}
// a flat polygon from scene points (convex, in order); uvs from the given fn(p) -> [u, v], or world-mapped
// face: a scene-coord direction the front side should face (the winding is flipped to match)
export function poly(pts, mat, { uv = null, uvFn = null, face = null, swap = false } = {}) {
  if (face) {
    const [a, b, c] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    // normal in three coords (z flipped) vs face in three coords
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[0] * face[0] + n[1] * face[1] + n[2] * face[2] > 0) pts = [...pts].reverse(); // scene-space handedness is mirrored
  }
  const pos = [], uvs = [];
  for (let k = 1; k < pts.length - 1; k++) for (const p of [pts[0], pts[k], pts[k + 1]]) { pos.push(p[0], p[1], -p[2]); if (uvFn) uvs.push(...uvFn(p)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  if (uvFn) g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); else if (uv) worldUV(g, uv[0], uv[1] ?? uv[0], { swap });
  return shadowed(new THREE.Mesh(g, mat));
}
export function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
// instanced unit boxes: add(x0, x1, y0, y1, z0, z1) then build() -> InstancedMesh (box UVs 0..1 per face)
export function boxes(mat) {
  const list = [];
  return {
    add(x0, x1, y0, y1, z0, z1) { list.push([x0, x1, y0, y1, z0, z1]); },
    build() {
      const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, Math.max(1, list.length)), o = new THREE.Object3D();
      list.forEach(([x0, x1, y0, y1, z0, z1], i) => { o.position.set((x0 + x1) / 2, (y0 + y1) / 2, -(z0 + z1) / 2); o.scale.set(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
      m.count = list.length; return shadowed(m);
    },
  };
}

// ---- materials ------------------------------------------------------------------------------------------------------
// mat(band, colour, { map, flat, side, phong }): a Lambert (or Phong) material tagged with its palette band.
// `flat` is the colour shown when textures are off (defaults to colour; give one for colour textures like stripes).
export function mat(band, colour, o = {}) {
  const M = o.phong ? THREE.MeshPhongMaterial : THREE.MeshLambertMaterial;
  const m = new M({ color: colour, map: o.map ?? null, side: o.side ?? THREE.FrontSide, ...(o.phong ? { shininess: o.shininess ?? 40, specular: o.specular ?? 0x333333 } : {}) });
  if (o.emissive) m.emissive = new THREE.Color(o.emissive);
  m.userData.band = band; m.userData.flat = o.flat ?? (o.map?.userData.colour ? null : colour);
  if (m.userData.flat === null) throw new Error(`three kit: band ${band}: a colour texture needs a flat colour for the untextured passes`);
  return m;
}
/**
 * Water that reads as water (owner, 2026-12-21: water kept reading as plain floor). Darker than the floor it sits in,
 * glossy so every point light leaves a mirrored glint on it, a moving ripple texture, and a bright edge where it meets
 * walls. `waterSurface` builds the sheet and its edges; call `tick(t)` from the scene's motion (freeze t for stills).
 *   const w = waterSurface(-4, 4, 2, 30, 0.1, water('pool', '#2a4a66'), mat('foam', '#cfe8f0'));
 *   scene.add(w.group); ... w.tick(t);
 */
export function water(band, colour, { shine = 90, dark = 0.6, size = 64 } = {}) {
  const map = tex.ripples({ size }); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(6, 6);
  const c = toHex(hx(colour).map((v) => v * dark));
  return mat(band, c, { phong: true, shininess: shine, specular: 0xffffff, map });
}
export function waterSurface(x0, x1, z0, z1, y, waterMat, edgeMat, { edgeW = 0.18, edges = 'nsew' } = {}) {
  if (!waterMat?.map) throw new Error('three kit: waterSurface wants a water() material');
  const g = new THREE.Group();
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), waterMat);
  sheet.rotation.x = -Math.PI / 2; sheet.position.copy(V((x0 + x1) / 2, y, (z0 + z1) / 2)); sheet.receiveShadow = true; g.add(sheet);
  const e = edgeW, h = 0.02;
  if (edges.includes('n')) g.add(box(x0, x1, y, y + h, z1 - e, z1, edgeMat));
  if (edges.includes('s')) g.add(box(x0, x1, y, y + h, z0, z0 + e, edgeMat));
  if (edges.includes('w')) g.add(box(x0, x0 + e, y, y + h, z0, z1, edgeMat));
  if (edges.includes('e')) g.add(box(x1 - e, x1, y, y + h, z0, z1, edgeMat));
  return { group: g, tick(t) { waterMat.map.offset.set((t * 0.021) % 1, (t * 0.013) % 1); } };
}

// the pass flags (light, tex) choose a variant of every material; motion is the scene's job (freeze t)
function variant(m, fl) {
  if (m.userData.onFlags) { m.userData.onFlags(fl); return m; }
  if (m.userData.band === undefined) throw new Error('three kit: a material without a band (use mat())');
  const key = fl.light === false ? 'flat' : fl.tex === false ? 'untex' : 'full';
  if (key === 'full') return m;
  const vs = (m.userData.variants ??= {});
  if (!vs[key]) {
    const colour = m.map ? m.userData.flat : m.color.getHex();
    const v = key === 'flat' ? new THREE.MeshBasicMaterial({ color: colour, side: m.side }) : m.clone();
    if (key === 'untex') { v.map = null; v.color = new THREE.Color(colour); }
    v.userData = { band: m.userData.band, prop: m.userData.prop, critter: m.userData.critter };
    vs[key] = v;
  }
  return vs[key];
}

// ---- the stage: one renderer, render targets and the post pass, shared by every 3t scene on the page -------------------
let STAGE = null;
const ID_VS = `varying vec3 vN;
void main() {
  vec3 n = normal; vec4 p = vec4(position, 1.0);
  #ifdef USE_INSTANCING
    p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
  #endif
  vN = normalize(normalMatrix * n);
  gl_Position = projectionMatrix * modelViewMatrix * p;
}`;
const ID_FS = `uniform float band; varying vec3 vN;
void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; gl_FragColor = vec4(n * 0.5 + 0.5, band / 255.0); }`;
const POST_FS = `
uniform sampler2D tColor, tId, tDepth, tPal;
uniform mat4 invProj; uniform vec2 res;
uniform float spread, grain, edge, crease, ao, s2, lit, s2map, richDim, exact; // exact: band 0 is a room whose shader has matched its own colours already
varying vec2 vUv;
vec3 vpos(vec2 p) { vec2 uv = (p + 0.5) / res; float d = texture2D(tDepth, uv).x; vec4 v = invProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
float iz(vec2 p) { return 1.0 / max(1e-4, -vpos(p).z); }
vec4 idAt(vec2 p) { return texture2D(tId, (p + 0.5) / res); }
float rawBand(vec2 p) { return floor(idAt(p).a * 255.0 + 0.5); }
// a prop's pixels carry band + 64 (mat userData.prop): they never take the in-game dim (their bloom is the page's, lastPropMask)
float isProp(vec2 p) { return step(63.5, rawBand(p)); }
float band(vec2 p) { return mod(rawBand(p), 32.0); } // + 32 an in-world indicator (mesh userData.fx), + 64 a prop, + 128 a critter
float isFx(vec2 p) { return step(0.5, mod(floor(rawBand(p) / 32.0), 2.0)); }
vec3 nrm(vec2 p) { return idAt(p).rgb * 2.0 - 1.0; }
float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float h21(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 toSRGB(vec3 c) { c = max(c, 0.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main() {
  vec2 p = floor(gl_FragCoord.xy);
  vec3 c = toSRGB(texture2D(tColor, vUv).rgb * (rawBand(p) > 191.5 ? 0.66 : 1.0)); // a critter in its own colours: the sun would wash its whites out
  float b = band(p), prop = isProp(p);
  if (b > 0.5) {
    // silhouettes: this pixel is the near side of a depth jump (inverse depth is planar in screen space, so planes give 0)
    float z0 = iz(p), lx = 2.0 * z0 - iz(p - vec2(1, 0)) - iz(p + vec2(1, 0)), ly = 2.0 * z0 - iz(p - vec2(0, 1)) - iz(p + vec2(0, 1));
    float sil = step(0.12 * z0, max(lx, ly));
    // creases: a normal break against a neighbour at about the same depth (one side only, so 1 px)
    vec3 n0 = nrm(p); float cr = 0.0;
    for (int k = 0; k < 2; k++) { vec2 q = p + (k == 0 ? vec2(1, 0) : vec2(0, -1)); if (band(q) > 0.5 && abs(iz(q) - z0) < 0.08 * z0 && dot(n0, nrm(q)) < 0.72) cr = 1.0; }
    // cheap AO: neighbours in front of this pixel's tangent plane, within a metre or so
    vec3 P0 = vpos(p); float occ = 0.0;
    for (int k = 0; k < 8; k++) {
      float a = float(k) * 0.785398 + 0.4, r = k < 4 ? 2.0 : 4.0;
      vec3 d = vpos(p + floor(vec2(cos(a), sin(a)) * r + 0.5)) - P0; float l = length(d);
      occ += max(0.0, dot(n0, d / max(l, 1e-4)) - 0.15) * (1.0 - smoothstep(0.3, 1.6, l));
    }
    c *= 1.0 - ao * clamp(occ / 4.0, 0.0, 1.0);
    c *= 1.0 - edge * sil; c *= 1.0 - crease * cr * (1.0 - sil);
  }
  // the background (band 0) gets no grain and a gentler dither: a sky should stay quiet
  c += (h21(p) - 0.5) * grain * step(0.5, b);
  vec3 q = c + (bayer4(p) - 0.5) * spread * (b > 0.5 ? 1.0 : 0.6);
  // dimmed: the grey style matches the S2 row (as the game); the rich style lowers the light and matches the base row
  bool dimmed = s2 > 0.5 && prop < 0.5 && isFx(p) < 0.5 && (s2map < 0.5 || b > 0.5); // rich: the sky keeps its colours (a ramp step turns its orange blue)
  if (dimmed && s2map > 0.5) q *= richDim;
  float row = b + (dimmed && s2map < 0.5 ? 32.0 : 0.0), best = 1e9; vec3 outc = vec3(1.0, 0.0, 1.0);
  bool own = rawBand(p) > 191.5; // a critter in its own colours (userData.own)
  if (!own) for (int i = 0; i < 128; i++) {
    vec4 e = texture2D(tPal, vec2((float(i) + 0.5) / 128.0, (row + 0.5) / 64.0));
    if (e.a < 0.5) break; // a band's colours fill its row from the left (palette())
    vec3 dd = q - e.rgb; float dist = dd.r * dd.r * 3.0 + dd.g * dd.g * 4.0 + dd.b * dd.b * 2.0;
    if (dist < best) { best = dist; outc = e.rgb; }
  }
  if (own) outc = floor(clamp(c, 0.0, 1.0) * 24.0 + 0.5) / 24.0; // the drawing's, lit by the scene, not matched to the palette
  if (exact > 0.5 && b < 0.5 && prop < 0.5) outc = c;
  gl_FragColor = vec4(outc, rawBand(p) / 255.0); // who is where goes along with the colour, so one reading fetches both (complete())
}`;
function stage(scale = 1) {
  if (scale !== 1) return scaledStage(scale);
  if (STAGE) return STAGE;
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
  const r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!r.capabilities.isWebGL2) throw new Error('three kit: WebGL2 unavailable');
  r.debug.checkShaderErrors = !globalThis.SP_GAME; // asking for a shader's log makes the page wait for the graphics chip: in the workshop only
  r.setPixelRatio(1); r.setSize(W, H, false);
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.shadowMap.autoUpdate = false;
  r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NoToneMapping;
  const nearest = { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter };
  const rtColor = new THREE.WebGLRenderTarget(W, H, { ...nearest, type: THREE.HalfFloatType });
  rtColor.depthTexture = new THREE.DepthTexture(W, H); rtColor.depthTexture.type = THREE.UnsignedIntType;
  const rtId = new THREE.WebGLRenderTarget(W, H, { ...nearest, type: THREE.UnsignedByteType });
  rtId.depthTexture = new THREE.DepthTexture(W, H); rtId.depthTexture.type = THREE.UnsignedIntType;
  const rtOut = new THREE.WebGLRenderTarget(W, H, { ...nearest, type: THREE.UnsignedByteType });
  const post = new THREE.ShaderMaterial({
    uniforms: { tColor: { value: rtColor.texture }, tId: { value: rtId.texture }, tDepth: { value: rtColor.depthTexture }, tPal: { value: null },
      invProj: { value: new THREE.Matrix4() }, res: { value: new THREE.Vector2(W, H) },
      spread: { value: 0.07 }, grain: { value: 0.03 }, edge: { value: 0.45 }, crease: { value: 0.18 }, ao: { value: 0.35 }, s2: { value: 0 }, lit: { value: 1 }, s2map: { value: 0 }, richDim: { value: 0.74 }, exact: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: POST_FS, depthTest: false, depthWrite: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post); quad.frustumCulled = false;
  const postScene = new THREE.Scene(); postScene.add(quad);
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const idMats = new Map();
  const idMat = (band, side) => {
    const k = band + '|' + side;
    if (!idMats.has(k)) idMats.set(k, new THREE.ShaderMaterial({ uniforms: { band: { value: band } }, vertexShader: ID_VS, fragmentShader: ID_FS, side }));
    return idMats.get(k);
  };
  const buf = new Uint8Array(W * H * 4);
  return (STAGE = { r, rtColor, rtId, rtOut, post, postScene, postCam, idMat, buf });
}
// a finer frame (the page's pixel size, owner 2026-12-20): the same renderer, its own targets and post pass at
// round(W*s) x round(H*s); the camera is unchanged (same aspect), so the picture is the same framing in more pixels
const SCALED = new Map();
function scaledStage(scale) {
  if (SCALED.has(scale)) return SCALED.get(scale);
  const w = Math.round(W * scale), h = Math.round(H * scale);
  if (Math.abs(w / h - W / H) > 0.01) throw new Error(`three kit: scale ${scale} changes the frame's shape (${w}x${h})`);
  return sizedStage(scale, w, h);
}
// the same for any size (key: the scale, or the phone's 'w x h': its upright shot has a camera and a shape of its own)
function sizedStage(scale, w, h) {
  if (SCALED.has(scale)) return SCALED.get(scale);
  const base = stage(1);
  const nearest = { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter };
  const rtColor = new THREE.WebGLRenderTarget(w, h, { ...nearest, type: THREE.HalfFloatType });
  rtColor.depthTexture = new THREE.DepthTexture(w, h); rtColor.depthTexture.type = THREE.UnsignedIntType;
  const rtId = new THREE.WebGLRenderTarget(w, h, { ...nearest, type: THREE.UnsignedByteType });
  rtId.depthTexture = new THREE.DepthTexture(w, h); rtId.depthTexture.type = THREE.UnsignedIntType;
  const rtOut = new THREE.WebGLRenderTarget(w, h, { ...nearest, type: THREE.UnsignedByteType });
  const post = base.post.clone();
  post.uniforms = THREE.UniformsUtils.clone(base.post.uniforms);
  post.uniforms.tColor.value = rtColor.texture; post.uniforms.tId.value = rtId.texture; post.uniforms.tDepth.value = rtColor.depthTexture;
  post.uniforms.res.value = new THREE.Vector2(w, h);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post); quad.frustumCulled = false;
  const postScene = new THREE.Scene(); postScene.add(quad);
  const S = { r: base.r, rtColor, rtId, rtOut, post, postScene, postCam: base.postCam, idMat: base.idMat, buf: new Uint8Array(w * h * 4), w, h, scale };
  for (const [k, o] of SCALED) if (SCALED.size > 1) { for (const t of [o.rtColor, o.rtId, o.rtOut]) { t.depthTexture?.dispose(); t.dispose(); } o.post.dispose(); finishGone(o); SCALED.delete(k); } // fullscreen sizes are big: keep only the last two
  SCALED.set(scale, S); return S;
}
// setScale(s): the page asks for finer frames (1 = the game's size, the default); lastHi() is the last finer frame
// drawn ({ w, h, data: RGBA top row first }) or null. frame() still writes the game-size img as always (each game
// pixel takes the finer pixel at its centre), so scenes and the engine behave the same at any scale.
let SCALE = 1, HI = null;
export function setScale(s) { if (!(s >= 1 && s <= 8)) throw new Error(`three kit: scale ${s}, want 1..8`); SCALE = s; }
export const lastHi = () => HI;
// lastPropMask(): the last frame's prop pixels (Uint8Array W*H, 1 = a prop, 2 = a critter), or null when it showed none
let PROPMASK = null, FXMASK = null, FINE = null; // FINE: a finer frame's own masks; the game-size ones are taken from them when asked for
const small = () => { if (!FINE) return; const { S, sw, prop, fx } = FINE; FINE = null; PROPMASK = new Uint8Array(W * H); FXMASK = new Uint8Array(W * H); for (let y = 0, i = 0; y < H; y++) for (let x = 0, o = S.cy[y] * sw; x < W; x++, i++) { PROPMASK[i] = prop[o + S.cx[x]]; FXMASK[i] = fx[o + S.cx[x]]; } };
export const lastPropMask = () => { small(); return PROPMASK; };
// lastFxMask(): the in-world indicators' pixels (1 a prop an indicator marks, 2 the indicator's own shapes), or null
export const lastFxMask = () => { small(); return FXMASK; };
export const renderer = () => stage().r;

// ---- material ids for the page (grade.js scopes ripple and haze by the engine's ramp ids) ----------------------------
// The page calls target(F, ids, ramps) around a 3t scene's postSnap: F is the engine frame whose F.ramp the page
// reads, ids the engine's ramp name -> id, ramps the scene's source ramps (name -> [hex…]). frame() then writes each
// pixel's ramp id from the id pass. A band's ramp name: band.ramp if given, else the band's name if it names a ramp,
// else the scene ramp equal to the band's first ramp, else the scene ramp sharing most of the band's colours. A band
// sharing no colour with any scene ramp throws.
let TARGET = null;
// shadows (optional): the props lab's contact shadows, [[pixel, tone offset], …] as PL.shadow gives them; frame()
// darkens those pixels of the 3t frame within their own band (the canvas path adds the offset before its light pass)
export function target(F, ids, ramps, shadows = null) { TARGET = F ? { F, ids, ramps, shadows } : null; }
const bandIds = new WeakMap();
function idsFor(pal, T) {
  let per = bandIds.get(pal); if (!per) bandIds.set(pal, (per = new Map()));
  if (per.has(T.ids)) return per.get(T.ids);
  const src = Object.entries(T.ramps ?? {}), out = new Int16Array(64).fill(-1);
  (pal.bands ?? []).forEach((b, i) => {
    let name = b.ramp ?? (b.name in T.ids ? b.name : null);
    if (!name) { const r0 = b.ramps[0], j = JSON.stringify(r0); name = (src.find(([, r]) => r === r0) ?? src.find(([, r]) => JSON.stringify(r) === j))?.[0] ?? null; }
    if (!name) { // a band built from slices of a ramp: the scene ramp sharing the most of its colours (first wins a tie)
      const want = new Set(b.ramps.flat().map((h) => h.toLowerCase())); let best = 0;
      for (const [n, r] of src) { if (!Array.isArray(r) || !(n in T.ids)) continue; const k = r.filter((h) => want.has(String(h).toLowerCase())).length; if (k > best) { best = k; name = n; } }
    }
    if (!name || !(name in T.ids)) throw new Error(`three kit: band ${b.name} shares no colour with any ramp of the scene (give the band ramp: '<ramp name>')`);
    out[i] = T.ids[name];
  });
  per.set(T.ids, out); return out;
}

// ---- the finish: the page's look on the graphics chip --------------------------------------------------------------------
// (owner's pick, 2026-12-25: "Move the finish to the graphics chip first")
// The same steps as page.js's visPreData, grade.js's gradeData and page.js's visPostHi, in the same order, on a finer frame that has not been read back:
//   the props lifted -> the grade -> its bloom -> scanlines and vignette -> back to the scene's own colours, dithered -> the props' glow -> the outline.
// Those stay the reference (dive/finishcheck.mjs compares the two). What it cannot do (another effect, a scene that paints on its finished frame) the page does as before.
// Textures here have their first row at the top, but for the kit's own picture (tOut), whose rows run bottom-up.
const FINBAYER = '(float(M[(p.y & 3) * 4 + (p.x & 3)]) + 0.5) / 16.0 - 0.5'; // engine.js's BAYER
const FIN_COMMON = `precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D tOut, tLut, tGlow, tBloom; uniform ivec2 size, grid; uniform vec4 vis; uniform vec3 key, adjA, adjB, bloomA; uniform int preset; uniform float gs;
uniform vec4 vig; uniform vec2 scan; uniform vec4 glow, line; uniform vec3 lineC; uniform float rim; uniform int ids, mats, cells;
out vec4 frag;
int idAt(ivec2 p) { return int(texelFetch(tOut, ivec2(p.x, size.y - 1 - p.y), 0).a * 255.0 + 0.5); }
bool hot(ivec2 p) { if (mats == 0) return true; if (cells == 1) p = ivec2((vec2((p * grid) / size) + 0.5) * vec2(size) / vec2(grid)); return ((mats >> (idAt(p) & 31)) & 1) == 1; } // a glow from chosen materials only: grade.js's region 'mat'; cells: a game pixel's material is the one at its centre, as page.js's wide picture has it
int maskOf(int a) { return a >= 128 ? 2 : a >= 64 ? 1 : 0; }
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 sv(vec3 c, float s, float v) { float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)); if (mx <= 1e-6) return vec3(0.0); float s2 = clamp((mx - mn) / mx * s, 0.0, 1.0), v2 = clamp(mx * v, 0.0, 1.0), d = mx - mn; vec3 f = d > 1e-6 ? (c - mn) / d : vec3(0.0); return v2 * (1.0 - s2 + s2 * f); }
vec3 curve(vec3 x, float k, float m) { return clamp((x - m) * k + m, 0.0, 1.0); }
vec3 graded(vec3 c) { // gradePixel with none of the preset's own darkening (the props page dims in the kit), then adjPixel
  vec3 o = c; float L;
  if (preset == 1) o = sv(c, 1.3, 1.0);
  else if (preset == 2) o = curve(sv(c, 1.55, 1.0), 1.12, 0.4);
  else if (preset == 3) { o = sv(c, 1.1, 1.0); L = lum(o); float q = (1.0 - L) * (1.0 - L); o = o * vec3(1.12, 0.88, 0.66) + q * vec3(0.07, 0.01, 0.09); }
  else if (preset == 4) { o = sv(c, 0.95, 1.0); L = lum(o); o = o * vec3(0.68, 0.86, 1.16) + vec3(L * L * 0.12, L * L * 0.1, (1.0 - L) * (1.0 - L) * 0.08); }
  else if (preset == 5) { o = sv(c, 0.7, 1.0); L = lum(o); o = vec3(0.08 + o.r * 0.8 + L * 0.03, 0.11 + o.g * 0.76, 0.12 + o.b * 0.68); }
  else if (preset == 6) { o = sv(c, 1.1, 1.0); L = lum(o) * 1.35; o = o * 0.45 + key * L * 0.55; }
  else if (preset == 7) o = curve(sv(c, 1.2, 1.0), 1.5, 0.42);
  if (adjA.z != 0.0) o = sv(o, 1.0 + adjA.z, 1.0);
  o *= 1.0 + adjA.x; if (adjA.y != 0.0) o = (o - 0.45) * (1.0 + adjA.y) + 0.45;
  if (adjB.x != 0.0) o *= vec3(1.0 + 0.18 * adjB.x, 1.0, 1.0 - 0.18 * adjB.x);
  if (adjB.y != 0.0) o *= vec3(1.0 + 0.05 * adjB.y, 1.0 - 0.14 * adjB.y, 1.0 + 0.05 * adjB.y);
  return o;
}
vec3 lifted(ivec2 p) { // visPreData: vis = lift, pop, mute
  vec4 t = texelFetch(tOut, ivec2(p.x, size.y - 1 - p.y), 0); int m = maskOf(int(t.a * 255.0 + 0.5)); vec3 c = t.rgb * 255.0; float L = dot(c, vec3(0.3, 0.59, 0.11));
  if (m > 0) { if (vis.x != 0.0 || vis.y != 0.0) c = min(vec3(255.0), (L + (c - L) * (1.0 + vis.y)) * (1.0 + vis.x)); } else if (vis.z != 0.0) c += (L - c) * vis.z;
  return floor(clamp(c, 0.0, 255.0) + 0.5) / 255.0;
}
vec3 between(sampler2D t, vec2 at, ivec2 n) { at = clamp(at, vec2(0.0), vec2(n) - 1.001); ivec2 i = ivec2(at); vec2 f = at - vec2(i); return mix(mix(texelFetch(t, i, 0).rgb, texelFetch(t, i + ivec2(1, 0), 0).rgb, f.x), mix(texelFetch(t, i + ivec2(0, 1), 0).rgb, texelFetch(t, i + ivec2(1, 1), 0).rgb, f.x), f.y); }
float bayer(ivec2 p) { int M[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5); return FIN_BAYER; }
`;
const FIN = {
  low: `uniform vec3 pick; void main() { ivec2 b = ivec2(gl_FragCoord.xy); vec3 s = vec3(0.0); float n = 0.0; for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { ivec2 p = b * 4 + ivec2(x, y); if (p.x >= size.x || p.y >= size.y) continue; n += 1.0; if (!hot(p)) continue; vec3 c = graded(lifted(p)); float k = pick.x > 0.5 ? max(c.r, max(c.g, c.b)) : lum(c); s += c * clamp((k - bloomA.x) / max(0.05, 1.0 - bloomA.x), 0.0, 1.0); } frag = vec4(s / n, 1.0); }`,
  box: `uniform sampler2D tSrc; uniform ivec2 dir; void main() { ivec2 p = ivec2(gl_FragCoord.xy), n = textureSize(tSrc, 0); vec3 s = vec3(0.0); float k = 0.0; for (int i = -2; i <= 2; i++) { ivec2 q = p + dir * i; if (any(lessThan(q, ivec2(0))) || any(greaterThanEqual(q, n))) continue; s += texelFetch(tSrc, q, 0).rgb; k += 1.0; } frag = vec4(s / k, 1.0); }`,
  snap: `uniform vec3 pick; void main() { ivec2 p = ivec2(gl_FragCoord.xy); int id = idAt(p); vec3 c = lifted(p);
    if (preset >= 0) { vec3 f = graded(c), g = bloomA.y > 0.0 ? between(tBloom, (vec2(p) + 0.5) / 4.0 - 0.5, textureSize(tBloom, 0)) * bloomA.y : vec3(0.0); if (pick.y < 0.5) f += g;
      float m = 1.0; if (scan.x > 0.0 && p.y % int(scan.y) == int(scan.y) - 1) m *= 1.0 - scan.x;
      if (vig.z > 0.0) { vec2 h = vec2(size) * 0.5; float u = clamp((length((vec2(p) + 0.5 - h) / h) - vig.x) / vig.y, 0.0, 1.0); m *= 1.0 - vig.z * u * u * (3.0 - 2.0 * u); }
      ivec3 k = clamp(ivec3(floor((f * m + bayer(p) * 0.11) * 31.0 + 0.5)), 0, 31); c = texelFetch(tLut, ivec2(k.g * 32 + k.b, k.r), 0).rgb; if (pick.y > 0.5) c = min(vec3(1.0), c + floor(g * 255.0 + 0.5) / 255.0); }
    frag = vec4(c, float(id) / 255.0); }`,
  gather: `uniform sampler2D tSnap; void main() { ivec2 c = ivec2(gl_FragCoord.xy), a = (c * size + grid - 1) / grid, b = ((c + 1) * size + grid - 1) / grid; vec3 s = vec3(0.0); for (int y = a.y; y < b.y; y++) for (int x = a.x; x < b.x; x++) { vec4 t = texelFetch(tSnap, ivec2(x, y), 0); int m = maskOf(int(t.a * 255.0 + 0.5)); if (m > 0) s += t.rgb * (m == 2 ? glow.z : 1.0); } frag = vec4(s / float((b.x - a.x) * (b.y - a.y)), 1.0); }`,
  gauss: `uniform sampler2D tSrc; uniform ivec2 dir; uniform float sigma; uniform int reach; void main() { ivec2 p = ivec2(gl_FragCoord.xy); vec3 s = vec3(0.0); float w = 0.0; for (int i = -reach; i <= reach; i++) { float k = exp(-float(i * i) / (2.0 * sigma * sigma)); w += k; ivec2 q = p + dir * i; if (any(lessThan(q, ivec2(0))) || any(greaterThanEqual(q, grid))) continue; s += texelFetch(tSrc, q, 0).rgb * k; } frag = vec4(s / w, 1.0); }`,
  last: `uniform sampler2D tSnap; vec3 lit(ivec2 p, vec4 t, int m) { vec3 c = t.rgb * 255.0; if (glow.x > 0.0) c = min(vec3(255.0), c + between(tGlow, (vec2(p) + 0.5) * vec2(grid) / vec2(size) - 0.5, grid) * glow.x * 255.0 * (m > 0 ? 0.37 : 1.0)); return floor(c + 0.5); }
    void main() { ivec2 p = ivec2(gl_FragCoord.xy); vec4 t = texelFetch(tSnap, p, 0); int id = int(t.a * 255.0 + 0.5), m = maskOf(id); vec3 c = lit(p, t, m);
      if (m == 0 && line.x > 0.0) { int w = int(line.y); ivec2 n = ivec2(-1); int nid = 0;
        for (int r = 1; r <= w && n.x < 0; r++) for (int k = 0; k < 4; k++) { ivec2 q = p + (k == 0 ? ivec2(r, 0) : k == 1 ? ivec2(-r, 0) : k == 2 ? ivec2(0, r) : ivec2(0, -r)); if (any(lessThan(q, ivec2(0))) || any(greaterThanEqual(q, size))) continue; int a = int(texelFetch(tSnap, q, 0).a * 255.0 + 0.5); if (maskOf(a) > 0) { n = q; nid = a; break; } }
        if (n.x >= 0) { bool bright = rim > 0.0 && maskOf(nid) == 2 && (nid & 32) == 0; vec3 col = lineC; float k = line.x;
          if (bright || line.z > 0.5) { vec3 o = lit(n, texelFetch(tSnap, n, 0), maskOf(nid)); col = o / max(1.0, max(o.r, max(o.g, o.b))) * 255.0; }
          if (bright) { k = line.x + (0.85 - line.x) * rim; col = mix(vec3(10.0, 12.0, 18.0), col, rim); }
          c += (col - c) * k; } }
      frag = vec4(floor(c + 0.5) / 255.0, ids == 1 ? float(id) / 255.0 : 1.0); }`,
};
const FIN_PRESETS = { game: 0, keep: 1, vivid: 2, dusk: 3, night: 4, film: 5, tint: 6, contrast: 7 };
let FINISH = null, FINMATS = null;
/** What the next frames' finish is, or null: { w, h, grade: { preset, adj, key, bloom, scanlines, vignette } or null (plain), lut (paletteLut()), vis: { lift, pop, mute, bloom, radius, critter, outline, oc }, width, rim, grid: [w, h], ids, raw }.
 * raw: the kit's own picture is read back too (the page learns new colours from it). */
export function setFinish(f) { FINISH = f; }
export const finishing = () => FINISH !== null;
/** A palette's nearest colours, a texel for every 15-bit colour, as grade.js's nearestAt has them. It takes new colours in a few at a time: grow() works for `ms`, and says whether it is done. */
export function paletteLut(bayer) {
  const n = 32768, dist = new Float32Array(n).fill(Infinity), px = new Uint8Array(n * 4), t = new THREE.DataTexture(px, 1024, 32); t.minFilter = t.magFilter = THREE.NearestFilter; for (let i = 3; i < px.length; i += 4) px[i] = 255;
  let at = 0;
  return { tex: t, get size() { return at; }, grow(pal, ms) { const t0 = performance.now(), was = at;
    while (at < pal.length && (performance.now() - t0 < ms)) { const [r, g, b] = pal[at++];
      for (let R = 0, k = 0; R < 32; R++) { const dr = (r - (R * 255) / 31) ** 2 * 0.3; for (let G = 0; G < 32; G++) { const dg = dr + (g - (G * 255) / 31) ** 2 * 0.59; for (let B = 0; B < 32; B++, k++) { const d = dg + (b - (B * 255) / 31) ** 2 * 0.11; if (d < dist[k]) { dist[k] = d; const p = k * 4; px[p] = r; px[p + 1] = g; px[p + 2] = b; } } } } }
    if (at !== was) t.needsUpdate = true; return at === pal.length; }, dispose() { t.dispose(); } };
}
function finMats() {
  if (FINMATS) return FINMATS;
  const u = { tOut: { value: null }, tLut: { value: null }, tGlow: { value: null }, tBloom: { value: null }, size: { value: new THREE.Vector2() }, grid: { value: new THREE.Vector2() }, vis: { value: new THREE.Vector4() }, key: { value: new THREE.Vector3(1, 1, 1) }, adjA: { value: new THREE.Vector3() }, adjB: { value: new THREE.Vector3() },
    bloomA: { value: new THREE.Vector3() }, preset: { value: 0 }, vig: { value: new THREE.Vector4() }, scan: { value: new THREE.Vector2() }, glow: { value: new THREE.Vector4() }, line: { value: new THREE.Vector4() }, lineC: { value: new THREE.Vector3() }, rim: { value: 0 }, ids: { value: 0 }, mats: { value: 0 }, cells: { value: 0 }, gs: { value: 1 },
    tSrc: { value: null }, tSnap: { value: null }, dir: { value: new THREE.Vector2() }, pick: { value: new THREE.Vector3() }, sigma: { value: 1 }, reach: { value: 1 } };
  const m = Object.fromEntries(Object.entries(FIN).map(([k, fs]) => [k, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: u, depthTest: false, depthWrite: false, blending: THREE.NoBlending, vertexShader: 'in vec3 position; void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FIN_COMMON.replace('FIN_BAYER', FINBAYER) + fs })]));
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m.snap), scene = new THREE.Scene(); quad.frustumCulled = false; scene.add(quad);
  return (FINMATS = { u, m, quad, scene });
}
/** The finish of S's picture; returns the target that holds it. */
function finishOn(S, f, paint, bands) {
  const { r } = S, { w, h } = S, { u, m, quad, scene } = finMats(), near = { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter, depthBuffer: false }, half = { ...near, type: THREE.HalfFloatType }, [gw, gh] = f.grid;
  const F = (S.fin ??= { snap: new THREE.WebGLRenderTarget(w, h, near), last: new THREE.WebGLRenderTarget(w, h, near), low: [0, 1].map(() => new THREE.WebGLRenderTarget(Math.ceil(w / 4), Math.ceil(h / 4), half)), glow: [0, 1].map(() => new THREE.WebGLRenderTarget(gw, gh, half)) });
  const run = (mat, to) => { quad.material = m[mat]; m[mat].uniformsNeedUpdate = true; r.setRenderTarget(to); paint(scene, S.postCam); }, g = f.grade, v = f.vis;
  u.tOut.value = S.rtOut.texture; u.size.value.set(w, h); u.grid.value.set(gw, gh); u.vis.value.set(v.lift, v.pop, v.mute, 0); u.tLut.value = f.lut?.tex ?? null; u.ids.value = f.ids ? 1 : 0;
  u.preset.value = g ? FIN_PRESETS[g.preset] : -1; const a = g?.adj ?? {}; u.adjA.value.set(a.bright ?? 0, a.contrast ?? 0, a.sat ?? 0); u.adjB.value.set(a.temp ?? 0, a.tint ?? 0, 0); if (g?.key) u.key.value.set(...g.key);
  const b = g?.bloom; u.bloomA.value.set(b?.threshold ?? 0, b?.strength ?? 0, 0); u.pick.value.set(b?.hue ? 1 : 0, b?.over ? 1 : 0, 0); // `over`: the glow goes over the palette, its colours its own. `noProps` asks for a mask of the props, and this picture has none (page.js gives gradeData none either)
  const want = b?.region?.mode === 'mat' ? new Set(b.region.mats) : null; u.mats.value = want ? bands.reduce((s, x, i) => (want.has(x.ramp ?? x.name) ? s | (1 << i) : s), 0) : 0; u.cells.value = globalThis.SP_PHONE ? 0 : 1; if (want && !u.mats.value) throw new Error(`three kit: a glow from ${[...want]}: no such band`);
  u.scan.value.set(g?.scanlines?.opacity ?? 0, g?.scanlines?.spacing ?? 2); u.vig.value.set(g?.vignette?.radius ?? 0, g?.vignette?.softness ?? 1, g?.vignette?.strength ?? 0, 0);
  u.glow.value.set(v.bloom, 0, v.critter, 0); u.line.value.set(v.outline, f.width, v.oc === 'own' ? 1 : 0, 0); u.lineC.value.set(...(v.oc === 'light' ? [242, 244, 248] : [10, 12, 18])); u.rim.value = f.rim ?? 0;
  u.tBloom.value = u.tGlow.value = u.tSnap.value = u.tSrc.value = null;
  if (b) { run('low', F.low[0]); for (let k = 0; k < b.radius; k++) for (const [d, x, y] of [[0, 1, 0], [1, 0, 1]]) { u.tSrc.value = F.low[d].texture; u.dir.value.set(x, y); run('box', F.low[1 - d]); } u.tSrc.value = null; u.tBloom.value = F.low[0].texture; }
  run('snap', F.snap); u.tSnap.value = F.snap.texture;
  if (v.bloom > 0) { run('gather', F.glow[0]); u.sigma.value = v.radius; u.reach.value = Math.ceil(v.radius * 3); for (const [d, x, y] of [[0, 1, 0], [1, 0, 1]]) { u.tSrc.value = F.glow[d].texture; u.dir.value.set(x, y); run('gauss', F.glow[1 - d]); } u.tSrc.value = null; u.tGlow.value = F.glow[0].texture; }
  run('last', F.last); u.tSnap.value = u.tGlow.value = u.tBloom.value = null; return F.last;
}
function finishGone(S) { if (!S.fin) return; for (const t of [S.fin.snap, S.fin.last, ...S.fin.low, ...S.fin.glow]) t.dispose(); S.fin = null; }

// ---- shadows kept between pictures ---------------------------------------------------------------------------------------
// Drawing them again is a good part of a picture's time, and the camera's own moves never change them. Where the game asks (SP_SHADOW_EVERY, in seconds), they are drawn again only when something that casts one, or a lamp,
// has moved, and then at most that often; at once when something came, went, or was hidden. Without it (the workshop) every picture draws them.
const CAST = new WeakMap(); // scene -> { at, n, m: the places of all that matters }
function shadowsDue(scene, meshes) { // everything is placed (frame() has seen to it)
  const every = globalThis.SP_SHADOW_EVERY ?? 0; if (!every) return true;
  const who = meshes.filter((m) => m.castShadow), lamps = (scene.userData.lamps ??= (() => { const l = []; scene.traverse((o) => { if (o.isLight) l.push(o); }); return l; })()), all = [...who, ...lamps, ...lamps.map((l) => l.target).filter(Boolean)];
  const now = performance.now() / 1000, C = CAST.get(scene), other = !C || C.who.length !== all.length || all.some((o, i) => C.who[i] !== o); if (!other && now - C.at < every) return false;
  const M = new Float32Array(all.length * 16); all.forEach((o, i) => M.set(o.matrixWorld.elements, i * 16)); if (!other && M.every((v, i) => v === C.m[i])) return false;
  CAST.set(scene, { at: now, who: all, m: M }); return true;
}

// ---- what stands still, drawn together -----------------------------------------------------------------------------------
// A room is hundreds of small things, and each is a call to the graphics chip of its own, twice a picture (its colour, and who is where) and once more in the shadows: on a phone those calls, not the pixels, are most of a picture's time.
// Most of them never move. gather() puts those of one material into one thing, in the places they have; frame() draws that in place of them. The scene keeps its own things and never sees these.
// Before each picture every one of them is looked at: one that has moved, changed or gone is taken out of its group (its triangles are blanked) and drawn by itself as ever, and is put back when it is again as it was. So it is always right, whatever a reaction does.
const TOGETHER = new WeakMap(); // scene -> { was: thing -> its place when first drawn, or null once it has moved; groups, of: thing -> its part (once gathered) }
const MOST_POINTS = 4000, PLAIN = new Set(['position', 'normal', 'uv', 'uv1', 'uv2', 'color']);
let LAST = null; // the scene last drawn, and what was in it
const samePlace = (a, b) => { for (let i = 0; i < 16; i++) if (a[i] !== b[i]) return false; return true; };
const edits = (g) => { let n = g.index ? g.index.version : 0; for (const k in g.attributes) n += g.attributes[k].version; return n; };
const OWN = ['onBeforeRender', 'onAfterRender', 'onBeforeShadow', 'onAfterShadow', 'customDepthMaterial', 'customDistanceMaterial'];
/** Whether a thing may be drawn as part of a group: nothing about it is its own but its shape and place. `userData.alone`: it lies in one plane with something else, and which of the two shows hangs on a hair. */
function gathers(m) {
  const xs = [m.userData.mat].flat(), g = m.geometry; if (m.userData.alone || m.isInstancedMesh || m.isSkinnedMesh || m.isBatchedMesh || m.userData.fx || m.renderOrder || m.layers.mask !== 1 || OWN.some((k) => Object.hasOwn(m, k) && m[k] !== undefined)) return false;
  if (xs.some((x) => !x || x.transparent || x.wireframe || x.isShaderMaterial || x.displacementMap || x.userData.onFlags || x.userData.idAs || x.userData.cut || Object.hasOwn(x, 'onBeforeCompile'))) return false; // a shader of its own may ask where a point is in the thing itself
  if (g.attributes.position.count > MOST_POINTS || Object.keys(g.morphAttributes).length || g.drawRange.start || g.drawRange.count !== Infinity || Object.entries(g.attributes).some(([k, a]) => !PLAIN.has(k) || a.isInterleavedBufferAttribute)) return false;
  for (let p = m.parent; p; p = p.parent) if (p.renderOrder) return false; return true;
}
function* gathering({ scene, meshes, lens }) {
  const T = TOGETHER.get(scene), by = new Map(), far = (m) => new THREE.Vector3().setFromMatrixPosition(m.matrixWorld).applyMatrix4(lens).z;
  for (const m of meshes) { if (!T.was.get(m) || !gathers(m)) continue; const xs = m.userData.mat, g = m.geometry, all = (g.index ?? g.attributes.position).count; // one of many materials (a box with six faces) goes to several groups
    for (const { start, count, materialIndex } of Array.isArray(xs) ? g.groups : [{ start: 0, count: all, materialIndex: -1 }]) { const x = materialIndex < 0 ? xs : xs[materialIndex], c = Math.min(count, all - start); if (!x || c <= 0) continue;
      const k = `${x.uuid} ${+m.castShadow}${+m.receiveShadow} ${Object.entries(g.attributes).map(([n, a]) => n + a.itemSize).sort()}`; (by.get(k) ?? by.set(k, []).get(k)).push({ m, x, start, c, z: far(m) }); } }
  yield; const groups = [], of = new Map(), nm = new THREE.Matrix3(), v = new THREE.Vector3();
  for (const list of by.values()) { if (list.length < 2) continue; list.sort((a, b) => a.z - b.z || a.m.id - b.m.id); // near to far, as the renderer draws them: where two lie in one plane the later one shows
    for (const q of list) { const { index } = q.m.geometry, at = new Map(); q.corners = Array.from({ length: q.c }, (_, i) => { const p = index ? index.getX(q.start + i) : q.start + i; if (!at.has(p)) at.set(p, at.size); return at.get(p); }); q.points = [...at.keys()]; }
    yield; const points = list.reduce((n, q) => n + q.points.length, 0), corners = list.reduce((n, q) => n + q.c, 0), first = list[0], G = new THREE.BufferGeometry(), idx = new (points > 65535 ? Uint32Array : Uint16Array)(corners), parts = [];
    const attrs = Object.entries(first.m.geometry.attributes).map(([k, a]) => [k, a.itemSize, new Float32Array(points * a.itemSize)]); let p0 = 0, i0 = 0;
    for (const { m, points: from, corners: round, c } of list) { const g = m.geometry, M = m.matrixWorld, turned = M.determinant() < 0; nm.getNormalMatrix(M);
      for (const [k, size, out] of attrs) { const a = g.attributes[k]; for (let i = 0; i < from.length; i++) { const o = (p0 + i) * size; if (k === 'position' || k === 'normal') { v.fromBufferAttribute(a, from[i]); if (k === 'position') v.applyMatrix4(M); else v.applyNormalMatrix(nm); out[o] = v.x; out[o + 1] = v.y; out[o + 2] = v.z; } else for (let q = 0; q < size; q++) out[o + q] = a.getComponent(from[i], q); } }
      for (let i = 0; i < c; i++) idx[i0 + i] = p0 + round[turned ? i - (i % 3) + 2 - (i % 3) : i]; // a mirrored thing shows its other side: its corners go round the other way
      parts.push({ m, from: i0, corners: idx.slice(i0, i0 + c), on: true }); p0 += from.length; i0 += c; yield; }
    for (const [k, size, out] of attrs) G.setAttribute(k, new THREE.BufferAttribute(out, size)); G.setIndex(new THREE.BufferAttribute(idx, 1)); G.index.setUsage(THREE.DynamicDrawUsage);
    const all = new THREE.Mesh(G, first.x); all.userData.mat = first.x; all.castShadow = first.m.castShadow; all.receiveShadow = first.m.receiveShadow; all.frustumCulled = false; all.matrixAutoUpdate = all.matrixWorldAutoUpdate = false;
    groups.push({ all, parts }); yield; }
  // a thing is drawn by its groups or by itself, never by halves: one with a face that found no group stays out
  const faces = new Map(); for (const list of by.values()) for (const { m } of list) faces.set(m, (faces.get(m) ?? 0) + (list.length < 2 ? Infinity : 1));
  for (const g of groups) for (const p of g.parts) { const { m } = p; if (faces.get(m) === Infinity) { p.of = null; continue; } let t = of.get(m); if (!t) of.set(m, (t = { here: false, place: Float64Array.from(m.matrixWorld.elements), mat: m.userData.mat, geometry: m.geometry, edits: edits(m.geometry), cast: m.castShadow, receive: m.receiveShadow })); p.of = t; }
  Object.assign(T, { groups, of, was: null }); // all at once: a picture drawn meanwhile had them one by one
}
let GATHER = null;
/** Gather what has stood still in every picture so far, `ms` at a time; whether it is done. The game asks once, when a room is ready. */
export function gather(ms = Infinity) {
  if (!LAST) throw new Error('three kit: nothing has been drawn yet'); if (TOGETHER.get(LAST.scene)?.groups) return true; GATHER ??= gathering(LAST);
  for (const t0 = performance.now(); ;) { if (GATHER.next().done) { GATHER = null; return true; } if (performance.now() - t0 >= ms) return false; }
}
/** What this picture draws in place of `meshes`: the groups, and whatever is not in one. The rest is out of the camera's sight until apart(). */
function together(scene, meshes, camera) {
  let T = TOGETHER.get(scene); if (!T) TOGETHER.set(scene, (T = { was: new Map(), groups: null, of: null, hid: [] }));
  if (!T.groups) { for (const m of meshes) { const w = T.was.get(m); if (w === undefined) T.was.set(m, Float64Array.from(m.matrixWorld.elements)); else if (w && !samePlace(w, m.matrixWorld.elements)) T.was.set(m, null); } LAST = { scene, meshes, lens: new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse) }; return meshes; }
  const drawn = [], { of, groups } = T; for (const p of of.values()) p.here = false;
  for (const m of meshes) { const p = of.get(m);
    if (p && m.geometry === p.geometry && m.userData.mat === p.mat && !m.userData.fx && m.castShadow === p.cast && m.receiveShadow === p.receive && m.layers.mask === 1 && samePlace(p.place, m.matrixWorld.elements) && edits(p.geometry) === p.edits) { p.here = true; m.layers.mask = 0; T.hid.push(m); } else drawn.push(m); }
  for (const g of groups) { if (!g.parts.some((p) => p.of?.here)) continue; const { index } = g.all.geometry;
    for (const p of g.parts) { const here = !!p.of?.here; if (here === p.on) continue; p.on = here; if (here) index.array.set(p.corners, p.from); else index.array.fill(0, p.from, p.from + p.corners.length); index.addUpdateRange(p.from, p.corners.length); index.needsUpdate = true; }
    scene.children.push(g.all); g.all.parent = scene; drawn.push(g.all); }
  return drawn;
}
function apart(scene) { const T = TOGETHER.get(scene); if (!T?.groups) return; for (const m of T.hid) m.layers.mask = 1; T.hid.length = 0; scene.children = scene.children.filter((o) => { if (!T.groups.some((g) => g.all === o)) return true; o.parent = null; return false; }); }

// frame(scene, camera, img, o): render, post-process, and write the pixels into img (an ImageData W × H).
// o: { fl (pass flags), pal (from palette()), mask (Uint8Array W*H: 1 = leave that pixel alone), spread, grain, edge,
//      crease, ao, s2 (override: true/false; default fl.s2) }. Returns the frame time in ms.
export function frame(scene, camera, img, o) {
  if (SHOT?.again) { const job = SHOT.again.shift(); if (!job) throw new Error('three kit: the scene drew more frames the second time'); unpack(job); complete(job, img); return 0; }
  if (SHOT?.upTo && SHOT.upTo !== 'shaders') return 0;
  // the phone's upright shot (phone.js): the same scene through another camera, at its own size. Only the finer frame (lastHi) is made; img stays as it is
  const phone = globalThis.SP_PHONE ?? null; if (phone) camera = phone.camera;
  const S = phone ? sizedStage(`${phone.w}x${phone.h}`, phone.w, phone.h) : stage(SCALE), { r, post } = S, fl = o.fl ?? {}, sw = S.w ?? W, sh = S.h ?? H;
  // a game pixel's finer source: the finer pixel at its centre (identity at scale 1); rows of the targets run bottom-up
  const cx = (x) => (sw === W ? x : Math.min(sw - 1, Math.floor(((x + 0.5) * sw) / W))), cy = (y) => (sh === H ? y : Math.min(sh - 1, Math.floor(((y + 0.5) * sh) / H)));
  S.cx ??= Int32Array.from({ length: W }, (_, x) => cx(x)); S.cy ??= Int32Array.from({ length: H }, (_, y) => cy(y));
  HI = null;
  // the dive's small camera move (metres: x right, y up, z ahead; owner, 2026-12-24: small moves only). Set by the game's trial alone; the layers page never asks for one
  // a way down into the room may stand in its scene and say where the eye is (dive/descents.js)
  // on the phone a way down is built round a view of its own, from which the camera draws back into the room's shot as it lands (phone.js, `fall`)
  const way = phone?.fall && globalThis.SP_DESCENT; let nudge;
  if (way) { globalThis.SP_PHONE = { ...phone, camera: phone.fall }; try { nudge = globalThis.SP_STAGE?.(scene, phone.fall, o.pal); } finally { globalThis.SP_PHONE = phone; } camera = phone.landing(way.t); } else nudge = globalThis.SP_STAGE?.(scene, camera, o.pal);
  nudge ??= globalThis.SP_NUDGE; const at0 = nudge && camera.position.clone(), rot0 = nudge && camera.quaternion.clone();
  if (SHOT?.upTo) return 0;
  if (nudge) {
    let x = nudge.x || 0, y = nudge.y || 0, z = nudge.z || 0, pitch = nudge.pitch || 0;
    if (nudge.sink) {
      const floor = globalThis.P3C?.L?.[nudge.room]?.floor ?? 0;
      const h = Math.max(0, camera.position.y - floor);
      y -= Math.min(nudge.maxSink ?? 5.0, Math.max(0, h - (nudge.minEye ?? 0.15)) * 0.92) * nudge.sink;
    }
    if (x) camera.translateX(x);
    if (y) camera.translateY(y);
    if (z) camera.translateZ(-z);
    if (pitch) camera.rotateX(pitch);
    camera.updateMatrixWorld();
    if (nudge.room && !SHOT?.compile && !globalThis.SP_DOWN) {
      const P3 = globalThis.P3, set = P3?.sets?.[nudge.room];
      if (set) {
        P3.rebox({ layer: nudge.room, items: set.items, camera, kit: { K: { THREE } } });
        const out = globalThis.SP_PLAYER?.S?.out, boxes = P3.boxes?.[nudge.room];
        if (out && boxes) for (const e of out) { const b = boxes[e.k]?.box; if (b) e.px = { x: (b[0] + b[2]) / 2, y: b[3], w: b[2] - b[0], h: b[3] - b[1] }; }
      }
      for (const m of globalThis.P3FX?.marks?.[nudge.room] ?? []) if (m.g) m.seen = m.g.position.clone().project(camera);
    }
  }
  // the room is taller than its approved picture (owner, 2026-12-24): the lens slides down by so many picture pixels, the eye stays put
  const down = globalThis.SP_DOWN || 0, vw = camera.view;
  if (down) { if (!vw?.enabled) throw new Error('three kit: SP_DOWN needs a camera from pinhole()'); vw.offsetY += (down * vw.height) / H; camera.updateProjectionMatrix(); }
  const t0 = performance.now();
  const meshes = [];
  scene.traverseVisible((m) => { if (m.isMesh) meshes.push(m); });
  for (const m of meshes) m.userData.mat ??= m.material;
  const only = !!globalThis.SP_MASK_ONLY && !o.mask; // a check that only asks where things are (blinkcheck.mjs): no colour, no light, no shadow
  // everything is placed once a picture, here
  const moves = scene.matrixWorldAutoUpdate; if (!SHOT?.compile && moves) { scene.updateMatrixWorld(); scene.matrixWorldAutoUpdate = false; }
  const drawn = globalThis.SP_GAME && !SHOT?.compile && fl.light !== false && fl.tex !== false ? together(scene, meshes, camera) : meshes;
  for (const m of drawn) {
    m.material = Array.isArray(m.userData.mat) ? m.userData.mat.map((x) => variant(x, fl)) : variant(m.userData.mat, fl);
  }
  // compile: nothing is drawn, only the shaders this picture will need are handed to the driver (shoot's 'compile')
  const paint = SHOT?.compile ? (sc, cam) => { SHOT.passes.push(passOf(S.r, sc, cam, sc === scene ? meshes : null)); } : (sc, cam) => r.render(sc, cam);
    if (!only) { r.shadowMap.needsUpdate = !!SHOT?.compile || shadowsDue(scene, meshes);
  r.setRenderTarget(S.rtColor); r.setClearColor(0x000000, 1); paint(scene, camera); }
  const bandOf = (x) => { const b = x.userData.band; if (b === undefined) throw new Error('three kit: a material without a band'); return b + (x.userData.prop ? (x.userData.own ? 192 : x.userData.critter ? 128 : 64) : 0); };
  // a picture on a plane (userData.cut): only where it has something counts as the critter
  const idFor = (x, m) => { if (x.userData.idAs) { x.userData.idAs.uniforms.band.value = bandOf(x) + fxb(m); return x.userData.idAs; } if (!x.userData.cut) return S.idMat(bandOf(x) + fxb(m), x.side); const c = (x.userData.cutId ??= new THREE.ShaderMaterial({ uniforms: { band: { value: 0 }, map: { value: x.map } }, vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform float band; uniform sampler2D map; varying vec2 vU; void main() { if (texture2D(map, vU).a < 0.5) discard; gl_FragColor = vec4(0.5, 0.5, 1.0, band / 255.0); }' })); c.uniforms.band.value = bandOf(x) + fxb(m); return c; };
  const fxb = (m) => (m.userData.fx ? 32 : 0); // an in-world indicator's mesh, or the prop it marks (props3t-fx.js)
  for (const m of drawn) m.material = Array.isArray(m.material) ? m.material.map((x) => idFor(x, m)) : idFor(m.material, m);
  const fog = scene.fog; scene.fog = null;
  r.setRenderTarget(S.rtId); r.setClearColor(0x808080, 0); paint(scene, camera);
  scene.fog = fog; scene.matrixWorldAutoUpdate = moves;
  for (const m of drawn) m.material = m.userData.mat;
  if (drawn !== meshes) apart(scene);
  if (nudge) { camera.position.copy(at0); camera.quaternion.copy(rot0); camera.updateMatrixWorld(); }
  const invProj = camera.projectionMatrixInverse.clone();
  if (down) { vw.offsetY -= (down * vw.height) / H; camera.updateProjectionMatrix(); }
  const U = post.uniforms;
  U.tPal.value = o.pal.tex; U.invProj.value.copy(invProj);
  for (const k of ['spread', 'grain', 'edge', 'crease', 'ao']) if (o[k] !== undefined) U[k].value = o[k];
  const dim = typeof DIM === 'function' ? DIM() : 'game';
  U.s2.value = (o.s2 ?? !!fl.s2) && dim !== 'off' ? 1 : 0; U.s2map.value = S2STYLE === 'rich' ? 1 : 0; U.richDim.value = RICHDIM; U.exact.value = o.exact ? 1 : 0;
  if (!only) { r.setRenderTarget(S.rtOut); paint(S.postScene, S.postCam); }
  const fin = !only && S.w && FINISH?.w === sw && FINISH.h === sh ? finishOn(S, FINISH, paint, o.pal.bands) : null; if (FINISH && !fin) throw new Error(`three kit: a finish for ${FINISH.w}x${FINISH.h}, the frame is ${sw}x${sh}`);
  if (SHOT?.compile) { if (S.w && !fin) finishOn(S, { grade: { preset: 'keep', bloom: { threshold: 0.5, strength: 1, radius: 1 } }, vis: { lift: 0, pop: 0, mute: 0, bloom: 1, radius: 1, critter: 1, outline: 1, oc: 'dark' }, width: 1, grid: [phone ? Math.round(sw / phone.grain) : W, phone ? Math.round(sh / phone.grain) : H] }, paint); r.setRenderTarget(null); return 0; }
  const prop = meshes.some((m) => (Array.isArray(m.userData.mat) ? m.userData.mat : [m.userData.mat]).some((x) => x.userData.prop));
  const job = { S, sw, sh, phone, bands: o.pal.bands, mask: o.mask, prop, pal: U.tPal.value, s2: U.s2.value, T: phone ? null : TARGET, map: TARGET && !phone ? idsFor(o.pal, TARGET) : null, buf: null, pack: null, fin: fin && { ids: FINISH.ids }, raw: null };
  const rt = only ? S.rtId : fin ?? S.rtOut; // the post pass writes who is where beside the colour: one reading
  if (fin && FINISH.raw) job.raw = packed(r, S.rtOut, sw, sh);
  if (SHOT?.later) job.pack = packed(r, rt, sw, sh); else { job.buf = SHOT?.jobs.length ? new Uint8Array(sw * sh * 4) : S.buf; r.readRenderTargetPixels(rt, 0, 0, sw, sh, job.buf); }
  r.setRenderTarget(null);
  if (SHOT) SHOT.jobs.push(job); else complete(job, img);
  return performance.now() - t0;
}
// ---- a picture in two halves -------------------------------------------------------------------------------------------
// shoot(draw, later): draw() paints a scene (through frame()), but the pixels are not handed to it: they come out of finish().
// later: the graphics chip copies them into a buffer of its own and nobody waits; ready() says when they are there. Without it they are read at once.
// Returns { ready(), finish(again) }: finish gives lastHi() of that picture. `again`: a scene that paints on the frame itself after frame()
// (Ring −2's shafts) runs a second time with it, and frame() then only hands over the pixels: again() paints into the real game-size frame.
let SHOT = null;
const PACKS = []; // pixel-pack buffers not in use: { b, n }
function packed(r, rt, w, h) {
  const gl = r.getContext(), n = w * h * 4, k = PACKS.findIndex((p) => p.n === n), P = k < 0 ? { b: gl.createBuffer(), n, gl } : PACKS.splice(k, 1)[0];
  r.setRenderTarget(rt); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, P.b); if (k < 0) gl.bufferData(gl.PIXEL_PACK_BUFFER, n, gl.STREAM_READ);
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
  P.fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); if (!P.fence) throw new Error('three kit: no fence (the graphics context is lost?)'); gl.flush(); return P;
}
function unpack(job) {
  const P = job.pack; if (!P) return; job.pack = null; job.buf = job.S.buf; unpackInto(P, job.buf);
}
function unpackInto(P, buf) {
  const { gl } = P; gl.bindBuffer(gl.PIXEL_PACK_BUFFER, P.b); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, buf); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.deleteSync(P.fence); P.fence = null;
  if (PACKS.length < 3) PACKS.push(P); else gl.deleteBuffer(P.b);
}
/** Build what a picture needs without drawing it: draw() is run, and frame() only notes what it would have drawn, pass by pass. ready(ms) then hands the shaders to the driver, which works beside the page where it can
 * (KHR_parallel_shader_compile); compiled() says when all are done, and settle() takes one shader's list of inputs in, which is quick once it is done (false: nothing left). Then first(ms) draws everything once.
 * upTo: do only the building before it, for a task of its own: 'critters' (the world and its props), 'way' (and today's critters), 'shaders' (and what a way down stands in the scene).
 * ms: how long it may take (inParts, above). Whether it is done. */
let PASSES = null;
export function compile(draw, upTo = null, ms = Infinity) {
  if (SHOT) throw new Error('three kit: a picture inside a picture'); const shot = (SHOT = { compile: true, upTo, jobs: [], passes: [] });
  try { return turn(ms, () => { draw(); if (!upTo) { PASSES = shot.passes; WORK = null; } return true; }); } catch (e) { if (e !== LATER) throw e; return false; } finally { SHOT = null; }
}
/** One pass as frame() was about to draw it: what is in it, each with the material it has now, the lens and the frame it goes to. */
function passOf(r, sc, cam, meshes) {
  if (!meshes) { meshes = []; sc.traverse((m) => { if (m.isMesh) meshes.push(m); }); }
  const c = cam.clone(); c.matrixAutoUpdate = c.matrixWorldAutoUpdate = false; c.matrixWorld.copy(cam.matrixWorld); c.matrixWorldInverse.copy(cam.matrixWorldInverse);
  return { r, sc, cam: c, fog: sc.fog, into: r.getRenderTarget(), list: meshes.map((m) => [m, m.material]) };
}
/** All of these passes, `few` things at a time (those that are `which`): f(pass, meshes) with their materials on. Between two steps the scene is as it was found. */
function* piecemeal(few, f, which = () => true) {
  for (const p of PASSES) { const todo = p.list.filter(which); for (let i = 0; i < todo.length; i += few) {
    const some = todo.slice(i, i + few), was = some.map(([m]) => m.material), { fog } = p.sc, into = p.r.getRenderTarget();
    for (const [m, x] of some) m.material = x; p.sc.fog = p.fog; p.r.setRenderTarget(p.into);
    try { f(p, some.map(([m]) => m)); } finally { some.forEach(([m], k) => { m.material = was[k]; }); p.sc.fog = fog; p.r.setRenderTarget(into); }
    yield;
  } }
}
let WORK = null;
const work = (steps, ms) => { WORK ??= { steps: steps(), done: false }; if (!turn(ms, () => run(WORK))) return false; const { failed } = WORK; WORK = null; if (failed) throw failed; return true; };
export const ready = (ms) => work(() => piecemeal(4, (p, some) => {
  if (!p.lights) { p.lights = []; p.sc.traverseVisible((o) => { if (o.isLight) p.lights.push(o); }); }
  p.sc.traverseVisible = (f) => p.lights.forEach(f); // the driver asks the scene for its lights each time, and for nothing else
  try { p.r.compile({ traverse: (f) => some.forEach(f), traverseVisible() {} }, p.cam, p.sc); } finally { delete p.sc.traverseVisible; }
}), ms);
/** Draw what has not been drawn yet, a few things at a time and into frames nobody sees: the first time, a thing's points and textures go to the graphics chip, and its picture takes several times as long. */
const DRAWN = new WeakMap(); // thing -> the materials it has been drawn in
const fresh = ([m, x]) => { const had = DRAWN.get(m) ?? DRAWN.set(m, new Set()).get(m); return !had.has(x) && !!had.add(x); };
export const first = (ms) => work(() => piecemeal(5, (p, some) => {
  const { r, sc, cam, list } = p, moves = sc.matrixWorldAutoUpdate, was = list.map(([m]) => m.layers.mask), on = new Set(some); for (const [m] of list) if (!on.has(m)) m.layers.mask = 0;
  CAST.delete(sc); r.shadowMap.needsUpdate = true; // the shadows are of these few: the next picture draws them again
  sc.matrixWorldAutoUpdate = moves && !p.placed; p.placed = true; // everything is where it was a moment ago
  try { r.render(sc, cam); } finally { sc.matrixWorldAutoUpdate = moves; list.forEach(([m], i) => { m.layers.mask = was[i]; }); }
}, fresh), ms) && !(PASSES = null);
const SEEN = new WeakSet();
const ALSO = new Set(); /** Another renderer whose shaders are waited for with the room's (the flat critters'). */ export const also = (r) => { ALSO.add(r); };
const shaders = () => [stage().r, ...ALSO].flatMap((r) => r.info.programs);
export const compiled = () => shaders().every((p) => p.isReady());
export function settle() { const p = shaders().find((q) => !SEEN.has(q)); if (!p) return false; SEEN.add(p); p.getUniforms(); p.getAttributes(); return true; }
export function shoot(draw, later = false) {
  if (SHOT) throw new Error('three kit: a picture inside a picture');
  const jobs = [], scale = SCALE; SHOT = { later, jobs }; try { draw(); } finally { SHOT = null; } const left = globalThis.SP_LEFT;
  if (!jobs.length) throw new Error('three kit: the scene drew no frame');
  let done = false;
  return {
    ready: () => jobs.every((j) => [j.pack, j.raw].every((P) => !P || P.gl.getSyncParameter(P.fence, P.gl.SYNC_STATUS) === P.gl.SIGNALED)),
    finish(again = null) {
      if (done) throw new Error('three kit: this picture is finished already'); done = true;
      if (!again) { if (jobs.length > 1) throw new Error('three kit: a scene that draws several frames must be run again'); unpack(jobs[0]); complete(jobs[0], null); return HI; }
      if (SHOT) throw new Error('three kit: a picture inside a picture'); const was = SCALE; SCALE = scale; SHOT = { again: jobs.slice() }; const now = globalThis.SP_LEFT; globalThis.SP_LEFT = left;
      try { again(); if (SHOT.again.length) throw new Error('three kit: the scene drew fewer frames the second time'); } finally { SHOT = null; SCALE = was; globalThis.SP_LEFT = now; } return HI;
    },
  };
}
/** Whether a scene is only being run again to paint on its finished frame (the props need not be furnished for it). */
export const again = () => !!SHOT?.again;
/** What a picture that is only being built stops before (compile's upTo), or null. */
export const upTo = () => SHOT?.upTo ?? null;
/** Whether this picture is only being built (compile). */
export const building = () => !!SHOT?.compile;
const PROPOF = Uint8Array.from({ length: 256 }, (_, a) => (a >= 128 ? 2 : a >= 64 ? 1 : 0)), FXOF = Uint8Array.from({ length: 256 }, (_, a) => (a & 32 ? (a >= 64 ? 1 : 2) : 0)); // 1 a prop, 2 a critter; fx: 1 a marked prop, 2 an indicator
// the drawn pixels of a job, turned the right way up: lastHi(), the masks, and (img given) the game-size frame
function complete(job, img) {
  const { S, sw, sh, phone, mask, T } = job, src = new Uint32Array(job.buf.buffer), CX = S.cx, CY = S.cy; HI = null; PROPMASK = FXMASK = FINE = null;
  if (job.fin) { // finished already, its first row at the top: { w, h, data, final, fx (who is marked, if asked for), raw (the kit's own picture, if asked for: the kit's rows, bottom-up) }
    if (img || T) throw new Error('three kit: a finished frame has no game-size one'); const n = sw * sh; let fx = null;
    if (job.fin.ids) { fx = new Uint8Array(n); for (let i = 0; i < n; i++) { fx[i] = FXOF[src[i] >>> 24]; src[i] |= 0xff000000; } }
    HI = { w: sw, h: sh, data: new Uint8ClampedArray(job.buf.buffer, 0, n * 4), prop: null, fx, lo: null, final: true, raw: null };
    if (job.raw) { const b = new Uint8Array(n * 4); unpackInto(job.raw, b); job.raw = null; HI.raw = new Uint8ClampedArray(b.buffer); } return; }
  if (phone || sw !== W) {
    const n = sw * sh, out = new Uint32Array(n), prop = job.prop ? new Uint8Array(n) : null, fx = job.prop ? new Uint8Array(n) : null;
    for (let y = 0, i = 0; y < sh; y++) { let s = (sh - 1 - y) * sw; if (!prop) { for (const e = i + sw; i < e; i++, s++) out[i] = src[s] | 0xff000000; continue; }
      for (const e = i + sw; i < e; i++, s++) { const v = src[s], a = v >>> 24; out[i] = v | 0xff000000; if (a > 31) { prop[i] = PROPOF[a]; fx[i] = FXOF[a]; } } }
    HI = { w: sw, h: sh, data: new Uint8ClampedArray(out.buffer), prop, fx, lo: null };
    if (phone) { const band = new Uint8Array(n); for (let y = 0, i = 0; y < sh; y++) for (let e = i + sw, s = (sh - 1 - y) * sw; i < e; i++, s++) band[i] = (src[s] >>> 24) & 31; HI.band = band; HI.bands = job.bands.map((b) => b.name); } // for a grade that works on materials
    if (phone) return; // its masks are the finer frame's: the game-size ones belong to the approved picture
    if (prop) FINE = { S, sw, prop: prop, fx };
  } else if (job.prop) { PROPMASK = new Uint8Array(W * H); FXMASK = new Uint8Array(W * H); for (let y = 0, i = 0; y < H; y++) for (let x = 0, s = (H - 1 - y) * W; x < W; x++, i++, s++) { const a = src[s] >>> 24; PROPMASK[i] = PROPOF[a]; FXMASK[i] = FXOF[a]; } }
  if (T) { // the band of every pixel, as the engine's ramp id
    const { map } = job, ramp = T.F.ramp;
    for (let y = 0, i = 0; y < H; y++) for (let x = 0, s = (sh - 1 - CY[y]) * sw; x < W; x++, i++) { if (mask?.[i]) continue; const id = map[(src[s + CX[x]] >>> 24) & 31]; if (id < 0) throw new Error('three kit: a pixel with an unknown band'); ramp[i] = id; }
    ramp.kitIds = true;
  }
  if (!img) return;
  const d = img.data, d32 = new Uint32Array(d.buffer, d.byteOffset, W * H); // each game pixel takes the finer pixel at its centre
  for (let y = 0, i = 0; y < H; y++) for (let x = 0, s = (sh - 1 - CY[y]) * sw; x < W; x++, i++) if (!mask?.[i]) d32[i] = src[s + CX[x]] | 0xff000000;
  const shade = T?.shadows?.length ? T.shadows : null;
  if (shade) { // contact shadows under the props: the colour of the pixel's own band nearest to it scaled by 1 + offset, and darker
    const pd = job.pal.image.data, rowOff = job.s2 ? 32 : 0, lum = (r, g, b) => 0.3 * r + 0.59 * g + 0.11 * b;
    for (const [i, dt] of shade) {
      if (mask?.[i]) continue;
      const x = i % W, y = (i / W) | 0, band = (src[(sh - 1 - CY[y]) * sw + CX[x]] >>> 24) & 31, p = i * 4, k = Math.max(0.35, 1 + dt * 1.1);
      const r0 = d[p], g0 = d[p + 1], b0 = d[p + 2], l0 = lum(r0, g0, b0), tr = r0 * k, tg = g0 * k, tb = b0 * k;
      let best = -1, bd = 1e9;
      const pick = (row) => { for (let c = 0; c < PCOLS; c++) {
        const q = (row * PCOLS + c) * 4; if (!pd[q + 3]) continue;
        if (lum(pd[q], pd[q + 1], pd[q + 2]) >= l0 - 1) continue;
        const e = 3 * (pd[q] - tr) ** 2 + 4 * (pd[q + 1] - tg) ** 2 + 2 * (pd[q + 2] - tb) ** 2; if (e < bd) { bd = e; best = q; }
      } };
      pick(band + rowOff);
      if (best < 0) for (let row = rowOff; row < rowOff + 32; row++) pick(row); // the band has nothing darker: any colour of the scene's palette
      if (best >= 0) { d[p] = pd[best]; d[p + 1] = pd[best + 1]; d[p + 2] = pd[best + 2]; }
    }
  }
  if (HI) HI.lo = new Uint8ClampedArray(d); // the game-size frame as drawn: what a scene paints on it afterwards is the difference (Ring −2's shafts)
}

// ---- camera and light ---------------------------------------------------------------------------------------------------
// the 3d takes' pinhole: eye at (ex, eye, ez) looking along +z, vanishing point at (vx, vy) px, focal f px
export function pinhole(cam, { vx, vy, f, eye, ex = 0, ez = 0, near = 0.3, far = 400 }) {
  const fw = 2 * Math.max(vx, W - vx), fh = 2 * Math.max(vy, H - vy);
  cam.fov = (2 * Math.atan(fh / 2 / f) * 180) / Math.PI; cam.aspect = fw / fh; cam.near = near; cam.far = far;
  cam.setViewOffset(fw, fh, fw / 2 - vx, fh / 2 - vy, W, H);
  cam.position.set(ex, eye, -ez); cam.lookAt(ex, eye, -ez - 10); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  return cam;
}
// a sun: toSun is the direction toward the sun in scene coords; the shadow box (ortho, light space) covers `size` metres
// around `centre`. Returns the light (already added with its target).
export function sun(scene, { toSun, colour = 0xfff1dc, intensity = 3.2, centre = [0, 0, 30], size = 40, depth = 160, mapSize = 2048, bias = -0.0004, normalBias = 0.02 }) {
  const L = new THREE.DirectionalLight(colour, intensity), d = new THREE.Vector3(toSun[0], toSun[1], -toSun[2]).normalize();
  const c = V(...centre);
  L.position.copy(c).addScaledVector(d, depth / 2); L.target.position.copy(c);
  L.castShadow = true; L.shadow.mapSize.set(mapSize, mapSize); L.shadow.bias = bias; L.shadow.normalBias = normalBias; L.shadow.radius = 2;
  Object.assign(L.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 0.5, far: depth });
  L.shadow.camera.updateProjectionMatrix();
  scene.add(L, L.target);
  return L;
}
// a sky dome: vertical gradient between three colours plus drifting value-noise cumulus (shader; band 0 = background)
export function skyDome(scene, { top, mid, horizon, cloud, cloudShade, cover = 0.55, band = 0 }) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { cTop: { value: new THREE.Color(top) }, cMid: { value: new THREE.Color(mid) }, cHor: { value: new THREE.Color(horizon) }, cCl: { value: new THREE.Color(cloud) }, cClS: { value: new THREE.Color(cloudShade) }, t: { value: 0 }, cover: { value: cover }, tex: { value: 1 } },
    vertexShader: 'varying vec3 vD; void main() { vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `uniform vec3 cTop, cMid, cHor, cCl, cClS; uniform float t, cover, tex; varying vec3 vD;
      float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        float e = clamp(vD.y, 0.0, 1.0);
        vec3 c = mix(cHor, cMid, smoothstep(0.0, 0.12, e)); c = mix(c, cTop, smoothstep(0.12, 0.6, e));
        if (tex > 0.5 && e > 0.04) {
          vec2 q = vD.xz / (vD.y + 0.15) * 2.2 + vec2(t * 0.02, 0.0);
          float v = n(q) * 0.55 + n(q * 2.1 + 3.0) * 0.28 + n(q * 4.3 + 7.0) * 0.17;
          float m = smoothstep(cover, cover + 0.12, v) * smoothstep(0.04, 0.12, e);
          c = mix(c, mix(cClS, cCl, smoothstep(cover, cover + 0.3, v)), m);
        }
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  m.userData.band = band;
  m.userData.onFlags = (fl) => { m.uniforms.tex.value = fl.tex === false ? 0 : 1; };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 12), m); dome.frustumCulled = false; dome.renderOrder = -1;
  scene.add(dome);
  return { dome, set t(v) { m.uniforms.t.value = v; } };
}
