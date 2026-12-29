/**
 * The door to the Nulland Void: a floating black hole, the finale's own drawn small (docs/void.md, "The hole").
 *
 * Same matter as the Landauer Limit's hole (`black-hole.ts`): its 900 disk particles at their Keplerian speeds, the
 * finale's palette (white-hot inside, orange, coral, violet at the edge), the side turning toward you brighter, a
 * streak behind each particle, and the pale-blue horizon ring, one game pixel each. What's new is the third dimension:
 * the disk is a real tilted plane in three.js whose tilt and facing sway, the first 3D the player sees. A dithered dark
 * pocket keeps the finale's palette readable on any sky, and its violet rim pulses.
 *
 * Rendering is at the game's pixel scale: a canvas of SIZE game pixels shown at `px` CSS pixels each, nearest
 * neighbour. Each hole owns one WebGL context; `destroy()` releases it (the door tears the hole down before the
 * finale and whenever it leaves the screen, docs/void.md, round 5 (4)).
 *
 * three.js is imported here and nowhere upstairs, so this module and three.js load only when a hole is shown.
 */
import {
  BufferAttribute,
  BufferGeometry,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  WebGLRenderer,
} from 'three';
import { enforce } from '#src/core/enforce';
import { DISK, HOLE, diskPoint } from './black-hole';

/** Shadow radius in game pixels, floating beside the prompt or card, and once centred by the door (the finale's is 40). */
export const R_REST = 8;
export const R_DOOR = 15;
/** How far the pocket reaches across, in R: its dithered edge at 4.5 R, then its violet rim one R beyond. */
const POCKET_REACH = 5.5;
/**
 * The hole's square canvas, in game pixels: the door's grown hole fits whole, its pocket's rim the widest part (the
 * disk reaches 3.7 R). Anything past the edge would be cut off flat, as the first build was (owner, 2026-12-16).
 */
export const SIZE = 2 * Math.ceil(R_DOOR * POCKET_REACH) + 4;

/** What the door changes as it plays; at rest the hole runs on its own defaults. */
export interface HoleState {
  /** Shadow radius, game pixels (integer). */
  R: number;
  /** Disk spin, radians per second at the inner edge. */
  spin: number;
  /** Horizon ring brightness, 0–1. */
  horizon: number;
  /** The pocket's violet rim, 0–1. */
  glow: number;
}

/** The hole at rest: the disk turns a little faster than the world's idle one, the horizon throbs (the finale's wake). */
export function restState(t: number): HoleState {
  return {
    R: R_REST,
    spin: HOLE.idleSpin * 2.2,
    horizon: 0.72 + 0.28 * Math.pow(Math.sin(t * Math.PI * 0.75), 2),
    glow: 0.75 + 0.25 * Math.sin(t * 2.1),
  };
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const POCKET = '#0c0a14';
/** The finale's disk palette (singularity-orbit.ts, drawDisk), by heat = 1 − f. */
const HOT = (heat: number): [number, number, number] =>
  heat > 0.7 ? [1, 0.945, 0.784] : heat > 0.4 ? [1, 0.69, 0.376] : heat > 0.2 ? [1, 0.478, 0.298] : [0.627, 0.353, 0.816];
/** The finale's horizon, #9ce0ff. */
const HORIZON = [0.612, 0.878, 1] as const;

export class VoidHole {
  /** The hole's two layers, pocket under disk; the owner positions it with `place`. */
  readonly el: HTMLDivElement;
  /** Its shadow on the ground (hidden by the door). */
  readonly shadow: HTMLCanvasElement;
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly cam = new PerspectiveCamera(20, 1, 1, 2000);
  private readonly sphere: Mesh;
  private readonly pos: Float32Array;
  private readonly col: Float32Array;
  private readonly disk: BufferGeometry;
  private readonly ring: Points;
  private readonly ringMat: ShaderMaterial;
  private readonly halo: CanvasRenderingContext2D;
  private ringR = -1;
  private phase = 0;
  private destroyed = false;

  constructor(private readonly px: number) {
    enforce(px > 0, `VoidHole: pixel scale ${px}`);
    this.el = document.createElement('div');
    this.el.className = 'void-hole';
    const halo = document.createElement('canvas');
    halo.width = halo.height = SIZE;
    const hctx = halo.getContext('2d');
    enforce(hctx !== null, 'VoidHole: no 2D context for the pocket');
    this.halo = hctx;

    this.renderer = new WebGLRenderer({ antialias: false, alpha: true });
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(SIZE, SIZE, false);
    for (const c of [halo, this.renderer.domElement]) {
      c.style.cssText = `position:absolute;left:0;top:0;width:${SIZE * px}px;height:${SIZE * px}px;image-rendering:pixelated;`;
      this.el.append(c);
    }

    this.sphere = new Mesh(new SphereGeometry(1, 32, 16), new MeshBasicMaterial({ color: 0x000000 }));
    this.scene.add(this.sphere);

    // The disk: each particle and its streak, colours with their own alpha (one pixel each).
    const n = DISK.length * 2;
    this.pos = new Float32Array(n * 3);
    this.col = new Float32Array(n * 4);
    this.disk = new BufferGeometry();
    this.disk.setAttribute('position', new BufferAttribute(this.pos, 3));
    this.disk.setAttribute('c', new BufferAttribute(this.col, 4));
    const pointMat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: 'attribute vec4 c; varying vec4 vc; void main(){ vc=c; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_PointSize=1.0; }',
      fragmentShader: 'varying vec4 vc; void main(){ gl_FragColor=vc; }',
    });
    this.scene.add(new Points(this.disk, pointMat));

    // The horizon: a ring of pixels just outside the shadow, always facing the camera (the finale's drawCore).
    this.ringMat = new ShaderMaterial({
      transparent: true,
      depthTest: false,
      uniforms: { a: { value: 1 } },
      vertexShader: 'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_PointSize=1.0; }',
      fragmentShader: `uniform float a; void main(){ gl_FragColor=vec4(${HORIZON.join(',')},a); }`,
    });
    this.ring = new Points(new BufferGeometry(), this.ringMat);
    this.scene.add(this.ring);

    // The shadow under the floating hole: a dithered ellipse.
    this.shadow = document.createElement('canvas');
    this.shadow.className = 'void-hole-shadow';
    this.shadow.width = 40;
    this.shadow.height = 8;
    const s = this.shadow.getContext('2d');
    enforce(s !== null, 'VoidHole: no 2D context for the shadow');
    s.fillStyle = 'rgba(16,8,32,0.55)';
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 40; x++) {
        const d = Math.hypot((x + 0.5 - 20) / 20, (y + 0.5 - 4) / 4);
        if (d < 1 && (1 - d) * 1.4 > BAYER[(y & 3) * 4 + (x & 3)]!) s.fillRect(x, y, 1, 1);
      }
    this.shadow.style.cssText = `position:absolute;left:0;top:0;width:${40 * px}px;height:${8 * px}px;image-rendering:pixelated;`;
  }

  /** CSS size of the hole's box (its centre is the hole's centre). */
  get cssSize(): number {
    return SIZE * this.px;
  }

  /** Put the hole's centre at (x, y) CSS px, snapped to the game's pixel grid, and its shadow `drop` CSS px below. */
  place(x: number, y: number, drop: number | null) {
    const snap = (v: number) => Math.round(v / this.px) * this.px;
    const half = (SIZE / 2) * this.px;
    this.el.style.translate = `${snap(x) - half}px ${snap(y) - half}px`;
    this.shadow.hidden = drop === null;
    if (drop !== null) this.shadow.style.translate = `${snap(x - 20 * this.px)}px ${snap(y + drop)}px`;
  }

  /** Draw one frame: `t` seconds since the hole appeared, `dt` since the last frame. */
  draw(t: number, dt: number, st: HoleState) {
    enforce(!this.destroyed, 'VoidHole.draw after destroy');
    enforce(Number.isInteger(st.R) && st.R > 0 && st.R <= R_DOOR, `VoidHole: radius ${st.R} (1–${R_DOOR})`);
    this.phase += dt * st.spin;
    this.drawPocket(st.R, st.glow);
    // The camera sways, so the disk's tilt and its bright side change: about the finale's 30° tilt, ±5°.
    const el = Math.asin(HOLE.tilt) + 0.09 * Math.sin(t * 0.7);
    const az = 0.28 * Math.sin(t * 0.43);
    const D = 400;
    // Perspective at this distance, scaled so one unit lands on one pixel at the centre.
    this.cam.fov = (2 * Math.atan(SIZE / 2 / D) * 180) / Math.PI;
    this.cam.updateProjectionMatrix();
    this.cam.position.set(Math.sin(az) * Math.cos(el) * D, Math.sin(el) * D, Math.cos(az) * Math.cos(el) * D);
    this.cam.up.set(0.06 * Math.sin(t * 0.5), 1, 0);
    this.cam.lookAt(0, 0, 0);
    this.sphere.scale.setScalar(st.R);
    this.setRing(st.R);
    this.ring.quaternion.copy(this.cam.quaternion);
    this.ringMat.uniforms.a!.value = st.horizon;
    const { pos, col } = this;
    for (let i = 0; i < DISK.length; i++) {
      const p = DISK[i]!;
      const { r, a } = diskPoint(p, st.R, this.phase);
      const heat = 1 - p.f;
      const h = HOT(heat);
      const alpha = Math.min(1, (0.55 + 0.45 * -Math.cos(a - az)) * (0.4 + 0.6 * heat));
      for (let s = 0; s < 2; s++) {
        const aa = s ? a - 0.05 : a;
        const j = i * 2 + s;
        pos[j * 3] = r * Math.cos(aa);
        pos[j * 3 + 1] = 0;
        pos[j * 3 + 2] = r * Math.sin(aa);
        col[j * 4] = h[0];
        col[j * 4 + 1] = h[1];
        col[j * 4 + 2] = h[2];
        col[j * 4 + 3] = s ? alpha * 0.6 : alpha;
      }
    }
    this.disk.attributes.position!.needsUpdate = true;
    this.disk.attributes.c!.needsUpdate = true;
    this.renderer.render(this.scene, this.cam);
  }

  /** Release everything, the WebGL context included. */
  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.disk.dispose();
    this.ring.geometry.dispose();
    this.el.remove();
    this.shadow.remove();
  }

  private setRing(R: number) {
    if (this.ringR === R) return;
    this.ringR = R;
    const rr = R + 1;
    const steps = Math.ceil(rr * 6.5);
    const p = new Float32Array(steps * 3);
    for (let k = 0; k < steps; k++) {
      const a = (k * Math.PI * 2) / steps;
      p[k * 3] = Math.cos(a) * rr;
      p[k * 3 + 1] = Math.sin(a) * rr;
    }
    this.ring.geometry.dispose();
    this.ring.geometry = new BufferGeometry();
    this.ring.geometry.setAttribute('position', new BufferAttribute(p, 3));
  }

  /** The pocket of the finale's dark, dithered at its edge, with a violet rim that pulses with `glow`. */
  private drawPocket(R: number, glow: number) {
    const g = this.halo;
    g.clearRect(0, 0, SIZE, SIZE);
    const c = SIZE / 2;
    const solid = R * 3.3;
    const edge = R * (POCKET_REACH - 1);
    for (let y = 0; y < SIZE; y++)
      for (let x = 0; x < SIZE; x++) {
        const d = Math.hypot(x + 0.5 - c, (y + 0.5 - c) / 0.66);
        if (d > edge + R) continue;
        const b = BAYER[(y & 3) * 4 + (x & 3)]!;
        const dark = d < solid ? 1 : 1 - (d - solid) / (edge - solid);
        if (dark > b) {
          g.fillStyle = POCKET;
          g.fillRect(x, y, 1, 1);
          continue;
        }
        const rim = Math.max(0, 1 - Math.abs(d - edge) / (R * 0.9)) * glow;
        if (rim * 0.85 > b) {
          g.fillStyle = rim > 0.7 ? '#c08af0' : '#7a4ab0';
          g.fillRect(x, y, 1, 1);
        }
      }
  }
}
