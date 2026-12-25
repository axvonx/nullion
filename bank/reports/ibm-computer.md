# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: IBM.

## ibm-computer

251 candidates; 171 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| IBM Watson | 1 | 74 | 36 | 0.86 | npe | counts | npe | — |
| IBM PC | 7 | 78 | 2 | 0.82 | npe | counts | off-by-one | — |
| IBM Blue Gene | 0 | 79 | 18 | 0.80 | npe | counts | leak | — |
| IBM Z | 12 | 30 | 2 | 0.76 | npe | counts | leak | — |
| IBM Power Systems | 4 | 5 | 5 | 0.70 | leak | judge | leak | — |
| iSeries | 7 | 5 | 3 | 0.65 | leak | judge | leak | — |
| IBM System/360 | 1 | 44 | 1 | 0.57 | npe | counts | off-by-one | — |
| IBM RS/6000 SP ⚠ counts said npe | 0 | 29 | 2 | 0.56 | race | judge (override) | race | — |
| IBM System/370 | 0 | 24 | 2 | 0.54 | leak | counts | leak | — |
| IBM 7030 Stretch | 0 | 3 | 5 | 0.53 | race | judge | race | — |
| IBM BladeCenter | 5 | 3 | 2 | 0.52 | leak | judge | leak | — |
| IBM System p | 10 | 22 | 0 | 0.49 | leak | counts | npe | — |
| Mira | 0 | 1 | 4 | 0.42 | race | judge | race | — |
| IBM PC AT | 1 | 8 | 1 | 0.42 | leak | judge | leak | — |
| IBM eServer | 1 | 31 | 0 | 0.38 | leak | counts | race | — |
| Summit | 0 | 1 | 3 | 0.37 | leak | judge | leak | — |
| IBM 704 | 0 | 8 | 1 | 0.36 | leak | judge | leak | — |
| IBM AS/400 | 0 | 8 | 1 | 0.36 | off-by-one | judge | off-by-one | — |
| IBM 3090 | 0 | 42 | 0 | 0.35 | leak | counts | leak | — |
| IBM 1130 | 0 | 2 | 2 | 0.35 | race | judge | race | — |
| IBM 7950 Harvest | 0 | 1 | 2 | 0.31 | heisenbug | judge | heisenbug | — |
| JUQUEEN | 0 | 1 | 2 | 0.31 | heisenbug | judge | heisenbug | — |
| IBM System z9 | 0 | 26 | 0 | 0.31 | race | counts | leak | — |
| IBM 709 | 0 | 4 | 1 | 0.30 | leak | judge | leak | — |
| IBM System 9000 | 0 | 18 | 0 | 0.27 | race | counts | heisenbug | — |
| IBM z13 | 0 | 17 | 0 | 0.27 | race | counts | leak | — |
| IBM 650 | 0 | 16 | 0 | 0.26 | race | counts | leak | — |
| IBM z14 | 0 | 15 | 0 | 0.26 | race | counts | race | — |
| IBM RS/6000 ⚠ counts said race | 0 | 14 | 0 | 0.25 | npe | judge (override) | npe | — |
| IBM z196 | 0 | 14 | 0 | 0.25 | race | counts | leak | — |
| IBM z15 | 0 | 10 | 0 | 0.22 | race | counts | leak | — |
| IBM 308X | 0 | 9 | 0 | 0.21 | race | judge | race | — |
| IBM 7090 | 0 | 8 | 0 | 0.20 | leak | judge | leak | — |
| ThinkPad ⚠ counts said heisenbug | 18 | 0 | 0 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| IBM 701 | 0 | 7 | 0 | 0.19 | off-by-one | judge | off-by-one | — |
| IBM System/38 | 0 | 6 | 0 | 0.18 | race | judge | race | — |
| IBM System/360 Model 67 | 0 | 6 | 0 | 0.18 | race | judge | race | — |
| IBM PC XT | 0 | 5 | 0 | 0.17 | npe | judge | npe | — |
| IBM System/390 | 0 | 5 | 0 | 0.17 | leak | judge | leak | — |
| IBM 9672 | 0 | 5 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| IBM System x | 2 | 1 | 0 | 0.16 | leak | judge | leak | — |
| IBM 7094 | 0 | 0 | 1 | 0.15 | leak | judge | leak | — |
| IBM 1620 | 0 | 4 | 0 | 0.15 | leak | judge | leak | — |
| IBM 305 RAMAC | 0 | 4 | 0 | 0.15 | leak | judge | leak | — |
| IBM 7070 | 0 | 4 | 0 | 0.15 | race | judge | race | — |
| IBM System/360 Model 30 | 0 | 4 | 0 | 0.15 | race | judge | race | — |
| ES/9000 | 0 | 4 | 0 | 0.15 | race | judge | race | — |
| IBM Series/1 | 0 | 3 | 0 | 0.13 | race | judge | race | — |
| IBM RT PC | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| Deep Blue | 0 | 2 | 0 | 0.10 | npe | judge | npe | — |
| IBM 1500 | 0 | 2 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| IBM zEC12 | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| IBM PS/2 | 0 | 2 | 0 | 0.10 | npe | judge | npe | — |
| IBM System/370 Model 145 | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| IBM System/370 Model 165 | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| IBM 705 | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| IBM 1401 | 0 | 2 | 0 | 0.10 | npe | judge | npe | — |
| Cyclops64 | 0 | 2 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| IBM 5100 | 0 | 1 | 0 | 0.06 | womm | pin | race | — |
| IBM 5550 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| ASCI Blue Pacific | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IBM 1800 Data Acquisition and Control System | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IBM 702 | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| IBM 8100 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IBM CPC | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IBM System/32 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Roadrunner | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| IBM z10 | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| IBM 3270 PC | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IBM PS/2 Model 80 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IBM 303X | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| IBM 4300 | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| IBM System/360 Model 25 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IBM System/360 Model 75 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IBM System/360 Model 91 | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| IBM 1440 | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| IBM 7074 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| System/370 Model 125 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IBM 4381 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IBM 3790 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| ThinkPad X series | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| ThinkPad T42 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| IBM Displaywriter System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Palm Top PC 110 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AN/FSQ-31 SAC Data Processing System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AN/FSQ-32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AN/FSQ-7 Combat Direction Central ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AN/FSQ-8 Combat Control Central ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASC Purple ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ASCI White ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aquasar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bluefire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deep Thought ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fermi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Galileo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gemini Guidance Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harvard Mark I ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM 5110 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 5120 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 5280 Distributed Data System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 5520 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 603 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 604 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 608 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 610 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 7040 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 7080 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 7700 Data Acquisition System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 8000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 801 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Advanced/36 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM IntelliStation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM M44/44X | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| IBM Naval Ordnance Research Calculator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Q System One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Q System Two ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM RAD6000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM SSEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/23 Datamaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM System/34 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM System/36 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM System/4 Pi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JUGENE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Launch Vehicle Digital Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magerit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MareNostrum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pico ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PureSystems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sequoia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shaheen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sierra ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SuperMUC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yellowstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Aptiva ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM JX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM NetVista ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM PC Convertible ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM PCjr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| IBM PCradio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM PS/2 Model 25 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/2 Model 30 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM PS/55 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/ValuePoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Portable Personal Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ThinkPad 560 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 600 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThinkPad 700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThinkPad 701 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThinkPad 750 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 770 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad A series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThinkPad Power Series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad R series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThinkPad T series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ThinkPad TransNote ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad i Series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 9020 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 9370 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Multiprise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/360 Model 195 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/360 Model 20 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/360 Model 22 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/360 Model 40 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM System/360 Model 44 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/360 Model 50 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM System/360 Model 65 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM System/360 Model 85 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM System/370 Model 115 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/370 Model 135 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/370 Model 148 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/370 Model 155 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM System/370 Model 168 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Intelligent Cluster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1410 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM 1450 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1460 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM 1240 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1420 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 7010 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 7072 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 7044 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 7094 II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 605 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 607 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 609 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 628 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System/360 Model 95 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System/370 Model 138 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System/370 Model 158 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| System/370 Model 195 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 3083 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 4321 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 4331 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 4361 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PC XT/286 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/88 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM ThinkCentre ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM System Cluster 1350 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM OpenPower ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Kittyhawk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Office System/6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Relay Calculator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASC-15 Titan II Guidance Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Saturn Guidance Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skylab Onboard Computers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Space Shuttle General Purpose Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AN/ASQ-155 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1710 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1720 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 5531 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 7531 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM TouchMobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 700/7000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Leapfrog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/2 Model 50 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/2 Model 55 SX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/2 Model 60 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/2 Model 70 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/2 Model CL57 SX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/2 Model L40 SX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/2 E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/2 Note ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM PS/55 Note ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 220 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 240 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 310 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 350 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 360 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 365 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 380 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 570 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 755 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad 760 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad G series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad T20 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad T41 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkPad T43 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM System/370-XA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Deep Thunder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QCDOC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM eServer 32x ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM CPC-II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 7532 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 7552 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 9003 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM SurePOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): IBM RS/6000 (counts said race, now npe), ThinkPad (counts said heisenbug, now off-by-one), IBM RS/6000 SP (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## ibm-computer
_Name an IBM computer_

Works on my machine:
- [ ] IBM 7030 Stretch
- [ ] IBM 5100
- [ ] IBM PCjr
- [ ] IBM Blue Gene
- [ ] IBM 650
- [ ] IBM 1130
- [ ] IBM Deep Blue
- [ ] IBM ASCC
- [ ] IBM NORC
- [ ] IBM SSEC
- [ ] other: 

Bit Flip:
- [ ] Launch Vehicle Digital Computer
- [ ] IBM M44/44X
- [ ] IBM PCradio
- [ ] Gemini Guidance Computer
- [ ] IBM System/4 Pi
- [ ] IBM Kittyhawk
- [ ] System/23 Datamaster
- [ ] IBM 610
- [ ] IBM CPC
- [ ] IBM 7950
- [ ] IBM RAD6000
- [ ] IBM Relay Calculator
- [ ] AN/FSQ-32
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 0 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 48 |
| aliases | done | 39 |
| recall | failed | 57 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: IBM ThinkCentre (ThinkCentre desktops were launched in 2005 and continued under Lenovo; the line is mainly Lenovo's. Evidence is category-based, but it is not clearly an IBM computer under the scope, and the tier is too high anyway.).

## Pipeline report

Generated 2026-12-06 19:20 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/ibm-computer.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 8 aliases claimed by two candidates were kept on one only: IBM RS/6000 (of IBM System p, kept by IBM RS/6000); RS/6000 (of IBM RS/6000, kept by IBM System p); RS6000 (of IBM RS/6000, kept by IBM System p); System z (of IBM System z9, kept by IBM Z); IBM System z (of IBM System z9, kept by IBM Z); System z10 (of IBM z10, kept by IBM System z9); IBM System z10 (of IBM z10, kept by IBM System z9); zEC12 (of IBM zEC12, kept by IBM z196)
- Bit Flip / Works on my machine are PRELIMINARY (IBM M44/44X; IBM 5100): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/ibm-computer.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 367, pass B kept 340 of 2812 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted; skipped: IBM Z (its names match 2 different answers); RS/6000 (its names match 2 different answers) |
| head recall | PASS | head 31/33 well-known probe answers playable (94%, bar 80% for claude-sonnet-5-5); all depths 84/89 (94%); 1 Inbox-only, 4 added to the Inbox; misses: IBM Cyclops64, IBM z16, IBM LinuxONE, IBM Vulcan, IBM RP3 (design/recall/ibm-computer-probe.md) |
| link coverage | PASS | 192/247 answers have an article (192 found now) (78%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 247 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 25 | 25 |
| Race condition | 63 | 63 |
| Heisenbug | 143 | 143 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 8.

Source gaps (report only, adopting a source is the owner's call): 9 listed answers the bank lacks; 21 proposed sources exist (design/source-audit/ibm-computer.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: IBM M44/44X**: first: One of the first virtual-machine systems: a modified IBM 7044 paged memory to give each user a simulated 44X machine, and it is often credited with coining the term "virtual machine".
- **Works on my machine: IBM 5100** (joke): Known as the machine the 'time traveler' John Titor claimed to need to fetch from 1975, so players bring it up as an in-joke, and an ordinary player would not sincerely type it.

Contenders:

- Bit Flip: IBM 1620: oddity: The IBM 1620 had no adder circuitry and did arithmetic by looking up results in tables held in core memory, which earned it the nickname CADET ("Can't Add, Doesn't Even Try").
- Bit Flip: ThinkPad 701: oddity: The ThinkPad 701 had the "butterfly" TrackWrite keyboard, which split and slid outward as the lid opened, so a full-size keyboard fit a subnotebook body.
- Works on my machine: IBM 7030 Stretch: Insiders cite it as IBM's famous commercial failure that still seeded later designs, but it is a textbook answer that tech-literate players often type sincerely, so it only nearly passes.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## ibm-computer
_Name an IBM computer_

Works on my machine:
- [ ] IBM 7030 Stretch
- [ ] IBM 5100
- [ ] IBM PCjr
- [ ] IBM Blue Gene
- [ ] IBM 650
- [ ] IBM 1130
- [ ] IBM Deep Blue
- [ ] IBM ASCC
- [ ] IBM NORC
- [ ] IBM SSEC
- [ ] other: 

Bit Flip:
- [ ] Launch Vehicle Digital Computer
- [ ] IBM M44/44X
- [ ] IBM PCradio
- [ ] Gemini Guidance Computer
- [ ] IBM System/4 Pi
- [ ] IBM Kittyhawk
- [ ] System/23 Datamaster
- [ ] IBM 610
- [ ] IBM CPC
- [ ] IBM 7950
- [ ] IBM RAD6000
- [ ] IBM Relay Calculator
- [ ] AN/FSQ-32
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 0 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 48 |
| aliases | done | 39 |
| recall | done | 16 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): ThinkPad T43, IBM Deep Thunder, Cyclops64, IBM z16, IBM LinuxONE, IBM RP3.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/ibm-computer.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:46 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (31): IBM SurePOS, IBM Vulcan, ASCI Purple, IBM 3084, IBM 5540, IBM BladeCenter HS20, IBM BladeCenter HS22, IBM BladeCenter LS21, IBM Network Station, IBM Power 775, IBM Power 795, IBM Power E1080, IBM Power S1022, IBM Power System AC922, IBM Power System S822LC, IBM Quantum System Two, IBM System x iDataPlex, IBM System x3550, IBM System x3650, IBM System x3850, IBM pSeries 690, IBM z17, Lassen, IBM Power 750, IBM Power E1050, IBM Power E980, IBM Power S922, IBM Power S924, IBM ThinkPad 755C, IBM ThinkPad A31, IBM ThinkPad X31.
- Folded into an existing answer as an alias (1): IBM Power System E980 -> IBM Power E980.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ibm-computer.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:07 UTC (Sonnet; its 18 unsure to Opus, which answered 17; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (218): IBM 1400 series, IBM 1620 Model II, IBM 3031, IBM 3032, IBM 3270 AT, IBM 3730, IBM 4614 SureOne, IBM 4680 Store System, IBM 4683, IBM 4693, IBM 4694, IBM 4695, IBM 4952, IBM 5281, IBM 5285, IBM 5288, IBM 5362, IBM 5363, IBM 5364, IBM 5530, IBM 5535, IBM 5541, IBM 5551, IBM 5560, IBM 5561, IBM 6151, IBM 6152 Academic System, IBM 700 series, IBM 7437, IBM 7740, IBM 9373, IBM 9375, IBM 9377, IBM 9401, IBM AP-1, IBM AP-101, IBM AP-101B, IBM AP-101C, IBM AP-101F, IBM AP-101S, IBM AP-102, IBM AP-102A, IBM AT/370, IBM ES/9371, IBM PC XT Model 286, IBM PS/2 CL57SX, IBM PS/2 L40 SX, IBM PS/Note 425, IBM Personal Computer XT/370, IBM System 9001, IBM System 9002, IBM System 9003, IBM System/3 Model 10, IBM System/3 Model 12, IBM System/3 Model 15, IBM System/3 Model 4, IBM System/3 Model 6, IBM System/3 Model 8, IBM System/360 Model 95, IBM System/370 Model 125, IBM System/370 Model 138, IBM System/370 Model 195, IBM System/MIL-370, IBM WorkPad z50, IBM XT/370, PS/55 T22SX, RS/6000 Model 860, RS/6000 Model N40, System/390 G5, ThinkPad 130, ThinkPad 200 series, ThinkPad 230Cs, ThinkPad 235, ThinkPad 340, ThinkPad 345, ThinkPad 360C, ThinkPad 360CE, ThinkPad 360CS, ThinkPad 360CSE, ThinkPad 360P, ThinkPad 360PE, ThinkPad 365C, ThinkPad 365CD, ThinkPad 365CS, ThinkPad 365CSD, ThinkPad 365E, ThinkPad 365X, ThinkPad 365XD, ThinkPad 370, ThinkPad 370C, ThinkPad 380D, ThinkPad 380E, ThinkPad 380ED, ThinkPad 380XD, ThinkPad 380Z, ThinkPad 385, ThinkPad 385XD, ThinkPad 390, ThinkPad 390E, ThinkPad 390X, ThinkPad 500 series, ThinkPad 510, ThinkPad 530CS, ThinkPad 550BJ, ThinkPad 555BJ, ThinkPad 560E, ThinkPad 560X, ThinkPad 560Z, ThinkPad 570E, ThinkPad 600E, ThinkPad 600X, ThinkPad 700 series, ThinkPad 700T, ThinkPad 710T, ThinkPad 720, ThinkPad 720C, ThinkPad 730, ThinkPad 730T, ThinkPad 750C, ThinkPad 750Ce, ThinkPad 750Cs, ThinkPad 750P, ThinkPad 755CD, ThinkPad 755CDV, ThinkPad 755CE, ThinkPad 755CSE, ThinkPad 755CV, ThinkPad 755CX, ThinkPad 760C, ThinkPad 760CD, ThinkPad 760E, ThinkPad 760ED, ThinkPad 760EL, ThinkPad 760ELD, ThinkPad 760L, ThinkPad 760LD, ThinkPad 760XD, ThinkPad 760XL, ThinkPad 765, ThinkPad 765D, ThinkPad 770E, ThinkPad 770ED, ThinkPad 770X, ThinkPad 770Z, ThinkPad 800, ThinkPad 820, ThinkPad 821, ThinkPad 822, ThinkPad 823, ThinkPad 851, ThinkPad 860, ThinkPad 861, ThinkPad A20m, ThinkPad A20p, ThinkPad A21e, ThinkPad A21m, ThinkPad A22e, ThinkPad A22p, ThinkPad A30p, ThinkPad A31p, ThinkPad G40, ThinkPad G41, ThinkPad G50, ThinkPad R30, ThinkPad R31, ThinkPad R32, ThinkPad R40, ThinkPad R40e, ThinkPad R50e, ThinkPad R50p, ThinkPad R51, ThinkPad R52, ThinkPad S30, ThinkPad S31, ThinkPad T21, ThinkPad T22, ThinkPad T43p, ThinkPad X21, ThinkPad X30, ThinkPad i Series 1124, ThinkPad i Series 1157, ThinkPad i1200, ThinkPad i1210, ThinkPad i1230, ThinkPad i1250, ThinkPad i1260, ThinkPad i1300, ThinkPad i1330, ThinkPad i1370, ThinkPad i1400, ThinkPad i1410, ThinkPad i1411, ThinkPad i1412, ThinkPad i1420, ThinkPad i1421, ThinkPad i1422, ThinkPad i1441, ThinkPad i1442, ThinkPad i1450, ThinkPad i1451, ThinkPad i1452, ThinkPad i1460, ThinkPad i1472, ThinkPad i1480, ThinkPad i1482, ThinkPad i1483, ThinkPad i1492, ThinkPad i1512, ThinkPad i1540, ThinkPad i1541, ThinkPad i1542, ThinkPad i1552, ThinkPad i1560, ThinkPad i1562, ThinkPad i1592, ThinkPad i1720, ThinkPad i1721, WorkPad Z50.
- Folded into an existing answer as an alias (85): AS/400 9401-150 -> IBM AS/400, AS/400 9401-P03 -> IBM AS/400, AS/400 9402-400 -> IBM AS/400, AS/400 9406-170 -> IBM AS/400, IBM 1130 Model 1A -> IBM 1130, IBM 1130 Model 1B -> IBM 1130, IBM 1130 Model 2A -> IBM 1130, IBM 1130 Model 2B -> IBM 1130, IBM 1130 Model 2C -> IBM 1130, IBM 1130 Model 2D -> IBM 1130, IBM 1130 Model 3B -> IBM 1130, IBM 1130 Model 3C -> IBM 1130, IBM 1130 Model 3D -> IBM 1130, IBM 1130 Model 4 -> IBM 1130, IBM 1130 Model 4A -> IBM 1130, IBM 1130 Model 4B -> IBM 1130, IBM 1401G -> IBM 1401, IBM 1620 Model I -> IBM 1620, IBM 3033 AP -> IBM 303X, IBM 3033 MP -> IBM 303X, IBM 3033-N -> IBM 303X, IBM 3090 Model 600J -> IBM 3090, IBM 3090 Model 600S -> IBM 3090, IBM 3270 PC/G -> IBM 3270 PC, IBM 3270 PC/GX -> IBM 3270 PC, IBM 5110 Model 1 -> IBM 5110, IBM 5110 Model 2 -> IBM 5110, IBM 5110 Model 3 -> IBM 5120, IBM 5150 PC -> IBM PC, IBM 5360-A -> IBM System/36, IBM 5360-D -> IBM System/36, IBM 650 RAMAC -> IBM 650, IBM 6580 Displaywriter System -> IBM Displaywriter System, IBM 701A -> IBM 701, IBM 705 I -> IBM 705, IBM 705 II -> IBM 705, IBM 705 III -> IBM 705, IBM 9020A -> IBM 9020, IBM Displaywriter System 6580 -> IBM Displaywriter System, IBM ES/3090 -> IBM 3090, IBM ES/4300 -> IBM 4300, IBM ES/4381 -> IBM 4300, IBM ES/9370 -> IBM 9370, IBM PC Convertible Model 2 -> IBM PC Convertible, IBM PC Convertible Model 3 -> IBM PC Convertible, IBM PS/2 Model 30 286 -> IBM PS/2 Model 30, IBM RT PC Model 010 -> IBM RT PC, IBM RT PC Model 020 -> IBM RT PC, IBM RT PC Model 025 -> IBM RT PC, IBM RT PC Model 115 -> IBM RT PC, IBM RT PC Model 125 -> IBM RT PC, IBM RT PC Model 130 -> IBM RT PC, IBM RT PC Model 135 -> IBM RT PC, IBM RT PC Model A25 -> IBM RT PC, IBM RT PC Model B25 -> IBM RT PC, IBM RT PC Model B35 -> IBM RT PC, IBM Selective Sequence Electronic Calculator -> IBM SSEC, IBM System/360 Model 65M -> IBM System/360 Model 67, IBM System/360 Model 67-1 -> IBM System/360 Model 67, IBM System/360 Model 67-2 -> IBM System/360 Model 67, IBM System/370 Model 135-3 -> IBM System/370 Model 135, IBM System/370 Model 155-II -> IBM System/370 Model 155, IBM System/370 Model 165-II -> IBM System/370 Model 165, IBM ThinkPad 350C -> ThinkPad 350, ThinkPad 240X -> ThinkPad 240, ThinkPad 240Z -> ThinkPad 240, ThinkPad 300C -> ThinkPad 300, ThinkPad 310D -> ThinkPad 310, ThinkPad 310E -> ThinkPad 310, ThinkPad 310ED -> ThinkPad 310, IBM 1400 -> IBM 1400 series, IBM 3270 AT/G -> IBM 3270 AT, IBM 3270 AT/GX -> IBM 3270 AT, IBM AP-101S/G -> IBM AP-101S, IBM ES/9371 Model 010 -> IBM ES/9371, IBM ES/9371 Model 012 -> IBM ES/9371, IBM ES/9371 Model 014 -> IBM ES/9371, IBM ES/9371 Model 110 -> IBM ES/9371, IBM ES/9371 Model 112 -> IBM ES/9371, IBM ES/9371 Model 114 -> IBM ES/9371, IBM PS/Note 425C -> IBM PS/Note 425, IBM System/3 Model 15D -> IBM System/3 Model 15, ThinkPad 2521 -> ThinkPad 700T, ThinkPad i1124 -> ThinkPad i Series 1124, ThinkPad i1157 -> ThinkPad i Series 1157.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ibm-computer.md: 8.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
