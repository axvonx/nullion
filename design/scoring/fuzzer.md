# Scoring: fuzzer (Name a fuzzer)

76 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 13 (17%) | 13 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 6 (8%) | 6 | 0 |
| heisenbug | 55 (72%) | 55 | 0 |

Same tier as today: 76/76 (100%).

## Off-by-one (2)

AFL 3.3 [0c 41q 0f 6914s 11p], libFuzzer 3.1 [0c 37q 0f 0s 13p]

## Null pointer exception (13)

AFL++ 2.9 [0c 0q 15f 6914s 15p], kAFL 2.8 [0c 0q 0f 0s 0p], syzkaller 2.8 [93c 0q 2f 6425s 13p], honggfuzz 2.5 [0c 0q 9f 3418s 3p], go-fuzz 2.3 [0c 0q 0f 0s 0p], WinAFL 2.2 [0c 0q 0f 0s 1p], SPIKE 2.2 [0c 0q 0f 0s 0p], ffuf 2.2 [0c 0q 14f 17130s 4p], wfuzz 2.2 [0c 0q 15f 6611s 1p], Radamsa 2.2 [0c 0q 9f 1301s 0p], Peach 2.1 [0c 0q 2f 0s 0p], Sulley 2.0* [0c 0q 1f 0s 0p], Trinity 2.0* [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (6)

Jazzer 1.8 [0c 0q 2f 1276s 0p], Domato 1.5 [0c 0q 1f 1786s 0p], Fuzzilli 1.5 [0c 0q 1f 2401s 10p], DotDotPwn 1.4 [0c 0q 3f 1123s 0p], SQUIRREL 1.1 [0c 0q 22f 0s 0p], Nautilus 1.0* [0c 0q 32f 0s 0p]

## Heisenbug (55)

LibAFL 1.9 [0c 0q 0f 0s 4p], zzuf 1.9 [0c 0q 18f 448s 0p], VUzzer 1.9 [0c 0q 0f 0s 0p], boofuzz 1.9 [0c 8q 3f 0s 0p], Redqueen 1.8 [0c 0q 0f 0s 0p], Eclipser 1.8 [0c 0q 0f 0s 0p], cargo-fuzz 1.8 [0c 0q 4f 0s 0p], Defensics 1.7 [0c 0q 0f 0s 2p], Mutiny Fuzzing Framework 1.6 [0c 0q 0f 0s 0p], AFLGo 1.6 [0c 0q 0f 0s 0p], AFLFast 1.6 [0c 0q 0f 0s 0p], AFLNet 1.6 [0c 0q 0f 0s 1p], FairFuzz 1.5 [0c 0q 0f 0s 0p], SQLsmith 1.5 [0c 0q 5f 0s 1p], Angora 1.5 [0c 0q 0f 0s 0p], NEUZZ 1.4 [0c 0q 0f 0s 0p], jsfunfuzz 1.4 [0c 0q 0f 0s 1p], JQF 1.4 [0c 0q 0f 0s 0p], Go native fuzzing 1.4 [0c 0q 0f 0s 0p], Tlspuffin 1.1 [0c 0q 0f 0s 0p], MOpt 1.1 [0c 0q 0f 0s 0p], PerfFuzz 1.1 [0c 0q 0f 0s 0p], Pythia 1.1 [0c 0q 13f 0s 0p], Zest 1.1 [0c 0q 2f 0s 0p], PAStis 1.1 [0c 0q 0f 0s 0p], Ruzzy 1.0 [0c 0q 0f 0s 2p], FAFuzz 1.0 [0c 0q 0f 0s 0p], Ankou 1.0 [0c 0q 0f 0s 0p], smtp-fuzz 1.0 [0c 0q 2f 0s 0p], Gramatron 1.0 [0c 0q 0f 0s 0p], bed 1.0* [0c 0q 0f 0s 0p], Kitty 1.0* [0c 0q 0f 0s 0p], Dharma 1.0* [0c 0q 1f 492s 0p], snmp-fuzzer 1.0 [0c 0q 2f 0s 0p], Centipede 1.0* [0c 0q 1f 0s 0p], AFLSmart 1.0 [0c 0q 0f 0s 0p], FirmAFL 1.0 [0c 0q 0f 0s 0p], Atheris 0.9 [0c 0q 0f 0s 0p], YARPGen 0.9 [0c 0q 1f 0s 1p], Grammarinator 0.9 [0c 0q 1f 436s 0p], Fuzzware 0.9 [0c 0q 0f 0s 1p], Manul 0.9 [0c 0q 1f 335s 0p], Superion 0.9 [0c 0q 0f 0s 0p], Grimoire 0.9 [0c 0q 2f 0s 0p], LangFuzz 0.9 [0c 0q 0f 0s 1p], TortoiseFuzz 0.8 [0c 0q 0f 0s 0p], WingFuzz 0.7 [0c 0q 0f 0s 0p], HasteFuzz 0.7 [0c 0q 0f 0s 0p], EcoFuzz 0.6 [0c 0q 0f 0s 0p], P2IM 0.6 [0c 0q 0f 0s 0p], Nyx-Net 0.5 [0c 0q 0f 0s 0p], TriforceAFL 0.4 [0c 0q 0f 0s 0p], LearnPerfFuzz 0.3 [0c 0q 0f 0s 0p], Weizz 0.0* [0c 0q 0f 0s 0p], Steelix 0.0* [0c 0q 1f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
