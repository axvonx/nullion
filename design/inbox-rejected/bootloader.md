# Rejected from the bootloader Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- MEMDISK (suggested: heisenbug) — MEMDISK is a SYSLINUX tool that emulates disks, not a bootloader itself.

## 2026-12-07

- Common Firmware Environment (suggested: heisenbug) — CFE is Broadcom firmware, which scope excludes as running before any loader.

## 2026-12-07

- Common Firmware Environment (CFE) | Common Firmware Environment (suggested: race) — CFE is firmware (Broadcom), which scope excludes as running before any loader.

## 2026-12-18

- Open Network Install Environment (ONIE) | Open Network Install Environment (suggested: race) — ONIE is an install environment for switch operating systems; scope excludes installers

## 2026-12-23

- CFE (suggested: leak) — Common Firmware Environment is firmware; scope excludes firmware
- HID Bootloader (suggested: leak) — Generic descriptive name for an MCU flash-update loader, not an OS loader
- IO.SYS (suggested: race) — IO.SYS is the DOS system file, not a bootloader
- Luma3DS (suggested: heisenbug) — 3DS custom firmware, not a bootloader

## 2026-12-24

- Free McBoot (suggested: race) — Homebrew launcher exploit for PS2, not a loader of an OS
- Ozmosis (suggested: heisenbug) — Ozmosis is modified UEFI firmware; firmware is out of scope
- PC EFI (suggested: race) — PC EFI is EFI firmware implementation, out of scope

## 2026-12-25

- LinuxBoot (suggested: heisenbug) — the precision check: LinuxBoot is a firmware runtime that uses a Linux kernel as the boot payload in place of UEFI DXE; it is firmware, not a loader. It is listed in the Wikipedia comparison, but the scope puts firmware out. Tier would be heisenbug-level if kept.
- Ventoy (suggested: leak) — the precision check: Ventoy is a tool that creates bootable USB drives and multiboots ISO images, though it is listed on Wikipedia's Comparison of bootloaders. Under the scope it falls under installers, live images and rescue tooling, so it is not a loader itself. Its tier of Memory leak is also too common for such an entry.
- NetBSD boot (suggested: leak) — the precision check: Generic description of NetBSD's boot stage, not a distinct named loader; its real names are bootxx/boot (bootxx_ffsv1), so this is a prose-like label and a variant of other names.
- SYSBOOT (suggested: heisenbug) — the precision check: Not a known bootloader by that name; the only evidence is a CONFIG.SYS namesake article. Unsure it exists as a loader, so reject.
- arm9loaderhax (suggested: heisenbug) — the precision check: arm9loaderhax is a 3DS custom firmware exploit that hijacks the ARM9 boot chain. It is a hack and not a loader that boots an operating system, so it is out of scope. I cannot confirm it exists as a named loader.
- boot9strap (suggested: heisenbug) — the precision check: boot9strap is a 3DS custom firmware installer/payload loaded by exploit, effectively custom firmware, not an OS bootloader; not clearly a loader by the scope.
