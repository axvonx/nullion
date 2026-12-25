# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: hash.

## cryptographic-hash-function

18 candidates; 7 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Secure Hash Algorithms | 0 | 53 | 21 | 0.80 | npe | counts | off-by-one | — |
| Lane | 0 | 7 | 7 | 0.80 | heisenbug | judge | heisenbug | — |
| SIMD ⚠ counts said npe | 0 | 7 | 16 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Spectral Hash ⚠ counts said npe | 0 | 35 | 3 | 0.67 | race | judge (override) | race | — |
| SMASH | 0 | 5 | 1 | 0.48 | heisenbug | judge | heisenbug | — |
| Kupyna | 0 | 5 | 0 | 0.34 | heisenbug | judge | heisenbug | — |
| Quark | 0 | 4 | 0 | 0.31 | heisenbug | judge | heisenbug | — |
| HAS-V | 0 | 3 | 0 | 0.27 | heisenbug | judge | heisenbug | — |
| Very smooth hash | 0 | 2 | 0 | 0.21 | heisenbug | judge | heisenbug | — |
| Fast syndrome-based hash | 0 | 2 | 0 | 0.21 | heisenbug | judge | heisenbug | — |
| HAS-160 | 0 | 1 | 0 | 0.13 | race | judge | race | — |
| VEST | 0 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Elliptic curve only hash | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| MASH-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SANDstorm hash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NaSHA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UUHash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RIPEMD-256 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): SIMD (counts said npe, now heisenbug), Spectral Hash (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: ascon-hash, blake, blake2b, blake2s, blake3, blue midnight wish, cubehash, echo, fork-256, fugue, gimli, gost r 34.11-94, groestl, hamsi, haval, jh, kangarootwelve, lsh, luffa, md2, md4, md5, md6, mdc-2, n-hash, panama, radiogatun, ripemd-128, ripemd-160, ripemd-320, sha-0, sha-1, sha-2, sha-224, sha-256, sha-3, sha-384, sha-512, sha-512/256, sha3-256, sha3-512, shabal, shake128, shake256, shavite-3, skein, sm3, snefru, streebog, swifft, tiger, whirlpool, xoodyak

## Re-source report

2026-11-30 06:29 UTC, scripts/bank/resource.py (pipeline v1, 05bdfb8+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 53 -> 71 (18 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 55): 46 -> 49 playable. Still missed (no source names them; add by hand if they belong): SHA-512/224, FIPS 202, Tiger2, Edon-R, MDC-4, ARIRANG.
- Precision on added answers: 10/10 members; tier questionable: Kupyna.
- Sources added to the plan: Category:Cryptographic hash functions, openssl/openssl/crypto/sha, refs/wikipedia-lists/Comparison_of_cryptographic_hash_functions.links.txt, refs/wikipedia-lists/List_of_hash_functions.links.txt; scope Main sources written: Comparison of cryptographic hash functions, torvalds/linux/crypto, List of hash functions, Cryptographic hash functions, openssl/openssl/crypto/sha.
- Cost: 7 calls, 35,583 tokens in, 38,907 out; 193 s wall (scope 25s, memory 64s, sources 11s, pipeline 62s, names 16s, precision 14s).

### Added, by tier

- **Null pointer exception** (1): Secure Hash Algorithms
- **Race condition** (6): HAS-160, Kupyna, LANE, SIMD, RIPEMD-256, Spectral Hash
- **Heisenbug** (11): MASH-1, HAS-V, Quark, SMASH, SANDstorm hash, Very smooth hash, VEST, NaSHA, UUHash, Fast syndrome-based hash, Elliptic curve only hash

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (6): ECOH, FSB, MASH-2, VSH, SHA3-224, SHA3-384.
- Folded into an existing answer as an alias (18): HAVAL-3-128 -> HAVAL, HAVAL-3-160 -> HAVAL, HAVAL-3-192 -> HAVAL, HAVAL-3-224 -> HAVAL, HAVAL-3-256 -> HAVAL, HAVAL-4-128 -> HAVAL, HAVAL-4-160 -> HAVAL, HAVAL-4-192 -> HAVAL, HAVAL-4-224 -> HAVAL, HAVAL-4-256 -> HAVAL, HAVAL-5-128 -> HAVAL, HAVAL-5-160 -> HAVAL, HAVAL-5-192 -> HAVAL, HAVAL-5-224 -> HAVAL, HAVAL-5-256 -> HAVAL, Tiger-192 -> Tiger, Tiger-160 -> Tiger, Tiger-128 -> Tiger.
- Rejected to design/inbox-rejected/cryptographic-hash-function.md: 6.
- Left for you in the Inbox: 1.

### 2026-12-01 03:12 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cryptographic-hash-function.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:08 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): SHA-512/224.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cryptographic-hash-function.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:21 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): BLAKE2X -> BLAKE2b.
- Rejected to design/inbox-rejected/cryptographic-hash-function.md: 6.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cryptographic-hash-function.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-22 05:19 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Edon-R, Lesamnta.
- Folded into an existing answer as an alias (1): Tiger2 -> Tiger.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-hash-function.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:04 UTC (Sonnet; its 23 unsure to Opus, which answered 23; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): HASH 2X (Only a 'citation needed' entry in the NIST competition list; no evidence of a published design, and the listed name includes a citation marker.); Twister [ 50 ] [ 51 ] (Twister is a real SHA-3 candidate, but this entry is the name with citation markers, a spelling variant of 'Twister'; should be cleaned to 'Twister'.); Poseidon2 (Algebraic hash for ZK proofs; it is not a standard-defined general hash and is a variant of Poseidon, so it is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (64): ARIRANG, AURORA, Anemoi, Ascon-XOF128, CHI, CRUNCH, CellHash, Charles–Goren–Lauter hash, Chaum–van Heijst–Pfitzmann hash, Cheetah, DHA-256, Dynamic SHA, ESSENCE, ESCH256, FFT-Hash, GLUON, Griffin, Grindahl, Haraka, KNOT-Hash, LAKE, LASH, Lesamnta-LW, MDC-4, MiMC, Monolith, PHOTON, ParallelHash128, Pedersen hash, Poseidon, Reinforced Concrete, Rescue, Rescue-Prime, SPONGENT, SWIFFTX, Subterranean 2.0, Tip5, TupleHash, TurboSHAKE, Twister, Zémor–Tillich hash, bash-hash, Belt-Hash, cSHAKE, Abacus, Blender, Boole, DCH, Dynamic SHA2, EnRUPT, Khichidi-1, LUX, MCSSHA-3, MIXIT, Maraca, MeshHash, MuHash, SHAMATA, Sarmal [ 26 ], Sgàil [ 48 ] [ 49 ], StreamHash [ 4 ] [ 62 ], TIB3 [ 27 ], Tangle [ 4 ] [ 63 ], Zémor-Tillich hash function.
- Folded into an existing answer as an alias (6): BLAKE2bp -> BLAKE2b, BLAKE2sp -> BLAKE2b, Kupyna-256 -> Kupyna, LSH-512 -> LSH, Whirlpool-0 -> Whirlpool, Whirlpool-T -> Whirlpool.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-hash-function.md: 8.
- Left for you in the Inbox: 12 (12 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (9): LPS hash -> Charles–Goren–Lauter hash, ParallelHash -> ParallelHash128, TupleHash128 -> TupleHash, TurboSHAKE128 -> TurboSHAKE, TurboSHAKE256 -> TurboSHAKE, bash256 -> bash-hash, bash384 -> bash-hash, bash512 -> bash-hash, cSHAKE128 -> cSHAKE.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographic-hash-function.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
