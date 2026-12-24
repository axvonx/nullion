# Scoring: block-cipher (Name a block cipher)

159 answers (Bit Flip and Works on my machine left out); 11 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 3 (2%) | 3 | 0 |
| leak | 0 (0%) | 4 | 0 |
| race | 4 (3%) | 26 | 0 |
| heisenbug | 150 (94%) | 124 | 0 |

Same tier as today: 131/159 (82%).

## Off-by-one (2)

AES 5.3 [23310c 433q 0f 0s 12p], DES 4.5 [4939c 0q 0f 0s 0p]

## Null pointer exception (3)

Triple DES 3.7 [2374c 359q 0f 0s 64p], Blowfish 2.9 [1855c 0q 0f 0s 0p], Twofish 2.0 [1189c 31q 1f 0s 4p]

## Memory leak (0)



## Race condition (4)

TWINE 1.4 [0c 0q 23f 0s 0p], XTEA 1.4 [619c 14q 0f 0s 4p], XXTEA 1.0 [474c 13q 0f 0s 1p], Midori 0.6 [0c 26q 20f 0s 0p]

## Heisenbug (150)

RC5 1.9 [402c 0q 0f 0s 0p], TEA 1.6 [601c 0q 0f 0s 0p], RC6 1.5 [400c 0q 0f 0s 0p], IDEA 1.5 [341c 0q 0f 0s 0p], RC2 1.5 [182c 0q 0f 0s 8p], Camellia 1.5 [535c 5q 2f 0s 0p], SEED 1.4 [123c 0q 5f 0s 0p], Serpent 1.4 [532c 0q 3f 0s 0p], CAST-128 1.3 [129c 0q 0f 0s 3p], LED 1.3 [0c 0q 0f 0s 0p], E2 1.2 [47c 0q 0f 0s 0p], PRESENT 1.1 [257c 0q 2f 0s 0p], Speck 1.1 [506c 0q 0f 0s 0p], DEAL 1.1 [34c 0q 4f 0s 0p], ICE 1.0 [49c 0q 0f 0s 0p], UES 1.0 [15c 0q 0f 0s 0p], GOST 28147-89 1.0 [617c 0q 10f 0s 0p], LEA 1.0* [148c 0q 0f 0s 0p], GDES 1.0* [38c 0q 0f 0s 3p], DST40 1.0* [0c 0q 0f 0s 0p], Robin 1.0* [0c 0q 0f 0s 0p], Square 1.0 [149c 0q 0f 0s 0p], CAST-256 1.0 [70c 0q 0f 0s 0p], SAFER 1.0 [64c 0q 0f 0s 0p], SPACE 1.0 [0c 0q 3f 0s 0p], SM4 0.9 [515c 0q 0f 0s 0p], MARS 0.8 [0c 0q 12f 0s 0p], ARIA 0.8 [115c 0q 1f 0s 0p], S-1 0.8 [0c 0q 0f 0s 0p], LOKI 0.8 [70c 0q 0f 0s 0p], Skipjack 0.8 [428c 0q 0f 0s 0p], KeeLoq 0.8 [355c 0q 0f 0s 11p], Cryptomeria 0.8 [0c 0q 0f 0s 4p], Threefish 0.7 [412c 0q 0f 0s 1p], PRINCE 0.7 [0c 0q 5f 0s 0p], M6 0.7 [0c 0q 0f 0s 0p], FEAL 0.7 [109c 0q 0f 0s 0p], MISTY1 0.7 [75c 0q 0f 0s 0p], Kuznyechik 0.7 [547c 0q 1f 0s 1p], MMB 0.7 [69c 0q 0f 0s 0p], CLEFIA 0.7 [39c 0q 0f 0s 0p], SPEEDY 0.7 [0c 0q 0f 0s 0p], Simon 0.7 [306c 0q 2f 0s 0p], SHACAL 0.7 [70c 0q 0f 0s 2p], SC2000 0.7 [13c 0q 0f 0s 5p], DES-X 0.7 [197c 0q 0f 0s 0p], New Data Seal 0.7 [46c 0q 0f 0s 0p], CIKS-1 0.7 [0c 0q 0f 0s 0p], Lucifer 0.7 [391c 0q 0f 0s 0p], Khafre 0.7 [0c 0q 0f 0s 4p], BassOmatic 0.7 [115c 0q 0f 0s 1p], Crab 0.7 [17c 0q 1f 0s 0p], Vision 0.7 [0c 0q 1f 0s 0p], KASUMI 0.6 [226c 0q 16f 0s 1p], NUSH 0.6 [23c 0q 0f 0s 0p], MESH 0.6 [11c 0q 2f 0s 0p], Piccolo 0.6 [0c 0q 2f 0s 0p], SKINNY 0.6 [0c 0q 1f 0s 0p], CRAFT 0.6 [0c 0q 0f 0s 0p], Magenta 0.6 [89c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
