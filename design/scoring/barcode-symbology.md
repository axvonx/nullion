# Scoring: barcode-symbology (Name a barcode type)

54 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 4 | 0 |
| npe | 4 (7%) | 6 | 0 |
| leak | 3 (6%) | 7 | 0 |
| race | 2 (4%) | 19 | 0 |
| heisenbug | 43 (80%) | 18 | 0 |

Same tier as today: 20/54 (37%).

## Off-by-one (2)

QR Code 4.9 [190190c 4229q 1f 0s], UPC 4.8 [8685c 0q 0f 0s]

## Null pointer exception (4)

EAN-13 3.1 [6892c 37q 0f 0s], Code 39 2.8 [3277c 54q 0f 0s], Code 128 2.6 [5477c 145q 0f 0s], Data Matrix 2.2 [6760c 133q 0f 0s]

## Memory leak (3)

Aztec Code 1.9 [2703c 31q 0f 0s], PDF417 1.9 [6078c 97q 1f 0s], Code 49 0.7 [21591c 0q 0f 0s]

## Race condition (2)

GS1 DataBar 0.7 [355c 11q 0f 0s], High Capacity Color Barcode 0.6 [1041c 11q 0f 0s]

## Heisenbug (43)

Code One 1.8 [0c 0q 0f 0s], Code 93 1.8 [325c 0q 0f 0s], Industrial 2 of 5 1.5 [102c 0q 0f 0s], Codabar 1.4 [715c 0q 0f 0s], Interleaved 2 of 5 1.4 [930c 0q 0f 0s], Data Logic 2 of 5 1.2 [0c 0q 0f 0s], POSTNET 1.2 [268c 0q 0f 0s], MaxiCode 1.1 [863c 0q 0f 0s], Patch Code 1.0 [129c 0q 0f 0s], JAB Code 1.0 [555c 0q 1f 0s], Han Xin Code 0.9 [0c 0q 0f 0s], IATA 2 of 5 0.9 [369c 0q 0f 0s], Codablock F 0.9 [72c 0q 0f 0s], Code 11 0.9 [211c 0q 0f 0s], Grid Matrix 0.8 [0c 0q 0f 0s], Cauzin Softstrip 0.8 [332c 0q 0f 0s], Intelligent Mail barcode 0.8 [978c 0q 0f 0s], DotCode 0.8 [801c 0q 0f 0s], BC412 0.7 [0c 0q 0f 0s], Matrix 2 of 5 0.7 [100c 0q 0f 0s], Ultracode 0.7 [0c 0q 0f 0s], PLANET 0.7 [135c 0q 3f 0s], MSI Plessey 0.7 [151c 0q 0f 0s], Channel Code 0.7 [0c 0q 2f 0s], Code 16K 0.6 [33c 0q 0f 0s], Japan Post 0.6 [0c 0q 0f 0s], GS1 Composite 0.6 [0c 0q 1f 0s], Telepen 0.6 [59c 0q 0f 0s], Pharmacode 0.6 [224c 0q 0f 0s], KIX 0.6 [0c 0q 0f 0s], PostBar 0.6 [132c 0q 0f 0s], DataGlyph 0.5 [167c 0q 1f 0s], Australia Post 4-state 0.5 [0c 0q 0f 0s], Plessey 0.5 [1259c 0q 0f 0s], Pharmazentralnummer 0.5 [0c 0q 0f 0s], CyberCode 0.4 [94c 0q 0f 0s], Korea Post barcode 0.4 [0c 0q 0f 0s], Facing Identification Mark 0.4 [334c 0q 0f 0s], Code 32 0.4 [0c 0q 0f 0s], Royal Mail Mailmark 0.4 [0c 0q 0f 0s], RM4SCC 0.4 [291c 0q 0f 0s], DX film edge barcode 0.3 [0c 0q 0f 0s], ShotCode 0.0* [175c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
