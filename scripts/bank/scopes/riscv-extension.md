# Scope: Name a RISC-V extension
id: riscv-extension · by: claude (draft: the owner may veto any line)

A named extension of the RISC-V instruction set architecture, as defined in the RISC-V specifications. These are the single-letter standard extensions, plus the Z-prefixed (unprivileged) and S-prefixed (privileged) extensions that add a feature to a base ISA. Only the extension's own name counts: not the instructions it adds, the profiles that bundle extensions, or vendor extensions outside the RISC-V specifications.

## Sub-kinds
- single-letter: the lettered standard extensions of the unprivileged ISA, e.g. I, M, A, F, D, C, V
- Z-prefixed: unprivileged extensions for individual features, e.g. Zicsr, Zifencei, Zba, Zbb, Zmmul, Zfh, Zacas, Zawrs, Zimop, Zcb
- S-prefixed: privileged extensions for supervisor and machine level (Sm, Ss, Sv, Sh and Su families), e.g. Sstc, Svpbmt, Svinval, Svnapot, Smepmp, Smstateen, Ssaia, Sscofpmf

## In
- Any extension named in the RISC-V ISA manual or a ratified RISC-V specification, by its own name.
- Both the letter form (M) and the Z/S form (Zba), as the specifications write them.
- Embedded Base Integer (RV32E) (align 2026-12-09: I is already accepted, so excluding its reduced sibling E is unprincipled.)

## Out
- Base ISAs and combined names: RV32I, RV64GC, RV64IMAFDC.
- G, which is shorthand for IMAFD and not an extension of its own.
- Instructions, CSRs and encodings an extension adds: fence.i, mstatus, c.addi, vsetvli.
- Profiles that bundle extensions: RVA20, RVA23U64, RVB23.
- Vendor extensions outside the RISC-V specifications: Xthead*, Xventana*.
- Compiler, assembler and simulator flags or tools: -march=rv64gcv, QEMU, Spike.

## Examples
- off-by-one: M, A, F, D, C
- npe: Zicsr, Zifencei, Zba, Zbb, Zmmul
- leak: Zbs, Zawrs, Zcb, Svnapot, Sstc
- race: Zacas, Zabha, Svinval, Smepmp, Ssaia
- heisenbug: Zimop, Zcmop, Sscofpmf, Svpbmt, Smstateen

## Rulings
- 2026-12-09 · Embedded Base Integer (RV32E) is in · by: align (two Sonnet calls agreed) · owner may veto
