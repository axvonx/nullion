import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildAnswerSet, growingAnswerSet, type AnswerSetSource } from '#src/core/answers';
import { BANK_QUESTIONS, fetchQuestion, loadBankTerms, withBankStrip } from '#src/data/bank';
import { Desk } from './desk-core';

/** The game's own bank source, as main.ts builds it. */
const source: AnswerSetSource = {
  id: 'bank',
  label: 'Answer bank',
  pool: BANK_QUESTIONS,
  daily: () => [],
  load: async (qs) => buildAnswerSet('bank', 'Answer bank', await loadBankTerms(qs.map((q) => q.id)), withBankStrip(qs)),
  open: () => growingAnswerSet('bank', 'Answer bank', BANK_QUESTIONS, fetchQuestion),
};

const q = (id: string) => {
  const found = BANK_QUESTIONS.find((x) => x.id === id);
  if (!found) throw new Error(`test: ${id} is not an approved category`);
  return found;
};

/** The first Inbox line, in any approved category, whose name no tier line shares: one the desk must report. */
function liveInboxLine(): { id: string; name: string; suggested: string } {
  const ids = new Set(BANK_QUESTIONS.map((x) => x.id));
  for (const domain of readdirSync('bank', { withFileTypes: true })) {
    if (!domain.isDirectory() || ['reports', 'drafts', 'links', 'search', 'sources'].includes(domain.name)) continue;
    for (const f of readdirSync(join('bank', domain.name)).sort()) {
      const id = f.replace(/\.md$/, '');
      if (!ids.has(id)) continue;
      const text = readFileSync(join('bank', domain.name, f), 'utf8');
      const inbox = text.split('\n## Inbox\n')[1];
      const m = inbox?.match(/^- (.+?) \(suggested: ([\w-]+)\)$/m);
      if (m && !m[1]!.includes(' | ')) return { id, name: m[1]!, suggested: m[2]! };
    }
  }
  throw new Error('test: no approved category has an Inbox line');
}

describe('prompt desk', () => {
  const desk = new Desk(source);

  it('scores an accepted guess as play does: tier, frames, and whether play asks to confirm', async () => {
    const v = await desk.judge(q('join-algorithm'), 'hash join');
    expect(v).toMatchObject({ kind: 'accepted', name: 'hash join', corrected: false, confirm: false });
    const alias = await desk.judge(q('join-algorithm'), 'merge join');
    expect(alias).toMatchObject({ kind: 'accepted', name: 'sort-merge join', confirm: true });
  });

  it('a rejected guess sitting in this prompt’s Inbox says so, with its suggested tier', async () => {
    // Inbox lines move as triage runs (Denial of Service, the first example, was triaged out on 2026-12-07), so the
    // test takes a live one: the first Inbox line of any approved category.
    const ib = liveInboxLine();
    const v = await desk.judge(q(ib.id), ib.name);
    expect(v.kind).toBe('rejected');
    if (v.kind === 'rejected') expect(v.inbox).toContainEqual({ name: ib.name, suggested: ib.suggested });
  }, 120_000); // loads the whole bank: ~2 s alone, far longer under the full suite on a busy machine (2026-12-24)

  it('a rejected guess that is another category’s answer names that category, drafts included', async () => {
    const v = await desk.judge(q('malware-family'), 'ransomware');
    expect(v.kind).toBe('rejected');
    if (v.kind === 'rejected') expect(v.elsewhere.map((e) => e.id)).toContain('malware-type');
  }, 120_000); // reads every other category too

  it('a different model is rejected, not scored as its neighbour (GitHub #7)', async () => {
    // Apple never made a Macintosh 256K; its neighbour Macintosh 128K is an answer. (Real models broke this test twice
    // by becoming answers: the SE, then the 512K.)
    expect((await desk.judge(q('home-computer-1980s'), 'Macintosh 256K')).kind).toBe('rejected');
  });

  it('search matches every word of the query; random draws from the whole pool', () => {
    expect(desk.search('risc extension').map((x) => x.id)).toContain('riscv-extension');
    expect(desk.search('')).toEqual([]);
    expect(desk.random(() => 0)).toBe(BANK_QUESTIONS[0]);
    expect(desk.random(() => 0.999999)).toBe(BANK_QUESTIONS[BANK_QUESTIONS.length - 1]);
  });

  it('shows the scope line once the prompt is loaded', async () => {
    expect(await desk.scope(q('malware-family'))).toMatch(/named malware family/);
  });
});
