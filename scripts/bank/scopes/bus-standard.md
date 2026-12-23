# Scope: Name a computer bus or peripheral interface standard
id: bus-standard · by: claude (draft: the owner may veto any line)

A named standard for a computer system bus, expansion bus or peripheral interface: the electrical, logical and protocol specification that lets components or devices connect and exchange data inside a computer or to one. Answers name the standard itself by its designation or its common name, whether it is a system bus, an expansion bus, a storage or peripheral interface, or a serial link to external devices, current or historical.

## Sub-kinds
- system and memory buses: HyperTransport, Front-side bus (FSB), QuickPath Interconnect (QPI), UltraPath Interconnect (UPI), Infinity Fabric, NUMAlink
- expansion buses: ISA, EISA, VESA Local Bus (VLB), PCI, PCI-X, PCI Express (PCIe), AGP, MCA, NuBus, Zorro, Q-Bus, Unibus, VMEbus, CompactPCI
- storage and drive interfaces: SCSI, SAS, SATA, IDE/ATA, PATA, NVMe, Fibre Channel, ESDI, SMD
- peripheral and external serial buses: USB, FireWire (IEEE 1394), Thunderbolt, I²C, SPI, 1-Wire, RS-232, RS-485, Apple Desktop Bus (ADB), PS/2, Centronics, IEEE-488 (GPIB), Greybus
- embedded and component interconnects: AMBA AHB/APB/AXI, Wishbone, CAN, LIN, SMBus, MIPI CSI/DSI

## In
- Named standards for a bus or interface between computer components, expansion slots, storage or peripherals, including historical and vendor-specific ones.
- The standard by its designation (PCI, USB) or its common name (FireWire, Thunderbolt); a generation with its own name (USB4, Zorro III).
- Interconnects documented as buses or interfaces in a vendor spec, a standards body document or a textbook.

## Out
- Connectors with no interface of their own (DB-9, RJ-45). Ones people name as the interface are in (Lightning, M.2, U.2, TOSLINK).
- Networking protocols (TCP/IP, HTTP).
- Specific chips, controllers or bridges (Intel 8259, PLX PEX switch). A published host controller interface is in (AHCI, xHCI).
- Speed grades and numbered revisions (PCIe 4.0, USB 3.2 Gen 2, SATA III).
- Office and wireless networks (Ethernet, Wi-Fi). Interconnects between machines or cabinets are in (InfiniBand, Fibre Channel).
- Software APIs, driver models and device-tree or config symbols (libusb, WDM, sysfs paths).
- Per-instance device names (/dev/sda, eth0, a particular card model).

## Examples
- off-by-one: USB, PCI, SATA, FireWire, Thunderbolt
- npe: ISA, SCSI, I²C, NuBus, Wishbone
- leak: EISA, PS/2, Fibre Channel, VMEbus, AMBA AXI
- race: HyperTransport, Infinity Fabric, CAN, MIPI DSI, Zorro
- heisenbug: Q-Bus, Unibus, IEEE-488 (GPIB), ADB, 1-Wire
