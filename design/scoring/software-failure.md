# Scoring: software-failure (Name a software failure)

51 answers (Bit Flip and Works on my machine left out); 14 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (10%) | 5 | 0 |
| npe | 28 (55%) | 28 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 17 (33%) | 17 | 0 |

Same tier as today: 51/51 (100%).

## Off-by-one (5)

Y2K bug 5.9 [0c 0q 0f 0s], Heartbleed 4.9 [0c 168q 0f 0s], Log4Shell 4.8 [0c 15q 0f 0s], Ariane 5 Flight 501 4.7 [2927c 0q 0f 0s], Mars Climate Orbiter 4.6 [0c 0q 0f 0s]

## Null pointer exception (28)

Shellshock 4.0 [0c 43q 1f 0s], Boeing 737 MAX MCAS 4.0* [4996c 0q 0f 0s], Pentium FDIV bug 4.0* [0c 0q 0f 0s], Spectre 4.0* [0c 79q 1f 0s], Meltdown 4.0* [0c 19q 0f 0s], Ping of death 3.3 [0c 0q 0f 0s], Dirty COW 3.0 [0c 0q 0f 0s], goto fail bug 3.0* [0c 0q 0f 0s], PrintNightmare 3.0 [0c 0q 0f 0s], BlueKeep 2.8 [0c 0q 0f 0s], Zune 30GB leap year bug 2.7 [0c 0q 0f 0s], Knight Capital 2012 trading loss 2.6 [0c 0q 0f 0s], Knight Capital 2.6 [0c 0q 0f 0s], GPS week number rollover 2.6 [0c 0q 0f 0s], Dirty Pipe 2.4 [0c 0q 0f 0s], Zerologon 2.3 [0c 0q 0f 0s], Cloudbleed 2.3 [267c 0q 0f 0s], Horizon Post Office scandal 2.3 [0c 0q 0f 0s], Windows Metafile vulnerability 2.2 [0c 0q 0f 0s], Stagefright 2.2 [0c 153q 0f 0s], Pentium F00F bug 2.1 [0c 0q 0f 0s], POODLE 2.0 [0c 0q 0f 0s], Therac-25 2.0* [25066c 0q 0f 0s], KRACK 2.0* [0c 0q 1f 0s], Denver International Airport baggage system 2.0* [0c 0q 0f 0s], Mars Polar Lander 2.0* [0c 0q 0f 0s], Patriot missile Dhahran failure 2.0* [0c 0q 0f 0s], Apollo 1202 alarm 2.0* [0c 0q 0f 0s]

## Memory leak (1)

Qantas Flight 72 1.0* [10660c 0q 0f 0s]

## Race condition (0)



## Heisenbug (17)

Mariner 1 1.9 [823c 0q 0f 0s], DROWN attack 1.8 [0c 0q 0f 0s], London Ambulance Service CAD failure 1.8 [0c 0q 0f 0s], Foreshadow 1.7 [0c 0q 0f 0s], Zombieload 1.7 [0c 0q 0f 0s], Rowhammer 1.4 [0c 0q 0f 0s], Excel gene name bug 1.4 [0c 0q 0f 0s], Retbleed 1.2 [0c 0q 0f 0s], Bitcoin value overflow incident 1.1 [0c 0q 0f 0s], Ghost glibc vulnerability 1.0* [0c 0q 0f 0s], Cyrix coma bug 0.8 [0c 0q 0f 0s], LazyFP 0.8 [0c 0q 0f 0s], Clementine 0.8 [761c 4q 0f 0s], Phobos 1 0.8 [0c 0q 0f 0s], Downfall 0.7 [0c 0q 0f 0s], Hertzbleed 0.7 [0c 0q 0f 0s], Intel 386 multiply bug 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
