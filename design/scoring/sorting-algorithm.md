# Scoring: sorting-algorithm (Name a sorting algorithm)

99 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (5%) | 5 | 0 |
| npe | 6 (6%) | 3 | 3 |
| leak | 1 (1%) | 6 | 0 |
| race | 5 (5%) | 14 | 0 |
| heisenbug | 82 (83%) | 71 | 2 |

Same tier as today: 83/99 (84%).

## Off-by-one (5)

insertion sort 6.0* [7408c 1071q 0f 0s 0p], quicksort 5.4 [12173c 3236q 0f 0s 228p], bubble sort 5.2 [8963c 1844q 0f 0s 0p], selection sort 5.0* [2728c 621q 0f 0s 0p], merge sort 4.7 [9502c 2777q 0f 0s 0p]

## Null pointer exception (6)

heapsort 4.0* [4290c 549q 1f 0s 18p], timsort 2.7 [4093c 85q 1f 0s 33p], radix sort 2.7 [4655c 343q 0f 0s 0p], counting sort 2.6 [2371c 135q 0f 0s 0p], bucket sort 2.4 [2251c 107q 1f 0s 0p], shell sort 2.1 [2238c 114q 0f 0s 3p]

## Memory leak (1)

Sorting network 0.9 [977c 32q 0f 0s 12p]

## Race condition (5)

introsort 1.6 [1475c 13q 0f 0s 0p], pancake sorting 1.1 [2409c 0q 0f 0s 2p], cycle sort 0.8 [600c 11q 0f 0s 0p], Powersort 0.2 [2057c 0q 0f 0s 3p], Quadsort 0.2 [0c 0q 1f 2210s 0p]

## Heisenbug (82)

Stalin sort 1.8 [0c 0q 0f 0s 2p], tree sort 1.3 [475c 4q 0f 0s 0p], exchange sort 1.2 [0c 0q 0f 0s 0p], comb sort 1.1 [593c 0q 0f 0s 0p], cocktail shaker sort 1.0 [849c 0q 0f 0s 0p], pigeonhole sort 1.0 [390c 0q 0f 0s 0p], patience sorting 1.0 [612c 0q 0f 0s 2p], stooge sort 1.0 [956c 0q 0f 0s 0p], tournament sort 0.9 [252c 0q 0f 0s 0p], gnome sort 0.9 [1084c 0q 0f 0s 0p], Ska sort 0.9 [0c 0q 0f 0s 1p], odd–even sort 0.8 [483c 0q 0f 0s 0p], samplesort 0.8 [225c 9q 0f 0s 2p], swapsort 0.8 [0c 0q 0f 0s 0p], flat_stable_sort 0.8 [0c 0q 0f 0s 0p], multi-key quicksort 0.8 [84c 0q 0f 0s 0p], Adaptive heap sort 0.8 [0c 0q 0f 0s 0p], bitonic sort 0.7 [1200c 0q 0f 0s 8p], American flag sort 0.7 [341c 0q 0f 0s 0p], hybridsort 0.7 [0c 0q 0f 0s 0p], Glidesort 0.7 [0c 0q 0f 0s 5p], bead sort 0.7 [440c 0q 0f 0s 0p], Radix exchange sort 0.7 [0c 0q 0f 0s 0p], sqrtsort 0.7 [0c 0q 0f 0s 0p], pdqsort 0.7 [0c 0q 5f 0s 12p], smoothsort 0.6 [394c 3q 0f 0s 1p], strand sort 0.6 [133c 0q 0f 0s 0p], slowsort 0.6 [882c 0q 0f 0s 0p], Polyphase merge sort 0.6 [40c 0q 0f 0s 0p], address calculation sort 0.6 [0c 0q 0f 0s 0p], Quantum sort 0.5 [197c 0q 0f 0s 0p], Ipnsort 0.5 [0c 0q 0f 0s 7p], drop-merge sort 0.5 [0c 0q 0f 0s 0p], Holy grailsort 0.5 [0c 0q 0f 0s 0p], Interpolation sort 0.5 [69c 0q 0f 0s 0p], J sort 0.5 [0c 0q 0f 0s 0p], bucket oblivious sort 0.5 [0c 0q 0f 0s 0p], Block sort 0.5 [947c 0q 0f 0s 0p], Flashsort 0.5 [126c 0q 0f 0s 0p], AlphaSort 0.5 [0c 0q 1f 0s 0p], Burstsort 0.4 [121c 0q 0f 0s 0p], Shearsort 0.4 [0c 6q 0f 0s 0p], Parallel sorting by regular sampling 0.4 [0c 0q 0f 0s 0p], library sort 0.4 [210c 0q 0f 0s 0p], Zig-zag sort 0.4 [0c 0q 0f 0s 0p], oscillating merge sort 0.4 [0c 0q 0f 0s 0p], pairwise sorting network 0.3 [129c 0q 0f 0s 0p], Funnelsort 0.3 [69c 0q 0f 0s 0p], ShiversSort 0.3 [0c 0q 0f 0s 0p], signature sort 0.3 [0c 0q 0f 0s 0p], Spreadsort 0.3 [44c 0q 0f 0s 0p], Splaysort 0.3 [13c 0q 0f 0s 0p], Cascade merge sort 0.3 [10c 0q 0f 0s 0p], blitsort 0.3 [0c 0q 0f 0s 0p], α-merge sort 0.3 [0c 0q 0f 0s 0p], Proxmap sort 0.3 [27c 0q 0f 0s 0p], merge-insertion sort 0.3 [565c 0q 0f 0s 0p], Columnsort 0.3 [0c 0q 0f 0s 0p], AA-sort 0.3 [0c 0q 0f 0s 0p], Weak-heap sort 0.3 [48c 0q 0f 0s 0p] ...

## Confirmed lines the scores disagree with (never moved)

- bucket sort: leak in the bank, scores say npe (bucket sort 2.4 [2251c 107q 1f 0s 0p])
- shell sort: leak in the bank, scores say npe (shell sort 2.1 [2238c 114q 0f 0s 3p])
- timsort: leak in the bank, scores say npe (timsort 2.7 [4093c 85q 1f 0s 33p])
- cocktail shaker sort: race in the bank, scores say heisenbug (cocktail shaker sort 1.0 [849c 0q 0f 0s 0p])
- comb sort: race in the bank, scores say heisenbug (comb sort 1.1 [593c 0q 0f 0s 0p])

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
