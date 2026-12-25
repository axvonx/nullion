# Scoring: hardware-description-language (Name a hardware description language)

117 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 1 (1%) | 1 | 0 |
| leak | 4 (3%) | 4 | 0 |
| race | 4 (3%) | 4 | 0 |
| heisenbug | 106 (91%) | 106 | 0 |

Same tier as today: 117/117 (100%).

## Off-by-one (2)

Verilog 2.9 [6272c 6223q 1f 0s 437p], VHDL 2.6 [5800c 5791q 0f 0s 228p]

## Null pointer exception (1)

SystemVerilog 2.4 [2356c 3438q 0f 0s 97p]

## Memory leak (4)

SystemC 1.8 [0c 283q 18f 0s 10p], MyHDL 0.6 [34c 32q 2f 0s 3p], PyGears 0.5 [0c 32q 0f 0s 0p], LOG/iC 0.0* [0c 9428q 0f 0s 0p]

## Race condition (4)

Bluespec 1.0 [0c 13q 5f 0s 12p], SpinalHDL 1.0 [0c 14q 0f 0s 19p], Migen 0.7 [0c 0q 1f 1328s 3p], Silice 0.6 [0c 0q 3f 1431s 0p]

## Heisenbug (106)

Chisel 1.7 [549c 0q 0f 0s 0p], SystemRDL 1.4 [246c 0q 0f 0s 0p], XLS 1.2 [0c 0q 0f 0s 0p], Clash 1.2 [0c 0q 5f 0s 0p], Verilog-A 1.2 [0c 0q 0f 0s 11p], Silage 1.1 [0c 0q 0f 0s 0p], DDL 0.9 [0c 0q 0f 0s 0p], TL-Verilog 0.8 [0c 0q 0f 0s 2p], HardwareC 0.8 [0c 0q 0f 0s 0p], Kôika 0.8 [0c 0q 0f 0s 1p], Veryl 0.8 [0c 0q 3f 0s 6p], CHP 0.8 [0c 0q 0f 0s 0p], Kami 0.7 [0c 0q 0f 0s 0p], LARD 0.7 [0c 0q 0f 0s 0p], AHDL 0.7 [112c 0q 0f 0s 1p], SystemC AMS 0.7 [0c 0q 1f 0s 0p], Esterel 0.7 [366c 0q 0f 0s 6p], ABEL 0.7 [91c 0q 0f 0s 0p], HDL-A 0.7 [0c 0q 0f 0s 2p], Veriloggen 0.7 [0c 0q 0f 0s 1p], Magma 0.7 [0c 0q 7f 0s 0p], PyMTL 0.7 [0c 0q 0f 0s 0p], ISPS 0.7 [0c 0q 0f 0s 0p], ACT 0.7 [0c 0q 0f 0s 0p], Handel-C 0.7 [77c 0q 0f 0s 0p], Lava 0.7 [0c 0q 0f 0s 0p], Amaranth 0.7 [0c 0q 0f 0s 2p], CUPL 0.7 [0c 0q 1f 0s 2p], Verilog-AMS 0.6 [0c 0q 0f 0s 1p], ROHD 0.6 [0c 0q 0f 0s 2p], PSHDL 0.6 [0c 0q 0f 0s 0p], Bach C 0.6 [0c 0q 0f 0s 0p], Gezel 0.6 [0c 0q 0f 0s 0p], DSLX 0.6 [0c 0q 0f 0s 0p], Calyx 0.6 [0c 0q 1f 0s 0p], SecVerilog 0.6 [0c 0q 0f 0s 0p], PyMTL3 0.6 [0c 0q 0f 0s 0p], PyRTL 0.6 [0c 0q 0f 0s 0p], CDL 0.6 [0c 0q 0f 0s 0p], RHDL 0.6 [0c 0q 0f 0s 0p], SpecC 0.5 [55c 0q 0f 0s 1p], ELLA 0.5 [29c 0q 1f 0s 0p], autopiper 0.5 [0c 0q 0f 0s 0p], Hardcaml 0.5 [0c 0q 0f 0s 14p], SCALD 0.5 [0c 0q 1f 0s 0p], DIME-C 0.5 [0c 0q 0f 0s 0p], RustHDL 0.5 [0c 0q 1f 517s 0p], MAST 0.5 [0c 0q 1f 0s 0p], Blarney 0.5 [528c 0q 0f 0s 0p], Hawk 0.5 [0c 0q 3f 18s 0p], VHDL-AMS 0.5 [143c 0q 0f 0s 1p], HWT 0.5 [0c 0q 0f 0s 0p], PALASM 0.5 [59c 0q 0f 0s 0p], Impulse C 0.5 [12c 0q 0f 0s 0p], Balsa 0.5 [0c 0q 15f 0s 0p], SFL 0.4 [0c 0q 0f 0s 0p], Hydra 0.4 [0c 0q 0f 0s 0p], Spatial 0.4 [0c 0q 0f 0s 0p], Network Definition Language 0.4 [10c 0q 0f 0s 0p], Spade 0.4 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
