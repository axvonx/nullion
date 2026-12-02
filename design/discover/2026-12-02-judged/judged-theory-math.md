# Theory / math slice: judged

Ranked by the owner-confirmed weights (head everyone can enter + deep tail, clean source, no overlap). Overlap figures come from an exact-name check of 15–25 examples per item against `bank/*/*.md` (aliases included).

## Keep

- [ ] **1. Name a character encoding** · `character-encoding` · everyday-computing · entry 2 · ~250
  - head: ASCII, UTF-8, UTF-16, Latin-1, EBCDIC
  - tail: Shift JIS → KOI8-R → PETSCII → Code page 437 → ATASCII → UTF-7 → CESU-8 → ZSCII
  - Bit Flip: UTF-1 (the forgotten first Unicode encoding, not self-synchronizing, the reason UTF-8 exists) · Works on my machine: WTF-8 (a real encoding with a joke name, the kind of pick an insider types to be clever)
  - source: Wikipedia "Character encoding" (457 members, mostly noise: NATO alphabet, IPA, Leet) plus the cleaner Category:Character sets and Category:DOS code pages, the WHATWG Encoding Standard label list, IANA's charset registry, and `iconv -l`, which is a perfect source with built-in aliases
  - why: everyone has typed ASCII and UTF-8 and has seen mojibake. The tail (code pages, 8-bit home-computer sets, Japanese multibyte encodings) is real archaeology, and the aliases come free from IANA.
  - risks: scope fuzz. State up front whether binary-to-text encodings (Base64, Punycode, uuencode) and telegraph codes (Morse, Baudot) count. I'd allow Baudot and exclude Base64, which is already in 3 live categories (python-stdlib-module, rust-crate, unix-command). Unicode itself is a standard, not an encoding: make it an alias or a rejection, decided once. The code-page tail is long and samey (Windows-125x, ISO 8859-x), so cap the numbered siblings. overlap: 1/25 (Base64).
  - mined: Character encoding · 457 members · head 40574 · covered 5%

- [ ] **2. Name an integer sequence** · `integer-sequence` · data-graphics-algorithms · entry 2 · ~400
  - head: Fibonacci numbers, prime numbers, powers of two, triangular numbers, factorials
  - tail: Catalan numbers → Collatz sequence → look-and-say sequence → Recamán's sequence → Thue–Morse sequence → Kolakoski sequence → Sylvester's sequence
  - Bit Flip: Kolakoski sequence (it describes its own run lengths, and its density is still an open problem) · Works on my machine: busy beaver numbers (the insider pick: a sequence whose fifth term took until 2024, the "cryptid" lore)
  - source: Wikipedia Category:Integer sequences (+ Category:Figurate numbers, "List of OEIS sequences"), OEIS names with the `nice`/`core` keywords as a very clean, CC BY-SA, bulk-downloadable source; OEIS reference counts are a ready rarity signal
  - why: every programmer has written Fibonacci, and Project Euler players know dozens more. It is the closest thing to "busy beaver cryptids" breadth that has a real head, and the absurd self-referential sequences make great deep cuts.
  - risks: it's math, not computing, so it's a breadth bet. Use named sequences only (A-numbers as aliases at most). Prime/Mersenne/perfect numbers are named sets that are also sequences; accept them. overlap: 0/25. Mined via the noisy "Combinatorics" (1668 members), so harvest from the clean lists above, not from it.
  - mined: Combinatorics · 1668 members · head 32350 · covered 3%

- [ ] **3. Name a named graph or graph family** · `named-graph` · data-graphics-algorithms · entry 3 · ~300 (not mined)
  - head: complete graph, bipartite graph, cycle graph, Petersen graph, hypercube graph
  - tail: wheel graph → de Bruijn graph → Kneser graph → Heawood graph → Grötzsch graph → Clebsch graph → Rado graph → Moser spindle
  - Bit Flip: Hoffman–Singleton graph (one of only a handful of Moore graphs, with the famous missing degree-57 sibling) · Works on my machine: none (the Petersen graph is the counterexample-to-everything joke, but it's head, not a pick)
  - source: Wikipedia Category:Individual graphs, Category:Graph families, Category:Regular graphs, "Gallery of named graphs"; House of Graphs; networkx's generators (`networkx.generators.small`, `classic`) give a programmer-facing head with snake_case aliases
  - why: the owner asked for this. Programmers know K5, bipartite graphs and hypercubes from algorithms classes and network topologies, and the tail is a zoo of individually named curiosities, each with a story (Petersen as the universal counterexample, the Rado graph as the "random" graph).
  - risks: family names are generic ("tree", "grid graph", "planar graph"). Planar/chordal/perfect graphs are properties, not named graphs, so state that rule: a named graph or parametric family yes, a property class no. overlap: 1/25 (hypercube in interconnect-topology). Head is entry 3, weaker than 1–2.
  - mined: not mined (pointed at by Graph theorists / Discrete mathematics members such as "Seven Bridges of Königsberg")

- [ ] **4. Name a theorem from computer science** · `cs-theorem` · data-graphics-algorithms · entry 3 · ~200
  - head: CAP theorem, Master theorem, pigeonhole principle, Gödel's incompleteness theorems, four color theorem
  - tail: Cook–Levin theorem → Rice's theorem → Myhill–Nerode theorem → pumping lemma → Savitch's theorem → FLP impossibility → Kleene's recursion theorem → PCP theorem
  - Bit Flip: Kleene's recursion theorem (why quines must exist) · Works on my machine: Church–Turing thesis (the clever player's pick, famous because it is *not* a theorem)
  - source: Wikipedia Category:Theorems in discrete mathematics (182 members, 84% names), Category:Theorems in computational complexity theory, Category:Theorems in the foundations of mathematics, "List of theorems" filtered to CS/discrete math, plus dblp title counts for rarity
  - why: it is all named results, each with a story, from the interview staple (Master theorem) through distributed systems lore (CAP, FLP) to the deep complexity results. It is the theory breadth the owner wants, with a head people actually say.
  - risks: scope fuzz on lemma/principle/thesis/conjecture (accept lemmas and principles; decide whether open conjectures like P vs NP count, I'd say no). "Discrete mathematics" pulls in Arrow's and Ramsey's theorems: keep them if they have CS standing, drop pure combinatorics. The halting problem is a result but named as a problem: make it an alias of "undecidability of the halting problem". overlap: 0/25.
  - mined: Theorems in discrete mathematics · 182 members · head 8583 · covered 1%

- [ ] **5. Name a mathematical transform** · `mathematical-transform` · data-graphics-algorithms · entry 3 · ~80
  - head: Fourier transform, Laplace transform, Z-transform, discrete cosine transform, wavelet transform
  - tail: Hilbert transform → Walsh–Hadamard transform → Radon transform → MDCT → Karhunen–Loève transform → Hartley transform → constant-Q transform → Stockwell transform
  - Bit Flip: fractional Fourier transform (a rotation in time-frequency, which real radar and optics code uses) · Works on my machine: Burrows–Wheeler transform (the insider's sideways pick: a "transform" from compression, not analysis)
  - source: Wikipedia "List of transforms", Category:Integral transforms, Category:Unitary transformations, scipy.fft and scipy.signal function names (DCT/DST types, Hilbert, CZT)
  - why: the DCT is in every JPEG and MP3, and Fourier/Laplace are what every engineer meets. The tail runs from signal processing into tomography (Radon) and image processing (Hough).
  - risks: a small tail (~80); padding with DCT-I…DCT-VIII-style variants would be dull. overlap: 2/25 in fft-algorithm (NTT, chirp Z: these are algorithms there and transforms here, so tag them in both). Fuzz on whether Hough counts as a transform (it's named one; accept). "Functional analysis" itself is 1043 noisy members: harvest from the lists.
  - mined: Functional analysis · 1043 members · head 19796 · covered 1%

- [ ] **6. Name a distance metric or divergence** · `distance-measure` · data-graphics-algorithms · entry 2 · ~100
  - head: Euclidean distance, Manhattan distance, cosine similarity, Hamming distance, Jaccard index
  - tail: Chebyshev distance → Mahalanobis distance → Kullback–Leibler divergence → Wasserstein metric → Hausdorff distance → Fréchet distance → Bhattacharyya distance → Bregman divergence
  - Bit Flip: Fisher–Rao metric (the information-geometry deep cut the mined category is named after) · Works on my machine: none
  - source: Wikipedia Category:Statistical distance, Category:Metric geometry, the mined "Information geometry"; `scipy.spatial.distance` and sklearn's `pairwise_distances` metric names (a clean, programmer-facing head)
  - why: every ML/vector-DB programmer picks a metric, so the head is easy, and the tail moves into statistics and optimal transport.
  - risks: a near-twin of string-similarity-measure (Hamming, cosine, Jaccard score there: 3/20, 15%). Scope it to "between points, vectors or distributions" and let shared terms carry both tags; strings stay with string-similarity-measure. A small tail; don't stretch it.
  - mined: Information geometry · 38 members · head 3403 · covered 3%

- [ ] **7. Name a logic** · `formal-logic` · data-graphics-algorithms · entry 3 · ~100 (not mined)
  - head: Boolean logic, first-order logic, propositional logic, fuzzy logic, temporal logic
  - tail: modal logic → linear temporal logic → computation tree logic → intuitionistic logic → description logic → three-valued logic → paraconsistent logic → deontic logic
  - Bit Flip: paraconsistent logic (a logic in which a contradiction doesn't make everything true) · Works on my machine: none
  - source: Wikipedia Category:Systems of formal logic, Category:Non-classical logic, Category:Modal logic, Stanford Encyclopedia of Philosophy entry titles; model-checker docs (LTL, CTL, CTL*, μ-calculus) for the CS side
  - why: logic is the bit of theory programmers actually use (Boolean logic, SQL's three-valued NULL logic, LTL in TLA+/model checking), with a deep philosophical tail.
  - risks: overlap 4/25 (16%) with proof-system (Hoare, separation, linear, dynamic logic score there). If the owner sees proof-system as "logics", re-scope or drop this. The philosophy tail (deontic, epistemic) may feel off-topic. It's the weakest keep.
  - mined: not mined (pointed at by Automated theorem proving / Automated reasoning members)

## Dropped

- Cellular automata → near-duplicate of computational-model: 15/25 examples (Rule 110, Rule 30, Wireworld, Langton's ant, Lenia, Codd's, Turmite…) already score there; the Game-of-Life side is round-2 `game-of-life-pattern`
- Busy beaver "cryptids" (owner idea) → thin, about a dozen named machines (Antihydra, Hydra…); surfaced as the Works-on-my-machine pick in #2 instead
- State machines / automata (owner idea) → already computational-model (DFA, pushdown automaton, Büchi automaton…)
- Graph theorists → people-category, and the head is thin (Erdős, then specialists)
- Resource Description Framework → thin (57), overlaps markup-language/domain-specific-language and round-2 query-language
- Units of information → thin (~40: bit, byte, nibble, nat, hartley, trit…); a fun quiz, not a 7×/year category
- Computational physics → not a named kind (equations, methods, people)
- Quantum information science → near-duplicate of quantum-algorithm / complexity-class; the quantum-gate sub-idea is thin (~30) and logic gates were rejected before
- Tag variants → noise (playground games)
- Computational statistics → near-duplicate of neural-network-architecture / mcmc-sampling-algorithm, plus noise
- Computer algebra → near-duplicate of programming-language/DSL (26% covered); the "computer algebra system" head is thin
- Computer arithmetic algorithms → near-duplicate of multiplication-algorithm
- Evolutionary computation → noise; the algorithm side sits in combinatorial-optimization-heuristic
- Logic gates → rejected before (triage cut)
- Automated theorem proving → the "SAT/SMT solver" re-scope has a thin head (Z3, MiniSat, then specialists); proof assistants belong to proof-system
- Fair division protocols → not computing (apportionment methods)
- Mathematical software → noise (Signal, Duolingo, PuTTY)
- Statistical software → near-duplicate: the head (R, SAS, MATLAB, Julia) is programming-language; the rest is enterprise products
- Educational mathematical software → thin head, mostly kids' apps
- Numerical analysis → already split across live categories (root-finding, quadrature, ODE solver, FFT, matrix factorization)
- Discrete geometry → not a named kind (tic-tac-toe, houndstooth)
- Discrete mathematics → noise; its useful members feed #2, #3 and #4
- Approximations → not a named kind
- Markov processes → thin (~60 processes) and next to round-2 `probability-distribution`
- Mathematics of computing → noise umbrella
- Network topology → rejected before ("interconnect topology")
- Mathematical optimization software → thin head (Gurobi, CPLEX); the rest overlaps programming-language (29% covered)
- Additive combinatorics → pure math, thin head
- Nintendo Network games → noise, pop culture not computing
- Computers → noise umbrella
- Human–computer interaction → noise umbrella
- Computing → noise umbrella
- Cryptographic protocols → near-duplicate of network-protocol (6/12 examples: TLS, SSH, IPsec, WireGuard, Kerberos, Needham–Schroeder) and round-2 `authentication-protocol`
- Data modeling languages → near-duplicate of domain-specific-language/markup-language and round-2 `query-language`
- Data modeling → noise
- Concurrent computing → noise (30% covered, mostly programming-language)
- 1950s computers → same as round-2 `computer-pre-1960`; the mined evidence adds nothing
- Automated reasoning → noise (hashtag, mind map)
