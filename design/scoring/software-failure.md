# Scoring: software-failure (Name a software failure)

51 answers (Bit Flip and Works on my machine left out); 14 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (10%) | 5 | 0 |
| npe | 28 (55%) | 28 | 0 |
| leak | 2 (4%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 16 (31%) | 17 | 0 |

Same tier as today: 50/51 (98%).

## Off-by-one (5)

Y2K bug 5.9 [0c 0q 0f 0s 37p], Heartbleed 4.9 [0c 168q 0f 0s 226p], Log4Shell 4.8 [0c 15q 0f 0s 85p], Ariane 5 Flight 501 4.7 [2927c 0q 0f 0s 3p], Mars Climate Orbiter 4.6 [0c 0q 0f 0s 24p]

## Null pointer exception (28)

Shellshock 4.0 [0c 43q 1f 0s 1p], Boeing 737 MAX MCAS 4.0* [4996c 0q 0f 0s 3p], Pentium FDIV bug 4.0* [0c 0q 0f 0s 46p], Spectre 4.0* [0c 79q 1f 0s 0p], Meltdown 4.0* [0c 19q 0f 0s 0p], ping of death 3.3 [0c 0q 0f 0s 0p], Dirty COW 3.0 [0c 0q 0f 0s 0p], goto fail bug 3.0* [0c 0q 0f 0s 34p], PrintNightmare 3.0 [0c 0q 0f 0s 2p], BlueKeep 2.8 [0c 0q 0f 0s 1p], Zune 30GB leap year bug 2.7 [0c 0q 0f 0s 0p], Knight Capital 2012 trading loss 2.6 [0c 0q 0f 0s 0p], Knight Capital 2.6 [0c 0q 0f 0s 0p], GPS week number rollover 2.6 [0c 0q 0f 0s 6p], Dirty Pipe 2.4 [0c 0q 0f 0s 0p], Zerologon 2.3 [0c 0q 0f 0s 0p], Cloudbleed 2.3 [267c 0q 0f 0s 22p], Horizon Post Office scandal 2.3 [0c 0q 0f 0s 0p], Windows Metafile vulnerability 2.2 [0c 0q 0f 0s 0p], Stagefright 2.2 [0c 153q 0f 0s 0p], Pentium F00F bug 2.1 [0c 0q 0f 0s 15p], POODLE 2.0 [0c 0q 0f 0s 0p], Therac-25 2.0* [25066c 0q 0f 0s 209p], KRACK 2.0* [0c 0q 1f 0s 0p], Denver International Airport baggage system 2.0* [0c 0q 0f 0s 0p], Mars Polar Lander 2.0* [0c 0q 0f 0s 3p], Patriot missile Dhahran failure 2.0* [0c 0q 0f 0s 0p], Apollo 1202 alarm 2.0* [0c 0q 0f 0s 2p]

## Memory leak (2)

Rowhammer 1.4 [0c 0q 0f 0s 143p], Qantas Flight 72 1.0* [10660c 0q 0f 0s 1p]

## Race condition (0)



## Heisenbug (16)

Mariner 1 1.9 [823c 0q 0f 0s 0p], DROWN attack 1.8 [0c 0q 0f 0s 0p], London Ambulance Service CAD failure 1.8 [0c 0q 0f 0s 0p], Foreshadow 1.7 [0c 0q 0f 0s 7p], Zombieload 1.7 [0c 0q 0f 0s 0p], Ripple20 1.3 [0c 0q 0f 0s 0p], Retbleed 1.2 [0c 0q 0f 0s 5p], Bitcoin value overflow incident 1.1 [0c 0q 0f 0s 0p], Ghost glibc vulnerability 1.0* [0c 0q 0f 0s 0p], Cyrix coma bug 0.8 [0c 0q 0f 0s 0p], LazyFP 0.8 [0c 0q 0f 0s 0p], Clementine 0.8 [761c 4q 0f 0s 0p], Phobos 1 0.8 [0c 0q 0f 0s 0p], Downfall 0.7 [0c 0q 0f 0s 0p], Hertzbleed 0.7 [0c 0q 0f 0s 5p], Intel 386 multiply bug 0.0* [0c 0q 0f 0s 1p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
