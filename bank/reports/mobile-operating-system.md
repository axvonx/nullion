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

### 2026-12-07 02:19 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): LiMo (LiMo was a Linux Mobile foundation and platform; it is a real mobile Linux platform but evidence is only a disambiguation page and memory. It is an alliance/platform rather than a clearly named OS, so unsure it qualifies.))

- Accepted into their suggested tiers as (auto), no source names them (10): /e/OS, Baidu Yi, Capyloon, DebianN900, HarmonyOS NEXT, JingOS, Kin OS, MontaVista MotoMAGX, OpenEZX, QtMoko.
- Folded into an existing answer as an alias (28): Android 3.0 Honeycomb -> Android, Android 4.0 Ice Cream Sandwich -> Android, Android 5.0 Lollipop -> Android, Android 7.0 Nougat -> Android, Android 8.0 Oreo -> Android, EPOC32 -> EPOC, iOS 10 -> iOS, iOS 11 -> iOS, iOS 12 -> iOS, iOS 13 -> iOS, iOS 14 -> iOS, iOS 15 -> iOS, iOS 16 -> iOS, iOS 17 -> iOS, iOS 18 -> iOS, iOS 26 -> iOS, iOS 4 -> iOS, KDE Plasma Mobile -> Plasma Mobile, Pocket PC -> Windows CE, Symbian^3 -> Symbian, iOS 5 -> iOS, iOS 6 -> iOS, iOS 7 -> iOS, iOS 8 -> iOS, iOS 9 -> iOS, iPhone OS 2 -> iOS, iPhone OS 3 -> iOS, webOS OSE -> webOS.
- Rejected to design/inbox-rejected/mobile-operating-system.md: 0.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 3/4; flagged (stayed in the Inbox): LiMo (LiMo (Linux Mobile Foundation) was a Linux-based mobile platform/foundation, not a distinct OS name people use; no source line, only a disambiguation page, so existence as an OS is uncertain. Unsure, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (3): Nokia X software platform, Series 60, Smart Feature OS.
- Folded into an existing answer as an alias (2): Android Go -> Android, iOS 27 -> iOS.
- Rejected to design/inbox-rejected/mobile-operating-system.md: 4.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:13 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): LiMo (LiMo (Linux Mobile Foundation) was a platform/foundation for mobile Linux, not a single named OS; no source line supports it and the Wikipedia hit is only a disambiguation page. Unsure it counts, so rejected.))

- Accepted into their suggested tiers as (auto), no source names them (1): QuantumSTEP.
- Folded into an existing answer as an alias (4): B2G OS -> Firefox OS, Maemo 5 -> Maemo, MeeGo Harmattan -> MeeGo, PenGEOS -> GEOS.
- Rejected to design/inbox-rejected/mobile-operating-system.md: 5.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 8/9; flagged (stayed in the Inbox): BREW (Binary Runtime Environment for Wireless is an application platform/runtime for feature phones (Qualcomm), not an OS itself, so it is out under app platforms; listed on Wikipedia mobile OS pages but scope excludes app platforms.))

- Accepted into their suggested tiers as (auto), no source names them (8): Fuchsia, NITDroid, Cherry OS, Moebian, Fira OS, LeWa OS, SavaJe, Uhuru Mobile.
- Folded into an existing answer as an alias (4): Jolla Phone -> Sailfish OS, iPadOS 27 -> iPadOS, Pocket PC 2000 -> Windows CE, Pocket PC 2002 -> Windows CE.
- Rejected to design/inbox-rejected/mobile-operating-system.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:43 UTC (Sonnet; its 5 unsure to Opus, which answered 3; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): LiMo, BREW.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/mobile-operating-system.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:00 UTC (Sonnet; its 17 unsure to Opus, which answered 15; precision check 7/10, second sample 1/2; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): GerdaOS (Unsure it exists as a distinct OS; Gerda is a KaiOS-related name at best, an alias/variant, and no source line names it.); PalmDOS (PalmDOS is Digital Research's DOS variant for Palmtop PCs (DR-DOS), a DOS system rather than a phone/PDA OS in the listed sense; it appears on the Symbian page only as a navbox entry.); Kupfer (Kupfer is a Linux-based project for Android-style/ARM devices, but it is a distro/build tool, not clearly a mobile OS; unsure, no source.); PureOS (PureOS is Purism's Debian-based general-purpose Linux distribution. It runs on the Librem 5 phone but is also a desktop/laptop distro, so it falls under the Out rule for Linux distributions. The Wikipedia Mobile Linux category listing doesn't make it a mobile-only OS.))

- Accepted into their suggested tiers as (auto), no source names them (8): China Operating System, H5OS, Indus OS, MOAP, Mobile NixOS, MoCor, Sirin OS, Volla OS.
- Folded into an existing answer as an alias (9): EPOC16 -> EPOC, SIBO -> EPOC, Smartphone 2002 -> Windows Mobile, Symbian Anna -> Symbian, Symbian Belle -> Symbian, S60 5th Edition -> Symbian, Symbian^1 -> Symbian, Symbian^2 -> Symbian, UBports -> Ubuntu Touch.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/mobile-operating-system.md: 48.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:13 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/mobile-operating-system.md: 4.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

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
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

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
