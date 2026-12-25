# Scoring: debugger (Name a debugger)

160 answers (Bit Flip and Works on my machine left out); 14 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 20 (12%) | 21 | 0 |
| leak | 24 (15%) | 24 | 0 |
| race | 16 (10%) | 16 | 0 |
| heisenbug | 99 (62%) | 98 | 0 |

Same tier as today: 159/160 (99%).

## Off-by-one (1)

gdb 4.5 [2062c 0q 0f 0s 0p]

## Null pointer exception (20)

Chrome DevTools 4.2 [0c 0q 0f 0s 262p], pdb 4.0* [0c 0q 0f 0s 0p], Firebug 3.0* [247c 0q 1f 0s 0p], WinDbg 2.7 [849c 2985q 1f 0s 68p], DEBUG 2.7 [409c 53409q 0f 0s 7p], lldb 2.7 [498c 1965q 0f 0s 134p], Dr. Watson 2.4 [469c 16q 0f 0s 0p], Delve 2.3 [0c 0q 21f 24989s 0p], OllyDbg 2.3 [502c 276q 4f 0s 13p], ipdb 2.2 [0c 193q 1f 1973s 9p], dnSpy 2.2 [0c 34q 4f 29652s 9p], Cheat Engine 2.2 [0c 185q 3f 0s 0p], x64dbg 2.2 [455c 27q 5f 50419s 9p], ndb 2.1 [0c 0q 0f 0s 0p], Debugging Tools for Windows 2.1 [0c 0q 0f 0s 0p], sdb 2.1 [0c 0q 0f 0s 0p], CodeView 2.0 [145c 21q 0f 0s 11p], ADB 2.0* [0c 0q 0f 0s 0p], crash 2.0* [0c 0q 0f 0s 0p], Firefox Developer Tools 2.0* [0c 787q 0f 0s 27p]

## Memory leak (24)

gdbserver 2.0 [260c 426q 0f 0s 7p], Xdebug 1.9 [61c 3608q 19f 3420s 8p], radare2 1.7 [1012c 75q 28f 0s 31p], cgdb 1.7 [0c 36q 27f 1854s 3p], pwndbg 1.7 [0c 0q 5f 11259s 3p], Node Inspector 1.7 [0c 278q 0f 0s 0p], GEF 1.6 [0c 0q 0f 8456s 0p], SOSEX 1.6 [0c 46q 0f 0s 0p], byebug 1.6 [0c 119q 15f 3354s 4p], RenderDoc 1.5 [218c 36q 14f 11364s 25p], KGDB 1.4 [64c 75q 0f 0s 5p], gdb-dashboard 1.4 [0c 0q 5f 12293s 0p], Lauterbach TRACE32 1.3 [0c 221q 1f 0s 10p], PuDB 1.3 [0c 38q 12f 3255s 8p], Zend Debugger 1.1 [0c 97q 1f 0s 0p], OpenOCD 1.1 [0c 301q 29f 0s 11p], gdbgui 1.0 [0c 0q 5f 10367s 0p], MDbg 1.0 [0c 34q 0f 0s 2p], cuda-gdb 1.0 [0c 89q 1f 0s 6p], Voltron 1.0 [0c 0q 3f 6345s 0p], RAD Debugger 0.9 [0c 0q 2f 8994s 16p], Simics 0.9 [268c 66q 0f 0s 6p], Java Platform Debugger Architecture 0.7 [24c 65q 0f 0s 2p], PyKD 0.5 [0c 38q 0f 0s 0p]

## Race condition (16)

debugpy 1.6 [0c 20q 1f 2496s 8p], rdebug 1.5 [0c 22q 0f 0s 0p], EDB 1.3 [0c 0q 8f 3010s 1p], Time Travel Debugging (TTD) 1.3 [0c 0q 0f 0s 66p], TotalView 1.3 [0c 27q 1f 0s 3p], Mono Debugger 1.2 [2452c 0q 36f 0s 1p], KDbg 1.2 [0c 25q 14f 115s 2p], phpdbg 1.1 [0c 26q 0f 0s 1p], netcoredbg 1.1 [0c 0q 4f 1388s 6p], drgn 1.0* [0c 0q 10f 2136s 1p], PyDbg 1.0 [0c 20q 0f 0s 0p], Opera Dragonfly 0.9 [40c 28q 1f 0s 0p], CodeXL 0.7 [0c 14q 1f 0s 1p], BugStalker 0.7 [0c 0q 3f 1432s 2p], VOGL 0.6 [0c 0q 1f 1433s 0p], gdlv 0.0* [0c 0q 3f 1426s 0p]

## Heisenbug (99)

dbx 2.0 [83c 0q 0f 0s 0p], Turbo Debugger 1.9 [0c 0q 0f 0s 7p], xdb 1.9 [0c 0q 0f 0s 0p], SoftICE 1.9 [429c 0q 0f 0s 0p], jdb 1.8 [0c 0q 0f 0s 0p], Xpediter 1.8 [0c 0q 0f 0s 0p], CDB 1.8 [0c 0q 0f 0s 1p], KD 1.8 [0c 0q 0f 0s 1p], xxgdb 1.7 [0c 0q 9f 0s 0p], Immunity Debugger 1.7 [0c 0q 0f 0s 0p], mdb 1.6 [0c 0q 0f 0s 0p], Nemiver 1.5 [0c 0q 8f 0s 0p], Periscope 1.5 [0c 0q 3f 0s 0p], BGB 1.5 [0c 0q 0f 0s 0p], PEDA 1.5 [0c 0q 4f 0s 0p], kdb 1.5 [0c 0q 0f 0s 0p], C-SPY 1.5 [0c 0q 0f 0s 0p], pdb++ 1.5 [0c 0q 0f 0s 1p], Venkman 1.4 [0c 1q 1f 0s 4p], rr 1.4 [100c 0q 0f 0s 0p], pry-byebug 1.4 [0c 0q 0f 0s 1p], Intel Debugger 1.4 [0c 0q 0f 0s 0p], Sourcer 1.4 [0c 0q 0f 0s 0p], Edebug 1.4 [0c 0q 0f 0s 6p], DDD 1.3 [165c 0q 0f 0s 0p], IBM Debug Tool 1.3 [0c 0q 0f 0s 0p], kadb 1.3 [0c 0q 0f 0s 1p], wdb 1.3 [0c 0q 0f 0s 0p], DDT 1.2 [78c 0q 0f 0s 0p], Syser 1.2 [0c 0q 0f 0s 0p], xmon 1.2 [0c 0q 3f 0s 0p], bashdb 1.2 [0c 3q 11f 100s 4p], Micromon 1.2 [0c 0q 0f 0s 0p], SADE 1.2 [0c 0q 0f 0s 0p], WinAppDbg 1.2 [0c 0q 0f 0s 0p], CA InterTest 1.1 [0c 0q 0f 0s 0p], Devel::ptkdb 1.1 [0c 0q 0f 0s 0p], PIX 1.1 [0c 0q 0f 0s 2p], SOS 1.1 [0c 0q 0f 0s 1p], RemedyBG 1.1 [0c 0q 0f 0s 8p], SYMDEB 1.1 [0c 0q 0f 0s 0p], Intel Distribution for GDB 1.1 [0c 2q 0f 0s 1p], GDBtk 1.0 [0c 0q 0f 0s 0p], QIRA 1.0 [0c 0q 0f 0s 0p], Arm DDT 1.0 [41c 0q 0f 0s 1p], gf 1.0* [0c 0q 0f 0s 0p], Insight 1.0* [0c 0q 2f 0s 0p], DDB 1.0* [0c 0q 0f 0s 0p], SID 1.0* [0c 0q 0f 0s 0p], Seer 1.0 [0c 0q 0f 0s 0p], TMON 1.0 [0c 0q 0f 0s 0p], Pernosco 0.9 [0c 0q 0f 0s 8p], NTSD 0.9 [0c 0q 0f 0s 0p], Black Magic Probe 0.9 [0c 0q 0f 0s 0p], ugdb 0.9 [0c 0q 4f 0s 0p], kmdb 0.9 [0c 0q 0f 0s 0p], Omniscient Debugger 0.9 [1095c 0q 0f 0s 1p], MULTI 0.9 [0c 0q 1f 0s 0p], probe-rs 0.9 [0c 0q 0f 0s 16p], CrossView Pro 0.9 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
