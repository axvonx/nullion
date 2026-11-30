# Scope: Name an emulator
id: emulator · by: claude (draft: the owner may veto any line)

A program that reproduces the hardware of a computer, console or arcade board so that software written for that hardware runs unchanged on another host. It covers the emulator project, named by its project or program name, on any host platform, current or historical. Only hardware and game-console emulators count: those a major distribution packages or that have a Wikipedia article. Not the software it runs, not the frontend that launches it, and not code that only translates instructions or virtualises the host.

## Sub-kinds
- arcade and multi-system emulators: MAME, FinalBurn Neo, Mednafen
- home-computer emulators: UAE, DOSBox, Basilisk II, Hatari, Fuse, PCem, 86Box, VICE
- console emulators: Dolphin, bsnes, ares, Snes9x, PCSX2, RPCS3, Mupen64Plus, Cemu, Ryujinx, Yuzu
- full-system and mainframe emulators: QEMU (in its emulation mode), Bochs, Hercules

## In
- Any hardware or game-console emulator a major distribution packages or that has a Wikipedia article.
- Historical and discontinued emulators, such as Yuzu and Basilisk II.
- Emulators named by project name as people say it (MAME, not mame.exe).

## Out
- Frontends and launchers: RetroArch, EmulationStation, Pegasus.
- ROM managers, scrapers and game libraries.
- One-off hobby repositories that no distribution packages and that have no Wikipedia article.
- Emulated software, ROMs and firmware images.
- Hypervisors and virtualisers that run guests natively: VirtualBox, VMware, Xen, Hyper-V, KVM.
- User-space translators and compatibility layers: Wine, Proton, Rosetta 2, Box64, FEX.
- Language and bytecode VMs: JVM, Dalvik/ART, CPython, the Lua VM.
- Architectural and ISA simulators for research: gem5, SimpleScalar.
- Engine reimplementations and source ports: ScummVM, OpenMW, the Doom ports.
- Individual libretro cores (name the standalone project instead).

## Examples
- off-by-one: MAME, DOSBox, QEMU, Dolphin, bsnes
- npe: UAE, PCSX2, Mupen64Plus, Hercules, Basilisk II
- leak: PCem, Cemu, RPCS3, FinalBurn Neo, Fuse
- race: Ryujinx, Snes9x, Mednafen, Hatari, ares
- heisenbug: Bochs, 86Box, VICE, Atari++, Yuzu
