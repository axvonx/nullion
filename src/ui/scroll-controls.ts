import type { ModeRules } from '#src/core/modes';
import type { Scene } from '#src/render/scene';

/** Scroll-only mode: free movement through the whole stack by wheel, touch and keys, without answers. */
export class ScrollControls {
  private target = 0;

  constructor(private readonly scene: Scene, private readonly on: () => boolean, private readonly rules: () => ModeRules) {
    window.addEventListener(
      'wheel',
      (ev) => {
        if (!this.on() || ev.target instanceof HTMLInputElement || ev.target instanceof HTMLSelectElement) return;
        // Panels scroll themselves, as does anything marked `data-own-scroll` (the debug menu and rail: production code
        // never names debug classes, which the deploy's leak check enforces).
        if (ev.target instanceof Element && ev.target.closest('.panel, [data-own-scroll], .cc, .ui-modal-backdrop')) return;
        ev.preventDefault();
        const mult = ev.shiftKey ? 3 : 1;
        this.nudge((ev.deltaY / this.rules().scroll.wheelDivisor) * mult);
      },
      { passive: false },
    );
    // Touch-drag scrolling for scroll-only mode on phones and tablets.
    let touchY = 0;
    let touchActive = false;
    window.addEventListener(
      'touchstart',
      (ev) => {
        if (!this.on() || ev.touches.length !== 1) {
          touchActive = false;
          return;
        }
        const target = ev.target;
        if (
          target instanceof Element &&
          target.closest('.panel, [data-own-scroll], .cc, .ui-modal-backdrop, .layer-stack, .bar, input, select, button, a')
        ) {
          touchActive = false;
          return;
        }
        touchY = ev.touches[0]!.clientY;
        touchActive = true;
      },
      { passive: true },
    );
    window.addEventListener(
      'touchmove',
      (ev) => {
        if (!touchActive || !this.on() || ev.touches.length !== 1) return;
        const y = ev.touches[0]!.clientY;
        const dy = touchY - y;
        touchY = y;
        if (Math.abs(dy) < 0.5) return;
        ev.preventDefault();
        this.nudge(dy / (this.rules().scroll.wheelDivisor * 0.6));
      },
      { passive: false },
    );
    const endTouchScroll = () => {
      touchActive = false;
    };
    window.addEventListener('touchend', endTouchScroll, { passive: true });
    window.addEventListener('touchcancel', endTouchScroll, { passive: true });
  }

  private nudge(d: number) {
    const rules = this.rules();
    const cap = rules.maxDepth + rules.scroll.capExtra;
    // Accumulate on this.target so rapid wheel/trackpad flicks aren't swallowed by camera smoothing
    if (Math.abs(this.target - this.scene.displayDepth) > rules.scroll.snapGap) {
      this.target = this.scene.displayDepth;
    }
    this.target = Math.min(cap, Math.max(0, this.target + d));
    this.scene.setTarget(this.target);
  }

  key(ev: KeyboardEvent) {
    if (!this.on() || ev.target instanceof HTMLInputElement || ev.target instanceof HTMLSelectElement) return;
    const rules = this.rules();
    if (ev.key === 'Home') {
      ev.preventDefault();
      this.target = 0;
      this.scene.setTarget(0);
      return;
    }
    if (ev.key === 'End') {
      ev.preventDefault();
      this.target = rules.maxDepth;
      this.scene.setTarget(this.target);
      return;
    }
    const step = {
      ArrowDown: rules.scroll.arrowStep,
      ArrowUp: -rules.scroll.arrowStep,
      PageDown: rules.scroll.pageStep,
      PageUp: -rules.scroll.pageStep,
    }[ev.key];
    if (step === undefined) return;
    ev.preventDefault();
    this.nudge(step);
  }
}
