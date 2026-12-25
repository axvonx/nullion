# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: parsing, parser.

## parsing-algorithm

17 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| LR parser | 0 | 165 | 21 | 0.80 | npe | counts | off-by-one | — |
| Earley parser | 0 | 47 | 23 | 0.80 | womm | pin | npe | — |
| Chart parser ⚠ counts said npe | 0 | 82 | 28 | 0.80 | race | judge (override) | race | — |
| Left corner parser | 0 | 26 | 13 | 0.68 | npe | counts | leak | — |
| Recursive descent parser | 0 | 17 | 17 | 0.67 | npe | counts | off-by-one | — |
| Packrat parser | 0 | 16 | 6 | 0.54 | womm | pin | leak | — |
| LALR parser | 0 | 12 | 6 | 0.52 | leak | counts | npe | — |
| Canonical LR parser ⚠ counts said leak | 0 | 20 | 2 | 0.46 | off-by-one | judge (override) | off-by-one | — |
| LL parser | 0 | 8 | 2 | 0.37 | off-by-one | judge | off-by-one | — |
| Operator-precedence parser | 0 | 9 | 1 | 0.33 | leak | judge | leak | — |
| Simple LR parser | 0 | 5 | 2 | 0.33 | leak | judge | leak | — |
| CYK algorithm | 0 | 5 | 2 | 0.33 | off-by-one | judge | off-by-one | — |
| GLL parser | 0 | 7 | 1 | 0.30 | bitflip | pin | heisenbug | — |
| GLR parser | 0 | 11 | 0 | 0.26 | race | counts | race | — |
| Recursive ascent parser | 0 | 4 | 0 | 0.17 | race | judge | race | — |
| Shunting yard algorithm | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Tail recursive parser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Canonical LR parser (counts said leak, now off-by-one), Chart parser (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## parsing-algorithm
_Name a parsing algorithm_

Works on my machine:
- [ ] Packrat parser
- [ ] Shunting yard algorithm
- [ ] Earley parser
- [ ] Recursive ascent parser
- [ ] other: 

Bit Flip:
- [ ] Tail recursive parser
- [ ] GLL parser
- [ ] Recursive ascent parser
- [ ] Chart parser
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 30 |
| harvest | done | 15 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 7 |
| obvious | done | 20 |
| recall | failed | 71 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: Augmented transition network parsing (ATN is a grammar formalism (a network model) used in NLP, closer to a grammar notation than a named parsing algorithm. Borderline and not in the scope's sub-kinds; a strict reading excludes it. Tier is moot if excluded.).

## Pipeline report

Generated 2026-11-28 21:31 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/parsing-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (GLL parser; Packrat parser, Shunting yard algorithm, Earley parser): the owner vets them
- scripts/bank/obvious-draft/parsing-algorithm.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 17, pass B kept 17 of 350 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | 36/36 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/parsing-algorithm-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 22/39 answers have a verified link (56%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | WARN | 39 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 8 | 8 |
| Race condition | 8 | 8 |
| Heisenbug | 10 | 10 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## parsing-algorithm
_Name a parsing algorithm_

Works on my machine:
- [ ] Packrat parser
- [ ] Shunting yard algorithm
- [ ] Earley parser
- [ ] Recursive ascent parser
- [ ] other: 

Bit Flip:
- [ ] Tail recursive parser
- [ ] GLL parser
- [ ] Recursive ascent parser
- [ ] Chart parser
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 30 |
| harvest | done | 15 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 7 |
| obvious | done | 20 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 18 |
| precision | done | 25 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:21 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): Predictive parser (The Wikipedia page for the term is Recursive descent parser, so it is an alias of recursive descent or LL(1) rather than a separate algorithm.))

- Accepted into their suggested tiers as (auto), no source names them (6): Bounded-context parser, Canonical LR(1) parser, Left-corner chart parser, GLL, LR, Simple precedence parser.
- Folded into an existing answer as an alias (1): LL -> LL parser.
- Rejected to design/inbox-rejected/parsing-algorithm.md: 25.
- Left for you in the Inbox: 8 (7 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:27 UTC (Sonnet; precision check 2/3; flagged (stayed in the Inbox): Backtracking parser (Backtracking is a generic technique, not a distinct named parsing algorithm. The scope lists backtracking only as a sub-kind label and the source line is just the bare word 'backtracking'. The alias is a generic word.))

- Accepted into their suggested tiers as (auto), no source names them (2): Predictive parser, ALL(*).
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/parsing-algorithm.md: 22.
- Left for you in the Inbox: 13 (12 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:33 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): SLL, Augmented transition network, Burke–Fisher error repair, Scannerless parsing.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/parsing-algorithm.md: 1.
- Left for you in the Inbox: 11 (10 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:32 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 0/1; flagged (stayed in the Inbox): Data-oriented parsing (Data-oriented parsing (DOP) is a statistical natural-language parsing framework (Rens Bod) that learns tree fragments from a treebank, not a named algorithm for parsing token streams under the programming-language parsing scope. It is a model/framework for NLP, so it is out of scope for this category. Tier Heisenbug would be fine if it counted.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (5): Tomita parser -> GLR parser, Scannerless GLR -> GLR parser, Generalized LR parsing -> GLR parser, SGLR -> GLR parser, Scannerless generalized LR parsing -> GLR parser.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/parsing-algorithm.md: 4.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:46 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (18): Aycock–Horspool algorithm, BRNGLR, Graham–Harrison–Ruzzo algorithm, Irons' algorithm, LALR(k), LC(k), LL-regular parsing, Lang's algorithm, Leo's algorithm, RNGLR, SLL(k), Sakai's algorithm, Samelson–Bauer algorithm, head-corner parsing, mixed strategy precedence parsing, probabilistic CYK, recursive ascent-descent parsing, weak precedence parsing.
- Folded into an existing answer as an alias (2): DeRemer–Pennello algorithm -> LALR parser, left-recursive packrat -> packrat parser.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/parsing-algorithm.md: 1.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:14 UTC (Sonnet; its 13 unsure to Opus, which answered 13; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): A* parsing, Bounded right context parsing, Chu-Liu/Edmonds algorithm, Covington's algorithm, Eisner's algorithm, Floyd-Evans productions, Lane tracing, NQLALR, Parser combinators, Parsing with zippers, RIGLR, SRNGLR, Stolcke's algorithm, arc-eager parsing, arc-hybrid parsing, arc-standard parsing, easy-first parsing.
- Folded into an existing answer as an alias (4): Best-first chart parsing -> chart parser, SLR(k) -> simple LR parser, Viterbi parsing -> CYK algorithm, Simple LR (SLR) -> simple LR parser.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/parsing-algorithm.md: 13.
- Left for you in the Inbox: 5 (3 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 2 unsure to Opus, which answered 2; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): LALR (look-ahead LR) -> LALR parser.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/parsing-algorithm.md: 3.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
