# Scoring: string-matching-algorithm (Name a string matching algorithm)

57 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 2 (4%) | 2 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 52 (91%) | 52 | 0 |

Same tier as today: 57/57 (100%).

## Off-by-one (2)

Boyer-Moore 4.0 [0c 85q 0f 0s 15p], Knuth-Morris-Pratt 3.9 [0c 109q 0f 0s 2p]

## Null pointer exception (2)

Rabin-Karp 2.8 [1670c 110q 0f 0s 4p], Boyer-Moore-Horspool 2.6 [0c 0q 0f 0s 1p]

## Memory leak (1)

Aho-Corasick 2.0 [3209c 50q 0f 0s 20p]

## Race condition (0)



## Heisenbug (52)

Hash-q 1.8 [0c 0q 0f 0s 0p], Hancart 1.7 [0c 0q 0f 0s 0p], Raita 1.7 [0c 0q 0f 0s 0p], Z-algorithm 1.5 [0c 0q 0f 0s 0p], Tuned Boyer-Moore 1.4 [0c 0q 0f 0s 0p], Quick Search 1.3 [0c 0q 0f 0s 0p], failure function 1.2 [0c 0q 0f 0s 0p], Set Horspool 1.1 [0c 0q 0f 0s 0p], Morris-Pratt 1.1 [0c 0q 0f 0s 2p], Turbo-BM 0.9 [0c 0q 0f 0s 0p], Shift-Or 0.9 [0c 0q 0f 0s 0p], Ukkonen 0.8 [458c 0q 0f 0s 1p], Cole-Hariharan 0.8 [0c 0q 0f 0s 0p], Bitap 0.8 [0c 0q 0f 0s 7p], Myers' bit-vector algorithm 0.8 [0c 0q 0f 0s 0p], FM-index 0.8 [379c 0q 0f 0s 10p], Shift-And 0.8 [0c 0q 0f 0s 0p], Manber-Myers 0.7 [709c 0q 0f 0s 0p], Wu-Manber 0.7 [0c 0q 0f 0s 0p], Bitap with errors 0.7 [0c 0q 0f 0s 0p], two-way string-matching 0.7 [293c 0q 0f 0s 0p], Burrows-Wheeler search 0.7 [0c 0q 0f 0s 0p], Galil-Park 0.6 [0c 0q 0f 0s 0p], McCreight 0.5 [0c 0q 0f 0s 0p], Galil-Giancarlo 0.5 [0c 0q 0f 0s 0p], BNDM 0.5 [0c 0q 0f 0s 0p], Amir-Lewenstein-Porat 0.5 [0c 0q 0f 0s 0p], SA-IS 0.5 [0c 0q 3f 0s 0p], Levenshtein automaton 0.4 [182c 0q 0f 0s 0p], Multiple Shift-And 0.4 [0c 0q 0f 0s 0p], Set Backward Oracle Matching 0.4 [0c 8q 0f 0s 0p], alpha-skip search 0.4 [0c 0q 0f 0s 0p], Colussi 0.4 [0c 0q 0f 0s 0p], Backward Oracle Matching 0.4 [0c 0q 0f 0s 0p], DC3 0.4 [0c 0q 0f 0s 0p], Commentz-Walter 0.4 [0c 0q 0f 0s 0p], Forward DAWG Matching 0.4 [0c 0q 0f 0s 0p], SBNDM 0.3 [0c 0q 0f 0s 0p], Backward DAWG Matching 0.3 [0c 0q 0f 0s 0p], Berry-Ravindran 0.3 [0c 0q 0f 0s 0p], Reverse Factor 0.3 [0c 0q 0f 0s 0p], Galil-Seiferas algorithm 0.3 [0c 0q 0f 0s 0p], Zhu-Takaoka 0.3 [0c 0q 0f 0s 0p], Chang-Lawler 0.3 [0c 0q 0f 0s 0p], Landau-Vishkin 0.3 [0c 0q 0f 0s 0p], BNDMq 0.3 [0c 0q 0f 0s 0p], Farach's algorithm 0.3 [0c 0q 0f 0s 0p], Wu-Manber k-errors 0.3 [0c 0q 0f 0s 0p], Larsson-Sadakane 0.2 [0c 0q 0f 0s 0p], Apostolico-Giancarlo 0.2 [0c 0q 0f 0s 0p], Turbo Reverse Colussi 0.1 [0c 0q 0f 0s 0p], Franek-Jennings-Smyth 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
