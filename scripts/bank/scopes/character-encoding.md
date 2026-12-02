# Scope: Name a character encoding
id: character-encoding · by: claude (draft: the owner may veto any line)

A named scheme that maps characters to numbers or byte sequences, on any platform or in any era: a coded character set, a character encoding form or a transfer encoding of text, whether standard, vendor-specific, national or historical. Unicode transformation formats, ISO 8859 parts, Windows and IBM code pages, legacy CJK encodings, EBCDIC variants and telegraph or punched-card codes all count. Not only the encodings a modern web browser or Python's codecs know.

## Sub-kinds
- Unicode and ISO 10646 forms: UTF-8, UTF-16, UTF-16LE, UTF-32, UCS-2, UCS-4, UTF-7, UTF-EBCDIC, CESU-8, GB 18030
- early and 7-bit codes: ASCII, ISO 646, ISO 646-DE, Baudot, Murray code, ITA2, FIELDATA, BCDIC, Radix-50
- ISO 8859 and other 8-bit standards: ISO 8859-1 (Latin-1), ISO 8859-15, ISO 8859-5, ISO 8859-7, TIS-620, VISCII, KOI8-R, KOI8-U
- Windows code pages: Windows-1252, Windows-1251, Windows-1250, Windows-874, CP437 (as a Windows OEM page)
- IBM and EBCDIC: EBCDIC, EBCDIC 037, EBCDIC 500, CP437, CP850, CP866, CP1047
- vendor and platform sets: Mac OS Roman, Mac OS Cyrillic, PETSCII, ATASCII, DEC Multinational (DEC MCS), HP Roman-8, NeXTSTEP encoding, ZX Spectrum character set, ISCII
- CJK encodings: Shift JIS, EUC-JP, ISO-2022-JP, GB 2312, GBK, Big5, EUC-KR, Johab, HKSCS
- transfer and legacy-compat encodings: Punycode (IDNA), UTF-7, Base64 as a text-armoring encoding, Quoted-Printable, UUencode, BinHex, HZ, ISO 2022
- punched-card and telegraph: Hollerith code, IBM 026 and 029 card codes, Baudot-Murray, Morse code

## In
- A character encoding by its standard name, IANA charset name or common name (Latin-1, Shift JIS, MacRoman).
- Coded character sets and the encoding forms or schemes built on them, even when one name covers both (Unicode, GB 18030).
- Specific variants with their own name or number (ISO 8859-2, CP1252, EBCDIC 037, UTF-16BE).
- Historical and obscure national or vendor sets (ISCII, TSCII, ArmSCII-8, Teletext character sets).
- Escape-based or stateful multi-charset schemes (ISO 2022, ISO-2022-KR).
- Text-to-bytes transfer encodings that are documented as encodings of character data (UTF-7, Punycode, Quoted-Printable).

## Out
- Fonts, typefaces and glyph sets (Arial, Noto): a font is not an encoding.
- Character-set registries and standards bodies by themselves (IANA charset registry, Unicode Consortium): name the encoding, not the registry.
- Codec classes, API calls and library symbols (`codecs.utf_8_decode`, `iconv_open`): name the encoding, not the function.
- Locale names and language tags (en_US.UTF-8, fr-FR): a locale is not an encoding.
- Individual code points, characters and blocks (U+0041, "Basic Latin", "Cyrillic" block).
- Binary-to-text schemes not about character data and pure compression or serialization formats (gzip, Protocol Buffers, JSON, CBOR).
- Input methods and keyboard layouts (QWERTY, Dvorak, Pinyin): they produce characters, they are not encodings of them.
- Unicode algorithms and properties (NFC, NFKD, UAX #9 bidi, collation): normalization forms are not encodings.
- Cryptographic ciphers and hashes, even when named "encoding" in casual speech (ROT13, MD5).
- Per-document declarations or one-off private mappings (a single file's custom `@charset`).

## Examples
- off-by-one: ASCII, UTF-8, Unicode, Latin-1, UTF-16
- npe: ISO 8859-1, Windows-1252, UTF-32, Shift JIS, EBCDIC, Big5
- leak: UCS-2, EUC-JP, GB 2312, KOI8-R, CP437, Mac OS Roman, UTF-7
- race: ISO-2022-JP, GBK, EUC-KR, ISO 8859-15, Punycode, PETSCII, Baudot, CP850
- heisenbug: VISCII, HZ, ATASCII, ArmSCII-8, FIELDATA, HP Roman-8, CESU-8, TSCII, Johab
