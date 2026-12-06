# Scoring: process-vm (Name a bytecode virtual machine)

79 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 16 (20%) | 16 | 0 |
| leak | 16 (20%) | 16 | 0 |
| race | 16 (20%) | 11 | 0 |
| heisenbug | 30 (38%) | 35 | 0 |

Same tier as today: 74/79 (94%).

## Off-by-one (1)

JVM 5.7 [4613c 0q 0f 0s 45p]

## Null pointer exception (16)

CPython 4.0 [4283c 2192438q 0f 0s 731p], HotSpot 4.0 [991c 573q 0f 0s 12p], WebAssembly 3.5 [13597c 2947q 1f 0s 4356p], Dalvik 3.1 [1281c 1027q 0f 0s 50p], Lua 3.1 [17935c 0q 1f 0s 34p], CLR 3.0 [0c 0q 0f 0s 13p], EVM 2.8 [0c 0q 0f 0s 11p], Android Runtime 2.8 [968c 176q 0f 0s 24p], PyPy 2.4 [2200c 803q 16f 0s 341p], BEAM 2.3 [1915c 0q 1f 0s 77p], Zend Engine 2.2 [0c 20427q 0f 0s 9p], HHVM 2.1 [2352c 577q 3f 18689s 46p], JavaScriptCore 2.1 [0c 336q 0f 0s 122p], Mono 2.1 [2452c 0q 36f 0s 8p], CoreCLR 2.0 [0c 322q 0f 0s 127p], V8 2.0* [4279c 0q 0f 25358s 78p]

## Memory leak (16)

SpiderMonkey 2.0 [1766c 314q 42f 0s 127p], GraalVM 2.0 [1621c 850q 6f 0s 238p], CHIP-8 1.9 [4556c 31q 0f 0s 50p], MicroPython 1.9 [1459c 1084q 18f 0s 250p], LuaJIT 1.9 [1045c 436q 46f 0s 292p], wasmtime 1.9 [0c 37q 16f 0s 138p], eBPF 1.7 [5296c 761q 0f 0s 722p], Tcl 1.6 [5151c 0q 0f 0s 20p], Rubinius 1.4 [71c 75q 0f 0s 6p], OpenJ9 1.2 [264c 65q 1f 0s 23p], CLISP 1.2 [248c 461q 35f 0s 36p], JRockit 1.2 [48c 101q 0f 0s 3p], Wren 1.2 [0c 0q 8f 8195s 0p], GHCi bytecode interpreter 1.0 [0c 1081q 0f 0s 40p], IKVM 0.9 [138c 286q 4f 1586s 8p], NekoVM 0.7 [269c 56q 20f 594s 0p]

## Race condition (16)

Rhino 1.9 [507c 0q 23f 0s 5p], YARV 1.8 [208c 24q 1f 0s 10p], Z-machine 1.4 [1248c 6q 0f 0s 55p], Chakra 1.4 [430c 20q 3f 0s 1p], GNU Guile 1.3 [1422c 0q 50f 0s 0p], p-code machine 1.3 [1272c 0q 0f 0s 88p], Warren Abstract Machine 1.2 [214c 17q 0f 0s 0p], Squirrel 1.1 [979c 0q 22f 0s 0p], CircuitPython 0.9 [575c 0q 0f 0s 49p], SCUMM 0.8 [0c 0q 0f 0s 21p], Espruino 0.8 [158c 17q 1f 0s 21p], TinyVM 0.8 [15c 0q 1f 3328s 0p], JamVM 0.7 [43c 28q 7f 0s 1p], Jinitiator 0.6 [12c 11q 0f 0s 0p], Unladen Swallow 0.6 [447c 7q 0f 0s 20p], MoarVM 0.5 [198c 14q 19f 0s 6p]

## Heisenbug (30)

Kaffe 1.3 [30c 0q 3f 0s 3p], classic BPF 1.2 [0c 0q 0f 0s 8p], Microsoft Java Virtual Machine 1.1 [227c 0q 0f 0s 5p], ocamlrun 1.0 [0c 0q 0f 0s 3p], SECD machine 1.0 [698c 0q 0f 0s 4p], Stackless Python 1.0 [560c 0q 0f 0s 0p], Move VM 0.9 [0c 0q 0f 0s 0p], K virtual machine 0.8 [148c 0q 0f 0s 0p], JerryScript 0.8 [58c 0q 7f 0s 4p], Tamarin 0.7 [131c 0q 1f 0s 0p], Apache Harmony 0.7 [108c 0q 4f 0s 0p], Transterpreter 0.7 [0c 0q 0f 0s 0p], JamaicaVM 0.7 [44c 2q 0f 0s 1p], Mac OS Runtime for Java 0.7 [28c 0q 0f 0s 0p], Jikes RVM 0.7 [71c 0q 1f 0s 17p], LeJOS 0.7 [74c 0q 1f 0s 6p], SableVM 0.6 [0c 0q 1f 0s 0p], Maxine Virtual Machine 0.6 [69c 0q 0f 0s 1p], Dalvik Turbo 0.6 [126c 0q 0f 0s 0p], NanoVM 0.6 [13c 0q 0f 0s 0p], Glulx 0.5 [146c 0q 0f 0s 4p], Dis 0.5 [993c 0q 0f 0s 0p], Squawk virtual machine 0.5 [30c 0q 2f 0s 0p], SuperWaba 0.4 [0c 0q 0f 0s 0p], TakaTuka 0.4 [0c 0q 0f 0s 1p], Mika VM 0.4 [45c 0q 0f 0s 0p], Wonka VM 0.3 [0c 0q 0f 0s 0p], Da Vinci Machine 0.3 [92c 0q 0f 0s 1p], AML interpreter 0.3 [0c 0q 0f 0s 4p], Jupiter JVM 0.0* [10c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
