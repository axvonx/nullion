# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## code-smell

42 candidates; 30 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Hard Code | 31 | 25 | 387 | 0.99 | off-by-one | counts | npe | — |
| Combinatorial Explosion ⚠ counts said off-by-one | 1 | 46 | 312 | 0.93 | heisenbug | judge (override) | heisenbug | — |
| Manual Intervention ⚠ counts said off-by-one | 5 | 12 | 552 | 0.90 | heisenbug | judge (override) | heisenbug | — |
| Hidden Dependencies ⚠ counts said npe | 0 | 28 | 43 | 0.66 | race | judge (override) | race | — |
| Insider Trading ⚠ counts said npe | 0 | 46 | 19 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| Conditional Complexity ⚠ counts said npe | 0 | 18 | 40 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| Slow Tests | 2 | 2 | 7 | 0.48 | heisenbug | judge | heisenbug | — |
| Vertical Separation ⚠ counts said leak | 0 | 9 | 17 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| Assertion Roulette | 0 | 6 | 7 | 0.38 | heisenbug | judge | heisenbug | — |
| Status Variable | 2 | 0 | 6 | 0.34 | heisenbug | judge | heisenbug | — |
| Analysis Paralysis | 0 | 4 | 5 | 0.32 | leak | judge | leak | — |
| Inconsistent Names | 0 | 1 | 16 | 0.28 | race | counts | race | — |
| Imperative Loops | 0 | 2 | 4 | 0.24 | heisenbug | judge | heisenbug | — |
| What Comment | 0 | 1 | 3 | 0.18 | heisenbug | judge | heisenbug | — |
| Obscured Intent | 0 | 0 | 4 | 0.11 | heisenbug | judge | heisenbug | — |
| Fragile Test | 0 | 0 | 2 | 0.08 | race | judge | race | — |
| Obscure Test | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Buggy Tests | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Conditional Test Logic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erratic Test ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Test Code Duplication ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Developers Not Writing Tests ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frequent Debugging ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hard-to-Test Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Test Logic in Production ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Base Class Depends on Subclass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Binary Operator in Name ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boolean Blindness ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dubious Abstraction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fallacious Comment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fallacious Method Name ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inappropriate Static ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indecent Exposure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tramp Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Type Embedded in Name ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| High Test Maintenance Cost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Uncommunicative Name ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Complicated Boolean Expression ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Complicated Regex Expression ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fate over Action ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oddball Solution ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Required Setup or Teardown Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Manual Intervention (counts said off-by-one, now heisenbug), Hidden Dependencies (counts said npe, now race), Insider Trading (counts said npe, now heisenbug), Conditional Complexity (counts said npe, now heisenbug), Combinatorial Explosion (counts said off-by-one, now heisenbug), Vertical Separation (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: abstraction inversion, action at a distance, alternative classes with different interfaces, anemic domain model, big ball of mud, boat anchor, call super, callback hell, constant interface, continuous obsolescence, data clumps, database-as-ipc, dead code, divergent change, duplicated code, error hiding, feature envy, flag argument, global data, golden hammer, incomplete library class, inner-platform effect, interface bloat, large class, lava flow, lazy class, long method, long parameter list, magic number, magic pushbutton, magic string, message chains, middle man, mock trainwreck, mutable data, object orgy, parallel inheritance hierarchies, poltergeist, primitive obsession, refused bequest, sequential coupling, shotgun surgery, spaghetti code, speculative generality, stovepipe system, temporary field, yo-yo problem

## code-smell
_Name a code smell_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 2 |
| obvious | done | 0 |
| recall | failed | 3 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## code-smell
_Name a code smell_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 2 |
| obvious | done | 0 |
| recall | failed | 3 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-11-29 16:05 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: 39/59 real probe answers playable (66%); 20 Inbox-only, 0 added to the Inbox; misses: Data Class, Comments as Deodorant, Inappropriate Intimacy, Eager Test, Mystery Guest, Spaghetti Query, General Fixture, Sensitive Equality, Naive Trees, Index Shotgun, Fear of the Unknown,**

Needs a human look:
- scripts/bank/plans/code-smell.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 30, pass B kept 38 of 106 harvested lines |
| obvious coverage | PASS | 15/15 obvious answers accepted |
| head recall | FAIL | 39/59 real probe answers playable (66%); 20 Inbox-only, 0 added to the Inbox; misses: Data Class, Comments as Deodorant, Inappropriate Intimacy, Eager Test, Mystery Guest, Spaghetti Query, General Fixture, Sensitive Equality, Naive Trees, Index Shotgun, Fear of the Unknown, Ambiguous Groups ... (design/recall/code-smell-probe.md): below 85%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 91 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 16 | 16 |
| Memory leak | 12 | 12 |
| Race condition | 17 | 17 |
| Heisenbug | 39 | 39 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 20.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## code-smell
_Name a code smell_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 2 |
| obvious | done | 0 |
| recall | failed | 3 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |
