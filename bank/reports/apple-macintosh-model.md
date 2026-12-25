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
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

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

### 2026-12-07 05:14 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (147): Power Macintosh 5200, Apple Network Server 500, Apple Network Server 700/150, Apple Network Server 700/200, PowerBook Duo 210, Macintosh IIcx, Macintosh IIvi, Macintosh IIx, Macintosh LC 630, Mac mini Server, Macintosh Server G3, MacBook, Macintosh LC 520, Macintosh LC 550, Macintosh LC 575, Macintosh LC 580, Macintosh LC III+, Macintosh Quadra 610, Macintosh Quadra 650, Macintosh Quadra 660AV, Macintosh Quadra 840AV, Macintosh Quadra 900, Macintosh SE FDHD, Network Server 500, Network Server 700, Performa 200, Performa 250, Performa 275, Performa 400, Performa 405, Performa 410, Performa 430, Performa 450, Performa 460, Performa 466, Performa 467, Performa 476, Performa 5200CD, Performa 5210CD, Performa 5215CD, Performa 5220CD, Performa 5260CD, Performa 5270CD, Performa 5280CD, Performa 5300CD, Performa 5320CD, Performa 5400CD, Performa 5410CD, Performa 5420CD, Performa 5430CD, Performa 5440CD, Performa 550, Performa 560, Performa 575, Performa 576, Performa 577, Performa 578, Performa 580CD, Performa 588CD, Performa 600, Performa 6110CD, Performa 6112CD, Performa 6115CD, Performa 6116CD, Performa 6117CD, Performa 6118CD, Performa 6200CD, Performa 6205CD, Performa 6210CD, Performa 6214CD, Performa 6216CD, Performa 6218CD, Performa 6220CD, Performa 6230CD, Performa 6260CD, Performa 6290CD, Performa 630, Performa 6300CD, Performa 630CD, Performa 6310CD, Performa 6320, Performa 635CD, Performa 636, Performa 6360, Performa 636CD, Performa 637CD, Performa 640CD, Performa 6410, Performa 6420, Power Macintosh 4400, Power Macintosh 5200 LC, Power Macintosh 5260, Power Macintosh 5300 LC, Power Macintosh 5400, Power Macintosh 5500, Power Macintosh 6200, Power Macintosh 6300, Power Macintosh 6400, Power Macintosh 6500, Power Macintosh 7200, Power Macintosh 7220, Power Macintosh 7300, Power Macintosh 7600, Power Macintosh 8200, Power Macintosh 8500, Power Macintosh 9600, Power Macintosh G3 All-in-One, Power Macintosh G3 Minitower, PowerBook 140, PowerBook 145, PowerBook 145B, PowerBook 150, PowerBook 160, PowerBook 165, PowerBook 165c, PowerBook 180, PowerBook 180c, PowerBook 190, PowerBook 190cs, PowerBook 3400c, PowerBook 520, PowerBook 520c, PowerBook 5300c, PowerBook 540, PowerBook 540c, PowerBook 550c, PowerBook Duo 2300c, PowerBook Duo 250, PowerBook Duo 270c, PowerBook Duo 280, PowerBook G3, PowerBook G4 Aluminum 17, Workgroup Server 60, Workgroup Server 6150, Workgroup Server 7250, Workgroup Server 7350, Workgroup Server 8150, Workgroup Server 8550, Workgroup Server 9150, Workgroup Server 9650, Xserve G4, Xserve G5, iBook, iBook G3 Dual USB, iBook SE, Performa 631CD, Performa 638CD.
- Folded into an existing answer as an alias (20): 512Ke -> Macintosh 512Ke, 660AV -> Macintosh Centris 660AV, Mac mini G4 -> Mac mini, MacBook Air 11-inch -> MacBook Air, MacBook Air 13-inch -> MacBook Air, MacBook Air 15-inch -> MacBook Air, MacBook Pro 13-inch -> MacBook Pro, MacBook Pro 14-inch -> MacBook Pro, MacBook Pro 15-inch -> MacBook Pro, MacBook Pro 16-inch -> MacBook Pro, MacBook Pro 17-inch -> MacBook Pro, MacBook Pro with Touch Bar -> MacBook Pro, Macintosh Centris/Quadra 660AV -> Macintosh Centris 660AV, eMac G4 1.0 GHz -> eMac, eMac G4 800 MHz -> eMac, iMac 17-inch -> iMac, iMac 20-inch -> iMac, iMac 21.5-inch -> iMac, iMac 24-inch -> iMac, iMac 27-inch -> iMac.
- Rejected to design/inbox-rejected/apple-macintosh-model.md: 6.
- Left for you in the Inbox: 26 (19 unsure, 7 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:28 UTC (Sonnet; precision check 5/6; flagged (stayed in the Inbox): PowerBook 550 (No Apple PowerBook 550 exists; the Wikipedia article is the 500 series (PowerBook 520, 540, 550c). The name lacks the c suffix and is not a real model name.))

- Accepted into their suggested tiers as (auto), no source names them (5): Power Macintosh G4, Macintosh Centris 610, Macintosh Centris 650, Power Macintosh 6300/120, PowerBook 3400.
- Folded into an existing answer as an alias (1): 840AV -> Macintosh Quadra 840AV.
- Rejected to design/inbox-rejected/apple-macintosh-model.md: 4.
- Left for you in the Inbox: 18 (11 unsure, 7 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): PowerBook 550 (Not a known Apple model: the PowerBook 500 series had the 520, 520c, 540, 540c, 550c. 'PowerBook 550' is not Apple's name and the list entry was reconstructed, so unreliable; at best a variant of the 550c.))

- Accepted into their suggested tiers as (auto), no source names them (1): 12-inch MacBook.
- Folded into an existing answer as an alias (1): Power Mac G4 -> Power Macintosh G4.
- Rejected to design/inbox-rejected/apple-macintosh-model.md: 1.
- Left for you in the Inbox: 17 (10 unsure, 7 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:51 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 0/2; flagged (stayed in the Inbox): Macintosh NC (Mac NC was a Mac-based Network Computer prototype, not a shipped Macintosh model; the scope allows only models Apple sold. It is listed on List of Mac models, but as an unreleased prototype. Out as a machine that never shipped.); PowerBook 550 (PowerBook 550 is not a real Apple model. The PowerBook 500 series had the 520, 520c, 540 and 540c. A '550' appears in no Apple documentation I know, so I cannot confirm it exists, despite the evidence line that claims the list entry.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (8): Macintosh Centris/Quadra 610 -> Macintosh Quadra 610, Macintosh Centris/Quadra 650 -> Macintosh Quadra 650, Power Mac G4 Graphite -> Power Macintosh G4, Power Mac G4 Quicksilver -> Power Macintosh G4, PowerBook 1400c/cs -> PowerBook 1400, Xserve G4 Cluster Node -> Xserve G4, Xserve G5 Cluster Node -> Xserve G5, iBook G3 Snow 14-inch -> iBook G3.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/apple-macintosh-model.md: 0.
- Left for you in the Inbox: 9 (2 unsure, 0 proposed aliases, 7 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:09 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 1/2; flagged (stayed in the Inbox): PowerBook 550 (Real shipped model? No: the PowerBook 500 series comprised the 520, 540, 550c, so the 'PowerBook 550' name does not match a real Apple model (the real one is PowerBook 550c). The list entry may be a misspelling/variant of PowerBook 550c, so it is not a distinct answer.))

- Accepted into their suggested tiers as (auto), no source names them (1): Macintosh NC.
- Folded into an existing answer as an alias (2): MacBook Air M1 -> MacBook Air, MacBook Pro with Retina display -> MacBook Pro.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/apple-macintosh-model.md: 0.
- Left for you in the Inbox: 8 (1 unsure, 0 proposed aliases, 7 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:13 UTC (Sonnet; its 11 unsure to Opus, which answered 11; precision check 9/10; flagged (stayed in the Inbox): PowerBook G3 Series (A series name covering several models, not a single model; out per scope (bare series names). Not a model answer.))

- Accepted into their suggested tiers as (auto), no source names them (26): Macintosh Performa 5200, Macintosh Performa 5400, Macintosh Performa 6200, Power Mac G4 Digital Audio, Power Mac G4 Mirrored Drive Doors, Power Macintosh G3 Blue and White, PowerBook G3 Lombard, PowerBook G3 Pismo, PowerBook G3 Wallstreet, PowerBook G4 12-inch, PowerBook G4 Aluminum, iMac DV, iMac with Retina 5K display, Macintosh 20th Anniversary, Apple Workgroup Server 9150, MacBook Neo, Apple Network Server, Performa 520, Performa 5260/120, Performa 5280/120, Performa 5430, Performa 5440, Performa 600CD, Performa 6320CD, PowerBook 1400c, PowerBook FireWire.
- Folded into an existing answer as an alias (23): PowerBook 550 -> PowerBook 550c, Mac Studio (2025) -> Mac Studio, Mac mini (M4) -> Mac mini, MacBook Air (M3) -> MacBook Air, MacBook Air 13-inch (M3) -> MacBook Air, MacBook Air 13-inch (M4) -> MacBook Air, MacBook Pro (M4) -> MacBook Pro, MacBook Pro 14-inch (M3) -> MacBook Pro, MacBook Pro 14-inch (M5) -> MacBook Pro, iBook G3 Clamshell -> iBook G3, iMac 24-inch (M3) -> iMac, iMac 24-inch (M4) -> iMac, Macintosh -> Macintosh 128K, Performa 5300CD DE -> Performa 5300CD, Performa 560 Money Edition -> Performa 560, Performa 630CD DOS Compatible -> Performa 630CD, Performa 6400/180 -> Performa 6400, Performa 6400/200 -> Performa 6400, Performa 6400 /200 Video Editing Edition -> Performa 6400, Performa 640CD DOS Compatible -> Performa 640CD, Power Macintosh 6100/60 -> Power Macintosh 6100, Power Macintosh 6300/160 -> Power Macintosh 6300, PowerBook G3 Kanga -> PowerBook G3.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/apple-macintosh-model.md: 11.
- Left for you in the Inbox: 13 (5 unsure, 0 proposed aliases, 8 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Performa 5400/160, Performa 5400/180.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/apple-macintosh-model.md: 1.
- Left for you in the Inbox: 10 (2 unsure, 0 proposed aliases, 8 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
