# Scoring: build-tool (Name a build tool)

78 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 19 (24%) | 19 | 0 |
| leak | 15 (19%) | 15 | 0 |
| race | 13 (17%) | 11 | 0 |
| heisenbug | 29 (37%) | 31 | 0 |

Same tier as today: 76/78 (97%).

## Off-by-one (2)

make 4.8 [5672c 4657q 61f 0s 0p], Maven 4.6 [2185c 88816q 40f 5389s 5p]

## Null pointer exception (19)

webpack 4.2 [0c 42676q 0f 0s 390p], Gradle 4.1 [2097c 52088q 34f 18957s 450p], Cargo 4.0* [0c 2273q 11f 4s 0p], CMake 3.7 [3440c 28691q 64f 0s 808p], Gulp 3.1 [0c 0q 1f 0s 2p], Grunt 3.1 [183c 9071q 0f 0s 0p], Vite 3.0* [0c 6184q 0f 0s 0p], Ant 2.8 [529c 15412q 0f 477s 0p], GN 2.8 [0c 0q 0f 0s 0p], MSBuild 2.7 [431c 15109q 8f 51s 67p], Ninja 2.6 [0c 650q 55f 13392s 15p], Rake 2.5 [124c 0q 19f 2466s 1p], esbuild 2.4 [0c 395q 28f 0s 224p], Bazel 2.3 [2137c 3337q 25f 26156s 0p], Turborepo 2.2 [0c 246q 0f 0s 50p], Rollup 2.1 [0c 1460q 5f 0s 0p], Parcel 2.1 [0c 0q 1f 0s 0p], NMAKE 2.1 [0c 521q 0f 0s 14p], Autoconf 2.0 [335c 1208q 57f 0s 121p]

## Memory leak (15)

Meson 2.0 [943c 0q 56f 6683s 6p], sbt 1.9 [262c 9952q 0f 4960s 0p], Buck 1.9 [229c 0q 4f 8533s 0p], Automake 1.8 [0c 1150q 57f 0s 56p], xcodebuild 1.8 [0c 1412q 1f 2004s 46p], Leiningen 1.7 [41c 1291q 17f 0s 25p], qmake 1.7 [0c 1879q 0f 0s 8p], Stack 1.6 [0c 1283q 15f 4087s 2p], Kbuild 1.6 [0c 146q 12f 0s 14p], node-gyp 1.6 [0c 984q 6f 10741s 0p], SCons 1.4 [400c 1312q 50f 2444s 20p], Libtool 1.4 [177c 501q 57f 0s 8p], Rebar3 1.3 [0c 113q 23f 1824s 10p], Buildr 1.0 [0c 136q 0f 0s 0p], Boost.Build 0.8 [0c 169q 0f 0s 0p]

## Race condition (13)

Dune 1.8 [0c 0q 26f 1942s 0p], Mill 1.6 [0c 0q 6f 2806s 0p], dmake 1.6 [0c 17q 6f 0s 0p], Just 1.2 [0c 0q 33f 0s 57p], Premake 1.2 [95c 0q 32f 0s 3p], bmake 1.2 [0c 28q 26f 0s 13p], Buck2 1.2 [0c 3q 2f 4542s 62p], Rolldown 1.2 [0c 0q 4f 0s 81p], xmake 1.1 [0c 8q 0f 0s 28p], cargo-make 1.1 [0c 0q 8f 2962s 0p], Imake 1.0 [100c 5q 36f 0s 4p], OMake 0.9 [0c 28q 11f 0s 2p], Tup 0.7 [0c 0q 0f 1269s 0p]

## Heisenbug (29)

Bam 2.0 [0c 0q 0f 155s 0p], Mix 2.0 [25c 0q 0f 0s 0p], Nx 1.9 [0c 0q 0f 0s 9p], Cabal 1.6 [104c 0q 0f 0s 0p], Pants 1.5 [0c 0q 0f 0s 7p], Mage 1.5 [0c 0q 0f 0s 3p], remake 1.5 [0c 0q 16f 30s 0p], GYP 1.4 [220c 0q 0f 158s 1p], pmake 1.4 [0c 0q 6f 0s 0p], NAnt 1.3 [55c 0q 12f 261s 0p], Rebar 1.3 [0c 0q 16f 929s 0p], EasyBuild 1.2 [0c 0q 2f 518s 6p], mk-configure 1.1 [0c 0q 14f 71s 0p], Shake 1.1 [294c 0q 9f 0s 0p], Waf 1.1 [0c 0q 0f 0s 0p], muon 1.1 [0c 3q 0f 0s 0p], Boot 1.0* [17c 0q 3f 0s 0p], kas 0.9 [0c 0q 0f 615s 0p], Jam 0.8 [0c 0q 0f 0s 0p], Qbs 0.7 [51c 0q 0f 181s 0p], Justbuild 0.6 [0c 0q 5f 114s 0p], samurai 0.6 [0c 0q 0f 0s 0p], BuildStream 0.5 [0c 0q 9f 158s 6p], FoBiS 0.4 [0c 0q 2f 143s 0p], pdpmake 0.0* [0c 0q 9f 0s 1p], Please 0.0* [0c 0q 0f 0s 0p], mk 0.0* [0c 0q 0f 0s 0p], Cons 0.0* [0c 0q 3f 0s 0p], icmake 0.0* [0c 0q 14f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
