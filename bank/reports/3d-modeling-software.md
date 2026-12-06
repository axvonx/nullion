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

## Pipeline report

**INCOMPLETE RUN: stage recall failed: sonnet failed after 2 attempts: ValueError: expected a JSON list of 15 to 34 answer groups**

The full report could not be written (AttributeError: module 'pipeline' has no attribute 'bank_files').
