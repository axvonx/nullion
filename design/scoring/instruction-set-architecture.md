# Scoring: instruction-set-architecture (Name an instruction set architecture)

370 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 12 (3%) | 12 | 0 |
| leak | 24 (6%) | 24 | 0 |
| race | 24 (6%) | 24 | 0 |
| heisenbug | 308 (83%) | 308 | 0 |

Same tier as today: 370/370 (100%).

## Off-by-one (2)

x86 5.3 [17851c 20198q 1f 0s 650p], ARM 5.0 [32752c 604q 0f 0s 70p]

## Null pointer exception (12)

JVM bytecode 4.0* [0c 191q 0f 0s 104p], 8086 3.6 [8091c 2988q 0f 0s 28p], MIPS 3.4 [8758c 5965q 0f 0s 9p], AArch64 3.3 [10091c 2079q 0f 0s 1071p], RISC-V 3.1 [16803c 1345q 0f 0s 1578p], Motorola 68000 3.0 [2462c 240q 0f 0s 143p], PowerPC 3.0 [9793c 829q 1f 0s 506p], WebAssembly 2.8 [13597c 2947q 1f 0s 4356p], 6502 2.6 [10335c 240q 0f 0s 119p], Z80 2.5 [11426c 0q 0f 0s 17p], System/360 2.0 [476c 0q 0f 0s 76p], 8080 2.0 [0c 42q 0f 0s 30p]

## Memory leak (24)

Intel 4004 1.9 [8676c 0q 0f 0s 28p], AVR 1.9 [3364c 844q 0f 0s 49p], SPARC 1.9 [4148c 368q 0f 0s 390p], PIC 1.8 [2558c 233q 0f 0s 8p], PDP-11 1.8 [1065c 35q 0f 0s 326p], DEC Alpha 1.8 [3015c 0q 1f 0s 108p], 8051 1.7 [0c 486q 0f 0s 6p], Intel 8085 1.7 [3182c 115q 0f 0s 6p], eBPF 1.6 [5296c 761q 0f 0s 722p], MARIE 1.5 [0c 97q 0f 0s 0p], Little Man Computer 1.4 [0c 94q 0f 0s 0p], AMD GCN 1.3 [4345c 284q 0f 0s 186p], ColdFire 1.2 [0c 30q 4f 0s 15p], PDP-10 1.1 [2398c 2q 0f 0s 121p], Cell Broadband Engine Architecture 1.1 [6278c 0q 0f 0s 5p], MSP430 1.1 [1043c 646q 1f 0s 40p], Freescale HC11 1.0 [0c 40q 0f 0s 10p], Qualcomm Hexagon 1.0 [1713c 51q 0f 0s 13p], Xtensa 1.0 [0c 35q 0f 0s 72p], MicroBlaze 0.9 [533c 103q 0f 0s 10p], PA-RISC 0.9 [1053c 5q 0f 0s 105p], Cray-1 0.9 [5819c 0q 0f 0s 99p], STM8 0.8 [0c 83q 0f 0s 11p], Nios II 0.7 [328c 144q 0f 0s 3p]

## Race condition (24)

VAX 1.9 [4168c 0q 0f 0s 0p], SSEM 1.8 [0c 0q 0f 0s 20p], PDP-8 1.3 [2253c 0q 0f 0s 55p], z/Architecture 1.2 [1696c 24q 0f 0s 57p], PDP-1 0.9 [0c 0q 0f 0s 36p], Intel 8008 0.9 [3154c 0q 0f 0s 9p], eZ80 0.9 [0c 0q 0f 0s 27p], Renesas RX 0.8 [0c 19q 0f 0s 2p], SuperH 0.8 [3062c 3q 0f 0s 34p], LoongArch 0.7 [0c 0q 0f 0s 69p], PDP-7 0.7 [0c 0q 0f 0s 33p], i860 0.7 [0c 0q 0f 0s 30p], Transputer 0.7 [1131c 0q 0f 0s 75p], AVR32 0.7 [212c 20q 0f 0s 3p], Intel i860 0.7 [1266c 0q 0f 0s 30p], PicoBlaze 0.7 [126c 18q 0f 0s 1p], Renesas RL78 0.6 [135c 11q 0f 0s 3p], i960 0.6 [0c 0q 0f 0s 21p], PDP-6 0.6 [0c 0q 1f 0s 23p], IBM 704 0.5 [0c 0q 0f 0s 19p], CDC 6600 0.5 [2579c 0q 0f 0s 25p], Intel i960 0.5 [1330c 0q 0f 0s 21p], Eclipse 0.5 [0c 0q 22f 0s 2p], Intel iAPX 432 0.4 [1448c 0q 0f 0s 22p]

## Heisenbug (308)

Berkeley RISC 1.9 [546c 0q 0f 0s 13p], DLX 1.8 [414c 0q 0f 0s 0p], 6800 1.8 [0c 8q 0f 0s 14p], LC-3 1.8 [0c 0q 0f 0s 11p], Hack 1.7 [0c 0q 0f 0s 0p], LC-2 1.6 [0c 0q 0f 0s 0p], System/370 1.6 [0c 0q 0f 0s 17p], Simplified Instructional Computer 1.6 [0c 0q 0f 0s 0p], 6809 1.4 [0c 0q 0f 0s 10p], ARC 1.4 [785c 0q 0f 0s 0p], Z8 1.3 [0c 0q 0f 0s 0p], MIPS-X 1.2 [36c 0q 0f 0s 0p], 65816 1.2 [0c 8q 0f 0s 14p], Y86 1.2 [0c 0q 0f 0s 0p], SAP-1 1.1 [0c 0q 0f 0s 0p], CRIS 1.1 [64c 0q 0f 0s 0p], FR 1.0 [0c 0q 0f 0s 1p], Motorola 6805 1.0 [0c 0q 0f 0s 0p], VISC architecture 1.0 [0c 0q 0f 0s 0p], 8x300 1.0* [0c 0q 0f 0s 0p], Motorola 88000 1.0 [662c 0q 0f 0s 5p], u'nSP 1.0 [0c 0q 0f 0s 1p], Cell SPU 1.0 [0c 0q 0f 0s 1p], ShBoom 1.0 [0c 0q 0f 0s 1p], IBM ESA/390 1.0 [0c 0q 0f 0s 3p], PTX 0.9 [382c 0q 0f 0s 8p], Intel 4040 0.9 [0c 0q 0f 0s 0p], TMS320 0.9 [0c 0q 0f 0s 1p], Z8000 0.9 [0c 0q 0f 0s 16p], IBM System/370-XA 0.9 [0c 0q 0f 0s 2p], Zilog Z8000 0.9 [830c 0q 0f 0s 16p], hpc 0.8 [0c 0q 0f 0s 0p], TI C6000 0.8 [0c 0q 0f 0s 0p], ARCompact 0.8 [0c 0q 0f 0s 1p], Freescale HC16 0.8 [0c 0q 0f 0s 0p], IBM System/7 0.8 [0c 0q 0f 0s 1p], Zilog Z800 0.8 [0c 0q 0f 0s 0p], ROMP 0.8 [0c 0q 0f 0s 0p], MCS-40 0.8 [0c 0q 0f 0s 0p], SM510 0.8 [0c 0q 0f 0s 0p], EISC 0.7 [0c 0q 0f 0s 0p], TMS9900 0.7 [0c 0q 0f 0s 16p], V60 0.7 [0c 0q 0f 0s 1p], MIX 0.7 [0c 0q 0f 0s 3p], Infineon TriCore 0.7 [351c 9q 0f 0s 8p], LR35902 0.7 [0c 0q 0f 0s 2p], C166 0.7 [0c 0q 0f 0s 0p], CCPU 0.7 [0c 0q 0f 0s 0p], OpenRISC 0.7 [511c 0q 0f 0s 8p], IBM System/3 0.7 [0c 0q 0f 0s 2p], Intel MCS-48 0.7 [894c 0q 0f 0s 2p], Unicore 0.7 [48c 0q 0f 0s 0p], OpenRISC 1000 0.7 [0c 0q 0f 0s 2p], RiSC-16 0.7 [0c 0q 0f 0s 0p], PDP-5 0.7 [341c 0q 0f 0s 2p], Motorola S08 0.7 [0c 0q 0f 0s 0p], TMS320C5x 0.7 [0c 0q 0f 0s 0p], 78K 0.7 [774c 0q 0f 0s 0p], TMS320C54x 0.7 [0c 0q 0f 0s 0p], V60/V70 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
