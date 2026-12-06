# Scoring: riscv-extension (Name a RISC-V extension)

77 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 7 (9%) | 7 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 67 (87%) | 67 | 0 |

Same tier as today: 77/77 (100%).

## Off-by-one (2)

C 3.4 [0c 11q 0f 0s 0p], A 3.3 [0c 0q 1f 0s 1p]

## Null pointer exception (7)

M 3.3 [0c 0q 0f 0s 1p], F 3.3 [0c 0q 0f 0s 0p], V extension 3.0 [0c 0q 7f 0s 0p], G 3.0* [0c 0q 0f 0s 27p], I 3.0* [0c 0q 0f 0s 32p], D 2.9 [0c 0q 0f 0s 0p], B 2.2 [0c 7937q 0f 0s 0p]

## Memory leak (1)

H 1.9 [0c 583q 0f 0s 0p]

## Race condition (0)



## Heisenbug (67)

Zbb 1.8 [0c 0q 0f 0s 0p], P extension 1.8 [0c 0q 0f 0s 0p], Zicsr 1.4 [0c 0q 0f 0s 8p], Zca 1.4 [0c 0q 0f 0s 0p], Zcb 1.1 [0c 0q 0f 0s 0p], Zacas 0.9 [0c 0q 0f 0s 3p], Zfh 0.9 [0c 0q 0f 0s 0p], Zba 0.8 [0c 0q 0f 0s 0p], Zfinx 0.8 [0c 0q 0f 0s 2p], Zawrs 0.8 [0c 0q 0f 0s 4p], Zbs 0.8 [0c 0q 0f 0s 0p], Zcmp 0.7 [0c 0q 0f 0s 6p], Svinval 0.7 [0c 0q 0f 0s 3p], Zfa 0.7 [0c 0q 0f 0s 0p], Sstc 0.7 [0c 0q 0f 0s 5p], Zk 0.7 [0c 0q 0f 0s 0p], Ssaia 0.7 [0c 0q 0f 0s 1p], Zbkb 0.7 [0c 0q 0f 0s 2p], Zabha 0.7 [0c 0q 0f 0s 3p], Ztso 0.7 [0c 0q 0f 0s 3p], Zhinx 0.7 [0c 0q 0f 0s 1p], Zicond 0.6 [0c 0q 0f 0s 13p], Zmmul 0.6 [0c 0q 0f 0s 7p], Zcf 0.6 [0c 0q 0f 0s 0p], Zbkc 0.6 [0c 0q 0f 0s 1p], Zbc 0.6 [0c 0q 0f 0s 0p], Zvbb 0.6 [0c 0q 0f 0s 3p], Zkn 0.6 [0c 0q 0f 0s 0p], Zicfilp 0.5 [0c 0q 0f 0s 1p], Zicfiss 0.5 [0c 0q 0f 0s 1p], Zicboz 0.5 [0c 0q 0f 0s 3p], Zicbop 0.5 [0c 0q 0f 0s 3p], Q 0.5 [0c 0q 0f 0s 0p], Zkne 0.5 [0c 0q 0f 0s 1p], Smepmp 0.5 [0c 0q 0f 0s 1p], Zifencei 0.5 [0c 0q 0f 0s 5p], Zihintpause 0.5 [0c 0q 0f 0s 3p], Zicbom 0.5 [0c 0q 0f 0s 3p], Zihpm 0.5 [0c 0q 0f 0s 4p], Zicntr 0.4 [0c 0q 0f 0s 5p], Zkr 0.4 [0c 0q 0f 0s 0p], Zvfh 0.4 [0c 0q 0f 0s 2p], Zksh 0.4 [0c 0q 0f 0s 1p], Zvl128b 0.4 [0c 0q 0f 0s 1p], Sdtrig 0.4 [0c 0q 0f 0s 1p], Zfhmin 0.4 [0c 0q 0f 0s 3p], Svnapot 0.4 [0c 0q 0f 0s 5p], Zkt 0.4 [0c 0q 0f 0s 0p], Zcd 0.4 [0c 0q 0f 0s 0p], Zvknha 0.4 [0c 0q 0f 0s 2p], Zve32x 0.3 [0c 0q 0f 0s 1p], Zknd 0.3 [0c 0q 0f 0s 1p], Zksed 0.3 [0c 0q 0f 0s 1p], Zks 0.3 [0c 0q 0f 0s 0p], Zknh 0.3 [0c 0q 0f 0s 1p], Zdinx 0.3 [0c 0q 0f 0s 1p], Smstateen 0.3 [0c 0q 0f 0s 1p], Zvbc 0.3 [0c 0q 0f 0s 1p], Zvkg 0.3 [0c 0q 0f 0s 1p], Zvkned 0.3 [0c 0q 0f 0s 1p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
