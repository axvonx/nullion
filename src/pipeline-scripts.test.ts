import { spawnSync } from 'node:child_process';
import { expect, it } from 'vitest';

// The content pipeline's own regression tests (scripts/bank/tests, stdlib unittest, hermetic). Run here so a pipeline
// fix that stops working turns npm test red instead of only printing in a script's output.
it('pipeline script regression tests pass (scripts/bank/tests)', () => {
  const r = spawnSync('python3', ['-I', '-m', 'unittest', 'discover', '-s', 'scripts/bank/tests'], { encoding: 'utf8' });
  expect(r.status, `${r.stdout}\n${r.stderr}`).toBe(0);
  expect(r.stderr).toMatch(/Ran [1-9]\d* tests/); // discovery that finds nothing must not pass
}, 60_000);
