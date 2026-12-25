# Scoring: character-encoding (Name a character encoding)

609 answers (Bit Flip and Works on my machine left out); 13 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (1%) | 4 | 0 |
| npe | 13 (2%) | 13 | 0 |
| leak | 11 (2%) | 11 | 0 |
| race | 12 (2%) | 12 | 0 |
| heisenbug | 569 (93%) | 569 | 0 |

Same tier as today: 609/609 (100%).

## Off-by-one (4)

ASCII 6.5 [56697c 6964q 22f 0s 0p], UTF-8 6.1 [24927c 23234q 0f 0s 1113p], Unicode 6.0 [40574c 26394q 6f 74s 2372p], UTF-16 5.1 [7101c 1212q 0f 0s 272p]

## Null pointer exception (13)

Base64 4.0* [28226c 11368q 14f 1028s 990p], extended ASCII 4.0* [8762c 205q 0f 0s 0p], UTF-32 4.0* [2375c 92q 0f 0s 73p], ISO 8859 4.0* [0c 0q 0f 0s 62p], ISO 8859-1 3.4 [0c 797q 0f 0s 44p], percent-encoding 3.0* [11417c 2331q 0f 0s 37p], UTF-16LE 3.0 [0c 80q 0f 0s 11p], UTF-16BE 2.8 [0c 0q 0f 0s 13p], Windows-1252 2.8 [5668c 394q 3f 0s 32p], UCS-2 2.5 [0c 122q 0f 0s 68p], Universal Coded Character Set 2.5 [2322c 0q 0f 0s 3p], UTF-32LE 2.1 [0c 0q 0f 0s 2p], Shift JIS 2.0 [1282c 113q 0f 0s 22p]

## Memory leak (11)

Base32 1.8 [3135c 89q 0f 0s 58p], quoted-printable 1.8 [1679c 107q 0f 0s 13p], Windows-1251 1.8 [769c 74q 0f 0s 4p], EUC-CN 1.7 [0c 54q 0f 0s 5p], Big5 1.7 [481c 44q 0f 0s 1p], EBCDIC 1.7 [2996c 212q 0f 0s 82p], Morse code 1.7 [53147c 218q 8f 0s 0p], ISO 8859-2 1.6 [0c 34q 0f 0s 3p], Punycode 1.6 [3994c 86q 0f 0s 58p], UUencode 1.5 [774c 58q 0f 0s 15p], Palm OS 0.5 [0c 38q 0f 0s 0p]

## Race condition (12)

ISO 8859-15 2.0 [0c 25q 0f 0s 5p], CP437 1.8 [0c 13q 5f 133s 24p], Windows-1250 1.6 [885c 22q 0f 0s 3p], UTF-7 1.5 [546c 24q 0f 0s 14p], Mac OS Roman 1.4 [394c 15q 0f 0s 3p], Ascii85 1.2 [1315c 16q 0f 0s 6p], ISO 8859-7 1.1 [0c 14q 0f 0s 3p], Windows-1255 0.9 [0c 25q 0f 0s 1p], Baudot code 0.9 [4067c 0q 0f 0s 25p], WTF-8 0.9 [0c 0q 1f 0s 35p], PETSCII 0.7 [1237c 0q 0f 0s 38p], Apple II character set 0.5 [0c 14q 0f 0s 0p]

## Heisenbug (569)

UTF-32BE 2.0 [0c 0q 0f 0s 3p], GBK 1.8 [343c 0q 0f 0s 0p], EUC-JP 1.5 [0c 0q 0f 0s 6p], EUC-KR 1.5 [0c 0q 0f 0s 3p], KOI8-R 1.4 [390c 0q 0f 0s 6p], Xxencoding 1.4 [80c 0q 0f 0s 1p], ISO 8859-8 1.4 [0c 0q 0f 0s 1p], KOI8-RU 1.4 [0c 0q 0f 0s 1p], code page 936 (IBM) 1.3 [28c 0q 0f 0s 0p], ISO 8859-5 1.3 [0c 0q 0f 0s 1p], ISO-2022-JP 1.3 [0c 0q 0f 0s 4p], Modified UTF-8 1.3 [0c 1q 0f 0s 0p], CP932 1.2 [377c 0q 0f 0s 1p], Extended Unix Code 1.2 [384c 0q 0f 0s 0p], BraSCII 1.2 [0c 0q 0f 0s 0p], KOI-8 1.2 [256c 0q 0f 0s 7p], Big5-HKSCS 1.2 [226c 0q 0f 0s 1p], T2A 1.2 [0c 0q 0f 0s 0p], 353 1.2 [0c 0q 0f 0s 0p], ISO 8859-9 1.2 [0c 0q 0f 0s 2p], 322 1.2 [0c 0q 0f 0s 0p], ISO 646 1.2 [177c 0q 0f 0s 4p], BCD 1.2 [588c 0q 0f 0s 2p], VT100 encoding 1.1 [76c 0q 0f 0s 0p], 340 1.1 [0c 0q 0f 0s 1p], JIS X 0208 1.1 [846c 0q 0f 0s 2p], Windows-950 1.1 [73c 0q 0f 0s 0p], EBU Latin 1.1 [0c 0q 0f 0s 0p], JIS X 0201 1.1 [379c 0q 0f 0s 2p], 357 1.1 [0c 0q 0f 0s 0p], CER-GS 1.1 [0c 0q 0f 0s 0p], 358 1.1 [0c 0q 0f 0s 0p], CP850 1.1 [0c 0q 0f 0s 2p], CP866 1.1 [0c 9q 0f 0s 1p], Code page 951 1.1 [0c 0q 0f 0s 1p], ISO 2022 1.1 [0c 0q 0f 0s 12p], GB 18030 1.1 [816c 0q 0f 0s 5p], YUSCII 1.1 [117c 0q 0f 0s 2p], KOI8-U 1.0 [0c 0q 0f 0s 2p], Windows-1253 1.0 [201c 0q 0f 0s 1p], Code page 932 (IBM) 1.0 [48c 0q 0f 0s 0p], ISO 8859-6 1.0 [0c 0q 0f 0s 1p], UTF-1 1.0 [674c 0q 0f 0s 0p], BinHex 1.0 [181c 0q 0f 0s 3p], Main code page 1.0* [0c 0q 0f 0s 0p], ISO 6438 1.0 [0c 0q 0f 0s 0p], CP852 1.0 [0c 0q 0f 0s 1p], GSM 03.38 1.0 [0c 0q 0f 0s 1p], GB 12345 1.0 [47c 0q 0f 0s 0p], ISO 8859-13 0.9 [0c 0q 0f 0s 1p], ISO 8859-10 0.9 [0c 0q 0f 0s 1p], EBCDIC-XML-US 0.9 [0c 0q 0f 0s 0p], ISO 8859-11 0.9 [0c 0q 0f 0s 0p], 359 0.9 [0c 0q 0f 0s 0p], ISO 8859-3 0.9 [0c 0q 0f 0s 2p], ISO 8859-4 0.9 [0c 0q 0f 0s 1p], Windows-874 0.9 [0c 0q 0f 0s 1p], Zawgyi 0.9 [0c 0q 0f 0s 1p], GB 12052 0.9 [30c 0q 0f 0s 0p], KPS 9566 0.9 [191c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
