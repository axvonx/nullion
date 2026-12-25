# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: test framework, testing framework, test harness, test runner, unit test.

## test-framework

21 candidates; 13 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| QuickCheck | 0 | 2 | 2 | 0.40 | npe | judge | npe | — |
| doctest | 2 | 0 | 2 | 0.40 | leak | judge | leak | — |
| falsify | 0 | 0 | 5 | 0.40 | heisenbug | judge | heisenbug | — |
| Hedgehog | 0 | 0 | 1 | 0.25 | womm | pin | race | — |
| KUnit | 24 | 0 | 1 | 0.25 | race | counts | race | — |
| HUnit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Hspec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SmallCheck ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LeanCheck ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tasty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sydtest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sandwich ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| easytest | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| nanospec | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| shelltestrunner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AC-MiniTest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTF | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| tasty-bdd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| polysemy-test ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| skeletest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## test-framework
_Name a test framework_

Works on my machine:
- [ ] nanospec
- [ ] easytest
- [ ] Hedgehog
- [ ] chell
- [ ] other: 

Bit Flip:
- [ ] HTF
- [ ] shelltestrunner
- [ ] Chell
- [ ] falsify
- [ ] sandwich
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 981 |
| harvest | done | 797 |
| filter | done | 75 |
| compare | done | 0 |
| escalate | done | 54 |
| merge | done | 11 |
| obvious | done | 25 |
| recall | failed | 65 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## test-framework
_Name a test framework_

Works on my machine:
- [ ] nanospec
- [ ] easytest
- [ ] Hedgehog
- [ ] chell
- [ ] other: 

Bit Flip:
- [ ] HTF
- [ ] shelltestrunner
- [ ] Chell
- [ ] falsify
- [ ] sandwich
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 981 |
| harvest | done | 797 |
| filter | done | 75 |
| compare | done | 0 |
| escalate | done | 54 |
| merge | done | 11 |
| obvious | done | 25 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 57 |
| precision | pending |  |
| report | pending |  |

## test-framework
_Name a test framework_

Works on my machine:
- [ ] nanospec
- [ ] easytest
- [ ] Hedgehog
- [ ] chell
- [ ] other: 

Bit Flip:
- [ ] HTF
- [ ] shelltestrunner
- [ ] Chell
- [ ] falsify
- [ ] sandwich
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 981 |
| harvest | done | 797 |
| filter | done | 75 |
| compare | done | 0 |
| escalate | done | 54 |
| merge | done | 11 |
| obvious | done | 25 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 21 |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 18:26 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/test-framework.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (HTF; Hedgehog, easytest, nanospec): the owner vets them
- scripts/bank/obvious-draft/test-framework.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 20, pass B kept 19 of 4571 harvested lines |
| obvious coverage | PASS | 32/32 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/test-framework-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 26/79 answers have a verified link (33%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 79 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 10 | 10 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 22 | 22 |
| Memory leak | 9 | 9 |
| Race condition | 13 | 13 |
| Heisenbug | 21 | 21 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## test-framework
_Name a test framework_

Works on my machine:
- [ ] nanospec
- [ ] easytest
- [ ] Hedgehog
- [ ] chell
- [ ] other: 

Bit Flip:
- [ ] HTF
- [ ] shelltestrunner
- [ ] Chell
- [ ] falsify
- [ ] sandwich
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 981 |
| harvest | done | 797 |
| filter | done | 75 |
| compare | done | 0 |
| escalate | done | 54 |
| merge | done | 11 |
| obvious | done | 25 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 11 |
| precision | done | 25 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:09 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (256): ABAP Unit, ASPUnit, ASUnit, AUnit, AVA, AceUnit, Acutest, AdaTEST 95, Ahven, Alcotest, Alsatian, AntUnit, Apache-Test, Arquillian, Atata, atoum, BDD-for-C, BPELUnit, Bacon, Buster.JS, CFUnit, CLUnit, COBOLUnit, CUTE, CUnitWin32, Cactus, Canoo WebTest, Cantata++, Cgreen, CMockery, CodeceptJS, Codeception, Concordion, CppTest, CppUnit, CppUnitLite, Cuppa, Cutter, DBFit, DFUnit, DOH, DUnit, DUnit2, DUnitX, DbUnit, DbUnit.NET, EUnit, EmbeddedUnit, EmbUnit, Espresso, FPCUnit, FRUIT, FireUnit, FitNesse, FiveAM, FlexUnit, FoxUnit, FsCheck, FTNUnit, GHUnit, GLib Testing, GUnit, Gallio, GoConvey, green, GroboUtils, HUnit-Plus, Igloo, J3Unit, JBehave, JDave, JGiven, JSSpec, JSTest.NET, JSUnit, JSpec, JUnitEE, JWalk, Jnario, JsTestDriver, Jtest, Kahlan, Karate, Karma, Lunit, LabVIEW Unit Test Framework, LightBDD, LuaUnit, MATLAB xUnit Test Framework, MOxUnit, MXUnit, MbUnit, Microsoft Unit Testing Framework for C++, Midje, MinUnit, MyTAP, NBi, NUnitAsp, Nala, NanoCppUnit, NaturalSpec, Nette Tester, Nodeunit, NovaProva, OCUnit, OUnit, pFUnit, PGUnit, PHPSpec, utPLSQL, PRUnit, Pest, PicoTest, plunit, QtTest, Quick, QuickCheck++, QuickTest Professional, RITEway, RPGUnit, RUnit, Robotium, rspec-puppet, SASUnit, SRFI-64, SUnit, SVUnit, ScalaCheck, SchemeUnit, SimpleTest, SimplyVBUnit, Simulink Test, Speclj, Specta, Spock, SpryTest, Sput, Symbian OS Unit, TESSY, TSQLUnit, TUT, tape, Test::More, Test::Simple, Test::Class, Test::Harness, Test::Unit, TestBox, TestCafe, TickSpec, Twisted Trial, Unit.js, UnitTest++, Unitils, VBLiteUnit, VI Tester, VUnit, Visual Studio Unit Testing Framework, Vows, XCTest, XLUnit, XSpec, XojoUnit, YUI Test, assert.sh, bash_unit, cfcUnit, clojure.test, cobol-unit-test, cpptest-lite, crpcut, csUnit, easyb, Intern, jqwik, jsUnitTest, jsUnity, lest, lgtunit, libcester, lisp-unit, lua-TestMore, matlab.unittest, MFUnit, MLUnit, MUnit, pgTAP, proUnit, RackUnit, ruby-plsql-spec, screw-unit, specs2, stefil, tSQLt, test.check, tinytest, tpunit++, tsUnit, VbUnit, vbUnitFree, wru, xUnit++, ASTUce, ASTest, Aeryn, BeanTest, Breeze Test, BugEye, Crosscheck, CurlUnit, Enhance JS, Enhance PHP, ExcelVbaUnit, FCTX, FPTest, FUnit, Fixie, Fluint, Fructose, FsTest, GCBLUnit, GrandTestAuto, IEUnit, IdMUnit, Kaputt, LIFT, LibU, Lighttest, PhpInlineTest, TEST.easy, Tap4Pascal, Test::Able, TestApe, Testeez, Testilence, Testy.Ts, TinyUnit, Unit++, Unit-test.el, UnitTestCg, XSLTunit, beanSpec, cfix, cutee, dartunit, db2unit, elk-test, filterunit, slUnit, tclUnit, teenytest, unit.hpp, upp11, usfstl, utMySQL, utTSQL.
- Folded into an existing answer as an alias (3): Cucumber-JVM -> Cucumber, ShUnit -> shunit2, bats-core -> Bats.
- Rejected to design/inbox-rejected/test-framework.md: 33.
- Left for you in the Inbox: 61 (61 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:02 UTC (Sonnet; precision check 7/10, second sample 4/4; flagged (stayed in the Inbox): RestQA (The answer name is a repository alias; the evidence is only a URL on awesome-testing-tools. RestQA is a real API testing tool, but the evidence does not establish it, and the bare name is not a named kind in the sources given.); VectorCAST/C (Real Vector product, but 'VectorCAST/C' is a language-specific edition of VectorCAST. It duplicates VectorCAST/C++ and is a variant of one product.); Foundry (Listed on awesome-testing-tools, but Foundry is an Ethereum smart-contract toolkit (Forge is its test runner); the bare name is ambiguous and the evidence is a namesake Wikipedia article. Not clearly a test framework by this name.))

- Accepted into their suggested tiers as (auto), no source names them (11): HttpUnit, test_run, Shoulda, TestComplete, VectorCAST/Ada, VectorCAST/C++, prove, Parasoft C/C++test, QA Systems Cantata, Test::Class::Moose, Test::Unit::Lite.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/test-framework.md: 41.
- Left for you in the Inbox: 55 (55 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:26 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Capybara (Capybara is an acceptance-test helper library for web apps that drives browsers (a DSL on top of Selenium/rack_test), run via RSpec/Cucumber; it is not itself a test runner. Listed in the Wikipedia category, but its role is a driver/DSL, so it is borderline; excluded as a browser-driving helper.))

- Accepted into their suggested tiers as (auto), no source names them (21): Robolectric, SeaTest, TUnit, Bach, lime, Expectations, FORT, FUTS, ObjexxFTK UnitTest, RK Test, WHITE, RestQA, Maestro, Behat, Cram, Galen Framework, Gauge, JavaTest harness, Linux Desktop Testing Project (LDTP), TestStand, WinRunner.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/test-framework.md: 7.
- Left for you in the Inbox: 55 (53 unsure, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:55 UTC (Sonnet; its 28 unsure to Opus, which answered 28; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (43): Agitar, Balder, Dapp.tools, Foundry, Katalon Studio, SOAtest, Sahi, SilkTest, SoapUI, Squish, Suitest, SureAssert, TBrun, TPT, Test::Builder, Test::DBUnit, Testim, VectorCAST/C, FReT, Legland's MUnit, TestIt, API Sanity Checker, Alcyone SQL Unit, Code Tester for Oracle, CyberTiggyr Test, LBRTW UT, Quality Gate One Studio, Topaz for Total Test, Unified Functional Testing, Athena, Puppetry, AutoTester, ECATT, Eggplant Functional, Java Device Test Suite, Oracle Application Testing Suite, QF-Test, Ranorex Studio, Spec Explorer, TestPartner, Test Studio, UFT One, Visual Test.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/test-framework.md: 9.
- Left for you in the Inbox: 3 (1 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:03 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/10; flagged (stayed in the Inbox): Solaris Test Framework (Not sure it exists under that name; illumos/Solaris used STF historically but evidence is only model memory, so unreliable.))

- Accepted into their suggested tiers as (auto), no source names them (13): go test, Detox, Godog, LLVM lit, PropEr, Proptest, TAEF, WebdriverIO, blktests, jtreg, kvm-unit-tests, pg_regress, xfstests.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/test-framework.md: 0.
- Left for you in the Inbox: 3 (1 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:59 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (37): COBOL Check, Ceedling, Chef InSpec, Common Test, EarlGrey, Expecto, Goss, KIF, KUTTL, Kiwi, Kotest, Molecule, OSVVM, OVM, Rational Functional Tester, Rational Robot, Reqnroll, Serverspec, Spek, Swift Testing, TcUnit, Terratest, Test Kitchen, Test2, Testinfra, UI Automator, UVM, UVVM, cargo-nextest, cocotb, gocheck, gopter, node-tap, nose2, rstest, utest, uvu.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/test-framework.md: 0.
- Left for you in the Inbox: 3 (1 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/test-framework.md: 1.
- Left for you in the Inbox: 2 (0 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
