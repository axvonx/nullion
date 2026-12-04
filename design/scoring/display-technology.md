# Scoring: display-technology (Name a display technology)

74 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (5%) | 4 | 0 |
| npe | 11 (15%) | 11 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 5 (7%) | 7 | 0 |
| heisenbug | 53 (72%) | 51 | 0 |

Same tier as today: 72/74 (97%).

## Off-by-one (4)

Liquid-crystal display 5.8 [14858c 0q 0f 0s], LED display 5.1 [2085c 0q 0f 0s], OLED 4.9 [17500c 2q 0f 0s], Cathode ray tube 4.5 [22017c 0q 0f 0s]

## Null pointer exception (11)

E Ink 3.0 [6772c 29q 0f 0s], Segment display 3.0* [7297c 77q 0f 0s], TFT LCD 3.0* [4316c 0q 0f 0s], LED video wall 2.9 [0c 0q 0f 0s], QLED 2.8 [0c 0q 0f 0s], Plasma display 2.8 [6646c 0q 6f 0s], Dot-matrix display 2.7 [1229c 97q 2f 0s], In-plane switching 2.5 [3344c 0q 0f 0s], Mini-LED 2.2 [0c 0q 0f 0s], Quantum dot display 2.2 [3598c 0q 0f 0s], Neon segment display 2.0 [0c 0q 0f 0s]

## Memory leak (1)

VA 1.5 [0c 3263q 0f 0s]

## Race condition (5)

Trinitron 1.8 [4302c 0q 0f 0s], MicroLED 1.8 [3307c 0q 0f 0s], Digital light processing 1.8 [2241c 0q 0f 0s], Vacuum fluorescent display 1.6 [2939c 0q 0f 0s], Split-flap display 1.1 [3101c 0q 0f 0s]

## Heisenbug (53)

QD-OLED 1.8 [0c 0q 0f 0s], WOLED 1.7 [0c 0q 0f 0s], Crystal LED 1.6 [67c 0q 0f 0s], Ch-LCD 1.6 [0c 0q 0f 0s], Electrophoretic display 1.4 [0c 0q 0f 0s], Holographic display 1.4 [699c 0q 0f 0s], Flip-disc display 1.2 [1217c 0q 0f 0s], Liquid vapor display 1.1 [11c 0q 0f 0s], Twisted nematic field effect 1.1 [953c 0q 0f 0s], Liquid crystal on silicon 1.0 [739c 0q 0f 0s], Segmented liquid-crystal display 1.0* [366c 0q 0f 0s], Nimo tube 1.0* [365c 0q 0f 0s], STN display 0.9 [952c 0q 0f 0s], 3LCD 0.9 [0c 0q 0f 0s], Fiber-optic display 0.9 [41c 0q 0f 0s], PMOLED 0.9 [0c 0q 0f 0s], Numitron 0.8 [0c 0q 0f 0s], Electroluminescent display 0.8 [757c 0q 0f 0s], Electrochromic display 0.8 [0c 0q 0f 0s], Storage tube 0.6 [244c 0q 0f 0s], Volumetric display 0.6 [1214c 0q 0f 0s], Transflective liquid-crystal display 0.6 [723c 0q 0f 0s], Virtual retinal display 0.6 [643c 0q 0f 0s], Skiatron 0.6 [113c 0q 0f 0s], Magic eye tube 0.6 [1104c 0q 1f 0s], Ferroelectric liquid crystal display 0.5 [187c 0q 0f 0s], Field-emission display 0.5 [595c 0q 0f 0s], Lightguide display 0.5 [111c 0q 0f 0s], Phosphorescent organic light-emitting diode 0.5 [208c 0q 0f 0s], Self-scan panel 0.5 [0c 0q 0f 0s], PALC 0.4 [148c 0q 0f 0s], D-ILA 0.4 [0c 0q 0f 0s], Beam-index tube 0.4 [172c 0q 0f 0s], Dekatron 0.4 [692c 0q 0f 0s], Electrowetting 0.3 [461c 0q 0f 0s], Penetron 0.3 [152c 0q 0f 0s], Fog display 0.3 [148c 0q 0f 0s], Interferometric modulator display 0.3 [242c 0q 2f 0s], Chromatron 0.3 [188c 0q 0f 0s], Guest-host display 0.3 [12c 0q 0f 0s], Scotophor 0.3 [137c 0q 0f 0s], Grating light valve 0.3 [50c 0q 0f 0s], Quintrix 0.3 [197c 0q 0f 0s], Surface-conduction electron-emitter display 0.2 [1217c 0q 0f 0s], Blue phase mode LCD 0.2 [91c 0q 0f 0s], Aiken tube 0.2 [196c 0q 0f 0s], Heliodisplay 0.2 [100c 0q 0f 0s], Dynamic scattering mode 0.2 [52c 0q 0f 0s], Gyricon 0.2 [218c 0q 0f 0s], Flying-spot store 0.2 [0c 0q 0f 0s], ZBD 0.1 [0c 0q 0f 0s], Eidophor 0.1 [608c 0q 0f 0s], Panaplex 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
