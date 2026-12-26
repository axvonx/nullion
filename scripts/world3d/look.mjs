// How the Field Manual's pictures of critters and props look, for prop-stills.mjs (the stills) and models.mjs (the models): the
// lamps, the one-pixel outline, and the colours a room gives its props. The numbers are in src/render/models/look.json, where the
// game can read them too; they are those of the new critters' sketches (.lavish/fidelity/ideas/lib/kit.js).
// The functions run in a page, so each stands alone; lookInPage is the text that brings them there.
import fs from 'node:fs';
import path from 'node:path';

/** outline: its colour; solid: a pixel with more alpha than this is part of the thing; camera: how far off it stands, and the depths it sees; lamps: each one's colour, strength and place. */
export const LOOK = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, '../../src/render/models/look.json'), 'utf8'));

/** A room's M(name, options): one material for each colour name and options. A prop glows a little in its own colour, as much as in its room (the props kit's M). */
export function rampMaterials({ THREE, K, room, ramps, glow, band }) {
  const mats = new Map();
  return (name, o = {}) => {
    const key = name + JSON.stringify(o);
    if (!mats.has(key)) {
      const r = ramps[name];
      if (!r) throw new Error(`${room} has no ramp ${name}`);
      const colour = o.colour ?? r[Math.round(0.68 * (r.length - 1))], fill = o.fill ?? glow;
      const emissive = o.emissive ?? (fill > 0 ? `#${new THREE.Color(colour).multiplyScalar(fill).getHexString()}` : undefined);
      mats.set(key, K.mat(band(name), colour, { ...o, emissive }));
    }
    return mats.get(key);
  };
}

/** The lamps, `light` times as strong as usual. Turn the group and they turn with it. */
function lampsOf(THREE, look, light) {
  const { key, rim, around } = look.lamps, G = new THREE.Group();
  for (const l of [key, rim]) {
    const lamp = new THREE.DirectionalLight(l.colour, l.strength * light);
    lamp.position.set(...l.at);
    G.add(lamp);
  }
  G.add(new THREE.AmbientLight(around.colour, around.strength * light));
  return G;
}

/** What was drawn, w x h, as a new canvas: every pixel solid or clear, and a dark line round the solid ones. */
function outlined(drawn, w, h, look) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(drawn, 0, 0);
  const im = g.getImageData(0, 0, w, h), src = im.data.slice(), solid = (x, y) => x >= 0 && y >= 0 && x < w && y < h && src[(y * w + x) * 4 + 3] > look.solid;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (solid(x, y)) im.data[i + 3] = 255;
      else im.data.set(solid(x + 1, y) || solid(x - 1, y) || solid(x, y + 1) || solid(x, y - 1) ? [...look.outline, 255] : [0, 0, 0, 0], i);
    }
  g.putImageData(im, 0, 0);
  return c;
}

/** All of it as an expression to put in a page's script. */
export const lookInPage = `((look) => ({ camera: look.camera, rampMaterials: ${rampMaterials}, lampsOf: (THREE, light) => (${lampsOf})(THREE, look, light), outlined: (drawn, w, h) => (${outlined})(drawn, w, h, look) }))(${JSON.stringify(LOOK)})`;
