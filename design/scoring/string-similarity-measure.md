# Scoring: string-similarity-measure (Name a string similarity measure)

59 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 9 (15%) | 9 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 2 (3%) | 2 | 0 |
| heisenbug | 47 (80%) | 47 | 0 |

Same tier as today: 59/59 (100%).

## Off-by-one (1)

Levenshtein distance 4.9 [13480c 974q 0f 0s]

## Null pointer exception (9)

cosine similarity 4.0 [7911c 1004q 0f 0s], Hamming distance 3.9 [4099c 294q 0f 0s], Jaccard index 3.2 [8329c 2q 0f 0s], Editex 2.7 [0c 0q 0f 0s], Damerau-Levenshtein distance 2.6 [0c 16q 0f 0s], Sorensen-Dice coefficient 2.5 [0c 0q 0f 0s], Jaro-Winkler 2.3 [0c 77q 0f 0s], Jaro 2.3 [0c 0q 2f 0s], LCSseq 2.0* [1967c 0q 0f 0s]

## Memory leak (0)



## Race condition (2)

Needleman-Wunsch 1.5 [2759c 12q 0f 0s], Smith-Waterman 1.4 [1916c 2q 3f 0s]

## Heisenbug (47)

Trigram similarity 1.8 [0c 0q 0f 0s], Lowrance-Wagner distance 1.7 [0c 0q 0f 0s], Hamann coefficient 1.6 [0c 0q 0f 0s], simple matching coefficient 1.6 [203c 0q 0f 0s], indel distance 1.6 [0c 0q 0f 0s], q-gram distance 1.4 [0c 0q 0f 0s], overlap coefficient 1.3 [405c 0q 0f 0s], Tversky index 1.3 [243c 0q 0f 0s], optimal string alignment distance 1.2 [0c 0q 0f 0s], Ratcliff/Obershelp 1.1 [197c 0q 0f 0s], bag distance 1.1 [0c 0q 0f 0s], Strike a Match 1.1 [0c 0q 0f 0s], soft TF-IDF 1.0 [0c 0q 0f 0s], Bray-Curtis dissimilarity 1.0 [1308c 0q 0f 0s], longest common substring 1.0* [0c 0q 0f 0s], Ochiai coefficient 0.9 [0c 0q 0f 0s], Waterman-Smith-Beyer 0.9 [0c 0q 0f 0s], Forbes coefficient 0.9 [0c 0q 0f 0s], spectrum kernel 0.9 [0c 0q 0f 0s], Monge-Elkan 0.8 [0c 0q 0f 0s], Waterman-Eggert 0.8 [0c 0q 0f 0s], local alignment kernel 0.8 [0c 0q 0f 0s], soft cosine measure 0.8 [0c 0q 0f 0s], Lee distance 0.7 [158c 0q 0f 0s], normalized information distance 0.7 [0c 0q 0f 0s], Sift4 0.7 [0c 0q 0f 0s], compression-based dissimilarity measure 0.7 [0c 0q 0f 0s], profile kernel 0.7 [0c 0q 0f 0s], Sokal-Michener coefficient 0.7 [0c 0q 0f 0s], Kondrak n-gram similarity 0.7 [0c 0q 0f 0s], Russell-Rao coefficient 0.7 [0c 0q 0f 0s], strcmp95 0.6 [0c 0q 0f 0s], Ruzicka similarity 0.6 [0c 0q 0f 0s], Lempel-Ziv Jaccard distance 0.6 [0c 0q 0f 0s], Gotoh's algorithm 0.6 [0c 0q 0f 0s], greedy string tiling 0.6 [0c 0q 0f 0s], string subsequence kernel 0.6 [0c 0q 0f 0s], mismatch kernel 0.5 [0c 0q 0f 0s], Sokal-Sneath coefficient 0.5 [0c 0q 0f 0s], Kulczynski coefficient 0.5 [0c 0q 0f 0s], Braun-Blanquet coefficient 0.5 [0c 0q 0f 0s], weighted degree kernel 0.4 [0c 0q 0f 0s], Gotoh's affine-gap alignment 0.4 [0c 0q 0f 0s], Mongeau-Sankoff distance 0.4 [0c 0q 0f 0s], Chapman mean length 0.3 [0c 0q 0f 0s], Chapman length deviation 0.2 [0c 0q 0f 0s], Shapira-Storer edit distance with moves 0.2 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
