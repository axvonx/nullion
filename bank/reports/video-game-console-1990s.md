# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: game console, console.

## video-game-console-1990s

26 candidates; 26 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Nintendo 64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | off-by-one |
| Super Nintendo Entertainment System ⚠ no evidence | 0 | 0 | 1 | 0.00 | off-by-one | judge | off-by-one | off-by-one |
| PlayStation ⚠ no evidence | 0 | 4 | 4 | 0.00 | off-by-one | judge | off-by-one | off-by-one |
| Sega Saturn ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | npe |
| Virtual Boy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | leak ≠ |
| Amiga CD32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | womm ≠ |
| Atari Jaguar ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | womm ≠ |
| 3DO ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | heisenbug ≠ |
| Pioneer LaserActive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | heisenbug ≠ |
| Neo Geo AES ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | heisenbug ≠ |
| Neo Geo CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | heisenbug ≠ |
| Dreamcast ⚠ no evidence | 1 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | npe ≠ |
| Game Gear ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | npe ≠ |
| Philips CD-i ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | womm ≠ |
| Sega Nomad ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | heisenbug ≠ |
| Bandai Pippin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | leak ≠ |
| FM Towns Marty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | race |
| Tiger Game.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | race |
| Sega Pico ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | race |
| Amstrad GX4000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | heisenbug ≠ |
| PC-FX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | race ≠ |
| Casio Loopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | npe ≠ |
| Bandai Playdia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | heisenbug |
| Super A'Can ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | bitflip ≠ |
| WonderSwan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | leak ≠ |
| Neo Geo Pocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | race |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): 3DO (file heisenbug, scored npe), Pioneer LaserActive (file heisenbug, scored leak), Neo Geo AES (file heisenbug, scored npe), Neo Geo CD (file heisenbug, scored leak), Sega Nomad (file heisenbug, scored leak), Casio Loopy (file npe, scored heisenbug)

In the bank file but not scored: game boy color, turboduo


## Precision sample

20/20 sampled answers are members (100%); 9/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 16:25 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/video-game-console-1990s.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 27, pass B kept 10 of 1907 harvested lines |
| obvious coverage | PASS | 9/9 obvious answers accepted |
| head recall | PASS | 28/31 real probe answers playable (90%); 3 Inbox-only, 0 added to the Inbox; misses: Watara Supervision, Gamate, Mega Duck (design/recall/video-game-console-1990s-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 28/28 answers have a verified link (100%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 9/20 with acceptable tier |
| answer count | WARN | 28 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 4 | 4 |
| Race condition | 5 | 5 |
| Heisenbug | 7 | 7 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 3.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## video-game-console-1990s
_Name a video game console from the 1990s_

Works on my machine:
- [ ] Atari Jaguar
- [ ] Philips CD-i
- [ ] Sega Pico
- [ ] Amiga CD32
- [ ] Virtual Boy
- [ ] Sega Saturn
- [ ] other: 

Bit Flip:
- [ ] Casio Loopy
- [ ] Bandai Playdia
- [ ] Super A'Can
- [ ] Pioneer LaserActive
- [ ] 3DO
- [ ] Virtual Boy
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 671 |
| harvest | done | 238 |
| filter | done | 56 |
| compare | done | 0 |
| escalate | done | 38 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 0 |
| precision | done | 14 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:13 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Watara Supervision, Gamate, Mega Duck.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/video-game-console-1990s.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:20 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): TurboExpress, Tiger R-Zone, Commodore CDTV, Commodore 64 Games System.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/video-game-console-1990s.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:15 UTC (Sonnet; precision check 3/4; flagged (stayed in the Inbox): PC Engine GT (PC Engine GT (1990) is a real handheld, but the answer string is a concatenation of PC Engine GT, TurboExpress and PC Engine LT, which are regional names and variants of one handheld. It is a prose fragment as written, and the canonical entry would be TurboExpress.))

- Accepted into their suggested tiers as (auto), no source names them (3): R-Zone, Tandy Video Information System, Barcode Battler.
- Folded into an existing answer as an alias (3): Sega Genesis Nomad -> Sega Nomad, Neo Geo -> Neo Geo AES, Super Famicom/Super NES -> Super Nintendo Entertainment System.
- Rejected to design/inbox-rejected/video-game-console-1990s.md: 16.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:44 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): PC Engine GT.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/video-game-console-1990s.md: 7.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:30 UTC (Sonnet; precision check 3/4; flagged (stayed in the Inbox): Palmtex Portable Videogame System (Palmtex handheld was released in 1989 (Wikipedia list of handheld consoles), so it falls before the 1990 cutoff; not a 1990s console.))

- Accepted into their suggested tiers as (auto), no source names them (3): Design Master Denshi Mangajuku, Game Axe, Game Master.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/video-game-console-1990s.md: 1.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:02 UTC (Sonnet; its 11 unsure to Opus, which answered 11; precision check 0/3; flagged (stayed in the Inbox): PocketStation (PocketStation (1999) is a memory card peripheral/handheld add-on that needs a PlayStation, so it is out as an add-on rather than a standalone console.); Pegasus (Pegasus is a Polish Famicom/NES clone (early 1990s) and the Wikipedia article is a clone console; the generic name is ambiguous and it is a variant of the NES hardware, so rejected.); Dendy (Dendy is a Russian clone of the NES/Famicom (1992), a regional hardware clone of a pre-1990 console design; the source lists it as a series of consoles, but it is better treated as a Famicom clone and not a distinct 1990s console entry. Unsure it fits, so rejected.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/video-game-console-1990s.md: 8.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:07 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Sega Mega Jet -> Sega Genesis.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/video-game-console-1990s.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 21:50 UTC (Sonnet; its 7 unsure to Opus, which answered 6; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Dendy, Pegasus, CPS Changer, Koei PasoGo.
- Folded into an existing answer as an alias (3): Sega Multi-Mega -> Sega Genesis, Wondermega -> Sega Genesis, Yamaha Copera -> Sega Pico.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/video-game-console-1990s.md: 3.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Capcom Power System Changer -> CPS Changer.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/video-game-console-1990s.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
