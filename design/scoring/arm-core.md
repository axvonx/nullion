# Scoring: arm-core (Name an ARM core)

93 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 22 (24%) | 22 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 3 (3%) | 3 | 0 |
| heisenbug | 66 (71%) | 66 | 0 |

Same tier as today: 93/93 (100%).

## Off-by-one (2)

Cortex-M3 3.0 [0c 0q 0f 0s], Cortex-M4 3.0 [0c 0q 0f 0s]

## Null pointer exception (22)

Cortex-A72 2.9 [1349c 0q 0f 0s], Cortex-A53 2.8 [2797c 0q 0f 0s], Cortex-M7 2.8 [0c 0q 0f 0s], Cortex-M33 2.8 [0c 0q 0f 0s], Cortex-A8 2.7 [666c 109q 0f 0s], Cortex-A15 2.7 [330c 0q 0f 0s], Cortex-A9 2.6 [1641c 0q 0f 0s], Cortex-M0 2.6 [0c 0q 0f 0s], ARM7TDMI 2.6 [0c 93q 0f 0s], Cortex-A7 2.6 [1202c 0q 0f 0s], Cortex-A77 2.6 [0c 0q 0f 0s], Cortex-A78 2.6 [2854c 0q 0f 0s], Cortex-A73 2.6 [0c 0q 0f 0s], Cortex-A76 2.5 [1994c 0q 0f 0s], Cortex-X1 2.5 [561c 0q 0f 0s], Cortex-M0+ 2.3 [0c 0q 0f 0s], Cortex-A55 2.3 [2292c 0q 0f 0s], Cortex-A75 2.3 [0c 0q 0f 0s], ARM9TDMI 2.3 [0c 35q 0f 0s], Cortex-X2 2.2 [0c 0q 0f 0s], Cortex-A57 2.2 [1024c 0q 0f 0s], Cortex-A35 2.0 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (3)

Kryo 1.7 [1573c 0q 5f 0s], XScale 1.7 [871c 25q 0f 0s], Oryon 0.6 [1544c 0q 0f 0s]

## Heisenbug (66)

Cortex-X4 2.0 [0c 0q 0f 0s], Cortex-M23 1.9 [0c 0q 0f 0s], ARM920T 1.9 [0c 0q 0f 0s], Cortex-A710 1.8 [0c 0q 0f 0s], Cortex-A5 1.8 [0c 0q 0f 0s], Cortex-A715 1.8 [0c 0q 0f 0s], Cortex-A510 1.8 [0c 0q 0f 0s], Cortex-X3 1.7 [0c 0q 0f 0s], Cortex-M1 1.7 [0c 0q 0f 0s], Cortex-R4 1.6 [0c 0q 0f 0s], Cortex-X925 1.6 [0c 0q 0f 0s], Neoverse N1 1.6 [0c 0q 0f 0s], ARM926EJ-S 1.6 [0c 0q 0f 0s], StrongARM 1.5 [715c 0q 0f 0s], ARM922T 1.5 [0c 0q 0f 0s], ARM925T 1.5 [0c 0q 0f 0s], Cortex-A78C 1.4 [0c 0q 0f 0s], Cortex-A725 1.4 [0c 0q 0f 0s], Cortex-A32 1.4 [0c 0q 0f 0s], ARM2 1.4 [0c 0q 0f 0s], Cortex-R5 1.4 [0c 0q 0f 0s], Cortex-M55 1.3 [0c 0q 0f 0s], Cortex-R7 1.3 [0c 0q 0f 0s], Neoverse V1 1.3 [0c 0q 0f 0s], ARM720T 1.2 [0c 0q 0f 0s], Neoverse E1 1.2 [0c 0q 0f 0s], Cortex-R52 1.2 [0c 0q 0f 0s], Neoverse V2 1.2 [0c 0q 0f 0s], Cortex-R8 1.2 [0c 0q 0f 0s], ARM740T 1.1 [0c 0q 0f 0s], ARM1176JZF-S 1.1 [0c 0q 0f 0s], ARM1136JF-S 1.1 [0c 0q 0f 0s], Neoverse N2 1.1 [0c 0q 0f 0s], Cortex-A520 1.1 [0c 0q 0f 0s], Carmel 1.1 [0c 0q 1f 0s], ARM946E-S 1.0 [0c 0q 0f 0s], ARM940T 1.0 [0c 0q 0f 0s], Cortex-A320 1.0 [0c 0q 0f 0s], Icestorm 1.0 [0c 3q 14f 0s], ARM6 1.0* [0c 0q 0f 0s], Cortex-A720 1.0 [0c 0q 0f 0s], C1-Pro 1.0 [0c 0q 0f 0s], Mohawk 0.9 [0c 0q 1f 0s], Swift 0.9 [0c 0q 0f 0s], ARM1020E 0.9 [0c 0q 0f 0s], ARM3 0.9 [0c 0q 0f 0s], ARM1026EJ-S 0.8 [0c 0q 0f 0s], C1-Nano 0.8 [0c 0q 0f 0s], Neoverse N3 0.8 [0c 0q 0f 0s], C2-Ultra 0.8 [0c 0q 0f 0s], Cortex-A65 0.8 [0c 0q 0f 0s], FA526 0.8 [0c 0q 0f 0s], Neoverse V3 0.7 [0c 0q 0f 0s], ARM1022E 0.7 [0c 0q 0f 0s], C1-Premium 0.7 [0c 0q 0f 0s], Feroceon 0.7 [0c 0q 0f 0s], SC300 0.7 [0c 0q 0f 0s], Firestorm 0.6 [0c 0q 4f 0s], Cortex-M85 0.6 [0c 0q 0f 0s], Monsoon 0.6 [0c 0q 2f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
