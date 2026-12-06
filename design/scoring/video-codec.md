# Scoring: video-codec (Name a video codec)

109 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 11 (10%) | 11 | 0 |
| leak | 3 (3%) | 3 | 0 |
| race | 5 (5%) | 5 | 0 |
| heisenbug | 89 (82%) | 89 | 0 |

Same tier as today: 109/109 (100%).

## Off-by-one (1)

H.264 5.2 [10866c 3089q 55f 6184s 348p]

## Null pointer exception (11)

WMV 4.0* [801c 236q 0f 0s 3p], HEVC 3.7 [10558c 477q 51f 1934s 229p], AV1 3.1 [13812c 3q 49f 832s 64p], MPEG-2 3.1 [906c 102q 1f 0s 52p], VP9 3.0 [3653c 100q 0f 0s 4p], DivX 3.0 [1958c 38q 1f 0s 64p], Xvid 3.0 [4249c 29q 0f 0s 30p], MPEG-1 3.0 [1843c 0q 0f 0s 0p], VP8 2.8 [1461c 134q 0f 0s 0p], MPEG-4 Part 2 2.2 [928c 0q 0f 0s 4p], Motion JPEG 2.0 [1289c 524q 0f 0s 39p]

## Memory leak (3)

Theora 1.9 [926c 43q 0f 0s 11p], VVC 1.4 [6205c 0q 16f 1229s 20p], AGM 0.3 [0c 65q 0f 0s 0p]

## Race condition (5)

ProRes 2.0 [2215c 0q 0f 0s 88p], DV 1.5 [4877c 9q 0f 0s 1p], Fraps 1.4 [873c 12q 2f 0s 2p], Bink Video 1.0 [4053c 0q 0f 0s 0p], AVS 0.7 [0c 22q 0f 0s 8p]

## Heisenbug (89)

AVUI 1.6 [0c 0q 0f 0s 0p], VC-1 1.6 [986c 2q 0f 0s 9p], H.263 1.6 [823c 6q 0f 0s 7p], LCL 1.6 [0c 0q 0f 0s 0p], Indeo 1.3 [0c 0q 0f 0s 1p], Dxtory 1.3 [0c 0q 0f 0s 0p], Indeo 5 1.2 [0c 0q 0f 0s 0p], Huffyuv 1.2 [151c 0q 0f 0s 3p], M101 1.2 [0c 0q 0f 0s 0p], DNxHD 1.2 [371c 0q 0f 0s 1p], ASV 1.2 [0c 0q 0f 0s 0p], HQA 1.1 [0c 0q 0f 0s 0p], Indeo 3 1.1 [0c 0q 0f 0s 0p], FFV1 1.1 [1055c 0q 0f 0s 14p], IVI 1.0 [0c 0q 0f 0s 0p], Lagarith 1.0 [93c 0q 0f 0s 1p], H.261 0.9 [505c 0q 0f 0s 2p], Indeo 4 0.9 [0c 0q 0f 0s 0p], Indeo 2 0.9 [0c 0q 0f 0s 0p], RealVideo 0.9 [519c 0q 0f 0s 14p], Cinepak 0.9 [287c 0q 0f 0s 4p], Sorenson Video 0.8 [0c 0q 0f 0s 0p], DNxUC 0.8 [0c 0q 0f 0s 0p], ARBC 0.8 [0c 0q 0f 0s 0p], IDCIN 0.7 [0c 0q 0f 0s 0p], CineForm 0.7 [289c 0q 0f 0s 2p], Dirac 0.7 [395c 0q 15f 0s 0p], Ut Video 0.7 [115c 0q 3f 0s 0p], AVS2 0.7 [0c 0q 9f 152s 0p], FLIC 0.7 [134c 0q 1f 0s 0p], Mimic 0.7 [0c 0q 12f 0s 0p], Canopus HQ 0.7 [0c 0q 0f 0s 0p], MagicYUV 0.7 [0c 0q 0f 0s 3p], Daala 0.7 [339c 0q 6f 0s 12p], LEAD Video 0.7 [0c 0q 0f 0s 0p], MidiVid 0.6 [0c 0q 0f 0s 0p], Argo 0.6 [0c 0q 5f 0s 0p], IMM6 0.6 [0c 0q 0f 0s 2p], EA TGQ 0.6 [0c 0q 0f 0s 0p], MDEC 0.6 [0c 0q 0f 0s 0p], Apple Intermediate Codec 0.6 [0c 0q 0f 0s 0p], EA MAD 0.6 [0c 0q 0f 0s 0p], IntraX8 0.6 [0c 0q 0f 0s 0p], Flash Screen Video 0.6 [0c 0q 0f 0s 0p], Aura 0.6 [0c 0q 1f 0s 0p], Escape 124 0.5 [0c 0q 0f 0s 0p], 8BPS 0.5 [0c 0q 0f 0s 1p], CYUV 0.5 [0c 0q 0f 0s 0p], LOCO 0.5 [0c 0q 2f 0s 0p], KMVC 0.5 [0c 0q 0f 0s 0p], 012v 0.5 [0c 0q 0f 0s 0p], EA TGV 0.5 [0c 0q 0f 0s 0p], DXV 0.5 [0c 0q 0f 0s 1p], GoToMeeting codec 0.5 [0c 0q 1f 0s 0p], CRI Video 0.5 [0c 0q 0f 0s 0p], CPiA 0.5 [0c 0q 0f 0s 0p], ClearVideo 0.4 [0c 0q 0f 0s 0p], AVS3 0.4 [0c 0q 0f 0s 0p], Gremlin Digital Video 0.4 [0c 0q 0f 0s 0p], APV 0.4 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
