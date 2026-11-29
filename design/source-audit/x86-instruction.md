# Source audit: x86-instruction (Name an x86 instruction)

Status draft, 1496 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Integer ALU, moves and stack · ~27 in bank · 10 verified missing

Missing: ADC, SBB, MOVZX, MOVSX, ROL, ROR, SAR, XADD, BSWAP, CMPXCHG8B

- ~ local `src/nasm/x86`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: insns
- ✗ github `intel/xed datafiles`: gh api: gh: Not Found (HTTP 404)
- ✓ wiki `Category:X86 instructions`: 50 entries, 11 already in the bank, 39 new. New: AES instruction set, AVX 512, Advanced Matrix Extensions, Advanced Synchronization Facility, Advanced Vector Extensions, Alternate Instruction Set, Bit Test, CLMUL instruction set, EVEX prefix, Extended MMX

## Control flow, branches, interrupts and returns · ~11 in bank · 10 verified missing

Missing: IRET, IRETQ, LRET, LOOP, LOOPE, LOOPNE, JECXZ, JRCXZ, JCXZ, ENTER

- ~ local `src/nasm/x86`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: insns
- ✗ github `intel/xed datafiles`: gh api: gh: Not Found (HTTP 404)
- ✓ wiki `Category:X86 instructions`: 50 entries, 11 already in the bank, 39 new. New: AES instruction set, AVX 512, Advanced Matrix Extensions, Advanced Synchronization Facility, Advanced Vector Extensions, Alternate Instruction Set, Bit Test, CLMUL instruction set, EVEX prefix, Extended MMX

## String ops, flags, sign-extension and legacy BCD · ~17 in bank · 10 verified missing

Missing: MOVSB, STOSB, LODSB, SCASB, CMPSB, CBW, CWD, CDQ, CQO, PUSHF

- ~ local `src/nasm/x86`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: insns
- ✗ github `intel/xed datafiles`: gh api: gh: Not Found (HTTP 404)
- ✓ wiki `Category:X86 instructions`: 50 entries, 11 already in the bank, 39 new. New: AES instruction set, AVX 512, Advanced Matrix Extensions, Advanced Synchronization Facility, Advanced Vector Extensions, Alternate Instruction Set, Bit Test, CLMUL instruction set, EVEX prefix, Extended MMX

## Bit scan, bit test, BMI1/BMI2 and CRC · ~1 in bank · 10 verified missing

Missing: BSF, BSR, BT, BTS, TZCNT, LZCNT, ANDN, PDEP, PEXT, MULX

- ✗ github `intel/xed datafiles`: gh api: gh: Not Found (HTTP 404)
- ~ github `capstone-engine/capstone arch/X86`: 38 entries, 0 already in the bank, 38 new (shares almost nothing with the bank: probably not a list of this category). New: X86ATTInstPrinter, X86BaseInfo, X86Disassembler, X86Disassembler, X86DisassemblerDecoder, X86DisassemblerDecoder, X86DisassemblerDecoderCommon, X86GenAsmWriter, X86GenAsmWriter1, X86GenAsmWriter1 reduce
- ✓ local `refs/uops-instructions.xml`: a file (142716664 bytes) naming 6 of the missing (TZCNT, LZCNT, ANDN, PDEP, PEXT, MULX): needs an extract regex to harvest

## AVX-512 (EVEX), FP16/BF16 and AVX10 · ~500 in bank · 10 verified missing

Missing: KMOVW, KMOVB, KMOVD, KMOVQ, KANDW, KORW, KXORW, KTESTW, KORTESTW, KSHIFTLW

- ~ github `llvm/llvm-project llvm/lib/Target/X86`: 168 entries, 0 already in the bank, 168 new (shares almost nothing with the bank: probably not a list of this category). New: AsmParser, CMakeLists, Disassembler, GISel, ImmutableGraph, MCA, MCTargetDesc, README FPStack, README SSE, README X86 64
- ✗ github `intel/xed datafiles`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/nasm/x86`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: insns

## System, privileged, virtualization, security, TSX and power · ~170 in bank · 10 verified missing

Missing: XBEGIN, RDTSCP, RDPMC, RDPID, RDFSBASE, WRFSBASE, MONITOR, MWAIT, PAUSE, TPAUSE

- ✗ github `intel/xed datafiles`: gh api: gh: Not Found (HTTP 404)
- ~ github `llvm/llvm-project llvm/lib/Target/X86`: 168 entries, 0 already in the bank, 168 new (shares almost nothing with the bank: probably not a list of this category). New: AsmParser, CMakeLists, Disassembler, GISel, ImmutableGraph, MCA, MCTargetDesc, README FPStack, README SSE, README X86 64
- ✓ local `refs/uops-instructions.xml`: a file (142716664 bytes) naming 0 of the missing: needs an extract regex to harvest

## x87 FPU · ~105 in bank · 0 verified missing

- ✓ local `refs/uops-instructions.xml`: a file (142716664 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✗ github `intel/xed datafiles`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/nasm/x86`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: insns

## MMX and legacy SSE through SSE4 (non-VEX SIMD) · ~290 in bank · 0 verified missing

- ~ github `llvm/llvm-project llvm/lib/Target/X86`: 168 entries, 0 already in the bank, 168 new (shares almost nothing with the bank: probably not a list of this category). New: AsmParser, CMakeLists, Disassembler, GISel, ImmutableGraph, MCA, MCTargetDesc, README FPStack, README SSE, README X86 64
- ✗ github `intel/xed datafiles`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/nasm/x86`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: insns

## AVX, AVX2, FMA3 and F16C (VEX-encoded) · ~200 in bank · 0 verified missing

- ~ github `llvm/llvm-project llvm/lib/Target/X86`: 168 entries, 0 already in the bank, 168 new (shares almost nothing with the bank: probably not a list of this category). New: AsmParser, CMakeLists, Disassembler, GISel, ImmutableGraph, MCA, MCTargetDesc, README FPStack, README SSE, README X86 64
- ✗ github `intel/xed datafiles`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/nasm/x86`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: insns

## Crypto (AES, SHA, GFNI, PCLMUL, SM3/SM4, Key Locker, PadLock) and AMX tiles · ~125 in bank · 0 verified missing

- ~ github `llvm/llvm-project llvm/lib/Target/X86`: 168 entries, 0 already in the bank, 168 new (shares almost nothing with the bank: probably not a list of this category). New: AsmParser, CMakeLists, Disassembler, GISel, ImmutableGraph, MCA, MCTargetDesc, README FPStack, README SSE, README X86 64
- ✗ github `intel/xed datafiles`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/nasm/x86`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: insns
