# Scoring: instruction-set-architecture (Name an instruction set architecture)

127 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 12 (9%) | 12 | 0 |
| leak | 13 (10%) | 22 | 0 |
| race | 13 (10%) | 33 | 0 |
| heisenbug | 87 (69%) | 58 | 0 |

Same tier as today: 93/127 (73%).

## Off-by-one (2)

x86 5.3 [17851c 20198q 1f 0s], ARM 5.0 [32752c 604q 0f 0s]

## Null pointer exception (12)

JVM bytecode 4.0* [0c 191q 0f 0s], 8086 3.6 [8091c 2988q 0f 0s], MIPS 3.4 [8758c 5965q 0f 0s], AArch64 3.3 [10091c 2079q 0f 0s], RISC-V 3.1 [16803c 1345q 0f 0s], Motorola 68000 3.0 [2462c 240q 0f 0s], PowerPC 3.0 [9793c 829q 1f 0s], WebAssembly 2.8 [13597c 2947q 1f 0s], 6502 2.6 [10335c 240q 0f 0s], Z80 2.5 [11426c 0q 0f 0s], System/360 2.0 [476c 0q 0f 0s], 8080 2.0 [0c 0q 0f 0s]

## Memory leak (13)

AVR 1.9 [3364c 844q 0f 0s], SPARC 1.9 [4148c 368q 0f 0s], PIC 1.8 [2558c 233q 0f 0s], PDP-11 1.8 [1065c 35q 0f 0s], 8051 1.7 [0c 486q 0f 0s], Intel 8085 1.7 [3182c 115q 0f 0s], eBPF 1.6 [5296c 761q 0f 0s], AMD GCN 1.3 [4345c 284q 0f 0s], ColdFire 1.2 [0c 30q 4f 0s], MSP430 1.1 [1043c 646q 1f 0s], Xtensa 1.0 [0c 35q 0f 0s], MicroBlaze 0.9 [533c 103q 0f 0s], Cray-1 0.9 [5819c 0q 0f 0s]

## Race condition (13)

VAX 1.9 [4168c 0q 0f 0s], DEC Alpha 1.8 [3015c 0q 1f 0s], PDP-8 1.3 [2253c 0q 0f 0s], z/Architecture 1.2 [1696c 24q 0f 0s], PDP-10 1.1 [2398c 2q 0f 0s], Qualcomm Hexagon 1.0 [1713c 0q 0f 0s], Renesas RX 0.8 [0c 19q 0f 0s], SuperH 0.8 [3062c 3q 0f 0s], AVR32 0.7 [212c 20q 0f 0s], Renesas RL78 0.6 [135c 11q 0f 0s], CDC 6600 0.5 [2579c 0q 0f 0s], XMOS XCore 0.4 [468c 16q 0f 0s], Adapteva Epiphany 0.3 [0c 29q 0f 0s]

## Heisenbug (87)

DLX 1.8 [414c 0q 0f 0s], LC-3 1.8 [0c 0q 0f 0s], 6800 1.8 [0c 8q 0f 0s], System/370 1.6 [0c 0q 0f 0s], 6809 1.4 [0c 0q 0f 0s], ARC 1.4 [785c 0q 0f 0s], MIPS-X 1.2 [36c 0q 0f 0s], 65816 1.2 [0c 8q 0f 0s], CRIS 1.1 [64c 0q 0f 0s], Freescale HC11 1.0 [0c 0q 0f 0s], Motorola 6805 1.0 [0c 0q 0f 0s], Motorola 88000 1.0 [662c 0q 0f 0s], PTX 0.9 [382c 0q 0f 0s], PDP-1 0.9 [0c 0q 0f 0s], TMS320 0.9 [0c 0q 0f 0s], PA-RISC 0.9 [1053c 5q 0f 0s], TI C6000 0.8 [0c 0q 0f 0s], ARCompact 0.8 [0c 0q 0f 0s], IBM System/7 0.8 [0c 0q 0f 0s], ROMP 0.8 [0c 0q 0f 0s], EISC 0.7 [0c 0q 0f 0s], TMS9900 0.7 [0c 0q 0f 0s], LoongArch 0.7 [0c 0q 0f 0s], MIX 0.7 [0c 0q 0f 0s], i860 0.7 [0c 0q 0f 0s], Infineon TriCore 0.7 [351c 9q 0f 0s], Nios II 0.7 [328c 0q 0f 0s], Transputer 0.7 [1131c 0q 0f 0s], C166 0.7 [0c 0q 0f 0s], OpenRISC 0.7 [511c 0q 0f 0s], Unicore 0.7 [48c 0q 0f 0s], OpenRISC 1000 0.7 [0c 0q 0f 0s], PDP-5 0.7 [341c 0q 0f 0s], TMS320C54x 0.7 [0c 0q 0f 0s], RCA CDP1802 0.6 [0c 0q 0f 0s], FT32 0.6 [0c 0q 0f 0s], MCS-48 0.6 [0c 0q 0f 0s], Andes NDS32 0.6 [0c 0q 0f 0s], Motorola M·CORE 0.6 [0c 0q 0f 0s], C-SKY 0.6 [64c 0q 0f 0s], SHARC 0.6 [0c 0q 0f 0s], TI PRU 0.6 [0c 0q 0f 0s], NEC V850 0.6 [571c 0q 0f 0s], Burroughs B5000 0.6 [1107c 0q 0f 0s], AM29000 0.6 [0c 0q 0f 0s], Nova 0.6 [0c 0q 0f 0s], Blackfin 0.6 [536c 0q 0f 0s], Lanai 0.6 [0c 0q 0f 0s], SH-5 0.5 [0c 0q 0f 0s], Moxie 0.5 [0c 0q 0f 0s], Intel i960 0.5 [1330c 0q 0f 0s], IBM Series/1 0.5 [0c 0q 0f 0s], Unisys 2200 Series 0.5 [75c 0q 0f 0s], 78K0R 0.5 [0c 0q 0f 0s], Clipper 0.5 [0c 0q 0f 0s], CR16 0.5 [0c 0q 0f 0s], CDC 6000 series 0.5 [0c 0q 0f 0s], M8C 0.4 [0c 0q 0f 0s], LatticeMico32 0.4 [132c 0q 0f 0s], 78K/I 0.4 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
