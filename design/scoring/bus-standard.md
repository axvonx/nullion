# Scoring: bus-standard (Name a computer bus or peripheral interface standard)

364 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (1%) | 4 | 0 |
| npe | 29 (8%) | 34 | 0 |
| leak | 17 (5%) | 65 | 0 |
| race | 37 (10%) | 133 | 0 |
| heisenbug | 276 (76%) | 128 | 0 |

Same tier as today: 193/364 (53%).

## Off-by-one (5)

USB 6.5 [33118c 420q 0f 0s 2786p], HDMI 5.0 [27686c 2757q 0f 0s 2068p], Lightning 5.0* [11386c 0q 0f 0s 0p], Parallel port 5.0* [2646c 206q 0f 0s 0p], VGA 4.4 [6895c 0q 0f 0s 0p]

## Null pointer exception (29)

PCIe 4.3 [25520c 1441q 0f 0s 1338p], SATA 4.2 [13945c 2311q 0f 0s 687p], PCI 4.1 [0c 78q 0f 0s 0p], DVI 4.0* [7023c 0q 0f 0s 15p], PS/2 4.0* [5060c 7q 0f 0s 10p], Thunderbolt 3.7 [16100c 2q 2f 0s 98p], ATA 3.6 [4673c 0q 0f 0s 7p], DisplayPort 3.5 [22502c 645q 0f 0s 447p], FireWire 3.4 [0c 184q 48f 191s 189p], NVMe 3.2 [9290c 778q 1f 1901s 1709p], RS-232 3.1 [10829c 12005q 0f 0s 101p], SCSI 3.0 [4418c 625q 0f 0s 329p], HD Audio 3.0* [0c 0q 0f 0s 0p], USB4 2.9 [10644c 0q 0f 0s 213p], NVM Express 2.9 [0c 0q 0f 0s 1709p], I2C 2.9 [0c 0q 0f 0s 0p], Front-side bus 2.8 [863c 0q 0f 0s 0p], SPI 2.7 [12407c 0q 0f 0s 24p], eSATA 2.7 [1866c 176q 0f 0s 11p], UART 2.6 [8203c 1949q 0f 0s 368p], M.2 2.5 [10142c 7q 0f 0s 3p], AGP 2.4 [3050c 0q 0f 0s 0p], CAN bus 2.2 [18838c 1235q 0f 0s 0p], SAS 2.2 [4231c 0q 0f 0s 0p], ISA 2.1 [2478c 3q 0f 0s 34p], PCMCIA 2.1 [0c 28q 0f 0s 78p], MIDI 2.1 [13534c 2143q 0f 0s 1209p], USB On-The-Go 2.1 [6480c 0q 0f 0s 35p], InfiniBand 2.0 [5313c 319q 0f 0s 162p]

## Memory leak (17)

iSCSI 2.0 [2111c 1200q 0f 0s 122p], Fibre Channel 1.9 [2116c 194q 0f 0s 21p], AHCI 1.8 [944c 178q 0f 0s 46p], mSATA 1.7 [0c 62q 0f 0s 14p], RS-485 1.6 [11990c 338q 0f 0s 37p], MMC 1.6 [3618c 0q 0f 0s 159p], NVLink 1.5 [3396c 13q 0f 0s 244p], S/PDIF 1.5 [5576c 41q 0f 0s 30p], Virtio 1.5 [0c 131q 0f 0s 178p], JTAG 1.4 [4824c 203q 0f 0s 172p], Modbus 1.4 [9902c 1222q 0f 0s 64p], SMBus 1.4 [1287c 87q 0f 0s 12p], 1-Wire 1.2 [2540c 32q 0f 0s 25p], GPIB 0.8 [0c 122q 0f 0s 33p], EtherCAT 0.8 [0c 63q 2f 0s 10p], SAE J1939 0.7 [1637c 48q 0f 0s 9p], Coherent Accelerator Processor Interface 0.2 [213c 163q 0f 0s 0p]

## Race condition (37)

Centronics 2.0 [714c 0q 0f 0s 18p], USB Mass Storage Class 1.9 [0c 0q 0f 0s 44p], ATAPI 1.9 [507c 10q 0f 0s 17p], Memory Stick 1.7 [3127c 28q 0f 0s 0p], Game port 1.6 [1446c 0q 0f 0s 23p], IrDA 1.6 [1817c 7q 1f 0s 28p], PCI-X 1.6 [1183c 10q 0f 0s 8p], RDRAM 1.6 [0c 0q 0f 0s 22p], SDIO 1.5 [0c 7q 1f 0s 26p], MIPI 1.5 [688c 0q 0f 0s 63p], AC'97 1.4 [486c 0q 0f 0s 22p], CXL 1.4 [2634c 0q 0f 0s 0p], TOSLINK 1.4 [3975c 0q 0f 0s 59p], ExpressCard 1.4 [1692c 29q 0f 0s 11p], AXI 1.3 [2118c 4q 0f 0s 2p], Wireless USB 1.3 [810c 0q 0f 0s 35p], UFS 1.2 [4569c 2q 0f 0s 0p], CEC 1.2 [2837c 28q 0f 0s 0p], RS-422 1.2 [4832c 0q 0f 0s 7p], EISA 1.1 [806c 0q 0f 0s 26p], Wiegand 1.1 [0c 18q 0f 0s 2p], xHCI 1.0 [0c 0q 0f 0s 23p], Infinity Fabric 1.0 [0c 0q 0f 0s 24p], S-100 bus 1.0 [1016c 0q 0f 0s 20p], U.2 1.0 [1851c 0q 0f 0s 1p], NuBus 1.0 [341c 0q 0f 0s 22p], Local Interconnect Network 0.9 [1829c 0q 0f 0s 0p], Display Data Channel 0.9 [1695c 0q 0f 49s 0p], MII 0.9 [2914c 0q 0f 0s 0p], I3C 0.8 [2706c 0q 0f 0s 0p], MOST 0.8 [628c 0q 32f 0s 0p], MIL-STD-1553 0.6 [4657c 0q 0f 0s 2p], DSSI 0.6 [0c 0q 24f 0s 0p], ARINC 429 0.5 [3680c 0q 0f 0s 5p], RGMII 0.5 [0c 0q 0f 0s 18p], AS-Interface 0.5 [0c 0q 0f 0s 41p], UALink 0.3 [887c 0q 0f 0s 16p]

## Heisenbug (276)

Parallel SCSI 1.7 [838c 0q 0f 0s 5p], HyperTransport 1.7 [1118c 0q 0f 0s 12p], Display Serial Interface 1.6 [887c 0q 0f 0s 11p], Intel High Definition Audio 1.5 [0c 0q 0f 0s 2p], CardBus 1.5 [0c 0q 0f 0s 5p], VESA Local Bus 1.4 [1006c 0q 0f 0s 8p], LPC 1.4 [677c 0q 0f 0s 0p], Micro Channel 1.2 [736c 0q 0f 0s 16p], QuickPath Interconnect 1.2 [514c 0q 0f 0s 0p], Intel QuickPath Interconnect 1.2 [0c 0q 0f 0s 2p], I2S 1.2 [0c 0q 0f 0s 0p], DockPort 1.2 [61c 0q 0f 0s 0p], VMEbus 1.1 [1075c 0q 0f 0s 7p], CompactPCI 1.1 [274c 0q 0f 0s 0p], C-bus 1.1 [0c 0q 0f 0s 0p], ADB 1.1 [1089c 0q 0f 0s 8p], MIPI CSI-2 1.1 [0c 0q 0f 0s 7p], Digital Storage Systems Interconnect 1.1 [0c 0q 0f 0s 0p], EBus 1.1 [0c 0q 0f 0s 0p], LANC 1.1 [0c 0q 0f 0s 0p], DIO 1.1 [0c 0q 0f 0s 0p], SATA Express 1.1 [927c 0q 0f 0s 1p], Inter-Chip USB 1.0 [156c 0q 0f 0s 0p], APB 1.0 [0c 0q 0f 0s 0p], AMBA 1.0 [0c 0q 0f 0s 1p], Low Pin Count (LPC) 1.0 [0c 0q 0f 0s 0p], Standard Disk Interconnect 1.0 [0c 0q 0f 0s 0p], Camera Serial Interface (CSI) 1.0 [0c 0q 0f 0s 14p], Digital Control Bus 1.0 [0c 0q 0f 0s 0p], External PCI Express 1.0 [0c 0q 0f 0s 0p], SCSI Parallel Interface 1.0* [0c 0q 0f 0s 0p], Omnibus 1.0 [0c 0q 1f 0s 0p], TDM bus 1.0 [0c 0q 0f 0s 0p], SGPIO 0.9 [208c 0q 3f 0s 0p], Fibre Channel over Ethernet 0.9 [0c 5q 0f 0s 0p], USB Attached SCSI 0.9 [980c 0q 0f 0s 4p], Intelligent Peripheral Interface 0.9 [56c 0q 0f 0s 0p], Micro Channel Architecture (MCA) 0.9 [0c 0q 0f 0s 16p], Avalon 0.9 [0c 0q 0f 0s 0p], Channel I/O 0.9 [0c 0q 0f 0s 0p], Thunderlink 0.9 [0c 0q 0f 0s 0p], AHB 0.9 [0c 0q 0f 0s 0p], PC/104 0.9 [873c 4q 0f 0s 3p], Intel Ultra Path Interconnect 0.9 [434c 0q 0f 0s 0p], SPI-3 0.9 [0c 0q 0f 0s 0p], M-PHY 0.9 [234c 0q 0f 0s 0p], RapidIO 0.9 [200c 1q 0f 0s 0p], MBus 0.9 [0c 0q 0f 0s 0p], PMBus 0.8 [460c 0q 0f 0s 2p], 1 MHz bus 0.8 [0c 0q 0f 0s 0p], MCB 0.8 [0c 0q 0f 0s 0p], Multibus 0.8 [208c 0q 0f 0s 5p], XMI 0.8 [0c 0q 0f 0s 0p], DeviceNet 0.8 [600c 0q 0f 0s 1p], Bus and Tag 0.8 [0c 0q 0f 0s 0p], PictBridge 0.8 [0c 0q 0f 0s 0p], Serial Storage Architecture 0.8 [102c 0q 0f 0s 0p], Intel Hub Architecture 0.8 [0c 0q 0f 0s 0p], PROFIBUS 0.8 [0c 0q 0f 0s 2p], Simple Bus Architecture 0.8 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- UALink: Heisenbug -> Race condition — hn "ualink": 3 in the two years to 2024-12, 25 since (11 of them in the last 12 months), by 3 people before and 16 since in 25 threads; wiki UALink: 300 readers a month in 2024-11, 887 now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
