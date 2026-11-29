# Source audit: block-cipher (Name a block cipher)

Status approved, 56 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Lightweight ciphers for constrained devices · ~8 in bank · 10 verified missing

Missing: KATAN, KTANTAN, LED, Piccolo, Midori, RECTANGLE, TWINE, LBlock, Klein, PRINTcipher

- ✓ url `https://csrc.nist.gov/projects/lightweight-cryptography`: HTTP 200, 51013 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Block ciphers`: 144 entries, 49 already in the bank, 95 new. New: AES implementations, AES instruction set, AES key schedule, AES GCM SIV, Advanced Encryption Standard process, Akelarre, Ascon, BATON, BEAR and LION ciphers, BaseKing
- ✓ local `refs/wikipedia-lists/Block_cipher.json`: a file (59692 bytes) naming 0 of the missing: needs an extract regex to harvest

## Pre-AES Feistel and DES-lineage (1970s-1990s) · ~10 in bank · 5 verified missing

Missing: LOKI91, LOKI89, Madryga, NewDES, GDES

- ✓ wiki `Category:Feistel ciphers`: 48 entries, 21 already in the bank, 27 new; lists 1 of the missing (GDES). New: BEAR and LION ciphers, CDMF, CIPHERUNICORN A, CIPHERUNICORN E, CS Cipher, Cryptomeria cipher, DES Challenges, DES supplementary material, DESCHALL Project, DFC
- ~ github `openssl/openssl crypto/des`: 24 entries, 0 already in the bank, 24 new (shares almost nothing with the bank: probably not a list of this category). New: asm, build, cbc cksm, cbc enc, cfb64ede, cfb64enc, cfb enc, des enc, des local, ecb3 enc
- ~ local `kernel/linux-src/crypto`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: asymmetric keys, async tx, Kconfig, krb5

## AES-competition SPN candidates (1997-2000) · ~10 in bank · 5 verified missing

Missing: Hasty Pudding Cipher, DFC, FROG, SAFER+, Cobra

- ✓ wiki `Category:Block ciphers`: 144 entries, 49 already in the bank, 95 new; lists 3 of the missing (Hasty Pudding Cipher, DFC, FROG). New: AES implementations, AES instruction set, AES key schedule, AES GCM SIV, Advanced Encryption Standard process, Akelarre, Ascon, BATON, BEAR and LION ciphers, BaseKing
- ✓ local `refs/wikipedia-lists/Block_cipher.json`: a file (59692 bytes) naming 4 of the missing (Hasty Pudding Cipher, DFC, FROG, Cobra): needs an extract regex to harvest

## Tweakable and wide-block ciphers · ~4 in bank · 4 verified missing

Missing: Joltik, Kiasu, Mantis, QARMA

- ✓ local `refs/wikipedia-lists/Block_cipher.json`: a file (59692 bytes) naming 1 of the missing (QARMA): needs an extract regex to harvest
- ✓ wiki `Category:Block ciphers`: 144 entries, 49 already in the bank, 95 new; lists 1 of the missing (QARMA). New: AES implementations, AES instruction set, AES key schedule, AES GCM SIV, Advanced Encryption Standard process, Akelarre, Ascon, BATON, BEAR and LION ciphers, BaseKing

## ARX and Tiny Encryption family · ~9 in bank · 3 verified missing

Missing: Simeck, SPARX, CHAM

- ~ local `kernel/linux-src/crypto`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: asymmetric keys, async tx, Kconfig, krb5
- ~ github `openssl/openssl crypto/rc5`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: asm, build, ecb, enc, local, skey, rc5cfb64, rc5ofb64
- ✓ wiki `Category:Block ciphers`: 144 entries, 49 already in the bank, 95 new. New: AES implementations, AES instruction set, AES key schedule, AES GCM SIV, Advanced Encryption Standard process, Akelarre, Ascon, BATON, BEAR and LION ciphers, BaseKing

## National-standard ciphers (CN, JP, KR, RU, DE, UA) · ~12 in bank · 2 verified missing

Missing: CHAM, Grasshopper

- ~ github `openssl/openssl crypto/camellia`: 10 entries, 1 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: asm, build, cbc, cfb, ctr, ecb, local, misc, ofb
- ~ github `openssl/openssl crypto/sm4`: 3 entries, 1 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: asm, build
- ~ local `kernel/linux-src/crypto`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: asymmetric keys, async tx, Kconfig, krb5

## Telecom, broadcast and embedded proprietary ciphers · ~2 in bank · 2 verified missing

Missing: DVB-CSA, Multi2

- ✓ wiki `Category:Block ciphers`: 144 entries, 49 already in the bank, 95 new; lists 1 of the missing (Multi2). New: AES implementations, AES instruction set, AES key schedule, AES GCM SIV, Advanced Encryption Standard process, Akelarre, Ascon, BATON, BEAR and LION ciphers, BaseKing
- ✓ local `refs/wikipedia-lists/Block_cipher.json`: a file (59692 bytes) naming 1 of the missing (Multi2): needs an extract regex to harvest

## Government-designed and declassified ciphers · ~3 in bank · 2 verified missing

Missing: BATON, KeeLoq

- ✓ wiki `Category:Block ciphers`: 144 entries, 49 already in the bank, 95 new; lists 2 of the missing (BATON, KeeLoq). New: AES implementations, AES instruction set, AES key schedule, AES GCM SIV, Advanced Encryption Standard process, Akelarre, Ascon, BATON, BEAR and LION ciphers, BaseKing
- ✓ local `refs/wikipedia-lists/Block_cipher.json`: a file (59692 bytes) naming 2 of the missing (BATON, KeeLoq): needs an extract regex to harvest
