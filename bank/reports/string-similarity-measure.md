# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: string, distance, similarity.

## string-similarity-measure

27 candidates; 12 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Levenshtein distance | 0 | 136 | 222 | 0.80 | npe | counts | off-by-one | — |
| Hamming distance | 0 | 596 | 1397 | 0.80 | npe | counts | off-by-one | — |
| Cosine similarity | 0 | 409 | 1724 | 0.80 | npe | counts | off-by-one | — |
| Normalized compression distance ⚠ counts said leak | 0 | 42 | 30 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| Lee distance ⚠ counts said leak | 0 | 27 | 26 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| Jaccard index ⚠ counts said leak | 0 | 10 | 73 | 0.51 | off-by-one | judge (override) | off-by-one | — |
| Jaro | 0 | 11 | 13 | 0.40 | leak | counts | leak | — |
| Sorensen-Dice coefficient | 0 | 0 | 142 | 0.37 | leak | counts | npe | — |
| Jaro-Winkler ⚠ counts said leak | 0 | 10 | 8 | 0.36 | off-by-one | judge (override) | off-by-one | — |
| Damerau-Levenshtein distance | 0 | 8 | 10 | 0.36 | leak | counts | npe | — |
| Indel distance | 0 | 11 | 4 | 0.32 | leak | counts | race | — |
| Smith-Waterman ⚠ counts said race | 0 | 2 | 14 | 0.29 | npe | judge (override) | npe | — |
| Needleman-Wunsch ⚠ counts said race | 0 | 1 | 15 | 0.26 | npe | judge (override) | npe | — |
| q-gram distance | 0 | 5 | 3 | 0.25 | leak | judge | leak | — |
| Tversky index | 0 | 1 | 6 | 0.20 | womm | pin | leak | — |
| Ochiai coefficient | 0 | 2 | 3 | 0.19 | race | judge | race | — |
| Overlap coefficient | 0 | 1 | 2 | 0.14 | leak | judge | leak | — |
| Bag distance | 0 | 1 | 2 | 0.14 | race | judge | race | — |
| Monge-Elkan | 0 | 1 | 1 | 0.11 | womm | pin | npe | — |
| LCSseq ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ratcliff/Obershelp | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Optimal string alignment distance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gotoh's algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Soft TF-IDF ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sift4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Editex ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Strike a Match | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Jaro-Winkler (counts said leak, now off-by-one), Jaccard index (counts said leak, now off-by-one), Lee distance (counts said leak, now heisenbug), Needleman-Wunsch (counts said race, now npe), Smith-Waterman (counts said race, now npe), Normalized compression distance (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## string-similarity-measure
_Name a string similarity measure_

Works on my machine:
- [ ] Ratcliff/Obershelp
- [ ] Tversky index
- [ ] Overlap coefficient
- [ ] Sift4
- [ ] Editex
- [ ] Monge-Elkan
- [ ] other: 

Bit Flip:
- [ ] LCSseq
- [ ] OSA distance
- [ ] Indel distance
- [ ] Normalized compression distance
- [ ] Strike a Match
- [ ] Lee distance
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 47 |
| harvest | done | 3 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 43 |
| merge | done | 10 |
| obvious | done | 14 |
| recall | failed | 215 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 17/20 also have an acceptable tier. Not members: Waterman-Eggert (Names a procedure for enumerating suboptimal local alignments, not a similarity measure; the score it uses is Smith-Waterman.), Longest common substring (A problem or length computation, not a named similarity measure; it is not in the scope's sub-kinds and the family name is not a member.).

## Pipeline report

Generated 2026-11-29 02:44 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/string-similarity-measure.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Strike a Match; Ratcliff/Obershelp, Tversky index, Monge-Elkan): the owner vets them
- scripts/bank/obvious-draft/string-similarity-measure.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 14, pass B kept 27 of 473 harvested lines |
| obvious coverage | PASS | 9/9 obvious answers accepted |
| head recall | PASS | 57/59 real probe answers playable (97%); 0 Inbox-only, 2 added to the Inbox; misses: Otsuka-Ochiai coefficient, Tanimoto coefficient (design/recall/string-similarity-measure-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 22/59 answers have a verified link (37%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 17/20 with acceptable tier |
| answer count | PASS | 59 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 9 | 9 |
| Race condition | 14 | 14 |
| Heisenbug | 25 | 25 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## string-similarity-measure
_Name a string similarity measure_

Works on my machine:
- [ ] Ratcliff/Obershelp
- [ ] Tversky index
- [ ] Overlap coefficient
- [ ] Sift4
- [ ] Editex
- [ ] Monge-Elkan
- [ ] other: 

Bit Flip:
- [ ] LCSseq
- [ ] OSA distance
- [ ] Indel distance
- [ ] Normalized compression distance
- [ ] Strike a Match
- [ ] Lee distance
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 47 |
| harvest | done | 3 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 43 |
| merge | done | 10 |
| obvious | done | 14 |
| recall | done | 17 |
| dupes | done | 0 |
| links | done | 23 |
| precision | done | 26 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): Otsuka-Ochiai coefficient -> Ochiai coefficient, Tanimoto coefficient -> Jaccard index.
- Rejected to design/inbox-rejected/string-similarity-measure.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:18 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Block distance (No source line names it as a string measure. The only evidence is a Wikipedia article on Taxicab geometry, which is the L1 metric on numeric vectors, not a string measure. Block distance is not a bag distance or any other in-scope string measure. The race tier cannot be justified for a non-member.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): TF-IDF cosine similarity -> Cosine similarity.
- Rejected to design/inbox-rejected/string-similarity-measure.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:26 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Manhattan distance, Jaccard distance, Longest common subsequence distance, TF–IDF distance, Most frequent k characters.
- Folded into an existing answer as an alias (7): Jaro–Winkler similarity -> Jaro-Winkler, Levenshtein detailed distance -> Levenshtein distance, Needleman–Wunsch algorithm -> Needleman-Wunsch, Smith–Waterman algorithm -> Smith-Waterman, Sørensen–Dice coefficient -> Sorensen-Dice coefficient, Wagner–Fischer algorithm -> Levenshtein distance, adist -> Levenshtein distance.
- Rejected to design/inbox-rejected/string-similarity-measure.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:47 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): Van der Loo (The stringdist page lists it, but it is the author's name for a measure, not a named kind: stringdist's 'Van der Loo' is a 2014 paper's measure? Unsure it has its own name as a string measure. Listed on stringdist metrics page, which supports existence, so reconsider: it is a named string distance (van der Loo's 'stringdist' package metric). I lean to keep it as a real named measure, but evidence is just a source line, so member true is safer under existence rules.))

- Accepted into their suggested tiers as (auto), no source names them (1): Fuzzy score.
- Folded into an existing answer as an alias (1): Block distance -> Manhattan distance.
- Rejected to design/inbox-rejected/string-similarity-measure.md: 5.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/string-similarity-measure.md: 5.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:34 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 1/2; flagged (stayed in the Inbox): Information distance (Wikipedia's Information distance is a general Kolmogorov-complexity-based distance between objects, not a string measure of its own; the string-specific form is normalized compression distance, which is a separate entry. Treated as a family or neighbouring concept rather than a named string similarity measure.))

- Accepted into their suggested tiers as (auto), no source names them (1): Van der Loo.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/string-similarity-measure.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:02 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 6/7; flagged (stayed in the Inbox): Generalized Jaccard (Generalized Jaccard is a variant of Jaccard (weighted or multiset), a different form of the same index, and no source names it separately. Treated as an alias.))

- Accepted into their suggested tiers as (auto), no source names them (6): ALINE, Kondrak N-gram distance, Lempel-Ziv distance, Sift3, Smith-Waterman-Gotoh, Ziv-Merhav cross parsing.
- Folded into an existing answer as an alias (1): Weighted Levenshtein distance -> Levenshtein distance.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/string-similarity-measure.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
