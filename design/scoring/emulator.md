# Scoring: emulator (Name an emulator)

90 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 22 (24%) | 22 | 0 |
| leak | 3 (3%) | 3 | 0 |
| race | 19 (21%) | 17 | 0 |
| heisenbug | 44 (49%) | 46 | 0 |

Same tier as today: 88/90 (98%).

## Off-by-one (2)

DOSBox 4.2 [2784c 627q 39f 0s 288p], Virtual PC 3.4 [1428c 468q 1f 0s 0p]

## Null pointer exception (22)

QEMU 3.2 [6869c 4936q 55f 0s 1253p], Dolphin 3.2 [4114c 3q 30f 15919s 0p], MAME 3.0 [3168c 0q 30f 0s 169p], PCSX2 2.9 [3977c 0q 25f 16196s 21p], PCSX 2.8 [0c 0q 1f 0s 0p], Snes9x 2.8 [1320c 0q 25f 3411s 11p], VisualBoyAdvance 2.7 [807c 0q 19f 3956s 2p], ZSNES 2.7 [984c 0q 16f 278s 42p], PPSSPP 2.6 [3477c 0q 27f 15028s 10p], Project64 2.5 [881c 0q 3f 0s 4p], mGBA 2.4 [0c 0q 28f 7647s 6p], Bochs 2.3 [535c 161q 32f 1405s 20p], Yuzu 2.2 [5371c 0q 4f 0s 71p], Mupen64 2.2 [0c 0q 0f 0s 1p], EPSXe 2.2 [869c 0q 7f 0s 2p], PCem 2.2 [0c 0q 11f 0s 29p], Ryujinx 2.1 [3505c 0q 6f 0s 24p], Citra 2.1 [2716c 0q 3f 0s 0p], RPCS3 2.0 [4338c 0q 13f 20553s 40p], Mupen64Plus 2.0 [570c 0q 25f 1578s 1p], FCEUX 2.0 [403c 0q 23f 1588s 3p], ShadPS4 1.1 [3475c 0q 5f 34424s 4p]^

## Memory leak (3)

Xenia 1.8 [0c 0q 3f 9879s 0p], 86Box 1.5 [1046c 0q 16f 5041s 66p], melonDS 1.4 [0c 0q 23f 5254s 3p]

## Race condition (19)

DeSmuME 2.0 [0c 0q 23f 3706s 0p], Atari800 1.9 [0c 0q 21f 434s 4p], bsnes 1.8 [1406c 0q 6f 2027s 15p], DOSBox-X 1.8 [0c 0q 22f 0s 48p], VICE 1.8 [303c 0q 31f 0s 0p], Nestopia 1.8 [553c 0q 23f 957s 3p], Mednafen 1.8 [515c 0q 29f 0s 2p], Bleem! 1.7 [2583c 0q 0f 0s 15p], Stella 1.6 [254c 0q 26f 774s 0p], SheepShaver 1.6 [492c 0q 4f 0s 27p], WinUAE 1.6 [0c 0q 1f 72s 22p], FinalBurn Neo 1.5 [0c 0q 5f 1589s 0p], Hatari 1.5 [171c 0q 24f 138s 9p], Mesen 1.4 [0c 0q 6f 2409s 10p], Flycast 1.3 [0c 0q 12f 2689s 3p], ares 1.2 [0c 0q 15f 1365s 9p], SIMH 1.2 [776c 0q 25f 0s 47p], openMSX 1.2 [127c 0q 22f 573s 0p], Dynamips 1.2 [0c 3q 22f 411s 0p]

## Heisenbug (44)

NESticle 2.0 [992c 0q 0f 0s 10p], Multi Emulator Super System 1.9 [409c 0q 2f 0s 0p], Cemu 1.9 [1196c 0q 0f 0s 10p], DOSEMU 1.8 [283c 0q 15f 0s 16p], Xemu 1.7 [635c 0q 10f 20s 5p], gnuboy 1.7 [0c 0q 6f 109s 0p], PCSX-Reloaded 1.6 [1158c 0q 0f 0s 1p], Kega Fusion 1.5 [0c 0q 8f 0s 1p], UAE 1.5 [393c 0q 0f 568s 0p], SoftPC 1.5 [175c 0q 0f 0s 9p], x48 1.4 [0c 0q 0f 0s 0p], Gambatte 1.4 [0c 0q 4f 0s 0p], Gens 1.4 [0c 0q 10f 0s 0p], RealPC 1.3 [0c 0q 0f 0s 0p], Connectix Virtual Game Station 1.3 [998c 0q 0f 0s 0p], UltraHLE 1.2 [616c 0q 0f 0s 5p], Kronos 1.2 [0c 0q 2f 313s 0p], JPC 1.2 [33c 0q 0f 0s 0p], Basilisk II 1.2 [286c 0q 11f 0s 16p], Fuse 1.2 [150c 0q 19f 0s 0p], DGen 1.1 [0c 0q 18f 0s 0p], SameBoy 1.1 [0c 0q 16f 0s 0p], Mini vMac 1.1 [283c 0q 7f 0s 15p], Frodo 1.1 [0c 0q 8f 0s 0p], Yabause 1.0 [0c 0q 15f 390s 0p], xtrs 1.0 [0c 0q 5f 0s 0p], Free42 0.9 [0c 0q 13f 0s 14p], Mac286 0.9 [31c 0q 0f 0s 1p], RPCEmu 0.9 [0c 0q 5f 0s 4p], SMS Plus 0.9 [0c 0q 2f 27s 3p], Hercules 0.8 [724c 0q 0f 0s 0p], Previous 0.8 [0c 0q 5f 0s 0p], Caprice32 0.8 [0c 0q 9f 187s 0p], XRoar 0.7 [0c 0q 13f 0s 1p], FreeDO 0.7 [0c 0q 0f 0s 5p], Fellow 0.6 [29c 0q 1f 0s 0p], ARAnyM 0.6 [0c 0q 12f 0s 2p], Atari++ 0.6 [0c 0q 8f 0s 1p], Project Unreality 0.6 [150c 0q 0f 0s 0p], Virtual Jaguar 0.6 [0c 0q 8f 0s 0p], quasi88 0.5 [0c 0q 5f 0s 0p], SimCoupe 0.5 [0c 0q 4f 0s 0p], Wzonka-Lad 0.4 [87c 0q 0f 0s 0p], Tuxnes 0.0* [0c 0q 3f 0s 2p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
