// props3t-bridge.js (window.P3B): critters in a set piece drawn by engine.js, not three.js (Libraries y, critters batch).
// The room there is a per-pixel cast from a pinhole at the origin looking down +Z, X right, Y DOWN (scenes/libraries/a.js:
// geom, cast, proj), shaded by the engine's own light pass. The bridge keeps a three.js scene and a camera matched to
// that pinhole, holding the critters (P3.def / routes as everywhere else, version id 'libraries/y'), renders their
// normal, depth and mesh id, and writes them into the engine's Frame before the light pass wherever they are nearer
// than the room (ex.Zb), so the room's light, haze and palette snap shade them.
//
//   P3B.paint(vid, sc, F, ex, t)   the last thing in the scene's render, in props mode only
//   P3B.lastPropMask() / lastFxMask()   as T3's: null, or Uint8Array W*H (prop: 2 = critter; fx: 1 marked, 2 indicator)
//
// Scene metres: the engine's units x P3B.S, y UP (three.js), z away (T3.V flips it). S = 4.5 puts the eye (hf = 0.36
// units above the floor) at 1.62 m, so critters and indicators are sized in metres as on every other layer.
// Every critter mesh needs userData.tone (the engine's lightness offset: pos = light * 0.9 + tone) and a material made
// by M(), whose band name is an engine ramp of the scene; a mesh without either throws.
{
const S = 4.5;                 // metres per engine unit
const DEF_TONE = 0.3;          // an indicator's shapes (props3t-fx.js) carry no tone of their own
const SHADOW = 0.2;            // how much the floor under a critter darkens (tone), its only contact shadow
const B = (window.P3B = { S });
let PROPMASK = null, FXMASK = null, ST = null;
B.lastPropMask = () => PROPMASK;
B.lastFxMask = () => FXMASK;

function stage(sc) {
  if (ST) { if (ST.sc !== sc) throw new Error('props bridge: built for one scene only'); return ST; }
  const THREE = T3.THREE, ramps = sc.rampsGame ?? sc.ramps;
  const names = Object.keys(ramps).filter((n) => n.startsWith('critter-'));
  if (!names.length) throw new Error('props bridge: the scene has no critter- ramps (props3t/libraries.critters.js adds them)');
  const R = Object.fromEntries(names.map((n) => [n, ramps[n]]));
  const PAL = T3.palette(names.map((n) => ({ name: n, ramps: [ramps[n]], cool: false })));
  const rt = () => new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  ST = { sc, THREE, R, PAL, scene: new THREE.Scene(), camera: new THREE.PerspectiveCamera(),
    rtN: rt(), rtI: rt(), bufN: new Float32Array(W * H * 4), bufI: new Float32Array(W * H * 4), mats: new WeakMap(), clear: new THREE.Color() };
  return ST;
}
// one pair of override materials per mesh: the world normal with the view depth, and the mesh's number
function overrides(st, mesh) {
  let o = st.mats.get(mesh);
  if (o) return o;
  const THREE = st.THREE, side = mesh.material.side;
  const VS = `varying vec3 vN; varying float vZ;
void main() { vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv; }`;
  o = {
    n: new THREE.ShaderMaterial({ side, vertexShader: VS, fragmentShader: `varying vec3 vN; varying float vZ;
void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; gl_FragColor = vec4(n, vZ); }` }),
    i: new THREE.ShaderMaterial({ side, uniforms: { id: { value: 0 } }, vertexShader: VS, fragmentShader: `uniform float id; void main() { gl_FragColor = vec4(id, 0.0, 0.0, 1.0); }` }),
  };
  st.mats.set(mesh, o);
  return o;
}
// the floor under each critter, darkened in a soft-edged ellipse, fading as it leaves the ground
function contact(st, F, ex) {
  const G = ex.G, floorKind = st.sc.lib.K.FLOOR, box = new st.THREE.Box3(), size = new st.THREE.Vector3();
  for (const pivot of st.scene.children) {
    if (!pivot.visible || !pivot.name.startsWith('prop ')) continue;
    const p = pivot.position, X = p.x / S, Z = -p.z / S, lift = p.y / S + G.hf;    // engine units; lift: height of its feet
    box.setFromObject(pivot.children[0]); box.getSize(size); // the critter itself, not an indicator round it
    const r = (0.42 * Math.min(size.x, size.z)) / S, k = Math.max(0, 1 - lift / 0.2);
    if (k <= 0) continue;
    for (let y = Math.max(0, Math.floor(G.vy) + 1); y < H; y++) {
      const fz = (G.hf * G.f) / (y + 0.5 - G.vy);                                    // the floor's depth on this row
      if (Math.abs(fz - Z) > r * 1.3) continue;
      for (let x = 0; x < W; x++) {
        const i = y * W + x; if (ex.kind[i] !== floorKind) continue;
        const d = Math.hypot((((x + 0.5 - G.vx) / G.f) * fz - X) / (r * 1.3), (fz - Z) / (r * 1.3));
        if (d < 1) F.tone[i] -= SHADOW * k * (d < 0.7 ? 1 : 0.5);
      }
    }
  }
}

B.paint = (vid, sc, F, ex, t) => {
  PROPMASK = null; FXMASK = null;
  const G = ex.G;
  for (const k of ['vx', 'vy', 'f', 'zE', 'hf']) if (!Number.isFinite(G?.[k]) || (k !== 'vx' && G[k] <= 0)) throw new Error(`props bridge: ${vid} camera parameter ${k} = ${G?.[k]}`);
  const st = stage(sc), { THREE, scene, camera } = st;
  T3.pinhole(camera, { vx: G.vx, vy: G.vy, f: G.f, eye: 0, near: 0.3, far: (G.zE + 2) * S });
  // the normals are taken as world normals and the depth along +Z: the camera must look straight down the hall
  const q = camera.quaternion;
  if (Math.abs(q.x) + Math.abs(q.y) + Math.abs(q.z) > 1e-6 || camera.position.length() > 1e-6) throw new Error('props bridge: the camera is not the room\'s pinhole');
  P3.furnish(vid, scene, camera, t, { K: T3, PAL: st.PAL, R: st.R });
  scene.updateMatrixWorld(true);

  const meshes = [];
  scene.traverseVisible((m) => { if (m.isMesh) meshes.push(m); });
  if (!meshes.length) return;
  const rampOf = meshes.map((m) => {
    const mt = m.material, band = mt.userData.band, name = st.PAL.bands[band]?.name;
    if (name === undefined || RID[name] === undefined) throw new Error(`props bridge: ${vid} a critter mesh with no ramp (band ${band})`);
    const tone = m.userData.tone ?? (m.userData.fx ? DEF_TONE : undefined);
    if (tone === undefined) throw new Error(`props bridge: ${vid} a critter mesh with no userData.tone (ramp ${name})`);
    return { id: RID[name], tone, crit: !!mt.userData.critter, prop: !!mt.userData.prop, fx: !!m.userData.fx, spec: m.userData.spec ?? 0 };
  });

  const r = T3.renderer(), was = r.getRenderTarget(), alpha = r.getClearAlpha(); r.getClearColor(st.clear);
  const own = meshes.map((m) => m.material);
  r.setClearColor(0x000000, 0);
  meshes.forEach((m, k) => { const o = overrides(st, m); o.i.uniforms.id.value = k + 1; m.material = o.n; });
  r.setRenderTarget(st.rtN); r.clear(); r.render(scene, camera);
  meshes.forEach((m) => { m.material = st.mats.get(m).i; });
  r.setRenderTarget(st.rtI); r.clear(); r.render(scene, camera);
  r.readRenderTargetPixels(st.rtN, 0, 0, W, H, st.bufN);
  r.readRenderTargetPixels(st.rtI, 0, 0, W, H, st.bufI);
  meshes.forEach((m, k) => { m.material = own[k]; });
  r.setRenderTarget(was); r.setClearColor(st.clear, alpha);

  contact(st, F, ex);
  const prop = new Uint8Array(W * H), fx = new Uint8Array(W * H);
  let n = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, j = ((H - 1 - y) * W + x) * 4;       // render targets run bottom-up
    const id = Math.round(st.bufI[j]); if (!id) continue;
    const m = rampOf[id - 1]; if (!m) throw new Error(`props bridge: pixel ${x},${y} has mesh id ${id} of ${meshes.length}`);
    const Z = st.bufN[j + 3] / S; if (!(Z > 0)) throw new Error(`props bridge: pixel ${x},${y} has depth ${Z}`);
    if (Z >= ex.Zb[i]) continue;                              // the room (or the ladder, the trolley) is in front
    F.ramp[i] = m.id; F.tone[i] = m.tone; F.spec[i] = m.spec; F.glow[i] = 0; F.depth[i] = clamp01(Z / G.zE);
    // three: y up, +z toward the eye; engine: y down, +z toward the viewer
    setNormal(F, i, st.bufN[j], -st.bufN[j + 1], st.bufN[j + 2]);
    ex.Zb[i] = Z; ex.kind[i] = B.KIND; if (ex.trole) ex.trole[i] = 0;
    if (m.crit || m.prop) prop[i] = m.crit ? 2 : 1;
    if (m.fx) fx[i] = m.crit || m.prop ? 1 : 2;
    n++;
  }
  if (n) { PROPMASK = prop; FXMASK = fx; }
};
B.KIND = 96; // the engine's kind for a critter pixel: lit by the room's two windows, none of its surface rules
}
