// How the Field Manual's pictures of critters and props look, for the scripts that make them. The numbers are in
// src/render/models/look.json and the lamps and the outline in src/render/models/studio.ts, which the game draws with too; they are those of
// the new critters' sketches (.lavish/fidelity/ideas/lib/kit.js).
// prop-stills.mjs (the stills) draws in a room's page with that page's three.js: lookInPage is the text that brings the lamps, the outline and
// the colours a room gives its props there, so each of those functions stands alone. models.mjs and reach.mjs draw with the game's own
// ModelLook: gameLook().
import fs from 'node:fs';
import path from 'node:path';
import { rolldown } from 'rolldown'; // not in package.json: it comes with vite, and the owner wants no new dependency
import { lampsOf, outline } from '../../src/render/models/studio.ts';

const ROOT = path.resolve(import.meta.dirname, '../..');
/** outline: its colour; solid: a pixel with more alpha than this is part of the thing; camera: how far off it stands, and the depths it sees; lamps: each one's colour, strength and place. */
export const LOOK = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/render/models/look.json'), 'utf8'));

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

/** What was drawn, w x h, as a new canvas with its outline. */
function outlined(outline, look, drawn, w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(drawn, 0, 0);
  const im = g.getImageData(0, 0, w, h);
  outline(im, look);
  g.putImageData(im, 0, 0);
  return c;
}

/**
 * The game's own way to draw a model, as a module's text for a page: { THREE, ModelLook, sizeAt } of src/render/models/look.ts, with the
 * three.js it is drawn by, which the packs are to be given.
 */
export async function gameLook() {
  const text = `export * as THREE from 'three'; export { ModelLook, sizeAt } from ${JSON.stringify(path.join(ROOT, 'src/render/models/look.ts'))};`;
  const b = await rolldown({ input: 'page', cwd: ROOT, logLevel: 'warn', plugins: [{ name: 'page', resolveId: (id) => (id === 'page' ? '\0page' : undefined), load: (id) => (id === '\0page' ? text : undefined) }] });
  const code = (await b.generate({ format: 'esm', codeSplitting: false })).output[0].code;
  await b.close();
  return code;
}

/** What prop-stills.mjs draws with, as an expression to put in a page's script. */
export const lookInPage = `((look) => ({ rampMaterials: ${rampMaterials}, lampsOf: (THREE, light) => (${lampsOf})(THREE, look, light), outlined: (drawn, w, h) => (${outlined})(${outline}, look, drawn, w, h) }))(${JSON.stringify(LOOK)})`;
