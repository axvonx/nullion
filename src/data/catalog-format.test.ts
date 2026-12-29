import { describe, expect, it } from 'vitest';
import { CatalogFormatError, formatCatalogEntry, catalogPath, parseCatalogFile, type CatalogEntry } from './catalog-format';

const FULL: CatalogEntry = {
  id: 'lock-ness',
  name: 'Lock Ness',
  also: 'Old Padlock',
  term: 'mutual exclusion',
  manTag: 'LOCK-NESS(−2)',
  kind: 'prop',
  rarity: 'uncommon',
  status: 'approved',
  page: 3,
  blurb: 'Keeps resurfacing deeper and deeper in the machine.',
  note: 'From file locks to hardware-sealed SMRAM, computing is locks all the way down.',
  link: { label: 'Lock (computer science), Wikipedia', url: 'https://en.wikipedia.org/wiki/Lock_(computer_science)' },
  takes: { text: 'The Loch Ness Monster.', url: 'https://en.wikipedia.org/wiki/Loch_Ness_Monster' },
  sightings: [
    { layer: 'kernel', castKey: 'kr-mutex', detailNote: 'Iron mutex · guarding a shared structure.' },
    { layer: 'ring-3', castKey: 'r3-ringosc' },
  ],
  bugs: 'Opens for anyone who asks politely.',
  rumour: 'heard it lives below the kernel.',
  seeAlso: ['small-ben'],
};

const PATH = 'writing/catalog/kernel/lock-ness.md';
const TEXT = formatCatalogEntry(FULL);

function expectError(text: string, pattern: RegExp, path = PATH) {
  let err: unknown;
  try {
    parseCatalogFile(path, text);
  } catch (e) {
    err = e;
  }
  expect(err, `expected a parse error for:\n${text}`).toBeInstanceOf(CatalogFormatError);
  expect((err as Error).message).toMatch(pattern);
}

describe('parseCatalogFile', () => {
  it('round-trips a full entry through its file text', () => {
    expect(parseCatalogFile(PATH, TEXT)).toEqual(FULL);
  });

  it('reads optional detail notes and comment lines', () => {
    const e: CatalogEntry = {
      ...FULL,
      id: 'crit-x',
      kind: 'critter',
      page: undefined,
      sightings: [{ layer: 'application', castKey: 'crit-x', detailNote: 'Blue.' }, { layer: 'runtime', castKey: 'crit-x@runtime' }],
      bugs: undefined,
      rumour: undefined,
      seeAlso: undefined,
    };
    for (const k of ['also', 'term', 'link', 'takes'] as const) delete e[k]; // an entry without any of them
    delete e.page;
    delete e.bugs;
    delete e.rumour;
    delete e.seeAlso;
    const text = formatCatalogEntry(e, ['kept for the editor']);
    expect(text).toContain('<!-- kept for the editor -->');
    expect(parseCatalogFile('writing/catalog/application/crit-x.md', text)).toEqual(e);
  });

  it('reads the 3D rooms\' cast, the preliminary status and the later rarities', () => {
    const e: CatalogEntry = { ...FULL, id: 'crab', kind: 'critter', rarity: 'error', status: 'preliminary', sightings: [{ layer: 'application', castKey: 'hermit-window' }, { layer: 'runtime', castKey: 'hermit-window', detailNote: 'Green.' }] };
    const text = formatCatalogEntry(e);
    expect(text).toContain('- application · cast:hermit-window\n');
    expect(parseCatalogFile('writing/catalog/application/crab.md', text)).toEqual(e);
    expectError(text.replace('cast:hermit-window', 'cast:Hermit'), /cast key "Hermit"/, 'writing/catalog/application/crab.md');
    for (const old of ['critter', 'topic:tp-sort-bars', 'app-clock']) expectError(text.replace('cast:hermit-window', old), /is not "cast:<key>"/, 'writing/catalog/application/crab.md');
  });

  it('names the file and the line of each kind of mistake', () => {
    expectError(TEXT.replace('# Lock Ness', 'Lock Ness'), /^writing\/catalog\/kernel\/lock-ness\.md:1: expected "# <name>"/);
    expectError(TEXT.replace(' · tag: ', ' · label: '), /:3: header field 2 must be "tag: <value>"/);
    expectError(TEXT.replace('kind: prop', 'kind: thing'), /:3: kind "thing"/);
    expectError(TEXT.replace('rarity: uncommon', 'rarity: shiny'), /:3: rarity "shiny"/);
    expectError(TEXT.replace('status: approved', 'status: maybe'), /:3: status "maybe"/);
    expectError(TEXT.replace('page: 3', 'page: 0'), /:3: page "0"/);
    expectError(TEXT.replace('- kernel · cast:kr-mutex', '- basement · cast:kr-mutex'), /unknown layer "basement"/);
    expectError(TEXT.replace('- ring-3 · cast:r3-ringosc', '- ring-3 · r3-ringosc'), /"r3-ringosc" is not "cast:<key>"/);
    expectError(TEXT.replace('## Sightings\n- kernel · cast:kr-mutex · Iron mutex · guarding a shared structure.\n- ring-3 · cast:r3-ringosc\n', '## Sightings\n'), /needs at least one/);
    expectError(TEXT.replace('## Bugs', '## Rumour'), /out of order|repeated/);
    expectError(TEXT.replace('## See also\n- small-ben', '## See also'), /needs at least one/);
    expectError(TEXT + '\n## Extras\nx\n', /expected one of ## Takes after, ## Bugs/);
    expectError(TEXT.replace('in the machine.', 'in the machine. '), /trailing spaces/);
    expectError(TEXT.replace('> From file', 'From file'), /expected the note/);
    expectError(TEXT.replace('\n\n> From', '\n> From'), /expected a blank line/);
  });

  it('reads each of the names, the link and Takes after on its own, and refuses a wrong one with its line', () => {
    const { also: _a, link: _l, ...some } = FULL, bare: CatalogEntry = { ...some, takes: { text: 'A lake.' } };
    expect(parseCatalogFile(PATH, formatCatalogEntry(bare))).toEqual(bare);
    expectError(TEXT.replace('also: Old Padlock · term: mutual exclusion', 'term: mutual exclusion · also: Old Padlock'), /:5: .*in that order/);
    expectError(TEXT.replace('term: mutual', 'word: mutual'), /:5: "word: mutual exclusion" must be/);
    expectError(TEXT.replace('(https://en.wikipedia.org/wiki/Lock_', '(http://en.wikipedia.org/wiki/Lock_'), /:10: "http:.*must be an https/);
    expectError(TEXT.replace('[Lock (computer science), Wikipedia]', 'Lock '), /:10: under the note goes a link/);
    expectError(TEXT.replace('<https://en.wikipedia.org/wiki/Loch_Ness_Monster>', 'https://en.wikipedia.org/wiki/Loch_Ness_Monster'), /:18: under the text of ## Takes after/);
    expectError(TEXT.replace('<https://en.wikipedia.org/wiki/Loch_Ness_Monster>', '<loch>'), /:18: "loch" is not an address/);
  });

  it('checks the path against the content', () => {
    expectError(TEXT, /file is in writing\/catalog\/application\//, 'writing/catalog/application/lock-ness.md');
    expectError(TEXT, /named other\.md but its id is lock-ness/, 'writing/catalog/kernel/other.md');
  });

  it('puts an entry at writing/catalog/<layer of its first sighting>/<id>.md', () => {
    expect(catalogPath(FULL)).toBe(PATH);
  });
});
