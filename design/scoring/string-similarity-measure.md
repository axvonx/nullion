# Scoring: string-similarity-measure (Name a string similarity measure)

246 answers (Bit Flip and Works on my machine left out); 17 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 1 | 0 |
| npe | 20 (8%) | 14 | 0 |
| leak | 5 (2%) | 15 | 0 |
| race | 4 (2%) | 39 | 0 |
| heisenbug | 216 (88%) | 177 | 0 |

Same tier as today: 194/246 (79%).

## Off-by-one (1)

Levenshtein distance 4.9 [13480c 974q 0f 0s 104p]

## Null pointer exception (20)

cosine similarity 4.0 [7911c 1004q 0f 0s 0p], Hamming distance 3.9 [4099c 294q 0f 0s 51p], Jaccard index 3.2 [8329c 2q 0f 0s 20p], Euclidean 3.0* [0c 0q 0f 0s 0p], Manhattan distance 3.0* [0c 23q 0f 0s 10p], Jaccard distance 2.7 [0c 0q 0f 0s 0p], Editex 2.7 [0c 0q 0f 0s 0p], Fuzzy score 2.7 [0c 0q 0f 0s 0p], Damerau-Levenshtein distance 2.6 [0c 16q 0f 0s 7p], TF-IDF 2.5 [0c 1318q 0f 0s 86p], Sorensen-Dice coefficient 2.5 [0c 0q 0f 0s 1p], Longest common prefix 2.3 [0c 1381q 2f 0s 1p], Jaro-Winkler 2.3 [0c 77q 0f 0s 2p], Jaro 2.3 [0c 0q 2f 0s 0p], Longest common subsequence distance 2.3 [0c 0q 0f 0s 0p], Jaccard NM 2.2 [0c 0q 0f 0s 0p], TF–IDF distance 2.1 [0c 0q 0f 0s 0p], Word error rate (WER) 2.0 [0c 0q 0f 0s 0p], Quantitative cosine 2.0 [0c 0q 0f 0s 0p], LCSseq 2.0* [1967c 0q 0f 0s 9p]

## Memory leak (5)

BLEU 1.9 [0c 60q 0f 0s 0p], NIST 1.5 [0c 30q 0f 0s 0p], Mutual information 1.2 [6554c 22q 0f 0s 0p], Longest common suffix 0.9 [0c 259q 0f 0s 0p], Chord distance 0.7 [0c 96q 2f 0s 0p]

## Race condition (4)

Minkowski distance 1.7 [1788c 0q 0f 0s 0p], Needleman-Wunsch 1.5 [2759c 12q 0f 0s 8p], Smith-Waterman 1.4 [1916c 2q 3f 0s 0p], Chebyshev distance 1.4 [3397c 0q 0f 0s 2p]

## Heisenbug (216)

GLEU 2.0 [0c 0q 0f 0s 0p], ROUGE 2.0 [0c 0q 0f 0s 0p], Longest common substring distance 1.9 [0c 0q 0f 0s 0p], Trigram similarity 1.8 [0c 0q 0f 0s 0p], Lowrance-Wagner distance 1.7 [0c 0q 0f 0s 0p], Block edit distance 1.6 [0c 0q 0f 0s 0p], Word Mover's Distance 1.6 [0c 0q 0f 0s 0p], Generalized Jaccard 1.6 [0c 0q 0f 0s 0p], Hamann coefficient 1.6 [0c 0q 0f 0s 0p], simple matching coefficient 1.6 [203c 0q 0f 0s 0p], indel distance 1.6 [0c 0q 0f 0s 0p], Translation Edit Rate (TER) 1.5 [0c 0q 0f 0s 0p], ROUGE-L 1.4 [0c 0q 0f 0s 0p], q-gram distance 1.4 [0c 0q 0f 0s 0p], Kendall tau distance 1.4 [344c 0q 0f 0s 0p], Jensen-Shannon divergence 1.4 [0c 0q 0f 0s 5p], overlap coefficient 1.3 [405c 0q 0f 0s 0p], Tversky index 1.3 [243c 0q 0f 0s 0p], Yujian–Bo distance 1.2 [0c 0q 0f 0s 0p], Kent and Foster I 1.2 [0c 0q 0f 0s 0p], Chao-Jaccard 1.2 [0c 0q 0f 0s 0p], optimal string alignment distance 1.2 [0c 0q 0f 0s 0p], Forbes I 1.2 [0c 0q 0f 0s 0p], Forbes II 1.2 [0c 0q 0f 0s 0p], Ratcliff/Obershelp 1.1 [197c 0q 0f 0s 0p], Bennet 1.1 [0c 0q 0f 0s 0p], Inclusion 1.1 [0c 0q 0f 0s 0p], bag distance 1.1 [0c 0q 0f 0s 0p], Rogot-Goldberg 1.1 [0c 0q 0f 0s 0p], MLIPNS 1.1 [0c 0q 0f 0s 0p], Kuhns I 1.1 [0c 0q 0f 0s 0p], Kent and Foster II 1.1 [0c 0q 0f 0s 0p], ROUGE-S 1.1 [0c 0q 0f 0s 0p], Strike a Match 1.1 [0c 0q 0f 0s 0p], Baystat 1.1 [0c 0q 0f 0s 0p], Kuhns V 1.0 [0c 0q 0f 0s 0p], ALINE 1.0 [0c 0q 1f 0s 0p], chrF 1.0 [0c 2q 0f 0s 0p], Kuhns X 1.0 [0c 0q 0f 0s 0p], soft TF-IDF 1.0 [0c 0q 0f 0s 0p], Tulloss U 1.0 [0c 0q 0f 0s 0p], Bray-Curtis dissimilarity 1.0 [1308c 0q 0f 0s 0p], Information distance 1.0 [0c 0q 0f 0s 0p], Feature edit distance 1.0 [0c 0q 0f 0s 0p], Discounted Levenshtein 1.0 [0c 0q 0f 0s 0p], longest common substring 1.0* [0c 0q 0f 0s 5p], Baulieu X 1.0 [0c 0q 0f 0s 0p], Bhattacharyya distance 1.0 [1414c 0q 0f 0s 0p], Canberra distance 1.0 [0c 0q 0f 0s 0p], I-Sub 1.0 [0c 0q 0f 0s 0p], Eudex distance 1.0 [0c 0q 0f 0s 0p], Lempel-Ziv distance 0.9 [0c 0q 0f 0s 0p], Ochiai coefficient 0.9 [0c 0q 0f 0s 0p], Baulieu I 0.9 [0c 0q 0f 0s 0p], Block Levenshtein 0.9 [0c 0q 0f 0s 0p], Waterman-Smith-Beyer 0.9 [0c 0q 0f 0s 0p], Consonni-Todeschini I 0.9 [0c 0q 0f 0s 0p], Forbes coefficient 0.9 [0c 0q 0f 0s 0p], D2 statistic 0.9 [0c 0q 0f 0s 0p], Average linkage 0.9 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
