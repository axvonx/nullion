# Scoring: static-analysis-tool (Name a static analysis tool)

115 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 36 (31%) | 36 | 0 |
| leak | 14 (12%) | 14 | 0 |
| race | 13 (11%) | 13 | 0 |
| heisenbug | 50 (43%) | 50 | 0 |

Same tier as today: 115/115 (100%).

## Off-by-one (2)

Lint 4.7 [4497c 0q 0f 0s], ESLint 4.5 [374c 6839q 6f 27661s]

## Null pointer exception (36)

SonarQube 4.3 [5087c 11957q 6f 11228s], Pylint 4.1 [178c 1747q 0f 0s], mypy 4.0* [0c 2525q 36f 20743s], JSHint 3.4 [35c 980q 2f 0s], flake8 3.1 [0c 415q 33f 3836s], JSLint 3.1 [109c 1002q 2f 487s], Clang-Tidy 3.0 [0c 436q 0f 0s], shellcheck 3.0 [0c 90q 33f 40400s], Flow 3.0 [0c 0q 0f 0s], FindBugs 2.9 [99c 1003q 7f 3972s], Coverity 2.9 [783c 325q 2f 28s], Clang Static Analyzer 2.8 [0c 299q 1f 0s], Checkstyle 2.7 [66c 1330q 10f 9675s], pycodestyle 2.6 [0c 53q 0f 0s], staticcheck 2.6 [0c 0q 9f 6943s], Cpplint 2.6 [127c 52q 6f 0s], RuboCop 2.5 [0c 465q 13f 12924s], CodeQL 2.4 [224c 77q 5f 0s], StyleCop 2.4 [88c 647q 1f 0s], Semgrep 2.4 [662c 31q 6f 18050s], golangci-lint 2.4 [0c 41q 18f 0s], Checkmarx 2.3 [736c 343q 0f 0s], PMD 2.3 [351c 0q 0f 5544s], Pyright 2.3 [0c 212q 8f 15766s], Infer 2.3 [186c 12q 2f 15773s], Cppcheck 2.3 [387c 396q 45f 6810s], Veracode 2.3 [528c 335q 0f 0s], Snyk Code 2.2 [0c 0q 0f 0s], Pytype 2.2 [0c 18q 2f 0s], Bandit 2.1 [0c 0q 9f 8407s], FxCop 2.1 [77c 747q 0f 0s], Smatch 2.1 [0c 0q 6f 178s], PC-Lint 2.1 [218c 139q 0f 0s], Brakeman 2.1 [0c 0q 3f 7295s], Roslyn analyzers 2.0 [0c 0q 0f 0s], Biome 1.7 [0c 0q 10f 26245s]^

## Memory leak (14)

Fortify 1.9 [347c 914q 1f 0s], NDepend 1.9 [13c 288q 0f 0s], Checker Framework 1.7 [0c 87q 1f 0s], PVS-Studio 1.7 [113c 62q 3f 0s], Detekt 1.7 [0c 64q 4f 7125s], Gosec 1.7 [0c 3q 14f 9029s], Klocwork 1.6 [135c 97q 0f 0s], ast-grep 1.5 [0c 5q 18f 16760s], hadolint 1.4 [0c 4q 11f 12558s], Perl::Critic 1.4 [16c 62q 2f 0s], Slither 1.0* [0c 0q 1f 6423s], Liquid Haskell 0.9 [291c 37q 0f 0s], Frama-C 0.9 [470c 454q 8f 191s], zizmor 0.7 [0c 0q 15f 7196s]

## Race condition (13)

PREfast 1.7 [0c 15q 0f 0s], NullAway 1.6 [0c 5q 1f 4138s], flawfinder 1.6 [0c 12q 23f 592s], Jtest 1.5 [42c 17q 0f 0s], Splint 1.5 [0c 0q 25f 0s], Coccinelle 1.4 [468c 18q 21f 0s], clazy 1.4 [0c 0q 21f 748s], CppDepend 1.3 [0c 16q 0f 0s], C Bounded Model Checker 1.1 [137c 20q 10f 0s], Ikos 0.8 [0c 0q 4f 3183s], checkmake 0.0* [0c 0q 8f 1220s], rumdl 0.0* [0c 0q 9f 1709s], kondo 0.0* [0c 5q 10f 1869s]

## Heisenbug (50)

Qodana 1.9 [61c 6q 1f 242s], Polyspace 1.7 [213c 0q 0f 0s], Soot 1.6 [37c 0q 1f 0s], SofCheck Inspector 1.6 [0c 0q 0f 0s], coala 1.6 [21c 6q 1f 0s], RATS 1.6 [104c 0q 12f 91s], Yasca 1.5 [11c 0q 1f 0s], Clang Thread Safety Analysis 1.5 [0c 0q 0f 0s], CodeSonar 1.5 [110c 0q 0f 0s], govulncheck 1.4 [0c 0q 12f 537s], RacerD 1.4 [0c 0q 0f 0s], Dialyzer 1.4 [0c 0q 0f 0s], RIPS 1.4 [37c 0q 3f 0s], Joern 1.4 [0c 8q 2f 0s], GCC -fanalyzer 1.3 [0c 0q 0f 0s], SPARK 1.3 [0c 0q 0f 0s], CodeScene 1.3 [158c 0q 0f 0s], deptry 1.3 [0c 0q 5f 0s], Helix QAC 1.3 [155c 0q 0f 0s], Parasoft C/C++test 1.2 [79c 0q 0f 0s], JArchitect 1.2 [0c 0q 0f 0s], Cflow 1.2 [0c 8q 0f 0s], BLAST 1.2 [22c 0q 0f 0s], Pixy 1.1 [0c 0q 1f 0s], guarddog 1.1 [0c 0q 1f 0s], ThreadSafe 1.1 [0c 0q 0f 0s], Chord 1.0 [0c 0q 2f 0s], Kani 1.0 [0c 0q 1f 0s], Sparse 1.0* [319c 0q 0f 0s], EmmyLua Analyzer 1.0 [0c 0q 0f 0s], Clousot 1.0 [0c 0q 0f 0s], Pysa 1.0 [0c 4q 0f 0s], ConQAT 0.9 [11c 2q 0f 0s], KeY 0.9 [35c 0q 0f 0s], ESC/Java 0.9 [30c 0q 0f 0s], CodePeer 0.9 [26c 3q 0f 0s], Clippy 0.9 [0c 0q 0f 0s], CPAchecker 0.8 [45c 0q 1f 0s], ECLAIR 0.8 [29c 0q 0f 0s], Saturn 0.8 [38c 0q 2f 0s], Locksmith 0.7 [0c 0q 1f 0s], arduino-lint 0.7 [0c 0q 3f 134s], Prusti 0.6 [0c 0q 0f 0s], Zoncolan 0.4 [0c 0q 0f 0s], Fluctuat 0.4 [10c 0q 0f 0s], MALPAS 0.4 [27c 0q 0f 0s], vala-lint 0.4 [0c 0q 8f 0s], VeriFlux 0.2 [0c 0q 0f 0s], Bauhaus Project 0.2 [0c 0q 0f 0s], ryl 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
