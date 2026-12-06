# Scoring: cryptographic-hash-function (Name a cryptographic hash function)

77 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (6%) | 5 | 0 |
| npe | 5 (6%) | 5 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 2 (3%) | 1 | 0 |
| heisenbug | 64 (83%) | 65 | 0 |

Same tier as today: 76/77 (99%).

## Off-by-one (5)

MD5 5.5 [10690c 0q 0f 0s 0p], SHA-256 5.4 [0c 1984q 0f 0s 670p], SHA-1 5.2 [0c 2167q 0f 0s 230p], Secure Hash Algorithms 5.0 [4719c 0q 0f 0s 0p], SHA-2 4.5 [0c 151q 5f 62s 67p]

## Null pointer exception (5)

SHA-512 4.2 [0c 465q 0f 0s 76p], SHA3-256 2.6 [0c 0q 0f 0s 13p], SHA-3 2.4 [0c 81q 0f 0s 71p], SHA-224 2.1 [0c 0q 0f 0s 4p], SHA3-512 2.1 [0c 0q 0f 0s 3p]

## Memory leak (1)

BLAKE3 1.6 [0c 0q 39f 6540s 94p]

## Race condition (2)

BLAKE2b 2.0 [0c 0q 5f 0s 27p], RIPEMD-160 1.5 [0c 24q 0f 0s 8p]

## Heisenbug (64)

SHA-384 2.0 [0c 0q 0f 0s 15p], BLAKE 1.6 [0c 0q 0f 0s 0p], SHA3-224 1.5 [0c 0q 0f 0s 0p], MD4 1.5 [677c 0q 0f 0s 0p], SHA3-384 1.5 [0c 0q 0f 0s 0p], BLAKE2s 1.4 [0c 0q 0f 0s 11p], MD2 1.3 [405c 0q 0f 0s 0p], Whirlpool 1.3 [1014c 0q 0f 0s 1p], SHA-512/256 1.2 [0c 0q 0f 0s 6p], VEST 1.2 [56c 0q 0f 0s 0p], HAS-160 1.1 [25c 0q 0f 0s 9p], SHAKE256 1.1 [0c 0q 0f 0s 2p], RIPEMD-256 1.1 [0c 0q 0f 0s 0p], SM3 1.1 [234c 0q 0f 0s 0p], Tiger 1.0 [287c 0q 3f 0s 0p], SHAKE128 1.0 [0c 0q 0f 0s 1p], LSH 1.0* [43c 0q 0f 0s 0p], HAVAL 1.0 [108c 0q 0f 0s 6p], Skein 1.0 [196c 0q 0f 0s 0p], NaSHA 0.9 [18c 0q 0f 0s 0p], SHA-512/224 0.9 [0c 0q 0f 0s 0p], RIPEMD-128 0.9 [0c 0q 0f 0s 0p], Groestl 0.8 [70c 0q 0f 0s 2p], LANE 0.7 [0c 0q 0f 0s 0p], RIPEMD-320 0.7 [0c 0q 0f 0s 0p], Snefru 0.7 [73c 0q 0f 0s 0p], FORK-256 0.7 [0c 0q 0f 0s 0p], MD6 0.7 [570c 0q 0f 0s 0p], UUHash 0.7 [0c 0q 0f 0s 0p], N-Hash 0.6 [0c 0q 0f 0s 0p], Panama 0.6 [66c 0q 0f 0s 0p], Fugue 0.6 [12c 0q 0f 0s 0p], JH 0.6 [305c 0q 0f 0s 0p], GOST R 34.11-94 0.6 [156c 0q 10f 0s 0p], SANDstorm hash 0.6 [0c 0q 0f 0s 0p], Streebog 0.6 [290c 0q 1f 0s 1p], Kupyna 0.6 [59c 0q 0f 0s 0p], CubeHash 0.5 [63c 0q 0f 0s 0p], FSB 0.5 [0c 0q 0f 0s 0p], Gimli 0.5 [0c 1q 0f 0s 0p], Quark 0.5 [0c 0q 8f 0s 0p], Ascon-Hash 0.5 [0c 0q 0f 0s 0p], SHA-0 0.5 [0c 0q 0f 0s 5p], SMASH 0.5 [0c 0q 2f 0s 0p], HAS-V 0.5 [0c 0q 0f 0s 5p], Spectral Hash 0.5 [22c 0q 0f 0s 0p], KangarooTwelve 0.4 [0c 0q 0f 0s 6p], SWIFFT 0.4 [110c 0q 0f 0s 1p], Blue Midnight Wish 0.3 [0c 0q 0f 0s 0p], SIMD 0.3 [31c 0q 3f 0s 0p], SHAvite-3 0.3 [0c 0q 0f 0s 0p], Hamsi 0.3 [0c 0q 0f 0s 0p], Xoodyak 0.3 [0c 0q 0f 0s 1p], MDC-2 0.3 [66c 0q 0f 0s 0p], Elliptic curve only hash 0.3 [35c 0q 0f 0s 0p], Shabal 0.2 [22c 0q 0f 0s 0p], Fast syndrome-based hash 0.2 [63c 0q 0f 0s 0p], VSH 0.1 [0c 0q 0f 292s 0p], Very smooth hash 0.0* [51c 0q 0f 0s 0p], Luffa 0.0* [0c 0q 0f 0s 1p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
