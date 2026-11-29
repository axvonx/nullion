# Source audit: bus-standard (Name a computer bus or peripheral interface standard)

Status draft, 83 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## PCI-family expansion buses · ~6 in bank · 5 verified missing

Missing: PCI-X, PXI, Mini PCI, ExpressCard, Mini PCI Express

- ✓ github `torvalds/linux drivers/pci`: 54 entries, 4 already in the bank, 50 new. New: Kconfig, access, ats, bus, controller, devres, doe, ecam, endpoint, host bridge
- ~ local `kernel/linux-src/drivers/pci`: 7 entries, 1 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, hotplug, controller, pwrctrl, endpoint, switch

## Storage controller and drive interfaces · ~10 in bank · 5 verified missing

Missing: ESDI, SSA, Fibre Channel, CFast, CompactFlash

- ~ github `torvalds/linux drivers/scsi`: 212 entries, 2 already in the bank, 210 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, 3w 9xxx, 3w 9xxx, 3w sas, 3w sas, 3w xxxx, 3w xxxx, 53c700, 53c700, 53c700
- ✓ github `torvalds/linux drivers/ata`: 123 entries, 3 already in the bank, 120 new. New: Kconfig, acard ahci, ahci brcm, ahci ceva, ahci da850, ahci dm816, ahci dwc, ahci imx, ahci mtk, ahci mvebu
- ~ github `torvalds/linux drivers/nvme/host`: 24 entries, 2 already in the bank, 22 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, apple, auth, constants, core, fabrics, fabrics, fault inject, fc, fc

## On-chip SoC bus fabrics · ~8 in bank · 5 verified missing

Missing: Wishbone, CoreConnect, OCP, Avalon, TileLink

- ~ github `torvalds/linux drivers/bus`: 35 entries, 0 already in the bank, 35 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, arm cci, arm integrator lm, brcmstb gisb, da8xx mstpri, fsl mc, hisi lpc, imx aipstz, imx weim, intel ixp4xx eb
- ✓ wiki `Category:Computer buses`: 409 entries, 49 already in the bank, 360 new; lists 2 of the missing (Wishbone, CoreConnect). New: 12VHPWR, 8b/10b encoding, 9 Pin Protocol, ACCESS, AMD Horus, ARINC 429, ARINC 573, ARINC 629, ARINC 818, AS Interface

## Audio, video and display links · ~10 in bank · 5 verified missing

Missing: DVI, LVDS, eDP, S-Video, Component video

- ~ github `torvalds/linux sound/hda`: 5 entries, 0 already in the bank, 5 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, codecs, common, controllers, core
- ✓ wiki `Category:Computer buses`: 409 entries, 49 already in the bank, 360 new. New: 12VHPWR, 8b/10b encoding, 9 Pin Protocol, ACCESS, AMD Horus, ARINC 429, ARINC 573, ARINC 629, ARINC 818, AS Interface

## Parallel system and expansion buses · ~9 in bank · 4 verified missing

Missing: S-100 bus, STD bus, Futurebus+, Multibus II

- ✓ wiki `Category:Computer buses`: 409 entries, 49 already in the bank, 360 new; lists 2 of the missing (S-100 bus, STD bus). New: 12VHPWR, 8b/10b encoding, 9 Pin Protocol, ACCESS, AMD Horus, ARINC 429, ARINC 573, ARINC 629, ARINC 818, AS Interface
- ~ github `torvalds/linux drivers/bus`: 35 entries, 0 already in the bank, 35 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, arm cci, arm integrator lm, brcmstb gisb, da8xx mstpri, fsl mc, hisi lpc, imx aipstz, imx weim, intel ixp4xx eb

## Serial point-to-point links and chip-to-chip interconnects · ~5 in bank · 4 verified missing

Missing: Ultra Path Interconnect, Infinity Fabric, NVLink, Scalable Coherent Interface

- ✓ wiki `Category:Computer buses`: 409 entries, 49 already in the bank, 360 new; lists 1 of the missing (NVLink). New: 12VHPWR, 8b/10b encoding, 9 Pin Protocol, ACCESS, AMD Horus, ARINC 429, ARINC 573, ARINC 629, ARINC 818, AS Interface
- ~ github `torvalds/linux drivers/infiniband`: 5 entries, 0 already in the bank, 5 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, core, hw, sw, ulp

## Consumer hot-plug peripheral buses · ~4 in bank · 3 verified missing

Missing: USB4, Wireless USB, 30-pin Dock Connector

- ~ github `torvalds/linux drivers/usb`: 28 entries, 0 already in the bank, 28 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, atm, c67x00, cdns3, chipidea, class, common, core, dwc2, dwc3
- ~ github `torvalds/linux drivers/firewire`: 28 entries, 0 already in the bank, 28 new (shares almost nothing with the bank: probably not a list of this category). New: .kunitconfig, Kconfig, config rom generator test, config rom parser test, core card, core cdev, core device, core iso, core topology, core trace
- ~ github `torvalds/linux drivers/thunderbolt`: 39 entries, 1 already in the bank, 38 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (USB4). New: Kconfig, acpi, cap, clx, configfs, ctl, ctl, debugfs, dma port, dma port

## Low-speed system management and sensor buses · ~9 in bank · 3 verified missing

Missing: LIN, SGPIO, SAE J1850

- ~ github `torvalds/linux drivers/i2c`: 19 entries, 1 already in the bank, 18 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, algos, busses, atr, boardinfo, core acpi, core base, core of prober, core of, core slave
- ~ github `torvalds/linux drivers/spi`: 187 entries, 2 already in the bank, 185 new (shares almost nothing with the bank: probably not a list of this category). New: .kunitconfig, Kconfig, atmel quadspi, internals, airoha snfi, altera core, altera dfl, altera platform, amd pci, amd
- ~ github `torvalds/linux drivers/w1`: 10 entries, 0 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, masters, slaves, w1, family, int, internal, io, netlink, netlink

## Legacy serial and parallel ports · ~8 in bank · 3 verified missing

Missing: RS-422, Game port, Commodore IEC bus

- ~ github `torvalds/linux drivers/tty/serial`: 103 entries, 0 already in the bank, 103 new (shares almost nothing with the bank: probably not a list of this category). New: 21285, 8250, Kconfig, altera jtaguart, altera uart, amba pl010, amba pl011, apbuart, apbuart, ar933x uart
- ~ github `torvalds/linux drivers/parport`: 20 entries, 1 already in the bank, 19 new (shares almost nothing with the bank: probably not a list of this category). New: BUGS parport, Kconfig, TODO parport, daisy, ieee1284 ops, multiface, amiga, atari, cs, gsc
- ~ github `torvalds/linux drivers/input/serio`: 35 entries, 0 already in the bank, 35 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, altera ps2, ambakmi, ams delta serio, apbps2, arc ps2, gscps2, hil mlc, hp sdc, hp sdc mlc

## Virtual and paravirtual device buses · ~3 in bank · 2 verified missing

Missing: Xenbus, vhost

- ~ github `torvalds/linux drivers/virtio`: 23 entries, 1 already in the bank, 22 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, anchor, balloon, debug, dma buf, input, mem, mmio, pci admin legacy io, pci common
- ~ github `torvalds/linux drivers/xen`: 44 entries, 1 already in the bank, 43 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Xenbus). New: Kconfig, acpi, arm device, balloon, biomerge, cpu hotplug, dbgp, efi, events, evtchn
