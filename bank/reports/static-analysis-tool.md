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
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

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
