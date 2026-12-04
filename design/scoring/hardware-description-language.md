# Scoring: hardware-description-language (Name a hardware description language)

59 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 1 (2%) | 1 | 0 |
| leak | 4 (7%) | 4 | 0 |
| race | 4 (7%) | 4 | 0 |
| heisenbug | 48 (81%) | 48 | 0 |

Same tier as today: 59/59 (100%).

## Off-by-one (2)

Verilog 2.9 [6272c 6223q 1f 0s], VHDL 2.6 [5800c 5791q 0f 0s]

## Null pointer exception (1)

SystemVerilog 2.4 [2356c 3438q 0f 0s]

## Memory leak (4)

SystemC 1.8 [0c 283q 18f 0s], MyHDL 0.6 [34c 32q 2f 0s], Hydra 0.4 [0c 107q 0f 0s], HILO 0.3 [0c 71q 0f 0s]

## Race condition (4)

Bluespec 1.0 [0c 13q 5f 0s], SpinalHDL 1.0 [0c 14q 0f 0s], Migen 0.7 [0c 0q 1f 1328s], Silice 0.6 [0c 0q 3f 1431s]

## Heisenbug (48)

Chisel 1.7 [549c 0q 0f 0s], SystemRDL 1.4 [246c 0q 0f 0s], Clash 1.2 [0c 0q 5f 0s], Verilog-A 1.2 [0c 0q 0f 0s], Silage 1.1 [0c 0q 0f 0s], TL-Verilog 0.8 [0c 0q 0f 0s], HardwareC 0.8 [0c 0q 0f 0s], Kôika 0.8 [0c 0q 0f 0s], CHP 0.8 [0c 0q 0f 0s], Kami 0.7 [0c 0q 0f 0s], AHDL 0.7 [112c 0q 0f 0s], SystemC AMS 0.7 [0c 0q 1f 0s], ABEL 0.7 [91c 0q 0f 0s], HDL-A 0.7 [0c 0q 0f 0s], Magma 0.7 [0c 0q 7f 0s], PyMTL 0.7 [0c 0q 0f 0s], ISPS 0.7 [0c 0q 0f 0s], Handel-C 0.7 [77c 0q 0f 0s], Lava 0.7 [0c 0q 0f 0s], Amaranth 0.7 [0c 0q 0f 0s], CUPL 0.7 [0c 0q 1f 0s], Verilog-AMS 0.6 [0c 0q 0f 0s], Gezel 0.6 [0c 0q 0f 0s], PyRTL 0.6 [0c 0q 0f 0s], SpecC 0.5 [55c 0q 0f 0s], Hardcaml 0.5 [0c 0q 0f 0s], RustHDL 0.5 [0c 0q 1f 517s], MAST 0.5 [0c 0q 1f 0s], VHDL-AMS 0.5 [143c 0q 0f 0s], PALASM 0.5 [59c 0q 0f 0s], Balsa 0.5 [0c 0q 15f 0s], Network Definition Language 0.4 [10c 0q 0f 0s], Spade 0.4 [0c 0q 0f 0s], VerilogCSP 0.4 [0c 0q 0f 0s], SpecCharts 0.4 [0c 0q 0f 0s], AHPL 0.3 [18c 0q 0f 0s], Filament 0.3 [0c 0q 4f 0s], Dahlia 0.3 [0c 0q 0f 0s], Lola 0.3 [44c 0q 1f 0s], ForSyDe 0.3 [0c 0q 0f 0s], MIMOLA 0.3 [0c 0q 0f 0s], Tangram 0.3 [0c 0q 6f 0s], JHDL 0.3 [0c 0q 0f 0s], Ruby HDL 0.3 [55c 0q 1f 0s], Pyrope 0.3 [0c 0q 0f 0s], UDL/I 0.2 [0c 0q 0f 0s], Superlog 0.2 [16c 0q 0f 0s], CONLAN 0.2 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
