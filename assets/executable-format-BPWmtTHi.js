var e=`# Name an executable file format
id: executable-format · domain: os-systems · status: draft
> A file format for executable programs, object code or binaries (ELF, PE, Mach-O, a.out, COM, NE, Hunk), fat and universal binaries included, but not script files or installer packages like .msi.

## Off-by-one
- PE | Portable Executable | PE32 | PE32+ | .exe | .dll | exe file | executable file | dynamic link library | .sys | EFI application (auto)
- ELF | Executable and Linkable Format | elf binary | .so | shared object | shared library | so file (auto)

## Null pointer exception
- a.out | assembler output | .out (auto)
- WebAssembly | .wasm | wasm | WebAssembly binary (auto)
- Mach-O | .dylib | Mach object | Mach-O binary (auto)
- .class | Java class file | class file | Java class (auto)
- APK | Android Package | Android application (auto)

## Memory leak
- Universal binary | universal binaries | Universal Mach-O | universal executable | Apple universal binary (auto)
- CIL assembly | CIL | Common Intermediate Language | MSIL | Microsoft Intermediate Language (auto)

## Race condition
- Fat binary | fat binaries (auto)
- CFM (auto)
- Fat ELF (auto)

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
- COM | COM file | COM (DOS) | COM (CP/M) | .com | DOS COM | CP/M COM (auto)
- NE | New Executable (auto)
- COFF | Common Object File Format (auto)
- .dex | Dalvik Executable | dex (auto)
- Hunk | Amiga Hunk (auto)
- MZ | DOS MZ executable | MZ (DOS) | DOS EXE (auto)
- PEF | Preferred Executable Format | Preferred Executable (auto)
- bFLT | FLAT | flat binary | binary flat format (auto)
- NetWare Loadable Module | NLM (auto)
- Arm Image Format | AIF (auto)
- LE | Linear Executable (auto)
- PIF | Program information file (auto)
- VMS image | OpenVMS image (auto)
- Architecture Neutral Distribution Format | ANDF | TenDRA Distribution Format (auto)
- VxD | Virtual Device Driver (auto)
- DOL (auto)
- XBE | Xbox Executable (auto)
- XEX | Xenon Executable (auto)
- SELF (auto)
- NSO (auto)
- NRO | Nintendo Relocatable Object (auto)
- PS-X EXE (auto)
- E32Image | Symbian E32 (auto)
- OS-9 module (auto)
- RT-11 SAV (auto)
- .vdex (auto)

## Bit Flip
- Actually Portable Executable | APE

## Inbox
- PRC (suggested: heisenbug)
- Commodore PRG (suggested: heisenbug)
- Atari binary load file (suggested: heisenbug)
- CAP file (suggested: heisenbug)
`;export{e as default};