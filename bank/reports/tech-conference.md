# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: conference, trade show, computing.

## tech-conference

386 candidates; 238 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| MIX ⚠ counts said off-by-one | 2 | 961 | 6991 | 0.94 | heisenbug | judge (override) | heisenbug | — |
| Over the Air ⚠ counts said npe | 0 | 468 | 374 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Supercomputing Conference | 0 | 268 | 1064 | 0.79 | npe | counts | leak | — |
| International Conference on Software Engineering ⚠ counts said npe | 3 | 266 | 9 | 0.72 | race | judge (override) | race | — |
| Conference on Neural Information Processing Systems | 0 | 31 | 177 | 0.59 | npe | counts | leak | — |
| SIGGRAPH | 0 | 319 | 11 | 0.57 | npe | counts | off-by-one | — |
| ACM Conference on Recommender Systems ⚠ counts said npe | 0 | 104 | 36 | 0.57 | race | judge (override) | race | — |
| Electromagnetic Field ⚠ counts said npe | 0 | 37 | 98 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| Graphics Interface ⚠ counts said leak | 0 | 43 | 65 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| Computer Aided Verification | 0 | 87 | 28 | 0.54 | leak | counts | race | — |
| International Conference on Concurrency Theory ⚠ counts said leak | 0 | 42 | 58 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| International Semantic Web Conference ⚠ counts said leak | 0 | 248 | 8 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Logic Programming ⚠ counts said leak | 0 | 71 | 30 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| USENIX Annual Technical Conference | 5 | 38 | 1 | 0.50 | leak | counts | race | — |
| International Conference on Computer Communications | 0 | 104 | 11 | 0.49 | leak | counts | race | — |
| International Conference on Machine Learning | 0 | 129 | 8 | 0.49 | leak | counts | leak | — |
| SIGCSE Technical Symposium on Computer Science Education | 0 | 132 | 7 | 0.48 | leak | counts | race | — |
| International Conference on Computer Vision | 0 | 72 | 12 | 0.47 | leak | counts | race | — |
| International Conference on Acoustics, Speech, and Signal Processing | 0 | 61 | 13 | 0.46 | leak | counts | race | — |
| ECML PKDD ⚠ counts said leak | 0 | 119 | 6 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| Conference on Computer Vision and Pattern Recognition | 0 | 60 | 13 | 0.46 | leak | counts | leak | — |
| International Joint Conference on Artificial Intelligence | 0 | 111 | 6 | 0.46 | leak | counts | race | — |
| International Symposium on Graph Drawing ⚠ counts said leak | 0 | 6 | 96 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| Euromicro Conference ⚠ counts said leak | 1 | 86 | 1 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| Symposium on Logic in Computer Science ⚠ counts said leak | 1 | 43 | 3 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Communications ⚠ counts said leak | 0 | 200 | 2 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| C4 ⚠ counts said leak | 0 | 9 | 64 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| Conference on Human Factors in Computing Systems | 0 | 84 | 6 | 0.44 | leak | counts | leak | — |
| AAAI Conference on Artificial Intelligence | 0 | 71 | 7 | 0.44 | leak | counts | leak | — |
| European Conference on Artificial Intelligence ⚠ counts said leak | 0 | 108 | 4 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| European Conference on Computer Vision | 0 | 40 | 11 | 0.43 | leak | counts | race | — |
| The Web Conference | 0 | 53 | 8 | 0.42 | leak | counts | race | — |
| Symposium on Theory of Computing | 0 | 73 | 5 | 0.42 | leak | counts | race | — |
| IEEE Congress on Evolutionary Computation ⚠ counts said leak | 0 | 33 | 11 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| SIGCOMM | 0 | 64 | 5 | 0.41 | leak | counts | race | — |
| Design Automation Conference | 0 | 92 | 3 | 0.41 | leak | counts | race | — |
| ACM Multimedia | 0 | 26 | 13 | 0.41 | leak | counts | race | — |
| Symposium on Principles of Distributed Computing | 1 | 47 | 1 | 0.40 | leak | counts | race | — |
| IEEE Visualization ⚠ counts said leak | 0 | 24 | 12 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Symposium on Applied Computing ⚠ counts said leak | 1 | 85 | 0 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Conference on Automated Deduction ⚠ counts said leak | 0 | 34 | 7 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| International Symposium on Computer Architecture | 0 | 86 | 2 | 0.38 | leak | counts | race | — |
| International Solid-State Circuits Conference ⚠ counts said leak | 0 | 83 | 2 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Learning Representations | 0 | 19 | 12 | 0.38 | leak | counts | leak | — |
| E3 | 0 | 9 | 25 | 0.38 | leak | counts | npe | — |
| Computability in Europe ⚠ counts said leak | 0 | 48 | 4 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| Research in Computational Molecular Biology ⚠ counts said leak | 0 | 45 | 4 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Architectural Support for Programming Languages and Operating Systems | 0 | 43 | 4 | 0.37 | leak | counts | race | — |
| Symposium on Foundations of Computer Science | 0 | 67 | 2 | 0.37 | leak | counts | race | — |
| Joint Conference on Digital Libraries ⚠ counts said leak | 0 | 46 | 3 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Symposium on Computational Geometry ⚠ counts said leak | 0 | 43 | 3 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Computer-Aided Design ⚠ counts said leak | 0 | 56 | 2 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| Genetic and Evolutionary Computation Conference | 0 | 54 | 2 | 0.35 | leak | counts | race | — |
| Empirical Methods in Natural Language Processing | 0 | 53 | 2 | 0.35 | leak | counts | race | — |
| European Conference on Information Retrieval ⚠ counts said leak | 0 | 78 | 1 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Automated Software Engineering ⚠ counts said leak | 0 | 39 | 3 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| Workshop on Logic, Language, Information and Computation ⚠ counts said leak | 0 | 51 | 2 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Human–Robot Interaction ⚠ counts said leak | 0 | 30 | 4 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Information Systems ⚠ counts said leak | 0 | 133 | 0 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Document Analysis and Recognition ⚠ counts said leak | 0 | 26 | 4 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Software Engineering and Formal Methods | 2 | 8 | 1 | 0.34 | heisenbug | judge | heisenbug | — |
| ICAART ⚠ counts said leak | 0 | 62 | 1 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Australasian Conference on Information Systems ⚠ counts said leak | 0 | 30 | 3 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Bioinformatics ⚠ counts said leak | 0 | 117 | 0 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| EuroVis ⚠ counts said leak | 0 | 39 | 2 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| International Symposium on Symbolic and Algebraic Computation ⚠ counts said leak | 0 | 35 | 2 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| International Conference on Dependable Systems and Networks ⚠ counts said leak | 0 | 51 | 1 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| OOPSLA | 0 | 50 | 1 | 0.32 | race | counts | race | — |
| Symposium on Theoretical Aspects of Computer Science | 0 | 46 | 1 | 0.31 | race | counts | heisenbug | — |
| New Interfaces for Musical Expression | 0 | 18 | 4 | 0.31 | race | counts | heisenbug | — |
| International Symposium on Wearable Computers | 0 | 45 | 1 | 0.31 | race | counts | heisenbug | — |
| RSA Conference | 0 | 28 | 2 | 0.31 | race | counts | leak | — |
| International Conference on Computational Linguistics and Intelligent Text Processing | 0 | 28 | 2 | 0.31 | race | counts | heisenbug | — |
| International Joint Conference on Automated Reasoning | 0 | 16 | 4 | 0.31 | race | counts | heisenbug | — |
| International Conference on High Performance Computing | 0 | 80 | 0 | 0.30 | race | counts | heisenbug | — |
| International Conference on Database Theory | 0 | 26 | 2 | 0.30 | race | counts | heisenbug | — |
| Extended Semantic Web Conference | 0 | 71 | 0 | 0.30 | race | counts | heisenbug | — |
| International Conference on Distributed Computing Systems | 0 | 67 | 0 | 0.29 | race | counts | heisenbug | — |
| Logic for Programming, Artificial Intelligence and Reasoning | 0 | 21 | 2 | 0.29 | race | counts | heisenbug | — |
| BIOSTEC | 0 | 63 | 0 | 0.29 | race | counts | heisenbug | — |
| Pattern Languages of Programs | 0 | 30 | 1 | 0.28 | race | counts | heisenbug | — |
| SIGMETRICS | 0 | 59 | 0 | 0.28 | race | counts | heisenbug | — |
| MICAI | 0 | 58 | 0 | 0.28 | race | counts | heisenbug | — |
| Parallel Problem Solving from Nature | 0 | 29 | 1 | 0.28 | race | counts | heisenbug | — |
| ACM International Conference on the Foundations of Software Engineering | 0 | 13 | 3 | 0.28 | race | counts | heisenbug | — |
| International Computer Music Conference | 0 | 52 | 0 | 0.28 | race | counts | heisenbug | — |
| RuleML Symposium | 0 | 25 | 1 | 0.27 | race | counts | heisenbug | — |
| International Conference on Functional Programming | 0 | 25 | 1 | 0.27 | race | counts | race | — |
| Webist | 0 | 48 | 0 | 0.27 | race | counts | heisenbug | — |
| International Symposium on Distributed Computing | 1 | 13 | 0 | 0.27 | race | counts | heisenbug | — |
| Design Automation and Test in Europe | 0 | 11 | 3 | 0.27 | race | counts | heisenbug | — |
| Descriptional Complexity of Formal Systems | 0 | 11 | 3 | 0.27 | race | counts | heisenbug | — |
| ICORES | 0 | 22 | 1 | 0.26 | race | counts | heisenbug | — |
| MobileHCI | 0 | 21 | 1 | 0.26 | race | counts | heisenbug | — |
| Joint Computer Conference | 0 | 38 | 0 | 0.25 | race | counts | heisenbug | — |
| International Conference on Mobile Computing and Networking | 0 | 37 | 0 | 0.25 | race | counts | race | — |
| Programming Language Design and Implementation | 0 | 36 | 0 | 0.25 | race | counts | race | — |
| EvoStar | 0 | 36 | 0 | 0.25 | race | counts | heisenbug | — |
| Asia and South Pacific Design Automation Conference | 0 | 35 | 0 | 0.25 | race | counts | heisenbug | — |
| Innovations in Theoretical Computer Science | 0 | 17 | 1 | 0.25 | race | counts | heisenbug | — |
| Global Communications Conference | 0 | 33 | 0 | 0.24 | race | counts | heisenbug | — |
| European Symposium on Programming | 0 | 32 | 0 | 0.24 | race | counts | heisenbug | — |
| Software Product Line Conference | 0 | 31 | 0 | 0.24 | race | counts | heisenbug | — |
| Computer Graphics International | 0 | 30 | 0 | 0.24 | race | counts | heisenbug | — |
| Hawaii International Conference on System Sciences | 0 | 30 | 0 | 0.24 | race | counts | heisenbug | — |
| Americas Conference on Information Systems | 0 | 30 | 0 | 0.24 | race | counts | heisenbug | — |
| ICPRAM | 0 | 29 | 0 | 0.24 | race | counts | heisenbug | — |
| International Conference on Automated Planning and Scheduling | 0 | 28 | 0 | 0.23 | race | counts | heisenbug | — |
| Text, Speech and Dialogue | 0 | 28 | 0 | 0.23 | race | counts | heisenbug | — |
| AofA | 0 | 5 | 4 | 0.23 | heisenbug | judge | heisenbug | — |
| Symposium on Principles of Programming Languages | 0 | 27 | 0 | 0.23 | race | counts | race | — |
| ACM Conference on Fairness, Accountability, and Transparency | 0 | 6 | 3 | 0.23 | race | judge | race | — |
| ACM Conference on Hypertext and Social Media | 0 | 25 | 0 | 0.23 | race | counts | heisenbug | — |
| Intelligent Systems for Molecular Biology | 0 | 25 | 0 | 0.23 | race | counts | heisenbug | — |
| AAAI/ACM Conference on AI, Ethics, and Society | 0 | 12 | 1 | 0.22 | race | counts | heisenbug | — |
| International Conference on Web Services | 0 | 24 | 0 | 0.22 | race | counts | heisenbug | — |
| International Symposium on High-Performance Computer Architecture | 0 | 23 | 0 | 0.22 | race | counts | race | — |
| ISC High Performance | 0 | 22 | 0 | 0.22 | heisenbug | counts | race | — |
| International Colloquium on Structural Information and Communication Complexity | 0 | 3 | 5 | 0.22 | heisenbug | judge | heisenbug | — |
| International Society for Music Information Retrieval | 0 | 21 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| International Conference on Information Systems Security and Privacy | 0 | 21 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| International Symposium on Algorithms and Computation | 0 | 10 | 1 | 0.21 | heisenbug | counts | heisenbug | — |
| International Conference on Business Process Management | 0 | 20 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| International Conference on Autonomous Agents and Multiagent Systems | 0 | 19 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| Information Processing in Medical Imaging | 0 | 19 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| Linux Symposium | 6 | 0 | 0 | 0.20 | race | judge | race | — |
| linux.conf.au | 4 | 0 | 0 | 0.20 | race | judge | race | — |
| Symposium on Operating Systems Principles | 1 | 4 | 0 | 0.20 | race | judge | race | — |
| International Conference on Pattern Recognition and Image Analysis | 0 | 16 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| European Conference on Computational Biology | 0 | 16 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| International Conference on Computer and Information Technology | 0 | 16 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| International Conference on Software Reuse | 0 | 15 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| Selected Areas in Cryptography | 0 | 15 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| International Conference on Big Data and Smart Computing | 0 | 14 | 0 | 0.19 | heisenbug | counts | heisenbug | — |
| Computational Complexity Conference | 0 | 12 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| International Conference on Language Resources and Evaluation | 0 | 12 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| RAMiCS | 0 | 11 | 0 | 0.17 | heisenbug | counts | heisenbug | — |
| Symposium on Discrete Algorithms | 0 | 2 | 3 | 0.17 | race | judge | race | — |
| IEEE Symposium on Security and Privacy | 0 | 0 | 10 | 0.16 | heisenbug | counts | race | — |
| Interop | 0 | 4 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| Information Systems International Conference | 0 | 8 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| International Symposium on Fundamentals of Computation Theory | 0 | 3 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| ACM/IEEE Virtual Reality International Conference | 0 | 1 | 3 | 0.14 | heisenbug | judge | heisenbug | — |
| Linux Plumbers Conference | 2 | 0 | 0 | 0.14 | race | judge | race | — |
| International Parallel and Distributed Processing Symposium | 1 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Conference on Artificial General Intelligence | 0 | 5 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Richard Tapia Celebration of Diversity in Computing | 0 | 5 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| International Colloquium on Automata, Languages and Programming | 0 | 2 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| European Symposium on Algorithms | 0 | 2 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Hot Chips | 0 | 2 | 1 | 0.12 | leak | judge | leak | — |
| Black Hat | 0 | 1 | 2 | 0.12 | npe | judge | npe | — |
| World Internet Conference | 0 | 1 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| Game Connection | 0 | 0 | 5 | 0.12 | heisenbug | judge | heisenbug | — |
| G-Star | 0 | 0 | 5 | 0.12 | heisenbug | judge | heisenbug | — |
| Digital Humanities conference | 0 | 4 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Storage Decisions | 0 | 0 | 4 | 0.11 | heisenbug | judge | heisenbug | — |
| Scandinavian Conference on Image Analysis | 0 | 3 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| NATO Software Engineering Conferences | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Federated Computing Research Conference | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Code Camp | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| WWDC | 0 | 1 | 1 | 0.09 | off-by-one | judge | off-by-one | — |
| ITU AI for Good | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| LinuxCon | 1 | 0 | 0 | 0.09 | race | judge | race | — |
| Operating Systems Design and Implementation | 1 | 0 | 0 | 0.09 | race | judge | race | — |
| Grace Hopper Celebration of Women in Computing | 0 | 2 | 0 | 0.08 | leak | judge | leak | — |
| Bled eConference | 0 | 2 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Ad:tech | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| FMX | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| CEATEC | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| ISSRE | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| TOOLS conference series | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| International Conference on Developments in Language Theory | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| International Conference on Formal Techniques for Networked and Distributed Systems | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Local Computer Networks Conference | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| ACM Symposium on User Interface Software and Technology | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| XLDB | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| re:publica | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| International Conference on Computational Intelligence Methods for Bioinformatics and Biostatistics | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Search Engine Strategies | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| DEF CON | 0 | 0 | 1 | 0.05 | off-by-one | judge | off-by-one | — |
| SIGINT | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| International Symposium on Microarchitecture | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Symposium on Parallelism in Algorithms and Architectures | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Web Summit | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Nvision | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Consumer Electronics Show ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| COMDEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CeBIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Computex ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gamescom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Games Convention ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IFA Berlin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BlizzCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ChinaJoy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tokyo Game Show ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| QuakeCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DreamHack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GITEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dmexco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bengaluru Tech Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brasil Game Show ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paris Games Week ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Summer Game Fest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PlayStation Experience ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EGX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EB Games Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Developers Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nordic Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Taipei Game Show ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asia Game Show ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tehran Game Convention ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IgroMir ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lisboa Games Week ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Midwest Gaming Classic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Portland Retro Gaming Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Classic Gaming Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nintendo Space World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| European Computer Trade Show ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Japan Amusement Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amusement Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Russian Game Developers Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Australian Game Developers Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World of Commodore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SIMO TCI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chaos Communication Congress ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chaos Communication Camp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BornHack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Easterhegg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gulaschprogrammiernacht | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Hackers on Planet Earth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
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
| DerbyCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ekoparty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hack.lu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hacker Halted ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Positive Hack Days ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RootedCON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CodeCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computers, Freedom and Privacy Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Diana Initiative ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FOSDEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Chemnitz Linux Days ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Debian Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DevConf.cz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FLISOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FOSS.IN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FSCONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GCC Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libre Software Meeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kernel Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Linux Kongress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinuxFest Northwest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinuxTag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinuxWorld Conference and Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ontario Linux Fest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open Source Day ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Penguicon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SouthEast LinuxFest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Southern California Linux Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| COSCUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Community Over Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fosscomm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FrOSCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Free and Open Source Software Conference India ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FreedomHEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fórum Internacional Software Livre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GUADEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libre Graphics Meeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| O'Reilly Open Source Convention ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Open Source Developers' Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wizards of OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CIFSTCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World Artificial Intelligence Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deep Learning Indaba ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CogX Festival ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nvidia GTC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Google I/O ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Microsoft Build ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Microsoft Ignite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Inspire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Professional Developers Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Hardware Engineering Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Facebook F8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intel Developer Forum ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JavaOne ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lotusphere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VMworld ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Novell BrainShare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCO Forum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macworld/iWorld ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MacExpo London ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacHack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KansasFest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macoun Developers Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| West Coast Computer Faire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unix Expo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seybold Seminars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Superhighway Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Storage Networking World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| International Electron Devices Meeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symposium on Networked Systems Design and Implementation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| International Symposium on Physical Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EuroSTAR Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ETAPS International Joint Conferences on Theory and Practice of Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symposium on Experimental Algorithms ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Algorithmic Number Theory Symposium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ARITH Symposium on Computer Arithmetic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Conference on Implementation and Application of Automata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SWAT and WADS conferences ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| International Symposium on Reliable Distributed Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| European Conference on Wireless Sensor Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GraphiCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| International Conference on User Modeling, Adaptation, and Personalization ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Identity Workshop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Information Systems Research in Scandinavia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Workshop on Information Technologies and Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World Multiconference on Systemics, Cybernetics and Informatics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pacific Symposium on Biocomputing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISCB Africa ASBCB Conference on Bioinformatics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computer Applications and Quantitative Methods in Archaeology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| International Conference on Advances in ICT for Emerging Regions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BattleHack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BlogHer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BloggerCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Campus Party ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DEMO conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Developer! Developer! Developer! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Devoxx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Droidcon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dublin Tech Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eyeo Festival ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Foo Camp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HackMIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HackTX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IndieWebCamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MuseWeb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Northern Voice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Random Hacks of Kindness ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RecentChangesCamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rewired State ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQLBits ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| South by Southwest ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SXSW V2V ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tech Field Day ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Web 2.0 Summit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Webstock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WikiConference North America ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wikimania ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XOXO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Game Xpo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Developers Session ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ludicious ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SAScon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EComXpo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Christian Game Developers Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GameSoundCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Games, Learning & Society Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Storage World Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FuturePlay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| H2ptm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HackerNest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kinnernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OMR Festival ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PacINET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sweden Social Web Camp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIEW Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VRTO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Games Convention Asia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wireless Battle of the Mesh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Linux Vacation / Eastern Europe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Startup Weekend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PyCon ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Electromagnetic Field (counts said npe, now heisenbug), Euromicro Conference (counts said leak, now heisenbug), European Conference on Artificial Intelligence (counts said leak, now heisenbug), ECML PKDD (counts said leak, now heisenbug), International Semantic Web Conference (counts said leak, now heisenbug), ICAART (counts said leak, now heisenbug), MIX (counts said off-by-one, now heisenbug), International Solid-State Circuits Conference (counts said leak, now heisenbug), International Conference on Computer-Aided Design (counts said leak, now heisenbug), International Conference on Software Engineering (counts said npe, now race), International Conference on Automated Software Engineering (counts said leak, now heisenbug), Symposium on Computational Geometry (counts said leak, now heisenbug), Symposium on Logic in Computer Science (counts said leak, now heisenbug), International Conference on Concurrency Theory (counts said leak, now heisenbug), Conference on Automated Deduction (counts said leak, now heisenbug), International Conference on Logic Programming (counts said leak, now heisenbug), International Symposium on Graph Drawing (counts said leak, now heisenbug), International Symposium on Symbolic and Algebraic Computation (counts said leak, now heisenbug), Computability in Europe (counts said leak, now heisenbug), International Conference on Dependable Systems and Networks (counts said leak, now heisenbug), International Conference on Communications (counts said leak, now heisenbug), International Conference on Human–Robot Interaction (counts said leak, now heisenbug), IEEE Visualization (counts said leak, now heisenbug), EuroVis (counts said leak, now heisenbug), Graphics Interface (counts said leak, now heisenbug), ACM Conference on Recommender Systems (counts said npe, now race), IEEE Congress on Evolutionary Computation (counts said leak, now heisenbug), International Conference on Document Analysis and Recognition (counts said leak, now heisenbug), European Conference on Information Retrieval (counts said leak, now heisenbug), Joint Conference on Digital Libraries (counts said leak, now heisenbug), Symposium on Applied Computing (counts said leak, now heisenbug), International Conference on Information Systems (counts said leak, now heisenbug), Australasian Conference on Information Systems (counts said leak, now heisenbug), Workshop on Logic, Language, Information and Computation (counts said leak, now heisenbug), International Conference on Bioinformatics (counts said leak, now heisenbug), Research in Computational Molecular Biology (counts said leak, now heisenbug), C4 (counts said leak, now heisenbug), Over the Air (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## tech-conference
_Name a tech conference or trade show_

Works on my machine:
- [ ] COMDEX
- [ ] ShmooCon
- [ ] Chaos Communication Congress
- [ ] Hot Chips
- [ ] other: 

Bit Flip:
- [ ] Developer! Developer! Developer!
- [ ] Gulaschprogrammiernacht
- [ ] Wizards of OS
- [ ] KansasFest
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 10 |
| filter | done | 106 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 19 |
| aliases | done | 139 |
| recall | failed | 110 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## tech-conference
_Name a tech conference or trade show_

Works on my machine:
- [ ] COMDEX
- [ ] ShmooCon
- [ ] Chaos Communication Congress
- [ ] Hot Chips
- [ ] other: 

Bit Flip:
- [ ] Developer! Developer! Developer!
- [ ] Gulaschprogrammiernacht
- [ ] Wizards of OS
- [ ] KansasFest
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 10 |
| filter | done | 106 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 19 |
| aliases | done | 139 |
| recall | failed | 5 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## tech-conference
_Name a tech conference or trade show_

Works on my machine:
- [ ] COMDEX
- [ ] ShmooCon
- [ ] Chaos Communication Congress
- [ ] Hot Chips
- [ ] other: 

Bit Flip:
- [ ] Developer! Developer! Developer!
- [ ] Gulaschprogrammiernacht
- [ ] Wizards of OS
- [ ] KansasFest
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 10 |
| filter | done | 106 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 19 |
| aliases | done | 139 |
| recall | failed | 47 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-02 23:46 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 24/36 well-known probe answers playable (67%, bar 75% for claude-sonnet-5-5); all depths 84/133 (63%); 45 Inbox-only, 4 added to the Inbox; misses: SIGMOD, VLDB, EuroSys, Hack in the Box, USENIX Security, ACM CCS, NDSS, CanSecWest, ToorCon, REcon, TROOPERS, EuroPython **

Needs a human look:
- scripts/bank/plans/tech-conference.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Gulaschprogrammiernacht; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 381, pass B kept 367 of 1035 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted |
| head recall | FAIL | head 24/36 well-known probe answers playable (67%, bar 75% for claude-sonnet-5-5); all depths 84/133 (63%); 45 Inbox-only, 4 added to the Inbox; misses: SIGMOD, VLDB, EuroSys, Hack in the Box, USENIX Security, ACM CCS, NDSS, CanSecWest, ToorCon, REcon, TROOPERS, EuroPython ... (design/recall/tech-conference-probe.md): below 75%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 395 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 40 | 40 |
| Race condition | 87 | 87 |
| Heisenbug | 248 | 248 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 87.

Source gaps (report only, adopting a source is the owner's call): 52 listed answers the bank lacks; 19 proposed sources exist (design/source-audit/tech-conference.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Gulaschprogrammiernacht**: A real, long-running Karlsruhe hacker event run by the CCC community whose name nobody would type, and it's verifiable and memorable.
- **Works on my machine: none**: The proposed names are either known sincerely by HN-reading players (COMDEX, Chaos Communication Congress) or are specialist or mid-depth names without a famous in-joke reputation (ShmooCon, Hot Chips).

Contenders:

- Bit Flip: KansasFest: The long-running Apple II enthusiast convention is real and verifiable, but few players would think of it.
- Bit Flip: Wizards of OS: A real German free-software and culture conference that almost nobody would name.
- Bit Flip: Developer! Developer! Developer!: A real UK community developer day whose name is distinctive, though it echoes the Ballmer chant and is a little more guessable.
- Works on my machine: ShmooCon: Hackers drop it to show they know the DC con circuit, with its tickets selling out in seconds, but it is mid-depth and has no strong in-joke reputation.
- Works on my machine: Hot Chips: Chip-architecture people cite it as the place where CPU designs are unveiled, but that is specialist knowledge more than a shibboleth.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## tech-conference
_Name a tech conference or trade show_

Works on my machine:
- [ ] COMDEX
- [ ] ShmooCon
- [ ] Chaos Communication Congress
- [ ] Hot Chips
- [ ] other: 

Bit Flip:
- [ ] Developer! Developer! Developer!
- [ ] Gulaschprogrammiernacht
- [ ] Wizards of OS
- [ ] KansasFest
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 10 |
| filter | done | 106 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 19 |
| aliases | done | 139 |
| recall | failed | 67 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
