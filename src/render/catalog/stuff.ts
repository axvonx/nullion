import { RARITY_INK } from '#src/palette';
import {
  BoxGeometry, Color, DirectionalLight, DoubleSide, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, NeutralToneMapping, PCFShadowMap, PMREMGenerator, Scene, type Texture,
  Vector2, WebGLRenderer,
} from 'three';
import type { Rarity } from '#src/game/catalog';
import { Missing } from '#src/render/models/missing';
import { texture } from './kit';
import { SLABS } from './paper';
import { Wear, type Worn } from './wear';

/** The room the catalog stands in, and what it is made of: oak, rosewood, brass, enamel, card. */

const GRAIN = ['oak-d', 'oak-n', 'oak-r', 'dark-d', 'dark-n', 'dark-r'] as const;
export type Grain = Readonly<Record<(typeof GRAIN)[number], HTMLImageElement>>;

/** Fetches a picture of the catalog's; rejects with Missing when it does not arrive. */
export async function picture(name: string): Promise<HTMLImageElement> {
  const img = new Image();
  img.src = `${import.meta.env.BASE_URL}${name}`;
  try {
    await img.decode();
  } catch {
    throw new Missing('file', `catalog: ${name} did not load`);
  }
  return img;
}

/** All it takes to draw a first drawer: the wood, and the three faces its words are drawn in. */
export async function stuffFiles(): Promise<Grain> {
  const faces = ['400 20px "TeX Gyre Termes"', '700 20px "TeX Gyre Termes"', '700 20px "Courier Prime"', '400 20px "VT323"'].map((f) => document.fonts.load(f).catch((e: unknown) => console.warn(`catalog: a typeface did not load, and another stands in for ${f}: ${String(e)}`)));
  const [grain] = await Promise.all([Promise.all(GRAIN.map((n) => picture(`catalog/${n}.webp`))), ...faces]);
  return Object.fromEntries(GRAIN.map((n, i) => [n, grain[i]!])) as unknown as Grain;
}

export function renderer(canvas: HTMLCanvasElement): WebGLRenderer {
  // asked for here, because three.js would shout about a missing WebGL, which is no fault
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context || context.isContextLost()) throw new Missing('graphics', 'catalog: no WebGL');
  const gl = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  gl.autoClear = false;
  gl.setClearColor('#120b06', 1);
  gl.shadowMap.enabled = true;
  gl.shadowMap.autoUpdate = false;
  gl.shadowMap.type = PCFShadowMap;
  gl.toneMapping = NeutralToneMapping;
  gl.toneMappingExposure = 1.12;
  return gl;
}

/** What the varnish and the brass mirror: a brown room with tall windows on the left and a lamp overhead. */
function surroundings(gl: WebGLRenderer): Texture {
  const s = new Scene();
  const wall = (w: number, h: number, d: number, x: number, y: number, z: number, colour: string, bright: number) => {
    const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(colour).multiplyScalar(bright), side: DoubleSide }));
    m.position.set(x, y, z);
    s.add(m);
  };
  wall(40, 24, 40, 0, 4, 0, '#3a2a1c', 0.35);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) wall(0.2, 4, 3.4, -15, 2 + j * 4.6, 3 + i * 4.2, '#fff1d6', 9);
  wall(9, 0.2, 5, 3, 14, 6, '#ffd9a0', 4);
  wall(30, 0.2, 30, 0, -6, 0, '#6b4526', 0.5);
  wall(22, 9, 0.2, 2, 9, 19, '#ffe2b4', 1.5);
  wall(5, 9, 0.2, -9, 9, 18.8, '#fff1d6', 4.5);
  const maker = new PMREMGenerator(gl), { texture: t } = maker.fromScene(s, 0.02);
  maker.dispose();
  s.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    o.geometry.dispose();
    (o.material as MeshBasicMaterial).dispose();
  });
  return t;
}

/** Lights the scene; the lamp that throws the shadows. */
export function lit(scene: Scene, gl: WebGLRenderer): DirectionalLight {
  scene.environment = surroundings(gl);
  scene.environmentIntensity = 0.95;
  const lamp = new DirectionalLight('#fff7ec', 3.3), fill = new DirectionalLight('#cfdcf2', 0.5);
  lamp.castShadow = true;
  lamp.shadow.radius = 3;
  lamp.shadow.bias = -0.0006;
  lamp.shadow.normalBias = 0.03;
  lamp.position.set(-20, 26, 40);
  fill.position.set(20, 8, 30);
  scene.add(lamp, lamp.target, fill);
  return lamp;
}

export type Stuff = ReturnType<typeof stuff>;
export function stuff(grain: Grain) {
  const wear = new Wear();
  const maps = (n: 'oak' | 'dark') => ({
    map: texture(grain[`${n}-d`], { repeat: true }),
    normalMap: texture(grain[`${n}-n`], { repeat: true, colour: false }),
    roughnessMap: texture(grain[`${n}-r`], { repeat: true, colour: false }),
  });
  const oakGrain = maps('oak'), rose = maps('dark');
  for (const t of Object.values(rose)) t.rotation = Math.PI / 2;
  // worn varnish has little left of its shine
  const wood = (colour: string, varnish: number, worn: Worn, env = 0.55, of = oakGrain) =>
    wear.on(new MeshPhysicalMaterial({ ...of, color: colour, normalScale: new Vector2(0.9, 0.9), clearcoat: varnish * 0.25, clearcoatRoughness: 0.38, envMapIntensity: env }), worn);
  const oak = (colour: string, varnish = 0.35, chip = '#e3b478') => wood(colour, varnish, { chip });
  const metal = (colour: string, metalness: number, roughness: number, env: number, worn: Worn = {}) =>
    wear.on(new MeshStandardMaterial({ color: colour, metalness, roughness, envMapIntensity: env }), { chip: '#6b4a1e', deep: 0.75, dull: 0.2, tile: 7, ...worn });
  const enamel = (colour: string) => wear.on(new MeshStandardMaterial({ color: colour, metalness: 0.05, roughness: 0.42, envMapIntensity: 0.8 }), { chip: '#e6cf9a', deep: 0.8, dull: 0.2, tile: 5, fleck: 0.5 });
  const flat = (o: ConstructorParameters<typeof MeshStandardMaterial>[0]) => new MeshStandardMaterial({ roughness: 0.93, envMapIntensity: 0.5, ...o });
  return {
    wear,
    oakGrain,
    fronts: ['#fff0dc', '#f0dcc2', '#ffeacc', '#e9d2b4', '#f8e2c6'].map((c) => oak(c)),
    shut: ['#a58a6c', '#8f7558', '#b2987a', '#9c7f62', '#a6927a'].map((c) => oak(c, 0.2, '#c79a68')),
    /** A visitor's drawer: the same, of red wood. */
    red: ['#ea7257', '#db664d', '#f07d60'].map((c) => oak(c, 0.35, '#e8a07c')),
    redShut: ['#a34a38', '#94402f', '#ad5340'].map((c) => oak(c, 0.2, '#d08a6a')),
    rose: wood('#a99a86', 0.5, { chip: '#a5714a' }, 0.6, rose),
    frame: wood('#80654e', 0.3, { chip: '#b98a5c', deep: 0.62, tile: 17 }),
    rim: wood('#80654e', 0.3, { fleck: 0 }),
    inside: oak('#e6cba6', 0.15),
    brass: metal('#c9a765', 1, 0.2, 1.15),
    trim: metal('#d3ae66', 0.6, 0.36, 1.1),
    old: metal('#8d6a35', 1, 0.48, 1.2),
    knurl: metal('#b98f45', 0.55, 0.42, 1),
    lacquer: wear.on(new MeshStandardMaterial({ color: '#b9271f', roughness: 0.75, envMapIntensity: 0.4 }), { chip: '#e0c9a0', tile: 5 }),
    black: flat({ color: '#0d0705', roughness: 1, envMapIntensity: 0 }),
    keys: Object.fromEntries((Object.keys(RARITY_INK) as Rarity[]).map((r) => [r, enamel(RARITY_INK[r].color)])) as Record<Rarity, MeshStandardMaterial>,
    slabs: SLABS.map(enamel),
    /** Paper with something on it. */
    card: (source: HTMLCanvasElement, o: { pixels?: boolean; clear?: boolean } = {}) => flat({ map: texture(source, { pixels: o.pixels }), transparent: o.clear ?? false }),
    /** A label that is inked anew now and then. */
    label: (t: Texture) => flat({ map: t, roughness: 0.6 }),
  };
}
