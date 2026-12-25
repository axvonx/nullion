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

## 2026-12-18

- Kubeval (suggested: race) — Validates Kubernetes config manifests, not code
- Malcat (suggested: heisenbug) — Binary reverse-engineering and malware analysis, not bug or vulnerability finding
- Manalyze (suggested: heisenbug) — PE malware triage, not code bug or vulnerability analysis
- Nauz File Detector (suggested: leak) — File type and packer identifier
- OSV-Scanner (suggested: leak) — Dependency vulnerability lookup from lockfiles, not code analysis
- PREfix and PREfast (suggested: race) — Two separate tools combined; each counts on its own
- cargo-deny (suggested: race) — Checks dependency licences and advisories, not code
- chart-testing (suggested: heisenbug) — Helm chart lint and install testing, config not code
- Emerge (suggested: heisenbug) — Code structure visualiser and metrics, not a bug finder
- Jedi (suggested: race) — Python autocompletion library for IDEs
- kubeconform (suggested: heisenbug) — Validates Kubernetes manifests, config not code
- mbake (suggested: race) — Primarily a Makefile formatter
- pyupgrade (suggested: leak) — pyupgrade rewrites code syntax; a refactoring tool, not an analyser.
- Rector (suggested: race) — Automated PHP refactoring and upgrade tool
- Scorecard (suggested: race) — Rates repository security practices, not code
- CMetrics ⚠️ (suggested: heisenbug) — Code metrics only, no bug finding
- Foundeo (suggested: heisenbug) — Vendor name; its ColdFusion scanner product is Fixinator
- MemBrowse (suggested: heisenbug) — Firmware memory-footprint reporting, not bug or style finding
- Mobb (suggested: heisenbug) — Auto-fixes other scanners' findings; not an analyser itself
- ObjectCenter (suggested: heisenbug) — C/C++ development environment with runtime error checking
- Sentar (suggested: heisenbug) — Vendor name, not a tool name
- Closure Compiler | Google's Closure Compiler (suggested: leak) — JavaScript compiler/optimiser; compilers are out of scope
- cpp-linter-action (suggested: race) — GitHub Action wrapping clang-tidy and clang-format; not an analyser
- Binary Ninja (suggested: leak) — Disassembler and reverse-engineering platform, not a bug finder

## 2026-12-22

- Dafny (suggested: race) — Verification-aware programming language, not a tool that analyses existing code.

## 2026-12-22

- Black (suggested: npe) — Black is a formatter; out of scope
- Bytebase (suggested: heisenbug) — Database DevOps platform; SQL review is only one feature
- CSS Stats (suggested: race) — CSS statistics visualiser, not a bug or style checker
- Cloud (IaC) Security for JetBrains IDEs (suggested: heisenbug) — IDE plugin title; IDE inspections are out of scope
- Code-Graph-RAG (suggested: heisenbug) — RAG code-graph query tool, not a bug-finding analyser
- CodeDepends (suggested: heisenbug) — R code dependency analyser; does not find bugs, style or security issues
- Codemodder (suggested: heisenbug) — Codemod framework applying fixes, not an analyser itself
- DesignPatternDetector (suggested: heisenbug) — Detects design patterns, not bugs, style or security problems
- Diffblue (suggested: race) — Unit test generation tool; test tools are out of scope
- ERB::Formatter (suggested: heisenbug) — ERB formatter; formatters are out of scope
- Freeplane Code Explorer (suggested: heisenbug) — Code visualisation and exploration tool, not a bug finder
- HTML Tidy (suggested: leak) — HTML Tidy is mainly a markup cleaner/formatter, not a bug finder.
- HasMySecretLeaked (suggested: race) — HasMySecretLeaked checks leaked secrets via a service, not code analysis.
- JEB Decompiler (suggested: heisenbug) — Decompiler and reverse-engineering tool, not a bug finder
- KLEE (suggested: race) — KLEE is symbolic execution, explicitly excluded as dynamic.
- Manticore (suggested: race) — Symbolic execution engine, like KLEE, which is out of scope
- Pakala (suggested: heisenbug) — EVM symbolic execution that confirms exploits by running them
- Pixee (suggested: heisenbug) — Automated code-fix service that consumes other scanners' results
- PullRequest (suggested: heisenbug) — Human code review service, not an analysis program
- Qualys Container Security (suggested: race) — Container security product; scans images, not source static analysis.
- reviewdog (suggested: leak) — Posts other linters' results to code review; not an analyser.
- Rubrowser (suggested: race) — Visualises Ruby dependencies; does not find problems.
- Rust Language Server (suggested: leak) — Language server; IDE support, not a static analyser per se.
- RustViz (suggested: heisenbug) — RustViz is a visualisation tool for ownership, not an analyser.
- SwiftFormat (suggested: leak) — SwiftFormat is a formatter; out of scope.
- TeXLab (suggested: race) — TeXLab is a LaTeX language server.
- TypeScript Call Graph (suggested: race) — Call graph visualiser, not bug-finding analyser.
- Undebt (suggested: heisenbug) — Yelp's pattern-based refactoring tool; not an analyser.
- Unibeautify (suggested: heisenbug) — Code formatter/beautifier, out of scope.
- Upsource (suggested: leak) — Code review platform; its analysis is IDE inspections.
- Vetur (suggested: race) — Vue language tooling extension, not a static analyser.
- Anchore (suggested: leak) — Scans container image packages; does not analyse code.
- android-lint-summary (suggested: leak) — Summarises Android Lint reports; not an analyser.
- binbloom (suggested: heisenbug) — Finds firmware base addresses; not a bug finder.
- cargo-inspect (suggested: heisenbug) — Shows Rust macro expansion; inspection aid, not a checker.
- codeburner (suggested: heisenbug) — Manages and aggregates other security scanners.
- Dagda (suggested: heisenbug) — Docker image vulnerability and malware scanner; does not analyse code.
- dotnet-format (suggested: leak) — Code formatter, out of scope.
- effective_dart (suggested: heisenbug) — Dart lint ruleset package, which is a config, not a tool.
- include-gardener (suggested: heisenbug) — Include dependency graph generator, not a bug or style finder
- kmdr (suggested: heisenbug) — Shell command explainer, not a code analyser
- linter-rust (suggested: leak) — Atom editor plugin wrapping rustc/clippy; IDE integration
- McSema (suggested: heisenbug) — Binary-to-LLVM lifter, not an analyser itself
- mdsf (suggested: heisenbug) — Primarily a formatter for code blocks in markdown
- misspell-fixer (suggested: heisenbug) — misspell-fixer fixes typos; not static analysis of bugs.
- phpdoc-to-typehint (suggested: race) — Refactoring/conversion tool, not an analyser
- phploc (suggested: leak) — Code size metrics tool, not bug, style or security finding
- pip-audit (suggested: leak) — Dependency vulnerability audit, does not analyse source code
- promformat (suggested: heisenbug) — Formatter for Prometheus files; style-only formatting.
- rustfix (suggested: heisenbug) — Applies compiler suggestions; a fixer, not an analyser
- styler (suggested: race) — styler is an R code formatter.
- tslint-clean-code (suggested: heisenbug) — TSLint rule set, not a standalone tool
- tslint-microsoft-contrib (suggested: heisenbug) — TSLint rule set, not a standalone tool
- Zydis (suggested: heisenbug) — Zydis is an x86 disassembler library, not an analyser of bugs.

## 2026-12-23, taken out of play by accepted-audit.py

- ALE | Asynchronous Lint Engine — Vim plugin that runs other linters; an editor integration, not an analyser
- Herbie — Floating-point expression rewriter using input sampling, not a static bug finder
- WhiteHat Sentinel | WhiteHat Application Security Platform — WhiteHat Sentinel is mainly dynamic web scanning; the static product is Sentinel Source

## 2026-12-25

- GitGuardian (suggested: leak) — the precision check: GitGuardian is a secrets detection service (scans repos for leaked credentials); listed by NIST, but it is mostly a secret scanner, borderline; accepted as security scanner only loosely. Marked false as not code bug/vulnerability analysis proper.
- cqmetrics ⚠️ (suggested: race) — the precision check: Name has a warning emoji appended, a variant of the listing text; cqmetrics itself is a code-quality metrics tool, not a bug finder, so not a clear fit.
- stc ⚠️ (suggested: heisenbug) — the precision check: The name includes a warning emoji, a list-formatting artifact from the analysis-tools-dev page. 'stc' is a short abbreviation (3 characters) and a not-clearly-identified tool, so it is not a verifiable named static analyser. Reject.
