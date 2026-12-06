# Scoring: texture-compression-format (Name a texture compression format)

36 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (6%) | 2 | 0 |
| npe | 5 (14%) | 5 | 0 |
| leak | 1 (3%) | 1 | 0 |
| race | 1 (3%) | 1 | 0 |
| heisenbug | 27 (75%) | 27 | 0 |

Same tier as today: 36/36 (100%).

## Off-by-one (2)

DXT1 3.4 [0c 11q 0f 0s 2p], DXT5 2.9 [0c 0q 0f 0s 2p]

## Null pointer exception (5)

S3TC 2.8 [0c 0q 0f 0s 4p], BC3 2.4 [0c 0q 0f 0s 0p], BC7 2.3 [0c 0q 0f 0s 0p], ETC1 2.3 [0c 205q 0f 0s 1p], ASTC 2.1 [0c 7q 0f 0s 17p]

## Memory leak (1)

PVRTC 1.8 [76c 50q 0f 0s 0p]

## Race condition (1)

Basis Universal 1.7 [0c 0q 11f 3158s 0p]

## Heisenbug (27)

DXT3 1.9 [0c 0q 0f 0s 1p], ETC2 1.9 [0c 0q 0f 0s 0p], DXT4 1.8 [0c 0q 0f 0s 0p], BC4 1.8 [0c 0q 0f 0s 0p], BC5 1.7 [0c 0q 0f 0s 0p], ETC1S 1.6 [0c 0q 0f 0s 2p], 3Dc 1.6 [0c 0q 0f 0s 0p], Crunch 1.4 [0c 0q 0f 0s 0p], EAC 1.4 [0c 0q 0f 0s 0p], BasisLZ 1.3 [0c 0q 0f 0s 0p], DXT2 1.2 [0c 0q 0f 0s 0p], LATC 1.1 [0c 0q 0f 0s 0p], BC6H 1.0 [0c 0q 0f 0s 1p], DXN 1.0* [0c 0q 0f 0s 0p], RGBE 1.0 [196c 0q 0f 0s 2p], RGTC 1.0 [0c 0q 0f 0s 2p], RGB9E5 0.9 [0c 0q 0f 0s 0p], CMPR 0.9 [0c 0q 0f 0s 0p], RGBM 0.8 [0c 0q 9f 0s 0p], UASTC 0.8 [0c 0q 0f 0s 2p], QTC 0.7 [0c 0q 0f 0s 0p], ATC 0.6 [0c 0q 0f 0s 0p], XMD 0.5 [0c 0q 0f 0s 0p], Neural Texture Compression 0.5 [0c 0q 0f 0s 0p], S2TC 0.5 [0c 0q 5f 45s 0p], Morton-ordered block schemes 0.4 [0c 0q 0f 0s 0p], GNF 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
