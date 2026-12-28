import { clamp } from '../core/math';
import { ENDLESS_LAYERS, type LayerId } from '../core/layers';
import { LAYER_ART } from '../layers';
import { look, reducedMotion } from '../looks';
import { sound } from '../audio/sound';
import { toCss, uiZoom } from '../ui/ui-scale';
import type { Band } from './art-common';
import { drawEntity, setPaint } from './v4/kit';
import { V4_LIBRARIES } from './v4/libraries';
import { drawSetpiece } from './v4/setpieces';
import { LANDAUER_DROP, LENS_PHASES, LensWarpGL, lensFrame, type LensGeom, type StackTexture } from './singularity-lens';
import { ORBIT_PULL_MS, ORBIT_WAKE_MS, OrbitPull, orbitScoreBed, type OrbitStack } from './singularity-orbit';
import { HOLE, setHoleActive, type HoleSpot, type HoleWake, type OrbitWarp } from './black-hole';
import { worldArtTime } from './art-v4';
import { Ending } from './ending/ending';
import './singularity.css';

/**
 * Start rendering the finale's score bed in the background (orbit look only), so the finale never waits on it. Call it
 * when an Endless run starts. Returns the pending render, or null when the finale won't need it (or sound is off).
 */
export function prepareSingularityScore(): Promise<AudioBuffer> | null {
  if (look('singularity') !== 'orbit' || reducedMotion()) return null;
  return sound.prepareSingularityScore(orbitScoreBed());
}

/** The scene canvas's rect in CSS px. */
interface SceneRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** The lens look's state for one run: the scene-px geometry, where the scene sits on screen, and its renderers. */
interface LensRun {
  geom: LensGeom;
  /** The scene canvas's CSS rect, to map scene px to CSS px. */
  rect: SceneRect;
  gl: LensWarpGL | null;
  /** Copy of the live screen for the no-WebGL fallback. */
  snap: HTMLCanvasElement;
}

export interface SingularityOpts {
  /** Root `#app` element whose UI panels are pulled into the singularity. */
  root: HTMLElement;
  /** What the last screen says, painted on the hole's disc. */
  words: string;
  /** Returns the singularity's screen point in CSS px (the center of the Landauer circle / cursor mark). */
  origin?: () => { x: number; y: number };
  /** Called once the last screen shows through the white: its card comes up over it. */
  onShowCard: () => void;
  /** The real RHS stack, complete for the run (the orbit look pops its blocks off one by one). */
  stack?: OrbitStack;
  /** Hand the player's cursor to the finale (null gives it back): the orbit look puts it in orbit first. */
  cursorWarp?: (warp: OrbitWarp | null) => void;
  /** Hand every entity and critter on screen to the finale (null gives them back): they follow the cursor in. */
  worldWarp?: (warp: OrbitWarp | null) => void;
  /** Where the world drew the Landauer hole this frame (CSS px): the orbit look reads it every frame. */
  hole?: () => HoleSpot;
  /** Wake the hole of a 3D room, which draws it itself (undefined gives it back). */
  wake?: (w: HoleWake | undefined) => void;
  /** Slide the world's view down (scene px; 0 restores): the orbit look centres the hole with it. */
  viewShift?: (px: number) => void;
}


const PULL_MS = 5200;
const BLACKOUT_MS = 1050;
const EMERGE_MS = 1650;
/** The victory card shows this long after the blackout ends. */
const CARD_AFTER_BLACKOUT_MS = 880;
/** Orbit look: how long the intact screen takes to scroll the hole to the centre before the pull. */
const CENTRE_MS = 1600;

const REDUCED_PULL_MS = 700;
const REDUCED_BLACKOUT_MS = 350;
const REDUCED_EMERGE_MS = 550;

interface SavedStyle {
  el: HTMLElement;
  transform: string;
  baseTransform: string;
  transformOrigin: string;
  opacity: string;
  filter: string;
  transition: string;
  cx: number;
  cy: number;
}

/** Deterministic PRNG for reproducible layout variety without Math.random jitter. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}


/** Render one layer's authentic background + architectural setpiece (no entities) into a canvas slice. */
function renderLayerBackdrop(ctx: CanvasRenderingContext2D, id: LayerId, top: number, h: number, w: number, totalH: number) {
  const palMode = look('palette') === 'per-layer' ? LAYER_ART[id].palette : 'full';
  setPaint(palMode, undefined);
  const b: Band = {
    top,
    bottom: top + h,
    worldTop: top,
    camY: 0,
    w,
    h: totalH,
    t: 0,
    reduced: true,
  };
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, top, w, h);
  ctx.clip();
  LAYER_ART[id].background(ctx, b, {
    T: 0,
    entities: () => {
      setPaint(palMode, undefined);
      drawSetpiece(ctx, b, id, 0);
    },
  });
  ctx.restore();
}

/** One stack band: the layer's background + setpiece, its first anchor, and a few of its near props. */
function drawStackBand(
  ctx: CanvasRenderingContext2D,
  id: LayerId,
  i: number,
  top: number,
  bandH: number,
  w: number,
  totalH: number,
  rng: () => number,
) {
  renderLayerBackdrop(ctx, id, top, bandH, w, totalH);
  const lib = V4_LIBRARIES[id];
  const palMode = look('palette') === 'per-layer' ? LAYER_ART[id].palette : 'full';
  setPaint(palMode, undefined);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, top, w, bandH);
  ctx.clip();
  if (lib?.anchors?.length) {
    const anc = lib.anchors[0]!;
    const [aw, ah] = anc.sizes[0]!;
    const ax = Math.round(w * (i % 2 === 0 ? 0.14 : 0.72) - aw * 0.5);
    const ay = Math.round(top + Math.max(2, (bandH - ah) * 0.5));
    drawEntity(ctx, anc, 0, 1, ax, ay, false, 0);
  }
  if (lib?.near?.length) {
    for (let k = 0; k < 3; k++) {
      const def = lib.near[Math.floor(rng() * lib.near.length)]!;
      const v = k % def.sizes.length;
      const [pw, ph] = def.sizes[v]!;
      const px = Math.round(10 + rng() * Math.max(8, w - pw - 20));
      const py = Math.round(top + 4 + rng() * Math.max(4, bandH - ph - 8));
      drawEntity(ctx, def, v, 1, px, py, rng() < 0.5, 0);
    }
  }
  ctx.restore();
}

/**
 * The lens look's stack texture: every layer above Landauer as one band, top-down, in a 512-wide power-of-two canvas
 * so WebGL can mipmap it (the zoomed-out view shrinks each band ~20×; without mips it shimmers into rainbow noise).
 */
function bakeStackTexture(): StackTexture {
  const upper = ENDLESS_LAYERS.slice(0, -1);
  const w = 512;
  const texH = 4096;
  const bandTex = Math.min(128, Math.floor(texH / upper.length));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = texH;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('singularity: no 2D context for the stack texture');
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, w, texH);
  const rng = mulberry32(0x57a0c41 ^ upper.length);
  for (let i = 0; i < upper.length; i++) drawStackBand(ctx, upper[i]!.id, i, i * bandTex, bandTex, w, texH, rng);
  return { canvas: c, bands: upper.length, bandTex };
}

/**
 * Build a lower-fidelity tall strip of the entire traversed Endless stack (`internet` → `landauer`)
 * stitched above a snapshot of the live screen (`canvas.scene`) so Act 1 can spaghettify & pull the
 * whole stack downward/inward into the invisible singularity at the center of the screen.
 */
function bakeTraversedStackStrip(sceneCanvas: HTMLCanvasElement | null, vw: number, vh: number): HTMLCanvasElement | null {
  // Higher-res long render of the entire traversed stack (backgrounds + setpieces + iconic props) stitched above the live screen.
  // Keep total texture height safely under 4096px for universal WebGL1 compatibility.
  const stripW = Math.min(640, Math.max(460, Math.round(vw * 0.55)));
  const aspect = Math.max(0.45, Math.min(1.9, vh / Math.max(1, vw)));
  const screenH = Math.max(180, Math.min(720, Math.round(stripW * aspect)));
  const upperLayers = ENDLESS_LAYERS.slice(0, -1); // everything above landauer
  const bandH = Math.min(96, Math.max(64, Math.floor((3960 - screenH) / Math.max(1, upperLayers.length))));
  const stackH = upperLayers.length * bandH;
  const totalH = stackH + screenH;

  const c = document.createElement('canvas');
  c.width = stripW;
  c.height = totalH;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#040308';
  ctx.fillRect(0, 0, stripW, totalH);

  // Render every traversed layer's background + setpiece + a light scatter of its props/anchors top-down.
  const rng = mulberry32(0x57a0c41 ^ upperLayers.length);
  for (let i = 0; i < upperLayers.length; i++) {
    drawStackBand(ctx, upperLayers[i]!.id, i, i * bandH, bandH, stripW, totalH, rng);
  }

  // Stitch the live screen snapshot at the bottom (Landauer Limit live view).
  if (sceneCanvas && sceneCanvas.width > 0 && sceneCanvas.height > 0) {
    try {
      ctx.drawImage(sceneCanvas, 0, 0, sceneCanvas.width, sceneCanvas.height, 0, stackH, stripW, screenH);
    } catch {
      renderLayerBackdrop(ctx, 'landauer', stackH, screenH, stripW, totalH);
    }
  } else {
    renderLayerBackdrop(ctx, 'landauer', stackH, screenH, stripW, totalH);
  }

  return c;
}

/**
 * Landauer Limit Singularity Finale controller:
 * 1. Invisible Singularity Collapse & Spaghettification: snapshots the live screen + lower-fidelity traversed stack
 *    above it, stretches/spaghettifies the entire stack and all UI panels inward into the center singularity point
 *    (no drawn black circle), smoothly fading outer edges into pure black until the whole screen is black.
 * 2. Singularity Blackout: pure black vacuum beat.
 * 3. White Emergence (no drawn white circles): emerges straight from the singularity point into a white screen
 *    sequence that dissolves cleanly into the living finale.
 * 4. Living Finale: tilted scrolling columns of real layer setpiece renders with enlarged authentic in-game prompt
 *    boxes re-typing & scoring the run's answers behind the grand Victory Card, with crisp pixel props bouncing
 *    off each other, screen edges, and the Victory Card's perimeter.
 */
const WARP_VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const WARP_FRAG = `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform float u_p;
uniform vec2 u_origin;
uniform float u_aspect;
uniform float u_stackFrac;

vec2 mapToTex(vec2 screenUV, float stageA) {
  float widen = 1.0 + stageA * 0.48;
  float srcX = u_origin.x + (screenUV.x - u_origin.x) / widen;
  float sy = screenUV.y;
  float linV = u_stackFrac + sy * (1.0 - u_stackFrac);
  float fullStackV = pow(clamp(sy, 0.0, 1.0), 0.30);
  float srcV = mix(linV, fullStackV, stageA);
  if (sy < 0.0) srcV = sy;
  if (sy > 1.0) srcV = 1.0 + (sy - 1.0);
  return vec2(srcX, srcV);
}

void main() {
  float p = clamp(u_p, 0.0, 1.0);

  // Stage A (0.00 -> 0.34, ~1.77s): Pure Cartesian haul of the WHOLE stack into view while widening horizontally
  // so all 4 screen edges stay 100% filled with ZERO circular distortion or middle bulge.
  float stageA = smoothstep(0.0, 0.34, p);

  // Stage B1 (0.34 -> 0.93, ~3.07s): DRASTICALLY EXAGGERATED anchored-edge spaghettification!
  // All 4 rectangular screen borders are FORCED 100% anchored while the entire interior stretches violently inward.
  float b1 = clamp((p - 0.34) / 0.59, 0.0, 1.0);
  float strain = pow(b1, 1.45);
  float spag = strain * 12.5;
  // Subtle high-tension straining tremor right as the anchored fabric approaches breaking point
  float tremor = sin(b1 * 42.0) * 0.006 * pow(b1, 2.2);

  // Stage B2 (0.93 -> 1.00, ~0.36s): Spring-physics pop off the 4 anchored edges with elastic squash/stretch wobble into u_origin!
  float b2 = clamp((p - 0.93) / 0.07, 0.0, 1.0);
  // Underdamped spring pop-out: brief outward anticipation + coupled X/Y elastic wobble as the edges detach and whip to 0
  float baseCollapse = max(0.0008, 1.0 - pow(b2, 2.05));
  float springEnv = step(0.001, b2) * exp(-b2 * 3.4) * (1.0 - smoothstep(0.72, 1.0, b2));
  float springWobble = sin(b2 * 18.5) * 0.22 * springEnv;
  float springAntic = sin(min(1.0, b2 * 3.6) * 3.14159265) * 0.12 * (1.0 - smoothstep(0.32, 0.6, b2));
  float collapseX = max(0.0008, baseCollapse * (1.0 + springAntic + springWobble));
  float collapseY = max(0.0008, baseCollapse * (1.0 + springAntic - springWobble * 0.92));

  // Compute exact ray distance to the 4 rectangular viewport borders so ALL 4 EDGES stay 100% pinned during Stage B1!
  vec2 d = v_uv - u_origin;
  vec2 dSpring = vec2(d.x / collapseX, d.y / collapseY);
  float tx = dSpring.x > 1e-5 ? (1.0 - u_origin.x) / dSpring.x : (dSpring.x < -1e-5 ? -u_origin.x / dSpring.x : 1e5);
  float ty = dSpring.y > 1e-5 ? (1.0 - u_origin.y) / dSpring.y : (dSpring.y < -1e-5 ? -u_origin.y / dSpring.y : 1e5);
  float tEdge = max(1e-4, min(tx, ty));
  // edgeNorm is 0.0 at u_origin and EXACTLY 1.0 along all 4 screen edges during Stage B1, then spring-pops inward in Stage B2!
  float edgeNorm = 1.0 / tEdge;

  float edgeClamped = clamp(edgeNorm, 0.0, 1.0);
  float anchored = 1.0 - pow(1.0 - edgeClamped, 1.0 + spag);
  float mappedNorm = edgeNorm <= 1.0 ? anchored : 1.0 + (edgeNorm - 1.0) * (1.0 + spag * 0.45);
  // Convert mappedNorm back to screen UV along the exact ray from u_origin to the box edge
  vec2 edgePt = u_origin + d * tEdge;
  vec2 pulledUV = mix(u_origin, edgePt, mappedNorm + tremor * edgeClamped);
  vec2 screenUV = mix(v_uv, pulledUV, step(0.0001, b1));

  vec2 texUV = mapToTex(screenUV, stageA);

  // Subtle chromatic RGB strain dispersion along the pull ray during peak spaghettification
  float ca = strain * 0.012 * (1.0 - b2 * 0.5);
  vec2 dirUV = length(d) > 1e-5 ? normalize(d) : vec2(0.0);
  vec2 texR = mapToTex(screenUV + dirUV * ca, stageA);
  vec2 texB = mapToTex(screenUV - dirUV * ca, stageA);
  vec3 col = vec3(
    texture2D(u_tex, clamp(texR, 0.0, 1.0)).r,
    texture2D(u_tex, clamp(texUV, 0.0, 1.0)).g,
    texture2D(u_tex, clamp(texB, 0.0, 1.0)).b
  );

  // Crisp micro-flash right on the "POP" when edges snap free at b2 = 0
  float popFlash = exp(-b2 * 18.0) * step(0.001, b2) * 0.28;
  col += vec3(popFlash);

  // During Stage B1, edges are 100% anchored so ZERO black border; once Stage B2 pops edges free, fade smoothly outside [0,1]
  float feather = 0.05 * smoothstep(0.0, 0.35, b2);
  float ex = smoothstep(0.0, feather + 0.001, texUV.x) * smoothstep(1.0, 1.0 - feather - 0.001, texUV.x);
  float ey = smoothstep(0.0, feather + 0.001, texUV.y) * smoothstep(1.0, 1.0 - feather - 0.001, texUV.y);
  float inBounds = step(0.0, texUV.x) * step(texUV.x, 1.0) * step(0.0, texUV.y) * step(texUV.y, 1.0);
  float edgeFade = mix(1.0, ex * ey * inBounds, step(0.001, b2));
  float tail = 1.0 - smoothstep(0.86, 1.0, b2);

  gl_FragColor = vec4(col * edgeFade * tail, 1.0);
}
`;

/** Hardware-accelerated WebGL1 fragment shader for true 2D radial + vertical spaghettification into a single point. */
class SingularityWarpGL {
  readonly canvas: HTMLCanvasElement;
  private gl: WebGLRenderingContext;
  private prog: WebGLProgram;
  private buf: WebGLBuffer;
  private tex: WebGLTexture;
  private uP: WebGLUniformLocation | null;
  private uOrigin: WebGLUniformLocation | null;
  private uAspect: WebGLUniformLocation | null;
  private uStackFrac: WebGLUniformLocation | null;
  private stackFrac: number;

  private constructor(
    canvas: HTMLCanvasElement,
    gl: WebGLRenderingContext,
    prog: WebGLProgram,
    buf: WebGLBuffer,
    tex: WebGLTexture,
    stackFrac: number,
  ) {
    this.canvas = canvas;
    this.gl = gl;
    this.prog = prog;
    this.buf = buf;
    this.tex = tex;
    this.stackFrac = stackFrac;
    this.uP = gl.getUniformLocation(prog, 'u_p');
    this.uOrigin = gl.getUniformLocation(prog, 'u_origin');
    this.uAspect = gl.getUniformLocation(prog, 'u_aspect');
    this.uStackFrac = gl.getUniformLocation(prog, 'u_stackFrac');
  }

  static create(strip: HTMLCanvasElement, stackFrac: number, w: number, h: number): SingularityWarpGL | null {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, w);
    canvas.height = Math.max(1, h);
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = (canvas.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true }) ||
        canvas.getContext('experimental-webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true })) as WebGLRenderingContext | null;
    } catch {
      return null;
    }
    if (!gl || typeof gl.createShader !== 'function') return null;

    const compile = (type: number, src: string): WebGLShader | null => {
      const sh = gl!.createShader(type);
      if (!sh) return null;
      gl!.shaderSource(sh, src);
      gl!.compileShader(sh);
      if (!gl!.getShaderParameter(sh, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(sh);
        return null;
      }
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, WARP_VERT);
    const fs = compile(gl.FRAGMENT_SHADER, WARP_FRAG);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return null;
    }
    const prog = gl.createProgram();
    if (!prog) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return null;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }

    const buf = gl.createBuffer();
    const tex = gl.createTexture();
    if (!buf || !tex) {
      if (buf) gl.deleteBuffer(buf);
      if (tex) gl.deleteTexture(tex);
      gl.deleteProgram(prog);
      return null;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    gl.useProgram(prog);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, strip);
    gl.uniform1i(gl.getUniformLocation(prog, 'u_tex'), 0);

    return new SingularityWarpGL(canvas, gl, prog, buf, tex, stackFrac);
  }

  resize(w: number, h: number) {
    const cw = Math.max(1, w);
    const ch = Math.max(1, h);
    if (this.canvas.width !== cw || this.canvas.height !== ch) {
      this.canvas.width = cw;
      this.canvas.height = ch;
    }
    this.gl.viewport(0, 0, cw, ch);
  }

  render(p: number, ox: number, oy: number, aspect: number) {
    const gl = this.gl;
    gl.useProgram(this.prog);
    gl.uniform1f(this.uP, p);
    gl.uniform2f(this.uOrigin, ox, oy);
    gl.uniform1f(this.uAspect, aspect);
    gl.uniform1f(this.uStackFrac, this.stackFrac);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  dispose() {
    const gl = this.gl;
    gl.deleteTexture(this.tex);
    gl.deleteBuffer(this.buf);
    gl.deleteProgram(this.prog);
  }
}

export class SingularityFinale {
  private bgCanvas: HTMLCanvasElement | null = null;
  private bgCtx: CanvasRenderingContext2D | null = null;
  private stackStrip: HTMLCanvasElement | null = null;
  private warpGL: SingularityWarpGL | null = null;
  private lens: LensRun | null = null;
  private orbit: OrbitPull | null = null;
  /** This run is the orbit look (its score replaces the pull, blackout and explode sounds). */
  private orbitLook = false;
  /** Orbit look: the scroll that centres the hole before Act 1 (scene px to slide the view by). */
  private centring: { canvas: HTMLCanvasElement; from: number; shift: number } | null = null;
  /** The orbit look's HUD cards (the bar's groups, any open panel), in card order. */
  private orbitCards: SavedStyle[] = [];
  private bgScale = 1;
  /** Act 1 length for the active look (the orbit look runs longer). */
  private pullMs = PULL_MS;
  private raf = 0;
  private active = false;
  private startedAt = 0;
  private reduced = false;
  private blackoutPlayed = false;
  private explodePlayed = false;
  private cardShown = false;
  private asideNow = false;
  private lent = false;
  private root: HTMLElement | null = null;
  private savedStyles: SavedStyle[] = [];
  /** What is there once the black has passed. */
  private ending: Ending | null = null;
  private opts: SingularityOpts | null = null;
  private vw = 0;
  private vh = 0;
  private onResizeBound: () => void;

  constructor() {
    this.onResizeBound = () => this.resize();
  }

  get isActive(): boolean {
    return this.active;
  }

  /** The black has come: from here on nothing of the world shows. */
  get hidesWorld(): boolean {
    return this.active && this.blackoutPlayed && !this.asideNow;
  }

  /** Step aside for the world, back in another room of the run, or be the last screen again. */
  aside(on: boolean) {
    this.asideNow = on;
    this.ending?.show(!on);
  }
  get isAside(): boolean {
    return this.asideNow;
  }

  /** The last screen as it is now, to be drawn in a room of the house: it is drawn for that, and not again this frame. */
  picture(): HTMLCanvasElement | HTMLImageElement | null {
    this.lent = true;
    return this.ending?.picture(performance.now()) ?? null;
  }

  start(opts: SingularityOpts) {
    this.stop();
    this.active = true;
    this.opts = opts;
    this.root = opts.root;
    this.reduced = reducedMotion();
    this.startedAt = performance.now();
    this.blackoutPlayed = false;
    this.explodePlayed = false;
    this.cardShown = this.asideNow = this.lent = false;

    this.root.classList.add('in-singularity');

    const bg = document.createElement('canvas');
    bg.className = 'sg-bg';
    bg.setAttribute('aria-hidden', 'true');
    this.root.append(bg);
    this.bgCanvas = bg;
    this.bgCtx = bg.getContext('2d');

    this.resize();
    window.addEventListener('resize', this.onResizeBound);

    // Snapshot the live scene + bake lower-fidelity traversed stack strip BEFORE hiding canvas.scene.
    const sceneCanvas = this.root.querySelector<HTMLCanvasElement>('canvas.scene');
    const pullLook = look('singularity');
    this.pullMs = PULL_MS;
    if (!this.reduced && sceneCanvas && sceneCanvas.width > 0 && pullLook === 'lens') {
      this.lens = this.startLens(sceneCanvas);
    } else if (!this.reduced && sceneCanvas && sceneCanvas.width > 0 && pullLook === 'orbit') {
      this.pullMs = ORBIT_PULL_MS; // the orbit itself starts once the panels are captured (its cards are panels)
    } else {
      this.stackStrip = this.reduced ? null : bakeTraversedStackStrip(sceneCanvas, this.vw, this.vh);
    }
    if (this.stackStrip) {
      const aspect = Math.max(0.45, Math.min(1.9, this.vh / Math.max(1, this.vw)));
      const screenSrcH = Math.max(180, Math.min(720, Math.round(this.stackStrip.width * aspect)));
      const stackFrac = clamp((this.stackStrip.height - screenSrcH) / Math.max(1, this.stackStrip.height), 0.1, 0.96);
      this.warpGL = SingularityWarpGL.create(this.stackStrip, stackFrac, this.bgCanvas.width, this.bgCanvas.height);
    }

    // Capture every visible UI panel in #app so Act 1 can spaghettify & pull them inward from the sides.
    this.capturePanels();
    // The orbit look first scrolls the whole intact screen until the hole is centred; the pull starts after (see tick).
    const orbitLook = this.pullMs === ORBIT_PULL_MS && !!sceneCanvas;
    this.orbitLook = orbitLook;
    if (orbitLook) this.centring = { canvas: sceneCanvas!, from: this.startedAt, shift: this.centringShift(sceneCanvas!) };

    // Hide the live canvas.scene while Act 1's smooth-distorted stack snapshot owns the screen.
    // (The orbit look keeps it: the hole opens over the live scene.)
    if (!this.reduced && sceneCanvas && !orbitLook) {
      sceneCanvas.style.opacity = '0';
    }

    this.ending = new Ending(this.reduced);
    this.ending.fetchAhead();

    if (!this.centring) sound.singularityPull((this.reduced ? REDUCED_PULL_MS : this.pullMs) / 1000);

    const loop = (now: number) => {
      if (!this.active) return;
      this.tick(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    if (!this.active && !this.bgCanvas) return;
    this.active = this.asideNow = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    window.removeEventListener('resize', this.onResizeBound);
    this.restorePanels();
    if (this.centring) {
      this.centring = null;
      this.opts?.viewShift?.(0);
    }
    this.bgCanvas?.remove();
    this.bgCanvas = null;
    this.bgCtx = null;
    this.releaseAct1Resources();
    this.ending?.dispose();
    this.ending = null;
    this.root?.classList.remove('in-singularity');
    this.root = null;
    this.opts = null;
  }

  private resize() {
    if (!this.bgCanvas) return;
    const vw = Math.max(1, Math.round(toCss(window.innerWidth || 1024)));
    const vh = Math.max(1, Math.round(toCss(window.innerHeight || 768)));
    this.vw = vw;
    this.vh = vh;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    // The pull is drawn at 1x on phones (<=640px), a quarter of the pixels to fill.
    const bgScale = vw <= 640 ? 1 : Math.min(2, dpr * uiZoom());
    this.bgScale = bgScale;
    this.bgCanvas.width = Math.max(1, Math.round(vw * bgScale));
    this.bgCanvas.height = Math.max(1, Math.round(vh * bgScale));
    this.bgCanvas.style.width = `${vw}px`;
    this.bgCanvas.style.height = `${vh}px`;
    this.bgCtx?.setTransform(bgScale, 0, 0, bgScale, 0, 0);
    this.warpGL?.resize(this.bgCanvas.width, this.bgCanvas.height);

    this.ending?.resize();
  }

  private originPoint(): { x: number; y: number } {
    const o = this.opts?.origin?.();
    if (o && Number.isFinite(o.x) && Number.isFinite(o.y)) {
      return {
        x: clamp(o.x, this.vw * 0.15, this.vw * 0.85),
        y: clamp(o.y, this.vh * 0.15, this.vh * 0.85),
      };
    }
    return { x: this.vw / 2, y: this.vh / 2 };
  }

  private capturePanels() {
    if (this.savedStyles.length > 0) this.restorePanels(false);
    this.savedStyles = [];
    if (!this.root) return;
    const selectors = ['canvas.scene', '.bar', '.layer-stack', '.console', '.reveal', '.notice', '.te-nav'];
    const els: HTMLElement[] = [];
    for (const sel of selectors) {
      const el = this.root.querySelector<HTMLElement>(sel);
      if (el && !el.hidden) els.push(el);
    }
    for (const el of els) this.saveStyle(el);
  }

  /** Note a panel's styles (restored by `restorePanels`) and its centre, and free its transform for Act 1. */
  private saveStyle(el: HTMLElement): SavedStyle {
    const r = el.getBoundingClientRect();
    const computed = window.getComputedStyle(el).transform;
    const baseTransform = computed && computed !== 'none' ? computed : '';
    const saved: SavedStyle = {
      el,
      transform: el.style.transform,
      baseTransform,
      transformOrigin: el.style.transformOrigin,
      opacity: el.style.opacity,
      filter: el.style.filter,
      transition: el.style.transition,
      cx: toCss(r.left + r.width / 2),
      cy: toCss(r.top + r.height / 2),
    };
    this.savedStyles.push(saved);
    el.style.transition = 'none';
    el.style.transformOrigin = 'center center';
    return saved;
  }

  /** Hide the console, or give it back its own opacity (it holds the prompt box until the card replaces it). */
  private consoleShown(on: boolean) {
    const saved = this.savedStyles.find((x) => x.el.classList.contains('console'));
    if (saved) saved.el.style.opacity = on ? saved.opacity : '0';
  }

  private restorePanels(keepHiddenExceptConsole = false) {
    for (const s of this.savedStyles) {
      s.el.style.transform = s.transform;
      s.el.style.transformOrigin = s.transformOrigin;
      s.el.style.filter = s.filter;
      s.el.style.transition = s.transition;
      if (keepHiddenExceptConsole && !s.el.classList.contains('console')) {
        s.el.style.opacity = '0';
      } else {
        s.el.style.opacity = s.opacity;
      }
    }
    if (!keepHiddenExceptConsole) this.savedStyles = [];
  }

  private tick(now: number) {
    const elapsed = now - this.startedAt;
    const pullMs = this.reduced ? REDUCED_PULL_MS : this.pullMs;
    const blackoutMs = this.reduced ? REDUCED_BLACKOUT_MS : BLACKOUT_MS;
    const emergeMs = this.reduced ? REDUCED_EMERGE_MS : EMERGE_MS;
    const showCardAt = pullMs + blackoutMs + (this.reduced ? 250 : CARD_AFTER_BLACKOUT_MS);

    const bg = this.bgCtx;
    if (!bg) return;
    bg.clearRect(0, 0, this.vw, this.vh);

    // Orbit look, before Act 1: the intact screen scrolls (world and cursor together) until the hole is centred.
    if (this.centring) {
      const c = this.centring;
      const k = clamp((now - c.from) / CENTRE_MS, 0, 1);
      const ease = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      this.opts?.viewShift?.(Math.round(c.shift * ease));
      if (k < 1) return;
      this.centring = null;
      this.orbit = this.startOrbit(c.canvas);
      this.startedAt = now;
      sound.singularityScore(orbitScoreBed(), this.orbit.scoreCues());
      return;
    }

    if (elapsed < pullMs) {
      this.renderPull(bg, elapsed / pullMs);
      return;
    }

    if (elapsed < pullMs + blackoutMs) {
      if (!this.blackoutPlayed) {
        this.blackoutPlayed = true;
        this.hideAllPulledPanels();
        this.releaseAct1Resources();
        // The orbit look's score carries its own tail through the black beat.
        if (!this.orbitLook) sound.singularityBlackout(blackoutMs / 1000);
        this.renderBlackout(bg);
        this.mountEndingSoon();
        return;
      }
      this.renderBlackout(bg);
      return;
    }

    if (!this.explodePlayed) {
      this.explodePlayed = true;
      this.restorePanels(true);
      // The console comes back only as the victory card: until then it would show the empty prompt box.
      this.consoleShown(false);
      if (this.orbitLook) sound.singularityBloom();
      else sound.singularityExplode();
    }

    if (!this.cardShown && elapsed >= showCardAt) {
      this.cardShown = true;
      this.opts?.onShowCard();
      this.restorePanels(); // the bar comes back with the card: how far it is in is the card's to say
    }

    const postMs = elapsed - (pullMs + blackoutMs);
    const emergeP = Math.min(1, postMs / emergeMs);

    if (!this.asideNow && !this.lent) this.ending?.draw(now);
    this.lent = false;
    if (emergeP < 1) this.renderWhiteEmergence(bg, emergeP);
  }

  /** Two frames on, so that the black is on the screen before the last screen is made under it (that holds the page a moment). */
  private mountEndingSoon() {
    const { root, opts, ending } = this;
    if (!root || !opts || !ending) throw new Error('singularity: blacked out before it started');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (this.ending === ending) ending.mount(root, opts.words); // else it was stopped meanwhile
    }));
  }

  /** Copy the live scene at its own pixel grid and find the hole on it (scene px), with the scene's CSS rect. */
  private snapshotScene(sceneCanvas: HTMLCanvasElement) {
    const sw = sceneCanvas.width;
    const sh = sceneCanvas.height;
    const r = sceneCanvas.getBoundingClientRect();
    const rect: SceneRect = { left: toCss(r.left), top: toCss(r.top), width: toCss(r.width), height: toCss(r.height) };
    const snap = document.createElement('canvas');
    snap.width = sw;
    snap.height = sh;
    const sctx = snap.getContext('2d');
    if (!sctx) throw new Error('singularity: no 2D context for the scene snapshot');
    sctx.drawImage(sceneCanvas, 0, 0);
    const o = this.opts?.origin?.() ?? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    const hx = rect.width > 0 ? ((o.x - rect.left) / rect.width) * sw : sw / 2;
    const hy = rect.height > 0 ? ((o.y - rect.top) / rect.height) * sh : sh / 2;
    return { sw, sh, rect, snap, hx, hy };
  }

  /** Lens look: snapshot the scene at its own pixel grid, locate the hole on it, bake the stack, build the renderer. */
  private startLens(sceneCanvas: HTMLCanvasElement): LensRun {
    const { sw, sh, rect, snap, hx, hy } = this.snapshotScene(sceneCanvas);
    const stack = bakeStackTexture();
    const geom: LensGeom = { sw, sh, hx, hy, bandW: LANDAUER_DROP, bands: stack.bands };
    return { geom, rect, gl: LensWarpGL.create(snap, stack, geom), snap };
  }

  /** How far (scene px) to slide the view so the world's hole sits in the middle of the scene canvas. */
  private centringShift(sceneCanvas: HTMLCanvasElement): number {
    const hole = this.opts?.hole;
    if (!hole) throw new Error('singularity: the orbit look needs the world hook `hole`');
    const r = sceneCanvas.getBoundingClientRect();
    const top = toCss(r.top);
    const height = toCss(r.height);
    return (top + height / 2 - hole().y) / (height / sceneCanvas.height);
  }

  /** Orbit look: the real RHS stack unwinds into orbit around the point, over the live scene. */
  private startOrbit(sceneCanvas: HTMLCanvasElement): OrbitPull {
    if (!this.root) throw new Error('singularity: startOrbit before start');
    const r = sceneCanvas.getBoundingClientRect();
    const scene = { left: toCss(r.left), top: toCss(r.top), width: toCss(r.width), height: toCss(r.height), sw: sceneCanvas.width, sh: sceneCanvas.height };
    const stack = this.opts?.stack;
    // The stack is an expected absence when it's switched off or hidden: the rings then fade in where they form. The
    // newest badge tells: a phone leaves the oldest out of a long stack.
    const shown = stack && stack.blocks.length > 0 && stack.blocks.at(-1)!.getBoundingClientRect().width > 0 ? stack : null;
    // The HUD cards: the bar's groups fly separately (the bar itself is just their frame), plus any open panel.
    const cardEls = [
      ...this.root.querySelectorAll<HTMLElement>('.bar > *'),
      ...['.reveal', '.notice', '.te-nav'].map((q) => this.root!.querySelector<HTMLElement>(q)),
    ].filter((el): el is HTMLElement => !!el && !el.hidden && el.getBoundingClientRect().width > 0);
    const cards: { cx: number; cy: number; w: number; h: number }[] = [];
    this.orbitCards = cardEls.map((el) => {
      const saved = this.savedStyles.find((x) => x.el === el) ?? this.saveStyle(el);
      const r = el.getBoundingClientRect();
      cards.push({ cx: saved.cx, cy: saved.cy, w: toCss(r.width), h: toCss(r.height) });
      return saved;
    });
    const hole = this.opts?.hole;
    if (!hole) throw new Error('singularity: the orbit look needs the world hook `hole`');
    const pull = new OrbitPull({
      diskPhase0: worldArtTime() * HOLE.idleSpin,
      cards,
      root: this.root,
      vw: this.vw,
      vh: this.vh,
      scene,
      hole,
      wake: (w) => this.opts?.wake?.(w),
      stack: shown,
      toCss,
    });
    // The world's hole wakes: the finale draws its disk from here, and takes the cursor and the band's entities.
    setHoleActive(true);
    this.opts?.cursorWarp?.(pull.cursorWarp);
    this.opts?.worldWarp?.(pull.entityWarp);
    return pull;
  }

  private releaseAct1Resources() {
    this.lens?.gl?.dispose();
    this.lens = null;
    if (this.orbit) {
      this.orbit.dispose();
      setHoleActive(false);
      this.opts?.cursorWarp?.(null);
      this.opts?.worldWarp?.(null);
      this.opts?.wake?.(undefined);
      this.opts?.viewShift?.(0);
    }
    this.orbit = null;
    this.orbitCards = [];
    this.warpGL?.dispose();
    this.warpGL = null;
    if (this.stackStrip) {
      this.stackStrip.width = 0;
      this.stackStrip.height = 0;
      this.stackStrip = null;
    }
  }

  private hideAllPulledPanels() {
    for (const s of this.savedStyles) {
      s.el.style.opacity = '0';
      s.el.style.transform = 'scale(0)';
    }
  }

  /**
   * Act 1: Invisible Singularity Absorption (no rendered circle!).
   * - Stretches & spaghettifies the entire traversed stack strip + live screen snapshot inward into `(cx, cy)`.
   * - Pulls & spaghettifies every UI panel from the sides into `(cx, cy)` while preserving its base transform.
   * - Smoothly fades outer screen edges into pure black until the whole screen collapses into `#000000`.
   */
  private renderPull(ctx: CanvasRenderingContext2D, p: number) {
    if (this.lens) {
      this.renderLensPull(ctx, p, this.lens);
      return;
    }
    if (this.orbit) {
      this.renderOrbitPull(ctx, p, this.orbit);
      return;
    }
    const { x: cx, y: cy } = this.originPoint();
    // Stage A (0..0.34): widen & pull full stack into view.
    // Stage B1 (0.34..0.93, ~3.07s): drastically exaggerated anchored-edge stretching.
    // Stage B2 (0.93..1.00, ~0.36s): spring-physics pop off the anchored edges with elastic wobble into (cx, cy).
    const b1 = clamp((p - 0.34) / 0.59, 0, 1);
    const b2 = clamp((p - 0.93) / 0.07, 0, 1);
    const springEnv = b2 > 0 ? Math.exp(-b2 * 3.4) * (1 - clamp((b2 - 0.72) / 0.28, 0, 1)) : 0;
    const springWobble = Math.sin(b2 * 18.5) * 0.22 * springEnv;
    const pointCollapse = Math.max(0, (1 - Math.pow(b2, 2.05)) * (1 + springWobble));

    // Pure black backdrop behind the collapsing stack & UI
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, this.vw, this.vh);

    // 1. GPU WebGL warp: Stage A widens/hauls stack, Stage B1 anchors all 4 borders & stretches violently, Stage B2 pops & zooms into (cx, cy)
    if (!this.reduced && this.warpGL) {
      const ox = clamp(cx / Math.max(1, this.vw), 0.1, 0.9);
      const oy = clamp(cy / Math.max(1, this.vh), 0.1, 0.9);
      const aspect = this.vw / Math.max(1, this.vh);
      this.warpGL.render(p, ox, oy, aspect);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(this.warpGL.canvas, 0, 0, this.warpGL.canvas.width, this.warpGL.canvas.height, 0, 0, this.vw, this.vh);
      ctx.restore();
    } else if (!this.reduced && this.stackStrip) {
      // Software fallback when WebGL is unavailable (e.g., headless tests)
      const strip = this.stackStrip;
      const stripW = strip.width;
      const stripH = strip.height;
      const drawW = this.vw * pointCollapse;
      const drawH = this.vh * pointCollapse;
      if (drawW > 1 && drawH > 1) {
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.globalAlpha = clamp(pointCollapse, 0, 1);
        ctx.drawImage(strip, 0, 0, stripW, stripH, cx - drawW * 0.5, cy - drawH * 0.5, drawW, drawH);
        ctx.restore();
      }
    }

    // 2. UI panels stretch & strain dramatically while anchored near their edges in B1, then POP & snap into (cx, cy) in B2
    for (const s of this.savedStyles) {
      if (s.el.tagName === 'CANVAS') continue;
      if (this.reduced) {
        s.el.style.opacity = String(Math.max(0, 1 - p));
        continue;
      }
      const dx = cx - s.cx;
      const dy = cy - s.cy;
      const ang = Math.atan2(dy, dx);
      const deg = (ang * 180) / Math.PI;
      const strain = Math.pow(b1, 1.45);
      const pull = strain * 0.28 + Math.pow(b2, 1.35) * 0.72;
      const stretch = 1 + strain * 3.4 + b2 * 1.4;
      const squeeze = Math.max(0.008, (1 - strain * 0.86) * (1 - b2 * 0.85));
      const finalScale = pointCollapse;
      const tx = dx * pull;
      const ty = dy * pull;
      const warp = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${deg.toFixed(1)}deg) scale(${(stretch * finalScale).toFixed(3)}, ${(squeeze * finalScale).toFixed(3)}) rotate(${(-deg).toFixed(1)}deg)`;
      s.el.style.transform = s.baseTransform ? `${warp} ${s.baseTransform}` : warp;
      s.el.style.opacity = String(clamp(1 - Math.pow(b2, 2.2), 0, 1));
      s.el.style.filter = b1 > 0.1 ? `contrast(${(1 + strain * 1.6).toFixed(2)})` : '';
    }

    // 3. Final smooth vanish to 100% pure black right at the tail end (no circular vignette carving a circle!)
    if (p > 0.93) {
      const tail = (p - 0.93) / 0.07;
      ctx.fillStyle = `rgba(0, 0, 0, ${clamp(tail, 0, 1).toFixed(3)})`;
      ctx.fillRect(0, 0, this.vw, this.vh);
    }
  }

  /**
   * Act 1, lens look: zoom out to the whole stack, then the point gains mass and swallows it (see `singularity-lens.ts`).
   * HUD panels fall in one by one, nearest first, accelerating, stretched along the line to the hole, and redden as they go.
   */
  private renderLensPull(ctx: CanvasRenderingContext2D, p: number, lens: LensRun) {
    const f = lensFrame(p, lens.geom);
    const { geom, rect } = lens;
    const px = rect.width / geom.sw;
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, this.vw, this.vh);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (lens.gl) {
      lens.gl.render(f);
      ctx.drawImage(lens.gl.canvas, rect.left, rect.top, rect.width, rect.height);
    } else {
      // No WebGL: the snapshot shrinks toward the hole and the shadow grows over it.
      const k = 1 / f.scale;
      const x = rect.left + (f.holeX - geom.hx * k) * px;
      const y = rect.top + (f.holeY - geom.hy * k) * px;
      ctx.drawImage(lens.snap, x, y, rect.width * k, rect.height * k);
      if (f.shadowR > 0) {
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(rect.left + f.holeX * px, rect.top + f.holeY * px, f.shadowR * px, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // HUD infall. Each panel starts falling during the mass phase (nearest first) and crosses the horizon by p = 1.
    this.infallPanels(p, rect.left + f.holeX * px, rect.top + f.holeY * px, LENS_PHASES.zoomEnd + 0.12, 0.3, 0.97);
  }

  /**
   * Act 1, orbit look (see `singularity-orbit.ts`): drawn over the live scene. The other HUD panels fall in while the
   * orbits decay; the emptied stack (just its frame counter by then) goes last, at ret.
   */
  private renderOrbitPull(ctx: CanvasRenderingContext2D, p: number, orbit: OrbitPull) {
    orbit.render(ctx, p, this.bgScale);
    ctx.setTransform(this.bgScale, 0, 0, this.bgScale, 0, 0);
    // The prompt box has no place in the finale: it fades as the hole finishes waking (it comes back as the end card).
    const consoleEl = this.root?.querySelector<HTMLElement>('.console');
    const ms = p * ORBIT_PULL_MS;
    if (consoleEl) consoleEl.style.opacity = String(1 - clamp((ms - ORBIT_WAKE_MS * 0.55) / (ORBIT_WAKE_MS * 0.35), 0, 1));
    this.orbitCards.forEach((s, k) => {
      const q = orbit.cardPose(k, p);
      const warp = `translate(${q.dx.toFixed(1)}px, ${q.dy.toFixed(1)}px) rotate(${q.rotDeg.toFixed(1)}deg) scale(${q.scale.toFixed(3)})`;
      s.el.style.transform = s.baseTransform ? `${warp} ${s.baseTransform}` : warp;
      s.el.style.opacity = q.opacity.toFixed(3);
      s.el.style.filter = q.red > 0.02 ? `brightness(${(1 - 0.5 * q.red).toFixed(2)}) sepia(${(0.8 * q.red).toFixed(2)}) saturate(${(1 + 2 * q.red).toFixed(2)})` : '';
    });
  }

  /**
   * HUD panels fall into the hole at (hx, hy) one by one, nearest first: the nearest starts at p = `from`, the farthest
   * `spread` later, and all are gone by `to`:
   * accelerating, stretched along the line to the hole, curling with it, and reddening.
   */
  private infallPanels(
    p: number,
    hx: number,
    hy: number,
    from: number,
    spread: number,
    to: number,
  ) {
    const far = Math.hypot(this.vw, this.vh);
    for (const s of this.savedStyles) {
      if (s.el.tagName === 'CANVAS') continue;
      const dx = hx - s.cx;
      const dy = hy - s.cy;
      const dist = Math.hypot(dx, dy);
      const start = from + spread * clamp(dist / far, 0, 1);
      const u = clamp((p - start) / (to - start), 0, 1);
      const fallen = u * u * u;
      // Frame dragging: the path curls around the hole as it closes in.
      const curl = 0.9 * fallen;
      const ox = -dx * (1 - fallen);
      const oy = -dy * (1 - fallen);
      const rx = Math.cos(curl) * ox - Math.sin(curl) * oy;
      const ry = Math.sin(curl) * ox + Math.cos(curl) * oy;
      const tx = hx + rx - s.cx;
      const ty = hy + ry - s.cy;
      const deg = (Math.atan2(ry, rx) * 180) / Math.PI;
      const stretch = 1 + 2.2 * u * u;
      const shrink = 1 - fallen;
      const warp = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${deg.toFixed(1)}deg) scale(${(stretch * shrink).toFixed(3)}, ${(shrink / stretch).toFixed(3)}) rotate(${(-deg).toFixed(1)}deg)`;
      s.el.style.transform = s.baseTransform ? `${warp} ${s.baseTransform}` : warp;
      s.el.style.opacity = String(clamp(1 - Math.pow(u, 4), 0, 1));
      // Redshift on the way down: dimmer and warmer, like the light at the shadow's edge.
      s.el.style.filter = u > 0 ? `brightness(${(1 - 0.55 * u).toFixed(2)}) sepia(${(0.8 * u).toFixed(2)}) saturate(${(1 + 2 * u).toFixed(2)})` : '';
    }
  }

  /** Act 2: Pure pitch-black vacuum beat (no rendered circle). */
  private renderBlackout(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, this.vw, this.vh);
  }

  /**
   * Act 3: Pure white emergence straight out of the singularity point (no white circles or shockwave rings).
   * Blooms from a pinpoint glare at `(cx, cy)` into a full white screen, then smoothly dissolves into the last screen.
   */
  private renderWhiteEmergence(ctx: CanvasRenderingContext2D, p: number) {
    if (this.reduced) {
      ctx.fillStyle = `rgba(255, 255, 255, ${((1 - p) * 0.85).toFixed(3)})`;
      ctx.fillRect(0, 0, this.vw, this.vh);
      return;
    }
    const { x: cx, y: cy } = this.originPoint();
    const maxR = Math.hypot(Math.max(cx, this.vw - cx), Math.max(cy, this.vh - cy)) * 1.15;

    if (p < 0.28) {
      // Rapid emergence from the singularity point to a full white screen (pure radial light, no circles/strokes)
      const q = p / 0.28;
      const ease = Math.pow(q, 1.6);
      ctx.fillStyle = `rgba(0, 0, 0, ${(1 - ease).toFixed(3)})`;
      ctx.fillRect(0, 0, this.vw, this.vh);

      const spread = Math.max(8, ease * maxR * 1.35);
      const bloom = ctx.createRadialGradient(cx, cy, 0, cx, cy, spread);
      bloom.addColorStop(0, 'rgba(255, 255, 255, 1)');
      bloom.addColorStop(0.55, `rgba(255, 255, 255, ${clamp(0.45 + ease * 0.55, 0, 1).toFixed(3)})`);
      bloom.addColorStop(1, `rgba(255, 255, 255, ${clamp(ease * 0.95, 0, 1).toFixed(3)})`);
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, this.vw, this.vh);
      return;
    }

    // Dissolve smoothly from pure white into the last screen
    const fade = 1 - Math.pow((p - 0.28) / 0.72, 1.35);
    ctx.fillStyle = `rgba(255, 255, 255, ${clamp(fade, 0, 1).toFixed(3)})`;
    ctx.fillRect(0, 0, this.vw, this.vh);
  }
}
