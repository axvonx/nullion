# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Apple.

## apple-product

177 candidates; 137 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Apple Vision Pro | 0 | 25 | 49 | 0.80 | npe | counts | npe | — |
| Apple II | 36 | 2154 | 1778 | 0.80 | npe | counts | leak | — |
| Apple Watch | 0 | 44 | 42 | 0.78 | npe | counts | off-by-one | — |
| iPhone | 0 | 21 | 58 | 0.78 | npe | counts | off-by-one | — |
| Apple ProFile ⚠ counts said npe | 0 | 10 | 38 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| iPad ⚠ counts said leak | 0 | 10 | 11 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| Newton MessagePad | 0 | 3 | 16 | 0.46 | leak | counts | leak | — |
| AirTag | 0 | 4 | 9 | 0.43 | leak | judge | leak | — |
| Apple II Plus | 0 | 16 | 1 | 0.42 | leak | counts | race | — |
| Apple IIe | 0 | 5 | 0 | 0.22 | race | judge | race | — |
| Apple Pencil | 0 | 1 | 2 | 0.20 | npe | judge | npe | — |
| iPhone 14 | 0 | 1 | 2 | 0.20 | npe | judge | npe | — |
| iPhone 14 Pro | 0 | 1 | 2 | 0.20 | npe | judge | npe | — |
| HomePod | 0 | 0 | 4 | 0.16 | npe | judge | npe | — |
| iPad Pro | 0 | 1 | 1 | 0.16 | npe | judge | npe | — |
| iPod | 0 | 2 | 0 | 0.13 | off-by-one | judge | off-by-one | — |
| Lisa | 0 | 2 | 0 | 0.13 | race | judge | race | — |
| AirPods | 0 | 0 | 2 | 0.11 | off-by-one | judge | off-by-one | — |
| iPhone X | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| Apple Watch Ultra | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| Apple TV | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| AirPort | 0 | 0 | 2 | 0.11 | leak | judge | leak | — |
| iPhone 7 | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| iPhone 8 | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| iPhone 13 | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| iPhone 15 | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| iPhone 15 Pro | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| iPhone 17 | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| iPhone 17 Pro | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| iPad mini | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| iPhone SE | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| HomePod mini | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| Apple Remote | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| iPhone 3GS | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| iPhone 5s | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| iPhone 6 | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| iPhone 6s | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| iPhone XR | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| iPhone 11 | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| iPhone 11 Pro | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| iPhone 13 mini | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| iPad Air ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPod nano ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPod shuffle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPod touch ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPod mini ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPhone Air ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple Watch SE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AirPods Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AirPods Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EarPods ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AirPower ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MagSafe charger ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Magic Mouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Magic Keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Magic Trackpad ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Smart Keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Siri Remote ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iPod Hi-Fi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AirPort Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AirPort Extreme ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AirPort Time Capsule ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple I ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple IIc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple IIc Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple IIGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple IIe Card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple III ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pippin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QuickTake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iSight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple Interactive Television Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Network Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LaserWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Color LaserWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ImageWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StyleWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Silentype ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Daisy Wheel Printer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Dot Matrix Printer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple 410 Color Plotter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disk II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hard Disk 20 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Tape Backup 40SC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AppleCD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PowerCD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macintosh External Disk Drive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Scanner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple OneScanner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple USB Modem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Battery Charger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple Monitor II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Monitor III ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple AudioVision 14 Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Cinema Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple Studio Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple Thunderbolt Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pro Display XDR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iPad 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPhone 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPhone 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPhone XS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iPhone 12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPhone 12 mini ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iPhone 12 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPhone 13 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPhone 16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPhone 16 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPhone 16e ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Magic Keyboard for iPad ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple Mighty Mouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple Wireless Keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MagSafe Duo Charger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iPod Radio Remote ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iPod In-Ear Headphones ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iPhone Bluetooth Headset ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple Pro Speakers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AppleDesign Powered Speakers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Studio Display XDR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LED Cinema Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AppleVision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Multiple Scan Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Macintosh Portrait Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Two Page Monochrome Monitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AppleColor RGB Monitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple II EuroPlus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple II J-Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LaserWriter Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LaserWriter Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Personal LaserWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ImageWriter II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Color StyleWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Scribe Printer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Color Printer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disk III ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disk IIc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple UniDisk 3.5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple FDHD SuperDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USB SuperDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple Mouse IIc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Modem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AppleFax Modem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple LocalTalk Connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eMate 300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple FileWare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Performa Plus Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xserve RAID ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple 80-Column Text Card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DOS Compatibility Card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nike+iPod ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iPod Socks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Power Cube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iPad Air 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iPad mini 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iPad mini 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iPad mini 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple Pencil Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple Color Plus 14 Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple High-Resolution Monochrome Display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AppleColor Composite Monitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AppleColor High-Resolution RGB Monitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Monochrome Monitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple ColorMonitor IIe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple ColorMonitor IIc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple IIe Platinum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple IIc Memory Expansion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LaserWriter IIg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LaserWriter Select ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LaserWriter 16/600 PS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple 3.5 Drive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple 5.25 Drive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple PC 5.25 Drive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macintosh Numeric Keypad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Xserve ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Polishing Cloth | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Apple HomeView ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): iPad (counts said leak, now off-by-one), Apple ProFile (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 02:16 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/apple-product.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Polishing Cloth; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/apple-product.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 256, pass B kept 272 of 3266 harvested lines |
| obvious coverage | PASS | 35/35 obvious answers accepted |
| head recall | PASS | head 38/44 well-known probe answers playable (86%, bar 80% for claude-sonnet-5-5); all depths 78/91 (86%); 0 Inbox-only, 13 added to the Inbox; misses: iPod Photo, iPod U2 Special Edition, Apple TV 4K, Apple III Plus, Apple Newton MessagePad 2000, Apple USB Mouse, Apple Pro Mouse, Apple Extended Keyboard, Apple Adjustable Keyboard, Apple Desktop Bus Mouse, AppleCD 300, AirPort Card ... (design/recall/apple-product-probe.md) |
| link coverage | PASS | 76/173 answers have an article (76 found now) (44%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 173 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 48 | 48 |
| Memory leak | 32 | 32 |
| Race condition | 18 | 18 |
| Heisenbug | 71 | 71 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 17.

Source gaps (report only, adopting a source is the owner's call): 13 listed answers the bank lacks; 22 proposed sources exist (design/source-audit/apple-product.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Polishing Cloth**: oddity: Apple's $19 Polishing Cloth (2021) became a meme, sold out for weeks, and came with an official device-compatibility list.
- **Works on my machine: none**: Nothing here passes all three tests: Newton, Lisa and iPod Hi-Fi are sincere answers for tech-literate players, and Pippin is a known failure that many players would type sincerely rather than as a signal.

Contenders:

- Bit Flip: iPod Socks: oddity: In 2004 Apple sold iPod Socks, a $29 pack of six brightly coloured knitted socks used as iPod cases, announced on stage by Steve Jobs.
- Bit Flip: Pippin: cautionary: The Apple Pippin, sold by Bandai from 1996, is reported to have sold only about 42,000 units and is often listed among the worst consoles ever made.
- Works on my machine: Pippin: Apple's failed Bandai game console is a known deep cut, but many Apple fans would type it sincerely, so it probably fails the sincere-answer test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## apple-product
_Name an Apple product that isn't a Mac_

Works on my machine:
- [ ] Pippin
- [ ] Newton MessagePad
- [ ] Lisa
- [ ] Newton
- [ ] iPhone 5c
- [ ] iPod shuffle
- [ ] Apple Watch Ultra
- [ ] Apple Newton
- [ ] iPod Hi-Fi
- [ ] Apple QuickTake
- [ ] other: 

Bit Flip:
- [ ] Apple Silentype
- [ ] Apple Interactive Television Box
- [ ] eMate 300
- [ ] AirPower
- [ ] iPod mini
- [ ] Thunderbolt Display
- [ ] iPhone 3GS
- [ ] Pippin
- [ ] QuickTake
- [ ] ImageWriter
- [ ] PowerCD
- [ ] Apple Network Server
- [ ] Polishing Cloth
- [ ] Apple Tape Backup 40SC
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 16 |
| harvest | done | 20 |
| filter | done | 58 |
| compare | done | 0 |
| escalate | done | 45 |
| merge | done | 39 |
| aliases | done | 25 |
| recall | done | 69 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): Nike+iPod, Apple IIc Memory Expansion, Xserve, Apple HomeView, Apple TV 4K, Apple III Plus, Newton MessagePad 2000, Apple USB Mouse, Apple Pro Mouse, Apple Extended Keyboard, Apple Adjustable Keyboard, Apple Desktop Bus Mouse, AppleCD 300, AirPort Card.
- Folded into an existing answer as an alias (2): iPod Photo -> iPod, iPod U2 Special Edition -> iPod.
- Rejected to design/inbox-rejected/apple-product.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:38 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (38): AirPods 4, AirPods Pro 2, AirPods Pro 3, Apple Extended Keyboard II, Apple Graphics Tablet, Apple II High-Speed SCSI Card, Apple II Memory Expansion Card, Apple II Mouse Card, Apple Language Card, Apple Paladin, Apple Pencil (USB-C), Apple Personal Modem, Apple Security Research Device, Apple Watch Series 10, Apple Watch Series 11, Apple Watch Ultra 3, Apple Design Keyboard, AppleVision 1710AV, Color StyleWriter 2400, Apple DuoDisk, Apple Extended 80-Column Text Card, Apple GeoPort Telecom Adapter, Apple ImageWriter LQ, Apple LaserWriter IINT, Apple LaserWriter Select 360, Lightning to 3.5 mm Headphone Jack Adapter, MagSafe Battery Pack, Magic Keyboard for iPad Pro, MessagePad 2000, MessagePad 2100, Smart Battery Case, Smart Cover, Smart Folio, Super Serial Card, USB-C Digital AV Multiport Adapter, W.A.L.T., iPad Camera Connection Kit, iPhone Leather Wallet.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/apple-product.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
