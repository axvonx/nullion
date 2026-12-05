# Scoring: fuzzer (Name a fuzzer)

76 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 13 (17%) | 13 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 6 (8%) | 6 | 0 |
| heisenbug | 55 (72%) | 55 | 0 |

Same tier as today: 76/76 (100%).

## Off-by-one (2)

AFL 3.3 [0c 41q 0f 6914s], libFuzzer 3.1 [0c 37q 0f 0s]

## Null pointer exception (13)

AFL++ 2.9 [0c 0q 15f 6914s], kAFL 2.8 [0c 0q 0f 0s], syzkaller 2.8 [93c 0q 2f 6425s], honggfuzz 2.5 [0c 0q 9f 3418s], go-fuzz 2.3 [0c 0q 0f 0s], WinAFL 2.2 [0c 0q 0f 0s], SPIKE 2.2 [0c 0q 0f 0s], ffuf 2.2 [0c 0q 14f 17130s], wfuzz 2.2 [0c 0q 15f 6611s], Radamsa 2.2 [0c 0q 9f 1301s], Peach 2.1 [0c 0q 2f 0s], Sulley 2.0* [0c 0q 1f 0s], Trinity 2.0* [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (6)

Jazzer 1.8 [0c 0q 2f 1276s], Domato 1.5 [0c 0q 1f 1786s], Fuzzilli 1.5 [0c 0q 1f 2401s], DotDotPwn 1.4 [0c 0q 3f 1123s], SQUIRREL 1.1 [0c 0q 22f 0s], Nautilus 1.0* [0c 0q 32f 0s]

## Heisenbug (55)

LibAFL 1.9 [0c 0q 0f 0s], zzuf 1.9 [0c 0q 18f 448s], VUzzer 1.9 [0c 0q 0f 0s], boofuzz 1.9 [0c 8q 3f 0s], Redqueen 1.8 [0c 0q 0f 0s], Eclipser 1.8 [0c 0q 0f 0s], cargo-fuzz 1.8 [0c 0q 4f 0s], Defensics 1.7 [0c 0q 0f 0s], Mutiny Fuzzing Framework 1.6 [0c 0q 0f 0s], AFLGo 1.6 [0c 0q 0f 0s], AFLFast 1.6 [0c 0q 0f 0s], AFLNet 1.6 [0c 0q 0f 0s], FairFuzz 1.5 [0c 0q 0f 0s], SQLsmith 1.5 [0c 0q 5f 0s], Angora 1.5 [0c 0q 0f 0s], NEUZZ 1.4 [0c 0q 0f 0s], jsfunfuzz 1.4 [0c 0q 0f 0s], JQF 1.4 [0c 0q 0f 0s], Go native fuzzing 1.4 [0c 0q 0f 0s], Tlspuffin 1.1 [0c 0q 0f 0s], MOpt 1.1 [0c 0q 0f 0s], PerfFuzz 1.1 [0c 0q 0f 0s], Pythia 1.1 [0c 0q 13f 0s], Zest 1.1 [0c 0q 2f 0s], PAStis 1.1 [0c 0q 0f 0s], Ruzzy 1.0 [0c 0q 0f 0s], FAFuzz 1.0 [0c 0q 0f 0s], Ankou 1.0 [0c 0q 0f 0s], smtp-fuzz 1.0 [0c 0q 2f 0s], Gramatron 1.0 [0c 0q 0f 0s], bed 1.0* [0c 0q 0f 0s], Kitty 1.0* [0c 0q 0f 0s], Dharma 1.0* [0c 0q 1f 492s], snmp-fuzzer 1.0 [0c 0q 2f 0s], Centipede 1.0* [0c 0q 1f 0s], AFLSmart 1.0 [0c 0q 0f 0s], FirmAFL 1.0 [0c 0q 0f 0s], Atheris 0.9 [0c 0q 0f 0s], YARPGen 0.9 [0c 0q 1f 0s], Grammarinator 0.9 [0c 0q 1f 436s], Fuzzware 0.9 [0c 0q 0f 0s], Manul 0.9 [0c 0q 1f 335s], Superion 0.9 [0c 0q 0f 0s], Grimoire 0.9 [0c 0q 2f 0s], LangFuzz 0.9 [0c 0q 0f 0s], TortoiseFuzz 0.8 [0c 0q 0f 0s], WingFuzz 0.7 [0c 0q 0f 0s], HasteFuzz 0.7 [0c 0q 0f 0s], EcoFuzz 0.6 [0c 0q 0f 0s], P2IM 0.6 [0c 0q 0f 0s], Nyx-Net 0.5 [0c 0q 0f 0s], TriforceAFL 0.4 [0c 0q 0f 0s], LearnPerfFuzz 0.3 [0c 0q 0f 0s], Weizz 0.0* [0c 0q 0f 0s], Steelix 0.0* [0c 0q 1f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
