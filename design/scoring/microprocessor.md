# Scoring: microprocessor (Name a microprocessor)

95 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 17 (18%) | 17 | 0 |
| leak | 2 (2%) | 2 | 0 |
| race | 17 (18%) | 10 | 0 |
| heisenbug | 57 (60%) | 64 | 0 |

Same tier as today: 88/95 (93%).

## Off-by-one (2)

80386 4.0* [8135c 17538q 0f 0s 222p], 8086 3.4 [8091c 2988q 0f 0s 28p]

## Null pointer exception (17)

80486 3.2 [7638c 0q 0f 0s 49p], 80286 3.0 [4386c 5q 0f 0s 7p], 8088 3.0 [3744c 2988q 0f 0s 15p], Z80 2.9 [11426c 0q 0f 0s 17p], 6502 2.8 [10335c 240q 0f 0s 24p], 68000 2.8 [7954c 240q 0f 0s 143p], Haswell 2.6 [8683c 21q 0f 0s 114p], Zen 2.5 [2902c 0q 0f 0s 102p], Sandy Bridge 2.5 [5004c 27q 0f 0s 0p], Skylake 2.5 [8233c 14q 0f 0s 117p], 8080 2.4 [5989c 42q 0f 0s 30p], 8085 2.3 [3182c 115q 0f 0s 6p], ARM7 2.2 [2082c 93q 0f 0s 19p], 4004 2.2 [8676c 0q 0f 0s 28p], Cortex-M3 2.1 [0c 0q 0f 0s 21p], Itanium 2.1 [4649c 69q 0f 0s 346p], Bulldozer 2.0* [2280c 0q 0f 0s 0p]

## Memory leak (2)

Xtensa 1.1 [0c 35q 0f 0s 72p], MicroBlaze 0.8 [533c 103q 0f 0s 10p]

## Race condition (17)

Motorola 68020 1.9 [1776c 0q 0f 0s 3p], Cortex-A53 1.8 [2797c 0q 0f 0s 26p], 6800 1.7 [2794c 8q 0f 0s 14p], 68040 1.6 [1861c 0q 0f 0s 2p], 6809 1.5 [1851c 0q 0f 0s 10p], UltraSPARC 1.4 [364c 9q 0f 0s 40p], POWER9 1.2 [1287c 0q 0f 0s 39p], 65816 1.1 [2204c 8q 0f 0s 14p], Golden Cove 1.1 [1554c 0q 0f 0s 0p], Ricoh 2A03 1.0 [2277c 0q 0f 0s 0p], 8008 0.9 [3154c 0q 0f 0s 9p], i860 0.9 [1266c 0q 0f 0s 30p], SH-4 0.8 [0c 0q 0f 0s 19p], i960 0.8 [1330c 0q 0f 0s 21p], Elbrus 0.6 [621c 0q 0f 0s 21p], RISC-I 0.6 [0c 0q 0f 0s 21p], NEORV32 0.3 [0c 0q 1f 2322s 2p]

## Heisenbug (57)

Stanford MIPS 1.5 [188c 0q 0f 0s 1p], PowerPC 601 1.4 [0c 0q 0f 0s 3p], MIPS-X 1.3 [36c 0q 0f 0s 0p], R4000 1.2 [950c 0q 0f 0s 10p], Crusoe 1.2 [899c 0q 0f 0s 5p], Alpha 21064 1.2 [270c 0q 0f 0s 4p], T11 1.0 [120c 0q 0f 0s 2p], BOOM 1.0 [0c 0q 2f 0s 0p], Z8000 0.9 [830c 0q 0f 0s 16p], M88000 0.9 [0c 0q 0f 0s 5p], TMS9900 0.9 [1019c 0q 0f 0s 16p], Am29000 0.9 [617c 0q 0f 0s 14p], National 8x300 0.9 [172c 0q 0f 0s 0p], Z180 0.8 [668c 0q 0f 0s 4p], SuperSPARC 0.8 [184c 0q 0f 0s 0p], SweRV 0.8 [0c 0q 0f 0s 4p], Nios II 0.8 [328c 0q 0f 0s 3p], RISC-II 0.8 [0c 0q 0f 0s 3p], H16 0.7 [0c 0q 0f 0s 0p], Ibex 0.7 [0c 0q 2f 0s 0p], VexRiscv 0.7 [0c 0q 0f 0s 15p], Rocket 0.7 [0c 0q 6f 0s 0p], V30MZ 0.7 [1479c 0q 0f 0s 5p], Motorola 88110 0.6 [0c 0q 0f 0s 2p], PicoRV32 0.6 [0c 0q 0f 0s 5p], RCA 1802 0.6 [1079c 0q 0f 0s 14p], SOAR 0.6 [0c 0q 3f 0s 1p], V60 0.6 [741c 0q 0f 0s 1p], UltraSPARC IIIi 0.6 [310c 0q 0f 0s 7p], NS32000 0.6 [0c 0q 0f 0s 6p], WD16 0.6 [139c 0q 0f 0s 0p], PA-RISC 7100 0.6 [56c 0q 0f 0s 0p], Signetics 2650 0.5 [615c 0q 0f 0s 3p], Firestorm 0.5 [0c 0q 4f 0s 0p], CP1610 0.5 [0c 0q 0f 0s 2p], TILE64 0.5 [55c 0q 0f 0s 1p], PACE 0.5 [100c 0q 0f 0s 0p], NS32032 0.5 [0c 0q 0f 0s 2p], ROMP 0.5 [158c 0q 0f 0s 0p], Clipper 0.5 [120c 0q 0f 0s 0p], TLCS-900 0.5 [0c 0q 0f 0s 0p], WE32000 0.5 [0c 0q 0f 0s 2p], LEON 0.5 [491c 0q 0f 0s 1p], LH5801 0.5 [0c 0q 0f 0s 0p], MCS-40 0.4 [1012c 0q 0f 0s 0p], CP1600 0.4 [0c 0q 0f 0s 4p], Fairchild F8 0.4 [423c 0q 0f 0s 2p], V810 0.4 [0c 0q 0f 0s 0p], National SC/MP 0.4 [240c 0q 0f 0s 0p], MCP-1600 0.3 [113c 0q 0f 0s 0p], MN10300 0.3 [0c 0q 0f 0s 1p], PPS-4 0.3 [137c 0q 0f 0s 0p], CVA6 0.3 [0c 0q 1f 0s 3p], H6280 0.3 [785c 0q 0f 0s 2p], PPS-41 0.3 [0c 0q 0f 0s 0p], Intersil 6100 0.2 [199c 0q 0f 0s 1p], National IMP-16 0.2 [0c 0q 0f 0s 1p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
