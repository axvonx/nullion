# Scoring: computer-pre-1960 (Name a computer built before 1960)

130 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 4 | 0 |
| npe | 6 (5%) | 8 | 0 |
| leak | 4 (3%) | 13 | 0 |
| race | 11 (8%) | 33 | 0 |
| heisenbug | 107 (82%) | 72 | 0 |

Same tier as today: 74/130 (57%).

## Off-by-one (2)

ENIAC 5.1 [22903c 0q 0f 0s], UNIVAC I 5.0* [3728c 0q 0f 0s]

## Null pointer exception (6)

IBM 704 2.8 [1677c 0q 0f 0s], Harvard Mark I 2.7 [3097c 0q 0f 0s], IBM 650 2.6 [1338c 0q 1f 4s], UNIVAC 1104 2.3 [0c 0q 0f 0s], IBM 709 2.2 [464c 0q 0f 0s], DASK 0.2 [50c 4544q 1f 13966s]^

## Memory leak (4)

Colossus 2.0 [10454c 0q 3f 0s], Z3 1.6 [6421c 0q 0f 0s], FLAC 0.4 [17c 435q 60f 0s], SMIL 0.3 [28c 227q 0f 0s]

## Race condition (11)

EDSAC 1.9 [1914c 0q 0f 0s], Whirlwind 1.8 [1628c 0q 0f 0s], Atanasoff–Berry Computer 1.7 [2701c 0q 0f 0s], Manchester Baby 1.7 [2654c 0q 0f 0s], EDVAC 1.6 [1540c 0q 0f 0s], Ferranti Mark 1 1.3 [1605c 0q 0f 0s], AN/FSQ-7 1.2 [2261c 0q 0f 0s], CSIRAC 0.9 [1901c 0q 0f 0s], MANIAC I 0.9 [1591c 0q 0f 0s], LGP-30 0.9 [2323c 0q 0f 0s], Z4 0.7 [1921c 0q 0f 0s]

## Heisenbug (107)

IBM 701 1.9 [1408c 0q 0f 0s], Harvard Mark II 1.9 [958c 0q 0f 0s], IAS machine 1.9 [911c 0q 0f 0s], IBM 305 RAMAC 1.8 [1161c 0q 0f 0s], UNIVAC 1103 1.8 [376c 0q 0f 0s], UNIVAC II 1.7 [88c 0q 0f 0s], Harvard Mark IV 1.5 [201c 0q 0f 0s], IBM 705 1.5 [962c 0q 0f 0s], UNIVAC 1101 1.5 [230c 0q 0f 0s], UNIVAC 1102 1.5 [0c 0q 0f 0s], IBM 702 1.4 [337c 0q 0f 0s], Burroughs 220 1.3 [0c 0q 0f 0s], UNIVAC 1105 1.3 [30c 0q 0f 0s], Manchester Mark 1 1.2 [1095c 0q 0f 0s], Harvard Mark III 1.1 [213c 0q 0f 0s], Ferranti Mercury 1.1 [375c 0q 0f 0s], LEO I 1.1 [954c 0q 0f 0s], ILLIAC I 1.1 [312c 0q 0f 0s], BINAC 1.0 [356c 0q 0f 0s], TX-0 1.0 [777c 0q 0f 0s], IBM NORC 1.0 [178c 0q 0f 0s], IBM 610 0.9 [278c 0q 0f 0s], LEO II 0.9 [0c 0q 0f 0s], JOHNNIAC 0.9 [251c 0q 0f 0s], Pilot ACE 0.9 [358c 0q 0f 0s], Elliott 803 0.9 [167c 0q 1f 5s], TX-2 0.8 [407c 0q 0f 0s], Cyclone 0.8 [38c 0q 0f 0s], Bendix G-15 0.8 [718c 0q 0f 0s], Elliott 401 0.8 [0c 0q 0f 0s], BESM 0.8 [415c 0q 0f 0s], Ural 0.8 [241c 0q 0f 0s], English Electric DEUCE 0.8 [136c 0q 0f 0s], NCR 304 0.8 [16c 0q 0f 0s], Elliott 405 0.8 [0c 0q 0f 0s], Ferranti Pegasus 0.8 [262c 0q 3f 0s], Datatron 0.8 [111c 0q 0f 0s], Elliott 152 0.8 [32c 0q 0f 0s], EDSAC 2 0.8 [117c 0q 0f 0s], Olivetti Elea 0.7 [359c 0q 0f 0s], IBM SSEC 0.7 [237c 0q 0f 0s], Remington Rand 409 0.7 [99c 0q 0f 0s], SWAC 0.7 [99c 0q 0f 0s], NUSSE 0.7 [18c 0q 0f 0s], RCA 501 0.7 [113c 0q 0f 0s], HEC 4 0.7 [0c 0q 0f 0s], Bull Gamma 3 0.7 [183c 0q 0f 0s], MISTIC 0.6 [18c 0q 0f 0s], Elliott 153 0.6 [0c 0q 0f 0s], Bull Gamma 60 0.6 [149c 0q 0f 0s], Ferranti Perseus 0.6 [0c 0q 0f 0s], Strela 0.6 [207c 0q 0f 0s], ORDVAC 0.6 [131c 0q 0f 0s], SEAC 0.6 [200c 0q 0f 0s], DATAR 0.6 [137c 0q 0f 0s], Metrovick 950 0.6 [93c 0q 0f 0s], EMIDEC 1100 0.6 [50c 0q 0f 0s], MOBIDIC 0.5 [151c 0q 0f 0s], MANIAC II 0.5 [138c 0q 0f 0s], BIZMAC 0.5 [90c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
