# Scoring: static-analysis-tool (Name a static analysis tool)

115 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 36 (31%) | 36 | 0 |
| leak | 14 (12%) | 14 | 0 |
| race | 15 (13%) | 13 | 0 |
| heisenbug | 48 (42%) | 50 | 0 |

Same tier as today: 113/115 (98%).

## Off-by-one (2)

Lint 4.7 [4497c 0q 0f 0s 0p], ESLint 4.5 [374c 6839q 6f 27661s 411p]

## Null pointer exception (36)

SonarQube 4.3 [5087c 11957q 6f 11228s 95p], Pylint 4.1 [178c 1747q 0f 0s 68p], mypy 4.0* [0c 2525q 36f 20743s 359p], JSHint 3.4 [35c 980q 2f 0s 0p], flake8 3.1 [0c 415q 33f 3836s 41p], JSLint 3.1 [109c 1002q 2f 487s 18p], Clang-Tidy 3.0 [0c 436q 0f 0s 0p], shellcheck 3.0 [0c 90q 33f 40400s 115p], Flow 3.0 [0c 0q 0f 0s 0p], FindBugs 2.9 [99c 1003q 7f 3972s 5p], Coverity 2.9 [783c 325q 2f 28s 40p], Clang Static Analyzer 2.8 [0c 299q 1f 0s 0p], Checkstyle 2.7 [66c 1330q 10f 9675s 12p], pycodestyle 2.6 [0c 53q 0f 0s 0p], staticcheck 2.6 [0c 0q 9f 6943s 14p], Cpplint 2.6 [127c 52q 6f 0s 1p], RuboCop 2.5 [0c 465q 13f 12924s 54p], CodeQL 2.4 [224c 77q 5f 0s 79p], StyleCop 2.4 [88c 647q 1f 0s 6p], Semgrep 2.4 [662c 31q 6f 18050s 159p], golangci-lint 2.4 [0c 41q 18f 0s 54p], Checkmarx 2.3 [736c 343q 0f 0s 34p], PMD 2.3 [351c 0q 0f 5544s 0p], Pyright 2.3 [0c 212q 8f 15766s 231p], Infer 2.3 [186c 12q 2f 15773s 2p], Cppcheck 2.3 [387c 396q 45f 6810s 17p], Veracode 2.3 [528c 335q 0f 0s 26p], Snyk Code 2.2 [0c 0q 0f 0s 1p], Pytype 2.2 [0c 18q 2f 0s 17p], Bandit 2.1 [0c 0q 9f 8407s 0p], FxCop 2.1 [77c 747q 0f 0s 1p], Smatch 2.1 [0c 0q 6f 178s 2p], PC-Lint 2.1 [218c 139q 0f 0s 2p], Brakeman 2.1 [0c 0q 3f 7295s 0p], Roslyn analyzers 2.0 [0c 0q 0f 0s 11p], Biome 1.7 [0c 0q 10f 26245s 0p]^

## Memory leak (14)

Fortify 1.9 [347c 914q 1f 0s 0p], NDepend 1.9 [13c 288q 0f 0s 5p], Checker Framework 1.7 [0c 87q 1f 0s 0p], PVS-Studio 1.7 [113c 62q 3f 0s 27p], Detekt 1.7 [0c 64q 4f 7125s 7p], Gosec 1.7 [0c 3q 14f 9029s 3p], Klocwork 1.6 [135c 97q 0f 0s 0p], ast-grep 1.5 [0c 5q 18f 16760s 84p], hadolint 1.4 [0c 4q 11f 12558s 2p], Perl::Critic 1.4 [16c 62q 2f 0s 2p], Slither 1.0* [0c 0q 1f 6423s 0p], Liquid Haskell 0.9 [291c 37q 0f 0s 24p], Frama-C 0.9 [470c 454q 8f 191s 35p], zizmor 0.7 [0c 0q 15f 7196s 43p]

## Race condition (15)

PREfast 1.7 [0c 15q 0f 0s 2p], NullAway 1.6 [0c 5q 1f 4138s 8p], flawfinder 1.6 [0c 12q 23f 592s 2p], Jtest 1.5 [42c 17q 0f 0s 0p], Splint 1.5 [0c 0q 25f 0s 0p], Coccinelle 1.4 [468c 18q 21f 0s 37p], govulncheck 1.4 [0c 0q 12f 537s 32p], clazy 1.4 [0c 0q 21f 748s 1p], SPARK 1.3 [0c 0q 0f 0s 39p], CppDepend 1.3 [0c 16q 0f 0s 1p], C Bounded Model Checker 1.1 [137c 20q 10f 0s 26p], Ikos 0.8 [0c 0q 4f 3183s 0p], checkmake 0.0* [0c 0q 8f 1220s 3p], rumdl 0.0* [0c 0q 9f 1709s 7p], kondo 0.0* [0c 5q 10f 1869s 9p]

## Heisenbug (48)

Qodana 1.9 [61c 6q 1f 242s 5p], Polyspace 1.7 [213c 0q 0f 0s 5p], Soot 1.6 [37c 0q 1f 0s 0p], SofCheck Inspector 1.6 [0c 0q 0f 0s 1p], coala 1.6 [21c 6q 1f 0s 0p], RATS 1.6 [104c 0q 12f 91s 0p], Yasca 1.5 [11c 0q 1f 0s 0p], Clang Thread Safety Analysis 1.5 [0c 0q 0f 0s 0p], CodeSonar 1.5 [110c 0q 0f 0s 1p], RacerD 1.4 [0c 0q 0f 0s 0p], Dialyzer 1.4 [0c 0q 0f 0s 0p], RIPS 1.4 [37c 0q 3f 0s 0p], Joern 1.4 [0c 8q 2f 0s 8p], GCC -fanalyzer 1.3 [0c 0q 0f 0s 9p], CodeScene 1.3 [158c 0q 0f 0s 8p], deptry 1.3 [0c 0q 5f 0s 2p], Helix QAC 1.3 [155c 0q 0f 0s 0p], Parasoft C/C++test 1.2 [79c 0q 0f 0s 0p], JArchitect 1.2 [0c 0q 0f 0s 0p], Cflow 1.2 [0c 8q 0f 0s 0p], BLAST 1.2 [22c 0q 0f 0s 0p], Pixy 1.1 [0c 0q 1f 0s 0p], guarddog 1.1 [0c 0q 1f 0s 3p], ThreadSafe 1.1 [0c 0q 0f 0s 0p], Chord 1.0 [0c 0q 2f 0s 0p], Kani 1.0 [0c 0q 1f 0s 0p], Sparse 1.0* [319c 0q 0f 0s 0p], EmmyLua Analyzer 1.0 [0c 0q 0f 0s 1p], Clousot 1.0 [0c 0q 0f 0s 0p], Pysa 1.0 [0c 4q 0f 0s 1p], ConQAT 0.9 [11c 2q 0f 0s 1p], KeY 0.9 [35c 0q 0f 0s 0p], ESC/Java 0.9 [30c 0q 0f 0s 0p], CodePeer 0.9 [26c 3q 0f 0s 6p], Clippy 0.9 [0c 0q 0f 0s 0p], CPAchecker 0.8 [45c 0q 1f 0s 1p], ECLAIR 0.8 [29c 0q 0f 0s 0p], Saturn 0.8 [38c 0q 2f 0s 0p], Locksmith 0.7 [0c 0q 1f 0s 0p], arduino-lint 0.7 [0c 0q 3f 134s 0p], Prusti 0.6 [0c 0q 0f 0s 10p], Zoncolan 0.4 [0c 0q 0f 0s 1p], Fluctuat 0.4 [10c 0q 0f 0s 1p], MALPAS 0.4 [27c 0q 0f 0s 1p], vala-lint 0.4 [0c 0q 8f 0s 0p], VeriFlux 0.2 [0c 0q 0f 0s 0p], Bauhaus Project 0.2 [0c 0q 0f 0s 0p], ryl 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
