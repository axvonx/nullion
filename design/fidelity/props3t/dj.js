// The Audio Driver (owner, 2026-12-26): a blob disc jockey with headphones on a 3D stage, playing the owner's own track (.lavish/techno). One of
// Drivers' critters, drawn like the others (window.SP_SKETCH), except that its clock is the music's: window.SP_SONG (the game) says where in the track
// what is heard now is, in seconds, and without it the same track runs silently on the page's clock. props3t/dj.data.js holds the found models (CC BY, credits in
// .lavish/techno/src/words.json) and the track's moments. The stage was picked on the techno page: under a rig, brass blob, bright pink and cyan lights, a strobe on the beat.
{
const { THREE } = T3, D = window.SP_DJ, { sin, cos, max, min, floor, PI, exp, abs } = Math, TAU = PI * 2, clamp = (v, a = 0, b = 1) => min(b, max(a, v)), mod = (a, b) => ((a % b) + b) % b;
const STEP = 60 / D.bpm / 4, LOOP = D.steps * STEP; window.SP_DJ_LOOP = LOOP;
const ramp = new THREE.DataTexture(new Uint8Array([90, 150, 215, 255]), 4, 1, THREE.RedFormat); ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
const PINK = '#ff66ff', CYAN = '#4ff4ff', INK = '#0b0c12', BRASS = ['#6b4016', '#cf9238', '#f7d88c'];
// ---- what the music is doing at a step of the track (the same reading as the techno page's live view)
const { kick: KICK, fx: FX, voice: VOICE } = D.ev, before = (l, s) => { let a = 0, b = l.length; while (a < b) { const m = (a + b) >> 1; if (l[m][0] <= s) a = m + 1; else b = m; } return a ? l[a - 1] : null; };
const last = (l, s, ok) => { for (let i = l.length - 1; i >= 0; i--) if (l[i][0] <= s && ok(l[i])) return l[i]; return null; };
KICK.sort((a, b) => a[0] - b[0]);
function moment(secs) { const s = mod(secs, LOOP) / STEP, sec = (e) => (s - e[0]) * STEP;
  const k = before(KICK, s), dryE = last(FX, s, (e) => (e[2] === 4 || e[2] === 5) && e[0] + e[1] > s), dry = !!dryE, sk = k ? sec(k) : 9, kv = k ? k[3] * (k[2] ? 0.55 : 1) : 0, kick = dry ? 0 : (sk < 0.03 ? sk / 0.03 : exp(-(sk - 0.03) * 9)) * kv;
  const r = last(FX, s, (e) => e[2] === 2 && e[0] + e[1] > s), rising = r ? (s - r[0]) / r[1] : 0, b = last(FX, s, (e) => e[2] === 0), burst = b && sec(b) < 1.5 ? clamp(sec(b) / 1.5) : 0, party = b ? clamp(1 - (sec(b) - 1.6) / 1.2) : 0;
  const q = last(FX, s, (e) => e[2] === 9 && sec(e) < min(0.7, e[1] * STEP)), v = last(VOICE, s, (e) => sec(e) < min(e[1] * STEP * 0.8, 0.8));
  return { s, beat: s / 4, kick, dry, rising: dry ? 0 : rising, burst, party, calm: !dry && sk > 17.6 * STEP, scratch: q ? sin((sec(q) / min(0.7, q[1] * STEP)) * PI * 3) : 0, sing: !!v, strobe: sk >= 0 && sk < 0.055 && k[0] % 4 < 1 }; }
window.SP_DJ_AT = moment; // for the checks
// ---- the parts
const toon = (c) => new THREE.MeshToonMaterial({ color: c, gradientMap: ramp, side: THREE.DoubleSide }), lit = (c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide });
const bytes = (b) => { const t = atob(b), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; };
const BAY = 'float djb(vec2 p) { p = mod(floor(p), 2.0); return p.x * 2.0 + p.y * 3.0 - 4.0 * p.x * p.y; } float djbay(vec2 p) { return (djb(p) * 4.0 + djb(floor(p / 2.0)) + 0.5) / 16.0; }\n';
/** light in the air: sown in the picture's own pixels, thinner towards the floor */
const beamMat = (c) => { const x = lit(c), U = (x.userData.beam = { value: 0.2 }); x.onBeforeCompile = (s) => { s.uniforms.djK = U; s.vertexShader = 'varying float djY;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ndjY = -position.y / 2.0;'); s.fragmentShader = 'uniform float djK; varying float djY;\n' + BAY + s.fragmentShader.replace('void main() {', 'void main() { if (djbay(gl_FragCoord.xy) >= djK * (1.15 - djY)) discard;'); }; x.customProgramCacheKey = () => 'dj beam'; return x; };
function make() {
  const own = new Map(), m = (c) => { if (!own.has(c)) own.set(c, toon(c)); return own.get(c); }, G = new THREE.Group(), geos = {};
  const grp = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p?.add(g); return g; }, add = (p, geo, c, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, typeof c === 'string' ? m(c) : c); o.position.set(x, y, z); p.add(o); return o; };
  const bx = (p, c, w, h, d, x, y, z) => add(p, new THREE.BoxGeometry(w, h, d), c, x, y, z), ball = (p, c, r, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = add(p, new THREE.SphereGeometry(r, 16, 12), c, x, y, z); o.scale.set(sx, sy, sz); return o; };
  const model = (k) => { geos[k] ??= D.models[k].map(([c, b]) => { const u = bytes(b), v = new Int16Array(u.buffer), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(v, (q) => q / 60000), 3)); g.computeVertexNormals(); return [c, g]; }); const g = new THREE.Group(); for (const [c, q] of geos[k]) add(g, q, c); return g; };
  /** as in the techno page's set.js: turned, `by` measures `size`, standing on its feet */
  const put = (k, parent, { by = 'y', size = 1, turn = [0, 0, 0], at = [0, 0, 0], yaw = 0 }) => { const a = grp(null), b = grp(a); b.rotation.set(...turn); b.add(model(k)); a.updateMatrixWorld(true); let box = new THREE.Box3().setFromObject(a); b.scale.setScalar(size / box.getSize(new THREE.Vector3())[by]); a.updateMatrixWorld(true); box = new THREE.Box3().setFromObject(a); const c = box.getCenter(new THREE.Vector3()); b.position.set(-c.x, -box.min.y, -c.z); const g = grp(parent, ...at); g.rotation.y = yaw; g.add(a); g.userData.size = box.getSize(new THREE.Vector3()); return g; };
  const W = 3.3, H = 0.215, gear = lit(PINK), N = 32, cones = [], beams = [], lamps = [];
  bx(G, '#2b2d38', W, 0.2, 1.7, 0, 0.1, 0); bx(G, '#3d404f', W + 0.03, 0.035, 1.73, 0, 0.2, 0);
  const strip = Array.from({ length: N }, (_, i) => bx(G, lit('#222'), (W - 0.02) / N * 0.86, 0.085, 0.02, -W / 2 + 0.01 + (i + 0.5) * ((W - 0.02) / N), 0.1, 0.862));
  for (const s of [-1, 1]) { const g = put('tower', G, { by: 'y', size: 1.75, at: [s * 1.12, H, -0.08], yaw: -s * 0.2 }), z = g.userData.size; for (const [x, y, r] of [[0, 0.72, 0.125], [0, 0.42, 0.125]]) { const c = grp(g, x * z.x, y * z.y, z.z / 2 + 0.004), a = add(c, new THREE.CylinderGeometry(r * z.y, r * z.y * 0.55, 0.05, 20), '#4a4e60'), e = add(c, new THREE.TorusGeometry(r * z.y * 1.05, r * z.y * 0.1, 6, 24), '#9aa0b8'); a.rotation.x = PI / 2; ball(c, gear, r * z.y * 0.34, 0, 0, 0.03, 1, 1, 0.5); cones.push({ c, z0: c.position.z }); } }
  const tb = put('table', G, { by: 'x', size: 1.3, at: [0, H, 0.42], turn: [0, PI / 2, 0] }), top = tb.userData.size.y + H, dk = put('decks', G, { by: 'x', size: 1.02, at: [0, top, 0.42] }); dk.scale.y = 1.25;
  const plats = [-1, 1].map((s) => { const g = grp(G, s * 0.385, top + dk.userData.size.y * 1.25 * 0.86, 0.44); add(g, new THREE.CylinderGeometry(0.115, 0.115, 0.022, 24), '#14151d'); add(g, new THREE.CylinderGeometry(0.045, 0.045, 0.026, 14), gear, 0, 0.002, 0); bx(g, lit('#ffffff'), 0.075, 0.03, 0.022, 0.07, 0, 0); return g; });
  const y = 2.42; put('truss', G, { by: 'x', size: 3.26, turn: [0, PI / 2, 0], at: [0, y, -0.62] }); for (const s of [-1, 1]) put('truss', G, { by: 'y', size: y - H + 0.02, turn: [PI / 2, 0, 0], at: [s * 1.5, H, -0.62] });
  for (const s of [-1, -0.36, 0.36, 1]) { const g = grp(G, s * 0.78, y + 0.02, -0.46), c = s < 0 ? PINK : CYAN; put('lamp', g, { by: 'y', size: 0.4, at: [0, -0.38, 0] }); const bm = grp(g, 0, -0.24, 0.1), mat = beamMat(c), cone = add(bm, new THREE.CylinderGeometry(0.05, 0.36, 2, 18, 1, true).translate(0, -1, 0), mat); cone.userData.noShadow = true; cone.userData.glow = true; beams.push({ bm, mat, c, s }); const l = ball(g, lit(c), 0.07, 0, -0.26, 0.17, 1, 1, 0.5); lamps.push({ l, c }); }
  // the blob: the game's gumdrop, in brass
  const stand = top + 0.13; bx(G, '#5a4632', 0.62, stand - H, 0.5, 0, (stand + H) / 2, -0.12); for (const q of [0.2, 0.5, 0.8]) bx(G, '#7a6046', 0.64, 0.07, 0.52, 0, H + (stand - H) * q, -0.12);
  const B = grp(G, 0, stand, -0.1), body = grp(B), P = []; for (let i = 0; i <= 18; i++) { const a = (i / 18) * PI * 0.5; P.push([cos(a), sin(a)]); }
  add(body, new THREE.LatheGeometry([[0, 0], [0.86, 0], [0.97, 0.05], [1, 0.16], ...P.slice(1).map(([r, q]) => [max(0.0001, r ** 0.86), 0.16 + q * 0.84])].map(([r, q]) => new THREE.Vector2(r * 0.36, q * 0.66)), 30), '#e0a040'); ball(body, lit('#fbe9bd'), 0.036, -0.13, 0.57, 0.17, 1.5, 0.75, 1);
  const ink = lit('#1b0826'), eyes = [-1, 1].map((s) => { const g = grp(body, s * 0.115, 0.36, 0.325), e = ball(g, ink, 0.047, 0, 0, 0, 1, 1.45, 0.5), sh = add(g, new THREE.BoxGeometry(0.115, 0.03, 0.03), ink), arc = add(g, new THREE.TorusGeometry(0.05, 0.016, 6, 12, PI), ink), lid = add(g, new THREE.BoxGeometry(0.15, 0.03, 0.04), ink, 0, 0.03, 0.012); arc.rotation.z = PI; arc.position.y = 0.02; return { g, e, sh, lid, arc, s }; }), mouth = add(body, new THREE.BoxGeometry(0.11, 0.024, 0.03), ink, 0, 0.22, 0.352);
  add(body, new THREE.TorusGeometry(0.365, 0.034, 8, 26, PI), '#e8eaf4', 0, 0.36, 0).scale.set(1, 0.95, 1); for (const s of [-1, 1]) { const g = grp(body, s * 0.375, 0.34, 0.02); g.rotation.z = PI / 2; add(g, new THREE.CylinderGeometry(0.135, 0.135, 0.09, 18), '#2a2d3a'); add(g, new THREE.CylinderGeometry(0.085, 0.085, 0.1, 16), gear, 0, -s * 0.012, 0); }
  const bits = Array.from({ length: 26 }, (_, i) => { const o = bx(G, lit(['#ff9a3a', '#ffd9a0', '#ff6a1e'][i % 3]), 0.055, 0.055, 0.055, 0, 0, 0); o.userData.noShadow = true; return o; });
  const on = new THREE.Color(PINK), off = new THREE.Color('#2c2f3e'), dryC = new THREE.Color('#e02a1c'), white = new THREE.Color('#ffffff'), pair = { [PINK]: new THREE.Color(PINK), [CYAN]: new THREE.Color(CYAN) };
  /** it is at work: mostly easy or lost in the sound, and frowns only at the top of the rise */
  const FACES = [{ eye: 'lid' }, { eye: 'ease', smirk: 0.12 }, { eye: 'open', look: -0.9 }, { eye: 'lid', smirk: 0.2 }, { eye: 'shut' }, { eye: 'open', look: 0.8 }, { eye: 'ease' }, { eye: 'lid', look: 0.5 }];
  function tick(u) {
    const heard = window.SP_SONG?.(), wall = performance.now() / 1000, still = !!window.SP_CALM, M = moment(window.SP_MEASURING ? u * LOOP : heard ?? wall), { kick: a, dry, beat, burst, party, calm } = M, puff = clamp(M.rising), flash = M.strobe && !dry && !still && heard != null; // the strobe only with the sound it belongs to
    for (const { c, z0 } of cones) { c.position.z = z0 + 0.055 * a; c.scale.setScalar(1 + 0.06 * a); } gear.color.copy(dry ? dryC : on).multiplyScalar(0.42 + 0.58 * a);
    const fill = dry ? 0 : 1 - 0.95 * puff, flick = dry ? floor(beat * 8) % 2 : 0; strip.forEach((o, i) => { const q = i / N; o.material.color.copy(dry ? (flick === i % 2 ? dryC : off) : q < fill ? on : off); if (!dry && q < fill && ((q * 4 + M.s * 6 / 256 * 2) % 1) > 0.25) o.material.color.multiplyScalar(0.42); });
    plats.forEach((g, i) => { g.rotation.y = -(M.s * 6 / 256 + (i ? 0 : M.scratch * 0.17)) * TAU; });
    beams.forEach(({ bm, mat, c, s }, i) => { bm.rotation.set(-0.1 - 0.1 * sin(beat * PI / 8 + i), 0, -s * (0.16 * sin(beat * PI / 16 + i * 1.3) - 0.12)); mat.color.copy(flash ? white : pair[c]); mat.userData.beam.value = dry ? 0 : flash ? 0.7 : 0.2 + 0.34 * (floor(beat) % 2 === i % 2 ? a : a * 0.35) + 0.12 * party * a + 0.12 * puff; });
    for (const { l, c } of lamps) l.material.color.copy(flash ? white : pair[c]).multiplyScalar(flash ? 1 : dry ? 0.12 : 0.6 + 0.4 * a);
    const F = dry ? { eye: 'wide', look: -1 } : burst > 0 && burst < 0.5 ? { eye: 'open' } : party > 0.3 ? { eye: 'ease', smirk: 0.15 } : puff > 0.7 ? { eye: 'glare' } : puff > 0.3 ? { eye: 'open' } : calm ? { eye: 'shut' } : FACES[floor(M.s / 32) % FACES.length], look = F.look ?? 0, oh = M.sing ? 0.8 : dry ? 0.5 : burst > 0 && burst < 0.5 ? 0.7 : 0, sq = 0.24 * a + 0.22 * puff, blink = mod(wall, 3.7) < 0.12 ? 0.1 : 1;
    body.scale.set(1 + 0.22 * sq, 1 - 0.26 * sq, 1 + 0.22 * sq); body.rotation.set(dry ? 0 : 0.05 + (0.2 + 0.12 * party) * a, 0, dry ? 0 : -sin(beat * PI / 2) * 0.07 * (1 - puff)); B.position.x = dry ? (floor(M.s) % 2 ? 0.02 : -0.02) : 0;
    mouth.scale.set(1 - 0.35 * oh, 1 + 3.2 * oh, 1); mouth.rotation.z = F.smirk ?? 0; mouth.position.x = look * 0.03;
    for (const { g, e, sh, lid, arc, s } of eyes) { const wide = F.eye === 'wide', glare = F.eye === 'glare', full = F.eye === 'open'; g.position.x = s * 0.115 + look * 0.03; e.visible = F.eye !== 'shut' && F.eye !== 'ease'; sh.visible = F.eye === 'shut'; arc.visible = F.eye === 'ease'; lid.visible = F.eye === 'lid' || glare; e.scale.set(wide ? 0.8 : 1, wide ? 0.9 : full ? 1.45 * blink : (glare ? 0.62 : 0.8) * blink, 0.5); e.position.y = wide ? 0 : -0.012; lid.rotation.z = glare ? s * 0.34 : -s * 0.12; lid.position.y = glare ? 0.032 : 0.028; }
    bits.forEach((o, i) => { const k = clamp(burst * 1.2 - (i % 5) * 0.04), side = i % 2 ? 1 : -1, out = (i * 0.618) % 1; o.visible = burst > 0 && k > 0.02 && k < 0.98; o.position.set(side * (0.28 + (out - 0.5) * 0.9 * k), 2.3 - 2.1 * k * k - 0.2 * k * out, -0.4 + 0.5 * out * k); o.scale.set(0.45, 0.45 + 1.3 * k, 0.45); });
  }
  tick(0); return { G, tick };
}
window.SP_SKETCH['audio-driver-drivers'] = { make, half: 1.85, cy: 1.3, flat: 1, secs: LOOP, jumps: [] };
}
