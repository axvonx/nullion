# Scoring: emulator (Name an emulator)

288 answers (Bit Flip and Works on my machine left out); 18 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 27 (9%) | 27 | 0 |
| leak | 9 (3%) | 9 | 0 |
| race | 23 (8%) | 23 | 0 |
| heisenbug | 227 (79%) | 227 | 0 |

Same tier as today: 288/288 (100%).

## Off-by-one (2)

DOSBox 4.2 [2784c 627q 39f 1863s 288p], Virtual PC 3.4 [1428c 468q 1f 0s 0p]

## Null pointer exception (27)

QEMU 3.2 [6869c 4936q 55f 0s 1253p], Dolphin 3.2 [4114c 3q 30f 15919s 0p], MAME 3.0 [3168c 0q 30f 0s 169p], Q 3.0* [57c 0q 0f 0s 0p], PCSX2 2.9 [3977c 0q 25f 16196s 21p], PCSX 2.8 [0c 0q 1f 0s 0p], Snes9x 2.8 [1320c 0q 25f 3411s 11p], VisualBoyAdvance 2.7 [807c 0q 19f 3956s 2p], ZSNES 2.7 [984c 0q 16f 278s 42p], puNES 2.6 [0c 0q 6f 827s 0p], PPSSPP 2.6 [3477c 0q 27f 15028s 10p], Project64 2.5 [881c 0q 3f 0s 4p], mGBA 2.4 [0c 0q 28f 7647s 6p], Bochs 2.3 [535c 161q 32f 1405s 20p], Yuzu 2.2 [5371c 0q 4f 0s 71p], Mupen64 2.2 [0c 0q 0f 0s 1p], EPSXe 2.2 [869c 0q 7f 0s 2p], PCem 2.2 [0c 0q 11f 0s 29p], Ryujinx 2.1 [3505c 0q 6f 0s 24p], Citra 2.1 [2716c 0q 3f 0s 0p], RPCS3 2.0 [4338c 0q 13f 20553s 40p], Mupen64Plus 2.0 [570c 0q 25f 1578s 1p], FCEUX 2.0 [403c 0q 23f 1588s 3p], NO$GBA 2.0 [0c 0q 1f 0s 4p], Delta 2.0* [2639c 0q 0f 0s 0p], Charon 2.0* [116c 0q 0f 0s 0p], ShadPS4 1.1 [3475c 0q 5f 34424s 4p]^

## Memory leak (9)

Xenia 1.8 [0c 0q 3f 9879s 0p], DuckStation 1.8 [0c 0q 8f 11142s 18p], 86Box 1.5 [1046c 0q 16f 5041s 66p], melonDS 1.4 [0c 0q 23f 5254s 3p], Lime3DS 1.4 [0c 0q 3f 9052s 0p], Vita3K 1.2 [0c 0q 3f 6059s 1p], Daphne 0.8 [0c 286q 3f 0s 0p], Azahar 0.5 [0c 0q 9f 9052s 0p], Tand-Em 0.0* [0c 56q 3f 0s 0p]

## Race condition (23)

DeSmuME 2.0 [0c 0q 23f 3706s 0p], Atari800 1.9 [0c 0q 21f 434s 4p], bsnes 1.8 [1406c 0q 6f 2027s 15p], DOSBox-X 1.8 [0c 0q 22f 0s 48p], VICE 1.8 [303c 0q 31f 0s 0p], Nestopia 1.8 [553c 0q 23f 957s 3p], Mednafen 1.8 [515c 0q 29f 0s 2p], Bleem! 1.7 [2583c 0q 0f 0s 15p], Stella 1.6 [254c 0q 26f 774s 0p], SheepShaver 1.6 [492c 0q 4f 0s 27p], WinUAE 1.6 [0c 0q 1f 72s 22p], FinalBurn Neo 1.5 [0c 0q 5f 1589s 0p], Hatari 1.5 [171c 0q 24f 138s 9p], FS-UAE 1.4 [0c 0q 24f 568s 12p], Mesen 1.4 [0c 0q 6f 2409s 10p], Amiberry 1.3 [0c 0q 4f 1024s 10p], Flycast 1.3 [0c 0q 12f 2689s 3p], ares 1.2 [0c 0q 15f 1365s 9p], SIMH 1.2 [776c 0q 25f 0s 47p], openMSX 1.2 [127c 0q 22f 573s 0p], Renode 1.2 [0c 12q 3f 0s 11p], Dynamips 1.2 [0c 3q 22f 411s 0p], Clock Signal 1.1 [0c 0q 1f 1162s 0p]

## Heisenbug (227)

Microsoft Virtual PC for Mac 2.0 [0c 0q 0f 0s 0p], NESticle 2.0 [992c 0q 0f 0s 10p], Xbeeb 2.0 [0c 0q 1f 0s 0p], Multi Emulator Super System 1.9 [409c 0q 2f 0s 0p], Cemu 1.9 [1196c 0q 0f 0s 10p], DOSEMU 1.8 [283c 0q 15f 0s 16p], Retro Virtual Machine 1.8 [0c 0q 1f 0s 0p], xAce 1.8 [0c 0q 3f 42s 0p], Xemu 1.7 [635c 0q 10f 20s 5p], AetherSX2 1.7 [0c 0q 0f 0s 4p], gnuboy 1.7 [0c 0q 6f 109s 0p], A64 1.7 [13c 0q 0f 0s 0p], PCSX-Reloaded 1.6 [1158c 0q 13f 0s 1p], Raine 1.6 [0c 0q 5f 0s 0p], Final Burn Alpha 1.6 [0c 0q 1f 0s 0p], PCE 1.6 [0c 0q 0f 0s 0p], Nintendulator 1.6 [0c 0q 0f 0s 0p], BizHawk 1.5 [0c 0q 5f 0s 4p], Kega Fusion 1.5 [0c 0q 8f 0s 1p], CEN64 1.5 [0c 0q 3f 838s 0p], Genesis Plus GX 1.5 [0c 0q 0f 0s 1p], UAE 1.5 [393c 0q 6f 568s 0p], SoftPC 1.5 [175c 0q 0f 0s 9p], x48 1.4 [0c 0q 0f 0s 0p], C64S 1.4 [0c 0q 0f 0s 0p], Gambatte 1.4 [0c 0q 4f 0s 0p], Gens 1.4 [0c 0q 10f 0s 0p], KEGS 1.4 [0c 0q 8f 0s 0p], Atari800Win PLus 1.4 [0c 0q 0f 0s 0p], OpenEmulator 1.3 [0c 0q 0f 0s 1p], Cxbx-Reloaded 1.3 [0c 0q 1f 0s 0p], Wabbitemu 1.3 [0c 0q 0f 0s 4p], CCS64 1.3 [52c 0q 0f 0s 0p], RealPC 1.3 [0c 0q 0f 0s 0p], Connectix Virtual Game Station 1.3 [998c 0q 0f 0s 0p], UltraHLE 1.2 [616c 0q 0f 0s 5p], GBA4iOS 1.2 [0c 0q 0f 0s 0p], Kronos 1.2 [0c 0q 2f 313s 0p], JPC 1.2 [33c 0q 0f 0s 0p], YAPE 1.2 [0c 0q 1f 53s 0p], Snow 1.2 [0c 0q 9f 659s 0p], Basilisk II 1.2 [286c 0q 11f 0s 16p], SainT 1.2 [0c 0q 1f 0s 0p], TME 1.2 [0c 0q 0f 2s 0p], Fuse 1.2 [150c 0q 19f 0s 0p], GNGB 1.2 [0c 0q 4f 0s 0p], Altirra 1.2 [0c 0q 1f 0s 1p], XM7 1.1 [0c 0q 0f 0s 0p], DGen 1.1 [0c 0q 18f 0s 0p], Kawaks 1.1 [0c 0q 0f 0s 0p], vMac 1.1 [0c 0q 0f 0s 15p], Teo 1.1 [0c 0q 0f 0s 0p], ElectrEm 1.1 [0c 0q 0f 0s 0p], Sara 1.1 [0c 0q 1f 0s 0p], NeoCD 1.1 [0c 0q 0f 0s 0p], JSpeccy 1.1 [0c 0q 0f 0s 0p], GoSpeccy 1.1 [0c 0q 0f 0s 0p], SameBoy 1.1 [0c 0q 16f 0s 0p], Catakig 1.1 [0c 0q 0f 0s 0p], Mini vMac 1.1 [283c 0q 7f 0s 15p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
