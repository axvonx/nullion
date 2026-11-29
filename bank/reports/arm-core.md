# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: ARM, Cortex.

## arm-core

84 candidates; 32 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Cortex-M4 | 2 | 120 | 61 | 0.90 | off-by-one | counts | off-by-one | — |
| Cortex-M0 | 1 | 55 | 25 | 0.86 | npe | counts | npe | — |
| Cortex-M0+ | 1 | 55 | 25 | 0.86 | npe | counts | leak | — |
| Cortex-A53 | 14 | 7 | 26 | 0.81 | npe | counts | off-by-one | — |
| Cortex-M7 | 9 | 7 | 30 | 0.81 | npe | counts | npe | — |
| Cortex-M3 | 3 | 36 | 13 | 0.80 | npe | counts | off-by-one | — |
| Cortex-A9 | 22 | 15 | 11 | 0.78 | npe | counts | npe | — |
| Cortex-A72 | 4 | 6 | 14 | 0.66 | npe | counts | off-by-one | — |
| Cortex-A57 | 6 | 3 | 5 | 0.52 | npe | judge | npe | — |
| Cortex-M33 | 0 | 2 | 17 | 0.46 | leak | counts | leak | — |
| Cortex-M55 | 0 | 1 | 8 | 0.34 | leak | judge | leak | — |
| Neoverse N1 | 1 | 3 | 1 | 0.28 | npe | judge | npe | — |
| Cortex-A76 | 1 | 0 | 5 | 0.28 | npe | judge | npe | — |
| StrongARM | 2 | 1 | 1 | 0.25 | womm | pin | leak | — |
| Cortex-A5 | 3 | 0 | 1 | 0.20 | race | judge | race | — |
| Cortex-A73 | 1 | 0 | 2 | 0.19 | leak | judge | leak | — |
| Cortex-A78 | 1 | 0 | 2 | 0.19 | npe | judge | npe | — |
| Cortex-X925 | 1 | 0 | 2 | 0.19 | race | judge | race | — |
| Neoverse N2 | 1 | 2 | 0 | 0.17 | race | judge | race | — |
| Cortex-M85 | 0 | 1 | 1 | 0.15 | leak | judge | leak | — |
| Cortex-A55 | 1 | 0 | 1 | 0.14 | npe | judge | npe | — |
| Cortex-A725 | 1 | 0 | 1 | 0.14 | race | judge | race | — |
| XScale | 1 | 0 | 1 | 0.14 | womm | pin | leak | — |
| Carmel | 1 | 0 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Cortex-R4 | 0 | 3 | 0 | 0.14 | leak | judge | leak | — |
| Neoverse V2 | 1 | 1 | 0 | 0.13 | race | judge | race | — |
| Feroceon | 3 | 0 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Cortex-M1 | 0 | 2 | 0 | 0.11 | leak | judge | leak | — |
| Cortex-R5 | 0 | 2 | 0 | 0.11 | leak | judge | leak | — |
| Cortex-M23 | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Denver | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Cortex-A715 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-A720 | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Cortex-A77 | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Cortex-A78C | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Cortex-A510 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-A520 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-X1 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-X2 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-X3 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-X4 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Neoverse N3 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Neoverse V1 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Neoverse V3 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| C1-Pro | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| C1-Premium | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| C1-Ultra | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Mohawk | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Kryo | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-A710 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Cortex-A35 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cortex-A65 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cortex-A75 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Neoverse E1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| C1-Nano ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| C2-Ultra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM7TDMI ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ARM9TDMI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ARM920T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM926EJ-S ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ARM946E-S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM720T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM740T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM922T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM925T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM940T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM1020E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM1022E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM1026EJ-S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM1136JF-S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM1176JZF-S | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| FA526 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Firestorm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STAR-MC1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cortex-A320 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cortex-M35P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SC000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SC300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cortex-R52 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ARM1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARM6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Icestorm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

