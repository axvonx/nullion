# Scoring: hardware-description-language (Name a hardware description language)

59 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 1 (2%) | 1 | 0 |
| leak | 2 (3%) | 2 | 0 |
| race | 4 (7%) | 4 | 0 |
| heisenbug | 50 (85%) | 50 | 0 |

Same tier as today: 59/59 (100%).

## Off-by-one (2)

Verilog 2.9 [6272c 6223q 1f 0s 437p], VHDL 2.6 [5800c 5791q 0f 0s 228p]

## Null pointer exception (1)

SystemVerilog 2.4 [2356c 3438q 0f 0s 97p]

## Memory leak (2)

SystemC 1.8 [0c 283q 18f 0s 10p], MyHDL 0.6 [34c 32q 2f 0s 3p]

## Race condition (4)

Bluespec 1.0 [0c 13q 5f 0s 12p], SpinalHDL 1.0 [0c 14q 0f 0s 19p], Migen 0.7 [0c 0q 1f 1328s 3p], Silice 0.6 [0c 0q 3f 1431s 0p]

## Heisenbug (50)

Chisel 1.7 [549c 0q 0f 0s 0p], SystemRDL 1.4 [246c 0q 0f 0s 0p], Clash 1.2 [0c 0q 5f 0s 0p], Verilog-A 1.2 [0c 0q 0f 0s 11p], Silage 1.1 [0c 0q 0f 0s 0p], TL-Verilog 0.8 [0c 0q 0f 0s 2p], HardwareC 0.8 [0c 0q 0f 0s 0p], Kôika 0.8 [0c 0q 0f 0s 1p], CHP 0.8 [0c 0q 0f 0s 0p], Kami 0.7 [0c 0q 0f 0s 0p], AHDL 0.7 [112c 0q 0f 0s 1p], SystemC AMS 0.7 [0c 0q 1f 0s 0p], ABEL 0.7 [91c 0q 0f 0s 0p], HDL-A 0.7 [0c 0q 0f 0s 2p], Magma 0.7 [0c 0q 7f 0s 0p], PyMTL 0.7 [0c 0q 0f 0s 0p], ISPS 0.7 [0c 0q 0f 0s 0p], Handel-C 0.7 [77c 0q 0f 0s 0p], Lava 0.7 [0c 0q 0f 0s 0p], Amaranth 0.7 [0c 0q 0f 0s 2p], CUPL 0.7 [0c 0q 1f 0s 2p], Verilog-AMS 0.6 [0c 0q 0f 0s 1p], Gezel 0.6 [0c 0q 0f 0s 0p], PyRTL 0.6 [0c 0q 0f 0s 0p], SpecC 0.5 [55c 0q 0f 0s 1p], ELLA 0.5 [29c 0q 1f 0s 0p], Hardcaml 0.5 [0c 0q 0f 0s 14p], RustHDL 0.5 [0c 0q 1f 517s 0p], MAST 0.5 [0c 0q 1f 0s 0p], VHDL-AMS 0.5 [143c 0q 0f 0s 1p], PALASM 0.5 [59c 0q 0f 0s 0p], Balsa 0.5 [0c 0q 15f 0s 0p], Hydra 0.4 [0c 0q 0f 0s 0p], Network Definition Language 0.4 [10c 0q 0f 0s 0p], Spade 0.4 [0c 0q 0f 0s 0p], VerilogCSP 0.4 [0c 0q 0f 0s 0p], SpecCharts 0.4 [0c 0q 0f 0s 1p], AHPL 0.3 [18c 0q 0f 0s 0p], Filament 0.3 [0c 0q 4f 0s 0p], Dahlia 0.3 [0c 0q 0f 0s 0p], ForSyDe 0.3 [0c 0q 0f 0s 0p], MIMOLA 0.3 [0c 0q 0f 0s 0p], Tangram 0.3 [0c 0q 6f 0s 0p], JHDL 0.3 [0c 0q 0f 0s 0p], Ruby HDL 0.3 [55c 0q 1f 0s 0p], Pyrope 0.3 [0c 0q 0f 0s 0p], HILO 0.3 [0c 0q 0f 0s 0p], UDL/I 0.2 [0c 0q 0f 0s 0p], Superlog 0.2 [16c 0q 0f 0s 6p], CONLAN 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
