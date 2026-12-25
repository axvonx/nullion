# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: GPU.

## gpu-microarchitecture

38 candidates; 14 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Hopper | 8 | 20 | 108 | 1.00 | off-by-one | counts | off-by-one | — |
| Ampere | 17 | 12 | 68 | 0.90 | off-by-one | counts | off-by-one | — |
| Blackwell | 4 | 9 | 114 | 0.85 | npe | counts | off-by-one | — |
| Tesla ⚠ counts said npe | 1 | 11 | 181 | 0.79 | race | judge (override) | race | — |
| Kepler ⚠ counts said npe | 1 | 35 | 33 | 0.76 | race | judge (override) | race | — |
| Turing | 4 | 9 | 33 | 0.75 | npe | counts | off-by-one | — |
| Pascal | 0 | 14 | 79 | 0.73 | npe | counts | off-by-one | — |
| Volta | 0 | 16 | 46 | 0.70 | npe | counts | npe | — |
| Fermi | 0 | 23 | 30 | 0.69 | npe | counts | leak | — |
| Maxwell | 0 | 15 | 38 | 0.68 | npe | counts | npe | — |
| Adreno | 1 | 6 | 11 | 0.53 | leak | counts | leak | — |
| CDNA | 1 | 4 | 8 | 0.46 | race | judge | race | — |
| Feynman | 0 | 4 | 11 | 0.42 | leak | counts | leak | — |
| RDNA | 1 | 3 | 3 | 0.36 | off-by-one | judge | off-by-one | — |
| TeraScale | 0 | 2 | 5 | 0.30 | womm | pin | heisenbug | — |
| Intel Xe | 9 | 1 | 0 | 0.29 | npe | judge | npe | — |
| Celsius | 4 | 0 | 2 | 0.24 | heisenbug | judge | heisenbug | — |
| Rubin ⚠ counts said race | 0 | 0 | 14 | 0.23 | npe | judge (override) | npe | — |
| Kelvin | 0 | 0 | 6 | 0.17 | womm | pin | heisenbug | — |
| Ada Lovelace | 0 | 0 | 5 | 0.15 | leak | judge | leak | — |
| Graphics Core Next | 1 | 0 | 1 | 0.12 | leak | judge | leak | — |
| Evergreen | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Southern Islands | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| RDNA 4 | 0 | 1 | 0 | 0.09 | leak | judge | leak | — |
| Curie | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Rankine | 0 | 0 | 1 | 0.06 | bitflip | pin | heisenbug | — |
| Northern Islands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| R600 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RDNA 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RDNA 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Larrabee | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Sea Islands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R420 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R520 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Kepler (counts said npe, now race), Rubin (counts said race, now npe), Tesla (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## gpu-microarchitecture
_Name a GPU microarchitecture_

Works on my machine:
- [ ] Larrabee
- [ ] Kelvin
- [ ] Cayman
- [ ] TeraScale
- [ ] other: 

Bit Flip:
- [ ] Sea Islands
- [ ] Northern Islands
- [ ] Feynman
- [ ] Rankine
- [ ] Celsius
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 66 |
| harvest | done | 10 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 36 |
| merge | done | 11 |
| obvious | done | 15 |
| recall | failed | 89 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:29 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/gpu-microarchitecture.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Rankine; Larrabee, TeraScale, Kelvin): the owner vets them
- scripts/bank/obvious-draft/gpu-microarchitecture.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 37, pass B kept 34 of 403 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/gpu-microarchitecture-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 62/72 answers have a verified link (86%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 72 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 7 | 7 |
| Race condition | 14 | 14 |
| Heisenbug | 33 | 33 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## gpu-microarchitecture
_Name a GPU microarchitecture_

Works on my machine:
- [ ] Larrabee
- [ ] Kelvin
- [ ] Cayman
- [ ] TeraScale
- [ ] other: 

Bit Flip:
- [ ] Sea Islands
- [ ] Northern Islands
- [ ] Feynman
- [ ] Rankine
- [ ] Celsius
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 66 |
| harvest | done | 10 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 36 |
| merge | done | 11 |
| obvious | done | 15 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 35 |
| precision | done | 21 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:10 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Graphics Synthesizer.
- Folded into an existing answer as an alias (2): GCN 5 -> Graphics Core Next, GCN 3 -> Graphics Core Next.
- Rejected to design/inbox-rejected/gpu-microarchitecture.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:20 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Reality Coprocessor (N64 GPU/RCP is a specific console chip (SGI-designed) rather than a named architecture generation; no list source, memory-only. Borderline, but it's a single chip.))

- Accepted into their suggested tiers as (auto), no source names them (14): RDNA 3.5, Flipper, Gen4, Gen5, Gen6, Gen8, Hollywood, InfiniteReality, Mali, PowerVR, R400, R700, VideoCore, Xe.
- Folded into an existing answer as an alias (8): CDNA 1 -> CDNA, CDNA 2 -> CDNA, CDNA 3 -> CDNA, CDNA 4 -> CDNA, GCN 1 -> Graphics Core Next, TeraScale 1 -> TeraScale, TeraScale 2 -> TeraScale, TeraScale 3 -> TeraScale.
- Rejected to design/inbox-rejected/gpu-microarchitecture.md: 26.
- Left for you in the Inbox: 21 (21 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:04 UTC (Sonnet; precision check 8/10, second sample 1/2; flagged (stayed in the Inbox): Reality Coprocessor (The Nintendo 64 GPU/chip (SGI-designed RCP); a specific chip, not a named architecture generation; no source evidence, only a namesake article.); Arm Mali (Mali is a GPU product line/brand; the scope names the families (Midgard, Bifrost, Valhall) as architectures, and the generic brand alone is an alias. Found on an Nvidia list, which is weak evidence.); Riva TNT2 (RIVA TNT2 is a product line/chip (card family), not a named architecture generation; the architecture would be the TNT/Riva family. Evidence shows only a product listing.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): Intel Graphics Technology Gen11 -> Gen11, Intel Larrabee -> Larrabee, RSX Reality Synthesizer -> RSX.
- Rejected to design/inbox-rejected/gpu-microarchitecture.md: 58.
- Left for you in the Inbox: 43 (42 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 7/10, second sample 10/10; flagged (stayed in the Inbox): PICA200 (PICA200 is Digital Media Professionals' specific GPU chip for the 3DS, a single chip/product rather than a named architecture generation. Evidence line is a description, not a name.); ATI Rage Pro (Rage Pro is a specific chip/product within the Rage family; the architecture/family is Rage. Scope names Rage as the legacy design, so this is a product variant.); Riva TNT2 (TNT2 is a specific product line/chip; the family is Riva TNT. Scope excludes product and SKU names.))

- Accepted into their suggested tiers as (auto), no source names them (24): Arm Mali, ATI Mach, Arctic Islands, NV1, Radeon R400, ATI Rage 128, Riva 128, Riva TNT, UDNA, Intel Extreme Graphics, Intel Extreme Graphics 2, GeForce FX, GMA, Intel Graphics Technology, Intel Graphics Technology Gen12, Intel Graphics Technology Gen5, Intel Graphics Technology Gen6, Intel Graphics Technology Gen7, Intel Graphics Technology Gen7.5, Intel Graphics Technology Gen8, Intel Graphics Technology Gen9, RealityEngine, S3 Savage, S3 ViRGE.
- Folded into an existing answer as an alias (1): 3D Rage -> ATI Rage.
- Rejected to design/inbox-rejected/gpu-microarchitecture.md: 4.
- Left for you in the Inbox: 19 (18 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:55 UTC (Sonnet; its 13 unsure to Opus, which answered 13; precision check 4/10; flagged (stayed in the Inbox): Reality Coprocessor (The Reality Coprocessor is the N64's single graphics/audio chip (a product-level SoC), not a named GPU architecture generation; no source line supports it.); ATI Rage Pro (Rage Pro is a specific product/chip in the Rage family; the Rage family is the architecture name, so this is a SKU.); Riva TNT2 (TNT2 is a product line/chip; the architecture-level names are Riva TNT or the NV generation, so it's a product SKU.); Imageon (Imageon is ATI/Qualcomm's mobile multimedia product line, not an architecture generation; it's a brand rather than a microarchitecture.); Intel i740 (The i740 is a specific graphics chip/product (Intel740), not an architecture generation family.); NV2 (NV2 was a cancelled NVIDIA chip, a single-chip codename rather than a named architecture; listed only as a chip.))

- Accepted into their suggested tiers as (auto), no source names them (4): NV2A, Intel GMA Gen3, Intel GMA Gen4, PICA200.
- Folded into an existing answer as an alias (4): Navi 1x -> RDNA, Navi 2x -> RDNA 2, Navi 3X -> RDNA 3, Navi 4X -> RDNA 4.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/gpu-microarchitecture.md: 3.
- Left for you in the Inbox: 8 (7 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 04:43 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/10; flagged (stayed in the Inbox): GCN 2 (Version of GCN (Graphics Core Next 2nd gen, aka GCN 1.1); a variant of the GCN entry, so an alias, not a new entry.))

- Accepted into their suggested tiers as (auto), no source names them (22): Intel740, Gen9.5, GCN 4, IMG A-Series, IMG B-Series, IMG C-Series, IMG DXD, IMG DXS, IMG DXT, IMG DXTP, IMG EXT, Xe3, Xe3P, Xe4, PowerVR Furian, PowerVR Series 2, Utgard, Xe-HP, Xe-LPG, Xe-LPG+, Xe2-HPG, Xe2-LPG.
- Folded into an existing answer as an alias (4): ATI Rage Pro -> ATI Rage, Gen 12.1 -> Xe-LP, Gen 12.7 -> Xe-HPG, Gen12.2 -> Xe-LP.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/gpu-microarchitecture.md: 0.
- Left for you in the Inbox: 8 (7 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:09 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 3/4; flagged (stayed in the Inbox): Fahrenheit (Fahrenheit was a Microsoft/SGI graphics API project (Fahrenheit Scene Graph), not a GPU microarchitecture; the Wikipedia hit is a namesake. Not a GPU architecture.))

- Accepted into their suggested tiers as (auto), no source names them (3): MIAOW, Nyuzi, Pixel-Planes.
- Folded into an existing answer as an alias (2): Gen 12.5 -> Xe-HPG, GCN 2 -> Graphics Core Next.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/gpu-microarchitecture.md: 2.
- Left for you in the Inbox: 6 (5 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:07 UTC (Sonnet; its 29 unsure to Opus, which answered 29; precision check 8/10, second sample 7/10; below 90%: every accepted line reviewed (16 more, 5 more flagged); flagged (stayed in the Inbox): TrueGPU (Lisuan's TrueGPU is a marketing/brand name for its GPU line (G100) rather than a confirmed architecture name; unsure it names a generation.); Rendition Vérité V1000 (V1000 is a specific chip/product; the architecture family is Vérité, so this is a die/SKU rather than the architecture name.); Photon (Not sure it exists as a PowerVR architecture; no source names it, and PowerVR's generations are Series/Rogue/Photon-era is uncertain. Photon is the name of Imagination's CXT ray tracing architecture level but is not a standalone generation name I can confirm.); VSA-100 (VSA-100 is a specific chip (Voodoo4/5 silicon, Napalm), not a named architecture family; a chip die rather than the architecture.); Voodoo3 (Voodoo3 is a product line (cards/SKUs) from 3dfx rather than an architecture name. Scope names Voodoo as a legacy design family, so the generic Voodoo would count but a numbered product line is a product.); Apple9 (This is a Metal feature-set family label (Apple GPU family 9), not a vendor architecture name. It is a variant of the Apple G-series entries and would be an alias, and there is no source.); Voodoo Banshee (Voodoo Banshee is a specific product/chip (a card line), not a named architecture generation; the scope excludes SKUs and single chips.); Sudi (Moore Threads' architecture is named MUSA generations (Sudi is a Moore Threads GPU/chip name, not confirmed as an architecture); no source line; only a disambiguation page. Unsure it exists as an architecture.); Voodoo2 (Voodoo2 is a specific graphics card product (SST-2 chipset generation), listed in Wikipedia Category:Graphics cards; it is a product, not an architecture name. The 3dfx architecture family is Voodoo.); Ventus (Ventus GPGPU is a research/open-source RISC-V GPGPU project; no source line and only a disambiguation page. Unsure it is a named architecture, so rejected.))

- Accepted into their suggested tiers as (auto), no source names them (26): Reality Coprocessor, NV2, Riva TNT2, AGX, Albiorix, Apple6, Blackhole, S3 Chrome, Chunxiao, FlexGrip, GLINT, Huagang, Maleoon, Permedia, Pinghu, PixelFlow, PowerVR CLX2, PowerVR MBX, Quyuan, Simty, VideoCore VI, Vivante GC, Vortex, Vérité, Glaze3D, Nvidia NV1.
- Folded into an existing answer as an alias (2): Voodoo Graphics -> Voodoo, Voodoo Rush -> Voodoo.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/gpu-microarchitecture.md: 22.
- Left for you in the Inbox: 13 (12 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Polaris (Arctic Islands) -> Polaris.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/gpu-microarchitecture.md: 10.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
