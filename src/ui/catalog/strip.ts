import { text } from '#src/text';
import { isSecondFinger, make, whenLetGo } from './dom';
import { buzz } from './wheel';

/** The least height a letter takes, and what the strip keeps free at its two ends together, in CSS px: as in catalog.css. */
const LETTER = 13, ENDS = 8;

/**
 * The letters down the side of a drawer. There are too many to press one by one on a phone, so together they are one slider: a finger runs
 * along it, and the letter under the finger is shown large beside it. Where there is no room for all of them, some are a dot, and as easily reached.
 */
export class LetterStrip {
  readonly el = make('div', 'cc-strip');
  /** The letter under the finger, large. */
  readonly large = make('div', 'cc-letter');
  private letters: readonly string[] = [];
  private at = 0;
  private finger: number | null = null;
  private readonly life = new AbortController();
  private readonly size = new ResizeObserver(() => this.thin());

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
    this.size.observe(el);
    el.addEventListener('pointerdown', (e) => {
      if (isSecondFinger(e, this.finger)) return;
      this.letGo(this.finger);
      if (e.button !== 0) return;
      this.finger = e.pointerId;
      el.setPointerCapture(e.pointerId);
      whenLetGo(e.pointerId, () => this.letGo(e.pointerId), this.life.signal);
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
    el.addEventListener('lostpointercapture', (e) => this.letGo(e.pointerId)); // something else took it
    el.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const last = this.letters.length - 1, i = { ArrowDown: this.at + 1, ArrowRight: this.at + 1, ArrowUp: this.at - 1, ArrowLeft: this.at - 1, Home: 0, End: last }[e.key];
      if (i === undefined) return;
      e.preventDefault(); // the page's own keys wait
      e.stopPropagation();
      this.to(Math.min(last, Math.max(0, i)));
    });
  }

  dispose(): void {
    this.life.abort();
    this.size.disconnect();
  }

  /** The letters there are; one or none is no strip. */
  set(letters: readonly string[]): void {
    this.el.hidden = letters.length < 2;
    if (letters.join() !== this.letters.join()) this.el.replaceChildren(...letters.map((l) => make('span', '', l)));
    const was = letters.indexOf(this.letters[this.at] ?? ''); // among more letters it stays where it was
    if (was >= 0) this.at = was;
    this.letters = letters;
    this.el.setAttribute('aria-valuemax', String(Math.max(0, letters.length - 1)));
    this.show(Math.min(this.at, Math.max(0, letters.length - 1)));
  }

  /** The player scrolled the cards to this letter. */
  mark(i: number): void {
    this.show(i);
  }

  private letGo(pointerId: number | null): void {
    if (pointerId !== this.finger) return;
    this.finger = null;
    this.large.hidden = true;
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
    this.thin();
  }

  /** Every so many letters one is written, and the one it is at; not its neighbours, on which it would lie. */
  private thin(): void {
    const { children, clientHeight: high } = this.el, step = high ? Math.ceil((children.length * LETTER) / (high - ENDS)) : 1; // no height: not on the page yet
    for (let i = 0; i < children.length; i++) children[i]!.classList.toggle('is-between', i !== this.at && (i % step !== 0 || Math.abs(i - this.at) < step));
  }

  private under(e: PointerEvent): number {
    const { y, height } = this.el.getBoundingClientRect(), n = this.letters.length;
    return Math.min(n - 1, Math.max(0, Math.floor(((e.clientY - y) / height) * n)));
  }
}
