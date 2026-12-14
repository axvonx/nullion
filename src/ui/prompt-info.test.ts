// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { PromptInfo } from './prompt-info';

/** The scope row's choice between chips and subtitle (no category ships chips until the owner ticks REVIEW-chips.md). */
function make() {
  const el = <K extends keyof HTMLElementTagNameMap>(t: K) => document.createElement(t);
  const els = { book: el('button'), area: el('div'), scope: el('p'), row: el('div'), chips: el('span'), sub: el('p'), badge: el('span') };
  return { els, info: new PromptInfo(els) };
}
const SOURCES = [{ name: 'Wikipedia', url: 'https://en.wikipedia.org/' }, { name: 'Repology', url: 'https://repology.org/' }];

describe('PromptInfo', () => {
  it('chips replace the subtitle: ✓ then ✗, each with its icon and a spoken label', () => {
    const { els, info } = make();
    info.sync({ qid: 'a', scope: 'Any social network', chips: { in: ['dead ones count'], out: ['messaging apps', 'forums'] }, subtitle: 'Profiles, not chat', sources: SOURCES });
    const chips = [...els.chips.querySelectorAll('.scope-chip')];
    expect(chips.map((c) => c.textContent)).toEqual(['dead ones count', 'messaging apps', 'forums']);
    expect(chips.map((c) => c.classList.contains('scope-chip-in'))).toEqual([true, false, false]);
    expect(chips[0]!.querySelector('.px-check')).not.toBeNull();
    expect(chips[1]!.querySelector('.px-cross')).not.toBeNull();
    expect(chips[1]!.getAttribute('aria-label')).toBe("Doesn't count: messaging apps");
    expect(els.sub.hidden).toBe(true);
    expect(els.row.hidden).toBe(false);
    expect(els.badge.textContent).toBe('Wikipedia+1');
  });

  it('without chips the subtitle shows; with neither and no sources the row hides', () => {
    const { els, info } = make();
    info.sync({ qid: 'a', scope: 'x', chips: undefined, subtitle: 'Profiles, not chat', sources: SOURCES });
    expect(els.chips.hidden).toBe(true);
    expect([els.sub.hidden, els.sub.textContent]).toEqual([false, 'Profiles, not chat']);
    info.sync({ qid: 'b', scope: undefined, chips: undefined, subtitle: undefined, sources: undefined });
    expect(els.row.hidden).toBe(true);
    expect(els.book.hidden).toBe(true);
  });
});
