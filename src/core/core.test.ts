import { describe, expect, it } from 'vitest';
import { STACK_ORDER, ENDLESS_LAYERS, ENDLESS_MAX_DEPTH, LAYERS, MAX_DEPTH, type LayerId } from './layers';
import { layerAt } from './modes';
import { LAYER_ART } from '#src/layers/index';
import { snapColor } from '#src/render/palettes';
import { TIERS } from './tiers';
import { CategoryIndex, isNonCanonical, isSignificantFuzzyMatch, normalize } from './match';
import { bankTestSet } from '#src/test-support/bank-set';
import { buildAnswerSet } from './answers';
import { BANK_QUESTIONS, loadBankTerms, withBankStrip } from '#src/data/bank';
import { puzzleNumber, parseLocalDate, msUntilNextDay, formatCountdown } from './day';

/** The real answer bank's test categories (src/test-support/bank-set.ts). */
const BANK_SET = await bankTestSet();

describe('depth and layers', () => {
  it('a perfect day reaches exactly Ring −3', () => {
    expect(MAX_DEPTH).toBe(91);
    expect(layerAt(91).id).toBe('ring-3');
    expect(layerAt(90).id).toBe('ring-2');
  });

  it('seven heisenbugs land in Ring −1, and Ring −2 needs at least one Bit Flip', () => {
    const h = TIERS.heisenbug.frames;
    const b = TIERS.bitflip.frames;
    expect(layerAt(7 * h).id).toBe('ring-1');
    expect(layerAt(b + 6 * h).id).toBe('ring-2');
  });

  it('a day of only common answers reaches the libraries but not the kernel', () => {
    expect(layerAt(7 * TIERS['off-by-one'].frames).id).toBe('libraries');
  });

  it('rejects negative depth loudly', () => {
    expect(() => layerAt(-1)).toThrow(/invariant/);
  });

  it('layers start at 0', () => {
    expect(LAYERS[0]!.from).toBe(0);
    expect(ENDLESS_LAYERS[0]!.from).toBe(0);
  });

  it('endless stack spans 33 unique layers up to the Landauer Limit (2,500 frames)', () => {
    expect(ENDLESS_LAYERS).toHaveLength(33);
    expect(new Set(ENDLESS_LAYERS.map((l) => l.id)).size).toBe(33);
    expect(layerAt(0, 'endless').id).toBe('internet');
    expect(layerAt(ENDLESS_MAX_DEPTH, 'endless').id).toBe('landauer');
    expect(layerAt(ENDLESS_MAX_DEPTH - 1, 'endless').id).toBe('bandgap');
    for (const id of STACK_ORDER) {
      expect(snapColor('#88aa44', LAYER_ART[id].palette)).toMatch(/^#[0-9a-f]{6}$/);
    }
  });
});

describe('the Endless kernel and silicon order', () => {
  // design/layers/review-2026-12-03.md A1 and B1: the kernel in the order one read() that waits for the disk meets it
  // (a backtrace, 2026-12-06), and Microcode between the ME's MINIX kernel and Microarchitecture.
  const ids = ENDLESS_LAYERS.map((l) => l.id);
  const run = (from: string, n: number) => ids.slice(ids.indexOf(from as LayerId), ids.indexOf(from as LayerId) + n);

  it('splits the kernel into six layers, each with its boundary', () => {
    expect(run('userspace', 7)).toEqual(['userspace', 'kernel-entry', 'kernel-vfs', 'kernel-mm', 'kernel-block', 'kernel-sched', 'kernel-arch']);
    expect(run('kernel-entry', 6).map((id) => ENDLESS_LAYERS.find((l) => l.id === id)!.boundary)).toEqual(['syscall', 'vfs_read', 'filemap_read', 'submit_bio', 'schedule()', 'IRQ']);
    expect(ids).not.toContain('kernel');
  });

  it('puts Microcode between the MINIX kernel and Microarchitecture', () => {
    expect(run('me-minix-kern', 3)).toEqual(['me-minix-kern', 'microcode', 'uarch']);
  });

  it('leaves the Daily stack as it was', () => {
    expect(LAYERS.map((l) => l.id)).toEqual(['application', 'runtime', 'libraries', 'userspace', 'kernel', 'drivers', 'firmware', 'ring-1', 'ring-2', 'ring-3']);
    expect(LAYERS.find((l) => l.id === 'kernel')!.name).toBe('Kernel');
  });
});

describe('matching', () => {
  const idx = new CategoryIndex([
    { name: 'spinlock', tier: 'off-by-one', keys: ['spinlock'] },
    { name: 'MCS lock', tier: 'race', keys: ['mcslock'] },
    { name: 'CNA lock', tier: 'heisenbug', keys: ['cnalock'] },
    { name: 'TAS lock', tier: 'npe', keys: ['taslock'] },
    { name: 'TTS lock', tier: 'npe', keys: ['ttslock'] },
  ]);

  it('normalizes case, spacing, punctuation and diacritics', () => {
    expect(normalize('  Schrödin-Bug! ')).toBe('schrodinbug');
  });

  it('isNonCanonical: entry name as written (case-insensitive, trailing spaces aside) is canonical', () => {
    const accepted = (i: CategoryIndex, g: string) => {
      const r = i.check(g);
      if (r.kind !== 'accepted') throw new Error(`${g} rejected`);
      return r;
    };
    expect(isNonCanonical('spinlock', accepted(idx, 'spinlock'))).toBe(false);
    expect(isNonCanonical('spinlock  ', accepted(idx, 'spinlock  '))).toBe(false);
    expect(isNonCanonical('SpinLock', accepted(idx, 'SpinLock'))).toBe(false);
    for (const g of [' spinlock', 'Spin Lock', 'spin-lock', 'spinlok']) {
      expect(isNonCanonical(g, accepted(idx, g)), g).toBe(true);
    }
    const pod = new CategoryIndex([{ name: 'Pod', tier: 'off-by-one', keys: ['pod'] }]);
    expect(isNonCanonical('pod', accepted(pod, 'pod'))).toBe(false);
    const reno = new CategoryIndex([{ name: 'NewReno', tier: 'npe', keys: ['newreno', 'reno'] }]);
    expect(isNonCanonical('new reno', accepted(reno, 'new reno'))).toBe(true);
    expect(isNonCanonical('newreno', accepted(reno, 'newreno'))).toBe(false);
    expect(isNonCanonical('reno', accepted(reno, 'reno'))).toBe(true);
    expect(isNonCanonical('NewReno', accepted(reno, 'NewReno'))).toBe(false);
  });

  it('isSignificantFuzzyMatch: ignores case, aliases, and minor long-word slips; flags egregious rescues', () => {
    const podEntry = { name: 'Pod', tier: 'off-by-one' as const, keys: ['pod'] };
    expect(isSignificantFuzzyMatch('pod', { kind: 'accepted', entry: podEntry, corrected: false })).toBe(false);

    const sroaEntry = { name: 'scalar replacement of aggregates', tier: 'leak' as const, keys: ['scalarreplacementofaggregates', 'sroa'] };
    expect(isSignificantFuzzyMatch('sroa', { kind: 'accepted', entry: sroaEntry, corrected: false })).toBe(false);

    const fissile = { name: 'fissile lock', tier: 'bitflip' as const, keys: ['fissilelock'] };
    expect(isSignificantFuzzyMatch('fisile lock', { kind: 'accepted', entry: fissile, corrected: true })).toBe(false);
    expect(isSignificantFuzzyMatch('fisile lok', { kind: 'accepted', entry: fissile, corrected: true })).toBe(true);

    const ext4 = { name: 'ext4', tier: 'npe' as const, keys: ['ext4'] };
    expect(isSignificantFuzzyMatch('etx4', { kind: 'accepted', entry: ext4, corrected: true })).toBe(true);

    const ufs = { name: 'UFS', tier: 'leak' as const, keys: ['ufs', 'ufs2', 'ffs', 'unixfilesystem'] };
    expect(isSignificantFuzzyMatch('IFS', { kind: 'accepted', entry: ufs, corrected: true })).toBe(true);
  });


  it('accepts exact and alias keys', () => {
    const r = idx.check('Spin Lock');
    expect(r.kind).toBe('accepted');
  });

  it('forgives a typo on long words and reports the correction', () => {
    const r = idx.check('spinlcok');
    expect(r).toMatchObject({ kind: 'accepted', corrected: true });
  });

  it('picks the single closest entry for a typo', () => {
    const r = idx.check('mcalock'); // 1 edit from MCS, 2 from CNA
    expect(r.kind === 'accepted' && r.entry.name).toBe('MCS lock');
  });

  it('rejects an ambiguous typo instead of guessing', () => {
    expect(idx.check('txslock').kind).toBe('rejected'); // 1 edit from both TAS and TTS
  });

  it('rejects unknown answers', () => {
    expect(idx.check('deez lock').kind).toBe('rejected');
  });

  describe('short forms by the prompt\'s own noun (GitHub #5, 2026-12-14)', () => {
    const e = (name: string, ...aliases: string[]) => ({ name, tier: 'npe' as const, keys: [name, ...aliases].map(normalize), forms: [name, ...aliases] });
    const riscv = new CategoryIndex([e('M'), e('V'), e('P extension'), e('Zicsr')], 'Name a RISC-V extension');
    const mats = new CategoryIndex([e('LU decomposition', 'LU factorization'), e('QR decomposition', 'QR factorization')], 'Name a matrix factorization');
    const locks = new CategoryIndex([e('shared lock', 'S lock'), e('IS lock'), e('IX lock'), e('mutex')], 'Name a type of lock');
    const vms = new CategoryIndex([e('Lua'), e('Parrot virtual machine'), e('Dalvik', 'Dalvik VM')], 'Name a bytecode virtual machine');
    const oses = new CategoryIndex([e('V operating system'), e('Linux')], 'Name an operating system');
    const name = (idx: CategoryIndex, g: string) => { const r = idx.check(g); return r.kind === 'accepted' ? r.entry.name : 'rejected'; };
    it('takes a letter in a letter-named category and a two-letter form minus the prompt noun', () => {
      expect(name(riscv, 'P')).toBe('P extension');
      expect(name(mats, 'LU')).toBe('LU decomposition');
      expect(name(mats, 'qr')).toBe('QR decomposition');
      expect(name(locks, 'IX')).toBe('IX lock');
    });
    it('never takes a letter elsewhere, a common two-letter word, or a form minus a generic tail', () => {
      expect(name(locks, 's')).toBe('rejected');
      expect(name(locks, 'is')).toBe('rejected');
      expect(name(oses, 'v')).toBe('rejected');
    });
    it('strips any trailing run of the prompt noun, and VM for virtual machine', () => {
      expect(name(vms, 'Lua virtual machine')).toBe('Lua');
      expect(name(vms, 'Lua VM')).toBe('Lua');
      expect(name(vms, 'Parrot VM')).toBe('Parrot virtual machine');
      expect(name(vms, 'Dalvik virtual machine')).toBe('Dalvik');
    });
  });

  describe('other phrasings of the same answer are exact, not typos', () => {
    const locks = new CategoryIndex(
      [
        { name: 'mutex', tier: 'off-by-one', keys: ['mutex'] },
        { name: 'spinlock', tier: 'off-by-one', keys: ['spinlock'] },
        { name: 'B-tree', tier: 'npe', keys: ['btree'] },
        { name: 'query', tier: 'npe', keys: ['query'] },
        { name: 'ext4', tier: 'npe', keys: ['ext4'] },
        { name: 'ext3', tier: 'npe', keys: ['ext3'] },
        { name: 'MCS lock', tier: 'race', keys: ['mcslock'] },
      ],
      'Name a type of lock',
    );
    const exact = (g: string) => locks.check(g);
    it.each([
      ['mutexes', 'mutex'],
      ['a mutex', 'mutex'],
      ['the mutex', 'mutex'],
      ['mutex lock', 'mutex'],
      ['mutex locks', 'mutex'],
      ['the spinlocks', 'spinlock'],
      ['B-trees', 'B-tree'],
      ['queries', 'query'],
      ['ext4 filesystem', 'ext4'],
      ['MCS lock', 'MCS lock'], // the subject noun is part of this name: kept whole
      ['MCS locks', 'MCS lock'],
    ])('%s → %s, with no correction to confirm', (guess, name) => {
      const r = exact(guess);
      expect(r).toMatchObject({ kind: 'accepted', corrected: false });
      expect(r.kind === 'accepted' && r.entry.name).toBe(name);
    });

    it('four letters: an adjacent swap is forgiven, a changed letter never is', () => {
      expect(locks.check('etx4')).toMatchObject({ kind: 'accepted', corrected: true });
      expect(locks.check('ext5').kind).toBe('rejected');
      expect(locks.check('ext3')).toMatchObject({ kind: 'accepted', corrected: false });
    });

    it('a typo never crosses to a different model: digits and a 2+ character end are part of the name', () => {
      // Owner playtest 2026-12-07 (GitHub #7): "Macintosh SE" scored as the Macintosh 128K, "Amiga 600" as the Amiga 500.
      const computers = new CategoryIndex(
        [
          { name: 'Apple Macintosh 128K', tier: 'off-by-one', keys: ['applemacintosh128k', 'macintosh128k', 'macintosh'] },
          { name: 'Amiga 500', tier: 'off-by-one', keys: ['amiga500', 'a500'] },
          { name: 'Atari 800', tier: 'npe', keys: ['atari800'] },
          { name: 'Commodore 64', tier: 'off-by-one', keys: ['commodore64', 'c64'] },
        ],
        'Name a home computer from the 1980s',
      );
      for (const other of ['Macintosh SE', 'Macintosh II', 'Macintosh XL', 'Macintosh 512K', 'MacintoshSE', 'Amiga 600', 'Atari 800XL', 'Commodore 65']) {
        expect(computers.check(other).kind, other).toBe('rejected');
      }
      // Real typos still land: a slipped letter, a missing letter, a doubled one.
      for (const [typo, name] of [
        ['Macintosch', 'Apple Macintosh 128K'],
        ['Comodore 64', 'Commodore 64'],
        ['Amigaa 500', 'Amiga 500'],
        ['Atari 8000', undefined],
      ] as const) {
        const r = computers.check(typo);
        if (name === undefined) expect(r.kind, typo).toBe('rejected');
        else expect(r.kind === 'accepted' && r.entry.name, typo).toBe(name);
      }
    });

    it('a typo never turns one short word into another: short words take one edit, acronyms only a swap', async () => {
      // Owner playtest 2026-12-07 (GitHub #10): "RPS algorithm" scored as the expanding polytope algorithm ("EPA
      // algorithm"): both typo edits landed in the acronym, paid for by the length of "algorithm".
      const id = 'computational-geometry-algorithm';
      const geometry = buildAnswerSet('bank', 'Answer bank', await loadBankTerms([id]), withBankStrip(BANK_QUESTIONS.filter((q) => q.id === id)));
      const named = (guess: string) => {
        const r = geometry.check(id, guess);
        return r.kind === 'accepted' ? r.entry.name : undefined;
      };
      for (const other of ['RPS algorithm', 'EPS algorithm', 'ERA algorithm']) expect(named(other), other).toBeUndefined();
      // Real typos of the long words still land, and two swapped letters in the acronym.
      for (const typo of ['expandng polytope algorithm', 'expanding polytop algorithm', 'EPA algorthm', 'EPA algoritm', 'EAP algorithm']) {
        expect(named(typo), typo).toBe('expanding polytope algorithm');
      }
      // #7's real typos still land when the entries carry their written forms (as bank entries do).
      const computers = new CategoryIndex(
        [
          { name: 'Apple Macintosh 128K', tier: 'off-by-one', keys: ['applemacintosh128k', 'macintosh128k', 'macintosh'], forms: ['Apple Macintosh 128K', 'Macintosh 128K', 'Macintosh'] },
          { name: 'Amiga 500', tier: 'off-by-one', keys: ['amiga500', 'a500'], forms: ['Amiga 500', 'A500'] },
          { name: 'Commodore 64', tier: 'off-by-one', keys: ['commodore64', 'c64'], forms: ['Commodore 64', 'C64'] },
          { name: 'Mac mini Server', tier: 'off-by-one', keys: ['macminiserver'], forms: ['Mac mini Server'] },
        ],
        'Name a home computer from the 1980s',
      );
      for (const [typo, name] of [
        ['Macintosch', 'Apple Macintosh 128K'],
        ['Comodore 64', 'Commodore 64'],
        ['Amigaa 500', 'Amiga 500'],
        ['Mac mini Servr', 'Mac mini Server'],
        ['Mac minni Server', 'Mac mini Server'],
      ] as const) {
        const r = computers.check(typo);
        expect(r.kind === 'accepted' && r.entry.name, typo).toBe(name);
      }
      // Two short words may not both be rewritten ("Max" and "mono" are each one edit from "Mac" and "mini").
      expect(computers.check('Max mono Server').kind).toBe('rejected');
    });

    it('a known name is never corrected into another answer, and four-letter swaps keep their digits', () => {
      // GitHub #10: StreamOS is a real OS, not a typo of SteamOS; corrected, it was scored and never logged as a miss.
      const oses = new CategoryIndex(
        [
          { name: 'SteamOS', tier: 'off-by-one', keys: ['steamos'], forms: ['SteamOS'] },
          { name: 'Intel 4004', tier: 'off-by-one', keys: ['intel4004', '4004'], forms: ['Intel 4004', '4004'] },
        ],
        'Name an operating system',
        [],
        ['streamos'],
      );
      expect(oses.check('StreamOS').kind).toBe('rejected');
      expect(oses.check('Steamos')).toMatchObject({ kind: 'accepted', corrected: false });
      expect(oses.check('StaemOS')).toMatchObject({ kind: 'accepted', corrected: true }); // a real typo still lands
      expect(oses.check('4040').kind).toBe('rejected'); // was corrected to 4004 by the four-letter swap step
      expect(oses.check('Intel 4040').kind).toBe('rejected');
    });

    it('the same words in another order are a correction, unless order tells two answers apart', () => {
      // Owner, 2026-12-08: "prime fibonacci" was rejected for "Fibonacci primes" (integer-sequence).
      const seqs = new CategoryIndex(
        [{ name: 'Fibonacci primes', tier: 'npe', keys: ['fibonacciprimes', 'fibonacciprime'], forms: ['Fibonacci primes', 'Fibonacci prime'] }],
        'Name an integer sequence',
      );
      expect(seqs.check('prime fibonacci')).toMatchObject({ kind: 'accepted', corrected: true });
      expect(seqs.check('primes fibonacci')).toMatchObject({ kind: 'accepted', corrected: true });
      expect(seqs.check('Fibonacci primes')).toMatchObject({ kind: 'accepted', corrected: false });
      // combinatorial-optimization-heuristic: two algorithms whose names differ only in order.
      const heur = new CategoryIndex(
        [
          { name: 'Kernighan–Lin algorithm', tier: 'leak', keys: ['kernighanlinalgorithm'], forms: ['Kernighan–Lin algorithm'] },
          { name: 'Lin-Kernighan heuristic', tier: 'leak', keys: ['linkernighanheuristic'], forms: ['Lin-Kernighan heuristic'] },
        ],
        'Name a combinatorial optimization heuristic',
      );
      // Each order lands on its own answer (the short-form step), never on the other by reordering.
      expect(heur.check('Lin Kernighan algorithm')).toMatchObject({ kind: 'accepted', entry: { name: 'Lin-Kernighan heuristic' } });
      expect(heur.check('Kernighan Lin heuristic')).toMatchObject({ kind: 'accepted', entry: { name: 'Kernighan–Lin algorithm' } });
      // Nested word sets are ambiguous: "Kernighan–Lin algorithm" and "Lin-Kernighan graph partitioning heuristic"
      // both claim "kernighan lin", so a reordered guess goes nowhere.
      const nested = new CategoryIndex(
        [
          { name: 'Kernighan–Lin algorithm', tier: 'leak', keys: ['kernighanlinalgorithm'], forms: ['Kernighan–Lin algorithm'] },
          { name: 'Lin-Kernighan heuristic', tier: 'leak', keys: ['linkernighantsp'], forms: ['Lin-Kernighan TSP'] },
        ],
        'Name a graph partitioning method',
      );
      expect(nested.check('Lin Kernighan').kind).toBe('rejected');
      // A refused name (bank/near.json) stays refused: the refusal comes before the word-order step.
      const joins = new CategoryIndex(
        [{ name: 'sort-merge join', tier: 'off-by-one', keys: ['sortmergejoin', 'mergejoin'], forms: ['sort-merge join', 'merge join'] }],
        'Name a join algorithm',
        [],
        ['mergesort'],
      );
      expect(joins.check('merge sort').kind).toBe('rejected');
      // Only order, nothing dropped: "B*-tree" is not Btrfs ("B-tree file system") by losing "file system".
      const fss = new CategoryIndex(
        [{ name: 'Btrfs', tier: 'off-by-one', keys: ['btrfs', 'btreefilesystem'], forms: ['Btrfs', 'B-tree file system'] }],
        'Name a filesystem',
      );
      expect(fss.check('B*-tree').kind).toBe('rejected');
    });

    it('a multi-word plural name answers to its singular, which the known-name refusal no longer blocks', () => {
      // 0.17.0 refused 203 singulars: Wikipedia titles are singular, and the typo step had corrected them.
      const seqs = new CategoryIndex(
        [
          { name: 'Wieferich primes', tier: 'heisenbug', keys: ['wieferichprimes'], forms: ['Wieferich primes'] },
          { name: 'Stacks', tier: 'race', keys: ['stacks'], forms: ['Stacks'] },
        ],
        'Name an integer sequence',
        [],
        ['wieferichprime', 'stack'],
      );
      expect(seqs.check('Wieferich prime')).toMatchObject({ kind: 'accepted', corrected: false });
      expect(seqs.check('stack').kind).toBe('rejected'); // one-word names keep their plural: not the Stacks framework
    });

    it('one typo on a long name is a sure correction; short names and two typos are not', () => {
      expect(locks.check('spinlcok')).toMatchObject({ kind: 'accepted', corrected: true, sure: true });
      expect(locks.check('mutx')).toMatchObject({ kind: 'rejected' });
      const long = new CategoryIndex([{ name: 'fissile lock', tier: 'bitflip', keys: ['fissilelock'] }]);
      expect(long.check('fisle lock')).toMatchObject({ kind: 'accepted', corrected: true, sure: false });
    });

    it('a phrasing that could mean two answers is rejected, not guessed', () => {
      const amb = new CategoryIndex(
        [
          { name: 'lock', tier: 'npe', keys: ['lock'] },
          { name: 'locks', tier: 'npe', keys: ['locks'] },
          { name: 'tree', tier: 'npe', keys: ['tree'] },
          { name: 'tree lock', tier: 'npe', keys: ['treelock'] },
        ],
        'Name a type of lock',
      );
      expect(amb.check('locks')).toMatchObject({ kind: 'accepted', corrected: false }); // exact key wins
      // Plural first: "tree locks" is "tree lock"; only if that found nothing would "tree" (tail dropped) count.
      const tl = amb.check('tree locks');
      expect(tl.kind === 'accepted' && tl.entry.name).toBe('tree lock');
      const two = new CategoryIndex(
        [
          { name: 'red', tier: 'npe', keys: ['red'] },
          { name: 'reds', tier: 'npe', keys: ['reds'] },
        ],
        'Name a type of lock',
      );
      expect(two.check('the red lock').kind).toBe('accepted');
      expect(new CategoryIndex([{ name: 'ab cd', tier: 'npe', keys: ['abcd'] }, { name: 'ab', tier: 'npe', keys: ['ab'] }], 'Name a type of cd').check('ab cds').kind).toBe('accepted');
    });

    it("an answer's name without the prompt's noun is that answer: \"Lorenz\" is the Lorenz cipher", () => {
      const ciphers = new CategoryIndex(
        [
          { name: 'Lorenz cipher', tier: 'npe', keys: ['lorenzcipher', 'tunny'], forms: ['Lorenz cipher', 'Tunny'] },
          { name: 'Purple cipher', tier: 'npe', keys: ['purplecipher', 'purplemachine'], forms: ['Purple cipher', 'Purple machine'] },
          { name: 'Hill cipher', tier: 'npe', keys: ['hillcipher'], forms: ['Hill cipher'] },
          { name: 'Hill', tier: 'race', keys: ['hill'], forms: ['Hill'] },
          { name: 'Red cipher', tier: 'npe', keys: ['redcipher'], forms: ['Red cipher'] },
          { name: 'Red algorithm', tier: 'npe', keys: ['redalgorithm'], forms: ['Red algorithm'] },
        ],
        'Name a historical cipher',
      );
      const name = (g: string) => {
        const r = ciphers.check(g);
        return r.kind === 'accepted' && !r.corrected ? r.entry.name : r.kind;
      };
      expect(name('Lorenz')).toBe('Lorenz cipher');
      expect(name('purple')).toBe('Purple cipher');
      expect(name('Hill')).toBe('Hill'); // another answer's own name always wins
      expect(name('Red')).toBe('rejected'); // two answers shorten to it: ambiguous, rejected
      expect(ciphers.check('Lorenzz')).toMatchObject({ kind: 'accepted', corrected: true }); // typo of the full key
    });

    it('"method" and the other generic nouns drop off too: "rosenbrock" is the Rosenbrock method', () => {
      const ode = new CategoryIndex(
        [
          { name: 'Rosenbrock method', tier: 'heisenbug', keys: ['rosenbrockmethod', 'rosenbrock4'], forms: ['Rosenbrock method', 'Rosenbrock4'] },
          { name: 'Rosenbrock-W', tier: 'heisenbug', keys: ['rosenbrockw', 'rosw'], forms: ['Rosenbrock-W', 'ROSW'] },
        ],
        'Name an ODE solver',
      );
      const r = ode.check('rosenbrock');
      expect(r.kind === 'accepted' && r.entry.name).toBe('Rosenbrock method');
    });

    it("a category's own strip nouns (the bank file's strip: line) drop off only in that category", () => {
      const entries = [{ name: 'Hydra system', tier: 'npe' as const, keys: ['hydrasystem'], forms: ['Hydra system'] }];
      expect(new CategoryIndex(entries, 'Name an operating system research project').check('hydra').kind).toBe('rejected');
      const r = new CategoryIndex(entries, 'Name an operating system research project', ['system']).check('hydra');
      expect(r.kind === 'accepted' && r.entry.name).toBe('Hydra system');
    });

    it("a category's lead words (the bank file's lead: line) drop off the front, fewest words first", () => {
      const e = (name: string) => ({ name, tier: 'npe' as const, keys: [normalize(name)], forms: [name] });
      const entries = [e('Windows Vista'), e('Windows 3.1'), e('Windows NT 3.1'), e('Windows NT 3.5'), e('Windows Me'), e('Windows 7')];
      const plain = new CategoryIndex(entries, 'Name a Windows version');
      expect(plain.check('vista').kind).toBe('rejected');
      const win = new CategoryIndex(entries, 'Name a Windows version', [], [], ['windows', 'windows nt']);
      const name = (g: string) => {
        const r = win.check(g);
        return r.kind === 'accepted' ? r.entry.name : r.kind;
      };
      expect(name('Vista')).toBe('Windows Vista');
      expect(name('3.5')).toBe('Windows NT 3.5');
      expect(name('NT 3.5')).toBe('Windows NT 3.5');
      // "Windows" drops before "Windows NT": 3.1 is Windows 3.1, not NT 3.1.
      expect(name('3.1')).toBe('Windows 3.1');
      expect(name('7')).toBe('Windows 7');
      // A common two-letter word is no short form; that one needs an alias.
      expect(name('me')).toBe('rejected');
      // Never a typo base: "vsta" stays a miss.
      expect(name('vsta')).toBe('rejected');
    });

    it('two lead short forms at the same word count are ambiguous and rejected', () => {
      const e = (name: string) => ({ name, tier: 'npe' as const, keys: [normalize(name)], forms: [name] });
      const idx = new CategoryIndex([e('Windows NT 4.0'), e('Windows CE 4.0')], 'Name a Windows version', [], [], ['windows nt', 'windows ce']);
      expect(idx.check('4.0').kind).toBe('rejected');
    });

    it('two entries in the same round is ambiguous and rejected', () => {
      const amb = new CategoryIndex(
        [
          { name: 'box', tier: 'npe', keys: ['box'] },
          { name: 'boxe', tier: 'npe', keys: ['boxe'] },
        ],
        'Name a type of lock',
      );
      expect(amb.check('boxes').kind).toBe('rejected'); // singular is "box" or "boxe"
    });
  });

  it('refuses duplicate keys across entries', () => {
    expect(
      () =>
        new CategoryIndex([
          { name: 'a', tier: 'npe', keys: ['x'] },
          { name: 'b', tier: 'npe', keys: ['x'] },
        ]),
    ).toThrow(/claimed by both/);
  });
});

describe('the answer bank', () => {
  const set = BANK_SET;

  it('accepts the answers algillion rejects', () => {
    expect(set.check('data-structure', 'xarray').kind).toBe('accepted');
    expect(set.check('data-structure', 'Maple Tree').kind).toBe('accepted');
  });

  it('places the user-specified lock answers', () => {
    const fissile = set.check('lock', 'fissile lock');
    const cna = set.check('lock', 'CNA lock');
    // fissile lock was the Bit Flip until the storied-rarity review (owner, 2026-12-05); now Heisenbug.
    expect(fissile.kind === 'accepted' && fissile.entry.tier).toBe('heisenbug');
    expect(cna.kind === 'accepted' && cna.entry.tier).toBe('heisenbug');
  });

  it('tags are per category: heisenbug is Works-on-my-machine for "type of bug"', () => {
    const r = set.check('bug', 'heisenbug');
    expect(r.kind === 'accepted' && r.entry.tier).toBe('womm');
  });
});

describe('daily selection', () => {
  it('day 1 is the epoch', () => {
    expect(puzzleNumber(parseLocalDate('2026-11-26'))).toBe(1);
    expect(puzzleNumber(parseLocalDate('2027-03-15'))).toBe(110); // crosses a DST change
  });
});

describe('next puzzle countdown', () => {
  it('counts to the next local midnight', () => {
    expect(msUntilNextDay(new Date(2026, 10, 26, 23, 0, 0))).toBe(3600_000);
    expect(msUntilNextDay(new Date(2026, 10, 26, 0, 0, 0))).toBe(24 * 3600_000);
    expect(msUntilNextDay(new Date(2026, 11, 31, 23, 59, 59))).toBe(1000);
  });
  it('rolls the puzzle number exactly at that moment', () => {
    const now = new Date(2026, 10, 26, 22, 0, 0);
    expect(puzzleNumber(new Date(now.getTime() + msUntilNextDay(now) - 1))).toBe(puzzleNumber(now));
    expect(puzzleNumber(new Date(now.getTime() + msUntilNextDay(now)))).toBe(puzzleNumber(now) + 1);
  });
  it('formats H:MM:SS, rounding up', () => {
    expect(formatCountdown(3600_000 + 61_000)).toBe('1:01:01');
    expect(formatCountdown(500)).toBe('0:00:01');
    expect(formatCountdown(0)).toBe('0:00:00');
  });
});

describe('a category of people (names: people)', () => {
  const person = (...forms: string[]) => ({ name: forms[0]!, tier: 'heisenbug' as const, keys: forms.map(normalize), forms });
  const folk = [person('Ben Thompson'), person('Ken Smith'), person('Ann Thompson'), person('Raj Thompson'),
    person('John Collison'), person('Patrick Collison'), person('Jon Wu'), person('William Bryk', 'Will Bryk')];
  const at = (i: CategoryIndex, g: string) => {
    const r = i.check(g);
    return r.kind === 'accepted' ? r.entry.name : r.kind;
  };
  const people = new CategoryIndex(folk, 'Name a founder', [], [], [], true);

  it('never corrects one real-looking name into another person (2026-12-30: Ken Thompson scored as Ben Thompson)', () => {
    expect(at(new CategoryIndex(folk, 'Name a founder'), 'Ken Thompson')).toBe('Ben Thompson'); // without the line
    expect(at(people, 'Ken Thompson')).toBe('rejected');
  });

  it('reads a surname as a name, not a noun or a plural, and guards every step that corrects', () => {
    const more = new CategoryIndex([person('Richard Lang'), person('Adam Williams'), person('William Smith'), person('Ann Adams'),
      person('John Moores'), person('Ben Thompson'), person('Ann Thompson'), person('Raj Thompson'), person('Jen Wu')], 'Name a founder', [], [], [], true);
    expect(at(more, 'Richard')).toBe('rejected'); // "lang" is a generic noun elsewhere
    expect(at(more, 'William Adams')).toBe('rejected'); // had been Adam Williams, reordered
    expect(more.check('John Moore')).toMatchObject({ corrected: true }); // one letter off: shown corrected, never exact
    expect(at(more, 'jenthompson')).toBe('rejected');
    expect(at(more, 'Lang Richard')).toBe('Richard Lang');
  });

  it('still corrects a typo, and a first name misspelt before a surname hardly anyone shares', () => {
    expect(at(people, 'Ben Thompsno')).toBe('Ben Thompson');
    expect(at(people, 'Jon Collison')).toBe('John Collison');
    expect(at(people, 'Wil Bryk')).toBe('William Bryk');
  });
});
