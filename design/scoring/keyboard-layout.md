# Scoring: keyboard-layout (Name a keyboard layout)

57 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 5 (9%) | 5 | 0 |
| leak | 3 (5%) | 3 | 0 |
| race | 3 (5%) | 3 | 0 |
| heisenbug | 45 (79%) | 45 | 0 |

Same tier as today: 57/57 (100%).

## Off-by-one (1)

QWERTY 6.5 [27033c 67q 0f 0s]

## Null pointer exception (5)

Dvorak 4.1 [0c 155q 0f 0s], Colemak 2.1 [2946c 20q 1f 0s], Programmer Dvorak 2.1 [0c 0q 2f 0s], AZERTY 2.0* [7789c 0q 0f 0s], QWERTZ 2.0* [3680c 0q 0f 0s]

## Memory leak (3)

Arabic 1.8 [0c 2358q 0f 0s], Hebrew 1.6 [0c 833q 0f 0s], Urdu 0.9 [981c 97q 0f 0s]

## Race condition (3)

JCUKEN 1.9 [2051c 0q 0f 0s], Georgian 0.7 [117c 25q 0f 0s], Halmak 0.6 [0c 0q 1f 1113s]

## Heisenbug (45)

German extended 1.6 [610c 0q 0f 0s], Turkish Q 1.5 [0c 0q 0f 0s], Japanese kana layout 1.4 [0c 0q 0f 0s], Canadian French 1.4 [0c 0q 0f 0s], Workman 1.4 [0c 0q 2f 0s], BÉPO 1.4 [591c 0q 1f 0s], Romanian 1.4 [329c 0q 0f 0s], ABNT2 1.4 [0c 0q 0f 0s], Ergo-L 1.2 [0c 0q 0f 0s], Latin International 1.2 [459c 0q 0f 0s], InScript 1.2 [895c 0q 0f 0s], Neo 1.1 [532c 0q 0f 0s], Sebeolsik 1.1 [0c 0q 0f 0s], Turkish F-keyboard 1.1 [597c 0q 0f 0s], Hangul 2-set 1.1 [0c 0q 0f 0s], Colemak-DH 1.1 [0c 0q 2f 0s], KALQ 1.0 [71c 0q 0f 0s], FITALY 1.0 [85c 0q 0f 0s], NICOLA 1.0 [0c 0q 0f 0s], Norman 0.9 [0c 0q 1f 0s], Icelandic 0.9 [415c 0q 0f 0s], Minimak 0.8 [0c 0q 0f 0s], EurKEY 0.8 [559c 0q 1f 0s], Hangul 3-set 0.7 [0c 0q 0f 0s], HCESAR 0.6 [221c 0q 0f 0s], Capewell 0.6 [0c 0q 0f 0s], Blickensderfer 0.5 [436c 0q 0f 0s], Bulgarian Phonetic 0.5 [0c 0q 0f 0s], MessagEase 0.5 [241c 0q 0f 0s], ISIRI 2901 0.5 [0c 0q 0f 0s], Albanian keyboard layout 0.5 [114c 0q 0f 0s], Khmer 0.5 [199c 0q 0f 0s], PLUM 0.5 [102c 0q 1f 0s], TIS-820 0.5 [0c 0q 0f 0s], CSA keyboard 0.5 [1037c 0q 0f 0s], Engram 0.4 [0c 0q 2f 0s], Kedmanee 0.4 [365c 0q 0f 0s], SKY 0.4 [0c 0q 0f 0s], Tamil 99 0.4 [250c 0q 0f 0s], Pattachote 0.4 [235c 0q 0f 0s], Intellark 0.4 [33c 0q 0f 0s], Jawi 0.3 [95c 0q 0f 0s], Swarachakra 0.3 [63c 0q 0f 0s], ECMA-23 0.3 [0c 0q 0f 0s], Dzongkha 0.2 [95c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
