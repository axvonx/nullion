import type { Box } from '#src/math/box';
import { BufferAttribute, BufferGeometry, Color, type MeshStandardMaterial, RepeatWrapping, Texture } from 'three';
import { attribute, type Dice, type Pen2D, sheet } from './kit';
import { rng } from '#src/math/hash';

/**
 * Wear in the game's own terms: flat angular chips and flecks with hard edges, like the paving and walls of its 3D rooms, not soft grain.
 * Each piece carries a number (`seed`), which says where its marks lie and how many it has, so that no two are worn alike.
 */

/** One angular chip. */
export function chip(g: Pen2D, roll: Dice, x: number, y: number, r: number, n = 4 + Math.floor(roll() * 3)): void {
  const from = roll() * 6.3;
  g.beginPath();
  for (let i = 0; i < n; i++) {
    const a = from + ((i + (roll() - 0.5) * 0.7) / n) * 6.283, d = r * (0.55 + roll() * 0.6);
    g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  g.closePath();
  g.fill();
}

const grey = (v: number) => `rgb(${v},${v},${v})`;

/** One tile of damage. Red: patches lighter and darker. Green: flecks (dark over a half, pale under it). Blue: how deep an edge is chipped. */
function damage(): Texture {
  const N = 1024, roll = rng(41), layers = [sheet(N, N, true), sheet(N, N, true), sheet(N, N, true)] as const, [patches, flecks, edges] = layers;
  const round = (g: Pen2D, draw: () => void) => {
    for (const dx of [-N, 0, N])
      for (const dy of [-N, 0, N]) {
        g.save();
        g.translate(dx, dy);
        draw();
        g.restore();
      }
  };
  const many = (g: Pen2D, n: number, [least, most]: readonly [number, number], colour: () => string) => {
    for (let i = 0; i < n; i++) {
      const x = roll() * N, y = roll() * N, r = least + roll() ** 2 * (most - least), seed = Math.floor(roll() * 1e9), c = colour();
      round(g, () => {
        g.fillStyle = c;
        chip(g, rng(seed), x, y, r);
      });
    }
  };
  patches.fillStyle = grey(128);
  patches.fillRect(0, 0, N, N);
  many(patches, 150, [50, 170], () => `rgba(${roll() > 0.5 ? '205,205,205' : '50,50,50'},.3)`);
  many(patches, 260, [12, 46], () => `rgba(${roll() > 0.5 ? '215,215,215' : '40,40,40'},.28)`);
  flecks.fillStyle = '#000';
  flecks.fillRect(0, 0, N, N);
  for (let i = 0; i < 230; i++) {
    const x = roll() * N, y = roll() * N, w = 5 + roll() * 15, h = 3 + roll() * 5, a = (roll() - 0.5) * 0.5 + (roll() > 0.8 ? 1.5 : 0), c = grey(roll() > 0.45 ? 255 : 100);
    round(flecks, () => {
      flecks.fillStyle = c;
      flecks.translate(x, y);
      flecks.rotate(a);
      flecks.beginPath();
      flecks.moveTo(0, 0);
      flecks.lineTo(w, h * 0.2);
      flecks.lineTo(w * 0.86, h);
      flecks.lineTo(-w * 0.12, h * 0.8);
      flecks.fill();
    });
  }
  for (let i = 0; i < 9; i++) {
    const x = roll() * N, y = roll() * N, l = 60 + roll() * 190, a = roll() * 6.3, c = grey(roll() > 0.4 ? 255 : 100);
    round(flecks, () => {
      flecks.strokeStyle = c;
      flecks.lineWidth = 4;
      flecks.beginPath();
      flecks.moveTo(x, y);
      flecks.lineTo(x + Math.cos(a) * l * 0.6, y + Math.sin(a) * l * 0.6);
      flecks.lineTo(x + Math.cos(a + 0.08) * l, y + Math.sin(a + 0.08) * l);
      flecks.stroke();
    });
  }
  edges.fillStyle = grey(60);
  edges.fillRect(0, 0, N, N);
  many(edges, 620, [9, 34], () => grey(Math.floor(roll() ** 2.2 * 255)));

  const [r, gr, b] = layers.map((g) => g.getImageData(0, 0, N, N).data) as [Uint8ClampedArray, Uint8ClampedArray, Uint8ClampedArray], all = sheet(N, N), picture = all.createImageData(N, N);
  for (let i = 0; i < picture.data.length; i += 4) {
    picture.data[i] = r[i]!;
    picture.data[i + 1] = gr[i + 1]!;
    picture.data[i + 2] = b[i + 2]!;
    picture.data[i + 3] = 255;
  }
  all.putImageData(picture, 0, 0);
  const t = new Texture(all.canvas);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

export interface Worn {
  /** What shows underneath where it is chipped. */
  chip?: string;
  deep?: number;
  dull?: number;
  /** Inches to one tile of damage. */
  tile?: number;
  fleck?: number;
}

/** Makes materials wear: chipped and dirty at their edges, flecked and patchy on their faces, and duller. One for each catalog, for it holds a texture. */
export class Wear {
  readonly texture = damage();

  on<M extends MeshStandardMaterial>(m: M, { chip: under = '#d9a566', deep = 1, dull = 0.3, tile = 12, fleck = 1 }: Worn = {}): M {
    const grunge = { value: this.texture }, bare = { value: new Color(under) };
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uGrunge: grunge, uChip: bare });
      s.vertexShader = s.vertexShader
        .replace('#include <common>', `#include <common>
attribute vec4 dims; attribute float seed; varying vec4 vMine; varying vec3 vLoc; varying vec3 vLn; varying vec4 vDim;
float h1(float n){return fract(sin(n)*43758.5453);}`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
{ vec3 size=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz)); vLoc=position*size; vLn=normal; vDim=vec4(dims.xyz*size,dims.w);
  float k=dims.w+seed; vMine=vec4(h1(k*1.31+.2)*7.,h1(k*2.17+.7)*7.,lerp(.45, 1.45, h1(k*3.7+.4)),h1(k*5.3+.9)); if(seed==0.) vMine=vec4(dims.w*.371,dims.w*.713,1.,0.); }
if(dims.x>0.){ float k=dot(sign(position),vec3(1.,2.,4.))+(dims.w+seed)*17.; float a=min(.045,.02*min(dims.x,dims.y)); transformed.xy+=(vec2(h1(k),h1(k+3.3))-.5)*2.*a; }`)
        .replace('#include <uv_vertex>', `#include <uv_vertex>
if(seed!=0.){ vec2 su=vec2(h1(seed*7.1+.3),h1(seed*9.7+.6))*3.;
#ifdef USE_MAP
vMapUv+=su;
#endif
#ifdef USE_NORMALMAP
vNormalMapUv+=su;
#endif
#ifdef USE_ROUGHNESSMAP
vRoughnessMapUv+=su;
#endif
}`);
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>
uniform sampler2D uGrunge; uniform vec3 uChip; varying vec3 vLoc; varying vec3 vLn; varying vec4 vDim; varying vec4 vMine; float gPatch=0.; float gChip=0.;`)
        .replace('#include <map_fragment>', `#include <map_fragment>
{ vec3 n=abs(vLn); vec2 q; float d=9.; vec3 e=vDim.xyz-abs(vLoc);
  if(n.z>=n.x&&n.z>=n.y){q=vLoc.xy; if(vDim.x>0.) d=min(e.x,e.y);} else if(n.y>=n.x){q=vLoc.xz; if(vDim.x>0.) d=min(e.x,e.z);} else {q=vLoc.zy; if(vDim.x>0.) d=min(e.z,e.y);}
  if(vMine.w>.5) q=q.yx; vec3 g=texture2D(uGrunge,q/${tile.toFixed(1)}+vMine.xy).rgb; gPatch=g.r-.5; float w=${deep.toFixed(2)}*vMine.z;
  diffuseColor.rgb*=1.+gPatch*.62; diffuseColor.rgb*=1.-.34*min(1.,w)*smoothstep(.55,.0,d);
  diffuseColor.rgb=lerp(diffuseColor.rgb, diffuseColor.rgb*.5, step(.7,g.g)*min(1.,w*.7)*${fleck.toFixed(1)}); diffuseColor.rgb=lerp(diffuseColor.rgb, uChip, step(.25,g.g)*step(g.g,.55)*min(1.,w*.42)*${fleck.toFixed(1)});
  float t=(g.b-.22)*.42*w; if(d<9.){ float ring=step(d,t+.035)*step(.02,t); gChip=step(d,t); diffuseColor.rgb=lerp(diffuseColor.rgb, diffuseColor.rgb*.45, ring); diffuseColor.rgb=lerp(diffuseColor.rgb, uChip*(.8+g.r*.4), gChip); } }`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+${dull.toFixed(2)}+gPatch*.5+gChip*.4, .05, 1.);`)
        .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
metalnessFactor*=1.-gChip*.6;`);
    };
    m.customProgramCacheKey = () => `worn${deep}/${dull}/${tile}/${fleck}`;
    return m;
  }
}

/** A copy of a shape with a wear of its own; the points themselves are shared. */
export function ownWear(g: BufferGeometry, seed = 0): BufferGeometry {
  const o = new BufferGeometry();
  o.index = g.index;
  for (const [name, a] of Object.entries(g.attributes)) o.setAttribute(name, a);
  o.setAttribute('seed', new BufferAttribute(new Float32Array(attribute(g, 'position').count).fill(seed), 1));
  return o;
}
export function reseed(g: BufferGeometry, seed: number): BufferGeometry {
  const a = attribute(g, 'seed');
  if (a.array[0] === Math.fround(seed)) return g;
  a.array.fill(seed);
  a.needsUpdate = true;
  return g;
}

/** Marks of handling on a sheet of paper, new for every seed: no two share a spot. */
export function scuff(g: Pen2D, w: number, h: number, seed: number, much = 1): void {
  const roll = rng(900 + (Math.floor(seed) + 1) * 31);
  g.save();
  g.globalAlpha = Math.min(1, much);
  g.beginPath();
  g.rect(0, 0, w, h);
  g.clip();
  g.scale(w / 700, h / 500);
  for (let i = 0; i < 26; i++) {
    g.fillStyle = `rgba(${roll() > 0.35 ? '120,78,30' : '255,252,240'},${0.05 + roll() * 0.07})`;
    chip(g, roll, roll() * 700, roll() * 500, 14 + roll() * 70);
  }
  for (let i = 0; i < 60; i++) {
    g.fillStyle = `rgba(110,70,28,${0.14 + roll() * 0.22})`;
    chip(g, roll, roll() * 700, roll() * 500, 1.5 + roll() * 4);
  }
  // a corner folded over
  for (const [x, y, a] of [[0, 0, 0], [700, 0, 1.571], [700, 500, 3.142], [0, 500, 4.712]] as const)
    if (roll() < 0.4) {
      const s = 18 + roll() * 40;
      g.save();
      g.translate(x, y);
      g.rotate(a);
      g.fillStyle = 'rgba(96,60,24,.3)';
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(s, 0);
      g.lineTo(0, s);
      g.fill();
      g.fillStyle = 'rgba(255,250,232,.65)';
      g.beginPath();
      g.moveTo(s, 0);
      g.lineTo(0, s);
      g.lineTo(s * 0.62, s * 0.7);
      g.fill();
      g.restore();
    }
  for (let side = 0; side < 4; side++)
    for (let i = 0, n = Math.floor(roll() * 15); i < n; i++) {
      const u = roll(), d = roll() * 5;
      g.fillStyle = 'rgba(96,60,24,.34)';
      const [x, y] = ([[u * 700, d], [700 - d, u * 500], [u * 700, 500 - d], [d, u * 500]] as const)[side]!;
      chip(g, roll, x, y, 3 + roll() * 8);
    }
  if (roll() < 0.4) {
    const upright = roll() < 0.3;
    g.strokeStyle = 'rgba(96,60,24,.2)';
    g.lineWidth = 2;
    g.beginPath();
    if (upright) {
      g.moveTo(120 + roll() * 460, 0);
      g.lineTo(120 + roll() * 460, 500);
    } else {
      g.moveTo(0, 60 + roll() * 380);
      g.lineTo(700, 60 + roll() * 380);
    }
    g.stroke();
  }
  g.restore();
}

/** Print that did not take everywhere: crumbs of bare paper over the letters. */
export function misprint(g: Pen2D, { x, y, w, h }: Box, px: number, seed: number, base = '#f8f1dd'): void {
  const roll = rng(seed + 77);
  g.save();
  g.fillStyle = base;
  for (let i = 0; i < ((w * h) / (px * px)) * 5; i++) {
    g.globalAlpha = 0.5 + roll() * 0.5;
    chip(g, roll, x + roll() * w, y + roll() * h, px * (0.012 + roll() ** 3 * 0.05));
  }
  g.restore();
}
