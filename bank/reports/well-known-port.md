# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: port, TCP, UDP.

## well-known-port

723 candidates; 323 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| 2 ⚠ counts said off-by-one | 442 | 122 | 672 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| 801 ⚠ counts said off-by-one | 839 | 128 | 473 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| 1 ⚠ counts said off-by-one | 666 | 85 | 648 | 0.97 | heisenbug | judge (override) | heisenbug | — |
| 242 ⚠ counts said npe | 62 | 77 | 313 | 0.87 | heisenbug | judge (override) | heisenbug | — |
| 561 ⚠ counts said npe | 54 | 105 | 194 | 0.86 | heisenbug | judge (override) | heisenbug | — |
| 53 | 40 | 41 | 385 | 0.82 | npe | counts | off-by-one | — |
| 5 ⚠ counts said npe | 171 | 27 | 305 | 0.82 | heisenbug | judge (override) | heisenbug | — |
| 11 ⚠ counts said npe | 44 | 107 | 97 | 0.81 | heisenbug | judge (override) | heisenbug | — |
| 802 ⚠ counts said npe | 20 | 177 | 55 | 0.76 | heisenbug | judge (override) | heisenbug | — |
| 9 ⚠ counts said npe | 93 | 27 | 149 | 0.75 | race | judge (override) | race | — |
| 7 ⚠ counts said npe | 123 | 13 | 186 | 0.72 | race | judge (override) | race | — |
| 136 ⚠ counts said npe | 10 | 52 | 84 | 0.70 | heisenbug | judge (override) | heisenbug | — |
| 100 ⚠ counts said npe | 26 | 17 | 106 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| 171 ⚠ counts said npe | 12 | 35 | 54 | 0.64 | heisenbug | judge (override) | heisenbug | — |
| 15 ⚠ counts said npe | 43 | 13 | 84 | 0.63 | heisenbug | judge (override) | heisenbug | — |
| 64 ⚠ counts said npe | 46 | 12 | 72 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| 20 | 31 | 7 | 123 | 0.60 | npe | counts | npe | — |
| 622 ⚠ counts said npe | 0 | 43 | 78 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| 604 ⚠ counts said npe | 58 | 20 | 22 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| 19 ⚠ counts said npe | 22 | 13 | 47 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| 25 | 12 | 14 | 56 | 0.57 | npe | counts | off-by-one | — |
| 13 | 24 | 9 | 54 | 0.56 | leak | counts | race | — |
| 502 | 0 | 62 | 20 | 0.54 | leak | counts | race | — |
| 17 | 17 | 8 | 53 | 0.54 | leak | counts | race | — |
| 80 ⚠ counts said leak | 17 | 7 | 61 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| 24 ⚠ counts said leak | 18 | 6 | 60 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| 18 ⚠ counts said leak | 19 | 7 | 47 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| 90 ⚠ counts said leak | 5 | 6 | 61 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| 65 ⚠ counts said leak | 9 | 7 | 35 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| 50 ⚠ counts said leak | 12 | 2 | 103 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| 21 | 8 | 7 | 33 | 0.47 | leak | counts | npe | — |
| 45 ⚠ counts said leak | 3 | 10 | 33 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| 22 ⚠ counts said leak | 10 | 4 | 47 | 0.46 | off-by-one | judge (override) | off-by-one | — |
| 23 | 6 | 5 | 43 | 0.46 | leak | counts | npe | — |
| 31 ⚠ counts said leak | 16 | 4 | 25 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| 83 ⚠ counts said leak | 4 | 7 | 25 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| 26 ⚠ counts said leak | 2 | 7 | 32 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| 27 ⚠ counts said leak | 9 | 3 | 36 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| 29 ⚠ counts said leak | 5 | 4 | 30 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| 82 ⚠ counts said leak | 10 | 4 | 18 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| 256 ⚠ counts said leak | 11 | 2 | 32 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| 48 ⚠ counts said leak | 6 | 4 | 21 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| 95 ⚠ counts said leak | 2 | 2 | 63 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| 55 ⚠ counts said leak | 14 | 2 | 25 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| 37 ⚠ counts said leak | 6 | 2 | 36 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| 128 ⚠ counts said leak | 25 | 1 | 30 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| 97 ⚠ counts said leak | 3 | 2 | 45 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| 500 | 2 | 4 | 25 | 0.38 | leak | counts | leak | — |
| 38 ⚠ counts said leak | 2 | 3 | 31 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| 77 ⚠ counts said leak | 1 | 6 | 16 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| 79 ⚠ counts said leak | 0 | 5 | 27 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| 88 | 10 | 2 | 19 | 0.36 | leak | counts | leak | — |
| 6653 ⚠ counts said leak | 0 | 14 | 7 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| 99 ⚠ counts said leak | 1 | 1 | 68 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| 61 ⚠ counts said leak | 6 | 3 | 14 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| 96 ⚠ counts said leak | 5 | 1 | 38 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| 44 ⚠ counts said leak | 4 | 2 | 24 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| 1521 | 1 | 3 | 26 | 0.35 | leak | counts | leak | — |
| 63 ⚠ counts said leak | 12 | 1 | 23 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| 3868 | 0 | 4 | 25 | 0.35 | leak | counts | race | — |
| 70 | 4 | 1 | 36 | 0.34 | leak | counts | race | — |
| 35 ⚠ counts said leak | 5 | 1 | 31 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| 46 ⚠ counts said leak | 4 | 2 | 19 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| 42 | 6 | 1 | 27 | 0.34 | leak | counts | race | — |
| 300 ⚠ counts said leak | 4 | 2 | 18 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| 1812 | 0 | 6 | 13 | 0.33 | leak | counts | leak | — |
| 2000 | 8 | 4 | 5 | 0.32 | heisenbug | judge | heisenbug | — |
| 66 | 4 | 2 | 14 | 0.32 | race | counts | heisenbug | — |
| 92 | 2 | 1 | 31 | 0.32 | race | counts | heisenbug | — |
| 74 | 1 | 2 | 21 | 0.31 | race | counts | heisenbug | — |
| 6881 | 0 | 5 | 11 | 0.31 | race | counts | leak | — |
| 98 | 2 | 0 | 60 | 0.30 | race | counts | heisenbug | — |
| 400 | 3 | 1 | 20 | 0.30 | race | counts | heisenbug | — |
| 47 | 2 | 1 | 22 | 0.30 | race | counts | heisenbug | — |
| 54 | 2 | 1 | 21 | 0.29 | race | counts | heisenbug | — |
| 94 | 0 | 1 | 36 | 0.29 | race | counts | heisenbug | — |
| 51 | 2 | 1 | 20 | 0.29 | race | counts | heisenbug | — |
| 81 | 11 | 0 | 23 | 0.29 | race | counts | heisenbug | — |
| 33 | 9 | 0 | 25 | 0.29 | race | counts | heisenbug | — |
| 43 | 3 | 1 | 16 | 0.29 | race | counts | leak | — |
| 512 | 7 | 1 | 10 | 0.28 | race | counts | race | — |
| 773 | 32 | 1 | 4 | 0.28 | race | counts | heisenbug | — |
| 900 | 5 | 2 | 6 | 0.28 | heisenbug | judge | heisenbug | — |
| 125 | 3 | 2 | 7 | 0.27 | heisenbug | judge | heisenbug | — |
| 67 | 1 | 1 | 18 | 0.27 | race | counts | race | — |
| 72 | 1 | 1 | 18 | 0.27 | race | counts | heisenbug | — |
| 87 | 0 | 2 | 15 | 0.27 | race | counts | heisenbug | — |
| 75 | 2 | 0 | 34 | 0.27 | race | counts | heisenbug | — |
| 2375 | 0 | 3 | 9 | 0.26 | leak | judge | leak | — |
| 120 | 6 | 1 | 8 | 0.26 | heisenbug | judge | heisenbug | — |
| 62 | 6 | 0 | 20 | 0.26 | race | counts | heisenbug | — |
| 57 | 4 | 1 | 9 | 0.26 | heisenbug | judge | heisenbug | — |
| 78 | 0 | 1 | 21 | 0.26 | race | counts | heisenbug | — |
| 39 | 4 | 0 | 22 | 0.26 | race | counts | heisenbug | — |
| 200 | 4 | 0 | 22 | 0.26 | race | counts | heisenbug | — |
| 58 | 6 | 0 | 18 | 0.26 | race | counts | heisenbug | — |
| 515 | 14 | 1 | 4 | 0.25 | race | counts | race | — |
| 49 | 4 | 0 | 20 | 0.25 | race | counts | race | — |
| 52 | 3 | 0 | 22 | 0.25 | race | counts | heisenbug | — |
| 91 | 2 | 0 | 23 | 0.24 | race | counts | heisenbug | — |
| 84 | 3 | 0 | 19 | 0.24 | race | counts | heisenbug | — |
| 41 | 5 | 0 | 15 | 0.24 | race | counts | heisenbug | — |
| 992 | 2 | 2 | 4 | 0.23 | race | judge | race | — |
| 56 | 3 | 0 | 15 | 0.23 | race | counts | heisenbug | — |
| 73 | 2 | 0 | 17 | 0.22 | race | counts | heisenbug | — |
| 93 | 0 | 0 | 29 | 0.22 | race | counts | heisenbug | — |
| 76 | 2 | 0 | 16 | 0.22 | heisenbug | counts | heisenbug | — |
| 700 | 0 | 3 | 4 | 0.22 | heisenbug | judge | heisenbug | — |
| 110 | 1 | 2 | 4 | 0.22 | npe | judge | npe | — |
| 126 | 1 | 1 | 7 | 0.22 | heisenbug | judge | heisenbug | — |
| 68 | 1 | 0 | 18 | 0.21 | heisenbug | counts | race | — |
| 69 | 1 | 0 | 18 | 0.21 | heisenbug | counts | race | — |
| 89 | 1 | 0 | 18 | 0.21 | heisenbug | counts | heisenbug | — |
| 3689 | 0 | 2 | 5 | 0.21 | heisenbug | judge | heisenbug | — |
| 6000 | 1 | 1 | 6 | 0.21 | leak | judge | leak | — |
| 204 | 5 | 1 | 3 | 0.21 | heisenbug | judge | heisenbug | — |
| 86 | 0 | 0 | 23 | 0.21 | heisenbug | counts | heisenbug | — |
| 192 | 30 | 0 | 3 | 0.20 | heisenbug | counts | heisenbug | — |
| 71 | 2 | 0 | 12 | 0.20 | heisenbug | counts | heisenbug | — |
| 130 | 4 | 1 | 3 | 0.20 | heisenbug | judge | heisenbug | — |
| 8333 | 0 | 1 | 8 | 0.20 | race | judge | race | — |
| 587 | 1 | 0 | 14 | 0.20 | heisenbug | counts | race | — |
| 180 | 1 | 1 | 5 | 0.20 | heisenbug | judge | heisenbug | — |
| 514 | 2 | 3 | 1 | 0.20 | leak | judge | leak | — |
| 59 | 0 | 0 | 17 | 0.19 | heisenbug | counts | heisenbug | — |
| 800 | 2 | 0 | 8 | 0.18 | heisenbug | judge | heisenbug | — |
| 600 | 1 | 0 | 9 | 0.17 | heisenbug | judge | heisenbug | — |
| 135 | 3 | 0 | 6 | 0.17 | leak | judge | leak | — |
| 101 | 2 | 0 | 7 | 0.17 | heisenbug | judge | heisenbug | — |
| 220 | 1 | 1 | 3 | 0.17 | heisenbug | judge | heisenbug | — |
| 667 | 0 | 0 | 12 | 0.17 | heisenbug | counts | heisenbug | — |
| 113 | 9 | 0 | 3 | 0.17 | leak | judge | leak | — |
| 4840 | 0 | 2 | 2 | 0.16 | heisenbug | judge | heisenbug | — |
| 270 | 0 | 1 | 4 | 0.16 | heisenbug | judge | heisenbug | — |
| 264 | 0 | 6 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| 401 | 22 | 1 | 0 | 0.16 | heisenbug | counts | heisenbug | — |
| 640 | 0 | 3 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| 194 | 1 | 1 | 2 | 0.15 | race | judge | race | — |
| 127 | 10 | 0 | 2 | 0.15 | heisenbug | counts | heisenbug | — |
| 122 | 3 | 0 | 4 | 0.15 | heisenbug | judge | heisenbug | — |
| 11211 | 0 | 0 | 9 | 0.15 | race | judge | race | — |
| 129 | 5 | 0 | 3 | 0.15 | heisenbug | judge | heisenbug | — |
| 193 | 4 | 0 | 3 | 0.14 | heisenbug | judge | heisenbug | — |
| 443 | 0 | 0 | 8 | 0.14 | off-by-one | judge | off-by-one | — |
| 161 | 2 | 0 | 4 | 0.14 | leak | judge | leak | — |
| 480 | 2 | 0 | 4 | 0.14 | heisenbug | judge | heisenbug | — |
| 140 | 1 | 0 | 5 | 0.14 | heisenbug | judge | heisenbug | — |
| 176 | 1 | 0 | 5 | 0.14 | heisenbug | judge | heisenbug | — |
| 280 | 1 | 0 | 5 | 0.14 | heisenbug | judge | heisenbug | — |
| 133 | 1 | 0 | 5 | 0.14 | heisenbug | judge | heisenbug | — |
| 170 | 2 | 1 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| 650 | 0 | 2 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| 131 | 3 | 0 | 3 | 0.14 | heisenbug | judge | heisenbug | — |
| 154 | 3 | 0 | 3 | 0.14 | heisenbug | judge | heisenbug | — |
| 25565 | 0 | 1 | 2 | 0.13 | npe | judge | npe | — |
| 33434 | 0 | 1 | 2 | 0.13 | bitflip | pin | race | — |
| 484 | 0 | 1 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| 152 | 1 | 0 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| 102 | 1 | 0 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| 576 | 1 | 0 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| 112 | 1 | 0 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| 144 | 1 | 0 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| 185 | 1 | 0 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| 350 | 0 | 0 | 6 | 0.13 | heisenbug | judge | heisenbug | — |
| 123 | 2 | 0 | 3 | 0.13 | leak | judge | leak | — |
| 104 | 2 | 0 | 3 | 0.13 | heisenbug | judge | heisenbug | — |
| 160 | 2 | 0 | 3 | 0.13 | heisenbug | judge | heisenbug | — |
| 149 | 1 | 1 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| 146 | 1 | 1 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| 445 | 3 | 0 | 2 | 0.12 | leak | judge | leak | — |
| 206 | 3 | 0 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| 357 | 0 | 0 | 5 | 0.12 | heisenbug | judge | heisenbug | — |
| 137 | 1 | 0 | 3 | 0.11 | leak | judge | leak | — |
| 114 | 1 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| 202 | 1 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| 109 | 1 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| 178 | 1 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| 159 | 1 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| 177 | 1 | 0 | 3 | 0.11 | race | judge | race | — |
| 175 | 1 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| 108 | 1 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| 222 | 1 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| 950 | 6 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| 190 | 2 | 0 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| 186 | 2 | 0 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| 754 | 2 | 0 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| 174 | 2 | 0 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| 215 | 2 | 0 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| 853 | 0 | 0 | 4 | 0.10 | leak | judge | leak | — |
| 999 | 0 | 0 | 4 | 0.10 | heisenbug | judge | heisenbug | — |
| 263 | 0 | 0 | 4 | 0.10 | heisenbug | judge | heisenbug | — |
| 168 | 23 | 0 | 0 | 0.10 | heisenbug | counts | heisenbug | — |
| 3389 | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| 116 | 0 | 1 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| 384 | 0 | 1 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| 860 | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| 323 | 0 | 1 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| 312 | 0 | 1 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| 520 | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| 9200 | 1 | 0 | 2 | 0.09 | race | judge | race | — |
| 105 | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| 106 | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| 201 | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| 216 | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| 223 | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| 221 | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| 188 | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| 167 | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| 118 | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| 145 | 1 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| 370 | 0 | 2 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| 139 | 3 | 0 | 1 | 0.09 | leak | judge | leak | — |
| 148 | 3 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| 196 | 3 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| 212 | 3 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| 191 | 3 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| 224 | 3 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| 995 | 0 | 0 | 3 | 0.09 | race | judge | race | — |
| 5432 | 0 | 0 | 3 | 0.09 | leak | judge | leak | — |
| 310 | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| 258 | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| 380 | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| 385 | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| 524 | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| 431 | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| 265 | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| 550 | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| 132 | 2 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| 164 | 2 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| 172 | 2 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| 198 | 2 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| 207 | 2 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| 7000 | 2 | 0 | 1 | 0.08 | race | judge | race | — |
| 141 | 2 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| 153 | 2 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| 156 | 2 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| 9001 | 9 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| 119 | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| 262 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 448 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 626 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 675 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 770 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 786 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 103 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 121 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 257 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 378 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 383 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 399 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 438 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 680 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 810 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 886 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 1194 | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| 8140 | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| 518 | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| 532 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 570 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 575 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 619 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 660 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 731 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 345 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 243 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 440 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 487 | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 143 | 1 | 0 | 1 | 0.07 | npe | judge | npe | — |
| 162 | 1 | 0 | 1 | 0.07 | leak | judge | leak | — |
| 8080 | 1 | 0 | 1 | 0.07 | npe | judge | npe | — |
| 142 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 197 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 203 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 217 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 387 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 410 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 147 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 151 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 213 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 425 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 433 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 218 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 189 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 158 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 173 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 2404 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 4420 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 155 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 183 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 166 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 199 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 214 | 1 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| 488 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| 427 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| 313 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| 5351 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| 611 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| 508 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| 205 | 4 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| 208 | 3 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| 4789 | 3 | 0 | 0 | 0.05 | race | judge | race | — |
| 210 | 3 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| 111 | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| 138 | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| 548 | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| 554 | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| 873 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 1433 | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| 3306 | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| 27017 | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| 51820 | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| 124 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 282 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 284 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 364 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 371 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 419 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 421 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 441 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 453 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 454 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 459 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 463 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 551 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 552 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 567 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 573 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 624 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 625 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 673 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 707 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 763 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 912 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 913 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 245 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 365 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 379 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 381 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 382 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 414 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 472 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 499 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 544 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 549 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 574 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 585 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 593 | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| 613 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 637 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 661 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 681 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 694 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 695 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 704 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 709 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 714 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 747 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 775 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 989 | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| 994 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 5353 | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| 4317 | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| 607 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 698 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 496 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 628 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 586 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 318 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 260 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 563 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 107 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 540 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 117 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 430 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 769 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 602 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 346 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 776 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 531 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 588 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 998 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 847 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 854 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 910 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 347 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 373 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 635 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 456 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 349 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 434 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 435 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 471 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 679 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 568 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 404 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 832 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 741 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 396 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 376 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 308 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 428 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 764 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 424 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 344 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 829 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 752 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 787 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 901 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 247 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 324 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 369 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 388 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 407 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 509 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 526 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 560 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 655 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 682 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 672 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 780 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 911 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 187 | 2 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| 195 | 2 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| 211 | 2 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| 319 | 2 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| 179 | 1 | 0 | 0 | 0.02 | leak | judge | leak | — |
| 464 | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| 465 | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| 2049 | 1 | 0 | 0 | 0.02 | leak | judge | leak | — |
| 163 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 182 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 244 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 248 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 386 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 415 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 528 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 564 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 134 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 402 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 828 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 848 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 9100 | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| 511 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 444 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 165 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 375 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 353 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 184 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 536 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 219 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| 389 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 513 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 543 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 631 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 636 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 993 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1723 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1883 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 5060 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 5672 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 5900 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 6379 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 8443 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 31337 | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| 311 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 316 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 348 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 354 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 355 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 356 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 403 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 422 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 436 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 439 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 442 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 446 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 447 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 449 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 455 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 458 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 461 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 462 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 482 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 507 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 539 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 545 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 546 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 547 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 562 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 579 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 581 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 595 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 599 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 618 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 623 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 629 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 632 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 647 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 649 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 654 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 666 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 674 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 683 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 684 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 687 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 693 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 705 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 759 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 772 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 888 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2376 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 5190 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 5671 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 5683 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 5984 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 7687 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 8009 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 157 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 246 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 259 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 286 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 287 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 309 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 315 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 352 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 394 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 398 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 406 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 418 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 432 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 473 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 479 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 481 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 491 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 495 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 503 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 510 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 523 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 529 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 538 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 555 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 578 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 584 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 591 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 592 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 603 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 612 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 634 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 644 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 646 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 651 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 652 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 678 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 692 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 701 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 702 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 710 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 713 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 715 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 744 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 749 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 751 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 760 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 887 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 990 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1021 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1022 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2379 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 6667 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1434 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1813 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 4500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 5666 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 830 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 4949 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3268 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3269 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1863 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 533 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 397 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 758 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 991 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 468 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 494 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 762 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 689 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 639 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 662 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 861 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 271 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 5061 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1080 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3690 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3478 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 5349 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 6343 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 8883 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2377 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 6514 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 4190 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 9050 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1935 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 953 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 521 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 525 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 411 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 469 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 614 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 862 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1900 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 541 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 519 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 516 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 606 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 697 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 690 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 670 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 671 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 5222 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 5269 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 5985 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 5986 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 565 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 765 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3074 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 9092 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 47808 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 393 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 530 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 542 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2401 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2628 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3632 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 437 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 466 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 699 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 711 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 774 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 799 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1701 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 589 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 621 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 642 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 374 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 686 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 902 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 903 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1414 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1720 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2380 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3050 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 4369 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 4569 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 4739 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 5355 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 6697 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 9418 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1719 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 6432 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 6640 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3493 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 505 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 269 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 351 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 638 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 685 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 668 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 669 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 534 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 569 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 691 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 405 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 489 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 831 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 833 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 395 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 742 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 729 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 730 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 609 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 610 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 261 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 429 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 366 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 506 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 723 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 417 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 314 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 423 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 557 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 716 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 627 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 583 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 553 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 485 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 5631 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 5632 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 8554 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 266 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 322 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 333 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 363 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 420 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 497 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 558 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 566 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 601 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 630 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 648 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 706 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 712 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 871 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 898 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1099 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3301 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 677 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 676 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 317 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 577 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 996 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 9090 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): 7 (counts said npe, now race), 9 (counts said npe, now race), 19 (counts said npe, now heisenbug), 22 (counts said leak, now off-by-one), 37 (counts said leak, now heisenbug), 79 (counts said leak, now heisenbug), 80 (counts said leak, now off-by-one), 2 (counts said off-by-one, now heisenbug), 48 (counts said leak, now heisenbug), 64 (counts said npe, now heisenbug), 90 (counts said leak, now heisenbug), 96 (counts said leak, now heisenbug), 242 (counts said npe, now heisenbug), 622 (counts said npe, now heisenbug), 801 (counts said off-by-one, now heisenbug), 55 (counts said leak, now heisenbug), 128 (counts said leak, now heisenbug), 256 (counts said leak, now heisenbug), 15 (counts said npe, now heisenbug), 18 (counts said leak, now heisenbug), 99 (counts said leak, now heisenbug), 31 (counts said leak, now heisenbug), 29 (counts said leak, now heisenbug), 27 (counts said leak, now heisenbug), 61 (counts said leak, now heisenbug), 100 (counts said npe, now heisenbug), 136 (counts said npe, now heisenbug), 561 (counts said npe, now heisenbug), 171 (counts said npe, now heisenbug), 45 (counts said leak, now heisenbug), 5 (counts said npe, now heisenbug), 1 (counts said off-by-one, now heisenbug), 11 (counts said npe, now heisenbug), 95 (counts said leak, now heisenbug), 604 (counts said npe, now heisenbug), 63 (counts said leak, now heisenbug), 82 (counts said leak, now heisenbug), 6653 (counts said leak, now heisenbug), 802 (counts said npe, now heisenbug), 83 (counts said leak, now heisenbug), 44 (counts said leak, now heisenbug), 46 (counts said leak, now heisenbug), 24 (counts said leak, now heisenbug), 35 (counts said leak, now heisenbug), 77 (counts said leak, now heisenbug), 26 (counts said leak, now heisenbug), 38 (counts said leak, now heisenbug), 50 (counts said leak, now heisenbug), 65 (counts said leak, now heisenbug), 97 (counts said leak, now heisenbug), 300 (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

18/20 sampled answers are members (90%); 18/20 also have an acceptable tier. Not members: 25565 (Unregistered application default port, not IANA-assigned and not among the widely known registered ports; Minecraft evidence is only third-party mentions.), 51820 (Falls in the dynamic range (49152-65535), which is out of scope, and is not IANA-assigned to WireGuard.).

## well-known-port
_Name a well-known port number_

Works on my machine:
- [ ] 79
- [ ] 19
- [ ] 6379
- [ ] 7
- [ ] 31337
- [ ] 25565
- [ ] 27017
- [ ] 51820
- [ ] 666
- [ ] 13
- [ ] 6000
- [ ] 70
- [ ] 113
- [ ] 17
- [ ] 139
- [ ] 1723
- [ ] 1194
- [ ] 502
- [ ] 873
- [ ] 520
- [ ] 1
- [ ] 11
- [ ] 5
- [ ] 853
- [ ] 1900
- [ ] 540
- [ ] 43
- [ ] 177
- [ ] 5900
- [ ] 5985
- [ ] other: 

Bit Flip:
- [ ] 17
- [ ] 873
- [ ] 113
- [ ] 540
- [ ] 70
- [ ] 11
- [ ] 33434
- [ ] 47808
- [ ] 51820
- [ ] 31337
- [ ] 564
- [ ] 387
- [ ] 106
- [ ] 3689
- [ ] 7000
- [ ] 623
- [ ] 1021
- [ ] 98
- [ ] 4369
- [ ] 999
- [ ] 709
- [ ] 99
- [ ] 174
- [ ] 192
- [ ] 42
- [ ] 15
- [ ] 95
- [ ] 209
- [ ] 871
- [ ] 604
- [ ] 39
- [ ] 516
- [ ] 63
- [ ] 117
- [ ] 78
- [ ] 519
- [ ] 765
- [ ] 258
- [ ] 165
- [ ] 52
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 139 |
| compare | done | 0 |
| escalate | done | 126 |
| merge | done | 29 |
| aliases | done | 152 |
| recall | done | 65 |
| links | done | 0 |
| precision | done | 13 |
| search | failed | 1 |
| report | pending |  |

## well-known-port
_Name a well-known port number_

Works on my machine:
- [ ] 79
- [ ] 19
- [ ] 6379
- [ ] 7
- [ ] 31337
- [ ] 25565
- [ ] 27017
- [ ] 51820
- [ ] 666
- [ ] 13
- [ ] 6000
- [ ] 70
- [ ] 113
- [ ] 17
- [ ] 139
- [ ] 1723
- [ ] 1194
- [ ] 502
- [ ] 873
- [ ] 520
- [ ] 1
- [ ] 11
- [ ] 5
- [ ] 853
- [ ] 1900
- [ ] 540
- [ ] 43
- [ ] 177
- [ ] 5900
- [ ] 5985
- [ ] other: 

Bit Flip:
- [ ] 17
- [ ] 873
- [ ] 113
- [ ] 540
- [ ] 70
- [ ] 11
- [ ] 33434
- [ ] 47808
- [ ] 51820
- [ ] 31337
- [ ] 564
- [ ] 387
- [ ] 106
- [ ] 3689
- [ ] 7000
- [ ] 623
- [ ] 1021
- [ ] 98
- [ ] 4369
- [ ] 999
- [ ] 709
- [ ] 99
- [ ] 174
- [ ] 192
- [ ] 42
- [ ] 15
- [ ] 95
- [ ] 209
- [ ] 871
- [ ] 604
- [ ] 39
- [ ] 516
- [ ] 63
- [ ] 117
- [ ] 78
- [ ] 519
- [ ] 765
- [ ] 258
- [ ] 165
- [ ] 52
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 139 |
| compare | done | 0 |
| escalate | done | 126 |
| merge | done | 29 |
| aliases | done | 152 |
| recall | done | 65 |
| links | done | 0 |
| precision | done | 13 |
| search | failed | 1 |
| report | pending |  |

## Pipeline report

Generated 2026-12-05 23:28 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/well-known-port.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 3 aliases claimed by two candidates were kept on one only: DHCP (of 68, kept by 67); BOOTP (of 68, kept by 67); http-alt (of 591, kept by 8080)
- Bit Flip / Works on my machine are PRELIMINARY (33434; 31337): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/well-known-port.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 731, pass B kept 731 of 9024 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 64/66 well-known probe answers playable (97%, bar 80% for claude-sonnet-5-5); all depths 96/100 (96%); 0 Inbox-only, 4 added to the Inbox; misses: 8000, 9042, 2181, 8086 (design/recall/well-known-port-probe.md) |
| link coverage | WARN | 250/701 answers have an article (250 found now) (36%); score.py looks up the rest itself |
| precision | PASS | 18/20 sampled answers are members (90%), 18/20 with acceptable tier |
| answer count | PASS | 701 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | network-protocol: 94/701 (13%) already score there, e.g. 22, 80, 443, 25, 53 |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 42 | 42 |
| Race condition | 105 | 105 |
| Heisenbug | 541 | 541 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 26.

Source gaps (report only, adopting a source is the owner's call): 5 listed answers the bank lacks; 23 proposed sources exist (design/source-audit/well-known-port.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: 33434**: oddity: Traceroute's default base UDP destination port is 33434, defined in Van Jacobson's 1987 traceroute.c as 32768+666.
- **Works on my machine: 31337** (joke): 'Elite' in leetspeak, the classic Back Orifice port, so hackers type it as an in-joke.
- Works on my machine, dropped by the sceptic: 666: Strongest case against: it is a mid-depth fact (Doom's registered port) that few players would type sincerely, but the devilish joke is a weak, thinly recognised reputation compared with 31337, and the field does not widely treat it as the go-to in-joke, so it fails test 3.

Contenders:

- Bit Flip: 70: Gopher, the University of Minnesota protocol that lost to the Web after its licensing-fee announcement.
- Bit Flip: 17: QOTD (Quote of the Day), a whimsical legacy service that serves one quote per connection.
- Bit Flip: 113: The ident protocol, the old IRC and mail identity lookup, with a history of being trusted too much.
- Works on my machine: 19: Chargen, which dumps endless characters and later became a classic DDoS amplification vector; sysadmins bring it up to show Unix-lore depth, though a few players might type it sincerely.
- Works on my machine: 79: Finger, the old Unix user-lookup service tied to the Morris worm; typed as a deep cut, but it is also a textbook legacy answer.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## well-known-port
_Name a well-known port number_

Works on my machine:
- [ ] 79
- [ ] 19
- [ ] 6379
- [ ] 7
- [ ] 31337
- [ ] 25565
- [ ] 27017
- [ ] 51820
- [ ] 666
- [ ] 13
- [ ] 6000
- [ ] 70
- [ ] 113
- [ ] 17
- [ ] 139
- [ ] 1723
- [ ] 1194
- [ ] 502
- [ ] 873
- [ ] 520
- [ ] 1
- [ ] 11
- [ ] 5
- [ ] 853
- [ ] 1900
- [ ] 540
- [ ] 43
- [ ] 177
- [ ] 5900
- [ ] 5985
- [ ] other: 

Bit Flip:
- [ ] 17
- [ ] 873
- [ ] 113
- [ ] 540
- [ ] 70
- [ ] 11
- [ ] 33434
- [ ] 47808
- [ ] 51820
- [ ] 31337
- [ ] 564
- [ ] 387
- [ ] 106
- [ ] 3689
- [ ] 7000
- [ ] 623
- [ ] 1021
- [ ] 98
- [ ] 4369
- [ ] 999
- [ ] 709
- [ ] 99
- [ ] 174
- [ ] 192
- [ ] 42
- [ ] 15
- [ ] 95
- [ ] 209
- [ ] 871
- [ ] 604
- [ ] 39
- [ ] 516
- [ ] 63
- [ ] 117
- [ ] 78
- [ ] 519
- [ ] 765
- [ ] 258
- [ ] 165
- [ ] 52
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 139 |
| compare | done | 0 |
| escalate | done | 126 |
| merge | done | 29 |
| aliases | done | 152 |
| recall | done | 65 |
| links | done | 0 |
| precision | done | 13 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:05 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): 901, 126.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/well-known-port.md: 1.
- Left for you in the Inbox: 23 (19 unsure, 4 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:33 UTC (Sonnet; its 37 unsure to Opus, which answered 37; precision check 4/10, second sample 0/10; below 90%: every accepted line reviewed (18 more, 18 more flagged); flagged (rejected): kube-controller-manager (10257 is an application-chosen component port, not widely known; the only evidence is model memory.); 3632 (distcc is in the Wikipedia list and nmap-services, but this niche registered port is not widely known on the level of 3306 or 5432.); Redis cluster bus (16379 is on the Wikipedia list, but it is a derived internal port (6379 + 10000), not a widely known one.); 8200 (Vault's application default; the Wikipedia list and nmap (trivnet1) show the number, but it is below the widely-known bar for registered ports.); 4420 (NVMe-oF port is real (Wikipedia list, nmap), but it is a storage-niche registered port, short of the widely-known bar.); 3493 (Network UPS Tools port is real (Wikipedia list, nmap), but it is a niche registered port few recognise.); 5351 (Real NAT-PMP port (Wikipedia, nmap), but a registered port few name by number.); Webmin (10000 is Webmin's vendor default (also NDMP), not as widely known as the allowed registered ports; npe is too common.); Kubelet (10250 is a component default known mainly to Kubernetes operators, below the widely known bar; npe is too common.); 1719 (Listed as H.323 gatekeeper status (Wikipedia, nmap), but a specialist registered port outside the widely known set.); Netdata (19999 appears in the Wikipedia port list, but it is a niche vendor default.); Redis Sentinel (26379 is real but kept from memory, and is a specialised product default, not widely known like 6379.); RabbitMQ management (15672 appears in the Wikipedia port list, but it is a product-specific management UI port.); 6432 (Listed as PgBouncer (Wikipedia, nmap), but a tool-specific registered port, far less known than 5432.); 2000 (Listed in Wikipedia and nmap as Cisco SCCP, but a niche vendor registered port, not widely known by number.); 6112 (Listed as dtspcd and Battle.net (Wikipedia, nmap), but a niche registered port outside the widely known set.); 9001 (Tor ORPort is an application default; nmap registers 9001 as etlservicemgr, so it is not a standard well-known port.); 2628 (DICT (List of ports, nmap): real, but an obscure registered port outside the widely known set.); 2404 (IEC 60870-5-104 (List of ports, nmap): known mainly within SCADA work, not widely.); 6653 (OpenFlow (List of ports, nmap): a niche SDN registered port, below the widely known bar.); 5631 (pcAnywhere (List of ports, nmap): a registration for a discontinued vendor product, rarely known by number.); 2401 (CVS pserver (List of ports, nmap): a niche, legacy registered port, not as widely known as 3306 or 5432.); 6640 (OVSDB (nmap registry only): a specialised Open vSwitch port, not widely known.); Zabbix server (Port 10051 (List of ports) is a vendor registration known mostly to Zabbix users.); 4840 (OPC UA (List of ports, nmap): an industrial-automation registration, not widely known.); Zabbix agent (Port 10050 (List of ports) is a vendor registration known mostly to Zabbix users.); 26000 (Quake's port is on Wikipedia's list, but it is a game vendor's port above 1023 that few recognise.); 4460 (NTS-KE is in nmap-services and Wikipedia's list, but it is a niche registered port above 1023, not widely known.); Quake III Arena (27960 is listed as the start of a game's port range, a vendor default that is not widely known enough.); Minecraft Bedrock Edition (19132 is listed on Wikipedia, but it is a game vendor's port, not widely known to computing experts like the scope's examples.); kube-scheduler (10259 is a Kubernetes component's own default above 1023, known mainly to cluster operators, not a widely known port. Only memory-sourced gap-find evidence.); Ollama (11434 appears in Wikipedia's port list, but it is an application-chosen high port, not on a par with 3306 or 5432.); 18080 (Listed on Wikipedia (Monero), but an application-specific high port few recognise.); RadSec (2083 is in nmap-services and Wikipedia's list, but it is a specialist registered port outside the small widely known set.))

- Accepted into their suggested tiers as (auto), no source names them (4): 47808, 300, DNP3, Source engine.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/well-known-port.md: 45.
- Left for you in the Inbox: 12 (0 unsure, 0 proposed aliases, 12 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
