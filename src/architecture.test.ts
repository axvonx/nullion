import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { cruise, type ICruiseResult } from 'dependency-cruiser';
import { describe, expect, it } from 'vitest';

// Import boundaries between src/ folders, from .dependency-cruiser.cjs (the rules and their accepted
// exceptions live there). Agents work file by file and can't see these boundaries, so a new
// crossing fails here instead of piling up unnoticed (owner, 2026-11-29).

const config = createRequire(import.meta.url)('../.dependency-cruiser.cjs');

async function cruiseSrc(): Promise<ICruiseResult> {
  const { output } = await cruise(['src'], { ...config.options, validate: true, ruleSet: { forbidden: config.forbidden } });
  if (typeof output === 'string') throw new Error('dependency-cruiser returned a report string, expected a result object');
  return output;
}

describe('architecture', () => {
  it('src/ follows the import boundaries in .dependency-cruiser.cjs', async () => {
    const result = await cruiseSrc();
    // A parser that silently reads nothing passes every rule (TypeScript 7 does exactly that), so
    // prove the cruise saw the codebase before trusting a clean result.
    expect(result.summary.totalCruised, 'modules cruised').toBeGreaterThan(100);
    const main = result.modules.find((m) => m.source === 'src/main.ts');
    expect(main?.dependencies.some((d) => d.resolved === 'src/ui/dynamic-quips.ts'), 'main.ts → ui/dynamic-quips.ts seen').toBe(true);

    const violations = result.summary.violations.map((v) => {
      const via = v.cycle?.length ? ` (cycle: ${[v.from, ...v.cycle.map((c) => c.name)].join(' → ')})` : '';
      return `${v.rule.name}: ${v.from} → ${v.to}${via}`;
    });
    expect(violations, 'fix the import, or add a reasoned exception in .dependency-cruiser.cjs').toEqual([]);
  }, 60_000);

  // Imports don't show browser globals, so the "game rules are free of DOM code" half of the
  // boundary is a text check. daily-save.ts is the one storage adapter (missing localStorage is an
  // expected condition there); everything else takes storage through it.
  it('src/core and src/game use no DOM or browser globals', () => {
    const DOM = /\b(document|window|localStorage|sessionStorage|HTMLElement|querySelector|addEventListener|requestAnimationFrame)\b/;
    const ADAPTERS = new Set(['src/game/daily-save.ts']);
    const hits: string[] = [];
    for (const dir of ['src/core', 'src/game']) {
      for (const f of readdirSync(dir, { recursive: true, encoding: 'utf8' })) {
        const path = `${dir}/${f}`;
        if (!path.endsWith('.ts') || path.endsWith('.test.ts') || ADAPTERS.has(path)) continue;
        readFileSync(path, 'utf8')
          .split('\n')
          .forEach((line, i) => {
            const code = line.replace(/\/\/.*$/, '');
            if (DOM.test(code)) hits.push(`${path}:${i + 1}: ${line.trim()}`);
          });
      }
    }
    expect(hits, 'move DOM code to src/ui (see src/ui/dynamic-quips.ts for the pattern)').toEqual([]);
  });
});
