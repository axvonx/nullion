import { reducedMotion } from '#src/looks';
import { jiggleClock, jiggleReach, jiggleSlow } from '#src/render/reaction-fx';
import type { ScreenFx } from '#src/render/scene';

/** How the panels move with the world: a lag behind the descent, and their half of a tier's reaction. */
export class PanelMotion {
  private lastDepth = 0;
  private lastNow = 0;
  private lag = 0;
  private lagStr = '';
  private still: boolean | undefined;
  private fxShown = '';

  /** `floats` drift with the descent; `panels` race and shake too. */
  constructor(private readonly root: HTMLElement, private readonly floats: readonly HTMLElement[], private readonly panels: readonly HTMLElement[]) {}

  /**
   * Panels float: a CSS bob, plus a lag that follows the scene's speed so they drift with the descent
   * and ease back when it stops. Static under reduced motion.
   */
  follow(now: number, depth: number, fx: ScreenFx | undefined) {
    const still = reducedMotion();
    if (still !== this.still) {
      this.still = still;
      this.root.classList.toggle('still', still);
    }
    const dt = this.lastNow ? Math.min(0.1, (now - this.lastNow) / 1000) : 0;
    const v = dt > 0 ? (depth - this.lastDepth) / dt : 0;
    this.lastNow = now;
    this.lastDepth = depth;
    const locked = still || !!fx?.freeze || !!fx?.hang;
    const want = locked ? 0 : Math.max(-10, Math.min(10, -v * 0.9));
    const next = this.lag + (want - this.lag) * (1 - Math.exp(-dt * 4));
    if (Math.abs(next - this.lag) > 0.05 || (locked && this.lag !== 0)) {
      this.lag = locked ? 0 : next;
      const nextStr = Math.abs(this.lag) < 0.05 ? '' : `0 ${this.lag.toFixed(1)}px`;
      if (nextStr !== this.lagStr) {
        this.lagStr = nextStr;
        for (const el of this.floats) el.style.translate = nextStr;
      }
    }
  }

  /** The floating UI's half of a tier reaction: freeze, hang grey, invert or tint, and racing/shaking panels + screen. */
  react(now: number, fx: ScreenFx) {
    const key = `${fx.freeze}|${fx.hang}|${fx.flip}`;
    if (key !== this.fxShown) {
      this.fxShown = key;
      this.root.classList.toggle('freeze', fx.freeze);
      this.root.classList.toggle('hang', fx.hang);
      this.root.classList.toggle('flip', fx.flip === 'invert');
      this.root.classList.toggle('tint', fx.flip === 'tint');
    }
    // High-intensity jiggle (WOMM's buildup) shakes the entire viewport so everything trembles right before the freeze.
    if (fx.jiggle > 1.05) {
      const amp = (fx.jiggle - 1.05) * 4.5;
      const sx = Math.round(Math.sin(now / 23) * amp);
      const sy = Math.round(Math.cos(now / 29) * amp * 0.8);
      this.root.style.transform = `translate(${sx}px, ${sy}px)`;
    } else if (this.root.style.transform) {
      this.root.style.transform = '';
    }
    this.panels.forEach((el, i) => {
      if (fx.jiggle <= 0) {
        if (el.style.translate !== this.lagStr) el.style.translate = this.lagStr;
        return;
      }
      const slow = jiggleSlow(fx.jiggle);
      const reach = jiggleReach(fx.jiggle);
      const t = jiggleClock(now, fx.jiggle);
      const dx = Math.round(Math.sin(t / (41 * slow) + i * 2.1) * 3 * reach);
      const dy = Math.round(Math.cos(t / (49 * slow) + i * 1.3) * 2 * reach);
      el.style.translate = `${dx}px ${(this.lag + dy).toFixed(1)}px`;
    });
  }
}
