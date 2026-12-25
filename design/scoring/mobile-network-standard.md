# Scoring: mobile-network-standard (Name a mobile network standard)

84 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (7%) | 6 | 0 |
| npe | 14 (17%) | 14 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 3 (4%) | 3 | 0 |
| heisenbug | 60 (71%) | 60 | 0 |

Same tier as today: 84/84 (100%).

## Off-by-one (6)

5G 5.8 [23056c 0q 0f 0s 0p], 4G 5.5 [7314c 0q 0f 0s 0p], 3G 5.1 [5930c 0q 0f 0s 0p], GSM 4.7 [10541c 0q 0f 0s 0p], LTE 4.5 [10303c 0q 0f 0s 0p], 2G 4.5 [5668c 0q 0f 0s 0p]

## Null pointer exception (14)

1G 4.0* [3381c 0q 0f 0s 0p], CDMA 3.4 [0c 75q 0f 0s 0p], GPRS 3.0 [3503c 460q 0f 0s 0p], 5G NR 3.0 [6585c 0q 0f 0s 0p], 6G 3.0* [16943c 0q 0f 0s 0p], EDGE 2.9 [2143c 0q 0f 0s 0p], UMTS 2.4 [2611c 51q 0f 0s 0p], 5G SA 2.3 [0c 0q 0f 0s 0p], HSPA 2.2 [0c 0q 0f 0s 0p], 2.5G 2.2 [0c 0q 0f 0s 0p], W-CDMA 2.2 [0c 0q 0f 0s 0p], 4.5G 2.2 [0c 0q 0f 0s 0p], LTE-Advanced 2.0 [0c 0q 0f 0s 0p], 3.5G 2.0* [0c 0q 0f 0s 0p]

## Memory leak (1)

WiMAX 1.6 [469c 34q 1f 0s 0p]

## Race condition (3)

HSDPA 1.9 [0c 12q 0f 0s 0p], NB-IoT 1.6 [1669c 17q 0f 0s 0p], GSM-R 0.5 [1658c 0q 0f 0s 0p]

## Heisenbug (60)

2.75G 1.9 [0c 0q 0f 0s 0p], 3.9G 1.9 [0c 0q 0f 0s 0p], TD-LTE 1.8 [0c 0q 0f 0s 0p], EV-DO 1.8 [647c 0q 0f 0s 0p], 5G NSA 1.7 [0c 0q 0f 0s 0p], CDMA2000 1.6 [1347c 0q 0f 0s 0p], HSPA+ 1.6 [0c 0q 0f 0s 0p], CDMA2000 1x 1.5 [0c 0q 0f 0s 0p], HSUPA 1.5 [0c 0q 0f 0s 0p], LTE-M 1.3 [1052c 0q 0f 0s 0p], cdmaOne 1.2 [778c 0q 0f 0s 0p], 1.5G 1.2 [0c 0q 0f 0s 0p], DC-HSPA+ 1.2 [0c 0q 0f 0s 0p], AMPS 1.2 [0c 0q 0f 0s 0p], 5G-Advanced 1.0 [0c 0q 0f 0s 0p], 1xEV-DV 1.0 [0c 0q 0f 0s 0p], 3.75G 1.0 [0c 0q 0f 0s 0p], B-Netz 0.9 [31c 0q 0f 0s 0p], LTE-Advanced Pro 0.9 [0c 0q 0f 0s 0p], iDEN 0.8 [0c 0q 0f 0s 0p], TACS 0.8 [0c 0q 0f 0s 0p], Radiocom 2000 0.8 [92c 0q 0f 0s 0p], D-AMPS 0.7 [0c 0q 0f 0s 0p], WiMAX 2 0.7 [0c 0q 0f 0s 0p], 5G RedCap 0.7 [0c 0q 0f 0s 0p], CSD 0.7 [0c 0q 0f 0s 0p], NMT 0.7 [790c 0q 0f 0s 0p], RTMI 0.7 [36c 0q 0f 0s 0p], AMR radiotelephone network 0.7 [0c 0q 0f 0s 0p], C-V2X 0.7 [0c 0q 0f 0s 0p], DataTAC 0.6 [186c 0q 0f 0s 0p], CDMA2000 1X Advanced 0.6 [0c 0q 0f 0s 0p], Mobitex 0.6 [464c 0q 0f 0s 0p], UMTS-TDD 0.6 [0c 0q 0f 0s 0p], TD-SCDMA 0.6 [0c 0q 0f 0s 0p], MTD 0.6 [56c 0q 0f 0s 0p], Hicap 0.6 [40c 0q 0f 0s 0p], C-Netz 0.6 [131c 0q 0f 0s 0p], OLT 0.6 [38c 0q 0f 0s 0p], EC-GSM-IoT 0.5 [0c 0q 0f 0s 0p], PDC 0.5 [147c 0q 0f 0s 0p], 0G 0.5 [0c 0q 0f 0s 0p], NAMPS 0.5 [0c 0q 0f 0s 0p], TD-CDMA 0.5 [0c 0q 0f 0s 0p], HSCSD 0.5 [0c 0q 0f 0s 0p], WiBro 0.5 [79c 0q 0f 0s 0p], PHS 0.5 [0c 0q 0f 0s 0p], LTE-R 0.5 [0c 0q 0f 0s 0p], RTMS 0.4 [0c 0q 0f 0s 0p], UMB 0.4 [0c 0q 0f 0s 0p], iBurst 0.4 [0c 0q 0f 0s 0p], MulteFire 0.4 [17c 0q 0f 0s 0p], CDPD 0.3 [0c 0q 3f 0s 0p], ETACS 0.3 [0c 0q 0f 0s 0p], JTACS 0.3 [0c 0q 0f 0s 0p], Autoradiopuhelin 0.3 [30c 0q 0f 0s 0p], Flash-OFDM 0.2 [0c 0q 0f 0s 0p], FRMCS 0.2 [896c 0q 0f 0s 0p], Altai 0.1 [0c 0q 0f 0s 0p], XGP 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
