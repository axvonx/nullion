/**
 * Smooth scrolling for a pixel-art world. The world is drawn at a whole-pixel camera (`camY`, so every frame stays
 * crisp) and the canvas element is slid by the leftover fraction (`subPx`, 0..1 scene px) on the compositor, so the
 * camera's motion is continuous instead of stepping a whole scene pixel (2-8 screen px) at irregular intervals.
 *
 * Landing on a pixel: the camera's rest position (`restRaw`, the target depth's world y minus the cursor row) is rarely
 * a whole number. The path is bent by a correction that starts at whatever was applied when the target was set (so
 * nothing jumps) and blends, by how far the camera has travelled toward the target, into the one that rounds the rest
 * position to a whole pixel. At rest the camera sits exactly on a pixel and `subPx` is 0.
 */
export class SubPixelCamera {
  private target = NaN;
  private fromCam = 0;
  private fromCorr = 0;
  private corr = 0;

  /**
   * One frame. `cam` and `target` are depths (the camera's and where it is headed); `raw` is the camera's exact world y
   * at the screen top, `restRaw` that value with the camera at `target`.
   */
  place(cam: number, target: number, raw: number, restRaw: number): { camY: number; subPx: number } {
    if (target !== this.target) {
      this.target = target;
      this.fromCam = cam;
      this.fromCorr = this.corr;
    }
    const span = target - this.fromCam;
    const s = span === 0 ? 1 : Math.max(0, Math.min(1, (cam - this.fromCam) / span));
    this.corr = this.fromCorr * (1 - s) + (Math.round(restRaw) - restRaw) * s;
    const exact = raw + this.corr;
    const camY = Math.floor(exact + 1e-6);
    const sub = exact - camY;
    return { camY, subPx: sub < 1e-3 ? 0 : Math.min(sub, 1) };
  }
}
