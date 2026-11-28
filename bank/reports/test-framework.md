# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: test framework, testing framework, test harness, test runner, unit test.

## test-framework

21 candidates; 13 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| QuickCheck | 0 | 2 | 2 | 0.40 | npe | judge | npe | — |
| doctest | 2 | 0 | 2 | 0.40 | leak | judge | leak | — |
| falsify | 0 | 0 | 5 | 0.40 | heisenbug | judge | heisenbug | — |
| Hedgehog | 0 | 0 | 1 | 0.25 | womm | pin | race | — |
| KUnit | 24 | 0 | 1 | 0.25 | race | counts | race | — |
| HUnit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Hspec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SmallCheck ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LeanCheck ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tasty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sydtest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sandwich ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| easytest | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| nanospec | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| shelltestrunner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AC-MiniTest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTF | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| tasty-bdd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| polysemy-test ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| skeletest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## test-framework
_Name a test framework_

Works on my machine:
- [ ] nanospec
- [ ] easytest
- [ ] Hedgehog
- [ ] chell
- [ ] other: 

Bit Flip:
- [ ] HTF
- [ ] shelltestrunner
- [ ] Chell
- [ ] falsify
- [ ] sandwich
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 981 |
| harvest | done | 797 |
| filter | done | 75 |
| compare | done | 0 |
| escalate | done | 54 |
| merge | done | 11 |
| obvious | done | 25 |
| recall | failed | 65 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## test-framework
_Name a test framework_

Works on my machine:
- [ ] nanospec
- [ ] easytest
- [ ] Hedgehog
- [ ] chell
- [ ] other: 

Bit Flip:
- [ ] HTF
- [ ] shelltestrunner
- [ ] Chell
- [ ] falsify
- [ ] sandwich
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 981 |
| harvest | done | 797 |
| filter | done | 75 |
| compare | done | 0 |
| escalate | done | 54 |
| merge | done | 11 |
| obvious | done | 25 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 57 |
| precision | pending |  |
| report | pending |  |

## test-framework
_Name a test framework_

Works on my machine:
- [ ] nanospec
- [ ] easytest
- [ ] Hedgehog
- [ ] chell
- [ ] other: 

Bit Flip:
- [ ] HTF
- [ ] shelltestrunner
- [ ] Chell
- [ ] falsify
- [ ] sandwich
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 981 |
| harvest | done | 797 |
| filter | done | 75 |
| compare | done | 0 |
| escalate | done | 54 |
| merge | done | 11 |
| obvious | done | 25 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 21 |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 18:26 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/test-framework.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (HTF; Hedgehog, easytest, nanospec): the owner vets them
- scripts/bank/obvious-draft/test-framework.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 20, pass B kept 19 of 4571 harvested lines |
| obvious coverage | PASS | 32/32 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/test-framework-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 26/79 answers have a verified link (33%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 79 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 10 | 10 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 22 | 22 |
| Memory leak | 9 | 9 |
| Race condition | 13 | 13 |
| Heisenbug | 21 | 21 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## test-framework
_Name a test framework_

Works on my machine:
- [ ] nanospec
- [ ] easytest
- [ ] Hedgehog
- [ ] chell
- [ ] other: 

Bit Flip:
- [ ] HTF
- [ ] shelltestrunner
- [ ] Chell
- [ ] falsify
- [ ] sandwich
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 981 |
| harvest | done | 797 |
| filter | done | 75 |
| compare | done | 0 |
| escalate | done | 54 |
| merge | done | 11 |
| obvious | done | 25 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 11 |
| precision | done | 25 |
| report | running |  |
