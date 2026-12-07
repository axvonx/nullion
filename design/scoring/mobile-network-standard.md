# Scoring: mobile-network-standard (Name a mobile network standard)

60 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (10%) | 3 | 0 |
| npe | 14 (23%) | 9 | 0 |
| leak | 2 (3%) | 9 | 0 |
| race | 4 (7%) | 18 | 0 |
| heisenbug | 34 (57%) | 21 | 0 |

Same tier as today: 29/60 (48%).

## Off-by-one (6)

5G 5.8 [23056c 42q 0f 0s], 4G 5.5 [7314c 167q 0f 0s], 3G 5.1 [5930c 804q 0f 0s], GSM 4.7 [10541c 1561q 0f 0s], LTE 4.5 [10303c 331q 0f 0s], 2G 4.5 [5668c 0q 0f 0s]

## Null pointer exception (14)

1G 4.0* [3381c 0q 0f 0s], CDMA 3.4 [0c 75q 0f 0s], GPRS 3.0 [3503c 460q 0f 0s], 5G NR 3.0 [6585c 0q 0f 0s], 6G 3.0* [16943c 0q 0f 0s], EDGE 2.9 [2143c 0q 0f 0s], UMTS 2.4 [2611c 51q 0f 0s], 5G SA 2.3 [0c 0q 0f 0s], HSPA 2.2 [0c 0q 0f 0s], 2.5G 2.2 [0c 0q 0f 0s], W-CDMA 2.2 [0c 0q 0f 0s], 4.5G 2.2 [0c 0q 0f 0s], LTE-Advanced 2.0 [0c 0q 0f 0s], 3.5G 2.0* [0c 0q 0f 0s]

## Memory leak (2)

AMR radiotelephone network 0.7 [0c 148q 0f 0s], Autoradiopuhelin 0.3 [30c 1443q 0f 0s]

## Race condition (4)

HSDPA 1.9 [0c 12q 0f 0s], NB-IoT 1.6 [1669c 17q 0f 0s], PDC 0.5 [147c 15q 0f 0s], GSM-R 0.5 [1658c 0q 0f 0s]

## Heisenbug (34)

2.75G 1.9 [0c 0q 0f 0s], 3.9G 1.9 [0c 0q 0f 0s], TD-LTE 1.8 [0c 0q 0f 0s], EV-DO 1.8 [647c 0q 0f 0s], CDMA2000 1.6 [1347c 0q 0f 0s], HSPA+ 1.6 [0c 0q 0f 0s], CDMA2000 1x 1.5 [0c 0q 0f 0s], HSUPA 1.5 [0c 0q 0f 0s], LTE-M 1.3 [1052c 0q 0f 0s], cdmaOne 1.2 [778c 0q 0f 0s], 1.5G 1.2 [0c 0q 0f 0s], DC-HSPA+ 1.2 [0c 0q 0f 0s], AMPS 1.2 [0c 0q 0f 0s], 5G-Advanced 1.0 [0c 0q 0f 0s], 3.75G 1.0 [0c 0q 0f 0s], B-Netz 0.9 [31c 0q 0f 0s], LTE-Advanced Pro 0.9 [0c 0q 0f 0s], iDEN 0.8 [0c 0q 0f 0s], TACS 0.8 [0c 0q 0f 0s], Radiocom 2000 0.8 [92c 0q 0f 0s], NMT 0.7 [790c 9q 0f 0s], TD-SCDMA 0.6 [0c 0q 0f 0s], UMTS-TDD 0.6 [0c 0q 0f 0s], MTD 0.6 [56c 0q 0f 0s], Hicap 0.6 [40c 0q 0f 0s], C-Netz 0.6 [131c 0q 0f 0s], OLT 0.6 [38c 0q 0f 0s], 0G 0.5 [0c 0q 0f 0s], NAMPS 0.5 [0c 0q 0f 0s], PHS 0.5 [0c 0q 0f 0s], MulteFire 0.4 [17c 0q 0f 0s], CDPD 0.3 [0c 0q 3f 0s], ETACS 0.3 [0c 0q 0f 0s], Altai 0.1 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
