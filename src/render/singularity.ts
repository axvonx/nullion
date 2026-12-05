import { ENDLESS_LAYERS, ENDLESS_MAX_DEPTH, type LayerId } from '../core/layers';
import { TIERS, type TierId } from '../core/tiers';
import { LAYER_ART } from '../layers';
import { look, reducedMotion } from '../looks';
import { sound } from '../audio/sound';
import { FORMS, type FormId } from '../ui/forms';
import { backingScale, toCss, uiZoom } from '../ui/ui-scale';
import type { Band } from './art-common';
import { drawEntity, setPaint } from './v4/kit';
import { V4_LIBRARIES } from './v4/libraries';
import { drawSetpiece } from './v4/setpieces';
import { LANDAUER_DROP, LENS_PHASES, LensWarpGL, lensFrame, type LensGeom, type StackTexture } from './singularity-lens';
import { ORBIT_PULL_MS, ORBIT_WAKE_MS, OrbitPull, orbitScoreBed, type OrbitStack } from './singularity-orbit';
import { HOLE, setHoleActive, type OrbitWarp } from './black-hole';
import { worldArtTime } from './art-v4';
import './singularity.css';

/**
 * Exact Endless depth where the cursor reaches the center of the Landauer Limit Event Horizon circle
 * (`landauer.ts`: `base + 56` = `bandTop + 386` ≈ `worldY(2500, 'endless') + 374`, at 6 px/frame).
 */
export const ENDLESS_SINGULARITY_DEPTH = ENDLESS_MAX_DEPTH + 62;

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

/** One answered (or timed-out) round to replay in the tilted background columns. */
export interface SingularityClip {
  prompt: string;
  answer: string;
  tier?: TierId;
  pushed: number;
  timedOut?: boolean;
  /** The Endless layer this round was answered in (drives the clip's setpiece backdrop & console form). */
  layer?: LayerId;
}

export interface SingularityOpts {
  /** Root `#app` element whose UI panels are pulled into the singularity. */
  root: HTMLElement;
  /** Clips from the run (real answers, re-rendered with their layer setpiece + authentic console prompt box). */
  clips: readonly SingularityClip[];
  /** Returns the singularity's screen point in CSS px (the center of the Landauer circle / cursor mark). */
  origin?: () => { x: number; y: number };
  /** Called right after the white emergence clears so the Victory End Card appears. */
  onShowCard: () => void;
  /** The real RHS stack, complete for the run (the orbit look pops its blocks off one by one). */
  stack?: OrbitStack;
  /** Hand the player's cursor to the finale (null gives it back): the orbit look puts it in orbit first. */
  cursorWarp?: (warp: OrbitWarp | null) => void;
  /** Hand every entity and critter on screen to the finale (null gives them back): they follow the cursor in. */
  worldWarp?: (warp: OrbitWarp | null) => void;
  /** Where the world drew the Landauer hole this frame (CSS px): the orbit look reads it every frame. */
  hole?: () => { x: number; y: number };
  /** Slide the world's view down (scene px; 0 restores): the orbit look centres the hole with it. */
  viewShift?: (px: number) => void;
  /** Returns the live screen rect of the victory card so foreground props bounce gently around its perimeter. */
  cardRect: () => DOMRect | null;
}

const TIER_ACCENT: Record<TierId, string> = {
  'off-by-one': '#c9c4b4',
  womm: '#ff9f43',
  npe: '#8fb7ff',
  leak: '#5fd3e0',
  race: '#c58bff',
  heisenbug: '#ff6ad5',
  bitflip: '#ffe25a',
};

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

interface ReplayColumn {
  /** Center X in viewport CSS px. */
  x: number;
  width: number;
  angle: number;
  dir: -1 | 1;
  speed: number;
  offset: number;
  cardH: number;
  gap: number;
  clips: SingularityClip[];
  /** Phase offset per card so each card types & scores out of sync. */
  phase: number;
}

interface BouncingProp {
  img: HTMLCanvasElement;
  w: number;
  h: number;
  r: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  alpha: number;
}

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

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

/** Bake a diverse batch of crisp pixel props from across the Endless layers onto tiny offscreen canvases. */
function bakeProps(count: number, rng: () => number): { img: HTMLCanvasElement; w: number; h: number }[] {
  const layers: LayerId[] = ENDLESS_LAYERS.map((l) => l.id);
  const out: { img: HTMLCanvasElement; w: number; h: number }[] = [];
  for (let i = 0; i < count; i++) {
    const layer = layers[Math.floor(rng() * layers.length)]!;
    const lib = V4_LIBRARIES[layer];
    const pool = lib?.near?.length ? lib.near : lib?.anchors ?? [];
    if (!pool.length) continue;
    const def = pool[Math.floor(rng() * pool.length)]!;
    const [sw, sh] = def.sizes[0]!;
    const scale = sw > 26 || sh > 26 ? 2 : 3;
    const c = document.createElement('canvas');
    c.width = sw * scale;
    c.height = sh * scale;
    const ctx = c.getContext('2d');
    if (!ctx) continue;
    ctx.imageSmoothingEnabled = false;
    ctx.save();
    ctx.scale(scale, scale);
    setPaint(LAYER_ART[layer].palette, undefined);
    drawEntity(ctx, def, 0, 1, 0, 0, false, 0);
    ctx.restore();
    out.push({ img: c, w: c.width, h: c.height });
  }
  return out;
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

/** Pre-bake a miniature full-screen layer render (background + setpiece, no entities) for one replay clip layer. */
function bakeLayerMiniScreen(id: LayerId): HTMLCanvasElement {
  const w = 180;
  const h = 112;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#07060d';
  ctx.fillRect(0, 0, w, h);
  renderLayerBackdrop(ctx, id, 0, h, w, h);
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
  private fgCanvas: HTMLCanvasElement | null = null;
  private bgCtx: CanvasRenderingContext2D | null = null;
  private fgCtx: CanvasRenderingContext2D | null = null;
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
  private layerThumbs = new Map<LayerId, HTMLCanvasElement>();
  private raf = 0;
  private active = false;
  private startedAt = 0;
  private lastAt = 0;
  private reduced = false;
  private blackoutPlayed = false;
  private explodePlayed = false;
  private cardShown = false;
  private root: HTMLElement | null = null;
  private savedStyles: SavedStyle[] = [];
  private columns: ReplayColumn[] = [];
  private props: BouncingProp[] = [];
  private opts: SingularityOpts | null = null;
  private vw = 0;
  private vh = 0;
  private cachedVig: CanvasGradient | null = null;
  private cachedVigKey = '';
  private cachedCardRect: DOMRect | null = null;
  private cardRectAt = -Infinity;
  private onResizeBound: () => void;

  constructor() {
    this.onResizeBound = () => this.resize();
  }

  get isActive(): boolean {
    return this.active;
  }

  start(opts: SingularityOpts) {
    this.stop();
    this.active = true;
    this.opts = opts;
    this.root = opts.root;
    this.reduced = reducedMotion();
    this.startedAt = performance.now();
    this.lastAt = this.startedAt;
    this.blackoutPlayed = false;
    this.explodePlayed = false;
    this.cardShown = false;

    this.root.classList.add('in-singularity');

    const bg = document.createElement('canvas');
    bg.className = 'sg-bg';
    bg.setAttribute('aria-hidden', 'true');
    const fg = document.createElement('canvas');
    fg.className = 'sg-fg';
    fg.setAttribute('aria-hidden', 'true');
    this.root.append(bg, fg);
    this.bgCanvas = bg;
    this.fgCanvas = fg;
    this.bgCtx = bg.getContext('2d');
    this.fgCtx = fg.getContext('2d');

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

    // Build tilted background replay columns, pre-bake per-layer setpiece mini-screens, and pre-bake foreground props.
    const rng = mulberry32(Math.floor(this.startedAt) ^ (opts.clips.length * 2654435761));
    this.buildColumns(opts.clips, rng);
    this.buildProps(rng);

    if (!this.centring) sound.singularityPull((this.reduced ? REDUCED_PULL_MS : this.pullMs) / 1000);

    const loop = (now: number) => {
      if (!this.active) return;
      this.tick(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    if (!this.active && !this.bgCanvas && !this.fgCanvas) return;
    this.active = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    window.removeEventListener('resize', this.onResizeBound);
    this.restorePanels();
    if (this.centring) {
      this.centring = null;
      this.opts?.viewShift?.(0);
    }
    this.bgCanvas?.remove();
    this.fgCanvas?.remove();
    this.bgCanvas = null;
    this.fgCanvas = null;
    this.bgCtx = null;
    this.fgCtx = null;
    this.releaseAct1Resources();
    this.layerThumbs.clear();
    this.root?.classList.remove('in-singularity');
    this.root = null;
    this.opts = null;
    this.columns = [];
    this.props = [];
    this.cachedVig = null;
    this.cachedVigKey = '';
    this.cachedCardRect = null;
    this.cardRectAt = -Infinity;
  }

  private resize() {
    if (!this.bgCanvas || !this.fgCanvas) return;
    const vw = Math.max(1, Math.round(toCss(window.innerWidth || 1024)));
    const vh = Math.max(1, Math.round(toCss(window.innerHeight || 768)));
    this.vw = vw;
    this.vh = vh;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    // Cap Act 1/4 background canvas to 1x on mobile (<=640px) to cut pixel fill work 4x; foreground sprites stay crisp at native DPR.
    const bgScale = vw <= 640 ? 1 : Math.min(2, dpr * uiZoom());
    this.bgScale = bgScale;
    this.bgCanvas.width = Math.max(1, Math.round(vw * bgScale));
    this.bgCanvas.height = Math.max(1, Math.round(vh * bgScale));
    this.cachedVig = null;
    this.cachedVigKey = '';
    this.cardRectAt = -Infinity;
    this.bgCanvas.style.width = `${vw}px`;
    this.bgCanvas.style.height = `${vh}px`;
    this.bgCtx?.setTransform(bgScale, 0, 0, bgScale, 0, 0);
    this.warpGL?.resize(this.bgCanvas.width, this.bgCanvas.height);

    const fgScale = backingScale(window.devicePixelRatio || 1, uiZoom());
    this.fgCanvas.width = Math.max(1, Math.round(vw * fgScale));
    this.fgCanvas.height = Math.max(1, Math.round(vh * fgScale));
    this.fgCanvas.style.width = `${vw}px`;
    this.fgCanvas.style.height = `${vh}px`;
    if (this.fgCtx) {
      this.fgCtx.setTransform(fgScale, 0, 0, fgScale, 0, 0);
      this.fgCtx.imageSmoothingEnabled = false;
    }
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

  private buildColumns(rawClips: readonly SingularityClip[], rng: () => number) {
    const fallbackLayers: LayerId[] = ['application', 'runtime', 'userspace', 'kernel', 'firmware', 'ring-1', 'ring-2', 'ring-3'];
    const clips: SingularityClip[] =
      rawClips.length > 0
        ? rawClips.map((c, i) => ({
            ...c,
            layer: c.layer ?? ENDLESS_LAYERS[i % ENDLESS_LAYERS.length]!.id,
          }))
        : [
            { prompt: 'Name a type of lock', answer: 'futex', tier: 'race', pushed: 5, layer: 'kernel' },
            { prompt: 'Name a memory allocator', answer: 'jemalloc', tier: 'leak', pushed: 3, layer: 'libraries' },
            { prompt: 'Name a Linux syscall', answer: 'io_uring_enter', tier: 'heisenbug', pushed: 8, layer: 'userspace' },
            { prompt: 'Name a CPU scheduling algorithm', answer: 'EEVDF', tier: 'bitflip', pushed: 13, layer: 'firmware' },
            { prompt: 'Name a browser engine', answer: 'Servo', tier: 'race', pushed: 5, layer: 'application' },
            { prompt: 'Name a bus protocol', answer: 'PCIe', tier: 'npe', pushed: 2, layer: 'drivers' },
            { prompt: 'Name a virtualization extension', answer: 'VT-x', tier: 'heisenbug', pushed: 8, layer: 'ring-1' },
            { prompt: 'Name a logic gate', answer: 'XNOR', tier: 'leak', pushed: 3, layer: 'ring-3' },
          ];

    // Pre-bake miniature layer setpiece screens once per unique layer in the run.
    this.layerThumbs.clear();
    for (const clip of clips) {
      const lid = clip.layer ?? fallbackLayers[0]!;
      if (!this.layerThumbs.has(lid)) {
        this.layerThumbs.set(lid, bakeLayerMiniScreen(lid));
      }
    }

    const narrow = this.vw <= 640;
    const count = narrow ? 4 : Math.min(7, Math.max(5, Math.round(this.vw / 210)));
    this.columns = [];
    const span = this.vw + 260;
    for (let i = 0; i < count; i++) {
      const width = narrow ? 168 + Math.round(rng() * 34) : 196 + Math.round(rng() * 58);
      const cardH = Math.round(width * 0.64);
      const x = -130 + ((i + 0.5) / count) * span + (rng() - 0.5) * 40;
      const angle = ((rng() < 0.5 ? -1 : 1) * (7 + rng() * 11) * Math.PI) / 180;
      const dir: -1 | 1 = i % 2 === 0 ? -1 : 1;
      const speed = 22 + rng() * 20;
      const shift = Math.floor(rng() * clips.length);
      const colClips: SingularityClip[] = [];
      for (let k = 0; k < Math.max(8, clips.length); k++) {
        colClips.push(clips[(shift + k) % clips.length]!);
      }
      this.columns.push({
        x,
        width,
        angle,
        dir,
        speed,
        offset: rng() * 600,
        cardH,
        gap: 14,
        clips: colClips,
        phase: rng() * 10,
      });
    }
  }

  private buildProps(rng: () => number) {
    const narrow = this.vw <= 640;
    const count = narrow ? 10 : 20;
    const sprites = bakeProps(count, rng);
    const { x: cx, y: cy } = this.originPoint();
    this.props = sprites.map((sp, i) => {
      const ang = (i / Math.max(1, sprites.length)) * Math.PI * 2 + (rng() - 0.5) * 0.35;
      const burst = 260 + rng() * 260;
      return {
        img: sp.img,
        w: sp.w,
        h: sp.h,
        r: Math.max(sp.w, sp.h) * 0.48,
        x: cx,
        y: cy,
        vx: Math.cos(ang) * burst,
        vy: Math.sin(ang) * burst,
        rot: (rng() - 0.5) * 0.6,
        vrot: (rng() - 0.5) * 1.4,
        alpha: 0,
      };
    });
  }

  private tick(now: number) {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastAt) / 1000));
    this.lastAt = now;
    const elapsed = now - this.startedAt;
    const pullMs = this.reduced ? REDUCED_PULL_MS : this.pullMs;
    const blackoutMs = this.reduced ? REDUCED_BLACKOUT_MS : BLACKOUT_MS;
    const emergeMs = this.reduced ? REDUCED_EMERGE_MS : EMERGE_MS;
    const showCardAt = pullMs + blackoutMs + (this.reduced ? 250 : CARD_AFTER_BLACKOUT_MS);

    const bg = this.bgCtx;
    const fg = this.fgCtx;
    if (!bg || !fg) return;
    bg.clearRect(0, 0, this.vw, this.vh);
    fg.clearRect(0, 0, this.vw, this.vh);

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
      this.consoleShown(true);
    }

    const postMs = elapsed - (pullMs + blackoutMs);
    const emergeP = Math.min(1, postMs / emergeMs);

    this.renderReplayColumns(bg, dt, now, emergeP);
    if (emergeP < 1) {
      this.renderWhiteEmergence(bg, emergeP);
    }
    this.stepAndRenderProps(fg, dt, emergeP);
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
    // The stack is an expected absence when it's switched off or hidden: the rings then fade in where they form.
    const shown = stack && stack.blocks.length > 0 && stack.blocks[0]!.getBoundingClientRect().width > 0 ? stack : null;
    // The HUD cards: the bar's three groups fly separately (the bar itself is just their frame), plus any open panel.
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
   * Blooms from a pinpoint glare at `(cx, cy)` into a full white screen, then smoothly dissolves into the living background.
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

    // Dissolve smoothly from pure white into the living replay background
    const fade = 1 - Math.pow((p - 0.28) / 0.72, 1.35);
    ctx.fillStyle = `rgba(255, 255, 255, ${clamp(fade, 0, 1).toFixed(3)})`;
    ctx.fillRect(0, 0, this.vw, this.vh);
  }

  /** Act 3–4 Background: tilted columns emerging from the singularity, replaying real layer screens + enlarged authentic prompt boxes. */
  private renderReplayColumns(ctx: CanvasRenderingContext2D, dt: number, now: number, emergeP: number) {
    ctx.fillStyle = '#07060d';
    ctx.fillRect(0, 0, this.vw, this.vh);

    const { x: cx, y: cy } = this.originPoint();
    // Emerge smoothly outward from the singularity point (0.08 -> 1.0)
    const zoom = this.reduced ? 1 : 0.08 + 0.92 * (1 - Math.pow(1 - emergeP, 2.8));
    const colAlpha = this.reduced ? emergeP : clamp((emergeP - 0.14) / 0.55, 0, 1);

    ctx.save();
    ctx.globalAlpha = colAlpha;
    if (zoom < 0.999) {
      ctx.translate(cx, cy);
      ctx.scale(zoom, zoom);
      ctx.translate(-cx, -cy);
    }

    const tSec = now / 1000;
    for (const col of this.columns) {
      if (!this.reduced) col.offset += col.dir * col.speed * dt;
      const step = col.cardH + col.gap;
      const totalH = step * col.clips.length;
      const wrapped = ((col.offset % totalH) + totalH) % totalH;

      ctx.save();
      ctx.translate(col.x, cy);
      ctx.rotate(col.angle);

      const halfDiag = Math.hypot(this.vw, this.vh) * 0.7;
      const startIdx = Math.floor((-halfDiag - wrapped) / step) - 1;
      const endIdx = Math.ceil((halfDiag - wrapped) / step) + 1;

      for (let idx = startIdx; idx <= endIdx; idx++) {
        const y = idx * step + wrapped;
        if (y + col.cardH < -halfDiag || y > halfDiag) continue;
        const clipIdx = ((idx % col.clips.length) + col.clips.length) % col.clips.length;
        const clip = col.clips[clipIdx]!;
        this.drawReplayClip(ctx, -col.width / 2, y, col.width, col.cardH, clip, tSec + col.phase + clipIdx * 1.37);
      }

      ctx.restore();
    }

    // Soft center darkening so the Victory Card stays legible over the vibrant replay wall (cached per viewport/origin)
    const vigKey = `${this.vw}|${this.vh}|${Math.round(cx)}|${Math.round(cy)}`;
    if (!this.cachedVig || this.cachedVigKey !== vigKey) {
      const vig = ctx.createRadialGradient(cx, cy, Math.min(this.vw, this.vh) * 0.16, cx, cy, Math.max(this.vw, this.vh) * 0.74);
      vig.addColorStop(0, 'rgba(7, 6, 13, 0.54)');
      vig.addColorStop(1, 'rgba(7, 6, 13, 0.22)');
      this.cachedVig = vig;
      this.cachedVigKey = vigKey;
    }
    ctx.fillStyle = this.cachedVig;
    ctx.fillRect(0, 0, this.vw, this.vh);
    ctx.restore();
  }

  /**
   * One replay clip: renders the real miniature screen for that round's layer (background + architectural setpiece,
   * no entities) with an enlarged, authentic in-game prompt box styled to that layer's console form in front of it,
   * re-typing the real answer and flashing/popping the tier score.
   */
  private drawReplayClip(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    clip: SingularityClip,
    cycleT: number,
  ) {
    const layerId: LayerId = clip.layer ?? 'kernel';
    const form: FormId = LAYER_ART[layerId].form;
    const accent = clip.tier ? TIER_ACCENT[clip.tier] : '#ff5f7a';

    // 4.2s loop: 0..2.1s typing, 2.1..3.5s score pop + flash, 3.5..4.2s settle
    const c = ((cycleT % 4.2) + 4.2) % 4.2;
    const typing = !this.reduced && c < 2.1;
    const scored = this.reduced || c >= 2.1;
    const flash = !this.reduced && c >= 2.1 && c < 2.55 ? 1 - (c - 2.1) / 0.45 : 0;

    // 1. Full miniature screen render of the layer's background + setpiece (crisp pixel art, no entities)
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    const thumb = this.layerThumbs.get(layerId);
    if (thumb) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(thumb, 0, 0, thumb.width, thumb.height, x, y, w, h);
    } else {
      ctx.fillStyle = '#0f0d18';
      ctx.fillRect(x, y, w, h);
    }

    // Subtle dark scrim over the setpiece backdrop so the enlarged in-game prompt box pops cleanly
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.fillRect(x, y, w, h);

    // 2. Enlarged authentic in-game prompt box scaled to fit prominently in front of the setpiece
    const padX = Math.max(8, Math.round(w * 0.06));
    const boxW = w - padX * 2;
    const boxH = Math.round(h * 0.64);
    const boxX = x + padX;
    const boxY = y + h - boxH - Math.max(7, Math.round(h * 0.08));

    this.drawFormPromptBox(ctx, boxX, boxY, boxW, boxH, form, clip, accent, typing, scored, flash, c, cycleT);

    // Outer frame border of the screen clip
    ctx.strokeStyle = scored && flash > 0 ? accent : 'rgba(0, 0, 0, 0.85)';
    ctx.lineWidth = scored && flash > 0 ? 2 : 1.5;
    ctx.strokeRect(x + 0.75, y + 0.75, w - 1.5, h - 1.5);
    ctx.restore();
  }

  /** Draw the enlarged prompt box in the exact visual idiom of `form` (`gui`, `repl`, `shell`, `serial`, `bios`, `hyper`, `smm`, `raw`). */
  private drawFormPromptBox(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    form: FormId,
    clip: SingularityClip,
    accent: string,
    typing: boolean,
    scored: boolean,
    flash: number,
    c: number,
    cycleT: number,
  ) {
    // Palette per console form (mirrors src/style.css console[data-form=...])
    let bg = 'rgba(16, 14, 22, 0.96)';
    let border = '#34303f';
    let promptCol = '#ffb000';
    let caretCol = '#ffb000';
    let inkCol = '#ebe6d6';
    let wdCol = '#ffb000';
    let inputBg: string | null = null;
    let inputInk = inkCol;

    switch (form) {
      case 'gui':
        bg = '#d4d0c8';
        border = '#808080';
        promptCol = '#16141c';
        caretCol = '#16141c';
        inkCol = '#16141c';
        inputBg = '#ffffff';
        inputInk = '#16141c';
        break;
      case 'repl':
        promptCol = '#f5d76e';
        caretCol = '#7ec8e3';
        break;
      case 'shell':
        bg = 'rgba(4, 10, 6, 0.96)';
        promptCol = '#7ee0a1';
        caretCol = '#ebe6d6';
        break;
      case 'serial':
        bg = 'rgba(12, 9, 4, 0.96)';
        promptCol = '#ffb000';
        caretCol = '#8a7344';
        break;
      case 'bios':
        bg = '#0000aa';
        border = '#aaaaaa';
        promptCol = '#ffffff';
        caretCol = '#ffffff';
        inkCol = '#ffffff';
        inputBg = '#aaaaaa';
        inputInk = '#0000aa';
        break;
      case 'hyper':
        bg = 'rgba(2, 14, 6, 0.97)';
        border = '#1ea046';
        promptCol = '#8cff9c';
        caretCol = '#3fae5e';
        break;
      case 'smm':
        bg = 'rgba(12, 12, 12, 0.97)';
        border = '#828282';
        promptCol = '#f0f0f0';
        caretCol = '#9a9a9a';
        wdCol = '#bebebe';
        break;
      case 'raw':
        bg = '#000000';
        border = '#e8eeff';
        promptCol = '#e8eeff';
        caretCol = '#e8eeff';
        wdCol = '#e8eeff';
        break;
    }

    // Hard drop shadow + panel fill
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(x + 3, y + 3, w, h);
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);

    // Score flash tint inside the prompt box
    if (flash > 0) {
      ctx.save();
      ctx.globalAlpha *= flash * 0.26;
      ctx.fillStyle = accent;
      ctx.fillRect(x, y, w, h);
      ctx.restore();
    }

    // Form borders (BIOS double frame, GUI bevel, Debugger chrome bezel)
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = scored && flash > 0 ? accent : border;
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
    if (form === 'bios') {
      ctx.strokeStyle = '#aaaaaa';
      ctx.strokeRect(x + 4, y + 4, w - 8, h - 8);
    }

    let topY = y + 2;

    // GUI classic blue titlebar with [x] button
    if (form === 'gui') {
      const tbH = 11;
      ctx.fillStyle = '#1d3f8f';
      ctx.fillRect(x + 2, topY, w - 4, tbH);
      ctx.fillStyle = '#d4d0c8';
      ctx.fillRect(x + w - 12, topY + 2, 8, 7);
      ctx.fillStyle = '#16141c';
      ctx.font = '7px "Silkscreen", monospace';
      ctx.fillText('x', x + w - 10, topY + 8);
      topY += tbH;
    }

    // Watchdog progress strip
    const wdRatio = typing ? Math.max(0.08, 1 - c / 2.25) : 0;
    ctx.fillStyle = form === 'bios' ? '#000055' : form === 'gui' ? '#808080' : '#000000';
    ctx.fillRect(x + 2, topY, w - 4, 3);
    if (wdRatio > 0) {
      ctx.fillStyle = wdCol;
      ctx.fillRect(x + 2, topY, (w - 4) * wdRatio, 3);
    }
    topY += 5;

    // Prompt line
    const innerPad = form === 'bios' ? 8 : 6;
    const promptSize = Math.max(10, Math.round(h * 0.2));
    ctx.font = `${promptSize}px "VT323", monospace`;
    ctx.fillStyle = promptCol;
    const maxPromptChars = Math.max(12, Math.floor((w - innerPad * 2) / (promptSize * 0.52)));
    const promptText = clip.prompt.length > maxPromptChars ? `${clip.prompt.slice(0, maxPromptChars - 1)}…` : clip.prompt;
    ctx.fillText(promptText, x + innerPad, topY + promptSize);

    // Input line (re-typing the real answer in the layer's exact caret idiom)
    const inputY = topY + promptSize + 5;
    const inputH = Math.max(14, Math.round(h * 0.27));
    const caret = FORMS[form].caret();
    const fullAns = clip.timedOut ? 'TIMEOUT' : clip.answer;
    const shownLen = typing ? Math.max(1, Math.floor((c / 2.0) * fullAns.length)) : fullAns.length;
    const typed = fullAns.slice(0, shownLen);
    const blink = typing && form !== 'smm' && Math.floor(cycleT * 6) % 2 === 0 ? '▌' : '';

    if (inputBg) {
      const boxInputW = form === 'gui' ? w - innerPad * 2 - 22 : w - innerPad * 2;
      ctx.fillStyle = inputBg;
      ctx.fillRect(x + innerPad, inputY, boxInputW, inputH);
      if (form === 'gui') {
        // Classic GUI "OK" button on the right
        ctx.fillStyle = '#d4d0c8';
        ctx.fillRect(x + innerPad + boxInputW + 3, inputY, 19, inputH);
        ctx.strokeStyle = '#404040';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + innerPad + boxInputW + 3.5, inputY + 0.5, 18, inputH - 1);
        ctx.fillStyle = '#16141c';
        ctx.font = '7px "Silkscreen", monospace';
        ctx.fillText('OK', x + innerPad + boxInputW + 5, inputY + inputH - 4);
      }
    } else {
      // Bottom input rule for terminal/shell/serial/raw/repl forms
      ctx.fillStyle = form === 'raw' ? '#e8eeff' : '#34303f';
      ctx.fillRect(x + innerPad, inputY + inputH, w - innerPad * 2, 1.5);
    }

    const ansSize = Math.max(11, Math.round(h * 0.22));
    ctx.font = `${ansSize}px "VT323", monospace`;
    const prefix = caret ? `${caret} ` : '';
    const suffix = form === 'bios' ? ' ]' : '';
    const maxAnsChars = Math.max(10, Math.floor((w - innerPad * 2 - (form === 'gui' ? 24 : 4)) / (ansSize * 0.5)));
    const startX = x + innerPad + (inputBg ? 3 : 0);
    const baseY = inputY + inputH - 3;
    let curX = startX;
    if (prefix) {
      ctx.fillStyle = inputBg ? inputInk : caretCol;
      ctx.fillText(prefix, curX, baseY);
      curX += ctx.measureText(prefix).width;
    }
    const bodyLine = `${typed}${blink}${suffix}`.slice(0, Math.max(4, maxAnsChars - prefix.length));
    ctx.fillStyle = clip.timedOut ? '#ff5f7a' : inputBg ? inputInk : inkCol;
    ctx.fillText(bodyLine, curX, baseY);

    // Score + tier readout at bottom of prompt box (pops in when scored)
    if (scored) {
      const popLift = !this.reduced && c < 2.5 ? Math.round((1 - (c - 2.1) / 0.4) * 3) : 0;
      const footY = y + h - 5 - popLift;
      ctx.font = '8px "Silkscreen", monospace';
      // Keep legibility on light GUI / bright BIOS panels
      if (form === 'gui' || form === 'bios') {
        ctx.fillStyle = '#16141c';
        ctx.fillRect(x + innerPad - 1, footY - 8, w - innerPad * 2 + 2, 10);
      }
      ctx.fillStyle = accent;
      const tierLabel = clip.tier ? TIERS[clip.tier].name : 'Time’s up';
      const rightLabel = clip.timedOut ? '+0' : `+${clip.pushed}`;
      const maxTierChars = Math.max(8, Math.floor((w - innerPad * 2 - 28) / 5.5));
      ctx.fillText(tierLabel.slice(0, maxTierChars), x + innerPad, footY);
      const rw = ctx.measureText(rightLabel).width;
      ctx.fillText(rightLabel, x + w - innerPad - rw, footY);
    }
  }

  /** Act 3–4 Foreground: crisp pixel props bouncing off each other, screen edges, and the Victory Card's perimeter. */
  private stepAndRenderProps(ctx: CanvasRenderingContext2D, dt: number, emergeP: number) {
    const pad = 8;
    // Poll card bounding rect at most 4x/sec instead of forcing a 60Hz layout read every frame.
    if (this.lastAt - this.cardRectAt >= 250) {
      this.cachedCardRect = this.opts?.cardRect() ?? null;
      this.cardRectAt = this.lastAt;
    }
    const rawCard = this.cachedCardRect;
    const card =
      rawCard && rawCard.width > 20 && rawCard.height > 20
        ? {
            left: toCss(rawCard.left) - 10,
            right: toCss(rawCard.right) + 10,
            top: toCss(rawCard.top) - 10,
            bottom: toCss(rawCard.bottom) + 10,
          }
        : null;

    const settling = emergeP >= 0.7;

    // 1. Integrate velocities with gentle drag after initial burst
    for (const pr of this.props) {
      pr.alpha = Math.min(1, pr.alpha + dt * 3.5);
      if (this.reduced) {
        pr.x = clamp(pr.x + pr.vx * dt * 0.25, pad + pr.r, Math.max(pad + pr.r, this.vw - pad - pr.r));
        pr.y = clamp(pr.y + pr.vy * dt * 0.25, pad + pr.r, Math.max(pad + pr.r, this.vh - pad - pr.r));
        pr.vx *= 0.85;
        pr.vy *= 0.85;
        continue;
      }

      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      pr.rot += pr.vrot * dt;

      const spd = Math.hypot(pr.vx, pr.vy);
      if (settling && spd > 92) {
        const damp = Math.exp(-dt * 2.4);
        pr.vx *= damp;
        pr.vy *= damp;
      } else if (settling && spd < 34 && spd > 0.1) {
        const boost = 1 + dt * 0.8;
        pr.vx *= boost;
        pr.vy *= boost;
      }
    }

    // 2. Pairwise elastic circle-circle prop collisions FIRST (before boundary & card clamping)
    if (!this.reduced) {
      for (let i = 0; i < this.props.length; i++) {
        const a = this.props[i]!;
        for (let j = i + 1; j < this.props.length; j++) {
          const b = this.props[j]!;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const minDist = a.r + b.r;
          const d2 = dx * dx + dy * dy;
          if (d2 >= minDist * minDist || d2 < 0.001) continue;
          const dist = Math.sqrt(d2);
          const nx = dx / dist;
          const ny = dy / dist;
          const overlap = (minDist - dist) * 0.5;
          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;

          const rvx = b.vx - a.vx;
          const rvy = b.vy - a.vy;
          const vn = rvx * nx + rvy * ny;
          if (vn < 0) {
            const imp = -0.94 * vn;
            a.vx -= imp * nx;
            a.vy -= imp * ny;
            b.vx += imp * nx;
            b.vy += imp * ny;
            if (settling && Math.abs(vn) > 25) {
              const pan = (((a.x + b.x) * 0.5) / Math.max(1, this.vw)) * 2 - 1;
              sound.singularityBounce(pan, Math.min(1, Math.abs(vn) / 150));
            }
          }
        }
      }
    }

    // 3. Victory Card perimeter bounce + viewport edge clamping (with viewport-clearance filtering for narrow mobile screens)
    if (!this.reduced) {
      for (const pr of this.props) {
        const spd = Math.hypot(pr.vx, pr.vy);
        let bounced = false;

        if (card) {
          const closestX = clamp(pr.x, card.left, card.right);
          const closestY = clamp(pr.y, card.top, card.bottom);
          const dx = pr.x - closestX;
          const dy = pr.y - closestY;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < pr.r * pr.r) {
            if (dist2 < 0.01) {
              // Inside the card rect: only consider perimeter edges that have enough room inside the viewport.
              const candidates: { edge: 'l' | 'r' | 't' | 'b'; dist: number }[] = [];
              if (card.left - pr.r >= pad) candidates.push({ edge: 'l', dist: Math.abs(pr.x - card.left) });
              if (card.right + pr.r <= this.vw - pad) candidates.push({ edge: 'r', dist: Math.abs(card.right - pr.x) });
              if (card.top - pr.r >= pad) candidates.push({ edge: 't', dist: Math.abs(pr.y - card.top) });
              if (card.bottom + pr.r <= this.vh - pad) candidates.push({ edge: 'b', dist: Math.abs(card.bottom - pr.y) });
              if (candidates.length > 0) {
                candidates.sort((a, b) => a.dist - b.dist);
                const best = candidates[0]!.edge;
                if (best === 'l') {
                  pr.x = card.left - pr.r;
                  pr.vx = -Math.max(48, Math.abs(pr.vx));
                } else if (best === 'r') {
                  pr.x = card.right + pr.r;
                  pr.vx = Math.max(48, Math.abs(pr.vx));
                } else if (best === 't') {
                  pr.y = card.top - pr.r;
                  pr.vy = -Math.max(48, Math.abs(pr.vy));
                } else {
                  pr.y = card.bottom + pr.r;
                  pr.vy = Math.max(48, Math.abs(pr.vy));
                }
              }
            } else {
              const dist = Math.sqrt(dist2);
              const nx = dx / dist;
              const ny = dy / dist;
              const pushX = closestX + nx * pr.r;
              const pushY = closestY + ny * pr.r;
              // Only push out if destination stays within viewport bounds (prevents narrow-mobile pinching)
              if (pushX - pr.r >= pad && pushX + pr.r <= this.vw - pad && pushY - pr.r >= pad && pushY + pr.r <= this.vh - pad) {
                pr.x = pushX;
                pr.y = pushY;
              }
              const dot = pr.vx * nx + pr.vy * ny;
              if (dot < 0) {
                pr.vx -= 1.9 * dot * nx;
                pr.vy -= 1.9 * dot * ny;
                bounced = true;
              }
            }
          }
        }

        if (pr.x - pr.r < pad) {
          pr.x = pad + pr.r;
          pr.vx = Math.abs(pr.vx) * 0.92;
          bounced = true;
        } else if (pr.x + pr.r > this.vw - pad) {
          pr.x = Math.max(pad + pr.r, this.vw - pad - pr.r);
          pr.vx = -Math.abs(pr.vx) * 0.92;
          bounced = true;
        }
        if (pr.y - pr.r < pad) {
          pr.y = pad + pr.r;
          pr.vy = Math.abs(pr.vy) * 0.92;
          bounced = true;
        } else if (pr.y + pr.r > this.vh - pad) {
          pr.y = Math.max(pad + pr.r, this.vh - pad - pr.r);
          pr.vy = -Math.abs(pr.vy) * 0.92;
          bounced = true;
        }

        if (bounced && settling) {
          const pan = (pr.x / Math.max(1, this.vw)) * 2 - 1;
          sound.singularityBounce(pan, Math.min(1, spd / 160));
        }
      }
    }

    // 4. Draw crisp pixel props in foreground
    ctx.imageSmoothingEnabled = false;
    for (const pr of this.props) {
      if (pr.alpha <= 0.01) continue;
      ctx.save();
      ctx.globalAlpha = pr.alpha;
      ctx.translate(Math.round(pr.x), Math.round(pr.y));
      ctx.rotate(pr.rot);
      ctx.drawImage(pr.img, Math.round(-pr.w / 2), Math.round(-pr.h / 2), pr.w, pr.h);
      ctx.restore();
    }
  }
}
