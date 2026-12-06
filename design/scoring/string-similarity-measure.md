# Scoring: string-similarity-measure (Name a string similarity measure)

59 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 9 (15%) | 9 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 2 (3%) | 2 | 0 |
| heisenbug | 47 (80%) | 47 | 0 |

Same tier as today: 59/59 (100%).

## Off-by-one (1)

Levenshtein distance 4.9 [13480c 974q 0f 0s 104p]

## Null pointer exception (9)

cosine similarity 4.0 [7911c 1004q 0f 0s 0p], Hamming distance 3.9 [4099c 294q 0f 0s 51p], Jaccard index 3.2 [8329c 2q 0f 0s 20p], Editex 2.7 [0c 0q 0f 0s 0p], Damerau-Levenshtein distance 2.6 [0c 16q 0f 0s 7p], Sorensen-Dice coefficient 2.5 [0c 0q 0f 0s 1p], Jaro-Winkler 2.3 [0c 77q 0f 0s 2p], Jaro 2.3 [0c 0q 2f 0s 0p], LCSseq 2.0* [1967c 0q 0f 0s 9p]

## Memory leak (0)



## Race condition (2)

Needleman-Wunsch 1.5 [2759c 12q 0f 0s 8p], Smith-Waterman 1.4 [1916c 2q 3f 0s 0p]

## Heisenbug (47)

Trigram similarity 1.8 [0c 0q 0f 0s 0p], Lowrance-Wagner distance 1.7 [0c 0q 0f 0s 0p], Hamann coefficient 1.6 [0c 0q 0f 0s 0p], simple matching coefficient 1.6 [203c 0q 0f 0s 0p], indel distance 1.6 [0c 0q 0f 0s 0p], q-gram distance 1.4 [0c 0q 0f 0s 0p], overlap coefficient 1.3 [405c 0q 0f 0s 0p], Tversky index 1.3 [243c 0q 0f 0s 0p], optimal string alignment distance 1.2 [0c 0q 0f 0s 0p], Ratcliff/Obershelp 1.1 [197c 0q 0f 0s 0p], bag distance 1.1 [0c 0q 0f 0s 0p], Strike a Match 1.1 [0c 0q 0f 0s 0p], soft TF-IDF 1.0 [0c 0q 0f 0s 0p], Bray-Curtis dissimilarity 1.0 [1308c 0q 0f 0s 0p], longest common substring 1.0* [0c 0q 0f 0s 5p], Ochiai coefficient 0.9 [0c 0q 0f 0s 0p], Waterman-Smith-Beyer 0.9 [0c 0q 0f 0s 0p], Forbes coefficient 0.9 [0c 0q 0f 0s 0p], spectrum kernel 0.9 [0c 0q 0f 0s 0p], Monge-Elkan 0.8 [0c 0q 0f 0s 0p], Waterman-Eggert 0.8 [0c 0q 0f 0s 0p], local alignment kernel 0.8 [0c 0q 0f 0s 0p], soft cosine measure 0.8 [0c 0q 0f 0s 0p], Lee distance 0.7 [158c 0q 0f 0s 0p], normalized information distance 0.7 [0c 0q 0f 0s 2p], Sift4 0.7 [0c 0q 0f 0s 0p], compression-based dissimilarity measure 0.7 [0c 0q 0f 0s 0p], profile kernel 0.7 [0c 0q 0f 0s 0p], Sokal-Michener coefficient 0.7 [0c 0q 0f 0s 0p], Kondrak n-gram similarity 0.7 [0c 0q 0f 0s 0p], Russell-Rao coefficient 0.7 [0c 0q 0f 0s 0p], strcmp95 0.6 [0c 0q 0f 0s 0p], Ruzicka similarity 0.6 [0c 0q 0f 0s 0p], Lempel-Ziv Jaccard distance 0.6 [0c 0q 0f 0s 0p], Gotoh's algorithm 0.6 [0c 0q 0f 0s 0p], greedy string tiling 0.6 [0c 0q 0f 0s 0p], string subsequence kernel 0.6 [0c 0q 0f 0s 0p], mismatch kernel 0.5 [0c 0q 0f 0s 0p], Sokal-Sneath coefficient 0.5 [0c 0q 0f 0s 0p], Kulczynski coefficient 0.5 [0c 0q 0f 0s 0p], Braun-Blanquet coefficient 0.5 [0c 0q 0f 0s 0p], weighted degree kernel 0.4 [0c 0q 0f 0s 0p], Gotoh's affine-gap alignment 0.4 [0c 0q 0f 0s 0p], Mongeau-Sankoff distance 0.4 [0c 0q 0f 0s 0p], Chapman mean length 0.3 [0c 0q 0f 0s 0p], Chapman length deviation 0.2 [0c 0q 0f 0s 0p], Shapira-Storer edit distance with moves 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
