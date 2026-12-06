# Scoring: bus-standard (Name a computer bus or peripheral interface standard)

82 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (5%) | 4 | 0 |
| npe | 21 (26%) | 21 | 0 |
| leak | 8 (10%) | 7 | 0 |
| race | 15 (18%) | 11 | 0 |
| heisenbug | 34 (41%) | 39 | 0 |

Same tier as today: 76/82 (93%).

## Off-by-one (4)

USB 6.5 [33118c 19419q 0f 0s 2786p], HDMI 5.0 [27686c 2757q 0f 0s 2068p], Lightning 5.0* [11386c 0q 0f 0s 0p], VGA 4.4 [6895c 1135q 0f 0s 0p]

## Null pointer exception (21)

PCIe 4.3 [25520c 1441q 0f 0s 1338p], SATA 4.2 [13945c 2311q 0f 0s 687p], PCI 4.1 [0c 1073q 0f 0s 0p], PS/2 4.0* [5060c 116q 0f 0s 10p], Thunderbolt 3.7 [16100c 0q 2f 0s 98p], ATA 3.6 [4673c 100q 0f 0s 7p], DisplayPort 3.5 [22502c 645q 0f 0s 447p], FireWire 3.4 [0c 184q 0f 0s 189p], NVMe 3.2 [9290c 778q 1f 1901s 1709p], RS-232 3.1 [10829c 12005q 0f 0s 101p], SCSI 3.0 [4418c 625q 0f 0s 329p], HD Audio 3.0* [747c 0q 0f 0s 0p], I2C 2.9 [0c 1806q 0f 0s 0p], SPI 2.7 [12407c 1427q 0f 0s 24p], UART 2.6 [8203c 1949q 0f 0s 368p], AGP 2.4 [3050c 14q 0f 0s 0p], CAN bus 2.2 [18838c 1235q 0f 0s 0p], SAS 2.2 [4231c 16595q 0f 0s 0p], ISA 2.1 [2478c 764q 0f 0s 34p], PCMCIA 2.1 [0c 28q 0f 0s 78p], InfiniBand 2.0 [5313c 319q 0f 0s 162p]

## Memory leak (8)

AHCI 1.8 [944c 178q 0f 0s 46p], RS-485 1.6 [11990c 338q 0f 0s 37p], MMC 1.6 [3618c 0q 0f 0s 159p], Virtio 1.5 [0c 131q 0f 0s 178p], SMBus 1.4 [1287c 87q 0f 0s 12p], 1-Wire 1.2 [2540c 32q 0f 0s 25p], I2S 1.2 [0c 53q 0f 0s 0p], GPIB 0.8 [0c 122q 0f 0s 33p]

## Race condition (15)

Centronics 2.0 [0c 0q 0f 0s 18p], Memory Stick 1.7 [3127c 28q 0f 0s 0p], SDIO 1.5 [0c 7q 1f 0s 26p], MIPI 1.5 [688c 0q 0f 0s 63p], CXL 1.4 [2634c 0q 0f 0s 0p], AXI 1.3 [2118c 1q 0f 0s 2p], Micro Channel 1.2 [736c 15q 0f 0s 16p], UFS 1.2 [4569c 2q 0f 0s 0p], CEC 1.2 [2837c 0q 0f 0s 0p], MIPI CSI-2 1.1 [1569c 0q 0f 0s 7p], EISA 1.1 [806c 0q 0f 0s 26p], NuBus 1.0 [341c 0q 0f 0s 22p], MII 0.9 [2914c 0q 0f 0s 0p], I3C 0.8 [2706c 0q 0f 0s 0p], MOST 0.8 [628c 0q 32f 0s 0p]

## Heisenbug (34)

HyperTransport 1.7 [1118c 0q 0f 0s 12p], CardBus 1.5 [0c 0q 0f 0s 5p], VESA Local Bus 1.4 [1006c 0q 0f 0s 8p], LPC 1.4 [677c 0q 0f 0s 0p], QuickPath Interconnect 1.2 [514c 0q 0f 0s 0p], VMEbus 1.1 [1075c 0q 0f 0s 7p], CompactPCI 1.1 [274c 0q 0f 0s 0p], ADB 1.1 [1089c 0q 0f 0s 8p], DIO 1.1 [0c 0q 0f 0s 0p], APB 1.0 [0c 0q 0f 0s 0p], AMBA 1.0 [0c 0q 0f 0s 1p], AHB 0.9 [0c 0q 0f 0s 0p], RapidIO 0.9 [200c 1q 0f 0s 0p], PMBus 0.8 [460c 0q 0f 0s 2p], MCB 0.8 [0c 0q 0f 0s 0p], Multibus 0.8 [208c 0q 0f 0s 5p], VMBus 0.7 [0c 0q 0f 0s 1p], SSB 0.7 [0c 0q 0f 0s 0p], MDIO 0.6 [1117c 0q 0f 0s 3p], Unibus 0.6 [190c 0q 0f 0s 11p], HSI 0.6 [0c 0q 0f 0s 0p], SBus 0.6 [273c 0q 0f 0s 0p], SoundWire 0.6 [0c 0q 2f 0s 4p], Zorro 0.5 [0c 0q 2f 0s 0p], CDX 0.5 [0c 0q 0f 0s 0p], SLIMbus 0.5 [43c 0q 0f 0s 0p], IPMB 0.4 [0c 0q 0f 0s 1p], SPMI 0.4 [136c 0q 0f 0s 1p], STBus 0.4 [0c 0q 0f 0s 0p], AVSBus 0.3 [0c 0q 0f 0s 0p], PECI 0.3 [141c 0q 1f 0s 0p], BCMA 0.3 [0c 0q 0f 0s 0p], IndustryPack 0.3 [0c 0q 0f 0s 0p], SIOX 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
