# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: texture.

## texture-compression-format

10 candidates; 6 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| ASTC ⚠ no evidence | 0 | 1 | 2 | 0.00 | off-by-one | judge | off-by-one | — |
| ETC1 | 0 | 0 | 0 | 0.00 | womm | pin | off-by-one | — |
| PVRTC | 0 | 0 | 0 | 0.00 | womm | pin | off-by-one | — |
| S3TC | 0 | 1 | 0 | 0.00 | womm | pin | npe | — |
| 3Dc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FXT1 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| S2TC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Basis Universal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ATC ⚠ no evidence | 0 | 0 | 1 | 0.00 | npe | judge | npe | — |
| DXT1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## texture-compression-format
_Name a texture compression format_

Works on my machine:
- [ ] PVRTC
- [ ] S3TC
- [ ] ETC1
- [ ] Basis Universal
- [ ] 3Dc
- [ ] other: 

Bit Flip:
- [ ] 3Dc
- [ ] FXT1
- [ ] S2TC
- [ ] ATC
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 28 |
| harvest | done | 2 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 4 |
| obvious | done | 10 |
| recall | failed | 117 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## texture-compression-format
_Name a texture compression format_

Works on my machine:
- [ ] PVRTC
- [ ] S3TC
- [ ] ETC1
- [ ] Basis Universal
- [ ] 3Dc
- [ ] other: 

Bit Flip:
- [ ] 3Dc
- [ ] FXT1
- [ ] S2TC
- [ ] ATC
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 28 |
| harvest | done | 2 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 4 |
| obvious | done | 10 |
| recall | done | 17 |
| dupes | done | 0 |
| links | done | 12 |
| precision | failed | 22 |
| report | pending |  |

## texture-compression-format
_Name a texture compression format_

Works on my machine:
- [ ] PVRTC
- [ ] S3TC
- [ ] ETC1
- [ ] Basis Universal
- [ ] 3Dc
- [ ] other: 

Bit Flip:
- [ ] 3Dc
- [ ] FXT1
- [ ] S2TC
- [ ] ATC
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 28 |
| harvest | done | 2 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 4 |
| obvious | done | 10 |
| recall | done | 17 |
| dupes | done | 0 |
| links | done | 12 |
| precision | failed | 38 |
| report | pending |  |

## texture-compression-format
_Name a texture compression format_

Works on my machine:
- [ ] PVRTC
- [ ] S3TC
- [ ] ETC1
- [ ] Basis Universal
- [ ] 3Dc
- [ ] other: 

Bit Flip:
- [ ] 3Dc
- [ ] FXT1
- [ ] S2TC
- [ ] ATC
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 28 |
| harvest | done | 2 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 4 |
| obvious | done | 10 |
| recall | done | 17 |
| dupes | done | 0 |
| links | done | 12 |
| precision | failed | 31 |
| report | pending |  |

## Precision sample

17/20 sampled answers are members (85%); 17/20 also have an acceptable tier. Not members: DXT4 (A premultiplied-alpha variant/FourCC of DXT5 (BC3), not a separate format. The scope counts formats by name, not variant. Wikipedia S3 Texture Compression covers the DXTn variants.), RGTC (The OpenGL extension name for the BC4/BC5 pair. It is a different name for formats already in the bank, so it counts as a duplicate alias.), DXN (An older NVIDIA/id Tech name for the two-channel BC5 format. It names the same format as BC5, which is already in the bank, so it is a duplicate alias.).

## Pipeline report

Generated 2026-11-29 16:34 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage precision failed: GATE FAILED: precision: precision 80% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py texture-compression-format` exited 1: texture-compression-format: below 90%; fix the source plan or the filter before approving**

Needs a human look:
- scripts/bank/plans/texture-compression-format.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (FXT1; PVRTC, S3TC, ETC1): the owner vets them
- scripts/bank/obvious-draft/texture-compression-format.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 7, pass B kept 10 of 34 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 41/47 real probe answers playable (87%); 0 Inbox-only, 6 added to the Inbox; misses: DXT5nm, Block linear, RDO formats, Swizzled texture layout, EAC RG11, DXT5 YCoCg (design/recall/texture-compression-format-probe.md) |
| duplicates | WARN | 1 likely duplicate pairs: 'ETC1S' duplicates 'ETC1' |
| link coverage | PASS | 20/40 answers have a verified link (50%); prompt link yes |
| precision | FAIL | precision 80% < 90%: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/sample-precision.py texture-compression-format` exited 1: texture-compression-format: below 90%; fix the source plan or the filter before approving |
| answer count | WARN | 37 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 5 | 5 |
| Race condition | 11 | 11 |
| Heisenbug | 8 | 8 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 9.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## texture-compression-format
_Name a texture compression format_

Works on my machine:
- [ ] PVRTC
- [ ] S3TC
- [ ] ETC1
- [ ] Basis Universal
- [ ] 3Dc
- [ ] other: 

Bit Flip:
- [ ] 3Dc
- [ ] FXT1
- [ ] S2TC
- [ ] ATC
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 28 |
| harvest | done | 2 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 4 |
| obvious | done | 10 |
| recall | done | 17 |
| dupes | done | 0 |
| links | done | 12 |
| precision | failed | 35 |
| report | pending |  |
