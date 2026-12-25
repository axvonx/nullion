# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: conference, trade show, computing.

## tech-conference

495 candidates; 223 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| FAST ⚠ counts said off-by-one | 7 | 3233 | 15323 | 1.00 | race | judge (override) | race | — |
| MoDELS ⚠ counts said off-by-one | 10 | 25458 | 129932 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| MIX ⚠ counts said off-by-one | 2 | 961 | 6991 | 0.90 | heisenbug | judge (override) | heisenbug | — |
| FPGA ⚠ counts said npe | 2 | 1121 | 1831 | 0.85 | heisenbug | judge (override) | heisenbug | — |
| CRYPTO ⚠ counts said npe | 4 | 113 | 204 | 0.68 | race | judge (override) | race | — |
| Supercomputing | 0 | 266 | 1064 | 0.63 | npe | counts | leak | — |
| Middleware ⚠ counts said npe | 0 | 596 | 310 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| Over the Air ⚠ counts said npe | 0 | 468 | 374 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| CES | 3 | 40 | 284 | 0.61 | npe | counts | off-by-one | — |
| ACL | 1 | 305 | 92 | 0.60 | npe | counts | leak | — |
| International Conference on Software Engineering ⚠ counts said npe | 3 | 266 | 9 | 0.56 | race | judge (override) | race | — |
| MSR ⚠ counts said leak | 3 | 25 | 114 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| MICCAI | 0 | 216 | 146 | 0.53 | leak | counts | race | — |
| PERSUASIVE ⚠ counts said leak | 0 | 130 | 173 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| CSCW | 0 | 284 | 56 | 0.50 | leak | counts | race | — |
| ETAPS ⚠ counts said leak | 0 | 186 | 60 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| Conference on Computer Vision and Pattern Recognition | 0 | 100 | 104 | 0.47 | leak | counts | leak | — |
| Symposium on Logic in Computer Science ⚠ counts said leak | 1 | 92 | 21 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| KDD | 0 | 65 | 112 | 0.45 | leak | counts | leak | — |
| SIGGRAPH ⚠ counts said leak | 0 | 319 | 11 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| ICDE | 0 | 88 | 59 | 0.44 | leak | counts | race | — |
| Conference on Neural Information Processing Systems | 0 | 31 | 177 | 0.43 | leak | counts | leak | — |
| USENIX Annual Technical Conference | 5 | 43 | 1 | 0.43 | leak | counts | race | — |
| Symposium on Foundations of Computer Science | 0 | 179 | 18 | 0.43 | leak | counts | race | — |
| ACM Conference on Recommender Systems | 0 | 104 | 36 | 0.43 | leak | counts | race | — |
| International Symposium on Wearable Computers ⚠ counts said leak | 0 | 293 | 9 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| EUROCRYPT | 0 | 70 | 55 | 0.42 | leak | counts | race | — |
| COLING | 0 | 81 | 42 | 0.42 | leak | counts | race | — |
| SIGIR | 0 | 123 | 22 | 0.42 | leak | counts | race | — |
| Electromagnetic Field ⚠ counts said leak | 0 | 37 | 98 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Computer Aided Verification ⚠ counts said leak | 0 | 87 | 28 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| PAM ⚠ counts said leak | 0 | 37 | 82 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Graphics Interface ⚠ counts said leak | 0 | 43 | 65 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| RAID ⚠ counts said leak | 3 | 7 | 22 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| International Symposium on High-Performance Computer Architecture | 0 | 73 | 31 | 0.40 | leak | counts | race | — |
| ACM Conference on Hypertext and Social Media ⚠ counts said leak | 0 | 94 | 21 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Logic Programming ⚠ counts said leak | 0 | 71 | 30 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Concurrency Theory ⚠ counts said leak | 0 | 42 | 58 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| TCC ⚠ counts said leak | 0 | 49 | 47 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| COLT | 0 | 47 | 49 | 0.40 | leak | counts | race | — |
| PACT ⚠ counts said leak | 0 | 55 | 38 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| SIGMOD | 0 | 84 | 18 | 0.39 | leak | counts | race | — |
| WSC ⚠ counts said leak | 0 | 66 | 22 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| INFOCOM | 0 | 104 | 11 | 0.38 | leak | counts | race | — |
| International Conference on Machine Learning | 0 | 129 | 8 | 0.38 | leak | counts | leak | — |
| SIGCSE Technical Symposium on Computer Science Education | 0 | 132 | 7 | 0.37 | leak | counts | race | — |
| LISA | 0 | 33 | 41 | 0.37 | leak | counts | race | — |
| Conference on Human Factors in Computing Systems | 0 | 85 | 11 | 0.37 | leak | counts | leak | — |
| ECML PKDD | 0 | 124 | 6 | 0.36 | leak | counts | race | — |
| International Conference on Computer Vision | 0 | 72 | 12 | 0.36 | leak | counts | leak | — |
| International Conference on Architectural Support for Programming Languages and Operating Systems | 1 | 43 | 4 | 0.36 | leak | counts | race | — |
| ICRA | 0 | 49 | 19 | 0.36 | leak | counts | race | — |
| ICDM | 0 | 73 | 11 | 0.36 | leak | counts | race | — |
| Euromicro Conference ⚠ counts said leak | 1 | 86 | 1 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| International Joint Conference on Artificial Intelligence | 0 | 111 | 6 | 0.36 | leak | counts | leak | — |
| WMT ⚠ counts said leak | 0 | 16 | 71 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Acoustics, Speech, and Signal Processing | 0 | 61 | 13 | 0.35 | leak | counts | race | — |
| International Conference on Communications ⚠ counts said leak | 0 | 200 | 2 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| VLDB | 0 | 50 | 15 | 0.35 | leak | counts | race | — |
| INTERSPEECH | 0 | 51 | 14 | 0.35 | leak | counts | race | — |
| SciPy | 0 | 21 | 41 | 0.34 | leak | counts | race | — |
| CIKM | 0 | 58 | 11 | 0.34 | leak | counts | race | — |
| IROS | 0 | 45 | 15 | 0.34 | leak | counts | race | — |
| International Conference on Automated Software Engineering | 0 | 42 | 16 | 0.34 | leak | counts | race | — |
| European Conference on Artificial Intelligence ⚠ counts said leak | 0 | 108 | 4 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| AAAI Conference on Artificial Intelligence | 0 | 72 | 7 | 0.34 | leak | counts | leak | — |
| SCAM ⚠ counts said leak | 0 | 23 | 29 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| RTAS ⚠ counts said leak | 0 | 28 | 22 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Computer and Communications Security | 0 | 60 | 8 | 0.33 | leak | counts | race | — |
| VLSI Circuits ⚠ counts said leak | 0 | 28 | 20 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Symposium on Theory of Computing | 0 | 73 | 5 | 0.33 | leak | counts | race | — |
| Symposium on Applied Computing ⚠ counts said leak | 1 | 85 | 0 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| WSDM | 0 | 36 | 13 | 0.32 | leak | counts | race | — |
| European Conference on Computer Vision | 0 | 40 | 11 | 0.32 | leak | counts | leak | — |
| UAI | 0 | 46 | 9 | 0.32 | leak | counts | race | — |
| Symposium on Principles of Distributed Computing ⚠ counts said leak | 1 | 47 | 1 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| The Web Conference | 0 | 54 | 7 | 0.32 | leak | counts | leak | — |
| Design Automation Conference | 0 | 92 | 3 | 0.32 | leak | counts | race | — |
| C4 | 0 | 9 | 64 | 0.32 | race | counts | heisenbug | — |
| EDBT | 0 | 57 | 6 | 0.32 | race | counts | heisenbug | — |
| SIGCOMM | 0 | 64 | 5 | 0.32 | race | counts | race | — |
| International Symposium on Graph Drawing | 0 | 6 | 96 | 0.32 | race | counts | heisenbug | — |
| UbiComp | 0 | 45 | 8 | 0.32 | race | counts | race | — |
| IEEE Congress on Evolutionary Computation | 0 | 33 | 11 | 0.31 | race | counts | heisenbug | — |
| OPODIS | 0 | 28 | 12 | 0.31 | race | counts | heisenbug | — |
| ACM Multimedia | 0 | 26 | 13 | 0.31 | race | counts | race | — |
| VEE | 0 | 17 | 22 | 0.31 | race | counts | heisenbug | — |
| International Symposium on Computer Architecture | 0 | 86 | 2 | 0.30 | race | counts | race | — |
| iPRES | 0 | 19 | 18 | 0.30 | race | counts | heisenbug | — |
| International Solid-State Circuits Conference | 0 | 83 | 2 | 0.30 | race | counts | heisenbug | — |
| ITiCSE | 0 | 65 | 3 | 0.30 | race | counts | heisenbug | — |
| PAKDD | 0 | 65 | 3 | 0.30 | race | counts | heisenbug | — |
| IEEE Visualization | 0 | 24 | 12 | 0.30 | race | counts | race | — |
| Conference on Automated Deduction | 0 | 34 | 7 | 0.30 | race | counts | heisenbug | — |
| Computability in Europe | 0 | 48 | 4 | 0.29 | race | counts | heisenbug | — |
| ESORICS | 0 | 71 | 2 | 0.29 | race | counts | heisenbug | — |
| Research in Computational Molecular Biology | 0 | 45 | 4 | 0.29 | race | counts | heisenbug | — |
| EACL | 0 | 45 | 4 | 0.29 | race | counts | heisenbug | — |
| SLE | 0 | 23 | 10 | 0.29 | race | counts | heisenbug | — |
| International Conference on Learning Representations | 0 | 19 | 12 | 0.29 | race | counts | leak | — |
| Joint Conference on Digital Libraries | 0 | 46 | 3 | 0.28 | race | counts | heisenbug | — |
| TEI | 0 | 17 | 12 | 0.28 | race | counts | heisenbug | — |
| European Conference on Information Retrieval | 0 | 78 | 1 | 0.28 | race | counts | heisenbug | — |
| International Conference on Computer-Aided Design | 0 | 56 | 2 | 0.28 | race | counts | race | — |
| International Conference on Information Systems | 0 | 133 | 0 | 0.28 | race | counts | heisenbug | — |
| E3 | 0 | 9 | 25 | 0.28 | race | counts | leak | — |
| Symposium on Computational Geometry | 0 | 43 | 3 | 0.28 | race | counts | heisenbug | — |
| Genetic and Evolutionary Computation Conference | 0 | 54 | 2 | 0.28 | race | counts | race | — |
| ACCV | 0 | 74 | 1 | 0.28 | race | counts | race | — |
| Empirical Methods in Natural Language Processing | 0 | 53 | 2 | 0.28 | race | counts | leak | — |
| SOFSEM | 0 | 34 | 4 | 0.28 | race | counts | heisenbug | — |
| WoLLIC | 0 | 50 | 2 | 0.27 | race | counts | heisenbug | — |
| DEBS | 0 | 22 | 7 | 0.27 | race | counts | heisenbug | — |
| ECOOP | 0 | 48 | 2 | 0.27 | race | counts | race | — |
| ICSME | 0 | 48 | 2 | 0.27 | race | counts | heisenbug | — |
| HPDC | 0 | 66 | 1 | 0.27 | race | counts | heisenbug | — |
| ICAART | 0 | 62 | 1 | 0.27 | race | counts | heisenbug | — |
| Onward! | 0 | 3 | 60 | 0.26 | race | counts | heisenbug | — |
| SIGUCCS | 0 | 56 | 1 | 0.26 | race | counts | heisenbug | — |
| International Conference on Document Analysis and Recognition | 0 | 26 | 4 | 0.26 | race | counts | heisenbug | — |
| EuroVis | 0 | 39 | 2 | 0.26 | race | counts | heisenbug | — |
| EuroSys | 0 | 22 | 5 | 0.26 | race | counts | race | — |
| International Conference on Dependable Systems and Networks | 0 | 53 | 1 | 0.26 | race | counts | race | — |
| Australasian Conference on Information Systems | 0 | 30 | 3 | 0.26 | race | counts | heisenbug | — |
| SAFECOMP | 0 | 52 | 1 | 0.26 | race | counts | heisenbug | — |
| PETRA | 0 | 21 | 5 | 0.26 | race | counts | heisenbug | — |
| WACV | 0 | 37 | 2 | 0.26 | race | counts | race | — |
| PerCom | 0 | 51 | 1 | 0.26 | race | counts | heisenbug | — |
| OOPSLA | 0 | 50 | 1 | 0.26 | race | counts | race | — |
| SenSys | 0 | 28 | 3 | 0.25 | race | counts | heisenbug | — |
| International Symposium on Symbolic and Algebraic Computation | 0 | 35 | 2 | 0.25 | race | counts | heisenbug | — |
| Financial Cryptography | 0 | 34 | 2 | 0.25 | race | counts | heisenbug | — |
| Allerton | 0 | 15 | 7 | 0.25 | race | counts | heisenbug | — |
| Symposium on Theoretical Aspects of Computer Science | 0 | 46 | 1 | 0.25 | race | counts | heisenbug | — |
| International Conference on High Performance Computing | 0 | 80 | 0 | 0.25 | race | counts | heisenbug | — |
| ACSAC | 0 | 45 | 1 | 0.25 | race | counts | race | — |
| IEEE Symposium on Security and Privacy | 0 | 10 | 11 | 0.25 | race | counts | race | — |
| AISTATS | 0 | 18 | 5 | 0.25 | race | counts | race | — |
| EuroPLoP | 0 | 31 | 2 | 0.25 | race | counts | heisenbug | — |
| OFC | 0 | 15 | 6 | 0.25 | race | counts | heisenbug | — |
| PASC | 0 | 12 | 8 | 0.25 | race | counts | heisenbug | — |
| SYSTOR | 1 | 20 | 0 | 0.24 | race | counts | heisenbug | — |
| SPIRE | 0 | 4 | 28 | 0.24 | race | counts | heisenbug | — |
| Extended Semantic Web Conference | 0 | 71 | 0 | 0.24 | race | counts | heisenbug | — |
| REFSQ | 0 | 40 | 1 | 0.24 | race | counts | heisenbug | — |
| RSA Conference | 0 | 28 | 2 | 0.24 | race | counts | leak | — |
| International Conference on Intelligent Text Processing and Computational Linguistics | 0 | 28 | 2 | 0.24 | race | counts | heisenbug | — |
| New Interfaces for Musical Expression | 0 | 18 | 4 | 0.24 | race | counts | heisenbug | — |
| International Conference on Distributed Computing Systems | 0 | 67 | 0 | 0.24 | race | counts | heisenbug | — |
| ICWSM | 0 | 27 | 2 | 0.24 | race | counts | heisenbug | — |
| International Conference on Database Theory | 0 | 26 | 2 | 0.24 | race | counts | heisenbug | — |
| ACM/IEEE Virtual Reality International Conference | 0 | 17 | 4 | 0.24 | race | counts | heisenbug | — |
| BIOSTEC | 0 | 63 | 0 | 0.24 | race | counts | heisenbug | — |
| SIGGRAPH Asia | 0 | 25 | 2 | 0.24 | race | counts | leak | — |
| International Joint Conference on Automated Reasoning | 0 | 16 | 4 | 0.23 | race | counts | heisenbug | — |
| SIGMETRICS | 0 | 59 | 0 | 0.23 | race | counts | race | — |
| ACM International Conference on the Foundations of Software Engineering | 0 | 18 | 3 | 0.23 | race | counts | race | — |
| SIGMIS-CPR | 0 | 56 | 0 | 0.23 | race | counts | heisenbug | — |
| SoCC | 0 | 31 | 1 | 0.23 | race | counts | heisenbug | — |
| Pattern Languages of Programs | 0 | 30 | 1 | 0.23 | race | counts | heisenbug | — |
| International Computer Music Conference | 0 | 52 | 0 | 0.23 | race | counts | heisenbug | — |
| Logic for Programming, Artificial Intelligence and Reasoning | 0 | 21 | 2 | 0.23 | race | counts | heisenbug | — |
| Parallel Problem Solving from Nature | 0 | 29 | 1 | 0.23 | race | counts | heisenbug | — |
| Webist | 0 | 48 | 0 | 0.22 | race | counts | heisenbug | — |
| International Symposium on Distributed Computing | 1 | 13 | 0 | 0.22 | race | counts | heisenbug | — |
| CoRL | 0 | 8 | 7 | 0.22 | heisenbug | judge | heisenbug | — |
| Koli Calling | 0 | 26 | 1 | 0.22 | heisenbug | counts | heisenbug | — |
| PEARC | 0 | 12 | 4 | 0.22 | heisenbug | counts | heisenbug | — |
| International Conference on Functional Programming | 0 | 25 | 1 | 0.22 | heisenbug | counts | race | — |
| SIBGRAPI | 0 | 43 | 0 | 0.22 | heisenbug | counts | heisenbug | — |
| VL/HCC | 0 | 24 | 1 | 0.21 | heisenbug | counts | heisenbug | — |
| WCNC | 0 | 42 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| QCE | 0 | 8 | 6 | 0.21 | heisenbug | judge | heisenbug | — |
| European Conference on Information Systems | 0 | 39 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| ICORES | 0 | 22 | 1 | 0.21 | heisenbug | counts | heisenbug | — |
| Joint Computer Conference | 0 | 38 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| PRICAI | 0 | 38 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| SIGDOC | 0 | 38 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| MobileHCI | 0 | 21 | 1 | 0.21 | heisenbug | counts | heisenbug | — |
| International Conference on Mobile Computing and Networking | 0 | 37 | 0 | 0.21 | heisenbug | counts | race | — |
| Programming Language Design and Implementation | 0 | 36 | 0 | 0.21 | heisenbug | counts | race | — |
| EvoStar | 0 | 36 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| Design Automation and Test in Europe | 0 | 11 | 3 | 0.20 | heisenbug | counts | heisenbug | — |
| Asia and South Pacific Design Automation Conference | 0 | 35 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| MobiHoc | 0 | 34 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| IEEE Global Communications Conference | 0 | 33 | 0 | 0.20 | heisenbug | counts | race | — |
| SecureComm | 0 | 33 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| Linux Symposium | 6 | 0 | 0 | 0.20 | race | judge | race | — |
| SIGDIAL | 0 | 10 | 3 | 0.20 | heisenbug | counts | heisenbug | — |
| European Symposium on Programming | 0 | 32 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| MobiSys | 0 | 32 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| Software Product Line Conference | 0 | 31 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| PACIS | 0 | 31 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| International Conference on Language Resources and Evaluation | 0 | 17 | 1 | 0.20 | heisenbug | counts | heisenbug | — |
| Innovations in Theoretical Computer Science | 0 | 17 | 1 | 0.20 | heisenbug | counts | heisenbug | — |
| SANER | 0 | 17 | 1 | 0.20 | heisenbug | counts | heisenbug | — |
| Americas Conference on Information Systems | 0 | 30 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| Hawaii International Conference on System Sciences | 0 | 30 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| Computer Graphics International | 0 | 30 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| ACM Conference on Fairness, Accountability, and Transparency | 0 | 9 | 3 | 0.19 | heisenbug | judge | heisenbug | — |
| ICPRAM | 0 | 29 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| PACLIC | 0 | 29 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| CASCON | 0 | 16 | 1 | 0.19 | heisenbug | counts | heisenbug | — |
| International Conference on Automated Planning and Scheduling | 0 | 28 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| Text, Speech and Dialogue | 0 | 28 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| SECON | 0 | 28 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| Symposium on Principles of Programming Languages | 0 | 27 | 0 | 0.19 | heisenbug | counts | race | — |
| ECSCW | 0 | 27 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| Web3D | 0 | 26 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| Intelligent Systems for Molecular Biology | 0 | 25 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| CoNEXT | 0 | 25 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| OZCHI | 0 | 25 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| International Conference on Web Services | 0 | 24 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| HotMobile | 0 | 24 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| MobiQuitous | 0 | 24 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| BARGE | 0 | 1 | 23 | 0.18 | heisenbug | counts | heisenbug | — |
| Internet Measurement Conference | 0 | 23 | 0 | 0.18 | heisenbug | counts | race | — |
| SIGITE | 0 | 23 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| ISC High Performance ⚠ counts said heisenbug | 0 | 22 | 0 | 0.18 | leak | judge (override) | leak | — |
| WebSci | 0 | 22 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| AAAI/ACM Conference on AI, Ethics, and Society | 0 | 12 | 1 | 0.18 | heisenbug | counts | heisenbug | — |
| International Society for Music Information Retrieval | 0 | 21 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| SIGSPATIAL/GIS | 0 | 6 | 3 | 0.17 | heisenbug | judge | heisenbug | — |
| International Conference on Business Process Management | 0 | 20 | 0 | 0.17 | heisenbug | counts | heisenbug | — |
| IPSN | 0 | 20 | 0 | 0.17 | heisenbug | counts | heisenbug | — |
| NordiCHI | 0 | 11 | 1 | 0.17 | heisenbug | counts | heisenbug | — |
| International Conference on Autonomous Agents and Multiagent Systems | 0 | 19 | 0 | 0.17 | heisenbug | counts | race | — |
| International Symposium on Algorithms and Computation | 0 | 10 | 1 | 0.17 | heisenbug | counts | heisenbug | — |
| CHI PLAY | 0 | 18 | 0 | 0.17 | heisenbug | counts | heisenbug | — |
| WISEC | 0 | 18 | 0 | 0.17 | heisenbug | counts | heisenbug | — |
| USENIX Security Symposium ⚠ counts said heisenbug | 0 | 1 | 16 | 0.17 | leak | judge (override) | leak | — |
| linux.conf.au | 4 | 0 | 0 | 0.17 | race | judge | race | — |
| AFIPS National Computer Conference | 0 | 17 | 0 | 0.16 | heisenbug | counts | heisenbug | — |
| Symposium on Operating Systems Principles | 1 | 4 | 0 | 0.16 | race | judge | race | — |
| CIDR | 0 | 16 | 0 | 0.16 | heisenbug | counts | race | — |
| MindTrek | 0 | 16 | 0 | 0.16 | heisenbug | counts | heisenbug | — |
| HotCloud | 0 | 15 | 0 | 0.16 | heisenbug | counts | heisenbug | — |
| International Conference on Software Reuse | 0 | 15 | 0 | 0.16 | heisenbug | counts | heisenbug | — |
| VISSOFT | 0 | 15 | 0 | 0.16 | heisenbug | counts | heisenbug | — |
| History of Programming Languages Conference | 0 | 13 | 0 | 0.15 | heisenbug | counts | heisenbug | — |
| Chaos Communication Congress | 0 | 12 | 0 | 0.15 | heisenbug | counts | race | — |
| International Conference on Compiler Construction | 0 | 12 | 0 | 0.15 | heisenbug | counts | heisenbug | — |
| NetSoft | 0 | 12 | 0 | 0.15 | heisenbug | counts | heisenbug | — |
| Robotics: Science and Systems | 0 | 3 | 3 | 0.14 | heisenbug | judge | heisenbug | — |
| COMPCON | 0 | 11 | 0 | 0.14 | heisenbug | counts | heisenbug | — |
| NOMS | 0 | 1 | 8 | 0.14 | heisenbug | judge | heisenbug | — |
| SIGSIM-PADS | 0 | 10 | 0 | 0.14 | heisenbug | counts | heisenbug | — |
| SBGames | 0 | 9 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| ISMAR | 0 | 3 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| PacificVis | 0 | 3 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| Symposium on Discrete Algorithms | 0 | 2 | 3 | 0.13 | race | judge | race | — |
| TENCON | 0 | 8 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Interop | 0 | 4 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| WSCG | 0 | 7 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Linux Plumbers Conference | 2 | 0 | 0 | 0.11 | race | judge | race | — |
| RANLP | 0 | 6 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Network and Distributed System Security | 0 | 3 | 1 | 0.11 | race | judge | race | — |
| International Symposium on Fundamentals of Computation Theory | 0 | 3 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| International Parallel and Distributed Processing Symposium | 1 | 0 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| Richard Tapia Celebration of Diversity in Computing | 0 | 5 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Conference on Artificial General Intelligence | 0 | 5 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Foundations of Genetic Algorithms | 0 | 5 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| International Colloquium on Automata, Languages and Programming | 0 | 2 | 1 | 0.09 | race | judge | race | — |
| European Symposium on Algorithms | 0 | 2 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Black Hat | 0 | 1 | 2 | 0.09 | npe | judge | npe | — |
| World Internet Conference | 0 | 1 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| VRST | 0 | 1 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| G-Star | 0 | 0 | 5 | 0.08 | race | judge | race | — |
| Game Connection | 0 | 0 | 5 | 0.08 | heisenbug | judge | heisenbug | — |
| Nintendo Space World | 0 | 0 | 5 | 0.08 | race | judge | race | — |
| Scandinavian Conference on Image Analysis | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| NOSSDAV | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| ISSTA | 0 | 0 | 4 | 0.07 | heisenbug | judge | heisenbug | — |
| RTSS | 0 | 0 | 4 | 0.07 | heisenbug | judge | heisenbug | — |
| Storage Decisions | 0 | 0 | 4 | 0.07 | heisenbug | judge | heisenbug | — |
| Operating Systems Design and Implementation | 1 | 0 | 0 | 0.07 | race | judge | race | — |
| LinuxCon | 1 | 0 | 0 | 0.07 | race | judge | race | — |
| Federated Computing Research Conference | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Worldwide Developers Conference | 0 | 1 | 1 | 0.07 | off-by-one | judge | off-by-one | — |
| Code Camp | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| NATO Software Engineering Conferences | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| WiOpt | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| ITU AI for Good | 0 | 0 | 3 | 0.06 | heisenbug | judge | heisenbug | — |
| Grace Hopper Celebration of Women in Computing | 0 | 2 | 0 | 0.06 | leak | judge | leak | — |
| Bled eConference | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| IWOCL | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Ad:tech | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| FMX | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| PPoPP | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| CEATEC | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| ACM Symposium on User Interface Software and Technology | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| ISSRE | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Re:publica | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| PyCon | 0 | 1 | 0 | 0.04 | npe | judge | npe | — |
| XLDB | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| TOOLS conference series | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| PIMRC | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Search Engine Strategies | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Nvision | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| DEF CON | 0 | 0 | 1 | 0.03 | off-by-one | judge | off-by-one | — |
| SIGINT | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| International Symposium on Microarchitecture | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Symposium on Parallelism in Algorithms and Architectures | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Symposium on Principles of Database Systems | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Web Summit | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| HotNets | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| EuroS&P | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| COMDEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CeBIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Computex ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gamescom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Games Convention ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IFA Berlin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tokyo Game Show ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ChinaJoy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BlizzCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| QuakeCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macworld Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MacExpo London ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paris Games Week ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PlayStation Experience ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Summer Game Fest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Brasil Game Show ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Taipei Game Show ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asia Game Show ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tehran Game Convention ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GITEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dmexco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bengaluru Tech Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EGX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EB Games Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nordic Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lisboa Games Week ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IgroMir ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Midwest Gaming Classic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Portland Retro Gaming Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Classic Gaming Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| European Computer Trade Show ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Russian Game Developers Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Australian Game Developers Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Developers Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nvidia GTC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SIMO TCI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World of Commodore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EComXpo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chaos Communication Camp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BornHack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Easterhegg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gulaschprogrammiernacht | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Hackers on Planet Earth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hacking at Random ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HoHoCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kawaiicon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MalCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| May Contain Hackers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Observe. Hack. Make. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PhreakNIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Security BSides ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ShmooCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Still Hacking Anyway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Summercon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| THOTCON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| What Hackers Yearn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| What the Hack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wireless Battle of the Mesh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DerbyCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hack.lu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ekoparty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RootedCON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Positive Hack Days ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hacker Halted ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CodeCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HackMIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HackTX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BattleHack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Random Hacks of Kindness ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Diana Initiative ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computers, Freedom and Privacy Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chemnitz Linux Days ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DebConf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DevConf.cz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FLISOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FOSDEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FOSS.IN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FSCONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GCC Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libre Software Meeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Linux Kernel Developers Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Linux Kongress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinuxFest Northwest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinuxTag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinuxWorld Conference and Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ontario Linux Fest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open Source Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Penguicon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SouthEast LinuxFest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Southern California Linux Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| COSCUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Community Over Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fosscomm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FrOSCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FreedomHEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fórum Internacional Software Livre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GUADEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Libre Graphics Meeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| O'Reilly Open Source Convention ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Open Source Developers' Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wizards of OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symposium on Networked Systems Design and Implementation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| International Electron Devices Meeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| International Symposium on Physical Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Algorithmic Number Theory Symposium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symposium on Experimental Algorithms ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| International Symposium on Reliable Distributed Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| European Conference on Wireless Sensor Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| International Conference on User Modeling, Adaptation, and Personalization ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symposium on Geometry Processing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GraphiCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pacific Symposium on Biocomputing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Identity Workshop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deep Learning Indaba ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CogX Festival ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World Artificial Intelligence Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google I/O ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Microsoft Build ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Microsoft Ignite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Inspire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Professional Developers Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Hardware Engineering Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VMworld ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JavaOne ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lotusphere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Novell BrainShare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intel Developer Forum ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Facebook F8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SCO Forum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seybold Seminars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unix Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| West Coast Computer Faire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macoun Developers Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacHack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KansasFest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Devoxx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Droidcon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SQLBits ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Webstock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wikimania ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WikiConference North America ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| South by Southwest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Campus Party ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Foo Camp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IndieWebCamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RecentChangesCamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tech Field Day ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Storage Networking World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rewired State ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eyeo Festival ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEMO conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GameSoundCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Games, Learning & Society Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dublin Tech Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BloggerCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Northern Voice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EuroSTAR Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Web 2.0 Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MuseWeb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Developer! Developer! Developer! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kinnernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HotOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HotStorage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DreamHack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Expand North Star ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Games Convention Asia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Teknofest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Superhighway Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PacINET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIEW Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Institutional Web Management Workshop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OMR Festival ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Japan Amusement Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SAScon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ludicious ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gamers' Day ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Design Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gamercom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Free and Open Source Software Conference India ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARITH Symposium on Computer Arithmetic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SXSW V2V ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XOXO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Startup Weekend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VidCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SACMAT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WASPAA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CIFSTCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Electromagnetic Field (counts said leak, now heisenbug), SIGGRAPH (counts said leak, now off-by-one), USENIX Security Symposium (counts said heisenbug, now leak), ISC High Performance (counts said heisenbug, now leak), European Conference on Artificial Intelligence (counts said leak, now heisenbug), International Conference on Software Engineering (counts said npe, now race), International Conference on Logic Programming (counts said leak, now heisenbug), ETAPS (counts said leak, now heisenbug), Computer Aided Verification (counts said leak, now heisenbug), Symposium on Logic in Computer Science (counts said leak, now heisenbug), International Conference on Concurrency Theory (counts said leak, now heisenbug), Symposium on Principles of Distributed Computing (counts said leak, now heisenbug), International Symposium on Wearable Computers (counts said leak, now heisenbug), ACM Conference on Hypertext and Social Media (counts said leak, now heisenbug), Graphics Interface (counts said leak, now heisenbug), MIX (counts said off-by-one, now heisenbug), Over the Air (counts said npe, now heisenbug), FAST (counts said off-by-one, now race), FPGA (counts said npe, now heisenbug), CRYPTO (counts said npe, now race), MoDELS (counts said off-by-one, now heisenbug), MSR (counts said leak, now heisenbug), RAID (counts said leak, now heisenbug), VLSI Circuits (counts said leak, now heisenbug), International Conference on Communications (counts said leak, now heisenbug), Symposium on Applied Computing (counts said leak, now heisenbug), Middleware (counts said npe, now heisenbug), PACT (counts said leak, now heisenbug), PAM (counts said leak, now heisenbug), RTAS (counts said leak, now heisenbug), SCAM (counts said leak, now heisenbug), WSC (counts said leak, now heisenbug), Euromicro Conference (counts said leak, now heisenbug), PERSUASIVE (counts said leak, now heisenbug), WMT (counts said leak, now heisenbug), TCC (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## tech-conference
_Name a tech conference or trade show_

Works on my machine:
- [ ] COMDEX
- [ ] ShmooCon
- [ ] Interop
- [ ] linux.conf.au
- [ ] ICML
- [ ] CVPR
- [ ] ISSCC
- [ ] HICSS
- [ ] COMPCON
- [ ] Ottawa Linux Symposium
- [ ] SIGGRAPH Asia
- [ ] OOPSLA
- [ ] Linux Plumbers Conference
- [ ] SIGCOMM
- [ ] other: 

Bit Flip:
- [ ] Gulaschprogrammiernacht
- [ ] Wizards of OS
- [ ] KansasFest
- [ ] Developer! Developer! Developer!
- [ ] Koli Calling
- [ ] EuroPLoP
- [ ] AFIPS National Computer Conference
- [ ] Allerton
- [ ] CIFSTCon
- [ ] Pacific Symposium on Biocomputing
- [ ] NIME
- [ ] Onward!
- [ ] Ottawa Linux Symposium
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 11 |
| filter | done | 87 |
| compare | done | 0 |
| escalate | done | 78 |
| merge | done | 19 |
| aliases | done | 129 |
| recall | done | 69 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 2 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Gulaschprogrammiernacht; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 552, pass B kept 474 of 3091 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted |
| head recall | PASS | head 21/25 well-known probe answers playable (84%, bar 80% for claude-sonnet-5-5); all depths 89/141 (63%); 51 Inbox-only, 1 added to the Inbox; misses: Hack in the Box, CanSecWest, ToorCon, TROOPERS, EuroPython, GopherCon, RustConf, JSConf, Strange Loop, QCon, DjangoCon, Kernel Recipes ... (design/recall/tech-conference-probe.md) |
| link coverage | PASS | 224/480 answers have an article (0 found now) (47%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 480 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 57 | 57 |
| Race condition | 134 | 134 |
| Heisenbug | 269 | 269 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 109.

Source gaps (report only, adopting a source is the owner's call): 53 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/tech-conference.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Gulaschprogrammiernacht**: A real, long-running CCC-adjacent hacker event in Karlsruhe, with a name almost no one would think to type.
- **Works on my machine: none**: No answer passes all three tests: COMDEX, ShmooCon and Interop are sincere answers for older or security-minded players, and the academic conferences are textbook answers. Developer! Developer! Developer! is the nearest joke pick, but it is too obscure for most players to reach for.

Contenders:

- Bit Flip: KansasFest: A real annual Apple II enthusiast convention, still running and almost never named.
- Bit Flip: Wizards of OS: A real Berlin conference on free software and open culture, now mostly forgotten.
- Bit Flip: Koli Calling: A real Finnish computing education research conference that very few people know.
- Works on my machine: Developer! Developer! Developer!: The event is named after Steve Ballmer's sweaty-keynote chant, so typing it is an in-joke, but few players would know the event itself.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## tech-conference
_Name a tech conference or trade show_

Works on my machine:
- [ ] COMDEX
- [ ] ShmooCon
- [ ] Interop
- [ ] linux.conf.au
- [ ] ICML
- [ ] CVPR
- [ ] ISSCC
- [ ] HICSS
- [ ] COMPCON
- [ ] Ottawa Linux Symposium
- [ ] SIGGRAPH Asia
- [ ] OOPSLA
- [ ] Linux Plumbers Conference
- [ ] SIGCOMM
- [ ] other: 

Bit Flip:
- [ ] Gulaschprogrammiernacht
- [ ] Wizards of OS
- [ ] KansasFest
- [ ] Developer! Developer! Developer!
- [ ] Koli Calling
- [ ] EuroPLoP
- [ ] AFIPS National Computer Conference
- [ ] Allerton
- [ ] CIFSTCon
- [ ] Pacific Symposium on Biocomputing
- [ ] NIME
- [ ] Onward!
- [ ] Ottawa Linux Symposium
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 11 |
| filter | done | 87 |
| compare | done | 0 |
| escalate | done | 78 |
| merge | done | 19 |
| aliases | done | 129 |
| recall | done | 10 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (163): Hack in the Box, CanSecWest, ToorCon, REcon, Nullcon, OffensiveCon, TROOPERS, INFILTRATE, EuroPython, RustConf, GopherCon, JSConf, Strange Loop, QCon, DjangoCon, RubyConf, RailsConf, PyData, Akademy, BSDCan, EuroBSDCon, FOSS4G, Kernel Recipes, EuroRust, FOSSASIA Summit, Oracle OpenWorld, Adobe MAX, Google Cloud Next, Red Hat Summit, Meta Connect, OpenAI DevDay, Snowflake Summit, Data + AI Summit, Dell Technologies World, HPE Discover, GitHub Universe, Samsung Developer Conference, Snapdragon Summit, Intel Innovation, PAX, Embedded World, Gamescom Asia, MWC Shanghai, CES Asia, OCP Global Summit, Flash Memory Summit, RISC-V Summit, SEMICON West, Arm TechCon, Hot Interconnects, Embedded Systems Conference, DevOpsDays, BarCamp, Hack the North, TreeHacks, PennApps, Hackaday Supercon, OpenInfra Summit, Vintage Computer Festival, Agile Conference, PC Expo, Gnomedex, Hackers Conference, Trenton Computer Festival, Ubuntu Developer Summit, ZeroNights, Hardwear.io, WordCamp, CppCon, Storage Developer Conference, AppleFest, DECUS Symposium, BARGE, Superhighway Summit, OMR Festival, ICORES, Japan Amusement Expo, Ludicious, Game Design Expo, SXSW V2V, XOXO, EuroS&P, TENCON, WASPAA, WoLLIC, React Conf, NodeConf, Atlassian Team, Autodesk University, Slush, Hot Chips, Microprocessor Forum, Global Game Jam, Open Hardware Summit, Spring Joint Computer Conference, Internet World, ALGO, ASWEC, Beyond HOPE, BlueHat, BruCON, CC, CactusCon, CarolinaCon, POST, WINE, CypherCon, DevSecCon, DeepSec, DoD Cyber Crime Conference, Diana Initiative, European Computer Science Summit, European Conference on Computational Biology, Fast Software Encryption Workshop, Fri3d Camp, IEEE Global Communications Conference (GLOBECOM), GreHack, GrrCon, HOU.SEC.CON, HackMiami, Hackers 2 Hackers Conference, Hackers at Large, Hackfest, Hack In Paris, Hackito Ergo Sum, ICISSP, INFOWARCON, IP EXPO Europe, IndoCrypt, BigComp, DLT, ICPADS, RP, KernelCon, Kiwicon, LayerOne, LeHack, MECO, MENA ICT Forum, NorthSec, Notacon, Nuit du Hack, ROOTCON, RuhrSec, RuleML Symposium, SOURCE Conference, SSTIC, Selected Areas in Cryptography, ShellCon, SkyDogCon, Software Engineering for Adaptive and Self-Managing Systems, SXSW London, Swiss Cyber Storm, HOTI, TPHOLs, The Hackers Conference, Virus Bulletin, WABI, WADS, WAE, WAOA, CHES, ZUM.
- Folded into an existing answer as an alias (5): ACM International Conference on Design of Communication -> SIGDOC, ACM SIGCOMM Conference -> SIGCOMM, ACM SIGIR Conference -> SIGIR, ACM SIGMOD Conference -> SIGMOD, WDAG -> International Symposium on Distributed Computing.
- Rejected to design/inbox-rejected/tech-conference.md: 0.
- Left for you in the Inbox: 25 (22 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): SWAT and WADS (Wikipedia entry is a combined fragment of two separate conference series (SWAT and WADS), not a single named event; should be listed separately rather than as this joined string.))

- Accepted into their suggested tiers as (auto), no source names them (14): PGConf, Teknofest, SAScon, Gamers' Day, Gamercom, Startup Weekend, VidCon, electronica, Hannover Messe, Galactic Hacker Party, ISCAS, Blackhoodie, IDSECCONF, SHIFT Business Festival.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/tech-conference.md: 1.
- Left for you in the Inbox: 18 (15 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:29 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Unite (No source; only a disambiguation page. Unity's Unite is a real developer conference, but the bare name 'Unite' is ambiguous and unsupported by evidence, so I cannot confirm it as listed.))

- Accepted into their suggested tiers as (auto), no source names them (10): NATO Software Engineering Conferences, SECCON, CCSC, Mediterranean Conference on Embedded Computing, SWAT and WADS, Open Source Day, Cop CON, IEEE WIFS, Junction, Wild West Hackin' Fest.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/tech-conference.md: 1.
- Left for you in the Inbox: 13 (10 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:22 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): X (The event is 'X (Xbox show)', a Microsoft trade show, but the bare name 'X' is too short and too generic to be an answer (under 3 characters). It would also collide with the social network.))

- Accepted into their suggested tiers as (auto), no source names them (74): MLH Hackathons, Algorithms and Data Structures Symposium, European Chapter on Combinatorial Optimization, Scandinavian Symposium and Workshops on Algorithm Theory, Payload, Technosearch, AI Expo Taiwan, Africa Open Data Conference, Android Developer Lab, AofA, Asia Source, Asian Young Researchers Conference on Computational and Omics Biology, Augmented World Expo, Bioinformatics Open Source Conference, CSUN Assistive Technology Conference, ChinICT, CommunicAsia, Computer Animation and Social Agents, Conference on Implementation and Application of Automata, Custom Integrated Circuits Conference, EVA Conferences, Esri Education User Conference, Esri International User Conference, European Conference on Digital Libraries, GITEX AI Europe, GITEX Vietnam, Game-On, Game Developers Session, Global Artificial Intelligence Summit & Awards, Global Mobile Internet Conference, Google Developer Day, Gotland Game Conference, Humanoids Summit, IBM Think, ITU Telecom World, Imagina, India Mobile Congress, India Telecom, Information Processing in Medical Imaging, Information Systems International Conference, Information Systems for Crisis Response and Management, International Colloquium on Structural Information and Communication Complexity, International Conference on Advances in ICT for Emerging Regions, International Conference on Bioinformatics, Computational Intelligence Methods for Bioinformatics and Biostatistics (CIBB), International Conference on Computer and Information Technology (ICCIT), Formal Techniques for Networked and Distributed Systems (FORTE), ACM/IEEE International Conference on Human-Robot Interaction (HRI), International Conference on Information Systems Security and Privacy (ICISSP), International Conference on Pattern Recognition and Image Analysis (IPRIA), International Conference on Software Engineering and Formal Methods (SEFM), International Conference on Theory and Practice of Electronic Governance (ICEGOV), International ICT Expo, International Teletraffic Congress (ITC), IEEE Conference on Local Computer Networks (LCN), MICAD, MEDINFO, Mensch und Computer, Message Understanding Conference (MUC), Mexican International Conference on Artificial Intelligence (MICAI), NZNOG, NetHui, Office 2.0 Conference, RubyKaigi, SAPO Codebits, SEMICON Taiwan, Shape Modeling International, Singapore FinTech Festival, Stereoscopic Displays and Applications, Storage World Conference, Text Retrieval Conference, VRTO, Workshop on Information Technologies and Systems, World Multiconference on Systemics, Cybernetics and Informatics.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/tech-conference.md: 1.
- Left for you in the Inbox: 25 (22 unsure, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:47 UTC (Sonnet; its 10 unsure to Opus, which answered 9; precision check 9/10; flagged (stayed in the Inbox): X (Bare 'X' is the short form of the Xbox show 'X (Xbox show)'; too short (under 3 characters) and generic as an answer. The entry would need the descriptive name such as 'XO' or 'Xbox Showcase' form.))

- Accepted into their suggested tiers as (auto), no source names them (17): IT Leader Forum, Open Angel Forum, Arse Elektronika, BETT, CNBloggerCon, CyberArts International, Eurographics, European Dialogue on Internet Governance, GikII, Global Standards Symposium, International Broadcasting Convention, Macworld Australia, Pirate Security Conference, RightsCon, Russian Internet Forum, SiliCon, Trinoc*coN.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/tech-conference.md: 2.
- Left for you in the Inbox: 6 (3 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:04 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (64): AI Engineer World's Fair, Ai4, All Systems Go!, AmiWest, AsiaBSDCon, Assembly, Blender Conference, Breakpoint, CEDEC, CSSconf, Clojure/conj, Collision, Commodore Vegas Expo, Config, DevOps Enterprise Summit, Developers Summit, DrupalCon, ElixirConf, EmberConf, Evoke, GOTO, GopherChina, HITCON, HashiConf, Heisenbug, Hexacon, HighLoad++, HolyJS, JJUG CCC, JPoint, Kafka Summit, KotlinConf, LEAP, Laracon, Monitorama, NDC, Next.js Conf, NixCon, ODSC, Outline, P99 CONF, PyCon JP, PyTorch Conference, Ray Summit, Revision, Rust Nation UK, SAP Sapphire, SREcon, Security Analyst Summit, ServerlessConf, Solskogen, Splunk .conf, Strata Data Conference, The AI Summit, The Gathering, The Next Web Conference, The Party, Tokyo Demo Fest, VCF East, VCF Midwest, VCF West, Velocity, VivaTech, VueConf.
- Folded into an existing answer as an alias (1): MWC Barcelona -> MWC.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/tech-conference.md: 0.
- Left for you in the Inbox: 5 (2 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:14 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/tech-conference.md: 1.
- Left for you in the Inbox: 4 (1 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
