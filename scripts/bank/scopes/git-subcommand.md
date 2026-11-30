# Scope: Name a git subcommand
id: git-subcommand · by: claude (draft: the owner may veto any line)

A command that git documents as one of its own porcelain (user-facing) or plumbing (low-level) commands, in the git(1) reference and as listed by `git help -a`. Answers are named by their bare subcommand name (commit, cat-file), not by a full command line or an option. Scope covers the current command set and the names git's documentation uses for it, with no third-party tools, hooks, config keys or helper programs.

## Sub-kinds
- porcelain: user-facing high-level commands such as commit, rebase, bisect, stash, worktree, plus ancillary ones like shortlog and blame.
- plumbing manipulators: low-level commands that change the index, object store or working tree, such as update-index, hash-object, rerere and stripspace.
- plumbing interrogators: read-only low-level commands that query repository data, such as cat-file, rev-parse, for-each-ref, ls-files and check-ignore.
- plumbing transfer: low-level commands that move data between repositories, such as upload-pack, receive-pack, send-pack and fetch-pack.

## In
- Any command in git's documented porcelain or plumbing lists, as shown by `git help -a` and the git(1) reference.
- Its bare name as git and its docs write it, such as rebase, not git-rebase or "git rebase".

## Out
- Helper programs git runs itself: git-remote-https, git-remote-ext, and the git-credential-* credential helpers.
- Server programs: git-daemon, git-shell and git-http-backend.
- Third-party tools and extensions: git-lfs, git-filter-repo, hub, lazygit and tig.
- Hooks, config keys, environment variables and aliases: pre-commit, core.autocrlf, GIT_DIR and any alias a user defines.
- Options and flags of a command, such as --amend or --force.

## Examples
- off-by-one: log, show, stash, bisect
- npe: cat-file, rev-parse, worktree, submodule
- leak: fast-import, pack-objects, index-pack, unpack-objects
- race: gc, repack, maintenance, fetch
- heisenbug: update-index, receive-pack, upload-pack
