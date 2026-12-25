# Scoring: disassembler (Name a disassembler or decompiler)

157 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 21 (13%) | 21 | 0 |
| leak | 8 (5%) | 8 | 0 |
| race | 18 (11%) | 18 | 0 |
| heisenbug | 108 (69%) | 108 | 0 |

Same tier as today: 157/157 (100%).

## Off-by-one (2)

IDA Pro 3.6 [0c 638q 4f 0s 64p], Ghidra 3.2 [14492c 128q 19f 101638s 458p]

## Null pointer exception (21)

dnSpy 3.1 [0c 34q 4f 11702s 9p], objdump 3.0 [612c 483q 0f 0s 51p], Hex-Rays 2.9 [0c 0q 0f 0s 10p], JD-GUI 2.9 [0c 26q 9f 15235s 10p], Reflector 2.8 [271c 81q 3f 0s 0p], ILSpy 2.8 [0c 80q 7f 27206s 8p], OllyDbg 2.7 [502c 276q 4f 0s 13p], javap 2.7 [0c 126q 0f 0s 5p], dotPeek 2.5 [0c 74q 3f 0s 4p], CFR 2.4 [0c 0q 0f 2760s 0p], Hopper 2.4 [0c 0q 2f 0s 2p], jadx 2.4 [0c 0q 11f 52091s 27p], otool 2.3 [0c 136q 0f 0s 7p], radare2 2.3 [1012c 75q 28f 25533s 0p], JustDecompile 2.3 [0c 0q 1f 0s 0p], Binary Ninja 2.2 [931c 0q 1f 0s 31p], Capstone 2.2 [0c 0q 37f 9229s 0p], JAD 2.1 [128c 0q 0f 0s 0p], udis86 2.0 [0c 0q 25f 12s 0p], JEB 2.0 [353c 0q 0f 0s 0p], Bytecode Viewer 2.0 [0c 0q 4f 15731s 0p]

## Memory leak (8)

ildasm 1.9 [0c 100q 0f 0s 0p], Apktool 1.9 [0c 292q 15f 0s 7p], angr 1.9 [0c 36q 1f 0s 0p], dumpbin 1.9 [0c 90q 0f 0s 3p], RetDec 1.5 [0c 0q 5f 8675s 2p], Recaf 1.5 [0c 0q 4f 7493s 0p], Androguard 1.3 [0c 32q 4f 0s 0p], JPEXS Free Flash Decompiler 0.8 [0c 0q 1f 6105s 1p]

## Race condition (18)

diStorm 1.8 [0c 0q 16f 1345s 0p], rizin 1.8 [0c 0q 25f 0s 6p], unrpyc 1.7 [0c 0q 1f 1298s 0p], Reko 1.7 [0c 0q 1f 2645s 0p], decompyle3 1.6 [0c 0q 1f 1285s 0p], Zydis 1.6 [0c 0q 21f 4439s 4p], Cutter 1.4 [0c 0q 20f 0s 0p], Procyon 1.4 [0c 0q 7f 1229s 0p], Heimdall 1.2 [0c 0q 27f 0s 0p], pycdc 1.1 [0c 0q 5f 4685s 0p], BAP 1.1 [0c 0q 0f 2263s 0p], bddisasm 1.0 [0c 0q 3f 1095s 0p], luadec 1.0 [0c 4q 1f 1348s 0p], Medusa 1.0 [0c 13q 0f 0s 0p], Vineflower 0.9 [0c 0q 4f 2491s 9p], Krakatau 0.8 [0c 0q 1f 2265s 0p], spirv-cross 0.6 [0c 0q 22f 2574s 5p], UndertaleModTool 0.5 [0c 0q 1f 2159s 0p]

## Heisenbug (108)

W32Dasm 2.0 [0c 0q 0f 0s 1p], GDA 1.9 [0c 0q 0f 0s 0p], unidasm 1.9 [0c 0q 0f 0s 0p], ndisasm 1.9 [0c 0q 0f 0s 3p], DJ Java Decompiler 1.8 [0c 0q 0f 0s 0p], Fernflower 1.8 [0c 0q 4f 0s 11p], uncompyle6 1.8 [0c 7q 0f 0s 0p], PE Explorer 1.8 [0c 0q 0f 0s 0p], UE Explorer 1.8 [0c 0q 0f 0s 0p], Online Disassembler 1.8 [0c 0q 0f 0s 0p], LLVM MC 1.8 [0c 0q 0f 0s 0p], xdis 1.7 [0c 0q 0f 0s 0p], Sourcer 1.6 [0c 0q 0f 0s 0p], dedexer 1.6 [0c 0q 0f 0s 0p], Hacker Disassembler Engine 1.6 [0c 0q 0f 0s 0p], llvm-objdump 1.6 [0c 0q 0f 0s 1p], uncompyle2 1.5 [0c 0q 1f 0s 0p], Boomerang 1.5 [0c 0q 0f 0s 0p], baksmali 1.5 [0c 0q 0f 0s 1p], VB Decompiler 1.5 [0c 0q 0f 0s 1p], Phoenix 1.5 [0c 0q 0f 0s 0p], unluac 1.5 [0c 4q 1f 0s 0p], Hiew 1.5 [0c 0q 0f 0s 0p], PEBrowse Professional 1.4 [0c 0q 0f 0s 0p], Intel XED 1.4 [0c 0q 0f 0s 2p], LDasm 1.4 [0c 0q 0f 0s 0p], libdisasm 1.4 [0c 0q 9f 0s 0p], JODE 1.4 [0c 0q 1f 0s 0p], JD-Core 1.4 [0c 0q 2f 587s 1p], r2ghidra 1.4 [0c 0q 5f 581s 0p], ReSource 1.4 [0c 0q 0f 0s 0p], iced-x86 1.4 [0c 0q 0f 0s 1p], rellic 1.3 [0c 0q 0f 0s 0p], Lida 1.3 [0c 0q 0f 0s 0p], rev.ng 1.2 [0c 0q 1f 0s 3p], dexdump 1.2 [0c 0q 0f 0s 0p], f9dasm 1.2 [0c 0q 1f 0s 0p], BIEW 1.2 [0c 0q 9f 0s 0p], Dare 1.2 [0c 0q 0f 0s 0p], Metasm 1.2 [0c 0q 0f 0s 0p], decompyle6 1.2 [0c 0q 0f 0s 0p], IRA 1.2 [0c 0q 0f 0s 0p], SmartDec 1.2 [0c 0q 0f 0s 1p], Dedaub Decompiler 1.1 [0c 0q 0f 0s 0p], unpyc3 1.1 [0c 0q 0f 0s 0p], wdis 1.1 [0c 0q 0f 0s 0p], DREAM 1.1 [0c 0q 4f 0s 0p], SharpDisasm 1.1 [0c 0q 0f 0s 0p], nvdisasm 1.1 [0c 0q 0f 0s 2p], monodis 1.0 [0c 0q 0f 0s 0p], d52 1.0 [0c 0q 0f 3s 0p], dis 1.0* [0c 0q 0f 19s 0p], Ddisasm 1.0* [0c 0q 2f 902s 1p], Snowman 1.0 [0c 0q 4f 0s 0p], Regenerator 0.9 [0c 0q 0f 0s 0p], Relyze 0.9 [0c 0q 0f 0s 0p], DiztinGUIsh 0.9 [0c 0q 0f 0s 0p], JBytecodeViewer 0.9 [0c 0q 0f 0s 0p], Panoramix 0.9 [0c 0q 0f 0s 0p], BeaEngine 0.9 [0c 0q 1f 552s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
