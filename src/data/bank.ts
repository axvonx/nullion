import { enforce } from '#src/core/enforce';
import { parseBankFile, parseIndex, type BankCategory, type IndexRow } from './bank-format';
import type { Fetched, Question, Term } from '#src/core/answers';
import type { Topic } from '#src/core/topics';
import indexText from '#bank/index.md?raw';
import scheduleText from '#bank/schedule.md?raw';
import entryText from '#bank/entry.md?raw';
import clustersText from '#bank/clusters.md?raw';
import { parseClusters, parseEntry, parseSchedule } from './schedule';
import hintsJson from '#bank/hints.json';
import subtitlesJson from '#bank/subtitles.json';
import chipsJson from '#bank/chips.json';
import { safeHint } from './hint';
import { loadChunk } from './chunk-load';

/**
 * The answer bank: bank/<domain>/<id>.md, one human-edited Markdown file per category (grammar in
 * bank-format.ts). bank/index.md is the manifest the page reads to know which questions exist; each category
 * file is its own lazy chunk, so a day fetches only the categories it plays.
 */

const FILES = import.meta.glob(['../../bank/*/*.md', '!../../bank/reports/*.md'], { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>;

/**
 * Search queries per category (bank/search/<id>.json, scripts/bank/search-names.py): canonical answer name -> the web
 * search the end card's answer sheet opens. Every approved category has a file (bank.test.ts).
 */
const SEARCH_FILES = import.meta.glob('../../bank/search/*.json', { import: 'default' }) as Record<string, () => Promise<Record<string, string>>>;
const SEARCH_BY_ID = new Map<string, Record<string, string>>();

/** Where a category's answers come from, most answers first (1-3; scripts/bank/source-names.py). */
export interface AnswerSource {
  name: string;
  url: string;
}

/**
 * Answer sources per category (bank/sources/<id>.json): shown beside the prompt (the book, after misses or by
 * Settings) and in the end card's answer sheet. Informational, never a gate: an answer from elsewhere still scores.
 * Every approved category has a file (bank.test.ts).
 */
// Bundled, not lazy: all of them are ~4 KB gzipped, and as chunks they were a third of Endless's ~670 imports.
const SOURCE_FILES = import.meta.glob('../../bank/sources/*.json', { import: 'default', eager: true }) as Record<string, unknown>;
const SOURCES_BY_ID = new Map<string, readonly AnswerSource[]>();

/** A sources file's content, checked: a malformed file is a bug in its generator. */
export function parseSources(id: string, raw: unknown): readonly AnswerSource[] {
  const list = (raw as { sources?: unknown } | null)?.sources;
  enforce(Array.isArray(list) && list.length >= 1 && list.length <= 3, `bank/sources/${id}.json: need {"sources": [1 to 3 sources]}`);
  return list.map((s, i) => {
    const o = s as { name?: unknown; url?: unknown };
    enforce(typeof o.name === 'string' && o.name.trim().length > 0, `bank/sources/${id}.json: source ${i} has no name`);
    enforce(typeof o.url === 'string' && o.url.startsWith('https://'), `bank/sources/${id}.json: source ${i} needs an https url`);
    return { name: o.name, url: o.url };
  });
}

/**
 * Hint overrides (bank/hints.json, hand-edited): by default the hint after two misses is the category's Accepts line;
 * an entry replaces it with its own text, or with null hides the hint (map projection's says nothing a player lacks).
 */
const HINTS = hintsJson as Record<string, string | null>;
for (const [id, v] of Object.entries(HINTS)) {
  enforce(v === null || (typeof v === 'string' && v.trim().length > 0), `bank/hints.json: ${id} must be null or a non-empty string`);
}

/**
 * Prompt subtitles (bank/subtitles.json, written by scripts/bank/ship-subtitles.py from the owner's ticks on
 * a review sheet): one line of scope shown under the prompt from the start, so a player doesn't learn the scope by
 * losing two guesses to the hint (GitHub #6). A category without one shows none.
 */
const SUBTITLES = subtitlesJson as Record<string, string>;
for (const [id, v] of Object.entries(SUBTITLES)) {
  enforce(typeof v === 'string' && v.trim().length > 0 && v === v.trim(), `bank/subtitles.json: ${id} must be a non-empty trimmed string`);
}

/** The prompt's subtitle, if the owner shipped one for this category. */
export function bankSubtitleFor(id: string): string | undefined {
  return Object.hasOwn(SUBTITLES, id) ? SUBTITLES[id] : undefined;
}

/** Every category bank/subtitles.json names (bank.test.ts checks each is approved). */
export function subtitleIds(): readonly string[] {
  return Object.keys(SUBTITLES);
}

/**
 * Prompt chips (bank/chips.json, written by `scripts/bank/chips.py ship` from the owner's ticks on a sheet):
 * the scope as at most four short rules, ✓ what counts and ✗ what doesn't, in one row under the prompt (owner,
 * 2026-12-14). A category with chips shows them in place of its subtitle; one without keeps the subtitle.
 */
export interface PromptChips {
  in: readonly string[];
  out: readonly string[];
}
export const MAX_CHIPS = 4;
const CHIPS = chipsJson as Record<string, PromptChips>;
for (const [id, c] of Object.entries(CHIPS)) {
  enforce(Array.isArray(c.in) && Array.isArray(c.out), `bank/chips.json: ${id} must have "in" and "out" lists`);
  const n = c.in.length + c.out.length;
  enforce(n >= 1 && n <= MAX_CHIPS, `bank/chips.json: ${id} has ${n} chips (1-${MAX_CHIPS})`);
  for (const t of [...c.in, ...c.out]) enforce(typeof t === 'string' && t.length > 0 && t === t.trim(), `bank/chips.json: ${id} has an empty or untrimmed chip`);
}

/** The prompt's chips, if the owner shipped them for this category. */
export function bankChipsFor(id: string): PromptChips | undefined {
  return Object.hasOwn(CHIPS, id) ? CHIPS[id] : undefined;
}

/** Every category bank/chips.json names (bank.test.ts checks each is approved and names no deep answer). */
export function chipIds(): readonly string[] {
  return Object.keys(CHIPS);
}

interface FileRef {
  path: string;
  domain: string;
  load: () => Promise<string>;
}

const BY_ID = new Map<string, FileRef>();
for (const [path, load] of Object.entries(FILES)) {
  const m = /bank\/([^/]+)\/([^/]+)\.md$/.exec(path);
  enforce(m, `bank: unexpected category path ${path}`);
  const [, domain, id] = m as unknown as [string, string, string];
  enforce(!BY_ID.has(id), `bank: category id ${id} exists in two domains`);
  BY_ID.set(id, { path: `bank/${domain}/${id}.md`, domain, load });
}

export const BANK_INDEX: readonly IndexRow[] = parseIndex(indexText);
for (const r of BANK_INDEX) enforce(BY_ID.has(r.id), `bank/index.md lists ${r.id}, which has no file (run npm run bank:index)`);
enforce(BANK_INDEX.length === BY_ID.size, `bank/index.md has ${BANK_INDEX.length} rows for ${BY_ID.size} files (run npm run bank:index)`);

const ENTRY = parseEntry(entryText);
const CLUSTER = parseClusters(clustersText);

/**
 * hardware-security-history also files computing's history and people (bank/clusters.md). Endless's deep stretches
 * ask hardware and security, so these draw as their own topic, 'computing-history' (owner, 2026-12-06).
 */
const HISTORY_CLUSTERS: ReadonlySet<string> = new Set(['people-in-computing', 'vintage-computers-and-companies', 'gaming-and-consumer-gadgets', 'ai-and-machine-learning']);

function topicOf(r: IndexRow): Topic {
  const cluster = CLUSTER.get(r.id);
  return r.domain === 'hardware-security-history' && cluster !== undefined && HISTORY_CLUSTERS.has(cluster) ? 'computing-history' : r.domain;
}

/** A category as a question. Approved categories always have an entry level (bank.test.ts); a draft may not. */
function toQuestion(r: IndexRow): Question {
  const entry = ENTRY.get(r.id);
  return { id: r.id, tag: r.id, call: `name_a(${r.id.replaceAll('-', '_')})`, prompt: r.prompt, topic: topicOf(r), ...(entry === undefined ? {} : { entry }) };
}

/** Questions the game may ask: approved categories only. */
export const BANK_QUESTIONS: readonly Question[] = BANK_INDEX.filter((r) => r.status === 'approved').map(toQuestion);

const SCHEDULE = parseSchedule(scheduleText);
const QUESTION_BY_ID = new Map(BANK_INDEX.map((r) => [r.id, toQuestion(r)]));

/** The day's prompts, in order, from bank/schedule.md. A missing day is a bug (CI keeps 14 days ahead). */
export function scheduledQuestions(puzzle: number): Question[] {
  const ids = SCHEDULE.get(puzzle);
  enforce(ids, `bank/schedule.md has no row for puzzle #${puzzle} (run npm run bank:schedule)`);
  return ids.map((id) => {
    const q = QUESTION_BY_ID.get(id);
    enforce(q, `bank/schedule.md: puzzle #${puzzle} asks ${id}, which is not in the bank`);
    return q;
  });
}

export async function loadBankCategory(id: string): Promise<BankCategory> {
  const ref = BY_ID.get(id);
  enforce(ref, `bank: no category ${id}`);
  const c = parseBankFile(ref.path, await loadChunk(ref.path, ref.load));
  enforce(c.id === id, `${ref.path}: header says id ${c.id}, file name says ${id}`);
  enforce(c.domain === ref.domain, `${ref.path}: header says domain ${c.domain}, folder says ${ref.domain}`);
  return c;
}

/** A category's playable answers as terms. Inbox candidates are not playable until moved into a tier;
 * unconfirmed (auto) answers play their full tier. */
export function categoryTerms(c: BankCategory): Term[] {
  return c.entries.map((e) => ({
    name: e.name,
    ...(e.aliases.length ? { aliases: e.aliases } : {}),
    tags: { [c.id]: e.tier },
    ...(e.note ? { note: e.note } : {}),
  }));
}

const ACCEPTS_BY_ID = new Map<string, string>();
const STRIP_BY_ID = new Map<string, readonly string[]>();
const LEAD_BY_ID = new Map<string, readonly string[]>();
const PEOPLE_IDS = new Set<string>();

/**
 * Questions with their categories' `strip:` nouns and `lead:` words, for buildAnswerSet. Questions are made from bank/index.md before
 * the files load, so this runs after loadBankTerms; a question whose category did not load is a bug.
 */
export function withBankStrip(qs: readonly Question[]): Question[] {
  return qs.map((q) => {
    const strip = STRIP_BY_ID.get(q.id);
    enforce(strip, `bank: ${q.id} is not loaded (call loadBankTerms first)`);
    const lead = LEAD_BY_ID.get(q.id)!;
    const refuse = NEAR?.[q.id];
    return { ...q, ...(strip.length ? { strip } : {}), ...(lead.length ? { lead } : {}), ...(PEOPLE_IDS.has(q.id) ? { people: true } : {}), ...(refuse ? { refuse } : {}) };
  });
}

/**
 * bank/near.json (`npm run bank:near`, src/data/near-names.test.ts): per category, the known names the matcher must
 * reject instead of correcting into one of its answers (GitHub #10). A category the last run predates has none: that
 * only means fewer refusals, never a wrong answer. Loaded once, by loadBankTerms.
 */
const NEAR_FILE = import.meta.glob('../../bank/near.json', { import: 'default' }) as Record<string, () => Promise<Record<string, string[]>>>;
let NEAR: Record<string, string[]> | undefined;
/** The Accepts line as a hint: deeper examples dropped (src/data/hint.ts). */
const HINT_BY_ID = new Map<string, string>();

/** Plain-English `> Accepts:` guidance for a loaded bank category, if the category file provides one. */
export function bankAcceptsFor(id: string): string | undefined {
  return ACCEPTS_BY_ID.get(id);
}

/**
 * The hint after two misses: bank/hints.json's override, else the Accepts line with no answer deeper than Null
 * pointer among its examples (safeHint). `null` means no hint for this category; `undefined` means it has no hint
 * of its own (the caller may use a generic one).
 */
export function bankHintFor(id: string, accepts: string | undefined): string | null | undefined {
  if (Object.hasOwn(HINTS, id)) return HINTS[id]!;
  return HINT_BY_ID.get(id) ?? accepts;
}

/** True when bank/hints.json names this id (bank.test.ts checks every key is a real category). */
export function hintIds(): readonly string[] {
  return Object.keys(HINTS);
}

/** A loaded category's answer sources; undefined for a question not loaded from the bank (a synthetic test set). */
export function bankSourcesFor(id: string): readonly AnswerSource[] | undefined {
  return SOURCES_BY_ID.get(id);
}

/** Loads one category's sources file (tests check every approved category through this). */
export async function loadSources(id: string): Promise<readonly AnswerSource[]> {
  const raw = SOURCE_FILES[`../../bank/sources/${id}.json`];
  enforce(raw, `bank/sources/${id}.json missing (run python3 -I scripts/bank/source-names.py ${id})`);
  const s = parseSources(id, raw);
  SOURCES_BY_ID.set(id, s);
  return s;
}

/**
 * The search query for a loaded category's answer (canonical name). Only approved categories load (loadBankTerms),
 * and each has a complete search file (bank.test.ts), so a missing file or entry is a bug: new answer without
 * `python3 -I scripts/bank/search-names.py <id>`. There is no fallback.
 */
export function bankSearchQuery(id: string, answer: string): string {
  const f = SEARCH_BY_ID.get(id);
  enforce(f, `bank/search/${id}.json is not loaded (run python3 -I scripts/bank/search-names.py ${id})`);
  const q = f[answer];
  enforce(q, `bank/search/${id}.json has no query for '${answer}' (run python3 -I scripts/bank/search-names.py ${id})`);
  return q;
}

/** Adds queries for answers that are not in the bank (a test's synthetic fillers); the bank's own come from its file. */
export function registerSearchQueries(id: string, queries: Record<string, string>): void {
  SEARCH_BY_ID.set(id, { ...SEARCH_BY_ID.get(id), ...queries });
}

/** One question's answers and its category's own matching words, for a growing answer set. */
export async function fetchQuestion(q: Question): Promise<Fetched> {
  const terms = await loadBankTerms([q.id]);
  return { terms, question: withBankStrip([q])[0]! };
}

export async function loadBankTerms(ids: readonly string[], onPart?: (share: number) => void): Promise<Term[]> {
  const unique = [...new Set(ids)];
  if (!NEAR) {
    const load = NEAR_FILE['../../bank/near.json'];
    enforce(load, 'bank/near.json missing (run npm run bank:near)');
    NEAR = await load();
  }
  let parts = 0;
  const part = <T>(v: T): T => {
    onPart?.(++parts / (2 * unique.length));
    return v;
  };
  const cats = await Promise.all(unique.map((id) => loadBankCategory(id).then(part)));
  for (const c of cats) {
    enforce(c.status === 'approved', `bank: ${c.id} is ${c.status}, not approved`);
    if (c.accepts) {
      ACCEPTS_BY_ID.set(c.id, c.accepts);
      HINT_BY_ID.set(c.id, safeHint(c.accepts, c.entries));
    }
    STRIP_BY_ID.set(c.id, c.strip);
    LEAD_BY_ID.set(c.id, c.lead);
    if (c.people) PEOPLE_IDS.add(c.id);
  }
  await Promise.all(
    unique.map(async (id) => {
      const load = SEARCH_FILES[`../../bank/search/${id}.json`];
      enforce(load, `bank/search/${id}.json missing (run python3 -I scripts/bank/search-names.py ${id})`);
      SEARCH_BY_ID.set(id, await loadChunk(`bank/search/${id}.json`, load));
      await loadSources(id);
      part(id);
    }),
  );
  return cats.flatMap(categoryTerms);
}
