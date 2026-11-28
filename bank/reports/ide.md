# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: IDE, integrated development environment, Studio, Builder, Creator.

## ide

25 candidates; 13 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Processing ⚠ counts said off-by-one | 143 | 89 | 1555 | 1.00 | leak | judge (override) | leak | — |
| Visual Studio | 3 | 67 | 93 | 1.00 | off-by-one | counts | off-by-one | — |
| Eclipse | 2 | 36 | 47 | 0.91 | off-by-one | counts | off-by-one | — |
| Visual Studio Code | 2 | 16 | 77 | 0.87 | npe | counts | off-by-one | — |
| Android Studio | 0 | 10 | 9 | 0.48 | leak | counts | npe | — |
| Arduino IDE | 0 | 5 | 10 | 0.42 | leak | counts | npe | — |
| Code::Blocks | 4 | 0 | 4 | 0.35 | womm | pin | npe | — |
| IntelliJ IDEA ⚠ counts said race | 0 | 0 | 21 | 0.28 | off-by-one | judge (override) | off-by-one | — |
| Pharo | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Squeak | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| KDevelop | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| Lazarus | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Geany | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| GNOME Builder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EiffelStudio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DrJava ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pyzo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xwpe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ninja-IDE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spyder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| juCi++ | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| CPEditor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anjuta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Think C ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Symbolics Genera ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Processing (counts said off-by-one, now leak), IntelliJ IDEA (counts said race, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## ide
_Name an IDE_

Works on my machine:
- [ ] Geany
- [ ] DrJava
- [ ] GNOME Builder
- [ ] Lazarus
- [ ] Code::Blocks
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Think C
- [ ] Squeak
- [ ] Processing
- [ ] EiffelStudio
- [ ] Spyder
- [ ] Visual Studio
- [ ] other: 

Bit Flip:
- [ ] EiffelStudio
- [ ] juCi++
- [ ] CPEditor
- [ ] GNOME Builder
- [ ] DrJava
- [ ] Geany
- [ ] Lazarus
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Symbolics Genera
- [ ] Pharo
- [ ] Squeak
- [ ] Processing
- [ ] Spyder
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 454 |
| harvest | done | 8 |
| filter | done | 116 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | failed | 57 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## ide
_Name an IDE_

Works on my machine:
- [ ] Geany
- [ ] DrJava
- [ ] GNOME Builder
- [ ] Lazarus
- [ ] Code::Blocks
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Think C
- [ ] Squeak
- [ ] Processing
- [ ] EiffelStudio
- [ ] Spyder
- [ ] Visual Studio
- [ ] other: 

Bit Flip:
- [ ] EiffelStudio
- [ ] juCi++
- [ ] CPEditor
- [ ] GNOME Builder
- [ ] DrJava
- [ ] Geany
- [ ] Lazarus
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Symbolics Genera
- [ ] Pharo
- [ ] Squeak
- [ ] Processing
- [ ] Spyder
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 454 |
| harvest | done | 8 |
| filter | done | 116 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 9 |
| precision | pending |  |
| report | pending |  |

## ide
_Name an IDE_

Works on my machine:
- [ ] Geany
- [ ] DrJava
- [ ] GNOME Builder
- [ ] Lazarus
- [ ] Code::Blocks
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Think C
- [ ] Squeak
- [ ] Processing
- [ ] EiffelStudio
- [ ] Spyder
- [ ] Visual Studio
- [ ] other: 

Bit Flip:
- [ ] EiffelStudio
- [ ] juCi++
- [ ] CPEditor
- [ ] GNOME Builder
- [ ] DrJava
- [ ] Geany
- [ ] Lazarus
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Symbolics Genera
- [ ] Pharo
- [ ] Squeak
- [ ] Processing
- [ ] Spyder
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 454 |
| harvest | done | 8 |
| filter | done | 116 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 557 |
| precision | pending |  |
| report | pending |  |

## ide
_Name an IDE_

Works on my machine:
- [ ] Geany
- [ ] DrJava
- [ ] GNOME Builder
- [ ] Lazarus
- [ ] Code::Blocks
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Think C
- [ ] Squeak
- [ ] Processing
- [ ] EiffelStudio
- [ ] Spyder
- [ ] Visual Studio
- [ ] other: 

Bit Flip:
- [ ] EiffelStudio
- [ ] juCi++
- [ ] CPEditor
- [ ] GNOME Builder
- [ ] DrJava
- [ ] Geany
- [ ] Lazarus
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Symbolics Genera
- [ ] Pharo
- [ ] Squeak
- [ ] Processing
- [ ] Spyder
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 454 |
| harvest | done | 8 |
| filter | done | 116 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 544 |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 19:44 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/ide.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (juCi++; Geany, Lazarus, Code::Blocks): the owner vets them
- scripts/bank/obvious-draft/ide.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 26, pass B kept 33 of 8176 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/ide-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 53/70 answers have a verified link (76%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 70 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 20 | 20 |
| Memory leak | 5 | 5 |
| Race condition | 17 | 17 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## ide
_Name an IDE_

Works on my machine:
- [ ] Geany
- [ ] DrJava
- [ ] GNOME Builder
- [ ] Lazarus
- [ ] Code::Blocks
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Think C
- [ ] Squeak
- [ ] Processing
- [ ] EiffelStudio
- [ ] Spyder
- [ ] Visual Studio
- [ ] other: 

Bit Flip:
- [ ] EiffelStudio
- [ ] juCi++
- [ ] CPEditor
- [ ] GNOME Builder
- [ ] DrJava
- [ ] Geany
- [ ] Lazarus
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Symbolics Genera
- [ ] Pharo
- [ ] Squeak
- [ ] Processing
- [ ] Spyder
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 454 |
| harvest | done | 8 |
| filter | done | 116 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 35 |
| precision | done | 17 |
| report | running |  |
