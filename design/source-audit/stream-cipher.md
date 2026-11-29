# Source audit: stream-cipher (Name a stream cipher)

Status approved, 56 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Clock-controlled and irregularly clocked generators · ~2 in bank · 7 verified missing

Missing: Self-shrinking generator, Stop-and-go generator, Bilateral stop-and-go generator, Cascade generator, Summation generator, Geffe generator, Pless generator

- ✓ wiki `Category:Stream ciphers`: 79 entries, 39 already in the bank, 40 new. New: ABC, Autokey cipher, Black, CJCSG, Correlation attack, DICING, ESTREAM, Enigma machine, FISH, Feedback with Carry Shift Registers
- ✓ local `refs/wikipedia-lists/Stream_cipher.json`: a file (29163 bytes) naming 2 of the missing (Self-shrinking generator, Stop-and-go generator): needs an extract regex to harvest

## Software ARX and word-based eSTREAM ciphers · ~17 in bank · 6 verified missing

Missing: Salsa20/12, Salsa20/8, Hermes8, Yamb, Mir-1, NLS

- ✓ github `torvalds/linux crypto`: 137 entries, 3 already in the bank, 134 new. New: 842, Kconfig, acompress, adiantum, aead, aegis neon, aegis, aegis128 core, aegis128 neon inner, aegis128 neon
- ~ github `openssl/openssl crypto`: 164 entries, 2 already in the bank, 162 new (shares almost nothing with the bank: probably not a list of this category). New: LPdir nyi, LPdir unix, LPdir vms, LPdir win, LPdir win32, README sparse array, aes, aligned alloc, alphacpuid, aria
- ✗ url `https://www.ecrypt.eu.org/stream/`: HTTPError: HTTP Error 502: Bad Gateway

## Military and historical machine ciphers · ~2 in bank · 5 verified missing

Missing: Hagelin M-209, Typex, Geheimschreiber, Fialka, Running-key cipher

- ✓ wiki `Category:Rotor machines`: 58 entries, 0 already in the bank, 58 new; lists 2 of the missing (Typex, Fialka). New: AVA Radio Company, Alan Turing, Alex Stuart Menteth, BID/60, Bletchley Park, Breaking the Code, Breaking the Code, Brinley Newton John, Cadix, Combined Cipher Machine
- ✓ local `refs/wikipedia-lists/Stream_cipher.json`: a file (29163 bytes) naming 0 of the missing: needs an extract regex to harvest

## Telecom and RFID LFSR-combiner ciphers · ~5 in bank · 5 verified missing

Missing: GEA1, GMR-1 cipher, DECT Standard Cipher, Hitag1, Megamos Crypto

- ✓ wiki `Category:Stream ciphers`: 79 entries, 39 already in the bank, 40 new. New: ABC, Autokey cipher, Black, CJCSG, Correlation attack, DICING, ESTREAM, Enigma machine, FISH, Feedback with Carry Shift Registers
- ✓ local `refs/wikipedia-lists/Stream_cipher.json`: a file (29163 bytes) naming 0 of the missing: needs an extract regex to harvest

## Hardware-oriented eSTREAM NLFSR ciphers · ~11 in bank · 4 verified missing

Missing: Grain-128a, Pomaranch, Edon80, Moustique

- ✗ url `https://www.ecrypt.eu.org/stream/`: HTTPError: HTTP Error 502: Bad Gateway
- ✓ wiki `Category:Stream ciphers`: 79 entries, 39 already in the bank, 40 new; lists 1 of the missing (Grain-128a). New: ABC, Autokey cipher, Black, CJCSG, Correlation attack, DICING, ESTREAM, Enigma machine, FISH, Feedback with Carry Shift Registers

## Byte-oriented state-table (RC4 family) ciphers · ~5 in bank · 4 verified missing

Missing: RC4+, RC4-drop, SSC2, Pike

- ~ local `kernel/linux-src/crypto`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: asymmetric keys, async tx, Kconfig, krb5
- ✓ wiki `Category:Stream ciphers`: 79 entries, 39 already in the bank, 40 new; lists 1 of the missing (Pike). New: ABC, Autokey cipher, Black, CJCSG, Correlation attack, DICING, ESTREAM, Enigma machine, FISH, Feedback with Carry Shift Registers

## Proprietary, AES-based, and hash-based stream ciphers · ~6 in bank · 4 verified missing

Missing: LILI-128, Turbo-SEAL, Panama-based keystream, AES-CTR-style keystream

- ✓ wiki `Category:Stream ciphers`: 79 entries, 39 already in the bank, 40 new; lists 1 of the missing (LILI-128). New: ABC, Autokey cipher, Black, CJCSG, Correlation attack, DICING, ESTREAM, Enigma machine, FISH, Feedback with Carry Shift Registers
- ✓ github `torvalds/linux crypto`: 137 entries, 3 already in the bank, 134 new. New: 842, Kconfig, acompress, adiantum, aead, aegis neon, aegis, aegis128 core, aegis128 neon inner, aegis128 neon

## Word-oriented LFSR with S-box ciphers · ~8 in bank · 3 verified missing

Missing: SNOW 1.0, SOBER-t16, SOBER-t32

- ✓ wiki `Category:Stream ciphers`: 79 entries, 39 already in the bank, 40 new. New: ABC, Autokey cipher, Black, CJCSG, Correlation attack, DICING, ESTREAM, Enigma machine, FISH, Feedback with Carry Shift Registers
- ✗ local `src/linux/crypto`: no such path under ~/nullion-corpora
