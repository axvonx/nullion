# Scoring: apple-macintosh-model (Name an Apple Macintosh model)

65 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (6%) | 4 | 0 |
| npe | 17 (26%) | 17 | 0 |
| leak | 2 (3%) | 2 | 0 |
| race | 6 (9%) | 6 | 0 |
| heisenbug | 36 (55%) | 36 | 0 |

Same tier as today: 65/65 (100%).

## Off-by-one (4)

iMac 5.6 [0c 235q 0f 0s], MacBook Pro 5.1 [21895c 1010q 0f 0s], MacBook Air 5.1 [16228c 168q 0f 0s], Mac Pro 5.0* [0c 54q 0f 0s]

## Null pointer exception (17)

Mac mini 4.1 [0c 173q 0f 0s], iMac G3 3.0* [15038c 0q 0f 0s], Macintosh Plus 2.8 [4183c 0q 0f 0s], iMac G5 2.6 [4689c 0q 0f 0s], Macintosh 128K 2.6 [13798c 0q 0f 0s], Mac Studio 2.6 [9223c 0q 0f 0s], iBook G3 2.5 [0c 0q 0f 0s], Power Mac G3 2.5 [0c 0q 0f 0s], iBook G4 2.5 [0c 0q 0f 0s], Power Mac G5 2.4 [4687c 0q 0f 0s], Macintosh Classic 2.4 [3280c 12q 0f 0s], iMac Pro 2.3 [0c 0q 0f 0s], Macintosh SE 2.2 [3396c 2q 2f 0s], PowerBook G4 Titanium 2.1 [0c 0q 0f 0s], Mac Pro (Late 2013) 2.1 [0c 0q 0f 0s], eMac 2.1 [3278c 0q 0f 0s], Macintosh II 2.0 [3023c 0q 0f 0s]

## Memory leak (2)

iMac G4 2.0 [14696c 0q 0f 0s], Xserve 1.4 [2606c 49q 0f 0s]

## Race condition (6)

Macintosh 512K 1.9 [3280c 0q 0f 0s], Power Mac G4 Cube 1.7 [2863c 0q 0f 0s], Macintosh Color Classic 1.7 [2289c 0q 0f 0s], Macintosh Classic II 1.3 [2229c 0q 0f 0s], Macintosh Portable 1.2 [2213c 0q 0f 0s], Twentieth Anniversary Macintosh 0.8 [1844c 0q 0f 0s]

## Heisenbug (36)

Macintosh LC 1.8 [1313c 0q 0f 0s], PowerBook 170 1.6 [0c 0q 0f 0s], Macintosh IIci 1.6 [930c 0q 0f 0s], PowerBook 100 1.6 [1397c 0q 0f 0s], PowerBook 1400 1.6 [0c 0q 0f 0s], Macintosh IIsi 1.6 [681c 0q 0f 0s], Power Macintosh 6100 1.5 [0c 0q 0f 0s], Macintosh IIfx 1.5 [1149c 0q 0f 0s], PowerBook 5300 1.5 [0c 0q 0f 0s], Macintosh LC II 1.4 [0c 0q 0f 0s], Performa 6400 1.4 [0c 0q 0f 0s], Power Macintosh 7100 1.3 [0c 0q 0f 0s], Macintosh LC III 1.3 [0c 0q 0f 0s], Power Macintosh 7500 1.3 [0c 0q 0f 0s], Quadra 700 1.3 [0c 0q 0f 0s], PowerBook 2400c 1.3 [0c 0q 0f 0s], Quadra 800 1.3 [0c 0q 0f 0s], Power Macintosh 8100 1.2 [0c 0q 0f 0s], Power Macintosh 8600 1.2 [0c 0q 0f 0s], Quadra 630 1.2 [0c 0q 0f 0s], Power Macintosh 9500 1.2 [0c 0q 0f 0s], Macintosh Quadra 950 1.1 [0c 0q 0f 0s], Macintosh Server G4 1.1 [0c 0q 0f 0s], Macintosh IIvx 1.1 [0c 0q 0f 0s], Quadra 660AV 1.0 [0c 0q 0f 0s], PowerBook Duo 280c 1.0 [0c 0q 0f 0s], Macintosh 512Ke 0.9 [1164c 0q 0f 0s], Performa 475 0.9 [0c 0q 0f 0s], PowerBook Duo 230 0.9 [0c 0q 0f 0s], Macintosh Color Classic II 0.9 [0c 0q 0f 0s], Quadra 605 0.9 [0c 0q 0f 0s], Macintosh LC 475 0.8 [0c 0q 0f 0s], Macintosh TV 0.8 [740c 0q 0f 0s], Workgroup Server 95 0.7 [0c 0q 0f 0s], Workgroup Server 80 0.7 [0c 0q 0f 0s], Macintosh Centris 660AV 0.6 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
