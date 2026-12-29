import { normalize } from '#src/core/match';
import { InvalidRecord, type Codec, type Store, type Unreadable } from '#src/storage';

/**
 * The missed-guesses log: every guess the bank rejected (typed, or submitted by the watchdog), kept on this device
 * only, so the owner can copy them out (Settings → Missed guesses) and feed them to `scripts/bank/misses.py`, which
 * checks each and adds the real ones to that category's Inbox. Repeats of a guess to the same prompt are counted,
 * not stored twice. Nothing leaves the device unless the player copies it.
 */
/** Most distinct misses kept; past it the oldest go (a log, not a record). */
export const MAX_MISSES = 5000;

/** Where a log lives: play's (`misses`), or the debug prompt desk's own (`desk.misses`), kept apart on purpose. */
export type MissLog = 'misses' | 'desk.misses';

export interface Miss {
  /** The prompt's question id (the bank category). */
  q: string;
  prompt: string;
  guess: string;
  /** How many times it was guessed. */
  n: number;
  /** Last time (wall-clock ms). */
  at: number;
  /**
   * Set when the guess was not rejected but corrected as a typo into this answer. A wrong correction (StreamOS scored
   * as SteamOS) would otherwise never reach the log, and the answer it names would stay a blind spot (GitHub #10).
   */
  as?: string;
}

export type MissesLoad = { kind: 'ok'; misses: Miss[] } | Unreadable;

function isMiss(x: unknown): x is Miss {
  const m = x as Partial<Miss>;
  return typeof m === 'object' && m !== null && typeof m.q === 'string' && typeof m.prompt === 'string' &&
    typeof m.guess === 'string' && typeof m.n === 'number' && typeof m.at === 'number' && (m.as === undefined || typeof m.as === 'string');
}

const MISSES_CODEC: Codec<Miss[]> = {
  decode(j) {
    if (Array.isArray(j) && j.every(isMiss)) return j;
    throw new InvalidRecord('shape', 'the missed-guesses log was not readable and has been cleared');
  },
};

/** The log. Unavailable storage is an empty log; a log that is there but unreadable is quarantined and reported. */
export function loadMisses(store: Store, log: MissLog = 'misses'): MissesLoad {
  const r = store.record(log, MISSES_CODEC, { callerReports: true }).read();
  return r.kind === 'ok' ? { kind: 'ok', misses: r.value } : r.kind === 'none' ? { kind: 'ok', misses: [] } : r;
}

/** Add a rejected guess, or one corrected as a typo (`as`: the answer it was corrected into), counted if this prompt
 *  already has it. Storage trouble just means it isn't kept. An unreadable log is quarantined here and the app's
 *  notice says so; this miss starts a fresh one. */
export function recordMiss(store: Store, miss: { q: string; prompt: string; guess: string; at: number; as?: string }, log: MissLog = 'misses'): void {
  if (!normalize(miss.guess)) return;
  const rec = store.record(log, MISSES_CODEC);
  const got = rec.read();
  const misses = got.kind === 'ok' ? got.value : [];
  const key = normalize(miss.guess);
  const same = misses.find((m) => m.q === miss.q && normalize(m.guess) === key);
  if (same) {
    same.n += 1;
    same.at = miss.at;
    if (miss.as) same.as = miss.as;
    else delete same.as; // rejected now (a bank or matcher change): the latest outcome is the one to read
  } else {
    misses.push({ ...miss, guess: miss.guess.trim(), n: 1 });
    if (misses.length > MAX_MISSES) misses.splice(0, misses.length - MAX_MISSES);
  }
  rec.write(misses);
}

export function clearMisses(store: Store, log: MissLog = 'misses'): void {
  store.record(log, MISSES_CODEC).remove();
}

/**
 * The log as Markdown for `scripts/bank/misses.py`: one `## <question id> · <prompt>` section per prompt, then
 * `- <guess> · ×<n>` lines (`- <guess> · ×<n> · scored as <answer>` for a typo correction), most-guessed first.
 */
export function missesMarkdown(misses: readonly Miss[], copiedAt: Date, title = 'nullion missed guesses'): string {
  const byQ = new Map<string, Miss[]>();
  for (const m of misses) byQ.set(m.q, [...(byQ.get(m.q) ?? []), m]);
  const out = [`# ${title} (copied ${copiedAt.toISOString().slice(0, 10)})`, ''];
  for (const [q, ms] of [...byQ].sort((a, b) => a[0].localeCompare(b[0]))) {
    out.push(`## ${q} · ${ms[0]!.prompt}`);
    for (const m of [...ms].sort((a, b) => b.n - a.n || a.guess.localeCompare(b.guess))) out.push(`- ${m.guess} · ×${m.n}${m.as ? ` · scored as ${m.as}` : ''}`);
    out.push('');
  }
  return out.join('\n');
}
