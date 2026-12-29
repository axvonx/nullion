import { text } from '#src/text';

/** The Card Catalog's own way to make elements. */

type Body = readonly (Node | string)[];

export function make<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', ...body: Body): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...body);
  return e;
}

export function button(className: string, onClick: () => void, ...body: Body): HTMLButtonElement {
  const b = make('button', className, ...body);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}

/** A link to a page outside the game, in a tab of its own. */
export function outside(className: string, label: string, url: string, ...body: Body): HTMLAnchorElement {
  const a = make('a', className, ...body);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', `${label} (opens a new tab)`);
  return a;
}

/** Enter by itself, and not one that is held down or that ends a word being composed. */
export function isPlainEnter(e: KeyboardEvent): boolean {
  return e.key === 'Enter' && !e.repeat && !e.isComposing && !e.altKey && !e.ctrlKey && !e.metaKey;
}

/** A line to search the catalog by; Results makes the list under it and says the rest of what it is. */
export function searchBox(): HTMLInputElement {
  const box = make('input', 'cc-search');
  box.type = 'text';
  box.placeholder = text('cabinet.search.placeholder');
  box.autocomplete = 'off';
  box.spellcheck = false;
  box.enterKeyHint = 'go';
  const more = { role: 'combobox', 'aria-label': text('cabinet.search.label'), 'aria-autocomplete': 'list', 'aria-expanded': 'false', autocapitalize: 'none', autocorrect: 'off' };
  for (const [name, value] of Object.entries(more)) box.setAttribute(name, value);
  return box;
}

/**
 * Hears once when a pointer is let go of or taken away, wherever on the page that is. What holds a press must know: its own element hears
 * nothing of a press that ends beside it, and would measure the next one from where this one began. `life`: its owner's, after which
 * nothing listens any more, whether the end was heard or not.
 */
export function whenLetGo(pointerId: number, done: (e: PointerEvent) => void, life: AbortSignal): void {
  const heard = new AbortController(), { signal } = heard;
  life.addEventListener('abort', () => heard.abort(), { signal }); // AbortSignal.any() is not in every phone yet
  for (const end of ['pointerup', 'pointercancel'] as const)
    window.addEventListener(end, (e) => {
      if (e.pointerId !== pointerId) return;
      heard.abort();
      done(e);
    }, { signal });
}

/** Whether a press is only another finger beside the one that is held. Any other says that the held one is over, though its end was not heard. */
export function isSecondFinger(e: PointerEvent, held: number | null | undefined): boolean {
  return held != null && !e.isPrimary && e.pointerId !== held;
}

/** A row of buttons of which one is pressed. */
export class Switch<T extends string> {
  readonly el: HTMLElement;
  private readonly buttons: [T, HTMLButtonElement][];

  constructor(className: string, label: string, choices: readonly (readonly [T, string])[], pick: (to: T) => void) {
    this.buttons = choices.map(([to, name]) => [to, button('', () => pick(to), name)]);
    this.el = make('div', `cc-switch ${className}`, ...this.buttons.map(([, b]) => b));
    this.el.setAttribute('role', 'group');
    this.el.setAttribute('aria-label', label);
  }

  set(at: T): void {
    for (const [to, b] of this.buttons) b.setAttribute('aria-pressed', String(to === at));
  }
}
