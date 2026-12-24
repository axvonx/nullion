# Scoring: non-cryptographic-hash-function (Name a non-cryptographic hash function)

156 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 16 (10%) | 11 | 0 |
| leak | 0 (0%) | 13 | 0 |
| race | 5 (3%) | 31 | 0 |
| heisenbug | 133 (85%) | 99 | 0 |

Same tier as today: 116/156 (74%).

## Off-by-one (2)

CRC32 4.0 [0c 589q 17f 0s 82p], MurmurHash 3.1 [2834c 96q 5f 2893s 8p]

## Null pointer exception (16)

CRC-16 3.0 [0c 328q 0f 0s 6p], CRC64 2.9 [0c 21q 0f 0s 1p], CRC-32/MPEG-2 2.9 [0c 0q 0f 0s 0p], CRC-32/BZIP2 2.7 [0c 0q 0f 0s 0p], CRC-16-CCITT 2.6 [0c 0q 0f 0s 0p], Internet checksum 2.5 [1067c 0q 0f 0s 0p], xxHash 2.5 [0c 0q 55f 11461s 25p], cksum 2.4 [318c 0q 0f 0s 11p], djb2 2.4 [0c 0q 0f 0s 6p], CRC-32K 2.4 [0c 0q 0f 0s 0p], CRC-8 2.3 [0c 15q 0f 0s 3p], CRC-24 2.2 [0c 0q 0f 0s 0p], Adler-32 2.2 [672c 39q 0f 0s 2p], FNV-1a 2.2 [0c 0q 0f 0s 13p], MurmurHash3_x86_32 2.0 [0c 0q 0f 0s 0p], Rabin-Karp rolling hash 2.0 [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (5)

CityHash 1.8 [0c 0q 11f 1229s 3p], HighwayHash 1.2 [0c 0q 5f 1603s 1p], wyhash 1.1 [0c 0q 6f 1161s 7p], SimHash 0.9 [538c 22q 1f 0s 11p], SipHash 0.8 [1663c 0q 0f 0s 19p]

## Heisenbug (133)

Jenkins One-at-a-Time 2.0 [0c 0q 0f 0s 0p], CRC-16/XMODEM 2.0 [0c 0q 0f 0s 1p], MurmurHash3_x64_128 2.0 [0c 0q 0f 0s 0p], xxHash64 1.9 [0c 0q 0f 0s 3p], MurmurHash3_x86_128 1.9 [0c 0q 0f 0s 0p], CRC-16/MODBUS 1.9 [0c 0q 0f 0s 0p], loselose 1.9 [0c 0q 0f 0s 0p], FNV-1 1.8 [0c 0q 0f 0s 0p], MurmurHash2A 1.8 [0c 0q 0f 0s 0p], xxHash32 1.8 [0c 0q 0f 0s 1p], BSD checksum 1.7 [63c 0q 0f 0s 0p], sdbm 1.7 [0c 0q 1f 0s 0p], FarmHash 1.7 [0c 0q 10f 663s 0p], CityHash128 1.7 [0c 0q 0f 0s 0p], CityHash64 1.7 [0c 0q 0f 0s 4p], XXH128 1.6 [0c 0q 0f 0s 0p], lookup3 1.6 [634c 0q 0f 0s 0p], CRC-16/ARC 1.6 [0c 0q 0f 0s 0p], MurmurOAAT 1.6 [0c 0q 0f 0s 0p], CityHash32 1.5 [0c 0q 0f 0s 0p], FarmHash64 1.5 [0c 0q 0f 0s 0p], CRC-64/XZ 1.5 [0c 0q 0f 0s 0p], Fletcher's checksum 1.4 [690c 0q 0f 0s 1p], CRC-T10DIF 1.4 [0c 0q 0f 0s 0p], BKDR hash 1.4 [0c 0q 0f 0s 0p], CRC-64/ISO 1.4 [0c 0q 0f 0s 0p], FarmHash32 1.4 [0c 0q 0f 0s 0p], Longitudinal redundancy check 1.4 [283c 0q 0f 0s 0p], SYSV checksum 1.4 [10c 0q 0f 0s 0p], FarmHash128 1.4 [0c 0q 0f 0s 0p], CRC-16/KERMIT 1.4 [0c 0q 0f 0s 0p], rsync rolling checksum 1.3 [0c 0q 0f 0s 0p], RS hash 1.3 [0c 0q 0f 0s 0p], fasthash32 1.3 [0c 0q 0f 0s 0p], foldhash 1.3 [0c 0q 0f 0s 0p], UUHash 1.3 [0c 0q 0f 0s 0p], fasthash 1.3 [0c 0q 0f 0s 0p], CRC-8/MAXIM-DOW 1.2 [0c 0q 0f 0s 0p], Pearson hashing 1.2 [220c 0q 0f 0s 0p], PJW hash 1.1 [111c 0q 0f 0s 0p], Rollsum 1.1 [0c 0q 0f 0s 0p], QuickXorHash 1.1 [0c 0q 0f 0s 0p], Buzhash 1.1 [0c 0q 0f 0s 4p], CityHashCrc128 1.1 [0c 0q 0f 0s 0p], Crap8 1.1 [0c 0q 0f 0s 0p], ntHash 1.1 [0c 0q 2f 111s 1p], SpookyHash 1.1 [0c 0q 1f 0s 0p], DEK hash 1.1 [0c 0q 0f 0s 0p], SuperFastHash 1.1 [0c 0q 0f 0s 0p], JSHash 1.0 [0c 0q 1f 0s 0p], r5 hash 1.0 [0c 0q 0f 0s 0p], jhash 1.0 [0c 0q 0f 0s 0p], CRC-64-ECMA 1.0 [0c 0q 0f 0s 0p], MetroHash 1.0 [0c 0q 4f 376s 0p], MetroHash64 1.0 [0c 0q 0f 0s 0p], aHash 1.0 [0c 0q 0f 0s 0p], Zobrist hashing 1.0 [887c 0q 0f 0s 4p], Fletcher-2 1.0 [0c 0q 0f 0s 0p], MetroHash128 1.0 [0c 0q 0f 0s 0p], Rabin fingerprint 0.9 [333c 0q 0f 0s 2p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
