# Scoring: build-tool (Name a build tool)

153 answers (Bit Flip and Works on my machine left out); 17 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 20 (13%) | 20 | 0 |
| leak | 36 (24%) | 36 | 0 |
| race | 22 (14%) | 21 | 0 |
| heisenbug | 73 (48%) | 74 | 0 |

Same tier as today: 152/153 (99%).

## Off-by-one (2)

make 4.8 [5672c 4657q 61f 0s 0p], Maven 4.6 [2185c 88816q 40f 5389s 5p]

## Null pointer exception (20)

webpack 4.2 [434c 42676q 0f 0s 390p], Gradle 4.1 [2097c 52088q 34f 18957s 450p], Cargo 4.0* [0c 2273q 11f 4s 0p], CMake 3.7 [3440c 28691q 64f 0s 808p], Gulp 3.1 [162c 0q 1f 0s 2p], Grunt 3.1 [183c 9071q 0f 0s 0p], Vite 3.0* [2106c 6184q 0f 0s 0p], Ant 2.8 [529c 15412q 0f 477s 0p], GN 2.8 [0c 0q 0f 0s 0p], MSBuild 2.7 [431c 15109q 8f 51s 67p], Ninja 2.6 [0c 650q 55f 13392s 15p], Rake 2.5 [124c 0q 19f 2466s 1p], esbuild 2.4 [246c 395q 28f 0s 224p], Bazel 2.3 [2137c 3337q 25f 26156s 0p], Turborepo 2.2 [0c 246q 0f 0s 50p], Rollup 2.1 [0c 1460q 5f 0s 0p], Parcel 2.1 [0c 0q 1f 0s 0p], NMAKE 2.1 [0c 521q 0f 0s 14p], Browserify 2.1 [51c 2954q 1f 0s 10p], Autoconf 2.0 [335c 1208q 57f 0s 121p]

## Memory leak (36)

Meson 2.0 [943c 0q 56f 6683s 6p], sbt 1.9 [262c 9952q 0f 4960s 0p], Swift Package Manager 1.9 [0c 1268q 1f 0s 38p], Buck 1.9 [229c 0q 4f 8533s 0p], Autotools 1.9 [0c 1583q 2f 0s 157p], Snowpack 1.9 [0c 105q 0f 0s 61p], Automake 1.8 [0c 1150q 57f 0s 56p], xcodebuild 1.8 [0c 1412q 1f 2004s 46p], Leiningen 1.7 [41c 1291q 17f 0s 25p], qmake 1.7 [0c 1879q 0f 0s 8p], Stack 1.6 [0c 1283q 15f 4087s 2p], Kbuild 1.6 [0c 146q 12f 0s 14p], node-gyp 1.6 [0c 984q 6f 10741s 0p], Buildroot 1.5 [779c 1018q 1f 0s 103p], SCons 1.4 [400c 1312q 50f 2444s 20p], Task 1.4 [0c 0q 19f 16496s 46p], Libtool 1.4 [177c 501q 57f 1s 8p], PlatformIO 1.4 [0c 371q 10f 9728s 79p], ndk-build 1.4 [0c 380q 0f 0s 2p], Rebar3 1.3 [0c 113q 23f 1824s 10p], Phing 1.2 [0c 383q 6f 1165s 0p], xbuild 1.2 [0c 139q 1f 0s 0p], Invoke 1.2 [0c 35q 1f 0s 6p], colcon 1.1 [0c 38q 1f 0s 7p], BitBake 1.1 [0c 1472q 3f 0s 23p], zc.buildout 1.0 [13c 359q 1f 0s 0p], Buildr 1.0 [0c 136q 0f 0s 0p], psake 1.0 [0c 104q 2f 1620s 0p], ocamlbuild 0.9 [0c 162q 14f 130s 4p], ASDF 0.9 [0c 222q 0f 0s 0p], Tuist 0.9 [0c 12q 3f 5888s 17p], FinalBuilder 0.8 [0c 87q 1f 0s 0p], Boost.Build 0.8 [0c 169q 0f 0s 0p], Earthly 0.8 [0c 0q 6f 12053s 3p], OpenEmbedded 0.7 [0c 525q 0f 0s 18p], Vesta 0.6 [0c 99q 6f 206s 0p]

## Race condition (22)

Dune 1.8 [0c 0q 26f 1942s 0p], Mill 1.6 [0c 0q 6f 2806s 0p], dmake 1.6 [0c 17q 6f 0s 0p], Turbopack 1.5 [0c 20q 1f 0s 73p], Rspack 1.3 [0c 1q 0f 0s 47p], Just 1.2 [0c 0q 33f 0s 57p], Premake 1.2 [95c 0q 32f 0s 3p], bmake 1.2 [0c 28q 26f 0s 13p], Buck2 1.2 [0c 3q 2f 4542s 62p], Rolldown 1.2 [0c 0q 4f 0s 81p], xmake 1.1 [0c 8q 0f 0s 28p], cargo-make 1.1 [0c 0q 8f 2962s 0p], Jake 1.0* [0c 0q 3f 1971s 0p], Imake 1.0 [100c 5q 36f 0s 4p], OMake 0.9 [0c 28q 11f 0s 2p], moon 0.8 [0c 0q 5f 4220s 11p], GPRbuild 0.8 [0c 29q 13f 81s 4p], Visual Build 0.8 [0c 24q 0f 0s 0p], Tup 0.7 [0c 0q 0f 1269s 0p], FTJam 0.7 [0c 0q 22f 0s 0p], doit 0.5 [0c 0q 13f 2101s 1p], netsurf-buildsystem 0.1 [0c 0q 20f 0s 0p]

## Heisenbug (73)

Bam 2.0 [0c 0q 0f 155s 0p], Mix 2.0 [25c 0q 0f 0s 0p], Lage 1.9 [0c 0q 0f 0s 0p], Nx 1.9 [0c 0q 0f 0s 9p], NUKE 1.7 [0c 0q 1f 0s 0p], Cabal 1.6 [104c 0q 0f 0s 0p], Pants 1.5 [0c 0q 0f 0s 7p], Mage 1.5 [0c 0q 0f 0s 3p], remake 1.5 [0c 0q 16f 30s 0p], DUB 1.5 [0c 0q 0f 744s 0p], GYP 1.4 [220c 0q 0f 158s 1p], FAKE 1.4 [0c 0q 0f 0s 0p], pmake 1.4 [0c 0q 6f 0s 0p], Brunch 1.4 [0c 0q 0f 0s 0p], NAnt 1.3 [55c 0q 12f 261s 0p], Rebar 1.3 [0c 0q 16f 929s 0p], EasyBuild 1.2 [0c 0q 2f 518s 6p], Paver 1.2 [0c 0q 1f 0s 0p], FASTBuild 1.2 [0c 0q 2f 0s 9p], Cake 1.2 [0c 0q 0f 0s 0p], mk-configure 1.1 [0c 0q 14f 71s 0p], MMK 1.1 [0c 0q 0f 0s 0p], catkin 1.1 [0c 0q 2f 338s 0p], B2 1.1 [0c 0q 0f 0s 1p], Shake 1.1 [294c 0q 9f 0s 0p], Waf 1.1 [0c 0q 0f 0s 0p], muon 1.1 [0c 3q 0f 0s 0p], jom 1.0 [0c 0q 0f 0s 0p], Boot 1.0* [17c 0q 3f 0s 0p], Broccoli 1.0 [0c 0q 1f 0s 0p], Rush 1.0* [0c 0q 0f 0s 1p], BuildXL 1.0 [0c 0q 0f 0s 2p], Genie 1.0 [0c 0q 9f 994s 0p], Blade 0.9 [0c 0q 0f 0s 0p], Unreal Build Tool 0.9 [0c 0q 0f 0s 0p], xmkmf 0.9 [0c 0q 0f 0s 2p], kas 0.9 [0c 0q 0f 615s 0p], Kobalt 0.9 [0c 0q 1f 0s 0p], Pynt 0.9 [0c 0q 0f 0s 0p], Invoke-Build 0.8 [0c 3q 2f 727s 0p], Sharpmake 0.8 [0c 0q 0f 0s 1p], Jam 0.8 [60c 0q 0f 0s 0p], Soong 0.8 [0c 0q 0f 0s 1p], Tundra 0.8 [0c 0q 2f 473s 0p], Qbs 0.7 [51c 0q 0f 181s 0p], makepp 0.7 [0c 8q 6f 0s 0p], build2 0.7 [0c 4q 7f 0s 10p], Siso 0.7 [0c 0q 1f 0s 0p], Bloop 0.7 [0c 0q 0f 0s 0p], erlang.mk 0.6 [0c 0q 0f 0s 1p], Justbuild 0.6 [0c 0q 5f 114s 0p], samurai 0.6 [0c 0q 0f 0s 0p], clearmake 0.6 [0c 3q 0f 0s 3p], BuildStream 0.5 [0c 0q 9f 158s 6p], FlubuCore 0.5 [0c 0q 0f 0s 1p], melange 0.5 [0c 0q 6f 636s 0p], OpenMake Meister 0.5 [0c 0q 0f 0s 0p], LTIB 0.4 [0c 0q 0f 0s 0p], ElectricAccelerator 0.4 [0c 0q 0f 0s 1p], FoBiS 0.4 [0c 0q 2f 143s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
