# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Digital Equipment, DEC, PDP, VAX.

## dec-computer

21 candidates; 10 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| VAX | 6 | 152 | 27 | 0.60 | npe | counts | off-by-one | — |
| PDP-11 ⚠ counts said leak | 0 | 42 | 0 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| PDP-8 ⚠ counts said leak | 0 | 10 | 1 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| PDP-10 | 0 | 7 | 0 | 0.35 | womm | pin | off-by-one | — |
| DEC 3000 AXP | 1 | 1 | 0 | 0.32 | leak | judge | leak | — |
| AlphaServer | 0 | 3 | 0 | 0.23 | npe | judge | npe | — |
| DECstation | 1 | 0 | 0 | 0.20 | npe | judge | npe | — |
| LSI-11 | 0 | 2 | 0 | 0.18 | race | judge | race | — |
| MicroVAX | 0 | 2 | 0 | 0.18 | leak | judge | leak | — |
| MicroVAX 3100 | 0 | 1 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| PDP-1 | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| PDP-7 | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Rainbow 100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DECmate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MicroVAX II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jensen | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| PDP-12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Professional 350 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AlphaStation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VAXstation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Multia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): PDP-11 (counts said leak, now off-by-one), PDP-8 (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## dec-computer
_Name a Digital Equipment Corporation computer_

Works on my machine:
- [ ] PDP-10
- [ ] PDP-1
- [ ] PDP-7
- [ ] VAX
- [ ] other: 

Bit Flip:
- [ ] Jensen
- [ ] Multia
- [ ] LSI-11
- [ ] MicroVAX 3100
- [ ] DECmate
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 12 |
| filter | done | 39 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 7 |
| obvious | done | 6 |
| recall | failed | 51 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:56 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/dec-computer.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Jensen; PDP-10, PDP-7, PDP-1): the owner vets them
- scripts/bank/obvious-draft/dec-computer.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 21, pass B kept 9 of 166 harvested lines |
| obvious coverage | PASS | 7/7 obvious answers accepted |
| head recall | PASS | 59/59 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/dec-computer-probe.md) |
| duplicates | WARN | 1 likely duplicate pairs: 'PDP-8/S' duplicates 'PDP-8' |
| link coverage | PASS | 58/58 answers have a verified link (100%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 58 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 14 | 14 |
| Race condition | 26 | 26 |
| Heisenbug | 5 | 5 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## dec-computer
_Name a Digital Equipment Corporation computer_

Works on my machine:
- [ ] PDP-10
- [ ] PDP-1
- [ ] PDP-7
- [ ] VAX
- [ ] other: 

Bit Flip:
- [ ] Jensen
- [ ] Multia
- [ ] LSI-11
- [ ] MicroVAX 3100
- [ ] DECmate
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 12 |
| filter | done | 39 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 7 |
| obvious | done | 6 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 15 |
| precision | done | 15 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:08 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): PDP-11/44, VAX-11/785.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/dec-computer.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).
