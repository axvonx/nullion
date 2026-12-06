# Scoring: debugger (Name a debugger)

83 answers (Bit Flip and Works on my machine left out); 11 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 13 (16%) | 13 | 0 |
| leak | 14 (17%) | 14 | 0 |
| race | 8 (10%) | 8 | 0 |
| heisenbug | 47 (57%) | 47 | 0 |

Same tier as today: 83/83 (100%).

## Off-by-one (1)

gdb 4.5 [2062c 0q 0f 0s 0p]

## Null pointer exception (13)

pdb 4.0* [0c 0q 0f 0s 0p], Firebug 3.0* [247c 0q 1f 0s 0p], WinDbg 2.7 [849c 2985q 1f 0s 68p], DEBUG 2.7 [409c 53409q 0f 0s 7p], lldb 2.7 [498c 1965q 0f 0s 134p], Delve 2.3 [0c 0q 21f 24989s 0p], OllyDbg 2.3 [502c 276q 4f 0s 13p], ipdb 2.2 [0c 193q 1f 1973s 9p], x64dbg 2.2 [455c 27q 5f 50419s 9p], sdb 2.1 [0c 0q 0f 0s 0p], CodeView 2.0 [145c 21q 0f 0s 11p], ADB 2.0* [0c 0q 0f 0s 0p], crash 2.0* [0c 0q 0f 0s 0p]

## Memory leak (14)

gdbserver 2.0 [260c 426q 0f 0s 7p], Xdebug 1.9 [61c 3608q 19f 3420s 8p], cgdb 1.7 [0c 36q 27f 1854s 3p], pwndbg 1.7 [0c 0q 5f 11259s 3p], GEF 1.6 [0c 0q 0f 8456s 0p], byebug 1.6 [0c 119q 15f 3354s 4p], RenderDoc 1.5 [218c 36q 14f 11364s 25p], KGDB 1.4 [64c 75q 0f 0s 5p], gdb-dashboard 1.4 [0c 0q 5f 12293s 0p], Lauterbach TRACE32 1.3 [0c 221q 1f 0s 10p], PuDB 1.3 [0c 38q 12f 3255s 8p], OpenOCD 1.1 [0c 301q 29f 0s 11p], gdbgui 1.0 [0c 0q 5f 10367s 0p], cuda-gdb 1.0 [0c 89q 1f 0s 6p]

## Race condition (8)

EDB 1.3 [0c 0q 8f 3010s 1p], TotalView 1.3 [0c 27q 1f 0s 3p], KDbg 1.2 [0c 25q 14f 115s 2p], drgn 1.0* [0c 0q 10f 2136s 1p], Opera Dragonfly 0.9 [40c 28q 0f 0s 0p], BugStalker 0.7 [0c 0q 3f 1432s 2p], VOGL 0.6 [0c 0q 1f 1433s 0p], gdlv 0.0* [0c 0q 3f 1426s 0p]

## Heisenbug (47)

dbx 2.0 [83c 0q 0f 0s 0p], Turbo Debugger 1.9 [0c 0q 0f 0s 7p], jdb 1.8 [0c 0q 0f 0s 0p], Xpediter 1.8 [0c 0q 0f 0s 0p], KD 1.8 [0c 0q 0f 0s 1p], xxgdb 1.7 [0c 0q 9f 0s 0p], Immunity Debugger 1.7 [0c 0q 0f 0s 0p], mdb 1.6 [0c 0q 0f 0s 0p], Nemiver 1.5 [0c 0q 8f 0s 0p], PEDA 1.5 [0c 0q 4f 0s 0p], kdb 1.5 [0c 0q 0f 0s 0p], Venkman 1.4 [0c 1q 1f 0s 4p], rr 1.4 [100c 0q 0f 0s 0p], Intel Debugger 1.4 [0c 0q 0f 0s 0p], Sourcer 1.4 [0c 0q 0f 0s 0p], Edebug 1.4 [0c 0q 0f 0s 6p], DDD 1.3 [165c 0q 0f 0s 0p], kadb 1.3 [0c 0q 0f 0s 1p], xmon 1.2 [0c 0q 3f 0s 0p], bashdb 1.2 [0c 3q 11f 100s 4p], SADE 1.2 [0c 0q 0f 0s 0p], SYMDEB 1.1 [0c 0q 0f 0s 0p], GDBtk 1.0 [0c 0q 0f 0s 0p], Arm DDT 1.0 [41c 0q 0f 0s 1p], gf 1.0* [0c 0q 0f 0s 0p], Insight 1.0* [0c 0q 2f 0s 0p], DDB 1.0* [0c 0q 0f 0s 0p], Seer 1.0 [0c 0q 0f 0s 0p], Pernosco 0.9 [0c 0q 0f 0s 8p], ugdb 0.9 [0c 0q 4f 0s 0p], Omniscient Debugger 0.9 [1095c 0q 0f 0s 1p], MacsBug 0.8 [107c 0q 0f 0s 4p], Microsoft Script Debugger 0.8 [29c 0q 0f 0s 0p], Ladebug 0.8 [0c 0q 0f 0s 0p], UPS 0.8 [0c 0q 0f 0s 0p], GUD 0.8 [0c 0q 0f 0s 1p], FusionDebug 0.8 [0c 0q 0f 0s 0p], HyperDbg 0.7 [0c 0q 0f 0s 0p], SIMMON 0.7 [62c 0q 0f 0s 0p], Remedy Debugger 0.6 [39c 0q 0f 0s 0p], Jinx Debugger 0.6 [30c 0q 0f 0s 0p], ROCgdb 0.6 [0c 0q 2f 80s 3p], UndoDB 0.5 [0c 0q 0f 0s 3p], Ozone 0.5 [0c 0q 1f 0s 0p], Jasik Debugger 0.3 [11c 0q 0f 0s 2p], pyclewn 0.0* [0c 0q 2f 0s 1p], gede 0.0* [0c 0q 8f 19s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
