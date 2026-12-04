# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: operating system.

## mobile-operating-system

66 candidates; 49 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| iOS | 2 | 7 | 68 | 1.00 | off-by-one | counts | off-by-one | — |
| /e/ ⚠ counts said off-by-one | 16 | 16 | 315 | 1.00 | leak | judge (override) | leak | — |
| Replicant ⚠ counts said off-by-one | 1 | 6 | 32 | 0.90 | leak | judge (override) | leak | — |
| Android | 0 | 62 | 179 | 0.80 | npe | counts | off-by-one | — |
| Tizen | 1 | 1 | 0 | 0.33 | npe | judge | npe | — |
| GEOS | 0 | 0 | 5 | 0.17 | heisenbug | judge | heisenbug | — |
| webOS | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| MeeGo | 0 | 1 | 0 | 0.13 | leak | judge | leak | — |
| Symbian | 0 | 0 | 3 | 0.13 | off-by-one | judge | off-by-one | — |
| HarmonyOS | 0 | 0 | 3 | 0.13 | leak | judge | leak | — |
| OpenHarmony | 0 | 0 | 3 | 0.13 | race | judge | race | — |
| Windows Phone | 0 | 0 | 2 | 0.10 | off-by-one | judge | off-by-one | — |
| Windows CE | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Windows Mobile | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| Firefox OS | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| Bada | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| LineageOS | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| iPadOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EPOC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Series 40 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Palm OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BlackBerry OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| BlackBerry 10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BlackBerry Tablet OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows 10 Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fire OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| KaiOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LuneOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sailfish OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Mer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maemo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ubuntu Touch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mobian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GrapheneOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CalyxOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CopperheadOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DivestOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paranoid Android ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OmniROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crDroid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PixelExperience ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Resurrection Remix OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BharOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IodéOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aurora OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qt Extended ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| REX OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Magic Cap | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| PenPoint OS | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Access Linux Platform ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mobilinux ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Series 30 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| S60 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Series 80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Series 90 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nokia Asha platform ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Moblin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nokia X platform ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AliOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OPhone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Openmoko Linux ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MotoMagx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SHR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nura ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AOKP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SlimRoms ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Replicant (counts said off-by-one, now leak), /e/ (counts said off-by-one, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## mobile-operating-system
_Name a smartphone or mobile operating system_

Works on my machine:
- [ ] Maemo
- [ ] Openmoko Linux
- [ ] PenPoint OS
- [ ] Palm OS
- [ ] other: 

Bit Flip:
- [ ] Magic Cap
- [ ] GEOS
- [ ] Series 80
- [ ] Mer
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 12 |
| aliases | done | 25 |
| recall | failed | 83 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## mobile-operating-system
_Name a smartphone or mobile operating system_

Works on my machine:
- [ ] Maemo
- [ ] Openmoko Linux
- [ ] PenPoint OS
- [ ] Palm OS
- [ ] other: 

Bit Flip:
- [ ] Magic Cap
- [ ] GEOS
- [ ] Series 80
- [ ] Mer
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 12 |
| aliases | done | 25 |
| recall | failed | 8 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:18 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Newton OS, Hiptop OS, Familiar Linux, Plasma Mobile.
- Folded into an existing answer as an alias (1): Windows Embedded Handheld -> Windows Mobile.
- Rejected to design/inbox-rejected/mobile-operating-system.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): OpenZaurus.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/mobile-operating-system.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:13 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Windows RT, Maemo Leste.
- Folded into an existing answer as an alias (2): Garnet OS -> Palm OS, Palm OS Cobalt -> Palm OS.
- Rejected to design/inbox-rejected/mobile-operating-system.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:19 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/mobile-operating-system.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Magic Cap; PenPoint OS): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 64, pass B kept 55 of 502 harvested lines |
| obvious coverage | PASS | 15/15 obvious answers accepted |
| head recall | PASS | head 33/34 common and mid probe answers playable (97%); all depths 48/52 (92%); 3 Inbox-only, 1 added to the Inbox; misses: OpenZaurus, LiMo, Fuchsia, BREW (design/recall/mobile-operating-system-probe.md) |
| link coverage | PASS | 56/74 answers have an article (0 found now) (76%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 74 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 13 | 13 |
| Race condition | 33 | 33 |
| Heisenbug | 14 | 14 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 4.

Source gaps (report only, adopting a source is the owner's call): 4 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/mobile-operating-system.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Magic Cap**: A 1994 General Magic PDA OS that shipped on a few Sony and Motorola devices and then vanished, so almost nobody would type it.
- **Works on my machine: PenPoint OS**: GO Corp's 1991 pen-computing OS flopped spectacularly, and its failure is a famous Silicon Valley cautionary tale retold in Jerry Kaplan's memoir Start Up.

Contenders:

- Bit Flip: GEOS: Geoworks' GEOS ran on PDAs and early handhelds, but it is a mainstream-enough PDA name that many quiz players would recognize it.
- Bit Flip: Series 80: Nokia's Series 80 powered its communicator-style smartphones, but it is a known Symbian-family platform rather than an exotic pick.
- Bit Flip: Mer: Mer is the minimal base project behind Sailfish OS, real and verifiable, but its name is short and easy to mistake for a generic word.
- Works on my machine: Openmoko Linux: The open-source FreeRunner hacker phone is a cult favourite, but it is more niche than a show-off's go-to answer.
- Works on my machine: Maemo: Nokia's Linux tablet and N900 platform is a respected cult name, yet most players would see it as second-tier rather than a clever reach.
- Works on my machine: Palm OS: Palm OS is famous and historically important, but it is too mainstream to count as a show-off pick.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## mobile-operating-system
_Name a smartphone or mobile operating system_

Works on my machine:
- [ ] Maemo
- [ ] Openmoko Linux
- [ ] PenPoint OS
- [ ] Palm OS
- [ ] other: 

Bit Flip:
- [ ] Magic Cap
- [ ] GEOS
- [ ] Series 80
- [ ] Mer
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 12 |
| aliases | done | 12 |
| recall | done | 7 |
| links | done | 0 |
| precision | done | 22 |
| search | done | 0 |
| report | running |  |
