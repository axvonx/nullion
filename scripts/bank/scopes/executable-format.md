# Scope: Name an executable file format
id: executable-format · by: claude (draft: the owner may veto any line)

A file format for executable programs, object code or binaries: the layout a loader or virtual machine reads to run a program. It covers native loader formats on any platform, current or historical (ELF, PE, Mach-O, a.out, COM, NE, Hunk), bytecode and VM executable formats already in scope (WebAssembly, Java .class, .dex), and fat or universal binaries. Script files, installer packages, disk images and firmware dumps are not executable formats. The answer is the format by its name or its common extension, never a tool or a single file.

## Sub-kinds
- Native Unix and Linux loader formats: ELF, a.out, COFF, XCOFF, ECOFF, FLAT (bFLT), FDPIC
- Windows and DOS formats: PE (PE32, PE32+, .exe, .dll as PE), MZ (DOS EXE), NE, LE/LX, COM, PIF
- Apple formats: Mach-O, PEF (Classic Mac OS Preferred Executable Format), CFM
- Other legacy and platform formats: Hunk (AmigaOS), OS/2 LX, VMS image (EXE), CP/M .COM, Atari TOS PRG, GEMDOS
- Bytecode and VM executable formats: WebAssembly (.wasm), Java .class, Android .dex, ART (.oat, .vdex), CIL assemblies
- Multi-architecture containers: fat binary, Universal binary (Mach-O), Fat ELF, Actually Portable Executable (APE)
- Android and mobile application binaries: APK (accepted as an in-scope format)

## In
- .exe as an alias of PE (also MZ for the DOS variant); .dll and .sys as PE; .so as ELF; .dylib as Mach-O.
- Mach-O, ELF, a.out, COM and other native loader formats by their format names or common extensions.
- Java .class, WebAssembly/.wasm and .dex as VM executable formats already in scope; APK stays in.
- APE as an abbreviation of Actually Portable Executable.
- "Universal binary" and "fat binary" accepted as separate entries or aliases.
- .app only as an alias of Mach-O, and only if the judge accepts the bundle as its wrapper; a bare ".app" with no such reading is not accepted by default.
- Historical and obscure formats count equally with common ones.

## Out
- exe, as a bare extension, is accepted only as the PE alias above; it is not a separate format.
- Interpreted scripts: .bat, .cmd, .sh, .py, .ps1, .js, .vbs. They have no binary format.
- .jar, which is an archive of classes rather than an executable format; .class itself is in.
- Installer and package formats: .msi, .dmg, .deb, .rpm, .pkg, .appx, unless explicitly listed.
- Firmware and memory images: .hex (Intel HEX), .bin, .uf2, .srec. These are data images, not loader formats.
- Debug and symbol formats (DWARF, PDB, STABS) and object-file-only intermediates unless the format is also loaded and run.
- Tools that make, run, analyse or edit executables: compilers, linkers, loaders, VMs, packers (UPX), disassemblers.
- Individual programs or files (notepad.exe, /bin/ls) and instruction set architectures (x86, ARM).

## Examples
- off-by-one: ELF, PE, .exe, Mach-O
- npe: a.out, COM, .class, .wasm, Universal binary
- leak: COFF, NE, .dex, APK, fat binary
- race: Hunk, MZ, PEF, bFLT, APE
- heisenbug: XCOFF, ECOFF, LX, FDPIC, GEMDOS PRG
