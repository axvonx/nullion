# Scoring: single-board-computer (Name a single-board computer)

84 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 5 | 0 |
| npe | 17 (20%) | 20 | 0 |
| leak | 12 (14%) | 14 | 0 |
| race | 1 (1%) | 22 | 0 |
| heisenbug | 51 (61%) | 23 | 0 |

Same tier as today: 40/84 (48%).

## Off-by-one (3)

Raspberry Pi 5.6 [0c 21212q 3f 0s 0p], Raspberry Pi 3 5.2 [0c 4103q 0f 0s 0p], Raspberry Pi 4 5.1 [0c 1389q 0f 0s 0p]

## Null pointer exception (17)

Raspberry Pi 5 4.4 [0c 6q 0f 0s 0p], Arduino 4.0* [0c 19581q 25f 0s 0p], Raspberry Pi 2 4.0 [0c 1233q 0f 0s 0p], Arduino Uno 3.0* [0c 2248q 0f 0s 0p], Raspberry Pi Zero 3.0* [0c 220q 0f 0s 0p], Raspberry Pi Pico 3.0* [0c 629q 0f 0s 0p], Raspberry Pi 400 2.9 [0c 0q 0f 0s 0p], Raspberry Pi Pico W 2.7 [0c 0q 0f 0s 0p], micro:bit 2.7 [0c 183q 0f 0s 0p], Arduino Nano 2.4 [0c 587q 59f 0s 0p], BeagleBone Black 2.4 [0c 1477q 0f 0s 0p], BeagleBone 2.1 [0c 55q 0f 0s 0p], Arduino Mega 2.1 [0c 0q 0f 0s 0p], Nvidia Jetson 2.1 [0c 399q 0f 0s 0p], Jetson Nano 2.1 [0c 289q 0f 0s 0p], Raspberry Pi Zero W 2.0* [0c 0q 0f 0s 0p], Raspberry Pi Zero 2 W 2.0* [0c 0q 0f 0s 0p]

## Memory leak (12)

Nano Pi 2.0 [0c 37q 0f 0s 0p], BeagleBoard 1.9 [0c 449q 0f 0s 0p], NodeMCU 1.9 [0c 986q 0f 0s 0p], ODROID 1.9 [0c 137q 0f 0s 0p], Orange Pi 1.8 [0c 107q 0f 0s 0p], Banana Pi 1.4 [0c 53q 0f 0s 0p], Intel Edison 1.3 [0c 221q 0f 0s 0p], Intel Galileo 1.1 [0c 112q 0f 0s 0p], PandaBoard 1.0 [0c 52q 0f 0s 0p], Gumstix 0.8 [0c 37q 0f 0s 0p], Red Pitaya 0.6 [294c 31q 0f 0s 0p], IOIO 0.5 [0c 46q 0f 0s 0p]

## Race condition (1)

Cubieboard 1.2 [0c 13q 0f 0s 0p]

## Heisenbug (51)

Altair 8800 1.7 [0c 0q 0f 0s 0p], Apple I 1.7 [0c 0q 0f 0s 0p], Tinker Board 1.6 [0c 0q 0f 0s 0p], CuBox 1.2 [0c 0q 0f 0s 0p], LattePanda 1.2 [0c 0q 0f 0s 0p], OLinuXino 1.2 [0c 0q 0f 0s 0p], Arduboy 1.1 [0c 0q 0f 0s 0p], CHIP 1.1 [633c 0q 0f 0s 0p], Jetson TK1 1.0 [0c 0q 0f 0s 0p], Fit-PC 1.0 [0c 4q 0f 0s 0p], Calliope mini 0.8 [0c 0q 0f 0s 0p], GuruPlug 0.8 [0c 0q 0f 0s 0p], SheevaPlug 0.8 [0c 9q 0f 0s 0p], KIM-1 0.8 [0c 0q 0f 0s 0p], DreamPlug 0.8 [0c 0q 0f 0s 0p], HiFive Unleashed 0.8 [0c 0q 0f 0s 0p], Patinho Feio 0.7 [0c 0q 0f 0s 0p], Fit-PC3 0.7 [0c 0q 0f 0s 0p], VoCore 0.7 [0c 2q 0f 0s 0p], COSMAC Elf 0.7 [0c 0q 0f 0s 0p], Trim-Slice 0.6 [0c 0q 0f 0s 0p], Nascom 0.5 [0c 0q 0f 0s 0p], MK14 0.5 [0c 0q 0f 0s 0p], Imagination Creator 0.5 [0c 0q 0f 0s 0p], TEC-1 0.5 [0c 0q 0f 0s 0p], MYCRO-1 0.5 [0c 0q 0f 0s 0p], NE-Z80 0.5 [0c 0q 0f 0s 0p], Arndale Board 0.5 [0c 0q 0f 0s 0p], Utilite 0.5 [0c 0q 0f 0s 0p], AVR Butterfly 0.5 [0c 0q 0f 0s 0p], Microprofessor II 0.4 [0c 0q 0f 0s 0p], AIM-65 0.4 [0c 0q 0f 0s 0p], Elektor Junior Computer 0.4 [0c 0q 0f 0s 0p], PMI-80 0.4 [0c 0q 0f 0s 0p], Tangerine Microtan 65 0.4 [0c 0q 0f 0s 0p], Snowball 0.4 [12c 0q 0f 0s 0p], IGEPv2 0.4 [0c 0q 0f 0s 0p], Acorn System 1 0.4 [0c 0q 0f 0s 0p], Newbear 77-68 0.4 [0c 0q 0f 0s 0p], SYM-1 0.3 [0c 0q 0f 0s 0p], TK-80 0.3 [0c 0q 0f 0s 0p], Ferguson Big Board 0.3 [0c 0q 0f 0s 0p], Rascal 0.3 [0c 0q 2f 0s 0p], Explorer/85 0.3 [0c 0q 0f 0s 0p], Micro-Professor MPF-I 0.3 [0c 0q 0f 0s 0p], Compukit UK101 0.3 [0c 0q 0f 0s 0p], ELF II 0.3 [0c 0q 0f 0s 0p], Cotton Candy 0.3 [25c 0q 0f 0s 0p], MEK6800D2 0.3 [0c 0q 0f 0s 0p], Motorola 68000 Educational Computer Board 0.2 [0c 0q 0f 0s 0p], LC80 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
