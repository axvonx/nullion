# Scoring: javascript-engine (Name a JavaScript engine)

84 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 2 (2%) | 2 | 0 |
| leak | 10 (12%) | 10 | 0 |
| race | 11 (13%) | 11 | 0 |
| heisenbug | 60 (71%) | 60 | 0 |

Same tier as today: 84/84 (100%).

## Off-by-one (1)

V8 5.3 [4279c 26q 0f 25358s 78p]

## Null pointer exception (2)

JavaScriptCore 3.1 [0c 336q 0f 0s 122p], SpiderMonkey 2.7 [1766c 314q 42f 0s 127p]

## Memory leak (10)

JScript 1.7 [912c 1191q 0f 0s 67p], ChakraCore 1.4 [0c 20q 3f 9261s 1p], QuickJS 1.2 [0c 14q 26f 11145s 219p], GraalJS 1.2 [0c 64q 0f 0s 19p], Duktape 1.0 [0c 95q 47f 6216s 25p], Jint 0.8 [0c 115q 1f 4757s 0p], JerryScript 0.7 [58c 0q 7f 7423s 4p], QtScript 0.7 [112c 115q 0f 0s 2p], MicroQuickJS 0.5 [0c 0q 3f 6280s 29p], ExtendScript 0.4 [0c 942q 0f 0s 5p]

## Race condition (11)

Rhino 1.6 [507c 0q 23f 4649s 5p], Porffor 1.5 [0c 0q 0f 0s 18p], Espruino 0.8 [158c 17q 1f 2984s 21p], njs 0.8 [0c 0q 0f 1621s 2p], QuickJS-NG 0.8 [0c 0q 22f 4229s 21p], MuJS 0.8 [0c 3q 33f 0s 12p], Jurassic 0.7 [0c 18q 0f 0s 0p], LibJS 0.6 [0c 0q 0f 0s 22p], IronJS 0.4 [0c 10q 0f 0s 2p], Js2Py 0.3 [0c 5q 1f 2566s 1p], V7 0.0* [0c 0q 0f 1450s 0p]

## Heisenbug (60)

Hermes 1.6 [0c 0q 0f 0s 0p], Chakra 1.4 [169c 0q 0f 0s 0p], JScript9 1.2 [0c 0q 0f 0s 0p], Sval 1.2 [0c 0q 0f 0s 0p], Goja 1.0* [0c 0q 0f 0s 0p], JSRef 1.0 [0c 0q 0f 0s 0p], JS-Interpreter 0.9 [0c 0q 0f 0s 0p], Carakan 0.9 [1222c 0q 0f 0s 0p], Besen 0.8 [0c 0q 0f 0s 0p], NGS JavaScript 0.8 [0c 0q 0f 0s 0p], Nova 0.8 [0c 0q 0f 0s 0p], Jinter 0.8 [0c 0q 0f 0s 0p], Ejscript 0.8 [0c 0q 1f 0s 0p], Narcissus 0.8 [0c 0q 2f 0s 0p], Tamarin 0.7 [131c 0q 1f 0s 0p], mJS 0.7 [0c 0q 0f 0s 0p], Otto 0.7 [0c 0q 0f 0s 0p], ArkCompiler JS Runtime 0.6 [0c 0q 0f 0s 0p], Jsish 0.6 [0c 0q 0f 0s 0p], NiL.JS 0.6 [0c 0q 0f 0s 0p], Managed JScript 0.6 [0c 6q 0f 0s 0p], Boa 0.5 [0c 0q 0f 0s 0p], Kiesel 0.5 [0c 0q 4f 0s 0p], QV4 0.5 [0c 0q 0f 0s 0p], PrimJS 0.5 [0c 0q 0f 0s 2p], KJS 0.5 [0c 0q 0f 0s 0p], Engine262 0.5 [0c 0q 0f 0s 1p], eval5 0.4 [0c 0q 0f 0s 1p], DynJS 0.4 [0c 0q 0f 0s 0p], Escargot 0.4 [0c 0q 0f 0s 1p], Hop.js 0.3 [0c 0q 0f 0s 2p], JSExplain 0.3 [0c 0q 0f 0s 0p], SEE 0.3 [0c 0q 0f 0s 0p], Brimstone 0.3 [0c 0q 0f 0s 0p], InScript 0.3 [0c 0q 0f 0s 0p], MetaES 0.3 [0c 0q 0f 0s 0p], XS 0.3 [0c 0q 0f 0s 2p], Tachyon 0.3 [0c 4q 13f 0s 0p], Reeva 0.3 [0c 0q 0f 0s 0p], FESI 0.3 [0c 0q 0f 0s 0p], iv 0.3 [0c 0q 0f 0s 0p], ScriptEase 0.3 [0c 0q 0f 0s 1p], Microvium 0.3 [0c 0q 0f 0s 0p], Sobek 0.2 [0c 0q 0f 0s 0p], es6draft 0.2 [0c 0q 0f 0s 0p], TinyJS 0.2 [0c 0q 0f 0s 0p], Higgs 0.2 [0c 0q 0f 0s 0p], River Trail 0.2 [0c 0q 0f 0s 0p], YavaShark 0.2 [0c 0q 0f 0s 3p], starlight 0.2 [0c 0q 1f 0s 0p], Flathead 0.2 [0c 0q 0f 0s 0p], Quad Wheel 0.2 [0c 0q 0f 0s 0p], DMDScript 0.2 [0c 0q 0f 0s 1p], TIScript 0.2 [0c 0q 0f 0s 0p], YantraJS 0.2 [0c 0q 0f 0s 0p], Futhark 0.1 [0c 4q 8f 0s 0p], 42tiny-js 0.1 [0c 0q 0f 0s 0p], Elk 0.0* [0c 0q 0f 0s 0p], S5 0.0* [0c 0q 0f 0s 0p], JE 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
