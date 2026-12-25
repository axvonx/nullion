# Scoring: arm-core (Name an ARM core)

179 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 24 (13%) | 24 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 4 (2%) | 4 | 0 |
| heisenbug | 148 (83%) | 148 | 0 |

Same tier as today: 179/179 (100%).

## Off-by-one (2)

Cortex-M3 3.0 [0c 0q 0f 0s 21p], Cortex-M4 3.0 [0c 0q 0f 0s 23p]

## Null pointer exception (24)

Cortex-A72 2.9 [1349c 0q 0f 0s 12p], Cortex-A53 2.8 [2797c 0q 0f 0s 26p], Cortex-M7 2.8 [0c 0q 0f 0s 23p], Cortex-M33 2.8 [0c 0q 0f 0s 35p], Cortex-A8 2.7 [666c 109q 0f 0s 4p], Cortex-A15 2.7 [330c 0q 0f 0s 4p], Cortex-A9 2.6 [1641c 0q 0f 0s 4p], Cortex-M0 2.6 [0c 0q 0f 0s 54p], ARM7TDMI 2.6 [0c 93q 0f 0s 13p], Cortex-A7 2.6 [1202c 0q 0f 0s 19p], Cortex-A77 2.6 [0c 0q 0f 0s 1p], Cortex-A78 2.6 [2854c 0q 0f 0s 5p], Cortex-A73 2.6 [0c 0q 0f 0s 3p], Cortex-A76 2.5 [1994c 0q 0f 0s 14p], Cortex-X1 2.5 [561c 0q 0f 0s 4p], Cortex-M0+ 2.3 [0c 0q 0f 0s 29p], Cortex-A12 2.3 [171c 0q 0f 0s 0p], Cortex-A55 2.3 [2292c 0q 0f 0s 13p], Cortex-A75 2.3 [0c 0q 0f 0s 2p], ARM9TDMI 2.3 [0c 35q 0f 0s 0p], Cortex-X2 2.2 [0c 0q 0f 0s 1p], Cortex-A57 2.2 [1024c 0q 0f 0s 7p], Qualcomm Krait 2.0 [220c 0q 0f 0s 2p], Cortex-A35 2.0 [0c 0q 0f 0s 5p]

## Memory leak (1)

Neoverse V1 1.3 [0c 99q 1f 0s 3p]

## Race condition (4)

Kryo 1.7 [1573c 0q 5f 0s 7p], XScale 1.7 [871c 25q 0f 0s 34p], A64FX 0.7 [0c 0q 0f 0s 19p], Oryon 0.6 [1544c 0q 0f 0s 0p]

## Heisenbug (148)

Cortex-X4 2.0 [0c 0q 0f 0s 6p], Cortex-M23 1.9 [0c 0q 0f 0s 2p], ARM7TDI 1.9 [0c 0q 0f 0s 0p], ARM920T 1.9 [0c 0q 0f 0s 0p], ARM7EJ-S 1.9 [0c 0q 0f 0s 0p], Cortex-A710 1.8 [0c 0q 0f 0s 1p], Cortex-A5 1.8 [0c 0q 0f 0s 2p], Krait 1.8 [0c 0q 0f 0s 0p], Cortex-A17 1.8 [251c 0q 0f 0s 0p], Cortex-A715 1.8 [0c 0q 0f 0s 2p], Cortex-A510 1.8 [0c 0q 0f 0s 2p], ARM Cortex-A12 1.8 [0c 0q 0f 0s 0p], Cortex-X3 1.7 [0c 0q 0f 0s 4p], Cortex-M1 1.7 [0c 0q 0f 0s 0p], ARM7DMI 1.6 [0c 0q 0f 0s 0p], ARM1156 1.6 [0c 0q 0f 0s 0p], Cortex-R4 1.6 [0c 0q 0f 0s 0p], Cortex-X925 1.6 [0c 0q 0f 0s 16p], Neoverse N1 1.6 [0c 0q 0f 0s 5p], ARM Cortex-A17 1.6 [0c 0q 0f 0s 0p], ARM926EJ-S 1.6 [0c 0q 0f 0s 2p], StrongARM 1.5 [715c 0q 0f 0s 0p], ARM922T 1.5 [0c 0q 0f 0s 0p], ARM925T 1.5 [0c 0q 0f 0s 0p], ARM7DI 1.5 [0c 0q 0f 0s 0p], Cortex-A78C 1.4 [0c 0q 0f 0s 4p], ARM8 1.4 [0c 0q 0f 0s 0p], Apple Mistral 1.4 [0c 0q 1f 0s 0p], Cortex-A725 1.4 [0c 0q 0f 0s 9p], Cortex-A32 1.4 [0c 0q 0f 0s 3p], ARM2 1.4 [0c 0q 0f 0s 0p], Cortex-R5 1.4 [0c 0q 0f 0s 4p], Cortex-A34 1.4 [0c 0q 0f 0s 1p], ARM9E-S 1.3 [0c 0q 0f 0s 0p], ARM9EJ-S 1.3 [0c 0q 0f 0s 1p], Cortex-M55 1.3 [0c 0q 0f 0s 2p], Cortex-R7 1.3 [0c 0q 0f 0s 0p], ARM11MPCore 1.3 [0c 0q 0f 0s 0p], ARM710T 1.2 [0c 0q 0f 0s 0p], Samsung M1 1.2 [0c 0q 0f 0s 0p], ARM720T 1.2 [0c 0q 0f 0s 0p], ARM710 1.2 [0c 0q 0f 0s 2p], Neoverse E1 1.2 [0c 0q 0f 0s 0p], Cortex-R52 1.2 [0c 0q 0f 0s 2p], Neoverse V2 1.2 [0c 0q 2f 0s 15p], Cortex-R8 1.2 [0c 0q 0f 0s 0p], ARM740T 1.1 [0c 0q 0f 0s 0p], ARM1176JZF-S 1.1 [0c 0q 0f 0s 1p], ARM1136JF-S 1.1 [0c 0q 0f 0s 0p], Qualcomm Scorpion 1.1 [170c 0q 0f 0s 0p], Neoverse N2 1.1 [0c 0q 0f 0s 11p], Exynos M1 1.1 [0c 0q 0f 0s 0p], Apple Typhoon 1.1 [0c 0q 2f 0s 0p], Cortex-A520 1.1 [0c 0q 0f 0s 2p], Carmel 1.1 [0c 0q 1f 0s 0p], ARM700 1.1 [0c 0q 0f 0s 0p], SC200 1.1 [0c 0q 0f 0s 0p], ARM946E-S 1.0 [0c 0q 0f 0s 2p], Cortex-X1C 1.0 [0c 0q 0f 0s 0p], Exynos M3 1.0 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
