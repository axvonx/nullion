# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: 3D, modeling, animation, sculpting.

## 3d-modeling-software

10 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Shade 3D | 0 | 3 | 2 | 0.80 | race | judge | race | — |
| CityEngine | 0 | 5 | 1 | 0.80 | race | judge | race | — |
| Tinkercad | 0 | 0 | 4 | 0.40 | leak | judge | leak | — |
| Xfrog | 0 | 1 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| SpeedTree | 0 | 1 | 0 | 0.40 | race | judge | race | — |
| E-on Vue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenFX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Curvy 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SANDDE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| solidThinking Evolve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 3d movie maker, 3d slash, 3d-coat, 3dcrafter, 3ds max, ac3d, adobe substance 3d modeler, akeytsu, aladdin4d, alias poweranimator, amapi, amiga reflections, anim8or, animation:master, antics3d, art of illusion, blender, bryce, carrara, cheetah3d, cinema 4d, clara.io, daz studio, electric image animation system, form-z, gmax, hexagon, houdini, iclone, imagine, infini-d, lightwave 3d, makehuman, maya, messiah, metasequoia, mikumikudance, mirai, modo, motionbuilder, moviestorm, mudbox, muvizu, nawmal, nendo, oculus medium, paint 3d, poser, ray dream studio, realsoft 3d, sculpt 3d, sculptris, seamless3d, silo, sketchup, softimage, source filmmaker, strata 3d, swift 3d, tdi explore, truespace, turbosilver, twixt, verto studio 3d, wavefront advanced visualizer, wings 3d, zbrush, zmodeler

## 3d-modeling-software
_Name a 3D modeling or animation program_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 1 |
| aliases | done | 13 |
| recall | failed | 120 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## 3d-modeling-software
_Name a 3D modeling or animation program_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 1 |
| aliases | done | 13 |
| recall | failed | 142 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## 3d-modeling-software
_Name a 3D modeling or animation program_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 1 |
| aliases | done | 13 |
| recall | failed | 128 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-07 00:11 UTC, scripts/bank/resource.py (pipeline v1, 2f6d1d53). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 68 -> 68 (0 added). Scope: existing.
- Head recall (probe of 44): 34 -> 34 playable. Still missed (no source names them; add by hand if they belong): MilkShape 3D, Character Creator, Impulse Imagine, Videoscape, Sculpt 4D, Sculpt-Animate 4D, Kinetix 3D Studio, 3D Studio DOS, Macromedia Extreme 3D, Shade 3D.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none; scope Main sources written: 3D graphics software, Autodesk products, 3D modeling software for Linux, 3D animation software.
- Cost: 1 calls, 5,872 tokens in, 12,846 out; 60 s wall (memory 55s, sources 5s).

### Added, by tier

## 3d-modeling-software
_Name a 3D modeling or animation program_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 1 |
| aliases | done | 13 |
| recall | failed | 188 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 15/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 00:18 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/3d-modeling-software.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 9, pass B kept 9 of 587 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | head 7/8 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 52/72 (72%); 16 Inbox-only, 4 added to the Inbox; misses: K-3D, Bforartists, Maya LT, MilkShape 3D, Blockbench, MagicaVoxel, Goxel, Misfit Model 3D, Nomad Sculpt, ZBrushCore, Cascadeur, Character Creator ... (design/recall/3d-modeling-software-probe.md) |
| link coverage | PASS | 66/79 answers have an article (66 found now) (84%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 15/20 with acceptable tier |
| answer count | PASS | 79 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | 3d-model-file-format: 9/79 (11%) already score there, e.g. blender, 3ds max, cinema 4d, softimage, silo; common-password: 8/79 (10%) already score there, e.g. blender, maya, houdini, massive, messiah |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 3 | 3 |
| Memory leak | 4 | 4 |
| Race condition | 7 | 7 |
| Heisenbug | 63 | 63 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 20.

Source gaps (report only, adopting a source is the owner's call): 23 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/3d-modeling-software.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## 3d-modeling-software
_Name a 3D modeling or animation program_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 1 |
| aliases | done | 13 |
| recall | done | 25 |
| links | done | 0 |
| precision | done | 18 |
| search | done | 6 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): K-3D, MilkShape 3D, Blockbench, MagicaVoxel, Goxel, Misfit Model 3D, Nomad Sculpt, Cascadeur, VRoid Studio, 3D Studio DOS, Videoscape 3D, Extreme 3D, Gravity Sketch, Geomagic Freeform, S-Geometry.
- Folded into an existing answer as an alias (2): Maya LT -> Maya, ZBrushCore -> ZBrush.
- Rejected to design/inbox-rejected/3d-modeling-software.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).
