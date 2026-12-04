# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: computer, microcomputer, home computer.

## home-computer-1980s

55 candidates; 42 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Commodore 64 | 0 | 2 | 1 | 0.80 | off-by-one | judge | off-by-one | — |
| Apple II | 0 | 7 | 1 | 0.80 | off-by-one | judge | off-by-one | — |
| BBC Micro | 0 | 6 | 1 | 0.80 | off-by-one | judge | off-by-one | — |
| MSX | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| ZX Spectrum | 0 | 1 | 0 | 0.25 | off-by-one | judge | off-by-one | — |
| Atari ST | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Acorn Archimedes | 0 | 1 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| TI-99/4A | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| KIM-1 | 0 | 1 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| Altair 8800 | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Commodore PET ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VIC-20 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Commodore Plus/4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Acorn Electron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Acorn Atom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sinclair QL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Timex Sinclair 1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elwro 800 Junior | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| NEC PC-6001 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NEC PC-8801 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sharp MZ-700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp MZ-2500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp X1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sharp X68000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple IIgs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple Macintosh 128K ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pravetz 8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple I ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Commodore 128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Atari 400 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Atari 800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Amiga 500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Cambridge Z88 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEC PC-88VA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp MZ-2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dragon 32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Oric-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Enterprise 64 | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| Jupiter Ace | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| Sinclair ZX81 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sinclair ZX80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Amstrad CPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sord M5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mattel Aquarius ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kaypro II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tandy 1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TRS-80 Color Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TRS-80 Model I ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM PCjr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Osborne 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sega SC-3000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commodore 16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amiga 1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fujitsu FM-7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TK-2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## home-computer-1980s
_Name a home computer from the 1980s_

Works on my machine:
- [ ] Jupiter Ace
- [ ] Enterprise 64
- [ ] Sinclair QL
- [ ] Apple I
- [ ] Acorn Archimedes
- [ ] other: 

Bit Flip:
- [ ] Pravetz 8
- [ ] Elwro 800 Junior
- [ ] Sega SC-3000
- [ ] TK-2000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 175 |
| harvest | done | 31 |
| filter | done | 112 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 12 |
| obvious | done | 49 |
| recall | failed | 88 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## home-computer-1980s
_Name a home computer from the 1980s_

Works on my machine:
- [ ] Jupiter Ace
- [ ] Enterprise 64
- [ ] Sinclair QL
- [ ] Apple I
- [ ] Acorn Archimedes
- [ ] other: 

Bit Flip:
- [ ] Pravetz 8
- [ ] Elwro 800 Junior
- [ ] Sega SC-3000
- [ ] TK-2000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 175 |
| harvest | done | 31 |
| filter | done | 112 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 12 |
| obvious | done | 49 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 8 |
| precision | pending |  |
| report | pending |  |

## home-computer-1980s
_Name a home computer from the 1980s_

Works on my machine:
- [ ] Jupiter Ace
- [ ] Enterprise 64
- [ ] Sinclair QL
- [ ] Apple I
- [ ] Acorn Archimedes
- [ ] other: 

Bit Flip:
- [ ] Pravetz 8
- [ ] Elwro 800 Junior
- [ ] Sega SC-3000
- [ ] TK-2000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 175 |
| harvest | done | 31 |
| filter | done | 112 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 12 |
| obvious | done | 49 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 546 |
| precision | pending |  |
| report | pending |  |

## home-computer-1980s
_Name a home computer from the 1980s_

Works on my machine:
- [ ] Jupiter Ace
- [ ] Enterprise 64
- [ ] Sinclair QL
- [ ] Apple I
- [ ] Acorn Archimedes
- [ ] other: 

Bit Flip:
- [ ] Pravetz 8
- [ ] Elwro 800 Junior
- [ ] Sega SC-3000
- [ ] TK-2000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 175 |
| harvest | done | 31 |
| filter | done | 112 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 12 |
| obvious | done | 49 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 547 |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 19:42 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/home-computer-1980s.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Elwro 800 Junior; Jupiter Ace, Enterprise 64): the owner vets them
- scripts/bank/obvious-draft/home-computer-1980s.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 54, pass B kept 28 of 627 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/home-computer-1980s-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 63/69 answers have a verified link (91%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 69 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 2 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 14 | 14 |
| Race condition | 12 | 12 |
| Heisenbug | 24 | 24 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## home-computer-1980s
_Name a home computer from the 1980s_

Works on my machine:
- [ ] Jupiter Ace
- [ ] Enterprise 64
- [ ] Sinclair QL
- [ ] Apple I
- [ ] Acorn Archimedes
- [ ] other: 

Bit Flip:
- [ ] Pravetz 8
- [ ] Elwro 800 Junior
- [ ] Sega SC-3000
- [ ] TK-2000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 175 |
| harvest | done | 31 |
| filter | done | 112 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 12 |
| obvious | done | 49 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 35 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:11 UTC (Sonnet; precision check 3/6; flagged (stayed in the Inbox): Atari 130XE (A revision within the Atari 8-bit XL/XE line, analogous to excluded per-variant revision names. Wikipedia article 'Atari 8-bit computers' is the only evidence; it covers the family, not a separate entry.); NEC PC-9801 (Primarily a business-oriented Japanese PC line, not one marketed for home use, so it fails the home-oriented qualifier. Wikipedia article 'PC-98' is evidence of existence. Race-tier specialist knowledge is plausible.); Apple IIc (Apple IIc is a variant of the Apple II line; the scope says Apple II variants count under Apple II, not separately. Wikipedia article 'Apple IIc' is evidence of existence, not of a separate entry.))

- Accepted into their suggested tiers as (auto), no source names them (3): Amstrad PCW, FM Towns, Amstrad PC1512.
- Folded into an existing answer as an alias (1): Acorn Archimedes A3000 -> Acorn Archimedes.
- Rejected to design/inbox-rejected/home-computer-1980s.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).
