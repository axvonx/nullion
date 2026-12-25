// Stills of the 3D rooms' props, and of the 2D game's own critters that walk the rooms, for the Field Manual's plates:
// <stills>/<key>.png, 150 x 120 with a clear background, which scripts/world3d/plates.py packs, and <stills>/<key>.json: the
// room it was drawn in, which one of its kind (k), the moment (t, seconds) and the camera, which plates.py and scripts/world3d/models.mjs read.
//   zsh .lavish/fidelity/tools/props/slot.sh node scripts/world3d/prop-stills.mjs [--workshop <dir>] [--stills <dir>] [room,room]
// --workshop: .lavish/fidelity, which only the main checkout has; --stills: .lavish/manual-cast/props beside it by default.
// A prop that stands in two rooms is drawn in both, and the later room's picture stays.
//
// The new critters have such pictures already (their sketches). This draws the rest the same way: each is built from its
// room's own definition and colours (as the rooms' inspector does), stands alone, and gets the sketches' camera, lights
// and one-pixel dark outline (.lavish/fidelity/ideas/lib/kit.js). Nothing in a room is changed.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

const ROOT = path.resolve(import.meta.dirname, '../..');
const { values: opt, positionals } = parseArgs({ allowPositionals: true, options: { workshop: { type: 'string' }, stills: { type: 'string' } } });
const W = path.resolve(opt.workshop ?? path.join(ROOT, '.lavish/fidelity')), OUT = path.resolve(opt.stills ?? path.join(W, '../manual-cast/props'));
const cast = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/render/world3d/cast.json'), 'utf8'));
const only = positionals[0]?.split(',') ?? Object.keys(cast);
/**
 * Where the usual view is not the clear one. key -> t: the moment of its motion (s); yaw, pitch: the camera (radians);
 * k: which one of a kind that comes in several; keep: for a thing on a long cable, the share of its height to keep, from
 * the bottom (the cable is cut short, so that the thing itself fills the plate); light: how much
 * stronger the lamps are, for ring -1's near-black pieces.
 */
const VIEW = {
  'crit-ghost': { k: 1, yaw: -0.3 },
  'fw-acpirelay': { keep: 0.45 },
  'fw-dualbios': { keep: 0.42 },
  'master-key': { keep: 0.5 },
  'r1-beetle': { light: 2 },
  'r1-dolls': { light: 5 },
  'r1-ept': { light: 5 },
  'r1-hypercall': { light: 5 },
  'r1-iommu': { light: 5 },
  'r1-mempress': { light: 5 },
  'r1-msrdial': { light: 5 },
  'r1-sr-iov': { light: 5 },
  'r1-vcpu': { light: 5 },
  'r1-wisp': { yaw: 0.05 },
  'rt-ladder': { t: 4.8 },
};

/** Runs in the room's page. */
function draw(room, keys, VIEW) {
  const P3 = window.P3, kit = P3.kits?.[room];
  if (!kit) throw new Error(`${room} has not been drawn yet`);
  const { K, PAL, R } = kit, T = K.THREE, w = 150, h = 120, PAD = 6, mats = new Map();
  // a prop glows a little in its own colour, as much as in its room (the props kit's M)
  const vid = Object.keys(P3.cams).find((v) => v.split('/')[0] === room), glow = P3.fill[vid] ?? P3.FILL;
  const M = (name, o = {}) => {
    const key = name + JSON.stringify(o);
    if (!mats.has(key)) {
      const r = R[name];
      if (!r) throw new Error(`${room} has no ramp ${name}`);
      const colour = o.colour ?? r[Math.round(0.68 * (r.length - 1))], fill = o.fill ?? glow;
      const emissive = o.emissive ?? (fill > 0 ? `#${new T.Color(colour).multiplyScalar(fill).getHexString()}` : undefined);
      mats.set(key, K.mat(PAL.band(name), colour, { ...o, emissive }));
    }
    return mats.get(key);
  };
  const gl = new T.WebGLRenderer({ alpha: true, antialias: false, preserveDrawingBuffer: true });
  gl.setSize(w, h, false);
  gl.setClearColor(0, 0);
  const out = {};
  for (const id of keys) {
    const d = P3.defs[id], v = { t: 0.8, light: 1, yaw: d.mount === 'wall' ? 0.3 : 0.55, pitch: d.mount === 'wall' ? 0.14 : 0.32, ...VIEW[id] };
    const got = d.build({ K, THREE: T, M, V: K.V, k: v.k ?? 0 }), obj = got?.isObject3D ? got : got.obj, G = new T.Group();
    G.add(obj);
    if (!got.isObject3D) got.tick?.(v.t);
    G.updateMatrixWorld(true);
    const dir = new T.Vector3(Math.sin(v.yaw) * Math.cos(v.pitch), Math.sin(v.pitch), Math.cos(v.yaw) * Math.cos(v.pitch));
    const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 400), p = new T.Vector3();
    cam.position.copy(dir).multiplyScalar(100);
    cam.lookAt(0, 0, 0);
    cam.updateMatrixWorld(true);
    const tall = new T.Box3().setFromObject(G), top = v.keep ? tall.min.y + v.keep * (tall.max.y - tall.min.y) : Infinity;
    gl.clippingPlanes = v.keep ? [new T.Plane(new T.Vector3(0, -1, 0), top)] : [];
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    obj.traverseVisible((m) => {
      const a = m.isMesh && m.material.visible !== false && m.geometry.attributes.position;
      if (!a) return;
      const at = new T.Matrix4();
      for (let n = 0; n < (m.isInstancedMesh ? m.count : 1); n++) {
        if (m.isInstancedMesh) m.getMatrixAt(n, at); else at.identity();
        for (let i = 0; i < a.count; i++) {
          p.fromBufferAttribute(a, i).applyMatrix4(at).applyMatrix4(m.matrixWorld);
          p.y = Math.min(p.y, top);
          p.applyMatrix4(cam.matrixWorldInverse);
          x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
        }
      }
    });
    if (!Number.isFinite(x0)) throw new Error(`${id} has nothing to see`);
    const unit = Math.max((x1 - x0) / (w - 2 * PAD), (y1 - y0) / (h - 2 * PAD)); // metres to a pixel
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    Object.assign(cam, { left: cx - (unit * w) / 2, right: cx + (unit * w) / 2, top: cy + (unit * h) / 2, bottom: cy - (unit * h) / 2 });
    cam.updateProjectionMatrix();
    const scene = new T.Scene(), key = new T.DirectionalLight('#fff2dc', 2.6 * v.light), rim = new T.DirectionalLight('#7fa8ff', 0.7 * v.light);
    key.position.set(2, 4, 3.5);
    rim.position.set(-3, 2, -2);
    scene.add(G, new T.AmbientLight('#8d95c0', 0.9 * v.light), key, rim);
    gl.render(scene, cam);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.drawImage(gl.domElement, 0, 0);
    const im = g.getImageData(0, 0, w, h), src = im.data.slice(), solid = (x, y) => x >= 0 && y >= 0 && x < w && y < h && src[(y * w + x) * 4 + 3] > 127;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (solid(x, y)) im.data[i + 3] = 255;
        else im.data.set(solid(x + 1, y) || solid(x - 1, y) || solid(x, y + 1) || solid(x, y - 1) ? [7, 8, 14, 255] : [0, 0, 0, 0], i);
      }
    g.putImageData(im, 0, 0);
    const view = { yaw: v.yaw, pitch: v.pitch, half: (unit * h) / 2, cx, cy, light: v.light, ...(v.keep && { keep: v.keep }) };
    out[id] = { url: c.toDataURL('image/png'), said: { room, k: v.k ?? 0, t: v.t, view } };
  }
  gl.dispose();
  return out;
}

const { open } = await import(path.join(W, 'dive/cdp.mjs'));
fs.mkdirSync(OUT, { recursive: true });
for (const room of only) {
  const page = await open(path.join(W, `layer-${room}.html`));
  try {
    const roster = new Set(JSON.parse(await page.ev(`JSON.stringify(window.SP_ROSTER[${JSON.stringify(room)}].map((c) => c.k))`)));
    const keys = [...cast[room].props, ...cast[room].critters.filter((k) => !roster.has(k))];
    for (let n = 0; !(await page.ev(`!!window.P3.kits?.[${JSON.stringify(room)}]`)); n++) {
      if (n > 100) throw new Error(`stills: ${room} was never drawn`);
      await new Promise((r) => setTimeout(r, 200));
    }
    const got = await page.ev(`(${draw})(${JSON.stringify(room)}, ${JSON.stringify(keys)}, ${JSON.stringify(VIEW)})`);
    if (page.errs.length) throw new Error(`stills: ${room}: ${page.errs[0]}`);
    for (const [k, { url, said }] of Object.entries(got)) {
      fs.writeFileSync(path.join(OUT, `${k}.png`), Buffer.from(url.split(',')[1], 'base64'));
      fs.writeFileSync(path.join(OUT, `${k}.json`), JSON.stringify(said) + '\n');
    }
    console.log(`${room}: ${keys.length}`);
  } finally {
    await page.close();
  }
}
