# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Macintosh, Apple, Mac.

## apple-macintosh-model

28 candidates; 21 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Quadra 700 | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| iMac | 4 | 2 | 2 | 0.40 | off-by-one | judge | off-by-one | — |
| MacBook Air | 2 | 0 | 5 | 0.40 | off-by-one | judge | off-by-one | — |
| Macintosh 128K ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Macintosh 512K ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Macintosh Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Macintosh SE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Macintosh SE/30 | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Macintosh Classic ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Macintosh Classic II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Macintosh Color Classic | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Macintosh Color Classic II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macintosh XL | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Macintosh II ⚠ no evidence | 0 | 1 | 0 | 0.00 | leak | judge | leak | — |
| Macintosh IIci ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Macintosh IIfx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macintosh IIvx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macintosh LC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Macintosh LC III ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quadra 605 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quadra 630 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quadra 800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Macintosh Portable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iMac G3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Power Mac G3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Macintosh 512Ke | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Power Mac G4 Cube ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Performa 6400 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## apple-macintosh-model
_Name an Apple Macintosh model_

Works on my machine:
- [ ] Macintosh SE/30
- [ ] iMac G3
- [ ] Macintosh Color Classic
- [ ] Macintosh Portable
- [ ] Macintosh 512Ke
- [ ] Macintosh Color Classic II
- [ ] other: 

Bit Flip:
- [ ] Macintosh XL
- [ ] Macintosh Portable
- [ ] Macintosh LC III
- [ ] Macintosh IIvx
- [ ] Quadra 605
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 750 |
| harvest | done | 126 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 16 |
| obvious | done | 40 |
| recall | failed | 123 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## apple-macintosh-model
_Name an Apple Macintosh model_

Works on my machine:
- [ ] Macintosh SE/30
- [ ] iMac G3
- [ ] Macintosh Color Classic
- [ ] Macintosh Portable
- [ ] Macintosh 512Ke
- [ ] Macintosh Color Classic II
- [ ] other: 

Bit Flip:
- [ ] Macintosh XL
- [ ] Macintosh Portable
- [ ] Macintosh LC III
- [ ] Macintosh IIvx
- [ ] Quadra 605
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 750 |
| harvest | done | 126 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 16 |
| obvious | done | 40 |
| recall | done | 11 |
| dupes | done | 0 |
| links | failed | 15 |
| precision | pending |  |
| report | pending |  |

## apple-macintosh-model
_Name an Apple Macintosh model_

Works on my machine:
- [ ] Macintosh SE/30
- [ ] iMac G3
- [ ] Macintosh Color Classic
- [ ] Macintosh Portable
- [ ] Macintosh 512Ke
- [ ] Macintosh Color Classic II
- [ ] other: 

Bit Flip:
- [ ] Macintosh XL
- [ ] Macintosh Portable
- [ ] Macintosh LC III
- [ ] Macintosh IIvx
- [ ] Quadra 605
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 750 |
| harvest | done | 126 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 16 |
| obvious | done | 40 |
| recall | done | 11 |
| dupes | done | 0 |
| links | done | 79 |
| precision | failed | 459 |
| report | pending |  |

## apple-macintosh-model
_Name an Apple Macintosh model_

Works on my machine:
- [ ] Macintosh SE/30
- [ ] iMac G3
- [ ] Macintosh Color Classic
- [ ] Macintosh Portable
- [ ] Macintosh 512Ke
- [ ] Macintosh Color Classic II
- [ ] other: 

Bit Flip:
- [ ] Macintosh XL
- [ ] Macintosh Portable
- [ ] Macintosh LC III
- [ ] Macintosh IIvx
- [ ] Quadra 605
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 750 |
| harvest | done | 126 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 16 |
| obvious | done | 40 |
| recall | done | 11 |
| dupes | done | 0 |
| links | done | 79 |
| precision | failed | 376 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 19:08 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/apple-macintosh-model.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Macintosh XL; Macintosh SE/30, Macintosh 512Ke, Macintosh Color Classic): the owner vets them
- scripts/bank/obvious-draft/apple-macintosh-model.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 24, pass B kept 28 of 410 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Power Mac G4 (design/recall/apple-macintosh-model-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 66/66 answers have a verified link (100%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 66 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 8 | 8 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 14 | 14 |
| Memory leak | 12 | 12 |
| Race condition | 13 | 13 |
| Heisenbug | 15 | 15 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## apple-macintosh-model
_Name an Apple Macintosh model_

Works on my machine:
- [ ] Macintosh SE/30
- [ ] iMac G3
- [ ] Macintosh Color Classic
- [ ] Macintosh Portable
- [ ] Macintosh 512Ke
- [ ] Macintosh Color Classic II
- [ ] other: 

Bit Flip:
- [ ] Macintosh XL
- [ ] Macintosh Portable
- [ ] Macintosh LC III
- [ ] Macintosh IIvx
- [ ] Quadra 605
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 750 |
| harvest | done | 126 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 16 |
| obvious | done | 40 |
| recall | done | 11 |
| dupes | done | 0 |
| links | done | 79 |
| precision | done | 20 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:11 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/apple-macintosh-model.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:37 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): Power Macintosh 5200 (The only evidence is a Wikipedia article titled 'Power Macintosh 5200 LC', which is a namesake for a different model name. Apple's model name is the LC-suffixed form, so the bare name is a truncated variant, not a separate Apple model. Heisenbug is plausible for an obscure 1995 budget machine.))

- Accepted into their suggested tiers as (auto), no source names them (1): Twentieth Anniversary Macintosh.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/apple-macintosh-model.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).
