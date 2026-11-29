# Source audit: simd-extension (Name a SIMD extension)

Status draft, 73 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## x86 vector extensions · ~44 in bank · 10 verified missing

Missing: AMX-TILE, AMX-INT8, AMX-BF16, AMX-FP16, AMX-COMPLEX, FMA3, FMA4, GFNI, VAES, VPCLMULQDQ

- ~ github `gcc-mirror/gcc gcc/config/i386`: 285 entries, 2 already in the bank, 283 new (shares almost nothing with the bank: probably not a list of this category). New: acev1intrin, adxintrin, ammintrin, amxavx512intrin, amxbf16intrin, amxcomplexintrin, amxfp16intrin, amxfp8intrin, amxint8intrin, amxmovrsintrin
- ✓ github `simd-everywhere/simde simde/x86`: 19 entries, 13 already in the bank, 6 new; lists 1 of the missing (GFNI). New: aes, bmi, clmul, fma, gfni, svml
- ✓ wiki `Category:X86 instructions`: 50 entries, 11 already in the bank, 39 new. New: AES instruction set, Advanced Matrix Extensions, Advanced Synchronization Facility, Alternate Instruction Set, Bit Test, CLMUL instruction set, CPUID, EVEX prefix, FCMOV, FMA instruction set

## RISC-V · ~11 in bank · 10 verified missing

Missing: P, Zve32f, Zve64x, Zve64f, Zvkg, Zvkn, Zvks, Zvkt, Zvfbfmin, Zvfbfwma

- ~ local `refs/git/riscv-opcodes`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: csrs32, pyrightconfig, LICENSE, uv, Dockerfile, Makefile, csrs, pyproject, arg lut, tests
- ~ github `gcc-mirror/gcc gcc/config/riscv`: 146 entries, 0 already in the bank, 146 new (shares almost nothing with the bank: probably not a list of this category). New: andes 23 series, andes 25 series, andes 45 series, andes vector builtins bases, andes vector builtins bases, andes vector builtins functions, andes vector, andes, andes, andes vector
- ~ wiki `Category:RISC-V`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: Baikal CPU, Codasip, DeepComputing, Espressif Systems, European Processor Initiative, Freedom U540, HiFive Unleashed, RISC V, RISC V assembly language, RISC V ecosystem

## Arm · ~5 in bank · 7 verified missing

Missing: SME, SME2, Dot Product, BF16, FHM, RDM, Cryptography Extensions

- ✓ github `gcc-mirror/gcc gcc/config/aarch64`: 128 entries, 4 already in the bank, 124 new; lists 1 of the missing (SME). New: abi ms protos, abi ms, abi ms, acle builtins, acle builtins, arches, builtin pairs, builtins, builtins, c
- ✓ github `gcc-mirror/gcc gcc/config/arm`: 138 entries, 3 already in the bank, 135 new. New: README interworking, aarch bti insert, aarch common protos, aarch common, aarch common, aarch cost tables, aout, arm builtins, arm builtins, arm c

## DSP and accelerator cores · ~1 in bank · 6 verified missing

Missing: HiFi, C6x, Blackfin, SHARC, CEVA-XC, Apple AMX

- ~ github `llvm/llvm-project llvm/lib/Target/Hexagon`: 151 entries, 0 already in the bank, 151 new (shares almost nothing with the bank: probably not a list of this category). New: AsmParser, BitTracker, BitTracker, CMakeLists, Disassembler, HLXExpandPseudos, Hexagon, Hexagon, HexagonAggressiveRDFCopy, HexagonAggressiveRDFCopy
- ~ github `gcc-mirror/gcc gcc/config/c6x`: 28 entries, 0 already in the bank, 28 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (C6x). New: c6x isas, c6x modes, c6x mult, c6x mult.md, c6x opts, c6x protos, c6x sched, c6x sched.md, c6x tables, c6x tables.opt
- ~ wiki `Category:Digital signal processors`: 49 entries, 0 already in the bank, 49 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Blackfin). New: AT&T DSP1, Ambric, Asynchronous array of simple processors, Bionz, Blackfin, CxProcess, DIGIC, DSP/BIOS Link, Digital signal controller, Digital signal processor

## MIPS · ~3 in bank · 2 verified missing

Missing: MIPS-3D, DSP ASE

- ~ wiki `Category:MIPS architecture`: 93 entries, 1 already in the bank, 92 new (shares almost nothing with the bank: probably not a list of this category). New: ASCI Blue Mountain, Acer PICA, Advanced Computing Environment, Alias Systems Corporation, Amoeba, BS2000, Baikal CPU, Celerity Computing, Contiki, Cray
- ✓ github `gcc-mirror/gcc gcc/config/mips`: 100 entries, 3 already in the bank, 97 new. New: 10000, 20kc, 24k, 3000, 4000, 4100, 4130, 4300, 4600, 4k

## SPARC · ~3 in bank · 2 verified missing

Missing: HPC-ACE, HPC-ACE2

- ~ wiki `Category:SPARC microprocessors`: 27 entries, 0 already in the bank, 27 new (shares almost nothing with the bank: probably not a list of this category). New: ERC32, FeiTeng, HAL SPARC64, HyperSPARC, LEON, MB86900, MCST R1000, MCST R2000, MCST R500S, MicroSPARC
- ~ github `gcc-mirror/gcc gcc/config/sparc`: 59 entries, 0 already in the bank, 59 new (shares almost nothing with the bank: probably not a list of this category). New: biarch64, constraints, cypress, default64, driver sparc, freebsd, hypersparc, leon, leon5, linux

## Power · ~3 in bank · 1 verified missing

Missing: MMA

- ✓ github `gcc-mirror/gcc gcc/config/rs6000`: 166 entries, 3 already in the bank, 163 new; lists 1 of the missing (MMA). New: 40x, 440, 476, 476, 476, 476.opt, 601, 603, 6xx, 7450
- ~ wiki `Category:PowerPC microprocessors`: 34 entries, 0 already in the bank, 34 new (shares almost nothing with the bank: probably not a list of this category). New: Broadway, Cell, Communications Processor Module, Espresso, Gekko, IBM RS64, IBM Rivina, Kilocore, MPC5xx, Motorola G5 project

## LoongArch · ~2 in bank · 0 verified missing

- ~ github `gcc-mirror/gcc gcc/config/loongarch`: 46 entries, 2 already in the bank, 44 new (shares almost nothing with the bank: probably not a list of this category). New: constraints, elf, generic, genopts, gnu user, la464, larchintrin, lasxintrin, linux, builtins
