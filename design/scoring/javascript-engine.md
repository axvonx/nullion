# Scoring: javascript-engine (Name a JavaScript engine)

43 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 2 (5%) | 3 | 0 |
| leak | 10 (23%) | 10 | 0 |
| race | 7 (16%) | 6 | 0 |
| heisenbug | 23 (53%) | 23 | 0 |

Same tier as today: 42/43 (98%).

## Off-by-one (1)

V8 5.3 [4279c 0q 0f 25358s]

## Null pointer exception (2)

JavaScriptCore 3.1 [0c 336q 0f 0s], SpiderMonkey 2.7 [1766c 314q 42f 0s]

## Memory leak (10)

JScript 1.7 [912c 1191q 0f 0s], Chakra 1.4 [20264c 0q 0f 0s], ChakraCore 1.4 [0c 20q 3f 9261s], QuickJS 1.2 [0c 14q 26f 11145s], GraalJS 1.2 [0c 64q 0f 0s], Duktape 1.0 [0c 95q 47f 6216s], Jint 0.8 [0c 115q 1f 4757s], JerryScript 0.7 [58c 0q 7f 7423s], QtScript 0.7 [112c 115q 0f 0s], ExtendScript 0.4 [0c 942q 0f 0s]

## Race condition (7)

Rhino 1.6 [507c 0q 23f 4649s], Espruino 0.8 [158c 17q 1f 2984s], njs 0.8 [0c 0q 0f 1621s], QuickJS-NG 0.8 [0c 0q 22f 4229s], MuJS 0.8 [0c 3q 33f 0s], Jurassic 0.7 [0c 18q 0f 0s], V7 0.0* [0c 0q 0f 1450s]

## Heisenbug (23)

Hermes 1.6 [0c 0q 0f 0s], JScript9 1.2 [0c 0q 0f 0s], Goja 1.0* [0c 0q 0f 0s], JS-Interpreter 0.9 [0c 0q 0f 0s], Carakan 0.9 [0c 0q 0f 0s], Nova 0.8 [0c 0q 0f 0s], Narcissus 0.8 [0c 0q 2f 0s], Tamarin 0.7 [131c 0q 1f 0s], mJS 0.7 [0c 0q 0f 0s], Otto 0.7 [0c 0q 0f 0s], LibJS 0.6 [0c 0q 0f 0s], NiL.JS 0.6 [0c 0q 0f 0s], Boa 0.5 [0c 0q 0f 0s], Kiesel 0.5 [0c 0q 4f 0s], QV4 0.5 [0c 0q 0f 0s], KJS 0.5 [0c 0q 0f 0s], Engine262 0.5 [0c 0q 0f 0s], XS 0.3 [0c 0q 0f 0s], TinyJS 0.2 [0c 0q 0f 0s], River Trail 0.2 [0c 0q 0f 0s], TIScript 0.2 [0c 0q 0f 0s], Futhark 0.1 [0c 4q 8f 0s], Elk 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
