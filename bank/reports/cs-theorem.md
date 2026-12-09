# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: theorem, lemma, complexity, computability, computer science.

## cs-theorem

46 candidates; 12 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| No free lunch theorem | 0 | 61 | 69 | 0.80 | npe | counts | npe | — |
| Minimax theorem | 0 | 52 | 64 | 0.80 | npe | counts | leak | — |
| PCP theorem | 0 | 34 | 49 | 0.76 | npe | counts | npe | — |
| Courcelle's theorem ⚠ counts said npe | 0 | 22 | 56 | 0.73 | race | judge (override) | race | — |
| Gödel's incompleteness theorems | 0 | 27 | 26 | 0.67 | npe | counts | npe | — |
| Gap theorem ⚠ counts said npe | 0 | 26 | 23 | 0.66 | heisenbug | judge (override) | heisenbug | — |
| Deduction theorem | 0 | 46 | 11 | 0.65 | npe | counts | leak | — |
| Herbrand's theorem ⚠ counts said npe | 0 | 30 | 16 | 0.64 | race | judge (override) | race | — |
| Compactness theorem | 0 | 22 | 22 | 0.64 | npe | counts | leak | — |
| Master theorem | 0 | 14 | 16 | 0.56 | npe | counts | off-by-one | — |
| Löwenheim–Skolem theorem | 0 | 22 | 8 | 0.54 | leak | counts | race | — |
| Cook–Levin theorem ⚠ counts said leak | 0 | 6 | 16 | 0.48 | off-by-one | judge (override) | off-by-one | — |
| Toda's theorem | 0 | 11 | 8 | 0.48 | leak | counts | race | — |
| Blum's speedup theorem ⚠ counts said leak | 0 | 12 | 7 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| Threshold theorem | 0 | 4 | 19 | 0.46 | leak | counts | race | — |
| Sensitivity theorem | 0 | 7 | 10 | 0.45 | leak | counts | race | — |
| Time hierarchy theorem | 0 | 7 | 9 | 0.44 | leak | judge | leak | — |
| Union theorem ⚠ counts said leak | 0 | 12 | 3 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Kamp's theorem ⚠ counts said leak | 0 | 3 | 10 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| Löb's theorem | 0 | 5 | 6 | 0.38 | race | judge | race | — |
| Fagin's theorem | 0 | 3 | 7 | 0.35 | race | judge | race | — |
| Savitch's theorem | 0 | 2 | 9 | 0.34 | npe | judge | npe | — |
| Gödel's completeness theorem | 0 | 4 | 4 | 0.33 | leak | judge | leak | — |
| Karp–Lipton theorem | 0 | 2 | 7 | 0.32 | race | judge | race | — |
| Schaefer's dichotomy theorem | 0 | 2 | 7 | 0.32 | race | judge | race | — |
| Solovay–Kitaev theorem | 0 | 2 | 5 | 0.29 | heisenbug | judge | heisenbug | — |
| Infinite monkey theorem | 2 | 2 | 5 | 0.29 | leak | judge | leak | — |
| Valiant–Vazirani theorem | 0 | 2 | 4 | 0.27 | race | judge | race | — |
| Space hierarchy theorem | 0 | 2 | 2 | 0.22 | leak | judge | leak | — |
| Lindström's theorem | 0 | 3 | 1 | 0.21 | heisenbug | judge | heisenbug | — |
| Structured program theorem | 0 | 1 | 3 | 0.21 | leak | judge | leak | — |
| Tarski's undefinability theorem | 0 | 1 | 3 | 0.21 | race | judge | race | — |
| Mahaney's theorem | 0 | 2 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| Approximate max-flow min-cut theorem | 0 | 1 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Ugly duckling theorem | 0 | 1 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Barwise compactness theorem | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Linear speedup theorem | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Greibach's theorem | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Lawvere's fixed-point theorem | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Pataraia's theorem | 0 | 0 | 1 | 0.07 | bitflip | pin | heisenbug | — |
| Max/min CSP/Ones classification theorems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pseudorandom generator theorem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sipser–Lautemann theorem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Van Benthem's theorem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gabbay's separation theorem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Full-employment theorem | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Blum's speedup theorem (counts said leak, now heisenbug), Cook–Levin theorem (counts said leak, now off-by-one), Gap theorem (counts said npe, now heisenbug), Union theorem (counts said leak, now heisenbug), Courcelle's theorem (counts said npe, now race), Herbrand's theorem (counts said npe, now race), Kamp's theorem (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## cs-theorem
_Name a theorem from computer science_

Works on my machine:
- [ ] Gödel's incompleteness theorems
- [ ] No free lunch theorem
- [ ] PCP theorem
- [ ] Infinite monkey theorem
- [ ] Löwenheim-Skolem theorem
- [ ] other: 

Bit Flip:
- [ ] Ugly duckling theorem
- [ ] Union theorem
- [ ] Mahaney's theorem
- [ ] Full-employment theorem
- [ ] Sipser-Lautemann theorem
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 12 |
| filter | done | 22 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 16 |
| aliases | done | 10 |
| recall | failed | 120 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## cs-theorem
_Name a theorem from computer science_

Works on my machine:
- [ ] Gödel's incompleteness theorems
- [ ] No free lunch theorem
- [ ] PCP theorem
- [ ] Infinite monkey theorem
- [ ] Löwenheim-Skolem theorem
- [ ] other: 

Bit Flip:
- [ ] Ugly duckling theorem
- [ ] Union theorem
- [ ] Mahaney's theorem
- [ ] Full-employment theorem
- [ ] Sipser-Lautemann theorem
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 12 |
| filter | done | 22 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 16 |
| aliases | done | 10 |
| recall | failed | 6 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-02 23:20 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 20/35 common and mid probe answers playable (57%); all depths 27/60 (45%); 26 Inbox-only, 7 added to the Inbox; misses: Kleene's recursion theorem, Rice-Shapiro theorem, Immerman-Szelepcsényi theorem, Ladner's theorem, Baker-Gill-Solovay theorem, Shannon's circuit lowe**

Needs a human look:
- scripts/bank/plans/cs-theorem.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Pataraia's theorem; Full-employment theorem): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 45, pass B kept 41 of 468 harvested lines |
| obvious coverage | PASS | 17/17 obvious answers accepted |
| head recall | FAIL | head 20/35 common and mid probe answers playable (57%); all depths 27/60 (45%); 26 Inbox-only, 7 added to the Inbox; misses: Kleene's recursion theorem, Rice-Shapiro theorem, Immerman-Szelepcsényi theorem, Ladner's theorem, Baker-Gill-Solovay theorem, Shannon's circuit lower bound, Dilworth's theorem, Kleene's theorem, Chomsky-Schützenberger theorem, Rabin-Scott theorem, Two Generals problem, PACELC theorem ... (design/recall/cs-theorem-probe.md): below 85%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 58 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 17 | 17 |
| Memory leak | 9 | 9 |
| Race condition | 8 | 8 |
| Heisenbug | 18 | 18 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 52.

Source gaps (report only, adopting a source is the owner's call): 33 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/cs-theorem.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Pataraia's theorem**: A real order-theory fixed-point result cited in domain theory and denotational semantics that almost no player would think to type.
- **Works on my machine: Full-employment theorem** (joke): Compiler writers in-jokingly cite it, as a corollary of Rice's theorem (no perfect optimizing compiler can exist), to show their jobs are secure, so typing it signals insider humour.

Contenders:

- Bit Flip: Gabbay's separation theorem: A real temporal-logic result that only specialists in logic and verification would know.
- Bit Flip: Mahaney's theorem: A genuine complexity result (sparse NP-complete sets would imply P=NP) that few players outside complexity theory would recall.
- Bit Flip: Ugly duckling theorem: A real pattern-recognition result with a memorable name, but most players have never heard of it.
- Works on my machine: Infinite monkey theorem: Players type it for the typing-monkeys-writing-Hamlet joke, but it is also a well-known probability fact, so it may not pass the sincerity test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cs-theorem
_Name a theorem from computer science_

Works on my machine:
- [ ] Gödel's incompleteness theorems
- [ ] No free lunch theorem
- [ ] PCP theorem
- [ ] Infinite monkey theorem
- [ ] Löwenheim-Skolem theorem
- [ ] other: 

Bit Flip:
- [ ] Ugly duckling theorem
- [ ] Union theorem
- [ ] Mahaney's theorem
- [ ] Full-employment theorem
- [ ] Sipser-Lautemann theorem
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 12 |
| filter | done | 22 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 16 |
| aliases | done | 10 |
| recall | failed | 97 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
