# Name an executable file format
id: executable-format · domain: os-systems · status: draft
> A file format for executable programs, object code or binaries (ELF, PE, Mach-O, a.out, COM, NE, Hunk), fat and universal binaries included, but not script files or installer packages like .msi.

## Off-by-one
- PE | Portable Executable | PE32 | PE32+ | .exe | .dll | exe file | executable file | dynamic link library (auto)
- Mach-O | .dylib | Mach object | Mach-O binary (auto)
- .class | Java class file | class file | Java class (auto)

## Null pointer exception
- ELF | Executable and Linkable Format | elf binary | .so | shared object | shared library | so file (auto)
- a.out | assembler output | .out (auto)
- COM | COM file | COM (DOS) | COM (CP/M) | .com | DOS COM (auto)
- WebAssembly | .wasm | wasm | WebAssembly binary (auto)
- NE | New Executable (auto)

## Memory leak
- Universal binary | universal binaries | Universal Mach-O | universal executable | Apple universal binary (auto)
- COFF | Common Object File Format (auto)
- .dex | Dalvik Executable | dex (auto)
- Fat binary | fat binaries (auto)

## Race condition
- APK | Android Package | Android application (auto)
- Hunk | Amiga Hunk (auto)
- MZ | DOS MZ executable | MZ (DOS) | DOS EXE (auto)
- PEF | Preferred Executable Format | Preferred Executable (auto)
- bFLT | FLAT | flat binary | binary flat format (auto)
- NetWare Loadable Module | NLM (auto)
- Arm Image Format | AIF (auto)
- LE | Linear Executable (auto)
- PIF | Program information file (auto)
- VMS image | OpenVMS image (auto)

## Heisenbug
- XCOFF (auto)
- ECOFF (auto)
- LX (auto)
- FDPIC | FDPIC ELF (auto)
- GEMDOS PRG | Atari TOS PRG | TOS PRG (auto)
- GOFF | Generalized Object File Format (auto)
- OS/360 Object File Format | OS/360 | OS/360 load module (auto)
- SOM | HP SOM (auto)
- CP/M-86 CMD | CMD file (CP/M) | CMD (CP/M) | CMD (auto)
- CP/M-68K | CP/M-68K executable (auto)
- FlexOS 186 (auto)
- FlexOS 286 (auto)
- .oat | OAT (auto)

## Bit Flip
- Actually Portable Executable | APE

## Inbox
- Architecture Neutral Distribution Format | ANDF | TenDRA Distribution Format (suggested: heisenbug)
- .sys (suggested: race)
- VxD (suggested: heisenbug)
- EFI application (suggested: race)
- CFM (suggested: race)
- CP/M COM (suggested: race)
- DOL (suggested: heisenbug)
- XBE (suggested: heisenbug)
- XEX (suggested: heisenbug)
- SELF (suggested: heisenbug)
- NSO (suggested: heisenbug)
- NRO (suggested: heisenbug)
- PS-X EXE (suggested: heisenbug)
- PRC (suggested: heisenbug)
- E32Image (suggested: heisenbug)
- OS-9 module (suggested: heisenbug)
- Commodore PRG (suggested: heisenbug)
- Atari binary load file (suggested: heisenbug)
- RT-11 SAV (suggested: heisenbug)
- CIL assembly (suggested: leak)
- .vdex (suggested: heisenbug)
- CAP file (suggested: heisenbug)
- Fat ELF (suggested: race)
