# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: arcade, system board, MAME, PCB.

## arcade-system-board

1 candidates; 1 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Data Carddass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: atomiswave, bubble system, cps changer, cps-1, cps-2, cps-3, deco cassette system, exa-arcadia, hyper neo geo 64, naomi, neo geo mvs, nesicaxlive, nesys, nintendo vs. system, polygame master, sega model 2, system 16, system 573, taito type x, taito type x2, tia-mc-1

## Re-source report

2026-12-06 23:57 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 21 -> 22 (1 added). Scope: existing.
- Head recall (probe of 47): 13 -> 13 playable. Still missed (no source names them; add by hand if they belong): Sega Model 3, Sega Model 1, Sega System 18, Sega Lindbergh, NAOMI 2, Sega RingEdge, Sega System 32, Sega Triforce, Sega ST-V, ZN-1, Namco System 22, Namco System 11, Namco System 1, Namco System 246, Namco System 10, Namco System 256, Namco System 12, Namco NA-1, Taito F3 System, Taito F2 System, Taito G-NET, Taito Wolf System, Taito Z System, Taito X System, Konami GX, Irem M92, Irem M72, Atari System 1, Atari System 2, Midway Y-Unit, PlayChoice-10, Nintendo Super System, Sega Chihiro, Namco System ES1.
- Precision on added answers: 1/1 members.
- Sources added to the plan: mamedev/mame/src/mame/capcom.
- Cost: 5 calls, 27,963 tokens in, 21,425 out; 90 s wall (memory 57s, sources 5s, pipeline 16s, names 9s, precision 2s).

### Added, by tier

- **Heisenbug** (1): Data Carddass

## arcade-system-board
_Name an arcade system board_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 1 |
| filter | done | 13 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| aliases | done | 7 |
| recall | failed | 117 |
| links | done | 0 |
| precision | pending |  |
| search | done | 1 |
| report | pending |  |

## arcade-system-board
_Name an arcade system board_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 1 |
| filter | done | 13 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| aliases | done | 7 |
| recall | failed | 48 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (53): Sega Model 3, Sega System 32, Sega System 18, Sega Model 1, Triforce, Sega Lindbergh, NAOMI 2, RingEdge, Sega Chihiro, Sega ST-V, Sega System 24, Sega Hikaru, Namco System 22, Namco System 12, Namco System 11, Namco System 246, Namco NA-1, Namco System 1, Namco System 10, Namco System 256, Namco System 21, Namco System 23, Taito F3, Taito F2 System, Taito Wolf System, Taito G-NET, Konami GX, Atari System 1, Midway Y-Unit, Irem M72, Irem M92, Atari System 2, Midway T-Unit, PlayChoice-10, Nintendo Super System, Sony ZN-1, Namco System ES1, Sega X Board, Sega Y Board, Namco System 2, Taito B System, Taito L System, Irem M107, Konami Hornet, Konami Viper, Midway Seattle, Konami GV System, Sega MegaPlay, Jaleco Mega System 1, Jaleco Mega System 32, Sega Mega-Tech, ST-V, Sega System E.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/arcade-system-board.md: 2.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 15:08 UTC (Sonnet; precision check 7/8; flagged (stayed in the Inbox): Sega Super Scaler (Super Scaler is a rendering technique/label applied to several Sega boards (Space Harrier, Out Run hardware), not a distinct board; the Wikipedia list entry is a category heading, not a system name.))

- Accepted into their suggested tiers as (auto), no source names them (7): Sega Titan Video, Capcom ZN-2, Arcadia, Sega G80, Mega Play, Mega-Tech, V-System.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/arcade-system-board.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

## arcade-system-board
_Name an arcade system board_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 1 |
| filter | done | 13 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| aliases | done | 24 |
| recall | done | 30 |
| links | done | 0 |
| precision | done | 21 |
| search | done | 3 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/arcade-system-board.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 4, pass B kept 4 of 225 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | head 24/24 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 58/59 (98%); 0 Inbox-only, 1 added to the Inbox; misses: Capcom ZN-2 (design/recall/arcade-system-board-probe.md) |
| link coverage | WARN | 15/75 answers have an article (0 found now) (20%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 75 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 10 | 10 |
| Race condition | 29 | 29 |
| Heisenbug | 23 | 23 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 6.

Source gaps (report only, adopting a source is the owner's call): 2 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/arcade-system-board.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## arcade-system-board
_Name an arcade system board_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 1 |
| filter | done | 13 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 1 |
| aliases | done | 24 |
| recall | done | 56 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 4 |
| report | running |  |
