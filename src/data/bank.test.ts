import { describe, expect, it } from 'vitest';
import { buildAnswerSet } from '#src/core/answers';
import { TIERS } from '#src/core/tiers';
import { HINT_TIERS, deepAnswersNamed, safeHint } from './hint';
import { normalize } from '#src/core/match';
import HINTS_JSON_RAW from '#bank/hints.json';
import { BANK_INDEX, BANK_QUESTIONS, bankChipsFor, bankHintFor, bankSubtitleFor, chipIds, hintIds, subtitleIds, loadBankCategory, loadBankTerms, loadSources, parseSources } from './bank';
import { formatBankFile, parseBankFile, type BankCategory } from './bank-format';

const HINTS_JSON = HINTS_JSON_RAW as Record<string, string | null>;

// Every category file, read eagerly so the whole bank is validated on every test run.
const RAW = import.meta.glob(['../../bank/*/*.md', '!../../bank/reports/*.md'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const ALL: BankCategory[] = Object.entries(RAW).map(([p, text]) => parseBankFile(p.replace(/^.*?bank\//, 'bank/'), text));

describe('answer bank files', () => {
  it('every category file parses under the strict grammar', () => {
    expect(ALL.length).toBeGreaterThan(0);
  });

  it('every approved category builds an answer set (one Bit Flip, no ambiguous keys)', async () => {
    const terms = await loadBankTerms(BANK_QUESTIONS.map((q) => q.id));
    expect(() => buildAnswerSet('bank', 'Bank', terms, BANK_QUESTIONS)).not.toThrow();
  }, 120_000); // loads the whole bank: ~2 s alone, but it passed 30 s under the full suite on a busy machine (2026-12-24)

  it('every pick of an approved category has its quip (owner, 2026-12-14: "they should all have quips")', () => {
    // A pick without a note reveals with a generic tier line. Draft the missing ones with
    // `python3 -I scripts/bank/fill-quips.py draft <id>`, then `apply`.
    const bare = ALL.filter((c) => c.status === 'approved').flatMap((c) =>
      c.entries.filter((e) => TIERS[e.tier].pick && !e.note).map((e) => `${c.id}: ${e.name} (${TIERS[e.tier].name})`),
    );
    expect(bare).toEqual([]);
  });

  it('keeps the deep answers the user named', async () => {
    const qs = BANK_QUESTIONS.filter((q) => q.id === 'lock' || q.id === 'data-structure');
    const set = buildAnswerSet('bank', 'Bank', await loadBankTerms(qs.map((q) => q.id)), qs);
    for (const [q, g] of [['data-structure', 'maple tree'], ['data-structure', 'xarray'], ['lock', 'fissile lock'], ['lock', 'cna lock'],
      ['lock', 'ERESOURCE'], ['lock', 'push lock'], ['lock', 'rmlock'], ['lock', 'SIX lock'], ['lock', 'slim reader/writer lock'], ['lock', 'std::mutex']] as const) {
      expect(set.check(q, g).kind, g).toBe('accepted');
    }
    expect(set.check('lock', 'spinlock')).toMatchObject({ kind: 'accepted', entry: { tier: 'off-by-one' } });
  });

  it('accepts the deep programming languages the owner caught missing on day one', async () => {
    const qs = BANK_QUESTIONS.filter((q) => q.id === 'programming-language');
    const set = buildAnswerSet('bank', 'Bank', await loadBankTerms(qs.map((q) => q.id)), qs);
    for (const g of ['BLISS', 'PL/1', 'PL/I', 'INTERCAL', 'MACRO-11', 'PlusCal', 'PILLAR']) {
      expect(set.check('programming-language', g).kind, g).toBe('accepted');
    }
  });

  it('accepts the deep operating systems the owner caught missing (not in Wikidata at all)', async () => {
    const qs = BANK_QUESTIONS.filter((q) => q.id === 'operating-system');
    const set = buildAnswerSet('bank', 'Bank', await loadBankTerms(qs.map((q) => q.id)), qs);
    for (const g of ['DEC MICA', 'MICA', 'Topaz', 'DEC Topaz']) expect(set.check('operating-system', g).kind, g).toBe('accepted');
  });

  it('header id and domain match the file path', async () => {
    for (const r of BANK_INDEX) await expect(loadBankCategory(r.id)).resolves.toMatchObject({ id: r.id, domain: r.domain });
  });

  it('formatting is a fixed point: parse → format → parse gives the same category', () => {
    for (const c of ALL) expect(parseBankFile(c.id, formatBankFile(c))).toEqual(c);
  });
});

describe('reference links (bank/links, the pipeline\'s links stage)', () => {
  const files = import.meta.glob('../../bank/links/*.json', { eager: true, import: 'default' }) as Record<string, { prompt: string | null; answers: Record<string, string> }>;
  it('every approved category has a checked links file whose keys are its answers and whose links are articles or docs, never searches', async () => {
    for (const q of BANK_QUESTIONS) {
      const f = files[`../../bank/links/${q.id}.json`];
      expect(f, `bank/links/${q.id}.json missing: run python3 -I scripts/bank/pipeline.py ${q.id} --from links`).toBeDefined();
      const names = new Set((await loadBankCategory(q.id)).entries.map((e) => e.name));
      for (const [name, url] of Object.entries(f!.answers)) {
        expect(names.has(name), `bank/links/${q.id}.json: '${name}' is not an answer`).toBe(true);
        const u = new URL(url);
        expect(u.protocol).toBe('https:');
        expect(u.pathname.includes('Special:') || u.searchParams.has('search'), `${q.id}: ${url} is a search`).toBe(false);
      }
    }
  });
});

describe('answer phrasings never land on the wrong answer (src/core/match.ts)', () => {
  it('a plural, "the X" or "X <prompt noun>" of an approved answer is that answer, or rejected, unless it is another answer\'s own name', async () => {
    const { promptSubject, normalize, phrasings } = await import('#src/core/match');
    const { categoryTerms } = await import('./bank');
    const { buildAnswerSet } = await import('#src/core/answers');
    const wrong: string[] = [];
    let tried = 0;
    let landed = 0;
    for (const q of BANK_QUESTIONS) {
      const c = await loadBankCategory(q.id);
      const set = buildAnswerSet('t', 't', categoryTerms(c), [q]);
      const keys = new Set(set.entries(q.id).flatMap((e) => e.keys));
      const head = promptSubject(q.prompt).toLowerCase().split(/\s+/).at(-1)!;
      for (const e of set.entries(q.id)) {
        for (const g of [`${e.name}s`, `the ${e.name}`, `a ${e.name}`, `${e.name} ${head}`, `${e.name} ${head}s`]) {
          // Literally another answer's name, or its plural: an exact match, rightly (and a duplicate the content
          // pass should merge, e.g. "Sinusoidal" vs "Sinusoidal projection": listed by scripts/bank-dupes.py).
          if (keys.has(normalize(g)) || phrasings(g, [])[0].some((f) => keys.has(f) && !e.keys.includes(f))) continue;
          tried++;
          const r = set.check(q.id, g);
          if (r.kind !== 'accepted') continue;
          if (r.entry === e) landed++;
          else wrong.push(`${q.id}: "${g}" → ${r.entry.name} (meant ${e.name})`);
        }
      }
    }
    expect(wrong.slice(0, 20), `${wrong.length} phrasings land on another answer`).toEqual([]);
    // And the point of it: almost all of them land.
    expect(landed / tried).toBeGreaterThan(0.95);
    // Every approved answer, matched once per phrasing: ~1.4s locally, 4-9s on a GitHub runner (it timed out at the
    // 5s default on a slow runner, 2026-12-02). The budget grows with the bank; the checks above stay exact.
    // 2026-12-24: ~10 s alone after the sweep, and several times that beside other suites.
  }, 120_000);

  it('a Windows version answers without "Windows" (lead: line; owner playtest 2026-12-21, "3.5" was rejected)', async () => {
    const { withBankStrip } = await import('./bank');
    const q = BANK_QUESTIONS.find((x) => x.id === 'windows-version')!;
    const set = buildAnswerSet('t', 't', await loadBankTerms([q.id]), withBankStrip([q]));
    const name = (g: string) => {
      const r = set.check(q.id, g);
      return r.kind === 'accepted' ? r.entry.name : r.kind;
    };
    expect(name('3.5')).toBe('Windows NT 3.5');
    expect(name('NT 3.5')).toBe('Windows NT 3.5');
    expect(name('3.51')).toBe('Windows NT 3.51');
    expect(name('3.1')).toBe('Windows 3.1');
    expect(name('95')).toBe('Windows 95');
    expect(name('2000')).toBe('Windows 2000');
    expect(name('Vista')).toBe('Windows Vista');
    expect(name('ME')).toBe('Windows Me');
    expect(name('4.0')).toBe('Windows NT 4.0');
  });
});

describe('bank file grammar', () => {
  const head = '# Name a type of lock\nid: lock · domain: os-systems · status: draft\n';
  const parse = (body: string, status = 'draft') => parseBankFile('t.md', head.replace('draft', status) + body);

  it('reads tiers, aliases, notes and the inbox', () => {
    const c = parse('> Any lock.\n\n## Bit Flip\n- spinlock | spin lock\n  note: hi\n\n## Inbox\n- hemlock (suggested: heisenbug)\n- qspinlock\n');
    expect(c.accepts).toBe('Any lock.');
    expect(c.entries).toEqual([{ name: 'spinlock', aliases: ['spin lock'], tier: 'bitflip', note: 'hi' }]);
    expect(c.inbox).toEqual([{ name: 'hemlock', aliases: [], suggested: 'heisenbug' }, { name: 'qspinlock', aliases: [] }]);
  });

  it("reads a category's strip: line, refuses a malformed one, and writes it back", () => {
    const c = parse('> Any lock.\nstrip: method, lock family\n\n## Off-by-one\n- spinlock\n');
    expect(c.strip).toEqual(['method', 'lock family']);
    expect(parse('## Off-by-one\n- spinlock\n').strip).toEqual([]);
    expect(() => parse('strip: Method\n## Off-by-one\n- x\n')).toThrow(/lowercase words/);
    expect(() => parse('strip: method, method\n## Off-by-one\n- x\n')).toThrow(/listed twice/);
    expect(parseBankFile('t.md', formatBankFile(c)).strip).toEqual(['method', 'lock family']);
  });

  it("reads a category's lead: line after strip:, refuses a malformed one, and writes it back", () => {
    const c = parse('> Any lock.\nstrip: method\nlead: windows nt, windows\n\n## Off-by-one\n- spinlock\n');
    expect(c.lead).toEqual(['windows nt', 'windows']);
    expect(parse('lead: windows\n## Off-by-one\n- x\n').lead).toEqual(['windows']);
    expect(parse('## Off-by-one\n- spinlock\n').lead).toEqual([]);
    expect(() => parse('lead: Windows\n## Off-by-one\n- x\n')).toThrow(/lowercase words/);
    expect(() => parse('lead: windows, windows\n## Off-by-one\n- x\n')).toThrow(/listed twice/);
    expect(parseBankFile('t.md', formatBankFile(c)).lead).toEqual(['windows nt', 'windows']);
  });

  it('reads a names: people line, refuses any other, and writes it back', () => {
    const text = '# Name an x\nid: x · domain: os-systems · status: draft\n> An x.\nnames: people\n\n## Off-by-one\n- Ann Example\n';
    const c = parseBankFile('x.md', text);
    expect(c.people).toBe(true);
    expect(formatBankFile(c)).toContain('\nnames: people\n');
    expect(() => parseBankFile('x.md', text.replace('names: people', 'names: places'))).toThrow(/names: people/);
  });

  it('ignores comments and blank lines; keeps names that contain # or parentheses', () => {
    const c = parse('<!-- hi -->\n\n## Off-by-one\n\n- C# lock (old)\n');
    expect(c.entries[0]!.name).toBe('C# lock (old)');
  });

  it('rejects off-grammar files with file:line', () => {
    expect(() => parseBankFile('t.md', 'Name a lock\n')).toThrow(/t\.md:1/);
    expect(() => parse('## Off by one\n- x\n')).toThrow(/unknown section "Off by one"/);
    expect(() => parse('## Heisenbug\n- x\n## Off-by-one\n- y\n')).toThrow(/out of order/);
    expect(() => parse('## Off-by-one\n- x\n## Off-by-one\n- y\n')).toThrow(/appears twice/);
    expect(() => parse('- x\n')).toThrow(/before any section/);
    expect(() => parse('## Off-by-one\n- x\n## Inbox\n- X\n')).toThrow(/already appears at t\.md:4/);
    expect(() => parse('## Off-by-one\n- a|b\n')).toThrow(/" \| "/);
    expect(() => parse('## Off-by-one\n- a\nstray text\n')).toThrow(/t\.md:5: unexpected line/);
    expect(() => parse('## Inbox\n- a (suggested: common)\n')).toThrow(/unknown suggested tier/);
    expect(() => parse('## Off-by-one\n- a\n\n  note: x\n')).toThrow(/directly under/);
    expect(() => parse('## Off-by-one\n- a\n  note: x\n')).toThrow(/only a Bit Flip or Works on my machine/);
    expect(() => parseBankFile('t.md', head.replace('os-systems', 'misc'))).toThrow(/unknown domain/);
  });

  it('(auto) marks an unconfirmed answer for review; it still plays its full tier', () => {
    const c = parse('## Off-by-one\n- mutex (auto)\n## Heisenbug\n- ERESOURCE | executive resource (auto)\n- fissile lock\n');
    expect(c.entries.map((e) => [e.name, e.aliases, e.tier, e.auto])).toEqual([
      ['mutex', [], 'off-by-one', true],
      ['ERESOURCE', ['executive resource'], 'heisenbug', true],
      ['fissile lock', [], 'heisenbug', undefined],
    ]);
    expect(() => parse('## Bit Flip\n- b (auto)\n')).toThrow(/picked by a person/);
    expect(() => parse('## Inbox\n- b (auto)\n')).not.toThrow(); // inbox lines take names literally
  });

  it('an approved category needs exactly one Bit Flip; Works on my machine is optional', () => {
    expect(() => parse('## Off-by-one\n- a\n', 'approved')).toThrow(/Bit Flip/);
    expect(() => parse('## Off-by-one\n- a\n## Bit Flip\n- b\n', 'approved')).not.toThrow();
    expect(() => parse('## Works on my machine\n- w\n- v\n## Bit Flip\n- b\n', 'approved')).not.toThrow();
    expect(() => parse('## Works on my machine\n- w\n## Bit Flip\n- b\n- c\n', 'approved')).toThrow(/exactly one Bit Flip/);
  });
});

describe('answer sources (bank/sources, scripts/bank/source-names.py) and hint overrides (bank/hints.json)', () => {
  it('every approved category has a sources file: 1 to 3 named sources with https urls, no repeats', async () => {
    for (const q of BANK_QUESTIONS) {
      const s = await loadSources(q.id);
      expect(new Set(s.map((x) => x.name)).size, `bank/sources/${q.id}.json repeats a source`).toBe(s.length);
    }
  });
  it('a malformed sources file fails loudly', () => {
    expect(() => parseSources('x', { sources: [] })).toThrow(/1 to 3/);
    expect(() => parseSources('x', { sources: [{ name: 'A', url: 'http://a' }] })).toThrow(/https/);
    expect(() => parseSources('x', { sources: [{ name: '', url: 'https://a' }] })).toThrow(/no name/);
  });
  it('bank/hints.json names real categories; null hides the hint, otherwise the Accepts line is the hint', async () => {
    const ids = new Set(BANK_INDEX.map((r) => r.id));
    for (const id of hintIds()) expect(ids.has(id), `bank/hints.json: ${id} is not a category`).toBe(true);
    expect(bankHintFor('map-projection', 'Any named method')).toBeNull();
    const lock = await loadBankCategory('lock');
    await loadBankTerms(['lock']);
    expect(bankHintFor('lock', 'unused')).toBe(safeHint(lock.accepts, lock.entries));
    expect(bankHintFor('not-loaded-yet', 'Any locking primitive')).toBe('Any locking primitive');
  });
  it('bank/subtitles.json names only approved categories, and no subtitle names an answer deeper than Null pointer', async () => {
    const approved = new Set(BANK_QUESTIONS.map((q) => q.id));
    const leaks: string[] = [];
    for (const id of subtitleIds()) {
      expect(approved.has(id), `bank/subtitles.json: ${id} is not an approved category`).toBe(true);
      const c = await loadBankCategory(id);
      for (const e of deepAnswersNamed(bankSubtitleFor(id)!, c.entries)) leaks.push(`${id}: ${e.name} (${e.tier})`);
    }
    expect(leaks).toEqual([]);
    expect(bankSubtitleFor('no-such-category')).toBeUndefined();
  });
  // scripts/bank/chips.py holds the same rule (answer_errors): every 1-4 word phrase of a chip is looked up.
  it('bank/chips.json names only approved categories; no ✓ chip names a deep answer, no ✗ chip rules out an accepted one', async () => {
    const approved = new Set(BANK_QUESTIONS.map((q) => q.id));
    const bad: string[] = [];
    for (const id of chipIds()) {
      expect(approved.has(id), `bank/chips.json: ${id} is not an approved category`).toBe(true);
      const c = await loadBankCategory(id);
      const byKey = new Map<string, (typeof c.entries)[number]>();
      for (const e of c.entries) for (const n of [e.name, ...e.aliases]) if (!byKey.has(normalize(n))) byKey.set(normalize(n), e);
      const chips = bankChipsFor(id)!;
      for (const [side, list] of [['in', chips.in], ['out', chips.out]] as const) {
        for (const t of list) {
          const w = t.split(/\s+/);
          for (let i = 0; i < w.length; i++) {
            for (let j = i + 1; j <= Math.min(w.length, i + 4); j++) {
              const e = byKey.get(normalize(w.slice(i, j).join(' ')));
              if (!e) continue;
              if (side === 'out') bad.push(`${id}: ✗ ${t} rules out ${e.name} (${e.tier})`);
              else if (!HINT_TIERS.has(e.tier)) bad.push(`${id}: ✓ ${t} names ${e.name} (${e.tier})`);
            }
          }
        }
      }
    }
    expect(bad).toEqual([]);
    expect(bankChipsFor('no-such-category')).toBeUndefined();
  });
  // Owner, 2026-12-06: "Name an emulator" hinted UAE, a Heisenbug; 22 of 222 hints named a deeper answer.
  it('no hint gives away an answer deeper than Null pointer (Accepts examples or a hints.json override)', async () => {
    const leaks: string[] = [];
    for (const q of BANK_QUESTIONS) {
      const c = await loadBankCategory(q.id);
      const hint = Object.hasOwn(HINTS_JSON, q.id) ? HINTS_JSON[q.id] : safeHint(c.accepts, c.entries);
      if (hint) for (const e of deepAnswersNamed(hint, c.entries)) leaks.push(`${q.id}: ${e.name} (${e.tier})`);
    }
    expect(leaks).toEqual([]);
  });
  it('a deeper example is dropped, an emptied bracket goes with its space, prose brackets are left alone', async () => {
    const emu = await loadBankCategory('emulator');
    expect(emu.accepts).toContain('(MAME, Dolphin, bsnes, UAE, DOSBox)');
    expect(safeHint(emu.accepts, emu.entries)).toContain('Wikipedia article (MAME, Dolphin, DOSBox);');
    const win = await loadBankCategory('windows-version');
    expect(win.accepts).toContain('plus cancelled projects (Longhorn, Cairo);');
    expect(safeHint(win.accepts, win.entries)).toContain('plus cancelled projects;');
    expect(safeHint('Any lock (any era)', emu.entries)).toBe('Any lock (any era)');
  });
});

describe('links stay keyed to the tiers in every category (scripts/bank/bankedit.py prunes on each write)', () => {
  const files = import.meta.glob('../../bank/links/*.json', { eager: true, import: 'default' }) as Record<string, { answers: Record<string, string> }>;
  // Approval failed on Inbox lines left in drafts' links files (2026-11-30: matrix-factorization, design-pattern): the
  // check covered approved categories only, so leftovers from before bankedit went unseen until approval day.
  it('no category, draft or retired included, has a links key that is not one of its tiered answers', () => {
    const stale = ALL.flatMap((c) => {
      const f = files[`../../bank/links/${c.id}.json`];
      if (!f) return [];
      const names = new Set(c.entries.map((e) => e.name));
      return Object.keys(f.answers).filter((k) => !names.has(k)).map((k) => `${c.id}: ${k}`);
    });
    expect(stale, 'links keys that are not answers (drop them; bankedit.write keeps them in step from here)').toEqual([]);
  });
});

describe('search queries (bank/search, scripts/bank/search-names.py)', () => {
  const files = import.meta.glob('../../bank/search/*.json', { eager: true, import: 'default' }) as Record<string, Record<string, string>>;
  it('every approved category has a search file whose keys are exactly its answers and whose queries are plain, non-empty, never URLs', async () => {
    for (const q of BANK_QUESTIONS) {
      const f = files[`../../bank/search/${q.id}.json`];
      expect(f, `bank/search/${q.id}.json missing: run python3 -I scripts/bank/search-names.py ${q.id}`).toBeDefined();
      const names = (await loadBankCategory(q.id)).entries.map((e) => e.name);
      expect(Object.keys(f!).sort(), `bank/search/${q.id}.json keys differ from the answers: rerun scripts/bank/search-names.py ${q.id}`).toEqual([...names].sort());
      for (const [name, query] of Object.entries(f!)) {
        expect(query.trim().length, `${q.id}: '${name}' has an empty query`).toBeGreaterThan(0);
        expect(query, `${q.id}: '${name}' query is a URL`).not.toMatch(/https?:|www\.|:\/\//i);
        expect(query.includes('\n'), `${q.id}: '${name}' query spans lines`).toBe(false);
      }
    }
  });

  it('a draft category that has a search file keeps it in step with its answers too', async () => {
    for (const r of BANK_INDEX.filter((x) => x.status === 'draft')) {
      const f = files[`../../bank/search/${r.id}.json`];
      if (!f) continue; // expected: a draft is only searched once it has answers and a generator run
      const names = new Set((await loadBankCategory(r.id)).entries.map((e) => e.name));
      for (const name of Object.keys(f)) expect(names.has(name), `bank/search/${r.id}.json: '${name}' is not an answer`).toBe(true);
    }
  });
});
