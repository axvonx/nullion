# Scoring: test-framework (Name a test framework)

77 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 24 (31%) | 24 | 0 |
| leak | 14 (18%) | 14 | 0 |
| race | 11 (14%) | 10 | 0 |
| heisenbug | 26 (34%) | 27 | 0 |

Same tier as today: 76/77 (99%).

## Off-by-one (2)

JUnit 4.8 [1290c 28001q 24f 7064s 113p], Jest 4.5 [0c 22973q 1f 0s 0p]

## Null pointer exception (24)

pytest 4.3 [956c 10275q 43f 14787s 381p], unittest 4.0* [0c 85406q 1f 0s 59p], Mocha 3.9 [0c 8506q 0f 0s 0p], PHPUnit 3.7 [113c 10039q 1f 20076s 26p], NUnit 3.5 [93c 7488q 9f 2633s 16p], googletest 3.5 [0c 2821q 51f 39796s 20p], Cypress 3.3 [0c 9865q 2f 51044s 0p], Jasmine 3.0 [0c 0q 2f 0s 0p], xUnit 3.0* [1561c 3239q 1f 4618s 25p], RSpec 3.0 [107c 18246q 2f 0s 81p], Cucumber 2.9 [0c 871q 3f 0s 0p], Go testing 2.8 [0c 128q 0f 0s 0p], TestNG 2.8 [0c 8468q 12f 2059s 7p], MSTest 2.5 [0c 3297q 0f 0s 2p], Playwright Test 2.5 [0c 406q 4f 101246s 0p], Minitest 2.4 [0c 1552q 0f 0s 21p], QUnit 2.3 [0c 1112q 0f 0s 1p], Catch2 2.3 [0c 160q 43f 21627s 8p], nose 2.3 [0c 0q 2f 0s 1p], Vitest 2.3 [0c 758q 0f 0s 225p], Ginkgo 2.3 [0c 0q 0f 0s 0p], doctest 2.2 [0c 451q 28f 6990s 28p], testthat 2.2 [0c 376q 0f 0s 0p], Robot Framework 2.1 [0c 6882q 0f 0s 0p]

## Memory leak (14)

ScalaTest 1.9 [0c 1605q 1f 0s 1p], SpecFlow 1.9 [0c 2289q 1f 0s 5p], Nightwatch.js 1.8 [0c 1490q 0f 0s 20p], Hypothesis 1.7 [0c 199q 31f 9272s 0p], Boost.Test 1.6 [0c 269q 0f 0s 0p], Autotest 1.6 [0c 275q 0f 0s 0p], ExUnit 1.6 [0c 118q 0f 0s 8p], Bats 1.6 [0c 0q 25f 6376s 0p], cmocka 1.5 [0c 66q 45f 0s 0p], CppUTest 1.4 [0c 99q 22f 1486s 0p], CUnit 1.4 [0c 80q 0f 0s 2p], CxxTest 1.3 [0c 39q 15f 173s 0p], Hspec 1.1 [0c 77q 0f 0s 0p], HUnit 0.9 [0c 58q 12f 132s 0p]

## Race condition (11)

Behave 1.9 [0c 0q 3f 3552s 0p], shunit2 1.5 [0c 9q 17f 1740s 1p], Criterion 1.3 [0c 0q 11f 2318s 0p], fast-check 1.3 [0c 0q 0f 0s 22p], DejaGnu 1.2 [0c 3q 42f 0s 3p], Linux Test Project 1.1 [0c 0q 1f 2623s 1p], ShellSpec 1.1 [0c 0q 8f 1408s 5p], Check 1.0* [0c 0q 49f 1174s 0p], Greatest 1.0* [0c 0q 5f 1543s 0p], SmallCheck 0.8 [0c 20q 0f 0s 1p], Kyua 0.8 [0c 0q 22f 176s 1p]

## Heisenbug (26)

Protractor 1.8 [0c 0q 0f 0s 0p], Unity 1.7 [0c 0q 0f 0s 0p], ATF 1.7 [0c 0q 0f 147s 4p], Busted 1.7 [0c 0q 0f 0s 0p], ERT 1.6 [0c 0q 0f 0s 0p], Sharness 1.6 [0c 0q 6f 395s 0p], HTF 1.6 [0c 0q 0f 0s 0p], Chell 1.2 [0c 0q 1f 0s 0p], Tasty 1.1 [0c 0q 0f 0s 0p], nanospec 1.1 [0c 0q 0f 0s 0p], KUnit 1.0 [0c 0q 0f 0s 1p], sydtest 1.0 [0c 0q 0f 0s 0p], tasty-bdd 1.0 [0c 0q 0f 0s 0p], tcltest 0.8 [0c 1q 0f 0s 2p], kselftest 0.8 [0c 0q 0f 0s 1p], falsify 0.8 [0c 0q 0f 0s 0p], shelltestrunner 0.8 [0c 0q 6f 158s 0p], Sandwich 0.7 [0c 0q 1f 0s 0p], GCC testsuite 0.7 [0c 0q 0f 0s 0p], easytest 0.7 [0c 0q 0f 0s 0p], Hedgehog 0.7 [0c 0q 0f 0s 0p], LeanCheck 0.6 [0c 0q 0f 0s 1p], illumos ctests 0.2 [0c 0q 0f 0s 0p], polysemy-test 0.2 [0c 0q 0f 0s 0p], AC-MiniTest 0.0* [0c 0q 0f 0s 0p], skeletest 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
