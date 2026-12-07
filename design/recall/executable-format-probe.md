# Head-recall probe: executable-format (Name an executable file format)

Head (13 probe answers with >= 1000 monthly Wikipedia views; probe written by claude-sonnet-5-5): 100% playable, bar 80%. All depths: 35 of 57 real probe answers are playable (61%); 0 only in the Inbox; 22 new ones added to the Inbox; 0 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- Apple formats: CFM
- Bytecode and VM executable formats: CIL assembly, .vdex, CAP file
- Multi-architecture containers: Fat ELF
- Other legacy and platform formats: CP/M COM, DOL, XBE, XEX, SELF, NSO, NRO, PS-X EXE, PRC, E32Image, OS-9 module, Commodore PRG, Atari binary load file, RT-11 SAV
- Windows and DOS formats: .sys, VxD, EFI application

## Inbox only (rejected in play until promoted)

## Judged
- .sys (×1): **to the Inbox** as .sys (race): Windows driver files are PE images, and the scope accepts .sys as PE.
- VxD (×1): **to the Inbox** as VxD (heisenbug): Windows 3.x/9x virtual device drivers use the LE executable format, which is a loader format in scope.
- EFI application (×1): **to the Inbox** as EFI application (race): UEFI applications are PE32+ executables run by the firmware's loader, so this counts as a PE variant.
- CFM (×1): **to the Inbox** as CFM (race): Code Fragment Manager is listed under the Apple formats.
- CP/M COM (×1): **to the Inbox** as CP/M COM (race): CP/M .COM is explicitly listed as a legacy executable format.
- DOL (×1): **to the Inbox** as DOL (heisenbug): The Nintendo GameCube and Wii executable format, documented in homebrew references.
- XBE (×1): **to the Inbox** as XBE (heisenbug): The original Xbox executable format.
- XEX (×1): **to the Inbox** as XEX (heisenbug): The Xbox 360 executable format.
- SELF (×1): **to the Inbox** as SELF (heisenbug): The PlayStation Signed ELF executable format.
- NSO (×1): **to the Inbox** as NSO (heisenbug): The Nintendo Switch executable object format.
- NRO (×1): **to the Inbox** as NRO (heisenbug): The Nintendo Switch homebrew executable format.
- PS-X EXE (×1): **to the Inbox** as PS-X EXE (heisenbug): The PlayStation 1 executable format, with a PS-X EXE header.
- PRC (×1): **to the Inbox** as PRC (heisenbug): Palm OS applications are PRC files whose code resources the OS loads and runs.
- E32Image (×1): **to the Inbox** as E32Image (heisenbug): The Symbian OS native executable format.
- OS-9 module (×1): **to the Inbox** as OS-9 module (heisenbug): The Microware OS-9 loadable executable module format.
- Commodore PRG (×1): **to the Inbox** as Commodore PRG (heisenbug): The Commodore 8-bit program file has a load-address header and is loaded and run by the OS.
- Atari binary load file (×1): **to the Inbox** as Atari binary load file (heisenbug): The Atari 8-bit DOS executable format, with segment headers (commonly .XEX).
- RT-11 SAV (×1): **to the Inbox** as RT-11 SAV (heisenbug): The RT-11 SAV file is a memory-image executable format for DEC's RT-11.
- CIL assembly (×1): **to the Inbox** as CIL assembly (leak): CIL assemblies are listed under bytecode and VM executable formats.
- .vdex (×1): **to the Inbox** as .vdex (heisenbug): An Android ART format listed in scope.
- CAP file (×1): **to the Inbox** as CAP file (heisenbug): The Java Card converted applet file is the executable format run by the Java Card VM.
- Fat ELF (×1): **to the Inbox** as Fat ELF (race): Fat ELF is listed under multi-architecture containers.

## Covered
- ELF
- a.out
- .so
- COFF
- XCOFF
- ECOFF
- bFLT
- FDPIC
- SOM
- PE
- .exe
- .dll
- COM
- MZ
- NE
- LX
- LE
- PIF
- Mach-O
- .dylib
- PEF
- Hunk
- VMS image
- Atari TOS PRG
- AIF
- OS/360 load module
- NLM
- .class
- .wasm
- .dex
- .oat
- Universal binary
- fat binary
- APE
- APK
