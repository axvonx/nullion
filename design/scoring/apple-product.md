# Scoring: apple-product (Name an Apple product that isn't a Mac)

172 answers (Bit Flip and Works on my machine left out); 46 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (5%) | 3 | 0 |
| npe | 27 (16%) | 48 | 0 |
| leak | 33 (19%) | 32 | 0 |
| race | 17 (10%) | 18 | 0 |
| heisenbug | 87 (51%) | 71 | 0 |

Same tier as today: 101/172 (59%).

## Off-by-one (8)

iPhone 6.6 [85462c 221841q 0f 0s 0p], iPad 6.2 [32337c 34985q 0f 0s 0p], iPod 6.0* [48099c 717q 0f 0s 0p], AirPods 5.4 [16053c 32q 0f 0s 0p], Apple Watch 5.2 [28012c 2404q 0f 0s 0p], iPhone 12 5.1 [19173c 8q 0f 0s 0p], iPhone 14 Pro 5.1 [17708c 0q 0f 0s 0p], AirPods Pro 4.4 [13651c 0q 0f 0s 0p]

## Null pointer exception (27)

Apple TV 4.4 [42751c 610q 0f 0s 0p], Apple II 4.0* [16584c 289q 0f 0s 0p], Apple Vision Pro 4.0* [8127c 32q 0f 0s 0p], iPhone X 3.0* [20290c 639q 0f 0s 0p], iPad mini 3.0* [19998c 77q 0f 0s 0p], iPad Pro 3.0* [16423c 0q 0f 0s 0p], iPod touch 3.0* [16157c 575q 0f 0s 0p], iPad Air 3.0* [10105c 0q 0f 0s 0p], Apple Pencil 3.0* [5073c 31q 0f 0s 0p], Magic Mouse 3.0* [3595c 68q 0f 0s 0p], HomePod 2.9 [7901c 6q 0f 0s 0p], Apple Watch Ultra 2.8 [4685c 0q 0f 0s 0p], MagSafe charger 2.7 [5422c 8q 0f 0s 0p], HomePod mini 2.6 [5180c 0q 0f 0s 0p], iPod nano 2.5 [17294c 587q 59f 0s 0p], AirPort Extreme 2.3 [2918c 80q 0f 0s 0p], Apple Wireless Keyboard 2.2 [1170c 0q 0f 0s 0p], AirPort 2.2 [2387c 0q 0f 0s 0p], AirPort Express 2.1 [2168c 41q 0f 0s 0p], Apple Studio Display 2.1 [2409c 0q 0f 0s 0p], iPod shuffle 2.1 [10565c 0q 2f 0s 0p], iPhone 4 2.0* [20366c 303q 0f 0s 0p], iPhone SE 2.0* [12574c 8q 0f 0s 0p], AirTag 2.0* [7303c 5q 0f 0s 0p], AirPods Max 2.0* [5074c 0q 0f 0s 0p], AirPort Time Capsule 2.0 [3484c 60q 1f 0s 0p], Magic Keyboard 2.0* [0c 0q 0f 0s 0p]

## Memory leak (33)

iPod mini 1.9 [6254c 0q 0f 0s 0p], Siri Remote 1.9 [2088c 39q 0f 0s 0p], Newton MessagePad 1.4 [6199c 0q 1f 0s 0p], iSight 1.4 [866c 52q 0f 0s 0p], iPhone 16e 1.1 [19646c 0q 0f 0s 0p], Apple I 1.1 [13354c 0q 0f 0s 0p], iPhone 17 Pro 1.0* [33803c 0q 0f 0s 0p], iPhone 13 1.0* [30902c 0q 0f 0s 0p], iPhone 17 1.0* [29763c 0q 0f 0s 0p], iPhone 15 1.0* [27810c 0q 0f 0s 0p], iPhone 16 1.0* [24884c 0q 0f 0s 0p], iPhone 14 1.0* [24587c 0q 0f 0s 0p], iPhone 15 Pro 1.0* [21152c 0q 0f 0s 0p], iPhone 11 1.0* [21071c 16q 0f 0s 0p], iPhone XR 1.0* [18289c 18q 0f 0s 0p], iPhone 6 1.0* [18258c 347q 0f 0s 0p], iPhone 16 Pro 1.0* [18038c 0q 0f 0s 0p], iPhone 7 1.0* [16969c 0q 0f 0s 0p], iPhone 8 1.0* [16919c 13q 0f 0s 0p], iPhone 13 Pro 1.0* [15839c 0q 0f 0s 0p], iPhone XS 1.0* [14865c 15q 0f 0s 0p], iPhone 5 1.0* [14315c 623q 0f 0s 0p], iPhone 3GS 1.0* [12875c 81q 0f 0s 0p], iPhone 5s 1.0* [12474c 0q 0f 0s 0p], iPhone 6s 1.0* [12132c 0q 0f 0s 0p], iPhone 12 Pro 1.0* [11059c 0q 0f 0s 0p], iPhone 11 Pro 1.0* [10044c 0q 0f 0s 0p], iPad 2 1.0* [4259c 189q 0f 0s 0p], AppleVision 0.7 [0c 212q 0f 0s 0p], iPhone Air 0.6 [21956c 0q 0f 0s 0p], Lisa 0.6 [11014c 0q 0f 0s 0p], Pippin 0.3 [7078c 0q 0f 0s 0p], iPad Air 2 0.0* [7334c 0q 0f 0s 0p]

## Race condition (17)

Pro Display XDR 2.0 [2043c 0q 0f 0s 0p], Apple Thunderbolt Display 2.0 [2601c 0q 0f 0s 0p], iPad mini 4 1.9 [3870c 0q 0f 0s 0p], iPad mini 2 1.9 [3425c 0q 0f 0s 0p], Apple Cinema Display 1.7 [3975c 0q 0f 0s 0p], iPad mini 3 1.4 [1598c 0q 0f 0s 0p], Apple II Plus 1.2 [2242c 0q 0f 0s 0p], Apple IIe 1.2 [4186c 0q 0f 0s 0p], AirPower 1.0 [2548c 0q 0f 0s 0p], EarPods 1.0* [2075c 0q 0f 0s 0p], Magic Trackpad 1.0* [2021c 28q 0f 0s 0p], Apple Watch SE 1.0* [1954c 0q 0f 0s 0p], Apple IIc 0.9 [2755c 0q 0f 0s 0p], Apple IIGS 0.7 [3868c 0q 0f 0s 0p], Apple Network Server 0.5 [2727c 0q 0f 0s 0p], Apple III 0.4 [4472c 0q 0f 0s 0p], iPhone Bluetooth Headset 0.0* [3803c 0q 0f 0s 0p]

## Heisenbug (87)

Smart Keyboard 1.9 [0c 0q 0f 0s 0p], Apple Mighty Mouse 1.9 [1193c 6q 0f 0s 0p], Magic Keyboard for iPad 1.7 [0c 0q 0f 0s 0p], LED Cinema Display 1.6 [0c 0q 0f 0s 0p], Studio Display XDR 1.6 [0c 0q 0f 0s 0p], USB SuperDrive 1.5 [1122c 0q 0f 0s 0p], Apple Remote 1.5 [1261c 6q 0f 0s 0p], Apple Pencil Pro 1.5 [0c 0q 0f 0s 0p], LaserWriter 1.3 [1084c 0q 0f 0s 0p], iPhone 12 mini 1.0* [0c 0q 0f 0s 0p], iPhone 13 mini 1.0* [0c 0q 0f 0s 0p], Apple Keyboard 1.0* [0c 0q 0f 0s 0p], ImageWriter 1.0 [666c 0q 4f 0s 0p], Apple Battery Charger 0.9 [167c 0q 0f 0s 0p], Apple Pro Speakers 0.9 [0c 0q 0f 0s 0p], iPod Socks 0.9 [502c 0q 0f 0s 0p], Apple Monitor II 0.9 [258c 0q 0f 0s 0p], Apple Color Printer 0.9 [0c 0q 0f 0s 0p], LaserWriter Pro 0.8 [0c 0q 0f 0s 0p], iPod Hi-Fi 0.8 [0c 0q 0f 0s 0p], MagSafe Duo Charger 0.8 [0c 0q 0f 0s 0p], Power Cube 0.8 [0c 0q 0f 0s 0p], Personal LaserWriter 0.8 [0c 0q 0f 0s 0p], Apple OneScanner 0.8 [51c 0q 0f 0s 0p], Disk II 0.7 [1255c 0q 0f 0s 0p], Apple USB Modem 0.7 [104c 0q 0f 0s 0p], Apple Scanner 0.7 [79c 0q 0f 0s 0p], Apple Dot Matrix Printer 0.7 [132c 0q 0f 0s 0p], Color LaserWriter 0.7 [53c 0q 0f 0s 0p], AppleCD 0.7 [148c 0q 0f 0s 0p], StyleWriter 0.7 [322c 0q 6f 14s 0p], Apple 3.5 Drive 0.7 [0c 0q 0f 0s 0p], Apple 5.25 Drive 0.7 [0c 0q 0f 0s 0p], LaserWriter Plus 0.7 [0c 0q 0f 0s 0p], Apple Monitor III 0.7 [273c 0q 0f 0s 0p], Apple Mouse IIc 0.7 [0c 0q 0f 0s 0p], Macintosh Numeric Keypad 0.6 [0c 0q 0f 0s 0p], Apple Monochrome Monitor 0.6 [0c 0q 0f 0s 0p], Apple IIc Plus 0.6 [1369c 0q 0f 0s 0p], Apple Modem 0.6 [0c 0q 0f 0s 0p], LaserWriter IIg 0.6 [0c 0q 0f 0s 0p], AppleFax Modem 0.5 [0c 0q 0f 0s 0p], LaserWriter Select 0.5 [0c 0q 0f 0s 0p], iPod Radio Remote 0.5 [0c 0q 0f 0s 0p], Apple Multiple Scan Display 0.5 [0c 0q 0f 0s 0p], LaserWriter 16/600 PS 0.5 [0c 0q 0f 0s 0p], AppleDesign Powered Speakers 0.5 [0c 0q 0f 0s 0p], Apple PC 5.25 Drive 0.5 [0c 0q 0f 0s 0p], Apple Daisy Wheel Printer 0.5 [134c 0q 0f 0s 0p], AppleColor RGB Monitor 0.5 [0c 0q 0f 0s 0p], Apple FDHD SuperDrive 0.5 [0c 0q 0f 0s 0p], Macintosh External Disk Drive 0.5 [583c 0q 0f 0s 0p], ImageWriter II 0.5 [0c 0q 0f 0s 0p], Apple ColorMonitor IIe 0.5 [0c 0q 0f 0s 0p], Hard Disk 20 0.4 [262c 0q 0f 0s 0p], Apple Scribe Printer 0.4 [0c 0q 0f 0s 0p], PowerCD 0.4 [380c 0q 0f 0s 0p], Apple Silentype 0.4 [251c 0q 0f 0s 0p], Xserve RAID 0.4 [230c 0q 0f 0s 0p], Apple High-Resolution Monochrome Display 0.4 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
