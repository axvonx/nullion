# Source audit: non-cryptographic-hash-function (Name a non-cryptographic hash function)

Status approved, 75 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Language-runtime and hash-table hashes · ~4 in bank · 4 verified missing

Missing: Java String.hashCode, Python str hash, Go memhash, Lua string hash

- ✗ local `kernel/linux-src/include/linux/hash.h`: no such path under ~/nullion-corpora
- ✗ local `src/rust/library/core/src/hash`: no such path under ~/nullion-corpora

## Classic byte-at-a-time string hashes · ~5 in bank · 3 verified missing

Missing: Jenkins one-at-a-time, Java String.hashCode, DJBX33A

- ✓ wiki `Category:Hash_functions`: 89 entries, 10 already in the bank, 79 new. New: Argon2, Ascon, BLAKE, Bcrypt, Bitstate hashing, Collision attack, Computation of cyclic redundancy checks, Crypt, Cryptographic hash function, Cyclic redundancy check
- ✓ local `refs/wikipedia-lists/List_of_hash_functions.json`: a file (13719 bytes) naming 0 of the missing: needs an extract regex to harvest

## Checksums and CRCs · ~4 in bank · 3 verified missing

Missing: CRC-16, CRC-8, Internet checksum (RFC 1071)

- ~ local `kernel/linux-src/lib`: 227 entries, 2 already in the bank, 225 new (shares almost nothing with the bank: probably not a list of this category). New: bust spinlocks, test objpool, llist, sg split, lshrdi3, fdt empty tree, test context analysis, locking selftest, oid registry, btree
- ✓ wiki `Category:Checksum_algorithms`: 32 entries, 3 already in the bank, 29 new. New: BLAKE, BSD checksum, Bookland, Checksum, Cksum, Computation of cyclic redundancy checks, Cyclic redundancy check, Damm algorithm, David Whitaker, Gordon Foster

## Multiply-mix and wide-multiply fast hashes · ~8 in bank · 3 verified missing

Missing: Lookup8, SplitMix64 mixer, Murmur3 fmix64 finalizer

- ✓ github `rurban/smhasher`: 276 entries, 125 already in the bank, 151 new. New: .appveyor, .cirrus, .clang format, .github, .gitignore, .gitmodules, .travis, .whitesource, AvalancheTest, AvalancheTest
- ✓ local `refs/wikipedia-lists/List_of_hash_functions.json`: a file (13719 bytes) naming 0 of the missing: needs an extract regex to harvest

## Universal and tabulation hashing · ~8 in bank · 2 verified missing

Missing: Multiply-shift hashing, Carter-Wegman universal hashing

- ✓ local `refs/wikipedia-lists/List_of_hash_functions.json`: a file (13719 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ github `rurban/smhasher`: 276 entries, 125 already in the bank, 151 new. New: .appveyor, .cirrus, .clang format, .github, .gitignore, .gitmodules, .travis, .whitesource, AvalancheTest, AvalancheTest

## Rolling hashes · ~2 in bank · 2 verified missing

Missing: Rabin fingerprint, Gear hash

- ✓ local `refs/wikipedia-lists/List_of_hash_functions.json`: a file (13719 bytes) naming 1 of the missing (Rabin fingerprint): needs an extract regex to harvest
- ✓ github `rurban/smhasher`: 276 entries, 125 already in the bank, 151 new. New: .appveyor, .cirrus, .clang format, .github, .gitignore, .gitmodules, .travis, .whitesource, AvalancheTest, AvalancheTest

## Murmur, Jenkins and CityHash-era general-purpose hashes · ~8 in bank · 2 verified missing

Missing: Jenkins lookup2, CityHash128

- ✗ local `src/abseil/absl/hash`: no such path under ~/nullion-corpora
- ✓ github `rurban/smhasher`: 276 entries, 125 already in the bank, 151 new. New: .appveyor, .cirrus, .clang format, .github, .gitignore, .gitmodules, .travis, .whitesource, AvalancheTest, AvalancheTest
- ✗ wiki `Category:Non-cryptographic_hash_functions`: no such category in the local index

## Obscure and experimental SMHasher-era hashes · ~20 in bank · 2 verified missing

Missing: Sanmayce Arifa, UMAC

- ✓ github `rurban/smhasher`: 276 entries, 125 already in the bank, 151 new. New: .appveyor, .cirrus, .clang format, .github, .gitignore, .gitmodules, .travis, .whitesource, AvalancheTest, AvalancheTest

## Hardware-accelerated (AES-NI and SIMD) hashes · ~5 in bank · 1 verified missing

Missing: AquaHash

- ✓ github `rurban/smhasher`: 276 entries, 125 already in the bank, 151 new. New: .appveyor, .cirrus, .clang format, .github, .gitignore, .gitmodules, .travis, .whitesource, AvalancheTest, AvalancheTest
- ✗ wiki `Category:Non-cryptographic_hash_functions`: no such category in the local index

## Keyed hash-flooding-resistant hashes · ~4 in bank · 1 verified missing

Missing: Dietzfelbinger multiply-shift

- ✗ local `src/rust/library/core/src/hash`: no such path under ~/nullion-corpora
- ✓ github `rurban/smhasher`: 276 entries, 125 already in the bank, 151 new. New: .appveyor, .cirrus, .clang format, .github, .gitignore, .gitmodules, .travis, .whitesource, AvalancheTest, AvalancheTest
