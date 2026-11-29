# Source audit: post-quantum-signature-scheme (Name a post-quantum signature scheme)

Status approved, 46 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Multivariate quadratic (MQ) · ~8 in bank · 3 verified missing

Missing: HFEv-, Quartz, Gui

- ✓ github `open-quantum-safe/liboqs src/sig`: 14 entries, 12 already in the bank, 2 new. New: sig, sig
- ✓ local `refs/wikipedia-lists/Post-quantum_cryptography.json`: a file (95174 bytes) naming 1 of the missing (Gui): needs an extract regex to harvest
- ✓ url `https://csrc.nist.gov/projects/post-quantum-cryptography`: HTTP 200, 61198 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Code-based (syndrome decoding / Hamming / rank metric) · ~6 in bank · 3 verified missing

Missing: RankSign, Durandal, CodeSign

- ✓ github `open-quantum-safe/liboqs src/sig`: 14 entries, 12 already in the bank, 2 new. New: sig, sig
- ~ github `PQClean/PQClean crypto_sign`: 19 entries, 0 already in the bank, 19 new (shares almost nothing with the bank: probably not a list of this category). New: falcon 1024, falcon 512, falcon padded 1024, falcon padded 512, ml dsa 44, ml dsa 65, ml dsa 87, sha2 128f simple, sha2 128s simple, sha2 192f simple
- ✓ wiki `Category:Post-quantum cryptography`: 37 entries, 4 already in the bank, 33 new. New: BLISS signature scheme, Fujisaki–Okamoto transformation, GGH encryption scheme, GGH signature scheme, Grover's algorithm, HEAAN, Hash based cryptography, Hidden Field Equations, IEEE P1363, Ideal lattice

## MPC-in-the-head / VOLE-in-the-head (ZK-based) · ~7 in bank · 3 verified missing

Missing: Banquet, BBQ, Limbo

- ✓ github `open-quantum-safe/liboqs src/sig`: 14 entries, 12 already in the bank, 2 new. New: sig, sig
- ✓ wiki `Category:Post-quantum cryptography`: 37 entries, 4 already in the bank, 33 new. New: BLISS signature scheme, Fujisaki–Okamoto transformation, GGH encryption scheme, GGH signature scheme, Grover's algorithm, HEAAN, Hash based cryptography, Hidden Field Equations, IEEE P1363, Ideal lattice
- ✓ url `https://csrc.nist.gov/projects/post-quantum-cryptography`: HTTP 200, 61198 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Isogeny-based · ~1 in bank · 3 verified missing

Missing: CSI-FiSh, SeaSign, CSI-SharK

- ✓ wiki `Category:Post-quantum cryptography`: 37 entries, 4 already in the bank, 33 new. New: BLISS signature scheme, Fujisaki–Okamoto transformation, GGH encryption scheme, GGH signature scheme, Grover's algorithm, HEAAN, Hash based cryptography, Hidden Field Equations, IEEE P1363, Ideal lattice
- ✓ local `refs/wikipedia-lists/Post-quantum_cryptography.json`: a file (95174 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://csrc.nist.gov/projects/post-quantum-cryptography`: HTTP 200, 61198 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Lattice-based (Fiat-Shamir / Gaussian sampling) · ~10 in bank · 2 verified missing

Missing: NTRUSign, pqNTRUSign

- ✓ github `open-quantum-safe/liboqs src/sig`: 14 entries, 12 already in the bank, 2 new. New: sig, sig
- ~ github `PQClean/PQClean crypto_sign`: 19 entries, 0 already in the bank, 19 new (shares almost nothing with the bank: probably not a list of this category). New: falcon 1024, falcon 512, falcon padded 1024, falcon padded 512, ml dsa 44, ml dsa 65, ml dsa 87, sha2 128f simple, sha2 128s simple, sha2 192f simple
- ✓ wiki `Category:Post-quantum cryptography`: 37 entries, 4 already in the bank, 33 new; lists 1 of the missing (NTRUSign). New: BLISS signature scheme, Fujisaki–Okamoto transformation, GGH encryption scheme, GGH signature scheme, Grover's algorithm, HEAAN, Hash based cryptography, Hidden Field Equations, IEEE P1363, Ideal lattice

## Other / exotic mathematical structures · ~4 in bank · 2 verified missing

Missing: Gui, TTS

- ✓ local `refs/wikipedia-lists/Post-quantum_cryptography.json`: a file (95174 bytes) naming 1 of the missing (Gui): needs an extract regex to harvest
- ✓ url `https://csrc.nist.gov/projects/post-quantum-cryptography`: HTTP 200, 61198 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Hash-based stateless (SPHINCS+ family) · ~3 in bank · 1 verified missing

Missing: Haraka-based SPHINCS+

- ✓ github `open-quantum-safe/liboqs src/sig`: 14 entries, 12 already in the bank, 2 new. New: sig, sig
- ~ github `PQClean/PQClean crypto_sign`: 19 entries, 0 already in the bank, 19 new (shares almost nothing with the bank: probably not a list of this category). New: falcon 1024, falcon 512, falcon padded 1024, falcon padded 512, ml dsa 44, ml dsa 65, ml dsa 87, sha2 128f simple, sha2 128s simple, sha2 192f simple
- ✓ wiki `Category:Post-quantum cryptography`: 37 entries, 4 already in the bank, 33 new. New: BLISS signature scheme, Fujisaki–Okamoto transformation, GGH encryption scheme, GGH signature scheme, Grover's algorithm, HEAAN, Hash based cryptography, Hidden Field Equations, IEEE P1363, Ideal lattice

## Hash-based stateful (Merkle/Winternitz/XMSS/LMS) · ~7 in bank · 1 verified missing

Missing: XMSS-T

- ✓ local `refs/wikipedia-lists/Post-quantum_cryptography.json`: a file (95174 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ github `open-quantum-safe/liboqs src/sig`: 14 entries, 12 already in the bank, 2 new. New: sig, sig
- ✓ url `https://csrc.nist.gov/projects/post-quantum-cryptography`: HTTP 200, 61198 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
