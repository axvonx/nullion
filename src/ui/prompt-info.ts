import { enforce } from '../core/enforce';
import type { AnswerSource } from '../data/bank';
import { text } from '../text';
import './prompt-info.css';

/**
 * The prompt's book: a small open book left of the prompt, and the area it opens between the prompt and the entry
 * box. The area holds the hint (after two misses) and where the category's answers come from (bank/sources/<id>.json).
 * It opens after two misses, on a tap of the book, or always (Settings: Answer sources). It sits above the entry box
 * and the console is anchored at the bottom, so opening it grows the console upward: the entry box never moves.
 * Below the entry box stays for alerts only ("Not accepted · Missing an answer?").
 */

/** 9x6 pixel open book ('#' ink, '+' page): a different shape from the Field Manual's closed book. */
const OPEN_BOOK = ['##     ##', '#+## ##+#', '#+++#+++#', '#+++#+++#', '#+++#+++#', '#########'];

export function openBookIcon(size = 14): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 9 6');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(Math.round((size * 6) / 9)));
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('src-book-icon');
  OPEN_BOOK.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch !== '#' && ch !== '+') continue;
      const r = document.createElementNS(ns, 'rect');
      r.setAttribute('x', String(x));
      r.setAttribute('y', String(y));
      r.setAttribute('width', '1');
      r.setAttribute('height', '1');
      if (ch === '+') r.setAttribute('class', 'page');
      svg.append(r);
    }
  });
  return svg;
}

const SLOT = '\u0000';

/** "Answers drawn from <a>A</a>, <a>B</a> and more.": the writing's text, with each source a link in a new tab. */
export function sourcesLine(sources: readonly AnswerSource[]): Node[] {
  enforce(sources.length > 0, 'sourcesLine: no sources');
  const parts = text('console.sources', { sources: SLOT }).split(SLOT);
  enforce(parts.length === 2, 'writing console.sources must use {sources} exactly once');
  const nodes: Node[] = [document.createTextNode(parts[0]!)];
  sources.forEach((s, i) => {
    if (i > 0) nodes.push(document.createTextNode(', '));
    const a = document.createElement('a');
    a.className = 'src-link';
    a.href = s.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = s.name;
    nodes.push(a);
  });
  nodes.push(document.createTextNode(parts[1]!));
  return nodes;
}

export interface PromptInfoState {
  /** The question this state is for; a new one closes a tapped-open book. */
  qid: string;
  /** Hint text to show (two or more misses and the category has one), else undefined. */
  hint: string | undefined;
  sources: readonly AnswerSource[] | undefined;
  /** Open regardless of taps: two or more misses, or Settings says always. */
  forced: boolean;
}

/** The book and its area. `sync` is cheap to call every frame: it touches the DOM only when the state changes. */
export class PromptInfo {
  private tapped = false;
  private qid = '';
  private sig = '';
  private sources: readonly AnswerSource[] | undefined;

  constructor(
    private readonly book: HTMLButtonElement,
    private readonly area: HTMLElement,
    private readonly hintEl: HTMLElement,
    private readonly sourcesEl: HTMLElement,
  ) {
    book.replaceChildren(openBookIcon());
    book.setAttribute('aria-label', text('console.sources.button'));
    book.addEventListener('click', () => {
      this.tapped = !this.tapped;
      this.sig = '';
      this.render(this.last);
    });
  }

  private last: PromptInfoState | null = null;

  /** Hide everything (no prompt running: title, between rounds, the end card). */
  hide() {
    this.last = null;
    if (this.sig === 'hidden') return;
    this.sig = 'hidden';
    this.book.hidden = true;
    this.area.dataset.open = 'false';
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
    const open = s.forced || this.tapped;
    const sig = `${s.qid}|${s.hint ?? ''}|${s.sources?.length ?? 0}|${open}`;
    if (sig === this.sig) return;
    this.sig = sig;
    // The book only when there is something to open: a category's sources, or a hint already earned.
    const any = !!s.sources || !!s.hint;
    this.book.hidden = !any;
    this.book.setAttribute('aria-expanded', String(open && any));
    this.book.classList.toggle('is-open', open && any);
    this.hintEl.hidden = !s.hint;
    if (s.hint) this.hintEl.textContent = text('console.hint', { hint: s.hint });
    if (s.sources !== this.sources) {
      this.sources = s.sources;
      this.sourcesEl.replaceChildren(...(s.sources ? sourcesLine(s.sources) : []));
    }
    this.sourcesEl.hidden = !s.sources;
    this.area.dataset.open = String(open && any);
  }
}
