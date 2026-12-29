import { reducedMotion } from '#src/looks';

/** How long an info notice stays before it fades (errors stay until closed). */
const NOTICE_INFO_MS = 6000;
const NOTICE_FADE_MS = 400;

/** The bar at the top for what the player should know: a save that could not be restored, a run resumed. */
export class Notice {
  private timer = 0;

  constructor(private readonly bar: HTMLElement, private readonly words: HTMLElement, close: HTMLElement) {
    close.addEventListener('click', () => this.hide());
  }

  hide() {
    this.bar.hidden = true;
  }

  /** Take down one that would have faded by itself; an error stays. */
  hideInfo() {
    if (!this.bar.hidden && this.bar.classList.contains('info')) this.hide();
  }

  /** A notice bar. Info ("Resumed your run") fades out by itself; an error stays until it is closed. */
  show(message: string, kind: 'info' | 'error' = 'error') {
    clearTimeout(this.timer);
    const el = this.bar;
    el.classList.toggle('info', kind === 'info');
    el.classList.remove('fading');
    this.words.textContent = message;
    el.hidden = false;
    if (kind === 'info') {
      this.timer = window.setTimeout(() => {
        el.classList.add('fading');
        this.timer = window.setTimeout(() => (el.hidden = true), reducedMotion() ? 0 : NOTICE_FADE_MS);
      }, NOTICE_INFO_MS);
    }
  }

  /** Dismiss the notice bar if it is still showing `message` (for a wait that has ended). */
  clear(message: string) {
    if (this.words.textContent !== message) return;
    clearTimeout(this.timer);
    this.bar.hidden = true;
    this.bar.classList.remove('fading');
  }
}
