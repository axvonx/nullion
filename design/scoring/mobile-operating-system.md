# Scoring: mobile-operating-system (Name a smartphone or mobile operating system)

75 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 8 (11%) | 8 | 0 |
| leak | 18 (24%) | 17 | 0 |
| race | 6 (8%) | 6 | 0 |
| heisenbug | 41 (55%) | 42 | 0 |

Same tier as today: 73/75 (97%).

## Off-by-one (2)

Android 6.3 [146132c 0q 3f 0s], iOS 5.6 [58809c 687679q 0f 0s]

## Null pointer exception (8)

iPadOS 3.0 [8257c 295q 0f 0s], Windows Phone 2.8 [10488c 19705q 0f 0s], LineageOS 2.6 [14411c 294q 0f 0s], HarmonyOS 2.3 [16009c 136q 0f 0s], Windows Mobile 2.1 [4451c 3354q 0f 0s], BlackBerry 10 1.7 [4435c 1384q 0f 0s]^, Tizen 1.6 [6879c 1409q 0f 0s]^, Windows CE 1.4 [7176c 2755q 0f 0s]^

## Memory leak (18)

Symbian 1.9 [7491c 908q 0f 0s], Fire OS 1.8 [7776c 29q 0f 0s], GrapheneOS 1.8 [23673c 0q 0f 0s], Palm OS 1.8 [2791c 38q 0f 0s], Windows 10 Mobile 1.8 [5050c 851q 0f 0s], webOS 1.5 [5954c 383q 0f 0s], Ubuntu Touch 1.5 [3536c 34q 0f 0s], KaiOS 1.5 [5918c 45q 0f 0s], Firefox OS 1.4 [2762c 584q 0f 0s], MeeGo 1.2 [2345c 93q 0f 0s], Sailfish OS 1.1 [5832c 37q 2f 0s], Windows RT 1.1 [1971c 320q 0f 0s], Bada 1.0 [1474c 152q 0f 0s], Maemo 0.9 [1578c 70q 0f 0s], Series 40 0.8 [1821c 36q 0f 0s], Nokia X platform 0.6 [473c 57q 0f 0s], GEOS 0.4 [1484c 239q 42f 0s], Nura 0.3 [8591c 0q 0f 0s]

## Race condition (6)

BlackBerry OS 2.0 [2531c 0q 0f 0s], OpenHarmony 1.4 [3904c 0q 0f 0s], S60 1.1 [2231c 0q 0f 0s], CalyxOS 1.0 [2694c 0q 0f 0s], /e/ 0.9 [924c 0q 0f 0s], Series 30 0.5 [2902c 0q 0f 0s]

## Heisenbug (41)

PixelExperience 1.9 [691c 0q 0f 0s], Paranoid Android 1.6 [546c 0q 0f 0s], crDroid 1.5 [1283c 0q 0f 0s], AOKP 1.1 [274c 0q 0f 0s], postmarketOS 1.1 [0c 9q 0f 0s], Resurrection Remix OS 1.1 [352c 0q 0f 0s], EPOC 1.0 [957c 0q 0f 0s], BlackBerry Tablet OS 1.0 [288c 0q 0f 0s], Familiar Linux 1.0* [112c 0q 0f 0s], AliOS 1.0 [558c 1q 0f 0s], Plasma Mobile 0.9 [1497c 0q 13f 0s], Replicant 0.9 [957c 0q 0f 0s], Moblin 0.8 [381c 0q 0f 0s], Mobilinux 0.8 [0c 0q 0f 0s], Droidian 0.8 [0c 0q 0f 0s], OmniROM 0.7 [441c 0q 0f 0s], PenPoint OS 0.7 [204c 0q 0f 0s], Open webOS 0.7 [0c 0q 0f 0s], SlimRoms 0.7 [133c 0q 0f 0s], Openmoko Linux 0.7 [97c 2q 0f 0s], Nokia Asha platform 0.7 [436c 0q 0f 0s], BharOS 0.6 [1245c 0q 0f 0s], OPhone 0.6 [157c 0q 0f 0s], CopperheadOS 0.6 [1188c 0q 0f 0s], LuneOS 0.6 [550c 0q 0f 0s], IodéOS 0.5 [1390c 0q 0f 0s], Nemo Mobile 0.5 [0c 0q 0f 0s], Aurora OS 0.5 [605c 0q 0f 0s], Mobian 0.4 [1427c 4q 0f 0s], Qt Extended 0.4 [0c 0q 0f 0s], OpenZaurus 0.4 [111c 0q 0f 0s], MotoMagx 0.4 [132c 0q 0f 0s], Mer 0.4 [0c 0q 0f 0s], SHR 0.4 [57c 0q 0f 0s], REX OS 0.4 [136c 0q 0f 0s], Hiptop OS 0.4 [0c 0q 0f 0s], Series 90 0.4 [211c 0q 0f 0s], Series 80 0.3 [251c 0q 0f 0s], Access Linux Platform 0.3 [157c 0q 0f 0s], Maemo Leste 0.3 [0c 0q 0f 0s], DivestOS 0.3 [1498c 0q 0f 0s]

## Recency: lifted one tier by a rise in the last two years

- /e/: Heisenbug -> Race condition — hn "/e/os": 230 in the two years to 2024-12, 526 since (352 of them in the last 12 months), by 117 people before and 234 since in 184 threads; wiki /e/_(operating_system): 300 readers a month in 2024-11, 924 now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
