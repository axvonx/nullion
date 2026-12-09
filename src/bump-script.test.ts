import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

// scripts/bump.mjs (CLAUDE.md's Version section) run against a scratch repo: a release must carry only its own
// version and changelog edits, whatever other sessions have left dirty or staged.
const SCRIPT = resolve('scripts/bump.mjs');
const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true });
});

const json = (o: unknown) => JSON.stringify(o, null, 2) + '\n';
const PKG = { name: 'g', version: '0.4.0-alpha', dependencies: { a: '^1.0.0' } };
const LOCK = { name: 'g', version: '0.4.0-alpha', lockfileVersion: 3, packages: { '': { name: 'g', version: '0.4.0-alpha' } } };
const log = (unreleased: string) =>
  `# Changelog\n\nIntro.\n\n## Unreleased\n${unreleased}\n## 0.4.0-alpha — 2026-01-01\n\n- **Old:** line.\n`;

function repo(unreleased: string) {
  const dir = mkdtempSync(join(tmpdir(), 'bump-test-'));
  dirs.push(dir);
  const g = (...args: string[]) => execFileSync('git', args, { cwd: dir, encoding: 'utf8' });
  g('init', '-q', '-b', 'master');
  for (const [k, v] of [['user.name', 't'], ['user.email', 't@example.invalid'], ['commit.gpgSign', 'false'], ['tag.gpgSign', 'false']] as const) g('config', k, v);
  writeFileSync(join(dir, 'package.json'), json(PKG));
  writeFileSync(join(dir, 'package-lock.json'), json(LOCK));
  writeFileSync(join(dir, 'CHANGELOG.md'), log(unreleased));
  writeFileSync(join(dir, 'other.txt'), 'one\n');
  g('add', '.');
  g('commit', '-q', '-m', 'init');
  return { dir, g, read: (f: string) => readFileSync(join(dir, f), 'utf8') };
}
const bump = (dir: string, ...args: string[]) =>
  spawnSync('node', [SCRIPT, '--date', '2026-12-08', ...args], { cwd: dir, encoding: 'utf8' });

describe('npm run bump', () => {
  it('releases only the version and changelog lines, leaving other dirty and staged edits where they were', () => {
    const { dir, g, read } = repo('\n- **Feature:** new screen. (minor)\n- **Fix:** typo. (patch)\n');
    // Another session: a dependency upgrade in package.json (unstaged) and other.txt staged.
    writeFileSync(join(dir, 'package.json'), json({ ...PKG, dependencies: { a: '^2.0.0' } }));
    writeFileSync(join(dir, 'other.txt'), 'two\n');
    g('add', 'other.txt');

    const r = bump(dir);
    expect(r.status, r.stderr).toBe(0);

    const committed = JSON.parse(g('show', 'HEAD:package.json'));
    expect(committed).toEqual({ ...PKG, version: '0.5.0-alpha' }); // minor wins; the dependency edit stays out
    const lock = JSON.parse(g('show', 'HEAD:package-lock.json'));
    expect([lock.version, lock.packages[''].version]).toEqual(['0.5.0-alpha', '0.5.0-alpha']);
    expect(g('show', '--name-only', '--format=', 'HEAD').trim().split('\n').sort()).toEqual(['CHANGELOG.md', 'package-lock.json', 'package.json']);
    expect(g('show', 'HEAD:CHANGELOG.md')).toBe(
      '# Changelog\n\nIntro.\n\n## Unreleased\n\n## 0.5.0-alpha — 2026-12-08\n\n- **Feature:** new screen. (minor)\n- **Fix:** typo. (patch)\n\n## 0.4.0-alpha — 2026-01-01\n\n- **Old:** line.\n',
    );
    expect(g('tag', '--points-at', 'HEAD').trim()).toBe('v0.5.0-alpha');

    // The other session's work is untouched: its upgrade still dirty (now with the new version), other.txt still staged.
    expect(JSON.parse(read('package.json'))).toEqual({ ...PKG, version: '0.5.0-alpha', dependencies: { a: '^2.0.0' } });
    expect(g('status', '--porcelain').split('\n').filter(Boolean).sort()).toEqual([' M package.json', 'M  other.txt']);
  });

  it('bumps patch when every line is (patch), and a level on the command line overrides it', () => {
    const { dir, g } = repo('\n- **Fix:** typo. (patch)\n');
    expect(bump(dir, '--dry-run').stdout).toContain('0.4.0-alpha → 0.4.1-alpha (patch, from the lines)');
    expect(g('log', '--oneline').trim().split('\n')).toHaveLength(1); // dry run wrote nothing
    const r = bump(dir, 'minor');
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toContain('0.4.0-alpha → 0.5.0-alpha (minor, overriding patch from the lines)');
  });

  it.each([
    ['an unmarked line', '\n- **Feature:** new screen.\n', /must end with \(minor\) or \(patch\)/],
    ['an empty Unreleased', '\n', /nothing to release/],
  ])('refuses %s and changes nothing', (_, unreleased, why) => {
    const { dir, g } = repo(unreleased);
    const r = bump(dir);
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(why);
    expect(g('log', '--oneline').trim().split('\n')).toHaveLength(1);
    expect(g('status', '--porcelain')).toBe('');
  });

  it('refuses an uncommitted changelog edit: those lines belong to work not yet committed', () => {
    const { dir, read } = repo('\n- **Fix:** typo. (patch)\n');
    writeFileSync(join(dir, 'CHANGELOG.md'), read('CHANGELOG.md').replace('(patch)\n', '(patch)\n- **More:** x. (minor)\n'));
    const r = bump(dir);
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/uncommitted edits/);
  });
});
