# Scoring: disassembler (Name a disassembler or decompiler)

60 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 17 (28%) | 17 | 0 |
| leak | 5 (8%) | 5 | 0 |
| race | 10 (17%) | 10 | 0 |
| heisenbug | 26 (43%) | 26 | 0 |

Same tier as today: 60/60 (100%).

## Off-by-one (2)

IDA Pro 3.6 [0c 638q 1f 0s], Ghidra 3.2 [14492c 128q 19f 101638s]

## Null pointer exception (17)

dnSpy 3.1 [0c 34q 4f 0s], objdump 3.0 [612c 483q 0f 0s], Hex-Rays 2.9 [0c 0q 0f 0s], JD-GUI 2.9 [0c 26q 9f 15235s], Reflector 2.8 [271c 81q 3f 0s], ILSpy 2.8 [0c 80q 7f 27206s], javap 2.7 [0c 126q 0f 0s], dotPeek 2.5 [0c 74q 3f 0s], CFR 2.4 [0c 0q 0f 2760s], Hopper 2.4 [0c 0q 2f 0s], jadx 2.4 [0c 0q 11f 52091s], radare2 2.3 [1012c 75q 28f 25533s], Binary Ninja 2.2 [931c 0q 1f 0s], Capstone 2.2 [0c 0q 37f 9229s], JAD 2.1 [0c 0q 0f 0s], udis86 2.0 [0c 0q 25f 12s], JEB 2.0 [0c 0q 0f 0s]

## Memory leak (5)

ildasm 1.9 [0c 100q 0f 0s], LLVM MC 1.8 [13503c 0q 0f 0s], RetDec 1.5 [0c 0q 5f 8675s], Recaf 1.5 [0c 0q 4f 7493s], Androguard 1.3 [0c 32q 4f 0s]

## Race condition (10)

diStorm 1.8 [0c 0q 16f 1345s], rizin 1.8 [0c 0q 25f 0s], Reko 1.7 [0c 0q 1f 2645s], decompyle3 1.6 [0c 0q 1f 1285s], Cutter 1.4 [0c 0q 20f 0s], Procyon 1.4 [0c 0q 7f 1229s], pycdc 1.1 [0c 0q 5f 4685s], bddisasm 1.0 [0c 0q 3f 1095s], Vineflower 0.9 [0c 0q 4f 2491s], Krakatau 0.8 [0c 0q 1f 2265s]

## Heisenbug (26)

ndisasm 1.9 [0c 0q 0f 0s], DJ Java Decompiler 1.8 [0c 0q 0f 0s], Fernflower 1.8 [0c 0q 4f 0s], uncompyle6 1.8 [0c 7q 0f 0s], xdis 1.7 [0c 0q 0f 0s], Sourcer 1.6 [0c 0q 0f 0s], WDasm 1.6 [0c 0q 0f 0s], llvm-objdump 1.6 [0c 0q 0f 0s], uncompyle2 1.5 [0c 0q 1f 0s], Boomerang 1.5 [0c 0q 0f 0s], baksmali 1.5 [0c 0q 0f 0s], Intel XED 1.4 [0c 0q 0f 0s], JODE 1.4 [0c 0q 1f 0s], JD-Core 1.4 [0c 0q 2f 587s], r2ghidra 1.4 [0c 0q 5f 581s], iced-x86 1.4 [0c 0q 0f 0s], rellic 1.3 [0c 0q 0f 0s], dexdump 1.2 [0c 0q 0f 0s], decompyle6 1.2 [0c 0q 0f 0s], monodis 1.0 [0c 0q 0f 0s], Snowman 1.0 [0c 0q 4f 0s], JBytecodeViewer 0.9 [0c 0q 0f 0s], pycdas 0.8 [0c 0q 0f 0s], Miasm 0.8 [0c 0q 1f 0s], da65 0.7 [0c 0q 0f 0s], dissy 0.0* [0c 0q 2f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
