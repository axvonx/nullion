# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: graphics, rendering, game, shader, GPU.

## game-graphics-setting

87 candidates; 22 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| windowed mode | 17 | 121 | 1041 | 0.98 | off-by-one | counts | npe | — |
| shadow quality | 2 | 150 | 385 | 0.93 | off-by-one | counts | off-by-one | — |
| contrast ⚠ counts said off-by-one | 2 | 84 | 2878 | 0.91 | leak | judge (override) | leak | — |
| HDR | 3 | 86 | 167 | 0.87 | npe | counts | npe | — |
| particle quality | 0 | 476 | 643 | 0.80 | npe | counts | leak | — |
| ray tracing | 0 | 214 | 341 | 0.76 | npe | counts | npe | — |
| sharpening | 1 | 22 | 563 | 0.74 | npe | counts | leak | — |
| anisotropic filtering | 0 | 60 | 195 | 0.65 | npe | counts | leak | — |
| global illumination | 0 | 81 | 117 | 0.65 | npe | counts | leak | — |
| brightness | 2 | 8 | 119 | 0.63 | npe | counts | npe | — |
| path tracing ⚠ counts said npe | 0 | 46 | 128 | 0.61 | race | judge (override) | race | — |
| depth of field | 0 | 56 | 48 | 0.56 | npe | counts | leak | — |
| tessellation | 0 | 50 | 49 | 0.56 | leak | counts | race | — |
| anti-aliasing ⚠ counts said leak | 0 | 41 | 53 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| motion blur | 0 | 19 | 126 | 0.54 | leak | counts | npe | — |
| NVIDIA Reflex | 0 | 33 | 49 | 0.52 | leak | counts | race | — |
| scanlines | 3 | 11 | 4 | 0.50 | leak | counts | race | — |
| refresh rate | 2 | 6 | 18 | 0.50 | leak | counts | npe | — |
| field of view | 0 | 7 | 197 | 0.49 | leak | counts | npe | — |
| upscaling | 1 | 5 | 53 | 0.49 | leak | counts | leak | — |
| bloom | 0 | 19 | 48 | 0.48 | leak | counts | leak | — |
| gamma | 0 | 9 | 58 | 0.44 | leak | counts | leak | — |
| subsurface scattering ⚠ counts said leak | 0 | 14 | 29 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| tone mapping | 0 | 16 | 23 | 0.42 | leak | counts | race | — |
| ambient occlusion | 0 | 14 | 26 | 0.42 | leak | counts | leak | — |
| SSAA | 0 | 18 | 14 | 0.40 | leak | counts | race | — |
| stereoscopic 3D ⚠ counts said leak | 0 | 25 | 7 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| color grading | 0 | 6 | 29 | 0.37 | leak | counts | race | — |
| frame generation | 0 | 5 | 30 | 0.36 | leak | counts | race | — |
| vignette | 0 | 7 | 18 | 0.35 | leak | counts | race | — |
| model detail | 0 | 0 | 163 | 0.32 | race | counts | leak | — |
| render scale | 0 | 4 | 14 | 0.30 | race | counts | leak | — |
| lens flare | 0 | 7 | 6 | 0.29 | leak | judge | leak | — |
| dynamic resolution scaling | 0 | 4 | 10 | 0.28 | race | counts | race | — |
| lens distortion | 0 | 3 | 13 | 0.27 | race | counts | race | — |
| texture quality ⚠ counts said race | 0 | 0 | 82 | 0.27 | off-by-one | judge (override) | off-by-one | — |
| dithering | 0 | 2 | 18 | 0.27 | race | counts | race | — |
| MLAA | 0 | 2 | 16 | 0.26 | race | counts | heisenbug | — |
| adaptive sync | 2 | 0 | 2 | 0.23 | race | judge | race | — |
| bump mapping | 0 | 6 | 2 | 0.22 | race | judge | race | — |
| film grain | 0 | 5 | 2 | 0.21 | leak | judge | leak | — |
| TSR | 0 | 1 | 9 | 0.20 | heisenbug | judge | heisenbug | — |
| MSAA | 0 | 2 | 3 | 0.17 | leak | judge | leak | — |
| cel shading | 0 | 2 | 3 | 0.17 | race | judge | race | — |
| PhysX | 0 | 1 | 5 | 0.17 | race | judge | race | — |
| draw distance ⚠ counts said heisenbug | 0 | 0 | 13 | 0.16 | npe | judge (override) | npe | — |
| V-Sync | 1 | 1 | 0 | 0.16 | off-by-one | judge | off-by-one | — |
| TAA | 0 | 1 | 4 | 0.15 | race | judge | race | — |
| graphics preset | 0 | 1 | 3 | 0.14 | npe | judge | npe | — |
| god rays | 0 | 4 | 0 | 0.13 | race | judge | race | — |
| DLSS Ray Reconstruction | 0 | 1 | 2 | 0.12 | race | judge | race | — |
| chromatic aberration | 0 | 0 | 5 | 0.11 | race | judge | race | — |
| fps limit | 0 | 0 | 4 | 0.10 | npe | judge | npe | — |
| DLSS | 0 | 0 | 4 | 0.10 | npe | judge | npe | — |
| FSR | 0 | 0 | 4 | 0.10 | leak | judge | leak | — |
| eye adaptation | 0 | 0 | 4 | 0.10 | race | judge | race | — |
| volumetric lighting | 0 | 0 | 4 | 0.10 | leak | judge | leak | — |
| SSAO | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| variable rate shading | 0 | 1 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| effects quality | 0 | 0 | 3 | 0.09 | leak | judge | leak | — |
| DLAA | 0 | 0 | 3 | 0.09 | race | judge | race | — |
| ray-traced ambient occlusion | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| per-pixel lighting | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| integer scaling | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| lighting quality | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| fullscreen | 0 | 1 | 0 | 0.06 | off-by-one | judge | off-by-one | — |
| parallax occlusion mapping | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| borderless windowed | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| volumetric fog | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| PCSS | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| reflection quality | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| FXAA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| screen space reflections ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XeSS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| foliage density ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SMAA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HBAO+ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FidelityFX CACAO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MetalFX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| triple buffering ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Anti-Lag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FidelityFX CAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FSR Ray Regeneration ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| alpha to coverage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TressFX | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| contact shadows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HairWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): anti-aliasing (counts said leak, now off-by-one), texture quality (counts said race, now off-by-one), draw distance (counts said heisenbug, now npe), contrast (counts said off-by-one, now leak), path tracing (counts said npe, now race), subsurface scattering (counts said leak, now heisenbug), stereoscopic 3D (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## game-graphics-setting
_Name a graphics setting in a PC game's video options menu (e.g. anti-aliasing, V-Sync)_

Works on my machine:
- [ ] anisotropic filtering
- [ ] chromatic aberration
- [ ] ambient occlusion
- [ ] other: 

Bit Flip:
- [ ] TressFX
- [ ] integer scaling
- [ ] alpha to coverage
- [ ] anaglyph 3D
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 1 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 30 |
| aliases | done | 14 |
| recall | failed | 61 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## game-graphics-setting
_Name a graphics setting in a PC game's video options menu (e.g. anti-aliasing, V-Sync)_

Works on my machine:
- [ ] anisotropic filtering
- [ ] chromatic aberration
- [ ] ambient occlusion
- [ ] other: 

Bit Flip:
- [ ] TressFX
- [ ] integer scaling
- [ ] alpha to coverage
- [ ] anaglyph 3D
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 1 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 30 |
| aliases | done | 14 |
| recall | failed | 55 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-25 07:20 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 39/60 well-known probe answers playable (65%, bar 80% for claude-sonnet-5-5); all depths 107/195 (55%); 88 Inbox-only, 0 added to the Inbox; misses: Level of detail, Water quality, Terrain quality, Cloud quality, Texture streaming, Shadow cascade count, Shadow distance**

Needs a human look:
- scripts/bank/plans/game-graphics-setting.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (TressFX; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 83, pass B kept 83 of 464 harvested lines |
| obvious coverage | PASS | 46/46 obvious answers accepted; skipped: Effects quality (its names match 2 different answers); Sharpening (its names match 2 different answers) |
| head recall | FAIL | head 39/60 well-known probe answers playable (65%, bar 80% for claude-sonnet-5-5); all depths 107/195 (55%); 88 Inbox-only, 0 added to the Inbox; misses: Level of detail, Water quality, Terrain quality, Cloud quality, Texture streaming, Shadow cascade count, Shadow distance, Decal quality, Crowd density, Virtual texture, Nanite, Cloth simulation quality ... (design/recall/game-graphics-setting-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 90 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | shading-technique: 21/90 (23%) already score there, e.g. shadow quality, ray tracing, anisotropic filtering, global illumination, ambient occlusion; image-filter: 12/90 (13%) already score there, e.g. anisotropic filtering, sharpening, motion blur, gamma, bloom |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 25 | 25 |
| Race condition | 24 | 24 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 89.

Source gaps (report only, adopting a source is the owner's call): 110 listed answers the bank lacks; 19 proposed sources exist (design/source-audit/game-graphics-setting.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: TressFX**: first: TressFX debuted in Tomb Raider (2013) to render Lara Croft's hair as thousands of simulated strands, which AMD presented as the first real-time strand-based hair in a game.
- **Works on my machine: none**: Anisotropic filtering and ambient occlusion are sincere textbook answers, and chromatic aberration, despite its turn-it-off meme, is something ordinary players type straight from the menu.

Contenders:

- Bit Flip: HairWorks: cautionary: NVIDIA HairWorks in The Witcher 3: Wild Hunt (2015) slowed AMD GPUs so badly that AMD publicly accused NVIDIA's GameWorks of hurting its performance, and CD Projekt Red said it could not optimise HairWorks for AMD hardware.
- Bit Flip: PhysX: other: PhysX began on Ageia's dedicated physics processing unit add-in card, before NVIDIA bought Ageia in 2008 and moved PhysX onto its GPUs.
- Works on my machine: chromatic aberration: A show-off might type it to nod at the running joke that simulating a cheap lens flaw is the first thing everyone turns off.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## game-graphics-setting
_Name a graphics setting in a PC game's video options menu (e.g. anti-aliasing, V-Sync)_

Works on my machine:
- [ ] anisotropic filtering
- [ ] chromatic aberration
- [ ] ambient occlusion
- [ ] other: 

Bit Flip:
- [ ] TressFX
- [ ] integer scaling
- [ ] alpha to coverage
- [ ] anaglyph 3D
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 1 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 30 |
| aliases | done | 14 |
| recall | failed | 50 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
