import { enforce } from '#src/core/enforce';
import { ENDLESS_LAYERS, type Layer } from '#src/core/layers';
import { quantizeRow } from './palettes';
import { get2d, type Surface } from './surface';

type CrossFx = 'tear' | 'mirror' | 'freeze' | 'onebit';
const CROSS_FX: Record<string, CrossFx> = {
  syscall: 'tear',
  'VM exit': 'mirror',
  SMI: 'freeze',
  ME: 'onebit',
  // Endless-only boundaries.
  render: 'tear',
  parse: 'tear',
  compile: 'tear',
  dlopen: 'tear',
  vfs_read: 'tear',
  filemap_read: 'tear',
  submit_bio: 'tear',
  'schedule()': 'tear',
  IRQ: 'tear',
  DMA: 'tear',
  ACPI: 'tear',
  IPC: 'tear',
  M1: 'tear',
  '13.5nm': 'tear',
  '1.1eV': 'tear',
  virtio: 'mirror',
  EPT: 'mirror',
  TSEG: 'freeze',
  AMT: 'onebit',
  HECI: 'onebit',
  MSROM: 'onebit',
  'μop': 'onebit',
  posedge: 'onebit',
  'kT ln 2': 'onebit',
};
for (const l of ENDLESS_LAYERS) if (l.boundary) enforce(CROSS_FX[l.boundary], `no crossing effect for boundary '${l.boundary}'`);
const CROSS_MS: Record<CrossFx, number> = { tear: 380, mirror: 650, freeze: 420, onebit: 520 };

/** What falling through a layer's edge does to the whole picture (never under reduced motion): the screen tears, or one of the boundary's own effects plays. */
export class CrossingFx {
  private playing: { fx: CrossFx; start: number } | undefined;
  private tear = { until: 0, strength: 0 };
  /** The frame before a freeze, which holds. */
  private readonly shot = document.createElement('canvas');

  /** The screen has another size. */
  resize() {
    if (this.shot.width > 0 || this.shot.height > 0) this.shot.width = this.shot.height = 0; // sized when its effect runs
  }

  /** Into or out of `layer`, whichever is the deeper; `last` is the picture as it was last shown. */
  begin(layer: Layer, now: number, last: HTMLCanvasElement) {
    const fx = layer.boundary ? CROSS_FX[layer.boundary] : undefined;
    if (layer.boundary) enforce(fx, `no crossing effect for boundary '${layer.boundary}'`);
    if (fx === 'tear' || fx === undefined) {
      this.tear = { until: now + CROSS_MS.tear, strength: fx ? 1 : 0.5 };
      return;
    }
    this.playing = { fx, start: now };
    if (fx !== 'freeze') return;
    if (this.shot.width !== last.width || this.shot.height !== last.height) {
      this.shot.width = last.width;
      this.shot.height = last.height;
    }
    get2d(this.shot).drawImage(last, 0, 0);
  }

  stop() {
    this.playing = undefined;
    this.tear.until = 0;
  }

  /** `cursorY`: the row it spreads from; `entering`: the room plays an entrance of its own, and that is effect enough. */
  draw({ canvas, ctx, scratch, scratchCtx, W, H }: Surface, now: number, o: { reduced: boolean; cursorY: number; entering: boolean }) {
    if (now < this.tear.until) {
      scratchCtx.drawImage(canvas, 0, 0);
      const slices = 3 + Math.floor(this.tear.strength * 4);
      for (let k = 0; k < slices; k++) {
        const sy = Math.floor(Math.random() * H);
        const sh = 3 + Math.floor(Math.random() * 14);
        const dx = Math.round((Math.random() - 0.5) * 30 * this.tear.strength);
        ctx.drawImage(scratch, 0, sy, W, sh, dx, sy, W, sh);
      }
    }
    if (o.entering) this.playing = undefined;
    const cr = this.playing;
    if (!cr) return;
    const p = (now - cr.start) / CROSS_MS[cr.fx];
    if (p >= 1 || o.reduced) this.playing = undefined;
    else if (cr.fx === 'mirror') {
      // VM exit: a mirrored guest shimmers over the host and fades.
      scratchCtx.drawImage(canvas, 0, 0);
      ctx.save();
      ctx.globalAlpha = 0.4 * (1 - p);
      ctx.translate(W + Math.round(Math.sin(p * 18) * 3), 0);
      ctx.scale(-1, 1);
      ctx.drawImage(scratch, 0, 0);
      ctx.restore();
    } else if (cr.fx === 'freeze') {
      // SMI: the frame before the crossing holds, a scan line runs down it, then time resumes.
      ctx.drawImage(this.shot, 0, 0);
      ctx.fillStyle = '#f0f0f0';
      ctx.fillRect(0, Math.floor(p * H), W, 1);
    } else if (cr.fx === 'onebit') {
      // ME: 1-bit spreads out from the cursor's row and then recedes to the die below.
      const reach = Math.round(H * Math.sin(p * Math.PI));
      const y0 = Math.max(0, o.cursorY - reach);
      const y1 = Math.min(H, o.cursorY + reach);
      if (y1 > y0) {
        const img = ctx.getImageData(0, y0, W, y1 - y0);
        for (let y = 0; y < y1 - y0; y++) quantizeRow(img.data, y * W * 4, W, y0 + y, 'onebit', true);
        ctx.putImageData(img, 0, y0);
      }
    }
  }
}
