# Source audit: character-encoding (Name a character encoding)

Status draft, 423 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Punched-card and telegraph · ~1 in bank · 5 verified missing

Missing: Hollerith code, IBM 029 card code, IBM 026 card code, Baudot-Murray code, EBCDIC card code

- ✓ wiki `Category:Character encoding`: 457 entries, 199 already in the bank, 258 new, 42% of it already in the tiers. New: 1829 braille, 8 bit clean, 9969 Braille, A Dark Room, ABC 800, ARPABET, ASA carriage control characters, Abjad numerals, Acknowledgement, Aliens
- ✓ url `https://en.wikipedia.org/wiki/Punched_card`: HTTP 200, 547663 bytes, naming 1 of the missing (Hollerith code): needs fetching (fetch-references.py) and an extract

## Unicode and ISO 10646 forms · ~11 in bank · 1 verified missing

Missing: UCS-4

- ✗ local `src/cpython/Lib/encodings`: no such path under ~/nullion-corpora
- ✓ github `unicode-org/icu icu4c/source/data/mappings`: 194 entries, 121 already in the bank, 73 new, 62% of it already in the tiers. New: convrtrs, euc jp 2007, 1051 P100 1995, 1089 P100 1995, 1168 P100 2002, 1276 P100 1995, 1363 P110 1997, 1363 P11B 1998, 1373 P100 2002, 1375 P100 2008
- ✓ url `https://www.iana.org/assignments/character-sets/character-sets.xhtml`: HTTP 200, 127304 bytes, naming 1 of the missing (UCS-4): needs fetching (fetch-references.py) and an extract

## Early and 7-bit codes · ~9 in bank · 0 verified missing

- ✓ wiki `Category:Character encoding`: 457 entries, 199 already in the bank, 258 new, 42% of it already in the tiers. New: 1829 braille, 8 bit clean, 9969 Braille, A Dark Room, ABC 800, ARPABET, ASA carriage control characters, Abjad numerals, Acknowledgement, Aliens
- ✓ url `https://www.iana.org/assignments/character-sets/character-sets.xhtml`: HTTP 200, 127304 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## ISO 8859 and other 8-bit standards · ~10 in bank · 0 verified missing

- ✓ wiki `Category:ISO/IEC 8859`: 22 entries, 4 already in the bank, 18 new, 18% of it already in the tiers. New: Code page 921, Code page 922, ISO 8859 8 I, ISO IR 182, ISO/IEC 8859 10, ISO/IEC 8859 11, ISO/IEC 8859 13, ISO/IEC 8859 14, ISO/IEC 8859 15, ISO/IEC 8859 16
- ✓ github `torvalds/linux fs/nls`: 55 entries, 51 already in the bank, 4 new, 162% of it already in the tiers. New: Kconfig, base, ucs2 data, ucs2 utils
- ✓ github `python/cpython Lib/encodings`: 125 entries, 110 already in the bank, 15 new, 87% of it already in the tiers. New: init, iconv codecs, win cp codecs, aliases, bz2 codec, charmap, hex codec, idna, mbcs, oem

## Windows code pages · ~7 in bank · 0 verified missing

- ✓ wiki `Category:Windows code pages`: 21 entries, 14 already in the bank, 7 new, 71% of it already in the tiers. New: CER GS, Extended Latin 8, Windows Cyrillic + French, Windows Cyrillic + German, Windows Polytonic Greek, Windows code page, 1270
- ✓ github `torvalds/linux fs/nls`: 55 entries, 51 already in the bank, 4 new, 162% of it already in the tiers. New: Kconfig, base, ucs2 data, ucs2 utils
- ✗ local `src/cpython/Lib/encodings`: no such path under ~/nullion-corpora

## IBM and EBCDIC · ~7 in bank · 0 verified missing

- ✓ github `unicode-org/icu icu4c/source/data/mappings`: 194 entries, 121 already in the bank, 73 new, 62% of it already in the tiers. New: convrtrs, euc jp 2007, 1051 P100 1995, 1089 P100 1995, 1168 P100 2002, 1276 P100 1995, 1363 P110 1997, 1363 P11B 1998, 1373 P100 2002, 1375 P100 2008
- ✓ github `bminor/glibc iconvdata`: 324 entries, 276 already in the bank, 48 new, 76% of it already in the tiers. New: 8bit gap, 8bit generic, Depend, MISSING, TESTS, TESTS2, bug iconv1, bug iconv10, bug iconv11, bug iconv12
- ✗ local `src/cpython/Lib/encodings`: no such path under ~/nullion-corpora

## Vendor and platform sets · ~11 in bank · 0 verified missing

- ✓ wiki `Category:Classic Mac OS character encodings`: 28 entries, 27 already in the bank, 1 new, 96% of it already in the tiers. New: KanjiTalk
- ✓ github `python/cpython Lib/encodings`: 125 entries, 110 already in the bank, 15 new, 87% of it already in the tiers. New: init, iconv codecs, win cp codecs, aliases, bz2 codec, charmap, hex codec, idna, mbcs, oem
- ✓ github `bminor/glibc iconvdata`: 324 entries, 276 already in the bank, 48 new, 76% of it already in the tiers. New: 8bit gap, 8bit generic, Depend, MISSING, TESTS, TESTS2, bug iconv1, bug iconv10, bug iconv11, bug iconv12

## CJK encodings · ~10 in bank · 0 verified missing

- ✓ wiki `Category:Chinese character encodings`: 15 entries, 12 already in the bank, 3 new, 100% of it already in the tiers. New: CJK Unified Ideographs, Chinese character encoding, Ideographic Research Group
- ✓ wiki `Category:Encodings of Japanese`: 23 entries, 13 already in the bank, 10 new, 48% of it already in the tiers. New: Braille kanji, Flag semaphore, Han unification, IBM Kanji System, International Ideographs Core, Japanese Braille, Japanese Navy Signal Flags, Japanese language and computers, Japanese language in EBCDIC, Wave dash
- ✓ github `python/cpython Lib/encodings`: 125 entries, 110 already in the bank, 15 new, 87% of it already in the tiers. New: init, iconv codecs, win cp codecs, aliases, bz2 codec, charmap, hex codec, idna, mbcs, oem

## Transfer and legacy-compat encodings · ~9 in bank · 0 verified missing

- ✓ wiki `Category:Binary-to-text encoding formats`: 18 entries, 8 already in the bank, 10 new, 44% of it already in the tiers. New: Base36, Base62, Binary to text encoding, Intel HEX, MOS Technology file format, Motorola S record, PGP word list, Tektronix hex format, UUTool, Xena
- ✗ local `src/cpython/Lib/encodings`: no such path under ~/nullion-corpora
