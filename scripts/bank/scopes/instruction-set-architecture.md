# Scope: Name an instruction set architecture
id: instruction-set-architecture · by: claude (draft: the owner may veto any line)
subtitle: The instruction set itself, not a chip brand, one CPU model, or an extension or mode

A named programmer-visible instruction set architecture (the instructions, registers, addressing and encoding a processor exposes to software) of a processor, past or present, from any vendor or era, or of a virtual machine with a published instruction set (owner, 2026-12-28). One ISA may be implemented by many chips, and a named ISA counts whether or not it is still in production.

## Sub-kinds
- general-purpose CPU ISAs: x86, x86-64 (AMD64), AArch64, MIPS, SPARC, Power ISA, RISC-V, Alpha, PA-RISC, 68000
- VLIW and EPIC: IA-64 (Itanium's architecture), TI C6000
- teaching and research ISAs: MMIX, DLX, LC-3
- 8-bit and 16-bit and microcontroller ISAs: 6502, Z80, 8051, AVR, PIC, MSP430
- mainframe and minicomputer ISAs: IBM System/360, z/Architecture, PDP-11, VAX
- DSP and embedded and soft-core ISAs: Blackfin, Nios II, Xtensa
- virtual ISAs: WebAssembly, JVM bytecode, eBPF, PTX

## Main sources
- Comparison of instruction set architectures: curated ISA comparison list (385 names new to the bank)
- Instruction set architectures: enumerates ISAs by name (201 names new to the bank)
- llvm/llvm-project/llvm/lib/Target: one directory per target ISA in LLVM (3 names new to the bank)

## In
- Any named processor ISA, current or historical, whatever its word size or market.
- An ISA known by its architecture name, family name or the name its vendor gave it (AMD64 and x86-64 both count).
- Virtual instruction sets that are published and run by software: WebAssembly, JVM bytecode, eBPF, PTX. (owner, 2026-12-28)
- Soft-core and FPGA processor ISAs when they are named as an instruction set (Nios II, Mico32).

## Out
- Chips, cores and microarchitectures named for one implementation: Zen, Skylake, Cortex-A72, Pentium 4, and Itanium as a product line.
- ISA extensions and modes: SSE, AVX, MMX, NEON, Thumb, VFP.
- Compiler intermediate representations: LLVM IR.
- Calling conventions and binary interfaces: System V ABI, Microsoft x64 convention.
- Assemblers, assembly syntax, emulators and simulators: NASM, GNU as, QEMU, SPIM.
- Individual instructions, opcodes, registers and encodings: CPUID, MOVS, ECALL.

## Examples
- off-by-one: x86, ARM, MIPS, SPARC, PowerPC
- npe: Alpha, PA-RISC, SuperH, VAX, Z80
- leak: 68000, AVR, Xtensa, Am29000, 6502
- race: Hexagon, TriCore, ETRAX CRIS, Clipper
- heisenbug: Signetics 2650, Nios II, Mico32, Blackfin

## Rulings
- 2026-12-28 · WebAssembly, JVM bytecode, eBPF and PTX stay in · by: owner (design/vet/prompts-recheck-2026-12-28.md)
