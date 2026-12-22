import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { applyEdit, parsePicks, parseSheet, SheetError, setOwner, setTicked } from './sheet';

const SHEET = `# New categories, round 9

**How to hand back:** tick, then tell Claude.

## A. Recommended (ticked)

- [x] **1. Name an internet meme** · \`internet-meme\` · everyday-computing · entry 1
  - head: Rickroll, Doge
  - Bit Flip: Dancing Baby (why: a 1996 sample file) · Works on my machine: none
  - risks: scope fuzz
    wrapped onto a second line
- [ ] **4. Name a file extension** · \`file-extension\`
  - vet: 6 sensible guesses turned away. Reword: "Name a program file extension"
  - held (2026-12-05): unticked until you decide
- [ ] **7. Name a microprocessor** · \`microprocessor\` · risk 36
  - **recommended fix: reword**: name the scope's kind
    - prompt → "Name a CPU chip"
    - scope In: core designs

## E. Rejected before

- \`foo\`: not computing
  enough
`;

describe('parseSheet', () => {
  const s = parseSheet(SHEET);

  it('reads the title, intro, sections and items', () => {
    expect(s.title).toBe('New categories, round 9');
    expect(s.intro.join('\n')).toContain('How to hand back');
    expect(s.sections.map((x) => x.title)).toEqual(['A. Recommended (ticked)', 'E. Rejected before']);
    expect(s.items.map((i) => [i.n, i.title, i.ticked])).toEqual([
      [1, 'Name an internet meme', true],
      [4, 'Name a file extension', false],
      [7, 'Name a microprocessor', false],
    ]);
    expect(s.items[0]!.meta).toEqual(['`internet-meme`', 'everyday-computing', 'entry 1']);
  });

  it('reads fields, wrapped lines and nested lines', () => {
    const [meme, ext, cpu] = s.items;
    expect(meme!.fields.find((f) => f.key === 'risks')!.text).toBe('scope fuzz wrapped onto a second line');
    expect(ext!.fields.map((f) => f.key)).toEqual(['vet', 'held (2026-12-05)']);
    const fix = cpu!.fields[0]!;
    expect(fix.key).toBe('recommended fix: reword');
    expect(fix.children).toEqual(['prompt → "Name a CPU chip"', 'scope In: core designs']);
  });

  it('splits by reason: held, vet or a recommended fix need the owner; the rest are Claude\'s call', () => {
    expect(s.items.map((i) => i.reason)).toEqual([null, 'held', 'recommended fix']);
  });

  it('keeps a non-item list as section prose', () => {
    expect(s.sections[1]!.items).toEqual([]);
    expect(s.sections[1]!.prose.join('\n')).toContain('not computing');
  });

  it('throws on a checkbox line that is not an item', () => {
    expect(() => parseSheet('# t\n\n## A\n\n- [x] Name a thing\n')).toThrow(SheetError);
  });

  it('throws on an item listed twice', () => {
    expect(() => parseSheet('# t\n## A\n- [x] **1. Name a thing**\n- [ ] **1. Name a thing**\n')).toThrow(/twice/);
  });

  it('reads the owner line, with or without a verdict', () => {
    const t = SHEET.replace('  - head: Rickroll', '  - owner: object: too broad\n  - head: Rickroll');
    expect(parseSheet(t).items[0]!.owner).toEqual({ verdict: 'object', note: 'too broad' });
    const u = SHEET.replace('  - vet:', '  - owner: reword ok\n  - vet:');
    expect(parseSheet(u).items[1]!.owner).toEqual({ verdict: null, note: 'reword ok' });
  });
});

describe('edits', () => {
  const key = { n: 4, title: 'Name a file extension' };

  it('ticks and unticks one item line and nothing else', () => {
    const t = setTicked(SHEET, key, true);
    expect(t).toContain('- [x] **4. Name a file extension**');
    expect(setTicked(t, key, false)).toBe(SHEET);
  });

  it('writes the owner line right under the item, replaces it, and removes it when empty', () => {
    const a = setOwner(SHEET, key, { verdict: null, note: 'reword ok,\nuse the vet\'s prompt' });
    expect(a).toContain('- [ ] **4. Name a file extension** · `file-extension`\n  - owner: reword ok, use the vet\'s prompt\n  - vet:');
    const b = setOwner(a, key, { verdict: 'hold', note: 'ask again next round' });
    expect(b).toContain('  - owner: hold: ask again next round\n');
    expect(b.match(/owner:/g)).toHaveLength(1);
    expect(parseSheet(b).items[1]!.owner).toEqual({ verdict: 'hold', note: 'ask again next round' });
    expect(setOwner(b, key, { verdict: null, note: '' })).toBe(SHEET);
  });

  it('refuses an item the sheet no longer has (it changed under the page)', () => {
    expect(() => applyEdit(SHEET, { op: 'tick', key: { n: 4, title: 'Name a file type' }, ticked: true })).toThrow(/reload/);
  });
});

describe('parsePicks', () => {
  it('splits the Bit Flip line into its two picks', () => {
    expect(parsePicks('Dancing Baby (why: a sample file) · Works on my machine: Loss (why: the comic)')).toEqual({
      bitflip: ['Dancing Baby', 'a sample file'],
      womm: [['Loss', 'the comic']],
    });
    expect(parsePicks('.scr (why: x) · Works on my machine: none').womm).toEqual([]);
  });
  it('takes several Works on my machine picks, each after its own label', () => {
    expect(
      parsePicks('none · Works on my machine: bogosort (why: “O(n!)”) · Works on my machine: sleep sort (why: “zzz”)'),
    ).toEqual({ bitflip: null, womm: [['bogosort', '“O(n!)”'], ['sleep sort', '“zzz”']] });
  });
});

describe('the live sheets', () => {
  // The sheets are tracked (docs/review-sheets.md) but come and go: this checks whichever exist in this checkout.
  const sheets = readdirSync('.').filter((f) => /^REVIEW-.+\.md$/.test(f));
  if (!sheets.length) it.skip('no REVIEW-*.md in this checkout', () => {});
  else it.each(sheets)('%s parses', (f) => {
    const s = parseSheet(readFileSync(f, 'utf8'));
    expect(s.items.length + s.sections.length).toBeGreaterThan(0);
  });
});
