# Rejected from the code-formatter Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Caddy (suggested: race) — Caddy is a web server, not a formatter.
- Cedar | cedar:format (suggested: race) — Cedar is a policy language, not a formatter.
- conform.nvim (suggested: leak) — conform.nvim is a plugin runner, not itself a formatter.
- dotenv-linter fix (suggested: heisenbug) — Linter autofix invocation, which scope excludes.
- gleam format (suggested: race) — gleam format is a subcommand invocation, which the scope excludes.
- golangci-lint fmt (suggested: heisenbug) — golangci-lint fmt is a subcommand of a linter.
- just --fmt (suggested: leak) — just --fmt is a flag invocation, not a named tool.
- mix format (suggested: leak) — mix format is a subcommand invocation.
- mojo format (suggested: race) — mojo format is a subcommand invocation.
- muon fmt (suggested: leak) — muon fmt is a subcommand invocation.
- nickel format (suggested: leak) — nickel format is a subcommand invocation.
- Nomad (suggested: leak) — Nomad is a scheduler; only its fmt subcommand formats.
- nomad fmt (suggested: leak) — nomad fmt is a subcommand invocation.
- OPA (suggested: leak) — OPA is the policy engine, not a formatter by name.
- opa fmt (suggested: leak) — opa fmt is a subcommand invocation.
- RuboCop (suggested: leak) — RuboCop is a linter; autocorrect is explicitly excluded.
- semistandard (suggested: race) — semistandard is a linter with autofix.
- StandardJS | standard (suggested: race) — StandardJS is a linter with autofix.
- StandardRB (suggested: race) — StandardRB is a RuboCop-based linter with autofix.
- Terragrunt (suggested: heisenbug) — Terragrunt is an orchestration wrapper, not a formatter.
- ts-standard (suggested: heisenbug) — ts-standard is a TypeScript linter with autofix.
- zig fmt (suggested: leak) — zig fmt is a subcommand invocation, excluded by scope.
- auto-optional (suggested: heisenbug) — auto-optional adds Optional type hints; it's a code transformer, not a layout formatter.
- autotransform (suggested: heisenbug) — autotransform is a general code-change framework, not a layout formatter.
- gray (suggested: heisenbug) — gray is a Black fork but is more a fork with different style; unsure of status.
- mh_lint (suggested: heisenbug) — mh_lint is MISS_HIT's linter, which only reports.
- ssort (suggested: heisenbug) — ssort sorts statements, not a layout formatter.
- tclint (suggested: heisenbug) — tclint is a Tcl linter.
- tlint (suggested: heisenbug) — tlint is a Laravel/PHP linter.
- tlint:format (suggested: heisenbug) — tlint:format is a subcommand of a linter.

## 2026-12-07

- packer fmt (suggested: leak) — Subcommand invocation, excluded by scope.
- pkl format (suggested: heisenbug) — Subcommand invocation, excluded by scope.
- Prisma (suggested: leak) — ORM/toolkit, not a formatter by name.
- prisma format (suggested: race) — Subcommand invocation, excluded by scope.
- pymarkdownlnt (suggested: heisenbug) — Markdown linter; linters with fix are out.
- rustywind (suggested: race) — rustywind sorts Tailwind classes only; not a layout formatter.
- Fortitude | fortitude:check:fix:unsafe (suggested: heisenbug) — Fortitude is a Fortran linter; the listed string is an autofix invocation.

## 2026-12-07

- Duster fix (suggested: heisenbug) — Single invocation of Duster, not a separate tool.
- Grain (suggested: race) — Names the Grain language, not its formatter.
- Inko (suggested: race) — Names the Inko language, not its formatter.
- JSONA (suggested: heisenbug) — JSONA is a language or tool, not clearly a formatter.
- KCL (suggested: race) — KCL is a configuration language, not a formatter.
- Nickel (suggested: leak) — Names the Nickel language, not its formatter.
- kwonly-transformer (suggested: heisenbug) — Transforms code to keyword-only arguments; not a layout formatter.
- nbQA (suggested: race) — Runs other tools on notebooks; a wrapper, not a formatter.

## 2026-12-18

- Atlas fmt (suggested: heisenbug) — Atlas CLI subcommand; scope excludes subcommands
- bicep format (suggested: heisenbug) — Bicep CLI subcommand; scope excludes subcommands
- caddy fmt (suggested: race) — Caddy subcommand; scope excludes subcommands
- CodeQL query format (suggested: heisenbug) — CodeQL CLI subcommand; scope excludes subcommands
- crystal tool format | crystal:format (suggested: race) — Crystal compiler subcommand; scope excludes subcommands
- cue fmt (suggested: race) — CUE CLI subcommand; scope excludes subcommands
- d2 fmt (suggested: race) — D2 CLI subcommand; scope excludes subcommands
- dhall format (suggested: race) — Dhall CLI subcommand; scope excludes subcommands
- dune fmt (suggested: race) — Dune build-system subcommand; scope excludes subcommands
- dune format-dune-file (suggested: heisenbug) — Dune build-system subcommand; scope excludes subcommands
- Duster (suggested: heisenbug) — Laravel wrapper that runs linters and fixers, not itself a formatter
- forge fmt (suggested: heisenbug) — Foundry forge subcommand; scope excludes subcommands
- futhark fmt (suggested: heisenbug) — Futhark compiler subcommand; scope excludes subcommands
- Joker (suggested: race) — Clojure interpreter and linter; formatting is only a mode
- muon (suggested: leak) — Meson build implementation; fmt is only a subcommand
- npm-groovy-lint (suggested: heisenbug) — Linter with autofix; scope counts these as linters
- sqlparse | python-sqlparse (suggested: race) — Python parsing library; its format function is a library call
- raco fmt (suggested: race) — raco subcommand invocation; scope excludes subcommands
- ReScript format (suggested: race) — ReScript CLI subcommand; scope excludes subcommands
- roc fmt (suggested: race) — Roc compiler subcommand; scope excludes subcommands.
- rune fmt (suggested: heisenbug) — Rune subcommand; scope excludes subcommands.
- Terraform (suggested: leak) — Infrastructure tool, not a formatter; only its fmt subcommand formats.
- TypeSpec | tsp (suggested: heisenbug) — A language; its formatter is the tsp format subcommand.
- uiua fmt (suggested: heisenbug) — Uiua subcommand; scope excludes subcommands.
- v fmt (suggested: heisenbug) — V subcommand; scope excludes subcommands.
- veryl fmt (suggested: heisenbug) — Veryl subcommand; scope excludes subcommands.
- PSScriptAnalyzer (suggested: race) — PSScriptAnalyzer is a PowerShell linter, though it has a formatting mode; primarily a checker.
- jupyterlab-code-formatter (suggested: race) — A JupyterLab extension wrapping formatters, not a formatter itself.
- format-all-the-code | lassik / emacs-format-all-the-code (suggested: leak) — An Emacs package that runs other formatters; a wrapper, not a formatter itself.

## 2026-12-22

- dcm:format (suggested: heisenbug) — Subcommand of DCM (Dart Code Metrics), not a standalone formatter
- Lindent (suggested: heisenbug) — Lindent is a shell script wrapping indent with kernel options, not a separate formatter.

## 2026-12-23

- CodeRush (suggested: race) — Refactoring/productivity IDE plugin, not a formatter.
- ReSharper (suggested: race) — Broad refactoring and analysis product; the formatter is only a feature
- dbForge SQL Complete (suggested: leak) — Code-completion add-in; SQL formatting is only one feature
- perfectionist (suggested: race) — PostCSS perfectionist is a CSS beautifier but obscure; ambiguous name.

## 2026-12-24

- Tidy.pl (suggested: heisenbug) — Garbled name: AutoIt's formatter is Tidy.exe, not Tidy.pl.

## 2026-12-25

- rumdl (suggested: heisenbug) — the precision check: rumdl is primarily a Markdown linter, though it has a fmt mode and appears in formatter lists. The scope excludes linters with autofix, so I judge it not a formatter.
- XML Indent (suggested: heisenbug) — the precision check: 'XML Indent' reads as a generic description rather than a clearly named tool, even though it appears on the awesome-code-formatters list. It is probably the generic name of a plugin or feature, so I reject it.
- @prettier/plugin-php (suggested: leak) — the precision check: A plugin for Prettier (PHP support), not a standalone formatter; an alias/binding of Prettier. Evidence is only a model's memory.
- dotnet format (suggested: leak) — the precision check: A subcommand of the dotnet CLI, which the scope spec excludes (like cargo fmt, go fmt).
- prettier-plugin-solidity (suggested: heisenbug) — the precision check: A Prettier plugin adding Solidity support; it runs inside Prettier, so it is a binding of Prettier rather than its own kind. No source evidence.
- SQL Pretty Printer (suggested: leak) — the precision check: Generic descriptive phrase for many tools; it is not a single named formatter. The 'sqlpp' alias is not confirmed. The source line is empty ('None').
