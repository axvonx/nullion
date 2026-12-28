import { type Camera, Color, HalfFloatType, Mesh, NoBlending, OrthographicCamera, type PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, type Texture, type WebGLRenderer, WebGLRenderTarget } from 'three';

/**
 * What stands still in the catalog is drawn once in 3D, lamps, shadows and all, and kept as a picture. After that a frame only lays pictures
 * side by side, which a slow phone can do.
 */

const VERTEX = 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const COPY = 'varying vec2 v; uniform sampler2D t; void main(){ gl_FragColor=texture2D(t,v); }';
/** The finish three.js gives the screen: its Neutral tone mapping, then sRGB. */
const FINISH = `varying vec2 v; uniform sampler2D t; uniform float expo;
vec3 neutral(vec3 c){ const float S=.8-.04,D=.15; c*=expo; float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<S) return c; float d=1.-S; float n=1.-d*d/(p+d-S); c*=n/p; float g=1.-1./(D*(p-n)+1.); return mix(c,vec3(n),g); }
void main(){ vec4 c=texture2D(t,v); if(c.a<=0.){ gl_FragColor=vec4(0.); return; } vec3 r=clamp(neutral(c.rgb/c.a),0.,1.);
r=mix(r*12.92,1.055*pow(max(r,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,r)); gl_FragColor=vec4(r*c.a,c.a); }`;

const plain = (fragmentShader: string, uniforms: Record<string, { value: unknown }>) =>
  new ShaderMaterial({ vertexShader: VERTEX, fragmentShader, uniforms, transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false, toneMapped: false });
const SQUARE = new PlaneGeometry(1, 1).translate(0.5, 0.5, 0);

/** A picture on the screen, placed in device pixels from the lower left. */
export class Quad {
  private readonly t = { value: null as Texture | null };
  readonly mesh = new Mesh(SQUARE, plain(COPY, { t: this.t }));

  constructor(order: number) {
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = order;
    this.mesh.visible = false;
  }

  show(t: Texture, x: number, y: number, w: number, h: number): void {
    this.t.value = t;
    this.mesh.position.set(x, y, 0);
    this.mesh.scale.set(w, h, 1);
    this.mesh.visible = true;
  }
  hide(): void {
    this.mesh.visible = false;
  }
  dispose(): void {
    this.mesh.removeFromParent();
    this.mesh.material.dispose();
  }
}

/** A camera over device pixels, for the pictures. */
export function overPixels(cam: OrthographicCamera, w: number, h: number): void {
  Object.assign(cam, { left: 0, bottom: 0, right: w, top: h });
  cam.updateProjectionMatrix();
}

export class Baker {
  private readonly rough = new Map<string, WebGLRenderTarget>();
  private readonly scene = new Scene();
  private readonly cam: Camera & OrthographicCamera = new OrthographicCamera(0, 1, 1, 0, -1, 1);
  private readonly from = { value: null as Texture | null };
  private readonly finish: ShaderMaterial;

  constructor(private readonly gl: WebGLRenderer) {
    this.finish = plain(FINISH, { t: this.from, expo: { value: gl.toneMappingExposure } });
    this.finish.blending = NoBlending;
    const all = new Mesh(SQUARE, this.finish);
    all.frustumCulled = false;
    this.scene.add(all);
  }

  target(w: number, h: number): WebGLRenderTarget {
    return new WebGLRenderTarget(w, h, { depthBuffer: false, generateMipmaps: false });
  }

  /**
   * Draws `scene` into `out`: of what `cam` sees in a view of `view.w` x `view.h` device pixels, the part that begins at x, y from the upper
   * left. `name`: the buffer it is drawn in first, one for each size there is.
   */
  shot(name: string, out: WebGLRenderTarget, scene: Scene, cam: PerspectiveCamera, view: { w: number; h: number }, x: number, y: number): void {
    const { gl } = this, { width: w, height: h } = out;
    let b = this.rough.get(name);
    if (!b) this.rough.set(name, (b = new WebGLRenderTarget(w, h, { type: HalfFloatType, samples: 4 })));
    if (b.width < w || b.height < h) b.setSize(Math.max(b.width, w), Math.max(b.height, h));
    b.viewport.set(0, 0, w, h);
    b.scissor.set(0, 0, w, h);
    b.scissorTest = true;
    const colour = gl.getClearColor(new Color()), alpha = gl.getClearAlpha();
    gl.setClearColor(0, 0);
    cam.setViewOffset(view.w, view.h, x, y, w, h);
    gl.setRenderTarget(b);
    gl.clear();
    gl.render(scene, cam);
    cam.clearViewOffset();
    this.from.value = b.texture;
    overPixels(this.cam, w / b.width, h / b.height);
    gl.setRenderTarget(out);
    gl.render(this.scene, this.cam);
    gl.setRenderTarget(null);
    gl.setClearColor(colour, alpha);
  }

  dispose(): void {
    SQUARE.dispose(); // or it would keep hold of this renderer; the next one uploads it again
    for (const b of this.rough.values()) b.dispose();
    this.finish.dispose();
  }
}
