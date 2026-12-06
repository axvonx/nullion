# Scoring: character-encoding (Name a character encoding)

422 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (1%) | 4 | 0 |
| npe | 13 (3%) | 13 | 0 |
| leak | 11 (3%) | 11 | 0 |
| race | 8 (2%) | 8 | 0 |
| heisenbug | 386 (91%) | 386 | 0 |

Same tier as today: 422/422 (100%).

## Off-by-one (4)

ASCII 6.5 [56697c 6964q 22f 0s], UTF-8 6.1 [24927c 23234q 0f 0s], Unicode 6.0 [40574c 26394q 6f 74s], UTF-16 5.1 [7101c 1212q 0f 0s]

## Null pointer exception (13)

Base64 4.0* [28226c 11368q 14f 1028s], extended ASCII 4.0* [8762c 205q 0f 0s], UTF-32 4.0* [2375c 92q 0f 0s], ISO 8859 4.0* [0c 0q 0f 0s], ISO 8859-1 3.4 [0c 797q 0f 0s], percent-encoding 3.0* [11417c 2331q 0f 0s], UTF-16LE 3.0 [0c 80q 0f 0s], UTF-16BE 2.8 [0c 0q 0f 0s], Windows-1252 2.8 [5668c 185q 0f 0s], UCS-2 2.5 [0c 122q 0f 0s], Universal Coded Character Set 2.5 [2322c 0q 0f 0s], UTF-32LE 2.1 [0c 0q 0f 0s], Shift JIS 2.0 [1282c 113q 0f 0s]

## Memory leak (11)

Base32 1.8 [3135c 89q 0f 0s], quoted-printable 1.8 [1679c 107q 0f 0s], Windows-1251 1.8 [769c 74q 0f 0s], EUC-CN 1.7 [0c 54q 0f 0s], Big5 1.7 [481c 44q 0f 0s], EBCDIC 1.7 [2996c 212q 0f 0s], Morse code 1.7 [53147c 218q 8f 0s], ISO 8859-2 1.6 [0c 34q 0f 0s], Punycode 1.6 [3994c 86q 0f 0s], UUencode 1.5 [774c 58q 0f 0s], Palm OS 0.5 [0c 38q 0f 0s]

## Race condition (8)

ISO 8859-15 2.0 [0c 25q 0f 0s], CP437 1.8 [0c 13q 5f 133s], Windows-1250 1.6 [885c 22q 0f 0s], UTF-7 1.5 [546c 24q 0f 0s], Mac OS Roman 1.4 [394c 15q 0f 0s], Ascii85 1.2 [1315c 16q 0f 0s], Windows-1255 0.9 [0c 25q 0f 0s], Baudot code 0.9 [4067c 0q 0f 0s]

## Heisenbug (386)

UTF-32BE 2.0 [0c 0q 0f 0s], GBK 1.8 [343c 0q 0f 0s], EUC-JP 1.5 [0c 0q 0f 0s], EUC-KR 1.5 [0c 0q 0f 0s], KOI8-R 1.4 [390c 0q 0f 0s], Xxencoding 1.4 [80c 0q 0f 0s], ISO 8859-8 1.4 [0c 0q 0f 0s], KOI8-RU 1.4 [0c 0q 0f 0s], code page 936 (IBM) 1.3 [28c 0q 0f 0s], ISO 8859-5 1.3 [0c 0q 0f 0s], ISO-2022-JP 1.3 [0c 0q 0f 0s], Extended Unix Code 1.2 [384c 0q 0f 0s], BraSCII 1.2 [0c 0q 0f 0s], KOI-8 1.2 [256c 0q 0f 0s], Big5-HKSCS 1.2 [226c 0q 0f 0s], ISO 8859-9 1.2 [0c 0q 0f 0s], ISO 646 1.2 [177c 0q 0f 0s], BCD 1.2 [588c 0q 0f 0s], VT100 encoding 1.1 [76c 0q 0f 0s], JIS X 0208 1.1 [846c 0q 0f 0s], Windows-950 1.1 [73c 0q 0f 0s], EBU Latin 1.1 [0c 0q 0f 0s], ISO 8859-7 1.1 [0c 0q 0f 0s], JIS X 0201 1.1 [379c 0q 0f 0s], CP850 1.1 [0c 0q 0f 0s], CP866 1.1 [0c 9q 0f 0s], Code page 951 1.1 [0c 0q 0f 0s], ISO 2022 1.1 [0c 0q 0f 0s], GB 18030 1.1 [816c 0q 0f 0s], YUSCII 1.1 [117c 0q 0f 0s], KOI8-U 1.0 [0c 0q 0f 0s], Windows-1253 1.0 [201c 0q 0f 0s], Code page 932 (IBM) 1.0 [48c 0q 0f 0s], ISO 8859-6 1.0 [0c 0q 0f 0s], UTF-1 1.0 [674c 0q 0f 0s], BinHex 1.0 [181c 0q 0f 0s], ISO 6438 1.0 [0c 0q 0f 0s], CP852 1.0 [0c 0q 0f 0s], GSM 03.38 1.0 [0c 0q 0f 0s], GB 12345 1.0 [47c 0q 0f 0s], ISO 8859-13 0.9 [0c 0q 0f 0s], ISO 8859-10 0.9 [0c 0q 0f 0s], EBCDIC-XML-US 0.9 [0c 0q 0f 0s], ISO 8859-11 0.9 [0c 0q 0f 0s], ISO 8859-3 0.9 [0c 0q 0f 0s], ISO 8859-4 0.9 [0c 0q 0f 0s], Windows-874 0.9 [0c 0q 0f 0s], yEnc 0.9 [151c 0q 0f 0s], Windows-1254 0.9 [146c 0q 0f 0s], TIS-620 0.9 [87c 0q 0f 0s], KS C 5601 0.9 [0c 0q 0f 0s], ISO-IR-68 0.8 [0c 0q 0f 0s], Windows-1256 0.8 [0c 4q 0f 0s], IBM 038 0.8 [0c 0q 0f 0s], ISO 8859-14 0.8 [0c 0q 0f 0s], Windows-1257 0.8 [157c 0q 0f 0s], KOI8-F 0.8 [0c 0q 0f 0s], UHC 0.8 [83c 0q 0f 0s], EBCDIC-IS-FRISS 0.8 [0c 0q 0f 0s], EUC-TW 0.8 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
