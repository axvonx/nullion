// Packs the 3D rooms' critters and props as models the Field Manual can turn: public/models/<layer>.<hash>.js, one file a
// layer, the code they share in public/models/shared.<hash>.js, and src/render/models/models.json, which says where each is.
//   zsh <workshop>/tools/props/slot.sh node scripts/world3d/models.mjs --workshop <dir> [--stills <dir>] [--sheet <png>] [layer,layer]
//
// --workshop: .lavish/fidelity, which only the main checkout has. Nothing is written there.
// --stills: where prop-stills.mjs wrote (.lavish/manual-cast/props beside the workshop by default). Run it and plates.py first:
//   a model starts from the camera and the moment of its picture.
// --sheet: a picture of all that was drawn, one file a layer (<png>-<layer>.png): the still, the model just so, and its four sides.
// With some layers named, the others keep what they have. If they have nothing to keep, or the shared file has changed, it stops: pack all.
// Then run reach.mjs for the same layers: it measures how much room their models take to turn (`room`, `fit`), which this leaves out.
//
// Each key of cast.json goes in one pack, that of the layer its still was drawn in:
//   a new critter is its drawing (props3t/critters/manifest.json), in its home layer; its still was made from the drawing alone;
//   a prop, or one of the 2D game's own critters, is built by its room's own scripts (props3t/), in the room prop-stills.mjs
//   says it was drawn in, with the room's colours. A prop that is a sleeping critter goes through the workshop's P3C.asProp.
// A room's scripts expect globals and a room to stand in; the shared file hands them stand-ins, and nothing is put on window.
//
// A model's `view` is its still's camera: yaw and pitch, looking at the origin; half: half the picture's height, in the model's units;
// cx, cy: the picture's middle, right and up from the origin as that camera sees it; light: how much stronger the lamps are; keep:
// the share of its height that shows, from the bottom (its cable is cut there). `secs`: how long its motion's loop is, 0 where
// it has none to speak of (props, the 2D game's own); every tick takes any number of seconds.
// To draw one, turn the camera and the lamps round it, not the thing itself: some drawings work out ropes and light where they stand.
// drawAll does, and its middle() says about which point; the game's own is src/render/models/look.ts, on a wider picture. From another
// side some are wider than `half` allows for, and here they are cut.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { gzipSync } from 'node:zlib';
import { rolldown } from 'rolldown'; // not in package.json: it comes with vite, and the owner wants no new dependency
import { parseAst } from 'rolldown/parseAst';
import { minify } from 'vite';
import { lookInPage, rampMaterials } from './look.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const OUT = path.join(ROOT, 'public/models'), MANIFEST = path.join(ROOT, 'src/render/models/models.json');
const fail = (m) => { throw new Error(`models: ${m}`); };
const { values: opt, positionals } = parseArgs({ allowPositionals: true, options: { workshop: { type: 'string' }, stills: { type: 'string' }, sheet: { type: 'string' } } });
if (!opt.workshop) fail('say where the workshop is: --workshop <main checkout>/.lavish/fidelity');
const W = path.resolve(opt.workshop), STILLS = path.resolve(opt.stills ?? path.join(W, '../manual-cast/props'));
const json = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const read = (f) => fs.readFileSync(path.join(W, f), 'utf8');

/** Keys that stay a picture, and why. */
const STILLS_ONLY = {};

/** Drawings whose card was cut a little differently when their picture was taken: half the card's height and its middle, as they were then. */
const CARD = { 'cafe-babe-bytecode': { half: 1.27, cy: 1.065 } };

/**
 * How much of a model has to look like its still: the share of the pixels solid in either that are within 24 levels a channel.
 * Measured on all 628 (2026-12-25): 575 are the same to the pixel; what is over 98.9% differs in slivers where two faces lie in one
 * place; what is under 97.7% is another drawing, or another pose.
 */
const ALIKE = 0.985;
/** Those others, by key: how much they are alike at least, so that one that breaks still fails, and why they differ. */
const V2 = [0, 'the still is the second version, the workshop\'s list, and so the room, has the third (REVIEW.md)'];
const UNLIKE = {
  'frog-drivers': V2,
  'mushroom-litho': V2,
  'tortoise-smram': V2,
  'one-key-runtime': [0.87, 'redrawn after its picture: the blue one stands a few pixels higher at that moment'],
  'tortoise-cmos': [0.97, 'redrawn after its picture: the bolt is a little larger'],
};

/** What a few rooms' scripts ask of their scene as they load: enough for their own checks of seats and routes, which nobody uses here. */
const LAYOUT = {
  'ring-1': () => `{ 'ring-1/z3t': { pick: 0, thumbs: [{ ex: 2, ez: 12, yaw: 12 }] } }`,
  libraries: () => `{ 'libraries/y-3t': { thumbs: [0] }, 'libraries/a2': { lib: { geom: () => ({ A: 9, pd: 0, zE: 9, vx: 150, vy: 85, f: 100, hf: 0.5 }), beamOf: () => null, sunAt: () => false } } }`,
  landauer: (vid) => `{ '${vid}': { room: { G: { cx: 150, cy: 85, f: 200 }, seats: [0], w: 1, h: 1, prop: 1, at: () => [0, 0, 0], demon: () => ({ sx: 74, sy: 84, ax: 4, ay: 22, px: 10, up: 0, land: [72, 162] }) } } }`,
};

/** Critters that several rooms build from one script (props3t/species/), and what a room that does so says. */
const SPECIES = { 'beetle.js': 'P3.species.beetle', 'microop.js': 'P3Species.microop', 'sentinel.js': 'P3.species.sentinel', 'syscall-clerk.js': 'P3Syscall', 'threadbot.js': 'P3.species.threadbot' };

const cast = json(path.join(ROOT, 'src/render/world3d/cast.json')), LAYERS = Object.keys(cast);
const plates = json(path.join(ROOT, 'src/ui/binder/cast-plates.json'));
const critters = json(path.join(W, 'props3t/critters/manifest.json'));
const only = positionals[0]?.split(',') ?? LAYERS;
for (const l of only) if (!cast[l]) fail(`no layer ${l}`);

// ---- who goes where
/** A drawing: under the layer's own list, else wherever it has a source. */
const drawingOf = (key, layer) => [...(critters[layer] ?? []), ...Object.values(critters).flat()].find((c) => c.k === key && c.src);
const home = {}; // key -> { layer, k, still } for a prop, { layer, drawing } for a new critter
for (const [layer, { critters: cs, props }] of Object.entries(cast))
  for (const key of [...cs, ...props]) {
    if (home[key] || key in STILLS_ONLY) continue;
    const drawing = drawingOf(key, layer);
    if (drawing) {
      if (!cast[drawing.l]?.critters.includes(key)) fail(`${key}: its home, ${drawing.l}, has no such critter`);
      home[key] = { layer: drawing.l, drawing: drawingOf(key, drawing.l) };
    } else {
      const f = path.join(STILLS, `${key}.json`);
      if (!fs.existsSync(f)) fail(`${key}: no ${f} (run prop-stills.mjs)`);
      const still = json(f);
      if (!cast[still.room]) fail(`${key}: drawn in ${still.room}, which is no room`);
      home[key] = { layer: still.room, still };
    }
    if (plates[key]?.length !== 5) fail(`${key}: cast-plates.json does not say where its still was cut (run plates.py)`);
  }

for (const k of [...Object.keys(UNLIKE), ...Object.keys(CARD)]) if (!home[k]) fail(`${k}: named in UNLIKE or CARD, and no longer in the cast`);

// ---- packing
const small = async (name, text) => {
  const r = await minify(name, text, { module: true, compress: true, mangle: true });
  if (r.errors?.length) fail(`${name}: ${r.errors.map((e) => e.message ?? e).join('; ')}`);
  return r.code;
};
/** One script of `input`, a function's worth of code that hands its exports to `var OUT`. `globals`: what a module left outside is called there. */
async function bundle(input, plugin, globals) {
  const b = await rolldown({ input, logLevel: 'warn', onLog: (level, log) => { if (level === 'warn') fail(`${input}: ${log.message}`); }, external: Object.keys(globals), plugins: [plugin] });
  const r = await b.generate({ format: 'iife', name: 'OUT', exports: 'named', globals });
  await b.close();
  return r.output[0].code;
}
const THREE_FILE = /three\.module(\.min)?\.js$/, KIT = path.join(W, 'props3t/critters/kit-scene.js'), LIB = /(?:^|\/)(kit|fx|signs)\.js$/;

/** Runs in the shared file, beside look.mjs's rampMaterials: the few things a pack asks for. `K`: the rooms' kit; `kit`: the drawings'; `helper`: the workshop's P3C, for asProp. */
function stage(THREE, K, kit, helper) {
  const once = (f) => { let v; return () => (v ??= f()); };
  /** A new critter from its drawing. Two drawings may share a material, so each starts with none. */
  const critter = (drawing) => () => {
    kit.fresh();
    const o = drawing(), m = o.make(), share = (s) => (((s / o.secs) % 1) + 1) % 1;
    const tick = (s) => { // some work out a rope's ends in the world, taking for granted that they stand at its middle
      const p = m.G.parent;
      m.G.parent = null;
      try { m.G.updateMatrixWorld(true); m.tick(share(s)); } finally { m.G.parent = p; }
    };
    return { object: m.G, tick, ...(m.post && { post: (c, s) => m.post(c, share(s)) }) };
  };
  /** A room's own scripts, run on the first model asked for. -> (key, which of its kind) => a model's maker */
  const room = ({ layer, vid, ramps, glow, scenes = {}, drawings }, scripts) => {
    const defs = once(() => {
      const P3 = {
        defs: {}, seats: {}, after: [], fill: {},
        def(id, d) { if (P3.defs[id]) throw new Error(`models: ${id} is defined twice`); P3.defs[id] = { id, ...d }; },
        seat(v, list) { P3.seats[v] = list; },
        of: (l) => Object.values(P3.defs).filter((d) => d.layer === l),
      };
      const w = { P3, SP_PLAY: true, SP_KIT: kit, SP_ORDER: { [layer]: [vid] }, SP_ROSTER: { [layer]: [] }, SP_SKETCH: {} };
      // copies: a room changes some drawings for itself, and the critter must stay as it was drawn
      for (const [k, d] of Object.entries(drawings)) { const own = once(() => ({ ...d() })); Object.defineProperty(w.SP_SKETCH, k, { get: own }); }
      helper(w, K, P3);
      for (const s of scripts) s(w, w, K, P3, w.P3C, scenes, w.P3Syscall, w.P3Species, 300, 170);
      return P3.defs;
    });
    return (id, k) => () => {
      kit.fresh();
      const M = rampMaterials({ THREE, K, room: layer, ramps, glow, band: () => 0 }); // the band is only for the rooms' own shading
      const d = defs()[id];
      if (!d) throw new Error(`models: ${layer} does not define ${id}`);
      const got = d.build({ K, THREE, M, V: K.V, k });
      return got.isObject3D ? { object: got } : { object: got.obj, ...(got.tick && { tick: got.tick }) };
    };
  };
  return { once, critter, room };
}

/** The statements of a script that is one block, or of a module: [{ from, to, node }]. */
const statements = (code) => parseAst(code).body.flatMap((n) => (n.type === 'BlockStatement' ? n.body : [n]));
/** P3C as asProp needs it: what makes a room's crowd goes, and P3C.layer only notes the room's light. */
function asPropOnly(code) {
  const LIGHT = 'P3C.state[layer] = { out: [], props: null }; GLOW.value = d.glow ?? 0; GAIN.value = d.gain ?? 1;', gone = new Set(['P3C.measured', 'P3C.hasForms', 'P3.choose', 'P3C.layer']);
  let out = code;
  for (const n of statements(code).reverse()) {
    const to = n.type === 'ExpressionStatement' && n.expression.type === 'AssignmentExpression' && code.slice(n.expression.left.start, n.expression.left.end);
    if (!gone.delete(to)) continue;
    if (to === 'P3C.layer' && !code.slice(n.start, n.end).includes(LIGHT)) fail('P3C.layer sets the light in another way now');
    out = out.slice(0, n.start) + (to === 'P3C.layer' ? `P3C.layer = (layer, d) => { P3C.L[layer] = { ...d, live: {} }; ${LIGHT} };` : '') + out.slice(n.end);
  }
  if (gone.size) fail(`props3t-critters.js has no ${[...gone].join(', ')}`);
  return out;
}

async function packShared() {
  const entry = `import * as THREE from 'three'; import * as K from ${JSON.stringify(path.join(W, 'three/kit.js'))};
    import * as kit from ${JSON.stringify(KIT)}; import * as fx from ${JSON.stringify(path.join(W, 'ideas/lib/fx.js'))}; import * as signs from ${JSON.stringify(path.join(W, 'ideas/lib/signs.js'))};
    const T3 = { THREE, ${kitNames().map((n) => `${n}: K.${n}`).join(', ')} };
    const helper = (window, T3, P3) => {\n${asPropOnly(read('props3t-critters.js'))}\n};
    ${rampMaterials}
    export default { kit, fx, signs, ...(${stage})(THREE, T3, kit, helper) };`;
  const code = await bundle('shared', {
    name: 'shared',
    resolveId: (id, from) => (id === 'shared' ? '\0shared' : THREE_FILE.test(id) ? { id: 'three', external: true } : id === './kit.js' && from.includes('/ideas/lib/') ? KIT : undefined),
    load: (id) => (id === '\0shared' ? entry : id === KIT ? `${fs.readFileSync(KIT, 'utf8')}\nexport const fresh = () => mc.clear();\n` : undefined),
  }, { three: 'THREE' });
  return small('shared.js', `export default (THREE) => {\n${code}\nreturn OUT.default;\n};`);
}
/** What the rooms' scripts use of their kit. */
function kitNames() {
  const has = new Set([...read('three/kit.js').matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1])), used = new Set(['mat', 'V']);
  const dir = path.join(W, 'props3t');
  for (const f of [...fs.readdirSync(dir), ...fs.readdirSync(path.join(dir, 'species')).map((s) => `species/${s}`)]) {
    if (!f.endsWith('.js') || f.endsWith('.phone.js')) continue;
    const text = read(`props3t/${f}`);
    for (const m of text.matchAll(/\b(?:K|T3)\.(\w+)/g)) used.add(m[1]);
    for (const m of text.matchAll(/\{([^{}]*)\}\s*=\s*(?:K|T3)\b/g)) for (const n of m[1].split(',')) used.add(n.split(':')[0].trim());
  }
  return [...used].filter((n) => has.has(n)).sort();
}

/** The drawings of one source file, those in `ids` only: a function that hands them over by id. */
async function packDrawings(src, ids, names) {
  const file = path.join(W, src);
  const code = await bundle(file, {
    name: 'drawings',
    resolveId: (id) => { const lib = LIB.exec(id)?.[1]; return lib === 'kit' ? '\0kit' : lib ? { id: lib, external: true } : undefined; },
    load: (id) => (id === '\0kit' ? `export { ${names.join(', ')} } from 'kit'; export { sketch } from 'reg';` : undefined),
    transform: (text, id) => { // drawings that go elsewhere, or nowhere
      const all = id === '\0kit' ? [] : statements(text);
      if (!all.some((n) => n.type === 'ImportDeclaration' && n.specifiers.some((q) => q.local.name === 'sketch'))) return null; // some parts have a `sketch` of their own
      let out = text;
      for (const n of all.reverse()) {
        const c = n.type === 'ExpressionStatement' && n.expression.type === 'CallExpression' && n.expression;
        if (c && c.callee.name === 'sketch' && typeof c.arguments[0].value === 'string' && !ids.has(c.arguments[0].value)) out = out.slice(0, n.start) + out.slice(n.end);
      }
      return out;
    },
  }, { kit: 'env.kit', fx: 'env.fx', signs: 'env.signs', reg: 'reg' });
  return `env.once(() => { const all = {}, reg = { sketch: (id, make, half = 0.95, cy = 0.5, flat = 0, secs = 4) => { all[id] = { make, half, cy, flat, secs }; } };\n${code}\nreturn all; })`;
}

async function packLayer(layer, room, names) {
  const mine = Object.entries(home).filter(([, h]) => h.layer === layer), own = (f) => read(`props3t/${f}`);
  // the play file last: it turns critters into props, and changes a thing or two; it needs the drawings it speaks of, but for the lists that say how large they stand
  const play = own(`${layer}.play.js`), drawn = new Map(mine.filter(([, h]) => h.drawing).map(([k, h]) => [k, h.drawing]));
  if (play.includes('P3C.asProp(')) {
    const crowd = statements(play).filter((n) => n.type === 'ExpressionStatement' && play.startsWith('P3C.layer(', n.start));
    if (crowd.length !== 1) fail(`${layer}.play.js calls P3C.layer ${crowd.length} times`);
    const rest = play.slice(0, crowd[0].start) + play.slice(crowd[0].end);
    for (const c of critters[layer]) if (!drawn.has(c.k) && (rest.includes(`'${c.k}'`) || rest.includes(`"${c.k}"`))) drawn.set(c.k, c);
  }
  const scripts = [own(`${layer}.js`), own(`${layer}.critters.js`), play], all = scripts.join('\n'), species = fs.readdirSync(path.join(W, 'props3t/species')).filter((f) => f.endsWith('.js')).sort()
    .filter((f) => all.includes(SPECIES[f] ?? fail(`props3t/species/${f} is new: say in SPECIES how a room asks for it`))).map((f) => read(`props3t/species/${f}`));

  const bySrc = Map.groupBy(drawn, ([, c]) => c.src), sets = [], drawings = [];
  for (const [src, list] of bySrc) {
    drawings.push(...list.map(([k, c]) => `${JSON.stringify(k)}: () => set${sets.length}()[${JSON.stringify(c.id)}]`));
    sets.push(`const set${sets.length} = ${await packDrawings(src, new Set(list.map(([, c]) => c.id)), names)};`);
  }
  // the room's scripts see its stand-ins under the names they know; the species first, as they leave some of those names behind
  const run = (texts) => (texts.length ? [`(window, globalThis, T3, P3, P3C, SCENES, P3Syscall, P3Species, W, H) => {\n${texts.join('\n')}\n}`] : []);
  const text = `export default (env) => {\n${sets.join('\n')}\nconst drawings = { ${drawings.join(',\n')} };
    const room = env.room({ layer: '${layer}', vid: ${JSON.stringify(room.vid)}, ramps: ${JSON.stringify(room.ramps)}, glow: ${room.glow}, drawings${LAYOUT[layer] ? `, scenes: ${LAYOUT[layer](room.vid)}` : ''} }, [${[...run(species), ...run(scripts)].join(', ')}]);
    return { ${mine.map(([k, h]) => `${JSON.stringify(k)}: ${h.drawing ? `env.critter(drawings[${JSON.stringify(k)}])` : `room(${JSON.stringify(k)}, ${h.still.k})`}`).join(',\n')} };\n};`;
  return small(`${layer}.js`, text);
}

// ---- the room's own colours, from its page
const { open } = await import(path.join(W, 'dive/cdp.mjs'));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function readRoom(layer) {
  const page = await open(path.join(W, `layer-${layer}.html`));
  try {
    for (let n = 0; !(await page.ev(`!!window.P3.kits?.['${layer}']`)); n++) { if (n > 100) fail(`${layer} was never drawn`); await wait(200); }
    const got = await page.ev(`(() => { const vid = Object.keys(P3.cams).find((v) => v.split('/')[0] === '${layer}'); return JSON.stringify({ vid, ramps: P3.kits['${layer}'].R, glow: P3.fill[vid] ?? P3.FILL }); })()`);
    if (page.errs.length) fail(`${layer}: ${page.errs[0]}`);
    return JSON.parse(got);
  } finally {
    await page.close();
  }
}

// ---- the check: every key drawn from the packs alone
/** Runs in an empty page. look: look.mjs's; want: [{ key, at, view, card, still, plate }]; view null for a drawing, whose card says it. -> what each looks like */
async function drawAll(look, texts, want) {
  const load = async (t) => import(URL.createObjectURL(new Blob([t], { type: 'text/javascript' })));
  const T = await load(texts.three), before = new Set(Object.getOwnPropertyNames(window)), env = (await load(texts.shared)).default(T);
  const pack = (await load(texts.pack)).default({ ...env, critter: (drawing) => Object.assign(env.critter(drawing), { drawing }) }); // says which card a critter has
  const w = 150, h = 120, gl = new T.WebGLRenderer({ alpha: true, antialias: false, preserveDrawingBuffer: true });
  gl.setSize(w, h, false);
  gl.setClearColor(0, 0);
  const from = (yaw, pitch) => new T.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
  /** What it turns about: the middle of its still, as deep in as the middle of what shows. Some drawings park their hidden parts far away: those do not count. */
  function middle(m, view) {
    const box = new T.Box3(), part = new T.Box3(), dir = from(view.yaw, view.pitch), right = new T.Vector3(Math.cos(view.yaw), 0, -Math.sin(view.yaw)), up = dir.clone().cross(right), at = new T.Vector3();
    m.object.traverseVisible((q) => {
      if (!q.isMesh || q.material.visible === false) return;
      if (q.isInstancedMesh) q.computeBoundingBox();
      else q.geometry.computeBoundingBox();
      part.copy(q.isInstancedMesh ? q.boundingBox : q.geometry.boundingBox).applyMatrix4(q.matrixWorld).getCenter(at);
      if (Math.abs(at.dot(right) - view.cx) < (view.half * w) / h && Math.abs(at.dot(up) - view.cy) < view.half) box.union(part);
    });
    if (box.isEmpty()) throw new Error('has nothing in its picture');
    const deep = box.getCenter(new T.Vector3()).dot(dir);
    return up.multiplyScalar(view.cy).addScaledVector(right, view.cx).addScaledVector(dir, deep);
  }
  function shot(m, view, mid, yaw, at) {
    const dir = from(yaw, view.pitch);
    const cam = new T.OrthographicCamera((-view.half * w) / h, (view.half * w) / h, view.half, -view.half, look.camera.near, look.camera.far); // the sketches' own: which of two faces in one place wins depends on it
    cam.position.copy(dir).multiplyScalar(look.camera.away).add(mid);
    cam.lookAt(mid);
    const box = view.keep && new T.Box3().setFromObject(m.object);
    gl.clippingPlanes = view.keep ? [new T.Plane(new T.Vector3(0, -1, 0), box.min.y + view.keep * (box.max.y - box.min.y))] : [];
    const scene = new T.Scene(), lamps = look.lampsOf(T, view.light);
    lamps.rotation.y = yaw - view.yaw; // the lamps stay with the eye
    scene.add(m.object, lamps);
    gl.render(scene, cam);
    const c = look.outlined(gl.domElement, w, h);
    return m.post ? m.post(c, at) : c;
  }
  const px = (c) => c.getContext('2d').getImageData(0, 0, w, h).data, bad = [], rows = [];
  for (const { key, at, still, plate, ...q } of want)
    try {
      const make = pack[key];
      if (!make) throw new Error('is not in its pack');
      const m = make(), card = make.drawing && { ...make.drawing(), ...q.card };
      const view = q.view ?? { yaw: card.flat ? -0.25 : 0.55, pitch: card.flat ? 0.12 : 0.32, half: card.half, cx: 0, cy: card.cy * Math.cos(card.flat ? 0.12 : 0.32), light: 1 };
      for (const t of [0, at + 1.3, at + 60, at]) m.tick?.(t); // wherever it has been, it comes back to the still's moment
      m.object.updateMatrixWorld(true);
      const mid = middle(m, view), front = shot(m, view, mid, view.yaw, at), sides = [0, 1, 2, 3].map((n) => shot(m, view, mid, (n * Math.PI) / 2, at));
      const ink = sides.map((c) => { const d = px(c); let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i] > 127; return n; });
      if (Math.max(...ink) < 60) throw new Error(`shows only ${ink.join(', ')} pixels from its four sides`);
      const pic = document.createElement('canvas'), img = new Image();
      pic.width = w;
      pic.height = h;
      img.src = still;
      await img.decode();
      pic.getContext('2d').drawImage(img, plate[2], plate[3]);
      const a = px(front), b = px(pic);
      let same = 0, solid = 0; // of the pixels solid in either picture: the empty ones would only flatter small things
      for (let i = 3; i < a.length; i += 4) {
        if (a[i] < 128 && b[i] < 128) continue;
        solid++;
        same += a[i] > 127 && b[i] > 127 && [3, 2, 1].every((n) => Math.abs(a[i - n] - b[i - n]) <= 24);
      }
      rows.push({ key, secs: card?.secs ?? 0, view, ink, same: same / solid, shots: [pic, front, ...sides] });
    } catch (e) {
      bad.push(`${key}: ${e.stack}`);
    }
  const left = Object.getOwnPropertyNames(window).filter((n) => !before.has(n));
  if (left.length) bad.push(`left on window: ${left.join(', ')}`);
  const cell = 6 * w + 20, sheet = document.createElement('canvas');
  sheet.width = 2 * cell;
  sheet.height = Math.ceil(rows.length / 2) * (h + 16);
  const g = sheet.getContext('2d');
  g.fillStyle = '#8a93a0';
  g.fillRect(0, 0, sheet.width, sheet.height);
  g.fillStyle = '#000';
  g.font = '12px sans-serif';
  rows.forEach((r, i) => {
    const x = (i % 2) * cell, y = (i >> 1) * (h + 16);
    g.fillText(`${r.key}  ${(r.same * 100).toFixed(1)}%`, x + 4, y + 12);
    r.shots.forEach((c, n) => g.drawImage(c, x + n * w, y + 16));
  });
  return JSON.stringify({ bad, rows: rows.map(({ shots: _, ...r }) => r), sheet: sheet.toDataURL('image/png') });
}
async function check(layer, texts) {
  const want = Object.entries(home).filter(([, h]) => h.layer === layer).map(([key, h]) => ({
    key, at: plates[key][4], plate: plates[key], view: h.still?.view ?? null, card: CARD[key],
    still: `data:image/webp;base64,${fs.readFileSync(path.join(ROOT, `public/cast/${key}.webp`)).toString('base64')}`,
  }));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'models-')), file = path.join(dir, 'page.html');
  fs.writeFileSync(file, '<!doctype html><meta charset="utf-8"><script>window.CALL = ' + JSON.stringify([texts, want]).replaceAll('<', '\\u003c') + '</script>');
  const page = await open(file, true);
  try {
    const got = JSON.parse(await page.ev(`(${drawAll})(${lookInPage}, ...CALL)`));
    if (page.errs.length) got.bad.push(page.errs[0]);
    if (opt.sheet) fs.writeFileSync(`${path.resolve(opt.sheet).replace(/\.png$/, '')}-${layer}.png`, Buffer.from(got.sheet.split(',')[1], 'base64'));
    return got;
  } finally {
    await page.close();
    fs.rmSync(dir, { recursive: true });
  }
}

// ---- all of it
const named = (stem, text) => `${stem}.${createHash('sha256').update(text).digest('hex').slice(0, 10)}.js`;
const names = Object.keys(await import(KIT));
const three = await rolldown({ input: path.join(ROOT, 'node_modules/three/build/three.module.js') }).then(async (b) => { const r = await b.generate({ format: 'esm' }); await b.close(); return r.output[0].code; });
const shared = await packShared(), sharedName = named('shared', shared);
const old = fs.existsSync(MANIFEST) ? json(MANIFEST) : null, keep = old?.shared === sharedName ? old : null;
const lost = LAYERS.filter((l) => !only.includes(l) && !keep?.packs[l]);
if (lost.length) fail(`${old && !keep ? 'the shared file has changed, so every layer has to be packed again: name none' : `${lost.join(', ')} not packed yet: name them too, or none for all`}. Nothing was written`);
const packs = { ...keep?.packs }, models = { ...keep?.models }, bad = [];
for (const k of Object.keys(models)) if (!home[k] || only.includes(models[k].layer)) delete models[k];

const rooms = {};
for (const l of only) rooms[l] = await readRoom(l); // one browser at a time
const texts = {}, queue = [...only];
await Promise.all(Array.from({ length: 3 }, async () => { for (let l; (l = queue.shift()); ) texts[l] = await packLayer(l, rooms[l], names); }));
const kb = (t) => `${(t.length / 1024).toFixed(0)} KB, ${(gzipSync(t).length / 1024).toFixed(0)} KB gzipped`;
const num = (v) => Number(v.toPrecision(7));
for (const l of only) {
  const got = await check(l, { three, shared, pack: texts[l] });
  bad.push(...got.bad.map((b) => `${l}: ${b}`));
  packs[l] = named(l, texts[l]);
  for (const r of got.rows) models[r.key] = { layer: l, secs: r.secs, view: Object.fromEntries(Object.entries(r.view).map(([k, v]) => [k, num(v)])) };
  for (const { key, same } of got.rows) {
    const is = `${l}: ${key} is ${(same * 100).toFixed(1)}% like its still`, [least, why] = UNLIKE[key] ?? [ALIKE];
    if (same < least) bad.push(`${is}, not ${least * 100}%`);
    else if (why && same >= ALIKE) bad.push(`${is}: take it out of UNLIKE`);
  }
  console.log(`${l}: ${got.rows.length} drawn, ${kb(texts[l])}`);
}
if (bad.length) fail(`${bad.length} did not come out:\n${bad.join('\n')}`);

const count = [Object.keys(models).length, Object.keys(STILLS_ONLY).length], keys = new Set(LAYERS.flatMap((l) => [...cast[l].critters, ...cast[l].props])).size;
if (count[0] + count[1] !== keys) fail(`${keys} keys, but ${count[0]} models and ${count[1]} stills: ${Object.keys(home).filter((k) => !models[k]).join(', ')}`);

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, sharedName), shared);
for (const l of only) fs.writeFileSync(path.join(OUT, packs[l]), texts[l]);
const files = new Set([sharedName, ...Object.values(packs)]);
for (const f of fs.readdirSync(OUT)) if (!files.has(f)) fs.rmSync(path.join(OUT, f));
const inOrder = (o, order) => Object.fromEntries(order.filter((k) => k in o).map((k) => [k, o[k]]));
fs.writeFileSync(MANIFEST, JSON.stringify({ shared: sharedName, packs: inOrder(packs, LAYERS), models: inOrder(models, Object.keys(home).sort()), stills: STILLS_ONLY }, null, 1) + '\n');
console.log(`shared: ${kb(shared)}`);
console.log(`${keys} = ${count[0]} models + ${count[1]} stills`);
process.exit(0);
