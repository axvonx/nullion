# Source audit: bootloader (Name a bootloader)

Status draft, 62 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Named boot stages a project calls its loader · ~8 in bank · 6 verified missing

Missing: bl1, bl2, bl31, IPL, loader.efi, pbl

- ~ github `ARM-software/arm-trusted-firmware bl1`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (bl1). New: aarch32, aarch64, bl1.ld, bl1, bl1 fwu, bl1 main, bl1 private, tbbr
- ✗ local `src/freebsd/stand`: no such path under ~/nullion-corpora

## Embedded and board loaders · ~14 in bank · 5 verified missing

Missing: Optiboot, Trusted Firmware-A, Little Kernel (LK), ESP-IDF bootloader, FSBL

- ~ github `u-boot/u-boot board`: 213 entries, 0 already in the bank, 213 new (shares almost nothing with the bank: probably not a list of this category). New: BuR, BuS, CZ, LaCie, Marvell, Seagate, Synology, abilis, acer, adi
- ~ github `ARM-software/arm-trusted-firmware bl2`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: aarch32, aarch64, bl2.ld, bl2, el3.ld, image load v2, main, private

## Multi-boot PC loaders · ~7 in bank · 4 verified missing

Missing: Acronis OS Selector, Ranish Partition Manager, BootIt NG, Boot Commander

- ✓ wiki `Category:Boot loaders`: 49 entries, 25 already in the bank, 24 new. New: ACPI, AMD Platform Security Processor, Active State Power Management, Boot Camp, Booting process of Android devices, Bootloader, Bootloader unlocking, Common Firmware Environment, EFI system partition, Fwupd
- ~ github `rhboot/grub2 grub-core`: 40 entries, 0 already in the bank, 40 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, Makefile, Makefile.core, boot, bus, commands, disk, efiemu, extra deps, font

## Vendor and historical loaders · ~12 in bank · 4 verified missing

Missing: System Commander, Bootmaster, OpenBoot, Solaris boot

- ~ github `reactos/reactos boot/freeldr`: 8 entries, 2 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, bootsect, fdebug, install, notes, tools
- ✓ wiki `Category:Boot loaders`: 49 entries, 25 already in the bank, 24 new; lists 1 of the missing (System Commander). New: ACPI, AMD Platform Security Processor, Active State Power Management, Boot Camp, Booting process of Android devices, Bootloader, Bootloader unlocking, Common Firmware Environment, EFI system partition, Fwupd

## Windows and Apple loaders · ~12 in bank · 3 verified missing

Missing: bootmgfw.efi, Apple Boot Manager, System Commander

- ✗ local `src/xnu/libsa`: no such path under ~/nullion-corpora
- ~ local `src/win32`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: ThirdPartyNotices, LICENSE, desktop src, LICENSE CODE, README, CONTRIBUTING, SECURITY

## Network loaders · ~5 in bank · 3 verified missing

Missing: netboot.xyz, lpxelinux.0, Network Bootstrap Program

- ~ github `ipxe/ipxe src/net`: 54 entries, 0 already in the bank, 54 new (shares almost nothing with the bank: probably not a list of this category). New: 80211, aoe, arp, dhcpopts, dhcppkt, eap, eap md5, eap mschapv2, eapol, eth slow
- ✓ wiki `Category:Boot loaders`: 49 entries, 25 already in the bank, 24 new. New: ACPI, AMD Platform Security Processor, Active State Power Management, Boot Camp, Booting process of Android devices, Bootloader, Bootloader unlocking, Common Firmware Environment, EFI system partition, Fwupd

## Lightweight PC boot managers · ~11 in bank · 2 verified missing

Missing: BootIt NG, Boot Commander

- ✗ local `src/systemd/src/boot`: no such path under ~/nullion-corpora
- ✓ wiki `Category:Boot loaders`: 49 entries, 25 already in the bank, 24 new. New: ACPI, AMD Platform Security Processor, Active State Power Management, Boot Camp, Booting process of Android devices, Bootloader, Bootloader unlocking, Common Firmware Environment, EFI system partition, Fwupd
