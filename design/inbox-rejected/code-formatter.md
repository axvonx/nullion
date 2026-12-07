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
