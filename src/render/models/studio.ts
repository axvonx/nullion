import type * as Three from 'three';
import type lookJson from './look.json';

/**
 * The lamps and the outline of every picture of a critter or prop, live or still: look.ts draws with them, and scripts/world3d/look.mjs puts
 * their text into the rooms' pages, where prop-stills.mjs takes the stills. So each stands alone: it is handed all it uses, and imports nothing.
 */
type Look = typeof lookJson;

/** The lamps, `light` times as strong as usual. Turn the group and they turn with it. */
export function lampsOf(THREE: Pick<typeof Three, 'Group' | 'DirectionalLight' | 'AmbientLight'>, look: Look, light: number): Three.Group {
  const { key, rim, around } = look.lamps, lamps = new THREE.Group();
  for (const l of [key, rim]) {
    const lamp = new THREE.DirectionalLight(l.colour, l.strength * light);
    lamp.position.fromArray(l.at);
    lamps.add(lamp);
  }
  lamps.add(new THREE.AmbientLight(around.colour, around.strength * light));
  return lamps;
}

/** Makes every pixel of a picture solid or clear, with a dark line round the solid ones. */
export function outline(picture: ImageData, look: Look): void {
  const { data, width: w, height: h } = picture, solid = new Uint8Array(w * h), [r, g, b] = look.outline;
  for (let i = 0; i < solid.length; i++) solid[i] = data[i * 4 + 3]! > look.solid ? 1 : 0;
  for (let y = 0, i = 0; y < h; y++)
    for (let x = 0; x < w; x++, i++) {
      const n = i * 4;
      if (solid[i]) {
        data[n + 3] = 255;
        continue;
      }
      const edge = (x > 0 && solid[i - 1]) || (x < w - 1 && solid[i + 1]) || (y > 0 && solid[i - w]) || (y < h - 1 && solid[i + w]);
      data[n] = edge ? r! : 0;
      data[n + 1] = edge ? g! : 0;
      data[n + 2] = edge ? b! : 0;
      data[n + 3] = edge ? 255 : 0;
    }
}
