# Scoring: memory-technology (Name a computer memory technology)

163 answers (Bit Flip and Works on my machine left out); 12 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (5%) | 8 | 0 |
| npe | 25 (15%) | 25 | 0 |
| leak | 9 (6%) | 9 | 0 |
| race | 17 (10%) | 17 | 0 |
| heisenbug | 104 (64%) | 104 | 0 |

Same tier as today: 163/163 (100%).

## Off-by-one (8)

RAM 6.7 [21291c 0q 0f 0s 0p], read-only memory 5.3 [8343c 0q 0f 0s 0p], flash memory 5.3 [0c 517q 33f 0s 0p], DRAM 5.2 [13588c 0q 0f 0s 0p], hard disk drive 5.0* [17116c 20433q 0f 0s 0p], DDR5 5.0* [15395c 0q 0f 0s 982p], DDR 4.9 [8992c 0q 0f 0s 0p], cache memory 4.8 [6784c 1110q 1f 0s 243p]

## Null pointer exception (25)

DDR4 4.3 [11384c 0q 0f 0s 710p], SDRAM 4.2 [4465c 29q 0f 0s 70p], VRAM 4.1 [0c 87q 0f 0s 2563p], solid-state drive 4.0* [16599c 6753q 0f 0s 0p], SRAM 3.4 [6127c 0q 0f 0s 497p], DIMM 3.3 [4234c 0q 0f 0s 219p], floppy disk 3.0* [27043c 140q 3f 0s 0p], ECC memory 2.8 [3812c 0q 0f 0s 243p], persistent memory 2.7 [202c 28q 0f 0s 0p], EEPROM 2.7 [4539c 354q 0f 0s 152p], EPROM 2.6 [2768c 0q 0f 0s 59p], magnetic tape 2.5 [4200c 90q 1f 0s 0p], PROM 2.5 [0c 0q 0f 0s 4p], SO-DIMM 2.5 [0c 27q 0f 0s 98p], NVRAM 2.5 [1446c 5q 0f 0s 0p], GDDR 2.4 [1510c 0q 0f 0s 99p], 3D NAND 2.4 [0c 0q 0f 0s 20p], LPDDR 2.3 [7277c 0q 0f 0s 106p], serial flash 2.0 [0c 0q 0f 0s 0p], NOR flash 2.0 [0c 0q 0f 0s 0p], DVD 2.0* [25768c 0q 0f 0s 17p], SD card 2.0* [21625c 2715q 0f 0s 1058p], USB flash drive 2.0* [11495c 3759q 0f 0s 522p], CD-ROM 2.0* [7696c 730q 0f 0s 375p], NAND flash 2.0* [0c 0q 0f 0s 91p]

## Memory leak (9)

core memory 1.9 [7035c 24q 2f 0s 0p], High Bandwidth Memory 1.8 [13416c 0q 0f 0s 78p], 3D XPoint 1.4 [1963c 26q 0f 0s 195p], SIPP 1.4 [0c 33q 16f 0s 0p], LPDDR5X 1.2 [0c 0q 0f 0s 161p], DDR6 SDRAM 1.0 [10917c 0q 0f 0s 57p], CompactFlash 1.0* [3555c 53q 0f 0s 26p], memristor 1.0 [7196c 0q 0f 0s 51p], SONOS 0.6 [213c 269q 1f 0s 0p]

## Race condition (17)

SIMM 2.0 [993c 0q 0f 0s 22p], RDRAM 1.8 [1521c 0q 0f 0s 22p], Registered memory 1.8 [1632c 0q 0f 0s 48p], Mask ROM 1.7 [0c 0q 0f 0s 41p], GDDR7 SDRAM 1.4 [4192c 0q 0f 0s 84p], MRAM 1.3 [1843c 0q 0f 0s 36p], eDRAM 1.2 [649c 0q 0f 0s 20p], PSRAM 1.1 [0c 5q 0f 0s 85p], bubble memory 1.0 [1425c 0q 0f 0s 23p], FRAM 1.0 [1850c 0q 1f 0s 54p], ReRAM 0.9 [1577c 0q 1f 0s 11p], HBM2E 0.8 [0c 0q 0f 0s 20p], HBM3E 0.7 [0c 0q 0f 0s 42p], CAMM2 0.7 [0c 0q 0f 0s 32p], Delay-line memory 0.7 [1944c 0q 0f 0s 0p], HBM4 0.5 [0c 0q 0f 0s 30p], Williams tube 0.2 [1622c 0q 0f 0s 8p]

## Heisenbug (104)

GDDR3 SDRAM 1.9 [508c 0q 0f 0s 3p], Multi-level cell 1.8 [1234c 0q 0f 0s 2p], OTP memory 1.8 [0c 0q 0f 0s 5p], Single-level cell (SLC) 1.6 [0c 0q 0f 0s 0p], Triple-level cell (TLC) 1.5 [0c 0q 0f 0s 0p], Battery-backed RAM 1.5 [0c 0q 0f 0s 0p], Quad-level cell (QLC) 1.5 [0c 0q 0f 0s 0p], GDDR6X 1.4 [0c 0q 0f 0s 13p], Floating-gate transistor 1.4 [0c 0q 0f 0s 0p], RIMM 1.4 [0c 0q 0f 0s 1p], GDDR2 1.4 [0c 0q 0f 0s 0p], GDDR4 SDRAM 1.3 [406c 0q 0f 0s 0p], Read-mostly memory 1.3 [114c 0q 0f 0s 0p], phase-change memory 1.2 [680c 0q 1f 0s 0p], LRDIMM 1.1 [0c 0q 0f 0s 5p], Scratchpad memory 1.1 [626c 0q 0f 0s 12p], NVDIMM 1.1 [544c 0q 0f 0s 7p], Cached DRAM 1.0* [0c 0q 0f 0s 0p], DataFlash 1.0 [55c 0q 0f 0s 0p], SIPP memory 0.9 [160c 0q 0f 0s 0p], Dual-port RAM 0.9 [0c 0q 0f 0s 0p], Content-addressable memory 0.9 [0c 0q 0f 0s 4p], drum memory 0.9 [1289c 0q 0f 0s 0p], FPM DRAM 0.9 [0c 0q 0f 0s 0p], TTRAM 0.8 [0c 0q 0f 0s 0p], EDO DRAM 0.8 [0c 0q 0f 0s 8p], SGRAM 0.8 [0c 0q 0f 0s 0p], EOS memory 0.8 [0c 0q 0f 0s 0p], Fully Buffered DIMM 0.8 [233c 0q 0f 0s 0p], Regenerative capacitor memory 0.8 [139c 0q 0f 0s 0p], Trace cache 0.8 [0c 0q 0f 0s 0p], XDR DRAM 0.7 [562c 0q 0f 0s 0p], Transformer ROM 0.7 [0c 0q 0f 0s 0p], EAROM 0.7 [0c 0q 0f 0s 0p], MDRAM 0.7 [0c 0q 0f 0s 0p], WRAM 0.7 [0c 0q 0f 0s 0p], Dimond ring 0.7 [0c 0q 0f 0s 0p], Ferroelectric flash memory 0.6 [97c 0q 0f 0s 0p], Computational RAM 0.6 [0c 0q 0f 0s 0p], 3D-RAM 0.6 [0c 0q 0f 0s 0p], FeFET memory 0.6 [0c 0q 0f 0s 3p], Charge trap flash 0.6 [421c 0q 0f 0s 0p], Diode matrix ROM 0.6 [0c 0q 0f 0s 0p], Polyfuse 0.6 [0c 0q 0f 0s 0p], Wide I/O 0.6 [0c 0q 0f 0s 0p], BEDO DRAM 0.5 [0c 0q 0f 0s 0p], RLDRAM 0.5 [52c 0q 0f 0s 0p], STT-RAM 0.5 [0c 0q 0f 0s 1p], CAMM 0.5 [0c 0q 0f 0s 0p], Multi-port Cache DRAM 0.5 [0c 0q 0f 0s 0p], QDR SRAM 0.5 [0c 0q 0f 0s 0p], Hybrid Memory Cube 0.5 [405c 0q 0f 0s 0p], ZBT SRAM 0.5 [0c 0q 0f 0s 0p], XDR2 DRAM 0.5 [0c 0q 0f 0s 0p], Molecular memory 0.5 [0c 0q 0f 0s 0p], Diode matrix 0.5 [440c 0q 0f 0s 0p], Pipelined burst SRAM 0.5 [0c 0q 0f 0s 2p], Penta-level cell (PLC) 0.5 [0c 0q 0f 0s 0p], MCDRAM 0.5 [0c 0q 0f 0s 1p], Thin-film memory 0.4 [174c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
