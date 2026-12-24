# Scoring: computer-port (Name a computer port or connector)

255 answers (Bit Flip and Works on my machine left out); 22 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 10 (4%) | 10 | 0 |
| npe | 26 (10%) | 33 | 0 |
| leak | 8 (3%) | 39 | 0 |
| race | 22 (9%) | 68 | 0 |
| heisenbug | 189 (74%) | 105 | 0 |

Same tier as today: 162/255 (64%).

## Off-by-one (10)

USB 6.6 [33118c 0q 0f 0s 510p], serial port 6.0* [4471c 12643q 0f 0s 0p], parallel port 6.0* [2646c 206q 0f 0s 0p], HDMI 5.8 [27686c 2757q 0f 0s 2068p], USB Type-C 5.2 [0c 420q 0f 0s 2786p], VGA 5.0* [6895c 0q 0f 0s 20p], Thunderbolt 5.0* [0c 0q 2f 0s 51p], 3.5mm TRS 5.0* [0c 33q 0f 0s 4p], Micro-USB 5.0 [0c 0q 0f 0s 170p], Lightning 4.5 [11386c 0q 0f 0s 0p]

## Null pointer exception (26)

DisplayPort 4.0 [22502c 645q 0f 0s 447p], phone connector 4.0* [8116c 103q 0f 0s 0p], DVI 4.0* [7023c 0q 0f 0s 15p], Mini-USB 4.0* [0c 0q 0f 0s 40p], SATA 3.2 [13945c 2311q 0f 0s 17p], PS/2 3.0 [5060c 0q 0f 0s 241p], modular connector 3.0* [4667c 143q 0f 0s 222p], Dock connector 2.9 [2482c 0q 0f 0s 0p], FireWire 2.9 [10626c 184q 48f 191s 189p], coaxial power connector 2.8 [2695c 11q 0f 0s 0p], Mini DisplayPort 2.8 [2858c 99q 0f 0s 8p], D-Sub 2.7 [0c 0q 0f 0s 0p], DB-25 2.6 [0c 0q 0f 0s 21p], Micro HDMI 2.6 [0c 0q 0f 0s 24p], RJ-11 2.5 [0c 21q 0f 0s 34p], 6.35 mm jack 2.5 [0c 0q 0f 0s 2p], MagSafe 2.5 [5422c 8q 0f 0s 340p], SCSI 2.4 [4418c 625q 0f 0s 0p], RCA 2.2 [8568c 0q 0f 0s 4p], Molex connector 2.1 [2910c 18q 0f 0s 42p], S-Video 2.1 [7394c 27q 0f 0s 0p], eSATA 2.1 [1866c 176q 0f 0s 11p], TRS connector 2.1 [0c 0q 0f 0s 7p], Mini-DIN connector 2.0* [1497c 0q 0f 0s 7p], USB Type-B 2.0* [0c 0q 0f 0s 24p], DB-15 2.0* [0c 0q 0f 0s 6p]

## Memory leak (8)

D-subminiature 1.8 [5750c 0q 0f 0s 0p], BNC connector 1.6 [5884c 0q 0f 0s 2p], XLR 1.3 [6270c 0q 0f 0s 2p], 12VHPWR 1.2 [5212c 0q 0f 0s 49p], registered jack 1.0* [5538c 0q 0f 0s 0p], SCART 1.0 [5122c 0q 0f 0s 0p], Schuko 0.5 [6528c 0q 0f 0s 40p], Datasette port 0.4 [0c 0q 0f 0s 135p]

## Race condition (22)

DIN connector 2.0 [3404c 0q 0f 0s 0p], Parallel ATA 1.9 [4673c 0q 0f 0s 7p], TRRS 1.8 [0c 0q 0f 0s 32p], F connector 1.7 [1857c 0q 0f 0s 0p], Centronics 1.7 [363c 0q 0f 0s 18p], edge connector 1.6 [368c 0q 0f 0s 21p], TOSLINK 1.6 [3975c 0q 0f 0s 59p], game port 1.6 [1446c 0q 0f 0s 23p], TRRS connector 1.6 [0c 0q 0f 0s 32p], JST connector 1.3 [3652c 0q 0f 0s 4p], banana connector 1.1 [2005c 0q 0f 0s 0p], QSFP 1.1 [0c 0q 0f 0s 47p], 12V-2x6 0.9 [0c 0q 0f 0s 19p], SMA connector 0.9 [3824c 0q 0f 0s 0p], OCuLink 0.7 [0c 0q 0f 0s 63p], U.2 0.7 [1851c 0q 0f 0s 1p], N connector 0.7 [1545c 0q 0f 0s 0p], Anderson Powerpole 0.6 [1539c 0q 0f 0s 2p], GPIB (IEEE-488) 0.5 [0c 0q 0f 0s 33p], PL-259 0.3 [3458c 0q 0f 0s 1p], GPMI 0.2 [1952c 0q 0f 0s 0p], P&D 0.0* [0c 0q 0f 2150s 0p]

## Heisenbug (189)

ATX 24-pin 1.9 [0c 0q 0f 0s 0p], DIN 1.9 [0c 0q 0f 0s 0p], Apple 30-pin dock connector 1.9 [0c 0q 0f 0s 3p], SCSI connector 1.9 [1129c 0q 0f 0s 2p], PCIe 8-pin power connector 1.9 [0c 0q 0f 0s 4p], Mini-VGA 1.9 [397c 0q 0f 0s 1p], SATA power connector 1.8 [0c 0q 0f 0s 16p], Pin header 1.8 [1198c 0q 0f 0s 11p], Floppy drive connector 1.7 [0c 0q 0f 0s 0p], DB-23 1.7 [0c 0q 0f 0s 3p], FireWire 800 1.7 [0c 0q 0f 0s 9p], IEC C13 1.6 [0c 0q 0f 0s 4p], Berg connector 1.6 [633c 0q 0f 0s 0p], AV Multi 1.6 [0c 0q 0f 0s 0p], SFP 1.6 [0c 0q 0f 0s 0p], LC connector 1.5 [0c 0q 0f 0s 4p], Mini-DVI 1.5 [547c 7q 0f 0s 1p], AT power connector 1.4 [0c 0q 0f 0s 0p], 2.5 mm TRS 1.4 [0c 0q 0f 0s 2p], 8-pin DIN 1.4 [0c 0q 0f 0s 2p], DA-15 1.4 [0c 0q 0f 0s 9p], DockPort 1.4 [61c 0q 0f 0s 0p], 4-pin PWM fan connector 1.4 [0c 0q 0f 0s 1p], DIN-5 1.4 [0c 0q 0f 0s 1p], RJ-12 1.3 [0c 0q 0f 0s 4p], SC connector 1.3 [0c 0q 0f 0s 1p], ST connector 1.3 [0c 0q 0f 0s 0p], data link connector 1.3 [444c 0q 0f 0s 15p], Keystone module 1.2 [606c 0q 0f 0s 0p], micro ribbon connector 1.2 [411c 0q 0f 0s 0p], Micro-DVI 1.2 [292c 0q 0f 0s 1p], IEC C7 1.2 [0c 0q 0f 0s 3p], PlayStation controller port 1.2 [0c 0q 0f 0s 0p], FME 1.2 [0c 0q 0f 0s 0p], IEC C5 1.2 [0c 0q 0f 0s 0p], ATX12V / EPS12V power connector 1.2 [0c 0q 0f 0s 0p], Surface Connect 1.2 [0c 0q 0f 0s 0p], JST XH 1.2 [0c 0q 0f 0s 1p], DB-19 1.2 [0c 0q 0f 0s 7p], ADB 1.2 [0c 0q 0f 0s 8p], DC-37 1.1 [0c 0q 0f 0s 1p], SNES controller port 1.1 [0c 0q 0f 0s 0p], NES controller port 1.1 [0c 0q 0f 0s 1p], Mini SAS 1.1 [0c 0q 0f 0s 4p], SMB connector 1.1 [638c 0q 0f 0s 0p], Multimedia extension connector 1.1 [12c 0q 0f 0s 0p], EtherCON 1.1 [255c 0q 0f 0s 3p], IEC C14 1.1 [0c 0q 0f 0s 2p], IDC connector 1.1 [1267c 0q 0f 0s 0p], ATX12V 1.1 [0c 0q 0f 0s 2p], Nintendo 64 controller port 1.1 [0c 0q 0f 0s 0p], JST PH 1.1 [0c 0q 0f 0s 3p], Game Link port 1.1 [0c 0q 0f 0s 0p], UEXT 1.0 [127c 0q 0f 0s 2p], TNC 1.0 [0c 0q 0f 0s 0p], DB-60 1.0 [0c 0q 0f 0s 0p], SMB 1.0* [0c 0q 0f 0s 0p], EPS12V 1.0 [0c 0q 0f 0s 5p], MMJ 1.0 [0c 0q 0f 0s 0p], TERA 1.0 [641c 0q 1f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
