// The review surface's page: one sheet at a time, list + detail, decisions written back into the sheet's markdown.
import '@fontsource/silkscreen/400.css';
import '@fontsource/vt323/400.css';
import '@fontsource/caveat/400.css';
import '@fontsource/courier-prime/400.css';
import 'virtual:game-tokens.css';
import './review.css';
import { playOnHover, tierIcon } from '../src/ui/tier-icons';
import { parsePicks, type Edit, type Field, type Item, type Owner, type Sheet } from './sheet';

interface SheetInfo { name: string; title: string; items: number; needs: number }
type Filter = 'all' | 'needs' | 'unseen' | 'notes';
type Sel = { kind: 'item'; n: number; title: string } | { kind: 'prose'; section: string | null };

const $ = <T extends HTMLElement = HTMLElement>(id: string) => {
  const e = document.getElementById(id);
  if (!e) throw new Error(`review: #${id} missing from index.html`);
  return e as T;
};
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};

let sheets: SheetInfo[] = [];
let name = '';
let sheet: Sheet | null = null;
let seen: Record<string, string> = {};
let filter: Filter = 'all';
let query = '';
let sel: Sel = { kind: 'prose', section: null };

/** Anything that fails reaches the owner as a red bar; nothing is swallowed. */
function fault(msg: string) {
  const f = $('fault');
  f.textContent = msg;
  f.hidden = false;
  f.onclick = () => (f.hidden = true);
}
async function api<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(`/api${path}`, body === undefined ? undefined : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error ?? `${res.status} on ${path}`);
  return json as T;
}
window.addEventListener('unhandledrejection', (e) => fault(String(e.reason?.message ?? e.reason)));
window.addEventListener('error', (e) => fault(e.message));

// ---------- inline markdown (escaped) ----------
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
function inline(s: string): string {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
}
function html(tag: keyof HTMLElementTagNameMap, cls: string, s: string) {
  const e = el(tag, cls);
  e.innerHTML = inline(s);
  return e;
}
/** Paragraphs, `- ` lists and `###` headings: enough for a sheet's prose. */
function blocks(lines: string[]): HTMLElement {
  const out = el('div', 'prosebody');
  let para: string[] = [];
  let list: HTMLUListElement | null = null;
  const flush = () => {
    if (para.length) out.append(html('p', '', para.join(' ')));
    para = [];
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    const li = /^\s*(?:- |\d+\. )(.*)$/.exec(line);
    if (!line.trim()) { flush(); list = null; continue; }
    if (/^#{3,} /.test(line)) { flush(); list = null; out.append(html('h3', '', line.replace(/^#+ /, ''))); continue; }
    if (li && /^ {0,2}\S/.test(line)) {
      flush();
      if (!list) { list = el('ul'); out.append(list); }
      list.append(html('li', '', li[1]!));
      continue;
    }
    if (list && /^\s+\S/.test(line)) { const last = list.lastElementChild as HTMLElement; last.innerHTML += ' ' + inline(line.trim()); continue; }
    list = null;
    para.push(line.trim());
  }
  flush();
  return out;
}

// ---------- state helpers ----------
const keyOf = (it: Item) => ({ n: it.n, title: it.title });
const isSeen = (it: Item) => !!seen[it.title];
type Stamp = 'ticked' | 'unticked' | 'held' | 'hold' | 'object';
function stampOf(it: Item): Stamp {
  if (it.owner?.verdict) return it.owner.verdict;
  if (it.ticked) return 'ticked';
  return it.fields.some((f) => f.key?.startsWith('held')) ? 'held' : 'unticked';
}
const STAMP_TEXT: Record<Stamp, string> = { ticked: 'TICKED', unticked: 'UNTICKED', held: 'HELD', hold: 'HOLD', object: 'OBJECTION' };
/** A needs-you item is decided once it's ticked (they start unticked) or the owner wrote a verdict or a note. */
const decided = (it: Item) => !!it.owner || it.ticked;
function visible(it: Item) {
  if (filter === 'needs' && !it.reason) return false;
  if (filter === 'unseen' && isSeen(it)) return false;
  if (filter === 'notes' && !it.owner) return false;
  if (query) {
    const hay = `${it.n} ${it.title} ${it.meta.join(' ')} ${it.fields.map((f) => f.text).join(' ')}`.toLowerCase();
    if (!hay.includes(query)) return false;
  }
  return true;
}
/** List order: the items that need the owner first, then Claude's calls in sheet order. */
function sequence(): Item[] {
  if (!sheet) return [];
  const v = sheet.items.filter(visible);
  return [...v.filter((i) => i.reason), ...v.filter((i) => !i.reason)];
}
function current(): Item | null {
  const s = sel;
  if (s.kind !== 'item' || !sheet) return null;
  return sheet.items.find((i) => i.n === s.n && i.title === s.title) ?? null;
}

// ---------- rendering ----------
function renderTabs() {
  const T = $('tabs');
  T.replaceChildren(...sheets.map((s) => {
    const t = el('span', 'tab' + (s.name === name ? ' on' : ''));
    t.title = s.title;
    t.append(s.name.replace(/^REVIEW-|\.md$/g, '') + ' ', el('small', '', s.needs ? `${s.needs}/${s.items}` : String(s.items)));
    t.onclick = () => void openSheet(s.name, null);
    return t;
  }));
}
function renderFilters() {
  const F = $('filters');
  F.replaceChildren(...([['all', 'all'], ['needs', 'needs you'], ['unseen', 'unseen'], ['notes', 'my notes']] as const).map(([k, l]) => {
    const c = el('span', 'chip' + (filter === k ? ' on' : ''), l);
    c.onclick = () => { filter = k; renderFilters(); renderList(); };
    return c;
  }));
}
function itemRow(it: Item) {
  const r = el('div', 'row' + (isSeen(it) ? '' : ' unseen') + (current() === it ? ' cur' : ''));
  r.append(el('span', 'box' + (it.ticked ? ' on' : '')), el('span', 'n', String(it.n)), el('span', 'nm', it.title.replace(/^Name (a|an) /, '')));
  const right = el('span', 'right');
  const st = stampOf(it);
  if (st === 'held' || st === 'hold' || st === 'object') right.append(el('span', `tag ${st}`, st === 'object' ? 'obj' : st));
  else if (it.owner?.note) right.append(el('span', 'tag note', 'note'));
  right.append(el('span', 'dot'));
  r.append(right);
  r.onclick = () => select({ kind: 'item', n: it.n, title: it.title });
  return r;
}
function proseRow(label: string, section: string | null) {
  const r = el('div', 'row prose' + (sel.kind === 'prose' && sel.section === section ? ' cur' : ''));
  r.append(el('span', '', '¶'), el('span', 'nm', label));
  r.onclick = () => select({ kind: 'prose', section });
  return r;
}
function sec(text: string, why: string, cls = '') {
  const s = el('div', 'sec ' + cls);
  s.append(el('span', '', text), el('span', 'why', why));
  return s;
}
function renderList() {
  if (!sheet) return;
  const L = $('list');
  const kids: HTMLElement[] = [proseRow('About this sheet', null)];
  const v = sheet.items.filter(visible);
  const need = v.filter((i) => i.reason);
  if (need.length) {
    kids.push(sec(`NEEDS YOU · ${need.length}`, 'decide these', 'need'));
    kids.push(...need.map(itemRow));
  }
  for (const s of sheet.sections) {
    const calls = s.items.filter((i) => !i.reason && visible(i));
    const hasProse = s.prose.some((l) => l.trim());
    if (!calls.length && !(hasProse && !s.items.length)) continue;
    kids.push(sec(s.title.toUpperCase(), calls.length ? `claude's call · ${calls.length}` : ''));
    if (calls.length) kids.push(...calls.map(itemRow));
    else kids.push(proseRow(s.title.replace(/^[A-Z0-9]+\. /, ''), s.title));
  }
  L.replaceChildren(...kids);
  L.querySelector('.cur')?.scrollIntoView({ block: 'nearest' });

  const all = sheet.items, needs = all.filter((i) => i.reason);
  const nSeen = all.filter(isSeen).length, nDec = needs.filter(decided).length;
  $('progtxt').textContent = `seen ${nSeen}/${all.length}` + (needs.length ? ` · needs you ${nDec}/${needs.length} decided` : '');
  $('pbSeen').style.width = `${(100 * nSeen) / Math.max(1, all.length)}%`;
  $('pbDec').style.width = `${(100 * nDec) / Math.max(1, needs.length || all.length)}%`;
}

const FOLD = ['source', 'calendar', 'peer-of', 'mined', 'from', 'cold reads', 'sourcing'];
const REASON = /^(needs you|held|vet|recommended fix)/i;
const label = (k: string) => k.toUpperCase();

function fieldBody(f: Field) {
  const d = html('div', '', f.text);
  if (f.children.length) {
    const ul = el('ul', 'children');
    ul.append(...f.children.map((c) => html('li', '', c)));
    d.append(ul);
  }
  return d;
}
function reasonBox(fs: Field[]) {
  const box = el('div', 'reason');
  box.append(el('span', 'h', 'NEEDS YOU'));
  for (const f of fs) {
    box.append(el('span', 'k', label(f.key!)));
    const m = /^(.*?)Reword: (".*?")\.?\s*(.*)$/s.exec(f.text);
    if (m) {
      box.append(html('p', '', m[1]!.trim()));
      const rw = el('span', 'rw');
      rw.innerHTML = `<b>suggested prompt</b> ${inline(m[2]!)}`;
      box.append(rw);
      if (m[3]) box.append(html('p', '', m[3]));
    } else box.append(fieldBody(f));
  }
  return box;
}
function picks(text: string) {
  const { bitflip, womm } = parsePicks(text);
  const wrap = el('div', 'picks');
  const rows: ['bitflip' | 'womm', string, [string, string]][] = [];
  if (bitflip) rows.push(['bitflip', 'BIT FLIP', bitflip]);
  for (const w of womm) rows.push(['womm', 'WORKS ON MY MACHINE', w]);
  for (const [tier, title, pk] of rows) {
    const row = el('div', 'pick');
    const ic = tierIcon(tier, 1);
    row.append(ic);
    playOnHover(row, ic);
    const tx = el('div');
    const tt = el('span', 'pt', title);
    tt.style.color = `var(--t-${tier})`;
    tx.append(tt, html('span', 'pn', pk[0]));
    if (pk[1]) tx.append(document.createTextNode(' · '), html('span', '', pk[1]));
    row.append(tx);
    wrap.append(row);
  }
  return wrap;
}
function renderItem(it: Item) {
  const P = $('page');
  const kids: HTMLElement[] = [];
  const st = stampOf(it);
  kids.push(el('div', `stamp ${st}`, STAMP_TEXT[st]));
  const acts = el('div', 'acts');
  const act = (k: string, text: string, on: boolean, fn: () => void) => {
    const b = el('span', 'act' + (on ? ' on' : ''));
    b.innerHTML = `<kbd>${k}</kbd>${text}`;
    b.onclick = fn;
    acts.append(b);
  };
  act('X', it.ticked ? 'untick' : 'tick', it.ticked, () => void doTick(it));
  act('H', 'hold', it.owner?.verdict === 'hold', () => void doVerdict(it, 'hold'));
  act('O', 'object', it.owner?.verdict === 'object', () => void doVerdict(it, 'object'));
  act('N', 'note', !!it.owner?.note, () => focusNote());
  kids.push(acts);
  kids.push(el('div', 'num', `#${it.n} · ${it.section.replace(/^[A-Z0-9]+\. /, '')}`));
  kids.push(el('div', 'ttl', it.title));
  if (it.meta.length) kids.push(html('div', 'meta', it.meta.join(' · ')));

  const reasons = it.fields.filter((f) => f.key && REASON.test(f.key));
  if (reasons.length) kids.push(reasonBox(reasons));
  const folded: Field[] = [];
  for (const f of it.fields) {
    if (reasons.includes(f)) continue;
    const k = f.key?.toLowerCase() ?? null;
    if (k && FOLD.some((x) => k.startsWith(x))) { folded.push(f); continue; }
    if (k === 'bit flip') { kids.push(el('span', 'lab', 'PICKS'), picks(f.text)); continue; }
    if (k === 'head') {
      const hs = el('div', 'heads');
      hs.append(...f.text.split(', ').map((h) => html('span', 'hchip', h)));
      kids.push(el('span', 'lab', 'HEAD'), hs);
      continue;
    }
    if (f.key) kids.push(el('span', 'lab', label(f.key)));
    const body = fieldBody(f);
    if (k === 'tail') body.className = 'tail';
    kids.push(body);
  }
  if (folded.length) {
    const d = el('details', 'fold');
    d.append(el('summary', '', '▸ ' + folded.map((f) => label(f.key!)).join(' · ')));
    const dl = el('dl');
    for (const f of folded) dl.append(el('dt', '', label(f.key!)), ddOf(f));
    d.append(dl);
    kids.push(d);
  }
  const note = el('div', 'note');
  note.append(el('span', 'lab', 'YOUR NOTE'));
  const ta = el('textarea');
  ta.id = 'note';
  ta.value = it.owner?.note ?? '';
  ta.placeholder = 'write in pencil…';
  const save = () => {
    const v = ta.value.trim();
    if (v === (it.owner?.note ?? '')) return;
    void writeOwner(it, { verdict: it.owner?.verdict ?? null, note: v });
  };
  ta.onblur = save;
  ta.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ta.blur(); }
    if (e.key === 'Escape') { ta.value = it.owner?.note ?? ''; ta.blur(); }
  };
  note.append(ta, el('div', 'hint', 'Enter saves it as the item\'s "owner:" line · Shift+Enter for a new line · Esc cancels'));
  kids.push(note);
  P.replaceChildren(...kids);
}
function ddOf(f: Field) {
  const dd = el('dd');
  dd.append(fieldBody(f));
  return dd;
}
function renderProse(section: string | null) {
  if (!sheet) return;
  const P = $('page');
  if (section === null) {
    P.replaceChildren(el('div', 'num', sheetLabel()), el('div', 'ttl', sheet.title || name), blocks(sheet.intro));
    return;
  }
  const s = sheet.sections.find((x) => x.title === section);
  if (!s) throw new Error(`review: section "${section}" vanished from ${name}`);
  P.replaceChildren(el('div', 'num', sheetLabel()), el('div', 'ttl', s.title), blocks(s.prose));
}
const sheetLabel = () => name.replace(/\.md$/, '');
function renderPage() {
  if (document.activeElement?.id === 'note') return; // don't yank the paper from under the pencil; re-rendered on blur
  const it = current();
  if (it) renderItem(it);
  else if (sel.kind === 'prose') renderProse(sel.section);
  else renderProse(null);
}

// ---------- actions ----------
async function edit(e: Edit) {
  const r = await api<{ sheet: Sheet }>('/edit', { name, edit: e });
  sheet = r.sheet;
  $('saved').textContent = `saved to ${name} · ${new Date().toLocaleTimeString()}`;
  renderList();
  renderPage();
}
const doTick = (it: Item) => edit({ op: 'tick', key: keyOf(it), ticked: !it.ticked });
const writeOwner = (it: Item, owner: Owner) => edit({ op: 'owner', key: keyOf(it), owner });
async function doVerdict(it: Item, v: 'hold' | 'object') {
  const on = it.owner?.verdict === v;
  await writeOwner(it, { verdict: on ? null : v, note: it.owner?.note ?? '' });
  // Holding means "don't build it yet": a held item can't also stay ticked.
  if (!on && v === 'hold' && it.ticked) await edit({ op: 'tick', key: keyOf(it), ticked: false });
}
function focusNote() {
  const ta = document.getElementById('note') as HTMLTextAreaElement | null;
  if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
}
function select(s: Sel) {
  sel = s;
  const it = current();
  location.hash = `${encodeURIComponent(name)}${it ? `/${it.n}` : ''}`;
  if (it && !isSeen(it)) {
    seen[it.title] = new Date().toISOString();
    void api('/seen', { name, title: it.title });
  }
  renderList();
  renderPage();
  $('det').scrollTop = 0;
}

async function loadSheets() {
  sheets = (await api<{ sheets: SheetInfo[] }>('/sheets')).sheets;
  renderTabs();
}
async function openSheet(n: string, keep: Sel | null) {
  const r = await api<{ sheet: Sheet; seen: Record<string, string> }>(`/sheet?name=${encodeURIComponent(n)}`);
  name = n;
  sheet = r.sheet;
  seen = r.seen;
  renderTabs();
  if (keep) {
    sel = keep;
    renderList();
    renderPage();
  } else {
    const first = sequence().find((i) => i.reason && !decided(i)) ?? null;
    select(first ? { kind: 'item', n: first.n, title: first.title } : { kind: 'prose', section: null });
  }
}

document.addEventListener('keydown', (e) => {
  const t = e.target as HTMLElement;
  if (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT') {
    if (e.key === 'Escape') t.blur();
    return;
  }
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const seq = sequence();
  const it = current();
  const i = it ? seq.indexOf(it) : -1;
  const go = (j: number) => { const x = seq[j]; if (x) select({ kind: 'item', n: x.n, title: x.title }); };
  switch (e.key) {
    case 'j': go(i + 1); break;
    case 'k': go(i < 0 ? 0 : i - 1); break;
    case 'x': if (it) void doTick(it); break;
    case 'h': if (it) void doVerdict(it, 'hold'); break;
    case 'o': if (it) void doVerdict(it, 'object'); break;
    case 'n': if (it) { e.preventDefault(); focusNote(); } break;
    case '/': e.preventDefault(); $('search').focus(); break;
    default: return;
  }
});
$('search').addEventListener('input', (e) => {
  query = (e.target as HTMLInputElement).value.trim().toLowerCase();
  renderList();
});
document.addEventListener('focusout', (e) => {
  if ((e.target as HTMLElement).id === 'note') setTimeout(renderPage, 0);
});

// A sheet changed on disk (an agent, an editor, or our own save): re-read it and keep the selection.
import.meta.hot?.on('review:changed', (d: { sheet: string }) => {
  void loadSheets();
  if (d.sheet === name) void openSheet(name, sel);
});

// A pasted or edited link (#REVIEW-x.md/12): follow it. select() writes the same hash, which lands here as a no-op.
window.addEventListener('hashchange', () => {
  const [hName, hItem] = decodeURIComponent(location.hash.slice(1)).split('/');
  const it = current();
  if (hName === name && (hItem ?? '') === (it ? String(it.n) : '')) return;
  if (!sheets.some((s) => s.name === hName)) return fault(`no sheet called ${hName}`);
  void (async () => {
    if (hName !== name) await openSheet(hName!, null);
    const pick = hItem ? sheet?.items.find((i) => String(i.n) === hItem) : undefined;
    if (pick) select({ kind: 'item', n: pick.n, title: pick.title });
  })();
});

(async () => {
  renderFilters();
  await loadSheets();
  if (!sheets.length) {
    $('page').replaceChildren(el('div', 'ttl', 'No review sheets'), blocks(['Nothing is waiting on you: there is no `REVIEW-*.md` in the repo root.']));
    return;
  }
  const [hName, hItem] = decodeURIComponent(location.hash.slice(1)).split('/');
  const start = sheets.find((s) => s.name === hName)?.name ?? sheets[0]!.name;
  await openSheet(start, null);
  const pick = hItem ? (sheet as Sheet | null)?.items.find((i) => String(i.n) === hItem) : undefined;
  if (pick) select({ kind: 'item', n: pick.n, title: pick.title });
})();
