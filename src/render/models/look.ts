import { AmbientLight, Box3, DirectionalLight, Group, InstancedMesh, type Material, Mesh, type Object3D, OrthographicCamera, Plane, Scene, Texture, Vector3, WebGLRenderer } from 'three';
import { enforce } from '#src/core/enforce';
import type { Model, View } from './files';
import look from './look.json';
import { Missing } from './missing';
import { lampsOf, outline } from './studio';
import { softstep } from '#src/math/scalar';

/**
 * Draws the packed models the way their stills were drawn (scripts/world/models.mjs, look.json): same lamps, same camera, one dark
 * pixel of outline. The picture is wider than a still's, at the same units to a pixel and about the same middle, so that
 * a model has room to turn and its first picture still lies exactly on its still. The still's corner lies a multiple of 8 pixels in,
 * because see-through paint is a pattern of the picture's own pixels (4 x 4). Reached only by import(): it brings three.js.
 */

/** How far a model has to be turned from its front, or tilted from its still's height, before it is as small as it gets, in radians. */
const EASE = 0.6;
const eased = (angle: number): number => softstep(Math.abs(angle) / EASE);
/** How large a model is drawn, turned and tilted this far: smaller where it would not fit (Model.fit). */
export function sizeAt(turned: number, tilted: number, [side, tilt]: readonly [side: number, tilt: number]): number {
  const round = Math.atan2(Math.sin(turned), Math.cos(turned));
  return (1 - (1 - side) * eased(round)) * (1 - (1 - tilt) * eased(tilted));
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
    const { geometry, material } = q as Partial<Mesh>; // lines and sprites have them too
    if (q instanceof InstancedMesh) q.dispose();
    geometry?.dispose();
    for (const m of material ? [material].flat() : []) {
      for (const v of Object.values(m)) if (v instanceof Texture) v.dispose();
      m.dispose();
    }
  });
}

function canvas2d(w: number, h: number): CanvasRenderingContext2D {
  const g = Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d', { willReadFrequently: true });
  if (!g) throw new Missing('graphics', 'models: no 2D canvas');
  return g;
}

export class ModelLook {
  private readonly gl: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new OrthographicCamera();
  private lamps = new Group();
  /** Where the picture is read back from the graphics card and given its outline. */
  private readonly pixels: CanvasRenderingContext2D;
  /** The same at the still's size, for a model's own effects. */
  private readonly small = canvas2d(look.picture.w, look.picture.h);
  private model: Model | null = null;
  private middle = new Vector3();
  /** The moment the model stands at. */
  private moment: number | null = null;

  /** `whole`: how large the picture is; `zoom`: its pixels to one of a still's. Only reach.mjs, which measures how much room the models take, asks for others. */
  constructor(private readonly whole: { w: number; h: number } = look.canvas, private readonly zoom = 1) {
    const { w, h } = whole, canvas = document.createElement('canvas');
    // asked for here, because three.js would shout about a missing WebGL, which is no fault
    const context = canvas.getContext('webgl2', { alpha: true, antialias: false });
    if (!context) throw new Missing('graphics', 'models: no WebGL');
    if (context.isContextLost()) throw new Missing('graphics', 'models: the browser gave a WebGL context that was lost already');
    this.gl = new WebGLRenderer({ canvas, context, alpha: true, antialias: false });
    this.gl.setClearColor(0, 0);
    this.pixels = canvas2d(w, h);
  }

  /** The graphics card took its context away: nothing more can be drawn with this one. */
  get lost(): boolean {
    return this.gl.getContext().isContextLost();
  }

  /** Draws `m`, seen from yaw and pitch, at a moment of its motion. `into` is as large as look.json's canvas. */
  draw(m: Model, yaw: number, pitch: number, seconds: number, into: CanvasRenderingContext2D): void {
    if (m !== this.model) this.take(m);
    if (seconds !== this.moment) m.tick?.(seconds); // what most of a dear one's time goes on: turned by hand, it stands at one moment
    this.moment = seconds;
    const { w, h } = this.size(m), { view } = m, turned = yaw - view.yaw;
    const units = (view.half * 2) / look.picture.h / sizeAt(turned, pitch - view.pitch, m.fit ?? [1, 1]) / this.zoom, dir = towards(yaw, pitch);
    Object.assign(this.camera, { left: (-units * w) / 2, right: (units * w) / 2, top: (units * h) / 2, bottom: (-units * h) / 2, near: look.camera.near, far: look.camera.far });
    this.camera.updateProjectionMatrix();
    this.camera.position.copy(dir).multiplyScalar(look.camera.away).add(this.middle);
    this.camera.lookAt(this.middle);
    this.lamps.rotation.y = turned; // the lamps stay with the eye
    this.gl.render(this.scene, this.camera);
    this.pixels.clearRect(0, 0, w, h);
    this.pixels.drawImage(this.gl.domElement, 0, 0);
    const picture = this.pixels.getImageData(0, 0, w, h);
    outline(picture, look);
    if (!m.post) return into.putImageData(picture, 0, 0);
    this.small.putImageData(picture, 0, 0);
    into.clearRect(0, 0, this.whole.w, this.whole.h);
    into.drawImage(m.post(this.small.canvas, seconds), (this.whole.w - w) / 2, (this.whole.h - h) / 2);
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
    this.moment = m.at;
    m.object.updateMatrixWorld(true);
    this.middle = middleOf(m.object, m.view);
    const { keep, light } = m.view;
    const box = keep === undefined ? null : new Box3().setFromObject(m.object);
    this.gl.clippingPlanes = box && keep ? [new Plane(new Vector3(0, -1, 0), box.min.y + keep * (box.max.y - box.min.y))] : [];
    this.scene.remove(this.lamps);
    this.scene.add((this.lamps = lampsOf({ Group, DirectionalLight, AmbientLight }, look, light)));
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
