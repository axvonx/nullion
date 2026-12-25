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

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 16:34 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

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
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 62 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 4 | 4 |
| Race condition | 20 | 20 |
| Heisenbug | 27 | 27 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 5.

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
| precision | done | 23 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:14 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): XPL (No source line names it. The Wikipedia article is about XPL, a PL/I dialect used for writing compilers, i.e. a programming language, not a tool that generates parsers from a grammar. Its compiler-writing role is not a parser generator, so it is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/parser-generator.md: 1.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:14 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Pegged.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/parser-generator.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:19 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (39): Spirit Parser Framework, Eli, BtYacc, CL-peg, CookCC, DParser, Hime Parser Generator, IronMeta, JS/CC, KDevelop-PG-Qt, LISA, LLLPG, LLnextgen, LPG, Lapg, Lezer, ML-Yacc, ModelCC, Mouse, NPEG, Nemerle.Peg, php-peg, PackCC, Pegasus, QLALR, SmaCC, TinyPG, Treetop, UltraGram, UniCC, Yacc++, CTPG, kmyacc, Neotoma, rust-peg, textX, YAEP, GGLL, pegc.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/parser-generator.md: 1.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:24 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (25): XPL, TWS, SPARK, DMS Software Reengineering Toolkit, Lime, APG, Beaver, CL-Yacc, CppCC, Hyacc, IronText, PEGTL, Parrot Grammar Engine, REX, SDF/SGLR, SLK [ 31 ], Sweet Parser, TP Yacc, Toy Parser Generator, Tunnel Grammar Studio, Visual BNF, Parsimonious, Parsley, peg/leg, vembyr.
- Folded into an existing answer as an alias (2): TMG Recognition Schema -> TMG, ANTLR v4 IntelliJ plugin -> ANTLR.
- Rejected to design/inbox-rejected/parser-generator.md: 3.
- Left for you in the Inbox: 22 (21 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): cpp-peglib, Arpeggio, Essence.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/parser-generator.md: 1.
- Left for you in the Inbox: 20 (19 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:48 UTC (Sonnet; its 15 unsure to Opus, which answered 15; precision check 9/10; flagged (stayed in the Inbox): Camlp4 (Camlp4 is a preprocessor and pretty-printing system for OCaml. It includes extensible grammar (stream parser) facilities, but the evidence line only says 'Programming software system', which does not show it is a parser generator. Not a clear member under the scope.))

- Accepted into their suggested tiers as (auto), no source names them (11): LPeg, Parboiled, CSLY, PyLeri, Lambda PEG, Parser Objects, PyPy rlib, chilon, grammar::peg, peg.rkt, xtc.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/parser-generator.md: 5.
- Left for you in the Inbox: 4 (3 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:46 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/10; flagged (stayed in the Inbox): PQCC (PQCC (Production Quality Compiler-Compiler) is a CMU research project for whole-compiler generation, not a parser generator specifically; borderline, and the Wikipedia article exists, but it is a compiler-construction project rather than a tool that produces a parser from a grammar.))

- Accepted into their suggested tiers as (auto), no source names them (14): lrparsing, ASF+SDF, Accent, Bisonc++, Brooker-Morris Compiler Compiler, CWIC, Instaparse, Jacc, Langium, MSTA, Marpa, Ohm, Parse::RecDescent, Spoofax.
- Folded into an existing answer as an alias (1): Boost.Spirit 2 -> Spirit Parser Framework.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/parser-generator.md: 1.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:47 UTC (Sonnet; its 13 unsure to Opus, which answered 10; precision check 9/10; flagged (stayed in the Inbox): JBurg (JBurg is a code-generator generator (BURG-style instruction selector), not a parser generator, though listed on the Compiler-compiler page.))

- Accepted into their suggested tiers as (auto), no source names them (50): PQCC, AnaGram, Cocktail, Copper, Elegant, Frown, GENTLE, LRSTAR, META 5, MKS Yacc, Ox, PCYACC, PRECC, parol, ProGrammar, Rustemo, SID, Styx, Visual Parse++, XPL Analyzer, brag, lalr-scm, langcc, ml-antlr, tsPEG, APaGeD, Astir, Aurochs, AustenX, BNFlite, Drat!, Epsilon Grammar Studio, Frisby, Kelbt, Laja, META III, MyParser, Pappy, Parsnip, PlyPlus, Syntax Improving Device, TextTransformer, UrchinCC, Whale Calf, YooParse, bnf2xml, lars::Parser, Nez, parsepp, tacc.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/parser-generator.md: 14.
- Left for you in the Inbox: 7 (6 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:21 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Atlas Compiler Compiler.
- Folded into an existing answer as an alias (1): PLY (Python Lex-Yacc) -> PLY.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/parser-generator.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
