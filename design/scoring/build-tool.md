# Scoring: build-tool (Name a build tool)

78 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 19 (24%) | 19 | 0 |
| leak | 15 (19%) | 15 | 0 |
| race | 11 (14%) | 11 | 0 |
| heisenbug | 31 (40%) | 31 | 0 |

Same tier as today: 78/78 (100%).

## Off-by-one (2)

make 4.8 [5672c 4657q 61f 0s], Maven 4.6 [2185c 88816q 40f 5389s]

## Null pointer exception (19)

webpack 4.2 [0c 42676q 0f 0s], Gradle 4.1 [2097c 52088q 34f 18957s], Cargo 4.0* [0c 2273q 11f 4s], CMake 3.7 [3440c 28691q 64f 0s], Gulp 3.1 [0c 0q 1f 0s], Grunt 3.1 [183c 9071q 0f 0s], Vite 3.0* [0c 6184q 0f 0s], Ant 2.8 [529c 15412q 0f 477s], GN 2.8 [0c 0q 0f 0s], MSBuild 2.7 [431c 15109q 8f 51s], Ninja 2.6 [0c 650q 55f 13392s], Rake 2.5 [124c 0q 19f 2466s], esbuild 2.4 [0c 395q 28f 0s], Bazel 2.3 [2137c 3337q 25f 26156s], Turborepo 2.2 [0c 246q 0f 0s], Rollup 2.1 [0c 1460q 5f 0s], Parcel 2.1 [0c 0q 1f 0s], NMAKE 2.1 [0c 521q 0f 0s], Autoconf 2.0 [335c 1208q 57f 0s]

## Memory leak (15)

Meson 2.0 [943c 0q 56f 6683s], sbt 1.9 [262c 9952q 0f 4960s], Buck 1.9 [229c 0q 4f 8533s], Automake 1.8 [0c 1150q 57f 0s], xcodebuild 1.8 [0c 1412q 1f 2004s], Leiningen 1.7 [41c 1291q 17f 0s], qmake 1.7 [0c 1879q 0f 0s], Stack 1.6 [0c 1283q 15f 4087s], Kbuild 1.6 [0c 146q 12f 0s], node-gyp 1.6 [0c 984q 6f 10741s], SCons 1.4 [400c 1312q 50f 2444s], Libtool 1.4 [177c 501q 57f 0s], Rebar3 1.3 [0c 113q 23f 1824s], Buildr 1.0 [0c 136q 0f 0s], Boost.Build 0.8 [0c 169q 0f 0s]

## Race condition (11)

Dune 1.8 [0c 0q 26f 1942s], Mill 1.6 [0c 0q 6f 2806s], dmake 1.6 [0c 17q 6f 0s], Just 1.2 [0c 0q 33f 0s], Premake 1.2 [95c 0q 32f 0s], bmake 1.2 [0c 28q 26f 0s], Buck2 1.2 [0c 3q 2f 4542s], cargo-make 1.1 [0c 0q 8f 2962s], Imake 1.0 [100c 5q 36f 0s], OMake 0.9 [0c 28q 11f 0s], Tup 0.7 [0c 0q 0f 1269s]

## Heisenbug (31)

Bam 2.0 [0c 0q 0f 155s], Mix 2.0 [25c 0q 0f 0s], Nx 1.9 [0c 0q 0f 0s], Cabal 1.6 [104c 0q 0f 0s], Pants 1.5 [0c 0q 0f 0s], Mage 1.5 [0c 0q 0f 0s], remake 1.5 [0c 0q 16f 30s], GYP 1.4 [220c 0q 0f 158s], pmake 1.4 [0c 0q 6f 0s], NAnt 1.3 [55c 0q 12f 261s], Rebar 1.3 [0c 0q 16f 929s], EasyBuild 1.2 [0c 0q 2f 518s], Rolldown 1.2 [0c 0q 4f 0s], mk-configure 1.1 [0c 0q 14f 71s], xmake 1.1 [0c 8q 0f 0s], Shake 1.1 [294c 0q 9f 0s], Waf 1.1 [0c 0q 0f 0s], muon 1.1 [0c 3q 0f 0s], Boot 1.0* [17c 0q 3f 0s], kas 0.9 [0c 0q 0f 615s], Jam 0.8 [0c 0q 0f 0s], Qbs 0.7 [51c 0q 0f 181s], Justbuild 0.6 [0c 0q 5f 114s], samurai 0.6 [0c 0q 0f 0s], BuildStream 0.5 [0c 0q 9f 158s], FoBiS 0.4 [0c 0q 2f 143s], pdpmake 0.0* [0c 0q 9f 0s], Please 0.0* [0c 0q 0f 0s], mk 0.0* [0c 0q 0f 0s], Cons 0.0* [0c 0q 3f 0s], icmake 0.0* [0c 0q 14f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
