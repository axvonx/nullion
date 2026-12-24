# Scoring: video-codec (Name a video codec)

357 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 16 (4%) | 14 | 0 |
| leak | 5 (1%) | 24 | 0 |
| race | 11 (3%) | 87 | 0 |
| heisenbug | 323 (90%) | 230 | 0 |

Same tier as today: 255/357 (71%).

## Off-by-one (2)

H.264 5.2 [10866c 3089q 55f 6184s 348p], H.264/AVC 5.1 [0c 0q 0f 0s 348p]

## Null pointer exception (16)

MPEG-4 4.2 [2360c 281q 0f 0s 42p], WMV 4.0* [801c 0q 0f 0s 3p], HEVC 3.7 [10558c 477q 51f 1934s 229p], H.265/HEVC 3.3 [0c 0q 0f 0s 229p], AV1 3.1 [13812c 0q 49f 832s 64p], MPEG-2 3.1 [0c 102q 1f 0s 52p], VP9 3.0 [3653c 0q 14f 249s 4p], DivX 3.0 [1958c 38q 1f 0s 64p], Xvid 3.0 [4249c 29q 0f 0s 30p], MPEG-1 3.0 [1843c 0q 0f 0s 0p], VP8 2.8 [1461c 0q 0f 0s 0p], MPEG-4 Part 2 2.2 [928c 0q 0f 0s 4p], AV2 2.1 [8607c 0q 0f 0s 0p], Windows Media Video 9 2.1 [0c 0q 0f 0s 0p], MPEG-2 Part 2 (H.262) 2.0 [0c 0q 0f 0s 52p], Motion JPEG 2.0 [1289c 524q 0f 0s 39p]

## Memory leak (5)

Theora 1.9 [926c 43q 56f 130s 11p], RLE 1.7 [0c 256q 0f 0s 0p], JPEG 2000 1.4 [3877c 204q 0f 0s 40p], VVC 1.4 [6205c 0q 16f 1229s 20p], Thor 0.0* [88c 230q 2f 0s 0p]

## Race condition (11)

ProRes 2.0 [2215c 0q 0f 0s 88p], DV 1.5 [4877c 0q 0f 0s 1p], Fraps 1.4 [873c 12q 2f 0s 2p], H.266/VVC 1.1 [0c 0q 0f 0s 20p], Bink Video 1.0 [4053c 0q 0f 0s 0p], RemoteFX 1.0 [0c 27q 0f 0s 11p], CamStudio 0.6 [0c 12q 3f 0s 0p], PyroWave 0.4 [0c 0q 0f 0s 19p], R10K 0.3 [0c 26q 5f 0s 0p], QuickDraw 0.2 [0c 26q 0f 0s 0p], Schrödinger 0.0* [0c 0q 29f 0s 0p]

## Heisenbug (323)

MPEG-4 Part 2 (ASP) 1.9 [0c 0q 0f 0s 5p], VP10 1.8 [0c 0q 0f 0s 0p], SMPTE VC-1 1.7 [0c 0q 0f 0s 9p], AVUI 1.6 [0c 0q 0f 0s 0p], VC-1 1.6 [986c 0q 0f 0s 9p], H.263 1.6 [823c 6q 0f 0s 7p], LCL 1.6 [0c 0q 0f 0s 0p], XAVC 1.5 [0c 0q 0f 0s 1p], Indeo Video 1.4 [0c 0q 0f 0s 1p], VP6 1.3 [190c 0q 0f 0s 1p], Indeo 1.3 [0c 0q 0f 0s 1p], Dxtory 1.3 [0c 0q 0f 0s 0p], Windows Media Video 8 1.2 [0c 0q 0f 0s 0p], Avid DNx 1.2 [629c 0q 0f 0s 1p], Indeo 5 1.2 [0c 2q 0f 0s 0p], Huffyuv 1.2 [151c 0q 0f 0s 3p], M101 1.2 [0c 0q 0f 0s 0p], DNxHD 1.2 [371c 0q 0f 0s 1p], VP7 1.2 [0c 0q 0f 0s 0p], ASV 1.2 [0c 0q 0f 0s 0p], FFavs 1.1 [0c 0q 0f 0s 0p], SVT 1.1 [0c 0q 0f 0s 0p], HQA 1.1 [0c 0q 0f 0s 0p], Indeo 3 1.1 [0c 0q 0f 0s 0p], VP5 1.1 [0c 0q 0f 0s 0p], DNxHR 1.1 [0c 0q 0f 0s 2p], HDX4 1.1 [54c 0q 0f 0s 0p], Microsoft MPEG-4 v2 1.1 [0c 0q 0f 0s 0p], Microsoft MPEG-4 v3 1.1 [0c 0q 0f 0s 0p], Windows Media Video 7 1.1 [0c 0q 0f 0s 0p], FFV1 1.1 [1055c 0q 0f 0s 14p], MotionPixels 1.1 [121c 0q 0f 0s 0p], QuickTime Graphics 1.0 [0c 0q 0f 0s 0p], XDCAM 1.0 [0c 0q 0f 0s 1p], IVI 1.0 [0c 0q 0f 0s 0p], Daniel2 1.0 [0c 0q 0f 0s 0p], SVT-HEVC 1.0 [0c 0q 14f 525s 0p], Lagarith 1.0 [93c 0q 0f 0s 1p], H.261 0.9 [505c 0q 0f 0s 2p], Microsoft Video 1 0.9 [141c 0q 0f 0s 0p], VP3 0.9 [165c 0q 0f 0s 0p], QuickTime Animation 0.9 [90c 0q 0f 0s 0p], REDCODE 0.9 [0c 5q 0f 0s 7p], MPEG-4 Part 33 IVC 0.9 [0c 0q 0f 0s 0p], AVC-Intra 0.9 [0c 0q 0f 0s 0p], Indeo 4 0.9 [0c 0q 0f 0s 0p], AIVC 0.9 [0c 0q 0f 0s 0p], SMC 0.9 [0c 0q 0f 0s 0p], AMV 0.9 [0c 0q 0f 0s 0p], Display Stream Compression (DSC) 0.9 [0c 0q 0f 0s 0p], DVI 0.9 [0c 0q 0f 0s 0p], Indeo 2 0.9 [0c 0q 0f 0s 0p], RealVideo 0.9 [519c 0q 0f 0s 14p], Cinepak 0.9 [287c 0q 0f 0s 4p], MovieCD 0.9 [0c 0q 0f 0s 0p], Sorenson Video 0.8 [0c 0q 0f 0s 0p], Blackbird 0.8 [328c 0q 3f 0s 0p], Microsoft RLE 0.8 [0c 0q 0f 0s 0p], VP4 0.8 [0c 0q 0f 0s 0p], Motion JPEG 2000 0.8 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
