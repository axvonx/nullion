/**
 * Review sheets (`REVIEW-*.md`, format in docs/review-sheets.md): parse one into sections and items, and
 * apply the owner's decisions back to the text. Pure and DOM-free; the markdown stays the source of truth.
 *
 * An item is `- [ ] **N. Title** · meta · meta`, then its fields as `  - key: value` lines (deeper lines
 * belong to the field above). A line that starts `- [` but isn't an item is a broken sheet, and throws.
 */

export interface Field {
  /** The text before the first `: ` (bold markers stripped), or null for a line that isn't `key: value`. */
  key: string | null;
  text: string;
  /** Deeper lines under this field, each with its leading `- ` removed. */
  children: string[];
}

export type Verdict = 'hold' | 'object';

export interface Owner {
  verdict: Verdict | null;
  note: string;
}

export interface Item {
  n: number;
  title: string;
  meta: string[];
  ticked: boolean;
  /** 0-based line of the item line. */
  line: number;
  section: string;
  fields: Field[];
  /** The owner's line (`  - owner: …`), if any. */
  owner: Owner | null;
  /** Why the owner must decide this one (a split-by-reason field), or null: Claude's call stands unless objected to. */
  reason: string | null;
}

export interface Section {
  title: string;
  /** Lines that aren't items: the section's own prose and any non-item lists. */
  prose: string[];
  items: Item[];
}

export interface Sheet {
  title: string;
  /** The header prose, above the first `## ` section. */
  intro: string[];
  sections: Section[];
  items: Item[];
}

export interface ItemKey {
  n: number;
  title: string;
}

const ITEM = /^- \[( |x)\] \*\*(\d+)\. (.+?)\*\*(?: · (.*))?$/;
const CHECKBOX = /^- \[/;
const FIELD = /^ {2}- (.*)$/;
const DEEPER = /^ {4,}(.*)$/;
const KEYED = /^(?:\*\*([^*]{1,60})\*\*|([^:*]{1,48}?)): (.*)$/s;
const OWNER_LINE = /^ {2}- owner: ?(.*)$/;

/**
 * Fields that put an item in "needs you", most specific first (docs/review-sheets.md, "Split by reason").
 * `needs you` is the explicit one; `held` and `vet` mark a prompt held for a reword; a `recommended fix`
 * is a change waiting on the owner's tick.
 */
const REASON_KEYS = ['needs you', 'held', 'vet', 'recommended fix'];

export class SheetError extends Error {}

function parseOwner(raw: string): Owner {
  const m = /^(hold|object)(?:: ?(.*))?$/s.exec(raw.trim());
  if (m) return { verdict: m[1] as Verdict, note: (m[2] ?? '').trim() };
  return { verdict: null, note: raw.trim() };
}

function reasonOf(fields: Field[]): string | null {
  for (const want of REASON_KEYS) {
    const f = fields.find((x) => x.key !== null && x.key.toLowerCase().startsWith(want));
    if (f) return want;
  }
  return null;
}

export function parseSheet(text: string): Sheet {
  const lines = text.split('\n');
  const sheet: Sheet = { title: '', intro: [], sections: [], items: [] };
  let section: Section | null = null;
  let item: Item | null = null;
  let field: Field | null = null;

  lines.forEach((line, i) => {
    if (item) {
      const owner = OWNER_LINE.exec(line);
      if (owner) {
        if (item.owner) throw new SheetError(`line ${i + 1}: item ${item.n} has two owner lines`);
        item.owner = parseOwner(owner[1]!);
        field = null;
        return;
      }
      const f = FIELD.exec(line);
      if (f) {
        const k = KEYED.exec(f[1]!);
        field = k ? { key: (k[1] ?? k[2]!).trim(), text: k[3]!, children: [] } : { key: null, text: f[1]!, children: [] };
        item.fields.push(field);
        return;
      }
      const d = DEEPER.exec(line);
      if (d && field) {
        // `    - x` is a nested line; `    x` wraps the line above it.
        if (d[1]!.startsWith('- ')) field.children.push(d[1]!.slice(2));
        else if (field.children.length) field.children[field.children.length - 1] += ' ' + d[1]!;
        else field.text += ' ' + d[1]!;
        return;
      }
      if (/^ {2}\S/.test(line) && field) {
        field.text += ' ' + line.trim();
        return;
      }
      item.reason = reasonOf(item.fields);
      item = null;
      field = null;
    }
    const m = ITEM.exec(line);
    if (m) {
      if (!section) throw new SheetError(`line ${i + 1}: an item before the first "## " section`);
      item = {
        n: Number(m[2]),
        title: m[3]!,
        meta: m[4] ? m[4].split(' · ').map((s) => s.trim()) : [],
        ticked: m[1] === 'x',
        line: i,
        section: section.title,
        fields: [],
        owner: null,
        reason: null,
      };
      section.items.push(item);
      sheet.items.push(item);
      return;
    }
    if (CHECKBOX.test(line)) throw new SheetError(`line ${i + 1}: a checkbox that isn't an item: ${line.slice(0, 80)}`);
    if (line.startsWith('## ')) {
      section = { title: line.slice(3).trim(), prose: [], items: [] };
      sheet.sections.push(section);
      return;
    }
    if (!section) {
      if (!sheet.title && line.startsWith('# ')) sheet.title = line.slice(2).trim();
      else sheet.intro.push(line);
      return;
    }
    section.prose.push(line);
  });
  if (item) (item as Item).reason = reasonOf((item as Item).fields);

  const seen = new Set<string>();
  for (const it of sheet.items) {
    const k = `${it.n}. ${it.title}`;
    if (seen.has(k)) throw new SheetError(`item "${k}" appears twice`);
    seen.add(k);
  }
  return sheet;
}

/** The one item line for `key`; anything else means the sheet changed under the page, and throws. */
function findItemLine(lines: string[], key: ItemKey): number {
  const hits: number[] = [];
  lines.forEach((l, i) => {
    const m = ITEM.exec(l);
    if (m && Number(m[2]) === key.n && m[3] === key.title) hits.push(i);
  });
  if (hits.length !== 1) {
    throw new SheetError(`item "${key.n}. ${key.title}" is on ${hits.length} lines of the sheet (it changed: reload)`);
  }
  return hits[0]!;
}

export function setTicked(text: string, key: ItemKey, ticked: boolean): string {
  const lines = text.split('\n');
  const i = findItemLine(lines, key);
  lines[i] = lines[i]!.replace(/^- \[( |x)\]/, ticked ? '- [x]' : '- [ ]');
  return lines.join('\n');
}

export function formatOwner(owner: Owner): string | null {
  const note = owner.note.replace(/\s*\n\s*/g, ' ').trim();
  if (!owner.verdict && !note) return null;
  if (!owner.verdict) return `  - owner: ${note}`;
  return note ? `  - owner: ${owner.verdict}: ${note}` : `  - owner: ${owner.verdict}`;
}

/** Write, replace or (for an empty owner) remove the item's owner line, which sits right under the item line. */
export function setOwner(text: string, key: ItemKey, owner: Owner): string {
  const lines = text.split('\n');
  const i = findItemLine(lines, key);
  let at = -1;
  for (let j = i + 1; j < lines.length && /^ {2,}\S/.test(lines[j]!); j++) {
    if (OWNER_LINE.test(lines[j]!)) {
      at = j;
      break;
    }
  }
  const out = formatOwner(owner);
  if (at >= 0) {
    if (out === null) lines.splice(at, 1);
    else lines[at] = out;
  } else if (out !== null) {
    lines.splice(i + 1, 0, out);
  }
  return lines.join('\n');
}

export type Edit =
  | { op: 'tick'; key: ItemKey; ticked: boolean }
  | { op: 'owner'; key: ItemKey; owner: Owner };

export function applyEdit(text: string, edit: Edit): string {
  if (edit.op === 'tick') return setTicked(text, edit.key, edit.ticked);
  if (edit.op === 'owner') return setOwner(text, edit.key, edit.owner);
  throw new SheetError(`unknown edit ${JSON.stringify(edit)}`);
}

/**
 * The picks of a category item's `Bit Flip:` line, each as [answer, why]: the Bit Flip, then every Works on my
 * machine, each after its own ` · Works on my machine: ` label (a category may have several).
 */
export function parsePicks(text: string): { bitflip: [string, string] | null; womm: [string, string][] } {
  const [a, ...ws] = text.split(' · Works on my machine: ');
  const one = (s: string | undefined): [string, string] | null => {
    if (!s || /^none\b/i.test(s.trim())) return null;
    const m = /^(.*?) \(why: (.*)\)\s*$/s.exec(s.trim());
    return m ? [m[1]!, m[2]!] : [s.trim(), ''];
  };
  return { bitflip: one(a), womm: ws.map(one).filter((w): w is [string, string] => w !== null) };
}
