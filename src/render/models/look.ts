import { AmbientLight, Box3, DirectionalLight, Group, InstancedMesh, type Material, Mesh, type Object3D, OrthographicCamera, Plane, Scene, Texture, Vector3, WebGLRenderer } from 'three';
import { enforce } from '../../core/enforce';
import type { Model, View } from './files';
import look from './look.json';

/**
 * Draws the packed models the way their stills were drawn (scripts/world3d/models.mjs, look.json): same lamps, same camera, one dark
 * pixel of outline. The picture is wider than a still's, at the same units to a pixel and about the same middle, so that
 * a model has room to turn and its first picture still lies exactly on its still. The still's corner lies a multiple of 8 pixels in,
 * because see-through paint is a pattern of the picture's own pixels (4 x 4). Reached only by import(): it brings three.js.
 */

/** How far a model has to be turned from its front before it is as small as it gets, in radians. */
const EASE = 0.6;
/** How large a model is drawn, turned this far from its front: smaller from the sides where it would not fit (Model.fit). */
export function sizeAt(turned: number, fit: number): number {
  const off = Math.min(1, Math.abs(Math.atan2(Math.sin(turned), Math.cos(turned))) / EASE);
  return 1 - (1 - fit) * off * off * (3 - 2 * off);
}

/** Where the eye is, seen from the thing. */
const towards = (yaw: number, pitch: number) => new Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));

/**
 * What a model turns about: the middle of its still, as deep in as the middle of what shows there. Some drawings park their hidden
 * parts far away: those do not count. The model has to stand at its still's moment.
 */
function middleOf(object: Object3D, view: View): Vector3 {
  const box = new Box3(), part = new Box3(), at = new Vector3(), dir = towards(view.yaw, view.pitch);
  const right = new Vector3(Math.cos(view.yaw), 0, -Math.sin(view.yaw)), up = dir.clone().cross(right), { w, h } = look.picture;
  object.traverseVisible((q) => {
    if (!(q instanceof Mesh) || (q.material as Material).visible === false) return;
    const holds: { boundingBox: Box3 | null; computeBoundingBox(): void } = q instanceof InstancedMesh ? q : q.geometry;
    holds.computeBoundingBox();
    part.copy(holds.boundingBox!).applyMatrix4(q.matrixWorld).getCenter(at);
    if (Math.abs(at.dot(right) - view.cx) < (view.half * w) / h && Math.abs(at.dot(up) - view.cy) < view.half) box.union(part);
  });
  enforce(!box.isEmpty(), 'models: a model with nothing in its picture');
  const deep = box.getCenter(new Vector3()).dot(dir);
  return up.multiplyScalar(view.cy).addScaledVector(right, view.cx).addScaledVector(dir, deep);
}

/** Lets go of what the graphics card holds of a model. */
function free(object: Object3D): void {
  object.traverse((q) => {
    if (q instanceof InstancedMesh) q.dispose();
    if (!(q instanceof Mesh)) return;
    q.geometry.dispose();
    for (const m of [q.material].flat() as Material[]) {
      for (const v of Object.values(m)) if (v instanceof Texture) v.dispose();
      m.dispose();
    }
  });
}

function canvas2d(w: number, h: number): CanvasRenderingContext2D {
  const g = Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d', { willReadFrequently: true });
  if (!g) throw new Error('models: no 2D canvas');
  return g;
}

export class ModelLook {
  private readonly gl: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new OrthographicCamera();
  private readonly lamps = new Group();
  /** Where the picture is read back from the graphics card and given its outline. */
  private readonly pixels: CanvasRenderingContext2D;
  private model: Model | null = null;
  private middle = new Vector3();

  /** `whole`: how large the picture is. Only reach.mjs, which measures how much room the models take, asks for another. */
  constructor(private readonly whole: { w: number; h: number } = look.canvas) {
    const { w, h } = whole, canvas = document.createElement('canvas');
    // asked for here, because three.js would shout about a missing WebGL, which is no fault
    const context = canvas.getContext('webgl2', { alpha: true, antialias: false });
    if (!context) throw new Error('models: no WebGL');
    this.gl = new WebGLRenderer({ canvas, context, alpha: true, antialias: false });
    this.gl.setClearColor(0, 0);
    this.pixels = canvas2d(w, h);
    this.scene.add(this.lamps);
  }

  /** The graphics card took its context away: nothing more can be drawn with this one. */
  get lost(): boolean {
    return this.gl.getContext().isContextLost();
  }

  /** Draws `m`, seen from yaw and pitch, at a moment of its motion. `into` is as large as look.json's canvas. */
  draw(m: Model, yaw: number, pitch: number, seconds: number, into: CanvasRenderingContext2D): void {
    if (m !== this.model) this.take(m);
    m.tick?.(seconds);
    const { w, h } = this.size(m), { view } = m, turned = yaw - view.yaw;
    const units = (view.half * 2) / look.picture.h / sizeAt(turned, m.fit ?? 1), dir = towards(yaw, pitch);
    Object.assign(this.camera, { left: (-units * w) / 2, right: (units * w) / 2, top: (units * h) / 2, bottom: (-units * h) / 2, near: look.camera.near, far: look.camera.far });
    this.camera.updateProjectionMatrix();
    this.camera.position.copy(dir).multiplyScalar(look.camera.away).add(this.middle);
    this.camera.lookAt(this.middle);
    this.lamps.rotation.y = turned; // the lamps stay with the eye
    this.gl.render(this.scene, this.camera);
    const picture = this.outlined(w, h);
    if (!m.post) return into.putImageData(picture, 0, 0);
    const middle = canvas2d(w, h);
    middle.putImageData(picture, 0, 0);
    into.clearRect(0, 0, this.whole.w, this.whole.h);
    into.drawImage(m.post(middle.canvas, seconds), (this.whole.w - w) / 2, (this.whole.h - h) / 2);
  }

  /** A model with effects of its own is drawn at the still's size, the only one they know, and keeps inside it (Model.fit). */
  private size(m: Model): { w: number; h: number } {
    return m.post ? look.picture : this.whole;
  }

  /** Puts a model before the camera, in place of the last, and settles what it turns about. */
  private take(m: Model): void {
    this.letGo();
    this.model = m;
    const { w, h } = this.size(m);
    this.gl.setSize(w, h, false);
    this.scene.add(m.object);
    m.tick?.(m.at);
    m.object.updateMatrixWorld(true);
    this.middle = middleOf(m.object, m.view);
    const { keep, light } = m.view, { key, rim, around } = look.lamps;
    const box = keep === undefined ? null : new Box3().setFromObject(m.object);
    this.gl.clippingPlanes = box && keep ? [new Plane(new Vector3(0, -1, 0), box.min.y + keep * (box.max.y - box.min.y))] : [];
    this.lamps.clear();
    for (const l of [key, rim]) {
      const lamp = new DirectionalLight(l.colour, l.strength * light);
      lamp.position.fromArray(l.at);
      this.lamps.add(lamp);
    }
    this.lamps.add(new AmbientLight(around.colour, around.strength * light));
  }

  /** What was just drawn, in whole pixels: solid, outline or nothing. */
  private outlined(w: number, h: number): ImageData {
    const { pixels } = this, solid = new Uint8Array(w * h), [r, g, b] = look.outline;
    pixels.clearRect(0, 0, w, h);
    pixels.drawImage(this.gl.domElement, 0, 0);
    const im = pixels.getImageData(0, 0, w, h), d = im.data;
    for (let i = 0; i < solid.length; i++) solid[i] = d[i * 4 + 3]! > look.solid ? 1 : 0;
    for (let y = 0, i = 0; y < h; y++)
      for (let x = 0; x < w; x++, i++) {
        const n = i * 4;
        if (solid[i]) {
          d[n + 3] = 255;
          continue;
        }
        const edge = (x > 0 && solid[i - 1]) || (x < w - 1 && solid[i + 1]) || (y > 0 && solid[i - w]) || (y < h - 1 && solid[i + w]);
        d[n] = edge ? r! : 0;
        d[n + 1] = edge ? g! : 0;
        d[n + 2] = edge ? b! : 0;
        d[n + 3] = edge ? 255 : 0;
      }
    return im;
  }

  private letGo(): void {
    if (!this.model) return;
    this.scene.remove(this.model.object);
    free(this.model.object);
    this.model = null;
  }

  dispose(): void {
    this.letGo();
    this.gl.dispose();
    this.gl.forceContextLoss();
  }
}
