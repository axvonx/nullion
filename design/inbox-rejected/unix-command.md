# Rejected from the unix-command Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-11-30

- alias (suggested: npe) — Scope explicitly lists alias as an out-of-scope builtin.
- cc (suggested: npe) — cc is a compiler, excluded by scope.
- cron (suggested: npe) — cron is a daemon, excluded by scope.
- unalias (suggested: leak) — Builtin like alias, which the scope excludes.

## 2026-12-07

- Bash (suggested: off-by-one) — Bash is a shell interpreter, out of scope.

## 2026-12-07

- BusyBox (suggested: leak) — Multi-call toolset/project, not a single-job command.
- Toybox (suggested: heisenbug) — Multi-call toolset/project, not a single-job command.
- GCC (suggested: npe) — Compiler, excluded by scope.
- GDB (suggested: leak) — Debugger, third-party tool outside standard toolsets.
- GNU Archimedes (suggested: heisenbug) — GNU software project, not a Unix command.
- GNU Electric (suggested: heisenbug) — GNU software project, not a Unix command.
- GNU Emacs (suggested: npe) — Third-party editor, outside standard toolsets.
- GnuPG | GNU Privacy Guard (suggested: race) — Third-party package; command is gpg, not this name.
- PWB shell (suggested: race) — Shell, an interpreter, excluded by scope.
- Thompson shell (suggested: race) — Shell, an interpreter, excluded by scope.
- true and false (suggested: npe) — Two commands in one phrase; true and false are separate answers.

## 2026-12-18

- type (suggested: npe) — Builtin; only generic exec wrappers like macOS /usr/bin/cd, same class as excluded cd
- umask (suggested: leak) — Shell builtin; standalone copies are only generic wrappers, like the excluded cd
- bg (suggested: leak) — Job-control builtin; only generic wrapper scripts exist, same class as cd
- fg (suggested: leak) — Job-control builtin; only generic wrapper scripts exist, same class as cd
- wait (suggested: leak) — Shell builtin; standalone copies are generic wrappers only, like cd
- fc (suggested: race) — History builtin; standalone copies are generic wrappers only, like cd
- getopts (suggested: race) — Shell builtin; standalone copies are generic wrappers only, like cd
- jobs (suggested: npe) — Job-control builtin; only generic wrapper scripts exist, same class as cd
- ulimit (suggested: leak) — Shell builtin; standalone copies are generic wrappers only, like cd
- unalias | Delete Aliases (suggested: leak) — Companion of the excluded alias builtin; same class, no real standalone program
