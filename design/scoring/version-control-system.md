# Scoring: version-control-system (Name a version control system)

56 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 3 (5%) | 3 | 0 |
| leak | 12 (21%) | 12 | 0 |
| race | 5 (9%) | 5 | 0 |
| heisenbug | 35 (62%) | 35 | 0 |

Same tier as today: 56/56 (100%).

## Off-by-one (1)

git 6.2 [32236c 0q 0f 0s]

## Null pointer exception (3)

Subversion 2.9 [4287c 0q 51f 653s], Mercurial 2.4 [2358c 0q 48f 0s], CVS 2.1 [2685c 0q 0f 0s]

## Memory leak (12)

Visual SourceSafe 1.7 [954c 719q 0f 0s], Team Foundation Version Control 1.5 [0c 821q 0f 0s], ClearCase 1.1 [0c 2233q 0f 0s], Unity Version Control 1.1 [0c 231q 1f 0s], StarTeam 1.1 [217c 128q 0f 0s], Distributed Concurrent Versions System 1.0* [150c 914q 0f 0s], AccuRev 0.9 [0c 205q 0f 0s], Sapling 0.8 [0c 0q 4f 7274s], PVCS 0.8 [201c 39q 0f 0s], SourceGear Vault 0.7 [50c 57q 0f 0s], CVSNT 0.7 [104c 33q 1f 0s], SCCS 0.7 [730c 17199q 3f 0s]

## Race condition (5)

Perforce 1.8 [2930c 0q 2f 0s], BitKeeper 1.1 [1982c 7q 7f 0s], Fossil 0.9 [1016c 0q 37f 0s], Surround SCM 0.6 [23c 13q 0f 0s], Jujutsu 0.6 [0c 0q 31f 0s]

## Heisenbug (35)

Bazaar 1.3 [0c 0q 17f 196s], RCS 1.1 [902c 0q 0f 0s], CA Endevor 1.1 [0c 5q 0f 0s], Source Depot 1.0 [0c 7q 0f 0s], DesignSync 0.8 [0c 0q 0f 0s], Rational Synergy 0.8 [0c 0q 0f 0s], ChangeMan 0.8 [0c 0q 0f 0s], PTC Integrity 0.8 [319c 0q 0f 0s], Code Co-op 0.8 [40c 0q 0f 0s], IBM CMVC 0.8 [68c 0q 0f 0s], Dimensions CM 0.7 [110c 0q 0f 0s], SVK 0.7 [0c 0q 0f 0s], CA Harvest Software Change Manager 0.7 [90c 0q 0f 0s], PRCS 0.6 [0c 0q 1f 0s], Panvalet 0.6 [42c 0q 0f 0s], GNU arch 0.6 [180c 0q 1f 0s], Monotone 0.5 [273c 0q 11f 84s], MKS Source Integrity 0.5 [0c 0q 0f 0s], Continuus 0.5 [0c 0q 0f 0s], QVCS 0.5 [50c 0q 0f 0s], Sun WorkShop TeamWare 0.4 [100c 0q 0f 0s], Gitless 0.4 [0c 0q 4f 0s], CA Librarian 0.4 [0c 0q 0f 0s], Pijul 0.4 [0c 1q 13f 0s], Microsoft Delta 0.4 [104c 0q 0f 0s], The Librarian 0.4 [99c 0q 0f 0s], IC Manage 0.4 [42c 0q 0f 0s], GNU CSSC 0.4 [0c 0q 10f 0s], Aegis 0.3 [0c 0q 4f 0s], Veracity 0.3 [0c 0q 1f 0s], Piper 0.3 [0c 0q 0f 0s], Apollo DSEE 0.2 [1001c 0q 0f 0s], Codeville 0.2 [0c 0q 3f 0s], DEC CMS 0.2 [0c 0q 0f 0s], OpenCVS 0.0* [0c 0q 3f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
