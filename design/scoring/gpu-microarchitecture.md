# Scoring: gpu-microarchitecture (Name a GPU microarchitecture)

70 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 19 (27%) | 21 | 0 |
| leak | 3 (4%) | 3 | 0 |
| race | 5 (7%) | 5 | 0 |
| heisenbug | 41 (59%) | 39 | 0 |

Same tier as today: 68/70 (97%).

## Off-by-one (2)

Turing 4.1 [4393c 481q 1f 0s], Ampere 4.0 [7380c 0q 0f 0s]

## Null pointer exception (19)

Pascal 3.7 [3549c 2620q 0f 0s], Maxwell 3.3 [2683c 0q 2f 0s], Kepler 3.3 [1756c 62q 3f 0s], Ada Lovelace 3.2 [5685c 0q 0f 0s], Volta 3.1 [3520c 14q 0f 0s], RDNA 3.1 [0c 0q 1f 0s], Hopper 3.1 [8105c 0q 2f 0s], Vega 3.0 [0c 959q 2f 0s], Navi 3.0 [0c 0q 18f 0s], Blackwell 3.0 [21956c 0q 0f 0s], RDNA 2 3.0 [0c 0q 0f 0s], Fermi 3.0 [1102c 0q 1f 0s], Tesla 2.8 [998c 88q 0f 0s], Graphics Core Next 2.7 [0c 20q 0f 0s], RDNA 3 2.6 [0c 0q 0f 0s], Polaris 2.3 [0c 100q 0f 0s], Adreno 2.1 [5777c 0q 0f 0s], CDNA 2.0 [808c 0q 0f 0s], Bifrost 2.0* [0c 0q 0f 0s]

## Memory leak (3)

Rubin 1.6 [12377c 0q 1f 0s], PowerVR SGX 1.5 [0c 38q 0f 0s], Feynman 0.6 [5250c 0q 0f 0s]

## Race condition (5)

R100 1.6 [1536c 0q 0f 0s], Knights Landing 0.9 [0c 10q 0f 0s], ATI Rage 0.9 [2578c 0q 1f 0s], Latte 0.8 [0c 18q 3f 0s], Graphcore IPU 0.6 [2022c 0q 0f 0s]

## Heisenbug (41)

Volcanic Islands 1.9 [0c 0q 0f 0s], Northern Islands 1.9 [0c 0q 0f 0s], Intel Xe 1.8 [0c 0q 0f 0s], Xe-LP 1.8 [0c 0q 0f 0s], TeraScale 1.8 [0c 0q 0f 0s], R500 1.7 [0c 0q 0f 0s], Gen9 1.7 [0c 0q 0f 0s], RDNA 4 1.7 [0c 0q 0f 0s], Gen11 1.6 [0c 0q 0f 0s], Gen7 1.6 [0c 0q 0f 0s], Xe-HPG 1.5 [0c 0q 0f 0s], R300 1.5 [0c 0q 0f 0s], R200 1.4 [0c 0q 0f 0s], Xe2 1.4 [0c 0q 0f 0s], R600 1.3 [0c 0q 0f 0s], Southern Islands 1.3 [0c 0q 0f 0s], Xe-HPC 1.3 [0c 0q 0f 0s], R520 1.2 [0c 0q 0f 0s], Xenos 1.2 [0c 0q 0f 0s], Midgard 1.2 [0c 0q 0f 0s], Evergreen 1.1 [0c 0q 0f 0s], R420 1.1 [0c 0q 0f 0s], Voodoo 1.1 [0c 0q 1f 0s], G13 1.1 [0c 0q 0f 0s], Knights Corner 1.1 [0c 0q 0f 0s], Sea Islands 1.1 [0c 0q 0f 0s], RSX 1.0 [1433c 0q 0f 0s], PowerVR Series5 1.0 [0c 0q 0f 0s], PowerVR Rogue 1.0 [0c 0q 12f 0s], Curie 1.0* [379c 0q 1f 0s], Kelvin 1.0* [286c 0q 0f 0s], Gen12 1.0* [0c 0q 0f 0s], PowerVR Series6 0.9 [0c 0q 0f 0s], G14 0.9 [0c 0q 0f 0s], PowerVR Series8 0.8 [0c 0q 0f 0s], Knights Ferry 0.6 [0c 0q 0f 0s], Immortalis 0.5 [0c 0q 0f 0s], Apple G16 0.5 [0c 0q 0f 0s], Valhall 0.5 [0c 0q 0f 0s], Apple G15 0.4 [0c 0q 0f 0s], Celsius 0.3 [298c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
