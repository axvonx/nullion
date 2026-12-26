import { text } from '../../text';
import { make } from './dom';
import { buzz } from './wheel';

/**
 * The letters down the side of a drawer. There are too many to press one by one on a phone, so together they are one slider: a finger runs
 * along it, and the letter under the finger is shown large beside it.
 */
export class LetterStrip {
  readonly el = make('div', 'mn-strip');
  /** The letter under the finger, large. */
  readonly large = make('div', 'mn-letter');
  private letters: readonly string[] = [];
  private at = 0;
  private finger: number | null = null;

  /** `pick`: the finger or a key came to the letter with this number. */
  constructor(private readonly pick: (i: number) => void) {
    const { el, large } = this;
    el.tabIndex = 0;
    el.setAttribute('role', 'slider');
    el.setAttribute('aria-orientation', 'vertical');
    el.setAttribute('aria-label', text('cabinet.strip.label'));
    el.setAttribute('aria-valuemin', '0');
    large.setAttribute('aria-hidden', 'true');
    large.hidden = true;
    el.addEventListener('pointerdown', (e) => {
      if (this.finger !== null || e.button !== 0) return;
      this.finger = e.pointerId;
      el.setPointerCapture(e.pointerId);
      this.to(this.under(e));
      large.hidden = false;
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.finger) return;
      const i = this.under(e);
      if (i === this.at) return;
      buzz();
      this.to(i);
    });
    for (const gone of ['pointerup', 'pointercancel', 'lostpointercapture'] as const)
      el.addEventListener(gone, (e) => {
        if (e.pointerId !== this.finger) return;
        this.finger = null;
        large.hidden = true;
      });
    el.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const last = this.letters.length - 1, i = { ArrowDown: this.at + 1, ArrowRight: this.at + 1, ArrowUp: this.at - 1, ArrowLeft: this.at - 1, Home: 0, End: last }[e.key];
      if (i === undefined) return;
      e.preventDefault(); // the page's own keys wait
      e.stopPropagation();
      this.to(Math.min(last, Math.max(0, i)));
    });
  }

  /** The letters there are; one or none is no strip. */
  set(letters: readonly string[]): void {
    this.el.hidden = letters.length < 2;
    if (letters.join() !== this.letters.join()) this.el.replaceChildren(...letters.map((l) => make('span', '', l)));
    this.letters = letters;
    this.el.setAttribute('aria-valuemax', String(Math.max(0, letters.length - 1)));
    this.show(Math.min(this.at, Math.max(0, letters.length - 1)));
  }

  /** The cards were scrolled to this letter. One the finger is on stays: the last few may not reach the top. */
  mark(i: number): void {
    if (this.finger === null) this.show(i);
  }

  private to(i: number): void {
    this.show(i);
    this.pick(i);
  }

  private show(i: number): void {
    this.el.children[this.at]?.classList.remove('is-on');
    this.at = i;
    const l = this.letters[i];
    if (l === undefined) return;
    this.el.children[i]!.classList.add('is-on');
    this.el.setAttribute('aria-valuenow', String(i));
    this.el.setAttribute('aria-valuetext', l);
    this.large.textContent = l;
    this.large.style.top = `${((i + 0.5) / this.letters.length) * 100}%`;
  }

  private under(e: PointerEvent): number {
    const { y, height } = this.el.getBoundingClientRect(), n = this.letters.length;
    return Math.min(n - 1, Math.max(0, Math.floor(((e.clientY - y) / height) * n)));
  }
}
