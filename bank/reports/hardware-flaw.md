# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: hardware, erratum, defect, recall.

## hardware-flaw

6 candidates; 6 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| CMD640 bug ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cyrix coma bug ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pentium F00F bug ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | race ≠ |
| Pentium FDIV bug ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | npe ≠ |
| Rowhammer ⚠ counts said heisenbug | 0 | 3 | 53 | 0.00 | leak | judge (override) | leak | — |
| Red Ring of Death ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | off-by-one |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Rowhammer (counts said heisenbug, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): Pentium F00F bug (file race, scored npe)

In the bank file but not scored: galaxy note 7, yellow light of death

## Pipeline report

Generated 2026-12-07 15:19 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: sonnet failed after 2 attempts: ValueError: expected a JSON list of 2 to 3 answer groups**

Needs a human look:
- scripts/bank/plans/hardware-flaw.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 6, pass B kept 6 of 50 harvested lines |
| answer count | WARN | 5 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | software-failure: 3/5 (60%) already score there, e.g. red ring of death, pentium fdiv bug, pentium f00f bug |
| picks (owner) | WARN | 0 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 2 | 2 |
| Memory leak | 0 | 0 |
| Race condition | 1 | 1 |
| Heisenbug | 0 | 0 |
| Bit Flip | 0 | 0 |

Inbox (never accepted in play): 4.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## hardware-flaw
_Name a hardware defect or design flaw_

Works on my machine:
- [ ] Pentium FDIV bug
- [ ] Rowhammer
- [ ] Red Ring of Death
- [ ] CMD640 bug
- [ ] Cyrix coma bug
- [ ] Pentium F00F bug
- [ ] other: 

Bit Flip:
- [ ] CMD640 bug
- [ ] Cyrix coma bug
- [ ] Pentium F00F bug
- [ ] Rowhammer
- [ ] Pentium FDIV bug
- [ ] Red Ring of Death
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 2 |
| filter | done | 29 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| aliases | done | 0 |
| recall | failed | 185 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
