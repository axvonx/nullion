# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## programming-language

60 candidates; 37 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| E ⚠ counts said off-by-one | 7664 | 52098 | 128709 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| S ⚠ counts said off-by-one | 9909 | 133656 | 208970 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| D | 1863 | 48219 | 31436 | 0.94 | off-by-one | counts | npe | — |
| Scheme ⚠ counts said off-by-one | 421 | 102358 | 68747 | 0.94 | leak | judge (override) | leak | — |
| C* ⚠ counts said off-by-one | 8889 | 22215 | 24597 | 0.93 | heisenbug | judge (override) | heisenbug | — |
| T ⚠ counts said off-by-one | 6123 | 21455 | 27824 | 0.93 | heisenbug | judge (override) | heisenbug | — |
| K ⚠ counts said off-by-one | 532 | 36283 | 40880 | 0.91 | heisenbug | judge (override) | heisenbug | — |
| P ⚠ counts said off-by-one | 1764 | 15207 | 26303 | 0.89 | heisenbug | judge (override) | heisenbug | — |
| B | 2000 | 12092 | 20215 | 0.87 | npe | counts | npe | — |
| Q ⚠ counts said npe | 449 | 15925 | 14805 | 0.84 | heisenbug | judge (override) | heisenbug | — |
| V ⚠ counts said npe | 1091 | 10845 | 11849 | 0.84 | heisenbug | judge (override) | heisenbug | — |
| F ⚠ counts said npe | 938 | 5736 | 15613 | 0.82 | heisenbug | judge (override) | heisenbug | — |
| J ⚠ counts said npe | 327 | 3479 | 5842 | 0.74 | heisenbug | judge (override) | heisenbug | — |
| Transcript ⚠ counts said npe | 1 | 6411 | 4978 | 0.64 | heisenbug | judge (override) | heisenbug | — |
| Euler ⚠ counts said npe | 2 | 3821 | 3875 | 0.63 | heisenbug | judge (override) | heisenbug | — |
| Bend ⚠ counts said npe | 4 | 1816 | 1172 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| Fish | 2 | 3753 | 747 | 0.57 | npe | counts | leak | — |
| Prolog++ ⚠ counts said leak | 5 | 2800 | 502 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| ACC ⚠ counts said leak | 30 | 584 | 772 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| A Sharp ⚠ counts said leak | 5 | 296 | 1926 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| COMPASS ⚠ counts said leak | 2 | 917 | 457 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| Bash | 392 | 64 | 94 | 0.45 | leak | counts | npe | — |
| LabVIEW ⚠ counts said leak | 0 | 459 | 49 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Eiffel | 0 | 154 | 43 | 0.32 | leak | counts | leak | — |
| Promela | 3 | 93 | 22 | 0.31 | race | counts | heisenbug | — |
| PostScript | 7 | 81 | 11 | 0.30 | race | counts | leak | — |
| ProbLog | 0 | 35 | 48 | 0.27 | race | counts | heisenbug | — |
| FFP | 0 | 40 | 18 | 0.24 | race | counts | heisenbug | — |
| Mentat | 0 | 14 | 49 | 0.24 | race | counts | heisenbug | — |
| Macsyma | 0 | 48 | 7 | 0.22 | heisenbug | counts | heisenbug | — |
| Vadalog | 0 | 25 | 7 | 0.19 | heisenbug | counts | heisenbug | — |
| F-logic | 0 | 40 | 4 | 0.19 | heisenbug | counts | heisenbug | — |
| DBase ⚠ counts said heisenbug | 0 | 27 | 1 | 0.15 | leak | judge (override) | leak | — |
| HiLog | 0 | 12 | 3 | 0.14 | heisenbug | counts | heisenbug | — |
| Flora-2 | 0 | 6 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| Ezhil | 0 | 2 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Vector Pascal | 0 | 6 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Z-level | 0 | 2 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Scsh | 0 | 1 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| PowerBuilder | 0 | 2 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| S-Lang | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Swift (parallel scripting language) | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| NXT-G | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| A-0 System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMS EXEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Easytrieve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GLBasic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GraphTalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 1401 Symbolic Programming System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Janus (concurrent constraint programming language) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Janus (time-reversible computing programming language) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legoscript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mortran ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ratfiv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visual DataFlex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Аналитик ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Z shell ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Operational Control Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BLIS/COBOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SOPHAEROS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): P (counts said off-by-one, now heisenbug), V (counts said npe, now heisenbug), E (counts said off-by-one, now heisenbug), Prolog++ (counts said leak, now heisenbug), J (counts said npe, now heisenbug), K (counts said off-by-one, now heisenbug), Q (counts said npe, now heisenbug), A Sharp (counts said leak, now heisenbug), ACC (counts said leak, now heisenbug), Bend (counts said npe, now heisenbug), C* (counts said off-by-one, now heisenbug), DBase (counts said heisenbug, now leak), Euler (counts said npe, now heisenbug), F (counts said npe, now heisenbug), LabVIEW (counts said leak, now heisenbug), S (counts said off-by-one, now heisenbug), Scheme (counts said off-by-one, now leak), T (counts said off-by-one, now heisenbug), Transcript (counts said npe, now heisenbug), COMPASS (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: .ql, 1c:enterprise programming language, 2.pak, 2apl, 3aphp, 3apl, 3dmlw, 4dos, 4th dimension, 68000 assembly, 8080 assembly, a manufacturing language, a#, a+, a++, abap, abasic, abbreviated language for authorization, abbreviated test language for all systems, abc, abc algol, able, abset, abstract state machine language, absys, accent, accent r, access basic, acl2, acorn system basic, action!, actionscript, active oberon, active server pages, activebasic, activevfp, actor, actor-based concurrent language, acucobol, ada, ada 2005, ada 2012, ada 2022, ada 80, ada 83, ada 95, address programming language, adenine, admb, advanced business application language, adventure definition language, advice taker, advpl, aegis (siem platform), agda, agentcubes, agentsheets, agentspeak, agora, aheui, aimaco, aimms, aiscript, al, alcor, aldor, alef, aleph, algae, algebraic logic functional programming language, algebraic semantics, algek, algo, algoid, algol, algol 58, algol 60, algol 68, algol 68c, algol 68r, algol 68rs, algol 68s, algol n, algol w, alice, alkhawarizm, allegro common lisp, alma-0, almir-65, alore, alpaca, alpha, alphard, altair basic, altera hardware description language, altran, alusus, amazon shading language, amber, ambienttalk, ambit, amiblitz, amiga basic, amiga e, amos, ampersand, ampl, ample, ana, analitik, analytica, analytical engine order code, angelscript, ansi x3.226, ansys parametric design language, apache ant, apache groovy, apex, apl, aplx, apmonitor, apple, apple dylan, applescript, applesoft basic, april apl, aqasm, arb assembly language, arc, arduino, arendelle, arexx, argh!, argos, argus, arith-matic, arkts, arla, arm assembly, arm neon, armada, armscript, arrowfuck, art, artemis, artemis (pentest platform), ascend, asic, asm.js, aspectc++, aspectj, assembler, assembly language, assemblyscript, assiris, assk, astek, asymptote, atari basic, atari logo, atari microsoft basic, atari pascal, atari st basic, ateji px, atlas autocode, atlas transformation language, atoll, atom, ats, atscript, austral, autocode, autohotkey, autoit, autolisp, automatically programmed tool, avenue, averest, awk, awra, axum, azure bicep, azure resource manager, b-prolog, b4x, babbage, baby modula-3, bacaic, bal, ballerina, baltazar, baltie, bancstar programming language, basic, basic 8, basic a+, basic for qt, basic sound extension, basic-f, basic-g, basic-i, basic-plus, basic09, basic4android, basic4gl, basic4ppc, basicx, bbc basic, bbj, bbn lisp, bc, bcpl, bcy, beanshell, beatnik, beef, beflix, befunge, behavioral description language, bertrand, beta, bidule, biological expression language, birkbeck assembler, bistro, bitc, bkengine, bla, bliss, blitz basic, blitz2d, blitz3d, blitzmax, blitzplus, blockly, bloom, bloop and floop, blub, blue, bluespec, inc., bnr prolog, boehm unnamed coding system, bogus, bon, boo, boomerang, bosque, bourne shell, bpel script, bqn, brainfuck, brief code, brown university interactive language, brutus2d, bs, bsaspec, bubble, business application language, business automation framework, business intelligence markup language, business process execution language, c, c intermediate language, c shell, c with classes, c#, c++, c++/cli, c++/cx, c/al, c2, c3, ca-telon, caché objectscript, cadence skill, cafeobj, cai-auth, cai-cloud, cai-vault, cal actor language, calm, caml, caml light, caméléon, candle, cangjie, capsl, carbon, cascading style sheets, casio basic, cat, categorical programming language, catrobat, cayenne, cbasic, cduce, cecil, ceemac, cel, cemma, cerner ccl, cesil, ceylon, cfscript, cg, cgol, ch, chain, chaos, chapel, charity, charm, charm++, chatscript, chavascript, checked c, chef, chez scheme, chibi scheme, chicken, chill, chinese basic, chinesepython, chip, chip-8, chipmunk basic, chomski, chuck, church, ciao, cics, cilk, cilk plus, cilk++, cimple, cirq, citrine, clacl, claire, clarion, clascal, classic visual basic, clean, clipper, clips, clisp, clist, clojure, clojurescript, close to metal, clp(r), cltl1, cltl2, clu, cluster, cms-2, cmu common lisp, coarray fortran, cobol, cobol.net, cobolscript, cobra, coffee, coffeescript, cola, coldfusion markup language, colony framework, color basic, colorforth, comal, comet, comfy, comit, commodore basic, commodore basic v2, common intermediate language, common lisp, common lisp music, common workflow language, commonloops, communication access programming language, compact application solution language, compact ii, compiler description language, component pascal, compool, computest, comtran, con script, concurrent c, concurrent euclid, concurrent haskell, concurrent ml, concurrent pascal, concurrent prolog, constraint handling rules, continuous function chart, control language, converge, cool, coral 66, corbascript, corc, cornell university programming language, corvision, cosmicos, cow, cowsel, cpc coding scheme, cpl, cqp-kod, crn++, croc, cryptol, crystal, cs-4, csmp iii, csound, css preprocessor, cub, cuis smalltalk, cuneiform, curl, curlywas, curry, curry notation system, cweb, cybil, cycl, cyclone, cypher query language, cython, céu, cω, dadisp, dafny, dao, dap fortran, dark, darkbasic, darsimco, dart, dartmouth algol 30, dartmouth basic, darwin, dasl, data access language, data general business basic, data language interface, dataflex, datalog, datalogz, dataparallel c, datatrieve, dbyte, deadfish, deesel, delegua, delphi, delphi prism, delta cobol, dependency constraint language, dependent ml, design by numbers, deterministic parallel java, dexterity, dg/l, dhall, dialect, dibol, dice, digital asset modeling language (daml), digital command language, discipulus, disk extended color basic, div games studio, djprocode, dm, dodo0, dog, dolittle, doors extension language, dope, draco, dragon, drakon, drama, drools rule language, dual, dup programming language, dylan, dylan.net, dynamo, dzaima apl, earsketch, ease, easy programming language, easylanguage, ec, ecl, eclipse, edgeql, edinburgh imp, edison, editing generator, eff, efl, egison, egl, el-76, elan, elgolog, eli, elixir, elliott algol, elm, eltron programming language, elvish, emacs lisp, embedded c, embedded visual basic, emerald, emmental, emoticon, enchanting, eniac coding system, eniac short code, enterprise mashup markup language, entry, envelop, ep-basic, epigram, erlang, esc/pos, escher, esterel, eta, etamil, etoys, euclid, eulisp, euphoria, euslisp robot programming language, eventscripts, ex-basic, exapt, exec 2, executive systems problem oriented language, exel, expect, extempore, extended backus–naur form, extended ml, extended pascal, extended syntax of sinclair basic, extendscript, extensible application markup language, extensible embeddable language, extension language kit, f#, f*, f-script, face modeling language, fact, factor, falcon, false, family of programming languages, famous writer, fantasy gamebook engine, fantom, fargo, fasm, fasttrack scripting host, faust, feckfeck, felix, fenix project, fennel, ferite, ficl, filemaker script, filetab, fjax, fjölnir, fl, flacc, flagship, flapjax, flavors, flex, flix, flow, flow chart language, flow java, flow-matic, flowcode, flowgorithm, fo(.), focal, focal-69, focus, foil, formac, formula language, forsythe, forte 4gl, forth, fortran, fortress, foxpro, fp, fp84, fpgac, fractran, frame-based editor, franz lisp, freebasic, freefem++, frege, freiburger code, fremio, frenetic, fricas, fril, frink, frontier-guarded datalog, full basic, futhark, futurebasic, fuzzy control language, fx-87, fxml, g-code, g-portugol, gadget-typo.js, gallina, gambas, gambit, game description language, game maker language, game oriented assembly lisp, gamemonkey script, gap, gauche, gauss, gdscript, general algebraic modeling system, general refine expression language, generalized automation language, generative modelling language, generic, genexus, genie, genus, geometric description language, george, gfa basic, gforth, gherkin (bdd language), gibiane, glass, gleam, global arrays, globule, gnolang, gnu awk, gnu common lisp, gnu e, gnu epsilon, gnu guile, gnu mathprog, gnu prolog, gnucobol, go, gobra, gobstones, gofer, golfscript, golo, golog, google apps script, gosu, gpm, gpss, graalvm, grace, grammatical framework, grap, graphics layout engine, graphics programming language, grass, grasshopper 3d, green, gremlin, grgen, gscript, gsql, gt.m, guarded datalog, guarded horn clauses, guix workflow language, guppy, gödel, hack, haggis, hal/s, hale, halide, hamilton c shell, haml, hancock, handel-c, hangul basic, harbour, hare, hartmann pipeline, haskell, haskell 98 features, haxe, hc-basic, helium, hermes, hewlett-packard graphics language, hiasm, hierarchical editing language for macromolecules, hierarchical music specification language, high level assembly, high level shader language, high performance fortran, himawari, hindawi programming system, hoc, hollywood, holyc, honeywell argus, hop, hope, hopscotch, hot soup processor, hp basic for openvms, hp time-shared basic, hp-gl, hpcc, hprtl, hq9+, hq9++, hugo, hume, hy, hybris, hybrix programming language, hyperfun, hyperlambda, hyperscript, hypertalk, h🌍, ibm advanced basic, ibm basic, ibm cross system product, ibm disk basic, ibm informix-4gl, ibm pl/s, ibm query management facility, ibm rpg ii, ibm rpg iii, ibm system/36 basic, ici, icon, icon-l, id, idef1x, idql, idris, iitran, illumination software creator, ilnumerics.net, imba, impromptu, improved microdrive basic operating system, impulse c, incr tcl, inform, information processing language, ink, installer, instruction list, integer basic, intel concurrent collections, intel parallel building blocks, interactive c, interactive data language, intercal, interlisp, intermediate programming language, internal translator, interpress, intersystems caché, io, ioke, iota and jot, iptscrae, iris (ai orchestrator), ironlisp, ironscheme, isetl, isetlw, islisp, iswim, itk, ixi lang, izibasic, j#, jade, jai, jakarta expression language, jal, jam, janet, janus, janus (ai control threshold), jasmin, jass, java, java 21, java agent development framework, java-hamster-model, javafx script, javascript, javascript for automation, jaws scripting language, jean, jeem, jess, jesta, jim tcl, jmax, jmodelica.org, job control language, jocaml, joe-e, join java, join-pattern, jolie, joss, joule, jovial, joy, joyce, jq, jr-basic, jrt, js++, jscript, jsfuck, jsish, jsoniq, jsx, judoscript, julia, jump, just basic, kabal, kaitai struct, kaleidoscope, kalimat, kamilalisp, kara, karel, karel++, katahdin, kawa, kaya, kemuri, kent recursive calculator, keykit, keysight vee, kid’s programming language, kinetic rule language, kirikiri, kirikiri z, kiste, kixtart, kl0, kl1, klammerausdrücke, klerer-may system, km, knitro, kobo programming language, kodu game lab, kogut programming language, kojo, kompiler, koord, kornshell, kotlin, krl, krypton, ks programming, kturtle, kuka robot language, kumir, kyma, l sharp, l2, ladder logic, language for systems development, language h, laning and zierler system, laser basic, lasso, latino, lava, lazy k, lazy ml, lc-3, lcm, le lisp, lean, lean 3 file format, lean 4 file format, lean file format family, leap, leda, leet, lego, leta (ai assistant), level i basic, lexico, lfe, liberty basic, libreoffice basic, light.vn, limbo, linc 4gl, linda, linden scripting language, linear datalog, lingo, links, linotte, lioness, lips, liquidsoap, lis, lisa, lisaac, lisp, lisp 2, lisp machine lisp, lisp-based intelligent software agents, lispworks, lite-c, lithe, little b, little implementation language, little smalltalk, livecode, livescript, locomotive basic, lodu code, logel, logic basic, logica, loglan, loglan 82, loglan 88, logo, logtalk, lolcode, loom, loops, lotusscript, lpc, lse, lse64, ltr, lua, luau, lucee, lucid, luna, lush, lustre, lyapas, lynx, lzx, m language, m4, macintosh common lisp, maclisp, macro-10, macro-11, macroml, mad, magik, magma-lisp, mai basic four, make, malbolge, mama, mana, managed extensions for c++, manchester scene description language, mapbasic, mapbox style specification, maple, maplibre style specification, mapper, mark iv, mary, math-matic, mathcad, mathematica, matlab, matrix math, maude system, mavka, max, maxscript, maya embedded language, mbasic, mc#, mcpl, mdl, mela, mercury, mesa, met english, meta ii, metal shading language, metamath, metaobject protocol, metapost, metaquotes language, mewar programming language, mexscript, micro lua ds, microalg, microblocks, micromondes, microsoft basic, microsoft c, microsoft excel macro, version 4, microsoft macro assembler, microsoft pascal, microsoft small basic, microsoft visual programming language, midas, miis, milk, mimic, minc, mind, minimal basic, minizinc, minus, mirah, miranda, mirc scripting language, misty, mit/gnu scheme, miva script, mixal, mizar, ml, mlab, mlisp, mobile basic, mocklisp, modelica, modula, modula-2, modula-2+, modula-3, mojo, mol-360, molog, mondrian, monkey x, moo, moonscript, mosel language, motis, motoko, mouse, move, mozart programming system, mpd, ms basic for macintosh, mshell, mst workshop, msx basic, muddl, mudlle, muf, mulan, multilisp, mumps, music macro language, music markup language, music-n, mxml, myrddin, nadeshiko, napier88, nars2000, nasal, nato.0+55+3d, natural, navy electronics laboratory international algol compiler, ncar command language, neat, nekovm, nemerle, neo sign 0f misery, nesc, nesfab, nesl, nessus attack scripting language, net.data, netlogo, netrexx, netwide assembler, newlisp, newp, newspeak, newsqueak, newtonscript, next byte codes, ngn apl, nial, nice, nickle, niki – der roboter, nil, nim, nix, njs, nock, nomad, nonprocedural language, noop, nord programming language, not exactly c, not quite c, notify hub (messaging gateway), npl, npr, nqp, ns basic, nscripter, nscripter2, nushell, nwscript, nyquist, o-matrix, o:xml, oak, oaklisp, oberon, oberon-2, obix, obj, obj2, obj3, object lisp, object oberon, object pascal, object rexx, object-oriented turing, object-pl/sql, objective-c, objective-j, objectlogo, objectpal, objectstar, objvlisp, objvprolog, obliq, ocaml, occam, occam-π, octave, odd, odin, ometa, oml, omnibac symbolic assembler, omnimark, online javascript ide, onscripter, ooc, ook!, oolong, opa, opal, open programming language, open roberta, open shading language, opencl, openedge advanced business language, opengl es shading language, opengl shading language, openlisp, openmodelica, openmx, openoffice basic, openqasm, openroad, ops5, optimization programming language, optimj, orc, orca, orca/modula-2, oriel, orwell, otus lisp, otx, overpass ql, overpass xml, ox, oxygene, oz, p#, p4, pact, page description markup language, pal, pal-11r, pan, panoramic, paradox, parasail, pari/gp, parlog, parrot assembly language, parser, pascal, pascal script, pascalabc.net, pastel, path, pauscal, pawn, pbrain, pcastl, pearl, pencil code, peoplecode, perl, perl data language, personal printer data stream, petr, pforth, pharo, phoenix object basic, php, php4delphi, phrogram, pic, pic micro pascal, pico, picolisp, pict, piet, pike, pillar, pilot, pipeline pilot, pixie, pixilang, pizza, pkl, pl-11, pl-6, pl/0, pl/8, pl/c, pl/i, pl/java, pl/lua, pl/m, pl/p, pl/perl, pl/pgsql, pl/python, pl/r, pl/scheme, pl/sql, pl/tcl, pl/x, pl360, planc, plankalkül, planner, plasma, plex, plexil, pliant, plus, pluscal, pnuts, polymorphic programming language, polymorphic recursion, polyphonic c#, ponie, pony, pop-11, pop-2, poplog, portable standard lisp, portal, portlet, posxml, potion, potterswheel, pow!, power fx, powerbasic, powerhouse, powerscript, powershell, ppl, pql, praspel, print, printer command language, printer job language, prismio, pro*c, pro-dos basic, processing, processing.js, procyon, prodel, production rule representation, profile scripting language, progol, program composition notation, programmable command language, programmation automatique des formules, programming computable functions, programming language for business, programming language for distributed systems, programming with big data in r, prograph, progres, project builder, project verona, prolog, promal, prosa, prose, proset, protel, proteus, prova, providex, ps 440, ps-algol, ptolemy project, ptql, publicodes, pure, purebasic, purescript, pv-wave, pwct, pxem, py, pylinda, pyomo, pyret, pyrex, pyscript, pythagoras, python, python 3, python for s60, pyunit, p′′, q#, qalb, qb64, qbasic, qi, qml, qore, qu, quakec, quantum computation language, quartz composer, quel, quickbasic, quickpascal, quiktran, quill, r, r++, racket, raku, rank, rant, rapid, rapidbatch, rapira, raptor, rascalmpl, ratfor, rational modeling language, rbasic, rc, rcml, rcx code programming language, read/print, reaktor, real-time cmix, realbasic, realtime programming language, reason, rebol, red, redcode, refal, regional assembly language, reia, relevance language, ren'py, rescript, reversed brainfuck, rex, rexx, rgss, ring, risc-v assembly language, risclua, rlab, robic, robik, robot battle, robotc, roc, rochester assembler, rockstar, rocky mountain basic, rocq prover, roop, root, roy, rpal, rpg, rpg code, rpg iv, rpg/400, rpl, rpython, rsl, rtl/2, rtml, ruby, run basic, rur-ple, rust, s-algol, s-plus, s/sl, s2, s3, sa-c, sabretalk, sac programming language, sage, sako, sam basic, sam76, sampl, sarl, sas language, sasl, sass, sassscript, sather, satysfi, sawik, sawzall, scala, scalable application language, scallop, scelbal, scheme scribe, sci continuous system simulation language, scientific vector language, scilab, scm, scm script, scol, scoop, scratch, scratchjr, script, script-fu, script.net, scripter3, scriptlet, scriptol, scumm, secure operations language, sed, seed7, self, sense, sensetalk, sequencel, sequentielle formelübersetzung, server side includes, setl, setl2, shaderlab, shakespeare, sheerpower4gl, shell programming/introduction, shelllite, shen, short code, sicstus prolog, sieve, sigma, signal, silq, simpl, simple object language, simple yet powerful scripting language, simscript, simul, simula, simulink, sinclair basic, sing#, singularity, sisal, sk8, skribe, sl5, slam, slate, sleep, slip, slowlang, small, smallbasic, smalltalk, smart pascal, smetana, smil timesheets, smt-lib, snap!, snap4arduino, snek, sneps, snobol, snobol4, snostorm, snowball, solidity, solidthinking embed, sort merge generator, soufflé, source, sp/k, space programming language, spark, sparql, sparql 1.0, sparql 1.1 query language, sparql-generate, speakeasy, spectator, speedcoding, spice, spice lisp, spiderbasic, split-c, spoon, sqf, sql, sql*plus, sql/psm, sqlpl, sqr, squeak, squirrel, sr, stackless python, stadyn, stagecast creator, stan, standard ml, standard ml of new jersey, stanford artificial intelligence language, stanislaus, starlark, starlogo, stata, stateflow, stella, stencyl, stoic, storyboard, stos basic, strand, stringcomp, strongtalk, structured audio orchestra language, structured text, stylus, subl, subleq, subtext, sue, suika2, suneido, superbase database, superbasic, supercollider, supernova, superpascal, superplan, supertalk, surgescript, svelte, swi-prolog, swift, swift lispkit, sycl, sympl, synchronized multimedia integration language, synergy dbl, syntax definition formalism, synthedit, systembuilder/sb+, systems programming language, systemverilog, t++, table producing language, tacl, tacpol, tads, tcl, tclx, tea, teco, tekkie uni, telcomp, telescript, teml, tex, text executive programming language, text processing utility, the join calculus language, thinbasic, think c, thue, ti-basic, ti-basic 83, tigerjython, timber, tink, tiny, tiny basic, tinyscheme, tla+, tmg, tnsdl, toit, tom, tomview, toontalk, topology and orchestration specification for cloud applications, torino, touchdesigner, touchdevelop, trac, trade space visualizer, transact-sql, transaction application language, tree-meta, treelang, treetop, trellis-owl, tritium, triton, true basic, ttcn, ttcn-3, ttm, ttsneo, turbo basic, turbo c++, turbo pascal, turbo pascal oop, turbo-basic xl, turbo51, turbowarp, turing, turing+, turtlestitch, tutor, tuz-3, twelf, txl, type description language, typescript, ubercode, ucblogo, ucsd pascal, uiua, umple, uncol, unicode, unicon, uniface, unified expression language, unified parallel c, unilang, unity, universal test specification language, unlambda, unobtrusive javascript, unrealscript, ur/web, urbi, urduscript, urq, uwsc, uxntal, vala, variable assembly language, varphi language, vax macro, vedic programming language, verse, verus, vienna definition language, vilnius basic, vimscript, vintage basic, viola, viper, viple, virgil, visicalc, visual basic .net, visual basic 6, visual basic for applications, visual basic script, visual basic types, visual dialogscript, visual foxpro, visual j++, visual logic, visual novel maker, visual objects, visual prolog, visual t#, von neumann and goldstine graphing system, vscript, vsxu, vvvv, watfiv, wavegl, web, web language, webassembly, webgl, webgpu shading language, webmethods flow, wenyan‑lang, whiley, whirlwind assembler, whitespace, wics, windows app studio, wiring, wlanguage, wmlscript, wolfram language, wollok, wordbasic, work flow language, wql, wren, wsfn, wxbasic, wyvern, x#, x++, x10, x86 assembly language, xacml, xbase++, xbasic, xblite, xc, xcalablemp, xcore xs1, xcy, xdl, xerox escape sequence, xgql, xharbour, xl, xlnt, xml, xml sapiens, xml user interface language, xmtc, xod, xojo, xotcl, xpath, xpl, xpl0, xproc, xprofan, xquery, xsb, xslt, xtend, xupdate, yarn spinner, yawl, yedalog, yellow, yoix, yorick, ys megabasic, z++, z80 assembly, zebra, zedra, zen script, zeno, zetalisp, zetasql, zhpy, zig, zil, zimbu, zonnon, zoomscript, zopl, zpl, zscript, λprolog

## Pipeline report

Generated 2026-11-30 16:49 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage search failed: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/bank/source-names.py programming-language` exited 1: :
  File "/Users/axvon/nullion/scripts/bank/source-names.py", line 558, in <module>
    sys.exit(main())
             ~~~~^^
  File "/Users/axvon/nullion/scripts/bank/so**

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 410, pass B kept 397 of 2071 harvested lines |
| link coverage | PASS | 1153/1914 answers have an article (1027 found now) (60%); score.py looks up the rest itself |
| answer count | PASS | 1914 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 13 | 7 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 76 | 71 |
| Memory leak | 243 | 239 |
| Race condition | 121 | 118 |
| Heisenbug | 1459 | 1458 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 37.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## programming-language
_Name a programming language_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | pending |  |
| harvest | done | 0 |
| filter | done | 82 |
| compare | done | 0 |
| escalate | done | 90 |
| merge | done | 32 |
| aliases | done | 218 |
| recall | pending |  |
| links | done | 1 |
| precision | pending |  |
| search | failed | 0 |
| report | pending |  |

## Re-source report

2026-11-30 17:52 UTC, scripts/bank/resource.py (pipeline v1, f4707cb). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 1857 -> 1889 (32 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 59): 54 -> 59 playable. Still missed (no source names them; add by hand if they belong): none.
- Precision on added answers: 10/10 members; tier questionable: D, LabVIEW, J, COMPASS.
- Sources added to the plan: Category:Array programming languages, Category:Esoteric programming languages, Category:Logic programming languages, Category:Object-oriented programming languages, Category:Programming languages created in the 1950s, Category:Scripting languages, Category:Systems programming languages, refs/wikipedia-lists/Comparison_of_programming_languages.links.txt, refs/wikipedia-lists/List_of_programming_languages.links.txt; scope Main sources written: Object-oriented programming languages, Comparison of programming languages, Scripting languages, Systems programming languages, List of programming languages.
- Cost: 40 calls, 183,134 tokens in, 269,592 out; 1167 s wall (scope 11s, memory 36s, sources 2s, pipeline 205s, promote 2s, names 673s, precision 238s).

### Added, by tier

- **Off-by-one** (2): Bash, D
- **Null pointer exception** (8): B, dBase, Eiffel, LabVIEW, PostScript, Scheme, V, Zsh
- **Memory leak** (9): T, F, E, S, J, K, NXT-G, PowerBuilder, Q
- **Race condition** (6): Bend, COMPASS, Ezhil, Mortran, Promela, S-Lang
- **Heisenbug** (7): A-0 System, C*, Euler, CMS EXEC, FFP, Ratfiv, Visual DataFlex

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (23): M (MUMPS), Pig Latin, BlooP, CFEngine, ColdFusion, DinkC, Easy PL/I, Easytrieve Plus, @Formula, GOTRAN, Groovy, IBM Basic Assembly Language, J++, JScript .NET, Kodu, Power Query M, MHEG-5, NSIS, POV-Ray SDL, Pure Data, QtScript, Serpent, Tensilica Instruction Extension.
- Folded into an existing answer as an alias (3): Jython -> Python, TopSpeed Modula-2 -> Modula-2, Visual LISP -> AutoLISP.
- Rejected to design/inbox-rejected/programming-language.md: 0.
- Left for you in the Inbox: 21.

### 2026-12-01 03:14 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Calcpad, LANSA, LINC, Magma, MuPAD, PortablE.
- Folded into an existing answer as an alias (1): Rocq -> Rocq prover.
- Rejected to design/inbox-rejected/programming-language.md: 1.
- Left for you in the Inbox: 13 (7 unsure, 6 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:13 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): ALAN, RPL/2, SPITBOL, UniComal, Visual Basic, WinBatch.
- Folded into an existing answer as an alias (1): ooRexx -> REXX.
- Rejected to design/inbox-rejected/programming-language.md: 0.
- Left for you in the Inbox: 15 (9 unsure, 6 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:29 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Grasshopper, LLL, LIFE, Bigwig, Elf, cT.
- Folded into an existing answer as an alias (1): Flexus COBOL -> COBOL.
- Rejected to design/inbox-rejected/programming-language.md: 1.
- Left for you in the Inbox: 15 (9 unsure, 6 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:20 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): elastiC World (Found on a language list page, but I can't confirm this is a language rather than a product or namesake. 'elastiC' is a language, but 'elastiC World' looks like a page title or variant, not the language's name.))

- Accepted into their suggested tiers as (auto), no source names them (61): *Lisp, ACC, ALGOL Y, ARC Macro Language, Pixel Bender, ACSL, Arden Syntax, Artspeak, Associative Programming Language, Binary combinatory logic, BrookGPU, Böhm's language, CMS Pipelines, CRM114, Concurrent MetateM, Daplex, Dartmouth Oversimplified Programming Experiment, Dialog Control Language, ELLA, Flora-2, Function Block Diagram, GASP, GEL, Gri, HiLog, Informix-4GL, Kermeta, L1 and L2, LOOP, Lightweight Java, LispKit Lisp, Mentat, Metafont, miniKanren, OTcl, Operational Control Language, PBASIC, PLAICE, PLaSM, ProbLog, Prolog++, QUIKSCRIPT, RAMIS, RapidQ, Rebeca, RenderMan Shading Language, Reo Coordination Language, Rulelog, S-BASIC, SDS BASIC, ScriptX, SdlBasic, Sequential Function Chart, Small-C, Standard Test and Programming Language, TScript, ToneScript, TreeDL, Ur, xBase, Z-level programming language.
- Folded into an existing answer as an alias (31): Acornsoft LISP -> Lisp, AlphaBasic -> BASIC, Amber Smalltalk -> Smalltalk, Apple Business BASIC -> BASIC, Apple Pascal -> Pascal, B32 Business Basic -> BASIC, BASIC-11 -> BASIC, BASICODE -> BASIC, BASIC Atom -> BASIC, BASIC-256 -> BASIC, Basic/Four -> BASIC, Benton Harbor BASIC -> BASIC, Beta BASIC -> BASIC, Business Basic -> BASIC, CALL/360:BASIC -> BASIC, CLPython -> Python, CircuitPython -> Python, Data General Extended BASIC -> BASIC, Deep Blue C -> C, MSWLogo -> Logo, MacBASIC -> BASIC, Mallard BASIC -> BASIC, Multi-user BASIC -> BASIC, PC-LISP -> Lisp, S-1 Lisp -> Lisp, SIOD -> Lisp, Scheme 48 -> Scheme, Smalltalk MT -> Smalltalk, Wang BASIC -> BASIC, XLISP -> Lisp, XLISP-STAT -> Lisp.
- Rejected to design/inbox-rejected/programming-language.md: 6.
- Left for you in the Inbox: 35 (29 unsure, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:49 UTC (Sonnet; its 13 unsure to Opus, which answered 13; precision check 8/10, second sample 5/7; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): ASSIST (ASSIST (computing) is an IBM mainframe assembler program (an assembler), which is out of scope; source lines are Visual Assist, a different thing.); PEBL (The found line refers to PEBL the open source software program (psychology experiment battery); the Wikipedia article is software, though it has a PEBL scripting language; the listed item is software, not a language.); SPL (No source line; ambiguous disambiguation page. SPL (Stack Programming Language / Spiral/Shakespeare variants) cannot be confirmed as one specific language, so unsure.); elastiC World (Listed on the language list, but 'elastiC World' looks like a variant/site name of elastiC, the language; elastiC itself is the language name, so this is an alias.))

- Accepted into their suggested tiers as (auto), no source names them (13): LIL, NeoBook, Business Rules!, CORN, Phantom, Bigloo, Concise Command Language, Ket, LibreLogo, ML/I, ObjectVision, Petriscript, SuperWaba.
- Folded into an existing answer as an alias (3): LispMe -> Scheme, Southampton BASIC System -> BASIC, System/34 BASIC -> BASIC.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (1): FOR TRANSIT -> Fortran.
- Rejected to design/inbox-rejected/programming-language.md: 8.
- Left for you in the Inbox: 11 (4 unsure, 1 proposed aliases, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:48 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): elastiC World, Picat.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-language.md: 1.
- Left for you in the Inbox: 9 (2 unsure, 1 proposed aliases, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:48 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (46): 05AB1E, Ante, ArnoldC, Borgo, Brachylog, CJam, Cogent, Cairo, Clarity, DYSTAL, Grain, Hexagony, Husk, Inko, Jakt, Japt, Jelly, Koto, LIGO, Lobster, MADCAP, MIRFAC, Michelson, MoonBit, Noir, OMNITAB, Oils, Papyrus, Pine Script, Produire, Pyth, Scilla, SourcePawn, Stax, Sway, Taxi, TidalCycles, Underload, Unison, Vale, Velato, Vyper, Vyxal, Xonsh, Yul, fish.
- Folded into an existing answer as an alias (1): Cadence -> Cadence SKILL.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-language.md: 0.
- Left for you in the Inbox: 9 (2 unsure, 1 proposed aliases, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:57 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): AMTRAN, Action Code Script, BitBitJump, COLASL, Hedy, Koka, Quil, Quipper, Trefunge.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-language.md: 0.
- Left for you in the Inbox: 9 (2 unsure, 1 proposed aliases, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-language.md: 2.
- Left for you in the Inbox: 7 (0 unsure, 1 proposed aliases, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
