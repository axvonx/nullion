/** The Field Manual's own way to make elements. */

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

/** A row of buttons of which one is pressed. */
export class Switch<T extends string> {
  readonly el: HTMLElement;
  private readonly buttons: [T, HTMLButtonElement][];

  constructor(className: string, label: string, choices: readonly (readonly [T, string])[], pick: (to: T) => void) {
    this.buttons = choices.map(([to, name]) => [to, button('', () => pick(to), name)]);
    this.el = make('div', `mn-switch ${className}`, ...this.buttons.map(([, b]) => b));
    this.el.setAttribute('role', 'group');
    this.el.setAttribute('aria-label', label);
  }

  set(at: T): void {
    for (const [to, b] of this.buttons) b.setAttribute('aria-pressed', String(to === at));
  }
}
