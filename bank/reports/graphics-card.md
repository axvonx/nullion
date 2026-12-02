# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: graphics card, GPU, graphics, video card, display adapter.

## graphics-card

149 candidates; 113 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| IMPACT ⚠ counts said off-by-one | 3 | 177 | 1139 | 0.97 | heisenbug | judge (override) | heisenbug | — |
| GeForce | 1 | 4 | 100 | 0.80 | npe | counts | off-by-one | — |
| VGA | 22 | 5 | 16 | 0.79 | npe | counts | off-by-one | — |
| AMD Instinct | 0 | 9 | 64 | 0.76 | npe | counts | leak | — |
| Radeon | 6 | 5 | 11 | 0.76 | npe | counts | off-by-one | — |
| Nvidia Tesla | 0 | 5 | 103 | 0.74 | npe | counts | leak | — |
| Mali | 2 | 5 | 17 | 0.73 | npe | counts | leak | — |
| Adreno | 1 | 7 | 11 | 0.70 | npe | counts | leak | — |
| Tegra | 4 | 2 | 17 | 0.66 | npe | counts | leak | — |
| Quadro | 1 | 0 | 19 | 0.35 | leak | counts | npe | — |
| Intel Arc | 0 | 1 | 4 | 0.27 | npe | judge | npe | — |
| Extreme Graphics | 0 | 3 | 0 | 0.27 | race | judge | race | — |
| Intel 810 | 4 | 0 | 0 | 0.20 | race | judge | race | — |
| Voodoo | 4 | 0 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| PowerVR | 4 | 0 | 0 | 0.20 | leak | judge | leak | — |
| Radeon HD 7000 series | 0 | 1 | 1 | 0.19 | leak | judge | leak | — |
| Intel Graphics Technology | 0 | 1 | 1 | 0.19 | leak | judge | leak | — |
| virtio-gpu | 3 | 0 | 0 | 0.17 | race | judge | race | — |
| Matrox Mystique | 1 | 0 | 1 | 0.15 | leak | judge | leak | — |
| GeForce 6 series | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| GeForce 8 series | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| Radeon 9000 series | 0 | 1 | 0 | 0.13 | leak | judge | leak | — |
| Professional Graphics Controller | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| InfiniteReality | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| ANTIC | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Radeon RX 7000 series | 0 | 0 | 2 | 0.10 | npe | judge | npe | — |
| Radeon Pro | 0 | 0 | 2 | 0.10 | leak | judge | leak | — |
| AMD FirePro | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| S3 Savage | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| RIVA TNT2 | 1 | 0 | 0 | 0.09 | leak | judge | leak | — |
| Tseng Labs ET4000 | 1 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| GeForce 400 series | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Nvidia GRID | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Radeon RX 9000 series | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| Hercules Graphics Card | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Orchid Graphics Adapter | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| GeForce 256 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce 2 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce 3 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce 4 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce FX series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce 7 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce 9 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 200 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 900 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 10 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce GTX 16 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce RTX 20 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce RTX 30 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce RTX 40 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce RTX 50 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nvidia Quadro Plex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NV1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RIVA 128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RIVA TNT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RSX Reality Synthesizer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GoForce ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon 500 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon HD 4000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon HD 5000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon RX 5000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon RX 6000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon RX Vega series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon X1000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon X800 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AMD FireMV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATI Rage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ATI Mach ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ATI Wonder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| All-in-Wonder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intel GMA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Intel740 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intel i750 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intel 2700G ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Matrox G200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Matrox G400 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Matrox Parhelia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Voodoo2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Voodoo3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Voodoo 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Voodoo Banshee ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Glaze3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| S3 ViRGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| S3 Trio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| S3 Chrome ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SiS 6326 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SiS 300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Volari V3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VideoCore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hercules InColor Card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Monochrome Display Adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Color Graphics Adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Enhanced Graphics Adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Super VGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Extended Graphics Array ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Multi-Color Graphics Array ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM 8514/A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tandy Graphics Adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Plantronics Colorplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quadram Quadcolor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple 80-Column Text Card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cromemco Dazzler | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| VDM-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroAngelo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QXL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bochs VBE adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VMware SVGA II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IrisVision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NeXTdimension ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visualize EG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inmos G364 framebuffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RealityEngine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SGI VPro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xenos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hollywood ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeForce 100 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 300 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 500 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 600 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 700 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 800M series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon 200 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon 300 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon 400 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon 600 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon 8000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon HD 2000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon HD 3000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon HD 6000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon HD 8000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon X300-X600 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon X700 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon R100 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon R300 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon R400 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Matrox Millennium ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SiS 630/730 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PC Weasel 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elan Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PICA200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amiga Original Chip Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amiga Enhanced Chip Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amiga Advanced Graphics Architecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MOS Technology VIC-II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TMS9918 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yamaha V9938 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sup'R'Terminal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cirrus QEMU adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): IMPACT (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## graphics-card
_Name a graphics card_

Works on my machine:
- [ ] Voodoo2
- [ ] RIVA TNT
- [ ] ATI Rage
- [ ] S3 ViRGE
- [ ] Matrox Mystique
- [ ] other: 

Bit Flip:
- [ ] Cromemco Dazzler
- [ ] PC Weasel 2000
- [ ] IBM 8514/A
- [ ] NeXTdimension
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 19 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 21 |
| aliases | done | 23 |
| recall | failed | 76 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## graphics-card
_Name a graphics card_

Works on my machine:
- [ ] Voodoo2
- [ ] RIVA TNT
- [ ] ATI Rage
- [ ] S3 ViRGE
- [ ] Matrox Mystique
- [ ] other: 

Bit Flip:
- [ ] Cromemco Dazzler
- [ ] PC Weasel 2000
- [ ] IBM 8514/A
- [ ] NeXTdimension
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 19 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 21 |
| aliases | done | 23 |
| recall | done | 73 |
| links | done | 0 |
| precision | done | 18 |
| search | done | 3 |
| report | running |  |

## Pipeline report

Generated 2026-12-02 23:47 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 49/68 well-known probe answers playable (72%, bar 75% for claude-sonnet-5-5); all depths 85/141 (60%); 45 Inbox-only, 11 added to the Inbox; misses: GeForce 8800 GTX, RTX A6000, V100, H200, T4, Tesla K80, Tesla P100, GH200, GB200, L40S, Radeon VII, Radeon R9 290X ... (**

Needs a human look:
- scripts/bank/plans/graphics-card.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Cromemco Dazzler; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 151, pass B kept 117 of 985 harvested lines |
| obvious coverage | PASS | 35/35 obvious answers accepted |
| head recall | FAIL | head 49/68 well-known probe answers playable (72%, bar 75% for claude-sonnet-5-5); all depths 85/141 (60%); 45 Inbox-only, 11 added to the Inbox; misses: GeForce 8800 GTX, RTX A6000, V100, H200, T4, Tesla K80, Tesla P100, GH200, GB200, L40S, Radeon VII, Radeon R9 290X ... (design/recall/graphics-card-probe.md): below 75%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 154 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 49 | 49 |
| Memory leak | 35 | 35 |
| Race condition | 34 | 34 |
| Heisenbug | 33 | 33 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 89.

Source gaps (report only, adopting a source is the owner's call): 57 listed answers the bank lacks; 24 proposed sources exist (design/source-audit/graphics-card.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Cromemco Dazzler**: A 1976 S-100 color graphics board for the Altair-era hobbyist scene, real and well documented but one almost nobody would type.
- **Works on my machine: none**: The proposed picks (Voodoo2, RIVA TNT, ATI Rage, S3 ViRGE, Matrox Mystique) are sincere 90s-nostalgia answers that tech-literate players type as plain knowledge, and none is known as an in-joke or insider shibboleth.

Contenders:

- Bit Flip: PC Weasel 2000: A headless-server card that fakes a VGA adapter and redirects the console over serial, a real oddity almost nobody would think of.
- Bit Flip: NeXTdimension: A 1991 i860-based color accelerator board for NeXT cube workstations, real and verifiable but known only to NeXT fans.
- Bit Flip: IBM 8514/A: IBM's 1987 fixed-function 2D accelerator that preceded XGA, a deep cut but one that retro-PC players do reach for.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## graphics-card
_Name a graphics card_

Works on my machine:
- [ ] Voodoo2
- [ ] RIVA TNT
- [ ] ATI Rage
- [ ] S3 ViRGE
- [ ] Matrox Mystique
- [ ] other: 

Bit Flip:
- [ ] Cromemco Dazzler
- [ ] PC Weasel 2000
- [ ] IBM 8514/A
- [ ] NeXTdimension
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 19 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 21 |
| aliases | done | 23 |
| recall | failed | 81 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
