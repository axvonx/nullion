# Scoring: debugger (Name a debugger)

83 answers (Bit Flip and Works on my machine left out); 11 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 13 (16%) | 13 | 0 |
| leak | 14 (17%) | 14 | 0 |
| race | 8 (10%) | 8 | 0 |
| heisenbug | 47 (57%) | 47 | 0 |

Same tier as today: 83/83 (100%).

## Off-by-one (1)

gdb 4.5 [2062c 0q 0f 0s]

## Null pointer exception (13)

pdb 4.0* [0c 0q 0f 0s], Firebug 3.0* [247c 0q 1f 0s], WinDbg 2.7 [849c 2985q 1f 0s], DEBUG 2.7 [409c 53409q 0f 0s], lldb 2.7 [498c 1965q 0f 0s], Delve 2.3 [0c 0q 21f 24989s], OllyDbg 2.3 [502c 276q 4f 0s], ipdb 2.2 [0c 193q 1f 1973s], x64dbg 2.2 [455c 27q 5f 50419s], sdb 2.1 [0c 0q 0f 0s], CodeView 2.0 [145c 21q 0f 0s], ADB 2.0* [0c 0q 0f 0s], crash 2.0* [0c 0q 0f 0s]

## Memory leak (14)

gdbserver 2.0 [260c 426q 0f 0s], Xdebug 1.9 [61c 3608q 19f 3420s], cgdb 1.7 [0c 36q 27f 1854s], pwndbg 1.7 [0c 0q 5f 11259s], GEF 1.6 [0c 0q 0f 8456s], byebug 1.6 [0c 119q 15f 3354s], RenderDoc 1.5 [218c 36q 14f 11364s], KGDB 1.4 [64c 75q 0f 0s], gdb-dashboard 1.4 [0c 0q 5f 12293s], Lauterbach TRACE32 1.3 [0c 221q 1f 0s], PuDB 1.3 [0c 38q 12f 3255s], OpenOCD 1.1 [0c 301q 29f 0s], gdbgui 1.0 [0c 0q 5f 10367s], cuda-gdb 1.0 [0c 89q 1f 0s]

## Race condition (8)

EDB 1.3 [0c 0q 8f 3010s], TotalView 1.3 [0c 27q 1f 0s], KDbg 1.2 [0c 25q 14f 115s], drgn 1.0* [0c 0q 10f 2136s], Opera Dragonfly 0.9 [40c 28q 0f 0s], BugStalker 0.7 [0c 0q 3f 1432s], VOGL 0.6 [0c 0q 1f 1433s], gdlv 0.0* [0c 0q 3f 1426s]

## Heisenbug (47)

dbx 2.0 [83c 0q 0f 0s], Turbo Debugger 1.9 [0c 0q 0f 0s], jdb 1.8 [0c 0q 0f 0s], Xpediter 1.8 [0c 0q 0f 0s], KD 1.8 [0c 0q 0f 0s], xxgdb 1.7 [0c 0q 9f 0s], Immunity Debugger 1.7 [0c 0q 0f 0s], mdb 1.6 [0c 0q 0f 0s], Nemiver 1.5 [0c 0q 8f 0s], PEDA 1.5 [0c 0q 4f 0s], kdb 1.5 [0c 0q 0f 0s], Venkman 1.4 [0c 1q 1f 0s], rr 1.4 [100c 0q 0f 0s], Intel Debugger 1.4 [0c 0q 0f 0s], Sourcer 1.4 [0c 0q 0f 0s], Edebug 1.4 [0c 0q 0f 0s], DDD 1.3 [165c 0q 0f 0s], kadb 1.3 [0c 0q 0f 0s], xmon 1.2 [0c 0q 3f 0s], bashdb 1.2 [0c 3q 11f 100s], SADE 1.2 [0c 0q 0f 0s], SYMDEB 1.1 [0c 0q 0f 0s], GDBtk 1.0 [0c 0q 0f 0s], Arm DDT 1.0 [41c 0q 0f 0s], gf 1.0* [0c 0q 0f 0s], Insight 1.0* [0c 0q 2f 0s], DDB 1.0* [0c 0q 0f 0s], Seer 1.0 [0c 0q 0f 0s], Pernosco 0.9 [0c 0q 0f 0s], ugdb 0.9 [0c 0q 4f 0s], Omniscient Debugger 0.9 [1095c 0q 0f 0s], MacsBug 0.8 [107c 0q 0f 0s], Microsoft Script Debugger 0.8 [29c 0q 0f 0s], Ladebug 0.8 [0c 0q 0f 0s], UPS 0.8 [0c 0q 0f 0s], GUD 0.8 [0c 0q 0f 0s], FusionDebug 0.8 [0c 0q 0f 0s], HyperDbg 0.7 [0c 0q 0f 0s], SIMMON 0.7 [62c 0q 0f 0s], Remedy Debugger 0.6 [39c 0q 0f 0s], Jinx Debugger 0.6 [30c 0q 0f 0s], ROCgdb 0.6 [0c 0q 2f 80s], UndoDB 0.5 [0c 0q 0f 0s], Ozone 0.5 [0c 0q 1f 0s], Jasik Debugger 0.3 [11c 0q 0f 0s], pyclewn 0.0* [0c 0q 2f 0s], gede 0.0* [0c 0q 8f 19s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
