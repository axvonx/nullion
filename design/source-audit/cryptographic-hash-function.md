# Source audit: cryptographic-hash-function (Name a cryptographic hash function)

Status approved, 53 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Algebraic, lattice, and ZK-friendly hashes · ~1 in bank · 6 verified missing

Missing: Poseidon, Rescue, MiMC, Pedersen hash, VSH, MuHash

- ✓ wiki `Category:Cryptographic hash functions`: 80 entries, 30 already in the bank, 50 new. New: Argon2, Balloon hashing, Bcrypt, Collision attack, Crypt, Cryptographic hash function, Elliptic curve only hash, Extendable output function, Fast syndrome based hash, GOST
- ✓ local `refs/wikipedia-lists/List_of_hash_functions.json`: a file (13719 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://csrc.nist.gov/projects/hash-functions`: HTTP 200, 51604 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## SHA-3 competition finalists and round-2 candidates · ~11 in bank · 5 verified missing

Missing: SIMD, Lane, Edon-R, NaSHA, Twister

- ✓ url `https://csrc.nist.gov/projects/hash-functions/sha-3-project`: HTTP 200, 47602 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ local `refs/wikipedia-lists/List_of_hash_functions.json`: a file (13719 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ wiki `Category:Cryptographic hash functions`: 80 entries, 30 already in the bank, 50 new; lists 3 of the missing (SIMD, Lane, NaSHA). New: Argon2, Balloon hashing, Bcrypt, Collision attack, Crypt, Cryptographic hash function, Elliptic curve only hash, Extendable output function, Fast syndrome based hash, GOST

## Keccak / SHA-3 and sponge XOFs · ~6 in bank · 4 verified missing

Missing: cSHAKE128, TurboSHAKE128, ParallelHash128, TupleHash128

- ✓ url `https://csrc.nist.gov/projects/hash-functions`: HTTP 200, 51604 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://keccak.team/`: HTTP 200, 24391 bytes, naming 1 of the missing (TurboSHAKE128): needs fetching (fetch-references.py) and an extract
- ✓ local `refs/wikipedia-lists/List_of_hash_functions.json`: a file (13719 bytes) naming 0 of the missing: needs an extract regex to harvest

## Lightweight and constrained-device hashes · ~3 in bank · 4 verified missing

Missing: PHOTON, SPONGENT, QUARK, Lesamnta-LW

- ✓ local `refs/wikipedia-lists/List_of_hash_functions.json`: a file (13719 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ wiki `Category:Cryptographic hash functions`: 80 entries, 30 already in the bank, 50 new; lists 1 of the missing (QUARK). New: Argon2, Balloon hashing, Bcrypt, Collision attack, Crypt, Cryptographic hash function, Elliptic curve only hash, Extendable output function, Fast syndrome based hash, GOST
- ✓ url `https://csrc.nist.gov/projects/lightweight-cryptography`: HTTP 200, 51013 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Legacy and early designs (1990s to 2000s) · ~9 in bank · 3 verified missing

Missing: Tiger2, Grindahl, Whirlpool-T

- ✓ local `refs/wikipedia-lists/Comparison_of_cryptographic_hash_functions.json`: a file (20680 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ github `torvalds/linux crypto`: 137 entries, 12 already in the bank, 125 new. New: 842, Kconfig, acompress, adiantum, aead, aegis neon, aegis, aegis128 core, aegis128 neon inner, aegis128 neon
- ✓ wiki `Category:Cryptographic hash functions`: 80 entries, 30 already in the bank, 50 new. New: Argon2, Balloon hashing, Bcrypt, Collision attack, Crypt, Cryptographic hash function, Elliptic curve only hash, Extendable output function, Fast syndrome based hash, GOST

## National and regional standards · ~4 in bank · 2 verified missing

Missing: HAS-160, Kupyna

- ✓ github `torvalds/linux crypto`: 137 entries, 12 already in the bank, 125 new. New: 842, Kconfig, acompress, adiantum, aead, aegis neon, aegis, aegis128 core, aegis128 neon inner, aegis128 neon
- ~ github `openssl/openssl crypto/sm3`: 6 entries, 1 already in the bank, 5 new (shares almost nothing with the bank: probably not a list of this category). New: asm, build, legacy sm3, sm3 local, sm3 riscv
- ✓ wiki `Category:Cryptographic hash functions`: 80 entries, 30 already in the bank, 50 new; lists 2 of the missing (HAS-160, Kupyna). New: Argon2, Balloon hashing, Bcrypt, Collision attack, Crypt, Cryptographic hash function, Elliptic curve only hash, Extendable output function, Fast syndrome based hash, GOST

## SHA-0/SHA-1/SHA-2 family · ~8 in bank · 1 verified missing

Missing: SHA-512/224

- ✓ url `https://csrc.nist.gov/publications/detail/fips/180/4/final`: HTTP 200, 41038 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ github `openssl/openssl crypto/sha`: 14 entries, 3 already in the bank, 11 new. New: asm, build, keccak1600, sha1 one, sha1dgst, sha3 encode, sha3 x4 avx512vl, sha local, sha loongarch, sha ppc
- ✓ github `torvalds/linux crypto`: 137 entries, 12 already in the bank, 125 new. New: 842, Kconfig, acompress, adiantum, aead, aegis neon, aegis, aegis128 core, aegis128 neon inner, aegis128 neon

## RIPEMD family · ~3 in bank · 1 verified missing

Missing: RIPEMD-256

- ~ github `openssl/openssl crypto/ripemd`: 6 entries, 0 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category). New: asm, build, dgst, local, one, rmdconst
- ✓ github `torvalds/linux crypto`: 137 entries, 12 already in the bank, 125 new. New: 842, Kconfig, acompress, adiantum, aead, aegis neon, aegis, aegis128 core, aegis128 neon inner, aegis128 neon
- ✓ wiki `Category:Cryptographic hash functions`: 80 entries, 30 already in the bank, 50 new. New: Argon2, Balloon hashing, Bcrypt, Collision attack, Crypt, Cryptographic hash function, Elliptic curve only hash, Extendable output function, Fast syndrome based hash, GOST

## BLAKE family · ~4 in bank · 1 verified missing

Missing: BLAKE2X

- ✗ github `openssl/openssl crypto/blake2`: gh api: gh: Not Found (HTTP 404)
- ✓ github `torvalds/linux crypto`: 137 entries, 12 already in the bank, 125 new. New: 842, Kconfig, acompress, adiantum, aead, aegis neon, aegis, aegis128 core, aegis128 neon inner, aegis128 neon
- ✓ wiki `Category:Cryptographic hash functions`: 80 entries, 30 already in the bank, 50 new. New: Argon2, Balloon hashing, Bcrypt, Collision attack, Crypt, Cryptographic hash function, Elliptic curve only hash, Extendable output function, Fast syndrome based hash, GOST

## MD family · ~4 in bank · 0 verified missing

- ✓ wiki `Category:Cryptographic hash functions`: 80 entries, 30 already in the bank, 50 new. New: Argon2, Balloon hashing, Bcrypt, Collision attack, Crypt, Cryptographic hash function, Elliptic curve only hash, Extendable output function, Fast syndrome based hash, GOST
- ~ github `openssl/openssl crypto/md5`: 7 entries, 1 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category). New: asm, build, dgst, local, one, riscv
- ✓ local `refs/wikipedia-lists/Comparison_of_cryptographic_hash_functions.json`: a file (20680 bytes) naming 0 of the missing: needs an extract regex to harvest
