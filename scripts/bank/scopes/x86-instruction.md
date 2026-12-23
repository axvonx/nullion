# Scope: Name an x86 instruction
id: x86-instruction · by: claude (draft: the owner may veto any line)

A mnemonic for a machine instruction of the x86 and x86-64 instruction sets as Intel's or another maker's manual lists them, from the 8086 instructions through the SSE, AVX and AVX-512 extensions to the system and security instructions of later CPUs. It also covers the few undocumented instructions that programmers have named, such as LOADALL. The prompt asks for the instruction's name, not its encoding, operands, or the tool that runs it.

## Sub-kinds
- integer and control: MOV, ADD, IMUL, BSWAP, POPCNT, LZCNT, JMP, CALL, CMPXCHG8B
- x87 floating point: FLD, FSTP, FSIN, FYL2X, FNINIT
- SSE and SIMD: MOVAPS, PADDD, PSHUFB, PCLMULQDQ, AESENC
- AVX, AVX2 and AVX-512: VMOVDQU, VFMADD231PS, VPGATHERDD, VPTERNLOGD
- system and privileged: CPUID, RDTSC, LGDT, INVLPG, WRMSR, VMLAUNCH, SYSENTER, XSAVE
- transactional and security: XBEGIN, XEND, XTEST, ENDBR64, ENCLS, XSUSLDTRK
- undocumented and historical: LOADALL (286 and 386), SALC

## In
- Instructions only one maker's chips ever had: AMD (3DNow!, XOP, SKINIT), Cyrix, VIA PadLock.
- Instruction prefixes, which assemblers write as mnemonics (LOCK, REP, XACQUIRE).
- Mnemonics the SDM lists under any extension, with the width or condition suffix when that is how people write them (MOVSB, CMOVZ).
- Undocumented opcodes that programmers gave names to, such as LOADALL (owner-confirmed).
- Instructions from later CPU generations, such as XSUSLDTRK, while the SDM lists them.

## Out
- Intrinsics and C wrappers: _mm256_fmadd_ps, __builtin_ia32_pause
- Assembler directives, macros and pseudo-ops: db, DD, ALIGN, .text
- Registers, flags and feature bits: EAX, ZMM0, ZF, AVX2 as a CPU feature flag
- Encodings and operand forms: ADD r/m8, imm8; opcode bytes such as 0F 38 00
- Tools that assemble, disassemble, emulate or compile code: NASM, objdump, Bochs, gcc
- Instruction sets other than x86 and x86-64, such as ARM and RISC-V

## Examples
- off-by-one: MOV, ADD, INC, JMP, PUSH
- npe: IMUL, BSWAP, MOVAPS, PSHUFB, FLD
- leak: CPUID, RDTSC, XSAVE, LGDT, WRMSR
- race: XBEGIN, XEND, VPGATHERDD, ENDBR64, VMLAUNCH
- heisenbug: LOADALL, XSUSLDTRK, FSIN, SYSENTER, AESENC
