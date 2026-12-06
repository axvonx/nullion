# Scope: Name an npm command
id: npm-command · by: claude (draft: the owner may veto any line)

A subcommand of the npm command-line tool, current or removed, such as install, run, init, publish, ci or audit. A guess is normalised before judging. The "npm " prefix, flags and arguments are dropped, and an alias maps to its canonical subcommand. So "npm run build", "run" and "npm run" are all run, and "npm install -g" and "npm i" are both install. The test is whether the word is a subcommand in the npm CLI docs index or in an older npm release. It is not whether the tool is related to npm.

## Sub-kinds
- install and dependency management: install (i, add), ci, uninstall (rm, remove), update (up), link, dedupe, prune, rebuild, install-test, install-ci-test
- running code: run (run-script), start, stop, restart, test (t), exec, explore
- project setup and metadata: init, pkg, version, edit, root, prefix
- registry and publishing: publish, unpublish, deprecate, undeprecate, dist-tag, pack, access, owner, star, unstar, team, org
- account and auth: login (adduser), logout, whoami, token, profile
- inspection and lookup: list (ls, ll, la), outdated, view, search, explain (why), query, diff, docs, repo, bugs, fund, ping
- security and health: audit, doctor, sbom
- configuration and cache: config, get, set, cache, completion, help, help-search
- removed and joke commands: xmas, set-script, bin, hook (npm versions that dropped them still count)

## In
- Any subcommand in the npm docs index, current or removed, including start, update, list/ls, uninstall and outdated.
- Aliases, normalised to the canonical subcommand: i, in, add and isntall (install), rm and remove (uninstall), up (update), ls (list), t (test), cit (install-ci-test).
- The "npm " prefix, and a subcommand typed with flags or arguments (npm install -g, npm run build, npm config set), normalised to the bare subcommand.
- exec, because it is a built-in npm subcommand even though it is similar to npx.
- Joke or removed commands such as xmas, and unpublish, which is still a real command.

## Out
- npx: a separate binary shipped with npm, not an npm subcommand. The Accepts line excludes it, so judges must not accept it. Its npm equivalent is exec.
- Other tools' commands (yarn add, pnpm install, bun install), even where the word matches an npm subcommand. Without the npm context, only the bare word can be judged.
- Script names that a package defines in package.json (build, lint, dev, serve). The command is run, not the script.
- Lifecycle hooks: prestart, postinstall, prepublish, prepare, preinstall.
- npm packages (express, lodash, npm-check).
- Flags and config keys on their own (--save-dev, --global, registry, save-exact).
- "npm" alone, and the names of npm files (package.json, package-lock.json, .npmrc).

## Examples
- off-by-one: install, run, test, start, init
- npe: publish, update, list, uninstall, audit
- leak: outdated, link, login, config, cache
- race: dedupe, prune, rebuild, pack, dist-tag
- heisenbug: xmas, set-script, undeprecate, sbom, find-dupes
