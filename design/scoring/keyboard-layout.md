# Scoring: keyboard-layout (Name a keyboard layout)

57 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 5 (9%) | 5 | 0 |
| leak | 3 (5%) | 3 | 0 |
| race | 4 (7%) | 3 | 0 |
| heisenbug | 44 (77%) | 45 | 0 |

Same tier as today: 56/57 (98%).

## Off-by-one (1)

QWERTY 6.5 [27033c 67q 0f 0s 545p]

## Null pointer exception (5)

Dvorak 4.1 [0c 155q 0f 0s 327p], Colemak 2.1 [2946c 20q 1f 0s 118p], Programmer Dvorak 2.1 [0c 0q 2f 0s 3p], AZERTY 2.0* [7789c 0q 0f 0s 59p], QWERTZ 2.0* [3680c 0q 0f 0s 32p]

## Memory leak (3)

Arabic 1.8 [0c 2358q 0f 0s 2p], Hebrew 1.6 [0c 833q 0f 0s 1p], Urdu 0.9 [981c 97q 0f 0s 0p]

## Race condition (4)

JCUKEN 1.9 [2051c 0q 0f 0s 2p], Colemak-DH 1.1 [0c 0q 2f 0s 22p], Georgian 0.7 [117c 25q 0f 0s 0p], Halmak 0.6 [0c 0q 1f 1113s 1p]

## Heisenbug (44)

German extended 1.6 [610c 0q 0f 0s 0p], Turkish Q 1.5 [0c 0q 0f 0s 0p], Japanese kana layout 1.4 [0c 0q 0f 0s 0p], Canadian French 1.4 [0c 0q 0f 0s 0p], Workman 1.4 [0c 0q 2f 0s 0p], BÉPO 1.4 [591c 0q 1f 0s 5p], Romanian 1.4 [329c 0q 0f 0s 0p], ABNT2 1.4 [0c 0q 0f 0s 4p], Ergo-L 1.2 [0c 0q 0f 0s 0p], Latin International 1.2 [459c 0q 0f 0s 0p], InScript 1.2 [895c 0q 0f 0s 0p], Neo 1.1 [532c 0q 0f 0s 0p], Sebeolsik 1.1 [0c 0q 0f 0s 0p], Turkish F-keyboard 1.1 [597c 0q 0f 0s 0p], Hangul 2-set 1.1 [0c 0q 0f 0s 0p], KALQ 1.0 [71c 0q 0f 0s 1p], FITALY 1.0 [85c 0q 0f 0s 3p], NICOLA 1.0 [0c 0q 0f 0s 0p], Norman 0.9 [0c 0q 1f 0s 0p], Icelandic 0.9 [415c 0q 0f 0s 2p], Minimak 0.8 [0c 0q 0f 0s 0p], EurKEY 0.8 [559c 0q 1f 0s 7p], Hangul 3-set 0.7 [0c 0q 0f 0s 0p], HCESAR 0.6 [221c 0q 0f 0s 0p], Capewell 0.6 [0c 0q 0f 0s 0p], Blickensderfer 0.5 [436c 0q 0f 0s 1p], Bulgarian Phonetic 0.5 [0c 0q 0f 0s 0p], MessagEase 0.5 [241c 0q 0f 0s 6p], ISIRI 2901 0.5 [0c 0q 0f 0s 0p], Albanian keyboard layout 0.5 [114c 0q 0f 0s 0p], Khmer 0.5 [199c 0q 0f 0s 0p], PLUM 0.5 [102c 0q 1f 0s 0p], TIS-820 0.5 [0c 0q 0f 0s 0p], CSA keyboard 0.5 [1037c 0q 0f 0s 2p], Engram 0.4 [0c 0q 2f 0s 0p], Kedmanee 0.4 [365c 0q 0f 0s 1p], SKY 0.4 [0c 0q 0f 0s 0p], Tamil 99 0.4 [250c 0q 0f 0s 0p], Pattachote 0.4 [235c 0q 0f 0s 0p], Intellark 0.4 [33c 0q 0f 0s 0p], Jawi 0.3 [95c 0q 0f 0s 0p], Swarachakra 0.3 [63c 0q 0f 0s 0p], ECMA-23 0.3 [0c 0q 0f 0s 0p], Dzongkha 0.2 [95c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
