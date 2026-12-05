# Scoring: computer-port (Name a computer port or connector)

111 answers (Bit Flip and Works on my machine left out); 15 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 9 (8%) | 9 | 0 |
| npe | 20 (18%) | 20 | 0 |
| leak | 7 (6%) | 7 | 0 |
| race | 10 (9%) | 10 | 0 |
| heisenbug | 65 (59%) | 65 | 0 |

Same tier as today: 111/111 (100%).

## Off-by-one (9)

USB 6.6 [33118c 0q 0f 0s], serial port 6.0* [4471c 12643q 0f 0s], parallel port 6.0* [2646c 206q 0f 0s], HDMI 5.8 [27686c 2757q 0f 0s], USB Type-C 5.2 [0c 420q 0f 0s], VGA 5.0* [6895c 0q 0f 0s], Thunderbolt 5.0* [0c 0q 2f 0s], Micro-USB 5.0 [0c 0q 0f 0s], Lightning 4.5 [11386c 0q 0f 0s]

## Null pointer exception (20)

DisplayPort 4.0 [22502c 645q 0f 0s], phone connector 4.0* [8116c 103q 0f 0s], DVI 4.0* [7023c 0q 0f 0s], Mini-USB 4.0* [0c 0q 0f 0s], SATA 3.2 [13945c 2311q 0f 0s], PS/2 3.0 [5060c 0q 0f 0s], modular connector 3.0* [4667c 143q 0f 0s], FireWire 2.9 [10626c 184q 0f 0s], coaxial power connector 2.8 [2695c 11q 0f 0s], Mini DisplayPort 2.8 [2858c 99q 0f 0s], DB-25 2.6 [0c 0q 0f 0s], Micro HDMI 2.6 [0c 0q 0f 0s], RJ-11 2.5 [0c 21q 0f 0s], MagSafe 2.5 [5422c 8q 0f 0s], RCA 2.2 [8568c 0q 0f 0s], Molex connector 2.1 [2910c 18q 0f 0s], S-Video 2.1 [7394c 27q 0f 0s], eSATA 2.1 [1866c 176q 0f 0s], Mini-DIN connector 2.0* [1497c 0q 0f 0s], USB Type-B 2.0* [0c 0q 0f 0s]

## Memory leak (7)

D-subminiature 1.8 [5750c 0q 0f 0s], BNC connector 1.6 [5884c 0q 0f 0s], XLR 1.3 [6270c 0q 0f 0s], 12VHPWR 1.2 [5212c 0q 0f 0s], registered jack 1.0* [5538c 0q 0f 0s], SCART 1.0 [5122c 0q 0f 0s], Schuko 0.5 [6528c 0q 0f 0s]

## Race condition (10)

DIN connector 2.0 [3404c 0q 0f 0s], Parallel ATA 1.9 [4673c 0q 0f 0s], F connector 1.7 [1857c 0q 0f 0s], TOSLINK 1.6 [3975c 0q 0f 0s], JST connector 1.3 [3652c 0q 0f 0s], banana connector 1.1 [2005c 0q 0f 0s], SMA connector 0.9 [3824c 0q 0f 0s], U.2 0.7 [1851c 0q 0f 0s], N connector 0.7 [1545c 0q 0f 0s], PL-259 0.3 [3458c 0q 0f 0s]

## Heisenbug (65)

ATX 24-pin 1.9 [0c 0q 0f 0s], Apple 30-pin dock connector 1.9 [0c 0q 0f 0s], SCSI connector 1.9 [1129c 0q 0f 0s], Mini-VGA 1.9 [397c 0q 0f 0s], Centronics 1.7 [363c 0q 0f 0s], IEC C13 1.6 [0c 0q 0f 0s], edge connector 1.6 [368c 0q 0f 0s], Berg connector 1.6 [633c 0q 0f 0s], game port 1.6 [1446c 0q 0f 0s], LC connector 1.5 [0c 0q 0f 0s], Mini-DVI 1.5 [547c 7q 0f 0s], DIN-5 1.4 [0c 0q 0f 0s], RJ-12 1.3 [0c 0q 0f 0s], SC connector 1.3 [0c 0q 0f 0s], ST connector 1.3 [0c 0q 0f 0s], data link connector 1.3 [444c 0q 0f 0s], micro ribbon connector 1.2 [411c 0q 0f 0s], Micro-DVI 1.2 [292c 0q 0f 0s], Surface Connect 1.2 [0c 0q 0f 0s], ADB 1.2 [0c 0q 0f 0s], Mini SAS 1.1 [0c 0q 0f 0s], SMB connector 1.1 [638c 0q 0f 0s], EtherCON 1.1 [255c 0q 0f 0s], IEC C14 1.1 [0c 0q 0f 0s], UEXT 1.0 [127c 0q 0f 0s], Nokia Pop-Port 1.0 [239c 0q 0f 0s], DMS-59 0.9 [609c 0q 0f 0s], CCJ connector 0.9 [76c 0q 0f 0s], Apple Display Connector 0.9 [584c 0q 0f 0s], Edison plug 0.8 [0c 0q 0f 0s], DD-50 0.8 [0c 0q 0f 0s], Hirose U.FL 0.8 [1142c 0q 0f 0s], Mini-TOSLINK 0.8 [0c 0q 0f 0s], RJ-48 0.8 [0c 0q 0f 0s], SATA Express 0.8 [927c 0q 0f 0s], Winchester connector 0.8 [0c 0q 0f 0s], VESA Digital Flat Panel 0.8 [186c 0q 0f 0s], TNC connector 0.8 [867c 0q 0f 0s], Mobile High-Definition Link 0.7 [1019c 0q 0f 0s], Microdot connector 0.7 [102c 0q 0f 0s], HD-68 0.7 [0c 0q 0f 0s], LEMO 0.7 [565c 0q 0f 0s], Amphenol connector 0.7 [234c 0q 0f 0s], DB13W3 0.6 [489c 0q 0f 0s], Commodore serial bus port 0.6 [0c 0q 0f 0s], MCX connector 0.6 [573c 0q 0f 0s], MMCX connector 0.5 [895c 0q 0f 0s], HDI-45 connector 0.5 [80c 0q 0f 0s], VESA Enhanced Video Connector 0.5 [178c 0q 0f 0s], GPIB (IEEE-488) 0.5 [0c 0q 0f 0s], Amiga video connector 0.5 [212c 0q 0f 0s], Pmod Interface 0.5 [946c 0q 0f 0s], Speakon connector 0.5 [1157c 0q 0f 0s], very-high-density cable interconnect 0.5 [206c 0q 0f 0s], CXP 0.4 [102c 0q 0f 0s], DIN 41612 0.4 [460c 0q 0f 0s], Belling-Lee connector 0.3 [867c 0q 0f 0s], Attachment Unit Interface 0.3 [471c 0q 0f 0s], SHV connector 0.3 [302c 0q 0f 0s], SFF-8482 0.3 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
