import type { Scene } from '#src/render/scene';
import { toCss } from '#src/pixel/ui-scale';
import { TitleLogo } from './title-logo';
import { titlePlace } from './title-place';

/** The title over the world: the wordmark above the live cursor's brackets, the start card under them. */
export class TitleScreen {
  readonly logo = new TitleLogo();
  /** It is up (once left, it takes a moment to fade). */
  open = false;
  private timer = 0;

  /** `left`: it has just been left. */
  constructor(
    private readonly root: HTMLElement,
    private readonly els: { screen: HTMLElement; head: HTMLElement; start: HTMLElement },
    private readonly scene: () => Scene | undefined,
    private readonly left: () => void,
  ) {
    els.head.append(this.logo.canvas);
  }

  show() {
    clearTimeout(this.timer);
    const el = this.els.screen;
    this.place();
    el.classList.remove('out');
    el.hidden = false;
    this.root.classList.add('on-title');
    if (!this.open) {
      this.open = true;
      this.logo.start();
      this.els.start.focus({ preventScroll: true });
    }
  }

  hide() {
    this.root.classList.remove('on-title');
    if (!this.open) {
      this.els.screen.hidden = true;
      return;
    }
    this.open = false;
    this.logo.stop();
    this.left();
    const el = this.els.screen;
    el.classList.add('out');
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => {
      el.hidden = true;
      el.classList.remove('out');
    }, 220);
  }

  /** Frame the live cursor's bracket mark between the pixel wordmark above and the CTA below. */
  place() {
    const scene = this.scene();
    if (!scene) return;
    const mark = scene.markCss();
    const logo = this.els.screen.querySelector<HTMLElement>('.title-logo')!.offsetHeight;
    const { logoBottom, footTop } = titlePlace(toCss(window.innerWidth || 1280), toCss(window.innerHeight || 800), mark, logo);
    const st = this.els.screen.style;
    st.setProperty('--logo-bottom', `${logoBottom}px`);
    st.setProperty('--foot-top', `${footTop}px`);
  }
}
