# Scope: Name an ARM instruction
id: arm-instruction · by: claude (draft: the owner may veto any line)

An assembly mnemonic of the Arm architecture: an instruction in the A64 (AArch64) instruction set or the A32/T32 (Arm and Thumb, AArch32) instruction sets, as listed in the Arm Architecture Reference Manual and the A64 and A32/T32 instruction set references. The answer is the mnemonic as written in assembly (MOV, LDR, BL, ADRP, CSEL, WFI). Mnemonics from either state count equally, with one answer per base mnemonic. Condition-code and S-suffix variants are not separate answers.

## Sub-kinds
- data processing: arithmetic, logical and shift/move instructions (ADD, SUB, AND, ORR, EOR, BIC, LSL, MOV, MVN, CMP)
- load and store: single and paired memory access, including exclusives and atomics (LDR, STR, LDP, STP, LDREX, LDXR, LDADD)
- branch and control flow: branches, calls, returns and compare-and-branch (B, BL, BX, BLR, RET, CBZ, TBZ)
- multiply and divide: multiply, multiply-accumulate and divide (MUL, MLA, UMULL, SDIV)
- conditional select and compare: A64 conditional operations (CSEL, CSINC, CCMP)
- address generation and bitfield: PC-relative addresses and bitfield moves (ADR, ADRP, UBFX, BFI, SBFM)
- system, barrier and hint: exceptions, barriers, hints and system-register access (SVC, WFI, DMB, ISB, NOP, MRS, MSR)
- SIMD and floating point: Advanced SIMD (NEON) and scalar floating-point instructions (FADD, FMUL, LD1, FCVT)
- stack and architectural aliases: aliases with their own reference page (PUSH, POP, NOP, CMP, MOV, RET)

## In
- Every base mnemonic in the Arm A64 and A32/T32 references, whether from AArch32 or AArch64 (SUB, AND, ORR, EOR, LSL, CBZ, BIC).
- Condition-code branch forms (BEQ, BNE, BGT), accepted as the base mnemonic B: one answer per base mnemonic, and condition suffixes and the S flag-setting suffix are ignored.
- Architectural aliases that have their own reference page (PUSH, POP, NOP, CMP, MOV, RET), each accepted as typed.
- Instructions of the SIMD, floating-point and system groups when they have a mnemonic in the references (FADD, LD1, MRS, DMB).
- Case does not matter (ldr, LDR).

## Out
- Assembler directives (.word, .global, .align).
- x86-only mnemonics (JMP, CALL, LEA) and instructions of other ISAs such as RISC-V or MIPS.
- Extension or feature names (NEON, Thumb, SVE), which name a set of instructions and not one instruction.
- Register names (R0, X0, SP, LR, PC).
- Raw opcodes and hex encodings; the answer is the assembly mnemonic only.
- Compilers, assemblers, disassemblers and other tools that handle Arm code.

## Examples
- off-by-one: MOV, ADD, LDR, B, CMP
- npe: SUB, STR, BL, PUSH, NOP, RET
- leak: ORR, CBZ, BIC, LSL, ADRP, CSEL
- race: LDP, UMULL, LDXR, DMB, WFI, MRS
- heisenbug: SBFM, CCMP, LDADD, UBFX, TBZ
