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

  // A path from the project's root says where a module lives and survives a move; `../` does neither (owner, 2026-12-28).
  // `./` stays for a module's own folder, which moves as one. Assets, import.meta.glob and new URL need real paths.
  it("imports outside a module's own folder start with #src/", () => {
    const UP = /(?:\bfrom\s+|\bimport\s+|\bimport\(\s*|\bvi\.(?:mock|doMock|doUnmock|importActual)(?:<[^(]*>)?\(\s*)['"]\.\.\/[^'"]*['"]/;
    const hits: string[] = [];
    for (const f of readdirSync('src', { recursive: true, encoding: 'utf8' })) {
      if (!f.endsWith('.ts')) continue;
      readFileSync(`src/${f}`, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          if (UP.test(line)) hits.push(`src/${f}:${i + 1}: ${line.trim()}`);
        });
    }
    expect(hits, "write '#src/folder/module' (package.json, \"imports\")").toEqual([]);
  });

  // Nine local copies of these were merged on 2026-12-05 and seven new ones were back within weeks, so a copy fails here.
  it('sums, easings, hashes and dither tables live in src/math', () => {
    const NAMED = /(?:\bfunction\s+|\bconst\s+)(?:clamp\w*|lerp|mix|smooth(?:step)?|smoother|easeI\w+|easeO\w+|ease|fnv\w*|hash|hash\d+|mulberry\w*|rng)\s*(?:\(|=\s*\([^)]*\)\s*(?::[^=]+)?=>|=\s*function)/;
    const BODY = [
      /=>\s*Math\.(?:min|max)\(\s*[\w.]+,\s*Math\.(?:min|max)\(\s*[\w.]+,\s*[\w.]+\s*\)\s*\)/, // a clamp by another name
      /=>\s*(\w+)\s*\*\s*\1\s*\*\s*\(3\s*-\s*2\s*\*\s*\1\)/, // a smoothstep
      /0x01000193|16777619|0x6d2b79f5|0x85ebca6b|374761393/i, // FNV, mulberry32, murmur, the pair hash
      /\*\s*43758\.5453/, // the sine hash
      /0,\s*8,\s*2,\s*10,\s*12,\s*4,\s*14,\s*6/, // the Bayer matrix
    ];
    const hits: string[] = [];
    for (const f of readdirSync('src', { recursive: true, encoding: 'utf8' })) {
      if (!f.endsWith('.ts') || f.endsWith('.test.ts') || f.startsWith('math/') || f.startsWith('test-support/')) continue;
      readFileSync(`src/${f}`, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          if (/\bfract\(/.test(line)) return; // a shader's own, in GLSL
          if (NAMED.test(line) || BODY.some((re) => re.test(line))) hits.push(`src/${f}:${i + 1}: ${line.trim()}`);
        });
    }
    expect(hits, 'use src/math (add to it if it lacks the kind you need)').toEqual([]);
  });

  // A union of strings is checked where it is used, but a switch that forgets one of them compiles and does nothing (owner, 2026-12-28).
  it('every switch says what happens to a case it does not know', () => {
    const hits: string[] = [];
    for (const f of readdirSync('src', { recursive: true, encoding: 'utf8' })) {
      if (!f.endsWith('.ts') || f.endsWith('.test.ts')) continue;
      const code = readFileSync(`src/${f}`, 'utf8');
      for (const m of code.matchAll(/^( *)switch \(.*\{$/gm)) {
        const end = code.indexOf(`\n${m[1]}}`, m.index);
        if (!/\n *default:\s*(?:return )?unreachable\([^\n]*$/.test(code.slice(m.index, end))) hits.push(`src/${f}:${code.slice(0, m.index).split('\n').length}: ${m[0].trim()}`);
      }
    }
    expect(hits, "end it with `default: unreachable(value, 'what it is')` (src/core/enforce.ts), and list the cases that do nothing").toEqual([]);
  });

  // One stylesheet for the whole game grew to 3,190 lines before it was split by feature (2026-12-29).
  it('src/style.css only lists the stylesheets', () => {
    const rest = readFileSync('src/style.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').split('\n').filter((l) => l.trim() && !/^@import '\.\/(ui|pixel)\/[\w/-]+\.css';\s*$/.test(l));
    expect(rest, "write the rule in its feature's stylesheet (src/ui/)").toEqual([]);
  });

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

  // src/storage.ts owns saved data: the key registry, the build prefix, one policy for unreadable records (owner,
  // 2026-12-05). A module that talks to localStorage itself skips all three. Being migrated: this list only shrinks.
  it('only src/storage.ts touches localStorage', () => {
    const NOT_YET_MIGRATED = new Set<string>();
    // gives a worker, which has no localStorage, one that forgets everything: the rooms' own page wants it there, and nothing is saved
    const STAND_IN = 'src/render/world/apart-page.ts';
    const hits: string[] = [];
    const stale: string[] = [];
    for (const f of readdirSync('src', { recursive: true, encoding: 'utf8' })) {
      const path = `src/${f}`;
      if (!path.endsWith('.ts') || path.endsWith('.test.ts') || path === 'src/storage.ts' || path === STAND_IN || path.startsWith('src/test-support/')) continue;
      const code = readFileSync(path, 'utf8')
        .split('\n')
        .map((l) => l.replace(/\/\*.*?\*\//g, '').replace(/\/\/.*$/, '').replace(/^\s*\*.*$/, ''))
        .join('\n');
      const uses = /\blocalStorage\b/.test(code);
      if (uses && !NOT_YET_MIGRATED.has(path)) hits.push(path);
      if (!uses && NOT_YET_MIGRATED.has(path)) stale.push(path);
    }
    expect(hits, 'read and write saved data through src/storage.ts (a codec and a KEY_NAMES entry)').toEqual([]);
    expect(stale, 'migrated: drop it from NOT_YET_MIGRATED').toEqual([]);
  });

  it('every saved key is registered in KEY_NAMES', async () => {
    const { KEY_NAMES } = await import('./storage');
    const used = new Set<string>();
    for (const f of readdirSync('src', { recursive: true, encoding: 'utf8' })) {
      if (!f.endsWith('.ts') || f.endsWith('.test.ts')) continue;
      for (const m of readFileSync(`src/${f}`, 'utf8').matchAll(/\.(?:record|live)\(\s*'([^']+)'|\.family\(\s*'([^']+)'/g)) used.add(m[1] ?? m[2]!);
    }
    expect([...used].filter((k) => !(KEY_NAMES as readonly string[]).includes(k))).toEqual([]);
  });
});
