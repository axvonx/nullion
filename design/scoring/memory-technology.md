# Scoring: memory-technology (Name a computer memory technology)

44 answers (Bit Flip and Works on my machine left out); 10 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (18%) | 8 | 0 |
| npe | 21 (48%) | 21 | 0 |
| leak | 4 (9%) | 3 | 0 |
| race | 5 (11%) | 5 | 0 |
| heisenbug | 6 (14%) | 7 | 0 |

Same tier as today: 42/44 (95%).

## Off-by-one (8)

RAM 6.7 [21291c 0q 0f 0s 0p], read-only memory 5.3 [8343c 0q 0f 0s 0p], flash memory 5.3 [0c 517q 1f 0s 0p], DRAM 5.2 [13588c 0q 0f 0s 0p], hard disk drive 5.0* [17116c 20433q 0f 0s 0p], DDR5 5.0* [15395c 0q 0f 0s 982p], DDR 4.9 [8992c 0q 0f 0s 0p], cache memory 4.8 [6784c 1110q 0f 0s 243p]

## Null pointer exception (21)

DDR4 4.3 [11384c 0q 0f 0s 710p], SDRAM 4.2 [4465c 29q 0f 0s 70p], VRAM 4.1 [0c 87q 0f 0s 2563p], solid-state drive 4.0* [16599c 6753q 0f 0s 0p], SRAM 3.4 [6127c 0q 0f 0s 497p], floppy disk 3.0* [27043c 140q 3f 0s 0p], ECC memory 2.8 [3812c 0q 0f 0s 243p], persistent memory 2.7 [202c 28q 0f 0s 0p], EEPROM 2.7 [4539c 354q 0f 0s 152p], EPROM 2.6 [2768c 0q 0f 0s 59p], magnetic tape 2.5 [4200c 90q 1f 0s 0p], PROM 2.5 [0c 0q 0f 0s 4p], GDDR 2.4 [1510c 0q 0f 0s 99p], LPDDR 2.3 [7277c 0q 0f 0s 106p], serial flash 2.0 [0c 0q 0f 0s 0p], NOR flash 2.0 [0c 0q 0f 0s 0p], DVD 2.0* [25768c 0q 0f 0s 17p], SD card 2.0* [21625c 2715q 0f 0s 1058p], USB flash drive 2.0* [11495c 3759q 0f 0s 522p], CD-ROM 2.0* [7696c 730q 0f 0s 375p], NAND flash 2.0* [0c 0q 0f 0s 91p]

## Memory leak (4)

core memory 1.9 [7035c 0q 0f 0s 0p], High Bandwidth Memory 1.8 [13416c 0q 0f 0s 78p], 3D XPoint 1.4 [1963c 26q 0f 0s 195p], CompactFlash 1.0* [3555c 53q 0f 0s 26p]

## Race condition (5)

MRAM 1.3 [1843c 0q 0f 0s 36p], bubble memory 1.0 [1425c 0q 0f 0s 23p], FRAM 1.0 [1850c 0q 1f 0s 54p], ReRAM 0.9 [1577c 0q 1f 0s 11p], Williams tube 0.2 [1622c 0q 0f 0s 8p]

## Heisenbug (6)

OTP memory 1.8 [0c 0q 0f 0s 5p], phase-change memory 1.2 [680c 0q 1f 0s 0p], DataFlash 1.0 [55c 0q 0f 0s 0p], drum memory 0.9 [1289c 0q 0f 0s 0p], twistor 0.3 [0c 0q 0f 0s 2p], mercury delay line 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
