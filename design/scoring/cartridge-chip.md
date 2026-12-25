# Scoring: cartridge-chip (Name a cartridge enhancement chip or mapper)

111 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 3 (3%) | 3 | 0 |
| leak | 0 (0%) | 6 | 0 |
| race | 0 (0%) | 36 | 0 |
| heisenbug | 106 (95%) | 64 | 0 |

Same tier as today: 69/111 (62%).

## Off-by-one (2)

Super FX 2.7 [2889c 0q 0f 0s 0p], MMC1 2.5 [0c 0q 0f 0s 0p]

## Null pointer exception (3)

MMC3 2.4 [0c 23q 0f 0s 0p], MBC1 2.2 [0c 0q 0f 0s 0p], UxROM 2.1 [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (106)

MBC3 1.9 [0c 0q 0f 0s 0p], F8 1.7 [0c 0q 0f 0s 0p], Action 53 1.6 [0c 0q 0f 0s 0p], AxROM 1.6 [0c 0q 0f 0s 0p], MBC2 1.6 [0c 0q 0f 0s 0p], Sega mapper 1.6 [0c 0q 0f 0s 0p], F4 1.6 [0c 0q 0f 0s 0p], Sunsoft FME-7 1.5 [0c 0q 0f 0s 0p], CNROM 1.5 [0c 0q 0f 0s 0p], MBC5 1.4 [0c 0q 0f 0s 0p], NROM 1.4 [0c 0q 0f 0s 0p], VRC3 1.3 [0c 0q 0f 0s 0p], VRC2 1.3 [0c 0q 0f 0s 0p], SA-1 1.3 [0c 0q 0f 0s 0p], MMC2 1.3 [0c 0q 0f 0s 0p], Rainbow 1.3 [0c 0q 0f 0s 0p], Color Dreams 1.3 [0c 0q 0f 0s 0p], Realtec mapper 1.3 [0c 0q 0f 0s 0p], VRC6 1.2 [0c 0q 0f 0s 0p], GxROM 1.2 [0c 0q 0f 0s 0p], Sachen MMC1 1.2 [0c 0q 0f 0s 0p], BNROM 1.2 [0c 0q 0f 0s 0p], Codemasters mapper 1.2 [0c 0q 0f 0s 0p], Superchip 1.1 [0c 0q 0f 0s 0p], Hitek 1.1 [0c 0q 0f 0s 0p], Sunsoft 4 1.1 [0c 0q 0f 0s 0p], DSP-2 1.1 [0c 0q 0f 0s 0p], VRC1 1.1 [0c 0q 0f 0s 0p], DSP-3 1.1 [0c 0q 0f 0s 0p], Namco 163 1.1 [0c 0q 0f 0s 0p], SPC7110 1.1 [0c 0q 0f 0s 0p], MSU-1 1.1 [0c 0q 0f 0s 0p], DPC 1.1 [0c 0q 0f 0s 0p], F6 1.0 [0c 0q 0f 0s 0p], MMC4 1.0 [0c 0q 0f 0s 0p], DSP-1 1.0 [0c 0q 0f 0s 0p], 3F 1.0* [0c 0q 0f 0s 0p], E7 1.0* [0c 0q 0f 0s 0p], FE 1.0* [0c 0q 0f 0s 0p], DSP-4 1.0 [0c 0q 0f 0s 0p], Namco 175 0.9 [0c 0q 0f 0s 0p], VRC5 0.9 [0c 0q 0f 0s 0p], S-DD1 0.9 [0c 0q 0f 0s 0p], VRC7 0.9 [0c 0q 0f 0s 0p], NEO-SMA 0.9 [0c 0q 0f 0s 0p], Tengen RAMBO-1 0.9 [0c 0q 0f 0s 0p], M161 0.9 [0c 0q 0f 0s 0p], E0 0.9 [0c 0q 0f 0s 0p], NES-EVENT 0.9 [0c 0q 0f 0s 0p], Sunsoft 5B 0.9 [0c 0q 0f 0s 0p], MMM01 0.9 [0c 0q 0f 0s 0p], CPROM 0.8 [0c 0q 0f 0s 0p], MAD-1 0.8 [0c 0q 0f 0s 0p], NINA-001 0.8 [0c 0q 0f 0s 0p], HuC-1 0.8 [0c 0q 0f 0s 0p], OBC-1 0.8 [0c 0q 0f 0s 0p], SVP 0.8 [0c 0q 0f 0s 0p], VRC4 0.8 [0c 0q 0f 0s 0p], ASCII16 0.8 [0c 0q 0f 0s 0p], MX15001 0.8 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
