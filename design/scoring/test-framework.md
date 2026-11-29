# Scoring: test-framework (Name a test framework)

78 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 24 (31%) | 25 | 0 |
| leak | 15 (19%) | 15 | 0 |
| race | 11 (14%) | 11 | 0 |
| heisenbug | 26 (33%) | 25 | 0 |

Same tier as today: 77/78 (99%).

## Off-by-one (2)

JUnit 4.8 [1290c 28001q 24f 7064s], Jest 4.5 [0c 22973q 1f 0s]

## Null pointer exception (24)

pytest 4.3 [956c 10275q 43f 14787s], unittest 4.0* [0c 85406q 1f 0s], Mocha 3.9 [0c 8506q 0f 0s], PHPUnit 3.7 [113c 10039q 1f 20076s], NUnit 3.5 [93c 7488q 9f 2633s], googletest 3.5 [0c 2821q 51f 39796s], Cypress 3.3 [0c 9865q 2f 51044s], Jasmine 3.0 [0c 0q 2f 0s], xUnit 3.0* [1561c 3239q 1f 4618s], RSpec 3.0 [107c 18246q 2f 0s], Cucumber 2.9 [0c 871q 3f 0s], Go testing 2.8 [0c 128q 0f 0s], TestNG 2.8 [0c 8468q 12f 2059s], MSTest 2.5 [0c 3297q 0f 0s], Playwright Test 2.5 [0c 406q 4f 101246s], Minitest 2.4 [0c 1552q 0f 0s], QUnit 2.3 [0c 1112q 0f 0s], Catch2 2.3 [0c 160q 43f 21627s], nose 2.3 [0c 0q 2f 0s], Vitest 2.3 [0c 758q 0f 0s], Ginkgo 2.3 [0c 0q 0f 0s], doctest 2.2 [0c 451q 28f 6990s], testthat 2.2 [0c 376q 0f 0s], Robot Framework 2.1 [0c 6882q 0f 0s]

## Memory leak (15)

ScalaTest 1.9 [0c 1605q 1f 0s], SpecFlow 1.9 [0c 2289q 1f 0s], Nightwatch.js 1.8 [0c 1490q 0f 0s], Hypothesis 1.7 [0c 199q 31f 9272s], Boost.Test 1.6 [0c 269q 0f 0s], Autotest 1.6 [0c 275q 0f 0s], ExUnit 1.6 [0c 118q 0f 0s], Bats 1.6 [0c 0q 25f 6376s], cmocka 1.5 [0c 66q 45f 0s], QuickCheck 1.5 [615c 428q 16f 793s], CppUTest 1.4 [0c 99q 22f 1486s], CUnit 1.4 [0c 80q 0f 0s], CxxTest 1.3 [0c 39q 15f 173s], Hspec 1.1 [0c 77q 0f 0s], HUnit 0.9 [0c 58q 12f 132s]

## Race condition (11)

Behave 1.9 [0c 0q 3f 3552s], Pester 1.7 [0c 0q 2f 3388s], shunit2 1.5 [0c 9q 17f 1740s], Criterion 1.3 [0c 0q 11f 2318s], DejaGnu 1.2 [0c 3q 42f 0s], Linux Test Project 1.1 [0c 0q 1f 2623s], ShellSpec 1.1 [0c 0q 8f 1408s], Check 1.0* [0c 0q 49f 1174s], Greatest 1.0* [0c 0q 5f 1543s], SmallCheck 0.8 [0c 20q 0f 0s], Kyua 0.8 [0c 0q 22f 176s]

## Heisenbug (26)

Protractor 1.8 [0c 0q 0f 0s], Unity 1.7 [0c 0q 0f 0s], ATF 1.7 [0c 0q 0f 147s], Busted 1.7 [0c 0q 0f 0s], ERT 1.6 [0c 0q 0f 0s], Sharness 1.6 [0c 0q 6f 395s], fast-check 1.3 [0c 0q 0f 0s], Chell 1.2 [0c 0q 1f 0s], Tasty 1.1 [0c 0q 0f 0s], nanospec 1.1 [0c 0q 0f 0s], KUnit 1.0 [0c 0q 0f 0s], sydtest 1.0 [0c 0q 0f 0s], tasty-bdd 1.0 [0c 0q 0f 0s], tcltest 0.8 [0c 1q 0f 0s], kselftest 0.8 [0c 0q 0f 0s], falsify 0.8 [0c 0q 0f 0s], shelltestrunner 0.8 [0c 0q 6f 158s], Sandwich 0.7 [0c 0q 1f 0s], GCC testsuite 0.7 [0c 0q 0f 0s], easytest 0.7 [0c 0q 0f 0s], Hedgehog 0.7 [0c 0q 0f 0s], LeanCheck 0.6 [0c 0q 0f 0s], illumos ctests 0.2 [0c 0q 0f 0s], polysemy-test 0.2 [0c 0q 0f 0s], AC-MiniTest 0.0* [0c 0q 0f 0s], skeletest 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
