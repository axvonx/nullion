import { enforce } from '#src/core/enforce';
import { ENDLESS_LAYERS, type LayerId } from '#src/core/layers';
import { clamp01 } from '#src/core/math';
import { LAYER_ART } from '#src/layers/index';
import { HOLE_SHARE, RING_SHARE, SLOTS, STEP_S, fallenAt, lettering, roomsAt, wordBand, wordsAt, wordsSpeed, type Fallen } from './motion';
import { CORNERS, RAYS, SCREEN } from './shaders';

/**
 * Endless's last screen, behind its card: the rooms of the whole stack come out of the Landauer hole as rings, for ever,
 * and the run's last words lie painted on the hole's disc. Rays are bent and traced once per size; the rest is one
 * triangle a frame. Where that can't be drawn (no WebGL 2, no float textures, graphics taken away) a picture of it stands in.
 */
const BASE = `${import.meta.env.BASE_URL}ending/`;
/** A room's square picture (scripts/world3d/ending.mjs). */
export const roomPicture = (id: LayerId, side: 1024 | 1536): string => `${BASE}${id}-${side}.webp`;

/** The hole is the Landauer room: the rings are the ones above it. */
const ROOMS = ENDLESS_LAYERS.filter((l) => l.id !== 'landauer');
/** The part of the picture the disc can reach, in hole radii: left, bottom, width, height. */
const BOX = [-4.75, -3.2, 9.5, 6.2] as const;
/** Under reduced motion the screen stands still at this second: the words at the front, nothing falling. */
const STILL_AT = 6;
/** A room that arrives late comes up over this long. */
const FADE_MS = 450;
/** Frames slower than this on average, over SLOW_FRAMES of them, and it is drawn coarser. */
const SLOW_MS = 25;
const SLOW_FRAMES = 45;
const COARSEST = 0.5;

const texSide = (): 1024 | 1536 => (Math.min(window.innerWidth, window.innerHeight) < 500 ? 1024 : 1536);
const farOf = (w: number, h: number, rh: number) => Math.ceil(Math.log((Math.hypot(w / 2, h / 2) * 1.5) / rh / 2.6) / -Math.log(RING_SHARE));
const radius = (w: number, h: number) => Math.min(h * HOLE_SHARE.height, w * HOLE_SHARE.width);

/** Room pictures at hand or on their way. One that failed is asked for again when its ring next comes up. */
class Pictures {
  private readonly held = new Map<number, Promise<ImageBitmap>>();
  constructor(private readonly side: 1024 | 1536) {}
  get(room: number): Promise<ImageBitmap> {
    const had = this.held.get(room);
    if (had) return had;
    const p = (async () => {
      const r = await fetch(roomPicture(ROOMS[room]!.id, this.side));
      if (!r.ok) throw new Error(`ending: ${ROOMS[room]!.id}: ${r.status}`);
      return createImageBitmap(await r.blob());
    })();
    this.held.set(room, p);
    p.catch(() => this.held.delete(room));
    return p;
  }
  /** Let a picture go: it is on the graphics chip, or no longer wanted. */
  drop(room: number) {
    const p = this.held.get(room);
    this.held.delete(room);
    p?.then((b) => b.close(), () => {});
  }
  clear() {
    for (const r of [...this.held.keys()]) this.drop(r);
  }
}

interface Screen {
  gl: WebGL2RenderingContext;
  prog: WebGLProgram;
  rays: WebGLProgram;
  at: (name: string) => WebGLUniformLocation | null;
  band: { from: number; to: number; arc: number };
  traced: { w: number; tex: WebGLTexture[]; frame: WebGLFramebuffer } | null;
}

function program(gl: WebGL2RenderingContext, frag: string): WebGLProgram {
  const p = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, CORNERS], [gl.FRAGMENT_SHADER, frag]] as const) {
    const s = gl.createShader(type);
    if (!s) throw new Error('ending: no shader');
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(`ending: ${gl.getShaderInfoLog(s) ?? 'a shader did not compile'}`);
    gl.attachShader(p, s);
    gl.deleteShader(s);
  }
  gl.bindAttribLocation(p, 0, 'p');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`ending: ${gl.getProgramInfoLog(p) ?? 'a program did not link'}`);
  return p;
}

export class Ending {
  private canvas: HTMLCanvasElement | null = null;
  private standing: HTMLImageElement | null = null;
  private screen: Screen | null = null;
  private pics: Pictures;
  private side = texSide();
  private host: HTMLElement | null = null;
  private words = '';
  private began = 0;
  private last = 0;
  /** Backing pixels per screen pixel, before `coarse`. */
  private coarse = 1;
  private slow = { ms: 0, n: 0 };
  private rh = 0;
  private dirty = true;
  private shown = true;
  /** What lies in each slot: the room, and when its picture came (ms; 0: not yet). */
  private readonly slots = Array.from({ length: SLOTS }, () => ({ room: -1, came: 0 }));

  constructor(private readonly still: boolean) {
    this.pics = new Pictures(this.side);
  }

  /** Have the first rooms' pictures on their way (while the pull plays). */
  fetchAhead() {
    const w = window.innerWidth, h = window.innerHeight;
    for (const { room } of roomsAt(this.still ? STILL_AT : 0, ROOMS.length, farOf(w, h, radius(w, h)))) void this.pics.get(room).catch(() => {}); // asked for again when it is needed
  }

  /** Set it up under `host`, unseen: compiling and tracing take a moment, so call it while the screen is black. */
  mount(host: HTMLElement, words: string) {
    enforce(!this.host, 'ending: mounted twice');
    this.host = host;
    this.words = words;
    const c = document.createElement('canvas');
    c.className = 'sg-ending';
    c.setAttribute('aria-hidden', 'true');
    const gl = c.getContext('webgl2', { alpha: false, antialias: false });
    if (!gl || !gl.getExtension('EXT_color_buffer_float')) return this.standIn();
    this.canvas = c;
    c.addEventListener('webglcontextlost', this.lost);
    try {
      this.screen = this.build(gl);
    } catch (e) {
      // A graphics driver that refuses the shader must not cost the player their card.
      console.error(e);
      return this.standIn();
    }
    host.append(c);
    this.resize();
  }

  private readonly lost = () => this.standIn();

  /** The picture instead of the living screen. */
  private standIn() {
    this.release();
    const img = document.createElement('img');
    img.className = 'sg-ending';
    img.alt = '';
    const wide = window.innerWidth >= window.innerHeight;
    img.src = `${BASE}still-${wide ? 'wide' : 'phone'}.webp`;
    this.standing = img;
    this.show(this.shown);
    this.host?.append(img);
  }

  private build(gl: WebGL2RenderingContext): Screen {
    const prog = program(gl, SCREEN), rays = program(gl, RAYS), seen = new Map<string, WebGLUniformLocation | null>();
    const at = (n: string) => {
      if (!seen.has(n)) seen.set(n, gl.getUniformLocation(prog, n));
      return seen.get(n)!;
    };
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    // the rooms, a layer for each slot
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture());
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.floor(Math.log2(this.side)) + 1, gl.RGBA8, this.side, this.side, SLOTS);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, gl.CLAMP_TO_EDGE);
    // the words
    const { data, w, h } = lettering(this.words);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.useProgram(prog);
    for (const [i, n] of ['rooms', 'word', 'rayA', 'rayB'].entries()) gl.uniform1i(at(n), i);
    return { gl, prog, rays, at, band: wordBand(w, h), traced: null };
  }

  resize() {
    const s = this.screen, c = this.canvas;
    if (!s || !c) return;
    const k = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(window.innerWidth * k)), h = Math.max(1, Math.round(window.innerHeight * k));
    this.trace(s, radius(w, h));
    c.width = Math.max(1, Math.round(w * this.coarse));
    c.height = Math.max(1, Math.round(h * this.coarse));
    this.rh = radius(c.width, c.height);
    s.gl.viewport(0, 0, c.width, c.height);
    this.dirty = true;
  }

  /** Where every pixel's ray goes, into two float pictures: only a new size asks for it again. */
  private trace(s: Screen, rh: number) {
    const { gl } = s, w = Math.min(2400, Math.max(1, Math.round(BOX[2] * rh))), h = Math.max(1, Math.round((w * BOX[3]) / BOX[2]));
    if (s.traced?.w === w) return;
    if (s.traced) {
      s.traced.tex.forEach((t) => gl.deleteTexture(t));
      gl.deleteFramebuffer(s.traced.frame);
    }
    const frame = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    const tex = [0, 1].map((i) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE2 + i);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, w, h);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0);
      gl.bindTexture(gl.TEXTURE_2D, null); // not read while it is drawn
      return t;
    });
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    gl.useProgram(s.rays);
    gl.viewport(0, 0, w, h);
    gl.uniform4f(gl.getUniformLocation(s.rays, 'box'), ...BOX);
    gl.uniform2f(gl.getUniformLocation(s.rays, 'size'), w, h);
    gl.enable(gl.SCISSOR_TEST);
    for (let y = 0; y < h; y += 96) { // in strips, so no single draw holds the chip for long
      gl.scissor(0, y, w, 96);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.flush();
    }
    gl.disable(gl.SCISSOR_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    tex.forEach((t, i) => {
      gl.activeTexture(gl.TEXTURE2 + i);
      gl.bindTexture(gl.TEXTURE_2D, t);
    });
    gl.useProgram(s.prog);
    s.traced = { w, tex, frame };
  }

  /** Have `room` in `slot`; until its picture is there the ring is dark. */
  private put(slot: number, room: number) {
    const s = this.slots[slot]!;
    if (s.room === room) return;
    s.room = room;
    s.came = 0;
    this.pics.get(room).then(
      (b) => {
        const scr = this.screen;
        if (!scr || s.room !== room) return;
        const { gl } = scr;
        gl.activeTexture(gl.TEXTURE0);
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, slot, this.side, this.side, 1, gl.RGBA, gl.UNSIGNED_BYTE, b);
        gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
        s.came = performance.now();
        this.pics.drop(room);
        this.dirty = true;
      },
      (e: unknown) => {
        console.warn(e); // offline, say: the ring stays dark, and is asked for again next time round
      },
    );
  }

  /** The screen as it is at `now` (ms). The first call starts it. */
  draw(now: number) {
    const s = this.screen, c = this.canvas;
    if (!s || !c) return;
    if (!this.began) this.began = this.last = now;
    if (this.still && !this.dirty) return;
    this.dirty = false;
    this.pace(now);
    const { gl, at } = s, t = this.still ? STILL_AT : (now - this.began) / 1000;
    for (const { slot, room } of roomsAt(t, ROOMS.length, farOf(c.width, c.height, this.rh))) this.put(slot, room);
    const accent = new Float32Array(SLOTS * 3), ready = new Float32Array(SLOTS);
    this.slots.forEach(({ room, came }, i) => {
      if (!came) return;
      const hex = LAYER_ART[ROOMS[room]!.id].stackTheme.accent;
      for (let j = 0; j < 3; j++) accent[i * 3 + j] = parseInt(hex.slice(1 + j * 2, 3 + j * 2), 16) / 255;
      ready[i] = this.still ? 1 : clamp01((now - came) / FADE_MS);
    });
    const { bit, burst }: Fallen = this.still ? { bit: [0, 0, 1, -1], burst: [0, 0, 0, 0] } : fallenAt(t);
    const speed = this.still ? 0 : Math.abs(wordsSpeed(t)), rh = this.rh;
    gl.uniform2f(at('C'), c.width / 2 + Math.sin(t * 0.19) * rh * 0.03, c.height / 2 + Math.sin(t * 0.27) * rh * 0.03);
    gl.uniform1f(at('rh'), rh);
    gl.uniform1f(at('t'), t + 40); // the fire is well under way from the first frame
    gl.uniform1f(at('go'), (t / STEP_S) % 1);
    gl.uniform1f(at('first'), Math.floor(t / STEP_S) % SLOTS);
    gl.uniform1f(at('texR'), this.side);
    gl.uniform1f(at('off'), this.still ? 0 : wordsAt(t));
    gl.uniform1f(at('tw'), Math.min(0.09, Math.max(0, speed - 0.6) * 0.028));
    gl.uniform1f(at('heatUp'), 0.1 + 0.12 * Math.sin(t * 0.8) * Math.sin(t * 0.31) + Math.min(0.5, speed * 0.09));
    gl.uniform3fv(at('accent'), accent);
    gl.uniform1fv(at('ready'), ready);
    gl.uniform3f(at('band'), s.band.from, s.band.to, s.band.arc);
    gl.uniform4f(at('box'), ...BOX);
    gl.uniform4f(at('bit'), ...bit);
    gl.uniform4f(at('burst'), ...burst);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /** Drawn at `now` and handed out: what is on the canvas is only sure to be there until the frame is over. */
  picture(now: number): HTMLCanvasElement | HTMLImageElement | null {
    this.dirty = true;
    this.draw(now);
    return this.canvas ?? this.standing;
  }

  show(on: boolean) {
    this.shown = on; // the picture that stands in for it may come later
    for (const el of [this.canvas, this.standing]) if (el) el.style.visibility = on ? '' : 'hidden';
  }

  /** A machine that can't keep up gets fewer pixels, not fewer frames. */
  private pace(now: number) {
    const d = now - this.last;
    this.last = now;
    if (this.still || d <= 0 || d > 250) return; // a tab that was away
    this.slow.ms += d;
    if (++this.slow.n < SLOW_FRAMES) return;
    const mean = this.slow.ms / this.slow.n;
    this.slow = { ms: 0, n: 0 };
    if (mean < SLOW_MS || this.coarse <= COARSEST) return;
    this.coarse = Math.max(COARSEST, this.coarse * 0.75);
    this.resize();
  }

  private release() {
    const c = this.canvas;
    this.canvas = null;
    if (c) {
      c.removeEventListener('webglcontextlost', this.lost);
      c.remove();
    }
    this.screen?.gl.getExtension('WEBGL_lose_context')?.loseContext(); // gives its memory back at once
    this.screen = null;
    this.pics.clear();
  }

  dispose() {
    this.release();
    this.standing?.remove();
    this.standing = null;
    this.host = null;
  }
}
