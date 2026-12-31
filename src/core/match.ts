import { enforce } from './enforce';
import type { TierId } from './tiers';

/** A keycap emoji (1️⃣, #️⃣): a digit, # or *, an optional variation selector, then the enclosing keycap. */
const KEYCAP = /^([0-9#*])\uFE0F?\u20E3$/u;
/** A chat shortcode, typed with its colons (:joy:, :+1:, :flag-fr:). */
const SHORTCODE = /^:([\w+-]+):$/;

/**
 * Lowercase, strip diacritics, drop everything that isn't a letter or digit. Text with neither (a pasted emoji) keeps
 * its symbols, so "🔥" can be an alias like any other name: spaces, ASCII, variation selectors and skin tones go
 * ("👍🏽" is "👍"), and a keycap stays apart from its digit. Pasted emoji normalized to nothing until 2026-12-27.
 * A shortcode keeps its colons, so ":bow:" (a person bowing) says nothing about the word "bow".
 */
export function normalize(s: string): string {
  const keycap = KEYCAP.exec(s.trim());
  if (keycap) return `${keycap[1]}\u20E3`;
  const code = SHORTCODE.exec(s.trim());
  if (code) return `:${code[1]!.toLowerCase().replace(/_|(?<=[a-z0-9])-/g, '')}:`;
  const text = s
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    // Symbols that carry meaning in names (C++, C#, F#, MIP*, A*) are spelled out before punctuation is dropped.
    .replace(/\+/g, 'plus')
    .replace(/#/g, 'sharp')
    .replace(/\*/g, 'star')
    .replace(/[^\p{L}\p{N}]/gu, '');
  return text || s.replace(/[\s\x00-\x7F\uFE0E\uFE0F\u{1F3FB}-\u{1F3FF}]/gu, '');
}

/** True for a normalized key of a pasted emoji or a shortcode: exact matches only, never a typo of another one. */
function isSymbolKey(k: string): boolean {
  return k.startsWith(':') || k.endsWith('\u20E3') || !/[\p{L}\p{N}]/u.test(k);
}

/** Edit distance where swapping two adjacent letters counts as one typo (optimal string alignment). */
export function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  const w = b.length + 1;
  const d = new Array<number>((a.length + 1) * w);
  for (let i = 0; i <= a.length; i++) d[i * w] = i;
  for (let j = 0; j <= b.length; j++) d[j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(d[(i - 1) * w + j]! + 1, d[i * w + j - 1]! + 1, d[(i - 1) * w + j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, d[(i - 2) * w + j - 2]! + 1);
      d[i * w + j] = v;
    }
  }
  return d[a.length * w + b.length]!;
}

/** Which letters a normalized string has, as bits (others share bits, which only makes two strings look closer). */
function letterSet(s: string): number {
  let bits = 0;
  for (let i = 0; i < s.length; i++) bits |= 1 << (s.charCodeAt(i) & 31);
  return bits;
}

function bitCount(x: number): number {
  x -= (x >>> 1) & 0x55555555;
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return Math.imul((x + (x >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
}

/** This many people with one surname make it a common one: the first name then has to be right. */
const SHARED_SURNAME = 3;

/** The first and last word of a name of two or more words, normalized. */
function personName(form: string): { first: string; last: string } | undefined {
  const ws = form.trim().split(/\s+/).map(normalize).filter(Boolean);
  return ws.length >= 2 ? { first: ws[0]!, last: ws[ws.length - 1]! } : undefined;
}

/** How many typos we forgive, by normalized length. Short words get none: "mcs" vs "cna" must not collide. */
export function typoBudget(len: number): number {
  if (len >= 9) return 2;
  if (len >= 5) return 1;
  return 0;
}

/** A four-letter guess is forgiven only a swap of two adjacent letters ("etx4"), never a changed letter ("ext3"). */
function isAdjacentSwap(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const diff: number[] = [];
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) diff.push(i);
  return diff.length === 2 && diff[1] === diff[0]! + 1 && a[diff[0]!] === b[diff[1]!] && a[diff[1]!] === b[diff[0]!];
}

/**
 * True when `guess` and `key` (both normalized) name different things however close they are, so the typo budget must
 * not join them: their digits differ ("amiga600" / "amiga500", "macintosh512k" / "macintosh"), or one is the other
 * with 2+ characters on one end ("macintoshse" / "macintosh", "atari800xl" / "atari800"). Owner playtest 2026-12-07.
 */
export function namesAnotherModel(guess: string, key: string): boolean {
  const digits = (s: string) => (s.match(/\p{N}+/gu) ?? []).join(',');
  if (digits(guess) !== digits(key)) return true;
  const [short, long] = guess.length <= key.length ? [guess, key] : [key, guess];
  return long.length - short.length >= 2 && (long.startsWith(short) || long.endsWith(short));
}

/**
 * How a typo may touch each character of a key, by the word it falls in (GitHub #10: "RPS algorithm" had scored as
 * "EPA algorithm", both edits inside the acronym, paid for by the length of "algorithm"). In a name of two or more
 * words, a short word (4 characters or fewer, normalized) is a name in its own right, not a slip of the fingers:
 * - FREE (a longer word): edits count only against the whole name's typo budget;
 * - SHORT: all the short words together take at most one edit, so two can't both be rewritten ("Max mono" for
 *   "Mac mini");
 * - LOCKED (a short word written in capitals in the bank, 2+ letters: EPA, OS): only two adjacent letters swapped
 *   ("EAP"), as four-letter guesses are in step 3; a changed, added or dropped letter is another acronym. The swap
 *   counts as the one short-word edit.
 * A one-word name has no guards: its own length sets the budget, as before. An edit between two words (a letter
 * added at the seam) counts against the looser of the two, and an "s" on the end is a plural, never charged.
 */
const FREE = 0;
const SHORT = 1;
const LOCKED = 2;

/** The words of a written name as [normalized word, guard], or the empty list for a one-word name. */
export function nameWords(form: string): [string, number][] {
  const words: [string, number][] = [];
  for (const w of form.normalize('NFKD').replace(/\p{M}/gu, '').split(/[^\p{L}\p{N}+#*]+/u)) {
    const n = normalize(w);
    if (!n) continue;
    const acronym = (w.match(/\p{L}/gu) ?? []).length >= 2 && w === w.toUpperCase() && w !== w.toLowerCase();
    words.push([n, n.length > 4 ? FREE : acronym ? LOCKED : SHORT]);
  }
  return words.length >= 2 ? words : [];
}

/**
 * Per-character guards for `key` read off `form`'s words, when `key` is the form or a leading run of its words (a
 * short form). Undefined when the form doesn't spell the key that way or the key covers fewer than two words.
 */
export function keyGuards(form: string, key: string): Uint8Array | undefined {
  const g = new Uint8Array(key.length);
  let at = 0;
  let count = 0;
  for (const [w, guard] of nameWords(form)) {
    if (at === key.length) break;
    if (!key.startsWith(w, at)) return undefined;
    g.fill(guard, at, at + w.length);
    at += w.length;
    count++;
  }
  return at === key.length && count >= 2 ? g : undefined;
}

/**
 * editDistance(guess, key) under the key's word guards (see FREE/SHORT/LOCKED): the fewest edits that change no
 * locked character (bar one swap) and spend at most one edit on short words, or Infinity. With no guards it is plain editDistance.
 */
export function guardedEditDistance(a: string, b: string, g: Uint8Array | undefined): number {
  if (!g) return editDistance(a, b);
  enforce(g.length === b.length, `guards for "${b}" have length ${g.length}`);
  const w = b.length + 1;
  // d[s]: the fewest edits so far, having spent s (0 or 1) edits on short words.
  const d = [new Array<number>((a.length + 1) * w).fill(Infinity), new Array<number>((a.length + 1) * w).fill(Infinity)];
  d[0]![0] = 0;
  // A letter inserted before key position j falls in the looser of its neighbours.
  const seam = (j: number) => Math.min(j > 0 ? g[j - 1]! : LOCKED, j < b.length ? g[j]! : LOCKED);
  for (let i = 0; i <= a.length; i++) {
    for (let j = 0; j <= b.length; j++) {
      if (i === 0 && j === 0) continue;
      for (const s of [0, 1] as const) {
        const step = (from: number, guard: number) =>
          guard === FREE ? d[s]![from]! + 1 : guard === SHORT && s === 1 ? d[0]![from]! + 1 : Infinity;
        let v = Infinity;
        if (i > 0 && j > 0) {
          if (a[i - 1] === b[j - 1]) v = d[s]![(i - 1) * w + j - 1]!;
          v = Math.min(v, step((i - 1) * w + j - 1, g[j - 1]!));
        }
        if (j > 0) v = Math.min(v, step(i * w + j - 1, g[j - 1]!));
        // An "s" after the last word is a plural ("Windows XPs"), not a typo in it.
        if (i > 0) v = Math.min(v, step((i - 1) * w + j, j === b.length && a[i - 1] === 's' ? FREE : seam(j)));
        // Two letters swapped, even in an acronym ("EAP" for EPA), are a slip like step 3's "etx4": a short-word edit.
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, step((i - 2) * w + j - 2, Math.min(Math.max(g[j - 1]!, g[j - 2]!), SHORT)));
        d[s]![i * w + j] = v;
      }
    }
  }
  return Math.min(d[0]![a.length * w + b.length]!, d[1]![a.length * w + b.length]!);
}

/**
 * A guess shorter than this is never corrected into a Race condition or deeper (owner, 2026-12-27): random short
 * strings landed on rare answers, as in krillion ("sonos" scored a sailing dinghy). An exact name or alias still counts
 * at any length. Measured on 24,065 simulated typos: it turns away 1 in 50 of those corrected rightly.
 */
export const SHORT_GUESS = 7;
const RARE: ReadonlySet<TierId> = new Set(['race', 'heisenbug', 'bitflip']);

/** A typo corrected into `entry`, or turned away with a word about spelling when SHORT_GUESS forbids it. */
function correctedTo(entry: CategoryEntry, normalized: string, sure?: boolean): CheckResult {
  if (normalized.length < SHORT_GUESS && RARE.has(entry.tier)) return { kind: 'rejected', normalized, spelling: true };
  return { kind: 'accepted', entry, corrected: true, ...(sure === undefined ? {} : { sure }) };
}

/** A one-typo correction of a name this long is accepted without asking, even when the player asked to confirm. */
export const SURE_CORRECTION_LEN = 7;

/**
 * Every answer has one canonical form, its entry's name. True when `guess`, accepted as `res`, is some other form of
 * it (an alias, another phrasing, a short form, or a typo of an alias): the player is shown the name and confirms it.
 * A guess that is the name after normalizing, or a typo of the name itself, is not.
 */
export function isNonCanonical(guess: string, res: Extract<CheckResult, { kind: 'accepted' }>): boolean {
  // Canonical means the entry's name as written, case-insensitive, with no leading spaces (trailing spaces are fine).
  // Anything else the matcher accepts (an alias, another spelling, a typo) is shown corrected and waits for Enter.
  void res.corrected;
  return guess.replace(/\s+$/, '').toLowerCase() !== res.entry.name.toLowerCase();
}

/**
 * True when an accepted guess required significant fuzzy correction (never case, punctuation, phrasing, an exact alias,
 * or a minor single-character slip on a long name): multi-edit rescues, high relative edit distance (>= 20% of the
 * matched key), or a wrong leading character.
 */
export function isSignificantFuzzyMatch(guess: string, res: Extract<CheckResult, { kind: 'accepted' }>): boolean {
  if (!res.corrected) return false;
  const norm = normalize(guess);
  if (!norm) return false;
  let bestDist = Infinity;
  let bestKey = normalize(res.entry.name);
  const keys = res.entry.keys.length > 0 ? res.entry.keys : [bestKey];
  for (const k of keys) {
    const d = editDistance(norm, k);
    if (d < bestDist) {
      bestDist = d;
      bestKey = k;
    }
  }
  if (!Number.isFinite(bestDist) || bestDist <= 0) return false;
  const baseLen = Math.max(norm.length, bestKey.length, 1);
  const ratio = bestDist / baseLen;
  return bestDist >= 2 || ratio >= 0.2;
}

/**
 * "Name a type of lock" → "lock": what kind of thing the prompt asks for. Other phrasings are kept whole. A trailing
 * bracket is the prompt's examples or a limit, not its noun ("Name a famous piece of malware (like WannaCry or
 * Stuxnet)" → "famous piece of malware").
 */
export function promptSubject(prompt: string): string {
  const m = /^name (?:an?|the)\s+(?:(?:type|kind|sort|form) of\s+)?(.+?)(?:\s*\([^()]*\))?[.?!]?$/i.exec(prompt.trim());
  return m ? m[1]! : prompt.trim();
}

/** Nouns a player may tack onto an answer whatever the prompt ("quicksort algorithm", "ext4 filesystem"). */
const GENERIC_TAILS = [
  'algorithm', 'algo', 'language', 'lang', 'filesystem', 'file system', 'fs', 'format', 'file format', 'protocol',
  'scheme', 'function', 'command', 'tool', 'module', 'extension', 'license', 'licence', 'os', 'operating system',
  'attack', 'cipher', 'allocator', 'technique',
  // Owner, 2026-12-06 ("rosenbrock" for "Rosenbrock method" was rejected). "system" and "model" stay out: they
  // shorten to junk ("P system" -> "p"); a category that wants them lists them in its `strip:` line.
  'method', 'test', 'rule', 'problem', 'engine',
];

/**
 * Short forms players type for a prompt's noun ("Lua VM" for "Lua virtual machine"): when a suffix of the prompt's
 * subject is one of these phrases, its short form is a tail too (GitHub #5: "Parrot VM" was rejected for "Name a
 * bytecode virtual machine" while "Parrot virtual machine" was accepted).
 */
// Only "vm" (measured 2026-12-14 over the approved bank): "db" for database made "java" an answer through "Java DB";
// "fs" and "os" are generic tails already.
const NOUN_SHORT: Readonly<Record<string, string>> = { 'virtual machine': 'vm' };

/** Two-letter words a player types as words, never as an answer's short form ("IS lock" is not "is"). */
const WORDS_2: ReadonlySet<string> = new Set([
  'am', 'an', 'as', 'at', 'be', 'by', 'do', 'go', 'he', 'hi', 'if', 'in', 'is', 'it', 'me', 'my', 'no', 'of', 'oh', 'ok',
  'on', 'or', 'ox', 're', 'so', 'to', 'up', 'us', 'we', 'ye', 'yo', 'xx',
]);

/**
 * The prompt's noun as tails, longest first: every trailing run of the subject's words ("bytecode virtual machine",
 * "virtual machine", "machine"), each with its NOUN_SHORT form. Before 2026-12-14 only the whole subject and its last
 * word were tails, so "Lua virtual machine" kept "lua virtual" (GitHub #5).
 */
export function subjectTails(prompt: string | undefined): string[] {
  if (!prompt) return [];
  const ws = promptSubject(prompt).toLowerCase().split(/\s+/).filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i < ws.length; i++) {
    const t = ws.slice(i).join(' ');
    out.add(t);
    const sh = NOUN_SHORT[t];
    if (sh) out.add(sh);
  }
  return [...out];
}

/**
 * Words a word-order match ignores: function words only. Dropping more (the prompt's noun, generic tails) made it a
 * loose word-subset match: "B*-tree" scored as Btrfs and "bloom filter" as the Bloom join (measured 2026-12-08).
 */
// Not "a": it is a word in names (A*, PDP-8/A); a leading article is the phrasings step's job.
const BAG_STOP: ReadonlySet<string> = new Set(['the', 'of', 'and', 'for', 'with']);

/**
 * A name's words as a sorted multiset, for word-order matching ("prime fibonacci" and "Fibonacci primes" share
 * "fibonacci prime"): lower case, split on anything but letters and digits, a plural "s" dropped from words over 3
 * letters, the `drop` words left out. Undefined under two words: one word has no order to get wrong.
 */
function wordBag(s: string, drop: ReadonlySet<string> = BAG_STOP): string | undefined {
  const ws = (s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
    .map((w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w))
    .filter((w) => !drop.has(w));
  return ws.length >= 2 ? ws.sort().join(' ') : undefined;
}

/** Singular forms of a plural word ("mutexes" → "mutex", "queries" → "query", "trees" → "tree"); none for others. */
function singular(word: string): string[] {
  const out: string[] = [];
  if (word.length > 4 && word.endsWith('ies')) out.push(word.slice(0, -3) + 'y');
  if (word.length > 3 && /(s|x|z|ch|sh)es$/.test(word)) out.push(word.slice(0, -2));
  // "ss" too: an acronym's plural ("HFSs" → "HFS"). Safe, since a candidate only counts when it is an answer's name.
  if (word.length > 3 && word.endsWith('s')) out.push(word.slice(0, -1));
  return out;
}

/**
 * The ways a player says the same answer that aren't typos, as normalized candidates in two rounds, smallest change
 * first: (1) a leading article dropped ("a mutex", "the Linux kernel") or a plural made singular ("mutexes",
 * "B-trees"); (2) as well, the prompt's own noun or a generic one dropped off the end ("mutex lock", "ext4
 * filesystem"). A guess that round 1 already resolves never reaches round 2, so "tree locks" is "tree lock", not
 * "tree".
 */
export function phrasings(guess: string, tails: readonly string[]): [string[], string[]] {
  const words = guess.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const light = new Set<string>();
  const heavy = new Set<string>();
  const add = (into: Set<string>, ws: string[]) => {
    if (ws.length === 0) return;
    into.add(normalize(ws.join(' ')));
    for (const s of singular(ws[ws.length - 1]!)) into.add(normalize([...ws.slice(0, -1), s].join(' ')));
  };
  const bases = [words];
  if (words.length > 1 && ['a', 'an', 'the'].includes(words[0]!)) bases.push(words.slice(1));
  for (const ws of bases) {
    add(light, ws);
    for (const tail of tails) {
      const tw = tail.toLowerCase().split(/\s+/);
      if (ws.length <= tw.length) continue;
      const end = ws.slice(-tw.length);
      // The tail itself may be plural ("mutex locks").
      if (end.every((w, i) => w === tw[i] || (i === tw.length - 1 && singular(w).includes(tw[i]!)))) add(heavy, ws.slice(0, -tw.length));
    }
  }
  const keep = (set: Set<string>) => [...set].filter((f) => f.length > 0);
  return [keep(light), keep(heavy).filter((f) => !light.has(f))];
}

export interface CategoryEntry {
  /** Display name. */
  name: string;
  tier: TierId;
  /** Normalized keys this entry answers to (name + aliases). */
  keys: string[];
  /** Optional note shown after landing it. */
  note?: string;
  /**
   * The name and aliases as written (before normalizing), so the index can also answer to each without the prompt's
   * noun ("Lorenz" for "Lorenz cipher"). Optional: an entry without them only answers to its keys.
   */
  forms?: string[];
}

export type CheckResult =
  /** `corrected`: a typo was fixed. `sure`: one typo on a long name, needing no confirmation. */
  | { kind: 'accepted'; entry: CategoryEntry; corrected: boolean; sure?: boolean }
  /** `spelling`: one slip away from a rare answer, too short a guess to correct (SHORT_GUESS): say "check your spelling". */
  | { kind: 'rejected'; normalized: string; spelling?: true };

/** Fast lookup over one category's entries. Duplicate keys within a category are a data bug. */
export class CategoryIndex {
  private byKey = new Map<string, CategoryEntry>();
  /** The byKey entries a typo is measured against: all but pasted emoji and shortcodes. */
  private readonly typoKeys: [string, CategoryEntry][] = [];
  /**
   * Each entry's names with the prompt's noun or a generic one dropped off the end ("lorenz" for "Lorenz cipher"),
   * where that is no entry's own key and only one entry shortens to it (null: two do, so it is ambiguous).
   */
  private byShort = new Map<string, CategoryEntry | null>();
  /** Nouns stripped off the end of a guess: the prompt's subject ("lock", "memory allocator") and generic ones. */
  private readonly tails: readonly string[];
  /** Word guards for each typo candidate key that spans two or more written words (see keyGuards). */
  private guards = new Map<string, Uint8Array>();
  /** Known names a typo may never be corrected from (constructor's `refuse`). */
  private readonly refuse: ReadonlySet<string>;
  /**
   * Each entry's names with one of the category's lead words dropped off the front ("vista" for "Windows Vista",
   * "35" for "Windows NT 3.5"), one map per round: leads of fewer words first, so "3.1" is Windows 3.1 before NT 3.1.
   * Null: two entries shorten to it in the same round, so it is ambiguous. Never a typo base (owner playtest
   * 2026-12-21: "3.5", "Vista", "95" were rejected for "Name a Windows version").
   */
  private byLead: Map<string, CategoryEntry | null>[] = [];
  /** The `lead:` words, split, for a guess that adds them ("CONFIG_BPF", "java.lang.Error"). */
  private readonly leads: readonly string[][];
  /** Each typo candidate's letterSet, to skip a key no typo can reach before measuring it. */
  private readonly letters = new Map<string, number>();
  /** In a category of people: every first name, and every surname with the people who have it. */
  private readonly firstNames = new Set<string>();
  private readonly surnames = new Map<string, Set<CategoryEntry>>();
  /** Each name's word multiset (wordBag) -> the one entry that has it (null: two entries do, so order matters). */
  private byBag = new Map<string, CategoryEntry | null>();

  constructor(
    readonly entries: readonly CategoryEntry[],
    prompt?: string,
    /** The category's own extra nouns (the bank file's `strip:` line). */
    strip: readonly string[] = [],
    /**
     * Normalized guesses that are themselves known names (another bank answer, an Inbox line, a Wikipedia computing
     * title) that the typo steps would otherwise correct into one of this category's entries: StreamOS is not a typo
     * of SteamOS. Such a guess is rejected, never corrected, so it is logged as a miss (bank/near/<id>.json, GitHub #10).
     */
    refuse: readonly string[] = [],
    /** Words a player may leave off, or put on, the front of this category's answers (the bank file's `lead:` line). */
    lead: readonly string[] = [],
    /** The answers are people (the bank file's `names: people` line): see `anotherPerson`. */
    private readonly people = false,
  ) {
    this.refuse = new Set(refuse);
    this.leads = lead.map((l) => l.split(' '));
    const own = subjectTails(prompt);
    // Longest first, so "memory allocator" is tried before "allocator".
    // A person's name has no noun to leave off: "lang" is a generic tail, and "Richard" scored as Richard Lang.
    this.tails = people ? [] : [...new Set([...own, ...GENERIC_TAILS, ...strip])].sort((a, b) => b.length - a.length);
    for (const e of entries) {
      enforce(e.keys.length > 0, `entry ${e.name} has no keys`);
      for (const k of e.keys) {
        enforce(k.length > 0, `entry ${e.name} has an empty key`);
        const prior = this.byKey.get(k);
        enforce(!prior || prior === e, `key "${k}" claimed by both "${prior?.name}" and "${e.name}"`);
        this.byKey.set(k, e);
      }
    }
    for (const [k, e] of this.byKey) if (!isSymbolKey(k)) this.typoKeys.push([k, e]);
    // A category whose answers are letters (RISC-V's M, V, Q) takes a one-letter short form ("P" for "P extension");
    // elsewhere a single letter is no answer ("v" for the V operating system, "z" for Z shell).
    const letterNamed = entries.filter((e) => normalize(e.name).length === 1).length >= 2;
    for (const e of people ? [] : entries) {
      for (const form of e.forms ?? []) {
        // A multi-word name ending in a plural also answers to its singular ("Wieferich prime" for "Wieferich primes",
        // "natural number"): the mirror of a plural guess made singular. Not one-word names: "stack" is not the
        // Stacks framework. Before this, the known-name refusal (bank/near.json) rejected 203 such singulars, since
        // Wikipedia titles are singular and the typo step had corrected them (2026-12-08).
        const ws = form.toLowerCase().trim().split(/\s+/);
        const singulars = ws.length > 1 ? singular(ws[ws.length - 1]!).map((s) => normalize([...ws.slice(0, -1), s].join(' '))) : [];
        // A short form under 3 characters only when it is a name minus the prompt's own noun ("LU" for "LU
        // factorization" in "Name a matrix factorization", GitHub #5), never minus a generic tail or a strip: noun
        // ("P system" -> "p" is junk in a category that strips "system"); never a common two-letter word; one letter
        // only in a letter-named category.
        const viaOwn = new Set(phrasings(form, own)[1]);
        for (const k of [...phrasings(form, this.tails)[1], ...singulars]) {
          if ((k.length < 3 && !(viaOwn.has(k) && (k.length === 2 ? !WORDS_2.has(k) : letterNamed))) || this.byKey.has(k)) continue;
          const prior = this.byShort.get(k);
          this.byShort.set(k, prior === undefined || prior === e ? e : null);
        }
      }
    }
    // Lead words, by word count: a short form is kept at any length when it has a digit ("7" for Windows 7); else at
    // two letters or more, and never a common two-letter word ("me"), which needs an alias.
    const rounds = new Map<number, string[][]>();
    for (const l of lead) {
      const lw = l.split(/[\s-]+/);
      rounds.set(lw.length, [...(rounds.get(lw.length) ?? []), lw]);
    }
    for (const [, leads] of [...rounds].sort((a, b) => a[0] - b[0])) {
      const round = new Map<string, CategoryEntry | null>();
      for (const e of entries) {
        for (const form of e.forms ?? []) {
          const ws = form.toLowerCase().trim().split(/[\s-]+/);
          for (const lw of leads) {
            if (ws.length <= lw.length || !lw.every((w, i) => ws[i] === w)) continue;
            const k = normalize(ws.slice(lw.length).join(' '));
            if (!(k.length >= 3 || /\p{N}/u.test(k) || (k.length === 2 && !WORDS_2.has(k))) || this.byKey.has(k)) continue;
            const prior = round.get(k);
            round.set(k, prior === undefined || prior === e ? e : null);
          }
        }
      }
      this.byLead.push(round);
    }
    // An entry claims its words and every set one word smaller, so names nested in another entry's words are
    // ambiguous too ("Kernighan–Lin" beside "Lin–Kernighan TSP": both claim "kernighan lin").
    const claims = new Map<string, Set<CategoryEntry>>();
    const claim = (b: string, e: CategoryEntry) => (claims.get(b) ?? claims.set(b, new Set()).get(b)!).add(e);
    const full = new Map<string, CategoryEntry>();
    for (const e of entries) {
      for (const form of e.forms ?? []) {
        const b = wordBag(form);
        if (!b) continue;
        full.set(b, e);
        claim(b, e);
        const ws = b.split(' ');
        if (ws.length > 2) for (let i = 0; i < ws.length; i++) claim(ws.filter((_, j) => j !== i).join(' '), e);
      }
    }
    for (const [b, e] of full) this.byBag.set(b, claims.get(b)!.size === 1 ? e : null);
    for (const [k, e] of this.candidates()) {
      for (const form of e.forms ?? []) {
        const g = keyGuards(form, k);
        if (g) {
          this.guards.set(k, g);
          break;
        }
      }
    }
    for (const [k] of this.candidates()) this.letters.set(k, letterSet(k));
    if (people) {
      for (const e of entries) {
        for (const form of e.forms ?? []) {
          const p = personName(form);
          if (!p) continue;
          this.firstNames.add(p.first);
          (this.surnames.get(p.last) ?? this.surnames.set(p.last, new Set()).get(p.last)!).add(e);
        }
      }
    }
  }

  /**
   * In a category of people, a guess made of a first name and a surname the category knows is another person, not a
   * typo of `e`: Ken Thompson is not Ben Thompson (2026-12-30: with 12,000 founders listed, 18% of made-up names were
   * corrected into one). Unless the surname is right and nearly `e`'s alone: Jon Collison is John Collison.
   */
  private anotherPerson(guess: string, e: CategoryEntry): boolean {
    if (!this.people) return false;
    const typed = personName(guess);
    const n = normalize(guess);
    // Typed without a space, every way to split it into a known first name and a known surname counts.
    const readings = typed ? [typed] : Array.from({ length: Math.max(0, n.length - 1) }, (_, i) => ({ first: n.slice(0, i + 1), last: n.slice(i + 1) }));
    return readings.some(({ first, last }) => {
      const holders = this.surnames.get(last);
      return !!holders && this.firstNames.has(first) && (!holders.has(e) || holders.size >= SHARED_SURNAME);
    });
  }

  /** The short-form entry for a normalized key, or undefined when there is none or it is ambiguous. */
  private short(k: string): CategoryEntry | undefined {
    return this.byShort.get(k) ?? undefined;
  }

  /** The keys a typo is measured against, for scripts/bank near-name generation (bank/near, near-names.test.ts). */
  correctionKeys(): string[] {
    return [...this.candidates()].map(([k]) => k);
  }

  /** Every key a typo may be measured against: the entries' own keys, then their unambiguous short forms. */
  private *candidates(): Iterable<[string, CategoryEntry]> {
    yield* this.typoKeys;
    for (const [k, e] of this.byShort) if (e) yield [k, e];
  }

  check(guess: string): CheckResult {
    const n = normalize(guess);
    if (n.length === 0) return { kind: 'rejected', normalized: n };
    const exact = this.byKey.get(n);
    if (exact) return { kind: 'accepted', entry: exact, corrected: false };
    if (isSymbolKey(n)) {
      // A shortcode nobody listed may still be an answer's own name (":rocket:").
      const bare = n.startsWith(':') ? this.byKey.get(normalize(n.slice(1, -1))) : undefined;
      return bare ? { kind: 'accepted', entry: bare, corrected: false } : { kind: 'rejected', normalized: n };
    }

    // Same answer, other phrasing (article, plural, then the prompt's noun on the end): exact, if a round names
    // exactly one entry. Two entries in a round is ambiguous: rejected rather than guessed.
    // Not in a category of people: John Moore and John Moores are two men, not one and a plural.
    const [light, heavy] = this.people ? [[], []] : phrasings(guess, this.tails);
    for (const round of [light, heavy]) {
      const hits = new Set<CategoryEntry>();
      for (const f of round) {
        const e = this.byKey.get(f);
        if (e) hits.add(e);
      }
      if (hits.size === 1) return { kind: 'accepted', entry: [...hits][0]!, corrected: false };
      if (hits.size > 1) return { kind: 'rejected', normalized: n };
    }

    // An answer's name without the prompt's noun ("Lorenz" for "Lorenz cipher"), after every phrasing of an answer's
    // own name, so "MVS system" stays MVS rather than the short form of "MVS System Extension". A short form two
    // answers share is rejected, not guessed.
    for (const round of [[n], light, heavy]) {
      const hits = new Set<CategoryEntry>();
      let shared = false;
      for (const f of round) {
        if (!this.byShort.has(f)) continue;
        const e = this.short(f);
        if (e) hits.add(e);
        else shared = true;
      }
      if (shared || hits.size > 1) return { kind: 'rejected', normalized: n };
      if (hits.size === 1) return { kind: 'accepted', entry: [...hits][0]!, corrected: false };
    }

    // An answer's name with the category's lead words in front ("CONFIG_BPF" for "BPF"): the rest must be an exact name.
    for (const words of this.leads) {
      const rest = guess.trim().toLowerCase().split(/[^\p{L}\p{N}]+/u);
      if (!words.every((w, i) => rest[i] === w)) continue;
      const e = this.byKey.get(normalize(rest.slice(words.length).join(' ')));
      if (e) return { kind: 'accepted', entry: e, corrected: false };
    }

    // An answer's name without the category's lead words ("Vista" for "Windows Vista"): the first round that knows
    // the guess decides, and a short form two answers share there is rejected, not guessed.
    for (const round of this.byLead) {
      const hits = new Set<CategoryEntry>();
      let shared = false;
      for (const f of [n, ...light]) {
        if (!round.has(f)) continue;
        const e = round.get(f);
        if (e) hits.add(e);
        else shared = true;
      }
      if (shared || hits.size > 1) return { kind: 'rejected', normalized: n };
      if (hits.size === 1) return { kind: 'accepted', entry: [...hits][0]!, corrected: false };
    }

    // A known name is never a typo of another one (GitHub #10): rejected, so it reaches the misses log.
    if (this.refuse.has(n)) return { kind: 'rejected', normalized: n };

    // The same words in another order ("prime fibonacci" for Fibonacci primes, owner 2026-12-08), when they are one
    // entry's words and no other entry's: Kernighan–Lin and Lin–Kernighan are two algorithms, so neither reorders.
    // Shown corrected, so the player confirms it, and logged as "scored as". No known-name refusals here: a known
    // name in another order is mostly the same thing ("Publish and Subscribe", "Windows NT 3.5 Server"), so refusing
    // them blocked right answers (measured 2026-12-08); about 165 known names now reorder into an answer.
    const bag = wordBag(guess);
    const reordered = bag === undefined ? undefined : this.byBag.get(bag);
    if (reordered && !this.anotherPerson(guess, reordered)) return { kind: 'accepted', entry: reordered, corrected: true };

    if (n.length === 4) {
      // Four letters: only an adjacent swap, and only if it names one entry. Digits are part of the name (#7):
      // "4040" is not a typo of the 4004.
      const swaps = new Set<CategoryEntry>();
      for (const [k, e] of this.candidates()) if (isAdjacentSwap(n, k) && !namesAnotherModel(n, k)) swaps.add(e);
      return swaps.size === 1 ? correctedTo([...swaps][0]!, n) : { kind: 'rejected', normalized: n };
    }

    const budget = typoBudget(n.length);
    if (budget === 0) return { kind: 'rejected', normalized: n };
    let best: { entry: CategoryEntry; d: number } | undefined;
    let tie = false;
    const have = letterSet(n);
    for (const [k, e] of this.candidates()) {
      if (Math.abs(k.length - n.length) > budget) continue;
      if (bitCount(have ^ this.letters.get(k)!) > 2 * budget) continue; // each edit changes at most two letters
      if (namesAnotherModel(n, k)) continue;
      const d = guardedEditDistance(n, k, this.guards.get(k));
      if (d > budget) continue;
      if (!best || d < best.d) {
        best = { entry: e, d };
        tie = false;
      } else if (d === best.d && best.entry !== e) {
        tie = true;
      }
    }
    // An ambiguous typo is rejected rather than guessed: better a retry than a wrong answer.
    if (best && !tie && !this.anotherPerson(guess, best.entry)) return correctedTo(best.entry, n, best.d === 1 && n.length >= SURE_CORRECTION_LEN);
    return { kind: 'rejected', normalized: n };
  }
}
