// landauer/z5-3t: the black hole again, after the owner's "needs work ... remove the title from this one and make it much less busier, the black hole should be massive relative to other things" (2026-12-25).
// What z4-3t had is taken away: the name and its stone, the anchor chain, the two stepped stones, the specks in front of the shadow. What stays: the hole, drawn as before (x3d's bent rays, z4's shader), and the lone bit.
// This file builds three readings of "massive", each a version of its own (z6-3t and z7-3t only name their numbers): here the hole is so near that it runs out of the frame; z6 has it whole over a needle of rock; z7 lets it rise from below.
// The ray caster is here and not x3d's own, because a hole this near reaches far above and below the approved picture, and the phone and a fall through the room see that too: it works on rows top to bottom of the hole,
// and only on the left half, as a disk without roll is the same mirrored.
// `room` in each version is where things stand, in the approved picture's pixels; props, critters and the phone's shot (props3t/landauer*.js) read it from there.
{
const K = T3, { THREE, V, mat } = K, BASE = SCENES['landauer/x3d'], L = BASE?.lib; if (!L) throw new Error('landauer/z5-3t needs landauer/x3d (its layout and the disk\'s pattern)');
const K0 = '#03040a', K1 = '#101c40', K2 = '#4ca8d6', K3 = '#e6f8ff', H0 = '#fff0c8', H1 = '#ffc260', H2 = '#f2922a', H3 = '#dc5a1a', H4 = '#a82a12', H5 = '#6a1410', H6 = '#2e0c14';
const R = { void: [K0, K0, K1, K2], disk: [K0, H6, H5, H4, H3, H2, H1, H0], ring: [H2, H1, H0, H0], iron: [K0, K1, H5, H2], silt: [K0, K1, H5, H3], rock: [K0, H6, H5, H4, H3, H2], lamp: [H3, H2, H1, H0], bit: [K1, K2, K3], kt: [K0, K1, K2], critter: [K0, '#1c3468', '#2d5a94', K2, '#8cd0ea', K3] };
let PAL = null;
const vec = (h) => `vec3(${K.hx(h).map((v) => (v / 255).toFixed(4)).join(', ')})`;
const glslRamp = (name, k) => `vec3 ${name}(float p) { p = clamp(p, 0.0, 1.0) * ${(k.length - 1).toFixed(1)}; ` + k.slice(0, -1).map((h, i) => `if (p <= ${(i + 1).toFixed(1)}) return mix(${vec(h)}, ${vec(k[i + 1])}, p - ${i.toFixed(1)});`).join(' ') + ` return ${vec(k[k.length - 1])}; }`;
const LIN = 'vec3 lin(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }';
// ---- the bent rays: for every pixel of the rows y0 to y0 + h, up to three crossings of the disk (radius, negative for its underside; angle), the photon ring, whether the hole keeps the ray, and the faint light behind
const COLS = 300;
function* casting(G, cols = COLS) { // a row at a time: the whole is a quarter of a second
  if (G.sr || G.cx !== cols / 2) throw new Error('landauer/z5-3t: the hole must stand level in the middle of the picture (its rays are mirrored)');
  const y0 = Math.floor(G.cy - 2.6 * G.R), h = Math.ceil(5 * G.R), N = cols * h, A = new Float32Array(N * 4), B = new Float32Array(N * 4), cap = new Uint8Array(N), hit = new Uint8Array(N), near = new Float32Array(N), n1 = G.N[1], n2 = G.N[2], up = -L.D * n2 > 0;
  const put = (i, k, r, a) => { if (k < 2) { A[i * 4 + k * 2] = r; A[i * 4 + k * 2 + 1] = a; } else { B[i * 4] = r; B[i * 4 + 1] = a; } };
  for (let j = 0; j < h; j++, yield) for (let i = 0; i < cols / 2; i++) {
    const o = j * cols + i, m = j * cols + cols - 1 - i, dx = (i + 0.5 - G.cx) / G.f, dy = -(j + y0 + 0.5 - G.cy) / G.f, dl = Math.hypot(dx, dy, 1);
    let x = 0, y = 0, z = -L.D, a = dx / dl, b = dy / dl, c = 1 / dl, r = L.D, low = r, n = 0, end = 0, s0 = z * n2; const h2 = (y * c - z * b) ** 2 + (z * a - x * c) ** 2 + (x * b - y * a) ** 2;
    for (let step = 0; step < 2400 && !end; step++) {
      const dt = Math.min(1.5, 0.05 * r), k = -0.75 * h2 / r ** 5 * dt, ox = x, oy = y, oz = z; a += k * x; b += k * y; c += k * z; x += a * dt; y += b * dt; z += c * dt; r = Math.hypot(x, y, z); { const q = -0.75 * h2 / r ** 5 * dt; a += q * x; b += q * y; c += q * z; }
      if (r < low) low = r; const s1 = y * n1 + z * n2;
      if ((s0 > 0) !== (s1 > 0) && n < 3) { const u = s0 / (s0 - s1), hx = ox + (x - ox) * u, hy = oy + (y - oy) * u, hz = oz + (z - oz) * u, hr = Math.hypot(hx, hy, hz);
        if (hr >= L.RIN && hr <= L.ROUT) { const w = hy * G.FR[1] + hz * G.FR[2], q = (s0 > 0) === up ? hr : -hr; put(o, n, q, Math.atan2(w, hx)); put(m, n, q, Math.atan2(w, -hx)); n++; } }
      s0 = s1; if (r < 1) end = 1; else if (r > L.D * 1.3 && x * a + y * b + z * c > 0) end = 2;
    }
    if (!end) throw new Error('landauer/z5-3t: a ray that neither falls in nor leaves');
    const bg = end === 1 ? -1 : Math.min(1, Math.max(0, (b / Math.hypot(a, b, c) + 0.16) / 0.42)); for (const q of [o, m]) { cap[q] = end === 1 ? 1 : 0; hit[q] = n; near[q] = low; B[q * 4 + 3] = bg; }
  }
  return { y0, h, cols, A, B, cap, hit, near };
}
function cast(G, cols) { const rows = casting(G, cols); for (;;) { const r = rows.next(); if (r.done) return r.value; } }
const isLast = (G) => LAST?.R === G.R && LAST.cy === G.cy && LAST.e === G.e;
/** In the game a hole not cast yet is only asked for (SP_AHEAD, which room.ts works off a little at a time before it draws the room), and until then there is none: the same sheet with nothing on it, so its shader is the right one. */
let asked = null;
function later(G) {
  const key = [G.R, G.cy, G.e].join(' '); if (asked && asked !== key) throw new Error('landauer/z5-3t: two holes of different sizes in one room: only the last one cast is kept'); if (!asked) { asked = key; (window.SP_AHEAD ??= []).push((function* () { LAST = { R: G.R, cy: G.cy, e: G.e, c: yield* casting(G) }; })()); }
  const h = Math.ceil(5 * G.R), N = COLS * h; return { y0: Math.floor(G.cy - 2.6 * G.R), h, cols: COLS, A: new Float32Array(N * 4), B: new Float32Array(N * 4), cap: new Uint8Array(N), hit: new Uint8Array(N), near: new Float32Array(N).fill(L.D) };
}
/** The same hole at another size, read off a large one already cast (a hole's picture only scales with its size): quick enough for a drag. */
function resized(c0, G0, G) {
  const y0 = Math.floor(G.cy - 2.6 * G.R), h = Math.ceil(5 * G.R), N = COLS * h, k = G0.R / G.R, c = { y0, h, cols: COLS, A: new Float32Array(N * 4), B: new Float32Array(N * 4), cap: new Uint8Array(N), hit: new Uint8Array(N), near: new Float32Array(N).fill(L.D) };
  for (let j = 0; j < h; j++) { const v = Math.floor((j + y0 + 0.5 - G.cy) * k + G0.cy) - c0.y0; if (v < 0 || v >= c0.h) continue;
    for (let i = 0; i < COLS; i++) { const u = Math.floor((i + 0.5 - G.cx) * k + G0.cx); if (u < 0 || u >= c0.cols) continue; const o = j * COLS + i, q = v * c0.cols + u; for (let e = 0; e < 4; e++) { c.A[o * 4 + e] = c0.A[q * 4 + e]; c.B[o * 4 + e] = c0.B[q * 4 + e]; } c.cap[o] = c0.cap[q]; c.hit[o] = c0.hit[q]; c.near[o] = c0.near[q]; } }
  return c;
}
function ringed({ y0, h, A, B, cap, hit, near }) {
  const N = COLS * h; for (let i = COLS; i < N - COLS; i++) if (!cap[i]) B[i * 4 + 2] = cap[i - 1] + cap[i + 1] + cap[i - COLS] + cap[i + COLS] ? 1 : Math.max(0, Math.min(1, 1 - (near[i] - 1.5) / 0.22) - 0.6); // the photon ring: rays that skimmed the hole
  return { y0, h, A, B, on: (i) => hit[i] || cap[i] || B[i * 4 + 2] > 0.05 };
}
// ---- the hole: z4-3t's shader on one strip per run of pixels it touches; the rest of the picture is the water behind
function holeSheet(G, F, rays) {
  const c = ringed(rays ?? (isLast(G) ? LAST.c : (LAST = { R: G.R, cy: G.cy, e: G.e, c: cast(G) }).c)), Z = L.D + 8, pos = [], pix = [], idx = [];
  const tex = (d, w, h, wrap) => { const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.FloatType); t.magFilter = t.minFilter = THREE.NearestFilter; if (wrap) t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true; return t; };
  const pat = new Float32Array(L.NR * L.NA * 4); for (let i = 0; i < L.NR * L.NA; i++) { pat[i * 4] = L.PAT[i]; pat[i * 4 + 1] = L.PATF[i]; }
  for (let j = 0; j < c.h; j++) for (let i = 0; i < COLS; i++) { if (!c.on(j * COLS + i)) continue; const i0 = i; while (i < COLS && c.on(j * COLS + i)) i++;
    const n = pos.length / 3; for (const [x, y] of [[i0, j], [i, j], [i, j + 1], [i0, j + 1]]) { pos.push(((x - G.cx) / F) * Z, ((G.cy - c.y0 - y) / F) * Z, -Z); pix.push(x, y); } idx.push(n, n + 2, n + 1, n, n + 3, n + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('pix', new THREE.Float32BufferAttribute(pix, 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide,
    uniforms: { tA: { value: tex(c.A, COLS, c.h) }, tB: { value: tex(c.B, COLS, c.h) }, tP: { value: tex(pat, L.NA, L.NR, true) }, ph: { value: 0 }, lit: { value: 1 }, txt: { value: 1 }, cx: { value: G.cx }, R0: { value: G.R }, ce: { value: G.ce }, heat: { value: 0 } },
    vertexShader: 'attribute vec2 pix; varying vec2 vPix; void main() { vPix = pix; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tA, tB, tP; uniform float ph, lit, txt, cx, R0, ce, heat; varying vec2 vPix;
      ${glslRamp('rDisk', R.disk)} ${glslRamp('rRing', R.ring)} ${glslRamp('rVoid', R.void)} ${LIN}
      const float RIN = ${L.RIN.toFixed(4)}, ROUT = ${L.ROUT.toFixed(4)}, TAU = 6.2831853;
      float acc = 0.0, tr = 1.0;
      void hit(float rs, float a, float k) {
        if (rs == 0.0) return;
        float r = abs(rs), u = clamp((r - RIN) / (ROUT - RIN), 0.0, 0.999), aa = a + ph * pow(RIN / r, 1.5);
        vec4 p = texture2D(tP, vec2(fract(aa / TAU), (floor(u * ${L.NR}.0) + 0.5) / ${L.NR}.0));
        float d = txt > 0.5 ? p.r : p.g;
        float em = lit > 0.5 ? d * (1.0 + 0.55 * heat) * pow(RIN / r, 1.25 - 0.1 * heat) * (0.7 - 0.3 * cos(a) * ce) * (rs < 0.0 ? 0.8 : 1.0) * (k > 0.5 ? 0.85 : 1.0) : d * 0.45;
        acc += tr * em; tr *= 1.0 - 0.9 * d;
      }
      void main() {
        vec2 at = clamp(floor(vPix), vec2(0.0), vec2(${COLS - 1}.0, ${c.h - 1}.0)) + 0.5, uv = at / vec2(${COLS}.0, ${c.h}.0);
        vec4 A = texture2D(tA, uv), B = texture2D(tB, uv);
        hit(A.x, A.y, 0.0); hit(A.z, A.w, 1.0); hit(B.x, B.y, 2.0);
        float sx = (cx - at.x) / R0, ring = lit > 0.5 ? B.z * tr * (1.0 - ce * (1.0 - pow(clamp(sx + 0.75, 0.0, 1.0), 1.5))) : 0.0;
        vec3 c;
        if (acc > 0.02 || ring > 0.05) {
          ring *= 1.0 + 0.6 * heat; float g = min(1.0, 0.1 + acc * (lit > 0.5 ? 1.45 : 1.0));
          c = rDisk(g);
          if (ring > 0.3) { float gr = 0.2 + ring * 0.75; if (gr > g) c = rRing(gr); }
        } else if (B.w < 0.0) c = rDisk(0.0);
        else c = rVoid(lit > 0.5 ? 0.07 + B.w * 0.26 : 0.07);
        gl_FragColor = vec4(lin(c), 1.0);
      }` });
  // where the hole is in the picture, for the game's finale: measured with the camera that draws it (shares of the picture's width, height, height)
  const spot = new THREE.Vector3(); const see = (o, cam, up) => spot.set(0, up, -Z).applyMatrix4(o.matrixWorld).project(cam);
  m.userData.band = PAL.band('disk'); m.userData.onFlags = (fl) => { m.uniforms.lit.value = fl.light === false ? 0 : 1; m.uniforms.txt.value = fl.tex === false ? 0 : 1; };
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.onBeforeRender = (_r, _s, cam) => { const { x, y } = see(mesh, cam, 0), top = see(mesh, cam, (G.R / F) * Z).y; window.SP_HOLE = { x: (x + 1) / 2, y: (1 - y) / 2, r: (top - y) / 2 }; }; return { mesh, m };
}
function waterDome() {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { lit: { value: 1 } },
    vertexShader: 'varying vec3 vD; void main() { vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `uniform float lit; varying vec3 vD; ${glslRamp('rVoid', R.void)} ${LIN} void main() { float t = clamp((normalize(vD).y + 0.16) / 0.42, 0.0, 1.0); gl_FragColor = vec4(lin(rVoid(lit > 0.5 ? 0.07 + t * 0.26 : 0.07)), 1.0); }` });
  m.userData.band = 0; m.userData.onFlags = (fl) => { m.uniforms.lit.value = fl.light === false ? 0 : 1; };
  const d = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 12), m); d.frustumCulled = false; d.renderOrder = -1; return d;
}
/** The one piece of ground: raw rock with a flat top, thin at its tips. On a picture with its middle at cx, cy: from x0 to x1, the front edge of its top at y; `tip`: which ends run out to a point; `deep`: how far down it goes at its thickest, in pixels;
 * `needle`: it stands on a stalk that goes down out of sight. The phone's shot asks for one of its own (landauer.phone.js). */
function rock(pal, G, { x0, x1, y, z = 20, d = 1.5, tip = [0, 1], deep = 16, needle = false, seed = 3 }) {
  const p = z / G.f, top = (G.cy - y) * p, n = Math.max(6, Math.round((x1 - x0) / 5)), M = (c, o) => mat(pal.band('rock'), c, { side: THREE.DoubleSide, ...o }), out = [];
  const tex = K.canvasTex(64, (x, q) => { const v = q / 64 + (K.tnoise(x / 10, q / 22, 6) - 0.5) * 0.06, b = Math.floor(v * 9); return 0.58 + 0.42 * K.hash2(b + 51, seed) - (v * 9 - b < 0.1 ? 0.28 : 0); });
  const rows = Array.from({ length: n + 1 }, (_, i) => { const u = i / n, e = Math.min(tip[0] ? u / 0.2 : 1, tip[1] ? (1 - u) / 0.2 : 1, 1), k = 0.12 + 0.88 * Math.sqrt(Math.max(0, e)), r = (q) => K.hash2(i * 7 + q, seed) - 0.5, zm = z + d * 0.5;
    const stalk = needle ? 40 * Math.max(0, 1 - Math.abs(u - 0.5) * 3.4) ** 2 * 14 : 0; return { x: (x0 + (x1 - x0) * u - G.cx) * p, f: zm - d * 0.5 * k + (e < 1 ? r(1) * 0.1 : 0), b: zm + d * 0.5 * k, low: top - (2 + (deep - 2) * Math.max(0, e) * (0.75 + 0.5 * (r(2) + 0.5)) + stalk) * p }; });
  const mesh = (quads, m) => { const pos = [], uv = []; for (const q of quads) for (const i of [0, 1, 2, 0, 2, 3]) { const [x, yy, zz] = q[i]; pos.push(x, yy, -zz); uv.push(x / (60 * p), yy / (30 * p)); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; out.push(o); };
  const each = (f) => rows.slice(1).map((b, i) => f(rows[i], b));
  mesh(each((a, b) => [[a.x, top, a.f], [b.x, top, b.f], [b.x, top, b.b], [a.x, top, a.b]]), M('#c8c0b8', { emissive: '#5a1a12' }));
  mesh(each((a, b) => [[a.x, top - p, a.f], [b.x, top - p, b.f], [b.x, b.low, b.f + 0.2], [a.x, a.low, a.f + 0.2]]), M('#8a7a74', { map: tex, emissive: '#160a0e' }));
  mesh(each((a, b) => [[a.x, top, a.f - 0.004], [b.x, top, b.f - 0.004], [b.x, top - p, b.f - 0.004], [a.x, top - p, a.f - 0.004]]), M('#000000', { emissive: '#a8321a', flat: '#a8321a' })); // its lip, one pixel, catches the disk
  return out;
}
let BIG = null, LAST = null; // LAST: the wide picture and the phone's mostly want the same hole
 const worlds = new Map(); if (window.TK) TK.onCase('landauer', () => worlds.clear());
function world(P, room, now) {
  PAL ??= K.palette(Object.keys(R).map((n) => ({ name: n, ramps: [R[n]], cool: false })), { mode: 'abyss-hot' });
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const G = L.frameOf(P), scene = new THREE.Scene(), anim = [], M = (band, colour, o) => mat(PAL.band(band), colour, o), holes = {}; scene.add(waterDome());
  // the hole has a size of its own (`now`), apart from the lens: so it can come nearer while what stands on the rock stays as large as it is. One for each picture, wide and phone; `mid` is how far it stands higher on the phone
  const hole = () => { const n = now(), h = (holes[n.at] ??= { key: null, none: false }); if (h.key !== n.R + ' ' + !!n.rays || (h.none && isLast(h.G))) { const was = h.sheet; h.key = n.R + ' ' + !!n.rays; h.G = L.frameOf({ ...P, R: n.R }); h.none = !!window.SP_GAME && !n.rays && !isLast(h.G); h.sheet = holeSheet(h.G, G.f, h.none ? later(h.G) : n.rays?.(h.G));
      if (was) { scene.remove(was.mesh); was.mesh.geometry.dispose(); for (const u of ['tA', 'tB', 'tP']) was.m.uniforms[u].value.dispose(); was.m.dispose(); } // after the new one is there, so that its shader is kept
      scene.add(h.sheet.mesh); }
    for (const q of Object.values(holes)) if (q.sheet) q.sheet.mesh.visible = q === h; h.sheet.mesh.position.y = (n.up * (L.D + 8)) / G.f; h.up = n.up; return h; };
  let H0 = null; anim.push((t) => { H0 = hole(); const wk = window.SP_WAKE; H0.sheet.m.uniforms.ph.value = L.SPIN * t + (wk?.spin ?? 0); H0.sheet.m.uniforms.heat.value = wk?.heat ?? 0; });
  const pl = (q, i, sh) => { const l = new THREE.PointLight(0xffb070, i, 0, 1); l.position.copy(V(...q)); if (sh) { l.castShadow = true; l.shadow.mapSize.set(512, 512); l.shadow.bias = -0.002; } scene.add(l); }; // the disk lights what there is: its beamed left (the key), its dim right, its front
  pl(G.onDisk(4.6, Math.PI, 0.2), 26, true); pl(G.onDisk(4.6, 0, 0.2), 7, false); pl(G.onDisk(5.5, Math.PI / 2, 0.2), 9, false); scene.add(new THREE.HemisphereLight(0x2a5c9a, 0x1a0c10, 0.38));
  let own = null; if (room.rock) { const g = (own = new THREE.Group()); g.add(...rock(PAL, G, room.rock)); scene.add(g); anim.push(() => { g.visible = !globalThis.SP_PHONE; }); } // the upright shot sees another stretch of the picture and brings its own
  if (P.bit !== 0) { // the lone bit of z4-3t: it falls onto the disk and is erased into a few small rings of heat
    const kz = L.D / G.f, at = (x, y) => V((x - G.cx) * kz, (G.cy - y + H0.up) * kz, L.D), white = M('bit', K3, { emissive: K3 }), hot = M('lamp', '#000000', { emissive: H3, flat: H3 }), flat = Math.sin(G.e), S = 36, FALL = 0.58;
    const zero = new THREE.Mesh(new THREE.TorusGeometry(1, 0.3, 6, 18), white), one = new THREE.Group(); for (const [x, y, w, h] of [[-0.9, -4, 1.8, 8], [-2.8, 3, 5.6, 1.4], [-2.6, -3.6, 1.8, 1.2]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w * kz, h * kz, 0.6 * kz), white); b.position.set((x + w / 2) * kz, -(y + h / 2) * kz, 0); one.add(b); }
    const rings = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.BufferGeometry(), hot.clone()); scene.add(r); return r; }); scene.add(zero, one);
    anim.push((t, m) => { const [bx, by, r0, a0] = room.bit(H0.G.R), [lx, ly] = H0.G.proj(H0.G.onDisk(r0 * L.BC, a0)), c = m ? (t * 0.28) % 1 : 0, isOne = m && Math.floor(t * 0.28) % 2 === 1, u = Math.min(1, c / FALL), e = u * u * (0.35 + 0.65 * u), k = Math.max(0.001, 1 - 0.95 * u ** 2.2);
      for (const q of [zero, one]) { q.position.copy(at(bx + (lx - bx) * u ** 1.5, by + (ly - by) * e - Math.sin(u * Math.PI) * 6)); q.scale.set(k * (1 - 0.45 * u ** 3), k * (1 + 1.4 * u ** 3), k); } zero.scale.x *= 2.2 * kz; zero.scale.y *= 3.5 * kz; zero.scale.z *= kz; zero.visible = c < FALL && !isOne; one.visible = c < FALL && isOne;
      rings.forEach((r, i) => { const q = (c - FALL) / (1 - FALL) - i * 0.11; r.visible = c >= FALL && q > 0 && q < 1; if (!r.visible) return; r.position.copy(at(lx, ly)); r.position.z += 0.2; r.geometry.dispose(); r.geometry = new THREE.TorusGeometry((0.03 + q * (0.3 + i * 0.05)) * S * kz, (1.3 - 0.5 * q) * kz, 4, 40); r.scale.set(1, flat, 1); r.material.emissive.set(H2).lerp(new THREE.Color(H0), (1 - q) * 0.6).multiplyScalar(2.2 * (1 - q) ** 1.2 * (1 - 0.18 * i) + 0.12); }); });
  }
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: G.cx, vy: G.cy, f: G.f, eye: 0, ex: 0, near: 0.5, far: 400 }), w = { scene, cam, hole, moved: [], rocks: () => (globalThis.SP_PHONE ? scene.userData.phoneDress ?? [] : own ? [own] : []), update: (t, m) => { for (const a of anim) a(t, m); } }; worlds.set(key, w); return w;
}
/** Endless's finale (SP_WAKE.fall, 0 to 1): whoever stands here lifts off, one after the other, and winds into the hole, and the rock after them. Furnishing puts everybody back for the next picture; the rock is put back here. */
function pulled(w, fall) {
  const rocks = w.rocks(); for (const o of w.moved.splice(0)) { o.position.set(0, 0, 0); o.rotation.z = 0; o.scale.setScalar(1); o.visible = true; } if (!fall) return;
  const Z = L.D + 8, mid = w.hole().sheet.mesh.position.y / Z, all = Object.values(P3.sets.landauer.items).flatMap((it) => it.inst.map((n) => n.pivot)).filter((p) => p.visible);
  // as the eye sees it, from the hole's middle: where a thing at `at` is, `u` of the way in
  const way = (at, u, wind = 5.2) => { const z = -at.z, x = at.x / z, y = at.y / z - mid, e = u * u * (3 - 2 * u), r = Math.hypot(x, y) * (1 - e ** 1.6), a = Math.atan2(y, x) + wind * e ** 1.5, far = z + (L.D - 6 - z) * e; return { to: new THREE.Vector3(r * Math.cos(a) * far, (mid + r * Math.sin(a)) * far, -far), turn: 4 * e, trail: (a + Math.PI / 2) * e, size: Math.max(0.001, (far / z) * (1 - e ** 3)) }; };
  const share = (i) => Math.min(1, Math.max(0, (fall - (0.35 * i) / (all.length + 1)) / 0.65));
  all.forEach((p, i) => { const u = share(i); if (!u) return; const q = way(p.position, u); p.position.copy(q.to); p.rotation.z += q.turn; p.scale.multiplyScalar(q.size); p.visible = u < 1; p.updateMatrixWorld(true); });
  const u = share(all.length); if (!u || !rocks.length) return; const mesh = rocks[0].geometry ? rocks[0] : rocks[0].children[0]; mesh.geometry.computeBoundingSphere(); const c = mesh.geometry.boundingSphere.center, q = way(c, u, 1.4), off = c.clone().multiplyScalar(q.size).applyAxisAngle(new THREE.Vector3(0, 0, 1), q.trail); // head first, its stalk behind it
  for (const o of rocks) { o.position.copy(q.to).sub(off); o.rotation.z = q.trail; o.scale.setScalar(q.size); if (u >= 1) o.visible = false; w.moved.push(o); }
}
/** One version: its shot (e: how far above the disk the eye is, R: the shadow's radius in pixels, cy: its middle; and its room; `near`: how large the hole itself is, when not as the lens has it; `low`: how many pixels lower it hangs than the shot has it, in the wide picture and in the phone's. */
function version(id, { shot, near, low = { wide: 0, phone: 0 }, room, name, card, takes, landed, pickWhy }) {
  const P0 = { cx: 150, roll: 0, ...shot }, G = L.frameOf(P0), size = { wide: near ?? P0.R, phone: near ?? P0.R }, by = (x) => (typeof x === 'function' ? x : () => x); let quick = null;
  const now = () => { const at = globalThis.SP_PHONE ? 'phone' : 'wide'; return { at, R: size[at], up: (at === 'phone' && room.up ? room.up(size.phone) : 0) - low[at], rays: quick }; };
  room = { ...room, demon: ((d) => () => ({ ...d(now().R), up: now().up }))(by(room.demon)), bit: by(room.bit) };
  const paint = (img, fl, P, t, mask) => { const w = world(P, room, now), m = fl.motion !== false; w.update(m ? t : 0, m); if (window.SP_MODE === 'props') P3.furnish(id, w.scene, w.cam, m ? t : 0, { K, PAL, R }); if (window.SP_WAKE || w.moved.length) pulled(w, window.SP_WAKE?.fall ?? 0); return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.06, grain: 0.008, edge: 0.25, crease: 0.12, ao: 0.3 }); };
  SCENES[id] = { title: `Landauer limit: ${name}`, name, card, layer: 'landauer', mode: 'abyss-hot', ramps: (({ critter, ...set }) => set)(R), s2: { default: 0.8 }, takes, landed, thumbs: [{ label: name, ...P0 }], pick: 0, pickWhy,
    titles: [{ id: 'none', name: 'No name', how: 'The room carries no name (owner, 2026-12-25: "remove the title from this one").', rec: true, why: 'The owner asked for it twice.' }],
    room: { ...room, G, at: (x, z = (room.rock?.z ?? 20) + 0.7) => [((x - G.cx) * z) / G.f, ((G.cy - room.rock.y) * (room.rock.z ?? 20)) / G.f, z] },
    render: (F, fl, P) => ({ L: { amb: 0.1, key: { dir: [0, 1, 0], i: 0 }, points: [], haze: { pos: 0, amt: 0 } }, notes: [], keepOut: P.bit === 0 ? [] : [{ x: room.bit(size.wide)[0] - 28, y: 0, w: 56, h: room.bit(size.wide)[1] + low.wide + 28 }] }),
    postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); }, paint,
    /** How near the hole is: its shadow's radius in pixels, for the wide picture and the phone's. `drag`: read off one large cast instead of cast anew (landauer-near.html, while the slider moves). */
    near(wide, phone = wide, drag = false, lower = low) { Object.assign(size, { wide, phone }); low = { ...lower }; if (drag) { if (!BIG) { const g = L.frameOf({ ...P0, R: 80, cx: 300 }); BIG = [cast(g, 600), g]; } quick = (g) => resized(BIG[0], BIG[1], g); } else quick = null; } };
}
const LIB = { version, rock };
const HOLE = { id: 'M1', name: 'The shadow is the picture', area: 'form', refs: ['r1', 'r2'], seen: 'In r1 the dark inside the ring is a third of the whole ring\u2019s width and nothing stands in it; in r2 one ring round one black disc is all there is.', rule: 'The black inside is the largest quiet shape, and nothing big may stand before it.' };
const FIGURES = { id: 'M2', name: 'Specks on a bridge', area: 'form', refs: ['r6'], seen: 'Piranesi\u2019s plate XIV has people on its stairs and bridge a fortieth of the picture high; they are why the vault looks endless.', rule: 'A few small figures on one narrow piece of ground, and nothing of a middle size between them and the vault.' };
version('landauer/z5-3t', { name: 'too near: the hole runs out of the frame', shot: { e: 9, R: 78, cy: 74 },
  room: { rock: { x0: -40, x1: 78, y: 160, deep: 20 }, seats: [12, 34, 56], w: 18, h: 16, prop: 17, bit: [206, 28, 1.9, 1.1], demon: { sx: 104, sy: 44, ax: 8, ay: 20, px: 8, land: [92, 112] } },
  card: 'The hole is so near that only its middle fits: the disk leaves the picture on every side, and the black inside it is more than half the picture wide. In the lower left corner a spur of rock comes in, with whoever is here today standing on it, a tenth of the picture high. A single bit falls and is gone.',
  takes: [{ ...HOLE, apply: 'Twice as large as before (shadow radius 78 of 300 pixels, was 36): halo, disk and ring are cut by the frame.' }, { ...FIGURES, apply: 'One spur in the lower left corner, three places on it, 16 pixels high at most.' }],
  landed: { M1: 'yes: only the demon and the falling bit, both under 10 pixels, pass before the black.', M2: 'yes: three things on the spur; its tip overlaps the lower ring.' }, pickWhy: 'Agent\u2019s pick: the only one of the three in which the hole is larger than what you can see of it.' });
SCENES['landauer/z5-3t'].lib = LIB;
SCENES['landauer/z5-3t'].shared = { HOLE, FIGURES };
}
