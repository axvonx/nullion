# Scoring: dynamic-programming-problem (Name a dynamic programming problem)

59 answers (Bit Flip and Works on my machine left out); 10 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (8%) | 5 | 0 |
| npe | 22 (37%) | 22 | 0 |
| leak | 2 (3%) | 2 | 0 |
| race | 4 (7%) | 4 | 0 |
| heisenbug | 26 (44%) | 26 | 0 |

Same tier as today: 59/59 (100%).

## Off-by-one (5)

knapsack problem 5.2 [0c 1104q 0f 0s], coin change 5.2 [829c 262q 0f 0s], longest common subsequence 4.6 [1967c 0q 0f 0s], edit distance 4.5 [1989c 974q 0f 0s], longest increasing subsequence 4.4 [1145c 0q 0f 0s]

## Null pointer exception (22)

subset sum 4.3 [3481c 426q 0f 0s], maximum subarray problem 4.2 [3059c 81q 0f 0s], matrix chain multiplication 4.0* [757c 0q 0f 0s], rod cutting 3.5 [0c 0q 0f 0s], traveling salesman problem 3.0* [18843c 740q 0f 0s], Longest palindromic substring 3.0* [1166c 0q 0f 0s], longest common substring 3.0* [551c 0q 0f 0s], Floyd–Warshall 3.0* [0c 206q 0f 0s], Bounded knapsack problem 2.8 [0c 0q 0f 0s], wildcard matching 2.6 [176c 0q 0f 0s], partition problem 2.6 [1171c 58q 0f 0s], Weighted interval scheduling 2.5 [0c 0q 0f 0s], sequence alignment 2.4 [1356c 132q 0f 0s], palindrome partitioning 2.3 [0c 0q 0f 0s], Maximum sum increasing subsequence 2.1 [0c 0q 0f 0s], Longest bitonic subsequence 2.0 [0c 0q 0f 0s], Bellman–Ford 2.0* [4689c 218q 0f 0s], optimal binary search tree 2.0 [296c 0q 0f 0s], unbounded knapsack 2.0* [0c 0q 0f 0s], word break 2.0* [0c 149q 0f 0s], longest palindromic subsequence 2.0* [0c 0q 0f 0s], regex matching 2.0* [0c 0q 0f 0s]

## Memory leak (2)

Viterbi algorithm 2.0 [4586c 84q 0f 0s], integer partition 1.9 [0c 50q 0f 0s]

## Race condition (4)

Needleman–Wunsch 1.4 [2759c 12q 0f 0s], Dynamic time warping 1.4 [2764c 0q 0f 0s], Smith–Waterman 1.1 [1916c 2q 3f 0s], Baum–Welch algorithm 1.0 [1598c 0q 0f 0s]

## Heisenbug (26)

Assembly-line scheduling 1.9 [0c 0q 0f 0s], Warshall's algorithm 1.9 [0c 0q 0f 0s], Held–Karp 1.9 [1241c 0q 0f 0s], Word wrap problem 1.8 [0c 0q 0f 0s], Damerau–Levenshtein distance 1.7 [0c 0q 0f 0s], shortest common supersequence 1.7 [347c 0q 0f 639s], Optimal string alignment 1.5 [0c 0q 0f 0s], Box stacking problem 1.4 [0c 0q 0f 0s], Multiple-choice knapsack problem 1.3 [0c 0q 0f 0s], Bitonic tour 1.2 [0c 0q 0f 0s], optimal polygon triangulation 1.2 [0c 0q 0f 0s], Tree edit distance 1.2 [0c 0q 0f 0s], Forward–backward algorithm 1.2 [0c 0q 0f 0s], Forward algorithm 1.1 [399c 0q 0f 0s], Linear partition problem 1.1 [0c 0q 0f 0s], Cocke–Younger–Kasami algorithm 1.1 [1205c 0q 0f 0s], Backward algorithm 1.0 [0c 0q 0f 0s], Sellers algorithm 0.9 [0c 0q 0f 0s], Segmented least squares 0.9 [0c 0q 0f 0s], Nussinov algorithm 0.8 [0c 0q 0f 0s], Knuth–Plass line breaking algorithm 0.7 [909c 0q 0f 0s], Myers–Miller algorithm 0.5 [0c 0q 0f 0s], Hirschberg's algorithm 0.4 [353c 0q 0f 0s], BCJR algorithm 0.3 [182c 0q 0f 0s], Sankoff algorithm 0.3 [0c 0q 0f 0s], Gotoh's algorithm 0.3 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
