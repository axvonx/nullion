#!/usr/bin/env node
// Cut a game version (CLAUDE.md's Version section): `npm run bump [-- minor|patch] [--dry-run] [--push] [--trailer "K: v"]`.
//
// The level is read off Unreleased in CHANGELOG.md: every line there ends with `(minor)` or `(patch)`, and the bump is
// the largest. A level given on the command line overrides that (an owner call), and is reported when it differs.
// The stage (`-alpha`) is kept: stage changes are the owner's, made by hand.
//
// What it does, from HEAD's copies of the files, so edits other sessions have left in the working tree or the index
// stay out of the release: sets the version in package.json and package-lock.json's two root fields, moves the
// Unreleased lines under `## <version> — <date>`, commits just those three files through a scratch index (anything
// already staged stays staged and uncommitted), tags `v<version>`, and writes the same changes into the working tree
// on top of whatever is there. `--push` then pushes the branch and the tag; without it nothing leaves the machine.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const LEVELS = ['patch', 'minor'];
const FILES = { pkg: 'package.json', lock: 'package-lock.json', log: 'CHANGELOG.md' };

class Refusal extends Error {}
const refuse = (msg) => {
  throw new Refusal(msg);
};
const enforce = (cond, msg) => {
  if (!cond) throw new Error(`bump: invariant violated: ${msg}`);
};

function parseArgs(argv) {
  const opts = { level: undefined, dryRun: false, push: false, trailers: [], date: undefined };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (LEVELS.includes(a)) {
      if (opts.level) refuse(`two levels given (${opts.level}, ${a})`);
      opts.level = a;
    } else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--push') opts.push = true;
    else if (a === '--trailer' && argv[i + 1]) opts.trailers.push(argv[++i]);
    else if (a === '--date' && /^\d{4}-\d{2}-\d{2}$/.test(argv[i + 1] ?? '')) opts.date = argv[++i];
    else refuse(`unknown argument "${a}" (usage: npm run bump [-- minor|patch] [--dry-run] [--push] [--trailer "K: v"])`);
  }
  return opts;
}

const git = (args, opts = {}) => execFileSync('git', args, { encoding: 'utf8', ...opts });
const gitOk = (args) => {
  try {
    git(args, { stdio: ['ignore', 'pipe', 'ignore'] });
    return true;
  } catch {
    return false;
  }
};

/** 0.18.0-alpha + minor → 0.19.0-alpha; the pre-release tag rides along. */
export function nextVersion(version, level) {
  const m = /^(\d+)\.(\d+)\.(\d+)(-[0-9A-Za-z.-]+)?$/.exec(version);
  if (!m) refuse(`package.json version "${version}" is not semver`);
  const [maj, min, pat] = [m[1], m[2], m[3]].map(Number);
  const pre = m[4] ?? '';
  return level === 'minor' ? `${maj}.${min + 1}.0${pre}` : `${maj}.${min}.${pat + 1}${pre}`;
}

/** The Unreleased lines, the level they call for, and the changelog with them moved under the new heading. */
export function cutChangelog(text, version, date) {
  const lines = text.split('\n');
  const start = lines.indexOf('## Unreleased');
  if (start < 0) refuse('CHANGELOG.md has no "## Unreleased" heading');
  let end = lines.findIndex((l, i) => i > start && l.startsWith('## '));
  if (end < 0) end = lines.length;
  const body = lines.slice(start + 1, end);
  const entries = body.filter((l) => l.startsWith('- '));
  if (!entries.length) refuse('Unreleased in CHANGELOG.md is empty: nothing to release');
  const stray = body.filter((l) => l.trim() && !l.startsWith('- ') && !l.startsWith('  '));
  if (stray.length) refuse(`Unreleased has lines that are not entries:\n${stray.join('\n')}`);
  const unmarked = entries.filter((l) => !/\((minor|patch)\)$/.test(l.trimEnd()));
  if (unmarked.length) {
    refuse(`every Unreleased line must end with (minor) or (patch); these don't:\n${unmarked.map((l) => l.slice(0, 100)).join('\n')}`);
  }
  const level = entries.some((l) => l.trimEnd().endsWith('(minor)')) ? 'minor' : 'patch';
  const kept = body.join('\n').trim();
  const out = [...lines.slice(0, start + 1), '', `## ${version} — ${date}`, '', kept, '', ...lines.slice(end)];
  return { entries, level, text: out.join('\n') };
}

/** npm writes JSON as stringify(…, 2) + newline; editing through a round trip keeps every other byte. */
function setJsonVersions(text, file, from, to) {
  const json = JSON.parse(text);
  enforce(JSON.stringify(json, null, 2) + '\n' === text, `${file} is not in npm's JSON layout; edit refused`);
  const fields = file === FILES.lock ? [[json], [json.packages?.['']]] : [[json]];
  for (const [obj] of fields) {
    enforce(obj && obj.version === from, `${file} version is ${obj?.version}, expected ${from}`);
    obj.version = to;
  }
  return JSON.stringify(json, null, 2) + '\n';
}

function localDate() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function main(argv) {
  const opts = parseArgs(argv);
  const root = git(['rev-parse', '--show-toplevel']).trim();
  process.chdir(root);
  const branch = git(['symbolic-ref', '--short', 'HEAD']).trim();
  const head = git(['rev-parse', 'HEAD']).trim();
  const atHead = (f) => git(['show', `HEAD:${f}`]);

  // Uncommitted changelog lines belong to uncommitted work: they must not ship in this version's commit.
  if (!gitOk(['diff', '--quiet', 'HEAD', '--', FILES.log])) {
    refuse('CHANGELOG.md has uncommitted edits: commit them with their change first');
  }
  // A path staged by another session would be overwritten in the index by the release commit.
  for (const f of Object.values(FILES)) {
    if (!gitOk(['diff', '--cached', '--quiet', 'HEAD', '--', f])) refuse(`${f} has staged changes: commit or unstage them first`);
  }

  const from = JSON.parse(atHead(FILES.pkg)).version;
  const date = opts.date ?? localDate();
  const probe = cutChangelog(atHead(FILES.log), 'x', date);
  const level = opts.level ?? probe.level;
  const to = nextVersion(from, level);
  const tag = `v${to}`;
  if (gitOk(['rev-parse', '--verify', '--quiet', `refs/tags/${tag}`])) refuse(`tag ${tag} already exists`);

  const log = cutChangelog(atHead(FILES.log), to, date);
  const out = {
    [FILES.pkg]: setJsonVersions(atHead(FILES.pkg), FILES.pkg, from, to),
    [FILES.lock]: setJsonVersions(atHead(FILES.lock), FILES.lock, from, to),
    [FILES.log]: log.text,
  };
  // The working tree gets the same edits on top of whatever else is there.
  const worktree = {
    [FILES.pkg]: setJsonVersions(readFileSync(FILES.pkg, 'utf8'), FILES.pkg, from, to),
    [FILES.lock]: setJsonVersions(readFileSync(FILES.lock, 'utf8'), FILES.lock, from, to),
    [FILES.log]: log.text,
  };

  console.log(`${from} → ${to} (${level}${opts.level && opts.level !== probe.level ? `, overriding ${probe.level} from the lines` : ', from the lines'})`);
  console.log(`\n## ${to} — ${date}\n${log.entries.map((l) => l.slice(0, 120)).join('\n')}\n`);
  if (opts.dryRun) {
    console.log('dry run: nothing written');
    return;
  }

  const scratch = mkdtempSync(join(tmpdir(), 'bump-'));
  let commit;
  try {
    const env = { ...process.env, GIT_INDEX_FILE: join(scratch, 'index') };
    git(['read-tree', 'HEAD'], { env });
    for (const [f, text] of Object.entries(out)) {
      const blob = git(['hash-object', '-w', '--stdin'], { input: text }).trim();
      git(['update-index', '--cacheinfo', `100644,${blob},${f}`], { env });
    }
    const tree = git(['write-tree'], { env }).trim();
    const msg = [to, ...(opts.trailers.length ? ['', ...opts.trailers] : [])].join('\n') + '\n';
    commit = git(['commit-tree', tree, '-p', head], { input: msg }).trim();
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
  git(['update-ref', '-m', `bump: ${to}`, 'HEAD', commit, head]); // fails if HEAD moved meanwhile
  // The real index follows HEAD for these three paths; every other staged path is untouched.
  git(['reset', '-q', 'HEAD', '--', ...Object.values(FILES)]);
  for (const [f, text] of Object.entries(worktree)) writeFileSync(f, text);
  git(['tag', '-a', tag, '-m', to]);
  console.log(`committed ${commit.slice(0, 8)} and tagged ${tag} on ${branch}`);

  if (opts.push) {
    git(['push', 'origin', branch, tag], { stdio: 'inherit' });
    console.log(`pushed ${branch} and ${tag}`);
  } else {
    console.log(`not pushed: git push origin ${branch} ${tag}`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main(process.argv.slice(2));
  } catch (e) {
    if (!(e instanceof Refusal)) throw e;
    console.error(`bump: ${e.message}`);
    process.exit(1);
  }
}
