# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: parser, grammar.

## parser-generator

22 candidates; 10 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| ANTLR | 0 | 6 | 14 | 0.80 | npe | counts | off-by-one | — |
| yacc | 0 | 7 | 6 | 0.80 | off-by-one | judge | off-by-one | — |
| SYNTAX ⚠ counts said npe | 1 | 136 | 524 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Xtext | 0 | 1 | 6 | 0.54 | race | judge | race | — |
| JavaCC | 0 | 1 | 2 | 0.37 | leak | judge | leak | — |
| tree-sitter | 0 | 0 | 4 | 0.33 | npe | judge | npe | — |
| Lemon | 0 | 3 | 0 | 0.28 | npe | judge | npe | — |
| Bison | 2 | 0 | 1 | 0.14 | off-by-one | judge | off-by-one | — |
| SDF | 0 | 1 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Coco/R ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GOLD Parser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JetPAG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| META II | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| OMeta | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| PLY ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SableCC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TMG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TREE-META | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| Compiler Description Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scannerless Boolean Parser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| S/SL | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Spirit Parser Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): SYNTAX (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## parser-generator
_Name a parser generator_

Works on my machine:
- [ ] META II
- [ ] OMeta
- [ ] TREE-META
- [ ] other: 

Bit Flip:
- [ ] S/SL
- [ ] Scannerless Boolean Parser
- [ ] JetPAG
- [ ] Compiler Description Language
- [ ] SDF
- [ ] GOLD
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 11 |
| filter | done | 50 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 19 |
| obvious | done | 10 |
| recall | failed | 118 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## parser-generator
_Name a parser generator_

Works on my machine:
- [ ] META II
- [ ] OMeta
- [ ] TREE-META
- [ ] other: 

Bit Flip:
- [ ] S/SL
- [ ] Scannerless Boolean Parser
- [ ] JetPAG
- [ ] Compiler Description Language
- [ ] SDF
- [ ] GOLD
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 11 |
| filter | done | 50 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 19 |
| obvious | done | 10 |
| recall | done | 11 |
| dupes | done | 0 |
| links | done | 23 |
| precision | failed | 29 |
| report | pending |  |

## parser-generator
_Name a parser generator_

Works on my machine:
- [ ] META II
- [ ] OMeta
- [ ] TREE-META
- [ ] other: 

Bit Flip:
- [ ] S/SL
- [ ] Scannerless Boolean Parser
- [ ] JetPAG
- [ ] Compiler Description Language
- [ ] SDF
- [ ] GOLD
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 11 |
| filter | done | 50 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 19 |
| obvious | done | 10 |
| recall | done | 11 |
| dupes | done | 0 |
| links | done | 23 |
| precision | failed | 0 |
| report | pending |  |

## parser-generator
_Name a parser generator_

Works on my machine:
- [ ] META II
- [ ] OMeta
- [ ] TREE-META
- [ ] other: 

Bit Flip:
- [ ] S/SL
- [ ] Scannerless Boolean Parser
- [ ] JetPAG
- [ ] Compiler Description Language
- [ ] SDF
- [ ] GOLD
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 11 |
| filter | done | 50 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 19 |
| obvious | done | 10 |
| recall | done | 11 |
| dupes | done | 0 |
| links | done | 23 |
| precision | failed | 39 |
| report | pending |  |

## Precision sample

17/20 sampled answers are members (85%); 16/20 also have an acceptable tier. Not members: Eli (Eli is a whole compiler-construction system, not a tool named as a parser generator. The only evidence is a disambiguation page for a namesake.), Spirit Parser Framework (Boost.Spirit is a C++ parser-combinator library. The Out rule excludes parser combinators, even though the scope's sub-kind mentions Spirit's grammar tools.), TWS (No parser generator called TWS is known to me, and no source names it. The only evidence is a disambiguation page for a namesake, so it is not kept.).

## Pipeline report

Generated 2026-11-29 15:36 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage precision failed: GATE FAILED: precision: precision 80% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py parser-generator` exited 1: parser-generator: below 90%; fix the source plan or the filter before approving**

Needs a human look:
- scripts/bank/plans/parser-generator.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (S/SL; META II, OMeta, TREE-META): the owner vets them
- scripts/bank/obvious-draft/parser-generator.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 23, pass B kept 18 of 36 harvested lines |
| obvious coverage | PASS | 7/7 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: XPL (design/recall/parser-generator-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 24/66 answers have a verified link (36%); prompt link yes |
| precision | FAIL | precision 80% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py parser-generator` exited 1: parser-generator: below 90%; fix the source plan or the filter before approving |
| answer count | PASS | 66 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 4 | 4 |
| Race condition | 21 | 21 |
| Heisenbug | 30 | 30 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## parser-generator
_Name a parser generator_

Works on my machine:
- [ ] META II
- [ ] OMeta
- [ ] TREE-META
- [ ] other: 

Bit Flip:
- [ ] S/SL
- [ ] Scannerless Boolean Parser
- [ ] JetPAG
- [ ] Compiler Description Language
- [ ] SDF
- [ ] GOLD
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 11 |
| filter | done | 50 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 19 |
| obvious | done | 10 |
| recall | done | 11 |
| dupes | done | 0 |
| links | done | 23 |
| precision | failed | 28 |
| report | pending |  |
