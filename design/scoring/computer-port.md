# Scoring: computer-port (Name a computer port or connector)

111 answers (Bit Flip and Works on my machine left out); 15 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 9 (8%) | 9 | 0 |
| npe | 20 (18%) | 20 | 0 |
| leak | 7 (6%) | 7 | 0 |
| race | 14 (13%) | 10 | 0 |
| heisenbug | 61 (55%) | 65 | 0 |

Same tier as today: 107/111 (96%).

## Off-by-one (9)

USB 6.6 [33118c 0q 0f 0s 510p], serial port 6.0* [4471c 12643q 0f 0s 0p], parallel port 6.0* [2646c 206q 0f 0s 0p], HDMI 5.8 [27686c 2757q 0f 0s 2068p], USB Type-C 5.2 [0c 420q 0f 0s 2786p], VGA 5.0* [6895c 0q 0f 0s 20p], Thunderbolt 5.0* [0c 0q 2f 0s 51p], Micro-USB 5.0 [0c 0q 0f 0s 170p], Lightning 4.5 [11386c 0q 0f 0s 0p]

## Null pointer exception (20)

DisplayPort 4.0 [22502c 645q 0f 0s 447p], phone connector 4.0* [8116c 103q 0f 0s 0p], DVI 4.0* [7023c 0q 0f 0s 15p], Mini-USB 4.0* [0c 0q 0f 0s 40p], SATA 3.2 [13945c 2311q 0f 0s 17p], PS/2 3.0 [5060c 0q 0f 0s 241p], modular connector 3.0* [4667c 143q 0f 0s 222p], FireWire 2.9 [10626c 184q 0f 0s 189p], coaxial power connector 2.8 [2695c 11q 0f 0s 0p], Mini DisplayPort 2.8 [2858c 99q 0f 0s 8p], DB-25 2.6 [0c 0q 0f 0s 21p], Micro HDMI 2.6 [0c 0q 0f 0s 24p], RJ-11 2.5 [0c 21q 0f 0s 34p], MagSafe 2.5 [5422c 8q 0f 0s 340p], RCA 2.2 [8568c 0q 0f 0s 4p], Molex connector 2.1 [2910c 18q 0f 0s 42p], S-Video 2.1 [7394c 27q 0f 0s 0p], eSATA 2.1 [1866c 176q 0f 0s 11p], Mini-DIN connector 2.0* [1497c 0q 0f 0s 7p], USB Type-B 2.0* [0c 0q 0f 0s 24p]

## Memory leak (7)

D-subminiature 1.8 [5750c 0q 0f 0s 0p], BNC connector 1.6 [5884c 0q 0f 0s 2p], XLR 1.3 [6270c 0q 0f 0s 2p], 12VHPWR 1.2 [5212c 0q 0f 0s 49p], registered jack 1.0* [5538c 0q 0f 0s 0p], SCART 1.0 [5122c 0q 0f 0s 0p], Schuko 0.5 [6528c 0q 0f 0s 40p]

## Race condition (14)

DIN connector 2.0 [3404c 0q 0f 0s 0p], Parallel ATA 1.9 [4673c 0q 0f 0s 7p], F connector 1.7 [1857c 0q 0f 0s 0p], Centronics 1.7 [363c 0q 0f 0s 18p], edge connector 1.6 [368c 0q 0f 0s 21p], TOSLINK 1.6 [3975c 0q 0f 0s 59p], game port 1.6 [1446c 0q 0f 0s 23p], JST connector 1.3 [3652c 0q 0f 0s 4p], banana connector 1.1 [2005c 0q 0f 0s 0p], SMA connector 0.9 [3824c 0q 0f 0s 0p], U.2 0.7 [1851c 0q 0f 0s 1p], N connector 0.7 [1545c 0q 0f 0s 0p], GPIB (IEEE-488) 0.5 [0c 0q 0f 0s 33p], PL-259 0.3 [3458c 0q 0f 0s 1p]

## Heisenbug (61)

ATX 24-pin 1.9 [0c 0q 0f 0s 0p], Apple 30-pin dock connector 1.9 [0c 0q 0f 0s 3p], SCSI connector 1.9 [1129c 0q 0f 0s 2p], Mini-VGA 1.9 [397c 0q 0f 0s 1p], IEC C13 1.6 [0c 0q 0f 0s 4p], Berg connector 1.6 [633c 0q 0f 0s 0p], LC connector 1.5 [0c 0q 0f 0s 4p], Mini-DVI 1.5 [547c 7q 0f 0s 1p], DIN-5 1.4 [0c 0q 0f 0s 1p], RJ-12 1.3 [0c 0q 0f 0s 4p], SC connector 1.3 [0c 0q 0f 0s 1p], ST connector 1.3 [0c 0q 0f 0s 0p], data link connector 1.3 [444c 0q 0f 0s 15p], micro ribbon connector 1.2 [411c 0q 0f 0s 0p], Micro-DVI 1.2 [292c 0q 0f 0s 1p], Surface Connect 1.2 [0c 0q 0f 0s 0p], ADB 1.2 [0c 0q 0f 0s 8p], Mini SAS 1.1 [0c 0q 0f 0s 4p], SMB connector 1.1 [638c 0q 0f 0s 0p], EtherCON 1.1 [255c 0q 0f 0s 3p], IEC C14 1.1 [0c 0q 0f 0s 2p], UEXT 1.0 [127c 0q 0f 0s 2p], Nokia Pop-Port 1.0 [239c 0q 0f 0s 0p], DMS-59 0.9 [609c 0q 0f 0s 1p], CCJ connector 0.9 [76c 0q 0f 0s 0p], Apple Display Connector 0.9 [584c 0q 0f 0s 0p], Edison plug 0.8 [0c 0q 0f 0s 3p], DD-50 0.8 [0c 0q 0f 0s 3p], Hirose U.FL 0.8 [1142c 0q 0f 0s 8p], Mini-TOSLINK 0.8 [0c 0q 0f 0s 5p], RJ-48 0.8 [0c 0q 0f 0s 1p], SATA Express 0.8 [927c 0q 0f 0s 1p], Winchester connector 0.8 [0c 0q 0f 0s 0p], VESA Digital Flat Panel 0.8 [186c 0q 0f 0s 0p], TNC connector 0.8 [867c 0q 0f 0s 0p], Mobile High-Definition Link 0.7 [1019c 0q 0f 0s 0p], Microdot connector 0.7 [102c 0q 0f 0s 0p], HD-68 0.7 [0c 0q 0f 0s 2p], LEMO 0.7 [565c 0q 0f 0s 0p], Amphenol connector 0.7 [234c 0q 0f 0s 11p], DB13W3 0.6 [489c 0q 0f 0s 8p], Commodore serial bus port 0.6 [0c 0q 0f 0s 0p], MCX connector 0.6 [573c 0q 0f 0s 0p], MMCX connector 0.5 [895c 0q 0f 0s 3p], HDI-45 connector 0.5 [80c 0q 0f 0s 2p], VESA Enhanced Video Connector 0.5 [178c 0q 0f 0s 0p], Amiga video connector 0.5 [212c 0q 0f 0s 0p], Pmod Interface 0.5 [946c 0q 0f 0s 6p], Speakon connector 0.5 [1157c 0q 0f 0s 1p], very-high-density cable interconnect 0.5 [206c 0q 0f 0s 1p], CXP 0.4 [102c 0q 0f 0s 0p], DIN 41612 0.4 [460c 0q 0f 0s 0p], Belling-Lee connector 0.3 [867c 0q 0f 0s 0p], Attachment Unit Interface 0.3 [471c 0q 0f 0s 0p], SHV connector 0.3 [302c 0q 0f 0s 0p], SFF-8482 0.3 [0c 0q 0f 0s 2p], concentric twinax connector 0.3 [61c 0q 0f 0s 0p], D-Terminal 0.0* [730c 0q 0f 0s 0p], EAD socket 0.0* [110c 0q 0f 0s 0p], HDCI 0.0* [54c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
