import { describe, expect, it } from 'vitest';
import { BANK, BANK_LABEL, VERSION } from '#src/version';
import { missedAnswerUrl } from './issues';

describe('missed-answer report', () => {
  it('names the game version and the exact bank it was played against', () => {
    const body = new URL(missedAnswerUrl({ prompt: 'Name a lock', guesses: ['map'], puzzle: 3 })).searchParams.get('body');
    expect(body).toContain(`v${VERSION} · ${BANK_LABEL} (${BANK.sha.slice(0, 7)})`);
  });
});

describe('bank version', () => {
  it('is the date and hash of the last commit touching bank/', () => {
    expect(BANK.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(BANK.sha).toMatch(/^[0-9a-f]{40}$/);
    expect(BANK_LABEL).toBe(`bank ${BANK.date}${BANK.dirty ? '+dirty' : ''}`);
  });
});
