# Source audit: static-analysis-tool (Name a static analysis tool)

Status draft, 112 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## linters · ~26 in bank · 10 verified missing

Missing: Ruff, stylelint, ktlint, SwiftLint, TSLint, HLint, markdownlint, yamllint, Credo, Pylama

- ~ local `src/awesome-javascript`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: README
- ~ local `refs/awesome`: 10 entries, 0 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: fffaraz awesome cpp.md.source, akullpp awesome java.md.source, avelino awesome go.md.source, fffaraz awesome cpp, quozd awesome dotnet, quozd awesome dotnet.md.source, avelino awesome go, ziadoz awesome php, ziadoz awesome php.md.source, akullpp awesome java
- ✓ wiki `Category:Static program analysis tools`: 75 entries, 55 already in the bank, 20 new. New: .NET Reflector, AbsInt, Automated code review, Clang, Cscope, DMS Software Reengineering Toolkit, Daikon, Fluid Attacks, GrammaTech, Hermes

## security scanners · ~22 in bank · 10 verified missing

Missing: Snyk Code, FlowDroid, Gitleaks, TruffleHog, Checkov, Find Security Bugs, njsscan, Horusec, Bearer, tfsec

- ~ github `semgrep/semgrep-rules python`: 23 entries, 0 already in the bank, 23 new (shares almost nothing with the bank: probably not a list of this category). New: airflow, attr, aws lambda, bokeh, boto3, click, correctness, cryptography, distributed, django
- ✓ local `refs/attack-enterprise.json`: a file (55277605 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ wiki `Category:Computer security software`: 894 entries, 5 already in the bank, 889 new. New: .onion, .tor, 1Password, 360 Total Security, @stake, ACARM ng, ACE Encrypt, ACF2, AOL Active Virus Shield, APT

## abstract interpreters and verifiers · ~17 in bank · 10 verified missing

Missing: Dafny, SPARK, Why3, Boogie, Viper, ESBMC, SeaHorn, Goblint, Ultimate Automizer, Crux

- ✓ wiki `Category:Formal methods tools`: 57 entries, 9 already in the bank, 48 new. New: Alloy, Alt Ergo, B Method, CARINE, CPN AMI, Chaff algorithm, Conflict driven clause learning, Construction and Analysis of Distributed Processes, Cooperating Validity Checker, CoreASM
- ~ github `dafny-lang/dafny Source`: 26 entries, 0 already in the bank, 26 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Dafny). New: AutoExtern, AutoExtern, Dafny, Dafny, DafnyBenchmarkingPlugin, DafnyCore, DafnyCore, DafnyDriver, DafnyDriver, DafnyLanguageServer
- ~ wiki `Category:Model checkers`: 16 entries, 2 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: Construction and Analysis of Distributed Processes, FDR, Kim Guldstrand Larsen, Libdmc, MCRL2, NuSMV, PAT, PRISM model checker, Promela, Romeo Model Checker

## type checkers used as analysers · ~8 in bank · 7 verified missing

Missing: Pyre, Sorbet, Psalm, PHPStan, TypeScript compiler, Hack, Typed Racket

- ~ github `python/mypy mypy`: 123 entries, 1 already in the bank, 122 new (shares almost nothing with the bank: probably not a list of this category). New: init, main, api, applytype, argmap, binder, bogus type, build, build worker, cache
- ~ github `sorbet/sorbet rbi`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Sorbet). New: BUILD, core, gems, procs, sorbet, stdlib, tools
- ✓ wiki `Category:Static program analysis tools`: 75 entries, 55 already in the bank, 20 new. New: .NET Reflector, AbsInt, Automated code review, Clang, Cscope, DMS Software Reengineering Toolkit, Daikon, Fluid Attacks, GrammaTech, Hermes

## bug finders · ~20 in bank · 5 verified missing

Missing: Error Prone, Android Lint, Codacy, DeepSource, Scan-build

- ✓ wiki `Category:Static program analysis tools`: 75 entries, 55 already in the bank, 20 new. New: .NET Reflector, AbsInt, Automated code review, Clang, Cscope, DMS Software Reengineering Toolkit, Daikon, Fluid Attacks, GrammaTech, Hermes
- ✗ local `kernel/linux-src/scripts/clang-tools`: no such path under ~/nullion-corpora
- ✗ local `src/llvm/clang/lib/StaticAnalyzer`: no such path under ~/nullion-corpora

## kernel and C checkers · ~12 in bank · 5 verified missing

Missing: CodeChecker, OCLint, LDRA Testbed, Goanna, Axivion Suite

- ~ local `kernel/linux-src scripts/coccinelle`: 25 entries, 0 already in the bank, 25 new (shares almost nothing with the bank: probably not a list of this category). New: init, crypto, Documentation, usr, tools, net, drivers, security, include, rust
- ~ local `kernel/linux-src scripts/clang-tools`: 25 entries, 0 already in the bank, 25 new (shares almost nothing with the bank: probably not a list of this category). New: init, crypto, Documentation, usr, tools, net, drivers, security, include, rust
- ✓ wiki `Category:Static program analysis tools`: 75 entries, 55 already in the bank, 20 new. New: .NET Reflector, AbsInt, Automated code review, Clang, Cscope, DMS Software Reengineering Toolkit, Daikon, Fluid Attacks, GrammaTech, Hermes

## concurrency analysers · ~5 in bank · 4 verified missing

Missing: Java PathFinder, Go vet, CSeq, Gobra

- ~ wiki `Category:Concurrency control`: 175 entries, 0 already in the bank, 175 new (shares almost nothing with the bank: probably not a list of this category). New: ACID, Advanced Synchronization Facility, Array Based Queuing Locks, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data
- ✓ local `refs/wikipedia-lists/Lock_(computer_science).json`: a file (35223 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ github `golang/tools go/analysis/passes`: 57 entries, 0 already in the bank, 57 new (shares almost nothing with the bank: probably not a list of this category). New: README, appends, asmdecl, assign, atomic, atomicalign, bools, buildssa, buildtag, cgocall

## compiler-based analysers · ~8 in bank · 3 verified missing

Missing: Error Prone, Scan-build, Pyflakes

- ~ local `src/rust src/tools/clippy`: 25 entries, 0 already in the bank, 25 new (shares almost nothing with the bank: probably not a list of this category). New: rust bors, CODE OF CONDUCT, Cargo, LICENSE APACHE, REUSE, typos, RELEASES, rustfmt, triagebot, configure
- ~ local `src/llvm clang/lib/StaticAnalyzer`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: CODE OF CONDUCT, pyproject, llvm, README, CONTRIBUTING, LICENSE, SECURITY
- ~ local `kernel/linux-src scripts/clang-tools`: 25 entries, 0 already in the bank, 25 new (shares almost nothing with the bank: probably not a list of this category). New: init, crypto, Documentation, usr, tools, net, drivers, security, include, rust
