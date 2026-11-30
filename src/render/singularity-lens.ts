/**
 * Act 1 of the Landauer finale, "lens" look: the camera pulls back until the whole Endless stack is visible as bands,
 * then the Landauer point gains mass and swallows it.
 *
 * The physics is deliberately simple:
 * - a point-mass lens (`β = θ − θE²/θ`): the stack bends into arcs and a mirrored counter-image around the hole;
 * - a shadow disc (`0.72 θE`) edged by a thin photon ring, with light reddening and dimming near it;
 * - a radial drain + swirl whose pull falls off with distance (`r0 / (r + r0)`), so nearby content is stretched
 *   radially and squeezed sideways (spaghettification) and spirals in.
 *
 * Everything runs in scene pixels (the game's own pixel grid): at p = 0 the frame is the live scene, pixel for pixel.
 * `lensFrame` is the whole timeline as a pure function, so the shader and the HUD-panel infall read the same numbers.
 */

/** Phase boundaries of the 0..1 pull: zoom out to the whole stack, then mass grows, then the swallow. */
export const LENS_PHASES = { zoomEnd: 0.3, massEnd: 0.78 } as const;

/** Scene px from the top of the Landauer band down to the circle's center (`landauer.ts`: `bandTop + 386`). */
export const LANDAUER_DROP = 386;

/** Where the zoomed-out frame puts the hole and the top of the stack, as fractions of screen height. */
const HOLE_Y_OUT = 0.74;
const TOP_Y_OUT = 0.05;
/** Within the swallow: until this point the stack spirals into a steady hole; after it, the shadow rushes out (we fall in). */
const FALL_IN = 0.7;

export interface LensGeom {
  /** Screen size in scene px. */
  sw: number;
  sh: number;
  /** The hole (Landauer circle center) on the live screen, in scene px. World coords equal screen coords at p = 0. */
  hx: number;
  hy: number;
  /** Bands above Landauer, each `bandW` world px tall, stacked upward from `hy - LANDAUER_DROP`. */
  bands: number;
  bandW: number;
}

export interface LensFrame {
  /** World px per screen px. */
  scale: number;
  /** Hole on screen, scene px. */
  holeX: number;
  holeY: number;
  /** Einstein radius and shadow radius on screen, scene px. */
  thetaE: number;
  shadowR: number;
  /** Strength of the inward drain and the swirl (radians at the hole). */
  drain: number;
  swirl: number;
  /** Opacity of the live-screen snapshot over the baked stack. */
  snapAlpha: number;
  /** Opacity of the one-pixel mark at the point while it has no mass yet. */
  mark: number;
  /** Top edge of the stack, world px. */
  stackTop: number;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function stackTopOf(g: LensGeom): number {
  return g.hy - LANDAUER_DROP - g.bands * g.bandW;
}

export function lensFrame(p: number, g: LensGeom): LensFrame {
  const { zoomEnd, massEnd } = LENS_PHASES;
  const zRaw = clamp01(p / zoomEnd);
  const z = easeInOut(zRaw);
  const m = easeInOut(clamp01((p - zoomEnd) / (massEnd - zoomEnd)));
  const w = clamp01((p - massEnd) / (1 - massEnd));

  const stackTop = stackTopOf(g);
  // Fully zoomed out: stack top at TOP_Y_OUT, hole at HOLE_Y_OUT.
  const s1 = (g.hy - stackTop) / ((HOLE_Y_OUT - TOP_Y_OUT) * g.sh);
  // The swallow splits in two: the stack spirals in (it shrinks toward the hole), then the shadow rushes out.
  const spiral = clamp01(w / FALL_IN);
  const fallIn = clamp01((w - FALL_IN) / (1 - FALL_IN));
  // Log-space zoom (constant apparent speed), a slow recession while the mass grows, then the stack draining
  // ~2.5× smaller into the hole.
  const scale = Math.exp(z * Math.log(s1) + 0.9 * spiral * spiral) * (1 + 0.2 * m);

  const holeYOut = g.hy + (HOLE_Y_OUT * g.sh - g.hy) * z;
  const center = easeInOut(spiral);
  const holeX = g.hx + (g.sw / 2 - g.hx) * center;
  const holeY = holeYOut + (g.sh / 2 - holeYOut) * center;

  // Corner distance from the screen center, where the hole ends up.
  const reach = Math.hypot(g.sw, g.sh) / 2;
  const thetaE = 0.14 * g.sh * m + 0.08 * g.sh * spiral + (reach / 0.72) * 1.1 * Math.pow(fallIn, 3);
  const shadowR = 0.72 * thetaE;

  return {
    scale,
    holeX,
    holeY,
    thetaE,
    shadowR,
    drain: 0.5 * m + 0.5 * spiral,
    swirl: 1.1 * m + 3.5 * spiral * spiral,
    snapAlpha: 1 - smooth(0.05, 0.45, zRaw),
    mark: smooth(0.3, 0.9, zRaw) * (1 - smooth(0, 0.25, m)),
    stackTop,
  };
}

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_snap;
uniform sampler2D u_stack;
uniform vec2 u_res;
uniform vec2 u_hole;
uniform vec2 u_holeW;
uniform float u_scale;
uniform float u_thetaE;
uniform float u_shadowR;
uniform float u_drain;
uniform float u_swirl;
uniform float u_r0;
uniform float u_snapA;
uniform float u_mark;
uniform float u_stackTop;
uniform float u_bandW;
uniform float u_bands;
uniform float u_bandTex;
uniform float u_texH;
uniform float u_tileW;
uniform vec3 u_accent;

vec3 sampleWorld(vec2 w) {
  vec3 col = vec3(0.0);
  float k = (w.y - u_stackTop) / u_bandW;
  if (k >= 0.0 && k < u_bands) {
    // u is left unwrapped: REPEAT wraps it and mip selection stays seamless.
    col = texture2D(u_stack, vec2(w.x / u_tileW, k * u_bandTex / u_texH)).rgb;
  }
  if (u_snapA > 0.0) {
    vec2 su = w / u_res;
    if (su.x >= 0.0 && su.x <= 1.0 && su.y >= 0.0 && su.y <= 1.0) {
      col = mix(col, texture2D(u_snap, su).rgb, u_snapA);
    }
  }
  return col;
}

void main() {
  vec2 q = floor(v_uv * u_res) + 0.5;
  vec2 d = q - u_hole;
  float r = length(d);
  if (r < u_shadowR) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  // Point-mass lens: inside the Einstein ring the image flips (the counter-image).
  vec2 d1 = u_thetaE > 0.0 ? d * (1.0 - (u_thetaE * u_thetaE) / max(r * r, 1e-4)) : d;
  // Drain + swirl, strongest at the hole: radial stretch beats sideways stretch, so things spaghettify.
  float fall = u_r0 / (length(d1) + u_r0);
  float a = u_swirl * fall;
  float c = cos(a);
  float s = sin(a);
  vec2 d2 = vec2(c * d1.x - s * d1.y, s * d1.x + c * d1.y) * exp(u_drain * fall);
  vec3 col = sampleWorld(u_holeW + d2 * u_scale);

  if (u_shadowR > 0.5) {
    // Light climbing out of the well reddens and dims.
    float lift = smoothstep(u_shadowR, u_shadowR * 1.4 + 3.0, r);
    col *= mix(vec3(0.85, 0.4, 0.3), vec3(1.0), lift);
    // Photon ring hugging the shadow.
    float ring = 1.0 - step(1.0, abs(r - u_shadowR - 1.0));
    col = mix(col, u_accent, ring * 0.85);
  }
  // Before it has mass, the point is a single lit pixel.
  if (r < 1.0) col = mix(col, vec3(1.0), u_mark);
  gl_FragColor = vec4(col, 1.0);
}
`;

const UNIFORMS = [
  'u_res', 'u_hole', 'u_holeW', 'u_scale', 'u_thetaE', 'u_shadowR', 'u_drain', 'u_swirl', 'u_r0', 'u_snapA',
  'u_mark', 'u_stackTop', 'u_bandW', 'u_bands', 'u_bandTex', 'u_texH', 'u_tileW', 'u_accent',
] as const;
type UniformName = (typeof UNIFORMS)[number];

/** The baked stack texture: `bands` bands of `bandTex` texels, top-down, in a power-of-two canvas (so it mipmaps). */
export interface StackTexture {
  canvas: HTMLCanvasElement;
  bands: number;
  bandTex: number;
}

/** Lens renderer at scene resolution. `create` returns null only when WebGL is unavailable (an expected condition). */
export class LensWarpGL {
  readonly canvas: HTMLCanvasElement;
  private readonly loc: Record<UniformName, WebGLUniformLocation | null>;

  private constructor(
    canvas: HTMLCanvasElement,
    private readonly gl: WebGLRenderingContext,
    private readonly prog: WebGLProgram,
    private readonly buf: WebGLBuffer,
    private readonly texes: WebGLTexture[],
    private readonly geom: LensGeom,
    private readonly stack: StackTexture,
  ) {
    this.canvas = canvas;
    this.loc = Object.fromEntries(UNIFORMS.map((n) => [n, gl.getUniformLocation(prog, n)])) as Record<UniformName, WebGLUniformLocation | null>;
  }

  static create(snap: HTMLCanvasElement, stack: StackTexture, geom: LensGeom): LensWarpGL | null {
    const canvas = document.createElement('canvas');
    canvas.width = geom.sw;
    canvas.height = geom.sh;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true }) as WebGLRenderingContext | null;
    if (!gl || typeof gl.createShader !== 'function') return null;

    const compile = (type: number, src: string): WebGLShader => {
      const sh = gl.createShader(type);
      if (!sh) throw new Error('singularity lens: createShader failed');
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(sh);
        gl.deleteShader(sh);
        throw new Error(`singularity lens: shader failed to compile: ${log}`);
      }
      return sh;
    };
    const prog = gl.createProgram();
    if (!prog) throw new Error('singularity lens: createProgram failed');
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      throw new Error(`singularity lens: program failed to link: ${gl.getProgramInfoLog(prog)}`);
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    if (!buf) throw new Error('singularity lens: createBuffer failed');
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const upload = (unit: number, img: HTMLCanvasElement, mip: boolean): WebGLTexture => {
      const tex = gl.createTexture();
      if (!tex) throw new Error('singularity lens: createTexture failed');
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      if (mip) {
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.generateMipmap(gl.TEXTURE_2D);
      } else {
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      }
      return tex;
    };
    const snapTex = upload(0, snap, false);
    const stackTex = upload(1, stack.canvas, true);
    gl.uniform1i(gl.getUniformLocation(prog, 'u_snap'), 0);
    gl.uniform1i(gl.getUniformLocation(prog, 'u_stack'), 1);
    gl.viewport(0, 0, geom.sw, geom.sh);
    return new LensWarpGL(canvas, gl, prog, buf, [snapTex, stackTex], geom, stack);
  }

  render(f: LensFrame) {
    const { gl, loc, geom, stack } = this;
    gl.useProgram(this.prog);
    gl.uniform2f(loc.u_res, geom.sw, geom.sh);
    gl.uniform2f(loc.u_hole, f.holeX, f.holeY);
    gl.uniform2f(loc.u_holeW, geom.hx, geom.hy);
    gl.uniform1f(loc.u_scale, f.scale);
    gl.uniform1f(loc.u_thetaE, f.thetaE);
    gl.uniform1f(loc.u_shadowR, f.shadowR);
    gl.uniform1f(loc.u_drain, f.drain);
    gl.uniform1f(loc.u_swirl, f.swirl);
    gl.uniform1f(loc.u_r0, geom.sh * 0.25);
    gl.uniform1f(loc.u_snapA, f.snapAlpha);
    gl.uniform1f(loc.u_mark, f.mark);
    gl.uniform1f(loc.u_stackTop, f.stackTop);
    gl.uniform1f(loc.u_bandW, geom.bandW);
    gl.uniform1f(loc.u_bands, geom.bands);
    gl.uniform1f(loc.u_bandTex, stack.bandTex);
    gl.uniform1f(loc.u_texH, stack.canvas.height);
    // Square texels: a tile is as many world px wide as the texture is texels wide, at the band's world/texel ratio.
    gl.uniform1f(loc.u_tileW, (stack.canvas.width * geom.bandW) / stack.bandTex);
    gl.uniform3f(loc.u_accent, 156 / 255, 224 / 255, 1);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  dispose() {
    const gl = this.gl;
    for (const t of this.texes) gl.deleteTexture(t);
    gl.deleteBuffer(this.buf);
    gl.deleteProgram(this.prog);
  }
}
