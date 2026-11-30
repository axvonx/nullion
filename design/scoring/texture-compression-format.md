# Scoring: texture-compression-format (Name a texture compression format)

36 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (6%) | 2 | 0 |
| npe | 5 (14%) | 5 | 0 |
| leak | 1 (3%) | 1 | 0 |
| race | 2 (6%) | 2 | 0 |
| heisenbug | 26 (72%) | 26 | 0 |

Same tier as today: 36/36 (100%).

## Off-by-one (2)

DXT1 3.4 [0c 11q 0f 0s], DXT5 2.9 [0c 0q 0f 0s]

## Null pointer exception (5)

S3TC 2.8 [0c 0q 0f 0s], BC3 2.4 [0c 0q 0f 0s], BC7 2.3 [0c 0q 0f 0s], ETC1 2.3 [0c 205q 0f 0s], ASTC 2.1 [0c 7q 0f 0s]

## Memory leak (1)

PVRTC 1.8 [76c 50q 0f 0s]

## Race condition (2)

Basis Universal 1.7 [0c 0q 11f 3158s], Morton-ordered block schemes 0.4 [3213c 0q 0f 0s]

## Heisenbug (26)

DXT3 1.9 [0c 0q 0f 0s], ETC2 1.9 [0c 0q 0f 0s], DXT4 1.8 [0c 0q 0f 0s], BC4 1.8 [0c 0q 0f 0s], BC5 1.7 [0c 0q 0f 0s], ETC1S 1.6 [0c 0q 0f 0s], 3Dc 1.6 [0c 0q 0f 0s], Crunch 1.4 [0c 0q 0f 0s], EAC 1.4 [0c 0q 0f 0s], BasisLZ 1.3 [0c 0q 0f 0s], DXT2 1.2 [0c 0q 0f 0s], LATC 1.1 [0c 0q 0f 0s], BC6H 1.0 [0c 0q 0f 0s], DXN 1.0* [0c 0q 0f 0s], RGBE 1.0 [196c 0q 0f 0s], RGTC 1.0 [0c 0q 0f 0s], RGB9E5 0.9 [0c 0q 0f 0s], CMPR 0.9 [0c 0q 0f 0s], RGBM 0.8 [0c 0q 9f 0s], UASTC 0.8 [0c 0q 0f 0s], QTC 0.7 [0c 0q 0f 0s], ATC 0.6 [0c 0q 0f 0s], XMD 0.5 [0c 0q 0f 0s], Neural Texture Compression 0.5 [0c 0q 0f 0s], S2TC 0.5 [0c 0q 5f 45s], GNF 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
