# Scope: Name a 6502 instruction
id: 6502-instruction · by: claude (draft: the owner may veto any line)

A mnemonic of the MOS 6502 instruction set, as written in assembly source, datasheets and programming manuals: the 56 documented NMOS mnemonics, the undocumented NMOS mnemonics that emulators and demoscene documentation name, and the 65C02 additions. The 6510 (C64) and 2A03 (NES) share the 6502 instruction set, so they add no mnemonics and guesses from them count as 6502 guesses. A mnemonic typed with an operand is matched by its mnemonic alone, case-insensitively.

## Sub-kinds
- load and store: LDA, LDX, LDY, STA, STX, STY
- register transfers and stack: TAX, TAY, TXA, TYA, TSX, TXS, PHA, PHP, PLA, PLP
- arithmetic and logic: ADC, SBC, AND, ORA, EOR, BIT, INC, DEC, INX, INY, DEX, DEY, CMP, CPX, CPY
- shifts and rotates: ASL, LSR, ROL, ROR
- jumps, calls and returns: JMP, JSR, RTS, RTI, BRK
- branches: BCC, BCS, BEQ, BMI, BNE, BPL, BVC, BVS
- flag and misc: CLC, SEC, CLD, SED, CLI, SEI, CLV, NOP
- undocumented NMOS: LAX, SAX, DCP, ISC (alias ISB), SLO, RLA, SRE, RRA, XAA, ANC, ALR, ARR, SBX, AHX, SHX, SHY, TAS, LAS, and the KIL/JAM halts, with alternate names merged as aliases
- 65C02 additions: BRA, STZ, PHX, PHY, PLX, PLY, TRB, TSB

## In
- All 56 documented NMOS 6502 mnemonics, including those not listed above in full (e.g. INX, RTS, BNE).
- Undocumented NMOS mnemonics, each counted once with its alternate names as aliases (ISC=ISB, SAX=AXS, ALR=ASR, and so on).
- 65C02 additions, including the Rockwell/WDC bit instructions (BBR, BBS, RMB, SMB) where documented for the 65C02 parts.
- A mnemonic typed with an operand (e.g. "LDA #$00"), matched on the mnemonic alone, case-insensitively.

## Out
- 65816-only mnemonics (REP, SEP, XBA, COP, MVN, MVP, and the like): a different CPU.
- Other CPUs' instructions (Z80 LD, 6800 LDAA, 8080), even where they resemble 6502 ones.
- Numeric opcode bytes (A9, 4C) and hex values.
- Addressing modes (immediate, zero page, indirect indexed) and operands on their own.
- Assembler directives and pseudo-ops (.byte, ORG, .word, EQU).
- Assembler macros and pseudo-instructions that a particular assembler adds (e.g. a macro named for a 16-bit operation).
- Flags and registers (carry, accumulator, X), which are not instructions.

## Examples
- off-by-one: LDA, STA, JMP, NOP, INX
- npe: JSR, RTS, BNE, ADC, CMP
- leak: BRK, PHA, TXS, ROL, EOR
- race: RTI, SEI, BIT, CLD, BRA
- heisenbug: LAX, SAX, DCP, ISC, STZ
