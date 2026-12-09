# Scope: Name a disassembler or decompiler
id: disassembler · by: claude (draft: the owner may veto any line)

A program, engine or named framework that turns machine code or compiled bytecode back into a readable listing (disassembler) or into higher-level source-like code (decompiler), for any instruction set or bytecode format, current or historical. Tools are accepted by program or project name when that is how people say it, and a named engine or library counts when it is the thing people name (Capstone, Zydis). A kind counts only where a real codebase, its docs or a paper names it as a disassembler or decompiler.

## Sub-kinds
- native disassemblers: objdump, ndisasm (NASM), IDA Pro, Binary Ninja, Hopper, radare2, rizin
- disassembly engines: Capstone, Zydis, LLVM MC (disassembler layer)
- native decompilers: Hex-Rays, RetDec, Snowman, Boomerang, rellic, r2ghidra
- full reverse-engineering suites with decompilers: Ghidra, IDA Pro with Hex-Rays, Binary Ninja's HLIL
- JVM bytecode: javap, CFR, Procyon, Fernflower, Krakatau
- Android Dalvik: dexdump, baksmali, jadx
- .NET CIL: ildasm, ILSpy, dnSpy
- Python bytecode: pycdas, uncompyle6, decompyle3, pycdc

## In
- Named disassemblers and decompilers for any ISA: x86, ARM, MIPS, RISC-V, PowerPC, 6502, and historical machines.
- Named bytecode disassemblers and decompilers: JVM, Dalvik, CIL, Python, Lua (luadec), Erlang BEAM.
- Engines and libraries named as the disassembly component (Capstone, Zydis, LLVM MC).
- GUI front ends named as the tool: JD-GUI, dnSpy.
- otool (align 2026-12-09: Named unprompted; a fair player counts it as objdump's Mach-O counterpart, and -tv is its disassembly mode.)

## Out
- Assemblers, which do the reverse job: as, nasm, yasm, javac.
- Subcommands of debuggers or one-shot commands: gdb's disassemble and x/i, lldb's disassemble, otool -tv.
- Decompressors and unpackers: gzip -d, zlib, UPX, unpacking tools.
- Hex viewers and binary inspectors that do not disassemble: xxd, hexdump, readelf, strings, file.
- Output formats and project files: C pseudocode, .idb databases, Ghidra project files.
- API calls and symbols inside a tool: cs_disasm, Python's dis module functions, Hex-Rays SDK calls.
- Obfuscators and deobfuscators, emulators, and generic "reverse engineering" as a category.

## Examples
- off-by-one: objdump, javap, Ghidra, IDA Pro, jadx
- npe: radare2, baksmali, ILSpy, CFR, uncompyle6
- leak: Capstone, Boomerang, RetDec, Binary Ninja, Procyon
- race: rellic, Zydis, Fernflower, pycdc, dnSpy
- heisenbug: Snowman, Krakatau, Hopper, rizin, r2ghidra

## Rulings
- 2026-12-09 · otool is in · by: align (two Sonnet calls agreed) · owner may veto
