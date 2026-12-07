import { describe, expect, it } from 'vitest';
import { buildAnswerSet, type AnswerSetSource } from '../core/answers';
import { BANK_QUESTIONS, loadBankTerms, withBankStrip } from '../data/bank';
import { Desk } from './desk-core';

/** The game's own bank source, as main.ts builds it. */
const source: AnswerSetSource = {
  id: 'bank',
  label: 'Answer bank',
  pool: BANK_QUESTIONS,
  daily: () => [],
  load: async (qs) => buildAnswerSet('bank', 'Answer bank', await loadBankTerms(qs.map((q) => q.id)), withBankStrip(qs)),
};

const q = (id: string) => {
  const found = BANK_QUESTIONS.find((x) => x.id === id);
  if (!found) throw new Error(`test: ${id} is not an approved category`);
  return found;
};

describe('prompt desk', () => {
  const desk = new Desk(source);

  it('scores an accepted guess as play does: tier, frames, and whether play asks to confirm', async () => {
    const v = await desk.judge(q('join-algorithm'), 'hash join');
    expect(v).toMatchObject({ kind: 'accepted', name: 'hash join', corrected: false, confirm: false });
    const alias = await desk.judge(q('join-algorithm'), 'merge join');
    expect(alias).toMatchObject({ kind: 'accepted', name: 'sort-merge join', confirm: true });
  });

  it('a rejected guess sitting in this prompt’s Inbox says so, with its suggested tier', async () => {
    const v = await desk.judge(q('web-attack'), 'Denial of Service');
    expect(v.kind).toBe('rejected');
    if (v.kind === 'rejected') expect(v.inbox).toEqual([{ name: 'Denial of Service', suggested: 'off-by-one' }]);
  });

  it('a rejected guess that is another category’s answer names that category, drafts included', async () => {
    const v = await desk.judge(q('malware-family'), 'ransomware');
    expect(v.kind).toBe('rejected');
    if (v.kind === 'rejected') expect(v.elsewhere.map((e) => e.id)).toContain('malware-type');
  });

  it('a different model is rejected, not scored as its neighbour (GitHub #7)', async () => {
    expect((await desk.judge(q('home-computer-1980s'), 'Macintosh SE')).kind).toBe('rejected');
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
