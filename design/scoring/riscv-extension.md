# Scoring: riscv-extension (Name a RISC-V extension)

155 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 8 (5%) | 8 | 0 |
| leak | 2 (1%) | 1 | 0 |
| race | 0 (0%) | 24 | 0 |
| heisenbug | 143 (92%) | 120 | 0 |

Same tier as today: 129/155 (83%).

## Off-by-one (2)

C 3.4 [0c 11q 0f 0s 0p], A 3.3 [0c 0q 1f 0s 1p]

## Null pointer exception (8)

M 3.3 [0c 0q 0f 0s 1p], F 3.3 [0c 0q 0f 0s 0p], V extension 3.0 [0c 0q 7f 0s 0p], G 3.0* [0c 0q 0f 0s 27p], I 3.0* [0c 0q 0f 0s 32p], D 2.9 [0c 0q 0f 0s 0p], B 2.2 [0c 7937q 0f 0s 0p], N 2.0* [0c 0q 0f 0s 0p]

## Memory leak (2)

H 1.9 [0c 583q 0f 0s 0p], Zacas 0.9 [0c 358q 0f 0s 3p]

## Race condition (0)



## Heisenbug (143)

Sha 1.9 [0c 0q 0f 0s 0p], Zbb 1.8 [0c 0q 0f 0s 0p], P extension 1.8 [0c 0q 0f 0s 0p], Embedded Base Integer (RV32E) 1.5 [0c 0q 0f 0s 11p], Sv39 1.5 [0c 0q 0f 0s 7p], Zicsr 1.4 [0c 0q 0f 0s 8p], Zca 1.4 [0c 0q 0f 0s 0p], Sv32 1.4 [0c 0q 0f 0s 7p], Zcb 1.1 [0c 0q 0f 0s 0p], J 1.0* [0c 0q 0f 0s 0p], L 1.0* [0c 0q 0f 0s 0p], T 1.0* [0c 0q 0f 0s 0p], Shtvala 0.9 [0c 0q 0f 0s 1p], Zfh 0.9 [0c 0q 0f 0s 0p], Zba 0.8 [0c 0q 0f 0s 0p], Zfinx 0.8 [0c 0q 0f 0s 2p], Zawrs 0.8 [0c 0q 0f 0s 4p], Zbs 0.8 [0c 0q 0f 0s 0p], Smaia 0.7 [0c 0q 0f 0s 1p], Zcmp 0.7 [0c 0q 0f 0s 6p], Svinval 0.7 [0c 0q 0f 0s 3p], Zfa 0.7 [0c 0q 0f 0s 0p], Sstc 0.7 [0c 0q 0f 0s 5p], Zk 0.7 [0c 0q 0f 0s 0p], Ssaia 0.7 [0c 0q 0f 0s 1p], Smrnmi 0.7 [0c 0q 0f 0s 1p], Zbkb 0.7 [0c 0q 0f 0s 2p], Zabha 0.7 [0c 0q 0f 0s 3p], Ztso 0.7 [0c 0q 0f 0s 3p], Zhinx 0.7 [0c 0q 0f 0s 1p], Zicond 0.6 [0c 0q 0f 0s 13p], Zmmul 0.6 [0c 0q 0f 0s 7p], Zcf 0.6 [0c 0q 0f 0s 0p], Zibi 0.6 [0c 0q 0f 0s 1p], Zbkc 0.6 [0c 0q 0f 0s 1p], Shvstvala 0.6 [0c 0q 0f 0s 1p], Svade 0.6 [0c 0q 0f 0s 2p], Zalasr 0.6 [0c 0q 0f 0s 1p], Zbc 0.6 [0c 0q 0f 0s 0p], Zvbb 0.6 [0c 0q 0f 0s 3p], Zkn 0.6 [0c 0q 0f 0s 0p], Smctr 0.6 [0c 0q 0f 0s 1p], Zicfilp 0.5 [0c 0q 0f 0s 1p], Zicfiss 0.5 [0c 0q 0f 0s 1p], Zicboz 0.5 [0c 0q 0f 0s 3p], Svukte 0.5 [0c 0q 0f 0s 0p], Zic64b 0.5 [0c 0q 0f 0s 2p], Shgatpa 0.5 [0c 0q 0f 0s 1p], Zicbop 0.5 [0c 0q 0f 0s 3p], Q 0.5 [0c 0q 0f 0s 0p], Ssctr 0.5 [0c 0q 0f 0s 1p], Zalrsc 0.5 [0c 0q 0f 0s 1p], Zam 0.5 [0c 0q 0f 0s 0p], Zkne 0.5 [0c 0q 0f 0s 1p], Svadu 0.5 [0c 0q 0f 0s 1p], Supm 0.5 [0c 0q 0f 0s 3p], Svbare 0.5 [0c 0q 0f 0s 1p], Smepmp 0.5 [0c 0q 0f 0s 1p], Zifencei 0.5 [0c 0q 0f 0s 5p], Zihintpause 0.5 [0c 0q 0f 0s 3p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
