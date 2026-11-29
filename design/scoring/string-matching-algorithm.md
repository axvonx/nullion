# Scoring: string-matching-algorithm (Name a string matching algorithm)

58 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 2 (3%) | 3 | 0 |
| leak | 2 (3%) | 2 | 0 |
| race | 1 (2%) | 1 | 0 |
| heisenbug | 51 (88%) | 50 | 0 |

Same tier as today: 57/58 (98%).

## Off-by-one (2)

Boyer-Moore 4.0 [0c 85q 0f 0s], Knuth-Morris-Pratt 3.9 [0c 109q 0f 0s]

## Null pointer exception (2)

Rabin-Karp 2.8 [1670c 110q 0f 0s], Boyer-Moore-Horspool 2.6 [0c 0q 0f 0s]

## Memory leak (2)

Aho-Corasick 2.0 [3209c 50q 0f 0s], Quick Search 1.3 [0c 61q 0f 0s]

## Race condition (1)

Burrows-Wheeler search 0.7 [1856c 0q 0f 0s]

## Heisenbug (51)

Hash-q 1.8 [0c 0q 0f 0s], Hancart 1.7 [0c 0q 0f 0s], Raita 1.7 [0c 0q 0f 0s], Z-algorithm 1.5 [0c 0q 0f 0s], Tuned Boyer-Moore 1.4 [0c 0q 0f 0s], Failure function 1.2 [0c 0q 0f 0s], Set Horspool 1.1 [0c 0q 0f 0s], Morris-Pratt 1.1 [0c 0q 0f 0s], Weiner's algorithm 1.1 [0c 0q 0f 0s], Turbo-BM 0.9 [0c 0q 0f 0s], Shift-Or 0.9 [0c 0q 0f 0s], Ukkonen 0.8 [458c 0q 0f 0s], Cole-Hariharan 0.8 [0c 0q 0f 0s], Bitap 0.8 [0c 0q 0f 0s], Myers' bit-vector algorithm 0.8 [0c 0q 0f 0s], FM-index 0.8 [379c 0q 0f 0s], Shift-And 0.8 [0c 0q 0f 0s], Manber-Myers 0.7 [709c 0q 0f 0s], Wu-Manber 0.7 [0c 0q 0f 0s], Bitap with errors 0.7 [0c 0q 0f 0s], Two-way string-matching 0.7 [293c 0q 0f 0s], Galil-Park 0.6 [0c 0q 0f 0s], McCreight 0.5 [0c 0q 0f 0s], Galil-Giancarlo 0.5 [0c 0q 0f 0s], BNDM 0.5 [0c 0q 0f 0s], Amir-Lewenstein-Porat 0.5 [0c 0q 0f 0s], SA-IS 0.5 [0c 0q 3f 0s], Levenshtein automaton 0.4 [182c 0q 0f 0s], Multiple Shift-And 0.4 [0c 0q 0f 0s], Set Backward Oracle Matching 0.4 [0c 8q 0f 0s], Alpha-skip search 0.4 [0c 0q 0f 0s], Colussi 0.4 [0c 0q 0f 0s], Backward Oracle Matching 0.4 [0c 0q 0f 0s], DC3 0.4 [0c 0q 0f 0s], Galil-Seiferas 0.4 [0c 0q 0f 0s], Commentz-Walter 0.4 [0c 0q 0f 0s], Forward DAWG Matching 0.4 [0c 0q 0f 0s], SBNDM 0.3 [0c 0q 0f 0s], Backward DAWG Matching 0.3 [0c 0q 0f 0s], Berry-Ravindran 0.3 [0c 0q 0f 0s], Reverse Factor 0.3 [0c 0q 0f 0s], Galil-Seiferas algorithm 0.3 [0c 0q 0f 0s], Chang-Lawler 0.3 [0c 0q 0f 0s], Landau-Vishkin 0.3 [0c 0q 0f 0s], BNDMq 0.3 [0c 0q 0f 0s], Farach's algorithm 0.3 [0c 0q 0f 0s], Wu-Manber k-errors 0.3 [0c 0q 0f 0s], Larsson-Sadakane 0.2 [0c 0q 0f 0s], Apostolico-Giancarlo 0.2 [0c 0q 0f 0s], Turbo Reverse Colussi 0.1 [0c 0q 0f 0s], Franek-Jennings-Smyth 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
