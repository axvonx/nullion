# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: instruction set, ISA, architecture.

## instruction-set-architecture

25 candidates; 12 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Nova ⚠ counts said npe | 0 | 5 | 26 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Clipper | 0 | 4 | 4 | 0.72 | race | judge | race | — |
| Nios II | 2 | 2 | 5 | 0.65 | heisenbug | judge | heisenbug | — |
| Transputer | 0 | 27 | 1 | 0.55 | leak | counts | race | — |
| S+core ⚠ counts said leak | 0 | 1 | 72 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| Unicore | 0 | 3 | 2 | 0.55 | heisenbug | judge | heisenbug | — |
| DLX | 0 | 3 | 1 | 0.46 | heisenbug | judge | heisenbug | — |
| System/370 | 0 | 9 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| TRIPS architecture | 0 | 3 | 0 | 0.31 | race | judge | race | — |
| MIPS-X | 0 | 2 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| Intel iAPX 432 | 0 | 2 | 0 | 0.25 | race | judge | race | — |
| 8080 | 0 | 0 | 1 | 0.15 | leak | judge | leak | — |
| AVR32 | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| PDP-8 | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| TMS320 | 0 | 1 | 0 | 0.15 | race | judge | race | — |
| 6800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 6809 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Motorola 88000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DEC PRISM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NS320xx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ESi-RISC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Burroughs B6x00-7x00 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unisys 2200 Series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elbrus 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PDP-5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): S+core (counts said leak, now heisenbug), Nova (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 6502, 8051, 8086, aarch64, adapteva epiphany, amd gcn, andes nds32, arc, arm, avr, blackfin, c-sky, cris, dec alpha, ebpf, ft32, fujitsu fr-v, fujitsu fr30, hitachi h8, ia-64, infineon tricore, jvm bytecode, lanai, latticemico32, loongarch, matsushita mn10300, microblaze, mips, mitsubishi m32r, mmix, motorola 68000, motorola m·core, moxie, msp430, nec v850, nec vector engine, openrisc, pa-risc, pdp-11, pic, powerpc, ptx, qualcomm hexagon, renesas rl78, renesas rx, risc-v, sanyo xstormy16, sparc, superh, system/360, ti c6000, ti pru, vax, visium, vitesse iq2000, webassembly, x86, xmos xcore, xtensa, z/architecture, z80

## Re-source report

2026-11-30 08:49 UTC, scripts/bank/resource.py (pipeline v1, 4ac4f77+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 61 -> 86 (25 added). Scope: existing.
- Head recall (probe of 60): 37 -> 45 playable. Still missed (no source names them; add by hand if they belong): i860, Multiflow TRACE, LC-3, MIX, Z8000, TMS9900, Signetics 2650, Propeller, PDP-10, CDC 6600, Burroughs B5000, Am29000, ZPU, TILE, Cell SPU.
- Precision on added answers: 10/10 members; tier questionable: DLX.
- Sources added to the plan: Category:Instruction set architectures, refs/wikipedia-lists/Comparison_of_instruction_set_architectures.links.txt; scope Main sources written: Comparison of instruction set architectures, Instruction set architectures, llvm/llvm-project/llvm/lib/Target.
- Cost: 7 calls, 37,253 tokens in, 43,264 out; 164 s wall (memory 54s, sources 7s, pipeline 58s, names 29s, precision 16s).

### Added, by tier

- **Memory leak** (6): AVR32, Nova, Clipper, 6800, 8080, Transputer
- **Race condition** (5): 6809, Motorola 88000, TRIPS architecture, Intel iAPX 432, TMS320
- **Heisenbug** (14): eSi-RISC, PDP-8, System/370, DLX, DEC PRISM, MIPS-X, NS320xx, S+core, Nios II, Unicore, Burroughs B6x00-7x00, Unisys 2200 Series, Elbrus 2000, PDP-5

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (30): EISC, AM29000, SHARC, ARCompact, WE 32000, XAP, CDC 160 series, CDC 3000 series, CDC 6000 series, M8C, PDP-1, MIX, Fujitsu FR, CP1600, IBM Series/1, IBM System/7, ROMP, C166, MCS-48, i860, MAXQ, Motorola 6805, Freescale HC11, ColdFire, COP8, CR16, 78K0R, 78K/0S, 78K/I, OpenRISC 1000.
- Folded into an existing answer as an alias (18): ARMv2 -> ARM, ARMv3 -> ARM, ARMv4 -> ARM, PIC17 -> PIC, PIC18 -> PIC, MIPS III -> MIPS, MIPS IV -> MIPS, V850E1 -> NEC V850, V850ES -> NEC V850, V850E2 -> NEC V850, V850E2S -> NEC V850, SH-2 -> SuperH, SH2-DSP -> SuperH, SH-2A -> SuperH, SH-3 -> SuperH, SH-3E -> SuperH, SH3-DSP -> SuperH, SH-4A -> SuperH.
- Rejected to design/inbox-rejected/instruction-set-architecture.md: 4.
- Left for you in the Inbox: 38.

### 2026-12-01 03:13 UTC (Sonnet; precision check 2/3; flagged (stayed in the Inbox): CDC 1604 (Names a specific computer model (the Control Data 1604 system, per its Wikipedia article), not an architecture name. The category asks for a named ISA, not a machine. Specialists-tier fits if it were kept.))

- Accepted into their suggested tiers as (auto), no source names them (2): DSP1600, SH-5.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/instruction-set-architecture.md: 0.
- Left for you in the Inbox: 36 (36 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:12 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): Intel i960, LC-3, 65816, Intel 8085, RCA CDP1802, TMS9900, PDP-10, CDC 6600, Burroughs B5000, Cray-1, TMS320C54x.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/instruction-set-architecture.md: 0.
- Left for you in the Inbox: 36 (36 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:14 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (48): CDC 1604, CDC STAR-100, BESM-6, CPU16, CDP1802, 78K, 78K/0, Apollo PRISM, Berkeley RISC, CADR, CAP computer, CDC 3000, CDC 6000, DSP16, F2MC-8L/F2MC-8FX, FR, H8/500, Freescale HC16, GE-600 series, H8, H8/300H, H8/300L, H8S, H8SX, HP 3000, LatticeMico8, M16C, M32C, MAJC, Mico32, Mitsubishi D10V, Mitsubishi D30V, PDP-12, PDP-15, PDP-4, PDP-6, PDP-7, PDP-9, PicoBlaze, NEC SX architecture, TMS320C6000, Tilera ISA, V60/V70, Z8, Z8000, Z80000, i960, picoJava.
- Folded into an existing answer as an alias (9): 680x0 -> Motorola 68000, Intel 64 -> x86, Power Architecture -> PowerPC, Power ISA v2.04 -> PowerPC, Power ISA v2.05 -> PowerPC, Power ISA v2.06B -> PowerPC, PowerPC v2.01 -> PowerPC, PowerPC v2.02 -> PowerPC, m88k -> Motorola 88000.
- Rejected to design/inbox-rejected/instruction-set-architecture.md: 22.
- Left for you in the Inbox: 53 (53 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:02 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (41): R8C, RH850, SAM8, eZ8, eZ80, Honeywell Bull DPS-88, UNIVAC 1100/2200 series, AMD Am29000, Burroughs B2000/B3000/B4000 series, Burroughs B5000 series, CompactRISC, DG Nova, DSP56800, ECLIPSE/MV, F2MC-16, Honeywell Series 60 Level 66, HP 2100, IBM 1130, IBM 1400 series, IBM 1620, IBM 650, IBM 701, IBM 702, IBM 704, IBM 7070, IBM 709, IBM ACS, IBM Stretch, S-1 (LLNL), MIL-STD-1750A, Teak, TriMedia, V810, μCOM-87, Signetics 2650, Intel 4004, Intel 4040, Mitsubishi 740, 7700 Family, 7900 Series, Intel 8008.
- Folded into an existing answer as an alias (16): ARM A32 -> ARM, Itanium (IA-64) -> IA-64, MIPS II -> MIPS, MIPS V -> MIPS, MIPS I -> MIPS, SH2A-FPU -> SuperH, SH4AL-DSP -> SuperH, VelociTI VLIW architecture -> TI C6000, 360/195 -> System/360, Motorola 68000 family -> Motorola 68000, Motorola 68020 -> Motorola 68000, Motorola 68030 -> Motorola 68000, Motorola 68040 -> Motorola 68000, Motorola 68060 -> Motorola 68000, Intel 80186 -> x86, Intel 80188 -> x86.
- Rejected to design/inbox-rejected/instruction-set-architecture.md: 5.
- Left for you in the Inbox: 60 (60 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:27 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Eclipse (No source line; Wikipedia 'Eclipse' is a namesake (IDE/astronomy). Data General Eclipse ISA exists, but the bare name is ambiguous and unsupported by evidence, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (23): Honeywell 6000, Mill architecture, Mitsubishi 740 family, Infineon C166, Ferranti F100-L, Freescale RS08, HP Saturn, IBM ESA/390, IBM System/370-XA, Intel MCS-48, Intel MCS-96, Intel i860, Toshiba MeP, Motorola DSP56000, Motorola S08, NCR/32, NEC V60, NS32000, Rekursiv, ST200, ZPU, Zilog Z800, Zilog Z8000.
- Folded into an existing answer as an alias (1): Intel MCS-51 -> 8051.
- Rejected to design/inbox-rejected/instruction-set-architecture.md: 6.
- Left for you in the Inbox: 55 (55 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:58 UTC (Sonnet; its 51 unsure to Opus, which answered 50; precision check 6/10, second sample 1/2; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): TMS34010 (A specific chip (a graphics processor), named for one implementation; the scope excludes chips, though its ISA is real, and it is not named as an architecture.); Eclipse (Ambiguous; Data General Eclipse is a real ISA, but the only evidence is a namesake article about the IDE and nothing confirms the ISA sense, so treated as unsupported.); CSIRAC (A specific computer machine, not a named ISA; the Wikipedia article is about the machine.); BESM-1 (A specific early Soviet computer model, not a distinct named ISA; BESM is the family and this is one machine.); Oak DSP Core (No source line; Oak DSP Core is a DSP core (a licensable IP core from DSP Group), not a clearly named ISA, so I can't confirm it as an ISA from memory. Treated as a chip/core, which is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (7): CDC Cyber 180, CEVA-X, CEVA-XC, CDC Cyber 70/170, VISC architecture, Cell Broadband Engine Architecture, Simplified Instructional Computer.
- Folded into an existing answer as an alias (19): ARCtangent -> ARC, DSP16A -> DSP16, CDC 7600 -> CDC 6600, CDC Cyber 200 -> CDC STAR-100, GE-645 -> GE-600 series, Honeywell 6180 -> GE-600 series, Honeywell DPS-8 -> GE-600 series, Honeywell DPS-8M -> GE-600 series, HD6309 -> 6809, HD64180 -> Z80, PowerPC AS -> PowerPC, MCS-41 -> MCS-48, Motorola 6801 -> 6800, Book E -> PowerPC, NS32008 -> NS32000, POWER1 -> PowerPC, POWER2 -> PowerPC, Intel 80286 -> x86, Intel iAPX -> Intel iAPX 432.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/instruction-set-architecture.md: 19.
- Left for you in the Inbox: 10 (10 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:34 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Eclipse, Elbrus, Fairchild F8, IBM 801, Multiflow TRACE, SC/MP, STM8, Y86.
- Folded into an existing answer as an alias (1): Nios -> Nios II.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/instruction-set-architecture.md: 2.
- Left for you in the Inbox: 9 (9 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
