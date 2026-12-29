import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildAnswerSet } from '#src/core/answers';
import { CategoryIndex, normalize, typoBudget } from '#src/core/match';
import { BANK_QUESTIONS, loadBankTerms, withBankStrip } from './bank';

/**
 * bank/near.json: per approved category, the known names the typo steps would otherwise correct into one of its
 * answers (StreamOS into SteamOS, Memcached into MemcacheDB). The matcher rejects them instead (CategoryIndex
 * `refuse`), so they are logged as misses rather than scored as something else (GitHub #10).
 *
 * Known names: every name and alias in every bank file (drafts and Inboxes included) and design/inbox-rejected, plus
 * the Wikipedia computing titles in design/coverage/universe.tsv (depth 4 or less; local only, gitignored).
 * `npm run bank:near` regenerates the file (NEAR=1); it is too slow for bank:index, so the plain test checks the
 * file's shape, and fails when a category approved since the last run has no entry yet.
 */
const REPO = new URL('../..', import.meta.url).pathname;
const OUT = join(REPO, 'bank/near.json');

function bankNames(): Set<string> {
  const out = new Set<string>();
  const walk = (dir: string) => {
    for (const d of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, d.name);
      if (d.isDirectory()) {
        if (!['reports', 'links', 'search', 'sources'].includes(d.name)) walk(p);
        continue;
      }
      if (!d.name.endsWith('.md') || d.name === 'index.md') continue;
      for (const line of readFileSync(p, 'utf8').split('\n')) {
        if (!line.startsWith('- ')) continue;
        const body = line.slice(2).replace(/\s*\((auto|suggested: [^)]*)\)\s*$/, '');
        for (const part of body.split(' | ')) {
          const k = normalize(part);
          if (k) out.add(k);
        }
      }
    }
  };
  walk(join(REPO, 'bank'));
  const rej = join(REPO, 'design/inbox-rejected');
  for (const f of readdirSync(rej)) {
    for (const line of readFileSync(join(rej, f), 'utf8').split('\n')) {
      if (!line.startsWith('- ')) continue;
      const k = normalize(line.slice(2).replace(/\s*\(suggested:.*$/, ''));
      if (k) out.add(k);
    }
  }
  return out;
}

function wikiNames(): Set<string> {
  const path = join(REPO, 'design/coverage/universe.tsv');
  if (!existsSync(path)) throw new Error(`${path} is missing: bank:near needs the local Wikipedia universe`);
  const out = new Set<string>();
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    const [title, depth] = line.split('\t');
    if (!title || Number(depth) > 4) continue;
    const k = normalize(title.replace(/\s*\([^)]*\)\s*$/, ''));
    if (k) out.add(k);
  }
  return out;
}

/** Every string reachable by deleting up to `d` characters (the symmetric-delete index: two strings within d
 *  edits, swaps included, share a member). */
function deletes(s: string, d: number): Set<string> {
  let layer = new Set([s]);
  const all = new Set([s]);
  for (let i = 0; i < d; i++) {
    const next = new Set<string>();
    for (const w of layer) for (let j = 0; j < w.length; j++) next.add(w.slice(0, j) + w.slice(j + 1));
    for (const w of next) all.add(w);
    layer = next;
  }
  return all;
}

/** Delete-strings held before matching: far enough below the 2^24 limit that one more whole category still fits. */
const INDEX_MAX = 6_000_000;

async function generate(only: readonly string[]): Promise<Record<string, string[]>> {
  const ids = BANK_QUESTIONS.map((q) => q.id).filter((id) => only.length === 0 || only.includes(id));
  for (const id of only) if (!ids.includes(id)) throw new Error(`NEAR_ONLY: ${id} is not an approved category`);
  const terms = await loadBankTerms(ids);
  // Without the current refusals, or the names they refuse would drop out of the new list.
  const qs = withBankStrip(BANK_QUESTIONS.filter((q) => ids.includes(q.id))).map((q) => ({ ...q, refuse: undefined }));
  const set = buildAnswerSet('bank', 'bank', terms, qs);
  const names = [...new Set([...bankNames(), ...wikiNames()])].filter((n) => n.length >= 4);
  const out: Record<string, string[]> = Object.fromEntries(ids.map((id) => [id, []]));
  // Delete index over the categories' correction keys: delete-string -> the categories whose keys reach it.
  // A category is its position in qs; a delete-string shared by several categories holds an array. One index over the
  // whole bank passed the engine's Map limit (2^24 entries, 2026-12-25), so it is matched and emptied every INDEX_MAX.
  const index = new Map<string, number | number[]>();
  const match = () => {
    for (const n of names) {
      const cats = new Set<number>();
      for (const w of deletes(n, typoBudget(n.length) >= 2 ? 2 : 1)) {
        const at = index.get(w);
        if (at === undefined) continue;
        if (typeof at === 'number') cats.add(at);
        else for (const c of at) cats.add(c);
      }
      for (const ci of cats) {
        const id = qs[ci]!.id;
        const r = set.check(id, n);
        if (r.kind === 'accepted' && r.corrected) out[id]!.push(n);
      }
    }
    index.clear();
  };
  qs.forEach((q, ci) => {
    const keys = new CategoryIndex(set.entries(q.id), q.prompt, q.strip).correctionKeys();
    for (const k of keys) {
      if (k.length < 3) continue;
      for (const w of deletes(k, k.length >= 7 ? 2 : 1)) {
        const at = index.get(w);
        if (at === undefined) index.set(w, ci);
        else if (typeof at === 'number') { if (at !== ci) index.set(w, [at, ci]); }
        else if (!at.includes(ci)) at.push(ci);
      }
    }
    if (index.size >= INDEX_MAX) match(); // between categories: a category is matched whole
  });
  match();
  for (const id of Object.keys(out)) out[id]!.sort();
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
}

describe('bank/near.json', () => {
  it.runIf(process.env.NEAR === '1')('regenerates (npm run bank:near)', async () => {
    // NEAR_ONLY=emoji,calculator: only the categories an edit touched, merged into the file (90 s of work, not many minutes; a
    // name that edit made known to the other categories waits for the next full run).
    const only = (process.env.NEAR_ONLY ?? '').split(',').filter(Boolean);
    const kept = only.length ? (JSON.parse(readFileSync(OUT, 'utf8')) as Record<string, string[]>) : {};
    const near = Object.fromEntries(Object.entries({ ...kept, ...(await generate(only)) }).sort(([a], [b]) => a.localeCompare(b)));
    writeFileSync(OUT, JSON.stringify(near, null, 0).replace(/\],"/g, '],\n"') + '\n');
  }, 3_600_000);

  it('lists only approved categories and normalized names', () => {
    const near = JSON.parse(readFileSync(OUT, 'utf8')) as Record<string, string[]>;
    const ids = new Set(BANK_QUESTIONS.map((q) => q.id));
    for (const [id, names] of Object.entries(near)) {
      expect(ids.has(id), `bank/near.json: ${id} is not an approved category (rerun npm run bank:near)`).toBe(true);
      for (const n of names) expect(normalize(n), `bank/near.json: ${id}: ${n} is not normalized`).toBe(n);
    }
  });

  // Approval is a hand edit of `status:`, so no pipeline step can run bank:near after it: this check is that step's
  // reminder (pin bank-free-queue item 7, GitHub #10). Every approved category gets a key, an empty list included.
  it('has an entry for every approved category', () => {
    const near = JSON.parse(readFileSync(OUT, 'utf8')) as Record<string, string[]>;
    const missing = BANK_QUESTIONS.map((q) => q.id).filter((id) => !(id in near));
    expect(missing, 'approved since the last bank:near, so no known-name refusals: run npm run bank:near').toEqual([]);
  });
});
