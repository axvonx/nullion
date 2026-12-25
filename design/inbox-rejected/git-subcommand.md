# Rejected from the git-subcommand Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- git-credential-cache--daemon (suggested: heisenbug) — Credential helper daemon; scope excludes git-credential-* helpers and it is internal.

## 2026-12-22

- difftool--helper (suggested: heisenbug) — Internal helper script, not a documented porcelain or plumbing command.
- remote-http (suggested: heisenbug) — Remote helper program (git-remote-http), explicitly out of scope.

## 2026-12-23

- merge-octopus (suggested: race) — Internal merge-strategy script, not a documented command in git(1) or git help -a.
- merge-ours (suggested: leak) — Merge strategy name, not a documented command in the git(1) command lists.
- merge-recursive (suggested: race) — Merge strategy name, not a documented command in the git(1) command lists.
- merge-resolve (suggested: heisenbug) — Merge strategy name, not a documented command in the git(1) command lists.
- merge-subtree (suggested: race) — Merge strategy name, not a documented command in the git(1) command lists.
- submodule--helper (suggested: heisenbug) — Undocumented internal helper behind submodule, not in git(1) or git help -a.

## 2026-12-25

- gitk (suggested: npe) — the precision check: gitk is a Tcl/Tk history browser listed in git's Documentation (gitk(1)) but it is not a git subcommand; it is a separate program, not shown in git help -a command lists as a subcommand. Out of scope as a helper/third-party-style program. Tier would be plausible (npe) if accepted.
