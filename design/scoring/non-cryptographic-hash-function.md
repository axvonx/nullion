# Scoring: non-cryptographic-hash-function (Name a non-cryptographic hash function)

86 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 14 (16%) | 14 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 7 (8%) | 6 | 0 |
| heisenbug | 62 (72%) | 63 | 0 |

Same tier as today: 85/86 (99%).

## Off-by-one (2)

CRC32 4.0 [0c 589q 17f 0s 82p], MurmurHash 3.1 [2834c 96q 5f 2893s 8p]

## Null pointer exception (14)

MD5 3.0* [10690c 0q 0f 0s 0p], SHA-256 3.0* [0c 1984q 0f 0s 670p], CRC-16 3.0 [0c 328q 0f 0s 6p], CRC64 2.9 [0c 21q 0f 0s 1p], Internet checksum 2.5 [1067c 0q 0f 0s 0p], xxHash 2.5 [0c 0q 55f 11461s 25p], cksum 2.4 [318c 0q 0f 0s 11p], djb2 2.4 [0c 0q 0f 0s 6p], CRC-8 2.3 [0c 15q 0f 0s 3p], CRC-24 2.2 [0c 0q 0f 0s 0p], Adler-32 2.2 [672c 39q 0f 0s 2p], FNV-1a 2.2 [0c 0q 0f 0s 13p], SHA-1 2.0* [7738c 2167q 0f 0s 230p], Rabin-Karp rolling hash 2.0 [0c 0q 0f 0s 0p]

## Memory leak (1)

SHA-3 1.1 [5747c 81q 0f 0s 71p]

## Race condition (7)

CityHash 1.8 [0c 0q 11f 1229s 3p], HighwayHash 1.2 [0c 0q 5f 1603s 1p], wyhash 1.1 [0c 0q 6f 1161s 7p], BLAKE2 1.0 [0c 0q 5f 0s 27p], SimHash 0.9 [538c 22q 1f 0s 11p], SipHash 0.8 [1663c 0q 0f 0s 19p], RIPEMD 0.7 [501c 24q 0f 0s 8p]

## Heisenbug (62)

FNV-1 1.8 [0c 0q 0f 0s 0p], BSD checksum 1.7 [63c 0q 0f 0s 0p], sdbm 1.7 [0c 0q 1f 0s 0p], FarmHash 1.7 [0c 0q 10f 663s 0p], lookup3 1.6 [634c 0q 0f 0s 0p], Fletcher's checksum 1.4 [690c 0q 0f 0s 1p], Longitudinal redundancy check 1.4 [283c 0q 0f 0s 0p], SYSV checksum 1.4 [10c 0q 0f 0s 0p], fasthash32 1.3 [0c 0q 0f 0s 0p], fasthash 1.3 [0c 0q 0f 0s 0p], Pearson hashing 1.2 [220c 0q 0f 0s 0p], PJW hash 1.1 [111c 0q 0f 0s 0p], Buzhash 1.1 [0c 0q 0f 0s 4p], SpookyHash 1.1 [0c 0q 1f 0s 0p], SuperFastHash 1.1 [0c 0q 0f 0s 0p], MetroHash 1.0 [0c 0q 4f 376s 0p], aHash 1.0 [0c 0q 0f 0s 0p], Zobrist hashing 1.0 [887c 0q 0f 0s 4p], Rabin fingerprint 0.9 [333c 0q 0f 0s 2p], fhtw 0.9 [0c 0q 0f 0s 0p], Toeplitz Hash Algorithm 0.9 [165c 0q 0f 0s 1p], komihash 0.9 [0c 0q 1f 289s 0p], SeaHash 0.9 [0c 0q 0f 0s 0p], Fletcher-4 0.9 [0c 0q 0f 0s 2p], UMASH 0.8 [0c 0q 0f 0s 5p], o1hash 0.8 [0c 0q 0f 0s 0p], FxHash 0.8 [0c 0q 0f 0s 3p], w1hash 0.8 [0c 0q 0f 0s 0p], tabulation hashing 0.7 [164c 0q 0f 0s 0p], rapidhash 0.7 [0c 0q 4f 936s 14p], t1ha 0.7 [0c 0q 0f 0s 0p], tifuhash 0.7 [0c 0q 0f 0s 0p], Pippip 0.7 [0c 0q 0f 0s 0p], Rainstorm 0.6 [0c 0q 0f 0s 0p], mir-hash 0.6 [0c 0q 0f 0s 0p], polymur-hash 0.6 [0c 0q 0f 0s 1p], mx3 0.6 [0c 0q 0f 0s 0p], a5hash 0.6 [0c 0q 0f 0s 1p], xmsx 0.6 [0c 0q 0f 0s 0p], Rainbow 0.6 [0c 0q 0f 0s 0p], CLHash 0.6 [0c 0q 0f 0s 0p], k-hashv 0.6 [0c 0q 0f 0s 0p], falkhash 0.6 [0c 0q 0f 0s 0p], tsip 0.6 [0c 0q 1f 0s 0p], HalftimeHash 0.5 [0c 0q 0f 0s 0p], GxHash 0.5 [0c 0q 0f 0s 8p], MUM 0.5 [0c 0q 1f 165s 0p], Chaskey 0.4 [0c 0q 0f 0s 1p], pengyhash 0.4 [0c 0q 0f 0s 0p], floppsyhash 0.3 [0c 0q 0f 0s 0p], prvhash 0.3 [0c 0q 1f 330s 0p], jodyhash 0.3 [0c 0q 0f 0s 0p], Discohash 0.3 [0c 0q 0f 0s 0p], LaneHash 0.3 [0c 0q 0f 0s 0p], silicium_hash 0.3 [0c 0q 0f 0s 0p], PMP_Multilinear 0.3 [0c 0q 0f 0s 0p], Edon-R 0.2 [0c 0q 0f 0s 0p], aesni-hash 0.2 [0c 0q 0f 0s 0p], VMAC 0.2 [117c 0q 0f 0s 0p], beamsplitter 0.2 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
