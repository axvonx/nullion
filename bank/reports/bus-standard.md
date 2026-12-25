# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: bus, interface.

## bus-standard

65 candidates; 15 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| USB | 673 | 39 | 45 | 0.98 | off-by-one | counts | off-by-one | — |
| AXI ⚠ counts said off-by-one | 32 | 41 | 164 | 0.91 | leak | judge (override) | leak | — |
| MOST ⚠ counts said off-by-one | 234 | 15 | 3101 | 0.88 | heisenbug | judge (override) | heisenbug | — |
| PCI | 701 | 37 | 15 | 0.88 | npe | counts | off-by-one | — |
| SPI | 162 | 25 | 31 | 0.87 | npe | counts | npe | — |
| PCIe | 131 | 15 | 53 | 0.86 | npe | counts | off-by-one | — |
| I2C | 450 | 24 | 18 | 0.85 | npe | counts | npe | — |
| ISA | 44 | 8 | 34 | 0.72 | npe | counts | npe | — |
| AMBA | 14 | 22 | 7 | 0.64 | npe | counts | leak | — |
| AHB ⚠ counts said npe | 8 | 17 | 6 | 0.58 | race | judge (override) | race | — |
| NVMe | 8 | 5 | 17 | 0.56 | leak | counts | npe | — |
| SCSI ⚠ counts said leak | 143 | 9 | 3 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| CXL | 128 | 0 | 35 | 0.52 | leak | counts | leak | — |
| InfiniBand | 10 | 2 | 17 | 0.49 | leak | counts | leak | — |
| HSI ⚠ counts said leak | 10 | 2 | 16 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| 1-Wire | 14 | 5 | 5 | 0.47 | leak | counts | leak | — |
| HDMI ⚠ counts said leak | 25 | 2 | 5 | 0.41 | off-by-one | judge (override) | off-by-one | — |
| ATA | 22 | 3 | 3 | 0.39 | leak | counts | npe | — |
| UART | 23 | 0 | 17 | 0.39 | leak | counts | npe | — |
| UFS | 151 | 1 | 3 | 0.38 | leak | counts | leak | — |
| FireWire | 25 | 3 | 1 | 0.33 | leak | counts | npe | — |
| Virtio | 28 | 1 | 2 | 0.30 | race | counts | race | — |
| RS-232 | 1 | 1 | 6 | 0.29 | off-by-one | judge | off-by-one | — |
| MMC ⚠ counts said race | 33 | 4 | 0 | 0.29 | npe | judge (override) | npe | — |
| MII | 39 | 0 | 4 | 0.28 | race | counts | race | — |
| PMBus | 57 | 1 | 1 | 0.28 | race | counts | race | — |
| SBus | 0 | 2 | 3 | 0.26 | race | judge | race | — |
| MCB | 12 | 0 | 4 | 0.25 | race | counts | heisenbug | — |
| GPIB | 1 | 3 | 1 | 0.24 | leak | judge | leak | — |
| RapidIO | 36 | 2 | 0 | 0.24 | race | counts | race | — |
| CEC | 25 | 0 | 2 | 0.22 | heisenbug | counts | race | — |
| LPC | 6 | 3 | 0 | 0.22 | race | judge | race | — |
| SMBus ⚠ counts said heisenbug | 56 | 0 | 1 | 0.20 | leak | judge (override) | leak | — |
| I3C | 41 | 1 | 0 | 0.20 | heisenbug | counts | race | — |
| SSB | 0 | 0 | 6 | 0.20 | heisenbug | judge | heisenbug | — |
| AGP | 7 | 0 | 2 | 0.18 | npe | judge | npe | — |
| SDIO ⚠ counts said heisenbug | 13 | 1 | 0 | 0.16 | leak | judge (override) | leak | — |
| SIOX | 11 | 1 | 0 | 0.16 | heisenbug | counts | heisenbug | — |
| ADB | 3 | 0 | 2 | 0.16 | race | judge | race | — |
| PCMCIA ⚠ counts said heisenbug | 10 | 1 | 0 | 0.15 | leak | judge (override) | leak | — |
| Multibus | 0 | 3 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| MDIO | 74 | 0 | 0 | 0.14 | heisenbug | counts | race | — |
| Thunderbolt ⚠ counts said heisenbug | 57 | 0 | 0 | 0.13 | off-by-one | judge (override) | off-by-one | — |
| VMBus | 43 | 0 | 0 | 0.12 | heisenbug | counts | race | — |
| VMEbus | 0 | 2 | 0 | 0.12 | womm | pin | race | — |
| SoundWire | 37 | 0 | 0 | 0.12 | heisenbug | counts | heisenbug | — |
| STBus | 2 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| MIPI CSI-2 | 23 | 0 | 0 | 0.10 | heisenbug | counts | race | — |
| EISA ⚠ counts said heisenbug | 21 | 0 | 0 | 0.10 | leak | judge (override) | leak | — |
| IPMB | 17 | 0 | 0 | 0.09 | bitflip | pin | heisenbug | — |
| CDX | 16 | 0 | 0 | 0.09 | heisenbug | counts | heisenbug | — |
| PECI | 13 | 0 | 0 | 0.09 | heisenbug | counts | heisenbug | — |
| SLIMbus | 10 | 0 | 0 | 0.08 | heisenbug | counts | heisenbug | — |
| Zorro | 9 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| BCMA | 6 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| AVSBus | 5 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| HD Audio | 5 | 0 | 0 | 0.06 | leak | judge | leak | — |
| CardBus | 3 | 0 | 0 | 0.05 | leak | judge | leak | — |
| AHCI | 2 | 0 | 0 | 0.04 | leak | judge | leak | — |
| SPMI | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| Greybus | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| IndustryPack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NuBus | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| DIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Memory Stick ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): EISA (counts said heisenbug, now leak), PCMCIA (counts said heisenbug, now leak), SCSI (counts said leak, now off-by-one), SDIO (counts said heisenbug, now leak), SMBus (counts said heisenbug, now leak), MMC (counts said race, now npe), MOST (counts said off-by-one, now heisenbug), Thunderbolt (counts said heisenbug, now off-by-one), HDMI (counts said leak, now off-by-one), AXI (counts said off-by-one, now leak), AHB (counts said npe, now race), HSI (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

18/20 sampled answers are members (90%); 17/20 also have an acceptable tier. Not members: InfiniBand (InfiniBand is a real standard but a switched network fabric for servers and HPC, not a system, expansion or peripheral bus. It is neighbouring-domain networking, so it does not meet the category.), AVSBus (I cannot confirm this is a real, named bus standard. It may be a voltage-scaling control interface, but the strict rule says to reject when unsure it exists.).

## Pipeline report

Generated 2026-11-27 22:55 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/bus-standard.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (IPMB; VMEbus, NuBus, Greybus): the owner vets them
- scripts/bank/obvious-draft/bus-standard.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| obvious coverage | PASS | 42/42 obvious answers accepted |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 67/83 answers have a verified link (81%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 17/20 with acceptable tier |
| answer count | PASS | 83 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 25 | 25 |
| Memory leak | 17 | 17 |
| Race condition | 10 | 10 |
| Heisenbug | 21 | 21 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## bus-standard
_Name a computer bus or peripheral interface standard_

Works on my machine:
- [ ] VMEbus
- [ ] NuBus
- [ ] AGP
- [ ] Zorro
- [ ] GPIB
- [ ] Greybus
- [ ] other: 

Bit Flip:
- [ ] Greybus
- [ ] IPMB
- [ ] DIO
- [ ] SIOX
- [ ] SLIMbus
- [ ] STBus
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 4 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 8 |
| obvious | done | 24 |
| dupes | done | 0 |
| links | done | 26 |
| precision | done | 29 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:15 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (122): ACCESS.bus, ADAT Lightpipe, APbus, ARINC 429, ARINC 629, Zorro II, Zorro III, Atari SIO, Bus and Tag, CAMAC, CEBus, Camera Link, CoaXPress, Coherent Accelerator Processor Interface, Commodore Serial Bus, CoreConnect, Cyphal, TURBOchannel, DSSI, Direct Media Interface, DockPort, D2B, ESCON, ESDI, ExpressCard, External PCI Express, FASTBUS, Fibre Channel, Fireplane, Front Panel Data Port, Front-side bus, Futurebus, GIO, GSC, Gunning Transceiver Logic, HP-HIL, HP-HIO bus, HIPPI, HP Precision Bus, HP-IL, HiSLIP, IEEE 1355, IPI, Infinity Fabric, Intel High Definition Audio, Intel Hub Architecture, Intel QuickPath Interconnect, Intel Ultra Path Interconnect, Inter-Chip USB, IrDA, JEIDA memory card, Local Bus 98, Low Pin Count (LPC), M.2, Micro Channel Architecture (MCA), MIDI, MIL-STD-1553, MOST Bus, MASSBUS, Modbus, MVIP, NUMAlink, NVLink, NVM Express, PC/104, PCI-X, Processor Direct Slot, PXI, Palm Multi-Connector, Palm Universal Connector, Parallel port, PROFIBUS, RDRAM, RMII, RS-422, RS-423, RXAUI, RGMII, Reflective Memory (RFM2), Runway bus, S-100 bus, SAE J1939, SATA Express, SCSI Parallel Interface, SMD, SS-50 Bus, SSA, ST-506, STANAG 3910, STD Bus, STD-32, STEbus, Scalable Coherent Interface (SCI), Serial FPDP, SpaceWire, JBus, Synchronous Backplane Interconnect, TOSLINK, U.2, U.3, UNI/O, UPA, USB Attached SCSI, USB4, UltraSPARC Port Architecture, Unified Media Interface, VAXBI, VXIbus, VPX, VXS, Wireless USB, Wishbone, XIO, Zoomed Video port, eSATA, AMD Horus, Analog Expansion Bus, AppleBus, Asus Media Bus, Europe Card Bus, NESA, Simple Bus Architecture.
- Folded into an existing answer as an alias (44): AGP 2× -> AGP, AGP 4× -> AGP, AGP 8× -> AGP, AGP 8× 64-bit -> AGP, ATA PIO Mode 0 -> ATA, ATA PIO Mode 1 -> ATA, ATA PIO Mode 2 -> ATA, ATA PIO Mode 3 -> ATA, ATA PIO Mode 4 -> ATA, DisplayPort 1.0 -> DisplayPort, DisplayPort 1.2 -> DisplayPort, DisplayPort 1.3 -> DisplayPort, DisplayPort 1.4/1.4a -> DisplayPort, DisplayPort 2.0/2.1 -> DisplayPort, Fast SCSI -> SCSI, Fast Wide SCSI -> SCSI, HyperTransport 2.0 -> HyperTransport, HyperTransport 3.0 -> HyperTransport, HyperTransport 3.1 -> HyperTransport, NuBus90 -> NuBus, PCI Express 1.0 -> PCIe, PCI Express 2.0 -> PCIe, PCI Express 3.0 -> PCIe, PCI Express 4.0 -> PCIe, PCI Express 5.0 -> PCIe, PCI Express 6.0 -> PCIe, PCI Express 7.0 -> PCIe, SATA Revision 2.0 -> SATA, SATA Revision 3.0 -> SATA, SATA Revision 1.0 -> SATA, Thunderbolt 2 -> Thunderbolt, Thunderbolt 5 -> Thunderbolt, USB 1.0 -> USB, USB 2.0 -> USB, Ultra ATA/100 -> ATA, Ultra ATA/133 -> ATA, Ultra ATA/33 -> ATA, Ultra ATA/66 -> ATA, Ultra Wide SCSI -> SCSI, Ultra2 SCSI -> SCSI, Ultra2 Wide SCSI -> SCSI, Ultra3 SCSI -> SCSI, Ultra320 SCSI -> SCSI, VME64 -> VMEbus.
- Rejected to design/inbox-rejected/bus-standard.md: 2.
- Left for you in the Inbox: 80 (77 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:04 UTC (Sonnet; precision check 8/10, second sample 7/7; flagged (stayed in the Inbox): IEEE 696 (IEEE 696 is the formal standard designation of the S-100 bus; it is an alias of S-100 bus, not a separate entry.); DVI (DVI is a display interface, not a computer bus or peripheral interface in the storage/expansion sense; the evidence is only 'Single link DVI' from a bit-rate list, a variant name.))

- Accepted into their suggested tiers as (auto), no source names them (15): CBM Bus, Dual Independent Bus, FBUS, GIO64, HP GSC bus, PC/104-Plus, PCI-104, PCI/104-Express, Parallel SCSI, Serial Storage Architecture (SSA), VXI, Acorn System Bus, Intelligent Peripheral Interface, ST-506/ST-412, Serial Storage Architecture.
- Folded into an existing answer as an alias (32): IrDA GigaIR -> IrDA, IrDA SIR -> IrDA, IrDA UFIR -> IrDA, IrDA VFIR -> IrDA, MIL-STD-1553B -> MIL-STD-1553, NUMAlink 2 -> NUMAlink, NUMAlink 3 -> NUMAlink, NUMAlink 4 -> NUMAlink, NUMAlink 5 -> NUMAlink, NVLink 1.0 -> NVLink, NVLink 2.0 -> NVLink, NVLink 3.0 -> NVLink, NVLink 4.0 -> NVLink, NVLink 5.0 -> NVLink, OpenVPX -> VPX, PCI Express External Cabling -> PCIe, STD-80 -> STD Bus, Europe Card Bus 8-Bit/10 MHz -> Europe Card Bus, NESA 32-bit/8 MHz -> NESA, NUMAlink 6 -> NUMAlink, NUMAlink 7 -> NUMAlink, NUMAlink 8 -> NUMAlink, HDMI 1.0 -> HDMI, HDMI 1.3 -> HDMI, HDMI 2.0 -> HDMI, HDMI 2.1 -> HDMI, HDMI 2.2 -> HDMI, AT bus -> ISA, PCI 32-bit/33 MHz -> PCI, PCI-X 133 -> PCI-X, PCI-X DDR -> PCI-X, PCI-X QDR -> PCI-X.
- Rejected to design/inbox-rejected/bus-standard.md: 1.
- Left for you in the Inbox: 51 (48 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:20 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): AC'97 (Audio codec standard (Intel), not a bus or peripheral interface in the sense asked; listed on interface bit rates page but it is a codec spec; AC-link is the interface. Borderline; reject.))

- Accepted into their suggested tiers as (auto), no source names them (97): FPGA Mezzanine Card Plus, GSC/HSC, DVI, SuperMHL, Thunderlink, USB Mass Storage Class, AS-Interface, ATAPI, AXIe, Advanced Communications Riser (ACR), Advanced Mezzanine Card (AMC), Advanced Telecommunications Computing Architecture (ATCA), Apple Communications Slot, Attachment Unit Interface (AUI), Audio/Modem Riser (AMR), BiSS interface, Bus SCS, byteflight, CC-Link, CE-ATA, CNVi, CRUVI FPGA card, Camera Serial Interface (CSI), ccTalk, Channel Link, Commercial Standard Digital Bus, Communications and Networking Riser (CNR), CompactPCI PlusIO, CompactPCI Serial, Compact Camera Port 2, DCEbus, DeviceNet, Digital Control Bus, Digital Storage Systems Interconnect, Digital Current Loop Interface, Display Data Channel, Display Serial Interface, EBus, EIA-530, Enclosure Services Interface, EnergyBus, EtherCAT, ExpEther, FMC, FlexRay, Foundation Fieldbus, GeoPort, H.100, HIL bus, Hex-Bus, IEBus, IEC 61883, INTERBUS, IO-Link, ISO 11783, ISO 11992, Intel Communications Streaming Architecture, JTAG, LANC, LAN eXtensions for Instrumentation, Local Interconnect Network, Look-Aside Interface, M-Module, M-PHY, MBus, MicroTCA, NFC-WI, NMEA 2000, PICMG 1.0, PICMG 1.3, PSI5, PictBridge, Pmod interface, PoweredUSB, RS-449, S/PDIF, SDI-12, SENT, SERCOS interface, SGPIO, SPI-3, SBP-2, SDVO, ServerNet, Springboard expansion slot, TDM bus, Train Communication Network, UALink, UCIe, UEXT, USB On-The-Go, UniPro, V-by-One US, VESA Digital Flat Panel, VLYNQ, VirtualLink, Wiegand.
- Folded into an existing answer as an alias (15): Direct Media Interface 2.0 -> Direct Media Interface, Direct Media Interface 3.0 -> Direct Media Interface, EIA-422 -> RS-422, Enterprise Southbridge Interface -> Direct Media Interface, External PCI Express 2.0 -> External PCI Express, Fibre Channel 16GFC -> Fibre Channel, Fibre Channel 1GFC -> Fibre Channel, Fibre Channel 2GFC -> Fibre Channel, Fibre Channel 32GFC -> Fibre Channel, Fibre Channel 4GFC -> Fibre Channel, Fibre Channel 8GFC -> Fibre Channel, IEEE 696 -> S-100 bus, IrDA Control -> IrDA, IrDA FIR -> IrDA, CAN FD -> CAN bus.
- Rejected to design/inbox-rejected/bus-standard.md: 4.
- Left for you in the Inbox: 60 (51 unsure, 9 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:52 UTC (Sonnet; its 23 unsure to Opus, which answered 23; precision check 9/10; flagged (stayed in the Inbox): LVDS Display Interface (A display signalling method (LVDS), not a computer bus or peripheral interface standard in the sense asked; it's essentially a variant of the LVDS signalling entry.))

- Accepted into their suggested tiers as (auto), no source names them (20): AC'97, ATA over Ethernet, RSGMII, iSCSI, Fibre Channel over Ethernet, Channel I/O, xHCI, Foundation Fieldbus H1, General-Purpose Serial Interface, IFSP, JESD204B, PICMG 1.1, PICMG 1.2, PICMG 2.11, PICMG 2.12, PICMG 2.14, PICMG 2.15, PICMG 2.2, PICMG 2.3, Single Wire Protocol.
- Folded into an existing answer as an alias (5): APbus 32-bit/25 -> APbus, Dual-link DVI -> DVI, PICMG 2.4 -> CompactPCI, PICMG 2.5 -> CompactPCI, PICMG 2.9 -> CompactPCI.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bus-standard.md: 14.
- Left for you in the Inbox: 21 (12 unsure, 0 proposed aliases, 9 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:00 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 2/3; flagged (stayed in the Inbox): RSGMII-PLUS (Listed on a bit-rates table; it is an Ethernet media-independent interface variant (reduced SGMII), not a computer bus or peripheral interface standard. Obscure, but off-category and a variant of SGMII.))

- Accepted into their suggested tiers as (auto), no source names them (2): Synchronous Serial Interface, Bluetooth.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bus-standard.md: 1.
- Left for you in the Inbox: 19 (10 unsure, 0 proposed aliases, 9 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:00 UTC (Sonnet; its 22 unsure to Opus, which answered 19; precision check 8/10, second sample 7/10; below 90%: every accepted line reviewed (13 more, 1 more flagged); flagged (stayed in the Inbox): AMBA AXI4 (Version of AXI (AMBA Advanced eXtensible Interface); a version variant of another answer, not a separate entry.); Apple II bus (Generic description of Apple II expansion slots, not a distinct named standard; no source.); Advanced Interface Bus (No source line gives it; not sure it exists as a named standard (AIB is ambiguous). Unsure it exists, so reject.); IPBus by IDT (Listed on the Wikipedia AMBA page only as a vendor-attributed bus in a list; the entry is a prose-like qualified label, not a clean standard name, and is unclear as a distinct standard.); AMBA AXI5 (A version of AXI (Advanced eXtensible Interface) within AMBA; version variant of another answer, not a new entry.); MSX cartridge slot (A slot or connector on one machine family, not a named bus standard; 'MSX bus' would be the name, and this is a descriptive form.))

- Accepted into their suggested tiers as (auto), no source names them (27): 1 MHz bus, ACSI, Acorn Tube, Avalon, C-bus, CCIX, Commodore user port, ECB bus, FICON, Game port, Gen-Z, Omnibus, Open Core Protocol, Parallel Bus Interface, Processor Local Bus, SASI, Shugart bus, TileLink, XMI, mSATA, AMBA Low Power Interface, Advanced System Bus (ASB), Advanced Trace Bus (ATB), Coherent Hub Interface, Distributed Translation Interface, Generic Flash Bus, Standard Disk Interconnect.
- Folded into an existing answer as an alias (15): Bluetooth 1.1 -> Bluetooth, Bluetooth 2.0+EDR -> Bluetooth, Bluetooth 3.0 -> Bluetooth, Bluetooth 4.0 -> Bluetooth, Bluetooth 5.0 -> Bluetooth, AXI4-Lite -> AXI, AXI4-Stream -> AXI, AHB-Lite -> AHB, EIDE -> ATA, Fibre Channel Arbitrated Loop -> Fibre Channel, IDB-1394 -> FireWire, ST-412 -> ST-506, UDMA -> ATA, HVD SCSI -> SCSI, LVD SCSI -> SCSI.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bus-standard.md: 53.
- Left for you in the Inbox: 27 (18 unsure, 0 proposed aliases, 9 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Apple II peripheral slot.
- Folded into an existing answer as an alias (4): IEEE 1394 (FireWire) -> FireWire, Reduced serial gigabit/s MII plus -> RSGMII, BBC 1 MHz bus -> 1 MHz bus, Tube -> Acorn Tube.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bus-standard.md: 8.
- Left for you in the Inbox: 14 (6 unsure, 0 proposed aliases, 8 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
