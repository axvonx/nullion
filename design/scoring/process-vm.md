# Scoring: process-vm (Name a bytecode virtual machine)

203 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 1 | 0 |
| npe | 18 (9%) | 18 | 0 |
| leak | 30 (15%) | 30 | 0 |
| race | 32 (16%) | 33 | 0 |
| heisenbug | 122 (60%) | 121 | 0 |

Same tier as today: 202/203 (100%).

## Off-by-one (1)

JVM 5.7 [4613c 0q 0f 0s 45p]

## Null pointer exception (18)

CPython 4.0 [4283c 2192438q 1f 0s 731p], HotSpot 4.0 [991c 573q 0f 0s 12p], WebAssembly 3.5 [13597c 2947q 1f 0s 4356p], Dalvik 3.1 [1281c 1027q 0f 0s 50p], Lua 3.1 [17935c 0q 1f 0s 34p], CLR 3.0 [0c 338533q 0f 0s 13p], EVM 2.8 [0c 0q 0f 0s 11p], Android Runtime 2.8 [968c 176q 0f 0s 24p], PyPy 2.4 [2200c 803q 16f 0s 341p], BEAM 2.3 [1915c 0q 1f 0s 77p], Zend Engine 2.2 [0c 20427q 0f 0s 9p], HHVM 2.1 [2352c 577q 3f 18689s 46p], JavaScriptCore 2.1 [0c 336q 0f 0s 122p], Mono 2.1 [2452c 0q 36f 0s 8p], CoreCLR 2.0 [0c 45038q 0f 0s 127p], V8 2.0* [4279c 26q 0f 25358s 78p], Adobe Flash Player 2.0* [0c 35285q 11f 0s 0p], Luau 1.6 [3951c 144q 12f 0s 114p]

## Memory leak (30)

SpiderMonkey 2.0 [1766c 314q 42f 0s 127p], GraalVM 2.0 [1621c 850q 6f 0s 238p], CHIP-8 1.9 [4556c 31q 0f 0s 50p], MicroPython 1.9 [1459c 1084q 18f 0s 250p], LuaJIT 1.9 [1045c 436q 46f 0s 292p], wasmtime 1.9 [0c 37q 16f 0s 138p], Nashorn 1.7 [356c 718q 0f 0s 8p], eBPF 1.7 [5296c 761q 0f 0s 722p], Tcl 1.6 [5151c 0q 0f 0s 20p], Rubinius 1.4 [71c 75q 0f 0s 6p], QuickJS 1.4 [0c 14q 26f 0s 219p], mruby 1.3 [170c 36q 18f 0s 50p], Jython 1.3 [819c 2793q 15f 0s 40p], SWI-Prolog 1.3 [0c 1231q 26f 0s 53p], OpenJ9 1.2 [264c 65q 1f 0s 23p], CLISP 1.2 [248c 461q 35f 0s 36p], JRockit 1.2 [48c 101q 0f 0s 3p], Wren 1.2 [0c 0q 8f 8195s 0p], Duktape 1.1 [0c 95q 47f 0s 25p], GHCi bytecode interpreter 1.0 [0c 1081q 0f 0s 40p], wasm3 0.9 [0c 0q 10f 8118s 7p], IKVM 0.9 [138c 286q 4f 1586s 8p], TON Virtual Machine 0.9 [0c 0q 0f 13938s 0p], Pharo 0.9 [0c 919q 4f 0s 113p], Mozart 0.8 [0c 80q 3f 0s 0p], Tamarin 0.7 [131c 35q 1f 0s 0p], NekoVM 0.7 [269c 56q 20f 594s 0p], QtScript 0.7 [112c 115q 0f 0s 2p], .NET Micro Framework 0.5 [0c 235q 0f 0s 0p], .NET nanoFramework 0.3 [0c 64q 0f 0s 5p]

## Race condition (32)

Rhino 1.9 [507c 0q 23f 0s 5p], YARV 1.8 [387c 24q 1f 0s 10p], Smalltalk-80 1.7 [0c 0q 0f 0s 45p], Wasmer 1.4 [0c 1q 10f 0s 61p], Z-machine 1.4 [1248c 6q 7f 0s 55p], Chakra 1.4 [430c 20q 3f 0s 1p], GNU Guile 1.3 [1422c 0q 50f 0s 0p], p-code machine 1.3 [1272c 0q 0f 0s 88p], Warren Abstract Machine 1.2 [214c 17q 0f 0s 0p], wasmi 1.1 [0c 0q 2f 2354s 16p], Squirrel 1.1 [979c 0q 22f 0s 0p], AngelScript 1.0 [849c 27q 20f 0s 14p], IJVM 1.0 [0c 21q 0f 0s 1p], CircuitPython 0.9 [575c 0q 0f 0s 49p], wazero 0.9 [0c 0q 7f 0s 32p], QuakeC VM 0.9 [0c 0q 0f 0s 21p], SCUMM 0.8 [0c 0q 0f 0s 21p], Espruino 0.8 [158c 17q 1f 0s 21p], TinyVM 0.8 [15c 0q 1f 3328s 0p], WAVM 0.7 [0c 0q 2f 2794s 1p], LibJS 0.7 [0c 0q 0f 0s 22p], QuickJS-NG 0.7 [0c 0q 22f 0s 21p], AtomVM 0.7 [0c 0q 2f 0s 20p], JamVM 0.7 [43c 28q 7f 0s 1p], HashLink 0.7 [0c 11q 10f 912s 2p], Jinitiator 0.6 [12c 11q 0f 0s 0p], Unladen Swallow 0.6 [447c 7q 0f 0s 20p], MagLev 0.6 [16c 10q 0f 0s 0p], Zing 0.6 [0c 12q 0f 0s 3p], MoarVM 0.5 [198c 14q 19f 0s 6p], Gravity 0.5 [83c 0q 7f 4597s 0p], Apple SWEET16 0.3 [0c 0q 0f 0s 22p]

## Heisenbug (122)

P-Code 1.6 [0c 0q 0f 0s 0p], V8's Ignition 1.6 [0c 0q 9f 0s 0p], Kaffe 1.3 [30c 0q 3f 0s 3p], WasmEdge 1.3 [0c 0q 17f 0s 11p], Squeak 1.3 [870c 0q 9f 0s 4p], Self 1.2 [793c 0q 0f 0s 0p], classic BPF 1.2 [0c 0q 0f 0s 8p], Microsoft Java Virtual Machine 1.1 [227c 0q 0f 0s 5p], Pawn AMX 1.1 [0c 0q 0f 0s 0p], Microsoft P-code 1.1 [0c 0q 0f 0s 0p], Inferno 1.1 [0c 0q 7f 0s 0p], Hermes 1.1 [163c 0q 0f 0s 0p], Blackdown Java 1.0 [25c 0q 0f 0s 0p], ocamlrun 1.0 [0c 0q 0f 0s 3p], UCSD Pascal P-machine 1.0 [0c 0q 0f 0s 0p], Quake III VM 1.0 [0c 0q 0f 0s 1p], Guile VM 1.0 [0c 0q 0f 0s 0p], SECD machine 1.0 [698c 0q 0f 0s 4p], Stackless Python 1.0 [560c 0q 0f 0s 0p], Solana sBPF 1.0 [0c 0q 0f 0s 0p], Intcode 1.0 [0c 0q 0f 0s 7p], mruby/c 0.9 [0c 0q 0f 0s 6p], Move VM 0.9 [0c 0q 0f 0s 0p], Emacs Lisp bytecode 0.9 [0c 0q 0f 0s 1p], Sun CVM 0.9 [0c 0q 0f 0s 0p], Cintcode 0.9 [0c 0q 0f 0s 0p], MSJVM 0.9 [0c 0q 0f 0s 7p], Bitcoin Script interpreter 0.9 [0c 0q 0f 0s 5p], Cog 0.9 [89c 0q 0f 0s 0p], GDScript VM 0.9 [0c 0q 0f 0s 0p], Cairo VM 0.9 [0c 0q 0f 0s 0p], Racket BC 0.8 [0c 0q 0f 0s 4p], Java Card VM 0.8 [0c 0q 0f 0s 2p], Swam 0.8 [0c 0q 0f 0s 0p], Adventure Game Interpreter 0.8 [0c 0q 0f 0s 0p], K virtual machine 0.8 [148c 0q 0f 0s 0p], TrueType bytecode interpreter 0.8 [0c 0q 0f 0s 0p], SCI 0.8 [0c 0q 0f 0s 0p], SUPER-CHIP 0.8 [0c 0q 0f 0s 0p], CACAO 0.8 [0c 0q 0f 0s 0p], JerryScript 0.8 [58c 0q 7f 0s 4p], SQLite VDBE 0.8 [0c 0q 0f 0s 8p], Apache Harmony 0.7 [108c 0q 4f 0s 0p], rbpf 0.7 [0c 0q 0f 0s 0p], Janet 0.7 [0c 3q 0f 0s 0p], UnrealScript VM 0.7 [0c 0q 0f 0s 8p], Transterpreter 0.7 [0c 0q 0f 0s 0p], Berry 0.7 [0c 0q 0f 0s 0p], G-machine 0.7 [0c 0q 0f 0s 0p], phoneME 0.7 [122c 0q 0f 0s 0p], JamaicaVM 0.7 [44c 2q 0f 0s 1p], Mac OS Runtime for Java 0.7 [28c 0q 0f 0s 0p], GraalWasm 0.7 [0c 0q 0f 0s 2p], WAMR 0.7 [0c 0q 1f 0s 9p], Jikes RVM 0.7 [71c 0q 1f 0s 17p], LeJOS 0.7 [74c 0q 1f 0s 6p], YAP 0.7 [0c 0q 0f 0s 1p], Wagon 0.7 [0c 0q 1f 0s 0p], evmone 0.7 [0c 0q 2f 0s 0p], Spin interpreter 0.7 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Luau: Memory leak -> Null pointer exception — hn "luau": 95 in the two years to 2024-12, 197 since (57 of them in the last 12 months), by 75 people before and 114 since in 69 threads; wiki Luau_(programming_language): no recorded readers in 2024-11 under this or a former title, 3,951 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
