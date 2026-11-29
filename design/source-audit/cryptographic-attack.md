# Source audit: cryptographic-attack (Name a cryptographic attack)

Status draft, 102 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Oracle and protocol attacks · ~15 in bank · 8 verified missing

Missing: ROBOT attack, Raccoon attack, KRACK attack, Triple Handshake attack, Zombie POODLE, GOLDENDOODLE, Selfie attack, Cross-protocol attack

- ~ github `nabla-c0d3/sslyze sslyze/plugins`: 17 entries, 0 already in the bank, 17 new (shares almost nothing with the bank: probably not a list of this category). New: init, certificate info, compression plugin, early data plugin, ems extension plugin, encrypted client hello plugin, fallback scsv plugin, heartbleed plugin, http headers plugin, openssl ccs injection plugin
- ✓ wiki `Category:Cryptographic attacks`: 142 entries, 63 already in the bank, 79 new. New: Adaptive chosen ciphertext attack, Adversary, Aircrack ng, Attack model, Banburismus, Cache timing attack, Cain and Abel, Clock drift, Contact analysis, Crack

## Side-channel and fault attacks · ~21 in bank · 8 verified missing

Missing: Correlation power analysis, Template attack, Foreshadow, ZombieLoad, Retbleed, Plundervolt, Downfall, Load value injection

- ✓ wiki `Category:Side-channel attacks`: 31 entries, 10 already in the bank, 21 new; lists 4 of the missing (Foreshadow, Retbleed, Downfall, Load value injection). New: Cache timing attack, Cross site leaks, DMA attack, Downfall, Electromagnetic attack, Foreshadow, Hardware security bug, Kernel page table isolation, Lazy FP state restore, Load value injection
- ✗ local `kernel/linux-src/Documentation/admin-guide/hw-vuln`: no such path under ~/nullion-corpora
- ✓ local `refs/wikipedia-lists/Transient_execution_CPU_vulnerability.json`: a file (90283 bytes) naming 5 of the missing (Foreshadow, ZombieLoad, Retbleed, Downfall, Load value injection): needs an extract regex to harvest

## Block and stream cipher cryptanalysis · ~25 in bank · 7 verified missing

Missing: Square attack, Rectangle attack, Algebraic attack, Zero-correlation linear cryptanalysis, Multidimensional linear attack, Miss-in-the-middle attack, Saturation attack

- ~ wiki `Category:Block ciphers`: 144 entries, 0 already in the bank, 144 new (shares almost nothing with the bank: probably not a list of this category). New: 3 Way, AES implementations, AES instruction set, AES key schedule, AES GCM SIV, ARIA, Adiantum, Advanced Encryption Standard, Advanced Encryption Standard process, Akelarre
- ✓ local `refs/wikipedia-lists/Block_cipher.json`: a file (59692 bytes) naming 1 of the missing (Algebraic attack): needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/Stream_cipher.json`: a file (29163 bytes) naming 0 of the missing: needs an extract regex to harvest

## Public-key attacks · ~10 in bank · 7 verified missing

Missing: Shor's algorithm, Pollard's p-1 algorithm, Quadratic sieve, General number field sieve, Lenstra elliptic-curve factorization, Twist attack, Fermat factorization

- ✓ wiki `Category:Public-key cryptography`: 210 entries, 3 already in the bank, 207 new; lists 1 of the missing (Shor's algorithm). New: 1 vs 2 cycles problem, ARX, Active Directory, Android Privacy Guard, Anonymous veto network, Attribute based encryption, Authorization certificate, Automatic Certificate Management Environment, BLISS signature scheme, BLS digital signature
- ✓ wiki `Category:Integer factorization algorithms`: 26 entries, 0 already in the bank, 26 new; lists 5 of the missing (Shor's algorithm, Pollard's p-1 algorithm, Quadratic sieve, General number field sieve, Lenstra elliptic-curve factorization). New: Algebraic group factorization algorithm, Congruence of squares, Continued fraction factorization, Dixon's factorization method, Euler's factorization method, Factor base, Fast Library for Number Theory, Fermat's factorization method, General number field sieve, HHL algorithm
- ✓ wiki `Category:Cryptographic attacks`: 142 entries, 63 already in the bank, 79 new. New: Adaptive chosen ciphertext attack, Adversary, Aircrack ng, Attack model, Banburismus, Cache timing attack, Cain and Abel, Clock drift, Contact analysis, Crack

## Hash and collision attacks · ~7 in bank · 6 verified missing

Missing: Wang's attack, Herding attack, Nostradamus attack, Second-preimage attack, Dobbertin's attack, SLOTH attack

- ~ wiki `Category:Cryptographic hash functions`: 80 entries, 2 already in the bank, 78 new (shares almost nothing with the bank: probably not a list of this category). New: Argon2, Ascon, BLAKE, Balloon hashing, Bcrypt, Crypt, Cryptographic hash function, CubeHash, Elliptic curve only hash, Extendable output function
- ✓ local `refs/wikipedia-lists/Comparison_of_cryptographic_hash_functions.json`: a file (20680 bytes) naming 0 of the missing: needs an extract regex to harvest

## Search and precomputation · ~13 in bank · 5 verified missing

Missing: Baby-step giant-step attack, Number field sieve, Quadratic sieve, Pollard's p-1 algorithm, Elliptic curve method

- ✓ wiki `Category:Cryptographic attacks`: 142 entries, 63 already in the bank, 79 new. New: Adaptive chosen ciphertext attack, Adversary, Aircrack ng, Attack model, Banburismus, Cache timing attack, Cain and Abel, Clock drift, Contact analysis, Crack
- ✓ wiki `Category:Integer factorization algorithms`: 26 entries, 0 already in the bank, 26 new; lists 2 of the missing (Quadratic sieve, Pollard's p-1 algorithm). New: Algebraic group factorization algorithm, Congruence of squares, Continued fraction factorization, Dixon's factorization method, Euler's factorization method, Factor base, Fast Library for Number Theory, Fermat's factorization method, General number field sieve, HHL algorithm

## Classical cryptanalysis · ~10 in bank · 1 verified missing

Missing: Crib-dragging

- ~ wiki `Category:Classical cryptography`: 59 entries, 0 already in the bank, 59 new (shares almost nothing with the bank: probably not a list of this category). New: ADFGVX cipher, Affine cipher, Alberti cipher, Alphabetum Kaldeorum, Arnold Cipher, Atbash, Autokey cipher, Bacon's cipher, Beaufort cipher, Bifid cipher
- ✓ wiki `Category:Cryptographic attacks`: 142 entries, 63 already in the bank, 79 new. New: Adaptive chosen ciphertext attack, Adversary, Aircrack ng, Attack model, Banburismus, Cache timing attack, Cain and Abel, Clock drift, Contact analysis, Crack
