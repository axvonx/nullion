# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## code-smell

45 candidates; 17 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Dead Code | 22 | 53 | 64 | 0.97 | off-by-one | counts | off-by-one | — |
| Global Data ⚠ counts said off-by-one | 13 | 172 | 254 | 0.97 | leak | judge (override) | leak | — |
| Magic Number | 65 | 40 | 19 | 0.84 | npe | counts | off-by-one | — |
| Large Class | 0 | 229 | 2042 | 0.80 | npe | counts | off-by-one | — |
| Duplicated Code | 11 | 20 | 28 | 0.77 | npe | counts | off-by-one | — |
| Lava Flow | 0 | 70 | 8 | 0.61 | npe | counts | leak | — |
| Mutable Data | 0 | 15 | 22 | 0.56 | npe | counts | leak | — |
| Long Method ⚠ counts said leak | 0 | 19 | 16 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| Feature Envy | 0 | 23 | 12 | 0.54 | leak | counts | npe | — |
| Action at a Distance ⚠ counts said leak | 0 | 16 | 8 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| Speculative Generality | 0 | 5 | 20 | 0.46 | leak | counts | leak | — |
| Sequential Coupling | 0 | 8 | 12 | 0.45 | leak | counts | race | — |
| Call Super ⚠ counts said leak | 2 | 0 | 51 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| Spaghetti Code ⚠ counts said leak | 0 | 10 | 6 | 0.41 | off-by-one | judge (override) | off-by-one | — |
| Message Chains | 0 | 6 | 7 | 0.38 | npe | judge | npe | — |
| Middle Man | 0 | 5 | 6 | 0.35 | npe | judge | npe | — |
| Data Clumps | 0 | 13 | 2 | 0.35 | leak | counts | npe | — |
| Flag Argument | 55 | 0 | 1 | 0.27 | race | counts | leak | — |
| Long Parameter List | 0 | 1 | 5 | 0.24 | npe | judge | npe | — |
| Callback Hell | 0 | 3 | 2 | 0.24 | npe | judge | npe | — |
| Primitive Obsession | 0 | 3 | 1 | 0.20 | leak | judge | leak | — |
| Shotgun Surgery | 0 | 3 | 1 | 0.20 | race | judge | race | — |
| Magic String | 5 | 0 | 1 | 0.18 | npe | judge | npe | — |
| Abstraction Inversion | 0 | 1 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| Refused Bequest | 0 | 2 | 1 | 0.17 | npe | judge | npe | — |
| Temporary Field | 0 | 2 | 1 | 0.17 | leak | judge | leak | — |
| Divergent Change | 0 | 1 | 1 | 0.13 | race | judge | race | — |
| Error Hiding | 0 | 0 | 2 | 0.11 | leak | judge | leak | — |
| Anemic Domain Model | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| Poltergeist | 0 | 1 | 0 | 0.07 | womm | pin | race | — |
| Boat Anchor | 0 | 1 | 0 | 0.07 | womm | pin | leak | — |
| Alternative Classes with Different Interfaces ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Incomplete Library Class ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parallel Inheritance Hierarchies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lazy Class ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Yo-yo Problem | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Inner-platform Effect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interface Bloat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Constant Interface ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Object Orgy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mock Trainwreck ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Magic Pushbutton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stovepipe System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Database-as-IPC | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Continuous Obsolescence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Global Data (counts said off-by-one, now leak), Long Method (counts said leak, now off-by-one), Spaghetti Code (counts said leak, now off-by-one), Action at a Distance (counts said leak, now heisenbug), Call Super (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## code-smell
_Name a code smell_

Works on my machine:
- [ ] Boat Anchor
- [ ] Yo-yo Problem
- [ ] Lava Flow
- [ ] Yo-yo problem
- [ ] Poltergeist
- [ ] other: 

Bit Flip:
- [ ] Inner-platform Effect
- [ ] Abstraction Inversion
- [ ] Mock Trainwreck
- [ ] Object Orgy
- [ ] Database-as-IPC
- [ ] Inner-platform effect
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 47 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 6 |
| obvious | done | 9 |
| recall | failed | 59 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## code-smell
_Name a code smell_

Works on my machine:
- [ ] Boat Anchor
- [ ] Yo-yo Problem
- [ ] Lava Flow
- [ ] Yo-yo problem
- [ ] Poltergeist
- [ ] other: 

Bit Flip:
- [ ] Inner-platform Effect
- [ ] Abstraction Inversion
- [ ] Mock Trainwreck
- [ ] Object Orgy
- [ ] Database-as-IPC
- [ ] Inner-platform effect
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 47 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 6 |
| obvious | done | 9 |
| recall | failed | 3 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

14/20 sampled answers are members (70%); 14/20 also have an acceptable tier. Not members: Obscure Test (No source or article names it; it appears to be an invented label, not a known test smell.), Jaywalking (Only a namesake Wikipedia article (pedestrian crossing); no code smell by this name.), Index Shotgun (No source or article names it, and I cannot confirm it exists as a named smell.), Test Code Duplication (Descriptive phrase and a test-specific form of Duplicated Code, not a distinct named smell in any source.), Input Kluge (No source or article names it; I cannot confirm it exists as a named smell.), Hard Code (Generic description of hard-coded values, not a named smell in any source.).

## Pipeline report

Generated 2026-11-29 15:52 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage precision failed: GATE FAILED: precision: precision 70% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py code-smell` exited 1: code-smell: below 90%; fix the source plan or the filter before approving**

Needs a human look:
- scripts/bank/plans/code-smell.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Database-as-IPC; Boat Anchor, Yo-yo Problem, Poltergeist): the owner vets them
- scripts/bank/obvious-draft/code-smell.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 45, pass B kept 44 of 90 harvested lines |
| obvious coverage | PASS | 15/15 obvious answers accepted |
| head recall | PASS | 59/59 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/code-smell-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 11/76 answers have a verified link (14%); prompt link yes |
| precision | FAIL | precision 70% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py code-smell` exited 1: code-smell: below 90%; fix the source plan or the filter before approving |
| answer count | PASS | 76 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 18 | 18 |
| Memory leak | 14 | 14 |
| Race condition | 13 | 13 |
| Heisenbug | 24 | 24 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## code-smell
_Name a code smell_

Works on my machine:
- [ ] Boat Anchor
- [ ] Yo-yo Problem
- [ ] Lava Flow
- [ ] Yo-yo problem
- [ ] Poltergeist
- [ ] other: 

Bit Flip:
- [ ] Inner-platform Effect
- [ ] Abstraction Inversion
- [ ] Mock Trainwreck
- [ ] Object Orgy
- [ ] Database-as-IPC
- [ ] Inner-platform effect
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 47 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 6 |
| obvious | done | 9 |
| recall | done | 3 |
| dupes | done | 0 |
| links | done | 16 |
| precision | failed | 46 |
| report | pending |  |
