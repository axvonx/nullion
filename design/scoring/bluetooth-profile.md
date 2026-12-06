# Scoring: bluetooth-profile (Name a Bluetooth profile)

55 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 8 (15%) | 8 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 44 (80%) | 44 | 0 |

Same tier as today: 55/55 (100%).

## Off-by-one (2)

FTP 4.0* [0c 19552q 0f 0s 0p], HID 3.6 [1411c 0q 0f 0s 0p]

## Null pointer exception (8)

A2DP 3.6 [0c 160q 0f 0s 23p], HFP 3.3 [0c 60q 0f 0s 4p], HSP 3.3 [0c 0q 0f 0s 0p], SPP 2.9 [0c 12643q 0f 0s 0p], AVRCP 2.5 [0c 57q 0f 0s 6p], GAP 2.3 [0c 0q 0f 0s 0p], PAN 2.3 [0c 0q 0f 0s 5p], DUN 2.1 [0c 0q 0f 0s 0p]

## Memory leak (1)

FAX 0.7 [0c 376q 0f 0s 0p]

## Race condition (0)



## Heisenbug (44)

LAP 1.6 [0c 0q 0f 0s 0p], TIP 1.5 [0c 0q 0f 0s 0p], OPP 1.4 [0c 0q 0f 0s 0p], PBAP 1.4 [0c 0q 0f 0s 0p], TMAP 1.4 [0c 0q 0f 0s 0p], HRP 1.4 [0c 0q 0f 0s 0p], VCP 1.4 [0c 0q 0f 0s 0p], HCRP 1.3 [0c 0q 0f 0s 0p], MAP 1.3 [0c 0q 0f 0s 0p], HOGP 1.3 [0c 0q 0f 0s 1p], BIP 1.2 [0c 0q 0f 0s 0p], BPP 1.2 [0c 0q 0f 0s 0p], BLP 1.2 [0c 0q 0f 0s 0p], HDP 1.2 [0c 0q 0f 0s 0p], SAP 1.2 [0c 0q 0f 0s 0p], GLP 1.1 [0c 0q 0f 0s 0p], LNP 1.1 [0c 0q 0f 0s 0p], PXP 1.0 [0c 0q 0f 0s 0p], ScPP 1.0 [0c 0q 0f 0s 1p], ANP 1.0 [0c 0q 0f 0s 0p], ESP 1.0 [0c 0q 0f 0s 0p], SYNC 1.0* [0c 0q 0f 0s 0p], DI 1.0* [0c 0q 0f 0s 0p], FMP 0.9 [0c 0q 0f 0s 0p], HTP 0.8 [0c 0q 0f 0s 0p], CAP 0.8 [0c 0q 0f 0s 0p], GMAP 0.8 [0c 0q 0f 0s 0p], BAP 0.8 [0c 0q 0f 0s 0p], CCP 0.7 [0c 0q 0f 0s 0p], PASP 0.7 [0c 0q 0f 0s 0p], WSP 0.6 [0c 0q 0f 0s 0p], GOEP 0.6 [0c 0q 0f 0s 0p], CTP 0.6 [0c 0q 0f 0s 0p], CSIP 0.6 [0c 0q 0f 0s 0p], CSCP 0.6 [0c 0q 0f 0s 0p], PLXP 0.5 [0c 0q 0f 0s 0p], MCP 0.5 [0c 0q 0f 0s 0p], VDP 0.5 [0c 0q 0f 0s 0p], CGMP 0.4 [0c 0q 0f 0s 0p], RSCP 0.2 [0c 0q 3f 0s 0p], GAVDP 0.0* [0c 0q 0f 0s 0p], PBP 0.0* [0c 0q 0f 0s 0p], HAP 0.0* [0c 0q 0f 0s 0p], MICP 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
