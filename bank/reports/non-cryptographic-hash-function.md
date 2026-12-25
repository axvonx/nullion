# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: hash.

## non-cryptographic-hash-function

9 candidates; 8 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| CRC-8 ⚠ no evidence | 0 | 1 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRC-16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BSD checksum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSV checksum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cksum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Longitudinal redundancy check ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toeplitz Hash Algorithm ⚠ no evidence | 0 | 1 | 0 | 0.00 | race | judge | race | — |
| Rabin fingerprint ⚠ no evidence | 0 | 0 | 5 | 0.00 | race | judge | race | — |
| SimHash | 0 | 0 | 11 | 0.00 | heisenbug | counts | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: a5hash, adler-32, aesni-hash, ahash, beamsplitter, blake2, buzhash, chaskey, cityhash, clhash, crc32, crc64, discohash, djb2, edon-r, falkhash, farmhash, farsh, fasthash, fhtw, fletcher's checksum, floppsyhash, fnv-1, fnv-1a, fxhash, gxhash, halftimehash, hasshe2, highwayhash, jodyhash, k-hashv, khash, komihash, lanehash, lookup3, md5, meowhash, metrohash, mir-hash, mum, murmurhash, mx3, o1hash, pearson hashing, pengyhash, pippip, pjw hash, pmp_multilinear, polymur-hash, prvhash, rabin-karp rolling hash, rainbow, rainstorm, rapidhash, ripemd, sdbm, seahash, sha-1, sha-256, sha-3, silicium_hash, siphash, spookyhash, superfasthash, t1ha, tabulation hashing, tifuhash, tsip, umash, vmac, w1hash, wyhash, xmsx, xxhash, zobrist hashing

## Re-source report

2026-11-30 08:49 UTC, scripts/bank/resource.py (pipeline v1, 4ac4f77+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 75 -> 84 (9 added). Scope: existing.
- Head recall (probe of 56): 33 -> 35 playable. Still missed (no source names them; add by hand if they belong): FNV-0, Jenkins lookup2, BKDR hash, DEK hash, AP hash, RS hash, JS hash, Kernighan-Ritchie hash, CRC-16-CCITT, CRC-64-ISO, CRC-64-ECMA, CRC-64-WE, CRC-16-Modbus, CRC-32Q, CRC-32-BZIP2, CRC-24-OpenPGP, CRC-15-CAN, CRC-5-USB, CRC-4-ITU, CRC-8-Maxim, Fletcher-64.
- Precision on added answers: 9/9 members; tier questionable: Longitudinal redundancy check.
- Sources added to the plan: Category:Checksum algorithms, Category:Hash functions, refs/wikipedia-lists/List_of_hash_functions.links.txt; scope Main sources written: Hash functions, List of hash functions, Checksum algorithms.
- Cost: 7 calls, 32,734 tokens in, 36,487 out; 144 s wall (memory 57s, sources 3s, pipeline 54s, names 18s, precision 10s).

### Added, by tier

- **Memory leak** (3): cksum, CRC-8, CRC-16
- **Race condition** (4): BSD checksum, SYSV checksum, Toeplitz Hash Algorithm, Rabin fingerprint
- **Heisenbug** (2): Longitudinal redundancy check, SimHash

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): t1ha2_atonce -> t1ha.
- Rejected to design/inbox-rejected/non-cryptographic-hash-function.md: 27.
- Left for you in the Inbox: 3.

### 2026-12-01 03:10 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Fletcher-4, fasthash32.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/non-cryptographic-hash-function.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:13 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Internet checksum, CRC-24.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/non-cryptographic-hash-function.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (29): CRC-32K, CityHash128, CityHash32, CityHash64, CityHashCrc128, FarmHash128, FarmHash32, FarmHash64, HighwayHash64, Jenkins One-at-a-Time, Lookup2, Marvin32, MurmurHash2A, MurmurHash3_x86_32, MurmurHash3_x86_128, MurmurHash3_x64_128, OSDB hash, MetroHash64_1, MetroHash64_2, MetroHash128, MetroHash128_1, MetroHash128_2, MetroHash64, multiply-shift, xxHash32, xxHash64, XXH128, Crap8, GoodOAAT.
- Folded into an existing answer as an alias (1): FNV1a_YT -> FNV-1a.
- Rejected to design/inbox-rejected/non-cryptographic-hash-function.md: 40.
- Left for you in the Inbox: 17 (7 unsure, 10 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:26 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): MUM/mir, JSHash.
- Folded into an existing answer as an alias (8): FNV-64 -> FNV-1a, MurmurHash2_160 -> MurmurHash, PMurHash32 -> MurmurHash, JenkinsOOAT_perl -> Jenkins One-at-a-Time, MetroHash128CRC_1 -> MetroHash, MetroHash128CRC_2 -> MetroHash, MetroHash64CRC_1 -> MetroHash, MetroHash64CRC_2 -> MetroHash.
- Rejected to design/inbox-rejected/non-cryptographic-hash-function.md: 10.
- Left for you in the Inbox: 21 (11 unsure, 10 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:33 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): MurmurOAAT, X17, FastestHash, FNV1A_Pippip_Yurii, FNV1A_Totenschiff, PMPML_32, PMPML_64, Nilsimsa, UUHash.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/non-cryptographic-hash-function.md: 1.
- Left for you in the Inbox: 14 (4 unsure, 10 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:32 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): mirhashstrict32low, pair multiply-shift.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/non-cryptographic-hash-function.md: 11.
- Left for you in the Inbox: 10 (0 unsure, 0 proposed aliases, 10 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:43 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): BKDR hash, CRC-16-CCITT, CRC-64-ECMA, Fletcher-64, loselose.
- Folded into an existing answer as an alias (3): DJBX33A -> djb2, MurmurHash64A -> MurmurHash, MurmurHash64B -> MurmurHash.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/non-cryptographic-hash-function.md: 0.
- Left for you in the Inbox: 10 (0 unsure, 0 proposed aliases, 10 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:12 UTC (Sonnet; its 13 unsure to Opus, which answered 13; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): TLSH (TLSH is a locality-sensitive fuzzy hash for similarity, not a fixed digest of exact input in the sense of the spec's hash/checksum functions; it is a similarity digest, and the evidence is not strong enough to count it. Unsure it fits.); xfs_da_hashname (It is a function name in the XFS kernel code, not a named hash kind; functions never count.); ssdeep (Wikipedia article exists but ssdeep is a fuzzy (context triggered piecewise) hashing program, not a fixed-size digest of the plain kind; it is a tool, and the scope's fixed-size checksum/hash definition excludes similarity-hash tools.))

- Accepted into their suggested tiers as (auto), no source names them (32): AP hash, CRC-15/CAN, CRC-16/ARC, CRC-16/KERMIT, CRC-16/MODBUS, CRC-16/XMODEM, CRC-32/BZIP2, CRC-32/MPEG-2, CRC-64/ISO, CRC-64/XZ, CRC-8/MAXIM-DOW, CRC-T10DIF, ChibiHash, DEK hash, GNU hash, Gear hash, LowLevelHash, MuseAir, QuickXorHash, RS hash, Rollsum, Rupasov hash, TEA hash, aeshash, dx_hack_hash, Fletcher-2, foldhash, half-MD4, jhash, ntHash, r5 hash, rsync rolling checksum.
- Folded into an existing answer as an alias (1): djb2a -> djb2.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/non-cryptographic-hash-function.md: 7.
- Left for you in the Inbox: 13 (3 unsure, 0 proposed aliases, 10 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/non-cryptographic-hash-function.md: 3.
- Left for you in the Inbox: 10 (0 unsure, 0 proposed aliases, 10 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
