# Scope: Name a bootloader
id: bootloader · by: claude (draft: the owner may veto any line)

A program that runs after firmware and loads and starts an operating system, a kernel, or the next boot stage, on any platform, current or historical: PC BIOS and UEFI machines, embedded boards, PowerPC and Alpha workstations, and network boot. The firmware itself, the kernel the loader starts, and the commands and config files that drive it are not bootloaders.

## Sub-kinds
- Multi-boot PC loaders: GRUB (GRUB 2 and GRUB Legacy), LILO, Limine, NTLDR (Windows NT through XP)
- Lightweight PC boot managers: the SYSLINUX family (isolinux, extlinux), systemd-boot (formerly gummiboot), rEFInd, Clover, OpenCore
- Windows and Apple loaders: Windows Boot Manager (bootmgr), Apple's boot.efi, BOOTX (classic Mac OS)
- Embedded and board loaders: U-Boot (Das U-Boot), barebox, RedBoot
- Network loaders: PXELINUX, iPXE (gPXE), Etherboot
- Vendor and historical loaders: Petitboot (OpenPOWER), Quik and Yaboot (PowerPC), aboot and MILO (Alpha), SILO (SPARC Linux)
- Named boot stages a project calls its loader: FreeBSD's boot0 and boot2

## In
- Any program whose job is to load and start an OS or kernel, on any platform, current or historical, Windows and Apple included.
- A loader by its project or product name when that is how people say it (GRUB, rEFInd, Windows Boot Manager).
- A named stage of a boot chain that its project calls a loader (boot2, GRUB's stage 2).

## Out
- Firmware: BIOS, UEFI firmware, coreboot, OpenBoot (Open Firmware), the Raspberry Pi's bootcode.bin and start.elf. These run before any loader.
- Kernels and init: Linux, the FreeBSD kernel, init, systemd. systemd is the init system, while systemd-boot is a loader.
- Config files, menu files and paths: grub.cfg, menu.lst, syslinux.cfg, loader.conf, /boot/grub, EFI/BOOT/BOOTX64.EFI.
- Tools and commands that install, edit or chain to a loader: grub-install, efibootmgr, bcdedit, kexec.
- Installers, live images and rescue discs: Ubuntu's installer, Knoppix, Hiren's BootCD.
- Individual boot entries: "Ubuntu" or "Arch Linux" menu lines, and a machine's particular boot order.

## Examples
- off-by-one: GRUB, LILO, U-Boot, syslinux, Windows Boot Manager
- npe: systemd-boot, Limine, iPXE, Petitboot, NTLDR
- leak: barebox, ELILO, Clover, OpenCore, BOOTX
- race: SILO, aboot, MILO, RedBoot, boot2
- heisenbug: Etherboot, Quik, Yaboot, rEFInd, boot0
