# Source audit: x86-cpu-feature-flag (Name an x86 CPU feature flag)

Status draft, 75 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## SIMD and vector extensions · ~20 in bank · 10 verified missing

Missing: AVX512BW, AVX512DQ, AVX512CD, AVX512VBMI, AVX512_BF16, AVX512_FP16, AVX512IFMA, AVX-VNNI, FMA4, SSE4a

- ✓ local `kernel/linux-src/arch/x86/include/asm/cpufeatures.h`: a file (43571 bytes) naming 10 of the missing (AVX512BW, AVX512DQ, AVX512CD, AVX512VBMI, AVX512_BF16, AVX512_FP16): needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/Comparison_of_instruction_set_architectures.json`: a file (45746 bytes) naming 1 of the missing (FMA4): needs an extract regex to harvest
- ✓ local `refs/uops-instructions.xml`: a file (142716664 bytes) naming 0 of the missing: needs an extract regex to harvest

## Virtualization · ~4 in bank · 10 verified missing

Missing: VPID, FlexPriority, Unrestricted guest, AVIC, VMFUNC, Pause filter, Decode assists, Flush by ASID, VGIF, VNMI

- ✓ local `kernel/linux-src/arch/x86/include/asm/cpufeatures.h`: a file (43571 bytes) naming 8 of the missing (VPID, FlexPriority, AVIC, Pause filter, Decode assists, Flush by ASID): needs an extract regex to harvest
- ~ wiki `Category:Virtualization`: 148 entries, 0 already in the bank, 148 new (shares almost nothing with the bank: probably not a list of this category). New: AI assisted virtualization software, ALGOL 68C, Amazon Machine Image, Application Defined Network, Application virtualization, Apptainer, Binary translation, Blue Pill, Bytecode, CHIP 8

## Memory protection and isolation · ~9 in bank · 10 verified missing

Missing: UMIP, SME, SEV, SEV-ES, SEV-SNP, PKS, CET IBT, CET shadow stack, MKTME, SGX2

- ✓ local `kernel/linux-src/arch/x86/include/asm/cpufeatures.h`: a file (43571 bytes) naming 6 of the missing (UMIP, SME, SEV, SEV-ES, SEV-SNP, SGX2): needs an extract regex to harvest
- ✗ local `src/freebsd/sys/x86/include/specialreg.h`: no such path under ~/nullion-corpora

## Speculative-execution controls · ~5 in bank · 10 verified missing

Missing: IBRS_ENHANCED, MD_CLEAR, L1D_FLUSH, ARCH_CAPABILITIES, MDS_NO, PSFD, BHI_CTRL, SBPB, IPRED_CTRL, RRSBA_CTRL

- ✓ local `refs/wikipedia-lists/Transient_execution_CPU_vulnerability.json`: a file (90283 bytes) naming 2 of the missing (MD_CLEAR, MDS_NO): needs an extract regex to harvest
- ✓ local `kernel/linux-src/arch/x86/include/asm/cpufeatures.h`: a file (43571 bytes) naming 8 of the missing (IBRS_ENHANCED, MD_CLEAR, L1D_FLUSH, ARCH_CAPABILITIES, PSFD, BHI_CTRL): needs an extract regex to harvest

## Crypto and bit-manipulation accelerators · ~11 in bank · 8 verified missing

Missing: GFNI, VAES, VPCLMULQDQ, SM3, SM4, LZCNT, TBM, AVX512_VBMI2

- ✓ local `kernel/linux-src/arch/x86/include/asm/cpufeatures.h`: a file (43571 bytes) naming 7 of the missing (GFNI, VAES, VPCLMULQDQ, SM3, SM4, TBM): needs an extract regex to harvest
- ✓ local `refs/uops-instructions.xml`: a file (142716664 bytes) naming 2 of the missing (VPCLMULQDQ, LZCNT): needs an extract regex to harvest
- ✓ wiki `Category:X86 instructions`: 50 entries, 25 already in the bank, 25 new. New: Advanced Synchronization Facility, Alternate Instruction Set, Bit Test, CPUID, EVEX prefix, FCMOV, HLT, INT, Intel BCD opcodes, Interrupt flag

## Interrupts and timers · ~5 in bank · 7 verified missing

Missing: APICv, Posted interrupts, IPI virtualization, TSC_ADJUST, RDTSCP, TSC known freq, x2AVIC

- ✓ local `kernel/linux-src/arch/x86/include/asm/cpufeatures.h`: a file (43571 bytes) naming 4 of the missing (TSC_ADJUST, RDTSCP, TSC known freq, x2AVIC): needs an extract regex to harvest
- ✗ local `src/freebsd/sys/x86/include/specialreg.h`: no such path under ~/nullion-corpora

## Paging and cache control · ~11 in bank · 7 verified missing

Missing: PCID, INVPCID, PGE, MTRR, PREFETCHW, PREFETCHWT1, CLZERO

- ✓ local `kernel/linux-src/arch/x86/include/asm/cpufeatures.h`: a file (43571 bytes) naming 5 of the missing (PCID, INVPCID, PGE, MTRR, CLZERO): needs an extract regex to harvest
- ✗ local `src/freebsd/sys/x86/include/specialreg.h`: no such path under ~/nullion-corpora

## Transactional memory · ~2 in bank · 3 verified missing

Missing: TSXLDTRK, TSX_FORCE_ABORT, RTM_ALWAYS_ABORT

- ~ wiki `Category:Transactional memory`: 21 entries, 1 already in the bank, 20 new (shares almost nothing with the bank: probably not a list of this category). New: Advanced Synchronization Facility, Broadwell, Cannon Lake, Cascade Lake, Coffee Lake, Cooper Lake, Haswell, IBM A2, IBM Blue Gene, IBM Z
- ✓ local `kernel/linux-src/arch/x86/include/asm/cpufeatures.h`: a file (43571 bytes) naming 3 of the missing (TSXLDTRK, TSX_FORCE_ABORT, RTM_ALWAYS_ABORT): needs an extract regex to harvest
