import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { parseBankFile } from './bank-format';

// The pipeline edits bank files through scripts/bank/bankedit.py's own reader. This holds it to the game's parser
// (bank-format.ts, the grammar's authority) over every bank file: the same answers, aliases, tiers, (auto) marks,
// notes and Inbox, in order. A file only one of them can read fails here too.
it('bankedit.Bank reads every bank file exactly as the game does', () => {
  const r = spawnSync('python3', ['-I', 'scripts/bank/bank-dump.py'], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  expect(r.status, r.stderr).toBe(0);
  const py = JSON.parse(r.stdout) as Record<string, unknown>;
  expect(Object.keys(py).length).toBeGreaterThan(100); // the whole bank, not an empty glob
  for (const [path, got] of Object.entries(py)) {
    const c = parseBankFile(path, readFileSync(path, 'utf8'));
    const ts = {
      entries: c.entries.map((e) => ({ names: [e.name, ...e.aliases], tier: e.tier, auto: e.auto === true, note: e.note ?? null })),
      inbox: c.inbox.map((e) => ({ names: [e.name, ...e.aliases], suggested: e.suggested ?? null })),
    };
    expect(got, path).toEqual(ts);
  }
}, 120_000);
