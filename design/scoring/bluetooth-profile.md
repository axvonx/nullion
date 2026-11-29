# Scoring: bluetooth-profile (Name a Bluetooth profile)

55 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 8 (15%) | 8 | 0 |
| leak | 5 (9%) | 5 | 0 |
| race | 1 (2%) | 1 | 0 |
| heisenbug | 39 (71%) | 39 | 0 |

Same tier as today: 55/55 (100%).

## Off-by-one (2)

FTP 4.0* [0c 19552q 0f 0s], HID 3.6 [1411c 0q 0f 0s]

## Null pointer exception (8)

A2DP 3.6 [0c 160q 0f 0s], HFP 3.3 [0c 60q 0f 0s], HSP 3.3 [0c 0q 0f 0s], SPP 2.9 [0c 12643q 0f 0s], AVRCP 2.5 [0c 57q 0f 0s], GAP 2.3 [0c 0q 0f 0s], PAN 2.3 [0c 0q 0f 0s], DUN 2.1 [0c 0q 0f 0s]

## Memory leak (5)

TMAP 1.4 [0c 510q 0f 0s], HDP 1.2 [0c 240q 0f 0s], FAX 0.7 [0c 376q 0f 0s], WSP 0.6 [0c 100q 0f 0s], CTP 0.6 [0c 40q 0f 0s]

## Race condition (1)

BPP 1.2 [0c 23q 0f 0s]

## Heisenbug (39)

LAP 1.6 [0c 0q 0f 0s], TIP 1.5 [0c 0q 0f 0s], OPP 1.4 [0c 0q 0f 0s], PBAP 1.4 [0c 0q 0f 0s], HRP 1.4 [0c 0q 0f 0s], VCP 1.4 [0c 0q 0f 0s], HCRP 1.3 [0c 0q 0f 0s], MAP 1.3 [0c 0q 0f 0s], HOGP 1.3 [0c 0q 0f 0s], BIP 1.2 [0c 0q 0f 0s], BLP 1.2 [0c 0q 0f 0s], SAP 1.2 [0c 0q 0f 0s], GLP 1.1 [0c 0q 0f 0s], LNP 1.1 [0c 0q 0f 0s], PXP 1.0 [0c 0q 0f 0s], ScPP 1.0 [0c 0q 0f 0s], ANP 1.0 [0c 0q 0f 0s], ESP 1.0 [0c 0q 0f 0s], SYNC 1.0* [0c 0q 0f 0s], DI 1.0* [0c 0q 0f 0s], FMP 0.9 [0c 0q 0f 0s], HTP 0.8 [0c 0q 0f 0s], CAP 0.8 [0c 0q 0f 0s], GMAP 0.8 [0c 0q 0f 0s], BAP 0.8 [0c 0q 0f 0s], CCP 0.7 [0c 0q 0f 0s], PASP 0.7 [0c 0q 0f 0s], GOEP 0.6 [0c 0q 0f 0s], CSCP 0.6 [0c 0q 0f 0s], PLXP 0.5 [0c 0q 0f 0s], MCP 0.5 [0c 0q 0f 0s], VDP 0.5 [0c 0q 0f 0s], CGMP 0.4 [0c 0q 0f 0s], ICP 0.4 [0c 0q 0f 0s], RSCP 0.2 [0c 0q 3f 0s], GAVDP 0.0* [0c 0q 0f 0s], PBP 0.0* [0c 0q 0f 0s], HAP 0.0* [0c 0q 0f 0s], MICP 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
