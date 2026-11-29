# Source audit: disassembler (Name a disassembler or decompiler)

Status draft, 61 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## JVM bytecode · ~13 in bank · 5 verified missing

Missing: jclasslib, Mocha, Cavaj, Dava, JD-Eclipse

- ✗ url `https://en.wikipedia.org/wiki/Java_decompiler`: HTTPError: HTTP Error 404: Not Found
- ✗ local `src/openjdk/src/jdk.jdeps/share/classes/com/sun/tools/javap`: no such path under ~/nullion-corpora

## Python bytecode · ~7 in bank · 5 verified missing

Missing: uncompyle, decompyle2, unpyc3, pydumck, decompyle++

- ~ github `rocky/python-uncompyle6 uncompyle6`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: init, bin, code fns, linenumbers, main, parser, parsers, scanner, scanners, semantics
- ✓ url `https://en.wikipedia.org/wiki/Decompiler`: HTTP 200, 170738 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Android Dalvik · ~4 in bank · 4 verified missing

Missing: dex2jar, Enjarify, smali, Apktool

- ~ github `skylot/jadx jadx-core/src/main/java/jadx/core/dex`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: attributes, info, instructions, nodes, regions, trycatch, visitors
- ~ github `rocky/python-uncompyle6 uncompyle6`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: init, bin, code fns, linenumbers, main, parser, parsers, scanner, scanners, semantics

## .NET CIL · ~6 in bank · 4 verified missing

Missing: JustDecompile, AvaloniaILSpy, ikdasm, Reflexil

- ~ github `icsharpcode/ILSpy ICSharpCode.Decompiler`: 31 entries, 0 already in the bank, 31 new (shares almost nothing with the bank: probably not a list of this category). New: CSharp, DebugInfo, DebugSteps, DecompilationProgress, DecompileRun, DecompilerException, DecompilerNuGetPackageIcon, DecompilerSettings, Disassembler, Documentation
- ~ wiki `Category:.NET programming tools`: 23 entries, 1 already in the bank, 22 new (shares almost nothing with the bank: probably not a list of this category). New: Base One Foundation Component Library, CLR Profiler, Castle Project, Dapper ORM, Dotfuscator, Entity Framework, FxCop, ILAsm, LINQPad, MonoDevelop

## native disassemblers · ~7 in bank · 3 verified missing

Missing: otool, dumpbin, z80dasm

- ✗ local `src/llvm/tools/llvm-objdump`: no such path under ~/nullion-corpora
- ✓ wiki `Category:Disassemblers`: 11 entries, 7 already in the bank, 4 new. New: Debug, Disassembler, Netwide Assembler, OllyDbg

## full reverse-engineering suites with decompilers · ~9 in bank · 3 verified missing

Missing: Vivisect, Relyze, Hiew

- ✗ url `https://en.wikipedia.org/wiki/Comparison_of_disassemblers`: HTTPError: HTTP Error 404: Not Found

## disassembly engines · ~8 in bank · 2 verified missing

Missing: libopcodes, libdisasm

- ✗ github `bminor/binutils-gdb opcodes`: gh api: gh: Not Found (HTTP 404)
- ✗ local `src/llvm/lib/MC/MCDisassembler`: no such path under ~/nullion-corpora

## native decompilers · ~7 in bank · 2 verified missing

Missing: dewolf, angr

- ✓ wiki `Category:Decompilers`: 6 entries, 3 already in the bank, 3 new. New: Decompiler, JD Decompiler, Mocha
- ~ github `NationalSecurityAgency/ghidra Ghidra/Features/Decompiler`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: Module.manifest, build.gradle, buildNatives.gradle, certification.manifest, data, ghidra scripts, src
