import type { AnswerSetSource, Question } from '#src/core/answers';
import { enforce } from '#src/core/enforce';
import { TIERS } from '#src/core/tiers';
import { clearMisses, loadMisses, missesMarkdown, recordMiss } from '#src/game/misses';
import { store } from '#src/storage';
import { Desk, type Verdict } from './desk-core';
import './desk.css';

/**
 * Debug build only: the prompt desk. Pick any approved prompt (search or Random, drawn evenly) and type answers
 * with no clock; each is judged by the game's own answer set (desk-core.ts). Rejected guesses go to the desk's own
 * log (`desk.misses`), never play's: desk misses show what the bank lacks, play misses how prompts read, and mixing
 * them would blur both. Nothing here touches the day, the save or the Field Manual.
 */

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function button(cls: string, text: string, label?: string): HTMLButtonElement {
  const b = el('button', cls, text);
  b.type = 'button';
  if (label) b.setAttribute('aria-label', label);
  return b;
}

/** One line per verdict: what play would do with it, then, for a miss, where the answer is if not here. */
function verdictRow(guess: string, v: Verdict): HTMLElement {
  const li = el('li', `desk-v ${v.kind}`);
  li.append(el('b', 'desk-guess', guess));
  if (v.kind === 'accepted') {
    const t = TIERS[v.tier];
    li.append(el('span', 'desk-tier', `${t.glyph} ${t.name} · ${v.frames} frame${v.frames === 1 ? '' : 's'}`));
    if (v.name.toLowerCase() !== guess.trim().toLowerCase()) li.append(el('span', 'desk-as', `as ${v.name}`));
    if (v.confirm) li.append(el('span', 'desk-note', v.corrected ? 'typo: play asks to confirm' : 'other form: play asks to confirm'));
    return li;
  }
  li.append(el('span', 'desk-tier', '✕ rejected'));
  const where = el('ul', 'desk-where');
  for (const h of v.inbox) where.append(el('li', 'inbox', `in this prompt's Inbox (never played) as ${h.name}${h.suggested ? `, suggested ${TIERS[h.suggested].name}` : ''}`));
  for (const e of v.elsewhere) {
    const at = e.where === 'inbox' ? 'its Inbox' : TIERS[e.where].name;
    where.append(el('li', 'elsewhere', `${e.status === 'approved' ? '' : `${e.status} · `}${e.prompt} (${e.id}): ${e.name}, ${at}`));
  }
  if (!where.childElementCount) where.append(el('li', 'nowhere', 'nowhere in the bank'));
  li.append(where);
  return li;
}

export interface DeskView {
  open(): void;
  close(): void;
  readonly isOpen: boolean;
}

export function mountDesk(source: AnswerSetSource, copy: (text: string, what: string) => void): DeskView {
  const desk = new Desk(source);
  let current: Question | undefined;

  const panel = el('section', 'dbg-desk');
  panel.dataset.ownScroll = '';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Prompt desk');

  const head = el('header', 'desk-head');
  head.append(el('span', 'desk-title', 'Prompt desk'));
  const close = button('dbg-insp-close', '✕', 'Close the prompt desk');
  head.append(close);

  const pick = el('div', 'desk-pick');
  const find = el('input');
  find.type = 'search';
  find.placeholder = 'Find a prompt';
  find.setAttribute('aria-label', 'Find a prompt');
  const random = button('dbg-go desk-random', 'Random', 'A random prompt');
  pick.append(find, random);
  const hits = el('ul', 'desk-hits');

  const promptBox = el('div', 'desk-prompt');
  const promptText = el('div', 'desk-prompt-text', 'Pick a prompt.');
  const scopeBtn = button('dbg-mini', 'Scope', 'Show the scope line');
  const scope = el('p', 'desk-scope');
  scope.hidden = true;
  promptBox.append(promptText, scopeBtn, scope);

  const guess = el('input', 'desk-guess-input');
  guess.type = 'text';
  guess.placeholder = 'Type an answer, Enter';
  guess.setAttribute('aria-label', 'Answer');
  guess.autocomplete = 'off';
  guess.spellcheck = false;
  guess.disabled = true;

  const results = el('ol', 'desk-results');

  const foot = el('footer', 'desk-foot');
  const logCount = el('span', 'desk-log');
  const copyLog = button('dbg-mini', 'Copy log');
  const clearLog = button('dbg-mini', 'Clear');
  foot.append(logCount, copyLog, clearLog);

  panel.append(head, pick, hits, promptBox, guess, results, foot);
  document.body.append(panel);

  function deskMisses() {
    const r = loadMisses(store, 'desk.misses');
    enforce(r.kind === 'ok', `prompt desk: ${r.kind === 'invalid' ? r.reason : ''}`);
    return r.misses;
  }

  function showLog() {
    const n = deskMisses().length;
    logCount.textContent = `${n} desk miss${n === 1 ? '' : 'es'} logged`;
  }

  function choose(q: Question) {
    current = q;
    hits.replaceChildren();
    find.value = '';
    promptText.textContent = q.prompt;
    promptText.title = q.id;
    scope.hidden = true;
    scope.textContent = '';
    results.replaceChildren();
    guess.disabled = false;
    guess.value = '';
    guess.focus();
  }

  function listHits() {
    hits.replaceChildren(
      ...desk.search(find.value).map((q) => {
        const li = el('li');
        const b = button('desk-hit', q.prompt);
        b.title = q.id;
        b.addEventListener('click', () => choose(q));
        li.append(b);
        return li;
      }),
    );
  }

  async function submit() {
    const q = current;
    const g = guess.value.trim();
    if (!q || !g) return;
    guess.value = '';
    const v = await desk.judge(q, g);
    if (current !== q) return; // the prompt changed while the bank loaded: this verdict belongs to the old one
    results.prepend(verdictRow(g, v));
    // Rejections and typo corrections both go in the log, as play's do (a correction as "scored as", GitHub #10).
    if (v.kind === 'rejected' || v.corrected) {
      recordMiss(store, { q: q.id, prompt: q.prompt, guess: g, at: Date.now(), ...(v.kind === 'accepted' ? { as: v.name } : {}) }, 'desk.misses');
      showLog();
    }
  }

  find.addEventListener('input', listHits);
  find.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      const first = desk.search(find.value)[0];
      if (first) choose(first);
    }
  });
  random.addEventListener('click', () => choose(desk.random()));
  scopeBtn.addEventListener('click', async () => {
    if (!current) return;
    if (!scope.hidden) {
      scope.hidden = true;
      return;
    }
    const q = current;
    const s = await desk.scope(q);
    if (current !== q) return;
    scope.textContent = s ?? 'This prompt has no scope line.';
    scope.hidden = false;
  });
  guess.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') void submit();
  });
  copyLog.addEventListener('click', () => copy(missesMarkdown(deskMisses(), new Date(), 'nullion prompt desk misses'), 'Desk misses'));
  clearLog.addEventListener('click', () => {
    if (!window.confirm('Clear the prompt desk log?')) return;
    clearMisses(store, 'desk.misses');
    showLog();
  });
  panel.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      ev.stopPropagation();
      view.close();
    }
  });
  close.addEventListener('click', () => view.close());

  const view: DeskView = {
    open() {
      panel.hidden = false;
      showLog();
      (current ? guess : find).focus();
    },
    close() {
      panel.hidden = true;
    },
    get isOpen() {
      return !panel.hidden;
    },
  };
  return view;
}
