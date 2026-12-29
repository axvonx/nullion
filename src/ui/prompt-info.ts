import { enforce } from '#src/core/enforce';
import type { AnswerSource, PromptChips } from '#src/data/bank';
import { text } from '#src/text';
import './prompt-info.css';

/**
 * The prompt's scope, under the question (owner, 2026-12-14, Lavish `friendlier-prompt`):
 * - the scope row, shown from the start: the category's chips (✓ what counts, ✗ what doesn't; bank/chips.json), or
 *   its subtitle when it has no chips yet (bank/subtitles.json), then a sources badge (globe + the top source);
 * - the book, a small open book left of the prompt: a tap opens the area between the prompt and the entry box with
 *   the full scope sentence (the Accepts line, deeper examples dropped). Misses no longer open it: the chips are the
 *   help. The console is bottom-anchored, so the area grows it upward and the entry box never moves.
 */

/** Pixel icons as character grids ('#' ink, '+' faint ink), drawn in currentColor so each console form recolours them. */
const ICONS = {
  book: ['##     ##', '#+## ##+#', '#+++#+++#', '#+++#+++#', '#+++#+++#', '#########'],
  check: ['      #', '     ##', '#   ## ', '## ##  ', ' ###   ', '  #    '],
  cross: ['#    #', '##  ##', ' #### ', '  ##  ', ' #### ', '##  ##', '#    #'],
  flag: ['#### ', '#+++#', '#+++#', '#### ', '#    ', '#    ', '#    '],
  globe: [' ### ', '#+#+#', '#####', '#+#+#', ' ### '],
} as const satisfies Record<string, readonly string[]>;
export type PixelIconName = keyof typeof ICONS;

/** An inline SVG of one icon, `scale` CSS pixels per icon pixel. */
export function pixelIcon(name: PixelIconName, scale = 2): SVGSVGElement {
  const rows: readonly string[] = ICONS[name];
  const w = Math.max(...rows.map((r) => r.length));
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${w} ${rows.length}`);
  svg.setAttribute('width', String(Math.round(w * scale)));
  svg.setAttribute('height', String(Math.round(rows.length * scale)));
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('px-icon', `px-${name}`);
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch !== '#' && ch !== '+') continue;
      const r = document.createElementNS(ns, 'rect');
      r.setAttribute('x', String(x));
      r.setAttribute('y', String(y));
      r.setAttribute('width', '1');
      r.setAttribute('height', '1');
      if (ch === '+') r.setAttribute('class', 'faint');
      svg.append(r);
    }
  });
  return svg;
}

function sourceLink(s: AnswerSource): HTMLAnchorElement {
  const a = document.createElement('a');
  a.className = 'src-link';
  a.href = s.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = s.name;
  return a;
}

/** The chips: the ✓ and ✗ icons carry the meaning on screen; a screen reader hears it from each chip's label. */
export function chipNodes(chips: PromptChips): HTMLElement[] {
  const one = (t: string, inside: boolean) => {
    const el = document.createElement('span');
    el.className = `scope-chip ${inside ? 'scope-chip-in' : 'scope-chip-out'}`;
    el.setAttribute('role', 'note');
    el.setAttribute('aria-label', inside ? text('console.chip.in', { rule: t }) : text('console.chip.out', { rule: t }));
    const label = document.createElement('span');
    label.className = 'scope-chip-text';
    label.textContent = t;
    el.append(pixelIcon(inside ? 'check' : 'cross'), label);
    return el;
  };
  return [...chips.in.map((t) => one(t, true)), ...chips.out.map((t) => one(t, false))];
}

/**
 * The sources badge: globe, then the top source as a link and "+N" for the rest (`all: false`, under the prompt), or
 * every source as a link (`all: true`, the end card's answer sheet, which has the room). The same globe both places.
 */
export function sourcesBadge(sources: readonly AnswerSource[], all = false): Node[] {
  enforce(sources.length > 0, 'sourcesBadge: no sources');
  const nodes: Node[] = [pixelIcon('globe')];
  const shown = all ? sources : sources.slice(0, 1);
  shown.forEach((s, i) => {
    if (i > 0) nodes.push(document.createTextNode(', '));
    nodes.push(sourceLink(s));
  });
  if (!all && sources.length > 1) {
    const more = document.createElement('span');
    more.className = 'src-more';
    more.textContent = text('console.sources.more', { n: String(sources.length - 1) });
    nodes.push(more);
  }
  return nodes;
}

export interface PromptInfoState {
  /** The question this state is for; a new one closes a tapped-open book. */
  qid: string;
  /** The full scope sentence the book opens to; undefined hides the book. */
  scope: string | undefined;
  chips: PromptChips | undefined;
  /** Shown only when there are no chips. */
  subtitle: string | undefined;
  sources: readonly AnswerSource[] | undefined;
}

export interface PromptInfoEls {
  book: HTMLButtonElement;
  area: HTMLElement;
  scope: HTMLElement;
  row: HTMLElement;
  chips: HTMLElement;
  sub: HTMLElement;
  badge: HTMLElement;
}

/** The scope row, the book and its area. `sync` is cheap to call every frame: it touches the DOM only on a change. */
export class PromptInfo {
  private tapped = false;
  private qid = '';
  private openSig = '';
  private content: PromptInfoState | null = null;
  private last: PromptInfoState | null = null;

  constructor(private readonly els: PromptInfoEls) {
    els.book.replaceChildren(pixelIcon('book', 14 / 9));
    els.book.setAttribute('aria-label', text('console.scope.button'));
    els.book.addEventListener('click', () => {
      this.tapped = !this.tapped;
      this.render(this.last);
    });
  }

  /** Hide everything (no prompt running: title, between rounds, the end card). */
  hide() {
    this.last = null;
    if (this.openSig === 'hidden') return;
    this.openSig = 'hidden';
    this.content = null;
    this.els.book.hidden = true;
    this.els.row.hidden = true;
    this.els.area.dataset.open = 'false';
  }

  sync(s: PromptInfoState) {
    if (s.qid !== this.qid) {
      this.qid = s.qid;
      this.tapped = false;
    }
    this.last = s;
    this.render(s);
  }

  private render(s: PromptInfoState | null) {
    if (!s) return;
    const { book, area, scope, row, chips, sub, badge } = this.els;
    const c = this.content;
    if (!c || c.qid !== s.qid || c.scope !== s.scope || c.chips !== s.chips || c.subtitle !== s.subtitle || c.sources !== s.sources) {
      this.content = s;
      scope.textContent = s.scope ?? '';
      chips.replaceChildren(...(s.chips ? chipNodes(s.chips) : []));
      chips.hidden = !s.chips;
      const showSub = !s.chips && s.subtitle !== undefined;
      sub.textContent = showSub ? s.subtitle! : '';
      sub.hidden = !showSub;
      badge.replaceChildren(...(s.sources ? sourcesBadge(s.sources) : []));
      badge.hidden = !s.sources;
      row.hidden = !s.chips && !showSub && !s.sources;
      book.hidden = !s.scope;
    }
    const open = this.tapped && !!s.scope;
    const sig = `${s.qid}|${open}`;
    if (sig === this.openSig) return;
    this.openSig = sig;
    book.setAttribute('aria-expanded', String(open));
    book.classList.toggle('is-open', open);
    area.dataset.open = String(open);
  }
}
