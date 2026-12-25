# Scoring: fuzzer (Name a fuzzer)

255 answers (Bit Flip and Works on my machine left out); 30 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 19 (7%) | 19 | 0 |
| leak | 4 (2%) | 4 | 0 |
| race | 8 (3%) | 8 | 0 |
| heisenbug | 222 (87%) | 222 | 0 |

Same tier as today: 255/255 (100%).

## Off-by-one (2)

AFL 3.3 [0c 41q 0f 6914s 11p], libFuzzer 3.1 [0c 37q 0f 0s 13p]

## Null pointer exception (19)

AFL++ 2.9 [0c 0q 15f 6914s 15p], kAFL 2.8 [0c 0q 0f 0s 0p], syzkaller 2.8 [93c 0q 2f 6425s 13p], DIE 2.6 [0c 0q 0f 0s 0p], DARWIN 2.6 [0c 426q 1f 0s 0p], honggfuzz 2.5 [0c 0q 9f 3418s 3p], go-fuzz 2.3 [0c 0q 0f 0s 0p], CLsmith 2.3 [0c 0q 0f 0s 0p], WinAFL 2.2 [0c 0q 0f 0s 1p], SPIKE 2.2 [0c 0q 0f 0s 0p], ffuf 2.2 [0c 0q 14f 17130s 4p], wfuzz 2.2 [0c 0q 15f 6611s 1p], Radamsa 2.2 [0c 0q 9f 1301s 0p], Peach 2.1 [0c 0q 2f 0s 0p], SyzGen 2.1 [0c 0q 0f 0s 0p], afl.rs 2.0 [0c 0q 0f 0s 0p], Sulley 2.0* [0c 0q 1f 0s 0p], Trinity 2.0* [0c 0q 0f 0s 0p], Mayhem 2.0* [0c 0q 1f 0s 0p]

## Memory leak (4)

RESTler 1.5 [0c 261q 1f 0s 0p], Janus 1.3 [0c 210q 6f 0s 0p], FANS 0.0* [0c 1105q 0f 0s 0p], LOKI 0.0* [0c 620q 0f 0s 0p]

## Race condition (8)

Echidna 1.9 [0c 0q 3f 3208s 0p], Jazzer 1.8 [0c 0q 2f 1276s 0p], Domato 1.5 [0c 0q 1f 1786s 0p], Fuzzilli 1.5 [0c 0q 1f 2401s 10p], Medusa 1.5 [0c 13q 0f 0s 0p], DotDotPwn 1.4 [0c 0q 3f 1123s 0p], SQUIRREL 1.1 [0c 0q 22f 0s 0p], Nautilus 1.0* [0c 0q 32f 0s 0p]

## Heisenbug (222)

LibAFL 1.9 [0c 0q 0f 0s 4p], zzuf 1.9 [0c 0q 18f 448s 0p], VUzzer 1.9 [0c 0q 0f 0s 0p], boofuzz 1.9 [0c 8q 3f 0s 0p], afl-compiler-fuzzer 1.9 [0c 0q 0f 0s 0p], tlsfuzzer 1.9 [0c 0q 1f 640s 0p], Redqueen 1.8 [0c 0q 0f 0s 0p], Eclipser 1.8 [0c 0q 0f 0s 0p], cargo-fuzz 1.8 [0c 0q 4f 0s 0p], Fuzzinator 1.8 [0c 0q 0f 0s 0p], KernelFuzzer 1.8 [0c 0q 0f 0s 0p], FuzzNG 1.8 [0c 0q 0f 0s 0p], Defensics 1.7 [0c 0q 0f 0s 2p], crashme 1.7 [0c 0q 5f 0s 0p], Driller 1.6 [0c 0q 0f 0s 0p], Mutiny Fuzzing Framework 1.6 [0c 0q 0f 0s 0p], AFL-Pin 1.6 [0c 0q 0f 0s 0p], Shellphish Fuzzer 1.6 [0c 0q 0f 0s 0p], APIFuzzer 1.6 [0c 0q 0f 0s 0p], AFLGo 1.6 [0c 0q 0f 0s 0p], DIFUZE 1.6 [0c 0q 0f 0s 0p], beSTORM 1.6 [0c 0q 0f 0s 0p], SQLancer 1.6 [0c 0q 1f 0s 3p], AFLFast 1.6 [0c 0q 0f 0s 0p], AFLNet 1.6 [0c 0q 0f 0s 1p], Crowbar 1.6 [0c 0q 0f 0s 0p], JBroFuzz 1.5 [0c 0q 1f 0s 0p], FairFuzz 1.5 [0c 0q 0f 0s 0p], Mutiny 1.5 [0c 0q 0f 0s 0p], SQLsmith 1.5 [0c 0q 5f 0s 1p], Angora 1.5 [0c 0q 0f 0s 0p], MEUZZ 1.5 [0c 0q 0f 0s 0p], KRACE 1.4 [0c 0q 0f 0s 0p], Jazzer.js 1.4 [0c 0q 0f 0s 0p], NEUZZ 1.4 [0c 0q 0f 0s 0p], uniofuzz 1.4 [0c 0q 1f 0s 0p], capfuzz 1.4 [0c 0q 1f 64s 0p], jsfunfuzz 1.4 [0c 0q 0f 0s 1p], ConFuzzius 1.4 [0c 0q 0f 0s 0p], JQF 1.4 [0c 0q 0f 0s 0p], Go native fuzzing 1.4 [0c 0q 0f 0s 0p], CollAFL 1.4 [0c 0q 0f 0s 0p], Grizzly 1.3 [0c 0q 0f 0s 0p], Fuzzotron 1.3 [0c 0q 0f 0s 0p], ContractFuzzer 1.3 [0c 0q 0f 0s 0p], easyfuzzer 1.3 [0c 0q 1f 0s 0p], Fuzz4All 1.3 [0c 0q 0f 0s 0p], Razzer 1.3 [0c 0q 0f 0s 0p], SGFuzz 1.3 [0c 0q 0f 0s 0p], HyperCube 1.3 [0c 0q 4f 0s 0p], MiniFuzz 1.3 [0c 0q 0f 0s 0p], python-afl 1.2 [0c 0q 0f 0s 1p], T-Fuzz 1.2 [0c 0q 0f 0s 0p], Skyfire 1.2 [0c 0q 0f 0s 0p], Fluffy 1.2 [0c 0q 1f 0s 0p], IOCTL Fuzzer 1.2 [0c 0q 0f 0s 0p], Matryoshka 1.2 [0c 0q 0f 0s 0p], WINNIE 1.2 [0c 0q 0f 0s 0p], GraphicsFuzz 1.2 [0c 0q 0f 0s 0p], EvoMaster 1.2 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
