# Scoring: windows-version (Name a Windows version)

144 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 7 (5%) | 7 | 0 |
| npe | 19 (13%) | 20 | 0 |
| leak | 24 (17%) | 23 | 0 |
| race | 6 (4%) | 7 | 0 |
| heisenbug | 88 (61%) | 87 | 0 |

Same tier as today: 142/144 (99%).

## Off-by-one (7)

Windows 10 6.0 [36451c 52862q 0f 0s 1821p], Windows 11 5.5 [59413c 5280q 0f 0s 3172p], Windows XP 5.4 [51518c 14316q 0f 0s 1115p], Windows 7 5.4 [33091c 61426q 0f 0s 921p], Windows 95 5.1 [16947c 55q 3f 24325s 1141p], Windows 8 4.7 [18805c 21006q 0f 0s 559p], Windows 98 4.4 [14594c 156q 0f 0s 540p]

## Null pointer exception (19)

Windows Vista 4.3 [24588c 5184q 0f 0s 389p], Windows NT 3.2 [17872c 69q 0f 0s 551p], Windows 2000 3.0* [14243c 207q 0f 0s 513p], Windows 3.1 3.0* [13667c 240q 6f 0s 423p], Windows 3.11 3.0* [0c 0q 0f 0s 126p], Windows Server 2019 3.0 [5543c 1781q 0f 0s 9p], Windows Server 2003 3.0 [3876c 7167q 0f 0s 30p], Windows Server 2008 3.0 [2482c 12708q 0f 0s 20p], Windows Server 2012 2.8 [2720c 5435q 0f 0s 20p], Windows Server 2016 2.8 [5854c 3256q 0f 0s 9p], Windows Server 2022 2.7 [4174c 469q 0f 0s 17p], Windows NT 4.0 2.6 [7309c 0q 0f 0s 33p], Windows Me 2.6 [13655c 0q 2f 0s 20p], Windows Server 2008 R2 2.6 [2396c 8008q 0f 0s 11p], Windows Server 2012 R2 2.5 [2404c 6153q 0f 0s 8p], Windows Mobile 2.2 [4451c 3354q 0f 0s 181p], Windows 2.0 2.0 [5727c 0q 0f 0s 28p], Windows 3.0 2.0* [7727c 0q 0f 0s 92p], Windows Phone 2.0 [10488c 6871q 0f 0s 485p]^

## Memory leak (24)

Windows Phone 7 1.9 [2963c 19619q 0f 0s 47p], Windows 9x 1.9 [4495c 0q 0f 0s 154p], Windows Server 2025 1.9 [7452c 30q 0f 0s 38p], Windows 10 Mobile 1.8 [5050c 851q 0f 0s 11p], Windows Phone 8 1.8 [1883c 18250q 0f 0s 34p], Windows Phone 8.1 1.6 [2036c 7700q 0f 0s 5p], Windows NT 3.1 1.6 [5670c 0q 0f 0s 30p], Windows Mobile 6.5 1.6 [1519c 388q 0f 0s 4p], Windows CE 1.6 [7176c 2755q 0f 0s 104p], Windows Mobile 6.1 1.6 [928c 50q 0f 0s 0p], Windows Mobile 6 1.6 [0c 240q 0f 0s 16p], Windows Mobile 5.0 1.5 [1033c 115q 0f 0s 3p], Windows IoT 1.5 [4629c 284q 0f 0s 29p], Windows RT 1.4 [1971c 320q 0f 0s 47p], Windows 10 IoT 1.4 [0c 805q 0f 0s 33p], Pocket PC 1.4 [2692c 187q 0f 0s 26p], Windows Small Business Server 2008 1.3 [0c 325q 0f 0s 1p], Windows 2.1 1.3 [5039c 0q 0f 0s 6p], Windows Phone 7.5 1.3 [576c 19612q 0f 0s 1p], Windows XP Embedded 1.3 [0c 96q 0f 0s 3p], Windows Home Server 1.3 [811c 248q 0f 0s 5p], Windows 8.1 1.0* [13749c 9309q 1f 0s 59p], Windows Phone 7.8 1.0 [0c 32q 0f 0s 0p], Windows Embedded Compact 0.8 [0c 178q 0f 0s 1p]

## Race condition (6)

Windows NT 3.5 1.5 [2759c 0q 0f 0s 8p], Windows NT 3.51 1.3 [3321c 0q 0f 0s 16p], Windows 10X 1.1 [1743c 0q 0f 0s 7p], Windows Embedded 8 1.1 [0c 25q 0f 0s 0p], Windows Embedded Standard 1.0 [0c 17q 0f 0s 0p], Windows Storage Server 0.9 [0c 22q 0f 0s 0p]

## Heisenbug (88)

Longhorn 1.9 [0c 0q 0f 0s 0p], Windows 3.2 1.7 [0c 0q 1f 0s 1p], Windows Small Business Server 2003 1.6 [0c 0q 0f 0s 0p], Windows Mobile 2003 1.6 [984c 3q 0f 0s 1p], Windows Mobile 6.0 1.5 [995c 0q 0f 0s 16p], Windows/386 1.5 [0c 0q 0f 0s 0p], Chicago 1.4 [0c 0q 0f 0s 0p], Memphis 1.4 [0c 0q 0f 0s 0p], Windows Small Business Server 1.4 [0c 0q 0f 0s 5p], Windows Small Business Server 2000 1.3 [0c 0q 0f 0s 0p], Windows CE 3.0 1.3 [0c 0q 0f 0s 0p], Windows Mobile Smartphone 2003 1.3 [0c 0q 0f 0s 0p], Windows RT 8.1 1.2 [0c 0q 0f 0s 0p], Windows Server, version 1709 1.2 [0c 0q 0f 0s 0p], Windows Holographic 1.2 [0c 0q 0f 0s 1p], Windows Mobile 5 1.2 [0c 0q 0f 0s 3p], Windows CE 1.0 1.2 [0c 0q 0f 0s 0p], Pocket PC 2000 1.1 [931c 0q 0f 0s 2p], Windows CE .NET 1.1 [0c 0q 0f 0s 0p], Windows Mobile 2003 Second Edition 1.1 [0c 0q 0f 0s 0p], Windows Embedded 8.1 1.1 [0c 6q 0f 0s 0p], Windows Embedded Standard 7 1.0 [0c 0q 0f 0s 0p], Cascades 1.0 [0c 0q 0f 0s 0p], Windows CE 4.0 1.0 [0c 0q 0f 0s 0p], Windows CE 5.0 1.0 [671c 0q 0f 0s 0p], Neptune 1.0 [0c 0q 0f 0s 0p], Windows CE 2.0 1.0 [0c 0q 0f 0s 2p], Windows Home Server 2011 0.9 [620c 0q 0f 0s 0p], Windows Embedded CE 6.0 0.9 [842c 0q 0f 0s 1p], Windows 2.11 0.9 [0c 0q 0f 0s 2p], Windows Small Business Server 2011 Essentials 0.9 [0c 0q 0f 0s 0p], Pocket PC 2002 0.9 [752c 0q 0f 0s 0p], Windows Storage Server 2008 0.9 [0c 0q 0f 0s 0p], Windows CE 2.1 0.8 [0c 0q 0f 0s 0p], Windows CE 4.2 0.8 [0c 0q 0f 0s 0p], Windows Mobile Smartphone 2002 0.8 [0c 0q 0f 0s 0p], Windows Pocket PC 2000 0.8 [0c 0q 0f 0s 2p], Windows Embedded Industry 0.8 [1338c 0q 0f 0s 0p], Windows CE 4.1 0.8 [0c 0q 0f 0s 0p], Snowball 0.8 [891c 0q 0f 0s 0p], Cairo 0.8 [0c 0q 0f 0s 0p], Windows/286 0.8 [0c 0q 0f 0s 6p], Merlin 0.8 [0c 0q 0f 0s 0p], Rapier 0.8 [0c 0q 0f 0s 0p], Windows Embedded Standard 2009 0.8 [0c 0q 0f 0s 0p], Windows NT 4.0 Embedded 0.8 [0c 0q 0f 0s 0p], Daytona 0.7 [0c 0q 3f 0s 0p], Windows Embedded POSReady 0.7 [0c 2q 0f 0s 2p], Windows Embedded POSReady 2009 0.7 [0c 0q 0f 0s 0p], Windows Pocket PC 2002 0.7 [0c 0q 0f 0s 0p], Windows Essential Business Server 0.7 [0c 0q 0f 0s 0p], Vail 0.7 [0c 0q 0f 0s 0p], Windows Thin PC 0.7 [0c 0q 0f 0s 0p], Windows Fundamentals for Legacy PCs 0.7 [892c 0q 0f 0s 0p], Odyssey 0.7 [0c 0q 7f 0s 0p], Windows CE 2.11 0.7 [0c 0q 0f 0s 1p], Handheld PC 2000 0.7 [0c 0q 0f 0s 0p], Windows Essential Business Server 2008 0.6 [125c 0q 0f 0s 0p], Andromeda 0.6 [0c 0q 5f 0s 0p], Windows MultiPoint Server 0.6 [297c 9q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
