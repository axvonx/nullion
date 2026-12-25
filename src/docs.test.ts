import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// CLAUDE.md loads into every agent session (and every scripted Claude call that does not run lean), so it holds only
// commands, conventions, locked decisions and pointers; feature reference lives in docs/ (owner, 2026-11-29).
const MAX_BYTES = 16 * 1024;

const ROOT = new URL('../', import.meta.url);
const read = (p: string) => readFileSync(new URL(p, ROOT), 'utf8');

/** Files git tracks or would track. A gitignored file is not one: a fresh clone does not have it. */
const lsFiles = (...args: string[]) =>
  execFileSync('git', ['ls-files', ...args], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).split('\n').filter(Boolean);
/** Tracked but gone from the working tree: a file moved or removed and not committed yet. */
const GONE = new Set(lsFiles('--deleted'));
const FILES = lsFiles('--cached', '--others', '--exclude-standard').filter((f) => !GONE.has(f));

describe('CLAUDE.md', () => {
  it(`stays under ${MAX_BYTES / 1024} KB (move detail into the matching docs/ file instead)`, () => {
    const size = Buffer.byteLength(read('CLAUDE.md'));
    expect(size, `CLAUDE.md is ${size} bytes`).toBeLessThanOrEqual(MAX_BYTES);
  });
});

/**
 * Reference docs name only things that exist (owner, 2026-12-21: the paths were fine, but docs still named
 * MIN_HEAD_RECALL and pixelHeartSvg after the code dropped them). It proves a name exists somewhere, not that the doc
 * describes it correctly. Exempt because they record the past or other people's code: docs/archive/, docs/research/,
 * and docs/decisions.md (what was decided, in the names of the day).
 */
const DOCS = FILES.filter(
  (f) =>
    f === 'CLAUDE.md' ||
    f === 'README.md' ||
    (/^docs\/.*\.md$/.test(f) && !/^docs\/(archive|research)\//.test(f) && f !== 'docs/decisions.md'),
);

/** Names the docs use on purpose that are not in the repo, each with its reason. Keep it short. */
const ELSEWHERE: Record<string, string> = {
  'bank/drafts/': 'gitignored: draft-links.py rebuilds it',
  'design/coverage/universe.tsv': 'gitignored: the local Wikipedia index writes it',
  'design/recall/summary.md': 'recall.py writes it; absent until it next runs',
  'design/vet/drafts/': 'vet.py draft writes it',
  PaletteMaterial001: "gltf-transform's name, not ours",
};

const TOP = new Set(FILES.filter((f) => f.includes('/')).map((f) => f.split('/')[0]!));
const PATHS = new Set(FILES.flatMap((f) => f.split('/').map((_, i, a) => a.slice(0, i + 1).join('/'))));

const CODE_FILES = FILES.filter(
  (f) =>
    f !== 'src/docs.test.ts' &&
    (/^(src|scripts|review|art)\/.*\.(ts|css|py|mjs|js|sh|html)$/.test(f) ||
      /^(bank|writing|scripts\/bank\/(scopes|prompts))\/.*\.md$/.test(f) ||
      /^[^/]+\.(ts|cjs|mjs|json|html)$/.test(f)),
);

/** The code spans of a doc, with their line numbers; fenced blocks are examples, not references. */
function spans(text: string): { line: number; code: string }[] {
  const out: { line: number; code: string }[] = [];
  let fenced = false;
  text.split('\n').forEach((l, i) => {
    if (l.trimStart().startsWith('```')) fenced = !fenced;
    else if (!fenced) for (const m of l.matchAll(/`([^`]+)`/g)) out.push({ line: i + 1, code: m[1]! });
  });
  return out;
}

/** The code name a span refers to: a constant, a camelCase name, a member's last part, or a CSS class. Else null. */
function codeName(code: string): string | null {
  const css = /^\.([a-z]+(?:-+[a-z0-9]+)+)$/.exec(code);
  if (css) return css[1]!;
  const m = /^(?:[A-Za-z_]\w*\.)*([A-Za-z_]\w*)(?:\([^)]*\))?$/.exec(code);
  if (!m) return null;
  const name = m[1]!;
  const constant = /^[A-Z][A-Z0-9]*(_[A-Z0-9]+)+$/.test(name);
  const camel = /^[a-z][a-z0-9]*([A-Z][a-z0-9]*)+$/.test(name) || /^([A-Z][a-z0-9]+){2,}$/.test(name);
  return constant || camel ? name : null;
}

describe('reference docs name only things that exist', () => {
  const words = new Set<string>();
  for (const f of CODE_FILES) {
    const text = read(f);
    for (const m of text.matchAll(/[A-Za-z_]\w*/g)) words.add(m[0]);
    for (const m of text.matchAll(/[a-z]+(?:-+[a-z0-9]+)+/g)) words.add(m[0]);
  }

  it.each(DOCS)('%s', (doc) => {
    const dir = doc.split('/').slice(0, -1).join('/');
    const missing: string[] = [];
    for (const { line, code } of spans(read(doc))) {
      if (code in ELSEWHERE) continue;
      const path = /^([\w.@-]+(?:\/[\w.@-]+)+)\/?(?::\d+(?:-\d+)?)?$/.exec(code)?.[1];
      if (path) {
        if (TOP.has(path.split('/')[0]!) && !PATHS.has(path) && !PATHS.has(`${dir}/${path}`)) missing.push(`${line}: ${code} (path)`);
        continue;
      }
      // Paths inside a command: `python3 -I scripts/bank/x.py <id>`.
      for (const m of code.matchAll(/(?<=^|\s)([\w.-]+(?:\/[\w.-]+)+\.[a-z]+)(?=\s|$)/g)) {
        if (TOP.has(m[1]!.split('/')[0]!) && !PATHS.has(m[1]!)) missing.push(`${line}: ${m[1]!} (path)`);
      }
      const name = codeName(code);
      if (name && !words.has(name)) missing.push(`${line}: ${code}`);
    }
    expect(missing, `${doc} names things that no longer exist: fix the doc, or add an ELSEWHERE entry with its reason`).toEqual([]);
  });
});
