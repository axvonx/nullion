# Scoring: microprocessor (Name a microprocessor)

95 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 17 (18%) | 17 | 0 |
| leak | 2 (2%) | 5 | 0 |
| race | 11 (12%) | 10 | 0 |
| heisenbug | 63 (66%) | 61 | 0 |

Same tier as today: 92/95 (97%).

## Off-by-one (2)

80386 4.0* [8135c 17538q 0f 0s], 8086 3.4 [8091c 2988q 0f 0s]

## Null pointer exception (17)

80486 3.2 [7638c 0q 0f 0s], 80286 3.0 [4386c 5q 0f 0s], 8088 3.0 [3744c 2988q 0f 0s], Z80 2.9 [11426c 0q 0f 0s], 6502 2.8 [10335c 240q 0f 0s], 68000 2.8 [7954c 240q 0f 0s], Haswell 2.6 [8683c 21q 0f 0s], Zen 2.5 [2902c 0q 0f 0s], Sandy Bridge 2.5 [5004c 27q 0f 0s], Skylake 2.5 [8233c 14q 0f 0s], 8080 2.4 [5989c 42q 0f 0s], 8085 2.3 [3182c 115q 0f 0s], ARM7 2.2 [2082c 93q 0f 0s], 4004 2.2 [8676c 0q 0f 0s], Cortex-M3 2.1 [0c 0q 0f 0s], Itanium 2.1 [4649c 69q 0f 0s], Bulldozer 2.0* [2280c 0q 0f 0s]

## Memory leak (2)

Xtensa 1.1 [0c 35q 0f 0s], MicroBlaze 0.8 [533c 103q 0f 0s]

## Race condition (11)

Motorola 68020 1.9 [1776c 0q 0f 0s], Cortex-A53 1.8 [2797c 0q 0f 0s], 6800 1.7 [2794c 8q 0f 0s], 68040 1.6 [1861c 0q 0f 0s], 6809 1.5 [1851c 0q 0f 0s], 65816 1.1 [2204c 8q 0f 0s], Golden Cove 1.1 [1554c 0q 0f 0s], Ricoh 2A03 1.0 [2277c 0q 0f 0s], 8008 0.9 [3154c 0q 0f 0s], LEON 0.5 [491c 22q 0f 0s], NEORV32 0.3 [0c 0q 1f 2322s]

## Heisenbug (63)

Stanford MIPS 1.5 [188c 0q 0f 0s], PowerPC 601 1.4 [0c 0q 0f 0s], UltraSPARC 1.4 [364c 9q 0f 0s], MIPS-X 1.3 [36c 0q 0f 0s], R4000 1.2 [950c 0q 0f 0s], Crusoe 1.2 [899c 0q 0f 0s], POWER9 1.2 [1287c 0q 0f 0s], Alpha 21064 1.2 [270c 0q 0f 0s], T11 1.0 [120c 0q 0f 0s], BOOM 1.0 [0c 0q 2f 0s], Z8000 0.9 [830c 0q 0f 0s], M88000 0.9 [0c 0q 0f 0s], i860 0.9 [1266c 0q 0f 0s], TMS9900 0.9 [1019c 0q 0f 0s], Am29000 0.9 [617c 0q 0f 0s], National 8x300 0.9 [172c 0q 0f 0s], Z180 0.8 [668c 0q 0f 0s], SuperSPARC 0.8 [184c 0q 0f 0s], SH-4 0.8 [0c 0q 0f 0s], SweRV 0.8 [0c 0q 0f 0s], Nios II 0.8 [328c 0q 0f 0s], RISC-II 0.8 [0c 0q 0f 0s], i960 0.8 [1330c 0q 0f 0s], H16 0.7 [0c 0q 0f 0s], Ibex 0.7 [0c 0q 2f 0s], VexRiscv 0.7 [0c 0q 0f 0s], Rocket 0.7 [0c 0q 6f 0s], V30MZ 0.7 [1479c 0q 0f 0s], Motorola 88110 0.6 [0c 0q 0f 0s], Elbrus 0.6 [621c 0q 0f 0s], PicoRV32 0.6 [0c 0q 0f 0s], RCA 1802 0.6 [1079c 0q 0f 0s], SOAR 0.6 [0c 0q 3f 0s], V60 0.6 [741c 0q 0f 0s], UltraSPARC IIIi 0.6 [310c 0q 0f 0s], RISC-I 0.6 [0c 0q 0f 0s], NS32000 0.6 [0c 0q 0f 0s], WD16 0.6 [139c 0q 0f 0s], PA-RISC 7100 0.6 [56c 0q 0f 0s], Signetics 2650 0.5 [615c 0q 0f 0s], Firestorm 0.5 [0c 0q 4f 0s], CP1610 0.5 [0c 0q 0f 0s], TILE64 0.5 [55c 0q 0f 0s], PACE 0.5 [100c 0q 0f 0s], NS32032 0.5 [0c 0q 0f 0s], ROMP 0.5 [158c 0q 0f 0s], Clipper 0.5 [120c 0q 0f 0s], TLCS-900 0.5 [0c 0q 0f 0s], WE32000 0.5 [0c 0q 0f 0s], LH5801 0.5 [0c 0q 0f 0s], MCS-40 0.4 [1012c 0q 0f 0s], CP1600 0.4 [0c 0q 0f 0s], Fairchild F8 0.4 [423c 0q 0f 0s], V810 0.4 [0c 0q 0f 0s], National SC/MP 0.4 [240c 0q 0f 0s], MCP-1600 0.3 [113c 0q 0f 0s], MN10300 0.3 [0c 0q 0f 0s], PPS-4 0.3 [137c 0q 0f 0s], CVA6 0.3 [0c 0q 1f 0s], H6280 0.3 [785c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
