# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: static analysis, linter, static analyzer, static checker.

## static-analysis-tool

77 candidates; 56 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Lint | 1 | 3 | 31 | 0.91 | off-by-one | counts | npe | — |
| Coverity | 1 | 2 | 96 | 0.85 | npe | counts | npe | — |
| Infer | 0 | 30 | 202 | 0.80 | npe | counts | npe | — |
| SonarQube | 0 | 4 | 24 | 0.73 | npe | counts | npe | — |
| PMD | 0 | 5 | 14 | 0.71 | npe | counts | off-by-one | — |
| Sparse | 2 | 1 | 20 | 0.71 | womm | pin | leak | — |
| Soot ⚠ counts said npe | 0 | 4 | 11 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| Frama-C ⚠ counts said npe | 0 | 4 | 10 | 0.64 | heisenbug | judge (override) | heisenbug | — |
| Clang Static Analyzer | 0 | 8 | 6 | 0.62 | npe | judge | npe | — |
| Astrée | 0 | 4 | 5 | 0.57 | heisenbug | judge | heisenbug | — |
| FindBugs | 0 | 1 | 8 | 0.41 | npe | judge | npe | — |
| Checkstyle | 0 | 1 | 7 | 0.39 | off-by-one | judge | off-by-one | — |
| ESLint | 0 | 2 | 2 | 0.37 | off-by-one | judge | off-by-one | — |
| Semgrep | 0 | 0 | 12 | 0.30 | race | counts | leak | — |
| Pylint ⚠ counts said race | 0 | 0 | 11 | 0.29 | off-by-one | judge (override) | off-by-one | — |
| Fluctuat | 0 | 1 | 2 | 0.28 | bitflip | pin | heisenbug | — |
| ThreadSafe | 0 | 1 | 1 | 0.23 | race | judge | race | — |
| Cppcheck | 0 | 0 | 6 | 0.22 | leak | judge | leak | — |
| Coccinelle | 1 | 0 | 0 | 0.20 | womm | pin | leak | — |
| CodeScene | 0 | 0 | 4 | 0.19 | heisenbug | judge | heisenbug | — |
| BLAST | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| flawfinder | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Fortify | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Splint | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| PC-Lint ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| C Bounded Model Checker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CPAchecker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Polyspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Helix QAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CodePeer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ECLAIR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MALPAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parasoft C/C++test ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jtest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JSHint ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| JSLint ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| StyleCop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FxCop ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cpplint ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Liquid Haskell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yasca ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bauhaus Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConQAT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VeriFlux ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SofCheck Inspector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PVS-Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| zizmor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shellcheck ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| hadolint ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| staticcheck ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| golangci-lint ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| govulncheck ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| arduino-lint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| checkmake ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| clazy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Biome ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rumdl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ryl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vala-lint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CodeSonar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Klocwork ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ESC/Java ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cflow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Veracode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Checkmarx ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| coala ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qodana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NDepend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CppDepend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JArchitect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Perl::Critic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RIPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| deptry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| guarddog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EmmyLua Analyzer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ast-grep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kondo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Pylint (counts said race, now off-by-one), Frama-C (counts said npe, now heisenbug), Soot (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## static-analysis-tool
_Name a static analysis tool_

Works on my machine:
- [ ] Sparse
- [ ] Coccinelle
- [ ] Splint
- [ ] other: 

Bit Flip:
- [ ] Liquid Haskell
- [ ] Fluctuat
- [ ] Yasca
- [ ] MALPAS
- [ ] ECLAIR
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 29 |
| harvest | done | 14 |
| filter | done | 138 |
| compare | done | 0 |
| escalate | done | 45 |
| merge | done | 8 |
| obvious | done | 28 |
| recall | failed | 74 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 13/20 also have an acceptable tier. Not members: VeriFlux (I am not confident this static analyser exists under this name, so membership fails the unsure-means-false rule. The tier would fit a verifier if it were real.).

## Pipeline report

Generated 2026-11-28 21:38 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/static-analysis-tool.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Fluctuat; Sparse, Coccinelle, Splint): the owner vets them
- scripts/bank/obvious-draft/static-analysis-tool.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 76, pass B kept 65 of 815 harvested lines |
| obvious coverage | PASS | 25/25 obvious answers accepted |
| head recall | PASS | 58/59 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: GCC -fanalyzer (design/recall/static-analysis-tool-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 42/112 answers have a verified link (38%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 13/20 with acceptable tier |
| answer count | PASS | 112 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 7 | 7 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 18 | 18 |
| Memory leak | 24 | 24 |
| Race condition | 15 | 15 |
| Heisenbug | 44 | 44 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## static-analysis-tool
_Name a static analysis tool_

Works on my machine:
- [ ] Sparse
- [ ] Coccinelle
- [ ] Splint
- [ ] other: 

Bit Flip:
- [ ] Liquid Haskell
- [ ] Fluctuat
- [ ] Yasca
- [ ] MALPAS
- [ ] ECLAIR
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 29 |
| harvest | done | 14 |
| filter | done | 138 |
| compare | done | 0 |
| escalate | done | 45 |
| merge | done | 8 |
| obvious | done | 28 |
| recall | done | 9 |
| dupes | done | 0 |
| links | done | 39 |
| precision | done | 26 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:14 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): GCC -fanalyzer.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/static-analysis-tool.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:17 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): pycodestyle, Snyk Code, SPARK.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/static-analysis-tool.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:11 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (264): CoffeeLint, Active Record Doctor, Android Lint, AppScan, Application Inspector, ArchUnit, ArchUnitNET, Axivion Bauhaus Suite, BOON, Bearer, Better Code Hub, BinSkim, Bootlint, CPD, CQual, CScout, Checkmarx CxSAST, Codacy, Code Climate, Code Pathfinder, CodeFactor, CodeNarc, CodeScan, CodeSecure, CodeThreat, Codiga, Credential Digger, D-scanner, DeepScan, DeepSource, DefenseCode ThunderScan, DelphiLint, DerScanner, Designite, DevSkim, Dlint, Doop, DrNim, ERB Lint, ESBMC, ESC/Java2, Embold, Enlightn, Error Prone, FSharpLint, Fasterer, FindSecBugs, FixInsight, FlowDroid, Fluid Attacks, Fortitude, GitLab SAST, Goblint, Goodcheck, Graudit, HCL AppScan Source, HLint, HP Code Advisor, HTML-Validate, HTMLHint, Haxe Checkstyle, Imagix 4D, JBMC, JET.jl, JFrog SAST, Jlint, Kiuwan, KubeLinter, LDRA, LGTM, LiSA, MOPSA, MegaLinter, gometalinter, MythX, .NET Analyzers, Nagelfar, NodeJsScan, Nu Html Checker, Oversecured, PC-lint Plus, PHP Architecture Tester, PHP Insights, PHPArkitect, PHPMD, PHPQA, PHPStan, PHP_CodeSniffer, Parfait, Pascal Analyzer, PhASAR, PHP Inspections, PhpMetrics, Progpilot, Pronto, Psalm, Puma Scan, Putout, Pyre, Qwiet AI, Regal, Roslyn Security Guard, Roslynator, rpmlint, Rudra, SLAM, SPARK Examiner, SQLFluff, SVF, Saikuro, Sider, Skylos, Snyk, SonarDelphi, Sorbet, SourceMeter, Sparrow, Spectral, Spoon, Squale, Standard Ruby, Steampunk Spotter, Steep, Stylelint, Super-Linter, Svace, SwiftLint, Symfony Insight, TBmisra, TangleGuard, Teamscale, TrustInSoft Analyzer, typescript-eslint, Understand, VeriFast, go vet, WALA, WAP, WartRemover, Weeder, Wotan, Xanitizer, Xygeni, abapOpenChecks, abaplint, actionlint, aligncheck, Ameba, ansible-lint, autoflake, awesome-lint, bashate, bodyclose, cargo-geiger, cfn-lint, Checkov, CodeChecker, Cookstyle, Credo, CSSLint, cwe_checker, deadnix, deno_lint, Deptrac, detect-secrets, Dialyxir, djLint, doc8, dockerfile_lint, dotTEST, dotenv-linter, dupl, Dylint, elm-review, Elvis, errcheck, Fixit, flay, flog, flowR, forbidden-apis, go-critic, goconst, gocyclo, golint, goodpractice, haml-lint, jQAssistant, jinjalint, jscpd, KICS, ktlint, kube-score, lacheck, Larastan, lintr, Lizard, lockbud, luacheck, Mago, mccabe, mlint, njsscan, npm-groovy-lint, OCLint, oelint-adv, parallel-lint, PHP_Depend, pfff, pgspot, Phan, phplint, phpmnd, polylint, portlint, prealloc, Prospector, protolint, pug-lint, puppet-lint, pyanalyze, Pyflakes, Pyrefly, pyscn, quick-lint-js, Qulice, Reek, refurb, remark-lint, revive, RubyCritic, Ruff, salt-lint, sass-lint, Scalastyle, Scapegoat, scss-lint, slim-lint, Solhint, sqlint, sqlvet, Squawk, standard, statix, svls, Tern, TFLint, tfsec, TSLint, tsqllint, ty, unconvert, unimport, unparam, varcheck, Vulture, Wily, WSL, yamllint, Luanalysis ⚠️, SafeQL, Violations Lib, Visual Expert, diesel-guard.
- Folded into an existing answer as an alias (6): Polyspace Bug Finder -> Polyspace, Polyspace Code Prover -> Polyspace, Polyspace for Ada -> Polyspace, SonarQube Cloud -> SonarQube, fb-contrib -> FindBugs, scan-build -> Clang Static Analyzer.
- Rejected to design/inbox-rejected/static-analysis-tool.md: 16.
- Left for you in the Inbox: 80 (80 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 11:53 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (85): Axivion Suite, Corgea, DesigniteJava, LDRA Testbed, Lintian, Sparrow SAST, Clair, lockfile-lint, markdownlint, mdl, Oxc, Packj, Radon, Retire.js, shellharden, Trivy, TruffleHog, AppChecker, CodeCenter, AWS CloudFormation Guard, ApexSec Security Console, AppScan Source, BlueClosure BC Detect, CAST AIP, Code Dx, Codesake Dawn, DatabaseConsistency, Dockerlint, GitHub Advanced Security, CodeSearchDiggity, LintHTML, Meziantou.Analyzer, OWASP LAPSE, OWASP O2 Platform, OWASP Orizon Project, OpenStaticAnalyzer, PHP Mess Detector, PHP Semantic Versioning Checker, PITSS.CON, PT Application Inspector, Polymer Analyzer, Project Wallace CSS Analyzer, Resource Standard Metrics, ScanMyCode CE, Sentinel Source, Sink Tank, SmartDec Scanner, SonarAnalyzer.CSharp, Source Patrol, Thunderscan SAST, Veracode Static Analysis, VisualCodeGrepper, cargo-udeps, cargo-semver-checks, cfn_nag, composer-dependency-analyser, deadcode, dephpend, ember-template-lint, es6-plato, Exakat, gochecknoglobals, graphql-schema-linter, ineffassign, Ionide.Analyzers, lll, metadata-json-lint, nakedret, nargs, npm-package-json-lint, php7cc, PHPCA, phpcpd, phpcs-security-audit, phpdcd, phpsa, Plato, postcss-bem-linter, rails_best_practices, reStructuredText Lint, ruby-lint, terraform-compliance, twig-lint, wemake-python-styleguide, Xenon.
- Folded into an existing answer as an alias (5): Angular ESLint -> ESLint, go-tools -> staticcheck, Coverity Code Advisor -> Coverity, Fortify Static Code Analyzer -> Fortify, Puma Scan Professional -> Puma Scan.
- Rejected to design/inbox-rejected/static-analysis-tool.md: 8.
- Left for you in the Inbox: 76 (76 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 6/10, second sample 1/1; flagged (stayed in the Inbox): AppChecker ©️ (Entry name includes a copyright symbol/emoji; it's a spelling variant of AppChecker (a real static analyzer by Statx). Should be 'AppChecker' not this form.); NET Security Guard (Real tool is 'Security Code Scan' / 'Security Guard' for .NET; listed name 'NET Security Guard' is a truncated form of '.NET Security Guard' with punctuation lost, an alias variant.); PREfix and PREfast (Two distinct Microsoft tools combined in one entry; should be separate answers (PREfix, PREfast). Listed on NIST page, but the combined name is not how people name a tool.); SonarLint (IDE plugin; spec excludes IDE inspections. It's the IDE front-end of SonarQube, effectively an alias/variant; SonarQube is the proper entry.))

- Accepted into their suggested tiers as (auto), no source names them (7): Gitleaks, angr, bundler-audit, cargo-audit, Java Pathfinder, Semmle, T2 Temporal Prover.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/static-analysis-tool.md: 11.
- Left for you in the Inbox: 65 (65 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:55 UTC (Sonnet; its 46 unsure to Opus, which answered 39; precision check 6/10, second sample 7/10; below 90%: every accepted line reviewed (12 more, 4 more flagged); flagged (stayed in the Inbox): ReSharper (JetBrains Visual Studio extension whose code inspections are IDE inspections, which the scope excludes; also not a plausible 'npe' tier.); GitGuardian (GitGuardian is a secrets detection service (scans repos for leaked credentials); listed by NIST, but it is mostly a secret scanner, borderline; accepted as security scanner only loosely. Marked false as not code bug/vulnerability analysis proper.); codespell (Spell checker for source code; it checks typos, not bugs, style or vulnerabilities in the code sense, so it is out of scope.); cqmetrics ⚠️ (Name has a warning emoji appended, a variant of the listing text; cqmetrics itself is a code-quality metrics tool, not a bug finder, so not a clear fit.); yardstick (yardstick is a benchmarking tool that compares the results of vulnerability scanners. It does not analyse code itself, so it is not a static analysis tool. The listing carries a warning mark, and the Wikipedia match is a namesake.); AppChecker ©️ (The name carries a stray © emoji from the source listing. It is a spelling variant of AppChecker, which would be the proper entry, so this exact string is not a clean answer.); WhiteHat Sentinel (WhiteHat Sentinel is primarily a dynamic application security testing (DAST) service. The evidence lists it under a different name, 'WhiteHat Application Security Platform', and it does not clearly fit as a static analyser.); Trunk (Trunk is a code-quality meta-tool/linter runner, but the name 'trunk' is a common English word and too generic; reject.); buf (buf is a Protobuf tool whose lint and breaking-change checks are listed on analysis-tools-dev, but it is chiefly a schema build/format tool with too-short generic name (3 characters, common word fragment) and a poor fit; reject.); Moose (Moose is a platform for software and data analysis (code visualization/metrics), listed on Wikipedia's static analysis tools list, but it is an analysis platform rather than a bug/style/vulnerability finder; borderline. Its tier is also off. Rejected as not clearly a static analyser in the sense of the rule.); stc ⚠️ (The name includes a warning emoji, a list-formatting artifact from the analysis-tools-dev page. 'stc' is a short abbreviation (3 characters) and a not-clearly-identified tool, so it is not a verifiable named static analyser. Reject.))

- Accepted into their suggested tiers as (auto), no source names them (21): Black Duck, CAST, CAST Highlight, Hound CI, NeuroLint CLI, OWASP Noir, OpenTaint, Parasoft, Sigrid, SonarLint, Squore, StaticLint, Verilator, gotype, CyberTest, Inkog, SecureAssist, EasyCodingStandard, NET Security Guard, Parasoft Test, HCL AppScan.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/static-analysis-tool.md: 24.
- Left for you in the Inbox: 20 (20 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:00 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (20): Moose, ReSharper, buf, Boogie, ITS4, Linux Driver Verification, MIRAI, MSVC Code Analysis, Mygcc, OpenJML, RELAY, RacerX, SeaHorn, Static Driver Verifier, Ultimate Automizer, Warlock, Why3, aiT, checkpatch, klint.
- Folded into an existing answer as an alias (1): SonarQube for IDE -> SonarQube.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/static-analysis-tool.md: 1.
- Left for you in the Inbox: 16 (15 unsure, 0 proposed aliases, 0 titles to name, 1 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 21:46 UTC (Sonnet; its 103 unsure to Opus, which answered 80; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (202): ggshield, codespell, Trunk, WhiteHat Sentinel, laser, yardstick, 2LS, Aderyn, Amandroid, AndroBugs, Androguard, DroidSafe, Ethlint, IccTA, MadMax, Mariana Trench, MobSF, Mythril, NilAway, Oyente, Periphery, QARK, SMACK, Securify, SmartCheck, SpyGlass, Tailor, Terrascan, Vandal, Verible, sqlcheck, svlint, AST Metrics, AzSK, Betterscan CE, BlockWatch, BugProve, CSharpEssentials, ChkTeX, Clayton, Closure Linter, CodeQue, CodeRabbit, Codeac, Codelyzer, Codety, CogniCrypt, Conkas, Dart Code Metrics, Datree, DeepCode, Docker Label Inspector, Dodgy, ENRE-cpp, ENRE-java, ENRE-py, ENRE-ts, EVMLiSA, Ethainter, Fallow, Fixinator, Fukuzatsu, GPTScan, Gendarme, HTML Inspector, HuntBugs, Infer#, InspectorTiger, JLiSA, JSPrime, Jakstab, Kimün, LLMSmartAudit, Dart linter, MATE, MISS_HIT, Maian, Mando, Mando HGT, MetricFu, OWASP Dependency-Check, Offensive360, Osiris, PHP Assumptions, PT.PM, Parker, Pascal Expert, Perfloop, Perl::Analyzer, PhpDependencyAnalysis, PhpDeprecationDetector, Precaution, Primitive Erlang Security Tool (PEST), Pyra, Qafoo Quality Analyzer, QuantifiedCode, Querly, RSLint, Railroader, RefactorFirst, Refactoring Essentials, Rev-dep, Roodi, SAST Online, Safety, SandiMeter, Scrutinizer, Securify2, Similarity Tester, Skunk, SolAST, StaticReviewer, TSqlRules, Tencent Code Analysis, TscanCode, TypL, VSDiagnostics, VulHunter, Wintellect.Analyzers, ZPA, ALE, bellybutton, Cane, cargo-breaking, cargo-call-stack, cargo-unused-features, churn-php, ciocheck, CK, ckjm, clusterlint, Code Cracker, cohesion, complexity-report, compose-lint, cyclocomp, Dawn Scanner, DBCritic, deal, deprecation-detector, diKTat, Dingo Hunter, dogsled, eThor, elm-analyse, errwrap, escomplex, Ezno, flakeheaven, flen, flint++, Foodcritic, fta, gherkin-lint, Gixy, glsec, go-consistent, gokart, goone, GoReporter, hegel, Herbie, i-Code CNES for Fortran, i-Code CNES for Shell, iblessing, Imhotep, interfacer, JSONLint, krane, lualint, maligned, multilint, nestjs-doctor, paprika, pelusa, php7mar, promval, py-find-injection, pydocstyle, pylama, pyroma, relint, rhabdomancer, safesql, ShipShape, shisho, Sobelow, Solium, steady, structcheck, tclchecker, teEther, thai-lint, todocheck, Vera++, vestige, Vint, warnalyzer, weggli, XO, zanadir, zarn.
- Folded into an existing answer as an alias (5): Semgrep Supply Chain -> Semgrep, SonarQube Server -> SonarQube, go tool vet -> go vet, grunt-bootlint -> Bootlint, gulp-bootlint -> Bootlint.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/static-analysis-tool.md: 54.
- Left for you in the Inbox: 33 (29 unsure, 0 proposed aliases, 3 titles to name, 1 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): PHP Inspections (EA Extended) -> PHP Inspections, Verible linter action -> Verible.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/static-analysis-tool.md: 3.
- Left for you in the Inbox: 28 (25 unsure, 0 proposed aliases, 2 titles to name, 1 clash with a tiered name, 0 the matcher can't key: none).
