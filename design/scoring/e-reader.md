# Scoring: e-reader (Name an e-reader)

57 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 5 | 0 |
| npe | 9 (16%) | 6 | 0 |
| leak | 1 (2%) | 9 | 0 |
| race | 2 (4%) | 11 | 0 |
| heisenbug | 43 (75%) | 26 | 0 |

Same tier as today: 31/57 (54%).

## Off-by-one (2)

Kindle 6.0 [0c 0q 1f 0s 0p], Kindle Paperwhite 5.0 [13445c 0q 0f 0s 0p]

## Null pointer exception (9)

Kindle Oasis 3.0* [0c 0q 3f 0s 0p], Nook 2.8 [0c 0q 2f 0s 0p], Kindle Scribe 2.6 [0c 0q 1f 0s 0p], Kobo 2.5 [0c 10q 2f 0s 0p], reMarkable 2.2 [1829c 0q 6f 0s 0p], Sony Reader 2.0 [1252c 0q 0f 0s 0p], Kindle Voyage 2.0 [0c 0q 0f 0s 0p], Kobo Clara 2.0 [0c 0q 6f 0s 0p], Kindle Keyboard 2.0* [0c 0q 0f 0s 0p]

## Memory leak (1)

Icarus Reader 0.5 [0c 61q 1f 0s 0p]

## Race condition (2)

Onyx Boox 1.9 [3117c 0q 4f 0s 0p], PocketBook 1.4 [1584c 0q 0f 0s 0p]

## Heisenbug (43)

Kobo Libra 1.9 [0c 0q 0f 0s 0p], Kindle DX 1.9 [0c 2q 0f 0s 0p], Kobo Aura 1.7 [738c 0q 0f 0s 0p], Kobo Glo 1.6 [589c 0q 0f 0s 0p], Nook GlowLight 1.5 [0c 0q 0f 0s 0p], Kobo Forma 1.4 [0c 0q 0f 0s 0p], Kindle Colorsoft 1.3 [0c 0q 0f 0s 0p], Kobo Aura One 1.3 [0c 0q 0f 0s 0p], Kobo Aura H2O 1.3 [0c 0q 0f 0s 0p], Nook GlowLight Plus 1.3 [0c 0q 0f 0s 0p], iRex iLiad 1.2 [161c 0q 0f 0s 0p], Boox Go 1.1 [0c 0q 0f 0s 0p], Koobe 1.0 [0c 0q 0f 0s 0p], Tolino 1.0 [0c 0q 0f 0s 0p], Cybook 1.0 [31c 0q 0f 0s 0p], Sony Digital Paper 1.0 [242c 0q 0f 0s 0p], iRiver Story 0.9 [96c 0q 0f 0s 0p], Rocket eBook 0.8 [633c 0q 0f 0s 0p], Kindle Scribe Colorsoft 0.8 [0c 0q 0f 0s 0p], Hanlin eReader 0.8 [81c 0q 0f 0s 0p], Woxter Paperlight 0.7 [0c 0q 0f 0s 0p], Condor eGriver 0.7 [44c 0q 0f 0s 0p], Papyre 0.7 [0c 0q 0f 0s 0p], Ectaco jetBook 0.7 [113c 0q 0f 0s 0p], Qumo Libro 0.6 [0c 0q 0f 0s 0p], Digital Reader 1000 0.6 [0c 0q 0f 0s 0p], BeBook 0.6 [31c 0q 1f 0s 0p], SoftBook 0.6 [56c 0q 0f 0s 0p], EnTourage eDGe 0.6 [65c 0q 0f 0s 0p], Prestigio Nobile 0.6 [0c 0q 0f 0s 0p], Franklin eBookMan 0.5 [46c 0q 0f 0s 0p], Lbook 0.5 [0c 0q 0f 0s 0p], Gmini MagicBook 0.5 [0c 0q 0f 0s 0p], Alex eReader 0.5 [0c 0q 0f 0s 0p], Elonex eBook 0.4 [0c 0q 0f 0s 0p], Astak EZ Reader 0.4 [0c 0q 0f 0s 0p], Samsung Papyrus 0.4 [0c 0q 0f 0s 0p], EClicto 0.4 [0c 0q 0f 0s 0p], eSlick 0.4 [15c 0q 0f 0s 0p], FLEPia 0.3 [0c 0q 0f 0s 0p], COOL-ER 0.3 [20c 0q 0f 0s 0p], Medion OYO 0.3 [0c 0q 0f 0s 0p], Pandigital Novel 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
