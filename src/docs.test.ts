import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// CLAUDE.md loads into every agent session (and every scripted Claude call that does not run lean), so it holds only
// commands, conventions, locked decisions and pointers; feature reference lives in docs/ (owner, 2026-11-29).
const MAX_BYTES = 16 * 1024;

describe('CLAUDE.md', () => {
  it(`stays under ${MAX_BYTES / 1024} KB (move detail into the matching docs/ file instead)`, () => {
    const size = readFileSync(new URL('../CLAUDE.md', import.meta.url)).byteLength;
    expect(size, `CLAUDE.md is ${size} bytes`).toBeLessThanOrEqual(MAX_BYTES);
  });

  it('points only at docs that exist', () => {
    const text = readFileSync(new URL('../CLAUDE.md', import.meta.url), 'utf8');
    const missing = [...text.matchAll(/`(docs\/[\w./-]+\.md)`/g)]
      .map((m) => m[1]!)
      .filter((p) => {
        try {
          readFileSync(new URL(`../${p}`, import.meta.url));
          return false;
        } catch {
          return true;
        }
      });
    expect(missing).toEqual([]);
  });
});
