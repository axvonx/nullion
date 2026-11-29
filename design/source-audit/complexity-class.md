# Source audit: complexity-class (Name a complexity class)

Status approved, 102 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## circuit and parallel classes · ~3 in bank · 9 verified missing

Missing: NC1, NC2, AC, AC1, ACC0, TC1, TC2, LOGCFL, SAC1

- ✓ wiki `Category:Complexity classes`: 98 entries, 38 already in the bank, 60 new; lists 3 of the missing (AC, ACC0, LOGCFL). New: 2 EXPTIME, AC, ACC0, APX, Arithmetical hierarchy, BPL, CC, Catalytic computing, Claw finding problem, Co NP complete
- ✓ local `src/complexity-zoology/data/classes.txt`: a file (12714 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://complexityzoo.net/Complexity_Zoo`: HTTP 200, 72172 bytes, naming 2 of the missing (AC, LOGCFL): needs fetching (fetch-references.py) and an extract

## deterministic and nondeterministic time/space bounds · ~13 in bank · 8 verified missing

Missing: LINSPACE, NLINSPACE, DLIN, NQP, ELEMENTARY, 2EXP, NSUBEXP, DTIME(n)

- ✓ wiki `Category:Complexity classes`: 98 entries, 38 already in the bank, 60 new; lists 2 of the missing (DLIN, ELEMENTARY). New: 2 EXPTIME, AC, ACC0, APX, Arithmetical hierarchy, BPL, CC, Catalytic computing, Claw finding problem, Co NP complete
- ✓ local `src/complexity-zoology/data/classes.txt`: a file (12714 bytes) naming 1 of the missing (2EXP): needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_complexity_classes.json`: a file (10568 bytes) naming 2 of the missing (DLIN, ELEMENTARY): needs an extract regex to harvest

## probabilistic and randomized classes · ~8 in bank · 8 verified missing

Missing: coRP, BPL, BPEXP, coBPP, RSPACE, coRL, PPT, BPE

- ✓ wiki `Category:Probabilistic complexity classes`: 15 entries, 11 already in the bank, 4 new; lists 1 of the missing (BPL). New: BPL, Claw finding problem, Hamiltonian complexity, PL
- ~ github `RJSanders/Complexity-Zoology data`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: classes abridged, classes, operators, operators
- ✓ url `https://complexityzoo.net/Complexity_Zoo`: HTTP 200, 72172 bytes, naming 4 of the missing (coRP, BPL, RSPACE, BPE): needs fetching (fetch-references.py) and an extract

## interactive proofs and zero-knowledge · ~14 in bank · 8 verified missing

Missing: PZK, CZK, NIZK, PCP, HVZK, IP(2), AM[k], MA(2)

- ✓ wiki `Category:Complexity classes`: 98 entries, 38 already in the bank, 60 new. New: 2 EXPTIME, AC, ACC0, APX, Arithmetical hierarchy, BPL, CC, Catalytic computing, Claw finding problem, Co NP complete
- ✓ local `src/complexity-zoology/data/classes.txt`: a file (12714 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_complexity_classes.json`: a file (10568 bytes) naming 1 of the missing (PCP): needs an extract regex to harvest

## quantum complexity classes · ~24 in bank · 8 verified missing

Missing: EQP, BQNC, QNC, BQL, QMA(k), QLOGSPACE, NQP_quantum, PromiseBQP

- ✗ wiki `Category:Quantum complexity classes`: no such category in the local index
- ~ github `RJSanders/Complexity-Zoology data`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: classes abridged, classes, operators, operators
- ✓ local `src/complexity-zoology/data/classes.txt`: a file (12714 bytes) naming 0 of the missing: needs an extract regex to harvest

## counting and gap classes · ~7 in bank · 7 verified missing

Missing: #L, GapP, GapL, C=P, C=L, coC=P, PL

- ✓ wiki `Category:Complexity classes`: 98 entries, 38 already in the bank, 60 new; lists 2 of the missing (GapP, PL). New: 2 EXPTIME, AC, ACC0, APX, Arithmetical hierarchy, BPL, CC, Catalytic computing, Claw finding problem, Co NP complete
- ~ github `RJSanders/Complexity-Zoology data`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: classes abridged, classes, operators, operators
- ✓ local `src/complexity-zoology/data/classes.txt`: a file (12714 bytes) naming 0 of the missing: needs an extract regex to harvest

## polynomial hierarchy and bounded alternation · ~10 in bank · 7 verified missing

Missing: Pi_2P, Theta_2P, BH, DP, Delta_4P, P^NP, NP^NP

- ✓ wiki `Category:Complexity classes`: 98 entries, 38 already in the bank, 60 new. New: 2 EXPTIME, AC, ACC0, APX, Arithmetical hierarchy, BPL, CC, Catalytic computing, Claw finding problem, Co NP complete
- ✓ local `refs/wikipedia-lists/List_of_complexity_classes.json`: a file (10568 bytes) naming 1 of the missing (P^NP): needs an extract regex to harvest
- ~ github `RJSanders/Complexity-Zoology data`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: classes abridged, classes, operators, operators

## unique-solution, promise and total search classes · ~3 in bank · 6 verified missing

Missing: coUP, FewP, PromiseBPP, PLS, PPA, PPADS

- ✓ wiki `Category:Complexity classes`: 98 entries, 38 already in the bank, 60 new; lists 2 of the missing (PLS, PPA). New: 2 EXPTIME, AC, ACC0, APX, Arithmetical hierarchy, BPL, CC, Catalytic computing, Claw finding problem, Co NP complete
- ✓ local `src/complexity-zoology/data/classes.txt`: a file (12714 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://complexityzoo.net/Complexity_Zoo`: HTTP 200, 72172 bytes, naming 6 of the missing (coUP, FewP, PromiseBPP, PLS, PPA, PPADS): needs fetching (fetch-references.py) and an extract

## algebraic complexity classes · ~0 in bank · 6 verified missing

Missing: VP, VNP, VBP, VPSPACE, VNC, VPE

- ✓ wiki `Category:Complexity classes`: 98 entries, 38 already in the bank, 60 new. New: 2 EXPTIME, AC, ACC0, APX, Arithmetical hierarchy, BPL, CC, Catalytic computing, Claw finding problem, Co NP complete
- ✓ local `src/complexity-zoology/data/classes.txt`: a file (12714 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://complexityzoo.net/Complexity_Zoo`: HTTP 200, 72172 bytes, naming 3 of the missing (VP, VNP, VNC): needs fetching (fetch-references.py) and an extract

## advice and nonuniform classes · ~10 in bank · 5 verified missing

Missing: L/poly, NL/poly, BPP/poly, coNP/poly, EXP/poly

- ✓ wiki `Category:Complexity classes`: 98 entries, 38 already in the bank, 60 new; lists 1 of the missing (L/poly). New: 2 EXPTIME, AC, ACC0, APX, Arithmetical hierarchy, BPL, CC, Catalytic computing, Claw finding problem, Co NP complete
- ✓ local `src/complexity-zoology/data/classes.txt`: a file (12714 bytes) naming 1 of the missing (coNP/poly): needs an extract regex to harvest
- ✓ url `https://complexityzoo.net/Complexity_Zoo`: HTTP 200, 72172 bytes, naming 4 of the missing (L/poly, NL/poly, coNP/poly, EXP/poly): needs fetching (fetch-references.py) and an extract
