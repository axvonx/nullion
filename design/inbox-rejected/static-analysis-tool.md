# Rejected from the static-analysis-tool Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Dockle (suggested: race) — Dockle lints container images; not source/binary code analysis in scope.
- GCC (suggested: leak) — GCC is a compiler; out of scope (its -fanalyzer is separate).
- Ghidra (suggested: race) — Ghidra is a reverse engineering suite/decompiler, not a bug-finding analyser.
- Grype (suggested: race) — Grype scans images for known vulnerable dependencies, not code analysis.
- Hopper (suggested: heisenbug) — Hopper is a disassembler/decompiler, reverse engineering rather than bug-finding.
- IDA Free (suggested: leak) — IDA Free is a disassembler, reverse engineering tool.
- IntelliJ IDEA (suggested: npe) — IDE; inspections out of scope
- PHP-CS-Fixer (suggested: leak) — Primarily a code formatter/style fixer, out of scope
- PyCharm (suggested: race) — IDE; IDE inspections are out of scope.
- PyDev (suggested: heisenbug) — IDE plugin; IDE inspections are out of scope.
- autopep8 (suggested: race) — autopep8 is a formatter, out of scope
- csscomb (suggested: race) — csscomb is a CSS formatter, style-only
- Prettier (suggested: npe) — Code formatter, explicitly out of scope.
- Redex (suggested: heisenbug) — Android bytecode optimizer, not an analyser.
- tidyall (suggested: heisenbug) — tidyall is a code formatter wrapper, style-only.
- AppSec Santa (suggested: heisenbug) — AppSec Santa is a directory/comparison site, not a tool.

## 2026-12-07

- PHP Refactoring Browser (suggested: heisenbug) — Refactoring tool, not an analyser that finds bugs; flagged as deprecated.
- TypeScript (suggested: npe) — TypeScript is a language/compiler, not a static analysis tool by name.
- gawk | gawk --lint (suggested: leak) — gawk is an interpreter; --lint is just a flag.
- gofmt | gofmt -s (suggested: npe) — gofmt is a formatter, out of scope.
- google-java-format (suggested: leak) — google-java-format is a formatter, out of scope.
- mdformat (suggested: heisenbug) — mdformat is a Markdown formatter, out of scope.
- nimfmt (suggested: heisenbug) — nimfmt is a formatter, out of scope.
- php-static-analysis-tools (suggested: heisenbug) — A list of tools, not a tool.

## 2026-12-07

- CodeRush (suggested: heisenbug) — IDE refactoring/inspection plugin; IDE inspections are out of scope.
- OpenRewrite (suggested: race) — Automated refactoring tool, not an analyser for finding bugs.
- Sourcetrail (suggested: leak) — Source code explorer, not a bug-finding analyser.
- rust-analyzer (suggested: leak) — Language server; IDE diagnostics are out of scope.
- PHP Coding Standards Fixer (suggested: leak) — PHP-CS-Fixer is a formatter, excluded.
- cargo-spellcheck (suggested: race) — Spell checker, not code analysis for bugs.
- misspell (suggested: leak) — Spelling corrector, not static analysis.
- vscode-verilog-hdl-support (suggested: race) — IDE extension, out of scope.
- wasm-language-tools (suggested: race) — Language server tooling; IDE feature.
- Code Insight (suggested: race) — Delphi IDE code completion feature.
- Radare2 (suggested: race) — Reverse-engineering framework and disassembler, not primarily a static analysis tool for bugs.
