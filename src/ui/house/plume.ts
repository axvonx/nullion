import { sheet, type Pen } from './canvas';
import { valueNoise, weave } from '#src/math/noise';
import { clamp01, softRamp } from '#src/math/scalar';

/** The smoke's own pace: it changes this often, in seconds, so it stays drawn. */
const BEAT = 0.09;

/** Chimney smoke at the house's own scale: fat rolling puffs that swell, lean with the wind and thin out, lit from the left. */
export class Plume {
  readonly w: number;
  readonly h: number;
  private readonly c: HTMLCanvasElement;
  private readonly g: Pen;
  private readonly im: ImageData;
  private next = -1;

  constructor(private readonly scale: number) {
    this.w = Math.round(24 * scale);
    this.h = Math.round(18 * scale);
    [this.c, this.g] = sheet(this.w, this.h);
    this.im = this.g.createImageData(this.w, this.h);
  }

  at(t: number): HTMLCanvasElement {
    if (t < this.next) return this.c;
    this.next = t + BEAT;
    const { w, h, scale: S } = this;
    const P = this.im.data;
    for (let y = 0, z = 0; y < h; y++) {
      const up = (h - y) / S;
      const f = up / 18;
      const mid = 3.2 + up * 0.34 + up * up * 0.02 + Math.sin(up * 0.5 - t * 0.5) * 0.7 * Math.min(1, up / 4);
      const wide = 1.25 + 2.3 * softRamp(0, 8, up) + up * 0.12;
      for (let x = 0; x < w; x++, z += 4) {
        const u = (x / S - mid) / wide;
        if (Math.abs(u) > 1.3) {
          P[z + 3] = 0;
          continue;
        }
        const v = up - t * 0.75;
        const n = valueNoise((x / S) * 0.42 + 40, v * 0.42 + 900, 171) * 0.62 + valueNoise((x / S) * 1.1 + 7, v * 1.1 + 700, 172) * 0.26 + valueNoise((x / S) * 2.6, v * 2.6 + 500, 173) * 0.12;
        const a = softRamp(0.12, 0.62, 0.95 - Math.abs(u) * 0.85 + (n - 0.5) * (0.7 + 0.9 * softRamp(1, 8, up))) * (1 - softRamp(0.45, 1, f + (n - 0.5) * 0.3)) * 0.94;
        const b = weave(x, y);
        const q = Math.floor(clamp01(0.56 - u * 0.36 + (n - 0.5) * 1.7 - 0.1 * f) * 4 + b) / 4;
        P[z] = 92 + 128 * q;
        P[z + 1] = 80 + 106 * q;
        P[z + 2] = 104 + 80 * q;
        P[z + 3] = (Math.floor(a * 3 + b) / 3) * 236;
      }
    }
    this.g.putImageData(this.im, 0, 0);
    return this.c;
  }
}
