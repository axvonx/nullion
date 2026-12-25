# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: video, codec.

## video-codec

101 candidates; 61 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| HEVC | 85 | 796 | 295 | 1.00 | off-by-one | counts | off-by-one | — |
| H.264 | 21 | 1665 | 165 | 0.97 | off-by-one | counts | off-by-one | — |
| DV | 65 | 852 | 121 | 0.95 | off-by-one | counts | npe | — |
| AVS ⚠ counts said npe | 2 | 107 | 318 | 0.75 | race | judge (override) | race | — |
| VVC | 0 | 399 | 211 | 0.75 | npe | counts | leak | — |
| AV1 | 7 | 67 | 69 | 0.70 | npe | counts | off-by-one | — |
| MPEG-2 | 11 | 315 | 10 | 0.68 | npe | counts | off-by-one | — |
| VP9 | 15 | 27 | 18 | 0.59 | npe | counts | off-by-one | — |
| Mimic ⚠ counts said leak | 0 | 11 | 248 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| H.263 | 1 | 163 | 2 | 0.43 | leak | counts | npe | — |
| LOCO ⚠ counts said leak | 0 | 4 | 61 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| VP8 | 17 | 4 | 2 | 0.36 | leak | counts | npe | — |
| Aura | 0 | 6 | 13 | 0.31 | race | counts | heisenbug | — |
| AVS3 | 0 | 15 | 6 | 0.31 | race | counts | race | — |
| VC-1 | 0 | 17 | 3 | 0.27 | race | counts | leak | — |
| DFA | 0 | 3 | 11 | 0.26 | race | counts | heisenbug | — |
| LCEVC | 0 | 14 | 3 | 0.26 | race | counts | race | — |
| Daala | 0 | 6 | 6 | 0.26 | leak | judge | leak | — |
| LEAD Video | 0 | 1 | 18 | 0.25 | race | counts | heisenbug | — |
| AVS2 | 0 | 12 | 3 | 0.25 | race | counts | race | — |
| EVC | 0 | 3 | 8 | 0.24 | race | judge | race | — |
| H.261 | 0 | 23 | 1 | 0.24 | race | counts | leak | — |
| ASV | 0 | 2 | 10 | 0.24 | race | counts | heisenbug | — |
| Motion JPEG ⚠ counts said race | 0 | 13 | 2 | 0.24 | npe | judge (override) | npe | — |
| Hap | 1 | 1 | 6 | 0.23 | race | judge | race | — |
| Dirac | 0 | 9 | 2 | 0.22 | womm | pin | leak | — |
| IVI | 0 | 3 | 5 | 0.21 | heisenbug | judge | heisenbug | — |
| BMV | 0 | 1 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| FFV1 | 0 | 1 | 2 | 0.12 | leak | judge | leak | — |
| FLIC | 0 | 0 | 4 | 0.12 | race | judge | race | — |
| Cinepak | 0 | 1 | 1 | 0.09 | womm | pin | leak | — |
| APV | 0 | 1 | 1 | 0.09 | race | judge | race | — |
| Argo | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| AGM | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| LCL | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Xvid | 2 | 0 | 0 | 0.07 | npe | judge | npe | — |
| AASC | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| ANM | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| BFI | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Sorenson Spark | 1 | 0 | 0 | 0.04 | race | judge | race | — |
| CPiA | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Huffyuv | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| 4X Movie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 8BPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Intermediate Codec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bink Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| C93 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CDXL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClearVideo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLJR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Canopus Lossless ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSCD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CYUV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DNxHD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DXA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dxtory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DXV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mirillis FIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flash Screen Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fraps ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GoToMeeting Codec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Canopus HQX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IMM4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IMM5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indeo 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Indeo 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Indeo 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Indeo 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lagarith ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MagicYUV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Theora | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| CineForm ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DNxUC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FMVC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HQA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Canopus HQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARBC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AVUI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRender Pixel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 012v ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alias PIX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bethsoft Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRI Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gremlin Digital Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HNM4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IMM6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interplay Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IDCIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IntraX8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KMVC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KGV1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LSCR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| M101 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MDEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MidiVid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA MAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA TGV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA TGQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA TQI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Escape 124 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Escape 130 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): AVS (counts said npe, now race), Mimic (counts said leak, now heisenbug), Motion JPEG (counts said race, now npe), LOCO (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: LEAD Video (LEAD Technologies made video codecs, but I can't confirm the exact name 'LEAD Video' as a codec kind from a source, so under the strict rule it's out.).

## Pipeline report

Generated 2026-11-27 22:49 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/video-codec.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Escape 130; Theora, Cinepak, Dirac): the owner vets them
- scripts/bank/obvious-draft/video-codec.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| obvious coverage | PASS | 31/31 obvious answers accepted |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 42/110 answers have a verified link (38%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 110 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 10 | 10 |
| Race condition | 25 | 25 |
| Heisenbug | 53 | 53 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## video-codec
_Name a video codec_

Works on my machine:
- [ ] Theora
- [ ] FFV1
- [ ] Cinepak
- [ ] Dirac
- [ ] Daala
- [ ] other: 

Bit Flip:
- [ ] Bink Video
- [ ] Lagarith
- [ ] Indeo 5
- [ ] Escape 130
- [ ] Argo
- [ ] M101
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 2 |
| filter | done | 118 |
| compare | done | 0 |
| escalate | done | 29 |
| merge | done | 8 |
| obvious | done | 21 |
| dupes | done | 0 |
| links | done | 17 |
| precision | done | 22 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (76): AMV, ASV1, AV2, AVC-Intra, AVC-Ultra, Alparysoft Lossless Video Codec, QuickTime Animation, Apple Pixlet, Apple Video, CamStudio, CineForm RAW, CoreAVC, CorePNG, Deep Render, Digital Video Interactive, Grass Valley HQ/HQA/HQX, Grass Valley Lossless, H.120, MPEG-2 Part 2 (H.262), H.265/HEVC, Enhanced Compression Model (ECM), Indeo Video, Internet Video Coding, MPEG-4 Web Video Coding, MSU Lossless Video Codec, MSU Screen Capture Lossless Codec, MSZH, Microsoft RLE, Microsoft Video 1, Mobiclip, Morgan Multimedia M-JPEG, Morgan Multimedia M-JPEG2000, Motion JPEG 2000, MotionPixels, Nero Digital, NotchLC, H.264/AVC, MPEG-4 Part 2 (ASP), H.266/VVC, MPEG-4 Part 33 IVC, Pegasus PICVideo M-JPEG, Pixlet, QPEG, RTVideo, RealVideo 1, RemoteFX, SVAC, SheerVideo, Smacker, Snow, Sofdec, Sony X-OCN, Sorenson AVC Pro, TSCC, Thor, TrueMotion, TrueMotion S, Ultimotion, VBLE, VC-2, VC-3, VC-5, VC-6, VESA Display Compression-M (VDC-M), VESA Display Stream Compression (DSC), VP3, VP5, VP6, VP7, XAVC, ZMBV, ZeroCodec, innoHeim/Rsupport Screen Capture Codec, ArithYuv, Intel RLE, PyroWave.
- Folded into an existing answer as an alias (8): DIV3 -> DivX, MSS1 -> WMV, MSS2 -> WMV, ProRes 422 -> ProRes, WMV1 -> WMV, WMV2 -> WMV, WMV3 -> WMV, WVC1 -> VC-1.
- Rejected to design/inbox-rejected/video-codec.md: 0.
- Left for you in the Inbox: 25 (25 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 11:41 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (110): Apple Graphics, Autodesk Animator, Multiview Video Coding, Nintendo Mobiclip, RPZA, AIVC, A64 multi, A64 multi5, ASUS Video 1, ASUS Video 2, Aura 2, AVRn, AVRp, Bethsoft VID, Bitpacked, BMV Video, AVS (CAVS), CDToons, Cirrus Logic AccuPak (CLJR), Canopus Lossless Codec, EA CMV, DSICIN video, FFVHuff, Flash Screen Video 2, Sorenson Spark (FLV1), GDV, HQ/HQA, HYMT, IPU, JPEG XS, Bitmap Brothers JV, LEAD MCMP, LEAD Screen Capture, EA Madcow, Media 100, American Laser Games MM Video, MPEG-4, MS ATC Screen, Mandsoft Screen Capture Codec, Microsoft MPEG-4 v1, Microsoft MPEG-4 v2, Microsoft MPEG-4 v3, Microsoft Screen 1, Windows Media Video 9 Screen, LCL MSZH, SGI Motion Video Compressor 1, SGI Motion Video Compressor 2, MatchWare Screen Capture, MxPEG, NuppelVideo, Amazing Studio PAF Video, PDV, V.Flash PTX, QuickDraw, QuickTime RLE, R10K, RASC, RL2, RoQ, RSCC, RTV1, RealVideo 1.0, RealVideo 2.0, RealVideo 3.0, RealVideo 4.0, RealVideo 6.0, SCPR, Screenpresso, Simbiosis IMX, Apple Graphics (SMC), SMVJPEG, Sunplus SP5X, NewTek SpeedHQ, SRGC, Sorenson Video 1, Sorenson Video 3, Nintendo THP, Tiertex SEQ Video, 8088flex TMV, TrueMotion 1, TrueMotion 2, TrueMotion 2RT, TechSmith Screen Capture Codec 2, IBM UltiMotion, Beam Software VB, VBLE Lossless Codec, SMPTE VC-1, ATI VCR1, Miro VideoXL, Sierra VMD video, vMix, VMware Screen Codec, VP4, VQC, WinCAM Motion Video, Windows Media Video 7, Windows Media Video 8, Windows Media Video 9, Winnov Videum, Westwood VQA, Y41P, YLC, Psygnosis YOP, ASUS V1/V2, BBN NRV, CRI P256, MIL-STD-3005, MPAI-EVC, Origin Xan, STANAG-4591.
- Folded into an existing answer as an alias (12): Indeo Video 3.1 -> Indeo 3, MainConcept M-JPEG -> Motion JPEG, MainConcept MPEG-1 -> MPEG-1, MainConcept MPEG-2 -> MPEG-2, Microsoft H.263 -> H.263, H.263I -> H.263, H.263+ -> H.263, Motion JPEG B -> Motion JPEG, VP6A -> VP6, VP6F -> VP6, H.264/MPEG-4 AVC -> H.264, HEVC-SCC -> HEVC.
- Rejected to design/inbox-rejected/video-codec.md: 14.
- Left for you in the Inbox: 53 (53 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:29 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (12): DVI, SMC, Windows Media Video 9 Image v2, Windows Media Video 9 Image, Xan Wing Commander III, Xan Wing Commander IV, Avid DNx, Display Stream Compression (DSC), OMS Video, QuickTime Graphics, TICO, YULS.
- Folded into an existing answer as an alias (1): XAVC-I -> XAVC.
- Rejected to design/inbox-rejected/video-codec.md: 4.
- Left for you in the Inbox: 49 (49 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:36 UTC (Sonnet; its 42 unsure to Opus, which answered 42; precision check 4/10, second sample 3/9; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): AV_CODEC_ID_ARGO (This is an FFmpeg enum constant (API symbol), not the codec name; the codec is Argonaut Games Video, which would be the proper entry. Constants never count.); GIF (GIF is an image format (LZW-compressed), not a video codec; FFmpeg ID alias does not make it one.); APNG (Animated PNG is an image format; FFmpeg has a codec ID but it is not a video compression codec in the usual sense; borderline, rejected as image format.); AV_CODEC_ID_MVHA (FFmpeg enum constant, an API symbol rather than a name; the codec is MidiVid Archive Codec, which would be the proper entry.); JPEG XL Animated (Animated mode of the JPEG XL image format, not a separate video codec; just an FFmpeg ID variant of JPEG XL.); AV_CODEC_ID_MV30 (FFmpeg enum constant, an API symbol rather than a name; the codec is MidiVid 3.0, which would be the proper entry.); AV_CODEC_ID_FMVC (FFmpeg enum constant, an identifier rather than a codec name. The codec itself is FM Screen Capture Codec (FMVC).); PNG (Still-image format, not a video compression codec, even though FFmpeg handles it as a frame codec. Out of scope; tier too easy anyway.); Game Boy Advance Video (A container/cartridge video format (Wikipedia article), not a named compression codec; it's a product format rather than a codec.); AV_CODEC_ID_ARBC (FFmpeg enum constant (macro/API symbol), not a name. The codec is Arbc (Gryphon's Anim Compressor), which would be the proper entry.); AV_CODEC_ID_MTS2 (FFmpeg enum constant, not a codec name. The codec is MS Expression Encoder Screen (MTS2).); AV_CODEC_ID_MVDV (FFmpeg enum constant, not a codec name. The codec is MidiVid VQ (MVDV).))

- Accepted into their suggested tiers as (auto), no source names them (7): NETVC, RLE, JPEG 2000, SANM, SGA video, TechSmith Screen Capture Codec, ZPEG.
- Folded into an existing answer as an alias (10): AVS1-P7 -> AVS, AVS2-P2 -> AVS2, WMVA -> VC-1, WMVP -> WMV, WVP2 -> WMV, AVS1-P2 -> AVS, AVS3-P2 -> AVS3, ProRes RAW -> ProRes, H.264/SVC -> H.264, WMV HD -> VC-1.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/video-codec.md: 20.
- Left for you in the Inbox: 12 (12 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:50 UTC (Sonnet; its 47 unsure to Opus, which answered 43; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (56): APNG, GIF, PNG, Game Boy Advance Video, 3D-HEVC, 3ivx, ARRIRAW, Blackmagic RAW, Canon Cinema RAW Light, DCVC, DNxHR, DVC, DVCPRO HD, Daniel2, Digital Betacam, Enhanced Compression Model, HDCAM, HDV, HDX4, MPEG Immersive Video, MV-HEVC, NeRV, Nikon N-RAW, REDCODE, SHVC, SVT-HEVC, Tarkin, Turing codec, VDOWave, VP10, XDCAM, ZRAW, AVIzlib LCL, Apple Animation, Blackbird, CAI Format, CU-SeeMe, Cell-B, Digital Subband Video 2, FFavs, FastCodec, HEVC (H.265), IVC, IgCodec, Intel Quick Sync Video, MPEG-4 SStP, Motion JPEG XR, MovieCD, STANAG 4198, NVENC, NewTek NT25, ORBX, SVT, Schrödinger, Toponoky, Video Coding Engine.
- Folded into an existing answer as an alias (16): HTJ2K -> JPEG 2000, SVT-VP9 -> VP9, uvg266 -> VVC, x262 -> MPEG-2, AVC1 -> H.264, Cinema Craft Encoder -> MPEG-2, H.262/MPEG-2 -> MPEG-2, H.262/MPEG-2 Video -> MPEG-2, H.266/MPEG-I VVC -> VVC, Indeo 3, Indeo 4, Indeo 5 -> Indeo, MPEG-4 ASP -> MPEG-4 Part 2, VVC (H.266) -> VVC, Apple ProRes 422 / ProRes 4444 -> ProRes, Apple ProRes 4444 -> ProRes, T.802 -> Motion JPEG 2000, V-Nova LCEVC -> LCEVC.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/video-codec.md: 53.
- Left for you in the Inbox: 22 (20 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (9): HDCAM SR -> HDCAM, REDCODE RAW -> REDCODE, XDCAM HD422 -> XDCAM, AV1 (libaom) -> AV1, Blackbird FORscene -> Blackbird, CU-SeeMe video codec -> CU-SeeMe, Cinema Craft Encoder SP2 -> MPEG-2, Firebird -> Blackbird, MPEG-4 Part 2 (MPEG-4 Visual) -> MPEG-4 Part 2.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/video-codec.md: 8.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
