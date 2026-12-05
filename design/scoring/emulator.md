# Scoring: emulator (Name an emulator)

90 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 22 (24%) | 22 | 0 |
| leak | 3 (3%) | 3 | 0 |
| race | 17 (19%) | 17 | 0 |
| heisenbug | 46 (51%) | 46 | 0 |

Same tier as today: 90/90 (100%).

## Off-by-one (2)

DOSBox 4.2 [2784c 627q 39f 0s], Virtual PC 3.4 [1428c 468q 1f 0s]

## Null pointer exception (22)

QEMU 3.2 [6869c 4936q 55f 0s], Dolphin 3.2 [4114c 3q 30f 15919s], MAME 3.0 [3168c 0q 30f 0s], PCSX2 2.9 [3977c 0q 25f 16196s], PCSX 2.8 [0c 0q 1f 0s], Snes9x 2.8 [1320c 0q 25f 3411s], VisualBoyAdvance 2.7 [807c 0q 19f 3956s], ZSNES 2.7 [984c 0q 16f 278s], PPSSPP 2.6 [3477c 0q 27f 15028s], Project64 2.5 [881c 0q 3f 0s], mGBA 2.4 [0c 0q 28f 7647s], Bochs 2.3 [535c 161q 32f 1405s], Yuzu 2.2 [5371c 0q 4f 0s], Mupen64 2.2 [0c 0q 0f 0s], EPSXe 2.2 [869c 0q 7f 0s], PCem 2.2 [0c 0q 11f 0s], Ryujinx 2.1 [3505c 0q 6f 0s], Citra 2.1 [2716c 0q 3f 0s], RPCS3 2.0 [4338c 0q 13f 20553s], Mupen64Plus 2.0 [570c 0q 25f 1578s], FCEUX 2.0 [403c 0q 23f 1588s], ShadPS4 1.1 [3475c 0q 5f 34424s]^

## Memory leak (3)

Xenia 1.8 [0c 0q 3f 9879s], 86Box 1.5 [1046c 0q 16f 5041s], melonDS 1.4 [0c 0q 23f 5254s]

## Race condition (17)

DeSmuME 2.0 [0c 0q 23f 3706s], Atari800 1.9 [0c 0q 21f 434s], bsnes 1.8 [1406c 0q 6f 2027s], DOSBox-X 1.8 [0c 0q 22f 0s], VICE 1.8 [303c 0q 31f 0s], Nestopia 1.8 [553c 0q 23f 957s], Mednafen 1.8 [515c 0q 29f 0s], Bleem! 1.7 [2583c 0q 0f 0s], Stella 1.6 [254c 0q 26f 774s], FinalBurn Neo 1.5 [0c 0q 5f 1589s], Hatari 1.5 [171c 0q 24f 138s], Mesen 1.4 [0c 0q 6f 2409s], Flycast 1.3 [0c 0q 12f 2689s], ares 1.2 [0c 0q 15f 1365s], SIMH 1.2 [776c 0q 25f 0s], openMSX 1.2 [127c 0q 22f 573s], Dynamips 1.2 [0c 3q 22f 411s]

## Heisenbug (46)

NESticle 2.0 [992c 0q 0f 0s], Multi Emulator Super System 1.9 [409c 0q 2f 0s], Cemu 1.9 [1196c 0q 0f 0s], DOSEMU 1.8 [283c 0q 15f 0s], Xemu 1.7 [635c 0q 10f 20s], gnuboy 1.7 [0c 0q 6f 109s], PCSX-Reloaded 1.6 [1158c 0q 0f 0s], SheepShaver 1.6 [492c 0q 4f 0s], WinUAE 1.6 [0c 0q 1f 72s], Kega Fusion 1.5 [0c 0q 8f 0s], UAE 1.5 [393c 0q 0f 568s], SoftPC 1.5 [175c 0q 0f 0s], x48 1.4 [0c 0q 0f 0s], Gambatte 1.4 [0c 0q 4f 0s], Gens 1.4 [0c 0q 10f 0s], RealPC 1.3 [0c 0q 0f 0s], Connectix Virtual Game Station 1.3 [998c 0q 0f 0s], UltraHLE 1.2 [616c 0q 0f 0s], Kronos 1.2 [0c 0q 2f 313s], JPC 1.2 [33c 0q 0f 0s], Basilisk II 1.2 [286c 0q 11f 0s], Fuse 1.2 [150c 0q 19f 0s], DGen 1.1 [0c 0q 18f 0s], SameBoy 1.1 [0c 0q 16f 0s], Mini vMac 1.1 [283c 0q 7f 0s], Frodo 1.1 [0c 0q 8f 0s], Yabause 1.0 [0c 0q 15f 390s], xtrs 1.0 [0c 0q 5f 0s], Free42 0.9 [0c 0q 13f 0s], Mac286 0.9 [31c 0q 0f 0s], RPCEmu 0.9 [0c 0q 5f 0s], SMS Plus 0.9 [0c 0q 2f 27s], Hercules 0.8 [724c 0q 0f 0s], Previous 0.8 [0c 0q 5f 0s], Caprice32 0.8 [0c 0q 9f 187s], XRoar 0.7 [0c 0q 13f 0s], FreeDO 0.7 [0c 0q 0f 0s], Fellow 0.6 [29c 0q 1f 0s], ARAnyM 0.6 [0c 0q 12f 0s], Atari++ 0.6 [0c 0q 8f 0s], Project Unreality 0.6 [150c 0q 0f 0s], Virtual Jaguar 0.6 [0c 0q 8f 0s], quasi88 0.5 [0c 0q 5f 0s], SimCoupe 0.5 [0c 0q 4f 0s], Wzonka-Lad 0.4 [87c 0q 0f 0s], Tuxnes 0.0* [0c 0q 3f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
