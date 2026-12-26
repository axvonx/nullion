import { manualStore } from '../../game/manual';
import { reducedMotion } from '../../looks';
import { text } from '../../text';
import { isPlainEnter, make, searchBox } from './dom';
import { closeBeside, FocusHold, Parts } from './overlay';
import type { Results } from './results';

/** The list and what it takes to search. The line itself is in the game from the start, so nothing typed is lost while they come. */
const loadResults = () => import('./results');

/** The finder: one line over the dimmed game that finds a page of the Field Manual. The game goes on behind it, and so does its clock. */
export class Finder {
  readonly el = make('div', 'mn mn-finder');
  private readonly slip = make('section', 'mn-slip');
  private readonly line = searchBox();
  private readonly wait = make('p', 'mn-missing');
  private readonly life = new AbortController();
  private readonly hold: FocusHold;
  private readonly parts: Parts<{ Results: typeof Results }>;
  private readonly unsubscribe: () => void;
  private results: Results | null = null;
  /** Enter was pressed on what is typed, before there was a list to choose from. */
  private entered = false;

  /** `open`: the player chose a page. The finder has closed by then. */
  constructor(mount: HTMLElement, private readonly o: { open(entryId: string): void }, load: () => Promise<{ Results: typeof Results }> = loadResults) {
    const { el, slip, line, wait } = this, { signal } = this.life;
    this.parts = new Parts(load);
    slip.setAttribute('role', 'dialog');
    slip.setAttribute('aria-modal', 'true');
    slip.setAttribute('aria-label', text('cabinet.search.label'));
    wait.setAttribute('role', 'status');
    slip.append(line, wait);
    el.append(slip);
    el.hidden = true;
    mount.append(el);
    closeBeside(el, () => this.hide());
    line.addEventListener('input', () => {
      this.entered = false;
      this.run();
    });
    line.addEventListener('keydown', (e) => {
      if (this.results || !isPlainEnter(e)) return; // the list hears it, once it is there
      e.preventDefault();
      this.entered = true;
    });
    this.hold = new FocusHold(el, () => line.focus({ preventScroll: true }), signal);
    window.addEventListener('keydown', (e) => {
      if (!this.isOpen || e.key !== 'Escape' || e.isComposing) return;
      e.preventDefault();
      this.hide();
    }, { signal });
    this.unsubscribe = manualStore.subscribe(() => this.isOpen && this.run());
  }

  get isOpen(): boolean {
    return !this.el.hidden;
  }

  /** Opens with an empty line; open already, it puts the cursor back in it. */
  show(): void {
    if (this.isOpen) {
      this.line.focus({ preventScroll: true });
      this.line.select();
      return;
    }
    this.hold.take();
    this.line.value = '';
    this.wait.textContent = '';
    this.el.hidden = false;
    this.el.classList.toggle('is-opening', !reducedMotion());
    this.line.focus({ preventScroll: true });
    if (this.parts.here) return;
    void this.parts.fetch(
      ({ Results }) => {
        if (this.life.signal.aborted) return;
        this.results = new Results(this.line, (e) => {
          this.hide();
          this.o.open(e.id);
        });
        this.slip.append(this.results.el);
        this.run();
        if (this.entered) this.results.choose();
        this.entered = false;
      },
      () => (this.wait.textContent = text('cabinet.missing')),
    );
  }

  hide(): void {
    if (!this.isOpen) return;
    this.el.hidden = true;
    this.entered = false;
    this.results?.clear();
    this.hold.giveBack();
  }

  dispose(): void {
    this.unsubscribe();
    this.life.abort();
    this.el.remove();
  }

  private run(): void {
    if (this.isOpen && this.line.value.trim()) this.results?.find(this.line.value);
    else this.results?.clear();
  }
}

/**
 * Whether a key asks for the finder: Ctrl or ⌘ + K, or / where nothing is typed into (with Shift, on the keyboards that have it there).
 * Where the letters are not Latin, such as Cyrillic or Greek, it is the key in the place of K.
 */
export function isFinderKey(e: KeyboardEvent): boolean {
  if (e.defaultPrevented || e.isComposing || e.repeat || e.altKey) return false;
  if (e.ctrlKey || e.metaKey) return !e.shiftKey && (e.key.toLowerCase() === 'k' || (e.code === 'KeyK' && !/\p{Script=Latin}/u.test(e.key)));
  return e.key === '/' && !(e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.matches('input, textarea, select')));
}
