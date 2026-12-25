# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: file extension, filename extension, extension.

## file-extension

1414 candidates; 629 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| .a ⚠ counts said off-by-one | 362 | 5955 | 131367 | 1.00 | race | judge (override) | race | — |
| .for ⚠ counts said off-by-one | 373 | 10273 | 121439 | 1.00 | race | judge (override) | race | — |
| .ins ⚠ counts said off-by-one | 402 | 4057 | 127073 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| .as ⚠ counts said npe | 242 | 294 | 78762 | 0.85 | race | judge (override) | race | — |
| .s ⚠ counts said npe | 85 | 875 | 25614 | 0.82 | race | judge (override) | race | — |
| .network ⚠ counts said npe | 16 | 1363 | 36309 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| .feature ⚠ counts said npe | 65 | 275 | 30344 | 0.77 | race | judge (override) | race | — |
| .e ⚠ counts said npe | 43 | 124 | 19692 | 0.70 | heisenbug | judge (override) | heisenbug | — |
| .be ⚠ counts said npe | 275 | 17 | 47054 | 0.70 | heisenbug | judge (override) | heisenbug | — |
| .make ⚠ counts said npe | 36 | 131 | 18924 | 0.69 | heisenbug | judge (override) | heisenbug | — |
| .c | 149 | 162 | 2700 | 0.69 | npe | counts | off-by-one | — |
| .c++ ⚠ counts said npe | 149 | 162 | 2700 | 0.69 | race | judge (override) | race | — |
| .class | 17 | 231 | 11477 | 0.68 | npe | counts | npe | — |
| .properties | 19 | 214 | 9585 | 0.67 | npe | counts | leak | — |
| .tool ⚠ counts said npe | 13 | 290 | 7865 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| .i ⚠ counts said npe | 35 | 96 | 14183 | 0.67 | race | judge (override) | race | — |
| .v ⚠ counts said npe | 71 | 265 | 1305 | 0.66 | race | judge (override) | race | — |
| .service ⚠ counts said npe | 10 | 458 | 3629 | 0.66 | race | judge (override) | race | — |
| .filters ⚠ counts said npe | 11 | 242 | 4971 | 0.64 | heisenbug | judge (override) | heisenbug | — |
| .resource ⚠ counts said npe | 7 | 194 | 9022 | 0.64 | heisenbug | judge (override) | heisenbug | — |
| .builds ⚠ counts said npe | 9 | 137 | 9766 | 0.63 | heisenbug | judge (override) | heisenbug | — |
| .g ⚠ counts said npe | 36 | 42 | 11457 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| .t ⚠ counts said npe | 37 | 101 | 3075 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| .out | 19 | 80 | 7885 | 0.62 | npe | counts | leak | — |
| .ads ⚠ counts said npe | 36 | 86 | 3830 | 0.62 | race | judge (override) | race | — |
| .ha ⚠ counts said npe | 79 | 9 | 37211 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| .target ⚠ counts said npe | 20 | 49 | 13805 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| .targets ⚠ counts said npe | 20 | 49 | 13805 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| .container ⚠ counts said npe | 60 | 31 | 7197 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| .http ⚠ counts said npe | 36 | 19 | 21708 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| .self ⚠ counts said npe | 2 | 187 | 10566 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| .n ⚠ counts said npe | 18 | 94 | 4100 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| .d ⚠ counts said npe | 7 | 185 | 3226 | 0.60 | race | judge (override) | race | — |
| .do ⚠ counts said npe | 44 | 32 | 6174 | 0.60 | race | judge (override) | race | — |
| .web ⚠ counts said npe | 2 | 350 | 2176 | 0.58 | heisenbug | judge (override) | heisenbug | — |
| .run ⚠ counts said npe | 37 | 32 | 3776 | 0.57 | race | judge (override) | race | — |
| .o | 22 | 51 | 3094 | 0.57 | npe | counts | leak | — |
| .h | 12 | 146 | 1180 | 0.57 | npe | counts | npe | — |
| .h++ ⚠ counts said npe | 12 | 146 | 1180 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| .k ⚠ counts said npe | 4 | 113 | 4080 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| .3ds ⚠ counts said npe | 0 | 180 | 9627 | 0.56 | race | judge (override) | race | — |
| .x ⚠ counts said npe | 16 | 71 | 2072 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| .robot ⚠ counts said npe | 0 | 232 | 6158 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| .compiled ⚠ counts said leak | 10 | 132 | 1138 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| .p ⚠ counts said leak | 6 | 111 | 2271 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| .factor ⚠ counts said leak | 1 | 120 | 6534 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| .action ⚠ counts said leak | 3 | 64 | 6593 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| .edge ⚠ counts said leak | 1 | 113 | 5884 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| .m | 10 | 61 | 2254 | 0.54 | leak | counts | race | — |
| .mask ⚠ counts said leak | 19 | 22 | 5007 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| .b ⚠ counts said leak | 7 | 69 | 2343 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| .so | 41 | 9 | 6092 | 0.54 | leak | counts | leak | — |
| .r | 6 | 56 | 3090 | 0.54 | leak | counts | leak | — |
| .meta | 6 | 74 | 2035 | 0.53 | leak | counts | race | — |
| .gap ⚠ counts said leak | 2 | 38 | 11351 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| .cache | 12 | 56 | 1332 | 0.53 | leak | counts | race | — |
| .f | 13 | 47 | 1478 | 0.53 | leak | counts | race | — |
| .res | 5 | 46 | 3498 | 0.52 | leak | counts | race | — |
| .re ⚠ counts said leak | 5 | 46 | 3498 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| .log | 10 | 29 | 2431 | 0.51 | leak | counts | npe | — |
| .tag ⚠ counts said leak | 26 | 38 | 681 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| .l ⚠ counts said leak | 1 | 107 | 1615 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| .ets ⚠ counts said leak | 1 | 102 | 1672 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| .com | 26 | 2 | 17891 | 0.50 | leak | counts | npe | — |
| .q ⚠ counts said leak | 1 | 85 | 1465 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| .compact ⚠ counts said leak | 1 | 41 | 3465 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| .syntax ⚠ counts said leak | 12 | 35 | 601 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| .command | 22 | 21 | 635 | 0.48 | leak | counts | race | — |
| .patch | 12 | 12 | 2335 | 0.48 | leak | counts | leak | — |
| .per ⚠ counts said leak | 16 | 6 | 4206 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| .trigger ⚠ counts said leak | 6 | 24 | 1485 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| .move ⚠ counts said leak | 2 | 27 | 2482 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| .just ⚠ counts said leak | 16 | 9 | 1614 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| .workflow | 0 | 64 | 1912 | 0.46 | leak | counts | race | — |
| .java ⚠ counts said leak | 1 | 137 | 312 | 0.46 | off-by-one | judge (override) | off-by-one | — |
| .vs | 3 | 34 | 894 | 0.45 | leak | counts | race | — |
| .io ⚠ counts said leak | 8 | 7 | 3122 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| .go | 9 | 16 | 929 | 0.45 | leak | counts | npe | — |
| .ml | 0 | 43 | 1632 | 0.43 | leak | counts | race | — |
| .polar ⚠ counts said leak | 2 | 39 | 518 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| .al ⚠ counts said leak | 2 | 13 | 1839 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| .als ⚠ counts said leak | 2 | 13 | 1839 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| .xml | 1 | 112 | 135 | 0.42 | leak | counts | npe | — |
| .y | 10 | 12 | 470 | 0.42 | leak | counts | race | — |
| .ring ⚠ counts said leak | 0 | 75 | 365 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| .w ⚠ counts said leak | 4 | 10 | 998 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| .bi ⚠ counts said leak | 0 | 30 | 1146 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| .sql | 0 | 61 | 320 | 0.40 | leak | counts | npe | — |
| .os ⚠ counts said leak | 7 | 19 | 193 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| .rl ⚠ counts said leak | 0 | 12 | 2674 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| .app | 2 | 18 | 444 | 0.39 | leak | counts | npe | — |
| .tl ⚠ counts said leak | 3 | 31 | 158 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| .mount ⚠ counts said leak | 15 | 7 | 276 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| .ct ⚠ counts said leak | 0 | 24 | 830 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| .cts ⚠ counts said leak | 0 | 24 | 830 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| .mds ⚠ counts said leak | 6 | 13 | 257 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| .ms ⚠ counts said leak | 1 | 12 | 969 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| .pascal ⚠ counts said leak | 0 | 28 | 555 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| .pde ⚠ counts said leak | 0 | 21 | 752 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| .pack ⚠ counts said leak | 1 | 22 | 354 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| .iso ⚠ counts said leak | 4 | 24 | 119 | 0.37 | off-by-one | judge (override) | off-by-one | — |
| .j ⚠ counts said leak | 2 | 12 | 498 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| .axi ⚠ counts said leak | 2 | 12 | 483 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| .url | 1 | 7 | 1413 | 0.37 | leak | counts | leak | — |
| .zone | 1 | 23 | 282 | 0.37 | leak | counts | race | — |
| .el | 4 | 22 | 119 | 0.37 | leak | counts | race | — |
| .exe ⚠ counts said leak | 6 | 13 | 160 | 0.37 | off-by-one | judge (override) | off-by-one | — |
| .ex | 6 | 13 | 160 | 0.37 | leak | counts | race | — |
| .exs | 6 | 13 | 160 | 0.37 | leak | counts | race | — |
| .eye ⚠ counts said leak | 0 | 16 | 812 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| .ice ⚠ counts said leak | 2 | 15 | 274 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| .iced ⚠ counts said leak | 2 | 15 | 274 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| .em ⚠ counts said leak | 0 | 16 | 742 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| .cue | 0 | 5 | 3166 | 0.36 | leak | counts | race | — |
| .mm | 3 | 7 | 478 | 0.36 | leak | counts | race | — |
| .mms ⚠ counts said leak | 3 | 7 | 478 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| .dot | 2 | 11 | 329 | 0.36 | leak | counts | race | — |
| .flux ⚠ counts said leak | 0 | 19 | 431 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| .bin | 1 | 17 | 239 | 0.35 | leak | counts | npe | — |
| .fp ⚠ counts said leak | 1 | 8 | 614 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| .nas ⚠ counts said leak | 1 | 11 | 387 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| .mc ⚠ counts said leak | 5 | 6 | 275 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| .prolog ⚠ counts said leak | 0 | 49 | 98 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| .arc ⚠ counts said leak | 1 | 15 | 232 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| .red ⚠ counts said leak | 2 | 8 | 349 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| .reds ⚠ counts said leak | 2 | 8 | 349 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| .cds ⚠ counts said leak | 3 | 7 | 279 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| .das ⚠ counts said leak | 2 | 7 | 359 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| .sats ⚠ counts said leak | 0 | 21 | 253 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| .fs | 8 | 6 | 142 | 0.34 | leak | counts | race | — |
| .wit ⚠ counts said leak | 1 | 5 | 727 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| .pc ⚠ counts said leak | 3 | 8 | 201 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| .ma ⚠ counts said leak | 3 | 5 | 352 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| .cp ⚠ counts said leak | 0 | 13 | 391 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| .cps ⚠ counts said leak | 0 | 13 | 391 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| .socket ⚠ counts said leak | 10 | 13 | 34 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| .pro | 1 | 6 | 504 | 0.33 | leak | counts | race | — |
| .javascript ⚠ counts said leak | 1 | 17 | 128 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| .sps ⚠ counts said leak | 5 | 5 | 200 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| .sp ⚠ counts said leak | 5 | 5 | 200 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| .te ⚠ counts said leak | 0 | 44 | 65 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| .cs | 1 | 7 | 357 | 0.32 | leak | counts | npe | — |
| .star ⚠ counts said leak | 0 | 11 | 397 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| .click ⚠ counts said leak | 1 | 4 | 658 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| .gnu ⚠ counts said leak | 20 | 6 | 38 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| .bar | 1 | 11 | 170 | 0.32 | race | counts | heisenbug | — |
| .dof | 0 | 9 | 424 | 0.32 | race | counts | heisenbug | — |
| .pp | 3 | 5 | 218 | 0.32 | race | counts | race | — |
| .ant | 0 | 22 | 126 | 0.32 | race | counts | heisenbug | — |
| .mp | 2 | 8 | 159 | 0.32 | race | counts | heisenbug | — |
| .mps | 2 | 8 | 159 | 0.32 | race | counts | heisenbug | — |
| .spin | 0 | 17 | 169 | 0.31 | race | counts | heisenbug | — |
| .lp | 0 | 11 | 286 | 0.31 | race | counts | heisenbug | — |
| .gp | 0 | 6 | 591 | 0.31 | race | counts | heisenbug | — |
| .sparql | 0 | 25 | 86 | 0.31 | race | counts | heisenbug | — |
| .geo | 0 | 9 | 329 | 0.31 | race | counts | heisenbug | — |
| .dm | 2 | 4 | 288 | 0.31 | race | counts | heisenbug | — |
| .elf | 9 | 6 | 51 | 0.31 | race | counts | race | — |
| .sip | 1 | 45 | 17 | 0.31 | race | counts | heisenbug | — |
| .dsl | 0 | 19 | 111 | 0.31 | race | counts | heisenbug | — |
| .pac | 3 | 4 | 187 | 0.30 | race | counts | race | — |
| .metal | 1 | 8 | 154 | 0.30 | race | counts | race | — |
| .gi | 0 | 23 | 76 | 0.30 | race | counts | heisenbug | — |
| .sc | 0 | 9 | 260 | 0.30 | race | counts | heisenbug | — |
| .story | 0 | 9 | 231 | 0.30 | race | counts | heisenbug | — |
| .matlab | 0 | 10 | 201 | 0.30 | race | counts | heisenbug | — |
| .rc | 3 | 5 | 117 | 0.30 | race | counts | race | — |
| .rs ⚠ counts said race | 0 | 6 | 373 | 0.30 | npe | judge (override) | npe | — |
| .pm | 3 | 3 | 199 | 0.29 | race | counts | race | — |
| .ada | 0 | 14 | 120 | 0.29 | race | counts | race | — |
| .di | 3 | 4 | 140 | 0.29 | race | counts | heisenbug | — |
| .cl | 3 | 1 | 508 | 0.29 | race | counts | race | — |
| .cls | 3 | 1 | 508 | 0.29 | race | counts | race | — |
| .plot | 0 | 8 | 219 | 0.29 | race | counts | heisenbug | — |
| .cr | 1 | 5 | 193 | 0.29 | race | counts | race | — |
| .cc | 0 | 6 | 299 | 0.29 | race | counts | leak | — |
| .manifest | 0 | 3 | 626 | 0.29 | race | counts | race | — |
| .hip | 0 | 20 | 58 | 0.29 | race | counts | heisenbug | — |
| .lean | 0 | 7 | 226 | 0.29 | race | counts | race | — |
| .desktop | 1 | 7 | 113 | 0.29 | race | counts | leak | — |
| .aux | 3 | 24 | 10 | 0.28 | race | counts | race | — |
| .nr | 3 | 3 | 143 | 0.28 | race | counts | heisenbug | — |
| .dsp | 0 | 15 | 78 | 0.28 | race | counts | heisenbug | — |
| .sieve | 0 | 29 | 31 | 0.28 | race | counts | heisenbug | — |
| .launch | 0 | 5 | 306 | 0.28 | race | counts | heisenbug | — |
| .asp | 0 | 9 | 148 | 0.28 | race | counts | leak | — |
| .avs | 0 | 5 | 303 | 0.28 | race | counts | heisenbug | — |
| .mu | 0 | 8 | 165 | 0.28 | race | counts | heisenbug | — |
| .smt | 0 | 7 | 192 | 0.28 | race | counts | heisenbug | — |
| .mpl | 1 | 24 | 18 | 0.28 | race | counts | heisenbug | — |
| .carbon | 0 | 6 | 215 | 0.28 | race | counts | heisenbug | — |
| .st | 1 | 2 | 355 | 0.28 | race | counts | heisenbug | — |
| .ts ⚠ counts said race | 1 | 4 | 169 | 0.28 | npe | judge (override) | npe | — |
| .bend | 0 | 11 | 96 | 0.28 | race | counts | heisenbug | — |
| .snippet | 1 | 3 | 227 | 0.28 | race | counts | heisenbug | — |
| .snippets | 1 | 3 | 227 | 0.28 | race | counts | heisenbug | — |
| .kv | 0 | 3 | 440 | 0.27 | race | counts | heisenbug | — |
| .pl | 0 | 7 | 162 | 0.27 | race | counts | leak | — |
| .pls | 0 | 7 | 162 | 0.27 | race | counts | heisenbug | — |
| .sd | 1 | 2 | 323 | 0.27 | race | counts | heisenbug | — |
| .ctl | 1 | 9 | 57 | 0.27 | race | counts | heisenbug | — |
| .lsp | 0 | 31 | 21 | 0.27 | race | counts | race | — |
| .ll | 2 | 3 | 133 | 0.27 | race | counts | race | — |
| .boot | 19 | 2 | 28 | 0.27 | race | counts | heisenbug | — |
| .ec | 1 | 3 | 178 | 0.27 | race | counts | heisenbug | — |
| .kit | 0 | 8 | 111 | 0.27 | race | counts | heisenbug | — |
| .clue | 0 | 2 | 521 | 0.27 | race | counts | heisenbug | — |
| .ld | 1 | 6 | 78 | 0.27 | race | counts | race | — |
| .lds | 1 | 6 | 78 | 0.27 | race | counts | race | — |
| .wast | 0 | 3 | 344 | 0.27 | race | counts | heisenbug | — |
| .bs | 0 | 4 | 248 | 0.27 | race | counts | heisenbug | — |
| .pd | 0 | 6 | 152 | 0.27 | race | counts | heisenbug | — |
| .mt | 0 | 3 | 333 | 0.27 | race | counts | heisenbug | — |
| .mts | 0 | 3 | 333 | 0.27 | race | counts | heisenbug | — |
| ._ls | 0 | 9 | 90 | 0.26 | race | counts | heisenbug | — |
| .uc | 3 | 5 | 46 | 0.26 | race | counts | heisenbug | — |
| .leo | 0 | 6 | 143 | 0.26 | race | counts | heisenbug | — |
| .ui | 1 | 3 | 156 | 0.26 | race | counts | race | — |
| .nf | 4 | 3 | 62 | 0.26 | race | counts | heisenbug | — |
| .gf | 0 | 9 | 80 | 0.26 | race | counts | heisenbug | — |
| .asm ⚠ counts said race | 3 | 5 | 39 | 0.26 | npe | judge (override) | npe | — |
| .td | 2 | 2 | 135 | 0.26 | race | counts | race | — |
| .ax | 0 | 3 | 264 | 0.26 | race | counts | heisenbug | — |
| .axs | 0 | 3 | 264 | 0.26 | race | counts | heisenbug | — |
| .ws | 0 | 11 | 53 | 0.26 | race | counts | heisenbug | — |
| .sw | 0 | 10 | 60 | 0.26 | race | counts | heisenbug | — |
| .tsp | 0 | 5 | 132 | 0.25 | race | counts | heisenbug | — |
| .diff | 1 | 2 | 176 | 0.25 | race | counts | leak | — |
| .unity | 0 | 6 | 105 | 0.25 | race | counts | race | — |
| .es | 3 | 1 | 152 | 0.25 | race | counts | race | — |
| .mo | 0 | 5 | 124 | 0.25 | race | counts | race | — |
| .tps | 1 | 3 | 110 | 0.25 | race | counts | heisenbug | — |
| .pt | 2 | 2 | 109 | 0.25 | race | counts | heisenbug | — |
| .cats | 1 | 2 | 162 | 0.25 | race | counts | heisenbug | — |
| .gs | 0 | 2 | 318 | 0.25 | race | counts | race | — |
| .sas | 1 | 1 | 278 | 0.25 | race | counts | race | — |
| .opencl | 0 | 15 | 28 | 0.25 | race | counts | heisenbug | — |
| .bones | 0 | 4 | 146 | 0.25 | race | counts | heisenbug | — |
| .fan | 0 | 6 | 86 | 0.25 | race | counts | heisenbug | — |
| .vi | 0 | 2 | 285 | 0.25 | race | counts | race | — |
| .icl | 0 | 2 | 283 | 0.25 | race | counts | heisenbug | — |
| .icls | 0 | 2 | 283 | 0.25 | race | counts | heisenbug | — |
| .liquid | 0 | 4 | 132 | 0.24 | race | counts | heisenbug | — |
| .nl | 1 | 2 | 133 | 0.24 | race | counts | heisenbug | — |
| .nds | 1 | 2 | 128 | 0.24 | race | counts | race | — |
| .spec | 8 | 1 | 50 | 0.24 | race | counts | race | — |
| .apl | 0 | 22 | 13 | 0.24 | race | counts | race | — |
| .pas | 0 | 3 | 160 | 0.24 | race | counts | leak | — |
| .json ⚠ counts said race | 0 | 4 | 114 | 0.24 | off-by-one | judge (override) | off-by-one | — |
| .Dsr | 0 | 7 | 55 | 0.24 | race | counts | heisenbug | — |
| .grace | 0 | 6 | 64 | 0.24 | race | counts | heisenbug | — |
| .coq | 0 | 4 | 100 | 0.24 | race | counts | heisenbug | — |
| .svc | 1 | 9 | 18 | 0.23 | race | counts | heisenbug | — |
| .cfg ⚠ counts said race | 2 | 1 | 121 | 0.23 | npe | judge (override) | npe | — |
| .tcl | 0 | 10 | 30 | 0.23 | race | counts | race | — |
| .js ⚠ counts said race | 0 | 6 | 57 | 0.23 | off-by-one | judge (override) | off-by-one | — |
| .sci | 0 | 3 | 125 | 0.23 | race | counts | heisenbug | — |
| .hats | 1 | 2 | 90 | 0.23 | race | counts | heisenbug | — |
| .yang | 0 | 4 | 87 | 0.23 | race | counts | heisenbug | — |
| .jl | 0 | 8 | 37 | 0.23 | race | counts | race | — |
| .php ⚠ counts said race | 4 | 3 | 23 | 0.23 | npe | judge (override) | npe | — |
| .phps | 4 | 3 | 23 | 0.23 | race | counts | heisenbug | — |
| .aw | 0 | 4 | 85 | 0.23 | race | counts | heisenbug | — |
| .scala | 0 | 7 | 43 | 0.23 | race | counts | leak | — |
| .vhdl | 0 | 17 | 13 | 0.23 | race | counts | leak | — |
| .ko | 2 | 6 | 16 | 0.23 | race | counts | race | — |
| .xquery | 0 | 21 | 9 | 0.23 | race | counts | heisenbug | — |
| .lib | 2 | 3 | 36 | 0.23 | race | counts | leak | — |
| .code-snippets | 0 | 3 | 103 | 0.23 | race | counts | heisenbug | — |
| .sysml | 0 | 14 | 14 | 0.22 | race | counts | heisenbug | — |
| .tm | 0 | 4 | 68 | 0.22 | race | counts | heisenbug | — |
| .bb | 3 | 2 | 34 | 0.22 | race | counts | race | — |
| .tf ⚠ counts said race | 0 | 2 | 137 | 0.22 | npe | judge (override) | npe | — |
| .fir | 0 | 12 | 16 | 0.22 | race | counts | heisenbug | — |
| .lisp ⚠ counts said heisenbug | 0 | 13 | 14 | 0.22 | leak | judge (override) | leak | — |
| .ss | 0 | 2 | 121 | 0.22 | heisenbug | counts | heisenbug | — |
| .ph | 0 | 4 | 56 | 0.22 | heisenbug | counts | heisenbug | — |
| .nc | 0 | 2 | 114 | 0.22 | heisenbug | counts | heisenbug | — |
| .sys ⚠ counts said heisenbug | 16 | 0 | 31 | 0.21 | npe | judge (override) | npe | — |
| .swift ⚠ counts said heisenbug | 0 | 2 | 112 | 0.21 | leak | judge (override) | leak | — |
| .fr | 0 | 1 | 196 | 0.21 | heisenbug | counts | heisenbug | — |
| .sl | 0 | 1 | 180 | 0.21 | heisenbug | counts | heisenbug | — |
| .sls | 0 | 1 | 180 | 0.21 | heisenbug | counts | heisenbug | — |
| .reg ⚠ counts said heisenbug | 8 | 0 | 52 | 0.21 | leak | judge (override) | leak | — |
| .flex | 0 | 5 | 36 | 0.21 | heisenbug | counts | heisenbug | — |
| .nb | 0 | 5 | 36 | 0.21 | heisenbug | counts | heisenbug | — |
| .gd | 0 | 2 | 96 | 0.21 | heisenbug | counts | race | — |
| .tu | 0 | 6 | 28 | 0.21 | heisenbug | counts | heisenbug | — |
| .forth | 0 | 1 | 166 | 0.21 | heisenbug | counts | heisenbug | — |
| .rb ⚠ counts said heisenbug | 1 | 2 | 46 | 0.21 | npe | judge (override) | npe | — |
| .rbs | 1 | 2 | 46 | 0.21 | heisenbug | counts | heisenbug | — |
| .lasso | 0 | 1 | 164 | 0.21 | heisenbug | counts | heisenbug | — |
| .sh ⚠ counts said heisenbug | 1 | 2 | 45 | 0.21 | off-by-one | judge (override) | off-by-one | — |
| .slim | 0 | 3 | 58 | 0.21 | heisenbug | counts | heisenbug | — |
| .timer | 5 | 1 | 25 | 0.21 | heisenbug | counts | race | — |
| .neon | 1 | 4 | 20 | 0.21 | heisenbug | counts | heisenbug | — |
| .scm | 0 | 2 | 83 | 0.20 | heisenbug | counts | race | — |
| .ua | 0 | 3 | 54 | 0.20 | heisenbug | counts | heisenbug | — |
| .bf | 0 | 1 | 144 | 0.20 | heisenbug | counts | race | — |
| .tape | 1 | 2 | 40 | 0.20 | heisenbug | counts | heisenbug | — |
| .snap | 1 | 2 | 39 | 0.20 | heisenbug | counts | race | — |
| .maple | 0 | 4 | 37 | 0.20 | heisenbug | counts | heisenbug | — |
| .builder | 0 | 3 | 48 | 0.20 | heisenbug | counts | heisenbug | — |
| .pet | 0 | 1 | 126 | 0.20 | heisenbug | counts | heisenbug | — |
| .p4 | 0 | 7 | 17 | 0.20 | heisenbug | counts | heisenbug | — |
| .csc | 1 | 1 | 62 | 0.20 | heisenbug | counts | heisenbug | — |
| .cpp ⚠ counts said heisenbug | 0 | 3 | 46 | 0.20 | npe | judge (override) | npe | — |
| .pddl | 0 | 4 | 33 | 0.20 | heisenbug | counts | heisenbug | — |
| .pat | 3 | 1 | 30 | 0.20 | heisenbug | counts | heisenbug | — |
| .ssc | 0 | 2 | 68 | 0.20 | heisenbug | counts | heisenbug | — |
| .asd | 0 | 2 | 67 | 0.20 | heisenbug | counts | heisenbug | — |
| .ne | 0 | 1 | 119 | 0.20 | heisenbug | counts | heisenbug | — |
| .il | 1 | 0 | 158 | 0.20 | heisenbug | counts | race | — |
| .pan | 0 | 1 | 116 | 0.20 | heisenbug | counts | heisenbug | — |
| .pq | 0 | 2 | 64 | 0.20 | heisenbug | counts | heisenbug | — |
| .qc | 0 | 2 | 64 | 0.20 | heisenbug | counts | heisenbug | — |
| .mf | 0 | 1 | 114 | 0.20 | heisenbug | counts | heisenbug | — |
| .stp | 2 | 2 | 20 | 0.19 | heisenbug | counts | heisenbug | — |
| .curry | 0 | 3 | 40 | 0.19 | heisenbug | counts | heisenbug | — |
| .sail | 0 | 3 | 38 | 0.19 | heisenbug | counts | heisenbug | — |
| .bat ⚠ counts said heisenbug | 1 | 2 | 28 | 0.19 | off-by-one | judge (override) | off-by-one | — |
| .bats | 1 | 2 | 28 | 0.19 | heisenbug | counts | heisenbug | — |
| .ol | 0 | 3 | 37 | 0.19 | heisenbug | counts | heisenbug | — |
| .dsc | 0 | 1 | 97 | 0.19 | heisenbug | counts | race | — |
| .bas ⚠ counts said heisenbug | 0 | 1 | 96 | 0.19 | leak | judge (override) | leak | — |
| .msc | 0 | 3 | 35 | 0.19 | heisenbug | counts | race | — |
| .mod | 0 | 1 | 92 | 0.19 | heisenbug | counts | race | — |
| .ni | 2 | 1 | 29 | 0.19 | heisenbug | counts | heisenbug | — |
| .moon | 0 | 3 | 32 | 0.19 | heisenbug | counts | heisenbug | — |
| .c3 | 0 | 4 | 23 | 0.19 | heisenbug | counts | heisenbug | — |
| .lmi | 0 | 4 | 23 | 0.19 | heisenbug | counts | heisenbug | — |
| .fish | 0 | 2 | 48 | 0.19 | heisenbug | counts | race | — |
| .prisma | 0 | 3 | 30 | 0.18 | heisenbug | counts | heisenbug | — |
| .sv | 0 | 1 | 79 | 0.18 | heisenbug | counts | race | — |
| .clp | 0 | 3 | 28 | 0.18 | heisenbug | counts | heisenbug | — |
| .oxygene | 0 | 2 | 41 | 0.18 | heisenbug | counts | heisenbug | — |
| .gms | 0 | 1 | 71 | 0.18 | heisenbug | counts | heisenbug | — |
| .roc | 0 | 0 | 185 | 0.18 | heisenbug | counts | heisenbug | — |
| .4th | 0 | 3 | 25 | 0.18 | heisenbug | counts | heisenbug | — |
| .apex | 0 | 2 | 37 | 0.18 | heisenbug | counts | race | — |
| .hack | 0 | 0 | 176 | 0.18 | heisenbug | counts | heisenbug | — |
| .msi ⚠ counts said heisenbug | 3 | 0 | 43 | 0.18 | off-by-one | judge (override) | off-by-one | — |
| .ig | 0 | 1 | 61 | 0.17 | heisenbug | counts | heisenbug | — |
| .r2 | 0 | 1 | 61 | 0.17 | heisenbug | counts | heisenbug | — |
| .asc | 0 | 2 | 34 | 0.17 | heisenbug | counts | race | — |
| .ruby | 0 | 5 | 12 | 0.17 | heisenbug | counts | heisenbug | — |
| .eq | 0 | 3 | 22 | 0.17 | heisenbug | counts | heisenbug | — |
| .udf | 0 | 2 | 33 | 0.17 | heisenbug | counts | heisenbug | — |
| .mathematica | 0 | 3 | 21 | 0.17 | heisenbug | counts | heisenbug | — |
| .dml | 0 | 1 | 57 | 0.17 | heisenbug | counts | heisenbug | — |
| .inf ⚠ counts said heisenbug | 0 | 0 | 153 | 0.17 | leak | judge (override) | leak | — |
| .ch | 1 | 0 | 76 | 0.17 | heisenbug | counts | heisenbug | — |
| .chs | 1 | 0 | 76 | 0.17 | heisenbug | counts | heisenbug | — |
| .ck | 0 | 1 | 56 | 0.17 | heisenbug | counts | heisenbug | — |
| .gts | 0 | 0 | 149 | 0.17 | heisenbug | counts | heisenbug | — |
| .lua ⚠ counts said heisenbug | 0 | 4 | 14 | 0.17 | leak | judge (override) | leak | — |
| .ink | 0 | 2 | 29 | 0.17 | heisenbug | counts | heisenbug | — |
| .efe | 0 | 1 | 51 | 0.17 | heisenbug | counts | heisenbug | — |
| .mmd | 0 | 0 | 135 | 0.17 | heisenbug | counts | heisenbug | — |
| .hc | 1 | 0 | 67 | 0.17 | heisenbug | counts | heisenbug | — |
| .mill | 0 | 2 | 27 | 0.17 | heisenbug | counts | heisenbug | — |
| .ux | 0 | 2 | 27 | 0.17 | heisenbug | counts | heisenbug | — |
| .cmd ⚠ counts said heisenbug | 6 | 0 | 18 | 0.17 | npe | judge (override) | npe | — |
| .cil | 0 | 0 | 129 | 0.17 | heisenbug | counts | race | — |
| .m4 | 0 | 2 | 26 | 0.17 | heisenbug | counts | race | — |
| .ql | 0 | 3 | 17 | 0.17 | heisenbug | counts | heisenbug | — |
| .nim | 0 | 5 | 9 | 0.16 | race | judge | race | — |
| .nims | 0 | 5 | 9 | 0.16 | heisenbug | judge | heisenbug | — |
| .py ⚠ counts said heisenbug | 1 | 2 | 12 | 0.16 | off-by-one | judge (override) | off-by-one | — |
| .qml | 0 | 1 | 44 | 0.16 | heisenbug | counts | race | — |
| .hb | 0 | 2 | 24 | 0.16 | heisenbug | counts | heisenbug | — |
| .hbs | 0 | 2 | 24 | 0.16 | heisenbug | counts | race | — |
| .rg | 0 | 1 | 42 | 0.16 | heisenbug | counts | heisenbug | — |
| .opal | 0 | 5 | 8 | 0.16 | heisenbug | judge | heisenbug | — |
| .cfm | 0 | 1 | 41 | 0.16 | heisenbug | counts | race | — |
| .proto ⚠ counts said heisenbug | 3 | 0 | 27 | 0.16 | leak | judge (override) | leak | — |
| .agda | 0 | 1 | 40 | 0.16 | heisenbug | counts | race | — |
| .rex | 0 | 2 | 22 | 0.16 | heisenbug | counts | heisenbug | — |
| .pit | 0 | 1 | 39 | 0.16 | heisenbug | counts | heisenbug | — |
| .img ⚠ counts said heisenbug | 1 | 2 | 10 | 0.16 | leak | judge (override) | leak | — |
| .fb | 0 | 1 | 37 | 0.16 | heisenbug | counts | heisenbug | — |
| .fbs | 0 | 1 | 37 | 0.16 | heisenbug | counts | heisenbug | — |
| .mir | 0 | 1 | 37 | 0.16 | heisenbug | counts | heisenbug | — |
| .ampl | 0 | 0 | 99 | 0.16 | heisenbug | counts | heisenbug | — |
| .lpr | 0 | 2 | 20 | 0.16 | heisenbug | counts | heisenbug | — |
| .mud | 0 | 2 | 20 | 0.16 | heisenbug | counts | heisenbug | — |
| .csd | 0 | 1 | 36 | 0.16 | heisenbug | counts | heisenbug | — |
| .jade | 0 | 4 | 9 | 0.16 | heisenbug | judge | heisenbug | — |
| .dfm | 0 | 1 | 35 | 0.16 | heisenbug | counts | race | — |
| .cu | 1 | 0 | 47 | 0.16 | heisenbug | counts | race | — |
| .xslt | 0 | 6 | 5 | 0.15 | leak | judge | leak | — |
| .iss | 0 | 1 | 34 | 0.15 | heisenbug | counts | race | — |
| .cw | 0 | 1 | 34 | 0.15 | heisenbug | counts | heisenbug | — |
| .elm | 0 | 1 | 34 | 0.15 | heisenbug | counts | race | — |
| .m3 | 0 | 1 | 34 | 0.15 | heisenbug | counts | heisenbug | — |
| .pir | 0 | 1 | 34 | 0.15 | heisenbug | counts | heisenbug | — |
| .mg | 0 | 0 | 85 | 0.15 | heisenbug | counts | heisenbug | — |
| ._coffee ⚠ counts said heisenbug | 0 | 2 | 17 | 0.15 | leak | judge (override) | leak | — |
| .shader | 0 | 2 | 17 | 0.15 | heisenbug | counts | heisenbug | — |
| .gml | 0 | 3 | 11 | 0.15 | heisenbug | counts | heisenbug | — |
| .nu | 0 | 0 | 79 | 0.15 | heisenbug | counts | heisenbug | — |
| .pub | 0 | 2 | 16 | 0.15 | heisenbug | counts | race | — |
| .ipa ⚠ counts said heisenbug | 3 | 0 | 19 | 0.15 | leak | judge (override) | leak | — |
| .pcf | 0 | 1 | 28 | 0.15 | heisenbug | counts | heisenbug | — |
| .inc | 0 | 1 | 28 | 0.15 | heisenbug | counts | race | — |
| .wsdl | 0 | 9 | 2 | 0.15 | race | judge | race | — |
| .kt ⚠ counts said heisenbug | 0 | 0 | 75 | 0.15 | leak | judge (override) | leak | — |
| .kts | 0 | 0 | 75 | 0.15 | heisenbug | counts | race | — |
| .parrot | 0 | 2 | 15 | 0.15 | heisenbug | counts | heisenbug | — |
| .mk ⚠ counts said heisenbug | 0 | 1 | 27 | 0.15 | leak | judge (override) | leak | — |
| .sol | 0 | 1 | 27 | 0.15 | heisenbug | counts | race | — |
| .dart ⚠ counts said heisenbug | 0 | 0 | 73 | 0.15 | leak | judge (override) | leak | — |
| .cql | 0 | 1 | 26 | 0.15 | heisenbug | counts | heisenbug | — |
| .por | 2 | 1 | 8 | 0.15 | heisenbug | judge | heisenbug | — |
| .templ | 0 | 0 | 69 | 0.15 | heisenbug | counts | race | — |
| .zs | 0 | 0 | 69 | 0.15 | heisenbug | counts | heisenbug | — |
| .sig | 0 | 1 | 25 | 0.14 | heisenbug | counts | heisenbug | — |
| .lid | 1 | 0 | 33 | 0.14 | heisenbug | counts | heisenbug | — |
| .esd | 0 | 1 | 24 | 0.14 | heisenbug | counts | heisenbug | — |
| .fun | 0 | 1 | 24 | 0.14 | heisenbug | counts | heisenbug | — |
| .mysql | 0 | 1 | 24 | 0.14 | heisenbug | counts | heisenbug | — |
| .ddl | 0 | 2 | 13 | 0.14 | heisenbug | counts | heisenbug | — |
| .msg | 2 | 0 | 21 | 0.14 | heisenbug | counts | heisenbug | — |
| .cnf | 0 | 0 | 64 | 0.14 | heisenbug | counts | race | — |
| .vbs ⚠ counts said heisenbug | 0 | 1 | 23 | 0.14 | npe | judge (override) | npe | — |
| .vb ⚠ counts said heisenbug | 0 | 1 | 23 | 0.14 | leak | judge (override) | leak | — |
| .hy | 0 | 1 | 23 | 0.14 | heisenbug | counts | heisenbug | — |
| .ect | 0 | 2 | 12 | 0.14 | heisenbug | counts | heisenbug | — |
| .wasm ⚠ counts said heisenbug | 0 | 1 | 22 | 0.14 | leak | judge (override) | leak | — |
| .spt | 0 | 1 | 22 | 0.14 | heisenbug | counts | heisenbug | — |
| .gn | 0 | 1 | 22 | 0.14 | heisenbug | counts | heisenbug | — |
| .ks | 0 | 1 | 22 | 0.14 | heisenbug | counts | heisenbug | — |
| .hs ⚠ counts said heisenbug | 0 | 0 | 60 | 0.14 | leak | judge (override) | leak | — |
| .mrc | 0 | 0 | 58 | 0.14 | heisenbug | counts | heisenbug | — |
| .sage | 0 | 0 | 57 | 0.14 | heisenbug | counts | heisenbug | — |
| .ccd | 1 | 0 | 28 | 0.14 | heisenbug | counts | heisenbug | — |
| .csl | 0 | 0 | 56 | 0.14 | heisenbug | counts | heisenbug | — |
| .etl | 0 | 2 | 11 | 0.14 | heisenbug | counts | heisenbug | — |
| .soy | 0 | 2 | 11 | 0.14 | heisenbug | counts | heisenbug | — |
| .msd | 0 | 0 | 55 | 0.14 | heisenbug | counts | heisenbug | — |
| .wl | 0 | 0 | 54 | 0.14 | heisenbug | counts | heisenbug | — |
| .wls | 0 | 0 | 54 | 0.14 | heisenbug | counts | heisenbug | — |
| .pb | 0 | 0 | 54 | 0.14 | heisenbug | counts | heisenbug | — |
| .pie | 0 | 0 | 54 | 0.14 | heisenbug | counts | heisenbug | — |
| .asl | 1 | 0 | 26 | 0.14 | heisenbug | counts | race | — |
| .psc | 1 | 0 | 26 | 0.14 | heisenbug | counts | heisenbug | — |
| .mlir | 0 | 0 | 50 | 0.13 | heisenbug | counts | heisenbug | — |
| .alg | 0 | 1 | 18 | 0.13 | heisenbug | counts | heisenbug | — |
| .edn | 0 | 3 | 6 | 0.13 | heisenbug | judge | heisenbug | — |
| .rdp | 0 | 1 | 17 | 0.13 | heisenbug | counts | race | — |
| .fx | 0 | 2 | 9 | 0.13 | heisenbug | judge | heisenbug | — |
| .xs | 0 | 2 | 9 | 0.13 | heisenbug | judge | heisenbug | — |
| .scr ⚠ counts said heisenbug | 0 | 0 | 46 | 0.13 | leak | judge (override) | leak | — |
| .d2 | 0 | 1 | 16 | 0.13 | heisenbug | counts | heisenbug | — |
| .oz | 0 | 1 | 16 | 0.13 | heisenbug | counts | heisenbug | — |
| .props | 0 | 1 | 16 | 0.13 | heisenbug | counts | heisenbug | — |
| .urdf | 0 | 1 | 16 | 0.13 | heisenbug | counts | race | — |
| .ipf | 0 | 1 | 15 | 0.13 | heisenbug | counts | heisenbug | — |
| .qs | 0 | 1 | 15 | 0.13 | heisenbug | counts | heisenbug | — |
| .cobol | 0 | 3 | 5 | 0.13 | heisenbug | judge | heisenbug | — |
| .aug | 0 | 0 | 41 | 0.13 | heisenbug | counts | heisenbug | — |
| .rq | 0 | 0 | 41 | 0.13 | heisenbug | counts | heisenbug | — |
| .asy | 1 | 0 | 20 | 0.13 | heisenbug | counts | heisenbug | — |
| .tsx | 6 | 0 | 5 | 0.13 | npe | judge | npe | — |
| .latte | 0 | 1 | 14 | 0.13 | heisenbug | counts | heisenbug | — |
| .stan | 0 | 1 | 14 | 0.13 | heisenbug | counts | heisenbug | — |
| .tlb | 3 | 0 | 9 | 0.13 | heisenbug | judge | heisenbug | — |
| .nss | 1 | 0 | 18 | 0.12 | heisenbug | counts | heisenbug | — |
| .obj ⚠ counts said heisenbug | 0 | 1 | 13 | 0.12 | leak | judge (override) | leak | — |
| .ak | 0 | 1 | 13 | 0.12 | heisenbug | counts | heisenbug | — |
| .lsf | 0 | 1 | 13 | 0.12 | heisenbug | counts | heisenbug | — |
| .cdc | 0 | 0 | 36 | 0.12 | heisenbug | counts | heisenbug | — |
| .eh | 0 | 0 | 36 | 0.12 | heisenbug | counts | heisenbug | — |
| .thor | 0 | 0 | 36 | 0.12 | heisenbug | counts | heisenbug | — |
| .numpy | 0 | 0 | 36 | 0.12 | heisenbug | counts | heisenbug | — |
| .blade | 0 | 0 | 35 | 0.12 | heisenbug | counts | heisenbug | — |
| .brs | 0 | 0 | 35 | 0.12 | heisenbug | counts | heisenbug | — |
| .ur | 0 | 0 | 35 | 0.12 | heisenbug | counts | heisenbug | — |
| .urs | 0 | 0 | 35 | 0.12 | heisenbug | counts | heisenbug | — |
| .z3 | 0 | 0 | 35 | 0.12 | heisenbug | counts | heisenbug | — |
| .dlm | 0 | 0 | 34 | 0.12 | heisenbug | counts | heisenbug | — |
| .spc | 0 | 0 | 34 | 0.12 | heisenbug | counts | heisenbug | — |
| .cypher | 0 | 1 | 12 | 0.12 | heisenbug | counts | heisenbug | — |
| .mao | 0 | 1 | 12 | 0.12 | heisenbug | counts | heisenbug | — |
| .monkey | 0 | 1 | 12 | 0.12 | heisenbug | counts | heisenbug | — |
| .pig | 0 | 1 | 12 | 0.12 | heisenbug | counts | heisenbug | — |
| .razor | 0 | 1 | 12 | 0.12 | heisenbug | counts | race | — |
| .volt | 0 | 1 | 12 | 0.12 | heisenbug | counts | heisenbug | — |
| .m2 | 0 | 0 | 33 | 0.12 | heisenbug | counts | heisenbug | — |
| .fsi | 0 | 0 | 32 | 0.12 | heisenbug | counts | heisenbug | — |
| .iml | 0 | 0 | 32 | 0.12 | heisenbug | counts | heisenbug | — |
| .scd | 0 | 0 | 32 | 0.12 | heisenbug | counts | heisenbug | — |
| .tpp | 0 | 0 | 32 | 0.12 | heisenbug | counts | race | — |
| .rpm ⚠ counts said heisenbug | 0 | 0 | 31 | 0.12 | leak | judge (override) | leak | — |
| .pdb | 0 | 1 | 11 | 0.12 | heisenbug | counts | race | — |
| .cgi ⚠ counts said heisenbug | 0 | 1 | 11 | 0.12 | leak | judge (override) | leak | — |
| .pact | 0 | 1 | 11 | 0.12 | heisenbug | counts | heisenbug | — |
| .tres | 0 | 1 | 11 | 0.12 | heisenbug | counts | race | — |
| .sed | 0 | 0 | 30 | 0.12 | heisenbug | counts | race | — |
| .yaml ⚠ counts said heisenbug | 0 | 0 | 30 | 0.12 | npe | judge (override) | npe | — |
| .hrl | 0 | 0 | 30 | 0.12 | heisenbug | counts | heisenbug | — |
| .ik | 0 | 0 | 30 | 0.12 | heisenbug | counts | heisenbug | — |
| .tac | 0 | 0 | 30 | 0.12 | heisenbug | counts | heisenbug | — |
| .viper | 0 | 0 | 30 | 0.12 | heisenbug | counts | heisenbug | — |
| .eb | 0 | 0 | 29 | 0.12 | heisenbug | counts | heisenbug | — |
| .moo | 0 | 0 | 29 | 0.12 | heisenbug | counts | heisenbug | — |
| .pgm | 0 | 0 | 29 | 0.12 | heisenbug | counts | heisenbug | — |
| .conf | 2 | 0 | 9 | 0.12 | npe | judge | npe | — |
| .ncl | 0 | 1 | 10 | 0.12 | heisenbug | counts | heisenbug | — |
| .ron | 0 | 1 | 10 | 0.12 | heisenbug | counts | heisenbug | — |
| .sld | 0 | 1 | 10 | 0.12 | heisenbug | counts | heisenbug | — |
| .toc | 0 | 1 | 10 | 0.12 | heisenbug | counts | race | — |
| .xi | 0 | 1 | 10 | 0.12 | heisenbug | counts | heisenbug | — |
| .dat ⚠ counts said heisenbug | 0 | 0 | 28 | 0.12 | npe | judge (override) | npe | — |
| .dats | 0 | 0 | 28 | 0.12 | heisenbug | counts | heisenbug | — |
| .kid | 0 | 0 | 28 | 0.12 | heisenbug | counts | heisenbug | — |
| .pml | 0 | 0 | 28 | 0.12 | heisenbug | counts | heisenbug | — |
| .fy | 0 | 2 | 5 | 0.11 | heisenbug | judge | heisenbug | — |
| .slang | 0 | 2 | 5 | 0.11 | heisenbug | judge | heisenbug | — |
| .f4 | 0 | 3 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| .tpb | 0 | 3 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| .vue | 0 | 3 | 3 | 0.11 | npe | judge | npe | — |
| .dcl | 0 | 0 | 27 | 0.11 | heisenbug | counts | heisenbug | — |
| .pri | 1 | 0 | 13 | 0.11 | heisenbug | counts | heisenbug | — |
| .ccp | 0 | 0 | 26 | 0.11 | heisenbug | counts | heisenbug | — |
| .gsp | 0 | 0 | 26 | 0.11 | heisenbug | counts | heisenbug | — |
| .isl | 0 | 0 | 26 | 0.11 | heisenbug | counts | heisenbug | — |
| .mint | 0 | 0 | 25 | 0.11 | heisenbug | counts | heisenbug | — |
| .cpl | 0 | 0 | 24 | 0.11 | heisenbug | counts | race | — |
| .hh | 0 | 0 | 24 | 0.11 | heisenbug | counts | race | — |
| .adp | 0 | 0 | 24 | 0.11 | heisenbug | counts | heisenbug | — |
| .ijs | 0 | 0 | 24 | 0.11 | heisenbug | counts | heisenbug | — |
| .tea | 0 | 0 | 23 | 0.11 | heisenbug | counts | heisenbug | — |
| .verse | 0 | 0 | 23 | 0.11 | heisenbug | counts | heisenbug | — |
| .vim ⚠ counts said heisenbug | 0 | 0 | 23 | 0.11 | leak | judge (override) | leak | — |
| .nlm | 0 | 1 | 8 | 0.11 | heisenbug | judge | heisenbug | — |
| .bash | 0 | 1 | 8 | 0.11 | leak | judge | leak | — |
| .edc | 0 | 1 | 8 | 0.11 | heisenbug | judge | heisenbug | — |
| .nsi | 0 | 1 | 8 | 0.11 | race | judge | race | — |
| .cmp | 0 | 0 | 22 | 0.11 | heisenbug | counts | heisenbug | — |
| .geom | 0 | 0 | 22 | 0.11 | heisenbug | counts | heisenbug | — |
| .regex | 0 | 0 | 22 | 0.11 | heisenbug | counts | heisenbug | — |
| .ru | 0 | 0 | 22 | 0.11 | heisenbug | counts | heisenbug | — |
| .dmp ⚠ counts said heisenbug | 0 | 0 | 21 | 0.11 | leak | judge (override) | leak | — |
| .gsc | 0 | 0 | 21 | 0.11 | heisenbug | counts | heisenbug | — |
| .ecr | 1 | 0 | 10 | 0.11 | heisenbug | counts | heisenbug | — |
| .ecl | 0 | 1 | 7 | 0.10 | heisenbug | judge | heisenbug | — |
| .tml | 0 | 1 | 7 | 0.10 | heisenbug | judge | heisenbug | — |
| .x10 | 0 | 1 | 7 | 0.10 | heisenbug | judge | heisenbug | — |
| .wisp | 0 | 3 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| .storyboard | 0 | 0 | 20 | 0.10 | heisenbug | counts | race | — |
| .orc | 2 | 0 | 6 | 0.10 | heisenbug | judge | heisenbug | — |
| .evt | 0 | 0 | 19 | 0.10 | heisenbug | counts | heisenbug | — |
| .ipp | 0 | 0 | 19 | 0.10 | heisenbug | counts | heisenbug | — |
| .lol | 0 | 0 | 19 | 0.10 | heisenbug | counts | heisenbug | — |
| .mcr | 0 | 0 | 19 | 0.10 | heisenbug | counts | heisenbug | — |
| .tofu | 0 | 0 | 19 | 0.10 | heisenbug | counts | heisenbug | — |
| .daa | 0 | 0 | 19 | 0.10 | heisenbug | counts | heisenbug | — |
| .fea | 0 | 0 | 19 | 0.10 | heisenbug | counts | heisenbug | — |
| .dba | 0 | 0 | 18 | 0.10 | heisenbug | counts | heisenbug | — |
| .cake | 0 | 0 | 18 | 0.10 | heisenbug | counts | heisenbug | — |
| .dpr | 0 | 0 | 18 | 0.10 | heisenbug | counts | heisenbug | — |
| .gql | 0 | 0 | 18 | 0.10 | heisenbug | counts | heisenbug | — |
| .r3 | 0 | 0 | 18 | 0.10 | heisenbug | counts | heisenbug | — |
| .sdc | 0 | 0 | 18 | 0.10 | heisenbug | counts | heisenbug | — |
| .sra | 0 | 0 | 18 | 0.10 | heisenbug | counts | heisenbug | — |
| .fql | 0 | 2 | 3 | 0.10 | heisenbug | judge | heisenbug | — |
| .vbx | 0 | 2 | 3 | 0.10 | heisenbug | judge | heisenbug | — |
| .cedar | 0 | 1 | 6 | 0.10 | heisenbug | judge | heisenbug | — |
| .perl | 0 | 1 | 6 | 0.10 | heisenbug | judge | heisenbug | — |
| .yap | 0 | 1 | 6 | 0.10 | heisenbug | judge | heisenbug | — |
| .xm | 0 | 1 | 6 | 0.10 | heisenbug | judge | heisenbug | — |
| .msu | 0 | 0 | 17 | 0.10 | heisenbug | counts | race | — |
| .gst | 0 | 0 | 17 | 0.10 | heisenbug | counts | heisenbug | — |
| .mjs | 0 | 0 | 17 | 0.10 | heisenbug | counts | race | — |
| .prw | 0 | 0 | 17 | 0.10 | heisenbug | counts | heisenbug | — |
| .sma | 0 | 0 | 17 | 0.10 | heisenbug | counts | heisenbug | — |
| .tst | 0 | 0 | 17 | 0.10 | heisenbug | counts | heisenbug | — |
| .gdb | 1 | 0 | 8 | 0.10 | heisenbug | judge | heisenbug | — |
| .sk | 0 | 0 | 16 | 0.10 | heisenbug | counts | heisenbug | — |
| .agc | 0 | 0 | 15 | 0.09 | bitflip | pin | heisenbug | — |
| .lhs | 0 | 0 | 15 | 0.09 | heisenbug | counts | heisenbug | — |
| .pks | 0 | 0 | 15 | 0.09 | heisenbug | counts | heisenbug | — |
| .rsc | 0 | 0 | 15 | 0.09 | heisenbug | counts | heisenbug | — |
| .sce | 0 | 0 | 15 | 0.09 | heisenbug | counts | heisenbug | — |
| .uno | 0 | 0 | 15 | 0.09 | heisenbug | counts | heisenbug | — |
| .sick | 0 | 0 | 15 | 0.09 | heisenbug | counts | heisenbug | — |
| .jar | 0 | 1 | 5 | 0.09 | npe | judge | npe | — |
| .db2 | 0 | 1 | 5 | 0.09 | heisenbug | judge | heisenbug | — |
| .ned | 0 | 1 | 5 | 0.09 | heisenbug | judge | heisenbug | — |
| .ny | 0 | 1 | 5 | 0.09 | heisenbug | judge | heisenbug | — |
| .upc | 0 | 1 | 5 | 0.09 | heisenbug | judge | heisenbug | — |
| .pkg | 1 | 0 | 7 | 0.09 | leak | judge | leak | — |
| .asn | 1 | 0 | 7 | 0.09 | heisenbug | judge | heisenbug | — |
| .tlv | 2 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| .hcl | 0 | 0 | 14 | 0.09 | heisenbug | counts | race | — |
| .idc | 0 | 0 | 14 | 0.09 | heisenbug | counts | heisenbug | — |
| .vba | 0 | 2 | 2 | 0.09 | leak | judge | leak | — |
| .xsl | 0 | 2 | 2 | 0.09 | leak | judge | leak | — |
| .jte | 0 | 3 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| .chem | 0 | 0 | 13 | 0.09 | heisenbug | counts | heisenbug | — |
| .env ⚠ counts said heisenbug | 0 | 0 | 13 | 0.09 | leak | judge (override) | leak | — |
| .fst | 0 | 0 | 13 | 0.09 | heisenbug | counts | heisenbug | — |
| .nut | 0 | 0 | 13 | 0.09 | heisenbug | counts | heisenbug | — |
| .pep | 0 | 0 | 13 | 0.09 | heisenbug | counts | heisenbug | — |
| .snip | 0 | 0 | 13 | 0.09 | heisenbug | counts | heisenbug | — |
| .xrl | 0 | 1 | 4 | 0.09 | heisenbug | judge | heisenbug | — |
| .vmx | 4 | 1 | 0 | 0.09 | race | judge | race | — |
| .adf | 0 | 0 | 12 | 0.09 | heisenbug | counts | race | — |
| .bst | 0 | 0 | 12 | 0.09 | heisenbug | counts | heisenbug | — |
| .ctp | 0 | 0 | 12 | 0.09 | heisenbug | counts | heisenbug | — |
| .lex | 0 | 0 | 12 | 0.09 | heisenbug | counts | heisenbug | — |
| .mll | 0 | 0 | 12 | 0.09 | heisenbug | counts | heisenbug | — |
| .pbt | 0 | 0 | 12 | 0.09 | heisenbug | counts | heisenbug | — |
| .scenic | 0 | 0 | 12 | 0.09 | heisenbug | counts | heisenbug | — |
| .tla | 0 | 0 | 12 | 0.09 | heisenbug | counts | race | — |
| .xc | 0 | 0 | 12 | 0.09 | heisenbug | counts | heisenbug | — |
| .mdf | 0 | 0 | 12 | 0.09 | heisenbug | counts | race | — |
| .cbt | 0 | 0 | 11 | 0.08 | heisenbug | counts | heisenbug | — |
| .cnc | 0 | 0 | 11 | 0.08 | heisenbug | counts | heisenbug | — |
| .gdns | 0 | 0 | 11 | 0.08 | heisenbug | counts | heisenbug | — |
| .nse | 0 | 0 | 11 | 0.08 | heisenbug | counts | heisenbug | — |
| .ooc | 0 | 0 | 11 | 0.08 | heisenbug | counts | heisenbug | — |
| .qbs | 0 | 0 | 11 | 0.08 | heisenbug | counts | heisenbug | — |
| .riot | 0 | 0 | 11 | 0.08 | heisenbug | counts | heisenbug | — |
| .sco | 0 | 0 | 11 | 0.08 | heisenbug | counts | heisenbug | — |
| .tpl ⚠ counts said heisenbug | 0 | 0 | 11 | 0.08 | leak | judge (override) | leak | — |
| .dax | 2 | 0 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| .swm | 0 | 0 | 10 | 0.08 | heisenbug | counts | heisenbug | — |
| .nsp | 0 | 0 | 10 | 0.08 | heisenbug | counts | heisenbug | — |
| .wsc | 0 | 0 | 10 | 0.08 | heisenbug | counts | heisenbug | — |
| .nomad | 0 | 0 | 10 | 0.08 | heisenbug | counts | heisenbug | — |
| .opa | 0 | 0 | 10 | 0.08 | heisenbug | counts | heisenbug | — |
| .prg | 0 | 0 | 10 | 0.08 | heisenbug | counts | race | — |
| .tcc | 0 | 0 | 10 | 0.08 | heisenbug | counts | heisenbug | — |
| .vh | 0 | 0 | 10 | 0.08 | heisenbug | counts | race | — |
| .vhs | 0 | 0 | 10 | 0.08 | heisenbug | counts | heisenbug | — |
| .cci | 0 | 0 | 10 | 0.08 | heisenbug | counts | heisenbug | — |
| .dvc | 0 | 0 | 10 | 0.08 | heisenbug | counts | heisenbug | — |
| .frg | 0 | 1 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| .gni | 0 | 1 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| .graphql | 0 | 1 | 3 | 0.08 | race | judge | race | — |
| .graphqls | 0 | 1 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| .lsl | 0 | 1 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| .opy | 0 | 1 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| .vhf | 0 | 1 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| .dmg | 0 | 0 | 9 | 0.08 | npe | judge | npe | — |
| .mui | 0 | 0 | 9 | 0.08 | heisenbug | judge | heisenbug | — |
| .pli | 0 | 0 | 9 | 0.08 | heisenbug | judge | heisenbug | — |
| .blp | 0 | 0 | 9 | 0.08 | heisenbug | judge | heisenbug | — |
| .bsl | 0 | 0 | 9 | 0.08 | heisenbug | judge | heisenbug | — |
| .frm | 0 | 0 | 9 | 0.08 | race | judge | race | — |
| .hsc | 0 | 0 | 9 | 0.08 | heisenbug | judge | heisenbug | — |
| .prefs | 0 | 0 | 9 | 0.08 | heisenbug | judge | heisenbug | — |
| .sml | 0 | 0 | 9 | 0.08 | heisenbug | judge | heisenbug | — |
| .ora | 0 | 0 | 9 | 0.08 | race | judge | race | — |
| .pyo | 0 | 2 | 1 | 0.08 | race | judge | race | — |
| .xpl | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| .dll | 0 | 0 | 8 | 0.08 | off-by-one | judge | off-by-one | — |
| .apk | 0 | 0 | 8 | 0.08 | npe | judge | npe | — |
| .pif | 0 | 0 | 8 | 0.08 | race | judge | race | — |
| .erl | 0 | 0 | 8 | 0.08 | race | judge | race | — |
| .ado | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .arr | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .ash | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .ftl | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .idr | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .ispc | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .ivy | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .ligo | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .nginx | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .ox | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .pmod | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .proj | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .shen | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .sj | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .sjs | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .swig | 0 | 0 | 8 | 0.08 | heisenbug | judge | heisenbug | — |
| .vert | 0 | 0 | 8 | 0.08 | race | judge | race | — |
| .dbg | 2 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| .frag | 2 | 0 | 2 | 0.07 | race | judge | race | — |
| .vfd | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .tmp | 0 | 0 | 7 | 0.07 | npe | judge | npe | — |
| .prc | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .mex | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .zig | 0 | 0 | 7 | 0.07 | leak | judge | leak | — |
| .adb | 0 | 0 | 7 | 0.07 | race | judge | race | — |
| .bro | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .cfc | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .doh | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .gv | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .hic | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .krl | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .njs | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .pck | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .slurm | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .veo | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .yy | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .ftn | 0 | 0 | 7 | 0.07 | heisenbug | judge | heisenbug | — |
| .xex | 0 | 1 | 2 | 0.07 | race | judge | race | — |
| .bicep | 0 | 1 | 2 | 0.07 | race | judge | race | — |
| .xql | 0 | 1 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| .yacc | 0 | 1 | 2 | 0.07 | race | judge | race | — |
| .deb | 1 | 0 | 3 | 0.07 | leak | judge | leak | — |
| .efi | 1 | 0 | 3 | 0.07 | race | judge | race | — |
| .swp | 1 | 0 | 3 | 0.07 | leak | judge | leak | — |
| .xq | 0 | 3 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| .cbl | 0 | 0 | 6 | 0.07 | race | judge | race | — |
| .hta | 0 | 0 | 6 | 0.07 | race | judge | race | — |
| .cj | 0 | 0 | 6 | 0.07 | heisenbug | judge | heisenbug | — |
| .cjs | 0 | 0 | 6 | 0.07 | race | judge | race | — |
| .dockerfile | 0 | 0 | 6 | 0.07 | race | judge | race | — |
| .fpp | 0 | 0 | 6 | 0.07 | heisenbug | judge | heisenbug | — |
| .glf | 0 | 0 | 6 | 0.07 | heisenbug | judge | heisenbug | — |
| .god | 0 | 0 | 6 | 0.07 | heisenbug | judge | heisenbug | — |
| .lfe | 0 | 0 | 6 | 0.07 | heisenbug | judge | heisenbug | — |
| .scad | 0 | 0 | 6 | 0.07 | heisenbug | judge | heisenbug | — |
| .vcl | 0 | 0 | 6 | 0.07 | race | judge | race | — |
| .vto | 0 | 0 | 6 | 0.07 | heisenbug | judge | heisenbug | — |
| .vhd | 0 | 0 | 5 | 0.06 | leak | judge | leak | — |
| .cso | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .godot | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .bal | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .bison | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .djs | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .i3 | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .jai | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .lgt | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .mustache | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .nsh | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .odin | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .plt | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .raml | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .sbt | 0 | 0 | 5 | 0.06 | race | judge | race | — |
| .vtl | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .wat | 0 | 0 | 5 | 0.06 | race | judge | race | — |
| .wsf | 0 | 0 | 5 | 0.06 | race | judge | race | — |
| .wxs | 0 | 0 | 5 | 0.06 | race | judge | race | — |
| .klc | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .mlx | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .pbl | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .hdi | 0 | 0 | 5 | 0.06 | heisenbug | judge | heisenbug | — |
| .makefile | 1 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| .cmake | 0 | 1 | 1 | 0.06 | leak | judge | leak | — |
| .ini | 0 | 0 | 4 | 0.05 | npe | judge | npe | — |
| .wim | 0 | 0 | 4 | 0.05 | race | judge | race | — |
| .sno | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .astro | 0 | 0 | 4 | 0.05 | race | judge | race | — |
| .bpl | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .cwl | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .dylan | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .gco | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .groovy | 0 | 0 | 4 | 0.05 | race | judge | race | — |
| .iol | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .mbt | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .purs | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .rake | 0 | 0 | 4 | 0.05 | race | judge | race | — |
| .rbi | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .tact | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .vht | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .zed | 0 | 0 | 4 | 0.05 | heisenbug | judge | heisenbug | — |
| .hpp | 0 | 0 | 3 | 0.05 | leak | judge | leak | — |
| .vdi | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| .elc | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| .jsp | 0 | 0 | 3 | 0.05 | leak | judge | leak | — |
| .aj | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| .erb | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| .fnc | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .gleam | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .goose | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .hhi | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .inl | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| .jsm | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .kdl | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .kk | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .ktm | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .linq | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .nbp | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .nimble | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .pike | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .pkb | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .pug | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| .rei | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .talon | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .trg | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .twig | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| .vdf | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| .vw | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .wlt | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .xsd | 0 | 0 | 3 | 0.05 | leak | judge | leak | — |
| .zeek | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .ebd | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .ump | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| .intr | 1 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| .drv | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| .g4 | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .nro | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .rkt | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| .swg | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .adml | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| .boo | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .clar | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .cob | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| .csh | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| .cy | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .decls | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .dwl | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .ebnf | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .fppi | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .frt | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .fsx | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .fut | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .gno | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .grt | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .ino | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| .j2 | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| .jake | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .mako | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .mata | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .mch | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .mli | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .mtml | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .mumps | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .ninja | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| .nit | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .p6 | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .pasm | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .praat | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .pyp | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .reb | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .rego | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .resi | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .rsh | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .scpt | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| .sru | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .srv | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .svh | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .vrx | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .webapp | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .zap | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .zsh | 0 | 0 | 2 | 0.04 | leak | judge | leak | — |
| .plantuml | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| .yml | 2 | 0 | 0 | 0.04 | npe | judge | npe | — |
| .4gl | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| .abnf | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| .avsc | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| .gmx | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| .jinja | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| .lnk | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| .qcow2 | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .bak | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| .toml | 0 | 0 | 1 | 0.02 | npe | judge | npe | — |
| .f90 | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .fth | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .ovl | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .oxt | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .spv | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .vsix | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .4dm | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .6pm | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .aidl | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .bmx | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .bsv | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .cabal | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .cbx | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .clj | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .cljs | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .clle | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .cscfg | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .cxx | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .cyp | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .dyl | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .eld | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .f03 | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .f77 | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .f95 | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .flix | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .gaml | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .gcode | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .gjs | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .golo | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .gradle | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| .gsh | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .haml | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .hlsl | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .hqf | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .hx | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .imba | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .ipynb | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| .jss | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .jsx | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| .kak | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .kql | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .lark | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .lidr | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .lobster | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .logtalk | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .marko | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .mmk | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .mojo | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .muf | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .mxt | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .nasm | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .nimrod | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .nqp | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .pm6 | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .prawn | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .pxi | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .pyt | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .rabl | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .rpy | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .rviz | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .scxml | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .sqf | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .srdf | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .ssjs | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .thrift | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .thy | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .toit | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .tscn | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .uplc | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .vala | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .vapi | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .vy | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .wxl | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .xul | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .yara | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .zpl | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .dtx | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .sty | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| .dpatch | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .tmac | 0 | 0 | 1 | 0.02 | heisenbug | judge | heisenbug | — |
| .cirru | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| .pl1 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| .vhost | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| .xtend | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| .dylib ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .vmdk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .plist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .ocx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .qcow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .kext ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .pyc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| .pyd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .php3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .php4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ps1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| .psm1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .ksh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .awk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| .ahk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| .msix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .appimage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| .vhdx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .adz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mdmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .3dsx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .3gx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .asax ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .ascx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .ashx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .aspx ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| .c32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cpy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .csproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| .es6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .evtx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .gm9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jnlp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .msstyles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .nrx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rexx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .s7i ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sd7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .svelte ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .vbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vbox-extpack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vbproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .wuhb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .4DForm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .4DProject ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .6pl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .8xp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .JSON-tmLanguage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .a51 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .abap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .admx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .ah1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ah2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ahkl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .aleo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .angelscript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .apacheconf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .applescript ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .asddls ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .asmx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .asn1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .au3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .auk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .avdl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .avsi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .axaml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .axd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .axml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .baml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .bbappend ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .bbclass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .bbx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .bdy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .befunge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .bicepparam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .bqn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .bru ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .bzl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .caddyfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cairo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .capnp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ccproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ccxml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ceylon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cfml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cginc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .chpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .circom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cjsx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cl2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .clixml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cljc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cljscm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cljx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .clw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cocci ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .code-workspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .containerfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cppm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .csdef ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cshtml ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .cson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .csx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cuh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .cylc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .depproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .dfy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .dhall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .dotsettings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .druby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .duby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .dyalog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .dzn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ebuild ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .eclass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .eclxml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .edgeql ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ejs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .eliom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .eliomi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .elv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .emberscript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .epj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .escript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .esdl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .f08 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .fancypack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .fcgi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .fnl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .fsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .fshader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .fsproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .fsti ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ftlh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .fxh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .fxml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gawk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gdnlib ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gdshader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gdshaderinc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gemspec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .glade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .glsl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .glslf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .glslv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gnuplot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gohtml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gotmpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .grxml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gshader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gsx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gtpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gvy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gyp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gypi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .handlebars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .heex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hexpat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hlean ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hlsli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hocon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hql ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hs-boot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hujson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hurl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hxml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hxsl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hxx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hzp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .i7x ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ihlp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ijm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ixx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .janet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jav ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jbuilder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jcl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .jelly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jflex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jinja2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jison ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jisonlex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jq ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jsb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jscad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jsfl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jslib ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .json5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .jsonc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .jsonnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jspre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jsproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .kerml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .kojo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ksy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .lagda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .langium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .lasso8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .lasso9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .leex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .libsonnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .liq ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .litcoffee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .livecodescript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .livemd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .lkml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .lookml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .lslp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .luau ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .lvclass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .lvlib ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .lvproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .matah ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mawk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .maxhelp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .maxpat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .maxproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mcfunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mcmeta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .metta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .minid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mirah ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mjml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mkfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ml4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mligo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .monkey2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mq4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mq5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mqh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mspec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mxml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .myt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mzn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .nasl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .natvis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .nawk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ndproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .nearley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .nginxconf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .nix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .njk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .nlogo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .nproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .nuspec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ob2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .omgrofl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .overpassql ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .oxh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .oxo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .p6l ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .p6m ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .p8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pacscript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pbi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pbtxt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pd_lua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .peggy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pegjs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pgsql ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .php5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .phpt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .phtml ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .pkgproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pkl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pl6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .plb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .plsql ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pluginspec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .plx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .podsl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .podspec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pogo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pony ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pprx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ps1xml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .psc1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .psd1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .psgi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pubxml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pwn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pxd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .py3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pyde ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pyi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .pyw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .pyx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .qasm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .qll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .qnt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .raku ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rakumod ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rascript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rbbas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rbfrm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rbmnu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rbres ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rbtbar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rbuild ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rbuistate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rbw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rbx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rbxmx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rbxs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rchit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rebol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .religo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .resx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .rhai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rhtml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rktd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rktl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rmiss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rnh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rockspec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rpgle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .rsx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sagews ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sbatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .scaml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sexp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sfproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .shproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .slint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sln ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| .slnlaunch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .slnx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .smali ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .smithy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .smk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .smt2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .snakefile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sqlrpgle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .srw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .stTheme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ston ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-build ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-color-scheme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-commands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-completions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-keymap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-macro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-menu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-mousemap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-settings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-snippet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-syntax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-theme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime-workspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime_metrics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sublime_session ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .surql ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .tcsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| .tesc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .tese ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .textproto ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .tfstate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| .tftpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .tfvars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .tmCommand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .tmLanguage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .tmPreferences ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .tmSnippet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .tmTheme ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .tmdl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .tmpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| .tmux ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .tolk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .tsrx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .txl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .txtpb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .txx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .udo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vcxproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .veryl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vhw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vim9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .viw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vmb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vpy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vshader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vsixmanifest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vssettings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vstemplate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vxml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .watchr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .wdl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .webidl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .webmanifest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .weechatlog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .wesl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .wgsl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .whiley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .wixproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .wlk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .wlua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .wren ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .wsb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .wsgi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .wxi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .x68 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xacro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xaml ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| .xdc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xib ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .xojo_code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xojo_menu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xojo_report ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xojo_script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xojo_toolbar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xojo_window ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xproc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xpy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xqm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xqy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xsjs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xsjslib ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xsp-config ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xspec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .xzap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .yar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .yasnippet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .yrl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .yul ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .yyp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .zcml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .zep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .zon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .zil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .zimpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .zmodel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .zmpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .zsh-theme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .gmez ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .jbeam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mcaddon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mcpack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .spz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .v64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vmcx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vsto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .zrx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .sparseimage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .hprof ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| .lbx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mkii ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mkiv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mkvi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .pytb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .reek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .scrbl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .svx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .OutJob ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .PrjPCB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .darcspatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .iuml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .lektorproject ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mdpolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .mermaid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .meta4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .numpyw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .numsc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .puml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .vbhtml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .yaml-tmlanguage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): .exe (counts said leak, now off-by-one), .bat (counts said heisenbug, now off-by-one), .msi (counts said heisenbug, now off-by-one), .iso (counts said leak, now off-by-one), .sys (counts said heisenbug, now npe), .sh (counts said heisenbug, now off-by-one), .py (counts said heisenbug, now off-by-one), .rpm (counts said heisenbug, now leak), .cfg (counts said race, now npe), .obj (counts said heisenbug, now leak), .a (counts said off-by-one, now race), .wasm (counts said heisenbug, now leak), .scr (counts said heisenbug, now leak), .cpp (counts said heisenbug, now npe), .java (counts said leak, now off-by-one), .js (counts said race, now off-by-one), .rs (counts said race, now npe), .asm (counts said race, now npe), .ts (counts said race, now npe), .php (counts said race, now npe), .swift (counts said heisenbug, now leak), .kt (counts said heisenbug, now leak), .lua (counts said heisenbug, now leak), .cmd (counts said heisenbug, now npe), .vbs (counts said heisenbug, now npe), .rb (counts said heisenbug, now npe), .ipa (counts said heisenbug, now leak), .img (counts said heisenbug, now leak), .inf (counts said heisenbug, now leak), .reg (counts said heisenbug, now leak), .dat (counts said heisenbug, now npe), .dmp (counts said heisenbug, now leak), .json (counts said race, now off-by-one), .yaml (counts said heisenbug, now npe), .bas (counts said heisenbug, now leak), .compiled (counts said leak, now heisenbug), .dart (counts said heisenbug, now leak), .do (counts said npe, now race), .for (counts said off-by-one, now race), .lisp (counts said heisenbug, now leak), .p (counts said leak, now heisenbug), .pack (counts said leak, now heisenbug), .proto (counts said heisenbug, now leak), .run (counts said npe, now race), .sps (counts said leak, now heisenbug), .vb (counts said heisenbug, now leak), .v (counts said npe, now race), .web (counts said npe, now heisenbug), ._coffee (counts said heisenbug, now leak), .action (counts said leak, now heisenbug), .ads (counts said npe, now race), .al (counts said leak, now heisenbug), .als (counts said leak, now heisenbug), .arc (counts said leak, now heisenbug), .as (counts said npe, now race), .axi (counts said leak, now heisenbug), .b (counts said leak, now heisenbug), .be (counts said npe, now heisenbug), .bi (counts said leak, now heisenbug), .builds (counts said npe, now heisenbug), .c++ (counts said npe, now race), .cds (counts said leak, now heisenbug), .cgi (counts said heisenbug, now leak), .click (counts said leak, now heisenbug), .compact (counts said leak, now heisenbug), .container (counts said npe, now heisenbug), .cp (counts said leak, now heisenbug), .cps (counts said leak, now heisenbug), .ct (counts said leak, now heisenbug), .cts (counts said leak, now heisenbug), .d (counts said npe, now race), .das (counts said leak, now heisenbug), .e (counts said npe, now heisenbug), .edge (counts said leak, now heisenbug), .em (counts said leak, now heisenbug), .env (counts said heisenbug, now leak), .ets (counts said leak, now heisenbug), .eye (counts said leak, now heisenbug), .factor (counts said leak, now heisenbug), .feature (counts said npe, now race), .filters (counts said npe, now heisenbug), .flux (counts said leak, now heisenbug), .fp (counts said leak, now heisenbug), .g (counts said npe, now heisenbug), .gap (counts said leak, now heisenbug), .gnu (counts said leak, now heisenbug), .h++ (counts said npe, now heisenbug), .ha (counts said npe, now heisenbug), .hs (counts said heisenbug, now leak), .http (counts said npe, now heisenbug), .i (counts said npe, now race), .ice (counts said leak, now heisenbug), .iced (counts said leak, now heisenbug), .ins (counts said off-by-one, now heisenbug), .io (counts said leak, now heisenbug), .j (counts said leak, now heisenbug), .javascript (counts said leak, now heisenbug), .just (counts said leak, now heisenbug), .k (counts said npe, now heisenbug), .l (counts said leak, now heisenbug), .make (counts said npe, now heisenbug), .mask (counts said leak, now heisenbug), .mc (counts said leak, now heisenbug), .mk (counts said heisenbug, now leak), .mms (counts said leak, now heisenbug), .mount (counts said leak, now heisenbug), .move (counts said leak, now heisenbug), .ms (counts said leak, now heisenbug), .n (counts said npe, now heisenbug), .nas (counts said leak, now heisenbug), .network (counts said npe, now heisenbug), .os (counts said leak, now heisenbug), .pascal (counts said leak, now heisenbug), .pc (counts said leak, now heisenbug), .pde (counts said leak, now heisenbug), .per (counts said leak, now heisenbug), .polar (counts said leak, now heisenbug), .prolog (counts said leak, now heisenbug), .q (counts said leak, now heisenbug), .re (counts said leak, now heisenbug), .red (counts said leak, now heisenbug), .reds (counts said leak, now heisenbug), .resource (counts said npe, now heisenbug), .ring (counts said leak, now heisenbug), .rl (counts said leak, now heisenbug), .robot (counts said npe, now heisenbug), .s (counts said npe, now race), .sats (counts said leak, now heisenbug), .self (counts said npe, now heisenbug), .service (counts said npe, now race), .socket (counts said leak, now heisenbug), .sp (counts said leak, now heisenbug), .star (counts said leak, now heisenbug), .syntax (counts said leak, now heisenbug), .t (counts said npe, now heisenbug), .tag (counts said leak, now heisenbug), .target (counts said npe, now heisenbug), .targets (counts said npe, now heisenbug), .te (counts said leak, now heisenbug), .tf (counts said race, now npe), .tl (counts said leak, now heisenbug), .tool (counts said npe, now heisenbug), .tpl (counts said heisenbug, now leak), .trigger (counts said leak, now heisenbug), .vim (counts said heisenbug, now leak), .w (counts said leak, now heisenbug), .wit (counts said leak, now heisenbug), .x (counts said npe, now heisenbug), .3ds (counts said npe, now race), .mds (counts said leak, now heisenbug), .ma (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 05:14 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/file-extension.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (.agc; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/file-extension.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 1529, pass B kept 1502 of 2785 harvested lines |
| obvious coverage | PASS | 49/49 obvious answers accepted; skipped: .js (its names match 2 different answers); .cpp (its names match 2 different answers); .pl (its names match 2 different answers); .rb (its names match 2 different answers) |
| head recall | PASS | head 73/82 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 125/151 (83%); 1 Inbox-only, 25 added to the Inbox; misses: .msp, .xbe, .gadget, .jse, .vbe, .framework, .bundle, .rlib, .vxd, .war, .appx, .xpi ... (design/recall/file-extension-probe.md) |
| link coverage | WARN | 30/1383 answers have an article (30 found now) (2%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 1383 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 10 | 10 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 30 | 30 |
| Memory leak | 83 | 83 |
| Race condition | 256 | 256 |
| Heisenbug | 1003 | 1003 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 56.

Source gaps (report only, adopting a source is the owner's call): 27 listed answers the bank lacks; 19 proposed sources exist (design/source-audit/file-extension.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: .agc**: other: The Apollo 11 guidance computer source, digitised by the Virtual AGC project and posted to GitHub in 2016, is stored as .agc files with famous comments such as BURN_BABY_BURN--MASTER_IGNITION_ROUTINE.
- **Works on my machine: none**: the sceptic dropped every proposed pick (below)
- Works on my machine, dropped by the sceptic: .bf: Strongest case: .bf is a source-code extension for a joke language, not a program, installer or system file, so it fits the category poorly; Brainfuck's reputation as the joke language is real, but the extension itself has no known reputation as the clever answer to this prompt, and a show-off would more likely type the language name than .bf.

Contenders:

- Bit Flip: .zil: other: Infocom wrote Zork and its other text adventures in ZIL, a MDL-derived language, and the .zil source of those games was published on GitHub in 2019.
- Bit Flip: .hc: oddity: HolyC is the language Terry A. Davis created for TempleOS, an entire operating system he wrote alone and in which HolyC also serves as the shell language.
- Works on my machine: .scr: An insider types it to show they know a screensaver is just an executable, a classic malware disguise.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## file-extension
_Name a file extension for programs, installers or system files (like .exe)_

Works on my machine:
- [ ] .scr
- [ ] .dylib
- [ ] .com
- [ ] .sys
- [ ] .ocx
- [ ] .hta
- [ ] .ps1
- [ ] .asm
- [ ] .bf
- [ ] .toml
- [ ] .xaml
- [ ] .vbs
- [ ] .zig
- [ ] other: 

Bit Flip:
- [ ] .mui
- [ ] .nlm
- [ ] .msstyles
- [ ] .pif
- [ ] .ovl
- [ ] .c32
- [ ] .8xp
- [ ] .cocci
- [ ] .natvis
- [ ] .omgrofl
- [ ] .agc
- [ ] .zil
- [ ] .wsb
- [ ] .vmb
- [ ] .tla
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 2 |
| filter | done | 257 |
| compare | done | 0 |
| escalate | done | 77 |
| merge | done | 35 |
| aliases | done | 230 |
| recall | done | 44 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 12 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 13:18 UTC (Sonnet; its 15 unsure to Opus, which answered 13; precision check 7/10, second sample 7/10; below 90%: every accepted line reviewed (33 more, 5 more flagged); flagged (rejected): Intel HEX (The article confirms a format, but the entry is a format name, which the scope excludes; the valid answer would be an entry named .hex.); .mermaid (Linguist line shows it exists, but it is diagram markup, a document or graphics format rather than a program or config.); .scrbl (Linguist line shows it exists, but it is Racket Scribble documentation markup, a document format.); .svx (Linguist line shows it (mdsvex), but it is a Markdown-based markup document, excluded like .md and .html.); .meta4 (Linguist line and Metalink article: an XML download-description file, not a program, system or configuration file.); .diff (Harvested registry and Wikipedia list lines show it exists, but it is a text change listing fed to patch, not a program, script, installer, system or config file.); .ma (Its established use is Maya ASCII scene, a 3D format that is excluded; the Mathematica use in Linguist is marginal.); .puml (Linguist line shows it exists, but it is PlantUML diagram markup, a diagram/document format.); .vbhtml (Linguist line shows it exists, but it is a Razor web-page template, and web page formats count as documents.); .msg (Established use is the Outlook email message, a document format; the ROS message-definition use in Linguist is secondary.); .mmd (Linguist line shows it exists, but it is Mermaid diagram markup, a diagram/document format rather than a program or system file.))

- Accepted into their suggested tiers as (auto), no source names them (42): .3ds, .fea, .pytb, .reek, .patch, .asc, .dot, .OutJob, .PrjPCB, .darcspatch, .dpatch, .iuml, .mdpolicy, .numpy, .numpyw, .numsc, .plantuml, .xbe, .gadget, .jse, .vbe, .framework, .bundle, .rlib, .vxd, .war, .appx, .xpi, .crx, .flatpak, .aab, .mpkg, .whl, .gem, .nupkg, .ova, .ovf, .nrg, .d64, .toast, .cat, .lock.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/file-extension.md: 13.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
