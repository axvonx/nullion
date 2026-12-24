# Scoring: gpu-microarchitecture (Name a GPU microarchitecture)

163 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 23 (14%) | 24 | 0 |
| leak | 3 (2%) | 18 | 0 |
| race | 14 (9%) | 49 | 0 |
| heisenbug | 121 (74%) | 70 | 0 |

Same tier as today: 105/163 (64%).

## Off-by-one (2)

Turing 4.1 [4393c 481q 1f 0s 2p], Ampere 4.0 [7380c 0q 0f 0s 12p]

## Null pointer exception (23)

Pascal 3.7 [3549c 2620q 0f 0s 7p], Maxwell 3.3 [2683c 0q 2f 0s 9p], Kepler 3.3 [1756c 62q 3f 0s 1p], Ada Lovelace 3.2 [5685c 0q 0f 0s 97p], Volta 3.1 [3520c 14q 0f 0s 4p], RDNA 3.1 [0c 0q 1f 0s 114p], Hopper 3.1 [8105c 0q 2f 0s 20p], Vega 3.0 [0c 959q 2f 0s 6p], Navi 3.0 [0c 0q 18f 0s 1p], Blackwell 3.0 [21956c 0q 0f 0s 113p], RDNA 2 3.0 [0c 0q 0f 0s 36p], Fermi 3.0 [1102c 0q 1f 0s 1p], Tesla 2.8 [998c 88q 0f 0s 0p], Graphics Core Next 2.7 [0c 20q 0f 0s 7p], RDNA 3 2.6 [0c 0q 0f 0s 46p], Xe 2.4 [0c 0q 0f 0s 18p], Polaris 2.3 [0c 100q 0f 0s 2p], Mali 2.3 [0c 0q 0f 0s 0p], Arm Mali 2.1 [0c 0q 0f 0s 0p], Adreno 2.1 [5777c 0q 0f 0s 57p], CDNA 2.0 [808c 0q 0f 0s 54p], Bifrost 2.0* [0c 0q 0f 0s 2p], Rubin 1.6 [12377c 0q 1f 0s 15p]

## Memory leak (3)

PowerVR SGX 1.5 [0c 38q 0f 0s 0p], Blackhole 0.8 [0c 33q 2f 0s 4p], Feynman 0.6 [5250c 0q 0f 0s 2p]

## Race condition (14)

Intel Xe 1.8 [0c 0q 0f 0s 18p], RDNA 4 1.7 [0c 0q 0f 0s 49p], R400 1.6 [0c 14q 0f 0s 0p], PowerVR 1.4 [0c 0q 0f 0s 45p], Riva TNT2 1.4 [0c 0q 0f 0s 30p], UDNA 1.2 [0c 0q 0f 0s 21p], VideoCore 1.2 [672c 23q 0f 0s 17p], Voodoo 1.1 [0c 0q 1f 0s 42p], RDNA 3.5 1.1 [0c 0q 0f 0s 18p], Knights Landing 0.9 [0c 10q 0f 0s 8p], ATI Rage 0.9 [2578c 0q 1f 0s 9p], Riva TNT 0.8 [0c 0q 0f 0s 19p], Riva 128 0.8 [0c 0q 0f 0s 30p], NV1 0.3 [2025c 0q 0f 0s 1p]

## Heisenbug (121)

Volcanic Islands 1.9 [0c 0q 0f 0s 6p], GMA 1.9 [0c 0q 0f 0s 6p], Northern Islands 1.9 [0c 0q 0f 0s 2p], Xe-LP 1.8 [0c 0q 0f 0s 2p], TeraScale 1.8 [0c 0q 0f 0s 7p], Xe-HP 1.8 [0c 0q 0f 0s 0p], R500 1.7 [0c 0q 0f 0s 0p], Gen9 1.7 [0c 0q 0f 0s 0p], Intel Graphics Technology 1.7 [0c 0q 0f 0s 8p], GeForce FX 1.7 [0c 0q 0f 0s 7p], GCN 4 1.6 [0c 0q 0f 0s 2p], Gen11 1.6 [0c 0q 0f 0s 1p], R100 1.6 [0c 0q 0f 0s 2p], Gen7 1.6 [0c 0q 0f 0s 0p], AGX 1.5 [0c 0q 0f 0s 1p], Gen8 1.5 [0c 0q 0f 0s 0p], R700 1.5 [0c 0q 0f 0s 0p], Xe-HPG 1.5 [0c 0q 0f 0s 5p], R300 1.5 [0c 0q 0f 0s 0p], R200 1.4 [0c 0q 0f 0s 0p], Radeon R400 1.4 [0c 0q 0f 0s 0p], Xe2 1.4 [0c 0q 0f 0s 1p], R600 1.3 [0c 0q 0f 0s 0p], Southern Islands 1.3 [0c 0q 0f 0s 0p], Xe-HPC 1.3 [0c 0q 0f 0s 1p], R520 1.2 [0c 0q 2f 0s 0p], Intel Graphics Technology Gen12 1.2 [0c 0q 0f 0s 1p], Arctic Islands 1.2 [0c 0q 0f 0s 2p], Intel Graphics Technology Gen9 1.2 [0c 0q 0f 0s 0p], Gen6 1.2 [0c 0q 0f 0s 0p], Xenos 1.2 [0c 0q 0f 0s 0p], Gen5 1.2 [0c 0q 0f 0s 0p], Midgard 1.2 [0c 0q 0f 0s 0p], Evergreen 1.1 [0c 0q 0f 0s 0p], R420 1.1 [0c 0q 0f 0s 0p], Intel Graphics Technology Gen8 1.1 [0c 0q 0f 0s 0p], G13 1.1 [0c 0q 0f 0s 0p], Intel Graphics Technology Gen6 1.1 [0c 0q 0f 0s 0p], Gen9.5 1.1 [0c 0q 0f 0s 0p], Knights Corner 1.1 [0c 0q 0f 0s 4p], Sea Islands 1.1 [0c 0q 0f 0s 0p], Intel Graphics Technology Gen7 1.1 [0c 0q 0f 0s 0p], RSX 1.0 [1433c 0q 0f 0s 0p], PowerVR Series5 1.0 [0c 0q 0f 0s 0p], PowerVR Rogue 1.0 [0c 0q 12f 0s 1p], Curie 1.0* [379c 0q 1f 0s 0p], Kelvin 1.0* [286c 0q 0f 0s 0p], Intel Graphics Technology Gen5 1.0 [0c 0q 0f 0s 0p], Gen12 1.0* [0c 0q 0f 0s 1p], Xe-LPG 1.0 [0c 0q 0f 0s 2p], Intel Extreme Graphics 1.0 [0c 0q 0f 0s 0p], Intel GMA Gen3 0.9 [0c 0q 0f 0s 0p], Gen4 0.9 [0c 0q 0f 0s 0p], Vivante GC 0.9 [0c 0q 0f 0s 0p], PowerVR Series6 0.9 [0c 0q 0f 0s 0p], G14 0.9 [0c 0q 0f 0s 0p], PowerVR Series8 0.8 [0c 0q 0f 0s 0p], Intel Extreme Graphics 2 0.8 [0c 0q 0f 0s 0p], VideoCore VI 0.8 [0c 0q 0f 0s 0p], ATI Rage 128 0.8 [0c 0q 0f 0s 8p] ...

## Recency: lifted one tier by a rise in the last two years

- Rubin: Memory leak -> Null pointer exception — hn "rubin + nvidia": 10 in the two years to 2024-12, 157 since (126 of them in the last 12 months), by 9 people before and 111 since in 132 threads; wiki Rubin_(microarchitecture): 3,700 readers a month in 2024-11, 12,377 now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
