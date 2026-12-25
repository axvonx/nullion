# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: character encoding, character set, charset, code page, encoding.

## character-encoding

433 candidates; 400 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| ASCII | 15 | 18 | 32 | 1.00 | off-by-one | counts | off-by-one | — |
| Unicode | 13 | 16 | 80 | 1.00 | off-by-one | counts | off-by-one | — |
| Base64 | 5 | 13 | 23 | 0.90 | off-by-one | counts | npe | — |
| UTF-8 | 31 | 1 | 26 | 0.68 | npe | counts | off-by-one | — |
| BCD | 3 | 7 | 8 | 0.67 | race | judge | race | — |
| HZ ⚠ counts said npe | 3 | 2 | 138 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| UTF-16 | 1 | 4 | 6 | 0.52 | off-by-one | judge | off-by-one | — |
| Base32 | 2 | 4 | 2 | 0.45 | leak | judge | leak | — |
| Mac OS Icelandic | 0 | 0 | 9 | 0.26 | heisenbug | judge | heisenbug | — |
| Morse code | 0 | 0 | 6 | 0.22 | npe | judge | npe | — |
| Universal Coded Character Set | 0 | 3 | 0 | 0.21 | leak | judge | leak | — |
| Percent-encoding | 0 | 0 | 4 | 0.18 | npe | judge | npe | — |
| INIS | 0 | 0 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| ISO 8859-1 | 4 | 0 | 0 | 0.12 | off-by-one | judge | off-by-one | — |
| ISO 8859 | 4 | 0 | 0 | 0.12 | npe | judge | npe | — |
| UTF-16LE | 3 | 0 | 0 | 0.11 | leak | judge | leak | — |
| CP437 | 3 | 0 | 0 | 0.11 | leak | judge | leak | — |
| KOI8-U | 0 | 1 | 0 | 0.11 | leak | judge | leak | — |
| VISCII | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Punycode | 0 | 1 | 0 | 0.11 | race | judge | race | — |
| CESU-8 | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Vietnamese Quoted-Readable | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| BinHex | 0 | 1 | 0 | 0.11 | race | judge | race | — |
| Ascii85 | 2 | 0 | 0 | 0.08 | race | judge | race | — |
| EBCDIC | 0 | 0 | 1 | 0.08 | npe | judge | npe | — |
| ISO 8859-2 | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| NeXTSTEP | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| EUC-CN | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Binary Ordered Compression for Unicode | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| TRON | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Baudot code | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| ISO 8859-15 | 1 | 0 | 0 | 0.05 | race | judge | race | — |
| ALCOR | 1 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| UTF-16BE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UTF-32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| UTF-32BE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UTF-32LE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UTF-7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UTF-7-IMAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UCS-2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ISO 646 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ISO 2022 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8859-3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8859-4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8859-5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ISO 8859-6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8859-7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8859-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8859-9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8859-9E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO 8859-10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8859-11 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8859-13 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8859-14 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8859-16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows-1250 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows-1251 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows-1252 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Windows-1253 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows-1254 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows-1255 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows-1256 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows-1257 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows-1258 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows-874 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CP720 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP737 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP775 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP850 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CP851 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP852 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CP855 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP856 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP857 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP858 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CP860 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP861 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP862 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP863 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP864 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP865 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP866 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CP868 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP869 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP770 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP771 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP772 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP773 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP774 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP1006 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP1125 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EBCDIC 1047 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EBCDIC 1026 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 273 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 277 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 278 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 280 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 284 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 285 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 290 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 297 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 420 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 424 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 870 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 871 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 875 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1140 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1141 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1142 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1143 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1144 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1145 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1146 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1147 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1148 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1149 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 838 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 918 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1025 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1097 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1112 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1122 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC 1123 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC-CA-FR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC-PT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC-IS-FRISS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC-ES-S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC-AT-DE-A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC-DK-NO-A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC-ES-A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC-FI-SE-A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBCDIC-XML-US ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| POSIX-BC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KOI8-R ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| KOI8-RU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KOI8-T ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KOI8-F ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KOI-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KZ-1048 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PT154 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ECMA-Cyrillic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INIS-Cyrillic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GOST 19768-74 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Georgian-Academy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Georgian-PS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArmSCII-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TSCII ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TCVN5712-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISIRI 3342 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TIS-620 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP Roman-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP Roman-9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP Greek-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP Thai-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP Turkish-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEC MCS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Palm OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adobe Standard Encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Roman ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mac OS Cyrillic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mac OS Central European ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mac OS Croatian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Greek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Romanian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Turkish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Arabic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Farsi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Hebrew ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Thai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Ukrainian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Celtic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Gaelic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Inuit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Sami ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Japanese ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Korean ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Simplified Chinese ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Traditional Chinese ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shift JIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Shift JIS-2004 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP932 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EUC-JP ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EUC-JP-MS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EUC-JISX0213 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EUC-KR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EUC-TW ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GBK ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GB 12345 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Big5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Big5-HKSCS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows-950 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UHC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Johab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KS C 5601 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO-2022-JP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO-2022-JP-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO-2022-JP-2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO-2022-JP-3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO-2022-JP-2004 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO-2022-JP-EXT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO-2022-KR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO-2022-CN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO-2022-CN-EXT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JIS X 0201 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JIS X 0208 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JIS X 0212 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JIS X 0213 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CNS 11643 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO-IR-165 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO-IR-197 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO-IR-209 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM-930 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM-933 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM-935 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM-937 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM-939 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quoted-Printable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UUencode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BRF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GSM 03.38 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| T.61 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO 6937 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO 5427 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO 5427 Extension ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO 5428 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO 2033 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO 10367 Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO 11548-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASMO 449 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ANSI X3.110 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSN 369103 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CWI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greek-CCITT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greek7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greek7-Old ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IEC P27-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Latin-Greek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Latin-Greek-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MIK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NATS-DANO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NATS-SEFI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SAMI-WS2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UTF-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UTF-EBCDIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Standard Compression Scheme for Unicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GB 18030 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chinese Character Code for Information Interchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 932 (IBM) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 942 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 951 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Extended Unix Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ISO-IR-153 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO-IR-169 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO-IR-68 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO 5426 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO 6438 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DIN 66003 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DIN 66303 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELOT 927 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SI 960 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISIRI 9147 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LST 1564 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LST 1590-4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBU Latin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ABICOMP character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BraSCII ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ANSEL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MARC-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GOST 10859 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KOI-7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KOI8-B ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KOI8-O ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DKOI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VNI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indian Script Code for Information Interchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CS Indic character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSX Indic character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSX+ Indic character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tamil All Character Encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YUSCII ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 904 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1020 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1021 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1023 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1040 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1043 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1046 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1101 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1102 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1103 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1104 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1105 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1106 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1107 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1115 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1127 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1287 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 1288 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEC Hebrew ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEC RADIX 50 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEC Special Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEC Technical Character Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| National Replacement Character Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DG International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fieldata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FOCAL character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CDC display code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CCIR 476 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Varicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wang International Standard Code for Information Interchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xerox Character Code Standard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lotus International Character Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lotus Multi-Byte Character Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ventura International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitstream International Character Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GEM character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atari ST character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATASCII ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PETSCII ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple II character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MouseText ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amstrad CPC character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amstrad CP/M Plus character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSX character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sinclair QL character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp MZ character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRS-80 character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compucolor II character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZX Spectrum character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZX80 character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZX81 character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RISC OS character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stanford/ITS character set | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Stanford Extended ASCII ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Armenian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Barents Cyrillic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Devanagari encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Georgian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Gujarati ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Gurmukhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Keyboard encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Maltese/Esperanto encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Ogham ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Turkic Cyrillic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macintosh Font X encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PostScript Latin 1 Encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARIB STD B24 character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Teletext character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Videotex character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Braille ASCII ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computer Braille Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xxencoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YEnc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Extended ASCII ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| American Morse code ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wabun code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VT100 encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cork encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JIS X 0211 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chinese telegraph code ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Perso-Arabic Script Code for Information Interchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP866NAV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 038 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 256 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 274 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 275 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 281 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 423 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 803 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 880 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 891 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 901 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 902 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 903 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 904 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 905 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 921 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 922 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1004 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1008 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1046 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1098 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1124 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1129 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1130 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1131 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1132 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1133 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1137 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1153 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1154 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1155 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1156 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1157 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1158 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1160 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1161 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1162 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1163 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1164 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1166 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1167 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 12712 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 16804 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 4517 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 4899 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 4909 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 4971 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 9030 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 9066 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1364 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1371 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1388 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1390 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1399 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1381 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1383 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 948 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 964 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 970 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 33722 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code page 936 (IBM) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Portable character set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ECMA-23 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital encoding of APL symbols ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LY1 encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OML encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OMS encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OT1 encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mojikyō ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Six-bit character code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): HZ (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## character-encoding
_Name a character encoding_

Works on my machine:
- [ ] UTF-7
- [ ] EBCDIC
- [ ] KOI8-R
- [ ] PETSCII
- [ ] Baudot code
- [ ] Punycode
- [ ] Morse code
- [ ] VISCII
- [ ] UTF-EBCDIC
- [ ] other: 

Bit Flip:
- [ ] VISCII
- [ ] ArmSCII-8
- [ ] HZ
- [ ] ISO 11548-1
- [ ] GSM 03.38
- [ ] Varicode
- [ ] MouseText
- [ ] Stanford/ITS character set
- [ ] DEC RADIX 50
- [ ] ZX81 character set
- [ ] Fieldata
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 15 |
| filter | done | 132 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 50 |
| aliases | done | 87 |
| recall | done | 54 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 0 |
| report | running |  |

## character-encoding
_Name a character encoding_

Works on my machine:
- [ ] UTF-7
- [ ] EBCDIC
- [ ] KOI8-R
- [ ] PETSCII
- [ ] Baudot code
- [ ] Punycode
- [ ] Morse code
- [ ] VISCII
- [ ] UTF-EBCDIC
- [ ] other: 

Bit Flip:
- [ ] VISCII
- [ ] ArmSCII-8
- [ ] HZ
- [ ] ISO 11548-1
- [ ] GSM 03.38
- [ ] Varicode
- [ ] MouseText
- [ ] Stanford/ITS character set
- [ ] DEC RADIX 50
- [ ] ZX81 character set
- [ ] Fieldata
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 15 |
| filter | done | 132 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 50 |
| aliases | done | 87 |
| recall | done | 53 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 0 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/character-encoding.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 1 aliases claimed by two candidates were kept on one only: cp950 (of Windows-950, kept by Big5)
- Bit Flip / Works on my machine are PRELIMINARY (Stanford/ITS character set; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 613, pass B kept 684 of 2850 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 21/26 well-known probe answers playable (81%, bar 80% for claude-sonnet-5-5); all depths 75/80 (94%); 5 Inbox-only, 0 added to the Inbox; misses: UCS-4, Hollerith code, IBM 029 card code, IBM 026 card code, Baudot-Murray code (design/recall/character-encoding-probe.md) |
| link coverage | WARN | 89/423 answers have an article (0 found now) (21%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 423 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 12 | 12 |
| Race condition | 7 | 7 |
| Heisenbug | 386 | 386 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 17.

Source gaps (report only, adopting a source is the owner's call): 6 listed answers the bank lacks; 20 proposed sources exist (design/source-audit/character-encoding.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Stanford/ITS character set**: A real but obscure MIT/Stanford hacker-era character set (the ITS and SAIL lineage) with its own control-picture glyphs, which almost nobody would type.
- **Works on my machine: none**: Every candidate is either a sincere answer for a tech-literate player (EBCDIC, KOI8-R, Punycode, Morse code, Baudot code) or too obscure to signal anything. None has a widely known in-joke or insider reputation as the clever pick.

Contenders:

- Bit Flip: Varicode: The variable-length PSK31 ham-radio text code is real and verifiable, but it is a niche term that few players would type.
- Bit Flip: ISO 11548-1: The standard for 8-dot computer Braille is exotic and verifiable, though it reads more like a standard number than an encoding name.
- Bit Flip: ZX81 character set: Sinclair's non-ASCII character order is real and quirky, and only retro-computing fans would think of it.
- Works on my machine: EBCDIC: Programmers love to tease it as IBM's non-contiguous-alphabet oddity, but too many players type it sincerely for it to signal anything.
- Works on my machine: PETSCII: Commodore fans type it to show retro depth, but it is a plain textbook answer for the retro crowd and has no teasing reputation.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## character-encoding
_Name a character encoding_

Works on my machine:
- [ ] UTF-7
- [ ] EBCDIC
- [ ] KOI8-R
- [ ] PETSCII
- [ ] Baudot code
- [ ] Punycode
- [ ] Morse code
- [ ] VISCII
- [ ] UTF-EBCDIC
- [ ] other: 

Bit Flip:
- [ ] VISCII
- [ ] ArmSCII-8
- [ ] HZ
- [ ] ISO 11548-1
- [ ] GSM 03.38
- [ ] Varicode
- [ ] MouseText
- [ ] Stanford/ITS character set
- [ ] DEC RADIX 50
- [ ] ZX81 character set
- [ ] Fieldata
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 15 |
| filter | done | 132 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 50 |
| aliases | done | 87 |
| recall | done | 21 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:18 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): CP932, MIK, LY1 encoding, Modified UTF-8, ITA1, Hollerith code, IBM 029 card code, IBM 026 card code, Baudot-Murray code.
- Folded into an existing answer as an alias (1): UCS-4 -> UTF-32.
- Rejected to design/inbox-rejected/character-encoding.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 10:32 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (83): Amiga-1251, CP50220, CP51932, IBM00924, IBM01140, IBM01141, IBM01142, IBM01143, IBM01144, IBM01145, IBM01146, IBM01147, IBM01148, IBM01149, KOI7-switched, Mac Central European, Mac Icelandic, CP1025, CP1131, CP1137, TCA Taiwan, Eten Taiwan, IBM5550 Taiwan, TeleText Taiwan, Wang Taiwan, IBM EBCDIC Japanese Katakana Extended (CP290), IBM EBCDIC French (CP297), IBM EBCDIC Arabic (CP420), IBM EBCDIC Greek (CP423), IBM EBCDIC Hebrew (CP424), IBM EBCDIC Korean Extended (CP833), IBM EBCDIC Thai (CP838), IBM EBCDIC Icelandic (CP871), IBM EBCDIC Cyrillic Russian (CP880), IBM EBCDIC Turkish (CP905), JIS X 0208 (CP20932), Korean Wansung (CP20949), IBM EBCDIC Cyrillic Serbian-Bulgarian (CP1025), IBM CCSID 274, IBM CCSID 275, IBM CCSID 277, IBM CCSID 278, IBM CCSID 280, IBM CCSID 281, IBM CCSID 282, IBM CCSID 284, IBM CCSID 285, IBM CCSID 286, IBM EBCDIC code page 287, IBM EBCDIC code page 288, IBM EBCDIC code page 289, IBM EBCDIC code page 290, IBM EBCDIC code page 293, IBM EBCDIC code page 297, IBM EBCDIC code page 298, IBM EBCDIC code page 300, ISO-8859-8-I, CP420, CP423, ASMO-708, CP709, CP710, DOS-720, CP853, CP854, CP870, CP871, CP872, IBM CP875, IBM CP880, CP921, CP922, CP924, CP930, CP931, CP933, CP934, CP938, CP939, CP941, CP943, CP947, CP948.
- Folded into an existing answer as an alias (3): IBM CCSID 813 (ISO 8859-7 Greek) -> ISO 8859-7, IBM CCSID 819 (ISO 8859-1) -> ISO 8859-1, CP923 -> ISO 8859-15.
- Rejected to design/inbox-rejected/character-encoding.md: 100.
- Left for you in the Inbox: 268 (251 unsure, 17 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (42): Mojikyō, x-user-defined, IA5 IRV, IA5 German, IA5 Norwegian, IBM CP893, CP1008, CP1009, CP1010, CP1012, CP1013, CP1014, CP1015, CP1016, CP1017, CP1018, CP1019, Code page 1058, CP1098, CP1116, CP1117, CP1118, CP1124, CP1133, Code page 867, CP895, Code page 896, Code page 899, CP912, CP915, Extended Latin-8, GB 12052, ISO-IR-182, Iran System, KPS 9566, KS X 1001, KS X 1002, Kamenický encoding, Mazovia, NEC APC character set, RACE encoding, RPL character set.
- Folded into an existing answer as an alias (7): 1106 -> Code page 1106, 1107 -> code page 1107, 111 -> ECMA-Cyrillic, 1115 -> code page 1115, 1127 -> code page 1127, ISO-8859-6-I -> ISO 8859-6, Universal Character Set (UCS) -> Unicode.
- Rejected to design/inbox-rejected/character-encoding.md: 5.
- Left for you in the Inbox: 261 (244 unsure, 17 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:42 UTC (Sonnet; its 240 unsure to Opus, which answered 237; precision check 2/10, second sample 2/10; below 90%: every accepted line reviewed (61 more, 44 more flagged); flagged (stayed in the Inbox): 1030 (A bare code page number, not a name; the real name would be 'IBM code page 1030'.); 382 (A bare code page number, not a name; the real name would be 'IBM code page 382'.); 355 (A bare code page number, not a name; the real name would be 'IBM code page 355'.); 946 (A bare code page number, not a name; the real name would be 'IBM code page 946'.); 1018 (A bare code page number, not a name experts use; the real encoding would be 'IBM code page 1018'.); 395 (A bare code page number, not a name; the real name would be 'IBM code page 395'.); 386 (A bare code page number, not a name; the real name would be 'IBM code page 386'.); 320 (A bare code page number, not a name; the real name would be 'IBM code page 320'.); 944 (A bare number, not a name; it is an IBM code page number and an alias at best.); 394 (A bare number, not a name; it is an IBM code page number and an alias at best.); Japanese EBCDIC (A descriptive title for a group of Japanese EBCDIC encodings (the Wikipedia article name), not one named encoding.); 387 (A bare number, not a name; it is an IBM code page number and an alias at best.); 310 (A bare number, not a name; it is an IBM code page number and an alias at best.); 383 (A bare number, not a name; it is an IBM code page number and an alias at best.); 354 (A bare number, not a name; it is an IBM code page number and an alias at best.); 1019 (A bare number is not a name; the code page is IBM CP1019 and would be an alias of that entry.); 1014 (A bare number, not a name. The real entry is 'Code page 1014', so this is an abbreviation.); 1017 (A bare number, not a name. The real entry is 'Code page 1017', so this is an abbreviation.); 1015 (A bare number, not a name. The real entry is 'Code page 1015', so this is an abbreviation.); 1021 (A bare number. The real entry is 'Code page 1021', which has its own Wikipedia article, so this is an abbreviation of it.); 1016 (A bare number, not a name. The real entry is 'Code page 1016', so this is an abbreviation.); 1023 (A bare number. The real entry is 'Code page 1023', which has its own Wikipedia article, so this is an abbreviation of it.); 1012 (A bare number, not a name. The encoding would be 'Code page 1012' (an ISO 646 variant), so this is an abbreviation of another entry.); 1013 (A bare number, not a name. The real entry is 'Code page 1013' (an ISO 646 variant), so this is an abbreviation.); 1020 (A bare number. The real entry is 'Code page 1020', which has its own Wikipedia article, so this is an abbreviation of it.); 1029 (Bare number; namesake article. Not a named encoding as written.); 1024 (Bare number; as listed it is an unqualified code page number with no name (IBM CP1024 is an EBCDIC page, but the answer as given is a bare number, and the Wikipedia article '1024' is the year/number namesake). Not a usable name.); 1028 (Bare number; namesake article. Not a named encoding as written.); 1027 (Bare number with no encoding name; Wikipedia article is a namesake (year). IBM CP1027 exists as Japanese Latin EBCDIC, but the bare number is not a name answer.); 360 (Bare number from the IBM code page list; the name would be 'CP360' or 'IBM code page 360', and '360' alone reads as IBM System/360.); 3847 (Bare IBM code page number from the Wikipedia code page list, not a named encoding on its own.); 371 (Bare code page number, not a name an expert would give as an encoding; 'CP371' would be the form.); 384 (Bare code page number, not a name an expert would give as an encoding; 'CP384' would be the form.); 363 (Bare code page number, not a name an expert would give as an encoding; 'CP363' would be the form.); 361 (Bare code page number, not a name an expert would give as an encoding; 'CP361' would be the form.); 3848 (Bare IBM code page number from the Wikipedia code page list, not a named encoding on its own.); 3845 (Bare IBM code page number from the Wikipedia code page list, not a named encoding on its own.); 3844 (Bare IBM code page number from the Wikipedia code page list, not a named encoding on its own.); 3843 (Bare IBM code page number from the Wikipedia code page list, not a named encoding on its own.); 421 (Bare IBM code page number, not a named encoding; it would need a 'CP' or 'IBM' prefix.); 391 (Bare IBM code page number, not a named encoding; it would need a 'CP' or 'IBM' prefix.); 410 (Bare IBM code page number, not a named encoding; it would need a 'CP' or 'IBM' prefix.); 396 (Bare IBM code page number, listed only on the Wikipedia code page article, and not a named encoding.); 389 (Bare IBM code page number, not a named encoding; it would need a 'CP' or 'IBM' prefix.); 390 (Bare IBM code page number, not a named encoding; it would need a 'CP' or 'IBM' prefix.); 392 (Bare IBM code page number, not a named encoding; it would need a 'CP' or 'IBM' prefix.); 385 (Bare number from the code page lists; the name would be 'CP385' or 'IBM 385', and the number alone is not a name of an encoding.); 388 (Bare IBM code page number, not a named encoding; it would need a 'CP' or 'IBM' prefix.); 393 (Bare IBM code page number, not a named encoding; it would need a 'CP' or 'IBM' prefix.); 425 (Bare number from the Code_page list. It is a fragment of IBM code page 425 (CP425), not a name experts use alone.); 928 (Bare number from the Code_page list. The named form would be IBM CP928 (ELOT 928), so this is a fragment.); 966 (Bare number from the Code_page list. The named form would be IBM CP966, so this is a fragment.); 960 (Bare number. The real named encoding is SI 960 (IBM CP960), so the bare form is an abbreviation or fragment.); 963 (Bare number from the Code_page list. The named form would be IBM CP963, so this is a fragment.); 965 (Bare number from the Code_page list. The named form would be IBM CP965, so this is a fragment.); 929 (Bare number from the Code_page list. The named form would be IBM CP929, so this is a fragment.); 961 (Bare number from the Code_page list. The named form would be IBM CP961, so this is a fragment.); 971 (Bare number. The real named encoding is IBM CP971 (ibm-971, the ICU mapping for EUC-KR), so the bare form is a fragment.); 927 (Bare number. The real named encoding is ELOT 927 (IBM CP927), so the bare form is an abbreviation or fragment.); 972 (Bare number from the Code page list, not a named encoding. The Wikipedia article '972' is the integer/year namesake. IBM CCSID/code page 972 is not a recognized named scheme, so this is a bare number with no encoding name. Also an ambiguous fragment, not 'CP972'.))

- Accepted into their suggested tiers as (auto), no source names them (21): OML encoding, OMS encoding, OT1 encoding, IBM code page 29, IBM EBCDIC code page 30, IBM code page 3001, IBM code page 3002, IBM EBCDIC code page 301, IBM code page 3012, IBM code page 3021, 321, 322, 330, 340, 351, 352, 353, 357, 358, 359, Main code page.
- Folded into an existing answer as an alias (2): ANSI -> Windows-1252, 28601 -> ISO 8859-11.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/character-encoding.md: 135.
- Left for you in the Inbox: 103 (86 unsure, 0 proposed aliases, 17 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:50 UTC (Sonnet; its 23 unsure to Opus, which answered 23; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (36): Japanese EBCDIC, CEA-608 character set, DEC SIXBIT, EACC, ITA3, MacExpertEncoding, PDFDocEncoding, SKATS, SQUOZE, Six-bit Transcode, T2A, TS1, US TTY, UTF-18, UTF-5, UTF-6, UTF-9, WTF-8, Zawgyi, BSCII, Barents Cyrillic, CER-GS, CSX Indic, CSX+ Indic, ECMA-1, Greek (ISO 8859-7), IBM Transcode, INIS 7-bit, MOD40, DEC Multinational Character Set, SEASCII, Six-bit BCD, Stanford/ITS, Teletypesetter code, Teletext, Videotex.
- Folded into an existing answer as an alias (7): Apple II -> Apple II character set, DEC RADIX 50 / MOD40 -> DEC RADIX 50, GEM -> GEM character set, NeXT -> NeXTSTEP, Roman -> Mac OS Roman, Sámi -> Mac OS Sami, Teletex -> T.61.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/character-encoding.md: 26.
- Left for you in the Inbox: 103 (85 unsure, 0 proposed aliases, 18 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (15): 1381 -> IBM 1381, IBM00924 (EBCDIC Latin-9) -> IBM00924, ISO 8859-1 (Latin-1) -> ISO 8859-1, ISO 8859-2 (Latin-2) -> ISO 8859-2, ISO 8859-3 (Latin-3) -> ISO 8859-3, ISO 8859-4 (Latin-4) -> ISO 8859-4, ISO 8859-5 (Cyrillic) -> ISO 8859-5, ISO 8859-6 (Arabic) -> ISO 8859-6, ISO 8859-7 (Greek) -> ISO 8859-7, ISO 8859-8 (Hebrew) -> ISO 8859-8, ISO 8859-9 (Latin-5) -> ISO 8859-9, EUC-JP (IBM CCSID 954) -> EUC-JP, EUC-TW (IBM CCSID 964) -> EUC-TW, EUC-KR (IBM CCSID 970) -> EUC-KR, ITA2 (International Telegraph Alphabet No. 2) -> Baudot code.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/character-encoding.md: 59.
- Left for you in the Inbox: 29 (25 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
