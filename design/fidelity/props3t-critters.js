// props3t-critters.js (window.P3C): the critters of the critter page inside a set piece (owner, 2026-12-24: "integrating into layers, and also
// bringing the prop/critter transitions in here ... props, critters, re-rolls, select one by one"). Used by the layers page (build.py --play).
// A critter is its accepted drawing (window.SP_SKETCH, from props3t/critters/build.mjs), made a P3 critter: in its own colours, lit by the scene.
// One whose drawing also works on the finished picture (glitches, halos) is drawn to a picture first and stands in the scene as that picture.
//   P3C.layer(layer, { vid, floor, band, spots: [{ id, px: [x, y], w, h }], pairs })
//     spots  where critters stand: px = the feet on the 300 x 170 picture, w x h = the room it may fill there
//     pairs  critter -> { prop, name, how, pose(o, k, t) }: one thing in two states; k 0 = the prop, 1 = the critter
//   P3C.state[layer] = { out: [{ k, spot, at, ev, ev0 }], props: { seat: id } }   ev: arrive | leave | wake | sleep | null
{
const P3C = (window.P3C = { state: {}, L: {}, info: {} });
const WIND = 0.7, YAW = 0.55, PITCH = 0.32, SEEN = 0.5, // the card's view; how steeply the scenes look down on them, about
  DUR = { arrive: 0.95, leave: 0.8, wake: 1.7, sleep: 2.2 };
const yawOf = (o) => (o.flat ? -0.25 : YAW); // a thing on a wall is drawn nearly from the front (ideas/lib/kit.js)
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
P3C.DUR = DUR;
let PR = null; // the picture renderer, for drawings that also work on the finished picture
const W = 150, H = 120;
/** Have the picture renderer look at a drawing: f(renderer, scene, lens). */
function facing(THREE, G, half, cy, f) {
  if (!PR) { const r = new THREE.WebGLRenderer({ alpha: true, antialias: false, preserveDrawingBuffer: true }); r.debug.checkShaderErrors = !window.SP_GAME; r.setSize(W, H); r.setClearColor(0, 0);
    const s = new THREE.Scene(); s.add(new THREE.AmbientLight('#8d95c0', 0.9)); const a = new THREE.DirectionalLight('#fff2dc', 2.6); a.position.set(2, 4, 3.5); const b = new THREE.DirectionalLight('#7fa8ff', 0.7); b.position.set(-3, 2, -2); s.add(a, b); PR = { r, s, c: new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 50) }; }
  const { r, s, c } = PR, d = 12; Object.assign(c, { left: -half * W / H, right: half * W / H, top: half, bottom: -half }); c.updateProjectionMatrix();
  c.position.set(d * Math.sin(YAW) * Math.cos(PITCH), cy + d * Math.sin(PITCH), d * Math.cos(YAW) * Math.cos(PITCH)); c.lookAt(0, cy, 0);
  s.add(G); try { return f(r, s, c); } finally { s.remove(G); }
}
let sheet = null; // what every picture is worked on: M.post is done with it before the next is asked for
/** A picture's pixels, its outline round it, on a canvas. `src`: RGBA, colours not multiplied by their cover, the top row first; it is changed. */
function outlined(src) {
  sheet ??= (() => { const k = document.createElement('canvas'); k.width = W; k.height = H; return { k, g: k.getContext('2d', { willReadFrequently: true }), im: new ImageData(W, H), full: new Uint8Array(W * H) }; })();
  const { k, g, im, full } = sheet, d = im.data, n = W * H; for (let i = 0; i < n; i++) full[i] = src[i * 4 + 3] > 127 ? 1 : 0;
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const p = i * 4; if (full[i]) { d[p] = src[p]; d[p + 1] = src[p + 1]; d[p + 2] = src[p + 2]; d[p + 3] = 255; continue; }
    d[p] = 11; d[p + 1] = 12; d[p + 2] = 18; d[p + 3] = (x + 1 < W && full[i + 1]) || (x && full[i - 1]) || (y + 1 < H && full[i + W]) || (y && full[i - W]) ? 255 : 0; }
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.putImageData(im, 0, 0); return k;
}
function picture(THREE, G, half, cy) { // as ideas/lib/kit.js shot(), outline included
  return facing(THREE, G, half, cy, (r, s, c) => { r.render(s, c); const k = document.createElement('canvas'); k.width = W; k.height = H; const g = k.getContext('2d', { willReadFrequently: true }); g.drawImage(r.domElement, 0, 0); return outlined(g.getImageData(0, 0, W, H).data); });
}
/** The same without waiting for the graphics chip: drawn now, and its pixels taken once they are there. Reading them at once held the page up until the chip had done everything asked of it. */
function pictureLater(THREE, G, half, cy, had) {
  return facing(THREE, G, half, cy, (r, s, c) => { r.render(s, c); const gl = r.getContext(), n = W * H * 4, P = had ?? { b: null, raw: new Uint8Array(n), out: new Uint8Array(n) };
    if (!P.b) { P.b = gl.createBuffer(); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, P.b); gl.bufferData(gl.PIXEL_PACK_BUFFER, n, gl.STREAM_READ); } else gl.bindBuffer(gl.PIXEL_PACK_BUFFER, P.b);
    gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); P.fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); if (!P.fence) throw new Error('critters: no fence (the graphics context is lost?)'); gl.flush();
    P.ready = () => gl.getSyncParameter(P.fence, gl.SYNC_STATUS) === gl.SIGNALED;
    P.drop = () => { if (P.fence) gl.deleteSync(P.fence); P.fence = null; };
    P.take = () => { gl.bindBuffer(gl.PIXEL_PACK_BUFFER, P.b); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, P.raw); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); P.drop();
      const { raw, out } = P; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = ((H - 1 - y) * W + x) * 4, o = (y * W + x) * 4, a = raw[i + 3], k = a ? 255 / a : 0; out[o] = raw[i] * k + 0.5; out[o + 1] = raw[i + 1] * k + 0.5; out[o + 2] = raw[i + 2] * k + 0.5; out[o + 3] = a; } return outlined(out); };
    return P; });
}
/** The room a drawing takes over its loop, in its own units, as its card shows it: [left, right, bottom, top] round its origin (the feet). */
function room(THREE, o, M, pair) {
  const v = new THREE.Vector3(), R = [Infinity, -Infinity, Infinity, -Infinity], full = [Infinity, -Infinity], fresh = new THREE.Box3(), yaw = M.post ? YAW : yawOf(o), cw = Math.cos(yaw), sw = Math.sin(yaw), cp = Math.cos(M.post ? PITCH : SEEN), sp = Math.sin(M.post ? PITCH : SEEN);
  for (let q = 0; q < 96; q++) { M.tick(q / 96); // its size from every fourth, its reach from all: some things fly fast (reach.mjs measures the rest)
    pair?.pose(M, 1, 0, {}); M.G.updateMatrixWorld(true);
    M.G.traverseVisible((m) => { if (!m.isMesh) return; m.geometry.boundingBox ?? m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox;
      fresh.setFromBufferAttribute(m.geometry.attributes.position); for (let c = 0; c < 8; c++) { v.set(c & 1 ? fresh.max.x : fresh.min.x, c & 2 ? fresh.max.y : fresh.min.y, c & 4 ? fresh.max.z : fresh.min.z).applyMatrix4(m.matrixWorld); const x = v.x * cw - v.z * sw; if (Number.isFinite(x)) { full[0] = Math.min(full[0], x); full[1] = Math.max(full[1], x); } } // everything it ever reaches, past its card too
      if (q % 4) return;
      if (m.matrixWorld.getMaxScaleOnAxis() < 0.05) return;
      for (let c = 0; c < 8; c++) { v.set(c & 1 ? b.max.x : b.min.x, c & 2 ? b.max.y : b.min.y, c & 4 ? b.max.z : b.min.z).applyMatrix4(m.matrixWorld);
        const x = v.x * cw - v.z * sw, dep = v.x * sw + v.z * cw, y = v.y * cp - dep * sp; if (!Number.isFinite(x + y)) return; R[0] = Math.min(R[0], x); R[1] = Math.max(R[1], x); R[2] = Math.min(R[2], y); R[3] = Math.max(R[3], y); } }); }
  const w = o.half * 1.25; // nothing past the edge of its card counts
  return Object.assign([Math.max(-w, R[0]), Math.min(w, R[1]), Math.max(o.cy * cp - o.half, R[2]), Math.min(o.cy * cp + o.half, R[3])], { full: M.post ? [-w, w] : full });
}
/** What a drawing really takes up over its loop, in 3D: the outline of its footprint seen from above (its outermost points), its lowest and its highest point. A picture is a flat card. */
function footprint(THREE, o, M, pair, box) {
  if (M.post) return { hull: [[box[0], 0], [box[1], 0]], low: box[2], top: box[3], card: o.half * 1.25 }; // its effect may use the whole card
  const D = Array.from({ length: 32 }, (_, i) => [Math.cos(i * Math.PI / 16), Math.sin(i * Math.PI / 16)]), far = D.map(() => -Infinity), hull = D.map(() => [0, 0]), v = new THREE.Vector3(), w = o.half * 1.8; let low = Infinity, top = -Infinity;
  for (let q = 0; q < 32; q++) { M.tick(q / 32); pair?.pose(M, 1, 0, {}); M.G.updateMatrixWorld(true); M.G.traverseVisible((m) => { if (!m.isMesh || m.matrixWorld.getMaxScaleOnAxis() < 0.05) return; const a = m.geometry.attributes.position, step = Math.max(1, Math.floor(a.count / 60));
    for (let i = 0; i < a.count; i += step) { v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld); if (!Number.isFinite(v.x + v.y + v.z)) return; const x = Math.max(-w, Math.min(w, v.x)), z = Math.max(-w, Math.min(w, v.z)); low = Math.min(low, v.y); top = Math.max(top, v.y); D.forEach(([c, d], j) => { const e = x * c + z * d; if (e > far[j]) { far[j] = e; hull[j] = [x, z]; } }); } }); }
  return { hull, low: Math.max(low, -0.7), top };
}
/** A dark or tinted room would swallow the drawings: a layer says how much of their card's own light they keep (0 = only the scene's light, as in Application). */
const GLOW = { value: 0 }, GAIN = { value: 1 }; // GAIN: brighter still, where the screen's own tint takes light away (Firmware)
const NONE = { ramp: ['#000000', '#808080', '#ffffff'], keep: 1 }, toneOf = (layer, k) => { const L = P3C.L[layer], T = L.tone ?? NONE; return (L.tones ??= {})[k] ??= { card: { cardIn: { value: new T3.THREE.Matrix4() }, cardOut: { value: new T3.THREE.Matrix4() }, cardUnit: { value: 1 } }, ramp: { value: T.ramp.map((c) => new T3.THREE.Color(c)) }, keep: { value: T.keepOf?.[k] ?? T.keep } }; };
/** The scene's colours on a drawing (owner, 2026-12-24: "make sure to color everything accordingly"): its light and dark go onto the layer's own ramp, and it keeps a share of its own hues. */
const GRADE = `float gl = clamp(pow(dot(max(outgoingLight, 0.0), vec3(0.3, 0.55, 0.15)), 0.5), 0.0, 1.0); outgoingLight = mix(gl < 0.5 ? mix(cardRamp[0], cardRamp[1], gl * 2.0) : mix(cardRamp[1], cardRamp[2], gl * 2.0 - 1.0), clamp(outgoingLight, 0.0, cardKeep < 0.99 ? 0.6 : 99.0), cardKeep);\n`;
/** A drawing whose material works out its own light knows only its card: where it speaks of the world or of the picture, it now means its own space, wherever it stands. */
const homely = (s, tone) => { Object.assign(s.uniforms, tone.card); const swap = (w, a, b) => { s[w] = s[w].replace(a, b); };
  swap('vertexShader', '(modelMatrix * vec4(position, 1.0)).xyz', '(cardIn * modelMatrix * vec4(position, 1.0)).xyz'); if (s.vertexShader.includes('cardIn')) s.vertexShader = 'uniform mat4 cardIn;\n' + s.vertexShader;
  swap('fragmentShader', '-vViewPosition.xy - (viewMatrix * vec4(gP, 1.0)).xy', '(-vViewPosition.xy - (viewMatrix * cardOut * vec4(gP, 1.0)).xy) / cardUnit'); if (s.fragmentShader.includes('cardOut')) s.fragmentShader = 'uniform mat4 cardOut; uniform float cardUnit;\n' + s.fragmentShader; };
function studio(x, tone) { const lit = x.isMeshToonMaterial || x.isMeshLambertMaterial || x.isMeshPhongMaterial || x.isMeshStandardMaterial; if (!lit && !x.isMeshBasicMaterial) return;
  const own = Object.hasOwn(x, 'onBeforeCompile') ? x.onBeforeCompile : null, name = Object.hasOwn(x, 'customProgramCacheKey') ? x.customProgramCacheKey() : own ? String(own) : ''; // a drawing's own light in its material stays
  const LIT = `float cl = dot(normalize(normal), normalize(vec3(-0.35, 0.75, 0.55))); outgoingLight = mix(outgoingLight, diffuseColor.rgb * (cl > 0.55 ? 1.15 : cl > 0.05 ? 0.92 : cl > -0.4 ? 0.62 : 0.4) + totalEmissiveRadiance, cardLight) * cardGain;\n`, before = (s, code) => { const a = '#include <opaque_fragment>'; if (!s.fragmentShader.includes(a)) throw new Error('critters: the shader has no place for their light'); s.fragmentShader = s.fragmentShader.replace(a, code + a); };
  x.onBeforeCompile = (s, r) => { if (lit) before(s, LIT); if (own) { own.call(x, s, r); homely(s, tone); } before(s, GRADE); // the card's light, then the drawing's own light on top of it, then the scene's colours
    Object.assign(s.uniforms, { cardLight: GLOW, cardGain: GAIN, cardRamp: tone.ramp, cardKeep: tone.keep }); s.fragmentShader = 'uniform float cardLight, cardGain, cardKeep; uniform vec3 cardRamp[3];\n' + s.fragmentShader; };
  x.customProgramCacheKey = () => (lit ? 'card' : 'flat card') + name;
  if (own && String(own).includes('discard')) { // a body that is only partly there is only partly there in the scene's picture of who is where, too
    const q = x.clone(), band = { value: 0 }; q.uniforms = { band }; q.onBeforeCompile = (s, r) => { own.call(x, s, r); homely(s, tone); s.uniforms.band = band; const end = s.fragmentShader.lastIndexOf('}'); s.fragmentShader = 'uniform float band;\n' + s.fragmentShader.slice(0, end) + 'gl_FragColor = vec4(normalize(normal) * 0.5 + 0.5, band / 255.0); }'; }; q.customProgramCacheKey = () => 'who' + name; x.userData.idAs = q; } }
/** Every material of the drawing belongs to the scene's critter band and keeps its own colour; one the drawing swaps in later too. */
const DONE = new WeakSet(); // a material the drawing copies takes the band along but not the shader, so the band alone does not say it is done
function claim(G, band, tone) {
  G.traverse((m) => { if (!m.isMesh) return; const a = Array.isArray(m.material) ? m.material : [m.material];
    for (const x of a) if (!DONE.has(x)) { DONE.add(x); studio(x, tone); x.needsUpdate = true; Object.assign(x.userData, { band, prop: true, critter: true, own: true, flat: 0xffffff }); }
    if (m.userData.mat !== undefined && m.userData.mat !== m.material) m.userData.mat = m.material; });
}
P3C.layer = (layer, d) => {
  const S = window.SP_SKETCH, L = (P3C.L[layer] = { ...d, live: {} }); P3C.state[layer] = { out: [], props: null }; GLOW.value = d.glow ?? 0; GAIN.value = d.gain ?? 1;
  for (const c of d.critters) {
    const o = S[c.k]; if (!o) throw new Error(`critters: no drawing for ${c.k}`);
    P3.def(c.k, { layer, name: c.name, game: c.name, how: c.how || c.name, mount: 'roam', count: 1, guest: true, build: ({ THREE, M }) => build(layer, c.k, o, THREE, M(P3C.L[layer].band ?? 'critter').userData.band) });
  }
};
/** The light of a critter shown as its model, in the scene itself: what its drawing would have painted round it on the picture (owner, 2026-12-24: the ones that mainly glow become models, "with the glow rebuilt").
 * Round all of it: every part again, a little larger and inside out, so that only the rim shows, dithered. From one spot: a round of light behind it, turned to the eye. */
const BAY = 'float b2(vec2 p) { p = mod(floor(p), 2.0); return p.x * 2.0 + p.y * 3.0 - 4.0 * p.x * p.y; } float bay(vec2 p) { return (b2(p) * 4.0 + b2(floor(p / 2.0)) + 0.5) / 16.0; }\n';
const GH = { value: 85 }; // half the picture's height, for a line never thinner than a pixel
function light(THREE, band, tone, round) {
  const U = { gR: { value: 0 }, gP: { value: 1 }, gK: { value: 0 }, gH: GH }, m = new THREE.MeshBasicMaterial({ side: round ? THREE.DoubleSide : THREE.BackSide }); m.userData = { band, prop: true, critter: true, own: true, flat: 0xffffff }; DONE.add(m); studio(m, tone);
  const put = round ? 'vG = position.xy; vec4 gv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); gv.xy += position.xy * gR; gv.z -= gP; gl_Position = projectionMatrix * gv;' // gP here: how far behind its spot it stands
    : 'vec4 gv = modelViewMatrix * vec4(position, 1.0); float px = -gv.z / (projectionMatrix[1][1] * gH); gv.xyz += normalize(normalMatrix * normal) * max(gR, gP * px); gl_Position = projectionMatrix * gv;'; // never thinner than gP pixels
  const cut = round ? 'float gq = length(vG); if (gq > 1.0 || bay(gl_FragCoord.xy) >= gK * (1.0 - gq) * 1.3) discard;' : 'if (bay(gl_FragCoord.xy) >= gK) discard;', vh = 'uniform float gR, gP, gH; varying vec2 vG;\n', fh = 'uniform float gK; varying vec2 vG;\n' + BAY, had = m.onBeforeCompile;
  m.onBeforeCompile = (s) => { had(s); Object.assign(s.uniforms, U); s.vertexShader = vh + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n' + put); s.fragmentShader = fh + s.fragmentShader.replace('void main() {', 'void main() { ' + cut); if (!s.vertexShader.includes('gv =') || !s.fragmentShader.includes('discard')) throw new Error('critters: the shader has no place for their glow'); };
  m.customProgramCacheKey = () => 'glow ' + round;
  m.userData.idAs = new THREE.ShaderMaterial({ side: m.side, uniforms: { ...U, band: { value: 0 } }, vertexShader: vh + 'void main() { ' + put + ' }', fragmentShader: 'uniform float band; ' + fh + 'void main() { ' + cut + ' gl_FragColor = vec4(0.5, 0.5, 1.0, band / 255.0); }' });
  return { m, U };
}
let blank = null; const asked = (post, u) => { blank ??= Object.assign(document.createElement('canvas'), { width: 150, height: 120 }); window.SP_PROBE = []; try { post(blank, u); return window.SP_PROBE; } finally { window.SP_PROBE = null; } };
function lights(THREE, o, G, post, band, tone) { // -> (u, scale): sets the glow for this moment
  const rims = [], discs = [], px = o.half / 60, solid = []; G.traverse((q) => { if (q.isMesh && q.geometry.attributes.normal) solid.push(q); });
  const rim = (i) => rims[i] ??= (() => { const l = light(THREE, band, tone, false); l.on = solid.map((q) => { const s = new THREE.Mesh(q.geometry, l.m); s.userData.noShadow = true; s.userData.glow = true; s.frustumCulled = false; q.add(s); return [s, q]; }); return l; })();
  const disc = (i, at) => discs[i] ??= (() => { const l = light(THREE, band, tone, true), s = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), l.m); s.userData.noShadow = true; s.userData.glow = true; s.frustumCulled = false; at.add(s); l.s = s; return l; })();
  return (u, size) => { let r = 0, d = 0; const set = (l, col, R, P, k) => { l.m.color.set(col); l.U.gR.value = R; l.U.gP.value = P; l.U.gK.value = k; l.lit = true; }; for (const l of [...rims, ...discs]) l.lit = false;
    for (const h of asked(post, u)) { if (!(h.k > 0.03)) continue;
      if (h.key) { for (const q of solid) if (q.material.color?.getHexString() === h.key) set(disc(d++, q), h.col, (h.r + 4) * px * size, 0.45 * size, h.k); }
      else if (h.spot) { const l = disc(d++, G), a = (h.spot[0] - 75) * px, b = (60 - h.spot[1]) * px; l.s.position.set(a * Math.cos(YAW) - b * Math.sin(PITCH) * Math.sin(YAW), o.cy + b * Math.cos(PITCH), -a * Math.sin(YAW) - b * Math.sin(PITCH) * Math.cos(YAW)); set(l, h.col, h.r * px * size, 0.3 * size, h.k); }
      else for (const q of h.r > 1 ? [h.r / 2, h.r] : [1]) set(rim(r++), h.col, q * px * size, r, h.k * (1.15 - q / (h.r + 1))); } // two rims, the outer one thinner sown
    for (const l of rims) for (const [s, q] of l.on) { s.visible = l.lit; s.geometry = q.geometry; } for (const l of discs) l.s.visible = l.lit; };
}
/** A pair that is still its prop: flagged in the picture of who is where, so that a layer's brighter outline (page.js, rimFor) leaves it alone until it wakes. */
const still = (o, on) => o.traverse((m) => { if (m.isMesh) m.userData.fx = on; });
/** Moves a drawing to a moment of its loop. Some work out a rope's ends in the world, taking for granted that they stand at its middle, as on their card: so posed alone, out of the scene. */
const tickAlone = (M, u) => { const p = M.G.parent; M.G.parent = null; try { M.G.updateMatrixWorld(true); M.tick(u); } finally { M.G.parent = p; } };
/** A drawing that also works on the finished picture comes in two forms: that picture on a card, and its bare model (owner, 2026-12-24: "add a toggle so things like
 * the leshy and glitch have a 3D model form i can try out too"). P3C.model says which one is out; unset, each has its own: a model for the six the owner chose, the picture for the rest. */
const SOLID = new Set(['cerberus-kernel-entry', 'kitsune-browser', 'hahakigami-kernel-mm', 'golem-firmware', 'gremlin-drivers', 'baku-vmm']), asModel = (k) => P3C.model ?? SOLID.has(k);
function build(layer, k, o, THREE, band) {
  const a = buildForm(layer, k, o, THREE, band); if (!a.live.flat) return a;
  const b = buildForm(layer, k, { ...o, make: () => { const m = o.make(); return { ...m, post: null, glow: m.post }; } }, THREE, band, true), root = new THREE.Group(), forms = [a, b].map((q) => { const g = new THREE.Group(); g.add(q.obj); root.add(g); return g; }); a.live.alt = b.live;
  return { obj: root, tick: (t) => { const m = asModel(k) ? 1 : 0; forms.forEach((g, i) => { g.visible = i === m; }); (m ? b : a).tick(t); } };
}
P3C.measured = (layer) => Object.fromEntries(Object.entries(P3C.L[layer].live).flatMap(([k, [v]]) => [[k, v], ...(v.alt ? [[k + ' model', v.alt]] : [])]).map(([k, v]) => [k, { box: [...v.box], full: v.box.full, foot: v.foot }]));
P3C.hasForms = (layer, k) => !!P3C.L[layer].live[k]?.[0]?.alt;
function buildForm(layer, k, o, THREE, band, alt = false) {
  // SP_MEASURED: measured once, when the page is built (tools/props/measure.mjs); doing it here took most of the page's opening
  const L = P3C.L[layer], M = o.make(), G = M.G, inner = new THREE.Group(), outer = new THREE.Group(), pair = L.pairs?.[k], had = window.SP_MEASURED?.[k + (alt ? ' model' : '')], box = had ? Object.assign([...had.box], { full: had.full }) : room(THREE, o, M, pair), foot = had?.foot ?? footprint(THREE, o, M, pair, box); outer.add(inner);
  const live = { k, o, M, box, foot, inner, outer, pair, parts: null, flat: !!M.post };
  let tex = null, plane = null;
  if (M.post) {
    const c = document.createElement('canvas'); c.width = 150; c.height = 120; tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
    plane = new THREE.Mesh(new THREE.PlaneGeometry(o.half * 2.5, o.half * 2), new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide }));
    plane.position.y = o.cy * Math.cos(PITCH); plane.userData.noShadow = true; plane.material.userData.cut = true; inner.add(plane);
  } else inner.add(G);
  const bits = Array.from({ length: 10 }, (_, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: ['#e9dcc4', '#c9b79a', '#ffffff'][i % 3] })); b.userData.noShadow = true; b.visible = false; outer.add(b); return b; });
  const words = []; if (!M.post) G.traverse((q) => { if (q.isSprite) words.push(q); }); // a sprite is not in the scene's picture of who is where: a plane turned to the eye stands in for it
  for (const q of words) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: q.material.map, alphaTest: 0.5, side: THREE.DoubleSide })); m.userData.noShadow = true; m.material.userData.cut = true; m.rotation.y = yawOf(o); q.layers.disableAll(); q.add(m); q.userData.word = m; }
  const tone = toneOf(layer, k); claim(outer, band, tone);
  const walk = L.walk?.who[k] ?? null; live.walk = walk; // what it only had to walk on its card goes: here it walks on the scene's own floor
  for (const hex of walk?.hide ?? []) { let n = 0; G.traverse((m) => { if (m.isMesh && m.material.color?.getHexString() === hex) { m.layers.disableAll(); m.visible = false; m.userData.noShadow = true; n++; } }); if (!n) throw new Error(`critters: ${k} has no ground of colour ${hex} to hide`); }
  if (alt) { // its own lamps were set for its card; here the scene's light falls on it. What its material works out itself is told where it stands
    const lamps = []; G.traverse((q) => { if (q.isLight) lamps.push(q); else if (q.isMesh) q.onBeforeRender = () => { tone.card.cardOut.value.copy(G.matrixWorld); tone.card.cardIn.value.copy(G.matrixWorld).invert(); tone.card.cardUnit.value = outer.scale.x; }; }); lamps.forEach((q) => q.removeFromParent()); }
  const glow = M.glow ? lights(THREE, o, G, M.glow, band, tone) : null;
  const run = (u) => { tickAlone(M, u); glow?.(u, outer.scale.x); walk?.after?.(M, u); for (const q of words) q.userData.word.material.color.copy(q.material.color); if (!plane) claim(G, band, tone); };
  let taken = null; // what it was doing when its flat picture was last drawn
  // SP_HOLD (the game, while a phone's camera falls): the picture stands still, a fifth to a third of the room's whole time, unless it has fallen asleep, woken, come or gone since
  const show = (k, u) => { const g = tex.image.getContext('2d'); g.clearRect(0, 0, W, H); g.drawImage(M.post(k, u), 0, 0); tex.needsUpdate = true; };
  let later = null; // in the game: a picture under way { P, u }, shown at the next one. What it is doing has changed: at once, so that it never shows a pose of before
  const snap = (u, e) => { if (!plane) return; const doing = `${e?.ev ?? ''} ${!!e?.asleep}`; if (window.SP_HOLD && taken === doing) return; M.G.updateMatrixWorld(true);
    if (T3.building()) { facing(THREE, G, o.half, o.cy, (r, q, c) => { r.compile(q, c); T3.also(r); }); return; } // its shaders, beside the page like the room's
    if (!window.SP_GAME || taken !== doing) { taken = doing; later?.P.drop(); show(picture(THREE, G, o.half, o.cy), u); return; }
    if (later?.P.fence) { if (!later.P.ready()) return; show(later.P.take(), later.u); } later = { P: pictureLater(THREE, G, o.half, o.cy, later?.P), u }; };
  live.pose = (e, t) => { // e: this critter's place in the state, or null (the inspector): it just plays
    const h = (box[3] - box[2]); inner.position.set(0, 0, 0); inner.scale.setScalar(1); bits.forEach((b) => { b.visible = false; });
    const T = Math.max(0, t - (e?.at ?? 0)), dt = e?.ev ? t - e.ev0 : 0, d = DUR[e?.ev] ?? 1, k1 = Math.min(1, Math.max(0, dt / d));
    let awake = 1; if (pair) awake = e?.asleep ? 0 : e?.ev === 'wake' ? k1 : e?.ev === 'sleep' ? 1 - k1 : 1;
    // going back to being a prop: first its act winds down to where the prop begins, the shorter way round, so nothing jumps
    let down = null; if (pair && e?.ev === 'sleep') { const r = pair.rest ?? 0, u = (Math.max(0, e.ev0 - (e.at ?? e.ev0)) / o.secs) % 1, to = r - u > 0.5 ? r - 1 : u - r > 0.5 ? r + 1 : r; if (dt < WIND) { down = u + (to - u) * st(0, WIND, dt); awake = 1; } else awake = 1 - Math.min(1, (dt - WIND) / (d - WIND)); }
    const now = down !== null ? ((down % 1) + 1) % 1 : pair && awake < 1 ? (pair.rest ?? 0) : (T * (walk?.pace ?? 1) / o.secs) % 1; run(now);
    const puff = (q, up, x = 0, y = 0) => bits.forEach((b, i) => { if (q <= 0 || q >= 1) return; const a = i / bits.length * 6.283 + 0.3, r = h * (0.18 + 0.45 * Math.sqrt(q)); b.visible = true; b.position.set(x + Math.cos(a) * r, y + h * (up ? 0.25 + 0.9 * q * (0.5 + (i % 3) * 0.3) : 0.05 + 0.16 * Math.sin(q * 3.14)), Math.sin(a) * r * 0.5); b.scale.setScalar(h * 0.075 * (1 - q)); b.rotation.set(q * 5 + i, q * 4, 0); });
    // a pair's creature that comes to its prop: it takes shape in a puff of cubes a little way off, and goes the same way (never just blinks out, wherever it stands)
    if (pair) pair.pose(M, awake, t, { ...live, puff: (o) => { const p = outer.worldToLocal(o.getWorldPosition(new THREE.Vector3())); puff(e?.ev === 'sleep' ? 1 - awake / 0.24 : awake / 0.24, e?.ev === 'sleep', p.x, p.y); } });
    if (pair && L.rim) still(outer, awake <= 0.02);
    snap(now, e); // the flat picture is taken last, so it shows this moment's pose and not the one before
    if (e?.ev === 'arrive') { const f = st(0, 0.42, k1), sq = k1 > 0.42 ? Math.sin(Math.min(1, (k1 - 0.42) / 0.4) * 3.14) * 0.14 : 0; inner.position.y = h * 1.1 * (1 - f * f); inner.scale.set(1 + sq, 1 - sq, 1 + sq); puff((k1 - 0.4) / 0.6, false); outer.visible = dt >= 0; } // drops in, a puff of cubes
    else if (e?.ev === 'leave') { const q = Math.max(0.001, 1 - st(0, 0.45, k1)); inner.scale.setScalar(q); inner.position.y = h * 0.25 * (1 - q); puff((k1 - 0.12) / 0.88, true); outer.visible = true; } // breaks into cubes
    else outer.visible = true;
  };
  if (!alt) (L.live[k] ??= []).push(live); else live.first = L.live[k].at(-1); // the scene's own first; the inspector builds another
  return { live, obj: outer, tick: (t) => live.pose((live.first ?? live) === L.live[k][0] ? L.cur?.[k] ?? null : null, t) };
}
/** Where a critter stands: upright on a surface, turned to the eye as on its card, like any prop: at its true distance and never moved nearer or tilted
 * (owner, 2026-12-24: "are the critters being overlaid on top of the world or do they physically live in it? ... it should be changed to the latter").
 * A spot is { px: [x, y] } on an open floor, the pixel where its front edge stands, or { at: [x, y, z] } the middle of a surface; `room` [along x, high, along z]
 * is the clear space there and `w`, `h` the most pixels it may fill. It is as large as fits all of these. */
function stand(spot, floor, camera, THREE, live, size, layer, step = 0, dx = 0, dy = 0) {
  const { w: VW, h: VH } = P3.view(), c = camera.position, b = live.box, F = live.foot, y0 = spot.at ? spot.at[1] : spot.floor ?? floor, p = new THREE.Vector3();
  if (spot.at) { p.set(spot.at[0], y0, -spot.at[2]); const q = P3.aside(layer, spot.id, spot.at, camera, THREE); if (q) p.set(p.x + q[0], y0, p.z + q[1]); } else { const d = new THREE.Vector3(((spot.px[0] + dx) / VW) * 2 - 1, 1 - ((spot.px[1] + dy) / VH) * 2, 0.5).unproject(camera).sub(c), s = (y0 - c.y) / d.y; if (!(s > 0)) throw new Error(`critters: ${spot.id} is not on the floor`); p.copy(c).addScaledVector(d, s); const q = P3.aside(layer, spot.id, [p.x, y0, -p.z], camera, THREE); if (q) p.set(p.x + q[0], y0, p.z + q[1]); }
  const to = Math.atan2(c.x - p.x, c.z - p.z), a0 = Math.atan2(camera.matrixWorld.elements[8], camera.matrixWorld.elements[10]), yaw = a0 + (live.flat ? 0 : 0.5 * (to - a0 - yawOf(live.o))), // half towards the eye, half square to the picture: these lenses are wide, and what turns fully to the eye near a side comes out slanted
    cy = Math.cos(yaw), sy = Math.sin(yaw), H = F.hull.map(([x, z]) => [x * cy + z * sy, z * cy - x * sy]), ex = (f) => [Math.min(...H.map(f)), Math.max(...H.map(f))], X = ex((q) => q[0]), Z = ex((q) => q[1]);
  const pxm = (q) => (camera.projectionMatrix.elements[5] * (VH / 2)) / -q.clone().applyMatrix4(camera.matrixWorldInverse).z, fit = Math.min(spot.w / (b[1] - b[0]), spot.h / (b[3] - b[2])) * size; let u = fit / pxm(p);
  if (spot.room) u = Math.min(u, spot.room[0] / Math.max(0.05, X[1] - X[0]), spot.room[1] / (F.top - F.low), spot.room[2] / Math.max(0.05, Z[1] - Z[0]));
  if (spot.at) p.set(p.x - u * (X[0] + X[1]) / 2, 0, p.z - u * (Z[0] + Z[1]) / 2); // the footprint in the middle of the surface
  else { const f = [Math.sin(to), Math.cos(to)], n = [f[1], -f[0]], A = ex((q) => q[0] * f[0] + q[1] * f[1]), S = ex((q) => q[0] * n[0] + q[1] * n[1]), m = (S[0] + S[1]) / 2; p.x -= u * (A[1] * f[0] + m * n[0]); p.z -= u * (A[1] * f[1] + m * n[1]); } // its front edge on the pixel
  p.y = y0 - F.low * u + 0.002;
  let x0 = 999, x1 = -999, t0 = 999, t1 = -999; for (const [x, z] of H) for (const y of [F.low, F.top]) { const q = new THREE.Vector3(p.x + x * u, p.y + y * u, p.z + z * u).project(camera), a = (q.x + 1) * (VW / 2), e = (1 - q.y) * (VH / 2); x0 = Math.min(x0, a); x1 = Math.max(x1, a); t0 = Math.min(t0, e); t1 = Math.max(t1, e); }
  let e0 = x0, e1 = x1; if (F.card) for (const x of [-F.card, F.card]) { const a = (new THREE.Vector3(p.x + x * cy * u, p.y, p.z - x * sy * u).project(camera).x + 1) * (VW / 2); e0 = Math.min(e0, a + 4); e1 = Math.max(e1, a - 4); }
  const inX = Math.max(0, 5 - e0) - Math.max(0, e1 - (VW - 5)), inY = -Math.max(0, t1 - (VH - 3)); if (spot.px && step < 4 && (Math.abs(inX) > 0.5 || inY < -0.5)) return stand(spot, floor, camera, THREE, live, size, layer, step + 1, dx + inX, dy + inY); // near the picture's edge it stands further in
  return { at: [p.x, p.y, -p.z], yaw: yaw / (Math.PI / 180), u, px: { x: (x0 + x1) / 2, y: t1, w: x1 - x0, h: t1 - t0 } };
}
/** A critter that walks goes somewhere (owner, 2026-12-24: "why doesn't the possum walk though? it just stays in place. make animals that should move, do so across the screen").
 * A layer's `walk`: { like: the place whose size they have, lanes: [{ id, z, x: [from, to] or none for the picture's edges, start, r, side, not }], who: { critter: { d(u), heading, pace, hide, after } } }.
 *   d(u)     how far it has gone at moment u of its loop, in the drawing's units: as far as its feet push it, so they grip the floor
 *   heading  which way it faces in its drawing (a turn about the upright, 0 = along x); pace: how much faster than its card; hide: colours of the card's own ground
 *   r        the lane is a round: there along one row, a half turn of radius r, and back along the other, always in sight
 *   side, not   the side of the places it belongs to (their first letter); the critter that has this floor to itself
 * One that plays the day's tune walks by the music (M.way, props3t/music). It starts at its place, goes along its lane, out of sight at the end (past the picture's edge, or behind something) and comes in again at the other end. Two on one day have a lane each. */
function walkOn(e, L, S, live, camera, THREE, size, t) {
  const W = P3.view().walk ?? L.walk, w = live.walk, { w: VW, h: VH } = P3.view(), c = (e.walk_ ??= (() => {
    const free = W.lanes.filter((l) => !S.out.some((q) => q !== e && !q.gone && q.ev !== 'leave' && (q.lane === l.id || q.k === l.not))), lane = (!S.solo && free.find((l) => l.side && l.side === e.spot?.[0])) || free[0]; if (!lane) throw new Error(`critters: no lane left for ${e.k}`); e.lane = lane.id;
    const y = L.floor, at = (x) => new THREE.Vector3(x, y, -lane.z), ndc = (x) => at(x).project(camera).x, u = stand(W.like, y, camera, THREE, live, size).u, reach = Math.max(-live.box[0], live.box[1], -live.box.full[0], live.box.full[1]) * u, xOf = (q) => (q - ndc(0)) / (ndc(1) - ndc(0));
    const [a, b] = lane.x ?? [xOf(-1) - reach * 1.1, xOf(1) + reach * 1.1], spot = S.solo || !e.spot ? null : L.spots.find((s) => s.id === e.spot), x0 = spot?.px && !lane.x && W === L.walk ? xOf(spot.px[0] / 150 - 1) : a + (b - a) * (lane.start ?? 0.3);
    return { lane, u, a, b, x0, step: w.d(1) - w.d(0) }; })());
  const T = Math.max(0, t - (e.at ?? 0)) * (w.pace ?? 1) / live.o.secs, gone = (live.M.way?.() ?? Math.floor(T) * c.step + w.d(T % 1) - w.d(0)) * c.u, r = c.lane.r ?? 0, len = c.b - c.a, span = r ? 2 * (len + Math.PI * r) : len, s = (((c.x0 - c.a + gone) % span) + span) % span;
  let x = c.a + s, z = c.lane.z - r, a = 0; // a: which way it goes, 0 = to the right, turning away from the eye
  if (r && s > len) { const h = Math.PI * r, q = s - len; if (q < h) { a = q / r; x = c.b + r * Math.sin(a); z = c.lane.z - r * Math.cos(a); } else if (q < h + len) { a = Math.PI; x = c.b - (q - h); z = c.lane.z + r; } else { a = (q - len) / r; x = c.a + r * Math.sin(a); z = c.lane.z - r * Math.cos(a); } }
  const p = new THREE.Vector3(x, L.floor, -z), q = p.clone().project(camera), m = (camera.projectionMatrix.elements[5] * (VH / 2)) / -p.clone().applyMatrix4(camera.matrixWorldInverse).z * c.u, B = live.box;
  e.px = { x: (q.x + 1) * (VW / 2) + m * (B[0] + B[1]) / 2, y: (1 - q.y) * (VH / 2) - m * Math.min(0, B[2]) * 0.5, w: m * (B[1] - B[0]), h: m * (B[3] - B[2]) };
  return { u: c.u, path: () => ({ at: [x, L.floor + 0.002, z], yaw: live.flat ? 0 : (a - (w.heading ?? 0)) * 180 / Math.PI }) };
}
/** The one built for the world being drawn: a scene that keeps only its latest worlds builds them again, and the first in the list may stand in one that is gone. */
const ofScene = (all, scene) => all?.find((l) => { let o = l.outer; while (o && o !== scene) o = o.parent; return o; }) ?? all?.[0];
P3.choose = ({ vid, layer, items, seats, camera, t, THREE, scene, kit }) => {
  const L = P3C.L[layer], S = P3C.state[layer]; if (!L || L.vid !== vid) return null;
  const show = {}, ph = globalThis.SP_PHONE ?? null; L.cur = {}; GH.value = ph ? ph.h / 2 / ph.grain : 85;
  for (const e of S.out) { const at = ph ? ph.key : ''; if ((e.view_ ?? '') !== at) { e.view_ = at; e.at_ = e.walk_ = null; e.lane = undefined; } } // each picture has its own places
  if (ph?.dress && !scene.userData.phoneDress) for (const m of (scene.userData.phoneDress = ph.dress({ ...kit, THREE, scene }))) { m.castShadow = m.receiveShadow = true; scene.add(m); } // what only the upright shot needs for them to stand on
  for (const m of scene.userData.phoneDress ?? []) m.visible = !!ph;
  if (L.dress && !scene.userData.p3dress) { scene.userData.p3dress = true; for (const m of L.dress({ ...kit, THREE })) { m.castShadow = m.receiveShadow = true; scene.add(m); } } // what the scene needs for them to stand on
  for (const e of S.out) {
    if (e.ev && t - e.ev0 >= DUR[e.ev]) { if (e.ev === 'leave') e.gone = true; if (e.ev === 'sleep') e.asleep = true; e.ev = null; }
    if (e.gone || (e.ev === 'arrive' && t < e.ev0)) continue;
    if (ph && !ph.takes(e, S, L)) continue; // the upright shot has fewer places: the rest of the day stays home there
    if (L.mine?.[e.k]) { const n = S.solo ? 9 : L.mine[e.k].day ?? 1, a = seats.filter((s) => s.mount === 'roam' && s.only?.includes(e.k)); show[e.k] = Array.isArray(n) ? a.filter((s) => n.includes(s.id)) : a.slice(0, Math.min(n, items[e.k].inst.length)); continue; } // the game's own keep their routes
    const live0 = ofScene(L.live[e.k], scene), live = (asModel(e.k) && live0?.alt) || live0; if (!live) throw new Error(`critters: ${e.k} is not built`);
    if (live.walk) { if (e.form !== live) { e.form = live; e.walk_ = null; } const p = walkOn(e, L, S, live, camera, THREE, (e.big ?? 1) * (L.size?.[e.k] ?? 1), t); live.outer.scale.setScalar(p.u); L.cur[e.k] = e; show[e.k] = [{ id: e.lane, mount: 'roam', path: p.path }]; continue; }
    const spot = ph ? ph.spot(e) : L.own?.[e.k] ?? L.spots.find((s) => s.id === e.spot); if (!spot) throw new Error(`critters: no spot ${e.spot}`);
    if (e.form !== live) { e.form = live; e.at_ = null; }
    const p = (e.at_ ??= stand(spot, L.floor, camera, THREE, live, (e.big ?? 1) * (L.size?.[e.k] ?? 1), layer));
    live.outer.scale.setScalar(p.u); L.cur[e.k] = e; e.px = p.px;
    show[e.k] = [{ id: spot.id, mount: 'roam', path: () => ({ at: p.at, yaw: p.yaw }) }];
  }
  for (const [sid, id] of Object.entries(S.props ?? {})) { const s0 = seats.find((x) => x.id === sid), s = ph ? ph.seat(s0, id) : s0; if (s === null) continue; if (!s || !items[id]) throw new Error(`props: ${sid} ${id}`); (show[id] ??= []).push(s); }
  S.out = S.out.filter((e) => !e.gone); return show;
};
/** A drawing as a prop: at rest, its creature parts away. For a pair's prop and for critters that became props. */
P3C.asProp = (k, { size, rest = 0, plays = false, pair = null, turn = 0, legs = null }) => ({ K, THREE, M: mat }) => {
  const o = window.SP_SKETCH[k]; if (!o) throw new Error(`props: no drawing ${k}`);
  const M = o.make(), g = new THREE.Group(), s = new THREE.Group(); s.add(M.G); g.add(s); s.scale.setScalar(size); s.rotation.y = turn; if (legs) legs({ g, s, K, THREE, mat });
  const band = mat(Object.values(P3C.L)[0].band ?? 'critter').userData.band, tone = toneOf(Object.keys(P3C.L)[0], k), tint = () => { claim(M.G, band, tone); };
  if (Object.values(P3C.L)[0].rim) still(M.G, true);
  const pose = (t) => { tickAlone(M, plays ? (t / o.secs) % 1 : rest); pair?.pose(M, 0, t, { prop: true }); tint(); };
  pose(0); return { obj: g, tick: pose };
};
}
