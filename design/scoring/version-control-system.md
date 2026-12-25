# Scoring: version-control-system (Name a version control system)

107 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 4 (4%) | 5 | 0 |
| leak | 19 (18%) | 18 | 0 |
| race | 11 (10%) | 11 | 0 |
| heisenbug | 72 (67%) | 72 | 0 |

Same tier as today: 106/107 (99%).

## Off-by-one (1)

git 6.2 [32236c 0q 0f 0s 0p]

## Null pointer exception (4)

Subversion 2.9 [4287c 0q 51f 653s 0p], Mercurial 2.4 [2358c 0q 48f 0s 0p], CVS 2.1 [2685c 0q 0f 0s 0p], Dolt 0.8 [0c 0q 8f 25196s 51p]^

## Memory leak (19)

Visual SourceSafe 1.7 [954c 719q 0f 0s 55p], Team Foundation Version Control 1.5 [0c 821q 0f 0s 6p], DVC 1.2 [128c 0q 0f 16065s 0p], ClearCase 1.1 [0c 2233q 0f 0s 71p], Unity Version Control 1.1 [0c 231q 1f 0s 8p], IBM Rational Team Concert 1.1 [0c 190q 0f 0s 0p], StarTeam 1.1 [217c 128q 0f 0s 3p], AccuRev 0.9 [0c 205q 0f 0s 3p], MKS Integrity 0.9 [0c 86q 1f 0s 0p], Sapling 0.8 [0c 0q 4f 7274s 0p], PVCS 0.8 [201c 39q 0f 0s 29p], Darcs 0.8 [394c 49q 19f 0s 0p], SourceGear Vault 0.7 [50c 57q 0f 0s 3p], CVSNT 0.7 [104c 33q 1f 0s 0p], lakeFS 0.5 [233c 10q 2f 5626s 17p], Monticello 0.5 [0c 32q 0f 0s 0p], Pachyderm 0.5 [0c 0q 1f 6310s 0p], OSTree 0.5 [0c 0q 32f 1724s 113p], Pijul 0.4 [0c 1q 13f 0s 109p]

## Race condition (11)

Perforce 1.8 [2930c 1q 2f 0s 0p], BitKeeper 1.1 [1982c 7q 7f 0s 86p], Source Depot 1.0 [0c 7q 0f 0s 32p], Fossil 0.9 [1016c 0q 37f 0s 97p], Quilt 0.9 [186c 0q 27f 0s 0p], Autodesk Vault 0.7 [241c 27q 0f 0s 2p], SCCS 0.7 [730c 0q 3f 0s 93p], Surround SCM 0.6 [23c 13q 0f 0s 1p], Jujutsu 0.6 [0c 0q 31f 0s 0p], Synergy 0.5 [313c 0q 25f 0s 1p], Grace 0.5 [0c 0q 20f 0s 0p]

## Heisenbug (72)

Bazaar 1.3 [0c 0q 17f 196s 0p], RCS 1.1 [902c 0q 0f 0s 0p], CA Endevor 1.1 [0c 5q 0f 0s 6p], CMVC 1.1 [0c 0q 0f 0s 1p], Distributed Concurrent Versions System 1.0* [150c 0q 0f 0s 0p], SRC 0.9 [0c 0q 0f 0s 0p], Vault 0.9 [23c 0q 16f 0s 3p], DesignSync 0.8 [0c 0q 0f 0s 0p], SourceAnywhere 0.8 [0c 0q 0f 0s 0p], Rational Synergy 0.8 [0c 0q 0f 0s 1p], ChangeMan 0.8 [0c 0q 0f 0s 1p], PTC Integrity 0.8 [319c 0q 0f 0s 0p], Code Co-op 0.8 [40c 0q 0f 0s 0p], IBM CMVC 0.8 [68c 0q 0f 0s 1p], Dimensions CM 0.7 [110c 0q 0f 0s 1p], SVK 0.7 [0c 0q 0f 0s 0p], StORE 0.7 [0c 0q 1f 0s 0p], Alienbrain 0.7 [0c 0q 0f 0s 5p], Aldon LMi 0.7 [0c 0q 0f 0s 0p], Lix 0.7 [0c 0q 0f 0s 0p], CA Harvest Software Change Manager 0.7 [90c 0q 0f 0s 0p], Game of Trees 0.7 [0c 0q 0f 0s 16p], PRCS 0.6 [0c 0q 1f 0s 0p], CA Software Change Manager 0.6 [0c 0q 0f 0s 0p], Meta-CVS 0.6 [0c 0q 0f 0s 1p], Panvalet 0.6 [42c 0q 0f 0s 0p], Arc 0.6 [0c 0q 0f 0s 0p], DataLad 0.6 [0c 5q 9f 686s 4p], GNU arch 0.6 [180c 0q 1f 0s 0p], Monotone 0.5 [273c 0q 11f 84s 0p], MKS Source Integrity 0.5 [0c 0q 0f 0s 0p], GeoGig 0.5 [0c 0q 0f 0s 0p], Kart 0.5 [0c 0q 0f 0s 0p], SCLM 0.5 [0c 0q 0f 0s 0p], DSEE 0.5 [0c 0q 0f 0s 0p], Continuus 0.5 [0c 0q 0f 0s 0p], ENVY/Developer 0.5 [0c 0q 2f 0s 0p], Unity Asset Server 0.5 [0c 0q 0f 0s 0p], QVCS 0.5 [50c 0q 0f 0s 2p], Sturdy 0.5 [0c 0q 0f 0s 0p], Dat 0.4 [241c 0q 0f 0s 3p], Sun WorkShop TeamWare 0.4 [100c 0q 0f 0s 0p], Gitless 0.4 [0c 0q 4f 0s 8p], Diversion 0.4 [0c 0q 1f 0s 0p], Sablime 0.4 [0c 0q 0f 0s 1p], IBM Configuration Management Version Control 0.4 [0c 0q 0f 0s 0p], CA Librarian 0.4 [0c 0q 0f 0s 0p], Microsoft Delta 0.4 [104c 0q 0f 0s 0p], The Librarian 0.4 [99c 0q 0f 0s 0p], IC Manage 0.4 [42c 0q 0f 0s 0p], GNU CSSC 0.4 [0c 0q 10f 0s 1p], QVCS Enterprise 0.4 [0c 0q 0f 0s 2p], SLM 0.4 [0c 0q 0f 0s 0p], NSE 0.4 [0c 0q 0f 0s 0p], ArX 0.4 [0c 0q 0f 0s 0p], ISPW 0.3 [0c 0q 0f 0s 0p], Cliosoft SOS 0.3 [0c 0q 0f 0s 0p], OpenCM 0.3 [0c 0q 0f 0s 0p], Aegis 0.3 [0c 0q 4f 0s 0p], TLIB 0.3 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
