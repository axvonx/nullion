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

## Precision sample

19/20 sampled answers are members (95%); 9/20 also have an acceptable tier. Not members: XMD (The spec mentions only Xbox XMD-era formats as a sub-kind. XMD is not clearly the name of a texture compression format. Evidence is only a disambiguation page, so it is unsure to exist as a texture format.).

## Pipeline report

Generated 2026-11-30 22:51 UTC by scripts/bank/pipeline.py (stages built by pipeline v0 (unversioned) + v1). Status stays `draft`: approval is the owner's call.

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
| precision | PASS | 19/20 sampled answers are members (95%), 9/20 with acceptable tier |
| answer count | WARN | 37 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 1 | 1 |
| Race condition | 2 | 2 |
| Heisenbug | 26 | 26 |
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
| aliases | done | 18 |
| recall | done | 17 |
| links | done | 12 |
| precision | done | 31 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): DXT5nm -> DXT5, EAC RG11 -> EAC, ASTC HDR -> ASTC.
- Rejected to design/inbox-rejected/texture-compression-format.md: 2.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:25 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): DXT5 YCoCg.
- Folded into an existing answer as an alias (1): PVRTC2 -> PVRTC.
- Rejected to design/inbox-rejected/texture-compression-format.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:00 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (43): BC1 with no alpha -> DXT1, BC1 with alpha -> DXT1, BC4 unsigned -> BC4, BC4 signed -> BC4, BC5 unsigned -> BC5, BC5 signed -> BC5, RGB ETC2 -> ETC2, sRGB RGB ETC2 -> ETC2, RGBA ETC2 -> ETC2, sRGB RGBA ETC2 -> ETC2, Unsigned R11 EAC -> EAC, Unsigned RG11 EAC -> EAC, Signed R11 EAC -> EAC, Signed RG11 EAC -> EAC, RGB ETC2 with punchthrough alpha -> ETC2, EAC R11 -> EAC, ETC2 RGBA8 -> ETC2, Block Compression (BC/S3TC) -> DXT1, ASTC 5x5 SFLOAT -> ASTC, ASTC 5x5 SRGB -> ASTC, ASTC 5x5 UNORM -> ASTC, ASTC 5x5x4 SFLOAT -> ASTC, ASTC 5x5x4 SRGB -> ASTC, ASTC 5x5x4 UNORM -> ASTC, ASTC 5x5x5 SFLOAT -> ASTC, ASTC 5x5x5 SRGB -> ASTC, ASTC 5x5x5 UNORM -> ASTC, ASTC 6x5 SFLOAT -> ASTC, ASTC 6x5 SRGB -> ASTC, ASTC 6x5 UNORM -> ASTC, ASTC 6x5x5 SFLOAT -> ASTC, ASTC 6x5x5 SRGB -> ASTC, ASTC 6x5x5 UNORM -> ASTC, ASTC 6x6 SFLOAT -> ASTC, ASTC 6x6 SRGB -> ASTC, ASTC 6x6 UNORM -> ASTC, ASTC 6x6x5 SFLOAT -> ASTC, ASTC 6x6x5 SRGB -> ASTC, ASTC 6x6x5 UNORM -> ASTC, ASTC 6x6x6 SFLOAT -> ASTC, ASTC 6x6x6 SRGB -> ASTC, ASTC 6x6x6 UNORM -> ASTC, ASTC 8x5 SFLOAT -> ASTC.
- Rejected to design/inbox-rejected/texture-compression-format.md: 90.
- Left for you in the Inbox: 8 (7 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:35 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 0/1; flagged (stayed in the Inbox): VQ texture (No source line or article; 'VQ texture' is a generic technique description (vector quantization, used in Dreamcast VQ textures and S3TC predecessors) rather than a clearly named format, and I am unsure it counts as a distinct named format. Evidence is only model memory.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (4): Crunch (DXT1) -> Crunch, Crunch (ETC1) -> Crunch, Crunch (DXT5) -> Crunch, Crunch (ETC2A) -> Crunch.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/texture-compression-format.md: 2.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:04 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 8/10, second sample 3/3; flagged (stayed in the Inbox): ASTC HDR 6x6 Intermediate (Real Khronos/Basis-related intermediate format, but it is a block-size-specific variant of ASTC; falls under per-block-size variants.); ETC1A4 (3DS PICA200 ETC1 with 4-bit alpha is a real hardware format, but it is a variant of ETC1 and I'm not certain it is named as its own format; reject as variant.))

- Accepted into their suggested tiers as (auto), no source names them (11): AFRC, Arm Frame Buffer Compression (AFBC), Block Truncation Coding, Color Cell Compression, Dreamcast VQ, PACKMAN, UASTC HDR, Wii CMPR, XUASTC, Xbox 360 CTX1, Xbox 360 DXT3A.
- Folded into an existing answer as an alias (11): ASTC 3D -> ASTC, ASTC LDR -> ASTC, ATC Explicit Alpha -> ATC, BC6H SF16 -> BC6H, BC6H UF16 -> BC6H, DXT5A -> BC4, ETC2 punchthrough alpha -> ETC2, PVRTC 2bpp -> PVRTC, PVRTC 4bpp -> PVRTC, PVRTC1 -> PVRTC, Scalable Texture Compression -> ASTC.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/texture-compression-format.md: 7.
- Left for you in the Inbox: 4 (3 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 21:45 UTC (Sonnet; its 10 unsure to Opus, which answered 9; precision check 7/10, second sample 5/6; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): RXGB (A Doom 3 channel-swizzle layout of DXT5 (red stored in alpha), not a distinct compression format. It is a variant of DXT5.); VQ (Vector quantization is a generic technique, not a named texture format. The name is too short and generic.); BTC (Block Truncation Coding is a general image compression algorithm and a precursor to S3TC, not a named GPU texture format. The Wikipedia hit is only a disambiguation page.); RGBD (RGBD is a color encoding (RGB plus a divisor/range in alpha) used to store HDR in LDR textures. It is not a GPU block compression format, and it is an encoding scheme rather than a named compression format. Out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (12): ETC1A4, BCPack, CTX1, DXT3A, GST, Narrow Channel Compression, Neural Texture Block Compression, PVRIC, TREC, Tex4x4, VTC, XUASTC LDR.
- Folded into an existing answer as an alias (1): 3Dc+ -> 3Dc.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/texture-compression-format.md: 7.
- Left for you in the Inbox: 8 (7 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): PowerVR VQ.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/texture-compression-format.md: 5.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
