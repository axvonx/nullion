# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: ARM, Cortex.

## arm-core

84 candidates; 32 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Cortex-M4 | 2 | 120 | 61 | 0.90 | off-by-one | counts | off-by-one | — |
| Cortex-M0 | 1 | 55 | 25 | 0.86 | npe | counts | npe | — |
| Cortex-M0+ | 1 | 55 | 25 | 0.86 | npe | counts | leak | — |
| Cortex-A53 | 14 | 7 | 26 | 0.81 | npe | counts | off-by-one | — |
| Cortex-M7 | 9 | 7 | 30 | 0.81 | npe | counts | npe | — |
| Cortex-M3 | 3 | 36 | 13 | 0.80 | npe | counts | off-by-one | — |
| Cortex-A9 | 22 | 15 | 11 | 0.78 | npe | counts | npe | — |
| Cortex-A72 | 4 | 6 | 14 | 0.66 | npe | counts | off-by-one | — |
| Cortex-A57 | 6 | 3 | 5 | 0.52 | npe | judge | npe | — |
| Cortex-M33 | 0 | 2 | 17 | 0.46 | leak | counts | leak | — |
| Cortex-M55 | 0 | 1 | 8 | 0.34 | leak | judge | leak | — |
| Neoverse N1 | 1 | 3 | 1 | 0.28 | npe | judge | npe | — |
| Cortex-A76 | 1 | 0 | 5 | 0.28 | npe | judge | npe | — |
| StrongARM | 2 | 1 | 1 | 0.25 | womm | pin | leak | — |
| Cortex-A5 | 3 | 0 | 1 | 0.20 | race | judge | race | — |
| Cortex-A73 | 1 | 0 | 2 | 0.19 | leak | judge | leak | — |
| Cortex-A78 | 1 | 0 | 2 | 0.19 | npe | judge | npe | — |
| Cortex-X925 | 1 | 0 | 2 | 0.19 | race | judge | race | — |
| Neoverse N2 | 1 | 2 | 0 | 0.17 | race | judge | race | — |
| Cortex-M85 | 0 | 1 | 1 | 0.15 | leak | judge | leak | — |
| Cortex-A55 | 1 | 0 | 1 | 0.14 | npe | judge | npe | — |
| Cortex-A725 | 1 | 0 | 1 | 0.14 | race | judge | race | — |
| XScale | 1 | 0 | 1 | 0.14 | womm | pin | leak | — |
| Carmel | 1 | 0 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Cortex-R4 | 0 | 3 | 0 | 0.14 | leak | judge | leak | — |
| Neoverse V2 | 1 | 1 | 0 | 0.13 | race | judge | race | — |
| Feroceon | 3 | 0 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Cortex-M1 | 0 | 2 | 0 | 0.11 | leak | judge | leak | — |
| Cortex-R5 | 0 | 2 | 0 | 0.11 | leak | judge | leak | — |
| Cortex-M23 | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Denver | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Cortex-A715 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-A720 | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Cortex-A77 | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Cortex-A78C | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Cortex-A510 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-A520 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-X1 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-X2 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-X3 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-X4 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Neoverse N3 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Neoverse V1 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Neoverse V3 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| C1-Pro | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| C1-Premium | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| C1-Ultra | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Mohawk | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Kryo | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-A710 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-A35 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cortex-A65 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cortex-A75 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Neoverse E1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| C1-Nano ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| C2-Ultra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM7TDMI ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ARM9TDMI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ARM920T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM926EJ-S ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ARM946E-S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM720T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM740T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM922T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM925T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM940T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM1020E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM1022E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM1026EJ-S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM1136JF-S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM1176JZF-S | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| FA526 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Firestorm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STAR-MC1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cortex-A320 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cortex-M35P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SC000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SC300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cortex-R52 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ARM1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Icestorm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:51 UTC by scripts/bank/pipeline.py (stages built by pipeline v0 (unversioned) + v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/arm-core.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (FA526; ARM1176JZF-S, StrongARM, XScale): the owner vets them
- scripts/bank/obvious-draft/arm-core.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 74, pass B kept 85 of 215 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted |
| head recall | PASS | 52/59 real probe answers playable (88%); 0 Inbox-only, 7 added to the Inbox; misses: Cortex-A32, Cortex-R7, Cortex-R8, Mongoose, Swift, Cyclone, Monsoon (design/recall/arm-core-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 82/87 answers have a verified link (94%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 87 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 22 | 22 |
| Memory leak | 1 | 1 |
| Race condition | 1 | 1 |
| Heisenbug | 59 | 59 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 7.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## arm-core
_Name an ARM core_

Works on my machine:
- [ ] ARM1176JZF-S
- [ ] StrongARM
- [ ] XScale
- [ ] other: 

Bit Flip:
- [ ] Feroceon
- [ ] FA526
- [ ] STAR-MC1
- [ ] ARM1020E
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 52 |
| harvest | done | 12 |
| filter | done | 81 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 10 |
| aliases | done | 12 |
| recall | done | 48 |
| links | done | 31 |
| precision | done | 19 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:12 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Cortex-A32, Cortex-R7, Cortex-R8, Swift, Cyclone, Monsoon.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/arm-core.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:39 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): Blizzard (Not an ARM core. The Wikipedia article is about the game company or a namesake, not a CPU core design. Heisenbug tier is also implausible for a non-answer.))

- Accepted into their suggested tiers as (auto), no source names them (1): Oryon.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/arm-core.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:10 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): Blizzard, Cortex-A17, ARM7EJ-S, ARM966E-S, ARM968E-S, ARM996HS, Avalanche, Cortex-A12, Cortex-A34, Cortex-M52, Cortex-R52+, Cortex-R82, Denver 2, FA626, FA626TE, FA726TE, FMP626TE, Falkor, FA606TE, Hurricane, K12, Krait, Lightning, Marvell PJ4, Qualcomm Oryon, Scorpion.
- Folded into an existing answer as an alias (5): ARM Cortex-A15 -> Cortex-A15, ARM Cortex-A5 -> Cortex-A5, ARM Cortex-A7 -> Cortex-A7, ARM Cortex-A8 -> Cortex-A8, ARM Cortex-A9 -> Cortex-A9.
- Rejected to design/inbox-rejected/arm-core.md: 7.
- Left for you in the Inbox: 21 (21 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:29 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Mongoose (Bare 'Mongoose' is ambiguous and no source ties it to an ARM core; Samsung's core is 'Exynos M1' (codename Mongoose), so it is at best an alias of the Exynos M entries.))

- Accepted into their suggested tiers as (auto), no source names them (17): A64FX, ARM Cortex-A12, ARM Cortex-A17, ARM600, ARM610, ARM710, ARM710T, ARM8, Arm C1, Marvell Sheeva, Qualcomm Krait, X-Gene, Broadcom Brahma-B15, HiSilicon TaiShan v110, Qualcomm Scorpion, Exynos M1, Exynos M3.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/arm-core.md: 0.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 2/3; flagged (stayed in the Inbox): Mongoose (No source line. Mongoose is a Mongoose-V/MIPS radiation-hardened CPU name and not an ARM core. The Wikipedia hit is a namesake animal. Not a verified ARM core.))

- Accepted into their suggested tiers as (auto), no source names them (2): ARM710a, Sheeva.
- Folded into an existing answer as an alias (1): ARM2aS -> ARM2.
- Rejected to design/inbox-rejected/arm-core.md: 4.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:51 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/2; flagged (stayed in the Inbox): X-Gene 2 (Listed on Comparison of ARM processors, but X-Gene 2 is an Applied Micro SoC/chip (Potenza core generation), not a named core design; chips are out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (1): Mongoose.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/arm-core.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 04:44 UTC (Sonnet; its 14 unsure to Opus, which answered 14; precision check 9/10; flagged (stayed in the Inbox): Cortex-M42 (Source line claims announcement in November 2026, which is not corroborated; I cannot confirm that a Cortex-M42 core exists, so I reject it as unverified.))

- Accepted into their suggested tiers as (auto), no source names them (31): ARM1156T2F-S, ARM11MPCore, ARM250, ARM60, ARM700, ARM7DI, ARM7DMI, ARM7TDI, ARM810, ARM9E-S, ARM9EJ-S, Apple Avalanche, Apple Everest, Apple Mistral, Apple Sawtooth, Apple Tempest, Apple Thunder, Apple Twister, Apple Typhoon, Apple Vortex, Apple Zephyr, Applied Micro Helix, Cavium ThunderX, Cavium ThunderX2, Marvell ThunderX3, Neoverse E2, Samsung M1, Samsung M2, Samsung M3, Samsung M4, Samsung M5.
- Folded into an existing answer as an alias (5): Kryo 200 -> Kryo, Kryo 300 -> Kryo, Kryo 400 -> Kryo, Kryo 500 -> Kryo, Kryo 600 -> Kryo.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/arm-core.md: 4.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:08 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): ARM1156, Cortex-X1C.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/arm-core.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:13 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Cortex-R82AE, FTC662, PJ4B, SC100, SC110, SC200, SC210, Saphira.
- Folded into an existing answer as an alias (2): Cortex-R4F -> Cortex-R4, Cortex-R5F -> Cortex-R5.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/arm-core.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/arm-core.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
