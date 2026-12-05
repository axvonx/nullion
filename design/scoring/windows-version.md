# Scoring: windows-version (Name a Windows version)

60 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 7 (12%) | 7 | 0 |
| npe | 17 (28%) | 17 | 0 |
| leak | 16 (27%) | 16 | 0 |
| race | 4 (7%) | 4 | 0 |
| heisenbug | 16 (27%) | 16 | 0 |

Same tier as today: 60/60 (100%).

## Off-by-one (7)

Windows 10 6.0 [36451c 52862q 0f 0s], Windows 11 5.5 [59413c 5280q 0f 0s], Windows XP 5.4 [51518c 14316q 0f 0s], Windows 7 5.4 [33091c 61426q 0f 0s], Windows 95 5.1 [16947c 55q 3f 24325s], Windows 8 4.7 [18805c 21006q 0f 0s], Windows 98 4.4 [14594c 156q 0f 0s]

## Null pointer exception (17)

Windows Vista 4.3 [24588c 5184q 0f 0s], Windows 2000 3.0* [14243c 207q 0f 0s], Windows 3.1 3.0* [13667c 37q 0f 0s], Windows Server 2019 3.0 [5543c 1781q 0f 0s], Windows Server 2003 3.0 [3876c 7167q 0f 0s], Windows Server 2008 3.0 [2482c 12708q 0f 0s], Windows Server 2012 2.8 [2720c 5435q 0f 0s], Windows Server 2016 2.8 [5854c 3256q 0f 0s], Windows Server 2022 2.7 [4174c 469q 0f 0s], Windows NT 4.0 2.6 [7309c 0q 0f 0s], Windows Me 2.6 [13655c 0q 0f 0s], Windows Server 2008 R2 2.6 [2396c 8008q 0f 0s], Windows Server 2012 R2 2.5 [2404c 6153q 0f 0s], Windows Mobile 2.2 [4451c 3354q 0f 0s], Windows 2.0 2.0 [5727c 0q 0f 0s], Windows 3.0 2.0* [7727c 0q 0f 0s], Windows Phone 2.0 [10488c 6871q 0f 0s]^

## Memory leak (16)

Windows Phone 7 1.9 [2963c 19619q 0f 0s], Windows Server 2025 1.9 [7452c 30q 0f 0s], Windows 10 Mobile 1.8 [5050c 851q 0f 0s], Windows Phone 8 1.8 [1883c 18250q 0f 0s], Windows Phone 8.1 1.6 [2036c 7700q 0f 0s], Windows NT 3.1 1.6 [5670c 0q 0f 0s], Windows Mobile 6.5 1.6 [1519c 388q 0f 0s], Windows CE 1.6 [7176c 2755q 0f 0s], Windows Mobile 6.1 1.6 [928c 50q 0f 0s], Windows Mobile 5.0 1.5 [1033c 115q 0f 0s], Windows RT 1.4 [1971c 320q 0f 0s], Windows Phone 7.5 1.3 [576c 19612q 0f 0s], Windows XP Embedded 1.3 [0c 96q 0f 0s], Windows Home Server 1.3 [811c 248q 0f 0s], Windows 8.1 1.0* [13749c 9309q 0f 0s], Windows Embedded Compact 0.8 [0c 178q 0f 0s]

## Race condition (4)

Windows NT 3.5 1.5 [2759c 0q 0f 0s], Windows NT 3.51 1.3 [3321c 0q 0f 0s], Windows 10X 1.1 [1743c 0q 0f 0s], Windows Embedded Standard 1.0 [0c 17q 0f 0s]

## Heisenbug (16)

Windows 3.2 1.7 [0c 0q 1f 0s], Windows Mobile 2003 1.6 [984c 3q 0f 0s], Windows Mobile 6.0 1.5 [995c 0q 0f 0s], Windows/386 1.5 [0c 0q 0f 0s], Chicago 1.4 [0c 0q 0f 0s], Memphis 1.4 [0c 0q 0f 0s], Windows Small Business Server 1.4 [0c 0q 0f 0s], Neptune 1.0 [0c 0q 0f 0s], Cairo 0.8 [0c 0q 0f 0s], Windows/286 0.8 [0c 0q 0f 0s], Windows Embedded POSReady 0.7 [0c 2q 0f 0s], Windows Embedded Handheld 0.6 [0c 0q 0f 0s], Windows Embedded for Point of Service 0.6 [0c 0q 0f 0s], Blackcomb 0.5 [0c 0q 0f 0s], Windows Embedded Compact 2013 0.5 [0c 0q 0f 0s], Vienna 0.0* [0c 0q 1f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
