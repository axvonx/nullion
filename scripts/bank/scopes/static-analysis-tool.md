# Scope: Name a static analysis tool
id: static-analysis-tool · by: claude (draft: the owner may veto any line)
source kinds: papers

A program that inspects source or compiled code without running it, to find bugs, style problems, security holes, or proofs of correctness. Covers linters, bug finders, compiler-based analysers, abstract interpreters and model checkers, across languages and platforms, current and historical. Counts a tool by its program or project name, the way people say it.

## Sub-kinds
- linters: ESLint, pylint, flake8, Checkstyle, PMD, golangci-lint
- bug finders: SpotBugs (FindBugs), Infer, Coverity, PVS-Studio, Cppcheck
- compiler-based analysers: Clang Static Analyzer, Clang-Tidy, GCC's -fanalyzer, Roslyn analyzers
- kernel and C checkers: Sparse, Smatch, Coccinelle
- type checkers used as analysers: mypy, Pyright, Flow
- security scanners: Semgrep, CodeQL, Bandit, Brakeman, FlawFinder
- concurrency analysers: RacerD, Clang Thread Safety Analysis, Chord
- abstract interpreters and verifiers: Astrée, Frama-C, Polyspace, CBMC, Facebook Zoncolan

## In
- Tools that analyse code without executing it, including those that read bytecode or compiled binaries (Infer on Java bytecode, SpotBugs).
- Research tools and papers' named systems that experts cite as static analysers (Saturn, Lint, Splint, Lint-style checkers from the 1970s).
- A tool by its project name when that is how people say it (Semgrep, mypy).
- Reverse-engineering suites that analyse a binary without running it: Ghidra, IDA Pro, radare2. (owner, 2026-12-27)

## Out
- Dynamic and runtime tools: Valgrind, AddressSanitizer, ThreadSanitizer, fuzzers, profilers, debuggers, KLEE.
- Compilers and interpreters (gcc, javac, rustc), even with their warning flags.
- Formatters and style-only tools: clang-format, black, prettier, gofmt.
- Coverage and test tools: gcov, JaCoCo, pytest.
- A single rule, check or query (a Semgrep rule, a CodeQL query, a -Wall warning), or a config file (.eslintrc, pylintrc).
- Generic words (linter, scanner) with no tool name, and IDE inspections.

## Examples
- off-by-one: ESLint, pylint, flake8, Checkstyle, PMD
- npe: NullAway, Infer, SpotBugs, Clang Static Analyzer, Pyright
- leak: Smatch, Sparse, Coccinelle, Cppcheck, Splint
- race: RacerD, Clang Thread Safety Analysis, Chord, Locksmith
- heisenbug: Frama-C, Astrée, CBMC, Polyspace, Zoncolan
