# Scoring: disassembler (Name a disassembler or decompiler)

59 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 16 (27%) | 16 | 0 |
| leak | 4 (7%) | 4 | 0 |
| race | 11 (19%) | 11 | 0 |
| heisenbug | 26 (44%) | 26 | 0 |

Same tier as today: 59/59 (100%).

## Off-by-one (2)

IDA Pro 3.6 [0c 638q 1f 0s 64p], Ghidra 3.2 [14492c 128q 19f 101638s 458p]

## Null pointer exception (16)

dnSpy 3.1 [0c 34q 4f 0s 9p], objdump 3.0 [612c 483q 0f 0s 51p], Hex-Rays 2.9 [0c 0q 0f 0s 10p], JD-GUI 2.9 [0c 26q 9f 15235s 10p], Reflector 2.8 [271c 81q 3f 0s 0p], ILSpy 2.8 [0c 80q 7f 27206s 8p], javap 2.7 [0c 126q 0f 0s 5p], dotPeek 2.5 [0c 74q 3f 0s 4p], CFR 2.4 [0c 0q 0f 2760s 0p], Hopper 2.4 [0c 0q 2f 0s 2p], jadx 2.4 [0c 0q 11f 52091s 27p], Binary Ninja 2.2 [931c 0q 1f 0s 31p], Capstone 2.2 [0c 0q 37f 9229s 0p], JAD 2.1 [0c 0q 0f 0s 0p], udis86 2.0 [0c 0q 25f 12s 0p], JEB 2.0 [0c 0q 0f 0s 0p]

## Memory leak (4)

ildasm 1.9 [0c 100q 0f 0s 0p], RetDec 1.5 [0c 0q 5f 8675s 2p], Recaf 1.5 [0c 0q 4f 7493s 0p], Androguard 1.3 [0c 32q 4f 0s 0p]

## Race condition (11)

diStorm 1.8 [0c 0q 16f 1345s 0p], rizin 1.8 [0c 0q 25f 0s 6p], Reko 1.7 [0c 0q 1f 2645s 0p], decompyle3 1.6 [0c 0q 1f 1285s 0p], Zydis 1.6 [0c 0q 21f 4439s 4p], Cutter 1.4 [0c 0q 20f 0s 0p], Procyon 1.4 [0c 0q 7f 1229s 0p], pycdc 1.1 [0c 0q 5f 4685s 0p], bddisasm 1.0 [0c 0q 3f 1095s 0p], Vineflower 0.9 [0c 0q 4f 2491s 9p], Krakatau 0.8 [0c 0q 1f 2265s 0p]

## Heisenbug (26)

ndisasm 1.9 [0c 0q 0f 0s 3p], DJ Java Decompiler 1.8 [0c 0q 0f 0s 0p], Fernflower 1.8 [0c 0q 4f 0s 11p], uncompyle6 1.8 [0c 7q 0f 0s 0p], LLVM MC 1.8 [0c 0q 0f 0s 0p], xdis 1.7 [0c 0q 0f 0s 0p], Sourcer 1.6 [0c 0q 0f 0s 0p], llvm-objdump 1.6 [0c 0q 0f 0s 1p], uncompyle2 1.5 [0c 0q 1f 0s 0p], Boomerang 1.5 [0c 0q 0f 0s 0p], baksmali 1.5 [0c 0q 0f 0s 1p], Intel XED 1.4 [0c 0q 0f 0s 2p], JODE 1.4 [0c 0q 1f 0s 0p], JD-Core 1.4 [0c 0q 2f 587s 1p], r2ghidra 1.4 [0c 0q 5f 581s 0p], iced-x86 1.4 [0c 0q 0f 0s 1p], rellic 1.3 [0c 0q 0f 0s 0p], dexdump 1.2 [0c 0q 0f 0s 0p], decompyle6 1.2 [0c 0q 0f 0s 0p], monodis 1.0 [0c 0q 0f 0s 0p], Snowman 1.0 [0c 0q 4f 0s 0p], JBytecodeViewer 0.9 [0c 0q 0f 0s 0p], pycdas 0.8 [0c 0q 0f 0s 0p], Miasm 0.8 [0c 0q 1f 0s 0p], da65 0.7 [0c 0q 0f 0s 1p], dissy 0.0* [0c 0q 2f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
